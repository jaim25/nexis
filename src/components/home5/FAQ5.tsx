'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    question: 'What services does Agrawal Mathur & Associates offer?',
    answer:
      'We offer a comprehensive suite of financial services including statutory audits, tax advisory (direct and indirect), corporate compliance, bookkeeping, financial reporting, and start-up advisory tailored to your unique business needs.',
  },
  {
    question: 'How long does company incorporation take?',
    answer:
      'Typically, company incorporation takes between 7 to 14 working days, depending on name availability, document readiness, and the current processing times at the Ministry of Corporate Affairs.',
  },
  {
    question: 'What is the difference between Old and New Tax Regime?',
    answer:
      'The Old Tax Regime offers various deductions (like 80C, HRA, etc.) but has higher tax rates. The New Tax Regime offers lower tax rates but removes most exemptions and deductions. The better choice depends on your specific income and investments.',
  },
  {
    question: 'Do you handle multi-state GST filings?',
    answer:
      'Yes, our team is equipped to manage multi-state GST registrations and filings, ensuring compliance across all jurisdictions your business operates in while optimizing input tax credit.',
  },
  {
    question: 'What are your consultation fees?',
    answer:
      'Our fees vary depending on the complexity and scope of the services required. We offer transparent pricing structures and would be happy to provide a custom quote after an initial free consultation.',
  },
];

export default function FAQ5() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-24 bg-fg-mint">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm font-bold tracking-wider uppercase mb-3 inline-block"
            style={{ color: 'var(--color-fg-ink)' }}
          >
            FAQ
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl fg-display text-fg-ink"
          >
            Frequently Asked Questions
          </motion.h2>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;

            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white rounded-xl border overflow-hidden transition-colors"
                style={{
                  borderColor: isOpen ? 'var(--color-fg-ink)' : 'var(--color-fg-line)',
                  borderLeftWidth: isOpen ? '3px' : '1px',
                }}
              >
                <button
                  onClick={() => toggleFaq(idx)}
                  className="w-full text-left p-6 flex justify-between items-center focus:outline-none"
                >
                  <span
                    className="fg-display font-medium text-base md:text-lg pr-8 transition-colors"
                    style={{ color: isOpen ? 'var(--color-fg-ink)' : 'var(--color-fg-ink)' }}
                  >
                    {faq.question}
                  </span>
                  <motion.div
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.2 }}
                    className="flex-shrink-0 text-fg-mute"
                  >
                    <ChevronDown className="w-5 h-5" />
                  </motion.div>
                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="px-6 pb-6 text-sm text-fg-mute leading-relaxed">
                        {faq.answer}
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
