'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Laptop,
  ArrowRight,
  ShieldCheck,
  Code2,
  Cpu,
  Binary,
  Layers,
  FileSpreadsheet,
  Globe,
  Film,
  CheckCircle2,
} from 'lucide-react';
import { Breadcrumb } from './Breadcrumb';
import { useFreshSubjectEntry } from '../lib/useFreshSubjectEntry';
import { GRADE11_COMPUTER_UNITS_META } from '../../shared/data/grade11ComputerChapters';

const UNIT_ICONS = [
  Cpu,            // Unit 1: Computer System
  Binary,         // Unit 2: Number System & Boolean Logic
  Layers,         // Unit 3: Software & OS
  FileSpreadsheet,// Unit 4: Application Package
  Code2,          // Unit 5: Programming in C
  Globe,          // Unit 6: Web Technology
  Film,           // Unit 7: Multimedia
  ShieldCheck,    // Unit 8: Information Security & Cyber Law
];

export function ComputerSubjectIndex({ subjectId = 'g11-sci-cs' }: { subjectId?: string }) {
  const [streamFilter, setStreamFilter] = useState<'all' | 'science' | 'management'>('all');
  useFreshSubjectEntry(subjectId, () => setStreamFilter('all'));

  const units = GRADE11_COMPUTER_UNITS_META;

  return (
    <div className="computer-subject-index min-h-screen bg-slate-50/50 py-8">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Breadcrumb */}
        <Breadcrumb
          items={[
            { label: 'Grade 11', href: '/grades/11' },
            { label: 'Computer Science', href: '/subjects/g11-sci-cs' },
          ]}
        />

        {/* Hero Banner */}
        <div className="computer-subject-index__hero relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#40359B] via-[#5B4BCE] to-[#19A7B5] p-6 sm:p-10 text-white shadow-xl">
          <div className="relative z-10 max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold backdrop-blur-md">
              <Laptop className="h-3.5 w-3.5 text-cyan-200" />
              <span>National Examination Board (NEB) • Curriculum Development Centre (CDC)</span>
            </div>

            <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
              Grade 11 Computer Science
            </h1>
            <p className="text-base text-indigo-100 sm:text-lg">
              कक्षा ११ कम्प्युटर विज्ञान — Comprehensive master curriculum for both{' '}
              <strong className="text-white underline decoration-cyan-300">Science</strong> and{' '}
              <strong className="text-white underline decoration-cyan-300">Management</strong> streams. All eight units complete with interactive logic gate simulations, step-by-step algorithms, modern C programming, responsive web development, and certified cyber law provisions.
            </p>
            <Link href="/glossary" className="inline-flex items-center gap-2 text-sm font-semibold text-white underline decoration-white/50 underline-offset-4 hover:decoration-white">
              Glossary and abbreviations
              <ArrowRight className="h-4 w-4" />
            </Link>

            {/* Metrics */}
            <div className="pt-2 grid grid-cols-2 sm:grid-cols-4 gap-3 text-left">
              <div className="rounded-xl bg-white/10 p-3 backdrop-blur-xs border border-white/15">
                <p className="text-2xl font-black text-white">8 / 8</p>
                <p className="text-xs text-indigo-200">Units Complete</p>
              </div>
              <div className="rounded-xl bg-white/10 p-3 backdrop-blur-xs border border-white/15">
                <p className="text-2xl font-black text-white">100%</p>
                <p className="text-xs text-indigo-200">CDC Alignment</p>
              </div>
              <div className="rounded-xl bg-white/10 p-3 backdrop-blur-xs border border-white/15">
                <p className="text-2xl font-black text-white">50 + 50</p>
                <p className="text-xs text-indigo-200">50 Th + 50 Pr (100 Total)</p>
              </div>
              <div className="rounded-xl bg-white/10 p-3 backdrop-blur-xs border border-white/15">
                <p className="text-2xl font-black text-white">Dual</p>
                <p className="text-xs text-indigo-200">Sci & Mgmt Streams</p>
              </div>
            </div>
          </div>
        </div>

        {/* Stream Filter Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Filter Stream:</span>
            <div className="flex rounded-xl bg-slate-100 p-1">
              <button
                onClick={() => setStreamFilter('all')}
                className={`rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                  streamFilter === 'all'
                    ? 'bg-[#5B4BCE] text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                All Units (Shared Canonical)
              </button>
              <button
                onClick={() => setStreamFilter('science')}
                className={`rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                  streamFilter === 'science'
                    ? 'bg-[#5B4BCE] text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Grade 11 Science
              </button>
              <button
                onClick={() => setStreamFilter('management')}
                className={`rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                  streamFilter === 'management'
                    ? 'bg-[#5B4BCE] text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Grade 11 Management
              </button>
            </div>
          </div>

          <div className="text-xs font-semibold text-slate-600">
            Showing all <span className="font-bold text-[#5B4BCE]">8 units</span> — Shared canonical curriculum across streams
          </div>
        </div>

        {/* 8 Units Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {units.map((unit, idx) => {
            const Icon = UNIT_ICONS[idx % UNIT_ICONS.length];
            const route = `/subjects/g11-sci-cs/chapters/${unit.id}`;

            return (
              <div
                key={unit.id}
                className="computer-subject-index__unit-card group relative flex flex-col justify-between rounded-3xl border border-indigo-100/80 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#5B4BCE]/40 hover:shadow-xl"
              >
                <div>
                  {/* Top Bar */}
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span className="grid h-12 w-12 place-items-center rounded-2xl bg-[#F0EDFF] text-lg font-black text-[#5B4BCE] group-hover:bg-[#5B4BCE] group-hover:text-white transition-colors">
                        {String(unit.unitNumber).padStart(2, '0')}
                      </span>
                      <div>
                        <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                          Unit {unit.unitNumber}
                        </span>
                        <p className="text-xs font-semibold text-slate-500">{unit.nepaliTitle}</p>
                      </div>
                    </div>

                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-bold text-emerald-700 border border-emerald-200">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      Complete
                    </span>
                  </div>

                  {/* Title & Description */}
                  <div className="mt-4">
                    <h3 className="text-xl font-bold text-slate-900 group-hover:text-[#5B4BCE] transition-colors">
                      {unit.title}
                    </h3>
                    <p className="mt-2 text-sm text-slate-600 line-clamp-3">{unit.description}</p>
                  </div>

                  {/* Main Topics (TOC constraint: Main topics only, no subtopics!) */}
                  <div className="mt-4 rounded-2xl bg-[#F7F5FF] p-3.5 border border-indigo-50">
                    <p className="text-[11px] font-bold uppercase tracking-wide text-[#5B4BCE]">
                      Main Topics in Curriculum:
                    </p>
                    <ul className="mt-2 space-y-1">
                      {unit.mainTopics.map((topic) => (
                        <li key={topic.code} className="flex items-start gap-2 text-xs text-slate-700">
                          <span className="font-mono font-bold text-[#5B4BCE] shrink-0">{topic.code}</span>
                          <span className="line-clamp-1">{topic.title}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Bottom CTA */}
                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs text-slate-500 font-medium">
                    <span>{unit.workingHours} Teaching Hours</span>
                    <span>•</span>
                    <span className="font-bold text-slate-700">{unit.theoryMarks} Theory Marks</span>
                  </div>

                  <Link prefetch={false}
                    href={route}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#5B4BCE] px-4 py-2 text-xs font-bold text-white shadow-xs transition hover:bg-[#40359B]"
                  >
                    <span>Open Unit</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
