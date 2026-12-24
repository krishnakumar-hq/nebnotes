'use client';

import { useEffect, useState } from 'react';
import { contestStatusOnDate, nepalToday, type PublicContest } from '../lib/publicContests';
import { Breadcrumb } from './Breadcrumb';

export function ContestBoard({ previewContest }: { previewContest?: PublicContest }) {
  const [contests, setContests] = useState<PublicContest[]>([]);
  const [error, setError] = useState('');
  useEffect(() => {
    const controller = new AbortController();
    fetch('/api/public-contests', { cache: 'no-store', signal: controller.signal })
      .then(async (response) => {
        if (!response.ok) throw new Error('Contests are temporarily unavailable.');
        const data = await response.json() as { contests: PublicContest[] };
        setContests(data.contests || []);
      }).catch((cause: Error) => { if (!controller.signal.aborted) setError(cause.message); });
    return () => controller.abort();
  }, []);
  const displayed = previewContest ? [previewContest, ...contests.filter((item) => item.id !== previewContest.id)] : contests;
  return <main className="min-h-screen bg-[#F5F5F7] px-4 py-8 text-[#1D1D1F] sm:px-8">
    <div className="mx-auto max-w-5xl space-y-6">
      <Breadcrumb items={[{ label: 'School contests' }]} />
      <header><h1 className="text-3xl font-bold">School contests</h1>
        <p className="mt-2 text-sm text-[#6E6E73]">Explore school competitions, eligibility and schedules.</p></header>
      {error && <p role="alert" className="text-sm text-rose-700">{error}</p>}
      {!displayed.length && !error && <p className="text-sm text-[#6E6E73]">No published contests are available.</p>}
      <div className="grid gap-4 md:grid-cols-2">{displayed.map((contest) =>
        <article key={contest.id} className="space-y-3 rounded-2xl border border-[#E5E5EA] bg-white p-5">
          <p className="text-xs font-semibold uppercase text-emerald-800">{previewContest?.id === contest.id ? contestStatusOnDate(contest.status, contest.startDate, contest.endDate, nepalToday()) : contest.status} · {contest.category.replace(/_/g, ' ')}</p>
          <h2 className="text-xl font-bold">{contest.title}</h2>
          <p className="whitespace-pre-wrap text-sm">{contest.description}</p>
          <p className="text-sm">Contest dates · {contest.startDate} – {contest.endDate}</p>
          {(contest.registrationStart || contest.registrationEnd) && <p className="text-sm">Registration · {contest.registrationStart || 'Not specified'} – {contest.registrationEnd || 'Not specified'}</p>}
          <details className="text-sm"><summary className="cursor-pointer font-semibold">Eligibility and rules</summary>
            <p className="mt-2">Grades · {contest.eligibleGrades.join(', ') || 'All'}</p>
            <p>Streams · {contest.eligibleStreams.join(', ') || 'All'}</p>
            {contest.subjectId && <p>Subject · {contest.subjectId}</p>}
            <p className="mt-2 whitespace-pre-wrap">{contest.rules || 'No additional rules supplied.'}</p>
          </details>
        </article>)}</div>
    </div>
  </main>;
}
