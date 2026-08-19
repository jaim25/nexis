# Nexis — Professional Web Presence & Inquiry Management

Next.js (App Router) + TypeScript + Tailwind CSS v4 + Framer Motion.

## Development

```bash
npm install
cp .env.local.example .env.local   # fill in real Takneek license values
npm run dev
```

## Takneek licensing

The whole site is gated behind a Takneek license handshake (`src/components/license-provider.tsx`,
`src/hooks/use-license.ts`), matching the pattern used across other Takneek products. On boot it
POSTs `{ licenseKey, domain, appId }` to `NEXT_PUBLIC_TAKNEEK_HUB_URL/api/license/verify` and only
renders the site once the Hub returns `VALID`. See `.env.local.example` for the required variables
and where to get them (Takneek Command Center — account.takneek.in).

Current license/plan status is visible at `/license` (linked from the footer as "Site Status").

## Structure

- `src/app/` — routes (`/`, `/calendar`, `/updates`, `/library`, `/license`)
- `src/components/` — page sections and shared UI
- `src/lib/`, `src/hooks/` — licensing client, utilities

## Linting

```bash
npm run lint
```
