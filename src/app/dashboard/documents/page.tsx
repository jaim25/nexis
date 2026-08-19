'use client';

import { useState, useEffect, useMemo } from 'react';
import { Plus, Loader2, FileText, Check, Trash2 } from 'lucide-react';
import { LICENSE_CONFIG } from '@/lib/license-config';
import { moduleApiFetch } from '@/lib/module-client';
import { DocumentRequestDrawer } from '@/components/dashboard/document-request-drawer';

interface DocRequest {
  id: string;
  clientId: string;
  clientName: string;
  docType: string;
  note: string;
  dueDate: string | null;
  status: 'requested' | 'uploaded' | 'reviewed';
  files: { name: string; url: string; uploadedAt: string }[];
  requestedAt: string;
}

const STATUS_STYLE: Record<DocRequest['status'], string> = {
  requested: 'bg-gray-100 text-gray-500',
  uploaded: 'bg-amber-50 text-amber-600',
  reviewed: 'bg-emerald-50 text-emerald-600',
};

export default function DocumentsPage() {
  const licenseKey = typeof window !== 'undefined' ? localStorage.getItem('TAKNEEK_LICENSE_KEY') || '' : '';
  const license = { key: licenseKey, hubUrl: LICENSE_CONFIG.LICENSE_SERVER_URL };

  const [requests, setRequests] = useState<DocRequest[]>([]);
  const [clients, setClients] = useState<{ id: string; name: string; phone: string }[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [drawerOpen, setDrawerOpen] = useState(false);

  const load = async () => {
    setLoading(true);
    setError('');
    try {
      const [docs, cl] = await Promise.all([
        moduleApiFetch(license, '/api/module/documents'),
        moduleApiFetch(license, '/api/module/clients'),
      ]);
      setRequests(docs.requests || []);
      setClients((cl.clients || []).filter((c: any) => c.status === 'Active'));
    } catch (e: any) {
      setError(e.message || 'Failed to load documents');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (licenseKey) load();
  }, [licenseKey]);

  const handleCreate = async (data: { clientId: string; docType: string; note: string; dueDate: string }) => {
    const r = await moduleApiFetch(license, '/api/module/documents', { method: 'POST', body: JSON.stringify(data) });
    await load();
    const portalUrl = `${window.location.origin}/portal/documents/${r.token}`;
    const clientPhone = clients.find((c) => c.id === data.clientId)?.phone || '';
    return { portalUrl, clientPhone };
  };

  const markReviewed = async (req: DocRequest) => {
    await moduleApiFetch(license, '/api/module/documents', { method: 'PATCH', body: JSON.stringify({ id: req.id, status: 'reviewed' }) });
    setRequests((prev) => prev.map((r) => (r.id === req.id ? { ...r, status: 'reviewed' } : r)));
  };

  const removeRequest = async (req: DocRequest) => {
    if (!confirm(`Cancel the ${req.docType} request for ${req.clientName}?`)) return;
    await moduleApiFetch(license, `/api/module/documents?id=${req.id}`, { method: 'DELETE' });
    setRequests((prev) => prev.filter((r) => r.id !== req.id));
  };

  const counts = useMemo(
    () => ({
      needsReview: requests.filter((r) => r.status === 'uploaded').length,
      waiting: requests.filter((r) => r.status === 'requested').length,
    }),
    [requests]
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-xl font-black text-navy-900">Documents</h1>
          <p className="text-xs text-gray-500 mt-0.5">
            {counts.needsReview > 0 ? `${counts.needsReview} uploaded, needs review · ` : ''}
            {counts.waiting} waiting on client
          </p>
        </div>
        <button
          onClick={() => setDrawerOpen(true)}
          disabled={!clients.length}
          className="flex items-center gap-2 bg-vivid-pink text-white px-4 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest disabled:opacity-40"
          title={clients.length ? undefined : 'Add a client first'}
        >
          <Plus size={14} /> Request Document
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
        {loading ? (
          <div className="p-12 flex justify-center text-gray-400">
            <Loader2 className="animate-spin" size={20} />
          </div>
        ) : error ? (
          <div className="p-8 text-center text-sm text-red-500">{error}</div>
        ) : !requests.length ? (
          <div className="p-12 text-center text-sm text-gray-400">No requests yet.</div>
        ) : (
          <div className="divide-y divide-gray-100">
            {requests.map((req) => (
              <div key={req.id} className="p-4 flex items-center justify-between gap-4 hover:bg-gray-50/50">
                <div className="min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-sm font-bold text-navy-900">{req.docType}</span>
                    <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold uppercase ${STATUS_STYLE[req.status]}`}>{req.status}</span>
                  </div>
                  <p className="text-xs text-gray-500 mt-0.5">{req.clientName}{req.note ? ` · ${req.note}` : ''}</p>
                  {!!req.files.length && (
                    <div className="flex gap-2 mt-1.5 flex-wrap">
                      {req.files.map((f, i) => (
                        <a key={i} href={f.url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 px-2 py-0.5 bg-gray-100 rounded text-[10px] font-bold text-gray-600 hover:text-vivid-pink">
                          <FileText size={10} /> {f.name}
                        </a>
                      ))}
                    </div>
                  )}
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  {req.status === 'uploaded' && (
                    <button onClick={() => markReviewed(req)} title="Mark reviewed" className="p-2 text-gray-400 hover:text-emerald-500 rounded-lg">
                      <Check size={16} />
                    </button>
                  )}
                  <button onClick={() => removeRequest(req)} title="Cancel request" className="p-2 text-gray-400 hover:text-red-500 rounded-lg">
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <DocumentRequestDrawer isOpen={drawerOpen} onClose={() => setDrawerOpen(false)} clients={clients} onCreate={handleCreate} />
    </div>
  );
}
