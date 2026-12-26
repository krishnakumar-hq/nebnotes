'use client';

import { useCallback, useEffect, useMemo, useState, type ComponentType, type ReactNode } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import type { User } from 'firebase/auth';
import {
  Activity, ArrowUp, ArrowDown, BookOpen, Boxes, CalendarDays, CheckCircle2,
  ChevronRight, Code2, Copy, FileText, GraduationCap,
  ImagePlus, Library, LockKeyhole, Newspaper, RefreshCw, Save, Search, ShieldCheck,
  Sparkles, Upload, Plus, Trash2, FileQuestion, HardDrive,
} from 'lucide-react';
import { useAuth } from '../../lib/authContext';
import { GRADES, SUBJECTS, CHAPTERS } from '../../../shared/data/curriculum';
import type { ManagedContentAttachment, ManagedContentBlock, ManagedContentType, ManagedSiteContent, ManagedVisualBlockSnapshot, ManagedVisualBlockType } from '../../../shared/data/managedSiteContent';
import { MathRenderer } from '../MathRenderer';
import { StudentPreviewFrame } from './StudentPreviewFrame';
import { ALL_BACHELOR_COURSES } from '../../../shared/data/bachelors';
import { SchoolContentManager } from './SchoolContentManager';
import { UnifiedContentLibrary } from './UnifiedContentLibrary';
import { AdminMediaManager } from './AdminMediaManager';
import { AdminCalendarManager } from './AdminCalendarManager';
import { StitchSystemHealthPanel } from './StitchSystemHealthPanel';
import { ReauthModal } from './AdminGovernancePanels';
import { PYTHON_STUDIO_DESKTOP_COMPAT_VERSION, PYTHON_STUDIO_WEB_VERSION } from '../../lib/pythonStudioWebVersion';

type StudioView =
  | 'home' | 'school' | 'csit' | 'templates' | 'visual' | 'bulk'
  | 'mcq' | 'library' | 'media' | 'notices' | 'calendar' | 'diagnostics'
  | 'publishing' | 'settings';

type StudioTemplate = {
  id: string;
  title: string;
  group: 'School' | 'CSIT' | 'Platform';
  description: string;
  contentType: string;
  body: string;
};

const TEMPLATES: StudioTemplate[] = [
  { id:'school-notes', title:'Complete Chapter Notes', group:'School', description:'Theory, key terms, examples and chapter summary.', contentType:'note', body:'## Learning objectives\n\n## Introduction\n\n## Main concepts\n\n## Worked examples\n\n## Key points to remember\n\n## Chapter summary' },
  { id:'school-question', title:'Question Bank', group:'School', description:'Short and long questions with complete answers.', contentType:'question', body:'## Very short-answer questions\n\n## Short-answer questions\n\n## Long-answer questions\n\n## Answers and explanations' },
  { id:'school-numerical', title:'Numericals', group:'School', description:'Given data, formula, substitution, calculation and final answer.', contentType:'question', body:'## Numerical problems\n\n### Question 1\n\n**Given:**\n\n**Required:**\n\n**Formula:**\n\n**Solution:**\n\n**Final answer:**' },
  { id:'school-derivation', title:'Derivations & Proofs', group:'School', description:'Step-by-step derivation or mathematical proof.', contentType:'question', body:'## Derivations and proofs\n\n### Derivation 1\n\n**To prove:**\n\n**Starting relation:**\n\n**Steps:**\n\n**Hence proved.**' },
  { id:'school-formula-sheet', title:'Formula Sheet', group:'School', description:'Organised equations, symbol definitions and units.', contentType:'resource', body:'## Important formulae\n\n| Quantity | Formula | SI unit |\n| --- | --- | --- |\n|  |  |  |\n\n## Symbols and definitions\n\n## Conditions of use' },
  { id:'school-flashcard', title:'Flashcards', group:'School', description:'Question-and-recall cards for revision.', contentType:'resource', body:'## Flashcards\n\n### Card 1\n\n**Front:**\n\n**Back:**\n\n### Card 2\n\n**Front:**\n\n**Back:**' },
  { id:'school-revision', title:'Revision Notes', group:'School', description:'Concise exam-focused revision material.', contentType:'note', body:'## Quick revision\n\n## Key definitions\n\n## Important formulae\n\n## Common mistakes\n\n## Self-check questions' },
  { id:'school-practical', title:'Practical / Lab Work', group:'School', description:'Objective, apparatus, method, observations and conclusion.', contentType:'resource', body:'## Practical title\n\n**Objective:**\n\n**Apparatus / materials:**\n\n**Theory:**\n\n**Procedure:**\n\n**Observations:**\n\n**Result / conclusion:**\n\n**Precautions:**' },
  { id:'school-important', title:'Important Questions', group:'School', description:'Prioritised questions with answers and exam relevance.', contentType:'important_question', body:'## Important questions\n\n### Question 1\n\n**Why it is important:**\n\n**Answer:**' },
  { id:'school-mcq', title:'School MCQs', group:'School', description:'Multiple-choice questions with four options, private answer keys and explanations.', contentType:'mcq', body:'Use the dedicated School MCQ manager to import questions and answer keys separately, validate every option, then preview student questions.' },
  { id:'school-assignment', title:'Assignment with Solutions', group:'School', description:'Assignment instructions, questions and solutions.', contentType:'assignment', body:'## Assignment\n\n**Instructions:**\n\n## Questions\n\n## Solutions\n\n## Submission requirements' },
  { id:'school-model-paper', title:'Model Question Paper', group:'School', description:'Timed practice paper and marking scheme.', contentType:'resource', body:'# Model Question Paper\n\n**Full marks:**\n\n**Time:**\n\n## Group A\n\n## Group B\n\n## Group C\n\n## Marking scheme' },
  { id:'school-past-paper', title:'Past Paper', group:'School', description:'Past examination paper and worked solutions.', contentType:'resource', body:'# Past Examination Paper\n\n**Year:**\n\n**Examination:**\n\n## Questions\n\n## Worked solutions' },
  { id:'school-past-question', title:'Past Questions', group:'School', description:'Past questions categorised by year and topic.', contentType:'question', body:'## Past questions\n\n### Year:\n\n### Question 1\n\n**Answer / solution:**' },
  { id:'school-resource', title:'Learning Resources', group:'School', description:'Curated resources, references and student instructions.', contentType:'resource', body:'## Learning resources\n\n### Resource 1\n\n**Description:**\n\n**How to use:**\n\n**Reference:**' },
  { id:'bachelor-notes', title:'CSIT Course Notes', group:'CSIT', description:'Course and unit-based notes.', contentType:'note', body:'## Unit overview\n\n## Learning outcomes\n\n## Core concepts\n\n## Worked examples\n\n## Summary' },
  { id:'bachelor-question', title:'CSIT Question Bank', group:'CSIT', description:'Course questions arranged by unit and topic.', contentType:'question', body:'## Very short questions\n\n## Short questions\n\n## Long questions\n\n## Answers' },
  { id:'bachelor-solved', title:'CSIT Solved Questions', group:'CSIT', description:'Complete solutions with reasoning and working.', contentType:'question', body:'## Solved questions\n\n### Question 1\n\n**Solution:**\n\n**Final answer:**' },
  { id:'bachelor-programming', title:'Programming Examples', group:'CSIT', description:'Problem statement, algorithm, code and output.', contentType:'resource', body:'## Problem statement\n\n## Algorithm\n\n## Source code\n\n\`\`\`c\n/* Write the solution here. */\n\`\`\`\n\n## Output\n\n## Explanation' },
  { id:'bachelor-lab', title:'CSIT Lab Work', group:'CSIT', description:'Lab objective, code, output and viva questions.', contentType:'resource', body:'## Lab title\n\n**Objective:**\n\n**Tools / software:**\n\n## Procedure\n\n## Source code\n\n## Output\n\n## Viva questions' },
  { id:'bachelor-past-question', title:'CSIT Past Questions', group:'CSIT', description:'Past university questions by semester and course.', contentType:'question', body:'## Past questions\n\n**Year / session:**\n\n### Question 1\n\n**Marks:**\n\n**Topic:**' },
  { id:'bachelor-past-solution', title:'CSIT Past Solutions', group:'CSIT', description:'Worked solutions for university past papers.', contentType:'question', body:'## Past paper solutions\n\n### Question 1\n\n**Solution:**\n\n**Marks allocation:**' },
  { id:'bachelor-assignment', title:'CSIT Assignment', group:'CSIT', description:'Assignment brief, tasks and solutions.', contentType:'assignment', body:'## Assignment brief\n\n**Course:**\n\n**Unit:**\n\n**Instructions:**\n\n## Tasks\n\n## Solutions' },
  { id:'bachelor-important', title:'CSIT Important Questions', group:'CSIT', description:'High-priority exam practice for a course unit.', contentType:'important_question', body:'## Important questions\n\n### Question 1\n\n**Answer:**\n\n**Exam relevance:**' },
  { id:'bachelor-mcq', title:'CSIT MCQs', group:'CSIT', description:'Multiple-choice practice; answer keys remain server-controlled.', contentType:'question', body:'Use the dedicated MCQ manager for MCQ creation and answer-key handling.' },
  { id:'bachelor-resource', title:'CSIT Resources', group:'CSIT', description:'Course references, learning links and attachments.', contentType:'resource', body:'## Course resources\n\n### Resource 1\n\n**Description:**\n\n**Reference / link:**' },
  { id:'notice', title:'Notice / Announcement', group:'Platform', description:'Student-facing announcement with audience and schedule.', contentType:'notice', body:'# Notice\n\n**Audience:**\n\n**Priority:**\n\n**Publish date:**\n\n**Expiry date:**\n\n## Instructions\n\n## Important information' },
  { id:'result', title:'Examination Result', group:'Platform', description:'Result information and official student instructions.', contentType:'result', body:'# Examination Result\n\n**Examination:**\n\n**Grade / programme:**\n\n**Academic year:**\n\n**Official result link:**\n\n## Student instructions' },
  { id:'calendar-event', title:'Academic Calendar Event', group:'Platform', description:'Event dates, scope, verification and official source.', contentType:'calendar', body:'# Academic Calendar Event\n\n**Event category:**\n\n**A.D. date:**\n\n**B.S. date:**\n\n**Audience / scope:**\n\n**Verification status:**\n\n**Official source:**' },
];

type BlockType = ManagedVisualBlockType;
type VisualBlock = ManagedVisualBlockSnapshot;

const BLOCK_TYPES: Array<{ type: BlockType; label: string; hint: string }> = [
  { type:'heading', label:'Section heading', hint:'Heading text' },
  { type:'paragraph', label:'Rich text · Markdown + LaTeX', hint:'Paste text, Markdown, inline math or display math' },
  { type:'equation', label:'Equation (LaTeX)', hint:'Paste raw LaTeX or a complete delimited expression' },
  { type:'list', label:'List / procedure', hint:'One item per line' },
  { type:'table', label:'Data table', hint:'Markdown table source' },
  { type:'image', label:'Image + caption', hint:'HTTPS or managed-media image URL' },
  { type:'diagram', label:'Diagram', hint:'Mermaid diagram source' },
  { type:'pdf', label:'PDF attachment', hint:'Managed-media or HTTPS PDF URL' },
  { type:'powerpoint', label:'PowerPoint', hint:'Managed-media or HTTPS PPTX URL' },
  { type:'word', label:'Word document', hint:'Managed-media or HTTPS DOCX URL' },
  { type:'audio', label:'Audio resource', hint:'Managed-media or HTTPS audio URL' },
  { type:'video', label:'Video / embed', hint:'Managed-media or HTTPS video URL' },
  { type:'link', label:'Learning link', hint:'HTTPS resource URL' },
  { type:'code', label:'Code example', hint:'Source code' },
  { type:'callout', label:'Notice / callout', hint:'Important note, warning or tip' },
];

function normalizeEquationBlock(value: string): string {
  const source = value.trim();
  if (!source) return '';
  const dollar = String.fromCharCode(36);
  const display = dollar + dollar;
  const hasDisplayDollarDelimiters = source.startsWith(display) && source.endsWith(display) && source.length >= 4;
  const hasDisplayBracketDelimiters = source.startsWith('\\[') && source.endsWith('\\]');
  const hasInlineDollarDelimiters = !source.startsWith(display) && source.startsWith(dollar) && source.endsWith(dollar) && source.length >= 2;
  const hasInlineParenthesisDelimiters = source.startsWith('\\(') && source.endsWith('\\)');
  return hasDisplayDollarDelimiters || hasDisplayBracketDelimiters || hasInlineDollarDelimiters || hasInlineParenthesisDelimiters
    ? source
    : display + '\n' + source + '\n' + display;
}

function blockToMarkdown(block: VisualBlock): string {
  const title = block.title.trim();
  const value = block.content.trim();
  switch (block.type) {
    case 'heading': return title ? '## ' + title : value ? '## ' + value : '';
    case 'paragraph': return value;
    case 'equation': return normalizeEquationBlock(value);
    case 'list': return value.split(/\r?\n/).filter(Boolean).map((line) => '- ' + line.replace(/^\s*[-*]\s*/, '')).join('\n');
    case 'table': return value;
    case 'image': return value ? '![' + (title || 'Learning image') + '](' + value + ')' : '';
    case 'diagram': return value ? '\`\`\`mermaid\n' + value + '\n\`\`\`' + (title ? '\n\n*' + title + '*' : '') : '';
    case 'pdf': return value ? '@[pdf](' + value + '|' + (title || 'PDF document') + ')' : '';
    case 'powerpoint': return value ? '@[slides](' + value + '|' + (title || 'Presentation') + ')' : '';
    case 'word': return value ? '@[docx](' + value + '|' + (title || 'Word document') + ')' : '';
    case 'audio': return value ? '@[audio](' + value + '|' + (title || 'Audio resource') + ')' : '';
    case 'video': return value ? '@[video](' + value + '|' + (title || 'Video') + ')' : '';
    case 'link': return value ? '[' + (title || value) + '](' + value + ')' : '';
    case 'code': return value ? '\`\`\`text\n' + value + '\n\`\`\`' : '';
    case 'callout': return value ? '> **' + (title || 'Note') + ':**\n' + value.split(/\r?\n/).map((line) => '> ' + line).join('\n') : '';
    default: return value;
  }
}

function parseQuestionBank(source: string): Array<{ number: string; question: string; answer: string }> {
  const records: Array<{ number: string; question: string; answer: string }> = [];
  let current: { number: string; question: string[]; answer: string[]; bareNumbered: boolean } | null = null;
  let mode: 'question' | 'answer' | null = null;
  let previousBlank = true;
  const finish = () => {
    if (!current) return;
    const question = current.question.join('\n').trim();
    const answer = current.answer.join('\n').trim();
    if (!question || !answer) throw new Error('Question ' + current.number + ' is incomplete. Every item needs both a question and an Answer / Solution section.');
    records.push({ number: current.number, question, answer });
    current = null;
    mode = null;
  };

  for (const raw of source.split(/\r?\n/)) {
    const line = raw.trimEnd();
    const clean = line.trim();
    if (!clean) {
      if (current && mode) (mode === 'question' ? current.question : current.answer).push('');
      previousBlank = true;
      continue;
    }
    const labelledQuestion = clean.match(/^(?:Q(?:uestion)?\.?\s*(?:No\.?\s*)?(\d{1,3})\s*[:.)-]?\s*)(.*)$/i);
    const numberedQuestion = clean.match(/^(\d{1,3})[.)]\s+(.+)$/);
    const answer = clean.match(/^(?:Ans(?:wer)?|Solution|Soln|उत्तर)\s*(?:No\.?\s*)?\d*\s*[:.)-]?\s*(.*)$/i);
    const startsNewBareQuestion = Boolean(
      numberedQuestion &&
      (!current || (mode === 'answer' && previousBlank && current.bareNumbered))
    );

    if (labelledQuestion || startsNewBareQuestion) {
      if (current) {
        if (mode !== 'answer') throw new Error('A new question was found before the previous question had an answer.');
        finish();
      }
      const number = labelledQuestion?.[1] || numberedQuestion?.[1] || String(records.length + 1);
      const text = labelledQuestion?.[2] || numberedQuestion?.[2] || '';
      current = {
        number,
        question: text ? [text] : [],
        answer: [],
        bareNumbered: !labelledQuestion,
      };
      mode = 'question';
      previousBlank = false;
      continue;
    }
    if (answer && current && mode === 'question') {
      if (!current.question.join('\n').trim()) throw new Error('Question ' + current.number + ' has no question text.');
      mode = 'answer';
      if (answer[1]) current.answer.push(answer[1]);
      previousBlank = false;
      continue;
    }
    if (!current) {
      if (/^#{1,6}\s/.test(clean)) { previousBlank = false; continue; }
      throw new Error('Could not identify a question. Start items with Q1:, Question 1:, or 1. Question text.');
    }
    (mode === 'answer' ? current.answer : current.question).push(line);
    previousBlank = false;
  }
  finish();
  if (!records.length) throw new Error('No complete question-and-answer pairs were found.');
  if (records.length > 250) throw new Error('The Web Studio accepts up to 250 pairs per import. Split the source into smaller packages.');
  return records;
}

function SectionHeading({ title, description, actions }: { title: string; description?: string; actions?: ReactNode }) {
  return (
    <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#E5EAE5] pb-4">
      <div>
        <h2 className="text-lg font-bold text-[#1D1D1F]">{title}</h2>
        {description ? <p className="mt-1 max-w-3xl text-sm leading-6 text-[#66736A]">{description}</p> : null}
      </div>
      {actions}
    </div>
  );
}

export function PythonStudioWorkspace({ onOpenBachelor, onLockComplete }: { onOpenBachelor: () => void; onLockComplete: () => void }) {
  const router = useRouter();
  const { user, loading } = useAuth();
  const [view, setView] = useState<StudioView>('school');
  const [schoolInitialContentId, setSchoolInitialContentId] = useState<string | undefined>();
  const [selectedTemplate, setSelectedTemplate] = useState<StudioTemplate | null>(null);
  const [workspaceMessage, setWorkspaceMessage] = useState('');
  const [lockBusy, setLockBusy] = useState(false);
  const [sessionVerified, setSessionVerified] = useState(false);

  const lockStudio = useCallback(async () => {
    setLockBusy(true);
    setWorkspaceMessage('');
    try {
      const response = await fetch('/admin/python-studio/api/session', { method: 'DELETE', cache: 'no-store' });
      if (!response.ok) throw new Error('The Studio could not be locked. Please try again.');
      onLockComplete();
      router.replace('/admin');
    } catch {
      setWorkspaceMessage('The Studio could not be locked. Your session is still open; please retry.');
    } finally {
      setLockBusy(false);
    }
  }, [onLockComplete, router]);

  useEffect(() => {
    let active = true;
    const verifyUnlock = async () => {
      try {
        const response = await fetch('/admin/python-studio/api/session', { cache: 'no-store' });
        const data = await response.json().catch(() => null) as { unlocked?: boolean } | null;
        if (!active) return;
        if (!response.ok || data?.unlocked !== true) {
          router.replace('/admin/python-studio');
          return;
        }
        setSessionVerified(true);
      } catch {
        if (active) router.replace('/admin/python-studio');
      }
    };
    void verifyUnlock();
    const interval = window.setInterval(() => { void verifyUnlock(); }, 30_000);
    return () => { active = false; window.clearInterval(interval); };
  }, [router]);



  if (loading || !user || !sessionVerified) {
    return <section className="rounded-2xl border border-[#DCE5DC] bg-white p-6 text-sm text-[#66736A]" role="status">{loading ? 'Checking administrator sign-in…' : 'Verifying the Academic Content Studio password session…'}</section>;
  }

  const views: Array<{ id: StudioView; label: string; icon: ComponentType<{ className?: string }> }> = [
    { id:'school', label:'School content (Grades 6–12)', icon:BookOpen },
    { id:'notices', label:'Notices & announcements', icon:Newspaper },
    { id:'visual', label:'Rich lesson builder', icon:Sparkles },
    { id:'bulk', label:'Bulk Q&A', icon:Upload },
    { id:'mcq', label:'MCQ question bank', icon:FileQuestion },
    { id:'calendar', label:'Academic calendar', icon:CalendarDays },
  ];

  return (
    <section className="space-y-5 text-[#1D2B22]">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#DCE5DC] bg-white p-4 sm:p-5">
        <div className="min-w-0">
          <h2 className="text-lg font-bold tracking-tight text-[#1D1D1F]">Academic Content Studio</h2>
          <p className="mt-1 text-xs leading-5 text-[#66736A]">Create and prepare student-facing lessons, notes, files, questions and MCQs. Bachelor&apos;s resources use the separate CSIT course manager.</p>
        </div>
        <button type="button" onClick={() => void lockStudio()} disabled={lockBusy} className="inline-flex min-h-10 shrink-0 items-center gap-2 rounded-lg border border-red-200 bg-red-50 px-3 text-xs font-semibold text-red-700 hover:bg-red-100 disabled:opacity-50">
          <LockKeyhole className="h-3.5 w-3.5" />{lockBusy ? 'Locking…' : 'Lock and return to Admin Portal'}
        </button>
      </div>
      <nav aria-label="Academic content tools" className="flex flex-wrap gap-2 rounded-2xl border border-[#DCE5DC] bg-white p-2">
        {views.map((item) => {
          const Icon = item.icon;
          return (
            <button key={item.id} type="button" onClick={() => setView(item.id)} aria-current={view === item.id ? 'page' : undefined}
              className={'inline-flex min-h-10 items-center gap-2 rounded-lg px-3 text-xs font-semibold transition-colors ' + (view === item.id ? 'bg-[#21652A] text-white' : 'text-[#526256] hover:bg-[#EFF5EF]')}>
              <Icon className="h-3.5 w-3.5" />{item.label}
            </button>
          );
        })}
        <button type="button" onClick={onOpenBachelor} className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-[#DCE5DC] px-3 text-xs font-semibold text-[#35453A] hover:bg-[#EFF5EF]">
          <GraduationCap className="h-3.5 w-3.5" />Bachelor&apos;s (CSIT)
        </button>
      </nav>

      <div className="space-y-5">
        {workspaceMessage && <div role="status" className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">{workspaceMessage}</div>}

        {view === 'home' && (
          <section className="space-y-5">
            <div className="rounded-3xl bg-[#12261C] p-6 text-white sm:p-8">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="max-w-3xl">
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-200">Universal Content Studio · Browser edition</p>
                  <h2 className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl">Create, organise and review academic content in one workspace.</h2>
                  <p className="mt-3 max-w-2xl text-sm leading-6 text-emerald-50/80">Use the website's protected content APIs and curriculum registries. Changes are saved as drafts until you explicitly publish through the existing review and publishing controls.</p>
                </div>
                <div className="rounded-2xl border border-white/15 bg-white/10 p-4 text-right">
                  <div className="text-[10px] uppercase tracking-widest text-emerald-200">Edition</div>
                  <div className="mt-1 text-lg font-bold">{PYTHON_STUDIO_WEB_VERSION}</div>
                  <div className="mt-1 text-[10px] text-emerald-100/70">Desktop {PYTHON_STUDIO_DESKTOP_COMPAT_VERSION} preserved</div>
                </div>
              </div>
            </div>
            <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
              {[
                { label:'School curriculum', value:'Grades 6–12', desc:'Streams, subjects, chapters and notes', icon:BookOpen, target:'school' as StudioView },
                { label:'TU B.Sc. CSIT', value:'8 semesters', desc:ALL_BACHELOR_COURSES.length + ' registered courses', icon:GraduationCap, target:'csit' as StudioView },
                { label:'Authoring templates', value:String(TEMPLATES.length), desc:'School, CSIT and platform templates', icon:FileText, target:'templates' as StudioView },
                { label:'Visual content blocks', value:'15 types', desc:'Ordered visual authoring workflow', icon:Sparkles, target:'visual' as StudioView },
              ].map((item) => {
                const Icon = item.icon;
                return <button key={item.label} type="button" onClick={() => setView(item.target)} className="rounded-2xl border border-[#E0E7E0] bg-white p-5 text-left shadow-sm hover:border-[#A9C8AE]">
                  <div className="flex items-center justify-between"><span className="text-xs font-semibold text-[#68766B]">{item.label}</span><Icon className="h-4 w-4 text-[#2E7D32]" /></div>
                  <div className="mt-3 text-xl font-bold text-[#1D1D1F]">{item.value}</div><p className="mt-1 text-xs text-[#707B72]">{item.desc}</p>
                </button>;
              })}
            </div>
            <div className="grid gap-4 lg:grid-cols-2">
              <div className="rounded-2xl border border-[#E0E7E0] bg-white p-5">
                <h3 className="text-sm font-bold">Content workflow</h3>
                <ol className="mt-3 space-y-2 text-xs leading-5 text-[#66736A]">
                  <li><strong className="text-[#1D1D1F]">1. Select curriculum.</strong> Choose a Grade, Subject and Chapter, or open the official CSIT course hierarchy.</li>
                  <li><strong className="text-[#1D1D1F]">2. Author and preview.</strong> Write Markdown/LaTeX, use templates, build ordered blocks, attach media and preview the student view.</li>
                  <li><strong className="text-[#1D1D1F]">3. Save protected drafts.</strong> Drafts are stored through owner-protected website APIs. Saving does not publish.</li>
                  <li><strong className="text-[#1D1D1F]">4. Review and publish.</strong> Use the existing review workflow and approved D1 / repository publishing path.</li>
                </ol>
              </div>
              <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5">
                <h3 className="text-sm font-bold text-amber-950">Publishing boundary</h3>
                <p className="mt-2 text-xs leading-5 text-amber-900">This web workspace cannot use your local Git worktree or GitHub CLI session. Repository-backed content PR publishing remains in the Windows Studio. The browser does not ask for or store a GitHub personal access token.</p>
                <button type="button" onClick={() => setView('publishing')} className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-amber-950 underline">View publishing status <ChevronRight className="h-3 w-3" /></button>
              </div>
            </div>
          </section>
        )}

        {view === 'school' && (
          <section className="space-y-4">
            <SectionHeading title="School Content Studio" description="The existing managed Markdown/LaTeX editor, source-aware draft saving, attachments, ordered reading sections, student preview and version history." />
            <SchoolContentManager user={user} canCreate canEdit canPublish initialContentId={schoolInitialContentId} />
          </section>
        )}

        {view === 'csit' && (
          <section className="space-y-5">
            <SectionHeading title="TU B.Sc. CSIT Studio" description="Use the official eight-semester course registry and the existing protected CSIT editor. Existing course/resource identities and history are preserved." />
            {selectedTemplate?.group === 'CSIT' && <div className="rounded-xl border border-[#DCE5DC] bg-white p-4"><div className="text-xs font-bold">Selected starter: {selectedTemplate.title}</div><p className="mt-1 text-xs text-[#66736A]">{selectedTemplate.description}</p><pre className="mt-3 max-h-56 overflow-auto whitespace-pre-wrap rounded-lg bg-[#F7F9F7] p-3 text-[11px] leading-5">{selectedTemplate.body}</pre><button type="button" onClick={() => {
              try {
                sessionStorage.setItem('nebnotes:csit-template-handoff', JSON.stringify({
                  templateId: selectedTemplate.id, title: selectedTemplate.title,
                  description: selectedTemplate.description, body: selectedTemplate.body,
                  createdAt: Date.now(),
                }));
                router.push('/admin?tab=bachelors&csitTemplate=' + encodeURIComponent(selectedTemplate.id));
              } catch {
                setWorkspaceMessage('The CSIT template could not be handed off in this browser. Copy the starter text above and open the existing CSIT manager.');
              }
            }} className="mt-3 inline-flex min-h-10 items-center gap-2 rounded-lg bg-[#21652A] px-4 text-xs font-semibold text-white">Open this template in CSIT editor <ChevronRight className="h-4 w-4" /></button></div>}
            <div className="grid gap-3 sm:grid-cols-3">
              <div className="rounded-2xl border border-[#E0E7E0] bg-white p-4"><div className="text-xs text-[#6B786D]">Semesters</div><div className="mt-1 text-2xl font-bold">8</div></div>
              <div className="rounded-2xl border border-[#E0E7E0] bg-white p-4"><div className="text-xs text-[#6B786D]">Registered courses</div><div className="mt-1 text-2xl font-bold">{ALL_BACHELOR_COURSES.length}</div></div>
              <div className="rounded-2xl border border-[#E0E7E0] bg-white p-4"><div className="text-xs text-[#6B786D]">Curriculum profiles</div><div className="mt-1 text-2xl font-bold">Official registry</div></div>
            </div>
            <div className="rounded-2xl border border-[#DCE5DC] bg-white p-6">
              <div className="flex items-start gap-3"><GraduationCap className="mt-1 h-5 w-5 text-[#2E7D32]" /><div><h3 className="text-base font-bold">Open the existing CSIT resource manager</h3><p className="mt-1 max-w-2xl text-sm leading-6 text-[#66736A]">This opens the existing protected Admin CSIT workflow rather than creating a second resource database. It supports course selection, Units, notes, questions, structured resources, attachments, status and record history.</p>
                <Link href="/admin?tab=bachelors" className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#21652A] px-4 text-sm font-semibold text-white">Open CSIT content manager <ChevronRight className="h-4 w-4" /></Link>
              </div></div>
            </div>
          </section>
        )}

        {view === 'templates' && <TemplateLibrary onUse={(template) => {
          setSelectedTemplate(template);
          if (template.id === 'school-mcq') {
            setView('mcq');
            setWorkspaceMessage('The School MCQ template opens the dedicated MCQ manager. Keep answer keys in that protected workflow.');
          } else if (template.id === 'bachelor-mcq' || template.group === 'CSIT') {
            setView('csit');
            setWorkspaceMessage('CSIT template selected: ' + template.title + '. Use the existing CSIT manager so the official course/unit identity and version history are preserved.');
          } else if (template.id === 'calendar-event') {
            setView('calendar');
            setWorkspaceMessage('Calendar event template selected. Complete and verify the event in the Academic Calendar manager.');
          } else {
            setView('visual');
            setWorkspaceMessage('Template loaded into Visual Builder. Confirm the curriculum destination before saving.');
          }
        }} />}

        {view === 'visual' && (
          <VisualComposer key={selectedTemplate?.id || 'blank'} user={user} initialTemplate={selectedTemplate} onSaved={setWorkspaceMessage} />
        )}

        {view === 'bulk' && <BulkQuestionImporter user={user} />}

        {view === 'mcq' && (
          <section className="space-y-4">
            <SectionHeading title="School MCQ Question Bank" description="For Grades 6–12. Import question/options and a separate answer key, check every match, then queue complete questions for editorial review. Items are not published automatically." />
            <TwoSourceMcqImporter user={user} />
          </section>
        )}

        {view === 'library' && (
          <section className="space-y-4">
            <SectionHeading title="Website Library & Draft Management" description="Browse static registries and managed D1 content, inspect source, filters, records and version history. Static records must be adopted explicitly before editing." />
            <UnifiedContentLibrary
              user={user}
              canCreate
              canPublish
              onOpenManagedSchoolContent={(id) => { setSchoolInitialContentId(id); setView('school'); }}
              onOpenManagedCsitContent={() => router.push('/admin?tab=bachelors')}
            />
          </section>
        )}

        {view === 'media' && (
          <section className="space-y-4">
            <SectionHeading title="Managed Media Library" description="Browse, upload, preview and reuse media through the existing managed D1 media API. The server enforces file validation, chunking, quota and deletion safeguards." />
            <AdminMediaManager user={user} />
          </section>
        )}

        {view === 'calendar' && (
          <section className="space-y-4">
            <SectionHeading title="Academic Calendar, Notices & Results" description="Calendar events are managed here. Notices and result pages are authored in the School Content editor using their dedicated content types." />
            <div className="flex flex-wrap gap-2">
              <button type="button" onClick={() => setView('notices')} className="inline-flex min-h-9 items-center gap-2 rounded-lg border border-[#CFE0D1] bg-white px-3 text-xs font-semibold text-[#21652A]"><Newspaper className="h-4 w-4" /> Manage Notices / Announcements</button>
            </div>
            <AdminCalendarManager user={user} canCreate canEdit canPublish />
          </section>
        )}

        {view === 'diagnostics' && (
          <section className="space-y-4">
            <SectionHeading title="System Diagnostics" description="Reuses the website's live Admin, Firebase, D1, media and publishing connectivity checks. Local Python / Git / Node dependency repair remains a desktop operation." />
            <StitchSystemHealthPanel user={user} />
          </section>
        )}

        {view === 'publishing' && <PublishingStatus user={user} />}

        {view === 'settings' && (
          <section className="space-y-4">
            <SectionHeading title="Studio Settings & Recovery" description="Web settings are shared with the existing Admin Portal. Browser-only controls cannot change local desktop folders, install Python dependencies or create local backup ZIP files." />
            <div className="grid gap-3 md:grid-cols-2">
              <Link href="/admin?tab=settings" className="rounded-2xl border border-[#DCE5DC] bg-white p-5 hover:border-[#A9C8AE]"><ShieldCheck className="h-5 w-5 text-[#2E7D32]" /><h3 className="mt-2 text-sm font-bold">Admin security & platform settings</h3><p className="mt-1 text-xs leading-5 text-[#66736A]">Open the current protected Admin settings, session and governance controls.</p></Link>
              <Link href="https://github.com/krishnakumar-hq/nebnotes/tree/master/tools/python-studio" target="_blank" className="rounded-2xl border border-[#DCE5DC] bg-white p-5 hover:border-[#A9C8AE]"><HardDrive className="h-5 w-5 text-[#2E7D32]" /><h3 className="mt-2 text-sm font-bold">Desktop Studio files and templates</h3><p className="mt-1 text-xs leading-5 text-[#66736A]">Inspect the unchanged Windows Studio, source modules and canonical templates.</p></Link>
            </div>
          </section>
        )}
      </div>
    </section>
  );

}

function TemplateLibrary({ onUse }: { onUse: (template: StudioTemplate) => void }) {
  const [group, setGroup] = useState<'All' | StudioTemplate['group']>('All');
  const [query, setQuery] = useState('');
  const filtered = TEMPLATES.filter((template) =>
    (group === 'All' || template.group === group) &&
    (!query || (template.title + ' ' + template.description).toLowerCase().includes(query.toLowerCase()))
  );
  return (
    <section className="space-y-4">
      <SectionHeading title="Content Templates" description="29 starter templates from the Academic Content Studio catalogue: School, TU B.Sc. CSIT and platform content. Templates insert starter text; they never publish automatically." />
      <div className="flex flex-wrap gap-2">
        {(['All','School','CSIT','Platform'] as const).map((value) => <button key={value} onClick={() => setGroup(value)} className={'min-h-9 rounded-lg px-3 text-xs font-semibold ' + (group === value ? 'bg-[#21652A] text-white' : 'border border-[#DCE5DC] bg-white text-[#526256]')}>{value}</button>)}
        <div className="relative min-w-[220px] flex-1"><Search className="absolute left-3 top-2.5 h-4 w-4 text-[#879188]" /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search templates…" className="min-h-9 w-full rounded-lg border border-[#DCE5DC] bg-white pl-9 pr-3 text-xs outline-none focus:border-[#2E7D32]" /></div>
      </div>
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {filtered.map((template) => <article key={template.id} className="rounded-2xl border border-[#E0E7E0] bg-white p-4">
          <div className="flex items-start justify-between gap-2"><span className="rounded-md bg-[#F0F6F0] px-2 py-1 text-[10px] font-bold uppercase tracking-wide text-[#28632E]">{template.group}</span><span className="text-[10px] text-[#8A948B]">{template.id}</span></div>
          <h3 className="mt-3 text-sm font-bold text-[#1D1D1F]">{template.title}</h3><p className="mt-1 min-h-10 text-xs leading-5 text-[#68756A]">{template.description}</p>
          <button type="button" onClick={() => onUse(template)} className="mt-3 inline-flex min-h-9 items-center gap-2 rounded-lg bg-[#21652A] px-3 text-xs font-semibold text-white">Use template <ChevronRight className="h-3.5 w-3.5" /></button>
        </article>)}
      </div>
      {filtered.length === 0 && <p className="rounded-xl bg-white p-6 text-center text-sm text-[#66736A]">No templates match the search.</p>}
    </section>
  );
}

function VisualComposer({ user, initialTemplate, onSaved }: { user: User; initialTemplate: StudioTemplate | null; onSaved: (message: string) => void }) {
  const templateType = initialTemplate?.contentType === 'mcq'
    ? 'question'
    : initialTemplate?.contentType === 'calendar'
      ? 'resource'
      : initialTemplate?.contentType;
  const allowedContentTypes: ManagedContentType[] = ['note', 'question', 'important_question', 'assignment', 'resource', 'notice', 'result'];
  const startingContentType: ManagedContentType = allowedContentTypes.includes(templateType as ManagedContentType)
    ? templateType as ManagedContentType
    : 'note';
  const firstGrade = String(GRADES.find((item) => String(item.id) === '6')?.id || GRADES[0]?.id || '6');

  const [title, setTitle] = useState(initialTemplate?.title || '');
  const [summary, setSummary] = useState(initialTemplate?.description || '');
  const [contentType, setContentType] = useState<ManagedContentType>(startingContentType);
  const [lessonLabel, setLessonLabel] = useState('');
  const [questionKind, setQuestionKind] = useState<'standard' | 'mcq'>(initialTemplate?.contentType === 'mcq' ? 'mcq' : 'standard');
  const [grade, setGrade] = useState(firstGrade);
  const gradeSubjects = useMemo(() => SUBJECTS.filter((subject) => String(subject.grade) === grade), [grade]);
  const [subjectId, setSubjectId] = useState(gradeSubjects[0]?.id || '');
  const chapters = useMemo(() => CHAPTERS.filter((chapter) => chapter.subjectId === subjectId), [subjectId]);
  const [chapterId, setChapterId] = useState(chapters[0]?.id || '');
  const [blocks, setBlocks] = useState<VisualBlock[]>(() => initialTemplate
    ? [{ id:'template-heading', type:'heading', title:initialTemplate.title, content:'' }, { id:'template-body', type:'paragraph', title:'', content:initialTemplate.body }]
    : [{ id:'visual-intro', type:'heading', title:'Introduction', content:'' }, { id:'visual-rich-content', type:'paragraph', title:'', content:'' }]);
  const [attachments, setAttachments] = useState<ManagedContentAttachment[]>([]);
  const [topicTitle, setTopicTitle] = useState('');
  const [subtopicTitle, setSubtopicTitle] = useState('');
  const [mcqOptions, setMcqOptions] = useState<Record<'A'|'B'|'C'|'D', string>>({ A:'', B:'', C:'', D:'' });
  const [mcqCorrect, setMcqCorrect] = useState('');
  const [mcqExplanation, setMcqExplanation] = useState('');
  const [saving, setSaving] = useState(false);
  const [draggingBlockId, setDraggingBlockId] = useState<string | null>(null);
  const [reauthOpen, setReauthOpen] = useState(false);
  const [notice, setNotice] = useState('');
  const [mediaPickerOpen, setMediaPickerOpen] = useState(false);
  const [activeMediaBlockId, setActiveMediaBlockId] = useState<string | null>(null);
  const [previewOpen, setPreviewOpen] = useState(false);
  const [previewWidth, setPreviewWidth] = useState<'desktop' | 'narrow'>('desktop');
  const [savedDrafts, setSavedDrafts] = useState<ManagedSiteContent[]>([]);
  const [selectedDraftId, setSelectedDraftId] = useState('');
  const [editingId, setEditingId] = useState('');
  const [editingVersion, setEditingVersion] = useState(0);
  const [loadingDrafts, setLoadingDrafts] = useState(false);

  useEffect(() => {
    if (!gradeSubjects.some((item) => item.id === subjectId)) setSubjectId(gradeSubjects[0]?.id || '');
  }, [gradeSubjects, subjectId]);
  useEffect(() => {
    if (!chapters.some((item) => item.id === chapterId)) setChapterId(chapters[0]?.id || '');
  }, [chapters, chapterId]);

  const refreshDrafts = async () => {
    setLoadingDrafts(true);
    try {
      const token = await user.getIdToken();
      const response = await fetch('/api/admin/site-content?sourceTool=python-studio-web', {
        headers: { Authorization: 'Bearer ' + token },
        cache: 'no-store',
      });
      const data = await response.json().catch(() => null) as { items?: ManagedSiteContent[]; error?: string } | null;
      if (!response.ok) throw new Error(data?.error || 'Saved Visual Builder drafts could not be loaded.');
      setSavedDrafts(data?.items || []);
    } catch (cause) {
      setNotice(cause instanceof Error ? cause.message : 'Saved drafts could not be loaded.');
    } finally {
      setLoadingDrafts(false);
    }
  };

  useEffect(() => {
    let active = true;
    void (async () => {
      try {
        const token = await user.getIdToken();
        const response = await fetch('/api/admin/site-content?sourceTool=python-studio-web', {
          headers: { Authorization: 'Bearer ' + token },
          cache: 'no-store',
        });
        const data = await response.json().catch(() => null) as { items?: ManagedSiteContent[] } | null;
        if (active && response.ok) setSavedDrafts(data?.items || []);
      } catch {
        if (active) setNotice('Saved drafts could not be loaded. You can still create a new draft.');
      }
    })();
    return () => { active = false; };
  }, [user]);

  const updateBlock = (id: string, patch: Partial<VisualBlock>) =>
    setBlocks((items) => items.map((item) => item.id === id ? { ...item, ...patch } : item));
  const addBlock = (type: BlockType) =>
    setBlocks((items) => [...items, { id:'block-' + Date.now() + '-' + Math.random().toString(16).slice(2,7), type, title:'', content:'' }]);
  const moveBlock = (index: number, direction: -1 | 1) => setBlocks((items) => {
    const next = [...items]; const target = index + direction;
    if (target < 0 || target >= next.length) return items;
    [next[index], next[target]] = [next[target], next[index]];
    return next;
  });
  const duplicateBlock = (block: VisualBlock) =>
    setBlocks((items) => [...items, { ...block, id:'copy-' + Date.now() + '-' + Math.random().toString(16).slice(2,7) }]);
  const moveBlockById = (sourceId: string, targetId: string) => setBlocks((items) => {
    const sourceIndex = items.findIndex((item) => item.id === sourceId);
    const targetIndex = items.findIndex((item) => item.id === targetId);
    if (sourceIndex < 0 || targetIndex < 0 || sourceIndex === targetIndex) return items;
    const next = [...items];
    const [moving] = next.splice(sourceIndex, 1);
    next.splice(targetIndex, 0, moving);
    return next;
  });
  const markdown = useMemo(() => blocks.map(blockToMarkdown).filter(Boolean).join('\n\n'), [blocks]);
  const isNotice = contentType === 'notice';
  const isResult = contentType === 'result';
  const destinationType = isNotice ? 'notices' : isResult ? 'results' : 'chapter';
  const destinationId = isNotice ? 'notice-board' : isResult ? 'results-board' : chapterId;
  const isMcq = contentType === 'question' && questionKind === 'mcq';

  const loadDraft = () => {
    const item = savedDrafts.find((candidate) => candidate.id === selectedDraftId);
    if (!item) return;
    const textBlock = item.blocks?.find((block): block is Extract<ManagedContentBlock, { type: 'text' }> => block.type === 'text');
    const storedVisualBlocks = textBlock?.visualBlocks;
    setTitle(item.title);
    setSummary(item.summary || '');
    setContentType(item.contentType);
    setQuestionKind(item.subtype === 'mcq' ? 'mcq' : 'standard');
    setLessonLabel(item.subtype === 'mcq' ? '' : item.subtype || '');
    setAttachments(item.attachments || []);
    setBlocks(storedVisualBlocks?.length
      ? storedVisualBlocks
      : [{ id:'restored-markdown-body', type:'paragraph', title:'Restored Markdown content', content:item.body }]);
    const chapter = item.destinationType === 'chapter' ? CHAPTERS.find((candidate) => candidate.id === item.destinationId) : undefined;
    if (chapter) {
      const subject = SUBJECTS.find((candidate) => candidate.id === chapter.subjectId);
      if (subject) {
        setGrade(String(subject.grade));
        setSubjectId(subject.id);
      }
      setChapterId(chapter.id);
    }
    const metadata = item.metadata || {};
    setTopicTitle(String(metadata.topicTitle || ''));
    setSubtopicTitle(String(metadata.subtopicTitle || ''));
    setMcqOptions({
      A: String(metadata.mcqA || ''), B: String(metadata.mcqB || ''),
      C: String(metadata.mcqC || ''), D: String(metadata.mcqD || ''),
    });
    setMcqCorrect(String(metadata.mcqCorrect || ''));
    setMcqExplanation(String(metadata.mcqExplanation || ''));
    setEditingId(item.id);
    setEditingVersion(item.version);
    setPreviewOpen(false);
    setMediaPickerOpen(false);
    setNotice(storedVisualBlocks?.length
      ? 'Restored the original editable Visual Builder blocks from this protected draft.'
      : 'This saved record did not contain a Visual Builder layout. Its Markdown was restored as one editable text block.');
  };

  const startNewDraft = () => {
    setTitle('');
    setSummary('');
    setContentType('note');
    setLessonLabel('');
    setQuestionKind('standard');
    setBlocks([{ id:'visual-intro-' + Date.now(), type:'heading', title:'Introduction', content:'' }]);
    setAttachments([]);
    setTopicTitle('');
    setSubtopicTitle('');
    setMcqOptions({ A:'', B:'', C:'', D:'' });
    setMcqCorrect('');
    setMcqExplanation('');
    setEditingId('');
    setEditingVersion(0);
    setSelectedDraftId('');
    setPreviewOpen(false);
    setMediaPickerOpen(false);
    setNotice('Started a new protected Visual Builder draft.');
  };

  const insertMediaIntoActiveBlock = (asset: ManagedContentAttachment) => {
    if (!activeMediaBlockId) return;
    const activeBlock = blocks.find((block) => block.id === activeMediaBlockId);
    if (!activeBlock) return;
    const compatibleKinds: Partial<Record<BlockType, string[]>> = {
      image: ['image'], pdf: ['pdf'], powerpoint: ['document'], word: ['document'],
      audio: ['audio'], video: ['video'],
    };
    const allowedKinds = compatibleKinds[activeBlock.type] || [];
    if (!asset.kind || !allowedKinds.includes(asset.kind)) {
      setNotice('That file type does not match the selected ' + activeBlock.type + ' block. Choose a compatible file instead.');
      return;
    }
    if (attachments.length >= 20 && !attachments.some((item) => item.storageKey === asset.storageKey)) {
      setNotice('This item already has the maximum of 20 managed attachments.');
      return;
    }
    updateBlock(activeMediaBlockId, {
      content: asset.url,
      title: activeBlock.title.trim() || asset.label,
    });
    setAttachments((items) => items.some((item) => item.storageKey === asset.storageKey)
      ? items
      : [...items, asset]);
    setMediaPickerOpen(false);
    setActiveMediaBlockId(null);
    setNotice('Added "' + asset.label + '" to the selected block. It will remain private until the draft is published.');
  };

  const persistDraft = async (proofToken: string) => {
    if (saving) return;
    setSaving(true); setNotice('');
    try {
      const token = await user.getIdToken(true);
      const metadata: Record<string, string | number | boolean> = {
        sourceTool: 'python-studio-web',
        contentLayout: 'visual-order',
        ...(isMcq ? {
          topicTitle, subtopicTitle,
          mcqA: mcqOptions.A, mcqB: mcqOptions.B, mcqC: mcqOptions.C, mcqD: mcqOptions.D,
          mcqCorrect, mcqExplanation,
        } : {}),
      };
      const response = await fetch('/api/admin/site-content', {
        method:'POST',
        headers:{ Authorization:'Bearer ' + token, 'Content-Type':'application/json', 'X-Admin-Reauth-Proof': proofToken },
        body:JSON.stringify({
          ...(editingId ? { id: editingId, version: editingVersion } : {}),
          contentType, destinationType, destinationId,
          title:title.trim(), summary:summary.trim(), body:markdown,
          subtype: isMcq ? 'mcq' : lessonLabel.trim().slice(0, 80),
          status:'draft',
          attachments,
          blocks:[{
            id:'python-web-visual-content', type:'text', text:markdown, visualBlocks:blocks,
          }],
          metadata,
        }),
      });
      const data = await response.json().catch(() => null) as { item?: ManagedSiteContent; error?: string } | null;
      if (!response.ok || !data?.item?.id) throw new Error(data?.error || 'The draft could not be saved.');
      setEditingId(data.item.id);
      setEditingVersion(data.item.version);
      setSavedDrafts((items) => [data.item!, ...items.filter((item) => item.id !== data.item!.id)]);
      setSelectedDraftId(data.item.id);
      onSaved('Saved protected draft "' + title.trim() + '" (' + data.item.id + ', version ' + data.item.version + '). It has not been published.');
      setNotice('Saved successfully. The draft remains hidden from students until it is published in the School Content Manager.');
    } catch (cause) {
      setNotice(cause instanceof Error ? cause.message : 'Draft save failed.');
    } finally { setSaving(false); }
  };

  const save = () => {
    if (!title.trim() || title.trim().length > 200 || summary.trim().length > 800 ||
        lessonLabel.trim().length > 80 || markdown.length > 80_000 ||
        blocks.length < 1 || blocks.length > 80 || attachments.length > 20 ||
        (!isNotice && !isResult && !chapterId) || !markdown.trim() || saving) {
      setNotice('Check the title, summary, lesson label, selected chapter and content limits before saving.');
      return;
    }
    if (isMcq && (
      !mcqOptions.A.trim() || !mcqOptions.B.trim() || !mcqOptions.C.trim() || !mcqOptions.D.trim() ||
      !['A', 'B', 'C', 'D'].includes(mcqCorrect)
    )) {
      setNotice('An MCQ draft requires four non-empty options and one correct answer.');
      return;
    }
    setReauthOpen(true);
  };

  return (
    <section className="space-y-4">
      <ReauthModal
        open={reauthOpen}
        user={user}
        actionLabel="Save Academic Content draft"
        reauthBinding={{ action: 'managed_site_content_save', resourceType: 'school_content', resourceId: '*' }}
        onClose={() => setReauthOpen(false)}
        onSuccess={async (proofToken) => {
          setReauthOpen(false);
          if (!proofToken) {
            setNotice('Password verification did not return a confirmation proof. No draft was saved. Please retry.');
            return;
          }
          await persistDraft(proofToken);
        }}
      />
      <SectionHeading
        title="Visual Content Builder"
        description="Build student-facing lessons from ordered text, LaTeX, diagrams and managed media. Save protected drafts, reopen them later, and preview the rendered student page before publishing."
        actions={
          <div className="flex flex-wrap gap-2">
            <button type="button" onClick={startNewDraft} className="min-h-9 rounded-lg border border-[#DCE5DC] px-3 text-xs font-semibold text-[#35453A]">New draft</button>
          </div>
        }
      />

      <div className="grid gap-3 rounded-2xl border border-[#E0E7E0] bg-white p-4 sm:grid-cols-2 xl:grid-cols-4">
        <label className="text-xs font-semibold">Existing Visual Builder draft
          <select value={selectedDraftId} onChange={(event) => setSelectedDraftId(event.target.value)} className="mt-1 min-h-10 w-full rounded-lg border border-[#D2DAD2] bg-white px-3 text-sm font-normal">
            <option value="">Select a saved draft…</option>
            {savedDrafts.map((item) => <option key={item.id} value={item.id}>{item.title} · v{item.version} · {item.status}</option>)}
          </select>
        </label>
        <div className="flex items-end gap-2">
          <button type="button" onClick={loadDraft} disabled={!selectedDraftId} className="min-h-10 rounded-lg bg-[#21652A] px-3 text-xs font-semibold text-white disabled:opacity-40">Load draft</button>
          <button type="button" onClick={() => void refreshDrafts()} disabled={loadingDrafts} className="min-h-10 rounded-lg border border-[#DCE5DC] px-3 text-xs font-semibold">{loadingDrafts ? 'Refreshing…' : 'Refresh'}</button>
        </div>
        <label className="text-xs font-semibold">Content type
          <select value={contentType} onChange={(event) => setContentType(event.target.value as ManagedContentType)} className="mt-1 min-h-10 w-full rounded-lg border border-[#D2DAD2] bg-white px-3 text-sm font-normal">
            <option value="note">Notes</option>
            <option value="question">Questions &amp; answers</option>
            <option value="important_question">Important questions</option>
            <option value="assignment">Assignments</option>
            <option value="resource">Learning resources / PDFs</option>
            <option value="notice">Notice / announcement</option>
            <option value="result">Examination results</option>
          </select>
        </label>
        <div className="flex items-end text-xs text-[#66736A]">
          {editingId ? <span>Editing protected draft <strong className="font-mono">{editingId}</strong> · v{editingVersion}</span> : <span>New content is saved privately as a protected draft.</span>}
        </div>
      </div>

      <div className="rounded-xl border border-[#DCE5DC] bg-[#F7F9F7] p-3 text-xs text-[#66736A]">
        School content uses the Grades 6–12 curriculum below. Bachelor's content (TU B.Sc. CSIT) remains in its separate protected CSIT manager so course, semester and unit identities are not mixed with school grades.
      </div>

      <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_310px]">
        <div className="space-y-3">
          <div className="grid gap-3 rounded-2xl border border-[#E0E7E0] bg-white p-4 sm:grid-cols-2">
            <label className="text-xs font-semibold">Title students will see
              <input value={title} onChange={(event) => setTitle(event.target.value)} maxLength={200} className="mt-1 min-h-10 w-full rounded-lg border border-[#D2DAD2] px-3 text-sm font-normal" placeholder="Lesson title / notes / resource title" />
            </label>
            <label className="text-xs font-semibold">Summary
              <input value={summary} onChange={(event) => setSummary(event.target.value)} maxLength={800} className="mt-1 min-h-10 w-full rounded-lg border border-[#D2DAD2] px-3 text-sm font-normal" placeholder="Optional short summary" />
            </label>
            {!['notice','result'].includes(contentType) && <>
              <label className="text-xs font-semibold">Grade (6–12)
                <select value={grade} onChange={(event) => setGrade(event.target.value)} className="mt-1 min-h-10 w-full rounded-lg border border-[#D2DAD2] bg-white px-3 text-sm font-normal">
                  {[...GRADES].sort((a, b) => Number(a.id) - Number(b.id)).map((item) => <option key={item.id} value={String(item.id)}>{item.name}</option>)}
                </select>
              </label>
              <label className="text-xs font-semibold">Subject
                <select value={subjectId} onChange={(event) => setSubjectId(event.target.value)} className="mt-1 min-h-10 w-full rounded-lg border border-[#D2DAD2] bg-white px-3 text-sm font-normal">
                  {gradeSubjects.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}
                </select>
              </label>
              <label className="text-xs font-semibold sm:col-span-2">Lesson / chapter
                <select value={chapterId} onChange={(event) => setChapterId(event.target.value)} className="mt-1 min-h-10 w-full rounded-lg border border-[#D2DAD2] bg-white px-3 text-sm font-normal">
                  <option value="">Select a lesson / chapter</option>
                  {chapters.map((item) => <option key={item.id} value={item.id}>{item.number}. {item.title}</option>)}
                </select>
              </label>
              <label className="text-xs font-semibold sm:col-span-2">Lesson section / topic label (optional)
                <input value={lessonLabel} onChange={(event) => setLessonLabel(event.target.value)} maxLength={80} className="mt-1 min-h-10 w-full rounded-lg border border-[#D2DAD2] px-3 text-sm font-normal" placeholder="e.g. Notes, Worked examples, Exercise 1" />
              </label>
            </>}
          </div>

          {isMcq && (
            <section className="rounded-2xl border border-[#DCE5DC] bg-white p-4 space-y-3">
              <div><h3 className="text-sm font-bold">MCQ details</h3><p className="mt-1 text-xs text-[#66736A]">The four options and correct answer are stored as controlled question metadata, not exposed as a public answer key in the body text.</p></div>
              <div className="grid gap-3 sm:grid-cols-2">
                <label className="text-xs font-semibold">Topic<input value={topicTitle} onChange={(event) => setTopicTitle(event.target.value)} maxLength={500} className="mt-1 min-h-10 w-full rounded-lg border px-3 text-sm font-normal" /></label>
                <label className="text-xs font-semibold">Subtopic<input value={subtopicTitle} onChange={(event) => setSubtopicTitle(event.target.value)} maxLength={500} className="mt-1 min-h-10 w-full rounded-lg border px-3 text-sm font-normal" /></label>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                {(['A','B','C','D'] as const).map((key) => <label key={key} className="text-xs font-semibold">Option {key}
                  <input value={mcqOptions[key]} onChange={(event) => setMcqOptions((current) => ({ ...current, [key]: event.target.value }))} maxLength={500} className="mt-1 min-h-10 w-full rounded-lg border px-3 text-sm font-normal" />
                </label>)}
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <label className="text-xs font-semibold">Correct answer
                  <select value={mcqCorrect} onChange={(event) => setMcqCorrect(event.target.value)} className="mt-1 min-h-10 w-full rounded-lg border bg-white px-3 text-sm font-normal">
                    <option value="">Select correct option</option>{(['A','B','C','D'] as const).map((key) => <option key={key} value={key}>{key}</option>)}
                  </select>
                </label>
                <label className="text-xs font-semibold">Explanation
                  <textarea value={mcqExplanation} onChange={(event) => setMcqExplanation(event.target.value)} rows={3} maxLength={8000} className="mt-1 w-full rounded-lg border p-3 text-sm font-normal" />
                </label>
              </div>
            </section>
          )}

          <div className="space-y-3">
            {blocks.map((block, index) => (
              <article
                key={block.id}
                draggable
                onDragStart={(event) => {
                  event.dataTransfer.effectAllowed = 'move';
                  event.dataTransfer.setData('text/plain', block.id);
                  setDraggingBlockId(block.id);
                }}
                onDragOver={(event) => {
                  event.preventDefault();
                  event.dataTransfer.dropEffect = 'move';
                }}
                onDrop={(event) => {
                  event.preventDefault();
                  const sourceId = event.dataTransfer.getData('text/plain');
                  if (sourceId) moveBlockById(sourceId, block.id);
                  setDraggingBlockId(null);
                }}
                onDragEnd={() => setDraggingBlockId(null)}
                className={'rounded-2xl border border-[#DCE5DC] bg-white p-4 cursor-grab active:cursor-grabbing ' + (draggingBlockId === block.id ? 'opacity-60' : '')}
              >
                <div className="flex flex-wrap items-center gap-2">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#EFF5EF] text-xs font-bold text-[#28632E]">{index + 1}</span>
                  <span className="min-w-0 flex-1 text-xs font-bold text-[#1D1D1F]">{BLOCK_TYPES.find((item) => item.type === block.type)?.label || block.type}</span>
                  <button type="button" onClick={() => moveBlock(index,-1)} disabled={index===0} aria-label="Move block up" className="rounded-md border p-1.5 disabled:opacity-30"><ArrowUp className="h-3.5 w-3.5" /></button>
                  <button type="button" onClick={() => moveBlock(index,1)} disabled={index===blocks.length-1} aria-label="Move block down" className="rounded-md border p-1.5 disabled:opacity-30"><ArrowDown className="h-3.5 w-3.5" /></button>
                  <button type="button" onClick={() => duplicateBlock(block)} aria-label="Duplicate block" className="rounded-md border p-1.5"><Copy className="h-3.5 w-3.5" /></button>
                  <button type="button" onClick={() => setBlocks((items) => items.filter((item) => item.id !== block.id))} aria-label="Delete block" className="rounded-md border border-red-200 p-1.5 text-red-700"><Trash2 className="h-3.5 w-3.5" /></button>
                </div>
                <div className="mt-3 grid gap-2">
                  {block.type !== 'paragraph' && <label className="text-[11px] font-semibold text-[#59665C]">Title / caption / alt text
                    <input value={block.title} onChange={(event) => updateBlock(block.id,{ title:event.target.value })} maxLength={500} className="mt-1 min-h-9 w-full rounded-lg border border-[#D2DAD2] px-3 text-xs font-normal" placeholder="Optional title, caption, image alternative text or code language" />
                  </label>}
                  <label className="text-[11px] font-semibold text-[#59665C]">{BLOCK_TYPES.find((item) => item.type === block.type)?.hint || 'Content'}
                    <textarea rows={block.type === 'paragraph' || block.type === 'equation' || block.type === 'code' || block.type === 'diagram' || block.type === 'table' ? 6 : 3} value={block.content} onChange={(event) => updateBlock(block.id,{ content:event.target.value })} className="mt-1 w-full rounded-lg border border-[#D2DAD2] p-3 font-mono text-xs leading-5 font-normal" placeholder={block.type === 'equation' ? 'Paste raw LaTeX or a full expression: $$…$$, \\[ … \\], \\( … \\), or $…$' : BLOCK_TYPES.find((item) => item.type === block.type)?.hint} />
                  </label>
                  {(['image','pdf','powerpoint','word','audio','video'] as BlockType[]).includes(block.type) ? (
                    <button type="button" onClick={() => { setActiveMediaBlockId(block.id); setMediaPickerOpen(true); }} className="inline-flex min-h-9 w-fit items-center gap-2 rounded-lg border border-[#BFD3C2] bg-[#F1F8F1] px-3 text-xs font-semibold text-[#21652A] hover:bg-[#E6F2E7]">
                      <ImagePlus className="h-4 w-4" /> Browse / upload managed media
                    </button>
                  ) : null}
                </div>
              </article>
            ))}
          </div>

          {mediaPickerOpen && (
            <section className="rounded-2xl border border-[#BFD3C2] bg-[#F7FAF7] p-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div><h3 className="text-sm font-bold text-[#1D1D1F]">Choose or upload media</h3><p className="mt-1 text-xs text-[#66736A]">Choose a compatible file and it will be attached to the selected Visual Builder block. Uploads still require administrator reauthentication.</p></div>
                <button type="button" onClick={() => { setMediaPickerOpen(false); setActiveMediaBlockId(null); }} className="min-h-9 rounded-lg border border-[#DCE5DC] px-3 text-xs font-semibold">Close media library</button>
              </div>
              <AdminMediaManager user={user} onSelectAsset={insertMediaIntoActiveBlock} />
            </section>
          )}

          <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[#E0E7E0] bg-white p-4">
            <span className="text-xs text-[#66736A]">{blocks.length} block(s) · {markdown.length.toLocaleString()} Markdown characters · {attachments.length} managed attachment(s)</span>
            <div className="flex flex-wrap gap-2">
              <button type="button" onClick={() => {
                const payload = {
                  schemaVersion: 2, contentType, destinationType, destinationId,
                  title: title.trim(), summary: summary.trim(), lessonLabel,
                  body: markdown, blocks, attachments,
                };
                const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
                const url = URL.createObjectURL(blob);
                const anchor = document.createElement('a');
                anchor.href = url;
                anchor.download = (title.trim().replace(/[^a-zA-Z0-9_-]+/g, '-').replace(/^-|-$/g, '') || 'nebnotes-content') + '.json';
                document.body.appendChild(anchor);
                anchor.click();
                anchor.remove();
                window.setTimeout(() => URL.revokeObjectURL(url), 1000);
              }} className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-[#DCE5DC] px-3 text-xs font-semibold text-[#35453A]"><FileText className="h-4 w-4" />Export JSON</button>
              <button type="button" onClick={() => setPreviewOpen((current) => !current)} disabled={!markdown.trim()} className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-[#DCE5DC] px-3 text-xs font-semibold text-[#35453A] disabled:opacity-40">{previewOpen ? 'Close student preview' : 'Preview as student'}</button>
              <button type="button" onClick={() => void save()} disabled={saving} className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-[#21652A] px-4 text-xs font-semibold text-white disabled:opacity-50"><Save className="h-4 w-4" />{saving ? 'Saving draft…' : editingId ? 'Update protected draft' : 'Save protected draft'}</button>
            </div>
          </div>

          {previewOpen && (
            <section className="rounded-2xl border border-[#BFD3C2] bg-white p-4 space-y-3" aria-label="Student preview">
              <div className="flex flex-wrap items-center justify-between gap-2"><div><h3 className="text-sm font-bold">Student view preview</h3><p className="mt-1 text-xs text-[#66736A]">Rendered with the site's Markdown, KaTeX and managed-media renderer. This preview does not publish the draft.</p></div>
                <div className="flex gap-2">{(['desktop','narrow'] as const).map((width) => <button key={width} type="button" aria-pressed={previewWidth === width} onClick={() => setPreviewWidth(width)} className="rounded-lg border px-3 py-1.5 text-xs font-semibold aria-pressed:bg-emerald-100">{width === 'desktop' ? 'Desktop' : 'Mobile'}</button>)}</div>
              </div>
              <StudentPreviewFrame width={previewWidth}>
                <article className="min-h-[400px] bg-white px-5 py-6 text-[#1D1D1F] sm:px-8">
                  <header className="mb-6 border-b border-[#E5E5EA] pb-4">
                    <h1 className="text-2xl font-bold">{title || 'Untitled learning resource'}</h1>
                    {summary ? <p className="mt-2 text-sm leading-6 text-[#66736A]">{summary}</p> : null}
                    {!isNotice && !isResult ? <p className="mt-2 text-xs text-[#6E6E73]">Grade {grade} · {gradeSubjects.find((item) => item.id === subjectId)?.name || 'Subject'} · {chapters.find((item) => item.id === chapterId)?.title || 'Lesson'}</p> : null}
                  </header>
                  <MathRenderer content={markdown} />
                </article>
              </StudentPreviewFrame>
            </section>
          )}

          {notice && <p role="status" className="rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs text-amber-900">{notice}</p>}
        </div>

        <aside className="h-fit rounded-2xl border border-[#DCE5DC] bg-white p-4">
          <h3 className="text-sm font-bold">Add a content block</h3>
          <p className="mt-1 text-xs leading-5 text-[#6B786D]">Choose a block type. Use the arrows or drag-and-drop to change the reading order.</p>
          <div className="mt-3 grid gap-1.5 sm:grid-cols-2 xl:grid-cols-1">
            {BLOCK_TYPES.map((item) => <button key={item.type} type="button" onClick={() => addBlock(item.type)} className="flex min-h-9 items-center justify-between rounded-lg border border-[#E4EAE4] px-3 text-left text-xs font-semibold text-[#35453A] hover:bg-[#F3F7F3]"><span>{item.label}</span><Plus className="h-3.5 w-3.5 text-[#2E7D32]" /></button>)}
          </div>
          <div className="mt-4 rounded-xl bg-[#F7F9F7] p-3">
            <h4 className="text-xs font-bold">Markdown source</h4>
            <pre className="mt-2 max-h-72 overflow-auto whitespace-pre-wrap break-words text-[10px] leading-4 text-[#5D695F]">{markdown || 'Your Markdown will appear here.'}</pre>
          </div>
          <div className="mt-4 rounded-xl bg-[#F7F9F7] p-3 text-xs text-[#66736A]">
            <h4 className="font-bold text-[#1D1D1F]">Student visibility</h4>
            <p className="mt-1 leading-5">The Visual Builder saves drafts only. Publish or change student visibility later in School Contents. Bachelor's courses and units are managed separately under the CSIT section.</p>
          </div>
        </aside>
      </div>
    </section>
  );
}
function BulkQuestionImporter({ user }: { user: User }) {
  const [grade, setGrade] = useState(String(GRADES[0]?.id || '12'));
  const subjects = useMemo(() => SUBJECTS.filter((subject) => String(subject.grade) === grade), [grade]);
  const [subjectId, setSubjectId] = useState(subjects[0]?.id || '');
  const chapters = useMemo(() => CHAPTERS.filter((chapter) => chapter.subjectId === subjectId), [subjectId]);
  const [chapterId, setChapterId] = useState(chapters[0]?.id || '');
  const [source, setSource] = useState('');
  const [records, setRecords] = useState<Array<{number:string;question:string;answer:string}>>([]);
  const [nextIndex, setNextIndex] = useState(0);
  const [busy, setBusy] = useState(false);
  const [reauthOpen, setReauthOpen] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => { if (!subjects.some((item) => item.id === subjectId)) setSubjectId(subjects[0]?.id || ''); }, [subjects, subjectId]);
  useEffect(() => { if (!chapters.some((item) => item.id === chapterId)) setChapterId(chapters[0]?.id || ''); }, [chapters, chapterId]);

  const parse = () => {
    try {
      const parsed = parseQuestionBank(source);
      if (parsed.some((item) => item.question.length + item.answer.length > 79_900)) throw new Error('Each imported question and answer must fit within the 80,000-character server limit.');
      setRecords(parsed); setNextIndex(0); setMessage('Detected ' + parsed.length + ' complete question-and-answer pairs. Review the sample before saving.');
    } catch (cause) { setMessage(cause instanceof Error ? cause.message : 'Could not parse this question bank.'); }
  };

  const persistNextBatch = async () => {
    if (!chapterId || busy || nextIndex >= records.length) return;
    setBusy(true); setMessage('');
    const batch = records.slice(nextIndex, nextIndex + 40);
    let saved = 0;
    try {
      const token = await user.getIdToken(true);
      for (const item of batch) {
        const body = '**Question:**\n\n' + item.question + '\n\n**Answer / Solution:**\n\n' + item.answer;
        const response = await fetch('/api/admin/site-content', {
          method:'POST',
          headers:{ Authorization:'Bearer ' + token, 'Content-Type':'application/json' },
          body:JSON.stringify({
            contentType:'question', destinationType:'chapter', destinationId:chapterId,
            title:('Question ' + item.number + ': ' + item.question).slice(0,200),
            summary:'Grade ' + grade + ' · ' + (subjects.find((subject) => subject.id === subjectId)?.name || '') + ' · Bulk imported Q&A',
            body, subtype:'question-answer', status:'draft',
          }),
        });
        const result = await response.json().catch(() => null) as { error?:string } | null;
        if (!response.ok) throw new Error((result?.error || 'Save failed') + ' (saved ' + saved + ' of ' + batch.length + ' in this batch).');
        saved += 1;
      }
      const newIndex = nextIndex + saved;
      setNextIndex(newIndex);
      setMessage('Saved ' + newIndex + ' / ' + records.length + ' questions as protected drafts. ' + (newIndex < records.length ? 'Select Save next batch to continue.' : 'Import complete. Nothing was published.'));
    } catch (cause) {
      setNextIndex((index) => index + saved);
      setMessage(cause instanceof Error ? cause.message : 'Bulk import stopped.');
    } finally { setBusy(false); }
  };

  const saveNextBatch = () => {
    if (!chapterId || busy || nextIndex >= records.length) return;
    setReauthOpen(true);
  };

  return (
    <section className="space-y-4">
      <ReauthModal
        open={reauthOpen}
        user={user}
        actionLabel="Save the next batch of Q&A drafts"
        onClose={() => setReauthOpen(false)}
        onSuccess={async () => { setReauthOpen(false); await persistNextBatch(); }}
      />
      <SectionHeading title="Bulk Question & Answer Import" description="Paste a labelled Q&A bank once. This deterministic parser preserves the authored question, Markdown, LaTeX and answer text. The browser saves batches of 40 to stay below the existing API rate limit; up to 250 pairs can be queued." />
      <div className="grid gap-3 rounded-2xl border border-[#E0E7E0] bg-white p-4 sm:grid-cols-3">
        <label className="text-xs font-semibold">Grade<select value={grade} onChange={(event) => setGrade(event.target.value)} className="mt-1 min-h-10 w-full rounded-lg border px-3 text-sm font-normal">{GRADES.map((item)=><option key={item.id} value={String(item.id)}>{item.name}</option>)}</select></label>
        <label className="text-xs font-semibold">Subject<select value={subjectId} onChange={(event) => setSubjectId(event.target.value)} className="mt-1 min-h-10 w-full rounded-lg border px-3 text-sm font-normal">{subjects.map((item)=><option key={item.id} value={item.id}>{item.name}</option>)}</select></label>
        <label className="text-xs font-semibold sm:col-span-1">Chapter<select value={chapterId} onChange={(event) => setChapterId(event.target.value)} className="mt-1 min-h-10 w-full rounded-lg border px-3 text-sm font-normal"><option value="">Select chapter</option>{chapters.map((item)=><option key={item.id} value={item.id}>{item.number}. {item.title}</option>)}</select></label>
      </div>
      <div className="rounded-2xl border border-[#E0E7E0] bg-white p-4">
        <label htmlFor="bulk-qa-source" className="text-xs font-bold">Paste questions and answers</label>
        <textarea id="bulk-qa-source" rows={14} value={source} onChange={(event)=>setSource(event.target.value)} className="mt-2 w-full rounded-xl border border-[#D2DAD2] p-3 font-mono text-xs leading-5" placeholder={'Q1: Define an algorithm.\n\nAnswer: An algorithm is a finite sequence of well-defined steps...\n\nQ2: Explain ...\n\nSolution: ...'} />
        <div className="mt-3 flex flex-wrap gap-2">
          <button type="button" onClick={parse} disabled={!source.trim()} className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-[#21652A] px-4 text-xs font-semibold text-white"><Search className="h-4 w-4" /> Parse and preview</button>
          <button type="button" onClick={()=>{setSource('');setRecords([]);setNextIndex(0);setMessage('');}} className="min-h-10 rounded-lg border border-[#DCE5DC] px-4 text-xs font-semibold">Clear</button>
        </div>
      </div>
      {records.length > 0 && <div className="rounded-2xl border border-[#E0E7E0] bg-white p-4">
        <div className="flex flex-wrap items-center justify-between gap-2"><div><h3 className="text-sm font-bold">Import preview</h3><p className="mt-1 text-xs text-[#66736A]">{records.length} detected · {nextIndex} saved · {records.length-nextIndex} remaining</p></div><button type="button" onClick={()=>void saveNextBatch()} disabled={busy || nextIndex>=records.length || !chapterId} className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-[#21652A] px-4 text-xs font-semibold text-white disabled:opacity-50"><Save className="h-4 w-4" />{busy?'Saving…':'Save next batch ('+Math.min(40,records.length-nextIndex)+')'}</button></div>
        <div className="mt-3 max-h-[65vh] space-y-2 overflow-y-auto">
          {records.map((item,index)=>(
            <details key={item.number+'-'+index} open={index===0} className="rounded-xl border border-[#E5EAE5] bg-[#F7F9F7] p-3">
              <summary className="flex cursor-pointer list-none flex-wrap items-center justify-between gap-2 text-xs font-semibold text-[#26352B]">
                <span>Question {item.number} · {item.question.slice(0,120) || 'Empty question'}{item.question.length>120?'…':''}</span>
                <span className="text-[10px] font-bold uppercase text-[#2E7D32]">{index<nextIndex?'Saved draft':'Ready to review'}</span>
              </summary>
              <div className="mt-3 grid gap-3">
                <label className="text-[11px] font-semibold text-[#53645A]">Question number
                  <input value={item.number} disabled={index<nextIndex} onChange={(event)=>setRecords((items)=>items.map((record,recordIndex)=>recordIndex===index?{...record,number:event.target.value}:record))} className="mt-1 min-h-9 w-full rounded-lg border border-[#D2DAD2] bg-white px-3 text-xs font-normal disabled:bg-[#F1F1F1]" />
                </label>
                <label className="text-[11px] font-semibold text-[#53645A]">Complete question
                  <textarea rows={4} value={item.question} disabled={index<nextIndex} onChange={(event)=>setRecords((items)=>items.map((record,recordIndex)=>recordIndex===index?{...record,question:event.target.value}:record))} className="mt-1 w-full rounded-lg border border-[#D2DAD2] bg-white p-3 text-xs font-normal leading-5 disabled:bg-[#F1F1F1]" />
                </label>
                <label className="text-[11px] font-semibold text-[#53645A]">Complete answer / solution
                  <textarea rows={5} value={item.answer} disabled={index<nextIndex} onChange={(event)=>setRecords((items)=>items.map((record,recordIndex)=>recordIndex===index?{...record,answer:event.target.value}:record))} className="mt-1 w-full rounded-lg border border-[#D2DAD2] bg-white p-3 text-xs font-normal leading-5 disabled:bg-[#F1F1F1]" />
                </label>
                <div className="flex flex-wrap justify-between gap-2 text-[10px] text-[#66736A]">
                  <span>{item.question.length.toLocaleString()} question characters · {item.answer.length.toLocaleString()} answer characters</span>
                  <button type="button" disabled={index<nextIndex} onClick={()=>setRecords((items)=>items.filter((_record,recordIndex)=>recordIndex!==index))} className="rounded-lg border border-red-200 px-3 py-1.5 font-semibold text-red-700 disabled:cursor-not-allowed disabled:opacity-40">Exclude this question</button>
                </div>
              </div>
            </details>
          ))}
        </div>
      </div>}
      {message && <p role="status" className="rounded-xl border border-[#DCE5DC] bg-white p-3 text-xs leading-5 text-[#526256]">{message}</p>}
    </section>
  );
}

type ParsedTwoSourceMcq = {
  number: string;
  question: string;
  options: Record<'A' | 'B' | 'C' | 'D', string>;
  correctOptionKey: 'A' | 'B' | 'C' | 'D' | null;
  explanation: string;
  marks: number;
  reviewReasons: string[];
};

function parseTwoSourceQuestions(source: string): Array<Omit<ParsedTwoSourceMcq, 'correctOptionKey' | 'explanation' | 'reviewReasons'>> {
  const output: Array<Omit<ParsedTwoSourceMcq, 'correctOptionKey' | 'explanation' | 'reviewReasons'>> = [];
  let current: { number:string; prompt:string[]; options:Record<'A'|'B'|'C'|'D',string>; marks:number } | null = null;
  const finish = () => {
    if (!current) return;
    const question = current.prompt.join('\n').trim();
    output.push({ number:current.number, question, options:{...current.options}, marks:current.marks });
    current = null;
  };
  for (const raw of source.split(/\r?\n/)) {
    const line = raw.trim();
    if (!line) {
      if (current) current.prompt.push('');
      continue;
    }
    const q = line.match(/^(?:Q(?:uestion)?\.?\s*(?:No\.?\s*)?(\d{1,3})\s*[:.)-]?\s*|(\d{1,3})[.)]\s+)(.*)$/i);
    const option = line.match(/^([A-D])[).:\]]\s*(.+)$/i);
    const marks = line.match(/^(?:Marks?|Full marks?)\s*:\s*(\d+(?:\.\d+)?)$/i);
    if (q) {
      finish();
      current = {
        number:q[1] || q[2] || String(output.length+1),
        prompt:q[3] ? [q[3]] : [],
        options:{A:'',B:'',C:'',D:''},
        marks:1,
      };
      continue;
    }
    if (!current) continue;
    if (option) {
      current.options[option[1].toUpperCase() as 'A'|'B'|'C'|'D'] = option[2].trim();
      continue;
    }
    if (marks) {
      current.marks = Number(marks[1]);
      continue;
    }
    current.prompt.push(line);
  }
  finish();
  return output;
}

function parseTwoSourceAnswerKey(source: string): Map<string,{ key:'A'|'B'|'C'|'D'; explanation:string; duplicate?:boolean }> {
  const answers = new Map<string,{ key:'A'|'B'|'C'|'D'; explanation:string; duplicate?:boolean }>();
  let activeNumber = '';
  for (const raw of source.split(/\r?\n/)) {
    const line = raw.trim();
    if (!line) continue;
    const match = line.match(/^(?:Q(?:uestion)?\s*)?(\d{1,3})\s*[:.)=|\-]\s*([A-D])(?:\s*(?:[-|:]\s*)(.*))?$/i);
    if (match) {
      activeNumber = String(Number(match[1]));
      if (!answers.has(activeNumber)) {
        answers.set(activeNumber, { key:match[2].toUpperCase() as 'A'|'B'|'C'|'D', explanation:match[3]?.trim() || '' });
      } else {
        const existing = answers.get(activeNumber)!;
        existing.duplicate = true;
      }
      continue;
    }
    const explanation = line.match(/^(?:Explanation|Reason|Why)\s*:\s*(.*)$/i);
    if (explanation && activeNumber && answers.has(activeNumber)) {
      const previous = answers.get(activeNumber)!;
      previous.explanation = [previous.explanation, explanation[1]].filter(Boolean).join('\n');
      continue;
    }
    if (activeNumber && answers.has(activeNumber)) {
      const previous = answers.get(activeNumber)!;
      previous.explanation = [previous.explanation, line].filter(Boolean).join('\n');
    }
  }
  return answers;
}

function TwoSourceMcqImporter({ user }: { user: User }) {
  const [grade, setGrade] = useState(String(SUBJECTS[0]?.grade ?? GRADES[0]?.id ?? '12'));
  const gradeSubjects = useMemo(() => SUBJECTS.filter((subject) => String(subject.grade) === grade), [grade]);
  const [subjectId, setSubjectId] = useState(gradeSubjects[0]?.id || '');
  const subjectChapters = useMemo(() => CHAPTERS.filter((chapter) => chapter.subjectId === subjectId), [subjectId]);
  const [chapterId, setChapterId] = useState(subjectChapters[0]?.id || '');
  const [topic, setTopic] = useState('');
  const [subtopic, setSubtopic] = useState('');
  const [difficulty, setDifficulty] = useState<'easy'|'medium'|'hard'>('medium');
  const [questionSource, setQuestionSource] = useState('');
  const [answerSource, setAnswerSource] = useState('');
  const [records, setRecords] = useState<ParsedTwoSourceMcq[]>([]);
  const [nextIndex, setNextIndex] = useState(0);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [reauthOpen, setReauthOpen] = useState(false);

  useEffect(() => {
    if (!gradeSubjects.some((subject) => subject.id === subjectId)) setSubjectId(gradeSubjects[0]?.id || '');
  }, [gradeSubjects, subjectId]);

  useEffect(() => {
    if (!subjectChapters.some((chapter) => chapter.id === chapterId)) setChapterId(subjectChapters[0]?.id || '');
  }, [subjectChapters, chapterId]);

  const parse = () => {
    setError(''); setMessage('');
    try {
      const questions = parseTwoSourceQuestions(questionSource);
      const answers = parseTwoSourceAnswerKey(answerSource);
      if (!questions.length) throw new Error('No questions found. Start each prompt with Q1:, Question 1:, or 1.');
      const seen = new Set<string>();
      const combined = questions.map((question) => {
        const number = String(Number(question.number));
        const reviewReasons:string[] = [];
        if (!question.question) reviewReasons.push('Missing question prompt');
        if (question.question.length > 80_000) reviewReasons.push('Question exceeds the 80,000-character limit');
        if (seen.has(number)) reviewReasons.push('Duplicate question number');
        seen.add(number);
        (['A','B','C','D'] as const).forEach((key) => {
          if (!question.options[key]) reviewReasons.push('Missing option '+key);
          else if (question.options[key].length > 500) reviewReasons.push('Option '+key+' exceeds 500 characters');
        });
        const keyed = answers.get(number);
        if (!keyed) reviewReasons.push('Answer key entry missing');
        if (keyed?.duplicate) reviewReasons.push('Duplicate answer key entry');
        if ((keyed?.explanation || '').length > 500) reviewReasons.push('Explanation exceeds 500 characters');
        if (question.marks <= 0 || !Number.isFinite(question.marks)) reviewReasons.push('Invalid marks');
        return {
          ...question,
          number,
          correctOptionKey:keyed?.key || null,
          explanation:keyed?.explanation || '',
          reviewReasons,
        };
      });
      const extraAnswers = Array.from(answers.keys()).filter((number) => !seen.has(number));
      if (extraAnswers.length) setMessage('Answer key contains number(s) not found in the question list: ' + extraAnswers.join(', ') + '. Those entries were not attached to another question.');
      setRecords(combined);
      setNextIndex(0);
      const flagged = combined.filter((item) => item.reviewReasons.length).length;
      setMessage((previous) => [previous, 'Matched '+combined.length+' question(s) by number. '+flagged+' require review.'].filter(Boolean).join(' '));
    } catch (cause) {
      setRecords([]);
      setError(cause instanceof Error ? cause.message : 'Could not parse the two sources.');
    }
  };

  const saveBatch = async () => {
    if (!user || !chapterId || busy || !records.length) return;
    if (records.some((item) => item.reviewReasons.length)) {
      setError('Resolve every NEEDS REVIEW item before queueing this batch.');
      return;
    }
    setBusy(true); setError(''); setMessage('');
    const batch = records.slice(nextIndex,nextIndex+35);
    let saved=0;
    try {
      const token = await user.getIdToken(true);
      for (const item of batch) {
        const response = await fetch('/api/admin/site-content', {
          method:'POST',
          headers:{ Authorization:'Bearer '+token, 'Content-Type':'application/json' },
          body:JSON.stringify({
            contentType:'question', subtype:'mcq', destinationType:'chapter', destinationId:chapterId,
            title:item.question.slice(0,200), body:item.question, summary:'',
            status:'needs_review',
            metadata:{
              mcqA:item.options.A, mcqB:item.options.B, mcqC:item.options.C, mcqD:item.options.D,
              mcqCorrect:item.correctOptionKey, mcqExplanation:item.explanation, mcqMarks:item.marks,
              topicTitle:topic.trim(), subtopicTitle:subtopic.trim(), mcqDifficulty:difficulty,
            },
          }),
        });
        const result = await response.json().catch(() => null) as { error?:string } | null;
        if (!response.ok) throw new Error((result?.error || 'MCQ save failed')+'. Queued '+saved+' of '+batch.length+' in this batch.');
        saved+=1;
      }
      const index=nextIndex+saved;
      setNextIndex(index);
      setMessage('Queued '+index+' / '+records.length+' MCQs for editorial review. No item was published.');
    } catch (cause) {
      setNextIndex((index)=>index+saved);
      setError(cause instanceof Error ? cause.message : 'MCQ batch save stopped.');
    } finally { setBusy(false); }
  };

  return (
    <div className="rounded-2xl border border-[#DCE5DC] bg-white p-5 space-y-4">
      <ReauthModal
        open={reauthOpen}
        user={user}
        actionLabel={'Queue '+Math.min(35,Math.max(0,records.length-nextIndex))+' matched MCQ(s) for editorial review'}
        onClose={()=>setReauthOpen(false)}
        onSuccess={async()=>{ setReauthOpen(false); await saveBatch(); }}
      />
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div><h3 className="text-sm font-bold">Two-source MCQ batch importer</h3><p className="mt-1 text-xs leading-5 text-[#66736A]">Paste questions/options and the separate answer key/explanations. Matching is deterministic by question number; unmatched or incomplete entries are flagged and cannot be queued.</p></div>
        <span className="rounded-lg bg-[#EFF5EF] px-2.5 py-1.5 text-[10px] font-bold text-[#28632E]">Up to 250 parsed · 35 per save batch</span>
      </div>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        <label className="text-xs font-semibold">1. Grade<select value={grade} onChange={(event)=>setGrade(event.target.value)} className="mt-1 min-h-10 w-full rounded-lg border border-[#D2DAD2] bg-white px-3 text-sm font-normal">{[...GRADES].sort((a,b)=>Number(a.id)-Number(b.id)).map((item)=><option key={item.id} value={String(item.id)}>{item.name}</option>)}</select></label>
        <label className="text-xs font-semibold">2. Subject<select value={subjectId} onChange={(event)=>setSubjectId(event.target.value)} className="mt-1 min-h-10 w-full rounded-lg border border-[#D2DAD2] bg-white px-3 text-sm font-normal"><option value="">Choose subject</option>{gradeSubjects.map((subject)=><option key={subject.id} value={subject.id}>{subject.name}</option>)}</select></label>
        <label className="text-xs font-semibold">3. Chapter / Lesson<select value={chapterId} onChange={(event)=>setChapterId(event.target.value)} className="mt-1 min-h-10 w-full rounded-lg border border-[#D2DAD2] bg-white px-3 text-sm font-normal"><option value="">Choose chapter</option>{subjectChapters.map((chapter)=><option key={chapter.id} value={chapter.id}>{chapter.title}</option>)}</select></label>
        <label className="text-xs font-semibold">Topic<input value={topic} onChange={(event)=>setTopic(event.target.value)} maxLength={200} className="mt-1 min-h-10 w-full rounded-lg border border-[#D2DAD2] px-3 text-sm font-normal" placeholder="Optional topic" /></label>
        <label className="text-xs font-semibold">Subtopic<input value={subtopic} onChange={(event)=>setSubtopic(event.target.value)} maxLength={200} className="mt-1 min-h-10 w-full rounded-lg border border-[#D2DAD2] px-3 text-sm font-normal" placeholder="Optional subtopic" /></label>
        <label className="text-xs font-semibold sm:col-span-2">Difficulty<select value={difficulty} onChange={(event)=>setDifficulty(event.target.value as 'easy'|'medium'|'hard')} className="mt-1 min-h-10 w-full rounded-lg border border-[#D2DAD2] bg-white px-3 text-sm font-normal"><option value="easy">Easy</option><option value="medium">Medium</option><option value="hard">Hard</option></select></label>
      </div>
      <div className="grid gap-3 lg:grid-cols-2">
        <label className="text-xs font-semibold">Source 1 · Questions and A–D options<textarea value={questionSource} onChange={(event)=>setQuestionSource(event.target.value)} rows={11} className="mt-1 w-full rounded-xl border border-[#D2DAD2] p-3 font-mono text-xs leading-5 font-normal" placeholder={'Q. 1. Question prompt\\nA) Option A\\nB) Option B\\nC) Option C\\nD) Option D\\n\\nQ. 2. ...'} /></label>
        <label className="text-xs font-semibold">Source 2 · Answer key and explanations<textarea value={answerSource} onChange={(event)=>setAnswerSource(event.target.value)} rows={11} className="mt-1 w-full rounded-xl border border-[#D2DAD2] p-3 font-mono text-xs leading-5 font-normal" placeholder={'1: C - Explanation for question 1\\n2: A - Explanation for question 2\\n\\nExplanation: additional details'} /></label>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <button type="button" onClick={parse} disabled={!questionSource.trim() || !answerSource.trim()} className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-[#21652A] px-4 text-xs font-semibold text-white"><Search className="h-4 w-4" />Match and validate</button>
        <button type="button" onClick={()=>{setQuestionSource('');setAnswerSource('');setRecords([]);setNextIndex(0);setMessage('');setError('');}} className="min-h-10 rounded-lg border border-[#DCE5DC] px-4 text-xs font-semibold">Clear sources</button>
      </div>
      {records.length>0 && <div className="rounded-xl border border-[#E1E8E1] p-3">
        <div className="flex flex-wrap items-center justify-between gap-2"><div><div className="text-xs font-bold">Matched preview</div><div className="mt-1 text-[11px] text-[#6B786D]">{records.length} parsed · {records.filter((item)=>!item.reviewReasons.length).length} ready · {records.filter((item)=>item.reviewReasons.length).length} NEEDS REVIEW · {nextIndex} queued</div></div><button type="button" onClick={()=>setReauthOpen(true)} disabled={busy || !chapterId || records.some((item)=>item.reviewReasons.length) || nextIndex>=records.length} className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-[#21652A] px-4 text-xs font-semibold text-white disabled:opacity-40"><ShieldCheck className="h-4 w-4" />{busy?'Queueing…':'Queue next batch'}</button></div>
        <div className="mt-3 max-h-[360px] space-y-2 overflow-y-auto">{records.map((item,index)=><div key={item.number+'-'+index} className="rounded-lg bg-[#F7F9F7] p-3"><div className="flex items-start justify-between gap-2"><span className="text-xs font-bold">Q{item.number} · {item.question.slice(0,180)}</span><span className={'shrink-0 rounded px-2 py-1 text-[9px] font-bold '+(item.reviewReasons.length?'bg-amber-100 text-amber-900':'bg-green-100 text-green-900')}>{item.reviewReasons.length?'NEEDS REVIEW':'READY'}</span></div><div className="mt-2 grid grid-cols-2 gap-1 text-[10px] text-[#657166]">{(['A','B','C','D'] as const).map((key)=><div key={key}>{key}) {item.options[key] || '—'}</div>)}</div>{item.reviewReasons.length>0&&<p className="mt-2 text-[10px] text-amber-900">{item.reviewReasons.join(' · ')}</p>}</div>)}</div>
      </div>}
      {message && <p role="status" className="rounded-xl border border-[#DCE5DC] bg-[#F7F9F7] p-3 text-xs text-[#526256]">{message}</p>}
      {error && <p role="alert" className="rounded-xl border border-red-200 bg-red-50 p-3 text-xs text-red-800">{error}</p>}
    </div>
  );
}

function PublishingStatus({ user }: { user: User }) {
  const [loading, setLoading] = useState(false);
  const [available, setAvailable] = useState<boolean | null>(null);
  const [reason, setReason] = useState('Not checked');
  const [events, setEvents] = useState<Array<{ actionType?:string; description?:string; createdAt?:string }>>([]);
  const refresh = useCallback(async () => {
    setLoading(true);
    try {
      const token = await user.getIdToken();
      const response = await fetch('/api/admin/activity?includeGithub=true', { headers:{ Authorization:'Bearer '+token }, cache:'no-store' });
      const data = await response.json().catch(() => null) as { githubSync?:{available?:boolean;reason?:string}; events?:Array<{actionType?:string;description?:string;createdAt?:string}> } | null;
      if (!response.ok) throw new Error('GitHub activity endpoint returned HTTP ' + response.status);
      setAvailable(data?.githubSync?.available ?? false);
      setReason(data?.githubSync?.reason || (data?.githubSync?.available ? 'GitHub activity endpoint is responding.' : 'GitHub server integration is not configured or not reachable.'));
      setEvents(Array.isArray(data?.events) ? data.events.slice(0,8) : []);
    } catch (cause) {
      setAvailable(false);
      setReason(cause instanceof Error ? cause.message : 'Could not check GitHub activity.');
    } finally { setLoading(false); }
  }, [user]);
  useEffect(()=>{void refresh();},[refresh]);

  return (
    <section className="space-y-4">
      <SectionHeading title="GitHub Publishing & Deployment" description="Inspect the website-side GitHub connection and understand the safe publishing boundary." actions={<button type="button" onClick={()=>void refresh()} disabled={loading} className="inline-flex min-h-9 items-center gap-2 rounded-lg border border-[#DCE5DC] bg-white px-3 text-xs font-semibold"><RefreshCw className={'h-3.5 w-3.5 '+(loading?'animate-spin':'')} />Refresh status</button>} />
      <div className="grid gap-3 md:grid-cols-2">
        <div className="rounded-2xl border border-[#E0E7E0] bg-white p-5"><div className="text-xs font-semibold text-[#647166]">GitHub activity integration</div><div className="mt-2 flex items-center gap-2 text-sm font-bold">{available===true?<CheckCircle2 className="h-4 w-4 text-green-700" />:<Activity className="h-4 w-4 text-amber-700" />}{available===true?'Available':'Not verified'}</div><p className="mt-2 text-xs leading-5 text-[#66736A]">{reason}</p></div>
        <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5"><h3 className="text-sm font-bold text-amber-950">Create PR from the desktop Studio</h3><p className="mt-2 text-xs leading-5 text-amber-900">The desktop publisher creates an isolated branch and pull request using your local Git worktree and GitHub CLI authentication. The Cloudflare browser runtime cannot access your local Git checkout. This Web Edition will not collect a GitHub PAT or push directly to master.</p><Link href="https://github.com/krishnakumar-hq/nebnotes/tree/master/tools/python-studio" target="_blank" className="mt-3 inline-flex min-h-9 items-center rounded-lg bg-amber-900 px-3 text-xs font-semibold text-white">Open desktop Studio source</Link></div>
      </div>
      <div className="rounded-2xl border border-[#E0E7E0] bg-white p-5"><h3 className="text-sm font-bold">Recent website activity</h3>{events.length? <div className="mt-3 divide-y divide-[#EDF0ED]">{events.map((event,index)=><div key={index} className="py-2"><div className="text-xs font-semibold">{event.description || event.actionType || 'Admin event'}</div><div className="mt-1 text-[10px] text-[#879188]">{event.createdAt ? new Date(event.createdAt).toLocaleString() : event.actionType || ''}</div></div>)}</div>:<p className="mt-2 text-xs text-[#68756A]">No recent events returned by the activity endpoint.</p>}</div>
    </section>
  );
}
) && source.endsWith('  const title = block.title.trim();
  const value = block.content.trim();
  switch (block.type) {
    case 'heading': return title ? '## ' + title : value ? '## ' + value : '';
    case 'paragraph': return value;
    case 'equation': return value ? '$$\n' + value + '\n$$' : '';
    case 'list': return value.split(/\r?\n/).filter(Boolean).map((line) => '- ' + line.replace(/^\s*[-*]\s*/, '')).join('\n');
    case 'table': return value;
    case 'image': return value ? '![' + (title || 'Learning image') + '](' + value + ')' : '';
    case 'diagram': return value ? '\`\`\`mermaid\n' + value + '\n\`\`\`' + (title ? '\n\n*' + title + '*' : '') : '';
    case 'pdf': return value ? '@[pdf](' + value + '|' + (title || 'PDF document') + ')' : '';
    case 'powerpoint': return value ? '@[slides](' + value + '|' + (title || 'Presentation') + ')' : '';
    case 'word': return value ? '@[docx](' + value + '|' + (title || 'Word document') + ')' : '';
    case 'audio': return value ? '@[audio](' + value + '|' + (title || 'Audio resource') + ')' : '';
    case 'video': return value ? '@[video](' + value + '|' + (title || 'Video') + ')' : '';
    case 'link': return value ? '[' + (title || value) + '](' + value + ')' : '';
    case 'code': return value ? '\`\`\`text\n' + value + '\n\`\`\`' : '';
    case 'callout': return value ? '> **' + (title || 'Note') + ':**\n' + value.split(/\r?\n/).map((line) => '> ' + line).join('\n') : '';
    default: return value;
  }
}

function parseQuestionBank(source: string): Array<{ number: string; question: string; answer: string }> {
  const records: Array<{ number: string; question: string; answer: string }> = [];
  let current: { number: string; question: string[]; answer: string[]; bareNumbered: boolean } | null = null;
  let mode: 'question' | 'answer' | null = null;
  let previousBlank = true;
  const finish = () => {
    if (!current) return;
    const question = current.question.join('\n').trim();
    const answer = current.answer.join('\n').trim();
    if (!question || !answer) throw new Error('Question ' + current.number + ' is incomplete. Every item needs both a question and an Answer / Solution section.');
    records.push({ number: current.number, question, answer });
    current = null;
    mode = null;
  };

  for (const raw of source.split(/\r?\n/)) {
    const line = raw.trimEnd();
    const clean = line.trim();
    if (!clean) {
      if (current && mode) (mode === 'question' ? current.question : current.answer).push('');
      previousBlank = true;
      continue;
    }
    const labelledQuestion = clean.match(/^(?:Q(?:uestion)?\.?\s*(?:No\.?\s*)?(\d{1,3})\s*[:.)-]?\s*)(.*)$/i);
    const numberedQuestion = clean.match(/^(\d{1,3})[.)]\s+(.+)$/);
    const answer = clean.match(/^(?:Ans(?:wer)?|Solution|Soln|उत्तर)\s*(?:No\.?\s*)?\d*\s*[:.)-]?\s*(.*)$/i);
    const startsNewBareQuestion = Boolean(
      numberedQuestion &&
      (!current || (mode === 'answer' && previousBlank && current.bareNumbered))
    );

    if (labelledQuestion || startsNewBareQuestion) {
      if (current) {
        if (mode !== 'answer') throw new Error('A new question was found before the previous question had an answer.');
        finish();
      }
      const number = labelledQuestion?.[1] || numberedQuestion?.[1] || String(records.length + 1);
      const text = labelledQuestion?.[2] || numberedQuestion?.[2] || '';
      current = {
        number,
        question: text ? [text] : [],
        answer: [],
        bareNumbered: !labelledQuestion,
      };
      mode = 'question';
      previousBlank = false;
      continue;
    }
    if (answer && current && mode === 'question') {
      if (!current.question.join('\n').trim()) throw new Error('Question ' + current.number + ' has no question text.');
      mode = 'answer';
      if (answer[1]) current.answer.push(answer[1]);
      previousBlank = false;
      continue;
    }
    if (!current) {
      if (/^#{1,6}\s/.test(clean)) { previousBlank = false; continue; }
      throw new Error('Could not identify a question. Start items with Q1:, Question 1:, or 1. Question text.');
    }
    (mode === 'answer' ? current.answer : current.question).push(line);
    previousBlank = false;
  }
  finish();
  if (!records.length) throw new Error('No complete question-and-answer pairs were found.');
  if (records.length > 250) throw new Error('The Web Studio accepts up to 250 pairs per import. Split the source into smaller packages.');
  return records;
}

function SectionHeading({ title, description, actions }: { title: string; description?: string; actions?: ReactNode }) {
  return (
    <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#E5EAE5] pb-4">
      <div>
        <h2 className="text-lg font-bold text-[#1D1D1F]">{title}</h2>
        {description ? <p className="mt-1 max-w-3xl text-sm leading-6 text-[#66736A]">{description}</p> : null}
      </div>
      {actions}
    </div>
  );
}

export function PythonStudioWorkspace({ onOpenBachelor, onLockComplete }: { onOpenBachelor: () => void; onLockComplete: () => void }) {
  const router = useRouter();
  const { user, loading } = useAuth();
  const [view, setView] = useState<StudioView>('school');
  const [schoolInitialContentId, setSchoolInitialContentId] = useState<string | undefined>();
  const [selectedTemplate, setSelectedTemplate] = useState<StudioTemplate | null>(null);
  const [workspaceMessage, setWorkspaceMessage] = useState('');
  const [lockBusy, setLockBusy] = useState(false);
  const [sessionVerified, setSessionVerified] = useState(false);

  const lockStudio = useCallback(async () => {
    setLockBusy(true);
    setWorkspaceMessage('');
    try {
      const response = await fetch('/admin/python-studio/api/session', { method: 'DELETE', cache: 'no-store' });
      if (!response.ok) throw new Error('The Studio could not be locked. Please try again.');
      onLockComplete();
      router.replace('/admin');
    } catch {
      setWorkspaceMessage('The Studio could not be locked. Your session is still open; please retry.');
    } finally {
      setLockBusy(false);
    }
  }, [onLockComplete, router]);

  useEffect(() => {
    let active = true;
    const verifyUnlock = async () => {
      try {
        const response = await fetch('/admin/python-studio/api/session', { cache: 'no-store' });
        const data = await response.json().catch(() => null) as { unlocked?: boolean } | null;
        if (!active) return;
        if (!response.ok || data?.unlocked !== true) {
          router.replace('/admin/python-studio');
          return;
        }
        setSessionVerified(true);
      } catch {
        if (active) router.replace('/admin/python-studio');
      }
    };
    void verifyUnlock();
    const interval = window.setInterval(() => { void verifyUnlock(); }, 30_000);
    return () => { active = false; window.clearInterval(interval); };
  }, [router]);



  if (loading || !user || !sessionVerified) {
    return <section className="rounded-2xl border border-[#DCE5DC] bg-white p-6 text-sm text-[#66736A]" role="status">{loading ? 'Checking administrator sign-in…' : 'Verifying the Academic Content Studio password session…'}</section>;
  }

  const views: Array<{ id: StudioView; label: string; icon: ComponentType<{ className?: string }> }> = [
    { id:'school', label:'School content (Grades 6–12)', icon:BookOpen },
    { id:'visual', label:'Rich lesson builder', icon:Sparkles },
    { id:'bulk', label:'Bulk Q&A', icon:Upload },
    { id:'mcq', label:'MCQ question bank', icon:FileQuestion },
  ];

  return (
    <section className="space-y-5 text-[#1D2B22]">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#DCE5DC] bg-white p-4 sm:p-5">
        <div className="min-w-0">
          <h2 className="text-lg font-bold tracking-tight text-[#1D1D1F]">Academic Content Studio</h2>
          <p className="mt-1 text-xs leading-5 text-[#66736A]">Create and prepare student-facing lessons, notes, files, questions and MCQs. Bachelor&apos;s resources use the separate CSIT course manager.</p>
        </div>
        <button type="button" onClick={() => void lockStudio()} disabled={lockBusy} className="inline-flex min-h-10 shrink-0 items-center gap-2 rounded-lg border border-red-200 bg-red-50 px-3 text-xs font-semibold text-red-700 hover:bg-red-100 disabled:opacity-50">
          <LockKeyhole className="h-3.5 w-3.5" />{lockBusy ? 'Locking…' : 'Lock and return to Admin Portal'}
        </button>
      </div>
      <nav aria-label="Academic content tools" className="flex flex-wrap gap-2 rounded-2xl border border-[#DCE5DC] bg-white p-2">
        {views.map((item) => {
          const Icon = item.icon;
          return (
            <button key={item.id} type="button" onClick={() => setView(item.id)} aria-current={view === item.id ? 'page' : undefined}
              className={'inline-flex min-h-10 items-center gap-2 rounded-lg px-3 text-xs font-semibold transition-colors ' + (view === item.id ? 'bg-[#21652A] text-white' : 'text-[#526256] hover:bg-[#EFF5EF]')}>
              <Icon className="h-3.5 w-3.5" />{item.label}
            </button>
          );
        })}
        <button type="button" onClick={onOpenBachelor} className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-[#DCE5DC] px-3 text-xs font-semibold text-[#35453A] hover:bg-[#EFF5EF]">
          <GraduationCap className="h-3.5 w-3.5" />Bachelor&apos;s (CSIT)
        </button>
      </nav>

      <div className="space-y-5">
        {workspaceMessage && <div role="status" className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">{workspaceMessage}</div>}

        {view === 'home' && (
          <section className="space-y-5">
            <div className="rounded-3xl bg-[#12261C] p-6 text-white sm:p-8">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="max-w-3xl">
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-200">Universal Content Studio · Browser edition</p>
                  <h2 className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl">Create, organise and review academic content in one workspace.</h2>
                  <p className="mt-3 max-w-2xl text-sm leading-6 text-emerald-50/80">Use the website's protected content APIs and curriculum registries. Changes are saved as drafts until you explicitly publish through the existing review and publishing controls.</p>
                </div>
                <div className="rounded-2xl border border-white/15 bg-white/10 p-4 text-right">
                  <div className="text-[10px] uppercase tracking-widest text-emerald-200">Edition</div>
                  <div className="mt-1 text-lg font-bold">{PYTHON_STUDIO_WEB_VERSION}</div>
                  <div className="mt-1 text-[10px] text-emerald-100/70">Desktop {PYTHON_STUDIO_DESKTOP_COMPAT_VERSION} preserved</div>
                </div>
              </div>
            </div>
            <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
              {[
                { label:'School curriculum', value:'Grades 6–12', desc:'Streams, subjects, chapters and notes', icon:BookOpen, target:'school' as StudioView },
                { label:'TU B.Sc. CSIT', value:'8 semesters', desc:ALL_BACHELOR_COURSES.length + ' registered courses', icon:GraduationCap, target:'csit' as StudioView },
                { label:'Authoring templates', value:String(TEMPLATES.length), desc:'School, CSIT and platform templates', icon:FileText, target:'templates' as StudioView },
                { label:'Visual content blocks', value:'15 types', desc:'Ordered visual authoring workflow', icon:Sparkles, target:'visual' as StudioView },
              ].map((item) => {
                const Icon = item.icon;
                return <button key={item.label} type="button" onClick={() => setView(item.target)} className="rounded-2xl border border-[#E0E7E0] bg-white p-5 text-left shadow-sm hover:border-[#A9C8AE]">
                  <div className="flex items-center justify-between"><span className="text-xs font-semibold text-[#68766B]">{item.label}</span><Icon className="h-4 w-4 text-[#2E7D32]" /></div>
                  <div className="mt-3 text-xl font-bold text-[#1D1D1F]">{item.value}</div><p className="mt-1 text-xs text-[#707B72]">{item.desc}</p>
                </button>;
              })}
            </div>
            <div className="grid gap-4 lg:grid-cols-2">
              <div className="rounded-2xl border border-[#E0E7E0] bg-white p-5">
                <h3 className="text-sm font-bold">Content workflow</h3>
                <ol className="mt-3 space-y-2 text-xs leading-5 text-[#66736A]">
                  <li><strong className="text-[#1D1D1F]">1. Select curriculum.</strong> Choose a Grade, Subject and Chapter, or open the official CSIT course hierarchy.</li>
                  <li><strong className="text-[#1D1D1F]">2. Author and preview.</strong> Write Markdown/LaTeX, use templates, build ordered blocks, attach media and preview the student view.</li>
                  <li><strong className="text-[#1D1D1F]">3. Save protected drafts.</strong> Drafts are stored through owner-protected website APIs. Saving does not publish.</li>
                  <li><strong className="text-[#1D1D1F]">4. Review and publish.</strong> Use the existing review workflow and approved D1 / repository publishing path.</li>
                </ol>
              </div>
              <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5">
                <h3 className="text-sm font-bold text-amber-950">Publishing boundary</h3>
                <p className="mt-2 text-xs leading-5 text-amber-900">This web workspace cannot use your local Git worktree or GitHub CLI session. Repository-backed content PR publishing remains in the Windows Studio. The browser does not ask for or store a GitHub personal access token.</p>
                <button type="button" onClick={() => setView('publishing')} className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-amber-950 underline">View publishing status <ChevronRight className="h-3 w-3" /></button>
              </div>
            </div>
          </section>
        )}

        {view === 'school' && (
          <section className="space-y-4">
            <SectionHeading title="School Content Studio" description="Create and edit Grades 6–12 lessons with the curriculum selector, Markdown / KaTeX content, managed media, student preview and version history." />
            <SchoolContentManager user={user} canCreate canEdit canPublish initialContentId={schoolInitialContentId} />
          </section>
        )}

        {view === 'notices' && (
          <section className="space-y-4">
            <SectionHeading title="Notices & Announcements" description="Create, edit, schedule, preview and publish notices. Existing records remain in the managed content library with revision history." />
            <SchoolContentManager user={user} canCreate canEdit canPublish initialContentType="notice" lockContentType />
          </section>
        )}

        {view === 'csit' && (
          <section className="space-y-5">
            <SectionHeading title="TU B.Sc. CSIT Studio" description="Use the official eight-semester course registry and the existing protected CSIT editor. Existing course/resource identities and history are preserved." />
            {selectedTemplate?.group === 'CSIT' && <div className="rounded-xl border border-[#DCE5DC] bg-white p-4"><div className="text-xs font-bold">Selected starter: {selectedTemplate.title}</div><p className="mt-1 text-xs text-[#66736A]">{selectedTemplate.description}</p><pre className="mt-3 max-h-56 overflow-auto whitespace-pre-wrap rounded-lg bg-[#F7F9F7] p-3 text-[11px] leading-5">{selectedTemplate.body}</pre><button type="button" onClick={() => {
              try {
                sessionStorage.setItem('nebnotes:csit-template-handoff', JSON.stringify({
                  templateId: selectedTemplate.id, title: selectedTemplate.title,
                  description: selectedTemplate.description, body: selectedTemplate.body,
                  createdAt: Date.now(),
                }));
                router.push('/admin?tab=bachelors&csitTemplate=' + encodeURIComponent(selectedTemplate.id));
              } catch {
                setWorkspaceMessage('The CSIT template could not be handed off in this browser. Copy the starter text above and open the existing CSIT manager.');
              }
            }} className="mt-3 inline-flex min-h-10 items-center gap-2 rounded-lg bg-[#21652A] px-4 text-xs font-semibold text-white">Open this template in CSIT editor <ChevronRight className="h-4 w-4" /></button></div>}
            <div className="grid gap-3 sm:grid-cols-3">
              <div className="rounded-2xl border border-[#E0E7E0] bg-white p-4"><div className="text-xs text-[#6B786D]">Semesters</div><div className="mt-1 text-2xl font-bold">8</div></div>
              <div className="rounded-2xl border border-[#E0E7E0] bg-white p-4"><div className="text-xs text-[#6B786D]">Registered courses</div><div className="mt-1 text-2xl font-bold">{ALL_BACHELOR_COURSES.length}</div></div>
              <div className="rounded-2xl border border-[#E0E7E0] bg-white p-4"><div className="text-xs text-[#6B786D]">Curriculum profiles</div><div className="mt-1 text-2xl font-bold">Official registry</div></div>
            </div>
            <div className="rounded-2xl border border-[#DCE5DC] bg-white p-6">
              <div className="flex items-start gap-3"><GraduationCap className="mt-1 h-5 w-5 text-[#2E7D32]" /><div><h3 className="text-base font-bold">Open the existing CSIT resource manager</h3><p className="mt-1 max-w-2xl text-sm leading-6 text-[#66736A]">This opens the existing protected Admin CSIT workflow rather than creating a second resource database. It supports course selection, Units, notes, questions, structured resources, attachments, status and record history.</p>
                <Link href="/admin?tab=bachelors" className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#21652A] px-4 text-sm font-semibold text-white">Open CSIT content manager <ChevronRight className="h-4 w-4" /></Link>
              </div></div>
            </div>
          </section>
        )}

        {view === 'templates' && <TemplateLibrary onUse={(template) => {
          setSelectedTemplate(template);
          if (template.id === 'school-mcq') {
            setView('mcq');
            setWorkspaceMessage('The School MCQ template opens the dedicated MCQ manager. Keep answer keys in that protected workflow.');
          } else if (template.id === 'bachelor-mcq' || template.group === 'CSIT') {
            setView('csit');
            setWorkspaceMessage('CSIT template selected: ' + template.title + '. Use the existing CSIT manager so the official course/unit identity and version history are preserved.');
          } else if (template.id === 'calendar-event') {
            setView('calendar');
            setWorkspaceMessage('Calendar event template selected. Complete and verify the event in the Academic Calendar manager.');
          } else {
            setView('visual');
            setWorkspaceMessage('Template loaded into Visual Builder. Confirm the curriculum destination before saving.');
          }
        }} />}

        {view === 'visual' && (
          <VisualComposer key={selectedTemplate?.id || 'blank'} user={user} initialTemplate={selectedTemplate} onSaved={setWorkspaceMessage} />
        )}

        {view === 'bulk' && <BulkQuestionImporter user={user} />}

        {view === 'mcq' && (
          <section className="space-y-4">
            <SectionHeading title="School MCQ Question Bank" description="For Grades 6–12. Import question/options and a separate answer key, check every match, then queue complete questions for editorial review. Items are not published automatically." />
            <TwoSourceMcqImporter user={user} />
          </section>
        )}

        {view === 'library' && (
          <section className="space-y-4">
            <SectionHeading title="Website Library & Draft Management" description="Browse static registries and managed D1 content, inspect source, filters, records and version history. Static records must be adopted explicitly before editing." />
            <UnifiedContentLibrary
              user={user}
              canCreate
              canPublish
              onOpenManagedSchoolContent={(id) => { setSchoolInitialContentId(id); setView('school'); }}
              onOpenManagedCsitContent={() => router.push('/admin?tab=bachelors')}
            />
          </section>
        )}

        {view === 'media' && (
          <section className="space-y-4">
            <SectionHeading title="Managed Media Library" description="Browse, upload, preview and reuse media through the existing managed D1 media API. The server enforces file validation, chunking, quota and deletion safeguards." />
            <AdminMediaManager user={user} />
          </section>
        )}

        {view === 'calendar' && (
          <section className="space-y-4">
            <SectionHeading title="Academic Calendar, Notices & Results" description="Calendar events are managed here. Notices and result pages are authored in the School Content editor using their dedicated content types." />
            <div className="flex flex-wrap gap-2">
              <button type="button" onClick={() => setView('school')} className="inline-flex min-h-9 items-center gap-2 rounded-lg border border-[#CFE0D1] bg-white px-3 text-xs font-semibold text-[#21652A]"><Newspaper className="h-4 w-4" /> Open Notices / Results editor</button>
            </div>
            <AdminCalendarManager user={user} canCreate canEdit canPublish />
          </section>
        )}

        {view === 'diagnostics' && (
          <section className="space-y-4">
            <SectionHeading title="System Diagnostics" description="Reuses the website's live Admin, Firebase, D1, media and publishing connectivity checks. Local Python / Git / Node dependency repair remains a desktop operation." />
            <StitchSystemHealthPanel user={user} />
          </section>
        )}

        {view === 'publishing' && <PublishingStatus user={user} />}

        {view === 'settings' && (
          <section className="space-y-4">
            <SectionHeading title="Studio Settings & Recovery" description="Web settings are shared with the existing Admin Portal. Browser-only controls cannot change local desktop folders, install Python dependencies or create local backup ZIP files." />
            <div className="grid gap-3 md:grid-cols-2">
              <Link href="/admin?tab=settings" className="rounded-2xl border border-[#DCE5DC] bg-white p-5 hover:border-[#A9C8AE]"><ShieldCheck className="h-5 w-5 text-[#2E7D32]" /><h3 className="mt-2 text-sm font-bold">Admin security & platform settings</h3><p className="mt-1 text-xs leading-5 text-[#66736A]">Open the current protected Admin settings, session and governance controls.</p></Link>
              <Link href="https://github.com/krishnakumar-hq/nebnotes/tree/master/tools/python-studio" target="_blank" className="rounded-2xl border border-[#DCE5DC] bg-white p-5 hover:border-[#A9C8AE]"><HardDrive className="h-5 w-5 text-[#2E7D32]" /><h3 className="mt-2 text-sm font-bold">Desktop Studio files and templates</h3><p className="mt-1 text-xs leading-5 text-[#66736A]">Inspect the unchanged Windows Studio, source modules and canonical templates.</p></Link>
            </div>
          </section>
        )}
      </div>
    </section>
  );

}

function TemplateLibrary({ onUse }: { onUse: (template: StudioTemplate) => void }) {
  const [group, setGroup] = useState<'All' | StudioTemplate['group']>('All');
  const [query, setQuery] = useState('');
  const filtered = TEMPLATES.filter((template) =>
    (group === 'All' || template.group === group) &&
    (!query || (template.title + ' ' + template.description).toLowerCase().includes(query.toLowerCase()))
  );
  return (
    <section className="space-y-4">
      <SectionHeading title="Content Templates" description="29 starter templates from the Academic Content Studio catalogue: School, TU B.Sc. CSIT and platform content. Templates insert starter text; they never publish automatically." />
      <div className="flex flex-wrap gap-2">
        {(['All','School','CSIT','Platform'] as const).map((value) => <button key={value} onClick={() => setGroup(value)} className={'min-h-9 rounded-lg px-3 text-xs font-semibold ' + (group === value ? 'bg-[#21652A] text-white' : 'border border-[#DCE5DC] bg-white text-[#526256]')}>{value}</button>)}
        <div className="relative min-w-[220px] flex-1"><Search className="absolute left-3 top-2.5 h-4 w-4 text-[#879188]" /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search templates…" className="min-h-9 w-full rounded-lg border border-[#DCE5DC] bg-white pl-9 pr-3 text-xs outline-none focus:border-[#2E7D32]" /></div>
      </div>
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {filtered.map((template) => <article key={template.id} className="rounded-2xl border border-[#E0E7E0] bg-white p-4">
          <div className="flex items-start justify-between gap-2"><span className="rounded-md bg-[#F0F6F0] px-2 py-1 text-[10px] font-bold uppercase tracking-wide text-[#28632E]">{template.group}</span><span className="text-[10px] text-[#8A948B]">{template.id}</span></div>
          <h3 className="mt-3 text-sm font-bold text-[#1D1D1F]">{template.title}</h3><p className="mt-1 min-h-10 text-xs leading-5 text-[#68756A]">{template.description}</p>
          <button type="button" onClick={() => onUse(template)} className="mt-3 inline-flex min-h-9 items-center gap-2 rounded-lg bg-[#21652A] px-3 text-xs font-semibold text-white">Use template <ChevronRight className="h-3.5 w-3.5" /></button>
        </article>)}
      </div>
      {filtered.length === 0 && <p className="rounded-xl bg-white p-6 text-center text-sm text-[#66736A]">No templates match the search.</p>}
    </section>
  );
}

function VisualComposer({ user, initialTemplate, onSaved }: { user: User; initialTemplate: StudioTemplate | null; onSaved: (message: string) => void }) {
  const templateType = initialTemplate?.contentType === 'mcq'
    ? 'question'
    : initialTemplate?.contentType === 'calendar'
      ? 'resource'
      : initialTemplate?.contentType;
  const allowedContentTypes: ManagedContentType[] = ['note', 'question', 'important_question', 'assignment', 'resource', 'notice', 'result'];
  const startingContentType: ManagedContentType = allowedContentTypes.includes(templateType as ManagedContentType)
    ? templateType as ManagedContentType
    : 'note';
  const firstGrade = String(GRADES.find((item) => String(item.id) === '6')?.id || GRADES[0]?.id || '6');

  const [title, setTitle] = useState(initialTemplate?.title || '');
  const [summary, setSummary] = useState(initialTemplate?.description || '');
  const [contentType, setContentType] = useState<ManagedContentType>(startingContentType);
  const [lessonLabel, setLessonLabel] = useState('');
  const [questionKind, setQuestionKind] = useState<'standard' | 'mcq'>(initialTemplate?.contentType === 'mcq' ? 'mcq' : 'standard');
  const [grade, setGrade] = useState(firstGrade);
  const gradeSubjects = useMemo(() => SUBJECTS.filter((subject) => String(subject.grade) === grade), [grade]);
  const [subjectId, setSubjectId] = useState(gradeSubjects[0]?.id || '');
  const chapters = useMemo(() => CHAPTERS.filter((chapter) => chapter.subjectId === subjectId), [subjectId]);
  const [chapterId, setChapterId] = useState(chapters[0]?.id || '');
  const [blocks, setBlocks] = useState<VisualBlock[]>(() => initialTemplate
    ? [{ id:'template-heading', type:'heading', title:initialTemplate.title, content:'' }, { id:'template-body', type:'paragraph', title:'', content:initialTemplate.body }]
    : [{ id:'visual-intro', type:'heading', title:'Introduction', content:'' }]);
  const [attachments, setAttachments] = useState<ManagedContentAttachment[]>([]);
  const [topicTitle, setTopicTitle] = useState('');
  const [subtopicTitle, setSubtopicTitle] = useState('');
  const [mcqOptions, setMcqOptions] = useState<Record<'A'|'B'|'C'|'D', string>>({ A:'', B:'', C:'', D:'' });
  const [mcqCorrect, setMcqCorrect] = useState('');
  const [mcqExplanation, setMcqExplanation] = useState('');
  const [saving, setSaving] = useState(false);
  const [draggingBlockId, setDraggingBlockId] = useState<string | null>(null);
  const [reauthOpen, setReauthOpen] = useState(false);
  const [notice, setNotice] = useState('');
  const [mediaPickerOpen, setMediaPickerOpen] = useState(false);
  const [activeMediaBlockId, setActiveMediaBlockId] = useState<string | null>(null);
  const [previewOpen, setPreviewOpen] = useState(false);
  const [previewWidth, setPreviewWidth] = useState<'desktop' | 'narrow'>('desktop');
  const [savedDrafts, setSavedDrafts] = useState<ManagedSiteContent[]>([]);
  const [selectedDraftId, setSelectedDraftId] = useState('');
  const [editingId, setEditingId] = useState('');
  const [editingVersion, setEditingVersion] = useState(0);
  const [loadingDrafts, setLoadingDrafts] = useState(false);

  useEffect(() => {
    if (!gradeSubjects.some((item) => item.id === subjectId)) setSubjectId(gradeSubjects[0]?.id || '');
  }, [gradeSubjects, subjectId]);
  useEffect(() => {
    if (!chapters.some((item) => item.id === chapterId)) setChapterId(chapters[0]?.id || '');
  }, [chapters, chapterId]);

  const refreshDrafts = async () => {
    setLoadingDrafts(true);
    try {
      const token = await user.getIdToken();
      const response = await fetch('/api/admin/site-content?sourceTool=python-studio-web', {
        headers: { Authorization: 'Bearer ' + token },
        cache: 'no-store',
      });
      const data = await response.json().catch(() => null) as { items?: ManagedSiteContent[]; error?: string } | null;
      if (!response.ok) throw new Error(data?.error || 'Saved Visual Builder drafts could not be loaded.');
      setSavedDrafts(data?.items || []);
    } catch (cause) {
      setNotice(cause instanceof Error ? cause.message : 'Saved drafts could not be loaded.');
    } finally {
      setLoadingDrafts(false);
    }
  };

  useEffect(() => {
    let active = true;
    void (async () => {
      try {
        const token = await user.getIdToken();
        const response = await fetch('/api/admin/site-content?sourceTool=python-studio-web', {
          headers: { Authorization: 'Bearer ' + token },
          cache: 'no-store',
        });
        const data = await response.json().catch(() => null) as { items?: ManagedSiteContent[] } | null;
        if (active && response.ok) setSavedDrafts(data?.items || []);
      } catch {
        if (active) setNotice('Saved drafts could not be loaded. You can still create a new draft.');
      }
    })();
    return () => { active = false; };
  }, [user]);

  const updateBlock = (id: string, patch: Partial<VisualBlock>) =>
    setBlocks((items) => items.map((item) => item.id === id ? { ...item, ...patch } : item));
  const addBlock = (type: BlockType) =>
    setBlocks((items) => [...items, { id:'block-' + Date.now() + '-' + Math.random().toString(16).slice(2,7), type, title:'', content:'' }]);
  const moveBlock = (index: number, direction: -1 | 1) => setBlocks((items) => {
    const next = [...items]; const target = index + direction;
    if (target < 0 || target >= next.length) return items;
    [next[index], next[target]] = [next[target], next[index]];
    return next;
  });
  const duplicateBlock = (block: VisualBlock) =>
    setBlocks((items) => [...items, { ...block, id:'copy-' + Date.now() + '-' + Math.random().toString(16).slice(2,7) }]);
  const moveBlockById = (sourceId: string, targetId: string) => setBlocks((items) => {
    const sourceIndex = items.findIndex((item) => item.id === sourceId);
    const targetIndex = items.findIndex((item) => item.id === targetId);
    if (sourceIndex < 0 || targetIndex < 0 || sourceIndex === targetIndex) return items;
    const next = [...items];
    const [moving] = next.splice(sourceIndex, 1);
    next.splice(targetIndex, 0, moving);
    return next;
  });
  const markdown = useMemo(() => blocks.map(blockToMarkdown).filter(Boolean).join('\n\n'), [blocks]);
  const isNotice = contentType === 'notice';
  const isResult = contentType === 'result';
  const destinationType = isNotice ? 'notices' : isResult ? 'results' : 'chapter';
  const destinationId = isNotice ? 'notice-board' : isResult ? 'results-board' : chapterId;
  const isMcq = contentType === 'question' && questionKind === 'mcq';

  const loadDraft = () => {
    const item = savedDrafts.find((candidate) => candidate.id === selectedDraftId);
    if (!item) return;
    const textBlock = item.blocks?.find((block): block is Extract<ManagedContentBlock, { type: 'text' }> => block.type === 'text');
    const storedVisualBlocks = textBlock?.visualBlocks;
    setTitle(item.title);
    setSummary(item.summary || '');
    setContentType(item.contentType);
    setQuestionKind(item.subtype === 'mcq' ? 'mcq' : 'standard');
    setLessonLabel(item.subtype === 'mcq' ? '' : item.subtype || '');
    setAttachments(item.attachments || []);
    setBlocks(storedVisualBlocks?.length
      ? storedVisualBlocks
      : [{ id:'restored-markdown-body', type:'paragraph', title:'Restored Markdown content', content:item.body }]);
    const chapter = item.destinationType === 'chapter' ? CHAPTERS.find((candidate) => candidate.id === item.destinationId) : undefined;
    if (chapter) {
      const subject = SUBJECTS.find((candidate) => candidate.id === chapter.subjectId);
      if (subject) {
        setGrade(String(subject.grade));
        setSubjectId(subject.id);
      }
      setChapterId(chapter.id);
    }
    const metadata = item.metadata || {};
    setTopicTitle(String(metadata.topicTitle || ''));
    setSubtopicTitle(String(metadata.subtopicTitle || ''));
    setMcqOptions({
      A: String(metadata.mcqA || ''), B: String(metadata.mcqB || ''),
      C: String(metadata.mcqC || ''), D: String(metadata.mcqD || ''),
    });
    setMcqCorrect(String(metadata.mcqCorrect || ''));
    setMcqExplanation(String(metadata.mcqExplanation || ''));
    setEditingId(item.id);
    setEditingVersion(item.version);
    setPreviewOpen(false);
    setMediaPickerOpen(false);
    setNotice(storedVisualBlocks?.length
      ? 'Restored the original editable Visual Builder blocks from this protected draft.'
      : 'This saved record did not contain a Visual Builder layout. Its Markdown was restored as one editable text block.');
  };

  const startNewDraft = () => {
    setTitle('');
    setSummary('');
    setContentType('note');
    setLessonLabel('');
    setQuestionKind('standard');
    setBlocks([{ id:'visual-intro-' + Date.now(), type:'heading', title:'Introduction', content:'' }]);
    setAttachments([]);
    setTopicTitle('');
    setSubtopicTitle('');
    setMcqOptions({ A:'', B:'', C:'', D:'' });
    setMcqCorrect('');
    setMcqExplanation('');
    setEditingId('');
    setEditingVersion(0);
    setSelectedDraftId('');
    setPreviewOpen(false);
    setMediaPickerOpen(false);
    setNotice('Started a new protected Visual Builder draft.');
  };

  const insertMediaIntoActiveBlock = (asset: ManagedContentAttachment) => {
    if (!activeMediaBlockId) return;
    const activeBlock = blocks.find((block) => block.id === activeMediaBlockId);
    if (!activeBlock) return;
    const compatibleKinds: Partial<Record<BlockType, string[]>> = {
      image: ['image'], pdf: ['pdf'], powerpoint: ['document'], word: ['document'],
      audio: ['audio'], video: ['video'],
    };
    const allowedKinds = compatibleKinds[activeBlock.type] || [];
    if (!asset.kind || !allowedKinds.includes(asset.kind)) {
      setNotice('That file type does not match the selected ' + activeBlock.type + ' block. Choose a compatible file instead.');
      return;
    }
    if (attachments.length >= 20 && !attachments.some((item) => item.storageKey === asset.storageKey)) {
      setNotice('This item already has the maximum of 20 managed attachments.');
      return;
    }
    updateBlock(activeMediaBlockId, {
      content: asset.url,
      title: activeBlock.title.trim() || asset.label,
    });
    setAttachments((items) => items.some((item) => item.storageKey === asset.storageKey)
      ? items
      : [...items, asset]);
    setMediaPickerOpen(false);
    setActiveMediaBlockId(null);
    setNotice('Added "' + asset.label + '" to the selected block. It will remain private until the draft is published.');
  };

  const persistDraft = async (proofToken: string) => {
    if (saving) return;
    setSaving(true); setNotice('');
    try {
      const token = await user.getIdToken(true);
      const metadata: Record<string, string | number | boolean> = {
        sourceTool: 'python-studio-web',
        contentLayout: 'visual-order',
        ...(isMcq ? {
          topicTitle, subtopicTitle,
          mcqA: mcqOptions.A, mcqB: mcqOptions.B, mcqC: mcqOptions.C, mcqD: mcqOptions.D,
          mcqCorrect, mcqExplanation,
        } : {}),
      };
      const response = await fetch('/api/admin/site-content', {
        method:'POST',
        headers:{ Authorization:'Bearer ' + token, 'Content-Type':'application/json', 'X-Admin-Reauth-Proof': proofToken },
        body:JSON.stringify({
          ...(editingId ? { id: editingId, version: editingVersion } : {}),
          contentType, destinationType, destinationId,
          title:title.trim(), summary:summary.trim(), body:markdown,
          subtype: isMcq ? 'mcq' : lessonLabel.trim().slice(0, 80),
          status:'draft',
          attachments,
          blocks:[{
            id:'python-web-visual-content', type:'text', text:markdown, visualBlocks:blocks,
          }],
          metadata,
        }),
      });
      const data = await response.json().catch(() => null) as { item?: ManagedSiteContent; error?: string } | null;
      if (!response.ok || !data?.item?.id) throw new Error(data?.error || 'The draft could not be saved.');
      setEditingId(data.item.id);
      setEditingVersion(data.item.version);
      setSavedDrafts((items) => [data.item!, ...items.filter((item) => item.id !== data.item!.id)]);
      setSelectedDraftId(data.item.id);
      onSaved('Saved protected draft "' + title.trim() + '" (' + data.item.id + ', version ' + data.item.version + '). It has not been published.');
      setNotice('Saved successfully. The draft remains hidden from students until it is published in the School Content Manager.');
    } catch (cause) {
      setNotice(cause instanceof Error ? cause.message : 'Draft save failed.');
    } finally { setSaving(false); }
  };

  const save = () => {
    if (!title.trim() || title.trim().length > 200 || summary.trim().length > 800 ||
        lessonLabel.trim().length > 80 || markdown.length > 80_000 ||
        blocks.length < 1 || blocks.length > 80 || attachments.length > 20 ||
        (!isNotice && !isResult && !chapterId) || !markdown.trim() || saving) {
      setNotice('Check the title, summary, lesson label, selected chapter and content limits before saving.');
      return;
    }
    if (isMcq && (
      !mcqOptions.A.trim() || !mcqOptions.B.trim() || !mcqOptions.C.trim() || !mcqOptions.D.trim() ||
      !['A', 'B', 'C', 'D'].includes(mcqCorrect)
    )) {
      setNotice('An MCQ draft requires four non-empty options and one correct answer.');
      return;
    }
    setReauthOpen(true);
  };

  return (
    <section className="space-y-4">
      <ReauthModal
        open={reauthOpen}
        user={user}
        actionLabel="Save Academic Content draft"
        reauthBinding={{ action: 'managed_site_content_save', resourceType: 'school_content', resourceId: '*' }}
        onClose={() => setReauthOpen(false)}
        onSuccess={async (proofToken) => {
          setReauthOpen(false);
          if (!proofToken) {
            setNotice('Password verification did not return a confirmation proof. No draft was saved. Please retry.');
            return;
          }
          await persistDraft(proofToken);
        }}
      />
      <SectionHeading
        title="Visual Content Builder"
        description="Build student-facing lessons from ordered text, LaTeX, diagrams and managed media. Save protected drafts, reopen them later, and preview the rendered student page before publishing."
        actions={
          <div className="flex flex-wrap gap-2">
            <button type="button" onClick={startNewDraft} className="min-h-9 rounded-lg border border-[#DCE5DC] px-3 text-xs font-semibold text-[#35453A]">New draft</button>
          </div>
        }
      />

      <div className="grid gap-3 rounded-2xl border border-[#E0E7E0] bg-white p-4 sm:grid-cols-2 xl:grid-cols-4">
        <label className="text-xs font-semibold">Existing Visual Builder draft
          <select value={selectedDraftId} onChange={(event) => setSelectedDraftId(event.target.value)} className="mt-1 min-h-10 w-full rounded-lg border border-[#D2DAD2] bg-white px-3 text-sm font-normal">
            <option value="">Select a saved draft…</option>
            {savedDrafts.map((item) => <option key={item.id} value={item.id}>{item.title} · v{item.version} · {item.status}</option>)}
          </select>
        </label>
        <div className="flex items-end gap-2">
          <button type="button" onClick={loadDraft} disabled={!selectedDraftId} className="min-h-10 rounded-lg bg-[#21652A] px-3 text-xs font-semibold text-white disabled:opacity-40">Load draft</button>
          <button type="button" onClick={() => void refreshDrafts()} disabled={loadingDrafts} className="min-h-10 rounded-lg border border-[#DCE5DC] px-3 text-xs font-semibold">{loadingDrafts ? 'Refreshing…' : 'Refresh'}</button>
        </div>
        <label className="text-xs font-semibold">Content type
          <select value={contentType} onChange={(event) => setContentType(event.target.value as ManagedContentType)} className="mt-1 min-h-10 w-full rounded-lg border border-[#D2DAD2] bg-white px-3 text-sm font-normal">
            <option value="note">Notes</option>
            <option value="question">Questions &amp; answers</option>
            <option value="important_question">Important questions</option>
            <option value="assignment">Assignments</option>
            <option value="resource">Learning resources / PDFs</option>
            <option value="notice">Notice / announcement</option>
            <option value="result">Examination results</option>
          </select>
        </label>
        <div className="flex items-end text-xs text-[#66736A]">
          {editingId ? <span>Editing protected draft <strong className="font-mono">{editingId}</strong> · v{editingVersion}</span> : <span>New content is saved privately as a protected draft.</span>}
        </div>
      </div>

      <div className="rounded-xl border border-[#DCE5DC] bg-[#F7F9F7] p-3 text-xs text-[#66736A]">
        School content uses the Grades 6–12 curriculum below. Bachelor's content (TU B.Sc. CSIT) remains in its separate protected CSIT manager so course, semester and unit identities are not mixed with school grades.
      </div>

      <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_310px]">
        <div className="space-y-3">
          <div className="grid gap-3 rounded-2xl border border-[#E0E7E0] bg-white p-4 sm:grid-cols-2">
            <label className="text-xs font-semibold">Title students will see
              <input value={title} onChange={(event) => setTitle(event.target.value)} maxLength={200} className="mt-1 min-h-10 w-full rounded-lg border border-[#D2DAD2] px-3 text-sm font-normal" placeholder="Lesson title / notes / resource title" />
            </label>
            <label className="text-xs font-semibold">Summary
              <input value={summary} onChange={(event) => setSummary(event.target.value)} maxLength={800} className="mt-1 min-h-10 w-full rounded-lg border border-[#D2DAD2] px-3 text-sm font-normal" placeholder="Optional short summary" />
            </label>
            {!['notice','result'].includes(contentType) && <>
              <label className="text-xs font-semibold">Grade (6–12)
                <select value={grade} onChange={(event) => setGrade(event.target.value)} className="mt-1 min-h-10 w-full rounded-lg border border-[#D2DAD2] bg-white px-3 text-sm font-normal">
                  {[...GRADES].sort((a, b) => Number(a.id) - Number(b.id)).map((item) => <option key={item.id} value={String(item.id)}>{item.name}</option>)}
                </select>
              </label>
              <label className="text-xs font-semibold">Subject
                <select value={subjectId} onChange={(event) => setSubjectId(event.target.value)} className="mt-1 min-h-10 w-full rounded-lg border border-[#D2DAD2] bg-white px-3 text-sm font-normal">
                  {gradeSubjects.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}
                </select>
              </label>
              <label className="text-xs font-semibold sm:col-span-2">Lesson / chapter
                <select value={chapterId} onChange={(event) => setChapterId(event.target.value)} className="mt-1 min-h-10 w-full rounded-lg border border-[#D2DAD2] bg-white px-3 text-sm font-normal">
                  <option value="">Select a lesson / chapter</option>
                  {chapters.map((item) => <option key={item.id} value={item.id}>{item.number}. {item.title}</option>)}
                </select>
              </label>
              <label className="text-xs font-semibold sm:col-span-2">Lesson section / topic label (optional)
                <input value={lessonLabel} onChange={(event) => setLessonLabel(event.target.value)} maxLength={80} className="mt-1 min-h-10 w-full rounded-lg border border-[#D2DAD2] px-3 text-sm font-normal" placeholder="e.g. Notes, Worked examples, Exercise 1" />
              </label>
            </>}
          </div>

          {isMcq && (
            <section className="rounded-2xl border border-[#DCE5DC] bg-white p-4 space-y-3">
              <div><h3 className="text-sm font-bold">MCQ details</h3><p className="mt-1 text-xs text-[#66736A]">The four options and correct answer are stored as controlled question metadata, not exposed as a public answer key in the body text.</p></div>
              <div className="grid gap-3 sm:grid-cols-2">
                <label className="text-xs font-semibold">Topic<input value={topicTitle} onChange={(event) => setTopicTitle(event.target.value)} maxLength={500} className="mt-1 min-h-10 w-full rounded-lg border px-3 text-sm font-normal" /></label>
                <label className="text-xs font-semibold">Subtopic<input value={subtopicTitle} onChange={(event) => setSubtopicTitle(event.target.value)} maxLength={500} className="mt-1 min-h-10 w-full rounded-lg border px-3 text-sm font-normal" /></label>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                {(['A','B','C','D'] as const).map((key) => <label key={key} className="text-xs font-semibold">Option {key}
                  <input value={mcqOptions[key]} onChange={(event) => setMcqOptions((current) => ({ ...current, [key]: event.target.value }))} maxLength={500} className="mt-1 min-h-10 w-full rounded-lg border px-3 text-sm font-normal" />
                </label>)}
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <label className="text-xs font-semibold">Correct answer
                  <select value={mcqCorrect} onChange={(event) => setMcqCorrect(event.target.value)} className="mt-1 min-h-10 w-full rounded-lg border bg-white px-3 text-sm font-normal">
                    <option value="">Select correct option</option>{(['A','B','C','D'] as const).map((key) => <option key={key} value={key}>{key}</option>)}
                  </select>
                </label>
                <label className="text-xs font-semibold">Explanation
                  <textarea value={mcqExplanation} onChange={(event) => setMcqExplanation(event.target.value)} rows={3} maxLength={8000} className="mt-1 w-full rounded-lg border p-3 text-sm font-normal" />
                </label>
              </div>
            </section>
          )}

          <div className="space-y-3">
            {blocks.map((block, index) => (
              <article
                key={block.id}
                draggable
                onDragStart={(event) => {
                  event.dataTransfer.effectAllowed = 'move';
                  event.dataTransfer.setData('text/plain', block.id);
                  setDraggingBlockId(block.id);
                }}
                onDragOver={(event) => {
                  event.preventDefault();
                  event.dataTransfer.dropEffect = 'move';
                }}
                onDrop={(event) => {
                  event.preventDefault();
                  const sourceId = event.dataTransfer.getData('text/plain');
                  if (sourceId) moveBlockById(sourceId, block.id);
                  setDraggingBlockId(null);
                }}
                onDragEnd={() => setDraggingBlockId(null)}
                className={'rounded-2xl border border-[#DCE5DC] bg-white p-4 cursor-grab active:cursor-grabbing ' + (draggingBlockId === block.id ? 'opacity-60' : '')}
              >
                <div className="flex flex-wrap items-center gap-2">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#EFF5EF] text-xs font-bold text-[#28632E]">{index + 1}</span>
                  <span className="min-w-0 flex-1 text-xs font-bold text-[#1D1D1F]">{BLOCK_TYPES.find((item) => item.type === block.type)?.label || block.type}</span>
                  <button type="button" onClick={() => moveBlock(index,-1)} disabled={index===0} aria-label="Move block up" className="rounded-md border p-1.5 disabled:opacity-30"><ArrowUp className="h-3.5 w-3.5" /></button>
                  <button type="button" onClick={() => moveBlock(index,1)} disabled={index===blocks.length-1} aria-label="Move block down" className="rounded-md border p-1.5 disabled:opacity-30"><ArrowDown className="h-3.5 w-3.5" /></button>
                  <button type="button" onClick={() => duplicateBlock(block)} aria-label="Duplicate block" className="rounded-md border p-1.5"><Copy className="h-3.5 w-3.5" /></button>
                  <button type="button" onClick={() => setBlocks((items) => items.filter((item) => item.id !== block.id))} aria-label="Delete block" className="rounded-md border border-red-200 p-1.5 text-red-700"><Trash2 className="h-3.5 w-3.5" /></button>
                </div>
                <div className="mt-3 grid gap-2">
                  {block.type !== 'paragraph' && <label className="text-[11px] font-semibold text-[#59665C]">Title / caption / alt text
                    <input value={block.title} onChange={(event) => updateBlock(block.id,{ title:event.target.value })} maxLength={500} className="mt-1 min-h-9 w-full rounded-lg border border-[#D2DAD2] px-3 text-xs font-normal" placeholder="Optional title, caption, image alternative text or code language" />
                  </label>}
                  <label className="text-[11px] font-semibold text-[#59665C]">{BLOCK_TYPES.find((item) => item.type === block.type)?.hint || 'Content'}
                    <textarea rows={block.type === 'paragraph' || block.type === 'equation' || block.type === 'code' || block.type === 'diagram' || block.type === 'table' ? 6 : 3} value={block.content} onChange={(event) => updateBlock(block.id,{ content:event.target.value })} className="mt-1 w-full rounded-lg border border-[#D2DAD2] p-3 font-mono text-xs leading-5 font-normal" placeholder={BLOCK_TYPES.find((item) => item.type === block.type)?.hint} />
                  </label>
                  {(['image','pdf','powerpoint','word','audio','video'] as BlockType[]).includes(block.type) ? (
                    <button type="button" onClick={() => { setActiveMediaBlockId(block.id); setMediaPickerOpen(true); }} className="inline-flex min-h-9 w-fit items-center gap-2 rounded-lg border border-[#BFD3C2] bg-[#F1F8F1] px-3 text-xs font-semibold text-[#21652A] hover:bg-[#E6F2E7]">
                      <ImagePlus className="h-4 w-4" /> Browse / upload managed media
                    </button>
                  ) : null}
                </div>
              </article>
            ))}
          </div>

          {mediaPickerOpen && (
            <section className="rounded-2xl border border-[#BFD3C2] bg-[#F7FAF7] p-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div><h3 className="text-sm font-bold text-[#1D1D1F]">Choose or upload media</h3><p className="mt-1 text-xs text-[#66736A]">Choose a compatible file and it will be attached to the selected Visual Builder block. Uploads still require administrator reauthentication.</p></div>
                <button type="button" onClick={() => { setMediaPickerOpen(false); setActiveMediaBlockId(null); }} className="min-h-9 rounded-lg border border-[#DCE5DC] px-3 text-xs font-semibold">Close media library</button>
              </div>
              <AdminMediaManager user={user} onSelectAsset={insertMediaIntoActiveBlock} />
            </section>
          )}

          <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[#E0E7E0] bg-white p-4">
            <span className="text-xs text-[#66736A]">{blocks.length} block(s) · {markdown.length.toLocaleString()} Markdown characters · {attachments.length} managed attachment(s)</span>
            <div className="flex flex-wrap gap-2">
              <button type="button" onClick={() => {
                const payload = {
                  schemaVersion: 2, contentType, destinationType, destinationId,
                  title: title.trim(), summary: summary.trim(), lessonLabel,
                  body: markdown, blocks, attachments,
                };
                const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
                const url = URL.createObjectURL(blob);
                const anchor = document.createElement('a');
                anchor.href = url;
                anchor.download = (title.trim().replace(/[^a-zA-Z0-9_-]+/g, '-').replace(/^-|-$/g, '') || 'nebnotes-content') + '.json';
                document.body.appendChild(anchor);
                anchor.click();
                anchor.remove();
                window.setTimeout(() => URL.revokeObjectURL(url), 1000);
              }} className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-[#DCE5DC] px-3 text-xs font-semibold text-[#35453A]"><FileText className="h-4 w-4" />Export JSON</button>
              <button type="button" onClick={() => setPreviewOpen((current) => !current)} disabled={!markdown.trim()} className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-[#DCE5DC] px-3 text-xs font-semibold text-[#35453A] disabled:opacity-40">{previewOpen ? 'Close student preview' : 'Preview as student'}</button>
              <button type="button" onClick={() => void save()} disabled={saving} className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-[#21652A] px-4 text-xs font-semibold text-white disabled:opacity-50"><Save className="h-4 w-4" />{saving ? 'Saving draft…' : editingId ? 'Update protected draft' : 'Save protected draft'}</button>
            </div>
          </div>

          {previewOpen && (
            <section className="rounded-2xl border border-[#BFD3C2] bg-white p-4 space-y-3" aria-label="Student preview">
              <div className="flex flex-wrap items-center justify-between gap-2"><div><h3 className="text-sm font-bold">Student view preview</h3><p className="mt-1 text-xs text-[#66736A]">Rendered with the site's Markdown, KaTeX and managed-media renderer. This preview does not publish the draft.</p></div>
                <div className="flex gap-2">{(['desktop','narrow'] as const).map((width) => <button key={width} type="button" aria-pressed={previewWidth === width} onClick={() => setPreviewWidth(width)} className="rounded-lg border px-3 py-1.5 text-xs font-semibold aria-pressed:bg-emerald-100">{width === 'desktop' ? 'Desktop' : 'Mobile'}</button>)}</div>
              </div>
              <StudentPreviewFrame width={previewWidth}>
                <article className="min-h-[400px] bg-white px-5 py-6 text-[#1D1D1F] sm:px-8">
                  <header className="mb-6 border-b border-[#E5E5EA] pb-4">
                    <h1 className="text-2xl font-bold">{title || 'Untitled learning resource'}</h1>
                    {summary ? <p className="mt-2 text-sm leading-6 text-[#66736A]">{summary}</p> : null}
                    {!isNotice && !isResult ? <p className="mt-2 text-xs text-[#6E6E73]">Grade {grade} · {gradeSubjects.find((item) => item.id === subjectId)?.name || 'Subject'} · {chapters.find((item) => item.id === chapterId)?.title || 'Lesson'}</p> : null}
                  </header>
                  <MathRenderer content={markdown} />
                </article>
              </StudentPreviewFrame>
            </section>
          )}

          {notice && <p role="status" className="rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs text-amber-900">{notice}</p>}
        </div>

        <aside className="h-fit rounded-2xl border border-[#DCE5DC] bg-white p-4">
          <h3 className="text-sm font-bold">Add a content block</h3>
          <p className="mt-1 text-xs leading-5 text-[#6B786D]">Choose a block type. Use the arrows or drag-and-drop to change the reading order.</p>
          <div className="mt-3 grid gap-1.5 sm:grid-cols-2 xl:grid-cols-1">
            {BLOCK_TYPES.map((item) => <button key={item.type} type="button" onClick={() => addBlock(item.type)} className="flex min-h-9 items-center justify-between rounded-lg border border-[#E4EAE4] px-3 text-left text-xs font-semibold text-[#35453A] hover:bg-[#F3F7F3]"><span>{item.label}</span><Plus className="h-3.5 w-3.5 text-[#2E7D32]" /></button>)}
          </div>
          <div className="mt-4 rounded-xl bg-[#F7F9F7] p-3">
            <h4 className="text-xs font-bold">Markdown source</h4>
            <pre className="mt-2 max-h-72 overflow-auto whitespace-pre-wrap break-words text-[10px] leading-4 text-[#5D695F]">{markdown || 'Your Markdown will appear here.'}</pre>
          </div>
          <div className="mt-4 rounded-xl bg-[#F7F9F7] p-3 text-xs text-[#66736A]">
            <h4 className="font-bold text-[#1D1D1F]">Student visibility</h4>
            <p className="mt-1 leading-5">The Visual Builder saves drafts only. Publish or change student visibility later in School Contents. Bachelor's courses and units are managed separately under the CSIT section.</p>
          </div>
        </aside>
      </div>
    </section>
  );
}
function BulkQuestionImporter({ user }: { user: User }) {
  const [grade, setGrade] = useState(String(GRADES[0]?.id || '12'));
  const subjects = useMemo(() => SUBJECTS.filter((subject) => String(subject.grade) === grade), [grade]);
  const [subjectId, setSubjectId] = useState(subjects[0]?.id || '');
  const chapters = useMemo(() => CHAPTERS.filter((chapter) => chapter.subjectId === subjectId), [subjectId]);
  const [chapterId, setChapterId] = useState(chapters[0]?.id || '');
  const [source, setSource] = useState('');
  const [records, setRecords] = useState<Array<{number:string;question:string;answer:string}>>([]);
  const [nextIndex, setNextIndex] = useState(0);
  const [busy, setBusy] = useState(false);
  const [reauthOpen, setReauthOpen] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => { if (!subjects.some((item) => item.id === subjectId)) setSubjectId(subjects[0]?.id || ''); }, [subjects, subjectId]);
  useEffect(() => { if (!chapters.some((item) => item.id === chapterId)) setChapterId(chapters[0]?.id || ''); }, [chapters, chapterId]);

  const parse = () => {
    try {
      const parsed = parseQuestionBank(source);
      if (parsed.some((item) => item.question.length + item.answer.length > 79_900)) throw new Error('Each imported question and answer must fit within the 80,000-character server limit.');
      setRecords(parsed); setNextIndex(0); setMessage('Detected ' + parsed.length + ' complete question-and-answer pairs. Review the sample before saving.');
    } catch (cause) { setMessage(cause instanceof Error ? cause.message : 'Could not parse this question bank.'); }
  };

  const persistNextBatch = async () => {
    if (!chapterId || busy || nextIndex >= records.length) return;
    setBusy(true); setMessage('');
    const batch = records.slice(nextIndex, nextIndex + 40);
    let saved = 0;
    try {
      const token = await user.getIdToken(true);
      for (const item of batch) {
        const body = '**Question:**\n\n' + item.question + '\n\n**Answer / Solution:**\n\n' + item.answer;
        const response = await fetch('/api/admin/site-content', {
          method:'POST',
          headers:{ Authorization:'Bearer ' + token, 'Content-Type':'application/json' },
          body:JSON.stringify({
            contentType:'question', destinationType:'chapter', destinationId:chapterId,
            title:('Question ' + item.number + ': ' + item.question).slice(0,200),
            summary:'Grade ' + grade + ' · ' + (subjects.find((subject) => subject.id === subjectId)?.name || '') + ' · Bulk imported Q&A',
            body, subtype:'question-answer', status:'draft',
          }),
        });
        const result = await response.json().catch(() => null) as { error?:string } | null;
        if (!response.ok) throw new Error((result?.error || 'Save failed') + ' (saved ' + saved + ' of ' + batch.length + ' in this batch).');
        saved += 1;
      }
      const newIndex = nextIndex + saved;
      setNextIndex(newIndex);
      setMessage('Saved ' + newIndex + ' / ' + records.length + ' questions as protected drafts. ' + (newIndex < records.length ? 'Select Save next batch to continue.' : 'Import complete. Nothing was published.'));
    } catch (cause) {
      setNextIndex((index) => index + saved);
      setMessage(cause instanceof Error ? cause.message : 'Bulk import stopped.');
    } finally { setBusy(false); }
  };

  const saveNextBatch = () => {
    if (!chapterId || busy || nextIndex >= records.length) return;
    setReauthOpen(true);
  };

  return (
    <section className="space-y-4">
      <ReauthModal
        open={reauthOpen}
        user={user}
        actionLabel="Save the next batch of Q&A drafts"
        onClose={() => setReauthOpen(false)}
        onSuccess={async () => { setReauthOpen(false); await persistNextBatch(); }}
      />
      <SectionHeading title="Bulk Question & Answer Import" description="Paste a labelled Q&A bank once. This deterministic parser preserves the authored question, Markdown, LaTeX and answer text. The browser saves batches of 40 to stay below the existing API rate limit; up to 250 pairs can be queued." />
      <div className="grid gap-3 rounded-2xl border border-[#E0E7E0] bg-white p-4 sm:grid-cols-3">
        <label className="text-xs font-semibold">Grade<select value={grade} onChange={(event) => setGrade(event.target.value)} className="mt-1 min-h-10 w-full rounded-lg border px-3 text-sm font-normal">{GRADES.map((item)=><option key={item.id} value={String(item.id)}>{item.name}</option>)}</select></label>
        <label className="text-xs font-semibold">Subject<select value={subjectId} onChange={(event) => setSubjectId(event.target.value)} className="mt-1 min-h-10 w-full rounded-lg border px-3 text-sm font-normal">{subjects.map((item)=><option key={item.id} value={item.id}>{item.name}</option>)}</select></label>
        <label className="text-xs font-semibold sm:col-span-1">Chapter<select value={chapterId} onChange={(event) => setChapterId(event.target.value)} className="mt-1 min-h-10 w-full rounded-lg border px-3 text-sm font-normal"><option value="">Select chapter</option>{chapters.map((item)=><option key={item.id} value={item.id}>{item.number}. {item.title}</option>)}</select></label>
      </div>
      <div className="rounded-2xl border border-[#E0E7E0] bg-white p-4">
        <label htmlFor="bulk-qa-source" className="text-xs font-bold">Paste questions and answers</label>
        <textarea id="bulk-qa-source" rows={14} value={source} onChange={(event)=>setSource(event.target.value)} className="mt-2 w-full rounded-xl border border-[#D2DAD2] p-3 font-mono text-xs leading-5" placeholder={'Q1: Define an algorithm.\n\nAnswer: An algorithm is a finite sequence of well-defined steps...\n\nQ2: Explain ...\n\nSolution: ...'} />
        <div className="mt-3 flex flex-wrap gap-2">
          <button type="button" onClick={parse} disabled={!source.trim()} className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-[#21652A] px-4 text-xs font-semibold text-white"><Search className="h-4 w-4" /> Parse and preview</button>
          <button type="button" onClick={()=>{setSource('');setRecords([]);setNextIndex(0);setMessage('');}} className="min-h-10 rounded-lg border border-[#DCE5DC] px-4 text-xs font-semibold">Clear</button>
        </div>
      </div>
      {records.length > 0 && <div className="rounded-2xl border border-[#E0E7E0] bg-white p-4">
        <div className="flex flex-wrap items-center justify-between gap-2"><div><h3 className="text-sm font-bold">Import preview</h3><p className="mt-1 text-xs text-[#66736A]">{records.length} detected · {nextIndex} saved · {records.length-nextIndex} remaining</p></div><button type="button" onClick={()=>void saveNextBatch()} disabled={busy || nextIndex>=records.length || !chapterId} className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-[#21652A] px-4 text-xs font-semibold text-white disabled:opacity-50"><Save className="h-4 w-4" />{busy?'Saving…':'Save next batch ('+Math.min(40,records.length-nextIndex)+')'}</button></div>
        <div className="mt-3 max-h-[65vh] space-y-2 overflow-y-auto">
          {records.map((item,index)=>(
            <details key={item.number+'-'+index} open={index===0} className="rounded-xl border border-[#E5EAE5] bg-[#F7F9F7] p-3">
              <summary className="flex cursor-pointer list-none flex-wrap items-center justify-between gap-2 text-xs font-semibold text-[#26352B]">
                <span>Question {item.number} · {item.question.slice(0,120) || 'Empty question'}{item.question.length>120?'…':''}</span>
                <span className="text-[10px] font-bold uppercase text-[#2E7D32]">{index<nextIndex?'Saved draft':'Ready to review'}</span>
              </summary>
              <div className="mt-3 grid gap-3">
                <label className="text-[11px] font-semibold text-[#53645A]">Question number
                  <input value={item.number} disabled={index<nextIndex} onChange={(event)=>setRecords((items)=>items.map((record,recordIndex)=>recordIndex===index?{...record,number:event.target.value}:record))} className="mt-1 min-h-9 w-full rounded-lg border border-[#D2DAD2] bg-white px-3 text-xs font-normal disabled:bg-[#F1F1F1]" />
                </label>
                <label className="text-[11px] font-semibold text-[#53645A]">Complete question
                  <textarea rows={4} value={item.question} disabled={index<nextIndex} onChange={(event)=>setRecords((items)=>items.map((record,recordIndex)=>recordIndex===index?{...record,question:event.target.value}:record))} className="mt-1 w-full rounded-lg border border-[#D2DAD2] bg-white p-3 text-xs font-normal leading-5 disabled:bg-[#F1F1F1]" />
                </label>
                <label className="text-[11px] font-semibold text-[#53645A]">Complete answer / solution
                  <textarea rows={5} value={item.answer} disabled={index<nextIndex} onChange={(event)=>setRecords((items)=>items.map((record,recordIndex)=>recordIndex===index?{...record,answer:event.target.value}:record))} className="mt-1 w-full rounded-lg border border-[#D2DAD2] bg-white p-3 text-xs font-normal leading-5 disabled:bg-[#F1F1F1]" />
                </label>
                <div className="flex flex-wrap justify-between gap-2 text-[10px] text-[#66736A]">
                  <span>{item.question.length.toLocaleString()} question characters · {item.answer.length.toLocaleString()} answer characters</span>
                  <button type="button" disabled={index<nextIndex} onClick={()=>setRecords((items)=>items.filter((_record,recordIndex)=>recordIndex!==index))} className="rounded-lg border border-red-200 px-3 py-1.5 font-semibold text-red-700 disabled:cursor-not-allowed disabled:opacity-40">Exclude this question</button>
                </div>
              </div>
            </details>
          ))}
        </div>
      </div>}
      {message && <p role="status" className="rounded-xl border border-[#DCE5DC] bg-white p-3 text-xs leading-5 text-[#526256]">{message}</p>}
    </section>
  );
}

type ParsedTwoSourceMcq = {
  number: string;
  question: string;
  options: Record<'A' | 'B' | 'C' | 'D', string>;
  correctOptionKey: 'A' | 'B' | 'C' | 'D' | null;
  explanation: string;
  marks: number;
  reviewReasons: string[];
};

function parseTwoSourceQuestions(source: string): Array<Omit<ParsedTwoSourceMcq, 'correctOptionKey' | 'explanation' | 'reviewReasons'>> {
  const output: Array<Omit<ParsedTwoSourceMcq, 'correctOptionKey' | 'explanation' | 'reviewReasons'>> = [];
  let current: { number:string; prompt:string[]; options:Record<'A'|'B'|'C'|'D',string>; marks:number } | null = null;
  const finish = () => {
    if (!current) return;
    const question = current.prompt.join('\n').trim();
    output.push({ number:current.number, question, options:{...current.options}, marks:current.marks });
    current = null;
  };
  for (const raw of source.split(/\r?\n/)) {
    const line = raw.trim();
    if (!line) {
      if (current) current.prompt.push('');
      continue;
    }
    const q = line.match(/^(?:Q(?:uestion)?\.?\s*(?:No\.?\s*)?(\d{1,3})\s*[:.)-]?\s*|(\d{1,3})[.)]\s+)(.*)$/i);
    const option = line.match(/^([A-D])[).:\]]\s*(.+)$/i);
    const marks = line.match(/^(?:Marks?|Full marks?)\s*:\s*(\d+(?:\.\d+)?)$/i);
    if (q) {
      finish();
      current = {
        number:q[1] || q[2] || String(output.length+1),
        prompt:q[3] ? [q[3]] : [],
        options:{A:'',B:'',C:'',D:''},
        marks:1,
      };
      continue;
    }
    if (!current) continue;
    if (option) {
      current.options[option[1].toUpperCase() as 'A'|'B'|'C'|'D'] = option[2].trim();
      continue;
    }
    if (marks) {
      current.marks = Number(marks[1]);
      continue;
    }
    current.prompt.push(line);
  }
  finish();
  return output;
}

function parseTwoSourceAnswerKey(source: string): Map<string,{ key:'A'|'B'|'C'|'D'; explanation:string; duplicate?:boolean }> {
  const answers = new Map<string,{ key:'A'|'B'|'C'|'D'; explanation:string; duplicate?:boolean }>();
  let activeNumber = '';
  for (const raw of source.split(/\r?\n/)) {
    const line = raw.trim();
    if (!line) continue;
    const match = line.match(/^(?:Q(?:uestion)?\s*)?(\d{1,3})\s*[:.)=|\-]\s*([A-D])(?:\s*(?:[-|:]\s*)(.*))?$/i);
    if (match) {
      activeNumber = String(Number(match[1]));
      if (!answers.has(activeNumber)) {
        answers.set(activeNumber, { key:match[2].toUpperCase() as 'A'|'B'|'C'|'D', explanation:match[3]?.trim() || '' });
      } else {
        const existing = answers.get(activeNumber)!;
        existing.duplicate = true;
      }
      continue;
    }
    const explanation = line.match(/^(?:Explanation|Reason|Why)\s*:\s*(.*)$/i);
    if (explanation && activeNumber && answers.has(activeNumber)) {
      const previous = answers.get(activeNumber)!;
      previous.explanation = [previous.explanation, explanation[1]].filter(Boolean).join('\n');
      continue;
    }
    if (activeNumber && answers.has(activeNumber)) {
      const previous = answers.get(activeNumber)!;
      previous.explanation = [previous.explanation, line].filter(Boolean).join('\n');
    }
  }
  return answers;
}

function TwoSourceMcqImporter({ user }: { user: User }) {
  const [grade, setGrade] = useState(String(SUBJECTS[0]?.grade ?? GRADES[0]?.id ?? '12'));
  const gradeSubjects = useMemo(() => SUBJECTS.filter((subject) => String(subject.grade) === grade), [grade]);
  const [subjectId, setSubjectId] = useState(gradeSubjects[0]?.id || '');
  const subjectChapters = useMemo(() => CHAPTERS.filter((chapter) => chapter.subjectId === subjectId), [subjectId]);
  const [chapterId, setChapterId] = useState(subjectChapters[0]?.id || '');
  const [topic, setTopic] = useState('');
  const [subtopic, setSubtopic] = useState('');
  const [difficulty, setDifficulty] = useState<'easy'|'medium'|'hard'>('medium');
  const [questionSource, setQuestionSource] = useState('');
  const [answerSource, setAnswerSource] = useState('');
  const [records, setRecords] = useState<ParsedTwoSourceMcq[]>([]);
  const [nextIndex, setNextIndex] = useState(0);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [reauthOpen, setReauthOpen] = useState(false);

  useEffect(() => {
    if (!gradeSubjects.some((subject) => subject.id === subjectId)) setSubjectId(gradeSubjects[0]?.id || '');
  }, [gradeSubjects, subjectId]);

  useEffect(() => {
    if (!subjectChapters.some((chapter) => chapter.id === chapterId)) setChapterId(subjectChapters[0]?.id || '');
  }, [subjectChapters, chapterId]);

  const parse = () => {
    setError(''); setMessage('');
    try {
      const questions = parseTwoSourceQuestions(questionSource);
      const answers = parseTwoSourceAnswerKey(answerSource);
      if (!questions.length) throw new Error('No questions found. Start each prompt with Q1:, Question 1:, or 1.');
      const seen = new Set<string>();
      const combined = questions.map((question) => {
        const number = String(Number(question.number));
        const reviewReasons:string[] = [];
        if (!question.question) reviewReasons.push('Missing question prompt');
        if (question.question.length > 80_000) reviewReasons.push('Question exceeds the 80,000-character limit');
        if (seen.has(number)) reviewReasons.push('Duplicate question number');
        seen.add(number);
        (['A','B','C','D'] as const).forEach((key) => {
          if (!question.options[key]) reviewReasons.push('Missing option '+key);
          else if (question.options[key].length > 500) reviewReasons.push('Option '+key+' exceeds 500 characters');
        });
        const keyed = answers.get(number);
        if (!keyed) reviewReasons.push('Answer key entry missing');
        if (keyed?.duplicate) reviewReasons.push('Duplicate answer key entry');
        if ((keyed?.explanation || '').length > 500) reviewReasons.push('Explanation exceeds 500 characters');
        if (question.marks <= 0 || !Number.isFinite(question.marks)) reviewReasons.push('Invalid marks');
        return {
          ...question,
          number,
          correctOptionKey:keyed?.key || null,
          explanation:keyed?.explanation || '',
          reviewReasons,
        };
      });
      const extraAnswers = Array.from(answers.keys()).filter((number) => !seen.has(number));
      if (extraAnswers.length) setMessage('Answer key contains number(s) not found in the question list: ' + extraAnswers.join(', ') + '. Those entries were not attached to another question.');
      setRecords(combined);
      setNextIndex(0);
      const flagged = combined.filter((item) => item.reviewReasons.length).length;
      setMessage((previous) => [previous, 'Matched '+combined.length+' question(s) by number. '+flagged+' require review.'].filter(Boolean).join(' '));
    } catch (cause) {
      setRecords([]);
      setError(cause instanceof Error ? cause.message : 'Could not parse the two sources.');
    }
  };

  const saveBatch = async () => {
    if (!user || !chapterId || busy || !records.length) return;
    if (records.some((item) => item.reviewReasons.length)) {
      setError('Resolve every NEEDS REVIEW item before queueing this batch.');
      return;
    }
    setBusy(true); setError(''); setMessage('');
    const batch = records.slice(nextIndex,nextIndex+35);
    let saved=0;
    try {
      const token = await user.getIdToken(true);
      for (const item of batch) {
        const response = await fetch('/api/admin/site-content', {
          method:'POST',
          headers:{ Authorization:'Bearer '+token, 'Content-Type':'application/json' },
          body:JSON.stringify({
            contentType:'question', subtype:'mcq', destinationType:'chapter', destinationId:chapterId,
            title:item.question.slice(0,200), body:item.question, summary:'',
            status:'needs_review',
            metadata:{
              mcqA:item.options.A, mcqB:item.options.B, mcqC:item.options.C, mcqD:item.options.D,
              mcqCorrect:item.correctOptionKey, mcqExplanation:item.explanation, mcqMarks:item.marks,
              topicTitle:topic.trim(), subtopicTitle:subtopic.trim(), mcqDifficulty:difficulty,
            },
          }),
        });
        const result = await response.json().catch(() => null) as { error?:string } | null;
        if (!response.ok) throw new Error((result?.error || 'MCQ save failed')+'. Queued '+saved+' of '+batch.length+' in this batch.');
        saved+=1;
      }
      const index=nextIndex+saved;
      setNextIndex(index);
      setMessage('Queued '+index+' / '+records.length+' MCQs for editorial review. No item was published.');
    } catch (cause) {
      setNextIndex((index)=>index+saved);
      setError(cause instanceof Error ? cause.message : 'MCQ batch save stopped.');
    } finally { setBusy(false); }
  };

  return (
    <div className="rounded-2xl border border-[#DCE5DC] bg-white p-5 space-y-4">
      <ReauthModal
        open={reauthOpen}
        user={user}
        actionLabel={'Queue '+Math.min(35,Math.max(0,records.length-nextIndex))+' matched MCQ(s) for editorial review'}
        onClose={()=>setReauthOpen(false)}
        onSuccess={async()=>{ setReauthOpen(false); await saveBatch(); }}
      />
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div><h3 className="text-sm font-bold">Two-source MCQ batch importer</h3><p className="mt-1 text-xs leading-5 text-[#66736A]">Paste questions/options and the separate answer key/explanations. Matching is deterministic by question number; unmatched or incomplete entries are flagged and cannot be queued.</p></div>
        <span className="rounded-lg bg-[#EFF5EF] px-2.5 py-1.5 text-[10px] font-bold text-[#28632E]">Up to 250 parsed · 35 per save batch</span>
      </div>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        <label className="text-xs font-semibold">1. Grade<select value={grade} onChange={(event)=>setGrade(event.target.value)} className="mt-1 min-h-10 w-full rounded-lg border border-[#D2DAD2] bg-white px-3 text-sm font-normal">{[...GRADES].sort((a,b)=>Number(a.id)-Number(b.id)).map((item)=><option key={item.id} value={String(item.id)}>{item.name}</option>)}</select></label>
        <label className="text-xs font-semibold">2. Subject<select value={subjectId} onChange={(event)=>setSubjectId(event.target.value)} className="mt-1 min-h-10 w-full rounded-lg border border-[#D2DAD2] bg-white px-3 text-sm font-normal"><option value="">Choose subject</option>{gradeSubjects.map((subject)=><option key={subject.id} value={subject.id}>{subject.name}</option>)}</select></label>
        <label className="text-xs font-semibold">3. Chapter / Lesson<select value={chapterId} onChange={(event)=>setChapterId(event.target.value)} className="mt-1 min-h-10 w-full rounded-lg border border-[#D2DAD2] bg-white px-3 text-sm font-normal"><option value="">Choose chapter</option>{subjectChapters.map((chapter)=><option key={chapter.id} value={chapter.id}>{chapter.title}</option>)}</select></label>
        <label className="text-xs font-semibold">Topic<input value={topic} onChange={(event)=>setTopic(event.target.value)} maxLength={200} className="mt-1 min-h-10 w-full rounded-lg border border-[#D2DAD2] px-3 text-sm font-normal" placeholder="Optional topic" /></label>
        <label className="text-xs font-semibold">Subtopic<input value={subtopic} onChange={(event)=>setSubtopic(event.target.value)} maxLength={200} className="mt-1 min-h-10 w-full rounded-lg border border-[#D2DAD2] px-3 text-sm font-normal" placeholder="Optional subtopic" /></label>
        <label className="text-xs font-semibold sm:col-span-2">Difficulty<select value={difficulty} onChange={(event)=>setDifficulty(event.target.value as 'easy'|'medium'|'hard')} className="mt-1 min-h-10 w-full rounded-lg border border-[#D2DAD2] bg-white px-3 text-sm font-normal"><option value="easy">Easy</option><option value="medium">Medium</option><option value="hard">Hard</option></select></label>
      </div>
      <div className="grid gap-3 lg:grid-cols-2">
        <label className="text-xs font-semibold">Source 1 · Questions and A–D options<textarea value={questionSource} onChange={(event)=>setQuestionSource(event.target.value)} rows={11} className="mt-1 w-full rounded-xl border border-[#D2DAD2] p-3 font-mono text-xs leading-5 font-normal" placeholder={'Q. 1. Question prompt\\nA) Option A\\nB) Option B\\nC) Option C\\nD) Option D\\n\\nQ. 2. ...'} /></label>
        <label className="text-xs font-semibold">Source 2 · Answer key and explanations<textarea value={answerSource} onChange={(event)=>setAnswerSource(event.target.value)} rows={11} className="mt-1 w-full rounded-xl border border-[#D2DAD2] p-3 font-mono text-xs leading-5 font-normal" placeholder={'1: C - Explanation for question 1\\n2: A - Explanation for question 2\\n\\nExplanation: additional details'} /></label>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <button type="button" onClick={parse} disabled={!questionSource.trim() || !answerSource.trim()} className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-[#21652A] px-4 text-xs font-semibold text-white"><Search className="h-4 w-4" />Match and validate</button>
        <button type="button" onClick={()=>{setQuestionSource('');setAnswerSource('');setRecords([]);setNextIndex(0);setMessage('');setError('');}} className="min-h-10 rounded-lg border border-[#DCE5DC] px-4 text-xs font-semibold">Clear sources</button>
      </div>
      {records.length>0 && <div className="rounded-xl border border-[#E1E8E1] p-3">
        <div className="flex flex-wrap items-center justify-between gap-2"><div><div className="text-xs font-bold">Matched preview</div><div className="mt-1 text-[11px] text-[#6B786D]">{records.length} parsed · {records.filter((item)=>!item.reviewReasons.length).length} ready · {records.filter((item)=>item.reviewReasons.length).length} NEEDS REVIEW · {nextIndex} queued</div></div><button type="button" onClick={()=>setReauthOpen(true)} disabled={busy || !chapterId || records.some((item)=>item.reviewReasons.length) || nextIndex>=records.length} className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-[#21652A] px-4 text-xs font-semibold text-white disabled:opacity-40"><ShieldCheck className="h-4 w-4" />{busy?'Queueing…':'Queue next batch'}</button></div>
        <div className="mt-3 max-h-[360px] space-y-2 overflow-y-auto">{records.map((item,index)=><div key={item.number+'-'+index} className="rounded-lg bg-[#F7F9F7] p-3"><div className="flex items-start justify-between gap-2"><span className="text-xs font-bold">Q{item.number} · {item.question.slice(0,180)}</span><span className={'shrink-0 rounded px-2 py-1 text-[9px] font-bold '+(item.reviewReasons.length?'bg-amber-100 text-amber-900':'bg-green-100 text-green-900')}>{item.reviewReasons.length?'NEEDS REVIEW':'READY'}</span></div><div className="mt-2 grid grid-cols-2 gap-1 text-[10px] text-[#657166]">{(['A','B','C','D'] as const).map((key)=><div key={key}>{key}) {item.options[key] || '—'}</div>)}</div>{item.reviewReasons.length>0&&<p className="mt-2 text-[10px] text-amber-900">{item.reviewReasons.join(' · ')}</p>}</div>)}</div>
      </div>}
      {message && <p role="status" className="rounded-xl border border-[#DCE5DC] bg-[#F7F9F7] p-3 text-xs text-[#526256]">{message}</p>}
      {error && <p role="alert" className="rounded-xl border border-red-200 bg-red-50 p-3 text-xs text-red-800">{error}</p>}
    </div>
  );
}

function PublishingStatus({ user }: { user: User }) {
  const [loading, setLoading] = useState(false);
  const [available, setAvailable] = useState<boolean | null>(null);
  const [reason, setReason] = useState('Not checked');
  const [events, setEvents] = useState<Array<{ actionType?:string; description?:string; createdAt?:string }>>([]);
  const refresh = useCallback(async () => {
    setLoading(true);
    try {
      const token = await user.getIdToken();
      const response = await fetch('/api/admin/activity?includeGithub=true', { headers:{ Authorization:'Bearer '+token }, cache:'no-store' });
      const data = await response.json().catch(() => null) as { githubSync?:{available?:boolean;reason?:string}; events?:Array<{actionType?:string;description?:string;createdAt?:string}> } | null;
      if (!response.ok) throw new Error('GitHub activity endpoint returned HTTP ' + response.status);
      setAvailable(data?.githubSync?.available ?? false);
      setReason(data?.githubSync?.reason || (data?.githubSync?.available ? 'GitHub activity endpoint is responding.' : 'GitHub server integration is not configured or not reachable.'));
      setEvents(Array.isArray(data?.events) ? data.events.slice(0,8) : []);
    } catch (cause) {
      setAvailable(false);
      setReason(cause instanceof Error ? cause.message : 'Could not check GitHub activity.');
    } finally { setLoading(false); }
  }, [user]);
  useEffect(()=>{void refresh();},[refresh]);

  return (
    <section className="space-y-4">
      <SectionHeading title="GitHub Publishing & Deployment" description="Inspect the website-side GitHub connection and understand the safe publishing boundary." actions={<button type="button" onClick={()=>void refresh()} disabled={loading} className="inline-flex min-h-9 items-center gap-2 rounded-lg border border-[#DCE5DC] bg-white px-3 text-xs font-semibold"><RefreshCw className={'h-3.5 w-3.5 '+(loading?'animate-spin':'')} />Refresh status</button>} />
      <div className="grid gap-3 md:grid-cols-2">
        <div className="rounded-2xl border border-[#E0E7E0] bg-white p-5"><div className="text-xs font-semibold text-[#647166]">GitHub activity integration</div><div className="mt-2 flex items-center gap-2 text-sm font-bold">{available===true?<CheckCircle2 className="h-4 w-4 text-green-700" />:<Activity className="h-4 w-4 text-amber-700" />}{available===true?'Available':'Not verified'}</div><p className="mt-2 text-xs leading-5 text-[#66736A]">{reason}</p></div>
        <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5"><h3 className="text-sm font-bold text-amber-950">Create PR from the desktop Studio</h3><p className="mt-2 text-xs leading-5 text-amber-900">The desktop publisher creates an isolated branch and pull request using your local Git worktree and GitHub CLI authentication. The Cloudflare browser runtime cannot access your local Git checkout. This Web Edition will not collect a GitHub PAT or push directly to master.</p><Link href="https://github.com/krishnakumar-hq/nebnotes/tree/master/tools/python-studio" target="_blank" className="mt-3 inline-flex min-h-9 items-center rounded-lg bg-amber-900 px-3 text-xs font-semibold text-white">Open desktop Studio source</Link></div>
      </div>
      <div className="rounded-2xl border border-[#E0E7E0] bg-white p-5"><h3 className="text-sm font-bold">Recent website activity</h3>{events.length? <div className="mt-3 divide-y divide-[#EDF0ED]">{events.map((event,index)=><div key={index} className="py-2"><div className="text-xs font-semibold">{event.description || event.actionType || 'Admin event'}</div><div className="mt-1 text-[10px] text-[#879188]">{event.createdAt ? new Date(event.createdAt).toLocaleString() : event.actionType || ''}</div></div>)}</div>:<p className="mt-2 text-xs text-[#68756A]">No recent events returned by the activity endpoint.</p>}</div>
    </section>
  );
}
) && source.length >= 2;
  const hasInlineParenthesisDelimiters = source.startsWith('\\(') && source.endsWith('\\)');
  return hasDisplayDollarDelimiters || hasDisplayBracketDelimiters || hasInlineDollarDelimiters || hasInlineParenthesisDelimiters
    ? source
    : '$\n' + source + '\n$';
}

function blockToMarkdown(block: VisualBlock): string {
  const title = block.title.trim();
  const value = block.content.trim();
  switch (block.type) {
    case 'heading': return title ? '## ' + title : value ? '## ' + value : '';
    case 'paragraph': return value;
    case 'equation': return normalizeEquationBlock(value);
    case 'list': return value.split(/\r?\n/).filter(Boolean).map((line) => '- ' + line.replace(/^\s*[-*]\s*/, '')).join('\n');
    case 'table': return value;
    case 'image': return value ? '![' + (title || 'Learning image') + '](' + value + ')' : '';
    case 'diagram': return value ? '\`\`\`mermaid\n' + value + '\n\`\`\`' + (title ? '\n\n*' + title + '*' : '') : '';
    case 'pdf': return value ? '@[pdf](' + value + '|' + (title || 'PDF document') + ')' : '';
    case 'powerpoint': return value ? '@[slides](' + value + '|' + (title || 'Presentation') + ')' : '';
    case 'word': return value ? '@[docx](' + value + '|' + (title || 'Word document') + ')' : '';
    case 'audio': return value ? '@[audio](' + value + '|' + (title || 'Audio resource') + ')' : '';
    case 'video': return value ? '@[video](' + value + '|' + (title || 'Video') + ')' : '';
    case 'link': return value ? '[' + (title || value) + '](' + value + ')' : '';
    case 'code': return value ? '\`\`\`text\n' + value + '\n\`\`\`' : '';
    case 'callout': return value ? '> **' + (title || 'Note') + ':**\n' + value.split(/\r?\n/).map((line) => '> ' + line).join('\n') : '';
    default: return value;
  }
}

function parseQuestionBank(source: string): Array<{ number: string; question: string; answer: string }> {
  const records: Array<{ number: string; question: string; answer: string }> = [];
  let current: { number: string; question: string[]; answer: string[]; bareNumbered: boolean } | null = null;
  let mode: 'question' | 'answer' | null = null;
  let previousBlank = true;
  const finish = () => {
    if (!current) return;
    const question = current.question.join('\n').trim();
    const answer = current.answer.join('\n').trim();
    if (!question || !answer) throw new Error('Question ' + current.number + ' is incomplete. Every item needs both a question and an Answer / Solution section.');
    records.push({ number: current.number, question, answer });
    current = null;
    mode = null;
  };

  for (const raw of source.split(/\r?\n/)) {
    const line = raw.trimEnd();
    const clean = line.trim();
    if (!clean) {
      if (current && mode) (mode === 'question' ? current.question : current.answer).push('');
      previousBlank = true;
      continue;
    }
    const labelledQuestion = clean.match(/^(?:Q(?:uestion)?\.?\s*(?:No\.?\s*)?(\d{1,3})\s*[:.)-]?\s*)(.*)$/i);
    const numberedQuestion = clean.match(/^(\d{1,3})[.)]\s+(.+)$/);
    const answer = clean.match(/^(?:Ans(?:wer)?|Solution|Soln|उत्तर)\s*(?:No\.?\s*)?\d*\s*[:.)-]?\s*(.*)$/i);
    const startsNewBareQuestion = Boolean(
      numberedQuestion &&
      (!current || (mode === 'answer' && previousBlank && current.bareNumbered))
    );

    if (labelledQuestion || startsNewBareQuestion) {
      if (current) {
        if (mode !== 'answer') throw new Error('A new question was found before the previous question had an answer.');
        finish();
      }
      const number = labelledQuestion?.[1] || numberedQuestion?.[1] || String(records.length + 1);
      const text = labelledQuestion?.[2] || numberedQuestion?.[2] || '';
      current = {
        number,
        question: text ? [text] : [],
        answer: [],
        bareNumbered: !labelledQuestion,
      };
      mode = 'question';
      previousBlank = false;
      continue;
    }
    if (answer && current && mode === 'question') {
      if (!current.question.join('\n').trim()) throw new Error('Question ' + current.number + ' has no question text.');
      mode = 'answer';
      if (answer[1]) current.answer.push(answer[1]);
      previousBlank = false;
      continue;
    }
    if (!current) {
      if (/^#{1,6}\s/.test(clean)) { previousBlank = false; continue; }
      throw new Error('Could not identify a question. Start items with Q1:, Question 1:, or 1. Question text.');
    }
    (mode === 'answer' ? current.answer : current.question).push(line);
    previousBlank = false;
  }
  finish();
  if (!records.length) throw new Error('No complete question-and-answer pairs were found.');
  if (records.length > 250) throw new Error('The Web Studio accepts up to 250 pairs per import. Split the source into smaller packages.');
  return records;
}

function SectionHeading({ title, description, actions }: { title: string; description?: string; actions?: ReactNode }) {
  return (
    <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#E5EAE5] pb-4">
      <div>
        <h2 className="text-lg font-bold text-[#1D1D1F]">{title}</h2>
        {description ? <p className="mt-1 max-w-3xl text-sm leading-6 text-[#66736A]">{description}</p> : null}
      </div>
      {actions}
    </div>
  );
}

export function PythonStudioWorkspace({ onOpenBachelor, onLockComplete }: { onOpenBachelor: () => void; onLockComplete: () => void }) {
  const router = useRouter();
  const { user, loading } = useAuth();
  const [view, setView] = useState<StudioView>('school');
  const [schoolInitialContentId, setSchoolInitialContentId] = useState<string | undefined>();
  const [selectedTemplate, setSelectedTemplate] = useState<StudioTemplate | null>(null);
  const [workspaceMessage, setWorkspaceMessage] = useState('');
  const [lockBusy, setLockBusy] = useState(false);
  const [sessionVerified, setSessionVerified] = useState(false);

  const lockStudio = useCallback(async () => {
    setLockBusy(true);
    setWorkspaceMessage('');
    try {
      const response = await fetch('/admin/python-studio/api/session', { method: 'DELETE', cache: 'no-store' });
      if (!response.ok) throw new Error('The Studio could not be locked. Please try again.');
      onLockComplete();
      router.replace('/admin');
    } catch {
      setWorkspaceMessage('The Studio could not be locked. Your session is still open; please retry.');
    } finally {
      setLockBusy(false);
    }
  }, [onLockComplete, router]);

  useEffect(() => {
    let active = true;
    const verifyUnlock = async () => {
      try {
        const response = await fetch('/admin/python-studio/api/session', { cache: 'no-store' });
        const data = await response.json().catch(() => null) as { unlocked?: boolean } | null;
        if (!active) return;
        if (!response.ok || data?.unlocked !== true) {
          router.replace('/admin/python-studio');
          return;
        }
        setSessionVerified(true);
      } catch {
        if (active) router.replace('/admin/python-studio');
      }
    };
    void verifyUnlock();
    const interval = window.setInterval(() => { void verifyUnlock(); }, 30_000);
    return () => { active = false; window.clearInterval(interval); };
  }, [router]);



  if (loading || !user || !sessionVerified) {
    return <section className="rounded-2xl border border-[#DCE5DC] bg-white p-6 text-sm text-[#66736A]" role="status">{loading ? 'Checking administrator sign-in…' : 'Verifying the Academic Content Studio password session…'}</section>;
  }

  const views: Array<{ id: StudioView; label: string; icon: ComponentType<{ className?: string }> }> = [
    { id:'school', label:'School content (Grades 6–12)', icon:BookOpen },
    { id:'visual', label:'Rich lesson builder', icon:Sparkles },
    { id:'bulk', label:'Bulk Q&A', icon:Upload },
    { id:'mcq', label:'MCQ question bank', icon:FileQuestion },
  ];

  return (
    <section className="space-y-5 text-[#1D2B22]">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#DCE5DC] bg-white p-4 sm:p-5">
        <div className="min-w-0">
          <h2 className="text-lg font-bold tracking-tight text-[#1D1D1F]">Academic Content Studio</h2>
          <p className="mt-1 text-xs leading-5 text-[#66736A]">Create and prepare student-facing lessons, notes, files, questions and MCQs. Bachelor&apos;s resources use the separate CSIT course manager.</p>
        </div>
        <button type="button" onClick={() => void lockStudio()} disabled={lockBusy} className="inline-flex min-h-10 shrink-0 items-center gap-2 rounded-lg border border-red-200 bg-red-50 px-3 text-xs font-semibold text-red-700 hover:bg-red-100 disabled:opacity-50">
          <LockKeyhole className="h-3.5 w-3.5" />{lockBusy ? 'Locking…' : 'Lock and return to Admin Portal'}
        </button>
      </div>
      <nav aria-label="Academic content tools" className="flex flex-wrap gap-2 rounded-2xl border border-[#DCE5DC] bg-white p-2">
        {views.map((item) => {
          const Icon = item.icon;
          return (
            <button key={item.id} type="button" onClick={() => setView(item.id)} aria-current={view === item.id ? 'page' : undefined}
              className={'inline-flex min-h-10 items-center gap-2 rounded-lg px-3 text-xs font-semibold transition-colors ' + (view === item.id ? 'bg-[#21652A] text-white' : 'text-[#526256] hover:bg-[#EFF5EF]')}>
              <Icon className="h-3.5 w-3.5" />{item.label}
            </button>
          );
        })}
        <button type="button" onClick={onOpenBachelor} className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-[#DCE5DC] px-3 text-xs font-semibold text-[#35453A] hover:bg-[#EFF5EF]">
          <GraduationCap className="h-3.5 w-3.5" />Bachelor&apos;s (CSIT)
        </button>
      </nav>

      <div className="space-y-5">
        {workspaceMessage && <div role="status" className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">{workspaceMessage}</div>}

        {view === 'home' && (
          <section className="space-y-5">
            <div className="rounded-3xl bg-[#12261C] p-6 text-white sm:p-8">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="max-w-3xl">
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-200">Universal Content Studio · Browser edition</p>
                  <h2 className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl">Create, organise and review academic content in one workspace.</h2>
                  <p className="mt-3 max-w-2xl text-sm leading-6 text-emerald-50/80">Use the website's protected content APIs and curriculum registries. Changes are saved as drafts until you explicitly publish through the existing review and publishing controls.</p>
                </div>
                <div className="rounded-2xl border border-white/15 bg-white/10 p-4 text-right">
                  <div className="text-[10px] uppercase tracking-widest text-emerald-200">Edition</div>
                  <div className="mt-1 text-lg font-bold">{PYTHON_STUDIO_WEB_VERSION}</div>
                  <div className="mt-1 text-[10px] text-emerald-100/70">Desktop {PYTHON_STUDIO_DESKTOP_COMPAT_VERSION} preserved</div>
                </div>
              </div>
            </div>
            <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
              {[
                { label:'School curriculum', value:'Grades 6–12', desc:'Streams, subjects, chapters and notes', icon:BookOpen, target:'school' as StudioView },
                { label:'TU B.Sc. CSIT', value:'8 semesters', desc:ALL_BACHELOR_COURSES.length + ' registered courses', icon:GraduationCap, target:'csit' as StudioView },
                { label:'Authoring templates', value:String(TEMPLATES.length), desc:'School, CSIT and platform templates', icon:FileText, target:'templates' as StudioView },
                { label:'Visual content blocks', value:'15 types', desc:'Ordered visual authoring workflow', icon:Sparkles, target:'visual' as StudioView },
              ].map((item) => {
                const Icon = item.icon;
                return <button key={item.label} type="button" onClick={() => setView(item.target)} className="rounded-2xl border border-[#E0E7E0] bg-white p-5 text-left shadow-sm hover:border-[#A9C8AE]">
                  <div className="flex items-center justify-between"><span className="text-xs font-semibold text-[#68766B]">{item.label}</span><Icon className="h-4 w-4 text-[#2E7D32]" /></div>
                  <div className="mt-3 text-xl font-bold text-[#1D1D1F]">{item.value}</div><p className="mt-1 text-xs text-[#707B72]">{item.desc}</p>
                </button>;
              })}
            </div>
            <div className="grid gap-4 lg:grid-cols-2">
              <div className="rounded-2xl border border-[#E0E7E0] bg-white p-5">
                <h3 className="text-sm font-bold">Content workflow</h3>
                <ol className="mt-3 space-y-2 text-xs leading-5 text-[#66736A]">
                  <li><strong className="text-[#1D1D1F]">1. Select curriculum.</strong> Choose a Grade, Subject and Chapter, or open the official CSIT course hierarchy.</li>
                  <li><strong className="text-[#1D1D1F]">2. Author and preview.</strong> Write Markdown/LaTeX, use templates, build ordered blocks, attach media and preview the student view.</li>
                  <li><strong className="text-[#1D1D1F]">3. Save protected drafts.</strong> Drafts are stored through owner-protected website APIs. Saving does not publish.</li>
                  <li><strong className="text-[#1D1D1F]">4. Review and publish.</strong> Use the existing review workflow and approved D1 / repository publishing path.</li>
                </ol>
              </div>
              <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5">
                <h3 className="text-sm font-bold text-amber-950">Publishing boundary</h3>
                <p className="mt-2 text-xs leading-5 text-amber-900">This web workspace cannot use your local Git worktree or GitHub CLI session. Repository-backed content PR publishing remains in the Windows Studio. The browser does not ask for or store a GitHub personal access token.</p>
                <button type="button" onClick={() => setView('publishing')} className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-amber-950 underline">View publishing status <ChevronRight className="h-3 w-3" /></button>
              </div>
            </div>
          </section>
        )}

        {view === 'school' && (
          <section className="space-y-4">
            <SectionHeading title="School Content Studio" description="The existing managed Markdown/LaTeX editor, source-aware draft saving, attachments, ordered reading sections, student preview and version history." />
            <SchoolContentManager user={user} canCreate canEdit canPublish initialContentId={schoolInitialContentId} />
          </section>
        )}

        {view === 'csit' && (
          <section className="space-y-5">
            <SectionHeading title="TU B.Sc. CSIT Studio" description="Use the official eight-semester course registry and the existing protected CSIT editor. Existing course/resource identities and history are preserved." />
            {selectedTemplate?.group === 'CSIT' && <div className="rounded-xl border border-[#DCE5DC] bg-white p-4"><div className="text-xs font-bold">Selected starter: {selectedTemplate.title}</div><p className="mt-1 text-xs text-[#66736A]">{selectedTemplate.description}</p><pre className="mt-3 max-h-56 overflow-auto whitespace-pre-wrap rounded-lg bg-[#F7F9F7] p-3 text-[11px] leading-5">{selectedTemplate.body}</pre><button type="button" onClick={() => {
              try {
                sessionStorage.setItem('nebnotes:csit-template-handoff', JSON.stringify({
                  templateId: selectedTemplate.id, title: selectedTemplate.title,
                  description: selectedTemplate.description, body: selectedTemplate.body,
                  createdAt: Date.now(),
                }));
                router.push('/admin?tab=bachelors&csitTemplate=' + encodeURIComponent(selectedTemplate.id));
              } catch {
                setWorkspaceMessage('The CSIT template could not be handed off in this browser. Copy the starter text above and open the existing CSIT manager.');
              }
            }} className="mt-3 inline-flex min-h-10 items-center gap-2 rounded-lg bg-[#21652A] px-4 text-xs font-semibold text-white">Open this template in CSIT editor <ChevronRight className="h-4 w-4" /></button></div>}
            <div className="grid gap-3 sm:grid-cols-3">
              <div className="rounded-2xl border border-[#E0E7E0] bg-white p-4"><div className="text-xs text-[#6B786D]">Semesters</div><div className="mt-1 text-2xl font-bold">8</div></div>
              <div className="rounded-2xl border border-[#E0E7E0] bg-white p-4"><div className="text-xs text-[#6B786D]">Registered courses</div><div className="mt-1 text-2xl font-bold">{ALL_BACHELOR_COURSES.length}</div></div>
              <div className="rounded-2xl border border-[#E0E7E0] bg-white p-4"><div className="text-xs text-[#6B786D]">Curriculum profiles</div><div className="mt-1 text-2xl font-bold">Official registry</div></div>
            </div>
            <div className="rounded-2xl border border-[#DCE5DC] bg-white p-6">
              <div className="flex items-start gap-3"><GraduationCap className="mt-1 h-5 w-5 text-[#2E7D32]" /><div><h3 className="text-base font-bold">Open the existing CSIT resource manager</h3><p className="mt-1 max-w-2xl text-sm leading-6 text-[#66736A]">This opens the existing protected Admin CSIT workflow rather than creating a second resource database. It supports course selection, Units, notes, questions, structured resources, attachments, status and record history.</p>
                <Link href="/admin?tab=bachelors" className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#21652A] px-4 text-sm font-semibold text-white">Open CSIT content manager <ChevronRight className="h-4 w-4" /></Link>
              </div></div>
            </div>
          </section>
        )}

        {view === 'templates' && <TemplateLibrary onUse={(template) => {
          setSelectedTemplate(template);
          if (template.id === 'school-mcq') {
            setView('mcq');
            setWorkspaceMessage('The School MCQ template opens the dedicated MCQ manager. Keep answer keys in that protected workflow.');
          } else if (template.id === 'bachelor-mcq' || template.group === 'CSIT') {
            setView('csit');
            setWorkspaceMessage('CSIT template selected: ' + template.title + '. Use the existing CSIT manager so the official course/unit identity and version history are preserved.');
          } else if (template.id === 'calendar-event') {
            setView('calendar');
            setWorkspaceMessage('Calendar event template selected. Complete and verify the event in the Academic Calendar manager.');
          } else {
            setView('visual');
            setWorkspaceMessage('Template loaded into Visual Builder. Confirm the curriculum destination before saving.');
          }
        }} />}

        {view === 'visual' && (
          <VisualComposer key={selectedTemplate?.id || 'blank'} user={user} initialTemplate={selectedTemplate} onSaved={setWorkspaceMessage} />
        )}

        {view === 'bulk' && <BulkQuestionImporter user={user} />}

        {view === 'mcq' && (
          <section className="space-y-4">
            <SectionHeading title="School MCQ Question Bank" description="For Grades 6–12. Import question/options and a separate answer key, check every match, then queue complete questions for editorial review. Items are not published automatically." />
            <TwoSourceMcqImporter user={user} />
          </section>
        )}

        {view === 'library' && (
          <section className="space-y-4">
            <SectionHeading title="Website Library & Draft Management" description="Browse static registries and managed D1 content, inspect source, filters, records and version history. Static records must be adopted explicitly before editing." />
            <UnifiedContentLibrary
              user={user}
              canCreate
              canPublish
              onOpenManagedSchoolContent={(id) => { setSchoolInitialContentId(id); setView('school'); }}
              onOpenManagedCsitContent={() => router.push('/admin?tab=bachelors')}
            />
          </section>
        )}

        {view === 'media' && (
          <section className="space-y-4">
            <SectionHeading title="Managed Media Library" description="Browse, upload, preview and reuse media through the existing managed D1 media API. The server enforces file validation, chunking, quota and deletion safeguards." />
            <AdminMediaManager user={user} />
          </section>
        )}

        {view === 'calendar' && (
          <section className="space-y-4">
            <SectionHeading title="Academic Calendar, Notices & Results" description="Calendar events are managed here. Notices and result pages are authored in the School Content editor using their dedicated content types." />
            <div className="flex flex-wrap gap-2">
              <button type="button" onClick={() => setView('school')} className="inline-flex min-h-9 items-center gap-2 rounded-lg border border-[#CFE0D1] bg-white px-3 text-xs font-semibold text-[#21652A]"><Newspaper className="h-4 w-4" /> Open Notices / Results editor</button>
            </div>
            <AdminCalendarManager user={user} canCreate canEdit canPublish />
          </section>
        )}

        {view === 'diagnostics' && (
          <section className="space-y-4">
            <SectionHeading title="System Diagnostics" description="Reuses the website's live Admin, Firebase, D1, media and publishing connectivity checks. Local Python / Git / Node dependency repair remains a desktop operation." />
            <StitchSystemHealthPanel user={user} />
          </section>
        )}

        {view === 'publishing' && <PublishingStatus user={user} />}

        {view === 'settings' && (
          <section className="space-y-4">
            <SectionHeading title="Studio Settings & Recovery" description="Web settings are shared with the existing Admin Portal. Browser-only controls cannot change local desktop folders, install Python dependencies or create local backup ZIP files." />
            <div className="grid gap-3 md:grid-cols-2">
              <Link href="/admin?tab=settings" className="rounded-2xl border border-[#DCE5DC] bg-white p-5 hover:border-[#A9C8AE]"><ShieldCheck className="h-5 w-5 text-[#2E7D32]" /><h3 className="mt-2 text-sm font-bold">Admin security & platform settings</h3><p className="mt-1 text-xs leading-5 text-[#66736A]">Open the current protected Admin settings, session and governance controls.</p></Link>
              <Link href="https://github.com/krishnakumar-hq/nebnotes/tree/master/tools/python-studio" target="_blank" className="rounded-2xl border border-[#DCE5DC] bg-white p-5 hover:border-[#A9C8AE]"><HardDrive className="h-5 w-5 text-[#2E7D32]" /><h3 className="mt-2 text-sm font-bold">Desktop Studio files and templates</h3><p className="mt-1 text-xs leading-5 text-[#66736A]">Inspect the unchanged Windows Studio, source modules and canonical templates.</p></Link>
            </div>
          </section>
        )}
      </div>
    </section>
  );

}

function TemplateLibrary({ onUse }: { onUse: (template: StudioTemplate) => void }) {
  const [group, setGroup] = useState<'All' | StudioTemplate['group']>('All');
  const [query, setQuery] = useState('');
  const filtered = TEMPLATES.filter((template) =>
    (group === 'All' || template.group === group) &&
    (!query || (template.title + ' ' + template.description).toLowerCase().includes(query.toLowerCase()))
  );
  return (
    <section className="space-y-4">
      <SectionHeading title="Content Templates" description="29 starter templates from the Academic Content Studio catalogue: School, TU B.Sc. CSIT and platform content. Templates insert starter text; they never publish automatically." />
      <div className="flex flex-wrap gap-2">
        {(['All','School','CSIT','Platform'] as const).map((value) => <button key={value} onClick={() => setGroup(value)} className={'min-h-9 rounded-lg px-3 text-xs font-semibold ' + (group === value ? 'bg-[#21652A] text-white' : 'border border-[#DCE5DC] bg-white text-[#526256]')}>{value}</button>)}
        <div className="relative min-w-[220px] flex-1"><Search className="absolute left-3 top-2.5 h-4 w-4 text-[#879188]" /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search templates…" className="min-h-9 w-full rounded-lg border border-[#DCE5DC] bg-white pl-9 pr-3 text-xs outline-none focus:border-[#2E7D32]" /></div>
      </div>
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {filtered.map((template) => <article key={template.id} className="rounded-2xl border border-[#E0E7E0] bg-white p-4">
          <div className="flex items-start justify-between gap-2"><span className="rounded-md bg-[#F0F6F0] px-2 py-1 text-[10px] font-bold uppercase tracking-wide text-[#28632E]">{template.group}</span><span className="text-[10px] text-[#8A948B]">{template.id}</span></div>
          <h3 className="mt-3 text-sm font-bold text-[#1D1D1F]">{template.title}</h3><p className="mt-1 min-h-10 text-xs leading-5 text-[#68756A]">{template.description}</p>
          <button type="button" onClick={() => onUse(template)} className="mt-3 inline-flex min-h-9 items-center gap-2 rounded-lg bg-[#21652A] px-3 text-xs font-semibold text-white">Use template <ChevronRight className="h-3.5 w-3.5" /></button>
        </article>)}
      </div>
      {filtered.length === 0 && <p className="rounded-xl bg-white p-6 text-center text-sm text-[#66736A]">No templates match the search.</p>}
    </section>
  );
}

function VisualComposer({ user, initialTemplate, onSaved }: { user: User; initialTemplate: StudioTemplate | null; onSaved: (message: string) => void }) {
  const templateType = initialTemplate?.contentType === 'mcq'
    ? 'question'
    : initialTemplate?.contentType === 'calendar'
      ? 'resource'
      : initialTemplate?.contentType;
  const allowedContentTypes: ManagedContentType[] = ['note', 'question', 'important_question', 'assignment', 'resource', 'notice', 'result'];
  const startingContentType: ManagedContentType = allowedContentTypes.includes(templateType as ManagedContentType)
    ? templateType as ManagedContentType
    : 'note';
  const firstGrade = String(GRADES.find((item) => String(item.id) === '6')?.id || GRADES[0]?.id || '6');

  const [title, setTitle] = useState(initialTemplate?.title || '');
  const [summary, setSummary] = useState(initialTemplate?.description || '');
  const [contentType, setContentType] = useState<ManagedContentType>(startingContentType);
  const [lessonLabel, setLessonLabel] = useState('');
  const [questionKind, setQuestionKind] = useState<'standard' | 'mcq'>(initialTemplate?.contentType === 'mcq' ? 'mcq' : 'standard');
  const [grade, setGrade] = useState(firstGrade);
  const gradeSubjects = useMemo(() => SUBJECTS.filter((subject) => String(subject.grade) === grade), [grade]);
  const [subjectId, setSubjectId] = useState(gradeSubjects[0]?.id || '');
  const chapters = useMemo(() => CHAPTERS.filter((chapter) => chapter.subjectId === subjectId), [subjectId]);
  const [chapterId, setChapterId] = useState(chapters[0]?.id || '');
  const [blocks, setBlocks] = useState<VisualBlock[]>(() => initialTemplate
    ? [{ id:'template-heading', type:'heading', title:initialTemplate.title, content:'' }, { id:'template-body', type:'paragraph', title:'', content:initialTemplate.body }]
    : [{ id:'visual-intro', type:'heading', title:'Introduction', content:'' }]);
  const [attachments, setAttachments] = useState<ManagedContentAttachment[]>([]);
  const [topicTitle, setTopicTitle] = useState('');
  const [subtopicTitle, setSubtopicTitle] = useState('');
  const [mcqOptions, setMcqOptions] = useState<Record<'A'|'B'|'C'|'D', string>>({ A:'', B:'', C:'', D:'' });
  const [mcqCorrect, setMcqCorrect] = useState('');
  const [mcqExplanation, setMcqExplanation] = useState('');
  const [saving, setSaving] = useState(false);
  const [draggingBlockId, setDraggingBlockId] = useState<string | null>(null);
  const [reauthOpen, setReauthOpen] = useState(false);
  const [notice, setNotice] = useState('');
  const [mediaPickerOpen, setMediaPickerOpen] = useState(false);
  const [activeMediaBlockId, setActiveMediaBlockId] = useState<string | null>(null);
  const [previewOpen, setPreviewOpen] = useState(false);
  const [previewWidth, setPreviewWidth] = useState<'desktop' | 'narrow'>('desktop');
  const [savedDrafts, setSavedDrafts] = useState<ManagedSiteContent[]>([]);
  const [selectedDraftId, setSelectedDraftId] = useState('');
  const [editingId, setEditingId] = useState('');
  const [editingVersion, setEditingVersion] = useState(0);
  const [loadingDrafts, setLoadingDrafts] = useState(false);

  useEffect(() => {
    if (!gradeSubjects.some((item) => item.id === subjectId)) setSubjectId(gradeSubjects[0]?.id || '');
  }, [gradeSubjects, subjectId]);
  useEffect(() => {
    if (!chapters.some((item) => item.id === chapterId)) setChapterId(chapters[0]?.id || '');
  }, [chapters, chapterId]);

  const refreshDrafts = async () => {
    setLoadingDrafts(true);
    try {
      const token = await user.getIdToken();
      const response = await fetch('/api/admin/site-content?sourceTool=python-studio-web', {
        headers: { Authorization: 'Bearer ' + token },
        cache: 'no-store',
      });
      const data = await response.json().catch(() => null) as { items?: ManagedSiteContent[]; error?: string } | null;
      if (!response.ok) throw new Error(data?.error || 'Saved Visual Builder drafts could not be loaded.');
      setSavedDrafts(data?.items || []);
    } catch (cause) {
      setNotice(cause instanceof Error ? cause.message : 'Saved drafts could not be loaded.');
    } finally {
      setLoadingDrafts(false);
    }
  };

  useEffect(() => {
    let active = true;
    void (async () => {
      try {
        const token = await user.getIdToken();
        const response = await fetch('/api/admin/site-content?sourceTool=python-studio-web', {
          headers: { Authorization: 'Bearer ' + token },
          cache: 'no-store',
        });
        const data = await response.json().catch(() => null) as { items?: ManagedSiteContent[] } | null;
        if (active && response.ok) setSavedDrafts(data?.items || []);
      } catch {
        if (active) setNotice('Saved drafts could not be loaded. You can still create a new draft.');
      }
    })();
    return () => { active = false; };
  }, [user]);

  const updateBlock = (id: string, patch: Partial<VisualBlock>) =>
    setBlocks((items) => items.map((item) => item.id === id ? { ...item, ...patch } : item));
  const addBlock = (type: BlockType) =>
    setBlocks((items) => [...items, { id:'block-' + Date.now() + '-' + Math.random().toString(16).slice(2,7), type, title:'', content:'' }]);
  const moveBlock = (index: number, direction: -1 | 1) => setBlocks((items) => {
    const next = [...items]; const target = index + direction;
    if (target < 0 || target >= next.length) return items;
    [next[index], next[target]] = [next[target], next[index]];
    return next;
  });
  const duplicateBlock = (block: VisualBlock) =>
    setBlocks((items) => [...items, { ...block, id:'copy-' + Date.now() + '-' + Math.random().toString(16).slice(2,7) }]);
  const moveBlockById = (sourceId: string, targetId: string) => setBlocks((items) => {
    const sourceIndex = items.findIndex((item) => item.id === sourceId);
    const targetIndex = items.findIndex((item) => item.id === targetId);
    if (sourceIndex < 0 || targetIndex < 0 || sourceIndex === targetIndex) return items;
    const next = [...items];
    const [moving] = next.splice(sourceIndex, 1);
    next.splice(targetIndex, 0, moving);
    return next;
  });
  const markdown = useMemo(() => blocks.map(blockToMarkdown).filter(Boolean).join('\n\n'), [blocks]);
  const isNotice = contentType === 'notice';
  const isResult = contentType === 'result';
  const destinationType = isNotice ? 'notices' : isResult ? 'results' : 'chapter';
  const destinationId = isNotice ? 'notice-board' : isResult ? 'results-board' : chapterId;
  const isMcq = contentType === 'question' && questionKind === 'mcq';

  const loadDraft = () => {
    const item = savedDrafts.find((candidate) => candidate.id === selectedDraftId);
    if (!item) return;
    const textBlock = item.blocks?.find((block): block is Extract<ManagedContentBlock, { type: 'text' }> => block.type === 'text');
    const storedVisualBlocks = textBlock?.visualBlocks;
    setTitle(item.title);
    setSummary(item.summary || '');
    setContentType(item.contentType);
    setQuestionKind(item.subtype === 'mcq' ? 'mcq' : 'standard');
    setLessonLabel(item.subtype === 'mcq' ? '' : item.subtype || '');
    setAttachments(item.attachments || []);
    setBlocks(storedVisualBlocks?.length
      ? storedVisualBlocks
      : [{ id:'restored-markdown-body', type:'paragraph', title:'Restored Markdown content', content:item.body }]);
    const chapter = item.destinationType === 'chapter' ? CHAPTERS.find((candidate) => candidate.id === item.destinationId) : undefined;
    if (chapter) {
      const subject = SUBJECTS.find((candidate) => candidate.id === chapter.subjectId);
      if (subject) {
        setGrade(String(subject.grade));
        setSubjectId(subject.id);
      }
      setChapterId(chapter.id);
    }
    const metadata = item.metadata || {};
    setTopicTitle(String(metadata.topicTitle || ''));
    setSubtopicTitle(String(metadata.subtopicTitle || ''));
    setMcqOptions({
      A: String(metadata.mcqA || ''), B: String(metadata.mcqB || ''),
      C: String(metadata.mcqC || ''), D: String(metadata.mcqD || ''),
    });
    setMcqCorrect(String(metadata.mcqCorrect || ''));
    setMcqExplanation(String(metadata.mcqExplanation || ''));
    setEditingId(item.id);
    setEditingVersion(item.version);
    setPreviewOpen(false);
    setMediaPickerOpen(false);
    setNotice(storedVisualBlocks?.length
      ? 'Restored the original editable Visual Builder blocks from this protected draft.'
      : 'This saved record did not contain a Visual Builder layout. Its Markdown was restored as one editable text block.');
  };

  const startNewDraft = () => {
    setTitle('');
    setSummary('');
    setContentType('note');
    setLessonLabel('');
    setQuestionKind('standard');
    setBlocks([{ id:'visual-intro-' + Date.now(), type:'heading', title:'Introduction', content:'' }]);
    setAttachments([]);
    setTopicTitle('');
    setSubtopicTitle('');
    setMcqOptions({ A:'', B:'', C:'', D:'' });
    setMcqCorrect('');
    setMcqExplanation('');
    setEditingId('');
    setEditingVersion(0);
    setSelectedDraftId('');
    setPreviewOpen(false);
    setMediaPickerOpen(false);
    setNotice('Started a new protected Visual Builder draft.');
  };

  const insertMediaIntoActiveBlock = (asset: ManagedContentAttachment) => {
    if (!activeMediaBlockId) return;
    const activeBlock = blocks.find((block) => block.id === activeMediaBlockId);
    if (!activeBlock) return;
    const compatibleKinds: Partial<Record<BlockType, string[]>> = {
      image: ['image'], pdf: ['pdf'], powerpoint: ['document'], word: ['document'],
      audio: ['audio'], video: ['video'],
    };
    const allowedKinds = compatibleKinds[activeBlock.type] || [];
    if (!asset.kind || !allowedKinds.includes(asset.kind)) {
      setNotice('That file type does not match the selected ' + activeBlock.type + ' block. Choose a compatible file instead.');
      return;
    }
    if (attachments.length >= 20 && !attachments.some((item) => item.storageKey === asset.storageKey)) {
      setNotice('This item already has the maximum of 20 managed attachments.');
      return;
    }
    updateBlock(activeMediaBlockId, {
      content: asset.url,
      title: activeBlock.title.trim() || asset.label,
    });
    setAttachments((items) => items.some((item) => item.storageKey === asset.storageKey)
      ? items
      : [...items, asset]);
    setMediaPickerOpen(false);
    setActiveMediaBlockId(null);
    setNotice('Added "' + asset.label + '" to the selected block. It will remain private until the draft is published.');
  };

  const persistDraft = async (proofToken: string) => {
    if (saving) return;
    setSaving(true); setNotice('');
    try {
      const token = await user.getIdToken(true);
      const metadata: Record<string, string | number | boolean> = {
        sourceTool: 'python-studio-web',
        contentLayout: 'visual-order',
        ...(isMcq ? {
          topicTitle, subtopicTitle,
          mcqA: mcqOptions.A, mcqB: mcqOptions.B, mcqC: mcqOptions.C, mcqD: mcqOptions.D,
          mcqCorrect, mcqExplanation,
        } : {}),
      };
      const response = await fetch('/api/admin/site-content', {
        method:'POST',
        headers:{ Authorization:'Bearer ' + token, 'Content-Type':'application/json', 'X-Admin-Reauth-Proof': proofToken },
        body:JSON.stringify({
          ...(editingId ? { id: editingId, version: editingVersion } : {}),
          contentType, destinationType, destinationId,
          title:title.trim(), summary:summary.trim(), body:markdown,
          subtype: isMcq ? 'mcq' : lessonLabel.trim().slice(0, 80),
          status:'draft',
          attachments,
          blocks:[{
            id:'python-web-visual-content', type:'text', text:markdown, visualBlocks:blocks,
          }],
          metadata,
        }),
      });
      const data = await response.json().catch(() => null) as { item?: ManagedSiteContent; error?: string } | null;
      if (!response.ok || !data?.item?.id) throw new Error(data?.error || 'The draft could not be saved.');
      setEditingId(data.item.id);
      setEditingVersion(data.item.version);
      setSavedDrafts((items) => [data.item!, ...items.filter((item) => item.id !== data.item!.id)]);
      setSelectedDraftId(data.item.id);
      onSaved('Saved protected draft "' + title.trim() + '" (' + data.item.id + ', version ' + data.item.version + '). It has not been published.');
      setNotice('Saved successfully. The draft remains hidden from students until it is published in the School Content Manager.');
    } catch (cause) {
      setNotice(cause instanceof Error ? cause.message : 'Draft save failed.');
    } finally { setSaving(false); }
  };

  const save = () => {
    if (!title.trim() || title.trim().length > 200 || summary.trim().length > 800 ||
        lessonLabel.trim().length > 80 || markdown.length > 80_000 ||
        blocks.length < 1 || blocks.length > 80 || attachments.length > 20 ||
        (!isNotice && !isResult && !chapterId) || !markdown.trim() || saving) {
      setNotice('Check the title, summary, lesson label, selected chapter and content limits before saving.');
      return;
    }
    if (isMcq && (
      !mcqOptions.A.trim() || !mcqOptions.B.trim() || !mcqOptions.C.trim() || !mcqOptions.D.trim() ||
      !['A', 'B', 'C', 'D'].includes(mcqCorrect)
    )) {
      setNotice('An MCQ draft requires four non-empty options and one correct answer.');
      return;
    }
    setReauthOpen(true);
  };

  return (
    <section className="space-y-4">
      <ReauthModal
        open={reauthOpen}
        user={user}
        actionLabel="Save Academic Content draft"
        reauthBinding={{ action: 'managed_site_content_save', resourceType: 'school_content', resourceId: '*' }}
        onClose={() => setReauthOpen(false)}
        onSuccess={async (proofToken) => {
          setReauthOpen(false);
          if (!proofToken) {
            setNotice('Password verification did not return a confirmation proof. No draft was saved. Please retry.');
            return;
          }
          await persistDraft(proofToken);
        }}
      />
      <SectionHeading
        title="Visual Content Builder"
        description="Build student-facing lessons from ordered text, LaTeX, diagrams and managed media. Save protected drafts, reopen them later, and preview the rendered student page before publishing."
        actions={
          <div className="flex flex-wrap gap-2">
            <button type="button" onClick={startNewDraft} className="min-h-9 rounded-lg border border-[#DCE5DC] px-3 text-xs font-semibold text-[#35453A]">New draft</button>
          </div>
        }
      />

      <div className="grid gap-3 rounded-2xl border border-[#E0E7E0] bg-white p-4 sm:grid-cols-2 xl:grid-cols-4">
        <label className="text-xs font-semibold">Existing Visual Builder draft
          <select value={selectedDraftId} onChange={(event) => setSelectedDraftId(event.target.value)} className="mt-1 min-h-10 w-full rounded-lg border border-[#D2DAD2] bg-white px-3 text-sm font-normal">
            <option value="">Select a saved draft…</option>
            {savedDrafts.map((item) => <option key={item.id} value={item.id}>{item.title} · v{item.version} · {item.status}</option>)}
          </select>
        </label>
        <div className="flex items-end gap-2">
          <button type="button" onClick={loadDraft} disabled={!selectedDraftId} className="min-h-10 rounded-lg bg-[#21652A] px-3 text-xs font-semibold text-white disabled:opacity-40">Load draft</button>
          <button type="button" onClick={() => void refreshDrafts()} disabled={loadingDrafts} className="min-h-10 rounded-lg border border-[#DCE5DC] px-3 text-xs font-semibold">{loadingDrafts ? 'Refreshing…' : 'Refresh'}</button>
        </div>
        <label className="text-xs font-semibold">Content type
          <select value={contentType} onChange={(event) => setContentType(event.target.value as ManagedContentType)} className="mt-1 min-h-10 w-full rounded-lg border border-[#D2DAD2] bg-white px-3 text-sm font-normal">
            <option value="note">Notes</option>
            <option value="question">Questions &amp; answers</option>
            <option value="important_question">Important questions</option>
            <option value="assignment">Assignments</option>
            <option value="resource">Learning resources / PDFs</option>
            <option value="notice">Notice / announcement</option>
            <option value="result">Examination results</option>
          </select>
        </label>
        <div className="flex items-end text-xs text-[#66736A]">
          {editingId ? <span>Editing protected draft <strong className="font-mono">{editingId}</strong> · v{editingVersion}</span> : <span>New content is saved privately as a protected draft.</span>}
        </div>
      </div>

      <div className="rounded-xl border border-[#DCE5DC] bg-[#F7F9F7] p-3 text-xs text-[#66736A]">
        School content uses the Grades 6–12 curriculum below. Bachelor's content (TU B.Sc. CSIT) remains in its separate protected CSIT manager so course, semester and unit identities are not mixed with school grades.
      </div>

      <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_310px]">
        <div className="space-y-3">
          <div className="grid gap-3 rounded-2xl border border-[#E0E7E0] bg-white p-4 sm:grid-cols-2">
            <label className="text-xs font-semibold">Title students will see
              <input value={title} onChange={(event) => setTitle(event.target.value)} maxLength={200} className="mt-1 min-h-10 w-full rounded-lg border border-[#D2DAD2] px-3 text-sm font-normal" placeholder="Lesson title / notes / resource title" />
            </label>
            <label className="text-xs font-semibold">Summary
              <input value={summary} onChange={(event) => setSummary(event.target.value)} maxLength={800} className="mt-1 min-h-10 w-full rounded-lg border border-[#D2DAD2] px-3 text-sm font-normal" placeholder="Optional short summary" />
            </label>
            {!['notice','result'].includes(contentType) && <>
              <label className="text-xs font-semibold">Grade (6–12)
                <select value={grade} onChange={(event) => setGrade(event.target.value)} className="mt-1 min-h-10 w-full rounded-lg border border-[#D2DAD2] bg-white px-3 text-sm font-normal">
                  {[...GRADES].sort((a, b) => Number(a.id) - Number(b.id)).map((item) => <option key={item.id} value={String(item.id)}>{item.name}</option>)}
                </select>
              </label>
              <label className="text-xs font-semibold">Subject
                <select value={subjectId} onChange={(event) => setSubjectId(event.target.value)} className="mt-1 min-h-10 w-full rounded-lg border border-[#D2DAD2] bg-white px-3 text-sm font-normal">
                  {gradeSubjects.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}
                </select>
              </label>
              <label className="text-xs font-semibold sm:col-span-2">Lesson / chapter
                <select value={chapterId} onChange={(event) => setChapterId(event.target.value)} className="mt-1 min-h-10 w-full rounded-lg border border-[#D2DAD2] bg-white px-3 text-sm font-normal">
                  <option value="">Select a lesson / chapter</option>
                  {chapters.map((item) => <option key={item.id} value={item.id}>{item.number}. {item.title}</option>)}
                </select>
              </label>
              <label className="text-xs font-semibold sm:col-span-2">Lesson section / topic label (optional)
                <input value={lessonLabel} onChange={(event) => setLessonLabel(event.target.value)} maxLength={80} className="mt-1 min-h-10 w-full rounded-lg border border-[#D2DAD2] px-3 text-sm font-normal" placeholder="e.g. Notes, Worked examples, Exercise 1" />
              </label>
            </>}
          </div>

          {isMcq && (
            <section className="rounded-2xl border border-[#DCE5DC] bg-white p-4 space-y-3">
              <div><h3 className="text-sm font-bold">MCQ details</h3><p className="mt-1 text-xs text-[#66736A]">The four options and correct answer are stored as controlled question metadata, not exposed as a public answer key in the body text.</p></div>
              <div className="grid gap-3 sm:grid-cols-2">
                <label className="text-xs font-semibold">Topic<input value={topicTitle} onChange={(event) => setTopicTitle(event.target.value)} maxLength={500} className="mt-1 min-h-10 w-full rounded-lg border px-3 text-sm font-normal" /></label>
                <label className="text-xs font-semibold">Subtopic<input value={subtopicTitle} onChange={(event) => setSubtopicTitle(event.target.value)} maxLength={500} className="mt-1 min-h-10 w-full rounded-lg border px-3 text-sm font-normal" /></label>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                {(['A','B','C','D'] as const).map((key) => <label key={key} className="text-xs font-semibold">Option {key}
                  <input value={mcqOptions[key]} onChange={(event) => setMcqOptions((current) => ({ ...current, [key]: event.target.value }))} maxLength={500} className="mt-1 min-h-10 w-full rounded-lg border px-3 text-sm font-normal" />
                </label>)}
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <label className="text-xs font-semibold">Correct answer
                  <select value={mcqCorrect} onChange={(event) => setMcqCorrect(event.target.value)} className="mt-1 min-h-10 w-full rounded-lg border bg-white px-3 text-sm font-normal">
                    <option value="">Select correct option</option>{(['A','B','C','D'] as const).map((key) => <option key={key} value={key}>{key}</option>)}
                  </select>
                </label>
                <label className="text-xs font-semibold">Explanation
                  <textarea value={mcqExplanation} onChange={(event) => setMcqExplanation(event.target.value)} rows={3} maxLength={8000} className="mt-1 w-full rounded-lg border p-3 text-sm font-normal" />
                </label>
              </div>
            </section>
          )}

          <div className="space-y-3">
            {blocks.map((block, index) => (
              <article
                key={block.id}
                draggable
                onDragStart={(event) => {
                  event.dataTransfer.effectAllowed = 'move';
                  event.dataTransfer.setData('text/plain', block.id);
                  setDraggingBlockId(block.id);
                }}
                onDragOver={(event) => {
                  event.preventDefault();
                  event.dataTransfer.dropEffect = 'move';
                }}
                onDrop={(event) => {
                  event.preventDefault();
                  const sourceId = event.dataTransfer.getData('text/plain');
                  if (sourceId) moveBlockById(sourceId, block.id);
                  setDraggingBlockId(null);
                }}
                onDragEnd={() => setDraggingBlockId(null)}
                className={'rounded-2xl border border-[#DCE5DC] bg-white p-4 cursor-grab active:cursor-grabbing ' + (draggingBlockId === block.id ? 'opacity-60' : '')}
              >
                <div className="flex flex-wrap items-center gap-2">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#EFF5EF] text-xs font-bold text-[#28632E]">{index + 1}</span>
                  <span className="min-w-0 flex-1 text-xs font-bold text-[#1D1D1F]">{BLOCK_TYPES.find((item) => item.type === block.type)?.label || block.type}</span>
                  <button type="button" onClick={() => moveBlock(index,-1)} disabled={index===0} aria-label="Move block up" className="rounded-md border p-1.5 disabled:opacity-30"><ArrowUp className="h-3.5 w-3.5" /></button>
                  <button type="button" onClick={() => moveBlock(index,1)} disabled={index===blocks.length-1} aria-label="Move block down" className="rounded-md border p-1.5 disabled:opacity-30"><ArrowDown className="h-3.5 w-3.5" /></button>
                  <button type="button" onClick={() => duplicateBlock(block)} aria-label="Duplicate block" className="rounded-md border p-1.5"><Copy className="h-3.5 w-3.5" /></button>
                  <button type="button" onClick={() => setBlocks((items) => items.filter((item) => item.id !== block.id))} aria-label="Delete block" className="rounded-md border border-red-200 p-1.5 text-red-700"><Trash2 className="h-3.5 w-3.5" /></button>
                </div>
                <div className="mt-3 grid gap-2">
                  {block.type !== 'paragraph' && <label className="text-[11px] font-semibold text-[#59665C]">Title / caption / alt text
                    <input value={block.title} onChange={(event) => updateBlock(block.id,{ title:event.target.value })} maxLength={500} className="mt-1 min-h-9 w-full rounded-lg border border-[#D2DAD2] px-3 text-xs font-normal" placeholder="Optional title, caption, image alternative text or code language" />
                  </label>}
                  <label className="text-[11px] font-semibold text-[#59665C]">{BLOCK_TYPES.find((item) => item.type === block.type)?.hint || 'Content'}
                    <textarea rows={block.type === 'paragraph' || block.type === 'equation' || block.type === 'code' || block.type === 'diagram' || block.type === 'table' ? 6 : 3} value={block.content} onChange={(event) => updateBlock(block.id,{ content:event.target.value })} className="mt-1 w-full rounded-lg border border-[#D2DAD2] p-3 font-mono text-xs leading-5 font-normal" placeholder={BLOCK_TYPES.find((item) => item.type === block.type)?.hint} />
                  </label>
                  {(['image','pdf','powerpoint','word','audio','video'] as BlockType[]).includes(block.type) ? (
                    <button type="button" onClick={() => { setActiveMediaBlockId(block.id); setMediaPickerOpen(true); }} className="inline-flex min-h-9 w-fit items-center gap-2 rounded-lg border border-[#BFD3C2] bg-[#F1F8F1] px-3 text-xs font-semibold text-[#21652A] hover:bg-[#E6F2E7]">
                      <ImagePlus className="h-4 w-4" /> Browse / upload managed media
                    </button>
                  ) : null}
                </div>
              </article>
            ))}
          </div>

          {mediaPickerOpen && (
            <section className="rounded-2xl border border-[#BFD3C2] bg-[#F7FAF7] p-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div><h3 className="text-sm font-bold text-[#1D1D1F]">Choose or upload media</h3><p className="mt-1 text-xs text-[#66736A]">Choose a compatible file and it will be attached to the selected Visual Builder block. Uploads still require administrator reauthentication.</p></div>
                <button type="button" onClick={() => { setMediaPickerOpen(false); setActiveMediaBlockId(null); }} className="min-h-9 rounded-lg border border-[#DCE5DC] px-3 text-xs font-semibold">Close media library</button>
              </div>
              <AdminMediaManager user={user} onSelectAsset={insertMediaIntoActiveBlock} />
            </section>
          )}

          <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[#E0E7E0] bg-white p-4">
            <span className="text-xs text-[#66736A]">{blocks.length} block(s) · {markdown.length.toLocaleString()} Markdown characters · {attachments.length} managed attachment(s)</span>
            <div className="flex flex-wrap gap-2">
              <button type="button" onClick={() => {
                const payload = {
                  schemaVersion: 2, contentType, destinationType, destinationId,
                  title: title.trim(), summary: summary.trim(), lessonLabel,
                  body: markdown, blocks, attachments,
                };
                const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
                const url = URL.createObjectURL(blob);
                const anchor = document.createElement('a');
                anchor.href = url;
                anchor.download = (title.trim().replace(/[^a-zA-Z0-9_-]+/g, '-').replace(/^-|-$/g, '') || 'nebnotes-content') + '.json';
                document.body.appendChild(anchor);
                anchor.click();
                anchor.remove();
                window.setTimeout(() => URL.revokeObjectURL(url), 1000);
              }} className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-[#DCE5DC] px-3 text-xs font-semibold text-[#35453A]"><FileText className="h-4 w-4" />Export JSON</button>
              <button type="button" onClick={() => setPreviewOpen((current) => !current)} disabled={!markdown.trim()} className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-[#DCE5DC] px-3 text-xs font-semibold text-[#35453A] disabled:opacity-40">{previewOpen ? 'Close student preview' : 'Preview as student'}</button>
              <button type="button" onClick={() => void save()} disabled={saving} className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-[#21652A] px-4 text-xs font-semibold text-white disabled:opacity-50"><Save className="h-4 w-4" />{saving ? 'Saving draft…' : editingId ? 'Update protected draft' : 'Save protected draft'}</button>
            </div>
          </div>

          {previewOpen && (
            <section className="rounded-2xl border border-[#BFD3C2] bg-white p-4 space-y-3" aria-label="Student preview">
              <div className="flex flex-wrap items-center justify-between gap-2"><div><h3 className="text-sm font-bold">Student view preview</h3><p className="mt-1 text-xs text-[#66736A]">Rendered with the site's Markdown, KaTeX and managed-media renderer. This preview does not publish the draft.</p></div>
                <div className="flex gap-2">{(['desktop','narrow'] as const).map((width) => <button key={width} type="button" aria-pressed={previewWidth === width} onClick={() => setPreviewWidth(width)} className="rounded-lg border px-3 py-1.5 text-xs font-semibold aria-pressed:bg-emerald-100">{width === 'desktop' ? 'Desktop' : 'Mobile'}</button>)}</div>
              </div>
              <StudentPreviewFrame width={previewWidth}>
                <article className="min-h-[400px] bg-white px-5 py-6 text-[#1D1D1F] sm:px-8">
                  <header className="mb-6 border-b border-[#E5E5EA] pb-4">
                    <h1 className="text-2xl font-bold">{title || 'Untitled learning resource'}</h1>
                    {summary ? <p className="mt-2 text-sm leading-6 text-[#66736A]">{summary}</p> : null}
                    {!isNotice && !isResult ? <p className="mt-2 text-xs text-[#6E6E73]">Grade {grade} · {gradeSubjects.find((item) => item.id === subjectId)?.name || 'Subject'} · {chapters.find((item) => item.id === chapterId)?.title || 'Lesson'}</p> : null}
                  </header>
                  <MathRenderer content={markdown} />
                </article>
              </StudentPreviewFrame>
            </section>
          )}

          {notice && <p role="status" className="rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs text-amber-900">{notice}</p>}
        </div>

        <aside className="h-fit rounded-2xl border border-[#DCE5DC] bg-white p-4">
          <h3 className="text-sm font-bold">Add a content block</h3>
          <p className="mt-1 text-xs leading-5 text-[#6B786D]">Choose a block type. Use the arrows or drag-and-drop to change the reading order.</p>
          <div className="mt-3 grid gap-1.5 sm:grid-cols-2 xl:grid-cols-1">
            {BLOCK_TYPES.map((item) => <button key={item.type} type="button" onClick={() => addBlock(item.type)} className="flex min-h-9 items-center justify-between rounded-lg border border-[#E4EAE4] px-3 text-left text-xs font-semibold text-[#35453A] hover:bg-[#F3F7F3]"><span>{item.label}</span><Plus className="h-3.5 w-3.5 text-[#2E7D32]" /></button>)}
          </div>
          <div className="mt-4 rounded-xl bg-[#F7F9F7] p-3">
            <h4 className="text-xs font-bold">Markdown source</h4>
            <pre className="mt-2 max-h-72 overflow-auto whitespace-pre-wrap break-words text-[10px] leading-4 text-[#5D695F]">{markdown || 'Your Markdown will appear here.'}</pre>
          </div>
          <div className="mt-4 rounded-xl bg-[#F7F9F7] p-3 text-xs text-[#66736A]">
            <h4 className="font-bold text-[#1D1D1F]">Student visibility</h4>
            <p className="mt-1 leading-5">The Visual Builder saves drafts only. Publish or change student visibility later in School Contents. Bachelor's courses and units are managed separately under the CSIT section.</p>
          </div>
        </aside>
      </div>
    </section>
  );
}
function BulkQuestionImporter({ user }: { user: User }) {
  const [grade, setGrade] = useState(String(GRADES[0]?.id || '12'));
  const subjects = useMemo(() => SUBJECTS.filter((subject) => String(subject.grade) === grade), [grade]);
  const [subjectId, setSubjectId] = useState(subjects[0]?.id || '');
  const chapters = useMemo(() => CHAPTERS.filter((chapter) => chapter.subjectId === subjectId), [subjectId]);
  const [chapterId, setChapterId] = useState(chapters[0]?.id || '');
  const [source, setSource] = useState('');
  const [records, setRecords] = useState<Array<{number:string;question:string;answer:string}>>([]);
  const [nextIndex, setNextIndex] = useState(0);
  const [busy, setBusy] = useState(false);
  const [reauthOpen, setReauthOpen] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => { if (!subjects.some((item) => item.id === subjectId)) setSubjectId(subjects[0]?.id || ''); }, [subjects, subjectId]);
  useEffect(() => { if (!chapters.some((item) => item.id === chapterId)) setChapterId(chapters[0]?.id || ''); }, [chapters, chapterId]);

  const parse = () => {
    try {
      const parsed = parseQuestionBank(source);
      if (parsed.some((item) => item.question.length + item.answer.length > 79_900)) throw new Error('Each imported question and answer must fit within the 80,000-character server limit.');
      setRecords(parsed); setNextIndex(0); setMessage('Detected ' + parsed.length + ' complete question-and-answer pairs. Review the sample before saving.');
    } catch (cause) { setMessage(cause instanceof Error ? cause.message : 'Could not parse this question bank.'); }
  };

  const persistNextBatch = async () => {
    if (!chapterId || busy || nextIndex >= records.length) return;
    setBusy(true); setMessage('');
    const batch = records.slice(nextIndex, nextIndex + 40);
    let saved = 0;
    try {
      const token = await user.getIdToken(true);
      for (const item of batch) {
        const body = '**Question:**\n\n' + item.question + '\n\n**Answer / Solution:**\n\n' + item.answer;
        const response = await fetch('/api/admin/site-content', {
          method:'POST',
          headers:{ Authorization:'Bearer ' + token, 'Content-Type':'application/json' },
          body:JSON.stringify({
            contentType:'question', destinationType:'chapter', destinationId:chapterId,
            title:('Question ' + item.number + ': ' + item.question).slice(0,200),
            summary:'Grade ' + grade + ' · ' + (subjects.find((subject) => subject.id === subjectId)?.name || '') + ' · Bulk imported Q&A',
            body, subtype:'question-answer', status:'draft',
          }),
        });
        const result = await response.json().catch(() => null) as { error?:string } | null;
        if (!response.ok) throw new Error((result?.error || 'Save failed') + ' (saved ' + saved + ' of ' + batch.length + ' in this batch).');
        saved += 1;
      }
      const newIndex = nextIndex + saved;
      setNextIndex(newIndex);
      setMessage('Saved ' + newIndex + ' / ' + records.length + ' questions as protected drafts. ' + (newIndex < records.length ? 'Select Save next batch to continue.' : 'Import complete. Nothing was published.'));
    } catch (cause) {
      setNextIndex((index) => index + saved);
      setMessage(cause instanceof Error ? cause.message : 'Bulk import stopped.');
    } finally { setBusy(false); }
  };

  const saveNextBatch = () => {
    if (!chapterId || busy || nextIndex >= records.length) return;
    setReauthOpen(true);
  };

  return (
    <section className="space-y-4">
      <ReauthModal
        open={reauthOpen}
        user={user}
        actionLabel="Save the next batch of Q&A drafts"
        onClose={() => setReauthOpen(false)}
        onSuccess={async () => { setReauthOpen(false); await persistNextBatch(); }}
      />
      <SectionHeading title="Bulk Question & Answer Import" description="Paste a labelled Q&A bank once. This deterministic parser preserves the authored question, Markdown, LaTeX and answer text. The browser saves batches of 40 to stay below the existing API rate limit; up to 250 pairs can be queued." />
      <div className="grid gap-3 rounded-2xl border border-[#E0E7E0] bg-white p-4 sm:grid-cols-3">
        <label className="text-xs font-semibold">Grade<select value={grade} onChange={(event) => setGrade(event.target.value)} className="mt-1 min-h-10 w-full rounded-lg border px-3 text-sm font-normal">{GRADES.map((item)=><option key={item.id} value={String(item.id)}>{item.name}</option>)}</select></label>
        <label className="text-xs font-semibold">Subject<select value={subjectId} onChange={(event) => setSubjectId(event.target.value)} className="mt-1 min-h-10 w-full rounded-lg border px-3 text-sm font-normal">{subjects.map((item)=><option key={item.id} value={item.id}>{item.name}</option>)}</select></label>
        <label className="text-xs font-semibold sm:col-span-1">Chapter<select value={chapterId} onChange={(event) => setChapterId(event.target.value)} className="mt-1 min-h-10 w-full rounded-lg border px-3 text-sm font-normal"><option value="">Select chapter</option>{chapters.map((item)=><option key={item.id} value={item.id}>{item.number}. {item.title}</option>)}</select></label>
      </div>
      <div className="rounded-2xl border border-[#E0E7E0] bg-white p-4">
        <label htmlFor="bulk-qa-source" className="text-xs font-bold">Paste questions and answers</label>
        <textarea id="bulk-qa-source" rows={14} value={source} onChange={(event)=>setSource(event.target.value)} className="mt-2 w-full rounded-xl border border-[#D2DAD2] p-3 font-mono text-xs leading-5" placeholder={'Q1: Define an algorithm.\n\nAnswer: An algorithm is a finite sequence of well-defined steps...\n\nQ2: Explain ...\n\nSolution: ...'} />
        <div className="mt-3 flex flex-wrap gap-2">
          <button type="button" onClick={parse} disabled={!source.trim()} className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-[#21652A] px-4 text-xs font-semibold text-white"><Search className="h-4 w-4" /> Parse and preview</button>
          <button type="button" onClick={()=>{setSource('');setRecords([]);setNextIndex(0);setMessage('');}} className="min-h-10 rounded-lg border border-[#DCE5DC] px-4 text-xs font-semibold">Clear</button>
        </div>
      </div>
      {records.length > 0 && <div className="rounded-2xl border border-[#E0E7E0] bg-white p-4">
        <div className="flex flex-wrap items-center justify-between gap-2"><div><h3 className="text-sm font-bold">Import preview</h3><p className="mt-1 text-xs text-[#66736A]">{records.length} detected · {nextIndex} saved · {records.length-nextIndex} remaining</p></div><button type="button" onClick={()=>void saveNextBatch()} disabled={busy || nextIndex>=records.length || !chapterId} className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-[#21652A] px-4 text-xs font-semibold text-white disabled:opacity-50"><Save className="h-4 w-4" />{busy?'Saving…':'Save next batch ('+Math.min(40,records.length-nextIndex)+')'}</button></div>
        <div className="mt-3 max-h-[65vh] space-y-2 overflow-y-auto">
          {records.map((item,index)=>(
            <details key={item.number+'-'+index} open={index===0} className="rounded-xl border border-[#E5EAE5] bg-[#F7F9F7] p-3">
              <summary className="flex cursor-pointer list-none flex-wrap items-center justify-between gap-2 text-xs font-semibold text-[#26352B]">
                <span>Question {item.number} · {item.question.slice(0,120) || 'Empty question'}{item.question.length>120?'…':''}</span>
                <span className="text-[10px] font-bold uppercase text-[#2E7D32]">{index<nextIndex?'Saved draft':'Ready to review'}</span>
              </summary>
              <div className="mt-3 grid gap-3">
                <label className="text-[11px] font-semibold text-[#53645A]">Question number
                  <input value={item.number} disabled={index<nextIndex} onChange={(event)=>setRecords((items)=>items.map((record,recordIndex)=>recordIndex===index?{...record,number:event.target.value}:record))} className="mt-1 min-h-9 w-full rounded-lg border border-[#D2DAD2] bg-white px-3 text-xs font-normal disabled:bg-[#F1F1F1]" />
                </label>
                <label className="text-[11px] font-semibold text-[#53645A]">Complete question
                  <textarea rows={4} value={item.question} disabled={index<nextIndex} onChange={(event)=>setRecords((items)=>items.map((record,recordIndex)=>recordIndex===index?{...record,question:event.target.value}:record))} className="mt-1 w-full rounded-lg border border-[#D2DAD2] bg-white p-3 text-xs font-normal leading-5 disabled:bg-[#F1F1F1]" />
                </label>
                <label className="text-[11px] font-semibold text-[#53645A]">Complete answer / solution
                  <textarea rows={5} value={item.answer} disabled={index<nextIndex} onChange={(event)=>setRecords((items)=>items.map((record,recordIndex)=>recordIndex===index?{...record,answer:event.target.value}:record))} className="mt-1 w-full rounded-lg border border-[#D2DAD2] bg-white p-3 text-xs font-normal leading-5 disabled:bg-[#F1F1F1]" />
                </label>
                <div className="flex flex-wrap justify-between gap-2 text-[10px] text-[#66736A]">
                  <span>{item.question.length.toLocaleString()} question characters · {item.answer.length.toLocaleString()} answer characters</span>
                  <button type="button" disabled={index<nextIndex} onClick={()=>setRecords((items)=>items.filter((_record,recordIndex)=>recordIndex!==index))} className="rounded-lg border border-red-200 px-3 py-1.5 font-semibold text-red-700 disabled:cursor-not-allowed disabled:opacity-40">Exclude this question</button>
                </div>
              </div>
            </details>
          ))}
        </div>
      </div>}
      {message && <p role="status" className="rounded-xl border border-[#DCE5DC] bg-white p-3 text-xs leading-5 text-[#526256]">{message}</p>}
    </section>
  );
}

type ParsedTwoSourceMcq = {
  number: string;
  question: string;
  options: Record<'A' | 'B' | 'C' | 'D', string>;
  correctOptionKey: 'A' | 'B' | 'C' | 'D' | null;
  explanation: string;
  marks: number;
  reviewReasons: string[];
};

function parseTwoSourceQuestions(source: string): Array<Omit<ParsedTwoSourceMcq, 'correctOptionKey' | 'explanation' | 'reviewReasons'>> {
  const output: Array<Omit<ParsedTwoSourceMcq, 'correctOptionKey' | 'explanation' | 'reviewReasons'>> = [];
  let current: { number:string; prompt:string[]; options:Record<'A'|'B'|'C'|'D',string>; marks:number } | null = null;
  const finish = () => {
    if (!current) return;
    const question = current.prompt.join('\n').trim();
    output.push({ number:current.number, question, options:{...current.options}, marks:current.marks });
    current = null;
  };
  for (const raw of source.split(/\r?\n/)) {
    const line = raw.trim();
    if (!line) {
      if (current) current.prompt.push('');
      continue;
    }
    const q = line.match(/^(?:Q(?:uestion)?\.?\s*(?:No\.?\s*)?(\d{1,3})\s*[:.)-]?\s*|(\d{1,3})[.)]\s+)(.*)$/i);
    const option = line.match(/^([A-D])[).:\]]\s*(.+)$/i);
    const marks = line.match(/^(?:Marks?|Full marks?)\s*:\s*(\d+(?:\.\d+)?)$/i);
    if (q) {
      finish();
      current = {
        number:q[1] || q[2] || String(output.length+1),
        prompt:q[3] ? [q[3]] : [],
        options:{A:'',B:'',C:'',D:''},
        marks:1,
      };
      continue;
    }
    if (!current) continue;
    if (option) {
      current.options[option[1].toUpperCase() as 'A'|'B'|'C'|'D'] = option[2].trim();
      continue;
    }
    if (marks) {
      current.marks = Number(marks[1]);
      continue;
    }
    current.prompt.push(line);
  }
  finish();
  return output;
}

function parseTwoSourceAnswerKey(source: string): Map<string,{ key:'A'|'B'|'C'|'D'; explanation:string; duplicate?:boolean }> {
  const answers = new Map<string,{ key:'A'|'B'|'C'|'D'; explanation:string; duplicate?:boolean }>();
  let activeNumber = '';
  for (const raw of source.split(/\r?\n/)) {
    const line = raw.trim();
    if (!line) continue;
    const match = line.match(/^(?:Q(?:uestion)?\s*)?(\d{1,3})\s*[:.)=|\-]\s*([A-D])(?:\s*(?:[-|:]\s*)(.*))?$/i);
    if (match) {
      activeNumber = String(Number(match[1]));
      if (!answers.has(activeNumber)) {
        answers.set(activeNumber, { key:match[2].toUpperCase() as 'A'|'B'|'C'|'D', explanation:match[3]?.trim() || '' });
      } else {
        const existing = answers.get(activeNumber)!;
        existing.duplicate = true;
      }
      continue;
    }
    const explanation = line.match(/^(?:Explanation|Reason|Why)\s*:\s*(.*)$/i);
    if (explanation && activeNumber && answers.has(activeNumber)) {
      const previous = answers.get(activeNumber)!;
      previous.explanation = [previous.explanation, explanation[1]].filter(Boolean).join('\n');
      continue;
    }
    if (activeNumber && answers.has(activeNumber)) {
      const previous = answers.get(activeNumber)!;
      previous.explanation = [previous.explanation, line].filter(Boolean).join('\n');
    }
  }
  return answers;
}

function TwoSourceMcqImporter({ user }: { user: User }) {
  const [grade, setGrade] = useState(String(SUBJECTS[0]?.grade ?? GRADES[0]?.id ?? '12'));
  const gradeSubjects = useMemo(() => SUBJECTS.filter((subject) => String(subject.grade) === grade), [grade]);
  const [subjectId, setSubjectId] = useState(gradeSubjects[0]?.id || '');
  const subjectChapters = useMemo(() => CHAPTERS.filter((chapter) => chapter.subjectId === subjectId), [subjectId]);
  const [chapterId, setChapterId] = useState(subjectChapters[0]?.id || '');
  const [topic, setTopic] = useState('');
  const [subtopic, setSubtopic] = useState('');
  const [difficulty, setDifficulty] = useState<'easy'|'medium'|'hard'>('medium');
  const [questionSource, setQuestionSource] = useState('');
  const [answerSource, setAnswerSource] = useState('');
  const [records, setRecords] = useState<ParsedTwoSourceMcq[]>([]);
  const [nextIndex, setNextIndex] = useState(0);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [reauthOpen, setReauthOpen] = useState(false);

  useEffect(() => {
    if (!gradeSubjects.some((subject) => subject.id === subjectId)) setSubjectId(gradeSubjects[0]?.id || '');
  }, [gradeSubjects, subjectId]);

  useEffect(() => {
    if (!subjectChapters.some((chapter) => chapter.id === chapterId)) setChapterId(subjectChapters[0]?.id || '');
  }, [subjectChapters, chapterId]);

  const parse = () => {
    setError(''); setMessage('');
    try {
      const questions = parseTwoSourceQuestions(questionSource);
      const answers = parseTwoSourceAnswerKey(answerSource);
      if (!questions.length) throw new Error('No questions found. Start each prompt with Q1:, Question 1:, or 1.');
      const seen = new Set<string>();
      const combined = questions.map((question) => {
        const number = String(Number(question.number));
        const reviewReasons:string[] = [];
        if (!question.question) reviewReasons.push('Missing question prompt');
        if (question.question.length > 80_000) reviewReasons.push('Question exceeds the 80,000-character limit');
        if (seen.has(number)) reviewReasons.push('Duplicate question number');
        seen.add(number);
        (['A','B','C','D'] as const).forEach((key) => {
          if (!question.options[key]) reviewReasons.push('Missing option '+key);
          else if (question.options[key].length > 500) reviewReasons.push('Option '+key+' exceeds 500 characters');
        });
        const keyed = answers.get(number);
        if (!keyed) reviewReasons.push('Answer key entry missing');
        if (keyed?.duplicate) reviewReasons.push('Duplicate answer key entry');
        if ((keyed?.explanation || '').length > 500) reviewReasons.push('Explanation exceeds 500 characters');
        if (question.marks <= 0 || !Number.isFinite(question.marks)) reviewReasons.push('Invalid marks');
        return {
          ...question,
          number,
          correctOptionKey:keyed?.key || null,
          explanation:keyed?.explanation || '',
          reviewReasons,
        };
      });
      const extraAnswers = Array.from(answers.keys()).filter((number) => !seen.has(number));
      if (extraAnswers.length) setMessage('Answer key contains number(s) not found in the question list: ' + extraAnswers.join(', ') + '. Those entries were not attached to another question.');
      setRecords(combined);
      setNextIndex(0);
      const flagged = combined.filter((item) => item.reviewReasons.length).length;
      setMessage((previous) => [previous, 'Matched '+combined.length+' question(s) by number. '+flagged+' require review.'].filter(Boolean).join(' '));
    } catch (cause) {
      setRecords([]);
      setError(cause instanceof Error ? cause.message : 'Could not parse the two sources.');
    }
  };

  const saveBatch = async () => {
    if (!user || !chapterId || busy || !records.length) return;
    if (records.some((item) => item.reviewReasons.length)) {
      setError('Resolve every NEEDS REVIEW item before queueing this batch.');
      return;
    }
    setBusy(true); setError(''); setMessage('');
    const batch = records.slice(nextIndex,nextIndex+35);
    let saved=0;
    try {
      const token = await user.getIdToken(true);
      for (const item of batch) {
        const response = await fetch('/api/admin/site-content', {
          method:'POST',
          headers:{ Authorization:'Bearer '+token, 'Content-Type':'application/json' },
          body:JSON.stringify({
            contentType:'question', subtype:'mcq', destinationType:'chapter', destinationId:chapterId,
            title:item.question.slice(0,200), body:item.question, summary:'',
            status:'needs_review',
            metadata:{
              mcqA:item.options.A, mcqB:item.options.B, mcqC:item.options.C, mcqD:item.options.D,
              mcqCorrect:item.correctOptionKey, mcqExplanation:item.explanation, mcqMarks:item.marks,
              topicTitle:topic.trim(), subtopicTitle:subtopic.trim(), mcqDifficulty:difficulty,
            },
          }),
        });
        const result = await response.json().catch(() => null) as { error?:string } | null;
        if (!response.ok) throw new Error((result?.error || 'MCQ save failed')+'. Queued '+saved+' of '+batch.length+' in this batch.');
        saved+=1;
      }
      const index=nextIndex+saved;
      setNextIndex(index);
      setMessage('Queued '+index+' / '+records.length+' MCQs for editorial review. No item was published.');
    } catch (cause) {
      setNextIndex((index)=>index+saved);
      setError(cause instanceof Error ? cause.message : 'MCQ batch save stopped.');
    } finally { setBusy(false); }
  };

  return (
    <div className="rounded-2xl border border-[#DCE5DC] bg-white p-5 space-y-4">
      <ReauthModal
        open={reauthOpen}
        user={user}
        actionLabel={'Queue '+Math.min(35,Math.max(0,records.length-nextIndex))+' matched MCQ(s) for editorial review'}
        onClose={()=>setReauthOpen(false)}
        onSuccess={async()=>{ setReauthOpen(false); await saveBatch(); }}
      />
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div><h3 className="text-sm font-bold">Two-source MCQ batch importer</h3><p className="mt-1 text-xs leading-5 text-[#66736A]">Paste questions/options and the separate answer key/explanations. Matching is deterministic by question number; unmatched or incomplete entries are flagged and cannot be queued.</p></div>
        <span className="rounded-lg bg-[#EFF5EF] px-2.5 py-1.5 text-[10px] font-bold text-[#28632E]">Up to 250 parsed · 35 per save batch</span>
      </div>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        <label className="text-xs font-semibold">1. Grade<select value={grade} onChange={(event)=>setGrade(event.target.value)} className="mt-1 min-h-10 w-full rounded-lg border border-[#D2DAD2] bg-white px-3 text-sm font-normal">{[...GRADES].sort((a,b)=>Number(a.id)-Number(b.id)).map((item)=><option key={item.id} value={String(item.id)}>{item.name}</option>)}</select></label>
        <label className="text-xs font-semibold">2. Subject<select value={subjectId} onChange={(event)=>setSubjectId(event.target.value)} className="mt-1 min-h-10 w-full rounded-lg border border-[#D2DAD2] bg-white px-3 text-sm font-normal"><option value="">Choose subject</option>{gradeSubjects.map((subject)=><option key={subject.id} value={subject.id}>{subject.name}</option>)}</select></label>
        <label className="text-xs font-semibold">3. Chapter / Lesson<select value={chapterId} onChange={(event)=>setChapterId(event.target.value)} className="mt-1 min-h-10 w-full rounded-lg border border-[#D2DAD2] bg-white px-3 text-sm font-normal"><option value="">Choose chapter</option>{subjectChapters.map((chapter)=><option key={chapter.id} value={chapter.id}>{chapter.title}</option>)}</select></label>
        <label className="text-xs font-semibold">Topic<input value={topic} onChange={(event)=>setTopic(event.target.value)} maxLength={200} className="mt-1 min-h-10 w-full rounded-lg border border-[#D2DAD2] px-3 text-sm font-normal" placeholder="Optional topic" /></label>
        <label className="text-xs font-semibold">Subtopic<input value={subtopic} onChange={(event)=>setSubtopic(event.target.value)} maxLength={200} className="mt-1 min-h-10 w-full rounded-lg border border-[#D2DAD2] px-3 text-sm font-normal" placeholder="Optional subtopic" /></label>
        <label className="text-xs font-semibold sm:col-span-2">Difficulty<select value={difficulty} onChange={(event)=>setDifficulty(event.target.value as 'easy'|'medium'|'hard')} className="mt-1 min-h-10 w-full rounded-lg border border-[#D2DAD2] bg-white px-3 text-sm font-normal"><option value="easy">Easy</option><option value="medium">Medium</option><option value="hard">Hard</option></select></label>
      </div>
      <div className="grid gap-3 lg:grid-cols-2">
        <label className="text-xs font-semibold">Source 1 · Questions and A–D options<textarea value={questionSource} onChange={(event)=>setQuestionSource(event.target.value)} rows={11} className="mt-1 w-full rounded-xl border border-[#D2DAD2] p-3 font-mono text-xs leading-5 font-normal" placeholder={'Q. 1. Question prompt\\nA) Option A\\nB) Option B\\nC) Option C\\nD) Option D\\n\\nQ. 2. ...'} /></label>
        <label className="text-xs font-semibold">Source 2 · Answer key and explanations<textarea value={answerSource} onChange={(event)=>setAnswerSource(event.target.value)} rows={11} className="mt-1 w-full rounded-xl border border-[#D2DAD2] p-3 font-mono text-xs leading-5 font-normal" placeholder={'1: C - Explanation for question 1\\n2: A - Explanation for question 2\\n\\nExplanation: additional details'} /></label>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <button type="button" onClick={parse} disabled={!questionSource.trim() || !answerSource.trim()} className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-[#21652A] px-4 text-xs font-semibold text-white"><Search className="h-4 w-4" />Match and validate</button>
        <button type="button" onClick={()=>{setQuestionSource('');setAnswerSource('');setRecords([]);setNextIndex(0);setMessage('');setError('');}} className="min-h-10 rounded-lg border border-[#DCE5DC] px-4 text-xs font-semibold">Clear sources</button>
      </div>
      {records.length>0 && <div className="rounded-xl border border-[#E1E8E1] p-3">
        <div className="flex flex-wrap items-center justify-between gap-2"><div><div className="text-xs font-bold">Matched preview</div><div className="mt-1 text-[11px] text-[#6B786D]">{records.length} parsed · {records.filter((item)=>!item.reviewReasons.length).length} ready · {records.filter((item)=>item.reviewReasons.length).length} NEEDS REVIEW · {nextIndex} queued</div></div><button type="button" onClick={()=>setReauthOpen(true)} disabled={busy || !chapterId || records.some((item)=>item.reviewReasons.length) || nextIndex>=records.length} className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-[#21652A] px-4 text-xs font-semibold text-white disabled:opacity-40"><ShieldCheck className="h-4 w-4" />{busy?'Queueing…':'Queue next batch'}</button></div>
        <div className="mt-3 max-h-[360px] space-y-2 overflow-y-auto">{records.map((item,index)=><div key={item.number+'-'+index} className="rounded-lg bg-[#F7F9F7] p-3"><div className="flex items-start justify-between gap-2"><span className="text-xs font-bold">Q{item.number} · {item.question.slice(0,180)}</span><span className={'shrink-0 rounded px-2 py-1 text-[9px] font-bold '+(item.reviewReasons.length?'bg-amber-100 text-amber-900':'bg-green-100 text-green-900')}>{item.reviewReasons.length?'NEEDS REVIEW':'READY'}</span></div><div className="mt-2 grid grid-cols-2 gap-1 text-[10px] text-[#657166]">{(['A','B','C','D'] as const).map((key)=><div key={key}>{key}) {item.options[key] || '—'}</div>)}</div>{item.reviewReasons.length>0&&<p className="mt-2 text-[10px] text-amber-900">{item.reviewReasons.join(' · ')}</p>}</div>)}</div>
      </div>}
      {message && <p role="status" className="rounded-xl border border-[#DCE5DC] bg-[#F7F9F7] p-3 text-xs text-[#526256]">{message}</p>}
      {error && <p role="alert" className="rounded-xl border border-red-200 bg-red-50 p-3 text-xs text-red-800">{error}</p>}
    </div>
  );
}

function PublishingStatus({ user }: { user: User }) {
  const [loading, setLoading] = useState(false);
  const [available, setAvailable] = useState<boolean | null>(null);
  const [reason, setReason] = useState('Not checked');
  const [events, setEvents] = useState<Array<{ actionType?:string; description?:string; createdAt?:string }>>([]);
  const refresh = useCallback(async () => {
    setLoading(true);
    try {
      const token = await user.getIdToken();
      const response = await fetch('/api/admin/activity?includeGithub=true', { headers:{ Authorization:'Bearer '+token }, cache:'no-store' });
      const data = await response.json().catch(() => null) as { githubSync?:{available?:boolean;reason?:string}; events?:Array<{actionType?:string;description?:string;createdAt?:string}> } | null;
      if (!response.ok) throw new Error('GitHub activity endpoint returned HTTP ' + response.status);
      setAvailable(data?.githubSync?.available ?? false);
      setReason(data?.githubSync?.reason || (data?.githubSync?.available ? 'GitHub activity endpoint is responding.' : 'GitHub server integration is not configured or not reachable.'));
      setEvents(Array.isArray(data?.events) ? data.events.slice(0,8) : []);
    } catch (cause) {
      setAvailable(false);
      setReason(cause instanceof Error ? cause.message : 'Could not check GitHub activity.');
    } finally { setLoading(false); }
  }, [user]);
  useEffect(()=>{void refresh();},[refresh]);

  return (
    <section className="space-y-4">
      <SectionHeading title="GitHub Publishing & Deployment" description="Inspect the website-side GitHub connection and understand the safe publishing boundary." actions={<button type="button" onClick={()=>void refresh()} disabled={loading} className="inline-flex min-h-9 items-center gap-2 rounded-lg border border-[#DCE5DC] bg-white px-3 text-xs font-semibold"><RefreshCw className={'h-3.5 w-3.5 '+(loading?'animate-spin':'')} />Refresh status</button>} />
      <div className="grid gap-3 md:grid-cols-2">
        <div className="rounded-2xl border border-[#E0E7E0] bg-white p-5"><div className="text-xs font-semibold text-[#647166]">GitHub activity integration</div><div className="mt-2 flex items-center gap-2 text-sm font-bold">{available===true?<CheckCircle2 className="h-4 w-4 text-green-700" />:<Activity className="h-4 w-4 text-amber-700" />}{available===true?'Available':'Not verified'}</div><p className="mt-2 text-xs leading-5 text-[#66736A]">{reason}</p></div>
        <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5"><h3 className="text-sm font-bold text-amber-950">Create PR from the desktop Studio</h3><p className="mt-2 text-xs leading-5 text-amber-900">The desktop publisher creates an isolated branch and pull request using your local Git worktree and GitHub CLI authentication. The Cloudflare browser runtime cannot access your local Git checkout. This Web Edition will not collect a GitHub PAT or push directly to master.</p><Link href="https://github.com/krishnakumar-hq/nebnotes/tree/master/tools/python-studio" target="_blank" className="mt-3 inline-flex min-h-9 items-center rounded-lg bg-amber-900 px-3 text-xs font-semibold text-white">Open desktop Studio source</Link></div>
      </div>
      <div className="rounded-2xl border border-[#E0E7E0] bg-white p-5"><h3 className="text-sm font-bold">Recent website activity</h3>{events.length? <div className="mt-3 divide-y divide-[#EDF0ED]">{events.map((event,index)=><div key={index} className="py-2"><div className="text-xs font-semibold">{event.description || event.actionType || 'Admin event'}</div><div className="mt-1 text-[10px] text-[#879188]">{event.createdAt ? new Date(event.createdAt).toLocaleString() : event.actionType || ''}</div></div>)}</div>:<p className="mt-2 text-xs text-[#68756A]">No recent events returned by the activity endpoint.</p>}</div>
    </section>
  );
}
