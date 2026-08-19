'use client';

import { useState, useEffect } from 'react';
import { LICENSE_CONFIG } from '@/lib/license-config';
import { verifyEntitlement } from '@/lib/entitlement-verify';

function entitlementCacheKey(licenseKey: string) {
  return `TAKNEEK_ENTITLEMENT_CACHE_${licenseKey}`;
}

// Fallback used only when the live handshake fails (e.g. a Hub outage on a
// cold page load). Trusts nothing that isn't cryptographically verified:
// modules/isValid can only come from a signature the Hub actually produced,
// scoped to this exact license and domain, and still inside its grace
// window — a hand-edited localStorage entry can't satisfy any of that.
async function tryLoadCachedEntitlement(licenseKey: string) {
  try {
    const raw = localStorage.getItem(entitlementCacheKey(licenseKey));
    if (!raw) return null;
    const { entitlement, signature } = JSON.parse(raw);
    const payload = await verifyEntitlement(entitlement, signature, LICENSE_CONFIG.VERIFY_PUBLIC_KEY);
    if (!payload) return null;
    if (payload.licenseKey !== licenseKey) return null;
    const domain = window.location.hostname === 'localhost' ? 'localhost' : window.location.hostname;
    if (payload.domain !== domain) return null;
    if (payload.exp < Date.now()) return null;
    return payload;
  } catch {
    return null;
  }
}

export interface LicenseStatus {
  isValid: boolean;
  status: 'LOADING' | 'VALID' | 'INVALID' | 'UNAUTHORIZED_DOMAIN' | 'SUSPENDED' | 'APP_MISMATCH' | 'ERROR';
  config: any;
  modules: string[];
  marketplace: any[];
  moduleScripts: { [key: string]: string };
  navigation: any[];
  message?: string;
  refresh: () => void;
  updateAddons: (newAddons: string[]) => Promise<boolean>;
}

export function useLicense(licenseKey?: string) {
  const [licenseState, setLicenseState] = useState<LicenseStatus>({
    isValid: false,
    status: 'LOADING',
    config: null,
    modules: [],
    marketplace: [],
    moduleScripts: {},
    navigation: [],
    refresh: () => {},
    updateAddons: async () => false
  });

  const [refreshTrigger, setRefreshTrigger] = useState(0);
  const refresh = () => setRefreshTrigger((prev) => prev + 1);

  useEffect(() => {
    async function verifyLicense() {
      if (!licenseKey) {
        setLicenseState((prev) => ({ ...prev, status: 'INVALID', message: 'Missing License Key' }));
        return;
      }

      try {
        const response = await fetch(`${LICENSE_CONFIG.LICENSE_SERVER_URL}${LICENSE_CONFIG.HANDSHAKE_ENDPOINT}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            licenseKey,
            domain: window.location.hostname === 'localhost' ? 'localhost' : window.location.hostname,
            appId: LICENSE_CONFIG.APP_ID
          })
        });

        const data = await response.json();

        if (data.status === 'VALID') {
          setLicenseState((prev) => ({
            ...prev,
            isValid: true,
            status: 'VALID',
            config: data.config,
            modules: data.modules,
            marketplace: data.marketplace || [],
            moduleScripts: data.moduleScripts,
            navigation: data.navigation || []
          }));

          // Cache the Hub-signed entitlement so a later cold load can still
          // verify (not just assume) module access if the Hub is briefly
          // unreachable — see the catch block below.
          if (data.entitlement && data.signature) {
            try {
              localStorage.setItem(
                entitlementCacheKey(licenseKey),
                JSON.stringify({ entitlement: data.entitlement, signature: data.signature })
              );
            } catch (e) {
              console.error('Failed to cache signed entitlement:', e);
            }
          }

          window.TakneekBridge = {
            config: data.config,
            modules: data.modules,
            version: '1.0.0'
          };
        } else {
          setLicenseState((prev) => ({
            ...prev,
            isValid: false,
            status: data.status,
            message: data.message
          }));
        }
      } catch (error) {
        console.warn('License Handshake Failed:', error);

        const cached = await tryLoadCachedEntitlement(licenseKey);
        if (cached) {
          setLicenseState((prev) => ({
            ...prev,
            isValid: true,
            status: 'VALID',
            modules: cached.modules,
            message: 'Operating on a cached entitlement — Hub unreachable.'
          }));
          return;
        }

        setLicenseState((prev) => ({
          ...prev,
          status: 'ERROR',
          message: 'Synchronization Failure'
        }));
      }
    }

    verifyLicense();
  }, [licenseKey, refreshTrigger]);

  // Auto-sync: refresh on focus or every 60s
  useEffect(() => {
    const handleFocus = () => refresh();
    const interval = setInterval(refresh, 60000);

    window.addEventListener('focus', handleFocus);
    return () => {
      window.removeEventListener('focus', handleFocus);
      clearInterval(interval);
    };
  }, []);

  const updateAddons = async (newAddons: string[]) => {
    if (!licenseKey) return false;

    try {
      const response = await fetch(`${LICENSE_CONFIG.LICENSE_SERVER_URL}/api/license/update`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          licenseKey,
          domain: window.location.hostname === 'localhost' ? 'localhost' : window.location.hostname,
          appId: LICENSE_CONFIG.APP_ID,
          activeAddons: newAddons
        })
      });

      const data = await response.json();
      if (data.status === 'SUCCESS') {
        setLicenseState((prev) => ({ ...prev, modules: newAddons }));
        return true;
      }
      return false;
    } catch (error) {
      console.error('Addon Sync Failed:', error);
      return false;
    }
  };

  return { ...licenseState, refresh, updateAddons };
}

declare global {
  interface Window {
    TakneekBridge: any;
  }
}
