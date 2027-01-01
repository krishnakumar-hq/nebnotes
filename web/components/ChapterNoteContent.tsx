'use client';

import React from 'react';
import type { ChapterNote } from '../../shared/types';
import { MathRenderer } from './MathRenderer';

function headingId(value: string): string {
  return value.toLowerCase().normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '') || 'topic';
}

function StructuredSections({ note }: { note: ChapterNote }) {
  const sections = Array.isArray(note.sections) ? note.sections : [];
  if (!sections.length) return null;

  return (
    <div className="chapter-note-sections space-y-7">
      {sections.map((section, index) => (
        <section
          key={`${section.heading}-${index}`}
          id={headingId(section.heading)}
          className="scroll-mt-28 space-y-3"
        >
          <h2 className="text-xl sm:text-2xl font-bold text-[#1D1D1F]">
            <MathRenderer content={section.heading} inline />
          </h2>
          {section.content?.trim() ? (
            <div className="prose prose-slate max-w-none">
              <MathRenderer content={section.content} />
            </div>
          ) : null}
          {section.callout ? (
            <aside className="lesson-content-callout rounded-xl border border-[#D8E4DA] bg-[#F5F9F5] p-4">
              <p className="font-semibold text-[#176B36]">{section.callout.title}</p>
              <MathRenderer content={section.callout.text} />
            </aside>
          ) : null}
          {section.subsections?.length ? (
            <div className="space-y-5 border-l-2 border-[#E5E5EA] pl-4 sm:pl-5">
              {section.subsections.map((subsection, subIndex) => (
                <section
                  key={`${subsection.title}-${subIndex}`}
                  id={headingId(`${section.heading}-${subsection.title}`)}
                  className="scroll-mt-28 space-y-2"
                >
                  <h3 className="text-lg sm:text-xl font-semibold text-[#333336]">
                    <MathRenderer content={subsection.title} inline />
                  </h3>
                  <div className="prose prose-slate max-w-none">
                    <MathRenderer content={subsection.content} />
                  </div>
                </section>
              ))}
            </div>
          ) : null}
        </section>
      ))}
    </div>
  );
}

/**
 * Render one student-facing chapter representation.
 * Generated notes retain raw Markdown and a structured tree; the tree is
 * authoritative for non-prescribed study notes so the same text is not shown twice.
 * Prescribed reading remains visible, followed by distinct structured explanations.
 */
export function ChapterNoteContent({ note }: { note: ChapterNote }) {
  const sections = Array.isArray(note.sections) ? note.sections : [];

  if (note.isPrescribedText === true) {
    return (
      <div className="chapter-note-content space-y-7">
        {note.lessonText?.trim() ? (
          <div className="chapter-prescribed-text">
            <MathRenderer content={note.lessonText} />
          </div>
        ) : null}
        <StructuredSections note={note} />
      </div>
    );
  }

  if (sections.length > 0) {
    return <StructuredSections note={note} />;
  }

  if (note.lessonText?.trim()) {
    return <div className="chapter-note-content"><MathRenderer content={note.lessonText} /></div>;
  }
  return null;
}
