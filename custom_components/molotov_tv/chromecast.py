# BSD 2-Clause License
#
# Copyright (c) 2026, Renaud Allard <renaud@allard.it>
# All rights reserved.
#
# Redistribution and use in source and binary forms, with or without
# modification, are permitted provided that the following conditions are met:
#
# 1. Redistributions of source code must retain the above copyright notice, this
#    list of conditions and the following disclaimer.
#
# 2. Redistributions in binary form must reproduce the above copyright notice,
#    this list of conditions and the following disclaimer in the documentation
#    and/or other materials provided with the distribution.
#
# THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS"
# AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE
# IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE ARE
# DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT HOLDER OR CONTRIBUTORS BE LIABLE
# FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR CONSEQUENTIAL
# DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS OR
# SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS INTERRUPTION) HOWEVER
# CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY,
# OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE
# OF THIS SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.

"""Chromecast casting helpers for Molotov TV."""

from __future__ import annotations

import logging
import threading
import time
from collections.abc import Callable
from copy import copy
from dataclasses import dataclass, field
from typing import Any

from homeassistant.core import HomeAssistant

from .const import CAST_RECONNECT_ATTEMPTS, CAST_RECONNECT_DELAY

_LOGGER = logging.getLogger(__name__)

# pychromecast raises socket, protocol and its own errors with no common base,
# and calls back on its own threads: calls into it and callbacks out of it
# catch Exception and log, so a Chromecast that fails never takes the
# integration down.

# Timeout for blocking Chromecast operations (seconds)
CAST_CONNECT_TIMEOUT = 30
CAST_MEDIA_TIMEOUT = 15

# Connection management
MAX_ACTIVE_CASTS = 5  # Maximum number of cached cast connections


@dataclass
class CastConnection:
    """Stores cast connection with metadata for reconnection."""

    cast: Any
    timestamp: float
    app_id: str | None = None
    last_asset_url: str | None = None
    last_content_type: str | None = None
    last_custom_data: dict[str, Any] | None = None
    last_title: str | None = None
    is_live: bool = False
    # Whether a status has named what we loaded last, and whether one has shown it
    # playing or failed.
    named: bool = False
    seen: bool = False
    # Set when the link is lost before the device has answered that load.
    lost: threading.Event = field(default_factory=threading.Event)
    # Registered again on a reconnection, as is the next one.
    status_listener: MediaStatusListener | None = None
    # What passes on each media status whole (see _status_handler).
    status_handler: Any = None
    # The addresses that this connection has sent.
    sent: frozenset[str | None] = frozenset()


# Store active cast connections for control: host -> CastConnection
_active_casts: dict[str, CastConnection] = {}
_cast_lock = threading.Lock()

# Connection status callbacks: list of (host, connected) -> None
ConnectionStatusCallback = Callable[[str, bool], None]
_connection_callbacks: list[ConnectionStatusCallback] = []
_callbacks_lock = threading.Lock()


class MolotovCastError(Exception):
    """Raised when Chromecast casting fails."""


MEDIA_NAMESPACE = "urn:x-cast:com.google.cast.media"


def _status_handler(callback: Callable[[dict[str, Any]], None]) -> Any:
    """Return a handler of the media messages passing on each status whole.

    pychromecast's media controller does not keep what our receiver adds to its
    status, nor the live window (see cast_status.py), so the statuses are read
    here as well, beside it.
    """
    from pychromecast.controllers import BaseController

    class StatusHandler(BaseController):
        def __init__(self) -> None:
            super().__init__(MEDIA_NAMESPACE)

        def receive_message(self, _message: Any, data: dict) -> bool:
            if data.get("type") != "MEDIA_STATUS":
                return False
            for entry in data.get("status") or []:
                if isinstance(entry, dict):
                    # pychromecast logs what a handler raises.
                    callback(entry)
            return True

    return StatusHandler()


# What a status can tell besides the state of ours: another device has cast
# something else, or what played before a load goes on, as the load was lost.
REPLACED = "replaced"
NOT_LOADED = "not loaded"


def _is_from_elsewhere(conn: CastConnection, status: Any) -> bool:
    """Whether [status], of an address we never sent, is of another device's cast.

    Until ours has played, the address may be one the device gave to it: only its
    request is sure to name it as it was sent, and that status is an idle one.
    """
    return (
        conn.seen
        or is_load_lost(conn)
        or (
            conn.named
            and status.player_is_idle
            and status.idle_reason in (None, "INTERRUPTED")
        )
    )


def is_load_lost(conn: CastConnection | None) -> bool:
    """Whether our last load went with the link, as far as the device has told."""
    return conn is not None and conn.lost.is_set() and not conn.named


def _lost_if_unanswered(
    lost: threading.Event,
) -> Callable[[bool, dict[str, Any] | None], None]:
    """What a load is sent with, to set [lost] when it could not be, or when the
    link went before the answer.
    """

    def answered(sent: bool, _answer: dict[str, Any] | None) -> None:
        if not sent:
            lost.set()

    return answered


class MediaStatusListener:
    """Passes the media statuses of [conn] on, as they are when they come.

    pychromecast expects a listener object with new_media_status method,
    not a plain callback function, and changes the status it gives later on.

    Those of what our last load replaces are left out. They come until the device
    has taken the load: its last one names ours already, as interrupted. Our
    receiver plays the address it was sent, so that tells them apart. The callback
    also gets REPLACED or NOT_LOADED for a status that is not of ours.
    """

    def __init__(
        self, conn: CastConnection, callback: Callable[[Any, str | None], None]
    ) -> None:
        """Initialize with callback function."""
        self._conn = conn
        self._callback = callback

    def new_media_status(self, status: Any) -> None:
        """Called by pychromecast when media status changes."""
        try:
            conn = self._conn
            address = status.content_id
            if address == conn.last_asset_url:
                conn.named = True
                if (
                    status.player_state in ("PLAYING", "PAUSED")
                    or status.idle_reason == "ERROR"
                ):
                    conn.seen = True
            ours = address in (None, conn.last_asset_url)
            before = not ours and address in conn.sent
            if before and is_load_lost(conn) and not status.player_is_idle:
                self._callback(copy(status), NOT_LOADED)
                return
            if not (ours or before or _is_from_elsewhere(conn, status)):
                # A device that never names it must not go unheard for good
                ours = time.time() - conn.timestamp > CAST_MEDIA_TIMEOUT
                before = not ours
            if before or (ours and status.idle_reason == "INTERRUPTED"):
                # Kept by pychromecast, for the statuses that give none
                status.duration = None
                return
            self._callback(copy(status), None if ours else REPLACED)
        except Exception as err:  # noqa: BLE001
            _LOGGER.warning("Media status callback error: %s", err)


def _disconnect_casts(casts: list[Any]) -> None:
    """Tell cast objects to disconnect, without waiting, ignoring errors.

    The thread of each ends by itself, up to 30 s later when the device does
    not answer. An unload that waited for it could be cancelled meanwhile,
    which leaves the entry stuck until a restart. Called without _cast_lock
    held.
    """
    for cast in casts:
        try:
            cast.disconnect(timeout=0)
        except TimeoutError:
            pass
        except Exception as err:  # noqa: BLE001
            _LOGGER.debug("Failed to disconnect: %s", err)


def get_cast_connection(host: str) -> CastConnection | None:
    """Get the full CastConnection for a host."""
    with _cast_lock:
        return _active_casts.get(host)


def set_active_cast(
    host: str,
    cast: Any,
    app_id: str | None = None,
    asset_url: str | None = None,
    content_type: str | None = None,
    custom_data: dict[str, Any] | None = None,
    title: str | None = None,
    is_live: bool = False,
    lost: threading.Event | None = None,
) -> None:
    """Store an active cast connection with metadata."""
    to_disconnect: list[Any] = []
    with _cast_lock:
        # If at capacity, remove oldest connection
        while len(_active_casts) >= MAX_ACTIVE_CASTS and host not in _active_casts:
            oldest_host = min(_active_casts, key=lambda h: _active_casts[h].timestamp)
            old_conn = _active_casts.pop(oldest_host)
            to_disconnect.append(old_conn.cast)
            _LOGGER.debug("Evicted oldest cast connection for %s", oldest_host)

        existing = _active_casts.get(host)
        if existing is not None and existing.cast is not cast:
            to_disconnect.append(existing.cast)

        _active_casts[host] = CastConnection(
            cast=cast,
            timestamp=time.time(),
            app_id=app_id,
            last_asset_url=asset_url,
            # What we sent before may play on, should this load be lost
            sent=(existing.sent if existing else frozenset()) | {asset_url},
            lost=lost or threading.Event(),
            last_content_type=content_type,
            last_custom_data=custom_data,
            last_title=title,
            is_live=is_live,
        )

    # Disconnect superseded connections after releasing the lock.
    _disconnect_casts(to_disconnect)


def remove_active_cast(host: str, conn: CastConnection) -> None:
    """Close [conn], unless a newer cast to [host] has replaced it already."""
    with _cast_lock:
        if _active_casts.get(host) is not conn:
            return
        del _active_casts[host]
    _disconnect_casts([conn.cast])


def register_connection_callback(callback: ConnectionStatusCallback) -> None:
    """Register a callback for connection status changes."""
    with _callbacks_lock:
        if callback not in _connection_callbacks:
            _connection_callbacks.append(callback)


def unregister_connection_callback(callback: ConnectionStatusCallback) -> None:
    """Unregister a connection status callback."""
    with _callbacks_lock:
        if callback in _connection_callbacks:
            _connection_callbacks.remove(callback)


def notify_connection_status(host: str, connected: bool) -> None:
    """Notify all registered callbacks of connection status change."""
    with _callbacks_lock:
        callbacks = list(_connection_callbacks)
    for callback in callbacks:
        try:
            callback(host, connected)
        except Exception as err:  # noqa: BLE001
            _LOGGER.warning("Connection callback failed: %s", err)


def get_current_app_id(host: str) -> str | None:
    """Get the app ID currently running on the Chromecast."""
    conn = get_cast_connection(host)
    if not conn or not conn.cast:
        return None
    try:
        cast = conn.cast
        # Check receiver status for current app
        if hasattr(cast, "status") and cast.status:
            app_id = getattr(cast.status, "app_id", None)
            return app_id
        return None
    except Exception as err:  # noqa: BLE001
        _LOGGER.debug("Failed to get current app ID for %s: %s", host, err)
        return None


def is_our_app_running(host: str) -> bool:
    """Check if our expected app is the last one seen on the Chromecast.

    Returns False if another app has taken over or none runs. pychromecast
    keeps the last app it saw after it has lost the connection, so this says
    nothing of the connection: see is_cast_connected.
    """
    conn = get_cast_connection(host)
    if not conn:
        return False

    expected_app = conn.app_id
    if not expected_app:
        # No expected app set, assume OK
        return True

    current_app = get_current_app_id(host)
    if current_app != expected_app:
        _LOGGER.debug(
            "App takeover detected on %s: expected %s, got %s",
            host,
            expected_app,
            current_app,
        )
        return False

    return True


async def async_is_our_app_running(hass: HomeAssistant, host: str) -> bool:
    """Check if our app is still running asynchronously."""
    return await hass.async_add_executor_job(is_our_app_running, host)


def is_cast_connected(host: str) -> bool:
    """Check if cast connection is still alive."""
    conn = get_cast_connection(host)
    return conn is not None and _is_connected(conn.cast)


def _is_connected(cast: Any) -> bool:
    try:
        return (
            cast is not None
            and cast.socket_client is not None
            and cast.socket_client.is_connected
        )
    except Exception:  # noqa: BLE001
        return False


async def async_check_cast_health(hass: HomeAssistant, host: str) -> bool:
    """Check cast connection health asynchronously."""
    return await hass.async_add_executor_job(is_cast_connected, host)


async def async_attempt_reconnect(hass: HomeAssistant, host: str) -> None:
    """Try once to reconnect to a Chromecast."""
    await hass.async_add_executor_job(attempt_reconnect, host, 1)


def attempt_reconnect(host: str, attempts: int = CAST_RECONNECT_ATTEMPTS) -> bool:
    """Attempt to reconnect a cast connection. Returns True if successful.

    The app is not launched again when it no longer runs: what it played is
    gone, and another app may be in its place.
    """
    conn = get_cast_connection(host)
    if not conn:
        return False

    _LOGGER.info("Attempting to reconnect to %s", host)

    for attempt in range(attempts):
        try:
            cast = _connect_to_chromecast(host)
            if cast is None:
                raise MolotovCastError(f"Could not connect to {host}")

            if conn.app_id and cast.app_id != conn.app_id:
                _LOGGER.info("Our app no longer runs on %s", host)
                _disconnect_casts([cast])
                return False

            # Update connection only if it's still registered, and not back
            # already: another command may be waiting for an answer on it.
            old_cast = None
            aborted = False
            with _cast_lock:
                if _active_casts.get(host) is not conn:
                    aborted = True
                elif _is_connected(conn.cast):
                    old_cast = cast
                else:
                    old_cast = conn.cast
                    conn.cast = cast
                    conn.timestamp = time.time()

            if aborted:
                _LOGGER.info(
                    "Cast connection for %s was replaced/removed during reconnect, aborting",
                    host,
                )
                # Drop the connection we just made (outside the lock).
                _disconnect_casts([cast])
                return False

            if old_cast is not cast:
                # Not before: a newer cast to the host may have its own session
                if conn.status_handler is not None:
                    cast.register_handler(conn.status_handler)
                if conn.status_listener is not None:
                    controller = cast.media_controller
                    controller.register_status_listener(conn.status_listener)
                    # Its first one may have come already, the next is for a change
                    conn.status_listener.new_media_status(controller.status)

            # Disconnect the connection not kept so its socket and thread are
            # not leaked (outside the lock).
            if old_cast is not None:
                _disconnect_casts([old_cast])

            _LOGGER.info("Successfully reconnected to %s", host)
            notify_connection_status(host, True)
            return True

        except Exception as err:  # noqa: BLE001
            _LOGGER.warning(
                "Reconnect attempt %d/%d to %s failed: %s",
                attempt + 1,
                attempts,
                host,
                err,
            )
            if attempt < attempts - 1:
                time.sleep(CAST_RECONNECT_DELAY)

    return False


# The port Chromecasts take connections on.
CAST_PORT = 8009


def _chromecast_at(host: str) -> Any:
    """Return the Chromecast at [host], and no other, not connected yet.

    Its description (name, model, id) is asked of that address alone, over
    HTTP, rather than found by a discovery of the network, which makes one for
    every device that answers: a device at another address must never be the
    one cast to.
    """
    import pychromecast
    from pychromecast.dial import get_device_info
    from pychromecast.models import CastInfo, HostServiceInfo

    status = get_device_info(host, timeout=CAST_CONNECT_TIMEOUT)
    if status is None or status.uuid is None:
        raise MolotovCastError(f"Chromecast '{host}' did not answer")
    info = CastInfo(
        {HostServiceInfo(host, CAST_PORT)},
        status.uuid,
        status.model_name,
        status.friendly_name,
        host,
        CAST_PORT,
        status.cast_type,
        status.manufacturer,
    )
    return pychromecast.Chromecast(cast_info=info)


def _connect_to_chromecast(host: str) -> Any | None:
    """Connect to the Chromecast at [host]. Returns the cast object or None."""
    try:
        cast = _chromecast_at(host)
    except ImportError:
        _LOGGER.error("pychromecast is not available")
        return None
    except Exception as err:  # noqa: BLE001
        _LOGGER.debug("Chromecast %s not reachable: %s", host, err)
        return None
    try:
        cast.wait(timeout=CAST_CONNECT_TIMEOUT)
        if cast.socket_client.is_connected:
            return cast
    except Exception as err:  # noqa: BLE001
        _LOGGER.debug("Chromecast %s not ready: %s", host, err)
    _LOGGER.warning("Chromecast %s connection timed out", host)
    _disconnect_casts([cast])
    return None


async def async_cast_media(
    hass: HomeAssistant,
    *,
    cast_target: str,
    app_id: str,
    asset_url: str,
    content_type: str,
    custom_data: dict[str, Any],
    title: str | None,
    is_live: bool,
) -> None:
    """Cast media to a Chromecast, on the receiver [app_id]."""

    await hass.async_add_executor_job(
        _cast_media_blocking,
        cast_target,
        app_id,
        asset_url,
        content_type,
        custom_data,
        title,
        is_live,
    )


def _cast_media_blocking(
    cast_target: str,
    app_id: str,
    asset_url: str,
    content_type: str,
    custom_data: dict[str, Any],
    title: str | None,
    is_live: bool,
) -> None:
    try:
        import pychromecast
        from pychromecast.controllers import media
    except Exception as err:  # pragma: no cover - dependency import
        raise MolotovCastError("pychromecast is not available") from err

    _LOGGER.debug(
        "pychromecast version: %s, available attrs: %s",
        getattr(pychromecast, "__version__", "unknown"),
        [a for a in dir(pychromecast) if not a.startswith("_")],
    )

    cast = None
    lost = threading.Event()

    try:
        try:
            cast = _chromecast_at(cast_target)
        except MolotovCastError:
            raise
        except Exception as err:
            raise MolotovCastError(
                f"Chromecast '{cast_target}' was not found on the network: {err}"
            ) from err

        _LOGGER.debug("Using chromecast: %s", cast)
        _LOGGER.debug("Waiting for chromecast connection...")
        cast.wait(timeout=CAST_CONNECT_TIMEOUT)
        if not cast.socket_client or not cast.socket_client.is_connected:
            raise MolotovCastError(
                f"Chromecast '{cast_target}' connection timed out after {CAST_CONNECT_TIMEOUT}s"
            )
        _LOGGER.debug("Chromecast connected, device=%s", getattr(cast, "device", None))

        if "cast_agent" not in custom_data and getattr(cast, "device", None):
            device = cast.device
            custom_data = {
                **custom_data,
                "cast_agent": {
                    "model": getattr(device, "model_name", None)
                    or getattr(device, "friendly_name", None)
                    or "",
                    "serial": str(getattr(device, "uuid", "")),
                    "osVersion": str(getattr(device, "cast_type", "")),
                },
            }

        _LOGGER.debug("Launching cast app: %s", app_id)
        _launch_cast_app(cast, app_id)

        stream_type = media.STREAM_TYPE_LIVE if is_live else media.STREAM_TYPE_BUFFERED
        _LOGGER.debug(
            "Playing media: url=%s, type=%s, stream_type=%s",
            asset_url[:100],
            content_type,
            stream_type,
        )

        # custom_data must be passed via media_info in newer pychromecast
        media_info = {"customData": custom_data}
        _LOGGER.debug(
            "media_info keys: %s", list(media_info.get("customData", {}).keys())
        )

        if title:
            cast.media_controller.play_media(
                asset_url,
                content_type,
                title=title,
                stream_type=stream_type,
                media_info=media_info,
                callback_function=_lost_if_unanswered(lost),
            )
        else:
            cast.media_controller.play_media(
                asset_url,
                content_type,
                stream_type=stream_type,
                media_info=media_info,
                callback_function=_lost_if_unanswered(lost),
            )

        if lost.is_set():
            raise MolotovCastError(f"Chromecast '{cast_target}' was lost")

        _LOGGER.debug("Waiting for media controller to become active...")
        cast.media_controller.block_until_active(timeout=CAST_MEDIA_TIMEOUT)
        _LOGGER.debug("Cast complete")

        # Store the cast connection for later control with metadata for reconnection
        set_active_cast(
            cast_target,
            cast,
            app_id=app_id,
            asset_url=asset_url,
            content_type=content_type,
            custom_data=custom_data,
            title=title,
            is_live=is_live,
            lost=lost,
        )
        _LOGGER.debug("Stored active cast for %s", cast_target)
        # Don't disconnect - keep connection for controls
        cast = None  # Prevent finally from disconnecting

    except MolotovCastError:
        raise
    except Exception as err:
        _LOGGER.exception("Unexpected error during cast")
        raise MolotovCastError(f"Cast failed: {err}") from err
    finally:
        if cast is not None:
            try:
                _LOGGER.debug("Disconnecting chromecast")
                cast.disconnect()
            except Exception as err:  # noqa: BLE001
                _LOGGER.debug("Failed to disconnect: %s", err)


def _launch_cast_app(cast: Any, app_id: str) -> None:
    if hasattr(cast, "receiver_controller"):
        _LOGGER.debug("Using receiver_controller.launch_app")
        cast.receiver_controller.launch_app(app_id)
        return
    if hasattr(cast, "start_app"):
        _LOGGER.debug("Using start_app")
        cast.start_app(app_id)
        return
    if hasattr(cast, "launch_app"):
        _LOGGER.debug("Using launch_app")
        cast.launch_app(app_id)
        return
    raise MolotovCastError("Chromecast does not support launching apps")


async def async_cast_switch_media(
    hass: HomeAssistant,
    host: str,
    asset_url: str,
    content_type: str,
    custom_data: dict[str, Any],
    title: str | None,
    is_live: bool,
    start: float | None,
) -> bool:
    """Switch media on an existing cast connection without reconnecting.

    It plays from [start] (s), or from its beginning when None.
    Returns True if switch succeeded, False if a full reconnect is needed.
    """
    return await hass.async_add_executor_job(
        _cast_switch_media_blocking,
        host,
        asset_url,
        content_type,
        custom_data,
        title,
        is_live,
        start,
    )


def _cast_switch_media_blocking(
    host: str,
    asset_url: str,
    content_type: str,
    custom_data: dict[str, Any],
    title: str | None,
    is_live: bool,
    start: float | None,
) -> bool:
    """Switch media on existing connection. Returns True on success."""
    conn = get_cast_connection(host)
    if not conn or not is_cast_connected(host):
        _LOGGER.debug("No active connection for %s, cannot quick switch", host)
        return False
    # None just after a reconnection, until the device says what it runs
    receiver = conn.cast.socket_client.receiver_controller.status
    if receiver is None or receiver.app_id != conn.app_id:
        _LOGGER.debug("Our app no longer runs on %s, cannot quick switch", host)
        return False
    playing = conn.last_asset_url

    lost = threading.Event()

    try:
        from pychromecast.controllers import media

        cast = conn.cast
        stream_type = media.STREAM_TYPE_LIVE if is_live else media.STREAM_TYPE_BUFFERED

        _LOGGER.debug(
            "Quick switching media on %s: url=%s, type=%s",
            host,
            asset_url[:80] if asset_url else None,
            content_type,
        )

        media_info = {"customData": custom_data}

        # The statuses sent while the new media loads would still give the old one
        cast.media_controller.status.duration = None

        # Before the load, as its statuses are known by it
        with _cast_lock:
            conn.last_asset_url = asset_url
            conn.sent |= {asset_url}
            conn.last_content_type = content_type
            conn.last_custom_data = custom_data
            conn.last_title = title
            conn.is_live = is_live
            conn.timestamp = time.time()
            conn.named = conn.seen = False
            conn.lost = lost

        if title:
            cast.media_controller.play_media(
                asset_url,
                content_type,
                title=title,
                current_time=start,
                stream_type=stream_type,
                media_info=media_info,
                callback_function=_lost_if_unanswered(lost),
            )
        else:
            cast.media_controller.play_media(
                asset_url,
                content_type,
                current_time=start,
                stream_type=stream_type,
                media_info=media_info,
                callback_function=_lost_if_unanswered(lost),
            )

        if lost.is_set():
            raise MolotovCastError("the link was lost")

        cast.media_controller.block_until_active(timeout=CAST_MEDIA_TIMEOUT)

        _LOGGER.info("Quick switch successful on %s: %s", host, title)
        return True

    except Exception as err:  # noqa: BLE001
        _LOGGER.warning("Quick switch failed on %s: %s", host, err)
        with _cast_lock:
            conn.last_asset_url = playing
            conn.lost = threading.Event()
        return False


def get_cast_duration(host: str) -> float | None:
    """The duration of what was cast last, None until it has played."""
    conn = get_cast_connection(host)
    if not conn:
        return None
    status = conn.cast.media_controller.status
    # Until then, the duration may be that of what played before
    if status.content_id != conn.last_asset_url or not (
        conn.seen and (status.player_is_playing or status.player_is_paused)
    ):
        return None
    return status.duration if status.duration and status.duration > 0 else None


def get_cast_volume(host: str) -> tuple[float, bool] | None:
    """Get current volume level and mute state from cast.

    Returns (volume_level, is_muted) tuple or None if not available.
    Volume level is 0.0 to 1.0.
    """
    conn = get_cast_connection(host)
    if not conn or not conn.cast:
        return None

    try:
        status = conn.cast.status
        if status:
            volume_level = getattr(status, "volume_level", None)
            is_muted = getattr(status, "volume_muted", False)
            if volume_level is not None:
                return (float(volume_level), bool(is_muted))
    except Exception as err:  # noqa: BLE001
        _LOGGER.debug("Failed to get cast volume: %s", err)

    return None


async def async_get_cast_volume(
    hass: HomeAssistant, host: str
) -> tuple[float, bool] | None:
    """Get current volume level and mute state asynchronously."""
    return await hass.async_add_executor_job(get_cast_volume, host)


async def async_cast_register_listener(
    hass: HomeAssistant,
    host: str,
    callback: Any,
    on_status: Callable[[dict[str, Any]], None] | None = None,
) -> None:
    """Register a status listener for the active cast, and one for whole statuses."""
    await hass.async_add_executor_job(
        _cast_register_listener, host, callback, on_status
    )


def _cast_register_listener(
    host: str,
    callback: Any,
    on_status: Callable[[dict[str, Any]], None] | None = None,
) -> None:
    conn = get_cast_connection(host)
    if not conn:
        return
    try:
        listener = MediaStatusListener(conn, callback)
        # Kept first: a reconnection may come in between
        conn.status_listener = listener
        controller = conn.cast.media_controller
        controller.register_status_listener(listener)
        # An idle one may be from what played before
        if not controller.status.player_is_idle:
            listener.new_media_status(controller.status)
        _LOGGER.debug("Registered status listener for %s", host)
        if on_status is not None:
            handler = _status_handler(on_status)
            conn.status_handler = handler
            conn.cast.register_handler(handler)
    except Exception as err:  # noqa: BLE001
        _LOGGER.warning("Failed to register listener: %s", err)
