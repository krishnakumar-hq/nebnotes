'use client';

import { useCallback, useEffect, useState } from 'react';
import { Flame, CalendarDays, BookOpenCheck } from 'lucide-react';
import { useAuth } from '../lib/authContext';
import type { StudentDashboardData } from '../lib/analytics/types';

export function StudentStudyStats() {
  const { user } = useAuth();
  const [data, setData] = useState<StudentDashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const load = useCallback(async () => {
    if (!user) {
      setLoading(false);
      setData(null);
      return;
    }
    setLoading(true);
    setError(false);
    try {
      const token = await user.getIdToken();
      const response = await fetch('/api/analytics/student', {
        headers: { Authorization: `Bearer ${token}` },
        cache: 'no-store',
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const result = await response.json() as StudentDashboardData;
      if (!result.configured || !result.overview) throw new Error('Study activity is not available.');
      setData(result);
    } catch {
      setData(null);
      setError(true);
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => { void load(); }, [load]);

  if (loading) return (
    <section className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4" aria-label="Study activity" aria-busy="true">
      {[0,1,2].map((item) => <div key={item} className="h-24 animate-pulse rounded-2xl border border-cream-200 bg-white" />)}
    </section>
  );

  if (error || !data) return (
    <section className="rounded-2xl border border-cream-200 bg-white p-4" aria-label="Study activity">
      <div className="flex items-center justify-between gap-2">
        <div><h2 className="text-sm font-bold text-nepal-navy">Study Activity</h2><p className="mt-1 text-xs text-nepal-slate">Verified activity statistics are temporarily unavailable.</p></div>
        <button type="button" onClick={() => void load()} className="rounded-lg border border-cream-200 px-3 py-1.5 text-xs font-semibold">Retry</button>
      </div>
    </section>
  );

  const overview = data.overview;
  const hasActivity = overview.totalActiveDays > 0 || overview.lessonsCompleted > 0 ||
    overview.totalMcqAttempted > 0 || (overview.totalQuizAttempts || 0) > 0;
  const stats = [
    { label: 'Current Streak', value: overview.currentStreak, suffix: 'days', icon: Flame },
    { label: 'Longest Streak', value: overview.longestStreak, suffix: 'days', icon: CalendarDays },
    { label: 'Meaningful Study Days', value: overview.totalActiveDays, suffix: 'days', icon: BookOpenCheck },
    { label: 'Lessons Completed', value: overview.lessonsCompleted, suffix: 'lessons', icon: BookOpenCheck },
  ];

  return (
    <section className="space-y-3" aria-label="Study activity">
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div><h2 className="text-sm font-bold text-nepal-navy">Study Activity</h2><p className="mt-1 text-xs text-nepal-slate">Calculated from persisted learning events, not page refreshes.</p></div>
        <button type="button" onClick={() => void load()} className="rounded-lg border border-cream-200 bg-white px-3 py-1.5 text-xs font-semibold text-nepal-navy">Refresh statistics</button>
      </div>
      {!hasActivity ? (
        <p className="rounded-2xl border border-cream-200 bg-white p-4 text-xs text-nepal-slate">No qualifying study activity has been recorded yet. Completing lessons or eligible assessments will build this summary.</p>
      ) : (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {stats.map(({ label, value, suffix, icon: Icon }) => (
            <div key={label} className="rounded-2xl border border-cream-200 bg-white p-4 shadow-soft">
              <div className="flex items-center gap-2 text-xs font-semibold text-nepal-slate"><Icon className="h-4 w-4" />{label}</div>
              <p className="mt-2 text-2xl font-extrabold tabular-nums text-nepal-navy">{value} <span className="text-xs font-semibold text-nepal-slate">{suffix}</span></p>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
