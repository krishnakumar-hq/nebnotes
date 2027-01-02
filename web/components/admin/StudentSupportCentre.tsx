'use client';

import React, { useCallback, useEffect, useState } from 'react';
import type { User } from 'firebase/auth';
import { ReauthModal } from './AdminGovernancePanels';
import {
  MessageSquare,
  Plus,
  RefreshCw,
  Send,
  ShieldAlert,
  CheckCircle2,
  Clock,
  Lock,
} from 'lucide-react';

interface SupportTicket {
  id: string;
  student_key: string;
  student_label: string;
  subject: string;
  category: string;
  priority: 'low' | 'normal' | 'high' | 'urgent';
  status: 'open' | 'in_progress' | 'escalated' | 'resolved' | 'closed';
  assigned_to_email: string | null;
  escalated_reason: string | null;
  created_at: string;
  updated_at: string;
  email_status?: 'pending' | 'processing' | 'sent' | 'failed' | null;
  email_error_code?: string | null;
}

interface SupportHistoryItem {
  id: string;
  actor_type: 'student' | 'admin' | 'system';
  action: string;
  from_status: string | null;
  to_status: string | null;
  created_at: string;
}

interface SupportMessage {
  id: string;
  ticket_id: string;
  sender_type: 'student' | 'admin' | 'internal_note';
  sender_label: string;
  body: string;
  created_at: string;
}

const STATUS_BADGE: Record<SupportTicket['status'], string> = {
  open: 'bg-blue-50 text-blue-700 border-blue-200',
  in_progress: 'bg-amber-50 text-amber-800 border-amber-200',
  escalated: 'bg-rose-50 text-rose-700 border-rose-200',
  resolved: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  closed: 'bg-slate-100 text-slate-700 border-slate-200',
};

export function StudentSupportCentre({ user }: { user: User }) {
  const [tickets, setTickets] = useState<SupportTicket[]>([]);
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [selectedTicket, setSelectedTicket] = useState<SupportTicket | null>(null);
  const [messages, setMessages] = useState<SupportMessage[]>([]);
  const [history, setHistory] = useState<SupportHistoryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [serviceReady, setServiceReady] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [messagesLoading, setMessagesLoading] = useState(false);
  const [messageError, setMessageError] = useState<string | null>(null);
  const [replyBody, setReplyBody] = useState('');
  const [replyIdempotencyKey, setReplyIdempotencyKey] = useState(() => crypto.randomUUID());
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [isInternalNote, setIsInternalNote] = useState(false);

  const [creating, setCreating] = useState(false);
  const [newSubject, setNewSubject] = useState('');
  const [newStudentLabel, setNewStudentLabel] = useState('');
  const [newPriority, setNewPriority] = useState<SupportTicket['priority']>('normal');
  const [newBody, setNewBody] = useState('');

  const [pendingAction, setPendingAction] = useState<{
    label: string;
    run: (proofToken?: string) => Promise<void>;
  } | null>(null);

  const loadTickets = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const token = await user.getIdToken();
      const params = new URLSearchParams();
      if (statusFilter !== 'all') params.set('status',statusFilter);
      if (categoryFilter) params.set('category',categoryFilter);
      if (searchQuery.trim()) params.set('q',searchQuery.trim());
      const res = await fetch(`/api/admin/support-tickets?${params.toString()}`, {
        headers: { Authorization: `Bearer ${token}` },
        cache: 'no-store',
      });
      const data = (await res.json().catch(() => null)) as {
        configured?: boolean;
        tickets?: SupportTicket[];
        migrationRequired?: boolean;
        requiredMigration?: string;
        code?: string;
        diagnosticCode?: string;
        error?: string;
      } | null;
      if (!res.ok || data?.configured !== true || data?.migrationRequired || !Array.isArray(data?.tickets)) {
        const reason = data?.error || 'Support ticket storage is not available. Check the ANALYTICS_DB configuration and migrations.';
        const diagnostic = data?.diagnosticCode || data?.code;
        throw new Error(diagnostic ? `${reason} [${diagnostic}]` : reason);
      }
      setTickets(data.tickets);
      setServiceReady(true);
      setSelectedTicket((current) => current
        ? data.tickets?.find((ticket) => ticket.id === current.id) ?? null
        : null);
    } catch (cause) {
      setServiceReady(false);
      setTickets([]);
      setSelectedTicket(null);
      setMessages([]);
      setError(cause instanceof Error ? cause.message : 'Unable to reach support ticket service.');
    } finally {
      setLoading(false);
    }
  }, [user, statusFilter, categoryFilter, searchQuery]);

  const loadMessages = useCallback(
    async (ticketId: string) => {
      setMessagesLoading(true);
      setMessageError(null);
      try {
        const token = await user.getIdToken();
        const res = await fetch(`/api/admin/support-tickets?ticketId=${encodeURIComponent(ticketId)}`, {
          headers: { Authorization: `Bearer ${token}` },
          cache: 'no-store',
        });
        const data = (await res.json().catch(() => null)) as {
          messages?: SupportMessage[];
          history?: SupportHistoryItem[];
          code?: string;
          diagnosticCode?: string;
          error?: string;
        } | null;
        if (!res.ok || !Array.isArray(data?.messages)) {
          const reason = data?.error || 'The selected ticket conversation could not be loaded.';
          const diagnostic = data?.diagnosticCode || data?.code;
          throw new Error(diagnostic ? `${reason} [${diagnostic}]` : reason);
        }
        setMessages(data.messages);
        setHistory(Array.isArray(data.history) ? data.history : []);
      } catch (cause) {
        setMessages([]);
        setHistory([]);
        setMessageError(cause instanceof Error ? cause.message : 'The selected ticket conversation could not be loaded.');
      } finally {
        setMessagesLoading(false);
      }
    },
    [user]
  );

  useEffect(() => {
    void loadTickets();
  }, [loadTickets]);

  const postSupportMutation = async (payload: Record<string, unknown>, proofToken?: string) => {
    const token = await user.getIdToken();
    const res = await fetch('/api/admin/support-tickets', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
        ...(proofToken ? { 'X-Admin-Reauth-Proof': proofToken } : {}),
      },
      body: JSON.stringify(payload),
    });
    const data = (await res.json().catch(() => null)) as { error?: string; code?: string; diagnosticCode?: string } | null;
    if (!res.ok) {
      const reason = data?.error || 'Support action failed.';
      const diagnostic = data?.diagnosticCode || data?.code;
      throw new Error(diagnostic ? `${reason} [${diagnostic}]` : reason);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-base font-bold text-[#1D1D1F]">Student Support Centre</h3>
          <p className="text-xs text-[#6E6E73]">
            Manage open, in-progress, escalated, and resolved student support tickets with internal notes.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <input value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder="Search ticket, subject or student" className="min-w-0 rounded-xl border border-[#D2D2D7] px-3 py-1.5 text-xs" />
          <select value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)} className="rounded-xl border border-[#D2D2D7] bg-white px-3 py-1.5 text-xs">
            <option value="">All categories</option>
            {Array.from(new Set(tickets.map((ticket) => ticket.category))).sort().map((category) => <option key={category} value={category}>{category.replace(/_/g,' ')}</option>)}
          </select>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="rounded-xl border border-[#D2D2D7] bg-white px-3 py-1.5 text-xs font-medium"
          >
            <option value="all">All Statuses</option>
            <option value="open">Open</option>
            <option value="in_progress">In Progress</option>
            <option value="escalated">Escalated</option>
            <option value="resolved">Resolved</option>
            <option value="closed">Closed</option>
          </select>
          <button
            type="button"
            onClick={() => setCreating((v) => !v)}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#2E7D32] text-white text-xs font-semibold"
          >
            <Plus className="w-3.5 h-3.5" />
            New Ticket
          </button>
          <button
            type="button"
            onClick={loadTickets}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl border border-[#D2D2D7] bg-white text-xs font-semibold"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            Refresh
          </button>
        </div>
      </div>

      {error && (
        <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700">{error}</div>
      )}

      {creating && (
        <div className="rounded-2xl border border-[#E5E5EA] bg-[#FAFAFC] p-4 space-y-3">
          <div className="text-xs font-bold text-[#1D1D1F]">Create Support Ticket</div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            <input
              type="text"
              placeholder="Student identifier / label"
              value={newStudentLabel}
              onChange={(e) => setNewStudentLabel(e.target.value)}
              className="rounded-xl border border-[#D2D2D7] bg-white px-3 py-2 text-xs"
            />
            <input
              type="text"
              placeholder="Ticket subject"
              value={newSubject}
              onChange={(e) => setNewSubject(e.target.value)}
              className="rounded-xl border border-[#D2D2D7] bg-white px-3 py-2 text-xs"
            />
            <select
              value={newPriority}
              onChange={(e) => setNewPriority(e.target.value as SupportTicket['priority'])}
              className="rounded-xl border border-[#D2D2D7] bg-white px-3 py-2 text-xs"
            >
              <option value="low">Low Priority</option>
              <option value="normal">Normal Priority</option>
              <option value="high">High Priority</option>
              <option value="urgent">Urgent Priority</option>
            </select>
          </div>
          <textarea
            rows={2}
            placeholder="Initial support note or student inquiry..."
            value={newBody}
            onChange={(e) => setNewBody(e.target.value)}
            className="w-full rounded-xl border border-[#D2D2D7] bg-white px-3 py-2 text-xs"
          />
          <div className="flex justify-end gap-2">
            <button type="button" onClick={() => setCreating(false)} className="px-3 py-1.5 rounded-lg text-xs text-[#6E6E73]">
              Cancel
            </button>
            <button
              type="button"
              disabled={!newSubject.trim() || !newBody.trim()}
              onClick={() =>
                setPendingAction({
                  label: 'Create student support ticket',
                  run: async (proofToken) => {
                    await postSupportMutation(
                      {
                        action: 'create',
                        studentLabel: newStudentLabel.trim() || 'Student',
                        subject: newSubject.trim(),
                        priority: newPriority,
                        body: newBody.trim(),
                      },
                      proofToken
                    );
                    setCreating(false);
                    setNewSubject('');
                    setNewStudentLabel('');
                    setNewBody('');
                    await loadTickets();
                  },
                })
              }
              className="px-3.5 py-1.5 rounded-lg bg-[#2E7D32] text-white text-xs font-semibold disabled:opacity-40"
            >
              Create Ticket
            </button>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="space-y-2">
          {loading ? (
            <p className="text-xs text-[#6E6E73] py-4">Loading tickets...</p>
          ) : !serviceReady || error ? (
            <div role="status" className="rounded-xl border border-dashed border-amber-200 bg-amber-50 p-6 text-center text-xs text-amber-900">
              Support tickets are unavailable. Resolve the service error above and refresh this view.
            </div>
          ) : tickets.length === 0 ? (
            <div className="rounded-xl border border-dashed border-[#D2D2D7] p-6 text-center text-xs text-[#6E6E73]">
              No support tickets in this view.
            </div>
          ) : (
            tickets.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => {
                  setSelectedTicket(t);
                  setMessages([]);
                  setMessageError(null);
                  void loadMessages(t.id);
                }}
                className={`w-full text-left rounded-xl border p-3.5 transition-colors ${
                  selectedTicket?.id === t.id ? 'border-[#2E7D32] bg-[#F0FDF4]' : 'border-[#E5E5EA] bg-white hover:bg-[#FAFAFC]'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-semibold text-xs text-[#1D1D1F] truncate">{t.subject}</span>
                  <span className={`px-2 py-0.5 rounded-full border text-[10px] font-semibold ${STATUS_BADGE[t.status]}`}>
                    {t.status.replace('_', ' ')}
                  </span>
                </div>
                <div className="mt-1 text-[11px] text-[#6E6E73] flex items-center justify-between">
                  <span>{t.student_label} • Priority: {t.priority}</span>
                  <span>{new Date(t.updated_at).toLocaleDateString()}</span>
                </div>
              </button>
            ))
          )}
        </div>

        <div className="rounded-2xl border border-[#E5E5EA] bg-white p-4 space-y-3">
          {!selectedTicket ? (
            <div className="text-xs text-[#6E6E73] py-10 text-center">
              Select a support ticket to view conversation, internal notes, and resolution controls.
            </div>
          ) : (
            <>
              <div className="flex flex-wrap items-start justify-between gap-2 border-b border-[#E5E5EA] pb-3">
                <div>
                  <h4 className="text-sm font-bold text-[#1D1D1F]">{selectedTicket.subject}</h4>
                  <p className="text-[11px] text-[#6E6E73]">
                    {selectedTicket.student_label} • {selectedTicket.priority} priority
                  </p>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {selectedTicket.status === 'resolved' ? (
                    <>
                      <button type="button" onClick={() => setPendingAction({
                        label: 'Close resolved support ticket',
                        run: async (proofToken) => {
                          await postSupportMutation({ action: 'update_status', ticketId: selectedTicket.id, status: 'closed' }, proofToken);
                          await loadTickets();
                        },
                      })} className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 border border-slate-200 text-[11px] font-semibold">
                        Close
                      </button>
                      <button type="button" onClick={() => setPendingAction({
                        label: 'Reopen support ticket',
                        run: async (proofToken) => {
                          await postSupportMutation({ action: 'update_status', ticketId: selectedTicket.id, status: 'open' }, proofToken);
                          await loadTickets();
                        },
                      })} className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-amber-50 text-amber-800 border border-amber-200 text-[11px] font-semibold">
                        <Clock className="w-3 h-3" /> Reopen
                      </button>
                    </>
                  ) : selectedTicket.status === 'closed' ? (
                    <button type="button" onClick={() => setPendingAction({
                      label: 'Reopen support ticket',
                      run: async (proofToken) => {
                        await postSupportMutation({ action: 'update_status', ticketId: selectedTicket.id, status: 'open' }, proofToken);
                        await loadTickets();
                      },
                    })} className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-amber-50 text-amber-800 border border-amber-200 text-[11px] font-semibold">
                      <Clock className="w-3 h-3" /> Reopen
                    </button>
                  ) : (
                    <>
                      {selectedTicket.status !== 'in_progress' && (
                        <button type="button" onClick={() => setPendingAction({
                          label: 'Move support ticket to in progress',
                          run: async (proofToken) => {
                            await postSupportMutation({ action: 'update_status', ticketId: selectedTicket.id, status: 'in_progress' }, proofToken);
                            await loadTickets();
                          },
                        })} className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-amber-50 text-amber-800 border border-amber-200 text-[11px] font-semibold">
                          <Clock className="w-3 h-3" /> In Progress
                        </button>
                      )}
                      <button type="button" disabled={replyBody.trim().length < 5 || isInternalNote} onClick={() => setPendingAction({
                        label: 'Resolve support ticket with student response',
                        run: async (proofToken) => {
                          await postSupportMutation({ action: 'update_status', ticketId: selectedTicket.id, status: 'resolved', body: replyBody.trim(), idempotencyKey: replyIdempotencyKey }, proofToken);
                          setReplyBody('');
                          setReplyIdempotencyKey(crypto.randomUUID());
                          await loadMessages(selectedTicket.id);
                          await loadTickets();
                        },
                      })} className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-200 text-[11px] font-semibold">
                        <CheckCircle2 className="w-3 h-3" /> Resolve
                      </button>
                      <button type="button" onClick={() => setPendingAction({
                        label: 'Escalate support ticket',
                        run: async (proofToken) => {
                          await postSupportMutation({ action: 'update_status', ticketId: selectedTicket.id, status: 'escalated' }, proofToken);
                          await loadTickets();
                        },
                      })} className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-rose-50 text-rose-700 border border-rose-200 text-[11px] font-semibold">
                        <ShieldAlert className="w-3 h-3" /> Escalate
                      </button>
                    </>
                  )}
                </div>
              </div>

              <section className="rounded-xl border border-[#E5E5EA] bg-[#FAFAF8] px-3 py-2 text-[11px] text-[#424245]">
                <span>Email notification status: <strong>{selectedTicket.email_status || 'not configured for this ticket'}</strong></span>
                {selectedTicket.email_error_code === 'idempotency_window_expired' ? (
                  <p className="mt-1 text-[10px] text-amber-800">Automatic resend is blocked because the provider idempotency window expired after an ambiguous attempt. Check the Resend activity log before authorizing a new message.</p>
                ) : ['pending','failed','processing'].includes(selectedTicket.email_status || '') && (
                  <button type="button" className="ml-2 font-semibold text-[#2E7D32] underline" onClick={() => setPendingAction({
                    label: 'Retry support email notification',
                    run: async (proofToken) => {
                      await postSupportMutation({ action: 'retry_notifications', ticketId: selectedTicket.id }, proofToken);
                      await loadTickets();
                    },
                  })}>Retry</button>
                )}
                <p className="mt-1 text-[10px] text-[#6E6E73]">“Sent” means the email provider accepted the request; it does not confirm inbox delivery.</p>
              </section>

              <div className="max-h-56 overflow-y-auto space-y-2">
                {messagesLoading ? (
                  <p role="status" className="py-4 text-center text-xs text-[#6E6E73]">Loading conversation…</p>
                ) : messageError ? (
                  <p role="alert" className="rounded-lg border border-red-200 bg-red-50 p-3 text-xs text-red-700">{messageError}</p>
                ) : messages.length === 0 ? (
                  <p className="py-4 text-center text-xs text-[#6E6E73]">No conversation messages have been recorded for this ticket.</p>
                ) : messages.map((m) => (
                  <div
                    key={m.id}
                    className={`rounded-xl p-2.5 text-xs ${
                      m.sender_type === 'internal_note'
                        ? 'bg-amber-50 border border-amber-200 text-amber-950'
                        : 'bg-[#F5F5F7] text-[#1D1D1F]'
                    }`}
                  >
                    <div className="flex items-center justify-between text-[10px] font-semibold text-[#6E6E73] mb-1">
                      <span className="inline-flex items-center gap-1">
                        {m.sender_type === 'internal_note' ? <Lock className="w-3 h-3" /> : <MessageSquare className="w-3 h-3" />}
                        {m.sender_label} {m.sender_type === 'internal_note' ? '(Internal Note)' : ''}
                      </span>
                      <span>{new Date(m.created_at).toLocaleString()}</span>
                    </div>
                    <p className="whitespace-pre-wrap">{m.body}</p>
                  </div>
                ))}
              </div>

              <section className="rounded-xl border border-[#E5E5EA] bg-[#FAFAF8] p-3" aria-label="Ticket history">
                <h5 className="text-[11px] font-bold text-[#424245]">Ticket history</h5>
                {history.length === 0 ? <p className="mt-1 text-[10px] text-[#6E6E73]">No status or activity history is recorded.</p> : (
                  <ol className="mt-2 space-y-2">
                    {history.map((item) => <li key={item.id} className="flex flex-wrap justify-between gap-2 text-[10px]">
                      <span className="text-[#424245]"><strong className="capitalize">{item.action.replace(/_/g, ' ')}</strong>
                        {item.from_status || item.to_status ? ` · ${item.from_status || 'new'} → ${item.to_status || '—'}` : ''}
                        <span className="text-[#6E6E73]"> · {item.actor_type}</span>
                      </span>
                      <time className="text-[#6E6E73]">{new Date(item.created_at).toLocaleString()}</time>
                    </li>)}
                  </ol>
                )}
              </section>

              <div className="space-y-2 pt-2 border-t border-[#E5E5EA]">
                <label className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#424245] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={isInternalNote}
                    onChange={(e) => setIsInternalNote(e.target.checked)}
                    className="rounded border-[#D2D2D7]"
                  />
                  <span>Save as internal staff note (hidden from student)</span>
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={replyBody}
                    onChange={(e) => setReplyBody(e.target.value)}
                    placeholder={isInternalNote ? 'Add internal note...' : 'Write reply or resolution message to student...'}
                    className="flex-1 rounded-xl border border-[#D2D2D7] px-3 py-2 text-xs"
                  />
                  <button
                    type="button"
                    disabled={!replyBody.trim()}
                    onClick={() =>
                      setPendingAction({
                        label: isInternalNote ? 'Add internal support note' : 'Send student support reply',
                        run: async (proofToken) => {
                          await postSupportMutation(
                            {
                              action: isInternalNote ? 'internal_note' : 'reply',
                              ticketId: selectedTicket.id,
                              body: replyBody.trim(),
                              idempotencyKey: replyIdempotencyKey,
                            },
                            proofToken
                          );
                          setReplyBody('');
                          setReplyIdempotencyKey(crypto.randomUUID());
                          await loadMessages(selectedTicket.id);
                        },
                      })
                    }
                    className="inline-flex items-center gap-1 px-3.5 py-2 rounded-xl bg-[#2E7D32] text-white text-xs font-semibold disabled:opacity-40"
                  >
                    <Send className="w-3.5 h-3.5" />
                    Send
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>

      <ReauthModal
        open={Boolean(pendingAction)}
        user={user}
        actionLabel={pendingAction?.label}
        reauthBinding={{ action: 'support_ticket_mutate', resourceType: 'student_support_ticket', resourceId: '*' }}
        onClose={() => setPendingAction(null)}
        onSuccess={async (proofToken) => {
          const fn = pendingAction?.run;
          setPendingAction(null);
          if (fn) {
            try {
              setError(null);
              await fn(proofToken);
            } catch (err) {
              setError(err instanceof Error ? err.message : 'Support operation failed.');
            }
          }
        }}
      />
    </div>
  );
}
