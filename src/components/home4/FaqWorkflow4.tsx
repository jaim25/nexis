'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronDown,
  CheckCircle2,
  MessageSquare,
  Layers,
  ShieldCheck,
  ArrowRight,
} from 'lucide-react';

const faqs4 = [
  {
    q: 'What is the difference between Old & New Tax Regime?',
    bullets: [
      'New Regime offers lower slab rates without exemptions (80C, 80D, HRA).',
      'Old Regime permits full eligible deduction claims for maximum net tax savings.',
      'Our team evaluates both options for your specific annual income level.',
    ],
  },
  {
    q: 'How long does company incorporation take in India?',
    bullets: [
      'Incorporation takes 3 to 7 working days, subject to MCA verification.',
      'Includes Name Approval (RUN/SPICe+), DIN, DSC, and PAN/TAN allocation.',
      'Post-incorporation MCA compliance calendar setup included.',
    ],
  },
  {
    q: 'Can Agrawal Mathur handle multi-state GST filings?',
    bullets: [
      'Yes, multi-state GST registration across all Indian states.',
      'Monthly/quarterly GSTR-1 and GSTR-3B filings with ITC reconciliation.',
      'Full audit representation & notice resolution.',
    ],
  },
];

const waveSteps = [
  {
    step: '1',
    title: 'CONSULTATION & AUDIT',
    subtitle: 'Step 01 - Initial Assessment',
    color: 'bg-nt-teal',
    borderColor: 'border-nt-teal',
    textColor: 'text-nt-ink',
    desc: 'Comprehensive review of your financial records, income sources, and compliance obligations.',
    bullets: [
      'Document audit & risk evaluation',
      'Identification of eligible deductions',
      'Compliant roadmap setting',
    ],
    icon: MessageSquare,
  },
  {
    step: '2',
    title: 'STRATEGY & PLANNING',
    subtitle: 'Step 02 - Custom Roadmap',
    color: 'bg-nt-orange',
    borderColor: 'border-orange-400',
    textColor: 'text-orange-950',
    desc: 'Crafting a customized tax minimization, GST structuring, and corporate governance plan.',
    bullets: ['Advance tax computation', 'Capital structuring advice', 'Audit control check'],
    icon: Layers,
  },
  {
    step: '3',
    title: 'EXECUTION & SUPPORT',
    subtitle: 'Step 03 - Filings & Monitoring',
    color: 'bg-nt-primary',
    borderColor: 'border-nt-gold',
    textColor: 'text-nt-ink',
    desc: 'Flawless e-filing execution, acknowledgment handling, and year-round continuous advisory.',
    bullets: [
      'E-filing with acknowledgment',
      'Ongoing ROC & GST tracking',
      'Dedicated CA advisory line',
    ],
    icon: ShieldCheck,
  },
];

export default function FaqWorkflow4() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [activeStep, setActiveStep] = useState<number>(0);
  const currentStep = waveSteps[activeStep];

  return (
    <section className="py-24 md:py-32 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xs font-extrabold uppercase tracking-[0.25em] text-nt-primary mb-2"
          >
            GUIDE
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="nt-display text-3xl sm:text-5xl text-nt-ink"
          >
            FAQ &amp; WORKFLOW
          </motion.h2>
          <div className="w-16 h-1 bg-nt-primary mx-auto rounded-full mt-3" />
        </div>

        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Golden Yellow Accordion Tabs */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-6 space-y-4"
          >
            {faqs4.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.q}
                  className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                    isOpen
                      ? 'bg-nt-primary text-nt-ink border-nt-primary elev-2'
                      : 'bg-nt-surface text-nt-ink border-nt-line hover:border-nt-primary'
                  }`}
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full p-6 text-left flex items-center justify-between gap-4 nt-display text-base sm:text-lg focus:outline-none"
                    aria-expanded={isOpen}
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      size={20}
                      className={`flex-shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180 text-nt-ink' : 'text-nt-slate'}`}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 pb-6 pt-0 space-y-2 border-t border-nt-line">
                          {faq.bullets.map((b, i) => (
                            <div
                              key={i}
                              className="flex items-start gap-2.5 text-xs sm:text-sm font-semibold text-nt-ink mt-2"
                            >
                              <CheckCircle2
                                size={16}
                                className="text-nt-ink flex-shrink-0 mt-0.5"
                              />
                              <span>{b}</span>
                            </div>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </motion.div>

          {/* Right Column: S-Curve Wave Flow Diagram (1 -> 2 -> 3) */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:col-span-6 flex flex-col items-center justify-center"
          >
            {/* Interactive S-Curve Flow Container */}
            <div className="w-full bg-nt-navy rounded-3xl p-8 border border-white/10 elev-3 text-white relative overflow-hidden">
              {/* S-Curve Path Connection Lines */}
              <div className="flex items-center justify-between relative mb-8">
                <svg
                  className="absolute left-0 right-0 top-1/2 -translate-y-1/2 w-full h-12 pointer-events-none z-0"
                  viewBox="0 0 300 40"
                >
                  <path
                    d="M 40 20 C 100 0, 200 40, 260 20"
                    fill="none"
                    stroke="#5645d4"
                    strokeWidth="4"
                    strokeDasharray="6 6"
                    className="animate-pulse"
                  />
                </svg>

                {waveSteps.map((w, idx) => {
                  const isSelected = activeStep === idx;
                  return (
                    <motion.button
                      key={w.step}
                      onClick={() => setActiveStep(idx)}
                      whileHover={{ scale: 1.15 }}
                      whileTap={{ scale: 0.95 }}
                      className={`relative z-10 w-16 h-16 sm:w-20 sm:h-20 rounded-full flex items-center justify-center nt-display text-2xl sm:text-3xl elev-3 border-4 transition-all ${
                        isSelected
                          ? `bg-gradient-to-br ${w.color} ${w.borderColor} ring-4 ring-nt-primary scale-110 `
                          : 'bg-nt-navy-mid border-white/15 text-white/60 hover:text-white'
                      }`}
                      aria-label={`Step ${w.step}`}
                    >
                      {w.step}
                    </motion.button>
                  );
                })}
              </div>

              {/* Active Step Dynamic Info Panel */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeStep}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.3 }}
                  className="bg-nt-navy-mid/90 rounded-2xl p-6 border border-white/10 text-left"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-extrabold uppercase tracking-widest text-nt-gold">
                      {currentStep.subtitle}
                    </span>
                    <span className="text-xs font-black bg-nt-primary text-nt-ink px-2.5 py-0.5 rounded-full">
                      STEP 0{activeStep + 1} OF 03
                    </span>
                  </div>

                  <h3 className="nt-display text-xl sm:text-2xl text-white mb-3">
                    {currentStep.title}
                  </h3>

                  <p className="text-sm text-white/70 leading-relaxed mb-4">{currentStep.desc}</p>

                  <div className="space-y-2 pt-2 border-t border-white/10">
                    {currentStep.bullets.map((b) => (
                      <div
                        key={b}
                        className="flex items-center gap-2 text-xs font-semibold text-white/80"
                      >
                        <CheckCircle2 size={14} className="text-nt-gold flex-shrink-0" />
                        <span>{b}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
