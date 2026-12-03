'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  Lock,
  Mail,
  RefreshCw,
  LogIn,
  UserPlus,
  CheckCircle2,
  AlertCircle,
  Loader2,
  ArrowLeft,
} from 'lucide-react';
import { useAuth } from '../../lib/authContext';

interface BachelorUnitAccessGateProps {
  unitNumber: number;
  unitTitle?: string;
  courseCode: string;
  courseTitle: string;
  returnUrl: string;
  unit1Url?: string;
}

export const BachelorUnitAccessGate: React.FC<BachelorUnitAccessGateProps> = ({
  unitNumber,
  unitTitle,
  courseCode,
  courseTitle,
  returnUrl,
  unit1Url,
}) => {
  const { user, reloadUser, resendVerificationEmail } = useAuth();
  const [checking, setChecking] = useState(false);
  const [resending, setResending] = useState(false);
  const [cooldown, setCooldown] = useState(0);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (cooldown <= 0) return;
    const timer = setInterval(() => setCooldown((c) => c - 1), 1000);
    return () => clearInterval(timer);
  }, [cooldown]);

  const handleCheckVerification = async () => {
    if (checking) return;
    setChecking(true);
    setError(null);
    setMessage(null);
    try {
      const fresh = await reloadUser();
      if (fresh?.emailVerified) {
        await fresh.getIdToken(true);
        setMessage('Email verified! Unlocking unit materials...');
      } else {
        setError(
          'Your email is still unverified. Please click the verification link in your inbox, then check again.'
        );
      }
    } catch (err: unknown) {
      const e = err as { message?: string };
      setError(e.message || 'Could not refresh verification status.');
    } finally {
      setChecking(false);
    }
  };

  const handleResend = async () => {
    if (resending || cooldown > 0) return;
    setResending(true);
    setError(null);
    setMessage(null);
    try {
      const res = await resendVerificationEmail();
      if (res.alreadyVerified) {
        await reloadUser();
      } else {
        setMessage('A fresh verification link has been sent to your email.');
        setCooldown(60);
      }
    } catch (err: unknown) {
      const e = err as { message?: string };
      setError(e.message || 'Could not resend verification email.');
    } finally {
      setResending(false);
    }
  };

  const encodedReturn = encodeURIComponent(returnUrl);

  return (
    <div className="bg-white rounded-2xl border border-[#E5E5EA] p-6 sm:p-8 shadow-apple-sm space-y-5">
      <div className="flex items-start gap-4">
        <div className="w-12 h-12 rounded-2xl bg-[#2E7D32]/10 text-[#2E7D32] flex items-center justify-center shrink-0">
          {user ? <Mail className="w-6 h-6" /> : <Lock className="w-6 h-6" />}
        </div>
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#F5F5F7] border border-[#E5E5EA] text-[11px] font-bold text-[#1D1D1F] uppercase tracking-wider">
            <span>{courseCode} • Unit {unitNumber}</span>
          </div>
          <h2 className="text-lg sm:text-xl font-bold text-[#1D1D1F]">
            {user
              ? 'Verify Your Email to Unlock This Unit'
              : `Sign In to Access Unit ${unitNumber}`}
          </h2>
          <p className="text-xs sm:text-sm text-[#6E6E73] leading-relaxed max-w-2xl">
            {user ? (
              <>
                You are signed in as <span className="font-semibold text-[#1D1D1F]">{user.email}</span>, but your email address has not been verified yet. Unit 2 and subsequent units of <span className="font-semibold text-[#1D1D1F]">{courseTitle}</span>{unitTitle ? ` (${unitTitle})` : ''} require a verified student account.
              </>
            ) : (
              <>
                Unit 1 of every subject in every semester is completely free. Starting from Unit 2, please sign in with a verified student account to access lecture notes, solved questions, MCQs, and downloadable resources for <span className="font-semibold text-[#1D1D1F]">{courseTitle}</span>.
              </>
            )}
          </p>
        </div>
      </div>

      {error && (
        <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-800 flex items-start gap-2">
          <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
          <span>{error}</span>
        </div>
      )}

      {message && (
        <div className="p-3.5 rounded-xl bg-[#34C759]/10 border border-[#34C759]/20 text-xs text-[#248A3D] flex items-start gap-2">
          <CheckCircle2 className="w-4 h-4 text-[#34C759] shrink-0 mt-0.5" />
          <span>{message}</span>
        </div>
      )}

      {user ? (
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={handleCheckVerification}
            disabled={checking}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#2E7D32] hover:bg-[#256628] text-white text-xs sm:text-sm font-semibold transition-colors disabled:opacity-50"
          >
            {checking ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <RefreshCw className="w-4 h-4" />
            )}
            <span>{checking ? 'Checking...' : "I've Verified — Refresh Access"}</span>
          </button>

          <button
            type="button"
            onClick={handleResend}
            disabled={resending || cooldown > 0}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#F5F5F7] hover:bg-[#E5E5EA] border border-[#D2D2D7] text-xs sm:text-sm font-semibold text-[#1D1D1F] transition-colors disabled:opacity-50"
          >
            <Mail className="w-4 h-4" />
            <span>
              {resending
                ? 'Sending...'
                : cooldown > 0
                ? `Resend in ${cooldown}s`
                : 'Resend Verification Email'}
            </span>
          </button>

          <Link
            href={`/auth/verify-email?returnUrl=${encodedReturn}`}
            className="text-xs font-semibold text-[#0071E3] hover:underline px-2 py-1"
          >
            Open Verification Page →
          </Link>
        </div>
      ) : (
        <div className="flex flex-wrap items-center gap-3">
          <Link
            href={`/auth/login?returnUrl=${encodedReturn}`}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#2E7D32] hover:bg-[#256628] text-white text-xs sm:text-sm font-semibold transition-colors"
          >
            <LogIn className="w-4 h-4" />
            <span>Sign In to Unlock</span>
          </Link>

          <Link
            href={`/auth/register?track=bachelors&returnUrl=${encodedReturn}`}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#1D1D1F] hover:bg-black text-white text-xs sm:text-sm font-semibold transition-colors"
          >
            <UserPlus className="w-4 h-4" />
            <span>Create Bachelor&apos;s Account</span>
          </Link>

          {unit1Url && (
            <Link
              href={unit1Url}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#F5F5F7] hover:bg-[#E5E5EA] border border-[#E5E5EA] text-xs font-semibold text-[#1D1D1F] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Study Unit 1 Free</span>
            </Link>
          )}
        </div>
      )}
    </div>
  );
};
