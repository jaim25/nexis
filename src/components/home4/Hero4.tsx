'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ShieldCheck, BarChart3, Target } from 'lucide-react';

/**
 * Notion language (see design-md/notion.md):
 * a deep navy hero band decorated with brand-coloured dots, a purple pill CTA,
 * and pastel-tinted cards that echo the database properties of the live product.
 * The three advisory tiers are the content — they're shown as notes pinned to a
 * board, not as a symmetrical three-column feature grid.
 */
const tiers = [
  {
    level: '01',
    name: 'Protection',
    tagline: 'GST, ITR & statutory compliance',
    desc: 'Error-free income tax returns, monthly GSTR reconciliation, and ROC MCA filings.',
    items: ['ITR e-filing', 'GST reconciliation', 'ROC MCA compliance'],
    tint: 'bg-nt-mint',
    icon: ShieldCheck,
  },
  {
    level: '02',
    name: 'Analysis',
    tagline: 'Wealth audit & risk evaluation',
    desc: 'Risk evaluation, cash-flow forecasting, internal controls audit, working capital.',
    items: ['Risk assessment', 'Cash flow forecast', 'Internal control audit'],
    tint: 'bg-nt-peach',
    icon: BarChart3,
  },
  {
    level: '03',
    name: 'Planning',
    tagline: 'Strategic wealth & tax restructuring',
    desc: 'Corporate tax planning, wealth structuring, capital gains, DPIIT startup strategy.',
    items: ['Capital structuring', 'Tax minimization', 'ESOP & startup advisory'],
    tint: 'bg-nt-lavender',
    icon: Target,
  },
];

export default function Hero4() {
  const [active, setActive] = useState(0);
  const tier = tiers[active];

  return (
    <section className="relative overflow-hidden bg-nt-navy pt-36 pb-24 text-white md:pt-44 md:pb-32">
      {/* scattered brand dots — Notion's sticky-note confetti, drifting via the
          floatSlow/floatReverse keyframes already defined in globals.css */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <span className="animate-float-slow absolute top-[14%] left-[5%] h-2.5 w-2.5 rounded-full bg-nt-gold" />
        <span className="animate-float-reverse absolute top-[26%] left-[13%] h-1.5 w-1.5 rounded-full bg-nt-pink" />
        <span className="animate-float-slow absolute top-[62%] left-[8%] h-2 w-2 rounded-full bg-nt-teal" />
        <span className="animate-float-reverse absolute top-[10%] right-[18%] h-2 w-2 rounded-full bg-nt-mint" />
        <span className="animate-float-slow absolute top-[74%] right-[9%] h-3 w-3 rounded-full bg-nt-orange" />
        <span className="animate-float-reverse absolute top-[44%] right-[4%] h-1.5 w-1.5 rounded-full bg-nt-gold" />
        <div className="animate-pulse-glow absolute -top-24 left-1/3 h-[420px] w-[520px] rounded-full bg-nt-primary/20 blur-[130px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <div className="grid items-start gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="mb-5 text-sm text-white/60"
            >
              Agrawal Mathur &amp; Associates
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.05 }}
              className="nt-display mb-6 text-4xl text-balance sm:text-5xl md:text-6xl"
            >
              Financial planning, in three deliberate layers
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.12 }}
              className="mb-9 max-w-md leading-relaxed text-white/70"
            >
              We protect what you have, analyse what it is doing, then plan where it goes next. Most
              firms sell you the third layer without building the first two.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="flex flex-wrap items-center gap-4"
            >
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full bg-nt-primary px-6 py-3 font-medium text-white transition-colors hover:bg-nt-primary-pressed"
              >
                Book a consultation <ArrowRight size={16} />
              </a>
              <a
                href="#services"
                className="text-white/80 underline decoration-white/30 underline-offset-4 transition-colors hover:text-white"
              >
                See all services
              </a>
            </motion.div>
          </div>

          {/* the three tiers as pinned notes, each at a slightly different angle */}
          <div className="lg:col-span-7">
            <div className="grid gap-5 sm:grid-cols-3">
              {tiers.map((t, i) => {
                const Icon = t.icon;
                const isActive = i === active;
                return (
                  <motion.button
                    key={t.level}
                    type="button"
                    onClick={() => setActive(i)}
                    aria-pressed={isActive}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.15 + i * 0.1 }}
                    style={{ rotate: `${[-2.2, 1.4, -1.1][i]}deg` }}
                    className={`rounded-2xl p-5 text-left text-nt-ink transition-transform hover:-translate-y-1.5 ${t.tint} ${
                      isActive ? 'ring-2 ring-white/70' : 'opacity-85'
                    }`}
                  >
                    <div className="mb-4 flex items-center justify-between">
                      <Icon size={18} className="text-nt-charcoal" />
                      <span className="tnum text-xs font-medium text-nt-slate">{t.level}</span>
                    </div>
                    <div className="nt-display mb-1 text-xl">{t.name}</div>
                    <div className="text-xs leading-snug text-nt-slate">{t.tagline}</div>
                  </motion.button>
                );
              })}
            </div>

            {/* the open note */}
            <motion.div
              key={tier.level}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="mt-6 rounded-2xl border border-white/10 bg-nt-navy-mid p-6 md:p-7"
            >
              <p className="mb-5 leading-relaxed text-white/80">{tier.desc}</p>
              <ul className="flex flex-wrap gap-2">
                {tier.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-md bg-white/10 px-2.5 py-1 text-xs font-medium text-white/85"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
