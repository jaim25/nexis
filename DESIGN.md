# DESIGN.md — Agrawal Mathur & Associates

This site ships **five interchangeable home pages**. They carry the same content and
the same component inventory, but each one is built in a different design language so
a client can pick the look they want at sale time. Nothing about a page's language may
leak into another page.

## Page → language map

| Route     | Language   | Reference                                          | Token prefix | Reads as                                                                 |
| --------- | ---------- | -------------------------------------------------- | ------------ | ------------------------------------------------------------------------ |
| `/`       | Stripe     | [design-md/stripe.md](design-md/stripe.md)         | `sp-`        | Light canvas, gradient mesh, thin display type, financial infrastructure |
| `/home2`  | Linear     | [design-md/linear.md](design-md/linear.md)         | `ln-`        | Near-black software craft, one chromatic accent, hairline borders        |
| `/home3`  | Wise       | [design-md/wise.md](design-md/wise.md)             | `ws-`        | Lime accent, weight-900 display, sage neutrals, Scandinavian fintech     |
| `/home4`  | Notion     | [design-md/notion.md](design-md/notion.md)         | `nt-`        | Navy hero band, purple pill CTA, pastel tint cards, friendly             |
| `/home5`  | Figma      | [design-md/figma.md](design-md/figma.md)           | `fg-`        | Stark monochrome editorial interrupted by oversized pastel colour blocks |
| `/home6`  | Apple      | [design-md/apple.md](design-md/apple.md)           | `ap-`        | Monochrome gallery tiles, pinned hero, Action Blue                       |
| `/home7`  | Claude     | [design-md/claude.md](design-md/claude.md)         | `cl-`        | Warm cream paper, book serif, clay accent, calm                          |
| `/home8`  | Warp       | [design-md/warp.md](design-md/warp.md)             | `wp-`        | Dark warm terminal, bone type, vivid drifting beams                      |
| `/home9`  | IBM Carbon | [design-md/ibm.md](design-md/ibm.md)               | `ib-`        | Strict grid, Plex 300, square corners, Blue 60                           |
| `/home10` | Mastercard | [design-md/mastercard.md](design-md/mastercard.md) | `mc-`        | Putty cream, extreme radii, orbital circles, marquee                     |
| `/home11` | Flow Scroll| [ca-tax-compliance-flow-prompt.md](ca-tax-compliance-flow-prompt.md) | `fs-`        | Top-to-bottom scroll story engine, dark slate, champagne gold, live canvas|

Reference files are vendored verbatim from
[VoltAgent/awesome-design-md](https://github.com/VoltAgent/awesome-design-md) (MIT — see
`design-md/LICENSE-awesome-design-md`). Read the relevant one before touching a page.

## How the languages are wired

**Colour.** Every language's palette lives in `@theme` in `src/app/globals.css` under its
own prefix, so it is reachable as an ordinary Tailwind utility: `bg-ln-canvas`,
`text-ws-forest`, `border-nt-line`. No page component carries a hardcoded hex colour. Where
a colour has to be applied conditionally in JS (a few active-state branches on `/home5`),
the inline style references the token — `style={{ color: 'var(--color-fg-ink)' }}` — rather
than a literal. If a colour is missing, add a token; don't inline a hex.

**Display type.** Each language gets one utility class in `globals.css` that fixes the
weight + tracking + leading pairing that makes it recognisable. Sizes stay at the call
site on the Tailwind scale.

| Class         | Weight | Tracking | Face           |
| ------------- | ------ | -------- | -------------- |
| `.sp-display` | 300    | -0.025em | Inter          |
| `.ln-display` | 600    | -0.038em | Space Grotesk  |
| `.ws-display` | 900    | -0.02em  | Inter          |
| `.nt-display` | 600    | -0.025em | Inter          |
| `.fg-display` | 300    | -0.02em  | Inter          |
| `.ap-display` | 600    | -0.015em | Inter          |
| `.cl-display` | 400    | -0.022em | Source Serif 4 |
| `.wp-display` | 400    | -0.025em | Inter          |
| `.ib-display` | 300    | -0.008em | IBM Plex Sans  |
| `.mc-display` | 500    | -0.03em  | Space Grotesk  |

Do not add `font-bold` / `font-black` next to these — the weight is the language.

**Shared primitives.** Three things are deliberately _not_ per-language, because they are
correctness rather than taste:

- `.tnum` — tabular figures. Goes on every ₹ amount, percentage, count, and stat on
  every page. Proportional digits make currency columns wobble, which is a bad look on
  an accountancy site specifically.
- `.elev-1` / `.elev-2` / `.elev-3` — the elevation scale. Replaces ad-hoc
  `shadow-xl` / `shadow-2xl`.
- Accessibility: focus rings, reduced-motion, and ≥4.5:1 body contrast hold in all five
  languages regardless of palette.

## Motion

`/home6`…`/home10` share two motion systems:

- **Ambient** (`.anim-aurora`, `.anim-marquee`, `.anim-orbit`, `.anim-orbit-reverse`,
  `.anim-caret`) — plain CSS keyframes in `globals.css`. Time-based, no JS, works
  everywhere.
- **Scroll reveals** — `src/components/reveal.tsx` (`<Reveal>` and `<ScrollProgress>`),
  built on framer-motion. Native CSS `animation-timeline: view()` was tried first and
  rejected: it is Chromium-only, and these pages ship as sellable templates where "no
  motion at all in Safari/Firefox" is a defect rather than graceful degradation.

`<Reveal>` honours `prefers-reduced-motion` (renders the final state, no animation), and
a `@media (scripting: none)` rule forces `[data-reveal]` visible so a no-JS visitor never
sees blank sections.

## Chrome

`/home2`…`/home5` each ship a bespoke `HeaderN`/`FooterN`. The five newer variants share
one `ThemedHeader`/`ThemedFooter` (`src/components/themed-chrome.tsx`) driven by a
`ChromeTheme` object of Tailwind classes — the nav structure is identical across them, so
five more near-duplicate components would be pure copy-paste. Route lists live in
`src/lib/nav.ts` so the default chrome and the themed chrome cannot drift apart.

Because those pages render their own chrome, `Header.tsx` and `Footer.tsx` return `null`
for `/home6`…`/home10`.

## Known gap: the content routes

`Header.tsx` / `Footer.tsx` are shared chrome. They follow the **Stripe** language, because
`/` is the flagship and the chrome has to match its hero. The five home routes override this
with their own `HeaderN` / `FooterN` via `usePathname()`.

The content routes — `/calculators`, `/blog`, `/calendar`, `/library`, `/updates`,
`/license` — still use the original brand palette (`vivid-pink`, `electric-cyan`,
`navy-*`) for their own interiors, so they currently render brand-pink content under
Stripe-indigo chrome. That is a deliberate scope boundary, not an accident: those are not
landing pages. Resolve it by either porting their interiors to the `sp-*` tokens, or giving
them neutral chrome of their own.

## Adding a sixth home page

1. Pick a language from [awesome-design-md](https://github.com/VoltAgent/awesome-design-md)
   that does not overlap an existing one, and vendor its `DESIGN.md` into `design-md/`.
2. Add its palette to `@theme` under a new two-letter prefix.
3. Add one `.xx-display` utility.
4. Register the route in `src/components/Header.tsx` and `src/components/Footer.tsx` —
   both switch on `usePathname()` to serve the matching chrome.
5. Add a row to the table above.
