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

interface SignChart {
  caption: string;
  headers: string[];
  rows: string[][];
}

interface NumberLineInterval {
  start: number | null;
  end: number | null;
  includeStart?: boolean;
  includeEnd?: boolean;
}

interface NumberLineData {
  label: string;
  min: number;
  max: number;
  ticks: number[];
  intervals: NumberLineInterval[];
}

interface ExercisePart {
  label: string;
  prompt: string;
  answer: string;
  signChart?: SignChart;
  numberLine?: NumberLineData;
  note?: string;
}

interface ExerciseCase {
  label: string;
  prompt: string;
  parts: ExercisePart[];
}

interface ExerciseQuestion {
  number: number;
  prompt?: string;
  parts?: ExercisePart[];
  cases?: ExerciseCase[];
}

const exerciseQuestions: ExerciseQuestion[] = [
  {
    number: 1,
    prompt: 'Evaluate:',
    parts: [
      { label: 'a', prompt: '$|-2|+4$', answer: '$|-2|+4=2+4=6$.' },
      { label: 'b', prompt: '$|-5|+|-2|-3$', answer: '$|-5|+|-2|-3=5+2-3=4$.' },
      { label: 'c', prompt: '$2+|-3|-|-5|$', answer: '$2+|-3|-|-5|=2+3-5=0$.' },
      { label: 'd', prompt: '$\\left|3-\\left|-5\\right|\\right|$', answer: '$\\left|3-\\left|-5\\right|\\right|=|3-5|=|-2|=2$.' },
    ],
  },
  {
    number: 2,
    prompt: 'Verify each of the following for the given values:',
    cases: [
      {
        label: '(i)',
        prompt: '$x=2,\\quad y=3$',
        parts: [
          {
            label: 'a',
            prompt: '$|x+y|\\leq |x|+|y|$',
            answer: `$|x+y|=|2+3|=5$.
$|x|+|y|=|2|+|3|=5$.
Thus $|x+y|=|x|+|y|$, so the inequality is true (with equality).`,
          },
          {
            label: 'b',
            prompt: '$|x-y|\\geq |x|-|y|$',
            answer: `$|x-y|=|2-3|=1$ and $|x|-|y|=2-3=-1$.
Since $1\\geq -1$, the inequality is true (strictly).`,
          },
          {
            label: 'c',
            prompt: '$|xy|=|x|\\,|y|$',
            answer: `$|xy|=|2\\cdot 3|=6$ and $|x|\\,|y|=|2|\\,|3|=2\\cdot3=6$.
Therefore $|xy|=|x|\\,|y|$.`,
          },
          {
            label: 'd',
            prompt: '$\\left|\\dfrac{x}{y}\\right|=\\dfrac{|x|}{|y|}$',
            answer: `$\\left|\\dfrac{x}{y}\\right|=\\left|\\dfrac{2}{3}\\right|=\\dfrac{2}{3}$ and $\\dfrac{|x|}{|y|}=\\dfrac{|2|}{|3|}=\\dfrac{2}{3}$.
Therefore the two sides are equal.`,
          },
        ],
      },
      {
        label: '(ii)',
        prompt: '$x=2,\\quad y=-3$',
        parts: [
          {
            label: 'a',
            prompt: '$|x+y|\\leq |x|+|y|$',
            answer: `$|x+y|=|2+(-3)|=1$ and $|x|+|y|=2+3=5$.
Thus $1\\leq5$, so the inequality is true (strictly).`,
          },
          {
            label: 'b',
            prompt: '$|x-y|\\geq |x|-|y|$',
            answer: `$|x-y|=|2-(-3)|=5$ and $|x|-|y|=2-3=-1$.
Since $5\\geq-1$, the inequality is true (strictly).`,
          },
          {
            label: 'c',
            prompt: '$|xy|=|x|\\,|y|$',
            answer: `$|xy|=|2\\cdot(-3)|=|-6|=6$ and $|x|\\,|y|=|2|\\,|-3|=2\\cdot3=6$.
Therefore $|xy|=|x|\\,|y|$.`,
          },
          {
            label: 'd',
            prompt: '$\\left|\\dfrac{x}{y}\\right|=\\dfrac{|x|}{|y|}$',
            answer: `$\\left|\\dfrac{x}{y}\\right|=\\left|\\dfrac{2}{-3}\\right|=\\dfrac{2}{3}$ and $\\dfrac{|x|}{|y|}=\\dfrac{|2|}{|-3|}=\\dfrac{2}{3}$.
Therefore the two sides are equal.`,
          },
        ],
      },
    ],
  },
  {
    number: 3,
    prompt: 'Solve the following inequalities:',
    parts: [
      { label: 'a', prompt: '$x-1>2$', answer: `$x-1>2\\;\\Longrightarrow\\;x>3$.
Solution set: $(3,\\infty)$.` },
      { label: 'b', prompt: '$x-3\\leq5$', answer: `$x-3\\leq5\\;\\Longrightarrow\\;x\\leq8$.
Solution set: $(-\\infty,8]$.` },
      {
        label: 'c',
        prompt: '$-1<x-2<3$',
        answer: `$-1<x-2<3\\;\\Longrightarrow\\;1<x<5$ (add $2$ to all three expressions).
Solution set: $(1,5)$.`,
      },
      {
        label: 'd',
        prompt: '$-3\\leq2x-1\\leq5$',
        answer: `Add $1$ throughout: $-2\\leq2x\\leq6$.
Divide throughout by $2>0$: $-1\\leq x\\leq3$.
Solution set: $[-1,3]$.`,
      },
      {
        label: 'e',
        prompt: '$x^2-2x>0$',
        answer: `$x^2-2x=x(x-2)$. The critical values are $x=0$ and $x=2$.
The product is positive on $(-\\infty,0)$ and $(2,\\infty)$, and is zero at the critical values.
Solution set: $(-\\infty,0)\\cup(2,\\infty)$.`,
        signChart: {
          caption: 'Signs of the factors of x(x − 2)',
          headers: ['Interval or point', '$x$', '$x-2$', '$x(x-2)$'],
          rows: [
            ['$(-\\infty,0)$', '$-$', '$-$', '$+$'],
            ['$0$', '$0$', '$-$', '$0$'],
            ['$(0,2)$', '$+$', '$-$', '$-$'],
            ['$2$', '$+$', '$0$', '$0$'],
            ['$(2,\\infty)$', '$+$', '$+$', '$+$'],
          ],
        },
      },
      {
        label: 'f',
        prompt: '$6+5x-x^2\\geq0$',
        answer: `$6+5x-x^2\\geq0\\;\\Longleftrightarrow\\;(x+1)(x-6)\\leq0$.
The critical values are $x=-1$ and $x=6$. The product is non-positive between these values, including both roots.
Solution set: $[-1,6]$.`,
        signChart: {
          caption: 'Signs of the factors of (x + 1)(x − 6)',
          headers: ['Interval or point', '$x+1$', '$x-6$', '$(x+1)(x-6)$'],
          rows: [
            ['$(-\\infty,-1)$', '$-$', '$-$', '$+$'],
            ['$-1$', '$0$', '$-$', '$0$'],
            ['$(-1,6)$', '$+$', '$-$', '$-$'],
            ['$6$', '$+$', '$0$', '$0$'],
            ['$(6,\\infty)$', '$+$', '$+$', '$+$'],
          ],
        },
      },
      {
        label: 'g',
        prompt: '$\\dfrac{x(x+2)}{x-1}\\leq0$',
        answer: `The critical values are $x=-2$ and $x=0$ (zeros of the numerator); $x=1$ is excluded because the expression is undefined there.
Checking the signs on the intervals gives a non-positive value on $(-\\infty,-2]$ and $[0,1)$.
Solution set: $(-\\infty,-2]\\cup[0,1)$.`,
        signChart: {
          caption: 'Sign chart for x(x + 2)/(x − 1)',
          headers: ['Interval or point', '$x$', '$x+2$', '$x-1$', '$\\dfrac{x(x+2)}{x-1}$'],
          rows: [
            ['$(-\\infty,-2)$', '$-$', '$-$', '$-$', '$-$'],
            ['$-2$', '$-$', '$0$', '$-$', '$0$'],
            ['$(-2,0)$', '$-$', '$+$', '$-$', '$+$'],
            ['$0$', '$0$', '$+$', '$-$', '$0$'],
            ['$(0,1)$', '$+$', '$+$', '$-$', '$-$'],
            ['$1$', '$+$', '$+$', '$0$', 'undefined'],
            ['$(1,\\infty)$', '$+$', '$+$', '$+$', '$+$'],
          ],
        },
      },
    ],
  },
  {
    number: 4,
    prompt: 'Perform the indicated operations on the intervals.',
    parts: [
      {
        label: 'a(i)',
        prompt: 'Let $A=[-3,1)$ and $B=[-2,4]$. Find $A\\cup B$.',
        answer: `$A\\cup B=[-3,1)\\cup[-2,4]=[-3,4]$.`,
      },
      {
        label: 'a(ii)',
        prompt: 'Find $A\\cap B$.',
        answer: `$A\\cap B=[-3,1)\\cap[-2,4]=[-2,1)$.`,
      },
      {
        label: 'a(iii)',
        prompt: 'Find $A-B$.',
        answer: `$A-B=[-3,1)\\setminus[-2,4]=[-3,-2)$.`,
      },
      {
        label: 'a(iv)',
        prompt: 'Find $B-A$.',
        answer: `$B-A=[-2,4]\\setminus[-3,1)=[1,4]$.`,
      },
      {
        label: 'b(i)',
        prompt: 'If $A=(-1,4)$ and $B=[3,5)$, find $A\\cup B$.',
        answer: `$A\\cup B=(-1,4)\\cup[3,5)=(-1,5)$.`,
      },
      {
        label: 'b(ii)',
        prompt: 'Find $A\\cap B$.',
        answer: `$A\\cap B=(-1,4)\\cap[3,5)=[3,4)$.`,
      },
      {
        label: 'b(iii)',
        prompt: 'Find $A-B$.',
        answer: `$A-B=(-1,4)\\setminus[3,5)=(-1,3)$.`,
      },
      {
        label: 'c(i)',
        prompt: 'Let $U=\\mathbb{R}$, $A=(-1,3]$ and $B=[0,5)$. Find $A\\cup B$.',
        answer: `$A\\cup B=(-1,3]\\cup[0,5)=(-1,5)$.`,
      },
      {
        label: 'c(ii)',
        prompt: 'Find $A\\cap B$.',
        answer: `$A\\cap B=(-1,3]\\cap[0,5)=[0,3]$.`,
      },
      {
        label: 'c(iii)',
        prompt: 'Find $A-B$.',
        answer: `$A-B=(-1,3]\\setminus[0,5)=(-1,0)$.`,
      },
      {
        label: 'c(iv)',
        prompt: 'Find $B-A$.',
        answer: `$B-A=[0,5)\\setminus(-1,3]=(3,5)$.`,
      },
      {
        label: 'c(v)',
        prompt: 'Find $\\overline{A}$ in $U=\\mathbb{R}$.',
        answer: `$\\overline{A}=\\mathbb{R}\\setminus(-1,3]=(-\\infty,-1]\\cup(3,\\infty)$.`,
        note: 'The source extraction omits the complement bar here; the supplied solution computes the complement relative to $U=\\mathbb{R}$.',
      },
      {
        label: 'c(vi)',
        prompt: 'Find $\\overline{B}$ in $U=\\mathbb{R}$.',
        answer: `$\\overline{B}=\\mathbb{R}\\setminus[0,5)=(-\\infty,0)\\cup[5,\\infty)$.`,
        note: 'The source extraction omits the complement bar here; the supplied solution computes the complement relative to $U=\\mathbb{R}$.',
      },
    ],
  },
  {
    number: 5,
    prompt: 'Write each inequality without absolute value signs, using a compound inequality.',
    parts: [
      { label: 'a', prompt: '$|x|<4$', answer: `$|x|<4\\;\\Longleftrightarrow\\;-4<x<4$.` },
      { label: 'b', prompt: '$|x-3|<2$', answer: `$-2<x-3<2\\;\\Longrightarrow\\;1<x<5$.` },
      {
        label: 'c',
        prompt: '$|3x+1|\\leq1$',
        answer: `$-1\\leq3x+1\\leq1$.
Subtract $1$: $-2\\leq3x\\leq0$.
Divide by $3>0$: $-\\dfrac{2}{3}\\leq x\\leq0$.`,
      },
      {
        label: 'd',
        prompt: '$|2x-1|\\leq5$',
        answer: `$-5\\leq2x-1\\leq5$.
Add $1$: $-4\\leq2x\\leq6$.
Divide by $2>0$: $-2\\leq x\\leq3$.`,
      },
    ],
  },
  {
    number: 6,
    prompt: 'Rewrite each compound inequality using absolute value notation.',
    parts: [
      {
        label: 'a',
        prompt: '$-5<x<7$',
        answer: `The midpoint is $\\dfrac{-5+7}{2}=1$ and the radius is $6$.
Therefore $-5<x<7\\;\\Longleftrightarrow\\;|x-1|<6$.`,
      },
      {
        label: 'b',
        prompt: '$-3\\leq x\\leq-1$',
        answer: `The midpoint is $-2$ and the radius is $1$.
Therefore $-3\\leq x\\leq-1\\;\\Longleftrightarrow\\;|x+2|\\leq1$.`,
      },
      {
        label: 'c',
        prompt: '$-4\\leq x\\leq1$',
        answer: `The midpoint is $-\\dfrac{3}{2}$ and the radius is $\\dfrac{5}{2}$.
Thus $\\left|x+\\dfrac{3}{2}\\right|\\leq\\dfrac{5}{2}$, or equivalently $|2x+3|\\leq5$.`,
      },
      {
        label: 'd',
        prompt: '$-4\\leq x\\leq-1$',
        answer: `The midpoint is $-\\dfrac{5}{2}$ and the radius is $\\dfrac{3}{2}$.
Thus $\\left|x+\\dfrac{5}{2}\\right|\\leq\\dfrac{3}{2}$, or equivalently $|2x+5|\\leq3$.`,
      },
    ],
  },
  {
    number: 7,
    prompt: 'Solve the following inequalities:',
    parts: [
      {
        label: 'a',
        prompt: '$|x+2|<4$',
        answer: `$-4<x+2<4\\;\\Longrightarrow\\;-6<x<2$.
Solution set: $(-6,2)$.`,
        numberLine: {
          label: 'Number line showing the solution −6 < x < 2',
          min: -7,
          max: 3,
          ticks: [-6, -4, -2, 0, 2],
          intervals: [{ start: -6, end: 2 }],
        },
      },
      {
        label: 'b',
        prompt: '$|x-1|\\leq2$',
        answer: `$-2\\leq x-1\\leq2\\;\\Longrightarrow\\;-1\\leq x\\leq3$.
Solution set: $[-1,3]$.`,
        numberLine: {
          label: 'Number line showing the solution −1 ≤ x ≤ 3',
          min: -2,
          max: 4,
          ticks: [-1, 0, 1, 2, 3],
          intervals: [{ start: -1, end: 3, includeStart: true, includeEnd: true }],
        },
      },
      {
        label: 'c',
        prompt: '$|2x+3|\\leq1$',
        answer: `$-1\\leq2x+3\\leq1\\;\\Longrightarrow\\;-4\\leq2x\\leq-2\\;\\Longrightarrow\\;-2\\leq x\\leq-1$.
Solution set: $[-2,-1]$.`,
        numberLine: {
          label: 'Number line showing the solution −2 ≤ x ≤ −1',
          min: -3,
          max: 0,
          ticks: [-2, -1, 0],
          intervals: [{ start: -2, end: -1, includeStart: true, includeEnd: true }],
        },
      },
      {
        label: 'd',
        prompt: '$|x-1|>1$',
        answer: `$x-1<-1$ or $x-1>1$.
Hence $x<0$ or $x>2$.
Solution set: $(-\\infty,0)\\cup(2,\\infty)$.`,
        numberLine: {
          label: 'Number line showing x less than 0 or greater than 2',
          min: -1,
          max: 3,
          ticks: [0, 1, 2],
          intervals: [{ start: null, end: 0 }, { start: 2, end: null }],
        },
      },
      {
        label: 'e',
        prompt: '$|2x+1|\\geq3$',
        answer: `$2x+1\\leq-3$ or $2x+1\\geq3$.
Thus $x\\leq-2$ or $x\\geq1$.
Solution set: $(-\\infty,-2]\\cup[1,\\infty)$.`,
        numberLine: {
          label: 'Number line showing x less than or equal to −2 or greater than or equal to 1',
          min: -3,
          max: 2,
          ticks: [-2, -1, 0, 1],
          intervals: [{ start: null, end: -2, includeEnd: true }, { start: 1, end: null, includeStart: true }],
        },
      },
    ],
  },
];

function SignChartView({ chart }: { chart: SignChart }) {
  return (
    <div className="my-4 overflow-x-auto rounded-xl border border-[#D1D1D6]">
      <table className="w-full min-w-max border-collapse text-left text-sm">
        <caption className="border-b border-[#D1D1D6] bg-[#F5F5F7] px-3 py-2 text-left text-xs font-semibold text-[#6E6E73]">
          {chart.caption}
        </caption>
        <thead className="bg-[#F5F5F7]">
          <tr>
            {chart.headers.map((header, index) => (
              <th key={`${header}-${index}`} scope="col" className="border border-[#D1D1D6] px-3 py-2 font-bold text-[#1D1D1F]">
                {header.startsWith('$') ? <MathRenderer content={header} /> : header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {chart.rows.map((row, rowIndex) => (
            <tr key={rowIndex} className={rowIndex % 2 ? 'bg-[#FAFAFA]' : 'bg-white'}>
              {row.map((cell, cellIndex) => (
                <td key={`${rowIndex}-${cellIndex}`} className="border border-[#D1D1D6] px-3 py-2 text-center text-[#1D1D1F]">
                  {cell.startsWith('$') ? <MathRenderer content={cell} /> : cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function NumberLineView({ line }: { line: NumberLineData }) {
  const left = 32;
  const right = 488;
  const axisY = 43;
  const xPosition = (value: number) => left + ((value - line.min) / (line.max - line.min)) * (right - left);

  return (
    <div className="my-4 overflow-x-auto rounded-xl border border-[#E5E5EA] bg-white p-3">
      <svg
        aria-label={line.label}
        className="h-auto min-w-[360px] w-full"
        role="img"
        viewBox="0 0 520 92"
      >
        <line x1={left} y1={axisY} x2={right} y2={axisY} stroke="#6E6E73" strokeWidth="1.5" />
        <path d={`M ${left} ${axisY} l 8 -5 v 10 z`} fill="#6E6E73" />
        <path d={`M ${right} ${axisY} l -8 -5 v 10 z`} fill="#6E6E73" />
        {line.intervals.map((interval, index) => {
          const x1 = interval.start === null ? left + 8 : xPosition(interval.start);
          const x2 = interval.end === null ? right - 8 : xPosition(interval.end);
          return (
            <g key={index}>
              <line x1={x1} y1={axisY} x2={x2} y2={axisY} stroke="#0071E3" strokeWidth="5" strokeLinecap="round" />
              {interval.start === null && <path d={`M ${left + 8} ${axisY} l 10 -6 v 12 z`} fill="#0071E3" />}
              {interval.end === null && <path d={`M ${right - 8} ${axisY} l -10 -6 v 12 z`} fill="#0071E3" />}
              {interval.start !== null && (
                <circle
                  cx={x1}
                  cy={axisY}
                  r="6"
                  fill={interval.includeStart ? '#0071E3' : 'white'}
                  stroke="#0071E3"
                  strokeWidth="2"
                />
              )}
              {interval.end !== null && (
                <circle
                  cx={x2}
                  cy={axisY}
                  r="6"
                  fill={interval.includeEnd ? '#0071E3' : 'white'}
                  stroke="#0071E3"
                  strokeWidth="2"
                />
              )}
            </g>
          );
        })}
        {line.ticks.map((tick) => {
          const x = xPosition(tick);
          return (
            <g key={tick}>
              <line x1={x} y1={axisY - 6} x2={x} y2={axisY + 6} stroke="#6E6E73" strokeWidth="1.25" />
              <text x={x} y="75" textAnchor="middle" fill="#424245" fontSize="14">{tick}</text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

function ExercisePartView({ part }: { part: ExercisePart }) {
  return (
    <div className="rounded-2xl border border-[#E5E5EA] bg-white p-4 sm:p-5">
      <h3 className="text-sm font-bold text-[#0071E3]">({part.label})</h3>
      <div className="mt-2 text-[16px] leading-7 text-[#1D1D1F]">
        <MathRenderer content={part.prompt} />
      </div>
      <div className="mt-4 rounded-xl border-l-4 border-[#34C759] bg-[#F6FBF7] p-4">
        <p className="mb-1 text-xs font-bold uppercase tracking-wide text-[#287D3C]">Answer and working</p>
        <div className="text-sm leading-7 text-[#1D1D1F]">
          <MathRenderer content={part.answer} />
        </div>
      </div>
      {part.signChart && <SignChartView chart={part.signChart} />}
      {part.numberLine && <NumberLineView line={part.numberLine} />}
      {part.note && (
        <div className="mt-3 rounded-lg bg-amber-50 p-3 text-sm leading-6 text-amber-900">
          <strong>Source note:</strong> <MathRenderer content={part.note} />
        </div>
      )}
    </div>
  );
}

export default function Grade11MathExercise13Page() {
  const params = useParams<{ subjectId: string; chapterId: string }>();
  const router = useRouter();
  const canonicalChapterId = getGrade11MathTextbookChapterIdForExerciseId('1-3');
  const chapterUrl = canonicalChapterId ? `/subjects/g11-sci-math/chapters/${canonicalChapterId}` : '/subjects/g11-sci-math';
  const chapterOverviewUrl = canonicalChapterId ? `${chapterUrl}?overview=1` : chapterUrl;
  const canonicalExerciseUrl = getGrade11MathExerciseHref('1-3');
  const isLegacyRoute = isGrade11MathLegacyExerciseRoute('1-3', params.chapterId);
  const exercise11Url = `${chapterUrl}/exercises/1-1`;
  const exercise12Url = `${chapterUrl}/exercises/1-2`;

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
          { label: 'Exercise 1.3' },
        ]} />

        <header className="rounded-3xl border border-[#E5E5EA] bg-white p-6 shadow-apple-sm sm:p-9">
          <p className="text-xs font-bold uppercase tracking-wider text-[#0071E3]">Grade 11 • Science Mathematics • Unit 1: Algebra</p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-[#1D1D1F] sm:text-4xl">Chapter 1: Logic, Sets and Real Number System</h1>
          <h2 className="mt-2 text-xl font-semibold text-[#424245]">Exercise 1.3</h2>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link href={chapterOverviewUrl} className="inline-flex items-center rounded-full bg-[#0071E3] px-4 py-2 text-sm font-semibold text-white hover:bg-[#0062C4]">
              Back to Chapter 1 overview
            </Link>
            <Link href={exercise11Url} className="inline-flex items-center rounded-full border border-[#E5E5EA] bg-white px-4 py-2 text-sm font-semibold text-[#0071E3] hover:bg-[#F5F5F7]">
              Exercise 1.1
            </Link>
            <Link href={exercise12Url} className="inline-flex items-center rounded-full border border-[#E5E5EA] bg-white px-4 py-2 text-sm font-semibold text-[#0071E3] hover:bg-[#F5F5F7]">
              Exercise 1.2
            </Link>
          </div>
        </header>

        <Grade11MathExerciseNavigation chapterNumber={1} currentExerciseId="1-3" />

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
                {question.prompt && (
                  <div className="mt-2 text-[16px] leading-7 text-[#424245]">
                    <MathRenderer content={question.prompt} />
                  </div>
                )}
              </header>
              {question.parts && (
                <div className="space-y-3">
                  {question.parts.map((part) => <ExercisePartView key={part.label} part={part} />)}
                </div>
              )}
              {question.cases?.map((exerciseCase) => (
                <section key={exerciseCase.label} className="space-y-3 rounded-2xl border border-[#E5E5EA] bg-[#FAFAFA] p-4 sm:p-5">
                  <h3 className="text-base font-bold text-[#1D1D1F]">{exerciseCase.label}</h3>
                  <div className="text-[16px] leading-7 text-[#424245]">
                    <MathRenderer content={exerciseCase.prompt} />
                  </div>
                  {exerciseCase.parts.map((part) => <ExercisePartView key={part.label} part={part} />)}
                </section>
              ))}
            </section>
          ))}
        </div>

        <footer className="rounded-2xl border border-[#E5E5EA] bg-white p-5 text-sm leading-6 text-[#6E6E73]">
          <p><strong className="text-[#1D1D1F]">Next exercise:</strong> Exercise 1.4 source text has not been verified.</p>
          <Link href={chapterUrl} className="mt-3 inline-block font-semibold text-[#0071E3] hover:underline">Return to Chapter 1 overview</Link>
        </footer>
      </div>
    </div>
  );
}
