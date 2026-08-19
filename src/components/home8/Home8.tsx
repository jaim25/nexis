'use client';

import { useMemo, useState } from 'react';
import { ArrowRight, Terminal, Check } from 'lucide-react';
import { ThemedHeader, ThemedFooter, type ChromeTheme } from '@/components/themed-chrome';
import { Reveal } from '@/components/reveal';
import { incomeTaxNewRegime, incomeTaxOldRegime, formatINR } from '@/lib/calculators';
import { services, segments, faqs, complianceEvents, daysUntil, metrics } from '@/lib/ca';

/**
 * Warp language (see design-md/warp.md):
 * a dark *warm* canvas (#2b2622, not blue-black), bone-white ink, light display
 * type, vivid beams as the only saturated colour. Reads like a terminal someone
 * designed on purpose — which suits statutory data: due dates, reconciliation
 * counts and tax figures are exactly what a console is good at showing.
 */
const home8Theme: ChromeTheme = {
  bar: 'bg-wp-canvas/85 backdrop-blur-md border-b border-wp-line',
  logo: 'bg-wp-ink text-wp-canvas',
  wordmark: 'text-wp-ink',
  link: 'text-wp-body hover:text-wp-ink',
  linkActive: 'text-wp-ink font-medium',
  cta: 'bg-wp-ink text-wp-canvas hover:bg-wp-body-strong',
  panel: 'bg-wp-soft border border-wp-line shadow-2xl',
  panelItem: 'text-wp-body hover:bg-wp-canvas hover:text-wp-ink',
  panelItemActive: 'bg-wp-canvas text-wp-ink font-medium',
  footer: 'bg-wp-deep',
  footerHeading: 'text-wp-ink',
  footerText: 'text-wp-mute border-wp-line',
  footerLink: 'text-wp-body hover:text-wp-ink',
  display: 'wp-display',
  radius: 'rounded-lg',
};

const runbook = [
  { cmd: 'ama plan --regime auto', out: 'Compared both regimes · saved ₹1,24,800' },
  { cmd: 'ama gst reconcile --month 03', out: '412 invoices matched · 3 mismatches flagged' },
  { cmd: 'ama audit prep --fy 2026', out: 'Schedules drafted · 0 open items' },
  { cmd: 'ama file itr --review twice', out: 'Filed 19 days before deadline' },
];

export default function Home8() {
  return (
    <>
      <ThemedHeader theme={home8Theme} />

      <main className="bg-wp-canvas">
        {/* ---- hero ---- */}
        <section className="relative overflow-hidden px-5 pt-36 pb-24 md:px-8 md:pt-44 md:pb-28">
          <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
            <div className="anim-aurora absolute -top-32 -left-20 h-[520px] w-[520px] rounded-full bg-wp-beam-1/25 blur-[130px]" />
            <div className="anim-aurora absolute top-10 left-1/3 h-[480px] w-[480px] rounded-full bg-wp-beam-2/25 blur-[130px] [animation-delay:-6s]" />
            <div className="anim-aurora absolute -top-10 right-0 h-[440px] w-[440px] rounded-full bg-wp-beam-3/20 blur-[120px] [animation-delay:-12s]" />
          </div>

          <div className="relative mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-2">
            <div>
              <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-wp-line bg-wp-soft px-3.5 py-1.5 text-xs text-wp-body">
                <Terminal size={13} /> Chartered accountants · Roorkee
              </span>
              <h1 className="wp-display mb-6 text-[2.6rem] text-balance text-wp-ink sm:text-6xl lg:text-[4rem]">
                Run compliance like a system, not a scramble.
              </h1>
              <p className="mb-9 max-w-lg text-lg leading-relaxed text-wp-body">
                Income tax, GST, audit and ROC on a fixed monthly schedule &mdash; every filing
                reconciled against your books and reviewed twice before it leaves.
              </p>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-lg bg-wp-ink px-6 py-3 font-medium text-wp-canvas transition-colors hover:bg-wp-body-strong"
                >
                  Book a consultation <ArrowRight size={16} />
                </a>
                <a href="#regime" className="text-wp-body transition-colors hover:text-wp-ink">
                  Run the tax comparison
                </a>
              </div>
            </div>

            <div className="overflow-hidden rounded-xl border border-wp-line bg-wp-deep/80 backdrop-blur-sm">
              <div className="flex items-center gap-2 border-b border-wp-line bg-wp-soft/60 px-4 py-3">
                <span className="h-2.5 w-2.5 rounded-full bg-wp-beam-1/70" />
                <span className="h-2.5 w-2.5 rounded-full bg-wp-mute/40" />
                <span className="h-2.5 w-2.5 rounded-full bg-wp-mute/40" />
                <span className="ml-2 font-mono text-xs text-wp-mute">fy-2026 — runbook</span>
              </div>
              <div className="space-y-3.5 p-5 font-mono text-[13px] md:p-6">
                {runbook.map((r) => (
                  <div key={r.cmd}>
                    <div className="flex gap-2 text-wp-ink">
                      <span className="text-wp-beam-3">$</span>
                      <span>{r.cmd}</span>
                    </div>
                    <div className="mt-1 flex items-start gap-2 pl-4 text-wp-body">
                      <Check size={13} className="mt-0.5 shrink-0 text-wp-beam-2" />
                      <span>{r.out}</span>
                    </div>
                  </div>
                ))}
                <div className="flex gap-2 text-wp-ink">
                  <span className="text-wp-beam-3">$</span>
                  <span className="anim-caret inline-block h-4 w-2 bg-wp-ink align-middle" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ---- live regime comparison ---- */}
        <RegimeConsole />

        {/* ---- deadline queue ---- */}
        <section className="border-t border-wp-line px-5 py-24 md:px-8">
          <div className="mx-auto max-w-5xl">
            <Reveal className="mb-10">
              <h2 className="wp-display mb-3 text-3xl text-wp-ink md:text-4xl">Deadline queue.</h2>
              <p className="text-wp-body">Statutory dates we are tracking for clients right now.</p>
            </Reveal>

            <div className="overflow-hidden rounded-xl border border-wp-line">
              <div className="grid grid-cols-[5rem_1fr_5rem] gap-3 border-b border-wp-line bg-wp-soft/50 px-4 py-2.5 font-mono text-[11px] tracking-wider text-wp-mute uppercase md:grid-cols-[5rem_7rem_1fr_5rem]">
                <span>Tag</span>
                <span className="hidden md:block">Date</span>
                <span>Filing</span>
                <span className="text-right">Due</span>
              </div>
              {complianceEvents.map((e, i) => {
                const d = daysUntil(e.date);
                return (
                  <Reveal
                    key={`${e.title}-${e.date}`}
                    delay={i * 0.04}
                    className={`grid grid-cols-[5rem_1fr_5rem] items-center gap-3 px-4 py-4 font-mono text-[13px] transition-colors hover:bg-wp-soft/40 md:grid-cols-[5rem_7rem_1fr_5rem] ${
                      i > 0 ? 'border-t border-wp-line' : ''
                    }`}
                  >
                    <span className="text-wp-beam-3">{e.tag}</span>
                    <span className="tnum hidden text-wp-mute md:block">{e.date}</span>
                    <span className="min-w-0">
                      <span className="block truncate text-wp-ink">{e.title}</span>
                      <span className="block truncate text-xs text-wp-mute">{e.desc}</span>
                    </span>
                    <span
                      className={`tnum text-right ${d <= 7 ? 'text-wp-beam-1' : 'text-wp-body'}`}
                    >
                      {d < 0 ? '—' : `${d}d`}
                    </span>
                  </Reveal>
                );
              })}
            </div>

            <Reveal className="mt-5">
              <a
                href="/calendar"
                className="font-mono text-sm text-wp-beam-3 transition-colors hover:text-wp-ink"
              >
                → open the full calendar
              </a>
            </Reveal>
          </div>
        </section>

        {/* ---- capability rows ---- */}
        <section id="services" className="border-t border-wp-line px-5 py-24 md:px-8">
          <div className="mx-auto max-w-5xl">
            <Reveal>
              <h2 className="wp-display mb-12 text-3xl text-wp-ink md:text-4xl">
                Six things, done properly.
              </h2>
            </Reveal>
            <div className="divide-y divide-wp-line border-y border-wp-line">
              {services.map((s, i) => (
                <Reveal
                  key={s.code}
                  delay={i * 0.05}
                  className="group grid gap-3 px-2 py-7 transition-colors duration-300 hover:bg-wp-soft/50 md:grid-cols-[4rem_12rem_1fr] md:items-baseline md:px-4"
                >
                  <span className="tnum font-mono text-xs text-wp-mute">{s.code}</span>
                  <h3 className="wp-display text-xl text-wp-ink transition-transform duration-300 group-hover:translate-x-1">
                    {s.name}
                  </h3>
                  <div>
                    <p className="mb-2 leading-relaxed text-wp-body">{s.blurb}</p>
                    <p className="font-mono text-xs text-wp-mute">{s.items.join(' · ')}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ---- plans ---- */}
        <section className="border-t border-wp-line px-5 py-24 md:px-8">
          <div className="mx-auto max-w-5xl">
            <Reveal>
              <h2 className="wp-display mb-12 text-3xl text-wp-ink md:text-4xl">Engagements.</h2>
            </Reveal>
            <div className="grid gap-5 md:grid-cols-3">
              {segments.map((seg, i) => (
                <Reveal
                  key={seg.name}
                  as="article"
                  delay={i * 0.08}
                  className="rounded-xl border border-wp-line bg-wp-soft/40 p-7 transition-colors hover:border-wp-mute/50"
                >
                  <h3 className="wp-display mb-3 text-xl text-wp-ink">{seg.name}</h3>
                  <p className="mb-6 text-sm leading-relaxed text-wp-body">{seg.body}</p>
                  <div className="flex items-baseline gap-1.5 border-t border-wp-line pt-5 font-mono">
                    <span className="tnum text-2xl text-wp-beam-2">{seg.starting}</span>
                    <span className="text-xs text-wp-mute">{seg.unit}</span>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ---- metrics ---- */}
        <section className="border-t border-wp-line px-5 py-20 md:px-8">
          <dl className="mx-auto grid max-w-5xl grid-cols-2 gap-8 md:grid-cols-4">
            {[
              { v: metrics.clients, l: 'clients' },
              { v: metrics.filings, l: 'filings' },
              { v: metrics.onTime, l: 'on time' },
              { v: metrics.years, l: 'years' },
            ].map((m, i) => (
              <Reveal key={m.l} delay={i * 0.07}>
                <dt className="wp-display tnum text-4xl text-wp-ink md:text-5xl">{m.v}</dt>
                <dd className="mt-1 font-mono text-xs tracking-wider text-wp-mute uppercase">
                  {m.l}
                </dd>
              </Reveal>
            ))}
          </dl>
        </section>

        {/* ---- FAQ ---- */}
        <section className="border-t border-wp-line px-5 py-24 md:px-8">
          <div className="mx-auto max-w-3xl">
            <Reveal>
              <h2 className="wp-display mb-12 text-3xl text-wp-ink md:text-4xl">
                Common questions.
              </h2>
            </Reveal>
            <dl className="divide-y divide-wp-line border-y border-wp-line">
              {faqs.map((f, i) => (
                <Reveal key={f.q} delay={i * 0.05} className="py-6">
                  <dt className="wp-display mb-2 text-lg text-wp-ink">{f.q}</dt>
                  <dd className="leading-relaxed text-wp-body">{f.a}</dd>
                </Reveal>
              ))}
            </dl>
          </div>
        </section>

        {/* ---- closing ---- */}
        <section id="contact" className="relative overflow-hidden px-5 py-28 md:px-8">
          <div
            className="anim-aurora pointer-events-none absolute top-0 left-1/2 h-[400px] w-[700px] -translate-x-1/2 rounded-full bg-wp-beam-2/18 blur-[140px]"
            aria-hidden="true"
          />
          <div className="relative mx-auto max-w-2xl text-center">
            <h2 className="wp-display mb-6 text-3xl text-balance text-wp-ink md:text-5xl">
              Stop filing at midnight.
            </h2>
            <p className="mb-9 text-lg text-wp-body">
              One conversation is usually enough to see what your current setup is costing you.
            </p>
            <a
              href="tel:+917554293273"
              className="inline-flex items-center gap-2 rounded-lg bg-wp-ink px-7 py-3.5 font-medium text-wp-canvas transition-colors hover:bg-wp-body-strong"
            >
              Call +91 755 429 3273 <ArrowRight size={16} />
            </a>
          </div>
        </section>
      </main>

      <ThemedFooter theme={home8Theme} />
    </>
  );
}

/** The regime comparison rendered as console output. */
function RegimeConsole() {
  const [income, setIncome] = useState(12_00_000);
  const [deductions, setDeductions] = useState(1_50_000);

  const nu = useMemo(() => incomeTaxNewRegime(income, true), [income]);
  const old = useMemo(() => incomeTaxOldRegime(income, deductions, true), [income, deductions]);
  const newWins = nu.totalTax <= old.totalTax;

  return (
    <section id="regime" className="border-t border-wp-line px-5 py-24 md:px-8">
      <div className="mx-auto max-w-4xl">
        <Reveal className="mb-10">
          <h2 className="wp-display mb-3 text-3xl text-wp-ink md:text-4xl">
            Which regime is cheaper?
          </h2>
          <p className="text-wp-body">The calculation we run before every return.</p>
        </Reveal>

        <Reveal className="overflow-hidden rounded-xl border border-wp-line bg-wp-deep/70">
          <div className="grid gap-6 border-b border-wp-line p-6 md:grid-cols-2">
            <label className="block">
              <span className="mb-2 flex items-baseline justify-between font-mono text-xs">
                <span className="text-wp-mute">--income</span>
                <span className="tnum text-wp-ink">₹{formatINR(income)}</span>
              </span>
              <input
                type="range"
                min={3_00_000}
                max={50_00_000}
                step={50_000}
                value={income}
                onChange={(e) => setIncome(Number(e.target.value))}
                className="w-full cursor-pointer accent-wp-beam-2"
                aria-label="Annual gross income"
              />
            </label>
            <label className="block">
              <span className="mb-2 flex items-baseline justify-between font-mono text-xs">
                <span className="text-wp-mute">--deductions</span>
                <span className="tnum text-wp-ink">₹{formatINR(deductions)}</span>
              </span>
              <input
                type="range"
                min={0}
                max={5_00_000}
                step={25_000}
                value={deductions}
                onChange={(e) => setDeductions(Number(e.target.value))}
                className="w-full cursor-pointer accent-wp-beam-2"
                aria-label="Old regime deductions"
              />
            </label>
          </div>

          <div className="space-y-2 p-6 font-mono text-[13px]">
            <div className="flex justify-between text-wp-body">
              <span>new_regime.tax</span>
              <span className={`tnum ${newWins ? 'text-wp-beam-2' : 'text-wp-ink'}`}>
                ₹{formatINR(nu.totalTax)}
              </span>
            </div>
            <div className="flex justify-between text-wp-body">
              <span>old_regime.tax</span>
              <span className={`tnum ${!newWins ? 'text-wp-beam-2' : 'text-wp-ink'}`}>
                ₹{formatINR(old.totalTax)}
              </span>
            </div>
            <div className="flex justify-between border-t border-wp-line pt-3 text-wp-ink">
              <span>→ cheaper</span>
              <span className="text-wp-beam-2">
                {newWins ? 'new' : 'old'} · saves ₹{formatINR(Math.abs(old.totalTax - nu.totalTax))}
              </span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
