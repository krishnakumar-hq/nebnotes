'use client';
import { useChemistryMcqBank, useChemistryCheckedSetter } from '../hooks/useChemistryMcqBank';
import { ChemistryPreviewContext, ChemistryQuestionContext } from './ChemistryMcqFeedback';
import type { SchoolLessonHubProps } from './SchoolLessonMcqs';
import type { ChemistryUnit11Bank } from '../../shared/data/chemistryUnit11Mcqs.server';
import { ChemistryFigureForPrompt } from './ChemistryQuestionFigure';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, BookOpen, Calculator, RotateCcw, Search, Sparkles } from 'lucide-react';
import { CHEMISTRY_UNIT11_ACTIVITIES, CHEMISTRY_UNIT11_IMPORTANT, CHEMISTRY_UNIT11_NOTES, CHEMISTRY_UNIT11_SHORT, CHEMISTRY_UNIT11_WORKED, ChemistryUnit11Module, ChemistryUnit11Question } from '../../shared/data/chemistryUnit11Learning';
import { ChemistryQuestionCard } from './ChemistryQuestionCard';
import {
  ChemistryMcqFeedback,
  ChemistryMcqOption,
  getChemistryMcqOutcome
} from './ChemistryMcqFeedback';
import { MathRenderer } from './MathRenderer';
import {
  ChemistryUnit11Visual,
  NaKATPasePumpVisual,
  SodiumGlucoseCotransportVisual,
  NutrientDistributionVisual,
  MetalIonRolesVisual,
  HeavyMetalToxicityVisual
} from './ChemistryUnit11Visuals';

const modules: Array<{
  id: ChemistryUnit11Module;
  label: string;
  description: string;
  className: string;
}> = [
  {
    id: 'notes',
    label: 'Notes & Theory',
    description: 'Bioinorganic fundamentals, macronutrients, biological metal ions, ion pumps, and heavy metal toxicity.',
    className: 'bg-sky-50/70 border-sky-200 text-sky-950',
  },
  {
    id: 'numericals',
    label: 'Solved Examples & Numericals',
    description: 'Dietary caloric percentage calculations, ATP thermodynamic coupling, Nernst potentials, and SGLT symport.',
    className: 'bg-emerald-50/70 border-emerald-200 text-emerald-950',
  },
  {
    id: 'exercises',
    label: 'Exercises & Practice',
    description: '11 Interactive textbook MCQs, 13 short questions with subparts, and 11 practical activities & project work.',
    className: 'bg-amber-50/70 border-amber-200 text-amber-950',
  },
  {
    id: 'important',
    label: 'Important Questions',
    description: 'High-frequency NEB examination questions, heavy metal -SH binding, and ORS physiological rationale.',
    className: 'bg-rose-50/70 border-rose-200 text-rose-950',
  },
];

function WrittenQuestion({
  item,
  index,
  category
}: {
  item: ChemistryUnit11Question;
  index: number;
  category: 'short' | 'important';
}) {
  return (
    <ChemistryQuestionCard
      id={`u11-${category}-${index + 1}`}
      label={`Question ${index + 1}`}
      question={item.question}
      answer={item.answer || ''}
      subparts={
        item.subparts?.map((part) => ({
          label: part.label,
          prompt: part.prompt,
          answer: part.answer
        }))
      }
    />
  );
}

export function ChemistryUnit11Hub({ previewItem }: SchoolLessonHubProps) {
  const [active, setActive] = useState<ChemistryUnit11Module>('notes');
  const [selected, setSelected] = useState<Record<number, number>>({});
  const [checked, setCheckedRaw] = useState<Record<number, boolean>>({});
  const [mcqSearch, setMcqSearch] = useState('');
  const chemistryBank = useChemistryMcqBank<ChemistryUnit11Bank>("g11-chem-c09", 11, previewItem);
  const CHEMISTRY_UNIT11_MCQS = chemistryBank.items;
  const setChecked = useChemistryCheckedSetter(setCheckedRaw, checked, selected, chemistryBank.check);


  const reset = () => {
    setSelected({});
    setChecked({});
  };

  const score = CHEMISTRY_UNIT11_MCQS.reduce(
    (total, q, index) => total + (checked[index + 1] && selected[index + 1] === q.correct ? 1 : 0),
    0
  );

  const filteredMcqs = CHEMISTRY_UNIT11_MCQS.map((q, idx) => ({ ...q, originalIndex: idx })).filter(
    (q) =>
      !mcqSearch ||
      q.question.toLowerCase().includes(mcqSearch.toLowerCase()) ||
      q.choices.some((c) => c.toLowerCase().includes(mcqSearch.toLowerCase()))
  );

  return <ChemistryPreviewContext.Provider value={Boolean(previewItem)}><ChemistryQuestionContext.Provider value={{ unit: 11, positions: chemistryBank.positions }}>{chemistryBank.error && <p role="alert" className="text-red-700">{chemistryBank.error}</p>}{((
    <main className="min-h-screen overflow-x-clip bg-[#fbfaf5] pb-16 text-slate-800">
      <div className="mx-auto w-full px-3.5 py-7 sm:px-6 lg:px-8">
        <Link
          href="/subjects/g11-sci-chem"
          className="inline-flex items-center gap-2 text-sm font-semibold text-sky-800 hover:text-sky-900 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Chemistry units
        </Link>

        {/* Hero Header */}
        <header className="mt-5 rounded-[2rem] border border-sky-100 bg-[linear-gradient(118deg,#f0f9ff_0%,#f8fafc_58%,#fefce8_100%)] p-6 shadow-sm sm:p-9">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full border border-sky-200 bg-white px-3 py-1.5 text-xs font-bold uppercase tracking-wide text-sky-900 shadow-xs">
              Grade 11 Chemistry · Unit 11
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-1 text-xs font-semibold text-emerald-800">
              <Sparkles className="h-3 w-3" /> Complete Master Lesson
            </span>
          </div>

          <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-950 sm:text-5xl">
            Bio-inorganic Chemistry
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-7 text-slate-700 sm:text-lg">
            Comprehensive study of inorganic elements in living systems, macronutrients & micronutrients,
            biochemical roles of essential metal ions, primary active transport via the Sodium-Potassium Pump,
            secondary active symport via the Sodium-Glucose Cotransporter, and heavy metal toxicology.
          </p>

          <div className="mt-5 flex flex-wrap gap-4 text-sm text-slate-600">
            <span className="inline-flex items-center gap-2">
              <BookOpen className="h-4 w-4 text-sky-700" aria-hidden="true" />
              {CHEMISTRY_UNIT11_NOTES.length} Sub-chapters (11.1 to 11.5)
            </span>
            <span className="inline-flex items-center gap-2">
              <Calculator className="h-4 w-4 text-indigo-700" aria-hidden="true" />
              {CHEMISTRY_UNIT11_WORKED.length} Worked Derivations
            </span>
            <span className="inline-flex items-center gap-2 font-medium text-slate-700">
              {CHEMISTRY_UNIT11_MCQS.length} MCQs · {CHEMISTRY_UNIT11_SHORT.length} Short · {CHEMISTRY_UNIT11_ACTIVITIES.length} Activities · {CHEMISTRY_UNIT11_IMPORTANT.length} Important
            </span>
          </div>
        </header>

        {/* Learning Module Cards Navigation */}
        <nav aria-label="Unit 11 learning modules" className="mt-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {modules.map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => setActive(m.id)}
              aria-pressed={active === m.id}
              className={`min-h-28 min-w-0 rounded-2xl border p-4 text-left shadow-xs transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700 ${
                m.className
              } ${active === m.id ? 'ring-2 ring-sky-700 ring-offset-2 shadow-sm' : 'hover:opacity-95'}`}
            >
              <span className="text-[10px] font-extrabold uppercase tracking-[.18em] opacity-70">UNIT 11</span>
              <span className="mt-2 block text-base font-bold">{m.label}</span>
              <span className="mt-1 block text-xs leading-5 opacity-90">{m.description}</span>
            </button>
          ))}
        </nav>

        {/* Tab Panel Content */}
        <section className="mt-7 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm" aria-live="polite">
          <div role="tablist" aria-label="Unit 11 modules" className="flex gap-1 overflow-x-auto border-b border-slate-200 p-2 bg-slate-50/50">
            {modules.map((m) => (
              <button
                key={m.id}
                role="tab"
                aria-selected={active === m.id}
                aria-controls="u11-panel"
                type="button"
                onClick={() => setActive(m.id)}
                className={`shrink-0 rounded-xl px-4 py-2.5 text-xs font-bold sm:text-sm transition-colors ${
                  active === m.id ? 'bg-sky-800 text-white shadow-xs' : 'text-slate-600 hover:bg-sky-50'
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>

          <div id="u11-panel" role="tabpanel" className="min-w-0 p-4 sm:p-6 lg:p-8">
            {/* 1. NOTES MODULE */}
            {active === 'notes' && (
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
                  <div>
                    <h2 className="text-2xl font-bold text-slate-950 sm:text-3xl">Curriculum Notes</h2>
                    <p className="mt-1 text-sm text-slate-600">
                      Authoritative, textbook-verified theory for all 5 sub-chapters of Unit 11.
                    </p>
                  </div>
                </div>

                <nav aria-label="Unit 11 table of contents" className="my-5 flex flex-wrap gap-2">
                  {CHEMISTRY_UNIT11_NOTES.map((s) => (
                    <a
                      key={s.id}
                      href={`#${s.id}`}
                      className="rounded-full border border-sky-100 bg-sky-50 px-3 py-1.5 text-xs font-semibold text-sky-900 hover:bg-sky-100 transition-colors"
                    >
                      {s.title}
                    </a>
                  ))}
                </nav>

                <div className="space-y-8">
                  {CHEMISTRY_UNIT11_NOTES.map((section) => (
                    <article key={section.id} id={section.id} className="scroll-mt-24 min-w-0 border-t border-slate-100 pt-6">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-xs font-extrabold uppercase tracking-wider text-sky-800">
                          Section {section.number}
                        </span>
                      </div>
                      <h3 className="mt-1 text-xl font-bold text-slate-900 sm:text-2xl">{section.title}</h3>
                      <div className="mt-3 rounded-xl bg-slate-50 p-3 text-xs text-slate-700">
                        <p className="font-bold text-slate-900 mb-1">Key Curriculum Learning Outcomes:</p>
                        <ul className="list-disc ml-4 space-y-0.5">
                          {section.learningOutcomes.map((lo, idx) => (
                            <li key={idx}>{lo}</li>
                          ))}
                        </ul>
                      </div>

                      {/* Section-Specific Educational Visual Embeds */}
                      {section.id === 'micro-macronutrients' && <NutrientDistributionVisual />}
                      {section.id === 'metal-ions-biological' && <MetalIonRolesVisual />}
                      {section.id === 'ion-pumps' && (
                        <div className="space-y-6 my-6">
                          <NaKATPasePumpVisual />
                          <SodiumGlucoseCotransportVisual />
                        </div>
                      )}
                      {section.id === 'metal-toxicity' && <HeavyMetalToxicityVisual />}

                      <div className="mt-4 prose prose-slate max-w-none text-sm leading-relaxed text-slate-800 sm:text-base">
                        <MathRenderer content={section.content} />
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            )}

            {/* 2. SOLVED EXAMPLES & NUMERICALS MODULE */}
            {active === 'numericals' && (
              <div>
                <h2 className="text-2xl font-bold text-slate-950 sm:text-3xl">Solved Examples and Numericals</h2>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  Rigorous step-by-step mathematical working: dietary caloric energy balance, ATP thermodynamic work and coupling efficiency, Nernst membrane equilibrium potentials, and SGLT secondary active transport thermodynamics.
                </p>

                <div className="mt-6 space-y-5">
                  {CHEMISTRY_UNIT11_WORKED.map((item, index) => (
                    <article key={item.number} className="rounded-2xl border border-blue-100 bg-blue-50/20 p-5 sm:p-6">
                      <span className="inline-block rounded-md bg-blue-100 px-2.5 py-0.5 text-xs font-bold text-blue-900 mb-2">
                        Worked Example {index + 1} · {item.title}
                      </span>
                      <h3 className="text-base font-bold text-slate-950 sm:text-lg mb-3">
                        <MathRenderer content={item.question} />
                      </h3>
                      <div className="rounded-xl border border-blue-200 bg-white p-4 sm:p-5 text-sm leading-relaxed text-slate-800">
                        <MathRenderer content={item.solution} />
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            )}

            {/* 3. EXERCISES & PRACTICE MODULE */}
            {active === 'exercises' && (
              <div>
                <h2 className="text-2xl font-bold text-slate-950 sm:text-3xl">Exercises and Practice</h2>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  All 11 textbook MCQs, 13 short answer questions with full subparts, and an independent subsection for practical activities and weekly meal project work.
                </p>

                {/* MCQ Interactive Score Card */}
                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4" aria-live="polite">
                  <div>
                    <span className="text-sm font-bold text-amber-950">
                      {Object.values(checked).filter(Boolean).length} of {CHEMISTRY_UNIT11_MCQS.length} MCQs Checked
                    </span>
                    <span className="ml-2 inline-block rounded-md bg-white px-2 py-0.5 text-xs font-extrabold text-amber-900 border border-amber-200">
                      Score: {score} / {Object.values(checked).filter(Boolean).length}
                    </span>
                  </div>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={reset}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-amber-200 bg-white px-3 py-1.5 text-xs font-bold text-amber-900 hover:bg-amber-100/50 shadow-xs transition-colors"
                    >
                      <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                      Reset Quiz
                    </button>
                  </div>
                </div>

                {/* Subsection 1: Multiple Choice Questions */}
                <section className="mt-8">
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3">
                    <h3 className="text-xl font-bold text-slate-900">
                      Multiple-choice Questions ({CHEMISTRY_UNIT11_MCQS.length})
                    </h3>
                    <div className="relative min-w-[200px] max-w-xs">
                      <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                      <input
                        type="text"
                        placeholder="Search MCQs..."
                        value={mcqSearch}
                        onChange={(e) => setMcqSearch(e.target.value)}
                        className="w-full rounded-xl border border-slate-200 py-1.5 pl-9 pr-3 text-xs text-slate-800 placeholder-slate-400 focus:border-amber-400 focus:outline-hidden"
                      />
                    </div>
                  </div>

                  <div className="mt-5 space-y-6">
                    {filteredMcqs.map((q) => {
                      const num = q.originalIndex + 1;
                      const isChecked = Boolean(checked[num]);
                      const sel = selected[num];
                      const outcome = getChemistryMcqOutcome(isChecked, sel, [q.correct]);

                      return (
                        <fieldset key={q.sourceItem} className="rounded-2xl border border-slate-200 p-5">
                          <legend className="px-2 text-sm font-bold leading-6 text-slate-950 sm:text-base">
                            Question {num}. <><MathRenderer content={q.question} /><ChemistryFigureForPrompt unit={11} question={q.question} figureId={'figureId' in q ? String(q.figureId || '') : undefined} unavailable={'figureUnavailable' in q && Boolean(q.figureUnavailable)} /></>
                          </legend>

                          <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
                            {q.choices.map((choice, cIdx) => (
                              <ChemistryMcqOption
                                key={cIdx}
                                name={`u11-mcq-${num}`}
                                value={`${cIdx}`}
                                checked={isChecked}
                                selected={sel === cIdx}
                                isCorrect={cIdx === q.correct}
                                letter={String.fromCharCode(65 + cIdx)}
                                onChange={() => {
                                  setSelected((s) => ({ ...s, [num]: cIdx }));
                                  setChecked((s) => ({ ...s, [num]: false }));
                                }}
                              >
                                <MathRenderer content={choice} />
                              </ChemistryMcqOption>
                            ))}
                          </div>

                          <div className="mt-4 flex flex-wrap items-center gap-3">
                            <button
                              type="button"
                              disabled={sel === undefined}
                              onClick={() => setChecked((s) => ({ ...s, [num]: true }))}
                              className="rounded-lg bg-amber-700 px-4 py-2 text-xs font-bold text-white hover:bg-amber-800 disabled:opacity-50 transition-colors"
                            >
                              Check Answer
                            </button>
                            {isChecked && (
                              <ChemistryMcqFeedback
                                outcome={outcome}
                                explanation={q.explanation}
                                correctAnswer={`${String.fromCharCode(65 + q.correct)}. ${q.choices[q.correct]}`}
                              />
                            )}
                          </div>
                        </fieldset>
                      );
                    })}
                  </div>
                </section>

                {/* Subsection 2: Short Answer Questions */}
                <section className="mt-10 border-t border-slate-100 pt-8">
                  <header className="border-b border-slate-100 pb-3">
                    <span className="text-xs font-extrabold uppercase tracking-wider text-amber-800">
                      Descriptive Practice
                    </span>
                    <h3 className="mt-1 text-xl font-bold text-slate-900 sm:text-2xl">
                      Short Answer Questions ({CHEMISTRY_UNIT11_SHORT.length})
                    </h3>
                    <p className="mt-1 text-sm text-slate-600">
                      Complete, faithful solutions for all 13 textbook short answer questions, preserving every source subpart without omission.
                    </p>
                  </header>

                  <div className="mt-6 space-y-5">
                    {CHEMISTRY_UNIT11_SHORT.map((item, idx) => (
                      <WrittenQuestion key={item.sourceId} item={item} index={idx} category="short" />
                    ))}
                  </div>
                </section>

                {/* Subsection 3: Activities & Interactive Learning */}
                <section className="mt-10 rounded-3xl border border-sky-200 bg-sky-50/30 p-6 sm:p-8">
                  <header className="border-b border-sky-100 pb-4">
                    <span className="text-xs font-extrabold uppercase tracking-wider text-sky-800">
                      Practical & Hands-On Science
                    </span>
                    <h3 className="mt-1 text-2xl font-bold text-slate-950 sm:text-3xl">
                      Activities & Interactive Learning
                    </h3>
                    <p className="mt-2 text-sm text-slate-600">
                      All 10 classroom activities and the weekly family nutrition project work from curriculum guidelines, complete with procedures, observations, and conclusions.
                    </p>
                  </header>

                  <div className="mt-6 space-y-5">
                    {CHEMISTRY_UNIT11_ACTIVITIES.map((act) => (
                      <article key={act.number} className="rounded-2xl border border-sky-200 bg-white p-5 shadow-xs">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="rounded-md bg-sky-100 px-2 py-0.5 text-xs font-bold text-sky-900">
                            Activity {act.number} · {act.title}
                          </span>
                          <span className="text-[11px] font-medium text-slate-500">CDC Grade 11 Practical Unit</span>
                        </div>
                        <h4 className="mt-2 text-sm font-bold text-slate-950 sm:text-base">
                          <MathRenderer content={act.question} />
                        </h4>
                        {act.image && (
                          <figure className="my-4 overflow-hidden rounded-xl border border-sky-100 bg-white p-3 shadow-xs">
                            <img
                              src={act.image}
                              alt={act.imageAlt || act.title}
                              className="max-h-72 w-auto mx-auto rounded-lg object-contain"
                            />
                            {act.imageCaption && (
                              <figcaption className="mt-2.5 text-center text-xs font-medium text-slate-600">
                                {act.imageCaption}
                              </figcaption>
                            )}
                          </figure>
                        )}
                        <div className="mt-3 rounded-xl bg-sky-50/60 p-4 text-sm leading-relaxed text-slate-800">
                          <MathRenderer content={act.answer} />
                        </div>
                      </article>
                    ))}
                  </div>
                </section>
              </div>
            )}

            {/* 4. IMPORTANT QUESTIONS MODULE */}
            {active === 'important' && (
              <div>
                <header className="border-b border-slate-100 pb-4">
                  <span className="text-xs font-extrabold uppercase tracking-wider text-rose-800">
                    Examination High-Yield Synthesis
                  </span>
                  <h2 className="mt-1 text-2xl font-bold text-slate-950 sm:text-3xl">
                    Important Questions for NEB Examinations
                  </h2>
                  <p className="mt-2 text-sm text-slate-600">
                    High-yield revision questions focused on thermodynamic active transport coupling, enzyme sulfhydryl group inactivation by heavy metals, Mg-ATP bio-coordination, and clinical lead/mercury poisoning.
                  </p>
                </header>

                <div className="mt-6 space-y-6">
                  {CHEMISTRY_UNIT11_IMPORTANT.map((item, idx) => (
                    <article key={item.sourceId} className="rounded-2xl border border-rose-100 bg-rose-50/20 p-5 sm:p-6">
                      <span className="inline-block rounded-md bg-rose-100 px-2.5 py-0.5 text-xs font-bold text-rose-900 mb-2">
                        Important Question {idx + 1}
                      </span>
                      <h3 className="text-base font-bold text-slate-950 sm:text-lg mb-3">
                        <MathRenderer content={item.question} />
                      </h3>
                      <div className="rounded-xl border border-rose-200 bg-white p-4 sm:p-5 text-sm leading-relaxed text-slate-800">
                        <MathRenderer content={item.answer || ''} />
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>
      </div>
    </main>
  ))}</ChemistryQuestionContext.Provider></ChemistryPreviewContext.Provider>;
}
