'use client';


import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { Breadcrumb } from '../../components/Breadcrumb';
import { NumberOdometer } from '../../components/ui/motion/AnimatedPrimitives';
import { dataStore } from '../../lib/dataStore';
import { usePublishedCurriculumOverrides } from '../../lib/usePublishedCurriculumOverrides';
import { GradeId, StreamId } from '../../../shared';
import {
  getSubjectDisplayCode,
  subjectMatchesCategoryFilter,
  type SubjectCategoryFilter,
} from '../../../shared/subjectAcademicMetadata';
import { SubjectAcademicBadges } from '../../components/SubjectAcademicMetadata';
import { Search, ChevronRight, ArrowLeft } from 'lucide-react';

export default function SubjectsCatalogPage() {
  const [selectedGrade, setSelectedGrade] = useState<string>('all');
  const [selectedStream, setSelectedStream] = useState<string>('all');
  const [selectedCategory, setSelectedCategory] = useState<SubjectCategoryFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const { getOverride } = usePublishedCurriculumOverrides('school');

  const scopedSubjects = useMemo(() => {
    return dataStore.getSubjects(
      selectedGrade !== 'all' ? (selectedGrade as GradeId) : undefined,
      selectedStream !== 'all' ? (selectedStream as StreamId) : undefined
    ).map((subject) => {
      const override = getOverride('subject', subject.id);
      return override
        ? { ...subject, name: override.title, description: override.description ?? subject.description }
        : subject;
    });
  }, [selectedGrade, selectedStream, getOverride]);

  const filteredSubjects = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return scopedSubjects.filter((subject) => {
      if (!subjectMatchesCategoryFilter(subject, selectedCategory)) return false;
      if (!query) return true;
      const matchName = subject.name.toLowerCase().includes(query);
      const matchCode = getSubjectDisplayCode(subject).toLowerCase().includes(query)
        || subject.code.toLowerCase().includes(query);
      const matchNep = subject.nepaliName.includes(query);
      return matchName || matchCode || matchNep;
    });
  }, [scopedSubjects, searchQuery, selectedCategory]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6 bg-white min-h-screen">
      <div className="flex items-center justify-between">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#0071E3] hover:underline transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Home</span>
        </Link>
      </div>

      <Breadcrumb items={[{ label: 'All Subjects' }]} />

      <div className="border-b border-[#E5E5EA] pb-5 space-y-2">
        <h1 className="text-3xl sm:text-4xl font-bold text-[#1D1D1F] tracking-tight">
          Curriculum Subjects Directory
        </h1>
        <p className="text-[17px] text-[#6E6E73] leading-relaxed">
          Chapter-wise learning resources, explanations, worked numericals, revision materials and practice questions informed by relevant textbooks and curriculum documents across Grades 6–12.
        </p>
      </div>

      {/* Responsive academic filters and subject search */}
      <div className="subject-directory-filters grid min-w-0 grid-cols-1 gap-3 rounded-2xl border border-[#E5E5EA] bg-[#F5F5F7] p-3 sm:p-4 lg:grid-cols-[minmax(0,1fr)_minmax(15rem,22rem)]">
        <div className="grid min-w-0 grid-cols-1 gap-2 sm:grid-cols-3">
          <label className="min-w-0">
            <span className="mb-1 block px-1 text-[11px] font-semibold text-[#6E6E73]">Grade</span>
            <select
              value={selectedGrade}
              onChange={(e) => {
                const nextGrade = e.target.value;
                setSelectedGrade(nextGrade);
                if (nextGrade !== 'all' && nextGrade !== '11' && nextGrade !== '12') {
                  setSelectedStream('all');
                }
              }}
              className="w-full min-w-0 rounded-xl border border-[#D2D2D7] bg-white px-3 py-2.5 text-sm font-medium text-[#1D1D1F]"
            >
              <option value="all">All Grades (6–12)</option>
              <option value="12">Grade 12</option>
              <option value="11">Grade 11</option>
              <option value="10">Grade 10 (SEE)</option>
              <option value="9">Grade 9</option>
              <option value="8">Grade 8 (BLE)</option>
              <option value="7">Grade 7</option>
              <option value="6">Grade 6</option>
            </select>
          </label>

          <label className="min-w-0">
            <span className="mb-1 block px-1 text-[11px] font-semibold text-[#6E6E73]">Stream / pathway</span>
            <select
              value={selectedStream}
              onChange={(e) => setSelectedStream(e.target.value)}
              className="w-full min-w-0 rounded-xl border border-[#D2D2D7] bg-white px-3 py-2.5 text-sm font-medium text-[#1D1D1F]"
            >
              <option value="all">All streams</option>
              <option value="general">Compulsory subjects</option>
              <option value="science">Science</option>
              <option value="management">Management</option>
              <option value="humanities">Humanities</option>
              <option value="education">Education</option>
              <option value="law">Law</option>
            </select>
          </label>

          <label className="min-w-0">
            <span className="mb-1 block px-1 text-[11px] font-semibold text-[#6E6E73]">Subject type</span>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value as SubjectCategoryFilter)}
              className="w-full min-w-0 rounded-xl border border-[#D2D2D7] bg-white px-3 py-2.5 text-sm font-medium text-[#1D1D1F]"
            >
              <option value="all">All types</option>
              <option value="compulsory">Compulsory</option>
              <option value="stream_core">Stream core</option>
              <option value="elective">Electives (Optional I / II)</option>
            </select>
          </label>
        </div>

        <label className="subject-search-control relative block min-w-0 w-full self-end">
          <span className="mb-1 block px-1 text-[11px] font-semibold text-[#6E6E73]">Search subjects</span>
          <Search className="pointer-events-none absolute left-3 top-[2.65rem] h-4 w-4 -translate-y-1/2 text-[#86868B]" aria-hidden="true" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by name or curriculum code..."
            aria-label="Search subject name, Nepali name or curriculum code"
            className="w-full min-w-0 rounded-xl border border-[#D2D2D7] bg-white py-2.5 pl-9 pr-12 text-sm text-[#1D1D1F] focus:border-[#0071E3]"
          />
          {searchQuery ? (
            <button
              type="button"
              aria-label="Clear subject search"
              onClick={() => setSearchQuery('')}
              className="absolute right-2 top-[2.65rem] -translate-y-1/2 rounded-full px-2 py-1 text-[11px] font-semibold text-[#6E6E73] hover:bg-[#F5F5F7]"
            >
              Clear
            </button>
          ) : null}
        </label>
      </div>

      <p className="subject-results-count text-xs font-semibold text-[#6E6E73]" role="status" aria-live="polite">
        <NumberOdometer value={filteredSubjects.length} className="inline-flex" /> {filteredSubjects.length === 1 ? 'subject' : 'subjects'} found
      </p>

      {/* Grid of Subjects */}
      {filteredSubjects.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[#D2D2D7] bg-[#FAFAFC] px-6 py-10 text-center" role="status">
          <p className="text-sm font-semibold text-[#1D1D1F]">No subjects match these filters.</p>
          <button type="button" onClick={() => { setSelectedGrade('all'); setSelectedStream('all'); setSelectedCategory('all'); setSearchQuery(''); }} className="mt-3 rounded-full bg-[#0071E3] px-4 py-2 text-xs font-semibold text-white">Reset filters</button>
        </div>
      ) : (
      <div key={`${selectedGrade}-${selectedStream}-${searchQuery.trim().toLowerCase()}`} className="subject-directory-results grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredSubjects.map((sub) => (
          <Link
            key={sub.id}
            prefetch={false}
            href={`/subjects/${sub.id}`}
            className="subject-directory-card bg-white rounded-2xl p-6 border border-[#E5E5EA] hover:border-[#D2D2D7] hover:shadow-apple-card hover:-translate-y-0.5 transition-all flex flex-col justify-between group"
          >
            <div className="space-y-3">
              <div className="flex min-w-0 flex-wrap items-start justify-between gap-2">
                <span className="max-w-full break-words rounded-full border border-[#E5E5EA] bg-[#F5F5F7] px-2.5 py-1 text-xs font-semibold text-[#1D1D1F]">
                  Grade {sub.grade} · {getSubjectDisplayCode(sub)}
                </span>
                <SubjectAcademicBadges subject={sub} />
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
              <span>Open Subject Guide</span>
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>
        ))}
      </div>
      )}
    </div>
  );
}
