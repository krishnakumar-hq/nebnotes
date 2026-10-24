'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  Search,
  X,
  BookOpen,
  HelpCircle,
  FileText,
  AlertCircle,
  ArrowRight,
  Filter,
} from 'lucide-react';
import { dataStore } from '../lib/dataStore';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({ isOpen, onClose }) => {
  const [query, setQuery] = useState('');
  const [gradeFilter, setGradeFilter] = useState<string>('all');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [results, setResults] = useState<any[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    } else {
      setQuery('');
      setResults([]);
    }
  }, [isOpen]);

  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      return;
    }

    const res = dataStore.search(query, {
      grade: gradeFilter !== 'all' ? gradeFilter : undefined,
      category: categoryFilter !== 'all' ? categoryFilter : undefined,
    });
    setResults(res);
  }, [query, gradeFilter, categoryFilter]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4 bg-black/40 backdrop-blur-sm animate-in fade-in duration-150">
      <div
        className="relative w-full max-w-2xl bg-white rounded-2xl shadow-apple-elevated border border-[#E5E5EA] overflow-hidden flex flex-col max-h-[80vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Input Header */}
        <div className="p-4 border-b border-[#E5E5EA] flex items-center space-x-3 bg-white">
          <Search className="w-4 h-4 text-[#86868B] shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search questions, formulas, chapters (e.g. 'torque', 'share capital')..."
            className="w-full bg-transparent border-none text-[#1D1D1F] placeholder:text-[#86868B] text-sm focus:outline-none focus:ring-0"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="text-[#86868B] hover:text-[#1D1D1F] p-1"
            >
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

        {/* Filter Bar */}
        <div className="px-4 py-2 bg-[#F5F5F7] border-b border-[#E5E5EA] flex flex-wrap items-center gap-2 text-xs">
          {/* Grade filter */}
          <select
            value={gradeFilter}
            onChange={(e) => setGradeFilter(e.target.value)}
            className="bg-white border border-[#D2D2D7] text-[#1D1D1F] rounded-lg px-2.5 py-1 text-xs focus:outline-none focus:border-[#0071E3]"
          >
            <option value="all">All Grades</option>
            <option value="12">Grade 12</option>
            <option value="11">Grade 11</option>
            <option value="10">Grade 10 (SEE)</option>
            <option value="9">Grade 9</option>
            <option value="8">Grade 8</option>
          </select>

          {/* Category filter */}
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="bg-white border border-[#D2D2D7] text-[#1D1D1F] rounded-lg px-2.5 py-1 text-xs focus:outline-none focus:border-[#0071E3]"
          >
            <option value="all">All Resource Types</option>
            <option value="notes">Chapter Notes</option>
            <option value="solutions">Q&A Solutions</option>
            <option value="assignments">Assignments</option>
            <option value="important_questions">Important Questions</option>
          </select>

          {results.length > 0 && (
            <span className="ml-auto text-[#0071E3] font-medium">
              {results.length} {results.length === 1 ? 'match' : 'matches'}
            </span>
          )}
        </div>

        {/* Results Body */}
        <div className="overflow-y-auto p-4 space-y-2.5 flex-1">
          {query.trim() === '' ? (
            <div className="py-12 text-center">
              <div className="w-10 h-10 rounded-full bg-[#F5F5F7] text-[#86868B] flex items-center justify-center mx-auto mb-3">
                <Search className="w-5 h-5" />
              </div>
              <h4 className="text-sm font-semibold text-[#1D1D1F] mb-1">
                Spotlight Curriculum Search
              </h4>
              <p className="text-xs text-[#6E6E73] max-w-sm mx-auto leading-relaxed">
                Type any curriculum topic, mathematical derivation, accounting term, or lesson title.
              </p>
            </div>
          ) : results.length === 0 ? (
            <div className="py-10 text-center space-y-2">
              <AlertCircle className="w-8 h-8 text-[#86868B] mx-auto" />
              <p className="text-sm font-medium text-[#1D1D1F]">
                No matching results found for &quot;{query}&quot;.
              </p>
              <p className="text-xs text-[#6E6E73]">
                Try adjusting your search query or selecting &quot;All Grades&quot;.
              </p>
            </div>
          ) : (
            results.map((item, idx) => (
              <div
                key={idx}
                onClick={() => {
                  onClose();
                  router.push(item.url);
                }}
                className="p-3.5 rounded-xl border border-[#E5E5EA] hover:border-[#D2D2D7] hover:bg-[#F5F5F7] cursor-pointer transition-colors space-y-1 group"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-[#F5F5F7] text-[#1D1D1F] border border-[#E5E5EA] uppercase">
                      {item.category.replace('_', ' ')}
                    </span>
                    <span className="text-xs text-[#86868B]">
                      Class {item.grade} • {item.subjectName}
                    </span>
                  </div>
                  <ArrowRight className="w-3.5 h-3.5 text-[#86868B] group-hover:text-[#0071E3] group-hover:translate-x-0.5 transition-all" />
                </div>

                <div className="text-[14px] font-semibold text-[#1D1D1F] group-hover:text-[#0071E3] transition-colors line-clamp-1">
                  {item.title}
                </div>

                {item.preview && (
                  <p className="text-xs text-[#6E6E73] line-clamp-2 leading-relaxed">
                    {item.preview}
                  </p>
                )}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
