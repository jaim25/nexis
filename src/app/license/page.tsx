'use client';

import { motion } from 'framer-motion';
import { ShieldCheck, RefreshCw, ExternalLink, Layers, Building2, CalendarClock } from 'lucide-react';
import { useLicenseData } from '@/components/license-provider';
import { LICENSE_CONFIG } from '@/lib/license-config';

export default function LicenseStatusPage() {
  const license = useLicenseData();
  const config = license.config || {};

  return (
    <div className="pt-28 pb-20 min-h-screen bg-brand-50">
      <div className="max-w-3xl mx-auto px-5 md:px-8">
        <div className="text-center mb-10">
          <span className="inline-block mb-3 px-4 py-1.5 rounded-full text-xs font-bold tracking-widest uppercase bg-emerald-100 text-emerald-700">
            Takneek Licensing
          </span>
          <h1 className="font-serif font-bold text-3xl md:text-4xl text-navy-900 mb-4">Site License Status</h1>
          <p className="text-gray-600 max-w-xl mx-auto">
            This site is licensed and managed through the Takneek platform. Details of the active plan are shown below.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-navy-900 rounded-2xl p-6 sm:p-8 shadow-xl relative overflow-hidden"
        >
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-emerald-500/15 text-emerald-400 flex items-center justify-center">
                <ShieldCheck size={22} />
              </div>
              <div>
                <div className="text-sm font-bold text-white">License Active</div>
                <div className="text-xs text-white/40">App ID: {LICENSE_CONFIG.APP_ID}</div>
              </div>
            </div>
            <button
              onClick={license.refresh}
              className="flex items-center gap-1.5 text-xs font-semibold text-electric-cyan hover:text-white transition-colors"
            >
              <RefreshCw size={13} /> Refresh
            </button>
          </div>

          <div className="grid sm:grid-cols-3 gap-4 mb-8">
            <div className="bg-white/5 border border-white/10 rounded-xl p-4">
              <div className="flex items-center gap-2 text-white/40 text-[0.65rem] uppercase tracking-widest font-bold mb-2">
                <Building2 size={13} /> Client
              </div>
              <div className="text-white font-semibold text-sm">{config.clinicName || config.ownerName || 'Agrawal Mathur & Associates'}</div>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-xl p-4">
              <div className="flex items-center gap-2 text-white/40 text-[0.65rem] uppercase tracking-widest font-bold mb-2">
                <Layers size={13} /> Plan
              </div>
              <div className="text-white font-semibold text-sm">{config.plan || '—'}</div>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-xl p-4">
              <div className="flex items-center gap-2 text-white/40 text-[0.65rem] uppercase tracking-widest font-bold mb-2">
                <CalendarClock size={13} /> Renews In
              </div>
              <div className="text-white font-semibold text-sm">
                {typeof config.daysRemaining === 'number' ? `${Math.floor(config.daysRemaining)} days` : '—'}
              </div>
            </div>
          </div>

          <div className="mb-8">
            <div className="text-white/40 text-[0.65rem] uppercase tracking-widest font-bold mb-3">Active Modules</div>
            <div className="flex flex-wrap gap-2">
              {license.modules.length > 0 ? (
                license.modules.map((m) => (
                  <span key={m} className="px-3 py-1.5 rounded-full text-xs font-medium bg-electric-cyan/15 text-electric-cyan border border-electric-cyan/30">
                    {m}
                  </span>
                ))
              ) : (
                <span className="text-white/40 text-sm">No add-on modules active on this plan.</span>
              )}
            </div>
          </div>

          <a
            href="https://account.takneek.in"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full flex items-center justify-center gap-2 bg-gradient-to-br from-vivid-pink to-rose-pink text-white py-3.5 rounded-xl text-sm font-semibold hover:shadow-lg hover:shadow-vivid-pink/25 transition-all"
          >
            Manage License at account.takneek.in <ExternalLink size={15} />
          </a>
        </motion.div>
      </div>
    </div>
  );
}
