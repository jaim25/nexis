'use client';

import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { incomeTaxNewRegime, incomeTaxOldRegime } from '@/lib/calculators';
import { NumberField, ToggleField, CalcCard, Rupee } from './shared';

export default function IncomeTaxCalculator() {
  const [income, setIncome] = useState(12_00_000);
  const [salaried, setSalaried] = useState(true);
  const [deductions, setDeductions] = useState(1_50_000);

  const newRegime = useMemo(() => incomeTaxNewRegime(income, salaried), [income, salaried]);
  const oldRegime = useMemo(() => incomeTaxOldRegime(income, deductions, salaried), [income, deductions, salaried]);
  const recommended = newRegime.totalTax <= oldRegime.totalTax ? 'new' : 'old';
  const savings = Math.abs(newRegime.totalTax - oldRegime.totalTax);

  return (
    <div className="grid lg:grid-cols-5 gap-6">
      <div className="lg:col-span-2">
        <CalcCard>
          <NumberField label="Annual Gross Income" prefix="₹" value={income} onChange={setIncome} step={10000} />
          <ToggleField label="Salaried employee" checked={salaried} onChange={setSalaried} />
          <NumberField
            label="Deductions under Old Regime"
            prefix="₹"
            value={deductions}
            onChange={setDeductions}
            step={5000}
            hint="80C, 80D, HRA, home loan interest, etc."
          />
        </CalcCard>
      </div>

      <div className="lg:col-span-3 grid sm:grid-cols-2 gap-4">
        {[
          { key: 'new' as const, label: 'New Regime', result: newRegime },
          { key: 'old' as const, label: 'Old Regime', result: oldRegime },
        ].map(({ key, label, result }) => (
          <motion.div
            key={key}
            layout
            className={`relative rounded-2xl p-6 border-2 transition-colors ${
              recommended === key ? 'bg-navy-900 border-electric-cyan/40' : 'bg-white border-gray-100'
            }`}
          >
            {recommended === key && (
              <span className="absolute -top-3 left-6 flex items-center gap-1 px-3 py-1 rounded-full text-[0.65rem] font-bold uppercase tracking-widest bg-electric-cyan text-navy-900">
                <Sparkles size={11} /> Lower Tax
              </span>
            )}
            <div className={`text-xs font-bold uppercase tracking-widest mb-4 ${recommended === key ? 'text-electric-cyan' : 'text-gray-400'}`}>
              {label}
            </div>
            <div className={`text-3xl font-bold tabular-nums mb-1 ${recommended === key ? 'text-white' : 'text-navy-900'}`}>
              <Rupee amount={result.totalTax} />
            </div>
            <div className={`text-xs mb-5 ${recommended === key ? 'text-white/50' : 'text-gray-400'}`}>tax payable per year</div>

            <div className={`space-y-2 text-xs border-t pt-4 ${recommended === key ? 'border-white/10' : 'border-gray-100'}`}>
              {[
                ['Taxable income', result.taxableIncome, false],
                ['Rebate (87A)', result.rebate, result.rebate > 0],
                ['Surcharge', result.surcharge, false],
                ['Cess (4%)', result.cess, false],
              ].map(([l, v, negative]) => (
                <div key={l as string} className="flex justify-between">
                  <span className={recommended === key ? 'text-white/40' : 'text-gray-400'}>{l}</span>
                  <span className={`tabular-nums font-medium ${recommended === key ? 'text-white/70' : 'text-gray-600'}`}>
                    {negative && '−'}<Rupee amount={v as number} />
                  </span>
                </div>
              ))}
              <div className={`flex justify-between pt-2 mt-2 border-t font-semibold ${recommended === key ? 'border-white/10 text-white' : 'border-gray-100 text-navy-900'}`}>
                <span>Take-home</span>
                <span className="tabular-nums">
                  <Rupee amount={result.takeHome} />
                </span>
              </div>
            </div>
          </motion.div>
        ))}

        <div className="sm:col-span-2 flex items-center gap-2.5 text-sm text-gray-500 bg-brand-50 rounded-xl px-4 py-3">
          <Sparkles size={15} className="text-vivid-pink flex-shrink-0" />
          {savings > 0 ? (
            <span>
              The <strong className="text-navy-900">{recommended === 'new' ? 'New' : 'Old'} Regime</strong> saves you{' '}
              <strong className="text-navy-900"><Rupee amount={savings} /></strong> a year with these numbers.
            </span>
          ) : (
            <span>Both regimes work out equal at this income and deduction level.</span>
          )}
        </div>
      </div>
    </div>
  );
}
