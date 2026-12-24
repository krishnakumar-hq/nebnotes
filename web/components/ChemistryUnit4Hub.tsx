'use client';
import { useChemistryMcqBank, useChemistryCheckedSetter } from '../hooks/useChemistryMcqBank';
import { ChemistryPreviewContext, ChemistryQuestionContext } from './ChemistryMcqFeedback';
import type { SchoolLessonHubProps } from './SchoolLessonMcqs';
import type { ChemistryUnit4Bank } from '../../shared/data/chemistryUnit4Mcqs.server';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, BookOpen, Calculator, CircleHelp, RotateCcw, Search } from 'lucide-react';
import { MathRenderer } from './MathRenderer';
import { ChemistryMcqFeedback, ChemistryMcqOption } from './ChemistryMcqFeedback';
import { getChemistryMcqOutcome } from '../lib/chemistryMcqFeedback';
import { ChemistryQuestionCard } from './ChemistryQuestionCard';
import { PeriodicElement, PERIODIC_ELEMENTS } from '../../shared/data/chemistryUnit4Elements';
import { CHEMISTRY_UNIT4_ACTIVITIES, CHEMISTRY_UNIT4_EXERCISES, CHEMISTRY_UNIT4_HIGH_YIELD, CHEMISTRY_UNIT4_NOTES, CHEMISTRY_UNIT4_WORKED, ChemistryUnit4Module, Unit4Question } from '../../shared/data/chemistryUnit4Learning';
import { familyColors, PeriodicFilters, PeriodicTable3D } from './PeriodicTable3D';

const modules: { id: ChemistryUnit4Module; label: string; kicker: string; description: string; color: string }[] = [
  { id: 'notes', label: 'Notes', kicker: '01 · Explore', description: 'How the table is built and why elemental properties repeat.', color: 'border-emerald-200 bg-emerald-50 text-emerald-950' },
  { id: 'numericals', label: 'Numericals', kicker: '02 · Apply', description: 'Worked configurations, particle counts and graph interpretation.', color: 'border-sky-200 bg-sky-50 text-sky-950' },
  { id: 'exercises', label: 'Exercises & Practice', kicker: '03 · Practise', description: 'Source MCQs, activities and every readable exercise group.', color: 'border-orange-200 bg-orange-50 text-orange-950' },
  { id: 'important', label: 'Important Questions', kicker: '04 · Review', description: 'Core explanations for periodic trends and classification.', color: 'border-violet-200 bg-violet-50 text-violet-950' },
];

function Diagram() {
  return <figure className="rounded-2xl border border-emerald-100 bg-[#f6faf6] p-4 sm:p-6">
    <svg viewBox="0 0 720 250" role="img" aria-labelledby="u4-trend-title u4-trend-desc" className="h-auto w-full">
      <title id="u4-trend-title">Qualitative periodic trends</title>
      <desc id="u4-trend-desc">Across a period from left to right, effective attraction and electronegativity generally increase while atomic radius and metallic character generally decrease. Down a group, shell count and atomic radius increase while ionization energy and electronegativity generally decrease.</desc>
      <defs><marker id="u4-arrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0 0v6l7-3z" fill="#33795a"/></marker><marker id="u4-arrow-2" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0 0v6l7-3z" fill="#c47d16"/></marker></defs>
      <text x="100" y="38" fontSize="15" fontWeight="700" fill="#244434">Across a period →</text>
      <line x1="80" y1="67" x2="630" y2="67" stroke="#33795a" strokeWidth="3" markerEnd="url(#u4-arrow)"/>
      <text x="120" y="102" fontSize="13" fill="#35483e">Z<tspan baselineShift="sub" fontSize="10">eff</tspan>, ionization energy, electronegativity generally rise</text>
      <text x="120" y="126" fontSize="13" fill="#35483e">Atomic radius and metallic character generally fall</text>
      <line x1="94" y1="170" x2="94" y2="230" stroke="#c47d16" strokeWidth="3" markerEnd="url(#u4-arrow-2)"/>
      <text x="120" y="185" fontSize="15" fontWeight="700" fill="#684317">Down a group ↓</text>
      <text x="290" y="185" fontSize="13" fill="#35483e">Shell number and atomic radius rise</text>
      <text x="290" y="209" fontSize="13" fill="#35483e">Ionization energy and electronegativity generally fall</text>
      <text x="290" y="233" fontSize="11" fill="#64746a">Arrows show broad patterns; local exceptions are explained in the notes.</text>
    </svg>
    <figcaption className="mt-2 text-center text-xs leading-5 text-slate-600">A qualitative map: shell structure, shielding and subshell stability explain the trends.</figcaption>
  </figure>;
}

function QuestionCard({ item, id, label }: { item: Unit4Question; id: string; label: string }) {
  return <ChemistryQuestionCard id={id} label={label} question={item.question} answer={item.solution}/>;
}

function formulaNodes(configuration: string) {
  const pattern = /(\d+[spdf])(\d+)/g;
  const result: React.ReactNode[] = [];
  let last = 0, match: RegExpExecArray | null;
  while ((match = pattern.exec(configuration))) {
    if (match.index > last) result.push(configuration.slice(last, match.index));
    result.push(<span key={`${match.index}-${match[1]}`}>{match[1]}<sup>{match[2]}</sup></span>);
    last = match.index + match[0].length;
  }
  if (last < configuration.length) result.push(configuration.slice(last));
  return result;
}

export function ChemistryUnit4Hub({ previewItem }: SchoolLessonHubProps) {
  const [active, setActive] = useState<ChemistryUnit4Module>('notes');
  const [selectedNumber, setSelectedNumber] = useState(6);
  const [search, setSearch] = useState('');
  const [filters, setFilters] = useState<PeriodicFilters>({ group: '', period: '', block: '', category: '' });
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [checked, setCheckedRaw] = useState<Record<string, boolean>>({});
  const chemistryBank = useChemistryMcqBank<ChemistryUnit4Bank>("g11-chem-c03", 4, previewItem);
  const CHEMISTRY_UNIT4_MCQS = chemistryBank.items;
  const setChecked = useChemistryCheckedSetter(setCheckedRaw, checked, answers, chemistryBank.check);

  const selected = PERIODIC_ELEMENTS[selectedNumber - 1];
  const families = useMemo(() => Array.from(new Set(PERIODIC_ELEMENTS.map((e) => e.category))).sort(), []);
  const suggestions = useMemo(() => {
    const value = search.trim().toLowerCase();
    if (!value) return [];
    return PERIODIC_ELEMENTS.filter((e) => String(e.number) === value || e.name.toLowerCase().includes(value) || e.symbol.toLowerCase() === value).slice(0, 8);
  }, [search]);
  const checkedCount = Object.values(checked).filter(Boolean).length;
  const score = CHEMISTRY_UNIT4_MCQS.reduce((sum, q) => sum + (checked[q.number] && q.answer != null && answers[q.number] === q.answer ? 1 : 0), 0);
  const setFilter = (key: keyof PeriodicFilters, value: string) => setFilters((current) => ({ ...current, [key]: value }));
  const resetQuiz = () => { setAnswers({}); setChecked({}); };

  return <ChemistryPreviewContext.Provider value={Boolean(previewItem)}><ChemistryQuestionContext.Provider value={{ unit: 4, positions: chemistryBank.positions }}>{chemistryBank.error && <p role="alert" className="text-red-700">{chemistryBank.error}</p>}{(<main className="min-h-screen overflow-x-clip bg-[#fbfaf5] pb-20 text-slate-800"><div className="mx-auto w-full px-3.5 py-7 sm:px-6 lg:px-8">
    <Link href="/subjects/g11-sci-chem" className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-800 hover:text-emerald-950"><ArrowLeft className="h-4 w-4" aria-hidden="true"/>Back to Chemistry units</Link>
    <header className="mt-5 rounded-[2rem] border border-emerald-100 bg-[linear-gradient(118deg,#f1fbf5_0%,#f8fbf8_54%,#fff7e9_100%)] p-5 shadow-sm sm:p-8 lg:p-10">
      <div className="grid min-w-0 items-center gap-6 lg:grid-cols-[1fr_.9fr]"><div className="min-w-0"><div className="flex flex-wrap gap-2 text-xs font-bold uppercase tracking-wider"><span className="rounded-full border border-emerald-200 bg-white px-3 py-1.5 text-emerald-900">Grade 11 Chemistry</span><span className="rounded-full border border-orange-200 bg-orange-50 px-3 py-1.5 text-orange-900">Unit 4</span></div>
        <h1 className="mt-5 text-3xl font-bold tracking-tight text-slate-950 sm:text-5xl">Classification of Elements and Periodic Table</h1>
        <p className="mt-4 max-w-2xl text-base leading-7 text-slate-700 sm:text-lg">See how atomic number and electron structure organize the elements, then explore all 118 element positions in an interactive three-dimensional table.</p>
        <div className="mt-6 flex flex-wrap gap-2">{['18 groups · 7 periods','s, p, d and f blocks','Periodic trends','118 searchable elements'].map((x) => <span key={x} className="rounded-full border border-white bg-white/85 px-3 py-1.5 text-xs font-semibold text-slate-700">{x}</span>)}</div>
        <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm text-slate-600"><span className="inline-flex items-center gap-1.5"><BookOpen className="h-4 w-4 text-emerald-700"/>{CHEMISTRY_UNIT4_NOTES.length} topics</span><span className="inline-flex items-center gap-1.5"><Calculator className="h-4 w-4 text-sky-700"/>{CHEMISTRY_UNIT4_WORKED.length} worked examples</span><span className="inline-flex items-center gap-1.5"><CircleHelp className="h-4 w-4 text-orange-700"/>{CHEMISTRY_UNIT4_MCQS.length} source MCQs</span></div>
      </div><Diagram/></div>
    </header>
    <section aria-label="Unit 4 modules" className="mt-7 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">{modules.map((m) => <button key={m.id} type="button" onClick={() => setActive(m.id)} aria-pressed={active === m.id} className={`min-h-36 rounded-2xl border p-4 text-left shadow-sm transition hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 ${m.color} ${active === m.id ? 'ring-2 ring-emerald-700 ring-offset-2' : ''}`}><span className="text-[10px] font-extrabold uppercase tracking-[.18em] opacity-70">{m.kicker}</span><span className="mt-2 block text-lg font-bold">{m.label}</span><span className="mt-2 block text-xs leading-5">{m.description}</span></button>)}</section>
    <section className="mt-8 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div role="tablist" aria-label="Unit 4 learning modules" className="flex gap-1 overflow-x-auto border-b border-slate-200 p-2 sm:p-3">{modules.map((m) => <button key={m.id} id={`u4-tab-${m.id}`} type="button" role="tab" aria-selected={active === m.id} aria-controls="u4-panel" onClick={() => setActive(m.id)} className={`shrink-0 rounded-xl px-3 py-2.5 text-xs font-bold sm:px-4 sm:text-sm ${active === m.id ? 'bg-emerald-800 text-white' : 'text-slate-600 hover:bg-emerald-50'}`}>{m.label}</button>)}</div>
      <div id="u4-panel" role="tabpanel" aria-labelledby={`u4-tab-${active}`} className="min-w-0 p-4 sm:p-6 lg:p-8">
        {active === 'notes' && <div><h2 className="text-2xl font-bold text-slate-950 sm:text-3xl">Explore the periodic table</h2><p className="mt-2 max-w-3xl text-sm leading-6 text-slate-600">Search by name, symbol or atomic number; narrow the display with group, period, block or family filters. Select a tile in the 3D view or the keyboard-accessible table for its data.</p>
          <div className="mt-5 grid gap-4 xl:grid-cols-[minmax(0,1fr)_19rem]">
            <div className="min-w-0 rounded-2xl border border-emerald-100 bg-[#f8fbf8] p-3 sm:p-4">
              <label htmlFor="periodic-search" className="text-xs font-bold text-slate-700">Find an element</label><div className="relative mt-1"><Search className="absolute left-3 top-3 h-4 w-4 text-slate-400" aria-hidden="true"/><input id="periodic-search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Name, symbol or atomic number" className="w-full rounded-xl border border-slate-300 bg-white py-2.5 pl-9 pr-3 text-sm outline-none focus:border-emerald-700 focus:ring-2 focus:ring-emerald-100" aria-controls="periodic-suggestions" aria-autocomplete="list"/>
                {suggestions.length > 0 && <div id="periodic-suggestions" role="listbox" className="absolute z-20 mt-1 max-h-56 w-full overflow-auto rounded-xl border border-slate-200 bg-white p-1 shadow-lg">{suggestions.map((element) => <button key={element.number} type="button" role="option" aria-selected={selectedNumber === element.number} onClick={() => { setSelectedNumber(element.number); setSearch(''); }} className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-sm hover:bg-emerald-50"><strong className="w-8 text-emerald-800">{element.symbol}</strong><span>{element.name}</span><span className="ml-auto text-xs text-slate-500">{element.number}</span></button>)}</div>}
              </div>
              <div className="mt-3 grid gap-2 sm:grid-cols-2 xl:grid-cols-4">
                <SelectFilter label="Group" value={filters.group} onChange={(v) => setFilter('group', v)} values={Array.from({ length: 18 }, (_, i) => String(i + 1))}/>
                <SelectFilter label="Period" value={filters.period} onChange={(v) => setFilter('period', v)} values={Array.from({ length: 7 }, (_, i) => String(i + 1))}/>
                <SelectFilter label="Block" value={filters.block} onChange={(v) => setFilter('block', v)} values={['s', 'p', 'd', 'f']}/>
                <SelectFilter label="Family" value={filters.category} onChange={(v) => setFilter('category', v)} values={families}/>
              </div>
              <div className="mt-3 flex flex-wrap gap-2">{(['alkali metal','alkaline earth metal','transition metal','post-transition metal','metalloid','nonmetal','halogen','noble gas','lanthanide','actinide'] as const).map((family) => <span key={family} className="inline-flex items-center gap-1.5 rounded-full border border-white bg-white px-2.5 py-1 text-[10px] font-semibold capitalize text-slate-700"><i aria-hidden="true" className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: familyColors[family] }}/>{family}</span>)}</div>
              <div className="mt-2"><PeriodicTable3D selectedNumber={selectedNumber} onSelect={setSelectedNumber} filters={filters}/></div>
              <button type="button" onClick={() => { setFilters({ group: '', period: '', block: '', category: '' }); setSearch(''); setSelectedNumber(6); }} className="mt-3 inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50"><RotateCcw className="h-3.5 w-3.5"/>Clear search and filters</button>
            </div>
            <aside aria-live="polite" className="rounded-2xl border border-emerald-200 bg-[linear-gradient(160deg,#f0faf3,#fffaf0)] p-5">
              <div className="flex items-start justify-between gap-2"><div><span className="text-xs font-bold uppercase tracking-wider text-emerald-800">Selected element</span><p className="mt-1 text-xs text-slate-500">Atomic number {selected.number}</p></div><span className="rounded-full border border-white bg-white/80 px-2.5 py-1 text-xs font-bold capitalize text-slate-700">{selected.block}-block</span></div>
              <div className="mt-4 flex items-end gap-3"><span className="text-5xl font-black tracking-tight text-slate-950">{selected.symbol}</span><span className="pb-1 text-lg font-semibold text-slate-700">{selected.name}</span></div>
              <dl className="mt-5 grid grid-cols-2 gap-x-3 gap-y-4 text-sm"><Detail label="Group" value={selected.group ? String(selected.group) : 'Detached f-series'}/><Detail label="Period" value={String(selected.period)}/><Detail label="Block" value={`${selected.block}-block`}/><Detail label="Classification" value={selected.category}/></dl>
              <div className="mt-5 border-t border-emerald-200 pt-4"><dt className="text-xs font-bold text-slate-600">Atomic weight / mass number</dt><dd className="mt-1 font-mono text-base font-bold text-slate-950">{selected.atomicWeight}{selected.atomicWeight.startsWith('(') ? <span className="ml-2 text-xs font-medium text-slate-600">longest-lived isotope mass number</span> : <span className="ml-2 text-xs font-medium text-slate-600">standard atomic weight (u)</span>}</dd></div>
              <div className="mt-4 border-t border-emerald-200 pt-4"><dt className="text-xs font-bold text-slate-600">Ground-state electron configuration</dt><dd className="mt-1 break-words font-mono text-sm leading-6 text-slate-900">{formulaNodes(selected.electronConfiguration)}</dd>{selected.configurationPredicted && <p className="mt-1 text-xs font-semibold text-amber-800">Configuration is marked as predicted in the source dataset.</p>}</div>
              {selected.group == null && <p className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs leading-5 text-amber-950">Lanthanoids and actinoids are conventionally drawn in detached rows to save space; their group assignment is not represented as a single number here.</p>}
            </aside>
          </div>
          <nav aria-label="Notes contents" className="mt-7 rounded-2xl border border-emerald-100 bg-emerald-50/60 p-4"><h3 className="text-sm font-bold text-emerald-950">In these notes</h3><ol className="mt-2 grid gap-x-5 gap-y-1 text-sm sm:grid-cols-2">{CHEMISTRY_UNIT4_NOTES.map((section) => <li key={section.id}><a href={`#${section.id}`} className="text-emerald-900 underline decoration-emerald-300 underline-offset-2 hover:decoration-emerald-800">{section.title}</a></li>)}</ol></nav>
          <div className="mt-7 space-y-7">{CHEMISTRY_UNIT4_NOTES.map((section) => <article key={section.id} id={section.id} className="scroll-mt-24 border-t border-slate-100 pt-5"><h3 className="text-xl font-bold text-slate-950">{section.title}</h3><div className="mt-3 text-sm leading-7 text-slate-700 sm:text-base"><MathRenderer content={section.body}/></div></article>)}</div>
        </div>}
        {active === 'numericals' && <div><h2 className="text-2xl font-bold text-slate-950 sm:text-3xl">Worked examples</h2><p className="mt-2 max-w-3xl text-sm leading-6 text-slate-600">The source chapter has no stand-alone formula-based numerical exercise. These examples work through the electron counts, configurations and graph comparisons the chapter asks students to interpret.</p><div className="mt-5">{CHEMISTRY_UNIT4_WORKED.map((q, i) => <QuestionCard key={q.number} item={q} id={`u4-worked-${i}`} label={`Worked example ${i+1}`}/>)}</div><div className="mt-6"><Diagram/></div></div>}
        {active === 'exercises' && <div><h2 className="text-2xl font-bold text-slate-950 sm:text-3xl">Exercises & practice</h2><p className="mt-2 text-sm leading-6 text-slate-600">Answers follow the source’s activity and exercise order. Printed numbering is preserved; missing labels, ambiguous options and unavailable figures are called out where they occur.</p>
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-orange-200 bg-orange-50 p-4" aria-live="polite"><p className="text-sm font-semibold text-orange-950">{checkedCount} of {CHEMISTRY_UNIT4_MCQS.length} checked · {score} unambiguous correct</p><button type="button" onClick={resetQuiz} className="inline-flex items-center gap-2 rounded-lg border border-orange-200 bg-white px-3 py-2 text-xs font-bold text-orange-900"><RotateCcw className="h-4 w-4"/>Reset quiz</button></div>
          <nav aria-label="Exercise contents" className="mt-4 flex flex-wrap gap-2 text-xs font-bold"><a href="#u4-source-mcqs" className="rounded-full border border-emerald-200 px-3 py-2 text-emerald-900">Source MCQs</a><a href="#u4-activities" className="rounded-full border border-emerald-200 px-3 py-2 text-emerald-900">Activities</a><a href="#u4-short-answers" className="rounded-full border border-emerald-200 px-3 py-2 text-emerald-900">Short answers</a><a href="#u4-long-answers" className="rounded-full border border-emerald-200 px-3 py-2 text-emerald-900">Long answers</a></nav>
          <h3 id="u4-source-mcqs" className="mt-8 border-t border-slate-200 pt-6 text-xl font-bold text-slate-950">Source MCQs</h3>
          <div className="mt-4 space-y-4">{CHEMISTRY_UNIT4_MCQS.map((q, index) => { const done = Boolean(checked[q.number]); const selectedAnswer = answers[q.number]; const outcome = getChemistryMcqOutcome(done, selectedAnswer, q.answer == null ? null : [q.answer]); return <fieldset key={q.number} className="rounded-2xl border border-slate-200 p-4 sm:p-5"><legend className="max-w-full px-1 text-sm font-bold leading-6 text-slate-950 sm:text-base">Question {index + 1} · <MathRenderer content={q.question}/></legend><div className="mt-3 grid gap-2 sm:grid-cols-2">{q.choices.map((choice, i) => <ChemistryMcqOption key={i} name={`u4mcq-${q.number}`} value={`${i}`} checked={done} selected={selectedAnswer === i} isCorrect={q.answer === i} hasUniqueAnswer={q.answer != null} letter={String.fromCharCode(65 + i)} onChange={() => { setAnswers((a) => ({ ...a, [q.number]: i })); setChecked((c) => ({ ...c, [q.number]: false })); }}><MathRenderer content={choice}/></ChemistryMcqOption>)}</div><div className="mt-3 flex flex-wrap items-center gap-3"><button type="button" onClick={() => setChecked((c) => ({ ...c, [q.number]: true }))} disabled={selectedAnswer === undefined} className="rounded-lg bg-emerald-800 px-4 py-2 text-xs font-bold text-white disabled:cursor-not-allowed disabled:opacity-50">Check answer</button>{done && <ChemistryMcqFeedback outcome={outcome} explanation={q.explanation} correctAnswer={q.answer == null ? undefined : `${String.fromCharCode(65 + q.answer)}. ${q.choices[q.answer]}`}/>}</div></fieldset>; })}</div>
          <h3 id="u4-activities" className="mt-10 border-t border-slate-200 pt-6 text-xl font-bold text-slate-950">Conceptual activities</h3>{CHEMISTRY_UNIT4_ACTIVITIES.map((q, i) => <QuestionCard key={q.number} item={q} id={`u4-activity-${i}`} label={`Question ${i+1}`}/>)}
          <h3 id="u4-short-answers" className="mt-10 border-t border-slate-200 pt-6 text-xl font-bold text-slate-950">Short-answer questions</h3>{CHEMISTRY_UNIT4_EXERCISES.slice(0, 11).map((q, i) => <QuestionCard key={q.number} item={q} id={`u4-short-${i}`} label={`Question ${i+1}`}/>)}
          <h3 id="u4-long-answers" className="mt-10 border-t border-slate-200 pt-6 text-xl font-bold text-slate-950">Long-answer questions</h3>{CHEMISTRY_UNIT4_EXERCISES.slice(11).map((q, i) => <QuestionCard key={q.number} item={q} id={`u4-long-${i}`} label={`Question ${i+1}`}/>)}
          <aside className="mt-7 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-950"><strong>Source notes:</strong> this textbook edition moves from short-answer Question 11 to long-answer Question 17; Questions 12–16 are not printed in this unit and have not been invented. The source MCQ after Q8 is unnumbered, Q10 has two synonymous correct choices, Q2 mixes legacy and IUPAC group numbering, and Q4 lacks a defined quantitative metallicity measure. These issues are identified in the relevant answers. Project Work is excluded.</aside>
        </div>}
        {active === 'important' && <div><h2 className="text-2xl font-bold text-slate-950 sm:text-3xl">Important questions</h2><p className="mt-2 text-sm leading-6 text-slate-600">Curriculum-focused review questions with concise, exam-ready explanations; these are not labelled as past NEB questions.</p>{CHEMISTRY_UNIT4_HIGH_YIELD.map((q, i) => <QuestionCard key={q.number} item={q} id={`u4-review-${i}`} label={`Question ${i+1}`}/>)}</div>}
      </div>
    </section>
    <footer className="mt-7 rounded-2xl border border-slate-200 bg-white p-4 text-xs leading-6 text-slate-600"><strong className="text-slate-800">Element-data note:</strong> element identities/configurations are bundled locally from PubChem (NLM); atomic weights and isotope mass-number notation are cross-checked against NIST SP 966, June 2024 and IUPAC/CIAAW. Superheavy configurations labelled “predicted” remain labelled as such. The f-block/group-3 display convention is stated in the notes. Data sources: <a className="text-emerald-800 underline" href="https://pubchem.ncbi.nlm.nih.gov/periodic-table" target="_blank" rel="noreferrer">PubChem/NLM periodic table</a>, <a className="text-emerald-800 underline" href="https://www.nist.gov/pml/periodic-table-elements" target="_blank" rel="noreferrer">NIST Periodic Table (SP 966, June 2024)</a>, <a className="text-emerald-800 underline" href="https://iupac.org/what-we-do/periodic-table-of-elements/" target="_blank" rel="noreferrer">IUPAC Periodic Table</a>. NLM is acknowledged for its public-domain government data.</footer>
  </div></main>)}</ChemistryQuestionContext.Provider></ChemistryPreviewContext.Provider>;
}

function SelectFilter({ label, value, values, onChange }: { label: string; value: string; values: string[]; onChange: (value: string) => void }) {
  return <label className="text-[11px] font-bold text-slate-600">{label}<select value={value} onChange={(event) => onChange(event.target.value)} className="mt-1 block w-full rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-xs text-slate-800 focus:border-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-100"><option value="">All</option>{values.map((v) => <option key={v} value={v}>{label === 'Family' ? v : label === 'Block' ? `${v}-block` : v}</option>)}</select></label>;
}
function Detail({ label, value }: { label: string; value: string }) { return <div><dt className="text-[11px] font-bold uppercase tracking-wider text-slate-500">{label}</dt><dd className="mt-0.5 break-words font-semibold capitalize text-slate-900">{value}</dd></div>; }
