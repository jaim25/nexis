'use client';

import { motion } from 'framer-motion';
import {
  Calendar,
  BookOpen,
  Bell,
  Receipt,
  Layers,
  Home,
  Landmark,
  TrendingUp,
  ArrowRight,
} from 'lucide-react';
import Link from 'next/link';

const calcIcons = [Receipt, Layers, Home, Landmark, TrendingUp];

export default function ToolsSection() {
  return (
    <section id="tools" className="py-24 md:py-32 bg-sp-soft relative">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-14">
          <div>
            <div className="text-xs font-bold uppercase tracking-widest text-sp-primary-deep mb-4">
              04 &mdash; Tools
            </div>
            <h2 className="sp-display text-3xl md:text-5xl text-sp-ink leading-tight max-w-xl text-balance">
              Utilities we built so you don&rsquo;t have to guess.
            </h2>
          </div>
          <p className="text-sp-mute max-w-sm">
            Deadlines, filings, and reference material — plus calculators for the numbers you need
            right now.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-2"
          >
            <Link
              href="/calculators"
              className="group relative block h-full rounded-3xl overflow-hidden bg-sp-dark p-8 md:p-10"
            >
              <div className="absolute inset-0 pointer-events-none opacity-[0.05]">
                <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
                  <defs>
                    <pattern id="tools-grid" width="36" height="36" patternUnits="userSpaceOnUse">
                      <path
                        d="M 36 0 L 0 0 0 36"
                        fill="none"
                        stroke="#00DDFF"
                        strokeWidth="1"
                      ></path>
                    </pattern>
                  </defs>
                  <rect width="100%" height="100%" fill="url(#tools-grid)"></rect>
                </svg>
              </div>

              <div className="relative flex flex-col h-full">
                <div className="flex items-center gap-2 mb-6">
                  {calcIcons.map((Icon, i) => (
                    <div
                      key={i}
                      className="w-9 h-9 rounded-lg bg-white/10 border border-white/10 flex items-center justify-center text-sp-primary"
                    >
                      <Icon size={15} />
                    </div>
                  ))}
                </div>

                <h3 className="sp-display text-2xl md:text-3xl text-white mb-3">
                  Financial Calculators
                </h3>
                <p className="text-white/60 leading-relaxed mb-8 max-w-md">
                  Income tax (new vs old regime), GST, HRA exemption, loan EMI, and SIP growth — run
                  your own numbers in seconds.
                </p>

                <div className="mt-auto flex flex-wrap items-end justify-between gap-6">
                  <div className="bg-white/5 border border-white/10 rounded-2xl px-5 py-4">
                    <div className="text-[0.65rem] uppercase tracking-widest text-white/40 mb-1">
                      Example &mdash; ₹15L salary, new regime
                    </div>
                    <div className="text-2xl font-bold text-sp-primary tabular-nums">
                      &#8377;97,500{' '}
                      <span className="text-sm text-white/40 font-medium">tax/year</span>
                    </div>
                  </div>
                  <span className="flex items-center gap-2 text-sm font-bold text-white group-hover:text-sp-primary transition-colors">
                    Open calculators{' '}
                    <ArrowRight
                      size={16}
                      className="group-hover:translate-x-1 transition-transform"
                    />
                  </span>
                </div>
              </div>
            </Link>
          </motion.div>

          {[
            {
              icon: Calendar,
              title: 'Compliance Calendar',
              desc: 'Every GST, TDS, and payroll due date this month.',
              link: '/calendar',
            },
            {
              icon: Bell,
              title: 'Latest Updates',
              desc: 'Tax law and regulatory changes as they happen.',
              link: '/updates',
            },
            {
              icon: BookOpen,
              title: 'Digital Library',
              desc: 'Acts, rules, and standards — always current.',
              link: '/library',
            },
          ].map((tool, idx) => (
            <motion.div
              key={tool.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: 0.1 + idx * 0.08 }}
              className={idx === 2 ? 'lg:col-span-2' : ''}
            >
              <Link
                href={tool.link}
                className="group flex items-center gap-5 h-full bg-white rounded-3xl p-7 border border-sp-line hover:border-sp-primary/25 hover:elev-2 transition-all"
              >
                <div className="w-12 h-12 rounded-xl flex items-center justify-center text-sp-primary bg-sp-primary/10 flex-shrink-0 group-hover:scale-105 transition-transform">
                  <tool.icon size={20} />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="sp-display text-lg text-sp-ink mb-1">{tool.title}</h3>
                  <p className="text-sm text-sp-mute leading-snug">{tool.desc}</p>
                </div>
                <ArrowRight
                  size={16}
                  className="text-white/70 group-hover:text-sp-primary group-hover:translate-x-1 transition-all flex-shrink-0"
                />
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
