/**
 * The audio and the subtitles chosen in the panel, for the next playbacks in
 * this browser, and where the subtitles of a recording end.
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

// Over five hours of the shortest segments seen, of 1.92 seconds.
const MAX_SEGMENTS = 10000;

// Tells dash.js where the subtitles of a recording end, which can be long before
// the picture does. It takes no notice of an endNumber, asks for the missing ones
// and, once refused, for nothing more, picture and sound included. It does know
// the end of a timeline. For the [manifest] that [player] has just read, before it
// is used: anything but a plain recording is left as it came.
export function endSubtitles(manifest, player) {
  const [period, another] = manifest.Period_asArray || [];
  if (manifest.type === "dynamic" || !period || another || period.SegmentTemplate) return;
  const sets = period.AdaptationSet_asArray || [];
  if (!sets.every((set) => set.SegmentTemplate && !set.SegmentTemplate.SegmentTimeline)) return;
  const length = Math.max(manifest.mediaPresentationDuration || 0, period.duration || 0);
  for (const set of sets.filter(({ contentType }) => contentType === "text")) {
    const template = set.SegmentTemplate;
    // dash.js gives the template of the set to each track without its own
    if (!set.Representation_asArray?.every((track) => track.SegmentTemplate === template)) continue;
    const { presentationTimeOffset: t = 0, timescale = 1, duration: d } = template;
    const { startNumber = 1, endNumber } = template;
    const known = endNumber - startNumber + 1;
    if (!(d > 0) || !Number.isInteger(known) || known < 1 || known > MAX_SEGMENTS) continue;
    if (known * d >= length * timescale) continue;
    const S = { t, d, r: known - 1 };
    template.SegmentTimeline = { S, S_asArray: [S] };
    // Past that end it would search the whole rest of the film for more, again and
    // again, and the page would stand still. By numbers, picture and sound have no
    // hole for that search to find.
    player.updateSettings({ streaming: { gaps: { enableSeekFix: false } } });
  }
}
