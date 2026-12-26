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

"""The pages of the panel that play a stream in their own browser.

Such a page does not say when it leaves: closed, reloaded or cut off, it is just
gone. It subscribes here before it plays, and Home Assistant ends a subscription
by itself with the connection it came through.

It also tells here where it is in what it plays, for that to be resumed.
"""

from __future__ import annotations

import logging
from dataclasses import dataclass
from datetime import datetime
from typing import Any

import voluptuous as vol
from homeassistant.components import websocket_api
from homeassistant.core import CALLBACK_TYPE, HomeAssistant, callback
from homeassistant.helpers.dispatcher import async_dispatcher_send
from homeassistant.helpers.event import async_call_later

from .const import DOMAIN, PAGE_LOST_AFTER

_LOGGER = logging.getLogger(__name__)

DATA_PAGES = f"{DOMAIN}_pages"
# Sent with the session id of a page that did not come back.
SIGNAL_PAGE_LOST = f"{DOMAIN}_page_lost"
# Sent with the session id of a page, the address of the stream it plays, its
# place in it and the length of it (s).
SIGNAL_PAGE_PLACE = f"{DOMAIN}_page_place"

# Bounds what is written down and sent on: ten days
_SECONDS = vol.All(vol.Any(int, float), vol.Range(min=0, max=864000))


@dataclass
class _Page:
    """A page that plays, by the subscriptions it has open."""

    subscriptions: int = 0
    # Ends the wait for a page that has none left
    stop_waiting: CALLBACK_TYPE | None = None


@callback
def _async_pages(hass: HomeAssistant) -> dict[str, _Page]:
    """Return the pages that are there, or left a moment ago."""
    return hass.data.setdefault(DATA_PAGES, {})


@callback
def async_has_page(hass: HomeAssistant, session_id: str) -> bool:
    """Whether this page is there, or left a moment ago."""
    return session_id in _async_pages(hass)


@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/page",
        # An empty one would stop the streams of all the pages
        vol.Required("session_id"): vol.All(str, vol.Length(min=1)),
    }
)
@callback
def ws_page(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]
) -> None:
    """Take note of a page that plays, until its subscription ends."""
    session_id: str = msg["session_id"]
    page = _async_pages(hass).setdefault(session_id, _Page())
    page.subscriptions += 1
    if page.stop_waiting:
        page.stop_waiting()
        page.stop_waiting = None

    @callback
    def lost(_now: datetime) -> None:
        _LOGGER.debug("Page %s is gone", session_id[:8])
        del _async_pages(hass)[session_id]
        async_dispatcher_send(hass, SIGNAL_PAGE_LOST, session_id)

    @callback
    def left() -> None:
        # After a cut the page may be back before its old connection ends
        page.subscriptions -= 1
        if not page.subscriptions:
            page.stop_waiting = async_call_later(hass, PAGE_LOST_AFTER, lost)

    connection.subscriptions[msg["id"]] = left
    connection.send_result(msg["id"])


@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/place",
        vol.Required("session_id"): str,
        vol.Required("stream"): str,
        vol.Required("position"): _SECONDS,
        vol.Required("duration"): _SECONDS,
    }
)
@callback
def ws_place(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]
) -> None:
    """Hand on where a page is in what it plays."""
    async_dispatcher_send(
        hass,
        SIGNAL_PAGE_PLACE,
        msg["session_id"],
        msg["stream"],
        msg["position"],
        msg["duration"],
    )
    connection.send_result(msg["id"])
