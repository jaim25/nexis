'use client';

import { motion } from 'framer-motion';
import { FileCheck2, Layers, Building2, Award } from 'lucide-react';
import Counter from './Counter';
import BackgroundBlobs from './BackgroundBlobs';

const stats = [
  { icon: FileCheck2, value: 12500, suffix: '+', label: 'ITR Filings Completed' },
  { icon: Layers, value: 1400, suffix: '+', label: 'GST Registrations' },
  { icon: Building2, value: 750, suffix: '+', label: 'Active Companies Served' },
  { icon: Award, value: 15, suffix: '+', label: 'Years of Excellence' },
];

export default function Stats() {
  return (
    <section className="relative py-20 md:py-28 bg-sp-dark overflow-hidden">
      <BackgroundBlobs />

      <div className="relative max-w-7xl mx-auto px-5 md:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 md:gap-8">
          {stats.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              whileHover={{ y: -4 }}
              className="glass-card rounded-2xl p-6 md:p-8 text-center"
            >
              <div className="w-11 h-11 rounded-xl bg-sp-primary/10 text-sp-primary-soft flex items-center justify-center mx-auto mb-4">
                <stat.icon size={20} />
              </div>
              <div className="sp-display text-3xl md:text-4xl text-white mb-1">
                <Counter end={stat.value} suffix={stat.suffix} />
              </div>
              <div className="text-[0.7rem] md:text-xs text-white/50 uppercase tracking-widest">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
