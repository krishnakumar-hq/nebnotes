'use client';

import React, { useCallback, useEffect, useState } from 'react';
import type { User } from 'firebase/auth';
import {
  CheckCircle2,
  XCircle,
  RotateCcw,
  RefreshCw,
  FileCheck,
  History,
  Send,
} from 'lucide-react';
import { MathRenderer } from '../MathRenderer';
import { ReauthModal } from './AdminGovernancePanels';
import { getEditorialQueueCounts } from '../../lib/adminEditorialQueue';

interface QueueItem {
  key: string;
  source: 'school' | 'bachelor' | 'submission';
  id: string;
  title: string;
  subtitle: string;
  status: string;
  body: string;
  summary: string;
  version?: number;
  updatedAt: string;
  raw?: Record<string, unknown>;
}

function editorialStatusLabel(status: string): string {
  const labels: Record<string, string> = {
    needs_review: 'Awaiting review',
    pending_review: 'Awaiting review',
    revision_requested: 'Changes requested',
    approved_pending_publish: 'Approved · awaiting publication',
    approved_pending_content: 'Approved · content not imported',
    draft: 'Private draft',
    verified: 'Approved · awaiting publication',
    published: 'Published',
    archived: 'Archived',
  };
  return labels[status] || status.replace(/_/g, ' ');
}

const EDITORIAL_CHECKLIST = [
  'Complete faithful source wording preserved',
  'Sequential numbering from Question 1 verified',
  'All subparts (a)–(e) answered separately',
  'Formulas, units & LaTeX render cleanly',
  'Diagrams / tables verified against source',
  'Curriculum grade / stream / course mapped',
  'No raw extraction labels or footer noise',
  'No unverified answers or fabricated figures',
  'Media attachments & storage keys valid',
  'Appropriate editorial metadata & citation',
];

export function StitchEditorialWorkspace({
  user,
  onOpenNewSubmission,
}: {
  user: User;
  onOpenNewSubmission?: () => void;
}) {
  const [items, setItems] = useState<QueueItem[]>([]);
  const [selectedKey, setSelectedKey] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [checklist, setChecklist] = useState<boolean[]>(() => EDITORIAL_CHECKLIST.map(() => false));
  const [reviewerNotes, setReviewerNotes] = useState('');
  const [historyRows, setHistoryRows] = useState<Array<{ version: number; action: string; actor_email?: string | null; created_at: string; snapshot_json?: string }>>([]);
  const [reauthState, setReauthState] = useState<{
    open: boolean;
    actionLabel: string;
    run: (() => Promise<void>) | null;
  }>({ open: false, actionLabel: '', run: null });

  const loadQueue = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const token = await user.getIdToken();
      const headers = { Authorization: `Bearer ${token}` };

      const [schoolRes, csitRes, subRes] = await Promise.all([
        fetch('/api/admin/site-content', { headers, cache: 'no-store' }),
        fetch('/api/admin/bachelor-resources', { headers, cache: 'no-store' }),
        fetch('/api/admin/content-reviews', { headers, cache: 'no-store' }),
      ]);

      const describeFailure = async (label: string, response: Response): Promise<string | null> => {
        if (response.ok) return null;
        const payload = await response.clone().json().catch(() => null) as { error?: string; code?: string } | null;
        const detail = typeof payload?.error === 'string' ? `: ${payload.error}` : '';
        const code = typeof payload?.code === 'string' ? ` [${payload.code}]` : '';
        return `${label} (HTTP ${response.status})${code}${detail}`;
      };
      const failedSources = (await Promise.all([
        describeFailure('school content', schoolRes),
        describeFailure('CSIT content', csitRes),
        describeFailure('review submissions', subRes),
      ])).filter((source): source is string => Boolean(source));
      if (failedSources.length > 0) {
        throw new Error(`Editorial queue unavailable: ${failedSources.join('; ')}.`);
      }

      const next: QueueItem[] = [];

      if (schoolRes.ok) {
        const sJson = (await schoolRes.json()) as { items?: Array<Record<string, unknown>> };
        for (const r of sJson.items || []) {
          if (r.status === 'needs_review' || r.status === 'draft') {
            const metadata = (r.metadata || {}) as Record<string, unknown>;
            const reviewApproved = metadata._editorialReviewStatus === 'approved';
            next.push({
              key: `school:${String(r.id)}`,
              source: 'school',
              id: String(r.id),
              title: String(r.title || r.id),
              subtitle: `School • ${String(r.contentType || r.content_type || 'note')} • ${String(r.destinationId || r.destination_id || '')}`,
              status: reviewApproved ? 'approved_pending_publish' : String(r.status),
              body: String(r.body || ''),
              summary: String(r.summary || ''),
              version: Number(r.version ?? 1),
              updatedAt: String(r.updatedAt || r.updated_at || ''),
              raw: r,
            });
          }
        }
      }

      if (csitRes.ok) {
        const cJson = (await csitRes.json()) as { resources?: Array<Record<string, unknown>> };
        for (const r of cJson.resources || []) {
          if (r.status === 'needs_review' || r.status === 'draft' || r.status === 'verified') {
            next.push({
              key: `bachelor:${String(r.id)}`,
              source: 'bachelor',
              id: String(r.id),
              title: String(r.title || r.id),
              subtitle: `B.Sc. CSIT • Sem ${String(r.semesterNumber || r.semester_number || '?')} (${String(r.courseCode || r.course_code || '')})`,
              status: r.status === 'verified' ? 'approved_pending_publish' : String(r.status),
              body: String(r.content || ''),
              summary: String(r.summary || ''),
              version: Number(r.version ?? 1),
              updatedAt: String(r.updatedAt || r.updated_at || ''),
              raw: r,
            });
          }
        }
      }

      if (subRes.ok) {
        const subJson = (await subRes.json()) as { submissions?: Array<Record<string, unknown>> };
        for (const r of subJson.submissions || []) {
          if (r.status === 'pending_review' || r.status === 'revision_requested' || r.status === 'approved') {
            next.push({
              key: `submission:${String(r.id)}`,
              source: 'submission',
              id: String(r.id),
              title: String(r.title || r.id),
              subtitle: `${String(r.education_level || 'school')} • ${String(r.subject_or_course || '')} (${String(r.resource_type || '')})`,
              status: r.status === 'approved' ? 'approved_pending_content' : String(r.status),
              body: String(r.review_comment || 'Submission queued for editorial verification.'),
              summary: '',
              updatedAt: String(r.updated_at || ''),
              raw: r,
            });
          }
        }
      }

      next.sort((a, b) => {
        const priority = (item: QueueItem) =>
          item.status === 'needs_review' || item.status === 'pending_review' || item.status === 'revision_requested'
            ? 0
            : item.status === 'approved_pending_publish' || item.status === 'approved_pending_content'
              ? 1
              : 2;
        return priority(a) - priority(b) || b.updatedAt.localeCompare(a.updatedAt);
      });
      setItems(next);
      setSelectedKey((prev) => (prev && next.some((i) => i.key === prev) ? prev : next[0]?.key || null));
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : 'Unable to load editorial review queue.');
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    void loadQueue();
  }, [loadQueue]);

  const selected = items.find((i) => i.key === selectedKey) || null;
  const queueCounts = getEditorialQueueCounts(items);

  useEffect(() => {
    if (!selected || selected.source === 'submission') {
      setHistoryRows([]);
      return;
    }
    let active = true;
    (async () => {
      try {
        const token = await user.getIdToken();
        const url =
          selected.source === 'school'
            ? `/api/admin/site-content?historyFor=${encodeURIComponent(selected.id)}`
            : `/api/admin/bachelor-resources?historyId=${encodeURIComponent(selected.id)}`;
        const res = await fetch(url, { headers: { Authorization: `Bearer ${token}` }, cache: 'no-store' });
        if (!res.ok || !active) return;
        const json = (await res.json()) as { history?: Array<{ version: number; action: string; actor_email?: string | null; created_at: string; snapshot_json?: string }> };
        if (active) setHistoryRows(json.history ?? []);
      } catch {
        // ignore
      }
    })();
    return () => {
      active = false;
    };
  }, [selected, user]);

  const isAwaitingReview = Boolean(selected && ['needs_review', 'pending_review', 'revision_requested'].includes(selected.status));
  const isApprovedForPublication = Boolean(selected && selected.status === 'approved_pending_publish' && selected.source !== 'submission');
  const requestDecision = (decision: 'approve' | 'publish' | 'request_changes' | 'reject') => {
    if (!selected) return;
    if (decision === 'publish' && !isApprovedForPublication) return;
    if (decision !== 'publish' && !isAwaitingReview) return;
    const labels: Record<typeof decision, string> = {
      approve: `Approve "${selected.title}" for publication`,
      publish: `Publish approved "${selected.title}" live to website`,
      request_changes: `Request changes on "${selected.title}"`,
      reject: `Reject / archive "${selected.title}"`,
    };
    setReauthState({
      open: true,
      actionLabel: labels[decision],
      run: async () => {
        const token = await user.getIdToken(true);
        if (selected.source === 'school') {
          const mapStatus = {
            approve: 'approved',
            publish: 'published',
            request_changes: 'revision_requested',
            reject: 'rejected',
          }[decision];
          const res = await fetch('/api/admin/content-reviews', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
            body: JSON.stringify({
              action: 'review',
              source: 'school',
              id: selected.id,
              version: selected.version,
              status: mapStatus,
              comment: reviewerNotes.trim() || undefined,
              checklistScore: `${checklist.filter(Boolean).length}/${EDITORIAL_CHECKLIST.length}`,
            }),
          });
          if (!res.ok) {
            const errJson = (await res.json().catch(() => null)) as { error?: string } | null;
            throw new Error(errJson?.error || 'School content review update failed.');
          }
        } else if (selected.source === 'submission') {
          if (decision === 'publish') throw new Error('This submission does not contain student-facing content. Create or import the managed resource before publishing.');
          const mapStatus = {
            approve: 'approved',
            publish: 'published',
            request_changes: 'revision_requested',
            reject: 'rejected',
          }[decision];
          const res = await fetch('/api/admin/content-reviews', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
            body: JSON.stringify({
              action: 'review',
              source: 'submission',
              id: selected.id,
              status: mapStatus,
              comment: reviewerNotes.trim() || undefined,
            }),
          });
          if (!res.ok) {
            const errJson = (await res.json().catch(() => null)) as { error?: string } | null;
            throw new Error(errJson?.error || 'Editorial review update failed.');
          }
        } else if (selected.source === 'bachelor' && selected.raw) {
          const mapStatus = {
            approve: 'verified',
            publish: 'published',
            request_changes: 'draft',
            reject: 'archived',
          }[decision];
          const res = await fetch('/api/admin/bachelor-resources', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
            body: JSON.stringify({
              ...selected.raw,
              status: mapStatus,
            }),
          });
          if (!res.ok) {
            const errJson = (await res.json().catch(() => null)) as { error?: string } | null;
            throw new Error(errJson?.error || 'CSIT resource review update failed.');
          }
        }

        setNotice(decision === 'approve'
          ? selected.source === 'submission'
            ? `"${selected.title}" has an approved editorial tracking record. This does not publish student content; create or import the actual resource in its managed editor.`
            : `"${selected.title}" is approved but remains private. Use Publish Now as a separate action to make it visible to students.`
          : decision === 'publish'
            ? `"${selected.title}" is now published. Refresh the student page to verify delivery.`
            : `Editorial action "${labels[decision]}" completed.`);
        setReviewerNotes('');
        await loadQueue();
      },
    });
  };

  const checkedCount = checklist.filter(Boolean).length;

  return (
    <div className="space-y-6">
      <ReauthModal
        open={reauthState.open}
        user={user}
        actionLabel={reauthState.actionLabel}
        onClose={() => setReauthState({ open: false, actionLabel: '', run: null })}
        onSuccess={async () => {
          const fn = reauthState.run;
          setReauthState({ open: false, actionLabel: '', run: null });
          if (fn) {
            try {
              setError(null);
              await fn();
            } catch (e) {
              setError(e instanceof Error ? e.message : 'Action failed.');
            }
          }
        }}
      />

      {/* Editorial queue summary */}
      <section className="rounded-2xl border border-[#E5E5EA] bg-white p-5 space-y-4" aria-labelledby="editorial-queue-heading">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="min-w-0">
            <h2 id="editorial-queue-heading" className="text-base font-bold text-[#1D1D1F]">Editorial review queue</h2>
            <p className="mt-1 text-xs text-[#6E6E73]">
              {loading
                ? 'Loading editorial records…'
                : error
                  ? 'Queue data could not be verified. Refresh after resolving the error.'
                  : queueCounts.awaitingReview > 0 || queueCounts.awaitingPublish > 0
                    ? `${queueCounts.awaitingReview} item(s) awaiting review · ${queueCounts.awaitingPublish} approved item(s) awaiting publication.`
                    : 'No submitted items are waiting for review or publication.'}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {loading ? (
              <span className="rounded-full border border-[#DCE5DC] bg-[#F7F7F5] px-3 py-1.5 text-xs font-semibold text-[#53645A]">Loading queue…</span>
            ) : error ? (
              <span className="rounded-full border border-red-200 bg-red-50 px-3 py-1.5 text-xs font-semibold text-red-700">Queue unavailable</span>
            ) : queueCounts.awaitingReview > 0 || queueCounts.awaitingPublish > 0 ? (
              <>
                {queueCounts.awaitingReview > 0 && <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-200 bg-amber-50 px-3 py-1.5 text-xs font-bold text-amber-800 tabular-nums">{queueCounts.awaitingReview} awaiting review</span>}
                {queueCounts.awaitingPublish > 0 && <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-blue-50 px-3 py-1.5 text-xs font-bold text-blue-900 tabular-nums">{queueCounts.awaitingPublish} awaiting publication</span>}
              </> 
            ) : (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-800">
                <CheckCircle2 className="h-3.5 w-3.5" /> All caught up
              </span>
            )}
            {queueCounts.drafts > 0 && (
              <span className="rounded-full border border-[#DCE5DC] bg-[#F7F7F5] px-3 py-1.5 text-xs font-semibold text-[#53645A] tabular-nums">
                {queueCounts.drafts} drafts
              </span>
            )}
            <span className="rounded-full border border-[#E5E5EA] bg-white px-3 py-1.5 text-xs font-semibold text-[#53645A] tabular-nums">
              {queueCounts.total} workspace records
            </span>
          </div>
          <div className="flex items-center gap-2">
            {onOpenNewSubmission && (
              <button
                type="button"
                onClick={onOpenNewSubmission}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#2E7D32] text-white text-xs font-semibold"
              >
                <Send className="w-3.5 h-3.5" />
                Submit Item
              </button>
            )}
            <button
              type="button"
              onClick={() => void loadQueue()}
              disabled={loading}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-[#E5E5EA] text-xs font-semibold text-[#1D1D1F] hover:bg-[#F5F5F7]"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
              Refresh Queue
            </button>
          </div>
        </div>

        {notice && (
          <div className="p-3 rounded-xl bg-[#E8F5E9] border border-[#C8E6C9] text-xs text-[#1B4332]">
            {notice}
          </div>
        )}
        {error && (
          <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700">
            {error}
          </div>
        )}

        {items.length === 0 ? (
          loading ? (
            <div className="rounded-xl border border-[#E5E5EA] bg-white px-5 py-8 text-center text-sm text-[#6E6E73]" role="status">Loading editorial records…</div>
          ) : error ? (
            <div className="rounded-xl border border-red-200 bg-red-50 px-5 py-8 text-center text-sm text-red-800" role="alert">The queue cannot be confirmed as empty because one or more data sources failed.</div>
          ) : (
            <div className="rounded-xl border border-dashed border-[#D2D2D7] bg-[#F7F7F5] px-5 py-10 text-center">
              <CheckCircle2 className="mx-auto h-7 w-7 text-emerald-700" aria-hidden="true" />
              <p className="mt-3 text-sm font-semibold text-[#1D1D1F]">The review queue is clear</p>
              <p className="mt-1 text-xs text-[#6E6E73]">New submissions will appear here when they are ready for editorial review.</p>
            </div>
          )
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {items.slice(0, 9).map((item) => {
              const active = item.key === selectedKey;
              return (
                <button
                  key={item.key}
                  type="button"
                  aria-pressed={selectedKey === item.key}
                  onClick={() => setSelectedKey(item.key)}
                  className={`admin-editor-queue-item text-left p-3.5 rounded-xl border transition-all ${
                    active
                      ? 'border-[#2E7D32] bg-[#F0F7F2] ring-1 ring-[#2E7D32]'
                      : 'border-[#E5E5EA] bg-white hover:bg-[#F7F7F5]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 text-[11px] font-semibold text-[#6E6E73]">
                    <span className="truncate">{item.subtitle}</span>
                    <span className="px-2 py-0.5 rounded-full bg-white border border-[#E5E5EA] text-[#1D1D1F] shrink-0">
                      {editorialStatusLabel(item.status)}
                    </span>
                  </div>
                  <div className="mt-1.5 text-sm font-bold text-[#1D1D1F] truncate">{item.title}</div>
                </button>
              );
            })}
          </div>
        )}
      </section>

      {/* Split Workspace: 7-col Preview + 5-col Checklist & Decisions */}
      {selected && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left 7-col Preview */}
          <div className="lg:col-span-7 bg-white border border-[#E5E5EA] rounded-2xl p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#E5E5EA]">
              <div>
                <div className="text-[11px] font-bold uppercase tracking-wider text-[#2E7D32]">
                  Submission Preview • {selected.version ? `Rev ${selected.version}` : selected.source.toUpperCase()}
                </div>
                <h3 className="text-lg font-bold text-[#1D1D1F] mt-0.5">{selected.title}</h3>
                <p className="text-xs text-[#6E6E73]">{selected.subtitle}</p>
              </div>
              <span className="px-2.5 py-1 rounded-full bg-amber-50 border border-amber-200 text-xs font-semibold text-amber-800">
                {editorialStatusLabel(selected.status)}
              </span>
            </div>

            {selected.summary && (
              <div className="p-3.5 rounded-xl bg-[#F7F7F5] text-xs text-[#1D1D1F]">
                <strong>Summary:</strong> {selected.summary}
              </div>
            )}

            {selected.source === 'submission' && (
              <div className="rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs leading-5 text-amber-950">
                This is an editorial submission record only; it does not contain the actual learning content. Approving it records the decision but does not publish it to students. Create or import the actual resource in its managed editor, then submit that resource for review.
              </div>
            )}
            {selected.status === 'approved_pending_publish' && (
              <div className="rounded-xl border border-blue-200 bg-blue-50 p-3 text-xs leading-5 text-blue-950">
                Approved and still private. Publishing is a separate action. The Publish Now button opens a fresh password verification before student delivery is enabled.
              </div>
            )}
            <div className="prose prose-sm max-w-none text-[#1D1D1F] border border-[#E5E5EA] rounded-xl p-4 bg-[#FFFFFF] max-h-[420px] overflow-y-auto">
              <MathRenderer content={selected.body || '_No body text provided._'} />
            </div>

            {/* Revision History */}
            <div className="admin-version-history space-y-2 pt-2 border-t border-[#E5E5EA]">
              <div className="flex items-center gap-1.5 text-xs font-bold text-[#1D1D1F]">
                <History className="w-3.5 h-3.5 text-[#6E6E73]" />
                Revision History ({historyRows.length})
              </div>
              {historyRows.length === 0 ? (
                <p className="text-xs text-[#6E6E73]">No prior revision snapshots recorded.</p>
              ) : (
                <div className="space-y-1.5 max-h-40 overflow-y-auto">
                  {historyRows.map((h) => (
                    <div key={h.version} className="flex items-center justify-between text-xs px-3 py-2 rounded-lg bg-[#F7F7F5]">
                      <span className="font-semibold">
                        v{h.version} — {h.action}
                      </span>
                      <span className="text-[#6E6E73]">
                        {h.actor_email || 'Admin'} • {new Date(h.created_at).toLocaleString()}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Right 5-col 10-Point Checklist & Decisions */}
          <div className="lg:col-span-5 bg-white border border-[#E5E5EA] rounded-2xl p-6 space-y-5">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-[#1D1D1F] flex items-center gap-2">
                <FileCheck className="w-4 h-4 text-[#2E7D32]" />
                10-Point Editorial Checklist
              </h3>
              <span className="px-2.5 py-0.5 rounded-full bg-[#E8F5E9] text-[#2E7D32] text-xs font-bold tabular-nums">
                {checkedCount} / {EDITORIAL_CHECKLIST.length} Verified
              </span>
            </div>

            <div className="space-y-2 max-h-72 overflow-y-auto pr-1">
              {EDITORIAL_CHECKLIST.map((label, idx) => (
                <label
                  key={label}
                  className="flex items-start gap-2.5 p-2.5 rounded-xl border border-[#E5E5EA] hover:bg-[#F7F7F5] cursor-pointer text-xs text-[#1D1D1F]"
                >
                  <input
                    type="checkbox"
                    checked={checklist[idx]}
                    onChange={(e) =>
                      setChecklist((prev) => prev.map((v, i) => (i === idx ? e.target.checked : v)))
                    }
                    className="mt-0.5 rounded border-[#D2D2D7] text-[#2E7D32] focus:ring-[#2E7D32]"
                  />
                  <span>{label}</span>
                </label>
              ))}
            </div>

            <div>
              <label htmlFor="editorial-notes" className="block text-xs font-semibold text-[#1D1D1F] mb-1.5">
                Reviewer Notes & Feedback
              </label>
              <textarea
                id="editorial-notes"
                rows={3}
                value={reviewerNotes}
                onChange={(e) => setReviewerNotes(e.target.value)}
                placeholder="Document verification notes or required corrections..."
                className="w-full px-3 py-2 rounded-xl border border-[#D2D2D7] text-xs focus:outline-none focus:border-[#2E7D32]"
              />
            </div>

            <div className="grid grid-cols-2 gap-2.5 pt-2">
              <button
                type="button"
                disabled={!isAwaitingReview}
                onClick={() => requestDecision('approve')}
                className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-[#0071E3] hover:bg-[#0062C4] text-white text-xs font-semibold disabled:cursor-not-allowed disabled:opacity-40"
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                Approve for publication
              </button>
              <button
                type="button"
                disabled={!isApprovedForPublication}
                onClick={() => requestDecision('publish')}
                className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-[#2E7D32] hover:bg-[#256628] text-white text-xs font-semibold disabled:cursor-not-allowed disabled:opacity-40"
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                Publish Now
              </button>
              <button
                type="button"
                disabled={!isAwaitingReview}
                onClick={() => requestDecision('request_changes')}
                className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl border border-amber-300 bg-amber-50 hover:bg-amber-100 text-amber-900 text-xs font-semibold disabled:cursor-not-allowed disabled:opacity-40"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Request Changes
              </button>
              <button
                type="button"
                disabled={!isAwaitingReview}
                onClick={() => requestDecision('reject')}
                className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl border border-red-200 bg-red-50 hover:bg-red-100 text-red-700 text-xs font-semibold disabled:cursor-not-allowed disabled:opacity-40"
              >
                <XCircle className="w-3.5 h-3.5" />
                Reject / Archive
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
