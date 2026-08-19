'use client';

import { useMemo, useState } from 'react';
import { TrendingUp } from 'lucide-react';
import { calculateSip, calculateLumpsum } from '@/lib/calculators';
import { NumberField, CalcCard, ResultsPanel, ResultRow, ProportionBar, Rupee } from './shared';

export default function SipCalculator() {
  const [mode, setMode] = useState<'sip' | 'lumpsum'>('sip');
  const [amount, setAmount] = useState(10_000);
  const [returnRate, setReturnRate] = useState(12);
  const [years, setYears] = useState(10);

  const result = useMemo(
    () => (mode === 'sip' ? calculateSip(amount, returnRate, years * 12) : calculateLumpsum(amount, returnRate, years)),
    [mode, amount, returnRate, years]
  );

  return (
    <div className="grid lg:grid-cols-5 gap-6">
      <div className="lg:col-span-2">
        <CalcCard>
          <div className="flex rounded-xl bg-gray-100 p-1">
            {(['sip', 'lumpsum'] as const).map((m) => (
              <button
                key={m}
                onClick={() => setMode(m)}
                className={`flex-1 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wide transition-colors ${
                  mode === m ? 'bg-white text-vivid-pink shadow-sm' : 'text-gray-500'
                }`}
              >
                {m === 'sip' ? 'Monthly SIP' : 'One-time'}
              </button>
            ))}
          </div>
          <NumberField
            label={mode === 'sip' ? 'Monthly Investment' : 'Investment Amount'}
            prefix="₹"
            value={amount}
            onChange={setAmount}
            step={500}
          />
          <NumberField label="Expected Return" suffix="% p.a." value={returnRate} onChange={setReturnRate} step={0.5} />
          <NumberField label="Time Period" suffix="years" value={years} onChange={setYears} step={1} />
        </CalcCard>
      </div>

      <div className="lg:col-span-3">
        <ResultsPanel>
          <div className="flex items-center gap-2 text-electric-cyan text-xs font-bold uppercase tracking-widest mb-5">
            <TrendingUp size={13} /> Projected Value
          </div>
          <div className="text-3xl font-bold text-white tabular-nums mb-6">
            <Rupee amount={result.futureValue} />
          </div>
          <ResultRow label="Invested amount" value={<Rupee amount={result.investedAmount} />} />
          <ResultRow label="Estimated returns" value={<Rupee amount={result.estimatedReturns} />} tone="positive" />
          <div className="pt-4 mt-2">
            <ProportionBar
              segments={[
                { label: 'Invested', value: result.investedAmount, className: 'bg-electric-cyan' },
                { label: 'Returns', value: result.estimatedReturns, className: 'bg-emerald-400' },
              ]}
            />
          </div>
          <p className="text-xs text-white/40 mt-5 pt-4 border-t border-white/10 leading-relaxed">
            Returns are illustrative and not guaranteed — actual mutual fund/market performance will vary.
          </p>
        </ResultsPanel>
      </div>
    </div>
  );
}
