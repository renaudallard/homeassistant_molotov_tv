/**
 * Brings back what plays in the panel once its player has failed.
 *
 * dash.js says once that an address is refused, plays what it has left, then
 * stands still without another word. The address or the licence may be what went
 * stale: the stream is asked for again, and played from where it was.
 */

// As the etincelle app does: five tries in a row, the first at once, the next
// after 2, 4, 8 then 16 s. A failure after a minute of playback is a new one.
const MAX_TRIES = 5;
const FIRST_WAIT_MS = 2000;
const HELD_S = 60;
// How long the picture stands still before a failure told earlier is acted on.
const STILL_S = 3;
// A failure is forgotten once playback outlives all that was downloaded before it.
const OUTLIVED_S = 90;

// dash.js errors which stop nothing: its clock, a subtitle it cannot read.
const HARMLESS = new Set([16, 33]);
// Those that another address does not mend: the browser cannot play this.
const HOPELESS = new Set([23, 24, 35, 112]);

// How far behind the live point is watching the past (s).
export const PAST_S = 15;

// How far behind where a live channel starts to play a player is (s).
export function behindLive(player) {
  return Math.max(0, player.getCurrentLiveLatency() - player.getTargetLiveDelay()) || 0;
}

export class Recovery {
  // For the playback of [mediaId], with what its player [shown] and the [list]
  // it is an episode of. [reload] asks for its stream again and says
  // whether that brought one, [waiting] tells whether it is being brought back,
  // and [giveUp] why it is not.
  constructor({ mediaId, shown, list, reload, waiting, giveUp }) {
    Object.assign(this, { mediaId, shown, list, _reload: reload, _waiting: waiting, _giveUp: giveUp });
    // Where the player is to start, for dash.js, once anything has played: a
    // place in a film, a time of the day on a channel, NaN for its live point
    this.start = undefined;
    this.paused = false;
    this._tries = 0;
    this._held = 0;
    // Only these say what the viewer did: a player that starts over leaves its
    // video paused without a word, and one that ends empties it
    this._onPlay = () => (this.paused = false);
    this._onPause = () => {
      if (this._begun && this._video.readyState > 0) this.paused = true;
    };
    // Noted at once: the jump may be what the player fails on. One that begins
    // goes to its place that way too, which is no news.
    this._onSeeking = () => {
      if (!this._ready || !this._video.readyState) return;
      this._notePlace();
      this._still = 0;
    };
  }

  // Watches a player that starts, the first one or one that follows a failure.
  watch(player, video) {
    this.drop();
    Object.assign(this, { _player: player, _video: video });
    this._failure = null;
    this._gaveUp = false;
    this._ready = false;
    this._begun = false;
    this._bringing = false;
    this._last = null;
    this._still = 0;
    video.addEventListener("play", this._onPlay);
    video.addEventListener("pause", this._onPause);
    video.addEventListener("seeking", this._onSeeking);
    this.resume();
  }

  // Something else plays from now on, or nothing.
  drop() {
    this.hold();
    this._video?.removeEventListener("play", this._onPlay);
    this._video?.removeEventListener("pause", this._onPause);
    this._video?.removeEventListener("seeking", this._onSeeking);
  }

  // Nothing is brought back until [resume]. What the viewer does is still noted.
  hold() {
    clearInterval(this._interval);
    clearTimeout(this._timer);
    this._interval = this._timer = null;
  }

  resume() {
    this.hold();
    // Nothing to watch until there is a player, nor once there is no hope
    if (!this._video || this._gaveUp) return;
    this._interval = setInterval(() => this._look(), 1000);
  }

  // What the player says is wrong.
  failed(error) {
    const { code, message } = error || {};
    if (HARMLESS.has(code)) return;
    this._failure = message || "Erreur de lecture";
    this._outlived = 0;
    if (HOPELESS.has(code)) this._stop();
  }

  _look() {
    const { currentTime, paused, readyState, seeking, ended } = this._video;
    if (ended) return;
    this._ready ||= readyState > 1;
    const moved = readyState > 1 && currentTime !== this._last;
    if (moved || (readyState > 1 && paused)) this._notePlace();
    if (moved && !paused && !seeking && currentTime > this._last && this._last !== null) {
      this._begun = true;
      this._held++;
      if (this._failure && ++this._outlived > OUTLIVED_S) this._failure = null;
      if (this._bringing && !this._asking) this._goesOn();
    }
    this._still = moved ? 0 : this._still + 1;
    this._last = currentTime;

    // A player that failed for good has emptied its video, which counts as
    // paused. A pause does not end the tries that have begun.
    const stands = paused
      ? this._bringing || readyState < (this._begun ? 1 : 2)
      : this._still >= STILL_S;
    if (this._failure && stands && !this._timer && !this._asking) this._bringBack();
  }

  // Not while the picture stands still: a channel would seem left behind.
  _notePlace() {
    const player = this._player;
    if (!player.isDynamic()) {
      this.start = player.time();
    } else if (behindLive(player) <= PAST_S) {
      this.start = NaN;
    } else {
      const at = player.timeAsUTC();
      if (Number.isFinite(at)) this.start = `posix:${at}`;
    }
  }

  // It got over it by itself.
  _goesOn() {
    clearTimeout(this._timer);
    this._timer = null;
    this._bringing = false;
    this._waiting(false);
  }

  _bringBack() {
    if (this._held > HELD_S) this._tries = 0;
    this._held = 0;
    if (this._tries >= MAX_TRIES) {
      this._stop();
      return;
    }
    const wait = this._tries ? FIRST_WAIT_MS << (this._tries - 1) : 0;
    this._tries++;
    this._bringing = true;
    console.warn(`[Molotov Panel] Playback failed, try ${this._tries} in ${wait} ms:`, this._failure);
    this._waiting(true);
    this._timer = setTimeout(async () => {
      this._timer = null;
      this._asking = true;
      try {
        if (await this._reload()) this._failure = null;
      } catch (err) {
        this._failure = err.message || this._failure;
      }
      this._asking = false;
    }, wait);
  }

  get failing() {
    return Boolean(this._failure);
  }

  _stop() {
    this.hold();
    this._gaveUp = true;
    this._giveUp(this._failure);
  }
}
