'use client';

import { useParams } from 'next/navigation';
import Link from 'next/link';
import { Breadcrumb } from '../../../../../../../components/Breadcrumb';
import { MathRenderer } from '../../../../../../../components/MathRenderer';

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
        answer: 'Let $x\\in A$. Since $A\\cap B=\\varnothing$, $x\\notin B$, so $x\\in\\overline{B}$. Hence $A\\subseteq\\overline{B}$.',
      },
      {
        label: 'b',
        prompt: '$B\\cap\\overline{A}=B$',
        answer: 'If $x\\in B$, disjointness gives $x\\notin A$, so $x\\in B\\cap\\overline{A}$. Conversely, every element of $B\\cap\\overline{A}$ belongs to $B$. Thus $B\\cap\\overline{A}=B$.',
        note: 'The supplied text loses the complement bar over $A$ in this statement; the accompanying proof explicitly uses $x\\notin A$.',
      },
      {
        label: 'c',
        prompt: '$A\\cup\\overline{B}=\\overline{B}$',
        answer: 'By part (a), $A\\subseteq\\overline{B}$. Therefore, $A\\cup\\overline{B}=\\overline{B}$.',
        note: 'The supplied text loses the complement bar over $B$ in this statement; its proof uses $x\\in\\overline{B}$.',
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
        answer: 'Let $x\\in\\overline{B}$. Then $x\\notin B$. Since $A\\subseteq B$, $x\\notin A$, so $x\\in\\overline{A}$. Hence $\\overline{B}\\subseteq\\overline{A}$.',
        note: 'The complement bars in the supplied statement are missing; its proof uses complements and establishes $\\overline{B}\\subseteq\\overline{A}$.',
      },
      {
        label: 'b',
        prompt: '$A\\cup B=B$',
        answer: 'Since $A\\subseteq B$, every element of $A\\cup B$ is in $B$, and every element of $B$ is in $A\\cup B$. Therefore, $A\\cup B=B$.',
      },
      {
        label: 'c',
        prompt: '$A\\cap B=A$',
        answer: 'Since $A\\subseteq B$, every element of $A$ belongs to both sets. Thus $A\\cap B=A$.',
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
        answer: 'By definition, $B-A=\\{x:x\\in B\\text{ and }x\\notin A\\}=B\\cap\\overline{A}$.',
        note: 'The complement bar over $A$ is missing in the supplied right-hand side; the printed set-builder solution specifies $x\\notin A$.',
      },
      {
        label: 'b',
        prompt: '$A-B=A\\cap\\overline{B}$',
        answer: 'By definition, $A-B=\\{x:x\\in A\\text{ and }x\\notin B\\}=A\\cap\\overline{B}$.',
        note: 'The complement bar over $B$ is missing in the supplied right-hand side; the printed set-builder solution specifies $x\\notin B$.',
      },
      {
        label: 'c',
        prompt: '$A-B=B-A$',
        answer: 'This is not true for arbitrary sets. For example, if $A=\\{1\\}$ and $B=\\varnothing$, then $A-B=\\{1\\}$ but $B-A=\\varnothing$.',
        note: 'The supplied solution asserts this equality but does not establish it. No condition in the question makes it true, so the statement is retained and marked false rather than treated as a proved identity.',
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
        answer: '$x\\in A\\cup(B\\cap C)$ iff $x\\in A$ or both $x\\in B$ and $x\\in C$. By distributivity, this is equivalent to $(x\\in A\\text{ or }x\\in B)$ and $(x\\in A\\text{ or }x\\in C)$, which means $x\\in(A\\cup B)\\cap(A\\cup C)$.',
      },
      {
        label: 'b',
        prompt: '$A\\cap(B\\cup C)=(A\\cap B)\\cup(A\\cap C)$',
        answer: '$x\\in A\\cap(B\\cup C)$ iff $x\\in A$ and ($x\\in B$ or $x\\in C$). By distributivity, this is equivalent to ($x\\in A$ and $x\\in B$) or ($x\\in A$ and $x\\in C$), which means $x\\in(A\\cap B)\\cup(A\\cap C)$.',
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
        answer: '$x\\in\\overline{A\\cup B}$ iff $x\\notin A\\cup B$, which holds exactly when $x\\notin A$ and $x\\notin B$. Thus $x\\in\\overline{A}\\cap\\overline{B}$, proving the identity.',
      },
      {
        label: 'b',
        prompt: '$\\overline{A\\cap B}=\\overline{A}\\cup\\overline{B}$',
        answer: '$x\\in\\overline{A\\cap B}$ iff it is not true that $x\\in A$ and $x\\in B$. Equivalently, $x\\notin A$ or $x\\notin B$, so $x\\in\\overline{A}\\cup\\overline{B}$.',
        note: 'The supplied proof begins with $\\overline{A\\cup B}$, but the question and its subsequent steps establish the stated intersection identity.',
      },
      {
        label: 'c',
        prompt: '$A-(B\\cup C)=(A-B)\\cap(A-C)=(A-B)-C$',
        answer: '$x\\in A-(B\\cup C)$ iff $x\\in A$, $x\\notin B$, and $x\\notin C$. These are exactly the conditions for $x\\in(A-B)\\cap(A-C)$ and for $x\\in(A-B)-C$. Therefore, all three sets are equal.',
      },
      {
        label: 'd',
        prompt: '$A-(B\\cap C)=(A-B)\\cup(A-C)$',
        answer: '$x\\in A-(B\\cap C)$ iff $x\\in A$ and it is not true that both $x\\in B$ and $x\\in C$. Equivalently, $x\\in A$ and ($x\\notin B$ or $x\\notin C$), which means $x\\in(A-B)\\cup(A-C)$.',
        note: 'A closing parenthesis is missing in one intermediate line of the supplied proof; the identity follows from the stated expression.',
      },
    ],
  },
];

const sourceMcqHints = [
  '$A\\cap B=\\varnothing$ means there is no common element in $A$ and $B$.',
  '$A\\cup B=\\varnothing$ means $A=\\varnothing$ and $B=\\varnothing$, so $A\\cup B=A\\cap B$.',
  'The supplied hint refers to a Venn diagram and states $A\\cap B=A\\Rightarrow A\\subset B$; the diagram is not present in the supplied text.',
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
  const chapterUrl = '/subjects/g11-sci-math/chapters/g11-mat-c01';
  const exercise11Url = `${chapterUrl}/exercises/1-1`;

  if (params.subjectId !== 'g11-sci-math' || params.chapterId !== 'g11-mat-c01') {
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
          { label: 'Grade 11', href: '/grades/11' },
          { label: 'Mathematics', href: '/subjects/g11-sci-math' },
          { label: 'Logic and Sets', href: chapterUrl },
          { label: 'Exercise 1.2' },
        ]} />

        <header className="rounded-3xl border border-[#E5E5EA] bg-white p-6 shadow-apple-sm sm:p-9">
          <p className="text-xs font-bold uppercase tracking-wider text-[#0071E3]">Grade 11 • Science Mathematics • Unit 1: Algebra</p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-[#1D1D1F] sm:text-4xl">Chapter 1: Logic, Sets and Real Number System</h1>
          <h2 className="mt-2 text-xl font-semibold text-[#424245]">Exercise 1.2 — Sets</h2>
          <p className="mt-1 text-sm text-[#6E6E73]">Textbook page 28</p>
          <p className="mt-4 max-w-3xl text-sm leading-6 text-[#6E6E73]">
            The five numbered questions and their subparts follow the supplied source text. Set notation is rendered with the site’s KaTeX component.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link href={chapterUrl} className="inline-flex items-center rounded-full bg-[#0071E3] px-4 py-2 text-sm font-semibold text-white hover:bg-[#0062C4]">
              Back to Chapter 1 overview
            </Link>
            <Link href={exercise11Url} className="inline-flex items-center rounded-full border border-[#E5E5EA] bg-white px-4 py-2 text-sm font-semibold text-[#0071E3] hover:bg-[#F5F5F7]">
              Exercise 1.1
            </Link>
          </div>
        </header>

        <section className="rounded-2xl border border-amber-300 bg-amber-50 p-5 text-sm leading-6 text-amber-950">
          <h2 className="font-bold">Source verification notes</h2>
          <p className="mt-1">
            Some complement bars are missing in the supplied text; where the accompanying set-builder proof establishes the intended complement, the notation is restored and noted below. Question 3(c) is false for arbitrary sets and is shown with a counterexample, not as a valid identity.
          </p>
          <p className="mt-2">
            The source includes 16 MCQ answer hints but no MCQ question statements or options. The hints are preserved separately without inventing questions; referenced Venn diagrams were not included in the supplied text.
          </p>
        </section>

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
            The question statements, options and referenced diagrams are not present in the supplied text, so these hints are not presented as a complete MCQ exercise.
          </p>
          <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-6 text-[#424245]">
            {sourceMcqHints.map((hint, index) => (
              <li key={index}><MathRenderer content={hint} /></li>
            ))}
          </ol>
        </section>

        <footer className="rounded-2xl border border-[#E5E5EA] bg-white p-5 text-sm leading-6 text-[#6E6E73]">
          <p><strong className="text-[#1D1D1F]">Next exercise status:</strong> Exercise 1.3 remains unverified because its complete source text is not available.</p>
          <Link href={chapterUrl} className="mt-3 inline-block font-semibold text-[#0071E3] hover:underline">Return to Chapter 1 overview</Link>
        </footer>
      </div>
    </div>
  );
}
