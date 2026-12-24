'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Atom, BookOpen, CircleHelp, FlaskConical, LockKeyhole } from 'lucide-react';
import { GRADE11_CHEMISTRY_AREAS, GRADE11_CHEMISTRY_UNITS, Grade11ChemistryUnit } from '../../shared/data/grade11ChemistryUnits';
import { dataStore } from '../lib/dataStore';
import { Breadcrumb } from './Breadcrumb';
import { useFreshSubjectEntry } from '../lib/useFreshSubjectEntry';

const areaColors: Record<Grade11ChemistryUnit['area'], string> = {
  general: 'border-emerald-100 bg-emerald-50/45',
  inorganic: 'border-orange-100 bg-orange-50/45',
  organic: 'border-violet-100 bg-violet-50/45',
  applied: 'border-sky-100 bg-sky-50/45',
};

const badgeColors: Record<Grade11ChemistryUnit['status'], string> = {
  complete: 'bg-emerald-100 text-emerald-900',
  practice: 'bg-amber-100 text-amber-950',
  'coming-soon': 'bg-slate-100 text-slate-600',
};

export function ChemistrySubjectIndex() {
  const subject = dataStore.getSubjectById('g11-sci-chem');
  const [activeArea, setActiveArea] = useState<string>('all');
  useFreshSubjectEntry('g11-sci-chem', () => setActiveArea('all'));
  const visibleUnits = useMemo(
    () => activeArea === 'all' ? GRADE11_CHEMISTRY_UNITS : GRADE11_CHEMISTRY_UNITS.filter((unit) => unit.area === activeArea),
    [activeArea],
  );
  const publishedCount = GRADE11_CHEMISTRY_UNITS.filter((unit) => unit.status === 'complete').length;
  const practiceCount = GRADE11_CHEMISTRY_UNITS.filter((unit) => unit.status === 'practice').length;

  if (!subject) return null;

  const renderUnit = (unit: Grade11ChemistryUnit) => {
    const canOpen = Boolean(unit.route);
    const className = `chemistry-subject-index__unit-card group relative flex min-h-[230px] flex-col rounded-2xl border p-4 shadow-[0_12px_35px_-34px_rgba(15,23,42,.7)] transition duration-200 sm:p-5 ${areaColors[unit.area]} ${canOpen ? 'hover:-translate-y-0.5 hover:shadow-md' : ''}`;
    const content = (
      <>
        <div className="flex items-start justify-between gap-3">
          <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl border border-white bg-white/80 text-sm font-extrabold text-slate-800 shadow-sm">{String(unit.number).padStart(2, '0')}</span>
          <span className={`inline-flex max-w-[68%] items-center gap-1.5 rounded-full px-2.5 py-1 text-right text-[10px] font-extrabold leading-4 ${badgeColors[unit.status]}`}>
            {unit.status === 'coming-soon' && <LockKeyhole className="h-3 w-3 shrink-0" aria-hidden="true" />}
            {unit.statusLabel}
          </span>
        </div>
        <div className="mt-4">
          <p className="text-[10px] font-extrabold uppercase tracking-[.14em] text-slate-500">Unit {unit.number}</p>
          <h3 className="mt-1 text-lg font-bold leading-snug text-slate-950">{unit.title}</h3>
          <p className="mt-2 text-sm leading-6 text-slate-600">{unit.summary}</p>
        </div>
        <div className="mt-auto pt-4">
          <p className="text-xs leading-5 text-slate-600">{unit.resourceDescription}</p>
          {canOpen ? (
            <span className="mt-3 inline-flex items-center gap-2 text-sm font-bold text-emerald-900 group-hover:text-emerald-700">{unit.status === 'practice' ? 'Open practice question' : 'Open learning modules'} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" /></span>
          ) : (
            <span className="mt-3 inline-flex items-center gap-2 text-xs font-semibold text-slate-500">No lesson link yet</span>
          )}
        </div>
      </>
    );

    return canOpen ? (
      <Link prefetch={false} key={unit.number} href={unit.route!} className={`${className} focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700`} aria-label={`Unit ${unit.number}: ${unit.title}. ${unit.statusLabel}. ${unit.route === '/questions/q-g11-chem-stoich-01' ? 'Open the supplementary practice question.' : 'Open the lesson.'}`}>
        {content}
      </Link>
    ) : (
      <article key={unit.number} className={className} aria-label={`Unit ${unit.number}: ${unit.title}. ${unit.statusLabel}`}>
        {content}
      </article>
    );
  };

  return (
    <main className="chemistry-subject-index min-h-screen bg-[#fbfaf5] pb-16">
      <div className="mx-auto max-w-7xl px-4 py-7 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Link href="/grades/11" className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-800 hover:text-emerald-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700">← Back to Grade 11</Link>
          <div className="flex flex-wrap gap-2 text-xs font-semibold">
            <span className="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-emerald-900">{GRADE11_CHEMISTRY_UNITS.length} textbook units</span>
            <span className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-slate-700">{publishedCount} lessons published</span>
            <span className="rounded-full border border-amber-200 bg-amber-50 px-3 py-1.5 text-amber-950">{practiceCount} practice resource</span>
          </div>
        </div>
        <Breadcrumb items={[{ label: 'Grade 11 Subjects', href: '/grades/11' }, { label: 'Chemistry' }]} />

        <section className="chemistry-subject-index__hero relative mt-5 overflow-hidden rounded-[2rem] border border-emerald-100 bg-[linear-gradient(116deg,#effaf3_0%,#f7fbf8_48%,#fff5e8_100%)] p-5 shadow-[0_18px_55px_-42px_rgba(16,79,54,.45)] sm:p-8 lg:p-10">
          <div className="pointer-events-none absolute -right-14 -top-20 h-64 w-64 rounded-full bg-emerald-200/30 blur-3xl" />
          <div className="relative grid items-center gap-7 lg:grid-cols-[1fr_auto]">
            <div className="max-w-3xl">
              <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-[.16em] text-emerald-900"><span className="rounded-full border border-emerald-200 bg-white/80 px-3 py-1.5">CHEM.201 · Grade 11 Science</span><span className="hidden text-slate-400 sm:inline">CDC Nepal</span></div>
              <h1 className="mt-5 text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl">Chemistry <span className="text-emerald-800">by unit</span></h1>
              <p className="mt-4 max-w-2xl text-base leading-7 text-slate-700 sm:text-lg sm:leading-8">Follow the textbook sequence from chemical fundamentals through inorganic, organic and applied chemistry. Each unit shows whether a complete lesson, a limited practice resource or future notes are available.</p>
              <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm text-slate-600">
                <span className="inline-flex items-center gap-1.5"><BookOpen className="h-4 w-4 text-emerald-700" aria-hidden="true" /> 17 units in textbook order</span>
                <span className="inline-flex items-center gap-1.5"><FlaskConical className="h-4 w-4 text-orange-700" aria-hidden="true" /> 4 chemistry areas</span>
                <span className="inline-flex items-center gap-1.5"><CircleHelp className="h-4 w-4 text-violet-700" aria-hidden="true" /> Availability shown honestly</span>
              </div>
            </div>
            <div className="hidden lg:block" aria-hidden="true">
              <div className="relative grid h-48 w-48 place-items-center rounded-full border border-white bg-white/70 shadow-[0_16px_45px_-28px_rgba(15,73,46,.5)]">
                <Atom className="h-20 w-20 text-emerald-800" strokeWidth={1.2} />
                <span className="absolute right-8 top-7 h-3 w-3 rounded-full bg-orange-400 shadow-[0_0_0_7px_rgba(251,146,60,.13)]" />
                <span className="absolute bottom-7 left-9 h-2.5 w-2.5 rounded-full bg-sky-500 shadow-[0_0_0_7px_rgba(14,165,233,.13)]" />
                <span className="absolute bottom-9 right-6 h-2 w-2 rounded-full bg-violet-500 shadow-[0_0_0_7px_rgba(139,92,246,.12)]" />
              </div>
            </div>
          </div>
        </section>

        <div className="mt-7 flex gap-2 overflow-x-auto pb-1" role="group" aria-label="Filter units by chemistry area">
          <button type="button" onClick={() => setActiveArea('all')} aria-pressed={activeArea === 'all'} className={`shrink-0 rounded-full px-4 py-2 text-xs font-bold ${activeArea === 'all' ? 'bg-emerald-900 text-white' : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50'}`}>All units</button>
          {GRADE11_CHEMISTRY_AREAS.map((area) => (
            <button key={area.key} type="button" onClick={() => setActiveArea(area.key)} aria-pressed={activeArea === area.key} className={`shrink-0 rounded-full px-4 py-2 text-xs font-bold ${activeArea === area.key ? 'bg-emerald-900 text-white' : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50'}`}>{area.label}</button>
          ))}
        </div>

        <div className="mt-5 space-y-9">
          {GRADE11_CHEMISTRY_AREAS.filter((area) => activeArea === 'all' || area.key === activeArea).map((area) => {
            const units = visibleUnits.filter((unit) => unit.area === area.key);
            if (!units.length) return null;
            return (
              <section key={area.key} aria-labelledby={`chem-area-${area.key}`}>
                <div className="mb-4 flex flex-wrap items-end justify-between gap-2 border-b border-slate-200 pb-3">
                  <div><p className="text-[10px] font-extrabold uppercase tracking-[.16em] text-slate-500">{area.range}</p><h2 id={`chem-area-${area.key}`} className="mt-1 text-xl font-bold text-slate-950 sm:text-2xl">{area.label}</h2></div>
                  <span className="text-xs font-semibold text-slate-500">{units.length} {units.length === 1 ? 'unit' : 'units'}</span>
                </div>
                <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">{units.map(renderUnit)}</div>
              </section>
            );
          })}
        </div>

        <aside className="mt-9 rounded-2xl border border-slate-200 bg-white p-4 text-sm leading-6 text-slate-600 sm:p-5">
          <p><strong className="text-slate-900">Curriculum map:</strong> Unit titles and sequence follow the supplied Curriculum Development Centre, <em>Chemistry, Grade 11</em>, first edition (2024), cross-checked against the official Secondary Level Curriculum 2078 scope and sequence. A unit without a linked lesson is shown as coming soon; no blank lesson route is created.</p>
        </aside>
      </div>
    </main>
  );
}
