'use client';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { Quote, ShieldCheck, Star } from 'lucide-react';

/**
 * Figma language (see design-md/figma.md):
 * a rigorously monochrome editorial frame — pure white canvas, pure black ink,
 * light-weight oversized display type, pill CTAs — interrupted by oversized
 * hand-cut pastel blocks. The colour lives entirely in the blocks; type and
 * chrome stay black and white.
 */
const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.12 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' as const } },
};

const stats = [
  { label: 'Years experience', value: '15+' },
  { label: 'Clients served', value: '500+' },
  { label: 'Accuracy rate', value: '99.9%' },
];

export default function Hero5() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden bg-fg-canvas pt-32 pb-16">
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <motion.div
            className="lg:col-span-7"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {/* the eyebrow is the first colour block on the page */}
            <motion.div variants={itemVariants} className="mb-8 inline-block">
              <span className="inline-block bg-fg-lime px-4 py-2 text-xs font-medium tracking-wide text-fg-ink">
                Chartered accountancy firm
              </span>
            </motion.div>

            <motion.h1
              variants={itemVariants}
              className="fg-display mb-8 text-5xl text-fg-ink md:text-6xl lg:text-7xl"
            >
              We make your financial future crystal clear
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="mb-10 max-w-2xl font-sans text-lg leading-relaxed text-fg-mute"
            >
              Expert financial guidance tailored for your growth. We navigate complex tax laws,
              audit requirements, and business strategies so you can focus on what you do best.
            </motion.p>

            <motion.div variants={itemVariants} className="mb-16 flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="rounded-full bg-fg-ink px-7 py-3.5 font-medium text-fg-canvas transition-opacity hover:opacity-80"
              >
                Get started
              </Link>
              <Link
                href="/services"
                className="rounded-full border border-fg-ink bg-fg-canvas px-7 py-3.5 font-medium text-fg-ink transition-colors hover:bg-fg-soft"
              >
                Our services
              </Link>
            </motion.div>

            {/* hairline-divided stat strip — no cards, no shadows */}
            <motion.div
              variants={itemVariants}
              className="grid grid-cols-1 gap-px border-t border-fg-line bg-fg-line sm:grid-cols-3"
            >
              {stats.map((stat) => (
                <div key={stat.label} className="bg-fg-canvas pt-5 pr-4 pb-1">
                  <div className="fg-display tnum mb-1 text-3xl text-fg-ink">{stat.value}</div>
                  <div className="text-sm text-fg-mute">{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Oversized pastel blocks — the brand's only decorative system */}
          <motion.div
            className="relative hidden h-[600px] w-full lg:col-span-5 lg:block"
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, ease: 'easeOut' }}
          >
            {/* lilac block: client quote, not an empty tile */}
            <motion.div
              className="absolute top-6 right-2 flex h-72 w-64 flex-col justify-between rounded-[32px] bg-fg-lilac p-6"
              animate={{ y: [0, -14, 0] }}
              transition={{ repeat: Infinity, duration: 7, ease: 'easeInOut' }}
            >
              <Quote size={28} className="text-fg-ink/70" aria-hidden="true" />
              <div>
                <p className="fg-display text-lg leading-snug text-fg-ink">
                  &ldquo;Straightforward, on time, no surprises.&rdquo;
                </p>
                <p className="mt-3 text-xs text-fg-ink/60">Client since 2019</p>
              </div>
            </motion.div>

            <motion.div
              className="absolute top-48 left-0 h-64 w-64 rounded-full bg-fg-cream"
              animate={{ y: [0, 12, 0] }}
              transition={{ repeat: Infinity, duration: 6, ease: 'easeInOut', delay: 0.4 }}
              aria-hidden="true"
            />

            {/* mint block: certification, not an empty tile */}
            <motion.div
              className="absolute right-10 bottom-8 flex h-44 w-44 flex-col justify-between rounded-[24px] bg-fg-mint p-5"
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 8, ease: 'easeInOut', delay: 0.8 }}
            >
              <ShieldCheck size={22} className="text-fg-ink" aria-hidden="true" />
              <p className="text-sm leading-snug font-medium text-fg-ink">
                ICAI certified chartered accountants
              </p>
            </motion.div>

            <div className="absolute top-28 left-20 flex items-center gap-1 rounded-full border border-fg-ink bg-fg-canvas px-3 py-1.5">
              <Star size={13} className="fill-fg-ink text-fg-ink" aria-hidden="true" />
              <span className="tnum text-xs font-medium text-fg-ink">4.9 &middot; 120 reviews</span>
            </div>

            {/* figure card, flat on the cream circle */}
            <motion.div
              className="absolute bottom-40 left-2 max-w-[220px] border border-fg-ink bg-fg-canvas p-5"
              animate={{ y: [0, -8, 0] }}
              transition={{ repeat: Infinity, duration: 6.5, ease: 'easeInOut' }}
            >
              <div className="mb-1 text-xs tracking-wide text-fg-mute">Average tax saved</div>
              <div className="fg-display tnum text-3xl text-fg-ink">₹2.4L</div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
