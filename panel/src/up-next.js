/**
 * The next episode, offered as the credits of one roll here. Molotov says when
 * these start ([at]), how long the offer waits ([wait]) before it is taken, and
 * what plays that episode ([media_id], [title]).
 */

// Taken this long before the end at the latest, so that both do not come at once.
const BEFORE_END_S = 2.5;

// Playback this far from where it was a moment ago has been moved.
const MOVED_S = 5;

export class UpNext {
  constructor() {
    this.next = null;
    this._forget();
  }

  _forget() {
    this.left = null; // seconds to wait, or null when nothing is offered
    this.refused = false;
    this._isTaken = false;
    this._from = null; // where the credits were come to
    this._at = null;
  }

  // Follows playback at [at] of what ends at [end] and is followed by [next]:
  // true once, when it is time for that, but not while it is paused. Back before
  // the credits, all starts over.
  tick(next, at, end, isPaused) {
    if (!next) {
      // Not known this time, as after a failure: what was refused stays so
      this.left = null;
      return false;
    }
    const isIn = at >= next.at;
    if (!isIn || next.media_id !== this.next?.media_id) this._forget();
    this.next = next;
    if (!isIn) return false;

    // Moved into them, there is still the time to refuse
    if (this._from === null || Math.abs(at - this._at) > MOVED_S) this._from = at;
    this._at = at;
    const until = Math.min(this._from + next.wait, (end || Infinity) - BEFORE_END_S);
    const isOffered = !this.refused && !this._isTaken;
    this.left = isOffered ? Math.max(isPaused ? 1 : 0, Math.ceil(until - at)) : null;
    this._isTaken ||= this.left === 0;
    return this.left === 0;
  }

  refuse() {
    this.refused = true;
    this.left = null;
  }
}
