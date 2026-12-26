'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Mail, Lock, Eye, EyeOff, ArrowRight, Loader2, AlertCircle, CheckCircle2, BookOpenCheck } from 'lucide-react';
import { cn } from '../../lib/utils';

export interface AuthCardProps {
  badge?: React.ReactNode;
  title: string;
  subtitle: string;
  email: string;
  onEmailChange: (value: string) => void;
  emailId?: string;
  emailPlaceholder?: string;
  password: string;
  onPasswordChange: (value: string) => void;
  passwordId?: string;
  rememberMe?: boolean;
  onRememberMeChange?: (checked: boolean) => void;
  showRememberMe?: boolean;
  forgotPasswordHref?: string;
  onSubmit: (e: React.FormEvent) => void;
  submitLabel?: string;
  loadingLabel?: string;
  loading?: boolean;
  success?: boolean;
  successLabel?: string;
  submitDisabled?: boolean;
  onGoogleSignIn?: () => void;
  googleLoading?: boolean;
  googleLabel?: string;
  error?: string | null;
  statusNote?: string | null;
  turnstileSlot?: React.ReactNode;
  topNoticeSlot?: React.ReactNode;
  signUpHref?: string;
  signUpPrompt?: string;
  signUpLabel?: string;
  accentTone?: 'blue' | 'green' | 'slate';
  className?: string;
}

export function SignInCard({
  badge,
  title,
  subtitle,
  email,
  onEmailChange,
  emailId = 'auth-email',
  emailPlaceholder = 'student@example.com',
  password,
  onPasswordChange,
  passwordId = 'auth-password',
  rememberMe = true,
  onRememberMeChange,
  showRememberMe = true,
  forgotPasswordHref = '/auth/forgot-password',
  onSubmit,
  submitLabel = 'Sign In',
  loadingLabel = 'Signing In...',
  loading = false,
  success = false,
  successLabel = 'Signed in — opening NEB Notes…',
  submitDisabled = false,
  onGoogleSignIn,
  googleLoading = false,
  googleLabel = 'Continue with Google',
  error,
  statusNote,
  turnstileSlot,
  topNoticeSlot,
  signUpHref,
  signUpPrompt = "Don't have an account yet?",
  signUpLabel = 'Create Account for Free',
  accentTone = 'green',
  className,
}: AuthCardProps) {
  const prefersReducedMotion = useReducedMotion();
  const [showPassword, setShowPassword] = useState(false);
  const [focusedInput, setFocusedInput] = useState<'email' | 'password' | null>(null);

  const primaryBtnClass = success
    ? 'bg-[#1B5E20] text-white scale-[1.01]'
    : accentTone === 'blue'
      ? 'bg-[#0071E3] hover:bg-[#0077ED] text-white'
      : accentTone === 'slate'
        ? 'bg-[#1D1D1F] hover:bg-[#333336] text-white'
        : 'bg-[#2E7D32] hover:bg-[#1B5E20] text-white';

  const focusBorderClass =
    accentTone === 'blue'
      ? 'focus:border-[#0071E3] focus:bg-white'
      : 'focus:border-[#2E7D32] focus:bg-white';

  return (
    <div className={cn('w-full max-w-md mx-auto', className)}>
      <div
        className="relative rounded-3xl border border-[#E5E5EA] bg-white p-6 sm:p-8 shadow-[0_14px_40px_rgba(22,52,28,0.07)]"
      >
        <div className="text-center space-y-2 mb-6">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-[#E5E5EA] bg-[#F5F5F7] p-1.5 shadow-xs">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/neb-notes-logo-optimized.webp" alt="NEB Notes Nepal" width={36} height={36} className="h-9 w-9 rounded-full object-contain" />
          </div>
          {badge && <div className="pt-1 flex justify-center">{badge}</div>}
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#1D1D1F]">{title}</h1>
          <p className="text-xs sm:text-sm text-[#6E6E73] leading-relaxed max-w-sm mx-auto">{subtitle}</p>
        </div>

        {topNoticeSlot && <div className="mb-5">{topNoticeSlot}</div>}

        {error && (
          <div role="alert" className="mb-5 p-3.5 rounded-2xl bg-rose-50 border border-rose-200 flex items-start gap-2.5 text-xs sm:text-sm text-rose-800">
            <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" aria-hidden="true" />
            <span>{error}</span>
          </div>
        )}

        {statusNote && (
          <div role="status" className="mb-5 p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-start gap-2.5 text-xs sm:text-sm text-emerald-800">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" aria-hidden="true" />
            <span>{statusNote}</span>
          </div>
        )}

        {onGoogleSignIn && (
          <>
            <button
              type="button"
              onClick={onGoogleSignIn}
              disabled={googleLoading || loading}
              aria-busy={googleLoading}
              className="w-full flex items-center justify-center gap-3 min-h-[44px] py-2.5 px-4 rounded-2xl border border-[#D2D2D7] bg-white hover:bg-[#F5F5F7] text-sm font-semibold text-[#1D1D1F] transition-colors disabled:opacity-50"
            >
              {googleLoading ? (
                <Loader2 className="w-4 h-4 animate-spin text-[#6E6E73]" aria-hidden="true" />
              ) : (
                <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
                </svg>
              )}
              <span>{googleLoading ? 'Connecting to Google…' : googleLabel}</span>
            </button>

            <div className="relative flex items-center justify-center my-5">
              <div className="border-t border-[#E5E5EA] w-full" />
              <span className="bg-white px-3 text-[11px] font-semibold text-[#6E6E73] uppercase tracking-wider absolute">
                or continue with email
              </span>
            </div>
          </>
        )}

        <form onSubmit={onSubmit} className="space-y-4">
          <div>
            <label htmlFor={emailId} className="block text-xs font-semibold text-[#1D1D1F] mb-1.5">
              Email Address
            </label>
            <div className="relative flex items-center">
              <Mail
                aria-hidden="true"
                className={cn(
                  'absolute left-3.5 w-4 h-4 transition-colors pointer-events-none',
                  focusedInput === 'email' ? 'text-[#1D1D1F]' : 'text-[#86868B]'
                )}
              />
              <input
                id={emailId}
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => onEmailChange(e.target.value)}
                onFocus={() => setFocusedInput('email')}
                onBlur={() => setFocusedInput(null)}
                placeholder={emailPlaceholder}
                className={cn(
                  'w-full min-h-[44px] bg-[#F5F5F7] border border-[#D2D2D7] rounded-xl pl-10 pr-3.5 py-2.5 text-sm text-[#1D1D1F] placeholder:text-[#6E6E73] focus:outline-none transition-colors',
                  focusBorderClass
                )}
              />
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label htmlFor={passwordId} className="block text-xs font-semibold text-[#1D1D1F]">
                Password
              </label>
              {forgotPasswordHref && (
                <Link href={forgotPasswordHref} className="text-xs text-[#0071E3] font-medium hover:underline">
                  Forgot password?
                </Link>
              )}
            </div>
            <div className="relative flex items-center">
              <Lock
                aria-hidden="true"
                className={cn(
                  'absolute left-3.5 w-4 h-4 transition-colors pointer-events-none',
                  focusedInput === 'password' ? 'text-[#1D1D1F]' : 'text-[#86868B]'
                )}
              />
              <input
                id={passwordId}
                type={showPassword ? 'text' : 'password'}
                autoComplete="current-password"
                required
                value={password}
                onChange={(e) => onPasswordChange(e.target.value)}
                onFocus={() => setFocusedInput('password')}
                onBlur={() => setFocusedInput(null)}
                placeholder="••••••••"
                className={cn(
                  'w-full min-h-[44px] bg-[#F5F5F7] border border-[#D2D2D7] rounded-xl pl-10 pr-11 py-2.5 text-sm text-[#1D1D1F] placeholder:text-[#6E6E73] focus:outline-none transition-colors',
                  focusBorderClass
                )}
              />
              <button
                type="button"
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                aria-pressed={showPassword}
                onClick={() => setShowPassword((prev) => !prev)}
                className="absolute right-2 p-2 text-[#6E6E73] hover:text-[#1D1D1F] rounded-lg transition-colors"
              >
                {showPassword ? <EyeOff className="w-4 h-4" aria-hidden="true" /> : <Eye className="w-4 h-4" aria-hidden="true" />}
              </button>
            </div>
          </div>

          {showRememberMe && onRememberMeChange && (
            <div className="flex items-center justify-between pt-0.5">
              <label className="inline-flex items-center gap-2 text-xs font-medium text-[#4A4A4F] cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => onRememberMeChange(e.target.checked)}
                  className="h-4 w-4 rounded border-[#D2D2D7] text-[#2E7D32] focus:ring-[#2E7D32]"
                />
                <span>Keep me signed in on this device</span>
              </label>
            </div>
          )}

          {turnstileSlot && <div className="pt-1">{turnstileSlot}</div>}

          <button
            type="submit"
            disabled={loading || googleLoading || success || submitDisabled}
            aria-busy={loading}
            className={cn(
              'w-full min-h-[46px] py-3 px-4 rounded-full text-sm font-semibold transition-all duration-200 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 shadow-apple-sm group',
              primaryBtnClass
            )}
          >
            <AnimatePresence mode="wait" initial={false}>
              {success ? (
                <motion.span
                  key="success"
                  initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: prefersReducedMotion ? 0 : 0.18 }}
                  className="inline-flex items-center gap-2"
                >
                  <BookOpenCheck className="w-4 h-4" aria-hidden="true" />
                  <span>{successLabel}</span>
                </motion.span>
              ) : loading ? (
                <motion.span
                  key="loading"
                  initial={prefersReducedMotion ? false : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: prefersReducedMotion ? 0 : 0.12 }}
                  className="inline-flex items-center gap-2"
                >
                  <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                  <span>{loadingLabel}</span>
                </motion.span>
              ) : (
                <motion.span
                  key="idle"
                  initial={prefersReducedMotion ? false : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: prefersReducedMotion ? 0 : 0.12 }}
                  className="inline-flex items-center gap-2"
                >
                  <span>{submitLabel}</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        </form>

        {signUpHref && (
          <div className="pt-5 mt-5 border-t border-[#E5E5EA] text-center text-xs text-[#6E6E73]">
            <span>{signUpPrompt} </span>
            <Link href={signUpHref} className="text-[#0071E3] font-semibold hover:underline">
              {signUpLabel}
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
