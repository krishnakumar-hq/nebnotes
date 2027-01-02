'use client';

import { useCallback, useEffect, useState, type FormEvent } from 'react';
import type { User } from 'firebase/auth';

type Ticket = {
  id: string; subject: string; category: string; priority: string; status: string;
  created_at: string; updated_at: string; message_count: number; has_new_reply?: number;
};
type Message = { id: string; sender_type: 'student' | 'admin'; sender_label: string; body: string; created_at: string };
type TicketHistoryItem = { id: string; actor_type: string; action: string; from_status: string | null; to_status: string | null; created_at: string };

type SupportPayload = { tickets?: Ticket[]; messages?: Message[]; history?: TicketHistoryItem[]; error?: string; code?: string };

async function requestSupportApi(
  user: User,
  url: string,
  init: RequestInit = {}
): Promise<{ response: Response; data: SupportPayload }> {
  const send = async (token: string) => {
    const headers = new Headers(init.headers);
    headers.set('Authorization', 'Bearer ' + token);
    const response = await fetch(url, { ...init, headers, cache: 'no-store' });
    const data = await response.json().catch(() => ({})) as SupportPayload;
    return { response, data };
  };

  let result = await send(await user.getIdToken());
  // A Firebase ID token can expire between the browser render and API request.
  // Refresh it once only when the server explicitly identifies an invalid token.
  if (result.response.status === 401 && result.data.code === 'INVALID_TOKEN') {
    result = await send(await user.getIdToken(true));
  }
  return result;
}

function supportErrorMessage(cause: unknown, fallback: string): string {
  if (cause instanceof TypeError) {
    return 'The support server could not be reached. Check your connection and retry.';
  }
  return cause instanceof Error ? cause.message : fallback;
}

export function StudentSupportTickets({ user, refreshNonce = 0 }: { user: User; refreshNonce?: number }) {
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [selected, setSelected] = useState<Ticket | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [history, setHistory] = useState<TicketHistoryItem[]>([]);
  const [reply, setReply] = useState('');
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');
  const [replyIdempotencyKey, setReplyIdempotencyKey] = useState(() => crypto.randomUUID());

  const loadTickets = useCallback(async () => {
    try {
      const { response, data } = await requestSupportApi(user, '/api/student/support-tickets');
      if (!response.ok) throw new Error(data.error || 'Support history is unavailable.');
      setTickets(data.tickets || []);
      setSelected((current) => current ? (data.tickets || []).find((item) => item.id === current.id) || current : current);
      setError('');
    } catch (cause) {
      setError(supportErrorMessage(cause, 'Support history is unavailable.'));
    } finally { setLoading(false); }
  }, [user]);

  const loadThread = useCallback(async (ticket: Ticket) => {
    setSelected(ticket);
    setMessages([]);
    setHistory([]);
    setError('');
    try {
      const { response, data } = await requestSupportApi(user, '/api/student/support-tickets?ticketId=' + encodeURIComponent(ticket.id));
      if (!response.ok) throw new Error(data.error || 'This conversation could not be opened.');
      setMessages(data.messages || []);
      setHistory(data.history || []);
    } catch (cause) { setError(supportErrorMessage(cause, 'This conversation could not be opened.')); }
  }, [user]);

  useEffect(() => { void loadTickets(); }, [loadTickets, refreshNonce]);

  const sendReply = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!selected || sending || reply.trim().length < 2) return;
    setSending(true); setError('');
    try {
      const { response, data } = await requestSupportApi(user, '/api/student/support-tickets', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'reply', ticketId: selected.id, message: reply.trim(), idempotencyKey: replyIdempotencyKey }),
      });
      if (!response.ok) throw new Error(data.error || 'Your reply could not be saved.');
      setReply(''); setReplyIdempotencyKey(crypto.randomUUID()); await loadThread(selected); await loadTickets();
    } catch (cause) { setError(supportErrorMessage(cause, 'Your reply could not be saved.')); }
    finally { setSending(false); }
  };

  const reopen = async () => {
    if (!selected) return;
    setSending(true); setError('');
    try {
      const { response, data } = await requestSupportApi(user, '/api/student/support-tickets', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'reopen', ticketId: selected.id }),
      });
      if (!response.ok) throw new Error(data.error || 'The ticket could not be reopened.');
      await loadTickets(); await loadThread({ ...selected, status: 'open' });
    } catch (cause) { setError(supportErrorMessage(cause, 'The ticket could not be reopened.')); }
    finally { setSending(false); }
  };

  return <section className="rounded-2xl border border-[#E5E5EA] bg-white p-4 sm:p-5 space-y-3">
    <div className="flex items-center justify-between gap-3">
      <div><h3 className="text-sm font-bold text-[#1D1D1F]">My Support Tickets</h3><p className="mt-1 text-xs text-[#6E6E73]">View staff replies and continue an existing conversation.</p></div>
      <button type="button" onClick={() => { setLoading(true); void loadTickets(); }} className="rounded-lg border border-[#D2D2D7] px-3 py-1.5 text-xs font-semibold">Refresh</button>
    </div>
    {error && <div role="alert" className="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-rose-50 px-3 py-2 text-xs text-rose-800"><span>{error}</span><button type="button" onClick={() => { setLoading(true); void loadTickets(); }} className="font-semibold underline">Retry tickets</button></div>}
    {loading ? <p className="text-xs text-[#6E6E73]">Loading ticket history…</p> : error && tickets.length === 0 ? null : tickets.length === 0 ?
      <p className="rounded-xl bg-[#F7F7F5] p-3 text-xs text-[#6E6E73]">You have not submitted a support ticket yet.</p> :
      <div className="grid gap-3 lg:grid-cols-[minmax(220px,0.85fr)_minmax(0,1.6fr)]">
        <div className="space-y-1.5" aria-label="Your support tickets">
          {tickets.map((ticket) => <button key={ticket.id} type="button" onClick={() => void loadThread(ticket)} aria-pressed={selected?.id === ticket.id}
            className={'w-full rounded-xl border p-3 text-left ' + (selected?.id === ticket.id ? 'border-[#2E7D32] bg-[#F1F8F1]' : 'border-[#E5E5EA] hover:bg-[#F7F7F5]')}>
            <span className="block text-xs font-semibold text-[#1D1D1F]">{ticket.subject}</span>
            <span className="mt-1 block text-[10px] text-[#6E6E73]">{ticket.id} · {ticket.category.replace(/_/g, ' ')}</span>
            <span className="mt-1 block text-[11px] text-[#6E6E73]">{ticket.status.replace(/_/g, ' ')} · {ticket.message_count} messages · Submitted {new Date(ticket.created_at).toLocaleDateString()} · Updated {new Date(ticket.updated_at).toLocaleDateString()}</span>
            {Boolean(ticket.has_new_reply) && <span className="mt-1 inline-block rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-800">New staff reply</span>}
          </button>)}
        </div>
        <div className="min-w-0 rounded-xl border border-[#E5E5EA] p-3">
          {!selected ? <p className="text-xs text-[#6E6E73]">Select a ticket to view its conversation.</p> : <>
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E5E5EA] pb-2">
              <div><p className="text-xs font-bold text-[#1D1D1F]">{selected.subject}</p><p className="mt-1 text-[10px] text-[#6E6E73]">Reference {selected.id} · {selected.status.replace(/_/g, ' ')}</p></div>
              {['resolved', 'closed'].includes(selected.status) && <button type="button" disabled={sending} onClick={() => void reopen()} className="rounded-lg border border-[#2E7D32] px-2.5 py-1.5 text-[11px] font-semibold text-[#1B5E20] disabled:opacity-50">Reopen ticket</button>}
            </div>
            <div className="max-h-72 space-y-2 overflow-y-auto py-3" aria-live="polite">
              {messages.map((message) => <article key={message.id} className={'rounded-xl p-3 text-xs ' + (message.sender_type === 'admin' ? 'bg-[#F1F5F0]' : 'bg-[#F7F7F5]')}>
                <div className="mb-1 flex justify-between gap-2"><span className="font-semibold">{message.sender_type === 'admin' ? 'NEB Notes team' : 'You'}</span><time className="text-[10px] text-[#6E6E73]">{new Date(message.created_at).toLocaleString()}</time></div>
                <p className="whitespace-pre-wrap leading-5">{message.body}</p>
              </article>)}
              {messages.length === 0 && <p className="text-xs text-[#6E6E73]">No messages loaded. Refresh this conversation.</p>}
            </div>
            <section className="mt-2 rounded-xl bg-[#FAFAF8] p-3" aria-label="Ticket history">
              <h4 className="text-[11px] font-bold text-[#424245]">Ticket history</h4>
              {history.length === 0 ? <p className="mt-1 text-[10px] text-[#6E6E73]">No additional status history has been recorded.</p> : (
                <ol className="mt-2 space-y-1.5">
                  {history.map((item) => <li key={item.id} className="flex flex-wrap justify-between gap-2 text-[10px]">
                    <span className="text-[#424245]"><strong className="capitalize">{item.action.replace(/_/g, ' ')}</strong>{item.from_status || item.to_status ? ` · ${item.from_status || 'new'} → ${item.to_status || '—'}` : ''}</span>
                    <time className="text-[#6E6E73]">{new Date(item.created_at).toLocaleString()}</time>
                  </li>)}
                </ol>
              )}
            </section>
            <form onSubmit={sendReply} className="space-y-2 border-t border-[#E5E5EA] pt-3">
              <label className="block text-xs font-semibold text-[#424245]">Reply to this ticket
                <textarea rows={3} maxLength={3000} value={reply} onChange={(event) => setReply(event.target.value)} className="mt-1.5 w-full rounded-xl border border-[#D2D2D7] p-2.5 text-xs font-normal" placeholder="Add information or respond to the team…" />
              </label>
              <div className="flex justify-end"><button disabled={sending || reply.trim().length < 2} className="rounded-xl bg-[#2E7D32] px-3.5 py-2 text-xs font-semibold text-white disabled:opacity-50">{sending ? 'Sending…' : 'Send reply'}</button></div>
            </form>
          </>}
        </div>
      </div>}
  </section>;
}
