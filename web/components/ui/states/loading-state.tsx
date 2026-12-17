'use client';

import React from 'react';
import { Loader2 } from 'lucide-react';
import { cn } from '../../../lib/utils';

export interface LoadingStateProps {
  message?: string;
  detail?: string;
  progress?: number;
  variant?: 'page' | 'section' | 'card' | 'inline';
  className?: string;
}

export function LoadingState({
  message = 'Loading...',
  detail,
  progress,
  variant = 'card',
  className,
}: LoadingStateProps) {
  const hasProgress = typeof progress === 'number' && Number.isFinite(progress);
  const clamped = hasProgress ? Math.max(0, Math.min(100, Math.round(progress))) : 0;

  if (variant === 'inline') {
    return (
      <div
        role="status"
        aria-live="polite"
        className={cn(
          'inline-flex items-center gap-2 rounded-xl border border-[#E5E5EA] bg-[#F5F5F7]/70 px-3.5 py-2 text-xs sm:text-sm font-medium text-[#424245]',
          className
        )}
      >
        <Loader2 className="h-4 w-4 animate-spin motion-reduce:animate-none text-[#2E7D32] shrink-0" aria-hidden="true" />
        <span>{hasProgress ? `${message} (${clamped}%)` : message}</span>
      </div>
    );
  }

  return (
    <div
      role="status"
      aria-live="polite"
      className={cn(
        'rounded-2xl border border-[#E5E5EA] bg-white flex flex-col items-center justify-center text-center gap-3',
        variant === 'page' ? 'min-h-[45vh] p-8' : 'p-6',
        className
      )}
    >
      <Loader2 className="h-6 w-6 animate-spin motion-reduce:animate-none text-[#2E7D32]" aria-hidden="true" />
      <div className="space-y-1 max-w-sm">
        <p className="text-sm font-semibold text-[#1D1D1F]">
          {hasProgress ? `${message} — ${clamped}% complete` : message}
        </p>
        {detail && <p className="text-xs text-[#6E6E73]">{detail}</p>}
      </div>
      {hasProgress && (
        <div
          className="w-full max-w-xs h-2 overflow-hidden rounded-full bg-[#E5E5EA]"
          role="progressbar"
          aria-valuenow={clamped}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label={message}
        >
          <div
            className="h-full rounded-full bg-[#2E7D32] transition-[width] duration-200"
            style={{ width: `${clamped}%` }}
          />
        </div>
      )}
    </div>
  );
}
