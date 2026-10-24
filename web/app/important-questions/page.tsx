'use client';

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

export const runtime = 'edge';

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
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <Breadcrumb items={breadcrumbItems} />

      <div className="border-b border-cream-200 pb-5 space-y-2">
        <div className="flex items-center space-x-2">
          <span className="p-1.5 rounded-lg bg-rose-50 text-rose-600">
            <Flame className="w-5 h-5 fill-rose-500" />
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-nepal-navy tracking-tight">
            High-Yield & Frequently Examined Questions
          </h1>
        </div>
        <p className="text-base sm:text-[17px] text-nepal-slate leading-relaxed">
          Questions analyzed and curated from official NEB/CDC past papers, recurring blueprint patterns, and comprehensive marking keys.
        </p>

        {/* Current Active Scope Pill */}
        <div className="flex flex-wrap items-center gap-2 pt-2 text-xs">
          <span className="font-bold text-gray-400 uppercase text-[11px] tracking-wider">Active Scope:</span>
          <span className="px-3 py-1 rounded-full bg-cream-100 font-semibold text-nepal-navy">
            {selectedGrade === 'all' ? 'All Grades' : `Grade ${selectedGrade}`}
          </span>
          {selectedStream !== 'all' && (
            <span className="px-3 py-1 rounded-full bg-emerald-50 font-semibold text-emerald-800 capitalize border border-emerald-200">
              {selectedStream} Stream
            </span>
          )}
          {activeSubjectObj && (
            <span className="px-3 py-1 rounded-full bg-nepal-teal-soft font-semibold text-nepal-teal border border-nepal-teal/20">
              {activeSubjectObj.name}
            </span>
          )}
          {activeChapterObj && (
            <span className="px-3 py-1 rounded-full bg-amber-50 font-semibold text-amber-800 border border-amber-200">
              Ch {activeChapterObj.number}: {activeChapterObj.title.split(':')[0]}
            </span>
          )}
        </div>
      </div>

      {/* Cascading Filter Box */}
      <div className="bg-white rounded-3xl p-6 sm:p-7 border border-cream-200 shadow-soft space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-cream-100 pb-3.5">
          <div className="flex items-center space-x-2">
            <Filter className="w-4 h-4 text-nepal-teal" />
            <span className="text-xs sm:text-sm font-bold text-nepal-navy uppercase tracking-wider">
              Exam Hierarchy Filters
            </span>
          </div>

          <div className="flex items-center space-x-3 text-sm">
            <span className="text-rose-600 font-bold">
              {importantList.length} High-Yield Questions in Scope
            </span>
            {(selectedGrade !== 'all' || selectedSubject !== 'all' || selectedChapter !== 'all' || selectedTopic !== 'all' || selectedCategory !== 'all' || searchQuery) && (
              <button
                onClick={handleResetFilters}
                className="text-gray-400 hover:text-rose-600 font-semibold flex items-center gap-1 transition-colors text-xs"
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
            <label className="text-xs font-bold uppercase text-gray-500 block mb-1.5">
              1. Grade / Class
            </label>
            <select
              value={selectedGrade}
              onChange={(e) => handleGradeChange(e.target.value)}
              className="w-full bg-cream-50 border border-cream-300 rounded-xl px-3 py-2.5 text-sm font-medium text-nepal-navy focus:outline-none focus:border-nepal-teal"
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
            <label className="text-xs font-bold uppercase text-gray-500 block mb-1.5">
              2. Stream (Grades 11–12)
            </label>
            <select
              value={selectedStream}
              onChange={(e) => handleStreamChange(e.target.value)}
              className="w-full bg-cream-50 border border-cream-300 rounded-xl px-3 py-2.5 text-sm font-medium text-nepal-navy focus:outline-none focus:border-nepal-teal"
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
            <label className="text-xs font-bold uppercase text-gray-500 block mb-1.5">
              3. Subject {selectedGrade !== 'all' ? `(Grade ${selectedGrade})` : ''}
            </label>
            <select
              value={selectedSubject}
              onChange={(e) => handleSubjectChange(e.target.value)}
              className="w-full bg-cream-50 border border-cream-300 rounded-xl px-3 py-2.5 text-sm font-medium text-nepal-navy focus:outline-none focus:border-nepal-teal"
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
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2 border-t border-cream-100">
            <div>
              <label className="text-xs font-bold uppercase text-gray-500 block mb-1.5">
                4. Chapter / Lesson {activeSubjectObj ? `(${activeSubjectObj.name})` : ''}
              </label>
              <select
                value={selectedChapter}
                onChange={(e) => handleChapterChange(e.target.value)}
                className="w-full bg-cream-50 border border-cream-300 rounded-xl px-3 py-2.5 text-sm font-medium text-nepal-navy focus:outline-none focus:border-nepal-teal"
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
              <label className="text-xs font-bold uppercase text-gray-500 block mb-1.5">
                5. Search within current scope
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
                  className="w-full bg-cream-50 border border-cream-300 rounded-xl pl-9 pr-3 py-2.5 text-sm text-nepal-navy focus:outline-none focus:border-nepal-teal"
                />
                <Search className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Questions Header with Global Show/Hide Answers */}
      {importantList.length > 0 && (
        <div className="flex flex-wrap items-center justify-between gap-3 px-1">
          <p className="text-sm font-semibold text-nepal-slate">
            Showing {importantList.length} high-yield questions
          </p>
          <button
            onClick={toggleAllAnswers}
            className="px-4 py-2 rounded-xl text-sm font-bold bg-cream-100 hover:bg-cream-200 text-nepal-navy border border-cream-200 transition-colors shadow-xs flex items-center gap-1.5"
          >
            <span>{allExpanded ? 'Hide all answer keys' : 'Show all answer keys'}</span>
            {allExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>
        </div>
      )}

      {/* Important Questions List */}
      {importantList.length === 0 ? (
        <div className="bg-white rounded-3xl p-10 border border-cream-200 shadow-soft text-center space-y-4">
          <AlertCircle className="w-12 h-12 text-gray-300 mx-auto" />
          <h2 className="text-xl font-bold text-nepal-navy">
            No important questions found matching your filter criteria.
          </h2>
          <p className="text-sm text-gray-500 max-w-md mx-auto">
            Try expanding your selection by choosing &quot;All Chapters&quot; or resetting your search term.
          </p>
          <button
            onClick={handleResetFilters}
            className="px-5 py-2.5 rounded-xl bg-nepal-teal text-white text-sm font-bold shadow-soft"
          >
            Reset All Filters
          </button>
        </div>
      ) : (
        <div className="space-y-5">
          {importantList.map((iq) => {
            const isExpanded = expandedQuestions.has(iq.id);
            const subject = dataStore.getSubjectById(iq.subjectId);
            const chapter = dataStore.getChapterById(iq.chapterId);

            return (
              <div
                key={iq.id}
                className="bg-white rounded-3xl p-6 sm:p-7 border border-cream-200 shadow-soft hover:border-nepal-teal/30 transition-all space-y-4"
              >
                {/* Header & Toggle Button */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-cream-100 pb-3.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-rose-50 text-rose-700 border border-rose-200">
                      {iq.frequencyLabel}
                    </span>
                    <span className="text-xs text-gray-500 font-medium">
                      Class {iq.grade} {subject ? `• ${subject.name}` : ''}
                      {chapter ? ` • Unit ${chapter.number}` : ''}
                    </span>
                  </div>

                  <div className="flex items-center space-x-2">
                    <div className="flex items-center space-x-1 text-amber-600 text-xs px-2.5 py-1 rounded-lg bg-amber-50 font-bold border border-amber-200">
                      <Flame className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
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
                      className={`px-3.5 py-1.5 rounded-xl text-sm font-bold transition-all flex items-center gap-1.5 ${
                        isExpanded
                          ? 'bg-cream-200 text-nepal-navy hover:bg-cream-300'
                          : 'bg-rose-50 text-rose-700 hover:bg-rose-100 border border-rose-200 shadow-xs'
                      }`}
                    >
                      <span>{isExpanded ? 'Hide Solution' : 'View Answer Key'}</span>
                      {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {/* Question Statement in Comfortable 18px+ Bold Font */}
                <div className="text-[18px] sm:text-[19px] font-bold text-nepal-navy leading-[1.6]">
                  <MathRenderer content={iq.questionText} />
                </div>

                {/* Defensible Basis Pill */}
                <div className="bg-cream-50 p-4 rounded-2xl border border-cream-200 text-xs space-y-1">
                  <span className="font-bold text-gray-400 uppercase text-[10px] tracking-wider block">
                    Defensible Pedagogical Basis:
                  </span>
                  <p className="text-nepal-slate italic text-sm">
                    {iq.defensibleBasis}
                  </p>
                </div>

                {/* Solution Summary */}
                <div className="text-xs sm:text-sm text-gray-600 flex flex-wrap items-center justify-between gap-2">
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

                {/* Expanded Answer Key & Grading Rubric with Smooth Transition */}
                <AnimatePresence initial={false}>
                  {isExpanded && (
                    <motion.div
                      key="answer"
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.22, ease: 'easeInOut' }}
                      className="overflow-hidden pt-4 border-t border-cream-200 space-y-4"
                    >
                      <div className="bg-emerald-50/70 p-5 rounded-2xl border border-emerald-200 text-sm space-y-2.5">
                        <div className="flex items-center space-x-2 text-emerald-800 font-bold uppercase tracking-wider text-xs">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                          <span>NEB Examiner Marking Rubric (Criteria for Full Marks):</span>
                        </div>
                        <ul className="space-y-1.5 text-emerald-950 text-sm">
                          {iq.keyPointsNeededForFullMarks.map((pt, idx) => (
                            <li key={idx} className="flex items-start space-x-2">
                              <span className="font-bold shrink-0">{idx + 1}.</span>
                              <span><MathRenderer content={pt} /></span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="bg-cream-50/50 p-5 sm:p-6 rounded-2xl border border-cream-200 space-y-3">
                        <span className="font-bold text-nepal-teal uppercase tracking-wider text-xs block">
                          Complete Verified Textbook Solution:
                        </span>
                        <div className="text-[17px] sm:text-[18px] text-nepal-navy leading-[1.8]">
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
