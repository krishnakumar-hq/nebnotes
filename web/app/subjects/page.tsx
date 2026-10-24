'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { Breadcrumb } from '../../components/Breadcrumb';
import { dataStore } from '../../lib/dataStore';
import { GradeId, StreamId } from '../../../shared';
import { BookOpen, Search, ArrowRight, Filter, ChevronRight } from 'lucide-react';

export const runtime = 'edge';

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
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <Breadcrumb items={[{ label: 'All Subjects' }]} />

      <div className="border-b border-cream-200 pb-5">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-nepal-navy">
          Curriculum Subjects Directory
        </h1>
        <p className="text-sm text-nepal-slate mt-1">
          Browse official textbook chapters, lecture notes, solved numericals, and revision guides for every subject across Grades 6–12.
        </p>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white rounded-2xl p-4 border border-cream-200 shadow-soft flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-gray-400 font-semibold flex items-center gap-1">
            <Filter className="w-3.5 h-3.5" /> Filters:
          </span>

          {/* Grade filter */}
          <select
            value={selectedGrade}
            onChange={(e) => setSelectedGrade(e.target.value)}
            className="bg-cream-50 border border-cream-300 rounded-xl px-2.5 py-1.5 font-medium text-nepal-navy focus:outline-none"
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
            className="bg-cream-50 border border-cream-300 rounded-xl px-2.5 py-1.5 font-medium text-nepal-navy focus:outline-none"
          >
            <option value="all">All Streams</option>
            <option value="science">Science</option>
            <option value="management">Management</option>
          </select>
        </div>

        {/* Text Search */}
        <div className="relative min-w-[220px]">
          <Search className="w-3.5 h-3.5 text-gray-400 absolute left-3 top-2.5" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Filter subject name or code..."
            className="w-full bg-cream-50 border border-cream-300 rounded-xl pl-8 pr-3 py-1.5 text-xs text-nepal-navy focus:outline-none focus:border-nepal-teal"
          />
        </div>
      </div>

      {/* Grid of Subjects */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredSubjects.map((sub) => (
          <Link
            key={sub.id}
            href={`/subjects/${sub.id}`}
            className="bg-white rounded-3xl p-6 border border-cream-200 hover:border-nepal-teal hover:shadow-card transition-all flex flex-col justify-between group"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-cream-100 text-nepal-navy">
                  Class {sub.grade} • {sub.code}
                </span>
                {sub.stream && (
                  <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-emerald-50 text-emerald-800 uppercase">
                    {sub.stream}
                  </span>
                )}
              </div>

              <div>
                <h3 className="text-lg font-bold text-nepal-navy group-hover:text-nepal-teal transition-colors">
                  {sub.name}
                </h3>
                <p className="text-xs text-gray-400 font-medium">
                  {sub.nepaliName}
                </p>
              </div>

              <p className="text-xs text-nepal-slate line-clamp-2 leading-relaxed">
                {sub.description}
              </p>

              <div className="flex items-center space-x-2 text-[11px] text-gray-500 font-medium pt-1">
                <span>{sub.totalChapters} Units</span>
                <span>•</span>
                <span>{sub.creditHours} Credit Hours</span>
              </div>
            </div>

            <div className="mt-5 pt-3 border-t border-cream-100 flex items-center justify-between text-xs font-bold text-nepal-teal">
              <span>Open Subject Guide</span>
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
