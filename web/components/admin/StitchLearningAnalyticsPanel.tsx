'use client';

import React, { useCallback, useEffect, useMemo, useState } from 'react';
import type { User } from 'firebase/auth';
import { Download, RefreshCw, BarChart3, Users, Target, Clock } from 'lucide-react';
import { AdminAnalyticsTab } from '../AdminAnalyticsTab';

interface AnalyticsOverview {
  totalRegisteredStudents: number;
  dailyActiveStudents: number;
  weeklyActiveStudents: number;
  monthlyActiveStudents: number;
  totalSessions: number;
  totalVisits: number;
  totalActiveHours: number;
  avgSessionSeconds: number;
  totalMcqAttempts: number;
  overallAccuracy: number;
}

interface DailyTrendRow {
  stat_date: string;
  total_visits: number;
  total_sessions: number;
  active_seconds_total: number;
  mcq_attempts_total: number;
  mcq_correct_total: number;
  lessons_completed_total: number;
}

interface SubjectStatRow {
  subjectId: string;
  educationLevel: string;
  gradeOrProgramme: string;
  semester: number | null;
  totalAttempts: number;
  correctAttempts: number;
  accuracyPercent: number;
  avgTimeMs: number;
}

interface PopularPageRow {
  resource_key: string;
  education_level: string | null;
  grade_or_programme: string | null;
  semester: number | null;
  views: number;
}

export function StitchLearningAnalyticsPanel({ user }: { user: User }) {
  const [rangeDays, setRangeDays] = useState<'7' | '30' | '90'>('30');
  const [educationLevel, setEducationLevel] = useState<'all' | 'school' | 'bachelors'>('all');
  const [showDetailedDrilldown, setShowDetailedDrilldown] = useState(false);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [overview, setOverview] = useState<AnalyticsOverview | null>(null);
  const [dailyTrends, setDailyTrends] = useState<DailyTrendRow[]>([]);
  const [subjectStats, setSubjectStats] = useState<SubjectStatRow[]>([]);
  const [popularPages, setPopularPages] = useState<PopularPageRow[]>([]);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const loadAnalytics = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const token = await user.getIdToken();
      const params = new URLSearchParams({ days: rangeDays });
      if (educationLevel !== 'all') params.set('educationLevel', educationLevel);

      const res = await fetch(`/api/analytics/admin?${params.toString()}`, {
        headers: { Authorization: `Bearer ${token}` },
        cache: 'no-store',
      });
      const json = (await res.json().catch(() => null)) as {
        overview?: AnalyticsOverview | null;
        dailyTrends?: DailyTrendRow[];
        subjectStats?: SubjectStatRow[];
        popularPages?: PopularPageRow[];
        error?: string;
      } | null;

      if (!res.ok) {
        setError(json?.error || 'Unable to load learning analytics.');
      } else {
        setOverview(json?.overview ?? null);
        setDailyTrends((json?.dailyTrends ?? []).slice().reverse());
        setSubjectStats(json?.subjectStats ?? []);
        setPopularPages(json?.popularPages ?? []);
      }
    } catch {
      setError('Network error loading learning analytics.');
    } finally {
      setLoading(false);
    }
  }, [user, rangeDays, educationLevel]);

  useEffect(() => {
    void loadAnalytics();
  }, [loadAnalytics]);

  const handleExportCsv = async () => {
    try {
      const token = await user.getIdToken();
      const res = await fetch(`/api/analytics/admin/export?days=${rangeDays}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) return;
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `nebnotes-analytics-${rangeDays}d.csv`;
      a.click();
      URL.revokeObjectURL(url);
    } catch {
      // ignore
    }
  };

  const chartData = useMemo(() => {
    const slice = dailyTrends.slice(-14);
    const maxVal = Math.max(
      1,
      ...slice.map((d) => Math.max(d.total_sessions || 0, d.mcq_attempts_total || 0))
    );
    return { slice, maxVal };
  }, [dailyTrends]);

  const svgWidth = 680;
  const svgHeight = 220;
  const padX = 28;
  const padY = 20;
  const plotW = svgWidth - padX * 2;
  const plotH = svgHeight - padY * 2;

  const buildPolyline = (values: number[], maxVal: number) => {
    if (values.length === 0) return '';
    return values
      .map((val, idx) => {
        const x = values.length === 1 ? padX + plotW / 2 : padX + (idx / (values.length - 1)) * plotW;
        const y = padY + plotH - (val / maxVal) * plotH;
        return `${x.toFixed(1)},${y.toFixed(1)}`;
      })
      .join(' ');
  };

  return (
    <div className="space-y-6">
      {/* Filter Toolbar (Stitch Screen 2) */}
      <div className="bg-white border border-[#E5E5EA] rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3">
          <select
            aria-label="Date Range"
            value={rangeDays}
            onChange={(e) => setRangeDays(e.target.value as '7' | '30' | '90')}
            className="px-3 py-2 rounded-xl border border-[#D2D2D7] bg-white text-xs font-semibold text-[#1D1D1F]"
          >
            <option value="7">Last 7 Days</option>
            <option value="30">Last 30 Days</option>
            <option value="90">Last 90 Days</option>
          </select>

          <select
            aria-label="Academic Level"
            value={educationLevel}
            onChange={(e) => setEducationLevel(e.target.value as 'all' | 'school' | 'bachelors')}
            className="px-3 py-2 rounded-xl border border-[#D2D2D7] bg-white text-xs font-semibold text-[#1D1D1F]"
          >
            <option value="all">All Levels (Grades 6–12 & CSIT)</option>
            <option value="school">School (Grades 6–12)</option>
            <option value="bachelors">TU B.Sc. CSIT</option>
          </select>

          <span className="px-2.5 py-1 rounded-full bg-[#E8F5E9] text-[#2E7D32] text-[11px] font-semibold">
            Real D1 Pseudonymous Data
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => void loadAnalytics()}
            disabled={loading}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-[#E5E5EA] text-xs font-semibold text-[#1D1D1F] hover:bg-[#F5F5F7]"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
            Refresh
          </button>
          <button
            type="button"
            onClick={() => void handleExportCsv()}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#2E7D32] hover:bg-[#256628] text-white text-xs font-semibold"
          >
            <Download className="w-3.5 h-3.5" />
            Export CSV
          </button>
          <button
            type="button"
            onClick={() => setShowDetailedDrilldown((prev) => !prev)}
            className="px-3 py-2 rounded-xl border border-[#E5E5EA] text-xs font-semibold text-[#0071E3] hover:bg-[#F0F6FE]"
          >
            {showDetailedDrilldown ? 'Hide Raw Tables' : 'Detailed Drill-down'}
          </button>
        </div>
      </div>

      {error && (
        <div className="p-4 rounded-2xl bg-red-50 border border-red-200 text-xs text-red-700">
          {error}
        </div>
      )}

      {/* Summary KPI Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white border border-[#E5E5EA] rounded-2xl p-5">
          <div className="flex items-center justify-between text-xs font-semibold text-[#6E6E73]">
            <span>Registered Students</span>
            <Users className="w-4 h-4 text-[#2E7D32]" />
          </div>
          <div className="mt-2 text-2xl font-bold text-[#1D1D1F] tabular-nums">
            {overview?.totalRegisteredStudents ?? 0}
          </div>
          <div className="mt-1 text-xs text-[#6E6E73]">
            {overview?.weeklyActiveStudents ?? 0} active this week
          </div>
        </div>

        <div className="bg-white border border-[#E5E5EA] rounded-2xl p-5">
          <div className="flex items-center justify-between text-xs font-semibold text-[#6E6E73]">
            <span>Learning Sessions</span>
            <BarChart3 className="w-4 h-4 text-[#0071E3]" />
          </div>
          <div className="mt-2 text-2xl font-bold text-[#1D1D1F] tabular-nums">
            {overview?.totalSessions ?? 0}
          </div>
          <div className="mt-1 text-xs text-[#6E6E73]">
            {overview?.totalVisits ?? 0} total page views
          </div>
        </div>

        <div className="bg-white border border-[#E5E5EA] rounded-2xl p-5">
          <div className="flex items-center justify-between text-xs font-semibold text-[#6E6E73]">
            <span>MCQ & Quiz Attempts</span>
            <Target className="w-4 h-4 text-amber-600" />
          </div>
          <div className="mt-2 text-2xl font-bold text-[#1D1D1F] tabular-nums">
            {overview?.totalMcqAttempts ?? 0}
          </div>
          <div className="mt-1 text-xs text-[#6E6E73]">
            {overview?.overallAccuracy ?? 0}% overall accuracy
          </div>
        </div>

        <div className="bg-white border border-[#E5E5EA] rounded-2xl p-5">
          <div className="flex items-center justify-between text-xs font-semibold text-[#6E6E73]">
            <span>Active Study Hours</span>
            <Clock className="w-4 h-4 text-[#2E7D32]" />
          </div>
          <div className="mt-2 text-2xl font-bold text-[#1D1D1F] tabular-nums">
            {overview?.totalActiveHours ?? 0}h
          </div>
          <div className="mt-1 text-xs text-[#6E6E73]">
            Avg {Math.round((overview?.avgSessionSeconds ?? 0) / 60)} min / session
          </div>
        </div>
      </div>

      {/* Dual-Series Interactive SVG Chart (Stitch Screen 2) */}
      <div className="bg-white border border-[#E5E5EA] rounded-2xl p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-base font-bold text-[#1D1D1F]">
              Daily Learning Sessions (Sessions vs Practice Attempts)
            </h2>
            <p className="text-xs text-[#6E6E73]">
              Hover any data point to inspect daily totals from D1 daily_platform_stats
            </p>
          </div>
          <div className="flex items-center gap-4 text-xs font-semibold">
            <span className="inline-flex items-center gap-1.5 text-[#2E7D32]">
              <span className="w-2.5 h-2.5 rounded-full bg-[#2E7D32]" />
              Learning Sessions
            </span>
            <span className="inline-flex items-center gap-1.5 text-[#0071E3]">
              <span className="w-2.5 h-2.5 rounded-full bg-[#0071E3]" />
              MCQ Practice Attempts
            </span>
          </div>
        </div>

        {chartData.slice.length === 0 ? (
          <div className="py-12 text-center text-xs text-[#6E6E73] bg-[#F7F7F5] rounded-xl border border-dashed border-[#D2D2D7]">
            Insufficient historical daily trend records for this filter range. Data populates automatically as students study on NEB Notes.
          </div>
        ) : (
          <div className="relative overflow-x-auto">
            <svg viewBox={`0 0 ${svgWidth} ${svgHeight}`} className="w-full h-56 min-w-[480px]">
              {[0.25, 0.5, 0.75, 1].map((frac) => {
                const y = padY + plotH - frac * plotH;
                return (
                  <line
                    key={frac}
                    x1={padX}
                    x2={svgWidth - padX}
                    y1={y}
                    y2={y}
                    stroke="#E5E5EA"
                    strokeDasharray="3 3"
                  />
                );
              })}

              <polyline
                fill="none"
                stroke="#2E7D32"
                strokeWidth="2.5"
                points={buildPolyline(
                  chartData.slice.map((d) => d.total_sessions || 0),
                  chartData.maxVal
                )}
              />
              <polyline
                fill="none"
                stroke="#0071E3"
                strokeWidth="2.5"
                points={buildPolyline(
                  chartData.slice.map((d) => d.mcq_attempts_total || 0),
                  chartData.maxVal
                )}
              />

              {chartData.slice.map((d, idx) => {
                const x =
                  chartData.slice.length === 1
                    ? padX + plotW / 2
                    : padX + (idx / (chartData.slice.length - 1)) * plotW;
                const ySess = padY + plotH - ((d.total_sessions || 0) / chartData.maxVal) * plotH;
                const yMcq = padY + plotH - ((d.mcq_attempts_total || 0) / chartData.maxVal) * plotH;
                return (
                  <g
                    key={d.stat_date}
                    onMouseEnter={() => setHoveredIdx(idx)}
                    onMouseLeave={() => setHoveredIdx(null)}
                    className="cursor-pointer"
                  >
                    <circle cx={x} cy={ySess} r={hoveredIdx === idx ? 5.5 : 3.5} fill="#2E7D32" />
                    <circle cx={x} cy={yMcq} r={hoveredIdx === idx ? 5.5 : 3.5} fill="#0071E3" />
                    <text
                      x={x}
                      y={svgHeight - 4}
                      textAnchor="middle"
                      fontSize="9"
                      fill="#6E6E73"
                    >
                      {d.stat_date.slice(5)}
                    </text>
                  </g>
                );
              })}
            </svg>

            {hoveredIdx !== null && chartData.slice[hoveredIdx] && (
              <div className="mt-2 px-3 py-2 rounded-xl bg-[#F5F5F7] text-xs text-[#1D1D1F] flex flex-wrap items-center gap-4">
                <strong>{chartData.slice[hoveredIdx].stat_date}</strong>
                <span>Sessions: {chartData.slice[hoveredIdx].total_sessions}</span>
                <span>Visits: {chartData.slice[hoveredIdx].total_visits}</span>
                <span>MCQ Attempts: {chartData.slice[hoveredIdx].mcq_attempts_total}</span>
                <span>Lessons Completed: {chartData.slice[hoveredIdx].lessons_completed_total}</span>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Bottom Split: Subject Engagement + Most Accessed Resources */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 bg-white border border-[#E5E5EA] rounded-2xl p-6 space-y-3">
          <h2 className="text-base font-bold text-[#1D1D1F]">Subject & Grade Engagement</h2>
          {subjectStats.length === 0 ? (
            <p className="text-xs text-[#6E6E73] py-6 text-center">
              No subject quiz/practice attempts recorded yet for this filter.
            </p>
          ) : (
            <div className="space-y-2.5">
              {subjectStats.slice(0, 8).map((s, idx) => (
                <div
                  key={`${s.subjectId}-${idx}`}
                  className="p-3 rounded-xl bg-[#F7F7F5] border border-[#E5E5EA] flex items-center justify-between text-xs"
                >
                  <div>
                    <div className="font-semibold text-[#1D1D1F]">{s.subjectId}</div>
                    <div className="text-[#6E6E73]">
                      {s.gradeOrProgramme} {s.semester ? `• Sem ${s.semester}` : ''}
                    </div>
                  </div>
                  <div className="text-right tabular-nums">
                    <div className="font-bold text-[#2E7D32]">{s.accuracyPercent}% accuracy</div>
                    <div className="text-[#6E6E73]">{s.totalAttempts} attempts</div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="lg:col-span-7 bg-white border border-[#E5E5EA] rounded-2xl p-6 space-y-3">
          <h2 className="text-base font-bold text-[#1D1D1F]">Most Accessed Educational Resources</h2>
          {popularPages.length === 0 ? (
            <p className="text-xs text-[#6E6E73] py-6 text-center">
              No resource view records available yet.
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-[#E5E5EA] text-[#6E6E73]">
                    <th className="py-2 pr-3 font-semibold">Resource Path</th>
                    <th className="py-2 px-3 font-semibold">Grade / Programme</th>
                    <th className="py-2 pl-3 font-semibold text-right">Views</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E5E5EA]">
                  {popularPages.slice(0, 10).map((p, idx) => (
                    <tr key={`${p.resource_key}-${idx}`}>
                      <td className="py-2.5 pr-3 font-medium text-[#1D1D1F] font-mono text-[11px]">
                        {p.resource_key}
                      </td>
                      <td className="py-2.5 px-3 text-[#6E6E73]">
                        {p.grade_or_programme || p.education_level || 'General'}
                        {p.semester ? ` • Sem ${p.semester}` : ''}
                      </td>
                      <td className="py-2.5 pl-3 text-right font-bold tabular-nums text-[#1D1D1F]">
                        {p.views.toLocaleString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {showDetailedDrilldown && (
        <div className="pt-2">
          <AdminAnalyticsTab />
        </div>
      )}
    </div>
  );
}
