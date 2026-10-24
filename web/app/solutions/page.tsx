'use client';

import React, { useState, useMemo, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Breadcrumb } from '../../components/Breadcrumb';
import { MathRenderer } from '../../components/MathRenderer';
import { BookmarkButton } from '../../components/BookmarkButton';
import { dataStore } from '../../lib/dataStore';
import { QuestionType, GradeId, StreamId } from '../../../shared';
import {
  HelpCircle,
  Filter,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Sparkles,
  Search,
  BookOpen,
  Layers,
  RotateCcw,
  Check,
} from 'lucide-react';

export const runtime = 'edge';

function SolutionsContent() {
  const searchParams = useSearchParams();

  // Read initial params
  const initialGrade = searchParams?.get('grade') || 'all';
  const initialStream = searchParams?.get('stream') || 'all';
  const initialSubjectId = searchParams?.get('subjectId') || 'all';
  const initialChapterId = searchParams?.get('chapterId') || 'all';
  const initialExercise = searchParams?.get('exercise') || 'all';
  const initialTopic = searchParams?.get('topic') || 'all';
  const initialType = searchParams?.get('type') || 'all';
  const initialQuery = searchParams?.get('q') || '';

  const [selectedGrade, setSelectedGrade] = useState<string>(initialGrade);
  const [selectedStream, setSelectedStream] = useState<string>(initialStream);
  const [selectedSubject, setSelectedSubject] = useState<string>(initialSubjectId);
  const [selectedChapter, setSelectedChapter] = useState<string>(initialChapterId);
  const [selectedExercise, setSelectedExercise] = useState<string>(initialExercise);
  const [selectedTopic, setSelectedTopic] = useState<string>(initialTopic);
  const [selectedType, setSelectedType] = useState<string>(initialType);
  const [searchQuery, setSearchQuery] = useState<string>(initialQuery);

  // Set of expanded question IDs for smooth individual & bulk toggle
  const [expandedQuestions, setExpandedQuestions] = useState<Set<string>>(new Set());

  // Sync state to URL without full page reload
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
    const newUrl = `/solutions${queryString ? `?${queryString}` : ''}`;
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

  const availableExercises = useMemo(() => {
    if (selectedChapter !== 'all') {
      return dataStore.getExercisesByChapter(selectedChapter);
    }
    return [];
  }, [selectedChapter]);

  const activeChapterObj = useMemo(() => {
    if (selectedChapter === 'all') return null;
    return dataStore.getChapterById(selectedChapter);
  }, [selectedChapter]);

  const activeSubjectObj = useMemo(() => {
    if (selectedSubject === 'all') return null;
    return dataStore.getSubjectById(selectedSubject);
  }, [selectedSubject]);

  // Cascading Change Handlers
  const handleGradeChange = (grade: string) => {
    setSelectedGrade(grade);
    setSelectedSubject('all');
    setSelectedChapter('all');
    setSelectedExercise('all');
    setSelectedTopic('all');
    updateUrl({
      grade,
      stream: selectedStream,
      subjectId: undefined,
      chapterId: undefined,
      exercise: undefined,
      topic: undefined,
    });
  };

  const handleStreamChange = (stream: string) => {
    setSelectedStream(stream);
    setSelectedSubject('all');
    setSelectedChapter('all');
    setSelectedExercise('all');
    setSelectedTopic('all');
    updateUrl({
      grade: selectedGrade,
      stream,
      subjectId: undefined,
      chapterId: undefined,
      exercise: undefined,
      topic: undefined,
    });
  };

  const handleSubjectChange = (subjectId: string) => {
    setSelectedSubject(subjectId);
    setSelectedChapter('all');
    setSelectedExercise('all');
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
          exercise: undefined,
          topic: undefined,
        });
        return;
      }
    }
    updateUrl({
      grade: selectedGrade,
      stream: selectedStream,
      subjectId: undefined,
      chapterId: undefined,
      exercise: undefined,
      topic: undefined,
    });
  };

  const handleChapterChange = (chapterId: string) => {
    setSelectedChapter(chapterId);
    setSelectedExercise('all');
    setSelectedTopic('all');
    updateUrl({
      grade: selectedGrade,
      stream: selectedStream,
      subjectId: selectedSubject,
      chapterId: chapterId === 'all' ? undefined : chapterId,
      exercise: undefined,
      topic: undefined,
    });
  };

  const handleExerciseChange = (ex: string) => {
    setSelectedExercise(ex);
    updateUrl({
      grade: selectedGrade,
      stream: selectedStream,
      subjectId: selectedSubject,
      chapterId: selectedChapter,
      exercise: ex === 'all' ? undefined : ex,
      topic: selectedTopic,
    });
  };

  const handleTopicChange = (top: string) => {
    setSelectedTopic(top);
    updateUrl({
      grade: selectedGrade,
      stream: selectedStream,
      subjectId: selectedSubject,
      chapterId: selectedChapter,
      exercise: selectedExercise,
      topic: top === 'all' ? undefined : top,
    });
  };

  const handleTypeChange = (type: string) => {
    setSelectedType(type);
    updateUrl({
      grade: selectedGrade,
      stream: selectedStream,
      subjectId: selectedSubject,
      chapterId: selectedChapter,
      exercise: selectedExercise,
      topic: selectedTopic,
      type: type === 'all' ? undefined : type,
    });
  };

  const handleResetFilters = () => {
    setSelectedGrade('all');
    setSelectedStream('all');
    setSelectedSubject('all');
    setSelectedChapter('all');
    setSelectedExercise('all');
    setSelectedTopic('all');
    setSelectedType('all');
    setSearchQuery('');
    updateUrl({});
  };

  // Filter questions according to current strict hierarchy scope
  const filteredQuestions = useMemo(() => {
    return dataStore.getQuestions({
      grade: selectedGrade !== 'all' ? (selectedGrade as GradeId) : undefined,
      stream: selectedStream !== 'all' ? (selectedStream as StreamId) : undefined,
      subjectId: selectedSubject !== 'all' ? selectedSubject : undefined,
      chapterId: selectedChapter !== 'all' ? selectedChapter : undefined,
      exercise: selectedExercise !== 'all' ? selectedExercise : undefined,
      topic: selectedTopic !== 'all' ? selectedTopic : undefined,
      type: selectedType !== 'all' ? selectedType : undefined,
      searchQuery: searchQuery || undefined,
    });
  }, [selectedGrade, selectedStream, selectedSubject, selectedChapter, selectedExercise, selectedTopic, selectedType, searchQuery]);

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
  const allExpanded = filteredQuestions.length > 0 && filteredQuestions.every((q) => expandedQuestions.has(q.id));

  const toggleAllAnswers = () => {
    if (allExpanded) {
      setExpandedQuestions(new Set());
    } else {
      setExpandedQuestions(new Set(filteredQuestions.map((q) => q.id)));
    }
  };

  // Build dynamic breadcrumb items
  const breadcrumbItems = useMemo(() => {
    const items: Array<{ label: string; href?: string }> = [
      { label: 'Solutions', href: '/solutions' },
    ];
    if (selectedGrade !== 'all') {
      items.push({
        label: `Grade ${selectedGrade}`,
        href: `/solutions?grade=${selectedGrade}`,
      });
    }
    if (activeSubjectObj) {
      items.push({
        label: activeSubjectObj.name,
        href: `/solutions?grade=${selectedGrade}&subjectId=${activeSubjectObj.id}`,
      });
    }
    if (activeChapterObj) {
      items.push({
        label: `Ch ${activeChapterObj.number}: ${activeChapterObj.title.split(':')[0]}`,
        href: `/solutions?grade=${selectedGrade}&subjectId=${selectedSubject}&chapterId=${activeChapterObj.id}`,
      });
    }
    if (selectedExercise !== 'all') {
      items.push({
        label: `Exercise ${selectedExercise}`,
      });
    }
    return items;
  }, [selectedGrade, activeSubjectObj, activeChapterObj, selectedSubject, selectedExercise]);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <Breadcrumb items={breadcrumbItems} />

      <div className="border-b border-cream-200 pb-5 space-y-2">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-nepal-navy tracking-tight">
          Question & Answer Solutions Directory
        </h1>
        <p className="text-base sm:text-[17px] text-nepal-slate leading-relaxed">
          Strictly organized by Grade → Subject → Chapter → Exercise → Question. Filter content within your exact curriculum scope.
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
          {selectedExercise !== 'all' && (
            <span className="px-3 py-1 rounded-full bg-nepal-navy font-bold text-white">
              Exercise {selectedExercise}
            </span>
          )}
        </div>
      </div>

      {/* Cascading Hierarchy Filters Box */}
      <div className="bg-white rounded-3xl p-6 sm:p-7 border border-cream-200 shadow-soft space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-cream-100 pb-3.5">
          <div className="flex items-center space-x-2">
            <Filter className="w-4 h-4 text-nepal-teal" />
            <span className="text-xs sm:text-sm font-bold text-nepal-navy uppercase tracking-wider">
              Hierarchical Content Filters
            </span>
          </div>

          <div className="flex items-center space-x-3 text-sm">
            <span className="text-nepal-teal font-bold">
              {filteredQuestions.length} Solutions in Scope
            </span>
            {(selectedGrade !== 'all' || selectedSubject !== 'all' || selectedChapter !== 'all' || selectedExercise !== 'all' || selectedTopic !== 'all' || selectedType !== 'all' || searchQuery) && (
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

        {/* Level 1: Grade, Stream, Subject */}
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

          {/* Subject (filtered by Grade and Stream) */}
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

        {/* Level 2: Chapter, Exercise, Topic (Active only when Subject is selected) */}
        {selectedSubject !== 'all' && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 pt-2 border-t border-cream-100">
            {/* Chapter */}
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

            {/* Exercise (Active when Chapter is selected) */}
            <div>
              <label className="text-xs font-bold uppercase text-gray-500 block mb-1.5">
                5. Exercise {activeChapterObj ? `(Unit ${activeChapterObj.number})` : ''}
              </label>
              <select
                value={selectedExercise}
                onChange={(e) => handleExerciseChange(e.target.value)}
                disabled={selectedChapter === 'all' || availableExercises.length === 0}
                className="w-full bg-cream-50 border border-cream-300 rounded-xl px-3 py-2.5 text-sm font-medium text-nepal-navy focus:outline-none focus:border-nepal-teal disabled:opacity-50"
              >
                <option value="all">
                  {selectedChapter === 'all'
                    ? 'Select a Chapter first'
                    : `All Exercises in Ch ${activeChapterObj?.number} (${availableExercises.length})`}
                </option>
                {availableExercises.map((ex) => (
                  <option key={ex.exerciseNumber} value={ex.exerciseNumber}>
                    Exercise {ex.exerciseNumber} ({ex.count} Qs)
                  </option>
                ))}
              </select>
            </div>

            {/* Topic Filter */}
            <div>
              <label className="text-xs font-bold uppercase text-gray-500 block mb-1.5">
                6. Topic / Subtopic
              </label>
              <select
                value={selectedTopic}
                onChange={(e) => handleTopicChange(e.target.value)}
                disabled={selectedChapter === 'all' || !activeChapterObj}
                className="w-full bg-cream-50 border border-cream-300 rounded-xl px-3 py-2.5 text-sm font-medium text-nepal-navy focus:outline-none focus:border-nepal-teal disabled:opacity-50"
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

        {/* Level 3: Question Type & Contextual Search */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2 border-t border-cream-100">
          <div>
            <label className="text-xs font-bold uppercase text-gray-500 block mb-1.5">
              7. Question Type
            </label>
            <select
              value={selectedType}
              onChange={(e) => handleTypeChange(e.target.value)}
              className="w-full bg-cream-50 border border-cream-300 rounded-xl px-3 py-2.5 text-sm font-medium text-nepal-navy focus:outline-none focus:border-nepal-teal"
            >
              <option value="all">All Question Types</option>
              <option value="vocabulary">Vocabulary (Ways with words)</option>
              <option value="comprehension">Reading Comprehension</option>
              <option value="critical_thinking">Critical Thinking</option>
              <option value="grammar">Grammar & Word Classes</option>
              <option value="writing">Writing & Composition</option>
              <option value="vsa">Very Short Answer (VSA • 1 Mark)</option>
              <option value="sa">Short Answer (SA • 3–5 Marks)</option>
              <option value="la">Long Answer (LA • 5–8 Marks)</option>
              <option value="numerical">Numerical Calculations</option>
              <option value="derivation">Derivations & Proofs</option>
              <option value="conceptual">Conceptual Reasoning</option>
              <option value="mcq">Multiple Choice (MCQ)</option>
            </select>
          </div>

          <div>
            <label className="text-xs font-bold uppercase text-gray-500 block mb-1.5">
              8. Contextual Search (within current scope)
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
                    exercise: selectedExercise,
                    topic: selectedTopic,
                    type: selectedType,
                    q: e.target.value || undefined,
                  });
                }}
                placeholder={
                  activeChapterObj
                    ? `Search inside Chapter ${activeChapterObj.number}...`
                    : activeSubjectObj
                    ? `Search inside ${activeSubjectObj.name}...`
                    : 'Search questions in current scope...'
                }
                className="w-full bg-cream-50 border border-cream-300 rounded-xl pl-9 pr-3 py-2.5 text-sm text-nepal-navy focus:outline-none focus:border-nepal-teal"
              />
              <Search className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
            </div>
          </div>
        </div>
      </div>

      {/* Solutions Header with Global Show/Hide Answers */}
      {filteredQuestions.length > 0 && (
        <div className="flex flex-wrap items-center justify-between gap-3 px-1">
          <p className="text-sm font-semibold text-nepal-slate">
            Showing {filteredQuestions.length} questions
          </p>
          <button
            onClick={toggleAllAnswers}
            className="px-4 py-2 rounded-xl text-sm font-bold bg-cream-100 hover:bg-cream-200 text-nepal-navy border border-cream-200 transition-colors shadow-xs flex items-center gap-1.5"
          >
            <span>{allExpanded ? 'Hide all answers' : 'Show all answers'}</span>
            {allExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>
        </div>
      )}

      {/* Solutions List */}
      {filteredQuestions.length === 0 ? (
        <div className="bg-white rounded-3xl p-10 border border-cream-200 shadow-soft text-center space-y-4">
          <HelpCircle className="w-12 h-12 text-gray-300 mx-auto" />
          <h2 className="text-xl font-bold text-nepal-navy">
            No questions found matching your filter criteria.
          </h2>
          <p className="text-sm text-gray-500 max-w-md mx-auto">
            Try expanding your selection by choosing &quot;All Chapters&quot; or &quot;All Exercises&quot;, or resetting your search term.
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
          {filteredQuestions.map((q) => {
            const isExpanded = expandedQuestions.has(q.id);
            const subject = dataStore.getSubjectById(q.subjectId);
            const chapter = dataStore.getChapterById(q.chapterId);
            const isLanguageSubject = subject
              ? ['english', 'nepali'].some(
                  (l) =>
                    subject.id.toLowerCase().includes(l) ||
                    subject.name.toLowerCase().includes(l)
                )
              : false;

            return (
              <div
                key={q.id}
                className="bg-white rounded-3xl p-6 sm:p-7 border border-cream-200 shadow-soft hover:border-nepal-teal/30 transition-all space-y-4"
              >
                {/* Question Header & Toggle Button */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-cream-100 pb-3.5">
                  <div className="flex flex-wrap items-center gap-2">
                    {q.exerciseNumber && (
                      <span className="text-xs font-bold px-2.5 py-1 rounded bg-nepal-teal text-white">
                        Exercise {q.exerciseNumber}
                      </span>
                    )}
                    {q.questionNumber && (
                      <span className="text-xs font-bold px-2.5 py-1 rounded bg-nepal-navy text-white">
                        Q{q.questionNumber}{q.subQuestionNumber ? ` ${q.subQuestionNumber}` : ''}
                      </span>
                    )}
                    <span className="text-xs font-bold px-2.5 py-1 rounded bg-cream-100 text-nepal-slate uppercase">
                      {q.type} • {q.marks} Marks
                    </span>
                    <span className="text-xs text-gray-500 font-medium">
                      Class {q.grade} {subject ? `• ${subject.name}` : ''}
                      {chapter ? ` • Unit ${chapter.number}` : ''}
                    </span>
                  </div>

                  <div className="flex items-center space-x-2">
                    <BookmarkButton
                      resourceId={q.id}
                      resourceType="solutions"
                      title={q.questionText.slice(0, 50)}
                      subjectId={q.subjectId}
                      chapterId={q.chapterId}
                    />
                    <button
                      onClick={() => toggleQuestion(q.id)}
                      aria-expanded={isExpanded}
                      className={`px-3.5 py-1.5 rounded-xl text-sm font-bold transition-all flex items-center gap-1.5 ${
                        isExpanded
                          ? 'bg-cream-200 text-nepal-navy hover:bg-cream-300'
                          : 'bg-nepal-teal-soft text-nepal-teal hover:bg-nepal-teal hover:text-white border border-nepal-teal/30 shadow-xs'
                      }`}
                    >
                      <span>{isExpanded ? 'Hide Answer' : 'Show Answer'}</span>
                      {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {/* Question Statement in Comfortable 18px+ Bold Font */}
                <div className="text-[18px] sm:text-[19px] font-bold text-nepal-navy leading-[1.6]">
                  <MathRenderer content={q.questionText} />
                </div>

                {/* Reference & Topic */}
                <div className="flex flex-wrap items-center gap-3 text-xs text-gray-500 italic">
                  {q.curriculumRef && <span>Ref: {q.curriculumRef}</span>}
                  {q.topicTitle && <span>• Topic: {q.topicTitle}</span>}
                  {chapter && (
                    <Link
                      href={`/subjects/${q.subjectId}/chapters/${q.chapterId}?tab=solutions${
                        q.exerciseNumber ? `&exercise=${q.exerciseNumber}` : ''
                      }`}
                      className="text-nepal-teal not-italic hover:underline font-semibold"
                    >
                      Open Chapter Unit {chapter.number} →
                    </Link>
                  )}
                </div>

                {/* Smooth Animated Answer Reveal */}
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
                      {isLanguageSubject ? (
                        /* LANGUAGE SUBJECT ANSWER FORMAT (Pure textbook paragraphs) */
                        <div className="bg-cream-50/70 p-5 sm:p-6 rounded-2xl border border-cream-200 space-y-3.5">
                          <span className="text-xs font-bold text-nepal-teal uppercase tracking-wider block">
                            Answer & Comprehensive Solution:
                          </span>
                          <div className="text-[17px] sm:text-[18px] text-nepal-navy leading-[1.8] space-y-3">
                            {q.intermediateSteps && q.intermediateSteps.length > 0 ? (
                              q.intermediateSteps.map((step, sIdx) => (
                                <div key={sIdx}>
                                  <MathRenderer content={step} />
                                </div>
                              ))
                            ) : null}
                            {q.finalAnswer && (
                              <div className="font-medium">
                                <MathRenderer content={q.finalAnswer} />
                              </div>
                            )}
                          </div>
                        </div>
                      ) : (
                        /* SCIENCE / NUMERICAL SUBJECT ANSWER FORMAT */
                        <div className="space-y-4">
                          {(q.givenData?.length || q.toCalculateOrProve) && (
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                              {q.givenData && q.givenData.length > 0 && (
                                <div className="bg-cream-50 p-3.5 rounded-xl border border-cream-200">
                                  <span className="font-bold text-gray-500 uppercase text-xs block mb-1">
                                    Given Data:
                                  </span>
                                  <ul className="space-y-1 text-nepal-slate">
                                    {q.givenData.map((g, gIdx) => (
                                      <li key={gIdx}>• <MathRenderer content={g} /></li>
                                    ))}
                                  </ul>
                                </div>
                              )}

                              {q.toCalculateOrProve && (
                                <div className="bg-cream-50 p-3.5 rounded-xl border border-cream-200">
                                  <span className="font-bold text-gray-500 uppercase text-xs block mb-1">
                                    Target / To Prove:
                                  </span>
                                  <p className="text-nepal-slate">
                                    <MathRenderer content={q.toCalculateOrProve} />
                                  </p>
                                </div>
                              )}
                            </div>
                          )}

                          {q.relevantFormula && (
                            <div className="bg-nepal-teal-soft/40 p-3.5 rounded-xl border border-nepal-teal/30 text-sm">
                              <span className="font-bold text-nepal-teal uppercase text-xs block mb-1">
                                Formula Applied:
                              </span>
                              <MathRenderer content={`$$${q.relevantFormula}$$`} />
                            </div>
                          )}

                          {q.intermediateSteps && q.intermediateSteps.length > 0 && (
                            <div className="bg-cream-50/70 p-4 sm:p-5 rounded-2xl border border-cream-200 space-y-2.5">
                              <span className="font-bold text-nepal-navy uppercase text-xs block">
                                Step-by-Step Working:
                              </span>
                              <div className="space-y-2 text-[17px] sm:text-[18px] text-nepal-slate leading-[1.8]">
                                {q.intermediateSteps.map((step, sIdx) => (
                                  <div key={sIdx} className="bg-white p-3 rounded-xl border border-cream-200">
                                    <MathRenderer content={step} />
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}

                          {q.finalAnswer && (
                            <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-300 text-emerald-900 text-sm font-bold flex items-center justify-between">
                              <span className="leading-relaxed">
                                <MathRenderer content={`**Final Answer:** ${q.finalAnswer}`} />
                              </span>
                            </div>
                          )}
                        </div>
                      )}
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

export default function SolutionsPage() {
  return (
    <Suspense fallback={<div className="max-w-5xl mx-auto p-8 text-center text-sm text-gray-400">Loading directory...</div>}>
      <SolutionsContent />
    </Suspense>
  );
}
