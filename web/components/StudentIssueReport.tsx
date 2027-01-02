'use client';

import { type FormEvent, useEffect, useState } from 'react';
import type { User } from 'firebase/auth';
import { TurnstileWidget } from './TurnstileWidget';
import { StudentSupportTickets } from './StudentSupportTickets';

const FEEDBACK_TYPES = [
  'Incorrect answer or study material',
  'Missing notes or content',
  'Technical issue',
  'Website suggestion',
  'General question',
  'Other',
] as const;

type FeedbackType = (typeof FEEDBACK_TYPES)[number];

export function StudentIssueReport({
  user,
  displayName,
}: {
  user: User;
  displayName?: string;
}) {
  const [open, setOpen] = useState(false);
  const [feedbackType, setFeedbackType] = useState<FeedbackType>('Technical issue');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [wantsResponse, setWantsResponse] = useState(false);
  const [turnstileToken, setTurnstileToken] = useState('');
  const [turnstileResetKey, setTurnstileResetKey] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [ticketId, setTicketId] = useState<string | null>(null);
  const [idempotencyKey, setIdempotencyKey] = useState('');
  const [ticketRefreshVersion, setTicketRefreshVersion] = useState(0);

  useEffect(() => {
    const storageKey = `nebnotes:support:create:${user.uid}`;
    const existing = sessionStorage.getItem(storageKey);
    const key = existing || crypto.randomUUID();
    if (!existing) sessionStorage.setItem(storageKey, key);
    setIdempotencyKey(key);
  }, [user.uid]);

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitting) return;
    if (!turnstileToken) {
      setError('Complete the security check before sending your report.');
      return;
    }
    if (subject.trim().length < 3 || subject.trim().length > 150) {
      setError('Subject must be between 3 and 150 characters.');
      return;
    }
    if (message.trim().length < 10 || message.trim().length > 3000) {
      setError('Describe the issue in 10 to 3,000 characters.');
      return;
    }
    if (wantsResponse && !user.email) {
      setError('Your account does not have an email address available for a reply.');
      return;
    }

    setSubmitting(true);
    setError(null);
    try {
      const requestBody = JSON.stringify({
        name: (displayName || user.displayName || 'Signed-in student').slice(0, 100),
        ...(wantsResponse && user.email ? { email: user.email } : {}),
        feedbackType,
        subject: subject.trim(),
        message: message.trim(),
        wantsResponse,
        idempotencyKey,
        turnstileToken,
        honeypot: '',
      });
      const submitWithToken = async (forceRefresh: boolean) => {
        const idToken = await user.getIdToken(forceRefresh);
        const response = await fetch('/api/contact', {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${idToken}`,
            'Content-Type': 'application/json',
          },
          cache: 'no-store',
          body: requestBody,
        });
        const result = await response.json().catch(() => null) as {
          success?: boolean;
          ticketId?: string;
          message?: string;
          error?: string;
        } | null;
        return { response, result };
      };
      let submission = await submitWithToken(false);
      if (submission.response.status === 401 && submission.result?.error === 'invalid_token') {
        submission = await submitWithToken(true);
      }
      const { response, result } = submission;
      if (!response.ok || !result?.success || typeof result.ticketId !== 'string') {
        throw new Error(result?.message || 'Your report could not be saved. Please retry.');
      }
      setTicketId(result.ticketId);
      setTicketRefreshVersion((version) => version + 1);
      sessionStorage.removeItem(`nebnotes:support:create:${user.uid}`);
      const nextKey = crypto.randomUUID();
      sessionStorage.setItem(`nebnotes:support:create:${user.uid}`, nextKey);
      setIdempotencyKey(nextKey);
      setSubject('');
      setMessage('');
      setTurnstileToken('');
      setTurnstileResetKey((value) => value + 1);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Your report could not be saved. Please retry.');
      setTurnstileToken('');
      setTurnstileResetKey((value) => value + 1);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-4">
    <div><h2 className="text-base font-bold text-nepal-navy">Student Support Centre</h2><p className="mt-1 text-xs text-nepal-slate">Contact the team, follow ticket updates, and continue your support conversations.</p></div>
    <section className="rounded-2xl border border-[#DCE8DE] bg-white p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="min-w-0">
          <h2 className="text-sm font-bold text-[#1D1D1F]">Need help with a lesson or your account?</h2>
          <p className="mt-1 text-xs leading-5 text-[#6E6E73]">
            Send a private report to the NEB Notes Nepal team. It will appear in the Student Support Centre.
          </p>
        </div>
        <button
          type="button"
          onClick={() => { setOpen((value) => !value); setError(null); }}
          aria-expanded={open}
          className="shrink-0 rounded-xl bg-[#2E7D32] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#1B5E20]"
        >
          {open ? 'Close contact form' : 'Contact Support'}
        </button>
      </div>

      {ticketId && (
        <div className="mt-3 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-3 text-xs text-emerald-900" role="status" aria-live="polite">
          <p className="font-semibold">Your report has been saved.</p>
          <p className="mt-1">Staff can review it in the Admin Student Support Centre. Reference: <span className="font-mono font-bold">{ticketId}</span></p>
        </div>
      )}

      {open && (
        <form onSubmit={submit} className="mt-4 space-y-3 border-t border-slate-100 pt-4">
          <div className="grid gap-3 sm:grid-cols-2">
            <label className="block text-xs font-semibold text-[#424245]">
              Report category
              <select
                value={feedbackType}
                onChange={(event) => setFeedbackType(event.target.value as FeedbackType)}
                className="mt-1.5 w-full rounded-xl border border-[#D2D2D7] bg-white px-3 py-2.5 text-sm font-normal text-[#1D1D1F]"
              >
                {FEEDBACK_TYPES.map((type) => <option key={type} value={type}>{type}</option>)}
              </select>
            </label>
            <label className="block text-xs font-semibold text-[#424245]">
              Subject
              <input
                value={subject}
                onChange={(event) => setSubject(event.target.value)}
                maxLength={150}
                minLength={3}
                required
                placeholder="For example: Physics Unit 2 PDF will not open"
                className="mt-1.5 w-full rounded-xl border border-[#D2D2D7] px-3 py-2.5 text-sm font-normal text-[#1D1D1F]"
              />
            </label>
          </div>
          <label className="block text-xs font-semibold text-[#424245]">
            Describe the problem
            <textarea
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              maxLength={3000}
              minLength={10}
              required
              rows={4}
              placeholder="Tell us which grade, subject, unit or page is affected and what happened."
              className="mt-1.5 w-full resize-y rounded-xl border border-[#D2D2D7] px-3 py-2.5 text-sm font-normal leading-6 text-[#1D1D1F]"
            />
            <span className="mt-1 block text-right text-[10px] font-normal text-[#86868B]">{message.length}/3000</span>
          </label>
          <label className="flex items-start gap-2 text-xs leading-5 text-[#424245]">
            <input
              type="checkbox"
              checked={wantsResponse}
              onChange={(event) => setWantsResponse(event.target.checked)}
              className="mt-0.5 rounded border-[#D2D2D7]"
            />
            <span>Send a reply to my account email ({user.email || 'no email available'}).</span>
          </label>
          <TurnstileWidget action="contact" resetKey={turnstileResetKey} onVerify={setTurnstileToken} onError={() => setTurnstileToken('')} />
          {error && <p role="alert" className="rounded-xl border border-rose-200 bg-rose-50 px-3 py-2.5 text-xs text-rose-800">{error}</p>}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-[10px] leading-4 text-[#86868B]">Your report is stored for staff review. Email is only used if you request a reply.</p>
            <button
              type="submit"
              disabled={submitting || !idempotencyKey || !turnstileToken || subject.trim().length < 3 || message.trim().length < 10}
              className="rounded-xl bg-[#2E7D32] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#1B5E20] disabled:cursor-not-allowed disabled:opacity-50"
            >
              {submitting ? 'Sending…' : 'Send private report'}
            </button>
          </div>
        </form>
      )}
    </section>
    <StudentSupportTickets user={user} refreshNonce={ticketRefreshVersion} />
    </div>
  );
}
