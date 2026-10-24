'use client';

import React from 'react';
import Link from 'next/link';
import { BookOpen, Search, Home, ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 py-16">
      <div className="max-w-md w-full bg-white rounded-3xl p-8 border border-cream-200 shadow-card text-center space-y-6">
        <div className="w-16 h-16 rounded-2xl bg-nepal-teal-soft flex items-center justify-center mx-auto text-nepal-teal">
          <BookOpen className="w-8 h-8" />
        </div>

        <div className="space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-cream-100 text-nepal-slate">
            404 • Resource Not Found
          </span>
          <h1 className="text-2xl font-extrabold text-nepal-navy">
            Page or Lesson Not Found
          </h1>
          <p className="text-xs text-nepal-slate leading-relaxed">
            The curriculum chapter, exercise solution, or study page you are looking for may have been updated or moved.
          </p>
        </div>

        <div className="pt-2 flex flex-col gap-2.5">
          <Link
            href="/subjects"
            className="w-full py-2.5 px-4 rounded-xl bg-nepal-teal hover:bg-nepal-teal-dark text-white text-xs font-bold transition-all shadow-soft flex items-center justify-center gap-2"
          >
            <BookOpen className="w-4 h-4" />
            <span>Browse All Subjects</span>
          </Link>

          <Link
            href="/solutions"
            className="w-full py-2.5 px-4 rounded-xl bg-cream-100 hover:bg-cream-200 text-nepal-navy text-xs font-semibold transition-all flex items-center justify-center gap-2"
          >
            <Search className="w-4 h-4 text-nepal-teal" />
            <span>Search Solved Questions</span>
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
