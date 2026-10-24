'use client';

export const runtime = 'edge';

import React, { useState, useMemo, Suspense } from 'react';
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
  BookCheck,
} from 'lucide-react';

function GradeDetailContent() {
  const params = useParams();
  const searchParams = useSearchParams();
  const gradeId = (params?.grade as GradeId) || '12';
  const initialStream = (searchParams.get('stream') as StreamId) || 'all';

  const [selectedStream, setSelectedStream] = useState<string>(initialStream);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const grade = dataStore.getGradeById(gradeId);
  const isHigherSec = gradeId === '11' || gradeId === '12';

  // Strictly filter subjects with zero stream leakage
  const rawSubjects = useMemo(() => {
    return dataStore.getSubjects(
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
        <h2 className="text-2xl font-bold text-nepal-navy">Grade Level Not Found</h2>
        <p className="text-nepal-slate text-base">The requested grade could not be found.</p>
        <Link
          href="/grades"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-nepal-teal text-white font-bold text-sm shadow-soft hover:bg-nepal-teal-dark transition-all"
        >
          <BookOpen className="w-4 h-4" />
          <span>Return to All Grades</span>
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <Breadcrumb
        items={[
          { label: 'Grades', href: '/grades' },
          { label: `${grade.name} (${grade.nepaliName})` },
        ]}
      />

      {/* Grade Master Header Card */}
      <div className="bg-white rounded-3xl p-7 sm:p-9 border border-cream-200 shadow-soft flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-3">
          <div className="flex items-center space-x-2.5">
            <span className="text-xs sm:text-sm font-bold px-3 py-1 rounded-full bg-nepal-teal-soft text-nepal-teal uppercase tracking-wider">
              {grade.level}
            </span>
            <span className="text-xs sm:text-sm text-gray-500 font-medium">• CDC Nepal Curriculum</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-[40px] font-extrabold text-nepal-navy tracking-tight leading-tight">
            {grade.name} Study Hub
          </h1>
          <p className="text-base sm:text-lg text-nepal-slate max-w-2xl leading-relaxed">
            {grade.description}
          </p>
        </div>

        {/* Stream Filter Pills */}
        <div className="flex flex-wrap items-center gap-2.5 self-start md:self-center">
          {isHigherSec ? (
            <div className="bg-cream-100 p-1.5 rounded-2xl flex items-center space-x-1.5 shrink-0">
              <button
                onClick={() => setSelectedStream('all')}
                className={`px-4 py-2 rounded-xl text-sm font-bold transition-all ${
                  selectedStream === 'all'
                    ? 'bg-white text-nepal-navy shadow-soft'
                    : 'text-nepal-slate hover:text-nepal-navy'
                }`}
              >
                All Streams
              </button>
              <button
                onClick={() => setSelectedStream('science')}
                className={`flex items-center space-x-1.5 px-4 py-2 rounded-xl text-sm font-bold transition-all ${
                  selectedStream === 'science'
                    ? 'bg-nepal-teal text-white shadow-soft'
                    : 'text-nepal-slate hover:text-nepal-navy'
                }`}
              >
                <Atom className="w-4 h-4" />
                <span>Science</span>
              </button>
              <button
                onClick={() => setSelectedStream('management')}
                className={`flex items-center space-x-1.5 px-4 py-2 rounded-xl text-sm font-bold transition-all ${
                  selectedStream === 'management'
                    ? 'bg-amber-600 text-white shadow-soft'
                    : 'text-nepal-slate hover:text-nepal-navy'
                }`}
              >
                <TrendingUp className="w-4 h-4" />
                <span>Management</span>
              </button>
            </div>
          ) : (
            <div className="bg-cream-100 p-1.5 rounded-2xl flex items-center space-x-1.5 shrink-0">
              <button
                onClick={() => setSelectedCategory('all')}
                className={`px-4 py-2 rounded-xl text-sm font-bold transition-all ${
                  selectedCategory === 'all'
                    ? 'bg-white text-nepal-navy shadow-soft'
                    : 'text-nepal-slate hover:text-nepal-navy'
                }`}
              >
                All Subjects
              </button>
              <button
                onClick={() => setSelectedCategory('compulsory')}
                className={`px-4 py-2 rounded-xl text-sm font-bold transition-all ${
                  selectedCategory === 'compulsory'
                    ? 'bg-nepal-teal text-white shadow-soft'
                    : 'text-nepal-slate hover:text-nepal-navy'
                }`}
              >
                Compulsory
              </button>
              <button
                onClick={() => setSelectedCategory('optional')}
                className={`px-4 py-2 rounded-xl text-sm font-bold transition-all ${
                  selectedCategory === 'optional'
                    ? 'bg-amber-600 text-white shadow-soft'
                    : 'text-nepal-slate hover:text-nepal-navy'
                }`}
              >
                Optional
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Subjects Grid */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-2xl font-bold text-nepal-navy">
            Prescribed Subjects ({subjects.length})
          </h2>
          <span className="text-sm text-gray-500">
            {selectedStream === 'science' ? 'Compulsory & Science Subjects' : selectedStream === 'management' ? 'Compulsory & Management Subjects' : 'All Prescribed Subjects'}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {subjects.map((sub) => {
            const actualChapters = dataStore.getChaptersBySubject(sub.id);
            const actualQs = dataStore.getQuestions({ subjectId: sub.id });

            return (
              <Link
                key={sub.id}
                href={`/subjects/${sub.id}`}
                className="bg-white rounded-3xl p-7 border border-cream-200 hover:border-nepal-teal hover:shadow-card transition-all flex flex-col justify-between group space-y-5"
              >
                <div className="space-y-3.5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold px-3 py-1 rounded-md bg-cream-100 text-nepal-navy font-mono">
                      {sub.nebSubjectCode ? `NEB ${sub.nebSubjectCode}` : sub.code}
                    </span>
                    <span className="text-xs font-bold text-nepal-teal">
                      {sub.creditHours} Credits
                    </span>
                  </div>

                  <div>
                    <h3 className="text-xl font-bold text-nepal-navy group-hover:text-nepal-teal transition-colors">
                      {sub.name}
                    </h3>
                    {sub.nepaliName && (
                      <p className="text-sm text-gray-500 font-medium font-nepali mt-0.5">
                        {sub.nepaliName}
                      </p>
                    )}
                  </div>

                  <p className="text-sm sm:text-base text-nepal-slate line-clamp-2 leading-relaxed">
                    {sub.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-cream-100 flex items-center justify-between text-xs sm:text-sm font-semibold text-nepal-slate">
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-1 rounded-lg bg-cream-50 border border-cream-200">
                      {actualChapters.length} {actualChapters.length === 1 ? 'Lesson' : 'Lessons'}
                    </span>
                    {actualQs.length > 0 && (
                      <span className="px-2.5 py-1 rounded-lg bg-nepal-teal-soft text-nepal-teal">
                        {actualQs.length} Q&A
                      </span>
                    )}
                  </div>
                  <span className="text-nepal-teal group-hover:translate-x-1 transition-transform flex items-center gap-1 font-bold">
                    <span>Explore</span>
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default function GradeDetailPage() {
  return (
    <Suspense fallback={<div className="max-w-4xl mx-auto p-12 text-center text-sm text-gray-400">Loading grade...</div>}>
      <GradeDetailContent />
    </Suspense>
  );
}
