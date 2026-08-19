'use client';

import { useMemo, useState } from 'react';
import { ArrowLeftRight } from 'lucide-react';
import { gstCalculate } from '@/lib/calculators';
import { NumberField, CalcCard, ResultsPanel, ResultRow, Rupee } from './shared';

const RATES = [5, 12, 18, 28];

export default function GstCalculator() {
  const [amount, setAmount] = useState(10_000);
  const [rate, setRate] = useState(18);
  const [mode, setMode] = useState<'exclusive' | 'inclusive'>('exclusive');

  const result = useMemo(() => gstCalculate(amount, rate, mode), [amount, rate, mode]);

  return (
    <div className="grid lg:grid-cols-5 gap-6">
      <div className="lg:col-span-2">
        <CalcCard>
          <div className="flex rounded-xl bg-gray-100 p-1">
            {(['exclusive', 'inclusive'] as const).map((m) => (
              <button
                key={m}
                onClick={() => setMode(m)}
                className={`flex-1 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wide transition-colors ${
                  mode === m ? 'bg-white text-vivid-pink shadow-sm' : 'text-gray-500'
                }`}
              >
                {m === 'exclusive' ? 'Add GST' : 'Remove GST'}
              </button>
            ))}
          </div>

          <NumberField
            label={mode === 'exclusive' ? 'Amount (before GST)' : 'Amount (GST included)'}
            prefix="₹"
            value={amount}
            onChange={setAmount}
            step={100}
          />

          <div>
            <span className="block text-sm font-semibold text-navy-900 mb-2">GST Rate</span>
            <div className="grid grid-cols-4 gap-2">
              {RATES.map((r) => (
                <button
                  key={r}
                  onClick={() => setRate(r)}
                  className={`py-2.5 rounded-lg text-sm font-bold transition-colors ${
                    rate === r ? 'bg-vivid-pink text-white' : 'bg-gray-50 text-gray-500 hover:bg-gray-100'
                  }`}
                >
                  {r}%
                </button>
              ))}
            </div>
            <div className="mt-2">
              <NumberField label="Custom rate" suffix="%" value={rate} onChange={setRate} step={0.5} />
            </div>
          </div>
        </CalcCard>
      </div>

      <div className="lg:col-span-3">
        <ResultsPanel>
          <div className="flex items-center gap-2 text-electric-cyan text-xs font-bold uppercase tracking-widest mb-5">
            <ArrowLeftRight size={13} /> Breakdown
          </div>
          <ResultRow label="Base amount" value={<Rupee amount={result.baseAmount} />} />
          <ResultRow label={`GST (${rate}%)`} value={<Rupee amount={result.gstAmount} />} />
          <ResultRow label="Total amount" value={<Rupee amount={result.totalAmount} />} emphasize />
        </ResultsPanel>
      </div>
    </div>
  );
}
