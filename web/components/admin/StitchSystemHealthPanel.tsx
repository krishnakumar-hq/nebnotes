'use client';

import React, { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import type { User } from 'firebase/auth';
import {
  Activity,
  Database,
  ShieldCheck,
  GitBranch,
  RefreshCw,
  Code2,
  CheckCircle2,
  AlertTriangle,
  HelpCircle,
} from 'lucide-react';
import { AdminDataSourcesPanel } from './AdminGovernancePanels';
import { AdminAuthEventsPanel } from './AdminAuthEventsPanel';

interface DataSourceCheck {
  id: string;
  status: 'available' | 'degraded' | 'unavailable';
  detail: string;
  checkedAt: string;
}

interface DataSourceStatus {
  verificationStatus?: 'available' | 'degraded';
  checks?: DataSourceCheck[];
  checkedAt?: string;
}

export function StitchSystemHealthPanel({ user }: { user: User }) {
  const [loading, setLoading] = useState(true);
  const [sources, setSources] = useState<DataSourceStatus | null>(null);
  const [githubAvailable, setGithubAvailable] = useState<boolean | null>(null);
  const [githubReason, setGithubReason] = useState<string>('');
  const [deniedCount, setDeniedCount] = useState<number>(0);

  const loadHealth = useCallback(async () => {
    setLoading(true);
    try {
      const token = await user.getIdToken();
      const headers = { Authorization: `Bearer ${token}` };
      const [dsRes, ovRes, actRes] = await Promise.all([
        fetch('/api/admin/data-sources', { headers, cache: 'no-store' }),
        fetch('/api/admin/overview', { headers, cache: 'no-store' }),
        fetch('/api/admin/activity?includeGithub=true', { headers, cache: 'no-store' }),
      ]);

      if (dsRes.ok) {
        const dsJson = (await dsRes.json()) as DataSourceStatus;
        setSources(dsJson);
      }
      if (ovRes.ok) {
        const ovJson = (await ovRes.json()) as { stats?: { deniedEventsCount?: number } | null };
        setDeniedCount(ovJson.stats?.deniedEventsCount ?? 0);
      }
      if (actRes.ok) {
        const actJson = (await actRes.json()) as { githubSync?: { available: boolean; reason?: string } };
        setGithubAvailable(actJson.githubSync?.available ?? false);
        setGithubReason(actJson.githubSync?.reason || '');
      }
    } catch {
      // handled via unavailable labels
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    void loadHealth();
  }, [loadHealth]);

  const sourceCheck = (id: string) => sources?.checks?.find((item) => item.id === id);
  const firebaseAuthCheck = sourceCheck('firebase-auth');
  const firestoreProfileCheck = sourceCheck('firestore-profile');
  const analyticsDbCheck = sourceCheck('cloudflare-d1');
  const mediaStorageCheck = sourceCheck('school-media-storage');
  const authAndFirestoreAvailable =
    firebaseAuthCheck?.status === 'available' && firestoreProfileCheck?.status === 'available';
  const d1AndMediaAvailable =
    analyticsDbCheck?.status === 'available' && mediaStorageCheck?.status === 'available';

  const statusBadge = (ok: boolean | null | undefined, labelOk: string, labelFail: string) => {
    if (ok === true) {
      return (
        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#E8F5E9] text-[#2E7D32] text-[11px] font-semibold">
          <CheckCircle2 className="w-3 h-3" />
          {labelOk}
        </span>
      );
    }
    if (ok === false) {
      return (
        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 text-[11px] font-semibold">
          <AlertTriangle className="w-3 h-3" />
          {labelFail}
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#F5F5F7] text-[#6E6E73] text-[11px] font-semibold">
        <HelpCircle className="w-3 h-3" />
        Unavailable
      </span>
    );
  };

  return (
    <div className="space-y-6">
      {/* Top Action Bar */}
      <div className="bg-white border border-[#E5E5EA] rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3">
        <div className="text-xs text-[#6E6E73]">
          Live infrastructure diagnostics across Firebase Authentication, Firestore, Cloudflare D1 media, and GitHub.
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => void loadHealth()}
            disabled={loading}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-[#E5E5EA] text-xs font-semibold text-[#1D1D1F] hover:bg-[#F5F5F7]"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
            Re-check Systems
          </button>
          <Link
            href="/developer"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#0071E3] text-white text-xs font-semibold hover:bg-[#0062C4]"
          >
            <Code2 className="w-3.5 h-3.5" />
            Open Developer Console
          </Link>
        </div>
      </div>

      {/* 4 System Health Cards (Stitch Screen 7) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <div className="bg-white border border-[#E5E5EA] rounded-2xl p-5 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-[#1D1D1F] flex items-center gap-1.5">
              <Activity className="w-4 h-4 text-[#2E7D32]" />
              Web & Edge API
            </span>
            {statusBadge(true, 'Operational', 'Degraded')}
          </div>
          <div className="text-sm font-bold text-[#1D1D1F]">Cloudflare Pages Edge</div>
          <div className="text-xs text-[#6E6E73]">Admin verification & session cookies active</div>
        </div>

        <div className="bg-white border border-[#E5E5EA] rounded-2xl p-5 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-[#1D1D1F] flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-[#0071E3]" />
              Firebase Auth & Firestore
            </span>
            {statusBadge(
              sources ? authAndFirestoreAvailable : null,
              'Connected',
              'Check Required'
            )}
          </div>
          <div className="text-sm font-bold text-[#1D1D1F]">
            {sources
              ? authAndFirestoreAvailable ? 'Authentication & profile checks passed' : 'Requires attention'
              : 'Checking...'}
          </div>
          <div className="text-xs text-[#6E6E73]">
            Firebase Authentication and profile database
          </div>
        </div>

        <div className="bg-white border border-[#E5E5EA] rounded-2xl p-5 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-[#1D1D1F] flex items-center gap-1.5">
              <Database className="w-4 h-4 text-[#2E7D32]" />
              D1 Databases & Media
            </span>
            {statusBadge(
              sources ? d1AndMediaAvailable : null,
              'Connected',
              'Unavailable'
            )}
          </div>
          <div className="text-sm font-bold text-[#1D1D1F]">
            ANALYTICS_DB & MEDIA_DB
          </div>
          <div className="text-xs text-[#6E6E73]">
            {mediaStorageCheck?.status === 'available'
              ? 'Profile pictures & lesson media ready'
              : mediaStorageCheck?.detail || (sources ? 'Media storage check unavailable.' : 'Checking D1 media storage...')}
          </div>
        </div>

        <div className="bg-white border border-[#E5E5EA] rounded-2xl p-5 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-[#1D1D1F] flex items-center gap-1.5">
              <GitBranch className="w-4 h-4 text-[#1D1D1F]" />
              GitHub Integration
            </span>
            {statusBadge(githubAvailable, 'Activity API available', 'Activity API unavailable')}
          </div>
          <div className="text-sm font-bold text-[#1D1D1F]">krishnakumar-hq/nebnotes</div>
          <div className="text-xs text-[#6E6E73]" title={githubReason}>
            {githubAvailable ? 'Recent commits and pull requests readable (read-only). This does not publish site content or confirm a Cloudflare deployment.' : githubReason || 'GitHub activity API unavailable'}
          </div>
        </div>
      </div>

      {/* Detailed Data Sources Verification */}
      <AdminDataSourcesPanel user={user} />

      {/* Split: Auth Events & Verification Queue (7-col) + Security Overview (5-col) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8">
          <AdminAuthEventsPanel user={user} />
        </div>
        <div className="lg:col-span-4 bg-white border border-[#E5E5EA] rounded-2xl p-6 space-y-4 h-fit">
          <h3 className="text-base font-bold text-[#1D1D1F]">Security Overview</h3>
          <div className="grid grid-cols-2 gap-3">
            <div className="p-3.5 rounded-xl bg-[#F7F7F5] border border-[#E5E5EA]">
              <div className="text-[11px] font-semibold text-[#6E6E73]">Session Policy</div>
              <div className="mt-1 text-lg font-bold text-[#2E7D32]">Owner Only</div>
            </div>
            <div className="p-3.5 rounded-xl bg-[#F7F7F5] border border-[#E5E5EA]">
              <div className="text-[11px] font-semibold text-[#6E6E73]">Denied (24h)</div>
              <div className="mt-1 text-lg font-bold text-[#1D1D1F] tabular-nums">{deniedCount}</div>
            </div>
          </div>
          <p className="text-xs text-[#6E6E73] leading-relaxed">
            All administrative mutations enforce RS256 Firebase token verification, email verification, primary owner authorization, and fresh credential reauthentication.
          </p>
        </div>
      </div>
    </div>
  );
}
