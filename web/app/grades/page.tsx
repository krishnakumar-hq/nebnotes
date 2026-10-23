'use client';

import React from 'react';
import Link from 'next/link';
import { Breadcrumb } from '../../components/Breadcrumb';
import { dataStore } from '../../lib/dataStore';
import { ChevronRight, GraduationCap, BookOpen } from 'lucide-react';

export default function GradesPage() {
  const grades = dataStore.getGrades();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <Breadcrumb items={[{ label: 'Grades & Curriculum' }]} />

      <div className="border-b border-cream-200 pb-5">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-nepal-navy">
          Nepal School Curriculum: Grades 6 to 12
        </h1>
        <p className="text-sm text-nepal-slate mt-1">
          Explore complete CDC syllabi, verified subjects, chapter notes, and examination materials organized by grade level.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {grades.map((g) => {
          const subjects = dataStore.getSubjects(g.id);
          return (
            <div
              key={g.id}
              className="bg-white rounded-3xl p-6 border border-cream-200 shadow-soft hover:shadow-card hover:border-nepal-teal transition-all flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-nepal-teal-soft text-nepal-teal uppercase tracking-wider">
                    {g.level}
                  </span>
                  <span className="text-xs font-semibold text-gray-400">
                    {g.nepaliName}
                  </span>
                </div>
                <h2 className="text-xl font-bold text-nepal-navy">
                  {g.name}
                </h2>
                <p className="text-xs text-nepal-slate leading-relaxed">
                  {g.description}
                </p>

                <div className="pt-2">
                  <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider block mb-1">
                    Available Subjects ({subjects.length})
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {subjects.slice(0, 4).map((s) => (
                      <span
                        key={s.id}
                        className="text-[11px] px-2 py-0.5 rounded bg-cream-100 text-nepal-navy font-medium"
                      >
                        {s.name}
                      </span>
                    ))}
                    {subjects.length > 4 && (
                      <span className="text-[11px] px-2 py-0.5 rounded bg-cream-50 text-gray-500 font-medium">
                        +{subjects.length - 4} more
                      </span>
                    )}
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-cream-100 flex items-center justify-between">
                <Link
                  href={`/grades/${g.id}`}
                  className="inline-flex items-center space-x-1.5 text-xs font-bold text-nepal-teal hover:text-nepal-teal-dark"
                >
                  <span>Enter {g.name} Curriculum</span>
                  <ChevronRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
