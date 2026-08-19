'use client';

import { useState, useEffect, useMemo } from 'react';
import { Loader2, CheckCircle2, Circle, AlertTriangle } from 'lucide-react';
import { LICENSE_CONFIG } from '@/lib/license-config';
import { moduleApiFetch } from '@/lib/module-client';

interface DueItem {
  clientId: string;
  clientName: string;
  key: string;
  label: string;
  dueDate: string;
  periodLabel: string;
  filingKey: string;
  filed: boolean;
  overdue: boolean;
}

type Tab = 'overdue' | 'upcoming' | 'filed';

const fmtDate = (iso: string) =>
  new Date(iso + 'T00:00:00').toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });

export default function CompliancePage() {
  const licenseKey = typeof window !== 'undefined' ? localStorage.getItem('TAKNEEK_LICENSE_KEY') || '' : '';
  const license = { key: licenseKey, hubUrl: LICENSE_CONFIG.LICENSE_SERVER_URL };

  const [items, setItems] = useState<DueItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [tab, setTab] = useState<Tab>('overdue');
  const [busyKey, setBusyKey] = useState<string | null>(null);

  const load = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await moduleApiFetch(license, '/api/module/compliance');
      const flat: DueItem[] = (data.board || []).flatMap((c: any) =>
        c.items.map((it: any) => ({ ...it, clientId: c.clientId, clientName: c.clientName }))
      );
      flat.sort((a, b) => (a.overdue === b.overdue ? a.dueDate.localeCompare(b.dueDate) : a.overdue ? -1 : 1));
      setItems(flat);
    } catch (e: any) {
      setError(e.message || 'Failed to load compliance board');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (licenseKey) load();
  }, [licenseKey]);

  const toggleFiled = async (item: DueItem) => {
    setBusyKey(item.filingKey);
    const nextFiled = !item.filed;
    setItems((prev) => prev.map((it) => (it.filingKey === item.filingKey ? { ...it, filed: nextFiled, overdue: nextFiled ? false : it.overdue } : it)));
    try {
      await moduleApiFetch(license, '/api/module/compliance', {
        method: 'PATCH',
        body: JSON.stringify({ filingKey: item.filingKey, filed: nextFiled }),
      });
    } catch (e: any) {
      alert(e.message || 'Update failed');
      load();
    } finally {
      setBusyKey(null);
    }
  };

  const counts = useMemo(
    () => ({
      overdue: items.filter((i) => i.overdue).length,
      upcoming: items.filter((i) => !i.filed && !i.overdue).length,
      filed: items.filter((i) => i.filed).length,
    }),
    [items]
  );

  const visible = items.filter((i) => (tab === 'overdue' ? i.overdue : tab === 'filed' ? i.filed : !i.filed && !i.overdue));

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-black text-navy-900">Compliance</h1>
        <p className="text-xs text-gray-500 mt-0.5">Due dates computed from every active client's registrations</p>
      </div>

      <div className="flex bg-gray-100 rounded-xl p-1 w-fit">
        {([
          ['overdue', 'Overdue', counts.overdue],
          ['upcoming', 'Upcoming', counts.upcoming],
          ['filed', 'Filed', counts.filed],
        ] as [Tab, string, number][]).map(([key, label, count]) => (
          <button
            key={key}
            onClick={() => setTab(key)}
            className={`px-4 py-2 rounded-lg text-xs font-black uppercase tracking-widest transition-all ${
              tab === key ? 'bg-white shadow-sm text-navy-900' : 'text-gray-400'
            }`}
          >
            {label} <span className="ml-1 text-gray-400">{count}</span>
          </button>
        ))}
      </div>

      <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
        {loading ? (
          <div className="p-12 flex justify-center text-gray-400">
            <Loader2 className="animate-spin" size={20} />
          </div>
        ) : error ? (
          <div className="p-8 text-center text-sm text-red-500">{error}</div>
        ) : !visible.length ? (
          <div className="p-12 text-center text-sm text-gray-400">
            {tab === 'overdue' ? 'Nothing overdue.' : tab === 'filed' ? 'Nothing marked filed yet.' : 'Nothing due in the next 120 days.'}
          </div>
        ) : (
          <div className="divide-y divide-gray-100">
            {visible.map((item) => (
              <div key={item.filingKey} className="p-4 flex items-center justify-between gap-4 hover:bg-gray-50/50">
                <button
                  onClick={() => toggleFiled(item)}
                  disabled={busyKey === item.filingKey}
                  className="shrink-0 disabled:opacity-50"
                  title={item.filed ? 'Mark as pending' : 'Mark as filed'}
                >
                  {busyKey === item.filingKey ? (
                    <Loader2 size={20} className="animate-spin text-gray-300" />
                  ) : item.filed ? (
                    <CheckCircle2 size={20} className="text-emerald-500" />
                  ) : (
                    <Circle size={20} className="text-gray-300" />
                  )}
                </button>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className={`text-sm font-bold ${item.filed ? 'text-gray-400 line-through' : 'text-navy-900'}`}>{item.label}</span>
                    {item.overdue && (
                      <span className="flex items-center gap-1 px-2 py-0.5 bg-red-50 text-red-600 rounded-full text-[9px] font-bold uppercase">
                        <AlertTriangle size={10} /> Overdue
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-gray-500 mt-0.5">
                    {item.clientName} · {item.periodLabel}
                  </p>
                </div>
                <span className="text-xs font-bold text-gray-500 shrink-0">{fmtDate(item.dueDate)}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
