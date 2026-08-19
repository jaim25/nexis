# Project State — CA (Agrawal Mathur & Associates)

Read this at the start of a session. Update it after any change that would leave the next
session guessing. Keep it current, not exhaustive.

## What this app is

Satellite for a chartered accountancy practice, appId `CA_PRO_V1`. Single-tenant — this whole
deployment IS Agrawal Mathur & Associates, not a multi-client SaaS instance. No database of its
own; every licensed dashboard feature calls the Hub (`../takneek-account`)'s `api/module/*`.

## Built and live (2026-08-15, live-verified against real data, not just typechecked)

- **Clients** (`/dashboard/clients`) — register with GST/PAN/TAN/ROC/IT registrations on file.
- **Compliance** (`/dashboard/compliance`) — every client's upcoming due dates, computed from
  their registrations against real statutory rules, mark-filed tracking.
- **Documents** (`/dashboard/documents` + public `/portal/documents/[token]`) — request a
  document via a signed link, no login required, client uploads a PDF/photo, status tracked
  requested → uploaded → reviewed.

All three are real: no mock data anywhere in this app's dashboard. Unlike Dental, this repo
started with zero legacy dashboard code, so there was nothing to migrate away from.

## Fixed this session

`src/app/api/license/verify/route.ts` (the local-dev mock) now refuses to answer unless
`NODE_ENV === 'development'` — it used to unconditionally hand out a valid Pro license to
anyone who found the route, a real risk if it ever shipped in a production bundle regardless of
env-var config elsewhere.

## Marketing / content site (pre-existing, unchanged)

9 landing designs (`home2`–`home10`), blog, `/calculators` (5 tools: Income Tax, GST, HRA, EMI,
SIP), `/calendar` (a **public, generic** statutory due-date reference — content marketing, not
tied to any client; don't confuse with the real per-client Compliance module above),
`/library` (curated tax/company-law documents), `/license` (this deployment's own entitlement
status page).

## Known gaps

None in the dashboard itself. Next up per the roadmap: Phase 06 (clone this Engine B build
sideways to tax consultant / advocate verticals) and Phase 08 (a genuinely new Engine C for
project-based businesses like interior designers — no code to reuse, priced accordingly).

## Local dev

- Runs on port 3000 by default (`.claude/launch.json` → `ca-dev`); a `mock-license-hub` config
  also exists there but is a standalone mock, not the real Hub — for real end-to-end testing,
  run the actual Hub on 9003 and leave `NEXT_PUBLIC_TAKNEEK_HUB_URL` pointed at it.
- Test license: `TK-DEV-TEST-0001` (already baked into `.env.local`, modules: Clients,
  Compliance, Documents).

## Reference

Full feature inventory across all three repos: artifact "Two Apps, One Hub".
