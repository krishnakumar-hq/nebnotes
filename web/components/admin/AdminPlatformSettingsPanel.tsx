'use client';

import { useCallback, useEffect, useState } from 'react';
import type { User } from 'firebase/auth';
import { CheckCircle2, Loader2, RefreshCw, Settings2, ShieldCheck } from 'lucide-react';
import type { ReauthOperationBinding } from '../../lib/adminReauthClient';

type GeneralSettings = { platformName: string; supportEmail: string; maintenanceMode: boolean };
type SettingsResponse = { settings?: { general?: { value?: Partial<GeneralSettings> }; workflow?: { value?: { defaultSortOrder?: string } } }; integrations?: { platformSettingsAvailable?: boolean; d1AnalyticsBinding?: boolean; firebaseProjectId?: string; mediaStorageEngine?: string }; error?: string };

export function AdminPlatformSettingsPanel({ user, onRequireReauth }: {
  user: User;
  onRequireReauth: (label: string, binding: ReauthOperationBinding, retry: (proofToken?: string) => void) => void;
}) {
  const [general, setGeneral] = useState<GeneralSettings>({ platformName: 'NEB Notes Nepal', supportEmail: 'nebnotes1@gmail.com', maintenanceMode: false });
  const [sortOrder, setSortOrder] = useState<'newest-first' | 'oldest-first'>('newest-first');
  const [storageReady, setStorageReady] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [integrations, setIntegrations] = useState<NonNullable<SettingsResponse['integrations']>>({});

  const loadSettings = useCallback(async () => {
    setLoading(true); setError('');
    try {
      const token = await user.getIdToken();
      const response = await fetch('/api/admin/settings', { headers: { Authorization: 'Bearer ' + token }, cache: 'no-store' });
      const data = await response.json().catch(() => null) as SettingsResponse | null;
      if (!response.ok) throw new Error(data?.error || 'Platform settings could not be loaded.');
      if (data?.integrations?.platformSettingsAvailable !== true) throw new Error('Settings storage is unavailable. Confirm migration 0017 and the ANALYTICS_DB binding. No settings were changed.');
      const g = data.settings?.general?.value; const w = data.settings?.workflow?.value;
      if (!g || !w) throw new Error('The saved settings groups are incomplete. No settings were changed.');
      setGeneral({ platformName: String(g.platformName || 'NEB Notes Nepal'), supportEmail: String(g.supportEmail || 'nebnotes1@gmail.com'), maintenanceMode: g.maintenanceMode === true });
      setSortOrder(w.defaultSortOrder === 'oldest-first' ? 'oldest-first' : 'newest-first');
      setIntegrations(data.integrations || {}); setStorageReady(true);
    } catch (cause) { setStorageReady(false); setError(cause instanceof Error ? cause.message : 'Platform settings could not be loaded.'); }
    finally { setLoading(false); }
  }, [user]);
  useEffect(() => { void loadSettings(); }, [loadSettings]);

  const persist = async (key: 'general' | 'workflow', value: Record<string, unknown>, proofToken?: string) => {
    if (!proofToken) { setError('Password verification did not return a confirmation proof. No settings were changed.'); return; }
    setSaving(true); setError(''); setNotice('');
    try {
      const token = await user.getIdToken(true);
      const response = await fetch('/api/admin/settings', { method: 'POST', headers: { Authorization: 'Bearer ' + token, 'Content-Type': 'application/json', 'x-admin-reauth-proof': proofToken }, body: JSON.stringify({ key, value }), cache: 'no-store' });
      const data = await response.json().catch(() => null) as { error?: string } | null;
      if (!response.ok) throw new Error(data?.error || 'The settings update failed.');
      setNotice(key === 'general' ? 'Platform identity and support routing were saved.' : 'Content list ordering was saved.');
      await loadSettings();
    } catch (cause) { setError(cause instanceof Error ? cause.message : 'The settings update failed.'); }
    finally { setSaving(false); }
  };

  const requestSave = (key: 'general' | 'workflow') => {
    if (loading || saving || !storageReady) return;
    const value: Record<string, unknown> = key === 'general' ? { platformName: general.platformName.trim(), supportEmail: general.supportEmail.trim().toLowerCase(), maintenanceMode: general.maintenanceMode } : { defaultSortOrder: sortOrder };
    if (key === 'general' && (String(value.platformName).length < 3 || String(value.platformName).length > 80)) { setError('Platform name must be between 3 and 80 characters.'); return; }
    if (key === 'general' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(value.supportEmail))) { setError('Enter a valid support recipient email address.'); return; }
    const payload = { key, value };
    const binding: ReauthOperationBinding = { action: 'platform_settings_update', resourceType: 'platform_settings', resourceId: key, payload };
    onRequireReauth(key === 'general' ? 'Update platform identity and support routing' : 'Update content workflow ordering', binding, (proofToken) => { void persist(key, value, proofToken); });
  };

  return <section className="overflow-hidden rounded-2xl border border-[#DCE9DF] bg-white shadow-sm" aria-labelledby="platform-settings-title">
    <header className="flex items-start gap-3 border-b border-[#E7EEE8] bg-[#F7FAF7] p-5 sm:p-6">
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#176B4B]"><Settings2 className="h-5 w-5" /></span>
      <div className="min-w-0 flex-1"><h2 id="platform-settings-title" className="text-lg font-bold text-[#173D32]">Connected platform settings</h2><p className="mt-1 text-xs leading-5 text-[#5B7064]">Changes are stored in D1 and applied by the support and content workflows. Every saved change requires current-password confirmation.</p></div>
      <button type="button" onClick={() => void loadSettings()} disabled={loading || saving} className="inline-flex items-center gap-2 rounded-lg border border-[#DCE9DF] px-3 py-2 text-xs font-semibold text-[#405B4C] disabled:opacity-50"><RefreshCw className={'h-3.5 w-3.5 ' + (loading ? 'animate-spin' : '')} />Refresh</button>
    </header>
    {error && <p role="alert" className="mx-5 mt-4 rounded-xl border border-rose-200 bg-rose-50 p-3 text-xs text-rose-800 sm:mx-6">{error}</p>}
    {notice && <p role="status" className="mx-5 mt-4 rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-xs text-emerald-900 sm:mx-6"><CheckCircle2 className="mr-1 inline h-3.5 w-3.5" />{notice}</p>}
    {loading ? <p className="p-6 text-sm text-[#6E6E73]">Loading connected settings…</p> : !storageReady ? <p className="p-6 text-sm text-[#6E6E73]">Settings are read-only until the existing D1 settings store is available.</p> : <div className="grid gap-5 p-5 sm:p-6 lg:grid-cols-2">
      <div className="space-y-3"><div><h3 className="text-sm font-bold text-[#1D1D1F]">Platform identity and support routing</h3><p className="mt-1 text-xs text-[#6E6E73]">The support email is used for new contact submissions. It does not change administrator login credentials.</p></div>
        <label className="block text-xs font-semibold text-[#424245]">Platform name<input value={general.platformName} maxLength={80} onChange={(event) => setGeneral((value) => ({ ...value, platformName: event.target.value }))} className="mt-1.5 w-full rounded-xl border border-[#D2D2D7] px-3 py-2.5 text-sm font-normal" /></label>
        <label className="block text-xs font-semibold text-[#424245]">Support recipient email<input type="email" value={general.supportEmail} maxLength={254} onChange={(event) => setGeneral((value) => ({ ...value, supportEmail: event.target.value }))} className="mt-1.5 w-full rounded-xl border border-[#D2D2D7] px-3 py-2.5 text-sm font-normal" /></label>
        <button type="button" onClick={() => requestSave('general')} disabled={saving || !storageReady} className="rounded-xl bg-[#176B4B] px-4 py-2.5 text-xs font-bold text-white disabled:opacity-50">{saving ? 'Saving…' : 'Save platform settings'}</button>
      </div>
      <div className="space-y-3"><div><h3 className="text-sm font-bold text-[#1D1D1F]">Content workflow</h3><p className="mt-1 text-xs text-[#6E6E73]">Controls the order used by the managed school-content list. It does not change lesson content or publication status.</p></div>
        <label className="block text-xs font-semibold text-[#424245]">Default content list order<select value={sortOrder} onChange={(event) => setSortOrder(event.target.value as 'newest-first' | 'oldest-first')} className="mt-1.5 w-full rounded-xl border border-[#D2D2D7] bg-white px-3 py-2.5 text-sm font-normal"><option value="newest-first">Newest updated first</option><option value="oldest-first">Oldest updated first</option></select></label>
        <button type="button" onClick={() => requestSave('workflow')} disabled={saving || !storageReady} className="rounded-xl border border-[#176B4B] px-4 py-2.5 text-xs font-bold text-[#176B4B] disabled:opacity-50">Save workflow settings</button>
        <div className="rounded-xl border border-[#E5E5EA] bg-[#FAFAFA] p-3 text-xs text-[#66736A]"><ShieldCheck className="mr-1 inline h-3.5 w-3.5" />Authentication and access-control policies remain enforced by server code and are not editable preferences.</div>
      </div>
      <div className="rounded-xl border border-[#E5E5EA] bg-[#FAFAFA] p-4 text-xs text-[#66736A] lg:col-span-2"><div className="font-semibold text-[#424245]">Connected services</div><div className="mt-2 grid gap-2 sm:grid-cols-3"><span>D1 analytics: {integrations?.d1AnalyticsBinding ? 'Connected' : 'Unavailable'}</span><span>Firebase project: {integrations?.firebaseProjectId || 'Not reported'}</span><span>Media: {integrations?.mediaStorageEngine || 'Not reported'}</span></div></div>
    </div>}
  </section>;
}
