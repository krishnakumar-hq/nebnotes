'use client';

import React, { useCallback, useEffect, useMemo, useState } from 'react';
import type { User } from 'firebase/auth';
import {
  Upload,
  Trash2,
  Download,
  Copy,
  Eye,
  RefreshCw,
  FileText,
  Image as ImageIcon,
  Film,
  Music,
  FileSpreadsheet,
  Search,
  AlertTriangle,
  CheckCircle2,
} from 'lucide-react';
import { ReauthModal } from './AdminGovernancePanels';
import { createAdminMutationBinding, type AdminMutationBinding } from '../../lib/adminMutationBinding';
import type { ManagedContentAttachment } from '../../../shared/data/managedSiteContent';

interface MediaAsset {
  id: string;
  label: string;
  url: string;
  storageKey: string;
  size: number;
  uploadedAt: string | null;
  contentType: string;
  kind: string;
}

interface MediaQuota {
  usedBytes: number;
  limitBytes: number;
  assetCount: number;
}

async function sha256Hex(buffer: ArrayBuffer): Promise<string> {
  const digest = await crypto.subtle.digest('SHA-256', buffer);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

export function AdminMediaManager({ user, onSelectAsset }: { user: User; onSelectAsset?: (asset: ManagedContentAttachment) => void }) {
  const [assets, setAssets] = useState<MediaAsset[]>([]);
  const [quota, setQuota] = useState<MediaQuota | null>(null);
  const [chunkSizeBytes, setChunkSizeBytes] = useState<number>(1_500_000);
  const [referencedKeys, setReferencedKeys] = useState<Set<string>>(new Set());
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  const [search, setSearch] = useState('');
  const [kindFilter, setKindFilter] = useState<string>('all');
  const [showOrphansOnly, setShowOrphansOnly] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const [uploadProgress, setUploadProgress] = useState<string | null>(null);
  const [uploadPercent, setUploadPercent] = useState<number | null>(null);
  const [previewAsset, setPreviewAsset] = useState<{ asset: MediaAsset; objectUrl: string } | null>(null);

  const [reauthState, setReauthState] = useState<{
    open: boolean;
    actionLabel: string;
    impactWarning?: string;
    requireSecondConfirmation?: boolean;
    reauthBinding?: AdminMutationBinding;
    run: ((proofToken?: string) => Promise<void>) | null;
  }>({ open: false, actionLabel: '', run: null });

  const loadMedia = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const token = await user.getIdToken();
      const headers = { Authorization: `Bearer ${token}` };

      const [mediaRes, schoolRes, csitRes] = await Promise.all([
        fetch('/api/admin/media', { headers, cache: 'no-store' }),
        fetch('/api/admin/site-content', { headers, cache: 'no-store' }),
        fetch('/api/admin/bachelor-resources', { headers, cache: 'no-store' }),
      ]);

      const mediaJson = (await mediaRes.json().catch(() => null)) as {
        assets?: MediaAsset[];
        quota?: MediaQuota;
        chunkSizeBytes?: number;
        error?: string;
      } | null;

      if (!mediaRes.ok) {
        setError(mediaJson?.error || 'Unable to load D1 media library.');
        setAssets([]);
      } else {
        setAssets(mediaJson?.assets ?? []);
        setQuota(mediaJson?.quota ?? null);
        if (mediaJson?.chunkSizeBytes) setChunkSizeBytes(mediaJson.chunkSizeBytes);
      }

      const used = new Set<string>();
      if (schoolRes.ok) {
        const sJson = (await schoolRes.json()) as { items?: Array<{ attachments?: Array<{ storageKey?: string }> }> };
        for (const item of sJson.items ?? []) {
          for (const att of item.attachments ?? []) {
            if (att.storageKey) used.add(att.storageKey);
          }
        }
      }
      if (csitRes.ok) {
        const cJson = (await csitRes.json()) as { resources?: Array<{ attachments?: Array<{ storageKey?: string }> }> };
        for (const resItem of cJson.resources ?? []) {
          for (const att of resItem.attachments ?? []) {
            if (att.storageKey) used.add(att.storageKey);
          }
        }
      }
      setReferencedKeys(used);
    } catch {
      setError('Network error loading media library.');
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    void loadMedia();
  }, [loadMedia]);

  const uploadFiles = async (fileList: FileList | File[]) => {
    const files = Array.from(fileList);
    if (files.length === 0) return;

    setError(null);
    setNotice(null);
    setUploadPercent(0);
    try {
      const token = await user.getIdToken();
      let uploadedCount = 0;
      for (let fileIndex = 0; fileIndex < files.length; fileIndex++) {
        const file = files[fileIndex];
        if (file.size < 1 || file.size > 20 * 1024 * 1024) {
          throw new Error(file.name + ' must be between 1 byte and 20 MiB.');
        }
        setUploadProgress(`Uploading ${file.name} (${fileIndex + 1}/${files.length})...`);

        const initResponse = await fetch('/api/admin/media', {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json',
            'x-media-action': 'init',
          },
          body: JSON.stringify({
            filename: file.name,
            contentType: file.type || 'application/octet-stream',
            size: file.size,
          }),
        });
        const initData = (await initResponse.json().catch(() => null)) as {
          sessionId?: string;
          error?: string;
        } | null;
        if (!initResponse.ok || !initData?.sessionId) {
          throw new Error(initData?.error || `Failed to initialize upload for ${file.name}.`);
        }

        try {
          const totalChunks = Math.max(1, Math.ceil(file.size / chunkSizeBytes));
          for (let chunkIndex = 0; chunkIndex < totalChunks; chunkIndex++) {
            const startByte = chunkIndex * chunkSizeBytes;
            const endByte = Math.min(file.size, startByte + chunkSizeBytes);
            const buffer = await file.slice(startByte, endByte).arrayBuffer();
            const hash = await sha256Hex(buffer);
            setUploadProgress(`Uploading ${file.name} — chunk ${chunkIndex + 1}/${totalChunks}...`);
            setUploadPercent(Math.round(((fileIndex + ((chunkIndex + 1) / totalChunks)) / files.length) * 100));

            const chunkResponse = await fetch('/api/admin/media', {
              method: 'POST',
              headers: {
                Authorization: `Bearer ${token}`,
                'Content-Type': 'application/octet-stream',
                'x-media-action': 'chunk',
                'x-upload-session-id': initData.sessionId,
                'x-chunk-index': String(chunkIndex),
                'x-chunk-sha256': hash,
              },
              body: buffer,
            });
            if (!chunkResponse.ok) {
              const chunkError = (await chunkResponse.json().catch(() => null)) as { error?: string } | null;
              throw new Error(chunkError?.error || `Chunk ${chunkIndex + 1} failed for ${file.name}.`);
            }
          }

          const finalizeResponse = await fetch('/api/admin/media', {
            method: 'POST',
            headers: {
              Authorization: `Bearer ${token}`,
              'Content-Type': 'application/json',
              'x-media-action': 'finalize',
            },
            body: JSON.stringify({ sessionId: initData.sessionId }),
          });
          if (!finalizeResponse.ok) {
            const finalizeError = (await finalizeResponse.json().catch(() => null)) as { error?: string } | null;
            throw new Error(finalizeError?.error || `Finalization failed for ${file.name}.`);
          }
          uploadedCount++;
          setUploadPercent(Math.round(((fileIndex + 1) / files.length) * 100));
        } catch (cause) {
          await fetch('/api/admin/media', {
            method: 'POST',
            headers: {
              Authorization: `Bearer ${token}`,
              'Content-Type': 'application/json',
              'x-media-action': 'abort',
            },
            body: JSON.stringify({ sessionId: initData.sessionId }),
          }).catch(() => undefined);
          throw cause;
        }
      }

      setNotice(`Successfully uploaded ${uploadedCount} file(s) to D1 Media Storage.`);
      await loadMedia();
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Media upload failed.');
    } finally {
      setUploadProgress(null);
      setUploadPercent(null);
    }
  };

  const handleDeleteAsset = async (asset: MediaAsset) => {
    const inUse = referencedKeys.has(asset.storageKey);
    const payload = { storageKey: asset.storageKey };
    const request = new Request(new URL('/api/admin/media', window.location.origin), {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    const reauthBinding = await createAdminMutationBinding(request);
    setReauthState({
      open: true,
      actionLabel: `Delete "${asset.label}"`,
      impactWarning: inUse
        ? 'This file is currently referenced by published/draft content. The server will block deletion if it is in use.'
        : 'Deleting this file permanently removes its binary chunks from D1 Media Storage.',
      requireSecondConfirmation: true,
      reauthBinding,
      run: async (proofToken) => {
        if (!proofToken) throw new Error('Fresh password confirmation is required before deleting media.');
        const token = await user.getIdToken();
        const res = await fetch('/api/admin/media', {
          method: 'DELETE',
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json',
            'X-Admin-Reauth-Proof': proofToken,
          },
          body: JSON.stringify(payload),
          cache: 'no-store',
        });
        const data = (await res.json().catch(() => null)) as { error?: string } | null;
        if (!res.ok) throw new Error(data?.error || 'Could not delete media asset.');
        setNotice(`Deleted "${asset.label}".`);
        await loadMedia();
      },
    });
  };

  const handlePreview = async (asset: MediaAsset) => {
    try {
      const token = await user.getIdToken();
      const res = await fetch(`/api/admin/media?file=${encodeURIComponent(asset.storageKey)}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) {
        setError('Unable to load media preview.');
        return;
      }
      const blob = await res.blob();
      const objectUrl = URL.createObjectURL(blob);
      setPreviewAsset((prev) => {
        if (prev) URL.revokeObjectURL(prev.objectUrl);
        return { asset, objectUrl };
      });
    } catch {
      setError('Failed to preview media file.');
    }
  };

  const filteredAssets = useMemo(() => {
    return assets.filter((a) => {
      if (kindFilter !== 'all' && a.kind !== kindFilter) return false;
      if (showOrphansOnly && referencedKeys.has(a.storageKey)) return false;
      if (search.trim()) {
        const q = search.trim().toLowerCase();
        return (
          a.label.toLowerCase().includes(q) ||
          a.storageKey.toLowerCase().includes(q) ||
          a.contentType.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [assets, kindFilter, showOrphansOnly, referencedKeys, search]);

  const orphanCount = useMemo(
    () => assets.filter((a) => !referencedKeys.has(a.storageKey)).length,
    [assets, referencedKeys]
  );

  const renderIcon = (kind: string) => {
    if (kind === 'image') return <ImageIcon className="w-4 h-4 text-[#2E7D32]" />;
    if (kind === 'video') return <Film className="w-4 h-4 text-[#0071E3]" />;
    if (kind === 'audio') return <Music className="w-4 h-4 text-purple-600" />;
    if (kind === 'pdf') return <FileText className="w-4 h-4 text-[#D92332]" />;
    return <FileSpreadsheet className="w-4 h-4 text-amber-600" />;
  };

  return (
    <div className="space-y-6">
      <ReauthModal
        open={reauthState.open}
        user={user}
        actionLabel={reauthState.actionLabel}
        impactWarning={reauthState.impactWarning}
        requireSecondConfirmation={reauthState.requireSecondConfirmation}
        reauthBinding={reauthState.reauthBinding}
        onClose={() => setReauthState({ open: false, actionLabel: '', run: null })}
        onSuccess={async (proofToken) => {
          const fn = reauthState.run;
          setReauthState({ open: false, actionLabel: '', run: null });
          if (fn) {
            try {
              setError(null);
              await fn(proofToken);
            } catch (e) {
              setUploadProgress(null);
              setUploadPercent(null);
              setError(e instanceof Error ? e.message : 'Media operation failed.');
            }
          }
        }}
      />

      {/* Quota & Dropzone */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setDragOver(true);
          }}
          onDragLeave={() => setDragOver(false)}
          onDrop={(e) => {
            e.preventDefault();
            setDragOver(false);
            if (e.dataTransfer.files.length > 0) {
              uploadFiles(e.dataTransfer.files);
            }
          }}
          data-drag-over={dragOver}
          aria-label="Educational media file dropzone"
          className={`admin-media-dropzone lg:col-span-8 bg-white border-2 border-dashed rounded-2xl p-6 text-center transition-colors ${
            dragOver ? 'border-[#2E7D32] bg-[#F0F7F2]' : 'border-[#D2D2D7]'
          }`}
        >
          <Upload className="w-8 h-8 text-[#2E7D32] mx-auto mb-2" />
          <h2 className="text-sm font-bold text-[#1D1D1F]">
            Upload Educational Media & Documents
          </h2>
          <p className="text-xs text-[#6E6E73] mt-1">
            Drag & drop or browse PDF, JPG, PNG, WEBP, GIF, MP4, WEBM, MOV, MP3, M4A, OGG, WAV, PPT/PPTX, DOC/DOCX, XLS/XLSX, TXT or CSV files. Maximum 20 MiB per file.
          </p>
          <label className="mt-4 inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#2E7D32] hover:bg-[#256628] text-white text-xs font-semibold cursor-pointer">
            <Upload className="w-3.5 h-3.5" />
            Select Files
            <input
              type="file"
              multiple
              className="hidden"
              accept=".pdf,.png,.jpg,.jpeg,.webp,.gif,.mp4,.webm,.mov,.mp3,.m4a,.ogg,.wav,.weba,.pptx,.ppt,.docx,.doc,.xlsx,.xls,.txt,.csv"
              onChange={(e) => {
                if (e.target.files) uploadFiles(e.target.files);
                e.target.value = '';
              }}
            />
          </label>
          {uploadProgress && (
            <div className="admin-upload-progress mt-3 space-y-2" role="status" aria-live="polite">
              <div className="h-1.5 overflow-hidden rounded-full bg-[#E8EEE9]" role="progressbar" aria-label="Media upload progress" aria-valuemin={0} aria-valuemax={100} aria-valuenow={uploadPercent ?? 0}>
                <div className="h-full rounded-full bg-[#2E7D32] transition-[width] duration-150" style={{ width: `${uploadPercent ?? 0}%` }} />
              </div>
              <p className="text-xs font-semibold text-[#2E7D32]">{uploadProgress} {uploadPercent !== null ? `· ${uploadPercent}%` : ''}</p>
            </div>
          )}
        </div>

        <div className="lg:col-span-4 bg-white border border-[#E5E5EA] rounded-2xl p-6 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-[#1D1D1F]">D1 Media Quota</h3>
            <button
              type="button"
              onClick={() => void loadMedia()}
              className="p-1.5 rounded-lg border border-[#E5E5EA] hover:bg-[#F5F5F7]"
              title="Refresh media"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
            </button>
          </div>
          <div className="text-2xl font-bold text-[#1D1D1F] tabular-nums">
            {quota ? `${(quota.usedBytes / (1024 * 1024)).toFixed(2)} MiB` : '—'}
          </div>
          <div className="text-xs text-[#6E6E73]">
            {quota
              ? `of ${(quota.limitBytes / (1024 * 1024)).toFixed(0)} MiB • ${assets.length} files`
              : 'Connect MEDIA_DB to view quota'}
          </div>
          <div className="pt-2 border-t border-[#E5E5EA] flex items-center justify-between text-xs">
            <span className="text-[#6E6E73]">Orphaned Assets:</span>
            <span className="font-bold text-amber-700 tabular-nums">{orphanCount}</span>
          </div>
        </div>
      </div>

      {notice && (
        <div className="p-3 rounded-xl bg-[#E8F5E9] border border-[#C8E6C9] text-xs text-[#1B4332] flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          {notice}
        </div>
      )}
      {error && (
        <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 flex items-center gap-2">
          <AlertTriangle className="w-4 h-4 shrink-0" />
          {error}
        </div>
      )}

      {/* Filter & Asset Table */}
      <div className="bg-white border border-[#E5E5EA] rounded-2xl p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-[#6E6E73] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search file name or key..."
                className="pl-8 pr-3 py-1.5 rounded-xl border border-[#D2D2D7] text-xs w-56"
              />
            </div>
            <select
              value={kindFilter}
              onChange={(e) => setKindFilter(e.target.value)}
              className="px-3 py-1.5 rounded-xl border border-[#D2D2D7] text-xs font-semibold"
            >
              <option value="all">All File Types</option>
              <option value="image">Images</option>
              <option value="pdf">PDFs</option>
              <option value="video">Videos</option>
              <option value="document">Documents (PPTX/DOCX/TXT)</option>
              <option value="audio">Audio</option>
            </select>
            <label className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1D1D1F] cursor-pointer">
              <input
                type="checkbox"
                checked={showOrphansOnly}
                onChange={(e) => setShowOrphansOnly(e.target.checked)}
                className="rounded border-[#D2D2D7] text-[#2E7D32]"
              />
              Orphaned Only ({orphanCount})
            </label>
          </div>
          <span className="text-xs text-[#6E6E73] tabular-nums">
            Showing {filteredAssets.length} of {assets.length} files
          </span>
        </div>

        {filteredAssets.length === 0 ? (
          <div className="py-10 text-center text-xs text-[#6E6E73]">
            No media files match the current filter.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-[#E5E5EA] text-[#6E6E73]">
                  <th className="py-2.5 pr-3 font-semibold">File</th>
                  <th className="py-2.5 px-3 font-semibold">Type</th>
                  <th className="py-2.5 px-3 font-semibold">Size</th>
                  <th className="py-2.5 px-3 font-semibold">Usage</th>
                  <th className="py-2.5 px-3 font-semibold">Uploaded</th>
                  <th className="py-2.5 pl-3 font-semibold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5E5EA]">
                {filteredAssets.map((asset) => {
                  const inUse = referencedKeys.has(asset.storageKey);
                  return (
                    <tr key={asset.storageKey} className="hover:bg-[#F7F7F5]">
                      <td className="py-3 pr-3">
                        <div className="flex items-center gap-2">
                          {renderIcon(asset.kind)}
                          <div className="min-w-0">
                            <div className="font-semibold text-[#1D1D1F] truncate max-w-[240px]">
                              {asset.label}
                            </div>
                            <div className="text-[10px] font-mono text-[#6E6E73] truncate max-w-[240px]">
                              {asset.storageKey}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="py-3 px-3 text-[#6E6E73]">{asset.kind}</td>
                      <td className="py-3 px-3 tabular-nums text-[#6E6E73]">
                        {(asset.size / 1024).toFixed(1)} KB
                      </td>
                      <td className="py-3 px-3">
                        {inUse ? (
                          <span className="px-2 py-0.5 rounded-full bg-[#E8F5E9] text-[#2E7D32] text-[11px] font-semibold">
                            In Use
                          </span>
                        ) : (
                          <span className="px-2 py-0.5 rounded-full bg-amber-50 text-amber-800 text-[11px] font-semibold">
                            Unreferenced
                          </span>
                        )}
                      </td>
                      <td className="py-3 px-3 text-[#6E6E73]">
                        {asset.uploadedAt ? new Date(asset.uploadedAt).toLocaleDateString() : '—'}
                      </td>
                      <td className="py-3 pl-3 text-right">
                        <div className="inline-flex items-center gap-1.5">
                          {onSelectAsset ? (
                            <button
                              type="button"
                              onClick={() => onSelectAsset({
                                id: asset.id, label: asset.label, url: asset.url,
                                storageKey: asset.storageKey, size: asset.size,
                                contentType: asset.contentType,
                                kind: asset.kind as ManagedContentAttachment['kind'],
                              })}
                              title="Use this file in the Visual Builder"
                              className="rounded-lg border border-[#BFD3C2] bg-[#F1F8F1] px-2 py-1 text-[10px] font-semibold text-[#21652A] hover:bg-[#E6F2E7]"
                            >
                              Use
                            </button>
                          ) : null}
                          <button
                            type="button"
                            onClick={() => void handlePreview(asset)}
                            title="Preview"
                            className="p-1.5 rounded-lg border border-[#E5E5EA] hover:bg-white text-[#1D1D1F]"
                          >
                            <Eye className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              void navigator.clipboard.writeText(asset.url);
                              setNotice(`Copied URL for ${asset.label}`);
                            }}
                            title="Copy URL"
                            className="p-1.5 rounded-lg border border-[#E5E5EA] hover:bg-white text-[#1D1D1F]"
                          >
                            <Copy className="w-3.5 h-3.5" />
                          </button>
                          <a
                            href={asset.url}
                            download={asset.label}
                            title="Download"
                            className="p-1.5 rounded-lg border border-[#E5E5EA] hover:bg-white text-[#1D1D1F]"
                          >
                            <Download className="w-3.5 h-3.5" />
                          </a>
                          <button
                            type="button"
                            onClick={() => handleDeleteAsset(asset)}
                            title="Delete"
                            className="p-1.5 rounded-lg border border-red-200 hover:bg-red-50 text-red-600"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Preview Modal */}
      {previewAsset && (
        <div className="admin-media-preview-overlay fixed inset-0 z-50 bg-slate-900/60 flex items-center justify-center p-4">
          <div className="admin-media-preview-panel bg-white rounded-2xl max-w-3xl w-full p-5 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#E5E5EA] pb-3">
              <div className="text-sm font-bold text-[#1D1D1F] truncate">{previewAsset.asset.label}</div>
              <button
                type="button"
                onClick={() => {
                  URL.revokeObjectURL(previewAsset.objectUrl);
                  setPreviewAsset(null);
                }}
                className="px-3 py-1 rounded-lg bg-[#F5F5F7] text-xs font-semibold"
              >
                Close
              </button>
            </div>
            <div className="max-h-[70vh] overflow-auto flex items-center justify-center bg-[#F7F7F5] rounded-xl p-4">
              {previewAsset.asset.kind === 'image' ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={previewAsset.objectUrl} alt={previewAsset.asset.label} className="max-h-[60vh] object-contain" />
              ) : previewAsset.asset.kind === 'pdf' ? (
                <iframe src={previewAsset.objectUrl} title={previewAsset.asset.label} className="w-full h-[60vh] rounded-lg" />
              ) : previewAsset.asset.kind === 'video' ? (
                <video src={previewAsset.objectUrl} controls className="max-h-[60vh] rounded-lg" />
              ) : (
                <div className="text-xs text-[#6E6E73] py-8">
                  Preview not available inline for {previewAsset.asset.contentType || previewAsset.asset.kind}. Use Download to inspect locally.
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
