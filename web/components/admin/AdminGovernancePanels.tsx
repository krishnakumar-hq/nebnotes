'use client';

import React, { useState, useEffect, useCallback } from 'react';
import {
  EmailAuthProvider,
  GoogleAuthProvider,
  reauthenticateWithCredential,
  reauthenticateWithPopup,
  type User,
} from 'firebase/auth';
import {
  ALL_STAFF_ROLES,
  ROLE_METADATA,
  ROLE_PERMISSIONS,
  type Permission,
  type StaffRole,
} from '../../lib/rbac';
import {
  Users,
  ShieldCheck,
  FileCheck,
  Search,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  RefreshCw,
  UserPlus,
  UserMinus,
  Lock,
  Activity,
  ScrollText,
  Loader2,
} from 'lucide-react';

interface ReauthModalProps {
  open: boolean;
  user: User;
  onClose: () => void;
  onSuccess: () => void;
}

export function ReauthModal({ open, user, onClose, onSuccess }: ReauthModalProps) {
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!open) return null;

  const isPasswordProvider = user.providerData.some((p) => p.providerId === 'password');

  const handlePasswordReauth = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user.email) return;
    setError(null);
    setLoading(true);
    try {
      const cred = EmailAuthProvider.credential(user.email, password);
      await reauthenticateWithCredential(user, cred);
      await user.getIdToken(true);
      setPassword('');
      onSuccess();
    } catch {
      setError('Reauthentication failed. Please verify your password.');
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleReauth = async () => {
    setError(null);
    setLoading(true);
    try {
      await reauthenticateWithPopup(user, new GoogleAuthProvider());
      await user.getIdToken(true);
      onSuccess();
    } catch {
      setError('Google reauthentication was cancelled or failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white border border-slate-200 rounded-2xl max-w-md w-full p-6 space-y-4 shadow-xl">
        <div className="flex items-center space-x-2.5">
          <div className="w-9 h-9 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center">
            <Lock className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-slate-900">Confirm Identity</h3>
            <p className="text-xs text-slate-500">
              Recent reauthentication is required for this sensitive operation.
            </p>
          </div>
        </div>

        {error && (
          <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700">
            {error}
          </div>
        )}

        {isPasswordProvider ? (
          <form onSubmit={handlePasswordReauth} className="space-y-3">
            <div>
              <label htmlFor="reauth-password" className="block text-xs font-semibold text-slate-700 mb-1">
                Password for {user.email}
              </label>
              <input
                id="reauth-password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm"
                placeholder="Enter current password"
              />
            </div>
            <div className="flex items-center justify-end space-x-2 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="px-3.5 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={loading}
                className="px-4 py-2 rounded-xl bg-[#0F172A] text-white text-xs font-semibold disabled:opacity-50"
              >
                {loading ? 'Verifying...' : 'Confirm & Continue'}
              </button>
            </div>
          </form>
        ) : (
          <div className="space-y-3">
            <button
              type="button"
              onClick={handleGoogleReauth}
              disabled={loading}
              className="w-full py-2.5 px-4 rounded-xl bg-[#0F172A] text-white text-xs font-semibold disabled:opacity-50"
            >
              {loading ? 'Verifying...' : 'Reauthenticate with Google'}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="w-full py-2 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100"
            >
              Cancel
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export function AdminOverviewPanel({ user }: { user: User }) {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [dataRefreshedAt, setDataRefreshedAt] = useState<string | null>(null);
  const [stats, setStats] = useState<{
    totalStudents: number;
    bachelorsStudents: number;
    schoolStudents: number;
    activeStreakStudents: number;
    sessions7d: number;
    activeMinutes7d: number;
    pendingReviews: number;
    publishedSubmissions: number;
    publishedSchoolResources?: number;
    draftSchoolResources?: number;
    needsReviewSchoolResources?: number;
    publishedNotices?: number;
    publishedCsitResources?: number;
    draftCsitResources?: number;
    upcomingCalendarEvents?: number;
    recentAuditCount: number;
    deniedEventsCount: number;
    gradeDistribution: Array<{ grade_or_programme: string; student_count: number }>;
    recentContentChanges?: Array<{ id: string; title: string; contentType: string; status: string; updatedAt: string }>;
    recentAdminActivity?: Array<{ action: string; actorEmail: string | null; target: string | null; result: string; createdAt: string }>;
  } | null>(null);
  const [configured, setConfigured] = useState(true);

  const loadOverview = useCallback(async () => {
    setLoading(true);
    try {
      const token = await user.getIdToken();
      const res = await fetch('/api/admin/overview', {
        headers: { Authorization: `Bearer ${token}` },
        cache: 'no-store',
      });
      const data = (await res.json().catch(() => null)) as {
        configured?: boolean;
        stats?: typeof stats;
        dataRefreshedAt?: string;
      } | null;
      if (res.ok && data) {
        setError(null);
        setConfigured(Boolean(data.configured));
        setStats(data.stats ?? null);
        setDataRefreshedAt(data.dataRefreshedAt || null);
      } else {
        setError('The analytics data refresh failed. Retry to check the current database status.');
      }
    } catch {
      setError('Unable to reach the analytics service. Check your connection and retry.');
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    void loadOverview();
  }, [loadOverview]);

  if (loading) {
    return (
      <div className="p-8 text-center text-xs text-slate-500 flex items-center justify-center space-x-2">
        <Loader2 className="w-4 h-4 animate-spin" />
        <span>Loading institutional overview...</span>
      </div>
    );
  }

  if (!configured || !stats) {
    return (
      <div className="space-y-3 p-6 rounded-2xl bg-amber-50 border border-amber-200 text-xs text-amber-800" role="alert">
        <p>{error || 'D1 analytics database binding is not active in this environment. Overview metrics will appear once connected.'}</p>
        <button type="button" onClick={loadOverview} className="rounded-lg border border-amber-300 px-3 py-2 font-semibold hover:bg-amber-100">Retry refresh</button>
      </div>
    );
  }

  const cards = [
    { label: 'Published School Resources', value: stats.publishedSchoolResources ?? 0, icon: CheckCircle2, tone: 'bg-[#F0FDF4] border-[#BBF7D0]' },
    { label: 'Draft School Resources', value: stats.draftSchoolResources ?? 0, icon: FileCheck, tone: 'bg-[#FFFBEB] border-[#FDE68A]' },
    { label: 'Resources Awaiting Review', value: stats.pendingReviews, icon: AlertTriangle, tone: 'bg-[#EFF6FF] border-[#BFDBFE]' },
    { label: 'Published CSIT Resources', value: stats.publishedCsitResources ?? 0, icon: ShieldCheck, tone: 'bg-[#F8FAFC] border-[#E2E8F0]' },
    { label: 'Draft CSIT Resources', value: stats.draftCsitResources ?? 0, icon: FileCheck, tone: 'bg-white border-[#E5E5EA]' },
    { label: 'Published Notices', value: stats.publishedNotices ?? 0, icon: Activity, tone: 'bg-white border-[#E5E5EA]' },
    { label: 'Upcoming Calendar Events', value: stats.upcomingCalendarEvents ?? 0, icon: Activity, tone: 'bg-white border-[#E5E5EA]' },
    { label: 'Registered Students (D1)', value: stats.totalStudents, icon: Users, tone: 'bg-white border-[#E5E5EA]' },
  ];

  const recentChanges = stats.recentContentChanges ?? [];
  const recentActivity = stats.recentAdminActivity ?? [];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold text-[#1D1D1F]">Institutional &amp; Content Overview</h2>
          <p className="text-xs text-[#6E6E73]">Real operational metrics from Cloudflare D1 content, calendar, and analytics tables.</p>
        </div>
        <button
          type="button"
          onClick={loadOverview}
          className="inline-flex items-center space-x-1.5 px-3.5 py-2 rounded-full border border-[#D2D2D7] bg-white text-xs font-semibold text-[#1D1D1F] hover:bg-[#F5F5F7]"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>{loading ? 'Refreshing…' : 'Refresh'}</span>
        </button>
      </div>
      {error && <p role="alert" className="rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs text-rose-800">{error}</p>}
      {dataRefreshedAt && <p className="text-[11px] text-[#6E6E73]">Last successful data refresh: {new Date(dataRefreshedAt).toLocaleString()} • Source: Cloudflare D1</p>}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {cards.map((c) => {
          const Icon = c.icon;
          return (
            <div key={c.label} className={`p-5 rounded-2xl border space-y-2 transition-shadow hover:shadow-sm ${c.tone}`}>
              <div className="flex items-center justify-between text-[#6E6E73]">
                <span className="text-[11px] font-semibold uppercase tracking-wider">{c.label}</span>
                <Icon className="w-4 h-4 text-[#6E6E73]" />
              </div>
              <div className="text-2xl font-bold tabular-nums text-[#1D1D1F]">{c.value.toLocaleString()}</div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="p-5 rounded-2xl bg-white border border-[#E5E5EA] space-y-3">
          <h3 className="text-sm font-bold text-[#1D1D1F]">Recent Content Changes</h3>
          {recentChanges.length === 0 ? (
            <p className="text-xs text-[#6E6E73] py-4 text-center rounded-xl bg-[#F5F5F7]">No managed content changes recorded in D1 yet.</p>
          ) : (
            <ul className="divide-y divide-[#E5E5EA] text-xs">
              {recentChanges.map((item) => (
                <li key={item.id} className="py-2.5 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <div className="font-semibold text-[#1D1D1F] truncate">{item.title}</div>
                    <div className="text-[11px] text-[#6E6E73] capitalize">{item.contentType.replace('_', ' ')} • {new Date(item.updatedAt).toLocaleDateString()}</div>
                  </div>
                  <span className="shrink-0 rounded-full bg-[#F5F5F7] border border-[#E5E5EA] px-2.5 py-0.5 text-[11px] font-semibold text-[#1D1D1F] capitalize">{item.status.replace('_', ' ')}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="p-5 rounded-2xl bg-white border border-[#E5E5EA] space-y-3">
          <h3 className="text-sm font-bold text-[#1D1D1F]">Recent Administrator Activity</h3>
          {recentActivity.length === 0 ? (
            <p className="text-xs text-[#6E6E73] py-4 text-center rounded-xl bg-[#F5F5F7]">No recent security or administration audit events recorded.</p>
          ) : (
            <ul className="divide-y divide-[#E5E5EA] text-xs">
              {recentActivity.map((ev, idx) => (
                <li key={`${ev.action}-${ev.createdAt}-${idx}`} className="py-2.5 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <div className="font-semibold text-[#1D1D1F] truncate">{ev.action}</div>
                    <div className="text-[11px] text-[#6E6E73] truncate">{ev.actorEmail || 'System'} • {new Date(ev.createdAt).toLocaleString()}</div>
                  </div>
                  <span className={`shrink-0 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${ev.result === 'denied' ? 'bg-rose-50 text-rose-700 border border-rose-200' : 'bg-emerald-50 text-emerald-700 border border-emerald-200'}`}>{ev.result}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {stats.gradeDistribution.length > 0 && (
        <div className="p-5 rounded-2xl bg-white border border-[#E5E5EA] space-y-3">
          <h3 className="text-sm font-bold text-[#1D1D1F]">Grade &amp; Programme Distribution</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
            {stats.gradeDistribution.map((g) => (
              <div key={g.grade_or_programme} className="p-3 rounded-xl bg-[#F5F5F7] border border-[#E5E5EA]">
                <div className="text-xs font-semibold text-[#6E6E73] truncate">{g.grade_or_programme}</div>
                <div className="text-lg font-bold tabular-nums text-[#1D1D1F] mt-0.5">{g.student_count}</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

type DataSourceSnapshot = {
  verificationStatus: string;
  lastSuccessfulVerificationAt: string | null;
  checkedAt: string;
  checks: Array<{ id: string; source: string; status: string; detail: string; checkedAt: string; recordCount?: number; latestUpdate?: string | null }>;
  pendingChanges?: { managedContentDrafts: number | null; editorialSubmissions: number };
  latestManagedContentUpdate?: string | null;
};

export function AdminDataSourcesPanel({ user }: { user: User }) {
  const [snapshot, setSnapshot] = useState<DataSourceSnapshot | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refreshAll = useCallback(async () => {
    setLoading(true); setError(null);
    try {
      const token = await user.getIdToken();
      const headers = { Authorization: `Bearer ${token}` };
      const [sourcesRes, overviewRes] = await Promise.all([
        fetch('/api/admin/data-sources', { headers, cache: 'no-store' }),
        fetch('/api/admin/overview', { headers, cache: 'no-store' }),
      ]);
      const [sources, overview] = await Promise.all([
        sourcesRes.json().catch(() => null), overviewRes.json().catch(() => null),
      ]) as [DataSourceSnapshot | null, { configured?: boolean } | null];
      if (!sourcesRes.ok || !sources) throw new Error((sources as { error?: string } | null)?.error || `Data source check failed (HTTP ${sourcesRes.status}).`);
      setSnapshot(sources);
      if (!overviewRes.ok || !overview?.configured) setError('Source checks completed, but the analytics overview is unavailable.');
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Could not refresh administrator data sources.');
    } finally { setLoading(false); }
  }, [user]);

  useEffect(() => { void refreshAll(); }, [refreshAll]);

  const stateStyle = (status: string) => status === 'available'
    ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
    : status === 'degraded'
      ? 'border-amber-200 bg-amber-50 text-amber-900'
      : 'border-rose-200 bg-rose-50 text-rose-800';

  return (
    <section aria-labelledby="admin-data-sources-title" className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 id="admin-data-sources-title" className="text-base font-bold text-slate-900">Service &amp; content verification</h2>
          <p className="mt-1 text-xs text-slate-600">Checks run when this administration dashboard opens. Authentication and data-source availability are tracked separately.</p>
          <p className="mt-1 text-[11px] text-slate-500">Last successful all-source verification: {snapshot?.lastSuccessfulVerificationAt ? new Date(snapshot.lastSuccessfulVerificationAt).toLocaleString() : 'None recorded'}</p>
          {snapshot?.latestManagedContentUpdate && <p className="mt-1 text-[11px] text-slate-500">Latest managed content modification: {new Date(snapshot.latestManagedContentUpdate).toLocaleString()}</p>}
        </div>
        <button type="button" onClick={() => void refreshAll()} disabled={loading} className="rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white disabled:opacity-50">{loading ? 'Checking…' : 'Refresh All'}</button>
      </div>
      {error && <p role="alert" className="rounded-xl border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-900">{error}</p>}
      {snapshot && <>
        <p className={`inline-flex rounded-full border px-3 py-1 text-xs font-semibold ${stateStyle(snapshot.verificationStatus)}`}>Current status: {snapshot.verificationStatus}</p>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {snapshot.checks.map((check) => <article key={check.id} className={`rounded-xl border p-3 ${stateStyle(check.status)}`}>
            <div className="flex items-center justify-between gap-2"><h3 className="text-xs font-bold">{check.source}</h3><span className="text-[10px] font-bold uppercase">{check.status}</span></div>
            <p className="mt-1.5 text-[11px] leading-relaxed">{check.detail}</p>
            {check.recordCount !== undefined && <p className="mt-1 text-[10px]">Records: {check.recordCount}</p>}
            <p className="mt-1 text-[10px] opacity-80">Checked {new Date(check.checkedAt).toLocaleTimeString()}</p>
          </article>)}
        </div>
        <div className="flex flex-wrap gap-x-5 gap-y-1 border-t border-slate-200 pt-3 text-[11px] text-slate-600">
          <span>Pending editorial submissions: {snapshot.pendingChanges?.editorialSubmissions ?? 'Unavailable'}</span>
          <span>Managed drafts: {snapshot.pendingChanges?.managedContentDrafts ?? 'Unavailable'}</span>
        </div>
      </>}
      {loading && !snapshot && <p role="status" className="text-xs text-slate-500">Checking authentication, databases, and content sources…</p>}
    </section>
  );
}

export function StudentManagementPanel({
  user,
  canSupport,
}: {
  user: User;
  canSupport: boolean;
}) {
  const [query, setQuery] = useState('');
  const [level, setLevel] = useState('');
  const [students, setStudents] = useState<Array<Record<string, unknown>>>([]);
  const [loading, setLoading] = useState(true);
  const [notice, setNotice] = useState<string | null>(null);

  const loadStudents = useCallback(async () => {
    setLoading(true);
    try {
      const token = await user.getIdToken();
      const params = new URLSearchParams();
      if (query.trim()) params.set('q', query.trim());
      if (level) params.set('level', level);
      const res = await fetch(`/api/admin/students?${params.toString()}`, {
        headers: { Authorization: `Bearer ${token}` },
        cache: 'no-store',
      });
      const data = (await res.json().catch(() => null)) as {
        students?: Array<Record<string, unknown>>;
      } | null;
      if (res.ok && data?.students) {
        setStudents(data.students);
      }
    } finally {
      setLoading(false);
    }
  }, [user, query, level]);

  useEffect(() => {
    void loadStudents();
  }, [loadStudents]);

  const handleSupportAction = async (studentKey: string, action: 'reset_goals' | 'disable_leaderboard') => {
    setNotice(null);
    const token = await user.getIdToken();
    const res = await fetch('/api/admin/students', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ studentKey, action }),
    });
    if (res.ok) {
      setNotice(`Support action (${action}) completed for ${studentKey}.`);
      void loadStudents();
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold text-slate-900">Student Management</h2>
          <p className="text-xs text-slate-500">
            Privacy-minimized student directory using pseudonymized keys.
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search key or grade..."
              className="pl-8 pr-3 py-1.5 rounded-xl border border-slate-300 text-xs"
            />
          </div>
          <select
            value={level}
            onChange={(e) => setLevel(e.target.value)}
            className="px-3 py-1.5 rounded-xl border border-slate-300 text-xs bg-white"
          >
            <option value="">All Levels</option>
            <option value="school">School (6–12)</option>
            <option value="bachelors">Bachelor&apos;s (CSIT)</option>
          </select>
        </div>
      </div>

      {notice && (
        <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-800">
          {notice}
        </div>
      )}

      <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 border-b border-slate-200 text-slate-600">
              <tr>
                <th className="px-4 py-3 font-semibold">Student Key</th>
                <th className="px-4 py-3 font-semibold">Track</th>
                <th className="px-4 py-3 font-semibold">Grade / Programme</th>
                <th className="px-4 py-3 font-semibold">Streak</th>
                <th className="px-4 py-3 font-semibold">Last Active</th>
                {canSupport && <th className="px-4 py-3 font-semibold">Support</th>}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {loading ? (
                <tr>
                  <td colSpan={canSupport ? 6 : 5} className="px-4 py-8 text-center text-slate-400">
                    Loading student records...
                  </td>
                </tr>
              ) : students.length === 0 ? (
                <tr>
                  <td colSpan={canSupport ? 6 : 5} className="px-4 py-8 text-center text-slate-400">
                    No matching student records found.
                  </td>
                </tr>
              ) : (
                students.map((s) => {
                  const key = String(s.student_key || '');
                  return (
                    <tr key={key} className="hover:bg-slate-50/70">
                      <td className="px-4 py-3 font-mono text-[11px] text-slate-700">{key}</td>
                      <td className="px-4 py-3 capitalize">{String(s.education_level || '—')}</td>
                      <td className="px-4 py-3">
                        {String(s.grade_or_programme || '—')}
                        {s.semester ? ` (Sem ${s.semester})` : ''}
                      </td>
                      <td className="px-4 py-3">{Number(s.current_streak || 0)} days</td>
                      <td className="px-4 py-3 text-slate-500">{String(s.last_study_date || '—')}</td>
                      {canSupport && (
                        <td className="px-4 py-3 space-x-2">
                          <button
                            type="button"
                            onClick={() => handleSupportAction(key, 'reset_goals')}
                            className="text-[11px] font-semibold text-slate-700 hover:text-slate-900 underline"
                          >
                            Reset Goals
                          </button>
                          <button
                            type="button"
                            onClick={() => handleSupportAction(key, 'disable_leaderboard')}
                            className="text-[11px] font-semibold text-amber-700 hover:text-amber-900 underline"
                          >
                            Opt-Out Leaderboard
                          </button>
                        </td>
                      )}
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export function AdminRoleManagementPanel({
  user,
  canManage,
  onRequireReauth,
}: {
  user: User;
  canManage: boolean;
  onRequireReauth: (retry: () => void) => void;
}) {
  const [staff, setStaff] = useState<Array<Record<string, unknown>>>([]);
  const [history, setHistory] = useState<Array<Record<string, unknown>>>([]);
  const [migrationRequired, setMigrationRequired] = useState(false);
  const [loading, setLoading] = useState(true);
  const [uidInput, setUidInput] = useState('');
  const [emailInput, setEmailInput] = useState('');
  const [nameInput, setNameInput] = useState('');
  const [roleInput, setRoleInput] = useState<StaffRole>('CONTENT_EDITOR');
  const [reasonInput, setReasonInput] = useState('');
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const loadRoles = useCallback(async () => {
    setLoading(true);
    try {
      const token = await user.getIdToken();
      const res = await fetch('/api/admin/roles', {
        headers: { Authorization: `Bearer ${token}` },
        cache: 'no-store',
      });
      const data = (await res.json().catch(() => null)) as {
        staff?: Array<Record<string, unknown>>;
        history?: Array<Record<string, unknown>>;
        migrationRequired?: boolean;
      } | null;
      if (res.ok && data) {
        setStaff(data.staff ?? []);
        setHistory(data.history ?? []);
        setMigrationRequired(Boolean(data.migrationRequired));
      }
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    void loadRoles();
  }, [loadRoles]);

  const submitAssign = async () => {
    setError(null);
    setMessage(null);
    const token = await user.getIdToken();
    const res = await fetch('/api/admin/roles', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        uid: uidInput.trim(),
        email: emailInput.trim(),
        displayName: nameInput.trim() || undefined,
        role: roleInput,
        reason: reasonInput.trim() || undefined,
      }),
    });
    const data = (await res.json().catch(() => null)) as { code?: string; error?: string } | null;
    if (res.status === 403 && data?.code === 'REAUTH_REQUIRED') {
      onRequireReauth(() => void submitAssign());
      return;
    }
    if (!res.ok) {
      setError(data?.error || 'Failed to assign staff role.');
      return;
    }
    setMessage(`Role ${roleInput} assigned to ${emailInput.trim()}.`);
    setUidInput('');
    setEmailInput('');
    setNameInput('');
    setReasonInput('');
    void loadRoles();
  };

  const handleRevoke = async (targetUid: string) => {
    setError(null);
    setMessage(null);
    const token = await user.getIdToken();
    const res = await fetch(`/api/admin/roles?uid=${encodeURIComponent(targetUid)}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });
    const data = (await res.json().catch(() => null)) as { code?: string; error?: string } | null;
    if (res.status === 403 && data?.code === 'REAUTH_REQUIRED') {
      onRequireReauth(() => void handleRevoke(targetUid));
      return;
    }
    if (!res.ok) {
      setError(data?.error || 'Failed to revoke role.');
      return;
    }
    setMessage(`Revoked staff access for ${targetUid}.`);
    void loadRoles();
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-bold text-slate-900">Administrator &amp; Staff Governance</h2>
        <p className="text-xs text-slate-500">
          Server-controlled staff role registry. The primary Super Administrator is protected against revocation or downgrade.
        </p>
      </div>

      {migrationRequired && (
        <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-800">
          D1 migration <code className="font-mono">0004_rbac_and_audit_logs.sql</code> has not been applied yet. Primary Super Admin fallback remains active.
        </div>
      )}

      {error && (
        <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700">{error}</div>
      )}
      {message && (
        <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-800">{message}</div>
      )}

      {canManage && (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            void submitAssign();
          }}
          className="p-5 rounded-2xl bg-white border border-slate-200 space-y-4"
        >
          <div className="flex items-center space-x-2 text-sm font-bold text-slate-900">
            <UserPlus className="w-4 h-4 text-emerald-600" />
            <span>Assign or Update Staff Role</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            <input
              type="text"
              required
              value={uidInput}
              onChange={(e) => setUidInput(e.target.value)}
              placeholder="Firebase UID"
              className="px-3 py-2 rounded-xl border border-slate-300 text-xs"
            />
            <input
              type="email"
              required
              value={emailInput}
              onChange={(e) => setEmailInput(e.target.value)}
              placeholder="Staff Email"
              className="px-3 py-2 rounded-xl border border-slate-300 text-xs"
            />
            <input
              type="text"
              value={nameInput}
              onChange={(e) => setNameInput(e.target.value)}
              placeholder="Display Name (optional)"
              className="px-3 py-2 rounded-xl border border-slate-300 text-xs"
            />
            <select
              value={roleInput}
              onChange={(e) => setRoleInput(e.target.value as StaffRole)}
              className="px-3 py-2 rounded-xl border border-slate-300 text-xs bg-white"
            >
              {ALL_STAFF_ROLES.map((r) => (
                <option key={r} value={r}>
                  {ROLE_METADATA[r].label} ({r})
                </option>
              ))}
            </select>
            <input
              type="text"
              value={reasonInput}
              onChange={(e) => setReasonInput(e.target.value)}
              placeholder="Assignment reason / note"
              className="px-3 py-2 rounded-xl border border-slate-300 text-xs sm:col-span-2"
            />
          </div>
          <button
            type="submit"
            className="px-4 py-2 rounded-xl bg-[#0F172A] hover:bg-[#1E293B] text-white text-xs font-semibold"
          >
            Save Staff Role
          </button>
        </form>
      )}

      <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 border-b border-slate-200 text-slate-600">
              <tr>
                <th className="px-4 py-3 font-semibold">Staff Member</th>
                <th className="px-4 py-3 font-semibold">Assigned Role</th>
                <th className="px-4 py-3 font-semibold">Status</th>
                <th className="px-4 py-3 font-semibold">Permissions</th>
                {canManage && <th className="px-4 py-3 font-semibold">Action</th>}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {loading ? (
                <tr>
                  <td colSpan={canManage ? 5 : 4} className="px-4 py-6 text-center text-slate-400">
                    Loading staff directory...
                  </td>
                </tr>
              ) : (
                staff.map((row) => {
                  const uid = String(row.uid || '');
                  const role = String(row.role || '') as StaffRole;
                  const status = String(row.status || 'active');
                  const isPrimary = Boolean(row.isPrimarySuperAdmin);
                  const perms: Permission[] = ROLE_PERMISSIONS[role] ? [...ROLE_PERMISSIONS[role]] : [];
                  return (
                    <tr key={uid}>
                      <td className="px-4 py-3">
                        <div className="font-semibold text-slate-900">{String(row.email || '')}</div>
                        <div className="text-[11px] font-mono text-slate-500">{uid}</div>
                      </td>
                      <td className="px-4 py-3">
                        <span className="inline-flex px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-slate-100 text-slate-800">
                          {role}
                        </span>
                        {isPrimary && (
                          <span className="ml-1.5 inline-flex px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
                            Protected Primary
                          </span>
                        )}
                      </td>
                      <td className="px-4 py-3">
                        <span
                          className={`inline-flex px-2 py-0.5 rounded-full text-[11px] font-semibold ${
                            status === 'active'
                              ? 'bg-emerald-50 text-emerald-700'
                              : 'bg-red-50 text-red-700'
                          }`}
                        >
                          {status}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-[11px] text-slate-500 max-w-xs truncate">
                        {perms.length} permissions ({perms.slice(0, 3).join(', ')}
                        {perms.length > 3 ? '…' : ''})
                      </td>
                      {canManage && (
                        <td className="px-4 py-3">
                          {!isPrimary && status === 'active' ? (
                            <button
                              type="button"
                              onClick={() => void handleRevoke(uid)}
                              className="inline-flex items-center space-x-1 text-red-600 hover:text-red-800 font-semibold"
                            >
                              <UserMinus className="w-3.5 h-3.5" />
                              <span>Revoke</span>
                            </button>
                          ) : (
                            <span className="text-slate-400">—</span>
                          )}
                        </td>
                      )}
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {history.length > 0 && (
        <div className="p-5 rounded-2xl bg-white border border-slate-200 space-y-3">
          <h3 className="text-sm font-bold text-slate-900">Recent Role Assignment History</h3>
          <div className="space-y-2 max-h-60 overflow-y-auto">
            {history.map((h) => (
              <div key={String(h.id)} className="text-xs p-2.5 rounded-xl bg-slate-50 flex items-center justify-between">
                <span>
                  <strong>{String(h.action)}</strong> — {String(h.target_email)} ({String(h.new_role)})
                </span>
                <span className="text-[11px] text-slate-500">{String(h.created_at).slice(0, 19)}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export function SecurityAuditLogsPanel({ user }: { user: User }) {
  const [logs, setLogs] = useState<Array<Record<string, unknown>>>([]);
  const [resultFilter, setResultFilter] = useState('');
  const [loading, setLoading] = useState(true);

  const loadLogs = useCallback(async () => {
    setLoading(true);
    try {
      const token = await user.getIdToken();
      const qs = resultFilter ? `?result=${encodeURIComponent(resultFilter)}` : '';
      const res = await fetch(`/api/admin/audit-logs${qs}`, {
        headers: { Authorization: `Bearer ${token}` },
        cache: 'no-store',
      });
      const data = (await res.json().catch(() => null)) as { logs?: Array<Record<string, unknown>> } | null;
      if (res.ok && data?.logs) {
        setLogs(data.logs);
      }
    } finally {
      setLoading(false);
    }
  }, [user, resultFilter]);

  useEffect(() => {
    void loadLogs();
  }, [loadLogs]);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold text-slate-900">Security &amp; Audit Logs</h2>
          <p className="text-xs text-slate-500">
            Append-only server audit trail of administrative and security events.
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <select
            value={resultFilter}
            onChange={(e) => setResultFilter(e.target.value)}
            className="px-3 py-1.5 rounded-xl border border-slate-300 text-xs bg-white"
          >
            <option value="">All Results</option>
            <option value="success">Success</option>
            <option value="denied">Denied</option>
            <option value="error">Error</option>
          </select>
          <button
            type="button"
            onClick={loadLogs}
            className="px-3 py-1.5 rounded-xl border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50"
          >
            Refresh
          </button>
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 border-b border-slate-200 text-slate-600">
              <tr>
                <th className="px-4 py-3 font-semibold">Timestamp</th>
                <th className="px-4 py-3 font-semibold">Actor Role</th>
                <th className="px-4 py-3 font-semibold">Action</th>
                <th className="px-4 py-3 font-semibold">Target</th>
                <th className="px-4 py-3 font-semibold">Result</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {loading ? (
                <tr>
                  <td colSpan={5} className="px-4 py-8 text-center text-slate-400">
                    Loading audit logs...
                  </td>
                </tr>
              ) : logs.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-4 py-8 text-center text-slate-400">
                    No audit events recorded yet.
                  </td>
                </tr>
              ) : (
                logs.map((log) => (
                  <tr key={String(log.id)}>
                    <td className="px-4 py-2.5 text-[11px] text-slate-500 whitespace-nowrap">
                      {String(log.created_at || '').replace('T', ' ').slice(0, 19)}
                    </td>
                    <td className="px-4 py-2.5 font-semibold text-slate-800">{String(log.actor_role)}</td>
                    <td className="px-4 py-2.5 font-mono text-[11px] text-slate-700">{String(log.action)}</td>
                    <td className="px-4 py-2.5 text-slate-600">{String(log.target_resource)}</td>
                    <td className="px-4 py-2.5">
                      <span
                        className={`inline-flex px-2 py-0.5 rounded-full text-[11px] font-semibold ${
                          log.result === 'success'
                            ? 'bg-emerald-50 text-emerald-700'
                            : log.result === 'denied'
                            ? 'bg-red-50 text-red-700'
                            : 'bg-amber-50 text-amber-700'
                        }`}
                      >
                        {String(log.result)}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export function EditorialReviewQueuePanel({
  user,
  canCreate,
  canReview,
  canPublish,
}: {
  user: User;
  canCreate: boolean;
  canReview: boolean;
  canPublish: boolean;
}) {
  const [submissions, setSubmissions] = useState<Array<Record<string, unknown>>>([]);
  const [loading, setLoading] = useState(true);
  const [title, setTitle] = useState('');
  const [level, setLevel] = useState<'school' | 'bachelors'>('school');
  const [subject, setSubject] = useState('');
  const [notice, setNotice] = useState<string | null>(null);

  const loadQueue = useCallback(async () => {
    setLoading(true);
    try {
      const token = await user.getIdToken();
      const res = await fetch('/api/admin/content-reviews', {
        headers: { Authorization: `Bearer ${token}` },
        cache: 'no-store',
      });
      const data = (await res.json().catch(() => null)) as {
        submissions?: Array<Record<string, unknown>>;
      } | null;
      if (res.ok && data?.submissions) {
        setSubmissions(data.submissions);
      }
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    void loadQueue();
  }, [loadQueue]);

  const handleSubmitDraft = async (e: React.FormEvent) => {
    e.preventDefault();
    setNotice(null);
    const token = await user.getIdToken();
    const res = await fetch('/api/admin/content-reviews', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        action: 'submit',
        title,
        educationLevel: level,
        subjectOrCourse: subject,
        resourceType: 'notes',
      }),
    });
    if (res.ok) {
      setTitle('');
      setSubject('');
      setNotice('Submission added to editorial review queue.');
      void loadQueue();
    }
  };

  const handleReviewAction = async (
    id: string,
    status: 'approved' | 'rejected' | 'revision_requested' | 'published'
  ) => {
    setNotice(null);
    const token = await user.getIdToken();
    const res = await fetch('/api/admin/content-reviews', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ action: 'review', id, status }),
    });
    if (res.ok) {
      setNotice(`Submission updated to ${status}.`);
      void loadQueue();
    }
  };

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-lg font-bold text-slate-900">Editorial Review Queue</h2>
        <p className="text-xs text-slate-500">
          Separation of duties: editors submit drafts, reviewers approve/request revisions, and publishers release.
        </p>
      </div>

      {notice && (
        <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-800">
          {notice}
        </div>
      )}

      {canCreate && (
        <form onSubmit={handleSubmitDraft} className="p-4 rounded-2xl bg-white border border-slate-200 grid grid-cols-1 sm:grid-cols-4 gap-3">
          <input
            type="text"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Content title"
            className="px-3 py-2 rounded-xl border border-slate-300 text-xs sm:col-span-2"
          />
          <select
            value={level}
            onChange={(e) => setLevel(e.target.value as 'school' | 'bachelors')}
            className="px-3 py-2 rounded-xl border border-slate-300 text-xs bg-white"
          >
            <option value="school">School (6–12)</option>
            <option value="bachelors">Bachelor&apos;s (CSIT)</option>
          </select>
          <div className="flex space-x-2">
            <input
              type="text"
              required
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="Subject / Course"
              className="px-3 py-2 rounded-xl border border-slate-300 text-xs w-full"
            />
            <button
              type="submit"
              className="px-3.5 py-2 rounded-xl bg-[#0F172A] text-white text-xs font-semibold shrink-0"
            >
              Submit
            </button>
          </div>
        </form>
      )}

      <div className="bg-white border border-slate-200 rounded-2xl divide-y divide-slate-100">
        {loading ? (
          <div className="p-6 text-center text-xs text-slate-400">Loading review queue...</div>
        ) : submissions.length === 0 ? (
          <div className="p-6 text-center text-xs text-slate-400 flex items-center justify-center space-x-2">
            <ScrollText className="w-4 h-4" />
            <span>No submissions in queue yet.</span>
          </div>
        ) : (
          submissions.map((sub) => {
            const id = String(sub.id);
            const status = String(sub.status);
            return (
              <div key={id} className="p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <div>
                  <div className="text-sm font-semibold text-slate-900">{String(sub.title)}</div>
                  <div className="text-xs text-slate-500">
                    {String(sub.education_level)} • {String(sub.subject_or_course)} • Status:{' '}
                    <span className="font-semibold text-slate-700">{status}</span>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  {canReview && (
                    <>
                      <button
                        type="button"
                        onClick={() => void handleReviewAction(id, 'approved')}
                        className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-700 text-xs font-semibold hover:bg-emerald-100"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Approve</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => void handleReviewAction(id, 'revision_requested')}
                        className="px-2.5 py-1 rounded-lg bg-amber-50 text-amber-700 text-xs font-semibold hover:bg-amber-100"
                      >
                        Revise
                      </button>
                      <button
                        type="button"
                        onClick={() => void handleReviewAction(id, 'rejected')}
                        className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-lg bg-red-50 text-red-700 text-xs font-semibold hover:bg-red-100"
                      >
                        <XCircle className="w-3.5 h-3.5" />
                        <span>Reject</span>
                      </button>
                    </>
                  )}
                  {canPublish && status === 'approved' && (
                    <button
                      type="button"
                      onClick={() => void handleReviewAction(id, 'published')}
                      className="px-2.5 py-1 rounded-lg bg-[#0F172A] text-white text-xs font-semibold"
                    >
                      Publish
                    </button>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
