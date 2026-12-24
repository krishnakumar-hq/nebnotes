'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { AnimatedCheckmark } from '../motion/AnimatedPrimitives';
import { cn } from '../../../lib/utils';

export interface SuccessFeedbackProps {
  message: string;
  detail?: string;
  actionLabel?: string;
  actionHref?: string;
  onDismiss?: () => void;
  className?: string;
}

export function SuccessFeedback({
  message,
  detail,
  actionLabel,
  actionHref,
  onDismiss,
  className,
}: SuccessFeedbackProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={cn(
        'rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs sm:text-sm text-emerald-900 flex flex-wrap items-center justify-between gap-3',
        className
      )}
    >
      <div className="flex items-start gap-2.5 min-w-0 flex-1">
        <AnimatedCheckmark size={18} className="shrink-0 mt-0.5 text-emerald-700" />
        <div className="space-y-0.5 min-w-0">
          <p className="font-semibold">{message}</p>
          {detail && <p className="text-xs text-emerald-800">{detail}</p>}
        </div>
      </div>
      <div className="flex items-center gap-2 shrink-0">
        {actionLabel && actionHref && (
          <Link
            href={actionHref}
            className="inline-flex items-center gap-1 rounded-full border border-emerald-300 bg-white hover:bg-emerald-100 px-3 py-1.5 text-xs font-semibold text-emerald-900 transition-colors"
          >
            <span>{actionLabel}</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        )}
        {onDismiss && (
          <button
            type="button"
            onClick={onDismiss}
            className="rounded-full px-2.5 py-1 text-xs font-semibold text-emerald-800 hover:bg-emerald-100"
          >
            Dismiss
          </button>
        )}
      </div>
    </div>
  );
}
