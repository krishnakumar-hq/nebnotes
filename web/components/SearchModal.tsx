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
  CheckCircle,
} from 'lucide-react';
import { dataStore } from '../lib/dataStore';
import { ResourceCategory } from '../../shared';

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
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4 bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-150">
      <div
        className="relative w-full max-w-2xl bg-white rounded-3xl shadow-elevated border border-cream-200 overflow-hidden flex flex-col max-h-[80vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Input Header */}
        <div className="p-4 border-b border-cream-200 flex items-center space-x-3 bg-cream-50/50">
          <Search className="w-5 h-5 text-nepal-teal shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search questions, formulas, chapters (e.g. 'torque', 'share capital', 'gravitation')..."
            className="w-full bg-transparent border-none text-nepal-navy placeholder:text-gray-400 text-sm focus:outline-none focus:ring-0"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="text-gray-400 hover:text-nepal-navy p-1"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <button
            onClick={onClose}
            className="text-xs bg-cream-200 hover:bg-cream-300 text-nepal-slate px-2 py-1 rounded-lg"
          >
            ESC
          </button>
        </div>

        {/* Filter Pills */}
        <div className="px-4 py-2 bg-cream-50/30 border-b border-cream-100 flex flex-wrap items-center gap-2 text-xs">
          <span className="text-gray-400 font-medium flex items-center gap-1">
            <Filter className="w-3 h-3" /> Filters:
          </span>

          {/* Grade filter */}
          <select
            value={gradeFilter}
            onChange={(e) => setGradeFilter(e.target.value)}
            className="bg-white border border-cream-200 text-nepal-navy rounded-lg px-2 py-1 text-xs focus:outline-none"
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
            className="bg-white border border-cream-200 text-nepal-navy rounded-lg px-2 py-1 text-xs focus:outline-none"
          >
            <option value="all">All Resource Types</option>
            <option value="notes">Chapter Notes</option>
            <option value="solutions">Q&A Solutions</option>
            <option value="assignments">Assignments</option>
            <option value="important_questions">Important Questions</option>
          </select>

          {results.length > 0 && (
            <span className="ml-auto text-nepal-teal font-medium">
              {results.length} verified {results.length === 1 ? 'match' : 'matches'}
            </span>
          )}
        </div>

        {/* Results Body */}
        <div className="overflow-y-auto p-4 space-y-3 flex-1">
          {query.trim() === '' ? (
            <div className="py-12 text-center">
              <div className="w-12 h-12 rounded-2xl bg-nepal-teal-soft text-nepal-teal flex items-center justify-center mx-auto mb-3">
                <Search className="w-6 h-6" />
              </div>
              <h4 className="text-sm font-semibold text-nepal-navy mb-1">
                Instant Curriculum Search
              </h4>
              <p className="text-xs text-nepal-slate max-w-sm mx-auto">
                Type any exam topic, formula, or phrase from a textbook or past paper. We search across all official NEB and SEE notes and solutions.
              </p>
              <div className="mt-4 flex flex-wrap justify-center gap-2 text-xs">
                {['Rotational Dynamics', 'Forfeiture of Shares', 'Compound Interest', 'Law of Gravitation', 'Doppler Effect'].map((sug) => (
                  <button
                    key={sug}
                    onClick={() => setQuery(sug)}
                    className="px-2.5 py-1 rounded-full bg-cream-100 text-nepal-navy hover:bg-nepal-teal-soft hover:text-nepal-teal transition-colors"
                  >
                    {sug}
                  </button>
                ))}
              </div>
            </div>
          ) : results.length === 0 ? (
            <div className="py-12 text-center">
              <AlertCircle className="w-10 h-10 text-amber-500 mx-auto mb-2" />
              <p className="text-sm font-semibold text-nepal-navy">
                No matching verified content found
              </p>
              <p className="text-xs text-nepal-slate mt-1 max-w-sm mx-auto">
                Try adjusting your search terms or ask our AI Question Solver to solve this exact question step-by-step.
              </p>
              <button
                onClick={() => {
                  onClose();
                  router.push(`/ai-solver?q=${encodeURIComponent(query)}`);
                }}
                className="mt-4 inline-flex items-center space-x-1.5 px-4 py-2 rounded-xl bg-nepal-teal text-white text-xs font-semibold hover:bg-nepal-teal-dark transition-all"
              >
                <span>Ask AI Solver: &quot;{query.slice(0, 30)}...&quot;</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          ) : (
            results.map((item) => (
              <Link
                key={item.id}
                href={item.url}
                onClick={onClose}
                className="block p-3 rounded-2xl border border-cream-200 hover:border-nepal-teal/40 hover:bg-cream-50/60 transition-all group"
              >
                <div className="flex items-center justify-between gap-2 mb-1">
                  <div className="flex items-center space-x-2">
                    <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-nepal-teal-soft text-nepal-teal uppercase tracking-wide">
                      {item.category.replace('_', ' ')}
                    </span>
                    {item.grade && (
                      <span className="text-[10px] font-medium text-gray-500">
                        Class {item.grade}
                      </span>
                    )}
                    {item.subjectName && (
                      <span className="text-[10px] font-medium text-gray-500">
                        • {item.subjectName}
                      </span>
                    )}
                  </div>
                  {item.badgeText && (
                    <span className="text-[10px] font-medium px-2 py-0.5 rounded bg-emerald-50 text-emerald-700">
                      {item.badgeText}
                    </span>
                  )}
                </div>
                <h4 className="text-sm font-semibold text-nepal-navy group-hover:text-nepal-teal transition-colors">
                  {item.title}
                </h4>
                <p className="text-xs text-nepal-slate mt-1 line-clamp-2">
                  {item.snippet}
                </p>
              </Link>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
