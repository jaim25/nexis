'use client';

import { motion } from 'framer-motion';
import { Calculator, ShieldCheck, FileSpreadsheet, Building2, ArrowRight } from 'lucide-react';

const gridFeatures = [
  {
    icon: Calculator,
    title: 'Tax Advisory & Planning',
    desc: 'Strategic income tax structuring and legally backed deduction strategies for high-net-worth individuals and corporate entities.',
  },
  {
    icon: ShieldCheck,
    title: 'GST & ROC Compliance',
    desc: 'Timely filing of monthly GSTR returns, reconciliation of ITC, ROC annual returns, and director KYC adherence.',
  },
  {
    icon: FileSpreadsheet,
    title: 'Statutory Audits',
    desc: 'Rigorous risk-based statutory audits, internal financial controls evaluation, and stock audits delivered on time.',
  },
  {
    icon: Building2,
    title: 'Startup & Corporate Inc.',
    desc: 'Seamless Private Limited and LLP incorporation, DPIIT recognition, ESOP planning, and MCA registry filing.',
  },
];

export default function SplitFeatures() {
  return (
    <section className="py-20 md:py-28 bg-ln-s1 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column Text & CTA */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider bg-ln-s3 text-ln-primary border border-ln-line-2 mb-6">
              Financial Insights
            </div>

            <h2 className="ln-display text-3xl sm:text-4xl md:text-5xl text-ln-ink leading-[1.18] mb-6 text-balance">
              Investment Views And Financial Market Data
            </h2>

            <p className="text-ln-subtle text-base md:text-lg leading-relaxed mb-8">
              At Agrawal Mathur &amp; Associates, we combine decades of regulatory expertise with
              modern financial analytics to give your business clarity, total compliance, and
              sustainable growth.
            </p>

            <a
              href="#services"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm font-semibold text-white bg-ln-primary hover:elev-3 transition-all hover:-translate-y-0.5"
            >
              Read More <ArrowRight size={16} />
            </a>
          </motion.div>

          {/* Right Column: 2x2 Grid of Floating Cards */}
          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-6">
            {gridFeatures.map((feat, idx) => (
              <motion.div
                key={feat.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                whileHover={{ y: -8 }}
                className="bg-ln-s1 rounded-3xl p-7 elev-1 hover:elev-3 border border-ln-line transition-all group"
              >
                <div className="w-14 h-14 rounded-2xl bg-ln-s3 text-ln-primary flex items-center justify-center mb-5 group-hover:group-hover:bg-ln-primary group-hover:text-white transition-all elev-1">
                  <feat.icon size={26} />
                </div>
                <h3 className="font-grotesk font-semibold text-xl text-ln-ink mb-2">
                  {feat.title}
                </h3>
                <p className="text-sm text-ln-subtle leading-relaxed">{feat.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
