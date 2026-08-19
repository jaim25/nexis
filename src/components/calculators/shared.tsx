'use client';

import { ReactNode } from 'react';
import { formatINR } from '@/lib/calculators';

export function NumberField({
  label,
  value,
  onChange,
  prefix,
  suffix,
  step,
  hint,
}: {
  label: string;
  value: number;
  onChange: (v: number) => void;
  prefix?: string;
  suffix?: string;
  step?: number;
  hint?: string;
}) {
  return (
    <label className="block">
      <span className="block text-sm font-semibold text-navy-900 mb-1.5">{label}</span>
      <div className="relative">
        {prefix && (
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-sm font-semibold text-gray-400">{prefix}</span>
        )}
        <input
          type="number"
          inputMode="decimal"
          value={Number.isFinite(value) ? value : ''}
          onChange={(e) => onChange(e.target.value === '' ? 0 : Number(e.target.value))}
          step={step ?? 'any'}
          className={`w-full py-3 rounded-xl bg-gray-50 border border-gray-200 focus:bg-white focus:border-vivid-pink focus:ring-2 focus:ring-vivid-pink/20 outline-none transition-all text-navy-900 font-semibold ${
            prefix ? 'pl-9' : 'pl-4'
          } ${suffix ? 'pr-10' : 'pr-4'}`}
        />
        {suffix && (
          <span className="absolute right-4 top-1/2 -translate-y-1/2 text-sm font-semibold text-gray-400">{suffix}</span>
        )}
      </div>
      {hint && <span className="block text-xs text-gray-400 mt-1.5">{hint}</span>}
    </label>
  );
}

export function ToggleField({ label, checked, onChange }: { label: string; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <label className="flex items-center justify-between gap-4 py-1 cursor-pointer select-none">
      <span className="text-sm font-semibold text-navy-900">{label}</span>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={`relative w-11 h-6 rounded-full transition-colors flex-shrink-0 ${checked ? 'bg-vivid-pink' : 'bg-gray-300'}`}
      >
        <span className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow transition-transform ${checked ? 'translate-x-5' : ''}`} />
      </button>
    </label>
  );
}

export function ResultRow({ label, value, emphasize, tone }: { label: string; value: ReactNode; emphasize?: boolean; tone?: 'default' | 'positive' | 'negative' }) {
  const toneClass = tone === 'positive' ? 'text-emerald-600' : tone === 'negative' ? 'text-vivid-pink' : 'text-navy-900';
  return (
    <div className={`flex items-center justify-between gap-4 ${emphasize ? 'py-3' : 'py-2.5'} border-b border-white/10 last:border-0`}>
      <span className={emphasize ? 'text-sm font-semibold text-white/70' : 'text-sm text-white/50'}>{label}</span>
      <span className={`font-bold tabular-nums ${emphasize ? `text-2xl ${toneClass === 'text-navy-900' ? 'text-white' : toneClass}` : 'text-sm text-white/90'}`}>
        {value}
      </span>
    </div>
  );
}

export function Rupee({ amount }: { amount: number }) {
  return <>&#8377;{formatINR(amount)}</>;
}

export function ProportionBar({
  segments,
}: {
  segments: { label: string; value: number; className: string }[];
}) {
  const total = segments.reduce((s, seg) => s + Math.max(0, seg.value), 0) || 1;
  return (
    <div>
      <div className="flex h-2.5 rounded-full overflow-hidden bg-white/10">
        {segments.map((seg) => (
          <div key={seg.label} className={seg.className} style={{ width: `${(Math.max(0, seg.value) / total) * 100}%` }} />
        ))}
      </div>
      <div className="flex flex-wrap gap-x-5 gap-y-1.5 mt-3">
        {segments.map((seg) => (
          <div key={seg.label} className="flex items-center gap-1.5 text-xs text-white/60">
            <span className={`w-2 h-2 rounded-full ${seg.className}`} />
            {seg.label}
          </div>
        ))}
      </div>
    </div>
  );
}

export function CalcCard({ children }: { children: ReactNode }) {
  return <div className="bg-white rounded-2xl p-6 sm:p-7 border border-gray-100 shadow-sm space-y-5">{children}</div>;
}

export function ResultsPanel({ children }: { children: ReactNode }) {
  return (
    <div className="bg-gradient-to-br from-navy-900 to-navy-950 rounded-2xl p-6 sm:p-7 lg:sticky lg:top-28">
      {children}
    </div>
  );
}
