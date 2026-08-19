'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Plus, Minus } from 'lucide-react';

const faqs = [
  {
    q: 'What documents are required to file Income Tax Returns (ITR)?',
    a: 'For salaried individuals, Form 16, Bank Statements, Interest Certificates, and investment proofs (80C, 80D) are needed. For businesses and self-employed professionals, profit & loss statements, balance sheets, GST summary returns, and bank statements are required.',
  },
  {
    q: 'How long does company registration take in India?',
    a: 'Company incorporation typically takes between 3 to 7 working days, subject to MCA portal response and document verification. Our team handles DSC, DIN, name reservation (RUN/SPICe+), and PAN/TAN allocation end-to-end.',
  },
  {
    q: 'Can Agrawal Mathur & Associates handle GST filings across multiple states?',
    a: 'Yes, we provide centralized multi-state GST registration, monthly GSTR-1 & GSTR-3B filings, input tax credit (ITC) reconciliation, and audit support for businesses operating nationwide across India.',
  },
  {
    q: 'What is the difference between New Tax Regime and Old Tax Regime?',
    a: 'The New Tax Regime offers lower tax slab rates but waives off most deductions (like 80C, 80D, HRA). The Old Tax Regime allows claiming all eligible deductions and exemptions. We evaluate both options for your specific income level to ensure maximum net savings.',
  },
  {
    q: 'Do you offer virtual consultations for clients outside Uttarakhand?',
    a: 'Yes! We serve clients across all major Indian cities and international NRIs via video calls, secure cloud document sharing, and phone consultations.',
  },
];

export default function Faq2() {
  const [expanded, setExpanded] = useState<number | null>(0);

  return (
    <section className="py-24 md:py-32 bg-ln-s1 relative">
      <div className="max-w-4xl mx-auto px-5 md:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider bg-ln-s3 text-ln-primary border border-ln-line-2 mb-4">
            FAQ
          </div>
          <h2 className="ln-display text-3xl sm:text-5xl text-ln-ink">
            Frequently Asked Questions
          </h2>
        </div>

        {/* Accordion List */}
        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = expanded === idx;
            return (
              <motion.div
                key={faq.q}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                  isOpen
                    ? 'bg-ln-s2 border-ln-line-2 elev-1'
                    : 'bg-ln-s1 border-ln-line hover:border-ln-line'
                }`}
              >
                <button
                  onClick={() => setExpanded(isOpen ? null : idx)}
                  className="w-full p-6 text-left flex items-center justify-between gap-4 font-grotesk font-semibold text-lg text-ln-ink focus:outline-none"
                  aria-expanded={isOpen}
                >
                  <span>{faq.q}</span>
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 transition-transform duration-300 ${
                      isOpen ? 'bg-ln-primary text-white rotate-180' : 'bg-ln-s3 text-ln-primary'
                    }`}
                  >
                    <ChevronDown size={18} />
                  </div>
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
                      <div className="px-6 pb-6 pt-0 text-ln-subtle text-sm sm:text-base leading-relaxed border-t border-ln-line/60 mt-1">
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
