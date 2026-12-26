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
"""Where a programme was left, as Molotov keeps it for all the devices."""

from __future__ import annotations

import asyncio
import logging
from typing import Any
from urllib.parse import urlparse

from homeassistant.config_entries import ConfigEntry
from homeassistant.core import HomeAssistant, callback

from .api import MolotovApi, MolotovApiError

_LOGGER = logging.getLogger(__name__)

# A place this close to the start, or to the end or the credits, does not count (s).
_LEAST = 10
_NEAR_END = 15


def _as_dict(value: Any) -> dict[str, Any]:
    return value if isinstance(value, dict) else {}


def _seconds(value: Any) -> float:
    """[value] if it is a number of seconds, else 0."""
    is_number = isinstance(value, (int, float)) and not isinstance(value, bool)
    return value if is_number else 0


def is_backend_url(url: str) -> bool:
    """Whether [url] is an https address of the backend, fubo.tv or molotov.tv."""

    parts = urlparse(url)
    host = (parts.hostname or "").lower()
    return parts.scheme == "https" and any(
        host == domain or host.endswith("." + domain)
        for domain in ("fubo.tv", "molotov.tv")
    )


def read_playhead(asset_data: dict[str, Any]) -> tuple[str, dict[str, Any]] | None:
    """The address and the payload to tell Molotov a place with, or None.

    The backend gives them for on-demand content and recordings, none for live.
    The call goes with the session's token, so only to the backend's own.
    """
    playhead = _as_dict(asset_data.get("playhead"))
    url, payload = playhead.get("url"), playhead.get("payload")
    if isinstance(url, str) and is_backend_url(url) and isinstance(payload, dict):
        return url, payload
    return None


def choose_start(
    saved: dict[str, Any], asset_data: dict[str, Any], credits_sec: int | None
) -> float | None:
    """Where to start a programme from, None for its beginning.

    That is the further of the place [saved] here and the one in the playback
    answer: Molotov misses the end of a cast that outlives its token, and we what
    was watched elsewhere. What was watched to its end on either side starts over.
    """
    if saved.get("finished"):
        return None
    own = saved.get("position") or 0
    asset = _as_dict(asset_data.get("asset"))
    left = _seconds(_as_dict(asset.get("userProperties")).get("lastOffset"))
    length = _seconds(asset.get("playbackDurationSec"))
    if left < _LEAST or length <= 0:
        return own or None
    if left >= min(length, credits_sec or length) - _NEAR_END:
        return None
    return max(left, own)


class PlaceTeller:
    """Tells Molotov the place in what a page of the panel plays.

    A Chromecast does it itself (see the custom receiver). One call at a time, and
    then the last place given meanwhile: an older one must not land after it.
    """

    def __init__(
        self,
        hass: HomeAssistant,
        entry: ConfigEntry,
        api: MolotovApi,
        asset_data: dict[str, Any],
        credits_sec: int | None,
    ) -> None:
        self._hass = hass
        self._entry = entry
        self._api = api
        self._playhead = read_playhead(asset_data)
        self._credits_sec = credits_sec
        self._place: int | None = None
        self._told: int | None = None
        self._task: asyncio.Task[None] | None = None

    @callback
    def async_tell(self, position: float, duration: float) -> None:
        """Tell [position], or the whole [duration] for what counts as watched."""
        if self._playhead is None or position < _LEAST or duration <= 0:
            return
        watched = position >= min(
            duration - _NEAR_END, self._credits_sec or float("inf")
        )
        self._place = int(duration if watched else position)
        if self._place != self._told and (self._task is None or self._task.done()):
            # Ends with the entry: an unload does not wait for Molotov
            self._task = self._entry.async_create_background_task(
                self._hass, self._async_tell(*self._playhead), "molotov_tv place"
            )

    async def _async_tell(self, url: str, payload: dict[str, Any]) -> None:
        while self._place != self._told:
            self._told = self._place
            try:
                await self._api.async_post_action(
                    url, {**payload, "lastOffset": self._place}
                )
            except MolotovApiError as err:
                _LOGGER.debug("Molotov was not told the place: %s", err)
