'use client';

export const runtime = 'edge';

import React, { useState, useEffect, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '../../../lib/authContext';
import { Breadcrumb } from '../../../components/Breadcrumb';
import { Mail, CheckCircle2, AlertCircle, Loader2, RefreshCw, ArrowRight } from 'lucide-react';

function VerifyEmailContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const emailParam = searchParams.get('email');

  const { user, resendVerificationEmail, reloadUser } = useAuth();

  const [resendCooldown, setResendCooldown] = useState(0);
  const [resendSuccess, setResendSuccess] = useState(false);
  const [checkingStatus, setCheckingStatus] = useState(false);
  const [isVerified, setIsVerified] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const displayEmail = user?.email || emailParam || 'your registered email';

  // Check initial verification state
  useEffect(() => {
    if (user?.emailVerified) {
      setIsVerified(true);
    }
  }, [user]);

  // Resend cooldown timer
  useEffect(() => {
    if (resendCooldown <= 0) return;
    const timer = setInterval(() => {
      setResendCooldown((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [resendCooldown]);

  const handleResend = async () => {
    setError(null);
    setResendSuccess(false);

    try {
      await resendVerificationEmail();
      setResendSuccess(true);
      setResendCooldown(60); // 60s cooldown to stay safely within Firebase Spark limits
    } catch (err: unknown) {
      console.error('Resend error:', err);
      const e = err as { code?: string; message?: string };
      if (e.code === 'auth/too-many-requests') {
        setError('Too many email requests sent recently. Please wait a few minutes before trying again.');
      } else {
        setError(e.message || 'Could not send verification email. Please try again.');
      }
    }
  };

  const handleCheckStatus = async () => {
    setError(null);
    setCheckingStatus(true);

    try {
      await reloadUser();
      if (user?.emailVerified) {
        setIsVerified(true);
      } else {
        setError('Your email has not been verified yet. Please check your inbox and click the verification link.');
      }
    } catch (err: unknown) {
      const e = err as { message?: string };
      setError(e.message || 'Could not verify status. Please refresh.');
    } finally {
      setCheckingStatus(false);
    }
  };

  return (
    <div className="min-h-screen bg-white py-12 px-4 sm:px-6 lg:px-8 flex flex-col justify-center">
      <div className="max-w-md w-full mx-auto space-y-6">
        <Breadcrumb items={[{ label: 'Verify Email' }]} />

        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E5E5EA] shadow-apple-sm text-center space-y-6">
          {/* Top Icon */}
          <div className="w-16 h-16 rounded-3xl bg-[#0071E3]/10 text-[#0071E3] flex items-center justify-center mx-auto">
            {isVerified ? (
              <CheckCircle2 className="w-8 h-8 text-[#34C759]" />
            ) : (
              <Mail className="w-8 h-8 animate-pulse" />
            )}
          </div>

          {/* Heading */}
          <div className="space-y-2">
            <h1 className="text-2xl sm:text-3xl font-bold text-[#1D1D1F]">
              {isVerified ? 'Email Verified Successfully!' : 'Check Your Email'}
            </h1>
            <p className="text-xs sm:text-sm text-[#6E6E73] leading-relaxed">
              {isVerified
                ? 'Your student account is now fully active. You can now use all profile features.'
                : 'We have dispatched a verification link to your email address:'}
            </p>
            <div className="p-2.5 rounded-xl bg-[#F5F5F7] text-xs font-semibold text-[#1D1D1F] border border-[#E5E5EA] break-all">
              {displayEmail}
            </div>
          </div>

          {/* Alert Messages */}
          {error && (
            <div className="p-3.5 rounded-2xl bg-rose-50 border border-rose-200 text-xs text-rose-800 text-left flex items-start space-x-2">
              <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          {resendSuccess && (
            <div className="p-3.5 rounded-2xl bg-[#34C759]/10 border border-[#34C759]/20 text-xs text-[#248A3D] text-left flex items-start space-x-2">
              <CheckCircle2 className="w-4 h-4 text-[#34C759] shrink-0 mt-0.5" />
              <span>A fresh verification link has been sent to your email. Please check your inbox and spam folder.</span>
            </div>
          )}

          {/* Actions */}
          {isVerified ? (
            <button
              onClick={() => router.push('/profile')}
              className="w-full py-3 px-4 rounded-full bg-[#0071E3] hover:bg-[#0077ED] text-white text-sm font-semibold transition-all flex items-center justify-center space-x-2 shadow-apple-sm"
            >
              <span>Continue to Student Profile</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <div className="space-y-3">
              <button
                type="button"
                onClick={handleCheckStatus}
                disabled={checkingStatus}
                className="w-full py-3 px-4 rounded-full bg-[#0071E3] hover:bg-[#0077ED] text-white text-sm font-semibold transition-all disabled:opacity-50 flex items-center justify-center space-x-2 shadow-apple-sm"
              >
                {checkingStatus ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Checking Status...</span>
                  </>
                ) : (
                  <>
                    <RefreshCw className="w-4 h-4" />
                    <span>I&apos;ve Verified My Email</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleResend}
                disabled={resendCooldown > 0}
                className="w-full py-2.5 px-4 rounded-full border border-[#D2D2D7] bg-[#F5F5F7] hover:bg-[#E5E5EA] text-xs font-semibold text-[#1D1D1F] transition-all disabled:opacity-50"
              >
                {resendCooldown > 0
                  ? `Resend available in ${resendCooldown}s`
                  : 'Resend Verification Email'}
              </button>
            </div>
          )}

          {/* Return Links */}
          <div className="pt-2 border-t border-[#E5E5EA] flex justify-between text-xs text-[#6E6E73]">
            <Link href="/auth/login" className="hover:text-[#1D1D1F] transition-colors">
              ← Return to Sign In
            </Link>
            <Link href="/" className="hover:text-[#1D1D1F] transition-colors">
              Browse Notes as Guest →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function VerifyEmailPage() {
  return (
    <Suspense fallback={<div className="max-w-md mx-auto py-24 text-center text-xs text-gray-400">Loading email verification...</div>}>
      <VerifyEmailContent />
    </Suspense>
  );
}
