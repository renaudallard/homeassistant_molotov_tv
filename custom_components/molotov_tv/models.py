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

"""Data models for Molotov TV."""

from __future__ import annotations

from dataclasses import dataclass, field
from datetime import datetime
from typing import Any


@dataclass(slots=True)
class EpgProgram:
    """Represents a single EPG program entry."""

    title: str
    start: datetime
    end: datetime
    description: str | None = None
    episode_title: str | None = None
    thumbnail: str | None = None
    poster: str | None = None
    asset_id: str | None = None


# When a programme of a channel starts and ends (s), and its title.
Airing = tuple[int, int, str]


@dataclass(slots=True)
class EpgChannel:
    """Represents an EPG channel entry."""

    channel_id: str
    label: str
    display_number: int | None = None
    poster: str | None = None
    programs: list[EpgProgram] = field(default_factory=list)
    # The last ones that are over (see keep_aired).
    aired: list[Airing] = field(default_factory=list)


@dataclass(slots=True)
class EpgData:
    """Container for all EPG data."""

    channels: list[EpgChannel]


@dataclass(slots=True)
class BrowseAsset:
    """Represents a replay or recording item for browsing."""

    title: str
    asset_url: str
    is_live: bool = False
    description: str | None = None
    episode_title: str | None = None
    thumbnail: str | None = None
    poster: str | None = None
    start: datetime | None = None
    end: datetime | None = None
    program_id: str | None = None
    channel_id: str | None = None
    channel_logo: str | None = None
    asset_type: str | None = None
    episode_id: str | None = None
    available_from: datetime | None = None
    available_until: datetime | None = None
    is_locked: bool = False
    # How much of it was watched (%), None when it was not begun.
    progress: int | None = None

    @property
    def is_dead(self) -> bool:
        """Nothing to play or open: for Molotov Extra only, or not broadcast yet."""
        return self.is_locked or self.asset_type == "airing"


@dataclass(frozen=True, slots=True)
class UpNext:
    """The next episode, which Molotov offers as the credits of one start."""

    # When these start, and how long the offer waits before it is taken (s)
    at: int
    wait: int
    title: str
    # None when its page does not say what plays it
    media_id: str | None


@dataclass(slots=True)
class RecordAction:
    """A record button of a programme page: its label and the call it makes.

    The backend serves them with the page ("Enregistrer l'épisode",
    "Enregistrer la série", "Arrêter d'enregistrer la série"), each with the
    address and payload to send, which are sent as they are.
    """

    label: str
    url: str
    payload: dict[str, Any]
