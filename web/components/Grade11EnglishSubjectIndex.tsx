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
import { useNavigationMemoryState } from '../lib/useNavigationMemoryState';
import { GRADE11_ENGLISH_CHAPTERS } from '../../shared/data/grade11EnglishCurriculum';
import { GRADE11_ENGLISH_QUESTIONS } from '../../shared/data/grade11EnglishQuestions';
import { GRADE11_ENGLISH_IMPORTANT_QUESTIONS } from '../../shared/data/grade11EnglishImportantQuestions';

export function Grade11EnglishSubjectIndex() {
  const [searchQuery, setSearchQuery] = useNavigationMemoryState('g11-eng', 'search-query', '');
  const [selectedCategory, setSelectedCategory] = useNavigationMemoryState<'all' | 'language' | 'stories' | 'poems' | 'essays' | 'plays'>(
    'g11-eng', 'selected-category', 'all'
  );

  // Map question counts by chapterId
  const questionCountMap = useMemo(() => {
    const map = new Map<string, number>();
    GRADE11_ENGLISH_QUESTIONS.forEach((q) => {
      map.set(q.chapterId, (map.get(q.chapterId) || 0) + 1);
    });
    return map;
  }, []);

  // Map important question counts
  const iqCountMap = useMemo(() => {
    const map = new Map<string, number>();
    GRADE11_ENGLISH_IMPORTANT_QUESTIONS.forEach((iq) => {
      map.set(iq.chapterId, (map.get(iq.chapterId) || 0) + 1);
    });
    return map;
  }, []);

  // Filtered chapters
  const filteredChapters = useMemo(() => {
    let list = GRADE11_ENGLISH_CHAPTERS;

    if (selectedCategory === 'language') {
      list = list.filter((c) => c.section?.includes('Language Development') || c.id.startsWith('g11-eng-u'));
    } else if (selectedCategory === 'stories') {
      list = list.filter((c) => c.categoryTitle === 'Short Stories' || c.id.startsWith('g11-eng-ss-'));
    } else if (selectedCategory === 'poems') {
      list = list.filter((c) => c.categoryTitle === 'Poems' || c.id.startsWith('g11-eng-pm-'));
    } else if (selectedCategory === 'essays') {
      list = list.filter((c) => c.categoryTitle === 'Essays' || c.id.startsWith('g11-eng-es-'));
    } else if (selectedCategory === 'plays') {
      list = list.filter((c) => c.categoryTitle === 'One Act Plays' || c.id.startsWith('g11-eng-pl-'));
    }

    if (!searchQuery.trim()) return list;
    const q = searchQuery.toLowerCase();
    return list.filter(
      (c) =>
        c.title.toLowerCase().includes(q) ||
        (c.lessonTitle && c.lessonTitle.toLowerCase().includes(q)) ||
        (c.unitTitle && c.unitTitle.toLowerCase().includes(q)) ||
        (c.description && c.description.toLowerCase().includes(q)) ||
        (c.topics && c.topics.some((t) => t.toLowerCase().includes(q)))
    );
  }, [selectedCategory, searchQuery]);

  const langDevCount = useMemo(() => {
    return GRADE11_ENGLISH_CHAPTERS.filter((c) => c.section?.includes('Language Development') || c.id.startsWith('g11-eng-u')).length;
  }, []);

  const storiesCount = useMemo(() => {
    return GRADE11_ENGLISH_CHAPTERS.filter((c) => c.categoryTitle === 'Short Stories' || c.id.startsWith('g11-eng-ss-')).length;
  }, []);

  const poemsCount = useMemo(() => {
    return GRADE11_ENGLISH_CHAPTERS.filter((c) => c.categoryTitle === 'Poems' || c.id.startsWith('g11-eng-pm-')).length;
  }, []);

  const essaysCount = useMemo(() => {
    return GRADE11_ENGLISH_CHAPTERS.filter((c) => c.categoryTitle === 'Essays' || c.id.startsWith('g11-eng-es-')).length;
  }, []);

  const playsCount = useMemo(() => {
    return GRADE11_ENGLISH_CHAPTERS.filter((c) => c.categoryTitle === 'One Act Plays' || c.id.startsWith('g11-eng-pl-')).length;
  }, []);

  return (
    <div className="g11-english min-h-screen bg-[#FAF8F8] text-[#302A30] pb-24 antialiased selection:bg-[#F4E9E5] selection:text-[#554052]">
      {/* Top Header Sticky Breadcrumb Bar */}
      <div className="bg-white/90 backdrop-blur-md border-b border-[#E6DDE4] sticky top-0 z-30">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between gap-4">
          <Link
            href="/grades/11"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#795D73] hover:text-[#554052] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Grade 11 Subjects</span>
          </Link>

          <Breadcrumb
            items={[
              { label: 'Grade 11 Subjects', href: '/grades/11' },
              { label: 'Compulsory English (Grade 11)' },
            ]}
          />
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Subject Hero Header Card */}
        <section className="bg-white rounded-3xl p-7 sm:p-10 border border-[#E6DDE4] shadow-xs space-y-6 relative overflow-hidden">
          <div className="space-y-4 max-w-3xl relative z-10">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-bold px-3 py-1 rounded-full bg-[#F2ECF1] text-[#554052] border border-[#E6DDE4] uppercase tracking-wider">
                Eng. 003 • Class 11 • All Streams
              </span>
              <span className="text-xs font-semibold px-3 py-1 rounded-full bg-[#F7F0E8] text-[#B77B58] border border-[#E6DDE4]">
                40 Official Curriculum Entries
              </span>
              <span className="text-xs font-medium px-3 py-1 rounded-full bg-[#FAF8F8] text-[#817882] border border-[#E6DDE4]">
                Credit Hours: 4
              </span>
            </div>

            <div>
              <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#554052] tracking-tight leading-tight">
                Compulsory English (Grade 11)
              </h1>
              <p className="text-lg sm:text-xl font-medium text-[#795D73] mt-1 font-nepali">
                अनिवार्य अंग्रेजी (कक्षा ११)
              </p>
            </div>

            <p className="text-base sm:text-[17px] text-[#625A62] leading-relaxed">
              Complete Curriculum Development Centre (CDC) curriculum framework organized into two standardized modules:
              Section I features 20 comprehensive Language Development units with functional grammar and vocabulary;
              Section II features 20 rich Literature selections spanning Short Stories, Poetry, Critical Essays, and One-Act Plays.
            </p>
          </div>

          {/* Quick Metrics Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-[#F2ECF1] relative z-10">
            <div className="rounded-xl bg-[#FAF8F8] p-3.5 border border-[#E6DDE4]">
              <span className="text-xs font-bold text-[#817882] uppercase tracking-wider block">
                Total Chapters
              </span>
              <span className="text-2xl font-bold text-[#554052] mt-0.5 block">40</span>
              <span className="text-[11px] text-[#625A62] mt-0.5 block">20 Lang + 20 Lit</span>
            </div>
            <div className="rounded-xl bg-[#FAF8F8] p-3.5 border border-[#E6DDE4]">
              <span className="text-xs font-bold text-[#817882] uppercase tracking-wider block">
                Solved Questions
              </span>
              <span className="text-2xl font-bold text-[#795D73] mt-0.5 block">
                {GRADE11_ENGLISH_QUESTIONS.length}
              </span>
              <span className="text-[11px] text-[#625A62] mt-0.5 block">Full Model Solutions</span>
            </div>
            <div className="rounded-xl bg-[#FAF8F8] p-3.5 border border-[#E6DDE4]">
              <span className="text-xs font-bold text-[#817882] uppercase tracking-wider block">
                Important Qs
              </span>
              <span className="text-2xl font-bold text-[#B77B58] mt-0.5 block">
                {GRADE11_ENGLISH_IMPORTANT_QUESTIONS.length}
              </span>
              <span className="text-[11px] text-[#625A62] mt-0.5 block">High Board Probability</span>
            </div>
            <div className="rounded-xl bg-[#FAF8F8] p-3.5 border border-[#E6DDE4]">
              <span className="text-xs font-bold text-[#817882] uppercase tracking-wider block">
                Animations
              </span>
              <span className="text-2xl font-bold text-[#554052] mt-0.5 block">40</span>
              <span className="text-[11px] text-[#625A62] mt-0.5 block">Bespoke Educational</span>
            </div>
          </div>
        </section>

        {/* Search & Category Filter Controls */}
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            {/* Live Search Input */}
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-[#817882] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by title, author, topic, or grammar rule..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[#E6DDE4] bg-white text-sm text-[#302A30] placeholder-[#817882] focus:outline-none focus:border-[#C7ACBE] focus:ring-2 focus:ring-[#C7ACBE]/20 transition-all shadow-2xs"
              />
            </div>

            {/* Results Counter */}
            <span className="text-xs font-semibold text-[#817882]">
              Showing {filteredChapters.length} of {GRADE11_ENGLISH_CHAPTERS.length} Entries
            </span>
          </div>

          {/* Category Filter Chips */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 text-xs font-medium">
            <button
              type="button"
              onClick={() => setSelectedCategory('all')}
              aria-pressed={selectedCategory === 'all'}
              data-category-filter="all"
              className={`px-3.5 py-1.5 rounded-xl border transition-all whitespace-nowrap ${
                selectedCategory === 'all'
                  ? 'bg-[#554052] text-white border-[#554052] shadow-xs font-bold'
                  : 'bg-white text-[#625A62] border-[#E6DDE4] hover:bg-[#F2ECF1] hover:text-[#554052]'
              }`}
            >
              All Chapters (40)
            </button>
            <button
              type="button"
              onClick={() => setSelectedCategory('language')}
              aria-pressed={selectedCategory === 'language'}
              data-category-filter="language"
              className={`px-3.5 py-1.5 rounded-xl border transition-all whitespace-nowrap ${
                selectedCategory === 'language'
                  ? 'bg-[#554052] text-white border-[#554052] shadow-xs font-bold'
                  : 'bg-white text-[#625A62] border-[#E6DDE4] hover:bg-[#F2ECF1] hover:text-[#554052]'
              }`}
            >
              Language Development ({langDevCount})
            </button>
            <button
              type="button"
              onClick={() => setSelectedCategory('stories')}
              aria-pressed={selectedCategory === 'stories'}
              data-category-filter="stories"
              className={`px-3.5 py-1.5 rounded-xl border transition-all whitespace-nowrap ${
                selectedCategory === 'stories'
                  ? 'bg-[#554052] text-white border-[#554052] shadow-xs font-bold'
                  : 'bg-white text-[#625A62] border-[#E6DDE4] hover:bg-[#F2ECF1] hover:text-[#554052]'
              }`}
            >
              Short Stories ({storiesCount})
            </button>
            <button
              type="button"
              onClick={() => setSelectedCategory('poems')}
              aria-pressed={selectedCategory === 'poems'}
              data-category-filter="poems"
              className={`px-3.5 py-1.5 rounded-xl border transition-all whitespace-nowrap ${
                selectedCategory === 'poems'
                  ? 'bg-[#554052] text-white border-[#554052] shadow-xs font-bold'
                  : 'bg-white text-[#625A62] border-[#E6DDE4] hover:bg-[#F2ECF1] hover:text-[#554052]'
              }`}
            >
              Poems ({poemsCount})
            </button>
            <button
              type="button"
              onClick={() => setSelectedCategory('essays')}
              aria-pressed={selectedCategory === 'essays'}
              data-category-filter="essays"
              className={`px-3.5 py-1.5 rounded-xl border transition-all whitespace-nowrap ${
                selectedCategory === 'essays'
                  ? 'bg-[#554052] text-white border-[#554052] shadow-xs font-bold'
                  : 'bg-white text-[#625A62] border-[#E6DDE4] hover:bg-[#F2ECF1] hover:text-[#554052]'
              }`}
            >
              Essays ({essaysCount})
            </button>
            <button
              type="button"
              onClick={() => setSelectedCategory('plays')}
              aria-pressed={selectedCategory === 'plays'}
              data-category-filter="plays"
              className={`px-3.5 py-1.5 rounded-xl border transition-all whitespace-nowrap ${
                selectedCategory === 'plays'
                  ? 'bg-[#554052] text-white border-[#554052] shadow-xs font-bold'
                  : 'bg-white text-[#625A62] border-[#E6DDE4] hover:bg-[#F2ECF1] hover:text-[#554052]'
              }`}
            >
              One-Act Plays ({playsCount})
            </button>
          </div>
        </div>

        {/* Chapters Grid */}
        <div className="grid gap-4 sm:grid-cols-2">
          {filteredChapters.map((chapter) => {
            const qCount = questionCountMap.get(chapter.id) || 0;
            const iqCount = iqCountMap.get(chapter.id) || 0;
            const isLit = chapter.section?.includes('Literature') || chapter.categoryTitle !== undefined;

            return (
              <Link prefetch={false} scroll={false}
                key={chapter.id}
                href={`/subjects/g11-eng/chapters/${chapter.id}`}
                className="group rounded-2xl border border-[#E6DDE4] bg-white p-6 shadow-xs hover:border-[#C7ACBE] hover:shadow-sm transition-all flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  {/* Card Header & Badges */}
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-md bg-[#F2ECF1] text-[#554052] border border-[#E6DDE4] uppercase tracking-wider">
                      {isLit
                        ? `${chapter.categoryTitle || 'Literature'} • #${chapter.chapterNumberInCategory || chapter.number}`
                        : `Unit ${chapter.unitNumber || chapter.number} • Language`}
                    </span>

                    <span className="text-[11px] font-semibold text-[#B77B58] bg-[#F7F0E8] px-2 py-0.5 rounded border border-[#E6DDE4]">
                      {qCount} Solved Qs
                    </span>
                  </div>

                  {/* Title */}
                  <div>
                    <h3 className="text-base sm:text-lg font-bold text-[#554052] group-hover:text-[#795D73] transition-colors leading-snug">
                      {chapter.lessonTitle || chapter.title}
                    </h3>
                    {chapter.unitTitle && (
                      <p className="text-xs font-medium text-[#817882] mt-0.5">
                        {chapter.unitTitle}
                      </p>
                    )}
                  </div>

                  {/* Description */}
                  {chapter.description && (
                    <p className="text-xs sm:text-[13px] text-[#625A62] line-clamp-2 leading-relaxed">
                      {chapter.description}
                    </p>
                  )}

                  {/* Topics / Grammar Tags */}
                  {chapter.topics && chapter.topics.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {chapter.topics.slice(0, 2).map((tp, tIdx) => (
                        <span
                          key={tIdx}
                          className="text-[11px] px-2 py-0.5 rounded bg-[#FAF8F8] text-[#625A62] border border-[#E6DDE4]"
                        >
                          {tp.length > 32 ? tp.slice(0, 32) + '…' : tp}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                {/* Card Footer */}
                <div className="pt-3 border-t border-[#F2ECF1] flex items-center justify-between text-xs text-[#817882]">
                  <div className="flex items-center gap-3">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-[#B77B58]" />
                      <span>{chapter.estimatedStudyTimeMinutes || 120}m</span>
                    </span>
                    {iqCount > 0 && (
                      <span className="flex items-center gap-1 text-[#B77B58] font-semibold">
                        <Award className="w-3.5 h-3.5" />
                        <span>{iqCount} Model Q{iqCount > 1 ? 's' : ''}</span>
                      </span>
                    )}
                  </div>

                  <span className="inline-flex items-center gap-1 font-bold text-[#554052] group-hover:text-[#795D73] group-hover:translate-x-0.5 transition-all">
                    <span>Study Lesson</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
