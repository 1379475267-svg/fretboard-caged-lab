import { readFileSync } from "node:fs";

const html = readFileSync("index.html", "utf8");
const script = readFileSync("script.js", "utf8");

function assert(condition, message) {
  if (!condition) {
    throw new Error(message);
  }
}

new Function(script);
assert(html.includes("<meta charset=\"UTF-8\""), "index.html must declare UTF-8");
assert(html.includes("data-language-choice=\"zh\""), "Chinese language gate button is missing");
assert(html.includes("涓枃"), "Chinese language gate text is missing or corrupted");
assert(html.includes("data-language-choice=\"en\""), "English language gate button is missing");
assert(script.includes("function parseUrlState()"), "URL state parser is missing");
assert(script.includes("function syncUrlState()"), "URL state sync is missing");
assert(script.includes("applyUrlState(urlState, savedInstrument)"), "URL state is not applied during init");
assert(script.includes("syncUrlState();"), "View updates do not sync URL state");
assert(html.includes("id=\"play-current\""), "Audio play button is missing");
assert(html.includes("id=\"volume-control\""), "Audio volume control is missing");
assert(html.includes("acoustic_grand_piano-mp3.js"), "Piano soundfont script is missing");
assert(html.includes("acoustic_guitar_steel-mp3.js"), "Guitar soundfont script is missing");
assert(script.includes("function playCurrentMaterial()"), "Current material playback is missing");
assert(script.includes("function playSingleMidi("), "Single-note playback is missing");
assert(script.includes("function playGuitarNote("), "Guitar instrument tone is missing");
assert(script.includes("function playPianoNote("), "Piano instrument tone is missing");
assert(script.includes("function playSampledMidiNote("), "Sample playback is missing");
assert(script.includes("AudioContext"), "Web Audio setup is missing");

console.log("Smoke test passed.");
