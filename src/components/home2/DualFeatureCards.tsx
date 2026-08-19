'use client';

import { motion } from 'framer-motion';
import { TrendingUp, ShieldCheck, ArrowUpRight, CheckCircle2 } from 'lucide-react';

export default function DualFeatureCards() {
  return (
    <section className="py-20 md:py-28 bg-ln-s1 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <div className="grid md:grid-cols-2 gap-8 lg:gap-10">
          {/* Card 1: Revenue Governance & Performance */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-ln-s2 rounded-3xl p-8 md:p-10 border border-ln-line elev-2 hover:elev-3 transition-shadow relative overflow-hidden group"
          >
            <div className="flex items-center justify-between mb-6">
              <div className="w-12 h-12 rounded-2xl bg-ln-primary text-white flex items-center justify-center elev-1 group-hover:scale-110 transition-transform">
                <TrendingUp size={24} />
              </div>
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-ln-line text-ln-ink">
                Tax Governance
              </span>
            </div>

            <h3 className="font-grotesk font-semibold text-2xl md:text-3xl text-ln-ink mb-3">
              Revenue &amp; Tax Optimization
            </h3>
            <p className="text-ln-subtle text-sm md:text-base leading-relaxed mb-8">
              Maximize your savings and prevent compliance tax slip-ups with our automated reporting
              and proactive tax restructuring strategies.
            </p>

            {/* Interactive Live Chart Mockup */}
            <div className="bg-ln-s1 rounded-2xl p-6 elev-1 border border-ln-line relative">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <div className="text-xs text-ln-tertiary font-medium uppercase tracking-wider">
                    Estimated Annual Savings
                  </div>
                  <div className="font-grotesk tnum text-3xl font-semibold text-ln-ink">
                    ₹128.7K
                  </div>
                </div>
                <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-ln-primary/15 text-ln-primary-hover flex items-center gap-1">
                  <ArrowUpRight size={14} /> +28.4%
                </span>
              </div>

              {/* Animated SVG Trend Line */}
              <div className="h-24 w-full relative">
                <svg className="w-full h-full overflow-visible" viewBox="0 0 300 80">
                  <defs>
                    <linearGradient id="lnGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#5e6ad2" stopOpacity="0.3" />
                      <stop offset="100%" stopColor="#5e6ad2" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M 0 60 Q 50 40, 100 50 T 200 20 T 300 10"
                    fill="none"
                    stroke="#5e6ad2"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                  />
                  <path
                    d="M 0 60 Q 50 40, 100 50 T 200 20 T 300 10 L 300 80 L 0 80 Z"
                    fill="url(#lnGradient)"
                  />
                  {/* Glowing Animated Point */}
                  <circle cx="300" cy="10" r="6" fill="#5e6ad2" className="animate-ping" />
                  <circle cx="300" cy="10" r="5" fill="#5e6ad2" />
                </svg>
              </div>
            </div>
          </motion.div>

          {/* Card 2: Income Tax & Compliance Breakdown */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-ln-s2 rounded-3xl p-8 md:p-10 border border-ln-line elev-2 hover:elev-3 transition-shadow relative overflow-hidden group"
          >
            <div className="flex items-center justify-between mb-6">
              <div className="w-12 h-12 rounded-2xl bg-ln-primary text-white flex items-center justify-center elev-1 group-hover:scale-110 transition-transform">
                <ShieldCheck size={24} />
              </div>
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-ln-line text-ln-ink">
                100% Compliant
              </span>
            </div>

            <h3 className="font-grotesk font-semibold text-2xl md:text-3xl text-ln-ink mb-3">
              Income Tax &amp; Audit Safeguard
            </h3>
            <p className="text-ln-subtle text-sm md:text-base leading-relaxed mb-8">
              End-to-end statutory audit preparation and error-free income tax returns (ITR) managed
              by qualified CAs.
            </p>

            {/* Interactive Progress Bar Breakdown Mockup */}
            <div className="bg-ln-s1 rounded-2xl p-6 elev-1 border border-ln-line">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-bold text-ln-ink">Filings Processed</span>
                <span className="text-xs font-semibold text-ln-primary bg-ln-s2 px-2.5 py-1 rounded-full">
                  640K+ Docs
                </span>
              </div>

              {/* Multi-Color Progress Segment */}
              <div className="w-full h-4 bg-ln-line rounded-full overflow-hidden flex mb-5 p-0.5">
                <div className="h-full bg-ln-primary rounded-l-full w-[45%]" title="ITR Filings" />
                <div className="h-full bg-ln-primary w-[30%]" title="GST Compliance" />
                <div className="h-full bg-ln-s3 w-[15%]" title="ROC Returns" />
                <div
                  className="h-full bg-ln-primary rounded-r-full w-[10%]"
                  title="Statutory Audit"
                />
              </div>

              <div className="grid grid-cols-2 gap-3 text-xs text-ln-subtle font-medium">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-ln-primary" />
                  <span>ITR Filings (45%)</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-ln-primary" />
                  <span>GST Returns (30%)</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-ln-s3" />
                  <span>ROC Compliance (15%)</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-ln-primary" />
                  <span>Audits (10%)</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
