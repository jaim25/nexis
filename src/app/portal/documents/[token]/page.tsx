'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import { FileText, Upload, CheckCircle2, Loader2, ShieldAlert } from 'lucide-react';
import { LICENSE_CONFIG } from '@/lib/license-config';

interface RequestInfo {
  clientName: string;
  docType: string;
  note: string;
  dueDate: string | null;
  status: string;
  files: { name: string; uploadedAt: string }[];
}

const hubFetch = (path: string, body: any) =>
  fetch(`${LICENSE_CONFIG.LICENSE_SERVER_URL}${path}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  }).then(async (res) => {
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.error || `Request failed (${res.status})`);
    return data;
  });

const fileToBase64 = (file: File) =>
  new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result).split(',')[1] || '');
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });

export default function DocumentPortalPage() {
  const params = useParams();
  const token = params.token as string;

  const [info, setInfo] = useState<RequestInfo | null>(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState('');

  const load = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await hubFetch('/api/portal/ca-documents/resolve', { token });
      setInfo(data);
    } catch (e: any) {
      setError(e.message || 'This link is invalid or has expired.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (token) load();
  }, [token]);

  const handleFile = async (file: File) => {
    setUploadError('');
    setUploading(true);
    try {
      const base64 = await fileToBase64(file);
      await hubFetch('/api/portal/ca-documents/upload', { token, file: base64, fileName: file.name });
      await load();
    } catch (e: any) {
      setUploadError(e.message || 'Upload failed');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
      <div className="w-full max-w-md bg-white rounded-3xl border border-gray-200 shadow-sm p-8 space-y-6">
        <div className="text-center space-y-1">
          <div className="w-14 h-14 bg-vivid-pink/10 text-vivid-pink rounded-2xl flex items-center justify-center mx-auto">
            <FileText size={26} />
          </div>
          <h1 className="text-lg font-black text-navy-900">Document Request</h1>
        </div>

        {loading ? (
          <div className="flex justify-center py-8">
            <Loader2 className="animate-spin text-gray-300" size={24} />
          </div>
        ) : error ? (
          <div className="text-center space-y-2 py-6">
            <ShieldAlert className="mx-auto text-gray-300" size={32} />
            <p className="text-sm text-gray-500">{error}</p>
          </div>
        ) : (
          info && (
            <div className="space-y-5">
              <div className="bg-gray-50 rounded-2xl p-4 space-y-1">
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Requested from</p>
                <p className="text-sm font-bold text-navy-900">{info.clientName}</p>
                <p className="text-xs text-gray-500 pt-2">{info.docType}</p>
                {info.note && <p className="text-xs text-gray-500">{info.note}</p>}
                {info.dueDate && (
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest pt-1">
                    Needed by {new Date(info.dueDate + 'T00:00:00').toLocaleDateString('en-IN', { day: '2-digit', month: 'short' })}
                  </p>
                )}
              </div>

              {!!info.files.length && (
                <div className="space-y-2">
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Already uploaded</p>
                  {info.files.map((f, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs text-gray-600">
                      <CheckCircle2 size={14} className="text-emerald-500 shrink-0" />
                      {f.name}
                    </div>
                  ))}
                </div>
              )}

              <label className="block">
                <input
                  type="file"
                  accept=".pdf,.jpg,.jpeg,.png,.webp"
                  className="hidden"
                  onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])}
                  disabled={uploading}
                />
                <div className="border-2 border-dashed border-gray-200 rounded-2xl p-6 text-center cursor-pointer hover:border-vivid-pink transition-colors">
                  {uploading ? (
                    <Loader2 className="animate-spin text-gray-300 mx-auto" size={22} />
                  ) : (
                    <>
                      <Upload className="mx-auto text-gray-300 mb-2" size={22} />
                      <p className="text-xs font-bold text-gray-500">Tap to upload a PDF or photo</p>
                      <p className="text-[10px] text-gray-400 mt-1">Up to 15 MB</p>
                    </>
                  )}
                </div>
              </label>
              {uploadError && <p className="text-xs text-red-500 text-center">{uploadError}</p>}
            </div>
          )
        )}
      </div>
    </div>
  );
}
