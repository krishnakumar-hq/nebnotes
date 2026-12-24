'use client';

import React, { useEffect, useState, useCallback } from 'react';
import Link from 'next/link';
import {
  Activity,
  Award,
  BarChart3,
  BookOpen,
  CheckCircle2,
  Clock,
  Flame,
  Lightbulb,
  ShieldCheck,
  Target,
  Trash2,
  TrendingUp,
  XCircle,
  Loader2,
} from 'lucide-react';
import { useAuth } from '../lib/authContext';
import { analyticsTracker } from '../lib/analytics/tracker';
import { SUBJECTS, CHAPTERS } from '../../shared/data/curriculum';
import { ALL_BACHELOR_COURSES } from '../../shared/data/bachelors';
import {
  getSubjectDisplayName,
  getUnitDisplayName,
  loadQuestionDetailAsync,
  resolveLessonHref,
  type ResolvedQuestionDetail,
} from '../lib/analytics/curriculumLookup';
import type { StudentDashboardData } from '../lib/analytics/types';
import { Skeleton, SkeletonAnalyticsPanel } from './ui/states';
import { DurationOdometer, NumberOdometer } from './ui/motion/AnimatedPrimitives';
import { useToast } from './ui/motion/ToastProvider';

function formatDuration(seconds: number): string {
  if (seconds < 60) return `${seconds}s`;
  const mins = Math.floor(seconds / 60);
  if (mins < 60) return `${mins}m`;
  const hrs = Math.floor(mins / 60);
  const remMins = mins % 60;
  return remMins > 0 ? `${hrs}h ${remMins}m` : `${hrs}h`;
}

export const StudentAnalyticsSection: React.FC = () => {
  const { user } = useAuth();
  const toast = useToast();
  const [data, setData] = useState<StudentDashboardData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [goalInput, setGoalInput] = useState<number>(150);
  const [savingGoal, setSavingGoal] = useState(false);
  const [savingConsent, setSavingConsent] = useState<boolean | null>(null);
  const [loadingQuestionDetailId, setLoadingQuestionDetailId] = useState<string | null>(null);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [optedOut, setOptedOut] = useState<boolean>(() => analyticsTracker.isOptedOut());
  const [levelFilter, setLevelFilter] = useState<'all' | 'school' | 'bachelors'>('all');
  const [gradeOrSemFilter, setGradeOrSemFilter] = useState<string>('all');
  const [subjectFilter, setSubjectFilter] = useState<string>('all');
  const [expandedQuizId, setExpandedQuizId] = useState<string | null>(null);
  const [expandedSubjectId, setExpandedSubjectId] = useState<string | null>(null);
  const [mistakeSubjectFilter, setMistakeSubjectFilter] = useState<string>('all');
  const [repeatedMistakesOnly, setRepeatedMistakesOnly] = useState<boolean>(false);
  const [mistakesLimit, setMistakesLimit] = useState<number>(25);
  const [expandedMistakeId, setExpandedMistakeId] = useState<string | null>(null);
  const [questionCache, setQuestionCache] = useState<Record<string, ResolvedQuestionDetail | 'unavailable'>>({});
  const [curriculumStatusFilter, setCurriculumStatusFilter] = useState<'all' | 'completed' | 'in_progress' | 'not_started'>('all');
  const [curriculumLimit, setCurriculumLimit] = useState<number>(20);

  const loadAnalytics = useCallback(async () => {
    if (!user) return;
    setLoading(true);
    setError(null);
    try {
      const token = await user.getIdToken();
      const res = await fetch('/api/analytics/student', {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }
      const json = (await res.json()) as StudentDashboardData;
      setData(json);
      setGoalInput(json.overview.weeklyGoalMinutes || 150);
      if (typeof json.overview.analyticsOptOut === 'boolean') {
        setOptedOut(json.overview.analyticsOptOut);
        analyticsTracker.setOptedOut(json.overview.analyticsOptOut);
      }
    } catch {
      setError('Unable to load cloud analytics right now. Your local study tools remain available.');
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    void loadAnalytics();
  }, [loadAnalytics]);

  const handleSaveGoal = async () => {
    if (!user) return;
    setSavingGoal(true);
    setStatusMsg(null);
    try {
      const token = await user.getIdToken();
      const res = await fetch('/api/analytics/student', {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          weeklyGoalMinutes: goalInput,
        }),
      });
      if (res.ok) {
        setStatusMsg('Weekly study goal updated.');
        toast('Weekly study goal updated.', 'success');
        await loadAnalytics();
      }
    } finally {
      setSavingGoal(false);
    }
  };

  const handleToggleConsent = async (accept: boolean) => {
    if (!user || savingConsent !== null) return;
    setSavingConsent(accept);
    setStatusMsg(null);
    analyticsTracker.setOptedOut(!accept);
    setOptedOut(!accept);
    try {
      const token = await user.getIdToken();
      const response = await fetch('/api/analytics/student', {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(
          accept
            ? { acceptConsent: true, analyticsOptOut: false }
            : { analyticsOptOut: true }
        ),
      });
      if (!response.ok) {
        throw new Error(`Analytics preference update failed (HTTP ${response.status}).`);
      }
      setStatusMsg(
        accept
          ? 'Learning analytics enabled for your student account.'
          : 'Optional learning analytics paused. Your existing history remains visible below.'
      );
      toast(accept ? 'Learning analytics enabled.' : 'Learning analytics paused.', 'success');
      await loadAnalytics();
    } catch {
      analyticsTracker.setOptedOut(optedOut);
      setOptedOut(optedOut);
      setError('Could not update analytics preference right now.');
    } finally {
      setSavingConsent(null);
    }
  };

  const handleInspectQuestion = async (
    attemptId: string,
    questionId: string,
    selectedOption: string,
    correctOption: string | null
  ) => {
    if (expandedMistakeId === attemptId) {
      setExpandedMistakeId(null);
      return;
    }
    setExpandedMistakeId(attemptId);
    if (!questionCache[attemptId]) {
      setLoadingQuestionDetailId(attemptId);
      try {
        const resolved = await loadQuestionDetailAsync(questionId, selectedOption, correctOption);
        setQuestionCache((prev) => ({
          ...prev,
          [attemptId]: resolved || 'unavailable',
        }));
      } finally {
        setLoadingQuestionDetailId(null);
      }
    }
  };

  if (!user) {
    return (
      <div className="bg-white rounded-3xl p-6 border border-cream-200 shadow-card">
        <div className="flex items-start gap-3">
          <BarChart3 className="w-5 h-5 text-nepal-teal shrink-0 mt-0.5" />
          <div>
            <h3 className="text-base font-bold text-nepal-navy">
              Cloud Learning Analytics & Study Streaks
            </h3>
            <p className="text-xs text-nepal-slate mt-1 leading-relaxed">
              Sign in with your student account to track your MCQ accuracy, active study time,
              Nepal-timezone daily streaks, and personalized revision recommendations across Grades 6–12 and Bachelor&apos;s semesters.
            </p>
            <Link
              href="/auth/login"
              className="inline-flex items-center mt-3 px-4 py-2 rounded-xl bg-nepal-teal text-white text-xs font-bold hover:bg-nepal-teal-dark transition-colors"
            >
              Sign in to View Analytics
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (loading && !data) {
    return (
      <SkeletonAnalyticsPanel label="Loading your learning analytics from Cloudflare D1" />
    );
  }

  if (error) {
    return (
      <div className="bg-amber-50 rounded-3xl p-5 border border-amber-200 text-xs text-amber-900">
        {error}
      </div>
    );
  }

  if (!data) return null;

  const ov = data.overview;
  const weeklyGoalSec = Math.max(1, ov.weeklyGoalMinutes * 60);
  const weeklyGoalPct = Math.min(100, Math.round((ov.weeklyStudySeconds / weeklyGoalSec) * 100));

  return (
    <div className="space-y-6">
      {/* Privacy & Cloud Status Banner */}
      <div className="bg-white rounded-3xl p-5 border border-cream-200 shadow-card flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
          <div className="text-xs text-nepal-slate">
            <p className="font-bold text-nepal-navy">
              Your learning activity is securely linked to your student account.
            </p>
            <p className="mt-0.5 leading-relaxed">
              We record only your active study time, lesson progress, and MCQ/quiz attempts to help you improve. No keystrokes, mouse recordings, or personal contact details are stored in analytics.
            </p>
            {!data.configured && (
              <p className="mt-1 text-amber-700 font-semibold">
                Note: Cloudflare D1 binding is not active in this local preview environment; production cloud sync activates automatically once deployed with D1 bound.
              </p>
            )}
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2 shrink-0">
          {optedOut ? (
            <button
              type="button"
              onClick={() => void handleToggleConsent(true)}
              disabled={savingConsent !== null}
              aria-busy={savingConsent !== null}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-600 text-white text-xs font-semibold hover:bg-emerald-700 transition-colors disabled:cursor-wait disabled:opacity-60"
            >
              {savingConsent !== null ? <><Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" /> Updating preference…</> : <span>Enable Learning Analytics</span>}
            </button>
          ) : (
            <button
              type="button"
              onClick={() => void handleToggleConsent(false)}
              disabled={savingConsent !== null}
              aria-busy={savingConsent !== null}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-cream-300 text-nepal-slate text-xs font-semibold hover:bg-cream-50 transition-colors disabled:cursor-wait disabled:opacity-60"
            >
              {savingConsent !== null ? <><Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" /> Updating preference…</> : <span>Pause Analytics</span>}
            </button>
          )}
          <a
            href="mailto:nebnotes1@gmail.com?subject=Request%20to%20delete%20my%20learning%20activity%20data"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-[#DCE5DC] bg-white text-[#2E7D32] text-xs font-semibold hover:bg-[#F5F9F5] transition-colors"
            title="Email nebnotes1@gmail.com to request removal of your learning activity records"
          >
            <span>Request Activity Removal</span>
          </a>
        </div>
      </div>

      {statusMsg && (
        <div className="rounded-2xl bg-emerald-50 border border-emerald-200 px-4 py-2.5 text-xs font-semibold text-emerald-900">
          {statusMsg}
        </div>
      )}

      {/* Dashboard Filters */}
      {(() => {
        const isFiltered =
          levelFilter !== 'all' || gradeOrSemFilter !== 'all' || subjectFilter !== 'all';
        const matchesFilter = (item: {
          educationLevel?: string;
          gradeOrProgramme?: string;
          semester?: number | null;
          subjectId?: string;
        }) => {
          if (levelFilter !== 'all' && item.educationLevel !== levelFilter) return false;
          if (gradeOrSemFilter !== 'all') {
            if (levelFilter === 'bachelors') {
              if (String(item.semester ?? '') !== gradeOrSemFilter) return false;
            } else {
              if (String(item.gradeOrProgramme ?? '') !== gradeOrSemFilter) return false;
            }
          }
          if (subjectFilter !== 'all' && item.subjectId !== subjectFilter) return false;
          return true;
        };

        const filteredSubjects = data.subjectPerformance.filter(matchesFilter);
        const filteredQuizzes = (data.quizResults || []).filter(matchesFilter);
        const filteredVerifiedQuizzes = filteredQuizzes.filter(
          (q) =>
            (q.verificationStatus === 'server_verified' ||
              q.verificationStatus === 'partial_verified') &&
            q.verifiedQuestions > 0
        );

        const kpiStudySeconds = isFiltered
          ? filteredSubjects.reduce((s, r) => s + r.activeSeconds, 0)
          : ov.totalStudySeconds;
        const kpiAttempted = isFiltered
          ? filteredSubjects.reduce((s, r) => s + r.mcqAttempted, 0)
          : ov.totalMcqAttempted;
        const kpiCorrect = isFiltered
          ? filteredSubjects.reduce((s, r) => s + r.mcqCorrect, 0)
          : ov.totalMcqCorrect;
        const kpiIncorrect = isFiltered
          ? filteredSubjects.reduce((s, r) => s + r.mcqIncorrect, 0)
          : ov.totalMcqIncorrect;
        const kpiVerifiedTotal = kpiCorrect + kpiIncorrect;
        const kpiUnverified = Math.max(0, kpiAttempted - kpiVerifiedTotal);
        const kpiAccuracy =
          kpiVerifiedTotal > 0 ? Math.round((kpiCorrect / kpiVerifiedTotal) * 100) : 0;
        const kpiQuizAvg =
          filteredVerifiedQuizzes.length > 0
            ? Math.round(
                (filteredVerifiedQuizzes.reduce((s, q) => s + q.accuracyPercent, 0) /
                  filteredVerifiedQuizzes.length) *
                  10
              ) / 10
            : null;
        const kpiLessonsCompleted = isFiltered
          ? filteredSubjects.reduce((s, r) => s + r.lessonsCompleted, 0)
          : ov.lessonsCompleted;
        const kpiLessonsInProgress = isFiltered
          ? filteredSubjects.reduce(
              (s, r) => s + Math.max(0, r.lessonsStarted - r.lessonsCompleted),
              0
            )
          : ov.lessonsInProgress ?? 0;

        return (
          <>
            <div className="bg-white rounded-3xl p-4 border border-cream-200 shadow-card flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs font-bold text-nepal-navy">Filter Academic Report</span>
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <select
                  value={levelFilter}
                  onChange={(e) => {
                    setLevelFilter(e.target.value as 'all' | 'school' | 'bachelors');
                    setGradeOrSemFilter('all');
                    setSubjectFilter('all');
                  }}
                  aria-label="Filter by education level"
                  className="px-3 py-1.5 rounded-xl border border-cream-300 bg-cream-50 text-nepal-navy font-semibold"
                >
                  <option value="all">All Levels (School &amp; Bachelor&apos;s)</option>
                  <option value="school">School (Grades 6–12)</option>
                  <option value="bachelors">Bachelor&apos;s (B.Sc. CSIT)</option>
                </select>
                {levelFilter === 'school' && (
                  <select
                    value={gradeOrSemFilter}
                    onChange={(e) => {
                      setGradeOrSemFilter(e.target.value);
                      setSubjectFilter('all');
                    }}
                    aria-label="Filter by grade"
                    className="px-3 py-1.5 rounded-xl border border-cream-300 bg-cream-50 text-nepal-navy font-semibold"
                  >
                    <option value="all">All Grades (6–12)</option>
                    {['6', '7', '8', '9', '10', '11', '12'].map((g) => (
                      <option key={g} value={g}>
                        Class {g}
                      </option>
                    ))}
                  </select>
                )}
                {levelFilter === 'bachelors' && (
                  <select
                    value={gradeOrSemFilter}
                    onChange={(e) => {
                      setGradeOrSemFilter(e.target.value);
                      setSubjectFilter('all');
                    }}
                    aria-label="Filter by semester"
                    className="px-3 py-1.5 rounded-xl border border-cream-300 bg-cream-50 text-nepal-navy font-semibold"
                  >
                    <option value="all">All Semesters (1–8)</option>
                    {[1, 2, 3, 4, 5, 6, 7, 8].map((sem) => (
                      <option key={sem} value={String(sem)}>
                        Semester {sem}
                      </option>
                    ))}
                  </select>
                )}
                <select
                  value={subjectFilter}
                  onChange={(e) => setSubjectFilter(e.target.value)}
                  aria-label="Filter by subject"
                  className="px-3 py-1.5 rounded-xl border border-cream-300 bg-cream-50 text-nepal-navy font-semibold"
                >
                  <option value="all">All Subjects</option>
                  {data.subjectPerformance
                    .filter((s) => levelFilter === 'all' || s.educationLevel === levelFilter)
                    .map((s) => (
                      <option key={s.subjectId} value={s.subjectId}>
                        {getSubjectDisplayName(s.subjectId)}
                      </option>
                    ))}
                </select>
                {isFiltered && (
                  <button
                    type="button"
                    onClick={() => {
                      setLevelFilter('all');
                      setGradeOrSemFilter('all');
                      setSubjectFilter('all');
                    }}
                    className="px-3 py-1.5 rounded-xl border border-cream-300 text-nepal-slate hover:text-nepal-navy font-semibold"
                  >
                    Reset
                  </button>
                )}
              </div>
            </div>

            {/* Overview KPI Grid */}
            <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
              <div className="bg-white rounded-3xl p-5 border border-cream-200 shadow-card">
                <div className="flex items-center gap-2 text-xs font-semibold text-nepal-slate">
                  <Clock className="w-4 h-4 text-sky-600" />
                  <span>Active Study Time</span>
                </div>
                <p className="text-2xl font-extrabold text-nepal-navy mt-2">
                  <DurationOdometer seconds={kpiStudySeconds} />
                </p>
                <p className="text-[11px] text-nepal-slate mt-1">
                  Today: <DurationOdometer seconds={ov.todayStudySeconds} /> · Wk: <DurationOdometer seconds={ov.weeklyStudySeconds} />
                </p>
              </div>

              <div className="bg-white rounded-3xl p-5 border border-cream-200 shadow-card">
                <div className="flex items-center gap-2 text-xs font-semibold text-nepal-slate">
                  <Target className="w-4 h-4 text-emerald-600" />
                  <span>Verified MCQ Accuracy</span>
                </div>
                <p className="text-2xl font-extrabold text-nepal-navy mt-2"><NumberOdometer value={kpiAccuracy} />%</p>
                <p className="text-[11px] text-nepal-slate mt-1">
                  <NumberOdometer value={kpiCorrect} />✓ · <NumberOdometer value={kpiIncorrect} />✗ · <NumberOdometer value={kpiAttempted} /> total
                  {kpiUnverified > 0 ? <> (<NumberOdometer value={kpiUnverified} /> unverified)</> : ''}
                </p>
              </div>

              <div className="bg-white rounded-3xl p-5 border border-cream-200 shadow-card">
                <div className="flex items-center gap-2 text-xs font-semibold text-nepal-slate">
                  <Award className="w-4 h-4 text-indigo-600" />
                  <span>Quiz Marks &amp; Avg</span>
                </div>
                <p className="text-2xl font-extrabold text-nepal-navy mt-2">
                  {kpiQuizAvg !== null ? `${kpiQuizAvg}%` : '—'}
                </p>
                <p className="text-[11px] text-nepal-slate mt-1">
                  <NumberOdometer value={filteredVerifiedQuizzes.length} /> verified / <NumberOdometer value={filteredQuizzes.length} /> quizzes
                </p>
              </div>

              <div className="bg-white rounded-3xl p-5 border border-cream-200 shadow-card">
                <div className="flex items-center gap-2 text-xs font-semibold text-nepal-slate">
                  <Flame className="w-4 h-4 text-orange-500" />
                  <span>Daily Study Streak</span>
                </div>
                <p className="text-2xl font-extrabold text-nepal-navy mt-2"><NumberOdometer value={ov.currentStreak} /> days</p>
                <p className="text-[11px] text-nepal-slate mt-1">
                  Best: <NumberOdometer value={ov.longestStreak} />d · <NumberOdometer value={ov.totalActiveDays} /> meaningful days
                </p>
              </div>

              <div className="bg-white rounded-3xl p-5 border border-cream-200 shadow-card col-span-2 lg:col-span-1">
                <div className="flex items-center gap-2 text-xs font-semibold text-nepal-slate">
                  <BookOpen className="w-4 h-4 text-violet-600" />
                  <span>Lessons Progress</span>
                </div>
                <p className="text-2xl font-extrabold text-nepal-navy mt-2"><NumberOdometer value={kpiLessonsCompleted} /></p>
                <p className="text-[11px] text-nepal-slate mt-1">
                  Completed · <NumberOdometer value={kpiLessonsInProgress} /> in progress
                </p>
              </div>
            </div>
          </>
        );
      })()}

      {/* Weekly Goal + Streak Heatmap + Badges */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-3xl p-6 border border-cream-200 shadow-card space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-nepal-navy flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-nepal-teal" />
              <span>Weekly Study Goal (Asia/Kathmandu)</span>
            </h3>
            <span className="text-xs font-bold text-nepal-teal">{weeklyGoalPct}%</span>
          </div>

          <div className="w-full h-3 bg-cream-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-nepal-teal rounded-full transition-all duration-500"
              style={{ width: `${weeklyGoalPct}%` }}
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-nepal-slate">
            <span>
              {Math.round(ov.weeklyStudySeconds / 60)} / {ov.weeklyGoalMinutes} minutes this week
            </span>
            <div className="flex items-center gap-2">
              <input
                type="number"
                min={15}
                max={3000}
                value={goalInput}
                onChange={(e) => setGoalInput(Number(e.target.value))}
                className="w-20 px-2 py-1 rounded-lg border border-cream-300 text-xs text-nepal-navy"
                aria-label="Weekly goal minutes"
              />
              <button
                type="button"
                onClick={handleSaveGoal}
                disabled={savingGoal}
                className="px-3 py-1 rounded-lg bg-nepal-navy text-white text-xs font-semibold hover:bg-slate-800 disabled:opacity-50"
              >
                {savingGoal ? 'Saving…' : 'Set Goal'}
              </button>
            </div>
          </div>

          {/* 30-day activity heatmap */}
          <div className="pt-2 border-t border-cream-200">
            <p className="text-xs font-semibold text-nepal-navy mb-2">
              Recent Activity Calendar (Meaningful study: ≥5m active, ≥3 MCQs, or ≥1 lesson)
            </p>
            {data.dailyActivity.length === 0 ? (
              <p className="text-xs text-nepal-slate">
                Complete a 5-minute study session or 3 MCQs to light up your calendar.
              </p>
            ) : (
              <div className="flex flex-wrap gap-1.5">
                {data.dailyActivity.slice(-30).map((d) => (
                  <div
                    key={d.nepalDate}
                    title={`${d.nepalDate}: ${formatDuration(d.activeSeconds)}, ${d.mcqAttempted} MCQs`}
                    className={`w-6 h-6 rounded-md flex items-center justify-center text-[10px] font-bold ${
                      d.meaningfulDay
                        ? 'bg-emerald-500 text-white'
                        : d.activeSeconds > 0 || d.mcqAttempted > 0
                        ? 'bg-emerald-100 text-emerald-800'
                        : 'bg-cream-100 text-gray-400'
                    }`}
                  >
                    {d.nepalDate.slice(-2)}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Milestone Badges */}
        <div className="bg-white rounded-3xl p-6 border border-cream-200 shadow-card space-y-4">
          <h3 className="text-sm font-bold text-nepal-navy flex items-center gap-2">
            <Award className="w-4 h-4 text-amber-500" />
            <span>Learning Milestones</span>
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {data.badges.map((b) => (
              <div
                key={b.id}
                className={`p-3 rounded-2xl border text-xs ${
                  b.earned
                    ? 'bg-amber-50 border-amber-200 text-amber-950'
                    : 'bg-cream-50 border-cream-200 text-gray-400'
                }`}
              >
                <p className="font-bold">{b.title}</p>
                <p className="text-[11px] mt-1 leading-snug">{b.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recommendations & Topic Performance */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-3xl p-6 border border-cream-200 shadow-card space-y-3">
          <h3 className="text-sm font-bold text-nepal-navy flex items-center gap-2">
            <Lightbulb className="w-4 h-4 text-amber-500" />
            <span>Personalized Study Recommendations</span>
          </h3>
          {data.recommendations.length === 0 ? (
            <p className="text-xs text-nepal-slate">
              Attempt more MCQs and lessons across your subjects to unlock personalized revision insights.
            </p>
          ) : (
            <div className="space-y-2.5">
              {data.recommendations.map((rec) => (
                <div
                  key={rec.id}
                  className="p-3.5 rounded-2xl bg-cream-50 border border-cream-200 text-xs"
                >
                  <p className="font-bold text-nepal-navy">{rec.title}</p>
                  <p className="text-nepal-slate mt-0.5">{rec.description}</p>
                  {rec.href && (
                    <Link
                      href={rec.href}
                      className="inline-block mt-1.5 font-bold text-nepal-teal hover:underline"
                    >
                      Open Topic →
                    </Link>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="bg-white rounded-3xl p-6 border border-cream-200 shadow-card space-y-3">
          <h3 className="text-sm font-bold text-nepal-navy flex items-center gap-2">
            <Activity className="w-4 h-4 text-nepal-teal" />
            <span>My Subject Performance &amp; Chapter Breakdown</span>
          </h3>
          {data.subjectPerformance.filter(
            (s) =>
              (levelFilter === 'all' || s.educationLevel === levelFilter) &&
              (subjectFilter === 'all' || s.subjectId === subjectFilter)
          ).length === 0 ? (
            <p className="text-xs text-nepal-slate">No subject activity recorded yet for this filter.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-cream-200 text-nepal-slate">
                    <th className="py-2 pr-3 font-semibold">Subject</th>
                    <th className="py-2 px-2 font-semibold">Correct / Wrong</th>
                    <th className="py-2 px-2 font-semibold">Accuracy</th>
                    <th className="py-2 px-2 font-semibold">Quizzes</th>
                    <th className="py-2 px-2 font-semibold">Lessons</th>
                    <th className="py-2 pl-2 font-semibold">Time</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-cream-100">
                  {data.subjectPerformance
                    .filter(
                      (s) =>
                        (levelFilter === 'all' || s.educationLevel === levelFilter) &&
                        (subjectFilter === 'all' || s.subjectId === subjectFilter)
                    )
                    .map((s) => {
                      const units = (data.unitPerformance || []).filter(
                        (u) => u.subjectId === s.subjectId
                      );
                      const isExpanded = expandedSubjectId === s.subjectId;
                      return (
                        <React.Fragment key={s.subjectId}>
                          <tr>
                            <td className="py-2 pr-3 font-semibold text-nepal-navy">
                              <button
                                type="button"
                                onClick={() =>
                                  setExpandedSubjectId(isExpanded ? null : s.subjectId)
                                }
                                className="text-left hover:text-nepal-teal underline-offset-2 hover:underline"
                              >
                                {s.subjectId} {units.length > 0 ? (isExpanded ? '▾' : '▸') : ''}
                              </button>
                            </td>
                            <td className="py-2 px-2">
                              <span className="text-emerald-700 font-semibold">{s.mcqCorrect}</span>
                              {' / '}
                              <span className="text-rose-700 font-semibold">{s.mcqIncorrect}</span>
                              <span className="text-nepal-slate"> ({s.mcqAttempted})</span>
                            </td>
                            <td className="py-2 px-2 font-bold text-nepal-teal">{s.accuracy}%</td>
                            <td className="py-2 px-2">
                              {s.quizzesCompleted ?? 0}
                              {s.avgQuizPercent !== null && s.avgQuizPercent !== undefined
                                ? ` (${s.avgQuizPercent}%)`
                                : ''}
                            </td>
                            <td className="py-2 px-2">
                              {s.lessonsCompleted}/{s.lessonsStarted}
                            </td>
                            <td className="py-2 pl-2 text-nepal-slate">
                              {formatDuration(s.activeSeconds)}
                            </td>
                          </tr>
                          {isExpanded && units.length > 0 && (
                            <tr className="bg-cream-50/70">
                              <td colSpan={6} className="p-3">
                                <p className="text-[11px] font-bold text-nepal-navy mb-1.5">
                                  Chapter / Unit Breakdown — {s.subjectId}
                                </p>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                  {units.map((u) => (
                                    <div
                                      key={`${u.subjectId}-${u.unitId}`}
                                      className="p-2.5 rounded-xl bg-white border border-cream-200 text-[11px]"
                                    >
                                      <div className="flex justify-between font-bold text-nepal-navy">
                                        <span>{u.unitId}</span>
                                        <span className="text-nepal-teal">{u.accuracy}% acc</span>
                                      </div>
                                      <p className="text-nepal-slate mt-0.5">
                                        MCQs: {u.mcqCorrect}✓ / {u.mcqIncorrect}✗ ({u.mcqAttempted} total) · Time: {formatDuration(u.activeSeconds)} · Lessons: {u.completionPercent}%
                                      </p>
                                    </div>
                                  ))}
                                </div>
                              </td>
                            </tr>
                          )}
                        </React.Fragment>
                      );
                    })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* My Quiz Results & Marks */}
      <div className="bg-white rounded-3xl p-6 border border-cream-200 shadow-card space-y-3">
        <h3 className="text-sm font-bold text-nepal-navy flex items-center gap-2">
          <Award className="w-4 h-4 text-indigo-600" />
          <span>My Quiz Results &amp; Marks</span>
        </h3>
        {(data.quizResults || []).filter(
          (q) =>
            (levelFilter === 'all' || q.educationLevel === levelFilter) &&
            (subjectFilter === 'all' || q.subjectId === subjectFilter)
        ).length === 0 ? (
          <p className="text-xs text-nepal-slate">
            Complete a practice quiz to see your server-verified marks, percentage, and question-by-question breakdown here.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-cream-200 text-nepal-slate">
                  <th className="py-2 pr-3 font-semibold">Assessment</th>
                  <th className="py-2 px-2 font-semibold">Subject</th>
                  <th className="py-2 px-2 font-semibold">Marks</th>
                  <th className="py-2 px-2 font-semibold">Percentage</th>
                  <th className="py-2 px-2 font-semibold">Status</th>
                  <th className="py-2 pl-2 font-semibold">Breakdown</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-cream-100">
                {(data.quizResults || [])
                  .filter(
                    (q) =>
                      (levelFilter === 'all' || q.educationLevel === levelFilter) &&
                      (subjectFilter === 'all' || q.subjectId === subjectFilter)
                  )
                  .map((q) => {
                    const isOpen = expandedQuizId === q.quizAttemptId;
                    const isVerified = q.verificationStatus === 'server_verified';
                    const isPartial = q.verificationStatus === 'partial_verified';
                    return (
                      <React.Fragment key={q.quizAttemptId}>
                        <tr>
                          <td className="py-2 pr-3 font-semibold text-nepal-navy">
                            {q.quizTitle}
                            <span className="block text-[10px] text-nepal-slate font-normal">
                              {new Date(q.createdAt).toLocaleDateString()} · {formatDuration(q.durationSeconds)}
                            </span>
                          </td>
                          <td className="py-2 px-2">{q.subjectId}</td>
                          <td className="py-2 px-2 font-bold">
                            {q.maxMarks > 0 ? `${q.marksObtained} / ${q.maxMarks}` : 'Unverified'}
                          </td>
                          <td className="py-2 px-2 font-bold text-nepal-teal">
                            {q.maxMarks > 0 ? (
                              <div>
                                <span>{q.assessmentPercentage ?? q.accuracyPercent}%</span>
                                {q.verifiedAnswerAccuracy !== null &&
                                  q.verifiedAnswerAccuracy !== undefined &&
                                  q.verifiedAnswerAccuracy !== (q.assessmentPercentage ?? q.accuracyPercent) && (
                                    <span className="block text-[10px] font-medium text-nepal-slate">
                                      Verified acc: {q.verifiedAnswerAccuracy}%
                                    </span>
                                  )}
                              </div>
                            ) : (
                              '—'
                            )}
                          </td>
                          <td className="py-2 px-2">
                            {isVerified ? (
                              <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 font-semibold text-[10px]">
                                Server Verified
                              </span>
                            ) : isPartial ? (
                              <span className="px-2 py-0.5 rounded-full bg-amber-50 text-amber-800 font-semibold text-[10px]">
                                Partial ({q.verifiedQuestions}/{q.totalQuestions})
                              </span>
                            ) : (
                              <span className="px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 font-semibold text-[10px]">
                                Unverified / Self-reported
                              </span>
                            )}
                          </td>
                          <td className="py-2 pl-2">
                            <button
                              type="button"
                              onClick={() =>
                                setExpandedQuizId(isOpen ? null : q.quizAttemptId)
                              }
                              className="text-nepal-teal font-semibold hover:underline"
                            >
                              {isOpen ? 'Hide' : `View (${q.questions.length})`}
                            </button>
                          </td>
                        </tr>
                        {isOpen && (
                          <tr className="bg-cream-50/70">
                            <td colSpan={6} className="p-3 space-y-1.5">
                              {q.questions.length === 0 ? (
                                <p className="text-[11px] text-nepal-slate">
                                  No individual question records linked to this quiz session.
                                </p>
                              ) : (
                                q.questions.map((item, idx) => (
                                  <div
                                    key={item.attemptId}
                                    className="flex flex-wrap items-center justify-between gap-2 p-2 rounded-xl bg-white border border-cream-200 text-[11px]"
                                  >
                                    <span className="font-mono text-nepal-navy">
                                      Q{idx + 1}: {item.questionId}
                                    </span>
                                    <span>
                                      Selected: <strong>{item.selectedOption}</strong>
                                      {item.correctOption ? ` · Correct: ${item.correctOption}` : ''}
                                    </span>
                                    <span
                                      className={
                                        item.verificationSource !== 'server_registry'
                                          ? 'text-slate-600 font-semibold'
                                          : item.isCorrect
                                          ? 'text-emerald-700 font-bold'
                                          : 'text-rose-700 font-bold'
                                      }
                                    >
                                      {item.verificationSource !== 'server_registry'
                                        ? 'Unverified'
                                        : item.isCorrect
                                        ? 'Correct (+1)'
                                        : 'Incorrect (0)'}
                                    </span>
                                  </div>
                                ))
                              )}
                            </td>
                          </tr>
                        )}
                      </React.Fragment>
                    );
                  })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* My Mistakes & Revision */}
      <div className="bg-white rounded-3xl p-6 border border-cream-200 shadow-card space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-sm font-bold text-nepal-navy flex items-center gap-2">
            <XCircle className="w-4 h-4 text-rose-600" />
            <span>My Mistakes &amp; Revision</span>
          </h3>
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <select
              value={mistakeSubjectFilter}
              onChange={(e) => setMistakeSubjectFilter(e.target.value)}
              aria-label="Filter mistakes by subject"
              className="px-2.5 py-1 rounded-xl border border-cream-300 bg-cream-50 text-nepal-navy"
            >
              <option value="all">All Subjects</option>
              {Array.from(new Set((data.mistakeHistory || []).map((m) => m.subjectId))).map(
                (sid) => (
                  <option key={sid} value={sid}>
                    {getSubjectDisplayName(sid)}
                  </option>
                )
              )}
            </select>
            <label className="inline-flex items-center gap-1.5 text-nepal-slate cursor-pointer">
              <input
                type="checkbox"
                checked={repeatedMistakesOnly}
                onChange={(e) => setRepeatedMistakesOnly(e.target.checked)}
              />
              <span>Repeatedly wrong only</span>
            </label>
          </div>
        </div>
        {(() => {
          const mistakes = (data.mistakeHistory || []).filter(
            (m) =>
              (levelFilter === 'all' || m.educationLevel === levelFilter) &&
              (gradeOrSemFilter === 'all' ||
                (levelFilter === 'bachelors'
                  ? String(m.semester ?? '') === gradeOrSemFilter
                  : String(m.gradeOrProgramme ?? '') === gradeOrSemFilter)) &&
              (subjectFilter === 'all' || m.subjectId === subjectFilter) &&
              (mistakeSubjectFilter === 'all' || m.subjectId === mistakeSubjectFilter) &&
              (!repeatedMistakesOnly || m.attemptNumber > 1)
          );
          if (mistakes.length === 0) {
            return (
              <p className="text-xs text-nepal-slate">
                No verified incorrect MCQ answers recorded for this filter.
              </p>
            );
          }
          const visibleMistakes = mistakes.slice(0, mistakesLimit);
          return (
            <div className="space-y-3">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-cream-200 text-nepal-slate">
                      <th className="py-2 pr-3 font-semibold">Question</th>
                      <th className="py-2 px-2 font-semibold">Subject / Unit</th>
                      <th className="py-2 px-2 font-semibold">Your Answer</th>
                      <th className="py-2 px-2 font-semibold">Correct Answer</th>
                      <th className="py-2 px-2 font-semibold">Attempt #</th>
                      <th className="py-2 pl-2 font-semibold">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-cream-100">
                    {visibleMistakes.map((m) => {
                      const isExpanded = expandedMistakeId === m.attemptId;
                      const detail = questionCache[m.attemptId];
                      const practiseHref = resolveLessonHref({
                        educationLevel: m.educationLevel,
                        subjectId: m.subjectId,
                        unitId: m.unitId,
                        semester: m.semester,
                      });
                      return (
                        <React.Fragment key={m.attemptId}>
                          <tr>
                            <td className="py-2 pr-3 font-mono text-[11px] text-nepal-navy">
                              {m.questionId}
                              <span className="block font-sans text-[10px] text-nepal-slate">
                                {new Date(m.createdAt).toLocaleDateString()}
                              </span>
                            </td>
                            <td className="py-2 px-2">
                              <span className="font-semibold text-nepal-navy block">
                                {getSubjectDisplayName(m.subjectId)}
                              </span>
                              {m.unitId && (
                                <span className="text-[10px] text-nepal-slate">
                                  {getUnitDisplayName(m.subjectId, m.unitId)}
                                </span>
                              )}
                            </td>
                            <td className="py-2 px-2 text-rose-700 font-semibold">
                              {m.selectedOption}
                            </td>
                            <td className="py-2 px-2 text-emerald-700 font-bold">
                              {m.correctOption || '—'}
                            </td>
                            <td className="py-2 px-2">#{m.attemptNumber}</td>
                            <td className="py-2 pl-2 space-x-2 whitespace-nowrap">
                              <button
                                type="button"
                                onClick={() =>
                                  void handleInspectQuestion(
                                    m.attemptId,
                                    m.questionId,
                                    m.selectedOption,
                                    m.correctOption
                                  )
                                }
                                disabled={loadingQuestionDetailId === m.attemptId}
                                aria-busy={loadingQuestionDetailId === m.attemptId}
                                className="inline-flex items-center gap-1 text-indigo-700 font-semibold hover:underline disabled:cursor-wait disabled:opacity-60"
                              >
                                {loadingQuestionDetailId === m.attemptId ? <><Loader2 className="h-3 w-3 animate-spin" aria-hidden="true" /> Loading…</> : isExpanded ? 'Hide' : 'Inspect'}
                              </button>
                              <Link
                                href={practiseHref}
                                className="text-nepal-teal font-semibold hover:underline"
                              >
                                Practise Again →
                              </Link>
                            </td>
                          </tr>
                          {isExpanded && (
                            <tr className="bg-cream-50/70">
                              <td colSpan={6} className="p-3 text-xs space-y-1.5">
                                {!detail ? (
                                  <div role="status" aria-label="Loading question content" className="space-y-2 py-1">
                                    <Skeleton className="h-4 w-full max-w-2xl" />
                                    <Skeleton className="h-3 w-4/5" />
                                    <Skeleton className="h-3 w-3/5" />
                                  </div>
                                ) : detail === 'unavailable' ? (
                                  <p className="text-nepal-slate">
                                    Full question statement is unavailable in static preview for this protected/unindexed item. Use <strong>Practise Again →</strong> to review it in its lesson.
                                  </p>
                                ) : (
                                  <>
                                    <p className="font-semibold text-nepal-navy">
                                      {detail.questionText}
                                    </p>
                                    <p className="text-rose-700">
                                      Your answer: <strong>{detail.selectedOptionText}</strong>
                                    </p>
                                    {detail.correctOptionText && (
                                      <p className="text-emerald-700">
                                        Correct answer: <strong>{detail.correctOptionText}</strong>
                                      </p>
                                    )}
                                    {detail.explanation && (
                                      <p className="text-nepal-slate">
                                        <strong>Explanation:</strong> {detail.explanation}
                                      </p>
                                    )}
                                  </>
                                )}
                              </td>
                            </tr>
                          )}
                        </React.Fragment>
                      );
                    })}
                  </tbody>
                </table>
              </div>
              {mistakes.length > mistakesLimit && (
                <button
                  type="button"
                  onClick={() => setMistakesLimit((n) => n + 25)}
                  className="px-4 py-1.5 rounded-xl border border-cream-300 text-xs font-semibold text-nepal-navy hover:bg-cream-50"
                >
                  Load More Mistakes ({mistakes.length - mistakesLimit} remaining)
                </button>
              )}
            </div>
          );
        })()}
      </div>

      {/* My Curriculum Progress */}
      <div className="bg-white rounded-3xl p-6 border border-cream-200 shadow-card space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-sm font-bold text-nepal-navy flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-violet-600" />
            <span>My Curriculum Progress (Completed, In Progress &amp; Not Started)</span>
          </h3>
          <select
            value={curriculumStatusFilter}
            onChange={(e) =>
              setCurriculumStatusFilter(
                e.target.value as 'all' | 'completed' | 'in_progress' | 'not_started'
              )
            }
            aria-label="Filter curriculum items by status"
            className="px-2.5 py-1 rounded-xl border border-cream-300 bg-cream-50 text-xs text-nepal-navy font-semibold"
          >
            <option value="all">All Statuses</option>
            <option value="completed">Completed</option>
            <option value="in_progress">In Progress</option>
            <option value="not_started">Not Started</option>
          </select>
        </div>
        {(() => {
          const progressRows = data.lessonProgress || data.recentLessons || [];
          const progressByLesson = new Map<string, (typeof progressRows)[number]>();
          for (const lp of progressRows) {
            progressByLesson.set(lp.lessonId, lp);
            if (lp.unitId) progressByLesson.set(`${lp.subjectId}:${lp.unitId}`, lp);
          }

          type CurriculumItem = {
            id: string;
            title: string;
            levelLabel: string;
            subjectName: string;
            status: 'completed' | 'in_progress' | 'not_started';
            progressPct: number;
            lastAccessedAt: string | null;
            href: string;
          };

          const items: CurriculumItem[] = [];

          if (levelFilter === 'all' || levelFilter === 'school') {
            const schoolSubjectsById = new Map(SUBJECTS.map((s) => [s.id, s]));
            for (const ch of CHAPTERS) {
              const subj = schoolSubjectsById.get(ch.subjectId);
              if (!subj) continue;
              if (gradeOrSemFilter !== 'all' && levelFilter === 'school' && subj.grade !== gradeOrSemFilter) continue;
              if (subjectFilter !== 'all' && subj.id !== subjectFilter) continue;
              const lp = progressByLesson.get(ch.id) || progressByLesson.get(`${subj.id}:${ch.id}`);
              const status: CurriculumItem['status'] = lp?.completed
                ? 'completed'
                : lp
                ? 'in_progress'
                : 'not_started';
              items.push({
                id: ch.id,
                title: `Ch. ${ch.number}: ${ch.title}`,
                levelLabel: `Class ${subj.grade}`,
                subjectName: subj.name,
                status,
                progressPct: lp?.completed ? 100 : lp?.maxMilestone ?? 0,
                lastAccessedAt: lp?.lastAccessedAt ?? null,
                href: `/subjects/${subj.id}/chapters/${ch.id}`,
              });
            }
          }

          if (levelFilter === 'all' || levelFilter === 'bachelors') {
            for (const course of ALL_BACHELOR_COURSES) {
              if (
                gradeOrSemFilter !== 'all' &&
                levelFilter === 'bachelors' &&
                String(course.semesterNumber) !== gradeOrSemFilter
              ) {
                continue;
              }
              if (
                subjectFilter !== 'all' &&
                course.id !== subjectFilter &&
                course.courseCode.toLowerCase() !== subjectFilter.toLowerCase()
              ) {
                continue;
              }
              for (const u of course.units) {
                const lp =
                  progressByLesson.get(u.id) ||
                  progressByLesson.get(`${course.courseCode.toLowerCase()}:unit-${u.unitNumber}`) ||
                  progressByLesson.get(`${course.id}:${u.id}`);
                const status: CurriculumItem['status'] = lp?.completed
                  ? 'completed'
                  : lp
                  ? 'in_progress'
                  : 'not_started';
                items.push({
                  id: u.id,
                  title: `Unit ${u.unitNumber}: ${u.title}`,
                  levelLabel: `CSIT Sem ${course.semesterNumber}`,
                  subjectName: `${course.courseCode}: ${course.title}`,
                  status,
                  progressPct: lp?.completed ? 100 : lp?.maxMilestone ?? 0,
                  lastAccessedAt: lp?.lastAccessedAt ?? null,
                  href: `/bachelors/csit/semester-${course.semesterNumber}/${course.slug}/${u.slug}`,
                });
              }
            }
          }

          const totalAvailable = items.length;
          const completedCount = items.filter((i) => i.status === 'completed').length;
          const inProgressCount = items.filter((i) => i.status === 'in_progress').length;
          const notStartedCount = items.filter((i) => i.status === 'not_started').length;
          const pct = totalAvailable > 0 ? Math.round((completedCount / totalAvailable) * 100) : 0;

          const filteredItems =
            curriculumStatusFilter === 'all'
              ? items
              : items.filter((i) => i.status === curriculumStatusFilter);

          return (
            <div className="space-y-4">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                <div className="p-3 rounded-2xl bg-cream-50 border border-cream-200">
                  <span className="text-nepal-slate block">Available Units/Chapters</span>
                  <strong className="text-base text-nepal-navy">{totalAvailable}</strong>
                </div>
                <div className="p-3 rounded-2xl bg-emerald-50 border border-emerald-200">
                  <span className="text-emerald-800 block">Completed</span>
                  <strong className="text-base text-emerald-900">{completedCount}</strong>
                </div>
                <div className="p-3 rounded-2xl bg-amber-50 border border-amber-200">
                  <span className="text-amber-800 block">In Progress</span>
                  <strong className="text-base text-amber-900">{inProgressCount}</strong>
                </div>
                <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200">
                  <span className="text-slate-600 block">Not Started ({pct}% done)</span>
                  <strong className="text-base text-slate-900">{notStartedCount}</strong>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-cream-200 text-nepal-slate">
                      <th className="py-2 pr-3 font-semibold">Chapter / Unit</th>
                      <th className="py-2 px-2 font-semibold">Subject / Level</th>
                      <th className="py-2 px-2 font-semibold">Status</th>
                      <th className="py-2 px-2 font-semibold">Progress</th>
                      <th className="py-2 pl-2 font-semibold">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-cream-100">
                    {filteredItems.slice(0, curriculumLimit).map((item) => (
                      <tr key={item.id}>
                        <td className="py-2 pr-3 font-semibold text-nepal-navy">{item.title}</td>
                        <td className="py-2 px-2 text-nepal-slate">
                          {item.subjectName} · {item.levelLabel}
                        </td>
                        <td className="py-2 px-2">
                          {item.status === 'completed' ? (
                            <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 font-semibold text-[10px]">
                              Completed
                            </span>
                          ) : item.status === 'in_progress' ? (
                            <span className="px-2 py-0.5 rounded-full bg-amber-50 text-amber-800 font-semibold text-[10px]">
                              In Progress
                            </span>
                          ) : (
                            <span className="px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 font-semibold text-[10px]">
                              Not Started
                            </span>
                          )}
                        </td>
                        <td className="py-2 px-2">
                          {item.progressPct}%
                          {item.lastAccessedAt && (
                            <span className="block text-[10px] text-nepal-slate">
                              {new Date(item.lastAccessedAt).toLocaleDateString()}
                            </span>
                          )}
                        </td>
                        <td className="py-2 pl-2">
                          <Link
                            href={item.href}
                            className="text-nepal-teal font-semibold hover:underline"
                          >
                            {item.status === 'not_started' ? 'Start →' : 'Continue →'}
                          </Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {filteredItems.length > curriculumLimit && (
                <button
                  type="button"
                  onClick={() => setCurriculumLimit((n) => n + 25)}
                  className="px-4 py-1.5 rounded-xl border border-cream-300 text-xs font-semibold text-nepal-navy hover:bg-cream-50"
                >
                  Show More Curriculum Items ({filteredItems.length - curriculumLimit} remaining)
                </button>
              )}
            </div>
          );
        })()}
      </div>

      {/* Recent MCQ Attempt History */}
      <div className="bg-white rounded-3xl p-6 border border-cream-200 shadow-card space-y-3">
        <h3 className="text-sm font-bold text-nepal-navy">Recent MCQ Attempt History</h3>
        {data.recentMcqAttempts.length === 0 ? (
          <p className="text-xs text-nepal-slate">
            Your answered MCQs across Grades 6–12 and Bachelor&apos;s courses will appear here.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-cream-200 text-nepal-slate">
                  <th className="py-2 pr-3 font-semibold">Question ID</th>
                  <th className="py-2 px-2 font-semibold">Subject</th>
                  <th className="py-2 px-2 font-semibold">Selected</th>
                  <th className="py-2 px-2 font-semibold">Result</th>
                  <th className="py-2 px-2 font-semibold">Time</th>
                  <th className="py-2 pl-2 font-semibold">Attempt #</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-cream-100">
                {data.recentMcqAttempts.map((m) => (
                  <tr key={m.attemptId}>
                    <td className="py-2 pr-3 font-mono text-[11px] text-nepal-navy">{m.questionId}</td>
                    <td className="py-2 px-2">{m.subjectId}</td>
                    <td className="py-2 px-2 font-semibold">{m.selectedOption}</td>
                    <td className="py-2 px-2">
                      {m.verificationSource && m.verificationSource !== 'server_registry' ? (
                        <span className="inline-flex items-center gap-1 text-slate-600 font-semibold">
                          Unverified
                        </span>
                      ) : m.isCorrect ? (
                        <span className="inline-flex items-center gap-1 text-emerald-700 font-bold">
                          <CheckCircle2 className="w-3.5 h-3.5" /> Correct
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-rose-700 font-bold">
                          <XCircle className="w-3.5 h-3.5" /> Incorrect
                        </span>
                      )}
                    </td>
                    <td className="py-2 px-2 text-nepal-slate">
                      {(m.timeTakenMs / 1000).toFixed(1)}s
                    </td>
                    <td className="py-2 pl-2">#{m.attemptNumber}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};
