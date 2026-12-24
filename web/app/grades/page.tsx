'use client';


import React from 'react';
import Link from 'next/link';
import { Breadcrumb } from '../../components/Breadcrumb';
import { gradeCatalog } from '../../lib/gradeCatalog';
import { ChevronRight, ArrowRight, ArrowLeft } from 'lucide-react';

export default function GradesPage() {
  const grades = gradeCatalog.getGrades();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 bg-white min-h-screen">
      <div className="flex items-center justify-between">
        <Link prefetch={false}
          href="/"
          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#0071E3] hover:underline transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Home</span>
        </Link>
      </div>

      <Breadcrumb items={[{ label: 'Grades & Curriculum' }]} />

      <div className="bg-white rounded-2xl p-7 sm:p-9 border border-[#E5E5EA] shadow-apple-sm space-y-3">
        <span className="text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full bg-[#F5F5F7] text-[#1D1D1F] border border-[#E5E5EA]">
          Nepal National Curriculum
        </span>
        <h1 className="text-3xl sm:text-4xl lg:text-[40px] font-bold text-[#1D1D1F] tracking-tight leading-tight">
          Curriculum Standards: Grades 6 to 12
        </h1>
        <p className="text-[17px] sm:text-[18px] text-[#6E6E73] max-w-3xl leading-relaxed">
          Comprehensive curriculum libraries, CDC specification charts, verified chapter notes, textbook solutions, and examination practice sets organized by grade.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {grades.map((g) => {
          const subjects = gradeCatalog.getSubjects(g.id);
          return (
            <Link prefetch={false}
              key={g.id}
              href={`/grades/${g.id}`}
              className="grade-directory-card bg-white rounded-2xl p-7 border border-[#E5E5EA] shadow-apple-sm hover:border-[#D2D2D7] hover:shadow-apple-card hover:-translate-y-0.5 transition-all duration-200 flex flex-col justify-between group space-y-5"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-[#F5F5F7] text-[#1D1D1F] border border-[#E5E5EA]">
                    {g.level}
                  </span>
                  <span className="text-sm font-medium text-[#86868B] font-nepali">
                    {g.nepaliName}
                  </span>
                </div>
                <h2 className="text-2xl font-bold text-[#1D1D1F] group-hover:text-[#0071E3] transition-colors">
                  {g.name}
                </h2>
                <p className="text-[14px] text-[#6E6E73] leading-relaxed">
                  {g.description}
                </p>

                <div className="pt-2">
                  <span className="text-[11px] font-semibold text-[#86868B] uppercase tracking-wider block mb-1.5">
                    Prescribed Subjects ({subjects.length})
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {subjects.slice(0, 4).map((s) => (
                      <span
                        key={s.id}
                        className="text-xs px-2.5 py-1 rounded-md bg-[#F5F5F7] text-[#1D1D1F] font-medium border border-[#E5E5EA]"
                      >
                        {s.name}
                      </span>
                    ))}
                    {subjects.length > 4 && (
                      <span className="text-xs px-2.5 py-1 rounded-md bg-[#F5F5F7] text-[#86868B] font-medium">
                        +{subjects.length - 4} more
                      </span>
                    )}
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-[#E5E5EA] flex items-center justify-between text-xs font-semibold text-[#1D1D1F] group-hover:text-[#0071E3]">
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
