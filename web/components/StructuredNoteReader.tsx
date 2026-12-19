'use client';

import React from 'react';
import { MathRenderer } from './MathRenderer';
import type { ChapterNoteSection, ChapterNoteSubsection } from '../../shared/types';

function cleanHeadingMarkdown(value: string): string {
  let text = String(value || '').trim().replace(/^#{1,6}\s+/, '').trim();
  const wrapped = text.match(/^(\*{1,3}|_{1,3})([\s\S]+?)\1$/);
  if (wrapped) text = wrapped[2].trim();
  return text;
}

function renderHeadingMarkdown(value: string): string {
  // Prevent "1. Heading" from being parsed as an ordered list inside MathRenderer.
  return cleanHeadingMarkdown(value).replace(/^(\\d+)\\.(\\s+)/, '$1\\\\.$2');
}

interface StructuredNoteReaderProps {
  sections: ChapterNoteSection[];
  topicTitle?: string;
  subtopicTitle?: string;
}

function Callout({ value }: { value: { type: string; title: string; text: string } }) {
  const tones: Record<string, string> = {
    tip: 'border-emerald-200 bg-emerald-50/70',
    warning: 'border-amber-200 bg-amber-50/70',
    info: 'border-sky-200 bg-sky-50/70',
    formula: 'border-indigo-200 bg-indigo-50/70',
  };
  return (
    <aside className={'my-5 rounded-lg border-l-4 p-4 ' + (tones[value.type] || tones.info)}>
      <h5 className="mb-1 font-semibold text-slate-900">{value.title}</h5>
      <MathRenderer content={value.text} />
    </aside>
  );
}

function Subsection({ item, depth = 0 }: { item: ChapterNoteSubsection; depth?: number }) {
  const Heading = (depth === 0 ? 'h3' : depth === 1 ? 'h4' : 'h5') as keyof JSX.IntrinsicElements;
  const headingClass = depth === 0
    ? 'text-lg sm:text-xl font-semibold text-[#263445]'
    : 'text-base sm:text-lg font-semibold text-[#344456]';
  return (
    <section className="space-y-3">
      <Heading className={headingClass}><MathRenderer inline content={renderHeadingMarkdown(item.title)} /></Heading>
      {item.content?.trim() ? <MathRenderer content={item.content} /> : null}
      {item.callout ? <Callout value={item.callout} /> : null}
      {item.subsections?.map((child, index) => (
        <Subsection key={item.title + '-' + index} item={child} depth={depth + 1} />
      ))}
    </section>
  );
}

export function StructuredNoteReader({ sections, topicTitle, subtopicTitle }: StructuredNoteReaderProps) {
  const topicAlreadyInOutline = Boolean(
    topicTitle?.trim() &&
    cleanHeadingMarkdown(sections[0]?.heading || '').toLocaleLowerCase() === cleanHeadingMarkdown(topicTitle).toLocaleLowerCase()
  );
  return (
    <div className="structured-note-reader space-y-8">
      {topicTitle && !topicAlreadyInOutline ? (
        <h2 className="text-xl sm:text-2xl font-bold text-[#1D3557]"><MathRenderer inline content={renderHeadingMarkdown(topicTitle)} /></h2>
      ) : null}
      {subtopicTitle ? <p className="text-sm font-semibold text-[#53657A]"><MathRenderer inline content={renderHeadingMarkdown(subtopicTitle)} /></p> : null}
      {sections.map((section, index) => (
        <section key={section.heading + '-' + index} className="note-section space-y-4 border-b border-slate-100 pb-7 last:border-0 last:pb-0">
          {section.heading?.trim() ? (
            <h2 className="border-b border-slate-100 pb-2 text-xl sm:text-2xl font-bold text-[#1D3557]">
              <MathRenderer inline content={renderHeadingMarkdown(section.heading)} />
            </h2>
          ) : null}
          {section.content?.trim() ? <MathRenderer content={section.content} /> : null}
          {section.callout ? <Callout value={section.callout} /> : null}
          {section.subsections?.map((child, childIndex) => (
            <Subsection key={section.heading + '-' + childIndex} item={child} />
          ))}
        </section>
      ))}
    </div>
  );
}