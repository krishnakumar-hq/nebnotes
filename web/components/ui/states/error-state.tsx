'use client';

import React from 'react';
import Link from 'next/link';
import { AlertCircle, RotateCcw } from 'lucide-react';
import { cn } from '../../../lib/utils';

export interface ErrorStateProps {
  title?: string;
  message: string;
  hint?: string;
  onRetry?: () => void;
  retryLabel?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
  variant?: 'page' | 'section' | 'card' | 'inline';
  className?: string;
}

export function ErrorState({
  title = 'Something went wrong',
  message,
  hint,
  onRetry,
  retryLabel = 'Try Again',
  secondaryLabel,
  secondaryHref,
  variant = 'card',
  className,
}: ErrorStateProps) {
  if (variant === 'inline') {
    return (
      <div
        role="alert"
        className={cn(
          'rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs sm:text-sm text-rose-900 flex flex-wrap items-start justify-between gap-3',
          className
        )}
      >
        <div className="flex items-start gap-2.5 min-w-0 flex-1">
          <AlertCircle className="h-4 w-4 text-rose-600 shrink-0 mt-0.5" aria-hidden="true" />
          <div className="space-y-0.5 min-w-0">
            <p className="font-semibold">{message}</p>
            {hint && <p className="text-xs text-rose-800">{hint}</p>}
          </div>
        </div>
        {onRetry && (
          <button
            type="button"
            onClick={onRetry}
            className="inline-flex min-h-[34px] items-center gap-1.5 rounded-full border border-rose-300 bg-white hover:bg-rose-100 px-3 py-1 text-xs font-semibold text-rose-900 transition-colors shrink-0"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{retryLabel}</span>
          </button>
        )}
      </div>
    );
  }

  return (
    <div
      role="alert"
      className={cn(
        'rounded-2xl border border-rose-200 bg-rose-50/70 text-center flex flex-col items-center justify-center gap-3',
        variant === 'page' ? 'min-h-[45vh] p-8' : 'p-6',
        className
      )}
    >
      <div
        aria-hidden="true"
        className="flex h-11 w-11 items-center justify-center rounded-2xl bg-rose-100 text-rose-700"
      >
        <AlertCircle className="h-5 w-5" />
      </div>
      <div className="max-w-md space-y-1">
        <h3 className="text-base font-bold text-[#1D1D1F]">{title}</h3>
        <p className="text-sm text-rose-900 leading-relaxed">{message}</p>
        {hint && <p className="text-xs text-[#6E6E73] leading-relaxed">{hint}</p>}
      </div>
      {(onRetry || (secondaryLabel && secondaryHref)) && (
        <div className="pt-1 flex flex-wrap items-center justify-center gap-2.5">
          {onRetry && (
            <button
              type="button"
              onClick={onRetry}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-[#1D1D1F] hover:bg-[#333336] px-5 py-2 text-xs sm:text-sm font-semibold text-white transition-colors"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{retryLabel}</span>
            </button>
          )}
          {secondaryLabel && secondaryHref && (
            <Link
              href={secondaryHref}
              className="inline-flex min-h-[40px] items-center rounded-full border border-[#D2D2D7] bg-white hover:bg-[#F5F5F7] px-4 py-2 text-xs sm:text-sm font-semibold text-[#1D1D1F] transition-colors"
            >
              {secondaryLabel}
            </Link>
          )}
        </div>
      )}
    </div>
  );
}
