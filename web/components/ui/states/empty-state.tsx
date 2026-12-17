'use client';

import React from 'react';
import Link from 'next/link';
import { Inbox } from 'lucide-react';
import { cn } from '../../../lib/utils';

export interface EmptyStateProps {
  title: string;
  description: string;
  icon?: React.ReactNode;
  actionLabel?: string;
  actionHref?: string;
  onAction?: () => void;
  secondaryLabel?: string;
  secondaryHref?: string;
  onSecondaryAction?: () => void;
  variant?: 'page' | 'section' | 'card' | 'table' | 'inline';
  className?: string;
}

export function EmptyState({
  title,
  description,
  icon,
  actionLabel,
  actionHref,
  onAction,
  secondaryLabel,
  secondaryHref,
  onSecondaryAction,
  variant = 'card',
  className,
}: EmptyStateProps) {
  const padding =
    variant === 'page'
      ? 'py-16 px-6'
      : variant === 'inline'
        ? 'py-5 px-4'
        : variant === 'table'
          ? 'py-10 px-4'
          : 'py-8 px-6';

  return (
    <div
      role="status"
      className={cn(
        'rounded-2xl border border-[#E5E5EA] bg-[#F5F5F7]/60 text-center flex flex-col items-center justify-center gap-3',
        padding,
        className
      )}
    >
      <div
        aria-hidden="true"
        className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[#E5E5EA] bg-white text-[#2E7D32] shadow-xs"
      >
        {icon || <Inbox className="h-5 w-5" />}
      </div>
      <div className="max-w-md space-y-1">
        <h3 className="text-base font-bold text-[#1D1D1F]">{title}</h3>
        <p className="text-sm text-[#6E6E73] leading-relaxed">{description}</p>
      </div>
      {(actionLabel || secondaryLabel) && (
        <div className="pt-1 flex flex-wrap items-center justify-center gap-2.5">
          {actionLabel && actionHref ? (
            <Link
              href={actionHref}
              className="inline-flex min-h-[40px] items-center justify-center rounded-full bg-[#2E7D32] hover:bg-[#1B5E20] px-5 py-2 text-xs sm:text-sm font-semibold text-white transition-colors"
            >
              {actionLabel}
            </Link>
          ) : actionLabel && onAction ? (
            <button
              type="button"
              onClick={onAction}
              className="inline-flex min-h-[40px] items-center justify-center rounded-full bg-[#2E7D32] hover:bg-[#1B5E20] px-5 py-2 text-xs sm:text-sm font-semibold text-white transition-colors"
            >
              {actionLabel}
            </button>
          ) : null}

          {secondaryLabel && secondaryHref ? (
            <Link
              href={secondaryHref}
              className="inline-flex min-h-[40px] items-center justify-center rounded-full border border-[#D2D2D7] bg-white hover:bg-[#F5F5F7] px-4 py-2 text-xs sm:text-sm font-semibold text-[#1D1D1F] transition-colors"
            >
              {secondaryLabel}
            </Link>
          ) : secondaryLabel && onSecondaryAction ? (
            <button
              type="button"
              onClick={onSecondaryAction}
              className="inline-flex min-h-[40px] items-center justify-center rounded-full border border-[#D2D2D7] bg-white hover:bg-[#F5F5F7] px-4 py-2 text-xs sm:text-sm font-semibold text-[#1D1D1F] transition-colors"
            >
              {secondaryLabel}
            </button>
          ) : null}
        </div>
      )}
    </div>
  );
}
