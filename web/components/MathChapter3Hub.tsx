'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  BookOpen,
  Calculator,
  Search,
  RotateCcw,
  Check,
  X,
  Award,
  BookCheck,
  Star,
} from 'lucide-react';
import {
  MATH_CHAPTER3_METADATA,
  MATH_CHAPTER3_NOTES,
  MATH_CHAPTER3_WORKED_EXAMPLES,
  MATH_CHAPTER3_EXERCISE_3_1,
  MATH_CHAPTER3_MCQS,
  MATH_CHAPTER3_IMPORTANT_QUESTIONS,
  MathChapter3Module,
  MathChapter3McqItem,
} from '../../shared/data/grade11MathChapter3Learning';
import { MathRenderer } from './MathRenderer';
import { MathSolutionLayout } from './MathSolutionLayout';
import { Breadcrumb } from './Breadcrumb';
import { BookmarkButton } from './BookmarkButton';
import { ChapterProgressTracker } from './ChapterProgressTracker';
import { CurveGraphBySection } from './MathChapter3Visuals';
import { analyticsTracker } from '../lib/analytics/tracker';

function formatBoxedAnswer(ans: string): string {
  if (!ans) return '';
  const trimmed = ans.trim().replace(/\\textbf\{Answer:\}\s*(?:\\quad)?\s*/g, '').trim();
  if (trimmed.includes('\\boxed')) return trimmed;
  if (trimmed.startsWith('$$') && trimmed.endsWith('$$')) {
    return `$$\\boxed{${trimmed.slice(2, -2).trim()}}$$`;
  }
  if (trimmed.startsWith('$') && trimmed.endsWith('$')) {
    return `$\\boxed{${trimmed.slice(1, -1).trim()}}$`;
  }
  return trimmed;
}

const MODULES: { id: MathChapter3Module; label: string; icon: React.ElementType; countBadge: string }[] = [
  { id: 'notes', label: 'Notes & Graphs', icon: BookOpen, countBadge: `${MATH_CHAPTER3_NOTES.length} Sections` },
  { id: 'worked', label: 'Worked Examples', icon: Calculator, countBadge: `${MATH_CHAPTER3_WORKED_EXAMPLES.length} Models` },
  { id: 'exercises', label: 'Exercise 3.1', icon: BookCheck, countBadge: `${MATH_CHAPTER3_EXERCISE_3_1.length} Subparts` },
  { id: 'mcqs', label: 'Interactive MCQs', icon: Award, countBadge: `${MATH_CHAPTER3_MCQS.length} MCQs` },
  { id: 'important', label: 'Important Questions', icon: Star, countBadge: `${MATH_CHAPTER3_IMPORTANT_QUESTIONS.length} Board Qs` },
];

const EXERCISE_GROUPS = [
  {
    anchorId: 'ex-3-1-q1-4',
    shortLabel: 'Q1–Q4: Parity, Period & Monotonicity',
    title: 'Exercise 3.1 (Q1–Q4) — Parity, Symmetry, Periodicity & Monotonicity',
    matches: (qNum: string) => ['1', '2', '3', '4'].includes(qNum),
  },
  {
    anchorId: 'ex-3-1-q5',
    shortLabel: 'Q5: Quadratics, Rationals & Cubics',
    title: 'Exercise 3.1 (Q5) — Quadratic, Rational 1/(ax+b) & Cubic Graphs',
    matches: (qNum: string) => qNum.startsWith('5'),
  },
  {
    anchorId: 'ex-3-1-q6',
    shortLabel: 'Q6: Exp, Log & Trig Graphs',
    title: 'Exercise 3.1 (Q6) — Exponential, Logarithmic & Trigonometric Graphs',
    matches: (qNum: string) => qNum === '6',
  },
  {
    anchorId: 'ex-3-1-q7-8',
    shortLabel: 'Q7–Q8: Shifts & Reflections',
    title: 'Exercise 3.1 (Q7–Q8) — Curve Transformations & Reflections',
    matches: (qNum: string) => ['7', '8'].includes(qNum),
  },
];

export function MathChapter3Hub() {
  const [searchQuery, setSearchQuery] = useState('');
  const [difficultyFilter, setDifficultyFilter] = useState<'all' | 'easy' | 'medium' | 'hard'>('all');
  const [mcqCategory, setMcqCategory] = useState<'all' | MathChapter3McqItem['category']>('all');
  const [mcqAnswers, setMcqAnswers] = useState<Record<string, 'A' | 'B' | 'C' | 'D'>>({});
  const [mcqChecked, setMcqChecked] = useState<Record<string, boolean>>({});

  const groupedExercises = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return EXERCISE_GROUPS.map((grp) => ({
      ...grp,
      items: MATH_CHAPTER3_EXERCISE_3_1.filter((item) => {
        if (!grp.matches(item.questionNumber)) return false;
        if (difficultyFilter !== 'all' && item.difficulty !== difficultyFilter) return false;
        if (!q) return true;
        return (
          item.title.toLowerCase().includes(q) ||
          item.prompt.toLowerCase().includes(q) ||
          item.method.toLowerCase().includes(q) ||
          `${item.questionNumber}${item.subQuestionNumber || ''}`.toLowerCase().includes(q)
        );
      }),
    })).filter((grp) => grp.items.length > 0);
  }, [searchQuery, difficultyFilter]);

  const filteredMcqs = useMemo(() => {
    if (mcqCategory === 'all') return MATH_CHAPTER3_MCQS;
    return MATH_CHAPTER3_MCQS.filter((m) => m.category === mcqCategory);
  }, [mcqCategory]);

  const mcqScore = useMemo(() => {
    let correct = 0;
    let attempted = 0;
    for (const m of MATH_CHAPTER3_MCQS) {
      if (mcqChecked[m.id]) {
        attempted++;
        if (mcqAnswers[m.id] === m.correctOptionKey) correct++;
      }
    }
    return { correct, attempted };
  }, [mcqAnswers, mcqChecked]);

  const scrollToModule = (modId: MathChapter3Module) => {
    document.getElementById(`section-${modId}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] pb-24">
      <div className="bg-white/90 backdrop-blur-md border-b border-[#E5E5EA] sticky top-14 sm:top-16 z-30">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-2.5 flex flex-wrap sm:flex-nowrap items-center justify-between gap-2.5">
          <Link
            href="/subjects/g11-sci-math"
            className="inline-flex min-w-0 items-center gap-1.5 text-xs font-semibold text-[#0071E3] hover:underline"
          >
            <ArrowLeft className="w-3.5 h-3.5 shrink-0" />
            <span className="min-w-0 break-words">Back to Grade 11 Mathematics</span>
          </Link>
          <div className="ml-auto flex max-w-full flex-wrap items-center justify-end gap-2">
            <BookmarkButton
              resourceId="g11-mat-text-c03"
              resourceType="notes"
              title="Grade 11 Mathematics - Lesson 3: Curve Sketching"
              subjectId="g11-sci-math"
              chapterId="g11-mat-text-c03"
            />
            <ChapterProgressTracker chapterId="g11-mat-text-c03" subjectId="g11-sci-math" />
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-6 space-y-12">
        <Breadcrumb
          items={[
            { label: 'Subjects', href: '/subjects' },
            { label: 'Grade 11 Mathematics', href: '/subjects/g11-sci-math' },
            { label: 'Unit 1 — Lesson 3: Curve Sketching', href: '/subjects/g11-sci-math/chapters/g11-mat-text-c03' },
          ]}
        />

        <header className="space-y-4 border-b border-[#E5E5EA] pb-6">
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#0071E3]">
            <span className="px-2.5 py-1 rounded-full bg-blue-50 border border-blue-200">Grade 11 Mathematics</span>
            <span className="px-2.5 py-1 rounded-full bg-amber-50 text-amber-800 border border-amber-200">
              Unit 1: Algebra • Lesson 3
            </span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-bold tracking-tight text-[#1D1D1F]">
            Lesson 3 — Curve Sketching
          </h1>
          <p className="text-sm sm:text-base text-[#424245] max-w-3xl leading-relaxed">
            Complete NEB Grade 11 Mathematics lesson covering <strong>Curve Sketching</strong> — even &amp; odd functions,
            symmetry about axes and origin, periodicity, monotonicity, quadratic, cubic, rational <code>1/(ax + b)</code>,
            trigonometric, exponential (<em>e</em><sup>x</sup>), and logarithmic (ln <em>x</em>) curves with static textbook
            graphs, coordinate tables, {MATH_CHAPTER3_WORKED_EXAMPLES.length} worked examples, all{' '}
            {MATH_CHAPTER3_EXERCISE_3_1.length} Exercise 3.1 subparts, and {MATH_CHAPTER3_MCQS.length} interactive MCQs.
          </p>
          <div className="flex flex-wrap gap-2 pt-1">
            {MODULES.map((m) => {
              const Icon = m.icon;
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => scrollToModule(m.id)}
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-[#E5E5EA] bg-white hover:bg-[#1D1D1F] hover:text-white text-xs font-semibold text-[#1D1D1F] transition-colors"
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{m.label}</span>
                  <span className="opacity-75">({m.countBadge})</span>
                </button>
              );
            })}
          </div>
        </header>

        {/* MODULE 1: NOTES & CONCEPTS WITH INLINE STATIC GRAPHS */}
        <section id="section-notes" className="scroll-mt-28 space-y-8">
          <div className="flex items-center gap-2.5 border-b border-[#E5E5EA] pb-3">
            <div className="p-2 rounded-xl bg-emerald-50 text-emerald-800 border border-emerald-200">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-[#1D1D1F]">Notes &amp; Theoretical Foundations</h2>
              <p className="text-xs sm:text-sm text-[#86868B]">
                Parity, Symmetry, Periodicity, Monotonicity &amp; Standard Curves with Static Graphs
              </p>
            </div>
          </div>

          <div className="divide-y divide-[#E5E5EA]">
            {MATH_CHAPTER3_NOTES.map((section) => (
              <div key={section.id} className="py-6 space-y-4">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-lg bg-[#1D1D1F] text-white text-xs font-bold font-mono">
                    {section.number}
                  </span>
                  <h3 className="text-lg sm:text-xl font-bold text-[#1D1D1F]">{section.title}</h3>
                </div>
                <div className="text-xs text-[#424245] space-y-1 pl-3 border-l-2 border-emerald-500/40">
                  <span className="font-bold text-[#1D1D1F] uppercase tracking-wider block">Learning Outcomes:</span>
                  <ul className="list-disc list-inside space-y-0.5">
                    {section.learningOutcomes.map((lo, idx) => (
                      <li key={idx}>{lo}</li>
                    ))}
                  </ul>
                </div>
                <div className="text-sm sm:text-base text-[#1D1D1F] leading-relaxed overflow-x-auto">
                  <MathRenderer content={section.content} />
                </div>
                <CurveGraphBySection sectionId={section.id} />
              </div>
            ))}
          </div>
        </section>

        {/* MODULE 2: WORKED EXAMPLES */}
        <section id="section-worked" className="scroll-mt-28 space-y-6">
          <div className="flex items-center gap-2.5 border-b border-[#E5E5EA] pb-3">
            <div className="p-2 rounded-xl bg-amber-50 text-amber-800 border border-amber-200">
              <Calculator className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-[#1D1D1F]">Worked Examples</h2>
              <p className="text-xs sm:text-sm text-[#86868B]">
                {MATH_CHAPTER3_WORKED_EXAMPLES.length} Step-by-Step Textbook Models
              </p>
            </div>
          </div>

          <div className="divide-y divide-[#E5E5EA]">
            {MATH_CHAPTER3_WORKED_EXAMPLES.map((we) => (
              <article key={we.id} className="py-6 space-y-4">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-sm font-bold text-amber-900">Worked Example {we.exampleNumber}</span>
                  <span className="text-xs font-semibold text-[#6E6E73]">• {we.concept}</span>
                </div>
                <h3 className="text-base sm:text-lg font-bold text-[#1D1D1F]">{we.title}</h3>
                <div className="text-[16px] text-[#1D1D1F] leading-relaxed">
                  <MathRenderer content={we.problem} />
                </div>
                <MathSolutionLayout
                  steps={we.steps}
                  finalAnswer={we.finalAnswer}
                  conclusion={we.conclusion}
                  formatBoxedAnswer={formatBoxedAnswer}
                />
              </article>
            ))}
          </div>
        </section>

        {/* MODULE 3: TEXTBOOK EXERCISES (ALL SECTIONS CONTINUOUSLY VISIBLE WITH IN-PAGE ANCHORS) */}
        <section id="section-exercises" className="scroll-mt-28 space-y-6">
          <div id="ex-3-1" className="scroll-mt-28 flex flex-wrap items-center justify-between gap-3 border-b border-[#E5E5EA] pb-3">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-xl bg-sky-50 text-sky-800 border border-sky-200">
                <BookCheck className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-2xl font-bold tracking-tight text-[#1D1D1F]">Textbook Exercise 3.1</h2>
                <p className="text-xs sm:text-sm text-[#86868B]">
                  Complete Solutions for All {MATH_CHAPTER3_EXERCISE_3_1.length} Subparts (Q1–Q8)
                </p>
              </div>
            </div>
            <nav aria-label="Jump to exercise section" className="flex flex-wrap items-center gap-1.5">
              <a
                href="#ex-3-1"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('ex-3-1')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
                className="px-3 py-1.5 rounded-xl text-xs font-bold bg-[#1D1D1F] text-white transition-colors"
              >
                Exercise 3.1 ({MATH_CHAPTER3_EXERCISE_3_1.length})
              </a>
              {EXERCISE_GROUPS.map((grp) => (
                <a
                  key={grp.anchorId}
                  href={`#${grp.anchorId}`}
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById(grp.anchorId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }}
                  className="px-3 py-1.5 rounded-xl text-xs font-bold bg-white border border-[#E5E5EA] text-[#1D1D1F] hover:bg-[#1D1D1F] hover:text-white transition-colors"
                >
                  {grp.shortLabel}
                </a>
              ))}
            </nav>
          </div>

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-2">
            <div className="relative flex-1">
              <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#86868B]" />
              <input
                type="text"
                placeholder="Search questions by topic, symbol, or question number..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-2 rounded-xl border border-[#E5E5EA] bg-white focus:outline-none text-sm text-[#1D1D1F]"
              />
            </div>
            <div className="flex flex-wrap items-center gap-1.5">
              {(['all', 'easy', 'medium', 'hard'] as const).map((diff) => (
                <button
                  key={diff}
                  type="button"
                  onClick={() => setDifficultyFilter(diff)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-semibold capitalize ${
                    difficultyFilter === diff ? 'bg-[#0071E3] text-white' : 'bg-white border border-[#E5E5EA] text-[#424245]'
                  }`}
                >
                  {diff}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-10">
            {groupedExercises.map((grp) => (
              <div key={grp.anchorId} id={grp.anchorId} className="scroll-mt-28 space-y-2">
                <h3 className="text-xl font-bold text-[#1D1D1F] border-b border-[#D2D2D7] pb-2">{grp.title}</h3>
                <div className="divide-y divide-[#E5E5EA]">
                  {grp.items.map((item) => (
                    <article key={item.id} className="py-6 space-y-4">
                      <div className="space-y-1.5">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-sm font-bold text-[#1D1D1F]">
                            Ex {item.exerciseNumber} • Question {item.questionNumber}{item.subQuestionNumber || ''}
                          </span>
                          <span className="text-xs font-semibold text-[#0071E3]">{item.method}</span>
                        </div>
                        <h4 className="text-base font-bold text-[#1D1D1F]">{item.title}</h4>
                        <div className="text-[16px] text-[#1D1D1F] leading-relaxed">
                          <MathRenderer content={item.prompt} />
                        </div>
                      </div>

                      <MathSolutionLayout
                        steps={item.steps}
                        finalAnswer={item.finalAnswer}
                        conclusion={item.conclusion}
                        formatBoxedAnswer={formatBoxedAnswer}
                      />

                      {item.verifiedNotes && (
                        <p className="text-xs text-[#6E6E73] italic">Source note: {item.verifiedNotes}</p>
                      )}
                    </article>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* MODULE 4: INTERACTIVE MCQS */}
        <section id="section-mcqs" className="scroll-mt-28 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E5E5EA] pb-3">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-xl bg-purple-50 text-purple-800 border border-purple-200">
                <Award className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-2xl font-bold tracking-tight text-[#1D1D1F]">Interactive MCQs</h2>
                <p className="text-xs sm:text-sm text-[#86868B]">
                  Score: {mcqScore.correct}/{mcqScore.attempted} checked (out of {MATH_CHAPTER3_MCQS.length})
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {(['all', 'symmetry-parity', 'periodicity-monotonicity', 'algebraic-curves', 'transcendental-shifts'] as const).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setMcqCategory(cat)}
                  className={`px-3 py-1 rounded-lg text-xs font-semibold capitalize ${
                    mcqCategory === cat ? 'bg-[#1D1D1F] text-white' : 'bg-white border border-[#E5E5EA] text-[#424245]'
                  }`}
                >
                  {cat.replace('-', ' & ')}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {filteredMcqs.map((m) => {
              const selected = mcqAnswers[m.id];
              const isChecked = !!mcqChecked[m.id];
              const isCorrect = selected === m.correctOptionKey;
              return (
                <div key={m.id} className="rounded-2xl border border-[#E5E5EA] bg-white p-5 space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-[#0071E3]">MCQ {m.questionNumber}</span>
                    <span className="text-xs text-[#6E6E73]">{m.conceptTag}</span>
                  </div>
                  <div className="text-sm font-medium text-[#1D1D1F]">
                    <MathRenderer content={m.questionText} />
                  </div>
                  <div className="space-y-2">
                    {m.options.map((opt) => {
                      const active = selected === opt.key;
                      let style = 'border-[#E5E5EA] bg-[#FAF8F5] text-[#1D1D1F]';
                      if (isChecked) {
                        if (opt.key === m.correctOptionKey) style = 'border-emerald-500 bg-emerald-50 text-emerald-950';
                        else if (active) style = 'border-rose-500 bg-rose-50 text-rose-950';
                      } else if (active) {
                        style = 'border-[#0071E3] bg-blue-50 text-[#1D1D1F]';
                      }
                      return (
                        <button
                          key={opt.key}
                          type="button"
                          onClick={() => !isChecked && setMcqAnswers((prev) => ({ ...prev, [m.id]: opt.key }))}
                          className={`w-full text-left px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm flex items-center gap-2.5 transition-colors ${style}`}
                        >
                          <span className="font-bold">{opt.key}.</span>
                          <span className="flex-1"><MathRenderer content={opt.text} /></span>
                        </button>
                      );
                    })}
                  </div>
                  <div className="flex items-center gap-2">
                    {!isChecked ? (
                      <button
                        type="button"
                        disabled={!selected}
                        onClick={() => {
                          setMcqChecked((prev) => ({ ...prev, [m.id]: true }));
                          if (selected) {
                            analyticsTracker.trackMcqAttempt({
                              questionId: `math-c3-${m.id}`,
                              selectedOption: selected.toLowerCase(),
                              timeTakenMs: 0,
                              context: { educationLevel: 'school', subjectId: 'mathematics', unitId: 'chapter-3', topicId: 'chapter-3' },
                            });
                          }
                        }}
                        className="px-3.5 py-1.5 rounded-lg bg-[#1D1D1F] text-white text-xs font-semibold disabled:opacity-40"
                      >
                        Check Answer
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => {
                          setMcqChecked((prev) => ({ ...prev, [m.id]: false }));
                          setMcqAnswers((prev) => {
                            const copy = { ...prev };
                            delete copy[m.id];
                            return copy;
                          });
                        }}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#F5F5F7] text-[#1D1D1F] text-xs font-semibold"
                      >
                        <RotateCcw className="w-3.5 h-3.5" /> Retry
                      </button>
                    )}
                    {isChecked && (
                      <span className={`inline-flex items-center gap-1 text-xs font-bold ${isCorrect ? 'text-emerald-700' : 'text-rose-700'}`}>
                        {isCorrect ? <Check className="w-4 h-4" /> : <X className="w-4 h-4" />}
                        {isCorrect ? 'Correct' : `Answer: ${m.correctOptionKey}`}
                      </span>
                    )}
                  </div>
                  {isChecked && (
                    <div className="rounded-xl bg-[#F5F5F7] p-3 text-xs text-[#424245]">
                      <MathRenderer content={m.explanation} />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* MODULE 5: IMPORTANT BOARD QUESTIONS */}
        <section id="section-important" className="scroll-mt-28 space-y-5">
          <div className="flex items-center gap-2.5 border-b border-[#E5E5EA] pb-3">
            <div className="p-2 rounded-xl bg-rose-50 text-rose-800 border border-rose-200">
              <Star className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-[#1D1D1F]">Important Board Questions</h2>
              <p className="text-xs sm:text-sm text-[#86868B]">{MATH_CHAPTER3_IMPORTANT_QUESTIONS.length} High-Yield NEB Questions</p>
            </div>
          </div>
          <div className="divide-y divide-[#E5E5EA]">
            {MATH_CHAPTER3_IMPORTANT_QUESTIONS.map((imp) => (
              <article key={imp.id} className="py-5 space-y-3">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-xs font-bold text-[#0071E3]">
                    <span>Question {imp.number}</span>
                    <span>• {imp.marks} Marks</span>
                  </div>
                  <h3 className="text-base font-bold text-[#1D1D1F]">{imp.title}</h3>
                  <div className="text-sm sm:text-base text-[#1D1D1F]">
                    <MathRenderer content={imp.question} />
                  </div>
                </div>
                <div className="pt-2 text-sm text-[#1D1D1F] space-y-2">
                  <div className="font-bold text-xs uppercase tracking-wider text-[#424245]">Solution:</div>
                  <MathRenderer content={imp.solution} />
                  <p className="text-xs text-[#6E6E73]">NEB Relevance: {imp.nebRelevance}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <footer className="border-t border-[#E5E5EA] pt-5 text-xs text-[#6E6E73] flex flex-wrap items-center justify-between gap-3">
          <span>Source: {MATH_CHAPTER3_METADATA.sourceManual}</span>
          <Link href="/subjects/g11-sci-math/chapters/g11-mat-text-c02" className="font-semibold text-[#0071E3] hover:underline">
            ← Previous Lesson: Unit 2 — Functions
          </Link>
        </footer>
      </div>
    </div>
  );
}
