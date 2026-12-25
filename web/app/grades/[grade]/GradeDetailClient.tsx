'use client';


import React, { useState, useMemo } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { Breadcrumb } from '../../../components/Breadcrumb';
import { NumberOdometer } from '../../../components/ui/motion/AnimatedPrimitives';
import { gradeCatalog } from '../../../lib/gradeCatalog';
import type { GradeId, StreamId } from '../../../../shared/types';
import {
  BookOpen,
  ArrowRight,
  ArrowLeft,
  Atom,
  TrendingUp,
  Layers,
  ChevronRight,
  Users,
  GraduationCap,
  Scale,
} from 'lucide-react';

function GradeDetailContent({ gradeId }: { gradeId: GradeId }) {
  const searchParams = useSearchParams();
  const initialStream = (searchParams.get('stream') as StreamId) || 'all';

  const [selectedStream, setSelectedStream] = useState<string>(initialStream);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const grade = gradeCatalog.getGradeById(gradeId);
  const isHigherSec = gradeId === '11' || gradeId === '12';

  // Strictly filter subjects with zero stream leakage
  const rawSubjects = useMemo(() => {
    return gradeCatalog.getSubjects(
      gradeId,
      selectedStream !== 'all' ? (selectedStream as StreamId) : undefined
    );
  }, [gradeId, selectedStream]);

  const subjects = useMemo(() => {
    return rawSubjects.filter((s) => {
      if (selectedCategory === 'all') return true;
      if (selectedCategory === 'compulsory') return s.category === 'compulsory';
      if (selectedCategory === 'optional') return s.category !== 'compulsory';
      return true;
    });
  }, [rawSubjects, selectedCategory]);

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
    <div className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 bg-white min-h-screen ${
      gradeId === '11' || gradeId === '12' ? 'chemistry-reference-index' : ''
    }`}>
      {/* Back to Home Navigation Link */}
      <div className="flex items-center justify-between">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#0071E3] hover:underline transition-colors"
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
      <div className="bg-white rounded-2xl p-7 sm:p-9 border border-[#E5E5EA] shadow-apple-sm flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-3">
          <div className="flex items-center space-x-2.5">
            <span className="text-xs font-semibold px-3 py-1 rounded-full bg-[#0071E3]/10 text-[#0071E3] border border-[#0071E3]/20 uppercase tracking-wider">
              {grade.level}
            </span>
            <span className="text-xs text-[#86868B] font-medium">• CDC Nepal Curriculum</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-[40px] font-bold text-[#1D1D1F] tracking-tight leading-tight">
            {grade.name} Subjects
          </h1>
          <p className="text-[17px] sm:text-[18px] text-[#6E6E73] max-w-2xl leading-relaxed">
            {grade.description}
          </p>
          <Link href="/glossary" className="inline-flex w-fit items-center gap-2 text-sm font-semibold text-[#0071E3] hover:underline">
            Browse glossary and abbreviations
            <ChevronRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Stream Filter Pills */}
        <div className="flex w-full min-w-0 flex-wrap items-center gap-2.5 self-start md:w-auto md:self-center">
          {isHigherSec ? (
            <div className="max-w-full shrink-0 overflow-x-auto overscroll-x-contain bg-[#F5F5F7] p-1 rounded-full border border-[#E5E5EA] flex items-center space-x-1">
              <button
                aria-pressed={selectedStream === 'all'}
                onClick={() => setSelectedStream('all')}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${
                  selectedStream === 'all'
                    ? 'bg-white text-[#1D1D1F] shadow-apple-sm'
                    : 'text-[#6E6E73] hover:text-[#1D1D1F]'
                }`}
              >
                All Streams
              </button>
              <button
                aria-pressed={selectedStream === 'science'}
                onClick={() => setSelectedStream('science')}
                className={`flex items-center space-x-1.5 px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${
                  selectedStream === 'science'
                    ? 'bg-[#0071E3] text-white shadow-apple-sm'
                    : 'text-[#6E6E73] hover:text-[#1D1D1F]'
                }`}
              >
                <Atom className="w-3.5 h-3.5" />
                <span>Science</span>
              </button>
              <button
                aria-pressed={selectedStream === 'management'}
                onClick={() => setSelectedStream('management')}
                className={`flex items-center space-x-1.5 px-3 sm:px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${
                  selectedStream === 'management'
                    ? 'bg-[#1D1D1F] text-white shadow-apple-sm'
                    : 'text-[#6E6E73] hover:text-[#1D1D1F]'
                }`}
              >
                <TrendingUp className="w-3.5 h-3.5" />
                <span>Management</span>
              </button>
              <button
                aria-pressed={selectedStream === 'humanities'}
                onClick={() => setSelectedStream('humanities')}
                className={`flex items-center space-x-1.5 px-3 sm:px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${
                  selectedStream === 'humanities'
                    ? 'bg-[#2E7D32] text-white shadow-apple-sm'
                    : 'text-[#6E6E73] hover:text-[#1D1D1F]'
                }`}
              >
                <Users className="w-3.5 h-3.5" />
                <span>Humanities</span>
              </button>
              <button
                aria-pressed={selectedStream === 'education'}
                onClick={() => setSelectedStream('education')}
                className={`flex items-center space-x-1.5 px-3 sm:px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${
                  selectedStream === 'education'
                    ? 'bg-[#D97706] text-white shadow-apple-sm'
                    : 'text-[#6E6E73] hover:text-[#1D1D1F]'
                }`}
              >
                <GraduationCap className="w-3.5 h-3.5" />
                <span>Education</span>
              </button>
              <button
                aria-pressed={selectedStream === 'law'}
                onClick={() => setSelectedStream('law')}
                className={`flex items-center space-x-1.5 px-3 sm:px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${
                  selectedStream === 'law'
                    ? 'bg-[#4B5563] text-white shadow-apple-sm'
                    : 'text-[#6E6E73] hover:text-[#1D1D1F]'
                }`}
              >
                <Scale className="w-3.5 h-3.5" />
                <span>Law</span>
              </button>
            </div>
          ) : (
            <div className="px-4 py-1.5 rounded-full bg-[#F5F5F7] text-xs font-semibold text-[#1D1D1F] border border-[#E5E5EA]">
              National Standard Track
            </div>
          )}
        </div>
      </div>

      {/* Scope Counter & Secondary Filter */}
      <div className="flex flex-wrap items-center justify-between gap-3 text-sm px-1">
        <span className="text-sm font-semibold text-[#1D1D1F]" role="status" aria-live="polite">
          Showing <NumberOdometer value={subjects.length} className="inline-flex" /> Subjects for {grade.name}
          {selectedStream !== 'all' ? ` (${selectedStream.charAt(0).toUpperCase() + selectedStream.slice(1)} Stream)` : ''}
        </span>

        {isHigherSec && (
          <div className="flex items-center space-x-2">
            <button
              aria-pressed={selectedCategory === 'all'}
              onClick={() => setSelectedCategory('all')}
              className={`grade-detail-filter-pill rounded-full px-3 py-1 text-xs font-semibold transition-all ${selectedCategory === 'all' ? 'is-active bg-[#1D1D1F] text-white' : 'is-inactive bg-[#F5F5F7] text-[#6E6E73] hover:text-[#1D1D1F]'}`}
            >
              All Types
            </button>
            <button
              aria-pressed={selectedCategory === 'compulsory'}
              onClick={() => setSelectedCategory('compulsory')}
              className={`grade-detail-filter-pill rounded-full px-3 py-1 text-xs font-semibold transition-all ${selectedCategory === 'compulsory' ? 'is-active bg-[#1D1D1F] text-white' : 'is-inactive bg-[#F5F5F7] text-[#6E6E73] hover:text-[#1D1D1F]'}`}
            >
              Compulsory Only
            </button>
            <button
              aria-pressed={selectedCategory === 'optional'}
              onClick={() => setSelectedCategory('optional')}
              className={`grade-detail-filter-pill rounded-full px-3 py-1 text-xs font-semibold transition-all ${selectedCategory === 'optional' ? 'is-active bg-[#1D1D1F] text-white' : 'is-inactive bg-[#F5F5F7] text-[#6E6E73] hover:text-[#1D1D1F]'}`}
            >
              Stream Core / Electives
            </button>
          </div>
        )}
      </div>

      {/* Grid of Subjects */}
      {subjects.length === 0 ? (
        <div className="p-12 text-center rounded-2xl border border-dashed border-[#E5E5EA] bg-[#F5F5F7]/50 space-y-3">
          <p className="text-sm font-semibold text-[#1D1D1F]">
            No subjects match the selected filters for {grade.name}.
          </p>
          <button
            onClick={() => {
              setSelectedStream('all');
              setSelectedCategory('all');
            }}
            className="px-4 py-2 rounded-full bg-[#0071E3] text-white text-xs font-semibold hover:bg-[#0077ED] transition-colors"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div key={`${selectedStream}-${selectedCategory}`} className="grade-subject-results grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {subjects.map((sub) => (
            <Link
              key={sub.id}
              href={`/subjects/${sub.id}`}
              className="grade-subject-card bg-white rounded-2xl p-6 border border-[#E5E5EA] hover:border-[#D2D2D7] hover:shadow-apple-card hover:-translate-y-0.5 transition-all flex flex-col justify-between group"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium px-2.5 py-0.5 rounded-full bg-[#F5F5F7] text-[#1D1D1F] border border-[#E5E5EA]">
                    {sub.code}
                  </span>
                  {sub.stream && (
                    <span className="text-xs font-semibold text-[#0071E3] uppercase tracking-wider">
                      {sub.stream}
                    </span>
                  )}
                </div>

                <div>
                  <h3 className="text-lg font-bold text-[#1D1D1F] group-hover:text-[#0071E3] transition-colors leading-snug">
                    {sub.name}
                  </h3>
                  <p className="text-xs text-[#86868B] font-medium font-nepali mt-0.5">
                    {sub.nepaliName}
                  </p>
                </div>

                <p className="text-[14px] text-[#6E6E73] line-clamp-2 leading-relaxed">
                  {sub.description}
                </p>

                <div className="flex items-center space-x-2 text-xs text-[#86868B] font-medium pt-1">
                  <span>{sub.totalChapters} Units</span>
                  <span>•</span>
                  <span>{sub.creditHours} Credit Hours</span>
                </div>
              </div>

              <div className="mt-5 pt-3 border-t border-[#E5E5EA] flex items-center justify-between text-xs font-semibold text-[#1D1D1F] group-hover:text-[#0071E3]">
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
