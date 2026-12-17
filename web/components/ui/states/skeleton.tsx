'use client';

import React from 'react';
import { cn } from '../../../lib/utils';

export function Skeleton({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        'rounded-xl bg-[#E5E5EA]/75 animate-pulse motion-reduce:animate-none',
        className
      )}
    />
  );
}

export function SkeletonCard({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn('rounded-2xl border border-[#E5E5EA] bg-white p-5 space-y-3', className)}
    >
      <div className="flex items-center justify-between gap-3">
        <Skeleton className="h-4 w-24 rounded-full" />
        <Skeleton className="h-4 w-16 rounded-full" />
      </div>
      <Skeleton className="h-5 w-3/4" />
      <Skeleton className="h-3.5 w-full" />
      <Skeleton className="h-3.5 w-5/6" />
    </div>
  );
}

export function SkeletonGrid({ count = 4, columnsClass = 'grid-cols-1 md:grid-cols-2', label = 'Loading content' }: { count?: number; columnsClass?: string; label?: string }) {
  return (
    <div role="status" aria-live="polite" aria-label={label} className={cn('grid gap-4', columnsClass)}>
      <span className="sr-only">{label}</span>
      {Array.from({ length: count }).map((_, idx) => (
        <SkeletonCard key={idx} />
      ))}
    </div>
  );
}

export function SkeletonTable({ rows = 5, label = 'Loading table' }: { rows?: number; label?: string }) {
  return (
    <div role="status" aria-live="polite" aria-label={label} className="rounded-2xl border border-[#E5E5EA] bg-white p-4 space-y-3">
      <span className="sr-only">{label}</span>
      <Skeleton className="h-8 w-full" />
      {Array.from({ length: rows }).map((_, idx) => (
        <Skeleton key={idx} className="h-10 w-full" />
      ))}
    </div>
  );
}

export function SkeletonDashboard({ label = 'Loading dashboard' }: { label?: string }) {
  return (
    <div role="status" aria-live="polite" aria-label={label} className="space-y-6">
      <span className="sr-only">{label}</span>
      <div className="rounded-3xl border border-[#E5E5EA] bg-white p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <Skeleton className="h-14 w-14 rounded-full" />
          <div className="space-y-2">
            <Skeleton className="h-4 w-32" />
            <Skeleton className="h-6 w-56" />
          </div>
        </div>
        <Skeleton className="h-14 w-48 rounded-2xl" />
      </div>
      <SkeletonGrid count={4} columnsClass="grid-cols-1 sm:grid-cols-2 lg:grid-cols-4" label={label} />
    </div>
  );
}
