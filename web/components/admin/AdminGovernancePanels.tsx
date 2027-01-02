'use client';

import React, { useState, useEffect, useCallback, useRef } from 'react';
import {
  type User,
} from 'firebase/auth';
import Link from 'next/link';
import {
  obtainOperationReauthProof,
  userHasPasswordCredential,
  userHasGoogleCredential,
  type ReauthOperationBinding,
} from '../../lib/adminReauthClient';
import { StudentSupportCentre } from './StudentSupportCentre';
import {
  ALL_STAFF_ROLES,
  ROLE_METADATA,
  ROLE_PERMISSIONS,
  type Permission,
  type StaffRole,
} from '../../lib/rbac';
import {
  EmptyState,
  ErrorState,
  SkeletonDashboard,
} from '../ui/states';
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
  Eye,
  EyeOff,
  Chrome,
} from 'lucide-react';

interface ReauthModalProps {
  open: boolean;
  user: User;
  actionLabel?: string;
  impactWarning?: string;
  requireSecondConfirmation?: boolean;
  reauthBinding?: ReauthOperationBinding;
  onClose: () => void;
  onSuccess: (proofToken?: string) => void;
}

export function ReauthModal({
  open,
  user,
  actionLabel,
  impactWarning,
  requireSecondConfirmation = false,
  reauthBinding,
  onClose,
  onSuccess,
}: ReauthModalProps) {
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [secondConfirmed, setSecondConfirmed] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!open) return null;

  const isPasswordProvider = userHasPasswordCredential(user);
  const isGoogleProvider = userHasGoogleCredential(user);
  const blockedByConfirm = requireSecondConfirmation && !secondConfirmed;

  const handleClose = () => {
    setPassword('');
    setShowPassword(false);
    setSecondConfirmed(false);
    setError(null);
    onClose();
  };

  const handlePasswordReauth = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user.email || blockedByConfirm || !isPasswordProvider) return;
    setError(null);
    setLoading(true);
    try {
      if (!reauthBinding) throw new Error('This change has no exact resource binding. No proof was issued.');
      const proofToken = await obtainOperationReauthProof(user, password, reauthBinding);
      setPassword('');
      setShowPassword(false);
      setSecondConfirmed(false);
      onSuccess(proofToken);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : '';
      if (/expired/i.test(msg)) {
        setError('Verification challenge expired. Please reauthenticate with your linked provider and retry.');
      } else if (/password credential/i.test(msg)) {
        setError(msg);
      } else {
        setError('Current-password verification failed. Please check your password and try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleReauth = async () => {
    if (blockedByConfirm || !isGoogleProvider) return;
    setError(null);
    setLoading(true);
    try {
      if (!reauthBinding) throw new Error('This change has no exact resource binding. No proof was issued.');
      const proofToken = await obtainOperationReauthProof(user, '', reauthBinding);
      setPassword('');
      setSecondConfirmed(false);
      onSuccess(proofToken);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Google reauthentication failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-labelledby="reauth-modal-title">
      <div className="bg-white border border-[#E5E5EA] rounded-2xl max-w-md w-full p-6 space-y-4 shadow-2xl">
        <div className="flex items-start space-x-3">
          <div className="w-10 h-10 rounded-xl bg-[#E8F5E9] text-[#2E7D32] flex items-center justify-center shrink-0">
            <Lock className="w-5 h-5" />
          </div>
          <div>
            <h3 id="reauth-modal-title" className="text-sm font-bold text-[#1D1D1F]">
              Fresh Administrator Authentication Required
            </h3>
            <p className="text-xs text-[#6E6E73] mt-0.5">
              {actionLabel
                ? `Confirm your identity to execute: ${actionLabel}`
                : 'Fresh credential verification is required before committing persistent changes.'}
            </p>
          </div>
        </div>

        {impactWarning && (
          <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900 leading-relaxed">
            <strong className="font-semibold">Impact Notice:</strong> {impactWarning}
          </div>
        )}

        {requireSecondConfirmation && (
          <label className="flex items-start gap-2.5 p-3 rounded-xl bg-red-50/70 border border-red-200 text-xs text-red-900 cursor-pointer">
            <input
              type="checkbox"
              checked={secondConfirmed}
              onChange={(e) => setSecondConfirmed(e.target.checked)}
              className="mt-0.5 rounded border-red-300 text-red-600 focus:ring-red-500"
            />
            <span>I understand the impact of this high-risk action and want to proceed.</span>
          </label>
        )}

        {error && (
          <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700">
            {error}
          </div>
        )}

        {isPasswordProvider ? (
          <form onSubmit={handlePasswordReauth} className="space-y-3">
            <div>
              <label htmlFor="reauth-password" className="block text-xs font-semibold text-[#1D1D1F] mb-1">
                Current Password for {user.email}
              </label>
              <div className="relative">
                <input
                  id="reauth-password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  autoFocus
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-3.5 pr-10 py-2 rounded-xl border border-[#D2D2D7] text-sm focus:outline-none focus:border-[#2E7D32]"
                  placeholder="Enter current password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#6E6E73] hover:text-[#1D1D1F]"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>
            <div className="flex items-center justify-between text-[11px] text-[#6E6E73]">
              <span>Single-use proof bound to this operation.</span>
              <Link href="/admin/profile#password-security" className="text-[#2E7D32] font-semibold hover:underline">
                Reset / manage password
              </Link>
            </div>
            <div className="flex items-center justify-end space-x-2 pt-2">
              <button type="button" onClick={handleClose} className="px-3.5 py-2 rounded-xl text-xs font-semibold text-[#6E6E73] hover:bg-[#F5F5F7]">Cancel</button>
              <button type="submit" disabled={loading || blockedByConfirm || !password} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#2E7D32] hover:bg-[#256628] text-white text-xs font-semibold disabled:opacity-50">
                {loading && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                <span>{loading ? 'Verifying password...' : 'Confirm & Execute'}</span>
              </button>
            </div>
          </form>
        ) : isGoogleProvider ? (
          <div className="space-y-3">
            <p className="text-xs text-[#6E6E73]">Continue with your linked Google account. Firebase will verify the provider again before this one-use operation proof is issued.</p>
            <button type="button" onClick={() => { void handleGoogleReauth(); }} disabled={loading || blockedByConfirm} className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border border-[#D2D2D7] bg-white px-4 text-sm font-semibold text-[#1D1D1F] hover:bg-[#F5F5F7] disabled:opacity-50">
              <Chrome className="h-4 w-4" />
              {loading ? 'Verifying…' : 'Continue with Google'}
            </button>
            <button type="button" onClick={handleClose} className="w-full rounded-xl px-3.5 py-2 text-xs font-semibold text-[#6E6E73] hover:bg-[#F5F5F7]">Cancel</button>
          </div>
        ) : (
          <div className="space-y-3">
            <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-950 space-y-1.5">
              <p className="font-semibold">Reauthentication Provider Required</p>
              <p>This administrator account must link an Email/Password or Google sign-in provider before it can make administrative changes.</p>
            </div>
            <div className="flex items-center justify-end gap-2">
              <button type="button" onClick={handleClose} className="px-3.5 py-2 rounded-xl text-xs font-semibold text-[#6E6E73] hover:bg-[#F5F5F7]">Cancel</button>
              <Link href="/admin/profile#password-security" className="px-4 py-2 rounded-xl bg-[#2E7D32] hover:bg-[#256628] text-white text-xs font-semibold">Manage sign-in methods</Link>
            </div>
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
    return <SkeletonDashboard label="Loading institutional overview" />;
  }

  if (!configured || !stats) {
    return (
      <ErrorState
        variant="card"
        title="Overview data unavailable"
        message={error || 'D1 analytics database binding is not active in this environment. Overview metrics will appear once connected.'}
        onRetry={loadOverview}
        retryLabel="Retry refresh"
      />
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
            <EmptyState
              variant="inline"
              title="No content changes yet"
              description="No managed content changes have been recorded in Cloudflare D1 yet."
            />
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
            <EmptyState
              variant="inline"
              title="No administrator activity yet"
              description="No recent security or administration audit events have been recorded."
            />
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
  const [studentView, setStudentView] = useState<'directory' | 'support'>('directory');
  const [query, setQuery] = useState('');
  const [level, setLevel] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [students, setStudents] = useState<Array<Record<string, unknown>>>([]);
  const [selectedKey, setSelectedKey] = useState<string | null>(null);
  const [pendingAccountOperations, setPendingAccountOperations] = useState<Array<Record<string, unknown>>>([]);
  const [uidConflicts, setUidConflicts] = useState<Array<Record<string, unknown>>>([]);
  const accountOperationIds = useRef(new Map<string, string>());
  const [loading, setLoading] = useState(true);
  const [directoryReady, setDirectoryReady] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [reauthState, setReauthState] = useState<{
    open: boolean;
    actionLabel: string;
    impactWarning?: string;
    requireSecondConfirmation?: boolean;
    reauthBinding?: ReauthOperationBinding;
    run: ((proofToken?: string) => Promise<void>) | null;
  }>({ open: false, actionLabel: '', run: null });

  const loadStudents = useCallback(async () => {
    setLoading(true);
    setError(null);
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
        configured?: boolean;
        students?: Array<Record<string, unknown>>;
        migrationRequired?: boolean;
        requiredMigration?: string;
        code?: string;
        error?: string;
        pendingAccountOperations?: Array<Record<string, unknown>>;
        uidConflicts?: Array<Record<string, unknown>>;
      } | null;
      if (!res.ok || data?.configured === false || !Array.isArray(data?.students)) {
        throw new Error(data?.error || 'The student directory could not be loaded. No account actions are available until the directory is verified.');
      }
      setDirectoryReady(true);
      setStudents(data.students);
      const operations = Array.isArray(data.pendingAccountOperations) ? data.pendingAccountOperations : [];
      const conflicts = Array.isArray(data.uidConflicts) ? data.uidConflicts : [];
      setPendingAccountOperations(operations);
      setUidConflicts(conflicts);
      for (const operation of operations) {
        const student = String(operation.student_key || '');
        const operationId = String(operation.idempotency_key || '');
        const desired = String(operation.desired_status || '');
        const action = desired === 'active' ? 'reactivate' : desired === 'deactivated' ? 'deactivate' : desired === 'deleted' ? 'delete_account' : '';
        if (student && operationId && action) accountOperationIds.current.set(`${student}:${action}`, operationId);
      }
      setSelectedKey((prev) =>
        prev && data.students?.some((s) => String(s.student_key) === prev)
          ? prev
          : String(data.students?.[0]?.student_key || '') || null
      );
    } catch (cause) {
      setDirectoryReady(false);
      setStudents([]);
      setPendingAccountOperations([]);
      setUidConflicts([]);
      setSelectedKey(null);
      setError(cause instanceof Error ? cause.message : 'The student directory could not be loaded.');
    } finally {
      setLoading(false);
    }
  }, [user, query, level]);

  useEffect(() => {
    void loadStudents();
  }, [loadStudents]);

  const filteredStudents = students.filter((s) => {
    const acct = String(s.account_status || (s.analytics_opt_out ? 'deactivated' : 'active'));
    if (statusFilter !== 'all' && acct !== statusFilter) return false;
    return true;
  });

  const selectedStudent = filteredStudents.find((s) => String(s.student_key) === selectedKey) || null;

  const handleSupportAction = (
    studentKey: string,
    action: 'reset_goals' | 'disable_leaderboard' | 'deactivate' | 'reactivate' | 'delete_analytics' | 'delete_account'
  ) => {
    const isDelete = action === 'delete_account' || action === 'delete_analytics';
    const isAccountStatusAction = action === 'deactivate' || action === 'reactivate' || action === 'delete_account';
    const operationKey = `${studentKey}:${action}`;
    const operationId = isAccountStatusAction
      ? accountOperationIds.current.get(operationKey) || crypto.randomUUID()
      : undefined;
    if (operationId) accountOperationIds.current.set(operationKey, operationId);

    const payload = {
      studentKey,
      action,
      ...(operationId ? { operationId } : {}),
      ...(isDelete ? { confirmDelete: true } : {}),
    };
    const reauthBinding: ReauthOperationBinding = {
      action: 'student_support_action',
      resourceType: 'student_account',
      resourceId: studentKey,
      payload,
    };
    const labels: Record<typeof action, string> = {
      reset_goals: `Reset study goals for ${studentKey}`,
      disable_leaderboard: `Opt out ${studentKey} from leaderboard`,
      deactivate: `Suspend site access for ${studentKey}`,
      reactivate: `Restore site access for ${studentKey}`,
      delete_analytics: `Delete learning activity/analytics for ${studentKey}`,
      delete_account: `Retire site access for ${studentKey}`,
    };
    setReauthState({
      open: true,
      actionLabel: labels[action],
      reauthBinding,
      impactWarning:
        action === 'deactivate'
          ? 'Suspension blocks protected student resources and authenticated learning APIs. Firebase sign-in itself is not deleted.'
          : action === 'reactivate'
            ? 'Explicitly restores access only after Firestore and ANALYTICS_DB both confirm active status.'
            : action === 'delete_analytics'
              ? 'Deletes this student’s learning activity and derived analytics. Login identity and audit logs remain intact.'
              : action === 'delete_account'
                ? 'Soft-retires this student’s access. It does not delete the Firebase Authentication identity or erase audit history.'
                : undefined,
      requireSecondConfirmation: isDelete,
      run: async (proofToken) => {
        if (!proofToken) throw new Error('Fresh password verification is required before this action.');
        const token = await user.getIdToken();
        const res = await fetch('/api/admin/students', {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json',
            'X-Admin-Reauth-Proof': proofToken,
          },
          body: JSON.stringify(payload),
        });
        const data = (await res.json().catch(() => null)) as { error?: string; code?: string; operationId?: string } | null;
        if (!res.ok) {
          throw new Error(data?.error || 'Support action failed.');
        }
        if (operationId) accountOperationIds.current.delete(operationKey);
        setNotice(data?.code === 'ACCOUNT_STATUS_PARTIAL'
          ? `Account operation ${operationId} remains partially complete. Retry the same action to reconcile it.`
          : `Completed "${action}" for ${studentKey}.`);
        await loadStudents();
      },
    });
  };

  const exportCsv = () => {
    const headers = ['student_key', 'education_level', 'grade_or_programme', 'semester', 'current_streak', 'last_study_date', 'account_status'];
    const rows = filteredStudents.map((s) =>
      headers.map((h) => JSON.stringify(s[h] ?? '')).join(',')
    );
    const blob = new Blob([[headers.join(','), ...rows].join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'nebnotes-students-directory.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setStudentView('directory')}
          className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold ${
            studentView === 'directory' ? 'bg-[#2E7D32] text-white' : 'bg-white border border-[#E5E5EA] text-[#1D1D1F]'
          }`}
        >
          Student Directory
        </button>
        {canSupport && (
          <button
            type="button"
            onClick={() => setStudentView('support')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold ${
              studentView === 'support' ? 'bg-[#2E7D32] text-white' : 'bg-white border border-[#E5E5EA] text-[#1D1D1F]'
            }`}
          >
            Student Support Centre
          </button>
        )}
      </div>
      {studentView === 'support' ? (
        <StudentSupportCentre user={user} />
      ) : (
      <>
      <ReauthModal
        open={reauthState.open}
        user={user}
        actionLabel={reauthState.actionLabel}
        impactWarning={reauthState.impactWarning}
        requireSecondConfirmation={reauthState.requireSecondConfirmation}
        reauthBinding={reauthState.reauthBinding}
        onClose={() => setReauthState({ open: false, actionLabel: '', run: null })}
        onSuccess={async (proofToken) => {
          const fn = reauthState.run;
          setReauthState({ open: false, actionLabel: '', run: null });
          if (fn) {
            try {
              setError(null);
              await fn(proofToken);
            } catch (e) {
              setError(e instanceof Error ? e.message : 'Student support action failed.');
            }
          }
        }}
      />

      {/* Toolbar */}
      <div className="bg-white border border-[#E5E5EA] rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2.5">
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-[#6E6E73] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search student key or grade..."
              className="pl-8 pr-3 py-1.5 rounded-xl border border-[#D2D2D7] text-xs w-56"
            />
          </div>
          <select
            value={level}
            onChange={(e) => setLevel(e.target.value)}
            className="px-3 py-1.5 rounded-xl border border-[#D2D2D7] text-xs bg-white font-semibold"
          >
            <option value="">All Levels</option>
            <option value="school">School (Grades 6–12)</option>
            <option value="bachelors">TU B.Sc. CSIT</option>
          </select>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-1.5 rounded-xl border border-[#D2D2D7] text-xs bg-white font-semibold"
          >
            <option value="all">All Statuses</option>
            <option value="active">Active</option>
            <option value="deactivated">Deactivated (legacy)</option>
            <option value="suspended">Suspended</option>
            <option value="deleted">Retired</option>
          </select>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => void loadStudents()}
            disabled={loading}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl border border-[#E5E5EA] bg-white text-xs font-semibold text-[#1D1D1F] disabled:opacity-50"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
            Refresh Directory
          </button>
          <button
            type="button"
            onClick={exportCsv}
            disabled={!directoryReady || filteredStudents.length === 0}
            className="px-3.5 py-1.5 rounded-xl border border-[#E5E5EA] bg-[#F5F5F7] hover:bg-[#E5E5EA] text-xs font-semibold text-[#1D1D1F] disabled:opacity-50"
          >
            Export CSV
          </button>
        </div>
      </div>

      {notice && (
        <div className="p-3 rounded-xl bg-[#E8F5E9] border border-[#C8E6C9] text-xs text-[#1B4332]">
          {notice}
        </div>
      )}
      {pendingAccountOperations.length > 0 && (
        <section className="rounded-xl border border-amber-300 bg-amber-50 p-3 text-xs text-amber-950" aria-live="polite">
          <h3 className="font-bold">Account status reconciliation needs attention</h3>
          <p className="mt-1">These operations have not been verified complete in both Firestore and ANALYTICS_DB. Select the same student and repeat the indicated action to resume the recorded operation; do not start a different status change.</p>
          <ul className="mt-2 space-y-1">
            {pendingAccountOperations.map((operation) => (
              <li key={String(operation.idempotency_key)} className="break-all">
                <strong>{String(operation.student_key)}</strong> · {String(operation.desired_status)} · {String(operation.phase)} · Firestore: {String(operation.firestore_status)} · D1: {String(operation.d1_status)}
              </li>
            ))}
          </ul>
        </section>
      )}
      {uidConflicts.length > 0 && (
        <section className="rounded-xl border border-rose-300 bg-rose-50 p-3 text-xs text-rose-950" aria-live="polite">
          <h3 className="font-bold">Firebase UID conflicts — manual investigation required</h3>
          <p className="mt-1">No conflicting UID was overwritten and no account-status change was performed for these records.</p>
          <ul className="mt-2 space-y-1">
            {uidConflicts.map((conflict) => (
              <li key={String(conflict.id)} className="break-all">
                Requested {String(conflict.requested_student_key)} · document path UID {String(conflict.document_path_uid)} · stored UID {String(conflict.stored_uid)} · detected {String(conflict.detected_at)}
              </li>
            ))}
          </ul>
        </section>
      )}
      {error && (
        <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700">
          {error}
        </div>
      )}

      {/* Stitch Screen 3 Split: 8-col Table + 4-col Selected Student Profile */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8 bg-white border border-[#E5E5EA] rounded-2xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#F7F7F5] border-b border-[#E5E5EA] text-[#6E6E73]">
                <tr>
                  <th className="px-4 py-3 font-semibold">Student</th>
                  <th className="px-4 py-3 font-semibold">Academic Level</th>
                  <th className="px-4 py-3 font-semibold">Status</th>
                  <th className="px-4 py-3 font-semibold">Last Active</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5E5EA]">
                {loading ? (
                  <tr>
                    <td colSpan={4} className="px-4 py-8 text-center text-[#6E6E73]">
                      Loading student records...
                    </td>
                  </tr>
                ) : !directoryReady || error ? (
                  <tr>
                    <td colSpan={4} className="px-4 py-8 text-center text-amber-800">
                      Student directory is unavailable. Resolve the error above and refresh before taking account actions.
                    </td>
                  </tr>
                ) : filteredStudents.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="px-4 py-8 text-center text-[#6E6E73]">
                      No matching student records found.
                    </td>
                  </tr>
                ) : (
                  filteredStudents.map((s) => {
                    const key = String(s.student_key || '');
                    const acct = String(s.account_status || (s.analytics_opt_out ? 'deactivated' : 'active'));
                    const isSelected = key === selectedKey;
                    return (
                      <tr
                        key={key}
                        onClick={() => setSelectedKey(key)}
                        className={`cursor-pointer transition-colors ${
                          isSelected ? 'bg-[#F0F7F2]' : 'hover:bg-[#F7F7F5]'
                        }`}
                      >
                        <td className="px-4 py-3">
                          <div className="font-mono text-[11px] font-semibold text-[#1D1D1F]">{key}</div>
                          <div className="text-[11px] text-[#6E6E73]">
                            Streak: {Number(s.current_streak || 0)}d • Active Days: {Number(s.total_active_days || 0)}
                          </div>
                        </td>
                        <td className="px-4 py-3 capitalize text-[#1D1D1F]">
                          {String(s.education_level || '—')} • {String(s.grade_or_programme || '—')}
                          {s.semester ? ` (Sem ${s.semester})` : ''}
                        </td>
                        <td className="px-4 py-3">
                          <span
                            className={`px-2 py-0.5 rounded-full text-[11px] font-semibold ${
                              acct === 'active'
                                ? 'bg-[#E8F5E9] text-[#2E7D32]'
                                : 'bg-amber-100 text-amber-800'
                            }`}
                          >
                            {acct}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-[#6E6E73] tabular-nums">
                          {String(s.last_study_date || '—')}
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* 4-col Selected Student Profile Inspector */}
        <div className="lg:col-span-4 bg-white border border-[#E5E5EA] rounded-2xl p-6 space-y-4 h-fit">
          <h3 className="text-base font-bold text-[#1D1D1F]">Selected Student Profile</h3>
          {!selectedStudent ? (
            <p className="text-xs text-[#6E6E73]">
              Select a student row from the directory to inspect academic context and perform support actions.
            </p>
          ) : (
            <div className="space-y-4">
              <div className="p-3.5 rounded-xl bg-[#F7F7F5] border border-[#E5E5EA]">
                <div className="text-[11px] font-mono text-[#6E6E73] break-all">
                  {String(selectedStudent.student_key)}
                </div>
                <div className="mt-1 text-xs font-semibold text-[#1D1D1F]">
                  Joined {selectedStudent.created_at ? new Date(String(selectedStudent.created_at)).toLocaleDateString() : '—'}
                </div>
              </div>

              <div className="space-y-1.5 text-xs">
                <div className="flex justify-between">
                  <span className="text-[#6E6E73]">Academic Level:</span>
                  <span className="font-semibold capitalize">{String(selectedStudent.education_level || '—')}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#6E6E73]">Grade / Programme:</span>
                  <span className="font-semibold">{String(selectedStudent.grade_or_programme || '—')}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#6E6E73]">Weekly / Monthly Goal:</span>
                  <span className="font-semibold tabular-nums">
                    {Number(selectedStudent.weekly_goal_minutes || 150)}m / {Number(selectedStudent.monthly_goal_minutes || 600)}m
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#6E6E73]">Longest Streak:</span>
                  <span className="font-semibold tabular-nums">{Number(selectedStudent.longest_streak || 0)} days</span>
                </div>
              </div>

              {canSupport && (
                <div className="pt-3 border-t border-[#E5E5EA] space-y-2">
                  <button
                    type="button"
                    onClick={() => handleSupportAction(String(selectedStudent.student_key), 'reset_goals')}
                    className="w-full py-2 px-3 rounded-xl border border-[#E5E5EA] text-xs font-semibold text-[#1D1D1F] hover:bg-[#F5F5F7]"
                  >
                    Reset Study Goals (Reauth)
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSupportAction(String(selectedStudent.student_key), 'disable_leaderboard')}
                    className="w-full py-2 px-3 rounded-xl border border-[#E5E5EA] text-xs font-semibold text-[#1D1D1F] hover:bg-[#F5F5F7]"
                  >
                    Opt-Out Leaderboard (Reauth)
                  </button>
                  {['deactivated', 'deleted', 'suspended'].includes(String(selectedStudent.account_status || 'active')) ? (
                    <button
                      type="button"
                      onClick={() => handleSupportAction(String(selectedStudent.student_key), 'reactivate')}
                      className="w-full py-2 px-3 rounded-xl bg-[#2E7D32] text-white text-xs font-semibold"
                    >
                      Activate / Restore Site Access (Reauth)
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => handleSupportAction(String(selectedStudent.student_key), 'deactivate')}
                      className="w-full py-2 px-3 rounded-xl border border-amber-300 bg-amber-50 text-amber-900 text-xs font-semibold"
                    >
                      Suspend Site Access (Reauth)
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => handleSupportAction(String(selectedStudent.student_key), 'delete_analytics')}
                    className="w-full py-2 px-3 rounded-xl border border-amber-300 bg-amber-50 text-amber-900 text-xs font-semibold"
                  >
                    Delete Learning Activity Only (Reauth + Confirm)
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSupportAction(String(selectedStudent.student_key), 'delete_account')}
                    className="w-full py-2 px-3 rounded-xl border border-red-200 bg-red-50 text-red-700 text-xs font-semibold"
                  >
                    Retire Site Access (2-Step Confirmation)
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
      </>
      )}
    </div>
  );
}

export function AdminRoleManagementPanel({
  user,
  canManage,
}: {
  user: User;
  canManage: boolean;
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
      setError('The Admin Portal confirmation step was not completed. Retry the save from this screen.');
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
      setError('The Admin Portal confirmation step was not completed. Retry the revoke from this screen.');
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
          <p className="text-xs leading-5 text-slate-600">
            Staff roles are attached to a verified Firebase UID, not an email-only allowlist. The person must sign in to NEB Notes once; copy their UID from Firebase Console → Authentication → Users and enter the same verified email here. Your primary Super Admin access remains bound to your existing immutable owner UID and cannot be downgraded or revoked.
          </p>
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
