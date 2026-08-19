"use client";

import { useState, useEffect, useCallback } from 'react';
import { moduleApiFetch, type ModuleLicense } from './module-client';

export interface UseModuleDataResult<T> {
  data: T;
  setData: (next: T) => void;
  loading: boolean;
  error: string | null;
  save: (next?: T) => Promise<boolean>;
}

// Generic per-module persistence for dashboards with no bespoke schema yet —
// backed by the Hub's /api/module/data/[module] blob store, gated the same
// way as every other module route. Vendored from the Hub's
// takneek-modules/shared/use-module-data.ts (same contract dental/GY use for
// Expenses/Staff/Shop). Swap to a purpose-built API + hook if a module later
// needs granular per-record reads/writes instead of one JSON blob per tenant.
export function useModuleData<T>(license: ModuleLicense, moduleSlug: string, defaultValue: T): UseModuleDataResult<T> {
  const [data, setData] = useState<T>(defaultValue);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await moduleApiFetch(license, `/api/module/data/${moduleSlug}`);
        if (!cancelled) setData(res.data ?? defaultValue);
      } catch (e: any) {
        if (!cancelled) setError(e.message);
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
    // defaultValue is expected to be a fresh literal/array each render and
    // would otherwise re-trigger this effect on every render.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [license.key, moduleSlug]);

  const save = useCallback(
    async (next?: T) => {
      const toSave = next !== undefined ? next : data;
      try {
        await moduleApiFetch(license, `/api/module/data/${moduleSlug}`, {
          method: 'PUT',
          body: JSON.stringify({ data: toSave }),
        });
        if (next !== undefined) setData(next);
        return true;
      } catch (e: any) {
        setError(e.message);
        return false;
      }
    },
    [license, moduleSlug, data]
  );

  return { data, setData, loading, error, save };
}
