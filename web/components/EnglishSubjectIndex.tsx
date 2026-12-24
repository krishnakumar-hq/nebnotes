'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import {
  BookOpen,
  ArrowRight,
  ArrowLeft,
  Sparkles,
  Search,
  CheckCircle2,
  Clock,
  Layers,
  HelpCircle,
  Award,
  Feather,
  Compass,
  FileText,
  Filter,
} from 'lucide-react';
import { Breadcrumb } from './Breadcrumb';
import { useFreshSubjectEntry } from '../lib/useFreshSubjectEntry';
import { GRADE12_ENGLISH_CHAPTERS } from '../../shared/data/grade12EnglishCurriculum';
import { GRADE12_ENGLISH_QUESTIONS } from '../../shared/data/grade12EnglishQuestions';
import { GRADE12_ENGLISH_IMPORTANT_QUESTIONS } from '../../shared/data/grade12EnglishImportantQuestions';

export function EnglishSubjectIndex() {
  const [searchQuery, setSearchQuery] = useState('');
  useFreshSubjectEntry('g12-eng', () => setSearchQuery(''));

  // Map question counts by chapterId
  const questionCountMap = useMemo(() => {
    const map = new Map<string, number>();
    GRADE12_ENGLISH_QUESTIONS.forEach((q) => {
      map.set(q.chapterId, (map.get(q.chapterId) || 0) + 1);
    });
    return map;
  }, []);

  // Map important question counts
  const iqCountMap = useMemo(() => {
    const map = new Map<string, number>();
    GRADE12_ENGLISH_IMPORTANT_QUESTIONS.forEach((iq) => {
      map.set(iq.chapterId, (map.get(iq.chapterId) || 0) + 1);
    });
    return map;
  }, []);

  // Filtered chapters
  const filteredChapters = useMemo(() => {
    if (!searchQuery.trim()) return GRADE12_ENGLISH_CHAPTERS;
    const q = searchQuery.toLowerCase();
    return GRADE12_ENGLISH_CHAPTERS.filter(
      (c) =>
        c.title.toLowerCase().includes(q) ||
        (c.lessonTitle && c.lessonTitle.toLowerCase().includes(q)) ||
        (c.unitTitle && c.unitTitle.toLowerCase().includes(q)) ||
        (c.description && c.description.toLowerCase().includes(q)) ||
        (c.topics && c.topics.some((t) => t.toLowerCase().includes(q)))
    );
  }, [searchQuery]);

  // Group chapters
  const langDevChapters = useMemo(() => {
    return filteredChapters.filter((c) => c.section?.includes('Language Development') || c.id.startsWith('g12-eng-u'));
  }, [filteredChapters]);

  const shortStories = useMemo(() => {
    return filteredChapters.filter((c) => c.categoryTitle === 'Short Stories' || c.id.startsWith('g12-eng-ss-'));
  }, [filteredChapters]);

  const poems = useMemo(() => {
    return filteredChapters.filter((c) => c.categoryTitle === 'Poems' || c.id.startsWith('g12-eng-pm-'));
  }, [filteredChapters]);

  const essays = useMemo(() => {
    return filteredChapters.filter((c) => c.categoryTitle === 'Essays' || c.id.startsWith('g12-eng-es-'));
  }, [filteredChapters]);

  const plays = useMemo(() => {
    return filteredChapters.filter((c) => c.categoryTitle === 'One Act Plays' || c.id.startsWith('g12-eng-pl-'));
  }, [filteredChapters]);

  const scrollToAnchor = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="g12-english min-h-screen bg-[#F8F8F5] text-[#263238] font-sans pb-24 selection:bg-[#EAF2F1] selection:text-[#244A50]">
      {/* Top Header Bar */}
      <div className="bg-[#FFFFFF] border-b border-[#DCE5E4] px-4 sm:px-6 lg:px-8 py-3.5">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <Link
            href="/grades/12"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#35636A] hover:text-[#244A50] hover:underline transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Grade 12 Subjects</span>
          </Link>
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold px-3 py-1 rounded-full bg-[#EAF2F1] text-[#244A50] border border-[#A8C7C7]">
              Grade 12 Compulsory English (0041)
            </span>
          </div>
        </div>
      </div>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
        <Breadcrumb
          items={[
            { label: 'Grade 12 Subjects', href: '/grades/12' },
            { label: 'Compulsory English' },
          ]}
        />

        {/* =====================================================================
            SUBJECT OVERVIEW HERO CARD
            ===================================================================== */}
        <div className="rounded-3xl border border-[#DCE5E4] bg-[#FFFFFF] p-6 sm:p-10 shadow-sm relative overflow-hidden">
          <div className="absolute top-0 right-0 w-80 h-80 bg-gradient-to-br from-[#EAF2F1] via-[#F5F0E8] to-transparent rounded-bl-full pointer-events-none opacity-60" />
          <div className="relative z-10 space-y-5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-bold px-3 py-1 rounded-full bg-[#35636A] text-white">
                CDC Syllabus 2021 Edition
              </span>
              <span className="text-xs font-semibold px-3 py-1 rounded-full bg-[#F5F0E8] text-[#B88746] border border-[#DCE5E4]">
                Compulsory Subject (All Streams)
              </span>
              <span className="text-xs text-[#78858A] font-medium">
                Subject Code: 0041 • 4 Credit Hours
              </span>
            </div>

            <div className="space-y-2 max-w-3xl">
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#244A50] tracking-tight">
                Grade 12 Compulsory English
              </h1>
              <p className="text-base sm:text-lg text-[#59666B] leading-relaxed">
                Complete, continuous 40-entry curriculum integrating the 20 Language Development skill units and 20 literature selections across Short Stories, Poems, Essays, and One-Act Plays.
              </p>
            </div>

            {/* Curriculum Stats Summary */}
            <div className="pt-3 grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 max-w-3xl">
              <div className="bg-[#F8F8F5] p-3.5 sm:p-4 rounded-2xl border border-[#DCE5E4]">
                <span className="text-xs text-[#78858A] font-semibold uppercase block">Curriculum Total</span>
                <span className="text-xl sm:text-2xl font-extrabold text-[#244A50]">40 Entries</span>
                <span className="text-[11px] text-[#59666B] block mt-0.5">20 Lang + 20 Lit</span>
              </div>
              <div className="bg-[#F8F8F5] p-3.5 sm:p-4 rounded-2xl border border-[#DCE5E4]">
                <span className="text-xs text-[#78858A] font-semibold uppercase block">Solved Questions</span>
                <span className="text-xl sm:text-2xl font-extrabold text-[#35636A]">490+ Solved</span>
                <span className="text-[11px] text-[#59666B] block mt-0.5">Exercises & Grammar</span>
              </div>
              <div className="bg-[#F8F8F5] p-3.5 sm:p-4 rounded-2xl border border-[#DCE5E4]">
                <span className="text-xs text-[#78858A] font-semibold uppercase block">Visual Animations</span>
                <span className="text-xl sm:text-2xl font-extrabold text-[#B88746]">40 Models</span>
                <span className="text-[11px] text-[#59666B] block mt-0.5">Working SVG graphics</span>
              </div>
              <div className="bg-[#F8F8F5] p-3.5 sm:p-4 rounded-2xl border border-[#DCE5E4]">
                <span className="text-xs text-[#78858A] font-semibold uppercase block">Reading Format</span>
                <span className="text-xl sm:text-2xl font-extrabold text-emerald-700">Continuous</span>
                <span className="text-[11px] text-[#59666B] block mt-0.5">Zero module tabs</span>
              </div>
            </div>

            {/* Live Search & Quick Filter */}
            <div className="pt-2 flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-[#78858A] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search any Grade 12 English unit, reading title, author, grammar topic..."
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[#DCE5E4] bg-white text-sm text-[#263238] placeholder-[#78858A] focus:outline-none focus:ring-2 focus:ring-[#A8C7C7] transition-all"
                />
              </div>

              {/* Quick Jump Buttons */}
              <div className="flex flex-wrap items-center gap-1.5 shrink-0">
                <button
                  onClick={() => scrollToAnchor('sec-lang-dev')}
                  className="px-3 py-2 rounded-lg text-xs font-semibold bg-[#EAF2F1] text-[#244A50] hover:bg-[#dbe9e7] transition-colors"
                >
                  Language Dev (20)
                </button>
                <button
                  onClick={() => scrollToAnchor('sec-short-stories')}
                  className="px-3 py-2 rounded-lg text-xs font-semibold bg-[#F5F0E8] text-[#B88746] hover:bg-[#ece2d3] transition-colors"
                >
                  Stories (7)
                </button>
                <button
                  onClick={() => scrollToAnchor('sec-poems')}
                  className="px-3 py-2 rounded-lg text-xs font-semibold bg-[#EAF2F1] text-[#244A50] hover:bg-[#dbe9e7] transition-colors"
                >
                  Poems (5)
                </button>
                <button
                  onClick={() => scrollToAnchor('sec-essays')}
                  className="px-3 py-2 rounded-lg text-xs font-semibold bg-[#F5F0E8] text-[#B88746] hover:bg-[#ece2d3] transition-colors"
                >
                  Essays (5)
                </button>
                <button
                  onClick={() => scrollToAnchor('sec-plays')}
                  className="px-3 py-2 rounded-lg text-xs font-semibold bg-[#EAF2F1] text-[#244A50] hover:bg-[#dbe9e7] transition-colors"
                >
                  Plays (3)
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* =====================================================================
            SECTION ONE — LANGUAGE DEVELOPMENT (20 UNITS)
            ===================================================================== */}
        <section id="sec-lang-dev" className="space-y-6 scroll-mt-20">
          <div className="flex items-center justify-between border-b border-[#DCE5E4] pb-3">
            <div className="flex items-center gap-3">
              <span className="flex items-center justify-center w-8 h-8 rounded-xl bg-[#35636A] text-white font-bold text-sm">
                I
              </span>
              <div>
                <h2 className="text-2xl font-bold text-[#244A50]">Section One: Language Development</h2>
                <p className="text-xs sm:text-sm text-[#59666B]">
                  20 integrated units covering Reading, Vocabulary, Grammar, Writing, Speaking, Listening, and Project Work.
                </p>
              </div>
            </div>
            <span className="text-xs font-bold px-3 py-1 rounded-full bg-[#EAF2F1] text-[#35636A]">
              {langDevChapters.length} Units Visible
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {langDevChapters.map((c) => {
              const qCount = questionCountMap.get(c.id) || 8;
              const iqCount = iqCountMap.get(c.id) || 1;
              return (
                <Link prefetch={false}
                  key={c.id}
                  href={`/subjects/g12-eng/chapters/${c.id}`}
                  className="group rounded-2xl border border-[#DCE5E4] bg-white p-5 sm:p-6 shadow-sm hover:border-[#35636A] hover:shadow-md transition-all flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="px-2.5 py-0.5 rounded-md text-xs font-bold bg-[#EAF2F1] text-[#244A50] border border-[#A8C7C7]">
                        Unit {c.unitNumber}: {c.unitTitle}
                      </span>
                      <span className="text-xs font-semibold text-[#78858A] flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" />
                        {c.estimatedStudyTimeMinutes || 90}m
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-[#244A50] group-hover:text-[#35636A] transition-colors">
                      {c.lessonTitle}
                    </h3>

                    {c.description && (
                      <p className="text-xs sm:text-sm text-[#59666B] line-clamp-2 leading-relaxed">
                        {c.description}
                      </p>
                    )}

                    {c.topics && c.topics.length > 0 && (
                      <div className="pt-1 flex flex-wrap gap-1.5">
                        {c.topics.slice(0, 3).map((t, tIdx) => (
                          <span key={tIdx} className="text-[11px] px-2 py-0.5 rounded bg-[#F8F8F5] text-[#59666B] border border-[#DCE5E4]">
                            {t}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="mt-4 pt-3 border-t border-[#DCE5E4]/60 flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2 text-[#78858A]">
                      <span>{qCount} Solved Qs</span>
                      <span>•</span>
                      <span>{iqCount} Exam Items</span>
                    </div>
                    <span className="font-semibold text-[#35636A] flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                      Study Lesson <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        {/* =====================================================================
            SECTION TWO — LITERATURE (20 SELECTIONS)
            ===================================================================== */}
        <section id="sec-literature" className="space-y-10 pt-4">
          <div className="flex items-center justify-between border-b border-[#DCE5E4] pb-3">
            <div className="flex items-center gap-3">
              <span className="g12-english-gold-marker flex items-center justify-center w-8 h-8 rounded-xl bg-[#B88746] text-white font-bold text-sm">
                II
              </span>
              <div>
                <h2 className="text-2xl font-bold text-[#244A50]">Section Two: Literature</h2>
                <p className="text-xs sm:text-sm text-[#59666B]">
                  20 canonical literary masterpieces organized under 4 genre sections.
                </p>
              </div>
            </div>
            <span className="text-xs font-bold px-3 py-1 rounded-full bg-[#F5F0E8] text-[#B88746]">
              20 Selections
            </span>
          </div>

          {/* GENRE A: SHORT STORIES (7) */}
          <div id="sec-short-stories" className="space-y-4 scroll-mt-20">
            <div className="flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-[#35636A]" />
              <h3 className="text-lg sm:text-xl font-bold text-[#244A50]">A. Short Stories (7)</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {shortStories.map((c) => (
                <Link prefetch={false}
                  key={c.id}
                  href={`/subjects/g12-eng/chapters/${c.id}`}
                  className="group rounded-2xl border border-[#DCE5E4] bg-white p-5 sm:p-6 shadow-sm hover:border-[#35636A] hover:shadow-md transition-all flex flex-col justify-between"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between">
                      <span className="px-2.5 py-0.5 rounded-md text-xs font-bold bg-[#EAF2F1] text-[#244A50] border border-[#A8C7C7]">
                        Story {c.chapterNumberInCategory || c.number - 20}
                      </span>
                      <span className="text-xs text-[#78858A]">{c.estimatedStudyTimeMinutes || 90}m</span>
                    </div>

                    <h4 className="text-lg font-bold text-[#244A50] group-hover:text-[#35636A] transition-colors">
                      {c.lessonTitle || c.title}
                    </h4>

                    {c.description && (
                      <p className="text-xs sm:text-sm text-[#59666B] line-clamp-2 leading-relaxed">
                        {c.description}
                      </p>
                    )}
                  </div>

                  <div className="mt-4 pt-3 border-t border-[#DCE5E4]/60 flex items-center justify-between text-xs">
                    <span className="text-[#78858A]">{questionCountMap.get(c.id) || 12} Solved Items</span>
                    <span className="font-semibold text-[#35636A] flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                      Read Story Analysis <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* GENRE B: POEMS (5) */}
          <div id="sec-poems" className="space-y-4 scroll-mt-20">
            <div className="flex items-center gap-2">
              <Feather className="w-5 h-5 text-[#B88746]" />
              <h3 className="text-lg sm:text-xl font-bold text-[#244A50]">B. Poems (5)</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {poems.map((c) => (
                <Link prefetch={false}
                  key={c.id}
                  href={`/subjects/g12-eng/chapters/${c.id}`}
                  className="group rounded-2xl border border-[#DCE5E4] bg-white p-5 sm:p-6 shadow-sm hover:border-[#B88746] hover:shadow-md transition-all flex flex-col justify-between"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between">
                      <span className="px-2.5 py-0.5 rounded-md text-xs font-bold bg-[#F5F0E8] text-[#B88746] border border-[#DCE5E4]">
                        Poem {c.chapterNumberInCategory || c.number - 27}
                      </span>
                      <span className="text-xs text-[#78858A]">{c.estimatedStudyTimeMinutes || 90}m</span>
                    </div>

                    <h4 className="text-lg font-bold text-[#244A50] group-hover:text-[#B88746] transition-colors">
                      {c.lessonTitle || c.title}
                    </h4>

                    {c.description && (
                      <p className="text-xs sm:text-sm text-[#59666B] line-clamp-2 leading-relaxed">
                        {c.description}
                      </p>
                    )}
                  </div>

                  <div className="mt-4 pt-3 border-t border-[#DCE5E4]/60 flex items-center justify-between text-xs">
                    <span className="text-[#78858A]">{questionCountMap.get(c.id) || 12} Solved Items</span>
                    <span className="font-semibold text-[#B88746] flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                      Read Stanza Analysis <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* GENRE C: ESSAYS (5) */}
          <div id="sec-essays" className="space-y-4 scroll-mt-20">
            <div className="flex items-center gap-2">
              <FileText className="w-5 h-5 text-[#35636A]" />
              <h3 className="text-lg sm:text-xl font-bold text-[#244A50]">C. Essays (5)</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {essays.map((c) => (
                <Link prefetch={false}
                  key={c.id}
                  href={`/subjects/g12-eng/chapters/${c.id}`}
                  className="group rounded-2xl border border-[#DCE5E4] bg-white p-5 sm:p-6 shadow-sm hover:border-[#35636A] hover:shadow-md transition-all flex flex-col justify-between"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between">
                      <span className="px-2.5 py-0.5 rounded-md text-xs font-bold bg-[#EAF2F1] text-[#244A50] border border-[#A8C7C7]">
                        Essay {c.chapterNumberInCategory || c.number - 32}
                      </span>
                      <span className="text-xs text-[#78858A]">{c.estimatedStudyTimeMinutes || 90}m</span>
                    </div>

                    <h4 className="text-lg font-bold text-[#244A50] group-hover:text-[#35636A] transition-colors">
                      {c.lessonTitle || c.title}
                    </h4>

                    {c.description && (
                      <p className="text-xs sm:text-sm text-[#59666B] line-clamp-2 leading-relaxed">
                        {c.description}
                      </p>
                    )}
                  </div>

                  <div className="mt-4 pt-3 border-t border-[#DCE5E4]/60 flex items-center justify-between text-xs">
                    <span className="text-[#78858A]">{questionCountMap.get(c.id) || 11} Solved Items</span>
                    <span className="font-semibold text-[#35636A] flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                      Read Argument Map <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* GENRE D: ONE-ACT PLAYS (3) */}
          <div id="sec-plays" className="space-y-4 scroll-mt-20">
            <div className="flex items-center gap-2">
              <Layers className="w-5 h-5 text-[#B88746]" />
              <h3 className="text-lg sm:text-xl font-bold text-[#244A50]">D. One-Act Plays (3)</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {plays.map((c) => (
                <Link prefetch={false}
                  key={c.id}
                  href={`/subjects/g12-eng/chapters/${c.id}`}
                  className="group rounded-2xl border border-[#DCE5E4] bg-white p-5 sm:p-6 shadow-sm hover:border-[#B88746] hover:shadow-md transition-all flex flex-col justify-between"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between">
                      <span className="px-2.5 py-0.5 rounded-md text-xs font-bold bg-[#F5F0E8] text-[#B88746] border border-[#DCE5E4]">
                        Play {c.chapterNumberInCategory || c.number - 37}
                      </span>
                      <span className="text-xs text-[#78858A]">{c.estimatedStudyTimeMinutes || 100}m</span>
                    </div>

                    <h4 className="text-lg font-bold text-[#244A50] group-hover:text-[#B88746] transition-colors">
                      {c.lessonTitle || c.title}
                    </h4>

                    {c.description && (
                      <p className="text-xs sm:text-sm text-[#59666B] line-clamp-2 leading-relaxed">
                        {c.description}
                      </p>
                    )}
                  </div>

                  <div className="mt-4 pt-3 border-t border-[#DCE5E4]/60 flex items-center justify-between text-xs">
                    <span className="text-[#78858A]">{questionCountMap.get(c.id) || 15} Solved Items</span>
                    <span className="font-semibold text-[#B88746] flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                      Read Dramatic Script <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
