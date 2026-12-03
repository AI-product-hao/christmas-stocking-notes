#!/usr/bin/env node
/**
 * Zero-dependency RFC 5545 (.ics) reminder generator for Christmas Day stocking reveals.
 * Usage:
 *   node scripts/generate-christmas-ics.mjs --name "Alex" --url "https://stuffmystocking.org/" --year 2026 --out ./christmas-stocking-reminder.ics
 */

import { writeFileSync } from "node:fs";
import { resolve } from "node:path";

export function parseArgs(argv) {
  const args = {
    name: "Christmas Stocking",
    url: "https://stuffmystocking.org/",
    year: 2026,
    out: "",
  };
  for (let i = 0; i < argv.length; i++) {
    const token = argv[i];
    const next = argv[i + 1];
    if (token === "--name" && next) {
      args.name = next;
      i++;
    } else if (token === "--url" && next) {
      args.url = next;
      i++;
    } else if (token === "--year" && next) {
      const parsed = Number.parseInt(next, 10);
      if (Number.isInteger(parsed) && parsed >= 2024 && parsed <= 2100) {
        args.year = parsed;
      }
      i++;
    } else if (token === "--out" && next) {
      args.out = next;
      i++;
    }
  }
  return args;
}

function escapeIcsText(value) {
  return String(value)
    .replace(/\\/g, "\\\\")
    .replace(/\r?\n/g, "\\n")
    .replace(/;/g, "\\;")
    .replace(/,/g, "\\,");
}

export function buildChristmasIcs({ name, url, year }) {
  const safeYear = Number.isInteger(year) ? year : 2026;
  const nowStamp = new Date().toISOString().replace(/[-:]/g, "").replace(/\.\d+Z$/, "Z");
  const slug = String(name || "stocking")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "") || "stocking";
  const summary = `Open ${name}'s Christmas Stocking Notes`;
  const description = `Time to unwrap your virtual Christmas stocking pockets and read all the holiday notes from friends: ${url}`;

  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Stuff My Stocking//Christmas Stocking Reminder//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    `UID:${slug}-${safeYear}@stuffmystocking.org`,
    `DTSTAMP:${nowStamp}`,
    `DTSTART:${safeYear}1225T090000`,
    `DTEND:${safeYear}1225T093000`,
    `SUMMARY:${escapeIcsText(summary)}`,
    `DESCRIPTION:${escapeIcsText(description)}`,
    `URL:${url}`,
    "BEGIN:VALARM",
    "TRIGGER:-PT0M",
    "ACTION:DISPLAY",
    `DESCRIPTION:${escapeIcsText(summary)}`,
    "END:VALARM",
    "END:VEVENT",
    "END:VCALENDAR",
  ];
  return lines.join("\r\n") + "\r\n";
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const opts = parseArgs(process.argv.slice(2));
  const content = buildChristmasIcs(opts);
  if (opts.out) {
    const outPath = resolve(opts.out);
    writeFileSync(outPath, content, "utf8");
    console.log(`Generated ${outPath}`);
  } else {
    process.stdout.write(content);
  }
}
