'use client';

import { useCallback, useEffect, useState, type FormEvent } from 'react';
import Link from 'next/link';
import type { User } from 'firebase/auth';
import { useAuth } from '../lib/authContext';
import { contestStatusOnDate, nepalToday, type PublicContest } from '../lib/publicContests';
import { Breadcrumb } from './Breadcrumb';

type Participation = {
  contestId: string;
  registrationStatus: string;
  submissionType: string | null;
  submissionContent: string;
  submissionVersion: number;
};

export function ContestBoard({ previewContest }: { previewContest?: PublicContest }) {
  const { user } = useAuth();
  const [contests, setContests] = useState<PublicContest[]>([]);
  const [participations, setParticipations] = useState<Record<string, Participation>>({});
  const [submissionDrafts, setSubmissionDrafts] = useState<Record<string, string>>({});
  const [submissionTypes, setSubmissionTypes] = useState<Record<string, 'text' | 'url'>>({});
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [busyId, setBusyId] = useState<string | null>(null);
  const [submissionMigrationPending, setSubmissionMigrationPending] = useState(false);

  const loadParticipations = useCallback(async (activeUser: User) => {
    const token = await activeUser.getIdToken();
    const response = await fetch('/api/student/contests', { headers: { Authorization: 'Bearer ' + token }, cache: 'no-store' });
    const data = await response.json() as { participations?: Participation[]; submissionMigrationPending?: boolean; error?: string };
    if (!response.ok) throw new Error(data.error || 'Your contest registrations could not be loaded.');
    setSubmissionMigrationPending(Boolean(data.submissionMigrationPending));
    const next: Record<string, Participation> = {};
    for (const item of data.participations || []) {
      next[item.contestId] = item;
      setSubmissionDrafts((current) => current[item.contestId] ? current : { ...current, [item.contestId]: item.submissionContent || '' });
      setSubmissionTypes((current) => ({ ...current, [item.contestId]: item.submissionType === 'url' ? 'url' : 'text' }));
    }
    setParticipations(next);
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    async function load() {
      try {
        const response = await fetch('/api/public-contests', { cache: 'no-store', signal: controller.signal });
        if (!response.ok) throw new Error('Contests are temporarily unavailable.');
        const data = await response.json() as { contests: PublicContest[] };
        setContests(data.contests || []);
        if (!previewContest && user?.emailVerified) await loadParticipations(user);
        else { setParticipations({}); setSubmissionMigrationPending(false); }
      } catch (cause) {
        if (!controller.signal.aborted) setError(cause instanceof Error ? cause.message : 'Contests are temporarily unavailable.');
      }
    }
    void load();
    return () => controller.abort();
  }, [user, previewContest?.id, loadParticipations]);

  const participate = async (contestId: string, action: 'register' | 'submit', content?: string) => {
    if (!user) return;
    setBusyId(contestId); setError(''); setNotice('');
    try {
      const token = await user.getIdToken();
      const response = await fetch('/api/student/contests', {
        method: 'POST',
        headers: { Authorization: 'Bearer ' + token, 'Content-Type': 'application/json' },
        cache: 'no-store',
        body: JSON.stringify({
          action, contestId,
          ...(action === 'submit' ? { submissionType: submissionTypes[contestId] || 'text', content: content || '' } : {}),
        }),
      });
      const data = await response.json() as { error?: string; alreadyRegistered?: boolean; version?: number };
      if (!response.ok) throw new Error(data.error || 'Your contest action could not be completed.');
      setNotice(action === 'register'
        ? (data.alreadyRegistered ? 'You are already registered for this contest.' : 'Your contest registration is confirmed.')
        : 'Your submission was saved (version ' + String(data.version || 1) + ').');
      if (user.emailVerified) await loadParticipations(user);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Your contest action could not be completed.');
    } finally { setBusyId(null); }
  };

  const displayed = previewContest ? [previewContest, ...contests.filter((item) => item.id !== previewContest.id)] : contests;
  const today = nepalToday();
  const isPreview = Boolean(previewContest);

  return <main className="min-h-screen bg-[#F5F5F7] px-4 py-8 text-[#1D1D1F] sm:px-8">
    <div className="mx-auto max-w-5xl space-y-6">
      <Breadcrumb items={[{ label: 'School contests' }]} />
      <header><h1 className="text-3xl font-bold">School contests</h1>
        <p className="mt-2 text-sm text-[#6E6E73]">Explore competitions, check eligibility, register and submit your work.</p></header>
      {error && <p role="alert" className="text-sm text-rose-700">{error}</p>}
      {notice && <p role="status" className="rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-900">{notice}</p>}
      {!displayed.length && !error && <p className="text-sm text-[#6E6E73]">No published contests are available.</p>}
      <div className="grid gap-4 md:grid-cols-2">{displayed.map((contest) => {
        const participation = participations[contest.id];
        const registrationEnd = contest.registrationEnd || contest.startDate;
        const canRegister = ['upcoming', 'active'].includes(contest.status) &&
          (!contest.registrationStart || today >= contest.registrationStart) &&
          (!registrationEnd || today <= registrationEnd);
        const effectiveStatus = contestStatusOnDate(contest.status, contest.startDate, contest.endDate, today);
        const canSubmit = effectiveStatus === 'active' && today >= contest.startDate && today <= contest.endDate;
        return <article key={contest.id} className="space-y-3 rounded-2xl border border-[#E5E5EA] bg-white p-5">
          <p className="text-xs font-semibold uppercase text-emerald-800">{contestStatusOnDate(contest.status, contest.startDate, contest.endDate, today)} · {contest.category.replace(/_/g, ' ')}</p>
          <h2 className="text-xl font-bold">{contest.title}</h2>
          <p className="whitespace-pre-wrap text-sm">{contest.description}</p>
          <p className="text-sm">Contest dates · {contest.startDate} – {contest.endDate}</p>
          {(contest.registrationStart || contest.registrationEnd) && <p className="text-sm">Registration · {contest.registrationStart || 'Now'} – {contest.registrationEnd || contest.startDate}</p>}
          <details className="text-sm"><summary className="cursor-pointer font-semibold">Eligibility and rules</summary>
            <p className="mt-2">Grades · {contest.eligibleGrades.join(', ') || 'All'}</p>
            <p>Streams · {contest.eligibleStreams.join(', ') || 'All'}</p>
            {contest.subjectId && <p>Subject · {contest.subjectId}</p>}
            <p className="mt-2 whitespace-pre-wrap">{contest.rules || 'No additional rules supplied.'}</p>
          </details>
          {!isPreview && <>
            {!user && <p className="text-xs text-[#6E6E73]">Sign in with a verified student account to register and submit work. <Link href="/auth/login?returnUrl=%2Fcontests" className="font-semibold text-[#2E7D32] underline">Sign in</Link></p>}
            {user && !user.emailVerified && <p className="text-xs text-amber-800">Verify your account email before registering.</p>}
            {user?.emailVerified && !participation && canRegister && <button type="button" disabled={busyId === contest.id} onClick={() => void participate(contest.id, 'register')} className="rounded-xl bg-[#2E7D32] px-4 py-2.5 text-xs font-semibold text-white disabled:opacity-50">{busyId === contest.id ? 'Registering…' : 'Register for contest'}</button>}
            {user?.emailVerified && participation && <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-xs text-emerald-900">
              <p className="font-semibold">Registration · {participation.registrationStatus.replace(/_/g, ' ')}</p>
              {participation.submissionVersion > 0 && <p className="mt-1">Submission saved · version {participation.submissionVersion}</p>}
            </div>}
            {user?.emailVerified && participation && canSubmit && submissionMigrationPending && <p className="text-xs text-amber-800">Your registration is saved. Contest submission storage is being enabled; the submission form will appear after the database migration is applied.</p>}
            {user?.emailVerified && participation && canSubmit && !submissionMigrationPending && participation.registrationStatus !== 'disqualified' && <form onSubmit={(event: FormEvent<HTMLFormElement>) => { event.preventDefault(); void participate(contest.id, 'submit', submissionDrafts[contest.id]); }} className="space-y-2 rounded-xl border border-[#E5E5EA] p-3">
              <h3 className="text-xs font-bold">Submit your work</h3>
              <label className="block text-xs">Submission type
                <select value={submissionTypes[contest.id] || 'text'} onChange={(event) => setSubmissionTypes((current) => ({ ...current, [contest.id]: event.target.value as 'text' | 'url' }))} className="mt-1 w-full rounded-lg border border-[#D2D2D7] bg-white p-2">
                  <option value="text">Written response / project summary</option><option value="url">HTTPS project link</option>
                </select>
              </label>
              <label className="block text-xs">Your submission
                <textarea required minLength={10} maxLength={10000} rows={4} value={submissionDrafts[contest.id] || ''} onChange={(event) => setSubmissionDrafts((current) => ({ ...current, [contest.id]: event.target.value }))} placeholder={submissionTypes[contest.id] === 'url' ? 'https://…' : 'Describe or submit your work…'} className="mt-1 w-full rounded-lg border border-[#D2D2D7] p-2 text-xs" />
              </label>
              <p className="text-[10px] text-[#6E6E73]">You may revise your submission until the contest closes. Previous versions are retained for review.</p>
              <button disabled={busyId === contest.id || (submissionDrafts[contest.id] || '').trim().length < 10} className="rounded-xl bg-[#2E7D32] px-3.5 py-2 text-xs font-semibold text-white disabled:opacity-50">{busyId === contest.id ? 'Saving…' : 'Submit work'}</button>
            </form>}
            {participation && !canSubmit && participation.submissionVersion === 0 && <p className="text-xs text-[#6E6E73]">Submission opens during the published contest dates.</p>}
          </>}
        </article>;
      })}</div>
    </div>
  </main>;
}
