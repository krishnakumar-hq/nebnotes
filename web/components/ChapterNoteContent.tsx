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

export function ChapterNoteContent({ note }: { note: ChapterNote }) {
  const sections = Array.isArray(note.sections) ? note.sections : [];
  const useStructuredTree = sections.length > 0 && note.isPrescribedText !== true;

  if (useStructuredTree) {
    return (
      <div className="chapter-note-content space-y-7">
        {sections.map((section, index) => (
          <section
            key={section.heading + "-" + index}
            id={headingId(section.heading)}
            className="scroll-mt-28 space-y-3"
          >
            <h2 className="text-xl sm:text-2xl font-bold text-[#1D1D1F]">
              <MathRenderer content={section.heading} inline />
            </h2>
            {section.content && section.content.trim() ? (
              <div className="prose prose-slate max-w-none">
                <MathRenderer content={section.content} />
              </div>
            ) : null}
            {section.callout ? (
              <aside className="rounded-xl border border-[#D8E4DA] bg-[#F5F9F5] p-4">
                <p className="font-semibold text-[#176B36]">{section.callout.title}</p>
                <MathRenderer content={section.callout.text} />
              </aside>
            ) : null}
            {section.subsections && section.subsections.length ? (
              <div className="space-y-5 border-l-2 border-[#E5E5EA] pl-4 sm:pl-5">
                {section.subsections.map((subsection, subIndex) => (
                  <section
                    key={subsection.title + "-" + subIndex}
                    id={headingId(section.heading + "-" + subsection.title)}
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

  if (note.lessonText && note.lessonText.trim()) {
    return <div className="chapter-note-content"><MathRenderer content={note.lessonText} /></div>;
  }
  if (sections.length) {
    return (
      <div className="chapter-note-content space-y-6">
        {sections.map((section, index) => (
          <section key={section.heading + "-" + index} className="space-y-2">
            <h2 className="text-xl font-bold"><MathRenderer content={section.heading} inline /></h2>
            <MathRenderer content={section.content} />
            {section.subsections && section.subsections.map((subsection, subIndex) => (
              <div key={subsection.title + "-" + subIndex} className="pl-4">
                <h3 className="text-lg font-semibold">{subsection.title}</h3>
                <MathRenderer content={subsection.content} />
              </div>
            ))}
          </section>
        ))}
      </div>
    );
  }
  return null;
}
