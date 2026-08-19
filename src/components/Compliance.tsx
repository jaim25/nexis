'use client';

import { ArrowUpRight } from 'lucide-react';
import { complianceEvents, daysUntil, segments } from '@/lib/ca';

/**
 * Two Stripe-language bands for `/`: the live statutory calendar and the
 * engagement tiers. Both read from src/lib/ca.ts so the dates and fees match
 * every other variant.
 */

export function Deadlines() {
  return (
    <section className="border-t border-sp-line bg-sp-soft px-5 py-24 md:px-8 md:py-28">
      <div className="mx-auto max-w-5xl">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="mb-3 flex items-center gap-3">
              <span className="h-px w-10 bg-sp-ink/30" />
              <span className="text-[10px] font-medium tracking-[0.18em] text-sp-ink-2 uppercase">
                Statutory calendar
              </span>
            </div>
            <h2 className="sp-display max-w-xl text-3xl text-balance text-sp-ink md:text-4xl">
              What is due next.
            </h2>
          </div>
          <a
            href="/calendar"
            className="inline-flex items-center gap-1.5 text-[15px] text-sp-primary transition-colors hover:text-sp-primary-deep"
          >
            Full calendar <ArrowUpRight size={15} />
          </a>
        </div>

        <div className="overflow-hidden rounded-xl border border-sp-line bg-sp-canvas">
          {complianceEvents.map((e, i) => {
            const d = daysUntil(e.date);
            return (
              <div
                key={`${e.title}-${e.date}`}
                className={`flex items-center gap-4 px-5 py-4 transition-colors hover:bg-sp-soft md:px-7 ${
                  i > 0 ? 'border-t border-sp-line' : ''
                }`}
              >
                <span className="w-14 shrink-0 text-[11px] font-semibold tracking-wider text-sp-primary">
                  {e.tag}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="text-[15px] font-medium text-sp-ink">{e.title}</div>
                  <div className="truncate text-[13px] text-sp-mute">{e.desc}</div>
                </div>
                <span
                  className={`tnum shrink-0 text-[13px] ${
                    d <= 7 ? 'font-medium text-sp-primary' : 'text-sp-mute'
                  }`}
                >
                  {d < 0 ? 'Passed' : d === 0 ? 'Today' : `${d} days`}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function Engagements() {
  return (
    <section className="bg-sp-canvas px-5 py-24 md:px-8 md:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12">
          <div className="mb-3 flex items-center gap-3">
            <span className="h-px w-10 bg-sp-ink/30" />
            <span className="text-[10px] font-medium tracking-[0.18em] text-sp-ink-2 uppercase">
              Engagements
            </span>
          </div>
          <h2 className="sp-display max-w-xl text-3xl text-balance text-sp-ink md:text-4xl">
            Priced for how you actually operate.
          </h2>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {segments.map((seg, i) => (
            <article
              key={seg.name}
              className={`rounded-xl p-7 ${
                i === 1
                  ? 'bg-sp-dark text-white'
                  : 'elev-1 border border-sp-line bg-sp-canvas text-sp-ink'
              }`}
            >
              <h3 className={`mb-2 text-lg font-medium ${i === 1 ? 'text-white' : 'text-sp-ink'}`}>
                {seg.name}
              </h3>
              <p
                className={`mb-7 text-[15px] leading-relaxed ${
                  i === 1 ? 'text-white/70' : 'text-sp-ink-2'
                }`}
              >
                {seg.body}
              </p>
              <div className="flex items-baseline gap-1.5">
                <span
                  className={`sp-display tnum text-3xl ${i === 1 ? 'text-white' : 'text-sp-ink'}`}
                >
                  {seg.starting}
                </span>
                <span className={`text-[13px] ${i === 1 ? 'text-white/60' : 'text-sp-mute'}`}>
                  {seg.unit}
                </span>
              </div>
              <a
                href="#contact"
                className={`mt-6 inline-flex items-center gap-1.5 text-[15px] transition-colors ${
                  i === 1
                    ? 'text-sp-primary-pale hover:text-white'
                    : 'text-sp-primary hover:text-sp-primary-deep'
                }`}
              >
                Get started <ArrowUpRight size={15} />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
