'use client';

import React, { KeyboardEvent, useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, BookOpen, Calculator, CircleHelp, RotateCcw, Sparkles } from 'lucide-react';
import { MathRenderer } from './MathRenderer';
import { ChemistryUnit1Diagram } from './ChemistryUnit1Diagram';
import {
  CHEMISTRY_UNIT1_ACTIVITY_ANSWERS,
  CHEMISTRY_UNIT1_HIGH_YIELD,
  CHEMISTRY_UNIT1_HIGH_YIELD_NUMERICALS,
  CHEMISTRY_UNIT1_MCQS,
  CHEMISTRY_UNIT1_NOTES,
  CHEMISTRY_UNIT1_SHORT_ANSWERS,
  CHEMISTRY_UNIT1_WORKED_EXAMPLES,
  ChemistryUnit1Module,
} from '../../shared/data/chemistryUnit1Learning';

const SUBJECT_HREF = '/subjects/g11-sci-chem';

const SUBSCRIPT_DIGITS: Record<string, string> = { '0': '₀', '1': '₁', '2': '₂', '3': '₃', '4': '₄', '5': '₅', '6': '₆', '7': '₇', '8': '₈', '9': '₉' };
const SUPERSCRIPT_DIGITS: Record<string, string> = { '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹', '+': '⁺', '-': '⁻' };

/** Keep Markdown table rows intact while displaying inline formula tokens as readable Unicode. */
function renderTableFormulaMath(content: string): string {
  return content.split('\n').map((line) => {
    const trimmed = line.trim();
    if (!trimmed.startsWith('|') || !trimmed.endsWith('|')) return line;
    return line.replace(/\$([^$]+)\$/g, (_match, latex: string) => latex
      .replace(/\\mathrm/g, '')
      .replace(/\\text/g, '')
      .replace(/\\cdot/g, '·')
      .replace(/\\times/g, '×')
      .replace(/\\tfrac\{1\}\{2\}/g, '½')
      .replace(/\^\{([^{}]+)\}/g, (_m, value: string) => value.split('').map((char) => SUPERSCRIPT_DIGITS[char] ?? char).join(''))
      .replace(/\^([0-9+-])/g, (_m, value: string) => SUPERSCRIPT_DIGITS[value] ?? value)
      .replace(/_\{([^{}]+)\}/g, (_m, value: string) => value.split('').map((char) => SUBSCRIPT_DIGITS[char] ?? char).join(''))
      .replace(/_([0-9])/g, (_m, value: string) => SUBSCRIPT_DIGITS[value] ?? value)
      .replace(/[{}]/g, '')
      .replace(/\\/g, ''));
  }).join('\n');
}

/** Separate calculation statements into readable working lines without breaking Markdown tables. */
function readableAnswer(content: string): string {
  if (content.includes('|---')) return renderTableFormulaMath(content);
  return renderTableFormulaMath(content)
    .replace(/;\s+(?=\S)/g, ';\n')
    .replace(/([.!?])\s+(?=(?:\*\*|[A-Z]))/g, '$1\n\n');
}

const modules: {
  id: ChemistryUnit1Module;
  label: string;
  eyebrow: string;
  description: string;
  count: string;
  classes: string;
}[] = [
  { id: 'notes', label: 'Notes', eyebrow: '01 · Learn', description: 'Build the language of chemistry with clear, syllabus-aligned explanations.', count: '7 topics', classes: 'border-emerald-200 bg-emerald-50 text-emerald-900' },
  { id: 'numericals', label: 'Numericals', eyebrow: '02 · Work through', description: 'Follow calculations from given values to a checked result.', count: '9 examples', classes: 'border-sky-200 bg-sky-50 text-sky-900' },
  { id: 'exercises', label: 'Exercises & Practice', eyebrow: '03 · Practise', description: 'Try interactive MCQs, then review full textbook solutions.', count: '12 MCQs · 13 short answers', classes: 'border-orange-200 bg-orange-50 text-orange-950' },
  { id: 'important', label: 'Important Questions', eyebrow: '04 · Revise', description: 'Focus on foundational concepts and numerical skills.', count: 'Curriculum-based', classes: 'border-violet-200 bg-violet-50 text-violet-950' },
];

function UreaStructureDiagram() {
  return (
    <figure className="my-3 overflow-hidden rounded-xl border border-amber-200 bg-white p-3 sm:p-4">
      <svg viewBox="0 0 360 230" role="img" aria-labelledby="urea-title urea-description" className="mx-auto h-44 w-full max-w-md">
        <title id="urea-title">Connectivity in a urea molecule</title>
        <desc id="urea-description">One carbon is double bonded to oxygen and single bonded to two nitrogen atoms. Each nitrogen is bonded to two hydrogen atoms. The formula is CO(NH2)2.</desc>
        <g stroke="#64748b" strokeWidth="4" strokeLinecap="round">
          <line x1="134" y1="111" x2="217" y2="111" />
          <line x1="216" y1="102" x2="286" y2="102" />
          <line x1="216" y1="120" x2="286" y2="120" />
          <line x1="164" y1="93" x2="113" y2="52" />
          <line x1="164" y1="129" x2="113" y2="170" />
          <line x1="105" y1="48" x2="59" y2="22" />
          <line x1="105" y1="56" x2="59" y2="82" />
          <line x1="105" y1="166" x2="59" y2="140" />
          <line x1="105" y1="174" x2="59" y2="200" />
        </g>
        <g fontFamily="system-ui, sans-serif" fontWeight="700" textAnchor="middle">
          <circle cx="180" cy="111" r="27" fill="#fff0d6" stroke="#e99a33" strokeWidth="2" /><text x="180" y="118" fontSize="21" fill="#8b4f08">C</text>
          <circle cx="307" cy="111" r="25" fill="#ffe3df" stroke="#e07162" strokeWidth="2" /><text x="307" y="118" fontSize="21" fill="#a43128">O</text>
          <circle cx="112" cy="50" r="25" fill="#e4f5ea" stroke="#55a576" strokeWidth="2" /><text x="112" y="57" fontSize="20" fill="#1e6840">N</text>
          <circle cx="112" cy="173" r="25" fill="#e4f5ea" stroke="#55a576" strokeWidth="2" /><text x="112" y="180" fontSize="20" fill="#1e6840">N</text>
          <text x="43" y="29" fontSize="16" fill="#256b9f">H</text><text x="43" y="89" fontSize="16" fill="#256b9f">H</text>
          <text x="43" y="147" fontSize="16" fill="#256b9f">H</text><text x="43" y="207" fontSize="16" fill="#256b9f">H</text>
        </g>
      </svg>
      <figcaption className="text-center text-xs font-semibold text-slate-600">Urea, CO(NH₂)₂: one carbonyl group and two NH₂ groups. The drawing shows connectivity, not scale.</figcaption>
    </figure>
  );
}

export function ChemistryUnit1Hub() {
  const [activeModule, setActiveModule] = useState<ChemistryUnit1Module>('notes');
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [checkedQuestions, setCheckedQuestions] = useState<Record<number, boolean>>({});

  const checkedScore = useMemo(() => CHEMISTRY_UNIT1_MCQS.reduce((score, question) => {
    if (!checkedQuestions[question.number]) return score;
    return score + (question.acceptedAnswers.includes(selectedAnswers[question.number]) ? 1 : 0);
  }, 0), [checkedQuestions, selectedAnswers]);
  const checkedCount = Object.values(checkedQuestions).filter(Boolean).length;

  const navigateModule = (event: KeyboardEvent<HTMLDivElement>) => {
    if (!['ArrowRight', 'ArrowLeft', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();
    const currentIndex = modules.findIndex((module) => module.id === activeModule);
    const nextIndex = event.key === 'Home'
      ? 0
      : event.key === 'End'
        ? modules.length - 1
        : (currentIndex + (event.key === 'ArrowRight' ? 1 : modules.length - 1)) % modules.length;
    setActiveModule(modules[nextIndex].id);
    document.getElementById(`unit1-tab-${modules[nextIndex].id}`)?.focus();
  };

  const checkMcq = (number: number) => setCheckedQuestions((previous) => ({ ...previous, [number]: true }));
  const retryMcq = (number: number) => {
    setCheckedQuestions((previous) => ({ ...previous, [number]: false }));
    setSelectedAnswers((previous) => {
      const next = { ...previous };
      delete next[number];
      return next;
    });
  };

  return (
    <main className="chemistry-unit1-hub min-h-screen bg-[#fbfaf5] pb-20 text-slate-800">
      <div className="mx-auto max-w-7xl px-4 py-7 sm:px-6 lg:px-8">
        <Link href={SUBJECT_HREF} className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-800 transition-colors hover:text-emerald-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-700">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Back to Chemistry units
        </Link>

        <section className="relative mt-5 overflow-hidden rounded-[2rem] border border-emerald-100 bg-[linear-gradient(118deg,#f1fbf5_0%,#f8fbf8_47%,#fff7e9_100%)] p-5 shadow-[0_18px_55px_-42px_rgba(16,79,54,.45)] sm:p-8 lg:p-10">
          <div className="pointer-events-none absolute -right-16 -top-28 h-72 w-72 rounded-full bg-emerald-200/25 blur-3xl" />
          <div className="relative grid items-center gap-6 lg:grid-cols-[1.1fr_.9fr] lg:gap-12">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-[.14em] text-emerald-900">
                <span className="rounded-full border border-emerald-200 bg-white/75 px-3 py-1.5">Grade 11 Chemistry</span>
                <span className="rounded-full border border-orange-200 bg-orange-50 px-3 py-1.5 text-orange-900">Unit 1 · CDC 1.1–1.4</span>
              </div>
              <h1 className="mt-5 max-w-2xl text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl lg:text-[3.5rem] lg:leading-[1.04]">Fundamentals <span className="text-emerald-800">of Chemistry</span></h1>
              <p className="mt-5 max-w-2xl text-base leading-7 text-slate-700 sm:text-lg sm:leading-8">Learn how chemists describe matter, represent particles and calculate what a formula tells us. Four focused study spaces keep explanations, worked calculations and practice questions easy to find.</p>
              <div className="mt-6 flex flex-wrap gap-2">
                {['Matter & particles', 'Relative masses', 'Formula writing', 'Percentage composition'].map((topic) => (
                  <span key={topic} className="rounded-full border border-white bg-white/80 px-3 py-1.5 text-xs font-semibold text-slate-700 shadow-sm">{topic}</span>
                ))}
              </div>
              <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-slate-600">
                <span className="inline-flex items-center gap-1.5"><BookOpen className="h-4 w-4 text-emerald-700" aria-hidden="true" /> 4 learning modules</span>
                <span className="inline-flex items-center gap-1.5"><Calculator className="h-4 w-4 text-sky-700" aria-hidden="true" /> 9 worked examples</span>
                <span className="inline-flex items-center gap-1.5"><CircleHelp className="h-4 w-4 text-orange-700" aria-hidden="true" /> 12 interactive MCQs</span>
              </div>
            </div>
            <div className="rounded-[1.6rem] border border-white/90 bg-white/75 p-3 shadow-[0_18px_40px_-30px_rgba(15,55,38,.45)] backdrop-blur-sm sm:p-5">
              <ChemistryUnit1Diagram />
              <p className="px-3 pb-2 text-center text-xs font-medium text-slate-600">Particles, molecules and ionic formula units at a glance</p>
            </div>
          </div>
        </section>

        <section aria-label="Unit 1 study modules" className="mt-7">
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            {modules.map((module) => (
              <button
                key={module.id}
                type="button"
                onClick={() => setActiveModule(module.id)}
                aria-pressed={activeModule === module.id}
                className={`group min-h-36 rounded-2xl border p-4 text-left shadow-sm transition duration-200 hover:-translate-y-0.5 hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 ${module.classes} ${activeModule === module.id ? 'ring-2 ring-emerald-700 ring-offset-2 ring-offset-[#fbfaf5]' : ''}`}
              >
                <span className="block text-[10px] font-extrabold uppercase tracking-[.18em] opacity-70">{module.eyebrow}</span>
                <span className="mt-2 block text-lg font-bold leading-tight">{module.label}</span>
                <span className="mt-2 block text-xs leading-5 opacity-85">{module.description}</span>
                <span className="mt-3 inline-flex items-center gap-1 text-[11px] font-bold">{module.count}<ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" /></span>
              </button>
            ))}
          </div>
        </section>

        <div className="mt-8 rounded-2xl border border-slate-200 bg-white shadow-[0_16px_42px_-38px_rgba(15,23,42,.55)]">
          <div role="tablist" aria-label="Unit 1 learning modules" onKeyDown={navigateModule} className="flex gap-1 overflow-x-auto border-b border-slate-200 p-2 sm:p-3">
            {modules.map((module) => (
              <button
                key={module.id}
                id={`unit1-tab-${module.id}`}
                type="button"
                role="tab"
                aria-selected={activeModule === module.id}
                aria-controls={`unit1-panel-${module.id}`}
                tabIndex={activeModule === module.id ? 0 : -1}
                onClick={() => setActiveModule(module.id)}
                className={`shrink-0 rounded-xl px-3 py-2.5 text-xs font-bold transition-colors sm:px-4 sm:text-sm ${activeModule === module.id ? 'bg-emerald-800 text-white shadow-sm' : 'text-slate-600 hover:bg-emerald-50 hover:text-emerald-900'}`}
              >{module.label}</button>
            ))}
          </div>

          <div id={`unit1-panel-${activeModule}`} role="tabpanel" aria-labelledby={`unit1-tab-${activeModule}`} className="p-4 sm:p-6 lg:p-8">
            {activeModule === 'notes' && (
              <section aria-labelledby="unit1-notes-heading">
                <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
                  <div><p className="text-xs font-extrabold uppercase tracking-[.16em] text-emerald-800">Learn · Unit 1 scope</p><h2 id="unit1-notes-heading" className="mt-1 text-2xl font-bold text-slate-950 sm:text-3xl">Notes</h2></div>
                  <p className="max-w-xl text-sm leading-6 text-slate-600">The course index stays on the Chemistry page. Use this short contents list to jump within the notes.</p>
                </div>
                <nav aria-label="Notes contents" className="mb-6 flex flex-wrap gap-2">
                  {CHEMISTRY_UNIT1_NOTES.map((section) => <a key={section.id} href={`#${section.id}`} className="rounded-full border border-emerald-100 bg-emerald-50/70 px-3 py-1.5 text-xs font-semibold text-emerald-900 transition-colors hover:bg-emerald-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700">{section.title.replace(/^\d+\. /, '')}</a>)}
                </nav>
                {CHEMISTRY_UNIT1_NOTES.map((section, index) => (
                  <article key={section.id} id={section.id} className="scroll-mt-28 border-t border-slate-100 py-6 first:border-t-0 first:pt-0 last:pb-0">
                    <h3 className="mb-3 flex items-center gap-3 text-xl font-bold text-slate-950 sm:text-2xl"><span className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl text-sm font-extrabold ${index % 2 === 0 ? 'bg-emerald-100 text-emerald-900' : 'bg-amber-100 text-amber-900'}`}>{index + 1}</span>{section.title.replace(/^\d+\. /, '')}</h3>
                    <MathRenderer content={renderTableFormulaMath(section.body)} className="chemistry-unit1-prose max-w-none text-[15px] leading-7 text-slate-700 sm:text-base sm:leading-8" />
                    {section.id === 'atoms-molecules-elements-compounds' && <ChemistryUnit1Diagram />}
                  </article>
                ))}
              </section>
            )}

            {activeModule === 'numericals' && (
              <section aria-labelledby="unit1-numericals-heading">
                <div className="mb-6"><p className="text-xs font-extrabold uppercase tracking-[.16em] text-sky-800">Work through · show the method</p><h2 id="unit1-numericals-heading" className="mt-1 text-2xl font-bold text-slate-950 sm:text-3xl">Numericals & worked examples</h2><p className="mt-2 max-w-3xl text-sm leading-6 text-slate-600">Each solution lists the data, relationship, substitution and a quick check. Relative masses have no units; use units for mass and molar mass.</p></div>
                <div className="grid gap-4 xl:grid-cols-2">
                  {CHEMISTRY_UNIT1_WORKED_EXAMPLES.map((example, index) => (
                    <article key={example.title} className={`rounded-2xl border p-5 sm:p-6 ${index === 5 ? 'border-amber-200 bg-amber-50/65 xl:col-span-2' : 'border-slate-200 bg-white'}`}>
                      <div className="mb-4 flex items-start gap-3"><span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-sky-100 text-sm font-extrabold text-sky-900">{String(index + 1).padStart(2, '0')}</span><div><h3 className="text-lg font-bold text-slate-950">{example.title}</h3><div className="mt-1 text-sm leading-6 text-slate-700"><MathRenderer content={example.question} /></div></div></div>
                      {example.title.toLowerCase().includes('urea') && <UreaStructureDiagram />}
                      <div className="space-y-3">
                        <div className="rounded-xl bg-slate-50 p-3"><p className="text-[10px] font-extrabold uppercase tracking-[.15em] text-slate-500">Given</p><ul className="mt-1 list-inside list-disc space-y-1 text-sm leading-6 text-slate-700">{example.given.map((item) => <li key={item}><MathRenderer content={item} /></li>)}</ul></div>
                        <div className="rounded-xl bg-sky-50 p-3"><p className="text-[10px] font-extrabold uppercase tracking-[.15em] text-sky-800">Formula / method</p><div className="mt-1 text-sm leading-6 text-slate-800"><MathRenderer content={example.formula} /></div></div>
                        <div><p className="text-[10px] font-extrabold uppercase tracking-[.15em] text-slate-500">Substitution and calculation</p><div className="mt-1 space-y-1 text-sm leading-6 text-slate-700">{example.working.map((step) => <div key={step}><MathRenderer content={step} /></div>)}</div></div>
                        <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-3"><p className="text-[10px] font-extrabold uppercase tracking-[.15em] text-emerald-800">Answer</p><div className="mt-1 font-semibold leading-6 text-emerald-950"><MathRenderer content={example.answer} /></div><p className="mt-2 text-xs leading-5 text-slate-600"><strong>Check:</strong> {example.check}</p></div>
                      </div>
                    </article>
                  ))}
                </div>
              </section>
            )}

            {activeModule === 'exercises' && (
              <section aria-labelledby="unit1-exercises-heading">
                <div className="mb-7"><p className="text-xs font-extrabold uppercase tracking-[.16em] text-orange-800">Practice · supplied textbook</p><h2 id="unit1-exercises-heading" className="mt-1 text-2xl font-bold text-slate-950 sm:text-3xl">Exercises & practice</h2><p className="mt-2 max-w-3xl text-sm leading-6 text-slate-600">Choose one answer for each MCQ and check it to see feedback. The written exercise solutions are shown with their numbering and subparts.</p></div>
                <div className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-orange-200 bg-orange-50/70 p-4" aria-live="polite">
                  <div><h3 className="font-bold text-orange-950">Multiple-choice practice</h3><p className="mt-1 text-xs text-orange-900">{checkedCount} of {CHEMISTRY_UNIT1_MCQS.length} checked{checkedCount > 0 ? ` · ${checkedScore} correct` : ''}</p></div>
                  <button type="button" onClick={() => { setSelectedAnswers({}); setCheckedQuestions({}); }} className="inline-flex items-center gap-1.5 rounded-lg border border-orange-200 bg-white px-3 py-2 text-xs font-bold text-orange-900 hover:bg-orange-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-700"><RotateCcw className="h-3.5 w-3.5" aria-hidden="true" /> Reset quiz</button>
                </div>
                <div className="space-y-4">
                  {CHEMISTRY_UNIT1_MCQS.map((question) => {
                    const isChecked = Boolean(checkedQuestions[question.number]);
                    const selected = selectedAnswers[question.number];
                    const isCorrect = question.acceptedAnswers.includes(selected);
                    return (
                      <fieldset key={question.number} className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5">
                        <legend className="max-w-full px-1 text-sm font-bold leading-6 text-slate-950 sm:text-base">{question.number}. <MathRenderer content={question.question} /></legend>
                        <div className="mt-3 grid gap-2 sm:grid-cols-2">
                          {question.choices.map((choice, choiceIndex) => {
                            const choiceId = `unit1-mcq-${question.number}-${choiceIndex}`;
                            return (
                              <label key={choiceId} htmlFor={choiceId} className={`flex cursor-pointer items-start gap-3 rounded-xl border p-3 text-sm leading-6 transition-colors focus-within:outline focus-within:outline-2 focus-within:outline-offset-1 focus-within:outline-emerald-700 ${selected === choiceIndex ? 'border-emerald-500 bg-emerald-50' : 'border-slate-200 hover:border-slate-300 hover:bg-slate-50'} ${isChecked && question.acceptedAnswers.includes(choiceIndex) ? 'border-emerald-400 bg-emerald-50' : ''}`}>
                                <input id={choiceId} type="radio" name={`unit1-mcq-${question.number}`} value={choiceIndex} checked={selected === choiceIndex} onChange={() => { setSelectedAnswers((previous) => ({ ...previous, [question.number]: choiceIndex })); setCheckedQuestions((previous) => ({ ...previous, [question.number]: false })); }} className="mt-1 h-4 w-4 shrink-0 accent-emerald-700" />
                                <span className="font-semibold text-slate-500">{String.fromCharCode(65 + choiceIndex)}.</span><span className="min-w-0 text-slate-700"><MathRenderer content={choice} /></span>
                              </label>
                            );
                          })}
                        </div>
                        <div className="mt-3 flex flex-wrap items-center gap-3">
                          <button type="button" disabled={selected === undefined} onClick={() => checkMcq(question.number)} className="rounded-lg bg-emerald-800 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-900 disabled:cursor-not-allowed disabled:bg-slate-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700">Check answer</button>
                          {isChecked && <button type="button" onClick={() => retryMcq(question.number)} className="inline-flex items-center gap-1 rounded-lg px-3 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"><RotateCcw className="h-3 w-3" aria-hidden="true" /> Try again</button>}
                        </div>
                        {isChecked && (
                          <div role="status" aria-live="polite" className={`mt-3 rounded-xl p-3 text-sm leading-6 ${isCorrect ? 'bg-emerald-50 text-emerald-950' : 'bg-rose-50 text-rose-950'}`}>
                            <p className="font-bold">{isCorrect ? 'Correct.' : 'Not quite.'}</p><p className="mt-1">{question.explanation}</p>
                          </div>
                        )}
                      </fieldset>
                    );
                  })}
                </div>

                <div className="mt-10 border-t border-slate-200 pt-8">
                  <div className="mb-5"><p className="text-xs font-extrabold uppercase tracking-[.16em] text-emerald-800">Textbook · answered in order</p><h3 className="mt-1 text-xl font-bold text-slate-950 sm:text-2xl">Short-answer questions</h3></div>
                  <div className="space-y-4">
                    {CHEMISTRY_UNIT1_SHORT_ANSWERS.map((question) => (
                      <article key={question.number} className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5">
                        <h4 className="font-bold leading-6 text-slate-950">{question.number}. <MathRenderer content={question.question} /></h4>
                        <div className="mt-3 rounded-xl bg-[#f5faf6] p-3.5 text-sm leading-7 text-slate-700 sm:p-4"><MathRenderer content={readableAnswer(question.answer)} /></div>
                      </article>
                    ))}
                  </div>
                </div>

                <div className="mt-10 border-t border-slate-200 pt-8">
                  <div className="mb-5"><p className="text-xs font-extrabold uppercase tracking-[.16em] text-sky-800">Activities · test yourself</p><h3 className="mt-1 text-xl font-bold text-slate-950 sm:text-2xl">Source activities and self-checks</h3></div>
                  <div className="grid gap-3 lg:grid-cols-2">
                    {CHEMISTRY_UNIT1_ACTIVITY_ANSWERS.map((item) => (
                      <article key={item.number} className="min-w-0 rounded-2xl border border-sky-100 bg-sky-50/55 p-4 sm:p-5">
                        <h4 className="font-bold leading-6 text-slate-950">{item.question}</h4>
                        <div className="mt-2 text-sm leading-7 text-slate-700"><MathRenderer content={readableAnswer(item.answer)} /></div>
                      </article>
                    ))}
                  </div>
                </div>
              </section>
            )}

            {activeModule === 'important' && (
              <section aria-labelledby="unit1-important-heading">
                <div className="mb-6 rounded-2xl border border-violet-200 bg-violet-50/75 p-4 sm:p-5">
                  <div className="flex items-start gap-3"><span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-violet-100 text-violet-900"><Sparkles className="h-4.5 w-4.5" aria-hidden="true" /></span><div><p className="text-xs font-extrabold uppercase tracking-[.16em] text-violet-900">Revision · evidence label</p><h2 id="unit1-important-heading" className="mt-1 text-2xl font-bold text-slate-950 sm:text-3xl">Important questions</h2><p className="mt-2 text-sm leading-6 text-slate-700">These are curriculum-based high-yield prompts drawn from the supplied companion notes and core learning outcomes. The NEB model-question portal had no matching Grade 11 Chemistry papers available during this review, so past-paper repetition and exam-year origins are not verified.</p></div></div>
                </div>
                <div className="mb-8 grid gap-3 lg:grid-cols-2">
                  {CHEMISTRY_UNIT1_HIGH_YIELD.map((question) => (
                    <article key={question.number} className="rounded-2xl border border-violet-100 bg-white p-4 sm:p-5">
                      <span className="inline-flex rounded-full bg-violet-50 px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-[.12em] text-violet-900">High-yield · concept</span>
                      <h3 className="mt-3 font-bold leading-6 text-slate-950">{question.number}. <MathRenderer content={question.question} /></h3>
                      <div className="mt-3 border-l-2 border-violet-300 pl-3 text-sm leading-7 text-slate-700"><MathRenderer content={readableAnswer(question.answer)} /></div>
                    </article>
                  ))}
                </div>
                <div className="mb-4"><p className="text-xs font-extrabold uppercase tracking-[.16em] text-sky-800">Calculation practice · answers shown</p><h3 className="mt-1 text-xl font-bold text-slate-950 sm:text-2xl">Numerical revision</h3></div>
                <div className="grid gap-3 lg:grid-cols-2">
                  {CHEMISTRY_UNIT1_HIGH_YIELD_NUMERICALS.map((question) => (
                    <article key={question.number} className="rounded-2xl border border-sky-100 bg-sky-50/50 p-4 sm:p-5">
                      <h4 className="font-bold leading-6 text-slate-950">{question.number}. <MathRenderer content={question.question} /></h4>
                      <div className="mt-3 text-sm leading-7 text-slate-700"><MathRenderer content={readableAnswer(question.answer)} /></div>
                    </article>
                  ))}
                </div>
                <p className="mt-6 rounded-xl bg-slate-50 p-4 text-xs leading-5 text-slate-600">For fully shown methods, open the <button type="button" onClick={() => setActiveModule('numericals')} className="font-bold text-sky-800 underline underline-offset-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700">Numericals module</button>. High-yield identifies curriculum priority only; it is not a claim that these questions appeared in a particular NEB examination.</p>
              </section>
            )}
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-emerald-100 bg-emerald-50/60 p-4 text-sm">
          <span className="text-slate-700">Unit 1 keeps mole calculations and reaction stoichiometry in Unit 2.</span>
          <Link href={SUBJECT_HREF} className="inline-flex items-center gap-2 font-bold text-emerald-900 hover:text-emerald-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700">View all 17 Chemistry units <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
        </div>
      </div>
      <style jsx global>{`
        .chemistry-unit1-prose > * + * { margin-top: 1rem; }
        .chemistry-unit1-prose h3, .chemistry-unit1-prose h4 { color: #0f3b2b; font-weight: 700; margin-top: 1.4rem; }
        .chemistry-unit1-prose ul, .chemistry-unit1-prose ol { padding-left: 1.4rem; }
        .chemistry-unit1-prose ul { list-style: disc; }
        .chemistry-unit1-prose ol { list-style: decimal; }
        .chemistry-unit1-prose li + li { margin-top: .35rem; }
        .chemistry-unit1-prose blockquote { border-left: 3px solid #73b58e; padding-left: .9rem; color: #40584b; }
        @media (prefers-reduced-motion: reduce) {
          .chemistry-unit1-hub *, .chemistry-unit1-hub *::before, .chemistry-unit1-hub *::after { scroll-behavior: auto !important; animation: none !important; transition: none !important; transform: none !important; }
        }
      `}</style>
    </main>
  );
}
