'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ShieldAlert, KeyRound, RefreshCw, Zap, Clock } from 'lucide-react';
import { useLicense, LicenseStatus } from '@/hooks/use-license';

const LicenseContext = createContext<LicenseStatus | null>(null);

export function LicenseProvider({
  children,
  licenseKey: initialKey,
}: {
  children: React.ReactNode;
  licenseKey?: string;
}) {
  const [activeKey, setActiveKey] = useState(initialKey || '');
  const [inputKey, setInputKey] = useState('');
  const license = useLicense(activeKey);

  useEffect(() => {
    const savedKey = localStorage.getItem('TAKNEEK_LICENSE_KEY');
    if (savedKey && !activeKey) {
      setActiveKey(savedKey);
    }
  }, []);

  useEffect(() => {
    if (license.isValid && activeKey) {
      localStorage.setItem('TAKNEEK_LICENSE_KEY', activeKey);
    }
  }, [license.isValid, activeKey]);

  const handleActivate = () => {
    if (inputKey.trim()) {
      setActiveKey(inputKey.trim());
    }
  };

  if (license.status === 'LOADING') {
    return (
      <div className="fixed inset-0 bg-brand-50 flex flex-col items-center justify-center p-6 text-center z-[9999]">
        <RefreshCw className="w-10 h-10 text-vivid-pink animate-spin mb-4" />
        <h2 className="font-serif text-xl font-bold text-navy-900">Synchronizing License</h2>
        <p className="text-navy-500 text-sm mt-2">Connecting to Takneek Licensing Node…</p>
      </div>
    );
  }

  if (!license.isValid) {
    const isSuspended = license.status === 'SUSPENDED';

    return (
      <div className="fixed inset-0 mesh-bg flex items-center justify-center p-6 z-[9999] overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="max-w-md w-full glass-card rounded-[2rem] p-8 sm:p-10 text-center space-y-6 my-10"
        >
          <div className="w-16 h-16 bg-vivid-pink/15 text-vivid-pink rounded-2xl flex items-center justify-center mx-auto">
            {isSuspended ? <Clock size={30} /> : <ShieldAlert size={30} />}
          </div>

          <div className="space-y-2">
            <h1 className="font-serif text-2xl font-bold text-white">
              {isSuspended ? 'Renewal Required' : 'Activation Required'}
            </h1>
            <p className="text-white/60 text-sm leading-relaxed">
              {isSuspended ? (
                'This site is temporarily paused pending renewal.'
              ) : (
                <>
                  This site is managed by the{' '}
                  <span className="font-semibold text-electric-cyan">Takneek</span> licensing
                  platform.
                </>
              )}
            </p>
          </div>

          {!isSuspended && (
            <div className="p-2 bg-white/5 rounded-3xl border border-white/10 flex flex-col gap-2">
              <div className="relative">
                <KeyRound
                  size={14}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40"
                />
                <input
                  type="text"
                  placeholder="Enter License Key (TK-XXXX…)"
                  value={inputKey}
                  onChange={(e) => setInputKey(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleActivate()}
                  className="w-full bg-white/95 border border-white/20 rounded-2xl pl-10 pr-4 py-4 text-xs font-bold text-navy-900 outline-none focus-visible:ring-2 focus-visible:ring-electric-cyan uppercase placeholder:text-navy-400 placeholder:normal-case"
                />
              </div>
              <button
                onClick={handleActivate}
                className="w-full bg-gradient-to-br from-vivid-pink to-rose-pink text-white py-4 rounded-2xl text-[11px] font-bold uppercase tracking-widest hover:shadow-lg hover:shadow-vivid-pink/30 transition-all flex items-center justify-center gap-2"
              >
                <Zap size={14} /> Validate &amp; Unlock
              </button>
            </div>
          )}

          <div className="p-5 bg-white/5 rounded-2xl border border-white/10 text-left space-y-3">
            <div className="flex items-center justify-between gap-3">
              <span className="text-[10px] font-bold uppercase tracking-widest text-white/40">
                Status
              </span>
              <span className="text-[11px] font-bold text-vivid-pink">{license.status}</span>
            </div>
            <p className="text-[11px] text-white/50 leading-relaxed">
              {license.message || 'Please enter a valid license key to access this site.'}
            </p>
          </div>

          {isSuspended && (
            <a
              href="https://account.takneek.in"
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full bg-gradient-to-br from-vivid-pink to-rose-pink text-white py-4 rounded-2xl text-[11px] font-bold uppercase tracking-widest hover:shadow-lg hover:shadow-vivid-pink/30 transition-all"
            >
              Renew at account.takneek.in
            </a>
          )}

          <p className="text-[10px] font-bold text-white/30 uppercase tracking-widest pt-1">
            Contact <span className="text-electric-cyan">Takneek Support</span> for assistance
          </p>
        </motion.div>
      </div>
    );
  }

  return <LicenseContext.Provider value={license}>{children}</LicenseContext.Provider>;
}

export const useLicenseData = () => {
  const context = useContext(LicenseContext);
  if (!context) throw new Error('useLicenseData must be used within LicenseProvider');
  return context;
};
