'use client';

import React, { useState } from 'react';
import {
  ShieldCheck,
  ExternalLink,
  BookMarked,
  UserCheck,
  Calendar,
  AlertTriangle,
  FileCheck,
  CheckCircle2,
} from 'lucide-react';
import { SourceReference, ResourceStatus } from '../../shared';
import { dataStore } from '../lib/dataStore';

interface ProvenanceCardProps {
  resourceId: string;
  resourceType: string;
  title: string;
  status: ResourceStatus;
  version?: number;
  author?: string;
  verifiedBy?: string;
  lastUpdated?: string;
  sourceReferences: SourceReference[];
}

export const ProvenanceCard: React.FC<ProvenanceCardProps> = ({
  resourceId,
  resourceType,
  title,
  status,
  version = 1,
  author = 'NEB Notes Academic Review Committee',
  verifiedBy = 'Senior Subject Specialist (TU / NEB Panel)',
  lastUpdated = '2026-10-23',
  sourceReferences,
}) => {
  const [reportModalOpen, setReportModalOpen] = useState(false);
  const [reportText, setReportText] = useState('');
  const [reportSubmitted, setReportSubmitted] = useState(false);

  const getStatusBadge = () => {
    switch (status) {
      case 'verified':
      case 'published':
        return {
          label: 'Editorial Verified & Published',
          classes: 'bg-emerald-50 text-emerald-800 border-emerald-200',
          icon: <ShieldCheck className="w-4 h-4 text-emerald-600" />,
        };
      case 'needs_review':
        return {
          label: 'Awaiting Final Moderator Review',
          classes: 'bg-amber-50 text-amber-800 border-amber-200',
          icon: <AlertTriangle className="w-4 h-4 text-amber-600" />,
        };
      case 'needs_correction':
        return {
          label: 'Needs Editorial Correction',
          classes: 'bg-rose-50 text-rose-800 border-rose-200',
          icon: <AlertTriangle className="w-4 h-4 text-rose-600" />,
        };
      default:
        return {
          label: 'Editorial Draft',
          classes: 'bg-slate-100 text-slate-800 border-slate-200',
          icon: <FileCheck className="w-4 h-4 text-slate-600" />,
        };
    }
  };

  const badge = getStatusBadge();

  const handleReportSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reportText.trim()) return;
    dataStore.submitErrorReport({
      resourceId,
      resourceType,
      description: reportText,
    });
    setReportSubmitted(true);
    setTimeout(() => {
      setReportModalOpen(false);
      setReportSubmitted(false);
      setReportText('');
    }, 2000);
  };

  return (
    <div className="bg-cream-50 rounded-2xl p-5 border border-cream-200 shadow-soft space-y-4">
      {/* Header and Status */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-cream-200/80 pb-3">
        <div className="flex items-center space-x-2">
          {badge.icon}
          <span className="text-xs font-bold uppercase tracking-wider text-nepal-navy">
            Content Provenance & Verification
          </span>
        </div>
        <div className={`flex items-center space-x-1.5 px-3 py-1 rounded-full text-xs font-medium border ${badge.classes}`}>
          <CheckCircle2 className="w-3.5 h-3.5" />
          <span>{badge.label}</span>
        </div>
      </div>

      {/* Provenance Metadata Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
        <div>
          <span className="text-gray-400 block mb-0.5 font-medium">Original Author / Contributor</span>
          <span className="text-nepal-navy font-semibold">{author}</span>
        </div>
        <div>
          <span className="text-gray-400 block mb-0.5 font-medium">Verified By</span>
          <span className="text-nepal-navy font-semibold">{verifiedBy}</span>
        </div>
        <div>
          <span className="text-gray-400 block mb-0.5 font-medium">Curriculum Version</span>
          <span className="text-nepal-navy font-semibold">v{version}.0 (CDC 2078/2080 Grid)</span>
        </div>
        <div>
          <span className="text-gray-400 block mb-0.5 font-medium">Last Verified Date</span>
          <span className="text-nepal-navy font-semibold">{lastUpdated}</span>
        </div>
      </div>

      {/* Official Sourcing & Attributions */}
      <div className="bg-white rounded-xl p-3.5 border border-cream-200 space-y-2">
        <div className="text-[11px] font-bold text-gray-500 uppercase tracking-wider">
          Legitimate Official Curriculum References
        </div>
        <div className="space-y-1.5">
          {sourceReferences.map((ref, idx) => (
            <div
              key={idx}
              className="flex items-start justify-between text-xs text-nepal-slate bg-cream-50/50 p-2 rounded-lg"
            >
              <div>
                <a
                  href={ref.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-nepal-teal hover:underline flex items-center gap-1"
                >
                  {ref.name}
                  <ExternalLink className="w-3 h-3 inline" />
                </a>
                {ref.publisher && (
                  <p className="text-[11px] text-gray-500">{ref.publisher}</p>
                )}
                {ref.notes && (
                  <p className="text-[11px] text-gray-600 mt-0.5 italic">{ref.notes}</p>
                )}
              </div>
              <span className="text-[10px] font-medium px-2 py-0.5 rounded bg-cream-200 text-nepal-slate shrink-0 ml-2">
                {ref.license.replace('_', ' ')}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Quality Assurance Feedback Action */}
      <div className="flex items-center justify-between text-xs text-gray-500 pt-1">
        <span>Found an ambiguity, error, or updated syllabus note?</span>
        <button
          onClick={() => setReportModalOpen(true)}
          className="text-nepal-teal hover:text-nepal-teal-dark font-medium underline"
        >
          Report Error / Suggest Correction
        </button>
      </div>

      {/* Report Modal */}
      {reportModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-elevated border border-cream-200 space-y-4">
            <h4 className="text-sm font-bold text-nepal-navy">
              Suggest Content Correction / Report Issue
            </h4>
            <p className="text-xs text-nepal-slate">
              Resource: <span className="font-semibold">{title}</span>
            </p>
            {reportSubmitted ? (
              <div className="p-4 bg-emerald-50 text-emerald-800 rounded-xl text-xs font-medium text-center">
                Thank you! Your feedback has been queued for our academic review committee.
              </div>
            ) : (
              <form onSubmit={handleReportSubmit} className="space-y-3">
                <textarea
                  rows={4}
                  value={reportText}
                  onChange={(e) => setReportText(e.target.value)}
                  placeholder="Describe the discrepancy, missing step, or revised CDC guideline..."
                  className="w-full text-xs p-3 rounded-xl border border-cream-300 focus:outline-none focus:border-nepal-teal"
                  required
                />
                <div className="flex justify-end space-x-2">
                  <button
                    type="button"
                    onClick={() => setReportModalOpen(false)}
                    className="px-3 py-1.5 text-xs text-nepal-slate hover:bg-cream-100 rounded-lg"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-1.5 text-xs font-semibold bg-nepal-teal text-white rounded-lg hover:bg-nepal-teal-dark"
                  >
                    Submit Report
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
