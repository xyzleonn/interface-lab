---
name: verify
description: Use after changing Interface Lab code and before calling the work done or committing - runs the checks and browser tests, exercises the changed part in the running app, tries one case that must fail, and shows the output.
---

# Verify an Interface Lab change

## 1. Checks
- `scripts/check.sh` runs lint, unit tests and build (the repo's Stop hook runs it).
- UI behavior: `npm run test:e2e` (Playwright starts its own server on port 4173). A passing build does not replace browser checks.

## 2. Start the app (fresh clone works)
- `npm ci`, then `npm run dev` (Vite). Node 22.12 or later.

## 3. Exercise the change
- Open the app in the browser pane, go through the changed flow in the playground or Design Token Studio, take a screenshot in dark and light theme.
- Token change: confirm draft tokens do not touch the applied root CSS variables until you press apply.
- Storage change: reload and confirm presets and tokens persist; custom fonts must land in IndexedDB, not `localStorage`.
- Check keyboard focus on any control you changed.

## 4. Try one thing that must fail
For example an invalid font file, an invalid token value, or a full or blocked storage. Show the user-facing error.

## 5. Report
Show the output or screenshots for steps 3 and 4, and say plainly what you could not verify and why.
