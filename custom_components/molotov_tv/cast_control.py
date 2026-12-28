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

"""Commands to what plays on a Chromecast."""

from __future__ import annotations

import logging
import time
from typing import Any

from homeassistant.core import HomeAssistant

from .chromecast import (
    CastConnection,
    MolotovCastError,
    attempt_reconnect,
    get_cast_connection,
    get_cast_duration,
    is_cast_connected,
    notify_connection_status,
    remove_active_cast,
)

_LOGGER = logging.getLogger(__name__)

# Timeout for blocking Chromecast operations (seconds)
CAST_STATUS_TIMEOUT = 5
CAST_COMMAND_TIMEOUT = 10
# Longer than pychromecast takes to notice that a device is gone (25 s): one
# still connected after that is there.
CAST_QUIT_TIMEOUT = 30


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


async def async_cast_select_tracks(
    hass: HomeAssistant, host: str, track_ids: list[int]
) -> None:
    """Play these audio and subtitle tracks on a Chromecast, and no others."""
    await hass.async_add_executor_job(_cast_control, host, "select_tracks", track_ids)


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
        and (attempt_reconnect(host, 1) or is_cast_connected(host))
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


def _seek(host: str, conn: CastConnection, position: float) -> None:
    """Move what plays on [host] to [position], where it stays paused if it was.

    Never to the very end of a film: paused there, it starts over once resumed,
    instead of ending.
    """
    mc = conn.cast.media_controller
    duration = get_cast_duration(host)
    if duration and not mc.status.stream_type_is_live:
        position = min(position, max(0, duration - 1))
    _send_media_command(mc, "SEEK", currentTime=position)


def _cast_control(host: str, action: str, *args: Any) -> bool:
    """Execute a control action on a Chromecast. Returns True if successful."""
    conn = get_cast_connection(host)
    if not conn:
        _LOGGER.warning("No active cast for %s, cannot %s", host, action)
        return False

    # Health check before operation
    if not is_cast_connected(host):
        _LOGGER.warning("Cast connection lost for %s, attempting reconnect", host)
        notify_connection_status(host, False)

        # Or by pychromecast itself meanwhile, whatever app runs there now
        if not attempt_reconnect(host) and not is_cast_connected(host):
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
            notify_connection_status(host, False)
            remove_active_cast(host, conn)
        elif action == "seek" and args:
            _seek(host, conn, args[0])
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
                _seek(host, conn, status.adjusted_current_time + args[0])
            else:
                _LOGGER.warning("Cannot skip forward: no current position")
        elif action == "skip_back" and args:
            status = mc.status
            if status and status.adjusted_current_time is not None:
                _seek(host, conn, max(0, status.adjusted_current_time - args[0]))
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
            notify_connection_status(host, False)
        return False
