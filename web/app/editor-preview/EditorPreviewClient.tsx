'use client';

import React, { Suspense, useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { MathRenderer } from '../../components/MathRenderer';
import { StructuredNoteReader } from '../../components/StructuredNoteReader';
import type { ChapterNoteSection, ChapterNoteSubsection } from '../../../shared/types';

type PreviewQuestion = {
  number?: string; qNumber?: number; marks?: number; question: string;
  fullSolution?: string; workingNotes?: string[]; finalResult?: string;
  answerHint?: string; orAlternative?: { question: string; fullSolution?: string };
};
type PreviewFields = {
  instructions?: string; subQuestions?: PreviewQuestion[];
  sections?: Array<{ sectionName: string; instructions?: string; totalMarks?: number; questions: PreviewQuestion[] }>;
  questions?: Array<Record<string, unknown> & { question?: string }>;
  options?: Array<{ key?: string; text?: string } | string> | Record<string, string>;
  questionText?: string;
  correctOptionKey?: string;
  mcqExplanation?: string;
  marks?: number;
  difficulty?: string;
  attachments?: Array<{ label?: string; url: string; fileType?: string }>;
  image?: string;
  attachmentUrl?: string;
  officialPortals?: Array<{ name: string; url: string; description?: string }>;
  [key: string]: unknown;
};
type PreviewDraft = {
  id: string; contentType: string; title: string; summary?: string; question?: string;
  body: string; context?: Record<string, unknown>; fields?: PreviewFields;
};

function parseOutline(markdown: string, documentTitle = ''): ChapterNoteSection[] {
  type OutlineNode = { level: number; title: string; content: string[]; children: OutlineNode[] };
  const roots: OutlineNode[] = [], stack: OutlineNode[] = [], preamble: string[] = [];
  let fence = '', skippedDocumentTitle = false;
  const cleanTitle = (value: string) => value.replace(/^#{1,6}\s+/, '').replace(/^\*\*|\*\*$/g, '').trim().toLocaleLowerCase();
  const boldLevel = (title: string) => {
    const hierarchy = title.match(/^(\d+(?:\.\d+)+)\s+/);
    if (hierarchy) return Math.min(6, hierarchy[1].split('.').length);
    if (/^\d+[.)]\s+/.test(title)) {
      const dottedParent = [...stack].reverse().find(node => /^\d+(?:\.\d+)+\s+/.test(node.title));
      return Math.min(6, (dottedParent?.level ?? stack[stack.length - 1]?.level ?? 1) + 1);
    }
    if (/^[A-Z]\.\s+/.test(title)) {
      const numberedParent = [...stack].reverse().find(node => /^\d+[.)]\s+/.test(node.title));
      const dottedParent = [...stack].reverse().find(node => /^\d+(?:\.\d+)+\s+/.test(node.title));
      return Math.min(6, (numberedParent?.level ?? dottedParent?.level ?? stack[stack.length - 1]?.level ?? 2) + 1);
    }
    return 3;
  };
  for (const line of markdown.split(/\r?\n/)) {
    const fenceMatch = line.match(/^\s*(\x60{3,}|~{3,})/);
    if (fenceMatch) {
      if (!fence) fence = fenceMatch[1].slice(0, 3);
      else if (fenceMatch[1].startsWith(fence)) fence = '';
      (stack[stack.length - 1]?.content ?? preamble).push(line);
      continue;
    }
    const trimmed = line.trim();
    if (!fence && !skippedDocumentTitle && !roots.length && !preamble.length && documentTitle &&
        cleanTitle(trimmed) === cleanTitle(documentTitle)) {
      skippedDocumentTitle = true;
      continue;
    }
    const markdownMatch = fence ? null : line.match(/^(#{1,6})\s+(.+?)\s*$/);
    const boldMatch = fence ? null : trimmed.match(/^\*\*(.+?)\*\*$/);
    let level = 0;
    let title = '';
    if (markdownMatch) {
      level = markdownMatch[1].length;
      title = markdownMatch[2];
      if (level === 1 && !skippedDocumentTitle && !roots.length && !preamble.length) {
        skippedDocumentTitle = true;
        continue;
      }
    } else if (boldMatch) {
      title = boldMatch[1].trim();
      level = boldLevel(title);
    } else if (!fence && /^Introduction$/i.test(trimmed) && !roots.length && !stack.length) {
      title = trimmed;
      level = 2;
    }
    if (!level) {
      (stack[stack.length - 1]?.content ?? preamble).push(line);
      continue;
    }
    const node: OutlineNode = { level, title, content: [], children: [] };
    while (stack.length && stack[stack.length - 1].level >= level) stack.pop();
    if (stack.length) stack[stack.length - 1].children.push(node);
    else roots.push(node);
    stack.push(node);
  }
  const child = (node: OutlineNode): ChapterNoteSubsection => ({
    title: node.title, content: node.content.join('\n').trim(),
    ...(node.children.length ? { subsections: node.children.map(child) } : {}),
  });
  const root = (node: OutlineNode): ChapterNoteSection => ({
    heading: node.title, content: node.content.join('\n').trim(),
    ...(node.children.length ? { subsections: node.children.map(child) } : {}),
  });
  if (preamble.join('\n').trim()) roots.unshift({ level: 2, title: 'Introduction', content: preamble, children: [] });
  if (!roots.length) roots.push({ level: 2, title: 'Study Notes', content: [markdown], children: [] });
  return roots.map(root);
}

function RenderAttachments({ attachments, attachmentUrl, body = '' }: { attachments?: PreviewFields['attachments']; attachmentUrl?: string; body?: string }) {
  const combined = [...(attachments || [])];
  if (attachmentUrl && !combined.some(item => item.url === attachmentUrl)) combined.push({ label: 'Notice attachment (PDF)', url: attachmentUrl, fileType: 'application/pdf' });
  if (!combined.length) return null;
  const inlinePdfPaths = new Set(Array.from(body.matchAll(/@\[(?:pdf)\]\((\/documents\/[A-Za-z0-9._/-]+\.pdf)/gi), match => match[1]));
  const safe = combined.filter(item => (/^\/(?:documents|images|videos)\/[A-Za-z0-9._/-]+$/.test(item.url) || /^\/api\/media\/school\/[A-Za-z0-9._/-]+$/.test(item.url)) && !item.url.includes('..') && !item.url.includes('//') && !inlinePdfPaths.has(item.url));
  if (!safe.length) return null;
  return <section className="my-6 space-y-4" aria-label="Attached learning resources">
    {safe.map((item,index) => /\.pdf$/i.test(item.url)
      ? <MathRenderer key={item.url+index} content={`@[pdf](${item.url}|${item.label || 'PDF document'})`} />
      : <div key={item.url+index} className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4">
          <div><p className="font-semibold text-slate-900">{item.label || 'Learning resource'}</p><p className="text-xs text-slate-500">{item.fileType || 'Attached file'}</p></div>
          <a href={item.url} target="_blank" rel="noopener noreferrer" download={/\.pptx$/i.test(item.url)} className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-800">{/\.pptx$/i.test(item.url) ? 'Download slides' : 'Open attachment'}</a>
        </div>)}
  </section>;
}

function RenderAssignment({ fields }: { fields: PreviewFields }) {
  const items = fields.subQuestions || [];
  return <div className="space-y-5">
    {fields.instructions ? <MathRenderer content={fields.instructions} /> : null}
    {items.map((item,index) => <section key={item.number || index} className="space-y-2 border-b border-slate-100 pb-4 last:border-0">
      <div className="flex items-start justify-between gap-3">
        <h3 className="font-semibold text-slate-900">{item.number || ('Question ' + (index+1))}</h3>
        {item.marks ? <span className="shrink-0 text-sm text-slate-500">[{item.marks} marks]</span> : null}
      </div>
      <MathRenderer content={item.question} />
      {item.fullSolution ? <div className="rounded-lg bg-slate-50 p-3"><p className="mb-1 text-xs font-semibold uppercase text-slate-500">Solution</p><MathRenderer content={item.fullSolution} /></div> : null}
      {item.workingNotes?.length ? <ul className="list-disc pl-6 text-sm text-slate-700">{item.workingNotes.map((note,i)=><li key={i}><MathRenderer content={note} /></li>)}</ul> : null}
      {item.finalResult ? <p className="font-semibold text-slate-900"><MathRenderer content={item.finalResult} /></p> : null}
    </section>)}
  </div>;
}

function RenderModelPaper({ fields }: { fields: PreviewFields }) {
  const sections = fields.sections || [];
  return <div className="space-y-7">
    {sections.map((section,index)=><section key={section.sectionName+index} className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-2">
        <h2 className="text-lg font-bold text-slate-900">{section.sectionName}</h2>
        {section.totalMarks ? <span className="text-sm text-slate-500">{section.totalMarks} marks</span> : null}
      </div>
      {section.instructions ? <MathRenderer content={section.instructions} /> : null}
      {(section.questions || []).map((question,qIndex)=><div key={question.qNumber || qIndex} className="space-y-2">
        <div className="flex items-start justify-between gap-3">
          <p className="font-semibold text-slate-900">{question.qNumber || qIndex+1}. <MathRenderer content={question.question} /></p>
          {question.marks ? <span className="shrink-0 text-sm text-slate-500">[{question.marks}]</span> : null}
        </div>
        {question.answerHint ? <MathRenderer content={question.answerHint} /> : null}
        {question.fullSolution ? <div className="rounded-lg bg-slate-50 p-3"><p className="mb-1 text-xs font-semibold uppercase text-slate-500">Solution</p><MathRenderer content={question.fullSolution} /></div> : null}
        {question.orAlternative ? <div className="rounded-md border-l-2 border-amber-400 pl-3"><p className="text-xs font-semibold uppercase text-amber-700">OR</p><MathRenderer content={question.orAlternative.question} /></div> : null}
      </div>)}
    </section>)}
  </div>;
}

function RenderBachelorQuestions({ questions }: { questions?: PreviewFields['questions'] }) {
  if (!questions?.length) return null;
  return <section className="my-6 space-y-4">
    <h2 className="text-lg font-bold text-slate-900">Questions and Worked Material</h2>
    {questions.map((item,index)=>{
      const isMcq = item.type === 'mcq' || (Array.isArray(item.options) && item.options.length > 0);
      if (isMcq) {
        const correctIdx = typeof item.correctIndex === 'number' ? item.correctIndex : Number(item.correctIndex);
        const derivedKey = typeof item.correctOptionKey === 'string' && item.correctOptionKey.trim()
          ? item.correctOptionKey.trim().toUpperCase()
          : (Number.isInteger(correctIdx) && correctIdx >= 0 && correctIdx < 4 ? 'ABCD'[correctIdx] : '');
        const mcqFields: PreviewFields = {
          options: item.options as PreviewFields['options'],
          correctOptionKey: derivedKey,
          mcqExplanation: String(item.mcqExplanation || item.answer || item.explanation || ''),
          marks: typeof item.marks === 'number' ? item.marks : 1,
          difficulty: typeof item.difficulty === 'string' ? item.difficulty : 'medium',
        };
        return <div key={String(item.id || index)} className="border-b border-slate-100 pb-4 last:border-0">
          <RenderMcqPreview
            question={String(item.question || item.questionText || '')}
            fields={mcqFields}
            questionNumber={typeof item.questionNumber === 'number' ? item.questionNumber : index + 1}
          />
        </div>;
      }
      return <div key={String(item.id || index)} className="space-y-2 border-b border-slate-100 pb-4">
        {item.question ? <MathRenderer content={item.question} /> : null}
        {typeof item.answer === 'string' ? <MathRenderer content={item.answer} /> : null}
      </div>;
    })}
  </section>;
}

function RenderMcqPreview({ question, fields, questionNumber }: { question: string; fields: PreviewFields; questionNumber?: number }) {
  const radioName = React.useId();
  const [selected, setSelected] = useState('');
  const [checked, setChecked] = useState(false);
  const rawOptions = fields.options as Array<{ key?: string; text?: string } | string> | Record<string, string> | undefined;
  const options = Array.isArray(rawOptions)
    ? rawOptions.map((option, index) => ({
        key: typeof option === 'string' ? String.fromCharCode(65 + index) : String(option.key || String.fromCharCode(65 + index)),
        text: typeof option === 'string' ? option : String(option.text || ''),
      }))
    : rawOptions && typeof rawOptions === 'object'
      ? ['A', 'B', 'C', 'D'].map(key => ({ key, text: String((rawOptions as Record<string, string>)[key] || '') }))
      : [];
  const correctKey = String(fields.correctOptionKey || '').trim().toUpperCase();
  const correctOption = options.find((option, index) => option.key.toUpperCase() === correctKey || String(index) === correctKey);
  const answerConfigured = Boolean(correctOption && correctOption.text.trim());
  const isCorrect = checked && answerConfigured && selected === correctOption?.key;
  const explanation = typeof fields.mcqExplanation === 'string' ? fields.mcqExplanation : '';

  return <section className="my-5 space-y-4" aria-label="Student multiple-choice preview">
    <div className="flex flex-wrap items-center justify-between gap-2">
      <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">
        {questionNumber ? `Question ${questionNumber} · Multiple-choice` : 'Multiple-choice question'}
      </span>
      <span className="text-xs font-medium text-slate-500">{Number(fields.marks) > 0 ? fields.marks : 1} mark · {String(fields.difficulty || 'medium')} difficulty</span>
    </div>
    <h2 className="text-lg font-semibold leading-7 text-slate-900"><MathRenderer content={question} /></h2>
    <fieldset className="space-y-2">
      <legend className="sr-only">Choose one answer</legend>
      {options.map(option => <label key={option.key} className={'flex cursor-pointer items-start gap-3 rounded-xl border p-3 text-sm transition-colors ' + (selected === option.key ? 'border-emerald-700 bg-emerald-50' : 'border-slate-200 bg-white hover:bg-slate-50')}>
        <input type="radio" name={radioName} value={option.key} checked={selected === option.key}
          onChange={() => { setSelected(option.key); setChecked(false); }} className="mt-1 accent-emerald-700" />
        <span className="font-semibold text-slate-600">{option.key}.</span>
        <span className="min-w-0 text-slate-800"><MathRenderer content={option.text || '(Option text missing)'} /></span>
      </label>)}
    </fieldset>
    <div className="flex flex-wrap items-center gap-2">
      <button type="button" disabled={!selected} onClick={() => setChecked(true)} className="rounded-lg bg-emerald-800 px-4 py-2 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-40">Check answer</button>
      {checked ? <button type="button" onClick={() => { setSelected(''); setChecked(false); }} className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700">Try again</button> : null}
    </div>
    {checked ? <div aria-live="polite" className={'rounded-xl border p-4 text-sm ' + (answerConfigured ? (isCorrect ? 'border-emerald-200 bg-emerald-50 text-emerald-950' : 'border-amber-200 bg-amber-50 text-amber-950') : 'border-amber-200 bg-amber-50 text-amber-950')}>
      <p className="font-semibold">{!answerConfigured ? 'Answer key missing — editorial review required.' : isCorrect ? 'Correct answer.' : 'Not quite. Correct option: ' + correctOption?.key + '.'}</p>
      {explanation ? <div className="mt-2"><MathRenderer content={explanation} /></div> : null}
    </div> : <p className="text-xs text-slate-500">Choose an option and check your answer. Feedback and explanation stay hidden until you submit.</p>}
  </section>;
}

function PreviewBody() {
  const params = useSearchParams(), id = params.get('id') || '';
  const [draft,setDraft]=useState<PreviewDraft|null>(null),[error,setError]=useState(''),[loading,setLoading]=useState(true);
  const [viewport, setViewport] = useState<'desktop' | 'mobile'>('desktop');
  useEffect(() => {
    if (!/^[a-f0-9]{32}$/.test(id)) { setError('The local preview ID is invalid.'); setLoading(false); return; }
    let active = true;
    fetch('/__editor-preview/' + id + '.json',{cache:'no-store'})
      .then(response=>{if(!response.ok)throw new Error('The local preview draft could not be found.');return response.json();})
      .then(data=>{if(active)setDraft(data as PreviewDraft);})
      .catch(reason=>{if(active)setError(reason instanceof Error?reason.message:'Preview failed.');})
      .finally(()=>{if(active)setLoading(false);});
    return ()=>{active=false;};
  },[id]);
  if(loading)return <div className="mx-auto max-w-5xl p-8 text-slate-600">Loading local preview…</div>;
  if(error||!draft)return <div className="mx-auto max-w-5xl p-8 text-red-700">{error||'Preview unavailable.'}</div>;
  const context=draft.context||{},fields=draft.fields||{};
  const isNote=draft.contentType==='school-notes',isAssignment=draft.contentType==='school-assignment';
  const isModelPaper=draft.contentType==='school-model-paper',isBachelor=draft.contentType==='bachelor-resource';
  const isMcq=draft.contentType==='school-mcq-draft' || draft.contentType==='school-mcq';
  const sections=isNote?parseOutline(draft.body||'',draft.title||''):[];
  return <div className={`mx-auto px-4 py-8 transition-all ${viewport === 'mobile' ? 'max-w-[410px]' : 'max-w-5xl sm:px-8'}`}>
    <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-sm text-amber-900">
      <span>Local preview only. This content has not been published.</span>
      <div className="inline-flex rounded-lg border border-amber-300 bg-white p-0.5 text-xs font-semibold">
        <button type="button" onClick={() => setViewport('desktop')} className={`rounded-md px-2.5 py-1 ${viewport === 'desktop' ? 'bg-[#176B3A] text-white' : 'text-slate-700'}`}>Desktop</button>
        <button type="button" onClick={() => setViewport('mobile')} className={`rounded-md px-2.5 py-1 ${viewport === 'mobile' ? 'bg-[#176B3A] text-white' : 'text-slate-700'}`}>Mobile</button>
      </div>
    </div>
    <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
      <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">{String(context.label||context.programme||'NEB Notes Nepal')}</p>
      <h1 className="mb-3 text-2xl font-bold text-slate-900 sm:text-3xl">{draft.title}</h1>
      {draft.summary?<p className="mb-6 text-slate-600">{draft.summary}</p>:null}
      {typeof fields.image === 'string' && /^\/(?:notices|images\/editor-content)\/[A-Za-z0-9._/-]+$/.test(fields.image) && !fields.image.includes('..') && !fields.image.includes('//') ? (
        <figure className="my-5 overflow-hidden rounded-xl border border-slate-200 bg-slate-50 p-2">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={fields.image} alt={draft.title + ' poster'} className="mx-auto block max-h-[560px] w-full object-contain" />
        </figure>
      ) : null}
      {isNote?<StructuredNoteReader sections={sections} topicTitle={typeof context.topicTitle==='string'?context.topicTitle:undefined} subtopicTitle={typeof context.subtopicTitle==='string'?context.subtopicTitle:undefined}/>:null}
      {isAssignment?<RenderAssignment fields={fields}/>:null}
      {isModelPaper?<RenderModelPaper fields={fields}/>:null}
      {isMcq?<RenderMcqPreview question={draft.question || String(fields.questionText || '')} fields={fields}/>:null}
      {!isNote&&!isAssignment&&!isModelPaper&&!isMcq?<div className="space-y-4">
        {draft.question?<h2 className="text-lg font-semibold text-slate-900"><MathRenderer content={draft.question}/></h2>:null}
        <MathRenderer content={draft.body||''}/>
      </div>:null}
      {isBachelor?<RenderBachelorQuestions questions={fields.questions}/>:null}
      <RenderAttachments attachments={fields.attachments} body={draft.body} attachmentUrl={typeof fields.attachmentUrl === 'string' && !draft.body?.includes('@[pdf](' + fields.attachmentUrl) ? fields.attachmentUrl : undefined}/>
    </article>
  </div>;
}

export default function EditorPreviewPage() {
  return <Suspense fallback={<div className="mx-auto max-w-5xl p-8 text-slate-600">Opening preview…</div>}>
    <PreviewBody/>
  </Suspense>;
}
