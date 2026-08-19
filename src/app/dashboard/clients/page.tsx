'use client';

import { useState, useEffect, useMemo } from 'react';
import { Plus, Search, Pencil, Trash2, Loader2 } from 'lucide-react';
import { useLicenseData } from '@/components/license-provider';
import { LICENSE_CONFIG } from '@/lib/license-config';
import { moduleApiFetch } from '@/lib/module-client';
import { ClientDrawer, type Client } from '@/components/dashboard/client-drawer';

export default function ClientsPage() {
  const licenseKey = typeof window !== 'undefined' ? localStorage.getItem('TAKNEEK_LICENSE_KEY') || '' : '';
  const license = { key: licenseKey, hubUrl: LICENSE_CONFIG.LICENSE_SERVER_URL };

  const [clients, setClients] = useState<Client[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [editing, setEditing] = useState<Client | null>(null);

  const load = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await moduleApiFetch(license, '/api/module/clients');
      setClients(data.clients || []);
    } catch (e: any) {
      setError(e.message || 'Failed to load clients');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (licenseKey) load();
  }, [licenseKey]);

  const handleSave = async (data: Omit<Client, 'id'>, id?: string) => {
    if (id) {
      await moduleApiFetch(license, '/api/module/clients', { method: 'PATCH', body: JSON.stringify({ id, ...data }) });
    } else {
      await moduleApiFetch(license, '/api/module/clients', { method: 'POST', body: JSON.stringify(data) });
    }
    await load();
  };

  const handleDelete = async (client: Client) => {
    if (!confirm(`Remove ${client.name}? This can't be undone.`)) return;
    try {
      await moduleApiFetch(license, `/api/module/clients?id=${client.id}`, { method: 'DELETE' });
      setClients((prev) => prev.filter((c) => c.id !== client.id));
    } catch (e: any) {
      alert(e.message || 'Delete failed');
    }
  };

  const filtered = useMemo(() => {
    const q = search.toLowerCase();
    return clients.filter((c) => !q || c.name?.toLowerCase().includes(q) || c.phone?.includes(q) || c.email?.toLowerCase().includes(q));
  }, [clients, search]);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-xl font-black text-navy-900">Clients</h1>
          <p className="text-xs text-gray-500 mt-0.5">{clients.length} on file</p>
        </div>
        <button
          onClick={() => { setEditing(null); setDrawerOpen(true); }}
          className="flex items-center gap-2 bg-vivid-pink text-white px-4 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest"
        >
          <Plus size={14} /> Add Client
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
        <div className="p-4 border-b border-gray-100 flex items-center gap-2">
          <Search size={16} className="text-gray-400" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search name, phone, email…"
            className="flex-1 text-sm outline-none placeholder:text-gray-400"
          />
        </div>

        {loading ? (
          <div className="p-12 flex justify-center text-gray-400">
            <Loader2 className="animate-spin" size={20} />
          </div>
        ) : error ? (
          <div className="p-8 text-center text-sm text-red-500">{error}</div>
        ) : !filtered.length ? (
          <div className="p-12 text-center text-sm text-gray-400">
            {clients.length ? 'Nothing matches that search.' : 'No clients yet — add the first one.'}
          </div>
        ) : (
          <div className="divide-y divide-gray-100">
            {filtered.map((c) => (
              <div key={c.id} className="p-4 flex items-center justify-between gap-4 hover:bg-gray-50/50">
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-bold text-navy-900 truncate">{c.name}</span>
                    <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold uppercase ${c.status === 'Active' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>
                      {c.status}
                    </span>
                  </div>
                  <p className="text-xs text-gray-500 mt-0.5 truncate">
                    {[c.contactName, c.phone, c.email].filter(Boolean).join(' · ') || 'No contact details'}
                  </p>
                  {!!c.registrations?.length && (
                    <div className="flex gap-1.5 mt-1.5 flex-wrap">
                      {c.registrations.map((r, i) => (
                        <span key={i} className="px-2 py-0.5 bg-gray-100 rounded text-[9px] font-bold text-gray-600">
                          {r.type}: {r.number}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  <button onClick={() => { setEditing(c); setDrawerOpen(true); }} className="p-2 text-gray-400 hover:text-vivid-pink rounded-lg">
                    <Pencil size={14} />
                  </button>
                  <button onClick={() => handleDelete(c)} className="p-2 text-gray-400 hover:text-red-500 rounded-lg">
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <ClientDrawer isOpen={drawerOpen} onClose={() => setDrawerOpen(false)} client={editing} onSave={handleSave} />
    </div>
  );
}
