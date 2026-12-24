'use client';


import React, { useState, Suspense } from 'react';
import Link from 'next/link';
import { useAuth } from '../../../lib/authContext';
import { TurnstileWidget } from '../../../components/TurnstileWidget';
import { Breadcrumb } from '../../../components/Breadcrumb';
import { KeyRound, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';

function ForgotPasswordContent() {
  const { sendPasswordReset } = useAuth();

  const [email, setEmail] = useState('');
  const [turnstileToken, setTurnstileToken] = useState<string>('');
  const [turnstileResetKey, setTurnstileResetKey] = useState<number>(0);
  const [loading, setLoading] = useState(false);
  const isSubmittingRef = React.useRef(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmittingRef.current || loading) return;
    setError(null);

    if (!email.trim()) {
      setError('Please provide your registered email address.');
      return;
    }

    if (!turnstileToken) {
      setError('Please complete the security bot check.');
      return;
    }

    isSubmittingRef.current = true;
    setLoading(true);

    try {
      // 1. Verify Turnstile token on server
      const verifyRes = await fetch('/api/auth/verify-turnstile', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token: turnstileToken, action: 'forgot-password' }),
      });
      const verifyData = await verifyRes.json().catch(() => null);
      if (!verifyRes.ok || !verifyData?.success) {
        throw new Error(verifyData?.error || 'Security check failed. Please verify again.');
      }

      // 2. Send real Firebase Password Reset Email
      await sendPasswordReset(email.trim());
      setSubmitted(true);
    } catch (err: unknown) {
      // Turnstile tokens are single-use; reset widget so user gets a fresh token on retry
      setTurnstileToken('');
      setTurnstileResetKey((k) => k + 1);
      console.error('Password reset error:', err);
      const e = err as { code?: string; message?: string };
      if (e.code === 'auth/user-not-found') {
        // Neutral display message to prevent user enumeration
        setSubmitted(true);
      } else if (e.code === 'auth/too-many-requests') {
        setError('Too many requests sent. Please wait several minutes before trying again.');
      } else {
        setError(e.message || 'Could not send password reset email. Please try again.');
      }
    } finally {
      setLoading(false);
      isSubmittingRef.current = false;
    }
  };

  return (
    <div className="student-auth-page min-h-screen bg-white py-12 px-4 sm:px-6 lg:px-8 flex flex-col justify-center">
      <div className="max-w-md w-full mx-auto space-y-6">
        <Breadcrumb items={[{ label: 'Reset Password' }]} />

        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E5E5EA] shadow-apple-sm space-y-6">
          <div className="w-14 h-14 rounded-2xl bg-[#0071E3]/10 text-[#0071E3] flex items-center justify-center mx-auto">
            <KeyRound className="w-7 h-7" />
          </div>

          <div className="text-center space-y-2">
            <h1 className="text-2xl sm:text-3xl font-bold text-[#1D1D1F]">
              Forgot Password?
            </h1>
            <p className="text-xs sm:text-sm text-[#6E6E73] leading-relaxed">
              Enter your student account email address. We will send you an official Firebase password reset link.
            </p>
          </div>

          {error && (
            <div className="p-3.5 rounded-2xl bg-rose-50 border border-rose-200 text-xs text-rose-800 flex items-start space-x-2">
              <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          {submitted ? (
            <div className="p-5 rounded-2xl bg-[#34C759]/10 border border-[#34C759]/20 text-center space-y-3">
              <CheckCircle2 className="w-8 h-8 text-[#34C759] mx-auto" />
              <h2 className="text-sm font-bold text-[#1D1D1F]">
                Password Reset Email Dispatched
              </h2>
              <p className="text-xs text-[#6E6E73] leading-relaxed">
                If an account matches <strong className="text-[#1D1D1F]">{email}</strong>, a reset link has been dispatched. Please open the email and follow the instructions to choose a new password.
              </p>
              <div className="pt-2">
                <Link
                  href="/auth/login"
                  className="inline-block py-2 px-5 rounded-full bg-[#0071E3] text-white text-xs font-semibold hover:bg-[#0077ED] transition-colors"
                >
                  Return to Sign In
                </Link>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="reset-email" className="block text-xs font-semibold text-[#1D1D1F] mb-1.5">
                  Email Address
                </label>
                <input
                  id="reset-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="student@example.com"
                  className="w-full bg-[#F5F5F7] border border-[#D2D2D7] rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-[#1D1D1F] placeholder:text-[#86868B] focus:outline-none focus:border-[#0071E3] transition-colors"
                />
              </div>

              {/* Bot Check */}
              <TurnstileWidget
                action="forgot-password"
                resetKey={turnstileResetKey}
                onVerify={(token) => setTurnstileToken(token)}
                onError={(err) => setError(`Bot check error: ${err}`)}
              />

              <button
                type="submit"
                disabled={loading || !turnstileToken}
                aria-busy={loading}
                className="w-full py-3 px-4 rounded-full bg-[#0071E3] hover:bg-[#0077ED] text-white text-sm font-semibold transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2 shadow-apple-sm"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Sending Reset Link...</span>
                  </>
                ) : (
                  <span>Send Password Reset Email</span>
                )}
              </button>

              {!turnstileToken && !loading && (
                <p className="text-center text-[11px] text-[#86868B]">
                  Complete the security verification above to enable password reset.
                </p>
              )}
            </form>
          )}

          <div className="pt-2 border-t border-[#E5E5EA] text-center text-xs text-[#6E6E73]">
            <span>Remembered your password? </span>
            <Link href="/auth/login" className="text-[#0071E3] font-semibold hover:underline">
              Sign In Instead
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ForgotPasswordPage() {
  return (
    <Suspense fallback={<div className="max-w-md mx-auto py-24 text-center text-xs text-gray-400">Loading password reset...</div>}>
      <ForgotPasswordContent />
    </Suspense>
  );
}
