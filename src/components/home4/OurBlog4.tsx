'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Calendar, User } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

const blogs4 = [
  {
    title: 'New vs. Old Tax Regime FY 2025-26: Which Saves More Money?',
    date: 'August 8, 2026',
    author: 'CA Ramesh Agrawal',
    image:
      'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&q=80&w=600',
    slug: 'new-vs-old-tax-regime-fy-2025-26',
    snippet:
      'A complete breakdown comparing tax brackets, 80C deductions, and net tax payable under both regimes.',
  },
  {
    title: 'GSTR-9 & 9C Annual Return Checklist: Avoid Common Penalties',
    date: 'July 28, 2026',
    author: 'CA Sunita Mathur',
    image:
      'https://images.unsplash.com/photo-1450133064473-71024230f91b?auto=format&fit=crop&q=80&w=600',
    slug: 'gstr-9-9c-annual-return-checklist',
    snippet:
      'Key reconciliation steps between GSTR-3B, GSTR-1, and audited financial books before filing deadline.',
  },
  {
    title: 'How to Respond to Income Tax Notices Under Section 143(1)',
    date: 'July 15, 2026',
    author: 'CA Rohan Verma',
    image:
      'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=600',
    slug: 'common-mistakes-income-tax-notice',
    snippet:
      'Step-by-step guide to handling online tax demand intimations and filing rectification applications on e-portal.',
  },
];

export default function OurBlog4() {
  return (
    <section className="py-24 md:py-32 bg-nt-surface relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xs font-extrabold uppercase tracking-[0.25em] text-nt-primary mb-2"
          >
            LATEST NEWS
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="nt-display text-3xl sm:text-5xl text-nt-ink"
          >
            OUR BLOG
          </motion.h2>
          <div className="w-16 h-1 bg-nt-primary mx-auto rounded-full mt-3" />
        </div>

        {/* 3 Column Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {blogs4.map((b, idx) => (
            <motion.div
              key={b.slug}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.12 }}
              whileHover={{ y: -8 }}
              className="bg-white rounded-3xl overflow-hidden elev-1 hover:elev-2 border border-nt-line transition-all flex flex-col justify-between group"
            >
              <div>
                <div className="relative h-48 w-full overflow-hidden bg-nt-surface">
                  <Image
                    src={b.image}
                    alt={b.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-4 right-4 bg-nt-primary text-nt-ink text-[10px] font-black uppercase px-3 py-1 rounded-full elev-1">
                    FINANCE
                  </span>
                </div>

                <div className="p-6">
                  <div className="flex items-center gap-4 text-xs text-nt-slate font-medium mb-3">
                    <span className="flex items-center gap-1">
                      <Calendar size={13} className="text-nt-primary" />
                      {b.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <User size={13} className="text-nt-primary" />
                      {b.author}
                    </span>
                  </div>

                  <h3 className="nt-display text-lg text-nt-ink leading-snug mb-3 group-hover:text-nt-primary transition-colors">
                    {b.title}
                  </h3>
                  <p className="text-xs text-nt-charcoal leading-relaxed">{b.snippet}</p>
                </div>
              </div>

              <div className="px-6 pb-6 pt-0">
                <Link
                  href={`/blog/${b.slug}`}
                  className="inline-flex items-center gap-1.5 text-xs font-extrabold text-nt-primary uppercase tracking-widest group-hover:translate-x-1 transition-transform"
                >
                  <span>Read Article</span>
                  <ArrowRight size={14} />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
