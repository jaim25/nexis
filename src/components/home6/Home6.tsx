'use client';

import { useMemo, useRef, useState } from 'react';
import Image from 'next/image';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, ChevronRight, Plus, Minus } from 'lucide-react';
import { ThemedHeader, ThemedFooter, type ChromeTheme } from '@/components/themed-chrome';
import { Reveal, ScrollProgress } from '@/components/reveal';
import { incomeTaxNewRegime, incomeTaxOldRegime, formatINR } from '@/lib/calculators';
import { services, segments, faqs, complianceEvents, daysUntil, metrics } from '@/lib/ca';

/**
 * Apple language (see design-md/apple.md):
 * a museum-gallery marketing page — edge-to-edge bands alternating white and
 * true black, SF-class semibold display, a single Action Blue for anything
 * interactive, and a tech-spec table where the argument needs numbers.
 *
 * Motion: the hero pins while its tile scrubs a zoom; everything else reveals
 * on entry.
 */
const home6Theme: ChromeTheme = {
  bar: 'bg-ap-canvas/80 backdrop-blur-xl border-b border-ap-line',
  logo: 'bg-ap-ink text-white',
  wordmark: 'text-ap-ink',
  link: 'text-ap-ink-80 hover:text-ap-ink',
  linkActive: 'text-ap-ink font-medium',
  cta: 'bg-ap-primary text-white hover:bg-ap-primary-focus',
  panel: 'bg-ap-canvas/95 backdrop-blur-xl border border-ap-line shadow-xl',
  panelItem: 'text-ap-ink-80 hover:bg-ap-parchment',
  panelItemActive: 'bg-ap-parchment text-ap-ink font-medium',
  footer: 'bg-ap-parchment',
  footerHeading: 'text-ap-ink',
  footerText: 'text-ap-ink-48 border-ap-line',
  footerLink: 'text-ap-primary hover:underline',
  display: 'ap-display',
  radius: 'rounded-xl',
};

export default function Home6() {
  const pinRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: pinRef, offset: ['start start', 'end start'] });
  const tileScale = useTransform(scrollYProgress, [0, 1], [1, 1.18]);

  return (
    <>
      <ThemedHeader theme={home6Theme} />
      <ScrollProgress className="bg-ap-primary" />

      <main className="bg-ap-canvas">
        {/* ---- pinned hero ---- */}
        <section ref={pinRef} className="relative h-[190vh]">
          <div className="sticky top-0 flex h-screen flex-col items-center justify-center overflow-hidden px-5">
            <p className="mb-4 text-[15px] font-medium text-ap-primary">
              Agrawal Mathur &amp; Associates
            </p>
            <h1 className="ap-display max-w-4xl text-center text-[2.75rem] text-balance text-ap-ink sm:text-6xl lg:text-7xl">
              Chartered accountancy, without the last-minute scramble.
            </h1>
            <p className="mt-5 max-w-xl text-center text-lg text-ap-ink-80">
              Tax, GST, audit and company law for Indian businesses &mdash; prepared early, reviewed
              twice, filed with weeks to spare.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-x-7 gap-y-3">
              <a
                href="#contact"
                className="rounded-full bg-ap-primary px-6 py-3 text-[15px] font-medium text-white transition-colors hover:bg-ap-primary-focus"
              >
                Book a consultation
              </a>
              <a
                href="#regime"
                className="inline-flex items-center gap-1 text-[15px] text-ap-primary hover:underline"
              >
                Compare your tax regime <ChevronRight size={15} />
              </a>
            </div>

            <div className="relative mt-14 w-full max-w-4xl overflow-hidden rounded-3xl bg-ap-black">
              <motion.div style={{ scale: tileScale }} className="relative aspect-[16/9] w-full">
                <Image
                  src="/images/consultation.jpg"
                  alt="Advisory session in progress"
                  fill
                  priority
                  className="object-cover opacity-70"
                />
              </motion.div>
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ap-black/80 to-transparent" />
              <p className="absolute bottom-6 left-6 text-sm text-white/90">
                Roorkee &middot; Uttarakhand &middot; Serving clients in {metrics.states} states
              </p>
            </div>
          </div>
        </section>

        {/* ---- regime comparison, as a tech-spec table ---- */}
        <RegimeSpecs />

        {/* ---- service gallery ---- */}
        <section id="services" className="bg-ap-canvas px-5 py-24 md:px-8">
          <div className="mx-auto max-w-7xl">
            <Reveal className="mb-14 text-center">
              <h2 className="ap-display text-3xl text-balance text-ap-ink md:text-5xl">
                Every statutory obligation, under one engagement.
              </h2>
            </Reveal>

            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {services.map((s, i) => (
                <Reveal
                  key={s.code}
                  as="article"
                  variant="scale"
                  delay={i * 0.06}
                  className="group rounded-3xl bg-ap-tile p-8 transition-transform duration-500 hover:-translate-y-2 md:p-9"
                >
                  <p className="tnum mb-3 text-xs font-semibold tracking-wider text-ap-on-dark">
                    {s.code}
                  </p>
                  <h3 className="ap-display mb-3 text-2xl text-white">{s.name}</h3>
                  <p className="mb-6 text-[15px] leading-relaxed text-ap-body-muted">{s.blurb}</p>
                  <ul className="space-y-1.5 border-t border-white/10 pt-5">
                    {s.items.map((it) => (
                      <li key={it} className="text-sm text-ap-body-muted">
                        {it}
                      </li>
                    ))}
                  </ul>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ---- deadlines, on parchment ---- */}
        <section className="bg-ap-parchment px-5 py-24 md:px-8">
          <div className="mx-auto max-w-4xl">
            <Reveal className="mb-12 text-center">
              <h2 className="ap-display text-3xl text-balance text-ap-ink md:text-5xl">
                What is due next.
              </h2>
              <p className="mt-4 text-lg text-ap-ink-80">
                Live statutory dates. We track these so you do not have to.
              </p>
            </Reveal>

            <Reveal className="overflow-hidden rounded-3xl bg-ap-canvas">
              {complianceEvents.map((e, i) => {
                const d = daysUntil(e.date);
                return (
                  <div
                    key={`${e.title}-${e.date}`}
                    className={`flex items-center gap-4 px-6 py-5 transition-colors hover:bg-ap-parchment/60 md:px-8 ${
                      i > 0 ? 'border-t border-ap-line-soft' : ''
                    }`}
                  >
                    <span className="w-14 shrink-0 text-xs font-semibold tracking-wider text-ap-primary">
                      {e.tag}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="font-medium text-ap-ink">{e.title}</div>
                      <div className="truncate text-sm text-ap-ink-48">{e.desc}</div>
                    </div>
                    <span className="tnum shrink-0 text-sm text-ap-ink-48">
                      {d < 0 ? 'Passed' : d === 0 ? 'Today' : `${d}d`}
                    </span>
                  </div>
                );
              })}
            </Reveal>

            <Reveal className="mt-6 text-center">
              <a
                href="/calendar"
                className="inline-flex items-center gap-1 text-[15px] text-ap-primary hover:underline"
              >
                See the full compliance calendar <ChevronRight size={15} />
              </a>
            </Reveal>
          </div>
        </section>

        {/* ---- engagement tiers ---- */}
        <section className="bg-ap-canvas px-5 py-24 md:px-8">
          <div className="mx-auto max-w-6xl">
            <Reveal className="mb-14 text-center">
              <h2 className="ap-display text-3xl text-balance text-ap-ink md:text-5xl">
                Pick the engagement that fits.
              </h2>
            </Reveal>
            <div className="grid gap-5 md:grid-cols-3">
              {segments.map((seg, i) => (
                <Reveal
                  key={seg.name}
                  as="article"
                  delay={i * 0.08}
                  className={`rounded-3xl p-8 ${
                    i === 1
                      ? 'bg-ap-tile text-white'
                      : 'border border-ap-line bg-ap-pearl text-ap-ink'
                  }`}
                >
                  <h3 className={`ap-display mb-2 text-2xl ${i === 1 ? 'text-white' : ''}`}>
                    {seg.name}
                  </h3>
                  <p
                    className={`mb-6 text-[15px] leading-relaxed ${
                      i === 1 ? 'text-ap-body-muted' : 'text-ap-ink-80'
                    }`}
                  >
                    {seg.body}
                  </p>
                  <div className="flex items-baseline gap-1.5">
                    <span className={`ap-display tnum text-3xl ${i === 1 ? 'text-white' : ''}`}>
                      {seg.starting}
                    </span>
                    <span
                      className={`text-sm ${i === 1 ? 'text-ap-body-muted' : 'text-ap-ink-48'}`}
                    >
                      {seg.unit}
                    </span>
                  </div>
                  <a
                    href="#contact"
                    className={`mt-6 inline-flex items-center gap-1 text-[15px] hover:underline ${
                      i === 1 ? 'text-ap-on-dark' : 'text-ap-primary'
                    }`}
                  >
                    Get started <ChevronRight size={15} />
                  </a>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ---- spec strip ---- */}
        <section className="border-t border-ap-line bg-ap-pearl px-5 py-20 md:px-8">
          <dl className="mx-auto grid max-w-7xl grid-cols-2 gap-10 md:grid-cols-4">
            {[
              { v: metrics.clients, l: 'Clients served' },
              { v: metrics.years, l: 'Years in practice' },
              { v: metrics.onTime, l: 'Filed on time' },
              { v: metrics.filings, l: 'Filings completed' },
            ].map((s, i) => (
              <Reveal key={s.l} delay={i * 0.08} className="text-center">
                <dt className="ap-display tnum text-4xl text-ap-ink md:text-5xl">{s.v}</dt>
                <dd className="mt-2 text-sm text-ap-ink-48">{s.l}</dd>
              </Reveal>
            ))}
          </dl>
        </section>

        {/* ---- FAQ ---- */}
        <Faq />

        {/* ---- closing black band ---- */}
        <section id="contact" className="bg-ap-black px-5 py-28 text-center md:px-8">
          <h2 className="ap-display mx-auto max-w-2xl text-3xl text-balance text-white md:text-5xl">
            Talk to someone who reads the fine print.
          </h2>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-7 gap-y-3">
            <a
              href="tel:+917554293273"
              className="rounded-full bg-white px-6 py-3 text-[15px] font-medium text-ap-ink transition-opacity hover:opacity-85"
            >
              Call +91 755 429 3273
            </a>
            <a href="/calculators" className="text-[15px] text-ap-on-dark hover:underline">
              Try the calculators
            </a>
          </div>
        </section>
      </main>

      <ThemedFooter theme={home6Theme} />
    </>
  );
}

/** Apple sells on tech specs; here the spec is the tax bill under each regime. */
function RegimeSpecs() {
  const [income, setIncome] = useState(12_00_000);
  const [deductions, setDeductions] = useState(1_50_000);

  const nu = useMemo(() => incomeTaxNewRegime(income, true), [income]);
  const old = useMemo(() => incomeTaxOldRegime(income, deductions, true), [income, deductions]);
  const newWins = nu.totalTax <= old.totalTax;
  const gap = Math.abs(old.totalTax - nu.totalTax);

  return (
    <section id="regime" className="bg-ap-black px-5 py-24 md:px-8 md:py-32">
      <div className="mx-auto max-w-4xl">
        <Reveal className="mb-12 text-center">
          <h2 className="ap-display text-3xl text-balance text-white md:text-5xl">
            Which regime is cheaper for you?
          </h2>
          <p className="mt-4 text-lg text-ap-body-muted">
            The same calculation we run before filing. Move the sliders.
          </p>
        </Reveal>

        <Reveal variant="scale" className="rounded-3xl bg-ap-tile p-7 md:p-10">
          <div className="grid gap-7 md:grid-cols-2">
            <label className="block">
              <span className="mb-2 flex items-baseline justify-between">
                <span className="text-sm text-ap-body-muted">Annual gross income</span>
                <span className="tnum font-medium text-white">&#8377;{formatINR(income)}</span>
              </span>
              <input
                type="range"
                min={3_00_000}
                max={50_00_000}
                step={50_000}
                value={income}
                onChange={(e) => setIncome(Number(e.target.value))}
                className="w-full cursor-pointer accent-ap-on-dark"
                aria-label="Annual gross income"
              />
            </label>
            <label className="block">
              <span className="mb-2 flex items-baseline justify-between">
                <span className="text-sm text-ap-body-muted">Old-regime deductions</span>
                <span className="tnum font-medium text-white">&#8377;{formatINR(deductions)}</span>
              </span>
              <input
                type="range"
                min={0}
                max={5_00_000}
                step={25_000}
                value={deductions}
                onChange={(e) => setDeductions(Number(e.target.value))}
                className="w-full cursor-pointer accent-ap-on-dark"
                aria-label="Old regime deductions"
              />
            </label>
          </div>

          {/* the spec table */}
          <div className="mt-9 grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-white/10">
            <SpecCol label="New regime" tax={nu.totalTax} income={income} active={newWins} />
            <SpecCol label="Old regime" tax={old.totalTax} income={income} active={!newWins} />
          </div>

          <p className="mt-6 text-center text-[15px] text-ap-body-muted">
            The <span className="text-white">{newWins ? 'new' : 'old'} regime</span> saves you{' '}
            <span className="tnum text-white">&#8377;{formatINR(gap)}</span> this year.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

function SpecCol({
  label,
  tax,
  income,
  active,
}: {
  label: string;
  tax: number;
  income: number;
  active: boolean;
}) {
  const effective = income > 0 ? ((tax / income) * 100).toFixed(1) : '0.0';
  return (
    <div className={`p-6 ${active ? 'bg-ap-primary/15' : 'bg-ap-tile-2'}`}>
      <div className="mb-1 flex items-center gap-2">
        <span className="text-xs tracking-wider text-ap-body-muted uppercase">{label}</span>
        {active && <span className="h-1.5 w-1.5 rounded-full bg-ap-on-dark" />}
      </div>
      <div className={`ap-display tnum text-3xl ${active ? 'text-ap-on-dark' : 'text-white'}`}>
        &#8377;{formatINR(tax)}
      </div>
      <div className="tnum mt-2 text-sm text-ap-body-muted">{effective}% effective rate</div>
    </div>
  );
}

function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="bg-ap-parchment px-5 py-24 md:px-8">
      <div className="mx-auto max-w-3xl">
        <Reveal className="mb-12 text-center">
          <h2 className="ap-display text-3xl text-balance text-ap-ink md:text-5xl">
            Questions we get asked.
          </h2>
        </Reveal>

        <Reveal className="overflow-hidden rounded-3xl bg-ap-canvas">
          {faqs.map((f, i) => (
            <div key={f.q} className={i > 0 ? 'border-t border-ap-line-soft' : ''}>
              <button
                type="button"
                onClick={() => setOpen(open === i ? null : i)}
                aria-expanded={open === i}
                className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left md:px-8"
              >
                <span className="font-medium text-ap-ink">{f.q}</span>
                {open === i ? (
                  <Minus size={17} className="shrink-0 text-ap-primary" />
                ) : (
                  <Plus size={17} className="shrink-0 text-ap-primary" />
                )}
              </button>
              {open === i && (
                <p className="px-6 pb-6 leading-relaxed text-ap-ink-80 md:px-8">{f.a}</p>
              )}
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
