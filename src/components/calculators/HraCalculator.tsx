'use client';

import { useMemo, useState } from 'react';
import { Home } from 'lucide-react';
import { hraExemption } from '@/lib/calculators';
import { NumberField, ToggleField, CalcCard, ResultsPanel, ResultRow, ProportionBar, Rupee } from './shared';

export default function HraCalculator() {
  const [basic, setBasic] = useState(40_000);
  const [hra, setHra] = useState(18_000);
  const [rent, setRent] = useState(20_000);
  const [metro, setMetro] = useState(true);

  const result = useMemo(() => hraExemption(basic * 12, hra * 12, rent * 12, metro), [basic, hra, rent, metro]);

  return (
    <div className="grid lg:grid-cols-5 gap-6">
      <div className="lg:col-span-2">
        <CalcCard>
          <NumberField label="Basic + DA (monthly)" prefix="₹" value={basic} onChange={setBasic} step={1000} />
          <NumberField label="HRA received (monthly)" prefix="₹" value={hra} onChange={setHra} step={1000} />
          <NumberField label="Rent paid (monthly)" prefix="₹" value={rent} onChange={setRent} step={1000} />
          <ToggleField label="Metro city (Delhi, Mumbai, Kolkata, Chennai)" checked={metro} onChange={setMetro} />
        </CalcCard>
      </div>

      <div className="lg:col-span-3">
        <ResultsPanel>
          <div className="flex items-center gap-2 text-electric-cyan text-xs font-bold uppercase tracking-widest mb-5">
            <Home size={13} /> HRA Exemption (Annual)
          </div>
          <ResultRow label="Exempt from tax" value={<Rupee amount={result.exemptAmount} />} emphasize tone="positive" />
          <ResultRow label="Taxable HRA" value={<Rupee amount={result.taxableAmount} />} />
          <div className="pt-4 mt-2">
            <ProportionBar
              segments={[
                { label: 'Exempt', value: result.exemptAmount, className: 'bg-emerald-400' },
                { label: 'Taxable', value: result.taxableAmount, className: 'bg-vivid-pink' },
              ]}
            />
          </div>
          <p className="text-xs text-white/40 mt-5 pt-4 border-t border-white/10 leading-relaxed">
            Limited by <strong className="text-white/70">{result.limitingFactor}</strong> — the lowest of actual HRA, rent
            paid minus 10% of salary, and 50%/40% of basic salary, per Section 10(13A).
          </p>
        </ResultsPanel>
      </div>
    </div>
  );
}
