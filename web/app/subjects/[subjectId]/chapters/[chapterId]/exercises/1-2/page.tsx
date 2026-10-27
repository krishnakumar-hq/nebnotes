'use client';

export const runtime = 'edge';

import { useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { Breadcrumb } from '../../../../../../../components/Breadcrumb';
import { MathRenderer } from '../../../../../../../components/MathRenderer';
import { Grade11MathExerciseNavigation } from '../../../../../../../components/Grade11MathExerciseNavigation';
import {
  getGrade11MathExerciseHref,
  getGrade11MathTextbookChapterIdForExerciseId,
  isGrade11MathLegacyExerciseRoute,
} from '../../../../../../../../shared/data/grade11MathTextbookStructure';

interface ExercisePart {
  label: string;
  prompt: string;
  answer: string;
  note?: string;
}

interface ExerciseQuestion {
  number: number;
  prompt: string;
  parts: ExercisePart[];
}

const exerciseQuestions: ExerciseQuestion[] = [
  {
    number: 1,
    prompt: 'If $A\\cap B=\\varnothing$, prove that:',
    parts: [
      {
        label: 'a',
        prompt: '$A\\subseteq\\overline{B}$',
        answer: `Proof.
Let $x$ be arbitrary and suppose $x\\in A$.
If $x\\in B$, then $x\\in A\\cap B$, contradicting $A\\cap B=\\varnothing$.
Therefore $x\\notin B$, so $x\\in\\overline{B}$.
Thus every element of $A$ belongs to $\\overline{B}$, and $A\\subseteq\\overline{B}$.`,
      },
      {
        label: 'b',
        prompt: '$B\\cap\\overline{A}=B$',
        answer: `Proof.
Since $A\\cap B=\\varnothing$, every $x\\in B$ satisfies $x\\notin A$. Hence
$x\\in B\\iff (x\\in B\\text{ and }x\\notin A)\\iff x\\in B\\cap\\overline{A}$.
Therefore $B\\cap\\overline{A}=B$.`,
        note: 'The complement bar over $A$ is restored from the source proof, which uses $x\\notin A$.',
      },
      {
        label: 'c',
        prompt: '$A\\cup\\overline{B}=\\overline{B}$',
        answer: `Proof.
Part (a) gives $A\\subseteq\\overline{B}$.
Thus every element of $A\\cup\\overline{B}$ belongs to $\\overline{B}$, and every element of $\\overline{B}$ belongs to $A\\cup\\overline{B}$.
Therefore $A\\cup\\overline{B}=\\overline{B}$.`,
        note: 'The complement bar over $B$ is restored from the source proof.',
      },
    ],
  },
  {
    number: 2,
    prompt: 'If $A\\subseteq B$, prove that:',
    parts: [
      {
        label: 'a',
        prompt: '$\\overline{B}\\subseteq\\overline{A}$',
        answer: `Proof.
Let $x\\in\\overline{B}$. Then $x\\notin B$.
Since $A\\subseteq B$, an element outside $B$ is also outside $A$.
Thus $x\\notin A$, so $x\\in\\overline{A}$.
Therefore $\\overline{B}\\subseteq\\overline{A}$.`,
        note: 'The complement bars are restored from the source proof, which establishes this inclusion.',
      },
      {
        label: 'b',
        prompt: '$A\\cup B=B$',
        answer: `Proof.
For any $x$,
$x\\in A\\cup B\\iff (x\\in A\\text{ or }x\\in B)$.
Because $A\\subseteq B$, $x\\in A$ implies $x\\in B$. Hence
$(x\\in A\\text{ or }x\\in B)\\iff x\\in B$.
Therefore $A\\cup B=B$.`,
      },
      {
        label: 'c',
        prompt: '$A\\cap B=A$',
        answer: `Proof.
For any $x$,
$x\\in A\\cap B\\iff (x\\in A\\text{ and }x\\in B)$.
Since $A\\subseteq B$, every $x\\in A$ also belongs to $B$. Thus
$(x\\in A\\text{ and }x\\in B)\\iff x\\in A$.
Therefore $A\\cap B=A$.`,
      },
    ],
  },
  {
    number: 3,
    prompt: 'Prove that:',
    parts: [
      {
        label: 'a',
        prompt: '$B-A=B\\cap\\overline{A}$',
        answer: `By definition,
$B-A=\\{x:x\\in B\\text{ and }x\\notin A\\}$.
Since $\\overline{A}=\\{x:x\\notin A\\}$,
$B-A=\\{x:x\\in B\\text{ and }x\\in\\overline{A}\\}=B\\cap\\overline{A}$.`,
        note: 'The complement bar over $A$ is restored from the source set-builder proof.',
      },
      {
        label: 'b',
        prompt: '$A-B=A\\cap\\overline{B}$',
        answer: `By definition,
$A-B=\\{x:x\\in A\\text{ and }x\\notin B\\}$.
Since $\\overline{B}=\\{x:x\\notin B\\}$,
$A-B=\\{x:x\\in A\\text{ and }x\\in\\overline{B}\\}=A\\cap\\overline{B}$.`,
        note: 'The complement bar over $B$ is restored from the source set-builder proof.',
      },
      {
        label: 'c',
        prompt: '$A-B=B-A$',
        answer: `The equality is false for arbitrary sets. For example, take $A=\\{1\\}$ and $B=\\varnothing$.
Then $A-B=\\{1\\}$, while $B-A=\\varnothing$, so $A-B\\ne B-A$.
In fact, $A-B$ and $B-A$ are disjoint. If they are equal, they must both be empty, which implies $A\\subseteq B$ and $B\\subseteq A$; hence $A=B$.
Therefore $A-B=B-A$ holds exactly when $A=B$.`,
        note: 'The supplied statement is retained, but its claimed identity is not true without the additional condition $A=B$.',
      },
    ],
  },
  {
    number: 4,
    prompt: 'If $A$, $B$ and $C$ are subsets of a universal set $U$, prove that:',
    parts: [
      {
        label: 'a',
        prompt: '$A\\cup(B\\cap C)=(A\\cup B)\\cap(A\\cup C)$',
        answer: `Let $x$ be arbitrary.
$x\\in A\\cup(B\\cap C)$
$\\iff x\\in A\\text{ or }(x\\in B\\text{ and }x\\in C)$
$\\iff (x\\in A\\text{ or }x\\in B)\\text{ and }(x\\in A\\text{ or }x\\in C)$
$\\iff x\\in(A\\cup B)\\cap(A\\cup C)$.
Therefore $A\\cup(B\\cap C)=(A\\cup B)\\cap(A\\cup C)$ by the distributive law.`,
      },
      {
        label: 'b',
        prompt: '$A\\cap(B\\cup C)=(A\\cap B)\\cup(A\\cap C)$',
        answer: `Let $x$ be arbitrary.
$x\\in A\\cap(B\\cup C)$
$\\iff x\\in A\\text{ and }(x\\in B\\text{ or }x\\in C)$
$\\iff (x\\in A\\text{ and }x\\in B)\\text{ or }(x\\in A\\text{ and }x\\in C)$
$\\iff x\\in(A\\cap B)\\cup(A\\cap C)$.
Therefore $A\\cap(B\\cup C)=(A\\cap B)\\cup(A\\cap C)$ by the distributive law.`,
      },
    ],
  },
  {
    number: 5,
    prompt: 'If $A$, $B$ and $C$ are subsets of a universal set $U$, prove that:',
    parts: [
      {
        label: 'a',
        prompt: '$\\overline{A\\cup B}=\\overline{A}\\cap\\overline{B}$',
        answer: `Let $x\\in U$.
$x\\in\\overline{A\\cup B}$
$\\iff x\\notin A\\cup B$
$\\iff (x\\notin A\\text{ and }x\\notin B)$
$\\iff (x\\in\\overline{A}\\text{ and }x\\in\\overline{B})$
$\\iff x\\in\\overline{A}\\cap\\overline{B}$.
Hence $\\overline{A\\cup B}=\\overline{A}\\cap\\overline{B}$.`,
      },
      {
        label: 'b',
        prompt: '$\\overline{A\\cap B}=\\overline{A}\\cup\\overline{B}$',
        answer: `Let $x\\in U$.
$x\\in\\overline{A\\cap B}$
$\\iff x\\notin A\\cap B$
$\\iff (x\\notin A\\text{ or }x\\notin B)$
$\\iff (x\\in\\overline{A}\\text{ or }x\\in\\overline{B})$
$\\iff x\\in\\overline{A}\\cup\\overline{B}$.
Hence $\\overline{A\\cap B}=\\overline{A}\\cup\\overline{B}$.`,
        note: 'The source proof starts with the union complement, but its question and following steps prove the intersection-complement identity shown here.',
      },
      {
        label: 'c',
        prompt: '$A-(B\\cup C)=(A-B)\\cap(A-C)=(A-B)-C$',
        answer: `Let $x$ be arbitrary.
$x\\in A-(B\\cup C)$
$\\iff x\\in A\\text{ and }x\\notin(B\\cup C)$
$\\iff x\\in A,\\ x\\notin B,\\text{ and }x\\notin C$.
These same conditions give
$x\\in(A-B)\\cap(A-C)$ and $x\\in(A-B)-C$.
Thus the three sets have exactly the same elements:
$A-(B\\cup C)=(A-B)\\cap(A-C)=(A-B)-C$.`,
      },
      {
        label: 'd',
        prompt: '$A-(B\\cap C)=(A-B)\\cup(A-C)$',
        answer: `Let $x$ be arbitrary.
$x\\in A-(B\\cap C)$
$\\iff x\\in A\\text{ and }x\\notin(B\\cap C)$
$\\iff x\\in A\\text{ and }(x\\notin B\\text{ or }x\\notin C)$
$\\iff (x\\in A\\text{ and }x\\notin B)\\text{ or }(x\\in A\\text{ and }x\\notin C)$
$\\iff x\\in(A-B)\\cup(A-C)$.
Hence $A-(B\\cap C)=(A-B)\\cup(A-C)$.`,
      },
    ],
  },
];

const sourceMcqHints = [
  '$A\\cap B=\\varnothing$ means there is no common element in $A$ and $B$.',
  '$A\\cup B=\\varnothing$ means $A=\\varnothing$ and $B=\\varnothing$, so $A\\cup B=A\\cap B$.',
  'The supplied hint refers to a Venn diagram and states $A\\cap B=A\\Rightarrow A\\subseteq B$; the diagram is not present in the supplied text.',
  'The supplied hint refers to a Venn diagram and states $A\\cup B=A\\Rightarrow B\\subset A$; the diagram is not present in the supplied text.',
  'The supplied hint states $B\\subseteq A\\Rightarrow\\overline{A}\\subseteq\\overline{B}$ and refers to a Venn diagram that is not present.',
  'All of the above (the source gives no question or options).',
  'All of the above (the source gives no question or options).',
  '$A\\cap B=\\varnothing\\Rightarrow A\\subseteq\\overline{B}$; the supplied hint refers to a Venn diagram that is not present.',
  '$A\\triangle B=(A-B)\\cup(B-A)$, which is a subset of $A\\cup B$.',
  '$(A-B)\\cup(B-A)=(A\\cup B)-(A\\cap B)$.',
  '$\\{0\\}$ contains the element $0$, so $\\varnothing\\ne\\{0\\}$.',
  'If $A\\subseteq B$, then $A\\cap B=A$, $A\\cup B=B$, and $\\overline{B}\\subseteq\\overline{A}$.',
  '$A-B=\\overline{B}-\\overline{A}$.',
  '$A-B=A\\cap\\overline{B}$.',
  'The source gives De Morgan’s law: $\\overline{A\\cup B}=\\overline{A}\\cap\\overline{B}$.',
  '$A-(B\\cup C)=(A-B)\\cap(A-C)$.',
];

function ExercisePartView({ part }: { part: ExercisePart }) {
  return (
    <div className="rounded-2xl border border-[#E5E5EA] bg-white p-4 sm:p-5">
      <h3 className="text-sm font-bold text-[#0071E3]">({part.label})</h3>
      <div className="mt-2 text-[16px] leading-7 text-[#1D1D1F]">
        <MathRenderer content={part.prompt} />
      </div>
      <div className="mt-4 rounded-xl border-l-4 border-[#34C759] bg-[#F6FBF7] p-4">
        <p className="mb-1 text-xs font-bold uppercase tracking-wide text-[#287D3C]">Answer and working</p>
        <div className="text-sm leading-6 text-[#1D1D1F]">
          <MathRenderer content={part.answer} />
        </div>
      </div>
      {part.note && (
        <div className="mt-3 rounded-lg bg-amber-50 p-3 text-sm leading-6 text-amber-900">
          <strong>Source note:</strong> <MathRenderer content={part.note} />
        </div>
      )}
    </div>
  );
}

export default function Grade11MathExercise12Page() {
  const params = useParams<{ subjectId: string; chapterId: string }>();
  const router = useRouter();
  const canonicalChapterId = getGrade11MathTextbookChapterIdForExerciseId('1-2');
  const chapterUrl = canonicalChapterId ? `/subjects/g11-sci-math/chapters/${canonicalChapterId}` : '/subjects/g11-sci-math';
  const chapterOverviewUrl = canonicalChapterId ? `${chapterUrl}?overview=1` : chapterUrl;
  const canonicalExerciseUrl = getGrade11MathExerciseHref('1-2');
  const isLegacyRoute = isGrade11MathLegacyExerciseRoute('1-2', params.chapterId);
  const exercise11Url = `${chapterUrl}/exercises/1-1`;

  useEffect(() => {
    if (isLegacyRoute && canonicalExerciseUrl) router.replace(canonicalExerciseUrl);
  }, [canonicalExerciseUrl, isLegacyRoute, router]);

  if (params.subjectId !== 'g11-sci-math' || !canonicalChapterId || (params.chapterId !== canonicalChapterId && !isLegacyRoute)) {
    return (
      <div className="min-h-screen bg-[#FAF8F5] px-4 py-20">
        <div className="mx-auto max-w-xl rounded-2xl border border-[#E5E5EA] bg-white p-8 text-center">
          <h1 className="text-2xl font-bold text-[#1D1D1F]">Exercise not found</h1>
          <p className="mt-3 text-sm text-[#6E6E73]">This exercise page is for Grade 11 Science Mathematics, Chapter 1 only.</p>
          <Link href={chapterUrl} className="mt-5 inline-block font-semibold text-[#0071E3]">Go to Grade 11 Mathematics Chapter 1</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF8F5] px-4 py-7 sm:px-6">
      <div className="mx-auto max-w-5xl space-y-6">
        <Breadcrumb items={[
          { label: 'Grade 11 Subjects', href: '/grades/11' },
          { label: 'Mathematics', href: '/subjects/g11-sci-math' },
          { label: 'Logic, Sets and Real Number System', href: chapterOverviewUrl },
          { label: 'Exercise 1.2' },
        ]} />

        <header className="rounded-3xl border border-[#E5E5EA] bg-white p-6 shadow-apple-sm sm:p-9">
          <p className="text-xs font-bold uppercase tracking-wider text-[#0071E3]">Grade 11 • Science Mathematics • Unit 1: Algebra</p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-[#1D1D1F] sm:text-4xl">Chapter 1: Logic, Sets and Real Number System</h1>
          <h2 className="mt-2 text-xl font-semibold text-[#424245]">Exercise 1.2</h2>
          <p className="mt-4 max-w-3xl text-sm leading-6 text-[#6E6E73]">
            Set notation is rendered with the site’s KaTeX component. Proofs show the membership steps used to establish each identity.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link href={chapterOverviewUrl} className="inline-flex items-center rounded-full bg-[#0071E3] px-4 py-2 text-sm font-semibold text-white hover:bg-[#0062C4]">
              Back to Chapter 1 overview
            </Link>
            <Link href={exercise11Url} className="inline-flex items-center rounded-full border border-[#E5E5EA] bg-white px-4 py-2 text-sm font-semibold text-[#0071E3] hover:bg-[#F5F5F7]">
              Exercise 1.1
            </Link>
          </div>
        </header>

        <Grade11MathExerciseNavigation chapterNumber={1} currentExerciseId="1-2" />

        <nav aria-label="Exercise questions" className="rounded-2xl border border-[#E5E5EA] bg-white p-5">
          <h2 className="font-bold text-[#1D1D1F]">In this exercise</h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {exerciseQuestions.map((question) => (
              <a key={question.number} href={`#question-${question.number}`} className="rounded-full border border-[#E5E5EA] px-3 py-1.5 text-sm font-medium text-[#0071E3] hover:bg-[#F5F5F7]">
                Question {question.number}
              </a>
            ))}
          </div>
        </nav>

        <div className="space-y-5">
          {exerciseQuestions.map((question) => (
            <section id={`question-${question.number}`} key={question.number} className="scroll-mt-24 space-y-4 rounded-3xl border border-[#E5E5EA] bg-[#F5F5F7] p-4 sm:p-6">
              <header>
                <h2 className="text-xl font-bold text-[#1D1D1F]">Question {question.number}</h2>
                <div className="mt-2 text-[16px] leading-7 text-[#424245]">
                  <MathRenderer content={question.prompt} />
                </div>
              </header>
              <div className="space-y-3">
                {question.parts.map((part) => (
                  <ExercisePartView key={`${question.number}-${part.label}`} part={part} />
                ))}
              </div>
            </section>
          ))}
        </div>

        <section className="rounded-2xl border border-[#E5E5EA] bg-white p-5 sm:p-6">
          <h2 className="text-lg font-bold text-[#1D1D1F]">MCQ answer hints from the source</h2>
          <p className="mt-1 text-sm leading-6 text-[#6E6E73]">
            The source does not include the MCQ questions, options, or referenced Venn diagrams; these 16 hints are shown as source fragments only.
          </p>
          <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-6 text-[#424245]">
            {sourceMcqHints.map((hint, index) => (
              <li key={index}><MathRenderer content={hint} /></li>
            ))}
          </ol>
        </section>

        <footer className="rounded-2xl border border-[#E5E5EA] bg-white p-5 text-sm leading-6 text-[#6E6E73]">
          <p><strong className="text-[#1D1D1F]">Next exercise:</strong> <Link href={`${chapterUrl}/exercises/1-3`} className="font-semibold text-[#0071E3] hover:underline">Exercise 1.3 — Real Number System</Link>.</p>
          <Link href={chapterUrl} className="mt-3 inline-block font-semibold text-[#0071E3] hover:underline">Return to Chapter 1 overview</Link>
        </footer>
      </div>
    </div>
  );
}
