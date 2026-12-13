'use client';

import React, { Suspense, useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { MathRenderer } from '../../components/MathRenderer';
import { StructuredNoteReader } from '../../components/StructuredNoteReader';
import type { ChapterNoteSection, ChapterNoteSubsection } from '../../../shared/types';

type PreviewDraft = {
  id: string;
  contentType: string;
  title: string;
  summary?: string;
  question?: string;
  body: string;
  context?: Record<string, unknown>;
};

type OutlineNode = {
  level: number;
  title: string;
  content: string[];
  children: OutlineNode[];
};

function parseOutline(markdown: string): ChapterNoteSection[] {
  const roots: OutlineNode[] = [];
  const stack: OutlineNode[] = [];
  const preamble: string[] = [];
  let fence = '';
  let skippedDocumentTitle = false;

  for (const line of markdown.split(/\r?\n/)) {
    const fenceMatch = line.match(/^\s*(\x60{3,}|~{3,})/);
    if (fenceMatch) {
      if (!fence) fence = fenceMatch[1].slice(0, 3);
      else if (fenceMatch[1].startsWith(fence)) fence = '';
      (stack[stack.length - 1]?.content ?? preamble).push(line);
      continue;
    }
    const match = fence ? null : line.match(/^(#{1,6})\s+(.+?)\s*$/);
    if (!match) {
      (stack[stack.length - 1]?.content ?? preamble).push(line);
      continue;
    }
    const level = match[1].length;
    if (level === 1 && !skippedDocumentTitle) {
      skippedDocumentTitle = true;
      continue;
    }
    const node: OutlineNode = { level, title: match[2], content: [], children: [] };
    while (stack.length && stack[stack.length - 1].level >= level) stack.pop();
    if (stack.length) stack[stack.length - 1].children.push(node);
    else roots.push(node);
    stack.push(node);
  }

  const cleanChild = (node: OutlineNode): ChapterNoteSubsection => ({
    title: node.title,
    content: node.content.join('\n').trim(),
    ...(node.children.length ? { subsections: node.children.map(cleanChild) } : {}),
  });
  const cleanRoot = (node: OutlineNode): ChapterNoteSection => ({
    heading: node.title,
    content: node.content.join('\n').trim(),
    ...(node.children.length ? { subsections: node.children.map(cleanChild) } : {}),
  });

  if (preamble.join('\n').trim()) {
    roots.unshift({ level: 2, title: 'Introduction', content: preamble, children: [] });
  }
  if (!roots.length) {
    roots.push({ level: 2, title: 'Study Notes', content: [markdown], children: [] });
  }
  return roots.map(cleanRoot);
}

function PreviewBody() {
  const params = useSearchParams();
  const id = params.get('id') || '';
  const [draft, setDraft] = useState<PreviewDraft | null>(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!/^[a-f0-9]{32}$/.test(id)) {
      setError('The local preview ID is invalid.');
      setLoading(false);
      return;
    }
    let active = true;
    fetch('/__editor-preview/' + id + '.json', { cache: 'no-store' })
      .then(response => {
        if (!response.ok) throw new Error('The local preview draft could not be found.');
        return response.json();
      })
      .then(data => { if (active) setDraft(data as PreviewDraft); })
      .catch(reason => { if (active) setError(reason instanceof Error ? reason.message : 'Preview failed.'); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [id]);

  if (loading) return <main className="mx-auto max-w-5xl p-8 text-slate-600">Loading local preview…</main>;
  if (error || !draft) return <main className="mx-auto max-w-5xl p-8 text-red-700">{error || 'Preview unavailable.'}</main>;

  const context = draft.context || {};
  const isNote = draft.contentType === 'school-notes';
  const sections = isNote ? parseOutline(draft.body || '') : [];

  return (
    <main className="mx-auto max-w-5xl px-4 py-8 sm:px-8">
      <div className="mb-6 rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-sm text-amber-900">
        Local preview only. This content has not been published.
      </div>
      <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
        <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
          {String(context.label || context.programme || 'NEB Notes Nepal')}
        </p>
        <h1 className="mb-3 text-2xl font-bold text-slate-900 sm:text-3xl">{draft.title}</h1>
        {draft.summary ? <p className="mb-6 text-slate-600">{draft.summary}</p> : null}
        {isNote ? (
          <StructuredNoteReader
            sections={sections}
            topicTitle={typeof context.topicTitle === 'string' ? context.topicTitle : undefined}
            subtopicTitle={typeof context.subtopicTitle === 'string' ? context.subtopicTitle : undefined}
          />
        ) : (
          <div className="space-y-4">
            {draft.question ? <h2 className="text-lg font-semibold text-slate-900"><MathRenderer content={draft.question} /></h2> : null}
            <MathRenderer content={draft.body || ''} />
          </div>
        )}
      </article>
    </main>
  );
}

export default function EditorPreviewPage() {
  return (
    <Suspense fallback={<main className="mx-auto max-w-5xl p-8 text-slate-600">Opening preview…</main>}>
      <PreviewBody />
    </Suspense>
  );
}
