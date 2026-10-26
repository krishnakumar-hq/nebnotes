'use client';

export const runtime = 'edge';

import { useEffect, useId } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { MathRenderer } from '../../../../../../../components/MathRenderer';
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
    prompt: 'Use the mapping diagram to find the indicated inverse images.',
    parts: [
      { label: 'a', prompt: '$f^{-1}(1)$', answer: '$2$ is the only input sent to $1$, so $f^{-1}(1)=\\{2\\}$.' },
      { label: 'b', prompt: '$f^{-1}(3)$', answer: '$1$, $3$, and $5$ are sent to $3$. Thus $f^{-1}(3)=\\{1,3,5\\}$.' },
      { label: 'c', prompt: '$f^{-1}(5)$', answer: '$4$ is the only input sent to $5$, so $f^{-1}(5)=\\{4\\}$.' },
      { label: 'd', prompt: '$f^{-1}(2)$', answer: 'No input is sent to $2$, hence $f^{-1}(2)=\\varnothing$.' },
      { label: 'e', prompt: '$f^{-1}(\\{1,3,5\\})$', answer: `Collect the inputs whose images are in the set $\\{1,3,5\\}$:
$f^{-1}(\\{1,3,5\\})=\\{1,2,3,4,5\\}$.` },
      { label: 'f', prompt: '$f^{-1}(\\{2,4\\})$', answer: 'Neither $2$ nor $4$ is an image of an input, so $f^{-1}(\\{2,4\\})=\\varnothing$.' },
    ],
  },
  {
    number: 2,
    prompt: 'Reverse the ordered pairs of each stated rule to obtain the inverse relation.',
    parts: [
      {
        label: 'a',
        prompt: '$A=\\{0,1,2,3\\}$, $B=\\{10,16,19\\}$; the values are $f(0)=10$, $f(1)=13$, $f(2)=16$, $f(3)=19$.',
        answer: `Reversing each input-output pair gives
$f^{-1}=\\{(10,0),(13,1),(16,2),(19,3)\\}$.
As transcribed, the rule is not a function from $A$ into $B$, because $f(1)=13$ but $13\\notin B$. Thus this set is its inverse relation, not an inverse function with the stated codomain.`,
        note: 'The supplied question data contain a codomain mismatch. Neither the codomain nor the function value is silently changed here.',
      },
      {
        label: 'b',
        prompt: '$X=\\{-1,1,2,4\\}$, $Y=\\left\\{\\dfrac15,\\dfrac23,\\dfrac12,1\\right\\}$; $f(-1)=\\dfrac15$, $f(1)=1$, $f(2)=\\dfrac12$, $f(4)=\\dfrac25$.',
        answer: `Reverse the four given pairs:
$f^{-1}=\\left\\{\\left(\\dfrac15,-1\\right),(1,1),\\left(\\dfrac12,2\\right),\\left(\\dfrac25,4\\right)\\right\\}$.
The value $\\dfrac25$ is not in the stated codomain $Y$, while $\\dfrac23$ has no input. Therefore the data do not define a function $X\\to Y$ as written.`,
        note: 'The supplied transcription lists $2/3$ in $Y$ but gives $f(4)=2/5$. The original printed set could not be independently confirmed.',
      },
    ],
  },
  {
    number: 3,
    prompt: 'Find an inverse formula for each function from $\\mathbb{R}$ to $\\mathbb{R}$.',
    parts: [
      { label: 'a', prompt: '$f(x)=x+1$', answer: 'Let $y=x+1$. Solving gives $x=y-1$, so $\\boxed{f^{-1}(x)=x-1}$. This linear function is bijective on $\\mathbb{R}$.' },
      { label: 'b', prompt: '$f(x)=2x+3$', answer: 'Set $y=2x+3$ and isolate $x$: $x=\\dfrac{y-3}{2}$. Hence $\\boxed{f^{-1}(x)=\\dfrac{x-3}{2}}$.' },
      { label: 'c', prompt: '$f(x)=2x+5$', answer: 'From $y=2x+5$, we get $x=\\dfrac{y-5}{2}$. Thus $\\boxed{f^{-1}(x)=\\dfrac{x-5}{2}}$.' },
      { label: 'd', prompt: '$f(x)=x^3+5$', answer: 'Solving $y=x^3+5$ gives $x=\\sqrt[3]{y-5}$. Therefore $\\boxed{f^{-1}(x)=\\sqrt[3]{x-5}}$.' },
      { label: 'e', prompt: '$f(x)=3x-2$', answer: 'From $y=3x-2$, we obtain $x=\\dfrac{y+2}{3}$. Hence $\\boxed{f^{-1}(x)=\\dfrac{x+2}{3}}$.' },
    ],
  },
  {
    number: 4,
    prompt: 'For each pair, calculate both orders of composition. The rightmost function is applied first.',
    parts: [
      {
        label: 'a',
        prompt: '$f(x)=2x+1$, $g(x)=3x-1$',
        answer: `$(g\\circ f)(x)=3(2x+1)-1=\\boxed{6x+2}$.
$(f\\circ g)(x)=2(3x-1)+1=\\boxed{6x-1}$.`,
      },
      {
        label: 'b',
        prompt: '$f(x)=3x^2-4$, $g(x)=2x-5$',
        answer: `$(g\\circ f)(x)=2(3x^2-4)-5=\\boxed{6x^2-13}$.
$(f\\circ g)(x)=3(2x-5)^2-4
=3(4x^2-20x+25)-4
=\\boxed{12x^2-60x+71}$.`,
      },
      {
        label: 'c',
        prompt: '$f(x)=x^3-1$, $g(x)=x^2$',
        answer: `$(g\\circ f)(x)=(x^3-1)^2$.
$(f\\circ g)(x)=(x^2)^3-1=\\boxed{x^6-1}$.`,
      },
      {
        label: 'd',
        prompt: '$f(x)=x^2+1$, $g(x)=x^5$',
        answer: `$(g\\circ f)(x)=(x^2+1)^5$.
$(f\\circ g)(x)=(x^5)^2+1=\\boxed{x^{10}+1}$.`,
      },
    ],
  },
  {
    number: 5,
    prompt: 'Use the finite function rules to form $g\\circ f$ and $f\\circ g$. Include only inputs for which the second function can accept the first function’s output.',
    parts: [
      {
        label: 'a',
        prompt: '$f=\\{(1,5),(2,6),(3,7),(4,6)\\}$, $g=\\{(5,1),(6,2),(7,3)\\}$',
        answer: `Applying $f$ and then $g$:
$(g\\circ f)(1)=1$, $(g\\circ f)(2)=2$, $(g\\circ f)(3)=3$, $(g\\circ f)(4)=2$.
So $g\\circ f=\\{(1,1),(2,2),(3,3),(4,2)\\}$.

For the reverse order:
$(f\\circ g)(5)=f(1)=5$, $(f\\circ g)(6)=f(2)=6$, $(f\\circ g)(7)=f(3)=7$.
Thus $f\\circ g=\\{(5,5),(6,6),(7,7)\\}$.`,
        note: 'Direct substitution gives $f(g(5))=f(1)=5$; the supplied answer’s value $6$ for this pair is incorrect.',
      },
      {
        label: 'b',
        prompt: '$f=\\{(1,2),(3,5),(4,1)\\}$, $g=\\{(2,3),(5,1),(1,3)\\}$',
        answer: `For $g\\circ f$:
$(g\\circ f)(1)=g(2)=3$, $(g\\circ f)(3)=g(5)=1$, $(g\\circ f)(4)=g(1)=3$.
Hence $g\\circ f=\\{(1,3),(3,1),(4,3)\\}$.

For $f\\circ g$:
$(f\\circ g)(2)=f(3)=5$, $(f\\circ g)(5)=f(1)=2$, $(f\\circ g)(1)=f(3)=5$.
Hence $f\\circ g=\\{(2,5),(5,2),(1,5)\\}$.`,
      },
    ],
  },
  {
    number: 6,
    prompt: 'Evaluate the indicated double applications of the stated rational functions.',
    parts: [
      {
        label: 'a',
        prompt: '$f(x)=\\dfrac{1}{1-x}$, $x\\ne1$; find $(f\\circ f)\\!\\left(\\dfrac12\\right)$.',
        answer: `$f\\!\\left(\\dfrac12\\right)=\\dfrac{1}{1-\\frac12}=2$.
Then $f(2)=\\dfrac{1}{1-2}=-1$.
Thus $(f\\circ f)\\!\\left(\\dfrac12\\right)=\\boxed{-1}$.`,
        note: 'The composite is defined only when $x\\ne1$ and $f(x)\\ne1$; these exclusions are $x\\ne1,0$. The requested input $1/2$ is allowed.',
      },
      {
        label: 'b',
        prompt: '$f(x)=\\dfrac{x-1}{x+1}$, $x\\ne-1$; find $(f\\circ f)(4)$.',
        answer: `$f(4)=\\dfrac{4-1}{4+1}=\\dfrac35$.
Then $f\\!\\left(\\dfrac35\\right)
=\\dfrac{\\frac35-1}{\\frac35+1}
=\\dfrac{-\\frac25}{\\frac85}
=-\\dfrac14$.
Therefore $(f\\circ f)(4)=\\boxed{-\\dfrac14}$.`,
        note: 'The composite excludes inputs $x=-1$ and $x=0$ (the latter makes $f(x)=-1$). The input $4$ is in its domain.',
      },
    ],
  },
  {
    number: 7,
    prompt: 'Find the domain and range of each real-valued function.',
    parts: [
      { label: 'a', prompt: '$y=3x+1$', answer: '$D(f)=\\mathbb{R}$ and $R(f)=\\mathbb{R}$; a nonconstant linear function is defined everywhere and attains every real value.' },
      { label: 'b', prompt: '$y=x^2-1$', answer: '$D(f)=\\mathbb{R}$. Since $x^2\\ge0$, the least output is $-1$, attained at $x=0$. Thus $R(f)=[-1,\\infty)$.' },
      { label: 'c', prompt: '$y=x^3$', answer: '$D(f)=\\mathbb{R}$. For any real $y$, choosing $x=\\sqrt[3]{y}$ gives $x^3=y$, so $R(f)=\\mathbb{R}$.' },
      { label: 'd', prompt: '$y=-x^2+4x-3$', answer: 'Complete the square: $y=-(x-2)^2+1$. Hence $D(f)=\\mathbb{R}$ and $R(f)=(-\\infty,1]$.' },
      {
        label: 'e',
        prompt: 'The transcription reads $y=x-2$; its worked domain/range steps imply a possible missing square-root sign.',
        answer: `If the intended formula is $y=\\sqrt{x-2}$, then $x-2\\ge0$, giving $D(f)=[2,\\infty)$; principal square roots give $R(f)=[0,\\infty)$.
If the printed formula is literally $y=x-2$, then instead $D(f)=R(f)=\\mathbb{R}$.`,
        note: 'Square-root notation could not be confirmed from a matching copy of the printed source.',
      },
      { label: 'f', prompt: '$y=\\dfrac{1}{x+1}$', answer: 'The denominator is nonzero only for $x\\ne-1$, so $D(f)=\\mathbb{R}\\setminus\\{-1\\}$. The output cannot be $0$, and every nonzero $y$ comes from $x=\\dfrac1y-1$. Thus $R(f)=\\mathbb{R}\\setminus\\{0\\}$.' },
      { label: 'g', prompt: '$y=(3-x)^2-8$', answer: 'All real $x$ are allowed. Since $(3-x)^2\\ge0$, the minimum is $-8$ at $x=3$. Therefore $D(f)=\\mathbb{R}$ and $R(f)=[-8,\\infty)$.' },
      { label: 'h', prompt: '$y=3-(x+1)^2$', answer: 'All real $x$ are allowed. The maximum is $3$ at $x=-1$, so $D(f)=\\mathbb{R}$ and $R(f)=(-\\infty,3]$.' },
      {
        label: 'i',
        prompt: 'The transcription reads $y=\\dfrac{1}{3-x}$; the accompanying steps also permit a missing square-root sign.',
        answer: `For the literal rational function, $3-x\\ne0$ and $D(f)=\\mathbb{R}\\setminus\\{3\\}$. Its range is $\\mathbb{R}\\setminus\\{0\\}$.
If the intended formula is $y=\\sqrt{\\dfrac{1}{3-x}}$, the radicand must be strictly positive (its denominator cannot be zero), so $x<3$ and $D(f)=(-\\infty,3)$. Its range is $(0,\\infty)$.`,
        note: 'The root affects both the domain and the range; verify the printed symbol before treating one interpretation as definitive.',
      },
      { label: 'j', prompt: '$y=\\dfrac{x^2-16}{x-4}$', answer: 'The original denominator excludes $x=4$. For all other inputs, $y=x+4$. Therefore $D(f)=\\mathbb{R}\\setminus\\{4\\}$ and $R(f)=\\mathbb{R}\\setminus\\{8\\}$, the output that would correspond to the missing input.' },
      {
        label: 'k',
        prompt: 'The transcription reads $y=x^2-2x-8$; the worked steps suggest a possible square-root sign.',
        answer: `If the intended function is $y=\\sqrt{x^2-2x-8}$, require $(x-4)(x+2)\\ge0$. Thus $D(f)=(-\\infty,-2]\\cup[4,\\infty)$ and $R(f)=[0,\\infty)$.
If the formula is literally the quadratic $y=x^2-2x-8=(x-1)^2-9$, then $D(f)=\\mathbb{R}$ and $R(f)=[-9,\\infty)$.`,
        note: 'The interpretation changes the answer substantially; the radical needs confirmation from the printed source.',
      },
      {
        label: 'l',
        prompt: 'The transcription reads $y=21-4x-x^2$; the worked steps suggest a possible square-root sign.',
        answer: `If the intended function is $y=\\sqrt{21-4x-x^2}$, rewrite the radicand as $25-(x+2)^2$. The condition $25-(x+2)^2\\ge0$ gives $D(f)=[-7,3]$, and the square root ranges from $0$ to $5$, so $R(f)=[0,5]$.
If the formula is literally $y=21-4x-x^2$, its domain is $\\mathbb{R}$ and its range is $(-\\infty,25]$.`,
        note: 'The root is not legible in the supplied transcription and remains uncertain pending confirmation.',
      },
      { label: 'm', prompt: '$y=\\dfrac{|x-1|}{x-1}$', answer: 'The denominator excludes $x=1$. For $x>1$, $y=1$; for $x<1$, $y=-1$. Thus $D(f)=\\mathbb{R}\\setminus\\{1\\}$ and $R(f)=\\{-1,1\\}$.' },
    ],
  },
  {
    number: 8,
    prompt: 'For $f:\\mathbb{R}\\to\\mathbb{R}$ given by $f(x)=cx+d$ with $c\\ne0$, establish that $f$ is one-to-one and onto, find its inverse, and check both compositions.',
    parts: [
      {
        label: '',
        prompt: 'Proof and inverse',
        answer: `Suppose $f(x_1)=f(x_2)$. Then $cx_1+d=cx_2+d$. Since $c\\ne0$, $x_1=x_2$; hence $f$ is one-to-one.
Given any $y\\in\\mathbb{R}$, take $x=\\dfrac{y-d}{c}\\in\\mathbb{R}$. Then $f(x)=y$, so $f$ is onto.
Solving $y=cx+d$ for $x$ gives $\\boxed{f^{-1}(y)=\\dfrac{y-d}{c}}$.
Finally, $f(f^{-1}(y))=c\\left(\\dfrac{y-d}{c}\\right)+d=y$ and $f^{-1}(f(x))=\\dfrac{cx+d-d}{c}=x$.`,
      },
    ],
  },
  {
    number: 9,
    prompt: 'Show that $f:\\mathbb{R}\\setminus\\{2\\}\\to\\mathbb{R}\\setminus\\{3\\}$, $f(x)=\\dfrac{3x}{x-2}$, is bijective and find its inverse.',
    parts: [
      {
        label: '',
        prompt: 'Injectivity, surjectivity, and inverse',
        answer: `If $f(x_1)=f(x_2)$, then $\\dfrac{3x_1}{x_1-2}=\\dfrac{3x_2}{x_2-2}$. Cross-multiplication and cancellation give $x_1=x_2$, so $f$ is one-to-one.
For any $y\\ne3$, solving $y=\\dfrac{3x}{x-2}$ gives $(y-3)x=2y$, hence $x=\\dfrac{2y}{y-3}$. This is real and cannot equal $2$, so every value in the codomain is attained.
Therefore $f$ is bijective and $\\boxed{f^{-1}(y)=\\dfrac{2y}{y-3}}$, with domain $\\mathbb{R}\\setminus\\{3\\}$.`,
      },
    ],
  },
  {
    number: 10,
    prompt: 'For each rational function, prove bijectivity between the stated sets and determine the inverse.',
    parts: [
      {
        label: 'i',
        prompt: '$f:\\mathbb{R}\\setminus\\{2\\}\\to\\mathbb{R}\\setminus\\{3\\}$, $f(x)=\\dfrac{3x}{x-2}$',
        answer: `This repeats the function from Question 9. It is bijective, with $\\boxed{f^{-1}(y)=\\dfrac{2y}{y-3}}$ for $y\\ne3$.`,
        note: 'The repeated function is retained because it appears again in the supplied question.',
      },
      {
        label: 'ii',
        prompt: '$f:\\mathbb{R}\\setminus\\{0\\}\\to\\mathbb{R}\\setminus\\{2\\}$, $f(x)=\\dfrac{2x+3}{x}$',
        answer: `Write $f(x)=2+\\dfrac3x$. If $f(x_1)=f(x_2)$, then $3/x_1=3/x_2$, hence $x_1=x_2$.
For any $y\\ne2$, solving $y=2+\\dfrac3x$ gives $x=\\dfrac3{y-2}\\ne0$. Thus the function is onto the stated codomain as well.
Therefore $f$ is bijective and $\\boxed{f^{-1}(y)=\\dfrac3{y-2}}$, for $y\\ne2$.`,
      },
    ],
  },
];

interface MappingDiagramData {
  elements: string[];
  images: string[];
}

function InverseImageDiagram({ diagram }: { diagram: MappingDiagramData }) {
  const markerId = useId().replace(/:/g, '');
  const top = 40;
  const gap = 52;
  const height = diagram.elements.length * gap + 30;
  const sourceX = 90;
  const targetX = 310;

  return (
    <div className="my-4 overflow-x-auto rounded-xl border border-[#E5E5EA] bg-white p-3">
      <svg
        role="img"
        aria-label="Mapping diagram reconstructed from the listed inverse images"
        className="h-auto min-w-[360px] w-full"
        viewBox={`0 0 400 ${height}`}
      >
        <defs>
          <marker id={`${markerId}-arrow`} markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
            <path d="M 0 0 L 8 4 L 0 8 z" fill="#0071E3" />
          </marker>
        </defs>
        <text x={sourceX} y="20" textAnchor="middle" fill="#424245" fontSize="14" fontWeight="700">A</text>
        <text x={targetX} y="20" textAnchor="middle" fill="#424245" fontSize="14" fontWeight="700">A</text>
        <rect x="40" y="27" width="100" height={height - 30} rx="24" fill="#FAFAFA" stroke="#D1D1D6" />
        <rect x="260" y="27" width="100" height={height - 30} rx="24" fill="#FAFAFA" stroke="#D1D1D6" />
        {diagram.images.map((image, index) => {
          const targetIndex = diagram.elements.indexOf(image);
          const sourceY = top + index * gap;
          const targetY = top + targetIndex * gap;
          return (
            <path
              key={`${diagram.elements[index]}-${image}`}
              d={`M ${sourceX + 18} ${sourceY} C 180 ${sourceY}, 220 ${targetY}, ${targetX - 18} ${targetY}`}
              fill="none"
              stroke="#0071E3"
              strokeWidth="1.8"
              markerEnd={`url(#${markerId}-arrow)`}
            />
          );
        })}
        {diagram.elements.map((element, index) => {
          const y = top + index * gap;
          return (
            <g key={`source-${element}`}>
              <circle cx={sourceX} cy={y} r="16" fill="white" stroke="#0071E3" strokeWidth="1.5" />
              <text x={sourceX} y={y + 5} textAnchor="middle" fill="#1D1D1F" fontSize="13">{element}</text>
            </g>
          );
        })}
        {diagram.elements.map((element, index) => {
          const y = top + index * gap;
          return (
            <g key={`target-${element}`}>
              <circle cx={targetX} cy={y} r="16" fill="white" stroke="#0071E3" strokeWidth="1.5" />
              <text x={targetX} y={y + 5} textAnchor="middle" fill="#1D1D1F" fontSize="13">{element}</text>
            </g>
          );
        })}
      </svg>
      <p className="mt-2 text-sm leading-6 text-[#6E6E73]">
        Reconstructed from the inverse-image values in the supplied text; the original arrow placement was not included in the transcription.
      </p>
    </div>
  );
}

function ExercisePartView({ part }: { part: ExercisePart }) {
  return (
    <div className="rounded-2xl border border-[#E5E5EA] bg-white p-4 sm:p-5">
      {part.label && <h3 className="text-sm font-bold text-[#0071E3]">({part.label})</h3>}
      <div className={`${part.label ? 'mt-2' : ''} text-[16px] leading-7 text-[#1D1D1F]`}>
        <MathRenderer content={part.prompt} />
      </div>
      <div className="mt-4 rounded-xl border-l-4 border-[#34C759] bg-[#F6FBF7] p-4">
        <p className="mb-1 text-xs font-bold uppercase tracking-wide text-[#287D3C]">Solution</p>
        <div className="text-sm leading-7 text-[#1D1D1F]"><MathRenderer content={part.answer} /></div>
      </div>
      {part.note && (
        <div className="mt-3 rounded-lg bg-amber-50 p-3 text-sm leading-6 text-amber-900">
          <MathRenderer content={part.note} />
        </div>
      )}
    </div>
  );
}

export default function Grade11MathExercise22Page() {
  const params = useParams<{ subjectId: string; chapterId: string }>();
  const router = useRouter();
  const canonicalChapterId = getGrade11MathTextbookChapterIdForExerciseId('2-2');
  const chapterUrl = canonicalChapterId ? `/subjects/g11-sci-math/chapters/${canonicalChapterId}` : '/subjects/g11-sci-math';
  const canonicalExerciseUrl = getGrade11MathExerciseHref('2-2');
  const isLegacyRoute = isGrade11MathLegacyExerciseRoute('2-2', params.chapterId);
  const previousExerciseUrl = `${chapterUrl}/exercises/2-1`;

  useEffect(() => {
    if (isLegacyRoute && canonicalExerciseUrl) router.replace(canonicalExerciseUrl);
  }, [canonicalExerciseUrl, isLegacyRoute, router]);

  if (params.subjectId !== 'g11-sci-math' || !canonicalChapterId || (params.chapterId !== canonicalChapterId && !isLegacyRoute)) {
    return (
      <div className="min-h-screen bg-[#FAF8F5] px-4 py-20">
        <div className="mx-auto max-w-xl rounded-2xl border border-[#E5E5EA] bg-white p-8 text-center">
          <h1 className="text-2xl font-bold text-[#1D1D1F]">Exercise not found</h1>
          <Link href={chapterUrl} className="mt-5 inline-block font-semibold text-[#0071E3]">All Exercises</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF8F5] px-4 py-7 sm:px-6">
      <div className="mx-auto max-w-5xl space-y-6">
        <header className="rounded-3xl border border-[#E5E5EA] bg-white p-6 shadow-apple-sm sm:p-9">
          <h1 className="text-3xl font-bold tracking-tight text-[#1D1D1F] sm:text-4xl">
            Exercise 2.2
            <span className="mt-1 block text-xl font-semibold text-[#424245] sm:text-2xl">Inverse Functions and Composition of Functions</span>
          </h1>
        </header>

        <nav aria-label="Exercise navigation" className="flex flex-wrap gap-3">
          <Link href={previousExerciseUrl} className="inline-flex min-h-11 items-center rounded-xl bg-[#0071E3] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#0062C4]">
            Previous Exercise
          </Link>
          <Link href={chapterUrl} className="inline-flex min-h-11 items-center rounded-xl border border-[#D1D1D6] bg-white px-5 py-2.5 text-sm font-semibold text-[#424245] hover:bg-[#F5F5F7]">
            All Exercises
          </Link>
        </nav>

        <nav aria-label="Exercise questions" className="rounded-2xl border border-[#E5E5EA] bg-white p-5">
          <h2 className="font-bold text-[#1D1D1F]">Questions</h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {exerciseQuestions.map((question) => (
              <a
                key={question.number}
                href={`#question-${question.number}`}
                className="rounded-full border border-[#E5E5EA] px-3 py-1.5 text-sm font-medium text-[#0071E3] hover:bg-[#F5F5F7]"
              >
                Question {question.number}
              </a>
            ))}
          </div>
        </nav>

        {exerciseQuestions.map((question) => (
          <section
            id={`question-${question.number}`}
            key={question.number}
            className="scroll-mt-24 space-y-4 rounded-3xl border border-[#E5E5EA] bg-[#F5F5F7] p-4 sm:p-6"
          >
            <header>
              <h2 className="text-xl font-bold text-[#1D1D1F]">Question {question.number}</h2>
              <div className="mt-2 text-[16px] leading-7 text-[#424245]">
                <MathRenderer content={question.prompt} />
              </div>
              {question.number === 1 && (
                <InverseImageDiagram diagram={{ elements: ['1', '2', '3', '4', '5'], images: ['3', '1', '3', '5', '3'] }} />
              )}
            </header>
            <div className="space-y-3">
              {question.parts.map((part, index) => (
                <ExercisePartView key={`${question.number}-${part.label || index}`} part={part} />
              ))}
            </div>
          </section>
        ))}

        <nav aria-label="Exercise navigation" className="flex flex-wrap gap-3">
          <Link href={previousExerciseUrl} className="inline-flex min-h-11 items-center rounded-xl bg-[#0071E3] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#0062C4]">
            Previous Exercise
          </Link>
          <Link href={chapterUrl} className="inline-flex min-h-11 items-center rounded-xl border border-[#D1D1D6] bg-white px-5 py-2.5 text-sm font-semibold text-[#424245] hover:bg-[#F5F5F7]">
            All Exercises
          </Link>
        </nav>
      </div>
    </div>
  );
}
