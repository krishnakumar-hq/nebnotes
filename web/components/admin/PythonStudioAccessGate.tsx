'use client';

import { useState, type FormEvent } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { LockKeyhole, ShieldCheck, AlertCircle, ArrowLeft, Chrome } from 'lucide-react';
import { useAuth } from '../../lib/authContext';
import { obtainOperationReauthProof, userHasPasswordCredential, userHasGoogleCredential } from '../../lib/adminReauthClient';

export function PythonStudioAccessGate() {
  const router = useRouter();
  const { user, loading } = useAuth();
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const unlock = async (event?: FormEvent<HTMLFormElement>) => {
    event?.preventDefault();
    if (!user || busy || (userHasPasswordCredential(user) && !password)) return;
    setBusy(true);
    setError('');
    try {
      const proof = await obtainOperationReauthProof(user, password, {
        action: 'python_studio_unlock',
        resourceType: 'python_studio',
        resourceId: 'workspace',
        payload: { action: 'unlock', resource: 'workspace' },
      });
      const freshToken = await user.getIdToken(true);
      const response = await fetch('/admin/python-studio/api/session', {
        method: 'POST',
        headers: {
          Authorization: 'Bearer ' + freshToken,
          'X-Admin-Reauth-Proof': proof,
        },
        cache: 'no-store',
      });
      const result = await response.json().catch(() => null) as { error?: string } | null;
      if (!response.ok) throw new Error(result?.error || 'The Academic Content Studio could not be unlocked.');
      setPassword('');
      router.replace('/admin?tab=academicStudio');
    } catch (cause) {
      const detail = cause && typeof cause === 'object' ? cause as { code?: unknown; message?: unknown } : null;
      const code = typeof detail?.code === 'string' ? detail.code.toLowerCase() : '';
      const message = typeof detail?.message === 'string' ? detail.message.toLowerCase() : '';
      if (code.includes('too-many-requests') || message.includes('too-many-requests')) {
        setError('Too many password attempts. Wait a moment, then try again.');
      } else if (/wrong-password|invalid-credential|user-mismatch/.test(code + ' ' + message)) {
        setError('The administrator password is incorrect. Check it and try again.');
      } else if (/network-request-failed|failed to fetch|network error/.test(code + ' ' + message)) {
        setError('A connection problem stopped password verification. Check your internet connection and retry.');
      } else if (detail?.message && !/firebase|auth\//i.test(String(detail.message))) {
        setError(String(detail.message));
      } else {
        setError('The administrator password could not be verified. Please try again.');
      }
      setPassword('');
    } finally {
      setBusy(false);
    }
  };

  const hasPassword = userHasPasswordCredential(user);
  const hasGoogle = userHasGoogleCredential(user);

  return (
    <main className="min-h-screen bg-[#F5F7F5] px-4 py-12 flex items-center justify-center">
      <section className="w-full max-w-md rounded-3xl border border-[#DCE5DC] bg-white p-7 sm:p-9 shadow-sm">
        <Link href="/admin" className="inline-flex items-center gap-2 text-xs font-semibold text-[#53645A] hover:text-[#1B5E20]">
          <ArrowLeft className="h-4 w-4" /> Back to Admin Portal
        </Link>
        <div className="mt-7 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EAF4EC] text-[#21652A]">
          <LockKeyhole className="h-6 w-6" />
        </div>
        <div className="mt-5">
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#2E7D32]">Additional security check</p>
          <h1 className="mt-2 text-2xl font-bold tracking-tight text-[#1D1D1F]">Unlock Academic Content Studio</h1>
          <p className="mt-2 text-sm leading-6 text-[#66736A]">
            Your Admin Portal sign-in is not enough by itself. Reauthenticate with your linked password or Google account to unlock this workspace for up to 30 minutes.
          </p>
        </div>

        {loading ? (
          <div role="status" className="mt-7 rounded-xl bg-[#F7F9F7] p-4 text-sm text-[#66736A]">Checking administrator session…</div>
        ) : !user ? (
          <div role="alert" className="mt-7 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
            Your administrator sign-in is no longer available. Return to the Admin Portal and sign in again.
          </div>
        ) : hasPassword ? (
          <form onSubmit={unlock} className="mt-7 space-y-4">
            <label className="block text-xs font-semibold text-[#303B33]" htmlFor="academic-content-studio-password">Current administrator password</label>
            <input
              id="academic-content-studio-password"
              type="password"
              autoComplete="current-password"
              required
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              className="min-h-12 w-full rounded-xl border border-[#C9D5CB] px-4 text-sm outline-none focus:border-[#2E7D32] focus:ring-2 focus:ring-[#2E7D32]/15"
              placeholder="Enter your current password"
            />
            {error && <div role="alert" className="rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-800">{error}</div>}
            <button type="submit" disabled={busy || !password} className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#21652A] px-4 text-sm font-semibold text-white hover:bg-[#1B5E20] disabled:cursor-not-allowed disabled:opacity-60">
              <ShieldCheck className="h-4 w-4" />
              {busy ? 'Verifying password…' : 'Verify and unlock Academic Content Studio'}
            </button>
            <p className="text-[11px] leading-5 text-[#78847B]">Your credential is handled by Firebase reauthentication. The Studio does not store it. The unlock proof is single-use and the session cookie is HttpOnly.</p>
          </form>
        ) : hasGoogle ? (
          <div className="mt-7 space-y-4">
            {error && <div role="alert" className="rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-800">{error}</div>}
            <button type="button" onClick={() => { void unlock(); }} disabled={busy} className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl border border-[#C9D5CB] bg-white px-4 text-sm font-semibold text-[#1D1D1F] disabled:opacity-60">
              <Chrome className="h-4 w-4" />{busy ? 'Verifying…' : 'Continue with Google and unlock'}
            </button>
            <p className="text-[11px] leading-5 text-[#78847B]">Google reauthentication is handled directly by Firebase. The unlock proof is single-use and the session cookie is HttpOnly.</p>
          </div>
        ) : (
          <div className="mt-7 rounded-xl border border-amber-200 bg-amber-50 p-4">
            <div className="flex items-start gap-2 text-sm font-semibold text-amber-950"><AlertCircle className="mt-0.5 h-4 w-4 shrink-0" /> Supported reauthentication required</div>
            <p className="mt-2 text-sm leading-6 text-amber-900">Link an Email/Password or Google sign-in method in Admin Profile, then return here.</p>
            <Link href="/admin/profile" className="mt-4 inline-flex min-h-10 items-center rounded-xl bg-[#2E7D32] px-4 text-sm font-semibold text-white">Open Admin Profile</Link>
          </div>
        )}
      </section>
    </main>
  );
}
