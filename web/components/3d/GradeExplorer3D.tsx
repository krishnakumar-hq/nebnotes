'use client';

import React from 'react';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { gradeCatalog } from '../../lib/gradeCatalog';

export const GradeExplorer3D: React.FC = () => {
  const grades = gradeCatalog.getGrades();

  const getBadge = (id: string) => {
    switch (id) {
      case '12': return { label: 'NEB Final', color: 'bg-[#EAF2FA] text-[#004B80] border-[#B9D2E8]' };
      case '11': return { label: 'NEB Core', color: 'bg-[#EAF2FA] text-[#004B80] border-[#B9D2E8]' };
      case '10': return { label: 'SEE Board', color: 'bg-[#EAF5EE] text-[#205B39] border-[#B9DCC5]' };
      case '9': return { label: 'Secondary', color: 'bg-[#EEF1FA] text-[#3E4E91] border-[#C8D0EA]' };
      case '8': return { label: 'BLE Board', color: 'bg-[#FFF5E3] text-[#795000] border-[#E9D6A8]' };
      case '7': return { label: 'Basic 7', color: 'bg-[#EFF2F4] text-[#44515C] border-[#CCD5DC]' };
      case '6': return { label: 'Basic 6', color: 'bg-[#EFF2F4] text-[#44515C] border-[#CCD5DC]' };
      default: return { label: 'CDC Curriculum', color: 'bg-[#EFF2F4] text-[#44515C] border-[#CCD5DC]' };
    }
  };

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-7">
      {grades.map((grade) => {
        const badge = getBadge(grade.id);
        const subjectsCount = gradeCatalog.getSubjects(grade.id).length;

        return (
          <Link
            prefetch={false}
            key={grade.id}
            href={`/grades/${grade.id}`}
            className="group block h-full rounded-2xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2E7D32]"
            aria-label={`View Grade ${grade.id} Subjects`}
          >
            <div className="homepage-grade-card h-full overflow-hidden rounded-2xl border border-[#D5E0D7] bg-white shadow-apple-sm transition-[border-color,box-shadow,background-color] duration-200 hover:border-[#6D9F7A] hover:bg-[#FDFEFD] hover:shadow-apple-card">
              <div className="flex h-full select-none flex-col justify-between p-4 sm:p-5">
                <div>
                  <span className={`mb-2.5 inline-block rounded-full border px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider ${badge.color}`}>
                    {badge.label}
                  </span>
                  <div className="homepage-grade-card-title text-xl font-extrabold tracking-tight text-[#1D1D1F] transition-colors group-hover:text-[#005A96] sm:text-2xl">
                    Class {grade.id}
                  </div>
                  <p className="homepage-grade-card-nepali mt-0.5 truncate font-nepali text-[12px] text-[#48564D]">
                    {grade.nepaliName}
                  </p>
                  <p className="homepage-grade-card-secondary mt-2 text-[11px] font-medium text-[#4F5B52]">
                    {subjectsCount} Subjects
                  </p>
                </div>

                <div className="homepage-grade-card-secondary mt-4 flex items-center justify-between border-t border-[#E5E5EA] pt-3 text-[11px] font-semibold text-[#4F5B52] transition-colors group-hover:text-[#005A96]">
                  <span>View Subjects</span>
                  <ChevronRight aria-hidden="true" className="h-3.5 w-3.5" />
                </div>
              </div>
            </div>
          </Link>
        );
      })}
    </div>
  );
};
