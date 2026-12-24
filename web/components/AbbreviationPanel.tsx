'use client';

import React from 'react';
import { MathRenderer } from './MathRenderer';
import { isAbbreviationTerm, mergeGlossaryTerms, type GlossaryTerm } from '../../shared/lib/abbreviations';

interface AbbreviationPanelProps {
  entries: readonly GlossaryTerm[];
  title?: string;
  description?: string;
}

export function AbbreviationPanel({
  entries,
  title = 'Key terms and abbreviations',
  description = 'Full forms and definitions already included in this lesson.',
}: AbbreviationPanelProps) {
  const items = mergeGlossaryTerms(entries);
  if (!items.length) return null;

  return (
    <section
      aria-labelledby="lesson-glossary-heading"
      className="lesson-glossary-panel my-8 rounded-2xl border border-[#DCE5F0] bg-[#F8FAFD] p-5 sm:p-7"
    >
      <div className="mb-4">
        <h2 id="lesson-glossary-heading" className="text-lg sm:text-xl font-bold text-[#1D3557]">
          {title}
        </h2>
        <p className="mt-1 text-sm leading-relaxed text-[#596A7E]">{description}</p>
      </div>

      <dl className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {items.map((item) => (
          <div
            key={item.term + '-' + item.definition}
            className="lesson-glossary-entry rounded-xl border border-[#E4EAF2] bg-white p-4"
          >
            <dt className="flex flex-wrap items-center gap-2 font-semibold text-[#1D3557]">
              <span>{item.term}</span>
              <span className="lesson-glossary-badge rounded-full bg-[#EEF3F9] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-[#52657B]">
                {isAbbreviationTerm(item.term) ? 'Abbreviation' : 'Key term'}
              </span>
            </dt>
            <dd className="mt-2 text-sm leading-relaxed text-[#334155]">
              <MathRenderer content={item.definition} />
            </dd>
            {item.nepaliTerm ? (
              <dd className="mt-1 text-sm text-[#64748B]">{item.nepaliTerm}</dd>
            ) : null}
          </div>
        ))}
      </dl>
    </section>
  );
}
