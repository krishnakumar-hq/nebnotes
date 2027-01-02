'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { type User } from 'firebase/auth';
import dynamic from 'next/dynamic';
import { StudentPreviewFrame } from './StudentPreviewFrame';
import { CalendarDays, Loader2, Plus, RefreshCw, Save, ShieldCheck, ArchiveRestore, History } from 'lucide-react';
import { obtainOperationReauthProof, userHasPasswordCredential, userHasGoogleCredential } from '../../lib/adminReauthClient';
import { createAdminMutationBinding, type AdminMutationBinding } from '../../lib/adminMutationBinding';

const CalendarContent = dynamic(() => import('../../app/calendar/CalendarClient').then((module) => module.CalendarContent), { ssr: false });

type EventCategory = 'Board Examinations' | 'Public Holidays' | 'Academic Deadlines' | 'Results' | 'School Events';
type EventStatus = 'draft' | 'published' | 'archived';
type Verification = 'official' | 'cross_checked' | 'provisional' | 'unverified';
type CalendarEvent = {
  id: string; title: string; nepaliTitle: string; description: string; category: EventCategory;
  dateIso: string; endDateIso: string | null; dateBS: string; applicableGrade: string; scope: string;
  officialSource: string; sourceUrl: string | null; verificationStatus: Verification; status: EventStatus;
  lastVerifiedDate: string; version: number; createdAt: string; updatedAt: string; createdBy: string; updatedBy: string;
};
type HistoryRow = { version: number; action: string; snapshot_json: string; actor_email: string | null; created_at: string };
type PendingAction = (proofToken?: string) => Promise<void>;

const CATEGORIES: EventCategory[] = ['Board Examinations', 'Public Holidays', 'Academic Deadlines', 'Results', 'School Events'];
const GRADES = ['All', 'Grade 10 / SEE', 'Grade 11', 'Grade 12', 'Grades 6–10'];
const SCOPES = ['Nationwide', 'Kathmandu Valley', 'Community Specific', 'Regional', 'Women Only', 'Government Offices Only'];
const VERIFICATION: Verification[] = ['official', 'cross_checked', 'provisional', 'unverified'];
const field = 'mt-1 min-h-10 w-full rounded-xl border border-[#D2D2D7] bg-white px-3 py-2 text-sm text-[#1D1D1F] outline-none focus:border-[#2E7D32] focus:ring-2 focus:ring-[#2E7D32]/10';
const label = 'block text-xs font-semibold text-[#424245]';

export function AdminCalendarManager({ user, canCreate, canEdit, canPublish }: {
  user: User; canCreate: boolean; canEdit: boolean; canPublish: boolean;
}) {
  const [preview, setPreview] = useState(false);
  const [previewWidth, setPreviewWidth] = useState<'desktop' | 'narrow'>('desktop');
  const [events, setEvents] = useState<CalendarEvent[]>([]);
  const [selectedId, setSelectedId] = useState('');
  const [version, setVersion] = useState(0);
  const [title, setTitle] = useState('');
  const [nepaliTitle, setNepaliTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState<EventCategory>('Academic Deadlines');
  const [dateIso, setDateIso] = useState(new Date().toISOString().slice(0, 10));
  const [endDateIso, setEndDateIso] = useState('');
  const [dateBS, setDateBS] = useState('');
  const [applicableGrade, setApplicableGrade] = useState('All');
  const [scope, setScope] = useState('Nationwide');
  const [officialSource, setOfficialSource] = useState('NEB Notes Nepal');
  const [sourceUrl, setSourceUrl] = useState('');
  const [lastVerifiedDate, setLastVerifiedDate] = useState('');
  const [verificationStatus, setVerificationStatus] = useState<Verification>('unverified');
  const [status, setStatus] = useState<EventStatus>('draft');
  const [history, setHistory] = useState<HistoryRow[]>([]);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | EventStatus>('all');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [reauthOpen, setReauthOpen] = useState(false);
  const [password, setPassword] = useState('');
  const [reauthError, setReauthError] = useState('');
  const [reauthBusy, setReauthBusy] = useState(false);
  const pendingAction = useRef<PendingAction | null>(null);
  const pendingBinding = useRef<AdminMutationBinding | null>(null);

  const isPasswordAccount = userHasPasswordCredential(user);
  const isGoogleAccount = userHasGoogleCredential(user);

  const loadEvents = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const token = await user.getIdToken();
      const response = await fetch('/api/admin/calendar-events', { headers: { Authorization: 'Bearer ' + token }, cache: 'no-store' });
      const data = await response.json().catch(() => null) as { events?: CalendarEvent[]; error?: string } | null;
      if (!response.ok) throw new Error(data?.error || 'Calendar events could not be loaded.');
      setEvents(Array.isArray(data?.events) ? data.events : []);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Calendar events could not be loaded.');
    } finally { setLoading(false); }
  }, [user]);

  useEffect(() => { void loadEvents(); }, [loadEvents]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return events.filter((event) =>
      (statusFilter === 'all' || event.status === statusFilter) &&
      (!q || [event.title, event.nepaliTitle, event.category, event.dateIso, event.dateBS].some((value) => value.toLowerCase().includes(q)))
    );
  }, [events, search, statusFilter]);

  const reset = () => {
    setSelectedId(''); setVersion(0); setTitle(''); setNepaliTitle(''); setDescription('');
    setCategory('Academic Deadlines'); setDateIso(new Date().toISOString().slice(0, 10));
    setEndDateIso(''); setDateBS(''); setApplicableGrade('All'); setScope('Nationwide');
    setOfficialSource('NEB Notes Nepal'); setSourceUrl(''); setLastVerifiedDate(''); setVerificationStatus('unverified');
    setStatus('draft'); setHistory([]); setError(''); setNotice('');
  };

  const fillForm = (event: Partial<CalendarEvent>, preserveCurrentVersion: boolean) => {
    setSelectedId(event.id || selectedId);
    if (!preserveCurrentVersion) setVersion(event.version || 0);
    setTitle(event.title || ''); setNepaliTitle(event.nepaliTitle || ''); setDescription(event.description || '');
    setCategory(event.category || 'Academic Deadlines'); setDateIso(event.dateIso || new Date().toISOString().slice(0, 10));
    setEndDateIso(event.endDateIso || ''); setDateBS(event.dateBS || '');
    setApplicableGrade(event.applicableGrade || 'All'); setScope(event.scope || 'Nationwide');
    setOfficialSource(event.officialSource || 'NEB Notes Nepal'); setSourceUrl(event.sourceUrl || ''); setLastVerifiedDate(event.lastVerifiedDate || '');
    setVerificationStatus(event.verificationStatus || 'unverified');
    setStatus(preserveCurrentVersion ? 'draft' : event.status || 'draft');
  };

  const selectEvent = async (event: CalendarEvent) => {
    fillForm(event, false);
    setError(''); setNotice(''); setHistory([]);
    try {
      const token = await user.getIdToken();
      const response = await fetch('/api/admin/calendar-events?historyFor=' + encodeURIComponent(event.id), {
        headers: { Authorization: 'Bearer ' + token }, cache: 'no-store',
      });
      if (response.ok) {
        const data = await response.json() as { history?: HistoryRow[] };
        setHistory(data.history || []);
      }
    } catch { setError('The selected event was loaded, but its revision history could not be read.'); }
  };

  const requestSave = async () => {
    if (saving) return;
    if (!title.trim() || !dateIso) { setError('An event title and date are required.'); return; }
    const payload = {
      id: selectedId || undefined, version: selectedId ? version : undefined,
      title, nepaliTitle, description, category, dateIso, endDateIso: endDateIso || null,
      dateBS, applicableGrade, scope, officialSource, sourceUrl, lastVerifiedDate, verificationStatus, status,
    };
    const bindingRequest = new Request(new URL('/api/admin/calendar-events', window.location.origin), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    const binding = await createAdminMutationBinding(bindingRequest);
    const perform = async (proofToken?: string) => {
      const token = await user.getIdToken();
      const response = await fetch('/api/admin/calendar-events', {
        method: 'POST',
        headers: {
          Authorization: 'Bearer ' + token,
          'Content-Type': 'application/json',
          ...(proofToken ? { 'X-Admin-Reauth-Proof': proofToken } : {}),
        },
        body: JSON.stringify(payload),
      });
      const data = await response.json().catch(() => null) as { event?: CalendarEvent; error?: string; code?: string } | null;
      if (response.status === 403 && data?.code === 'REAUTH_REQUIRED') {
        pendingAction.current = perform;
        pendingBinding.current = binding;
        setReauthOpen(true); setReauthError('');
        throw Object.assign(new Error(data.error || 'Recent reauthentication is required.'), { code: 'REAUTH_REQUIRED' });
      }
      if (!response.ok || !data?.event) throw new Error(data?.error || 'The calendar event could not be saved.');
      setSelectedId(data.event.id); setVersion(data.event.version); setStatus(data.event.status);
      setNotice((data.event.status === 'published' ? 'Published ' : data.event.status === 'archived' ? 'Archived ' : 'Saved draft ') + data.event.title);
      setError(''); await loadEvents();
      const historyResponse = await fetch('/api/admin/calendar-events?historyFor=' + encodeURIComponent(data.event.id), {
        headers: { Authorization: 'Bearer ' + await user.getIdToken() }, cache: 'no-store',
      });
      if (historyResponse.ok) setHistory(((await historyResponse.json()) as { history?: HistoryRow[] }).history || []);
    };
    setSaving(true); setError(''); setNotice('');
    try { await perform(); }
    catch (cause) {
      if ((cause as { code?: string })?.code !== 'REAUTH_REQUIRED') setError(cause instanceof Error ? cause.message : 'The calendar event could not be saved.');
    } finally { setSaving(false); }
  };

  const reauthenticate = async () => {
    setReauthBusy(true); setReauthError('');
    try {
      const binding = pendingBinding.current;
      if (!binding) throw new Error('The pending calendar change is no longer available. Please retry.');
      const proofToken = await obtainOperationReauthProof(user, password, binding);
      const action = pendingAction.current; pendingAction.current = null;
      pendingBinding.current = null;
      setReauthOpen(false); setPassword('');
      if (action) await action(proofToken);
    } catch (cause) {
      const code = (cause as { code?: string })?.code || '';
      setReauthError(code === 'auth/wrong-password' || code === 'auth/invalid-credential'
        ? 'The password was not accepted.' : cause instanceof Error ? cause.message : 'Reauthentication failed.');
    } finally { setPassword(''); setReauthBusy(false); }
  };

  const restoreRevision = (entry: HistoryRow) => {
    try {
      const snapshot = JSON.parse(entry.snapshot_json) as Partial<CalendarEvent>;
      fillForm(snapshot, true);
      setStatus('draft');
      setNotice('Revision v' + entry.version + ' loaded into the editor. Save draft to create a new revision.');
      setError('');
    } catch { setError('That saved revision could not be read.'); }
  };

  const canSave = selectedId ? canEdit || canPublish : canCreate || canPublish;

  return (
    <div className="w-full space-y-5">
      <header className="rounded-2xl border border-[#E5E5EA] bg-white p-5 shadow-sm sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div><p className="text-xs font-semibold uppercase tracking-[.15em] text-[#2E7D32]">Academic calendar administration</p>
            <h2 className="mt-1 text-xl font-bold text-[#1D1D1F] sm:text-2xl">Calendar events</h2>
            <p className="mt-2 text-sm leading-6 text-[#53645A]">Manage examinations, public holidays, results and institutional events. Published items appear on the public Nepali–English calendar.</p>
          </div>
          <button type="button" onClick={reset} disabled={!canCreate} className="inline-flex min-h-10 items-center gap-2 rounded-xl bg-[#2E7D32] px-4 py-2 text-sm font-semibold text-white disabled:opacity-40"><Plus className="h-4 w-4" /> New event</button>
        </div>
      </header>

      {(error || notice) ? <div role={error ? 'alert' : 'status'} className={error ? 'rounded-xl border border-rose-200 bg-rose-50 p-3 text-sm text-rose-900' : 'rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-900'}>{error || notice}</div> : null}

      <div className="grid grid-cols-1 gap-5 2xl:grid-cols-[minmax(300px,.85fr)_minmax(0,1.5fr)]">
        <section className="min-w-0 rounded-2xl border border-[#E5E5EA] bg-white p-4 shadow-sm">
          <div className="flex items-center gap-2"><CalendarDays className="h-5 w-5 text-[#2E7D32]" /><h3 className="text-sm font-bold text-[#1D1D1F]">Event library</h3><span className="ml-auto text-xs text-[#6E6E73]">{filtered.length}</span></div>
          <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-[1fr_auto]">
            <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search event title or date" className={field} aria-label="Search calendar events" />
            <select value={statusFilter} onChange={(event) => setStatusFilter(event.target.value as 'all' | EventStatus)} className={field} aria-label="Filter calendar status">
              <option value="all">All statuses</option><option value="draft">Draft</option><option value="published">Published</option><option value="archived">Archived</option>
            </select>
          </div>
          <div className="mt-3 max-h-[720px] space-y-2 overflow-y-auto">
            {loading ? <p className="p-4 text-sm text-[#6E6E73]">Loading events…</p> : filtered.length === 0 ? <p className="p-4 text-sm text-[#6E6E73]">No matching events.</p> : filtered.map((event) => (
              <button key={event.id} type="button" onClick={() => void selectEvent(event)} className={selectedId === event.id ? 'w-full rounded-xl border border-[#2E7D32] bg-[#F1F8F1] p-3 text-left' : 'w-full rounded-xl border border-[#E5E5EA] p-3 text-left hover:bg-[#FAFCFA]'}>
                <span className="flex items-start justify-between gap-2"><strong className="text-sm text-[#1D1D1F]">{event.title}</strong><span className="shrink-0 rounded-full bg-slate-100 px-2 py-1 text-[10px] font-semibold text-slate-700">{event.status}</span></span>
                <span className="mt-1 block text-xs text-[#6E6E73]">{event.dateIso}{event.endDateIso ? ' – ' + event.endDateIso : ''} · {event.category}</span>
              </button>
            ))}
          </div>
        </section>

        <div className="min-w-0 space-y-5">
          <form onSubmit={(event) => { event.preventDefault(); void requestSave(); }} className="space-y-4 rounded-2xl border border-[#E5E5EA] bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between gap-3"><h3 className="text-base font-bold text-[#1D1D1F]">{selectedId ? 'Edit calendar event' : 'Create calendar event'}</h3>{selectedId ? <span className="text-xs text-[#6E6E73]">Version {version}</span> : null}</div>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <label className={label}>Event title<input value={title} onChange={(event) => setTitle(event.target.value)} required maxLength={160} className={field} /></label>
              <label className={label}>Nepali title<input value={nepaliTitle} onChange={(event) => setNepaliTitle(event.target.value)} maxLength={160} className={field} /></label>
              <label className={label}>Category<select value={category} onChange={(event) => setCategory(event.target.value as EventCategory)} className={field}>{CATEGORIES.map((item) => <option key={item}>{item}</option>)}</select></label>
              <label className={label}>Audience<select value={applicableGrade} onChange={(event) => setApplicableGrade(event.target.value)} className={field}>{GRADES.map((item) => <option key={item}>{item}</option>)}</select></label>
              <label className={label}>Start date (AD)<input type="date" value={dateIso} onChange={(event) => setDateIso(event.target.value)} required className={field} /></label>
              <label className={label}>End date (optional)<input type="date" value={endDateIso} min={dateIso} onChange={(event) => setEndDateIso(event.target.value)} className={field} /></label>
              <label className={label}>Bikram Sambat date<input value={dateBS} onChange={(event) => setDateBS(event.target.value)} placeholder="वि.सं. २०८३ ..." maxLength={80} className={field} /></label>
              <label className={label}>Scope<select value={scope} onChange={(event) => setScope(event.target.value)} className={field}>{SCOPES.map((item) => <option key={item}>{item}</option>)}</select></label>
              <label className={label}>Verification<select value={verificationStatus} onChange={(event) => setVerificationStatus(event.target.value as Verification)} className={field}>{VERIFICATION.map((item) => <option key={item} value={item}>{item.replace('_', ' ')}</option>)}</select></label>
              <label className={label}>Official source<input value={officialSource} onChange={(event) => setOfficialSource(event.target.value)} required maxLength={200} className={field} /></label>
              <label className={label}>Last verified date<input type="date" value={lastVerifiedDate} onChange={(event) => setLastVerifiedDate(event.target.value)} className={field} /></label>
              <label className={label + ' sm:col-span-2'}>Source URL<input value={sourceUrl} onChange={(event) => setSourceUrl(event.target.value)} placeholder="https://..." maxLength={1000} className={field} /></label>
              <label className={label + ' sm:col-span-2'}>Description<textarea value={description} onChange={(event) => setDescription(event.target.value)} rows={4} maxLength={2500} className={field} /></label>
            </div>
            <button type="button" onClick={() => setPreview((value) => !value)} disabled={!dateIso}
              className="rounded-xl border px-4 py-2 text-xs font-semibold">{preview ? 'Close student preview' : 'Preview student calendar'}</button>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-[1fr_1.4fr]">
              <label className={label}>Publication status<select value={status} onChange={(event) => setStatus(event.target.value as EventStatus)} disabled={!canPublish} className={field}><option value="draft">Draft</option><option value="published">Published</option><option value="archived">Archived</option></select></label>
              <div className="flex flex-wrap items-end justify-end gap-2">
                {selectedId ? <button type="button" onClick={() => { setStatus('draft'); setNotice('Event set to draft. Save to restore it from archive or publication.'); }} disabled={!canPublish} className="min-h-10 rounded-xl border border-[#D2D2D7] px-3 text-xs font-semibold text-[#424245]"><ArchiveRestore className="mr-1 inline h-4 w-4" /> Restore as draft</button> : null}
                <button type="button" onClick={() => void loadEvents()} disabled={loading} className="min-h-10 rounded-xl border border-[#D2D2D7] px-3 text-xs font-semibold text-[#424245]"><RefreshCw className="mr-1 inline h-4 w-4" /> Refresh</button>
                <button type="submit" disabled={saving || !canSave} className="inline-flex min-h-10 items-center gap-2 rounded-xl bg-[#2E7D32] px-4 text-xs font-bold text-white disabled:opacity-40">{saving ? <Loader2 className="h-4 w-4 animate-spin" /> : status === 'published' ? <ShieldCheck className="h-4 w-4" /> : <Save className="h-4 w-4" />}{saving ? 'Saving…' : 'Save event'}</button>
              </div>
            </div>
          </form>

          {preview && dateIso ? <section className="space-y-3 rounded-2xl border bg-white p-4" aria-label="Calendar student preview">
            <div className="flex gap-2">{(['desktop', 'narrow'] as const).map((width) =>
              <button key={width} type="button" aria-pressed={previewWidth === width} onClick={() => setPreviewWidth(width)}
                className="rounded-lg border px-3 py-1 text-xs aria-pressed:bg-emerald-100">{width === 'desktop' ? 'Desktop' : 'Narrow screen'}</button>)}</div>
            <StudentPreviewFrame width={previewWidth}><CalendarContent previewEvent={{
              id: selectedId || 'admin-preview-calendar', title: title || 'Untitled event', nepaliTitle, description,
              category, dateIso, endDateIso: endDateIso || null, dateBS, applicableGrade, scope, officialSource,
              sourceUrl: sourceUrl || null, lastVerifiedDate, verificationStatus,
            }} /></StudentPreviewFrame>
          </section> : null}

          {selectedId ? <section className="rounded-2xl border border-[#E5E5EA] bg-white p-5 shadow-sm">
            <div className="flex items-center gap-2"><History className="h-4 w-4 text-[#2E7D32]" /><h3 className="text-sm font-bold text-[#1D1D1F]">Revision history</h3><span className="ml-auto text-xs text-[#6E6E73]">{history.length} versions</span></div>
            {history.length ? <ol className="mt-3 space-y-2">{history.map((entry) => <li key={entry.version} className="flex flex-wrap items-center gap-3 rounded-xl bg-[#F8FAF8] p-3 text-xs"><span className="min-w-0 flex-1"><strong>v{entry.version} · {entry.action}</strong><span className="ml-2 text-[#6E6E73]">{entry.actor_email || 'Administrator'} · {new Date(entry.created_at).toLocaleString()}</span></span><button type="button" onClick={() => restoreRevision(entry)} disabled={!canPublish} className="rounded-lg border border-[#D2D2D7] bg-white px-3 py-2 font-semibold disabled:opacity-40">Load revision</button></li>)}</ol> : <p className="mt-3 text-xs text-[#6E6E73]">No saved revisions.</p>}
          </section> : null}
        </div>
      </div>

      {reauthOpen ? <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 p-4" role="dialog" aria-modal="true" aria-labelledby="calendar-reauth-title">
        <div className="w-full max-w-md rounded-2xl bg-white p-5 shadow-2xl"><h3 id="calendar-reauth-title" className="text-lg font-bold text-[#1D1D1F]">Confirm administrator identity</h3><p className="mt-2 text-sm text-[#6E6E73]">Reauthenticate with your linked password or Google account before saving, publishing, archiving or changing calendar information.</p>
          {reauthError ? <p role="alert" className="mt-3 text-sm text-rose-800">{reauthError}</p> : null}
          {isPasswordAccount ? (
            <form onSubmit={(event) => { event.preventDefault(); void reauthenticate(); }} className="mt-4 space-y-3">
              <input type="password" value={password} onChange={(event) => setPassword(event.target.value)} autoComplete="current-password" placeholder="Current account password" className={field} />
              <button type="submit" disabled={reauthBusy || !password} className="w-full rounded-xl bg-[#2E7D32] px-4 py-3 text-sm font-semibold text-white disabled:opacity-40">{reauthBusy ? 'Verifying…' : 'Verify password'}</button>
            </form>
          ) : isGoogleAccount ? (
            <button type="button" onClick={() => { void reauthenticate(); }} disabled={reauthBusy} className="mt-4 w-full rounded-xl border border-[#D2D2D7] bg-white px-4 py-3 text-sm font-semibold text-[#1D1D1F] disabled:opacity-40">{reauthBusy ? 'Verifying…' : 'Continue with Google'}</button>
          ) : (
            <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs text-amber-950">Link an Email/Password or Google sign-in method in <Link href="/admin/profile#password-security" className="font-semibold underline">Admin Profile</Link> before committing changes.</div>
          )}
          <button type="button" onClick={() => { setReauthOpen(false); pendingAction.current = null; pendingBinding.current = null; setPassword(''); }} disabled={reauthBusy} className="mt-2 w-full rounded-xl px-4 py-2 text-sm text-[#6E6E73]">Cancel</button>
        </div>
      </div> : null}
    </div>
  );
}
