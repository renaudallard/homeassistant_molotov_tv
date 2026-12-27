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

"""Parsers of Molotov's pages (papi), which describe what the apps draw."""

from __future__ import annotations

import re
from typing import Any
from urllib.parse import unquote_plus

from .api import MolotovApi
from .const import MEDIA_EPISODE_PREFIX
from .helpers import encode_asset_payload
from .models import BrowseAsset, RecordAction, UpNext

# How long the next episode is offered when its page does not say (s).
_UP_NEXT_WAIT = 10

_PAPI_CHANNEL_RE = re.compile(r"program-details/channel/(\d+)")
_PAPI_CHANNEL_DETAILS_RE = re.compile(r"channel-details/(\d+)")
_PAPI_PROGRAM_RE = re.compile(r"program-details/program/([\w-]+)")
_PAPI_SERIES_RE = re.compile(r"program-details/series/([\w-]+)")
_PAPI_RECORDINGS_FOLDER_RE = re.compile(r"my-stuff/folder/seriesId/([\w-]+)")
# UI chrome components carry no playable content; skip them.
_PAPI_SKIP_TYPES = frozenset(
    {
        "banner",
        "chip-navigation",
        "chip-filter",
        "tab",
        "picture",
        "progress_bar",
        "tag",
        "text",
        "list-item-suggestion",
    }
)


def _as_dict(value: Any) -> dict[str, Any]:
    return value if isinstance(value, dict) else {}


def _as_list(value: Any) -> list[Any]:
    return value if isinstance(value, list) else []


def _positive(value: Any) -> int | None:
    """Value as a whole number of 1 or more, None when it is not one."""
    is_number = isinstance(value, (int, float)) and not isinstance(value, bool)
    return int(value) if is_number and 1 <= value < float("inf") else None


def _components(data: Any, kind: str) -> list[dict[str, Any]]:
    """What the sections of a page made of [kind] hold."""
    content = _as_dict(_as_dict(data).get("content"))
    return [
        component
        for section in map(_as_dict, _as_list(content.get("sections")))
        if section.get("component_type") == kind
        for component in _as_list(section.get("components"))
        if isinstance(component, dict)
    ]


def _papi_text(node: Any) -> str | None:
    if isinstance(node, dict):
        text = node.get("text")
        if isinstance(text, str) and text.strip():
            return text.strip()
    return None


def _papi_url(node: Any) -> str | None:
    url = _as_dict(node).get("url")
    return url if isinstance(url, str) and url else None


def _papi_image(component: dict[str, Any]) -> str | None:
    body = _as_dict(component.get("body"))
    for node in (
        component.get("picture"),
        body.get("picture"),
        component.get("image"),
        component.get("image_compact"),
        body.get("station_logo"),
    ):
        if url := _papi_url(node):
            return url
    return None


def _papi_action_url(component: dict[str, Any]) -> str | None:
    actions = component.get("actions")
    if not isinstance(actions, dict):
        return None
    on_click = actions.get("on_click")
    if not isinstance(on_click, list):
        return None
    # A card often lists a tracking action before the navigation one; prefer
    # the navigation target, falling back to the first endpoint url present.
    first: str | None = None
    for item in on_click:
        if not isinstance(item, dict):
            continue
        endpoint = item.get("endpoint")
        url = endpoint.get("url") if isinstance(endpoint, dict) else None
        if not isinstance(url, str) or not url:
            continue
        if item.get("type") == "navigation":
            return url
        if first is None:
            first = url
    return first


def _papi_tags(component: dict[str, Any]) -> list[str]:
    """The labels on the picture of a card or row: "REC", "DIRECT", "Dim. 22h35"."""
    tags = component.get("tags") or _as_dict(component.get("body")).get("tags")
    labels = (_as_dict(tag).get("label") for tag in tags or [])
    return [label for label in labels if isinstance(label, str)]


def _percent(value: Any) -> int | None:
    """Value as how much of a film was watched: at most 100, None for nothing."""
    percent = _positive(value)
    return None if percent is None else min(percent, 100)


def _papi_progress(component: dict[str, Any]) -> int | None:
    """What the bar on a card or row says was watched of it."""
    bar = component.get("progress_bar") or _as_dict(component.get("body")).get(
        "progress_bar"
    )
    # Others run by the clock, on what is on air
    if _as_dict(bar).get("kind") != "vod":
        return None
    return _percent(_as_dict(bar).get("percentage"))


def _trk_title(url: str | None) -> str | None:
    # Poster cards carry no title field; their display name rides in the
    # action url's trkOriginElement tracking parameter.
    if not url:
        return None
    match = re.search(r"[?&]trkOriginElement=([^&]+)", url)
    if not match:
        return None
    # The tracking param is form-encoded, so spaces arrive as '+'.
    value = unquote_plus(match.group(1)).strip()
    return value or None


def parse_papi_card(component: Any, api: MolotovApi) -> BrowseAsset | None:
    """Map a papi page card component to a BrowseAsset, or None if not content."""
    if not isinstance(component, dict):
        return None
    ctype = str(component.get("type") or component.get("component_type") or "")
    if ctype in _PAPI_SKIP_TYPES:
        return None

    image = _papi_image(component)
    action_url = _papi_action_url(component)
    footer = _as_dict(component.get("footer"))
    label = (
        _papi_text(component.get("title"))
        or _papi_text(component.get("heading"))
        or _papi_text(footer.get("title"))
        or _trk_title(action_url)
    )
    if image is None and label is None:
        return None

    channel_id = series_id = program_id = None
    if action_url:
        match = _PAPI_CHANNEL_RE.search(action_url) or _PAPI_CHANNEL_DETAILS_RE.search(
            action_url
        )
        channel_id = match.group(1) if match else None
        match = _PAPI_SERIES_RE.search(action_url)
        series_id = match.group(1) if match else None
        match = _PAPI_PROGRAM_RE.search(action_url)
        program_id = match.group(1) if match else None
    if channel_id is None:
        raw = component.get("channel_id")
        if isinstance(raw, (str, int)):
            channel_id = str(raw)

    subtitle = _papi_text(footer.get("subtitle"))
    locked = component.get("is_locked")
    if locked is None:
        locked = _as_dict(component.get("state")).get("is_locked")
    is_locked = bool(locked)

    if channel_id:
        return BrowseAsset(
            title=label or channel_id,
            asset_url=api.build_asset_url("channel", channel_id),
            is_live=True,
            asset_type="live",
            channel_id=channel_id,
            episode_title=subtitle,
            thumbnail=image,
            is_locked=is_locked,
        )
    if series_id:
        # A series is a container browsed into for its episodes (catch-up).
        body = _as_dict(component.get("body"))
        return BrowseAsset(
            title=label or series_id,
            asset_url="",
            asset_type="serie",
            program_id=series_id,
            channel_logo=_papi_url(body.get("station_logo")),
            episode_title=subtitle,
            thumbnail=image,
            is_locked=is_locked,
        )
    if program_id:
        # A program-details/program/{id} is a single playable item (movie or
        # episode), not a container; episode_id marks it as a playable leaf.
        asset = BrowseAsset(
            title=label or program_id,
            asset_url=api.build_asset_url("program", program_id),
            asset_type="vod",
            program_id=program_id,
            episode_id=program_id,
            episode_title=subtitle,
            thumbnail=image,
            is_locked=is_locked,
            progress=_papi_progress(component),
        )
        if program_id.startswith("LIVE_"):
            # An airing, which the service refuses as a replay. The user's
            # recording of it plays from the DVR; any other is on air or to
            # come, when its tag says, and has nothing to play.
            tags = _papi_tags(component)
            if "REC" in tags:
                asset.asset_url = api.build_asset_url("recording", program_id)
            else:
                asset.asset_type = "airing"
                asset.asset_url = ""
                asset.episode_title = " ".join(tags) or subtitle
        return asset
    return None


def parse_papi_episodes(data: Any, api: MolotovApi) -> list[BrowseAsset]:
    """Parse a series' watch-now tab (list-item-wide) into playable episodes.

    Those the user recorded are listed there with the replays. An episode on
    air now is as well: it is left out, being watched on its channel.
    """
    episodes: list[BrowseAsset] = []
    for component in _components(data, "list-item-wide"):
        asset = parse_papi_card(component, api)
        if asset is not None and asset.program_id and asset.asset_url:
            asset.asset_type = "episode"
            episodes.append(asset)
    return episodes


def has_airings_to_come(data: Any) -> bool:
    """Whether a series' page has a tab that lists them."""
    return any(tab.get("slug") == "tab-upcoming" for tab in _components(data, "tab"))


def parse_papi_airings_to_come(data: Any, api: MolotovApi) -> list[BrowseAsset]:
    """Parse that tab: each airing, described by when it starts and its length."""
    airings: list[BrowseAsset] = []
    for component in _components(data, "list-item-wide"):
        asset = parse_papi_card(component, api)
        if asset is None or not (asset.program_id or "").startswith("LIVE_"):
            continue
        # Whatever its tags say, there is nothing to play yet
        asset.asset_type, asset.asset_url = "airing", ""
        notes = (_papi_text(component.get(key)) for key in ("info", "subtitle"))
        asset.description = " • ".join(note for note in notes if note) or None
        airings.append(asset)
    return airings


def parse_papi_resume(data: Any) -> tuple[str, str] | None:
    """Return the words of the button that a series' page has to go on watching
    it ("Reprendre S1 E3"), and the id of the episode it opens."""
    meta = _as_dict(_as_dict(_as_dict(data).get("content")).get("metadata"))
    for cta in map(_as_dict, _as_list(meta.get("ctas"))):
        label = _papi_text(cta.get("text"))
        if cta.get("id") != "id-play-mre-button" or label is None:
            continue
        for url in _on_click_urls(cta):
            if match := _PAPI_PROGRAM_RE.search(url):
                return label, match.group(1)
    return None


def _on_click_urls(node: Any) -> list[str]:
    actions = _as_dict(_as_dict(node).get("actions"))
    urls: list[str] = []
    for item in _as_list(actions.get("on_click")):
        url = _as_dict(_as_dict(item).get("endpoint")).get("url")
        if isinstance(url, str) and url:
            urls.append(url)
    return urls


def parse_papi_on_air(data: Any) -> tuple[str, str] | None:
    """Return the name and show id of what airs, from a channel detail page.

    The name is the episode label the page gives ("S26 E16 Dans le coma"), or
    the title of a programme that is no episode; the show is the one of its
    "Détails du programme" link. The recommendation rows of the page link
    other shows (tagged trkOriginComponent=section-), so they are passed over.
    """
    content = _as_dict(_as_dict(data).get("content"))
    meta = _as_dict(content.get("metadata"))
    name = _papi_text(meta.get("subtitle")) or _papi_text(meta.get("title"))
    if not name:
        return None
    urls: list[str] = []
    for cta in meta.get("ctas") or []:
        for item in _as_dict(cta).get("action_items") or []:
            urls.extend(_on_click_urls(item))
    for section in content.get("sections") or []:
        for component in _as_dict(section).get("components") or []:
            urls.extend(_on_click_urls(component))
    for url in urls:
        if "trkOriginComponent=section-" in url:
            continue
        match = _PAPI_SERIES_RE.search(url)
        if match:
            return name, match.group(1)
    return None


def find_on_demand_copy(episodes: list[BrowseAsset], name: str) -> BrowseAsset | None:
    """Return the on-demand episode of a show that goes by [name], if any.

    A show's episodes list those recorded as well: a recording (an id in LIVE_)
    may be of the airing on now, which is no copy of itself.
    """
    for episode in episodes:
        program_id = episode.program_id or ""
        if episode.title == name and program_id and not program_id.startswith("LIVE_"):
            return episode
    return None


def parse_papi_channel_replays(data: Any, api: MolotovApi) -> list[BrowseAsset]:
    """Parse the 'En replay' catch-up section of a channel detail page."""
    assets: list[BrowseAsset] = []
    content = data.get("content") if isinstance(data, dict) else None
    sections = content.get("sections") if isinstance(content, dict) else None
    if not isinstance(sections, list):
        return assets
    for section in sections:
        if not isinstance(section, dict):
            continue
        title = (_papi_text(section.get("title")) or "").lower()
        if "replay" not in title:
            continue
        for component in section.get("components") or []:
            asset = parse_papi_card(component, api)
            if asset is not None and not asset.is_live:
                assets.append(asset)
    return assets


def parse_papi_recordings(data: Any, api: MolotovApi) -> list[BrowseAsset]:
    """Parse a "Mes vidéos" recordings page or a show's folder of recordings.

    A card linking my-stuff/folder/seriesId/{id} is the folder of a show's
    recorded episodes ("14 épisodes"); one linking program-details/program/
    LIVE_... is a recording, played from the DVR. A folder's rows say when
    each was recorded ("Enregistré: 30 sept.").
    """
    assets: list[BrowseAsset] = []
    content = _as_dict(_as_dict(data).get("content"))
    for section in content.get("sections") or []:
        for component in _as_dict(section).get("components") or []:
            asset = _parse_papi_recording(component, api)
            if asset is not None:
                assets.append(asset)
    return assets


def _as_text(value: Any) -> str | None:
    return value.strip() or None if isinstance(value, str) else None


def parse_favourites(data: Any) -> list[str]:
    """Return the ids of the favourite channels, in the order given to them."""
    items = _as_list(_as_dict(_as_dict(data).get("content")).get("items"))
    return [str(item["id"]) for item in items if _as_dict(item).get("id")]


def parse_continue_watching(data: Any, api: MolotovApi) -> list[BrowseAsset]:
    """Parse "Continuer à regarder": what was begun, and the episodes that follow."""
    assets: list[BrowseAsset] = []
    for entry in _as_list(_as_dict(data).get("response")):
        content = _as_dict(_as_dict(entry).get("data"))
        program = _as_dict(content.get("program"))
        video = _as_dict(next(iter(_as_list(content.get("assets"))), None))
        asset_id = _as_text(video.get("assetId"))
        episode = _as_text(program.get("title"))
        title = _as_text(program.get("heading")) or episode
        if not asset_id or not title:
            continue
        kind = "program"
        offset = _positive(_as_dict(video.get("userProperties")).get("lastOffset"))
        length = _positive(video.get("playbackDurationSec"))
        if asset_id.startswith("LIVE_"):
            # An airing: one that was begun is the user's recording of it
            if not offset:
                continue
            kind = "recording"
        assets.append(
            BrowseAsset(
                title=title,
                episode_title=episode if episode != title else None,
                description=_as_text(program.get("shortDescription")),
                asset_url=api.build_asset_url(kind, asset_id),
                asset_type="vod",
                program_id=asset_id,
                episode_id=asset_id,
                thumbnail=_as_text(program.get("horizontalImage"))
                or _as_text(program.get("verticalImage")),
                progress=_percent(offset * 100 // length)
                if offset and length
                else None,
            )
        )
    return assets


def _parse_papi_recording(component: Any, api: MolotovApi) -> BrowseAsset | None:
    if not isinstance(component, dict):
        return None
    if str(component.get("type") or "") in _PAPI_SKIP_TYPES:
        return None
    action_url = _papi_action_url(component)
    if not action_url:
        return None
    path = action_url.split("?", 1)[0]
    footer = _as_dict(component.get("footer"))
    label = (
        _papi_text(component.get("title"))
        or _papi_text(footer.get("title"))
        or _trk_title(action_url)
    )
    subtitle = _papi_text(footer.get("subtitle")) or _papi_text(component.get("info"))
    image = _papi_image(component)
    match = _PAPI_RECORDINGS_FOLDER_RE.search(path)
    if match:
        folder_id = match.group(1)
        return BrowseAsset(
            title=label or folder_id,
            asset_url="",
            asset_type="recording_folder",
            program_id=folder_id,
            episode_title=subtitle,
            thumbnail=image,
        )
    match = _PAPI_PROGRAM_RE.search(path)
    if match is None or not match.group(1).startswith("LIVE_"):
        return None
    asset_id = match.group(1)
    return BrowseAsset(
        # A recording is one captured airing, so it plays directly.
        title=label or asset_id,
        asset_url=api.build_asset_url("recording", asset_id),
        asset_type="dvr",
        episode_id=asset_id,
        episode_title=subtitle,
        thumbnail=image,
        progress=_papi_progress(component),
    )


def parse_papi_up_next(data: Any, api: MolotovApi) -> UpNext | None:
    """Return the next episode that an episode's page offers, or None.

    Its player carries an end slate that offers it from [position] seconds into
    the episode, as the credits roll, and goes on to its page by itself after a
    while. A film or the last episode of a show has none.
    """
    player = _as_dict(_as_dict(_as_dict(data).get("content")).get("player"))
    slate = _as_dict(player.get("end_slate"))
    at = _positive(slate.get("position"))
    if at is None:
        return None
    for action in _as_list(slate.get("actions")):
        offer = _as_dict(_as_dict(action).get("content"))
        if (
            _as_dict(action).get("type") != "show_video_slate"
            or offer.get("type") != "up-next"
        ):
            continue
        names = (_papi_text(offer.get("title")), _papi_text(offer.get("subtitle")))
        title = " - ".join(name for name in names if name) or "Épisode suivant"
        media_id = None
        for then in _as_list(offer.get("auto_dismiss_actions")):
            url = _as_dict(_as_dict(then).get("endpoint")).get("url")
            match = _PAPI_PROGRAM_RE.search(url) if isinstance(url, str) else None
            if match and match.group(1).startswith("VOD_"):
                asset_url = api.build_asset_url("program", match.group(1))
                payload = encode_asset_payload({"url": asset_url, "title": title})
                media_id = f"{MEDIA_EPISODE_PREFIX}:{payload}"
                break
        wait = _positive(offer.get("display_duration")) or _UP_NEXT_WAIT
        return UpNext(at, wait, title, media_id)
    return None


def parse_papi_sections(data: Any, api: MolotovApi) -> list[BrowseAsset]:
    """Parse every card across a papi page's content.sections into BrowseAssets."""
    assets: list[BrowseAsset] = []
    if not isinstance(data, dict):
        return assets
    content = data.get("content")
    if not isinstance(content, dict):
        return assets
    sections = content.get("sections")
    if not isinstance(sections, list):
        return assets
    for section in sections:
        if not isinstance(section, dict):
            continue
        if str(section.get("component_type") or "") == "banner":
            continue
        for component in section.get("components") or []:
            asset = parse_papi_card(component, api)
            if asset is not None:
                assets.append(asset)
    return assets


def parse_papi_search(data: Any, api: MolotovApi) -> list[BrowseAsset]:
    """Parse a /papi/v1/search/content grid into its search results.

    A film or a programme comes once per channel: one card is kept, in the place
    of the first, that has something to play if any does. Series of one title on
    different channels are different series, each with its own episodes, and are
    all kept.
    """
    kept: dict[tuple[str, str | None], BrowseAsset] = {}
    for asset in parse_papi_sections(data, api):
        series_id = asset.program_id if asset.asset_type == "serie" else None
        key = (asset.title.strip().lower(), series_id)
        if key not in kept or (kept[key].is_dead and not asset.is_dead):
            kept[key] = asset
    return list(kept.values())


def _record_action(item: Any) -> RecordAction | None:
    """The record call of a page's action item or menu item, if it is one."""
    node = _as_dict(item)
    label = _papi_text(node.get("text"))
    for click in _as_dict(node.get("actions")).get("on_click") or []:
        click = _as_dict(click)
        if click.get("type") != "api_call":
            continue
        endpoint = _as_dict(click.get("endpoint"))
        url = endpoint.get("url")
        payload = endpoint.get("payload")
        if not isinstance(url, str) or not isinstance(payload, dict):
            continue
        # What the call does is in its action name (add-recording,
        # record-new-episodes, stop-recording-series), not in an id.
        if "record" not in str(payload.get("action_name", "")).lower():
            continue
        return RecordAction(label, url, payload) if label else None
    return None


def parse_record_actions(data: Any) -> list[RecordAction]:
    """Return the record buttons of a programme page, in its order.

    The backend serves them either as action items of their own or as the
    items of a "record options" dropdown, so both are gathered.
    """
    metadata = _as_dict(_as_dict(_as_dict(data).get("content")).get("metadata"))
    found: list[RecordAction] = []
    for cta in metadata.get("ctas") or []:
        for item in _as_dict(cta).get("action_items") or []:
            action = _record_action(item)
            if action is not None:
                found.append(action)
            for click in _as_dict(_as_dict(item).get("actions")).get("on_click") or []:
                menu = _as_dict(_as_dict(click).get("content")).get("menu_items")
                for menu_item in menu or []:
                    action = _record_action(menu_item)
                    if action is not None:
                        found.append(action)
    return found
