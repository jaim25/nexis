'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { FileSpreadsheet, Receipt, Building2, ShieldCheck, TrendingUp, Rocket } from 'lucide-react';

const services = [
  {
    title: 'Tax Advisory',
    desc: 'Comprehensive tax planning and advisory services for individuals and corporations.',
    icon: FileSpreadsheet,
  },
  {
    title: 'GST Compliance',
    desc: 'End-to-end GST registration, filing, and compliance management solutions.',
    icon: Receipt,
  },
  {
    title: 'Company Registration',
    desc: 'Hassle-free business incorporation and secretarial compliance services.',
    icon: Building2,
  },
  {
    title: 'Audit & Assurance',
    desc: 'Statutory and internal audits ensuring compliance and financial accuracy.',
    icon: ShieldCheck,
  },
  {
    title: 'Wealth Planning',
    desc: 'Strategic financial planning to preserve and grow your personal wealth.',
    icon: TrendingUp,
  },
  {
    title: 'Startup Advisory',
    desc: 'Specialized financial modeling and structuring for early-stage startups.',
    icon: Rocket,
  },
];

export default function Services5() {
  return (
    <section className="py-24 bg-fg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm uppercase tracking-widest mb-3 font-semibold"
            style={{ color: 'var(--color-fg-ink)' }}
          >
            What We Do
          </motion.h3>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl fg-display mb-6"
            style={{ color: 'var(--color-fg-ink)' }}
          >
            Our Professional Services
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, scaleX: 0 }}
            whileInView={{ opacity: 1, scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="w-[40px] h-[3px] mx-auto rounded-full"
            style={{ backgroundColor: 'var(--color-fg-ink)' }}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -8 }}
                className="group relative bg-white rounded-3xl p-8 border border-fg-line transition-all duration-300 hover:elev-2 overflow-hidden"
              >
                <div
                  className="absolute left-0 top-0 bottom-0 w-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{ backgroundColor: 'var(--color-fg-ink)' }}
                />
                <div
                  className="w-14 h-14 rounded-3xl flex items-center justify-center mb-6"
                  style={{ backgroundColor: 'var(--color-fg-line-soft)' }}
                >
                  <Icon size={24} style={{ color: 'var(--color-fg-ink)' }} />
                </div>
                <h4 className="fg-display text-lg mb-3" style={{ color: 'var(--color-fg-ink)' }}>
                  {service.title}
                </h4>
                <p className="text-sm text-fg-mute mb-6 line-clamp-2">{service.desc}</p>
                <a
                  href="#"
                  className="inline-flex items-center text-sm font-semibold hover:underline"
                  style={{ color: 'var(--color-fg-ink)' }}
                >
                  Learn More
                  <span className="ml-1">→</span>
                </a>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
