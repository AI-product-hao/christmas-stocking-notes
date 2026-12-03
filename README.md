# Christmas Stocking Notes & Dec 25 `.ics` Reminder CLI

An open-source (MIT) collection of **60+ ready-to-use Christmas stocking note prompts and Secret Santa clues** plus a **zero-dependency Node.js `.ics` calendar reminder generator** for Christmas morning unwrapping.

Try the free online virtual Christmas stocking board at **[Stuff My Stocking](https://stuffmystocking.org/)** — hang a 24-pocket stocking link in 10 seconds and let friends fill it with secret holiday notes (no app or login required). Looking for more inspiration? Browse our full prompt directory at **[Christmas Stocking Stuffer Note Ideas](https://stuffmystocking.org/stuffer-ideas)**.

---

## What Is Inside

- `data/stocking-notes.json` — **60 categorized prompts** (<= 200 characters each) across 6 holiday scenarios:
  - `best-friends`
  - `family`
  - `coworkers`
  - `couples`
  - `classrooms`
  - `secret-santa-clues`
- `scripts/generate-christmas-ics.mjs` — Zero-dependency ESM CLI to create an RFC 5545 `.ics` calendar reminder for **December 25 at 09:00 AM** local time.
- `scripts/verify.mjs` — Validation check ensuring schema integrity, character limits, and valid `.ics` output.

---

## Quick Start

Requires Node.js 18+.

### 1. Validate dataset & `.ics` generator

```bash
npm run verify
```

### 2. Generate a Dec 25 calendar reminder (`.ics`)

Print to stdout:

```bash
node scripts/generate-christmas-ics.mjs --name "Alex" --url "https://stuffmystocking.org/" --year 2026
```

Save directly to a file:

```bash
node scripts/generate-christmas-ics.mjs \
  --name "Alex" \
  --url "https://stuffmystocking.org/" \
  --year 2026 \
  --out ./christmas-stocking-reminder.ics
```

---

## Dataset Schema (`data/stocking-notes.json`)

```json
{
  "id": "bf-01",
  "category": "best-friends",
  "tone": "warm",
  "text": "Thanks for being the one friend I can text at midnight without warning. Here is to more spontaneous coffee runs next year!"
}
```

Every note stays within 200 characters so it fits cleanly inside group-chat notes, Secret Santa cards, and virtual stocking pockets on [stuffmystocking.org](https://stuffmystocking.org/).

---

## Contributing

Pull requests adding wholesome, creative, <= 200-character stocking notes or Secret Santa clues are welcome. Please run `npm run verify` before opening a PR.

## License

[MIT](./LICENSE)
