'use client';

import { motion } from 'framer-motion';

const statsData = [
  { value: '150+', label: 'Global Clients & Enterprises' },
  { value: '₹ 3.5B+', label: 'Total Client Assets Managed' },
  { value: '270+', label: 'Completed Audits & Filings' },
  { value: '99%', label: 'On-Time Compliance Rate' },
];

export default function Stats2() {
  return (
    <section className="bg-ln-s1 py-12 md:py-16 border-y border-ln-line text-white relative z-20">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center divide-y lg:divide-y-0 lg:divide-x divide-ln-line">
          {statsData.map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="pt-6 lg:pt-0 first:pt-0"
            >
              <div className="ln-display tnum text-3xl sm:text-4xl md:text-5xl text-ln-ink mb-2">
                {stat.value}
              </div>
              <div className="text-xs sm:text-sm font-sans font-medium text-ln-subtle tracking-widest uppercase">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
