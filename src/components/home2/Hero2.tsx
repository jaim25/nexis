'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, TrendingUp, ShieldCheck, Check } from 'lucide-react';
import Image from 'next/image';

/**
 * Linear language (see design-md/linear.md):
 * near-black canvas, hairline borders instead of shadows, a single chromatic
 * accent, and dense technical type. No gradient fills, no pastel decoration —
 * depth comes from the surface ramp (canvas → s1 → s2 → s3), not elevation.
 */
export default function Hero2() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-ln-canvas pt-32 pb-20 md:pt-40 md:pb-28">
      {/* Single accent glow bleeding from the top edge — the only colour in the field */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 left-1/2 h-[560px] w-[900px] -translate-x-1/2 rounded-full bg-ln-primary/12 blur-[160px]" />
        <svg
          className="absolute inset-0 h-full w-full opacity-[0.045]"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern id="hero2-grid" width="48" height="48" patternUnits="userSpaceOnUse">
              <path d="M 48 0 L 0 0 0 48" fill="none" stroke="#5e6ad2" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#hero2-grid)" />
        </svg>
        {/* hairline horizon that grounds the hero against the section below */}
        <div className="absolute inset-x-0 bottom-0 h-px bg-ln-line" />
      </div>

      <div className="relative mx-auto flex max-w-6xl flex-col items-center px-5 text-center md:px-8">
        <motion.a
          href="/updates"
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8 inline-flex items-center gap-2 rounded-full border border-ln-line-2 bg-ln-s1 py-1.5 pl-2 pr-3.5 text-xs font-medium text-ln-muted transition-colors hover:border-ln-primary/60 hover:text-ln-ink"
        >
          <span className="rounded-full bg-ln-primary px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-white">
            New
          </span>
          <span>FY 2026&ndash;27 compliance calendar is live</span>
          <ArrowRight size={13} className="text-ln-subtle" />
        </motion.a>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.05 }}
          className="ln-display mb-6 max-w-4xl text-balance text-4xl text-ln-ink sm:text-6xl md:text-7xl"
        >
          Smarter Investing.
          <br />
          <span className="text-ln-primary">Brilliantly Spending</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="mb-10 max-w-2xl text-base leading-relaxed text-ln-subtle sm:text-lg"
        >
          Empowering individuals, startups, and enterprises with expert tax optimization, GST
          compliance, audits, and strategic corporate financial advisory.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="mb-20 w-full max-w-md"
        >
          <LeadCapture />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.35 }}
          className="w-full"
        >
          <AdvisoryPanel />
        </motion.div>
      </div>
    </section>
  );
}

function LeadCapture() {
  const [sent, setSent] = useState(false);

  if (sent) {
    return (
      <p
        role="status"
        className="flex items-center justify-center gap-2 rounded-lg border border-ln-primary/40 bg-ln-s1 px-4 py-3.5 text-sm text-ln-muted"
      >
        <Check size={15} className="text-ln-primary" />
        Thanks &mdash; our advisory team will be in touch shortly.
      </p>
    );
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
      }}
      className="flex items-center gap-1.5 rounded-lg border border-ln-line-2 bg-ln-s1 p-1.5 transition-colors focus-within:border-ln-primary"
    >
      <label htmlFor="hero2-email" className="sr-only">
        Work email
      </label>
      <input
        id="hero2-email"
        type="email"
        placeholder="you@company.com"
        required
        className="min-w-0 flex-1 bg-transparent px-3.5 py-2.5 text-sm text-ln-ink outline-none placeholder:text-ln-tertiary"
      />
      <button
        type="submit"
        className="flex shrink-0 items-center gap-1.5 rounded-md bg-ln-primary px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-ln-primary-hover"
      >
        Get started <ArrowRight size={14} />
      </button>
    </form>
  );
}

/**
 * Linear leads with a product panel rather than decorative floats: one
 * hairline-bordered surface, dense rows, tabular figures.
 */
function AdvisoryPanel() {
  return (
    <div className="mx-auto max-w-4xl overflow-hidden rounded-xl border border-ln-line bg-ln-s1 text-left">
      {/* panel chrome */}
      <div className="flex items-center gap-2 border-b border-ln-line bg-ln-s2 px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-ln-line-2" />
        <span className="h-2.5 w-2.5 rounded-full bg-ln-line-2" />
        <span className="h-2.5 w-2.5 rounded-full bg-ln-line-2" />
        <span className="ml-2 text-xs font-medium text-ln-subtle">Client overview</span>
        <span className="ml-auto flex items-center gap-1.5 text-[10px] font-medium uppercase tracking-wider text-ln-subtle">
          <span className="h-1.5 w-1.5 rounded-full bg-ln-primary" />
          Live
        </span>
      </div>

      <div className="grid gap-px bg-ln-line md:grid-cols-3">
        <PanelMetric
          icon={<TrendingUp size={14} />}
          label="Tax savings identified"
          value="₹12.85 L"
          delta="+14.2%"
        />
        <PanelMetric
          icon={<ShieldCheck size={14} />}
          label="On-time compliance"
          value="99.4%"
          delta="+2.1%"
        />
        <PanelMetric
          icon={<TrendingUp size={14} />}
          label="Client growth, YoY"
          value="85%"
          delta="+11.0%"
        />
      </div>

      <div className="grid items-center gap-6 border-t border-ln-line bg-ln-s1 p-6 md:grid-cols-[auto_1fr] md:p-8">
        <div className="relative h-20 w-20 overflow-hidden rounded-full border border-ln-line-2 md:h-24 md:w-24">
          <Image
            src="/images/hero-portrait.jpg"
            alt="Agrawal Mathur &amp; Associates CA expert"
            fill
            priority
            className="object-cover object-center"
          />
        </div>
        <div>
          <p className="mb-1 text-sm text-ln-muted">
            &ldquo;We review every filing line by line before it goes out. That is the whole
            job.&rdquo;
          </p>
          <p className="text-xs text-ln-subtle">Agrawal Mathur &amp; Associates &middot; Roorkee</p>
        </div>
      </div>
    </div>
  );
}

function PanelMetric({
  icon,
  label,
  value,
  delta,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  delta: string;
}) {
  return (
    <div className="bg-ln-s1 p-5 transition-colors hover:bg-ln-s2">
      <div className="mb-3 flex items-center gap-2 text-ln-subtle">
        <span className="text-ln-primary">{icon}</span>
        <span className="text-[11px] font-medium uppercase tracking-wider">{label}</span>
      </div>
      <div className="flex items-baseline gap-2">
        <span className="ln-display tnum text-2xl text-ln-ink md:text-3xl">{value}</span>
        <span className="tnum text-xs font-medium text-ln-primary">{delta}</span>
      </div>
    </div>
  );
}
