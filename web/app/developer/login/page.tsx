'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '../../../lib/authContext';
import { auth } from '../../../lib/firebase';
import { TurnstileWidget } from '../../../components/TurnstileWidget';
import { SignInCard } from '../../../components/ui/sign-in-card-2';
import {
  Terminal,
  Loader2,
  ArrowLeft,
  Lock,
} from 'lucide-react';

function DeveloperLoginContent() {
  const router = useRouter();
  const { user, signInWithEmail, signOutUser } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [checkingSession, setCheckingSession] = useState(false);
  const [turnstileToken, setTurnstileToken] = useState('');
  const [turnstileResetKey, setTurnstileResetKey] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [statusNote, setStatusNote] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    if (!user) return;
    setCheckingSession(true);
    (async () => {
      try {
        const token = await user.getIdToken();
        const res = await fetch('/api/developer/verify', {
          method: 'GET',
          headers: { Authorization: `Bearer ${token}` },
          cache: 'no-store',
        });
        const data = (await res.json().catch(() => null)) as { authorized?: boolean } | null;
        if (active && res.ok && data?.authorized && user.emailVerified) {
          router.push('/developer');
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
  }, [user, router]);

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

      await signInWithEmail(email.trim(), password);
      const currentUser = auth.currentUser;
      if (!currentUser) {
        throw new Error('Authentication session could not be established.');
      }
      if (!currentUser.emailVerified) {
        router.push('/auth/verify-email?returnUrl=%2Fdeveloper');
        return;
      }

      const token = await currentUser.getIdToken(true);
      const res = await fetch('/api/developer/verify', {
        method: 'GET',
        headers: { Authorization: `Bearer ${token}` },
        cache: 'no-store',
      });
      const data = (await res.json().catch(() => null)) as { authorized?: boolean } | null;
      if (res.ok && data?.authorized) {
        setStatusNote('Developer authorization verified. Opening technical console...');
        router.push('/developer');
      } else {
        await signOutUser();
        setError('Access denied. Explicit developer authorization is required.');
      }
    } catch (err: unknown) {
      setTurnstileToken('');
      setTurnstileResetKey((k) => k + 1);
      const eObj = err as { code?: string; message?: string };
      if (
        eObj.code === 'auth/invalid-credential' ||
        eObj.code === 'auth/wrong-password' ||
        eObj.code === 'auth/user-not-found'
      ) {
        setError('Invalid credentials or unauthorized developer account.');
      } else {
        setError(eObj.message || 'Unable to complete developer sign-in.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F5F7]/60 py-10 px-4 sm:px-6 lg:px-8 flex flex-col justify-center">
      <div className="max-w-md w-full mx-auto space-y-5">
        <div className="flex items-center justify-between">
          <Link
            href="/auth/login"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#6E6E73] hover:text-[#1D1D1F] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Student Sign In</span>
          </Link>
          <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#1D1D1F] bg-white border border-[#E5E5EA] px-2.5 py-0.5 rounded-full">
            <Lock className="w-3 h-3" aria-hidden="true" />
            <span>Isolated Dev Console</span>
          </span>
        </div>

        <SignInCard
          accentTone="slate"
          badge={
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900 text-white text-xs font-semibold">
              <Terminal className="w-3.5 h-3.5 text-sky-400" aria-hidden="true" />
              <span>Developer Console</span>
            </span>
          }
          title="Developer Console"
          subtitle="Technical diagnostics and infrastructure health portal. Separate from student records and content administration."
          email={email}
          onEmailChange={setEmail}
          emailId="dev-email"
          emailPlaceholder="developer@nebnotes.org"
          password={password}
          onPasswordChange={setPassword}
          passwordId="dev-password"
          showRememberMe={false}
          forgotPasswordHref="/auth/forgot-password"
          onSubmit={handleSubmit}
          submitLabel="Sign In to Developer Console"
          loadingLabel="Verifying Developer Identity..."
          loading={loading}
          submitDisabled={!turnstileToken}
          error={error}
          statusNote={statusNote}
          topNoticeSlot={
            checkingSession ? (
              <div className="flex items-center gap-2 p-3 rounded-2xl bg-[#F5F5F7] border border-[#E5E5EA] text-xs text-[#6E6E73]">
                <Loader2 className="w-4 h-4 animate-spin text-[#1D1D1F]" aria-hidden="true" />
                <span>Checking developer authorization...</span>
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
          Developer access does not grant permissions to student records, content publishing, or administrator roles.
        </p>
      </div>
    </div>
  );
}

export default function DeveloperLoginPage() {
  return (
    <Suspense fallback={<div className="max-w-md mx-auto py-24 text-center text-xs text-slate-400">Loading developer console...</div>}>
      <DeveloperLoginContent />
    </Suspense>
  );
}
