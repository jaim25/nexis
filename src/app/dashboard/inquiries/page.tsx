'use client';

import { useState } from 'react';
import { Plus, MessageCircle, Check, Trash2, Loader2, X } from 'lucide-react';
import { LICENSE_CONFIG } from '@/lib/license-config';
import { useModuleData } from '@/lib/use-module-data';

interface Inquiry {
  id: string;
  name: string;
  phone: string;
  message: string;
  receivedAt: string;
  status: 'new' | 'contacted';
}

export default function InquiriesPage() {
  const licenseKey = typeof window !== 'undefined' ? localStorage.getItem('TAKNEEK_LICENSE_KEY') || '' : '';
  const license = { key: licenseKey, hubUrl: LICENSE_CONFIG.LICENSE_SERVER_URL };
  const { data: inquiries, loading, error, save } = useModuleData<Inquiry[]>(license, 'Inquiries', []);

  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ name: '', phone: '', message: '' });

  const addInquiry = async () => {
    if (!form.name.trim() || !form.phone.trim()) return;
    const next: Inquiry[] = [
      {
        id: `inq-${Date.now()}`,
        name: form.name.trim(),
        phone: form.phone.trim(),
        message: form.message.trim(),
        receivedAt: new Date().toISOString().slice(0, 10),
        status: 'new',
      },
      ...inquiries,
    ];
    await save(next);
    setForm({ name: '', phone: '', message: '' });
    setShowForm(false);
  };

  const markContacted = async (id: string) => {
    await save(inquiries.map((i) => (i.id === id ? { ...i, status: 'contacted' as const } : i)));
  };

  const remove = async (id: string) => {
    if (!confirm('Remove this inquiry?')) return;
    await save(inquiries.filter((i) => i.id !== id));
  };

  const openWhatsApp = (inquiry: Inquiry) => {
    const phone = inquiry.phone.replace(/\D/g, '');
    const text = encodeURIComponent(`Hi ${inquiry.name}, following up on your inquiry — how can we help?`);
    window.open(`https://wa.me/${phone.length === 10 ? '91' + phone : phone}?text=${text}`, '_blank', 'noopener');
  };

  const newCount = inquiries.filter((i) => i.status === 'new').length;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-xl font-black text-navy-900">WhatsApp Inquiries</h1>
          <p className="text-xs text-gray-500 mt-0.5">
            {inquiries.length} logged{newCount ? ` · ${newCount} new` : ''}
          </p>
        </div>
        <button
          onClick={() => setShowForm(true)}
          className="flex items-center gap-2 bg-vivid-pink text-white px-4 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest"
        >
          <Plus size={14} /> Log Inquiry
        </button>
      </div>

      <div className="bg-amber-50 border border-amber-200 text-amber-700 text-[11px] font-medium rounded-xl px-4 py-3">
        This is a manual log, not an automated WhatsApp inbox — no Meta Business API is connected yet. Add an entry
        whenever someone messages your WhatsApp number so nothing gets forgotten.
      </div>

      {showForm && (
        <div className="bg-white rounded-2xl border border-gray-200 p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-black text-navy-900">New Inquiry</h3>
            <button onClick={() => setShowForm(false)} className="text-gray-400 hover:text-gray-600">
              <X size={16} />
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <input
              placeholder="Name"
              value={form.name}
              onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
              className="px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm outline-none focus:border-vivid-pink"
            />
            <input
              placeholder="Phone"
              value={form.phone}
              onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
              className="px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm outline-none focus:border-vivid-pink"
            />
          </div>
          <textarea
            placeholder="What did they ask about?"
            rows={2}
            value={form.message}
            onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
            className="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm outline-none focus:border-vivid-pink resize-none"
          />
          <button
            onClick={addInquiry}
            disabled={!form.name.trim() || !form.phone.trim()}
            className="px-4 py-2.5 bg-vivid-pink text-white rounded-xl text-xs font-black uppercase tracking-widest disabled:opacity-40"
          >
            Save Inquiry
          </button>
        </div>
      )}

      <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
        {loading ? (
          <div className="p-12 flex justify-center text-gray-400">
            <Loader2 className="animate-spin" size={20} />
          </div>
        ) : error ? (
          <div className="p-8 text-center text-sm text-red-500">{error}</div>
        ) : !inquiries.length ? (
          <div className="p-12 text-center text-sm text-gray-400">No inquiries logged yet.</div>
        ) : (
          <div className="divide-y divide-gray-100">
            {inquiries.map((i) => (
              <div key={i.id} className="p-4 flex items-center justify-between gap-4 hover:bg-gray-50/50">
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-bold text-navy-900 truncate">{i.name}</span>
                    <span
                      className={`px-2 py-0.5 rounded-full text-[9px] font-bold uppercase ${
                        i.status === 'new' ? 'bg-amber-100 text-amber-700' : 'bg-green-100 text-green-700'
                      }`}
                    >
                      {i.status}
                    </span>
                  </div>
                  <p className="text-xs text-gray-500 mt-0.5 truncate">
                    {i.phone} · {i.receivedAt}
                    {i.message ? ` · ${i.message}` : ''}
                  </p>
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  <button onClick={() => openWhatsApp(i)} title="Open WhatsApp" className="p-2 text-gray-400 hover:text-emerald-600 rounded-lg">
                    <MessageCircle size={14} />
                  </button>
                  {i.status === 'new' && (
                    <button onClick={() => markContacted(i.id)} title="Mark contacted" className="p-2 text-gray-400 hover:text-vivid-pink rounded-lg">
                      <Check size={14} />
                    </button>
                  )}
                  <button onClick={() => remove(i.id)} title="Remove" className="p-2 text-gray-400 hover:text-red-500 rounded-lg">
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
