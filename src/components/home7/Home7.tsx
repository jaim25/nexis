'use client';

import { useMemo, useState } from 'react';
import { ArrowRight, Leaf, Scale, Compass, HandHeart, Check } from 'lucide-react';
import { ThemedHeader, ThemedFooter, type ChromeTheme } from '@/components/themed-chrome';
import { Reveal } from '@/components/reveal';
import { incomeTaxNewRegime, incomeTaxOldRegime, formatINR } from '@/lib/calculators';
import { services, segments, faqs, credentials, metrics } from '@/lib/ca';
import { blogPosts } from '@/lib/blog';

/**
 * Claude language (see design-md/claude.md):
 * a warm paper canvas (#faf9f5), a book serif at regular weight for display,
 * clay as the single accent, generous quiet space. The only serif-led page in
 * the set — its whole argument is calm, so the CA content is presented as
 * prose and plain rows rather than dashboards.
 */
const home7Theme: ChromeTheme = {
  bar: 'bg-cl-canvas/85 backdrop-blur-md border-b border-cl-line',
  logo: 'bg-cl-primary text-white',
  wordmark: 'text-cl-ink',
  link: 'text-cl-body hover:text-cl-ink',
  linkActive: 'text-cl-primary font-medium',
  cta: 'bg-cl-ink text-cl-canvas hover:bg-cl-body-strong',
  panel: 'bg-cl-canvas border border-cl-line shadow-lg',
  panelItem: 'text-cl-body hover:bg-cl-soft',
  panelItemActive: 'bg-cl-soft text-cl-primary font-medium',
  footer: 'bg-cl-dark',
  footerHeading: 'text-cl-on-dark',
  footerText: 'text-cl-on-dark-soft border-cl-dark-elevated',
  footerLink: 'text-cl-primary hover:underline',
  display: 'cl-display',
  radius: 'rounded-xl',
};

const principles = [
  {
    icon: Scale,
    title: 'We tell you the boring answer',
    body: 'If the old regime saves you more, we say so — even when the paperwork is heavier on our side. The advice is the product.',
  },
  {
    icon: Compass,
    title: 'One person who knows your file',
    body: 'You are not routed around a call centre. The same chartered accountant handles your filings year after year.',
  },
  {
    icon: Leaf,
    title: 'Nothing filed at midnight',
    body: 'Returns are prepared with weeks of margin, reviewed twice, and submitted early. Deadlines are a planning failure, not a feature.',
  },
  {
    icon: HandHeart,
    title: 'Plain language, always',
    body: 'Every notice, every section reference, explained in a sentence you can repeat to your co-founder without looking it up.',
  },
];

export default function Home7() {
  return (
    <>
      <ThemedHeader theme={home7Theme} />

      <main className="bg-cl-canvas">
        {/* ---- hero ---- */}
        <section className="relative overflow-hidden px-5 pt-36 pb-24 md:px-8 md:pt-48 md:pb-28">
          <div className="pointer-events-none absolute inset-0" aria-hidden="true">
            <div className="anim-aurora absolute -top-40 left-1/4 h-[560px] w-[560px] rounded-full bg-cl-primary/12 blur-[120px]" />
            <div className="anim-aurora absolute top-20 right-0 h-[420px] w-[420px] rounded-full bg-cl-amber/12 blur-[110px] [animation-delay:-7s]" />
          </div>

          <div className="relative mx-auto grid max-w-6xl gap-14 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="mb-6 text-sm text-cl-muted">
                Chartered accountants &middot; Roorkee &middot; since 2010
              </p>
              <h1 className="cl-display mb-7 text-[2.6rem] text-balance text-cl-ink sm:text-6xl lg:text-[4.1rem]">
                Your accounts, handled with a steady hand.
              </h1>
              <p className="mb-9 max-w-xl text-lg leading-relaxed text-cl-body">
                Income tax, GST, statutory audit and company law for founders and families who would
                rather have one trusted answer than five confident opinions.
              </p>
              <div className="flex flex-wrap items-center gap-x-7 gap-y-3">
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-xl bg-cl-ink px-6 py-3.5 text-[15px] font-medium text-cl-canvas transition-colors hover:bg-cl-body-strong"
                >
                  Start a conversation <ArrowRight size={16} />
                </a>
                <a
                  href="#regime"
                  className="text-[15px] text-cl-primary underline decoration-cl-primary/30 underline-offset-4 hover:decoration-cl-primary"
                >
                  Estimate your tax first
                </a>
              </div>

              <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-2">
                {credentials.map((c) => (
                  <li key={c} className="flex items-center gap-2 text-sm text-cl-muted">
                    <Check size={14} className="text-cl-primary" /> {c}
                  </li>
                ))}
              </ul>
            </div>

            <aside className="lg:col-span-5">
              <figure className="rounded-2xl border border-cl-line bg-cl-card p-8">
                <blockquote className="cl-display text-xl leading-snug text-cl-ink">
                  &ldquo;They talked me out of a structure that would have cost me more than their
                  fee. That is when I moved everything across.&rdquo;
                </blockquote>
                <figcaption className="mt-5 text-sm text-cl-muted">
                  Founder, D2C manufacturer &middot; client since 2019
                </figcaption>
              </figure>

              <div className="mt-4 grid grid-cols-2 gap-4">
                <div className="rounded-2xl border border-cl-line bg-cl-soft p-5">
                  <div className="cl-display tnum text-3xl text-cl-ink">{metrics.years}</div>
                  <div className="mt-1 text-sm text-cl-muted">Years in practice</div>
                </div>
                <div className="rounded-2xl border border-cl-line bg-cl-soft p-5">
                  <div className="cl-display tnum text-3xl text-cl-ink">{metrics.clients}</div>
                  <div className="mt-1 text-sm text-cl-muted">Clients advised</div>
                </div>
              </div>
            </aside>
          </div>
        </section>

        {/* ---- regime estimator, as a quiet worked example ---- */}
        <RegimeNote />

        {/* ---- what we do ---- */}
        <section id="services" className="bg-cl-soft px-5 py-24 md:px-8 md:py-28">
          <div className="mx-auto max-w-6xl">
            <Reveal>
              <h2 className="cl-display mb-4 max-w-2xl text-3xl text-cl-ink md:text-5xl">
                The work, in six parts.
              </h2>
              <p className="mb-14 max-w-xl text-lg text-cl-body">
                Most clients start with one of these and end up with all of them.
              </p>
            </Reveal>

            <div className="grid gap-px bg-cl-line sm:grid-cols-2 lg:grid-cols-3">
              {services.map((s, i) => (
                <Reveal
                  key={s.code}
                  as="article"
                  delay={i * 0.06}
                  className="group bg-cl-soft p-8 transition-colors duration-300 hover:bg-cl-card"
                >
                  <div className="cl-display mb-3 text-xl text-cl-ink">{s.name}</div>
                  <p className="mb-5 leading-relaxed text-cl-body">{s.blurb}</p>
                  <ul className="space-y-1.5">
                    {s.items.map((it) => (
                      <li key={it} className="flex items-start gap-2 text-sm text-cl-muted">
                        <Check size={13} className="mt-1 shrink-0 text-cl-primary" />
                        {it}
                      </li>
                    ))}
                  </ul>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ---- principles ---- */}
        <section className="px-5 py-24 md:px-8 md:py-28">
          <div className="mx-auto max-w-6xl">
            <Reveal>
              <h2 className="cl-display mb-14 max-w-2xl text-3xl text-cl-ink md:text-5xl">
                How we work, in four sentences.
              </h2>
            </Reveal>

            <div className="grid gap-px bg-cl-line sm:grid-cols-2">
              {principles.map((p, i) => {
                const Icon = p.icon;
                return (
                  <Reveal
                    key={p.title}
                    as="article"
                    delay={i * 0.08}
                    className="group bg-cl-canvas p-8 transition-colors duration-300 hover:bg-cl-soft md:p-10"
                  >
                    <Icon
                      size={22}
                      className="mb-5 text-cl-primary transition-transform duration-300 group-hover:-translate-y-0.5"
                    />
                    <h3 className="cl-display mb-3 text-xl text-cl-ink">{p.title}</h3>
                    <p className="leading-relaxed text-cl-body">{p.body}</p>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* ---- who we work with ---- */}
        <section className="bg-cl-card px-5 py-24 md:px-8 md:py-28">
          <div className="mx-auto max-w-6xl">
            <Reveal>
              <h2 className="cl-display mb-14 max-w-2xl text-3xl text-cl-ink md:text-5xl">
                Who we work with.
              </h2>
            </Reveal>
            <div className="grid gap-6 md:grid-cols-3">
              {segments.map((seg, i) => (
                <Reveal
                  key={seg.name}
                  as="article"
                  delay={i * 0.08}
                  className="rounded-2xl border border-cl-line bg-cl-canvas p-8"
                >
                  <h3 className="cl-display mb-3 text-xl text-cl-ink">{seg.name}</h3>
                  <p className="mb-6 leading-relaxed text-cl-body">{seg.body}</p>
                  <div className="flex items-baseline gap-1.5 border-t border-cl-line pt-5">
                    <span className="text-sm text-cl-muted">from</span>
                    <span className="cl-display tnum text-2xl text-cl-ink">{seg.starting}</span>
                    <span className="text-sm text-cl-muted">{seg.unit}</span>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ---- writing ---- */}
        <section className="px-5 py-24 md:px-8">
          <div className="mx-auto max-w-6xl">
            <Reveal>
              <h2 className="cl-display mb-12 text-3xl text-cl-ink md:text-4xl">Recent writing.</h2>
            </Reveal>
            <div className="grid gap-px bg-cl-line md:grid-cols-3">
              {blogPosts.slice(0, 3).map((p, i) => (
                <Reveal
                  key={p.slug}
                  as="article"
                  delay={i * 0.08}
                  className="bg-cl-canvas p-7 transition-colors hover:bg-cl-soft"
                >
                  <a href={`/blog/${p.slug}`} className="block">
                    <h3 className="cl-display mb-3 text-lg leading-snug text-cl-ink">{p.title}</h3>
                    <span className="text-sm text-cl-primary underline decoration-cl-primary/30 underline-offset-4">
                      Read
                    </span>
                  </a>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ---- FAQ ---- */}
        <section className="bg-cl-soft px-5 py-24 md:px-8 md:py-28">
          <div className="mx-auto max-w-3xl">
            <Reveal>
              <h2 className="cl-display mb-12 text-3xl text-cl-ink md:text-5xl">
                Questions, answered plainly.
              </h2>
            </Reveal>
            <dl className="space-y-8">
              {faqs.map((f, i) => (
                <Reveal key={f.q} delay={i * 0.05}>
                  <dt className="cl-display mb-2 text-xl text-cl-ink">{f.q}</dt>
                  <dd className="leading-relaxed text-cl-body">{f.a}</dd>
                </Reveal>
              ))}
            </dl>
          </div>
        </section>

        {/* ---- closing ---- */}
        <section id="contact" className="bg-cl-dark px-5 py-28 md:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="cl-display mb-6 text-3xl text-balance text-cl-on-dark md:text-5xl">
              Tell us what you are trying to do. We will tell you what it takes.
            </h2>
            <p className="mb-9 text-lg text-cl-on-dark-soft">
              A first conversation costs nothing and usually saves something.
            </p>
            <a
              href="tel:+917554293273"
              className="inline-flex items-center gap-2 rounded-xl bg-cl-primary px-7 py-3.5 font-medium text-white transition-colors hover:bg-cl-primary-active"
            >
              Call +91 755 429 3273 <ArrowRight size={16} />
            </a>
          </div>
        </section>
      </main>

      <ThemedFooter theme={home7Theme} />
    </>
  );
}

/** The estimator, written as a sentence rather than a dashboard. */
function RegimeNote() {
  const [income, setIncome] = useState(12_00_000);
  const nu = useMemo(() => incomeTaxNewRegime(income, true), [income]);
  const old = useMemo(() => incomeTaxOldRegime(income, 1_50_000, true), [income]);
  const newWins = nu.totalTax <= old.totalTax;

  return (
    <section id="regime" className="px-5 pb-24 md:px-8">
      <Reveal className="mx-auto max-w-3xl rounded-3xl border border-cl-line bg-cl-card p-8 md:p-12">
        <h2 className="cl-display mb-6 text-2xl text-cl-ink md:text-3xl">
          A worked example, on your numbers.
        </h2>

        <label className="mb-8 block">
          <span className="mb-2 flex items-baseline justify-between">
            <span className="text-sm text-cl-muted">Annual gross income</span>
            <span className="tnum text-lg text-cl-ink">&#8377;{formatINR(income)}</span>
          </span>
          <input
            type="range"
            min={3_00_000}
            max={50_00_000}
            step={50_000}
            value={income}
            onChange={(e) => setIncome(Number(e.target.value))}
            className="w-full cursor-pointer accent-cl-primary"
            aria-label="Annual gross income"
          />
        </label>

        <p className="cl-display text-xl leading-relaxed text-cl-ink md:text-2xl">
          At &#8377;{formatINR(income)} a year, the new regime costs{' '}
          <span className="tnum text-cl-primary">&#8377;{formatINR(nu.totalTax)}</span> and the old
          regime <span className="tnum text-cl-primary">&#8377;{formatINR(old.totalTax)}</span> with
          &#8377;1.5L of deductions. So the{' '}
          <span className="text-cl-primary">{newWins ? 'new' : 'old'} regime</span> is the cheaper
          one &mdash; by{' '}
          <span className="tnum text-cl-primary">
            &#8377;{formatINR(Math.abs(old.totalTax - nu.totalTax))}
          </span>
          .
        </p>

        <p className="mt-6 text-sm text-cl-muted">
          Indicative only. We check the full picture — house property, capital gains, 80C through
          80U — before anything is filed.
        </p>
      </Reveal>
    </section>
  );
}
