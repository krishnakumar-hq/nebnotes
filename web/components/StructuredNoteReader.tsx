'use client';

import React from 'react';
import { MathRenderer } from './MathRenderer';
import type { ChapterNoteSection, ChapterNoteSubsection } from '../../shared/types';

interface StructuredNoteReaderProps {
  sections: ChapterNoteSection[];
  topicTitle?: string;
  subtopicTitle?: string;
}

function Callout({ value }: { value: { type: string; title: string; text: string } }) {
  const tones: Record<string, string> = {
    tip: 'border-emerald-300 bg-emerald-50',
    warning: 'border-amber-300 bg-amber-50',
    info: 'border-sky-300 bg-sky-50',
    formula: 'border-indigo-300 bg-indigo-50',
  };
  return (
    <aside className={`my-4 rounded-xl border-l-4 p-4 ${tones[value.type] || tones.info}`}>
      <h5 className="mb-1 font-semibold text-slate-900">{value.title}</h5>
      <MathRenderer content={value.text} />
    </aside>
  );
}

function Subsection({
  item,
  depth = 0,
  path,
}: {
  item: ChapterNoteSubsection;
  depth?: number;
  path: string;
}) {
  const headingClass = depth === 0
    ? 'text-base sm:text-lg font-bold text-[#243B53]'
    : 'text-sm sm:text-base font-semibold text-[#334E68]';
  const Heading = (depth === 0 ? 'h3' : depth === 1 ? 'h4' : 'h5') as keyof JSX.IntrinsicElements;
  return (
    <section key={path} className="space-y-2">
      <Heading className={headingClass}>{item.title}</Heading>
      {item.content?.trim() ? <MathRenderer content={item.content} /> : null}
      {item.callout ? <Callout value={item.callout} /> : null}
      {item.subsections?.map((child, index) => (
        <div key={`${path}-${index}`} className="ml-2 border-l border-slate-200 pl-3 sm:ml-4 sm:pl-4">
          <Subsection item={child} depth={depth + 1} path={`${path}-${index}`} />
        </div>
      ))}
    </section>
  );
}

export function StructuredNoteReader({ sections, topicTitle, subtopicTitle }: StructuredNoteReaderProps) {
  const topicAlreadyInOutline = Boolean(topicTitle?.trim() && sections[0]?.heading?.trim().toLocaleLowerCase() === topicTitle.trim().toLocaleLowerCase());
  return (
    <div className="space-y-7">
      {topicTitle && !topicAlreadyInOutline ? <h2 className="text-xl sm:text-2xl font-bold text-[#1D3557]">{topicTitle}</h2> : null}
      {subtopicTitle ? <p className="text-sm font-semibold text-[#53657A]">{subtopicTitle}</p> : null}
      {sections.map((section, index) => (
        <section key={`${section.heading}-${index}`} className="space-y-3">
          {section.heading?.trim() ? (
            <h2 className="border-b border-slate-200 pb-2 text-lg font-bold text-[#1D3557] sm:text-xl">
              {section.heading}
            </h2>
          ) : null}
          {section.content?.trim() ? <MathRenderer content={section.content} /> : null}
          {section.callout ? <Callout value={section.callout} /> : null}
          {section.subsections?.map((child, childIndex) => (
            <div key={`${index}-${childIndex}`} className="ml-1 border-l-2 border-slate-200 pl-3 sm:ml-2 sm:pl-4">
              <Subsection item={child} path={`${index}-${childIndex}`} />
            </div>
          ))}
        </section>
      ))}
    </div>
  );
}
