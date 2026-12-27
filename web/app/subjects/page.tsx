'use client';


import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { Breadcrumb } from '../../components/Breadcrumb';
import { NumberOdometer } from '../../components/ui/motion/AnimatedPrimitives';
import { dataStore } from '../../lib/dataStore';
import { GradeId, StreamId } from '../../../shared';
import { Search, ChevronRight, ArrowLeft } from 'lucide-react';

export default function SubjectsCatalogPage() {
  const [selectedGrade, setSelectedGrade] = useState<string>('all');
  const [selectedStream, setSelectedStream] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const scopedSubjects = useMemo(() => {
    return dataStore.getSubjects(
      selectedGrade !== 'all' ? (selectedGrade as GradeId) : undefined,
      selectedStream !== 'all' ? (selectedStream as StreamId) : undefined
    );
  }, [selectedGrade, selectedStream]);

  const filteredSubjects = useMemo(() => {
    if (!searchQuery.trim()) return scopedSubjects;
    const q = searchQuery.toLowerCase();
    return scopedSubjects.filter((s) => {
      const matchName = s.name.toLowerCase().includes(q);
      const matchCode = s.code.toLowerCase().includes(q);
      const matchNep = s.nepaliName.includes(q);
      return matchName || matchCode || matchNep;
    });
  }, [scopedSubjects, searchQuery]);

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

      {/* Filter and Search Bar */}
      <div className="bg-[#F5F5F7] rounded-2xl p-4 border border-[#E5E5EA] flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex flex-wrap items-center gap-2">
          {/* Grade filter */}
          <select
            value={selectedGrade}
            onChange={(e) => setSelectedGrade(e.target.value)}
            className="bg-white border border-[#D2D2D7] rounded-xl px-3 py-2 text-xs font-medium text-[#1D1D1F] focus:outline-none focus:border-[#0071E3]"
          >
            <option value="all">All Grades (6–12)</option>
            <option value="12">Class 12</option>
            <option value="11">Class 11</option>
            <option value="10">Class 10 (SEE)</option>
            <option value="9">Class 9</option>
            <option value="8">Class 8 (BLE)</option>
            <option value="7">Class 7</option>
            <option value="6">Class 6</option>
          </select>

          {/* Stream filter */}
          <select
            value={selectedStream}
            onChange={(e) => setSelectedStream(e.target.value)}
            className="bg-white border border-[#D2D2D7] rounded-xl px-3 py-2 text-xs font-medium text-[#1D1D1F] focus:outline-none focus:border-[#0071E3]"
          >
            <option value="all">All Streams</option>
            <option value="science">Science Stream</option>
            <option value="management">Management Stream</option>
          </select>
        </div>

        {/* Text Search */}
        <div className="subject-search-control relative min-w-[240px]">
          <Search className="w-3.5 h-3.5 text-[#86868B] absolute left-3 top-2.5" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search subject name or code..."
            className="w-full bg-white border border-[#D2D2D7] rounded-xl pl-8 pr-10 py-2 text-xs text-[#1D1D1F] focus:outline-none focus:border-[#0071E3]"
          />
          {searchQuery ? <button type="button" aria-label="Clear subject search" onClick={() => setSearchQuery('')} className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full px-2 py-1 text-[11px] font-semibold text-[#6E6E73] hover:bg-[#F5F5F7]">Clear</button> : null}
        </div>
      </div>

      <p className="subject-results-count text-xs font-semibold text-[#6E6E73]" role="status" aria-live="polite">
        <NumberOdometer value={filteredSubjects.length} className="inline-flex" /> {filteredSubjects.length === 1 ? 'subject' : 'subjects'} found
      </p>

      {/* Grid of Subjects */}
      {filteredSubjects.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[#D2D2D7] bg-[#FAFAFC] px-6 py-10 text-center" role="status">
          <p className="text-sm font-semibold text-[#1D1D1F]">No subjects match these filters.</p>
          <button type="button" onClick={() => { setSelectedGrade('all'); setSelectedStream('all'); setSearchQuery(''); }} className="mt-3 rounded-full bg-[#0071E3] px-4 py-2 text-xs font-semibold text-white">Reset filters</button>
        </div>
      ) : (
      <div key={`${selectedGrade}-${selectedStream}-${searchQuery.trim().toLowerCase()}`} className="subject-directory-results grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredSubjects.map((sub) => (
          <Link
            key={sub.id}
            href={`/subjects/${sub.id}`}
            className="subject-directory-card bg-white rounded-2xl p-6 border border-[#E5E5EA] hover:border-[#D2D2D7] hover:shadow-apple-card hover:-translate-y-0.5 transition-all flex flex-col justify-between group"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-[#F5F5F7] text-[#1D1D1F] border border-[#E5E5EA]">
                  Class {sub.grade} • {sub.code}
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
