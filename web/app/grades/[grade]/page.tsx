'use client';

import React, { useState, Suspense } from 'react';
import { useParams, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { Breadcrumb } from '../../../components/Breadcrumb';
import { dataStore } from '../../../lib/dataStore';
import { GradeId, StreamId } from '../../../../shared';
import {
  BookOpen,
  ArrowRight,
  Atom,
  TrendingUp,
  Layers,
  ChevronRight,
  Clock,
  Sparkles,
} from 'lucide-react';

function GradeDetailContent() {
  const params = useParams();
  const searchParams = useSearchParams();
  const gradeId = (params?.grade as GradeId) || '12';
  const initialStream = (searchParams.get('stream') as StreamId) || 'all';

  const [selectedStream, setSelectedStream] = useState<string>(initialStream);

  const grade = dataStore.getGradeById(gradeId);
  const isHigherSec = gradeId === '11' || gradeId === '12';

  const subjects = dataStore.getSubjects(
    gradeId,
    selectedStream !== 'all' ? (selectedStream as StreamId) : undefined
  );

  if (!grade) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center">
        <h2 className="text-xl font-bold text-nepal-navy">Grade level not found.</h2>
        <Link href="/grades" className="text-nepal-teal text-xs mt-2 inline-block underline">
          Return to All Grades
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <Breadcrumb
        items={[
          { label: 'Grades', href: '/grades' },
          { label: `${grade.name} (${grade.nepaliName})` },
        ]}
      />

      {/* Grade Header */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-cream-200 shadow-soft flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="flex items-center space-x-2">
            <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-nepal-teal-soft text-nepal-teal uppercase tracking-wider">
              {grade.level}
            </span>
            <span className="text-xs text-gray-400 font-medium">• CDC Nepal Curriculum</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-nepal-navy">
            {grade.name} Study Hub
          </h1>
          <p className="text-xs sm:text-sm text-nepal-slate max-w-2xl leading-relaxed">
            {grade.description}
          </p>
        </div>

        {/* Stream Filter for Grade 11 & 12 */}
        {isHigherSec && (
          <div className="bg-cream-100 p-1.5 rounded-2xl flex items-center space-x-1 shrink-0 self-start md:self-center">
            <button
              onClick={() => setSelectedStream('all')}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                selectedStream === 'all'
                  ? 'bg-white text-nepal-navy shadow-soft'
                  : 'text-nepal-slate hover:text-nepal-navy'
              }`}
            >
              All Streams
            </button>
            <button
              onClick={() => setSelectedStream('science')}
              className={`flex items-center space-x-1 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                selectedStream === 'science'
                  ? 'bg-nepal-teal text-white shadow-soft'
                  : 'text-nepal-slate hover:text-nepal-navy'
              }`}
            >
              <Atom className="w-3.5 h-3.5" />
              <span>Science</span>
            </button>
            <button
              onClick={() => setSelectedStream('management')}
              className={`flex items-center space-x-1 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                selectedStream === 'management'
                  ? 'bg-amber-600 text-white shadow-soft'
                  : 'text-nepal-slate hover:text-nepal-navy'
              }`}
            >
              <TrendingUp className="w-3.5 h-3.5" />
              <span>Management</span>
            </button>
          </div>
        )}
      </div>

      {/* Subjects Grid */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-nepal-navy">
            Prescribed Subjects ({subjects.length})
          </h2>
          <span className="text-xs text-gray-400">
            Click any subject to view its syllabus and chapter notes
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {subjects.map((sub) => (
            <Link
              key={sub.id}
              href={`/subjects/${sub.id}`}
              className="bg-white rounded-3xl p-6 border border-cream-200 hover:border-nepal-teal hover:shadow-card transition-all flex flex-col justify-between group"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-cream-100 text-nepal-navy">
                    {sub.code}
                  </span>
                  <span className="text-[11px] font-semibold text-nepal-teal">
                    {sub.creditHours} Credit Hours
                  </span>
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

                <div className="flex items-center space-x-2 pt-1 text-[11px] text-gray-500 font-medium">
                  <span className="px-2 py-0.5 rounded bg-cream-50 border border-cream-200">
                    {sub.totalChapters} Curriculum Units
                  </span>
                  {sub.stream && (
                    <span className="px-2 py-0.5 rounded bg-emerald-50 text-emerald-800 capitalize">
                      {sub.stream}
                    </span>
                  )}
                </div>
              </div>

              <div className="mt-5 pt-3 border-t border-cream-100 flex items-center justify-between text-xs font-bold text-nepal-teal">
                <span>View Syllabus & Notes</span>
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function GradeDetailPage() {
  return (
    <Suspense fallback={<div className="max-w-7xl mx-auto px-4 py-16 text-center text-xs text-gray-400">Loading Grade Curriculum...</div>}>
      <GradeDetailContent />
    </Suspense>
  );
}
