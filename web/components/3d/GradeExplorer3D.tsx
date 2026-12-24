'use client';

import React from 'react';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { Card3D, Card3DLayer } from './Card3D';
import { gradeCatalog } from '../../lib/gradeCatalog';

export const GradeExplorer3D: React.FC = () => {
  const grades = gradeCatalog.getGrades();

  const getBadge = (id: string) => {
    switch (id) {
      case '12': return { label: 'NEB Final', color: 'bg-[#0071E3]/10 text-[#0071E3] border-[#0071E3]/20' };
      case '11': return { label: 'NEB Core', color: 'bg-[#0071E3]/10 text-[#0071E3] border-[#0071E3]/20' };
      case '10': return { label: 'SEE Board', color: 'bg-emerald-50 text-emerald-700 border-emerald-200' };
      case '9': return { label: 'Secondary', color: 'bg-indigo-50 text-indigo-700 border-indigo-200' };
      case '8': return { label: 'BLE Board', color: 'bg-amber-50 text-amber-700 border-amber-200' };
      case '7': return { label: 'Basic 7', color: 'bg-slate-100 text-slate-700 border-slate-200' };
      case '6': return { label: 'Basic 6', color: 'bg-slate-100 text-slate-700 border-slate-200' };
      default: return { label: 'CDC Curriculum', color: 'bg-slate-100 text-slate-700 border-slate-200' };
    }
  };

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-3 sm:gap-4">
      {grades.map((grade) => {
        const badge = getBadge(grade.id);
        const subjectsCount = gradeCatalog.getSubjects(grade.id).length;

        return (
          <Link prefetch={false}
            key={grade.id}
            href={`/grades/${grade.id}`}
            className="block group focus:outline-none"
            aria-label={`View Grade ${grade.id} Subjects`}
          >
            <Card3D
              maxTilt={8}
              depth={12}
              className="h-full bg-white hover:bg-[#FDFDFE] border border-[#E5E5EA] hover:border-[#0071E3]/50 shadow-apple-sm hover:shadow-apple-card transition-all duration-300 rounded-2xl overflow-hidden"
            >
              <div className="p-4 sm:p-5 h-full flex flex-col justify-between select-none">
                <div>
                  <Card3DLayer depth={12}>
                    <span
                      className={`inline-block text-[10px] font-bold px-2 py-0.5 rounded-full border mb-2.5 uppercase tracking-wider ${badge.color}`}
                    >
                      {badge.label}
                    </span>
                  </Card3DLayer>

                  <Card3DLayer depth={24}>
                    <div className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#1D1D1F] group-hover:text-[#0071E3] transition-colors">
                      Class {grade.id}
                    </div>
                  </Card3DLayer>

                  <Card3DLayer depth={10}>
                    <p className="text-[12px] text-[#6E6E73] font-nepali mt-0.5 truncate">
                      {grade.nepaliName}
                    </p>
                  </Card3DLayer>

                  <p className="text-[11px] text-[#86868B] font-medium mt-2">
                    {subjectsCount} Subjects
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-[#E5E5EA] flex items-center justify-between text-[11px] font-semibold text-[#86868B] group-hover:text-[#0071E3] transition-colors">
                  <span>View Subjects</span>
                  <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </Card3D>
          </Link>
        );
      })}
    </div>
  );
};
