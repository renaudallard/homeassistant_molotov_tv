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

"""What the media status of a Chromecast says, for the entity and the panel."""

from __future__ import annotations

from typing import Any

AUDIO, TEXT = "AUDIO", "TEXT"
NO_SUBTITLES = "Sans sous-titres"
# By their code in the stream: mul stands for several languages, and qaa for the
# original version.
LANGUAGES = {
    "fr": "Français",
    "en": "English",
    "de": "Deutsch",
    "es": "Español",
    "it": "Italiano",
    "pt": "Português",
    "mul": "Multilingue",
    "qaa": "Original",
}


def _part(holder: dict[str, Any], key: str) -> dict[str, Any]:
    part = holder.get(key)
    return part if isinstance(part, dict) else {}


def _number(value: Any) -> float | None:
    if isinstance(value, (int, float)) and not isinstance(value, bool):
        return float(value)
    return None


def name_tracks(tracks: list[dict[str, Any]]) -> dict[str, tuple[str, int | None]]:
    """The type and id of the audio and subtitle tracks, by the name to show.

    One name more, without an id, stands for no subtitles.
    """
    named: dict[str, tuple[str, int | None]] = {}
    for kind, heading, role, note in (
        (AUDIO, "Audio", "description", "audiodescription"),
        (TEXT, "Sous-titres", "caption", "malentendants"),
    ):
        for track in tracks:
            if not isinstance(track, dict) or track.get("type") != kind:
                continue
            track_id = track.get("trackId")
            if track_id is None:
                continue
            if kind == TEXT:
                named.setdefault(NO_SUBTITLES, (TEXT, None))
            code = str(track.get("language") or "?").split("-")[0].lower()
            name = (
                f"{heading} : {track.get('name') or LANGUAGES.get(code, code.upper())}"
            )
            if role in (track.get("roles") or []):
                name += f" ({note})"
            if name in named:
                name += f" n° {track_id}"
            named[name] = (kind, track_id)
    return named


def list_tracks(
    tracks: dict[str, tuple[str, int | None]], active: list[int]
) -> list[dict[str, Any]]:
    """The tracks for the panel to choose from, and which of them play."""
    subtitled = any(kind == TEXT and tid in active for kind, tid in tracks.values())
    return [
        {
            "name": name,
            "type": kind,
            "active": not subtitled if track_id is None else track_id in active,
        }
        for name, (kind, track_id) in tracks.items()
    ]


def choose_track(
    tracks: dict[str, tuple[str, int | None]], active: list[int], name: str
) -> list[int]:
    """The ids to play once [name] is chosen, in the place of those of its type."""
    chosen_kind, chosen_id = tracks[name]
    replaced = [track_id for kind, track_id in tracks.values() if kind == chosen_kind]
    kept = [track_id for track_id in active if track_id not in replaced]
    return kept if chosen_id is None else [*kept, chosen_id]


def read_skip_to(status: dict[str, Any]) -> float | None:
    """Where our receiver offers to skip an ad break to (media time, s), if it does."""
    return _number(_part(_part(status, "customData"), "ad_skip").get("skip_to"))


def read_clock(status: dict[str, Any], now: float) -> int | None:
    """The time of the day (s) at the start of a live channel's media, if known.

    The window that it can be watched in ends [now].
    """
    live_point = _number(_part(status, "liveSeekableRange").get("end"))
    return None if live_point is None else round(now - live_point)
