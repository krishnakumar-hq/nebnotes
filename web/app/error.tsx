'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import { AlertTriangle, RotateCcw, Home, BookOpen } from 'lucide-react';

export default function ErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log error cleanly without exposing sensitive system details
    console.error('Application error encountered:', error?.message || error);
  }, [error]);

  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 py-16">
      <div className="max-w-md w-full bg-white rounded-3xl p-8 border border-cream-200 shadow-card text-center space-y-6">
        <div className="w-16 h-16 rounded-2xl bg-rose-50 flex items-center justify-center mx-auto text-rose-600">
          <AlertTriangle className="w-8 h-8" />
        </div>

        <div className="space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-rose-100 text-rose-800">
            System Notice
          </span>
          <h1 className="text-2xl font-extrabold text-nepal-navy">
            Something Went Wrong
          </h1>
          <p className="text-xs text-nepal-slate leading-relaxed">
            Don&apos;t worry! Your bookmarks and study progress are safely stored in your browser. We encountered a temporary loading glitch.
          </p>
        </div>

        <div className="pt-2 flex flex-col gap-2.5">
          <button
            onClick={() => reset()}
            className="w-full py-2.5 px-4 rounded-xl bg-nepal-teal hover:bg-nepal-teal-dark text-white text-xs font-bold transition-all shadow-soft flex items-center justify-center gap-2"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Try Again</span>
          </button>

          <Link
            href="/subjects"
            className="w-full py-2.5 px-4 rounded-xl bg-cream-100 hover:bg-cream-200 text-nepal-navy text-xs font-semibold transition-all flex items-center justify-center gap-2"
          >
            <BookOpen className="w-4 h-4 text-nepal-teal" />
            <span>Go to Subjects</span>
          </Link>

          <Link
            href="/"
            className="w-full py-2 px-4 rounded-xl text-gray-500 hover:text-nepal-navy text-xs font-medium transition-all flex items-center justify-center gap-1.5"
          >
            <Home className="w-3.5 h-3.5" />
            <span>Return to Homepage</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
