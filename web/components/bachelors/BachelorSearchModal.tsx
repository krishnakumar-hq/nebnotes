'use client';

import React, { useState, useEffect, useRef, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { Search, X, AlertCircle, ArrowRight } from 'lucide-react';
import { bachelorStore } from '../../lib/bachelorStore';

interface BachelorSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const BachelorSearchModal: React.FC<BachelorSearchModalProps> = ({ isOpen, onClose }) => {
  const [query, setQuery] = useState('');
  const [semesterFilter, setSemesterFilter] = useState<string>('all');
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    } else {
      setQuery('');
    }
  }, [isOpen]);

  const allCourses = useMemo(() => bachelorStore.getAllCourses('csit-2079-grading'), []);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    const targetSem = semesterFilter !== 'all' ? Number(semesterFilter) : undefined;
    return allCourses.filter((c) => {
      if (targetSem && c.semesterNumber !== targetSem) return false;
      return (
        c.courseCode.toLowerCase().includes(q) ||
        Boolean(c.alternateCourseCodes?.some((alt) => alt.toLowerCase().includes(q))) ||
        c.title.toLowerCase().includes(q) ||
        c.description.toLowerCase().includes(q) ||
        c.units.some((u) => u.title.toLowerCase().includes(q) || u.topicsRaw.toLowerCase().includes(q))
      );
    });
  }, [query, semesterFilter, allCourses]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4 bg-black/40 backdrop-blur-sm animate-in fade-in duration-150"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl bg-white rounded-2xl shadow-apple-elevated border border-[#E5E5EA] overflow-hidden flex flex-col max-h-[80vh]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-4 border-b border-[#E5E5EA] flex items-center space-x-3 bg-white">
          <Search className="w-4 h-4 text-[#2E7D32] shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search CSIT courses by code (e.g. CSC115), title, or syllabus topic..."
            className="w-full bg-transparent border-none text-[#1D1D1F] placeholder:text-[#86868B] text-sm focus:outline-none focus:ring-0"
          />
          {query && (
            <button onClick={() => setQuery('')} className="text-[#86868B] hover:text-[#1D1D1F] p-1">
              <X className="w-4 h-4" />
            </button>
          )}
          <button
            onClick={onClose}
            className="text-[11px] font-medium bg-[#F5F5F7] hover:bg-[#E5E5EA] text-[#6E6E73] px-2 py-1 rounded-md border border-[#E5E5EA]"
          >
            ESC
          </button>
        </div>

        <div className="px-4 py-2 bg-[#F5F5F7] border-b border-[#E5E5EA] flex items-center justify-between gap-2 text-xs">
          <select
            aria-label="Filter CSIT semester"
            value={semesterFilter}
            onChange={(e) => setSemesterFilter(e.target.value)}
            className="bg-white border border-[#D2D2D7] text-[#1D1D1F] rounded-lg px-2.5 py-1 text-xs focus:outline-none focus:border-[#2E7D32]"
          >
            <option value="all">All 8 CSIT Semesters</option>
            {[1, 2, 3, 4, 5, 6, 7, 8].map((s) => (
              <option key={s} value={String(s)}>
                Semester {s}
              </option>
            ))}
          </select>

          {results.length > 0 && (
            <span className="text-[#2E7D32] font-semibold">
              {results.length} {results.length === 1 ? 'course' : 'courses'}
            </span>
          )}
        </div>

        <div className="overflow-y-auto p-4 space-y-2.5 flex-1">
          {query.trim() === '' ? (
            <div className="py-10 text-center space-y-1.5">
              <Search className="w-6 h-6 text-[#86868B] mx-auto" />
              <p className="text-sm font-semibold text-[#1D1D1F]">Search B.Sc. CSIT Catalogue</p>
              <p className="text-xs text-[#6E6E73]">
                Enter a course code (e.g. CSC114, CSC264), course name, or unit topic.
              </p>
            </div>
          ) : results.length === 0 ? (
            <div className="py-10 text-center space-y-2">
              <AlertCircle className="w-7 h-7 text-[#86868B] mx-auto" />
              <p className="text-sm font-medium text-[#1D1D1F]">No CSIT courses matched &quot;{query}&quot;.</p>
            </div>
          ) : (
            results.map((c) => (
              <div
                key={c.id}
                onClick={() => {
                  onClose();
                  router.push(`/bachelors/csit/semester-${c.semesterNumber}/${c.slug}`);
                }}
                className="p-3.5 rounded-xl border border-[#E5E5EA] hover:border-[#2E7D32]/50 hover:bg-[#FAF8F8] cursor-pointer transition-colors space-y-1 group"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
                    <span className="font-mono font-bold px-2 py-0.5 rounded bg-[#1D1D1F] text-white">
                      {c.courseCode}
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-[#2E7D32]/10 text-[#2E7D32] font-semibold">
                      Semester {c.semesterNumber}
                    </span>
                    <span className="text-[#6E6E73]">{c.creditHours} Cr • {c.nature}</span>
                  </div>
                  <ArrowRight className="w-3.5 h-3.5 text-[#86868B] group-hover:text-[#2E7D32]" />
                </div>
                <div className="text-sm font-bold text-[#1D1D1F] group-hover:text-[#2E7D32]">{c.title}</div>
                <p className="text-xs text-[#6E6E73] line-clamp-2">{c.description}</p>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
