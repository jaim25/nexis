'use client';

import { useMemo, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { ThemedHeader, ThemedFooter, type ChromeTheme } from '@/components/themed-chrome';
import { Reveal } from '@/components/reveal';
import { incomeTaxNewRegime, incomeTaxOldRegime, formatINR } from '@/lib/calculators';
import {
  services,
  segments,
  faqs,
  complianceEvents,
  daysUntil,
  metrics,
  credentials,
} from '@/lib/ca';

/**
 * IBM Carbon language (see design-md/ibm.md):
 * a strict grid, IBM Plex at weight 300, Blue 60 as the only accent, square
 * corners everywhere. Structure is the design — which is why the statutory
 * content here is presented as real tables and grid cells rather than cards.
 *
 * Motion: rules draw themselves in, cells wipe open with a clip path, and
 * hover fills a cell with blue rather than lifting it.
 */
const home9Theme: ChromeTheme = {
  bar: 'bg-ib-canvas/95 backdrop-blur-sm border-b border-ib-line',
  logo: 'bg-ib-primary text-white',
  wordmark: 'text-ib-ink',
  link: 'text-ib-ink-muted hover:text-ib-ink',
  linkActive: 'text-ib-primary font-medium',
  cta: 'bg-ib-primary text-white hover:bg-ib-blue-60',
  panel: 'bg-ib-canvas border border-ib-line shadow-lg',
  panelItem: 'text-ib-ink-muted hover:bg-ib-s1',
  panelItemActive: 'bg-ib-s1 text-ib-primary font-medium',
  footer: 'bg-ib-inverse',
  footerHeading: 'text-white',
  footerText: 'text-ib-inverse-ink-muted border-ib-inverse-s1',
  footerLink: 'text-ib-inverse-ink-muted hover:text-white',
  display: 'ib-display',
  radius: 'rounded-none',
};

export default function Home9() {
  return (
    <>
      <ThemedHeader theme={home9Theme} />

      <main className="bg-ib-canvas">
        {/* ---- hero on a visible column grid ---- */}
        <section className="relative overflow-hidden px-5 pt-36 pb-20 md:px-8 md:pt-44">
          <div
            className="pointer-events-none absolute inset-0 mx-auto grid max-w-7xl grid-cols-4 md:grid-cols-8"
            aria-hidden="true"
          >
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="border-l border-ib-line/70 last:border-r" />
            ))}
          </div>

          <div className="relative mx-auto max-w-7xl">
            <p className="mb-6 font-mono text-xs tracking-wider text-ib-primary uppercase">
              Agrawal Mathur &amp; Associates &middot; Chartered Accountants
            </p>
            <h1 className="ib-display max-w-4xl text-[2.6rem] text-balance text-ib-ink sm:text-6xl lg:text-[4.5rem]">
              Statutory compliance, delivered as infrastructure.
            </h1>

            <Reveal variant="line" className="mt-10 h-px w-full bg-ib-ink">
              <span className="sr-only" />
            </Reveal>

            <div className="mt-10 grid gap-10 md:grid-cols-12">
              <p className="text-lg leading-relaxed text-ib-ink-muted md:col-span-6">
                Income tax, GST, audit and company law for organisations that treat filing dates as
                operational commitments rather than annual emergencies.
              </p>
              <div className="flex flex-wrap items-start gap-4 md:col-span-6 md:justify-end">
                <a
                  href="#contact"
                  className="inline-flex items-center gap-3 bg-ib-primary px-6 py-4 text-[15px] text-white transition-colors hover:bg-ib-blue-60"
                >
                  Book a consultation <ArrowRight size={16} />
                </a>
                <a
                  href="#regime"
                  className="inline-flex items-center gap-3 border border-ib-ink px-6 py-4 text-[15px] text-ib-ink transition-colors hover:bg-ib-s1"
                >
                  Compare tax regimes
                </a>
              </div>
            </div>

            <ul className="mt-12 flex flex-wrap gap-x-8 gap-y-2 border-t border-ib-line pt-6">
              {credentials.map((c) => (
                <li key={c} className="font-mono text-xs text-ib-ink-subtle">
                  {c}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ---- regime comparison as a data table ---- */}
        <RegimeTable />

        {/* ---- service grid ---- */}
        <section id="services" className="px-5 py-24 md:px-8">
          <div className="mx-auto max-w-7xl">
            <Reveal>
              <h2 className="ib-display mb-3 text-3xl text-ib-ink md:text-4xl">Service lines</h2>
              <p className="mb-12 max-w-xl text-ib-ink-muted">
                Six practices, one engagement letter, one point of contact.
              </p>
            </Reveal>

            <div className="grid gap-px bg-ib-line sm:grid-cols-2 lg:grid-cols-3">
              {services.map((s, i) => (
                <Reveal
                  key={s.code}
                  as="article"
                  variant="clip"
                  delay={i * 0.06}
                  className="group bg-ib-canvas p-8 transition-colors duration-200 hover:bg-ib-primary md:p-10"
                >
                  <span className="tnum mb-6 block font-mono text-xs text-ib-ink-subtle transition-colors group-hover:text-white/70">
                    {s.code}
                  </span>
                  <h3 className="ib-display mb-3 text-2xl text-ib-ink transition-colors group-hover:text-white">
                    {s.name}
                  </h3>
                  <p className="mb-5 leading-relaxed text-ib-ink-muted transition-colors group-hover:text-white/85">
                    {s.blurb}
                  </p>
                  <ul className="space-y-1 border-t border-ib-line pt-4 transition-colors group-hover:border-white/25">
                    {s.items.map((it) => (
                      <li
                        key={it}
                        className="font-mono text-xs text-ib-ink-subtle transition-colors group-hover:text-white/70"
                      >
                        {it}
                      </li>
                    ))}
                  </ul>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ---- statutory calendar table ---- */}
        <section className="bg-ib-s1 px-5 py-24 md:px-8">
          <div className="mx-auto max-w-5xl">
            <Reveal>
              <h2 className="ib-display mb-3 text-3xl text-ib-ink md:text-4xl">
                Statutory calendar
              </h2>
              <p className="mb-10 text-ib-ink-muted">
                Next filings across GST, TDS, payroll and tax.
              </p>
            </Reveal>

            <div className="border border-ib-line bg-ib-canvas">
              <div className="grid grid-cols-[4rem_1fr_4rem] gap-4 border-b border-ib-ink bg-ib-canvas px-5 py-3 font-mono text-[11px] tracking-wider text-ib-ink uppercase md:grid-cols-[5rem_7rem_1fr_5rem]">
                <span>Tag</span>
                <span className="hidden md:block">Date</span>
                <span>Filing</span>
                <span className="text-right">Due in</span>
              </div>
              {complianceEvents.map((e, i) => {
                const d = daysUntil(e.date);
                return (
                  <Reveal
                    key={`${e.title}-${e.date}`}
                    delay={i * 0.04}
                    className={`grid grid-cols-[4rem_1fr_4rem] items-center gap-4 px-5 py-4 transition-colors hover:bg-ib-s1 md:grid-cols-[5rem_7rem_1fr_5rem] ${
                      i > 0 ? 'border-t border-ib-line' : ''
                    }`}
                  >
                    <span className="font-mono text-xs text-ib-primary">{e.tag}</span>
                    <span className="tnum hidden font-mono text-xs text-ib-ink-subtle md:block">
                      {e.date}
                    </span>
                    <span className="min-w-0">
                      <span className="block truncate text-ib-ink">{e.title}</span>
                      <span className="block truncate text-sm text-ib-ink-subtle">{e.desc}</span>
                    </span>
                    <span
                      className={`tnum text-right font-mono text-sm ${
                        d <= 7 ? 'text-ib-primary' : 'text-ib-ink-muted'
                      }`}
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
                className="inline-flex items-center gap-2 text-[15px] text-ib-primary hover:underline"
              >
                Full compliance calendar <ArrowRight size={15} />
              </a>
            </Reveal>
          </div>
        </section>

        {/* ---- engagement grid ---- */}
        <section className="px-5 py-24 md:px-8">
          <div className="mx-auto max-w-7xl">
            <Reveal>
              <h2 className="ib-display mb-12 text-3xl text-ib-ink md:text-4xl">
                Engagement models
              </h2>
            </Reveal>
            <div className="grid gap-px bg-ib-line md:grid-cols-3">
              {segments.map((seg, i) => (
                <Reveal
                  key={seg.name}
                  as="article"
                  delay={i * 0.08}
                  className="bg-ib-canvas p-8 md:p-10"
                >
                  <h3 className="ib-display mb-3 text-2xl text-ib-ink">{seg.name}</h3>
                  <p className="mb-8 leading-relaxed text-ib-ink-muted">{seg.body}</p>
                  <div className="flex items-baseline gap-2 border-t border-ib-line pt-5">
                    <span className="ib-display tnum text-3xl text-ib-primary">{seg.starting}</span>
                    <span className="font-mono text-xs text-ib-ink-subtle">{seg.unit}</span>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ---- inverse metric band ---- */}
        <section className="bg-ib-inverse px-5 py-20 md:px-8">
          <dl className="mx-auto grid max-w-7xl gap-px bg-ib-inverse-s1 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { v: metrics.clients, l: 'Clients served' },
              { v: metrics.filings, l: 'Filings completed' },
              { v: metrics.onTime, l: 'Filed on time' },
              { v: metrics.years, l: 'Years in practice' },
            ].map((m, i) => (
              <Reveal key={m.l} delay={i * 0.08} className="bg-ib-inverse p-8">
                <dt className="ib-display tnum text-4xl text-white md:text-5xl">{m.v}</dt>
                <dd className="mt-2 text-sm text-ib-inverse-ink-muted">{m.l}</dd>
              </Reveal>
            ))}
          </dl>
        </section>

        {/* ---- FAQ ---- */}
        <section className="px-5 py-24 md:px-8">
          <div className="mx-auto max-w-4xl">
            <Reveal>
              <h2 className="ib-display mb-12 text-3xl text-ib-ink md:text-4xl">
                Frequently asked
              </h2>
            </Reveal>
            <dl className="border-t border-ib-ink">
              {faqs.map((f, i) => (
                <Reveal
                  key={f.q}
                  delay={i * 0.05}
                  className="grid gap-4 border-b border-ib-line py-7 md:grid-cols-12"
                >
                  <dt className="ib-display text-lg text-ib-ink md:col-span-5">{f.q}</dt>
                  <dd className="leading-relaxed text-ib-ink-muted md:col-span-7">{f.a}</dd>
                </Reveal>
              ))}
            </dl>
          </div>
        </section>

        {/* ---- closing ---- */}
        <section id="contact" className="px-5 py-24 md:px-8 md:py-28">
          <div className="mx-auto max-w-7xl">
            <Reveal variant="line" className="mb-10 h-0.5 w-full bg-ib-primary">
              <span className="sr-only" />
            </Reveal>
            <div className="grid gap-8 md:grid-cols-12 md:items-end">
              <h2 className="ib-display text-3xl text-balance text-ib-ink md:col-span-7 md:text-5xl">
                Bring us your next filing deadline.
              </h2>
              <div className="md:col-span-5 md:text-right">
                <a
                  href="tel:+917554293273"
                  className="inline-flex items-center gap-3 bg-ib-primary px-7 py-4 text-white transition-colors hover:bg-ib-blue-60"
                >
                  Call +91 755 429 3273 <ArrowRight size={16} />
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <ThemedFooter theme={home9Theme} />
    </>
  );
}

/** Carbon renders comparisons as data tables, not cards. */
function RegimeTable() {
  const [income, setIncome] = useState(12_00_000);
  const [deductions, setDeductions] = useState(1_50_000);

  const nu = useMemo(() => incomeTaxNewRegime(income, true), [income]);
  const old = useMemo(() => incomeTaxOldRegime(income, deductions, true), [income, deductions]);
  const newWins = nu.totalTax <= old.totalTax;

  const rows = [
    { label: 'Gross income', a: income, b: income },
    { label: 'Deductions applied', a: 0, b: deductions },
    { label: 'Taxable income', a: nu.taxableIncome, b: old.taxableIncome },
    { label: 'Tax payable', a: nu.totalTax, b: old.totalTax, strong: true },
  ];

  return (
    <section id="regime" className="bg-ib-s1 px-5 py-24 md:px-8">
      <div className="mx-auto max-w-5xl">
        <Reveal>
          <h2 className="ib-display mb-3 text-3xl text-ib-ink md:text-4xl">Regime comparison</h2>
          <p className="mb-10 max-w-xl text-ib-ink-muted">
            The computation we run before filing. Adjust the inputs.
          </p>
        </Reveal>

        <Reveal className="border border-ib-line bg-ib-canvas">
          <div className="grid gap-6 border-b border-ib-line p-6 md:grid-cols-2 md:p-8">
            <label className="block">
              <span className="mb-2 flex items-baseline justify-between">
                <span className="font-mono text-xs tracking-wider text-ib-ink-subtle uppercase">
                  Gross income
                </span>
                <span className="tnum text-ib-ink">&#8377;{formatINR(income)}</span>
              </span>
              <input
                type="range"
                min={3_00_000}
                max={50_00_000}
                step={50_000}
                value={income}
                onChange={(e) => setIncome(Number(e.target.value))}
                className="w-full cursor-pointer accent-ib-primary"
                aria-label="Annual gross income"
              />
            </label>
            <label className="block">
              <span className="mb-2 flex items-baseline justify-between">
                <span className="font-mono text-xs tracking-wider text-ib-ink-subtle uppercase">
                  Deductions
                </span>
                <span className="tnum text-ib-ink">&#8377;{formatINR(deductions)}</span>
              </span>
              <input
                type="range"
                min={0}
                max={5_00_000}
                step={25_000}
                value={deductions}
                onChange={(e) => setDeductions(Number(e.target.value))}
                className="w-full cursor-pointer accent-ib-primary"
                aria-label="Old regime deductions"
              />
            </label>
          </div>

          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-ib-ink">
                <th className="px-6 py-3 font-mono text-[11px] tracking-wider text-ib-ink uppercase">
                  Line
                </th>
                <th className="px-6 py-3 text-right font-mono text-[11px] tracking-wider text-ib-ink uppercase">
                  New regime {newWins && <span className="text-ib-primary">·best</span>}
                </th>
                <th className="px-6 py-3 text-right font-mono text-[11px] tracking-wider text-ib-ink uppercase">
                  Old regime {!newWins && <span className="text-ib-primary">·best</span>}
                </th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.label} className="border-b border-ib-line last:border-0">
                  <td className="px-6 py-3.5 text-sm text-ib-ink-muted">{r.label}</td>
                  <td
                    className={`tnum px-6 py-3.5 text-right text-sm ${
                      r.strong && newWins ? 'font-medium text-ib-primary' : 'text-ib-ink'
                    }`}
                  >
                    &#8377;{formatINR(r.a)}
                  </td>
                  <td
                    className={`tnum px-6 py-3.5 text-right text-sm ${
                      r.strong && !newWins ? 'font-medium text-ib-primary' : 'text-ib-ink'
                    }`}
                  >
                    &#8377;{formatINR(r.b)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <p className="border-t border-ib-line px-6 py-4 text-sm text-ib-ink-muted">
            The <span className="text-ib-ink">{newWins ? 'new' : 'old'} regime</span> saves{' '}
            <span className="tnum text-ib-ink">
              &#8377;{formatINR(Math.abs(old.totalTax - nu.totalTax))}
            </span>{' '}
            at these inputs.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
