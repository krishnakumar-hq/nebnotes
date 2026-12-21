'use client';

import React, { useState, useEffect, useCallback, Suspense } from 'react';
import Link from 'next/link';
import { useAuth } from '../../lib/authContext';
import { Breadcrumb } from '../../components/Breadcrumb';
import {
  Terminal,
  Lock,
  ShieldAlert,
  RefreshCw,
  Database,
  Activity,
  Server,
  LogOut,
  CheckCircle2,
  AlertTriangle,
} from 'lucide-react';

interface DiagnosticsPayload {
  runtime: string;
  timestamp: string;
  deployment: {
    commitSha: string | null;
    branch: string | null;
    firebaseProjectId: string;
  };
  database: {
    analyticsDbBound: boolean;
    rbacMigrationReady: boolean;
    quotaToday: {
      usage_date: string;
      estimated_reads: number;
      estimated_writes: number;
      worker_requests: number;
      failed_events: number;
      degraded_mode: number;
    } | null;
    tableCounts: Record<string, number | null> | null;
  };
  securitySummary: {
    last24h: Array<{ action: string; result: string; total: number }>;
  };
}

function DeveloperConsoleContent() {
  const { user, loading, profileLoading, signOutUser } = useAuth();
  const [verified, setVerified] = useState(false);
  const [verifyLoading, setVerifyLoading] = useState(true);
  const [verifyError, setVerifyError] = useState<string | null>(null);
  const [verifyStatus, setVerifyStatus] = useState<number | null>(null);
  const [roleLabel, setRoleLabel] = useState<string>('DEVELOPER');
  const [diagnostics, setDiagnostics] = useState<DiagnosticsPayload | null>(null);
  const [diagLoading, setDiagLoading] = useState(false);
  const [diagnosticsError, setDiagnosticsError] = useState<string | null>(null);

  const loadDiagnostics = useCallback(async () => {
    if (!user) return;
    setDiagLoading(true);
    setDiagnosticsError(null);
    try {
      const token = await user.getIdToken();
      const res = await fetch('/api/developer/diagnostics', {
        headers: { Authorization: `Bearer ${token}` },
        cache: 'no-store',
      });
      const data = (await res.json()) as DiagnosticsPayload;
      if (!res.ok) throw new Error(`Diagnostics request failed (HTTP ${res.status}).`);
      setDiagnostics(data);
    } catch (error: unknown) {
      setDiagnosticsError(error instanceof Error ? error.message : 'Unable to load developer diagnostics.');
    } finally {
      setDiagLoading(false);
    }
  }, [user]);

  useEffect(() => {
    let active = true;
    if (loading || profileLoading) {
      setVerifyLoading(true);
      return;
    }
    if (!user) {
      setVerified(false);
      setVerifyLoading(false);
      return;
    }

    (async () => {
      setVerifyLoading(true);
      setVerifyError(null);
      try {
        const token = await user.getIdToken();
        const res = await fetch('/api/developer/verify', {
          method: 'GET',
          headers: { Authorization: `Bearer ${token}` },
          cache: 'no-store',
        });
        const data = (await res.json().catch(() => null)) as {
          authorized?: boolean;
          role?: string;
          error?: string;
        } | null;
        if (!active) return;
        const ok = res.ok && data?.authorized === true;
        setVerified(ok);
        setVerifyStatus(res.status);
        if (ok && data?.role) setRoleLabel(data.role);
        setVerifyError(ok ? null : data?.error || `Verification failed (HTTP ${res.status}).`);
      } catch {
        if (!active) return;
        setVerified(false);
        setVerifyError('Unable to reach developer verification endpoint.');
      } finally {
        if (active) setVerifyLoading(false);
      }
    })();

    return () => {
      active = false;
    };
  }, [user, loading, profileLoading]);

  useEffect(() => {
    if (verified && user) {
      void loadDiagnostics();
    }
  }, [verified, user, loadDiagnostics]);

  if (loading || (user && (profileLoading || verifyLoading))) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center text-sm text-slate-500">
        Verifying developer session...
      </div>
    );
  }

  if (!user) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-16 space-y-6">
        <Breadcrumb items={[{ label: 'Developer Console' }]} />
        <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm text-center space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-slate-900 text-white flex items-center justify-center mx-auto">
            <Lock className="w-6 h-6 text-sky-400" />
          </div>
          <h1 className="text-2xl font-bold text-slate-900">Developer Sign-In Required</h1>
          <p className="text-sm text-slate-600 leading-relaxed">
            Technical diagnostics and infrastructure health are restricted to explicitly authorized developer accounts.
          </p>
          <div className="pt-2">
            <Link
              href="/developer/login"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-900 text-white text-sm font-semibold hover:bg-slate-800"
            >
              <span>Sign In to Developer Console</span>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (!verified) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-16 space-y-6">
        <Breadcrumb items={[{ label: 'Developer Console' }]} />
        <div className="bg-white rounded-3xl p-8 border border-rose-200 shadow-sm text-center space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center mx-auto">
            <ShieldAlert className="w-6 h-6" />
          </div>
          <h1 className="text-2xl font-bold text-slate-900">Developer Permission Required</h1>
          <p className="text-sm text-slate-600">
            Signed in as <strong>{user.email}</strong>
            {verifyStatus ? ` (HTTP ${verifyStatus})` : ''}.
          </p>
          <p className="text-xs text-rose-700 bg-rose-50 border border-rose-200 rounded-xl px-4 py-2.5">
            {verifyError || 'Access denied. Explicit developer authorization is required.'}
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <Link
              href="/dashboard"
              className="px-4 py-2 rounded-xl bg-slate-100 text-slate-800 text-xs font-semibold"
            >
              Student Dashboard
            </Link>
            <button
              type="button"
              onClick={() => void signOutUser()}
              className="px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-semibold"
            >
              Sign Out
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <Breadcrumb items={[{ label: 'Developer Console' }]} />

      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center space-x-2">
            <span className="inline-flex items-center space-x-1.5 text-xs font-bold px-2.5 py-0.5 rounded-full bg-slate-900 text-white uppercase tracking-wider">
              <Terminal className="w-3.5 h-3.5 text-sky-400" />
              <span>{roleLabel}</span>
            </span>
            <span className="text-xs text-slate-500">{user.email}</span>
          </div>
          <div className="flex items-center space-x-2">
            <button
              type="button"
              onClick={() => void loadDiagnostics()}
              disabled={diagLoading}
              className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-xl border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${diagLoading ? 'animate-spin' : ''}`} />
              <span>Refresh Diagnostics</span>
            </button>
            <button
              type="button"
              onClick={() => void signOutUser()}
              className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>

        <h1 className="text-2xl font-extrabold text-slate-900">
          Technical Operations &amp; Health Console
        </h1>
        <p className="text-xs text-slate-600 max-w-3xl">
          Isolated developer diagnostics for Cloudflare Edge runtime, D1 database health, and non-PII security event summaries. Student records, content publishing, and administrator role management are strictly isolated.
        </p>
      </div>

      {diagnosticsError && (
        <div role="alert" className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-900">
          <span>{diagnosticsError}</span>
          <button
            type="button"
            onClick={() => void loadDiagnostics()}
            disabled={diagLoading}
            className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-rose-300 bg-white px-4 py-2 text-xs font-semibold text-rose-900 disabled:opacity-60"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${diagLoading ? 'animate-spin' : ''}`} aria-hidden="true" />
            Retry diagnostics
          </button>
        </div>
      )}
      {diagLoading && !diagnostics && (
        <p role="status" className="rounded-2xl border border-slate-200 bg-white p-4 text-sm text-slate-600">
          Loading infrastructure diagnostics…
        </p>
      )}

      {diagnostics && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div id="runtime" className="bg-white rounded-2xl p-5 border border-slate-200 space-y-2">
            <div className="flex items-center justify-between text-slate-500">
              <span className="text-xs font-semibold uppercase">Runtime &amp; Deployment</span>
              <Server className="w-4 h-4" />
            </div>
            <div className="text-sm font-bold text-slate-900">{diagnostics.runtime}</div>
            <div className="text-xs text-slate-600 space-y-1">
              <div>Branch: {diagnostics.deployment.branch || 'local / preview'}</div>
              <div>Commit: {diagnostics.deployment.commitSha || 'unavailable'}</div>
              <div>Firebase Project: {diagnostics.deployment.firebaseProjectId}</div>
            </div>
          </div>

          <div id="database" className="bg-white rounded-2xl p-5 border border-slate-200 space-y-2">
            <div className="flex items-center justify-between text-slate-500">
              <span className="text-xs font-semibold uppercase">D1 Database Health</span>
              <Database className="w-4 h-4" />
            </div>
            <div className="flex items-center space-x-2 text-sm font-bold text-slate-900">
              {diagnostics.database.analyticsDbBound ? (
                <>
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>ANALYTICS_DB Connected</span>
                </>
              ) : (
                <>
                  <AlertTriangle className="w-4 h-4 text-amber-600" />
                  <span>ANALYTICS_DB Unbound</span>
                </>
              )}
            </div>
            <div className="text-xs text-slate-600 space-y-1">
              <div>
                RBAC Schema (0004):{' '}
                {diagnostics.database.rbacMigrationReady ? 'Applied' : 'Pending'}
              </div>
              {diagnostics.database.quotaToday && (
                <>
                  <div>Today Reads: {diagnostics.database.quotaToday.estimated_reads}</div>
                  <div>Today Writes: {diagnostics.database.quotaToday.estimated_writes}</div>
                  <div>
                    Degraded Mode:{' '}
                    {diagnostics.database.quotaToday.degraded_mode ? 'Active' : 'Normal'}
                  </div>
                </>
              )}
            </div>
          </div>

          <div id="schema" className="bg-white rounded-2xl p-5 border border-slate-200 space-y-2">
            <div className="flex items-center justify-between text-slate-500">
              <span className="text-xs font-semibold uppercase">Schema Table Counts</span>
              <Activity className="w-4 h-4" />
            </div>
            {diagnostics.database.tableCounts ? (
              <div className="space-y-1 text-xs text-slate-700">
                {Object.entries(diagnostics.database.tableCounts).map(([table, count]) => (
                  <div key={table} className="flex justify-between">
                    <span className="font-mono">{table}</span>
                    <span className="font-semibold">{count === null ? 'missing' : count}</span>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-xs text-slate-400">No table metrics available.</div>
            )}
          </div>
        </div>
      )}

      {diagnostics && (
        <div id="security" className="bg-white rounded-2xl p-6 border border-slate-200 space-y-3">
          <h2 className="text-sm font-bold text-slate-900">
            24-Hour Security Event Summary (Aggregated, Non-PII)
          </h2>
          {diagnostics.securitySummary.last24h.length === 0 ? (
            <p className="text-xs text-slate-500">No security audit events recorded in the last 24 hours.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 border-b border-slate-200 text-slate-600">
                  <tr>
                    <th className="px-3 py-2 font-semibold">Action</th>
                    <th className="px-3 py-2 font-semibold">Result</th>
                    <th className="px-3 py-2 font-semibold">Count</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {diagnostics.securitySummary.last24h.map((row, idx) => (
                    <tr key={`${row.action}-${row.result}-${idx}`}>
                      <td className="px-3 py-2 font-mono">{row.action}</td>
                      <td className="px-3 py-2">{row.result}</td>
                      <td className="px-3 py-2 font-semibold">{row.total}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default function DeveloperPage() {
  return (
    <Suspense fallback={<div className="max-w-4xl mx-auto py-16 text-center text-xs text-slate-400">Loading developer console...</div>}>
      <DeveloperConsoleContent />
    </Suspense>
  );
}
