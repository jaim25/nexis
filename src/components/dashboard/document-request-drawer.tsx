'use client';

import { useState } from 'react';
import { X, Copy, MessageCircle } from 'lucide-react';

const DOC_TYPES = ['Bank Statement', 'Form 16', 'Investment Proofs', 'GST Purchase/Sales Register', 'Balance Sheet', 'PAN / Aadhaar Copy', 'Other'];

interface Client {
  id: string;
  name: string;
  phone: string;
}

export function DocumentRequestDrawer({
  isOpen, onClose, clients, onCreate,
}: {
  isOpen: boolean;
  onClose: () => void;
  clients: Client[];
  onCreate: (data: { clientId: string; docType: string; note: string; dueDate: string }) => Promise<{ portalUrl: string; clientPhone: string }>;
}) {
  const [clientId, setClientId] = useState('');
  const [docType, setDocType] = useState(DOC_TYPES[0]);
  const [note, setNote] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [saving, setSaving] = useState(false);
  const [result, setResult] = useState<{ portalUrl: string; clientPhone: string } | null>(null);

  if (!isOpen) return null;

  const reset = () => {
    setClientId(''); setDocType(DOC_TYPES[0]); setNote(''); setDueDate(''); setResult(null);
    onClose();
  };

  const handleSubmit = async () => {
    if (!clientId || !docType) return;
    setSaving(true);
    try {
      const r = await onCreate({ clientId, docType, note, dueDate });
      setResult(r);
    } finally {
      setSaving(false);
    }
  };

  const waMessage = `Hi, could you please share your ${docType.toLowerCase()} using this secure link — no login needed: ${result?.portalUrl}`;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/40" onClick={reset}>
      <div className="w-full max-w-md h-full bg-white overflow-y-auto" onClick={(e) => e.stopPropagation()}>
        <div className="sticky top-0 bg-white border-b border-gray-200 p-5 flex items-center justify-between">
          <h3 className="text-sm font-black text-navy-900 uppercase tracking-tight">
            {result ? 'Link Ready' : 'Request Document'}
          </h3>
          <button onClick={reset} className="p-1 text-gray-400 hover:text-gray-900">
            <X size={18} />
          </button>
        </div>

        {result ? (
          <div className="p-5 space-y-4">
            <p className="text-xs text-gray-500">
              Send this link to the client. It needs no login and expires in 30 days.
            </p>
            <div className="flex items-center gap-2 p-3 bg-gray-50 border border-gray-200 rounded-xl">
              <input readOnly value={result.portalUrl} className="flex-1 text-xs text-gray-700 bg-transparent outline-none" />
              <button onClick={() => navigator.clipboard.writeText(result.portalUrl)} className="p-2 text-gray-400 hover:text-vivid-pink shrink-0">
                <Copy size={14} />
              </button>
            </div>
            {result.clientPhone && (
              <a
                href={`https://wa.me/91${result.clientPhone.replace(/\D/g, '').slice(-10)}?text=${encodeURIComponent(waMessage)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 bg-emerald-500 text-white rounded-xl text-[11px] font-black uppercase tracking-widest flex items-center justify-center gap-2"
              >
                <MessageCircle size={14} /> Send on WhatsApp
              </a>
            )}
            <button onClick={reset} className="w-full py-3 bg-gray-100 text-gray-600 rounded-xl text-[11px] font-black uppercase tracking-widest">
              Done
            </button>
          </div>
        ) : (
          <div className="p-5 space-y-4">
            <Field label="Client *">
              <select value={clientId} onChange={(e) => setClientId(e.target.value)} className={inputClass}>
                <option value="">Select a client…</option>
                {clients.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
            </Field>
            <Field label="Document *">
              <select value={docType} onChange={(e) => setDocType(e.target.value)} className={inputClass}>
                {DOC_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
              </select>
            </Field>
            <Field label="Note (optional)">
              <textarea value={note} onChange={(e) => setNote(e.target.value)} rows={3} placeholder="Any specific instructions for the client" className={`${inputClass} resize-y`} />
            </Field>
            <Field label="Due date (optional)">
              <input type="date" value={dueDate} onChange={(e) => setDueDate(e.target.value)} className={inputClass} />
            </Field>
            <button
              onClick={handleSubmit}
              disabled={saving || !clientId}
              className="w-full py-3 bg-vivid-pink text-white rounded-xl text-[11px] font-black uppercase tracking-widest disabled:opacity-50"
            >
              {saving ? 'Creating…' : 'Create Request & Get Link'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

const inputClass = 'w-full px-3 py-2 rounded-lg border border-gray-200 text-sm text-navy-900 outline-none focus:border-vivid-pink';

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="space-y-1">
      <label className="text-[11px] font-bold text-gray-500 uppercase tracking-wide">{label}</label>
      {children}
    </div>
  );
}
