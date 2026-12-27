'use client';


import React, { useState, useMemo } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { Breadcrumb } from '../../../components/Breadcrumb';
import { NumberOdometer } from '../../../components/ui/motion/AnimatedPrimitives';
import { gradeCatalog } from '../../../lib/gradeCatalog';
import type { GradeId, StreamId } from '../../../../shared/types';
import {
  HIGHER_SECONDARY_STREAMS,
  getSubjectDisplayCode,
  subjectMatchesCategoryFilter,
  type SubjectCategoryFilter,
} from '../../../../shared/subjectAcademicMetadata';
import { SubjectAcademicBadges } from '../../../components/SubjectAcademicMetadata';
import { BookOpen, ArrowLeft, ChevronRight } from 'lucide-react';

function GradeDetailContent({ gradeId }: { gradeId: GradeId }) {
  const searchParams = useSearchParams();
  const grade = gradeCatalog.getGradeById(gradeId);
  const isHigherSec = gradeId === '11' || gradeId === '12';
  const requestedStream = searchParams.get('stream');
  const isValidStream = requestedStream === 'general'
    || HIGHER_SECONDARY_STREAMS.includes(requestedStream as (typeof HIGHER_SECONDARY_STREAMS)[number]);
  const initialStream = isHigherSec && isValidStream ? requestedStream as StreamId : 'all';

  const [selectedStream, setSelectedStream] = useState<string>(initialStream);
  const [selectedCategory, setSelectedCategory] = useState<SubjectCategoryFilter>('all');

  // Strictly filter subjects with zero stream leakage
  const rawSubjects = useMemo(() => {
    return gradeCatalog.getSubjects(
      gradeId,
      selectedStream !== 'all' ? (selectedStream as StreamId) : undefined
    );
  }, [gradeId, selectedStream]);

  const subjects = useMemo(
    () => rawSubjects.filter((subject) => subjectMatchesCategoryFilter(subject, selectedCategory)),
    [rawSubjects, selectedCategory],
  );

  if (!grade) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center space-y-4">
        <h2 className="text-2xl font-bold text-[#1D1D1F]">Grade Level Not Found</h2>
        <p className="text-[#6E6E73] text-base">The requested grade could not be found.</p>
        <Link
          href="/grades"
          className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#0071E3] text-white font-medium text-sm shadow-apple-sm hover:bg-[#0077ED] transition-all"
        >
          <BookOpen className="w-4 h-4" />
          <span>Return to All Grades</span>
        </Link>
      </div>
    );
  }

  return (
    <div className={`neb-grade-page ${gradeId === '11' || gradeId === '12' ? 'chemistry-reference-index' : ''}`}>
      {/* Back to Home Navigation Link */}
      <div className="neb-grade-page__topbar">
        <Link
          href="/"
          className="neb-link inline-flex items-center gap-1.5 text-sm"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Home</span>
        </Link>
      </div>

      <Breadcrumb
        items={[
          { label: 'All Grades', href: '/grades' },
          { label: `${grade.name} Subjects` },
        ]}
      />

      {/* Grade Master Header Card */}
      <div className="neb-card neb-grade-page__hero">
        <div className="neb-grade-page__hero-copy">
          <div className="flex items-center space-x-2.5">
            <span className="neb-grade-page__kicker">
              {grade.level}
            </span>
            <span className="text-xs font-medium" style={{ color: "var(--color-muted-foreground)" }}>• CDC Nepal Curriculum</span>
          </div>
          <h1 className="neb-grade-page__title">
            {grade.name} Subjects
          </h1>
          <p className="neb-grade-page__description">
            {grade.description}
          </p>
          <Link href="/glossary" className="neb-link inline-flex w-fit items-center gap-2 text-sm">
            Browse glossary and abbreviations
            <ChevronRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Stream Filter Pills */}
      <div className="neb-grade-page__stream-filters">
        {isHigherSec ? (
          <div
            role="group"
            aria-label="Filter subjects by academic pathway"
            className="neb-filter-group"
          >
            {[
              { id: 'all', label: 'All Streams' },
              { id: 'science', label: 'Science' },
              { id: 'management', label: 'Management' },
              { id: 'humanities', label: 'Humanities' },
              { id: 'education', label: 'Education' },
              { id: 'law', label: 'Law' },
              { id: 'general', label: 'Compulsory' },
            ].map((stream) => (
              <button
                key={stream.id}
                type="button"
                aria-pressed={selectedStream === stream.id}
                onClick={() => setSelectedStream(stream.id)}
                className="neb-filter"
              >
                {stream.label}
              </button>
            ))}
          </div>
        ) : (
          <div className="neb-filter-static">
            National Standard Track
          </div>
        )}
      </div>
      </div>

      {/* Scope Counter & Secondary Filter */}
      <div className="neb-grade-page__filter-row">
        <span className="neb-grade-page__count" role="status" aria-live="polite">
          Showing <NumberOdometer value={subjects.length} className="inline-flex" /> Subjects for {grade.name}
          {selectedStream !== 'all' ? ` (${selectedStream.charAt(0).toUpperCase() + selectedStream.slice(1)} Stream)` : ''}
        </span>

        {isHigherSec && (
          <div role="group" aria-label="Filter subjects by category" className="neb-filter-group neb-filter-group--inline">
            {[
              { id: 'all', label: 'All types' },
              { id: 'compulsory', label: 'Compulsory' },
              { id: 'stream_core', label: 'Stream core' },
              { id: 'elective', label: 'Electives' },
            ].map((category) => (
              <button
                key={category.id}
                type="button"
                aria-pressed={selectedCategory === category.id}
                onClick={() => setSelectedCategory(category.id as SubjectCategoryFilter)}
                className={`neb-filter grade-detail-filter-pill ${selectedCategory === category.id ? 'is-active' : 'is-inactive'}`}
              >
                {category.label}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Grid of Subjects */}
      {subjects.length === 0 ? (
        <div className="neb-empty-state">
          <p className="text-sm font-semibold text-[#1D1D1F]">
            No subjects match the selected filters for {grade.name}.
          </p>
          <button
            onClick={() => {
              setSelectedStream('all');
              setSelectedCategory('all');
            }}
            className="neb-button neb-button--primary"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div key={`${selectedStream}-${selectedCategory}`} className="neb-grade-page__grid grade-subject-results">
          {subjects.map((sub) => (
            <Link
              key={sub.id}
              prefetch={false}
              href={`/subjects/${sub.id}`}
              className="neb-card neb-card--interactive neb-grade-page__subject-card grade-subject-card group"
            >
              <div className="space-y-3">
                <div className="neb-grade-page__card-header">
                  <span className="neb-grade-page__code">
                    {getSubjectDisplayCode(sub)}
                  </span>
                  <SubjectAcademicBadges subject={sub} />
                </div>

                <div>
                  <h3 className="neb-grade-page__card-title">
                    {sub.name}
                  </h3>
                  <p className="font-nepali neb-grade-page__card-title-nepali">
                    {sub.nepaliName}
                  </p>
                </div>

                <p className="neb-grade-page__card-description line-clamp-2">
                  {sub.description}
                </p>

                <div className="neb-grade-page__card-meta">
                  <span>{sub.totalChapters} Units</span>
                  <span>•</span>
                  <span>{sub.creditHours} Credit Hours</span>
                </div>
              </div>

              <div className="neb-grade-page__card-footer">
                <span>View Chapters & Notes</span>
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

export default function GradeDetailClient({ gradeId }: { gradeId: GradeId }) {
  return <GradeDetailContent gradeId={gradeId} />;
}
