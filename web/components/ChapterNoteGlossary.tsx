'use client';

import React, { useMemo } from 'react';
import type { ChapterNote } from '../../shared/types';
import { extractAbbreviationsFromText, mergeGlossaryTerms } from '../../shared/lib/abbreviations';
import { AbbreviationPanel } from './AbbreviationPanel';

function collectSectionText(sections: ChapterNote['sections']): string[] {
  const output: string[] = [];
  const visit = (items: any[]) => {
    for (const section of items || []) {
      output.push(String(section.heading || ''), String(section.content || ''));
      visit(Array.isArray(section.subsections) ? section.subsections : []);
    }
  };
  visit(sections || []);
  return output;
}

export function ChapterNoteGlossary({ note }: { note: ChapterNote }) {
  const entries = useMemo(() => {
    const saved = [
      ...(note.definitions || []).map((item) => ({
        term: item.term,
        definition: item.definition,
        nepaliTerm: item.nepaliTerm,
      })),
      ...(note.keyGlossary || []).map((item) => ({
        term: item.term,
        definition: item.definition,
      })),
    ];

    const authoredText = [
      note.introduction,
      note.summary,
      note.lessonText,
      ...collectSectionText(note.sections || []),
    ].filter(Boolean).join('\n');

    return mergeGlossaryTerms([
      ...saved,
      ...extractAbbreviationsFromText(authoredText),
    ]);
  }, [note]);

  return (
    <AbbreviationPanel
      entries={entries}
      title="Definitions and abbreviations in this lesson"
      description="This reference list brings together terms and full forms already explained in the lesson content."
    />
  );
}
