'use client';

import { useCallback, useEffect, useState } from 'react';
import type { User } from 'firebase/auth';
import { AlertTriangle, CheckCircle2, Clock3, Loader2, LockKeyhole, RefreshCw, ShieldCheck, Wrench } from 'lucide-react';
import type { ReauthOperationBinding } from '../../lib/adminReauthClient';

interface GeneralSettings {
  [key: string]: unknown;
  platformName?: string;
  supportEmail?: string;
  maintenanceMode?: boolean;
}

interface SettingsResponse {
  settings?: {
    general?: {
      value?: GeneralSettings;
    };
  };
  error?: string;
  integrations?: {
    platformSettingsAvailable?: boolean;
  };
}

interface AdminMaintenancePanelProps {
  user: User;
  onRequireReauth: (
    label: string,
    binding: ReauthOperationBinding,
    retry: (proofToken?: string) => void
  ) => void;
}

const DEFAULT_GENERAL_SETTINGS: GeneralSettings = {
  platformName: 'NEB Notes Nepal',
  supportEmail: 'nebnotes1@gmail.com',
  maintenanceMode: false,
};

export function AdminMaintenancePanel({ user, onRequireReauth }: AdminMaintenancePanelProps) {
  const [general, setGeneral] = useState<GeneralSettings>(DEFAULT_GENERAL_SETTINGS);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [storageReady, setStorageReady] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  const loadSettings = useCallback(async () => {
    setLoading(true);
    setStorageReady(false);
    setError(null);
    try {
      const token = await user.getIdToken();
      const response = await fetch('/api/admin/settings', {
        method: 'GET',
        headers: { Authorization: 'Bearer ' + token },
        cache: 'no-store',
      });
      const data = await response.json().catch(() => null) as SettingsResponse | null;
      if (!response.ok) {
        throw new Error(data?.error || 'Could not load the current platform settings.');
      }
      if (data?.integrations?.platformSettingsAvailable !== true) {
        throw new Error('The platform settings store is unavailable. Confirm that migration 0017 is applied to the active D1 database and the ANALYTICS_DB binding is active. No maintenance state was changed.');
      }
      const value = data?.settings?.general?.value;
      if (!value || typeof value !== 'object' || Array.isArray(value)) {
        throw new Error('The general platform settings are not available. No maintenance state was changed.');
      }
      setGeneral({
        platformName: typeof value.platformName === 'string' ? value.platformName : DEFAULT_GENERAL_SETTINGS.platformName,
        supportEmail: typeof value.supportEmail === 'string' ? value.supportEmail : DEFAULT_GENERAL_SETTINGS.supportEmail,
        maintenanceMode: value.maintenanceMode === true,
      });
      setStorageReady(true);
    } catch (cause) {
      setStorageReady(false);
      setError(cause instanceof Error ? cause.message : 'Could not load maintenance settings.');
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    void loadSettings();
  }, [loadSettings]);

  const persistMaintenanceState = async (
    nextEnabled: boolean,
    nextGeneral: GeneralSettings,
    proofToken?: string
  ) => {
    if (!proofToken) {
      setError('Password verification did not return a confirmation proof. No change was made.');
      return;
    }

    setSaving(true);
    setError(null);
    setNotice(null);
    try {
      const token = await user.getIdToken(true);
      const response = await fetch('/api/admin/settings', {
        method: 'POST',
        headers: {
          Authorization: 'Bearer ' + token,
          'Content-Type': 'application/json',
          'x-admin-reauth-proof': proofToken,
        },
        body: JSON.stringify({ key: 'general', value: nextGeneral }),
        cache: 'no-store',
      });
      const data = await response.json().catch(() => null) as { error?: string } | null;
      if (!response.ok) {
        throw new Error(data?.error || 'The maintenance setting could not be saved.');
      }

      setGeneral(nextGeneral);
      setNotice(
        nextEnabled
          ? 'Maintenance Mode is ON. Public pages and public APIs now show the maintenance response. The Admin Portal remains available.'
          : 'Maintenance Mode is OFF. Normal public website access has been restored.'
      );
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'The maintenance setting could not be saved.');
    } finally {
      setSaving(false);
    }
  };

  const requestToggle = (nextEnabled: boolean) => {
    if (loading || saving) return;
    setError(null);
    setNotice(null);
    const nextGeneral: GeneralSettings = { ...general, maintenanceMode: nextEnabled };
    const payload = { key: 'general', value: nextGeneral };
    const binding: ReauthOperationBinding = {
      action: 'platform_settings_update',
      resourceType: 'platform_settings',
      resourceId: 'general',
      payload,
    };

    onRequireReauth(
      nextEnabled ? 'Enable website Maintenance Mode' : 'Disable website Maintenance Mode',
      binding,
      (proofToken) => { void persistMaintenanceState(nextEnabled, nextGeneral, proofToken); }
    );
  };

  const enabled = general.maintenanceMode === true;

  return (
    <section className="overflow-hidden rounded-2xl border border-[#DCE9DF] bg-white shadow-sm" aria-labelledby="maintenance-settings-title">
      <div className="flex flex-col gap-4 border-b border-[#E7EEE8] bg-[#F2F8F4] p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
        <div className="flex items-start gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-[#176B4B] shadow-sm">
            <Wrench className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.15em] text-[#557565]">Website availability</p>
            <h2 id="maintenance-settings-title" className="mt-1 text-lg font-bold text-[#173D32]">Website Maintenance</h2>
            <p className="mt-1 max-w-2xl text-xs leading-5 text-[#5B7064]">
              Temporarily replace public pages and public APIs with the branded maintenance experience. You can continue working in the Admin Portal.
            </p>
          </div>
        </div>
        <div className={'inline-flex w-fit items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-bold ' + (!storageReady ? 'border-slate-200 bg-slate-50 text-slate-600' : enabled ? 'border-amber-200 bg-amber-50 text-amber-800' : 'border-emerald-200 bg-white text-emerald-800')}>
          <span className={'h-2 w-2 rounded-full ' + (!storageReady ? 'bg-slate-400' : enabled ? 'bg-amber-500' : 'bg-emerald-500')} aria-hidden="true" />
          {loading ? 'CHECKING STATUS' : !storageReady ? 'STATUS UNAVAILABLE' : enabled ? 'MAINTENANCE ON' : 'MAINTENANCE OFF'}
        </div>
      </div>

      <div className="grid gap-5 p-5 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center sm:p-6">
        <div className="space-y-3">
          <div className="flex items-start gap-2.5 text-xs leading-5 text-[#405B4C]">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#176B4B]" aria-hidden="true" />
            <span><strong>Admin access stays available.</strong> Admin login, the Admin Portal and protected admin APIs are exempt from maintenance.</span>
          </div>
          <div className="flex items-start gap-2.5 text-xs leading-5 text-[#405B4C]">
            <LockKeyhole className="mt-0.5 h-4 w-4 shrink-0 text-[#176B4B]" aria-hidden="true" />
            <span><strong>Password confirmation is required both ways.</strong> Each change uses fresh, single-use administrator re-authentication.</span>
          </div>
          <div className="flex items-start gap-2.5 text-xs leading-5 text-[#405B4C]">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#176B4B]" aria-hidden="true" />
            <span><strong>Content is preserved.</strong> Switching this setting does not edit, unpublish, delete or roll back lessons, MCQs or student records.</span>
          </div>
        </div>

        <div className="flex flex-col gap-2 sm:min-w-[220px]">
          <button
            type="button"
            onClick={() => requestToggle(!enabled)}
            disabled={loading || saving || !storageReady}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#176B4B] px-5 py-3 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#12583D] disabled:cursor-not-allowed disabled:opacity-50"
          >
            {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <LockKeyhole className="h-4 w-4" aria-hidden="true" />}
            {saving ? 'Saving...' : enabled ? 'Turn OFF Maintenance' : 'Turn ON Maintenance'}
          </button>
          <button
            type="button"
            onClick={() => void loadSettings()}
            disabled={loading || saving}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#DCE9DF] px-4 py-2.5 text-xs font-semibold text-[#405B4C] hover:bg-[#F7FBF8] disabled:opacity-50"
          >
            {loading ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <RefreshCw className="h-3.5 w-3.5" />}
            Refresh status
          </button>
        </div>
      </div>

      {(error || notice) && (
        <div className={'mx-5 mb-5 flex items-start gap-2 rounded-xl border p-3 text-xs leading-5 sm:mx-6 sm:mb-6 ' + (error ? 'border-red-200 bg-red-50 text-red-800' : 'border-emerald-200 bg-emerald-50 text-emerald-800')} role={error ? 'alert' : 'status'} aria-live="polite">
          {error ? <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" /> : <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />}
          <span>{error || notice}</span>
        </div>
      )}

      <div className="flex items-center justify-between gap-3 border-t border-[#EEF2EF] bg-[#FBFDFC] px-5 py-3 text-[11px] text-[#718378] sm:px-6">
        <span className="inline-flex items-center gap-1.5"><Clock3 className="h-3.5 w-3.5" /> Changes take effect on the next request.</span>
        <span>{loading ? 'Checking current status...' : 'Primary administrator control'}</span>
      </div>
    </section>
  );
}
