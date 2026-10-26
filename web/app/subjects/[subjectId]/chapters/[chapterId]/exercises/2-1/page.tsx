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

interface MappingArrow {
  from: string;
  to: string;
}

interface MappingDiagramData {
  leftLabel: string;
  rightLabel: string;
  leftElements: string[];
  rightElements: Array<{ label: string; invalid?: boolean }>;
  arrows: MappingArrow[];
}

interface TableData {
  caption?: string;
  headers: string[];
  rows: string[][];
}

interface ExercisePart {
  label: string;
  prompt: string;
  answer: string;
  table?: TableData;
  mapping?: MappingDiagramData;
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
    prompt: 'Let $X=\\{a,b,c\\}$ and $Y=\\{p,r,s\\}$. Determine which relations from $X$ to $Y$ are functions. Give reasons.',
    parts: [
      {
        label: 'a',
        prompt: '$R_1=\\{(a,p),(a,r),(b,r),(c,b)\\}$',
        answer: `As written, $R_1$ is not a relation from $X$ to $Y$, because $b\\notin Y$ and $(c,b)\\notin X\\times Y$. Also, $a$ is paired with two different elements, $p$ and $r$. Therefore $R_1$ is not a function from $X$ to $Y$.`,
        mapping: {
          leftLabel: 'X',
          rightLabel: 'Y',
          leftElements: ['a', 'b', 'c'],
          rightElements: [{ label: 'p' }, { label: 'r' }, { label: 's' }, { label: 'b', invalid: true }],
          arrows: [{ from: 'a', to: 'p' }, { from: 'a', to: 'r' }, { from: 'b', to: 'r' }, { from: 'c', to: 'b' }],
        },
        note: 'The source pair $(c,b)$ is kept as supplied; the diagram marks $b$ as outside the stated codomain $Y$.',
      },
      {
        label: 'b',
        prompt: '$R_2=\\{(a,p),(b,r)\\}$',
        answer: `The element $c\\in X$ has no image. A function from $X$ must assign exactly one image in $Y$ to every element of $X$. Therefore $R_2$ is not a function from $X$ to $Y$.`,
        mapping: {
          leftLabel: 'X',
          rightLabel: 'Y',
          leftElements: ['a', 'b', 'c'],
          rightElements: [{ label: 'p' }, { label: 'r' }, { label: 's' }],
          arrows: [{ from: 'a', to: 'p' }, { from: 'b', to: 'r' }],
        },
      },
      {
        label: 'c',
        prompt: '$R_3=\\{(a,s),(b,s),(c,s)\\}$',
        answer: `Each element of $X$ has exactly one image in $Y$. Thus $R_3$ is a function from $X$ to $Y$.`,
        mapping: {
          leftLabel: 'X',
          rightLabel: 'Y',
          leftElements: ['a', 'b', 'c'],
          rightElements: [{ label: 'p' }, { label: 'r' }, { label: 's' }],
          arrows: [{ from: 'a', to: 's' }, { from: 'b', to: 's' }, { from: 'c', to: 's' }],
        },
      },
      {
        label: 'd',
        prompt: '$R_4=\\{(a,p),(b,p),(c,s)\\}$',
        answer: `Each element of $X$ has exactly one image in $Y$. It is allowed for two different inputs to have the same image. Thus $R_4$ is a function from $X$ to $Y$.`,
        mapping: {
          leftLabel: 'X',
          rightLabel: 'Y',
          leftElements: ['a', 'b', 'c'],
          rightElements: [{ label: 'p' }, { label: 'r' }, { label: 's' }],
          arrows: [{ from: 'a', to: 'p' }, { from: 'b', to: 'p' }, { from: 'c', to: 's' }],
        },
      },
      {
        label: 'e',
        prompt: '$R_5=\\{(a,p),(b,r),(c,s)\\}$',
        answer: `Every element of $X$ has exactly one image in $Y$. Therefore $R_5$ is a function from $X$ to $Y$.`,
        mapping: {
          leftLabel: 'X',
          rightLabel: 'Y',
          leftElements: ['a', 'b', 'c'],
          rightElements: [{ label: 'p' }, { label: 'r' }, { label: 's' }],
          arrows: [{ from: 'a', to: 'p' }, { from: 'b', to: 'r' }, { from: 'c', to: 's' }],
        },
      },
    ],
  },
  {
    number: 2,
    prompt: 'If $f:A\\to B$, where $A,B\\subseteq\\mathbb{R}$, is defined by $f(x)=1-x$, find the images of $1,\\;\\dfrac{3}{2},\\;-1,\\;2\\in A$.',
    parts: [
      {
        label: '',
        prompt: 'Substitute each input into $f(x)=1-x$.',
        answer: `$f(1)=1-1=0$, $f\\!\\left(\\dfrac{3}{2}\\right)=1-\\dfrac{3}{2}=-\\dfrac{1}{2}$, $f(-1)=1-(-1)=2$, and $f(2)=1-2=-1$.`,
        table: {
          caption: 'Inputs and their images',
          headers: ['$x$', '$f(x)=1-x$'],
          rows: [
            ['$1$', '$0$'],
            ['$\\dfrac{3}{2}$', '$-\\dfrac{1}{2}$'],
            ['$-1$', '$2$'],
            ['$2$', '$-1$'],
          ],
        },
      },
    ],
  },
  {
    number: 3,
    prompt: 'For each of the functions (i) $f(x)=x+2$ and (ii) $g(x)=2|x|+3x$, with domain $-1\\leq x\\leq2$, find the requested values.',
    parts: [
      { label: 'a', prompt: 'Find $f(-1)$ and $g(-1)$.', answer: `$f(-1)=-1+2=1$; $g(-1)=2|-1|+3(-1)=2-3=-1$.` },
      { label: 'b', prompt: 'Find $f(0)$ and $g(0)$.', answer: `$f(0)=0+2=2$; $g(0)=2|0|+3(0)=0$.` },
      { label: 'c', prompt: 'Find $f(1)$ and $g(1)$.', answer: `$f(1)=1+2=3$; $g(1)=2|1|+3(1)=2+3=5$.` },
      { label: 'd', prompt: 'Find $f(2)$ and $g(2)$.', answer: `$f(2)=2+2=4$; $g(2)=2|2|+3(2)=4+6=10$.` },
      { label: 'e', prompt: 'Find $f(-2)$ and $g(-2)$.', answer: `$-2\\notin[-1,2]$, so neither function is defined at $x=-2$ on the stated domain.` },
      { label: 'f', prompt: 'Find $f(3)$ and $g(3)$.', answer: `$3\\notin[-1,2]$, so neither function is defined at $x=3$ on the stated domain.` },
    ],
  },
  {
    number: 4,
    prompt: 'Evaluate the requested values and quotients for the following piecewise-defined functions.',
    parts: [
      {
        label: 'i(a)',
        prompt: `Let $f:\\mathbb{R}\\to\\mathbb{R}$ be defined by $f(x)=\\begin{cases}3+2x,&-\\dfrac12\\leq x<0,\\\\3-2x,&0\\leq x<\\dfrac12,\\\\-3-2x,&x\\geq\\dfrac12.\\end{cases}$ Find $f\\!\\left(-\\dfrac12\\right)$.`,
        answer: `Since $-\\dfrac12\\leq-\\dfrac12<0$, use $f(x)=3+2x$:
$f\\!\\left(-\\dfrac12\\right)=3+2\\!\\left(-\\dfrac12\\right)=2$.`,
      },
      {
        label: 'i(b)',
        prompt: 'Find $f(0)$.',
        answer: `Since $0\\leq0<\\dfrac12$, use $f(x)=3-2x$: $f(0)=3-2(0)=3$.`,
      },
      {
        label: 'i(c)',
        prompt: 'Find $f\\!\\left(\\dfrac12\\right)$.',
        answer: `At $x=\\dfrac12$, the third case applies because its condition is $x\\geq\\dfrac12$:
$f\\!\\left(\\dfrac12\\right)=-3-2\\!\\left(\\dfrac12\\right)=-4$.`,
      },
      {
        label: 'i(d)',
        prompt: 'Find $\\dfrac{f(h)-f(0)}{h}$ for $0\\leq h<\\dfrac12$.',
        answer: `At $h=0$, the quotient is undefined because its denominator is zero. For $0<h<\\dfrac12$, $f(h)=3-2h$ and $f(0)=3$, so
$\\dfrac{f(h)-f(0)}{h}=\\dfrac{(3-2h)-3}{h}=-2$.`,
        note: 'The source includes $h=0$ in the condition, but the displayed quotient is not defined there.',
      },
      {
        label: 'ii(a)',
        prompt: `Let $f:\\mathbb{R}\\to\\mathbb{R}$ be defined by $f(x)=\\begin{cases}4x-2,&x\\geq1,\\\\2x,&x<1.\\end{cases}$ Find $f(2)$.`,
        answer: `Since $2\\geq1$, $f(2)=4(2)-2=6$.`,
      },
      {
        label: 'ii(b)',
        prompt: 'Find $f(1)$.',
        answer: `Since $1\\geq1$, use the first case: $f(1)=4(1)-2=2$.`,
      },
      {
        label: 'ii(c)',
        prompt: 'Find $f(0)$.',
        answer: `Since $0<1$, $f(0)=2(0)=0$.`,
      },
      {
        label: 'ii(d)',
        prompt: 'Find $f(-1)$.',
        answer: `Since $-1<1$, $f(-1)=2(-1)=-2$.`,
      },
      {
        label: 'ii(e)',
        prompt: 'Find $\\dfrac{f(h)-f(1)}{h}$ for $1<h$.',
        answer: `For $h>1$, $f(h)=4h-2$, and $f(1)=2$. Therefore
$\\dfrac{f(h)-f(1)}{h}=\\dfrac{(4h-2)-2}{h}=\\dfrac{4h-4}{h}=4-\\dfrac4h$.`,
        note: 'The denominator is transcribed as $h$ in the supplied question; the answer follows that wording.',
      },
    ],
  },
  {
    number: 5,
    prompt: 'Let $A=\\{-1,0,2,4,6\\}$. For each function $f:A\\to\\mathbb{R}$, find its range.',
    parts: [
      {
        label: 'i',
        prompt: '$f(x)=\\dfrac{x}{x+2}$',
        answer: `Evaluate at every element of $A$. The range is the set of distinct output values.`,
        table: {
          caption: 'Values of $f(x)=\\dfrac{x}{x+2}$ on $A$',
          headers: ['$x$', '$f(x)$'],
          rows: [
            ['$-1$', '$-1$'],
            ['$0$', '$0$'],
            ['$2$', '$\\dfrac12$'],
            ['$4$', '$\\dfrac23$'],
            ['$6$', '$\\dfrac34$'],
          ],
        },
        note: '$\\operatorname{Range}(f)=\\left\\{-1,0,\\dfrac12,\\dfrac23,\\dfrac34\\right\\}$.',
      },
      {
        label: 'ii',
        prompt: '$f(x)=\\dfrac{x(x+1)}{x+2}$',
        answer: `Evaluate at every element of $A$. The repeated output $0$ is listed only once in the range.`,
        table: {
          caption: 'Values of $f(x)=\\dfrac{x(x+1)}{x+2}$ on $A$',
          headers: ['$x$', '$f(x)$'],
          rows: [
            ['$-1$', '$0$'],
            ['$0$', '$0$'],
            ['$2$', '$\\dfrac32$'],
            ['$4$', '$\\dfrac{10}{3}$'],
            ['$6$', '$\\dfrac{21}{4}$'],
          ],
        },
        note: '$\\operatorname{Range}(f)=\\left\\{0,\\dfrac32,\\dfrac{10}{3},\\dfrac{21}{4}\\right\\}$.',
      },
    ],
  },
  {
    number: 6,
    prompt: 'Determine whether the functions $f$ and $g$ defined below are equal.',
    parts: [
      {
        label: 'a',
        prompt: '$f(x)=x^2$ with domain $A=\\{-1,-2,-3\\}$.',
        answer: `$f(-1)=1$, $f(-2)=4$, and $f(-3)=9$, so
$f=\\{(-1,1),(-2,4),(-3,9)\\}$.`,
      },
      {
        label: 'b',
        prompt: 'The source gives $g$ by a mapping diagram.',
        answer: `The diagram defines $g=\\{(-1,1),(-2,4),(-3,9)\\}$. Thus $f$ and $g$ have the same domain and the same output for every input, so $f=g$.`,
        mapping: {
          leftLabel: 'A',
          rightLabel: 'B',
          leftElements: ['-1', '-2', '-3'],
          rightElements: [{ label: '1' }, { label: '4' }, { label: '9' }],
          arrows: [{ from: '-1', to: '1' }, { from: '-2', to: '4' }, { from: '-3', to: '9' }],
        },
      },
    ],
  },
  {
    number: 7,
    prompt: 'Determine whether or not each function is one-to-one.',
    parts: [
      {
        label: 'a',
        prompt: 'Let $A=\\{-2,-1,0,1,2\\}$ and $B=\\{4,0,1\\}$. The function $f:A\\to B$ is given by $f(-2)=f(2)=4$, $f(0)=0$, and $f(-1)=f(1)=1$.',
        answer: `The distinct inputs $-2$ and $2$ both have image $4$ (also, $-1$ and $1$ both have image $1$). Therefore $f$ is not one-to-one.`,
        note: 'The paired function values have been typeset clearly from the source’s stacked notation.',
      },
      {
        label: 'b',
        prompt: 'Let $A$ be the positive integers and $B$ the squares of positive integers. Define $f:A\\to B$ by $f(x)=x^2$.',
        answer: `If $f(x_1)=f(x_2)$, then $x_1^2=x_2^2$. Since $x_1,x_2>0$, this gives $x_1=x_2$; hence $f$ is one-to-one. Every element of $B$ is $n^2$ for some positive integer $n$, and $f(n)=n^2$, so $f$ is onto $B$ as well. Thus it is bijective.`,
      },
      {
        label: 'c',
        prompt: '$f:[-2,2]\\to\\mathbb{R}$ is defined by $f(x)=x^2$.',
        answer: `Take $x_1=-2$ and $x_2=2$. They are distinct, but $f(-2)=4=f(2)$. Therefore $f$ is not one-to-one.`,
        note: 'The source’s alternative argument confuses injectivity with surjectivity. The counterexample directly answers the question.',
      },
      {
        label: 'd',
        prompt: '$f:[0,3]\\to\\mathbb{R}$ is defined by $f(x)=x^2$.',
        answer: `If $x_1,x_2\\in[0,3]$ and $f(x_1)=f(x_2)$, then $x_1^2=x_2^2$. Since both inputs are non-negative, $x_1=x_2$. Therefore $f$ is one-to-one.`,
      },
    ],
  },
  {
    number: 8,
    prompt: 'Examine whether each function is one-to-one, onto, both, or neither.',
    parts: [
      {
        label: 'i',
        prompt: '$f:A\\to B$, $f(x)=x^2$, where $A=\\{1,-3,3\\}$ and $B=\\{1,9\\}$.',
        answer: `$f(1)=1$ and $f(-3)=f(3)=9$. Thus $f$ is not one-to-one. Its range is $\\{1,9\\}=B$, so it is onto. Classification: onto but not one-to-one.`,
      },
      {
        label: 'ii',
        prompt: '$f:\\mathbb{N}\\to\\mathbb{N}$ is defined by $f(x)=2x$.',
        answer: `If $f(x_1)=f(x_2)$, then $2x_1=2x_2$, so $x_1=x_2$; hence $f$ is one-to-one. Odd natural numbers are not outputs, so $f$ is not onto. Classification: one-to-one but not onto.`,
      },
      {
        label: 'iii',
        prompt: '$f:(-2,2)\\to\\mathbb{R}$ is defined by $f(x)=x^2$.',
        answer: `$f(-1)=f(1)=1$ for distinct inputs, so $f$ is not one-to-one. Also, $f(x)\\geq0$ for all $x$, so no negative real number is in its range; it is not onto $\\mathbb{R}$. Classification: neither.`,
      },
      {
        label: 'iv',
        prompt: '$f:\\mathbb{Q}\\to\\mathbb{Q}$ is defined by $f(x)=6x+5$.',
        answer: `If $6x_1+5=6x_2+5$, then $x_1=x_2$, so $f$ is one-to-one. For any $y\\in\\mathbb{Q}$, choose $x=\\dfrac{y-5}{6}\\in\\mathbb{Q}$; then $f(x)=y$. Thus it is onto as well. Classification: both (bijective).`,
      },
      {
        label: 'v',
        prompt: '$f:\\mathbb{R}\\to\\mathbb{R}$ is defined by $f(x)=x^3$.',
        answer: `The cube function is strictly increasing, so it is one-to-one. For every $y\\in\\mathbb{R}$, $x=\\sqrt[3]{y}\\in\\mathbb{R}$ satisfies $f(x)=y$, so it is onto. Classification: both (bijective).`,
      },
    ],
  },
  {
    number: 9,
    prompt: 'Answer the following questions about relations and functions.',
    parts: [
      {
        label: 'a',
        prompt: 'Let $A=\\{2,3,4\\}$ and $B=\\{2,3,4,6\\}$. Find the relation from $A$ to $B$ defined by “$x$ divides $y$.” Find its domain and range.',
        answer: `List the pairs $(x,y)\\in A\\times B$ for which $y$ is divisible by $x$:
$R=\\{(2,2),(2,4),(2,6),(3,3),(3,6),(4,4)\\}$.
Every element of $A$ occurs first, so $\\operatorname{Dom}(R)=\\{2,3,4\\}$. Every element of $B$ occurs second, so $\\operatorname{Ran}(R)=\\{2,3,4,6\\}$.
This relation is not a function: for example, $2$ is related to both $2$ and $4$.`,
        mapping: {
          leftLabel: 'A',
          rightLabel: 'B',
          leftElements: ['2', '3', '4'],
          rightElements: [{ label: '2' }, { label: '3' }, { label: '4' }, { label: '6' }],
          arrows: [
            { from: '2', to: '2' }, { from: '2', to: '4' }, { from: '2', to: '6' },
            { from: '3', to: '3' }, { from: '3', to: '6' }, { from: '4', to: '4' },
          ],
        },
        note: 'The supplied wording calls this the domain and range “of the function”; the divisibility rule gives a relation that is not a function.',
      },
      {
        label: 'b',
        prompt: 'Let $A=\\{3,4,5,6\\}$ and $R=\\{(x,y):x,y\\in A\\text{ and }x+y=7\\}$. Express $R$ as ordered pairs. Find its domain, range, and $R^{-1}$.',
        answer: `The pairs in $A\\times A$ whose entries sum to $7$ are $(3,4)$ and $(4,3)$.
$R=\\{(3,4),(4,3)\\}$.
Therefore $\\operatorname{Dom}(R)=\\{3,4\\}$, $\\operatorname{Ran}(R)=\\{3,4\\}$, and reversing each ordered pair gives $R^{-1}=\\{(4,3),(3,4)\\}=R$.`,
        mapping: {
          leftLabel: 'A',
          rightLabel: 'A',
          leftElements: ['3', '4', '5', '6'],
          rightElements: [{ label: '3' }, { label: '4' }, { label: '5' }, { label: '6' }],
          arrows: [{ from: '3', to: '4' }, { from: '4', to: '3' }],
        },
      },
    ],
  },
];

function MathTable({ table }: { table: TableData }) {
  return (
    <div className="my-4 overflow-x-auto rounded-xl border border-[#D1D1D6]">
      <table className="w-full min-w-[280px] border-collapse text-left text-sm">
        {table.caption && (
          <caption className="border-b border-[#D1D1D6] bg-[#F5F5F7] px-3 py-2 text-left text-xs font-semibold text-[#6E6E73]">
            {table.caption}
          </caption>
        )}
        <thead className="bg-[#F5F5F7]">
          <tr>
            {table.headers.map((header, index) => (
              <th key={`${header}-${index}`} scope="col" className="border border-[#D1D1D6] px-3 py-2 font-bold text-[#1D1D1F]">
                <MathRenderer content={header} />
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {table.rows.map((row, rowIndex) => (
            <tr key={rowIndex} className={rowIndex % 2 ? 'bg-[#FAFAFA]' : 'bg-white'}>
              {row.map((cell, cellIndex) => (
                <td key={`${rowIndex}-${cellIndex}`} className="border border-[#D1D1D6] px-3 py-2 text-center text-[#1D1D1F]">
                  <MathRenderer content={cell} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function MappingDiagram({ diagram }: { diagram: MappingDiagramData }) {
  const markerId = useId().replace(/:/g, '');
  const rowGap = 54;
  const top = 45;
  const validRightElements = diagram.rightElements.filter((element) => !element.invalid);
  const height = Math.max(diagram.leftElements.length, validRightElements.length) * rowGap + 30;
  const leftX = 80;
  const rightX = 330;
  const leftY = (label: string) => top + diagram.leftElements.indexOf(label) * rowGap;
  const rightY = (label: string) => {
    const element = diagram.rightElements.find((item) => item.label === label);
    if (element?.invalid) {
      const arrow = diagram.arrows.find((item) => item.to === label);
      return arrow ? leftY(arrow.from) : top;
    }
    return top + validRightElements.findIndex((item) => item.label === label) * rowGap;
  };

  return (
    <div className="my-4 overflow-x-auto rounded-xl border border-[#E5E5EA] bg-white p-3">
      <svg
        role="img"
        aria-label={`Mapping diagram from ${diagram.leftLabel} to ${diagram.rightLabel}`}
        className={`h-auto ${diagram.rightElements.some((element) => element.invalid) ? 'min-w-[450px]' : 'min-w-[360px]'} w-full`}
        viewBox={`0 0 ${diagram.rightElements.some((element) => element.invalid) ? 500 : 410} ${height}`}
      >
        <defs>
          <marker id={`${markerId}-arrowhead`} markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
            <path d="M 0 0 L 8 4 L 0 8 z" fill="#0071E3" />
          </marker>
          <marker id={`${markerId}-invalid-arrowhead`} markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
            <path d="M 0 0 L 8 4 L 0 8 z" fill="#D92D20" />
          </marker>
        </defs>
        <text x="80" y="22" textAnchor="middle" fill="#424245" fontSize="14" fontWeight="700">{diagram.leftLabel}</text>
        <text x="330" y="22" textAnchor="middle" fill="#424245" fontSize="14" fontWeight="700">{diagram.rightLabel}</text>
        <rect x="30" y="30" width="100" height={height - 35} rx="24" fill="#FAFAFA" stroke="#D1D1D6" />
        <rect x="280" y="30" width="100" height={height - 35} rx="24" fill="#FAFAFA" stroke="#D1D1D6" />
        {diagram.arrows.map((arrow, index) => {
          const start = leftY(arrow.from);
          const target = diagram.rightElements.find((element) => element.label === arrow.to);
          const end = rightY(arrow.to);
          const targetX = target?.invalid ? 450 : rightX;
          const pathStart = leftX + 18;
          const pathEnd = targetX - 18;
          const controlX = (pathStart + pathEnd) / 2;
          const controlY = (start + end) / 2 + (index % 2 === 0 ? -5 : 5);
          return (
            <path
              key={`${arrow.from}-${arrow.to}-${index}`}
              d={`M ${pathStart} ${start} Q ${controlX} ${controlY} ${pathEnd} ${end}`}
              fill="none"
              stroke={target?.invalid ? '#D92D20' : '#0071E3'}
              strokeWidth="1.8"
              strokeDasharray={target?.invalid ? '5 4' : undefined}
              markerEnd={`url(#${target?.invalid ? `${markerId}-invalid-arrowhead` : `${markerId}-arrowhead`})`}
            />
          );
        })}
        {diagram.leftElements.map((element, index) => {
          const y = top + index * rowGap;
          return (
            <g key={`left-${element}`}>
              <circle cx={leftX} cy={y} r="17" fill="white" stroke="#0071E3" strokeWidth="1.5" />
              <text x={leftX} y={y + 5} textAnchor="middle" fill="#1D1D1F" fontSize="13">{element}</text>
            </g>
          );
        })}
        {diagram.rightElements.map((element) => {
          const y = rightY(element.label);
          const x = element.invalid ? 450 : rightX;
          return (
            <g key={`right-${element.label}`}>
              <circle cx={x} cy={y} r="17" fill={element.invalid ? '#FEF2F2' : 'white'} stroke={element.invalid ? '#D92D20' : '#0071E3'} strokeWidth="1.5" />
              <text x={x} y={y + 5} textAnchor="middle" fill={element.invalid ? '#B42318' : '#1D1D1F'} fontSize="13">{element.label}</text>
              {element.invalid && <text x={x} y={y + 29} textAnchor="middle" fill="#B42318" fontSize="10">not in Y</text>}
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
      {part.label && <h3 className="text-sm font-bold text-[#0071E3]">({part.label})</h3>}
      <div className={`${part.label ? 'mt-2' : ''} text-[16px] leading-7 text-[#1D1D1F]`}>
        <MathRenderer content={part.prompt} />
      </div>
      <div className="mt-4 rounded-xl border-l-4 border-[#34C759] bg-[#F6FBF7] p-4">
        <p className="mb-1 text-xs font-bold uppercase tracking-wide text-[#287D3C]">Answer and working</p>
        <div className="text-sm leading-7 text-[#1D1D1F]">
          <MathRenderer content={part.answer} />
        </div>
      </div>
      {part.table && <MathTable table={part.table} />}
      {part.mapping && <MappingDiagram diagram={part.mapping} />}
      {part.note && (
        <div className="mt-3 rounded-lg bg-amber-50 p-3 text-sm leading-6 text-amber-900">
          <strong>Source note:</strong> <MathRenderer content={part.note} />
        </div>
      )}
    </div>
  );
}

export default function Grade11MathExercise21Page() {
  const params = useParams<{ subjectId: string; chapterId: string }>();
  const router = useRouter();
  const canonicalChapterId = getGrade11MathTextbookChapterIdForExerciseId('2-1');
  const chapterUrl = canonicalChapterId ? `/subjects/g11-sci-math/chapters/${canonicalChapterId}` : '/subjects/g11-sci-math';
  const canonicalExerciseUrl = getGrade11MathExerciseHref('2-1');
  const isLegacyRoute = isGrade11MathLegacyExerciseRoute('2-1', params.chapterId);

  useEffect(() => {
    if (isLegacyRoute && canonicalExerciseUrl) router.replace(canonicalExerciseUrl);
  }, [canonicalExerciseUrl, isLegacyRoute, router]);

  if (params.subjectId !== 'g11-sci-math' || !canonicalChapterId || (params.chapterId !== canonicalChapterId && !isLegacyRoute)) {
    return (
      <div className="min-h-screen bg-[#FAF8F5] px-4 py-20">
        <div className="mx-auto max-w-xl rounded-2xl border border-[#E5E5EA] bg-white p-8 text-center">
          <h1 className="text-2xl font-bold text-[#1D1D1F]">Exercise not found</h1>
          <p className="mt-3 text-sm text-[#6E6E73]">This exercise page is for Grade 11 Science Mathematics functions only.</p>
          <Link href={chapterUrl} className="mt-5 inline-block font-semibold text-[#0071E3]">All Exercises</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF8F5] px-4 py-7 sm:px-6">
      <div className="mx-auto max-w-5xl space-y-6">
        <header className="rounded-3xl border border-[#E5E5EA] bg-white p-6 shadow-apple-sm sm:p-9">
          <h1 className="text-3xl font-bold tracking-tight text-[#1D1D1F] sm:text-4xl">Exercise 2.1</h1>
        </header>

        <nav aria-label="Exercise navigation" className="flex flex-wrap gap-3">
          <Link href={chapterUrl} className="inline-flex min-h-11 items-center rounded-xl border border-[#D1D1D6] bg-white px-5 py-2.5 text-sm font-semibold text-[#424245] hover:bg-[#F5F5F7]">
            All Exercises
          </Link>
          <Link href={`${chapterUrl}/exercises/2-2`} className="inline-flex min-h-11 items-center rounded-xl bg-[#0071E3] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#0062C4]">
            Next Exercise
          </Link>
        </nav>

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
                {question.parts.map((part) => <ExercisePartView key={part.label || 'answer'} part={part} />)}
              </div>
            </section>
          ))}
        </div>

        <footer className="rounded-2xl border border-[#E5E5EA] bg-white p-5 text-sm leading-6 text-[#6E6E73]">
          <p>The supplied excerpt ends with seven MCQ answer hints but does not include their question statements or options. They are not presented here as a verified answer key.</p>
        </footer>
      </div>
    </div>
  );
}
