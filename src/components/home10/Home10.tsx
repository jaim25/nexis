'use client';

import { useMemo, useState } from 'react';
import Image from 'next/image';
import { ArrowRight, ArrowUpRight, Plus, Minus } from 'lucide-react';
import { ThemedHeader, ThemedFooter, type ChromeTheme } from '@/components/themed-chrome';
import { Reveal } from '@/components/reveal';
import { incomeTaxNewRegime, incomeTaxOldRegime, formatINR } from '@/lib/calculators';
import {
  services as serviceLines,
  segments,
  faqs,
  complianceEvents,
  daysUntil,
  metrics,
} from '@/lib/ca';

/**
 * Mastercard language (see design-md/mastercard.md):
 * a warm putty-cream canvas (never white), extreme radii (40px / 99px / 1000px),
 * circular portraits with traced orange orbital arcs, and ghost watermark
 * headlines set cream-on-cream behind the circles.
 *
 * Motion: two counter-rotating orbit rings, a continuous marquee band, and
 * satellite CTAs that ride the circle.
 */
const home10Theme: ChromeTheme = {
  bar: 'bg-mc-white/90 backdrop-blur-md border-b border-mc-line',
  logo: 'bg-mc-ink text-mc-white',
  wordmark: 'text-mc-ink',
  link: 'text-mc-body hover:text-mc-ink',
  linkActive: 'text-mc-orange font-medium',
  cta: 'bg-mc-ink text-mc-white hover:bg-mc-clay',
  panel: 'bg-mc-white border border-mc-line shadow-xl',
  panelItem: 'text-mc-body hover:bg-mc-canvas',
  panelItemActive: 'bg-mc-canvas text-mc-orange font-medium',
  footer: 'bg-mc-ink',
  footerHeading: 'text-mc-white',
  footerText: 'text-mc-white/55 border-white/10',
  footerLink: 'text-mc-orange-light hover:text-mc-white',
  display: 'mc-display',
  radius: 'rounded-full',
};

const marquee = [
  'Income tax',
  'GST returns',
  'Statutory audit',
  'Incorporation',
  'ROC filings',
  'Capital gains',
  'ESOP advisory',
  'Due diligence',
];

const services = [
  {
    tint: 'bg-mc-orange',
    label: 'Plan',
    title: 'Tax that is decided, not discovered',
    body: 'Regime modelling and advance-tax scheduling done in April, not the week the deadline lands.',
  },
  {
    tint: 'bg-mc-ink',
    label: 'Protect',
    title: 'Filings reviewed twice, always',
    body: 'GST reconciliation against your ledgers with mismatch reports you can act on before submission.',
  },
  {
    tint: 'bg-mc-clay',
    label: 'Grow',
    title: 'Structure built for the next round',
    body: 'Incorporation, ESOP pools and DPIIT registration set up so diligence never stalls the raise.',
  },
];

export default function Home10() {
  return (
    <>
      <ThemedHeader theme={home10Theme} />

      <main className="bg-mc-canvas">
        {/* ---- hero: circular portrait inside counter-rotating orbits ---- */}
        <section className="relative overflow-hidden px-5 pt-36 pb-20 md:px-8 md:pt-44">
          {/* ghost watermark, cream on cream */}
          <span
            aria-hidden="true"
            className="mc-display pointer-events-none absolute top-40 -left-6 text-[7rem] whitespace-nowrap text-mc-ink/[0.04] select-none md:text-[13rem]"
          >
            Accountable
          </span>

          <div className="relative mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">
            <div>
              <span className="mb-6 inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-mc-orange uppercase">
                <span className="h-1.5 w-1.5 rounded-full bg-mc-orange" />
                Chartered accountants &middot; Roorkee
              </span>
              <h1 className="mc-display mb-7 text-[2.7rem] text-balance text-mc-ink sm:text-6xl lg:text-[4.3rem]">
                Money moves. We keep it accountable.
              </h1>
              <p className="mb-9 max-w-lg text-lg leading-relaxed text-mc-body">
                Tax, GST, audit and corporate advisory for businesses that would rather grow than
                reconcile spreadsheets at midnight.
              </p>
              <div className="flex flex-wrap items-center gap-4">
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-[99px] bg-mc-ink px-7 py-4 font-medium text-mc-white transition-colors hover:bg-mc-clay"
                >
                  Book a consultation <ArrowRight size={16} />
                </a>
                <a
                  href="/calculators"
                  className="inline-flex items-center gap-2 rounded-[99px] border border-mc-ink/20 bg-mc-white px-7 py-4 font-medium text-mc-ink transition-colors hover:border-mc-ink"
                >
                  Try the calculators
                </a>
              </div>
            </div>

            {/* orbit system */}
            <div className="relative mx-auto aspect-square w-full max-w-[26rem]">
              <div
                className="anim-orbit absolute inset-0 rounded-full border border-dashed border-mc-orange/40"
                aria-hidden="true"
              >
                <span className="absolute -top-2 left-1/2 h-4 w-4 -translate-x-1/2 rounded-full bg-mc-orange" />
              </div>
              <div
                className="anim-orbit-reverse absolute inset-8 rounded-full border border-mc-clay/25"
                aria-hidden="true"
              >
                <span className="absolute top-1/2 -right-1.5 h-3 w-3 -translate-y-1/2 rounded-full bg-mc-orange-light" />
              </div>

              <div className="absolute inset-[4.5rem] overflow-hidden rounded-full">
                <Image
                  src="/images/hero-portrait.jpg"
                  alt="Agrawal Mathur &amp; Associates chartered accountant"
                  fill
                  priority
                  className="object-cover object-center"
                />
              </div>

              {/* satellite CTA riding the circle */}
              <a
                href="#services"
                className="absolute right-2 bottom-8 flex h-24 w-24 flex-col items-center justify-center rounded-full bg-mc-white text-center text-[11px] font-semibold text-mc-ink transition-transform duration-300 hover:scale-105"
              >
                <ArrowUpRight size={18} className="mb-1 text-mc-orange" />
                See services
              </a>
            </div>
          </div>
        </section>

        {/* ---- marquee band ---- */}
        <section className="overflow-hidden border-y border-mc-line bg-mc-lifted py-6">
          <div className="anim-marquee flex w-max gap-10 whitespace-nowrap">
            {[...marquee, ...marquee].map((m, i) => (
              <span
                key={`${m}-${i}`}
                className="mc-display flex items-center gap-10 text-2xl text-mc-ink/70 md:text-3xl"
              >
                {m}
                <span className="h-2 w-2 rounded-full bg-mc-orange" />
              </span>
            ))}
          </div>
        </section>

        {/* ---- service circles ---- */}
        <section id="services" className="px-5 py-24 md:px-8 md:py-32">
          <div className="mx-auto max-w-7xl">
            <h2 className="mc-display mb-16 max-w-2xl text-3xl text-mc-ink md:text-5xl">
              Three jobs, in the order they matter.
            </h2>

            <div className="grid gap-8 md:grid-cols-3">
              {services.map((s, i) => (
                <Reveal key={s.label} as="article" delay={i * 0.1} className="group">
                  <div
                    className={`mb-6 flex h-32 w-32 items-center justify-center rounded-full ${s.tint} transition-transform duration-500 group-hover:scale-105`}
                  >
                    <span className="mc-display text-lg text-mc-white">{s.label}</span>
                  </div>
                  <h3 className="mc-display mb-3 text-2xl text-mc-ink">{s.title}</h3>
                  <p className="leading-relaxed text-mc-body">{s.body}</p>
                </Reveal>
              ))}
            </div>

            {/* the six statutory service lines, as pill rows */}
            <div className="mt-20 border-t border-mc-line pt-16">
              <Reveal>
                <h3 className="mc-display mb-10 text-2xl text-mc-ink md:text-3xl">
                  Everything we file for you.
                </h3>
              </Reveal>
              <div className="grid gap-4 md:grid-cols-2">
                {serviceLines.map((s, i) => (
                  <Reveal
                    key={s.code}
                    delay={i * 0.05}
                    className="group flex gap-5 rounded-[2rem] bg-mc-lifted p-6 transition-colors hover:bg-mc-white md:p-7"
                  >
                    <span className="mc-display tnum shrink-0 text-mc-orange">{s.code}</span>
                    <div>
                      <h4 className="mc-display mb-1.5 text-xl text-mc-ink">{s.name}</h4>
                      <p className="mb-3 leading-relaxed text-mc-body">{s.blurb}</p>
                      <p className="text-sm text-mc-muted">{s.items.join(' · ')}</p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ---- regime estimator, inside a circle-led band ---- */}
        <RegimeDial />

        {/* ---- deadlines ---- */}
        <section className="px-5 pb-24 md:px-8">
          <div className="mx-auto max-w-4xl rounded-[2.5rem] bg-mc-lifted p-8 md:p-12">
            <Reveal>
              <h2 className="mc-display mb-2 text-3xl text-mc-ink md:text-4xl">
                What is due next.
              </h2>
              <p className="mb-9 text-mc-body">We track these dates so you never chase them.</p>
            </Reveal>

            <div className="space-y-3">
              {complianceEvents.map((e, i) => {
                const d = daysUntil(e.date);
                return (
                  <Reveal
                    key={`${e.title}-${e.date}`}
                    delay={i * 0.04}
                    className="flex items-center gap-4 rounded-[99px] bg-mc-canvas px-6 py-4 transition-colors hover:bg-mc-white"
                  >
                    <span className="w-16 shrink-0 text-xs font-semibold tracking-wider text-mc-orange">
                      {e.tag}
                    </span>
                    <span className="min-w-0 flex-1 truncate text-mc-ink">{e.title}</span>
                    <span
                      className={`tnum shrink-0 text-sm ${d <= 7 ? 'text-mc-orange' : 'text-mc-muted'}`}
                    >
                      {d < 0 ? '—' : `${d} days`}
                    </span>
                  </Reveal>
                );
              })}
            </div>

            <Reveal className="mt-7">
              <a
                href="/calendar"
                className="inline-flex items-center gap-2 font-medium text-mc-orange hover:underline"
              >
                Full compliance calendar <ArrowRight size={15} />
              </a>
            </Reveal>
          </div>
        </section>

        {/* ---- engagements ---- */}
        <section className="px-5 pb-24 md:px-8">
          <div className="mx-auto max-w-7xl">
            <Reveal>
              <h2 className="mc-display mb-12 max-w-2xl text-3xl text-mc-ink md:text-5xl">
                Built for how you actually operate.
              </h2>
            </Reveal>
            <div className="grid gap-6 md:grid-cols-3">
              {segments.map((seg, i) => (
                <Reveal
                  key={seg.name}
                  as="article"
                  delay={i * 0.08}
                  className="rounded-[2rem] bg-mc-lifted p-8 transition-transform duration-300 hover:-translate-y-1.5"
                >
                  <h3 className="mc-display mb-3 text-xl text-mc-ink">{seg.name}</h3>
                  <p className="mb-7 leading-relaxed text-mc-body">{seg.body}</p>
                  <div className="flex items-baseline gap-2 border-t border-mc-line pt-5">
                    <span className="text-sm text-mc-muted">from</span>
                    <span className="mc-display tnum text-2xl text-mc-orange">{seg.starting}</span>
                    <span className="text-sm text-mc-muted">{seg.unit}</span>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ---- metrics on ink ---- */}
        <section className="mx-5 mb-24 rounded-[2.5rem] bg-mc-ink px-6 py-16 md:mx-8 md:px-12">
          <dl className="mx-auto grid max-w-5xl grid-cols-2 gap-10 md:grid-cols-4">
            {[
              { v: metrics.clients, l: 'Clients served' },
              { v: metrics.filings, l: 'Filings completed' },
              { v: metrics.onTime, l: 'Filed on time' },
              { v: metrics.years, l: 'Years in practice' },
            ].map((m, i) => (
              <Reveal key={m.l} delay={i * 0.08}>
                <dt className="mc-display tnum text-4xl text-mc-white md:text-5xl">{m.v}</dt>
                <dd className="mt-2 text-sm text-mc-white/60">{m.l}</dd>
              </Reveal>
            ))}
          </dl>
        </section>

        {/* ---- FAQ ---- */}
        <Faq />

        {/* ---- closing on lifted cream ---- */}
        <section
          id="contact"
          className="mx-5 mb-20 rounded-[2.5rem] bg-mc-lifted px-6 py-20 text-center md:mx-8 md:px-8"
        >
          <h2 className="mc-display mx-auto mb-6 max-w-2xl text-3xl text-balance text-mc-ink md:text-5xl">
            Let&rsquo;s make the next financial year boring.
          </h2>
          <a
            href="tel:+917554293273"
            className="inline-flex items-center gap-2 rounded-[99px] bg-mc-orange px-7 py-4 font-medium text-mc-white transition-colors hover:bg-mc-clay"
          >
            Call +91 755 429 3273 <ArrowRight size={16} />
          </a>
        </section>
      </main>

      <ThemedFooter theme={home10Theme} />
    </>
  );
}

/** The regime comparison as two facing circles — the page's core motif. */
function RegimeDial() {
  const [income, setIncome] = useState(12_00_000);
  const nu = useMemo(() => incomeTaxNewRegime(income, true), [income]);
  const old = useMemo(() => incomeTaxOldRegime(income, 1_50_000, true), [income]);
  const newWins = nu.totalTax <= old.totalTax;

  return (
    <section id="regime" className="px-5 pb-24 md:px-8">
      <div className="mx-auto max-w-5xl">
        <Reveal>
          <h2 className="mc-display mb-2 text-3xl text-mc-ink md:text-5xl">
            Which regime is cheaper for you?
          </h2>
          <p className="mb-12 max-w-xl text-mc-body">
            The same computation we run before filing your return.
          </p>
        </Reveal>

        <Reveal className="rounded-[2.5rem] bg-mc-lifted p-8 md:p-12">
          <label className="mx-auto mb-12 block max-w-lg">
            <span className="mb-3 flex items-baseline justify-between">
              <span className="text-sm text-mc-muted">Annual gross income</span>
              <span className="tnum text-lg text-mc-ink">&#8377;{formatINR(income)}</span>
            </span>
            <input
              type="range"
              min={3_00_000}
              max={50_00_000}
              step={50_000}
              value={income}
              onChange={(e) => setIncome(Number(e.target.value))}
              className="w-full cursor-pointer accent-mc-orange"
              aria-label="Annual gross income"
            />
          </label>

          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-14">
            <RegimeCircle label="New regime" amount={nu.totalTax} best={newWins} />
            <RegimeCircle label="Old regime" amount={old.totalTax} best={!newWins} />
          </div>

          <p className="mt-10 text-center text-mc-body">
            The <span className="text-mc-ink">{newWins ? 'new' : 'old'} regime</span> saves you{' '}
            <span className="tnum text-mc-orange">
              &#8377;{formatINR(Math.abs(old.totalTax - nu.totalTax))}
            </span>{' '}
            this year.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

function RegimeCircle({ label, amount, best }: { label: string; amount: number; best: boolean }) {
  return (
    <div
      className={`flex h-48 w-48 flex-col items-center justify-center rounded-full text-center transition-transform duration-500 md:h-56 md:w-56 ${
        best ? 'bg-mc-orange text-mc-white' : 'border border-mc-line bg-mc-canvas text-mc-ink'
      }`}
    >
      <span
        className={`mb-1 text-xs tracking-wider uppercase ${best ? 'text-mc-white/75' : 'text-mc-muted'}`}
      >
        {label}
      </span>
      <span className="mc-display tnum text-2xl md:text-3xl">&#8377;{formatINR(amount)}</span>
      {best && <span className="mt-1 text-[11px] tracking-wide uppercase">cheaper</span>}
    </div>
  );
}

function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="px-5 pb-24 md:px-8">
      <div className="mx-auto max-w-3xl">
        <Reveal>
          <h2 className="mc-display mb-10 text-3xl text-mc-ink md:text-5xl">
            Questions, answered.
          </h2>
        </Reveal>
        <div className="space-y-3">
          {faqs.map((f, i) => (
            <Reveal
              key={f.q}
              delay={i * 0.05}
              className="overflow-hidden rounded-[2rem] bg-mc-lifted"
            >
              <button
                type="button"
                onClick={() => setOpen(open === i ? null : i)}
                aria-expanded={open === i}
                className="flex w-full items-center justify-between gap-4 px-7 py-5 text-left"
              >
                <span className="mc-display text-lg text-mc-ink">{f.q}</span>
                {open === i ? (
                  <Minus size={18} className="shrink-0 text-mc-orange" />
                ) : (
                  <Plus size={18} className="shrink-0 text-mc-orange" />
                )}
              </button>
              {open === i && <p className="px-7 pb-6 leading-relaxed text-mc-body">{f.a}</p>}
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
