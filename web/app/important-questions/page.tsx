'use client';

import React, { useState, useMemo, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { Breadcrumb } from '../../components/Breadcrumb';
import { MathRenderer } from '../../components/MathRenderer';
import { BookmarkButton } from '../../components/BookmarkButton';
import { dataStore } from '../../lib/dataStore';
import { GradeId, StreamId } from '../../../shared';
import {
  Flame,
  Filter,
  CheckCircle2,
  ShieldCheck,
  ChevronDown,
  ChevronUp,
  AlertCircle,
  Search,
  RotateCcw,
  BookOpen,
  Layers,
} from 'lucide-react';

function ImportantQuestionsContent() {
  const searchParams = useSearchParams();

  const initialGrade = searchParams?.get('grade') || 'all';
  const initialStream = searchParams?.get('stream') || 'all';
  const initialSubjectId = searchParams?.get('subjectId') || 'all';
  const initialChapterId = searchParams?.get('chapterId') || 'all';
  const initialTopic = searchParams?.get('topic') || 'all';
  const initialCategory = searchParams?.get('category') || 'all';
  const initialQuery = searchParams?.get('q') || '';

  const [selectedGrade, setSelectedGrade] = useState<string>(initialGrade);
  const [selectedStream, setSelectedStream] = useState<string>(initialStream);
  const [selectedSubject, setSelectedSubject] = useState<string>(initialSubjectId);
  const [selectedChapter, setSelectedChapter] = useState<string>(initialChapterId);
  const [selectedTopic, setSelectedTopic] = useState<string>(initialTopic);
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory);
  const [searchQuery, setSearchQuery] = useState<string>(initialQuery);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  // Sync state to URL without full reload
  const updateUrl = (newParams: Record<string, string | undefined>) => {
    const p = new URLSearchParams(searchParams?.toString() || '');
    Object.entries(newParams).forEach(([k, v]) => {
      if (!v || v === 'all') {
        p.delete(k);
      } else {
        p.set(k, v);
      }
    });
    const queryString = p.toString();
    const newUrl = `/important-questions${queryString ? `?${queryString}` : ''}`;
    window.history.replaceState(null, '', newUrl);
  };

  // Cascading lists
  const availableStreams = useMemo(() => dataStore.getStreams(), []);

  const availableSubjects = useMemo(() => {
    return dataStore.getSubjects(
      selectedGrade !== 'all' ? (selectedGrade as GradeId) : undefined,
      selectedStream !== 'all' ? (selectedStream as StreamId) : undefined
    );
  }, [selectedGrade, selectedStream]);

  const availableChapters = useMemo(() => {
    if (selectedSubject === 'all') return [];
    return dataStore.getChaptersBySubject(selectedSubject);
  }, [selectedSubject]);

  const activeChapterObj = useMemo(() => {
    if (selectedChapter === 'all') return null;
    return dataStore.getChapterById(selectedChapter);
  }, [selectedChapter]);

  const activeSubjectObj = useMemo(() => {
    if (selectedSubject === 'all') return null;
    return dataStore.getSubjectById(selectedSubject);
  }, [selectedSubject]);

  // Cascading change handlers
  const handleGradeChange = (grade: string) => {
    setSelectedGrade(grade);
    setSelectedSubject('all');
    setSelectedChapter('all');
    setSelectedTopic('all');
    updateUrl({
      grade,
      stream: selectedStream,
      subjectId: undefined,
      chapterId: undefined,
      topic: undefined,
      category: selectedCategory,
    });
  };

  const handleStreamChange = (stream: string) => {
    setSelectedStream(stream);
    setSelectedSubject('all');
    setSelectedChapter('all');
    setSelectedTopic('all');
    updateUrl({
      grade: selectedGrade,
      stream,
      subjectId: undefined,
      chapterId: undefined,
      topic: undefined,
      category: selectedCategory,
    });
  };

  const handleSubjectChange = (subjectId: string) => {
    setSelectedSubject(subjectId);
    setSelectedChapter('all');
    setSelectedTopic('all');

    if (subjectId !== 'all') {
      const s = dataStore.getSubjectById(subjectId);
      if (s) {
        setSelectedGrade(s.grade);
        if (s.stream) setSelectedStream(s.stream);
        updateUrl({
          grade: s.grade,
          stream: s.stream || selectedStream,
          subjectId,
          chapterId: undefined,
          topic: undefined,
          category: selectedCategory,
        });
        return;
      }
    }
    updateUrl({
      grade: selectedGrade,
      stream: selectedStream,
      subjectId: undefined,
      chapterId: undefined,
      topic: undefined,
      category: selectedCategory,
    });
  };

  const handleChapterChange = (chapterId: string) => {
    setSelectedChapter(chapterId);
    setSelectedTopic('all');
    updateUrl({
      grade: selectedGrade,
      stream: selectedStream,
      subjectId: selectedSubject,
      chapterId: chapterId === 'all' ? undefined : chapterId,
      topic: undefined,
      category: selectedCategory,
    });
  };

  const handleTopicChange = (top: string) => {
    setSelectedTopic(top);
    updateUrl({
      grade: selectedGrade,
      stream: selectedStream,
      subjectId: selectedSubject,
      chapterId: selectedChapter,
      topic: top === 'all' ? undefined : top,
      category: selectedCategory,
    });
  };

  const handleCategoryChange = (cat: string) => {
    setSelectedCategory(cat);
    updateUrl({
      grade: selectedGrade,
      stream: selectedStream,
      subjectId: selectedSubject,
      chapterId: selectedChapter,
      topic: selectedTopic,
      category: cat === 'all' ? undefined : cat,
    });
  };

  const handleResetFilters = () => {
    setSelectedGrade('all');
    setSelectedStream('all');
    setSelectedSubject('all');
    setSelectedChapter('all');
    setSelectedTopic('all');
    setSelectedCategory('all');
    setSearchQuery('');
    updateUrl({});
  };

  // Strictly filter important questions according to cascading scope
  const importantList = useMemo(() => {
    return dataStore.getImportantQuestions({
      grade: selectedGrade !== 'all' ? (selectedGrade as GradeId) : undefined,
      stream: selectedStream !== 'all' ? (selectedStream as StreamId) : undefined,
      subjectId: selectedSubject !== 'all' ? selectedSubject : undefined,
      chapterId: selectedChapter !== 'all' ? selectedChapter : undefined,
      category: selectedCategory !== 'all' ? selectedCategory : undefined,
      topic: selectedTopic !== 'all' ? selectedTopic : undefined,
      searchQuery: searchQuery || undefined,
    });
  }, [selectedGrade, selectedStream, selectedSubject, selectedChapter, selectedCategory, selectedTopic, searchQuery]);

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  // Dynamic breadcrumb
  const breadcrumbItems = useMemo(() => {
    const items: Array<{ label: string; href?: string }> = [
      { label: 'Important Questions', href: '/important-questions' },
    ];
    if (selectedGrade !== 'all') {
      items.push({
        label: `Grade ${selectedGrade}`,
        href: `/important-questions?grade=${selectedGrade}`,
      });
    }
    if (activeSubjectObj) {
      items.push({
        label: activeSubjectObj.name,
        href: `/important-questions?grade=${selectedGrade}&subjectId=${activeSubjectObj.id}`,
      });
    }
    if (activeChapterObj) {
      items.push({
        label: `Ch ${activeChapterObj.number}: ${activeChapterObj.title.split(':')[0]}`,
        href: `/important-questions?grade=${selectedGrade}&subjectId=${selectedSubject}&chapterId=${activeChapterObj.id}`,
      });
    }
    return items;
  }, [selectedGrade, activeSubjectObj, activeChapterObj, selectedSubject]);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <Breadcrumb items={breadcrumbItems} />

      <div className="border-b border-cream-200 pb-5 space-y-2">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-nepal-navy">
          High-Yield Important Questions
        </h1>
        <p className="text-sm text-nepal-slate">
          Curated conceptual, numerical, and derivation questions mapped directly to official CDC Specification Grids and verified past NEB examination frequency.
        </p>

        <div className="flex items-center space-x-2 text-xs text-amber-800 bg-amber-50 p-2.5 rounded-xl border border-amber-200">
          <AlertCircle className="w-4 h-4 text-amber-600 shrink-0" />
          <span>
            <strong>Transparency Notice:</strong> Importance ratings reflect historical CDC specification grid learning objectives and frequency analysis.
          </span>
        </div>

        {/* Active Scope Pill Banner */}
        <div className="flex flex-wrap items-center gap-2 pt-2 text-xs">
          <span className="font-bold text-gray-400 uppercase text-[10px]">Active Scope:</span>
          <span className="px-2.5 py-0.5 rounded-full bg-cream-100 font-semibold text-nepal-navy">
            {selectedGrade === 'all' ? 'All Grades' : `Grade ${selectedGrade}`}
          </span>
          {selectedStream !== 'all' && (
            <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 font-semibold text-emerald-800 capitalize">
              {selectedStream} Stream
            </span>
          )}
          {activeSubjectObj && (
            <span className="px-2.5 py-0.5 rounded-full bg-nepal-teal-soft font-semibold text-nepal-teal">
              {activeSubjectObj.name}
            </span>
          )}
          {activeChapterObj && (
            <span className="px-2.5 py-0.5 rounded-full bg-amber-50 font-semibold text-amber-800">
              Ch {activeChapterObj.number}: {activeChapterObj.title.split(':')[0]}
            </span>
          )}
        </div>
      </div>

      {/* Cascading Filter Controls Box */}
      <div className="bg-white rounded-3xl p-6 border border-cream-200 shadow-soft space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-cream-100 pb-3">
          <div className="flex items-center space-x-2">
            <Filter className="w-4 h-4 text-nepal-teal" />
            <span className="text-xs font-bold text-nepal-navy uppercase tracking-wider">
              Hierarchical Exam Filters
            </span>
          </div>

          <div className="flex items-center space-x-3 text-xs">
            <span className="text-nepal-teal font-bold">
              {importantList.length} High-Yield Questions in Scope
            </span>
            {(selectedGrade !== 'all' || selectedSubject !== 'all' || selectedChapter !== 'all' || selectedTopic !== 'all' || selectedCategory !== 'all' || searchQuery) && (
              <button
                onClick={handleResetFilters}
                className="text-gray-400 hover:text-rose-600 font-semibold flex items-center gap-1 transition-colors"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Reset Filters</span>
              </button>
            )}
          </div>
        </div>

        {/* Level 1: Grade, Stream, Subject */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {/* Grade */}
          <div>
            <label className="text-[10px] font-bold uppercase text-gray-400 block mb-1">
              1. Grade / Class
            </label>
            <select
              value={selectedGrade}
              onChange={(e) => handleGradeChange(e.target.value)}
              className="w-full bg-cream-50 border border-cream-300 rounded-xl px-2.5 py-2 text-xs font-medium text-nepal-navy focus:outline-none"
            >
              <option value="all">All Grades</option>
              {dataStore.getGrades().map((g) => (
                <option key={g.id} value={g.id}>
                  {g.name} ({g.nepaliName})
                </option>
              ))}
            </select>
          </div>

          {/* Stream */}
          <div>
            <label className="text-[10px] font-bold uppercase text-gray-400 block mb-1">
              2. Stream (Grades 11–12)
            </label>
            <select
              value={selectedStream}
              onChange={(e) => handleStreamChange(e.target.value)}
              className="w-full bg-cream-50 border border-cream-300 rounded-xl px-2.5 py-2 text-xs font-medium text-nepal-navy focus:outline-none"
            >
              <option value="all">All Streams</option>
              {availableStreams.map((st) => (
                <option key={st.id} value={st.id}>
                  {st.name} ({st.nepaliName})
                </option>
              ))}
            </select>
          </div>

          {/* Subject (filtered by Grade and Stream) */}
          <div>
            <label className="text-[10px] font-bold uppercase text-gray-400 block mb-1">
              3. Subject {selectedGrade !== 'all' ? `(Grade ${selectedGrade})` : ''}
            </label>
            <select
              value={selectedSubject}
              onChange={(e) => handleSubjectChange(e.target.value)}
              className="w-full bg-cream-50 border border-cream-300 rounded-xl px-2.5 py-2 text-xs font-medium text-nepal-navy focus:outline-none"
            >
              <option value="all">
                All Subjects {selectedGrade !== 'all' ? `in Grade ${selectedGrade}` : ''}
              </option>
              {availableSubjects.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name} ({s.code})
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Level 2: Chapter & Topic (Active when Subject is selected) */}
        {selectedSubject !== 'all' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-cream-100">
            {/* Chapter */}
            <div>
              <label className="text-[10px] font-bold uppercase text-gray-400 block mb-1">
                4. Chapter / Lesson {activeSubjectObj ? `(${activeSubjectObj.name})` : ''}
              </label>
              <select
                value={selectedChapter}
                onChange={(e) => handleChapterChange(e.target.value)}
                className="w-full bg-cream-50 border border-cream-300 rounded-xl px-2.5 py-2 text-xs font-medium text-nepal-navy focus:outline-none"
              >
                <option value="all">
                  All Chapters in {activeSubjectObj?.name || 'Subject'} ({availableChapters.length})
                </option>
                {availableChapters.map((c) => (
                  <option key={c.id} value={c.id}>
                    Ch {c.number}: {c.title}
                  </option>
                ))}
              </select>
            </div>

            {/* Topic Filter */}
            <div>
              <label className="text-[10px] font-bold uppercase text-gray-400 block mb-1">
                5. Topic / Learning Objective
              </label>
              <select
                value={selectedTopic}
                onChange={(e) => handleTopicChange(e.target.value)}
                disabled={selectedChapter === 'all' || !activeChapterObj}
                className="w-full bg-cream-50 border border-cream-300 rounded-xl px-2.5 py-2 text-xs font-medium text-nepal-navy focus:outline-none disabled:opacity-50"
              >
                <option value="all">
                  {selectedChapter === 'all'
                    ? 'Select a Chapter first'
                    : `All Topics in Ch ${activeChapterObj?.number}`}
                </option>
                {activeChapterObj?.topics.map((t, idx) => (
                  <option key={idx} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>
          </div>
        )}

        {/* Level 3: Category & Contextual Search */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-cream-100">
          <div>
            <label className="text-[10px] font-bold uppercase text-gray-400 block mb-1">
              6. Exam Priority / Category
            </label>
            <select
              value={selectedCategory}
              onChange={(e) => handleCategoryChange(e.target.value)}
              className="w-full bg-cream-50 border border-cream-300 rounded-xl px-2.5 py-2 text-xs font-medium text-nepal-navy focus:outline-none"
            >
              <option value="all">All Priority Levels</option>
              <option value="high_priority">High Priority Revision</option>
              <option value="conceptual">Core Conceptual Mastery</option>
              <option value="past_paper_trend">Past Board Exam Trend</option>
            </select>
          </div>

          <div>
            <label className="text-[10px] font-bold uppercase text-gray-400 block mb-1">
              7. Contextual Search (within current scope)
            </label>
            <div className="relative">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  updateUrl({
                    grade: selectedGrade,
                    stream: selectedStream,
                    subjectId: selectedSubject,
                    chapterId: selectedChapter,
                    topic: selectedTopic,
                    category: selectedCategory,
                    q: e.target.value || undefined,
                  });
                }}
                placeholder={
                  activeChapterObj
                    ? `Search inside Chapter ${activeChapterObj.number}...`
                    : activeSubjectObj
                    ? `Search inside ${activeSubjectObj.name}...`
                    : 'Search important questions in current scope...'
                }
                className="w-full bg-cream-50 border border-cream-300 rounded-xl pl-8 pr-3 py-2 text-xs text-nepal-navy focus:outline-none"
              />
              <Search className="w-3.5 h-3.5 text-gray-400 absolute left-2.5 top-2.5" />
            </div>
          </div>
        </div>
      </div>

      {/* Important Questions List */}
      {importantList.length === 0 ? (
        <div className="bg-white rounded-3xl p-10 border border-cream-200 shadow-soft text-center space-y-4">
          <AlertCircle className="w-12 h-12 text-gray-300 mx-auto" />
          <h2 className="text-lg font-bold text-nepal-navy">
            No important questions found matching your filter criteria.
          </h2>
          <p className="text-xs text-gray-500 max-w-md mx-auto">
            Try expanding your selection by choosing "All Chapters" or resetting your search term.
          </p>
          <button
            onClick={handleResetFilters}
            className="px-4 py-2 rounded-xl bg-nepal-teal text-white text-xs font-bold shadow-soft"
          >
            Reset All Filters
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {importantList.map((iq) => {
            const isExpanded = expandedId === iq.id;
            const subject = dataStore.getSubjectById(iq.subjectId);
            const chapter = dataStore.getChapterById(iq.chapterId);

            return (
              <div
                key={iq.id}
                className="bg-white rounded-3xl p-6 border border-cream-200 shadow-soft space-y-4"
              >
                {/* Header */}
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-cream-100 pb-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-rose-50 text-rose-700">
                      {iq.frequencyLabel}
                    </span>
                    <span className="text-xs text-gray-400 font-medium">
                      Class {iq.grade} {subject ? `• ${subject.name}` : ''}
                      {chapter ? ` • Ch ${chapter.number}` : ''}
                    </span>
                  </div>

                  <div className="flex items-center space-x-2">
                    <div className="flex items-center space-x-1 text-amber-500 text-xs px-2 py-0.5 rounded bg-amber-50 font-bold">
                      <Flame className="w-3.5 h-3.5 fill-amber-500" />
                      <span>Rating: {iq.importanceRating} / 5</span>
                    </div>
                    <BookmarkButton
                      resourceId={iq.id}
                      resourceType="important_questions"
                      title={iq.questionText.slice(0, 45)}
                      subjectId={iq.subjectId}
                      chapterId={iq.chapterId}
                    />
                    <button
                      onClick={() => toggleExpand(iq.id)}
                      className="text-xs font-bold text-nepal-teal hover:underline flex items-center gap-1"
                    >
                      <span>{isExpanded ? 'Hide Solution' : 'View Answer Key'}</span>
                      {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                </div>

                {/* Question Statement */}
                <div className="text-sm font-bold text-nepal-navy leading-relaxed">
                  <MathRenderer content={iq.questionText} />
                </div>

                {/* Defensible Basis Pill */}
                <div className="bg-cream-50 p-3 rounded-xl border border-cream-200 text-xs space-y-1">
                  <span className="font-bold text-gray-400 uppercase text-[10px] block">
                    Defensible Pedagogical Basis:
                  </span>
                  <p className="text-nepal-slate italic">
                    {iq.defensibleBasis}
                  </p>
                </div>

                {/* Solution Summary */}
                <div className="text-xs text-gray-600 flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <strong>Approach Summary:</strong> {iq.solutionSummary}
                  </div>
                  {chapter && (
                    <Link
                      href={`/subjects/${iq.subjectId}/chapters/${iq.chapterId}`}
                      className="text-nepal-teal font-semibold hover:underline"
                    >
                      Open Chapter Unit {chapter.number} Notes →
                    </Link>
                  )}
                </div>

                {/* Expanded Answer Key & Grading Rubric */}
                {isExpanded && (
                  <div className="pt-4 border-t border-cream-200 space-y-4 animate-in fade-in duration-150">
                    <div className="bg-emerald-50/70 p-4 rounded-2xl border border-emerald-200 text-xs space-y-2">
                      <div className="flex items-center space-x-1.5 text-emerald-800 font-bold uppercase tracking-wider text-[10px]">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                        <span>NEB Examiner Marking Rubric (Criteria for Full Marks):</span>
                      </div>
                      <ul className="space-y-1 text-emerald-950">
                        {iq.keyPointsNeededForFullMarks.map((pt, idx) => (
                          <li key={idx} className="flex items-start space-x-1.5">
                            <span className="font-bold shrink-0">{idx + 1}.</span>
                            <span><MathRenderer content={pt} /></span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="bg-white p-4 rounded-2xl border border-cream-200 text-xs space-y-2">
                      <span className="font-bold text-nepal-navy uppercase tracking-wider text-[10px] block">
                        Complete Verified Textbook Solution:
                      </span>
                      <div className="text-nepal-slate leading-relaxed">
                        <MathRenderer content={iq.fullVerifiedAnswer} />
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default function ImportantQuestionsPage() {
  return (
    <Suspense fallback={<div className="max-w-5xl mx-auto p-8 text-center text-xs text-gray-400">Loading directory...</div>}>
      <ImportantQuestionsContent />
    </Suspense>
  );
}
