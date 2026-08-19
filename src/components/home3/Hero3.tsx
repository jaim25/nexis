'use client';

import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

/**
 * Wise language (see design-md/wise.md):
 * near-black weight-900 display at a size that dominates the viewport, flat
 * colour blocks, sage neutrals, and almost no decoration. Wise's confidence
 * comes from type scale and empty space — every floating card or glow effect
 * added here would dilute it.
 */
const facts = [
  { value: '360', label: 'Clients advised' },
  { value: '12K', label: 'Filings completed' },
  { value: '9', label: 'Offices' },
  { value: '7', label: 'States covered' },
];

export default function Hero3() {
  return (
    <section className="relative overflow-hidden bg-ws-canvas pt-32 md:pt-40">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        {/* the headline IS the hero — set to break out of the container rhythm */}
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="ws-display max-w-5xl text-[3.2rem] text-ws-ink sm:text-[5rem] md:text-[6.5rem] lg:text-[7.5rem]"
        >
          Money handled{' '}
          <span className="relative inline-block">
            <span
              aria-hidden="true"
              className="absolute inset-x-[-0.12em] inset-y-[0.08em] bg-ws-lime"
            />
            <span className="relative">properly</span>
          </span>
          .
        </motion.h1>

        <div className="mt-10 grid gap-10 md:mt-14 md:grid-cols-12">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.12 }}
            className="text-lg leading-relaxed text-ws-body md:col-span-7 md:text-xl"
          >
            Agrawal Mathur &amp; Associates delivers client-first chartered accountancy &mdash;
            strategic tax optimisation, GST filings, statutory audits and wealth advisory. Sustained
            growth, and compliance that does not slip.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="flex flex-wrap items-start gap-3 md:col-span-5 md:justify-end"
          >
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full bg-ws-forest px-7 py-4 font-semibold text-ws-lime transition-colors hover:bg-ws-ink"
            >
              Get started <ArrowRight size={16} />
            </a>
            <a
              href="#about"
              className="inline-flex items-center gap-2 rounded-full border border-ws-ink/15 px-7 py-4 font-semibold text-ws-ink transition-colors hover:bg-ws-soft"
            >
              How we work
            </a>
          </motion.div>
        </div>
      </div>

      {/* full-bleed forest band: flat colour, oversized figures, no cards */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.3 }}
        className="mt-16 bg-ws-forest md:mt-24"
      >
        <dl className="mx-auto grid max-w-7xl grid-cols-2 gap-y-10 px-5 py-14 md:grid-cols-4 md:px-8 md:py-20">
          {facts.map((f) => (
            <div key={f.label}>
              <dt className="ws-display tnum text-5xl text-ws-lime md:text-6xl">{f.value}</dt>
              <dd className="mt-2 text-sm text-ws-pale">{f.label}</dd>
            </div>
          ))}
        </dl>
      </motion.div>

      {/* sage strip carrying the two service propositions, flat and side by side */}
      <div className="bg-ws-soft">
        <div className="mx-auto grid max-w-7xl gap-px bg-ws-ink/10 md:grid-cols-2">
          <Proposition
            eyebrow="Investment planning"
            title="Invest your money"
            body="Proactive wealth structuring, tax minimisation strategies, and corporate growth advisory designed by certified chartered accountants."
          />
          <Proposition
            eyebrow="With our experts"
            title="Track your investment"
            body="Quarterly reviews, cash-flow visibility and audit-ready books, so you always know where the business actually stands."
          />
        </div>
      </div>
    </section>
  );
}

function Proposition({ eyebrow, title, body }: { eyebrow: string; title: string; body: string }) {
  return (
    <div className="bg-ws-soft p-8 md:p-12">
      <div className="mb-3 text-xs font-semibold tracking-wider text-ws-forest uppercase">
        {eyebrow}
      </div>
      <h3 className="ws-display mb-4 text-3xl text-ws-ink md:text-4xl">{title}</h3>
      <p className="mb-6 max-w-md leading-relaxed text-ws-body">{body}</p>
      <a
        href="#contact"
        className="inline-flex items-center gap-2 font-semibold text-ws-forest underline decoration-ws-forest/30 underline-offset-4 hover:decoration-ws-forest"
      >
        Read more <ArrowRight size={15} />
      </a>
    </div>
  );
}
