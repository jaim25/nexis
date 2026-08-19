'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Receipt, Layers, Home, Landmark, TrendingUp } from 'lucide-react';
import IncomeTaxCalculator from '@/components/calculators/IncomeTaxCalculator';
import GstCalculator from '@/components/calculators/GstCalculator';
import HraCalculator from '@/components/calculators/HraCalculator';
import EmiCalculator from '@/components/calculators/EmiCalculator';
import SipCalculator from '@/components/calculators/SipCalculator';

const tools = [
  { id: 'income-tax', label: 'Income Tax', icon: Receipt, Component: IncomeTaxCalculator },
  { id: 'gst', label: 'GST', icon: Layers, Component: GstCalculator },
  { id: 'hra', label: 'HRA Exemption', icon: Home, Component: HraCalculator },
  { id: 'emi', label: 'Loan EMI', icon: Landmark, Component: EmiCalculator },
  { id: 'sip', label: 'SIP / Growth', icon: TrendingUp, Component: SipCalculator },
] as const;

export default function CalculatorsPage() {
  const [active, setActive] = useState<(typeof tools)[number]['id']>('income-tax');
  const activeTool = tools.find((t) => t.id === active)!;

  return (
    <div className="min-h-screen bg-brand-50">
      <section className="bg-navy-900 pt-28 pb-14 md:pb-16">
        <div className="max-w-7xl mx-auto px-5 md:px-8">
          <div className="text-[0.65rem] font-bold uppercase tracking-widest text-electric-cyan mb-3">
            Free Tools &middot; Updated for FY 2025&ndash;26
          </div>
          <h1 className="font-serif font-bold text-3xl md:text-4xl text-white max-w-2xl">
            Financial Calculators, Built by Service Professionals
          </h1>
          <p className="text-white/60 mt-3 max-w-xl">
            Run the numbers yourself — income tax, GST, HRA, loan EMI, and SIP growth. Same formulas we use for client work.
          </p>
        </div>
      </section>

      <div className="sticky top-[60px] z-30 bg-brand-50/95 backdrop-blur-sm border-b border-gray-200/70 -mt-px">
        <div className="max-w-7xl mx-auto px-5 md:px-8">
          <div className="flex gap-1.5 overflow-x-auto py-3 no-scrollbar">
            {tools.map((tool) => (
              <button
                key={tool.id}
                onClick={() => setActive(tool.id)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold whitespace-nowrap transition-colors flex-shrink-0 ${
                  active === tool.id ? 'bg-navy-900 text-white' : 'bg-white text-gray-500 border border-gray-200 hover:border-gray-300'
                }`}
              >
                <tool.icon size={15} /> {tool.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <section className="max-w-7xl mx-auto px-5 md:px-8 py-10 md:py-14">
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
          >
            <activeTool.Component />
          </motion.div>
        </AnimatePresence>

        <p className="text-xs text-gray-400 mt-10 max-w-2xl">
          These calculators give planning-stage estimates based on FY 2025&ndash;26 rules and do not model every edge case
          (e.g. marginal relief, capital gains, business income). For an exact computation, {' '}
          <a href="/#contact" className="text-vivid-pink font-semibold hover:underline">talk to our team</a>.
        </p>
      </section>
    </div>
  );
}
