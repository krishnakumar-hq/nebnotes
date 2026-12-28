'use client';

import React, { useMemo, useState } from 'react';
import { useNavigationMemoryState } from '../../../lib/useNavigationMemoryState';
import dynamic from 'next/dynamic';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { Breadcrumb } from '../../../components/Breadcrumb';
import { dataStore } from '../../../lib/dataStore';
import { usePublishedCurriculumOverrides } from '../../../lib/usePublishedCurriculumOverrides';
import { EDITOR_SCHOOL_NOTE_IDS_BY_CHAPTER } from '../../../../shared/data/editorSchoolNoteChapters.generated';
import { useStaticContentVisibility } from '../../../lib/useStaticContentVisibility';
import type { ManagedSiteContent } from '../../../../shared/data/managedSiteContent';
import { PublishedContentFeed } from '../../../components/PublishedContentFeed';
import { SubjectAcademicBadges, SubjectAcademicSummary } from '../../../components/SubjectAcademicMetadata';
import { getSubjectDisplayCode } from '../../../../shared/subjectAcademicMetadata';

const SubjectHeader3D = dynamic(() => import('../../../components/3d/SubjectHeader3D').then((m) => m.SubjectHeader3D), { ssr: false });
const ChemistrySubjectIndex = dynamic(() => import('../../../components/ChemistrySubjectIndex').then((m) => m.ChemistrySubjectIndex), { ssr: false });
const PhysicsSubjectIndex = dynamic(() => import('../../../components/PhysicsSubjectIndex').then((m) => m.PhysicsSubjectIndex), { ssr: false });
const ComputerSubjectIndex = dynamic(() => import('../../../components/ComputerSubjectIndex').then((m) => m.ComputerSubjectIndex), { ssr: false });
const NepaliSubjectIndex = dynamic(() => import('../../../components/NepaliSubjectIndex').then((m) => m.NepaliSubjectIndex), { ssr: false });
const EnglishSubjectIndex = dynamic(() => import('../../../components/EnglishSubjectIndex').then((m) => m.EnglishSubjectIndex), { ssr: false });
const Grade11EnglishSubjectIndex = dynamic(() => import('../../../components/Grade11EnglishSubjectIndex').then((m) => m.Grade11EnglishSubjectIndex), { ssr: false });
import {
  BookOpen,
  ArrowRight,
  ArrowLeft,
  HelpCircle,
  FileText,
  Sparkles,
  Layers,
  ChevronRight,
  BookMarked,
  Search,
} from 'lucide-react';

export function SubjectDetailContent({ previewSubjectId, previewItem }: { previewSubjectId?: string; previewItem?: ManagedSiteContent }) {
  const hiddenIds = useStaticContentVisibility();
  const params = useParams();
  const subjectId = previewSubjectId || params?.subjectId as string;

  const { getOverride } = usePublishedCurriculumOverrides('school');
  const sourceSubject = dataStore.getSubjectById(subjectId);
  const subjectOverride = getOverride('subject', subjectId);
  const subject = sourceSubject && subjectOverride
    ? { ...sourceSubject, name: subjectOverride.title, description: subjectOverride.description ?? sourceSubject.description }
    : sourceSubject;
  const chapters = useMemo(() => dataStore.getChaptersBySubject(subjectId).map((chapter) => {
    const override = getOverride('chapter', chapter.id);
    return override ? { ...chapter, title: override.title, lessonTitle: override.title, description: override.description ?? chapter.description } : chapter;
  }), [subjectId, getOverride]);
  const sourceSections = useMemo(() => dataStore.getCurriculumStructureBySubject(subjectId), [subjectId]);
  const curriculumSections = useMemo(() => sourceSections.map((section) => ({
    ...section,
    groups: section.groups.map((group) => ({
      ...group,
      chapters: group.chapters.map((chapter) => {
        const override = getOverride('chapter', chapter.id);
        return override ? { ...chapter, title: override.title, lessonTitle: override.title, description: override.description ?? chapter.description } : chapter;
      }),
    })),
  })), [sourceSections, getOverride]);
  const questions = dataStore.getQuestions({ subjectId }).filter((question) => hiddenIds && !hiddenIds.has(question.id));
  const assignments = dataStore.getAssignments({ subjectId });
  const importantQs = dataStore.getImportantQuestions({ subjectId });

  const hasSections = chapters.some((c) => Boolean(c.section));
  const hasUnits = chapters.some((c) => Boolean(c.unitTitle || c.unitNumber));
  const isChemistryReferenceLanguage = subjectId === 'g11-eng'
    || subjectId === 'g12-eng'
    || subjectId === 'g11-nep'
    || subjectId === 'g12-nep';
  const isGrade12Nepali = subjectId === 'g12-nep';

  // Filter states
  const [selectedFilter, setSelectedFilter] = useNavigationMemoryState(subjectId, 'selected-filter', 'all');
  const [chapterQuery, setChapterQuery] = useState('');

  const filteredSections = useMemo(() => {
    if (selectedFilter === 'all') return curriculumSections;

    return curriculumSections
      .map((sec) => {
        // If filter matches whole section (e.g. 'section:literature' or 'section:language')
        if (selectedFilter.startsWith('section:')) {
          const secKey = selectedFilter.replace('section:', '').toLowerCase();
          if (sec.sectionTitle.toLowerCase().includes(secKey)) {
            return sec;
          }
          return null;
        }

        // If filter matches a group / category
        const filteredGroups = sec.groups.filter((g) => {
          if (selectedFilter.startsWith('cat:')) {
            const catKey = selectedFilter.replace('cat:', '').toLowerCase();
            return (g.categoryTitle || '').toLowerCase().replace(/\s+/g, '-') === catKey;
          }
          if (selectedFilter.startsWith('unit:')) {
            const uNum = parseInt(selectedFilter.replace('unit:', ''));
            return g.unitNumber === uNum;
          }
          return true;
        });

        if (filteredGroups.length === 0) return null;
        return {
          ...sec,
          groups: filteredGroups,
        };
      })
      .filter(Boolean) as typeof curriculumSections;
  }, [curriculumSections, selectedFilter]);

  const searchedSections = useMemo(() => {
    const query = chapterQuery.trim().toLocaleLowerCase();
    if (!query) return filteredSections;
    return filteredSections
      .map((section) => ({
        ...section,
        groups: section.groups
          .map((group) => ({
            ...group,
            chapters: group.chapters.filter((chapter) => [chapter.title, chapter.nepaliTitle, chapter.lessonTitle, chapter.curriculumRef, chapter.unitTitle, chapter.categoryTitle]
              .filter(Boolean).join(' ').toLocaleLowerCase().includes(query)),
          }))
          .filter((group) => group.chapters.length > 0),
      }))
      .filter((section) => section.groups.length > 0);
  }, [filteredSections, chapterQuery]);

  const totalVisibleChapters = useMemo(() => {
    return searchedSections.reduce((acc, sec) => acc + sec.groups.reduce((gAcc, group) => gAcc + group.chapters.length, 0), 0);
  }, [searchedSections]);

  if (!subject) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center space-y-4">
        <h2 className="text-2xl font-bold text-[#1D1D1F]">Subject Not Found</h2>
        <p className="text-[#6E6E73] text-base">The subject code or ID could not be identified.</p>
        <Link
          href="/subjects"
          className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#0071E3] text-white font-medium text-sm shadow-apple-sm hover:bg-[#0077ED] transition-all"
        >
          <BookOpen className="w-4 h-4" />
          <span>Return to Subjects Directory</span>
        </Link>
      </div>
    );
  }


  const renderSpecializedSubject = (hub: React.ReactNode) => (
    <div className="neb-page-shell neb-page-shell--wide min-h-screen space-y-8">
      <div className="min-w-0 pt-2">
        <Breadcrumb
          items={[
            { label: `Grade ${subject.grade} Subjects`, href: `/grades/${subject.grade}` },
            { label: subject.name },
          ]}
        />
        <SubjectAcademicSummary subject={subject} />
      </div>
      {hub}
      <PublishedContentFeed destinationType="subject" destinationId={subjectId} previewItem={previewItem} />
    </div>
  );
  if (subjectId === 'g11-sci-chem') {
    return renderSpecializedSubject(<ChemistrySubjectIndex />);
  }

  if (subjectId === 'g11-sci-physics') {
    return renderSpecializedSubject(<PhysicsSubjectIndex />);
  }

  if (subjectId === 'g11-sci-cs' || subjectId === 'g11-mgmt-cs' || subjectId === 'g11-cs') {
    return renderSpecializedSubject(<ComputerSubjectIndex />);
  }

  if (subjectId === 'g11-eng') {
    return renderSpecializedSubject(<Grade11EnglishSubjectIndex />);
  }

  if (subjectId === 'g12-eng') {
    return renderSpecializedSubject(<EnglishSubjectIndex />);
  }

  return (
    <div className={`neb-page-shell neb-page-shell--wide min-h-screen space-y-8 ${
      isChemistryReferenceLanguage ? 'chemistry-reference-index' : ''
    } ${isGrade12Nepali ? 'g12-nepali' : ''}`}>
      {/* Prominent Back Link to Grade Subjects */}
      <div className="flex items-center justify-between">
        <Link
          prefetch={false}
          href={`/grades/${subject.grade}`}
          className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#0071E3] hover:underline transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Grade {subject.grade} Subjects</span>
        </Link>
      </div>


      <Breadcrumb
        items={[
          { label: `Grade ${subject.grade} Subjects`, href: `/grades/${subject.grade}` },
          { label: subject.name },
        ]}
      />

      {/* Subject Header Card with 3D Discipline Environment */}
      <div className="bg-white rounded-3xl p-7 sm:p-9 border border-[#E5E5EA] shadow-apple-card space-y-5 relative overflow-hidden">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 relative z-10">
          <div className="space-y-4 max-w-3xl flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="max-w-full break-words rounded-full border border-[#0071E3]/20 bg-[#0071E3]/10 px-3 py-1 text-xs font-bold text-[#0071E3]">
                {getSubjectDisplayCode(subject)} • Grade {subject.grade}
              </span>
              <SubjectAcademicBadges subject={subject} />
              <span className="text-xs font-medium px-3 py-1 rounded-full bg-[#F5F5F7] text-[#6E6E73]">
                {chapters.length} {chapters.length === 1 ? 'Chapter' : 'Chapters'}
              </span>
              <span className="text-xs text-[#86868B] font-medium ml-1">
                Credit Hours: {subject.creditHours}
              </span>
            </div>

            <div>
              <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#1D1D1F] tracking-tight leading-tight">
                {subject.name}
              </h1>
              {subject.nepaliName && (
                <p className="text-lg sm:text-xl font-medium text-[#6E6E73] mt-1 font-nepali">
                  {subject.nepaliName}
                </p>
              )}
            </div>

            <p className="text-[17px] sm:text-[18px] text-[#6E6E73] leading-relaxed">
              {subject.description}
            </p>
          </div>

          {/* Interactive 3D Discipline Object */}
          <div className="hidden lg:flex items-center justify-center shrink-0">
            <SubjectHeader3D subjectName={subject.name} grade={String(subject.grade)} />
          </div>
        </div>

        <SubjectAcademicSummary subject={subject} />

        {/* Quick Resource Links (Only shown if resources exist) */}
        <div className="pt-2 flex flex-wrap gap-2.5 text-sm">
          {questions.length > 0 && (
            <Link
              href={`/solutions?subjectId=${subject.id}`}
              className="px-4 py-2 rounded-full bg-[#F5F5F7] hover:bg-[#E5E5EA] text-[#1D1D1F] font-medium flex items-center gap-2 border border-[#E5E5EA] transition-colors"
            >
              <HelpCircle className="w-4 h-4 text-[#0071E3]" />
              <span>Solved Q&A ({questions.length})</span>
            </Link>
          )}
          {assignments.length > 0 && (
            <Link
              href={`/assignments?subjectId=${subject.id}`}
              className="px-4 py-2 rounded-full bg-[#F5F5F7] hover:bg-[#E5E5EA] text-[#1D1D1F] font-medium flex items-center gap-2 border border-[#E5E5EA] transition-colors"
            >
              <FileText className="w-4 h-4 text-[#0071E3]" />
              <span>Assignments ({assignments.length})</span>
            </Link>
          )}
          {importantQs.length > 0 && (
            <Link
              href={`/important-questions?subjectId=${subject.id}`}
              className="px-4 py-2 rounded-full bg-[#F5F5F7] hover:bg-[#E5E5EA] text-[#1D1D1F] font-medium flex items-center gap-2 border border-[#E5E5EA] transition-colors"
            >
              <Sparkles className="w-4 h-4 text-[#0071E3]" />
              <span>Important Questions ({importantQs.length})</span>
            </Link>
          )}
        </div>
      </div>

      {/* FILTER BAR: SECTIONS & GENRES */}
      {hasSections ? (
        <div className="bg-white rounded-2xl p-6 border border-[#E5E5EA] shadow-apple-sm space-y-3.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-sm font-semibold text-[#1D1D1F] flex items-center gap-2">
              <Layers className="w-4 h-4 text-[#0071E3]" />
              <span>Curriculum Structure & Sections:</span>
            </span>
            <span className="text-xs text-[#86868B] font-medium">
              40 Prescribed Selections (20 Units + 20 Literature Chapters)
            </span>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              aria-pressed={selectedFilter === 'all'}
              onClick={() => setSelectedFilter('all')}
              className={`px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-all ${
                selectedFilter === 'all'
                  ? 'bg-[#1D1D1F] text-white'
                  : 'bg-[#F5F5F7] hover:bg-[#E5E5EA] text-[#1D1D1F] border border-[#E5E5EA]'
              }`}
            >
              All Sections ({chapters.length})
            </button>
            <button
              aria-pressed={selectedFilter === 'section:language'}
              onClick={() => setSelectedFilter('section:language')}
              className={`px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-all ${
                selectedFilter === 'section:language'
                  ? 'bg-[#0071E3] text-white'
                  : 'bg-[#F5F5F7] hover:bg-[#E5E5EA] text-[#1D1D1F] border border-[#E5E5EA]'
              }`}
            >
              Section I: Language Development (20 Units)
            </button>
            <button
              aria-pressed={selectedFilter === 'section:literature'}
              onClick={() => setSelectedFilter('section:literature')}
              className={`px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-all ${
                selectedFilter === 'section:literature'
                  ? 'bg-[#0071E3] text-white'
                  : 'bg-[#F5F5F7] hover:bg-[#E5E5EA] text-[#1D1D1F] border border-[#E5E5EA]'
              }`}
            >
              Section II: Literature (20 Chapters)
            </button>
            <button
              onClick={() => setSelectedFilter('cat:short-stories')}
              className={`px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-all ${
                selectedFilter === 'cat:short-stories'
                  ? 'bg-[#0071E3] text-white'
                  : 'bg-[#F5F5F7] hover:bg-[#E5E5EA] text-[#1D1D1F] border border-[#E5E5EA]'
              }`}
            >
              Short Stories (7)
            </button>
            <button
              onClick={() => setSelectedFilter('cat:poems')}
              className={`px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-all ${
                selectedFilter === 'cat:poems'
                  ? 'bg-[#0071E3] text-white'
                  : 'bg-[#F5F5F7] hover:bg-[#E5E5EA] text-[#1D1D1F] border border-[#E5E5EA]'
              }`}
            >
              Poems (5)
            </button>
            <button
              onClick={() => setSelectedFilter('cat:essays')}
              className={`px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-all ${
                selectedFilter === 'cat:essays'
                  ? 'bg-[#0071E3] text-white'
                  : 'bg-[#F5F5F7] hover:bg-[#E5E5EA] text-[#1D1D1F] border border-[#E5E5EA]'
              }`}
            >
              Essays (5)
            </button>
            <button
              onClick={() => setSelectedFilter('cat:one-act-plays')}
              className={`px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-all ${
                selectedFilter === 'cat:one-act-plays'
                  ? 'bg-[#0071E3] text-white'
                  : 'bg-[#F5F5F7] hover:bg-[#E5E5EA] text-[#1D1D1F] border border-[#E5E5EA]'
              }`}
            >
              One Act Plays (3)
            </button>
          </div>
        </div>
      ) : hasUnits ? (
        <div className="bg-white rounded-2xl p-6 border border-[#E5E5EA] shadow-apple-sm space-y-3.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-sm font-semibold text-[#1D1D1F] flex items-center gap-2">
              <Layers className="w-4 h-4 text-[#0071E3]" />
              <span>Filter by Curriculum Unit:</span>
            </span>
            <span className="text-xs text-[#86868B] font-medium">
              {chapters.length} Total Lessons
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setSelectedFilter('all')}
              className={`px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-all ${
                selectedFilter === 'all'
                  ? 'bg-[#1D1D1F] text-white'
                  : 'bg-[#F5F5F7] hover:bg-[#E5E5EA] text-[#1D1D1F] border border-[#E5E5EA]'
              }`}
            >
              All Chapters ({chapters.length})
            </button>
            {curriculumSections[0]?.groups.map((g) => (
              <button
                key={g.groupKey}
                onClick={() => setSelectedFilter(`unit:${g.unitNumber}`)}
                className={`px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-all ${
                  selectedFilter === `unit:${g.unitNumber}`
                    ? 'bg-[#0071E3] text-white'
                    : 'bg-[#F5F5F7] hover:bg-[#E5E5EA] text-[#1D1D1F] border border-[#E5E5EA]'
                }`}
              >
                {g.badgeLabel} ({g.chapters.length})
              </button>
            ))}
          </div>
        </div>
      ) : null}

      {/* CURRICULUM SECTIONS & CHAPTERS DISPLAY */}
      <div className="space-y-10">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-2xl font-bold text-[#1D1D1F] tracking-tight">Curriculum Structure & Lessons</h2>
          <div className="flex w-full flex-wrap items-center justify-between gap-3 sm:w-auto sm:flex-1 sm:justify-end">
            <label className="flex min-h-10 w-full items-center gap-2 rounded-xl border border-[#D2D2D7] bg-white px-3 text-sm shadow-sm sm:max-w-xs">
              <Search className="h-4 w-4 shrink-0 text-[#86868B]" aria-hidden="true" />
              <input type="search" aria-label="Search chapters, lessons, units or curriculum codes" value={chapterQuery} onChange={(event) => setChapterQuery(event.target.value)} placeholder="Search chapters or lessons" className="min-w-0 w-full bg-transparent text-sm text-[#1D1D1F] outline-none placeholder:text-[#86868B]" />
            </label>
            <span className="text-sm text-[#86868B] font-medium" role="status" aria-live="polite">Showing {totalVisibleChapters} of {chapters.length} Chapters</span>
          </div>
        </div>

        {searchedSections.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-[#D2D2D7] bg-white p-6 text-center" role="status">
            <p className="text-sm font-semibold text-[#1D1D1F]">No chapters match this search or curriculum filter.</p>
            <button type="button" onClick={() => { setChapterQuery(''); setSelectedFilter('all'); }} className="mt-3 text-sm font-semibold text-[#0071E3] hover:underline">Clear chapter search and filters</button>
          </div>
        ) : searchedSections.map((sec, secIdx) => (
          <div key={sec.sectionTitle || secIdx} className="space-y-6">
            {/* Section Header (Distinct & Professional) */}
            {hasSections && (
              <div className="pb-2 border-b-2 border-[#0071E3]/20 flex items-center justify-between">
                <div>
                  <h3 className="text-xl sm:text-2xl font-bold text-[#1D1D1F]">
                    {sec.sectionTitle}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#6E6E73] mt-0.5">
                    {sec.sectionTitle.toLowerCase().includes('literature')
                      ? 'CDC Prescribed Literature Anthology: 4 Genres, 20 Original Works'
                      : 'CDC Prescribed Language Development: 20 Integrated Thematic Units'}
                  </p>
                </div>
                <span className="text-xs font-semibold px-3 py-1 rounded-full bg-[#0071E3]/10 text-[#0071E3]">
                  {sec.groups.reduce((acc, g) => acc + g.chapters.length, 0)} Chapters
                </span>
              </div>
            )}

            {/* Groups in this Section (Units or Literature Categories) */}
            <div className="space-y-6">
              {sec.groups.map((group) => (
                <div
                  key={group.groupKey}
                  className="bg-white rounded-2xl p-6 sm:p-7 border border-[#E5E5EA] shadow-apple-sm space-y-4"
                >
                  {/* Group Header */}
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E5E5EA] pb-3.5">
                    <div className="flex items-center space-x-3">
                      <span className="px-3 py-0.5 rounded-full bg-[#F5F5F7] text-[#1D1D1F] border border-[#E5E5EA] font-semibold text-xs uppercase tracking-wider">
                        {group.badgeLabel}
                      </span>
                      <h4 className="text-lg sm:text-xl font-bold text-[#1D1D1F]">
                        {group.groupTitle}
                      </h4>
                    </div>
                    <span className="text-xs text-[#86868B] font-medium">
                      {group.chapters.length} {group.chapters.length === 1 ? 'Lesson' : 'Lessons'}
                    </span>
                  </div>

                  {/* Lessons List in this Group */}
                  <div className="space-y-3">
                    {group.chapters.map((chap) => {
                      const sourceNote = dataStore.getChapterNote(chap.id, subject.id);
                      const note = sourceNote && hiddenIds && !hiddenIds.has(sourceNote.id) ? sourceNote : null;
                      const isNoteReady = Boolean((note && note.sections && note.sections.length > 0) ||
                          (hiddenIds && EDITOR_SCHOOL_NOTE_IDS_BY_CHAPTER[chap.id]?.some((id) => !hiddenIds.has(id))));
                      const chapQs = dataStore.getQuestions({ chapterId: chap.id, subjectId: subject.id }).filter((question) => hiddenIds && !hiddenIds.has(question.id));
                      const chapIqs = dataStore.getImportantQuestions({ chapterId: chap.id, subjectId: subject.id });

                      // Format specific badge for Literature vs Language Development
                      const lessonBadgeLabel = group.isLiterature
                        ? `${group.categoryTitle || 'Selection'} ${chap.chapterNumberInCategory || chap.number}`
                        : chap.curriculumRef
                        ? `CDC ${chap.curriculumRef}`
                        : `Lesson ${chap.lessonNumber || chap.number}`;

                      return (
                        <div
                          key={chap.id}
                          className="p-5 sm:p-6 rounded-xl bg-[#F5F5F7] border border-[#E5E5EA] hover:border-[#D2D2D7] hover:bg-white hover:shadow-apple-card transition-all flex flex-col md:flex-row md:items-center justify-between gap-4 group"
                        >
                          <div className="space-y-2 flex-1">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="text-xs font-semibold px-2.5 py-0.5 rounded-md bg-white border border-[#E5E5EA] text-[#1D1D1F]">
                                {lessonBadgeLabel}
                              </span>
                              {note?.lessonText && (
                                <span className="text-xs bg-white text-[#1D1D1F] border border-[#E5E5EA] px-2.5 py-0.5 rounded-full font-medium">
                                  Reading Text
                                </span>
                              )}
                              {isNoteReady ? (
                                <span className="text-xs bg-white text-[#0071E3] border border-[#E5E5EA] px-2.5 py-0.5 rounded-full font-semibold">
                                  Notes Ready ✓
                                </span>
                              ) : (
                                <span className="text-xs bg-white text-[#86868B] border border-[#E5E5EA] px-2.5 py-0.5 rounded-full font-medium">
                                  Syllabus Mapped
                                </span>
                              )}
                              {chapIqs.length > 0 && (
                                <span className="text-xs bg-white text-[#1D1D1F] border border-[#E5E5EA] px-2.5 py-0.5 rounded-full font-medium">
                                  {chapIqs.length} Important Qs
                                </span>
                              )}
                              {chapQs.length > 0 && (
                                <span className="text-xs bg-white text-[#1D1D1F] border border-[#E5E5EA] px-2.5 py-0.5 rounded-full font-medium">
                                  {chapQs.length} Solved Q&A
                                </span>
                              )}
                            </div>

                            <h5 className="text-lg sm:text-[19px] font-bold text-[#1D1D1F] group-hover:text-[#0071E3] transition-colors leading-snug">
                              {chap.title}
                            </h5>
                            {chap.nepaliTitle && (
                              <p className="text-sm font-medium text-[#6E6E73] font-nepali">
                                {chap.nepaliTitle}
                              </p>
                            )}
                            {chap.description && (
                              <p className="text-[14px] text-[#6E6E73] line-clamp-2 leading-relaxed">
                                {chap.description}
                              </p>
                            )}
                          </div>

                          <div className="shrink-0 flex items-center">
                            <Link
                              prefetch={false}
                              href={`/subjects/${subject.id}/chapters/${chap.id}`}
                              className="w-full md:w-auto inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full bg-white hover:bg-[#0071E3] text-[#1D1D1F] hover:text-white border border-[#D2D2D7] text-xs font-semibold shadow-apple-sm transition-all"
                            >
                              <span>Open Lesson</span>
                              <ArrowRight className="w-3.5 h-3.5" />
                            </Link>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      <PublishedContentFeed destinationType="subject" destinationId={subject.id} previewItem={previewItem} />
    </div>
  );
}
