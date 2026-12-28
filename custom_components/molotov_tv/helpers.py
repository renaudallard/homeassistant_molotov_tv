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

"""Helper functions for Molotov TV media player."""

from __future__ import annotations

import base64
import json
import logging
import time
import uuid
from concurrent.futures import ThreadPoolExecutor
from datetime import datetime
from typing import Any

from homeassistant.core import HomeAssistant
from homeassistant.helpers import instance_id
from homeassistant.util import dt as dt_util
from zeroconf import AddressResolverIPv4, IPVersion, ServiceInfo
from zeroconf import Error as ZeroconfError

from .const import LIVE_WINDOW, MEDIA_LIVE_PREFIX, MEDIA_PROGRAM_PREFIX
from .models import Airing, EpgChannel, EpgData, EpgProgram

_LOGGER = logging.getLogger(__name__)

# How long a Chromecast has to tell its IPv4 address (ms): those tried took up
# to 1.7 s.
IPV4_TIMEOUT = 2000


# --- Backend identity ---


async def async_device_id(hass: HomeAssistant, email: str) -> str:
    """Return the device id this installation presents to the backend.

    The backend treats every unseen x-device-id as a new device, adds it to
    the account and mails the owner about it, so the id has to be the same on
    every sign-in. Deriving it from the Home Assistant instance id and the
    account email gives one id per installation and account without storing
    anything: the config flow and the entry setup compute the same value, and
    it survives restarts, reloads and re-authentication.
    """

    instance = await instance_id.async_get(hass)
    name = f"{instance}:{email.strip().lower()}"
    return f"etincelle-{uuid.uuid5(uuid.NAMESPACE_DNS, name)}"


# --- Encoding/Decoding helpers ---


def parse_manual_targets(raw_hosts: Any) -> list[str]:
    """Parse manual cast targets from config option."""
    if raw_hosts is None:
        return []
    if isinstance(raw_hosts, list):
        raw_text = "\n".join(item for item in raw_hosts if isinstance(item, str))
    elif isinstance(raw_hosts, str):
        raw_text = raw_hosts
    else:
        return []

    entries: list[str] = []
    for line in raw_text.splitlines():
        for chunk in line.split(","):
            value = chunk.strip()
            if value:
                entries.append(value)
    return entries


def split_manual_target(value: str) -> tuple[str | None, str]:
    """Split a manual target into (alias, host)."""
    trimmed = value.strip()
    for sep in ("=", "@"):
        if sep in trimmed:
            name, host = trimmed.split(sep, 1)
            name = name.strip()
            host = host.strip()
            if name and host:
                return name, host
    return None, trimmed


def encode_asset_payload(payload: dict[str, Any]) -> str:
    """Encode asset payload as URL-safe base64."""
    raw = json.dumps(payload, separators=(",", ":"), ensure_ascii=True).encode("utf-8")
    encoded = base64.urlsafe_b64encode(raw).decode("ascii")
    return encoded.rstrip("=")


def decode_asset_payload(encoded: str) -> dict[str, Any] | None:
    """Decode asset payload from URL-safe base64."""
    if not encoded:
        return None
    padding = "=" * (-len(encoded) % 4)
    try:
        raw = base64.urlsafe_b64decode(encoded + padding)
        data = json.loads(raw.decode("utf-8"))
    # Not base64, not UTF-8, not JSON (all ValueError), or nested too deep.
    except (ValueError, RecursionError):
        return None
    if isinstance(data, dict):
        return data
    return None


def decode_asset_payload_from_media_id(media_id: str) -> dict[str, Any] | None:
    """Extract and decode asset payload from media ID."""
    parts = media_id.split(":", 1)
    if len(parts) != 2:
        return None
    return decode_asset_payload(parts[1])


# --- Timestamp parsing ---


def _whole(value: Any) -> int | None:
    """Value as a whole number not below 0, as JSON gives one; None when it is not."""
    if isinstance(value, bool) or not isinstance(value, (int, float)):
        return None
    # Only a float can hold a fraction, and an integer too large for one would not convert.
    if isinstance(value, float) and not value.is_integer():
        return None
    if value < 0:
        return None
    return int(value)


def parse_sheets(thumbnails: Any) -> dict[str, Any] | None:
    """A recording's sheets of pictures, as its playback answer lists them.

    What the receiver and the panel read an older recording's pictures from, its
    stream having none: {interval, first, last, across, urls}, picture i counted from
    the first of the first sheet. None unless they are as seen in November 2026:
    single rows of as many pictures each, on https.
    """
    if not isinstance(thumbnails, dict) or thumbnails.get("type") != "spritesheet":
        return None
    interval = thumbnails.get("interval")
    if (
        not isinstance(interval, (int, float))
        or isinstance(interval, bool)
        or not 0 < interval <= 600
    ):
        return None
    first = _whole(thumbnails.get("start_index"))
    last = _whole(thumbnails.get("end_index"))
    if first is None or last is None or last < first:
        return None
    sheets = thumbnails.get("sprite_sheets")
    if not isinstance(sheets, list) or not sheets or not isinstance(sheets[0], dict):
        return None
    across = _whole(sheets[0].get("column_count"))
    if across is None or not 1 <= across <= 100:
        return None
    urls: list[str] = []
    for sheet in sheets:
        if not isinstance(sheet, dict):
            return None
        url = sheet.get("url")
        if (
            _whole(sheet.get("column_count")) != across
            or _whole(sheet.get("row_count")) != 1
            or not isinstance(url, str)
            or not url.startswith("https://")
        ):
            return None
        urls.append(url)
    return {
        "interval": float(interval),
        "first": first,
        "last": last,
        "across": across,
        "urls": urls,
    }


def parse_timestamp(value: Any) -> datetime | None:
    """Parse a timestamp from epoch (ms or seconds) or an RFC3339 string."""
    if isinstance(value, str):
        text = value.strip()
        if text.isdigit():
            value = int(text)
        elif text:
            # Fubo /epg emits RFC3339 UTC strings (2026-06-13T19:10:00Z).
            parsed = dt_util.parse_datetime(text)
            if parsed is None:
                return None
            if parsed.tzinfo is None:
                parsed = parsed.replace(tzinfo=dt_util.UTC)
            return dt_util.as_utc(parsed)
        else:
            return None
    if not isinstance(value, (int, float)):
        return None
    seconds = value / 1000 if value > 10**11 else value
    return dt_util.utc_from_timestamp(seconds)


def parse_fubo_epg(data: Any) -> EpgData:
    """Parse a Fubo /epg response into EpgData.

    Shape: response[].data.{channel, programsWithAssets[].{program, assets[]}}.
    The channel id later feeds the live /vapi/asset/v1 call.
    """
    channels: list[EpgChannel] = []
    if not isinstance(data, dict):
        return EpgData(channels=channels)
    # The guide comes in pages; a channel listed again on a later page is kept once.
    seen: set[str] = set()
    for entry in data.get("response") or []:
        if not isinstance(entry, dict):
            continue
        entry_data = entry.get("data")
        if not isinstance(entry_data, dict):
            continue
        channel_raw = entry_data.get("channel")
        if not isinstance(channel_raw, dict):
            continue
        raw_id = channel_raw.get("id")
        if raw_id is None:
            continue
        channel_id = str(raw_id)
        if channel_id in seen:
            continue
        seen.add(channel_id)
        label = (
            channel_raw.get("displayName")
            or channel_raw.get("name")
            or channel_raw.get("callSign")
            or channel_id
        )
        poster = channel_raw.get("logoOnDarkUrl") or channel_raw.get("logoOnWhiteUrl")
        programs = _parse_fubo_programs(entry_data.get("programsWithAssets"))
        channels.append(
            EpgChannel(
                channel_id=channel_id,
                label=label,
                poster=poster,
                programs=programs,
            )
        )
    return EpgData(channels=channels)


def _parse_fubo_programs(items: Any) -> list[EpgProgram]:
    """Parse a Fubo programsWithAssets list into EpgProgram objects."""
    programs: list[EpgProgram] = []
    if not isinstance(items, list):
        return programs
    for item in items:
        if not isinstance(item, dict):
            continue
        prog = item.get("program")
        if not isinstance(prog, dict):
            continue
        access: dict[str, Any] | None = None
        asset_id: str | None = None
        assets = item.get("assets")
        if isinstance(assets, list):
            for asset in assets:
                if isinstance(asset, dict) and isinstance(
                    asset.get("accessRights"), dict
                ):
                    access = asset["accessRights"]
                    raw_asset_id = asset.get("assetId")
                    asset_id = str(raw_asset_id) if raw_asset_id else None
                    break
        if access is None:
            continue
        start = parse_timestamp(access.get("startTime"))
        end = parse_timestamp(access.get("endTime"))
        if start is None or end is None:
            continue
        # /epg uses heading for the show name and title for the episode; the
        # guide shows the show name, with the episode as the subtitle.
        title = prog.get("heading") or prog.get("title")
        if not title:
            continue
        programs.append(
            EpgProgram(
                title=title,
                start=start,
                end=end,
                description=prog.get("shortDescription") or prog.get("longDescription"),
                episode_title=prog.get("subheading"),
                thumbnail=prog.get("horizontalImage"),
                poster=prog.get("verticalImage"),
                asset_id=asset_id,
            )
        )
    return programs


# --- EPG helpers ---


def find_channel(data: EpgData | None, channel_id: str) -> EpgChannel | None:
    """Find a channel by ID in EPG data."""
    if data is None:
        return None
    for channel in data.channels:
        if channel.channel_id == channel_id:
            return channel
    return None


def favourites_first(
    channels: list[EpgChannel], favourites: list[str]
) -> list[EpgChannel]:
    """Return [channels] with the [favourites] first, in their order."""
    rank = {channel_id: place for place, channel_id in enumerate(favourites)}
    return sorted(channels, key=lambda ch: rank.get(ch.channel_id, len(favourites)))


def find_program(
    data: EpgData | None, channel_id: str, start_ts: int
) -> EpgProgram | None:
    """Find a program by channel ID and start timestamp."""
    channel = find_channel(data, channel_id)
    if channel is None:
        return None
    for program in channel.programs:
        if int(program.start.timestamp()) == start_ts:
            return program
    return None


def find_current_program(channel: EpgChannel, now: datetime) -> EpgProgram | None:
    """Find the currently airing program for a channel."""
    for program in channel.programs:
        if program.start <= now < program.end:
            return program
    return None


def _airings(channel: EpgChannel) -> list[Airing]:
    """The programmes of a channel, those over included."""
    return [
        *channel.aired,
        *(
            (
                int(program.start.timestamp()),
                int(program.end.timestamp()),
                program.title,
            )
            for program in channel.programs
        ),
    ]


def keep_aired(data: EpgData, before: EpgData | None) -> None:
    """Keep the programmes that a new guide no longer has.

    A guide goes from now on, while a live channel can be watched from behind.
    The start of a programme is corrected once it has begun, and the one before
    it lasted until then, whatever its own end was to be.
    """
    since = (dt_util.utcnow() - LIVE_WINDOW).timestamp()
    for channel in data.channels:
        known = find_channel(before, channel.channel_id)
        if not known or not channel.programs:
            continue
        on_air = channel.programs[0]
        start = int(on_air.start.timestamp())
        planned = next(
            (
                int(program.start.timestamp())
                for program in known.programs
                if on_air.asset_id and program.asset_id == on_air.asset_id
            ),
            start,
        )
        aired = [a for a in _airings(known) if a[0] < min(start, planned)]
        if aired and (aired[-1][1] > start or aired[-1][1] == planned):
            aired[-1] = (aired[-1][0], start, aired[-1][2])
        channel.aired = [airing for airing in aired if airing[1] > since]


def guide_airings(data: EpgData | None, media_id: str | None) -> list[Airing]:
    """The programmes of the live channel that [media_id] plays."""
    kind, _, rest = (media_id or "").partition(":")
    if kind not in (MEDIA_LIVE_PREFIX, MEDIA_PROGRAM_PREFIX):
        return []
    channel = find_channel(data, rest.split(":", 1)[0])
    return _airings(channel) if channel else []


def title_at(airings: list[Airing], at: float) -> str | None:
    """The title of the programme on at a time of the day (s), if known.

    A channel cast from the start of a programme begins a few seconds before it.
    """
    for moment in (at, at + 60):
        for start, end, title in airings:
            if start <= moment < end:
                return title
    return None


# --- Cast discovery helpers ---


def _cast_address(zconf: Any, info: Any) -> str:
    """Return the address of a Chromecast, its IPv4 one if it has one.

    With the IPv6 one alone heard so far, discovery makes do with it, and a device
    that is in the options too, by its name and IPv4 address, would be listed twice.
    """
    if ":" not in info.host:
        return info.host
    for service in info.services:
        # One known by its address alone has no name to ask for
        if not (name := getattr(service, "name", None)):
            continue
        announced = ServiceInfo("_googlecast._tcp.local.", name)
        announced.load_from_cache(zconf)
        # A group can still be announced by the device that led it before
        if not announced.server or info.host not in announced.parsed_scoped_addresses():
            continue
        try:
            resolver = AddressResolverIPv4(announced.server)
            if resolver.request(zconf, IPV4_TIMEOUT):
                return resolver.parsed_addresses(IPVersion.V4Only)[0]
        # Also raised for a server whose name is not one of the local network
        except ZeroconfError as err:
            _LOGGER.debug("No IPv4 address for %s: %s", info.host, err)
    return info.host


def discover_cast_targets_blocking(zconf: Any) -> list[str]:
    """Return the Chromecasts announced on the network, as name=host.

    Read from their mDNS announcements alone, which carry name and address:
    nothing is connected to, and no device is asked anything.
    """
    try:
        from pychromecast.discovery import (
            DISCOVER_TIMEOUT,
            CastBrowser,
            SimpleCastListener,
        )
    except ImportError:
        _LOGGER.debug("pychromecast import failed")
        return []
    if zconf is None:
        return []
    browser = CastBrowser(SimpleCastListener(), zconf)
    browser.start_discovery()
    try:
        time.sleep(DISCOVER_TIMEOUT)
        devices = [info for info in list(browser.devices.values()) if info.host]
    finally:
        browser.stop_discovery()
    # All at once, for one that does not answer to hold up no other
    with ThreadPoolExecutor(len(devices) or 1) as pool:
        hosts = list(pool.map(lambda info: _cast_address(zconf, info), devices))
    targets: list[str] = []
    for info, host in zip(devices, hosts, strict=True):
        # Strip the separators that split_manual_target uses (= and @) so a
        # name containing one does not corrupt the alias=host round-trip.
        name = (info.friendly_name or "").replace("=", " ").replace("@", " ").strip()
        targets.append(f"{name}={host}" if name else host)
        _LOGGER.debug("Discovered: %s at %s", name, host)
    return targets


def extract_host_from_device_info(device_info: Any) -> str | None:
    """Extract host from device info dict."""
    if not isinstance(device_info, dict):
        return None
    connections = device_info.get("connections")
    return extract_host_from_connections(connections)


def extract_host_from_device_registry(
    hass: HomeAssistant, device_id: str
) -> str | None:
    """Extract host from device registry by device ID."""
    from homeassistant.helpers import device_registry as dr

    registry = dr.async_get(hass)
    device = registry.async_get(device_id)
    if not device:
        return None
    return extract_host_from_connections(device.connections)


def extract_host_from_connections(connections: Any) -> str | None:
    """Extract host from connections list."""
    if not connections:
        return None
    for connection in connections:
        if not isinstance(connection, (list, tuple)) or len(connection) < 2:
            continue
        conn_type, value = connection[0], connection[1]
        if conn_type in ("ip", "ipv4", "ipv6", "host") and isinstance(value, str):
            return value
    return None
