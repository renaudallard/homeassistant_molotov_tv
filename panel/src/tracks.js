/**
 * The audio and the subtitles chosen in the panel, for the next playbacks in
 * this browser.
 */

const STORED_AS = "molotov_tracks";
// The roles that make a track another one than its language says.
const NOTES = { description: "audiodescription", caption: "malentendants" };

// For a browser that keeps nothing.
let chosen = {};

function notedRole(track) {
  return (track.roles || []).find((role) => role in NOTES);
}

// A [track] of dash.js as chosen for its [kind], audio or text; null for no
// subtitles. Known by its role too: an audio description is not just French.
export function rememberTrack(kind, track) {
  chosen = {
    ...readChosen(),
    [kind]: track ? { lang: track.lang, role: notedRole(track) ?? track.roles?.[0] } : { off: true },
  };
  try {
    localStorage.setItem(STORED_AS, JSON.stringify(chosen));
  } catch (e) {
    // Kept for this page then
  }
}

// What was chosen last: { lang, role }, { off: true } for no subtitles, or
// undefined.
export function chosenTrack(kind) {
  return readChosen()[kind];
}

function readChosen() {
  try {
    return JSON.parse(localStorage.getItem(STORED_AS)) || chosen;
  } catch (e) {
    return chosen;
  }
}

// What tells a [track] from another of its language, to show after it.
export function trackNote(track) {
  const role = notedRole(track);
  return role ? ` (${NOTES[role]})` : "";
}
