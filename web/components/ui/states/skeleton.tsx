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

export function SkeletonGradePage({ label = 'Loading grade curriculum' }: { label?: string } = {}) {
  return (
    <div role="status" aria-live="polite" aria-label={label} className="mx-auto max-w-7xl space-y-6 px-4 py-8 sm:px-6 lg:px-8">
      <span className="sr-only">{label}</span>
      <Skeleton className="h-4 w-40 rounded-full" />
      <section className="space-y-3 rounded-3xl border border-[#E5E5EA] bg-white p-6 sm:p-8">
        <Skeleton className="h-3 w-36 rounded-full" />
        <Skeleton className="h-9 w-2/3 max-w-xl" />
        <Skeleton className="h-4 w-full max-w-3xl" />
        <Skeleton className="h-4 w-5/6 max-w-2xl" />
      </section>
      <div className="flex flex-wrap gap-2">
        <Skeleton className="h-10 w-28 rounded-full" />
        <Skeleton className="h-10 w-32 rounded-full" />
        <Skeleton className="h-10 w-24 rounded-full" />
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, index) => <SkeletonCard key={index} />)}
      </div>
    </div>
  );
}

export function SkeletonCsitDashboard({ label = 'Loading B.Sc. CSIT dashboard' }: { label?: string } = {}) {
  return (
    <div role="status" aria-live="polite" aria-label={label} className="mx-auto max-w-7xl space-y-6 px-4 py-8 sm:px-6 lg:px-8">
      <span className="sr-only">{label}</span>
      <Skeleton className="h-4 w-48 rounded-full" />
      <section className="space-y-4 rounded-3xl border border-[#E5E5EA] bg-white p-6 sm:p-8">
        <Skeleton className="h-3 w-40 rounded-full" />
        <Skeleton className="h-9 w-3/4 max-w-2xl" />
        <Skeleton className="h-4 w-full max-w-3xl" />
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {Array.from({ length: 4 }).map((_, index) => <Skeleton key={index} className="h-16 rounded-xl" />)}
        </div>
      </section>
      <section className="space-y-3">
        <Skeleton className="h-6 w-52" />
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 8 }).map((_, index) => (
            <div key={index} className="rounded-2xl border border-[#E5E5EA] bg-white p-4 space-y-3">
              <Skeleton className="h-4 w-24" />
              <Skeleton className="h-8 w-20" />
              <Skeleton className="h-3 w-full" />
            </div>
          ))}
        </div>
      </section>
      <section className="space-y-3">
        <Skeleton className="h-6 w-56" />
        <SkeletonGrid count={3} columnsClass="grid-cols-1 lg:grid-cols-2" label="Loading CSIT course catalogue" />
      </section>
    </div>
  );
}

export function SkeletonMcqQuestion({ label = 'Loading practice questions' }: { label?: string } = {}) {
  return (
    <div role="status" aria-live="polite" aria-label={label} className="rounded-2xl border border-[#E5E5EA] bg-white p-5 sm:p-7 space-y-5">
      <span className="sr-only">{label}</span>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Skeleton className="h-4 w-40" />
        <Skeleton className="h-10 w-56 rounded-lg" />
      </div>
      <div className="space-y-3 rounded-xl bg-[#F5F5F7] p-5">
        <Skeleton className="h-4 w-24" />
        <Skeleton className="h-6 w-full" />
        <Skeleton className="h-5 w-4/5" />
      </div>
      <div className="space-y-3">
        {Array.from({ length: 4 }).map((_, index) => (
          <div key={index} className="flex items-center gap-3 rounded-xl border border-[#E5E5EA] p-4">
            <Skeleton className="h-7 w-7 shrink-0 rounded-lg" />
            <Skeleton className={index % 2 === 0 ? "h-4 w-4/5" : "h-4 w-3/5"} />
          </div>
        ))}
      </div>
    </div>
  );
}

export function SkeletonCalendarEvents({ label = 'Loading published academic events' }: { label?: string } = {}) {
  return (
    <section role="status" aria-live="polite" aria-label={label} className="space-y-3">
      <span className="sr-only">{label}</span>
      <div className="flex items-center justify-between gap-3">
        <Skeleton className="h-5 w-48" />
        <Skeleton className="h-4 w-24" />
      </div>
      <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
        {Array.from({ length: 3 }).map((_, index) => (
          <div key={index} className="rounded-2xl border border-[#E5E5EA] bg-white p-4 space-y-3">
            <Skeleton className="h-3 w-28" />
            <Skeleton className="h-5 w-4/5" />
            <Skeleton className="h-3.5 w-full" />
            <Skeleton className="h-3.5 w-2/3" />
          </div>
        ))}
      </div>
    </section>
  );
}

export function SkeletonAnalyticsPanel({ label = 'Loading your learning analytics' }: { label?: string } = {}) {
  return (
    <section role="status" aria-live="polite" aria-label={label} className="space-y-5 rounded-3xl border border-cream-200 bg-white p-5 sm:p-6">
      <span className="sr-only">{label}</span>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Skeleton className="h-6 w-64" />
        <Skeleton className="h-9 w-36 rounded-xl" />
      </div>
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, index) => (
          <div key={index} className="rounded-2xl border border-cream-200 p-4 space-y-3">
            <Skeleton className="h-3 w-24" />
            <Skeleton className="h-8 w-16" />
            <Skeleton className="h-3 w-28" />
          </div>
        ))}
      </div>
      <div className="rounded-2xl border border-cream-200 p-4 space-y-3">
        <Skeleton className="h-5 w-48" />
        <Skeleton className="h-3 w-full" />
        <Skeleton className="h-3 w-5/6" />
        <Skeleton className="h-3 w-2/3" />
      </div>
    </section>
  );
}

export function SkeletonProfileForm({ label = 'Loading your profile form' }: { label?: string } = {}) {
  return (
    <div role="status" aria-live="polite" aria-label={label} className="min-h-screen bg-[#F1F5F0] px-4 py-12">
      <span className="sr-only">{label}</span>
      <div className="mx-auto max-w-md space-y-6">
        <Skeleton className="h-4 w-40" />
        <div className="space-y-5 rounded-3xl border border-[#E5E5EA] bg-white p-6 sm:p-8">
          <div className="flex justify-center"><Skeleton className="h-14 w-14 rounded-2xl" /></div>
          <div className="space-y-2 text-center">
            <Skeleton className="mx-auto h-7 w-3/4" />
            <Skeleton className="mx-auto h-4 w-full" />
            <Skeleton className="mx-auto h-4 w-5/6" />
          </div>
          {Array.from({ length: 4 }).map((_, index) => (
            <div key={index} className="space-y-2">
              <Skeleton className="h-3 w-28" />
              <Skeleton className="h-11 w-full rounded-xl" />
            </div>
          ))}
          <Skeleton className="h-11 w-full rounded-full" />
        </div>
      </div>
    </div>
  );
}

export function SkeletonSignInCard({ label = 'Checking your student session' }: { label?: string } = {}) {
  return (
    <div role="status" aria-live="polite" aria-label={label} className="student-auth-page min-h-screen bg-[#F5F5F7]/60 px-4 py-10 flex flex-col justify-center">
      <span className="sr-only">{label}</span>
      <div className="mx-auto w-full max-w-md space-y-6">
        <Skeleton className="h-4 w-24" />
        <div className="space-y-5 rounded-3xl border border-[#E5E5EA] bg-white p-6 shadow-apple-sm sm:p-8">
          <div className="space-y-2 text-center">
            <Skeleton className="mx-auto h-7 w-48" />
            <Skeleton className="mx-auto h-4 w-full" />
            <Skeleton className="mx-auto h-4 w-5/6" />
          </div>
          <Skeleton className="h-11 w-full rounded-2xl" />
          <div className="flex items-center gap-3"><Skeleton className="h-px flex-1" /><Skeleton className="h-3 w-20" /><Skeleton className="h-px flex-1" /></div>
          <div className="space-y-2"><Skeleton className="h-3 w-24" /><Skeleton className="h-11 w-full rounded-xl" /></div>
          <div className="space-y-2"><Skeleton className="h-3 w-20" /><Skeleton className="h-11 w-full rounded-xl" /></div>
          <Skeleton className="h-4 w-28" />
          <Skeleton className="h-11 w-full rounded-full" />
        </div>
      </div>
    </div>
  );
}
