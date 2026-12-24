'use client';
import { SchoolLessonMcqs, type SchoolLessonHubProps } from './SchoolLessonMcqs';


import React, { useState, useMemo, useEffect, useRef } from 'react';
import Link from 'next/link';
import { ArrowLeft, BookOpen, Calculator, Search, Clock, Award, BookCheck, Star } from 'lucide-react';
import { MATH_CHAPTER17_METADATA, MATH_CHAPTER17_NOTES, MATH_CHAPTER17_WORKED_EXAMPLES, MATH_CHAPTER17_EXERCISE_17_1, MATH_CHAPTER17_IMPORTANT_QUESTIONS, MathChapter17Module } from '../../shared/data/grade11MathChapter17Learning';
import { MathRenderer } from './MathRenderer';
import { MathSolutionLayout } from './MathSolutionLayout';
import { MathChapter17QuestionFigure } from './MathChapter17QuestionFigures';
import { Breadcrumb } from './Breadcrumb';
import { BookmarkButton } from './BookmarkButton';
import { ChapterProgressTracker } from './ChapterProgressTracker';

import {
  MonotonicityVisualizer,
  ConcavityVisualizer,
  OptimizationVisualizer
} from './MathChapter17Visuals';

/**
 * Format mathematical answer with KaTeX \boxed{...} presentation
 */
function formatBoxedAnswer(ans: string): string {
  if (!ans) return '';
  let trimmed = ans.trim().replace(/\\textbf\{Answer:\}\s*(?:\\quad)?\s*/g, '').trim();
  if (trimmed.includes('\\boxed')) return trimmed;
  // If wrapped in $$...$$
  if (trimmed.startsWith('$$') && trimmed.endsWith('$$')) {
    const inner = trimmed.slice(2, -2).trim();
    return `$$\\boxed{${inner}}$$`;
  }
  // If wrapped in $...$
  if (trimmed.startsWith('$') && trimmed.endsWith('$')) {
    const inner = trimmed.slice(1, -1).trim();
    return `$\\boxed{${inner}}$`;
  }
  // If formula without delimiters e.g. x = 2
  if (/^[a-zA-Z0-9\\+\\-\\*/()= _.,]+$/.test(trimmed) && trimmed.length < 50 && !trimmed.includes('.')) {
    return `$\\boxed{${trimmed}}$`;
  }
  return trimmed;
}

// 5 standardized modules
const MODULES: { id: MathChapter17Module; label: string; icon: React.ElementType; countBadge: string }[] = [
  {
    id: 'notes',
    label: 'Notes & Concepts',
    icon: BookOpen,
    countBadge: '5 Sections'
  },
  {
    id: 'exercises',
    label: 'Textbook Exercises',
    icon: BookCheck,
    countBadge: `${MATH_CHAPTER17_METADATA.totalExerciseProblems} Problems`
  },
  {
    id: 'worked',
    label: 'Solved Examples',
    icon: Calculator,
    countBadge: `${MATH_CHAPTER17_METADATA.totalWorkedExamples} Models`
  },
  {
    id: 'mcqs',
    label: 'Interactive MCQs',
    icon: Award,
    countBadge: `Interactive practice`
  },
  {
    id: 'important',
    label: 'Important Questions',
    icon: Star,
    countBadge: `${MATH_CHAPTER17_METADATA.totalImportantQuestions} Board Qs`
  }
];

export function MathChapter17Hub({ previewItem }: SchoolLessonHubProps) {
  const [activeSection, setActiveSection] = useState<MathChapter17Module>('notes');

  const [searchQuery, setSearchQuery] = useState('');
  const [expandedQuestions, setExpandedQuestions] = useState<Record<string, boolean>>({});



  // Smart scroll-direction detection: hide on scroll down, show compact nav on scroll up
  const [showNav, setShowNav] = useState(true);
  const lastScrollY = useRef(0);
  const isClickScrolling = useRef(false);

  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const currentY = window.scrollY;
          const delta = currentY - lastScrollY.current;

          // Always show when near top
          if (currentY < 150) {
            setShowNav(true);
          } else if (Math.abs(delta) > 12) {
            if (delta > 0) {
              // Scrolling DOWN: hide sticky nav to give full vertical space
              setShowNav(false);
            } else {
              // Scrolling UP: reveal compact sticky nav
              setShowNav(true);
            }
            lastScrollY.current = currentY;
          }

          // Active section spy
          if (!isClickScrolling.current) {
            const sectionIds: MathChapter17Module[] = ['notes', 'exercises', 'worked', 'mcqs', 'important'];
            const scrollPos = currentY + 180;
            for (let i = sectionIds.length - 1; i >= 0; i--) {
              const id = sectionIds[i];
              const el = document.getElementById(`section-${id}`);
              if (el && scrollPos >= el.offsetTop) {
                setActiveSection(id);
                break;
              }
            }
          }

          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: MathChapter17Module) => {
    setActiveSection(id);
    isClickScrolling.current = true;
    const el = document.getElementById(`section-${id}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    setTimeout(() => {
      isClickScrolling.current = false;
    }, 750);
  };

  // Filtered exercise questions based on search query
  const filteredExerciseQuestions = useMemo(() => {
    return MATH_CHAPTER17_EXERCISE_17_1.filter((q) => {
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        const matchesPrompt = q.prompt.toLowerCase().includes(query);
        const matchesTitle = q.title.toLowerCase().includes(query);
        const matchesMethod = q.method.toLowerCase().includes(query);
        const matchesNum = `q${q.questionNumber}`.includes(query) || (q.subQuestionNumber && q.subQuestionNumber.includes(query));
        return matchesPrompt || matchesTitle || matchesMethod || matchesNum;
      }
      return true;
    });
  }, [searchQuery]);

  // Filtered MCQs


  // MCQ Stats


  const toggleQuestion = (id: string) => {
    setExpandedQuestions((prev) => ({
      ...prev,
      [id]: prev[id] === undefined ? false : !prev[id]
    }));
  };

  const expandAllFiltered = () => {
    const updated: Record<string, boolean> = {};
    filteredExerciseQuestions.forEach((q) => { updated[q.id] = true; });
    setExpandedQuestions((prev) => ({ ...prev, ...updated }));
  };

  const collapseAllFiltered = () => {
    const updated: Record<string, boolean> = {};
    filteredExerciseQuestions.forEach((q) => { updated[q.id] = false; });
    setExpandedQuestions((prev) => ({ ...prev, ...updated }));
  };





  return (
    <div className="min-h-screen bg-[#FAF8F5] pb-24 text-[#1D1D1F]">
      {/* Top Header & Breadcrumb (Normal page flow - scrolls away, NOT permanently sticky) */}
      <header className="border-b border-[#E5E5EA] bg-white/70">
        <div className="w-full mx-auto px-3.5 sm:px-6 lg:px-8 py-2.5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 overflow-x-auto min-w-0">
            <Link
              href="/subjects/g11-sci-math"
              className="shrink-0 inline-flex items-center gap-1.5 text-xs font-semibold text-[#0071E3] hover:underline"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Mathematics</span>
            </Link>

            <span className="text-[#C7C7CC] shrink-0 hidden sm:inline">•</span>

            <Breadcrumb
              items={[
                { label: 'Grade 11 Subjects', href: '/grades/11' },
                { label: 'Mathematics', href: '/subjects/g11-sci-math' },
                { label: 'Calculus', href: '/subjects/g11-sci-math' },
                { label: 'Lesson 17: Application of Derivatives' }
              ]}
            />
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <BookmarkButton
              resourceId="g11-mat-text-c17"
              resourceType="notes"
              title="Grade 11 Mathematics - Application of Derivatives"
              subjectId="g11-sci-math"
              chapterId="g11-mat-text-c17"
            />
            <ChapterProgressTracker chapterId="g11-mat-text-c17" subjectId="g11-sci-math" />
          </div>
        </div>
      </header>

      {/* Smart Sticky Section Navigation (Hides on Scroll-Down, Reappears Compactly on Scroll-Up) */}
      <aside
        aria-label="Chapter Section Navigation"
        className={`sticky top-14 sm:top-16 z-30 transition-all duration-300 ease-in-out bg-white/95 backdrop-blur-md border-b border-[#E5E5EA] shadow-xs ${
          showNav ? 'translate-y-0 opacity-100 pointer-events-auto' : '-translate-y-28 opacity-0 pointer-events-none'
        }`}
      >
        <div className="w-full mx-auto px-3.5 sm:px-6 lg:px-8 py-2 flex items-center justify-between gap-2 overflow-x-auto no-scrollbar">
          <div className="flex items-center gap-1.5 shrink-0">
            {MODULES.map((m) => {
              const Icon = m.icon;
              const isActive = activeSection === m.id;
              return (
                <button
                  key={m.id}
                  onClick={() => scrollToSection(m.id)}
                  className={`flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-semibold transition-all shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-[#1D1D1F] text-white shadow-xs'
                      : 'bg-transparent hover:bg-[#F5F5F7] text-[#424245]'
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-emerald-400' : 'text-[#86868B]'}`} />
                  <span>{m.label}</span>
                  <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-medium ${
                    isActive ? 'bg-white/20 text-white' : 'bg-[#F5F5F7] text-[#6E6E73]'
                  }`}>
                    {m.countBadge}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </aside>

      {/* Main Container */}
      <div className="w-full mx-auto px-3.5 sm:px-6 lg:px-8 pt-6 space-y-10">
        {/* Lesson Master Header Card */}
        <section className="rounded-3xl border border-[#E5E5EA] bg-white p-7 sm:p-9 shadow-apple-card relative overflow-hidden space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-bold px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 uppercase tracking-wider">
                Unit 6: Calculus • Lesson 17
              </span>
              <span className="text-xs font-semibold px-3 py-1 rounded-full bg-[#F5F5F7] text-[#1D1D1F] border border-[#E5E5EA]">
                Class 11 Science & Management
              </span>
            </div>

            <div className="flex items-center gap-2 text-xs text-[#86868B]">
              <Clock className="w-3.5 h-3.5" />
              <span>Est. Study Time: 85 min</span>
            </div>
          </div>

          <div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#1D1D1F]">
              Application of Derivatives
            </h1>
            <p className="text-lg sm:text-xl font-medium text-[#6E6E73] mt-1.5 font-nepali">
              डेरिभेटिभका अनुप्रयोगहरू (कैलकुलस)
            </p>
          </div>

          <p className="text-sm sm:text-base text-[#424245] max-w-4xl leading-relaxed">
            Master differential analysis: monotonicity, critical stationary points, local and absolute extrema via first and second derivative tests, concavity and points of inflection, and applied geometric and physical optimization models.
          </p>

          {/* Quick Curriculum Overview Badges */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
            <div className="rounded-2xl bg-[#F5F5F7] p-3.5 border border-[#E5E5EA]/70">
              <span className="text-[11px] font-semibold text-[#86868B] block">Source Exercise</span>
              <span className="text-base sm:text-lg font-bold text-[#1D1D1F]">Exercise 17.1</span>
              <span className="text-[11px] text-emerald-700 block font-medium">All 35 Problems Complete</span>
            </div>
            <div className="rounded-2xl bg-[#F5F5F7] p-3.5 border border-[#E5E5EA]/70">
              <span className="text-[11px] font-semibold text-[#86868B] block">Representative Models</span>
              <span className="text-base sm:text-lg font-bold text-[#1D1D1F]">6 Worked Models</span>
              <span className="text-[11px] text-emerald-700 block font-medium">Algorithmic Step-by-Step</span>
            </div>
            <div className="rounded-2xl bg-[#F5F5F7] p-3.5 border border-[#E5E5EA]/70">
              <span className="text-[11px] font-semibold text-[#86868B] block">Curriculum Scope</span>
              <span className="text-base sm:text-lg font-bold text-[#1D1D1F]">NEB Grade 11</span>
              <span className="text-[11px] text-emerald-700 block font-medium">Calculus & Optimization</span>
            </div>
            <div className="rounded-2xl bg-[#F5F5F7] p-3.5 border border-[#E5E5EA]/70">
              <span className="text-[11px] font-semibold text-[#86868B] block">Practice Items</span>
              <span className="text-base sm:text-lg font-bold text-[#1D1D1F]">Practice + board questions</span>
              <span className="text-[11px] text-emerald-700 block font-medium">Interactive Self-Check</span>
            </div>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* MODULE 1: NOTES & CONCEPTS */}
        {/* ========================================================================= */}
        <section id="section-notes" className="scroll-mt-28 space-y-6">
          <div className="flex items-center justify-between gap-3 border-b border-[#E5E5EA] pb-3">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-xl bg-emerald-50 text-emerald-800 border border-emerald-200">
                <BookOpen className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-2xl font-bold tracking-tight text-[#1D1D1F]">Notes & Theoretical Foundations</h2>
                <p className="text-xs sm:text-sm text-[#86868B]">Comprehensive Grade 11 Calculus Notes with Visual Models</p>
              </div>
            </div>
            <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-[#F5F5F7] text-[#1D1D1F] border border-[#E5E5EA]">
              5 Comprehensive Sections
            </span>
          </div>

          {/* Interactive Visualizations Row */}
          <div className="space-y-6">
            <MonotonicityVisualizer />
            <ConcavityVisualizer />
            <OptimizationVisualizer />
          </div>

          {/* Theoretical Notes Content Cards */}
          <div className="grid grid-cols-1 gap-6">
            {MATH_CHAPTER17_NOTES.map((section) => (
              <div
                key={section.id}
                className="rounded-2xl border border-[#E5E5EA] bg-white p-6 sm:p-8 shadow-xs space-y-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E5E5EA] pb-3">
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-lg bg-[#1D1D1F] text-white text-xs font-bold font-mono">
                      {section.number}
                    </span>
                    <h3 className="text-lg sm:text-xl font-bold text-[#1D1D1F]">
                      {section.title}
                    </h3>
                  </div>
                </div>

                {/* Learning Outcomes */}
                <div className="rounded-xl bg-[#F5F5F7] p-3.5 space-y-1.5 border border-[#E5E5EA]">
                  <span className="text-xs font-bold text-[#1D1D1F] uppercase tracking-wider block">
                    Core Learning Objectives:
                  </span>
                  <ul className="text-xs text-[#424245] space-y-1 list-disc list-inside">
                    {section.learningOutcomes.map((lo, idx) => (
                      <li key={idx}><span className="text-[#1D1D1F]">{lo}</span></li>
                    ))}
                  </ul>
                </div>

                {/* Section Body */}
                <div className="text-sm sm:text-base text-[#1D1D1F] leading-relaxed pt-2">
                  <MathRenderer content={section.content} />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ========================================================================= */}
        {/* MODULE 2: TEXTBOOK EXERCISES (EXERCISE 17.1 — ALL 35 PROBLEMS) */}
        {/* ========================================================================= */}
        <section id="section-exercises" className="scroll-mt-28 space-y-6">
          <div className="flex items-center justify-between gap-3 border-b border-[#E5E5EA] pb-3">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-xl bg-sky-50 text-sky-800 border border-sky-200">
                <BookCheck className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-2xl font-bold tracking-tight text-[#1D1D1F]">Textbook Exercises</h2>
                <p className="text-xs sm:text-sm text-[#86868B]">Complete Step-by-Step Solutions for Exercise 17.1</p>
              </div>
            </div>
            <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-sky-100 text-sky-900 border border-sky-300">
              Exercise 17.1 (35 Problems)
            </span>
          </div>

          {/* Exercise Filter & Search Header */}
          <div className="rounded-2xl border border-[#E5E5EA] bg-white p-5 space-y-4 shadow-xs">
            {/* Instant Search Bar & Batch Toggles */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
              <div className="relative flex-1">
                <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#86868B]" />
                <input
                  type="text"
                  placeholder="Search questions by formula, e.g. 'Norman window', 'perimeter', 'critical points', 'concave'..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-[#E5E5EA] bg-[#F5F5F7] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0071E3]/20 text-sm text-[#1D1D1F]"
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between text-xs text-[#86868B] pt-1 border-t border-[#E5E5EA]">
              <span>Showing {filteredExerciseQuestions.length} of {MATH_CHAPTER17_EXERCISE_17_1.length} textbook questions</span>
              <span>Source: Textbook p. 452 • Sukunda Manual pp. 332–342</span>
            </div>
          </div>

          {/* Exercise Questions List — Textbook Flow (No Question/Solution Cards, Always Visible) */}
          <div className="divide-y divide-[#E5E5EA]">
            {filteredExerciseQuestions.map((q) => (
              <article
                key={q.id}
                className="py-6 space-y-4"
              >
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-sm font-bold text-[#1D1D1F]">
                    Question {q.questionNumber}{q.subQuestionNumber || ''}
                  </span>
                  <span className="text-xs px-2 py-0.5 rounded bg-[#F5F5F7] text-[#424245] font-medium">
                    {q.method}
                  </span>
                </div>

                {/* Question Statement */}
                <div className="text-[16px] sm:text-[17px] font-semibold text-[#1D1D1F] leading-relaxed">
                  <MathRenderer content={q.prompt} />
                </div>

                {/* Always-visible Stepwise Textbook Solution */}
                <MathSolutionLayout
                  steps={q.steps}
                  figure={<MathChapter17QuestionFigure questionId={q.id} />}
                  finalAnswer={q.finalAnswer}
                  formatBoxedAnswer={formatBoxedAnswer}
                />
              </article>
            ))}
          </div>
        </section>

        {/* ========================================================================= */}
        {/* MODULE 3: SOLVED METHODOLOGY EXAMPLES */}
        {/* ========================================================================= */}
        <section id="section-worked" className="scroll-mt-28 space-y-6">
          <div className="flex items-center justify-between gap-3 border-b border-[#E5E5EA] pb-3">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-xl bg-purple-50 text-purple-800 border border-purple-200">
                <Calculator className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-2xl font-bold tracking-tight text-[#1D1D1F]">Solved Methodology Examples</h2>
                <p className="text-xs sm:text-sm text-[#86868B]">Step-by-Step Mathematical Solutions for Essential Problem Types</p>
              </div>
            </div>
            <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-purple-100 text-purple-900 border border-purple-300">
              6 Core Archetypes
            </span>
          </div>

          <div className="grid grid-cols-1 gap-6">
            {MATH_CHAPTER17_WORKED_EXAMPLES.map((ex) => (
              <article
                key={ex.id}
                className="rounded-2xl border border-[#E5E5EA] bg-white p-6 sm:p-7 shadow-xs space-y-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E5E5EA] pb-3">
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-lg bg-purple-700 text-white text-xs font-bold font-mono">
                      Worked Example {ex.exampleNumber}
                    </span>
                    <h3 className="font-bold text-base sm:text-lg text-[#1D1D1F]">{ex.title}</h3>
                  </div>
                  <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-purple-50 text-purple-800 border border-purple-200">
                    {ex.concept}
                  </span>
                </div>

                <div className="text-[15px] sm:text-base font-semibold text-[#1D1D1F] bg-[#F5F5F7] p-4 rounded-xl border border-[#E5E5EA]">
                  <MathRenderer content={ex.problem} />
                </div>

                <MathSolutionLayout
                  steps={ex.steps}
                  figure={<MathChapter17QuestionFigure questionId={ex.id} />}
                  finalAnswer={ex.finalAnswer}
                  formatBoxedAnswer={formatBoxedAnswer}
                />
              </article>
            ))}
          </div>
        </section>

        {/* ========================================================================= */}
        {/* MODULE 4: INTERACTIVE MCQS (24 SOURCE QUESTIONS) */}
        {/* ========================================================================= */}
        <section id="section-mcqs" className="scroll-mt-20"><SchoolLessonMcqs chapterId="g11-mat-text-c17" previewItem={previewItem} /></section>

        {/* ========================================================================= */}
        {/* MODULE 5: IMPORTANT BOARD QUESTIONS */}
        {/* ========================================================================= */}
        <section id="section-important" className="scroll-mt-28 space-y-6">
          <div className="flex items-center justify-between gap-3 border-b border-[#E5E5EA] pb-3">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-xl bg-amber-50 text-amber-800 border border-amber-200">
                <Star className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-2xl font-bold tracking-tight text-[#1D1D1F]">Important Board Questions</h2>
                <p className="text-xs sm:text-sm text-[#86868B]">Curated High-Yield Analytical & Derivation Problems</p>
              </div>
            </div>
            <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-amber-100 text-amber-900 border border-amber-300">
              8 Selected Questions
            </span>
          </div>

          <div className="grid grid-cols-1 gap-6">
            {MATH_CHAPTER17_IMPORTANT_QUESTIONS.map((item) => (
              <article
                key={item.id}
                className="rounded-2xl border border-[#E5E5EA] bg-white p-6 sm:p-7 shadow-xs space-y-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E5E5EA] pb-3">
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-lg bg-amber-700 text-white text-xs font-bold font-mono">
                      Board Question {item.number}
                    </span>
                    <h3 className="font-bold text-base sm:text-lg text-[#1D1D1F]">{item.title}</h3>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 border border-slate-200 capitalize">
                      {item.type.replace('_', ' ')}
                    </span>
                    <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-amber-100 text-amber-900 border border-amber-300">
                      {item.marks} Marks
                    </span>
                  </div>
                </div>

                <div className="text-[15px] sm:text-base font-semibold text-[#1D1D1F] bg-[#F5F5F7] p-4 rounded-xl border border-[#E5E5EA]">
                  <MathRenderer content={item.question} />
                </div>

                <div className="pt-2 space-y-3">
                  <div className="text-sm font-bold text-slate-800">
                    Solution
                  </div>

                  <div className="text-[15px] sm:text-base text-[#1D1D1F] leading-relaxed math-solution-area">
                    <MathRenderer content={item.solution} />
                  </div>

                  <div className="mt-3 p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-600 flex items-center justify-between">
                    <span className="font-semibold">NEB Examination Focus:</span>
                    <span className="font-medium text-slate-800">{item.nebRelevance}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
