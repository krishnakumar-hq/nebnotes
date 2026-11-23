'use client';

import React, { useState, useMemo, useEffect, useRef } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  BookOpen,
  Calculator,
  CheckCircle2,
  HelpCircle,
  Sparkles,
  Search,
  RotateCcw,
  Check,
  X,
  ChevronDown,
  ChevronUp,
  FileText,
  Clock,
  Layers,
  Award,
  BookCheck,
  Star,
  Activity,
  Sliders,
  AlertCircle
} from 'lucide-react';
import {
  MATH_CHAPTER15_METADATA,
  MATH_CHAPTER15_NOTES,
  MATH_CHAPTER15_WORKED_EXAMPLES,
  MATH_CHAPTER15_EXERCISE_15_1,
  MATH_CHAPTER15_EXERCISE_15_2,
  MATH_CHAPTER15_EXERCISE_15_3,
  MATH_CHAPTER15_MCQS,
  MATH_CHAPTER15_IMPORTANT_QUESTIONS,
  MathChapter15Module,
  MathChapter15QuestionItem,
  MathChapter15McqItem
} from '../../shared/data/grade11MathChapter15Learning';
import { MathRenderer } from './MathRenderer';
import { Breadcrumb } from './Breadcrumb';
import { BookmarkButton } from './BookmarkButton';
import { ChapterProgressTracker } from './ChapterProgressTracker';
import {
  LimitApproachVisualizer,
  DiscontinuityTypesVisualizer,
  SqueezeTheoremVisualizer
} from './MathChapter15Visuals';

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
    // If it contains descriptive sentences or punctuation, leave clean inline
    if (inner.includes('.') || inner.includes('has a removable') || inner.includes('continuous')) {
      return trimmed;
    }
    return `$\\boxed{${inner}}$`;
  }
  // If formula without delimiters e.g. x = 2
  if (/^[a-zA-Z0-9\\+\\-\\*/()= _.,]+$/.test(trimmed) && trimmed.length < 40 && !trimmed.includes('.')) {
    return `$\\boxed{${trimmed}}$`;
  }
  return trimmed;
}

// Exact required order:
// 1. Notes & Concepts
// 2. Textbook Exercises
// 3. Solved Examples
// 4. Interactive MCQs
// 5. Important Questions
const MODULES: { id: MathChapter15Module; label: string; icon: React.ElementType; desc: string; countBadge: string }[] = [
  {
    id: 'notes',
    label: 'Notes & Concepts',
    icon: BookOpen,
    desc: 'Four core theoretical sections, theorems, squeeze theorem, and interactive limit/continuity models.',
    countBadge: '4 Sections'
  },
  {
    id: 'exercises',
    label: 'Textbook Exercises',
    icon: BookCheck,
    desc: 'All 81 questions across Exercises 15.1, 15.2, and 15.3 faithfully preserved with continuous solutions.',
    countBadge: `${MATH_CHAPTER15_METADATA.totalExerciseProblems} Problems`
  },
  {
    id: 'worked',
    label: 'Solved Examples',
    icon: Calculator,
    desc: 'Representative step-by-step worked model examples across algebraic, trigonometric, and continuity problems.',
    countBadge: `${MATH_CHAPTER15_METADATA.totalWorkedExamples} Examples`
  },
  {
    id: 'mcqs',
    label: 'Interactive MCQs',
    icon: Award,
    desc: '36 interactive multiple-choice questions with instant scoring, feedback, and mathematical hints.',
    countBadge: `${MATH_CHAPTER15_METADATA.totalMcqs} MCQs`
  },
  {
    id: 'important',
    label: 'Important Questions',
    icon: Star,
    desc: 'High-yield NEB exam questions, geometric proofs, and analytical distinction tables.',
    countBadge: `${MATH_CHAPTER15_METADATA.totalImportantQuestions} Board Qs`
  }
];

export function MathChapter15Hub() {
  const [activeSection, setActiveSection] = useState<MathChapter15Module>('notes');
  // Exercise 15.1 opened by default
  const [exerciseFilter, setExerciseFilter] = useState<'15.1' | '15.2' | '15.3' | 'all'>('15.1');
  const [mcqCategoryFilter, setMcqCategoryFilter] = useState<'all' | 'algebraic' | 'non_algebraic' | 'continuity'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedQuestions, setExpandedQuestions] = useState<Record<string, boolean>>({});
  const [userMcqAnswers, setUserMcqAnswers] = useState<Record<string, 'A' | 'B' | 'C' | 'D'>>({});
  const [showMcqResults, setShowMcqResults] = useState<Record<string, boolean>>({});
  const isClickScrolling = useRef(false);

  // Combine all exercise questions for filtering
  const allExerciseQuestions = useMemo(() => [
    ...MATH_CHAPTER15_EXERCISE_15_1,
    ...MATH_CHAPTER15_EXERCISE_15_2,
    ...MATH_CHAPTER15_EXERCISE_15_3
  ], []);

  // Filtered exercise questions based on exercise tab and search
  const filteredExerciseQuestions = useMemo(() => {
    return allExerciseQuestions.filter((q) => {
      if (exerciseFilter !== 'all' && q.exerciseNumber !== exerciseFilter) return false;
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
  }, [allExerciseQuestions, exerciseFilter, searchQuery]);

  // Filtered MCQs
  const filteredMcqs = useMemo(() => {
    return MATH_CHAPTER15_MCQS.filter((mcq) => {
      if (mcqCategoryFilter !== 'all' && mcq.category !== mcqCategoryFilter) return false;
      return true;
    });
  }, [mcqCategoryFilter]);

  // Calculate MCQ score
  const mcqScore = useMemo(() => {
    let correct = 0;
    let attempted = 0;
    MATH_CHAPTER15_MCQS.forEach((mcq) => {
      const ans = userMcqAnswers[mcq.id];
      if (ans) {
        attempted++;
        if (ans === mcq.correctOptionKey) correct++;
      }
    });
    return { correct, attempted, total: MATH_CHAPTER15_MCQS.length };
  }, [userMcqAnswers]);

  // Natural scroll-spy tracking across sections without jumpy scroll disruptions
  useEffect(() => {
    const handleScroll = () => {
      if (isClickScrolling.current) return;
      const sectionIds: MathChapter15Module[] = ['notes', 'exercises', 'worked', 'mcqs', 'important'];
      const scrollPosition = window.scrollY + 200; // Offset for sticky header

      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const id = sectionIds[i];
        const el = document.getElementById(`section-${id}`);
        if (el) {
          const top = el.offsetTop;
          if (scrollPosition >= top) {
            setActiveSection(id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: MathChapter15Module) => {
    setActiveSection(id);
    isClickScrolling.current = true;
    const el = document.getElementById(`section-${id}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    setTimeout(() => {
      isClickScrolling.current = false;
    }, 850);
  };

  const toggleQuestion = (id: string) => {
    setExpandedQuestions((prev) => ({ ...prev, [id]: !prev[id] }));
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
      {/* Sticky Top Navigation & Breadcrumb */}
      <div className="sticky top-14 sm:top-16 z-30 bg-white/90 backdrop-blur-md border-b border-[#E5E5EA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 overflow-x-auto min-w-0">
            <Link
              href="/subjects/g11-sci-math"
              className="shrink-0 inline-flex items-center gap-1.5 text-xs font-semibold text-[#0071E3] hover:underline"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Back to Mathematics</span>
              <span className="sm:hidden">Math</span>
            </Link>

            <span className="text-[#C7C7CC] shrink-0 hidden sm:inline">•</span>

            <Breadcrumb
              items={[
                { label: 'Grade 11 Subjects', href: '/grades/11' },
                { label: 'Mathematics', href: '/subjects/g11-sci-math' },
                { label: 'Calculus', href: '/subjects/g11-sci-math' },
                { label: 'Lesson 15: Limits and Continuity' }
              ]}
            />
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <BookmarkButton
              resourceId="g11-mat-text-c15"
              resourceType="notes"
              title="Grade 11 Mathematics - Limits and Continuity"
              subjectId="g11-sci-math"
              chapterId="g11-mat-text-c15"
            />
            <ChapterProgressTracker chapterId="g11-mat-text-c15" subjectId="g11-sci-math" />
          </div>
        </div>
      </div>

      {/* Main Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-10">
        {/* Lesson Master Header Card */}
        <header className="rounded-3xl border border-[#E5E5EA] bg-white p-7 sm:p-9 shadow-apple-card relative overflow-hidden space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-bold px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 uppercase tracking-wider">
                Unit 6: Calculus • Lesson 15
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
              <span>Est. Study Time: 70 min</span>
            </div>
          </div>

          <div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#1D1D1F]">
              Limits and Continuity
            </h1>
            <p className="text-lg sm:text-xl font-medium text-[#6E6E73] mt-1.5 font-nepali">
              सीमा र निरन्तरता (कैलकुलस)
            </p>
          </div>

          <div className="text-[16px] sm:text-[17px] text-[#424245] leading-relaxed max-w-4xl pt-2 border-t border-[#E5E5EA]">
            <MathRenderer content="Master intuitive and formal limits, left-hand and right-hand limits, indeterminate forms ($\frac{0}{0}, \frac{\infty}{\infty}, \infty - \infty$), algebraic factorization, conjugate surd rationalization, fundamental trigonometric limits ($\lim_{\theta \to 0} \frac{\sin\theta}{\theta} = 1$), transcendental exponential/logarithmic limits, and complete piecewise continuity testing." />
          </div>

          {/* Quick Stats Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
            <div className="p-3 rounded-2xl bg-[#F5F5F7] border border-[#E5E5EA] text-center">
              <span className="text-xs font-semibold text-[#86868B] block">Exercises</span>
              <span className="text-xl sm:text-2xl font-bold text-[#1D1D1F] font-mono">3 Sets</span>
              <span className="text-[11px] text-[#6E6E73]">Ex 15.1, 15.2, 15.3</span>
            </div>
            <div className="p-3 rounded-2xl bg-[#F5F5F7] border border-[#E5E5EA] text-center">
              <span className="text-xs font-semibold text-[#86868B] block">Solved Problems</span>
              <span className="text-xl sm:text-2xl font-bold text-emerald-700 font-mono">81 Qs</span>
              <span className="text-[11px] text-[#6E6E73]">Every single subpart</span>
            </div>
            <div className="p-3 rounded-2xl bg-[#F5F5F7] border border-[#E5E5EA] text-center">
              <span className="text-xs font-semibold text-[#86868B] block">Interactive MCQs</span>
              <span className="text-xl sm:text-2xl font-bold text-sky-700 font-mono">36 MCQs</span>
              <span className="text-[11px] text-[#6E6E73]">Instant scoring</span>
            </div>
            <div className="p-3 rounded-2xl bg-[#F5F5F7] border border-[#E5E5EA] text-center">
              <span className="text-xs font-semibold text-[#86868B] block">Worked Examples</span>
              <span className="text-xl sm:text-2xl font-bold text-[#0071E3] font-mono">6 Models</span>
              <span className="text-[11px] text-[#6E6E73]">+ 8 Board Questions</span>
            </div>
          </div>
        </header>

        {/* Prominent Navigation Bar with Automatic Active-Section Tracking */}
        <nav
          aria-label="Lesson Sections Navigation"
          className="sticky top-28 sm:top-32 z-20 bg-white/95 backdrop-blur-md p-2 rounded-2xl border border-[#E5E5EA] shadow-apple-sm flex overflow-x-auto gap-2 no-scrollbar"
        >
          {MODULES.map((m) => {
            const Icon = m.icon;
            const isActive = activeSection === m.id;
            return (
              <button
                key={m.id}
                onClick={() => scrollToSection(m.id)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-[#1D1D1F] text-white shadow-apple-sm'
                    : 'bg-[#F5F5F7] hover:bg-[#E5E5EA] text-[#424245] border border-transparent'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-emerald-400' : 'text-[#86868B]'}`} />
                <span>{m.label}</span>
                <span className={`text-[10px] sm:text-[11px] px-2 py-0.5 rounded-full font-medium ${
                  isActive ? 'bg-white/20 text-white' : 'bg-white text-[#6E6E73] border border-[#E5E5EA]'
                }`}>
                  {m.countBadge}
                </span>
              </button>
            );
          })}
        </nav>

        {/* ========================================================================= */}
        {/* SECTION 1: NOTES & CONCEPTS (DEFAULT OPEN FIRST LEARNING SECTION)          */}
        {/* ========================================================================= */}
        <section id="section-notes" className="space-y-8 scroll-mt-44 sm:scroll-mt-48">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#E5E5EA] pb-3">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-800 bg-emerald-100 px-3 py-1 rounded-full border border-emerald-200">
                Core Chapter Theory
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#1D1D1F] tracking-tight mt-2 flex items-center gap-2.5">
                <BookOpen className="w-6 h-6 text-emerald-600" />
                Notes & Concepts
              </h2>
              <p className="text-sm text-[#6E6E73] mt-1">
                Rigorous definitions, limits existence theorem, trigonometric and exponential identities, and piecewise continuity criteria.
              </p>
            </div>
            <span className="text-xs font-semibold px-3 py-1 rounded-xl bg-white border border-[#E5E5EA] text-[#6E6E73] self-start sm:self-auto">
              4 Syllabus Sections
            </span>
          </div>

          {/* Structured Theory Sections */}
          <div className="space-y-6">
            {MATH_CHAPTER15_NOTES.map((sec) => (
              <article
                key={sec.id}
                className="rounded-3xl border border-[#E5E5EA] bg-white p-7 sm:p-9 shadow-apple-sm space-y-5"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E5E5EA] pb-4">
                  <div className="flex items-center gap-3">
                    <span className="w-9 h-9 rounded-xl bg-emerald-100 text-emerald-800 font-bold flex items-center justify-center text-sm font-mono">
                      {sec.number}
                    </span>
                    <div>
                      <h3 className="text-xl sm:text-2xl font-bold text-[#1D1D1F]">
                        {sec.title}
                      </h3>
                      <span className="text-xs text-[#86868B]">Class 11 Calculus Curriculum</span>
                    </div>
                  </div>
                </div>

                {/* Learning Outcomes Checklist */}
                <div className="p-4 rounded-2xl bg-[#F5F5F7] border border-[#E5E5EA] space-y-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#86868B] block">
                    Learning Outcomes & Syllabus Objectives
                  </span>
                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs text-[#424245]">
                    {sec.learningOutcomes.map((lo, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{lo}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Content with KaTeX Math Renderer */}
                <div className="text-[16px] sm:text-[17px] text-[#1D1D1F] leading-[1.85] space-y-4">
                  <MathRenderer content={sec.content} />
                </div>
              </article>
            ))}
          </div>

          {/* Interactive Visual Models & Simulations Showcase */}
          <div className="rounded-3xl border border-[#E5E5EA] bg-white p-7 sm:p-9 shadow-apple-sm space-y-6">
            <div className="border-b border-[#E5E5EA] pb-4">
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-800 bg-emerald-100 px-3 py-1 rounded-full inline-block mb-2">
                Interactive Learning Laboratory
              </span>
              <h3 className="text-xl sm:text-2xl font-bold text-[#1D1D1F] flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-emerald-600" />
                Interactive Limit & Continuity Simulations
              </h3>
              <p className="text-sm text-[#6E6E73] mt-1">
                Explore dynamic left-hand and right-hand limit approaches, jump/removable discontinuities, and squeeze theorem bounds interactively.
              </p>
            </div>

            <div className="space-y-6">
              <LimitApproachVisualizer />
              <DiscontinuityTypesVisualizer />
              <SqueezeTheoremVisualizer />
            </div>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* SECTION 2: TEXTBOOK EXERCISES (81 PROBLEMS)                                */}
        {/* ========================================================================= */}
        <section id="section-exercises" className="space-y-6 scroll-mt-44 sm:scroll-mt-48">
          {/* Prominent Header & Exercise Selector */}
          <div className="rounded-3xl border border-[#E5E5EA] bg-white p-6 sm:p-8 shadow-apple-sm space-y-5">
            <div className="border-b border-[#E5E5EA] pb-4">
              <span className="text-xs font-bold uppercase tracking-wider text-blue-700 bg-blue-50 px-3 py-1 rounded-full border border-blue-200 inline-block mb-2">
                Textbook Problem Bank
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#1D1D1F] tracking-tight flex items-center gap-2.5">
                <BookCheck className="w-7 h-7 text-[#0071E3]" />
                TEXTBOOK EXERCISES
              </h2>
              <p className="text-sm text-[#6E6E73] mt-1">
                All 81 exercises from Basic Mathematics Grade 11 (Sukunda Pustak Bhawan) with complete blackboard-style working.
              </p>
            </div>

            {/* Exercise Selector Buttons (Exercise 15.1 Opened by Default) */}
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-[#86868B]">
                  Select Exercise Set:
                </span>
                <span className="text-xs text-[#86868B]">
                  {exerciseFilter === 'all' ? 'Showing All 81 Problems' : `Showing Exercise ${exerciseFilter}`}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
                {[
                  {
                    key: '15.1',
                    title: 'Exercise 15.1',
                    subtitle: 'Algebraic Limits',
                    count: MATH_CHAPTER15_METADATA.exerciseSubparts['15.1']
                  },
                  {
                    key: '15.2',
                    title: 'Exercise 15.2',
                    subtitle: 'Trigonometric & Exp',
                    count: MATH_CHAPTER15_METADATA.exerciseSubparts['15.2']
                  },
                  {
                    key: '15.3',
                    title: 'Exercise 15.3',
                    subtitle: 'Continuity Testing',
                    count: MATH_CHAPTER15_METADATA.exerciseSubparts['15.3']
                  },
                  {
                    key: 'all',
                    title: 'All Exercises',
                    subtitle: 'Comprehensive View',
                    count: allExerciseQuestions.length
                  },
                ].map((tab) => {
                  const isSelected = exerciseFilter === tab.key;
                  return (
                    <button
                      key={tab.key}
                      onClick={() => setExerciseFilter(tab.key as any)}
                      className={`p-3.5 rounded-2xl text-left border transition-all cursor-pointer flex flex-col justify-between ${
                        isSelected
                          ? 'border-[#1D1D1F] bg-[#1D1D1F] text-white shadow-apple-sm'
                          : 'border-[#E5E5EA] bg-[#F5F5F7] hover:bg-[#E5E5EA] text-[#1D1D1F]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-1">
                        <span className="font-bold text-sm">{tab.title}</span>
                        <span className={`text-[11px] font-semibold px-2 py-0.5 rounded-full ${
                          isSelected ? 'bg-white/20 text-white' : 'bg-white text-[#6E6E73] border border-[#E5E5EA]'
                        }`}>
                          {tab.count} Qs
                        </span>
                      </div>
                      <span className={`text-xs mt-1 font-medium ${isSelected ? 'text-slate-300' : 'text-[#86868B]'}`}>
                        {tab.subtitle}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Instant Search Bar & Batch Toggles */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pt-3 border-t border-[#E5E5EA]">
              <div className="relative flex-1">
                <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#86868B]" />
                <input
                  type="text"
                  placeholder="Search questions by formula, e.g. 'sin x', 'double rationalization', 'k', 'Q28'..."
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

            <div className="flex flex-wrap items-center justify-between text-xs text-[#86868B] pt-1">
              <span>Showing {filteredExerciseQuestions.length} of {allExerciseQuestions.length} textbook questions</span>
              <span>Source: Textbook pp. 371, 379, 389 • Manual pp. 242–264</span>
            </div>
          </div>

          {/* Exercise Questions List with Blackboard/Notebook Solutions */}
          <div className="space-y-5">
            {filteredExerciseQuestions.map((q) => {
              const isExpanded = expandedQuestions[q.id] !== false; // default expanded
              return (
                <article
                  key={q.id}
                  className="rounded-2xl border border-[#E5E5EA] bg-white p-5 sm:p-7 shadow-apple-sm transition-all space-y-4"
                >
                  {/* Header Row */}
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5 flex-wrap">
                      <span className="px-3 py-1 rounded-full bg-[#1D1D1F] text-white text-xs font-bold font-mono">
                        Ex {q.exerciseNumber} • Question {q.questionNumber}{q.subQuestionNumber || ''}
                      </span>
                      <span className="text-xs px-2.5 py-0.5 rounded-full bg-[#F5F5F7] text-[#6E6E73] font-medium border border-[#E5E5EA]">
                        {q.method}
                      </span>
                      {q.indeterminateForm && (
                        <span className="text-xs px-2.5 py-0.5 rounded-full bg-rose-50 text-rose-800 font-medium border border-rose-200">
                          Form: ${q.indeterminateForm}$
                        </span>
                      )}
                    </div>

                    <button
                      onClick={() => toggleQuestion(q.id)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0071E3] hover:underline cursor-pointer"
                    >
                      <span>{isExpanded ? 'Hide Solution' : 'View Full Solution'}</span>
                      {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                    </button>
                  </div>

                  {/* Question Statement */}
                  <div className="p-4 rounded-xl bg-[#F5F5F7] border border-[#E5E5EA] text-base font-semibold text-[#1D1D1F] leading-relaxed">
                    <MathRenderer content={q.prompt} />
                  </div>

                  {/* One Unified Blackboard / Notebook-Style Solution Container */}
                  {isExpanded && (
                    <div className="pt-2 animate-fadeIn border-t border-[#E5E5EA]/70">
                      <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7 shadow-xs space-y-4">
                        <div className="flex items-center gap-2 pb-2.5 border-b border-slate-100 text-xs font-bold uppercase tracking-wider text-slate-600">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                          <span>Complete Mathematical Working:</span>
                        </div>

                        {/* Continuous solution lines (no fragmented cards) */}
                        <div className="space-y-3 text-[15px] sm:text-base text-slate-800 leading-relaxed font-sans">
                          {q.steps.map((step, sIdx) => (
                            <div key={sIdx} className="solution-line">
                              <MathRenderer content={step} />
                            </div>
                          ))}
                        </div>

                        {/* Clear Final Answer Presentation */}
                        <div className="mt-4 pt-3.5 border-t border-emerald-100 flex flex-wrap items-center justify-between gap-3 bg-emerald-50/80 rounded-xl px-4 py-3">
                          <span className="text-xs font-bold uppercase tracking-wider text-emerald-800">
                            Final Answer:
                          </span>
                          <div className="text-emerald-950 font-bold text-base sm:text-lg">
                            <MathRenderer content={formatBoxedAnswer(q.finalAnswer)} />
                          </div>
                        </div>

                        {/* Verified Editorial Notes */}
                        {q.verifiedNotes && (
                          <div className="mt-3 p-3.5 rounded-xl bg-amber-50 border border-amber-200/90 text-xs text-amber-900 flex items-start gap-2.5">
                            <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                            <div className="leading-relaxed">
                              <strong className="font-semibold text-amber-950">Source / Curriculum Note:</strong>{' '}
                              <MathRenderer content={q.verifiedNotes} inline />
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </article>
              );
            })}

            {filteredExerciseQuestions.length === 0 && (
              <div className="p-12 text-center rounded-3xl border border-[#E5E5EA] bg-white space-y-3">
                <p className="text-[#86868B] text-base">No questions found matching your filter &quot;{searchQuery}&quot;.</p>
                <button
                  onClick={() => { setSearchQuery(''); setExerciseFilter('15.1'); }}
                  className="px-4 py-2 rounded-xl bg-[#0071E3] text-white text-xs font-semibold cursor-pointer"
                >
                  Reset to Exercise 15.1
                </button>
              </div>
            )}
          </div>
        </section>

        {/* ========================================================================= */}
        {/* SECTION 3: SOLVED EXAMPLES (6 MODEL WORKED EXAMPLES)                       */}
        {/* ========================================================================= */}
        <section id="section-worked" className="space-y-6 scroll-mt-44 sm:scroll-mt-48">
          <div className="rounded-3xl border border-[#E5E5EA] bg-white p-6 sm:p-8 shadow-apple-sm space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-sky-800 bg-sky-100 px-3 py-1 rounded-full border border-sky-200 inline-block mb-1">
              Methodology Showcase
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1D1D1F] tracking-tight flex items-center gap-2.5">
              <Calculator className="w-7 h-7 text-sky-600" />
              Solved Examples
            </h2>
            <p className="text-sm text-[#6E6E73]">
              Representative worked examples illustrating core problem-solving paradigms: rationalization, infinite limits, trigonometric half-angle substitutions, exponential forms, and piecewise continuity.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6">
            {MATH_CHAPTER15_WORKED_EXAMPLES.map((we) => (
              <div
                key={we.id}
                className="rounded-3xl border border-[#E5E5EA] bg-white p-6 sm:p-8 shadow-apple-sm space-y-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E5E5EA] pb-3">
                  <div className="flex items-center gap-2.5">
                    <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">
                      Worked Example {we.exampleNumber}
                    </span>
                    <h3 className="text-base sm:text-lg font-bold text-[#1D1D1F]">
                      {we.title}
                    </h3>
                  </div>
                  <span className="text-xs px-2.5 py-0.5 rounded-full bg-[#F5F5F7] text-[#6E6E73] font-medium border border-[#E5E5EA]">
                    {we.concept}
                  </span>
                </div>

                {/* Problem statement */}
                <div className="p-4 rounded-2xl bg-[#F5F5F7] border border-[#E5E5EA] text-base font-semibold text-[#1D1D1F]">
                  <MathRenderer content={we.problem} />
                </div>

                {/* Unified solution container */}
                <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7 shadow-xs space-y-4">
                  <div className="flex items-center gap-2 pb-2.5 border-b border-slate-100 text-xs font-bold uppercase tracking-wider text-slate-600">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    <span>Step-by-Step Mathematical Solution:</span>
                  </div>

                  <div className="space-y-3 text-[15px] sm:text-base text-slate-800 leading-relaxed font-sans">
                    {we.steps.map((st, sIdx) => (
                      <div key={sIdx} className="solution-line">
                        <MathRenderer content={st} />
                      </div>
                    ))}
                  </div>

                  {/* Final answer badge */}
                  <div className="mt-4 pt-3.5 border-t border-emerald-100 flex flex-wrap items-center justify-between gap-3 bg-emerald-50/80 rounded-xl px-4 py-3">
                    <span className="text-xs font-bold uppercase tracking-wider text-emerald-800">
                      Final Evaluated Result:
                    </span>
                    <div className="text-emerald-950 font-bold text-base sm:text-lg">
                      <MathRenderer content={formatBoxedAnswer(we.finalAnswer)} />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ========================================================================= */}
        {/* SECTION 4: INTERACTIVE MCQS (36 QUESTIONS)                                */}
        {/* ========================================================================= */}
        <section id="section-mcqs" className="space-y-6 scroll-mt-44 sm:scroll-mt-48">
          {/* Score Banner & Filters */}
          <div className="rounded-3xl border border-[#E5E5EA] bg-white p-6 sm:p-8 shadow-apple-sm space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-sky-800 bg-sky-100 px-3 py-1 rounded-full border border-sky-200 inline-block mb-1">
                  Source Manual MCQs
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#1D1D1F] tracking-tight flex items-center gap-2.5 mt-1">
                  <Award className="w-7 h-7 text-emerald-600" />
                  Interactive MCQs
                </h2>
                <p className="text-sm text-[#6E6E73] mt-1">
                  Complete set of 36 Multiple Choice Questions from the Basic Mathematics Manual (Algebraic: 13, Non-Algebraic: 11, Continuity: 12) with instant scoring and hints.
                </p>
              </div>

              {/* Score Pill */}
              <div className="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 text-center shrink-0 min-w-[140px]">
                <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-700 block">Your Score</span>
                <span className="text-2xl font-bold text-emerald-950 font-mono">
                  {mcqScore.correct} / {mcqScore.total}
                </span>
                <span className="text-[10px] text-emerald-600 block mt-0.5">
                  {mcqScore.attempted} of {mcqScore.total} attempted
                </span>
              </div>
            </div>

            {/* Category Filter Pills & Reset */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#E5E5EA]">
              <div className="flex flex-wrap gap-2">
                {[
                  { key: 'all', label: `All MCQs (${MATH_CHAPTER15_MCQS.length})` },
                  { key: 'algebraic', label: 'Algebraic Limits (13)' },
                  { key: 'non_algebraic', label: 'Non-Algebraic (11)' },
                  { key: 'continuity', label: 'Continuity (12)' },
                ].map((cat) => (
                  <button
                    key={cat.key}
                    onClick={() => setMcqCategoryFilter(cat.key as any)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                      mcqCategoryFilter === cat.key
                        ? 'bg-[#1D1D1F] text-white shadow-sm'
                        : 'bg-[#F5F5F7] hover:bg-[#E5E5EA] text-[#424245] border border-[#E5E5EA]'
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>

              <button
                onClick={resetAllMcqs}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#86868B] hover:text-[#1D1D1F] transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset All MCQs</span>
              </button>
            </div>
          </div>

          {/* MCQs Grid */}
          <div className="grid grid-cols-1 gap-5">
            {filteredMcqs.map((mcq) => {
              const userChoice = userMcqAnswers[mcq.id];
              const isRevealed = showMcqResults[mcq.id];
              const isCorrect = userChoice === mcq.correctOptionKey;

              return (
                <div
                  key={mcq.id}
                  className="rounded-2xl border border-[#E5E5EA] bg-white p-5 sm:p-7 shadow-apple-sm space-y-4"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-[#F5F5F7] text-[#1D1D1F] font-mono border border-[#E5E5EA]">
                      MCQ {mcq.questionNumber} • {mcq.conceptTag}
                    </span>
                    {isRevealed && (
                      <span className={`inline-flex items-center gap-1 text-xs font-bold px-2.5 py-0.5 rounded-full ${
                        isCorrect ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'
                      }`}>
                        {isCorrect ? <Check className="w-3 h-3" /> : <X className="w-3 h-3" />}
                        {isCorrect ? 'Correct!' : 'Incorrect'}
                      </span>
                    )}
                  </div>

                  <p className="text-base font-semibold text-[#1D1D1F] leading-snug">
                    <MathRenderer content={mcq.questionText} />
                  </p>

                  {/* Options list */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {mcq.options.map((opt) => {
                      const isSelected = userChoice === opt.key;
                      const isTargetCorrect = opt.key === mcq.correctOptionKey;

                      let btnStyle = 'border-[#E5E5EA] bg-white hover:bg-[#F5F5F7] text-[#1D1D1F]';
                      if (isRevealed) {
                        if (isTargetCorrect) {
                          btnStyle = 'border-emerald-500 bg-emerald-50 text-emerald-950 ring-1 ring-emerald-500 font-semibold';
                        } else if (isSelected) {
                          btnStyle = 'border-rose-400 bg-rose-50 text-rose-950 font-semibold';
                        } else {
                          btnStyle = 'border-[#E5E5EA] bg-white text-[#86868B] opacity-60';
                        }
                      } else if (isSelected) {
                        btnStyle = 'border-[#0071E3] bg-sky-50 text-[#0071E3] font-semibold';
                      }

                      return (
                        <button
                          key={opt.key}
                          onClick={() => handleSelectOption(mcq.id, opt.key)}
                          className={`p-3.5 rounded-xl border text-left text-sm flex items-start gap-3 transition-all cursor-pointer ${btnStyle}`}
                        >
                          <span className="w-6 h-6 rounded-full bg-[#F5F5F7] flex items-center justify-center text-xs font-bold shrink-0">
                            {opt.key}
                          </span>
                          <span className="mt-0.5">
                            <MathRenderer content={opt.text} />
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Explanation Box */}
                  {isRevealed && (
                    <div className="p-3.5 rounded-xl bg-[#F5F5F7] border border-[#E5E5EA] text-xs text-[#424245] space-y-1 animate-fadeIn">
                      <span className="font-bold text-[#1D1D1F] block">Explanation & Hint:</span>
                      <MathRenderer content={mcq.explanation} />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* ========================================================================= */}
        {/* SECTION 5: IMPORTANT QUESTIONS (8 SUPPLEMENTARY BOARD QUESTIONS)          */}
        {/* ========================================================================= */}
        <section id="section-important" className="space-y-6 scroll-mt-44 sm:scroll-mt-48">
          <div className="rounded-3xl border border-[#E5E5EA] bg-white p-6 sm:p-8 shadow-apple-sm space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-800 bg-amber-100 px-3 py-1 rounded-full border border-amber-200 inline-block mb-1">
              Supplementary Preparation
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1D1D1F] tracking-tight flex items-center gap-2.5">
              <Star className="w-7 h-7 text-amber-500" />
              Important Questions
            </h2>
            <p className="text-sm text-[#6E6E73]">
              Frequently examined theoretical proofs, long derivations, piecewise continuity with multiple parameters, and analytical distinction tables curated specifically for NEB Board Examination readiness.
            </p>
          </div>

          <div className="space-y-6">
            {MATH_CHAPTER15_IMPORTANT_QUESTIONS.map((iq) => (
              <article
                key={iq.id}
                className="rounded-3xl border border-[#E5E5EA] bg-white p-6 sm:p-8 shadow-apple-sm space-y-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E5E5EA] pb-3">
                  <div className="flex items-center gap-2.5">
                    <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-bold font-mono">
                      Supplementary NEB #{iq.number}
                    </span>
                    <h3 className="text-base sm:text-lg font-bold text-[#1D1D1F]">
                      {iq.title}
                    </h3>
                  </div>
                  <span className="text-xs px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-800 font-bold border border-emerald-200">
                    {iq.marks} Marks
                  </span>
                </div>

                <div className="p-4 rounded-2xl bg-[#F5F5F7] border border-[#E5E5EA] text-base font-semibold text-[#1D1D1F]">
                  <MathRenderer content={iq.question} />
                </div>

                <div className="text-xs text-amber-800 italic">
                  {iq.nebRelevance}
                </div>

                {/* Unified solution container */}
                <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7 shadow-xs space-y-4">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-600 block border-b border-slate-100 pb-2">
                    Authoritative Solution & Derivation:
                  </span>
                  <div className="text-[15px] sm:text-base text-slate-800 leading-relaxed font-sans space-y-3">
                    <MathRenderer content={iq.solution} />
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
