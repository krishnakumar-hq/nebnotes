import React from 'react';
import Link from 'next/link';
import { Breadcrumb } from '../../components/Breadcrumb';
import { BookOpen, ArrowRight, Clock } from 'lucide-react';

export default function AiSolverPage() {
  return (
    <div className="neb-page-shell neb-page-shell--compact min-h-[70vh] space-y-8">
      <Breadcrumb items={[{ label: 'AI Question Solver' }]} />

      <div className="neb-card rounded-[var(--radius-xl)] p-8 sm:p-10 text-center space-y-5">
        <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-[#DCE5DC] bg-white px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#2E7D32]">
          <Clock className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Coming Soon</span>
        </div>

        <h1 className="neb-page-title mx-auto">
          AI Question Solver is currently unavailable
        </h1>

        <p className="neb-page-description mx-auto">
          This feature is not active right now. You can continue studying with verified lesson notes,
          worked examples, the Question Bank, and practice quizzes across Grades 6–12 and B.Sc. CSIT.
        </p>

        <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/solutions"
            className="inline-flex items-center gap-2 rounded-full bg-[#2E7D32] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#246628]"
          >
            <BookOpen className="h-4 w-4" aria-hidden="true" />
            <span>Browse Question Bank</span>
          </Link>
          <Link
            href="/subjects"
            className="inline-flex items-center gap-2 rounded-full border border-[#DCE5DC] bg-white px-5 py-2.5 text-sm font-semibold text-[#1D1D1F] transition-colors hover:bg-[#F5F5F7]"
          >
            <span>Explore Subjects</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}
