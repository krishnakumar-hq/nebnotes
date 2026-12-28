'use client';

import React, { useCallback, useEffect, useState } from 'react';
import type { User } from 'firebase/auth';
import {
  History,
  GitBranch,
  GitCommit,
  GitPullRequest,
  RefreshCw,
  ExternalLink,
  FileCode2,
  Search,
  ShieldAlert,
} from 'lucide-react';
import { SecurityAuditLogsPanel } from './AdminGovernancePanels';

interface ActivityEvent {
  id: string;
  sourceTool: string;
  actorLabel: string;
  actionType: string;
  description: string;
  repository: string;
  branch: string | null;
  commitSha: string | null;
  prNumber: number | null;
  prUrl: string | null;
  changedPaths: string[];
  recordId: string | null;
  recordType: string | null;
  gradeOrSemester: string | null;
  subjectOrCourse: string | null;
  chapterOrUnit: string | null;
  diffSummary: string | null;
  publicationStatus: string | null;
  createdAt: string;
}

const SOURCE_LABELS: Record<string, { label: string; color: string }> = {
  'admin-portal': { label: 'Admin Portal', color: 'bg-[#E8F5E9] text-[#2E7D32] border-[#C8E6C9]' },
  'python-studio': { label: 'Academic Content Studio', color: 'bg-[#E3F2FD] text-[#0062C4] border-[#BBDEFB]' },
  antigravity: { label: 'Antigravity', color: 'bg-purple-50 text-purple-800 border-purple-200' },
  'external-github': { label: 'External GitHub change — source not identified', color: 'bg-slate-100 text-slate-700 border-slate-200' },
  github: { label: 'GitHub', color: 'bg-slate-100 text-slate-700 border-slate-200' },
  'cloudflare-pages': { label: 'Cloudflare Pages', color: 'bg-amber-50 text-amber-800 border-amber-200' },
};

export function AdminActivityTimeline({ user }: { user: User }) {
  const [events, setEvents] = useState<ActivityEvent[]>([]);
  const [githubSync, setGithubSync] = useState<{ available: boolean; reason?: string } | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [sourceFilter, setSourceFilter] = useState('all');
  const [branchFilter, setBranchFilter] = useState('');
  const [search, setSearch] = useState('');
  const [showSecurityLogs, setShowSecurityLogs] = useState(false);

  const loadActivity = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const token = await user.getIdToken();
      const params = new URLSearchParams({ includeGithub: 'true' });
      if (sourceFilter !== 'all') params.set('sourceTool', sourceFilter);
      if (branchFilter.trim()) params.set('branch', branchFilter.trim());
      if (search.trim()) params.set('search', search.trim());

      const res = await fetch(`/api/admin/activity?${params.toString()}`, {
        headers: { Authorization: `Bearer ${token}` },
        cache: 'no-store',
      });
      const json = (await res.json().catch(() => null)) as {
        events?: ActivityEvent[];
        githubSync?: { available: boolean; reason?: string };
        error?: string;
      } | null;

      if (!res.ok) {
        setError(json?.error || 'Unable to load activity timeline.');
      } else {
        setEvents(json?.events ?? []);
        setGithubSync(json?.githubSync ?? null);
      }
    } catch {
      setError('Network error loading activity timeline.');
    } finally {
      setLoading(false);
    }
  }, [user, sourceFilter, branchFilter, search]);

  useEffect(() => {
    void loadActivity();
  }, [loadActivity]);

  return (
    <div className="space-y-6">
      {/* Filter & GitHub Sync Status */}
      <div className="bg-white border border-[#E5E5EA] rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2.5">
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-[#6E6E73] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search commit, file path, actor..."
              className="pl-8 pr-3 py-1.5 rounded-xl border border-[#D2D2D7] text-xs w-56"
            />
          </div>

          <select
            value={sourceFilter}
            onChange={(e) => setSourceFilter(e.target.value)}
            className="px-3 py-1.5 rounded-xl border border-[#D2D2D7] text-xs font-semibold"
          >
            <option value="all">All Sources</option>
            <option value="admin-portal">Admin Portal</option>
            <option value="python-studio">Academic Content Studio</option>
            <option value="external-github">External GitHub</option>
            <option value="antigravity">Antigravity</option>
          </select>

          <input
            type="text"
            value={branchFilter}
            onChange={(e) => setBranchFilter(e.target.value)}
            placeholder="Filter branch (e.g. content-studio/)"
            className="px-3 py-1.5 rounded-xl border border-[#D2D2D7] text-xs w-48"
          />
        </div>

        <div className="flex items-center gap-2">
          {githubSync && (
            <span
              title={githubSync.reason || 'Read-only GitHub activity check. This does not publish site content or confirm deployment.'}
              className={`px-2.5 py-1 rounded-full text-[11px] font-semibold ${
                githubSync.available
                  ? 'bg-[#E8F5E9] text-[#2E7D32]'
                  : 'bg-amber-50 text-amber-800'
              }`}
            >
              {githubSync.available ? 'GitHub activity available' : 'GitHub activity unavailable'}
            </span>
          )}
          <button
            type="button"
            onClick={() => setShowSecurityLogs((prev) => !prev)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-[#E5E5EA] text-xs font-semibold text-[#1D1D1F] hover:bg-[#F5F5F7]"
          >
            <ShieldAlert className="w-3.5 h-3.5 text-amber-600" />
            {showSecurityLogs ? 'Hide Raw Security Logs' : 'Raw Security Audit Logs'}
          </button>
          <button
            type="button"
            onClick={() => void loadActivity()}
            disabled={loading}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#2E7D32] text-white text-xs font-semibold"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
            Refresh activity
          </button>
        </div>
      </div>

      {githubSync && !githubSync.available && githubSync.reason && (
        <div role="status" className="rounded-xl border border-amber-200 bg-amber-50 px-3 py-2 text-xs leading-5 text-amber-900">
          <strong>GitHub read-only sync is unavailable.</strong> {githubSync.reason}
        </div>
      )}

      {error && (
        <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700">
          {error}
        </div>
      )}

      {/* Chronological Timeline */}
      <div className="bg-white border border-[#E5E5EA] rounded-2xl p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold text-[#1D1D1F] flex items-center gap-2">
            <History className="w-4 h-4 text-[#2E7D32]" />
            Unified Change & Activity Timeline ({events.length})
          </h2>
          <span className="text-xs text-[#6E6E73]">Append-only audit integrity</span>
        </div>

        {events.length === 0 ? (
          <div className="py-10 text-center text-xs text-[#6E6E73]">
            No activity events match the current filters.
          </div>
        ) : (
          <div className="space-y-3">
            {events.map((ev) => {
              const badge = SOURCE_LABELS[ev.sourceTool] || {
                label: ev.sourceTool,
                color: 'bg-[#F5F5F7] text-[#1D1D1F] border-[#E5E5EA]',
              };
              return (
                <div
                  key={ev.id}
                  className="p-4 rounded-xl border border-[#E5E5EA] bg-[#FFFFFF] hover:bg-[#F7F7F5]/60 transition-colors space-y-2"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className={`px-2.5 py-0.5 rounded-full border text-[11px] font-semibold ${badge.color}`}>
                        {badge.label}
                      </span>
                      <span className="text-xs font-bold text-[#1D1D1F]">{ev.description}</span>
                    </div>
                    <span className="text-[11px] text-[#6E6E73] tabular-nums">
                      {new Date(ev.createdAt).toLocaleString()}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 text-[11px] text-[#6E6E73]">
                    <span>
                      Actor: <strong className="text-[#1D1D1F]">{ev.actorLabel}</strong>
                    </span>
                    {ev.branch && (
                      <span className="inline-flex items-center gap-1 font-mono">
                        <GitBranch className="w-3 h-3" />
                        {ev.branch}
                      </span>
                    )}
                    {ev.commitSha && (
                      <span className="inline-flex items-center gap-1 font-mono">
                        <GitCommit className="w-3 h-3" />
                        {ev.commitSha.slice(0, 7)}
                      </span>
                    )}
                    {ev.prNumber && (
                      <span className="inline-flex items-center gap-1 font-semibold text-[#0071E3]">
                        <GitPullRequest className="w-3 h-3" />
                        PR #{ev.prNumber}
                      </span>
                    )}
                    {ev.publicationStatus && (
                      <span className="px-2 py-0.5 rounded bg-[#F5F5F7] text-[#1D1D1F] font-semibold">
                        {ev.publicationStatus}
                      </span>
                    )}
                    {(ev.gradeOrSemester || ev.subjectOrCourse || ev.chapterOrUnit) && (
                      <span className="text-[#2E7D32] font-medium">
                        {[ev.gradeOrSemester, ev.subjectOrCourse, ev.chapterOrUnit].filter(Boolean).join(' • ')}
                      </span>
                    )}
                    {ev.prUrl && (
                      <a
                        href={ev.prUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[#0071E3] hover:underline font-semibold"
                      >
                        View on GitHub <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </div>

                  {ev.changedPaths.length > 0 && (
                    <div className="pt-1.5 flex flex-wrap gap-1.5">
                      {ev.changedPaths.slice(0, 8).map((p) => (
                        <span
                          key={p}
                          className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#F5F5F7] border border-[#E5E5EA] font-mono text-[10px] text-[#1D1D1F]"
                        >
                          <FileCode2 className="w-3 h-3 text-[#6E6E73]" />
                          {p}
                        </span>
                      ))}
                      {ev.changedPaths.length > 8 && (
                        <span className="text-[10px] text-[#6E6E73]">
                          +{ev.changedPaths.length - 8} more files
                        </span>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>

      {showSecurityLogs && <SecurityAuditLogsPanel user={user} />}
    </div>
  );
}
