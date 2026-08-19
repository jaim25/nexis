'use client';

import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import Image from 'next/image';

export default function GoldenBanner3() {
  return (
    <section className="relative py-20 md:py-28 bg-ws-lime text-ws-ink overflow-hidden">
      {/* Background photo overlay */}
      <div className="absolute inset-0 opacity-25 pointer-events-none">
        <Image
          src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&q=80&w=1800"
          alt="Learning & Developing Academy"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ws-lime via-ws-lime/95 to-ws-lime" />
      </div>

      <div className="relative max-w-7xl mx-auto px-5 md:px-8">
        <div className="max-w-4xl">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-xs font-extrabold uppercase tracking-[0.25em] text-ws-body mb-3"
          >
            TRAINING
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="ws-display text-3xl sm:text-5xl md:text-6xl text-white leading-[1.12] mb-8 drop-shadow-sm"
          >
            LEARNING &amp; DEVELOPING ACADEMY BY FINOFFICE
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <a
              href="#contact"
              className="px-8 py-4 rounded-full text-sm font-semibold bg-ws-forest text-white hover:bg-ws-ink elev-2 hover:elev-3 transition-all inline-flex items-center gap-2"
            >
              LEARN MORE <ArrowRight size={15} />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
