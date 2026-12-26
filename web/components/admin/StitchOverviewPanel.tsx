'use client';

import React, { useEffect, useMemo, useState } from 'react';
import type { User } from 'firebase/auth';
import {
  Users,
  BookOpen,
  FileCheck,
  ShieldCheck,
  Activity,
  Plus,
  Upload,
  FileBarChart,
  ArrowRight,
  AlertTriangle,
  CheckCircle2,
  Clock,
  RefreshCw,
} from 'lucide-react';
import { dataStore } from '../../lib/dataStore';
import { bachelorStore } from '../../lib/bachelorStore';
import type { AdminSectionId } from './AdminShell';

interface OverviewStats {
  totalStudents: number;
  bachelorsStudents: number;
  schoolStudents: number;
  activeStreakStudents: number;
  sessions7d: number;
  activeMinutes7d: number;
  pendingReviews: number;
  publishedSubmissions: number;
  publishedSchoolResources: number;
  draftSchoolResources: number;
  needsReviewSchoolResources: number;
  publishedNotices: number;
  publishedCsitResources: number;
  draftCsitResources: number;
  upcomingCalendarEvents: number;
  activeAdminsCount?: number;
  recentAuditCount: number;
  deniedEventsCount: number;
  recentContentChanges?: Array<{ id: string; title: string; contentType: string; status: string; updatedAt: string }>;
  recentAdminActivity?: Array<{ action: string; actorEmail: string | null; target: string | null; result: string; createdAt: string }>;
}

export function StitchOverviewPanel({
  user,
  onNavigate,
}: {
  user: User;
  onNavigate: (tab: AdminSectionId) => void;
}) {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [stats, setStats] = useState<OverviewStats | null>(null);
  const [refreshedAt, setRefreshedAt] = useState<string | null>(null);

  const loadOverview = async () => {
    setLoading(true);
    setError(null);
    try {
      const token = await user.getIdToken();
      const res = await fetch('/api/admin/overview', {
        headers: { Authorization: `Bearer ${token}` },
        cache: 'no-store',
      });
      const data = (await res.json().catch(() => null)) as {
        configured?: boolean;
        dataRefreshedAt?: string;
        stats?: OverviewStats | null;
        error?: string;
      } | null;
      if (!res.ok) {
        setError(data?.error || 'Unable to load overview metrics.');
      } else {
        setStats(data?.stats ?? null);
        setRefreshedAt(data?.dataRefreshedAt ?? null);
      }
    } catch {
      setError('Network error loading overview metrics.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadOverview();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user]);

  const coverageBars = useMemo(() => {
    const coverage = dataStore.getContentCoverage();
    const sumGrades = (grades: number[]) => {
      const rows = coverage.filter((c) => grades.includes(Number(c.grade)));
      const total = rows.reduce((acc, r) => acc + r.totalChapters, 0);
      const covered = rows.reduce((acc, r) => acc + r.chaptersWithNotes, 0);
      const pct = total > 0 ? Math.round((covered / total) * 100) : 0;
      return { covered, total, pct };
    };
    const g12 = sumGrades([12]);
    const g11 = sumGrades([11]);
    const g10 = sumGrades([10]);
    const g6to9 = sumGrades([6, 7, 8, 9]);

    const allCourses = [1, 2, 3, 4, 5, 6, 7, 8].flatMap((sem) =>
      bachelorStore.getCoursesForSemester(sem)
    );
    const totalCsitUnits = allCourses.reduce((acc, c) => acc + c.units.length, 0);
    const publishedCsit = stats?.publishedCsitResources ?? 0;
    const csitPct = totalCsitUnits > 0 ? Math.min(100, Math.round((publishedCsit / totalCsitUnits) * 100)) : 0;

    return [
      { label: 'Class 12 (NEB Final)', pct: g12.pct, detail: `${g12.covered} / ${g12.total} chapters`, tab: 'schoolContent' as AdminSectionId },
      { label: 'Class 11 (NEB Core)', pct: g11.pct, detail: `${g11.covered} / ${g11.total} chapters`, tab: 'schoolContent' as AdminSectionId },
      { label: 'Class 10 (SEE Board)', pct: g10.pct, detail: `${g10.covered} / ${g10.total} chapters`, tab: 'schoolContent' as AdminSectionId },
      { label: 'Grades 6–9 (Basic & BLE)', pct: g6to9.pct, detail: `${g6to9.covered} / ${g6to9.total} chapters`, tab: 'coverage' as AdminSectionId },
      { label: 'TU B.Sc. CSIT (Semesters 1–8)', pct: csitPct, detail: `${publishedCsit} published / ${totalCsitUnits} units`, tab: 'bachelors' as AdminSectionId },
    ];
  }, [stats?.publishedCsitResources]);

  const staticPublishedCount = dataStore.getAllNotes().filter((n) => n.status === 'published').length;
  const totalPublished =
    staticPublishedCount +
    (stats?.publishedSchoolResources ?? 0) +
    (stats?.publishedCsitResources ?? 0);
  const totalDrafts = (stats?.draftSchoolResources ?? 0) + (stats?.draftCsitResources ?? 0);

  return (
    <div className="space-y-6">
      {/* Live Status Banner */}
      <div className="bg-white border border-[#E5E5EA] rounded-2xl px-5 py-3.5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 text-xs text-[#6E6E73]">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#E8F5E9] text-[#2E7D32] font-semibold">
            <CheckCircle2 className="w-3.5 h-3.5" />
            Live D1 & Curriculum Data
          </span>
          <span>
            {refreshedAt
              ? `Updated ${new Date(refreshedAt).toLocaleString()}`
              : 'Loading live governance metrics...'}
          </span>
        </div>
        <button
          type="button"
          onClick={() => void loadOverview()}
          disabled={loading}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-[#E5E5EA] text-xs font-semibold text-[#1D1D1F] hover:bg-[#F5F5F7] disabled:opacity-50"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
          Refresh
        </button>
      </div>

      {error && (
        <div className="p-4 rounded-2xl bg-red-50 border border-red-200 text-xs text-red-700">
          {error}
        </div>
      )}

      {/* 5 KPI Cards (Stitch Screen 1 Layout) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-5 gap-4">
        <button
          type="button"
          onClick={() => onNavigate('students')}
          className="text-left bg-white border border-[#E5E5EA] rounded-2xl p-5 hover:border-[#2E7D32]/50 transition-colors"
        >
          <div className="flex items-center justify-between text-xs font-semibold text-[#6E6E73]">
            <span>Registered Students</span>
            <Users className="w-4 h-4 text-[#2E7D32]" />
          </div>
          <div className="mt-2 text-2xl font-bold text-[#1D1D1F] tabular-nums">
            {stats ? stats.totalStudents.toLocaleString() : '—'}
          </div>
          <div className="mt-1 text-xs text-[#6E6E73]">
            {stats ? `${stats.sessions7d} sessions in last 7d` : 'Pseudonymized D1 records'}
          </div>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('schoolContent')}
          className="text-left bg-white border border-[#E5E5EA] rounded-2xl p-5 hover:border-[#2E7D32]/50 transition-colors"
        >
          <div className="flex items-center justify-between text-xs font-semibold text-[#6E6E73]">
            <span>Published Resources</span>
            <BookOpen className="w-4 h-4 text-[#0071E3]" />
          </div>
          <div className="mt-2 text-2xl font-bold text-[#1D1D1F] tabular-nums">
            {totalPublished.toLocaleString()}
          </div>
          <div className="mt-1 text-xs text-[#6E6E73]">
            {totalDrafts} drafts • {stats?.publishedNotices ?? 0} notices
          </div>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('reviews')}
          className="text-left bg-white border border-[#E5E5EA] rounded-2xl p-5 hover:border-[#2E7D32]/50 transition-colors"
        >
          <div className="flex items-center justify-between text-xs font-semibold text-[#6E6E73]">
            <span>Pending Reviews</span>
            <FileCheck className="w-4 h-4 text-amber-600" />
          </div>
          <div className="mt-2 text-2xl font-bold text-[#1D1D1F] tabular-nums">
            {stats ? stats.pendingReviews : '—'}
          </div>
          <div className="mt-1 text-xs text-[#6E6E73]">
            {stats ? (stats.pendingReviews > 0 ? `${stats.pendingReviews} awaiting review` : 'All caught up') : 'Editorial review queue'}
          </div>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('roles')}
          className="text-left bg-white border border-[#E5E5EA] rounded-2xl p-5 hover:border-[#2E7D32]/50 transition-colors"
        >
          <div className="flex items-center justify-between text-xs font-semibold text-[#6E6E73]">
            <span>Active Administrators</span>
            <ShieldCheck className="w-4 h-4 text-[#2E7D32]" />
          </div>
          <div className="mt-2 text-2xl font-bold text-[#1D1D1F] tabular-nums">
            {stats?.activeAdminsCount ?? 1}
          </div>
          <div className="mt-1 text-xs text-[#6E6E73]">
            {stats ? `${stats.upcomingCalendarEvents} upcoming events` : 'Owner-enforced RBAC'}
          </div>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('health')}
          className="text-left bg-white border border-[#E5E5EA] rounded-2xl p-5 hover:border-[#2E7D32]/50 transition-colors"
        >
          <div className="flex items-center justify-between text-xs font-semibold text-[#6E6E73]">
            <span>Security & System</span>
            <Activity className="w-4 h-4 text-[#2E7D32]" />
          </div>
          <div className="mt-2 text-2xl font-bold text-[#2E7D32]">
            {stats && stats.deniedEventsCount > 0 ? 'Attention' : 'Operational'}
          </div>
          <div className="mt-1 text-xs text-[#6E6E73]">
            {stats ? `${stats.deniedEventsCount} denied events (24h)` : 'Inspect system health'}
          </div>
        </button>
      </div>

      {/* Quick Actions */}
      <div className="bg-white border border-[#E5E5EA] rounded-2xl p-5">
        <h2 className="text-sm font-bold text-[#1D1D1F] mb-3">Quick Actions</h2>
        <div className="flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={() => onNavigate('schoolContent')}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#2E7D32] hover:bg-[#256628] text-white text-xs font-semibold"
          >
            <Plus className="w-3.5 h-3.5" />
            Create New Content
          </button>
          <button
            type="button"
            onClick={() => onNavigate('reviews')}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#F5F5F7] hover:bg-[#E5E5EA] text-[#1D1D1F] text-xs font-semibold"
          >
            <FileCheck className="w-3.5 h-3.5 text-amber-600" />
            Review Pending Content ({stats?.pendingReviews ?? 0})
          </button>
          <button
            type="button"
            onClick={() => onNavigate('import')}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#F5F5F7] hover:bg-[#E5E5EA] text-[#1D1D1F] text-xs font-semibold"
          >
            <Upload className="w-3.5 h-3.5 text-[#0071E3]" />
            Import Content / MCQs
          </button>
          <button
            type="button"
            onClick={() => onNavigate('students')}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#F5F5F7] hover:bg-[#E5E5EA] text-[#1D1D1F] text-xs font-semibold"
          >
            <Users className="w-3.5 h-3.5 text-[#2E7D32]" />
            Manage Students
          </button>
          <button
            type="button"
            onClick={() => onNavigate('roles')}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#F5F5F7] hover:bg-[#E5E5EA] text-[#1D1D1F] text-xs font-semibold"
          >
            <ShieldCheck className="w-3.5 h-3.5 text-[#2E7D32]" />
            Manage Administrators
          </button>
          <button
            type="button"
            onClick={() => onNavigate('reports')}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#F5F5F7] hover:bg-[#E5E5EA] text-[#1D1D1F] text-xs font-semibold"
          >
            <FileBarChart className="w-3.5 h-3.5 text-[#6E6E73]" />
            Generate Report
          </button>
        </div>
      </div>

      {/* Main Split Grid: Curriculum Coverage (7-col) + Pending Approvals & Alerts (5-col) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 bg-white border border-[#E5E5EA] rounded-2xl p-6 space-y-5">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base font-bold text-[#1D1D1F]">
                Curriculum Content Coverage (Published vs Target)
              </h2>
              <p className="text-xs text-[#6E6E73]">
                Computed from NEB Notes curriculum registry & CSIT unit mappings
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('coverage')}
              className="text-xs font-semibold text-[#2E7D32] hover:underline inline-flex items-center gap-1"
            >
              Full Matrix <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="space-y-4">
            {coverageBars.map((bar) => (
              <button
                key={bar.label}
                type="button"
                onClick={() => onNavigate(bar.tab)}
                className="w-full text-left group"
              >
                <div className="flex items-center justify-between text-xs mb-1.5">
                  <span className="font-semibold text-[#1D1D1F] group-hover:text-[#2E7D32]">
                    {bar.label}
                  </span>
                  <span className="text-[#6E6E73] tabular-nums">
                    {bar.detail} ({bar.pct}%)
                  </span>
                </div>
                <div
                  className="w-full h-2.5 rounded-full bg-[#F5F5F7] overflow-hidden"
                  role="progressbar"
                  aria-label={`${bar.label} content coverage`}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={Math.max(0, Math.min(100, bar.pct))}
                >
                  <div
                    className="h-full rounded-full bg-[#2E7D32] transition-all"
                    style={{ width: `${Math.max(0, Math.min(100, bar.pct))}%` }}
                  />
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 bg-white border border-[#E5E5EA] rounded-2xl p-6 flex flex-col justify-between space-y-4">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-[#1D1D1F]">Pending Approvals & Alerts</h2>
              <button
                type="button"
                onClick={() => onNavigate('reviews')}
                className="text-xs font-semibold text-[#2E7D32] hover:underline inline-flex items-center gap-1"
              >
                Open Queue <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="space-y-2.5">
              <div className={`p-3.5 rounded-xl border flex items-start gap-3 ${stats && stats.pendingReviews > 0 ? 'bg-amber-50 border-amber-200' : 'bg-[#F0F7F2] border-[#C8E6C9]'}`}>
                {stats && stats.pendingReviews > 0
                  ? <Clock className="w-4 h-4 text-amber-700 mt-0.5 shrink-0" />
                  : <CheckCircle2 className="w-4 h-4 text-[#2E7D32] mt-0.5 shrink-0" />}
                <div className="text-xs">
                  <div className={`font-semibold ${stats && stats.pendingReviews > 0 ? 'text-amber-900' : 'text-[#1D1D1F]'}`}>
                    {stats
                      ? stats.pendingReviews > 0
                        ? `${stats.pendingReviews} submissions awaiting review`
                        : 'No submissions awaiting review'
                      : 'Checking editorial queue…'}
                  </div>
                  <div className={`mt-0.5 ${stats && stats.pendingReviews > 0 ? 'text-amber-800/80' : 'text-[#6E6E73]'}`}>
                    {stats && stats.pendingReviews > 0
                      ? 'Review submitted content before public release.'
                      : 'There is nothing in the editorial queue requiring action.'}
                  </div>
                </div>
              </div>

              <div
                className={`p-3.5 rounded-xl border flex items-start gap-3 ${
                  stats && stats.deniedEventsCount > 0
                    ? 'bg-red-50 border-red-200'
                    : 'bg-[#F0F7F2] border-[#C8E6C9]'
                }`}
              >
                {stats && stats.deniedEventsCount > 0 ? (
                  <AlertTriangle className="w-4 h-4 text-red-600 mt-0.5 shrink-0" />
                ) : (
                  <CheckCircle2 className="w-4 h-4 text-[#2E7D32] mt-0.5 shrink-0" />
                )}
                <div className="text-xs">
                  <div className="font-semibold text-[#1D1D1F]">
                    {stats && stats.deniedEventsCount > 0
                      ? `${stats.deniedEventsCount} Denied Access Attempts (24h)`
                      : 'No Critical Security Alerts (24h)'}
                  </div>
                  <div className="text-[#6E6E73] mt-0.5">
                    {stats?.recentAuditCount ?? 0} total audit events recorded in the last 24 hours.
                  </div>
                </div>
              </div>

              {(stats?.recentContentChanges ?? []).slice(0, 3).map((item) => (
                <div
                  key={item.id}
                  className="p-3 rounded-xl border border-[#E5E5EA] flex items-center justify-between gap-2 text-xs"
                >
                  <div className="min-w-0">
                    <div className="font-semibold text-[#1D1D1F] truncate">{item.title}</div>
                    <div className="text-[#6E6E73]">
                      {item.contentType} • {new Date(item.updatedAt).toLocaleDateString()}
                    </div>
                  </div>
                  <span className="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-[#F5F5F7] text-[#1D1D1F] shrink-0">
                    {item.status}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('audit')}
            className="w-full py-2 px-4 rounded-xl border border-[#E5E5EA] text-xs font-semibold text-[#1D1D1F] hover:bg-[#F5F5F7]"
          >
            View Unified Activity Timeline
          </button>
        </div>
      </div>
    </div>
  );
}
