'use client';


import React, { useState, useMemo, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { Breadcrumb } from '../../components/Breadcrumb';
import { MathRenderer } from '../../components/MathRenderer';
import { BookmarkButton } from '../../components/BookmarkButton';
import { QuizPlayer } from '../../components/QuizPlayer';
import { dataStore } from '../../lib/dataStore';
import { useStaticContentVisibility } from '../../lib/useStaticContentVisibility';
import { GradeId, SolvedQuestion, StreamId } from '../../../shared';
import { getSubjectCategoryLabel, getSubjectDisplayCode } from '../../../shared/subjectAcademicMetadata';
import {
  HelpCircle,
  Filter,
  Search,
  RotateCcw,
} from 'lucide-react';

const QUESTIONS_PER_PAGE = 20;

const hasPublishedAnswer = (question: SolvedQuestion) => Boolean(
  question.finalAnswer?.trim()
  || question.intermediateSteps?.some((step) => step.trim())
  || question.mcqExplanation?.trim()
  || question.correctOptionKey
);

function SolutionsContent() {
  const hiddenIds = useStaticContentVisibility();
  const searchParams = useSearchParams();

  // Read initial params
  const initialGrade = searchParams?.get('grade') || 'all';
  const initialStream = searchParams?.get('stream') || 'all';
  const initialSubjectId = searchParams?.get('subjectId') || 'all';
  const initialChapterId = searchParams?.get('chapterId') || 'all';
  const initialExercise = searchParams?.get('exercise') || 'all';
  const initialTopic = searchParams?.get('topic') || 'all';
  const initialType = searchParams?.get('type') || 'all';
  const initialMark = searchParams?.get('mark') || 'all';
  const initialSolution = searchParams?.get('solution') || 'all';
  const initialQuery = searchParams?.get('q') || '';

  const [selectedGrade, setSelectedGrade] = useState<string>(initialGrade);
  const [selectedStream, setSelectedStream] = useState<string>(initialStream);
  const [selectedSubject, setSelectedSubject] = useState<string>(initialSubjectId);
  const [selectedChapter, setSelectedChapter] = useState<string>(initialChapterId);
  const [selectedExercise, setSelectedExercise] = useState<string>(initialExercise);
  const [selectedTopic, setSelectedTopic] = useState<string>(initialTopic);
  const [selectedType, setSelectedType] = useState<string>(initialType);
  const [selectedMark, setSelectedMark] = useState<string>(initialMark);
  const [selectedSolutionAvailability, setSelectedSolutionAvailability] = useState<string>(initialSolution);
  const [searchQuery, setSearchQuery] = useState<string>(initialQuery);
  const [mcqPracticeOpen, setMcqPracticeOpen] = useState(initialType === 'mcq');
  const [questionPage, setQuestionPage] = useState(1);

  useEffect(() => {
    setSelectedGrade(searchParams.get('grade') || 'all');
    setSelectedStream(searchParams.get('stream') || 'all');
    setSelectedSubject(searchParams.get('subjectId') || 'all');
    setSelectedChapter(searchParams.get('chapterId') || 'all');
    setSelectedExercise(searchParams.get('exercise') || 'all');
    setSelectedTopic(searchParams.get('topic') || 'all');
    const nextType = searchParams.get('type') || 'all';
    setSelectedType(nextType);
    setMcqPracticeOpen(nextType === 'mcq');
    setSelectedMark(searchParams.get('mark') || 'all');
    setSelectedSolutionAvailability(searchParams.get('solution') || 'all');
    setSearchQuery(searchParams.get('q') || '');
  }, [searchParams]);

  const updateUrl = (
    newParams: Record<string, string | undefined>,
    historyMode: 'push' | 'replace' = 'push'
  ) => {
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
    if (`${window.location.pathname}${window.location.search}` === newUrl) return;
    if (historyMode === 'push') window.history.pushState(null, '', newUrl);
    else window.history.replaceState(null, '', newUrl);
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
    const nextStream = grade === '11' || grade === '12'
      ? (selectedStream === 'general' ? 'all' : selectedStream)
      : 'all';
    setSelectedGrade(grade);
    setSelectedStream(nextStream);
    setSelectedSubject('all');
    setSelectedChapter('all');
    setSelectedExercise('all');
    setSelectedTopic('all');
    updateUrl({
      grade,
      stream: nextStream,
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
        const selectedStreamStillApplies = selectedStream !== 'all' && (
          s.category === 'compulsory'
          || s.stream === selectedStream
          || s.applicableStreams?.includes(selectedStream as StreamId)
        );
        const nextStream = selectedStreamStillApplies
          ? selectedStream
          : s.applicableStreams?.length === 1
            ? s.applicableStreams[0]
            : s.stream || selectedStream;
        if (nextStream) setSelectedStream(nextStream);
        updateUrl({
          grade: s.grade,
          stream: nextStream,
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
      mark: selectedMark,
      solution: selectedSolutionAvailability,
    });
  };

  const handleMarkChange = (mark: string) => {
    setSelectedMark(mark);
    updateUrl({
      grade: selectedGrade,
      stream: selectedStream,
      subjectId: selectedSubject,
      chapterId: selectedChapter,
      exercise: selectedExercise,
      topic: selectedTopic,
      type: selectedType,
      mark,
      solution: selectedSolutionAvailability,
      q: searchQuery || undefined,
    });
  };

  const handleSolutionAvailabilityChange = (solution: string) => {
    setSelectedSolutionAvailability(solution);
    updateUrl({
      grade: selectedGrade,
      stream: selectedStream,
      subjectId: selectedSubject,
      chapterId: selectedChapter,
      exercise: selectedExercise,
      topic: selectedTopic,
      type: selectedType,
      mark: selectedMark,
      solution,
      q: searchQuery || undefined,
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
    setSelectedMark('all');
    setSelectedSolutionAvailability('all');
    setSearchQuery('');
    setMcqPracticeOpen(false);
    updateUrl({});
  };

  const questionsInScope = useMemo(() => {
    return dataStore.getQuestions({
      grade: selectedGrade !== 'all' ? (selectedGrade as GradeId) : undefined,
      stream: selectedStream !== 'all' ? (selectedStream as StreamId) : undefined,
      subjectId: selectedSubject !== 'all' ? selectedSubject : undefined,
      chapterId: selectedChapter !== 'all' ? selectedChapter : undefined,
      exercise: selectedExercise !== 'all' ? selectedExercise : undefined,
      topic: selectedTopic !== 'all' ? selectedTopic : undefined,
      type: selectedType !== 'all' ? selectedType : undefined,
      searchQuery: searchQuery || undefined,
    }).filter((question) => hiddenIds && !hiddenIds.has(question.id));
  }, [selectedGrade, selectedStream, selectedSubject, selectedChapter, selectedExercise, selectedTopic, selectedType, searchQuery, hiddenIds]);

  const availableMarks = useMemo(
    () => Array.from(new Set(questionsInScope.map((question) => question.marks).filter((mark): mark is number => typeof mark === 'number'))).sort((a, b) => a - b),
    [questionsInScope]
  );
  const filteredQuestions = useMemo(() => questionsInScope.filter((question) => {
    if (selectedMark !== 'all' && String(question.marks ?? '') !== selectedMark) return false;
    const hasAnswer = hasPublishedAnswer(question);
    if (selectedSolutionAvailability === 'available' && !hasAnswer) return false;
    if (selectedSolutionAvailability === 'unavailable' && hasAnswer) return false;
    return true;
  }), [questionsInScope, selectedMark, selectedSolutionAvailability]);

  useEffect(() => {
    setQuestionPage(1);
  }, [filteredQuestions]);

  const totalQuestionPages = Math.max(1, Math.ceil(filteredQuestions.length / QUESTIONS_PER_PAGE));
  const paginatedQuestions = useMemo(() => {
    const start = (questionPage - 1) * QUESTIONS_PER_PAGE;
    return filteredQuestions.slice(start, start + QUESTIONS_PER_PAGE);
  }, [filteredQuestions, questionPage]);
  const firstQuestionNumber = filteredQuestions.length === 0 ? 0 : (questionPage - 1) * QUESTIONS_PER_PAGE + 1;
  const lastQuestionNumber = Math.min(questionPage * QUESTIONS_PER_PAGE, filteredQuestions.length);
  const displayQuestionNumbers = useMemo(() => {
    const categoryCounts = new Map<string, number>();
    const numbers = new Map<string, number>();
    filteredQuestions.forEach((question) => {
      const next = (categoryCounts.get(question.type) || 0) + 1;
      categoryCounts.set(question.type, next);
      numbers.set(question.id, next);
    });
    return numbers;
  }, [filteredQuestions]);
  const mcqQuestions = filteredQuestions.filter(
    (question) => question.type === 'mcq' && question.options?.length && question.correctOptionKey
  );
  const mcqPracticeKey = mcqQuestions.map((question) => question.id).join(':');

  // Available question types in current filtered set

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
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6 min-h-screen">
      <Breadcrumb items={breadcrumbItems} />

      <div className="border-b border-[#E5E5EA] pb-5 space-y-2">
        <h1 className="text-3xl sm:text-4xl font-bold text-[#1D1D1F] tracking-tight">
          Question Bank &amp; Solutions
        </h1>
        <p className="text-[17px] text-[#6E6E73] leading-relaxed">
          Explore curriculum questions by grade, subject, chapter, exercise, marks, and topic. MCQ answer keys stay hidden until you attempt them.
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
          {selectedExercise !== 'all' && (
            <span className="px-3 py-1 rounded-full bg-[#1D1D1F] font-bold text-white">
              Exercise {selectedExercise}
            </span>
          )}
          {selectedMark !== 'all' && (
            <span className="px-3 py-1 rounded-full bg-[#F5F5F7] font-medium text-[#1D1D1F] border border-[#E5E5EA]">
              {selectedMark} marks
            </span>
          )}
          {selectedSolutionAvailability !== 'all' && (
            <span className="px-3 py-1 rounded-full bg-[#EAF3EC] font-medium text-[#24633B]">
              {selectedSolutionAvailability === 'available' ? 'Solution available' : 'No solution yet'}
            </span>
          )}
        </div>
      </div>

      {/* Cascading Hierarchy Filters Box */}
      <div className="bg-[#F5F5F7] rounded-2xl p-6 sm:p-7 border border-[#E5E5EA] space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E5E5EA] pb-3.5">
          <div className="flex items-center space-x-2">
            <Filter className="w-4 h-4 text-[#0071E3]" />
            <span className="text-xs sm:text-sm font-semibold text-[#1D1D1F] uppercase tracking-wider">
              Curriculum Filters
            </span>
          </div>

          <div className="flex items-center space-x-3 text-sm">
            <span className="text-[#0071E3] font-semibold text-xs">
              {filteredQuestions.length} Questions in Scope
            </span>
            {(selectedGrade !== 'all' || selectedStream !== 'all' || selectedSubject !== 'all' || selectedChapter !== 'all' || selectedExercise !== 'all' || selectedTopic !== 'all' || selectedType !== 'all' || selectedMark !== 'all' || selectedSolutionAvailability !== 'all' || searchQuery) && (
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

        {/* Level 1: Grade, Stream, Subject */}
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
                  {st.id === 'general' ? 'Compulsory / General' : st.name} ({st.nepaliName})
                </option>
              ))}
            </select>
          </div>

          {/* Subject (filtered by Grade and Stream) */}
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
                  {s.name} · {getSubjectDisplayCode(s)} · {getSubjectCategoryLabel(s)}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Level 2: Chapter, Exercise, Topic (Active only when Subject is selected) */}
        {selectedSubject !== 'all' && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 pt-2 border-t border-[#E5E5EA]">
            {/* Chapter */}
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

            {/* Exercise (Active when Chapter is selected) */}
            <div>
              <label className="text-xs font-semibold uppercase text-[#86868B] block mb-1.5">
                5. Exercise {activeChapterObj ? `(Unit ${activeChapterObj.number})` : ''}
              </label>
              <select
                value={selectedExercise}
                onChange={(e) => handleExerciseChange(e.target.value)}
                disabled={selectedChapter === 'all' || availableExercises.length === 0}
                className="w-full bg-white border border-[#D2D2D7] rounded-xl px-3 py-2 text-xs font-medium text-[#1D1D1F] focus:outline-none focus:border-[#0071E3] disabled:opacity-50"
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
              <label className="text-xs font-semibold uppercase text-[#86868B] block mb-1.5">
                6. Topic / Subtopic
              </label>
              <select
                value={selectedTopic}
                onChange={(e) => handleTopicChange(e.target.value)}
                disabled={selectedChapter === 'all' || !activeChapterObj}
                className="w-full bg-white border border-[#D2D2D7] rounded-xl px-3 py-2 text-xs font-medium text-[#1D1D1F] focus:outline-none focus:border-[#0071E3] disabled:opacity-50"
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
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 pt-2 border-t border-[#E5E5EA]">
          <div>
            <label className="text-xs font-semibold uppercase text-[#86868B] block mb-1.5">
              7. Question Type
            </label>
            <select
              value={selectedType}
              onChange={(e) => handleTypeChange(e.target.value)}
              className="w-full bg-white border border-[#D2D2D7] rounded-xl px-3 py-2 text-xs font-medium text-[#1D1D1F] focus:outline-none focus:border-[#0071E3]"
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
            <label className="text-xs font-semibold uppercase text-[#86868B] block mb-1.5">
              8. Search in current scope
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
                  }, 'replace');
                }}
                placeholder={
                  activeChapterObj
                    ? `Search inside Chapter ${activeChapterObj.number}...`
                    : activeSubjectObj
                    ? `Search inside ${activeSubjectObj.name}...`
                    : 'Search questions in current scope...'
                }
                className="w-full bg-white border border-[#D2D2D7] rounded-xl pl-8 pr-3 py-2 text-xs text-[#1D1D1F] focus:outline-none focus:border-[#0071E3]"
              />
              <Search className="w-3.5 h-3.5 text-[#86868B] absolute left-2.5 top-2.5" />
            </div>
          </div>

          <div>
            <label htmlFor="question-mark-filter" className="text-xs font-semibold uppercase text-[#86868B] block mb-1.5">
              9. Marks
            </label>
            <select
              id="question-mark-filter"
              value={selectedMark}
              onChange={(event) => handleMarkChange(event.target.value)}
              className="w-full bg-white border border-[#D2D2D7] rounded-xl px-3 py-2 text-xs font-medium text-[#1D1D1F] focus:outline-none focus:border-[#0071E3]"
            >
              <option value="all">All mark values</option>
              {availableMarks.map((mark) => <option key={mark} value={mark}>{mark} {mark === 1 ? 'mark' : 'marks'}</option>)}
            </select>
          </div>

          <div>
            <label htmlFor="question-solution-filter" className="text-xs font-semibold uppercase text-[#86868B] block mb-1.5">
              10. Solution availability
            </label>
            <select
              id="question-solution-filter"
              value={selectedSolutionAvailability}
              onChange={(event) => handleSolutionAvailabilityChange(event.target.value)}
              className="w-full bg-white border border-[#D2D2D7] rounded-xl px-3 py-2 text-xs font-medium text-[#1D1D1F] focus:outline-none focus:border-[#0071E3]"
            >
              <option value="all">All questions</option>
              <option value="available">With a solution or key</option>
              <option value="unavailable">Awaiting a solution</option>
            </select>
          </div>
        </div>
      </div>

      {mcqQuestions.length > 0 && (
        <section id="question-bank-mcq-practice" className="space-y-3" aria-label="Multiple-choice question practice">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#D5E0D7] bg-[#EAF3EC] p-4">
            <div>
              <h2 className="text-sm font-bold text-[#172A20]">MCQ practice</h2>
              <p className="text-xs text-[#51645A]">{mcqQuestions.length} interactive question{mcqQuestions.length === 1 ? '' : 's'} in the current filter. Answers appear after selection.</p>
            </div>
            <button
              type="button"
              onClick={() => setMcqPracticeOpen((open) => !open)}
              aria-expanded={mcqPracticeOpen}
              aria-controls="question-bank-mcq-practice-quiz"
              className="min-h-11 rounded-xl bg-[#2E7D32] px-4 py-2 text-xs font-semibold text-white hover:bg-[#21652A]"
            >
              {mcqPracticeOpen ? 'Close practice' : 'Start MCQ practice'}
            </button>
          </div>
          {mcqPracticeOpen && (
            <div id="question-bank-mcq-practice-quiz" className="space-y-3">
              <QuizPlayer
                key={mcqPracticeKey}
                questions={mcqQuestions}
                quizTitle="Question Bank MCQ Practice"
                assessmentId="question-bank:filtered"
              />
            </div>
          )}
        </section>
      )}

      {/* Solutions Header */}
      {filteredQuestions.length > 0 && (
        <div className="flex flex-wrap items-center justify-between gap-3 px-1">
          <p className="text-sm font-medium text-[#6E6E73]">
            Showing {firstQuestionNumber}–{lastQuestionNumber} of {filteredQuestions.length} questions
          </p>
        </div>
      )}

      {/* Solutions List */}
      {filteredQuestions.length === 0 ? (
        <div className="bg-white rounded-2xl p-10 border border-[#E5E5EA] text-center space-y-4">
          <HelpCircle className="w-10 h-10 text-[#86868B] mx-auto" />
          <h2 className="text-lg font-bold text-[#1D1D1F]">
            No questions found matching your filter criteria.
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
          {paginatedQuestions.map((q) => {
            const subject = dataStore.getSubjectById(q.subjectId);
            const chapter = dataStore.getChapterForQuestion(q);
            const isLanguageSubject = subject
              ? ['english', 'nepali'].some(
                  (l) =>
                    subject.id.toLowerCase().includes(l) ||
                    subject.name.toLowerCase().includes(l)
                )
              : false;
            const hasAnswer = hasPublishedAnswer(q);

            return (
              <div
                key={q.id}
                className="question-bank-card min-w-0 max-w-full bg-white rounded-2xl p-6 sm:p-7 border border-[#E5E5EA] shadow-apple-sm hover:border-[#D2D2D7] transition-all space-y-4"
              >
                {/* Question Header */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E5E5EA] pb-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-[#EAF3EC] text-[#24633B]">
                      Question {displayQuestionNumbers.get(q.id)}
                    </span>
                    {q.exerciseNumber && (
                      <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-[#F5F5F7] text-[#1D1D1F] border border-[#E5E5EA]">
                        Exercise {q.exerciseNumber}
                      </span>
                    )}
                    <span className="text-xs font-medium text-[#86868B]">
                      • {q.type.toUpperCase()}{q.marks ? ` • ${q.marks} Marks` : ''}
                    </span>
                    <span className="text-xs text-[#86868B]">
                      • Class {q.grade} {subject ? `• ${subject.name}` : ''}
                      {chapter ? ` • Unit ${chapter.number}` : ''}
                    </span>
                  </div>

                  <div className="flex items-center space-x-2">
                    <Link
                      href={`/questions/${q.id}`}
                      className="px-3 py-1 rounded-full text-xs font-semibold text-[#0071E3] bg-[#0071E3]/10 hover:bg-[#0071E3]/20 transition-colors"
                      title="Open dedicated examination question view"
                    >
                      Focus View →
                    </Link>
                    <BookmarkButton
                      resourceId={q.id}
                      resourceType="solutions"
                      title={q.questionText.slice(0, 50)}
                      subjectId={q.subjectId}
                      chapterId={chapter?.id || q.chapterId}
                    />
                  </div>
                </div>

                {/* Question Statement in Comfortable 18px+ Bold Font */}
                <div className="text-[18px] sm:text-[19px] font-bold text-[#1D1D1F] leading-[1.6]">
                  <MathRenderer content={q.questionText} />
                </div>

                {/* Reference & Link */}
                <div className="flex flex-wrap items-center gap-3 text-xs text-[#86868B] italic">
                  {chapter && (
                    <Link
                      href={`/subjects/${q.subjectId}/chapters/${chapter.id}${
                        q.exerciseNumber ? `?exercise=${q.exerciseNumber}` : ''
                      }`}
                      className="text-[#0071E3] not-italic hover:underline font-medium"
                    >
                      Open Chapter Unit {chapter.number} →
                    </Link>
                  )}
                </div>

                {/* MCQ keys stay in the attempt flow; written answers remain available below. */}
                {q.type === 'mcq' ? (
                  <div className="pt-4 border-t border-[#E5E5EA]">
                    <p className="text-sm text-[#51645A]">
                      {q.options?.length && q.correctOptionKey
                        ? 'Answer key hidden. Start MCQ practice above and select an option to see feedback.'
                        : 'Answer key hidden because no gradeable key is available. This item is not included in scored practice.'}
                    </p>
                  </div>
                ) : hasAnswer ? (
                  <div className="pt-4 border-t border-[#E5E5EA] space-y-4">
                    {isLanguageSubject ? (
                      /* LANGUAGE SUBJECT ANSWER FORMAT */
                      <div className="space-y-3">
                        <span className="text-xs font-semibold text-[#0071E3] uppercase tracking-wider block">
                          Answer:
                        </span>
                        <div className="text-[17px] sm:text-[18px] text-[#1D1D1F] leading-[1.8] font-normal space-y-3">
                          {q.finalAnswer && (
                            <MathRenderer content={q.finalAnswer} />
                          )}
                        </div>
                      </div>
                    ) : (
                      /* SCIENCE / NUMERICAL SUBJECT ANSWER FORMAT */
                      <div className="space-y-4">
                        <span className="text-xs font-semibold text-[#0071E3] uppercase tracking-wider block">
                          Solution:
                        </span>

                        {(q.givenData?.length || q.toCalculateOrProve) && (
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                            {q.givenData && q.givenData.length > 0 && (
                              <div className="bg-[#F5F5F7] p-3.5 rounded-xl border border-[#E5E5EA]">
                                <span className="font-semibold text-[#86868B] uppercase text-xs block mb-1">
                                  Given Data:
                                </span>
                                <ul className="space-y-1 text-[#1D1D1F]">
                                  {q.givenData.map((g, gIdx) => (
                                    <li key={gIdx}>• <MathRenderer content={g} /></li>
                                  ))}
                                </ul>
                              </div>
                            )}

                            {q.toCalculateOrProve && (
                              <div className="bg-[#F5F5F7] p-3.5 rounded-xl border border-[#E5E5EA]">
                                <span className="font-semibold text-[#86868B] uppercase text-xs block mb-1">
                                  Target / To Prove:
                                </span>
                                <p className="text-[#1D1D1F]">
                                  <MathRenderer content={q.toCalculateOrProve} />
                                </p>
                              </div>
                            )}
                          </div>
                        )}

                        {q.relevantFormula && (
                          <div className="bg-[#F5F5F7] p-3.5 rounded-xl border border-[#E5E5EA] text-sm">
                            <span className="font-semibold text-[#0071E3] uppercase text-xs block mb-1">
                              Formula Applied:
                            </span>
                            <MathRenderer content={`$$${q.relevantFormula}$$`} />
                          </div>
                        )}

                        {q.intermediateSteps && q.intermediateSteps.length > 0 && (
                          <div className="space-y-2.5">
                            <span className="font-semibold text-[#1D1D1F] uppercase text-xs block">
                              Step-by-Step Working:
                            </span>
                            <div className="space-y-2 text-[17px] sm:text-[18px] text-[#1D1D1F] leading-[1.8]">
                              {q.intermediateSteps.map((step, sIdx) => (
                                <div key={sIdx} className="bg-[#F5F5F7] p-3.5 rounded-xl border border-[#E5E5EA]">
                                  <MathRenderer content={step} />
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                        {q.finalAnswer && (
                          <div className="p-4 rounded-xl bg-[#F5F5F7] border border-[#D2D2D7] text-[#1D1D1F] text-sm sm:text-base font-bold">
                            <MathRenderer content={`**Final Answer:** ${q.finalAnswer}`} />
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="pt-3 border-t border-[#E5E5EA]">
                    <p className="text-sm text-[#86868B] italic">
                      Answer not yet available — awaiting solution.
                    </p>
                  </div>
                )}
              </div>
            );
          })}
          {totalQuestionPages > 1 && (
            <nav
              aria-label="Question bank pagination"
              className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#E5E5EA] bg-white px-4 py-3"
            >
              <button
                type="button"
                onClick={() => setQuestionPage((current) => Math.max(1, current - 1))}
                disabled={questionPage === 1}
                className="min-h-10 rounded-xl border border-[#D2D2D7] px-4 text-sm font-semibold text-[#1D1D1F] transition-colors hover:bg-[#F5F5F7] disabled:cursor-not-allowed disabled:opacity-40"
              >
                Previous
              </button>
              <p aria-live="polite" className="text-sm font-medium text-[#6E6E73]">
                Page {questionPage} of {totalQuestionPages}
              </p>
              <button
                type="button"
                onClick={() => setQuestionPage((current) => Math.min(totalQuestionPages, current + 1))}
                disabled={questionPage === totalQuestionPages}
                className="min-h-10 rounded-xl border border-[#D2D2D7] px-4 text-sm font-semibold text-[#1D1D1F] transition-colors hover:bg-[#F5F5F7] disabled:cursor-not-allowed disabled:opacity-40"
              >
                Next
              </button>
            </nav>
          )}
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
