'use client';

import React from 'react';
import { Lock } from 'lucide-react';
import { cn } from '../../../lib/utils';

export interface DisabledReasonProps {
  id?: string;
  reason: string;
  showIcon?: boolean;
  className?: string;
}

export function DisabledReason({
  id,
  reason,
  showIcon = true,
  className,
}: DisabledReasonProps) {
  if (!reason) return null;
  return (
    <p
      id={id}
      className={cn(
        'inline-flex items-center gap-1.5 text-xs text-[#6E6E73] leading-snug',
        className
      )}
    >
      {showIcon && <Lock className="h-3.5 w-3.5 shrink-0 text-[#86868B]" aria-hidden="true" />}
      <span>{reason}</span>
    </p>
  );
}
