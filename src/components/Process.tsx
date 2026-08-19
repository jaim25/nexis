'use client';

import { motion } from 'framer-motion';
import { MessageSquare, ClipboardCheck, FileCheck2, LifeBuoy } from 'lucide-react';

const steps = [
  {
    icon: MessageSquare,
    title: 'Consultation',
    time: 'Day 1',
    desc: 'We understand your financial goals, business structure, and compliance needs in a free initial consultation.',
  },
  {
    icon: ClipboardCheck,
    title: 'Assessment',
    time: 'Day 2–3',
    desc: 'Our team reviews your documents and financials to identify obligations, risks, and opportunities.',
  },
  {
    icon: FileCheck2,
    title: 'Execution',
    time: 'Day 3–10',
    desc: 'Filings, registrations, and advisory delivered accurately, on time, and in full compliance.',
  },
  {
    icon: LifeBuoy,
    title: 'Ongoing Support',
    time: 'Every month after',
    desc: 'Continuous compliance tracking and proactive advisory so you are never caught off guard.',
  },
];

export default function Process() {
  return (
    <section id="process" className="py-24 md:py-32 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <div className="max-w-2xl mb-16">
          <div className="text-xs font-bold uppercase tracking-widest text-sp-primary-deep mb-4">
            03 &mdash; How We Work
          </div>
          <h2 className="sp-display text-3xl md:text-5xl text-sp-ink leading-tight text-balance">
            From first call to filed and forgotten &mdash; a typical timeline.
          </h2>
        </div>

        <div className="relative grid sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10">
          <div className="hidden lg:block absolute top-8 left-[12.5%] right-[12.5%] h-px bg-gray-200" />

          {steps.map((step, idx) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: idx * 0.12 }}
              className="relative"
            >
              <div className="relative z-10 w-16 h-16 rounded-2xl flex items-center justify-center mb-5 bg-sp-dark text-sp-primary">
                <step.icon size={24} strokeWidth={1.75} />
              </div>
              <span className="text-xs font-bold text-sp-primary tracking-widest uppercase mb-2 block">
                {step.time}
              </span>
              <h3 className="sp-display text-xl text-sp-ink mb-2">{step.title}</h3>
              <p className="text-sm text-sp-mute leading-relaxed">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
