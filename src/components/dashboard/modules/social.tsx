"use client";

import React, { useEffect, useState, useCallback } from 'react';
import { RefreshCw, Calendar, CheckCircle2, XCircle, Clock, Send, Plus, Settings, AlertCircle } from 'lucide-react';
import { moduleApiFetch, type ModuleLicense } from '@/lib/module-client';

const PLATFORMS = ['FACEBOOK', 'INSTAGRAM', 'GMB'];

const STATUS_META: Record<string, { label: string; className: string }> = {
  pending_generation: { label: 'Generating soon', className: 'bg-slate-100 text-slate-500' },
  generating: { label: 'Generating…', className: 'bg-amber-50 text-amber-600' },
  draft: { label: 'Draft — needs review', className: 'bg-amber-50 text-amber-600' },
  scheduled: { label: 'Scheduled', className: 'bg-teal-50 text-teal-600' },
  published: { label: 'Published', className: 'bg-emerald-50 text-emerald-600' },
  failed: { label: 'Failed', className: 'bg-rose-50 text-rose-600' },
  skipped: { label: 'Skipped', className: 'bg-slate-100 text-slate-400' },
};

export default function SocialModule({ license, refresh }: { license: ModuleLicense; refresh: () => void }) {
  const [status, setStatus] = useState<any>(null);
  const [profile, setProfile] = useState<any>(null);
  const [calendars, setCalendars] = useState<any[]>([]);
  const [activeCalendarId, setActiveCalendarId] = useState<string | null>(null);
  const [posts, setPosts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showGenerate, setShowGenerate] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [busyPostId, setBusyPostId] = useState<string | null>(null);

  const loadOverview = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [statusData, profileData, calendarsData] = await Promise.all([
        moduleApiFetch(license, '/api/module/content/status'),
        moduleApiFetch(license, '/api/module/content/profile'),
        moduleApiFetch(license, '/api/module/content/calendars'),
      ]);
      setStatus(statusData);
      setProfile(profileData.profile);
      setCalendars(calendarsData.calendars || []);
    } catch (e: any) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }, [license]);

  useEffect(() => { loadOverview(); }, [loadOverview]);

  const loadPosts = useCallback(async (calendarId: string) => {
    setActiveCalendarId(calendarId);
    try {
      const data = await moduleApiFetch(license, `/api/module/content/posts?calendarId=${calendarId}`);
      setPosts(data.posts || []);
    } catch (e: any) {
      setError(e.message);
    }
  }, [license]);

  const runPostAction = async (postId: string, action: string, extra?: Record<string, any>) => {
    setBusyPostId(postId);
    try {
      await moduleApiFetch(license, '/api/module/content/posts', {
        method: 'PATCH',
        body: JSON.stringify({ postId, action, ...extra }),
      });
      if (activeCalendarId) await loadPosts(activeCalendarId);
      await loadOverview();
    } catch (e: any) {
      setError(e.message);
    } finally {
      setBusyPostId(null);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-24">
        <div className="w-8 h-8 border-4 border-teal-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm">
        <div>
          <h1 className="text-2xl font-black text-slate-900 uppercase tracking-tight">
            {profile?.brandName || license.owner || 'Social Pipeline'}
          </h1>
          <p className="text-[10px] text-teal-600 font-black uppercase tracking-[0.2em] mt-2 flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-teal-500 animate-pulse" />
            {status?.integrations?.socialWebhookConfigured ? 'Facebook & Instagram connected' : 'Facebook/Instagram not connected'}
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button onClick={() => setShowProfile(true)} className="p-4 bg-slate-50 hover:bg-slate-100 text-slate-500 rounded-2xl transition-all border border-slate-100">
            <Settings size={18} />
          </button>
          <button onClick={() => { loadOverview(); refresh(); }} className="p-4 bg-slate-50 hover:bg-slate-100 text-slate-400 rounded-2xl transition-all border border-slate-100">
            <RefreshCw size={18} />
          </button>
          <button onClick={() => setShowGenerate(true)} className="px-6 py-4 bg-slate-900 hover:bg-teal-600 text-white rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-xl transition-all flex items-center gap-2">
            <Plus size={16} /> Generate Month
          </button>
        </div>
      </div>

      {error && (
        <div className="flex items-center gap-3 bg-rose-50 text-rose-600 px-6 py-4 rounded-2xl text-xs font-bold">
          <AlertCircle size={16} /> {error}
        </div>
      )}

      {!status?.integrations?.socialWebhookConfigured && (
        <div className="flex items-center gap-3 bg-amber-50 text-amber-700 px-6 py-4 rounded-2xl text-xs font-bold">
          <AlertCircle size={16} /> Your Facebook/Instagram/GMB accounts aren't connected yet — posts will generate but won't publish until Takneek connects them.
        </div>
      )}

      {/* Stats */}
      {status && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <StatTile label="Total Posts" value={status.totalPosts} />
          <StatTile label="Scheduled" value={status.counts?.scheduled || 0} />
          <StatTile label="Published" value={status.counts?.published || 0} />
          <StatTile label="Needs Review" value={status.counts?.draft || 0} />
        </div>
      )}

      {/* Calendars */}
      <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-sm p-8 space-y-6">
        <h2 className="text-sm font-black text-slate-900 uppercase tracking-tight">Content Calendars</h2>
        {calendars.length === 0 ? (
          <div className="text-center py-12 space-y-4">
            <Calendar className="mx-auto text-slate-300" size={40} />
            <p className="text-xs font-bold text-slate-400">No calendars yet — generate your first month of posts.</p>
            <button onClick={() => setShowGenerate(true)} className="px-6 py-3 bg-teal-500 hover:bg-teal-600 text-white rounded-2xl text-[10px] font-black uppercase tracking-widest">
              Generate Your First Month
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {calendars.map((cal) => (
              <button
                key={cal.calendarId}
                onClick={() => loadPosts(cal.calendarId)}
                className={`text-left p-5 rounded-2xl border transition-all ${activeCalendarId === cal.calendarId ? 'border-teal-500 bg-teal-50/40' : 'border-slate-100 hover:border-slate-200'}`}
              >
                <p className="text-xs font-black text-slate-900 uppercase tracking-tight">{cal.calendarName}</p>
                <p className="text-[10px] text-slate-400 font-bold mt-1">{cal.startDate} → {cal.endDate} · {cal.totalPosts} posts</p>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Posts for active calendar */}
      {activeCalendarId && (
        <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-sm p-8 space-y-4">
          <h2 className="text-sm font-black text-slate-900 uppercase tracking-tight">Posts</h2>
          {posts.length === 0 ? (
            <p className="text-xs font-bold text-slate-400 py-6 text-center">No posts in this calendar.</p>
          ) : (
            <div className="space-y-3">
              {posts.map((post) => (
                <PostRow
                  key={post.postId}
                  post={post}
                  busy={busyPostId === post.postId}
                  onAction={(action, extra) => runPostAction(post.postId, action, extra)}
                />
              ))}
            </div>
          )}
        </div>
      )}

      {showGenerate && (
        <GenerateModal
          license={license}
          onClose={() => setShowGenerate(false)}
          onGenerated={async () => { setShowGenerate(false); await loadOverview(); }}
        />
      )}

      {showProfile && profile && (
        <ProfileModal
          license={license}
          profile={profile}
          onClose={() => setShowProfile(false)}
          onSaved={async (p) => { setProfile(p); setShowProfile(false); }}
        />
      )}
    </div>
  );
}

function StatTile({ label, value }: { label: string; value: number }) {
  return (
    <div className="bg-white p-6 rounded-[1.75rem] border border-slate-100 shadow-sm">
      <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">{label}</span>
      <h3 className="text-2xl font-black text-slate-900 mt-1">{value}</h3>
    </div>
  );
}

function PostRow({ post, busy, onAction }: { post: any; busy: boolean; onAction: (action: string, extra?: Record<string, any>) => void }) {
  const meta = STATUS_META[post.status] || { label: post.status, className: 'bg-slate-100 text-slate-500' };
  const [caption, setCaption] = useState(post.caption || '');
  const [editing, setEditing] = useState(false);

  return (
    <div className="border border-slate-100 rounded-2xl p-5 space-y-3">
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 min-w-0">
          {post.imageUrls?.[0] && (
            <img src={post.imageUrls[0]} alt="" className="w-12 h-12 rounded-xl object-cover flex-shrink-0" />
          )}
          <div className="min-w-0">
            <p className="text-xs font-black text-slate-900 truncate">{post.hook || post.caption?.slice(0, 60)}</p>
            <p className="text-[10px] text-slate-400 font-bold mt-0.5">{post.scheduledDate} {post.scheduledTime} · {post.postType}</p>
          </div>
        </div>
        <span className={`px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest whitespace-nowrap ${meta.className}`}>{meta.label}</span>
      </div>

      {editing ? (
        <div className="space-y-2">
          <textarea
            value={caption}
            onChange={(e) => setCaption(e.target.value)}
            rows={3}
            className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-3 text-xs font-medium outline-none focus:border-teal-500"
          />
          <div className="flex gap-2">
            <button
              disabled={busy}
              onClick={() => { onAction('update_caption', { caption }); setEditing(false); }}
              className="px-4 py-2 bg-slate-900 text-white rounded-xl text-[10px] font-black uppercase tracking-widest disabled:opacity-50"
            >
              Save Caption
            </button>
            <button onClick={() => setEditing(false)} className="px-4 py-2 bg-slate-50 text-slate-500 rounded-xl text-[10px] font-black uppercase tracking-widest">
              Cancel
            </button>
          </div>
        </div>
      ) : (
        <p className="text-[11px] text-slate-500 font-medium line-clamp-2">{post.caption}</p>
      )}

      {!editing && (
        <div className="flex flex-wrap gap-2 pt-1">
          {post.status === 'draft' && (
            <ActionButton icon={CheckCircle2} label="Approve" busy={busy} onClick={() => onAction('approve')} className="bg-teal-500 hover:bg-teal-600 text-white" />
          )}
          {(post.status === 'draft' || post.status === 'scheduled') && (
            <ActionButton icon={Send} label="Publish Now" busy={busy} onClick={() => onAction('publish_now')} className="bg-slate-900 hover:bg-slate-800 text-white" />
          )}
          {post.status !== 'published' && post.status !== 'skipped' && (
            <ActionButton icon={XCircle} label="Skip" busy={busy} onClick={() => onAction('skip')} className="bg-slate-50 hover:bg-slate-100 text-slate-500" />
          )}
          {post.status !== 'published' && (
            <button onClick={() => setEditing(true)} className="px-4 py-2 bg-slate-50 hover:bg-slate-100 text-slate-500 rounded-xl text-[10px] font-black uppercase tracking-widest">
              Edit Caption
            </button>
          )}
        </div>
      )}
    </div>
  );
}

function ActionButton({ icon: Icon, label, busy, onClick, className }: any) {
  return (
    <button disabled={busy} onClick={onClick} className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest flex items-center gap-1.5 disabled:opacity-50 transition-all ${className}`}>
      <Icon size={12} /> {label}
    </button>
  );
}

function GenerateModal({ license, onClose, onGenerated }: { license: ModuleLicense; onClose: () => void; onGenerated: () => void }) {
  const today = new Date();
  const monthLater = new Date(today.getTime() + 28 * 86400000);
  const [calendarName, setCalendarName] = useState(`${today.toLocaleString('default', { month: 'long' })} ${today.getFullYear()}`);
  const [startDate, setStartDate] = useState(today.toISOString().slice(0, 10));
  const [endDate, setEndDate] = useState(monthLater.toISOString().slice(0, 10));
  const [postsPerDay, setPostsPerDay] = useState(1);
  const [platforms, setPlatforms] = useState<string[]>(['INSTAGRAM', 'FACEBOOK']);
  const [autoMode, setAutoMode] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const togglePlatform = (p: string) => setPlatforms((prev) => prev.includes(p) ? prev.filter((x) => x !== p) : [...prev, p]);

  const submit = async () => {
    setSubmitting(true);
    setError(null);
    try {
      await moduleApiFetch(license, '/api/module/content/calendars', {
        method: 'POST',
        body: JSON.stringify({
          calendarName, startDate, endDate,
          promptPack: {
            platforms,
            captionLanguage: 'Hinglish',
            postTypeMix: { image: 50, carousel: 40, video: 10 },
            schedule: { postsPerDay, slots: [{ time: '10:00', timezone: 'Asia/Kolkata' }], activeDays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'] },
            festivalMode: { enabled: true, injectAsExtraPost: true, autoApprove: false },
            autoMode,
            minSlidesPerCarousel: 4,
            maxSlidesPerCarousel: 7,
          },
        }),
      });
      onGenerated();
    } catch (e: any) {
      setError(e.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Modal title="Generate a Month of Posts" onClose={onClose}>
      <div className="space-y-5">
        <Field label="Calendar Name">
          <input value={calendarName} onChange={(e) => setCalendarName(e.target.value)} className="modal-input" />
        </Field>
        <div className="grid grid-cols-2 gap-4">
          <Field label="Start Date"><input type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} className="modal-input" /></Field>
          <Field label="End Date"><input type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} className="modal-input" /></Field>
        </div>
        <Field label="Posts Per Day">
          <select value={postsPerDay} onChange={(e) => setPostsPerDay(Number(e.target.value))} className="modal-input">
            <option value={1}>1</option>
            <option value={2}>2</option>
            <option value={3}>3</option>
          </select>
        </Field>
        <Field label="Platforms">
          <div className="flex gap-2">
            {PLATFORMS.map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => togglePlatform(p)}
                className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest border ${platforms.includes(p) ? 'bg-teal-500 text-white border-teal-500' : 'bg-slate-50 text-slate-400 border-slate-100'}`}
              >
                {p}
              </button>
            ))}
          </div>
        </Field>
        <label className="flex items-center gap-3 text-xs font-bold text-slate-600">
          <input type="checkbox" checked={autoMode} onChange={(e) => setAutoMode(e.target.checked)} className="w-4 h-4" />
          Auto-publish approved posts on schedule (otherwise review each post first)
        </label>
        {error && <p className="text-xs font-bold text-rose-600">{error}</p>}
        <button
          disabled={submitting || platforms.length === 0}
          onClick={submit}
          className="w-full py-4 bg-teal-500 hover:bg-teal-600 text-white rounded-2xl text-xs font-black uppercase tracking-widest shadow-xl disabled:opacity-50"
        >
          {submitting ? 'Generating…' : 'Generate Calendar'}
        </button>
      </div>
    </Modal>
  );
}

function ProfileModal({ license, profile, onClose, onSaved }: { license: ModuleLicense; profile: any; onClose: () => void; onSaved: (p: any) => void }) {
  const [form, setForm] = useState({
    brandName: profile.brandName || '',
    city: profile.city || '',
    tone: profile.tone || '',
    targetAudience: profile.targetAudience || '',
    services: (profile.services || []).join(', '),
    topics: (profile.topics || []).join(', '),
    hashtags: (profile.hashtags || []).join(', '),
    websiteUrl: profile.websiteUrl || '',
    extraNotes: profile.extraNotes || '',
  });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const set = (field: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setForm((f) => ({ ...f, [field]: e.target.value }));

  const save = async () => {
    setSaving(true);
    setError(null);
    try {
      const data = await moduleApiFetch(license, '/api/module/content/profile', {
        method: 'PUT',
        body: JSON.stringify({
          ...form,
          services: form.services.split(',').map((s: string) => s.trim()).filter(Boolean),
          topics: form.topics.split(',').map((s: string) => s.trim()).filter(Boolean),
          hashtags: form.hashtags.split(',').map((s: string) => s.trim()).filter(Boolean),
        }),
      });
      onSaved(data.profile);
    } catch (e: any) {
      setError(e.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <Modal title="Business Profile" onClose={onClose}>
      <div className="space-y-5">
        <Field label="Brand Name"><input value={form.brandName} onChange={set('brandName')} className="modal-input" /></Field>
        <Field label="City"><input value={form.city} onChange={set('city')} className="modal-input" /></Field>
        <Field label="Brand Voice / Tone"><input value={form.tone} onChange={set('tone')} className="modal-input" /></Field>
        <Field label="Target Audience"><input value={form.targetAudience} onChange={set('targetAudience')} className="modal-input" /></Field>
        <Field label="Services (comma separated)"><input value={form.services} onChange={set('services')} className="modal-input" /></Field>
        <Field label="Content Topics (comma separated)"><input value={form.topics} onChange={set('topics')} className="modal-input" /></Field>
        <Field label="Always-include Hashtags (comma separated)"><input value={form.hashtags} onChange={set('hashtags')} className="modal-input" /></Field>
        <Field label="Website URL"><input value={form.websiteUrl} onChange={set('websiteUrl')} className="modal-input" /></Field>
        <Field label="Extra Notes for AI">
          <textarea value={form.extraNotes} onChange={set('extraNotes')} rows={3} className="modal-input" />
        </Field>
        {error && <p className="text-xs font-bold text-rose-600">{error}</p>}
        <button disabled={saving} onClick={save} className="w-full py-4 bg-teal-500 hover:bg-teal-600 text-white rounded-2xl text-xs font-black uppercase tracking-widest shadow-xl disabled:opacity-50">
          {saving ? 'Saving…' : 'Save Profile'}
        </button>
      </div>
    </Modal>
  );
}

function Modal({ title, onClose, children }: { title: string; onClose: () => void; children: React.ReactNode }) {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-slate-950/40 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-lg bg-white rounded-[2rem] shadow-2xl p-8 space-y-6 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-black text-slate-900 uppercase tracking-tight">{title}</h3>
          <button onClick={onClose} className="p-2 hover:bg-slate-50 rounded-xl text-slate-400">✕</button>
        </div>
        {children}
        <style>{`.modal-input { width: 100%; background: #f8fafc; border: 1px solid #f1f5f9; border-radius: 1rem; padding: 0.875rem 1.25rem; font-size: 0.75rem; font-weight: 600; outline: none; } .modal-input:focus { border-color: #14b8a6; }`}</style>
      </div>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="space-y-2">
      <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 px-1">{label}</label>
      {children}
    </div>
  );
}
