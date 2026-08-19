'use client';

import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { incomeTaxNewRegime, incomeTaxOldRegime, formatINR } from '@/lib/calculators';

/**
 * Stripe language (see design-md/stripe.md):
 * gradient mesh across the upper third, white canvas below, display type at
 * weight 300 with negative tracking, exactly one filled indigo pill per band,
 * and tabular figures on every number. The estimator is the product mockup —
 * Stripe's argument is always "look at the actual thing working".
 */
const proofPoints = [
  { value: '500+', label: 'Clients served' },
  { value: '15+', label: 'Years in practice' },
  { value: '12', label: 'Service areas' },
  { value: '100%', label: 'Compliance rate' },
];

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-sp-canvas">
      {/* mesh occupies the upper third and bleeds edge to edge */}
      <div className="sp-mesh pointer-events-none absolute inset-x-0 top-0 h-[78%]" />
      <div className="pointer-events-none absolute inset-x-0 top-[70%] h-[8%] bg-gradient-to-b from-transparent to-sp-canvas" />

      <div className="relative mx-auto max-w-7xl px-5 pt-32 pb-20 md:px-8 md:pt-44 md:pb-28">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Editorial left column — flush left, no centred badge stack */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="mb-7 flex items-center gap-3"
            >
              <span className="h-px w-10 bg-sp-ink/30" />
              <span className="text-[10px] font-medium tracking-[0.18em] text-sp-ink-2 uppercase">
                Roorkee &middot; Uttarakhand &middot; Pan-India
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              className="sp-display mb-7 max-w-3xl text-[2.6rem] text-balance text-sp-ink sm:text-6xl lg:text-[4.2rem]"
            >
              Chartered accounting that behaves like{' '}
              <span className="text-sp-primary">infrastructure</span>.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="mb-9 max-w-xl text-base leading-relaxed text-sp-ink-2 md:text-lg"
            >
              Agrawal Mathur &amp; Associates delivers precise, ethical, client-centric financial
              advisory &mdash; tax planning, GST compliance, incorporation and audit &mdash; built
              on a foundation of trust and expertise.
            </motion.p>

            {/* one filled pill per band; everything else is a link */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.18 }}
              className="flex flex-wrap items-center gap-x-7 gap-y-3"
            >
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full bg-sp-primary px-5 py-2.5 text-[15px] text-white transition-colors hover:bg-sp-primary-deep"
              >
                Book a consultation <ArrowRight size={15} />
              </a>
              <a
                href="tel:+917554293273"
                className="inline-flex items-center gap-1.5 text-[15px] text-sp-primary transition-colors hover:text-sp-primary-deep"
              >
                Talk to an advisor <ArrowRight size={14} />
              </a>
            </motion.div>
          </div>

          {/* the working instrument, not a decorative float */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.15, ease: 'easeOut' }}
            className="lg:col-span-5"
          >
            <TaxEstimatorCard />
          </motion.div>
        </div>

        {/* hairline proof strip — rules, not four identical cards */}
        <motion.dl
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.45 }}
          className="mt-20 grid grid-cols-2 gap-px border-t border-sp-line bg-sp-line md:mt-28 md:grid-cols-4"
        >
          {proofPoints.map((p) => (
            <div key={p.label} className="bg-sp-canvas pt-5 pr-6">
              <dt className="sp-display tnum text-3xl text-sp-ink md:text-4xl">{p.value}</dt>
              <dd className="mt-1 text-[13px] text-sp-mute">{p.label}</dd>
            </div>
          ))}
        </motion.dl>
      </div>
    </section>
  );
}

function TaxEstimatorCard() {
  const [income, setIncome] = useState(12_00_000);

  const newTax = useMemo(() => incomeTaxNewRegime(income, true).totalTax, [income]);
  const oldTax = useMemo(() => incomeTaxOldRegime(income, 1_50_000, true).totalTax, [income]);
  const cheaper = newTax <= oldTax ? 'new' : 'old';
  const saving = Math.abs(oldTax - newTax);

  return (
    <div className="elev-2 overflow-hidden rounded-xl border border-sp-line bg-sp-canvas">
      <div className="flex items-center justify-between border-b border-sp-line px-5 py-3.5">
        <span className="text-[13px] font-medium text-sp-ink">Regime comparison</span>
        <span className="flex items-center gap-1.5 text-[10px] font-medium tracking-wider text-sp-mute uppercase">
          <span className="h-1.5 w-1.5 rounded-full bg-sp-primary" /> Live
        </span>
      </div>

      <div className="px-5 py-5">
        <label className="mb-6 block">
          <span className="mb-2 flex items-baseline justify-between">
            <span className="text-[13px] text-sp-mute">Annual gross income</span>
            <span className="tnum text-lg text-sp-ink">&#8377;{formatINR(income)}</span>
          </span>
          <input
            type="range"
            min={3_00_000}
            max={50_00_000}
            step={50_000}
            value={income}
            onChange={(e) => setIncome(Number(e.target.value))}
            className="w-full cursor-pointer accent-sp-primary"
            aria-label="Annual gross income"
          />
        </label>

        {/* both regimes side by side — the answer, not one number in isolation */}
        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-sp-line bg-sp-line">
          <Regime label="New regime" amount={newTax} active={cheaper === 'new'} />
          <Regime label="Old regime" amount={oldTax} active={cheaper === 'old'} note="₹1.5L ded." />
        </div>

        <p className="mt-4 text-[13px] text-sp-ink-2">
          The <span className="text-sp-ink">{cheaper} regime</span> saves you{' '}
          <span className="tnum text-sp-ink">&#8377;{formatINR(saving)}</span> this year.
        </p>
      </div>

      <a
        href="/calculators"
        className="group flex items-center justify-between border-t border-sp-line bg-sp-soft px-5 py-3.5 transition-colors hover:bg-sp-primary/5"
      >
        <span className="text-[13px] font-medium text-sp-ink">Open the full calculator suite</span>
        <ArrowUpRight
          size={15}
          className="text-sp-primary transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        />
      </a>
    </div>
  );
}

function Regime({
  label,
  amount,
  active,
  note,
}: {
  label: string;
  amount: number;
  active: boolean;
  note?: string;
}) {
  return (
    <div className={`p-4 ${active ? 'bg-sp-primary/6' : 'bg-sp-canvas'}`}>
      <div className="mb-1 flex items-center gap-1.5">
        <span className="text-[11px] tracking-wide text-sp-mute uppercase">{label}</span>
        {active && <span className="h-1.5 w-1.5 rounded-full bg-sp-primary" />}
      </div>
      <div className={`tnum text-2xl ${active ? 'text-sp-primary' : 'text-sp-ink'}`}>
        &#8377;{formatINR(amount)}
      </div>
      {note && <div className="tnum mt-0.5 text-[11px] text-sp-mute">{note}</div>}
    </div>
  );
}
