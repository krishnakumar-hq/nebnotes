'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '../../../lib/authContext';
import { auth } from '../../../lib/firebase';
import { sanitizeReturnUrl } from '../../../lib/securityUtils';
import { TurnstileWidget } from '../../../components/TurnstileWidget';
import { PostLoginWelcomeOverlay } from '../../../components/auth/PostLoginWelcomeOverlay';
import { SignInCard } from '../../../components/ui/sign-in-card-2';
import {
  ShieldCheck,
  Loader2,
  ArrowLeft,
  Lock,
} from 'lucide-react';

function AdminLoginContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const rawReturnUrl = searchParams.get('returnUrl');
  const returnUrl = sanitizeReturnUrl(rawReturnUrl, '/admin');
  const safeReturn = returnUrl.startsWith('/admin') ? returnUrl : '/admin';

  const { user, signInWithEmail, signInWithGoogle, signOutUser } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [checkingSession, setCheckingSession] = useState(false);
  const [turnstileToken, setTurnstileToken] = useState('');
  const [turnstileResetKey, setTurnstileResetKey] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [statusNote, setStatusNote] = useState<string | null>(null);
  const [welcomeVisible, setWelcomeVisible] = useState(false);

  const verifyServerAdminSession = async () => {
    const currentUser = auth.currentUser;
    if (!currentUser) return false;

    if (!currentUser.emailVerified) {
      router.push(`/auth/verify-email?returnUrl=${encodeURIComponent(safeReturn)}`);
      return false;
    }

    const token = await currentUser.getIdToken(true);
    const res = await fetch('/api/admin/verify', {
      method: 'GET',
      headers: { Authorization: `Bearer ${token}` },
      cache: 'no-store',
    });
    const data = (await res.json().catch(() => null)) as {
      authorized?: boolean;
      role?: string;
      error?: string;
    } | null;

    if (res.ok && data?.authorized) {
      const sessionRes = await fetch('/api/admin/session', {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
        cache: 'no-store',
      });
      if (!sessionRes.ok) {
        setError('The owner-only server session could not be established. Please sign in again.');
        return false;
      }
      await fetch('/api/admin/auth-events', { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` }, body: JSON.stringify({ event: 'authenticated', email: currentUser.email || '' }), keepalive: true });
      setStatusNote('Server authorization confirmed. Redirecting to administration portal...');
      const prefersReduced =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      setWelcomeVisible(true);
      await new Promise((resolve) => setTimeout(resolve, prefersReduced ? 120 : 750));
      router.push(safeReturn);
      return true;
    }

    if (currentUser.email) await fetch('/api/admin/auth-events', { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${await currentUser.getIdToken()}` }, body: JSON.stringify({ event: 'owner_denied', email: currentUser.email }), keepalive: true });
    await signOutUser();
    setError(
      'Access denied. This account is not authorized for staff administration.'
    );
    return false;
  };

  useEffect(() => {
    let active = true;
    if (!user) return;
    setCheckingSession(true);
    (async () => {
      try {
        const token = await user.getIdToken();
        const res = await fetch('/api/admin/verify', {
          method: 'GET',
          headers: { Authorization: `Bearer ${token}` },
          cache: 'no-store',
        });
        const data = (await res.json().catch(() => null)) as { authorized?: boolean } | null;
        if (active && res.ok && data?.authorized && user.emailVerified) {
          const sessionRes = await fetch('/api/admin/session', {
            method: 'POST',
            headers: { Authorization: `Bearer ${await user.getIdToken()}` },
            cache: 'no-store',
          });
          if (active && sessionRes.ok) router.push(safeReturn);
        } else if (active && user.email && (res.status === 401 || res.status === 403)) {
          await fetch('/api/admin/auth-events', { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${await user.getIdToken()}` }, body: JSON.stringify({ event: 'owner_denied', email: user.email }), keepalive: true });
        }
      } catch {
        // Stay on login page
      } finally {
        if (active) setCheckingSession(false);
      }
    })();
    return () => {
      active = false;
    };
  }, [user, router, safeReturn]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (loading) return;
    setError(null);
    setStatusNote(null);

    if (!turnstileToken) {
      setError('Please complete the security verification check.');
      return;
    }

    setLoading(true);
    try {
      const verifyRes = await fetch('/api/auth/verify-turnstile', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token: turnstileToken, action: 'login' }),
      });
      const verifyData = await verifyRes.json().catch(() => null);
      if (!verifyRes.ok || !verifyData?.success) {
        throw new Error(verifyData?.error || 'Security verification failed. Please retry.');
      }

      const auditRes = await fetch('/api/admin/auth-events', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ event: 'submission', email: email.trim() }) });
      if (!auditRes.ok) throw new Error('Authentication audit storage is unavailable. Please retry later.');

      await signInWithEmail(email.trim(), password);
      await verifyServerAdminSession();
    } catch (err: unknown) {
      setTurnstileToken('');
      setTurnstileResetKey((k) => k + 1);
      const eObj = err as { code?: string; message?: string };
      if (email.trim() && eObj.code?.startsWith('auth/')) void fetch('/api/admin/auth-events', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ event: 'reported_failure', email: email.trim() }), keepalive: true });
      if (
        eObj.code === 'auth/invalid-credential' ||
        eObj.code === 'auth/wrong-password' ||
        eObj.code === 'auth/user-not-found'
      ) {
        setError('Invalid credentials or unauthorized account.');
      } else if (eObj.code === 'auth/too-many-requests') {
        setError('Too many failed attempts. Please wait before trying again.');
      } else {
        setError(eObj.message || 'Unable to complete administrator sign-in.');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleStaffLogin = async () => {
    if (googleLoading) return;
    setError(null);
    setStatusNote(null);
    setGoogleLoading(true);
    try {
      if (!turnstileToken) throw new Error('Please complete the security verification check.');
      const challenge = await fetch('/api/auth/verify-turnstile', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ token: turnstileToken, action: 'login' }) });
      const challengeData = await challenge.json().catch(() => null);
      if (!challenge.ok || !challengeData?.success) throw new Error(challengeData?.error || 'Security verification failed.');
      const auditRes = await fetch('/api/admin/auth-events', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ event: 'submission', email: email.trim() }) });
      if (!auditRes.ok) throw new Error('Authentication audit storage is unavailable. Please retry later.');
      await signInWithGoogle();
      await verifyServerAdminSession();
    } catch (err: unknown) {
      const eObj = err as { code?: string; message?: string };
      if (eObj.code === 'auth/popup-closed-by-user') {
        setError('Google sign-in was cancelled before completion.');
      } else {
        setError(eObj.message || 'Google sign-in could not be completed.');
      }
    } finally {
      setGoogleLoading(false);
    }
  };

  return (
    <div className="admin-auth-page min-h-screen bg-[#F5F5F7]/60 py-10 px-4 sm:px-6 lg:px-8 flex flex-col justify-center">
      <PostLoginWelcomeOverlay visible={welcomeVisible} variant="admin" />
      <div className="max-w-md w-full mx-auto space-y-5">
        <div className="flex items-center justify-between">
          <Link
            href="/auth/login"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#6E6E73] hover:text-[#1D1D1F] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Student Sign In</span>
          </Link>
          <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#2E7D32] bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full">
            <Lock className="w-3 h-3" aria-hidden="true" />
            <span>Server-Verified RBAC</span>
          </span>
        </div>

        <SignInCard
          accentTone="slate"
          badge={
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#1D1D1F] text-white text-xs font-semibold">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
              <span>Staff Administration</span>
            </span>
          }
          title="Administrator Portal"
          subtitle="Sign in with the primary administrator account. The server verifies the immutable owner identity and verified email."
          email={email}
          onEmailChange={setEmail}
          emailId="admin-email"
          emailPlaceholder="staff@nebnotes.org"
          password={password}
          onPasswordChange={setPassword}
          passwordId="admin-password"
          showRememberMe={false}
          forgotPasswordHref="/auth/forgot-password"
          onSubmit={handleSubmit}
          submitLabel="Sign In to Admin Portal"
          loadingLabel="Verifying Staff Access..."
          loading={loading}
          submitDisabled={!turnstileToken}
          onGoogleSignIn={handleGoogleStaffLogin}
          googleLoading={googleLoading}
          googleLabel="Continue with Authorized Google Account"
          error={error}
          statusNote={statusNote}
          topNoticeSlot={
            checkingSession ? (
              <div className="flex items-center gap-2 p-3 rounded-2xl bg-[#F5F5F7] border border-[#E5E5EA] text-xs text-[#6E6E73]">
                <Loader2 className="w-4 h-4 animate-spin text-[#1D1D1F]" aria-hidden="true" />
                <span>Checking active staff authorization...</span>
              </div>
            ) : undefined
          }
          turnstileSlot={
            <TurnstileWidget
              action="login"
              resetKey={turnstileResetKey}
              onVerify={(token) => setTurnstileToken(token)}
              onError={(err) => setError(`Security check error: ${err}`)}
            />
          }
        />

        <p className="text-center text-[11px] text-[#6E6E73] leading-relaxed">
          Privileged administration actions are recorded after server authorization. Sign-in attempt history is shown only when its audit service is available.
        </p>
      </div>
    </div>
  );
}

export default function AdminLoginPage() {
  return (
    <Suspense fallback={<div className="max-w-md mx-auto py-24 text-center text-xs text-slate-400">Loading administrator portal...</div>}>
      <AdminLoginContent />
    </Suspense>
  );
}
