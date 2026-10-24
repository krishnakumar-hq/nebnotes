'use client';

export const runtime = 'edge';

import React from 'react';
import Link from 'next/link';
import { Breadcrumb } from '../../components/Breadcrumb';
import { dataStore } from '../../lib/dataStore';
import { ChevronRight, GraduationCap, BookOpen, ArrowRight } from 'lucide-react';

export default function GradesPage() {
  const grades = dataStore.getGrades();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <Breadcrumb items={[{ label: 'Grades & Curriculum' }]} />

      <div className="bg-white rounded-3xl p-7 sm:p-9 border border-cream-200 shadow-soft space-y-3">
        <span className="text-xs sm:text-sm font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-nepal-teal-soft text-nepal-teal">
          Official Nepal Curriculum Framework
        </span>
        <h1 className="text-3xl sm:text-4xl lg:text-[40px] font-extrabold text-nepal-navy tracking-tight leading-tight">
          Curriculum Standards: Grades 6 to 12
        </h1>
        <p className="text-base sm:text-lg text-nepal-slate max-w-3xl leading-relaxed">
          Comprehensive curriculum libraries, CDC specification charts, verified chapter notes, textbook solutions, and examination practice sets organized by grade.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {grades.map((g) => {
          const subjects = dataStore.getSubjects(g.id);
          return (
            <Link
              key={g.id}
              href={`/grades/${g.id}`}
              className="bg-white rounded-3xl p-7 border border-cream-200 shadow-soft hover:shadow-card hover:border-nepal-teal transition-all flex flex-col justify-between group space-y-5"
            >
              <div className="space-y-3.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs sm:text-sm font-bold px-3 py-1 rounded-full bg-nepal-teal-soft text-nepal-teal uppercase tracking-wider">
                    {g.level}
                  </span>
                  <span className="text-sm font-semibold text-nepal-slate/80 font-nepali">
                    {g.nepaliName}
                  </span>
                </div>
                <h2 className="text-2xl font-bold text-nepal-navy group-hover:text-nepal-teal transition-colors">
                  {g.name}
                </h2>
                <p className="text-sm sm:text-base text-nepal-slate leading-relaxed">
                  {g.description}
                </p>

                <div className="pt-2">
                  <span className="text-xs font-bold text-gray-400 uppercase tracking-wider block mb-1.5">
                    Prescribed Subjects ({subjects.length})
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {subjects.slice(0, 4).map((s) => (
                      <span
                        key={s.id}
                        className="text-xs px-2.5 py-1 rounded-md bg-cream-100 text-nepal-navy font-medium"
                      >
                        {s.name}
                      </span>
                    ))}
                    {subjects.length > 4 && (
                      <span className="text-xs px-2.5 py-1 rounded-md bg-cream-50 text-gray-500 font-medium">
                        +{subjects.length - 4} more
                      </span>
                    )}
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-cream-100 flex items-center justify-between text-sm font-bold text-nepal-teal">
                <span>Explore {g.name}</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
