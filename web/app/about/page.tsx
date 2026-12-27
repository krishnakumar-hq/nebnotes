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
            Content Sources, Contributions & Review
          </h2>
          <p>
            NEB Notes Nepal is an independent learning platform with a mixed-origin resource collection. Depending on the item, materials may include original explanations or solutions, content collected or transcribed from existing textbooks and examination papers, and material that has been re-edited, adapted, reorganised, translated or supplemented. Some original wording or questions may remain in adapted resources. We do not claim that every published item was written by the platform or is owned by its operator.
          </p>
          <ul className="space-y-2 list-disc pl-5">
            <li>
              <strong>Underlying rights:</strong> Textbooks, examination papers, school and university materials, official documents, images and third-party works remain subject to the rights of their respective authors, publishers, institutions or other rights holders. Editing, formatting, compiling or adding explanations does not automatically transfer ownership of the underlying work.
            </li>
            <li>
              <strong>Original contributions:</strong> NEB Notes Nepal claims rights only in original contributions for which it actually holds the applicable rights. A resource may contain both original contributions and material derived from another source.
            </li>
            <li>
              <strong>Source labels:</strong> A third-party website hosting a file is not automatically its publisher or issuing authority. We distinguish institutional source links from third-party-hosted copies and general portal links. A homepage link or a filename containing words such as “official” is not proof that a specific paper was issued by NEB, CDC or TU.
            </li>
            <li>
              <strong>Curriculum alignment:</strong> Subject and chapter structures may be informed by published CDC, NEB and TU curriculum documents. Curriculum alignment does not mean that NEB Notes Nepal publishes official textbooks or represents the issuing institution.
            </li>
            <li>
              <strong>Editorial and teacher review:</strong> The Editorial Committee is an editorial coordination label, not a claim that every resource has been independently reviewed by a teacher. Individual authors or teacher reviewers are named only where their contribution or review is substantiated and they may appropriately be identified. Where no reviewer is named, independent teacher review is not represented.
            </li>
          </ul>
          <p>
            For full content-origin, attribution and copyright-request information, read our <a href="/terms" className="font-semibold text-nepal-teal underline">Terms and Conditions</a>. To report an incorrect source or a rights concern, contact <a href="mailto:nebnotes1@gmail.com" className="font-semibold text-nepal-teal underline">nebnotes1@gmail.com</a>.
          </p>
        </section>

        <section className="space-y-3 pt-4 border-t border-cream-200">
          <h2 className="text-lg font-bold text-nepal-navy">
            Institutional Portals (General Starting Points)
          </h2>
          <p className="text-xs text-gray-500">These are general institutional portals. They are not direct verification links for every textbook, sample question or examination paper listed elsewhere on the site.</p>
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
