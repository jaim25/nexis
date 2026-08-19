'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

const stats = [
  { value: '9', label: 'Offices' },
  { value: '12K', label: 'Filings' },
  { value: '360', label: 'Clients' },
  { value: '7', label: 'States' },
];

export default function NumbersSpeak3() {
  return (
    <section className="py-24 md:py-36 bg-ws-forest text-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Overlapping Executive Portrait Card */}
          <motion.div
            initial={{ opacity: 0, x: -60, scale: 0.95 }}
            whileInView={{ opacity: 1, x: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 relative"
          >
            <div className="relative h-[420px] sm:h-[480px] w-full rounded-3xl overflow-hidden elev-3 border-4 border-ws-lime">
              <Image
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=800"
                alt="CA Managing Partner"
                fill
                className="object-cover object-top"
              />
            </div>
          </motion.div>

          {/* Right Column: NUMBERS SPEAK Header & 4 Counter Items */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, x: 60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="mb-12"
            >
              <div className="text-xs font-extrabold uppercase tracking-[0.25em] text-ws-lime mb-2">
                NUMBERS SPEAK
              </div>
              <div className="w-16 h-1 bg-ws-lime rounded-full mt-2" />
            </motion.div>

            {/* 4 Stat Items Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-8">
              {stats.map((stat, idx) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.12 }}
                  className="text-left"
                >
                  <div className="ws-display tnum text-4xl sm:text-6xl text-white mb-2">
                    {stat.value}
                  </div>
                  <div className="font-sans text-xs font-bold text-ws-pale uppercase tracking-widest">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
