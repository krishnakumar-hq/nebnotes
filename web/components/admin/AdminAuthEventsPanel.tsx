'use client';

import { useCallback, useEffect, useState } from 'react';
import type { User } from 'firebase/auth';

type EventRow = { id: string; event_type: string; entered_email_hash: string; auth_uid: string | null; identity_trusted: number; ip_hash: string; created_at: string };
export function AdminAuthEventsPanel({ user }: { user: User }) {
  const [events, setEvents] = useState<EventRow[]>([]);
  const [filter, setFilter] = useState('');
  const [offset, setOffset] = useState(0);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const load = useCallback(async () => {
    setLoading(true); setError('');
    try {
      const token = await user.getIdToken();
      const query = new URLSearchParams({ limit: '50', offset: String(offset) });
      if (filter) query.set('event', filter);
      const response = await fetch(`/api/admin/auth-events?${query}`, { headers: { Authorization: `Bearer ${token}` }, cache: 'no-store' });
      const data = await response.json() as { events?: EventRow[]; error?: string };
      if (!response.ok) throw new Error(data.error || 'Audit history unavailable.');
      setEvents(data.events || []);
    } catch (cause) { setError(cause instanceof Error ? cause.message : 'Audit history unavailable.'); }
    finally { setLoading(false); }
  }, [user, offset, filter]);
  useEffect(() => { void load(); }, [load]);
  return <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-5" aria-labelledby="admin-auth-events-title">
    <div className="flex flex-wrap items-center justify-between gap-3"><div><h2 id="admin-auth-events-title" className="text-base font-bold text-slate-900">Administrator sign-in history</h2><p className="mt-1 text-xs text-slate-600">Up to 90 days; supplied email identifiers and IP addresses are hashed. Unauthenticated submissions and client-reported failures are explicitly untrusted.</p></div><div className="flex gap-2"><label className="sr-only" htmlFor="admin-auth-event-filter">Filter sign-in history</label><select id="admin-auth-event-filter" value={filter} onChange={(e) => { setFilter(e.target.value); setOffset(0); }} className="min-h-11 rounded-lg border border-slate-300 px-3 text-sm"><option value="">All events</option><option value="submission">Submission</option><option value="reported_failure">Reported failure</option><option value="authenticated">Authenticated owner</option><option value="owner_denied">Unauthorized account</option></select><button type="button" onClick={() => void load()} disabled={loading} className="min-h-11 rounded-lg border border-slate-300 px-3 text-sm font-semibold disabled:opacity-60">{loading ? 'Loading…' : 'Refresh'}</button></div></div>
    <p className="mt-3 rounded-lg border border-blue-200 bg-blue-50 p-3 text-xs leading-5 text-blue-900">
      This page only records sign-in events; you do not authenticate again from Sign-in History. For a protected action such as publishing, assigning staff roles, changing custom permissions or managing a student account, start that action and a verification window will ask for your current password. If your account uses Google only, open Admin Profile → Password & Account Security and use Link Password Credential or Send Password Email.
    </p>
    {error && <p role="alert" className="mt-4 rounded-lg bg-amber-50 p-3 text-sm text-amber-900">{error}</p>}
    <div className="mt-4 overflow-x-auto"><table className="w-full min-w-[720px] border-collapse text-left text-sm"><thead><tr className="border-b text-xs text-slate-600"><th className="p-2">Time (Nepal)</th><th className="p-2">Event</th><th className="p-2">Email hash</th><th className="p-2">Identity</th><th className="p-2">IP hash</th></tr></thead><tbody>{events.map((event) => <tr className="border-b border-slate-100" key={event.id}><td className="p-2">{new Date(event.created_at).toLocaleString('en-NP', { timeZone: 'Asia/Kathmandu' })}</td><td className="p-2">{event.event_type.replaceAll('_', ' ')}</td><td className="p-2 font-mono text-xs">{event.entered_email_hash.slice(0, 16)}…</td><td className="p-2">{event.identity_trusted ? `Verified · ${event.auth_uid || ''}` : 'Untrusted report'}</td><td className="p-2 font-mono text-xs">{event.ip_hash.slice(0, 16)}…</td></tr>)}</tbody></table>{!loading && !error && events.length === 0 && <p className="p-6 text-center text-sm text-slate-600">No sign-in events in this page.</p>}</div>
    <div className="mt-4 flex justify-end gap-2"><button type="button" disabled={offset === 0 || loading} onClick={() => setOffset(Math.max(0, offset - 50))} className="min-h-11 rounded-lg border px-3 text-sm disabled:opacity-40">Previous</button><button type="button" disabled={events.length < 50 || loading} onClick={() => setOffset(offset + 50)} className="min-h-11 rounded-lg border px-3 text-sm disabled:opacity-40">Next</button></div>
  </section>;
}

