'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

const clientFeatures = [
  {
    title: 'INVESTMENT',
    desc: 'Proactive financial advisory, wealth allocation, and legal tax-saving strategies tailored for enterprises and high-net-worth individuals.',
  },
  {
    title: 'LOANS',
    desc: 'Bank CMA data synthesis, debt restructuring, project financial reports, and capital acquisition support for commercial expansion.',
  },
  {
    title: 'BUSINESS ADVICE',
    desc: 'Complete company incorporation, statutory compliance management, DPIIT startup recognition, and annual ROC filings.',
  },
];

export default function GrowthOfClients3() {
  return (
    <section id="services" className="py-24 md:py-32 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <div className="mb-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-xs font-extrabold uppercase tracking-[0.25em] text-ws-forest mb-2"
          >
            WE ARE ALWAYS FOCUSED ON
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="ws-display text-3xl sm:text-5xl text-ws-ink"
          >
            Growth of clients
          </motion.h2>
          <div className="w-16 h-1 bg-ws-lime rounded-full mt-3" />
        </div>

        <div className="grid lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: 3 Vertical Blocks */}
          <div className="lg:col-span-6 space-y-10">
            {clientFeatures.map((item, idx) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, x: -60 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.15 }}
                className="border-l-4 border-ws-lime pl-6 hover:translate-x-2 transition-transform"
              >
                <h3 className="ws-display text-xl sm:text-2xl text-ws-ink mb-2 tracking-wide">
                  {item.title}
                </h3>
                <p className="text-ws-body text-sm sm:text-base leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>

          {/* Right Column: Desk Photo & Progress Card */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="relative h-72 sm:h-80 w-full rounded-3xl overflow-hidden elev-2 border border-ws-soft group">
              <Image
                src="https://images.unsplash.com/photo-1450133064473-71024230f91b?auto=format&fit=crop&q=80&w=1000"
                alt="Growth Analytics & Audit"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-700"
              />
            </div>

            <div className="bg-ws-soft rounded-3xl p-8 border border-ws-soft elev-1">
              <h3 className="ws-display text-2xl text-ws-ink mb-3">Progress</h3>
              <p className="text-ws-body text-sm leading-relaxed">
                Our risk-based audit methodologies ensure 100% compliance with statutory, Income
                Tax, and GST regulations while continuously scaling corporate capital efficiency.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
