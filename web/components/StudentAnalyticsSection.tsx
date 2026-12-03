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
} from 'lucide-react';
import { useAuth } from '../lib/authContext';
import { analyticsTracker } from '../lib/analytics/tracker';
import type { StudentDashboardData } from '../lib/analytics/types';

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
  const [data, setData] = useState<StudentDashboardData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [goalInput, setGoalInput] = useState<number>(150);
  const [savingGoal, setSavingGoal] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [optedOut, setOptedOut] = useState<boolean>(() => analyticsTracker.isOptedOut());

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
        await loadAnalytics();
      }
    } finally {
      setSavingGoal(false);
    }
  };

  const handleToggleConsent = async (accept: boolean) => {
    if (!user) return;
    setStatusMsg(null);
    if (accept) {
      analyticsTracker.setOptedOut(false);
      setOptedOut(false);
      try {
        const token = await user.getIdToken();
        await fetch('/api/analytics/student', {
          method: 'PATCH',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ acceptConsent: true }),
        });
        setStatusMsg('Learning analytics enabled for your student account.');
        await loadAnalytics();
      } catch {
        setError('Could not update analytics consent right now.');
      }
    } else {
      analyticsTracker.setOptedOut(true);
      setOptedOut(true);
      setStatusMsg('Optional learning analytics paused on this device.');
    }
  };

  const handleDeleteAnalytics = async () => {
    if (!user) return;
    try {
      const token = await user.getIdToken();
      const res = await fetch('/api/analytics/student', {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.ok) {
        setConfirmDelete(false);
        setStatusMsg('Your cloud learning analytics history has been deleted.');
        await loadAnalytics();
      }
    } catch {
      setError('Could not delete analytics records right now.');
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
      <div className="bg-white rounded-3xl p-6 border border-cream-200 shadow-card text-xs text-nepal-slate">
        Loading your learning analytics from Cloudflare D1...
      </div>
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
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-600 text-white text-xs font-semibold hover:bg-emerald-700 transition-colors"
            >
              <span>Enable Learning Analytics</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => void handleToggleConsent(false)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-cream-300 text-nepal-slate text-xs font-semibold hover:bg-cream-50 transition-colors"
            >
              <span>Pause Analytics</span>
            </button>
          )}
          {!confirmDelete ? (
            <button
              type="button"
              onClick={() => setConfirmDelete(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-rose-200 text-rose-700 text-xs font-semibold hover:bg-rose-50 transition-colors"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Delete My Learning Analytics</span>
            </button>
          ) : (
            <div className="flex flex-col sm:flex-row items-end sm:items-center gap-2">
              <span className="text-[11px] text-rose-800 font-medium">
                Deletes analytics history only (your login account and profile remain intact).
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleDeleteAnalytics}
                  className="px-3 py-1.5 rounded-xl bg-rose-600 text-white text-xs font-bold hover:bg-rose-700"
                >
                  Confirm Delete
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmDelete(false)}
                  className="px-3 py-1.5 rounded-xl border border-cream-300 text-xs font-semibold"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {statusMsg && (
        <div className="rounded-2xl bg-emerald-50 border border-emerald-200 px-4 py-2.5 text-xs font-semibold text-emerald-900">
          {statusMsg}
        </div>
      )}

      {/* Overview KPI Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-3xl p-5 border border-cream-200 shadow-card">
          <div className="flex items-center gap-2 text-xs font-semibold text-nepal-slate">
            <Clock className="w-4 h-4 text-sky-600" />
            <span>Active Study Time</span>
          </div>
          <p className="text-2xl font-extrabold text-nepal-navy mt-2">
            {formatDuration(ov.totalStudySeconds)}
          </p>
          <p className="text-[11px] text-nepal-slate mt-1">
            Today: {formatDuration(ov.todayStudySeconds)} · Week: {formatDuration(ov.weeklyStudySeconds)}
          </p>
        </div>

        <div className="bg-white rounded-3xl p-5 border border-cream-200 shadow-card">
          <div className="flex items-center gap-2 text-xs font-semibold text-nepal-slate">
            <Target className="w-4 h-4 text-emerald-600" />
            <span>MCQ Accuracy</span>
          </div>
          <p className="text-2xl font-extrabold text-nepal-navy mt-2">{ov.overallAccuracy}%</p>
          <p className="text-[11px] text-nepal-slate mt-1">
            {ov.totalMcqCorrect} correct / {ov.totalMcqAttempted} attempted
          </p>
        </div>

        <div className="bg-white rounded-3xl p-5 border border-cream-200 shadow-card">
          <div className="flex items-center gap-2 text-xs font-semibold text-nepal-slate">
            <Flame className="w-4 h-4 text-orange-500" />
            <span>Daily Study Streak</span>
          </div>
          <p className="text-2xl font-extrabold text-nepal-navy mt-2">{ov.currentStreak} days</p>
          <p className="text-[11px] text-nepal-slate mt-1">
            Best: {ov.longestStreak}d · Total: {ov.totalActiveDays} active days
          </p>
        </div>

        <div className="bg-white rounded-3xl p-5 border border-cream-200 shadow-card">
          <div className="flex items-center gap-2 text-xs font-semibold text-nepal-slate">
            <BookOpen className="w-4 h-4 text-violet-600" />
            <span>Lessons & Subjects</span>
          </div>
          <p className="text-2xl font-extrabold text-nepal-navy mt-2">{ov.lessonsCompleted}</p>
          <p className="text-[11px] text-nepal-slate mt-1">
            Completed across {ov.subjectsStudied} subjects
          </p>
        </div>
      </div>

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
            <span>Subject Performance</span>
          </h3>
          {data.subjectPerformance.length === 0 ? (
            <p className="text-xs text-nepal-slate">No subject activity recorded yet.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-cream-200 text-nepal-slate">
                    <th className="py-2 pr-3 font-semibold">Subject</th>
                    <th className="py-2 px-2 font-semibold">MCQs</th>
                    <th className="py-2 px-2 font-semibold">Accuracy</th>
                    <th className="py-2 pl-2 font-semibold">Time</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-cream-100">
                  {data.subjectPerformance.map((s) => (
                    <tr key={s.subjectId}>
                      <td className="py-2 pr-3 font-semibold text-nepal-navy">{s.subjectId}</td>
                      <td className="py-2 px-2">
                        {s.mcqCorrect}/{s.mcqAttempted}
                      </td>
                      <td className="py-2 px-2 font-bold text-nepal-teal">{s.accuracy}%</td>
                      <td className="py-2 pl-2 text-nepal-slate">{formatDuration(s.activeSeconds)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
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
