'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Camera, CheckCircle2, Loader2, RefreshCw, Upload, X, AlertCircle } from 'lucide-react';
import { validateProfileImageFile } from '../lib/bachelorAuthValidation';
import { sanitizeProfileImageSrc } from '../lib/securityUtils';

interface ProfilePhotoUploaderProps {
  avatarUrl?: string | null;
  displayName: string;
  onUpload: (file: File, onProgress?: (percent: number) => void) => Promise<unknown>;
  onRemove?: () => Promise<void>;
  accent?: 'blue' | 'navy';
}

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();
  return name.slice(0, 2).toUpperCase() || 'U';
}

export function ProfilePhotoUploader({
  avatarUrl,
  displayName,
  onUpload,
  onRemove,
  accent = 'blue',
}: ProfilePhotoUploaderProps) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  const handleFilePick = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    setError(null);
    setSuccessMsg(null);

    const check = validateProfileImageFile(file);
    if (!check.valid) {
      setError(check.error || 'Invalid profile picture.');
      return;
    }

    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setSelectedFile(file);
    setPreviewUrl(URL.createObjectURL(file));
    setProgress(0);
  };

  const clearPreview = () => {
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setPreviewUrl(null);
    setSelectedFile(null);
    setProgress(0);
    setError(null);
  };

  const handleSaveUpload = async () => {
    if (!selectedFile || uploading) return;
    setError(null);
    setSuccessMsg(null);
    setUploading(true);
    setProgress(5);

    try {
      await onUpload(selectedFile, (pct) => setProgress(pct));
      setSuccessMsg('Profile photo updated.');
      if (previewUrl) URL.revokeObjectURL(previewUrl);
      setPreviewUrl(null);
      setSelectedFile(null);
      setProgress(100);
    } catch (err: unknown) {
      const eObj = err as { message?: string };
      setError(eObj.message || 'Could not upload profile photo. Please try again.');
    } finally {
      setUploading(false);
    }
  };

  const handleRemove = async () => {
    if (!onRemove || uploading) return;
    setError(null);
    setSuccessMsg(null);
    setUploading(true);
    try {
      await onRemove();
      setSuccessMsg('Profile photo removed.');
    } catch (err: unknown) {
      const eObj = err as { message?: string };
      setError(eObj.message || 'Could not remove profile photo.');
    } finally {
      setUploading(false);
    }
  };

  const shownUrl =
    sanitizeProfileImageSrc(previewUrl, true) ||
    sanitizeProfileImageSrc(avatarUrl);
  const gradientClass =
    accent === 'navy'
      ? 'from-[#0F172A] to-[#334155]'
      : 'from-[#0071E3] to-[#42A5F5]';

  return (
    <div className="flex flex-col items-center sm:items-start gap-2.5 shrink-0">
      <div className="flex flex-col items-center gap-2">
        {shownUrl ? (
          <img
            src={encodeURI(shownUrl)}
            alt={displayName}
            className="w-16 h-16 sm:w-20 sm:h-20 rounded-full object-cover border-2 border-white shadow-apple-sm shrink-0"
            referrerPolicy="no-referrer"
          />
        ) : (
          <div
            className={`w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-gradient-to-br ${gradientClass} text-white flex items-center justify-center font-bold text-xl sm:text-2xl shadow-apple-sm shrink-0`}
          >
            {getInitials(displayName)}
          </div>
        )}

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            disabled={uploading}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#F5F5F7] hover:bg-[#E5E5EA] border border-[#D2D2D7] text-[11px] font-semibold text-[#1D1D1F] transition-colors disabled:opacity-50"
          >
            {uploading ? (
              <Loader2 className="w-3 h-3 animate-spin" />
            ) : (
              <Camera className="w-3 h-3" />
            )}
            <span>{avatarUrl ? 'Change' : 'Photo'}</span>
          </button>

          <input
            ref={inputRef}
            type="file"
            accept="image/jpeg,image/jpg,image/png,image/webp"
            onChange={handleFilePick}
            disabled={uploading}
            className="hidden"
            aria-label="Choose profile photo"
          />

          {avatarUrl && !selectedFile && onRemove && (
            <button
              type="button"
              onClick={handleRemove}
              disabled={uploading}
              className="inline-flex items-center gap-0.5 px-2 py-1 rounded-lg bg-rose-50 hover:bg-rose-100 border border-rose-200 text-[11px] font-semibold text-rose-700 transition-colors disabled:opacity-50"
              title="Remove profile picture"
            >
              <X className="w-3 h-3" />
              <span>Remove</span>
            </button>
          )}
        </div>
      </div>

      {/* Preview & Confirm Panel */}
      {selectedFile && (
        <div className="w-64 p-3 rounded-2xl bg-[#F8FAFC] border border-slate-200 space-y-2 text-left">
          <div className="text-[11px] font-semibold text-slate-800 truncate">
            Preview: {selectedFile.name}
          </div>
          <div className="text-[10px] text-slate-500">
            {(selectedFile.size / 1024).toFixed(0)} KB • Ready to upload
          </div>

          {uploading && (
            <div className="space-y-1">
              <div className="w-full h-1.5 rounded-full bg-slate-200 overflow-hidden">
                <div
                  className="h-full bg-[#0071E3] transition-all duration-200"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <div className="text-[10px] text-slate-600 font-medium">
                Uploading... {progress}%
              </div>
            </div>
          )}

          <div className="flex items-center gap-1.5 pt-1">
            <button
              type="button"
              onClick={handleSaveUpload}
              disabled={uploading}
              className="flex-1 inline-flex items-center justify-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#0F172A] hover:bg-slate-800 text-white text-[11px] font-semibold disabled:opacity-50"
            >
              {error ? <RefreshCw className="w-3 h-3" /> : <Upload className="w-3 h-3" />}
              <span>{error ? 'Retry' : 'Save Photo'}</span>
            </button>
            <button
              type="button"
              onClick={clearPreview}
              disabled={uploading}
              className="px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white text-[11px] font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-50"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {error && (
        <div
          role="alert"
          className="max-w-xs p-2.5 rounded-xl bg-rose-50 border border-rose-200 text-[11px] text-rose-700 flex items-start gap-1.5"
        >
          <AlertCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
          <span>{error}</span>
        </div>
      )}

      {successMsg && !error && (
        <div className="max-w-xs p-2 rounded-xl bg-emerald-50 border border-emerald-200 text-[11px] text-emerald-700 flex items-center gap-1.5">
          <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
          <span>{successMsg}</span>
        </div>
      )}
    </div>
  );
}
