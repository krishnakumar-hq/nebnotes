'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, ArrowRight, BookOpen, Atom, TrendingUp, Sparkles } from 'lucide-react';
import { Card3D, Card3DLayer } from './Card3D';
import { dataStore } from '../../lib/dataStore';
import { GradeId, StreamId } from '../../../shared';

export const GradeExplorer3D: React.FC = () => {
  const grades = dataStore.getGrades();
  const [activeGradeId, setActiveGradeId] = useState<GradeId>('12');
  const [activeStream, setActiveStream] = useState<StreamId>('science');

  // Filter subjects for the selected grade and stream
  const activeGrade = grades.find((g) => g.id === activeGradeId) || grades[0];
  const isHighSchool = activeGradeId === '11' || activeGradeId === '12';

  const gradeSubjects = dataStore.getSubjects(
    activeGradeId,
    isHighSchool ? activeStream : undefined
  );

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
    <div className="space-y-8">
      {/* 3D Floating Grade Selector Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3 sm:gap-4">
        {grades.map((grade) => {
          const isSelected = activeGradeId === grade.id;
          const badge = getBadge(grade.id);

          return (
            <Card3D
              key={grade.id}
              maxTilt={isSelected ? 4 : 9}
              depth={isSelected ? 16 : 8}
              className={`cursor-pointer border transition-all duration-300 ${
                isSelected
                  ? 'bg-white border-[#0071E3] shadow-apple-card ring-2 ring-[#0071E3]/20'
                  : 'bg-white/80 hover:bg-white border-[#E5E5EA] hover:border-[#D2D2D7]'
              }`}
            >
              <div
                onClick={() => setActiveGradeId(grade.id)}
                className="p-4 sm:p-5 h-full flex flex-col justify-between select-none"
              >
                <div>
                  <Card3DLayer depth={15}>
                    <span
                      className={`inline-block text-[10px] font-bold px-2 py-0.5 rounded-full border mb-2 uppercase tracking-wider ${badge.color}`}
                    >
                      {badge.label}
                    </span>
                  </Card3DLayer>

                  <Card3DLayer depth={28}>
                    <div
                      className={`text-2xl sm:text-3xl font-extrabold tracking-tight transition-colors ${
                        isSelected ? 'text-[#0071E3]' : 'text-[#1D1D1F]'
                      }`}
                    >
                      Class {grade.id}
                    </div>
                  </Card3DLayer>

                  <Card3DLayer depth={12}>
                    <p className="text-[12px] text-[#6E6E73] font-nepali mt-0.5">
                      {grade.nepaliName}
                    </p>
                  </Card3DLayer>
                </div>

                <div className="mt-4 pt-3 border-t border-[#E5E5EA] flex items-center justify-between text-[11px] font-semibold text-[#86868B]">
                  <span>{isSelected ? 'Selected' : 'View'}</span>
                  <ChevronRight
                    className={`w-3.5 h-3.5 transition-transform ${
                      isSelected ? 'translate-x-0.5 text-[#0071E3]' : ''
                    }`}
                  />
                </div>
              </div>
            </Card3D>
          );
        })}
      </div>

      {/* Stream Selection Pills for Grades 11 and 12 */}
      {isHighSchool && (
        <div className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-2xl bg-[#F5F5F7] border border-[#E5E5EA]">
          <div className="flex items-center space-x-2 text-xs font-semibold text-[#1D1D1F]">
            <Sparkles className="w-4 h-4 text-[#0071E3]" />
            <span>Class {activeGradeId} Specialized Curriculum Stream:</span>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={() => setActiveStream('science')}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all flex items-center space-x-1.5 ${
                activeStream === 'science'
                  ? 'bg-[#0071E3] text-white shadow-apple-sm'
                  : 'bg-white text-[#1D1D1F] border border-[#D2D2D7] hover:bg-[#E5E5EA]'
              }`}
            >
              <Atom className="w-3.5 h-3.5" />
              <span>Science Stream</span>
            </button>

            <button
              onClick={() => setActiveStream('management')}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all flex items-center space-x-1.5 ${
                activeStream === 'management'
                  ? 'bg-[#0071E3] text-white shadow-apple-sm'
                  : 'bg-white text-[#1D1D1F] border border-[#D2D2D7] hover:bg-[#E5E5EA]'
              }`}
            >
              <TrendingUp className="w-3.5 h-3.5" />
              <span>Management Stream</span>
            </button>
          </div>
        </div>
      )}

      {/* Dynamic Subject Cards for Selected Grade with Smooth Transition */}
      <AnimatePresence mode="wait">
        <motion.div
          key={`${activeGradeId}-${activeStream}`}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.28, ease: 'easeOut' }}
          className="space-y-4"
        >
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-xl sm:text-2xl font-bold text-[#1D1D1F] tracking-tight">
                {activeGrade.name} Subjects ({gradeSubjects.length})
              </h3>
              <p className="text-xs sm:text-sm text-[#6E6E73] mt-0.5">
                {activeGrade.description}
              </p>
            </div>

            <Link
              href={`/grades/${activeGradeId}${isHighSchool ? `?stream=${activeStream}` : ''}`}
              className="inline-flex items-center space-x-1.5 text-xs font-semibold text-[#0071E3] hover:underline"
            >
              <span>Full Class {activeGradeId} Portal</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {gradeSubjects.map((sub) => (
              <Card3D
                key={sub.id}
                maxTilt={6}
                depth={12}
                className="bg-white border border-[#E5E5EA] hover:border-[#D2D2D7] transition-all group"
              >
                <Link
                  href={`/subjects/${sub.id}`}
                  className="p-5 sm:p-6 flex flex-col justify-between h-full space-y-4"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-semibold text-[#86868B] uppercase tracking-wider">
                        {sub.code || `Class ${sub.grade}`}
                      </span>
                      <span className="text-[11px] font-bold text-[#0071E3] bg-[#0071E3]/10 px-2 py-0.5 rounded-full">
                        {sub.totalChapters} Units
                      </span>
                    </div>

                    <Card3DLayer depth={18}>
                      <h4 className="text-lg font-bold text-[#1D1D1F] group-hover:text-[#0071E3] transition-colors">
                        {sub.name}
                      </h4>
                    </Card3DLayer>

                    <p className="text-xs text-[#86868B] font-nepali">
                      {sub.nepaliName}
                    </p>

                    <p className="text-xs text-[#6E6E73] line-clamp-2 leading-relaxed pt-1">
                      {sub.description}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[#E5E5EA] flex items-center justify-between text-xs font-semibold text-[#1D1D1F] group-hover:text-[#0071E3]">
                    <span>Study Notes & Answers</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>
              </Card3D>
            ))}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};
