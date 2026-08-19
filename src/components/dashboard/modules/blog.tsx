"use client";

import React, { useEffect, useState, useCallback } from 'react';
import { RefreshCw, Plus, FileText, Send, ArrowLeft, Trash2, AlertCircle } from 'lucide-react';
import { moduleApiFetch, type ModuleLicense } from '@/lib/module-client';

const CATEGORIES = ['General', 'Tips & Guides', 'News & Updates', 'Case Studies'];

export default function BlogModule({ license, refresh }: { license: ModuleLicense; refresh: () => void }) {
  const [blogs, setBlogs] = useState<any[]>([]);
  const [selected, setSelected] = useState<any | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showGenerate, setShowGenerate] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await moduleApiFetch(license, '/api/module/blog');
      setBlogs(data.blogs || []);
    } catch (e: any) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }, [license]);

  useEffect(() => { load(); }, [load]);

  const publish = async (id: string, action: 'publish' | 'unpublish') => {
    try {
      const data = await moduleApiFetch(license, `/api/module/blog/${id}`, { method: 'PATCH', body: JSON.stringify({ action }) });
      setSelected(data.blog);
      await load();
    } catch (e: any) {
      setError(e.message);
    }
  };

  const saveEdits = async (id: string, fields: Record<string, any>) => {
    try {
      const data = await moduleApiFetch(license, `/api/module/blog/${id}`, { method: 'PATCH', body: JSON.stringify(fields) });
      setSelected(data.blog);
    } catch (e: any) {
      setError(e.message);
    }
  };

  const remove = async (id: string) => {
    try {
      await moduleApiFetch(license, `/api/module/blog/${id}`, { method: 'DELETE' });
      setSelected(null);
      await load();
    } catch (e: any) {
      setError(e.message);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-24">
        <div className="w-8 h-8 border-4 border-teal-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (selected) {
    return (
      <BlogEditor
        blog={selected}
        onBack={() => setSelected(null)}
        onSave={(fields: Record<string, any>) => saveEdits(selected.id, fields)}
        onPublish={(action: 'publish' | 'unpublish') => publish(selected.id, action)}
        onDelete={() => remove(selected.id)}
      />
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm">
        <div>
          <h1 className="text-2xl font-black text-slate-900 uppercase tracking-tight">Blog Studio</h1>
          <p className="text-[10px] text-teal-600 font-black uppercase tracking-[0.2em] mt-2">{blogs.length} articles</p>
        </div>
        <div className="flex items-center gap-3">
          <button onClick={() => { load(); refresh(); }} className="p-4 bg-slate-50 hover:bg-slate-100 text-slate-400 rounded-2xl border border-slate-100">
            <RefreshCw size={18} />
          </button>
          <button onClick={() => setShowGenerate(true)} className="px-6 py-4 bg-slate-900 hover:bg-teal-600 text-white rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-xl flex items-center gap-2">
            <Plus size={16} /> Generate Post
          </button>
        </div>
      </div>

      {error && (
        <div className="flex items-center gap-3 bg-rose-50 text-rose-600 px-6 py-4 rounded-2xl text-xs font-bold">
          <AlertCircle size={16} /> {error}
        </div>
      )}

      <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-sm p-8">
        {blogs.length === 0 ? (
          <div className="text-center py-12 space-y-4">
            <FileText className="mx-auto text-slate-300" size={40} />
            <p className="text-xs font-bold text-slate-400">No blog posts yet.</p>
            <button onClick={() => setShowGenerate(true)} className="px-6 py-3 bg-teal-500 hover:bg-teal-600 text-white rounded-2xl text-[10px] font-black uppercase tracking-widest">
              Generate Your First Post
            </button>
          </div>
        ) : (
          <div className="space-y-3">
            {blogs.map((b) => (
              <button key={b.id} onClick={() => setSelected(b)} className="w-full text-left flex items-center justify-between gap-4 p-5 rounded-2xl border border-slate-100 hover:border-slate-200 transition-all">
                <div className="flex items-center gap-4 min-w-0">
                  {b.image && <img src={b.image} alt="" className="w-14 h-14 rounded-xl object-cover flex-shrink-0" />}
                  <div className="min-w-0">
                    <p className="text-xs font-black text-slate-900 truncate">{b.title}</p>
                    <p className="text-[10px] text-slate-400 font-bold mt-0.5">{b.category}</p>
                  </div>
                </div>
                <span className={`px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest whitespace-nowrap ${b.status === 'Published' ? 'bg-emerald-50 text-emerald-600' : 'bg-amber-50 text-amber-600'}`}>
                  {b.status}
                </span>
              </button>
            ))}
          </div>
        )}
      </div>

      {showGenerate && (
        <GenerateModal license={license} onClose={() => setShowGenerate(false)} onGenerated={async (blog) => { setShowGenerate(false); await load(); setSelected(blog); }} />
      )}
    </div>
  );
}

function BlogEditor({ blog, onBack, onSave, onPublish, onDelete }: any) {
  const [title, setTitle] = useState(blog.title);
  const [content, setContent] = useState(blog.content);
  const [metaDescription, setMetaDescription] = useState(blog.metaDescription || '');
  const [saving, setSaving] = useState(false);

  const save = async () => {
    setSaving(true);
    await onSave({ title, content, metaDescription });
    setSaving(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <button onClick={onBack} className="flex items-center gap-2 text-xs font-black text-slate-500 uppercase tracking-widest">
          <ArrowLeft size={16} /> Back to Posts
        </button>
        <span className={`px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest ${blog.status === 'Published' ? 'bg-emerald-50 text-emerald-600' : 'bg-amber-50 text-amber-600'}`}>
          {blog.status}
        </span>
      </div>

      <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-sm p-8 space-y-5">
        <input value={title} onChange={(e) => setTitle(e.target.value)} className="w-full text-xl font-black text-slate-900 outline-none border-b border-slate-100 pb-3" />
        <textarea value={metaDescription} onChange={(e) => setMetaDescription(e.target.value)} rows={2} placeholder="Meta description" className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-3 text-xs font-medium outline-none focus:border-teal-500" />
        <textarea value={content} onChange={(e) => setContent(e.target.value)} rows={16} className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-3 text-xs font-medium outline-none focus:border-teal-500 font-mono" />

        <div className="flex flex-wrap gap-3 pt-2">
          <button disabled={saving} onClick={save} className="px-6 py-3 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-[10px] font-black uppercase tracking-widest disabled:opacity-50">
            {saving ? 'Saving…' : 'Save Draft'}
          </button>
          {blog.status === 'Published' ? (
            <button onClick={() => onPublish('unpublish')} className="px-6 py-3 bg-slate-50 hover:bg-slate-100 text-slate-600 rounded-xl text-[10px] font-black uppercase tracking-widest">
              Unpublish
            </button>
          ) : (
            <button onClick={() => onPublish('publish')} className="px-6 py-3 bg-teal-500 hover:bg-teal-600 text-white rounded-xl text-[10px] font-black uppercase tracking-widest flex items-center gap-2">
              <Send size={14} /> Publish
            </button>
          )}
          <button onClick={onDelete} className="px-6 py-3 bg-rose-50 hover:bg-rose-100 text-rose-500 rounded-xl text-[10px] font-black uppercase tracking-widest flex items-center gap-2 ml-auto">
            <Trash2 size={14} /> Delete
          </button>
        </div>
      </div>
    </div>
  );
}

function GenerateModal({ license, onClose, onGenerated }: { license: ModuleLicense; onClose: () => void; onGenerated: (blog: any) => void }) {
  const [topic, setTopic] = useState('');
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const submit = async () => {
    if (!topic.trim()) return;
    setSubmitting(true);
    setError(null);
    try {
      const data = await moduleApiFetch(license, '/api/module/blog', { method: 'POST', body: JSON.stringify({ topic, category }) });
      onGenerated(data.blog);
    } catch (e: any) {
      setError(e.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-slate-950/40 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-lg bg-white rounded-[2rem] shadow-2xl p-8 space-y-6">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-black text-slate-900 uppercase tracking-tight">Generate Blog Post</h3>
          <button onClick={onClose} className="p-2 hover:bg-slate-50 rounded-xl text-slate-400">✕</button>
        </div>
        <div className="space-y-2">
          <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 px-1">Topic</label>
          <input value={topic} onChange={(e) => setTopic(e.target.value)} placeholder="e.g. 5 GST filing mistakes small businesses make" className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-5 py-4 text-xs font-bold outline-none focus:border-teal-500" />
        </div>
        <div className="space-y-2">
          <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 px-1">Category</label>
          <select value={category} onChange={(e) => setCategory(e.target.value)} className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-5 py-4 text-xs font-bold outline-none focus:border-teal-500">
            {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
        {error && <p className="text-xs font-bold text-rose-600">{error}</p>}
        <button disabled={submitting || !topic.trim()} onClick={submit} className="w-full py-4 bg-teal-500 hover:bg-teal-600 text-white rounded-2xl text-xs font-black uppercase tracking-widest shadow-xl disabled:opacity-50">
          {submitting ? 'Writing…' : 'Generate Post'}
        </button>
      </div>
    </div>
  );
}
