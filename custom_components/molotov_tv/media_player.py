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

"""Media player entity for Molotov TV."""

from __future__ import annotations

import asyncio
import hashlib
import json
import logging
import re
import time
import uuid
from collections.abc import Awaitable, Callable
from copy import copy
from dataclasses import asdict, dataclass, field
from datetime import datetime, timedelta
from typing import Any, NamedTuple
from urllib.parse import parse_qs, quote, unquote

from homeassistant.components.media_player import (
    BrowseMedia,
    MediaClass,
    MediaPlayerEntity,
    MediaPlayerEntityFeature,
    MediaPlayerState,
    SearchMedia,
    SearchMediaQuery,
)
from homeassistant.components.zeroconf import async_get_instance
from homeassistant.config_entries import ConfigEntry
from homeassistant.const import EVENT_HOMEASSISTANT_STOP
from homeassistant.core import Event, HomeAssistant, callback
from homeassistant.exceptions import HomeAssistantError
from homeassistant.helpers import entity_registry as er
from homeassistant.helpers.dispatcher import async_dispatcher_connect
from homeassistant.helpers.entity_platform import AddEntitiesCallback
from homeassistant.helpers.event import async_call_later, async_track_time_interval
from homeassistant.helpers.update_coordinator import CoordinatorEntity
from homeassistant.util import dt as dt_util

from .api import MolotovApi, MolotovApiError
from .browse import (
    asset_browse_child,
    async_fetch_channel_catch_up,
    async_fetch_continue_watching,
    async_fetch_favourites,
    async_fetch_program_episodes,
    async_fetch_recordings,
    async_fetch_up_next,
    build_assets_browse,
    build_channels_browse,
    build_root_browse,
    build_search_input_browse,
    build_search_results_browse,
    episode_browse_child,
    note_browse_child,
)
from .cast_control import (
    async_cast_mute,
    async_cast_pause,
    async_cast_play,
    async_cast_seek,
    async_cast_select_tracks,
    async_cast_skip_back,
    async_cast_skip_forward,
    async_cast_stop,
    async_cast_volume,
    async_cast_volume_down,
    async_cast_volume_up,
)
from .cast_status import (
    AUDIO,
    choose_track,
    list_tracks,
    name_tracks,
    read_clock,
    read_skip_to,
)
from .chromecast import (
    NOT_LOADED,
    REPLACED,
    CastConnection,
    MolotovCastError,
    async_attempt_reconnect,
    async_cast_media,
    async_cast_register_listener,
    async_cast_switch_media,
    async_check_cast_health,
    async_get_cast_volume,
    async_is_our_app_running,
    get_cast_connection,
    get_cast_duration,
    is_load_lost,
    register_connection_callback,
    remove_active_cast,
    unregister_connection_callback,
)
from .const import (
    CAPTIONED_CHANNELS,
    CAST_FOLLOW_WITHIN,
    CAST_HEALTH_CHECK_INTERVAL,
    CAST_LOST_AFTER,
    CINEMA_CHANNELS,
    CONF_CAST_HOSTS,
    CONF_CAST_TARGET,
    CONF_CAST_TARGETS,
    CONTENT_TYPE_DASH,
    CONTENT_TYPE_HLS,
    CUSTOM_RECEIVER_APP_ID,
    DOMAIN,
    EDGE_JOINED_CHANNELS,
    LIVE_PICTURE_EVERY_S,
    LIVE_PLACED_CHANNELS,
    MAX_CONCURRENT_STREAMS,
    MEDIA_AIRING_PREFIX,
    MEDIA_CAST_NEXT_PREFIX,
    MEDIA_CAST_PREFIX,
    MEDIA_CHANNEL_PREFIX,
    MEDIA_CHANNELS,
    MEDIA_CONTINUE,
    MEDIA_EPISODE_PREFIX,
    MEDIA_LIVE_PREFIX,
    MEDIA_NOW_PLAYING,
    MEDIA_PROGRAM_EPISODES_PREFIX,
    MEDIA_PROGRAM_PREFIX,
    MEDIA_RECORD_ACTION_PREFIX,
    MEDIA_RECORD_PREFIX,
    MEDIA_RECORDING_PREFIX,
    MEDIA_RECORDINGS,
    MEDIA_REPLAY_PREFIX,
    MEDIA_ROOT,
    MEDIA_SEARCH,
    MEDIA_SEARCH_INPUT_PREFIX,
    MEDIA_SEARCH_PREFIX,
    MEDIA_SEARCH_RESULT_PREFIX,
    MEDIA_TONIGHT_EPG,
    NO_GUESS_CHANNELS,
    PLACED_CHANNELS,
    SEPARATED_CHANNELS,
    TAIL_CHANNELS,
)
from .coordinator import MolotovEpgCoordinator
from .helpers import (
    decode_asset_payload_from_media_id,
    discover_cast_targets_blocking,
    extract_host_from_device_info,
    extract_host_from_device_registry,
    favourites_first,
    find_channel,
    find_current_program,
    find_program,
    guide_airings,
    parse_fubo_epg,
    parse_manual_targets,
    parse_sheets,
    split_manual_target,
    title_at,
)
from .models import BrowseAsset, EpgChannel, EpgData, RecordAction, UpNext
from .pages import SIGNAL_PAGE_LOST, SIGNAL_PAGE_PLACE
from .papi import parse_papi_search, parse_record_actions
from .playhead import PlaceTeller, choose_start, is_backend_url, read_playhead
from .storage import ResumePositionStore

_LOGGER = logging.getLogger(__name__)

ASSET_CACHE_TTL = timedelta(minutes=5)
CAST_DISCOVERY_TTL = timedelta(seconds=30)
SEARCH_CACHE_TTL = timedelta(minutes=10)
NO_RECORDING = "Aucun enregistrement disponible"


class Content(NamedTuple):
    """What is played, on a Chromecast or in a page of the panel."""

    title: str | None
    is_live: bool
    # What its player is told beside the stream
    custom_data: dict[str, Any]
    # The playback answer, and the next episode
    asset_data: dict[str, Any]
    up_next: UpNext | None

    @property
    def credits_sec(self) -> int | None:
        """When its credits start (s): a stop past it counts as watched."""
        return self.up_next.at if self.up_next else None


class CastFinished(NamedTuple):
    """A cast that played to its end, which the panel may follow."""

    content_id: str
    host: str
    had_focus: bool
    up_next: UpNext | None


def _tell_next(up_next: UpNext | None, **more: Any) -> dict[str, Any] | None:
    """What the panel is told of the next episode, None when nothing plays it."""
    return {**asdict(up_next), **more} if up_next and up_next.media_id else None


class LocalStream(NamedTuple):
    """What a page of the panel plays."""

    media_id: str
    content: Content
    # Where it starts (s)
    start: float | None
    teller: PlaceTeller


@dataclass
class CastSessionState:
    """Per-Chromecast session state."""

    host: str
    # Closed with the session. A newer cast to the host has its own.
    connection: CastConnection | None = None
    entity_id: str | None = None
    title: str | None = None
    content_id: str | None = None
    # When the last cast to the device was done (monotonic clock).
    cast_at: float = 0.0
    # Whether what plays was cast again by itself, which is done once.
    cast_again: bool = False
    is_live: bool = False
    position: float | None = None
    duration: float | None = None
    position_updated_at: datetime | None = None
    volume: float | None = None
    muted: bool = False
    connected: bool = False
    # When a check last found our app on the device.
    last_seen: datetime = field(default_factory=dt_util.utcnow)
    error: str | None = None
    health_unsub: Any = None
    stream_id: str | None = None
    stream_data: dict | None = None
    # The next episode, offered once the credits start.
    up_next: UpNext | None = None
    player_state: MediaPlayerState = MediaPlayerState.IDLE
    # Shown as playing, but the device waits for the stream.
    buffering: bool = False
    # The tracks to choose from by name (see name_tracks), and the ids of those
    # being played.
    tracks: dict[str, tuple[str, int | None]] = field(default_factory=dict)
    active_tracks: list[int] = field(default_factory=list)
    # Where the custom receiver offers to skip the ad break playback is in
    # (media time, s); None when it offers none.
    skip_to: float | None = None
    # The time of the day at the start of a live channel's media (see read_clock).
    clock: int | None = None

    def read_duration(self) -> None:
        """Take the duration given before anything listened for it.

        Until it or a status comes, nothing says that playback has started, and
        the time that passes is not counted as played.
        """
        duration = get_cast_duration(self.host)
        if duration is not None and self.position_updated_at is None:
            self.duration = duration
            self.position_updated_at = dt_util.utcnow()

    def position_reached(self) -> float | None:
        """The position now, or when the device was last seen if it is lost.

        The device gives its position on player events only, so the time played
        since is added.
        """
        if (
            self.position is None
            or self.position_updated_at is None
            or self.player_state != MediaPlayerState.PLAYING
            or self.buffering
        ):
            return self.position
        until = dt_util.utcnow() if self.connected else self.last_seen
        played = (until - self.position_updated_at).total_seconds()
        reached = self.position + max(0.0, played)
        # A live channel goes on past any length it was given
        if self.is_live or not self.duration:
            return reached
        return min(reached, self.duration)


def _close_connection(session: CastSessionState) -> None:
    """Close the connection of [session], not that of a newer cast to its host."""
    if session.connection is not None:
        remove_active_cast(session.host, session.connection)


async def async_setup_entry(
    hass: HomeAssistant,
    entry: ConfigEntry,
    async_add_entities: AddEntitiesCallback,
) -> None:
    data = hass.data[DOMAIN][entry.entry_id]
    coordinator: MolotovEpgCoordinator = data["coordinator"]
    api: MolotovApi = data["api"]
    resume_store: ResumePositionStore = data["resume_store"]
    async_add_entities([MolotovTvMediaPlayer(entry, coordinator, api, resume_store)])


# How long a record button offered in the browser stays playable.
RECORD_ACTION_TTL = timedelta(minutes=30)

# How long after it was told the position of a live channel is taken as right: for
# its first 2 to 11 seconds a device says that it plays hours back.
POSITION_SETTLES_AFTER = timedelta(seconds=15)


class MolotovTvMediaPlayer(CoordinatorEntity[MolotovEpgCoordinator], MediaPlayerEntity):
    """Molotov TV media player for browsing the EPG and casting."""

    _attr_supported_features = (
        MediaPlayerEntityFeature.BROWSE_MEDIA
        | MediaPlayerEntityFeature.PLAY_MEDIA
        | MediaPlayerEntityFeature.PAUSE
        | MediaPlayerEntityFeature.STOP
        | MediaPlayerEntityFeature.PLAY
        | MediaPlayerEntityFeature.VOLUME_SET
        | MediaPlayerEntityFeature.VOLUME_STEP
        | MediaPlayerEntityFeature.VOLUME_MUTE
        | MediaPlayerEntityFeature.SEEK
        | MediaPlayerEntityFeature.NEXT_TRACK
        | MediaPlayerEntityFeature.PREVIOUS_TRACK
        | MediaPlayerEntityFeature.TURN_OFF
        | MediaPlayerEntityFeature.SELECT_SOUND_MODE
        | MediaPlayerEntityFeature.SELECT_SOURCE
        | MediaPlayerEntityFeature.SEARCH_MEDIA
    )
    _attr_state = MediaPlayerState.IDLE
    # It has the address and the licence token of what the panel plays.
    _unrecorded_attributes = frozenset({"local_streams"})

    def __init__(
        self,
        entry: ConfigEntry,
        coordinator: MolotovEpgCoordinator,
        api: MolotovApi,
        resume_store: ResumePositionStore,
    ) -> None:
        super().__init__(coordinator)
        self._entry = entry
        self._api = api
        self._resume_store = resume_store
        self._attr_unique_id = entry.entry_id
        self._attr_name = None
        self._attr_has_entity_name = True
        # Per channel: when fetched, the start of the programme then on air,
        # the channel's replays, and the on-demand copy of that programme.
        self._replay_cache: dict[
            str,
            tuple[datetime, datetime | None, list[BrowseAsset], BrowseAsset | None],
        ] = {}
        self._recording_cache: tuple[datetime, list[BrowseAsset]] | None = None
        # The guide up to midnight, as last browsed: further than the usual one.
        self._tonight_guide: EpgData | None = None
        # The ids of the favourite channels, as last known
        self._favourites: list[str] = []
        # The record buttons offered lately, by the key their browse item plays
        # them with, and when they were offered (see _async_record_actions).
        self._record_actions: dict[str, tuple[datetime, RecordAction]] = {}
        self._cast_discovery_cache: tuple[datetime, list[str]] | None = None
        # Multi-cast session tracking
        self._cast_sessions: dict[str, CastSessionState] = {}
        self._active_cast_target: str | None = None  # Focused cast
        # Per-session local streams (session_id → asset_data)
        self._local_streams: dict[str, LocalStream] = {}
        # What each page last asked to play, while its stream is looked for
        self._local_asks: dict[str, object] = {}
        # Held by host while a cast starts or stops: the next waits its turn.
        self._cast_turns: dict[str, asyncio.Lock] = {}
        # Set once the entity is being removed so late cast-thread callbacks
        # scheduled onto the loop become no-ops.
        self._removed = False
        # The last cast to end, when it played to its end
        self._cast_finished: CastFinished | None = None

    @property
    def _focused_session(self) -> CastSessionState | None:
        """Get the currently focused cast session."""
        if self._active_cast_target:
            return self._cast_sessions.get(self._active_cast_target)
        return None

    def _sync_state_from_session(self, session: CastSessionState) -> None:
        """Sync entity-level state from a cast session."""
        self._attr_media_title = session.title
        self._attr_state = session.player_state

    def _sync_state_from_local(self) -> None:
        """Sync entity-level state from what the panel plays, without a cast."""
        if self._local_streams:
            stream = next(reversed(self._local_streams.values()))
            self._attr_media_title = stream.content.title
            self._attr_media_content_id = stream.media_id
            self._attr_state = MediaPlayerState.PLAYING
        else:
            self._attr_state = MediaPlayerState.IDLE

    def _get_active_streams(self) -> set[str]:
        """Get the set of active stream IDs for this account."""
        domain_data = self.hass.data.get(DOMAIN)
        if not isinstance(domain_data, dict):
            return set()
        entry_data = domain_data.get(self._entry.entry_id)
        if not isinstance(entry_data, dict):
            return set()
        streams = entry_data.get("active_streams")
        if not isinstance(streams, set):
            streams = set()
            entry_data["active_streams"] = streams
        return streams

    def _acquire_stream_slot(self, slot_id: str) -> str:
        """Acquire a stream slot. Raises if limit reached."""
        active_streams = self._get_active_streams()

        # A page that plays something already goes on to something else
        active_streams.discard(slot_id)

        if len(active_streams) >= MAX_CONCURRENT_STREAMS:
            raise HomeAssistantError(
                f"Limite de {MAX_CONCURRENT_STREAMS} flux simultanés atteinte. "
                "Arrêtez un autre flux avant d'en démarrer un nouveau."
            )

        active_streams.add(slot_id)
        _LOGGER.debug(
            "Acquired stream slot %s (%d/%d active)",
            slot_id[:8],
            len(active_streams),
            MAX_CONCURRENT_STREAMS,
        )
        return slot_id

    def _release_stream_slot(self, slot_id: str) -> None:
        """Release a stream slot."""
        active_streams = self._get_active_streams()
        active_streams.discard(slot_id)
        _LOGGER.debug(
            "Released stream slot %s (%d/%d active)",
            slot_id[:8],
            len(active_streams),
            MAX_CONCURRENT_STREAMS,
        )

    @property
    def device_info(self):
        """Return device info."""
        return {
            "identifiers": {(DOMAIN, self._entry.entry_id)},
            "name": self._entry.title,
            "manufacturer": "Molotov",
            "model": "Molotov TV",
        }

    async def async_added_to_hass(self) -> None:
        """Called when entity is added to hass."""
        await super().async_added_to_hass()

        # Register for cast connection status updates (from pychromecast thread)
        def _connection_handler(host: str, connected: bool) -> None:
            self.hass.loop.call_soon_threadsafe(
                self._on_cast_connection_change, host, connected
            )

        self._connection_handler = _connection_handler
        register_connection_callback(_connection_handler)
        self.async_on_remove(
            self.hass.bus.async_listen(EVENT_HOMEASSISTANT_STOP, self._async_on_stop)
        )

        # What a page plays in its browser ends with the page
        self.async_on_remove(
            async_dispatcher_connect(
                self.hass, SIGNAL_PAGE_LOST, self._async_stop_local_stream
            )
        )
        self.async_on_remove(
            async_dispatcher_connect(
                self.hass, SIGNAL_PAGE_PLACE, self._async_note_place
            )
        )

    async def _async_on_stop(self, _event: Event) -> None:
        """Save the place in what plays, which goes on without Home Assistant."""
        for session in list(self._cast_sessions.values()):
            await self._async_save_position(session, session.position_reached())

    async def async_will_remove_from_hass(self) -> None:
        """Called when entity is about to be removed from hass."""
        await super().async_will_remove_from_hass()
        self._removed = True
        # Unregister callback
        unregister_connection_callback(self._connection_handler)
        # Stop health monitors and disconnect cast connections so their
        # sockets, threads and status listeners do not survive the entity
        # (they live in a module-global dict and would otherwise leak across
        # config-entry reloads).
        for session in list(self._cast_sessions.values()):
            await self._async_stop_health_monitor_for(session)
            # Not waited for: an unload cancelled in a wait leaves the entry stuck
            self.hass.async_create_task(
                self._async_save_position(session, session.position_reached())
            )
            _close_connection(session)
        self._cast_sessions.clear()

    def _on_cast_connection_change(self, host: str, connected: bool) -> None:
        """Handle cast connection status changes (runs in event loop)."""
        if self._removed:
            return
        session = self._cast_sessions.get(host)
        if not session:
            return

        _LOGGER.debug("Cast connection change for %s: connected=%s", host, connected)

        session.connected = connected
        if not connected:
            session.error = "Connection lost"
        else:
            session.error = None

        # Update entity state if this is the focused cast
        if host == self._active_cast_target:
            self._sync_state_from_session(session)

        self.async_write_ha_state()

    async def _async_end_session(
        self, session: CastSessionState, reason: str, finished: bool = False
    ) -> None:
        """End [session] and clean up, unless it is over or replaced already.

        [finished] when it played to its end, which the panel follows with the
        next episode, unless something else is being cast there or stops it.
        """
        host = session.host
        if self._cast_sessions.get(host) is not session:
            return

        _LOGGER.debug("Ending session for %s: %s", host, reason)
        await self._async_stop_health_monitor_for(session)
        position = session.position_reached()
        # A switch that has begun on it must not save it again
        session.position = None

        # Removed before the position is written: a new cast may come meanwhile
        del self._cast_sessions[host]
        turn = self._cast_turns.get(host)
        is_taken = turn is not None and turn.locked()
        self._cast_finished = None
        if finished and session.content_id and not is_taken:
            had_focus = self._active_cast_target == host
            self._cast_finished = ended = CastFinished(
                session.content_id, host, had_focus, session.up_next
            )

            @callback
            def forget(_now: datetime) -> None:
                if self._cast_finished is ended and not self._removed:
                    self._cast_finished = None
                    self.async_write_ha_state()

            async_call_later(self.hass, CAST_FOLLOW_WITHIN, forget)
        if session.stream_id:
            self._get_active_streams().discard(session.stream_id)
        _close_connection(session)

        # If this was the focused cast, pick another or go idle
        if self._active_cast_target == host:
            if self._cast_sessions:
                self._active_cast_target = next(iter(self._cast_sessions))
                self._sync_state_from_session(
                    self._cast_sessions[self._active_cast_target]
                )
            else:
                self._active_cast_target = None
                self._sync_state_from_local()

        # Told before the disk is waited for: another cast may end meanwhile
        self.async_write_ha_state()

        if finished and session.content_id:
            await self._resume_store.async_mark_finished(session.content_id)
        else:
            await self._async_save_position(session, position)

    async def _async_save_position(
        self, session: CastSessionState, position: float | None
    ) -> None:
        """Save [position] in what [session] plays, to resume it from there."""
        if session.content_id and not session.is_live and position is not None:
            await self._resume_store.async_save_position(
                session.content_id,
                position,
                session.duration or 0.0,
                session.title,
                session.up_next.at if session.up_next else None,
            )

    async def _async_resume_position(
        self, media_id: str, content: Content
    ) -> float | None:
        """Where [media_id] was left, None to play it from its start."""
        payload = decode_asset_payload_from_media_id(media_id) or {}
        if content.is_live or payload.get("from_start"):
            return None
        saved = await self._resume_store.async_get_position(media_id) or {}
        return choose_start(saved, content.asset_data, content.credits_sec)

    async def _async_start_health_monitor_for(self, session: CastSessionState) -> None:
        """Start periodic cast health monitoring for a session."""
        if session.health_unsub is not None:
            return

        host = session.host

        async def _health_check(now: datetime | None = None) -> None:
            await self._async_health_check_host(host)

        _LOGGER.debug("Starting cast health monitor for %s", host)
        session.health_unsub = async_track_time_interval(
            self.hass,
            _health_check,
            CAST_HEALTH_CHECK_INTERVAL,
        )

    async def _async_stop_health_monitor_for(self, session: CastSessionState) -> None:
        """Stop health monitoring for a session."""
        if session.health_unsub is not None:
            _LOGGER.debug("Stopping cast health monitor for %s", session.host)
            session.health_unsub()
            session.health_unsub = None

    async def _async_health_check_host(self, host: str) -> None:
        """Periodic health check of a specific cast connection."""
        session = self._cast_sessions.get(host)
        if not session:
            return

        # The connection first: its loss after that is seen by the next check,
        # not taken for another app.
        connected = await async_check_cast_health(self.hass, host)
        if not connected and dt_util.utcnow() - session.last_seen >= CAST_LOST_AFTER:
            # pychromecast waits longer and longer between its tries: the device
            # may answer again already.
            await async_attempt_reconnect(self.hass, host)
            connected = await async_check_cast_health(self.hass, host)
        our_app_running = (
            connected
            and get_cast_connection(host) is session.connection
            and await async_is_our_app_running(self.hass, host)
        )
        if self._cast_sessions.get(host) is not session:
            # Stopped, or replaced by a new cast, meanwhile
            return

        now = dt_util.utcnow()
        if our_app_running:
            session.last_seen = now
            if not session.connected:
                _LOGGER.info("Cast connection restored to %s", host)
                session.connected = True
                session.error = None
                self.async_write_ha_state()
            self._async_follow_programme(session)
            return

        if not connected and now - session.last_seen < CAST_LOST_AFTER:
            # pychromecast reconnects by itself when the device answers again
            if session.connected:
                _LOGGER.warning("Cast connection lost to %s", host)
                session.connected = False
                session.error = "Connection lost - reconnecting..."
                self.async_write_ha_state()
            return

        session.connected = False
        if connected:
            _LOGGER.info("Our app no longer runs on %s, ending session", host)
            reason = "Session ended: our app no longer runs"
        else:
            _LOGGER.warning(
                "Chromecast %s out of reach, ending session - it may be powered off",
                host,
            )
            reason = "Session ended: Chromecast unreachable"
        await self._async_end_session(session, reason)

    @callback
    def _async_follow_programme(self, session: CastSessionState) -> None:
        """Give [session] the title of the programme that its live channel shows."""
        told_at = session.position_updated_at
        if (
            session.clock is None
            or not session.position
            or told_at is None
            or dt_util.utcnow() - told_at < POSITION_SETTLES_AFTER
        ):
            return
        airings = guide_airings(self.coordinator.data, session.content_id)
        title = title_at(airings, session.clock + (session.position_reached() or 0))
        if title is None or title == session.title:
            return
        session.title = title
        if session.host == self._active_cast_target:
            self._sync_state_from_session(session)
        self.async_write_ha_state()

    @staticmethod
    def _extract_stream_attrs(asset_data: dict[str, Any]) -> dict[str, Any]:
        """Pull the manifest, content type, and Widevine DRM out of a /vapi response.

        Fubo returns the DRMtoday license url + the x-dt-auth-token header in
        drm_v2.license (drm v1 is a fallback). The cast path reads stream_url /
        content_type / license_url / drm_token; the local player (via the
        local_streams attribute) reads url / drm / live. One helper serves both.
        """
        stream = asset_data.get("stream") or {}
        stream_url = stream.get("url")
        protocol = str(stream.get("packagingProtocol") or "").lower()
        content_type = CONTENT_TYPE_HLS if protocol == "hls" else CONTENT_TYPE_DASH

        license_url = None
        drm_token = None
        headers: dict[str, Any] = {}
        # Only resolve DRM for a protected stream; a clear stream needs none.
        if stream.get("drmProtected") is not False:
            drm_v2 = asset_data.get("drm_v2") or {}
            license_info = drm_v2.get("license") or {}
            license_url = license_info.get("url")
            headers = license_info.get("headers") or {}
            drm_token = headers.get("x-dt-auth-token")

            if not (license_url and drm_token):
                drm = asset_data.get("drm") or {}
                license_url = (
                    license_url or drm.get("licenseUrl") or drm.get("license_url")
                )
                v1_headers = drm.get("licenseUrlHeaders") or {}
                drm_token = (
                    drm_token or drm.get("token") or v1_headers.get("x-dt-auth-token")
                )
                if not headers and v1_headers:
                    headers = v1_headers

        result: dict[str, Any] = {
            "url": stream_url,
            "stream_url": stream_url,
            "content_type": content_type,
            "license_url": license_url,
            "drm_token": drm_token,
            "live": stream.get("live"),
        }
        if license_url and drm_token:
            result["drm"] = {
                "type": "widevine",
                "license_url": license_url,
                "headers": headers or {"x-dt-auth-token": drm_token},
            }
        return result

    @property
    def available(self) -> bool:
        """Return True, as a guide that is late stops nothing that plays.

        Home Assistant sends no command to an entity that is unavailable, and
        tells nothing more of what it plays.
        """
        return True

    @property
    def extra_state_attributes(self):
        """Return entity specific state attributes."""
        attrs = {}
        # Per-session local streams
        if self._local_streams:
            local_streams = {}
            for session_id, stream in self._local_streams.items():
                local_streams[session_id] = {
                    **self._extract_stream_attrs(stream.content.asset_data),
                    **stream.content.custom_data,
                    "media_id": stream.media_id,
                    "title": stream.content.title,
                    "start": stream.start,
                    "next": _tell_next(stream.content.up_next),
                    "programs": guide_airings(self.coordinator.data, stream.media_id),
                }
            attrs["local_streams"] = local_streams

        # Multi-cast session status
        if self._cast_sessions:
            attrs["active_casts"] = {
                host: {
                    "title": s.title,
                    "is_live": s.is_live,
                    "position": s.position,
                    "duration": s.duration,
                    "volume": s.volume,
                    "muted": s.muted,
                    "connected": s.connected,
                    "state": s.player_state,
                    "skip_to": s.skip_to,
                    "clock": s.clock,
                    "tracks": list_tracks(s.tracks, s.active_tracks),
                    "programs": [
                        airing[:2]
                        for airing in guide_airings(self.coordinator.data, s.content_id)
                    ],
                    "next": _tell_next(s.up_next, after=s.content_id),
                }
                for host, s in self._cast_sessions.items()
            }
            if self._active_cast_target:
                attrs["cast_target"] = self._active_cast_target
                session = self._cast_sessions.get(self._active_cast_target)
                if session:
                    attrs["cast_connected"] = session.connected
                    if session.error:
                        attrs["cast_error"] = session.error
                    if session.is_live:
                        attrs["is_live"] = True
        if self._cast_finished:
            attrs["cast_finished"] = self._cast_finished.content_id
            attrs["cast_finished_on"] = self._cast_finished.host
            attrs["cast_finished_next"] = _tell_next(self._cast_finished.up_next)

        return attrs

    def _get_search_cache(self) -> tuple[datetime, str, list[BrowseAsset]] | None:
        """Get search cache from shared storage."""
        data = self.hass.data.get(DOMAIN, {}).get(self._entry.entry_id, {})
        return data.get("search_cache")

    def _set_search_cache(self, query: str, results: list[BrowseAsset]) -> None:
        """Set search cache in shared storage."""
        data = self.hass.data.get(DOMAIN, {}).get(self._entry.entry_id)
        if data is not None:
            data["search_cache"] = (dt_util.utcnow(), query, results)

    async def async_browse_media(
        self,
        media_content_type: str | None = None,
        media_content_id: str | None = None,
    ) -> BrowseMedia:
        data = self.coordinator.data
        if data is None:
            raise HomeAssistantError("EPG data is not available yet")

        if media_content_id is None or media_content_id == MEDIA_ROOT:
            return build_root_browse()

        if media_content_id == MEDIA_NOW_PLAYING:
            favourites, _ = await asyncio.gather(
                async_fetch_favourites(self._api),
                self.coordinator.async_request_refresh(),
            )
            if favourites is not None:
                self._favourites = favourites
            data = self.coordinator.data
            if data is None:
                raise HomeAssistantError("EPG data is not available yet")
            return await self._async_browse_now_playing(data)

        if media_content_id == MEDIA_CHANNELS:
            await self.coordinator.async_request_refresh()
            data = self.coordinator.data
            if data is None:
                raise HomeAssistantError("EPG data is not available yet")
            return build_channels_browse(data)

        if media_content_id == MEDIA_RECORDINGS:
            return await self._async_browse_recordings()

        if media_content_id == MEDIA_CONTINUE:
            return build_assets_browse(
                "Continuer à regarder",
                MEDIA_CONTINUE,
                MEDIA_REPLAY_PREFIX,
                await async_fetch_continue_watching(self._api),
                "Rien à continuer",
            )

        if media_content_id == MEDIA_TONIGHT_EPG:
            return await self._async_browse_tonight_epg(data)

        if media_content_id.startswith(f"{MEDIA_CHANNEL_PREFIX}:"):
            channel_id = media_content_id.split(":", 1)[1]
            return await self._async_browse_programs(data, channel_id)

        if media_content_id.startswith(f"{MEDIA_PROGRAM_PREFIX}:"):
            return await self._async_browse_cast_targets(data, media_content_id)

        if media_content_id.startswith(f"{MEDIA_LIVE_PREFIX}:"):
            return await self._async_browse_cast_targets(data, media_content_id)

        if media_content_id.startswith(f"{MEDIA_REPLAY_PREFIX}:"):
            return await self._async_browse_cast_targets(data, media_content_id)

        if media_content_id.startswith(f"{MEDIA_PROGRAM_EPISODES_PREFIX}:"):
            return await self._async_browse_program_episodes(media_content_id)

        if media_content_id.startswith(f"{MEDIA_AIRING_PREFIX}:"):
            return await self._async_browse_airing(media_content_id)

        if media_content_id.startswith(f"{MEDIA_EPISODE_PREFIX}:"):
            return await self._async_browse_cast_targets(data, media_content_id)

        if media_content_id.startswith(f"{MEDIA_RECORDING_PREFIX}:"):
            return await self._async_browse_recording(data, media_content_id)

        if media_content_id.startswith(f"{MEDIA_SEARCH_INPUT_PREFIX}:"):
            buffer = media_content_id.split(":", 1)[1]
            return build_search_input_browse(buffer)

        if media_content_id == MEDIA_SEARCH:
            return await self._async_browse_search_home()

        if media_content_id.startswith(f"{MEDIA_SEARCH_PREFIX}:"):
            query = media_content_id.split(":", 1)[1]
            if "?" in query or "=" in query:
                query = unquote(query)
            return await self._async_browse_search_results(query)

        if "?" in media_content_id:
            base_id, query_string = media_content_id.split("?", 1)
            params = parse_qs(query_string)
            search_query = params.get("search", params.get("query", [None]))[0]
            if search_query and base_id in (MEDIA_SEARCH, MEDIA_ROOT):
                return await self._async_browse_search_results(unquote(search_query))

        if media_content_id.startswith(f"{MEDIA_SEARCH_RESULT_PREFIX}:"):
            return await self._async_browse_cast_targets(data, media_content_id)

        return build_root_browse()

    async def async_search_media(self, query: SearchMediaQuery) -> SearchMedia:
        """Service the media browser search box via the existing search."""
        browse = await self._async_browse_search_results(query.search_query)
        return SearchMedia(result=list(browse.children or []))

    async def async_play_media(
        self,
        media_type: str,
        media_id: str,
        **kwargs: Any,
    ) -> None:
        if media_id.startswith(f"{MEDIA_SEARCH_PREFIX}:"):
            query = media_id.split(":", 1)[1]
            await self._async_perform_search(query)
            return

        if media_id.startswith(f"{MEDIA_RECORD_ACTION_PREFIX}:"):
            await self._async_record_action(media_id.split(":", 1)[1])
            return

        if media_id.startswith(f"{MEDIA_RECORD_PREFIX}:"):
            await self._async_schedule_recording(media_id)
            return

        if media_id.startswith("play_local:"):
            # Format: play_local:SESSION_ID:media_id, the session of the panel's
            # page that plays it
            session_id, _, local_media_id = media_id.split(":", 1)[1].partition(":")
            await self._async_play_local(local_media_id, session_id)
            return

        if media_id.startswith("stop_local"):
            # Format: stop_local:SESSION_ID or stop_local
            parts = media_id.split(":", 1)
            stop_session_id = parts[1] if len(parts) > 1 else None
            self._async_stop_local_stream(stop_session_id)
            return

        if media_id.startswith(f"{MEDIA_CAST_PREFIX}:"):
            # Format: cast:ENCODED_TARGET:BASE_MEDIA_ID
            parts = media_id.split(":", 2)
            if len(parts) == 3:
                _, encoded_target, base_media_id = parts
                # An automation may have kept an id from when it named a receiver
                for receiver in ("native:", "custom:"):
                    base_media_id = base_media_id.removeprefix(receiver)
                await self._async_cast_or_switch(
                    base_media_id, self._decode_cast_target(encoded_target)
                )
                return

        if media_id.startswith(f"{MEDIA_CAST_NEXT_PREFIX}:"):
            # Format: cast_next:ENCODED_HOST:BASE_MEDIA_ID, for what follows the
            # episode that the host played to its end
            _, encoded_host, next_id = media_id.split(":", 2)
            await self._async_cast_next(next_id, self._decode_cast_target(encoded_host))
            return

        # If already casting, go on with the focused target
        session = self._focused_session
        if session and session.connected:
            targets = [session.host]
        else:
            targets = await self._async_get_cast_targets()
        if len(targets) != 1:
            raise HomeAssistantError("Aucun Chromecast choisi")
        await self._async_cast_or_switch(media_id, targets[0])

    async def _async_in_turn(
        self, host: str, work: Callable[[], Awaitable[None]]
    ) -> None:
        """Do [work] once nothing else starts or stops a cast on [host].

        Once begun it goes on even if the caller is cancelled, as the thread it
        waits for does: the next one has to wait for that too.
        """
        lock = self._cast_turns.setdefault(host, asyncio.Lock())
        await lock.acquire()

        async def turn() -> None:
            try:
                await work()
            finally:
                lock.release()

        await asyncio.shield(self.hass.async_create_task(turn()))

    async def _async_cast_or_switch(self, media_id: str, target: str) -> None:
        """Cast media, using quick switch if already connected to same target."""
        asked_at = time.monotonic()
        host = self._resolve_cast_target(target) or target

        async def cast() -> None:
            session = self._cast_sessions.get(host)
            if (
                session
                and session.content_id == media_id
                and session.cast_at > asked_at
            ):
                # Cast while this waited: asked for twice, as by a double click
                return

            await self._async_cast_now(media_id, target, host)
            if session := self._cast_sessions.get(host):
                session.cast_again = False

        await self._async_in_turn(host, cast)

    async def _async_cast_next(self, media_id: str, host: str) -> None:
        """Cast the next episode to [host], which has the focus if it had it.

        Not over something else: the viewer may have chosen it as the last one
        ended, and several pages may ask for the same next one.
        """
        ended = self._cast_finished
        take_focus = ended is not None and ended.had_focus and ended.host == host

        async def cast() -> None:
            if host not in self._cast_sessions:
                await self._async_cast_now(media_id, host, host, take_focus)

        await self._async_in_turn(host, cast)

    async def _async_cast_now(
        self, media_id: str, target: str, host: str, take_focus: bool = True
    ) -> None:
        """Cast media to [target], in the turn of its [host]."""
        # Full cast unless already casting to this target and it can switch
        session = self._cast_sessions.get(host)
        if not (
            session
            and session.connected
            and await self._async_try_quick_switch(media_id, host, take_focus)
        ):
            await self._async_cast_media(media_id, target, take_focus)
        session = self._cast_sessions.get(host)
        if session:
            session.cast_at = time.monotonic()

    async def _async_cast_again(self, session: CastSessionState) -> None:
        """Cast what [session] plays once more, as the device never got it."""
        host = session.host

        async def cast() -> None:
            # Unless stopped, or something else was cast, while this waited
            media_id = session.content_id
            if (
                self._cast_sessions.get(host) is not session
                or session.cast_again
                or not is_load_lost(session.connection)
                or not media_id
            ):
                return
            session.cast_again = True
            _LOGGER.info("%s did not get %s, casting again", host, media_id)
            await self._async_cast_now(media_id, host, host, take_focus=False)
            if new := self._cast_sessions.get(host):
                new.cast_again = True

        try:
            await self._async_in_turn(host, cast)
        except HomeAssistantError as err:
            _LOGGER.warning("Could not cast again to %s: %s", host, err)

    async def _async_try_quick_switch(
        self, media_id: str, target_host: str, take_focus: bool = True
    ) -> bool:
        """Try to quick switch media on a cast. Returns True if successful."""
        session = self._cast_sessions.get(target_host)
        if not session or not session.connected:
            return False

        try:
            content = await self._async_cast_content(media_id)
            title, is_live, custom_data = content[:3]

            _LOGGER.debug(
                "Attempting quick switch to %s on %s",
                title,
                target_host,
            )

            self._check_not_removed()
            # Before the load, whose status clears it, and before the place to
            # start from is read: the same film may be cast again.
            await self._async_save_position(session, session.position_reached())
            start = await self._async_resume_position(media_id, content)

            success = await async_cast_switch_media(
                self.hass,
                target_host,
                custom_data["stream_url"],
                custom_data["content_type"],
                custom_data,
                title,
                is_live,
                start,
            )

            if success:
                session.title = title
                session.content_id = media_id
                session.is_live = is_live
                session.up_next = content.up_next
                session.position = start or 0.0
                session.duration = None
                session.position_updated_at = None
                session.read_duration()
                session.player_state = MediaPlayerState.PLAYING
                # Set as focused cast
                if take_focus:
                    self._active_cast_target = target_host
                if self._active_cast_target == target_host:
                    self._sync_state_from_session(session)
                self.async_write_ha_state()
                _LOGGER.info("Quick switched to: %s", title)
                return True
            session.position = None  # Saved already

        # Whatever failed, the caller falls back to a full cast.
        except Exception as err:  # noqa: BLE001
            _LOGGER.debug("Quick switch preparation failed: %s", err)

        return False

    async def _async_play_local(self, media_id: str, session_id: str) -> None:
        """Play media in the panel's page of [session_id] by resolving stream URL."""
        # Acquire stream slot before starting playback
        self._acquire_stream_slot(session_id)
        ask = self._local_asks[session_id] = object()

        try:
            asset_url, title, is_live = self._build_cast_request(media_id)
            asset_data, up_next = await self._async_resolve_stream(asset_url)
            # With what the panel needs to look for the ad breaks, as the custom
            # receiver does.
            content = Content(
                title,
                is_live,
                self._break_custom_data(asset_url, asset_data),
                asset_data,
                up_next,
            )
            start = await self._async_resume_position(media_id, content)
            # Nothing waits from here until the stream is noted
            if self._local_asks.get(session_id) is not ask:
                _LOGGER.debug(
                    "Page %s left, stopped or chose something else before its "
                    "stream was found",
                    session_id[:8],
                )
                return

            _LOGGER.debug(
                "Local play asset data (session=%s): %s",
                session_id[:8],
                json.dumps(asset_data, default=str),
            )

            # The last one begun is the last one here
            self._local_streams.pop(session_id, None)
            self._local_streams[session_id] = LocalStream(
                media_id,
                content,
                start,
                PlaceTeller(
                    self.hass, self._entry, self._api, asset_data, content.credits_sec
                ),
            )

            # Only change entity state if no cast is active
            # (cast-driven state takes priority for the entity)
            if not self._cast_sessions:
                self._attr_state = MediaPlayerState.PLAYING
                self._attr_media_title = title

            # Expose the internal media id, not the signed stream URL, which
            # would otherwise be persisted in the recorder. The frontend
            # receives the URL through the local_streams attribute instead,
            # which the recorder leaves out.
            self._attr_media_content_id = media_id
            self._attr_media_content_type = self._extract_stream_attrs(asset_data)[
                "content_type"
            ]

            self.async_write_ha_state()
            _LOGGER.info(
                "Molotov playing locally (session=%s): %s",
                session_id[:8],
                title,
            )

        except MolotovApiError as err:
            if self._local_asks.get(session_id) is not ask:
                _LOGGER.debug("Failed, but no longer asked for: %s", err)
                return
            if not self._local_streams and not self._cast_sessions:
                self._attr_state = MediaPlayerState.IDLE
            _LOGGER.debug(
                "MolotovApiError caught: user_message=%r, str=%s",
                err.user_message,
                str(err)[:200],
            )
            message = err.user_message or str(err)
            raise HomeAssistantError(f"Échec de lecture: {message}") from err
        finally:
            if self._local_asks.get(session_id) is ask:
                del self._local_asks[session_id]
            if (
                session_id not in self._local_streams
                and session_id not in self._local_asks
            ):
                self._release_stream_slot(session_id)

    @callback
    def _async_note_place(
        self, session_id: str, stream_url: str, position: float, duration: float
    ) -> None:
        """Save where a page is in the stream it plays, and tell Molotov."""
        stream = self._local_streams.get(session_id)
        # It may tell of what it played before this one
        if stream is None or stream_url != self._extract_stream_attrs(
            stream.content.asset_data
        ).get("url"):
            return
        if not stream.content.is_live:
            self._resume_store.async_note_position(
                stream.media_id,
                position,
                duration,
                stream.content.title,
                stream.content.credits_sec,
            )
            stream.teller.async_tell(position, duration)

    @callback
    def _async_stop_local_stream(self, session_id: str | None = None) -> None:
        """Stop local stream(s) without affecting cast sessions."""
        if session_id:
            # Stop specific session
            self._local_asks.pop(session_id, None)
            if session_id not in self._local_streams:
                return
            del self._local_streams[session_id]
            self._release_stream_slot(session_id)
        else:
            # Stop all local streams
            self._local_asks.clear()
            if not self._local_streams:
                return
            for sid in list(self._local_streams):
                self._release_stream_slot(sid)
            self._local_streams.clear()

        if not self._cast_sessions:
            self._sync_state_from_local()
        self.async_write_ha_state()

    async def _async_perform_search(self, query: str) -> None:
        """Perform a search and cache results for browsing."""
        if not query.strip():
            return

        try:
            data = await self._api.async_search(query)
            results = parse_papi_search(data, self._api)
            self._set_search_cache(query, results)
            _LOGGER.info(
                "Search for '%s' completed with %d results. "
                "Browse to Search folder to see results.",
                query,
                len(results),
            )
        except MolotovApiError as err:
            _LOGGER.error("Search failed: %s", err)
            raise HomeAssistantError(f"La recherche a échoué: {err}") from err

    async def _async_schedule_recording(self, media_id: str) -> None:
        """Schedule a DVR recording for a live airing."""
        # Format: record:ASSET_ID:IS_UPCOMING
        parts = media_id.split(":")
        if len(parts) < 2 or not parts[1]:
            raise HomeAssistantError("Invalid recording identifier")
        asset_id = parts[1]
        is_upcoming = len(parts) > 2 and parts[2] == "1"
        try:
            await self._api.async_add_recording(asset_id, is_upcoming=is_upcoming)
        except MolotovApiError as err:
            message = (
                err.user_message or "Échec de la programmation de l'enregistrement"
            )
            raise HomeAssistantError(message) from err
        finally:
            self._recording_cache = None
        _LOGGER.info("Scheduled recording for airing %s", asset_id)

    async def _async_record_actions(
        self, asset_id: str
    ) -> list[tuple[str, RecordAction]]:
        """Return the record buttons of an airing's page, with their keys.

        The page says what can be done (the episode, the whole series, or stop
        recording the series), with the call to make for each. Empty when the
        page cannot be had or offers none: the episode recording alone is
        offered then.
        """
        try:
            page = await self._api.async_get_program_details(asset_id, kind="program")
        except MolotovApiError as err:
            _LOGGER.debug("No record buttons for %s: %s", asset_id, err)
            return []
        now = dt_util.utcnow()
        self._record_actions = {
            key: kept
            for key, kept in self._record_actions.items()
            if now - kept[0] < RECORD_ACTION_TTL
        }
        found: list[tuple[str, RecordAction]] = []
        for action in parse_record_actions(page):
            # Sent with the session's token: only to the backend's own hosts.
            if not is_backend_url(action.url):
                continue
            key = hashlib.sha256(
                json.dumps([action.url, action.payload], sort_keys=True).encode()
            ).hexdigest()[:16]
            self._record_actions[key] = (now, action)
            found.append((key, action))
        return found

    async def _async_record_children(
        self, asset_id: str, is_upcoming: bool
    ) -> list[BrowseMedia]:
        """Build the browse entries that record an airing."""
        choices: list[tuple[str, str]] = []
        for key, action in await self._async_record_actions(asset_id):
            stop = "stop" in str(action.payload.get("action_name", "")).lower()
            title = f"{'⏹' if stop else '⏺'} {action.label}"
            choices.append((title, f"{MEDIA_RECORD_ACTION_PREFIX}:{key}"))
        if not choices:
            media_id = f"{MEDIA_RECORD_PREFIX}:{asset_id}:{'1' if is_upcoming else '0'}"
            choices.append(("⏺ Programmer l'enregistrement", media_id))
        return [
            BrowseMedia(
                title=title,
                media_class=MediaClass.VIDEO,
                media_content_id=media_id,
                media_content_type=MEDIA_RECORD_PREFIX,
                can_play=True,
                can_expand=False,
            )
            for title, media_id in choices
        ]

    async def _async_browse_airing(self, media_content_id: str) -> BrowseMedia:
        """Browse what records an episode to come."""
        payload = decode_asset_payload_from_media_id(media_content_id) or {}
        asset_id = payload.get("asset")
        if not isinstance(asset_id, str) or not re.fullmatch(r"LIVE_\w+", asset_id):
            raise HomeAssistantError("Invalid airing ID")
        return BrowseMedia(
            title=str(payload.get("title") or asset_id),
            media_class=MediaClass.DIRECTORY,
            media_content_id=media_content_id,
            media_content_type=MEDIA_AIRING_PREFIX,
            can_play=False,
            can_expand=True,
            children=await self._async_record_children(asset_id, True),
        )

    async def _async_record_action(self, key: str) -> None:
        """Make the call of a record button offered in the browser."""
        kept = self._record_actions.get(key)
        if kept is None:
            raise HomeAssistantError(
                "Cette action n'est plus proposée : rouvrez le programme"
            )
        action = kept[1]
        try:
            await self._api.async_post_action(action.url, action.payload)
        except MolotovApiError as err:
            raise HomeAssistantError(
                err.user_message or f"Échec : {action.label}"
            ) from err
        finally:
            # The recordings may have changed, whatever the answer.
            self._recording_cache = None
        _LOGGER.info("Done: %s", action.label)

    async def _async_browse_now_playing(self, data: EpgData) -> BrowseMedia:
        channels = favourites_first(data.channels, self._favourites)
        if not channels:
            return BrowseMedia(
                title="En direct",
                media_class=MediaClass.DIRECTORY,
                media_content_id=MEDIA_NOW_PLAYING,
                media_content_type="directory",
                can_play=False,
                can_expand=True,
                children=[],
            )

        now = dt_util.utcnow()
        children: list[BrowseMedia] = []
        with_current = 0

        for channel in channels:
            current_program = find_current_program(channel, now)

            if current_program:
                with_current += 1
                start_ts = int(current_program.start.timestamp())
                end_ts = int(current_program.end.timestamp())
                title = current_program.title
                if current_program.episode_title:
                    title = f"{title} - {current_program.episode_title}"
                display_title = f"{channel.label} - {title}"
                media_id = (
                    f"{MEDIA_PROGRAM_PREFIX}:{channel.channel_id}:{start_ts}:{end_ts}"
                )
                # Append description if available (base64 encoded after |)
                if current_program.description:
                    import base64

                    desc_encoded = (
                        base64.urlsafe_b64encode(
                            current_program.description.encode("utf-8")
                        )
                        .decode("ascii")
                        .rstrip("=")
                    )
                    media_id = f"{media_id}|{desc_encoded}"
                media_class = MediaClass.TV_SHOW
                thumb = (
                    current_program.thumbnail
                    or current_program.poster
                    or channel.poster
                )
            else:
                display_title = f"{channel.label} - Direct"
                media_id = f"{MEDIA_LIVE_PREFIX}:{channel.channel_id}"
                media_class = MediaClass.CHANNEL
                thumb = channel.poster

            children.append(
                BrowseMedia(
                    title=display_title,
                    media_class=media_class,
                    media_content_id=media_id,
                    media_content_type=media_id.split(":", 1)[0],
                    can_play=False,
                    can_expand=True,
                    thumbnail=thumb,
                )
            )

        _LOGGER.debug(
            "Now playing: %d/%d channels have current program",
            with_current,
            len(channels),
        )

        return BrowseMedia(
            title="En direct",
            media_class=MediaClass.DIRECTORY,
            media_content_id=MEDIA_NOW_PLAYING,
            media_content_type="directory",
            can_play=False,
            can_expand=True,
            children=children,
        )

    async def _async_browse_recordings(self) -> BrowseMedia:
        assets = self._get_cached_assets(self._recording_cache)
        if assets is None:
            assets = await async_fetch_recordings(self._api)
            self._recording_cache = (dt_util.utcnow(), assets)
        return build_assets_browse(
            "Enregistrements",
            MEDIA_RECORDINGS,
            MEDIA_RECORDING_PREFIX,
            assets,
            NO_RECORDING,
        )

    async def _async_browse_recording(
        self, data: EpgData, media_content_id: str
    ) -> BrowseMedia:
        """Browse a show's folder of recordings, or a recording's devices."""
        payload = decode_asset_payload_from_media_id(media_content_id) or {}
        folder = payload.get("folder")
        if not isinstance(folder, str) or not folder:
            return await self._async_browse_cast_targets(data, media_content_id)
        assets = await async_fetch_recordings(self._api, folder)
        title = payload.get("title")
        return build_assets_browse(
            title if isinstance(title, str) and title else "Enregistrements",
            media_content_id,
            MEDIA_RECORDING_PREFIX,
            assets,
            NO_RECORDING,
        )

    async def _async_tonight_guide(self) -> EpgData:
        """Fetch the guide up to midnight, without a channel if it cannot be had."""
        midnight = dt_util.now().replace(hour=23, minute=59, second=59, microsecond=0)
        try:
            raw = await self._api.async_get_epg(end=midnight.astimezone(dt_util.UTC))
        except MolotovApiError as err:
            _LOGGER.warning("Tonight EPG fetch failed: %s", err)
            return EpgData(channels=[])
        self._tonight_guide = parse_fubo_epg(raw)
        return self._tonight_guide

    async def _async_browse_tonight_epg(self, data: EpgData) -> BrowseMedia:
        """Browse tonight's EPG (20:00-24:00) for all channels."""
        now = dt_util.now()
        # Create today's date at midnight local time
        today_midnight = now.replace(hour=0, minute=0, second=0, microsecond=0)
        # Tonight window: 20:00 to 24:00 local time
        tonight_start = today_midnight.replace(hour=20)
        tonight_end = today_midnight.replace(hour=23, minute=59, second=59)

        # Convert to UTC for comparison with program times
        tonight_start_utc = tonight_start.astimezone(dt_util.UTC)
        tonight_end_utc = tonight_end.astimezone(dt_util.UTC)

        _LOGGER.debug(
            "Fetching tonight EPG: from=%s to=%s (UTC: %s to %s)",
            tonight_start.isoformat(),
            tonight_end.isoformat(),
            tonight_start_utc.isoformat(),
            tonight_end_utc.isoformat(),
        )

        # Fetch EPG feed (has full schedules for ~30 channels)
        guide = await self._async_tonight_guide()
        epg_channels_by_id = {ch.channel_id: ch for ch in guide.channels}

        # Build initial channel set from EPG + coordinator
        channels_by_id: dict[str, EpgChannel] = dict(epg_channels_by_id)
        for ch in data.channels:
            if ch.channel_id not in channels_by_id and ch.programs:
                channels_by_id[ch.channel_id] = copy(ch)

        _LOGGER.debug(
            "Tonight EPG initial: %d from EPG feed, %d total with coordinator",
            len(epg_channels_by_id),
            len(channels_by_id),
        )

        # Note: per-channel endpoint (v3.1/remote/programs/from-channel) returns
        # replay/VOD content, not EPG schedules. Only the EPG feed (~30 channels)
        # and live/sections (current program) provide tonight data.
        # During prime time (20:00+), live/sections data from the coordinator
        # will match the tonight filter, adding ~150 more channels automatically.
        tonight_21h_utc = tonight_start_utc + timedelta(hours=1)

        channels = list(channels_by_id.values())

        children: list[BrowseMedia] = []
        now_utc = dt_util.utcnow()

        for channel in channels:
            programs = channel.programs
            if not programs:
                continue

            # Filter programs for tonight:
            # - Include if starts between 20:00 and 24:00
            # - If starts before 20:00, only include if ends after 21:00
            tonight_programs = [
                p
                for p in programs
                if (tonight_start_utc <= p.start <= tonight_end_utc)
                or (p.start < tonight_start_utc and p.end > tonight_21h_utc)
            ]

            if not tonight_programs:
                continue

            # Sort by start time and add programs as flat list with channel info
            tonight_programs.sort(key=lambda p: p.start)

            for program in tonight_programs:
                start_ts = int(program.start.timestamp())
                end_ts = int(program.end.timestamp())

                # Check if currently live
                is_live = program.start <= now_utc < program.end
                status = "🔴 " if is_live else ""

                title = program.title
                if program.episode_title:
                    title = f"{program.title} - {program.episode_title}"

                # Format time in local timezone
                start_local = program.start.astimezone(now.tzinfo)
                end_local = program.end.astimezone(now.tzinfo)
                time_str = (
                    f"{start_local.strftime('%H:%M')}-{end_local.strftime('%H:%M')}"
                )

                # Flat structure: encode channel and program info in media_content_id
                # Format: tonight_program:channel_id:channel_name:channel_thumb:start_ts:end_ts:description
                channel_thumb_encoded = quote(channel.poster or "", safe="")
                channel_name_encoded = quote(channel.label, safe="")
                description_encoded = quote(program.description or "", safe="")
                children.append(
                    BrowseMedia(
                        title=f"{status}{time_str} {title}",
                        media_class=MediaClass.TV_SHOW,
                        media_content_id=(
                            f"tonight_program:{channel.channel_id}:{channel_name_encoded}:"
                            f"{channel_thumb_encoded}:{start_ts}:{end_ts}:{description_encoded}"
                        ),
                        media_content_type="tonight_program",
                        can_play=False,
                        can_expand=True,
                        thumbnail=program.thumbnail or program.poster,
                    )
                )
        _LOGGER.debug(
            "Tonight EPG: %d programs for tonight from %d total channels",
            len(children),
            len(channels),
        )
        if not children:
            children.append(
                note_browse_child("Aucun programme disponible pour ce soir")
            )

        return BrowseMedia(
            title="Ce soir",
            media_class=MediaClass.DIRECTORY,
            media_content_id=MEDIA_TONIGHT_EPG,
            media_content_type="directory",
            can_play=False,
            can_expand=True,
            children=children,
        )

    async def _async_browse_search_home(self) -> BrowseMedia:
        """Browse search home with cached results or suggestions."""
        search_cache = self._get_search_cache()
        if search_cache:
            cached_at, query, results = search_cache
            if dt_util.utcnow() - cached_at < SEARCH_CACHE_TTL:
                browse = build_search_results_browse(
                    f"Recherche: {query}",
                    f"{MEDIA_SEARCH_PREFIX}:{query}",
                    results,
                    self.coordinator.data,
                    show_search=True,
                )
                browse.children = [
                    BrowseMedia(
                        title="⌨️ Taper votre recherche...",
                        media_class=MediaClass.DIRECTORY,
                        media_content_id=f"{MEDIA_SEARCH_INPUT_PREFIX}:",
                        media_content_type="directory",
                        can_play=False,
                        can_expand=True,
                    ),
                    *(browse.children or []),
                ]
                return browse

        children: list[BrowseAsset] = []
        browse = build_search_results_browse(
            "Recherche",
            MEDIA_SEARCH,
            children,
            self.coordinator.data,
            show_search=True,
        )

        browse.children = [
            BrowseMedia(
                title="⌨️ Taper votre recherche...",
                media_class=MediaClass.DIRECTORY,
                media_content_id=f"{MEDIA_SEARCH_INPUT_PREFIX}:",
                media_content_type="directory",
                can_play=False,
                can_expand=True,
            ),
            *(browse.children or []),
        ]

        return browse

    async def _async_browse_search_results(self, query: str) -> BrowseMedia:
        """Browse search results for a query."""
        if not query.strip():
            return await self._async_browse_search_home()

        search_cache = self._get_search_cache()
        if search_cache:
            cached_at, cached_query, cached_results = search_cache
            if (
                cached_query == query
                and dt_util.utcnow() - cached_at < SEARCH_CACHE_TTL
            ):
                return build_search_results_browse(
                    f"Recherche: {query}",
                    f"{MEDIA_SEARCH_PREFIX}:{query}",
                    cached_results,
                    self.coordinator.data,
                    show_search=True,
                )

        try:
            data = await self._api.async_search(query)
            results = parse_papi_search(data, self._api)
            _LOGGER.debug("Search for '%s' returned %d results", query, len(results))
            self._set_search_cache(query, results)
            return build_search_results_browse(
                f"Recherche: {query}",
                f"{MEDIA_SEARCH_PREFIX}:{query}",
                results,
                self.coordinator.data,
                show_search=True,
            )
        except MolotovApiError as err:
            _LOGGER.warning("Search failed: %s", err)
            return BrowseMedia(
                title=f"Recherche: {query}",
                media_class=MediaClass.DIRECTORY,
                media_content_id=f"{MEDIA_SEARCH_PREFIX}:{query}",
                media_content_type="directory",
                can_play=False,
                can_expand=True,
                children=[
                    note_browse_child(f"Échec de la recherche: {err}", MEDIA_SEARCH)
                ],
            )

    async def _async_browse_program_episodes(
        self, media_content_id: str
    ) -> BrowseMedia:
        """Browse episodes for a program from encoded content ID."""
        parts = media_content_id.split(":", 3)
        if len(parts) < 3:
            raise HomeAssistantError("Invalid program episodes ID")

        channel_id = parts[1]
        program_id = parts[2]
        title = parts[3] if len(parts) > 3 else None

        return await async_fetch_program_episodes(
            self._api, channel_id, program_id, title
        )

    async def _async_browse_programs(
        self, data: EpgData, channel_id: str
    ) -> BrowseMedia:
        channel = find_channel(data, channel_id)
        if channel is None:
            raise HomeAssistantError("Channel was not found in the EPG")

        # The single /epg fetch already populates each channel's programmes.
        return await self._async_browse_programs_with_replays(data, channel)

    async def _async_browse_programs_with_replays(
        self, data: EpgData, channel: EpgChannel
    ) -> BrowseMedia:
        channel_id = channel.channel_id

        _LOGGER.debug(
            "Browsing channel %s (%s), has %d programs in EPG",
            channel.label,
            channel_id,
            len(channel.programs),
        )

        now = dt_util.utcnow()
        children: list[BrowseMedia] = []
        on_air = find_current_program(channel, now)
        replays, on_demand = await self._async_channel_catch_up(
            channel_id, on_air.start if on_air else None
        )
        if on_air and on_demand:
            # What airs now is also on demand: offered from its beginning.
            children.append(
                episode_browse_child(
                    on_demand,
                    title=f"⏮ Replay depuis le début - {on_demand.title}",
                    from_start=True,
                )
            )
        if on_air is None:
            children.append(
                BrowseMedia(
                    title=f"▶ Direct - {channel.label}",
                    media_class=MediaClass.CHANNEL,
                    media_content_id=f"{MEDIA_LIVE_PREFIX}:{channel.channel_id}",
                    media_content_type=MEDIA_LIVE_PREFIX,
                    can_play=False,
                    can_expand=True,
                    thumbnail=channel.poster,
                )
            )

        for program in channel.programs:
            start_ts = int(program.start.timestamp())
            end_ts = int(program.end.timestamp())

            if program.start <= now < program.end:
                status = "🔴 "
            elif program.end <= now:
                status = "⏪ "
            else:
                status = ""

            title = program.title
            if program.episode_title:
                title = f"{program.title} - {program.episode_title}"

            children.append(
                BrowseMedia(
                    title=f"{status}{title}",
                    media_class=MediaClass.TV_SHOW,
                    media_content_id=(
                        f"{MEDIA_PROGRAM_PREFIX}:{channel.channel_id}:{start_ts}:{end_ts}"
                    ),
                    media_content_type=MEDIA_PROGRAM_PREFIX,
                    can_play=False,
                    can_expand=True,
                    thumbnail=program.thumbnail or program.poster,
                )
            )

        if replays:
            children.append(
                BrowseMedia(
                    title="━━━ Replays ━━━",
                    media_class=MediaClass.DIRECTORY,
                    media_content_id=f"separator:{channel_id}",
                    media_content_type="separator",
                    can_play=False,
                    can_expand=False,
                )
            )
            children.extend(
                asset_browse_child(asset, MEDIA_REPLAY_PREFIX) for asset in replays
            )

        return BrowseMedia(
            title=channel.label,
            media_class=MediaClass.CHANNEL,
            media_content_id=f"{MEDIA_CHANNEL_PREFIX}:{channel.channel_id}",
            media_content_type=MEDIA_CHANNEL_PREFIX,
            can_play=False,
            can_expand=True,
            thumbnail=channel.poster,
            children=children,
        )

    async def _async_browse_cast_targets(
        self, data: EpgData, base_media_id: str
    ) -> BrowseMedia:
        title = "Sélectionner un Chromecast"
        thumbnail = None
        record_asset_id: str | None = None
        record_upcoming = False
        if base_media_id.startswith(f"{MEDIA_PROGRAM_PREFIX}:"):
            parts = base_media_id.split(":")
            if len(parts) >= 4:
                channel_id = parts[1]
                start_ts = int(parts[2])
                program = find_program(data, channel_id, start_ts)
                if program is None:
                    # The panel may show it since before a restart
                    guide = self._tonight_guide or await self._async_tonight_guide()
                    program = find_program(guide, channel_id, start_ts)
                if program:
                    title = program.title
                    if program.episode_title:
                        title = f"{title} - {program.episode_title}"
                    thumbnail = program.thumbnail or program.poster
                    record_asset_id = program.asset_id
                    record_upcoming = program.start > dt_util.utcnow()
        elif base_media_id.startswith(f"{MEDIA_LIVE_PREFIX}:"):
            channel_id = base_media_id.split(":", 1)[1]
            channel = find_channel(data, channel_id)
            if channel:
                title = f"Direct - {channel.label}"
                thumbnail = channel.poster
        elif base_media_id.startswith(
            (
                f"{MEDIA_REPLAY_PREFIX}:",
                f"{MEDIA_RECORDING_PREFIX}:",
                f"{MEDIA_SEARCH_RESULT_PREFIX}:",
                f"{MEDIA_EPISODE_PREFIX}:",
            )
        ):
            payload = decode_asset_payload_from_media_id(base_media_id)
            if payload:
                title = payload.get("title") or title
                thumbnail = payload.get("thumb")

        targets = await self._async_get_cast_targets()
        children: list[BrowseMedia] = []

        if record_asset_id:
            children += await self._async_record_children(
                record_asset_id, record_upcoming
            )

        for target in targets:
            children.append(
                BrowseMedia(
                    title=f"Caster sur {self._cast_target_name(target)}",
                    media_class=MediaClass.VIDEO,
                    media_content_id=(
                        f"{MEDIA_CAST_PREFIX}:{self._encode_cast_target(target)}"
                        f":{base_media_id}"
                    ),
                    media_content_type=MEDIA_CAST_PREFIX,
                    can_play=True,
                    can_expand=False,
                )
            )
        if not targets:
            children.append(note_browse_child("Aucun Chromecast trouvé"))

        return BrowseMedia(
            title=title,
            media_class=MediaClass.DIRECTORY,
            media_content_id=base_media_id,
            media_content_type="directory",
            can_play=False,
            can_expand=True,
            thumbnail=thumbnail,
            children=children,
        )

    @property
    def sound_mode(self) -> str | None:
        """Return the audio track being played."""
        session = self._focused_session
        if session:
            for name, (kind, track_id) in session.tracks.items():
                if kind == AUDIO and track_id in session.active_tracks:
                    return name
        return None

    @property
    def sound_mode_list(self) -> list[str] | None:
        """Return the audio and subtitle tracks to choose from."""
        session = self._focused_session
        return list(session.tracks.keys()) if session and session.tracks else None

    @property
    def media_position(self) -> int | None:
        """Return current playback position in seconds."""
        session = self._focused_session
        if session and session.position is not None:
            return int(session.position)
        return None

    @property
    def media_duration(self) -> int | None:
        """Return total media duration in seconds."""
        session = self._focused_session
        if session and session.duration is not None:
            return int(session.duration)
        return None

    @property
    def media_position_updated_at(self) -> datetime | None:
        """Return when position was last updated."""
        session = self._focused_session
        return session.position_updated_at if session else None

    @property
    def volume_level(self) -> float | None:
        """Return the volume level (0.0 to 1.0)."""
        session = self._focused_session
        return session.volume if session else None

    @property
    def is_volume_muted(self) -> bool:
        """Return True if volume is muted."""
        session = self._focused_session
        return session.muted if session else False

    @property
    def source_list(self) -> list[str] | None:
        """Return active cast hosts as selectable sources (hosts are unique)."""
        if not self._cast_sessions:
            return None
        return list(self._cast_sessions)

    @property
    def source(self) -> str | None:
        """Return the host of the currently focused cast session."""
        return self._active_cast_target

    async def async_select_source(self, source: str) -> None:
        """Switch the focused cast to a different active session.

        Match on the unique host so two devices playing the same title are
        not confused; the title is accepted as a fallback for compatibility.
        """
        for host, s in self._cast_sessions.items():
            if source in (host, s.title):
                self._active_cast_target = host
                self._sync_state_from_session(s)
                self.async_write_ha_state()
                break

    async def async_select_sound_mode(self, sound_mode: str) -> None:
        """Play another audio track, or show or hide subtitles."""
        session = self._focused_session
        if session and sound_mode in session.tracks:
            wanted = choose_track(session.tracks, session.active_tracks, sound_mode)
            await async_cast_select_tracks(self.hass, session.host, wanted)

    def _make_receiver_handler(self, host: str):
        """Create a per-host callback for whole statuses (pychromecast thread)."""

        def handler(status: dict[str, Any]) -> None:
            self.hass.loop.call_soon_threadsafe(
                self._on_receiver_report_for_host,
                host,
                read_skip_to(status),
                read_clock(status, time.time()),
            )

        return handler

    def _on_receiver_report_for_host(
        self, host: str, skip_to: float | None, clock: int | None
    ) -> None:
        """Keep what the panel shows of the receiver's own status."""
        if self._removed:
            return
        session = self._cast_sessions.get(host)
        if not session:
            return
        if (skip_to, clock) != (session.skip_to, session.clock):
            session.skip_to = skip_to
            session.clock = clock
            self.async_write_ha_state()

    def _make_cast_status_handler(self, host: str):
        """Create a per-host status callback (called from pychromecast thread)."""

        def handler(status: Any, news: str | None) -> None:
            self.hass.loop.call_soon_threadsafe(
                self._on_cast_status_for_host, host, status, news
            )

        return handler

    def _on_cast_status_for_host(
        self, host: str, status: Any, news: str | None = None
    ) -> None:
        """Handle cast status updates for a specific host.

        [news] when it is not of what the session plays: see REPLACED.
        """
        if self._removed or not status:
            return

        session = self._cast_sessions.get(host)
        if not session:
            return

        # A lost or closed channel gives an empty status, at position 0.
        player_state = getattr(status, "player_state", None)
        if player_state == "UNKNOWN":
            return

        if news == NOT_LOADED:
            self.hass.async_create_task(self._async_cast_again(session))
            return

        if news == REPLACED:
            if player_state != "IDLE":
                # Begun while the link was lost, and ours was over then
                session.connected = False
            self.hass.async_create_task(
                self._async_end_session(session, "Replaced by another device")
            )
            return

        # Update media position and duration
        if player_state == "IDLE":
            # It may give 0. What played may still have to be resumed from there.
            session.position = session.position_reached()
            session.position_updated_at = None
        else:
            current_time = getattr(status, "current_time", None)
            duration = getattr(status, "duration", None)

            if current_time is not None:
                session.position = float(current_time)
                session.position_updated_at = dt_util.utcnow()

            if duration is not None and duration > 0:
                session.duration = float(duration)

        # Update player state from cast status
        session.buffering = player_state == "BUFFERING"
        if player_state == "PLAYING":
            session.player_state = MediaPlayerState.PLAYING
        elif player_state == "PAUSED":
            session.player_state = MediaPlayerState.PAUSED
        elif player_state == "IDLE":
            was_idle = session.player_state == MediaPlayerState.IDLE
            session.player_state = MediaPlayerState.IDLE
            # Reclaim the stream slot when playback finishes or is stopped on
            # the device; the health monitor only reaps on app takeover or a
            # lost connection, so a completed item would otherwise keep its
            # slot. Only act on the transition into IDLE to avoid scheduling
            # repeated teardowns, and ignore INTERRUPTED (a new load).
            idle_reason = getattr(status, "idle_reason", None)
            if not was_idle and idle_reason in ("FINISHED", "CANCELLED"):
                self.hass.async_create_task(
                    self._async_end_session(
                        session,
                        f"Playback ended ({idle_reason})",
                        finished=idle_reason == "FINISHED",
                    )
                )
                return

        session.tracks = name_tracks(status.subtitle_tracks or [])
        session.active_tracks = status.current_subtitle_tracks or []

        # Update entity-level state if this is the focused cast
        if host == self._active_cast_target:
            self._sync_state_from_session(session)

        self.async_write_ha_state()

    def _check_not_removed(self) -> None:
        """Give up a cast that the reload of the integration has overtaken."""
        if self._removed:
            raise MolotovCastError("Molotov TV was reloaded during the cast")

    async def _async_cast_content(self, media_id: str) -> Content:
        """Return what [media_id] plays.

        The stream and its DRM are resolved here, as the receiver has no session
        of its own: the custom data tells it all it needs.
        """
        asset_ref, title, is_live = self._build_cast_request(media_id)
        custom_data = self._build_cast_custom_data(media_id)

        asset_data, up_next = await self._async_resolve_stream(asset_ref)
        attrs = self._extract_stream_attrs(asset_data)
        if not attrs["stream_url"]:
            raise MolotovApiError("No stream URL found in asset response")

        custom_data["stream_url"] = attrs["stream_url"]
        custom_data["content_type"] = attrs["content_type"]
        if attrs["license_url"] and attrs["drm_token"]:
            custom_data["license_url"] = attrs["license_url"]
            custom_data["drm_token"] = attrs["drm_token"]
            # Do NOT set custom_data["asset_id"]: the receiver appends
            # assetId= to the license URL only for the legacy Molotov
            # endpoint, which would corrupt Fubo's final DRMtoday URL.
        content = Content(title, is_live, custom_data, asset_data, up_next)
        custom_data.update(self._playhead_custom_data(asset_data, content.credits_sec))
        custom_data.update(self._break_custom_data(asset_ref, asset_data))
        return content

    async def _async_cast_media(
        self,
        media_id: str,
        cast_target_override: str | None,
        take_focus: bool = True,
    ) -> None:
        # Acquire a dedicated stream slot for this cast so it does not steal
        # the entity-level slot that may belong to an active local stream.
        cast_slot_id = self._acquire_stream_slot(str(uuid.uuid4()))
        slot_assigned = False

        try:
            await self._api.async_ensure_logged_in()

            cast_target = cast_target_override
            if not cast_target:
                targets = await self._async_get_cast_targets()
                if len(targets) == 1:
                    cast_target = targets[0]
            resolved_target = self._resolve_cast_target(cast_target)
            if not resolved_target:
                if cast_target:
                    raise HomeAssistantError(
                        "Chromecast host was not available for the selected target"
                    )
                raise HomeAssistantError(
                    "No Chromecast target configured in Molotov TV options"
                )

            content = await self._async_cast_content(media_id)
            title, is_live, custom_data = content[:3]

            _LOGGER.debug(
                "Casting to %s: app_id=%s, stream_url=%s, content_type=%s, title=%s, is_live=%s",
                resolved_target,
                CUSTOM_RECEIVER_APP_ID,
                custom_data["stream_url"][:100],
                custom_data["content_type"],
                title,
                is_live,
            )
            _LOGGER.debug("Cast custom_data keys: %s", list(custom_data.keys()))

            self._check_not_removed()
            await async_cast_media(
                self.hass,
                cast_target=resolved_target,
                app_id=CUSTOM_RECEIVER_APP_ID,
                asset_url=custom_data["stream_url"],
                content_type=custom_data["content_type"],
                custom_data=custom_data,
                title=title,
                is_live=is_live,
            )

            # Create or update session for this host
            session = CastSessionState(
                host=resolved_target,
                connection=get_cast_connection(resolved_target),
                entity_id=self._find_cast_entity(resolved_target),
                title=title,
                content_id=media_id,
                is_live=is_live,
                up_next=content.up_next,
                position=0.0,
                connected=True,
                player_state=MediaPlayerState.PLAYING,
                stream_id=cast_slot_id,
            )

            # Get initial volume from Chromecast
            volume_info = await async_get_cast_volume(self.hass, resolved_target)
            if volume_info:
                session.volume, session.muted = volume_info

            # End any prior session on this target first so its stream slot
            # and health monitor are released before we replace it (e.g. when
            # a quick switch fell back to a full cast on the same device).
            take_focus |= self._active_cast_target == resolved_target
            replaced = self._cast_sessions.get(resolved_target)
            if replaced:
                await self._async_end_session(
                    replaced, "Replaced by new cast on same target"
                )

            if self._removed:
                _close_connection(session)
            self._check_not_removed()

            # Nothing waits from here to the monitor: a removal finds all or none
            self._cast_sessions[resolved_target] = session
            slot_assigned = True
            await self._async_start_health_monitor_for(session)
            self._cast_finished = None

            # Update entity-level state
            if take_focus or not self._active_cast_target:
                self._active_cast_target = resolved_target
                self._sync_state_from_session(session)

            await async_cast_register_listener(
                self.hass,
                resolved_target,
                self._make_cast_status_handler(resolved_target),
                self._make_receiver_handler(resolved_target),
            )
            session.read_duration()

            start = await self._async_resume_position(media_id, content)
            if start:
                _LOGGER.info("Resuming %s at position %.1f", title, start)
                # Small delay to let cast stabilize
                await asyncio.sleep(1)
                await async_cast_seek(self.hass, resolved_target, start)

            self.async_write_ha_state()
            _LOGGER.debug(
                "Cast started, tracking entity: %s (target: %s)",
                session.entity_id,
                resolved_target,
            )
        except MolotovCastError as err:
            raise HomeAssistantError(str(err)) from err
        except MolotovApiError as err:
            _LOGGER.error("Failed to resolve stream: %s", err)
            message = err.user_message or str(err)
            raise HomeAssistantError(f"Échec de lecture: {message}") from err
        finally:
            if not slot_assigned:
                self._release_stream_slot(cast_slot_id)

    def _find_cast_entity(self, host: str) -> str | None:
        """Find the media_player entity ID for a Chromecast host."""
        _LOGGER.debug("Looking for cast entity with host %s", host)

        for entity_id in self.hass.states.async_entity_ids("media_player"):
            state = self.hass.states.get(entity_id)
            if not state:
                continue

            attrs = state.attributes
            entity_host = (
                attrs.get("host")
                or attrs.get("address")
                or attrs.get("ip_address")
                or attrs.get("ip")
            )

            if entity_host == host:
                _LOGGER.debug("Found cast entity %s by host attribute", entity_id)
                return entity_id

            if "cast" in entity_id or attrs.get("app_id"):
                resolved = self._resolve_cast_target(entity_id)
                _LOGGER.debug(
                    "Checking entity %s: resolved=%s, target=%s",
                    entity_id,
                    resolved,
                    host,
                )
                if resolved == host:
                    _LOGGER.debug("Found cast entity %s by resolution", entity_id)
                    return entity_id

        registry = er.async_get(self.hass)
        if hasattr(er, "async_entries_for_domain"):
            entries = er.async_entries_for_domain(registry, "media_player")
        else:
            entries = [
                entry
                for entry in registry.entities.values()
                if entry.domain == "media_player"
            ]

        for entry in entries:
            if entry.platform != "cast":
                continue
            if entry.disabled_by is not None:
                continue
            resolved = self._resolve_cast_target(entry.entity_id)
            _LOGGER.debug(
                "Registry check: entity=%s, resolved=%s, target=%s",
                entry.entity_id,
                resolved,
                host,
            )
            if resolved == host:
                _LOGGER.debug("Found cast entity %s via registry", entry.entity_id)
                return entry.entity_id

        _LOGGER.warning("No cast entity found for host %s", host)
        return None

    async def async_media_play(self) -> None:
        """Send play command to focused cast."""
        session = self._focused_session
        if session:
            if not await async_cast_play(self.hass, session.host):
                return
            session.player_state = MediaPlayerState.PLAYING
            if session is self._focused_session:
                self._attr_state = MediaPlayerState.PLAYING
            self.async_write_ha_state()
        elif self._local_streams:
            self._attr_state = MediaPlayerState.PLAYING
            self.async_write_ha_state()

    async def async_media_pause(self) -> None:
        """Send pause command to focused cast."""
        session = self._focused_session
        if session:
            if not await async_cast_pause(self.hass, session.host):
                return
            session.player_state = MediaPlayerState.PAUSED
            if session is self._focused_session:
                self._attr_state = MediaPlayerState.PAUSED
            self.async_write_ha_state()
        elif self._local_streams:
            self._attr_state = MediaPlayerState.PAUSED
            self.async_write_ha_state()

    async def async_media_stop(self) -> None:
        """Stop the focused cast, or what the panel plays when there is none."""
        session = self._focused_session
        if not session:
            self._async_stop_local_stream()
        else:
            host = session.host

            async def stop() -> None:
                # What plays now: a new cast may have replaced it meanwhile
                playing = self._cast_sessions.get(host)
                if playing:
                    await self._async_stop_session(playing)

            await self._async_in_turn(host, stop)

    async def _async_stop_session(self, session: CastSessionState) -> None:
        """Stop what [session] plays and end it."""
        # Before the stop, whose status clears it. The session's own: the device
        # may not have given it yet after a reconnection.
        await self._async_save_position(session, session.position_reached())

        stopped = await async_cast_stop(self.hass, session.host)
        # Kept while the device plays on, for another try
        if stopped or not await async_check_cast_health(self.hass, session.host):
            session.position = None  # Saved already
            await self._async_end_session(session, "Stopped by user")

    async def async_media_next_track(self) -> None:
        """Skip forward 30 seconds."""
        session = self._focused_session
        if session:
            await async_cast_skip_forward(self.hass, session.host, 30)

    async def async_media_previous_track(self) -> None:
        """Skip back 30 seconds."""
        session = self._focused_session
        if session:
            await async_cast_skip_back(self.hass, session.host, 30)

    async def async_media_seek(self, position: float) -> None:
        """Send seek command to focused cast."""
        session = self._focused_session
        if session:
            # The status it answers with says where it went: a place that is not
            # aired yet gives the live point.
            await async_cast_seek(self.hass, session.host, position)

    async def async_set_volume_level(self, volume: float) -> None:
        """Set volume level on focused cast."""
        session = self._focused_session
        if session:
            await async_cast_volume(self.hass, session.host, volume)
            session.volume = volume
            self.async_write_ha_state()

    async def async_volume_up(self) -> None:
        """Turn volume up on focused cast."""
        session = self._focused_session
        if session:
            await async_cast_volume_up(self.hass, session.host)
            if session.volume is not None:
                session.volume = min(1.0, session.volume + 0.1)
                self.async_write_ha_state()

    async def async_volume_down(self) -> None:
        """Turn volume down on focused cast."""
        session = self._focused_session
        if session:
            await async_cast_volume_down(self.hass, session.host)
            if session.volume is not None:
                session.volume = max(0.0, session.volume - 0.1)
                self.async_write_ha_state()

    async def async_mute_volume(self, mute: bool) -> None:
        """Mute/unmute focused cast."""
        session = self._focused_session
        if session:
            await async_cast_mute(self.hass, session.host, mute)
            session.muted = mute
            self.async_write_ha_state()

    async def async_turn_off(self) -> None:
        """Stop the active cast, and all that the panel plays."""
        await self.async_media_stop()
        self._async_stop_local_stream()

    def _build_cast_request(self, media_id: str) -> tuple[str, str | None, bool]:
        now = dt_util.utcnow()
        if media_id.startswith(f"{MEDIA_PROGRAM_PREFIX}:"):
            # Strip optional |description suffix appended by _async_browse_now_playing
            bare_id = media_id.split("|", 1)[0]
            parts = bare_id.split(":")
            if len(parts) != 4:
                raise HomeAssistantError("Invalid program identifier")
            channel_id = parts[1]
            start_ts = dt_util.utc_from_timestamp(int(parts[2]))
            end_ts = dt_util.utc_from_timestamp(int(parts[3]))
            if start_ts > now:
                raise HomeAssistantError("Program has not started yet")
            if end_ts < now:
                raise HomeAssistantError("Program has already ended")

            program = find_program(
                self.coordinator.data,
                channel_id,
                int(start_ts.timestamp()),
            )
            title = program.title if program else None
            start_over = start_ts < now <= end_ts
            asset_url = self._api.build_asset_url(
                "channel", channel_id, start_over=start_over
            )
            return asset_url, title, True

        if media_id.startswith(f"{MEDIA_LIVE_PREFIX}:"):
            channel_id = media_id.split(":", 1)[1]
            channel = find_channel(self.coordinator.data, channel_id)
            title = channel.label if channel else None
            asset_url = self._api.build_asset_url("channel", channel_id)
            return asset_url, title, True

        if media_id.startswith(
            (
                f"{MEDIA_REPLAY_PREFIX}:",
                f"{MEDIA_RECORDING_PREFIX}:",
                f"{MEDIA_SEARCH_RESULT_PREFIX}:",
                f"{MEDIA_EPISODE_PREFIX}:",
            )
        ):
            payload = decode_asset_payload_from_media_id(media_id)
            if not payload:
                raise HomeAssistantError(
                    "Invalid replay, recording, episode, or search result identifier"
                )
            url_value = payload.get("url")
            if not isinstance(url_value, str) or not url_value:
                raise HomeAssistantError("Asset URL is missing")
            title = payload.get("title")
            is_live = bool(payload.get("live", False))
            return url_value, title, is_live

        if media_id.startswith(f"{MEDIA_CHANNEL_PREFIX}:"):
            channel_id = media_id.split(":", 1)[1]
            channel = find_channel(self.coordinator.data, channel_id)
            title = channel.label if channel else None
            asset_url = self._api.build_asset_url("channel", channel_id)
            return asset_url, title, True

        raise HomeAssistantError("Unsupported media identifier")

    def _build_cast_custom_data(self, media_id: str) -> dict[str, Any]:
        # The receiver needs stream_url/content_type and, for DRM, the
        # license_url + drm_token. Those are filled in by the cast path once the
        # manifest is resolved via /vapi; Fubo requires none of the old Molotov
        # session fields (version, molotov_agent, refresh_token, cast_connect).
        # For live TV it also takes the air-window of the programme on screen,
        # for its programme bar, and how far behind the live point to start.
        now = dt_util.utcnow()
        window: tuple[datetime, datetime] | None = None
        start_over = False
        if media_id.startswith(f"{MEDIA_PROGRAM_PREFIX}:"):
            # A programme picked while it airs plays from its beginning. Its
            # times come from the guide, which has when it really began, where
            # the stream's own window starts with the planned slot.
            parts = media_id.split("|", 1)[0].split(":")
            if len(parts) == 4:
                start = dt_util.utc_from_timestamp(int(parts[2]))
                end = dt_util.utc_from_timestamp(int(parts[3]))
                window = (start, end)
                start_over = start < now <= end
        elif media_id.startswith(f"{MEDIA_LIVE_PREFIX}:"):
            channel = find_channel(self.coordinator.data, media_id.split(":", 1)[1])
            program = find_current_program(channel, now) if channel else None
            if program:
                window = (program.start, program.end)
        if window is None:
            return {}
        data: dict[str, Any] = {
            "program_start_ms": int(window[0].timestamp() * 1000),
            "program_end_ms": int(window[1].timestamp() * 1000),
        }
        if start_over:
            data["live_rewind_sec"] = int((now - window[0]).total_seconds())
        return data

    async def _async_resolve_stream(
        self, asset_url: str
    ) -> tuple[dict[str, Any], UpNext | None]:
        """Resolve a playback reference, and what follows it if known.

        The episode page that says so, and where the credits start, is read
        beside the stream, so a cast does not wait on one after the other.
        """
        return await asyncio.gather(
            self._api.async_get_asset_stream(asset_url),
            async_fetch_up_next(self._api, asset_url),
        )

    def _break_custom_data(
        self, asset_ref: str, asset_data: dict[str, Any]
    ) -> dict[str, Any]:
        """What the custom receiver needs to look for ad breaks the stream does not mark.

        A live channel's pictures, one every few seconds at an address the playback
        answer gives, which the receiver reads for the channel's logo; not for a
        channel whose stream marks its breaks or that has none, where a guess could
        only add what surrounds them, but on TF1, TMC, TFX, TF1 Séries Films and LCI
        as tail_thumbnails_url, which the receiver reads about each mark's end only,
        for the channel's own adverts and trailers after it. Whether the channel
        puts blacks between its adverts (separated_breaks), and on Paris Première,
        M6, Gulli, Canal J, TIJI, AB 1 and Automoto that the breaks they give end
        just before the pictures show the programme back (placed_breaks).
        On M6, Gulli, Paris Première, AB 1, Automoto and Toute l'Histoire, live or
        recorded, that such a black is joined where the edge between two segments
        cuts it (edge_joined).
        And whether the programme is a recording, which the receiver searches only
        when told so: a replay has no adverts, nor does a film on OCS or a CINE+
        channel; on Paris Première, M6 and T18, that its breaks are placed by its
        pictures (placed_breaks); on TF1, TMC, TFX and TF1 Séries Films, that its
        adverts can have captions (captioned_adverts); and the sheets of pictures
        the service keeps of it, for an older one with none in its stream. The
        panel gets the same for what it plays itself.
        """
        kind, video_id, _start_over = self._api.parse_asset_ref(asset_ref)
        if kind == "dvr":
            recording: dict[str, Any] = {"recording": True}
            channel = asset_data.get("channel")
            channel_id = channel.get("id") if isinstance(channel, dict) else None
            if isinstance(channel_id, (str, int)) and not isinstance(channel_id, bool):
                if str(channel_id) in CINEMA_CHANNELS:
                    return {}
                if str(channel_id) in PLACED_CHANNELS:
                    recording["placed_breaks"] = True
                if str(channel_id) in EDGE_JOINED_CHANNELS:
                    recording["edge_joined"] = True
                if str(channel_id) in CAPTIONED_CHANNELS:
                    recording["captioned_adverts"] = True
            sheets = parse_sheets(asset_data.get("thumbnails"))
            if sheets is not None:
                recording["sheets"] = sheets
            return recording
        if kind != "live":
            return {}
        data: dict[str, Any] = {}
        # M6 and Gulli give their breaks away by the blacks between adverts.
        if video_id in SEPARATED_CHANNELS:
            data["separated_breaks"] = True
            if video_id in EDGE_JOINED_CHANNELS:
                data["edge_joined"] = True
            # Paris Première, M6, Gulli, Canal J, TIJI, AB 1 and Automoto: they end
            # just before the pictures show the programme back, as those blacks can
            # run on into it.
            if video_id in LIVE_PLACED_CHANNELS:
                data["placed_breaks"] = True
        tails = video_id in TAIL_CHANNELS
        if video_id in NO_GUESS_CHANNELS and not tails:
            return data
        thumbnails = asset_data.get("thumbnails")
        if not isinstance(thumbnails, dict) or thumbnails.get("type") != "timestamp":
            return data
        base_url = thumbnails.get("base_url")
        if not isinstance(base_url, str) or not base_url.startswith("https://"):
            return data
        if thumbnails.get("interval") == LIVE_PICTURE_EVERY_S:
            data["tail_thumbnails_url" if tails else "live_thumbnails_url"] = base_url
        return data

    def _playhead_custom_data(
        self, asset_data: dict[str, Any], credits_sec: int | None
    ) -> dict[str, Any]:
        """What the receiver needs to report how far the programme was watched.

        The backend gives a playhead address and payload for on-demand content
        and recordings, none for live; the receiver posts the position there as
        it plays, which continue watching on every device is read from. It does
        so with the session's token, sent along only for an address of the
        backend's own. A position past [credits_sec] is reported as watched to
        the end, as the official app does once the next episode is announced.
        """
        playhead = read_playhead(asset_data)
        session = self._api.session_state
        if playhead is None or not session.access_token:
            return {}
        url, payload = playhead
        data: dict[str, Any] = {
            "playhead_url": url,
            "playhead_payload": payload,
            "access_token": session.access_token,
        }
        if session.profile_id:
            data["profile_id"] = session.profile_id
        if session.user_id:
            data["user_id"] = session.user_id
        if credits_sec:
            data["credits_sec"] = credits_sec
        return data

    async def _async_channel_catch_up(
        self, channel_id: str, on_air_start: datetime | None
    ) -> tuple[list[BrowseAsset], BrowseAsset | None]:
        """Return a channel's replays and the on-demand copy of what airs on it.

        Kept for a while, and for as long as the same programme airs: the copy
        belongs to it.
        """
        cached = self._replay_cache.get(channel_id)
        if cached:
            fetched_at, start, replays, on_demand = cached
            if (
                dt_util.utcnow() - fetched_at <= ASSET_CACHE_TTL
                and start == on_air_start
            ):
                return replays, on_demand
        replays, on_demand = await async_fetch_channel_catch_up(self._api, channel_id)
        self._replay_cache[channel_id] = (
            dt_util.utcnow(),
            on_air_start,
            replays,
            on_demand,
        )
        return replays, on_demand

    def _get_cached_assets(
        self, cached: tuple[datetime, list[BrowseAsset]] | None
    ) -> list[BrowseAsset] | None:
        if not cached:
            return None
        fetched_at, assets = cached
        if dt_util.utcnow() - fetched_at > ASSET_CACHE_TTL:
            return None
        return assets

    async def _async_get_cast_targets(self) -> list[str]:
        targets: list[str] = []

        discovered_targets = await self._async_discover_cast_targets()
        _LOGGER.debug("Cast targets from zeroconf discovery: %s", discovered_targets)

        discovered_hosts: set[str] = set()
        for target in discovered_targets:
            _, host = split_manual_target(target)
            if host:
                discovered_hosts.add(host)

        registry_targets = self._discover_cast_targets()
        _LOGGER.debug("Cast targets from entity registry: %s", registry_targets)
        for target in registry_targets:
            resolved = self._resolve_cast_target(target)
            if resolved and resolved in discovered_hosts:
                if target not in targets:
                    targets.append(target)
                    _LOGGER.debug(
                        "Including registry target %s (host %s is on network)",
                        target,
                        resolved,
                    )
            else:
                _LOGGER.debug(
                    "Skipping registry target %s (host %s not discovered)",
                    target,
                    resolved,
                )

        for target in discovered_targets:
            if target not in targets:
                targets.append(target)

        raw_targets = self._entry.options.get(CONF_CAST_TARGETS, [])
        if isinstance(raw_targets, str):
            raw_targets = [raw_targets]
        _LOGGER.debug("Cast targets from CONF_CAST_TARGETS option: %s", raw_targets)
        if isinstance(raw_targets, list):
            for item in raw_targets:
                if isinstance(item, str) and item not in targets:
                    targets.append(item)

        legacy = self._entry.options.get(CONF_CAST_TARGET)
        _LOGGER.debug("Cast target from legacy CONF_CAST_TARGET option: %s", legacy)
        if isinstance(legacy, str) and legacy and legacy not in targets:
            targets.append(legacy)

        manual_targets = self._manual_cast_targets()
        _LOGGER.debug("Cast targets from manual CONF_CAST_HOSTS: %s", manual_targets)
        for target in manual_targets:
            if target not in targets:
                targets.append(target)

        _LOGGER.debug("Final combined cast targets: %s", targets)
        return targets

    def _manual_cast_targets(self) -> list[str]:
        raw_hosts = self._entry.options.get(CONF_CAST_HOSTS)
        return parse_manual_targets(raw_hosts)

    async def _async_discover_cast_targets(self) -> list[str]:
        cached = self._cast_discovery_cache
        if cached:
            fetched_at, targets = cached
            if dt_util.utcnow() - fetched_at < CAST_DISCOVERY_TTL:
                return targets

        # Discovery that fails, in zeroconf or in pychromecast, finds no
        # targets: an address can still be given by hand.
        try:
            zconf = await async_get_instance(self.hass)
        except Exception as err:  # noqa: BLE001
            _LOGGER.debug("Failed to get Zeroconf instance: %s", err)
            return []

        try:
            targets = await self.hass.async_add_executor_job(
                discover_cast_targets_blocking, zconf
            )
        except Exception as err:  # noqa: BLE001
            _LOGGER.debug("Chromecast discovery failed: %s", err)
            return []

        self._cast_discovery_cache = (dt_util.utcnow(), targets)
        return targets

    def _discover_cast_targets(self) -> list[str]:
        registry = er.async_get(self.hass)
        if hasattr(er, "async_entries_for_domain"):
            entries = er.async_entries_for_domain(registry, "media_player")
        else:
            entries = [
                entry
                for entry in registry.entities.values()
                if entry.domain == "media_player"
            ]
        targets: list[str] = []
        for entry in entries:
            if entry.platform != "cast":
                continue
            if entry.disabled_by is not None:
                continue
            if entry.hidden_by is not None:
                continue
            state = self.hass.states.get(entry.entity_id)
            if not state:
                continue
            if state.state in ("unavailable", "unknown"):
                _LOGGER.debug(
                    "Skipping unavailable cast entity: %s (state=%s)",
                    entry.entity_id,
                    state.state,
                )
                continue
            targets.append(entry.entity_id)
        return targets

    def _encode_cast_target(self, cast_target: str) -> str:
        return quote(cast_target, safe="")

    def _decode_cast_target(self, cast_target: str) -> str:
        return unquote(cast_target)

    def _cast_target_name(self, cast_target: str) -> str:
        if cast_target.startswith("media_player."):
            state = self.hass.states.get(cast_target)
            if state:
                return state.attributes.get("friendly_name") or state.name
        alias, host = split_manual_target(cast_target)
        return alias or host

    def _resolve_cast_target(self, cast_target: str | None) -> str | None:
        if not cast_target:
            return None
        _alias, host = split_manual_target(cast_target)
        if host and host != cast_target:
            return host
        if not cast_target.startswith("media_player."):
            matched = self._match_cast_entity_id(cast_target)
            if matched:
                cast_target = matched
            else:
                return cast_target
        state = self.hass.states.get(cast_target)
        if not state:
            return None
        for key in ("host", "address", "ip_address", "ip"):
            value = state.attributes.get(key)
            if isinstance(value, str) and value:
                return value
        hosts = state.attributes.get("hosts")
        if isinstance(hosts, (list, tuple)):
            for value in hosts:
                if isinstance(value, str) and value:
                    return value
        device_info = state.attributes.get("device_info")
        host_from_info = extract_host_from_device_info(device_info)
        if host_from_info:
            return host_from_info
        registry = er.async_get(self.hass)
        registry_entry = registry.async_get(cast_target)
        if registry_entry and registry_entry.config_entry_id:
            config_entry = self.hass.config_entries.async_get_entry(
                registry_entry.config_entry_id
            )
            if config_entry:
                for key in ("host", "address", "ip_address", "ip"):
                    value = config_entry.data.get(key)
                    if isinstance(value, str) and value:
                        return value
            if registry_entry and registry_entry.device_id:
                device_host = extract_host_from_device_registry(
                    self.hass, registry_entry.device_id
                )
                if device_host:
                    return device_host
        return None

    def _match_cast_entity_id(self, name: str) -> str | None:
        target = name.casefold()
        for entity_id in self._discover_cast_targets():
            state = self.hass.states.get(entity_id)
            if not state:
                continue
            if state.name.casefold() == target:
                return entity_id
            friendly = state.attributes.get("friendly_name")
            if isinstance(friendly, str) and friendly.casefold() == target:
                return entity_id
        return None
