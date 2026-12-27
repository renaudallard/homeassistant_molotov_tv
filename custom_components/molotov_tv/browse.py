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

"""Browse media helpers for Molotov TV."""

from __future__ import annotations

import asyncio
import logging
import string
from collections import Counter
from collections.abc import Awaitable
from dataclasses import replace
from typing import Any

from homeassistant.components.media_player import BrowseMedia, MediaClass

from .api import MolotovApi, MolotovApiError
from .const import (
    MEDIA_AIRING_PREFIX,
    MEDIA_CHANNEL_PREFIX,
    MEDIA_CHANNELS,
    MEDIA_CONTINUE,
    MEDIA_EPISODE_PREFIX,
    MEDIA_LIVE_PREFIX,
    MEDIA_NOW_PLAYING,
    MEDIA_PROGRAM_EPISODES_PREFIX,
    MEDIA_RECORDINGS,
    MEDIA_ROOT,
    MEDIA_SEARCH,
    MEDIA_SEARCH_INPUT_PREFIX,
    MEDIA_SEARCH_PREFIX,
    MEDIA_SEARCH_RESULT_PREFIX,
)
from .helpers import encode_asset_payload
from .models import BrowseAsset, EpgData, UpNext
from .papi import (
    find_on_demand_copy,
    has_airings_to_come,
    parse_continue_watching,
    parse_favourites,
    parse_papi_airings_to_come,
    parse_papi_channel_replays,
    parse_papi_episodes,
    parse_papi_on_air,
    parse_papi_recordings,
    parse_papi_resume,
    parse_papi_up_next,
)

_LOGGER = logging.getLogger(__name__)

# How long a stream or a list may wait for what it can do without (s).
EXTRA_TIMEOUT = 3


def build_root_browse() -> BrowseMedia:
    """Build the root browse menu."""
    return BrowseMedia(
        title="Molotov TV",
        media_class=MediaClass.DIRECTORY,
        media_content_id=MEDIA_ROOT,
        media_content_type="directory",
        can_play=False,
        can_expand=True,
        children=[
            BrowseMedia(
                title="Recherche",
                media_class=MediaClass.DIRECTORY,
                media_content_id=MEDIA_SEARCH,
                media_content_type="directory",
                can_play=False,
                can_expand=True,
            ),
            BrowseMedia(
                title="En direct",
                media_class=MediaClass.DIRECTORY,
                media_content_id=MEDIA_NOW_PLAYING,
                media_content_type="directory",
                can_play=False,
                can_expand=True,
            ),
            BrowseMedia(
                title="Chaînes",
                media_class=MediaClass.DIRECTORY,
                media_content_id=MEDIA_CHANNELS,
                media_content_type="directory",
                can_play=False,
                can_expand=True,
            ),
            BrowseMedia(
                title="Continuer à regarder",
                media_class=MediaClass.DIRECTORY,
                media_content_id=MEDIA_CONTINUE,
                media_content_type="directory",
                can_play=False,
                can_expand=True,
            ),
            BrowseMedia(
                title="Enregistrements",
                media_class=MediaClass.DIRECTORY,
                media_content_id=MEDIA_RECORDINGS,
                media_content_type="directory",
                can_play=False,
                can_expand=True,
            ),
        ],
    )


def build_channels_browse(data: EpgData) -> BrowseMedia:
    """Build the channels browse list."""
    children = [
        BrowseMedia(
            title=channel.label,
            media_class=MediaClass.CHANNEL,
            media_content_id=f"{MEDIA_CHANNEL_PREFIX}:{channel.channel_id}",
            media_content_type=MEDIA_CHANNEL_PREFIX,
            can_play=False,
            can_expand=True,
            thumbnail=channel.poster,
        )
        for channel in data.channels
    ]
    return BrowseMedia(
        title="Chaînes",
        media_class=MediaClass.DIRECTORY,
        media_content_id=MEDIA_CHANNELS,
        media_content_type="directory",
        can_play=False,
        can_expand=True,
        children=children,
    )


def asset_browse_child(asset: BrowseAsset, prefix: str) -> BrowseMedia:
    """Build one browse child from an asset.

    A series (or a programme container) is browsed into for its episodes; an
    episode, movie, or live item is a playable leaf carrying a payload.
    """
    display_title = asset.title
    if asset.episode_title:
        display_title = f"{asset.title} - {asset.episode_title}"

    if asset.is_dead:
        # Show it but make it a dead node so it can be neither played nor
        # browsed into.
        return BrowseMedia(
            title=f"{'🔒' if asset.is_locked else '🕒'} {display_title}",
            media_class=MediaClass.VIDEO,
            media_content_id=MEDIA_ROOT,
            media_content_type="directory",
            can_play=False,
            can_expand=False,
            thumbnail=asset.thumbnail or asset.poster,
        )

    if asset.asset_type == "recording_folder":
        # A show's folder of recordings, browsed into for its episodes.
        folder = encode_asset_payload(
            {"folder": asset.program_id, "title": asset.title, "thumb": asset.thumbnail}
        )
        return BrowseMedia(
            title=display_title,
            media_class=MediaClass.TV_SHOW,
            media_content_id=f"{prefix}:{folder}",
            media_content_type="directory",
            can_play=False,
            can_expand=True,
            thumbnail=asset.thumbnail,
        )

    if asset.is_live:
        return BrowseMedia(
            title=display_title,
            media_class=MediaClass.CHANNEL,
            media_content_id=f"{MEDIA_LIVE_PREFIX}:{asset.channel_id}",
            media_content_type=MEDIA_LIVE_PREFIX,
            can_play=False,
            can_expand=True,
            thumbnail=asset.thumbnail or asset.poster,
        )

    is_container = (
        asset.asset_type in ("program", "serie")
        or (asset.asset_type == "vod" and not asset.episode_id)
    ) and asset.program_id
    if is_container:
        return BrowseMedia(
            title=display_title,
            media_class=MediaClass.TV_SHOW,
            media_content_id=(
                f"{MEDIA_PROGRAM_EPISODES_PREFIX}:{asset.channel_id or ''}:"
                f"{asset.program_id}:{asset.title}"
            ),
            media_content_type="directory",
            can_play=False,
            can_expand=True,
            thumbnail=asset.thumbnail or asset.poster,
        )

    payload_data: dict[str, Any] = {
        "url": asset.asset_url,
        "title": asset.title,
        "thumb": asset.thumbnail or asset.poster,
    }
    if asset.description:
        payload_data["desc"] = asset.description
    if asset.progress:
        payload_data["progress"] = asset.progress
    payload = encode_asset_payload(payload_data)
    return BrowseMedia(
        title=display_title,
        media_class=MediaClass.VIDEO,
        media_content_id=f"{prefix}:{payload}",
        media_content_type=prefix,
        can_play=False,
        can_expand=True,
        thumbnail=asset.thumbnail or asset.poster,
    )


def note_browse_child(title: str, content_id: str = MEDIA_ROOT) -> BrowseMedia:
    """Build a line that only tells something, such as that a list is empty."""
    return BrowseMedia(
        title=title,
        media_class=MediaClass.DIRECTORY,
        media_content_id=content_id,
        media_content_type="directory",
        can_play=False,
        can_expand=False,
    )


def build_assets_browse(
    title: str,
    content_id: str,
    prefix: str,
    assets: list[BrowseAsset],
    empty: str | None = None,
) -> BrowseMedia:
    """Build a browse list from assets, saying [empty] when there are none."""
    children: list[BrowseMedia] = [
        asset_browse_child(asset, prefix) for asset in assets
    ]

    if not children:
        children.append(note_browse_child(empty or f"Aucun {title.lower()} disponible"))

    return BrowseMedia(
        title=title,
        media_class=MediaClass.DIRECTORY,
        media_content_id=content_id,
        media_content_type="directory",
        can_play=False,
        can_expand=True,
        children=children,
    )


def build_search_results_browse(
    title: str,
    content_id: str,
    assets: list[BrowseAsset],
    data: EpgData,
    show_search: bool = False,
) -> BrowseMedia:
    """Build a BrowseMedia with search results.

    Series of the same title are told apart by the name of their channel, which
    the logo on their card gives, when the guide has that channel.
    """
    series = Counter(a.title.lower() for a in assets if a.asset_type == "serie")
    names = {channel.poster: channel.label for channel in data.channels}
    children: list[BrowseMedia] = []
    for asset in assets:
        name = names.get(asset.channel_logo) if asset.channel_logo else None
        if name and series[asset.title.lower()] > 1:
            asset = replace(asset, title=f"{asset.title} ({name})")
        children.append(asset_browse_child(asset, MEDIA_SEARCH_RESULT_PREFIX))

    if not children:
        children.append(note_browse_child("Aucun résultat trouvé", MEDIA_SEARCH))

    browse = BrowseMedia(
        title=title,
        media_class=MediaClass.DIRECTORY,
        media_content_id=content_id,
        media_content_type="directory",
        can_play=False,
        can_expand=True,
        children=children,
    )
    # Enable the in-browser search box (serviced by async_search_media).
    if show_search:
        browse.can_search = True
    return browse


def build_search_input_browse(buffer: str) -> BrowseMedia:
    """Build the search input keyboard browse."""
    children: list[BrowseMedia] = []

    # Action buttons - Always present to maintain layout
    if buffer:
        children.append(
            BrowseMedia(
                title=f"🔎 Recherche pour '{buffer}'",
                media_class=MediaClass.DIRECTORY,
                media_content_id=f"{MEDIA_SEARCH_PREFIX}:{buffer}",
                media_content_type="directory",
                can_play=False,
                can_expand=True,
            )
        )
        children.append(
            BrowseMedia(
                title="⌫ Retour arrière",
                media_class=MediaClass.DIRECTORY,
                media_content_id=f"{MEDIA_SEARCH_INPUT_PREFIX}:{buffer[:-1]}",
                media_content_type="directory",
                can_play=False,
                can_expand=True,
            )
        )
        children.append(
            BrowseMedia(
                title="🗑 Effacer",
                media_class=MediaClass.DIRECTORY,
                media_content_id=f"{MEDIA_SEARCH_INPUT_PREFIX}:",
                media_content_type="directory",
                can_play=False,
                can_expand=True,
            )
        )
    else:
        children.append(
            BrowseMedia(
                title="🔎 Taper pour rechercher...",
                media_class=MediaClass.DIRECTORY,
                media_content_id=f"{MEDIA_SEARCH_INPUT_PREFIX}:",
                media_content_type="directory",
                can_play=False,
                can_expand=True,
            )
        )
        children.append(
            BrowseMedia(
                title="⌫ Retour arrière",
                media_class=MediaClass.DIRECTORY,
                media_content_id=f"{MEDIA_SEARCH_INPUT_PREFIX}:",
                media_content_type="directory",
                can_play=False,
                can_expand=True,
            )
        )
        children.append(
            BrowseMedia(
                title="🗑 Effacer",
                media_class=MediaClass.DIRECTORY,
                media_content_id=f"{MEDIA_SEARCH_INPUT_PREFIX}:",
                media_content_type="directory",
                can_play=False,
                can_expand=True,
            )
        )

    # Space is always useful
    children.append(
        BrowseMedia(
            title="␣ Espace",
            media_class=MediaClass.DIRECTORY,
            media_content_id=f"{MEDIA_SEARCH_INPUT_PREFIX}:{buffer} ",
            media_content_type="directory",
            can_play=False,
            can_expand=True,
        )
    )

    # Keys A-Z
    for char in string.ascii_uppercase:
        children.append(
            BrowseMedia(
                title=char,
                media_class=MediaClass.DIRECTORY,
                media_content_id=f"{MEDIA_SEARCH_INPUT_PREFIX}:{buffer}{char}",
                media_content_type="directory",
                can_play=False,
                can_expand=True,
            )
        )

    # Keys 0-9
    for char in string.digits:
        children.append(
            BrowseMedia(
                title=char,
                media_class=MediaClass.DIRECTORY,
                media_content_id=f"{MEDIA_SEARCH_INPUT_PREFIX}:{buffer}{char}",
                media_content_type="directory",
                can_play=False,
                can_expand=True,
            )
        )

    return BrowseMedia(
        title=f"Recherche: {buffer}█" if buffer else "Clavier de recherche",
        media_class=MediaClass.DIRECTORY,
        media_content_id=f"{MEDIA_SEARCH_INPUT_PREFIX}:{buffer}",
        media_content_type="directory",
        can_play=False,
        can_expand=True,
        children=children,
    )


async def async_fetch_channel_catch_up(
    api: MolotovApi, channel_id: str
) -> tuple[list[BrowseAsset], BrowseAsset | None]:
    """Fetch a channel's replays, and the on-demand copy of what airs on it.

    The "À voir aussi" tab of the channel detail page carries an "En replay
    sur ..." card section whose cards are catch-up programmes and series,
    resolved as VOD like episodes. The page also names the programme on air and
    its show, whose on-demand episodes may hold that programme already, to watch
    from its beginning.
    """
    try:
        data = await api.async_get_program_details(
            channel_id, kind="channel", tab="id-tab-see-also"
        )
    except MolotovApiError as err:
        _LOGGER.warning("Failed to fetch channel replays for %s: %s", channel_id, err)
        return [], None
    assets = parse_papi_channel_replays(data, api)
    _LOGGER.debug("Found %d replays for channel %s", len(assets), channel_id)
    on_air = parse_papi_on_air(data)
    if on_air is None:
        return assets, None
    name, series_id = on_air
    try:
        episodes = parse_papi_episodes(
            await api.async_get_program_details(
                series_id, kind="series", tab="id-tab-watch-now"
            ),
            api,
        )
    except MolotovApiError as err:
        _LOGGER.debug("Failed to fetch the show on air on %s: %s", channel_id, err)
        return assets, None
    return assets, find_on_demand_copy(episodes, name)


def airing_browse_child(airing: BrowseAsset) -> BrowseMedia:
    """Build the browse entry of an episode to come, which opens on its recording."""
    payload = encode_asset_payload(
        {"asset": airing.program_id, "title": airing.title, "desc": airing.description}
    )
    words = ("À venir", airing.description, airing.title)
    return BrowseMedia(
        title=" - ".join(word for word in words if word),
        media_class=MediaClass.VIDEO,
        media_content_id=f"{MEDIA_AIRING_PREFIX}:{payload}",
        media_content_type=MEDIA_AIRING_PREFIX,
        can_play=False,
        can_expand=True,
        thumbnail=airing.thumbnail,
    )


def episode_browse_child(
    episode: BrowseAsset,
    *,
    title: str | None = None,
    from_start: bool = False,
    resume: bool = False,
) -> BrowseMedia:
    """Build the browse entry of an on-demand episode.

    [from_start] plays it from its beginning, wherever it was left before.
    [resume] marks the one to go on with, listed before them all.
    """
    payload_data: dict[str, Any] = {
        "url": episode.asset_url,
        "title": episode.title,
        "thumb": episode.thumbnail or episode.poster,
        "live": episode.is_live,
    }
    if episode.description:
        payload_data["desc"] = episode.description
    if episode.progress:
        payload_data["progress"] = episode.progress
    if from_start:
        payload_data["from_start"] = True
    if resume:
        payload_data["resume"] = True
    payload = encode_asset_payload(payload_data)
    if title is None:
        title = episode.title
        if episode.episode_title:
            title = f"{episode.episode_title} - {episode.title}"
        if episode.start:
            title = f"{episode.start.strftime('%d/%m %H:%M')} - {title}"
    return BrowseMedia(
        title=title,
        media_class=MediaClass.VIDEO,
        media_content_id=f"{MEDIA_EPISODE_PREFIX}:{payload}",
        media_content_type=MEDIA_EPISODE_PREFIX,
        can_play=False,
        can_expand=True,
        thumbnail=episode.thumbnail or episode.poster,
    )


async def async_fetch_recordings(
    api: MolotovApi, folder_id: str | None = None
) -> list[BrowseAsset]:
    """Fetch the recordings, or those in the folder of one show."""
    try:
        if folder_id is None:
            data = await api.async_get_recordings()
        else:
            data = await api.async_get_recordings_folder(folder_id)
    except MolotovApiError as err:
        _LOGGER.warning("Failed to fetch recordings: %s", err)
        return []
    assets = parse_papi_recordings(data, api)
    _LOGGER.debug("Found %d recordings", len(assets))
    return assets


async def _async_extra(
    request: Awaitable[Any], name: str, level: int = logging.DEBUG
) -> Any:
    """Return the answer to [request], None when it cannot be had in time."""
    try:
        async with asyncio.timeout(EXTRA_TIMEOUT):
            return await request
    except (MolotovApiError, TimeoutError) as err:
        _LOGGER.log(level, "Failed to fetch %s: %r", name, err)
        return None


async def async_fetch_favourites(api: MolotovApi) -> list[str] | None:
    """Fetch the ids of the favourite channels in their order, None if it fails."""
    page = await _async_extra(
        api.async_get_favourites(), "the favourite channels", logging.WARNING
    )
    return None if page is None else parse_favourites(page)


async def async_fetch_continue_watching(api: MolotovApi) -> list[BrowseAsset]:
    """Fetch what was begun on any device."""
    try:
        data = await api.async_get_continue_watching()
    except MolotovApiError as err:
        _LOGGER.warning("Failed to fetch what to continue watching: %s", err)
        return []
    return parse_continue_watching(data, api)


async def async_fetch_up_next(api: MolotovApi, asset_url: str) -> UpNext | None:
    """Return what follows the episode [asset_url] plays, and from when, if known."""
    vod_id = api.vod_id(asset_url)
    if vod_id is None:
        return None
    page = await _async_extra(
        api.async_get_program_details(vod_id), f"what follows {vod_id}"
    )
    return parse_papi_up_next(page, api)


async def async_fetch_program_episodes(
    api: MolotovApi,
    channel_id: str,
    program_id: str,
    title: str | None,
) -> BrowseMedia:
    """Fetch and display a series: the episode to go on with, all there are, and
    those to come."""

    def tab(name: str) -> Awaitable[Any]:
        # The series id is the program_id, so no channel id is needed.
        return api.async_get_program_details(program_id, kind="series", tab=name)

    async def watch_now() -> list[BrowseAsset]:
        try:
            return parse_papi_episodes(await tab("id-tab-watch-now"), api)
        except MolotovApiError as err:
            _LOGGER.warning("Failed to fetch series episodes: %s", err)
            return []

    episodes, about, upcoming = await asyncio.gather(
        watch_now(),
        _async_extra(tab("id-tab-about"), f"the page of series {program_id}"),
        _async_extra(tab("id-tab-upcoming"), f"what is to come of {program_id}"),
    )
    _LOGGER.debug("Found %d episodes for series %s", len(episodes), program_id)

    children: list[BrowseMedia] = []
    if resume := parse_papi_resume(about):
        label, asset_id = resume
        episode = next((ep for ep in episodes if ep.program_id == asset_id), None)
        # A recording is played as such: only the list says that it is one
        if episode is None and asset_id.startswith("VOD_"):
            url = api.build_asset_url("program", asset_id)
            episode = BrowseAsset(title=title or label, asset_url=url)
        if episode:
            children.append(episode_browse_child(episode, title=label, resume=True))
    children.extend(episode_browse_child(episode) for episode in episodes)
    if has_airings_to_come(about):
        airings = parse_papi_airings_to_come(upcoming, api)
        children.extend(airing_browse_child(airing) for airing in airings)

    if not children:
        children.append(note_browse_child("Aucun épisode disponible"))

    display_title = title or "Épisodes"
    return BrowseMedia(
        title=display_title,
        media_class=MediaClass.DIRECTORY,
        media_content_id=(
            f"{MEDIA_PROGRAM_EPISODES_PREFIX}:{channel_id}:{program_id}:{title or ''}"
        ),
        media_content_type="directory",
        can_play=False,
        can_expand=True,
        children=children,
    )
