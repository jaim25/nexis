'use client';

import { RefreshCw, ShieldCheck, Layers, CalendarClock } from 'lucide-react';
import { useLicenseData } from '@/components/license-provider';
import { LICENSE_CONFIG } from '@/lib/license-config';

export default function SettingsPage() {
  const license = useLicenseData();
  const config = license.config || {};

  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h1 className="text-xl font-black text-navy-900">Settings</h1>
        <p className="text-xs text-gray-500 mt-0.5">License, modules, and account status.</p>
      </div>

      <div className="bg-white rounded-2xl border border-gray-200 p-6 space-y-5">
        <div className="flex items-center justify-between border-b border-gray-100 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-vivid-pink/10 text-vivid-pink flex items-center justify-center">
              <ShieldCheck size={18} />
            </div>
            <div>
              <h2 className="text-sm font-black text-navy-900">License Status</h2>
              <p className="text-[11px] text-gray-400">App ID: {LICENSE_CONFIG.APP_ID}</p>
            </div>
          </div>
          <button onClick={license.refresh} className="flex items-center gap-1.5 text-xs font-bold text-vivid-pink hover:text-rose-600">
            <RefreshCw size={13} /> Refresh
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-gray-50 rounded-xl p-4">
            <div className="flex items-center gap-2 text-gray-400 text-[10px] uppercase font-bold mb-1.5">
              <Layers size={12} /> Plan
            </div>
            <div className="text-sm font-bold text-navy-900">{config.plan || '—'}</div>
          </div>
          <div className="bg-gray-50 rounded-xl p-4">
            <div className="flex items-center gap-2 text-gray-400 text-[10px] uppercase font-bold mb-1.5">
              <CalendarClock size={12} /> Renews In
            </div>
            <div className="text-sm font-bold text-navy-900">
              {typeof config.daysRemaining === 'number' ? `${Math.floor(config.daysRemaining)} days` : '—'}
            </div>
          </div>
          <div className="bg-gray-50 rounded-xl p-4">
            <div className="text-gray-400 text-[10px] uppercase font-bold mb-1.5">Client</div>
            <div className="text-sm font-bold text-navy-900 truncate">{config.clinicName || 'Agrawal Mathur & Associates'}</div>
          </div>
        </div>

        <div>
          <p className="text-[10px] uppercase font-bold text-gray-400 mb-2">Active Modules</p>
          <div className="flex flex-wrap gap-2">
            {license.modules.length > 0 ? (
              license.modules.map((m) => (
                <span key={m} className="px-3 py-1 rounded-full text-[11px] font-medium bg-vivid-pink/10 text-vivid-pink border border-vivid-pink/20">
                  {m}
                </span>
              ))
            ) : (
              <span className="text-gray-400 text-sm">No modules active.</span>
            )}
          </div>
        </div>

        <a
          href="https://account.takneek.in"
          target="_blank"
          rel="noopener noreferrer"
          className="block w-full text-center bg-navy-900 text-white py-3 rounded-xl text-xs font-black uppercase tracking-widest hover:bg-navy-800 transition-all"
        >
          Manage License at account.takneek.in
        </a>
      </div>
    </div>
  );
}
