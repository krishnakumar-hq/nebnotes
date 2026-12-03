'use client';

import React, { useEffect, useState, useCallback } from 'react';
import {
  Activity,
  AlertTriangle,
  BarChart3,
  Clock,
  Database,
  Download,
  Filter,
  Search,
  Trash2,
  Users,
} from 'lucide-react';
import { useAuth } from '../lib/authContext';
import type { StudentDashboardData } from '../lib/analytics/types';

interface AdminAnalyticsResponse {
  configured: boolean;
  overview: {
    totalRegisteredStudents: number;
    dailyActiveStudents: number;
    weeklyActiveStudents: number;
    monthlyActiveStudents: number;
    totalSessions: number;
    anonymousSessions: number;
    returningSessions: number;
    totalVisits: number;
    totalActiveHours: number;
    avgSessionSeconds: number;
    totalMcqAttempts: number;
    overallAccuracy: number;
  } | null;
  mcqStats: Array<{
    questionId: string;
    subjectId: string;
    topicId: string | null;
    uniqueStudents: number;
    totalAttempts: number;
    correctAttempts: number;
    incorrectAttempts: number;
    accuracyPercent: number;
    repeatedAttempts: number;
    avgTimeMs: number;
    difficultyFlag: string;
  }>;
  subjectStats: Array<{
    subjectId: string;
    educationLevel: string;
    gradeOrProgramme: string;
    semester: number | null;
    totalAttempts: number;
    correctAttempts: number;
    accuracyPercent: number;
    avgTimeMs: number;
  }>;
  dailyTrends: Array<{
    stat_date: string;
    total_visits: number;
    total_sessions: number;
    active_seconds_total: number;
    mcq_attempts_total: number;
    mcq_correct_total: number;
    lessons_completed_total: number;
  }>;
  popularPages: Array<{
    resource_key: string;
    education_level: string | null;
    grade_or_programme: string | null;
    semester: number | null;
    views: number;
  }>;
  quota: {
    usage_date: string;
    estimated_reads: number;
    estimated_writes: number;
    worker_requests: number;
    failed_events: number;
    degraded_mode: number;
  } | null;
}

export const AdminAnalyticsTab: React.FC = () => {
  const { user } = useAuth();
  const [data, setData] = useState<AdminAnalyticsResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [educationLevel, setEducationLevel] = useState('');
  const [gradeOrProgramme, setGradeOrProgramme] = useState('');
  const [semester, setSemester] = useState('');
  const [subjectId, setSubjectId] = useState('');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');

  const [studentKeyInput, setStudentKeyInput] = useState('');
  const [studentDetail, setStudentDetail] = useState<StudentDashboardData | null>(null);
  const [cleanupNotice, setCleanupNotice] = useState<string | null>(null);

  const fetchAnalytics = useCallback(async () => {
    if (!user) return;
    setLoading(true);
    setError(null);
    try {
      const token = await user.getIdToken();
      const params = new URLSearchParams();
      if (educationLevel) params.set('educationLevel', educationLevel);
      if (gradeOrProgramme) params.set('gradeOrProgramme', gradeOrProgramme);
      if (semester) params.set('semester', semester);
      if (subjectId.trim()) params.set('subjectId', subjectId.trim());
      if (dateFrom) params.set('dateFrom', dateFrom);
      if (dateTo) params.set('dateTo', dateTo);

      const res = await fetch(`/api/analytics/admin?${params.toString()}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) {
        const errBody = (await res.json().catch(() => null)) as { error?: string } | null;
        if (res.status === 503) {
          setData({
            configured: false,
            overview: null,
            mcqStats: [],
            subjectStats: [],
            dailyTrends: [],
            popularPages: [],
            quota: null,
          });
          return;
        }
        throw new Error(errBody?.error || `HTTP ${res.status}`);
      }
      const json = (await res.json()) as AdminAnalyticsResponse;
      setData(json);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Unable to load admin analytics.');
    } finally {
      setLoading(false);
    }
  }, [user, educationLevel, gradeOrProgramme, semester, subjectId, dateFrom, dateTo]);

  useEffect(() => {
    void fetchAnalytics();
  }, [fetchAnalytics]);

  const handleExportCsv = async (type: 'overall' | 'mcqs' | 'subjects' | 'activity') => {
    if (!user) return;
    const token = await user.getIdToken();
    const params = new URLSearchParams({ type });
    if (educationLevel) params.set('educationLevel', educationLevel);
    if (gradeOrProgramme) params.set('gradeOrProgramme', gradeOrProgramme);
    if (subjectId.trim()) params.set('subjectId', subjectId.trim());
    if (dateFrom) params.set('dateFrom', dateFrom);
    if (dateTo) params.set('dateTo', dateTo);

    const res = await fetch(`/api/analytics/admin/export?${params.toString()}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    if (!res.ok) return;
    const blob = await res.blob();
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `nebnotes-${type}-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleInspectStudent = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !studentKeyInput.trim()) return;
    setError(null);
    const token = await user.getIdToken();
    const res = await fetch(
      `/api/analytics/admin?studentKey=${encodeURIComponent(studentKeyInput.trim())}`,
      { headers: { Authorization: `Bearer ${token}` } }
    );
    const json = (await res.json()) as { studentDetail?: StudentDashboardData; error?: string };
    if (!res.ok) {
      setError(json.error || 'Could not inspect student.');
      return;
    }
    setStudentDetail(json.studentDetail ?? null);
  };

  const handleRetentionCleanup = async () => {
    if (!user) return;
    const token = await user.getIdToken();
    const res = await fetch('/api/analytics/admin', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ action: 'retention_cleanup', retentionDays: 90 }),
    });
    const json = (await res.json()) as { deletedEvents?: number };
    if (res.ok) {
      setCleanupNotice(`Retention cleanup completed: ${json.deletedEvents ?? 0} telemetry events (>90 days) pruned.`);
    }
  };

  if (loading && !data) {
    return <div className="p-6 text-xs text-nepal-slate">Loading platform analytics…</div>;
  }

  if (error) {
    return (
      <div className="rounded-2xl bg-rose-50 border border-rose-200 p-4 text-xs text-rose-800">
        {error}
      </div>
    );
  }

  if (!data) return null;

  const ov = data.overview;

  return (
    <div className="space-y-6">
      {!data.configured && (
        <div className="rounded-2xl bg-amber-50 border border-amber-200 p-4 text-xs text-amber-900 flex items-start gap-2.5">
          <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
          <div>
            <p className="font-bold">Cloudflare D1 binding (ANALYTICS_DB) not detected in this runtime.</p>
            <p className="mt-0.5">
              Bind the <code>nebnotes-analytics</code> D1 database in Cloudflare Pages settings and apply <code>migrations/0001_learning_analytics.sql</code>.
            </p>
          </div>
        </div>
      )}

      {/* Filters & CSV Exports */}
      <div className="bg-white rounded-3xl p-5 border border-cream-200 shadow-card space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className="text-sm font-bold text-nepal-navy flex items-center gap-2">
            <Filter className="w-4 h-4 text-nepal-teal" />
            <span>Platform Analytics Filters</span>
          </h3>
          <div className="flex flex-wrap gap-2">
            {(['overall', 'mcqs', 'subjects', 'activity'] as const).map((type) => (
              <button
                key={type}
                type="button"
                onClick={() => handleExportCsv(type)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-cream-300 bg-cream-50 text-xs font-semibold text-nepal-navy hover:bg-cream-100"
              >
                <Download className="w-3.5 h-3.5" />
                <span>CSV: {type}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 text-xs">
          <select
            value={educationLevel}
            onChange={(e) => setEducationLevel(e.target.value)}
            className="px-3 py-2 rounded-xl border border-cream-300 bg-white"
            aria-label="Education Level"
          >
            <option value="">All Levels</option>
            <option value="school">School (Grades 6–12)</option>
            <option value="bachelors">Bachelor&apos;s</option>
          </select>

          <select
            value={gradeOrProgramme}
            onChange={(e) => setGradeOrProgramme(e.target.value)}
            className="px-3 py-2 rounded-xl border border-cream-300 bg-white"
            aria-label="Grade or Programme"
          >
            <option value="">All Grades / Programmes</option>
            {['6', '7', '8', '9', '10', '11', '12'].map((g) => (
              <option key={g} value={g}>
                Grade {g}
              </option>
            ))}
            <option value="csit">B.Sc. CSIT</option>
          </select>

          <select
            value={semester}
            onChange={(e) => setSemester(e.target.value)}
            className="px-3 py-2 rounded-xl border border-cream-300 bg-white"
            aria-label="Semester"
          >
            <option value="">All Semesters</option>
            {[1, 2, 3, 4, 5, 6, 7, 8].map((s) => (
              <option key={s} value={String(s)}>
                Semester {s}
              </option>
            ))}
          </select>

          <input
            type="text"
            placeholder="Subject ID (e.g. g11-sci-chem)"
            value={subjectId}
            onChange={(e) => setSubjectId(e.target.value)}
            className="px-3 py-2 rounded-xl border border-cream-300"
          />

          <input
            type="date"
            value={dateFrom}
            onChange={(e) => setDateFrom(e.target.value)}
            className="px-3 py-2 rounded-xl border border-cream-300"
            aria-label="Date From"
          />

          <input
            type="date"
            value={dateTo}
            onChange={(e) => setDateTo(e.target.value)}
            className="px-3 py-2 rounded-xl border border-cream-300"
            aria-label="Date To"
          />
        </div>
      </div>

      {/* Overview KPIs */}
      {ov && (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white rounded-3xl p-5 border border-cream-200 shadow-card">
            <div className="flex items-center gap-2 text-xs font-semibold text-nepal-slate">
              <Users className="w-4 h-4 text-nepal-teal" />
              <span>Active Students</span>
            </div>
            <p className="text-2xl font-extrabold text-nepal-navy mt-2">
              {ov.dailyActiveStudents} <span className="text-xs font-normal text-nepal-slate">DAU</span>
            </p>
            <p className="text-[11px] text-nepal-slate mt-1">
              WAU: {ov.weeklyActiveStudents} · MAU: {ov.monthlyActiveStudents} · Reg: {ov.totalRegisteredStudents}
            </p>
          </div>

          <div className="bg-white rounded-3xl p-5 border border-cream-200 shadow-card">
            <div className="flex items-center gap-2 text-xs font-semibold text-nepal-slate">
              <Activity className="w-4 h-4 text-sky-600" />
              <span>Sessions & Visits</span>
            </div>
            <p className="text-2xl font-extrabold text-nepal-navy mt-2">{ov.totalVisits}</p>
            <p className="text-[11px] text-nepal-slate mt-1">
              Sessions: {ov.totalSessions} (Anon: {ov.anonymousSessions}, Returning: {ov.returningSessions})
            </p>
          </div>

          <div className="bg-white rounded-3xl p-5 border border-cream-200 shadow-card">
            <div className="flex items-center gap-2 text-xs font-semibold text-nepal-slate">
              <Clock className="w-4 h-4 text-violet-600" />
              <span>Active Study Hours</span>
            </div>
            <p className="text-2xl font-extrabold text-nepal-navy mt-2">{ov.totalActiveHours}h</p>
            <p className="text-[11px] text-nepal-slate mt-1">
              Avg session: {ov.avgSessionSeconds}s
            </p>
          </div>

          <div className="bg-white rounded-3xl p-5 border border-cream-200 shadow-card">
            <div className="flex items-center gap-2 text-xs font-semibold text-nepal-slate">
              <BarChart3 className="w-4 h-4 text-emerald-600" />
              <span>Platform MCQ Accuracy</span>
            </div>
            <p className="text-2xl font-extrabold text-nepal-navy mt-2">{ov.overallAccuracy}%</p>
            <p className="text-[11px] text-nepal-slate mt-1">
              Total attempts: {ov.totalMcqAttempts}
            </p>
          </div>
        </div>
      )}

      {/* Cloudflare D1 Free-Tier Cost & Quota Monitor */}
      <div className="bg-white rounded-3xl p-5 border border-cream-200 shadow-card flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3 text-xs">
          <Database className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
          <div>
            <p className="font-bold text-nepal-navy">
              Cloudflare D1 Free-Tier Usage Monitor ($0/month Budget Guard)
            </p>
            <p className="text-nepal-slate mt-0.5">
              {data.quota
                ? `Date ${data.quota.usage_date}: ~${data.quota.estimated_reads.toLocaleString()} / 5,000,000 reads · ~${data.quota.estimated_writes.toLocaleString()} / 100,000 writes · Requests: ${data.quota.worker_requests} · Degraded mode: ${data.quota.degraded_mode ? 'ACTIVE' : 'Normal'}`
                : 'No usage recorded today yet. Free limits: 5M reads/day, 100k writes/day.'}
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={handleRetentionCleanup}
          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-cream-300 text-xs font-semibold text-nepal-navy hover:bg-cream-100 shrink-0"
        >
          <Trash2 className="w-3.5 h-3.5" />
          <span>Prune &gt;90d Telemetry</span>
        </button>
      </div>

      {cleanupNotice && (
        <div className="rounded-2xl bg-emerald-50 border border-emerald-200 px-4 py-2.5 text-xs font-semibold text-emerald-900">
          {cleanupNotice}
        </div>
      )}

      {/* MCQ Analytics Table */}
      <div className="bg-white rounded-3xl p-6 border border-cream-200 shadow-card space-y-3">
        <h3 className="text-sm font-bold text-nepal-navy">
          Individual MCQ Performance & Difficulty Analysis
        </h3>
        {data.mcqStats.length === 0 ? (
          <p className="text-xs text-nepal-slate">No MCQ attempts match the current filters.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-cream-200 text-nepal-slate">
                  <th className="py-2 pr-3 font-semibold">Question ID</th>
                  <th className="py-2 px-2 font-semibold">Subject</th>
                  <th className="py-2 px-2 font-semibold">Students</th>
                  <th className="py-2 px-2 font-semibold">Attempts</th>
                  <th className="py-2 px-2 font-semibold">Accuracy</th>
                  <th className="py-2 px-2 font-semibold">Avg Time</th>
                  <th className="py-2 pl-2 font-semibold">Flag</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-cream-100">
                {data.mcqStats.map((m) => (
                  <tr key={m.questionId}>
                    <td className="py-2 pr-3 font-mono text-[11px]">{m.questionId}</td>
                    <td className="py-2 px-2">{m.subjectId}</td>
                    <td className="py-2 px-2">{m.uniqueStudents}</td>
                    <td className="py-2 px-2">
                      {m.totalAttempts} ({m.repeatedAttempts} repeat)
                    </td>
                    <td className="py-2 px-2 font-bold">{m.accuracyPercent}%</td>
                    <td className="py-2 px-2">{(m.avgTimeMs / 1000).toFixed(1)}s</td>
                    <td className="py-2 pl-2">
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                          m.difficultyFlag === 'hard'
                            ? 'bg-rose-100 text-rose-800'
                            : m.difficultyFlag === 'insufficient_data'
                            ? 'bg-cream-200 text-nepal-slate'
                            : 'bg-emerald-100 text-emerald-800'
                        }`}
                      >
                        {m.difficultyFlag}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Admin Student Detail Inspector (Pseudonymous Key) */}
      <div className="bg-white rounded-3xl p-6 border border-cream-200 shadow-card space-y-4">
        <h3 className="text-sm font-bold text-nepal-navy flex items-center gap-2">
          <Search className="w-4 h-4 text-nepal-teal" />
          <span>Inspect Individual Student Progress (Audit-Logged)</span>
        </h3>
        <form onSubmit={handleInspectStudent} className="flex flex-wrap gap-2">
          <input
            type="text"
            placeholder="Enter pseudonymous student_key (stu_...)"
            value={studentKeyInput}
            onChange={(e) => setStudentKeyInput(e.target.value)}
            className="flex-1 min-w-[240px] px-3 py-2 rounded-xl border border-cream-300 text-xs"
          />
          <button
            type="submit"
            className="px-4 py-2 rounded-xl bg-nepal-navy text-white text-xs font-bold hover:bg-slate-800"
          >
            Inspect Student
          </button>
        </form>

        {studentDetail && (
          <div className="p-4 rounded-2xl bg-cream-50 border border-cream-200 text-xs space-y-2">
            <p className="font-bold text-nepal-navy">
              Student {studentDetail.studentKey} · Streak: {studentDetail.overview.currentStreak}d · Accuracy:{' '}
              {studentDetail.overview.overallAccuracy}% · Total Study:{' '}
              {Math.round(studentDetail.overview.totalStudySeconds / 60)}m
            </p>
            <p className="text-nepal-slate">
              MCQs: {studentDetail.overview.totalMcqCorrect}/{studentDetail.overview.totalMcqAttempted} · Lessons Completed:{' '}
              {studentDetail.overview.lessonsCompleted}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
