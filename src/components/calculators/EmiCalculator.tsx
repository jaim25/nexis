'use client';

import { useMemo, useState } from 'react';
import { Landmark } from 'lucide-react';
import { calculateEmi } from '@/lib/calculators';
import { NumberField, CalcCard, ResultsPanel, ResultRow, ProportionBar, Rupee } from './shared';

export default function EmiCalculator() {
  const [principal, setPrincipal] = useState(25_00_000);
  const [rate, setRate] = useState(8.5);
  const [years, setYears] = useState(20);

  const result = useMemo(() => calculateEmi(principal, rate, years * 12), [principal, rate, years]);

  return (
    <div className="grid lg:grid-cols-5 gap-6">
      <div className="lg:col-span-2">
        <CalcCard>
          <NumberField label="Loan Amount" prefix="₹" value={principal} onChange={setPrincipal} step={50000} />
          <NumberField label="Interest Rate" suffix="% p.a." value={rate} onChange={setRate} step={0.05} />
          <NumberField label="Tenure" suffix="years" value={years} onChange={setYears} step={1} />
        </CalcCard>
      </div>

      <div className="lg:col-span-3">
        <ResultsPanel>
          <div className="flex items-center gap-2 text-electric-cyan text-xs font-bold uppercase tracking-widest mb-5">
            <Landmark size={13} /> Monthly Instalment
          </div>
          <div className="text-3xl font-bold text-white tabular-nums mb-6">
            <Rupee amount={result.emi} /> <span className="text-sm font-medium text-white/40">/ month</span>
          </div>
          <ResultRow label="Principal amount" value={<Rupee amount={principal} />} />
          <ResultRow label="Total interest" value={<Rupee amount={result.totalInterest} />} />
          <ResultRow label="Total payment" value={<Rupee amount={result.totalPayment} />} />
          <div className="pt-4 mt-2">
            <ProportionBar
              segments={[
                { label: 'Principal', value: principal, className: 'bg-electric-cyan' },
                { label: 'Interest', value: result.totalInterest, className: 'bg-vivid-pink' },
              ]}
            />
          </div>
        </ResultsPanel>
      </div>
    </div>
  );
}
