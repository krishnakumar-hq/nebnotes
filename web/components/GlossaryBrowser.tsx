'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { BookOpen, Search, X } from 'lucide-react';
import { MathRenderer } from './MathRenderer';
import type { CurriculumGlossaryEntry } from '../lib/curriculumGlossary';

export function GlossaryBrowser({ entries }: { entries: CurriculumGlossaryEntry[] }) {
  const [query, setQuery] = useState('');
  const [selectedGrade, setSelectedGrade] = useState('all');
  const [selectedSubject, setSelectedSubject] = useState('all');
  const [selectedType, setSelectedType] = useState('all');
  const [visibleCount, setVisibleCount] = useState(60);

  const subjects = useMemo(() => {
    const filtered = entries
      .filter((entry) => selectedGrade === 'all' || entry.sources.some((source) => source.grade === selectedGrade))
      .flatMap((entry) => entry.sources.map((source) => ({
        id: source.subjectId,
        name: source.subjectName,
      })));
    const uniqueSubjects = new Map<string, { id: string; name: string }>();
    filtered.forEach((item) => uniqueSubjects.set(item.id, item));
    const result: Array<{ id: string; name: string }> = [];
    uniqueSubjects.forEach((item) => result.push(item));
    return result.sort((a, b) => a.name.localeCompare(b.name));
  }, [entries, selectedGrade]);

  const filteredEntries = useMemo(() => {
    const needle = query.trim().toLocaleLowerCase();
    return entries.filter((entry) => {
      if (selectedType !== 'all' && entry.category !== selectedType) return false;
      if (selectedGrade !== 'all' && !entry.sources.some((source) => source.grade === selectedGrade)) return false;
      if (selectedSubject !== 'all' && !entry.sources.some((source) => source.subjectId === selectedSubject)) return false;
      if (!needle) return true;
      const sourceText = entry.sources.map((source) =>
        source.grade + ' ' + source.subjectName + ' ' + source.chapterTitle,
      ).join(' ');
      return (entry.term + ' ' + entry.definition + ' ' + sourceText).toLocaleLowerCase().includes(needle);
    });
  }, [entries, query, selectedGrade, selectedSubject, selectedType]);

  const totalAbbreviations = entries.filter((entry) => entry.category === 'abbreviation').length;
  const totalTerms = entries.length - totalAbbreviations;
  const visibleEntries = filteredEntries.slice(0, visibleCount);

  const resetFilters = () => {
    setQuery('');
    setSelectedGrade('all');
    setSelectedSubject('all');
    setSelectedType('all');
    setVisibleCount(60);
  };

  return (
    <main className="min-h-screen bg-white">
      <div className="mx-auto max-w-6xl space-y-8 px-4 py-10 sm:px-6 lg:px-8">
        <header className="max-w-3xl space-y-3">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#DCE5F0] bg-[#F6F9FC] px-3 py-1 text-xs font-semibold text-[#45617F]">
            <BookOpen className="h-3.5 w-3.5" />
            <span>Student reference · Grades 6–12</span>
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-[#1D1D1F] sm:text-4xl">
            Glossary and Abbreviations
          </h1>
          <p className="text-base leading-relaxed text-[#596579] sm:text-lg">
            Search the academic terms, definitions and full forms already documented in learning resources.
            Each entry links to the grade, subject and lesson where it is used.
          </p>
          <div className="flex flex-wrap gap-3 text-sm text-[#52657B]">
            <span className="rounded-full bg-[#F5F5F7] px-3 py-1.5">{totalAbbreviations} abbreviation entries</span>
            <span className="rounded-full bg-[#F5F5F7] px-3 py-1.5">{totalTerms} key terms</span>
            <span className="rounded-full bg-[#F5F5F7] px-3 py-1.5">{entries.length} total entries</span>
          </div>
        </header>

        <section aria-label="Search and filter glossary" className="space-y-4 rounded-2xl border border-[#E5E5EA] bg-[#FAFAFC] p-4 sm:p-5">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#7A8798]" />
            <input
              value={query}
              onChange={(event) => { setQuery(event.target.value); setVisibleCount(60); }}
              placeholder="Search an abbreviation, full form or subject…"
              aria-label="Search glossary"
              className="w-full rounded-xl border border-[#DCE2EA] bg-white py-3 pl-10 pr-4 text-sm text-[#1D1D1F] outline-none focus:border-[#6B8DB5] focus:ring-2 focus:ring-[#B8CBE0]"
            />
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <label className="space-y-1.5 text-xs font-semibold text-[#52657B]">
              Grade
              <select value={selectedGrade} onChange={(event) => { setSelectedGrade(event.target.value); setSelectedSubject('all'); setVisibleCount(60); }} className="w-full rounded-xl border border-[#DCE2EA] bg-white px-3 py-2.5 text-sm font-normal text-[#1D1D1F]">
                <option value="all">All grades</option>
                {['6', '7', '8', '9', '10', '11', '12'].map((grade) => <option key={grade} value={grade}>Grade {grade}</option>)}
              </select>
            </label>
            <label className="space-y-1.5 text-xs font-semibold text-[#52657B]">
              Subject
              <select value={selectedSubject} onChange={(event) => { setSelectedSubject(event.target.value); setVisibleCount(60); }} className="w-full rounded-xl border border-[#DCE2EA] bg-white px-3 py-2.5 text-sm font-normal text-[#1D1D1F]">
                <option value="all">All subjects</option>
                {subjects.map((subject) => <option key={subject.id} value={subject.id}>{subject.name}</option>)}
              </select>
            </label>
            <label className="space-y-1.5 text-xs font-semibold text-[#52657B]">
              Entry type
              <select value={selectedType} onChange={(event) => { setSelectedType(event.target.value); setVisibleCount(60); }} className="w-full rounded-xl border border-[#DCE2EA] bg-white px-3 py-2.5 text-sm font-normal text-[#1D1D1F]">
                <option value="all">All entries</option>
                <option value="abbreviation">Abbreviations</option>
                <option value="key-term">Key terms</option>
              </select>
            </label>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
            <p className="text-[#64748B]">Showing {visibleEntries.length} of {filteredEntries.length} matching entries.</p>
            <button type="button" onClick={resetFilters} className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#315B87] hover:underline">
              <X className="h-3.5 w-3.5" /> Clear filters
            </button>
          </div>
        </section>

        {visibleEntries.length ? (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {visibleEntries.map((entry) => (
              <article key={entry.term + '-' + entry.definition} className="rounded-2xl border border-[#E5E5EA] bg-white p-5 shadow-sm">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="text-lg font-bold text-[#1D3557]">{entry.term}</h2>
                  <span className="rounded-full bg-[#F1F5F9] px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-[#52657B]">
                    {entry.category === 'abbreviation' ? 'Full form' : 'Key term'}
                  </span>
                </div>
                <div className="mt-3 text-sm leading-relaxed text-[#334155]">
                  <MathRenderer content={entry.definition} />
                </div>
                <div className="mt-4 border-t border-[#EEF1F5] pt-3">
                  <p className="mb-2 text-[11px] font-semibold uppercase tracking-wide text-[#8290A2]">Used in</p>
                  <div className="flex flex-wrap gap-2">
                    {entry.sources.slice(0, 3).map((source) => (
                      <Link key={source.href} href={source.href} className="rounded-lg bg-[#F5F7FA] px-2.5 py-1.5 text-xs font-medium text-[#315B87] hover:bg-[#E9F0F7]">
                        Grade {source.grade} · {source.subjectName}
                      </Link>
                    ))}
                    {entry.sources.length > 3 ? <span className="self-center text-xs text-[#8290A2]">+{entry.sources.length - 3} more lessons</span> : null}
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-[#D4DDE8] p-10 text-center">
            <h2 className="text-lg font-semibold text-[#1D3557]">No matching entries</h2>
            <p className="mt-1 text-sm text-[#64748B]">Try a different abbreviation, term, grade or subject.</p>
          </div>
        )}

        {visibleEntries.length < filteredEntries.length ? (
          <div className="flex justify-center">
            <button type="button" onClick={() => setVisibleCount((count) => count + 60)} className="rounded-full border border-[#DCE2EA] bg-white px-5 py-2.5 text-sm font-semibold text-[#315B87] hover:bg-[#F5F7FA]">
              Show more entries
            </button>
          </div>
        ) : null}
      </div>
    </main>
  );
}
