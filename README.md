# 🍴 Morsel

*“Track a little. Learn a lot.”*  
A quick, privacy-first calorie tracker built for speed and simplicity.

---

## Overview

Morsel helps you log calories in seconds — no database searches, no barcode scanning, no ads.  
Tap a preset (100 / 200 / 500 cal) or add a custom “morsel” with an emoji and note.  
Everything is stored locally for now; future versions will add optional sync and mobile apps.

### Core principles
- Fast — one‑tap logging, zero friction
- Private — all data stays on your device
- Minimal — awareness, not obsession
- Lightweight — offline‑first, tiny footprint

---

## Roadmap

- Phase 1 — Local MVP (current): Offline web app (IndexedDB via Dexie). Add/view calories, presets, history, settings.
- Phase 2 — Sync & Accounts (planned): Optional cloud (Supabase or Rails backend), multi‑device sync, small paid tier.
- Phase 3 — Mobile Apps (planned): Capacitor wrapper for iOS/Android, offline + sync, background updates.
- Phase 4 — Monetization (planned): Free web, paid sync, supporter extras (themes, CSV export, widgets).

---

## Tech Stack

- Frontend: SvelteKit
- Local Storage: Dexie (IndexedDB)
- IDs: UUID (via `uuid` package)
- Styling: CSS or Tailwind (optional)
- Hosting: GitHub Pages or Netlify
- Future Backend: Supabase or Rails API
- Mobile Wrapper: Capacitor

---

## Milestone Tasks

### M0 – Setup

1. Scaffold the project:
   ```bash
   npm create svelte@latest morsel -- --template skeleton
   cd morsel && npm i
   npm i dexie uuid
   ```

2. Create a layout skeleton:
   - File: `src/routes/+layout.svelte`
   - Add a top navigation with links labeled “Today”, “History”, and “Settings”.
   - Include the Svelte slot placeholder as code: `&lt;slot /&gt;`

---

### M1 – Data Models and Database

1. Define types:
   - File: `src/lib/types.ts`
   - Add `Entry`, `Preset`, and `UUID` types.

2. Create the Dexie database:
   - File: `src/lib/db/local.ts`
   - Tables: `entries`, `presets`.

3. Verify:
   - Open DevTools → Application → IndexedDB → confirm the database exists.

---

### M2 – Repository

1. Implement a repository interface and Dexie-backed implementation:
   - File: `src/lib/repo.ts`
   - Methods:
     - `getEntriesByDate`
     - `addCalories`
     - `softDeleteEntry`
     - `listPresets`
     - `upsertPreset`
     - `deletePreset`
     - `reorderPresets`

2. Seed default presets on first run:
   - 100, 200, 500 (with simple emojis if you like).

---

### M3 – Svelte Stores

- File: `src/lib/stores/entries.ts`
- Create writable stores: `today`, `entries`, `presets`
- Create a derived store: `totalToday` (sum of today’s calories)
- Export helpers: `loadDay`, `loadPresets`, `addCalories`, `removeEntry`, `createPreset`, `deletePreset`, `reorder`

---

### M4 – UI Pages

1. Today page (`src/routes/+page.svelte`)
   - Show header + total kcal
   - Big buttons for 100 / 200 / 500
   - Grid of custom presets
   - Quick‑add row (number input + optional note)
   - Entry list with delete button

2. History page (`src/routes/history/+page.svelte`)
   - Show a 14‑day summary (date + total kcal)

3. Settings page (`src/routes/settings/+page.svelte`)
   - Add preset (label, emoji, calories)
   - Reorder (move up/down)
   - Delete preset

---

## Testing and QA

- Add entries → refresh → data persists
- Delete an entry → remains deleted after reload
- Add/reorder presets → reflected on Today page
- Confirm IndexedDB data in DevTools

---

## Deployment

1. Build:
   ```bash
   npm run build
   ```

2. Deploy:
   - GitHub Pages (gh-pages branch), or
   - Netlify (drag‑and‑drop the build output)

3. Verify:
   - First visit caches assets for offline use
   - Data persists via IndexedDB

---

## Future Enhancements

- Sync — Supabase/Rails API with last‑write‑wins merge
- Mobile — Capacitor wrapper with SQLite storage
- Monetization — Stripe for sync subscription or paid mobile app
- Insights — trends, streaks, averages
- Export — CSV / JSON download

---

## Design Guidelines

- Neutral palette (white/gray base + one accent)
- Rounded buttons, soft shadows
- Large tap targets for mobile
- ≤ 2 taps to log a meal
- No ads, no trackers, no pop‑ups

---

## Brand Summary

- Name: Morsel
- Meaning: A small, mindful bite — minimal effort logging
- Package ID: `com.morsel.app`
- Domain ideas: `morselapp.com`, `usemorsel.com`
- Tone: Calm, honest, private
- Tagline: “Quick calorie logging, no clutter.”

---

## Definition of Done (MVP)

- Add/remove entries instantly
- Custom emoji presets
- Persistent local storage only
- 14‑day history
- Works fully offline
- Simple settings panel
- Deployed on GitHub Pages or Netlify

---

## Project Structure (reference)

```
morsel/
├── src/
│   ├── lib/
│   │   ├── db/local.ts
│   │   ├── repo.ts
│   │   ├── stores/entries.ts
│   │   └── types.ts
│   └── routes/
│       ├── +layout.svelte
│       ├── +page.svelte         # Today
│       ├── history/+page.svelte
│       └── settings/+page.svelte
└── package.json
```

---

