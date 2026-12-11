'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '../../../lib/authContext';
import { auth } from '../../../lib/firebase';
import { TurnstileWidget } from '../../../components/TurnstileWidget';
import {
  Terminal,
  Eye,
  EyeOff,
  Loader2,
  AlertCircle,
  ArrowLeft,
  Lock,
  CheckCircle2,
} from 'lucide-react';

function DeveloperLoginContent() {
  const router = useRouter();
  const { user, signInWithEmail, signOutUser } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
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
    <div className="min-h-screen bg-[#F8FAFC] py-12 px-4 sm:px-6 lg:px-8 flex flex-col justify-center">
      <div className="max-w-md w-full mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <Link
            href="/auth/login"
            className="inline-flex items-center space-x-1.5 text-xs font-medium text-slate-600 hover:text-slate-900 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Student Sign In</span>
          </Link>
          <span className="inline-flex items-center space-x-1 text-[11px] font-medium text-slate-700 bg-slate-100 border border-slate-200 px-2.5 py-0.5 rounded-full">
            <Lock className="w-3 h-3" />
            <span>Isolated Dev Console</span>
          </span>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-7 sm:p-8 space-y-6">
          <div className="space-y-2">
            <div className="w-10 h-10 rounded-xl bg-slate-900 text-white flex items-center justify-center">
              <Terminal className="w-5 h-5 text-sky-400" />
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900">
              Developer Console
            </h1>
            <p className="text-xs text-slate-600 leading-relaxed">
              Technical diagnostics and infrastructure health portal. Separate from student records and content administration.
            </p>
          </div>

          {checkingSession && (
            <div className="flex items-center space-x-2 p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-600">
              <Loader2 className="w-4 h-4 animate-spin text-slate-700" />
              <span>Checking developer authorization...</span>
            </div>
          )}

          {error && (
            <div
              role="alert"
              className="flex items-start space-x-2.5 p-3.5 rounded-xl bg-red-50 border border-red-200 text-xs text-red-800"
            >
              <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          {statusNote && (
            <div className="flex items-start space-x-2.5 p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-800">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <span>{statusNote}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <label htmlFor="dev-email" className="block text-xs font-semibold text-slate-700">
                Developer Email Address
              </label>
              <input
                id="dev-email"
                type="email"
                required
                autoComplete="username"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="developer@nebnotes.org"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-900/20 focus:border-slate-900"
              />
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label htmlFor="dev-password" className="block text-xs font-semibold text-slate-700">
                  Password
                </label>
                <Link
                  href="/auth/forgot-password"
                  className="text-[11px] font-medium text-slate-600 hover:text-slate-900 underline"
                >
                  Reset password
                </Link>
              </div>
              <div className="relative">
                <input
                  id="dev-password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full px-3.5 py-2.5 pr-10 rounded-xl border border-slate-300 bg-white text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-900/20 focus:border-slate-900"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <TurnstileWidget
              action="login"
              resetKey={turnstileResetKey}
              onVerify={(token) => setTurnstileToken(token)}
              onError={(err) => setError(`Security check error: ${err}`)}
            />

            <button
              type="submit"
              disabled={loading || !turnstileToken}
              className="w-full py-2.5 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Verifying Developer Identity...</span>
                </>
              ) : (
                <span>Sign In to Developer Console</span>
              )}
            </button>
          </form>
        </div>

        <p className="text-center text-[11px] text-slate-500 leading-relaxed">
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
