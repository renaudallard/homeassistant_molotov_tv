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

"""Molotov TV integration."""

from __future__ import annotations

import asyncio
import hashlib
import importlib
import logging
from pathlib import Path

from homeassistant.components import websocket_api
from homeassistant.components.frontend import async_remove_panel
from homeassistant.components.http import StaticPathConfig
from homeassistant.components.panel_custom import async_register_panel
from homeassistant.config_entries import ConfigEntry
from homeassistant.const import EVENT_HOMEASSISTANT_STOP
from homeassistant.core import Event, HomeAssistant, callback
from homeassistant.exceptions import ConfigEntryAuthFailed, ConfigEntryNotReady
from homeassistant.helpers.aiohttp_client import async_get_clientsession

from .api import MolotovApi, MolotovApiError, MolotovAuthError
from .const import (
    CONF_DEVICE_ID,
    CONF_EMAIL,
    CONF_ENVIRONMENT,
    CONF_PASSWORD,
    CONF_PROFILE,
    CONF_REFRESH_TOKEN,
    DEFAULT_ENVIRONMENT,
    DOMAIN,
    ENVIRONMENTS,
    PANEL_ICON,
    PANEL_TITLE,
    PANEL_URL_PATH,
    PLATFORMS,
)
from .coordinator import MolotovEpgCoordinator
from .helpers import async_device_id
from .pages import ws_page, ws_place
from .storage import ResumePositionStore

_LOGGER = logging.getLogger(__name__)

# The last client of each entry, kept past its unload.
DATA_CLIENTS = f"{DOMAIN}_clients"
# The resume positions of each entry, kept too: the unload does not wait for
# those saved then to be written.
DATA_RESUME_STORES = f"{DOMAIN}_resume_stores"


@callback
def _async_clients(hass: HomeAssistant) -> dict[str, MolotovApi]:
    """Return the last client of each entry, to be closed at a stop."""
    if DATA_CLIENTS in hass.data:
        return hass.data[DATA_CLIENTS]
    clients: dict[str, MolotovApi] = {}
    hass.data[DATA_CLIENTS] = clients

    async def close_at_stop(_event: Event) -> None:
        # A stop waits for its listeners, not for the requests already running.
        for api in clients.values():
            api.close()
        await asyncio.gather(*(api.async_settle() for api in clients.values()))

    hass.bus.async_listen_once(EVENT_HOMEASSISTANT_STOP, close_at_stop)
    return clients


async def async_setup_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    """Set up Molotov TV from a config entry."""

    clients = _async_clients(hass)
    if previous := clients.get(entry.entry_id):
        # A renewal may outlast the unload, and its answer holds the refresh
        # token to go on with. Waiting here and not in the unload: an unload
        # that is cancelled leaves the entry stuck until a restart.
        await previous.async_settle()

    data = entry.data
    # An account linked by code has neither email nor password, only its
    # device id and refresh token; one set up with a password before linking
    # existed has its email, password and a device id derived from the email.
    email = data.get(CONF_EMAIL)
    password = data.get(CONF_PASSWORD)
    device_id = data.get(CONF_DEVICE_ID) or await async_device_id(hass, email or "")
    environment = data.get(CONF_ENVIRONMENT, DEFAULT_ENVIRONMENT)
    if environment not in ENVIRONMENTS:
        _LOGGER.warning(
            "Unsupported environment '%s' configured; falling back to prod",
            environment,
        )
        environment = DEFAULT_ENVIRONMENT
    session = async_get_clientsession(hass)

    kept_token = data.get(CONF_REFRESH_TOKEN)

    @callback
    def keep_refresh_token(token: str) -> None:
        nonlocal kept_token
        # Linked again while a renewal was under way: the new token stays.
        if entry.data.get(CONF_REFRESH_TOKEN) != kept_token:
            return
        kept_token = token
        # The next start opens its session with it, without signing in: an
        # account that asks for a code by email could not sign in unattended.
        hass.config_entries.async_update_entry(
            entry, data={**entry.data, CONF_REFRESH_TOKEN: token}
        )

    # A stop under way would not wait for the renewal this client starts with.
    if hass.is_stopping:
        raise ConfigEntryNotReady("Home Assistant is stopping")

    api = MolotovApi(
        session,
        email=email,
        password=password,
        environment=environment,
        language="fr",
        device_id=device_id,
        refresh_token=data.get(CONF_REFRESH_TOKEN),
        on_refresh_token=keep_refresh_token,
        profile_id=entry.options.get(CONF_PROFILE),
    )

    clients[entry.entry_id] = api
    entry.async_on_unload(api.close)

    try:
        await api.async_start_session()
    except MolotovAuthError as err:
        raise ConfigEntryAuthFailed(str(err)) from err
    except MolotovApiError as err:
        # The backend is out of reach or fails: Home Assistant tries again.
        raise ConfigEntryNotReady(str(err)) from err

    coordinator = MolotovEpgCoordinator(hass, api)
    await coordinator.async_config_entry_first_refresh()

    # Initialize resume position storage
    resume_stores = hass.data.setdefault(DATA_RESUME_STORES, {})
    resume_store = resume_stores.get(entry.entry_id)
    if resume_store is None:
        resume_store = ResumePositionStore(hass, entry.entry_id)
        await resume_store.async_load()
        resume_stores[entry.entry_id] = resume_store

    hass.data.setdefault(DOMAIN, {})[entry.entry_id] = {
        "api": api,
        "coordinator": coordinator,
        "search_cache": None,  # Shared search cache: (timestamp, query, results)
        "resume_store": resume_store,
        "active_streams": set(),  # Track active stream IDs to limit concurrent streams
    }

    # Register static path for panel assets
    path = hass.config.path("custom_components/molotov_tv/www")
    _LOGGER.debug("Registering Molotov TV static path: %s", path)
    await hass.http.async_register_static_paths(
        [StaticPathConfig("/molotov_tv/www", path, cache_headers=True)]
    )
    websocket_api.async_register_command(hass, ws_page)
    websocket_api.async_register_command(hass, ws_place)

    # Register sidebar panel once (skip if already registered by another entry)
    if "frontend_panels" not in hass.data or PANEL_URL_PATH not in hass.data.get(
        "frontend_panels", {}
    ):
        panel_file = Path(path) / "molotov-panel.js"
        try:
            content = await hass.async_add_executor_job(panel_file.read_bytes)
            panel_hash = hashlib.md5(content).hexdigest()[:8]
        except OSError:
            panel_hash = "0"
        try:
            await async_register_panel(
                hass,
                frontend_url_path=PANEL_URL_PATH,
                webcomponent_name="molotov-panel",
                sidebar_title=PANEL_TITLE,
                sidebar_icon=PANEL_ICON,
                module_url=f"/molotov_tv/www/molotov-panel.js?v={panel_hash}",
                embed_iframe=False,
                require_admin=False,
                config={
                    "domain": DOMAIN,
                },
            )
            _LOGGER.info("Molotov TV sidebar panel registered")
        # A panel that cannot be registered must not keep the rest from loading.
        except Exception as err:  # noqa: BLE001
            _LOGGER.warning("Failed to register sidebar panel: %s", err)

    # Pre-import platform modules in executor to avoid blocking the event loop
    for platform in PLATFORMS:
        await hass.async_add_import_executor_job(
            importlib.import_module, f".{platform}", __name__
        )

    await hass.config_entries.async_forward_entry_setups(entry, PLATFORMS)
    return True


async def async_unload_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    """Unload a config entry."""
    unload_ok = await hass.config_entries.async_unload_platforms(entry, PLATFORMS)
    if unload_ok:
        hass.data[DOMAIN].pop(entry.entry_id, None)
        # The sidebar panel is shared across all entries, so only remove it
        # once the last entry is unloaded. Use the public helper so the
        # frontend is notified instead of poking hass.data internals.
        if not hass.data[DOMAIN]:
            async_remove_panel(hass, PANEL_URL_PATH, warn_if_unknown=False)
    return unload_ok


async def async_remove_entry(hass: HomeAssistant, entry: ConfigEntry) -> None:
    """Forget what is kept of a removed entry."""
    _async_clients(hass).pop(entry.entry_id, None)
    hass.data.get(DATA_RESUME_STORES, {}).pop(entry.entry_id, None)
