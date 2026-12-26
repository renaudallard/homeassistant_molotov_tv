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

"""Persistent storage for Molotov TV integration."""

from __future__ import annotations

import logging
from datetime import datetime, timedelta
from typing import Any

from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers.storage import Store
from homeassistant.util import dt as dt_util

from .const import (
    DOMAIN,
    RESUME_EXPIRY_DAYS,
    RESUME_MAX_PERCENT,
    RESUME_MIN_POSITION,
    RESUME_NOTE_DELAY,
    RESUME_STORAGE_VERSION,
)
from .helpers import decode_asset_payload_from_media_id

_LOGGER = logging.getLogger(__name__)


def _what_plays(content_id: str) -> str:
    """The programme behind a media id: each place it is listed in gives it another."""
    payload = decode_asset_payload_from_media_id(content_id) or {}
    return payload.get("url") or content_id


def _finished() -> dict[str, Any]:
    """The entry of what was watched to its end."""
    return {
        "position": 0,
        "finished": True,
        "saved_at": dt_util.utcnow().isoformat(),
    }


class ResumePositionStore:
    """Manages resume position storage for VOD content."""

    def __init__(self, hass: HomeAssistant, entry_id: str) -> None:
        """Initialize the resume position store."""
        self._hass = hass
        self._store: Store[dict[str, Any]] = Store(
            hass, RESUME_STORAGE_VERSION, f"{DOMAIN}.{entry_id}.resume"
        )
        self._data: dict[str, dict[str, Any]] = {}
        self._loaded = False

    async def async_load(self) -> None:
        """Load stored positions from disk."""
        data = await self._store.async_load()
        positions = data.get("positions", {}) if isinstance(data, dict) else {}
        # Until December 2026 they were kept by media id: the last one saved counts
        self._data = {
            _what_plays(content_id): position
            for content_id, position in sorted(
                positions.items(), key=lambda item: item[1].get("saved_at") or ""
            )
        }
        self._loaded = True
        _LOGGER.debug("Loaded %d resume positions", len(self._data))

        # Cleanup expired entries on load
        await self.async_cleanup_expired()

    def _as_saved(self) -> dict[str, Any]:
        return {"positions": self._data}

    async def _async_save(self) -> None:
        """Save positions to disk."""
        await self._store.async_save(self._as_saved())

    async def async_save_position(
        self,
        content_id: str,
        position: float,
        duration: float,
        title: str | None = None,
        credits_sec: int | None = None,
    ) -> None:
        """Save playback position for content, by the criteria of _keep."""
        if self._keep(content_id, position, duration, title, credits_sec):
            await self._async_save()

    @callback
    def async_note_position(
        self,
        content_id: str,
        position: float,
        duration: float,
        title: str | None = None,
        credits_sec: int | None = None,
    ) -> None:
        """Save a position that is told again every few seconds.

        It counts at once, but goes to disk only after the last one, or when
        Home Assistant stops.
        """
        if self._keep(content_id, position, duration, title, credits_sec):
            self._store.async_delay_save(self._as_saved, RESUME_NOTE_DELAY)

    def _keep(
        self,
        content_id: str,
        position: float,
        duration: float,
        title: str | None,
        credits_sec: int | None,
    ) -> bool:
        """Keep a position in memory, return whether there is one to write.

        Only keeps it if it meets criteria:
        - Position > RESUME_MIN_POSITION seconds
        - Position < RESUME_MAX_PERCENT of duration
        - Position before credits_sec, where the episode's credits start
        """
        if not content_id:
            return False
        content_id = _what_plays(content_id)

        # Don't save if position is too early
        if position < RESUME_MIN_POSITION:
            _LOGGER.debug(
                "Not saving position %.1f for %s (< %d seconds)",
                position,
                content_id,
                RESUME_MIN_POSITION,
            )
            return False

        # Don't save if nearly finished watching, or left in the credits
        if (duration > 0 and (position / duration) >= RESUME_MAX_PERCENT) or (
            credits_sec and position >= credits_sec
        ):
            _LOGGER.debug(
                "Not saving position %.1f/%.1f for %s (watched to the end)",
                position,
                duration,
                content_id,
            )
            self._data[content_id] = _finished()
            return True

        self._data[content_id] = {
            "position": position,
            "duration": duration,
            "title": title,
            "saved_at": dt_util.utcnow().isoformat(),
        }
        _LOGGER.debug(
            "Kept resume position %.1f/%.1f for %s (%s)",
            position,
            duration,
            content_id,
            title,
        )
        return True

    async def async_mark_finished(self, content_id: str) -> None:
        """Note that content was watched to its end, to start over next time.

        Molotov may keep an older place in it, which must not bring it back.
        """
        self._data[_what_plays(content_id)] = _finished()
        await self._async_save()

    async def async_get_position(self, content_id: str) -> dict[str, Any] | None:
        """Get saved position for content.

        Returns dict with 'position', 'duration', 'title', 'saved_at', or
        'finished' for what was watched to its end, or None.
        """
        if not content_id:
            return None
        content_id = _what_plays(content_id)

        data = self._data.get(content_id)
        if not data:
            return None

        # Check if expired
        saved_at_str = data.get("saved_at")
        if saved_at_str:
            try:
                saved_at = datetime.fromisoformat(saved_at_str)
                if dt_util.utcnow() - saved_at > timedelta(days=RESUME_EXPIRY_DAYS):
                    _LOGGER.debug("Resume position for %s expired", content_id)
                    await self.async_clear_position(content_id)
                    return None
            except (ValueError, TypeError):
                pass

        return data

    async def async_clear_position(self, content_id: str) -> None:
        """Clear saved position for content."""
        content_id = _what_plays(content_id)
        if content_id in self._data:
            del self._data[content_id]
            await self._async_save()
            _LOGGER.debug("Cleared resume position for %s", content_id)

    async def async_cleanup_expired(self) -> None:
        """Remove positions older than RESUME_EXPIRY_DAYS."""
        now = dt_util.utcnow()
        expired = []

        for content_id, data in self._data.items():
            saved_at_str = data.get("saved_at")
            if not saved_at_str:
                continue
            try:
                saved_at = datetime.fromisoformat(saved_at_str)
                if now - saved_at > timedelta(days=RESUME_EXPIRY_DAYS):
                    expired.append(content_id)
            except (ValueError, TypeError):
                continue

        if expired:
            for content_id in expired:
                del self._data[content_id]
            await self._async_save()
            _LOGGER.debug("Cleaned up %d expired resume positions", len(expired))

    def get_all_positions(self) -> dict[str, dict[str, Any]]:
        """Get all stored positions (for debugging)."""
        return dict(self._data)
