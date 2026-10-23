'use client';

import React, { useState, useMemo, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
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
} from 'lucide-react';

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
  const [expandedId, setExpandedId] = useState<string | null>(null);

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

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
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
        <h1 className="text-2xl sm:text-3xl font-extrabold text-nepal-navy">
          Question & Answer Solutions Directory
        </h1>
        <p className="text-sm text-nepal-slate">
          Strictly organized by Grade → Subject → Chapter → Exercise → Question. Filter content within your exact curriculum scope.
        </p>

        {/* Current Active Scope Pill */}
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
          {selectedExercise !== 'all' && (
            <span className="px-2.5 py-0.5 rounded-full bg-nepal-navy font-bold text-white">
              Exercise {selectedExercise}
            </span>
          )}
        </div>
      </div>

      {/* Cascading Hierarchy Filters Box */}
      <div className="bg-white rounded-3xl p-6 border border-cream-200 shadow-soft space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-cream-100 pb-3">
          <div className="flex items-center space-x-2">
            <Filter className="w-4 h-4 text-nepal-teal" />
            <span className="text-xs font-bold text-nepal-navy uppercase tracking-wider">
              Hierarchical Content Filters
            </span>
          </div>

          <div className="flex items-center space-x-3 text-xs">
            <span className="text-nepal-teal font-bold">
              {filteredQuestions.length} Solutions in Scope
            </span>
            {(selectedGrade !== 'all' || selectedSubject !== 'all' || selectedChapter !== 'all' || selectedExercise !== 'all' || selectedTopic !== 'all' || selectedType !== 'all' || searchQuery) && (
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

        {/* Level 2: Chapter, Exercise, Topic (Active only when Subject is selected) */}
        {selectedSubject !== 'all' && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 border-t border-cream-100">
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

            {/* Exercise (Active when Chapter is selected) */}
            <div>
              <label className="text-[10px] font-bold uppercase text-gray-400 block mb-1">
                5. Exercise {activeChapterObj ? `(Unit ${activeChapterObj.number})` : ''}
              </label>
              <select
                value={selectedExercise}
                onChange={(e) => handleExerciseChange(e.target.value)}
                disabled={selectedChapter === 'all' || availableExercises.length === 0}
                className="w-full bg-cream-50 border border-cream-300 rounded-xl px-2.5 py-2 text-xs font-medium text-nepal-navy focus:outline-none disabled:opacity-50"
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
              <label className="text-[10px] font-bold uppercase text-gray-400 block mb-1">
                6. Topic / Subtopic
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

        {/* Level 3: Question Type & Contextual Search */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-cream-100">
          <div>
            <label className="text-[10px] font-bold uppercase text-gray-400 block mb-1">
              7. Question Type
            </label>
            <select
              value={selectedType}
              onChange={(e) => handleTypeChange(e.target.value)}
              className="w-full bg-cream-50 border border-cream-300 rounded-xl px-2.5 py-2 text-xs font-medium text-nepal-navy focus:outline-none"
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
            <label className="text-[10px] font-bold uppercase text-gray-400 block mb-1">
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
                className="w-full bg-cream-50 border border-cream-300 rounded-xl pl-8 pr-3 py-2 text-xs text-nepal-navy focus:outline-none"
              />
              <Search className="w-3.5 h-3.5 text-gray-400 absolute left-2.5 top-2.5" />
            </div>
          </div>
        </div>
      </div>

      {/* Solutions List */}
      {filteredQuestions.length === 0 ? (
        <div className="bg-white rounded-3xl p-10 border border-cream-200 shadow-soft text-center space-y-4">
          <HelpCircle className="w-12 h-12 text-gray-300 mx-auto" />
          <h2 className="text-lg font-bold text-nepal-navy">
            No questions found matching your filter criteria.
          </h2>
          <p className="text-xs text-gray-500 max-w-md mx-auto">
            Try expanding your selection by choosing "All Chapters" or "All Exercises", or resetting your search term.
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
          {filteredQuestions.map((q) => {
            const isExpanded = expandedId === q.id;
            const subject = dataStore.getSubjectById(q.subjectId);
            const chapter = dataStore.getChapterById(q.chapterId);

            return (
              <div
                key={q.id}
                className="bg-white rounded-3xl p-6 border border-cream-200 shadow-soft transition-all space-y-4"
              >
                {/* Question Header */}
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-cream-100 pb-3">
                  <div className="flex flex-wrap items-center gap-2">
                    {q.exerciseNumber && (
                      <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-nepal-teal text-white uppercase tracking-wider">
                        Exercise {q.exerciseNumber}
                      </span>
                    )}
                    {q.questionNumber && (
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-nepal-navy text-white">
                        Q{q.questionNumber}{q.subQuestionNumber ? ` ${q.subQuestionNumber}` : ''}
                      </span>
                    )}
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-cream-100 text-nepal-slate uppercase">
                      {q.type} • {q.marks} Marks
                    </span>
                    <span className="text-xs text-gray-400 font-medium">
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
                      onClick={() => toggleExpand(q.id)}
                      className="text-xs font-bold text-nepal-teal hover:underline flex items-center gap-1"
                    >
                      <span>{isExpanded ? 'Hide Working' : 'View Full Solution'}</span>
                      {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                </div>

                {/* Question Text */}
                <div className="text-sm font-semibold text-nepal-navy leading-relaxed">
                  <MathRenderer content={q.questionText} />
                </div>

                {/* Reference & Topic */}
                <div className="flex flex-wrap items-center gap-2 text-[11px] text-gray-400 italic">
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

                {/* Full Solution Breakdown */}
                {isExpanded && (
                  <div className="pt-4 border-t border-cream-200 space-y-4 animate-in fade-in duration-150">
                    {(q.givenData?.length || q.toCalculateOrProve) && (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                        {q.givenData && q.givenData.length > 0 && (
                          <div className="bg-cream-50 p-3.5 rounded-2xl border border-cream-200">
                            <span className="font-bold text-gray-500 uppercase text-[10px] block mb-1">
                              Given / Known Data:
                            </span>
                            <ul className="space-y-1 text-nepal-slate">
                              {q.givenData.map((g, gIdx) => (
                                <li key={gIdx}>• <MathRenderer content={g} /></li>
                              ))}
                            </ul>
                          </div>
                        )}

                        {q.toCalculateOrProve && (
                          <div className="bg-cream-50 p-3.5 rounded-2xl border border-cream-200">
                            <span className="font-bold text-gray-500 uppercase text-[10px] block mb-1">
                              Objective / To Calculate:
                            </span>
                            <p className="text-nepal-slate">
                              <MathRenderer content={q.toCalculateOrProve} />
                            </p>
                          </div>
                        )}
                      </div>
                    )}

                    {q.relevantFormula && (
                      <div className="bg-nepal-teal-soft/40 p-3.5 rounded-2xl border border-nepal-teal/30 text-xs">
                        <span className="font-bold text-nepal-teal uppercase text-[10px] block mb-1">
                          Theorem / Formula Applied:
                        </span>
                        <div className="text-nepal-navy font-mono text-xs">
                          <MathRenderer content={`$$${q.relevantFormula}$$`} />
                        </div>
                      </div>
                    )}

                    <div className="space-y-2 bg-cream-50/50 p-4 rounded-2xl border border-cream-200 text-xs">
                      <span className="font-bold text-nepal-navy uppercase text-[10px] block">
                        Step-by-Step Derivation & Intermediate Calculations:
                      </span>
                      <div className="space-y-2.5 text-nepal-slate leading-relaxed">
                        {q.intermediateSteps.map((step, sIdx) => (
                          <div key={sIdx} className="bg-white p-3 rounded-xl border border-cream-200">
                            <MathRenderer content={step} />
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-300 text-xs font-bold text-emerald-900 flex items-center justify-between">
                      <span className="leading-relaxed">
                        <MathRenderer content={`**Final Answer:** ${q.finalAnswer}`} />
                      </span>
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

export default function SolutionsPage() {
  return (
    <Suspense fallback={<div className="max-w-5xl mx-auto p-8 text-center text-xs text-gray-400">Loading directory...</div>}>
      <SolutionsContent />
    </Suspense>
  );
}
