'use client';

import React, { useState, useMemo, useEffect, useRef } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  BookOpen,
  Calculator,
  CheckCircle2,
  Sparkles,
  Search,
  RotateCcw,
  Check,
  X,
  ChevronDown,
  ChevronUp,
  Clock,
  Award,
  BookCheck,
  Star,
  AlertCircle
} from 'lucide-react';
import {
  MATH_CHAPTER17_METADATA,
  MATH_CHAPTER17_NOTES,
  MATH_CHAPTER17_WORKED_EXAMPLES,
  MATH_CHAPTER17_EXERCISE_17_1,
  MATH_CHAPTER17_MCQS,
  MATH_CHAPTER17_IMPORTANT_QUESTIONS,
  MathChapter17Module,
  MathChapter17QuestionItem,
  MathChapter17McqItem
} from '../../shared/data/grade11MathChapter17Learning';
import { MathRenderer } from './MathRenderer';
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
  const trimmed = ans.trim();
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
    countBadge: `${MATH_CHAPTER17_METADATA.totalMcqs} MCQs`
  },
  {
    id: 'important',
    label: 'Important Questions',
    icon: Star,
    countBadge: `${MATH_CHAPTER17_METADATA.totalImportantQuestions} Board Qs`
  }
];

export function MathChapter17Hub() {
  const [activeSection, setActiveSection] = useState<MathChapter17Module>('notes');
  const [mcqCategoryFilter, setMcqCategoryFilter] = useState<'all' | 'monotonicity' | 'extrema' | 'concavity' | 'optimization'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedQuestions, setExpandedQuestions] = useState<Record<string, boolean>>({});
  const [userMcqAnswers, setUserMcqAnswers] = useState<Record<string, 'A' | 'B' | 'C' | 'D'>>({});
  const [showMcqResults, setShowMcqResults] = useState<Record<string, boolean>>({});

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
  const filteredMcqs = useMemo(() => {
    if (mcqCategoryFilter === 'all') return MATH_CHAPTER17_MCQS;
    return MATH_CHAPTER17_MCQS.filter((m) => m.category === mcqCategoryFilter);
  }, [mcqCategoryFilter]);

  // MCQ Stats
  const mcqScore = useMemo(() => {
    let correct = 0;
    let attempted = 0;
    filteredMcqs.forEach((m) => {
      if (userMcqAnswers[m.id]) {
        attempted++;
        if (userMcqAnswers[m.id] === m.correctOptionKey) {
          correct++;
        }
      }
    });
    return { correct, attempted, total: filteredMcqs.length };
  }, [filteredMcqs, userMcqAnswers]);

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

  const handleSelectOption = (mcqId: string, optionKey: 'A' | 'B' | 'C' | 'D') => {
    setUserMcqAnswers((prev) => ({ ...prev, [mcqId]: optionKey }));
    setShowMcqResults((prev) => ({ ...prev, [mcqId]: true }));
  };

  const resetAllMcqs = () => {
    setUserMcqAnswers({});
    setShowMcqResults({});
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] pb-24 text-[#1D1D1F]">
      {/* Top Header & Breadcrumb (Normal page flow - scrolls away, NOT permanently sticky) */}
      <header className="border-b border-[#E5E5EA] bg-white/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex items-center justify-between gap-3">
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
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex items-center justify-between gap-2 overflow-x-auto no-scrollbar">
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
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 space-y-10">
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
              <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-sky-50 text-sky-800 border border-sky-200">
                100% Textbook Verified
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
              <span className="text-[11px] font-semibold text-[#86868B] block">Curriculum Authority</span>
              <span className="text-base sm:text-lg font-bold text-[#1D1D1F]">Sukunda Manual</span>
              <span className="text-[11px] text-emerald-700 block font-medium">Pages 332–342 Audited</span>
            </div>
            <div className="rounded-2xl bg-[#F5F5F7] p-3.5 border border-[#E5E5EA]/70">
              <span className="text-[11px] font-semibold text-[#86868B] block">Practice Items</span>
              <span className="text-base sm:text-lg font-bold text-[#1D1D1F]">24 MCQs + 8 Board Qs</span>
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

              <div className="flex items-center gap-2 shrink-0">
                <button
                  onClick={expandAllFiltered}
                  className="px-3.5 py-2 rounded-xl bg-[#F5F5F7] hover:bg-[#E5E5EA] text-xs font-semibold text-[#1D1D1F] border border-[#E5E5EA] transition-colors cursor-pointer"
                >
                  Expand All
                </button>
                <button
                  onClick={collapseAllFiltered}
                  className="px-3.5 py-2 rounded-xl bg-[#F5F5F7] hover:bg-[#E5E5EA] text-xs font-semibold text-[#1D1D1F] border border-[#E5E5EA] transition-colors cursor-pointer"
                >
                  Collapse All
                </button>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between text-xs text-[#86868B] pt-1 border-t border-[#E5E5EA]">
              <span>Showing {filteredExerciseQuestions.length} of {MATH_CHAPTER17_EXERCISE_17_1.length} textbook questions</span>
              <span>Source: Textbook p. 452 • Sukunda Manual pp. 332–342</span>
            </div>
          </div>

          {/* Exercise Questions List — ONE QUESTION = ONE QUESTION CONTAINER */}
          <div className="space-y-5">
            {filteredExerciseQuestions.map((q) => {
              const isExpanded = expandedQuestions[q.id] !== false; // default expanded
              return (
                <article
                  key={q.id}
                  className="rounded-2xl border border-[#E5E5EA] bg-white p-6 sm:p-7 shadow-xs space-y-4"
                >
                  {/* Question Header & Toggle Button */}
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="px-3 py-1 rounded-full bg-[#1D1D1F] text-white text-xs font-bold font-mono">
                        Question {q.questionNumber}{q.subQuestionNumber || ''}
                      </span>
                      <span className="text-xs px-2.5 py-0.5 rounded-full bg-[#F5F5F7] text-[#424245] font-medium border border-[#E5E5EA]">
                        {q.method}
                      </span>
                    </div>

                    <button
                      onClick={() => toggleQuestion(q.id)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0071E3] hover:underline cursor-pointer"
                    >
                      <span>{isExpanded ? 'Hide Solution' : 'Show Solution'}</span>
                      {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                    </button>
                  </div>

                  {/* Question Statement */}
                  <div className="text-[16px] sm:text-[17px] font-semibold text-[#1D1D1F] leading-relaxed pt-0.5">
                    <MathRenderer content={q.prompt} />
                  </div>

                  {/* Connected Solution Area (Inside the Same Container) */}
                  {isExpanded && (
                    <div className="pt-3 border-t border-slate-100 space-y-4 animate-fadeIn">
                      <div className="text-sm font-bold text-slate-800">
                        Solution:
                      </div>

                      {/* Continuous mathematical working, line by line */}
                      <div className="space-y-3 text-[15px] sm:text-base text-[#1D1D1F] leading-relaxed">
                        {q.steps.map((step, sIdx) => (
                          <div key={sIdx} className="solution-step">
                            <MathRenderer content={step} />
                          </div>
                        ))}
                      </div>

                      {/* Clearly Identified Final Answer Area */}
                      <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-3 bg-emerald-50/70 border border-emerald-200/60 rounded-xl px-4 py-3">
                        <span className="text-xs font-bold uppercase tracking-wider text-emerald-800">
                          Answer:
                        </span>
                        <div className="text-emerald-950 font-bold text-base sm:text-lg">
                          <MathRenderer content={formatBoxedAnswer(q.finalAnswer)} />
                        </div>
                      </div>

                      {/* Verified Editorial / Source Discrepancy Note */}
                      {q.verifiedNotes && (
                        <div className="p-3.5 rounded-xl bg-amber-50/80 border border-amber-200/80 text-xs text-amber-900 flex items-start gap-2.5">
                          <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                          <div>
                            <span className="font-bold block">Source Verification & Editorial Audit:</span>
                            <span>{q.verifiedNotes}</span>
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </article>
              );
            })}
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

                <div className="pt-2 space-y-3">
                  <div className="text-sm font-bold text-slate-800">
                    Solution:
                  </div>

                  <div className="space-y-3 text-[15px] sm:text-base text-[#1D1D1F] leading-relaxed">
                    {ex.steps.map((step, idx) => (
                      <div key={idx} className="solution-step">
                        <MathRenderer content={step} />
                      </div>
                    ))}
                  </div>

                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-3 bg-purple-50/70 border border-purple-200/60 rounded-xl px-4 py-3">
                    <span className="text-xs font-bold uppercase tracking-wider text-purple-900">
                      Answer:
                    </span>
                    <div className="text-purple-950 font-bold text-base sm:text-lg">
                      <MathRenderer content={formatBoxedAnswer(ex.finalAnswer)} />
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* ========================================================================= */}
        {/* MODULE 4: INTERACTIVE MCQS (24 SOURCE QUESTIONS) */}
        {/* ========================================================================= */}
        <section id="section-mcqs" className="scroll-mt-28 space-y-6">
          <div className="flex items-center justify-between gap-3 border-b border-[#E5E5EA] pb-3">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-xl bg-amber-50 text-amber-800 border border-amber-200">
                <Award className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-2xl font-bold tracking-tight text-[#1D1D1F]">Interactive Multiple-Choice Questions</h2>
                <p className="text-xs sm:text-sm text-[#86868B]">Source Textbook Manual MCQs (pp. 340–342) with Explanations</p>
              </div>
            </div>
            <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-amber-100 text-amber-900 border border-amber-300">
              24 MCQs
            </span>
          </div>

          {/* Category Filter & Score Card */}
          <div className="rounded-2xl border border-[#E5E5EA] bg-white p-5 space-y-4 shadow-xs">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-1.5">
                {(['all', 'monotonicity', 'extrema', 'concavity', 'optimization'] as const).map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setMcqCategoryFilter(cat)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-semibold cursor-pointer transition-colors capitalize ${
                      mcqCategoryFilter === cat
                        ? 'bg-[#1D1D1F] text-white shadow-xs'
                        : 'bg-[#F5F5F7] text-[#424245] hover:bg-[#E5E5EA]'
                    }`}
                  >
                    {cat === 'all' ? 'All Questions (24)' : cat}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-3">
                <div className="text-xs font-semibold text-slate-700 bg-amber-50 border border-amber-200 px-3 py-1.5 rounded-xl">
                  Score: <span className="font-bold text-amber-900">{mcqScore.correct}</span> / {mcqScore.attempted} attempted
                </div>
                <button
                  onClick={resetAllMcqs}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#F5F5F7] hover:bg-[#E5E5EA] text-xs font-semibold text-[#1D1D1F] transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset</span>
                </button>
              </div>
            </div>
          </div>

          {/* MCQs List */}
          <div className="grid grid-cols-1 gap-5">
            {filteredMcqs.map((mcq) => {
              const selectedOption = userMcqAnswers[mcq.id];
              const isSubmitted = showMcqResults[mcq.id];
              const isCorrect = selectedOption === mcq.correctOptionKey;

              return (
                <div
                  key={mcq.id}
                  className="rounded-2xl border border-[#E5E5EA] bg-white p-6 shadow-xs space-y-4"
                >
                  <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-2.5">
                    <span className="px-2.5 py-0.5 rounded-full bg-slate-900 text-white text-xs font-bold font-mono">
                      MCQ {mcq.questionNumber}
                    </span>
                    <span className="text-[11px] font-semibold px-2 py-0.5 rounded-md bg-slate-100 text-slate-600 capitalize">
                      {mcq.category}
                    </span>
                  </div>

                  <div className="text-sm sm:text-base font-semibold text-[#1D1D1F] leading-relaxed">
                    <MathRenderer content={mcq.questionText} />
                  </div>

                  {/* Options Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                    {mcq.options.map((opt) => {
                      const isOptionSelected = selectedOption === opt.key;
                      const isOptionCorrect = opt.key === mcq.correctOptionKey;

                      let btnStyle = 'border-[#E5E5EA] bg-[#F5F5F7] hover:bg-slate-100 text-[#1D1D1F]';
                      if (isSubmitted) {
                        if (isOptionCorrect) {
                          btnStyle = 'border-emerald-500 bg-emerald-50 text-emerald-900 font-semibold';
                        } else if (isOptionSelected) {
                          btnStyle = 'border-rose-400 bg-rose-50 text-rose-900';
                        } else {
                          btnStyle = 'border-slate-200 bg-slate-50 text-slate-400 opacity-60';
                        }
                      } else if (isOptionSelected) {
                        btnStyle = 'border-sky-500 bg-sky-50 text-sky-900 font-semibold';
                      }

                      return (
                        <button
                          key={opt.key}
                          onClick={() => handleSelectOption(mcq.id, opt.key)}
                          className={`text-left p-3 rounded-xl border text-xs sm:text-sm transition-all flex items-start gap-2.5 cursor-pointer ${btnStyle}`}
                        >
                          <span className={`w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold shrink-0 mt-0.5 ${
                            isSubmitted && isOptionCorrect
                              ? 'bg-emerald-600 text-white'
                              : isSubmitted && isOptionSelected
                              ? 'bg-rose-600 text-white'
                              : 'bg-white border border-slate-300 text-slate-700'
                          }`}>
                            {opt.key}
                          </span>
                          <span className="flex-1">
                            <MathRenderer content={opt.text} inline />
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Feedback and Explanation */}
                  {isSubmitted && (
                    <div className={`p-4 rounded-xl border space-y-2 animate-fadeIn ${
                      isCorrect ? 'bg-emerald-50/70 border-emerald-200 text-emerald-950' : 'bg-rose-50/70 border-rose-200 text-rose-950'
                    }`}>
                      <div className="flex items-center gap-2">
                        {isCorrect ? (
                          <>
                            <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                            <span className="text-xs font-bold text-emerald-900">Correct! Well done.</span>
                          </>
                        ) : (
                          <>
                            <X className="w-4 h-4 text-rose-600 shrink-0" />
                            <span className="text-xs font-bold text-rose-900">
                              Incorrect. The correct option is ({mcq.correctOptionKey}).
                            </span>
                          </>
                        )}
                      </div>
                      <div className="text-xs leading-relaxed pt-1 border-t border-slate-200/50">
                        <span className="font-semibold block mb-0.5">Explanation:</span>
                        <MathRenderer content={mcq.explanation} />
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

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
                    Comprehensive Solution:
                  </div>

                  <div className="text-[15px] sm:text-base text-[#1D1D1F] leading-relaxed">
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
