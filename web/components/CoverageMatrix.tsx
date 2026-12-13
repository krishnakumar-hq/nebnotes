'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  CheckCircle2,
  AlertCircle,
  FileText,
  HelpCircle,
  Clock,
  Sparkles,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import { ContentCoverageSummary } from '../../shared';

interface CoverageMatrixProps {
  coverageData: ContentCoverageSummary[];
}

export const CoverageMatrix: React.FC<CoverageMatrixProps> = ({ coverageData }) => {
  const [selectedGrade, setSelectedGrade] = useState<string>('all');
  const [expandedSubject, setExpandedSubject] = useState<string | null>(null);

  const filtered = coverageData.filter((item) =>
    selectedGrade === 'all' ? true : item.grade === selectedGrade
  );

  const toggleExpand = (subId: string) => {
    setExpandedSubject(expandedSubject === subId ? null : subId);
  };

  return (
    <div className="space-y-6">
      {/* Grade Selector Pills */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-xs font-bold text-gray-500 uppercase tracking-wider mr-2">
          Filter by Grade:
        </span>
        {['all', '12', '11', '10', '9', '8', '7', '6'].map((g) => (
          <button
            key={g}
            onClick={() => setSelectedGrade(g)}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
              selectedGrade === g
                ? 'bg-nepal-teal text-white shadow-soft'
                : 'bg-white border border-cream-200 text-nepal-slate hover:bg-cream-100'
            }`}
          >
            {g === 'all' ? 'All Classes (6–12)' : `Grade ${g}`}
          </button>
        ))}
      </div>

      {/* Coverage Table */}
      <div className="bg-white rounded-3xl border border-cream-200 shadow-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-cream-100/70 border-b border-cream-200 text-nepal-slate font-bold uppercase tracking-wider text-[11px]">
                <th className="py-3.5 px-4">Subject & Curriculum</th>
                <th className="py-3.5 px-3 text-center">Class / Stream</th>
                <th className="py-3.5 px-3 text-center">Notes Published</th>
                <th className="py-3.5 px-3 text-center">Q&A Solved</th>
                <th className="py-3.5 px-3 text-center">Assignments</th>
                <th className="py-3.5 px-3 text-center">Verified Sources</th>
                <th className="py-3.5 px-4 text-center">Verified Coverage</th>
                <th className="py-3.5 px-3 text-right">Details</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-cream-100">
              {filtered.map((item) => {
                const isExpanded = expandedSubject === item.subjectId;
                return (
                  <React.Fragment key={item.subjectId}>
                    <tr
                      onClick={() => toggleExpand(item.subjectId)}
                      className="hover:bg-cream-50/70 cursor-pointer transition-colors"
                    >
                      <td className="py-3.5 px-4 font-semibold text-nepal-navy">
                        <div className="flex items-center space-x-2">
                          <span>{item.subjectName}</span>
                          {item.pendingReviewCount > 0 && (
                            <span className="text-[10px] bg-amber-100 text-amber-800 px-1.5 py-0.2 rounded font-medium">
                              {item.pendingReviewCount} in review
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="py-3.5 px-3 text-center">
                        <span className="px-2 py-0.5 rounded bg-cream-200 text-nepal-slate font-medium text-[10px]">
                          Class {item.grade} {item.stream ? `• ${item.stream}` : ''}
                        </span>
                      </td>
                      <td className="py-3.5 px-3 text-center font-medium">
                        <span className={item.chaptersWithNotes > 0 ? 'text-emerald-700 font-bold' : 'text-gray-400'}>
                          {item.chaptersWithNotes} / {item.totalChapters}
                        </span>
                      </td>
                      <td className="py-3.5 px-3 text-center font-medium">
                        <span className={item.chaptersWithSolutions > 0 ? 'text-nepal-teal font-bold' : 'text-gray-400'}>
                          {item.chaptersWithSolutions} chapters
                        </span>
                      </td>
                      <td className="py-3.5 px-3 text-center font-medium">
                        <span className={item.chaptersWithAssignments > 0 ? 'text-nepal-navy font-bold' : 'text-gray-400'}>
                          {item.chaptersWithAssignments}
                        </span>
                      </td>
                      <td className="py-3.5 px-3 text-center font-medium text-gray-600">
                        {item.verifiedSourceCount} refs
                      </td>
                      <td className="py-3.5 px-4 text-center">
                        <div className="flex items-center justify-center space-x-2">
                          <div className="w-16 bg-cream-200 rounded-full h-2 overflow-hidden">
                            <div
                              className={`h-full rounded-full ${
                                item.completionPercent > 30 ? 'bg-nepal-teal' : 'bg-amber-500'
                              }`}
                              style={{ width: `${Math.max(item.completionPercent, 6)}%` }}
                            />
                          </div>
                          <span className="font-bold text-nepal-navy text-[11px]">
                            {item.completionPercent}%
                          </span>
                        </div>
                      </td>
                      <td className="py-3.5 px-3 text-right">
                        <button className="text-gray-400 hover:text-nepal-teal p-1">
                          {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                        </button>
                      </td>
                    </tr>

                    {/* Detailed Drawer for Missing/Queued Chapters */}
                    {isExpanded && (
                      <tr className="bg-cream-50/50">
                        <td colSpan={8} className="p-4 border-t border-cream-200">
                          <div className="space-y-3">
                            <div className="flex items-center justify-between text-xs">
                              <span className="font-bold text-nepal-navy">
                                Syllabus Chapter Audit & Pipeline Status
                              </span>
                              <span className="text-gray-500">
                                {item.lastUpdated ? `Content date: ${item.lastUpdated}` : 'Coverage is bundled with this website release.'}
                              </span>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              {/* Published / Active chapters */}
                              <div className="bg-white p-3 rounded-xl border border-cream-200">
                                <span className="text-[11px] font-bold text-emerald-700 uppercase tracking-wider block mb-1">
                                  ✓ Published Units
                                </span>
                                <p className="text-xs text-gray-600">
                                  {item.chaptersWithNotes} verified chapter notes, {item.totalQuestions} solved questions, and full assignment guides published.
                                </p>
                              </div>

                              {/* Missing or queued chapters */}
                              <div className="bg-white p-3 rounded-xl border border-cream-200">
                                <span className="text-[11px] font-bold text-amber-700 uppercase tracking-wider block mb-1">
                                  ⚠ Pipeline Queue ({item.missingChapters.length} Chapters)
                                </span>
                                <ul className="text-xs text-gray-500 space-y-1 max-h-36 overflow-y-auto">
                                  {item.missingChapters.map((m, idx) => (
                                    <li key={idx} className="flex items-center gap-1.5">
                                      <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                                      <span>{m}</span>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            </div>
                          </div>
                        </td>
                      </tr>
                    )}
                  </React.Fragment>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
