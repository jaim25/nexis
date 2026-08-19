'use client';

import { motion } from 'framer-motion';
import { PiggyBank, Calculator, LineChart, ArrowRight } from 'lucide-react';

const services4 = [
  {
    icon: PiggyBank,
    title: 'WEALTH PLANNING',
    desc: 'Strategic financial planning, capital allocation, and estate structuring to safeguard long-term family & corporate wealth.',
    badgeColor: 'bg-nt-primary',
    link: '#contact',
  },
  {
    icon: Calculator,
    title: 'TAX ADVISORY',
    desc: 'End-to-end Income Tax Return (ITR) filing, GST reconciliation, advance tax optimization, and dispute resolution.',
    badgeColor: 'bg-orange-500',
    link: '#contact',
  },
  {
    icon: LineChart,
    title: 'FINANCIAL CONSULTING',
    desc: 'Risk-based statutory audits, ROC MCA corporate compliance, startup incorporation, and CMA fundraising reports.',
    badgeColor: 'bg-nt-teal',
    link: '#contact',
  },
];

export default function OurServices4() {
  return (
    <section id="services" className="py-24 md:py-32 bg-nt-surface relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xs font-extrabold uppercase tracking-[0.25em] text-nt-primary mb-2"
          >
            WHAT WE DO
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="nt-display text-3xl sm:text-5xl text-nt-ink"
          >
            OUR SERVICES
          </motion.h2>
          <div className="w-16 h-1 bg-nt-primary mx-auto rounded-full mt-3" />
        </div>

        {/* 3 Column Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {services4.map((s, idx) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              whileHover={{ y: -10 }}
              className="bg-white rounded-3xl p-8 elev-1 hover:elev-3 border border-nt-line transition-all flex flex-col justify-between group"
            >
              <div>
                {/* 3D Icon Badge Container */}
                <div
                  className={`w-16 h-16 rounded-2xl ${s.badgeColor} text-white flex items-center justify-center mb-6 elev-2 group-hover:scale-110 transition-transform duration-300`}
                >
                  <s.icon size={30} />
                </div>

                <h3 className="nt-display text-2xl text-nt-ink mb-3 tracking-wide">{s.title}</h3>
                <p className="text-nt-charcoal text-sm leading-relaxed mb-6">{s.desc}</p>
              </div>

              <a
                href={s.link}
                className="inline-flex items-center gap-2 text-xs font-extrabold text-nt-primary hover:text-nt-primary-pressed uppercase tracking-widest group-hover:translate-x-1 transition-transform"
              >
                <span>Read More</span>
                <ArrowRight size={14} />
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
