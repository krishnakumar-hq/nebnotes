'use client';


import React, { useState } from 'react';
import Link from 'next/link';
import { Breadcrumb } from '../../components/Breadcrumb';
import type { ManagedSiteContent } from '../../../shared/data/managedSiteContent';
import { PublishedContentFeed } from '../../components/PublishedContentFeed';
import { OFFICIAL_RESULTS, ResultItem } from '../../../shared/data/results';
import {
  Award,
  ExternalLink,
  MessageSquare,
  Phone,
  HelpCircle,
  FileText,
  AlertCircle,
  CheckCircle2,
  Calendar,
  Clock,
  ArrowLeft,
  ShieldCheck,
} from 'lucide-react';

const TABS = [
  'All Results',
  'NEB Grade 12',
  'NEB Grade 11',
  'SEE Grade 10',
  'Supplementary & Retotaling',
] as const;

export function ResultsPageContent({ previewItem }: { previewItem?: ManagedSiteContent }) {
  const [activeTab, setActiveTab] = useState<(typeof TABS)[number]>('All Results');

  const filteredResults = OFFICIAL_RESULTS.filter((r) => {
    if (activeTab === 'All Results') return true;
    if (activeTab === 'NEB Grade 12') return r.examination === 'NEB Grade 12';
    if (activeTab === 'NEB Grade 11') return r.examination === 'NEB Grade 11';
    if (activeTab === 'SEE Grade 10') return r.examination === 'SEE Grade 10';
    if (activeTab === 'Supplementary & Retotaling') {
      return (
        r.examination === 'Grade Increment / Supplementary' ||
        r.examination === 'Retotaling & Rechecking'
      );
    }
    return true;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 bg-white min-h-screen">
      {/* Back to Home Navigation */}
      <div className="flex items-center justify-between">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#0071E3] hover:underline transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Home</span>
        </Link>
      </div>

      <Breadcrumb items={[{ label: 'Board Results' }]} />

      {/* Hero Header */}
      <div className="bg-white rounded-2xl p-7 sm:p-9 border border-[#E5E5EA] shadow-apple-sm space-y-3">
        <div className="flex items-center space-x-2">
          <span className="inline-flex items-center space-x-1.5 text-xs font-semibold px-3 py-1 rounded-full bg-[#0071E3]/10 text-[#0071E3] border border-[#0071E3]/20 uppercase tracking-wider">
            <Award className="w-3.5 h-3.5" />
            <span>Official Results Directory</span>
          </span>
          <span className="text-xs text-[#86868B] hidden sm:inline">• Verified NEB & SEE Information</span>
        </div>
        <h1 className="text-3xl sm:text-4xl lg:text-[40px] font-bold text-[#1D1D1F] tracking-tight leading-tight">
          Board Examination Results Portal
        </h1>
        <p className="text-[17px] sm:text-[18px] text-[#6E6E73] max-w-3xl leading-relaxed">
          Official guidelines, verified web portals, SMS formats, IVR numbers, and retotaling instructions for National Examinations Board (NEB) and SEE examinations.
        </p>

        <div className="p-4 rounded-xl bg-[#F5F5F7] border border-[#E5E5EA] text-xs text-[#3A3A3C] flex items-start gap-2.5 mt-2">
          <ShieldCheck className="w-4 h-4 text-[#2E7D32] shrink-0 mt-0.5" />
          <p className="leading-relaxed">
            <strong>Privacy & Integrity Notice:</strong> NEB Notes Nepal respects student privacy. We do not store or collect student roll numbers, admit cards, or personal result data. All results are queried directly through authorized Government of Nepal portals and official telecom gateways.
          </p>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
        {TABS.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all shrink-0 ${
              activeTab === tab
                ? 'bg-[#1D1D1F] text-white shadow-apple-sm'
                : 'bg-[#F5F5F7] text-[#6E6E73] hover:text-[#1D1D1F] border border-[#E5E5EA]'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Results Cards List */}
      <div className="space-y-8">
        {filteredResults.map((result) => (
          <section
            key={result.id}
            className="bg-white rounded-2xl border border-[#E5E5EA] shadow-apple-sm p-6 sm:p-9 space-y-6"
          >
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[#E5E5EA]">
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-[#0071E3]/10 text-[#0071E3] border border-[#0071E3]/20">
                    {result.examination}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#F5F5F7] text-[#1D1D1F] border border-[#E5E5EA]">
                    Academic Year {result.academicYearBS} B.S. ({result.academicYearAD} A.D.)
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#D97706]/10 text-[#D97706] border border-[#D97706]/20 inline-flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    <span>{result.publicationStatus}</span>
                  </span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#1D1D1F] tracking-tight">
                  {result.title}
                </h2>
                <div className="text-xs text-[#86868B] flex items-center gap-1.5 font-medium">
                  <Calendar className="w-3.5 h-3.5 text-[#6E6E73]" />
                  <span>Timeline: <strong>{result.publishedDateBS}</strong> • {result.publishedDateAD}</span>
                </div>
              </div>
            </div>

            {/* Summary */}
            <p className="text-[15px] sm:text-base text-[#3A3A3C] leading-relaxed">
              {result.summary}
            </p>

            {/* Official Portals Grid */}
            <div className="space-y-3">
              <h3 className="text-sm font-bold text-[#1D1D1F] uppercase tracking-wider flex items-center gap-1.5">
                <ExternalLink className="w-4 h-4 text-[#0071E3]" />
                <span>Official Online Result Verification Portals</span>
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {result.officialPortals.map((portal) => (
                  <div
                    key={portal.url}
                    className="p-5 rounded-xl border border-[#E5E5EA] bg-[#F5F5F7] hover:border-[#D2D2D7] transition-all flex flex-col justify-between space-y-3"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-sm font-bold text-[#1D1D1F]">
                          {portal.name}
                        </span>
                        <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded-full bg-[#2E7D32]/10 text-[#2E7D32]">
                          Official
                        </span>
                      </div>
                      <p className="text-xs text-[#6E6E73] leading-relaxed">
                        {portal.description}
                      </p>
                    </div>

                    <a
                      href={portal.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center space-x-1.5 text-xs font-semibold text-[#0071E3] hover:underline pt-2 border-t border-[#E5E5EA]"
                    >
                      <span>Open {portal.url.replace('https://', '')}</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                ))}
              </div>
            </div>

            {/* SMS & IVR Information */}
            {(result.smsInstructions.length > 0 || result.ivrNumber) && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                {result.smsInstructions.length > 0 && (
                  <div className="p-5 rounded-xl border border-[#E5E5EA] bg-white space-y-3">
                    <h4 className="text-xs font-bold text-[#1D1D1F] uppercase tracking-wider flex items-center gap-1.5">
                      <MessageSquare className="w-4 h-4 text-[#2E7D32]" />
                      <span>SMS Query Service</span>
                    </h4>
                    <div className="space-y-2 text-xs">
                      {result.smsInstructions.map((sms) => (
                        <div key={sms.provider} className="p-3 rounded-lg bg-[#F5F5F7] border border-[#E5E5EA] space-y-1">
                          <div className="flex items-center justify-between font-semibold text-[#1D1D1F]">
                            <span>{sms.provider}</span>
                            <span className="text-[#0071E3]">Shortcode: {sms.shortcode}</span>
                          </div>
                          <div className="text-[#6E6E73]">
                            Format: <code className="bg-white px-2 py-0.5 rounded border border-[#D2D2D7] font-mono text-[#1D1D1F]">{sms.format}</code>
                          </div>
                          <div className="text-[11px] text-[#86868B]">
                            Example: {sms.example}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {result.ivrNumber && (
                  <div className="p-5 rounded-xl border border-[#E5E5EA] bg-white space-y-3">
                    <h4 className="text-xs font-bold text-[#1D1D1F] uppercase tracking-wider flex items-center gap-1.5">
                      <Phone className="w-4 h-4 text-[#D97706]" />
                      <span>Interactive Voice Response (IVR)</span>
                    </h4>
                    <div className="p-4 rounded-lg bg-[#F5F5F7] border border-[#E5E5EA] text-xs space-y-2">
                      <p className="font-semibold text-[#1D1D1F]">
                        {result.ivrNumber}
                      </p>
                      <p className="text-[#6E6E73] leading-relaxed">
                        Listen carefully to the automated voice prompts and enter your symbol number via the phone dialpad when instructed.
                      </p>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Step-by-Step Instructions */}
            <div className="space-y-3 pt-2">
              <h3 className="text-sm font-bold text-[#1D1D1F] uppercase tracking-wider flex items-center gap-1.5">
                <FileText className="w-4 h-4 text-[#6E6E73]" />
                <span>How to Check Your Result Online</span>
              </h3>
              <ol className="list-decimal pl-5 space-y-1.5 text-xs sm:text-sm text-[#3A3A3C] leading-relaxed">
                {result.instructions.map((step, idx) => (
                  <li key={idx}>{step}</li>
                ))}
              </ol>
            </div>

            {/* Retotaling Information */}
            {result.recheckingInfo && (
              <div className="p-5 rounded-xl bg-[#FFFBEB] border border-[#FDE68A] text-xs space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-[#92400E] uppercase tracking-wider flex items-center gap-1.5">
                    <AlertCircle className="w-4 h-4" />
                    <span>Retotaling & Rechecking Procedure</span>
                  </span>
                  <span className="text-[#92400E] font-semibold">
                    Fee: NPR {result.recheckingInfo.feePerSubjectNPR} / subject
                  </span>
                </div>
                <p className="text-[#78350F] leading-relaxed">
                  {result.recheckingInfo.procedure}
                </p>
                <div className="text-[11px] text-[#92400E] font-medium pt-1">
                  Deadline: {result.recheckingInfo.deadlineBS} ({result.recheckingInfo.deadlineAD})
                </div>
              </div>
            )}

            {/* Grading System Reference */}
            <div className="text-[11px] text-[#86868B] p-3 rounded-lg bg-[#F5F5F7] border border-[#E5E5EA] leading-relaxed">
              <strong>Official Grading Scale:</strong> {result.gradingSystemSummary}
            </div>
          </section>
        ))}
      </div>
      <PublishedContentFeed destinationType="results" destinationId="results-board" previewItem={previewItem} />
    </div>
  );
}
