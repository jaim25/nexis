'use client';

import { motion } from 'framer-motion';
import { Building, Shield, FileText, PieChart, ArrowUpRight } from 'lucide-react';

const darkServices = [
  {
    icon: Building,
    title: 'Corporate Solutions',
    desc: 'Full spectrum company incorporation (Pvt Ltd, Public, Section 8), governance, and corporate financial restructuring.',
    link: '#contact',
  },
  {
    icon: FileText,
    title: 'Tax Advisory & ITR',
    desc: 'Expert tax planning and hassle-free e-filing for individuals, firms, and corporates with maximum tax savings.',
    link: '#contact',
  },
  {
    icon: Shield,
    title: 'Audit & Compliance',
    desc: 'Risk-based statutory, internal, tax, and GST audits guaranteeing compliance with regulatory bodies.',
    link: '#contact',
  },
  {
    icon: PieChart,
    title: 'Asset Management',
    desc: 'Strategic financial advisory, cash flow budgeting, working capital optimization, and asset protection.',
    link: '#contact',
  },
];

export default function QualityServicesDark() {
  return (
    <section
      id="services"
      className="bg-[#0F0C1B] py-24 md:py-36 relative overflow-hidden text-white"
    >
      {/* Background Giant Text Watermark */}
      <div className="absolute inset-0 pointer-events-none flex items-center justify-center overflow-hidden opacity-10 select-none">
        <span className="ln-display text-[120px] sm:text-[180px] md:text-[240px] tracking-widest text-stroke-watermark uppercase">
          SERVICES
        </span>
      </div>

      {/* Ambient background glows */}
      <div className="absolute top-10 left-1/4 w-[500px] h-[500px] bg-ln-primary/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 right-1/4 w-[400px] h-[400px] bg-ln-primary/8 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-5 md:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider bg-ln-s1/95 text-ln-subtle border border-ln-line-2 mb-4"
          >
            Services
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="ln-display text-3xl sm:text-5xl md:text-6xl text-white"
          >
            Provide Quality Services.
          </motion.h2>
        </div>

        {/* 4 Cards Grid (White Cards over Dark Canvas) */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {darkServices.map((service, idx) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.12 }}
              whileHover={{ y: -10 }}
              className="bg-ln-s1 text-ln-ink rounded-3xl p-8 elev-3 border border-ln-line transition-all flex flex-col justify-between group"
            >
              <div>
                <div className="w-14 h-14 rounded-2xl bg-ln-s3 text-ln-primary flex items-center justify-center mb-6 group-hover:group-hover:bg-ln-primary group-hover:text-white transition-all elev-1">
                  <service.icon size={26} />
                </div>
                <h3 className="font-grotesk font-semibold text-2xl text-ln-ink mb-3">
                  {service.title}
                </h3>
                <p className="text-ln-subtle text-sm leading-relaxed mb-6">{service.desc}</p>
              </div>

              <a
                href={service.link}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-ln-primary hover:text-ln-ink uppercase tracking-wider group-hover:translate-x-1 transition-transform"
              >
                Learn More <ArrowUpRight size={14} />
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
