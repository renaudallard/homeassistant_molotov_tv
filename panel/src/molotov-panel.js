/**
 * Molotov TV Sidebar Panel
 * LitElement panel with channel list, EPG info, and embedded dash.js player
 */

import { LitElement, html, css } from "lit-element";
import { makeAdSkip } from "./ad-skip.js";
import { PAST_S, Recovery, behindLive } from "./recovery.js";
import { chosenTrack, endSubtitles, rememberTrack, trackNote } from "./tracks.js";
import { UpNext } from "./up-next.js";

const VERSION = "0.1.22";

// Detect mobile/WebView where Widevine DRM doesn't work
function isMobileOrWebView() {
  const ua = navigator.userAgent || "";
  const isMobile = /Android|iPhone|iPad|iPod|Mobile/i.test(ua);
  const isWebView = /wv|WebView/i.test(ua) || (window.navigator.standalone === true);
  return isMobile || isWebView;
}

// Language code to display name mapping
const LANG_NAMES = {
  fr: "Francais",
  fra: "Francais",
  fre: "Francais",
  en: "English",
  eng: "English",
  de: "Deutsch",
  deu: "Deutsch",
  ger: "Deutsch",
  es: "Espanol",
  spa: "Espanol",
  it: "Italiano",
  ita: "Italiano",
  pt: "Portugues",
  por: "Portugues",
  qaa: "Original",
  und: "Indefini",
  mul: "Multiple",
};

function getLangName(code) {
  if (!code) return "Inconnu";
  const lower = code.toLowerCase();
  return LANG_NAMES[lower] || code.toUpperCase();
}

function decodeAssetPayload(mediaContentId) {
  // Format: prefix:base64_payload
  const parts = mediaContentId.split(":");
  if (parts.length < 2) return null;
  const encoded = parts.slice(1).join(":");
  try {
    // Add padding if needed
    let padded = encoded;
    const padding = encoded.length % 4;
    if (padding) {
      padded += "=".repeat(4 - padding);
    }
    // URL-safe base64 decode
    const decoded = atob(padded.replace(/-/g, "+").replace(/_/g, "/"));
    return JSON.parse(decoded);
  } catch (e) {
    return null;
  }
}

// Not an episode to come, nor the one to go on with, which is listed as well.
const isListed = ({ isToCome, isResume }) => !isToCome && !isResume;

// The episodes [known] once [read] again. When Molotov fails that is none, or no
// more than what goes with those of a series: they stay as they were.
function readAgain(known, read) {
  return known?.some(isListed) && !read.some(isListed) ? known : read;
}

// What the item of a list plays: the same episode has several ids.
function playedBy(mediaId) {
  return decodeAssetPayload(mediaId)?.url;
}

// What follows an episode in the list it was chosen from, or -1. Recordings and
// weekly shows are listed from the newest, the seasons of a drama from the last
// one but the episodes of each in their order, which their numbers tell.
function nextEpisodeIndex(episodes, index) {
  const at = episodes.map(({ title }) => {
    const [, season, number] = /^(?:S(\d+) ?)?(?:E(\d+))?/.exec(title);
    // Some series list an episode twice, once as "S6 E8 S6 E8 - Its name"
    const name = title.replace(/^S\d+ E\d+ (S\d+ E\d+ - )?/, "");
    return { season, number: Number(number), name };
  });
  let rising = 0;
  for (let i = 1; i < at.length; i++) {
    if (at[i].season === at[i - 1].season) {
      rising += Math.sign(at[i].number - at[i - 1].number) || 0;
    }
  }
  const now = at[index];
  const isSame = (ep) =>
    ep && ep.season === now.season && ep.number === now.number && ep.name === now.name;
  const step = rising > 0 ? 1 : -1;
  let next = index + step;
  while (isSame(at[next])) next += step;
  if (step < 0 || (next < at.length && at[next].season === now.season)) return next;
  return at.findIndex((ep) => Number(ep.season) === Number(now.season) + 1);
}

// What a progress bar runs over and where playback is in it, in seconds: a
// programme by the clock for a live stream, with its title if known, or else all
// of what plays; and whether that is the past of a live one.
const EMPTY_BAR = { live: false, start: 0, end: 0, at: 0, past: false };

// A TV may put the place counted here right by as much.
const CORRECTED_S = 10;

// How often the place in what plays here is told to Home Assistant.
const PLACE_EVERY_MS = 10000;

// How old the list of what is on may get while it is on screen.
const CHANNELS_EVERY_MS = 5 * 60000;

// What to play for a channel in that list: the programme it shows, or, once that
// is over, whatever follows it.
function onAirId(mediaId) {
  const [kind, channelId, , end] = mediaId.split(":");
  return kind === "program" && end * 1000 <= Date.now() ? `live:${channelId}` : mediaId;
}

// The bar of a live channel at a time of the day, over the programme that is on
// then: programs are the [start, end, title] of those of the channel. One cast
// from its start begins a few seconds before it, where none may be known.
function liveBar(at, programs, past) {
  const on = (time) => programs.find(([start, end]) => start <= time && time < end);
  const [start, end, title] = on(at) || on(at + 60) || [0, 0];
  return { live: true, start, end, title, at, past };
}

class MolotovPanel extends LitElement {
  static get properties() {
    return {
      hass: { type: Object },
      narrow: { type: Boolean },
      panel: { type: Object },
      _channels: { type: Array },
      _continue: { type: Array },
      _loading: { type: Boolean },
      _error: { type: String },
      _playing: { type: Boolean },
      _streamData: { type: Object },
      _isFullscreen: { type: Boolean },
      _playerError: { type: String },
      _nextRecovery: { type: Object },
      _playerLoading: { type: Boolean },
      // Player state
      _localBar: { type: Object },
      _volume: { type: Number },
      _muted: { type: Boolean },
      _paused: { type: Boolean },
      _audioTracks: { type: Array },
      _textTracks: { type: Array },
      _selectedAudioIndex: { type: Number },
      _selectedTextIndex: { type: Number },
      _openMenu: { type: String },
      _expandedChannels: { type: Object },
      _channelPrograms: { type: Object },
      _loadingPrograms: { type: Object },
      _record: { type: Object },
      _searchQuery: { type: String },
      _searchResults: { type: Array },
      _searching: { type: Boolean },
      _showingSearch: { type: Boolean },
      _expandedResults: { type: Object },
      _resultEpisodes: { type: Object },
      _loadingEpisodes: { type: Object },
      _castTargets: { type: Array },
      _selectedTarget: { type: String },
      _activeTab: { type: String },
      _recordings: { type: Array },
      _loadingRecordings: { type: Boolean },
      _expandedRecordings: { type: Object },
      _recordingEpisodes: { type: Object },
      _loadingRecordingEpisodes: { type: Object },
      // Cast playback state
      _castPlaying: { type: Boolean },
      _castTarget: { type: String },
      _castTitle: { type: String },
      _castPaused: { type: Boolean },
      _castVolume: { type: Number },
      _castMuted: { type: Boolean },
      _castTime: { type: Number },
      _castDuration: { type: Number },
      _castIsLive: { type: Boolean },
      // Multi-cast state
      _activeCasts: { type: Object },
      _focusedCastHost: { type: String },
      // Track if this session initiated local playback
      _localPlaybackInitiated: { type: Boolean },
      _localMinimized: { type: Boolean },
      _castMinimized: { type: Boolean },
      _castLoading: { type: Boolean },
      // Tonight EPG
      _tonightChannels: { type: Array },
      _loadingTonight: { type: Boolean },
      // Entity selector for multi-account
      _selectedEntityId: { type: String },
    };
  }

  static get styles() {
    return css`
      :host {
        display: block;
        height: 100%;
        background: var(--primary-background-color);
        overflow: hidden;
      }

      .container {
        height: 100%;
        display: flex;
        flex-direction: column;
      }

      .header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 16px;
        background: var(--card-background-color);
        border-bottom: 1px solid var(--divider-color);
      }

      .header h1 {
        margin: 0;
        font-size: 20px;
        font-weight: 500;
        color: var(--primary-text-color);
      }

      .header-actions {
        display: flex;
        gap: 8px;
        align-items: center;
      }

      .cast-select {
        padding: 8px 12px;
        border: 1px solid var(--divider-color);
        border-radius: 4px;
        background: var(--primary-background-color);
        color: var(--primary-text-color);
        font-size: 14px;
        cursor: pointer;
        min-width: 100px;
        max-width: 200px;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      .cast-select:focus {
        outline: none;
        border-color: var(--primary-color);
      }

      /* Tabs */
      .tabs {
        display: flex;
        overflow-x: auto;
        -webkit-overflow-scrolling: touch;
        scrollbar-width: none;
        background: var(--card-background-color);
        border-bottom: 1px solid var(--divider-color);
      }

      .tabs::-webkit-scrollbar {
        display: none;
      }

      .tab {
        flex: 0 0 auto;
        padding: 12px 16px;
        white-space: nowrap;
        background: transparent;
        border: none;
        border-bottom: 2px solid transparent;
        color: var(--secondary-text-color);
        font-size: 14px;
        cursor: pointer;
        transition: all 0.2s;
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 6px;
      }

      .tab:hover {
        color: var(--primary-text-color);
        background: var(--secondary-background-color);
      }

      .tab.active {
        color: var(--primary-color);
        border-bottom-color: var(--primary-color);
      }

      /* Recording item */
      .recording-item {
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 12px;
        background: var(--card-background-color);
        border-radius: 8px;
        cursor: pointer;
        transition: background 0.2s;
      }

      .recording-item:hover {
        background: var(--secondary-background-color);
      }

      .recording-thumb {
        width: 100px;
        height: 56px;
        object-fit: cover;
        border-radius: 4px;
        background: #000;
        flex-shrink: 0;
      }

      .recording-info {
        flex: 1;
        min-width: 0;
      }

      .recording-title {
        font-weight: 500;
        color: var(--primary-text-color);
        margin-bottom: 4px;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }

      .recording-subtitle {
        font-size: 12px;
        color: var(--secondary-text-color);
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }

      button {
        background: var(--primary-color);
        color: var(--text-primary-color);
        border: none;
        padding: 8px 16px;
        border-radius: 4px;
        cursor: pointer;
        font-size: 14px;
        display: flex;
        align-items: center;
        gap: 4px;
      }

      button:hover {
        opacity: 0.9;
      }

      button.secondary {
        background: var(--secondary-background-color);
        color: var(--primary-text-color);
      }

      button.danger {
        background: #f44336;
      }

      button.icon-btn {
        padding: 8px;
        background: transparent;
        color: #fff;
      }

      button.icon-btn:hover {
        background: rgba(255, 255, 255, 0.1);
      }

      .pubs-btn {
        display: flex;
        align-items: center;
        gap: 2px;
      }

      .pubs-label {
        font-size: 10px;
        opacity: 0.8;
      }

      .content {
        flex: 1;
        overflow-y: auto;
        padding: 16px;
      }

      .loading,
      .error {
        display: flex;
        align-items: center;
        justify-content: center;
        height: 200px;
        color: var(--secondary-text-color);
      }

      .error {
        color: var(--error-color);
        flex-direction: column;
        gap: 16px;
      }

      .channel-list {
        display: flex;
        flex-direction: column;
        gap: 8px;
      }

      .channel-logo {
        width: 48px;
        height: 48px;
        object-fit: contain;
        border-radius: 4px;
        background: #000;
        flex-shrink: 0;
      }

      .channel-info {
        flex: 1;
        min-width: 0;
      }

      .channel-name {
        font-weight: 500;
        color: var(--primary-text-color);
        margin-bottom: 4px;
      }

      .program-info {
        font-size: 13px;
        color: var(--secondary-text-color);
      }

      .program-now {
        margin-bottom: 2px;
      }

      .program-next {
        opacity: 0.7;
        font-size: 12px;
      }

      .program-time {
        color: var(--primary-color);
        font-weight: 500;
      }

      /* Player view */
      .player-view {
        display: flex;
        flex-direction: column;
        height: 100%;
        overflow: hidden;
      }

      .player-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 12px 16px;
        background: var(--card-background-color);
        border-bottom: 1px solid var(--divider-color);
        flex-shrink: 0;
      }

      .player-header-left {
        display: flex;
        align-items: center;
        gap: 8px;
      }

      .player-container {
        flex: 1;
        display: flex;
        flex-direction: column;
        background: #000;
        position: relative;
        min-height: 0;
        overflow: hidden;
      }

      .video-wrapper {
        flex: 1;
        display: flex;
        align-items: center;
        justify-content: center;
        position: relative;
        min-height: 0;
        overflow: hidden;
      }

      video {
        width: 100%;
        height: 100%;
        object-fit: contain;
        background: #000;
      }

      .player-info {
        padding: 12px 16px;
        background: var(--card-background-color);
        flex-shrink: 0;
      }

      .now-playing-title {
        font-weight: 500;
        color: var(--primary-text-color);
        margin-bottom: 4px;
      }

      .now-playing-program {
        font-size: 13px;
        color: var(--secondary-text-color);
      }

      .player-error {
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: rgba(0, 0, 0, 0.8);
        color: #fff;
        padding: 16px 24px;
        border-radius: 8px;
        text-align: center;
        max-width: 80%;
      }

      .player-loading {
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 12px;
        z-index: 5;
      }

      .loading-spinner {
        width: 40px;
        height: 40px;
        border: 3px solid rgba(255, 255, 255, 0.3);
        border-top-color: var(--primary-color, #03a9f4);
        border-radius: 50%;
        animation: spin 0.8s linear infinite;
      }

      @keyframes spin {
        to { transform: rotate(360deg); }
      }

      .loading-text {
        color: #fff;
        font-size: 14px;
      }

      .cast-loading-banner {
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 12px 16px;
        background: var(--primary-color);
        color: #fff;
        font-size: 14px;
      }

      .cast-loading-banner .loading-spinner {
        width: 20px;
        height: 20px;
        border-width: 2px;
        flex-shrink: 0;
      }

      .play-overlay {
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: rgba(0, 0, 0, 0.6);
        border-radius: 50%;
        width: 80px;
        height: 80px;
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        transition: background 0.2s;
      }

      .play-overlay:hover {
        background: rgba(0, 0, 0, 0.8);
      }

      .play-overlay svg {
        width: 40px;
        height: 40px;
        fill: #fff;
      }

      /* Custom controls */
      .up-next {
        position: absolute;
        right: 16px;
        bottom: 104px;
        z-index: 1;
        max-width: min(360px, calc(100% - 32px));
        box-sizing: border-box;
        padding: 12px 16px;
        border-radius: 8px;
        background: rgba(0, 0, 0, 0.85);
        color: white;
      }

      .up-next-label {
        font-size: 12px;
        opacity: 0.8;
      }

      .up-next-title {
        margin: 4px 0;
        font-weight: 500;
      }

      .up-next-buttons {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        margin-top: 8px;
      }

      .custom-controls {
        position: absolute;
        bottom: 0;
        left: 0;
        right: 0;
        background: linear-gradient(transparent, rgba(0, 0, 0, 0.8));
        padding: 16px;
        display: flex;
        flex-direction: column;
        gap: 8px;
        opacity: 1;
        transition: opacity 0.3s;
      }

      .video-wrapper:not(:hover) .custom-controls.autohide {
        opacity: 0;
      }

      .progress-container {
        display: flex;
        align-items: center;
        gap: 8px;
        color: #fff;
        font-size: 12px;
      }

      .progress-bar {
        flex: 1;
        height: 4px;
        background: rgba(255, 255, 255, 0.3);
        border-radius: 2px;
        cursor: pointer;
        position: relative;
      }

      .progress-bar:hover {
        height: 6px;
      }

      .progress-filled {
        height: 100%;
        background: var(--primary-color);
        border-radius: 2px;
        position: relative;
      }

      .progress-filled::after {
        content: "";
        position: absolute;
        right: -6px;
        top: 50%;
        transform: translateY(-50%);
        width: 12px;
        height: 12px;
        background: #fff;
        border-radius: 50%;
        opacity: 0;
        transition: opacity 0.2s;
      }

      .progress-bar:hover .progress-filled::after {
        opacity: 1;
      }

      .controls-row {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
      }

      .controls-left,
      .controls-right {
        display: flex;
        align-items: center;
        gap: 4px;
      }

      .volume-container {
        display: flex;
        align-items: center;
        gap: 4px;
      }

      .volume-slider {
        width: 60px;
        height: 4px;
        -webkit-appearance: none;
        appearance: none;
        background: rgba(255, 255, 255, 0.3);
        border-radius: 2px;
        cursor: pointer;
      }

      .volume-slider::-webkit-slider-thumb {
        -webkit-appearance: none;
        appearance: none;
        width: 12px;
        height: 12px;
        background: #fff;
        border-radius: 50%;
        cursor: pointer;
      }

      .track-menu-container {
        position: relative;
      }

      .track-menu {
        position: absolute;
        bottom: 100%;
        right: 0;
        background: rgba(0, 0, 0, 0.9);
        border-radius: 4px;
        padding: 4px 0;
        min-width: 120px;
        margin-bottom: 8px;
        z-index: 2;
      }

      .track-menu-item {
        padding: 8px 16px;
        color: #fff;
        cursor: pointer;
        font-size: 13px;
        display: flex;
        align-items: center;
        gap: 8px;
      }

      .track-menu-item:hover {
        background: rgba(255, 255, 255, 0.1);
      }

      .track-menu-item.selected {
        color: var(--primary-color);
      }

      .track-menu-item.selected::before {
        content: "\\2713";
      }

      .live-badge {
        background: #f44336;
        color: #fff;
        padding: 2px 6px;
        border-radius: 3px;
        font-size: 10px;
        font-weight: bold;
        margin-left: 8px;
      }

      button.live-btn {
        display: flex;
        align-items: center;
        gap: 4px;
        padding: 2px 8px;
        color: #f44336;
        font-size: 11px;
        white-space: nowrap;
      }

      .hidden {
        display: none !important;
      }

      /* Channel row with replay button */
      .channel-row {
        display: flex;
        flex-direction: column;
        background: var(--card-background-color);
        border-radius: 8px;
        overflow: hidden;
      }

      .channel-main {
        display: flex;
        align-items: flex-start;
        gap: 12px;
        padding: 12px;
        cursor: pointer;
        transition: background 0.2s;
      }

      .channel-main:hover {
        background: var(--secondary-background-color);
      }

      .channel-actions {
        display: flex;
        flex-direction: column;
        gap: 4px;
        margin-left: auto;
        flex-shrink: 0;
      }

      .replay-btn {
        background: transparent;
        color: var(--primary-color);
        border: 1px solid var(--primary-color);
        padding: 4px 8px;
        border-radius: 4px;
        font-size: 12px;
        cursor: pointer;
        display: flex;
        align-items: center;
        gap: 4px;
      }

      .replay-btn:hover {
        background: var(--primary-color);
        color: var(--text-primary-color);
      }

      .replay-btn.expanded {
        background: var(--primary-color);
        color: var(--text-primary-color);
      }

      .record-choices {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        padding: 8px 12px;
        font-size: 13px;
        color: var(--secondary-text-color);
      }

      .replay-list {
        background: var(--secondary-background-color);
        padding: 8px 12px 12px 72px;
        display: flex;
        flex-direction: column;
        gap: 6px;
      }

      .replay-item {
        display: flex;
        align-items: center;
        gap: 8px;
        padding: 8px 12px;
        background: var(--card-background-color);
        border-radius: 6px;
        cursor: pointer;
        font-size: 13px;
        transition: background 0.2s;
      }

      .replay-item:hover {
        background: var(--primary-color);
        color: var(--text-primary-color);
      }

      .continue-title {
        margin: 0 0 8px;
        font-size: 16px;
        font-weight: 500;
      }

      .continue-row {
        display: flex;
        gap: 12px;
        margin-bottom: 16px;
        padding-bottom: 8px;
        overflow-x: auto;
      }

      .continue-card {
        flex: 0 0 160px;
        min-width: 0;
        display: flex;
        flex-direction: column;
        justify-content: flex-end;
        gap: 6px;
        cursor: pointer;
        font-size: 13px;
      }

      .continue-card img {
        width: 160px;
        height: 90px;
        object-fit: cover;
        border-radius: 6px;
      }

      /* Over the foot of the picture, which stays in line with the others */
      .continue-card img + .progress-line {
        margin: -15px 6px 6px;
        z-index: 1;
        background: rgba(255, 255, 255, 0.5);
      }

      .continue-card span {
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }

      .progress-line {
        height: 3px;
        margin-top: 4px;
        border-radius: 2px;
        background: var(--divider-color);
        overflow: hidden;
      }

      .progress-line div {
        height: 100%;
        background: var(--primary-color);
      }

      /* These rows take the bar's own colour under the pointer */
      .replay-item:hover .progress-line div,
      .episode-item:hover .progress-line div {
        background: var(--accent-color);
      }

      .replay-thumb {
        width: 60px;
        height: 34px;
        object-fit: cover;
        border-radius: 4px;
        flex-shrink: 0;
      }

      .replay-item-info {
        flex: 1;
        display: flex;
        flex-direction: column;
        min-width: 0;
      }

      .replay-item-title {
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }

      .replay-item-desc {
        font-size: 11px;
        color: var(--secondary-text-color);
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        margin-top: 2px;
      }

      .replay-loading {
        padding: 12px;
        color: var(--secondary-text-color);
        font-size: 13px;
      }

      .replay-empty {
        padding: 12px;
        color: var(--secondary-text-color);
        font-size: 13px;
        font-style: italic;
      }

      /* Search bar */
      .search-bar {
        display: flex;
        gap: 8px;
        padding: 12px 16px;
        background: var(--card-background-color);
        border-bottom: 1px solid var(--divider-color);
      }

      .search-input {
        flex: 1;
        padding: 10px 12px;
        border: 1px solid var(--divider-color);
        border-radius: 4px;
        background: var(--primary-background-color);
        color: var(--primary-text-color);
        font-size: 14px;
      }

      .search-input:focus {
        outline: none;
        border-color: var(--primary-color);
      }

      .search-input::placeholder {
        color: var(--secondary-text-color);
      }

      .search-btn {
        padding: 10px 16px;
      }

      .search-results-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 12px 16px;
        background: var(--secondary-background-color);
        border-bottom: 1px solid var(--divider-color);
      }

      .search-results-title {
        font-weight: 500;
        color: var(--primary-text-color);
      }

      .search-result-item {
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 12px;
        background: var(--card-background-color);
        border-radius: 8px;
        cursor: pointer;
        transition: background 0.2s;
      }

      .search-result-item:hover {
        background: var(--secondary-background-color);
      }

      .search-result-thumb {
        width: 80px;
        height: 45px;
        object-fit: cover;
        border-radius: 4px;
        background: #000;
        flex-shrink: 0;
      }

      .search-result-info {
        flex: 1;
        min-width: 0;
      }

      .search-result-title {
        font-weight: 500;
        color: var(--primary-text-color);
        margin-bottom: 2px;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }

      .search-result-subtitle {
        font-size: 12px;
        color: var(--secondary-text-color);
      }

      /* Search result row with expand */
      .search-result-row {
        background: var(--card-background-color);
        border-radius: 8px;
        overflow: hidden;
      }

      .search-result-main {
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 12px;
        cursor: pointer;
        transition: background 0.2s;
      }

      .search-result-main:hover {
        background: var(--secondary-background-color);
      }

      .dead {
        opacity: 0.6;
        pointer-events: none;
      }

      .expand-icon {
        color: var(--secondary-text-color);
        transition: transform 0.2s;
      }

      .expand-icon.expanded {
        transform: rotate(90deg);
      }

      .episodes-list {
        background: var(--secondary-background-color);
        padding: 8px 12px 12px 12px;
        display: flex;
        flex-direction: column;
        gap: 6px;
      }

      .episode-item {
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 10px 12px;
        background: var(--card-background-color);
        border-radius: 6px;
        cursor: pointer;
        transition: background 0.2s;
      }

      .episode-item:hover {
        background: var(--primary-color);
        color: var(--text-primary-color);
      }

      .episode-item.to-come,
      .episode-item.to-come:hover {
        background: var(--card-background-color);
        color: var(--primary-text-color);
        cursor: default;
      }

      .episodes-heading {
        margin-top: 6px;
        font-size: 13px;
        font-weight: 500;
      }

      .episode-thumb {
        width: 80px;
        height: 45px;
        object-fit: cover;
        border-radius: 4px;
        flex-shrink: 0;
        background: #000;
      }

      .episode-info {
        flex: 1;
        min-width: 0;
      }

      .episode-title {
        font-size: 13px;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }

      .episode-desc {
        font-size: 11px;
        color: var(--secondary-text-color);
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        margin-top: 2px;
      }

      .episodes-loading,
      .episodes-empty {
        padding: 12px;
        color: var(--secondary-text-color);
        font-size: 13px;
      }

      /* Tonight EPG styles */
      .tonight-list {
        display: flex;
        flex-direction: column;
        gap: 16px;
      }

      .tonight-channel {
        background: var(--card-background-color);
        border-radius: 8px;
        overflow: hidden;
      }

      .tonight-channel-header {
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 12px;
        background: var(--secondary-background-color);
        border-bottom: 1px solid var(--divider-color);
      }

      .tonight-channel-logo {
        width: 40px;
        height: 40px;
        object-fit: contain;
        border-radius: 4px;
        background: #000;
      }

      .tonight-channel-name {
        font-weight: 500;
        font-size: 16px;
        color: var(--primary-text-color);
      }

      .tonight-programs {
        display: flex;
        flex-direction: column;
      }

      .tonight-program {
        display: flex;
        flex-direction: row;
        align-items: flex-start;
        gap: 10px;
        padding: 10px 12px;
        cursor: pointer;
        border-bottom: 1px solid var(--divider-color);
        transition: background 0.2s;
      }

      .tonight-program-thumb {
        width: 50px;
        height: 70px;
        object-fit: cover;
        border-radius: 4px;
        flex-shrink: 0;
      }

      .tonight-program-info {
        display: flex;
        flex-direction: column;
        min-width: 0;
        flex: 1;
      }

      .tonight-program:last-child {
        border-bottom: none;
      }

      .tonight-program:hover {
        background: var(--secondary-background-color);
      }

      .tonight-program.live {
        background: rgba(var(--rgb-primary-color), 0.1);
        border-left: 3px solid var(--primary-color);
      }

      .tonight-program.past {
        opacity: 0.5;
      }

      .tonight-program-time {
        font-size: 12px;
        color: var(--secondary-text-color);
        margin-bottom: 4px;
        display: flex;
        align-items: center;
        gap: 8px;
      }

      .tonight-program-title {
        font-size: 14px;
        color: var(--primary-text-color);
      }

      .tonight-program-description {
        font-size: 12px;
        color: var(--secondary-text-color);
        margin-top: 4px;
        line-height: 1.4;
        overflow: hidden;
        display: -webkit-box;
        -webkit-line-clamp: 2;
        -webkit-box-orient: vertical;
      }

      .live-indicator {
        background: #f44336;
        color: #fff;
        padding: 2px 6px;
        border-radius: 3px;
        font-size: 10px;
        font-weight: bold;
      }

      /* Cast player placeholder */
      .cast-placeholder {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        min-height: min(320px, 80vh); /* room for the next episode's card */
        background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%);
      }

      .cast-info {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        color: #fff;
        text-align: center;
        padding: 32px;
        flex: 1;
      }

      .cast-info ha-icon {
        --mdc-icon-size: 64px;
        color: var(--primary-color);
        margin-bottom: 16px;
      }

      .cast-title {
        font-size: 24px;
        font-weight: 500;
        margin-bottom: 8px;
      }

      .cast-target {
        font-size: 14px;
        color: rgba(255, 255, 255, 0.7);
      }

      /* Mini cast bar (shown over channel list while casting) */
      .mini-cast-bar {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 10px 16px;
        background: var(--card-background-color);
        border-top: 2px solid var(--primary-color);
        box-shadow: 0 -2px 8px rgba(0, 0, 0, 0.2);
        flex-shrink: 0;
      }

      .mini-cast-info {
        display: flex;
        align-items: center;
        gap: 8px;
        min-width: 0;
        flex: 1;
      }

      .mini-cast-title {
        font-size: 14px;
        font-weight: 500;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      .mini-cast-controls {
        display: flex;
        align-items: center;
        gap: 4px;
        flex-shrink: 0;
      }

      .mini-live-badge {
        background: #e53935;
        color: white;
        padding: 2px 8px;
        border-radius: 4px;
        font-size: 11px;
        font-weight: bold;
      }

      /* Multi-cast bar */
      .multi-cast-bar {
        display: flex;
        gap: 8px;
        padding: 8px 16px;
        background: var(--card-background-color);
        border-top: 1px solid var(--divider-color);
        overflow-x: auto;
        flex-shrink: 0;
      }

      .cast-chip {
        display: flex;
        align-items: center;
        gap: 6px;
        padding: 6px 12px;
        background: var(--secondary-background-color);
        border: 2px solid transparent;
        border-radius: 20px;
        cursor: pointer;
        font-size: 13px;
        color: var(--primary-text-color);
        white-space: nowrap;
        transition: all 0.2s;
        flex-shrink: 0;
      }

      .cast-chip:hover {
        background: var(--primary-color);
        color: var(--text-primary-color);
      }

      .cast-chip.focused {
        border-color: var(--primary-color);
        background: rgba(var(--rgb-primary-color), 0.15);
      }

      .cast-chip .chip-icon {
        display: flex;
        align-items: center;
      }

      .cast-chip .chip-stop {
        display: flex;
        align-items: center;
        padding: 2px;
        border-radius: 50%;
        cursor: pointer;
        color: var(--error-color);
      }

      .cast-chip .chip-stop:hover {
        background: var(--error-color);
        color: #fff;
      }
    `;
  }

  constructor() {
    super();
    this._boundOnFullscreenChange = this._onFullscreenChange.bind(this);
    this._boundOnDocumentClick = this._onDocumentClick.bind(this);
    this._boundRenewChannels = this._renewChannels.bind(this);
    this._channels = [];
    this._channelsAt = 0; // when they were last asked for
    this._continue = [];
    this._loading = true;
    this._error = null;
    this._playing = false;
    this._streamData = null;
    this._isFullscreen = false;
    this._playerError = null;
    this._playerLoading = false;
    this._player = null;
    this._pageWatch = null; // see _watchPage
    // Bring back what plays here, and what was asked for, once it fails
    this._recovery = null;
    this._nextRecovery = null;
    this._showPlayOverlay = false;
    // The ad break search of the stream played here (the receiver's, see
    // ad-skip.js), whether it offers to skip the break playback is in, and
    // where the receiver of the focused cast offers to skip to (media time).
    this._adSkip = null;
    this._adOffer = false;
    this._castSkipTo = null;
    // Player state
    this._localBar = EMPTY_BAR;
    this._volume = 0.5;
    this._muted = false;
    this._paused = false;
    this._audioTracks = [];
    this._textTracks = [];
    this._selectedAudioIndex = -1;
    this._selectedTextIndex = -1;
    // The [start, end (s), title] of the programmes of the channel played here
    this._localPrograms = [];
    // Of what plays here: on a channel, the last programme known to be on
    this._localTitle = null;
    // The episode that Molotov says follows it, and its offer
    this._localNext = null;
    this._upNext = new UpNext();
    this._openMenu = null; // the menu of tracks that is open
    this._updateInterval = null;
    this._expandedChannels = {};
    this._channelPrograms = {};
    this._loadingPrograms = {};
    this._record = null; // see _toggleRecord
    this._searchQuery = "";
    this._searchResults = [];
    this._searching = false;
    this._showingSearch = false;
    this._expandedResults = {};
    this._resultEpisodes = {};
    this._loadingEpisodes = {};
    // Monotonic token to discard results from superseded searches
    this._searchToken = 0;
    this._castTargets = [];
    this._isMobile = isMobileOrWebView();
    // On mobile/WebView, don't default to local (Widevine DRM doesn't work)
    this._selectedTarget = this._isMobile ? "" : "local";
    this._activeTab = "live";
    this._recordings = [];
    this._loadingRecordings = false;
    this._expandedRecordings = {};
    this._recordingEpisodes = {};
    this._loadingRecordingEpisodes = {};
    // Cast playback state
    this._castPlaying = false;
    this._castTarget = null;
    this._castTitle = null;
    // Multi-cast state
    this._activeCasts = {};
    this._focusedCastHost = null;
    this._castProgressInterval = null;
    this._castPaused = false;
    this._castVolume = 0.5;
    this._castMuted = false;
    this._castTime = 0;
    this._castAsked = null; // the place it is being taken to
    this._castDuration = 0;
    this._castIsLive = false;
    this._castBasePosition = 0;
    this._castPositionUpdatedAt = null;
    // Track if this session initiated local playback
    this._localPlaybackInitiated = false;
    this._localMinimized = false;
    this._castMinimized = false;
    this._castLoading = false;
    // Tonight EPG
    this._tonightChannels = [];
    this._loadingTonight = false;
    // What was chosen, see _choose
    this._asked = null; // the recovery of the last choice to play here
    this._castLists = new Map(); // the list of each episode cast from here
    this._castRefused = new Map(); // by host, the episode that nothing is to follow
    this._castEnded = null; // what a cast played to its end last, and where
    this._stopped = []; // the recoveries of what was just stopped
    // Unique session ID for local playback isolation between HA users
    this._sessionId = this._generateSessionId();
    // Entity selector for multi-account support
    this._selectedEntityId = localStorage.getItem("molotov_selected_entity") || "";
  }

  _generateSessionId() {
    // crypto.randomUUID is only exposed in secure contexts (HTTPS or
    // localhost). Home Assistant is commonly reached over plain HTTP on a LAN
    // IP, where it is undefined and would throw in the constructor, blanking
    // the whole panel. Fall back to a good-enough unique id in that case.
    if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
      return crypto.randomUUID();
    }
    return (
      "molotov-" +
      Date.now().toString(36) +
      "-" +
      Math.random().toString(36).slice(2, 10)
    );
  }

  connectedCallback() {
    super.connectedCallback();
    console.log(`[Molotov Panel] Connected - v${VERSION}`);
    this._hasLoadedChannels = false;
    document.addEventListener("fullscreenchange", this._boundOnFullscreenChange);
    document.addEventListener("click", this._boundOnDocumentClick);
    document.addEventListener("visibilitychange", this._boundRenewChannels);
    this._renewInterval = setInterval(this._boundRenewChannels, 30000);
    // Put back by Home Assistant, which takes away a page long hidden
    if (this._castPlaying) this._startCastProgressUpdate();
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    // Release local stream slot on disconnect
    if (this._playing) {
      const entityId = this._getEntityId();
      if (entityId && this.hass) {
        this._tellPlace();
        this.hass.callService("media_player", "play_media", {
          entity_id: entityId,
          media_content_id: `stop_local:${this._sessionId}`,
          media_content_type: "video",
        });
      }
    }
    this._cleanupPlayer();
    this._stopCastProgressUpdate();
    document.removeEventListener("fullscreenchange", this._boundOnFullscreenChange);
    document.removeEventListener("click", this._boundOnDocumentClick);
    document.removeEventListener("visibilitychange", this._boundRenewChannels);
    clearInterval(this._renewInterval);
    this._endPageWatch();
  }

  _onDocumentClick(e) {
    // Close menus when clicking outside
    if (!e.composedPath().some((el) => el.classList?.contains("track-menu-container"))) {
      this._openMenu = null;
    }
  }

  updated(changedProperties) {
    if (changedProperties.has("hass") && this.hass) {
      // Load channels once hass is available
      if (!this._hasLoadedChannels) {
        this._hasLoadedChannels = true;
        this._loadChannels();
      }
      const back = this.hass.connected && changedProperties.get("hass")?.connected === false;
      if (back && this._pageWatch) this._watchPage();
      if (back) this._channelsAt = 0;
      this._syncWithEntity();
    }
    // The list may just have come back on screen
    this._renewChannels();
  }

  // The channels with what is on them.
  async _fetchChannels(entityId) {
    const result = await this.hass.callWS({
      type: "media_player/browse_media",
      entity_id: entityId,
      media_content_id: "now_playing",
      media_content_type: "directory",
    });
    return (result?.children || []).map((child) => this._parseChannel(child));
  }

  // Shows these channels. What one can be replayed begins with the programme on
  // it, and is asked for again once that has changed.
  _setChannels(channels) {
    const before = new Map(this._channels.map((channel) => [channel.id, channel.mediaContentId]));
    this._channels = channels;
    const changed = channels.filter(({ id, mediaContentId }) => before.has(id) && before.get(id) !== mediaContentId);
    const kept = { ...this._channelPrograms };
    for (const { id } of changed) delete kept[id];
    this._channelPrograms = kept;
    changed.filter(({ id }) => this._expandedChannels[id]).forEach((channel) => this._fetchChannelPrograms(channel));
  }

  // Asks for the channels again without a word, when the list on screen is old:
  // the one there stays until the answer, and if there is none.
  async _renewChannels() {
    if (Date.now() - this._channelsAt < CHANNELS_EVERY_MS) return;
    const entityId = this._getEntityId();
    const onScreen =
      this.isConnected &&
      document.visibilityState === "visible" &&
      this._activeTab === "live" &&
      !this._showingSearch &&
      !this._isPlayerShown();
    if (!entityId || !onScreen) return;

    this._channelsAt = Date.now();
    this._loadContinue();
    try {
      const channels = await this._fetchChannels(entityId);
      // Another account may have been chosen meanwhile
      if (channels.length === 0 || entityId !== this._getEntityId()) return;
      this._setChannels(channels);
      this._loading = false;
      if (this._error) {
        this._error = null;
        await this._fetchCastTargets(entityId, channels[0].mediaContentId);
      }
    } catch (err) {
      console.warn("[Molotov Panel] Failed to renew the channels:", err);
    }
  }

  async _loadChannels() {
    this._channelsAt = Date.now();
    this._loadContinue();
    this._loading = true;
    this._error = null;

    try {
      const entityId = this._getEntityId();

      if (!entityId) {
        throw new Error("Entite Molotov TV introuvable");
      }

      console.log(`[Molotov Panel] Loading channels for ${entityId}`);

      const channels = await this._fetchChannels(entityId);
      // Another account may have been chosen meanwhile
      if (entityId !== this._getEntityId()) return;
      this._setChannels(channels);
      console.log(`[Molotov Panel] Loaded ${channels.length} channels`);

      // Fetch cast targets using first channel
      if (channels.length > 0) {
        await this._fetchCastTargets(entityId, channels[0].mediaContentId);
      }

      this._loading = false;
    } catch (err) {
      console.error("[Molotov Panel] Failed to load channels:", err);
      this._error = err.message || "Erreur lors du chargement des chaines";
      this._loading = false;
    }
  }

  // What was begun on any device: a row over the channels, not there when empty.
  async _loadContinue() {
    const entityId = this._getEntityId();
    if (!entityId) return;
    try {
      const result = await this.hass.callWS({
        type: "media_player/browse_media",
        entity_id: entityId,
        media_content_id: "continue_watching",
        media_content_type: "directory",
      });
      // Another account may have been chosen meanwhile
      if (entityId !== this._getEntityId()) return;
      this._continue = (result?.children || [])
        .map((child) => this._parseItem(child))
        .filter((item) => !item.isDead);
    } catch (err) {
      console.warn("[Molotov Panel] Failed to load what to continue:", err);
    }
  }

  async _fetchCastTargets(entityId, sampleMediaId) {
    try {
      // Browse a channel to get cast targets
      const result = await this.hass.callWS({
        type: "media_player/browse_media",
        entity_id: entityId,
        media_content_id: sampleMediaId,
        media_content_type: "program",
      });

      if (result && result.children) {
        // Extract cast targets from children (those starting with "cast:")
        const targets = result.children
          .filter((item) => item.media_content_id.startsWith("cast:"))
          .map((item) => ({
            mediaContentId: item.media_content_id,
            title: item.title,
          }));

        this._castTargets = targets;
        // On mobile, auto-select first cast target (local playback unavailable)
        if (this._isMobile && targets.length > 0 && (!this._selectedTarget || this._selectedTarget === "local")) {
          this._selectedTarget = targets[0].mediaContentId;
        }
        console.log(`[Molotov Panel] Found ${targets.length} cast targets`);
      }
    } catch (err) {
      console.error("[Molotov Panel] Failed to fetch cast targets:", err);
      this._castTargets = [];
    }
  }

  _handleTargetChange(e) {
    const value = e.target.value;
    // Prevent selecting local on mobile
    if (this._isMobile && value === "local") return;
    this._selectedTarget = value;
    console.log(`[Molotov Panel] Selected target: ${this._selectedTarget}`);
  }

  _switchTab(tab) {
    this._activeTab = tab;
    if (tab === "live") this._loadContinue();
    if (tab === "recordings" && this._recordings.length === 0) {
      this._loadRecordings();
    }
    if (tab === "tonight" && this._tonightChannels.length === 0) {
      this._loadTonight();
    }
    this.requestUpdate();
  }

  async _loadRecordings() {
    const entityId = this._getEntityId();
    if (!entityId) return;

    this._loadingRecordings = true;
    this._expandedRecordings = {};
    this._recordingEpisodes = {};
    this._loadingRecordingEpisodes = {};
    this.requestUpdate();

    try {
      const result = await this.hass.callWS({
        type: "media_player/browse_media",
        entity_id: entityId,
        media_content_id: "recordings",
        media_content_type: "directory",
      });

      if (result && result.children) {
        this._recordings = result.children.map((item) => {
          // Decode payload to get description
          const payload = decodeAssetPayload(item.media_content_id);
          return {
            mediaContentId: item.media_content_id,
            title: item.title,
            thumbnail: item.thumbnail,
            description: payload?.desc || null,
            progress: payload?.progress,
            // A show's folder of recorded episodes, not a recording itself.
            isFolder: Boolean(payload?.folder),
          };
        });
        console.log(`[Molotov Panel] Loaded ${this._recordings.length} recordings`);
      } else {
        this._recordings = [];
      }
    } catch (err) {
      console.error("[Molotov Panel] Failed to load recordings:", err);
      this._recordings = [];
    }

    this._loadingRecordings = false;
    this.requestUpdate();

    // Pre-fetch the episodes of every folder in parallel so we know counts
    const folders = this._recordings.filter((rec) => rec.isFolder);
    if (folders.length > 0) {
      await Promise.all(folders.map((rec) => this._fetchRecordingEpisodes(rec)));
      this.requestUpdate();
    }
  }

  async _loadTonight() {
    const entityId = this._getEntityId();
    if (!entityId) return;

    this._loadingTonight = true;
    this.requestUpdate();

    try {
      // Use the tonight_epg browse endpoint which fetches and filters programs server-side
      const result = await this.hass.callWS({
        type: "media_player/browse_media",
        entity_id: entityId,
        media_content_id: "tonight_epg",
        media_content_type: "directory",
      });

      if (result && result.children && result.children.length > 0) {
        // Group programs by channel (flat structure from server)
        // Format: tonight_program:channel_id:channel_name:channel_thumb:start_ts:end_ts:description
        const channelMap = new Map();

        for (const item of result.children) {
          // Skip placeholder messages
          if (!item.media_content_id.startsWith("tonight_program:")) {
            continue;
          }

          const parts = item.media_content_id.split(":");
          if (parts.length < 6) continue;

          const channelId = parts[1];
          const channelName = decodeURIComponent(parts[2]);
          const channelThumb = decodeURIComponent(parts[3]);
          const startTs = parseInt(parts[4]) * 1000;
          const endTs = parseInt(parts[5]) * 1000;
          // Description is everything after the 6th colon (may contain colons)
          const description = parts.length > 6 ? decodeURIComponent(parts.slice(6).join(":")) : "";

          // Parse title: "Status HH:MM-HH:MM Title" - extract just the title part
          let title = item.title;
          // Remove live indicator if present
          if (title.startsWith("🔴 ")) title = title.substring(3);
          // The format is "HH:MM-HH:MM Title" - remove the time prefix
          const timeMatch = title.match(/^\d{2}:\d{2}-\d{2}:\d{2}\s+(.+)$/);
          if (timeMatch) {
            title = timeMatch[1];
          }

          const program = {
            mediaContentId: item.media_content_id,
            title: title,
            thumbnail: item.thumbnail,
            start: startTs,
            end: endTs,
            description: description,
          };

          if (!channelMap.has(channelId)) {
            channelMap.set(channelId, {
              id: channelId,
              name: channelName,
              thumbnail: channelThumb,
              programs: [],
            });
          }
          channelMap.get(channelId).programs.push(program);
        }

        // Convert map to array and sort programs within each channel
        const tonightChannels = Array.from(channelMap.values());
        for (const channel of tonightChannels) {
          channel.programs.sort((a, b) => a.start - b.start);
        }

        this._tonightChannels = tonightChannels;
        console.log(`[Molotov Panel] Loaded tonight EPG for ${tonightChannels.length} channels`);
      } else {
        this._tonightChannels = [];
      }
    } catch (err) {
      console.error("[Molotov Panel] Failed to load tonight EPG:", err);
      this._tonightChannels = [];
    }

    this._loadingTonight = false;
    this.requestUpdate();
  }

  async _toggleRecordingExpand(e, recording) {
    e.stopPropagation();
    const recordingId = recording.mediaContentId;

    if (this._expandedRecordings[recordingId]) {
      // Collapse
      this._expandedRecordings = { ...this._expandedRecordings, [recordingId]: false };
      this.requestUpdate();
      return;
    }

    if (!recording.isFolder) {
      await this._playRecordingDirectly(recording);
      return;
    }

    // Those known are shown while they are read again: what was watched changes
    const reading = this._fetchRecordingEpisodes(recording);
    if (!this._recordingEpisodes[recordingId]?.length) {
      await reading;
      // Left meanwhile: a TV may still play it, this page may not
      if (!this.isConnected && this._isLocalPlayback()) return;
    }

    // If no episodes found (or only 1), play the recording directly
    const episodes = this._recordingEpisodes[recordingId] || [];
    if (episodes.length === 0) {
      console.log("[Molotov Panel] No episodes found, playing recording directly");
      await this._playRecordingDirectly(recording);
      return;
    }
    if (episodes.length === 1) {
      console.log("[Molotov Panel] Only 1 episode found, playing it directly");
      await this._playRecordingEpisode(episodes[0], recording.title);
      return;
    }

    // Multiple episodes - expand to show list
    this._expandedRecordings = { ...this._expandedRecordings, [recordingId]: true };
    this.requestUpdate();
  }

  _playRecordingDirectly(recording) {
    const mediaId = recording.mediaContentId.replace(/^recording:/, "");
    return this._choose(`replay:${mediaId}`, { name: "", currentProgram: { title: recording.title } });
  }

  async _fetchRecordingEpisodes(recording) {
    const recordingId = recording.mediaContentId;
    const isNew = !this._recordingEpisodes[recordingId]?.length;
    this._loadingRecordingEpisodes = { ...this._loadingRecordingEpisodes, [recordingId]: isNew };
    const episodes = await this._readEpisodes(recording, "recording");
    const kept = readAgain(this._recordingEpisodes[recordingId], episodes);
    this._recordingEpisodes = { ...this._recordingEpisodes, [recordingId]: kept };
    this._loadingRecordingEpisodes = { ...this._loadingRecordingEpisodes, [recordingId]: false };
  }

  // The episodes of [parent], none when it fails.
  async _readEpisodes(parent, type) {
    const entityId = this._getEntityId();
    if (!entityId) return [];
    try {
      const result = await this.hass.callWS({
        type: "media_player/browse_media",
        entity_id: entityId,
        media_content_id: parent.mediaContentId,
        media_content_type: type,
      });
      return this._parseEpisodeChildren(result?.children || []);
    } catch (err) {
      console.error("[Molotov Panel] Failed to fetch episodes:", err);
      return [];
    }
  }

  _playRecordingEpisode(episode, parentTitle) {
    return this._chooseEpisode(episode, parentTitle, this._recordingEpisodes);
  }

  _buildPlayMediaId(baseMediaId, target) {
    if (target === "local") {
      return `play_local:${this._sessionId}:${baseMediaId}`;
    }
    // For cast targets, extract the encoded target and build cast media ID
    // Cast target format: cast:{encoded_target}:{base_media_id}, or
    // cast_next:{encoded_host} for what follows an episode
    const parts = target.split(":");
    if (parts.length >= 2) {
      return `${parts[0]}:${parts[1]}:${baseMediaId}`;
    }
    // None chosen, as on a phone that found none: Home Assistant takes the only
    // one it finds, or says that none is chosen
    return baseMediaId;
  }

  _isLocalPlayback() {
    return this._selectedTarget === "local";
  }

  _parseEpisodeChildren(children) {
    return children
      .filter((item) => /^(episode|recording|airing):/.test(item.media_content_id))
      .map((item) => this._parseItem(item));
  }

  _parseItem(item) {
    const payload = decodeAssetPayload(item.media_content_id);
    // Of a series: to come, or the one to go on with, listed before them all
    const isToCome = item.media_content_id.startsWith("airing:");
    const isResume = Boolean(payload?.resume);
    return {
      mediaContentId: item.media_content_id,
      title: isToCome ? payload?.title : item.title,
      thumbnail: item.thumbnail,
      isToCome,
      isResume,
      isSeries: item.media_content_id.startsWith("program_episodes:"),
      // To come or locked, which its title shows
      isDead: !item.can_play && !item.can_expand,
      description: (isResume ? payload.title : payload?.desc) || null,
      progress: payload?.progress,
    };
  }

  // Plays [mediaId] on [target]: what the viewer chose, or what follows an
  // episode of [list]. Its player shows [shown] until the stream has a title.
  // What plays keeps its own until this begins: it may be refused, which Home
  // Assistant says, or its answer lost with the link while it does play.
  async _choose(mediaId, shown, list = null, target = this._selectedTarget) {
    const entityId = this._getEntityId();
    if (!entityId) {
      console.error("[Molotov Panel] No entity found");
      return;
    }

    this._tellPlace();
    const isLocal = target === "local";
    const choice = isLocal ? this._makeRecovery(entityId, mediaId, { shown, list }) : {};
    if (isLocal) {
      // What fails meanwhile is not to come back over this
      this._recovery?.hold();
      this._asked = this._nextRecovery = choice;
      this._localPlaybackInitiated = true;
      this._showLocalPlayer();
      this._watchPage();
    } else {
      this._lastCast = choice;
      this._castLists.set(mediaId, list);
      this._castLoading = true;
    }

    try {
      await this.hass.callService("media_player", "play_media", {
        entity_id: entityId,
        media_content_id: this._buildPlayMediaId(mediaId, target),
        media_content_type: "video",
      });
      // What plays, chosen once more, may have the same address
      const isSame = [this._recovery, ...this._stopped].some((recovery) => this._isFor(recovery, mediaId));
      if (this._nextRecovery === choice && isSame) this._startAgain();
    } catch (err) {
      console.error("[Molotov Panel] Play failed:", err);
      if (this._nextRecovery === choice) {
        this._nextRecovery = null;
        // What played goes on, unless it has ended
        this._recovery?.resume();
        if (this.shadowRoot.querySelector("video")?.ended) this._playerError = err.message || "Erreur de lecture";
        if (!this._playing) this._endPageWatch();
      }
      // An episode was to follow a cast that is over
      if (this._lastCast === choice && !this._castPlaying) this._resetCast();
    } finally {
      // The call lasts until the TV has been given what to play, or refuses it.
      // Another cast may have been asked for meanwhile: the banner is its own.
      if (this._lastCast === choice) this._castLoading = false;
    }
  }

  _makeRecovery(entityId, mediaId, { shown, list } = {}) {
    return new Recovery({
      mediaId,
      shown,
      list,
      reload: () => this._playAgain(entityId, mediaId),
      waiting: (on) => {
        this._playerLoading = on;
        // There is nothing behind it to play
        if (on) this._showPlayOverlay = false;
      },
      giveUp: (message) => {
        this._playerError = message;
        this._playerLoading = false;
        this._showPlayOverlay = false;
      },
    });
  }

  // Asks for a new address of what plays here, whose player has failed. False if
  // another choice came in between.
  async _playAgain(entityId, baseMediaId) {
    const failed = this._streamData;
    await this.hass.callService(
      "media_player",
      "play_media",
      {
        entity_id: entityId,
        media_content_id: `play_local:${this._sessionId}:${onAirId(baseMediaId)}`,
        media_content_type: "video",
      },
      undefined,
      false // a refusal is one more failure, shown at the last one
    );
    if (this._nextRecovery) return false;
    if (this._streamData === failed) this._startAgain();
    return true;
  }

  // Whether [recovery] is that of the stream which Home Assistant found for
  // [mediaId]: what it asks for again may be the channel instead.
  _isFor(recovery, mediaId) {
    return Boolean(recovery) && [recovery.mediaId, onAirId(recovery.mediaId)].includes(mediaId);
  }

  // The same address as before is not news: starts it again all the same.
  _startAgain() {
    this._stopped = [];
    this._currentStreamUrl = null;
    this._syncWithEntity();
  }

  // A page that is closed or reloaded cannot say that its stream is to be freed:
  // Home Assistant sees the end of this subscription instead. The panel makes it
  // again for each playback and each connection: left to the frontend's library,
  // one that was ended during a cut could come back.
  _watchPage() {
    this._endPageWatch();
    const { connection } = this.hass;
    this._pageWatch = connection
      .subscribeMessage(
        () => {},
        { type: "molotov_tv/page", session_id: this._sessionId },
        { resubscribe: false }
      )
      .then((end) => {
        // Its number may be another subscription's on the next connection
        const { socket } = connection;
        return () => connection.socket === socket && end();
      });
    this._pageWatch.catch((err) => {
      console.warn("[Molotov Panel] This page is not watched:", err);
    });
  }

  _endPageWatch() {
    this._pageWatch?.then((end) => end()).catch(() => {});
    this._pageWatch = null;
  }

  _parseChannel(browseItem) {
    // Parse the media_content_id to extract channel info
    // Format: "program:channel_id:start_ts:end_ts|base64_desc" or "live:channel_id"
    const fullId = browseItem.media_content_id;

    // Split description from main ID (separated by |)
    const [id, encodedDesc] = fullId.split("|");
    let description = null;
    if (encodedDesc) {
      try {
        let padded = encodedDesc;
        const padding = encodedDesc.length % 4;
        if (padding) {
          padded += "=".repeat(4 - padding);
        }
        description = decodeURIComponent(escape(atob(padded.replace(/-/g, "+").replace(/_/g, "/"))));
      } catch (e) {
        // Ignore decode errors
      }
    }

    const parts = id.split(":");

    let channelId, programStart, programEnd;
    if (parts[0] === "program") {
      channelId = parts[1];
      programStart = parts[2] ? parseInt(parts[2]) * 1000 : null;
      programEnd = parts[3] ? parseInt(parts[3]) * 1000 : null;
    } else if (parts[0] === "live") {
      channelId = parts[1];
    }

    // Parse title: "Channel Name - Program Title"
    const titleParts = browseItem.title.split(" - ");
    const channelName = titleParts[0];
    const programTitle = titleParts.slice(1).join(" - ") || "Direct";

    return {
      id: channelId,
      name: channelName,
      thumbnail: browseItem.thumbnail,
      mediaContentId: id,  // Use ID without description suffix for playback
      currentProgram: {
        title: programTitle,
        description: description,
        start: programStart,
        end: programEnd,
      },
      nextProgram: null,
    };
  }

  _getMolotovEntities() {
    if (!this.hass || !this.hass.states) return [];
    return Object.keys(this.hass.states)
      .filter((id) => id.startsWith("media_player.molotov"))
      .sort();
  }

  _getEntityId() {
    const entities = this._getMolotovEntities();
    if (entities.length === 0) return null;
    if (entities.length === 1) return entities[0];
    if (this._selectedEntityId && entities.includes(this._selectedEntityId)) {
      return this._selectedEntityId;
    }
    return entities[0];
  }

  _handleEntityChange(e) {
    // Release any local stream on the previous entity before switching, one it
    // still looks for included, so its stream slot is not orphaned, then reset
    // playback state.
    const previousEntityId = this._getEntityId();
    if (this._localPlaybackInitiated && previousEntityId && this.hass) {
      this._tellPlace();
      this.hass.callService("media_player", "play_media", {
        entity_id: previousEntityId,
        media_content_id: `stop_local:${this._sessionId}`,
        media_content_type: "video",
      });
    }
    this._resetLocalPlaybackState();
    this._castLists.clear();

    this._selectedEntityId = e.target.value;
    localStorage.setItem("molotov_selected_entity", this._selectedEntityId);
    this._hasLoadedChannels = false;
    this._channels = [];
    this._continue = [];
    this._recordings = [];
    this._tonightChannels = [];
    // Clear cached per-account browse state so stale data from the previous
    // account is not shown after switching.
    this._channelPrograms = {};
    this._expandedChannels = {};
    this._loadingPrograms = {};
    this._record = null;
    this._expandedResults = {};
    this._resultEpisodes = {};
    this._loadingEpisodes = {};
    this._expandedRecordings = {};
    this._recordingEpisodes = {};
    this._loadingRecordingEpisodes = {};
    this._loadChannels();
  }

  async _toggleChannelExpand(e, channel) {
    e.stopPropagation();
    const channelId = channel.id;

    if (this._expandedChannels[channelId]) {
      // Collapse
      this._expandedChannels = { ...this._expandedChannels, [channelId]: false };
      this.requestUpdate();
      return;
    }

    // Expand and fetch programs if not cached
    this._expandedChannels = { ...this._expandedChannels, [channelId]: true };

    if (!this._channelPrograms[channelId]) {
      await this._fetchChannelPrograms(channel);
    }

    this.requestUpdate();
  }

  async _fetchChannelPrograms(channel) {
    const entityId = this._getEntityId();
    if (!entityId) return;

    const channelId = channel.id;
    this._loadingPrograms = { ...this._loadingPrograms, [channelId]: true };
    this.requestUpdate();

    try {
      // Browse the channel to get its content including replays
      const result = await this.hass.callWS({
        type: "media_player/browse_media",
        entity_id: entityId,
        media_content_id: `channel:${channelId}`,
        media_content_type: "channel",
      });

      if (result && result.children) {
        // What is on now from its start, when it can be, then the replays:
        // programmes to play and series that open on their episodes
        const replays = result.children
          .filter((item) => /^(episode|replay|program_episodes|root)(:|$)/.test(item.media_content_id))
          .map((item) => ({ ...this._parseItem(item), channelName: channel.name }));

        this._channelPrograms = { ...this._channelPrograms, [channelId]: replays };
      }
    } catch (err) {
      console.error("[Molotov Panel] Failed to fetch channel replays:", err);
      this._channelPrograms = { ...this._channelPrograms, [channelId]: [] };
    }

    this._loadingPrograms = { ...this._loadingPrograms, [channelId]: false };
    this.requestUpdate();
  }

  // Opens or closes what can be recorded of a programme of the guide, as the
  // media browser offers it: the episode, its series, or no more of it.
  async _toggleRecord(e, programId) {
    e.stopPropagation();
    const entityId = this._getEntityId();
    if (!entityId || this._record?.id === programId) {
      this._record = null;
      return;
    }

    const record = { id: programId, choices: null };
    this._record = record;
    let choices = [];
    let nothing = "Aucun enregistrement n'est proposé pour ce programme";
    try {
      const result = await this.hass.callWS({
        type: "media_player/browse_media",
        entity_id: entityId,
        media_content_id: programId,
        media_content_type: "program",
      });
      choices = (result?.children || []).filter((item) => /^record(_action)?:/.test(item.media_content_id));
    } catch (err) {
      console.error("[Molotov Panel] Failed to fetch what can be recorded:", err);
      nothing = "Les choix d'enregistrement n'ont pas pu être chargés";
    }
    // Closed, or another one opened, meanwhile
    if (this._record === record) this._record = { ...record, choices, nothing };
  }

  async _recordChoice(e, choice) {
    e.stopPropagation();
    const entityId = this._getEntityId();
    if (!entityId) return;

    // Once is enough: what it offers has changed then
    this._record = null;
    try {
      await this.hass.callService("media_player", "play_media", {
        entity_id: entityId,
        media_content_id: choice.media_content_id,
        media_content_type: choice.media_content_type,
      });
    } catch (err) {
      // Home Assistant has shown it
      console.error("[Molotov Panel] Recording failed:", err);
      return;
    }
    // The recordings are to be read again
    if (entityId === this._getEntityId()) {
      this._recordings = [];
      if (this._activeTab === "recordings") this._loadRecordings();
    }
    this.dispatchEvent(
      new CustomEvent("hass-notification", {
        detail: { message: `C'est demandé : ${choice.title}` },
        bubbles: true,
        composed: true,
      })
    );
  }

  _renderRecordButton(programId) {
    return html`
      <button
        class="replay-btn ${this._record?.id === programId ? "expanded" : ""}"
        title="Enregistrer"
        aria-label="Enregistrer"
        @click=${(e) => this._toggleRecord(e, programId)}
        @keydown=${(e) => e.stopPropagation()}
      >
        <ha-icon icon="mdi:record-rec"></ha-icon>
      </button>
    `;
  }

  _renderRecordChoices(programId) {
    if (this._record?.id !== programId) return "";
    const { choices, nothing } = this._record;
    if (choices === null) return html`<div class="record-choices">Chargement...</div>`;
    return html`
      <div class="record-choices">
        ${choices.length > 0
          ? choices.map(
              (choice) => html`
                <button class="replay-btn" @click=${(e) => this._recordChoice(e, choice)}>${choice.title}</button>
              `
            )
          : nothing}
      </div>
    `;
  }

  _playReplay(replay) {
    return this._choose(replay.mediaContentId, {
      name: replay.channelName,
      currentProgram: { title: replay.title },
    });
  }

  _handleSearchInput(e) {
    this._searchQuery = e.target.value;
  }

  _handleSearchKeydown(e) {
    if (e.key === "Enter") {
      this._performSearch();
    }
  }

  async _performSearch() {
    const query = this._searchQuery.trim();
    if (!query) return;

    const entityId = this._getEntityId();
    if (!entityId) return;

    // Tag this run so results from a search the user has since replaced are
    // discarded instead of clobbering the newer search.
    const token = ++this._searchToken;

    this._searching = true;
    this._showingSearch = true;
    this._searchResults = [];
    this._expandedResults = {};
    this._resultEpisodes = {};
    this.requestUpdate();

    try {
      const result = await this.hass.callWS({
        type: "media_player/browse_media",
        entity_id: entityId,
        media_content_id: `search:${query}`,
        media_content_type: "search",
      });
      if (token !== this._searchToken) return;

      // Programmes to play, series that open on their episodes, channels, and
      // what is to come
      this._searchResults = (result?.children || [])
        .filter((item) => /^(search_result|program_episodes|live|root)(:|$)/.test(item.media_content_id))
        .map((item) => this._parseItem(item));
      console.log(`[Molotov Panel] Found ${this._searchResults.length} results for "${query}"`);
    } catch (err) {
      if (token !== this._searchToken) return;
      console.error("[Molotov Panel] Search failed:", err);
      this._searchResults = [];
    }

    if (token !== this._searchToken) return;
    this._searching = false;
    this.requestUpdate();
  }

  _playResult(result) {
    if (!result.mediaContentId.startsWith("live:")) return this._playEpisode(result, result.title);
    // A channel, or what is on it now, whose title it then has
    const id = result.mediaContentId.split(":")[1];
    const channel = this._channels.find((known) => known.id === id);
    return this._playChannel({ name: channel?.name ?? result.title, mediaContentId: result.mediaContentId });
  }

  _clearSearch() {
    // Supersede any in-flight search so its late results are discarded.
    this._searchToken++;
    this._searchQuery = "";
    this._searchResults = [];
    this._showingSearch = false;
    this._expandedResults = {};
    this._resultEpisodes = {};
    this._loadingEpisodes = {};
    this.requestUpdate();
  }

  async _toggleResultExpand(e, result) {
    e.stopPropagation();
    const resultId = result.mediaContentId;

    if (this._expandedResults[resultId]) {
      this._expandedResults = { ...this._expandedResults, [resultId]: false };
      this.requestUpdate();
      return;
    }

    this._expandedResults = { ...this._expandedResults, [resultId]: true };

    // Those known are shown while they are read again: the one to go on with, and
    // what was watched, change
    await this._fetchResultEpisodes(result);
  }

  async _fetchResultEpisodes(result) {
    const resultId = result.mediaContentId;
    const isNew = !this._resultEpisodes[resultId]?.length;
    this._loadingEpisodes = { ...this._loadingEpisodes, [resultId]: isNew };
    const episodes = await this._readEpisodes(result, "search_result");
    const kept = readAgain(this._resultEpisodes[resultId], episodes);
    this._resultEpisodes = { ...this._resultEpisodes, [resultId]: kept };
    this._loadingEpisodes = { ...this._loadingEpisodes, [resultId]: false };
  }

  // [parents] has the lists shown, by what they are the episodes of.
  _chooseEpisode(episode, parentTitle, parents) {
    const isIt = (other) => other.mediaContentId === episode.mediaContentId;
    const shown = Object.values(parents).find((list) => list.some(isIt)) ?? [episode];
    let episodes = shown.filter(isListed);
    let index = episodes.findIndex(isIt);
    if (episode.isResume) {
      // One of the others, unless Molotov does not list it
      const url = playedBy(episode.mediaContentId);
      index = episodes.findIndex((other) => playedBy(other.mediaContentId) === url);
      if (index < 0) [episodes, index] = [[{ ...episode, title: episode.description }], 0];
    }
    return this._playFrom({ episodes, index, parentTitle }, this._selectedTarget);
  }

  _playFrom(list, target) {
    const { title, mediaContentId } = list.episodes[list.index];
    const shown = { name: "", currentProgram: { title: title || list.parentTitle } };
    return this._choose(mediaContentId, shown, list, target);
  }

  // Plays what follows the episode on [target], there too: the one Molotov has
  // [named], or else the next in the [list] it was chosen from. False if none.
  _playNext(list, named, target) {
    const episodes = list?.episodes ?? [];
    let index = -1;
    if (named) {
      const url = playedBy(named.media_id);
      index = episodes.findIndex(({ mediaContentId }) => playedBy(mediaContentId) === url);
    } else if (list) {
      index = nextEpisodeIndex(episodes, list.index);
    }
    if (episodes[index]) this._playFrom({ ...list, index }, target);
    else if (named) this._choose(named.media_id, { name: "", currentProgram: { title: named.title } }, null, target);
    else return false;
    return true;
  }

  _playEpisode(episode, parentTitle) {
    return this._chooseEpisode(episode, parentTitle, this._resultEpisodes);
  }

  _syncWithEntity() {
    const entityId = this._getEntityId();
    if (!entityId || !this.hass?.states?.[entityId]) return;

    const state = this.hass.states[entityId];

    // Track local playback from our session only
    const localStreams = state.attributes.local_streams || {};
    const myStream = localStreams[this._sessionId];

    if (!myStream) this._stopped = [];
    const isStopped = this._stopped.some((recovery) => this._isFor(recovery, myStream.media_id));

    if (myStream?.url && this._localPlaybackInitiated && !isStopped) {
      this._localPrograms = myStream.programs || [];
      this._localNext = myStream.next || null;
      const streamUrl = myStream.url;
      const drm = myStream.drm;
      const isNext = this._isFor(this._nextRecovery, myStream.media_id);
      const isSame = this._isFor(this._recovery, myStream.media_id);

      // Only reinitialize if stream changed
      if (!this._playing || this._currentStreamUrl !== streamUrl || (isNext && !isSame)) {
        this._currentStreamUrl = streamUrl;
        this._streamData = {
          url: streamUrl,
          drm: drm,
          start: myStream.start,
          // What the ad break search needs, as the receiver is given it.
          breakSearch: {
            live_thumbnails_url: myStream.live_thumbnails_url,
            tail_thumbnails_url: myStream.tail_thumbnails_url,
            recording: myStream.recording,
            separated_breaks: myStream.separated_breaks,
            edge_joined: myStream.edge_joined,
            captioned_adverts: myStream.captioned_adverts,
            placed_breaks: myStream.placed_breaks,
            sheets: myStream.sheets,
          },
        };
        this._playing = true;
        this._stopped = [];
        // One brought back after a failure stays as it was. Another may be that
        // of an earlier choice, or of the last one, its answer lost with the link.
        if (isNext || !isSame) {
          this._recovery?.drop();
          this._localTitle = myStream.title;
          this._upNext = new UpNext();
          const isAsked = this._isFor(this._asked, myStream.media_id);
          this._recovery = isAsked ? this._asked : this._makeRecovery(entityId, myStream.media_id);
          if (isNext) this._nextRecovery = null;
          if (!this._pageWatch) this._watchPage();
          this._localMinimized = false;
        }
        this._showPlayOverlay = false;
        this._playerError = null;
        this._playerLoading = true;

        // Initialize player after render
        this.updateComplete.then(() => this._initDashPlayer());
      }
    } else if (this._playing) {
      // Our session's stream gone but we were playing locally — stopped
      this._cleanupPlayer();
      this._playing = false;
      this._streamData = null;
      this._currentStreamUrl = null;
      this._localPlaybackInitiated = false;
      this._localMinimized = false;
    }

    // An episode that a TV played to its end, not one stopped or lost
    const { cast_finished: finished, cast_finished_on: host, cast_finished_next: named } = state.attributes;
    const ended = finished ? `${host} ${finished}` : null;
    const isNews = ended && ended !== this._castEnded;
    this._castEnded = ended;
    const isRefused = this._castRefused.get(host) === finished;
    if (isNews) this._castRefused.delete(host);
    const isFollowed =
      isNews &&
      !isRefused &&
      this._castLists.has(finished) &&
      this._playNext(this._castLists.get(finished), named, `cast_next:${encodeURIComponent(host)}`);

    // Track cast playback independently
    if (state.attributes.active_casts && Object.keys(state.attributes.active_casts).length > 0) {
      const activeCasts = state.attributes.active_casts;
      const castTarget = state.attributes.cast_target;

      this._activeCasts = activeCasts;
      this._focusedCastHost = castTarget || null;
      const skipTo = castTarget ? activeCasts[castTarget]?.skip_to : null;
      this._castSkipTo = typeof skipTo === "number" ? skipTo : null;

      if (!this._castPlaying || this._castTarget !== castTarget) {
        // An episode that follows another leaves a minimised player so.
        this._castMinimized = this._isMobile || (!this._castPlaying && this._castMinimized);
        this._castPlaying = true;
        this._castTarget = castTarget;
        this._castAsked = null;
        this._castTitle = state.attributes.media_title || "En cours de lecture";
        this._startCastProgressUpdate();
        console.log("[Molotov Panel] Cast playback detected:", castTarget, "total casts:", Object.keys(activeCasts).length);
      }
      // Update playback state from entity (focused cast)
      const updatedAt = state.attributes.media_position_updated_at
        ? new Date(state.attributes.media_position_updated_at).getTime() / 1000
        : null;
      const moved = updatedAt !== this._castPositionUpdatedAt;
      // Another film has begun, whose place is not known yet
      if (moved && updatedAt === null) this._castAsked = null;
      this._castPositionUpdatedAt = updatedAt;
      this._castBasePosition = state.attributes.media_position || 0;
      this._castDuration = state.attributes.media_duration || 0;
      this._castVolume = state.attributes.volume_level ?? 0.5;
      this._castMuted = state.attributes.is_volume_muted || false;
      this._castPaused = state.state === "paused";
      this._castTitle = state.attributes.media_title || this._castTitle;
      this._castIsLive = state.attributes.is_live || false;
      if (moved) this._updateCastProgress();
    } else if (this._castPlaying) {
      // No active casts but we were casting. If the next episode follows, keep
      // the playback state (incl. the loading banner) it set up instead of
      // tearing it down.
      this._castPlaying = false;
      if (!isFollowed) this._resetCast();
    }
  }

  _resetCast() {
    this._castPlaying = false;
    this._castTarget = null;
    this._castTitle = null;
    this._castMinimized = false;
    this._activeCasts = {};
    this._focusedCastHost = null;
    this._castSkipTo = null;
    this._stopCastProgressUpdate();
  }

  _playChannel(channel) {
    return this._choose(onAirId(channel.mediaContentId), channel);
  }

  async _initDashPlayer() {
    if (!this._streamData) return;

    const video = this.shadowRoot.querySelector("video");
    if (!video) {
      console.error("[Molotov Panel] Video element not found");
      return;
    }

    // Load dash.js if needed
    if (!window.dashjs) {
      await this._loadDashJs();
      // Left or stopped meanwhile: it would play out of sight, with nothing to stop it
      if (!this.isConnected || !this._streamData) return;
    }

    // Cleanup existing player
    this._stopTellingPlace();
    if (this._player) {
      this._player.reset();
      this._player = null;
    }
    this._adSkip = null;
    this._adOffer = false;
    this._localBar = EMPTY_BAR;

    if (this._updateInterval) {
      clearInterval(this._updateInterval);
      this._updateInterval = null;
    }

    if (this._autoplayCheckTimeout) {
      clearTimeout(this._autoplayCheckTimeout);
      this._autoplayCheckTimeout = null;
    }

    try {
      const player = window.dashjs.MediaPlayer().create();
      this._player = player;
      const recovery = this._recovery;
      const start = recovery.start ?? this._streamData.start ?? NaN;
      const isPaused = recovery.paused;
      this._toldPlace = start || 0;

      player.updateSettings({
        debug: { logLevel: window.dashjs.Debug.LOG_LEVEL_WARNING },
        streaming: {
          buffer: {
            stableBufferTime: 6,
            bufferTimeAtTopQuality: 30,
            bufferTimeAtTopQualityLongForm: 60,
          },
          delay: {
            liveDelay: 3,
          },
          // What was chosen is kept by tracks.js, with its role, which these forget
          lastMediaSettingsCachingInfo: { enabled: false },
          saveLastMediaSettingsForCurrentStreamingSession: false,
        },
      });

      player.on(window.dashjs.MediaPlayer.events.MANIFEST_LOADED, ({ data }) => endSubtitles(data, player));

      // Configure DRM if present
      const drm = this._streamData.drm;
      if (drm && drm.type === "widevine") {
        console.log("[Molotov Panel] Configuring Widevine DRM");
        player.setProtectionData({
          "com.widevine.alpha": {
            serverURL: drm.license_url,
            httpRequestHeaders: drm.headers || {},
          },
        });
      }

      // Initialize player
      player.initialize(video, this._streamData.url, !isPaused, start);
      recovery.watch(player, video);
      // Another choice is waited for, over which it is not to come back
      if (this._nextRecovery) recovery.hold();
      this._adSkip = makeAdSkip(this._adSkipEnv(video, player));

      this._askForTracks(player);

      // Event listeners
      player.on(window.dashjs.MediaPlayer.events.ERROR, ({ error }) => {
        console.error("[Molotov Panel] Player error:", error);
        if (this._player === player) recovery.failed(error);
      });

      player.on(window.dashjs.MediaPlayer.events.STREAM_INITIALIZED, () => {
        console.log("[Molotov Panel] Stream initialized");
        // Once the player knows whether the stream is live.
        if (this._player === player && this._adSkip) {
          this._adSkip.load({ contentId: this._streamData.url }, this._streamData.breakSearch);
        }
        this._enforceAudioLanguage(player);
        this._updateTracks();
        if (!this._localMinimized) this._startProgressUpdate();
        if (isPaused) this._playerLoading = false;
        // A stream of several periods comes here again
        if (this._player !== player || this._placeInterval) return;
        this._placeInterval = setInterval(() => {
          if (!video.paused) this._tellPlace();
        }, PLACE_EVERY_MS);
      });

      // What the player downloads itself tells the ad break search where to read (see played).
      player.on(window.dashjs.MediaPlayer.events.FRAGMENT_LOADING_COMPLETED, (e) => {
        if (this._player === player && this._adSkip && e.request && e.request.mediaType === "video" && e.response) {
          this._adSkip.played(e.request.url, e.response);
        }
      });

      player.on(window.dashjs.MediaPlayer.events.PLAYBACK_STARTED, () => {
        console.log("[Molotov Panel] Playback started");
        this._showPlayOverlay = false;
        this._playerLoading = false;
        this._paused = false;
        this.requestUpdate();
      });

      player.on(window.dashjs.MediaPlayer.events.PLAYBACK_PAUSED, () => {
        this._paused = true;
        this._tellPlace();
        this.requestUpdate();
      });

      player.on(window.dashjs.MediaPlayer.events.PLAYBACK_SEEKED, () => this._tellPlace());

      player.on(window.dashjs.MediaPlayer.events.PLAYBACK_PLAYING, () => {
        this._paused = false;
        // It was that of the next episode, and this one is watched again
        if (!recovery.failing) this._playerError = null;
        this.requestUpdate();
      });

      player.on(window.dashjs.MediaPlayer.events.PLAYBACK_ENDED, (end) => {
        // Of one of its periods, which another follows, or of what is gone
        if (end?.isLast === false || this._recovery !== recovery) return;
        console.log("[Molotov Panel] Playback ended");
        // Nothing is wrong with a picture that now stands still
        recovery.watch(player, video);
        // Told twice at times, and something else may be looked for already
        if (!this._nextRecovery && !this._upNext.refused) this._playNext(recovery.list, this._localNext, "local");
      });

      // Set initial volume
      video.volume = this._volume;
      video.muted = this._muted;

      // Check for autoplay block (store the id so it can be cancelled if the
      // player is reinitialised or torn down before it fires).
      this._autoplayCheckTimeout = setTimeout(() => {
        this._autoplayCheckTimeout = null;
        if (video.paused && this._playerLoading && !isPaused && !recovery.failing) {
          console.log("[Molotov Panel] Autoplay blocked");
          this._showPlayOverlay = true;
          this.requestUpdate();
        }
      }, 1500);
    } catch (err) {
      console.error("[Molotov Panel] Failed to init player:", err);
      this._playerError = err.message;
    }
  }

  // What the ad break search knows of the player (see makeAdSkip in ad-skip.js):
  // the video element's times, which dash.js turns into times of day.
  _adSkipEnv(video, player) {
    const utc = () => {
      try {
        const time = player.timeAsUTC();
        return typeof time === "number" && isFinite(time) ? time : null;
      } catch (e) {
        return null;
      }
    };
    return {
      isLive: () => {
        try {
          return player.isDynamic();
        } catch (e) {
          return false;
        }
      },
      joining: () => this._playerLoading,
      state: () => (video.paused ? "paused" : video.readyState >= 2 ? "playing" : "other"),
      currentTime: () => video.currentTime,
      liveRange: () =>
        video.seekable && video.seekable.length
          ? { start: video.seekable.start(0), end: video.seekable.end(video.seekable.length - 1) }
          : null,
      absoluteTime: (media) => {
        const now = utc();
        return now === null ? null : now + (media - video.currentTime);
      },
      mediaTime: (absolute) => {
        const now = utc();
        return now === null ? null : video.currentTime + (absolute - now);
      },
      show: (on) => {
        if (this._adOffer !== on) {
          this._adOffer = on;
          this.requestUpdate();
        }
        return on;
      },
      seek: (media) => {
        video.currentTime = media;
      },
    };
  }

  // Where this page is in what it plays, for Home Assistant to save and to tell
  // Molotov: to be called before another choice or a stop reaches it.
  _tellPlace() {
    const player = this._player;
    if (!this._placeInterval || player.isDynamic()) return;
    const [position, duration] = [player.time(), player.duration()];
    if (!Number.isFinite(position) || !Number.isFinite(duration)) return;
    // Paused or ended since: the film may have gone on elsewhere
    if (position === this._toldPlace) return;
    this.hass.connection
      .sendMessagePromise({
        type: "molotov_tv/place",
        session_id: this._sessionId,
        stream: player.getSource(),
        position: Math.max(0, position),
        duration,
      })
      .then(() => {
        if (this._player === player) this._toldPlace = position;
      })
      .catch((err) => console.warn("[Molotov Panel] Place not saved:", err));
  }

  _stopTellingPlace() {
    clearInterval(this._placeInterval);
    this._placeInterval = null;
  }

  _startProgressUpdate() {
    if (this._updateInterval) {
      clearInterval(this._updateInterval);
    }

    this._updateInterval = setInterval(() => {
      this._updateProgress();
    }, 1000);
  }

  _readLocalBar() {
    const player = this._player;
    if (!player.isDynamic()) {
      return { ...EMPTY_BAR, end: player.duration(), at: player.time() };
    }
    return liveBar(player.timeAsUTC(), this._localPrograms, behindLive(player) > PAST_S);
  }

  _updateProgress() {
    const video = this.shadowRoot?.querySelector("video");
    if (!video || !this._player) return;

    this._localBar = this._readLocalBar();
    this._localTitle = this._localBar.title || this._localTitle;
    this._paused = video.paused;
    if (this._adSkip) this._adSkip.tick();
    // Not over another choice, which is waited for, nor before this one is there
    const { at, end } = this._localBar;
    const isWaiting = this._nextRecovery || this._playerLoading;
    if (!isWaiting && this._upNext.tick(this._localNext, at, end, this._paused)) this._playLocalNext();

    this.requestUpdate();
  }

  _playLocalNext() {
    this._playNext(this._recovery?.list, this._localNext, "local");
  }

  // The next episode over the credits of this one, and [when] it starts.
  _renderUpNext(next, when, play, refuse, refusal) {
    return html`
      <div class="up-next">
        <div class="up-next-label">Épisode suivant</div>
        <div class="up-next-title">${next.title}</div>
        ${when ? html`<div class="up-next-label">${when}</div>` : ""}
        <div class="up-next-buttons">
          <button @click=${play}>Lire maintenant</button>
          ${refuse ? html`<button class="secondary" @click=${refuse}>${refusal}</button>` : ""}
        </div>
      </div>
    `;
  }

  _renderLocalNext() {
    const { next, left } = this._upNext;
    if (left === null || this._nextRecovery || this._playerError) return "";
    const refuse = () => {
      this._upNext.refuse();
      this.requestUpdate();
    };
    return this._renderUpNext(next, `Commence dans ${left} s`, () => this._playLocalNext(), refuse, "Regarder le générique");
  }

  // On a TV the credits are not cut short: who watches it may not have this page
  // before them. Only the page that cast an episode has the next one follow.
  _renderCastNext() {
    const host = this._castTarget;
    const next = this._activeCasts[host]?.next;
    if (!next || this._castTime < next.at || this._castLoading) return "";
    if (this._castRefused.get(host) === next.after) return "";
    const list = this._castLists.get(next.after);
    const play = () => this._playNext(list, next, `cast:${encodeURIComponent(host)}`);
    if (!this._castLists.has(next.after)) return this._renderUpNext(next, "", play);
    const refuse = () => {
      this._castRefused.set(host, next.after);
      this.requestUpdate();
    };
    return this._renderUpNext(next, "Commence à la fin du générique", play, refuse, "Ne pas enchaîner");
  }

  _startCastProgressUpdate() {
    this._stopCastProgressUpdate();
    this._castProgressInterval = setInterval(() => {
      this._updateCastProgress();
    }, 1000);
  }

  _stopCastProgressUpdate() {
    if (this._castProgressInterval) {
      clearInterval(this._castProgressInterval);
      this._castProgressInterval = null;
    }
  }

  _updateCastProgress() {
    if (!this._castPlaying) {
      this._stopCastProgressUpdate();
      return;
    }
    // Interpolate position from last known position + elapsed time
    if (this._castBasePosition != null && this._castPositionUpdatedAt && !this._castPaused) {
      const now = Date.now() / 1000;
      const elapsed = Math.max(0, now - this._castPositionUpdatedAt);
      this._castTime = this._castBasePosition + elapsed;
    } else {
      this._castTime = this._castBasePosition || 0;
    }
    // Taken back before the credits, it is offered again: not when the TV only
    // corrects by a little the place counted here
    const next = this._activeCasts[this._castTarget]?.next;
    if (next && this._castPositionUpdatedAt && this._castTime < next.at - CORRECTED_S) {
      this._castRefused.delete(this._castTarget);
    }
    this.requestUpdate();
  }

  _updateTracks() {
    if (!this._player) return;

    // Get audio tracks
    const audioTracks = this._player.getTracksFor("audio") || [];
    this._audioTracks = audioTracks.map((track, index) => ({
      index,
      lang: track.lang,
      label: getLangName(track.lang) + trackNote(track),
    }));

    // Find current audio track by its unique dash.js index, not language, so
    // duplicate-language tracks (e.g. stereo + audio description) resolve to
    // the track actually playing.
    const currentAudio = this._player.getCurrentTrackFor("audio");
    if (currentAudio) {
      this._selectedAudioIndex = audioTracks.findIndex(
        (t) => t.index === currentAudio.index
      );
    }

    // Get text tracks
    const textTracks = this._player.getTracksFor("text") || [];
    this._textTracks = textTracks.map((track, index) => ({
      index,
      lang: track.lang,
      label: getLangName(track.lang) + trackNote(track),
    }));

    // Check if text is enabled
    const textEnabled = this._player.isTextEnabled();
    if (!textEnabled) {
      this._selectedTextIndex = -1;
    } else {
      const currentText = this._player.getCurrentTrackFor("text");
      if (currentText) {
        this._selectedTextIndex = textTracks.findIndex(
          (t) => t.index === currentText.index
        );
      }
    }

    console.log("[Molotov Panel] Audio tracks:", this._audioTracks);
    console.log("[Molotov Panel] Text tracks:", this._textTracks);

    this.requestUpdate();
  }

  // Has each period of the stream begin with what was chosen last, by language
  // then role as far as it has them.
  _askForTracks(player) {
    const text = chosenTrack("text");
    player.setInitialMediaSettingsFor("audio", chosenTrack("audio") || { lang: "fr" });
    if (text && !text.off) player.setInitialMediaSettingsFor("text", text);
    player.updateSettings({ streaming: { text: { defaultEnabled: !text?.off } } });
  }

  // French, unless the language chosen last plays.
  _enforceAudioLanguage(player) {
    const audioTracks = player.getTracksFor("audio");
    if (!audioTracks || audioTracks.length === 0) return;

    const currentTrack = player.getCurrentTrackFor("audio");
    const currentLang = currentTrack?.lang || "";

    if (currentLang === chosenTrack("audio")?.lang) return;

    if (currentLang !== "fr" && currentLang !== "fra" && currentLang !== "fre") {
      let newTrack = audioTracks.find(
        (t) => t.lang === "fr" || t.lang === "fra" || t.lang === "fre"
      );

      if (!newTrack && (currentLang === "en" || currentLang === "eng" || currentLang === "qaa")) {
        newTrack = audioTracks.find(
          (t) => t.lang !== "en" && t.lang !== "eng" && t.lang !== "qaa"
        );
      }

      if (newTrack) {
        console.log("[Molotov Panel] Switching audio to:", newTrack.lang);
        player.setCurrentTrack(newTrack);
      }
    }
  }

  _loadDashJs() {
    return new Promise((resolve, reject) => {
      if (window.dashjs) {
        resolve();
        return;
      }

      const script = document.createElement("script");
      script.src = "https://cdn.dashjs.org/v4.7.4/dash.all.min.js";
      script.crossOrigin = "anonymous";
      script.onload = () => {
        console.log("[Molotov Panel] dash.js loaded");
        resolve();
      };
      script.onerror = () => {
        reject(new Error("Failed to load dash.js"));
      };
      document.head.appendChild(script);
    });
  }

  _cleanupPlayer() {
    this._stopTellingPlace();
    this._recovery?.drop();
    this._recovery = this._nextRecovery = null;
    if (this._updateInterval) {
      clearInterval(this._updateInterval);
      this._updateInterval = null;
    }

    if (this._autoplayCheckTimeout) {
      clearTimeout(this._autoplayCheckTimeout);
      this._autoplayCheckTimeout = null;
    }

    if (this._player) {
      try {
        this._player.reset();
      } catch (e) {
        // Ignore cleanup errors
      }
      this._player = null;
    }
    this._adSkip = null;
    this._adOffer = false;
    this._localBar = EMPTY_BAR;
    this._localNext = null;
    this._upNext = new UpNext();

    this._audioTracks = [];
    this._textTracks = [];
    this._selectedAudioIndex = -1;
    this._selectedTextIndex = -1;
    this._playerLoading = false;
  }

  _stopPlayback() {
    const entityId = this._getEntityId();

    if (entityId && this.hass) {
      this._tellPlace();
      // Always send session-scoped stop for local stream
      this.hass.callService("media_player", "play_media", {
        entity_id: entityId,
        media_content_id: `stop_local:${this._sessionId}`,
        media_content_type: "video",
      });
    }

    this._resetLocalPlaybackState();
  }

  _resetLocalPlaybackState() {
    // Home Assistant may still show it for a while, or what was looked for
    this._stopped.push(this._recovery, this._asked);
    this._cleanupPlayer();
    this._playing = false;
    this._streamData = null;
    this._currentStreamUrl = null;
    this._localPlaybackInitiated = false;
    this._localMinimized = false;
    // Home Assistant frees the stream even if the stop does not reach it
    this._endPageWatch();
  }

  _goBackFromPlayer() {
    this._localMinimized = true;
    // Pause the 1s progress updates while minimised so the channel list is
    // not re-rendered every second; resumed on expand.
    if (this._updateInterval) {
      clearInterval(this._updateInterval);
      this._updateInterval = null;
    }
  }

  _goBackFromCast() {
    this._castMinimized = true;
  }

  _showLocalPlayer() {
    this._localMinimized = false;
    // Stopped while it was minimised. One that begins starts it itself.
    if (this._player && !this._updateInterval) this._startProgressUpdate();
  }

  _expandCurrentPlayback() {
    if (this._playing && this._streamData) {
      this._showLocalPlayer();
    } else if (this._castPlaying) {
      this._castMinimized = false;
    }
  }

  _togglePlayPause() {
    const video = this.shadowRoot.querySelector("video");
    if (!video) return;

    if (video.paused) {
      video.play();
    } else {
      video.pause();
    }
  }

  // The player counts from the start of a live stream's window, four hours back.
  // Never to the very end of a film: it gets stuck there, and nothing follows.
  _localSeek(delta) {
    const player = this._player;
    if (!player) return;
    const last = (player.duration() || Infinity) - 1;
    player.seek(Math.max(0, Math.min(last, player.time() + delta)));
  }

  // To a place on the bar.
  _localSeekTo(place) {
    if (this._player) this._localSeek(place - this._readLocalBar().at);
  }

  _localSeekBeginning() {
    // Not when the programme on air is not known: it would be the window's start
    if (this._localBar.start || !this._localBar.live) this._localSeekTo(this._localBar.start);
  }
  _localSeekLive() {
    this._player?.seekToOriginalLive();
    // Not left standing there after a pause, as on a Chromecast
    this._player?.play();
  }
  _localSkipBack30() { this._localSeek(-30); }
  _localSkipBack10() { this._localSeek(-10); }
  _localSkipForward30() { this._localSeek(30); }
  // To the end of the ad break the search offers to skip.
  _localSkipAd() {
    if (this._adSkip) this._adSkip.skip();
  }

  _handleVolumeChange(e) {
    const volume = parseFloat(e.target.value);
    this._volume = volume;

    const video = this.shadowRoot.querySelector("video");
    if (video) {
      video.volume = volume;
      video.muted = volume === 0;
      this._muted = volume === 0;
    }
  }

  _toggleMute() {
    const video = this.shadowRoot.querySelector("video");
    if (!video) return;

    this._muted = !this._muted;
    video.muted = this._muted;
    this.requestUpdate();
  }

  _selectAudioTrack(index) {
    if (!this._player || index < 0 || index >= this._audioTracks.length) return;

    const tracks = this._player.getTracksFor("audio");
    if (tracks && tracks[index]) {
      this._player.setCurrentTrack(tracks[index]);
      this._selectedAudioIndex = index;
      rememberTrack("audio", tracks[index]);
      this._askForTracks(this._player);
    }

    this._openMenu = null;
  }

  _selectTextTrack(index) {
    if (!this._player) return;

    // -1 for no subtitles
    this._player.setTextTrack(index);
    this._selectedTextIndex = index;
    rememberTrack("text", this._player.getTracksFor("text")[index]);
    this._askForTracks(this._player);

    this._openMenu = null;
  }

  // A button that opens the tracks to choose from: [items] are { label, selected,
  // choose }, and [unnamed] is shown when none of them is selected.
  _renderTrackMenu(menu, icon, unnamed, items) {
    const current = items.find((item) => item.selected);
    const toggle = (e) => {
      e.stopPropagation();
      this._openMenu = this._openMenu === menu ? null : menu;
    };
    return html`
      <div class="track-menu-container">
        <button class="icon-btn" @click=${toggle}>
          <ha-icon icon=${icon}></ha-icon>
          <span style="font-size: 11px; margin-left: 2px;">${current ? current.label : unnamed}</span>
        </button>
        ${this._openMenu === menu
          ? html`
              <div class="track-menu">
                ${items.map(
                  (item) => html`
                    <div class="track-menu-item ${item.selected ? "selected" : ""}" @click=${item.choose}>
                      ${item.label}
                    </div>
                  `
                )}
              </div>
            `
          : ""}
      </div>
    `;
  }

  // The tracks of the focused cast, as Home Assistant names them.
  _renderCastTracks() {
    const { tracks = [] } = this._activeCasts[this._castTarget] || {};
    const items = (type) =>
      tracks
        .filter((track) => track.type === type)
        .map(({ name, active }) => ({
          // Without what the icon of the button says already
          label: name.replace(/^[^:]* : /, ""),
          selected: active,
          choose: () => this._selectCastTrack(name),
        }));
    const [audio, text] = [items("AUDIO"), items("TEXT")];
    return html`
      ${audio.length > 1 ? this._renderTrackMenu("cast-audio", "mdi:volume-source", "Audio", audio) : ""}
      ${text.length > 0 ? this._renderTrackMenu("cast-text", "mdi:subtitles", "Sous-titres", text) : ""}
    `;
  }

  async _selectCastTrack(name) {
    this._openMenu = null;
    const entityId = this._getEntityId();
    if (!entityId) return;

    try {
      await this.hass.callService("media_player", "select_sound_mode", {
        entity_id: entityId,
        sound_mode: name,
      });
    } catch (err) {
      console.error("[Molotov Panel] Track selection failed:", err);
    }
  }

  _toggleFullscreen() {
    const videoWrapper = this.shadowRoot.querySelector(".video-wrapper");
    if (!videoWrapper) return;

    if (document.fullscreenElement) {
      document.exitFullscreen();
    } else {
      videoWrapper.requestFullscreen().catch((err) => {
        console.error("[Molotov Panel] Fullscreen error:", err);
      });
    }
  }

  _onFullscreenChange() {
    this._isFullscreen = !!document.fullscreenElement;
    this.requestUpdate();
  }

  _handlePlayOverlayClick() {
    const video = this.shadowRoot.querySelector("video");
    if (video) {
      video.muted = false;
      video.play().catch((e) => console.error("[Molotov Panel] Manual play error:", e));
      this._showPlayOverlay = false;
      this.requestUpdate();
    }
  }

  _formatTime(seconds) {
    if (!seconds || !isFinite(seconds)) return "00:00";
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = Math.floor(seconds % 60);

    if (h > 0) {
      return `${h}:${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
    }
    return `${m}:${s.toString().padStart(2, "0")}`;
  }

  _formatClockTime(timestamp) {
    if (!timestamp) return "";
    const date = new Date(timestamp);
    return date.toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" });
  }

  _castBar() {
    if (!this._castIsLive) {
      return { ...EMPTY_BAR, end: this._castDuration, at: this._castTime };
    }
    // Until the TV says what time of the day its media starts at, there is no bar
    const { clock, programs } = this._activeCasts[this._castTarget] || {};
    if (!clock) return { ...EMPTY_BAR, live: true };
    const at = clock + this._castTime;
    return liveBar(at, programs, Date.now() / 1000 - at > PAST_S);
  }

  _renderProgress({ live, start, end, at, past }, seekTo, seekLive) {
    const label = (time) =>
      live ? this._formatClockTime(time * 1000) : this._formatTime(time);
    const length = end - start;
    const percent = length > 0 ? Math.min(100, Math.max(0, ((at - start) / length) * 100)) : 0;
    const onClick = (e) => {
      const rect = e.currentTarget.getBoundingClientRect();
      if (length > 0) seekTo(start + ((e.clientX - rect.left) / rect.width) * length);
    };

    return html`
      <span>${label(at)}</span>
      <div class="progress-bar" @click=${onClick}>
        <div class="progress-filled" style="width: ${percent}%"></div>
      </div>
      <span>${label(end)}</span>
      ${past
        ? html`<button class="icon-btn live-btn" @click=${seekLive}>
            <ha-icon icon="mdi:broadcast"></ha-icon>
            <span>Revenir au direct</span>
          </button>`
        : live
        ? html`<span class="live-badge">LIVE</span>`
        : ""}
    `;
  }

  // Whether a player hides the lists.
  _isPlayerShown() {
    return (
      Boolean(this._playing && this._streamData && !this._localMinimized) ||
      (this._castPlaying && !this._castMinimized)
    );
  }

  render() {
    const localActive = this._playing && this._streamData;
    const showFullCast = this._castPlaying && !this._castMinimized;

    return html`
      ${localActive ? html`
        <div style="${this._localMinimized
          ? 'position:fixed;left:-9999px;width:1px;height:1px;overflow:hidden;'
          : 'height:100%;'}">
          ${this._renderPlayer()}
        </div>
      ` : ''}
      ${showFullCast ? this._renderCastPlayer() : ''}
      ${this._isPlayerShown() ? '' : this._renderChannelList()}
    `;
  }

  _renderChannelList() {
    return html`
      <div class="container">
        <div class="header">
          <h1>Molotov TV</h1>
          <div class="header-actions">
            ${this._getMolotovEntities().length > 1 ? html`
              <select class="cast-select" @change=${this._handleEntityChange} .value=${this._getEntityId()}>
                ${this._getMolotovEntities().map(
                  (id) => html`
                    <option value=${id}>
                      ${this.hass.states[id]?.attributes?.friendly_name || id}
                    </option>
                  `
                )}
              </select>
            ` : ""}
            <button @click=${this._handleRefresh}>
              <ha-icon icon="mdi:refresh"></ha-icon>
              Actualiser
            </button>
            <select class="cast-select" @change=${this._handleTargetChange} .value=${this._selectedTarget}>
              ${this._isMobile ? '' : html`<option value="local">Cet appareil</option>`}
              ${this._castTargets.map(
                (target) => html`
                  <option value=${target.mediaContentId}>${target.title}</option>
                `
              )}
            </select>
          </div>
        </div>

        ${this._castLoading ? html`
          <div class="cast-loading-banner">
            <div class="loading-spinner"></div>
            Lancement sur Chromecast...
          </div>
        ` : ''}

        <div class="tabs">
          <button class="tab ${this._activeTab === "live" ? "active" : ""}" @click=${() => this._switchTab("live")}>
            <ha-icon icon="mdi:television-play"></ha-icon>
            Direct
          </button>
          <button class="tab ${this._activeTab === "tonight" ? "active" : ""}" @click=${() => this._switchTab("tonight")}>
            <ha-icon icon="mdi:weather-night"></ha-icon>
            Ce soir
          </button>
          <button class="tab ${this._activeTab === "recordings" ? "active" : ""}" @click=${() => this._switchTab("recordings")}>
            <ha-icon icon="mdi:bookmark"></ha-icon>
            Enregistrements
          </button>
          <button class="tab" @click=${this._expandCurrentPlayback}>
            <ha-icon icon="mdi:play-circle"></ha-icon>
            En cours
          </button>
        </div>

        <div class="search-bar">
          <input
            type="text"
            class="search-input"
            placeholder="Rechercher un programme..."
            .value=${this._searchQuery}
            @input=${this._handleSearchInput}
            @keydown=${this._handleSearchKeydown}
          />
          <button class="search-btn" @click=${this._performSearch}>
            <ha-icon icon="mdi:magnify"></ha-icon>
          </button>
        </div>

        ${this._showingSearch
          ? this._renderSearchResults()
          : this._activeTab === "live"
          ? this._renderChannels()
          : this._activeTab === "tonight"
          ? this._renderTonight()
          : this._renderRecordings()}
      ${this._castPlaying ? this._renderMiniCastBar() : ""}
      </div>
    `;
  }

  _handleRefresh() {
    if (this._activeTab === "live") {
      this._loadChannels();
    } else if (this._activeTab === "tonight") {
      this._loadTonight();
    } else {
      this._loadRecordings();
    }
  }

  _renderChannels() {
    return html`
      <div class="content">
        ${this._loading
          ? html`<div class="loading">Chargement des chaines...</div>`
          : this._error
          ? html`
              <div class="error">
                <span>${this._error}</span>
                <button @click=${this._loadChannels}>Reessayer</button>
              </div>
            `
          : html`
              ${this._renderContinue()}
              <div class="channel-list">
                ${this._channels.map((channel) => this._renderChannelItem(channel))}
              </div>
            `}
      </div>
    `;
  }

  // How far along something is (%): what was watched, or on air by the clock.
  _renderWatched(percent) {
    if (!(percent > 0)) return "";
    return html`<div class="progress-line"><div style="width: ${Math.min(percent, 100)}%"></div></div>`;
  }

  _renderContinue() {
    if (this._continue.length === 0) return "";
    return html`
      <h2 class="continue-title">Continuer à regarder</h2>
      <div class="continue-row">
        ${this._continue.map(
          (item) => html`
            <div
              class="continue-card"
              role="button"
              tabindex="0"
              title=${item.title}
              @click=${() => this._playReplay(item)}
              @keydown=${(e) => this._activateOnKey(e, () => this._playReplay(item))}
            >
              ${item.thumbnail
                ? html`<img src=${item.thumbnail} alt="" loading="lazy" @load=${(e) => (e.target.style.visibility = "")} @error=${(e) => (e.target.style.visibility = "hidden")} />`
                : ""}
              ${this._renderWatched(item.progress)}
              <span>${item.title}</span>
            </div>
          `
        )}
      </div>
    `;
  }

  _renderRecordings() {
    return html`
      <div class="content">
        ${this._loadingRecordings
          ? html`<div class="loading">Chargement des enregistrements...</div>`
          : this._recordings.length > 0
          ? html`
              <div class="channel-list">
                ${this._recordings.map((recording) => this._renderRecordingItem(recording))}
              </div>
            `
          : html`<div class="error">Aucun enregistrement trouve</div>`}
      </div>
    `;
  }

  _renderTonight() {
    return html`
      <div class="content">
        ${this._loadingTonight
          ? html`<div class="loading">Chargement du programme de ce soir...</div>`
          : this._tonightChannels.length > 0
          ? html`
              <div class="tonight-list">
                ${this._tonightChannels.map((channel) => this._renderTonightChannel(channel))}
              </div>
            `
          : html`<div class="error">Aucun programme disponible pour ce soir</div>`}
      </div>
    `;
  }

  _renderTonightChannel(channel) {
    return html`
      <div class="tonight-channel">
        <div class="tonight-channel-header">
          <img
            class="tonight-channel-logo"
            src=${channel.thumbnail || ""}
            alt=${channel.name}
            loading="lazy"
            @load=${(e) => (e.target.style.display = "")} @error=${(e) => (e.target.style.display = "none")}
          />
          <div class="tonight-channel-name">${channel.name}</div>
        </div>
        <div class="tonight-programs">
          ${channel.programs.map((program) => this._renderTonightProgram(program, channel))}
        </div>
      </div>
    `;
  }

  _renderTonightProgram(program, channel) {
    const startTime = this._formatClockTime(program.start);
    const endTime = this._formatClockTime(program.end);
    const now = Date.now();
    const isLive = program.start <= now && program.end > now;
    const isPast = program.end <= now;
    const programId = this._tonightToProgramId(program.mediaContentId);

    return html`
      <div
        class="tonight-program ${isLive ? "live" : ""} ${isPast ? "past" : ""}"
        role="button"
        tabindex="0"
        @click=${() => this._playTonightProgram(program, channel)}
        @keydown=${(e) => this._activateOnKey(e, () => this._playTonightProgram(program, channel))}
      >
        ${program.thumbnail
          ? html`<img class="tonight-program-thumb" src=${program.thumbnail} loading="lazy" @load=${(e) => (e.target.style.display = "")} @error=${(e) => (e.target.style.display = "none")} />`
          : ""}
        <div class="tonight-program-info">
          <div class="tonight-program-time">
            ${startTime} - ${endTime}
            ${isLive ? html`<span class="live-indicator">EN DIRECT</span>` : ""}
          </div>
          <div class="tonight-program-title">${program.title}</div>
          ${program.description
            ? html`<div class="tonight-program-description">${program.description}</div>`
            : ""}
        </div>
        ${isPast
          ? ""
          : this._renderRecordButton(programId)}
      </div>
      ${this._renderRecordChoices(programId)}
    `;
  }

  _activateOnKey(e, action) {
    // Activate a non-button clickable element with the keyboard.
    if (e.key === "Enter" || e.key === " " || e.key === "Spacebar") {
      e.preventDefault();
      action();
    }
  }

  _tonightToProgramId(tonightId) {
    // tonight_program:channel_id:name:thumb:start_ts:end_ts:description
    //   -> program:channel_id:start_ts:end_ts (timestamps already in seconds).
    // The backend only understands the program: form for these.
    const parts = tonightId.split(":");
    if (parts[0] !== "tonight_program" || parts.length < 6) {
      return tonightId;
    }
    return `program:${parts[1]}:${parts[4]}:${parts[5]}`;
  }

  _playTonightProgram(program, channel) {
    const mediaContentId = this._tonightToProgramId(program.mediaContentId);
    return this._choose(mediaContentId, {
      id: channel.id,
      name: channel.name,
      thumbnail: channel.thumbnail,
      mediaContentId,
      currentProgram: { title: program.title },
    });
  }

  _renderRecordingItem(recording) {
    const recordingId = recording.mediaContentId;
    const isExpanded = this._expandedRecordings[recordingId];
    const episodes = this._recordingEpisodes[recordingId] || [];
    const isLoadingEpisodes = this._loadingRecordingEpisodes[recordingId];
    const hasFetched = this._recordingEpisodes[recordingId] !== undefined;
    const isSingleEpisode = !recording.isFolder || (hasFetched && episodes.length <= 1);

    return html`
      <div class="search-result-row">
        <div
          class="search-result-main"
          role="button"
          tabindex="0"
          @click=${(e) => this._toggleRecordingExpand(e, recording)}
          @keydown=${(e) => this._activateOnKey(e, () => this._toggleRecordingExpand(e, recording))}
        >
          ${isSingleEpisode
            ? html`<ha-icon class="expand-icon" icon="mdi:play-circle-outline"></ha-icon>`
            : html`<ha-icon
                class="expand-icon ${isExpanded ? "expanded" : ""}"
                icon="mdi:chevron-right"
              ></ha-icon>`}
          ${recording.thumbnail
            ? html`<img
                class="recording-thumb"
                src=${recording.thumbnail}
                loading="lazy"
                @load=${(e) => (e.target.style.display = "")} @error=${(e) => (e.target.style.display = "none")}
              />`
            : html`<div class="recording-thumb"></div>`}
          <div class="recording-info">
            <div class="recording-title">${recording.title}</div>
            ${recording.description
              ? html`<div class="recording-subtitle">${recording.description}</div>`
              : ""}
            ${this._renderWatched(recording.progress)}
          </div>
        </div>
        ${isExpanded
          ? this._renderEpisodes(episodes, isLoadingEpisodes, (episode) =>
              this._playRecordingEpisode(episode, recording.title)
            )
          : ""}
      </div>
    `;
  }

  // The episodes of an open series or folder; [play] gets the one chosen
  _renderEpisodes(episodes, isLoading, play) {
    return html`
      <div class="episodes-list">
        ${isLoading
          ? html`<div class="episodes-loading">Chargement des episodes...</div>`
          : episodes.length > 0
          ? episodes.map((episode, i) => [
              episode.isToCome && !episodes[i - 1]?.isToCome
                ? html`<div class="episodes-heading">À venir</div>`
                : "",
              this._renderEpisode(episode, play),
            ])
          : html`<div class="episodes-empty">Aucun episode disponible</div>`}
      </div>
    `;
  }

  _renderEpisode(episode, play) {
    const about = html`
      ${episode.thumbnail
        ? html`<img class="episode-thumb" src=${episode.thumbnail} loading="lazy" @load=${(e) => (e.target.style.display = "")} @error=${(e) => (e.target.style.display = "none")} />`
        : ""}
      <div class="episode-info">
        <div class="episode-title">${episode.title}</div>
        ${episode.description
          ? html`<div class="episode-desc">${episode.description}</div>`
          : ""}
        ${this._renderWatched(episode.progress)}
      </div>
    `;
    if (episode.isToCome) {
      return html`
        <div class="episode-item to-come">${about} ${this._renderRecordButton(episode.mediaContentId)}</div>
        ${this._renderRecordChoices(episode.mediaContentId)}
      `;
    }
    return html`
      <div
        class="episode-item"
        role="button"
        tabindex="0"
        @click=${() => play(episode)}
        @keydown=${(e) => this._activateOnKey(e, () => play(episode))}
      >
        ${episode.isResume ? html`<ha-icon icon="mdi:play"></ha-icon>` : ""} ${about}
      </div>
    `;
  }

  _renderSearchResults() {
    return html`
      <div class="search-results-header">
        <span class="search-results-title">
          ${this._searching
            ? "Recherche en cours..."
            : `${this._searchResults.length} resultat(s) pour "${this._searchQuery}"`}
        </span>
        <button class="secondary" @click=${this._clearSearch}>
          <ha-icon icon="mdi:close"></ha-icon>
          Fermer
        </button>
      </div>
      <div class="content">
        ${this._searching
          ? html`<div class="loading">Recherche...</div>`
          : this._searchResults.length > 0
          ? html`
              <div class="channel-list">
                ${this._searchResults.map((result) => this._renderSearchResultItem(result))}
              </div>
            `
          : html`<div class="error">Aucun resultat trouve</div>`}
      </div>
    `;
  }

  _renderSearchResultItem(result) {
    const resultId = result.mediaContentId;
    const isExpanded = this._expandedResults[resultId];
    const episodes = this._resultEpisodes[resultId] || [];
    const isLoadingEpisodes = this._loadingEpisodes[resultId];
    const activate = (e) =>
      result.isSeries ? this._toggleResultExpand(e, result) : this._playResult(result);
    const about = html`
      ${result.thumbnail
        ? html`<img class="search-result-thumb" src=${result.thumbnail} loading="lazy" @load=${(e) => (e.target.style.display = "")} @error=${(e) => (e.target.style.display = "none")} />`
        : ""}
      <div class="search-result-info">
        <div class="search-result-title">${result.title}</div>
        ${result.description
          ? html`<div class="search-result-subtitle">${result.description}</div>`
          : ""}
        ${this._renderWatched(result.progress)}
      </div>
    `;
    if (result.isDead) {
      return html`<div class="search-result-row"><div class="search-result-main dead">${about}</div></div>`;
    }

    return html`
      <div class="search-result-row">
        <div
          class="search-result-main"
          role="button"
          tabindex="0"
          @click=${activate}
          @keydown=${(e) => this._activateOnKey(e, () => activate(e))}
        >
          <ha-icon
            class="expand-icon ${isExpanded ? "expanded" : ""}"
            icon=${result.isSeries ? "mdi:chevron-right" : "mdi:play-circle-outline"}
          ></ha-icon>
          ${about}
        </div>
        ${isExpanded
          ? this._renderEpisodes(episodes, isLoadingEpisodes, (episode) =>
              this._playEpisode(episode, result.title)
            )
          : ""}
      </div>
    `;
  }

  _renderChannelItem(channel) {
    const current = channel.currentProgram;
    const startTime = current?.start ? this._formatClockTime(current.start) : "";
    const endTime = current?.end ? this._formatClockTime(current.end) : "";
    const timeRange = startTime && endTime ? `${startTime} - ${endTime}` : "";
    const isExpanded = this._expandedChannels[channel.id];
    const programs = this._channelPrograms[channel.id] || [];
    const isLoadingPrograms = this._loadingPrograms[channel.id];

    return html`
      <div class="channel-row">
        <div class="channel-main">
          <img
            class="channel-logo"
            src=${channel.thumbnail || ""}
            alt=${channel.name}
            loading="lazy"
            @load=${(e) => (e.target.style.display = "")} @error=${(e) => (e.target.style.display = "none")}
            @click=${() => this._playChannel(channel)}
          />
          <div
            class="channel-info"
            role="button"
            tabindex="0"
            @click=${() => this._playChannel(channel)}
            @keydown=${(e) => this._activateOnKey(e, () => this._playChannel(channel))}
          >
            <div class="channel-name">${channel.name}</div>
            <div class="program-info">
              <div class="program-now">
                ${current?.title || "Direct"}
                ${timeRange ? html`<span class="program-time">(${timeRange})</span>` : ""}
              </div>
              ${current?.description
                ? html`<div class="program-next">${current.description}</div>`
                : ""}
              ${timeRange ? this._renderWatched(((Date.now() - current.start) * 100) / (current.end - current.start)) : ""}
            </div>
          </div>
          <div class="channel-actions">
            ${current?.end > Date.now()
              ? this._renderRecordButton(channel.mediaContentId)
              : ""}
            <button
              class="replay-btn ${isExpanded ? "expanded" : ""}"
              @click=${(e) => this._toggleChannelExpand(e, channel)}
            >
              <ha-icon icon="mdi:history"></ha-icon>
              Replay
            </button>
          </div>
        </div>
        ${this._renderRecordChoices(channel.mediaContentId)}
        ${isExpanded
          ? html`
              <div class="replay-list">
                ${isLoadingPrograms
                  ? html`<div class="replay-loading">Chargement...</div>`
                  : programs.length > 0
                  ? programs.map((replay) => this._renderReplayItem(replay))
                  : html`<div class="replay-empty">Aucun replay disponible</div>`}
              </div>
            `
          : ""}
      </div>
    `;
  }

  _renderReplayItem(replay) {
    const id = replay.mediaContentId;
    const isExpanded = this._expandedResults[id];
    const activate = (e) =>
      replay.isSeries ? this._toggleResultExpand(e, replay) : this._playReplay(replay);
    const about = html`
      ${replay.thumbnail
        ? html`<img class="replay-thumb" src=${replay.thumbnail} loading="lazy" @load=${(e) => (e.target.style.display = "")} @error=${(e) => (e.target.style.display = "none")} />`
        : ""}
      <div class="replay-item-info">
        <span class="replay-item-title">${replay.title}</span>
        ${replay.description
          ? html`<span class="replay-item-desc">${replay.description}</span>`
          : ""}
        ${this._renderWatched(replay.progress)}
      </div>
    `;
    if (replay.isDead) return html`<div class="replay-item dead">${about}</div>`;

    return html`
      <div
        class="replay-item"
        role="button"
        tabindex="0"
        @click=${activate}
        @keydown=${(e) => this._activateOnKey(e, () => activate(e))}
      >
        ${replay.isSeries
          ? html`<ha-icon
              class="expand-icon ${isExpanded ? "expanded" : ""}"
              icon="mdi:chevron-right"
            ></ha-icon>`
          : ""}
        ${about}
      </div>
      ${isExpanded
        ? this._renderEpisodes(this._resultEpisodes[id] || [], this._loadingEpisodes[id], (episode) =>
            this._playEpisode(episode, replay.title)
          )
        : ""}
    `;
  }

  _renderMiniCastBar() {
    return html`
      <div class="mini-cast-bar">
        <div class="mini-cast-info">
          <ha-icon icon="mdi:cast-connected" style="--mdc-icon-size: 20px; color: var(--primary-color);"></ha-icon>
          <span class="mini-cast-title">${this._castTitle || "Chromecast"}</span>
        </div>
        <div class="mini-cast-controls">
          ${this._castIsLive ? html`
            <span class="mini-live-badge">DIRECT</span>
          ` : ""}
          <button class="icon-btn" @click=${this._toggleCastPlayPause}>
            <ha-icon icon=${this._castPaused ? "mdi:play" : "mdi:pause"}></ha-icon>
          </button>
          <button class="icon-btn" @click=${this._stopCastPlayback}>
            <ha-icon icon="mdi:stop"></ha-icon>
          </button>
        </div>
      </div>
    `;
  }

  _renderPlayer() {
    const shown = this._recovery?.shown;
    const audio = this._audioTracks.map(({ index, label }) => ({
      label,
      selected: index === this._selectedAudioIndex,
      choose: () => this._selectAudioTrack(index),
    }));
    const text = [{ index: -1, label: "Off" }, ...this._textTracks].map(({ index, label }) => ({
      label,
      selected: index === this._selectedTextIndex,
      choose: () => this._selectTextTrack(index),
    }));

    return html`
      <div class="player-view">
        <div class="player-header">
          <div class="player-header-left">
            <button class="secondary" @click=${this._goBackFromPlayer}>
              <ha-icon icon="mdi:arrow-left"></ha-icon>
              Retour
            </button>
          </div>
          <div class="header-actions">
            <button class="danger" @click=${this._stopPlayback}>
              <ha-icon icon="mdi:stop"></ha-icon>
              Arreter
            </button>
          </div>
        </div>

        <div class="player-container">
          <div class="video-wrapper">
            <video playsinline></video>

            ${this._playerLoading
              ? html`<div class="player-loading">
                  <div class="loading-spinner"></div>
                  <div class="loading-text">Chargement...</div>
                </div>`
              : ""}

            ${this._playerError && !this._nextRecovery
              ? html`<div class="player-error">${this._playerError}</div>`
              : ""}

            ${this._showPlayOverlay
              ? html`
                  <div class="play-overlay" @click=${this._handlePlayOverlayClick}>
                    <svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg>
                  </div>
                `
              : ""}

            ${this._renderLocalNext()}

            <!-- Custom controls -->
            <div class="custom-controls ${this._paused ? "" : "autohide"}">
              <div class="progress-container">
                ${this._renderProgress(this._localBar, (place) => this._localSeekTo(place), () => this._localSeekLive())}
              </div>

              <div class="controls-row">
                <div class="controls-left">
                  <button class="icon-btn" @click=${this._localSeekBeginning}>
                    <ha-icon icon="mdi:skip-previous"></ha-icon>
                  </button>
                  <button class="icon-btn" @click=${this._localSkipBack30}>
                    <ha-icon icon="mdi:rewind-30"></ha-icon>
                  </button>
                  <button class="icon-btn" @click=${this._localSkipBack10}>
                    <ha-icon icon="mdi:rewind-10"></ha-icon>
                  </button>
                  <button class="icon-btn" @click=${this._togglePlayPause}>
                    <ha-icon icon=${this._paused ? "mdi:play" : "mdi:pause"}></ha-icon>
                  </button>
                  <button class="icon-btn" @click=${this._localSkipForward30}>
                    <ha-icon icon="mdi:fast-forward-30"></ha-icon>
                  </button>
                  ${this._adOffer
                    ? html`<button class="icon-btn pubs-btn" @click=${this._localSkipAd}>
                        <ha-icon icon="mdi:skip-forward"></ha-icon>
                        <span class="pubs-label">Passer la pub</span>
                      </button>`
                    : ""}

                  <div class="volume-container">
                    <button class="icon-btn" @click=${this._toggleMute}>
                      <ha-icon
                        icon=${this._muted || this._volume === 0
                          ? "mdi:volume-off"
                          : this._volume < 0.5
                          ? "mdi:volume-medium"
                          : "mdi:volume-high"}
                      ></ha-icon>
                    </button>
                    <input
                      type="range"
                      class="volume-slider"
                      min="0"
                      max="1"
                      step="0.05"
                      .value=${this._muted ? 0 : this._volume}
                      @input=${this._handleVolumeChange}
                    />
                  </div>
                </div>

                <div class="controls-right">
                  ${audio.length > 1 ? this._renderTrackMenu("audio", "mdi:volume-source", "Audio", audio) : ""}
                  ${text.length > 1 ? this._renderTrackMenu("text", "mdi:subtitles", "Off", text) : ""}
                  <button class="icon-btn" @click=${this._toggleFullscreen}>
                    <ha-icon icon=${this._isFullscreen ? "mdi:fullscreen-exit" : "mdi:fullscreen"}></ha-icon>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="player-info">
          <div class="now-playing-title">
            ${shown?.name || (this._localBar.live ? "En direct" : "")}
          </div>
          <div class="now-playing-program">
            ${this._localTitle || shown?.currentProgram?.title || ""}
          </div>
        </div>
      </div>
    `;
  }

  _renderCastPlayer() {
    return html`
      <div class="player-view">
        <div class="player-header">
          <div class="player-header-left">
            <button class="secondary" @click=${this._goBackFromCast}>
              <ha-icon icon="mdi:arrow-left"></ha-icon>
              Retour
            </button>
          </div>
          <div class="header-actions">
            <ha-icon icon="mdi:cast-connected" style="color: var(--primary-color); margin-right: 8px;"></ha-icon>
            <button class="danger" @click=${this._stopCastPlayback}>
              <ha-icon icon="mdi:stop"></ha-icon>
              Arreter
            </button>
          </div>
        </div>

        <div class="player-container">
          <div class="video-wrapper cast-placeholder">
            <div class="cast-info">
              <ha-icon icon="mdi:cast-connected" style="font-size: 64px; margin-bottom: 16px;"></ha-icon>
              <div class="cast-title">${this._castTitle || "En cours de lecture"}</div>
              <div class="cast-target">Sur Chromecast</div>
            </div>

            ${this._renderCastNext()}

            <!-- Cast controls -->
            <div class="custom-controls">
              <div class="progress-container">
                ${this._renderProgress(this._castBar(), (place) => this._castSeekTo(place), () => this._castSeekLive())}
              </div>

              <div class="controls-row">
                <div class="controls-left">
                  <button class="icon-btn" @click=${this._castSeekBeginning}>
                    <ha-icon icon="mdi:skip-previous"></ha-icon>
                  </button>
                  <button class="icon-btn" @click=${() => this._castSkip(-30)}>
                    <ha-icon icon="mdi:rewind-30"></ha-icon>
                  </button>
                  <button class="icon-btn" @click=${() => this._castSkip(-10)}>
                    <ha-icon icon="mdi:rewind-10"></ha-icon>
                  </button>
                  <button class="icon-btn" @click=${this._toggleCastPlayPause}>
                    <ha-icon icon=${this._castPaused ? "mdi:play" : "mdi:pause"}></ha-icon>
                  </button>
                  <button class="icon-btn" @click=${() => this._castSkip(30)}>
                    <ha-icon icon="mdi:fast-forward-30"></ha-icon>
                  </button>
                  ${this._castSkipTo !== null
                    ? html`<button class="icon-btn pubs-btn" @click=${this._castSkipAd}>
                        <ha-icon icon="mdi:skip-forward"></ha-icon>
                        <span class="pubs-label">Passer la pub</span>
                      </button>`
                    : ""}

                  <div class="volume-container">
                    <button class="icon-btn" @click=${this._toggleCastMute}>
                      <ha-icon
                        icon=${this._castMuted || this._castVolume === 0
                          ? "mdi:volume-off"
                          : this._castVolume < 0.5
                          ? "mdi:volume-medium"
                          : "mdi:volume-high"}
                      ></ha-icon>
                    </button>
                    <input
                      type="range"
                      class="volume-slider"
                      min="0"
                      max="1"
                      step="0.05"
                      .value=${this._castMuted ? 0 : this._castVolume}
                      @input=${this._handleCastVolumeChange}
                    />
                  </div>
                </div>

                <div class="controls-right">${this._renderCastTracks()}</div>
              </div>
            </div>
          </div>
        </div>

        <div class="player-info">
          <div class="now-playing-title">
            <ha-icon icon="mdi:cast" style="margin-right: 8px;"></ha-icon>
            Chromecast
          </div>
          <div class="now-playing-program">
            ${this._castTitle || ""}
          </div>
        </div>

        ${this._renderMultiCastBar()}
      </div>
    `;
  }

  _renderMultiCastBar() {
    const castEntries = Object.entries(this._activeCasts || {});
    if (castEntries.length <= 1) return "";

    return html`
      <div class="multi-cast-bar">
        ${castEntries.map(([host, info]) => {
          const isFocused = host === this._focusedCastHost;
          const title = info.title || host;
          const isPlaying = info.state === "playing";
          return html`
            <div
              class="cast-chip ${isFocused ? "focused" : ""}"
              role="button"
              tabindex="0"
              @click=${() => this._focusCast(host)}
              @keydown=${(e) => this._activateOnKey(e, () => this._focusCast(host))}
            >
              <span class="chip-icon">
                <ha-icon icon=${isPlaying ? "mdi:cast-connected" : "mdi:cast"} style="--mdc-icon-size: 18px;"></ha-icon>
              </span>
              <span>${title}</span>
              <span class="chip-stop" @click=${(e) => this._stopSpecificCast(e, host)}>
                <ha-icon icon="mdi:close" style="--mdc-icon-size: 16px;"></ha-icon>
              </span>
            </div>
          `;
        })}
      </div>
    `;
  }

  async _focusCast(host) {
    const entityId = this._getEntityId();
    if (!entityId) return;

    const info = this._activeCasts[host];
    if (!info) return;

    // Use the unique host as the source so two devices showing the same
    // title are not confused.
    const source = host;
    try {
      await this.hass.callService("media_player", "select_source", {
        entity_id: entityId,
        source: source,
      });
      this._focusedCastHost = host;
      this._castTarget = host;
      this._castAsked = null;
      this._castTitle = info.title || "En cours de lecture";
      console.log("[Molotov Panel] Focused cast:", host);
    } catch (err) {
      console.error("[Molotov Panel] Focus cast failed:", err);
    }
  }

  async _stopSpecificCast(e, host) {
    e.stopPropagation();
    const entityId = this._getEntityId();
    if (!entityId) return;

    // First focus the cast to stop, then stop it
    const info = this._activeCasts[host];
    if (!info) return;

    // Use the unique host as the source so two devices showing the same
    // title are not confused.
    const source = host;
    try {
      await this.hass.callService("media_player", "select_source", {
        entity_id: entityId,
        source: source,
      });
      // Small delay to let focus switch
      await new Promise((r) => setTimeout(r, 200));
      await this.hass.callService("media_player", "media_stop", {
        entity_id: entityId,
      });
      console.log("[Molotov Panel] Stopped cast:", host);
    } catch (err) {
      console.error("[Molotov Panel] Stop specific cast failed:", err);
    }
  }

  async _stopCastPlayback() {
    const entityId = this._getEntityId();
    if (!entityId) return;

    try {
      await this.hass.callService("media_player", "media_stop", {
        entity_id: entityId,
      });
    } catch (err) {
      console.error("[Molotov Panel] Stop cast failed:", err);
    }

    this._resetCast();
  }

  async _toggleCastPlayPause() {
    await this._castControl(this._castPaused ? "media_play" : "media_pause");
  }

  async _castControl(service) {
    const entityId = this._getEntityId();
    if (!entityId) return;

    try {
      await this.hass.callService("media_player", service, { entity_id: entityId });
    } catch (err) {
      console.error("[Molotov Panel] Play/pause cast failed:", err);
    }
  }

  async _castSeek(position) {
    await this._castMove(position, "media_seek", { seek_position: position });
  }

  // [position] is where this leads, for a press that follows before the TV answers.
  async _castMove(position, service, data) {
    const entityId = this._getEntityId();
    if (!entityId) return;

    this._castAsked = position;
    try {
      await this.hass.callService("media_player", service, { entity_id: entityId, ...data });
    } catch (err) {
      console.error("[Molotov Panel] Cast seek failed:", err);
    }
    if (this._castAsked === position) this._castAsked = null;
  }

  // To a place on the bar; the device keeps to what its live window holds.
  async _castSeekTo(place) {
    await this._castSeek(Math.max(0, this._castTime + place - this._castBar().at));
  }

  async _castSeekBeginning() {
    const { live, start } = this._castBar();
    if (start || !live) await this._castSeekTo(start);
  }

  // Asked for what is not aired yet, a Chromecast goes to its live point. Far
  // enough for a browser whose clock is late.
  async _castSeekLive() {
    const live = this._castTime + Date.now() / 1000 - this._castBar().at;
    const moved = this._castMove(live, "media_seek", { seek_position: live + 3600 });
    // A move leaves it paused, which this page may not know yet. Not after the
    // answer: another TV may have the focus by then.
    this._castControl("media_play");
    await moved;
  }

  // On or back by some seconds: presses in a row add up before the TV answers.
  async _castSkip(seconds) {
    const place = Math.max(0, (this._castAsked ?? this._castTime) + seconds);
    // Home Assistant counts its 30 seconds from where the TV is, whatever the
    // clock of this browser says.
    if (seconds === 30 && this._castAsked === null) {
      await this._castMove(place, "media_next_track");
    } else {
      await this._castSeek(place);
    }
  }

  // To where the receiver offers to skip the ad break, as its pill on the TV does.
  async _castSkipAd() {
    if (this._castSkipTo !== null) await this._castSeek(this._castSkipTo);
  }

  async _handleCastVolumeChange(e) {
    const entityId = this._getEntityId();
    if (!entityId) return;

    const volume = parseFloat(e.target.value);
    this._castVolume = volume;

    try {
      await this.hass.callService("media_player", "volume_set", {
        entity_id: entityId,
        volume_level: volume,
      });
    } catch (err) {
      console.error("[Molotov Panel] Volume change failed:", err);
    }
  }

  async _toggleCastMute() {
    const entityId = this._getEntityId();
    if (!entityId) return;

    const muted = !this._castMuted;
    try {
      await this.hass.callService("media_player", "volume_mute", {
        entity_id: entityId,
        is_volume_muted: muted,
      });
      this._castMuted = muted;
    } catch (err) {
      console.error("[Molotov Panel] Mute toggle failed:", err);
    }
  }
}

customElements.define("molotov-panel", MolotovPanel);
console.log(`[Molotov Panel] Registered - v${VERSION}`);
