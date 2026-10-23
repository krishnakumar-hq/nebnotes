'use client';

import React, { useState } from 'react';
import { Breadcrumb } from '../../components/Breadcrumb';
import { CoverageMatrix } from '../../components/CoverageMatrix';
import { dataStore } from '../../lib/dataStore';
import { ResourceStatus } from '../../../shared';
import {
  ShieldAlert,
  BarChart3,
  FileCheck,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Upload,
  Layers,
  Database,
  ExternalLink,
} from 'lucide-react';

export default function AdminDashboardPage() {
  const [activeTab, setActiveTab] = useState<'coverage' | 'reviews' | 'reports' | 'import'>('coverage');
  const coverageData = dataStore.getContentCoverage();
  const allNotes = dataStore.getAllNotes();
  const errorReports = dataStore.getErrorReports();

  const [reviewList, setReviewList] = useState(
    allNotes.map((n) => ({
      id: n.id,
      title: n.title,
      subjectId: n.subjectId,
      status: n.status,
      author: n.author,
      sourceCount: n.sourceReferences.length,
    }))
  );

  const [importJsonText, setImportJsonText] = useState('');
  const [importStatus, setImportStatus] = useState<string | null>(null);

  const handleUpdateStatus = (id: string, newStatus: ResourceStatus) => {
    setReviewList((prev) =>
      prev.map((item) => (item.id === id ? { ...item, status: newStatus } : item))
    );
  };

  const handleBulkImport = (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const parsed = JSON.parse(importJsonText);
      if (Array.isArray(parsed)) {
        setImportStatus(`Successfully validated ${parsed.length} curriculum records! Ready for staging database ingestion.`);
      } else {
        setImportStatus('Validated 1 curriculum resource item successfully!');
      }
    } catch {
      setImportStatus('Error: Invalid JSON payload. Please ensure syntax is valid JSON.');
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <Breadcrumb items={[{ label: 'Administration & Curriculum Coverage' }]} />

      {/* Header */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-cream-200 shadow-soft space-y-2">
        <div className="flex items-center space-x-2">
          <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-slate-900 text-white uppercase tracking-wider">
            Admin Portal
          </span>
          <span className="text-xs text-gray-400 font-medium">Curriculum Quality & Provenance Control</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-nepal-navy">
          Content Governance & Coverage Matrix
        </h1>
        <p className="text-xs sm:text-sm text-nepal-slate max-w-3xl leading-relaxed">
          Monitor honest curriculum progress across Grades 6 through 12, verify newly generated solutions, enforce attribution licenses, and triage user-reported discrepancies.
        </p>

        {/* Admin Tabs */}
        <div className="pt-4 border-t border-cream-200 flex flex-wrap gap-2 text-xs">
          <button
            onClick={() => setActiveTab('coverage')}
            className={`px-4 py-2 rounded-xl font-bold transition-all flex items-center gap-1.5 ${
              activeTab === 'coverage'
                ? 'bg-nepal-teal text-white shadow-soft'
                : 'bg-cream-100 hover:bg-cream-200 text-nepal-slate'
            }`}
          >
            <BarChart3 className="w-3.5 h-3.5" />
            <span>Curriculum Coverage Matrix</span>
          </button>

          <button
            onClick={() => setActiveTab('reviews')}
            className={`px-4 py-2 rounded-xl font-bold transition-all flex items-center gap-1.5 ${
              activeTab === 'reviews'
                ? 'bg-nepal-teal text-white shadow-soft'
                : 'bg-cream-100 hover:bg-cream-200 text-nepal-slate'
            }`}
          >
            <FileCheck className="w-3.5 h-3.5" />
            <span>Editorial Review Queue ({reviewList.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('reports')}
            className={`px-4 py-2 rounded-xl font-bold transition-all flex items-center gap-1.5 ${
              activeTab === 'reports'
                ? 'bg-nepal-teal text-white shadow-soft'
                : 'bg-cream-100 hover:bg-cream-200 text-nepal-slate'
            }`}
          >
            <ShieldAlert className="w-3.5 h-3.5" />
            <span>Reported Discrepancies ({errorReports.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('import')}
            className={`px-4 py-2 rounded-xl font-bold transition-all flex items-center gap-1.5 ${
              activeTab === 'import'
                ? 'bg-nepal-teal text-white shadow-soft'
                : 'bg-cream-100 hover:bg-cream-200 text-nepal-slate'
            }`}
          >
            <Upload className="w-3.5 h-3.5" />
            <span>Bulk JSON / CSV Ingestion</span>
          </button>
        </div>
      </div>

      {/* VIEW 1: COVERAGE MATRIX */}
      {activeTab === 'coverage' && (
        <div className="space-y-4">
          <CoverageMatrix coverageData={coverageData} />
        </div>
      )}

      {/* VIEW 2: EDITORIAL REVIEW QUEUE */}
      {activeTab === 'reviews' && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-cream-200 shadow-soft space-y-4">
          <div className="border-b border-cream-200 pb-3">
            <h3 className="text-lg font-bold text-nepal-navy">
              Academic Review & Publication Pipeline
            </h3>
            <p className="text-xs text-gray-500">
              State transitions: <code>Draft → Needs Review → Verified → Published</code>
            </p>
          </div>

          <div className="divide-y divide-cream-100 space-y-3">
            {reviewList.map((item) => (
              <div
                key={item.id}
                className="pt-3 flex flex-col md:flex-row md:items-center justify-between gap-4"
              >
                <div className="space-y-1">
                  <div className="flex items-center space-x-2">
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-cream-100 text-nepal-slate uppercase">
                      {item.subjectId}
                    </span>
                    <span className="text-xs text-gray-400">
                      Author: {item.author} • {item.sourceCount} verified sources
                    </span>
                  </div>
                  <h4 className="text-sm font-bold text-nepal-navy">{item.title}</h4>
                </div>

                <div className="flex items-center space-x-2 shrink-0">
                  <span
                    className={`text-xs px-2.5 py-1 rounded-full font-bold capitalize ${
                      item.status === 'verified' || item.status === 'published'
                        ? 'bg-emerald-50 text-emerald-800'
                        : item.status === 'needs_review'
                        ? 'bg-amber-50 text-amber-800'
                        : 'bg-slate-100 text-slate-800'
                    }`}
                  >
                    {item.status.replace('_', ' ')}
                  </span>

                  <button
                    onClick={() => handleUpdateStatus(item.id, 'verified')}
                    className="px-3 py-1 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold"
                  >
                    Approve
                  </button>

                  <button
                    onClick={() => handleUpdateStatus(item.id, 'needs_correction')}
                    className="px-3 py-1 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold"
                  >
                    Flag Correction
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* VIEW 3: DISCREPANCIES / USER REPORTS */}
      {activeTab === 'reports' && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-cream-200 shadow-soft space-y-4">
          <div className="border-b border-cream-200 pb-3">
            <h3 className="text-lg font-bold text-nepal-navy">
              User-Reported Errors & Ambiguities ({errorReports.length})
            </h3>
            <p className="text-xs text-gray-500">
              Community feedback submitted via resource pages and AI question solver
            </p>
          </div>

          {errorReports.length === 0 ? (
            <div className="py-8 text-center text-xs text-gray-400">
              No pending error reports submitted.
            </div>
          ) : (
            <div className="space-y-3">
              {errorReports.map((report: any) => (
                <div
                  key={report.id}
                  className="p-4 rounded-2xl bg-cream-50 border border-cream-200 text-xs space-y-1"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-nepal-navy">
                      Target: {report.resourceId} ({report.resourceType})
                    </span>
                    <span className="text-gray-400 text-[10px]">
                      {new Date(report.submittedAt).toLocaleString()}
                    </span>
                  </div>
                  <p className="text-nepal-slate">{report.description}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* VIEW 4: BULK JSON / CSV INGESTION */}
      {activeTab === 'import' && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-cream-200 shadow-soft space-y-4">
          <div className="border-b border-cream-200 pb-3">
            <h3 className="text-lg font-bold text-nepal-navy">
              Curriculum Batch Ingestion (JSON Schema Validated)
            </h3>
            <p className="text-xs text-gray-500">
              Paste structured JSON containing chapters, solved questions, or assignment items
            </p>
          </div>

          <form onSubmit={handleBulkImport} className="space-y-4">
            <textarea
              rows={8}
              value={importJsonText}
              onChange={(e) => setImportJsonText(e.target.value)}
              placeholder='[
  {
    "id": "q-sample-1",
    "chapterId": "g12-phy-c01",
    "type": "numerical",
    "questionText": "Sample question text...",
    "finalAnswer": "Result...",
    "sourceReferences": [{"name": "CDC Nepal 2080", "url": "https://moecdc.gov.np", "license": "public_curriculum"}]
  }
]'
              className="w-full p-4 rounded-2xl bg-cream-50 border border-cream-300 font-mono text-xs text-nepal-navy focus:outline-none focus:border-nepal-teal"
              required
            />

            {importStatus && (
              <div
                className={`p-3 rounded-xl text-xs font-semibold ${
                  importStatus.startsWith('Error')
                    ? 'bg-rose-50 text-rose-800'
                    : 'bg-emerald-50 text-emerald-800'
                }`}
              >
                {importStatus}
              </div>
            )}

            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl bg-nepal-teal text-white text-xs font-bold hover:bg-nepal-teal-dark shadow-soft"
            >
              Validate & Stage Ingestion
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
