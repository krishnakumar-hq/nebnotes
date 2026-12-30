'use client';
import { useChemistryMcqBank, useChemistryCheckedSetter } from '../hooks/useChemistryMcqBank';
import { ChemistryPreviewContext, ChemistryQuestionContext } from './ChemistryMcqFeedback';
import type { SchoolLessonHubProps } from './SchoolLessonMcqs';
import type { ChemistryUnit2Bank } from '../../shared/data/chemistryUnit2Mcqs.server';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, BookOpen, Calculator, CircleHelp, RotateCcw } from 'lucide-react';
import { MathRenderer } from './MathRenderer';
import { ChemistryMcqFeedback, ChemistryMcqOption } from './ChemistryMcqFeedback';
import { getChemistryMcqOutcome } from '../lib/chemistryMcqFeedback';
import { ChemistryQuestionCard } from './ChemistryQuestionCard';
import { CHEMISTRY_UNIT2_EXERCISES, CHEMISTRY_UNIT2_HIGH_YIELD, CHEMISTRY_UNIT2_NOTES, CHEMISTRY_UNIT2_NUMERICALS, CHEMISTRY_UNIT2_PDF_QUESTIONS, CHEMISTRY_UNIT2_TEXTBOOK_ANSWERS, ChemistryUnit2Module } from '../../shared/data/chemistryUnit2Learning';

const modules: {id:ChemistryUnit2Module;label:string;eyebrow:string;description:string;count:string;classes:string}[] = [
  {id:'notes',label:'Notes',eyebrow:'01 · Learn',description:'Core laws, mole concept and reaction calculations.',count:'8 topics',classes:'border-emerald-200 bg-emerald-50 text-emerald-950'},
  {id:'numericals',label:'Numericals',eyebrow:'02 · Work through',description:'Follow balanced equations from given data to checked answers.',count:`${CHEMISTRY_UNIT2_NUMERICALS.length} worked examples`,classes:'border-sky-200 bg-sky-50 text-sky-950'},
  {id:'exercises',label:'Exercises & Practice',eyebrow:'03 · Practise',description:'Check your understanding, then study complete source solutions.',count:`MCQ practice · ${CHEMISTRY_UNIT2_TEXTBOOK_ANSWERS.length+CHEMISTRY_UNIT2_EXERCISES.length} solutions`,classes:'border-orange-200 bg-orange-50 text-orange-950'},
  {id:'important',label:'Important Questions',eyebrow:'04 · Revise',description:'Work through the supplied notes questions and high-yield review.',count:`${CHEMISTRY_UNIT2_PDF_QUESTIONS.length} source questions`,classes:'border-violet-200 bg-violet-50 text-violet-950'},
];

function Diagram() {
  return <figure className="rounded-2xl border border-emerald-100 bg-white p-4 sm:p-6">
    <svg viewBox="0 0 760 185" role="img" aria-labelledby="stoich-flow-title stoich-flow-desc" className="h-auto w-full">
      <title id="stoich-flow-title">Stoichiometry calculation pathway</title>
      <desc id="stoich-flow-desc">Convert given quantity to moles, use the balanced equation coefficient ratio, then convert to the requested mass, particles or gas volume and check units.</desc>
      <defs><marker id="stoich-arrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L0,6 L7,3 z" fill="#688878"/></marker></defs>
      {[[12,'Given quantity','mass · particles · volume','#fff4df','#c67b13'],[204,'Convert to moles','n = m / M','#eaf5ee','#28734b'],[396,'Use equation ratio','balanced coefficients','#eef5fc','#3979a5'],[588,'Requested result','unit + check','#f5effb','#7554a2']].map(([x,t,s,b,c]) => <g key={String(x)}>
        <rect x={Number(x)} y="46" width="158" height="90" rx="18" fill={String(b)} stroke={String(c)} strokeWidth="1.5"/>
        <text x={Number(x)+79} y="81" textAnchor="middle" fontSize="16" fontWeight="700" fill="#24342d">{String(t)}</text>
        <text x={Number(x)+79} y="108" textAnchor="middle" fontSize="13" fill="#53635c">{String(s)}</text>
      </g>)}
      {[170,362,554].map((x)=><line key={x} x1={x} y1="91" x2={x+27} y2="91" stroke="#688878" strokeWidth="2.5" markerEnd="url(#stoich-arrow)"/>)}
    </svg>
    <figcaption className="mt-2 text-center text-xs font-medium text-slate-600">Use one consistent route: quantity → moles → coefficient ratio → requested unit.</figcaption>
  </figure>;
}

function SolutionCard({item,index,label}:{item:{number:string;question:string;solution:string};index:number;label:string}) {
  const readableSolution = item.solution.includes('|---')
    ? item.solution
    : item.solution
      .replace(/;\s+(?=\S)/g, ';\n')
      .replace(/([.!?])\s+(?=(?:\*\*|[A-Z]))/g, '$1\n\n');
  return <ChemistryQuestionCard id={`unit2-question-${index}`} label={label} question={item.question} answer={readableSolution}/>;
}

export function ChemistryUnit2Hub({ previewItem }: SchoolLessonHubProps) {
  const [active,setActive]=useState<ChemistryUnit2Module>('notes');
  const [answers,setAnswers]=useState<Record<number,number>>({});
  const [checked,setCheckedRaw]=useState<Record<number,boolean>>({});
  const chemistryBank = useChemistryMcqBank<ChemistryUnit2Bank>("g11-chem-stoich-practice", 2, previewItem);
  const CHEMISTRY_UNIT2_MCQS = chemistryBank.items;
  const setChecked = useChemistryCheckedSetter(setCheckedRaw, checked, answers, chemistryBank.check);

  const score=useMemo(()=>CHEMISTRY_UNIT2_MCQS.reduce((s,q)=>s+(checked[q.number]&&answers[q.number]===q.answer?1:0),0),[answers,checked]);
  const count=Object.values(checked).filter(Boolean).length;
  const reset=()=>{setAnswers({});setChecked({});};
  return <ChemistryPreviewContext.Provider value={Boolean(previewItem)}><ChemistryQuestionContext.Provider value={{ unit: 2, positions: chemistryBank.positions }}>{chemistryBank.error && <p role="alert" className="text-red-700">{chemistryBank.error}</p>}{(<main className="chemistry-unit2-hub min-h-screen bg-[#fbfaf5] pb-20 text-slate-800">
    <div className="mx-auto w-full px-3.5 py-7 sm:px-6 lg:px-8">
      <Link href="/subjects/g11-sci-chem" className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-800 hover:text-emerald-950"><ArrowLeft className="h-4 w-4" aria-hidden="true"/> Back to Chemistry units</Link>
      <header className="relative mt-5 overflow-hidden rounded-[2rem] border border-emerald-100 bg-[linear-gradient(118deg,#f1fbf5_0%,#f8fbf8_52%,#fff7e9_100%)] p-5 shadow-sm sm:p-8 lg:p-10">
        <div className="grid items-center gap-7 lg:grid-cols-[1.05fr_.95fr]">
          <div><div className="flex flex-wrap gap-2 text-xs font-bold uppercase tracking-wider"><span className="rounded-full border border-emerald-200 bg-white px-3 py-1.5 text-emerald-900">Grade 11 Chemistry</span><span className="rounded-full border border-orange-200 bg-orange-50 px-3 py-1.5 text-orange-900">Unit 2 · Stoichiometry</span></div>
            <h1 className="mt-5 text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl">Stoichiometry</h1>
            <p className="mt-4 max-w-2xl text-base leading-7 text-slate-700 sm:text-lg">Learn how balanced equations connect particles, moles, masses and gas volumes. The four study modules include worked calculations and answers to the supplied unit questions.</p>
            <div className="mt-6 flex flex-wrap gap-2">{['Combination laws','Mole concept','Limiting reactants','Formula calculations','Percentage yield'].map(x=><span key={x} className="rounded-full border border-white bg-white/85 px-3 py-1.5 text-xs font-semibold text-slate-700">{x}</span>)}</div>
            <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm text-slate-600"><span className="inline-flex items-center gap-1.5"><BookOpen className="h-4 w-4 text-emerald-700"/>8 topics</span><span className="inline-flex items-center gap-1.5"><Calculator className="h-4 w-4 text-sky-700"/>{CHEMISTRY_UNIT2_NUMERICALS.length} worked examples</span><span className="inline-flex items-center gap-1.5"><CircleHelp className="h-4 w-4 text-orange-700"/>{CHEMISTRY_UNIT2_MCQS.length} interactive MCQs</span></div>
          </div><Diagram/>
        </div>
      </header>
      <section aria-label="Unit 2 modules" className="mt-7 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">{modules.map(m=><button key={m.id} onClick={()=>setActive(m.id)} aria-pressed={active===m.id} className={`min-h-36 rounded-2xl border p-4 text-left shadow-sm transition hover:-translate-y-0.5 hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 ${m.classes} ${active===m.id?'ring-2 ring-emerald-700 ring-offset-2':''}`}><span className="text-[10px] font-extrabold uppercase tracking-[.18em] opacity-70">{m.eyebrow}</span><span className="mt-2 block text-lg font-bold">{m.label}</span><span className="mt-2 block text-xs leading-5">{m.description}</span><span className="mt-3 block text-[11px] font-bold">{m.count}</span></button>)}</section>
      <section className="mt-8 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div role="tablist" aria-label="Unit 2 learning modules" className="flex gap-1 overflow-x-auto border-b border-slate-200 p-2 sm:p-3">{modules.map(m=><button key={m.id} id={`unit2-tab-${m.id}`} role="tab" aria-selected={active===m.id} aria-controls={`unit2-panel-${m.id}`} onClick={()=>setActive(m.id)} className={`shrink-0 rounded-xl px-3 py-2.5 text-xs font-bold sm:px-4 sm:text-sm ${active===m.id?'bg-emerald-800 text-white':'text-slate-600 hover:bg-emerald-50'}`}>{m.label}</button>)}</div>
        <div id={`unit2-panel-${active}`} role="tabpanel" aria-labelledby={`unit2-tab-${active}`} className="min-w-0 p-4 sm:p-6 lg:p-8">
          {active==='notes'&&<div><h2 className="text-2xl font-bold text-slate-950 sm:text-3xl">Notes</h2><p className="mt-2 text-sm leading-6 text-slate-600">A guided explanation of the syllabus concepts, with the historical statements updated where modern definitions differ.</p><nav aria-label="Unit 2 notes contents" className="my-5 flex flex-wrap gap-2">{CHEMISTRY_UNIT2_NOTES.map(s=><a key={s.id} href={`#${s.id}`} className="rounded-full border border-emerald-100 bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-900 hover:bg-emerald-100">{s.title}</a>)}</nav><div className="space-y-7">{CHEMISTRY_UNIT2_NOTES.map(s=><article key={s.id} id={s.id} className="scroll-mt-24 border-t border-slate-100 pt-5"><h3 className="text-xl font-bold text-slate-900">{s.title}</h3><div className="mt-3 text-sm leading-7 text-slate-700 sm:text-base"><MathRenderer content={s.body}/></div></article>)}</div><div className="mt-7"><Diagram/></div></div>}
          {active==='numericals'&&<div><h2 className="text-2xl font-bold text-slate-950 sm:text-3xl">Worked numericals</h2><p className="mt-2 text-sm leading-6 text-slate-600">Each calculation identifies data, equation, mole ratio, units and a final check.</p><div className="mt-5 space-y-4">{CHEMISTRY_UNIT2_NUMERICALS.map((q,i)=><SolutionCard key={q.number} item={q} index={i} label={`Worked example ${i+1}`}/>)}</div></div>}
          {active==='exercises'&&<div><h2 className="text-2xl font-bold text-slate-950 sm:text-3xl">Exercises & practice</h2><p className="mt-2 text-sm leading-6 text-slate-600">Select and check each answer for immediate feedback. Worked source answers follow the quiz.</p>
            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-orange-200 bg-orange-50 p-4" aria-live="polite"><p className="text-sm font-semibold text-orange-950">{count} of {CHEMISTRY_UNIT2_MCQS.length} checked{count?` · ${score} correct`:''}</p><button onClick={reset} className="inline-flex items-center gap-2 rounded-lg border border-orange-200 bg-white px-3 py-2 text-xs font-bold text-orange-900"><RotateCcw className="h-4 w-4"/>Reset quiz</button></div>
            <div className="mt-4 space-y-4">{CHEMISTRY_UNIT2_MCQS.map(q=>{const done=Boolean(checked[q.number]);const selected=answers[q.number];const outcome=getChemistryMcqOutcome(done,selected,[q.answer]);return <fieldset key={q.number} className="rounded-2xl border border-slate-200 p-4 sm:p-5"><legend className="max-w-full px-1 text-sm font-bold leading-6 text-slate-950 sm:text-base">{q.number}. <MathRenderer content={q.question}/></legend><div className="mt-3 grid gap-2 sm:grid-cols-2">{q.choices.map((c,i)=><ChemistryMcqOption key={i} name={`u2mcq${q.number}`} value={`${i}`} checked={done} selected={selected===i} isCorrect={q.answer===i} letter={String.fromCharCode(65+i)} onChange={()=>{setAnswers(a=>({...a,[q.number]:i}));setChecked(c=>({...c,[q.number]:false}));}}><MathRenderer content={c}/></ChemistryMcqOption>)}</div><div className="mt-3 flex flex-wrap items-center gap-3"><button onClick={()=>setChecked(c=>({...c,[q.number]:true}))} disabled={selected===undefined} className="rounded-lg bg-emerald-800 px-4 py-2 text-xs font-bold text-white disabled:cursor-not-allowed disabled:opacity-50">Check answer</button>{done&&<ChemistryMcqFeedback outcome={outcome} explanation={q.explanation} correctAnswer={`${String.fromCharCode(65+q.answer)}. ${q.choices[q.answer]}`}/>}</div></fieldset>})}</div>
            <h3 className="mt-9 border-t border-slate-200 pt-6 text-xl font-bold text-slate-950">Practice questions and exercise answers</h3><p className="mt-2 text-sm leading-6 text-slate-600">Questions are numbered in display order within this collection. Source section/page labels remain editorial metadata and are not used as student-facing titles.</p><div className="mt-3">{[...CHEMISTRY_UNIT2_TEXTBOOK_ANSWERS,...CHEMISTRY_UNIT2_EXERCISES].map((q,i)=><SolutionCard key={`${q.number}-${i}`} item={q} index={i} label={`Question ${i+1}`}/>)}</div>
          </div>}
          {active==='important'&&<div><h2 className="text-2xl font-bold text-slate-950 sm:text-3xl">Important questions</h2><p className="mt-2 text-sm leading-6 text-slate-600">Companion-note prompts are presented separately from curriculum-based review questions. None is labelled as a verified past NEB question.</p><div className="mt-5 space-y-3">{CHEMISTRY_UNIT2_PDF_QUESTIONS.map((q,i)=><SolutionCard key={q.number} item={q} index={i} label={`Question ${i+1}`}/>)}</div><h3 className="mt-9 border-t border-slate-200 pt-6 text-xl font-bold text-slate-950">High-yield review · curriculum-based</h3><div className="mt-3">{CHEMISTRY_UNIT2_HIGH_YIELD.map((q,i)=><SolutionCard key={q.number} item={{number:q.number,question:q.question,solution:q.answer}} index={i} label={`Question ${i+1}`}/>)}</div></div>}
        </div>
      </section>
      <footer className="mt-7 rounded-2xl border border-amber-200 bg-amber-50/80 p-4 text-xs leading-5 text-amber-950"><strong>Source corrections:</strong> school STP is taken as 0 °C and 1 atm (22.4 L mol⁻¹); modern SI mole definition uses exact Nₐ. Apparent source typos/inconsistent data are identified beside the relevant answer. Project Work is outside this unit resource.</footer>
    </div>
  </main>)}</ChemistryQuestionContext.Provider></ChemistryPreviewContext.Provider>;
}
