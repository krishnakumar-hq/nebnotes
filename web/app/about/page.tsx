'use client';

import React from 'react';
import { Breadcrumb } from '../../components/Breadcrumb';
import { ShieldCheck, GraduationCap, Heart, ExternalLink, CheckCircle2 } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <Breadcrumb items={[{ label: 'About & Curriculum Policy' }]} />

      <div className="space-y-3">
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-nepal-teal-soft text-nepal-teal text-xs font-semibold">
          <GraduationCap className="w-4 h-4" />
          <span>Brand Mission & Quality Commitment</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-nepal-navy">
          About NEB Notes Nepal
        </h1>
        <p className="text-sm sm:text-base text-nepal-slate leading-relaxed">
          <strong>Brand Concept:</strong> Your complete study companion for Nepal&apos;s school curriculum.
          <br />
          <strong>Tagline:</strong> <em>Learn Clearly. Practice Smartly. Achieve More.</em>
        </p>
      </div>

      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-cream-200 shadow-soft space-y-6 text-xs sm:text-sm text-nepal-slate leading-relaxed">
        <section className="space-y-3">
          <h2 className="text-lg font-bold text-nepal-navy flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-nepal-teal" />
            <span>Our Educational Mission</span>
          </h2>
          <p>
            NEB Notes Nepal is engineered as a modern, accessible, and rigorous educational resource platform for students following Nepal&apos;s school curriculum from <strong>Grade 6 through Grade 12</strong>. We bridge the gap between abstract textbook theory and examination mastery by providing structured explanations, mathematical step-by-step working, and active recall study tools.
          </p>
        </section>

        <section id="sources" className="space-y-3 pt-4 border-t border-cream-200">
          <h2 className="text-lg font-bold text-nepal-navy">
            Safe, Legal & Reliable Content Provenance Policy
          </h2>
          <p>
            Our content architecture adheres strictly to copyright integrity and fair educational attribution:
          </p>
          <ul className="space-y-2 list-disc pl-5">
            <li>
              <strong>Original Pedagogy:</strong> We do not copy protected commercial guidebooks, pirated answer keys, or proprietary textbook chapters. All conceptual explanations, derivations, examples, and practice questions are independently written by our academic faculty.
            </li>
            <li>
              <strong>Official Curriculum Alignment:</strong> Learning objectives, mark distributions, and syllabus outlines are benchmarked against official public documents published by the <strong>Curriculum Development Centre (CDC)</strong> and the <strong>National Examinations Board (NEB)</strong> of Nepal.
            </li>
            <li>
              <strong>Rigorous Provenance Tracking:</strong> Every published note, solution, and assignment is cataloged with its author, reviewing specialist, last updated timestamp, license status, and public references.
            </li>
            <li>
              <strong>Direct Legitimate Linking:</strong> Where permission to republish a complete historical past examination paper is not established, we link students to the legitimate official source rather than re-hosting unauthorized files.
            </li>
          </ul>
        </section>

        <section className="space-y-3 pt-4 border-t border-cream-200">
          <h2 className="text-lg font-bold text-nepal-navy">
            Official Starting Points & Regulatory Portals
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <a
              href="https://moecdc.gov.np/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-xl bg-cream-50 hover:bg-cream-100 border border-cream-200 flex items-center justify-between text-nepal-navy font-semibold"
            >
              <span>CDC Official Portal (moecdc.gov.np)</span>
              <ExternalLink className="w-3.5 h-3.5 text-nepal-teal" />
            </a>
            <a
              href="https://neb.gov.np/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-xl bg-cream-50 hover:bg-cream-100 border border-cream-200 flex items-center justify-between text-nepal-navy font-semibold"
            >
              <span>NEB Official Portal (neb.gov.np)</span>
              <ExternalLink className="w-3.5 h-3.5 text-nepal-teal" />
            </a>
          </div>
        </section>

        <section id="privacy" className="space-y-2 pt-4 border-t border-cream-200">
          <h2 className="text-base font-bold text-nepal-navy">Privacy & Student Protection</h2>
          <p className="text-xs text-gray-500">
            We prioritize student privacy. All core study notes, solutions, and assignments are freely accessible without an account. Student study progress, flashcard recall scores, and bookmarks are stored securely on the student&apos;s device or encrypted in our database. We do not sell student data or serve predatory advertisements.
          </p>
        </section>
      </div>
    </div>
  );
}
