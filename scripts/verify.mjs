import { readFileSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { buildChristmasIcs } from "./generate-christmas-ics.mjs";

const __dirname = dirname(fileURLToPath(import.meta.url));
const rootDir = resolve(__dirname, "..");

const notesRaw = readFileSync(resolve(rootDir, "data/stocking-notes.json"), "utf8");
const notes = JSON.parse(notesRaw);

if (!Array.isArray(notes) || notes.length < 60) {
  throw new Error(`Expected at least 60 notes, got ${Array.isArray(notes) ? notes.length : "non-array"}`);
}

const ids = new Set();
const categories = new Set();
for (const item of notes) {
  if (!item.id || typeof item.id !== "string") {
    throw new Error("Each item must have a string id");
  }
  if (ids.has(item.id)) {
    throw new Error(`Duplicate note id: ${item.id}`);
  }
  ids.add(item.id);
  if (!item.category || !item.tone || !item.text) {
    throw new Error(`Missing required field in note ${item.id}`);
  }
  if (item.text.length > 200) {
    throw new Error(`Note ${item.id} exceeds 200 characters (${item.text.length})`);
  }
  categories.add(item.category);
}

const icsSample = buildChristmasIcs({
  name: "Alex",
  url: "https://stuffmystocking.org/",
  year: 2026,
});

for (const token of ["BEGIN:VCALENDAR", "BEGIN:VEVENT", "DTSTART:20261225T090000", "END:VCALENDAR"]) {
  if (!icsSample.includes(token)) {
    throw new Error(`ICS output missing required token: ${token}`);
  }
}

console.log(`Verified ${notes.length} stocking notes across ${categories.size} categories and valid Dec 25 .ics output.`);
