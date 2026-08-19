'use client';

import { useState, useEffect } from 'react';
import { X, Plus, Trash2 } from 'lucide-react';

export interface Registration {
  type: 'GST' | 'PAN' | 'TAN' | 'ROC' | 'IT' | 'Other';
  number: string;
}

export interface Client {
  id: string;
  name: string;
  contactName: string;
  phone: string;
  email: string;
  registrations: Registration[];
  notes: string;
  status: 'Active' | 'Inactive';
}

const REGISTRATION_TYPES: Registration['type'][] = ['GST', 'PAN', 'TAN', 'ROC', 'IT', 'Other'];
const EMPTY: Omit<Client, 'id'> = { name: '', contactName: '', phone: '', email: '', registrations: [], notes: '', status: 'Active' };

export function ClientDrawer({
  isOpen, onClose, client, onSave,
}: {
  isOpen: boolean;
  onClose: () => void;
  client: Client | null;
  onSave: (data: Omit<Client, 'id'>, id?: string) => Promise<void>;
}) {
  const [form, setForm] = useState<Omit<Client, 'id'>>(EMPTY);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (isOpen) setForm(client ? { ...client } : EMPTY);
  }, [isOpen, client]);

  if (!isOpen) return null;

  const addRegistration = () => setForm((f) => ({ ...f, registrations: [...f.registrations, { type: 'GST', number: '' }] }));
  const updateRegistration = (i: number, patch: Partial<Registration>) =>
    setForm((f) => ({ ...f, registrations: f.registrations.map((r, idx) => (idx === i ? { ...r, ...patch } : r)) }));
  const removeRegistration = (i: number) =>
    setForm((f) => ({ ...f, registrations: f.registrations.filter((_, idx) => idx !== i) }));

  const handleSubmit = async () => {
    if (!form.name.trim()) return;
    setSaving(true);
    try {
      await onSave(form, client?.id);
      onClose();
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/40" onClick={onClose}>
      <div className="w-full max-w-md h-full bg-white overflow-y-auto" onClick={(e) => e.stopPropagation()}>
        <div className="sticky top-0 bg-white border-b border-gray-200 p-5 flex items-center justify-between">
          <h3 className="text-sm font-black text-navy-900 uppercase tracking-tight">
            {client ? 'Edit Client' : 'Add Client'}
          </h3>
          <button onClick={onClose} className="p-1 text-gray-400 hover:text-gray-900">
            <X size={18} />
          </button>
        </div>

        <div className="p-5 space-y-4">
          <Field label="Client / Business name *">
            <input value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} className={inputClass} />
          </Field>
          <Field label="Contact person">
            <input value={form.contactName} onChange={(e) => setForm((f) => ({ ...f, contactName: e.target.value }))} className={inputClass} />
          </Field>
          <div className="grid grid-cols-2 gap-3">
            <Field label="Phone">
              <input value={form.phone} onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))} className={inputClass} />
            </Field>
            <Field label="Email">
              <input value={form.email} onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))} className={inputClass} />
            </Field>
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-[11px] font-bold text-gray-500 uppercase tracking-wide">Registrations</span>
              <button onClick={addRegistration} className="text-[11px] font-bold text-vivid-pink flex items-center gap-1">
                <Plus size={12} /> Add
              </button>
            </div>
            <div className="space-y-2">
              {form.registrations.map((r, i) => (
                <div key={i} className="flex gap-2">
                  <select
                    value={r.type}
                    onChange={(e) => updateRegistration(i, { type: e.target.value as Registration['type'] })}
                    className={`${inputClass} w-24 shrink-0`}
                  >
                    {REGISTRATION_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
                  </select>
                  <input
                    value={r.number}
                    onChange={(e) => updateRegistration(i, { number: e.target.value })}
                    placeholder="Number"
                    className={inputClass}
                  />
                  <button onClick={() => removeRegistration(i)} className="p-2 text-gray-400 hover:text-red-500 shrink-0">
                    <Trash2 size={14} />
                  </button>
                </div>
              ))}
              {!form.registrations.length && <p className="text-[11px] text-gray-400">None on file yet.</p>}
            </div>
          </div>

          <Field label="Notes">
            <textarea value={form.notes} onChange={(e) => setForm((f) => ({ ...f, notes: e.target.value }))} rows={3} className={`${inputClass} resize-y`} />
          </Field>

          <Field label="Status">
            <select value={form.status} onChange={(e) => setForm((f) => ({ ...f, status: e.target.value as Client['status'] }))} className={inputClass}>
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>
          </Field>

          <button
            onClick={handleSubmit}
            disabled={saving || !form.name.trim()}
            className="w-full py-3 bg-vivid-pink text-white rounded-xl text-[11px] font-black uppercase tracking-widest disabled:opacity-50"
          >
            {saving ? 'Saving…' : client ? 'Save Changes' : 'Add Client'}
          </button>
        </div>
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
