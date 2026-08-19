'use client';

import { motion } from 'framer-motion';
import { Printer, Info } from 'lucide-react';
import { useMemo, useState } from 'react';

import { complianceEvents as events, complianceCategories, daysUntil } from '@/lib/ca';

const categories = [...complianceCategories];

function DueBadge({ dateStr }: { dateStr: string }) {
  const days = daysUntil(dateStr);
  if (days < 0)
    return (
      <span className="px-2.5 py-1 rounded-md text-[0.65rem] font-bold bg-vivid-pink/10 text-vivid-pink border border-vivid-pink/20">
        Overdue
      </span>
    );
  if (days === 0)
    return (
      <span className="px-2.5 py-1 rounded-md text-[0.65rem] font-bold bg-vivid-pink/10 text-vivid-pink border border-vivid-pink/20">
        Due today
      </span>
    );
  if (days <= 7)
    return (
      <span className="px-2.5 py-1 rounded-md text-[0.65rem] font-bold bg-amber-50 text-amber-700 border border-amber-200">
        Due in {days} days
      </span>
    );
  return (
    <span className="px-2.5 py-1 rounded-md text-[0.65rem] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
      Due in {days} days
    </span>
  );
}

export default function ComplianceCalendar() {
  const [category, setCategory] = useState('All');

  const sorted = useMemo(
    () =>
      events
        .filter((e) => category === 'All' || e.tag === category)
        .slice()
        .sort((a, b) => a.date.localeCompare(b.date)),
    [category],
  );

  return (
    <div className="pt-28 pb-20 min-h-screen bg-brand-50 print:pt-8 print:pb-8">
      <div className="max-w-4xl mx-auto px-5 md:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 print:hidden">
          <div>
            <div className="text-xs font-bold uppercase tracking-widest text-royal-blue mb-4">
              Compliance Calendar
            </div>
            <h1 className="font-serif font-bold text-3xl md:text-4xl text-navy-900 max-w-lg">
              What&rsquo;s due, sorted by how soon
            </h1>
          </div>
          <button
            onClick={() => window.print()}
            className="flex items-center gap-2 px-5 py-3 bg-white border border-gray-200 text-navy-900 font-semibold rounded-xl hover:bg-gray-50 transition-colors flex-shrink-0"
          >
            <Printer size={17} /> Print / Save PDF
          </button>
        </div>

        <div className="flex flex-wrap gap-2 mb-8 print:hidden">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setCategory(c)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                category === c
                  ? 'bg-vivid-pink text-white'
                  : 'bg-white text-gray-500 border border-gray-200 hover:border-gray-300'
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="space-y-4 mb-12">
          {sorted.map((evt, idx) => {
            const d = new Date(evt.date);
            return (
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.06 }}
                key={evt.title + evt.date}
                className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 flex flex-col sm:flex-row sm:items-center gap-4 group hover:shadow-md transition-all print:shadow-none print:border-gray-300"
              >
                <div className="flex-shrink-0 w-16 h-16 bg-gradient-to-br from-royal-blue to-navy-900 rounded-xl flex flex-col items-center justify-center text-white print:bg-none print:border print:border-gray-400 print:text-navy-900">
                  <span className="text-xs font-semibold uppercase opacity-80">
                    {d.toLocaleDateString('en-IN', { month: 'short' })}
                  </span>
                  <span className="text-2xl font-bold leading-none">{d.getDate()}</span>
                </div>

                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-1 flex-wrap">
                    <h3 className="font-bold text-navy-900 text-lg group-hover:text-vivid-pink transition-colors">
                      {evt.title}
                    </h3>
                    <span className="px-2 py-0.5 text-[0.65rem] font-bold rounded bg-royal-blue/10 text-royal-blue border border-royal-blue/20">
                      {evt.tag}
                    </span>
                  </div>
                  <p className="text-sm text-gray-500">{evt.desc}</p>
                </div>

                <div className="print:hidden">
                  <DueBadge dateStr={evt.date} />
                </div>
              </motion.div>
            );
          })}
          {sorted.length === 0 && (
            <div className="text-center py-12 text-gray-500">
              No {category} deadlines on the calendar right now.
            </div>
          )}
        </div>

        <div className="bg-pastel-yellow/20 rounded-2xl p-6 border border-pastel-yellow/50 print:hidden">
          <h4 className="font-semibold text-navy-900 mb-3 flex items-center gap-2">
            <Info size={18} className="text-navy-700" /> Important Disclaimer
          </h4>
          <ul className="space-y-2 text-sm text-gray-600">
            <li>• Due dates are subject to change based on government notifications</li>
            <li>• Some due dates may be extended during holidays or special circumstances</li>
            <li>• Different rules may apply for different types of taxpayers</li>
            <li>
              • Always verify the latest due dates from official sources (Income Tax, GST, MCA,
              EPFO, ESIC)
            </li>
            <li>• Consult with your CA for personalized compliance requirements</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
