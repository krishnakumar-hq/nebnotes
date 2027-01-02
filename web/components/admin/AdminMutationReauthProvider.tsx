'use client';

import { useCallback, useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react';
import Link from 'next/link';
import { ShieldCheck, Chrome } from 'lucide-react';
import { useAuth } from '../../lib/authContext';
import { createAdminMutationBinding, type AdminMutationBinding } from '../../lib/adminMutationBinding';
import { obtainOperationReauthProof, userHasGoogleCredential, userHasPasswordCredential } from '../../lib/adminReauthClient';

interface PendingPrompt {
  binding: AdminMutationBinding;
}

const EXCLUDED_PATHS = [
  '/api/admin/reauth/',
  '/api/admin/session',
  '/api/admin/auth-events',
  '/api/admin/verify',
  '/api/admin/verify-turnstile',
  '/api/admin/python-studio/api/session',
  // These endpoints already have operation-specific, server-verified proof
  // flows. Their existing editor dialogs must supply the matching action,
  // resource and payload intent rather than the generic route hash.
  '/api/admin/academic-packages',
  '/api/admin/content-visibility',
  '/api/admin/permission-profiles',
  '/api/admin/settings',
  '/api/admin/students',
  '/api/admin/support-tickets',
  '/api/admin/calendar-events',
  // Media deletion uses the media manager's resource-bound confirmation modal.
  // Upload session initialization still uses the central prompt.

];

function isManagedAdminMutation(request: Request): boolean {
  const url = new URL(request.url);
  const isAdminApi = url.pathname.startsWith('/api/admin/');
  const isAdminAnalyticsApi = url.pathname === '/api/analytics/admin';
  if (url.origin !== window.location.origin || (!isAdminApi && !isAdminAnalyticsApi)) return false;
  if (['GET', 'HEAD', 'OPTIONS'].includes(request.method.toUpperCase())) return false;
  if (url.pathname === '/api/admin/media' && request.method.toUpperCase() === 'DELETE') return false;
  return !EXCLUDED_PATHS.some((path) => url.pathname === path || url.pathname.startsWith(path));
}

/**
 * Central Admin Portal UX: every mutation route protected by
 * requireAdminMutation returns REAUTH_REQUIRED before writing. This wrapper
 * asks for the password, obtains the server-verifiable one-use proof, and
 * retries the exact same request once. It is convenience UX only; the server
 * route remains authoritative and rejects direct calls without the proof.
 */
export function AdminMutationReauthProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const [pending, setPending] = useState<PendingPrompt | null>(null);
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const resolverRef = useRef<((proof: string | null) => void) | null>(null);
  const installedRef = useRef(false);
  const userRef = useRef(user);
  userRef.current = user;

  const requestProof = useCallback((binding: AdminMutationBinding) => new Promise<string | null>((resolve) => {
    if (resolverRef.current) {
      resolve(null);
      return;
    }
    resolverRef.current = resolve;
    setPassword('');
    setError(null);
    setPending({ binding });
  }), []);

  const settlePrompt = useCallback((proof: string | null) => {
    const resolve = resolverRef.current;
    resolverRef.current = null;
    setPending(null);
    setPassword('');
    setError(null);
    resolve?.(proof);
  }, []);

  const submitPassword = useCallback(async (event: FormEvent) => {
    event.preventDefault();
    const currentUser = userRef.current;
    const binding = pending?.binding;
    if (!currentUser || !binding || !password || busy || !userHasPasswordCredential(currentUser)) return;
    setBusy(true);
    setError(null);
    try {
      const proof = await obtainOperationReauthProof(currentUser, password, binding);
      settlePrompt(proof);
    } catch (cause) {
      const message = cause instanceof Error ? cause.message : '';
      setError(/password credential/i.test(message)
        ? message
        : 'Current-password verification failed. The change was cancelled.');
      // A password is never retained after a verification attempt, successful
      // or failed. The administrator must re-enter it for another attempt.
    } finally {
      setPassword('');
      setBusy(false);
    }
  }, [busy, password, pending, settlePrompt]);

  const submitGoogle = useCallback(async () => {
    const currentUser = userRef.current;
    const binding = pending?.binding;
    if (!currentUser || !binding || busy || !userHasGoogleCredential(currentUser)) return;
    setBusy(true);
    setError(null);
    try {
      const proof = await obtainOperationReauthProof(currentUser, '', binding);
      settlePrompt(proof);
    } catch (cause) {
      const message = cause instanceof Error ? cause.message : '';
      setError(message || 'Google reauthentication failed. The change was cancelled.');
    } finally {
      setPassword('');
      setBusy(false);
    }
  }, [busy, pending, settlePrompt]);

  useEffect(() => {
    if (installedRef.current) return;
    installedRef.current = true;
    const nativeFetch = window.fetch.bind(window);

    window.fetch = async (input: RequestInfo | URL, init?: RequestInit): Promise<Response> => {
      let request: Request;
      try {
        request = input instanceof Request ? new Request(input, init) : new Request(input, init);
      } catch {
        return nativeFetch(input, init);
      }

      if (!isManagedAdminMutation(request)) return nativeFetch(input, init);

      const firstResponse = await nativeFetch(request.clone());
      if (firstResponse.status !== 403) return firstResponse;
      const failure = await firstResponse.clone().json().catch(() => null) as { code?: string } | null;
      if (failure?.code !== 'REAUTH_REQUIRED') return firstResponse;

      const currentUser = userRef.current;
      if (!currentUser) return firstResponse;

      try {
        const binding = await createAdminMutationBinding(request);
        const proof = await requestProof(binding);
        if (!proof) {
          return new Response(JSON.stringify({
            error: 'The administrator cancelled password confirmation. No change was made.',
            code: 'REAUTH_CANCELLED',
          }), {
            status: 403,
            headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
          });
        }

        const headers = new Headers(request.headers);
        headers.set('X-Admin-Reauth-Proof', proof);
        headers.set('Authorization', 'Bearer ' + await currentUser.getIdToken(true));
        return nativeFetch(new Request(request, { headers }));
      } catch {
        return new Response(JSON.stringify({
          error: 'Password reauthentication could not be completed. No change was made.',
          code: 'REAUTH_FAILED',
        }), {
          status: 403,
          headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
        });
      }
    };

    return () => {
      window.fetch = nativeFetch;
      installedRef.current = false;
      const resolve = resolverRef.current;
      resolverRef.current = null;
      resolve?.(null);
    };
  }, [requestProof]);

  return (
    <>
      {children}
      {pending && (
        <div className="fixed inset-0 z-[11000] flex items-center justify-center bg-slate-950/60 px-4 py-6 backdrop-blur-sm">
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="admin-mutation-reauth-title"
            className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl"
          >
            <div className="mb-4 flex items-start gap-3">
              <span className="rounded-xl bg-amber-50 p-2 text-amber-800" aria-hidden="true"><ShieldCheck className="h-5 w-5" /></span>
              <div>
                <h2 id="admin-mutation-reauth-title" className="text-lg font-bold text-slate-900">Confirm it’s you</h2>
                <p className="mt-1 text-sm leading-6 text-slate-600">
                  Reauthenticate with your linked password or Google account to continue. The confirmation applies only to this request.
                </p>
                <p className="mt-2 break-all text-xs text-slate-500">{pending.binding.action}</p>
              </div>
            </div>
            {error && <p role="alert" className="mb-3 rounded-xl border border-rose-200 bg-rose-50 p-3 text-sm text-rose-800">{error}</p>}
            {userHasPasswordCredential(userRef.current) ? (
              <form onSubmit={(event) => { void submitPassword(event); }} className="space-y-3">
                <label htmlFor="admin-mutation-password" className="block text-sm font-semibold text-slate-800">Current password</label>
                <input
                  id="admin-mutation-password"
                  type="password"
                  autoComplete="current-password"
                  autoFocus
                  required
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  className="min-h-11 w-full rounded-xl border border-slate-300 px-3 text-sm text-slate-900 outline-none focus:border-emerald-700"
                />
                <button
                  type="submit"
                  disabled={busy || !password}
                  className="min-h-10 w-full rounded-xl bg-emerald-800 px-4 text-sm font-semibold text-white hover:bg-emerald-900 disabled:opacity-50"
                >{busy ? 'Verifying…' : 'Confirm password and continue'}</button>
              </form>
            ) : userHasGoogleCredential(userRef.current) ? (
              <button
                type="button"
                onClick={() => { void submitGoogle(); }}
                disabled={busy}
                className="flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 text-sm font-semibold text-slate-800 hover:bg-slate-50 disabled:opacity-50"
              ><Chrome className="h-4 w-4" />{busy ? 'Verifying…' : 'Continue with Google'}</button>
            ) : (
              <p className="text-sm text-amber-800">This account has no supported reauthentication provider. Link an Email/Password or Google sign-in method in Admin Profile.</p>
            )}
            <p className="text-xs text-slate-500">
              Each save, publish, delete, account change, or other write requires its own confirmation.
            </p>
            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                disabled={busy}
                onClick={() => settlePrompt(null)}
                className="min-h-10 rounded-xl px-4 text-sm font-semibold text-slate-600 hover:bg-slate-100 disabled:opacity-50"
              >Cancel</button>
            </div>
          </section>
        </div>
      )}
    </>
  );
}
