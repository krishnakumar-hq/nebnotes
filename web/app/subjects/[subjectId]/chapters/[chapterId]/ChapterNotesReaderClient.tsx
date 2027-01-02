'use client';
import { EDITOR_SCHOOL_NOTE_CHAPTERS } from '../../../../../../shared/data/editorSchoolNoteChapters.generated';
import type { ChapterNote } from '../../../../../../shared/types';

import React, { useState, useMemo, useEffect, useRef, Suspense } from 'react';
import dynamic from 'next/dynamic';
import { useParams, useSearchParams, useRouter } from 'next/navigation';
import { useStaticContentVisibility } from '../../../../../lib/useStaticContentVisibility';
import { usePublishedCurriculumOverrides } from '../../../../../lib/usePublishedCurriculumOverrides';
import Link from 'next/link';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Breadcrumb } from '../../../../../components/Breadcrumb';
import { MathRenderer } from '../../../../../components/MathRenderer';
import { StructuredNoteReader } from '../../../../../components/StructuredNoteReader';
import { ChapterNoteContent } from '../../../../../components/ChapterNoteContent';
import { ChapterNoteGlossary } from '../../../../../components/ChapterNoteGlossary';
import { MathSolutionLayout } from '../../../../../components/MathSolutionLayout';
import { BookmarkButton } from '../../../../../components/BookmarkButton';
import { ChapterProgressTracker } from '../../../../../components/ChapterProgressTracker';
import type { ManagedSiteContent } from '../../../../../../shared/data/managedSiteContent';
import { PublishedContentFeed } from '../../../../../components/PublishedContentFeed';
import { PublishedMcqPlayer } from '../../../../../components/PublishedMcqPlayer';
const MathChapter1Hub = dynamic(() => import('../../../../../components/MathChapter1Hub').then((m) => m.MathChapter1Hub));
const MathChapter2Hub = dynamic(() => import('../../../../../components/MathChapter2Hub').then((m) => m.MathChapter2Hub));
const MathChapter3Hub = dynamic(() => import('../../../../../components/MathChapter3Hub').then((m) => m.MathChapter3Hub));
const MathChapter15Hub = dynamic(() => import('../../../../../components/MathChapter15Hub').then((m) => m.MathChapter15Hub), { ssr: false });
const MathChapter17Hub = dynamic(() => import('../../../../../components/MathChapter17Hub').then((m) => m.MathChapter17Hub), { ssr: false });
const MathChapter19Hub = dynamic(() => import('../../../../../components/MathChapter19Hub').then((m) => m.MathChapter19Hub), { ssr: false });
const MathChapter20Hub = dynamic(() => import('../../../../../components/MathChapter20Hub').then((m) => m.MathChapter20Hub), { ssr: false });
const PhysicsChapter3Hub = dynamic(() => import('../../../../../components/PhysicsChapter3Hub').then((m) => m.PhysicsChapter3Hub), { ssr: false });

const ChemistryReferenceLessonVisual = dynamic(() => import('../../../../../components/ChemistryReferenceLessonVisual').then((m) => m.ChemistryReferenceLessonVisual), { ssr: false });
const LessonContentVisual = dynamic(() => import('../../../../../components/LessonContentVisual').then((m) => m.LessonContentVisual), { ssr: false });
const G12NepaliAamakoSapanaVisual = dynamic(() => import('../../../../../components/G12NepaliAamakoSapanaVisual').then((m) => m.G12NepaliAamakoSapanaVisual), { ssr: false });
const GasLawGraphs = dynamic(() => import('../../../../../components/GasLawGraphs').then((m) => m.GasLawGraphs), { ssr: false });
const ChemistryUnit1Diagram = dynamic(() => import('../../../../../components/ChemistryUnit1Diagram').then((m) => m.ChemistryUnit1Diagram), { ssr: false });
const ChemistryUnit1Hub = dynamic(() => import('../../../../../components/ChemistryUnit1Hub').then((m) => m.ChemistryUnit1Hub), { ssr: false });
const ChemistryUnit2Hub = dynamic(() => import('../../../../../components/ChemistryUnit2Hub').then((m) => m.ChemistryUnit2Hub), { ssr: false });
const ChemistryUnit3Hub = dynamic(() => import('../../../../../components/ChemistryUnit3Hub').then((m) => m.ChemistryUnit3Hub), { ssr: false });
const ChemistryUnit4Hub = dynamic(() => import('../../../../../components/ChemistryUnit4Hub').then((m) => m.ChemistryUnit4Hub), { ssr: false });
const ChemistryUnit5Hub = dynamic(() => import('../../../../../components/ChemistryUnit5Hub').then((m) => m.ChemistryUnit5Hub), { ssr: false });
const ChemistryUnit6Hub = dynamic(() => import('../../../../../components/ChemistryUnit6Hub').then((m) => m.ChemistryUnit6Hub), { ssr: false });
const ChemistryUnit7Hub = dynamic(() => import('../../../../../components/ChemistryUnit7Hub').then((m) => m.ChemistryUnit7Hub), { ssr: false });
const ChemistryUnit8Hub = dynamic(() => import('../../../../../components/ChemistryUnit8Hub').then((m) => m.ChemistryUnit8Hub), { ssr: false });
const ChemistryUnit9Hub = dynamic(() => import('../../../../../components/ChemistryUnit9Hub').then((m) => m.ChemistryUnit9Hub), { ssr: false });
const ChemistryUnit10Hub = dynamic(() => import('../../../../../components/ChemistryUnit10Hub').then((m) => m.ChemistryUnit10Hub), { ssr: false });
const ChemistryUnit11Hub = dynamic(() => import('../../../../../components/ChemistryUnit11Hub').then((m) => m.ChemistryUnit11Hub), { ssr: false });
const ChemistryUnit12Hub = dynamic(() => import('../../../../../components/ChemistryUnit12Hub').then((m) => m.ChemistryUnit12Hub), { ssr: false });
const ChemistryUnit13Hub = dynamic(() => import('../../../../../components/ChemistryUnit13Hub').then((m) => m.ChemistryUnit13Hub), { ssr: false });
const ChemistryUnit14Hub = dynamic(() => import('../../../../../components/ChemistryUnit14Hub').then((m) => m.ChemistryUnit14Hub), { ssr: false });
const ChemistryUnit15Hub = dynamic(() => import('../../../../../components/ChemistryUnit15Hub').then((m) => m.ChemistryUnit15Hub), { ssr: false });
const ChemistryUnit16Hub = dynamic(() => import('../../../../../components/ChemistryUnit16Hub').then((m) => m.ChemistryUnit16Hub), { ssr: false });
const ChemistryUnit17Hub = dynamic(() => import('../../../../../components/ChemistryUnit17Hub').then((m) => m.ChemistryUnit17Hub), { ssr: false });
const PhysicsChapter1Hub = dynamic(() => import('../../../../../components/PhysicsChapter1Hub').then((m) => m.PhysicsChapter1Hub), { ssr: false });
const PhysicsChapter2Hub = dynamic(() => import('../../../../../components/PhysicsChapter2Hub').then((m) => m.PhysicsChapter2Hub), { ssr: false });
const PhysicsChapter4Hub = dynamic(() => import('../../../../../components/PhysicsChapter4Hub').then((m) => m.PhysicsChapter4Hub), { ssr: false });
const PhysicsChapter5Hub = dynamic(() => import('../../../../../components/PhysicsChapter5Hub').then((m) => m.PhysicsChapter5Hub), { ssr: false });
const PhysicsChapter6Hub = dynamic(() => import('../../../../../components/PhysicsChapter6Hub').then((m) => m.PhysicsChapter6Hub), { ssr: false });
const PhysicsChapter7Hub = dynamic(() => import('../../../../../components/PhysicsChapter7Hub').then((m) => m.PhysicsChapter7Hub), { ssr: false });
const PhysicsChapter8Hub = dynamic(() => import('../../../../../components/PhysicsChapter8Hub').then((m) => m.PhysicsChapter8Hub), { ssr: false });
const PhysicsChapter9Hub = dynamic(() => import('../../../../../components/PhysicsChapter9Hub').then((m) => m.PhysicsChapter9Hub), { ssr: false });
const PhysicsChapter10Hub = dynamic(() => import('../../../../../components/PhysicsChapter10Hub').then((m) => m.PhysicsChapter10Hub), { ssr: false });
const PhysicsChapter11Hub = dynamic(() => import('../../../../../components/PhysicsChapter11Hub').then((m) => m.PhysicsChapter11Hub), { ssr: false });
const PhysicsChapter12Hub = dynamic(() => import('../../../../../components/PhysicsChapter12Hub').then((m) => m.PhysicsChapter12Hub), { ssr: false });
const PhysicsChapter13Hub = dynamic(() => import('../../../../../components/PhysicsChapter13Hub').then((m) => m.PhysicsChapter13Hub), { ssr: false });
const PhysicsChapter14Hub = dynamic(() => import('../../../../../components/PhysicsChapter14Hub').then((m) => m.PhysicsChapter14Hub), { ssr: false });
const PhysicsChapter15Hub = dynamic(() => import('../../../../../components/PhysicsChapter15Hub').then((m) => m.PhysicsChapter15Hub), { ssr: false });
const PhysicsChapter16Hub = dynamic(() => import('../../../../../components/PhysicsChapter16Hub').then((m) => m.PhysicsChapter16Hub), { ssr: false });
const PhysicsChapter17Hub = dynamic(() => import('../../../../../components/PhysicsChapter17Hub').then((m) => m.PhysicsChapter17Hub), { ssr: false });
const PhysicsChapter18Hub = dynamic(() => import('../../../../../components/PhysicsChapter18Hub').then((m) => m.PhysicsChapter18Hub), { ssr: false });
const PhysicsChapter19Hub = dynamic(() => import('../../../../../components/PhysicsChapter19Hub').then((m) => m.PhysicsChapter19Hub), { ssr: false });
const PhysicsChapter20Hub = dynamic(() => import('../../../../../components/PhysicsChapter20Hub').then((m) => m.PhysicsChapter20Hub), { ssr: false });
const PhysicsChapter21Hub = dynamic(() => import('../../../../../components/PhysicsChapter21Hub').then((m) => m.PhysicsChapter21Hub), { ssr: false });
const PhysicsChapter22Hub = dynamic(() => import('../../../../../components/PhysicsChapter22Hub').then((m) => m.PhysicsChapter22Hub), { ssr: false });
const PhysicsChapter23Hub = dynamic(() => import('../../../../../components/PhysicsChapter23Hub').then((m) => m.PhysicsChapter23Hub), { ssr: false });
const PhysicsChapter24Hub = dynamic(() => import('../../../../../components/PhysicsChapter24Hub').then((m) => m.PhysicsChapter24Hub), { ssr: false });
const PhysicsChapter25Hub = dynamic(() => import('../../../../../components/PhysicsChapter25Hub').then((m) => m.PhysicsChapter25Hub), { ssr: false });
const PhysicsChapter26Hub = dynamic(() => import('../../../../../components/PhysicsChapter26Hub').then((m) => m.PhysicsChapter26Hub), { ssr: false });
const ComputerUnitHub = dynamic(() => import('../../../../../components/ComputerUnitHub').then((m) => m.ComputerUnitHub), { ssr: false });
const NepaliLessonHub = dynamic(() => import('../../../../../components/NepaliLessonHub').then((m) => m.NepaliLessonHub), { ssr: false });
const EnglishLessonHub = dynamic(() => import('../../../../../components/EnglishLessonHub').then((m) => m.EnglishLessonHub), { ssr: false });
const Grade11EnglishLessonHub = dynamic(() => import('../../../../../components/Grade11EnglishLessonHub').then((m) => m.Grade11EnglishLessonHub), { ssr: false });
import { dataStore, formatCurriculumUnitTitle } from '../../../../../lib/dataStore';
import {
  GRADE11_MATH_LEGACY_CHAPTERS,
  GRADE11_MATH_TEXTBOOK_CHAPTERS,
  GRADE11_MATH_TEXTBOOK_EXERCISES,
  getGrade11MathExerciseHref,
  getGrade11MathTextbookChapterId,
} from '../../../../../../shared/data/grade11MathTextbookStructure';
import {
  BookOpen,
  Lightbulb,
  CheckCircle2,
  FileText,
  ArrowRight,
  ArrowLeft,
  Search,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Layers,
  BookCheck,
  Star,
  X,
  AlertCircle,
  Copy,
  Check,
} from 'lucide-react';
import { useToast } from '../../../../../components/ui/motion/ToastProvider';

function ChapterNotesReaderContent({ previewSubjectId, previewChapterId, previewItem }: { previewSubjectId?: string; previewChapterId?: string; previewItem?: ManagedSiteContent } = {}) {
  const params = useParams();
  const searchParams = useSearchParams();
  const router = useRouter();
  const toast = useToast();
  const prefersReducedMotion = useReducedMotion();

  const subjectId = previewSubjectId || params?.subjectId as string;
  const chapterId = previewChapterId || params?.chapterId as string;

  const { getOverride } = usePublishedCurriculumOverrides('school');
  const sourceSubject = dataStore.getSubjectById(subjectId);
  const subjectOverride = getOverride('subject', subjectId);
  const subject = sourceSubject && subjectOverride
    ? { ...sourceSubject, name: subjectOverride.title, description: subjectOverride.description ?? sourceSubject.description }
    : sourceSubject;
  const sourceChapter = dataStore.getChapterById(chapterId, subjectId);
  const chapterOverride = getOverride('chapter', chapterId);
  const chapter = sourceChapter && chapterOverride
    ? { ...sourceChapter, title: chapterOverride.title, lessonTitle: chapterOverride.title, description: chapterOverride.description ?? sourceChapter.description }
    : sourceChapter;
  const baseNote = dataStore.getChapterNote(chapterId, subjectId);
  const controlledChapter = EDITOR_SCHOOL_NOTE_CHAPTERS.includes(chapterId);
  const [loadedNote, setLoadedNote] = useState<{ chapterId: string; note: ChapterNote | null } | null>(null);
  useEffect(() => {
    if (!controlledChapter) return;
    const controller = new AbortController();
    fetch('/api/school-static-note?' + new URLSearchParams({ chapterId, subjectId }), { cache: 'no-store', signal: controller.signal })
      .then(async (response) => {
        if (!response.ok) throw new Error('School note unavailable');
        const data = await response.json() as { note: ChapterNote | null };
        setLoadedNote({ chapterId, note: data.note });
      }).catch(() => { /* Withhold controlled content if visibility cannot be checked. */ });
    return () => controller.abort();
  }, [chapterId, subjectId, controlledChapter]);
  const sourceNote = controlledChapter ? (loadedNote?.chapterId === chapterId ? loadedNote.note : null) : baseNote;
  const hiddenStaticContentIds = useStaticContentVisibility();
  const note = sourceNote && hiddenStaticContentIds && !hiddenStaticContentIds.has(sourceNote.id) ? sourceNote : null;
  const isCurrentPythonStudioPairLesson = subjectId === 'g11-sci-math' && chapterId === 'g11-mat-text-c10';
  const studentFacingNoteSections = useMemo(() => {
    const sections = note?.sections || [];
    if (
      isCurrentPythonStudioPairLesson
      && sections.length === 1
      && sections[0].heading.trim().toLowerCase() === 'introduction'
      && /@\[(?:pdf|document)\]/i.test(sections[0].content)
    ) {
      return [{ ...sections[0], heading: 'Chapter Study Material' }];
    }
    return sections;
  }, [isCurrentPythonStudioPairLesson, note]);
  const isGrade11MathChapter1 = subjectId === 'g11-sci-math' && chapterId === getGrade11MathTextbookChapterId(1);
  const isGrade11MathFunctions = subjectId === 'g11-sci-math' && chapterId === getGrade11MathTextbookChapterId(2);
  const isGrade11MathCurveSketching = subjectId === 'g11-sci-math' && chapterId === getGrade11MathTextbookChapterId(3);
  const isChapterOverview = searchParams.get('overview') === '1';
  const defaultMathExerciseHref = getGrade11MathExerciseHref('1-1');
  const legacyMathChapter = subjectId === 'g11-sci-math' ? GRADE11_MATH_LEGACY_CHAPTERS[chapterId] : undefined;
  const allChapterQuestions = useMemo(
    () => {
      if (isGrade11MathChapter1) return [];
      const questions = dataStore.getQuestions({ chapterId, subjectId })
        .filter((question) => hiddenStaticContentIds && question.type !== 'mcq' && !hiddenStaticContentIds.has(question.id));
      if (isCurrentPythonStudioPairLesson) {
        return questions.filter((question) => (
          question.chapterId === chapterId
          && (question.status === 'published' || question.status === 'verified')
        ));
      }
      if (isGrade11MathFunctions) return questions.filter((question) => question.status === 'verified');
      if (subjectId === 'g11-sci-math' && chapter?.number === 2) {
        return questions.sort((left, right) => (
          Number(left.exerciseNumber) - Number(right.exerciseNumber)
          || Number(left.questionNumber) - Number(right.questionNumber)
        ));
      }
      return questions;
    },
    [chapter?.number, chapterId, subjectId, isCurrentPythonStudioPairLesson, isGrade11MathChapter1, isGrade11MathFunctions, hiddenStaticContentIds],
  );
  const chapterImportantQuestions = useMemo(() => {
    const questions = dataStore.getImportantQuestions({ chapterId, subjectId });
    return isCurrentPythonStudioPairLesson
      ? questions.filter((question) => (
        question.chapterId === chapterId
        && (question.status === 'published' || question.status === 'verified')
      ))
      : questions;
  }, [chapterId, isCurrentPythonStudioPairLesson, subjectId]);
  const questionSections = useMemo(() => {
    if (!isCurrentPythonStudioPairLesson) return dataStore.getQuestionSectionsByChapter(chapterId);
    const counts = new Map<string, number>();
    allChapterQuestions.forEach((question) => {
      if (question.sectionName) counts.set(question.sectionName, (counts.get(question.sectionName) || 0) + 1);
    });
    return Array.from(counts, ([sectionName, count]) => ({ sectionName, count }));
  }, [allChapterQuestions, chapterId, isCurrentPythonStudioPairLesson]);
  const exercises = useMemo(() => {
    if (!isCurrentPythonStudioPairLesson) return dataStore.getExercisesByChapter(chapterId);
    const entries = new Map<string, { exerciseNumber: string; count: number; topicTitle?: string; sectionName?: string; label?: string }>();
    allChapterQuestions.forEach((question) => {
      const exerciseNumber = question.exerciseNumber
        || question.curriculumRef?.match(/Exercise\s+([\d.]+)/i)?.[1];
      if (!exerciseNumber) return;
      const key = question.sectionName ? `${question.sectionName}:::${exerciseNumber}` : exerciseNumber;
      const existing = entries.get(key);
      if (existing) {
        existing.count += 1;
      } else {
        entries.set(key, {
          exerciseNumber,
          count: 1,
          topicTitle: question.topicTitle,
          sectionName: question.sectionName,
          label: question.sectionName ? `${question.sectionName} — Ex ${exerciseNumber}` : `Exercise ${exerciseNumber}`,
        });
      }
    });
    return Array.from(entries.values()).sort((left, right) => (
      left.exerciseNumber.localeCompare(right.exerciseNumber, undefined, { numeric: true })
    ));
  }, [allChapterQuestions, chapterId, isCurrentPythonStudioPairLesson]);
  const dedicatedExercises = subjectId === 'g11-sci-math'
    ? GRADE11_MATH_TEXTBOOK_EXERCISES.filter((exercise) => exercise.chapterNumber === chapter?.number && exercise.dedicatedPage)
    : [];

  // Check if this chapter exists in another subject/grade (e.g. legacy cross-grade URL access)
  const crossSubjectChapter = !chapter ? dataStore.getChapterById(chapterId) : null;
  const crossSubject = crossSubjectChapter ? dataStore.getSubjectById(crossSubjectChapter.subjectId) : null;

  useEffect(() => {
    if (previewChapterId) return;
    if (legacyMathChapter?.compatibility === 'redirect') {
      router.replace(`/subjects/${subjectId}/chapters/${getGrade11MathTextbookChapterId(legacyMathChapter.canonicalChapterNumbers[0])}`);
      return;
    }
  if (crossSubjectChapter && crossSubjectChapter.subjectId !== subjectId) {
      router.replace(`/subjects/${crossSubjectChapter.subjectId}/chapters/${crossSubjectChapter.id}`);
    }
  }, [crossSubjectChapter, defaultMathExerciseHref, isChapterOverview, isGrade11MathChapter1, legacyMathChapter, subjectId, router, previewChapterId]);

  useEffect(() => {
    if (!chapter || !subject || legacyMathChapter?.compatibility === 'redirect') return;
    if (previewChapterId || (crossSubjectChapter && crossSubjectChapter.subjectId !== subjectId)) return;
    try {
      setChapterHistoryUnavailable(!dataStore.recordChapterView(chapter.id, subject.id));
    } catch {
      setChapterHistoryUnavailable(true);
    }
  }, [chapter, crossSubjectChapter, legacyMathChapter, subject, subjectId, previewChapterId]);

  // Read initial filter params
  const initialSection = searchParams.get('section') || 'all';
  const initialExercise = searchParams.get('exercise') || 'all';
  const initialType = searchParams.get('type') || 'all';

  const [selectedSection, setSelectedSection] = useState<string>(initialSection);
  const [selectedExercise, setSelectedExercise] = useState<string>(initialExercise);
  const [selectedType, setSelectedType] = useState<string>(initialType);
  const [isClientReady, setIsClientReady] = useState(false);
  useEffect(() => {
    setIsClientReady(true);
  }, []);
  const [activeLearningSection, setActiveLearningSection] = useState<'notes' | 'questions' | 'important' | 'mcqs'>(
    initialType === 'all' ? 'notes' : 'questions',
  );
  const sectionNavigationOverrideRef = useRef<'notes' | 'questions' | 'important' | 'mcqs' | null>(null);
  const activateSectionFromNavigation = (
    section: 'notes' | 'questions' | 'important' | 'mcqs',
  ) => {
    // Keep the current-section state in React, but leave fragment updates and
    // target scrolling to the browser's native anchor behavior. This avoids
    // competing with Next.js' patched History API in Firefox.
    sectionNavigationOverrideRef.current = section;
    setActiveLearningSection(section);

    // Preserve the reader's immediate section jumps even when the site-wide
    // stylesheet enables smooth scrolling. The anchor's native fragment
    // navigation runs after this click handler and honors scroll-margin-top.
    const scrollingElement = document.documentElement;
    const previousScrollBehavior = scrollingElement.style.getPropertyValue('scroll-behavior');
    const previousScrollBehaviorPriority = scrollingElement.style.getPropertyPriority('scroll-behavior');
    scrollingElement.style.setProperty('scroll-behavior', 'auto', 'important');
    window.requestAnimationFrame(() => {
      if (
        scrollingElement.style.getPropertyValue('scroll-behavior') !== 'auto'
        || scrollingElement.style.getPropertyPriority('scroll-behavior') !== 'important'
      ) return;
      if (previousScrollBehavior) {
        scrollingElement.style.setProperty('scroll-behavior', previousScrollBehavior, previousScrollBehaviorPriority);
      } else {
        scrollingElement.style.removeProperty('scroll-behavior');
      }
    });
  };
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Desktop sidebar collapsed state
  // Start with the lesson reader expanded; the syllabus remains available in the narrow rail.
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState<boolean>(true);
  // Mobile drawer open state
  const [isMobileDrawerOpen, setIsMobileDrawerOpen] = useState<boolean>(false);
  const [chapterHistoryUnavailable, setChapterHistoryUnavailable] = useState(false);

  // Font size toggle for prescribed lesson text
  const [readingTextFontSize, setReadingTextFontSize] = useState<'base' | 'lg' | 'xl'>('base');
  const [isReadingTextCollapsed, setIsReadingTextCollapsed] = useState<boolean>(false);
  const [readingProgress, setReadingProgress] = useState(0);
  const [copiedLessonLink, setCopiedLessonLink] = useState(false);

  useEffect(() => {
    try {
      const storedSize = window.localStorage.getItem('nebnotes:reading-font-size:v1');
      if (storedSize === 'base' || storedSize === 'lg' || storedSize === 'xl') setReadingTextFontSize(storedSize);
    } catch {
      // Reading controls remain usable for this visit when browser storage is unavailable.
    }
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem('nebnotes:reading-font-size:v1', readingTextFontSize);
    } catch {
      // Do not block reading when browser storage is unavailable or full.
    }
  }, [readingTextFontSize]);

  const handleCopyLessonLink = async () => {
    if (typeof navigator === 'undefined' || typeof navigator.clipboard?.writeText !== 'function') {
      toast('Clipboard access is unavailable in this browser.', 'error');
      return;
    }
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopiedLessonLink(true);
      toast('Lesson link copied to clipboard.', 'success');
      window.setTimeout(() => setCopiedLessonLink(false), 1800);
    } catch {
      toast('Could not copy this lesson link. Copy the address from your browser instead.', 'error');
    }
  };

  // Measure only prescribed lesson text, not the whole page or the later question bank.
  useEffect(() => {
    if (!note?.lessonText || isReadingTextCollapsed || typeof window === 'undefined') {
      setReadingProgress(0);
      return;
    }
    let frame = 0;
    const updateProgress = () => {
      if (frame) window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(() => {
        const section = document.getElementById('section-lesson-text');
        if (!section) { setReadingProgress(0); return; }
        const rect = section.getBoundingClientRect();
        const sectionTop = window.scrollY + rect.top;
        const sectionBottom = sectionTop + rect.height;
        const readingLine = window.scrollY + Math.min(window.innerHeight * 0.72, window.innerHeight - 80);
        const distance = Math.max(1, sectionBottom - sectionTop);
        setReadingProgress(Math.round(Math.max(0, Math.min(100, ((readingLine - sectionTop) / distance) * 100))));
      });
    };
    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress);
    return () => {
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [note?.lessonText, isReadingTextCollapsed]);

  // Keep the sticky section navigation synchronized with the section currently in view.
  useEffect(() => {
    if (!isMobileDrawerOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsMobileDrawerOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isMobileDrawerOpen]);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const sectionMap: Record<string, 'notes' | 'questions' | 'important' | 'mcqs'> = {
      'section-lesson-text': 'notes',
      'section-questions': 'questions',
      'section-mcqs': 'mcqs',
      'section-important': 'important',
    };
    const targets = Object.entries(sectionMap)
      .map(([id, section]) => ({
        section,
        element: document.getElementById(id),
      }))
      .filter((target): target is { section: 'notes' | 'questions' | 'important' | 'mcqs'; element: HTMLElement } => Boolean(target.element));

    if (!targets.length) return;

    // Keep the selected section in sync with native fragment navigation.
    // Browser anchor clicks and Back/Forward can update the hash independently
    // of React's scroll spy (notably in Firefox), so the hash is the durable
    // source of truth for explicit section navigation.
    const syncActiveSectionFromLocation = () => {
      const section = sectionMap[window.location.hash.slice(1)];
      if (!section) return;
      sectionNavigationOverrideRef.current = section;
      setActiveLearningSection(section);
    };

    let frame = 0;
    const updateActiveSection = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        if (sectionNavigationOverrideRef.current) {
          setActiveLearningSection(sectionNavigationOverrideRef.current);
          return;
        }
        // Pick the last section whose heading has crossed the reading line.
        // This avoids long lesson sections masking the questions below them.
        const readingLine = Math.max(140, Math.min(window.innerHeight * 0.35, 280));
        // At the document end, the final section may remain below the reading
        // line because the browser cannot scroll any farther. Treat the final
        // rendered section as active instead of letting the scroll spy reset
        // a clicked bottom-of-page anchor to the first section.
        const scrollRoot = document.scrollingElement || document.documentElement;
        const documentHeight = Math.max(document.documentElement.scrollHeight, document.body.scrollHeight);
        const scrollTop = Math.max(window.scrollY, scrollRoot.scrollTop, document.body.scrollTop);
        const reachedPageEnd = documentHeight > window.innerHeight + 2
          && scrollTop + window.innerHeight >= documentHeight - 2;
        let activeSection = targets[0].section;

        if (reachedPageEnd) {
          // The last anchor must win even when its heading cannot cross the
          // reading line because the browser has reached the scroll boundary.
          activeSection = targets[targets.length - 1].section;
        } else {
          for (const target of targets) {
            if (target.element.getBoundingClientRect().top <= readingLine) {
              activeSection = target.section;
            } else {
              break;
            }
          }
        }

        setActiveLearningSection(activeSection);
      });
    };

    const releaseNavigationOverride = () => {
      if (!sectionNavigationOverrideRef.current) return;
      // A real user scroll gesture hands control back to the scroll spy. Clear
      // the override immediately; its next animation frame reads the position
      // after the browser has applied the wheel, touch or keyboard movement.
      sectionNavigationOverrideRef.current = null;
      updateActiveSection();
    };

    const handleReaderScroll = () => updateActiveSection();

    const releaseNavigationOverrideOnKeyDown = (event: KeyboardEvent) => {
      if (['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', 'Home', 'End', ' '].includes(event.key)) {
        releaseNavigationOverride();
      }
    };

    syncActiveSectionFromLocation();
    updateActiveSection();
    window.addEventListener('hashchange', syncActiveSectionFromLocation);
    window.addEventListener('popstate', syncActiveSectionFromLocation);
    window.addEventListener('wheel', releaseNavigationOverride, { passive: true });
    window.addEventListener('touchstart', releaseNavigationOverride, { passive: true });
    window.addEventListener('keydown', releaseNavigationOverrideOnKeyDown);
    window.addEventListener('scroll', handleReaderScroll, { passive: true });
    window.addEventListener('resize', updateActiveSection);

    return () => {
      window.removeEventListener('hashchange', syncActiveSectionFromLocation);
      window.removeEventListener('popstate', syncActiveSectionFromLocation);
      window.removeEventListener('wheel', releaseNavigationOverride);
      window.removeEventListener('touchstart', releaseNavigationOverride);
      window.removeEventListener('keydown', releaseNavigationOverrideOnKeyDown);
      window.removeEventListener('scroll', handleReaderScroll);
      window.removeEventListener('resize', updateActiveSection);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [allChapterQuestions.length, chapterImportantQuestions.length, note?.lessonText]);

  // Chapters of current subject grouped by structure for sidebar navigation
  const sourceCurriculumSections = useMemo(() => {
    if (!subject) return [];
    return dataStore.getCurriculumStructureBySubject(subject.id);
  }, [subject?.id]);

  const curriculumSections = useMemo(() => sourceCurriculumSections.map((section) => ({
    ...section,
    groups: section.groups.map((group) => ({
      ...group,
      chapters: group.chapters.map((entry) => {
        const override = getOverride('chapter', entry.id);
        return override ? { ...entry, title: override.title, lessonTitle: override.title, description: override.description ?? entry.description } : entry;
      }),
    })),
  })), [sourceCurriculumSections, getOverride]);

  const subjectChapters = useMemo(() => {
    if (!subject) return [];
    return dataStore.getChaptersBySubject(subject.id).map((entry) => {
      const override = getOverride('chapter', entry.id);
      return override ? { ...entry, title: override.title, lessonTitle: override.title, description: override.description ?? entry.description } : entry;
    });
  }, [subject?.id, getOverride]);

  // Previous and next chapter navigation
  const currentChapterIndex = subjectChapters.findIndex((c) => c.id === chapterId);
  const prevChapter = currentChapterIndex > 0 ? subjectChapters[currentChapterIndex - 1] : null;
  const nextChapter = currentChapterIndex >= 0 && currentChapterIndex < subjectChapters.length - 1
    ? subjectChapters[currentChapterIndex + 1]
    : null;

  // Filtered textbook questions. Category tabs keep school question banks
  // together by type while preserving exact legacy ?type= deep links.
  const filteredQuestions = useMemo(() => {
    const groupedTypes: Record<string, string[]> = {
      'group:vsa': ['vsa'],
      'group:short': ['sa'],
      'group:long': ['la'],
      'group:numerical': ['numerical', 'derivation'],
    };
    const selectedTypes = selectedType === 'all'
      ? []
      : groupedTypes[selectedType] || [
          selectedType.startsWith('type:') ? selectedType.slice(5) : selectedType,
        ];

    return allChapterQuestions.filter((q) => {
      if (selectedSection !== 'all' && q.sectionName !== selectedSection) return false;
      if (selectedExercise !== 'all' && q.exerciseNumber !== selectedExercise) return false;
      if (selectedType !== 'all' && !selectedTypes.includes(q.type)) return false;
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        const inQ = q.questionText.toLowerCase().includes(query);
        const inA = q.finalAnswer.toLowerCase().includes(query);
        const inRef = (q.curriculumRef || '').toLowerCase().includes(query);
        if (!inQ && !inA && !inRef) return false;
      }
      return true;
    });
  }, [allChapterQuestions, selectedSection, selectedExercise, selectedType, searchQuery]);

  // Check if subject is language (English or Nepali)
  const isLanguageSubject = useMemo(() => {
    if (!subject) return false;
    const nameLower = subject.name.toLowerCase();
    const idLower = subject.id.toLowerCase();
    return nameLower.includes('english') || nameLower.includes('nepali') || idLower.includes('eng') || idLower.includes('nep');
  }, [subject]);

  const isNepaliSubject = useMemo(() => {
    if (!subject) return false;
    const nameLower = subject.name.toLowerCase();
    const idLower = subject.id.toLowerCase();
    return nameLower.includes('nepali') || idLower.includes('nep');
  }, [subject]);

  const isEnglishReferenceChapter = subjectId === 'g11-eng' || subjectId === 'g12-eng';
  const isNepaliReferenceChapter = subjectId === 'g11-nep' || subjectId === 'g12-nep';
  const isG12NepaliLesson1 = subjectId === 'g12-nep' && chapterId === 'g12-nep-p01';
  const chemistryReferenceVariant = isEnglishReferenceChapter
    ? 'english'
    : isNepaliReferenceChapter
      ? 'nepali'
      : null;

  // Available question types in current chapter
  const availableTypes = useMemo(() => {
    const types = new Set<string>();
    allChapterQuestions.forEach((q) => types.add(q.type));
    return Array.from(types);
  }, [allChapterQuestions]);

  const getQuestionTypeLabel = (type: string) => {
    if (isNepaliSubject) {
      switch (type) {
        case 'vocabulary':
          return 'शब्दभण्डार';
        case 'comprehension':
          return 'बोध र अभिव्यक्ति';
        case 'critical_thinking':
          return 'समीक्षात्मक तथा भावविश्लेषण';
        case 'grammar':
          return 'व्याकरण';
        case 'writing':
          return 'सिर्जनात्मक लेखन';
        default:
          return type;
      }
    }
    switch (type) {
      case 'vocabulary':
        return 'Ways with Words (Vocabulary)';
      case 'comprehension':
        return 'Reading & Comprehension';
      case 'critical_thinking':
        return 'Critical Thinking & Analysis';
      case 'grammar':
        return 'Grammar & Word Classes';
      case 'writing':
        return 'Writing & Composition';
      case 'vsa':
        return 'Very Short Answer (VSA)';
      case 'sa':
        return 'Short Answer (SA)';
      case 'la':
        return 'Long Answer (LA)';
      case 'numerical':
        return 'Numerical Problem';
      case 'derivation':
        return 'Derivation & Proof';
      case 'conceptual':
        return 'Conceptual Reasoning';
      case 'mcq':
        return 'Multiple Choice (MCQ)';
      default:
        return type.toUpperCase();
    }
  };

  const coreQuestionTypeTabs = [
    { value: 'group:vsa', label: isNepaliSubject ? 'अति छोटो' : 'Very Short', types: ['vsa'] },
    { value: 'group:short', label: isNepaliSubject ? 'छोटो उत्तर' : 'Short Answers', types: ['sa'] },
    { value: 'group:long', label: isNepaliSubject ? 'लामो उत्तर' : 'Long Answers', types: ['la'] },
    { value: 'group:numerical', label: isNepaliSubject ? 'गणितीय / व्युत्पत्ति' : 'Numericals & Derivations', types: ['numerical', 'derivation'] },
  ];
  const questionTypeTabs = [
    { value: 'all', label: isNepaliSubject ? 'सबै प्रश्न' : 'All Questions', types: availableTypes },
    ...coreQuestionTypeTabs.filter((tab) => tab.types.some((type) => availableTypes.includes(type))),
    ...availableTypes
      .filter((type) => !['vsa', 'sa', 'la', 'numerical', 'derivation'].includes(type))
      .map((type) => ({ value: `type:${type}`, label: getQuestionTypeLabel(type), types: [type] })),
  ].map((tab) => ({
    ...tab,
    count: allChapterQuestions.filter((question) => tab.types.includes(question.type)).length,
  }));

  if (crossSubjectChapter && crossSubjectChapter.subjectId !== subjectId) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center space-y-5">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-50 text-amber-800 text-xs font-semibold border border-amber-200">
          Cross-Grade Redirection
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-[#1D1D1F]">
          Lesson Found in {crossSubject?.name || 'Correct Subject'} (Grade {crossSubject?.grade || '12'})
        </h2>
        <p className="text-[#6E6E73] text-sm max-w-md mx-auto">
          This lesson belongs to Grade {crossSubject?.grade || '12'} Compulsory English. Redirecting you to the authentic grade page...
        </p>
        <div>
          <Link
            href={`/subjects/${crossSubjectChapter.subjectId}/chapters/${crossSubjectChapter.id}`}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0071E3] text-white font-medium text-sm transition-all shadow-apple-sm"
          >
            <span>Open Grade {crossSubject?.grade || '12'} Lesson</span>
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    );
  }

  if (!chapter || !subject) {
    if (subject && legacyMathChapter?.compatibility === 'landing') {
      const destinations = legacyMathChapter.canonicalChapterNumbers.map((number) =>
        GRADE11_MATH_TEXTBOOK_CHAPTERS.find((entry) => entry.number === number)
      ).filter((entry) => entry !== undefined);
      return (
        <div className="mx-auto max-w-4xl space-y-6 px-4 py-12">
          <Link href={`/subjects/${subject.id}`} className="text-sm font-semibold text-[#0071E3] hover:underline">
            ← Back to {subject.name}
          </Link>
          <div>
            <p className="text-sm font-semibold text-[#86868B]">Legacy chapter link</p>
            <h1 className="mt-2 text-2xl font-bold text-[#1D1D1F]">This chapter now has separate textbook chapters</h1>
            <p className="mt-2 text-sm text-[#6E6E73]">Choose the matching canonical chapter. Existing bookmarks to this address remain useful.</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {destinations.map((destination) => destination && (
              <Link
                key={destination.id}
                href={`/subjects/${subject.id}/chapters/${destination.id}`}
                className="rounded-2xl border border-[#E5E5EA] bg-white p-5 shadow-sm hover:border-[#0071E3]"
              >
                <span className="text-xs font-semibold text-[#86868B]">Chapter {destination.number}</span>
                <span className="mt-1 block text-lg font-bold text-[#1D1D1F]">{destination.title}</span>
              </Link>
            ))}
          </div>
        </div>
      );
    }
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center space-y-4">
        <h2 className="text-2xl font-bold text-[#1D1D1F]">Lesson or Chapter Not Found</h2>
        <p className="text-[#6E6E73] text-base">The requested lesson record could not be located.</p>
        <Link
          href="/subjects"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0071E3] text-white font-medium text-sm transition-all shadow-apple-sm"
        >
          <BookOpen className="w-4 h-4" />
          <span>Browse All Subjects</span>
        </Link>
      </div>
    );
  }

  if (subjectId === 'g11-nep') {
    return <NepaliLessonHub chapterId={chapterId} />;
  }

  if (subjectId === 'g11-eng') {
    return <Grade11EnglishLessonHub chapterId={chapterId} />;
  }

  if (subjectId === 'g12-eng') {
    return <EnglishLessonHub chapterId={chapterId} />;
  }

  if (subjectId === 'g11-sci-chem' && chapterId === 'g11-chem-c01') {
    return <ChemistryUnit1Hub previewItem={previewItem} />;
  }
  if (subjectId === 'g11-sci-chem' && chapterId === 'g11-chem-stoich-practice') {
    return <ChemistryUnit2Hub previewItem={previewItem} />;
  }
  if (subjectId === 'g11-sci-chem' && chapterId === 'g11-chem-c02') {
    return <ChemistryUnit3Hub previewItem={previewItem} />;
  }
  if (subjectId === 'g11-sci-chem' && chapterId === 'g11-chem-c03') {
    return <ChemistryUnit4Hub previewItem={previewItem} />;
  }
  if (subjectId === 'g11-sci-chem' && chapterId === 'g11-chem-c04') {
    return <ChemistryUnit5Hub previewItem={previewItem} />;
  }
  if (subjectId === 'g11-sci-chem' && chapterId === 'g11-chem-c05') {
    return <ChemistryUnit6Hub previewItem={previewItem} />;
  }
  if (subjectId === 'g11-sci-chem' && chapterId === 'g11-chem-unit-7-gaseous-state') {
    return <ChemistryUnit7Hub previewItem={previewItem} />;
  }
  if (subjectId === 'g11-sci-chem' && chapterId === 'g11-chem-c06') {
    return <ChemistryUnit8Hub previewItem={previewItem} />;
  }
  if (subjectId === 'g11-sci-chem' && chapterId === 'g11-chem-c07') {
    return <ChemistryUnit9Hub previewItem={previewItem} />;
  }
  if (subjectId === 'g11-sci-chem' && chapterId === 'g11-chem-c08') {
    return <ChemistryUnit10Hub previewItem={previewItem} />;
  }
  if (subjectId === 'g11-sci-chem' && chapterId === 'g11-chem-c09') {
    return <ChemistryUnit11Hub previewItem={previewItem} />;
  }
  if (subjectId === 'g11-sci-chem' && chapterId === 'g11-chem-c10') {
    return <ChemistryUnit12Hub previewItem={previewItem} />;
  }
  if (subjectId === 'g11-sci-chem' && chapterId === 'g11-chem-c11') {
    return <ChemistryUnit13Hub previewItem={previewItem} />;
  }
  if (subjectId === 'g11-sci-chem' && chapterId === 'g11-chem-c12') {
    return <ChemistryUnit14Hub previewItem={previewItem} />;
  }
  if (subjectId === 'g11-sci-chem' && chapterId === 'g11-chem-c13') {
    return <ChemistryUnit15Hub previewItem={previewItem} />;
  }
  if (subjectId === 'g11-sci-chem' && chapterId === 'g11-chem-c14') {
    return <ChemistryUnit16Hub previewItem={previewItem} />;
  }
  if (subjectId === 'g11-sci-chem' && chapterId === 'g11-chem-c15') {
    return <ChemistryUnit17Hub previewItem={previewItem} />;
  }
  if (subjectId === 'g11-sci-physics' && (chapterId === 'g11-phy-c01' || chapterId === 'chapter-1')) {
    return <PhysicsChapter1Hub previewItem={previewItem} />;
  }
  if (subjectId === 'g11-sci-physics' && (chapterId === 'g11-phy-c02' || chapterId === 'chapter-2')) {
    return <PhysicsChapter2Hub previewItem={previewItem} />;
  }
  if (subjectId === 'g11-sci-physics' && (chapterId === 'g11-phy-c03' || chapterId === 'chapter-3')) {
    return <PhysicsChapter3Hub previewItem={previewItem} />;
  }
  if (subjectId === 'g11-sci-physics' && (chapterId === 'g11-phy-c04' || chapterId === 'chapter-4')) {
    return <PhysicsChapter4Hub previewItem={previewItem} />;
  }
  if (subjectId === 'g11-sci-physics' && (chapterId === 'g11-phy-c05' || chapterId === 'chapter-5')) {
    return <PhysicsChapter5Hub previewItem={previewItem} />;
  }
  if (subjectId === 'g11-sci-physics' && (chapterId === 'g11-phy-c06' || chapterId === 'chapter-6')) {
    return <PhysicsChapter6Hub previewItem={previewItem} />;
  }
  if (subjectId === 'g11-sci-physics' && (chapterId === 'g11-phy-c07' || chapterId === 'chapter-7')) {
    return <PhysicsChapter7Hub previewItem={previewItem} />;
  }
  if (subjectId === 'g11-sci-physics' && (chapterId === 'g11-phy-c08' || chapterId === 'chapter-8')) {
    return <PhysicsChapter8Hub previewItem={previewItem} />;
  }
  if (subjectId === 'g11-sci-physics' && (chapterId === 'g11-phy-c09' || chapterId === 'chapter-9')) {
    return <PhysicsChapter9Hub previewItem={previewItem} />;
  }
  if (subjectId === 'g11-sci-physics' && (chapterId === 'g11-phy-c10' || chapterId === 'chapter-10')) {
    return <PhysicsChapter10Hub previewItem={previewItem} />;
  }
  if (subjectId === 'g11-sci-physics' && (chapterId === 'g11-phy-c11' || chapterId === 'chapter-11')) {
    return <PhysicsChapter11Hub previewItem={previewItem} />;
  }
  if (subjectId === 'g11-sci-physics' && (chapterId === 'g11-phy-c12' || chapterId === 'chapter-12')) {
    return <PhysicsChapter12Hub previewItem={previewItem} />;
  }
  if (subjectId === 'g11-sci-physics' && (chapterId === 'g11-phy-c13' || chapterId === 'chapter-13')) {
    return <PhysicsChapter13Hub previewItem={previewItem} />;
  }
  if (subjectId === 'g11-sci-physics' && (chapterId === 'g11-phy-c14' || chapterId === 'chapter-14')) {
    return <PhysicsChapter14Hub previewItem={previewItem} />;
  }
  if (subjectId === 'g11-sci-physics' && (chapterId === 'g11-phy-c15' || chapterId === 'chapter-15')) {
    return <PhysicsChapter15Hub previewItem={previewItem} />;
  }
  if (subjectId === 'g11-sci-physics' && (chapterId === 'g11-phy-c16' || chapterId === 'chapter-16')) {
    return <PhysicsChapter16Hub previewItem={previewItem} />;
  }
  if (subjectId === 'g11-sci-physics' && (chapterId === 'g11-phy-c17' || chapterId === 'chapter-17')) {
    return <PhysicsChapter17Hub previewItem={previewItem} />;
  }
  if (subjectId === 'g11-sci-physics' && (chapterId === 'g11-phy-c18' || chapterId === 'chapter-18')) {
    return <PhysicsChapter18Hub previewItem={previewItem} />;
  }
  if (subjectId === 'g11-sci-physics' && (chapterId === 'g11-phy-c19' || chapterId === 'chapter-19')) {
    return <PhysicsChapter19Hub previewItem={previewItem} />;
  }
  if (subjectId === 'g11-sci-physics' && (chapterId === 'g11-phy-c20' || chapterId === 'chapter-20')) {
    return <PhysicsChapter20Hub previewItem={previewItem} />;
  }
  if (subjectId === 'g11-sci-physics' && (chapterId === 'g11-phy-c21' || chapterId === 'chapter-21')) {
    return <PhysicsChapter21Hub previewItem={previewItem} />;
  }
  if (subjectId === 'g11-sci-physics' && (chapterId === 'g11-phy-c22' || chapterId === 'chapter-22')) {
    return <PhysicsChapter22Hub previewItem={previewItem} />;
  }
  if (subjectId === 'g11-sci-physics' && (chapterId === 'g11-phy-c23' || chapterId === 'chapter-23')) {
    return <PhysicsChapter23Hub previewItem={previewItem} />;
  }
  if (subjectId === 'g11-sci-physics' && (chapterId === 'g11-phy-c24' || chapterId === 'chapter-24')) {
    return <PhysicsChapter24Hub previewItem={previewItem} />;
  }
  if (subjectId === 'g11-sci-physics' && (chapterId === 'g11-phy-c25' || chapterId === 'chapter-25')) {
    return <PhysicsChapter25Hub previewItem={previewItem} />;
  }
  if (subjectId === 'g11-sci-physics' && (chapterId === 'g11-phy-c26' || chapterId === 'chapter-26')) {
    return <PhysicsChapter26Hub previewItem={previewItem} />;
  }

  // Grade 11 Computer Science Units 1 to 8 (Shared across Science & Management)
  if (chapterId === 'g11-cs-c01' || chapterId === 'computer-unit-1') {
    return <ComputerUnitHub unitNumber={1} previewItem={previewItem} />;
  }
  if (chapterId === 'g11-cs-c02' || chapterId === 'computer-unit-2') {
    return <ComputerUnitHub unitNumber={2} previewItem={previewItem} />;
  }
  if (chapterId === 'g11-cs-c03' || chapterId === 'computer-unit-3') {
    return <ComputerUnitHub unitNumber={3} previewItem={previewItem} />;
  }
  if (chapterId === 'g11-cs-c04' || chapterId === 'computer-unit-4') {
    return <ComputerUnitHub unitNumber={4} previewItem={previewItem} />;
  }
  if (chapterId === 'g11-cs-c05' || chapterId === 'computer-unit-5') {
    return <ComputerUnitHub unitNumber={5} previewItem={previewItem} />;
  }
  if (chapterId === 'g11-cs-c06' || chapterId === 'computer-unit-6') {
    return <ComputerUnitHub unitNumber={6} previewItem={previewItem} />;
  }
  if (chapterId === 'g11-cs-c07' || chapterId === 'computer-unit-7') {
    return <ComputerUnitHub unitNumber={7} previewItem={previewItem} />;
  }
  if (chapterId === 'g11-cs-c08' || chapterId === 'computer-unit-8') {
    return <ComputerUnitHub unitNumber={8} previewItem={previewItem} />;
  }

  // Grade 11 Mathematics Chapter 1: Logic, Sets and Real Number System Hub
  if (subjectId === 'g11-sci-math' && (chapterId === 'g11-mat-text-c01' || chapterId === 'g11-mat-c01' || chapterId === 'chapter-1')) {
    return <MathChapter1Hub previewItem={previewItem} />;
  }

  // Grade 11 Mathematics Chapter 2: Unit 2 — Functions Hub
  if (subjectId === 'g11-sci-math' && (chapterId === 'g11-mat-text-c02' || chapterId === 'chapter-2')) {
    return <MathChapter2Hub previewItem={previewItem} />;
  }

  // Grade 11 Mathematics Chapter 3: Curve Sketching Hub
  if (subjectId === 'g11-sci-math' && (chapterId === 'g11-mat-text-c03' || chapterId === 'chapter-3')) {
    return <MathChapter3Hub previewItem={previewItem} />;
  }

  // Grade 11 Mathematics Chapter 15: Limits and Continuity Hub
  if (subjectId === 'g11-sci-math' && (chapterId === 'g11-mat-text-c15' || chapterId === 'g11-mat-c13' || chapterId === 'chapter-15')) {
    return <MathChapter15Hub previewItem={previewItem} />;
  }

  // Grade 11 Mathematics Chapter 17: Application of Derivatives Hub
  if (subjectId === 'g11-sci-math' && (chapterId === 'g11-mat-text-c17' || chapterId === 'chapter-17')) {
    return <MathChapter17Hub previewItem={previewItem} />;
  }

  // Grade 11 Mathematics Chapter 19: Numerical Computation Hub
  if (subjectId === 'g11-sci-math' && (chapterId === 'g11-mat-text-c19' || chapterId === 'chapter-19')) {
    return <MathChapter19Hub previewItem={previewItem} />;
  }

  // Grade 11 Mathematics Chapter 20: Numerical Integration Hub
  if (subjectId === 'g11-sci-math' && (chapterId === 'g11-mat-text-c20' || chapterId === 'chapter-20')) {
    return <MathChapter20Hub previewItem={previewItem} />;
  }


  // Reading time estimate
  const readingTimeMinutes = note?.lessonText
    ? Math.max(1, Math.ceil(note.lessonText.split(/\s+/).length / 180))
    : 0;

  if (isGrade11MathChapter1 && !isChapterOverview) {
    return (
      <div className="min-h-screen bg-[#FAF8F5] px-4 py-20 text-center text-sm text-[#6E6E73]">
        Opening Exercise 1.1…
      </div>
    );
  }

  return (
    <div className={`lesson-reader-page min-h-screen bg-white pb-24 ${chemistryReferenceVariant ? `chemistry-reference-pilot chemistry-reference-pilot-${chemistryReferenceVariant}` : ''} ${isG12NepaliLesson1 ? 'g12-nepali' : ''}`}>
      {/* Top Breadcrumb & Mobile Lesson Switcher Bar */}
      <div className="chapter-topbar bg-white/80 backdrop-blur-md border-b border-[#E5E5EA] sticky top-14 sm:top-16 z-30">
        <div className="w-full mx-auto px-3.5 sm:px-6 lg:px-8 py-2.5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 overflow-x-auto min-w-0">
            <Link
              href={`/subjects/${subject.id}`}
              className="chapter-back-link shrink-0 inline-flex items-center gap-1.5 text-xs font-semibold text-[#0071E3] hover:underline"
              title={`Back to ${subject.name}`}
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Back to {subject.name}</span>
              <span className="sm:hidden">Back</span>
            </Link>

            <span className="text-[#C7C7CC] shrink-0 hidden sm:inline">•</span>

            <Breadcrumb
              items={[
                { label: `Grade ${subject.grade} Subjects`, href: `/grades/${subject.grade}` },
                { label: subject.name, href: `/subjects/${subject.id}` },
                ...(chapter.section && chapter.categoryTitle
                  ? [
                      {
                        label: chapter.categoryTitle,
                        href: `/subjects/${subject.id}`,
                      },
                      {
                        label: `${chapter.categoryTitle} ${chapter.chapterNumberInCategory || chapter.number}: ${chapter.title.replace(/^[^:]+:\s*/, '')}`,
                      },
                    ]
                  : chapter.unitTitle
                  ? [
                      {
                        label: formatCurriculumUnitTitle(chapter.unitNumber, chapter.unitTitle),
                        href: `/subjects/${subject.id}?unit=${chapter.unitNumber}`,
                      },
                      {
                        label: `${chapter.curriculumRef ? `CDC ${chapter.curriculumRef}` : `Lesson ${chapter.lessonNumber || chapter.number}`}: ${chapter.lessonTitle || chapter.title}`,
                      },
                    ]
                  : [
                      {
                        label: `Ch ${chapter.number}: ${chapter.title}`,
                      },
                    ]),
              ]}
            />
          </div>
        </div>
        {note?.lessonText && !isReadingTextCollapsed ? (
          <div className="lesson-reading-progress" aria-label="Lesson reading progress">
            <div
              className="lesson-reading-progress__track"
              role="progressbar"
              aria-label="Lesson text reading progress"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={readingProgress}
              aria-valuetext={`${readingProgress}% through lesson text`}
            >
              <div
                className="lesson-reading-progress__fill"
                aria-hidden="true"
                style={{ transform: `scaleX(${readingProgress / 100})` }}
              />
            </div>
          </div>
        ) : null}
      </div>

      {chapterHistoryUnavailable && (
        <p role="status" className="mx-auto max-w-7xl px-4 pt-3 text-xs text-[#805A00]">
          This browser could not save this chapter to your recent activity.
        </p>
      )}

      {/* Main Study Container: Sidebar + Content */}
      <div className="w-full mx-auto px-2.5 sm:px-5 lg:px-7 pt-5 sm:pt-7">
        <div className="lesson-mobile-toc mb-4 lg:hidden">
          <button
            type="button"
            aria-expanded={isMobileDrawerOpen}
            aria-controls="lesson-mobile-toc-panel"
            onClick={() => setIsMobileDrawerOpen((open) => !open)}
            className="inline-flex min-h-10 w-full items-center justify-between gap-3 rounded-xl border border-[#DCE5DC] bg-white px-4 py-2.5 text-sm font-semibold text-[#1D1D1F] shadow-sm transition-colors hover:border-[#BFD3C2] hover:bg-[#F8FAF8] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2E7D32]"
          >
            <span className="inline-flex items-center gap-2">
              <Layers className="h-4 w-4 text-[#2E7D32]" aria-hidden="true" />
              Course contents
            </span>
            <ChevronDown className={`h-4 w-4 transition-transform ${isMobileDrawerOpen ? 'rotate-180' : ''}`} aria-hidden="true" />
          </button>
          <AnimatePresence initial={false}>
            {isMobileDrawerOpen ? (
              <motion.div
                key="lesson-mobile-toc"
                id="lesson-mobile-toc-panel"
                role="region"
                aria-label="Course table of contents"
                initial={prefersReducedMotion ? false : { opacity: 0, height: 0, y: -5 }}
                animate={{ opacity: 1, height: 'auto', y: 0 }}
                exit={{ opacity: 0, height: 0, y: -5 }}
                transition={{ duration: prefersReducedMotion ? 0 : 0.18, ease: 'easeOut' }}
                className="lesson-mobile-toc-panel mt-2 overflow-hidden rounded-xl border border-[#E5E5EA] bg-white shadow-sm"
              >
                <div className="max-h-[55vh] overflow-y-auto p-3">
                  <p className="px-2 pb-2 text-[11px] font-bold uppercase tracking-wide text-[#6E6E73]">Jump to a lesson</p>
                  {curriculumSections.map((sec, secIdx) => (
                    <section key={sec.sectionTitle || secIdx} className="mb-3 last:mb-0">
                      {curriculumSections.length > 1 ? (
                        <h3 className="px-2 py-1 text-[10px] font-bold uppercase tracking-wide text-[#0071E3]">{sec.sectionTitle}</h3>
                      ) : null}
                      {sec.groups.map((group) => (
                        <div key={group.groupKey} className="mb-2 last:mb-0">
                          <p className="px-2 py-1 text-[10px] font-semibold uppercase tracking-wide text-[#86868B]">{group.groupTitle}</p>
                          <div className="space-y-0.5">
                            {group.chapters.map((ch) => {
                              const isActive = ch.id === chapterId;
                              const label = group.isLiterature
                                ? `${group.categoryTitle || 'Selection'} ${ch.chapterNumberInCategory || ch.number}: ${ch.title.replace(/^[^:]+:\s*/, '')}`
                                : ch.lessonTitle
                                  ? `${ch.curriculumRef ? `CDC ${ch.curriculumRef}` : `L${ch.lessonNumber || ch.number}`}: ${ch.lessonTitle || ch.title}`
                                  : ch.title;
                              return (
                                <Link
                                  key={ch.id}
                                  href={`/subjects/${subject.id}/chapters/${ch.id}`}
                                  aria-current={isActive ? 'page' : undefined}
                                  onClick={() => setIsMobileDrawerOpen(false)}
                                  className={`lesson-mobile-toc-link flex items-center justify-between gap-2 rounded-lg px-3 py-2 text-xs transition-colors ${isActive ? 'bg-[#EAF3EC] font-bold text-[#205D2A]' : 'text-[#1D1D1F] hover:bg-[#F5F5F7]'}`}
                                >
                                  <span>{label}</span>
                                  {isActive ? <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" /> : null}
                                </Link>
                              );
                            })}
                          </div>
                        </div>
                      ))}
                    </section>
                  ))}
                </div>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>
        <div className="flex gap-8 items-start">
          {/* ============================================================ */}
          {/* DESKTOP STICKY COLLAPSIBLE SIDEBAR                           */}
          {/* ============================================================ */}
          <aside
            data-expanded={isSidebarCollapsed ? 'false' : 'true'}
            style={{
              width: isSidebarCollapsed ? '3.5rem' : 'clamp(18rem, 22.222vw, 20rem)',
              flexBasis: isSidebarCollapsed ? '3.5rem' : 'clamp(18rem, 22.222vw, 20rem)',
              flexShrink: 0,
            }}
            className="lesson-curriculum-sidebar hidden lg:block"
          >
            <div className="lesson-curriculum-sidebar__panel sticky top-28 bg-white rounded-2xl border border-[#E5E5EA] shadow-apple-sm overflow-hidden flex flex-col max-h-[calc(100vh-8.5rem)]">
              {/* Sidebar Header with Collapse Button */}
              <div className="p-4 border-b border-[#E5E5EA] bg-[#F5F5F7] flex items-center justify-between gap-2">
                {!isSidebarCollapsed && (
                  <div className="overflow-hidden">
                    <span className="text-[11px] font-semibold text-[#0071E3] uppercase tracking-wider block truncate">
                      {subject.name}
                    </span>
                    <h2 className="text-[15px] font-bold text-[#1D1D1F] truncate">
                      Course Curriculum
                    </h2>
                  </div>
                )}
                <button
                  type="button"
                  aria-expanded={!isSidebarCollapsed}
                  aria-label={isSidebarCollapsed ? 'Expand syllabus navigation' : 'Collapse syllabus navigation'}
                  onClick={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
                  className="p-1.5 rounded-lg hover:bg-[#E5E5EA] text-[#6E6E73] transition-colors"
                  title={isSidebarCollapsed ? 'Expand syllabus navigation' : 'Collapse syllabus navigation'}
                >
                  {isSidebarCollapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
                </button>
              </div>

              {/* Sidebar Lesson List */}
              {!isSidebarCollapsed && (
                <div className="overflow-y-auto p-3 space-y-4 text-sm divide-y divide-[#E5E5EA]">
                  {curriculumSections.map((sec, secIdx) => (
                    <div key={sec.sectionTitle || secIdx} className="space-y-3 pt-3 first:pt-0">
                      {curriculumSections.length > 1 && (
                        <span className="text-[10px] font-bold text-[#0071E3] uppercase tracking-wider px-2 block">
                          {sec.sectionTitle}
                        </span>
                      )}
                      {sec.groups.map((group) => (
                        <div key={group.groupKey} className="space-y-1">
                          <span className="text-[11px] font-semibold text-[#86868B] uppercase tracking-wider px-2 block">
                            {group.groupTitle}
                          </span>
                          <div className="space-y-0.5">
                            {group.chapters.map((ch) => {
                              const isActive = ch.id === chapterId;
                              const label = group.isLiterature
                                ? `${group.categoryTitle || 'Selection'} ${ch.chapterNumberInCategory || ch.number}: ${ch.title.replace(/^[^:]+:\s*/, '')}`
                                : ch.lessonTitle
                                ? `${ch.curriculumRef ? `CDC ${ch.curriculumRef}` : `L${ch.lessonNumber || ch.number}`}: ${ch.lessonTitle || ch.title}`
                                : ch.title;
                              return (
                                <Link
                                  key={ch.id}
                                  href={`/subjects/${subject.id}/chapters/${ch.id}`}
                                  data-active={isActive ? "true" : "false"}
                                  aria-current={isActive ? "page" : undefined}
                                  className={`lesson-curriculum-link block px-3 py-1.5 rounded-xl text-[13px] font-medium transition-all leading-snug ${
                                    isActive
                                      ? 'bg-[#0071E3]/10 text-[#0071E3] font-semibold'
                                      : 'text-[#1D1D1F] hover:bg-[#F5F5F7]'
                                  }`}
                                >
                                  <div className="flex items-center justify-between gap-2">
                                    <span className="line-clamp-2">{label}</span>
                                    {isActive && <ArrowRight className="w-3.5 h-3.5 shrink-0" />}
                                  </div>
                                </Link>
                              );
                            })}
                          </div>
                        </div>
                      ))}
                    </div>
                  ))}
                </div>
              )}

            </div>
          </aside>

          {/* ============================================================ */}
          {/* MAIN LESSON STUDY COLUMN (Fluid width for comfortable reading) */}
          {/* ============================================================ */}
          <div className="flex-1 min-w-0 max-w-none mx-auto space-y-6 w-full editorial-main">
            {/* Lesson Master Header Card */}
            <div className="w-full min-w-0 bg-white rounded-2xl p-3 sm:p-4 border border-[#E5E5EA] shadow-apple-sm space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-semibold px-3 py-1 rounded-full bg-[#F5F5F7] text-[#1D1D1F] border border-[#E5E5EA] uppercase tracking-wider">
                    {chapter.unitTitle
                      ? `Unit ${chapter.unitNumber} • ${chapter.curriculumRef ? `CDC ${chapter.curriculumRef}` : `Lesson ${chapter.lessonNumber || chapter.number}`}`
                      : `Chapter ${chapter.number}`} • Class {subject.grade}
                  </span>
                  <span className="text-xs text-[#86868B] font-medium">
                    {subject.name} ({subject.code})
                  </span>
                </div>

                <div className="flex flex-wrap items-center justify-start sm:justify-end gap-2 min-w-0 max-w-full">
                  {!previewChapterId && <BookmarkButton
                    resourceId={note?.id || chapter.id}
                    resourceType="notes"
                    title={`${subject.name} - ${chapter.lessonTitle || chapter.title}`}
                    subjectId={subject.id}
                    chapterId={chapter.id}
                  />}
                  {!previewChapterId && <ChapterProgressTracker chapterId={chapter.id} subjectId={subject.id} />}
                </div>
              </div>

              <div>
                <h1 className="text-3xl sm:text-4xl lg:text-[40px] font-bold text-[#1D1D1F] tracking-tight leading-tight">
                  {chapter.title}
                </h1>
                {chapter.nepaliTitle && (
                  <p className="text-base sm:text-lg font-medium text-[#6E6E73] mt-1.5 font-nepali">
                    {chapter.nepaliTitle}
                  </p>
                )}
              </div>

              {chapter.description && (
                <p className="text-[17px] sm:text-[18px] text-[#6E6E73] leading-relaxed pt-2 border-t border-[#E5E5EA]">
                  {chapter.description}
                </p>
              )}
            </div>

            {/* Immediate chapter navigation — section choices are visible before scrolling. */}
            <nav
              aria-label="Chapter learning sections"
              data-client-ready={isClientReady ? 'true' : 'false'}
              className="chapter-section-nav sticky top-[7.5rem] z-20 -mx-1 flex flex-wrap items-center gap-2 rounded-2xl border border-[#E5E5EA] bg-white/95 p-2 shadow-sm backdrop-blur"
            >
              {note?.lessonText && (
                <a
                  href="#section-lesson-text"
                  onClick={() => {
                    activateSectionFromNavigation('notes');
                    setSelectedType('all');
                    setSelectedSection('all');
                    setSelectedExercise('all');
                    setSearchQuery('');
                  }}
                  aria-current={activeLearningSection === 'notes' ? 'location' : undefined}
                  data-active={activeLearningSection === 'notes'}
                  className="chapter-section-nav__item shrink-0 rounded-full border px-3.5 py-2 text-xs font-semibold transition-colors"
                >
                  Chapter Notes
                </a>
              )}
              {allChapterQuestions.length > 0 && (
                <a
                  href="#section-questions"
                  onClick={() => {
                    activateSectionFromNavigation('questions');
                    setSelectedType('all');
                    setSelectedSection('all');
                    setSelectedExercise('all');
                    setSearchQuery('');
                  }}
                  aria-current={activeLearningSection === 'questions' && selectedType === 'all' ? 'location' : undefined}
                  data-active={activeLearningSection === 'questions' && selectedType === 'all'}
                  className="chapter-section-nav__item shrink-0 rounded-full border px-3.5 py-2 text-xs font-semibold transition-colors"
                >
                  All Questions
                </a>
              )}
              {questionTypeTabs
                .filter((tab) => tab.value !== "all" && tab.count > 0)
                .map((tab) => {
                  const active = activeLearningSection === 'questions' && (
                    selectedType === tab.value
                    || (tab.value.startsWith('group:') && tab.types.includes(selectedType))
                    || (tab.value.startsWith('type:') && selectedType === tab.value.slice(5))
                  );
                  return (
                    <a
                      key={tab.value}
                      href="#section-questions"
                      onClick={() => {
                        setSelectedType(tab.value);
                        activateSectionFromNavigation('questions');
                      }}
                      aria-current={active ? 'location' : undefined}
                      data-active={active}
                      className="chapter-section-nav__item shrink-0 rounded-full border px-3.5 py-2 text-xs font-semibold transition-colors"
                    >
                      {tab.label}
                    </a>
                  );
                })}
              {chapterImportantQuestions.length > 0 && (
                <a
                  href="#section-important"
                  onClick={() => activateSectionFromNavigation('important')}
                  aria-current={activeLearningSection === 'important' ? 'location' : undefined}
                  data-active={activeLearningSection === 'important'}
                  className="chapter-section-nav__item shrink-0 rounded-full border px-3.5 py-2 text-xs font-semibold transition-colors"
                >
                  Important Questions
                </a>
              )}
              <a
                href="#section-mcqs"
                onClick={() => activateSectionFromNavigation('mcqs')}
                aria-current={activeLearningSection === 'mcqs' ? 'location' : undefined}
                data-active={activeLearningSection === 'mcqs'}
                className="chapter-section-nav__item shrink-0 rounded-full border px-3.5 py-2 text-xs font-semibold transition-colors"
              >
                MCQ Practice
              </a>
              <button
                type="button"
                onClick={() => void handleCopyLessonLink()}
                className="chapter-copy-link-button inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#E5E5EA] bg-white px-3.5 py-2 text-xs font-semibold text-[#53645A] hover:border-[#BFD3C2] hover:bg-[#F1F8F2] hover:text-[#205D2A]"
                aria-label={copiedLessonLink ? 'Lesson link copied' : 'Copy lesson link'}
                title="Copy lesson link"
              >
                {copiedLessonLink ? <Check className="h-3.5 w-3.5" aria-hidden="true" /> : <Copy className="h-3.5 w-3.5" aria-hidden="true" />}
                <span>{copiedLessonLink ? 'Copied' : 'Copy link'}</span>
              </button>
            </nav>

            {chemistryReferenceVariant && (
              <ChemistryReferenceLessonVisual
                variant={chemistryReferenceVariant}
                grade={String(subject.grade)}
                chapterId={chapter.id}
                lessonTitle={chapter.lessonTitle || chapter.title}
                sectionLabel={chapter.section || (chemistryReferenceVariant === 'nepali' ? 'अनिवार्य नेपाली' : 'English')}
                topics={chapter.topics}
                hasReadingText={Boolean(note?.lessonText)}
                hasSummary={Boolean(note?.summary || (note?.mainThemes && note.mainThemes.length > 0))}
                questionCount={allChapterQuestions.length}
                importantQuestionCount={chapterImportantQuestions.length}
                exerciseCount={exercises.length + dedicatedExercises.length}
              />
            )}

            {isG12NepaliLesson1 && <G12NepaliAamakoSapanaVisual />}

            {dedicatedExercises.length > 0 && (
              <section className="rounded-2xl border border-[#E5E5EA] bg-white p-6 shadow-apple-sm">
                <h2 className="text-xl font-bold text-[#1D1D1F]">Chapter exercises</h2>
                <p className="mt-2 text-sm leading-6 text-[#6E6E73]">
                  Open an available exercise solution.
                </p>
                <div className="mt-4 flex flex-col gap-3 sm:flex-row">
                  {dedicatedExercises.map((exercise) => (
                    <Link
                      key={exercise.exerciseId}
                      href={`/subjects/${subjectId}/chapters/${chapterId}/exercises/${exercise.exerciseId}`}
                      aria-current={isGrade11MathChapter1 && exercise.exerciseId === '1-1' ? 'page' : undefined}
                      className={`inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold ${
                        isGrade11MathChapter1 && exercise.exerciseId === '1-1'
                          ? 'bg-[#0071E3] text-white hover:bg-[#0062C4]'
                          : 'border border-[#E5E5EA] bg-white text-[#0071E3] hover:bg-[#F5F5F7]'
                      }`}
                    >
                      {exercise.title} <ArrowRight className="h-4 w-4" />
                    </Link>
                  ))}
                </div>
              </section>
            )}

            {isGrade11MathFunctions && (
              <section role="status" className="rounded-2xl border border-amber-300 bg-amber-50 p-5 text-sm leading-6 text-amber-950">
                <h2 className="font-bold">Functions source verification pending</h2>
                <p className="mt-1">
                  Six stored records are labeled for Exercises 2.1 and 2.2, but the project has no textbook pages to confirm their exercise numbers, question wording, chapter assignment, or solutions. The records cite a CDC solution-manual PDF that could not be retrieved during this audit, so they are retained for review and withheld from verified listings. Exercise 2.3 is not listed as verified content.
                </p>
              </section>
            )}

            {/* ============================================================ */}
            {/* SECTION 1: OFFICIAL PRESCRIBED LESSON READING TEXT           */}
            {/* ============================================================ */}
            {note?.lessonText && (
              <section id="section-lesson-text" className="scroll-mt-32 space-y-4">
                <div className="bg-white rounded-2xl p-3 sm:p-5 lg:p-7 border border-[#E5E5EA] shadow-apple-sm space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E5E5EA] pb-4">
                    <div className="flex items-center space-x-2.5">
                      <div className="w-8 h-8 rounded-lg bg-[#F5F5F7] flex items-center justify-center text-[#1D1D1F]">
                        <FileText className="w-4 h-4" />
                      </div>
                      <div>
                        <h2 className="text-xl sm:text-2xl font-bold text-[#1D1D1F]">
                          {isNepaliSubject
                            ? ((note.id.startsWith('editor-note-') || note.id.startsWith('school-'))
                              ? 'पाठका नोटहरू'
                              : note.isPrescribedText ? 'पाठको मूल पाठ (Prescribed Lesson Text)' : 'पाठको अध्ययन सामग्री')
                            : ((note.id.startsWith('editor-note-') || note.id.startsWith('school-'))
                              ? 'Notes & Content'
                              : note.isPrescribedText
                                ? 'Prescribed Lesson Text'
                                : 'Study Notes')}
                        </h2>
                        <span className="text-xs text-[#86868B] font-medium">
                          {isNepaliSubject
                            ? ((note.id.startsWith('editor-note-') || note.id.startsWith('school-'))
                              ? 'NEB Notes Nepal अध्ययन सामग्री'
                              : note.isPrescribedText ? 'पाठ्यक्रम विकास केन्द्र (CDC) आधिकारिक पाठ' : 'पाठ्यक्रम अध्ययन सामग्री')
                            : ((note.id.startsWith('editor-note-') || note.id.startsWith('school-'))
                              ? 'NEB Notes Nepal study notes'
                              : note.isPrescribedText ? 'Official Prescribed Text' : 'NEB Notes Nepal study notes')}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center space-x-2">
                      {/* Font Size Toggle */}
                      <div role="group" aria-label="Reading text size" className="flex items-center bg-[#F5F5F7] rounded-full p-0.5 border border-[#E5E5EA] text-xs">
                        <button
                          type="button"
                          aria-label="Use standard reading text size"
                          aria-pressed={readingTextFontSize === 'base'}
                          onClick={() => setReadingTextFontSize('base')}
                          className={`px-3 py-1 rounded-full font-semibold transition-all ${
                            readingTextFontSize === 'base' ? 'bg-white text-[#1D1D1F] shadow-apple-sm' : 'text-[#86868B]'
                          }`}
                        >
                          A
                        </button>
                        <button
                          type="button"
                          aria-label="Use large reading text size"
                          aria-pressed={readingTextFontSize === 'lg'}
                          onClick={() => setReadingTextFontSize('lg')}
                          className={`px-3 py-1 rounded-full font-semibold transition-all ${
                            readingTextFontSize === 'lg' ? 'bg-white text-[#1D1D1F] shadow-apple-sm' : 'text-[#86868B]'
                          }`}
                        >
                          A+
                        </button>
                        <button
                          type="button"
                          aria-label="Use extra large reading text size"
                          aria-pressed={readingTextFontSize === 'xl'}
                          onClick={() => setReadingTextFontSize('xl')}
                          className={`px-3 py-1 rounded-full font-semibold transition-all ${readingTextFontSize === 'xl' ? 'bg-white text-[#1D1D1F] shadow-apple-sm' : 'text-[#86868B]'}`}
                        >
                          A++
                        </button>
                      </div>

                      <button
                        type="button"
                        aria-expanded={!isReadingTextCollapsed}
                        onClick={() => setIsReadingTextCollapsed(!isReadingTextCollapsed)}
                        className="px-3.5 py-1.5 rounded-full bg-[#F5F5F7] hover:bg-[#E5E5EA] text-[#1D1D1F] text-xs font-semibold border border-[#E5E5EA] transition-colors"
                      >
                        {isReadingTextCollapsed ? 'Expand Text' : 'Collapse Text'}
                      </button>
                    </div>
                  </div>

                  {!isReadingTextCollapsed && (
                    <article
                      className={`bg-[#F5F5F7] rounded-2xl p-3 sm:p-5 lg:p-6 border border-[#E5E5EA] text-[#1D1D1F] leading-[1.85] space-y-5 ${
                        isNepaliSubject ? 'font-nepali font-normal nepali-reading-content' : ''
                      } ${
                        readingTextFontSize === 'xl' ? 'text-xl sm:text-[21px]' : readingTextFontSize === 'lg' ? 'text-lg sm:text-[19px]' : 'text-[17px] sm:text-[18px]'
                      }`}
                    >
                      {chemistryReferenceVariant && (
                        <LessonContentVisual
                          kind="reading"
                          nepali={isNepaliSubject}
                          label={isNepaliSubject ? 'पाठको मूल पाठ' : 'Reading experience'}
                        />
                      )}
                      {subjectId === 'g11-sci-chem' && chapterId === 'g11-chem-c01' && <ChemistryUnit1Diagram />}
                      {note.contentSchemaVersion === 2 && note.sections?.length ? (
                        <StructuredNoteReader sections={studentFacingNoteSections} topicTitle={note.topicTitle} subtopicTitle={note.subtopicTitle} />
                      ) : (
                        <ChapterNoteContent note={note} />
                      )}
                      <ChapterNoteGlossary note={note} />
                    </article>
                  )}
                  {subjectId === 'g11-sci-chem' && chapterId === 'g11-chem-unit-7-gaseous-state' && (
                    <GasLawGraphs />
                  )}
                </div>
              </section>
            )}

            {/* ============================================================ */}
            {/* SECTION 2: SUMMARY, MAIN IDEAS & CHARACTERS                  */}
            {/* ============================================================ */}
            {note && (note.summary || (note.mainThemes && note.mainThemes.length > 0)) && (
              <section id="section-summary" className="scroll-mt-32 space-y-6">
                {note.summary && (
                  <div className="bg-[#F5F5F7] rounded-2xl p-4 sm:p-6 border border-[#E5E5EA] space-y-2">
                    {chemistryReferenceVariant && (
                      <LessonContentVisual kind="summary" nepali={isNepaliSubject} label={isNepaliSubject ? 'सारांश' : 'Summary and key concepts'} />
                    )}
                    <div className="flex items-center space-x-2 text-[#0071E3]">
                      <Lightbulb className="w-4 h-4" />
                      <span className="text-xs font-semibold uppercase tracking-wider">
                        Lesson Summary & Key Concepts
                      </span>
                    </div>
                    <p className="text-[17px] sm:text-[18px] text-[#1D1D1F] leading-[1.8] font-normal">
                      {note.summary}
                    </p>
                  </div>
                )}

                {/* Main Themes */}
                {note.mainThemes && note.mainThemes.length > 0 && (
                  <div className="bg-white rounded-2xl p-7 sm:p-8 border border-[#E5E5EA] shadow-apple-sm space-y-4">
                    <h2 className="text-xl sm:text-2xl font-bold text-[#1D1D1F]">
                      Core Themes & Main Ideas
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                      {note.mainThemes.map((theme, idx) => (
                        <div
                          key={idx}
                          className="p-4 rounded-xl bg-[#F5F5F7] border border-[#E5E5EA] flex items-start space-x-3"
                        >
                          <span className="w-6 h-6 rounded-full bg-[#1D1D1F] text-white flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                            {idx + 1}
                          </span>
                          <p className="text-[15px] sm:text-[16px] text-[#1D1D1F] leading-relaxed">
                            {theme}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Key Figures */}
                {note.keyCharactersOrFigures && note.keyCharactersOrFigures.length > 0 && (
                  <div className="bg-white rounded-2xl p-7 sm:p-8 border border-[#E5E5EA] shadow-apple-sm space-y-4">
                    <h2 className="text-xl sm:text-2xl font-bold text-[#1D1D1F]">
                      Key Figures & Historical / Literary Personalities
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {note.keyCharactersOrFigures.map((fig, idx) => (
                        <div
                          key={idx}
                          className="p-4 rounded-xl bg-[#F5F5F7] border border-[#E5E5EA] space-y-1.5"
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-[15px] font-bold text-[#1D1D1F]">
                              {fig.name}
                            </span>
                            <span className="text-xs px-2.5 py-0.5 rounded-full bg-white text-[#6E6E73] font-medium border border-[#E5E5EA]">
                              {fig.role}
                            </span>
                          </div>
                          <p className="text-sm text-[#6E6E73] leading-relaxed">
                            {fig.significance}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </section>
            )}

            {/* ============================================================ */}
            {/* SECTION 3: TEXTBOOK QUESTIONS & ANSWERS (HIGHEST PRIORITY)   */}
            {/* ============================================================ */}
            {allChapterQuestions.length > 0 && (
              <section id="section-questions" className="scroll-mt-32 space-y-5">
                {/* Section Header with Show/Hide All Answers Button */}
                <div className="bg-white rounded-2xl p-4 sm:p-5 border border-[#E5E5EA] shadow-apple-sm space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E5E5EA] pb-4">
                    <div className="flex items-center space-x-2.5">
                      <div className="w-8 h-8 rounded-lg bg-[#F5F5F7] flex items-center justify-center text-[#1D1D1F]">
                        <BookCheck className="w-4 h-4" />
                      </div>
                      <div>
                        <h2 className="text-xl sm:text-2xl font-bold text-[#1D1D1F]">
                          Textbook Exercises & Solutions
                        </h2>
                        <span className="text-xs text-[#86868B] font-medium">
                          Showing {filteredQuestions.length} of {allChapterQuestions.length} Solved Questions
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Filter Pills for Sections / Exercises */}
                  {(isLanguageSubject ? questionSections.length > 1 : exercises.length > 1) && (
                    <div className="space-y-2">
                      <span className="text-[11px] font-semibold text-[#86868B] uppercase tracking-wider block">
                        {isLanguageSubject ? 'Browse by Section:' : 'Select Exercise:'}
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {isLanguageSubject ? (
                          <>
                            <button
                              aria-pressed={selectedSection === 'all'}
                              data-selected={selectedSection === 'all' ? "true" : "false"}
                              onClick={() => {
                                setSelectedSection('all');
                                setSelectedExercise('all');
                              }}
                              className={`lesson-filter-pill px-3.5 py-1.5 rounded-full text-xs font-medium transition-all ${
                                selectedSection === 'all'
                                  ? 'bg-[#1D1D1F] text-white'
                                  : 'bg-[#F5F5F7] hover:bg-[#E5E5EA] text-[#1D1D1F] border border-[#E5E5EA]'
                              }`}
                            >
                              All Sections ({allChapterQuestions.length})
                            </button>
                            {questionSections.map((sec) => (
                              <button
                                key={sec.sectionName}
                                aria-pressed={selectedSection === sec.sectionName}
                                data-selected={selectedSection === sec.sectionName ? "true" : "false"}
                                onClick={() => {
                                  setSelectedSection(sec.sectionName);
                                  setSelectedExercise('all');
                                }}
                                className={`lesson-filter-pill px-3.5 py-1.5 rounded-full text-xs font-medium transition-all ${
                                  selectedSection === sec.sectionName
                                    ? 'bg-[#0071E3] text-white'
                                    : 'bg-[#F5F5F7] hover:bg-[#E5E5EA] text-[#1D1D1F] border border-[#E5E5EA]'
                                }`}
                              >
                                {sec.sectionName} ({sec.count})
                              </button>
                            ))}
                          </>
                        ) : (
                          <>
                            <button
                              aria-pressed={selectedExercise === 'all'}
                              data-selected={selectedExercise === 'all' ? "true" : "false"}
                              onClick={() => setSelectedExercise('all')}
                              className={`lesson-filter-pill px-3.5 py-1.5 rounded-full text-xs font-medium transition-all ${
                                selectedExercise === 'all'
                                  ? 'bg-[#1D1D1F] text-white'
                                  : 'bg-[#F5F5F7] hover:bg-[#E5E5EA] text-[#1D1D1F] border border-[#E5E5EA]'
                              }`}
                            >
                              All Exercises ({allChapterQuestions.length})
                            </button>
                            {exercises.map((ex) => (
                              <button
                                key={ex.exerciseNumber}
                                aria-pressed={selectedExercise === ex.exerciseNumber}
                                data-selected={selectedExercise === ex.exerciseNumber ? "true" : "false"}
                                onClick={() => setSelectedExercise(ex.exerciseNumber)}
                                className={`lesson-filter-pill px-3.5 py-1.5 rounded-full text-xs font-medium transition-all ${
                                  selectedExercise === ex.exerciseNumber
                                    ? 'bg-[#0071E3] text-white'
                                    : 'bg-[#F5F5F7] hover:bg-[#E5E5EA] text-[#1D1D1F] border border-[#E5E5EA]'
                                }`}
                              >
                                {ex.label || `Ex ${ex.exerciseNumber} (${ex.count})`}
                              </button>
                            ))}
                          </>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Student-facing answer sections — all records remain attached to this chapter. */}
                  <div className="space-y-3 pt-1">
                    {availableTypes.length > 0 && (
                      <nav aria-label="Question and answer sections" className="flex items-center gap-2 overflow-x-auto pb-1">
                        {questionTypeTabs.map((tab) => {
                          const active = selectedType === tab.value || (
                            tab.value.startsWith('group:') && tab.types.includes(selectedType)
                          ) || (
                            tab.value.startsWith('type:') && selectedType === tab.value.slice(5)
                          );
                          return (
                            <button
                              key={tab.value}
                              type="button"
                              onClick={() => {
                                setSelectedType(tab.value);
                                setActiveLearningSection('questions');
                              }}
                              aria-pressed={active}
                              data-selected={active ? "true" : "false"}
                              className={`lesson-filter-pill shrink-0 whitespace-nowrap rounded-full border px-3.5 py-2 text-xs font-semibold transition-colors ${
                                active
                                  ? 'bg-[#1D1D1F] text-white border-[#1D1D1F]'
                                  : 'bg-[#F5F5F7] text-[#1D1D1F] border-[#E5E5EA] hover:bg-[#E5E5EA]'
                              }`}
                            >
                              {tab.label} ({tab.count})
                            </button>
                          );
                        })}
                      </nav>
                    )}

                    <div>
                      <label className="text-[11px] font-semibold uppercase text-[#86868B] block mb-1">
                        Search in this Lesson
                      </label>
                      <div className="relative">
                        <input
                          type="text"
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                          placeholder="Search questions or answers..."
                          className="w-full bg-[#F5F5F7] border border-[#E5E5EA] rounded-xl pl-8 pr-3 py-2.5 text-sm text-[#1D1D1F] focus:outline-none focus:border-[#0071E3]"
                        />
                        <Search className="w-3.5 h-3.5 text-[#86868B] absolute left-2.5 top-3" />
                      </div>
                    </div>
                  </div>
                </div>

                {/* List of Question & Answer Items */}
                {filteredQuestions.length === 0 ? (
                  <div className="bg-white rounded-2xl p-8 border border-[#E5E5EA] text-center space-y-3">
                    <p className="text-sm text-[#6E6E73]">No questions match your current filter.</p>
                    <button
                      onClick={() => {
                        setSelectedExercise('all');
                        setSelectedType('all');
                        setSearchQuery('');
                      }}
                      className="px-4 py-2 rounded-full bg-[#0071E3] text-white text-xs font-semibold"
                    >
                      Reset Filters
                    </button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {filteredQuestions.map((q, qIdx) => {
                      const hasAnswer = !!(q.finalAnswer || (q.intermediateSteps && q.intermediateSteps.length > 0));
                      const questionKind: 'vocabulary' | 'comprehension' | 'critical-thinking' | 'grammar' | 'writing' = q.sectionName?.toLowerCase().includes('vocab')
                        ? 'vocabulary'
                        : q.sectionName?.toLowerCase().includes('comprehension')
                          ? 'comprehension'
                          : q.sectionName?.toLowerCase().includes('critical')
                            ? 'critical-thinking'
                            : q.sectionName?.toLowerCase().includes('grammar')
                              ? 'grammar'
                              : q.sectionName?.toLowerCase().includes('writing')
                                ? 'writing'
                                : 'comprehension';
                      return (
                        <article
                          key={q.id}
                          className={
                            subject.id === 'g11-sci-math'
                              ? 'py-4 border-b border-[#E5E5EA] space-y-3'
                              : `lesson-question-card lesson-question-${questionKind} py-3 sm:py-4 border-b border-[#E5E5EA] last:border-b-0 space-y-3`
                          }
                        >
                          {chemistryReferenceVariant && (
                            <LessonContentVisual
                              kind={questionKind}
                              nepali={isNepaliSubject}
                              label={q.sectionName || (isNepaliSubject ? 'अभ्यास' : 'Exercise')}
                            />
                          )}
                          {/* Question Header & Statement */}
                          <div className={subject.id === 'g11-sci-math' ? 'space-y-2' : 'space-y-2.5'}>
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <div className="flex flex-wrap items-center gap-2">
                                {q.sectionName && (
                                  <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-white text-[#1D1D1F] border border-[#E5E5EA] uppercase tracking-wider">
                                    {q.sectionName}
                                  </span>
                                )}
                                {q.exerciseNumber && (
                                  <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-white text-[#1D1D1F] border border-[#E5E5EA]">
                                    {isNepaliSubject ? `अभ्यास ${q.exerciseNumber}` : `Ex ${q.exerciseNumber}`}
                                  </span>
                                )}
                                <span className="text-xs font-bold text-[#0071E3]">
                                  {isNepaliSubject
                                    ? `प्रश्न ${q.questionNumber || qIdx + 1}${q.subQuestionNumber ? ` ${q.subQuestionNumber}` : ''}`
                                    : `Question ${q.questionNumber || qIdx + 1}${q.subQuestionNumber ? ` ${q.subQuestionNumber}` : ''}`}
                                </span>
                                {q.marks && (
                                  <span className="text-xs font-medium text-[#86868B]">
                                    • {q.marks} {isNepaliSubject ? 'अङ्क' : 'Marks'}
                                  </span>
                                )}
                              </div>

                              <Link
                                href={`/questions/${q.id}`}
                                className="text-[11px] font-semibold text-[#0071E3] hover:underline transition-colors inline-flex items-center space-x-1"
                                title="Focus view on this question"
                              >
                                <span>{isNepaliSubject ? 'विस्तृत पृष्ठ' : 'Focus View'}</span>
                                <span>↗</span>
                              </Link>
                            </div>

                            {/* Question Statement */}
                            <div className={`text-[18px] sm:text-[19px] font-bold text-[#1D1D1F] leading-[1.6] ${isNepaliSubject ? 'font-nepali' : ''}`}>
                              <MathRenderer content={q.questionText} />
                            </div>
                          </div>

                          {/* Solution Area */}
                          {hasAnswer ? (
                            <div className={subject.id === 'g11-sci-math' ? 'space-y-4' : 'pt-1 pl-1 sm:pl-2 border-l-2 border-[#34C759]/70 space-y-3'}>
                              {subject.id !== 'g11-sci-math' && (
                                <div className="flex items-center space-x-2 text-[#0071E3] pb-1">
                                  <CheckCircle2 className="w-4 h-4 text-[#34C759]" />
                                  <span className="text-xs font-bold uppercase tracking-wider text-[#1D1D1F]">
                                    {isNepaliSubject ? 'उत्तर तथा समाधान' : isLanguageSubject ? 'Model Answer' : 'Detailed Solution'}
                                  </span>
                                </div>
                              )}

                              {isLanguageSubject ? (
                                /* LANGUAGE SUBJECT ANSWER FORMAT (Readable textbook style) */
                                <div className={`text-[17px] sm:text-[18px] text-[#1D1D1F] leading-[1.85] font-normal space-y-4 ${isNepaliSubject ? 'font-nepali nepali-reading-content' : ''}`}>
                                  {q.finalAnswer && (
                                    <MathRenderer content={q.finalAnswer} />
                                  )}
                                </div>
                              ) : subject.id === 'g11-sci-math' ? (
                                /* GRADE 11 MATHEMATICS TEXTBOOK STEPWISE FORMAT (No Step Cards) */
                                <MathSolutionLayout
                                  steps={q.intermediateSteps || []}
                                  finalAnswer={q.finalAnswer || ''}
                                  conclusion={q.conclusionOrNote}
                                  formatBoxedAnswer={(ans) => ans}
                                />
                              ) : (
                                /* SCIENCE / NUMERICAL SUBJECT ANSWER FORMAT */
                                <div className="space-y-4">
                                  {/* Given data & Objective */}
                                  {(q.givenData?.length || q.toCalculateOrProve) && (
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                                      {q.givenData && q.givenData.length > 0 && (
                                        <div className="w-full min-w-0 bg-[#F5F5F7] p-2 sm:p-3 rounded-xl border border-[#E5E5EA]">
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
                                        <div className="w-full min-w-0 bg-[#F5F5F7] p-2 sm:p-3 rounded-xl border border-[#E5E5EA]">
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

                                  {/* Formula Used */}
                                  {q.relevantFormula && (
                                    <div className="bg-[#F5F5F7] p-3.5 rounded-xl border border-[#E5E5EA] text-sm">
                                      <span className="font-semibold text-[#0071E3] uppercase text-xs block mb-1">
                                        Formula Applied:
                                      </span>
                                      <MathRenderer content={`$$${q.relevantFormula}$$`} />
                                    </div>
                                  )}

                                  {/* Step-by-step calculation */}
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

                                  {/* Final Answer */}
                                  {q.finalAnswer && (
                                    <div className="p-4 rounded-xl bg-[#F5F5F7] border border-[#D2D2D7] text-sm sm:text-base font-bold text-[#1D1D1F]">
                                      <MathRenderer content={`**Final Answer:** ${q.finalAnswer}`} />
                                    </div>
                                  )}
                                </div>
                              )}

                              {/* Conclusion note */}
                              {q.conclusionOrNote && (
                                <p className="text-sm text-[#6E6E73] italic pt-1">
                                  Note: {q.conclusionOrNote}
                                </p>
                              )}

                              {/* Diagram description */}
                              {q.diagramDescription && (
                                <p className="text-xs text-[#86868B] italic bg-[#F5F5F7] p-2.5 rounded-lg border border-[#E5E5EA]">
                                  📐 Diagram: {q.diagramDescription}
                                </p>
                              )}
                            </div>
                          ) : (
                            <div className="pt-2">
                              <p className="text-sm text-[#86868B] italic">
                                Answer not yet available — awaiting solution.
                              </p>
                            </div>
                          )}
                        </article>
                      );
                    })}
                  </div>
                )}
              </section>
            )}


            {/* ============================================================ */}
            {/* SECTION 4: SEPARATE PUBLISHED MCQ PRACTICE                    */}
            {/* ============================================================ */}
            <section id="section-mcqs" className="scroll-mt-32 space-y-4">
              <div className="flex w-full min-w-0 flex-col gap-2">
                <div className="w-full min-w-0">
                  <h2 className="text-xl sm:text-2xl font-bold text-[#1D1D1F]">MCQ Practice</h2>
                  <p className="mt-1 text-sm text-[#6E6E73]">
                    Multiple-choice questions are kept separate from written answers, numericals and Chapter Notes.
                  </p>
                </div>
              </div>
              <PublishedMcqPlayer
                previewOnly={Boolean(previewChapterId)}
                previewQuestion={previewItem?.subtype === 'mcq' ? {
                  questionText: previewItem.body || previewItem.title,
                  options: ['A', 'B', 'C', 'D'].map((key) => ({ key, text: String(previewItem.metadata?.['mcq' + key] || '') })),
                  correctOption: String(previewItem.metadata?.mcqCorrect || ''),
                  explanation: String(previewItem.metadata?.mcqExplanation || previewItem.body || ''),
                } : undefined}
                key={`${subject.id}-${chapter.id}`}
                programme="school"
                grade={String(subject.grade)}
                stream={String(subject.stream || '')}
                subjectId={subject.id}
                subjectTitle={subject.name}
                chapters={[{ id: chapter.id, title: chapter.lessonTitle || chapter.title }]}
              />
            </section>

            {/* ============================================================ */}
            {/* SECTION 5: HIGH-YIELD IMPORTANT QUESTIONS                    */}
            {/* ============================================================ */}
            {chapterImportantQuestions.length > 0 && (
              <section id="section-important" className="scroll-mt-32 space-y-4">
                <div className="bg-[#F5F5F7] rounded-2xl p-7 sm:p-8 border border-[#E5E5EA] space-y-4">
                  {chemistryReferenceVariant && (
                    <LessonContentVisual kind="revision" nepali={isNepaliSubject} label={isNepaliSubject ? 'परीक्षा तयारी' : 'Revision and exam focus'} />
                  )}
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E5E5EA] pb-3.5">
                    <div className="flex items-center space-x-2">
                      <Star className="w-4 h-4 text-[#1D1D1F]" />
                      <h2 className="text-xl font-bold text-[#1D1D1F]">
                        {isNepaliSubject
                          ? `परीक्षा उपयोगी महत्त्वपूर्ण प्रश्नोत्तर (${chapterImportantQuestions.length})`
                          : `High-Yield Exam Focus Questions (${chapterImportantQuestions.length})`}
                      </h2>
                    </div>
                    <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-white text-[#6E6E73] border border-[#E5E5EA]">
                      {isNepaliSubject ? 'बोर्ड परीक्षा तयारी' : 'Exam Preparation'}
                    </span>
                  </div>

                  <p className="text-sm text-[#6E6E73] leading-relaxed">
                    {isNepaliSubject
                      ? `${chapter.lessonTitle || chapter.title} बाट बोर्ड परीक्षाका लागि अति महत्त्वपूर्ण सम्भावित प्रश्नहरू ।`
                      : `Practice questions curated specifically for ${chapter.lessonTitle || chapter.title}.`}
                  </p>

                  <div className="space-y-4">
                    {chapterImportantQuestions.map((iq) => {
                      const hasAnswer = !!(iq.fullVerifiedAnswer || iq.solutionSummary);
                      return (
                        <div
                          key={iq.id}
                          className="bg-white rounded-xl p-6 border border-[#E5E5EA] shadow-apple-sm space-y-4"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-[#1D1D1F] text-white">
                                {isNepaliSubject ? 'महत्त्वपूर्ण प्रश्न' : 'Exam Focus'}
                              </span>
                              {(iq.frequencyLabel || iq.examFrequency) && (
                                <span className="text-xs font-medium px-2 py-0.5 rounded bg-[#F5F5F7] text-[#6E6E73]">
                                  {iq.frequencyLabel || iq.examFrequency}
                                </span>
                              )}
                              {iq.marks && (
                                <span className="text-xs font-semibold px-2 py-0.5 rounded bg-[#F5F5F7] text-[#1D1D1F]">
                                  {iq.marks} {isNepaliSubject ? 'अङ्क' : 'Marks'}
                                </span>
                              )}
                            </div>
                          </div>

                          <h3 className={`text-[18px] sm:text-[19px] font-bold text-[#1D1D1F] leading-[1.6] ${isNepaliSubject ? 'font-nepali' : ''}`}>
                            <MathRenderer content={iq.questionText} />
                          </h3>

                          {iq.defensibleBasis && (
                            <p className="text-xs text-[#6E6E73] italic bg-[#F5F5F7] p-2.5 rounded-lg border border-[#E5E5EA]">
                              {isNepaliSubject ? 'परीक्षा आधार :' : 'Exam Rationale:'} {iq.defensibleBasis}
                            </p>
                          )}

                          {/* Full Verified Answer — Always visible directly below */}
                          {hasAnswer ? (
                            <div className="pt-4 border-t border-[#E5E5EA] space-y-3">
                              <span className="text-xs font-semibold text-[#0071E3] uppercase tracking-wider block">
                                {isNepaliSubject ? 'मानक उत्तर तथा मुख्य अङ्क मापदण्ड :' : 'Model Answer & Key Marking Points:'}
                              </span>

                              {iq.keyPointsNeededForFullMarks && iq.keyPointsNeededForFullMarks.length > 0 && (
                                <div className="bg-[#F5F5F7] p-3.5 rounded-xl border border-[#E5E5EA] text-xs">
                                  <span className="font-semibold text-[#1D1D1F] uppercase text-[11px] block mb-1.5">
                                    {isNepaliSubject ? 'पूर्ण अङ्कका लागि आवश्यक मुख्य बुँदाहरू :' : 'Key Criteria Needed for Full Marks:'}
                                  </span>
                                  <ul className="space-y-1 text-[#6E6E73]">
                                    {iq.keyPointsNeededForFullMarks.map((pt, pIdx) => (
                                      <li key={pIdx}>✓ <MathRenderer content={pt} /></li>
                                    ))}
                                  </ul>
                                </div>
                              )}

                              <div className={`bg-[#F5F5F7] p-4 sm:p-5 rounded-xl border border-[#E5E5EA] text-[17px] sm:text-[18px] text-[#1D1D1F] leading-[1.8] whitespace-pre-line ${isNepaliSubject ? 'font-nepali nepali-reading-content' : ''}`}>
                                <MathRenderer content={iq.fullVerifiedAnswer || iq.solutionSummary} />
                              </div>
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
                  </div>
                </div>
              </section>
            )}

            {/* ============================================================ */}
            {/* SECTION 5: QUICK REVISION & COMMON PITFALLS                  */}
            {/* ============================================================ */}
            {note && (note.quickRevisionPoints?.length > 0 || note.commonMistakesToAvoid?.length > 0) && (
              <section id="section-revision" className="scroll-mt-32 space-y-6">
                {note.quickRevisionPoints?.length > 0 && (
                  <div className="w-full min-w-0 bg-white rounded-2xl p-3 sm:p-4 border border-[#E5E5EA] shadow-apple-sm space-y-4">
                    <h2 className="text-xl font-bold text-[#1D1D1F]">
                      Quick Revision Takeaways
                    </h2>
                    <ul className="space-y-2.5 text-base sm:text-[17px] text-[#1D1D1F] leading-relaxed">
                      {note.quickRevisionPoints.map((pt, idx) => (
                        <li key={idx} className="flex items-start space-x-3">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#1D1D1F] mt-2.5 shrink-0" />
                          <span><MathRenderer content={pt} /></span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {note.commonMistakesToAvoid?.length > 0 && (
                  <div className="w-full min-w-0 bg-[#F5F5F7] rounded-2xl p-2 sm:p-4 border border-[#E5E5EA] space-y-4">
                    <h2 className="text-xl font-bold text-[#1D1D1F]">
                      Common Exam Pitfalls to Avoid
                    </h2>
                    <div className="space-y-3">
                      {note.commonMistakesToAvoid.map((item, idx) => (
                        <div
                          key={idx}
                          className="w-full min-w-0 bg-white p-0.5 sm:p-2 rounded-xl border border-[#E5E5EA] text-sm space-y-1"
                        >
                          <p className="text-[#1D1D1F] font-semibold">
                            ⚠️ Common Error: {item.mistake}
                          </p>
                          <p className="text-[#6E6E73]">
                            ✓ Correct Approach: {item.correction}
                          </p>
                          {item.why && (
                            <p className="text-[#86868B] text-xs italic">
                              Why: {item.why}
                            </p>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </section>
            )}

            {/* ============================================================ */}
            {/* SYLLABUS MAPPED EDITORIAL BANNER (For upcoming content)      */}
            {/* ============================================================ */}
            {!note && allChapterQuestions.length === 0 && chapterImportantQuestions.length === 0 && !isGrade11MathChapter1 && (
              <div className="w-full min-w-0 bg-[#F5F5F7] rounded-3xl p-4 sm:p-10 border border-[#E5E5EA] text-center space-y-5 my-8">
                <div className="w-14 h-14 rounded-2xl bg-[#2E7D32]/10 text-[#2E7D32] flex items-center justify-center mx-auto">
                  <BookOpen className="w-7 h-7" />
                </div>
                <div className="w-full max-w-none min-w-0 mx-auto space-y-2">
                  <span className="text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-white text-[#2E7D32] border border-[#E5E5EA]">
                    Syllabus Mapped • Editorial Review
                  </span>
                  <h3 className="text-xl font-bold text-[#1D1D1F]">
                    {isGrade11MathCurveSketching ? 'Curve Sketching content in editorial preparation' : 'Content is under editorial preparation.'}
                  </h3>
                  <p className="text-sm text-[#6E6E73] leading-relaxed">
                    {isGrade11MathCurveSketching
                      ? 'The textbook lesson and exercise content for this chapter has not yet been verified. No questions or solutions are presented until the source material is confirmed.'
                      : `This lesson (${chapter.lessonTitle || chapter.title}) is officially mapped under Grade ${subject.grade} ${subject.name}. Published study materials are not yet available for this lesson.`}
                  </p>
                </div>
                <ul className="w-full max-w-none min-w-0 mx-auto grid grid-cols-1 sm:grid-cols-2 gap-2 text-left text-xs text-[#53645A]" aria-label="Resource availability status">
                  <li className="rounded-xl bg-white px-3 py-2 border border-[#E5E5EA]">Notes not available yet.</li>
                  <li className="rounded-xl bg-white px-3 py-2 border border-[#E5E5EA]">Numericals not added yet.</li>
                  <li className="rounded-xl bg-white px-3 py-2 border border-[#E5E5EA]">Practice questions not available yet.</li>
                  <li className="rounded-xl bg-white px-3 py-2 border border-[#E5E5EA]">Solution not available yet.</li>
                </ul>
                <div className="pt-2 flex flex-wrap justify-center gap-3">
                  <Link
                    href={`/subjects/${subject.id}`}
                    className="px-5 py-2 rounded-full bg-white text-[#1D1D1F] hover:bg-[#E5E5EA] text-xs font-semibold border border-[#E5E5EA] transition-all"
                  >
                    Browse All {subject.name} Chapters
                  </Link>
                  <a
                    href={`mailto:nebnotes1@gmail.com?subject=${encodeURIComponent(
                      `Missing content request: Grade ${subject.grade} ${subject.name} — ${chapter.unitTitle ? `${chapter.unitTitle} / ` : ''}${chapter.lessonTitle || chapter.title}`
                    )}`}
                    className="editorial-contact-link px-5 py-2 rounded-full bg-[#2E7D32] text-white hover:bg-[#246628] text-xs font-semibold transition-all"
                  >
                    Contact the editor
                  </a>
                </div>
              </div>
            )}

            {/* ============================================================ */}
            {/* PAST QUESTIONS SECTION (Grades 8–12)                         */}
            {/* ============================================================ */}
            {['8', '9', '10', '11', '12'].includes(String(subject.grade)) && (
              <section
                id="section-past-questions"
                aria-label="Past Questions"
                className="rounded-2xl border border-[#E5E5EA] bg-white p-5 sm:p-6 space-y-3"
              >
                <h2 className="text-lg sm:text-xl font-bold text-[#1D1D1F]">
                  Past Questions
                </h2>
                {chapterImportantQuestions.length === 0 ? (
                  <p className="text-xs sm:text-sm text-[#6E6E73]">
                    No verified past questions have been published for this lesson yet.
                  </p>
                ) : (
                  <ul className="space-y-2.5">
                    {chapterImportantQuestions.map((iq) => (
                      <li key={iq.id} className="rounded-xl border border-[#E5E5EA] bg-[#FAF8F8] p-3.5 text-sm space-y-1">
                        <div className="flex flex-wrap items-center gap-2 text-xs text-[#51645A]">
                          <span className="font-semibold text-[#2E7D32]">{iq.category}</span>
                          {iq.frequencyLabel && <span>· {iq.frequencyLabel}</span>}
                          <span>· {iq.marks} Marks</span>
                        </div>
                        <div className="font-medium text-[#1D1D1F]">
                          <MathRenderer content={iq.questionText} />
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            )}

            {/* ============================================================ */}
            {/* SECTION 6: PREVIOUS / NEXT LESSON NAVIGATION FOOTER          */}
            {/* ============================================================ */}
            <div className="pt-6 border-t border-[#E5E5EA] flex flex-col sm:flex-row items-center justify-between gap-4">
              {prevChapter ? (
                <Link
                  href={`/subjects/${subject.id}/chapters/${prevChapter.id}`}
                  className="w-full sm:w-auto flex items-center gap-3 p-4 rounded-2xl bg-white border border-[#E5E5EA] hover:border-[#D2D2D7] hover:shadow-apple-card transition-all group"
                >
                  <ArrowLeft className="w-4 h-4 text-[#6E6E73] group-hover:-translate-x-1 transition-transform" />
                  <div className="text-left">
                    <span className="text-[11px] font-semibold text-[#86868B] block uppercase tracking-wider">
                      Previous Lesson
                    </span>
                    <span className="text-sm font-semibold text-[#1D1D1F] group-hover:text-[#0071E3] transition-colors line-clamp-1">
                      {prevChapter.lessonTitle || prevChapter.title}
                    </span>
                  </div>
                </Link>
              ) : (
                <div />
              )}

              {nextChapter ? (
                <Link
                  href={`/subjects/${subject.id}/chapters/${nextChapter.id}`}
                  className="w-full sm:w-auto flex items-center justify-end gap-3 p-4 rounded-2xl bg-white border border-[#E5E5EA] hover:border-[#D2D2D7] hover:shadow-apple-card transition-all group sm:ml-auto"
                >
                  <div className="text-right">
                    <span className="text-[11px] font-semibold text-[#86868B] block uppercase tracking-wider">
                      Next Lesson
                    </span>
                    <span className="text-sm font-semibold text-[#1D1D1F] group-hover:text-[#0071E3] transition-colors line-clamp-1">
                      {nextChapter.lessonTitle || nextChapter.title}
                    </span>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#6E6E73] group-hover:translate-x-1 transition-transform" />
                </Link>
              ) : (
                <div />
              )}
            </div>

            {/* Subject Level Navigation Link */}
            <div className="pt-2 text-center sm:text-left">
              <Link
                href={`/subjects/${subject.id}`}
                className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#0071E3] hover:underline"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back to {subject.name} (All Lessons)</span>
              </Link>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}

function ChapterPublishedContent() {
  const params = useParams<{ subjectId: string; chapterId: string }>();
  const chapter = dataStore.getChapterById(params.chapterId, params.subjectId);
  return chapter ? <PublishedContentFeed destinationType="chapter" destinationId={chapter.id} /> : null;
}

/** Render the same chapter reader with an in-memory draft supplied by the authorized editor. */
export function ChapterNotesReaderPreview({ subjectId, chapterId, item }: { subjectId: string; chapterId: string; item: ManagedSiteContent }) {
  return (
    <Suspense fallback={<p role="status">Loading lesson preview...</p>}>
      <div className="academic-reading">
        <ChapterNotesReaderContent previewSubjectId={subjectId} previewChapterId={chapterId} previewItem={item} />
        <PublishedContentFeed destinationType="chapter" destinationId={chapterId} previewItem={item.subtype === 'mcq' ? undefined : item} />
      </div>
    </Suspense>
  );
}

export default function ChapterNotesReaderPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-6xl px-4 py-8 space-y-6 animate-pulse" role="status" aria-label="Loading lesson">
          <div className="h-5 w-48 rounded-lg bg-[#E5E5EA]" />
          <div className="rounded-2xl border border-[#E5E5EA] bg-white p-6 space-y-4">
            <div className="h-4 w-40 rounded bg-[#E5E5EA]" />
            <div className="h-8 w-2/3 rounded bg-[#E5E5EA]" />
            <div className="h-4 w-full rounded bg-[#F5F5F7]" />
            <div className="h-4 w-5/6 rounded bg-[#F5F5F7]" />
          </div>
          <div className="rounded-2xl border border-[#E5E5EA] bg-white p-6 space-y-3">
            <div className="h-5 w-52 rounded bg-[#E5E5EA]" />
            <div className="h-4 w-full rounded bg-[#F5F5F7]" />
            <div className="h-4 w-11/12 rounded bg-[#F5F5F7]" />
            <div className="h-4 w-4/5 rounded bg-[#F5F5F7]" />
          </div>
        </div>
      }
    >
      <div className="academic-reading">
        <ChapterNotesReaderContent />
        <ChapterPublishedContent />
      </div>
    </Suspense>
  );
}
