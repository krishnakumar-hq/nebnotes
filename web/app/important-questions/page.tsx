'use client';

export const runtime = 'edge';

import React, { useState, useMemo, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Breadcrumb } from '../../components/Breadcrumb';
import { MathRenderer } from '../../components/MathRenderer';
import { BookmarkButton } from '../../components/BookmarkButton';
import { dataStore } from '../../lib/dataStore';
import { GradeId, StreamId } from '../../../shared';
import {
  Flame,
  Filter,
  ChevronDown,
  ChevronUp,
  AlertCircle,
  Search,
  RotateCcw,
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

  const [expandedQuestions, setExpandedQuestions] = useState<Set<string>>(new Set());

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

  const handleTopicChange = (topic: string) => {
    setSelectedTopic(topic);
    updateUrl({
      grade: selectedGrade,
      stream: selectedStream,
      subjectId: selectedSubject,
      chapterId: selectedChapter,
      topic: topic === 'all' ? undefined : topic,
      category: selectedCategory,
    });
  };

  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category);
    updateUrl({
      grade: selectedGrade,
      stream: selectedStream,
      subjectId: selectedSubject,
      chapterId: selectedChapter,
      topic: selectedTopic,
      category: category === 'all' ? undefined : category,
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

  // Filter important questions
  const importantList = useMemo(() => {
    return dataStore.getImportantQuestions({
      grade: selectedGrade !== 'all' ? (selectedGrade as GradeId) : undefined,
      stream: selectedStream !== 'all' ? (selectedStream as StreamId) : undefined,
      subjectId: selectedSubject !== 'all' ? selectedSubject : undefined,
      chapterId: selectedChapter !== 'all' ? selectedChapter : undefined,
      topic: selectedTopic !== 'all' ? selectedTopic : undefined,
      category: selectedCategory !== 'all' ? selectedCategory : undefined,
      searchQuery: searchQuery || undefined,
    });
  }, [selectedGrade, selectedStream, selectedSubject, selectedChapter, selectedTopic, selectedCategory, searchQuery]);

  // Toggle single question
  const toggleQuestion = (id: string) => {
    setExpandedQuestions((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  // Global toggle all
  const allExpanded = importantList.length > 0 && importantList.every((iq) => expandedQuestions.has(iq.id));

  const toggleAllAnswers = () => {
    if (allExpanded) {
      setExpandedQuestions(new Set());
    } else {
      setExpandedQuestions(new Set(importantList.map((iq) => iq.id)));
    }
  };

  // Breadcrumbs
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
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6 bg-white min-h-screen">
      <Breadcrumb items={breadcrumbItems} />

      <div className="border-b border-[#E5E5EA] pb-5 space-y-2">
        <h1 className="text-3xl sm:text-4xl font-bold text-[#1D1D1F] tracking-tight">
          High-Yield & Frequently Examined Questions
        </h1>
        <p className="text-[17px] text-[#6E6E73] leading-relaxed">
          Questions curated and analyzed from official NEB/CDC past papers, recurring blueprint patterns, and full-mark rubrics.
        </p>

        {/* Current Active Scope Pill */}
        <div className="flex flex-wrap items-center gap-2 pt-2 text-xs">
          <span className="font-semibold text-[#86868B] uppercase text-[11px] tracking-wider">Active Scope:</span>
          <span className="px-3 py-1 rounded-full bg-[#F5F5F7] font-medium text-[#1D1D1F] border border-[#E5E5EA]">
            {selectedGrade === 'all' ? 'All Grades' : `Grade ${selectedGrade}`}
          </span>
          {selectedStream !== 'all' && (
            <span className="px-3 py-1 rounded-full bg-[#F5F5F7] font-medium text-[#1D1D1F] capitalize border border-[#E5E5EA]">
              {selectedStream} Stream
            </span>
          )}
          {activeSubjectObj && (
            <span className="px-3 py-1 rounded-full bg-[#0071E3]/10 font-semibold text-[#0071E3]">
              {activeSubjectObj.name}
            </span>
          )}
          {activeChapterObj && (
            <span className="px-3 py-1 rounded-full bg-[#F5F5F7] font-medium text-[#1D1D1F] border border-[#E5E5EA]">
              Ch {activeChapterObj.number}: {activeChapterObj.title.split(':')[0]}
            </span>
          )}
        </div>
      </div>

      {/* Cascading Filter Box */}
      <div className="bg-[#F5F5F7] rounded-2xl p-6 sm:p-7 border border-[#E5E5EA] space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E5E5EA] pb-3.5">
          <div className="flex items-center space-x-2">
            <Filter className="w-4 h-4 text-[#0071E3]" />
            <span className="text-xs sm:text-sm font-semibold text-[#1D1D1F] uppercase tracking-wider">
              Exam Hierarchy Filters
            </span>
          </div>

          <div className="flex items-center space-x-3 text-sm">
            <span className="text-[#1D1D1F] font-semibold text-xs">
              {importantList.length} High-Yield Questions in Scope
            </span>
            {(selectedGrade !== 'all' || selectedSubject !== 'all' || selectedChapter !== 'all' || selectedTopic !== 'all' || selectedCategory !== 'all' || searchQuery) && (
              <button
                onClick={handleResetFilters}
                className="text-[#86868B] hover:text-[#1D1D1F] font-medium flex items-center gap-1 transition-colors text-xs"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset Filters</span>
              </button>
            )}
          </div>
        </div>

        {/* Filter Selectors */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
          {/* Grade */}
          <div>
            <label className="text-xs font-semibold uppercase text-[#86868B] block mb-1.5">
              1. Grade / Class
            </label>
            <select
              value={selectedGrade}
              onChange={(e) => handleGradeChange(e.target.value)}
              className="w-full bg-white border border-[#D2D2D7] rounded-xl px-3 py-2 text-xs font-medium text-[#1D1D1F] focus:outline-none focus:border-[#0071E3]"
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
            <label className="text-xs font-semibold uppercase text-[#86868B] block mb-1.5">
              2. Stream (Grades 11–12)
            </label>
            <select
              value={selectedStream}
              onChange={(e) => handleStreamChange(e.target.value)}
              className="w-full bg-white border border-[#D2D2D7] rounded-xl px-3 py-2 text-xs font-medium text-[#1D1D1F] focus:outline-none focus:border-[#0071E3]"
            >
              <option value="all">All Streams</option>
              {availableStreams.map((st) => (
                <option key={st.id} value={st.id}>
                  {st.name} ({st.nepaliName})
                </option>
              ))}
            </select>
          </div>

          {/* Subject */}
          <div>
            <label className="text-xs font-semibold uppercase text-[#86868B] block mb-1.5">
              3. Subject {selectedGrade !== 'all' ? `(Grade ${selectedGrade})` : ''}
            </label>
            <select
              value={selectedSubject}
              onChange={(e) => handleSubjectChange(e.target.value)}
              className="w-full bg-white border border-[#D2D2D7] rounded-xl px-3 py-2 text-xs font-medium text-[#1D1D1F] focus:outline-none focus:border-[#0071E3]"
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

        {/* Secondary Row: Chapter & Search */}
        {selectedSubject !== 'all' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2 border-t border-[#E5E5EA]">
            <div>
              <label className="text-xs font-semibold uppercase text-[#86868B] block mb-1.5">
                4. Chapter / Lesson {activeSubjectObj ? `(${activeSubjectObj.name})` : ''}
              </label>
              <select
                value={selectedChapter}
                onChange={(e) => handleChapterChange(e.target.value)}
                className="w-full bg-white border border-[#D2D2D7] rounded-xl px-3 py-2 text-xs font-medium text-[#1D1D1F] focus:outline-none focus:border-[#0071E3]"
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

            <div>
              <label className="text-xs font-semibold uppercase text-[#86868B] block mb-1.5">
                5. Search in current scope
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
                  className="w-full bg-white border border-[#D2D2D7] rounded-xl pl-8 pr-3 py-2 text-xs text-[#1D1D1F] focus:outline-none focus:border-[#0071E3]"
                />
                <Search className="w-3.5 h-3.5 text-[#86868B] absolute left-2.5 top-2.5" />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Questions Header with Global Show/Hide Answers */}
      {importantList.length > 0 && (
        <div className="flex flex-wrap items-center justify-between gap-3 px-1">
          <p className="text-sm font-medium text-[#6E6E73]">
            Showing {importantList.length} high-yield questions
          </p>
          <button
            onClick={toggleAllAnswers}
            className="px-4 py-1.5 rounded-full text-xs font-semibold bg-[#F5F5F7] hover:bg-[#E5E5EA] text-[#1D1D1F] border border-[#D2D2D7] transition-colors flex items-center gap-1.5"
          >
            <span>{allExpanded ? 'Hide all answer keys' : 'Show all answer keys'}</span>
            {allExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
          </button>
        </div>
      )}

      {/* Important Questions List */}
      {importantList.length === 0 ? (
        <div className="bg-white rounded-2xl p-10 border border-[#E5E5EA] text-center space-y-4">
          <AlertCircle className="w-10 h-10 text-[#86868B] mx-auto" />
          <h2 className="text-lg font-bold text-[#1D1D1F]">
            No important questions found matching your filter criteria.
          </h2>
          <p className="text-sm text-[#6E6E73] max-w-md mx-auto">
            Try expanding your selection by choosing &quot;All Chapters&quot; or resetting your search term.
          </p>
          <button
            onClick={handleResetFilters}
            className="px-5 py-2 rounded-full bg-[#0071E3] text-white text-xs font-semibold shadow-apple-sm"
          >
            Reset All Filters
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {importantList.map((iq) => {
            const isExpanded = expandedQuestions.has(iq.id);
            const subject = dataStore.getSubjectById(iq.subjectId);
            const chapter = dataStore.getChapterById(iq.chapterId);

            return (
              <div
                key={iq.id}
                className="bg-white rounded-2xl p-6 sm:p-7 border border-[#E5E5EA] shadow-apple-sm hover:border-[#D2D2D7] transition-all space-y-4"
              >
                {/* Header & Toggle Button */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E5E5EA] pb-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-[#F5F5F7] text-[#1D1D1F] border border-[#E5E5EA]">
                      {iq.frequencyLabel}
                    </span>
                    <span className="text-xs text-[#86868B]">
                      Class {iq.grade} {subject ? `• ${subject.name}` : ''}
                      {chapter ? ` • Unit ${chapter.number}` : ''}
                    </span>
                  </div>

                  <div className="flex items-center space-x-2">
                    <div className="flex items-center space-x-1 text-[#1D1D1F] text-xs px-2.5 py-0.5 rounded-full bg-[#F5F5F7] font-semibold border border-[#E5E5EA]">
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
                      onClick={() => toggleQuestion(iq.id)}
                      aria-expanded={isExpanded}
                      className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all flex items-center gap-1.5 ${
                        isExpanded
                          ? 'bg-[#E5E5EA] text-[#1D1D1F]'
                          : 'bg-[#F5F5F7] hover:bg-[#E5E5EA] text-[#1D1D1F] border border-[#D2D2D7]'
                      }`}
                    >
                      <span>{isExpanded ? 'Hide Solution' : 'View Answer Key'}</span>
                      {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                </div>

                {/* Question Statement in Comfortable 18px+ Bold Font */}
                <div className="text-[18px] sm:text-[19px] font-bold text-[#1D1D1F] leading-[1.6]">
                  <MathRenderer content={iq.questionText} />
                </div>

                {/* Defensible Basis Pill */}
                <div className="bg-[#F5F5F7] p-4 rounded-xl border border-[#E5E5EA] text-xs space-y-1">
                  <span className="font-semibold text-[#86868B] uppercase text-[10px] tracking-wider block">
                    Defensible Pedagogical Basis:
                  </span>
                  <p className="text-[#6E6E73] italic text-xs leading-relaxed">
                    {iq.defensibleBasis}
                  </p>
                </div>

                {/* Solution Summary */}
                <div className="text-xs text-[#6E6E73] flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <strong className="text-[#1D1D1F]">Approach Summary:</strong> {iq.solutionSummary}
                  </div>
                  {chapter && (
                    <Link
                      href={`/subjects/${iq.subjectId}/chapters/${iq.chapterId}`}
                      className="text-[#0071E3] font-medium hover:underline"
                    >
                      Open Chapter Unit {chapter.number} Notes →
                    </Link>
                  )}
                </div>

                {/* Expanded Answer Key & Grading Rubric with Smooth Transition */}
                <AnimatePresence initial={false}>
                  {isExpanded && (
                    <motion.div
                      key="answer"
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.22, ease: 'easeInOut' }}
                      className="overflow-hidden pt-4 border-t border-[#E5E5EA] space-y-4"
                    >
                      <div className="bg-[#F5F5F7] p-4 rounded-xl border border-[#E5E5EA] text-xs space-y-2">
                        <span className="text-[#1D1D1F] font-semibold uppercase tracking-wider text-[11px] block">
                          Criteria for Full Marks:
                        </span>
                        <ul className="space-y-1 text-[#6E6E73]">
                          {iq.keyPointsNeededForFullMarks.map((pt, idx) => (
                            <li key={idx} className="flex items-start space-x-2">
                              <span className="font-bold text-[#1D1D1F] shrink-0">{idx + 1}.</span>
                              <span><MathRenderer content={pt} /></span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="bg-[#F5F5F7] p-5 rounded-xl border border-[#E5E5EA] space-y-2">
                        <span className="font-semibold text-[#0071E3] uppercase tracking-wider text-xs block">
                          Complete Verified Solution:
                        </span>
                        <div className="text-[17px] sm:text-[18px] text-[#1D1D1F] leading-[1.8]">
                          <MathRenderer content={iq.fullVerifiedAnswer} />
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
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
    <Suspense fallback={<div className="max-w-5xl mx-auto p-8 text-center text-sm text-gray-400">Loading directory...</div>}>
      <ImportantQuestionsContent />
    </Suspense>
  );
}
