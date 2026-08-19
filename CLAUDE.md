@AGENTS.md

# CA — Agrawal Mathur & Associates

**Read `PROJECT_STATE.md` at the start of every session.** Current build status and known gaps
live there, not here. Update it (not this file) after any change worth a future session knowing.

## The three-repo picture

This is a satellite of the **Hub** (`../takneek-account`), a sibling repo. This app has no
database of its own — every licensed dashboard feature is a thin client calling the Hub's
`api/module/*` routes with an `x-license-key` header (see `src/lib/module-client.ts`). Adding a
new module means changes in **both** repos: the Hub owns the data/API, this repo owns the UI.
Never add Firestore/Firebase directly here — that would bypass the Hub's licensing and
tenant-scoping entirely.

## Where things live

- License gate: `src/components/license-provider.tsx`, `src/lib/license-config.ts` — wraps the
  entire app in `src/app/layout.tsx`, including marketing pages, not just `/dashboard`.
- Dashboard shell: `src/app/dashboard/layout.tsx`, `src/components/dashboard/sidebar.tsx` — nav
  is server-driven (`navigation` from the license response), not hardcoded.
- Marketing chrome exclusion: `src/components/chrome-gate.tsx` — hides Header/Footer on
  `/dashboard` and `/portal`.
- Hub API calls: `src/lib/module-client.ts`'s `moduleApiFetch()` — always attaches the license
  key, reuse it for any new module rather than hand-rolling fetch calls.
