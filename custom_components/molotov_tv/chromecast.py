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
CAST_STATUS_TIMEOUT = 5
CAST_COMMAND_TIMEOUT = 10
# Longer than pychromecast takes to notice that a device is gone (25 s): one
# still connected after that is there.
CAST_QUIT_TIMEOUT = 30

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
    # Whether a status has shown what we loaded last, playing.
    named: bool = False
    listeners: list[Any] = field(default_factory=list)
    # What passes on each media status whole (see _status_handler), registered
    # again on a reconnection.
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


def _plays_ours(conn: CastConnection, status: Any) -> bool:
    """Whether [status] shows what we loaded last, playing.

    Until it plays, the address may be that of our request, given back as it was.
    """
    return status.content_id == conn.last_asset_url and status.player_state in (
        "PLAYING",
        "PAUSED",
    )


class MediaStatusListener:
    """Passes the media statuses of [conn] on, as they are when they come.

    pychromecast expects a listener object with new_media_status method,
    not a plain callback function, and changes the status it gives later on.

    Those of what our last load replaces are left out. They come until the device
    has taken the load: its last one names ours already, as interrupted. Our
    receiver plays the address it was sent, so that tells them apart. Once ours
    has played, another address was cast by another device, which the callback is
    told.
    """

    def __init__(
        self, conn: CastConnection, callback: Callable[[Any, bool], None]
    ) -> None:
        """Initialize with callback function."""
        self._conn = conn
        self._callback = callback

    def new_media_status(self, status: Any) -> None:
        """Called by pychromecast when media status changes."""
        try:
            conn = self._conn
            address = status.content_id
            if _plays_ours(conn, status):
                conn.named = True
            ours = address in (None, conn.last_asset_url)
            before = not ours and address in conn.sent
            if not (ours or before or conn.named):
                # A device that never names it must not go unheard for good
                ours = time.time() - conn.timestamp > CAST_MEDIA_TIMEOUT
                before = not ours
            if before or (ours and status.idle_reason == "INTERRUPTED"):
                # Kept by pychromecast, for the statuses that give none
                status.duration = None
                return
            self._callback(copy(status), not ours)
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

        # Preserve existing listeners if updating
        existing = _active_casts.get(host)
        listeners = existing.listeners if existing else []
        if existing is not None and existing.cast is not cast:
            to_disconnect.append(existing.cast)

        _active_casts[host] = CastConnection(
            cast=cast,
            timestamp=time.time(),
            app_id=app_id,
            last_asset_url=asset_url,
            sent=frozenset((asset_url,)),
            last_content_type=content_type,
            last_custom_data=custom_data,
            last_title=title,
            is_live=is_live,
            listeners=listeners,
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


def _notify_connection_status(host: str, connected: bool) -> None:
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
    await hass.async_add_executor_job(_attempt_reconnect, host, 1)


def _attempt_reconnect(host: str, attempts: int = CAST_RECONNECT_ATTEMPTS) -> bool:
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

            # Re-register listeners. Snapshot under the lock because another
            # thread may append via _cast_register_listener concurrently.
            with _cast_lock:
                listeners = list(conn.listeners)
            for listener in listeners:
                try:
                    cast.media_controller.register_status_listener(listener)
                except Exception as err:  # noqa: BLE001
                    _LOGGER.debug("Failed to re-register listener: %s", err)
            if conn.status_handler is not None:
                try:
                    cast.register_handler(conn.status_handler)
                except Exception as err:  # noqa: BLE001
                    _LOGGER.debug("Failed to re-register the status handler: %s", err)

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

            # Disconnect the connection not kept so its socket and thread are
            # not leaked (outside the lock).
            if old_cast is not None:
                _disconnect_casts([old_cast])

            _LOGGER.info("Successfully reconnected to %s", host)
            _notify_connection_status(host, True)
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
            )
        else:
            cast.media_controller.play_media(
                asset_url,
                content_type,
                stream_type=stream_type,
                media_info=media_info,
            )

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
            conn.named = False

        if title:
            cast.media_controller.play_media(
                asset_url,
                content_type,
                title=title,
                current_time=start,
                stream_type=stream_type,
                media_info=media_info,
            )
        else:
            cast.media_controller.play_media(
                asset_url,
                content_type,
                current_time=start,
                stream_type=stream_type,
                media_info=media_info,
            )

        cast.media_controller.block_until_active(timeout=CAST_MEDIA_TIMEOUT)

        _LOGGER.info("Quick switch successful on %s: %s", host, title)
        return True

    except Exception as err:  # noqa: BLE001
        _LOGGER.warning("Quick switch failed on %s: %s", host, err)
        with _cast_lock:
            conn.last_asset_url = playing
        return False


def get_cast_duration(host: str) -> float | None:
    """The duration of what was cast last, None until it is loaded."""
    conn = get_cast_connection(host)
    if not conn:
        return None
    status = conn.cast.media_controller.status
    # While it loads, the duration is still that of what played before
    if status.content_id != conn.last_asset_url or not (
        status.player_is_playing or status.player_is_paused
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


async def async_cast_pause(hass: HomeAssistant, host: str) -> bool:
    """Pause playback on a Chromecast. Returns True if it did."""
    return await hass.async_add_executor_job(_cast_control, host, "pause")


async def async_cast_play(hass: HomeAssistant, host: str) -> bool:
    """Resume playback on a Chromecast. Returns True if it did."""
    return await hass.async_add_executor_job(_cast_control, host, "play")


async def async_cast_stop(hass: HomeAssistant, host: str) -> bool:
    """Stop playback on a Chromecast. Returns True if it did."""
    return await hass.async_add_executor_job(_cast_stop, host)


async def async_cast_seek(hass: HomeAssistant, host: str, position: float) -> bool:
    """Seek to position on a Chromecast. Returns True if it did."""
    return await hass.async_add_executor_job(_cast_control, host, "seek", position)


async def async_cast_volume(hass: HomeAssistant, host: str, level: float) -> None:
    """Set volume on a Chromecast."""
    await hass.async_add_executor_job(_cast_control, host, "volume", level)


async def async_cast_mute(hass: HomeAssistant, host: str, mute: bool) -> None:
    """Mute/unmute a Chromecast."""
    await hass.async_add_executor_job(_cast_control, host, "mute", mute)


async def async_cast_volume_up(
    hass: HomeAssistant, host: str, step: float = 0.1
) -> None:
    """Increase volume on a Chromecast by step (default 10%)."""
    await hass.async_add_executor_job(_cast_control, host, "volume_up", step)


async def async_cast_volume_down(
    hass: HomeAssistant, host: str, step: float = 0.1
) -> None:
    """Decrease volume on a Chromecast by step (default 10%)."""
    await hass.async_add_executor_job(_cast_control, host, "volume_down", step)


async def async_cast_skip_forward(
    hass: HomeAssistant, host: str, seconds: float = 30
) -> None:
    """Skip forward on a Chromecast."""
    await hass.async_add_executor_job(_cast_control, host, "skip_forward", seconds)


async def async_cast_skip_back(
    hass: HomeAssistant, host: str, seconds: float = 10
) -> None:
    """Skip back on a Chromecast."""
    await hass.async_add_executor_job(_cast_control, host, "skip_back", seconds)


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


async def async_cast_select_tracks(
    hass: HomeAssistant, host: str, track_ids: list[int]
) -> None:
    """Play these audio and subtitle tracks on a Chromecast, and no others."""
    await hass.async_add_executor_job(_cast_control, host, "select_tracks", track_ids)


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
        if _plays_ours(conn, conn.cast.media_controller.status):
            conn.named = True
        conn.cast.media_controller.register_status_listener(listener)
        # Store listener for reconnection
        with _cast_lock:
            conn.listeners.append(listener)
        _LOGGER.debug("Registered status listener for %s", host)
        if on_status is not None:
            handler = _status_handler(on_status)
            conn.cast.register_handler(handler)
            with _cast_lock:
                conn.status_handler = handler
    except Exception as err:  # noqa: BLE001
        _LOGGER.warning("Failed to register listener: %s", err)


def _takes_commands(conn: CastConnection) -> bool:
    """Whether what plays is known, to send it a command.

    Without a media status pychromecast sends none. Just after a cast it is
    still that of what played before, whose commands the device refuses, or
    says that it was interrupted.
    """
    status = conn.cast.media_controller.status
    return (
        status.media_session_id is not None
        and status.idle_reason != "INTERRUPTED"
        and (
            status.content_id == conn.last_asset_url
            or time.time() - conn.timestamp > CAST_STATUS_TIMEOUT
        )
    )


def _wait_for_our_app(conn: CastConnection, action: str) -> bool:
    """Wait until [action] can be sent to our app, False if another one runs.

    What the device says of its apps and media is lost with the connection, and
    comes back a moment after it.
    """
    deadline = time.monotonic() + CAST_STATUS_TIMEOUT
    while True:
        link = conn.cast.socket_client
        # Changes before the session that a stop is meant for
        status = link.receiver_controller.status
        if status is not None:
            if status.app_id != conn.app_id:
                return False
            if action == "stop":
                ready = link.session_id == status.session_id
            else:
                ready = _takes_commands(conn)
            if ready:
                return True
        if link.is_stopped or time.monotonic() >= deadline:
            break
        time.sleep(0.1)
    if status is None:
        raise MolotovCastError("the device does not say what it runs")
    return True


def _cast_stop(host: str) -> bool:
    conn = get_cast_connection(host)
    connected = is_cast_connected(host)
    if _cast_control(host, "stop"):
        return True
    # Lost before the stop, but only noticed by it: once more on a new connection,
    # unless a new cast has replaced it
    return (
        connected
        and not is_cast_connected(host)
        and (_attempt_reconnect(host, 1) or is_cast_connected(host))
        and get_cast_connection(host) is conn
        and _cast_control(host, "stop")
    )


def _send_media_command(mc: Any, command: str, **values: Any) -> None:
    """Send [command] for what plays, and raise unless the device takes it.

    pychromecast counts any answer as done, a refusal too.
    """
    from pychromecast.response_handler import WaitResponse

    media_session = mc.status.media_session_id
    if media_session is None:
        raise MolotovCastError("nothing plays")
    answer = WaitResponse(CAST_COMMAND_TIMEOUT, command)
    mc.send_message(
        {"type": command, "mediaSessionId": media_session, **values},
        inc_session_id=True,
        callback_function=answer.callback,
    )
    answer.wait_response()
    refusals = ("INVALID_REQUEST", "INVALID_PLAYER_STATE", "ERROR")
    if answer.response and answer.response.get("type") in refusals:
        raise MolotovCastError(
            f"refused by the device ({answer.response.get('reason', 'no reason')})"
        )


def _seek(mc: Any, position: float) -> None:
    _send_media_command(mc, "SEEK", currentTime=position, resumeState="PLAYBACK_START")


def _cast_control(host: str, action: str, *args: Any) -> bool:
    """Execute a control action on a Chromecast. Returns True if successful."""
    conn = get_cast_connection(host)
    if not conn:
        _LOGGER.warning("No active cast for %s, cannot %s", host, action)
        return False

    # Health check before operation
    if not is_cast_connected(host):
        _LOGGER.warning("Cast connection lost for %s, attempting reconnect", host)
        _notify_connection_status(host, False)

        # Or by pychromecast itself meanwhile, whatever app runs there now
        if not _attempt_reconnect(host) and not is_cast_connected(host):
            # The connection is kept: pychromecast goes on trying by itself.
            _LOGGER.error("Failed to reconnect to %s, cannot %s", host, action)
            return False
        if get_cast_connection(host) is not conn:
            _LOGGER.info("Cast to %s replaced meanwhile, no %s", host, action)
            return False
        _LOGGER.info("Reconnected to %s, retrying %s", host, action)

    try:
        ours = action.startswith(("volume", "mute")) or _wait_for_our_app(conn, action)
        if not ours and action != "stop":
            _LOGGER.warning("Our app no longer runs on %s, cannot %s", host, action)
            return False

        # Read after the wait: another command may have reconnected meanwhile
        cast = conn.cast
        mc = cast.media_controller
        _LOGGER.debug("Executing %s on %s", action, host)

        if action == "pause":
            _send_media_command(mc, "PAUSE")
        elif action == "play":
            _send_media_command(mc, "PLAY")
        elif action == "stop":
            # Another app is left alone: ours plays nothing any more. Ours is
            # closed, as it does itself on a media stop, which would be refused
            # while another film loads.
            if ours:
                cast.quit_app(timeout=CAST_QUIT_TIMEOUT)
            _notify_connection_status(host, False)
            remove_active_cast(host, conn)
        elif action == "seek" and args:
            _seek(mc, args[0])
        elif action == "select_tracks" and args:
            # pychromecast only sends one
            _send_media_command(mc, "EDIT_TRACKS_INFO", activeTrackIds=args[0])
        elif action == "volume" and args:
            cast.set_volume(args[0])
        elif action == "mute" and args:
            cast.set_volume_muted(args[0])
        elif action == "skip_forward" and args:
            status = mc.status
            if status and status.adjusted_current_time is not None:
                _seek(mc, status.adjusted_current_time + args[0])
            else:
                _LOGGER.warning("Cannot skip forward: no current position")
        elif action == "skip_back" and args:
            status = mc.status
            if status and status.adjusted_current_time is not None:
                _seek(mc, max(0, status.adjusted_current_time - args[0]))
            else:
                _LOGGER.warning("Cannot skip back: no current position")
        elif action == "volume_up" and args:
            current = cast.status.volume_level if cast.status else 0.5
            new_level = min(1.0, current + args[0])
            cast.set_volume(new_level)
        elif action == "volume_down" and args:
            current = cast.status.volume_level if cast.status else 0.5
            new_level = max(0.0, current - args[0])
            cast.set_volume(new_level)
        else:
            _LOGGER.warning("Unknown cast action: %s", action)
            return False

        _LOGGER.debug("Cast %s completed", action)
        return True
    except Exception as err:  # noqa: BLE001
        _LOGGER.error("Cast %s failed: %s", action, err)
        # Check if this was a connection issue
        if not is_cast_connected(host):
            _notify_connection_status(host, False)
        return False
