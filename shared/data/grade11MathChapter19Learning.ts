// Grade 11 Mathematics — Unit 7: Computational Methods
// Chapter 19: Numerical Computation
// Verified against CDC Nepal Grade 11 Mathematics Curriculum & Basic Mathematics Grade XI

import { SolvedQuestion } from '../types';

export type MathChapter19Module = 'notes' | 'worked' | 'exercises' | 'mcqs' | 'important';

export interface MathChapter19Section {
  id: string;
  number: string;
  title: string;
  learningOutcomes: string[];
  content: string;
}

export interface MathChapter19QuestionItem {
  id: string;
  exerciseNumber: '19.1' | '19.2';
  questionNumber: string;
  subQuestionNumber?: string;
  title: string;
  prompt: string;
  method: string;
  relevantFormula?: string;
  steps: string[];
  finalAnswer: string;
  verifiedNotes?: string;
  difficulty: 'easy' | 'medium' | 'hard';
}

export interface MathChapter19McqItem {
  id: string;
  category: 'bisection' | 'newton-raphson' | 'convergence' | 'error-analysis';
  questionNumber: number;
  questionText: string;
  options: { key: 'A' | 'B' | 'C' | 'D'; text: string }[];
  correctOptionKey: 'A' | 'B' | 'C' | 'D';
  explanation: string;
  conceptTag: string;
}

export interface MathChapter19WorkedExample {
  id: string;
  exampleNumber: number;
  title: string;
  problem: string;
  concept: string;
  steps: string[];
  finalAnswer: string;
}

export interface MathChapter19ImportantQuestion {
  id: string;
  number: number;
  title: string;
  type: 'theorem_proof' | 'short_analytical' | 'long_derivation' | 'applied_computation';
  question: string;
  marks: number;
  solution: string;
  nebRelevance: string;
}

export const MATH_CHAPTER19_METADATA = {
  subject: 'Mathematics',
  grade: '11',
  unitNumber: 7,
  unitTitle: 'Computational Methods',
  chapterNumber: 19,
  chapterTitle: 'Numerical Computation',
  canonicalChapterId: 'g11-mat-text-c19',
  legacyChapterId: 'g11-mat-c16',
  sourceManual: 'CDC Nepal Grade 11 Mathematics & Basic Mathematics Grade XI (Sukunda Pustak Bhawan)',
  totalExercises: 2,
  exerciseSubparts: {
    '19.1': 20, // Q1(4) + Q2(6) + Q3(3) + Q4(3) + Q5(2) + Q6(2) = 20
    '19.2': 19, // Q1(3) + Q2(3) + Q3(3) + Q4(3) + Q5(3) + Q6(4) = 19
  },
  totalExerciseProblems: 39,
  totalWorkedExamples: 6,
  totalMcqs: 20,
  totalImportantQuestions: 8,
  grandTotalItems: 73,
};

export const MATH_CHAPTER19_NOTES: MathChapter19Section[] = [
  {
    id: 'notes-sec-1',
    number: '19.1',
    title: 'Introduction to Numerical Computation & Root Finding',
    learningOutcomes: [
      'Distinguish between algebraic (exact) methods and numerical (iterative) methods.',
      'Understand the Intermediate Value Theorem (Bolzano Theorem) for root bracketing.',
      'Identify when a root lies inside a closed interval [a, b].',
    ],
    content: `Many equations encountered in science and engineering—such as transcendental equations ($x - \\cos x = 0$, $e^x - 3x = 0$) or high-degree polynomials—cannot be solved in closed form using elementary algebra. **Numerical computation** provides systematic iterative algorithms to approximate roots $x^*$ satisfying $f(x^*) = 0$ to any desired accuracy.

**Intermediate Value Theorem (Root Location Principle):**
If $f(x)$ is continuous on a closed interval $[a, b]$ and $f(a)$ and $f(b)$ have **opposite signs**, i.e.,

$$f(a) \\cdot f(b) < 0$$

then there exists at least one real root $c \\in (a, b)$ such that $f(c) = 0$.`,
  },
  {
    id: 'notes-sec-2',
    number: '19.2',
    title: 'The Bisection Method (Bolzano Method)',
    learningOutcomes: [
      'Apply the bisection recurrence to halve a bracketing interval repeatedly.',
      'Determine which half-interval retains the sign change.',
      'Calculate the minimum number of iterations needed for a prescribed error bound.',
    ],
    content: `The **Bisection Method** starts with an interval $[a_0, b_0]$ where $f(a_0) \\cdot f(b_0) < 0$. At each iteration $n = 0, 1, 2, \\dots$, we compute the midpoint:

$$c_n = \\frac{a_n + b_n}{2}$$

1. If $f(c_n) = 0$, then $c_n$ is the exact root.
2. If $f(a_n) \\cdot f(c_n) < 0$, the root lies in $(a_n, c_n)$, so set $a_{n+1} = a_n$ and $b_{n+1} = c_n$.
3. Otherwise, $f(c_n) \\cdot f(b_n) < 0$, so set $a_{n+1} = c_n$ and $b_{n+1} = b_n$.

**Error Bound & Iteration Count:**
After $n$ bisection steps (or $n$ midpoints), the maximum possible error satisfies:

$$|c_n - x^*| \\le \\frac{b_0 - a_0}{2^{n+1}}$$

For an interval halved $n$ times to length $\\frac{b - a}{2^n} < \\varepsilon$, the required number of iterations satisfies:

$$n > \\frac{\\ln\\left(\\frac{b - a}{\\varepsilon}\\right)}{\\ln 2}$$

The Bisection Method is **guaranteed to converge** whenever $f$ is continuous and $f(a)f(b) < 0$, with a **linear** order of convergence ($p = 1$).`,
  },
  {
    id: 'notes-sec-3',
    number: '19.3',
    title: 'The Newton-Raphson Method',
    learningOutcomes: [
      'Derive the Newton-Raphson iteration formula from the tangent line approximation.',
      'Compute roots of algebraic, radical, trigonometric, and exponential equations rapidly.',
      'Recognize failure conditions such as zero derivative or poor initial guess.',
    ],
    content: `The **Newton-Raphson Method** uses the tangent line at the current estimate $x_n$ to locate a much closer approximation $x_{n+1}$ where the tangent crosses the $x$-axis.

From the tangent equation $y - f(x_n) = f'(x_n)(x - x_n)$, setting $y = 0$ and $x = x_{n+1}$ gives:

$$x_{n+1} = x_n - \\frac{f(x_n)}{f'(x_n)}, \\qquad f'(x_n) \\neq 0$$

**Special Cases for $k$-th Roots:**
- **Square root ($\\sqrt{N}$):** With $f(x) = x^2 - N$, $x_{n+1} = \\frac{1}{2}\\left(x_n + \\frac{N}{x_n}\\right)$.
- **Cube root ($\\sqrt[3]{N}$):** With $f(x) = x^3 - N$, $x_{n+1} = \\frac{1}{3}\\left(2x_n + \\frac{N}{x_n^2}\\right)$.

**Convergence & Pitfalls:**
Near a simple root ($f'(x^*) \\neq 0$), Newton-Raphson exhibits **quadratic convergence** ($p = 2$): the number of accurate decimal places roughly doubles each step. However, it may diverge or fail if $f'(x_n) = 0$, if $x_0$ is near a local extremum, or if $f$ has an inflection point near the root.`,
  },
  {
    id: 'notes-sec-4',
    number: '19.4',
    title: 'Comparison: Bisection vs. Newton-Raphson',
    learningOutcomes: [
      'Compare convergence speed, reliability, and derivative requirements of both methods.',
      'Select the appropriate root-finding strategy for a given problem.',
    ],
    content: `| Feature | Bisection Method | Newton-Raphson Method |
| :--- | :--- | :--- |
| **Initial requirement** | Two points $a, b$ with $f(a)f(b) < 0$ | One initial guess $x_0$ |
| **Derivative needed?** | No | Yes, $f'(x)$ must exist and be non-zero |
| **Convergence rate** | Linear ($p = 1$, slow & steady) | Quadratic ($p = 2$, very fast) |
| **Reliability** | Guaranteed if $f$ continuous & bracketed | Can diverge if $f'(x_n) \\approx 0$ or poor $x_0$ |
| **Best use case** | Safe initial narrowing or non-differentiable $f$ | High-precision refinement near a root |`,
  },
];

export const MATH_CHAPTER19_WORKED_EXAMPLES: MathChapter19WorkedExample[] = [
  {
    id: 'we-19-1',
    exampleNumber: 1,
    title: 'Square Root by Bisection Method',
    problem: 'Find the approximate value of $\\sqrt{7}$ correct to 2 decimal places using the bisection method on $[2, 3]$.',
    concept: 'Bisection Method for Radicals',
    steps: [
      'Let $f(x) = x^2 - 7$. Then $f(2) = 4 - 7 = -3 < 0$ and $f(3) = 9 - 7 = 2 > 0$, so a root lies in $(2, 3)$.',
      '$$\\begin{aligned} c_0 &= \\frac{2 + 3}{2} = 2.5, & f(2.5) &= -0.75 < 0 \\implies (2.5, 3) \\\\[8pt] c_1 &= \\frac{2.5 + 3}{2} = 2.75, & f(2.75) &= 0.5625 > 0 \\implies (2.5, 2.75) \\\\[8pt] c_2 &= \\frac{2.5 + 2.75}{2} = 2.625, & f(2.625) &= -0.1094 < 0 \\implies (2.625, 2.75) \\end{aligned}$$',
      '$$\\begin{aligned} c_3 &= \\frac{2.625 + 2.75}{2} = 2.6875, & f(2.6875) &= 0.2227 > 0 \\implies (2.625, 2.6875) \\\\[8pt] c_4 &= \\frac{2.625 + 2.6875}{2} = 2.65625, & f(2.65625) &= 0.0557 > 0 \\implies (2.625, 2.65625) \\\\[8pt] c_5 &= \\frac{2.625 + 2.65625}{2} = 2.640625, & f(2.640625) &= -0.0271 < 0 \\implies (2.640625, 2.65625) \\end{aligned}$$',
      '$$\\begin{aligned} c_6 &= \\frac{2.640625 + 2.65625}{2} = 2.6484375, & f(2.6484375) &= 0.0142 > 0 \\\\[8pt] c_7 &= \\frac{2.640625 + 2.6484375}{2} = 2.64453125, & f(2.64453125) &= -0.0065 < 0 \\end{aligned}$$',
      'Since $c_6 \\approx 2.65$ and $c_7 \\approx 2.645$ bracket the root within $(2.6445, 2.6484)$, rounding to 2 decimal places gives $2.65$.',
    ],
    finalAnswer: '$$\\sqrt{7} \\approx 2.65$$',
  },
  {
    id: 'we-19-2',
    exampleNumber: 2,
    title: 'Minimum Iterations for Error Tolerance',
    problem: 'Find the minimum number of bisection iterations required to locate a root of $f(x) = 0$ in $[1, 5]$ with error less than $0.001$.',
    concept: 'Bisection Error Bound',
    steps: [
      'Here $a = 1$, $b = 5$, so the initial interval width is $b - a = 4$, and tolerance $\\varepsilon = 0.001$.',
      '$$\\begin{aligned} \\frac{b - a}{2^n} &< \\varepsilon \\\\[8pt] \\frac{4}{2^n} &< 0.001 \\\\[8pt] 2^n &> 4000 \\end{aligned}$$',
      'Taking $\\log_{10}$ on both sides: $$\\begin{aligned} n \\log_{10} 2 &> \\log_{10} 4000 \\\\[8pt] n &> \\frac{3.60206}{0.30103} \\approx 11.9658 \\end{aligned}$$',
      'Since $n$ must be an integer, $n = 12$ ($2^{12} = 4096 > 4000$).',
    ],
    finalAnswer: '$$n = 12 \\text{ iterations}$$',
  },
  {
    id: 'we-19-3',
    exampleNumber: 3,
    title: 'Square Root by Newton-Raphson Method',
    problem: 'Compute $\\sqrt{10}$ correct to 4 decimal places using the Newton-Raphson method starting with $x_0 = 3$.',
    concept: 'Newton-Raphson Iteration',
    steps: [
      'Let $f(x) = x^2 - 10$, so $f\'(x) = 2x$. The Newton-Raphson formula is $x_{n+1} = x_n - \\frac{x_n^2 - 10}{2x_n} = \\frac{1}{2}\\left(x_n + \\frac{10}{x_n}\\right)$.',
      '$$\\begin{aligned} x_0 &= 3 \\\\[8pt] x_1 &= \\frac{1}{2}\\left(3 + \\frac{10}{3}\\right) = 3.166667 \\\\[8pt] x_2 &= \\frac{1}{2}\\left(3.166667 + \\frac{10}{3.166667}\\right) = 3.162281 \\\\[8pt] x_3 &= \\frac{1}{2}\\left(3.162281 + \\frac{10}{3.162281}\\right) = 3.162278 \\end{aligned}$$',
      'Both $x_2$ and $x_3$ agree to 4 decimal places: $3.1623$.',
    ],
    finalAnswer: '$$\\sqrt{10} \\approx 3.1623$$',
  },
  {
    id: 'we-19-4',
    exampleNumber: 4,
    title: 'Cubic Equation by Newton-Raphson',
    problem: 'Find a real root of $x^3 - 5x + 1 = 0$ near $x_0 = 0.2$ correct to 4 decimal places.',
    concept: 'Newton-Raphson for Polynomials',
    steps: [
      'Let $f(x) = x^3 - 5x + 1$ and $f\'(x) = 3x^2 - 5$.',
      '$$\\begin{aligned} x_0 &= 0.2 \\\\[8pt] x_1 &= 0.2 - \\frac{0.008 - 1 + 1}{3(0.04) - 5} = 0.2 - \\frac{0.008}{-4.88} = 0.201639 \\\\[8pt] x_2 &= 0.201639 - \\frac{(0.201639)^3 - 5(0.201639) + 1}{3(0.201639)^2 - 5} = 0.201640 \\end{aligned}$$',
      'Convergence is achieved in just 2 iterations to 4 decimal places.',
    ],
    finalAnswer: '$$x \\approx 0.2016$$',
  },
  {
    id: 'we-19-5',
    exampleNumber: 5,
    title: 'Transcendental Equation by Newton-Raphson',
    problem: 'Solve $\\cos x - x = 0$ using Newton-Raphson method starting at $x_0 = 0.7$ correct to 4 decimal places.',
    concept: 'Trigonometric Root Finding',
    steps: [
      'Let $f(x) = \\cos x - x$ (with $x$ in radians), so $f\'(x) = -\\sin x - 1$.',
      '$$\\begin{aligned} x_0 &= 0.7 \\\\[8pt] x_1 &= 0.7 - \\frac{\\cos(0.7) - 0.7}{-\\sin(0.7) - 1} = 0.7 - \\frac{0.064842}{-1.644218} = 0.739436 \\\\[8pt] x_2 &= 0.739436 - \\frac{\\cos(0.739436) - 0.739436}{-\\sin(0.739436) - 1} = 0.739085 \\\\[8pt] x_3 &= 0.739085 - \\frac{0}{-1.673612} = 0.739085 \\end{aligned}$$',
    ],
    finalAnswer: '$$x \\approx 0.7391$$',
  },
  {
    id: 'we-19-6',
    exampleNumber: 6,
    title: 'Root Bracketing for Transcendental Equations',
    problem: 'Locate an interval of unit length containing a positive root of $x e^x - 2 = 0$, and find $c_0, c_1$ by bisection.',
    concept: 'Root Location & First Approximations',
    steps: [
      'Let $f(x) = x e^x - 2$.',
      '$$\\begin{aligned} f(0) &= 0 \\cdot e^0 - 2 = -2 < 0 \\\\[8pt] f(1) &= 1 \\cdot e^1 - 2 \\approx 2.7183 - 2 = 0.7183 > 0 \\end{aligned}$$',
      'Since $f(0)f(1) < 0$, a root lies in $(0, 1)$.',
      '$$\\begin{aligned} c_0 &= \\frac{0 + 1}{2} = 0.5, & f(0.5) &= 0.5 e^{0.5} - 2 \\approx -1.1756 < 0 \\implies (0.5, 1) \\\\[8pt] c_1 &= \\frac{0.5 + 1}{2} = 0.75, & f(0.75) &= 0.75 e^{0.75} - 2 \\approx -0.4122 < 0 \\end{aligned}$$',
    ],
    finalAnswer: '$$(0, 1);\\quad c_0 = 0.5,\\; c_1 = 0.75$$',
  },
];

export const MATH_CHAPTER19_EXERCISE_19_1: MathChapter19QuestionItem[] = [
  {
    id: 'ex19-1-q1a',
    exerciseNumber: '19.1',
    questionNumber: '1',
    subQuestionNumber: '(a)',
    title: 'Approximate √3 by Bisection Method',
    prompt: 'Using the bisection method, find the approximate value of $\\sqrt{3}$ correct to 2 decimal places.',
    method: 'Bisection Method on f(x) = x² - 3',
    relevantFormula: '$$c_n = \\frac{a_n + b_n}{2}, \\quad f(x) = x^2 - 3$$',
    steps: [
      'Set $f(x) = x^2 - 3$. Since $f(1) = 1 - 3 = -2 < 0$ and $f(2) = 4 - 3 = 1 > 0$, the root lies in $(1, 2)$.',
      '$$\\begin{aligned} c_0 &= \\frac{1 + 2}{2} = 1.5, & f(1.5) &= (1.5)^2 - 3 = -0.75 < 0 \\implies (1.5, 2) \\\\[8pt] c_1 &= \\frac{1.5 + 2}{2} = 1.75, & f(1.75) &= (1.75)^2 - 3 = 0.0625 > 0 \\implies (1.5, 1.75) \\\\[8pt] c_2 &= \\frac{1.5 + 1.75}{2} = 1.625, & f(1.625) &= (1.625)^2 - 3 = -0.359375 < 0 \\implies (1.625, 1.75) \\end{aligned}$$',
      '$$\\begin{aligned} c_3 &= \\frac{1.625 + 1.75}{2} = 1.6875, & f(1.6875) &= (1.6875)^2 - 3 = -0.152344 < 0 \\implies (1.6875, 1.75) \\\\[8pt] c_4 &= \\frac{1.6875 + 1.75}{2} = 1.71875, & f(1.71875) &= (1.71875)^2 - 3 = -0.045898 < 0 \\implies (1.71875, 1.75) \\\\[8pt] c_5 &= \\frac{1.71875 + 1.75}{2} = 1.734375, & f(1.734375) &= (1.734375)^2 - 3 = 0.008057 > 0 \\implies (1.71875, 1.734375) \\end{aligned}$$',
      '$$\\begin{aligned} c_6 &= \\frac{1.71875 + 1.734375}{2} = 1.7265625, & f(1.7265625) &= -0.01898 < 0 \\implies (1.7265625, 1.734375) \\\\[8pt] c_7 &= \\frac{1.7265625 + 1.734375}{2} = 1.73046875, & f(1.73046875) &= -0.00548 < 0 \\end{aligned}$$',
      'Both endpoints $1.7305$ and $1.7344$ round to $1.73$ at 2 decimal places.',
    ],
    finalAnswer: '$$\\sqrt{3} \\approx 1.73$$',
    verifiedNotes: 'Corrected source arithmetic where -2 was printed instead of -3 and c2 = 1.625 was omitted.',
    difficulty: 'easy',
  },
  {
    id: 'ex19-1-q1b',
    exerciseNumber: '19.1',
    questionNumber: '1',
    subQuestionNumber: '(b)',
    title: 'Approximate √123 by Bisection Method',
    prompt: 'Using the bisection method, find the approximate value of $\\sqrt{123}$ correct to 2 decimal places.',
    method: 'Bisection Method on f(x) = x² - 123',
    relevantFormula: '$$f(x) = x^2 - 123$$',
    steps: [
      'Since $11^2 = 121 < 123$ and $12^2 = 144 > 123$, we have $f(11) = -2 < 0$ and $f(12) = 21 > 0$, so the root lies in $(11, 12)$.',
      '$$\\begin{aligned} c_0 &= \\frac{11 + 12}{2} = 11.5, & f(11.5) &= 132.25 - 123 = 9.25 > 0 \\implies (11, 11.5) \\\\[8pt] c_1 &= \\frac{11 + 11.5}{2} = 11.25, & f(11.25) &= 126.5625 - 123 = 3.5625 > 0 \\implies (11, 11.25) \\\\[8pt] c_2 &= \\frac{11 + 11.25}{2} = 11.125, & f(11.125) &= 123.7656 - 123 = 0.7656 > 0 \\implies (11, 11.125) \\end{aligned}$$',
      '$$\\begin{aligned} c_3 &= \\frac{11 + 11.125}{2} = 11.0625, & f(11.0625) &= 122.3789 - 123 = -0.6211 < 0 \\implies (11.0625, 11.125) \\\\[8pt] c_4 &= \\frac{11.0625 + 11.125}{2} = 11.09375, & f(11.09375) &= 123.0713 - 123 = 0.0713 > 0 \\implies (11.0625, 11.09375) \\\\[8pt] c_5 &= \\frac{11.0625 + 11.09375}{2} = 11.078125, & f(11.078125) &= -0.2752 < 0 \\implies (11.078125, 11.09375) \\end{aligned}$$',
      '$$\\begin{aligned} c_6 &= \\frac{11.078125 + 11.09375}{2} = 11.0859375, & f(11.0859375) &= -0.1020 < 0 \\implies (11.0859375, 11.09375) \\\\[8pt] c_7 &= \\frac{11.0859375 + 11.09375}{2} = 11.08984375, & f(11.08984375) &= -0.0154 < 0 \\end{aligned}$$',
      'With the root bracketed in $(11.0898, 11.0938)$, rounding to 2 decimal places yields $11.09$.',
    ],
    finalAnswer: '$$\\sqrt{123} \\approx 11.09$$',
    verifiedNotes: 'Fixed source typo where c2 was written as (11+11.5)/2 instead of (11+11.25)/2 = 11.125.',
    difficulty: 'easy',
  },
  {
    id: 'ex19-1-q1c',
    exerciseNumber: '19.1',
    questionNumber: '1',
    subQuestionNumber: '(c)',
    title: 'Approximate √2 by Bisection Method',
    prompt: 'Using the bisection method, find the approximate value of $\\sqrt{2}$ correct to 2 decimal places.',
    method: 'Bisection Method on f(x) = x² - 2',
    relevantFormula: '$$f(x) = x^2 - 2$$',
    steps: [
      'Let $f(x) = x^2 - 2$. Then $f(1) = -1 < 0$ and $f(2) = 2 > 0$, so the root lies in $(1, 2)$.',
      '$$\\begin{aligned} c_0 &= \\frac{1 + 2}{2} = 1.5, & f(1.5) &= 0.25 > 0 \\implies (1, 1.5) \\\\[8pt] c_1 &= \\frac{1 + 1.5}{2} = 1.25, & f(1.25) &= -0.4375 < 0 \\implies (1.25, 1.5) \\\\[8pt] c_2 &= \\frac{1.25 + 1.5}{2} = 1.375, & f(1.375) &= -0.109375 < 0 \\implies (1.375, 1.5) \\end{aligned}$$',
      '$$\\begin{aligned} c_3 &= \\frac{1.375 + 1.5}{2} = 1.4375, & f(1.4375) &= 0.066406 > 0 \\implies (1.375, 1.4375) \\\\[8pt] c_4 &= \\frac{1.375 + 1.4375}{2} = 1.40625, & f(1.40625) &= -0.022461 < 0 \\implies (1.40625, 1.4375) \\\\[8pt] c_5 &= \\frac{1.40625 + 1.4375}{2} = 1.421875, & f(1.421875) &= 0.021729 > 0 \\implies (1.40625, 1.421875) \\end{aligned}$$',
      '$$\\begin{aligned} c_6 &= \\frac{1.40625 + 1.421875}{2} = 1.4140625, & f(1.4140625) &= -0.000427 < 0 \\end{aligned}$$',
      'Rounding $1.4141$ to 2 decimal places gives $1.41$.',
    ],
    finalAnswer: '$$\\sqrt{2} \\approx 1.41$$',
    verifiedNotes: 'Corrected sign of f(1.40625) < 0 and value f(1.421875) = 0.021729.',
    difficulty: 'easy',
  },
  {
    id: 'ex19-1-q1d',
    exerciseNumber: '19.1',
    questionNumber: '1',
    subQuestionNumber: '(d)',
    title: 'Approximate √5 by Bisection Method',
    prompt: 'Using the bisection method, find the approximate value of $\\sqrt{5}$ correct to 2 decimal places.',
    method: 'Bisection Method on f(x) = x² - 5',
    relevantFormula: '$$f(x) = x^2 - 5$$',
    steps: [
      'Let $f(x) = x^2 - 5$. Since $f(2) = -1 < 0$ and $f(3) = 4 > 0$, the root lies in $(2, 3)$.',
      '$$\\begin{aligned} c_0 &= 2.5, & f(2.5) &= 1.25 > 0 \\implies (2, 2.5) \\\\[8pt] c_1 &= 2.25, & f(2.25) &= 0.0625 > 0 \\implies (2, 2.25) \\\\[8pt] c_2 &= 2.125, & f(2.125) &= -0.484375 < 0 \\implies (2.125, 2.25) \\end{aligned}$$',
      '$$\\begin{aligned} c_3 &= 2.1875, & f(2.1875) &= -0.214844 < 0 \\implies (2.1875, 2.25) \\\\[8pt] c_4 &= 2.21875, & f(2.21875) &= -0.077148 < 0 \\implies (2.21875, 2.25) \\\\[8pt] c_5 &= 2.234375, & f(2.234375) &= -0.007568 < 0 \\implies (2.234375, 2.25) \\end{aligned}$$',
      '$$\\begin{aligned} c_6 &= 2.2421875, & f(2.2421875) &= 0.027405 > 0 \\implies (2.234375, 2.2421875) \\\\[8pt] c_7 &= 2.23828125, & f(2.23828125) &= 0.009903 > 0 \\implies (2.234375, 2.23828125) \\\\[8pt] c_8 &= 2.236328125 \\end{aligned}$$',
      'The root lies in $(2.2344, 2.2383)$, so to 2 decimal places $\\sqrt{5} \\approx 2.24$.',
    ],
    finalAnswer: '$$\\sqrt{5} \\approx 2.24$$',
    difficulty: 'easy',
  },
  {
    id: 'ex19-1-q2a',
    exerciseNumber: '19.1',
    questionNumber: '2',
    subQuestionNumber: '(a)',
    title: 'Root of x² - 4x + 2 = 0 in (0, 1)',
    prompt: 'Find a root of the equation $x^2 - 4x + 2 = 0$ in $(0, 1)$ correct to 3 decimal places using the bisection method.',
    method: 'Bisection Method on (0, 1)',
    relevantFormula: '$$f(x) = x^2 - 4x + 2$$',
    steps: [
      'Check endpoints: $f(0) = 2 > 0$ and $f(1) = 1 - 4 + 2 = -1 < 0$. So $f(0)f(1) < 0$.',
      '$$\\begin{aligned} c_0 &= 0.5, & f(0.5) &= 0.25 > 0 \\implies (0.5, 1) \\\\[8pt] c_1 &= 0.75, & f(0.75) &= -0.4375 < 0 \\implies (0.5, 0.75) \\\\[8pt] c_2 &= 0.625, & f(0.625) &= -0.109375 < 0 \\implies (0.5, 0.625) \\\\[8pt] c_3 &= 0.5625, & f(0.5625) &= 0.066406 > 0 \\implies (0.5625, 0.625) \\\\[8pt] c_4 &= 0.59375, & f(0.59375) &= -0.022461 < 0 \\implies (0.5625, 0.59375) \\end{aligned}$$',
      '$$\\begin{aligned} c_5 &= 0.578125, & f(0.578125) &= 0.021729 > 0 \\implies (0.578125, 0.59375) \\\\[8pt] c_6 &= 0.5859375, & f(0.5859375) &= -0.000427 < 0 \\implies (0.578125, 0.5859375) \\\\[8pt] c_7 &= 0.58203125, & f(0.58203125) &= 0.010635 > 0 \\implies (0.58203125, 0.5859375) \\end{aligned}$$',
      '$$\\begin{aligned} c_8 &= 0.583984375, & f(0.583984375) &= 0.005100 > 0 \\implies (0.583984375, 0.5859375) \\\\[8pt] c_9 &= 0.5849609375, & f(0.5849609375) &= 0.002336 > 0 \\implies (0.5849609375, 0.5859375) \\\\[8pt] c_{10} &= 0.58544921875, & f(0.58544921875) &= 0.000954 > 0 \\implies (0.5854492, 0.5859375) \\end{aligned}$$',
      'Exact root is $2 - \\sqrt{2} \\approx 0.585786$, which rounds to $0.586$ to 3 decimal places.',
    ],
    finalAnswer: '$$x \\approx 0.586$$',
    difficulty: 'medium',
  },
  {
    id: 'ex19-1-q2b',
    exerciseNumber: '19.1',
    questionNumber: '2',
    subQuestionNumber: '(b)',
    title: 'Root of 2x² - x - 5 = 0 in (1, 2)',
    prompt: 'Find a root of $2x^2 - x - 5 = 0$ in $(1, 2)$ correct to 4 decimal places using the bisection method.',
    method: 'Bisection Method on (1, 2)',
    relevantFormula: '$$f(x) = 2x^2 - x - 5$$',
    steps: [
      'Check endpoints: $f(1) = 2 - 1 - 5 = -4 < 0$ and $f(2) = 8 - 2 - 5 = 1 > 0$.',
      '$$\\begin{aligned} c_0 &= 1.5, & f(1.5) &= -2.0 < 0 \\implies (1.5, 2) \\\\[8pt] c_1 &= 1.75, & f(1.75) &= -0.625 < 0 \\implies (1.75, 2) \\\\[8pt] c_2 &= 1.875, & f(1.875) &= 0.15625 > 0 \\implies (1.75, 1.875) \\\\[8pt] c_3 &= 1.8125, & f(1.8125) &= -0.2421875 < 0 \\implies (1.8125, 1.875) \\\\[8pt] c_4 &= 1.84375, & f(1.84375) &= -0.0449219 < 0 \\implies (1.84375, 1.875) \\end{aligned}$$',
      'Continuing bisection to achieve 4-decimal-place accuracy ($\\frac{1}{2^{n+1}} < 0.00005$):',
      '$$\\begin{aligned} c_5 &= 1.859375 \\; (+), & c_6 &= 1.8515625 \\; (+), & c_7 &= 1.84765625 \\; (-) \\\\[8pt] c_8 &= 1.84960938 \\; (-), & c_9 &= 1.85058594 \\; (-), & c_{10} &= 1.85107422 \\; (+) \\\\[8pt] c_{11} &= 1.85083008 \\; (+), & c_{12} &= 1.85070801 \\; (-), & c_{13} &= 1.85076904 \\; (-0.000077) \\end{aligned}$$',
      'The true root is $\\frac{1 + \\sqrt{41}}{4} \\approx 1.850781$, so to 4 decimal places $x \\approx 1.8508$.',
    ],
    finalAnswer: '$$x \\approx 1.8508$$',
    verifiedNotes: 'Source stopped prematurely at c4 = 1.84375 with f(c4) miscalculated; full iterations yield 1.8508.',
    difficulty: 'medium',
  },
  {
    id: 'ex19-1-q2c',
    exerciseNumber: '19.1',
    questionNumber: '2',
    subQuestionNumber: '(c)',
    title: 'Root of x³ - 4x - 9 = 0 in (2, 3)',
    prompt: 'Find a real root of $x^3 - 4x - 9 = 0$ in $(2, 3)$ correct to 3 decimal places using the bisection method.',
    method: 'Bisection Method on (2, 3)',
    relevantFormula: '$$f(x) = x^3 - 4x - 9$$',
    steps: [
      'Check endpoints: $f(2) = 8 - 8 - 9 = -9 < 0$ and $f(3) = 27 - 12 - 9 = 6 > 0$.',
      '$$\\begin{aligned} c_0 &= 2.5, & f(2.5) &= -3.375 < 0 \\implies (2.5, 3) \\\\[8pt] c_1 &= 2.75, & f(2.75) &= 0.796875 > 0 \\implies (2.5, 2.75) \\\\[8pt] c_2 &= 2.625, & f(2.625) &= -1.412109 < 0 \\implies (2.625, 2.75) \\\\[8pt] c_3 &= 2.6875, & f(2.6875) &= -0.339111 < 0 \\implies (2.6875, 2.75) \\\\[8pt] c_4 &= 2.71875, & f(2.71875) &= 0.220917 > 0 \\implies (2.6875, 2.71875) \\end{aligned}$$',
      '$$\\begin{aligned} c_5 &= 2.703125 \\; (-0.06108), & c_6 &= 2.7109375 \\; (+0.07942) \\\\[8pt] c_7 &= 2.70703125 \\; (+0.00905), & c_8 &= 2.70507813 \\; (-0.02604) \\\\[8pt] c_9 &= 2.70605469 \\; (-0.00851), & c_{10} &= 2.70654297 \\; (+0.00027) \\end{aligned}$$',
      'Since $f(2.70654) \\approx 0.00027$, the root to 3 decimal places is $2.707$.',
    ],
    finalAnswer: '$$x \\approx 2.707$$',
    difficulty: 'medium',
  },
  {
    id: 'ex19-1-q2d',
    exerciseNumber: '19.1',
    questionNumber: '2',
    subQuestionNumber: '(d)',
    title: 'Root of x³ - x - 4 = 0 in (1, 2)',
    prompt: 'Find a real root of $x^3 - x - 4 = 0$ in $(1, 2)$ correct to 3 decimal places using the bisection method.',
    method: 'Bisection Method on (1, 2)',
    relevantFormula: '$$f(x) = x^3 - x - 4$$',
    steps: [
      'Check endpoints: $f(1) = 1 - 1 - 4 = -4 < 0$ and $f(2) = 8 - 2 - 4 = 2 > 0$.',
      '$$\\begin{aligned} c_0 &= 1.5, & f(1.5) &= -2.125 < 0 \\implies (1.5, 2) \\\\[8pt] c_1 &= 1.75, & f(1.75) &= -0.390625 < 0 \\implies (1.75, 2) \\\\[8pt] c_2 &= 1.875, & f(1.875) &= 0.716797 > 0 \\implies (1.75, 1.875) \\\\[8pt] c_3 &= 1.8125, & f(1.8125) &= 0.141846 > 0 \\implies (1.75, 1.8125) \\\\[8pt] c_4 &= 1.78125, & f(1.78125) &= -0.129608 < 0 \\implies (1.78125, 1.8125) \\end{aligned}$$',
      '$$\\begin{aligned} c_5 &= 1.796875, & f(1.796875) &= +0.004803 > 0 \\implies (1.78125, 1.796875) \\\\[8pt] c_6 &= 1.7890625, & f(1.7890625) &= -0.062730 < 0 \\implies (1.7890625, 1.796875) \\\\[8pt] c_7 &= 1.79296875 \\; (-0.02905), & c_8 &= 1.79492188 \\; (-0.01214) \\\\[8pt] c_9 &= 1.79589844 \\; (-0.00368), & c_{10} &= 1.79638672 \\; (+0.00056) \\end{aligned}$$',
      'The root is $1.79632\\dots$, which rounds to $1.796$ at 3 decimal places.',
    ],
    finalAnswer: '$$x \\approx 1.796$$',
    verifiedNotes: 'Corrected sign of f(1.796875) = +0.004803 > 0.',
    difficulty: 'medium',
  },
  {
    id: 'ex19-1-q2e',
    exerciseNumber: '19.1',
    questionNumber: '2',
    subQuestionNumber: '(e)',
    title: 'Root of x log₁₀ x - 1.2 = 0 in (2, 3)',
    prompt: 'Find a root of $x \\log_{10} x - 1.2 = 0$ in $(2, 3)$ correct to 3 decimal places using the bisection method.',
    method: 'Bisection Method on (2, 3)',
    relevantFormula: '$$f(x) = x \\log_{10} x - 1.2$$',
    steps: [
      'Check endpoints: $f(2) = 2 \\log_{10} 2 - 1.2 \\approx -0.5979 < 0$ and $f(3) = 3 \\log_{10} 3 - 1.2 \\approx 0.2314 > 0$.',
      '$$\\begin{aligned} c_0 &= 2.5, & f(2.5) &= -0.20515 < 0 \\implies (2.5, 3) \\\\[8pt] c_1 &= 2.75, & f(2.75) &= 0.00816 > 0 \\implies (2.5, 2.75) \\\\[8pt] c_2 &= 2.625, & f(2.625) &= -0.09979 < 0 \\implies (2.625, 2.75) \\\\[8pt] c_3 &= 2.6875, & f(2.6875) &= -0.04613 < 0 \\implies (2.6875, 2.75) \\\\[8pt] c_4 &= 2.71875, & f(2.71875) &= -0.01906 < 0 \\implies (2.71875, 2.75) \\end{aligned}$$',
      '$$\\begin{aligned} c_5 &= 2.734375 \\; (-0.00547), & c_6 &= 2.7421875 \\; (+0.00134) \\\\[8pt] c_7 &= 2.73828125 \\; (-0.00206), & c_8 &= 2.74023438 \\; (-0.00036) \\\\[8pt] c_9 &= 2.74121094 \\; (+0.00049), & c_{10} &= 2.74072266 \\; (+0.00007) \\end{aligned}$$',
      'The root lies in $(2.74023, 2.74072)$, giving $x \\approx 2.741$ to 3 decimal places.',
    ],
    finalAnswer: '$$x \\approx 2.741$$',
    difficulty: 'medium',
  },
  {
    id: 'ex19-1-q2f',
    exerciseNumber: '19.1',
    questionNumber: '2',
    subQuestionNumber: '(f)',
    title: 'Root of 3x - 2ˣ = 0 in (0, 1)',
    prompt: 'Find a root of $3x - 2^x = 0$ in $(0, 1)$ correct to 3 decimal places using the bisection method.',
    method: 'Bisection Method on (0, 1)',
    relevantFormula: '$$f(x) = 3x - 2^x$$',
    steps: [
      'Check endpoints: $f(0) = 0 - 1 = -1 < 0$ and $f(1) = 3 - 2 = 1 > 0$.',
      '$$\\begin{aligned} c_0 &= 0.5, & f(0.5) &= 1.5 - \\sqrt{2} = 0.08579 > 0 \\implies (0, 0.5) \\\\[8pt] c_1 &= 0.25, & f(0.25) &= 0.75 - 2^{0.25} = -0.43921 < 0 \\implies (0.25, 0.5) \\\\[8pt] c_2 &= 0.375, & f(0.375) &= 1.125 - 2^{0.375} = -0.17184 < 0 \\implies (0.375, 0.5) \\\\[8pt] c_3 &= 0.4375, & f(0.4375) &= 1.3125 - 2^{0.4375} = -0.04191 < 0 \\implies (0.4375, 0.5) \\\\[8pt] c_4 &= 0.46875, & f(0.46875) &= 1.40625 - 2^{0.46875} = +0.02234 > 0 \\implies (0.4375, 0.46875) \\end{aligned}$$',
      '$$\\begin{aligned} c_5 &= 0.453125 \\; (-0.00968), & c_6 &= 0.4609375 \\; (+0.00635) \\\\[8pt] c_7 &= 0.45703125 \\; (-0.00166), & c_8 &= 0.45898438 \\; (+0.00235) \\\\[8pt] c_9 &= 0.45800781 \\; (+0.00035), & c_{10} &= 0.45751953 \\; (-0.00066) \\end{aligned}$$',
      'The root lies in $(0.45752, 0.45801)$, so to 3 decimal places $x \\approx 0.458$.',
    ],
    finalAnswer: '$$x \\approx 0.458$$',
    verifiedNotes: 'Corrected sign of f(0.46875) = +0.02234 > 0 (source printed negative).',
    difficulty: 'medium',
  },
  {
    id: 'ex19-1-q3a',
    exerciseNumber: '19.1',
    questionNumber: '3',
    subQuestionNumber: '(a)',
    title: 'Root Interval & First Approximations of x³ + 2x - 1 = 0',
    prompt: 'Find an interval of unit length containing a root of $x^3 + 2x - 1 = 0$ and compute the first two bisection approximations $c_0$ and $c_1$.',
    method: 'Intermediate Value Theorem & Bisection',
    relevantFormula: '$$f(x) = x^3 + 2x - 1$$',
    steps: [
      'Evaluate at integers: $f(0) = -1 < 0$ and $f(1) = 1 + 2 - 1 = 2 > 0$.',
      'Since $f(0) \\cdot f(1) < 0$, a root lies in the unit interval $(0, 1)$.',
      '$$\\begin{aligned} c_0 &= \\frac{0 + 1}{2} = 0.5, & f(0.5) &= 0.125 + 1 - 1 = 0.125 > 0 \\implies (0, 0.5) \\\\[8pt] c_1 &= \\frac{0 + 0.5}{2} = 0.25, & f(0.25) &= 0.015625 + 0.5 - 1 = -0.484375 < 0 \\implies (0.25, 0.5) \\end{aligned}$$',
    ],
    finalAnswer: '$$\\text{Interval: } (0, 1);\\quad c_0 = 0.5,\\; c_1 = 0.25$$',
    difficulty: 'easy',
  },
  {
    id: 'ex19-1-q3b',
    exerciseNumber: '19.1',
    questionNumber: '3',
    subQuestionNumber: '(b)',
    title: 'Root Interval & First Approximations of x³ - 3x + 1 = 0',
    prompt: 'Find a unit interval containing a positive root of $x^3 - 3x + 1 = 0$ and compute the first two bisection approximations.',
    method: 'Intermediate Value Theorem & Bisection',
    relevantFormula: '$$f(x) = x^3 - 3x + 1$$',
    steps: [
      'Test positive integers: $f(0) = 1 > 0$, $f(1) = 1 - 3 + 1 = -1 < 0$, $f(2) = 8 - 6 + 1 = 3 > 0$.',
      'Thus there is a root in $(0, 1)$ and another positive root in $(1, 2)$. Taking $(1, 2)$:',
      '$$\\begin{aligned} c_0 &= \\frac{1 + 2}{2} = 1.5, & f(1.5) &= 3.375 - 4.5 + 1 = -0.125 < 0 \\implies (1.5, 2) \\\\[8pt] c_1 &= \\frac{1.5 + 2}{2} = 1.75, & f(1.75) &= 5.359375 - 5.25 + 1 = 1.109375 > 0 \\end{aligned}$$',
      'Similarly, on $(0, 1)$: $c_0 = 0.5$ ($f(0.5) = -0.375 < 0 \\implies (0, 0.5)$) and $c_1 = 0.25$.',
    ],
    finalAnswer: '$$\\text{On } (1, 2): c_0 = 1.5,\\; c_1 = 1.75 \\quad (\\text{or on } (0, 1): c_0 = 0.5,\\; c_1 = 0.25)$$',
    verifiedNotes: 'Clarified that f(0)f(1)<0 and f(1)f(2)<0; corrected interval notation for c1.',
    difficulty: 'easy',
  },
  {
    id: 'ex19-1-q3c',
    exerciseNumber: '19.1',
    questionNumber: '3',
    subQuestionNumber: '(c)',
    title: 'Root Interval & First Approximations of x tan x - 1 = 0',
    prompt: 'Locate a positive root of $x \\tan x - 1 = 0$ in $(0, 1)$ and find the first two bisection approximations.',
    method: 'Intermediate Value Theorem & Bisection (Radians)',
    relevantFormula: '$$f(x) = x \\tan x - 1$$',
    steps: [
      'In radians, $f(0) = 0 - 1 = -1 < 0$ and $f(1) = 1 \\cdot \\tan(1) - 1 \\approx 1.5574 - 1 = 0.5574 > 0$.',
      'Since $f$ is continuous on $[0, 1]$ (as $\\frac{\\pi}{2} \\approx 1.5708 > 1$) and $f(0)f(1) < 0$, a root lies in $(0, 1)$.',
      '$$\\begin{aligned} c_0 &= \\frac{0 + 1}{2} = 0.5, & f(0.5) &= 0.5 \\tan(0.5) - 1 \\approx -0.7268 < 0 \\implies (0.5, 1) \\\\[8pt] c_1 &= \\frac{0.5 + 1}{2} = 0.75, & f(0.75) &= 0.75 \\tan(0.75) - 1 \\approx -0.3013 < 0 \\implies (0.75, 1) \\end{aligned}$$',
    ],
    finalAnswer: '$$\\text{Interval: } (0, 1);\\quad c_0 = 0.5,\\; c_1 = 0.75$$',
    difficulty: 'medium',
  },
  {
    id: 'ex19-1-q4a',
    exerciseNumber: '19.1',
    questionNumber: '4',
    subQuestionNumber: '(a)',
    title: 'Iterations Needed for [1, 2] with ε = 10⁻³',
    prompt: 'How many iterations of the bisection method are needed to find a root in $[1, 2]$ with error less than $\\varepsilon = 10^{-3}$?',
    method: 'Bisection Error Bound Formula',
    relevantFormula: '$$\\frac{b - a}{2^n} < \\varepsilon$$',
    steps: [
      'Given $a = 1$, $b = 2$, and $\\varepsilon = 10^{-3} = 0.001$.',
      '$$\\begin{aligned} \\frac{2 - 1}{2^n} &< 10^{-3} \\\\[8pt] 2^n &> 1000 \\\\[8pt] n &> \\frac{\\ln 1000}{\\ln 2} \\approx 9.9658 \\end{aligned}$$',
      'Since $n$ is an integer, $n = 10$ ($2^{10} = 1024 > 1000$).',
    ],
    finalAnswer: '$$n = 10 \\text{ iterations}$$',
    difficulty: 'easy',
  },
  {
    id: 'ex19-1-q4b',
    exerciseNumber: '19.1',
    questionNumber: '4',
    subQuestionNumber: '(b)',
    title: 'Iterations Needed for [0, 8] with ε = 0.25',
    prompt: 'How many bisection iterations are needed on $[0, 8]$ so that the interval width (or error bound) is less than $0.25$?',
    method: 'Bisection Error Bound Formula',
    relevantFormula: '$$\\frac{b - a}{2^n} < \\varepsilon$$',
    steps: [
      'Given $a = 0$, $b = 8$, and $\\varepsilon = 0.25 = \\frac{1}{4}$.',
      '$$\\begin{aligned} \\frac{8 - 0}{2^n} &< 0.25 \\\\[8pt] 2^n &> \\frac{8}{0.25} = 32 \\\\[8pt] 2^n &> 2^5 \\implies n > 5 \\end{aligned}$$',
      'For strict inequality ($< 0.25$), $n = 6$ iterations are required (after $5$ iterations, $\\frac{8}{2^5} = 0.25 \\le 0.25$).',
    ],
    finalAnswer: '$$n = 6 \\text{ iterations (for } < 0.25\\text{; or } 5 \\text{ for } \\le 0.25\\text{)}$$',
    verifiedNotes: 'Clarified strict < 0.25 (n=6) vs <= 0.25 (n=5).',
    difficulty: 'easy',
  },
  {
    id: 'ex19-1-q4c',
    exerciseNumber: '19.1',
    questionNumber: '4',
    subQuestionNumber: '(c)',
    title: 'Iterations Needed for [1, 2] with ε = 0.0005',
    prompt: 'Find the minimum number of bisection iterations required on $[1, 2]$ to achieve an error less than $0.0005$.',
    method: 'Bisection Error Bound Formula',
    relevantFormula: '$$\\frac{b - a}{2^n} < 0.0005$$',
    steps: [
      'Given $a = 1$, $b = 2$, and $\\varepsilon = 0.0005 = 5 \\times 10^{-4}$.',
      '$$\\begin{aligned} \\frac{2 - 1}{2^n} &< 0.0005 \\\\[8pt] 2^n &> 2000 \\\\[8pt] n &> \\frac{\\ln 2000}{\\ln 2} \\approx 10.9658 \\end{aligned}$$',
      'Thus $n = 11$ iterations ($2^{11} = 2048 > 2000$).',
    ],
    finalAnswer: '$$n = 11 \\text{ iterations}$$',
    difficulty: 'easy',
  },
  {
    id: 'ex19-1-q5a',
    exerciseNumber: '19.1',
    questionNumber: '5',
    subQuestionNumber: '(a)',
    title: 'Root of x³ - 2x - 5 = 0 in (2, 3)',
    prompt: 'Find a real root of $x^3 - 2x - 5 = 0$ in $(2, 3)$ correct to 3 decimal places using the bisection method.',
    method: 'Bisection Method on (2, 3)',
    relevantFormula: '$$f(x) = x^3 - 2x - 5$$',
    steps: [
      'Check endpoints: $f(2) = 8 - 4 - 5 = -1 < 0$ and $f(3) = 27 - 6 - 5 = 16 > 0$.',
      '$$\\begin{aligned} c_0 &= 2.5, & f(2.5) &= 5.625 > 0 \\implies (2, 2.5) \\\\[8pt] c_1 &= 2.25, & f(2.25) &= 1.8906 > 0 \\implies (2, 2.25) \\\\[8pt] c_2 &= 2.125, & f(2.125) &= 0.3457 > 0 \\implies (2, 2.125) \\\\[8pt] c_3 &= 2.0625, & f(2.0625) &= -0.3513 < 0 \\implies (2.0625, 2.125) \\\\[8pt] c_4 &= 2.09375, & f(2.09375) &= -0.0089 < 0 \\implies (2.09375, 2.125) \\end{aligned}$$',
      '$$\\begin{aligned} c_5 &= 2.109375 \\; (+0.1668), & c_6 &= 2.1015625 \\; (+0.0786) \\\\[8pt] c_7 &= 2.09765625 \\; (+0.0347), & c_8 &= 2.09570313 \\; (+0.0129) \\\\[8pt] c_9 &= 2.09472656 \\; (+0.00195), & c_{10} &= 2.09423828 \\; (-0.00350) \\end{aligned}$$',
      'The root lies in $(2.09424, 2.09473)$, so to 3 decimal places $x \\approx 2.095$ (exact $2.09455$).',
    ],
    finalAnswer: '$$x \\approx 2.095$$',
    difficulty: 'medium',
  },
  {
    id: 'ex19-1-q5b',
    exerciseNumber: '19.1',
    questionNumber: '5',
    subQuestionNumber: '(b)',
    title: 'Root of xeˣ - 1 = 0 in (0, 1)',
    prompt: 'Find a root of $x e^x - 1 = 0$ in $(0, 1)$ correct to 3 decimal places using the bisection method.',
    method: 'Bisection Method on (0, 1)',
    relevantFormula: '$$f(x) = x e^x - 1$$',
    steps: [
      'Check endpoints: $f(0) = -1 < 0$ and $f(1) = e - 1 \\approx 1.7183 > 0$.',
      '$$\\begin{aligned} c_0 &= 0.5, & f(0.5) &= 0.5 e^{0.5} - 1 = -0.1756 < 0 \\implies (0.5, 1) \\\\[8pt] c_1 &= 0.75, & f(0.75) &= 0.75 e^{0.75} - 1 = 0.5878 > 0 \\implies (0.5, 0.75) \\\\[8pt] c_2 &= 0.625, & f(0.625) &= 0.1677 > 0 \\implies (0.5, 0.625) \\\\[8pt] c_3 &= 0.5625, & f(0.5625) &= -0.0122 < 0 \\implies (0.5625, 0.625) \\\\[8pt] c_4 &= 0.59375, & f(0.59375) &= 0.0755 > 0 \\implies (0.5625, 0.59375) \\end{aligned}$$',
      '$$\\begin{aligned} c_5 &= 0.578125 \\; (+0.0311), & c_6 &= 0.5703125 \\; (+0.0093) \\\\[8pt] c_7 &= 0.56640625 \\; (-0.0015), & c_8 &= 0.56835938 \\; (+0.0039) \\\\[8pt] c_9 &= 0.56738281 \\; (+0.00066), & c_{10} &= 0.56689453 \\; (-0.00069) \\end{aligned}$$',
      'The root lies in $(0.56689, 0.56738)$, giving $x \\approx 0.567$ to 3 decimal places.',
    ],
    finalAnswer: '$$x \\approx 0.567$$',
    difficulty: 'medium',
  },
  {
    id: 'ex19-1-q6a',
    exerciseNumber: '19.1',
    questionNumber: '6',
    subQuestionNumber: '(a)',
    title: 'Root of x³ - 9x + 1 = 0 in (2, 3)',
    prompt: 'Find a root of $x^3 - 9x + 1 = 0$ in $(2, 3)$ correct to 3 decimal places using the bisection method.',
    method: 'Bisection Method on (2, 3)',
    relevantFormula: '$$f(x) = x^3 - 9x + 1$$',
    steps: [
      'Check endpoints: $f(2) = 8 - 18 + 1 = -9 < 0$ and $f(3) = 27 - 27 + 1 = 1 > 0$.',
      '$$\\begin{aligned} c_0 &= 2.5, & f(2.5) &= -5.875 < 0 \\implies (2.5, 3) \\\\[8pt] c_1 &= 2.75, & f(2.75) &= -2.9531 < 0 \\implies (2.75, 3) \\\\[8pt] c_2 &= 2.875, & f(2.875) &= -1.1113 < 0 \\implies (2.875, 3) \\\\[8pt] c_3 &= 2.9375, & f(2.9375) &= -0.0901 < 0 \\implies (2.9375, 3) \\\\[8pt] c_4 &= 2.96875, & f(2.96875) &= 0.4460 > 0 \\implies (2.9375, 2.96875) \\end{aligned}$$',
      '$$\\begin{aligned} c_5 &= 2.953125 \\; (+0.1757), & c_6 &= 2.9453125 \\; (+0.0422) \\\\[8pt] c_7 &= 2.94140625 \\; (-0.0241), & c_8 &= 2.94335938 \\; (+0.0090) \\\\[8pt] c_9 &= 2.94238281 \\; (-0.0074), & c_{10} &= 2.94287109 \\; (+0.00087) \\end{aligned}$$',
      'The root lies in $(2.94238, 2.94287)$, rounding to $2.943$ at 3 decimal places.',
    ],
    finalAnswer: '$$x \\approx 2.943$$',
    difficulty: 'hard',
  },
  {
    id: 'ex19-1-q6b',
    exerciseNumber: '19.1',
    questionNumber: '6',
    subQuestionNumber: '(b)',
    title: 'Root of cos x - xeˣ = 0 in (0, 1)',
    prompt: 'Find a root of $\\cos x - x e^x = 0$ in $(0, 1)$ correct to 3 decimal places using the bisection method.',
    method: 'Bisection Method on (0, 1) (Radians)',
    relevantFormula: '$$f(x) = \\cos x - x e^x$$',
    steps: [
      'Check endpoints: $f(0) = 1 - 0 = 1 > 0$ and $f(1) = \\cos 1 - e \\approx 0.5403 - 2.7183 = -2.1780 < 0$.',
      '$$\\begin{aligned} c_0 &= 0.5, & f(0.5) &= 0.05322 > 0 \\implies (0.5, 1) \\\\[8pt] c_1 &= 0.75, & f(0.75) &= -0.85606 < 0 \\implies (0.5, 0.75) \\\\[8pt] c_2 &= 0.625, & f(0.625) &= -0.35669 < 0 \\implies (0.5, 0.625) \\\\[8pt] c_3 &= 0.5625, & f(0.5625) &= -0.14114 < 0 \\implies (0.5, 0.5625) \\\\[8pt] c_4 &= 0.53125, & f(0.53125) &= -0.04148 < 0 \\implies (0.5, 0.53125) \\end{aligned}$$',
      '$$\\begin{aligned} c_5 &= 0.515625 \\; (+0.00646), & c_6 &= 0.5234375 \\; (-0.01736) \\\\[8pt] c_7 &= 0.51953125 \\; (-0.00541), & c_8 &= 0.51757813 \\; (+0.00053) \\\\[8pt] c_9 &= 0.51855469 \\; (-0.00243), & c_{10} &= 0.51806641 \\; (-0.00094) \\end{aligned}$$',
      'The root lies in $(0.51758, 0.51807)$, so to 3 decimal places $x \\approx 0.518$.',
    ],
    finalAnswer: '$$x \\approx 0.518$$',
    difficulty: 'hard',
  },
];

export const MATH_CHAPTER19_EXERCISE_19_2: MathChapter19QuestionItem[] = [
  {
    id: 'ex19-2-q1a',
    exerciseNumber: '19.2',
    questionNumber: '1',
    subQuestionNumber: '(a)',
    title: 'Approximate √3 by Newton-Raphson',
    prompt: 'Using the Newton-Raphson method, find $\\sqrt{3}$ correct to 4 decimal places starting with $x_0 = 1.7$.',
    method: 'Newton-Raphson Iteration',
    relevantFormula: '$$x_{n+1} = \\frac{1}{2}\\left(x_n + \\frac{3}{x_n}\\right)$$',
    steps: [
      'Let $f(x) = x^2 - 3$ so $f\'(x) = 2x$.',
      '$$\\begin{aligned} x_0 &= 1.7 \\\\[8pt] x_1 &= \\frac{1}{2}\\left(1.7 + \\frac{3}{1.7}\\right) = 1.7323529 \\\\[8pt] x_2 &= \\frac{1}{2}\\left(1.7323529 + \\frac{3}{1.7323529}\\right) = 1.7320508 \\\\[8pt] x_3 &= \\frac{1}{2}\\left(1.7320508 + \\frac{3}{1.7320508}\\right) = 1.7320508 \\end{aligned}$$',
      'Thus $x_2$ and $x_3$ match to 7 decimal places.',
    ],
    finalAnswer: '$$\\sqrt{3} \\approx 1.7321$$',
    verifiedNotes: 'Corrected source header typo that wrote f(x) = x^2 - 5 instead of x^2 - 3.',
    difficulty: 'easy',
  },
  {
    id: 'ex19-2-q1b',
    exerciseNumber: '19.2',
    questionNumber: '1',
    subQuestionNumber: '(b)',
    title: 'Approximate √4.5 by Newton-Raphson',
    prompt: 'Using the Newton-Raphson method, find $\\sqrt{4.5}$ correct to 4 decimal places starting with $x_0 = 2$.',
    method: 'Newton-Raphson Iteration',
    relevantFormula: '$$x_{n+1} = \\frac{1}{2}\\left(x_n + \\frac{4.5}{x_n}\\right)$$',
    steps: [
      'Let $f(x) = x^2 - 4.5$, $f\'(x) = 2x$.',
      '$$\\begin{aligned} x_0 &= 2 \\\\[8pt] x_1 &= \\frac{1}{2}\\left(2 + \\frac{4.5}{2}\\right) = 2.125 \\\\[8pt] x_2 &= \\frac{1}{2}\\left(2.125 + \\frac{4.5}{2.125}\\right) = 2.1213235 \\\\[8pt] x_3 &= \\frac{1}{2}\\left(2.1213235 + \\frac{4.5}{2.1213235}\\right) = 2.1213203 \\end{aligned}$$',
    ],
    finalAnswer: '$$\\sqrt{4.5} \\approx 2.1213$$',
    verifiedNotes: 'Verified exact x3 = 2.1213203 (source printed 2.1214088).',
    difficulty: 'easy',
  },
  {
    id: 'ex19-2-q1c',
    exerciseNumber: '19.2',
    questionNumber: '1',
    subQuestionNumber: '(c)',
    title: 'Approximate √11 by Newton-Raphson',
    prompt: 'Using the Newton-Raphson method, find $\\sqrt{11}$ correct to 4 decimal places starting with $x_0 = 3$.',
    method: 'Newton-Raphson Iteration',
    relevantFormula: '$$x_{n+1} = \\frac{1}{2}\\left(x_n + \\frac{11}{x_n}\\right)$$',
    steps: [
      'Let $f(x) = x^2 - 11$, $f\'(x) = 2x$.',
      '$$\\begin{aligned} x_0 &= 3 \\\\[8pt] x_1 &= \\frac{1}{2}\\left(3 + \\frac{11}{3}\\right) = 3.3333333 \\\\[8pt] x_2 &= \\frac{1}{2}\\left(3.3333333 + \\frac{11}{3.3333333}\\right) = 3.3166667 \\\\[8pt] x_3 &= \\frac{1}{2}\\left(3.3166667 + \\frac{11}{3.3166667}\\right) = 3.3166248 \\end{aligned}$$',
    ],
    finalAnswer: '$$\\sqrt{11} \\approx 3.3166$$',
    difficulty: 'easy',
  },
  {
    id: 'ex19-2-q2a',
    exerciseNumber: '19.2',
    questionNumber: '2',
    subQuestionNumber: '(a)',
    title: 'Root of x³ - 3x - 5 = 0',
    prompt: 'Find a real root of $x^3 - 3x - 5 = 0$ near $x_0 = 2$ correct to 4 decimal places using the Newton-Raphson method.',
    method: 'Newton-Raphson Iteration',
    relevantFormula: '$$x_{n+1} = x_n - \\frac{x_n^3 - 3x_n - 5}{3x_n^2 - 3}$$',
    steps: [
      'Let $f(x) = x^3 - 3x - 5$, so $f\'(x) = 3x^2 - 3$.',
      '$$\\begin{aligned} x_0 &= 2 \\\\[8pt] x_1 &= 2 - \\frac{8 - 6 - 5}{12 - 3} = 2 + \\frac{3}{9} = 2.3333333 \\\\[8pt] x_2 &= 2.3333333 - \\frac{0.7037037}{13.3333333} = 2.2805556 \\\\[8pt] x_3 &= 2.2805556 - \\frac{0.0193638}{12.602801} = 2.2790201 \\\\[8pt] x_4 &= 2.2790201 - \\frac{0.0000161}{12.581798} = 2.2790188 \\end{aligned}$$',
    ],
    finalAnswer: '$$x \\approx 2.2790$$',
    difficulty: 'medium',
  },
  {
    id: 'ex19-2-q2b',
    exerciseNumber: '19.2',
    questionNumber: '2',
    subQuestionNumber: '(b)',
    title: 'Root of x³ - 2x - 5 = 0',
    prompt: 'Find a real root of $x^3 - 2x - 5 = 0$ near $x_0 = 2$ correct to 4 decimal places using the Newton-Raphson method.',
    method: 'Newton-Raphson Iteration',
    relevantFormula: '$$x_{n+1} = x_n - \\frac{x_n^3 - 2x_n - 5}{3x_n^2 - 2}$$',
    steps: [
      'Let $f(x) = x^3 - 2x - 5$, $f\'(x) = 3x^2 - 2$.',
      '$$\\begin{aligned} x_0 &= 2 \\\\[8pt] x_1 &= 2 - \\frac{8 - 4 - 5}{12 - 2} = 2.1 \\\\[8pt] x_2 &= 2.1 - \\frac{0.061}{11.23} = 2.0945681 \\\\[8pt] x_3 &= 2.0945681 - \\frac{0.0001857}{11.161646} = 2.0945515 \\\\[8pt] x_4 &= 2.0945515 \\end{aligned}$$',
    ],
    finalAnswer: '$$x \\approx 2.0946$$',
    difficulty: 'medium',
  },
  {
    id: 'ex19-2-q2c',
    exerciseNumber: '19.2',
    questionNumber: '2',
    subQuestionNumber: '(c)',
    title: 'Root of x³ - 4x - 9 = 0',
    prompt: 'Find a real root of $x^3 - 4x - 9 = 0$ near $x_0 = 2.5$ correct to 4 decimal places using the Newton-Raphson method.',
    method: 'Newton-Raphson Iteration',
    relevantFormula: '$$x_{n+1} = x_n - \\frac{x_n^3 - 4x_n - 9}{3x_n^2 - 4}$$',
    steps: [
      'Let $f(x) = x^3 - 4x - 9$, $f\'(x) = 3x^2 - 4$.',
      '$$\\begin{aligned} x_0 &= 2.5 \\\\[8pt] x_1 &= 2.5 - \\frac{-3.375}{14.75} = 2.7288136 \\\\[8pt] x_2 &= 2.7288136 - \\frac{0.404684}{18.339270} = 2.7067490 \\\\[8pt] x_3 &= 2.7067490 - \\frac{0.003974}{17.979471} = 2.7065280 \\\\[8pt] x_4 &= 2.7065280 \\end{aligned}$$',
    ],
    finalAnswer: '$$x \\approx 2.7065$$',
    difficulty: 'medium',
  },
  {
    id: 'ex19-2-q3a',
    exerciseNumber: '19.2',
    questionNumber: '3',
    subQuestionNumber: '(a)',
    title: 'Approximate ∛2 by Newton-Raphson',
    prompt: 'Compute $\\sqrt[3]{2}$ correct to 4 decimal places using the Newton-Raphson method starting with $x_0 = 1.25$.',
    method: 'Newton-Raphson for Cube Roots',
    relevantFormula: '$$x_{n+1} = \\frac{1}{3}\\left(2x_n + \\frac{2}{x_n^2}\\right)$$',
    steps: [
      'Let $f(x) = x^3 - 2$, so $f\'(x) = 3x^2$.',
      '$$\\begin{aligned} x_0 &= 1.25 \\\\[8pt] x_1 &= \\frac{1}{3}\\left(2.5 + \\frac{2}{1.5625}\\right) = 1.26 \\\\[8pt] x_2 &= \\frac{1}{3}\\left(2.52 + \\frac{2}{1.5876}\\right) = 1.2599211 \\\\[8pt] x_3 &= 1.2599210 \\end{aligned}$$',
    ],
    finalAnswer: '$$\\sqrt[3]{2} \\approx 1.2599$$',
    difficulty: 'easy',
  },
  {
    id: 'ex19-2-q3b',
    exerciseNumber: '19.2',
    questionNumber: '3',
    subQuestionNumber: '(b)',
    title: 'Approximate ∛4 by Newton-Raphson',
    prompt: 'Compute $\\sqrt[3]{4}$ correct to 4 decimal places using the Newton-Raphson method starting with $x_0 = 1.5$.',
    method: 'Newton-Raphson for Cube Roots',
    relevantFormula: '$$x_{n+1} = \\frac{1}{3}\\left(2x_n + \\frac{4}{x_n^2}\\right)$$',
    steps: [
      'Let $f(x) = x^3 - 4$, $f\'(x) = 3x^2$.',
      '$$\\begin{aligned} x_0 &= 1.5 \\\\[8pt] x_1 &= \\frac{1}{3}\\left(3 + \\frac{4}{2.25}\\right) = 1.5925926 \\\\[8pt] x_2 &= \\frac{1}{3}\\left(3.1851852 + \\frac{4}{2.5363512}\\right) = 1.5874179 \\\\[8pt] x_3 &= \\frac{1}{3}\\left(3.1748358 + \\frac{4}{2.5198956}\\right) = 1.5874011 \\end{aligned}$$',
    ],
    finalAnswer: '$$\\sqrt[3]{4} \\approx 1.5874$$',
    verifiedNotes: 'Corrected intermediate calculation (source had 1.553333).',
    difficulty: 'easy',
  },
  {
    id: 'ex19-2-q3c',
    exerciseNumber: '19.2',
    questionNumber: '3',
    subQuestionNumber: '(c)',
    title: 'Approximate ∛12 by Newton-Raphson',
    prompt: 'Compute $\\sqrt[3]{12}$ correct to 4 decimal places using the Newton-Raphson method starting with $x_0 = 2$.',
    method: 'Newton-Raphson for Cube Roots',
    relevantFormula: '$$x_{n+1} = \\frac{1}{3}\\left(2x_n + \\frac{12}{x_n^2}\\right)$$',
    steps: [
      'Let $f(x) = x^3 - 12$, $f\'(x) = 3x^2$.',
      '$$\\begin{aligned} x_0 &= 2 \\\\[8pt] x_1 &= \\frac{1}{3}\\left(4 + \\frac{12}{4}\\right) = 2.3333333 \\\\[8pt] x_2 &= \\frac{1}{3}\\left(4.6666667 + \\frac{12}{5.4444444}\\right) = 2.2902494 \\\\[8pt] x_3 &= 2.2894288 \\\\[8pt] x_4 &= 2.2894285 \\end{aligned}$$',
    ],
    finalAnswer: '$$\\sqrt[3]{12} \\approx 2.2894$$',
    difficulty: 'easy',
  },
  {
    id: 'ex19-2-q4a',
    exerciseNumber: '19.2',
    questionNumber: '4',
    subQuestionNumber: '(a)',
    title: 'Root of x² - 5x + 2 = 0',
    prompt: 'Find a root of $x^2 - 5x + 2 = 0$ near $x_0 = 0.5$ correct to 4 decimal places using the Newton-Raphson method.',
    method: 'Newton-Raphson Iteration',
    relevantFormula: '$$x_{n+1} = x_n - \\frac{x_n^2 - 5x_n + 2}{2x_n - 5}$$',
    steps: [
      'Let $f(x) = x^2 - 5x + 2$, $f\'(x) = 2x - 5$.',
      '$$\\begin{aligned} x_0 &= 0.5 \\\\[8pt] x_1 &= 0.5 - \\frac{0.25 - 2.5 + 2}{1 - 5} = 0.5 - \\frac{-0.25}{-4} = 0.4375 \\\\[8pt] x_2 &= 0.4375 - \\frac{0.00390625}{-4.125} = 0.4384470 \\\\[8pt] x_3 &= 0.4384472 \\end{aligned}$$',
    ],
    finalAnswer: '$$x \\approx 0.4384$$',
    difficulty: 'medium',
  },
  {
    id: 'ex19-2-q4b',
    exerciseNumber: '19.2',
    questionNumber: '4',
    subQuestionNumber: '(b)',
    title: 'Root of x³ + x - 1 = 0',
    prompt: 'Find a real root of $x^3 + x - 1 = 0$ near $x_0 = 0.5$ correct to 4 decimal places using the Newton-Raphson method.',
    method: 'Newton-Raphson Iteration',
    relevantFormula: '$$x_{n+1} = x_n - \\frac{x_n^3 + x_n - 1}{3x_n^2 + 1}$$',
    steps: [
      'Let $f(x) = x^3 + x - 1$, $f\'(x) = 3x^2 + 1$.',
      '$$\\begin{aligned} x_0 &= 0.5 \\\\[8pt] x_1 &= 0.5 - \\frac{0.125 + 0.5 - 1}{0.75 + 1} = 0.5 + \\frac{0.375}{1.75} = 0.7142857 \\\\[8pt] x_2 &= 0.7142857 - \\frac{0.0787172}{2.5306122} = 0.6831797 \\\\[8pt] x_3 &= 0.6831797 - \\frac{0.0020420}{2.4002035} = 0.6823284 \\\\[8pt] x_4 &= 0.6823278 \\end{aligned}$$',
    ],
    finalAnswer: '$$x \\approx 0.6823$$',
    difficulty: 'medium',
  },
  {
    id: 'ex19-2-q4c',
    exerciseNumber: '19.2',
    questionNumber: '4',
    subQuestionNumber: '(c)',
    title: 'Root of x² + 3x + 1 = 0',
    prompt: 'Find a root of $x^2 + 3x + 1 = 0$ starting at $x_0 = 0$ correct to 5 decimal places using the Newton-Raphson method.',
    method: 'Newton-Raphson Iteration',
    relevantFormula: '$$x_{n+1} = x_n - \\frac{x_n^2 + 3x_n + 1}{2x_n + 3}$$',
    steps: [
      'Let $f(x) = x^2 + 3x + 1$, $f\'(x) = 2x + 3$.',
      '$$\\begin{aligned} x_0 &= 0 \\\\[8pt] x_1 &= 0 - \\frac{1}{3} = -0.3333333 \\\\[8pt] x_2 &= -0.3333333 - \\frac{0.1111111}{2.3333333} = -0.3809524 \\\\[8pt] x_3 &= -0.3809524 - \\frac{0.0022676}{2.2380952} = -0.3819655 \\\\[8pt] x_4 &= -0.3819660 \\end{aligned}$$',
    ],
    finalAnswer: '$$x \\approx -0.38197$$',
    verifiedNotes: 'Restored minus sign in x1 = -0.3333333 and negative root -0.38197.',
    difficulty: 'medium',
  },
  {
    id: 'ex19-2-q5a',
    exerciseNumber: '19.2',
    questionNumber: '5',
    subQuestionNumber: '(a)',
    title: 'Root of x - cos x = 0',
    prompt: 'Find a root of $x - \\cos x = 0$ near $x_0 = 0.75$ correct to 4 decimal places using the Newton-Raphson method.',
    method: 'Newton-Raphson Iteration (Radians)',
    relevantFormula: '$$x_{n+1} = x_n - \\frac{x_n - \\cos x_n}{1 + \\sin x_n}$$',
    steps: [
      'Let $f(x) = x - \\cos x$, $f\'(x) = 1 + \\sin x$ (with $x$ in radians).',
      '$$\\begin{aligned} x_0 &= 0.75 \\\\[8pt] x_1 &= 0.75 - \\frac{0.75 - 0.7316889}{1 + 0.6816388} = 0.7391111 \\\\[8pt] x_2 &= 0.7391111 - \\frac{0.0000435}{1.6736312} = 0.7390851 \\\\[8pt] x_3 &= 0.7390851 \\end{aligned}$$',
    ],
    finalAnswer: '$$x \\approx 0.7391$$',
    difficulty: 'medium',
  },
  {
    id: 'ex19-2-q5b',
    exerciseNumber: '19.2',
    questionNumber: '5',
    subQuestionNumber: '(b)',
    title: 'Root of 3x - cos x - 1 = 0',
    prompt: 'Find a root of $3x - \\cos x - 1 = 0$ near $x_0 = 0.6$ correct to 4 decimal places using the Newton-Raphson method.',
    method: 'Newton-Raphson Iteration (Radians)',
    relevantFormula: '$$x_{n+1} = x_n - \\frac{3x_n - \\cos x_n - 1}{3 + \\sin x_n}$$',
    steps: [
      'Let $f(x) = 3x - \\cos x - 1$, $f\'(x) = 3 + \\sin x$.',
      '$$\\begin{aligned} x_0 &= 0.6 \\\\[8pt] x_1 &= 0.6 - \\frac{1.8 - 0.8253356 - 1}{3 + 0.5646425} = 0.6071075 \\\\[8pt] x_2 &= 0.6071075 - \\frac{0.0000208}{3.5704899} = 0.6071016 \\\\[8pt] x_3 &= 0.6071016 \\end{aligned}$$',
    ],
    finalAnswer: '$$x \\approx 0.6071$$',
    difficulty: 'medium',
  },
  {
    id: 'ex19-2-q5c',
    exerciseNumber: '19.2',
    questionNumber: '5',
    subQuestionNumber: '(c)',
    title: 'Root of x log₁₀ x - 1.2 = 0',
    prompt: 'Find a root of $x \\log_{10} x - 1.2 = 0$ near $x_0 = 2.5$ correct to 4 decimal places using the Newton-Raphson method.',
    method: 'Newton-Raphson Iteration',
    relevantFormula: '$$f\'(x) = \\log_{10} x + \\frac{1}{\\ln 10} \\approx \\log_{10} x + 0.4342945$$',
    steps: [
      'Let $f(x) = x \\log_{10} x - 1.2$, so $f\'(x) = \\log_{10} x + \\log_{10} e = \\log_{10} x + 0.4342945$.',
      '$$\\begin{aligned} x_0 &= 2.5 \\\\[8pt] x_1 &= 2.5 - \\frac{-0.2051499}{0.8322345} = 2.7465050 \\\\[8pt] x_2 &= 2.7465050 - \\frac{0.0051162}{0.8730689} = 2.7406492 \\\\[8pt] x_3 &= 2.7406492 - \\frac{0.0000027}{0.8721426} = 2.7406461 \\end{aligned}$$',
    ],
    finalAnswer: '$$x \\approx 2.7406$$',
    difficulty: 'hard',
  },
  {
    id: 'ex19-2-q6a',
    exerciseNumber: '19.2',
    questionNumber: '6',
    subQuestionNumber: '(a)',
    title: 'Root of x + 2 - eˣ = 0',
    prompt: 'Find a positive root of $x + 2 - e^x = 0$ near $x_0 = 1$ correct to 3 decimal places using the Newton-Raphson method.',
    method: 'Newton-Raphson Iteration',
    relevantFormula: '$$x_{n+1} = x_n - \\frac{x_n + 2 - e^{x_n}}{1 - e^{x_n}}$$',
    steps: [
      'Let $f(x) = x + 2 - e^x$, $f\'(x) = 1 - e^x$.',
      '$$\\begin{aligned} x_0 &= 1 \\\\[8pt] x_1 &= 1 - \\frac{3 - e}{1 - e} = 1 - \\frac{0.2817182}{-1.7182818} = 1.1639534 \\\\[8pt] x_2 &= 1.1639534 - \\frac{-0.0383546}{-2.2025688} = 1.1464186 \\\\[8pt] x_3 &= 1.1464186 - \\frac{-0.0004839}{-2.1469025} = 1.1461932 \\end{aligned}$$',
    ],
    finalAnswer: '$$x \\approx 1.146$$',
    verifiedNotes: 'Corrected source typo 1.6395 to x1 = 1.1639534.',
    difficulty: 'medium',
  },
  {
    id: 'ex19-2-q6b',
    exerciseNumber: '19.2',
    questionNumber: '6',
    subQuestionNumber: '(b)',
    title: 'Root of xeˣ - 2 = 0',
    prompt: 'Find a root of $x e^x - 2 = 0$ near $x_0 = 0.8$ correct to 4 decimal places using the Newton-Raphson method.',
    method: 'Newton-Raphson Iteration',
    relevantFormula: '$$x_{n+1} = x_n - \\frac{x_n e^{x_n} - 2}{(x_n + 1)e^{x_n}}$$',
    steps: [
      'Let $f(x) = x e^x - 2$, $f\'(x) = (x + 1)e^x$.',
      '$$\\begin{aligned} x_0 &= 0.8 \\\\[8pt] x_1 &= 0.8 - \\frac{1.7804327 - 2}{1.8 \\times 2.2255409} = 0.8548100 \\\\[8pt] x_2 &= 0.8548100 - \\frac{0.0095932}{4.3591025} = 0.8526092 \\\\[8pt] x_3 &= 0.8526055 \\end{aligned}$$',
    ],
    finalAnswer: '$$x \\approx 0.8526$$',
    difficulty: 'medium',
  },
  {
    id: 'ex19-2-q6c',
    exerciseNumber: '19.2',
    questionNumber: '6',
    subQuestionNumber: '(c)',
    title: 'Root of eˣ - 3x = 0',
    prompt: 'Find a root of $e^x - 3x = 0$ near $x_0 = 0.5$ correct to 4 decimal places using the Newton-Raphson method.',
    method: 'Newton-Raphson Iteration',
    relevantFormula: '$$x_{n+1} = x_n - \\frac{e^{x_n} - 3x_n}{e^{x_n} - 3}$$',
    steps: [
      'Let $f(x) = e^x - 3x$, $f\'(x) = e^x - 3$.',
      '$$\\begin{aligned} x_0 &= 0.5 \\\\[8pt] x_1 &= 0.5 - \\frac{1.6487213 - 1.5}{1.6487213 - 3} = 0.6100597 \\\\[8pt] x_2 &= 0.6100597 - \\frac{0.0103731}{-1.1594478} = 0.6189968 \\\\[8pt] x_3 &= 0.6189968 - \\frac{0.0000738}{-1.1429349} = 0.6190613 \\\\[8pt] x_4 &= 0.6190613 \\end{aligned}$$',
    ],
    finalAnswer: '$$x \\approx 0.6191$$',
    difficulty: 'medium',
  },
  {
    id: 'ex19-2-q6d',
    exerciseNumber: '19.2',
    questionNumber: '6',
    subQuestionNumber: '(d)',
    title: 'Root of x sin x + cos x = 0',
    prompt: 'Find a root of $x \\sin x + \\cos x = 0$ near $x_0 = 2.8$ correct to 4 decimal places using the Newton-Raphson method.',
    method: 'Newton-Raphson Iteration (Radians)',
    relevantFormula: '$$f\'(x) = \\sin x + x \\cos x - \\sin x = x \\cos x$$',
    steps: [
      'Let $f(x) = x \\sin x + \\cos x$. Differentiating gives $f\'(x) = x \\cos x$.',
      'Thus $x_{n+1} = x_n - \\frac{x_n \\sin x_n + \\cos x_n}{x_n \\cos x_n} = x_n - \\tan x_n - \\frac{1}{x_n}$.',
      '$$\\begin{aligned} x_0 &= 2.8 \\\\[8pt] x_1 &= 2.8 - \\frac{0.937962 - 0.942222}{2.8(-0.942222)} = 2.7983870 \\\\[8pt] x_2 &= 2.7983860 \\\\[8pt] x_3 &= 2.7983860 \\end{aligned}$$',
    ],
    finalAnswer: '$$x \\approx 2.7984$$',
    difficulty: 'hard',
  },
];

export const MATH_CHAPTER19_MCQS: MathChapter19McqItem[] = [
  {
    id: 'mcq-19-1',
    category: 'bisection',
    questionNumber: 1,
    questionText: 'If $f(x)$ is continuous on $[a, b]$ and $f(a) \\cdot f(b) < 0$, then $f(x) = 0$ has:',
    options: [
      { key: 'A', text: 'no real root in $(a, b)$' },
      { key: 'B', text: 'at least one real root in $(a, b)$' },
      { key: 'C', text: 'at most one real root in $(a, b)$' },
      { key: 'D', text: 'exactly two roots in $(a, b)$' },
    ],
    correctOptionKey: 'B',
    explanation: 'By the Intermediate Value Theorem, opposite signs at endpoints of a continuous function guarantee at least one root in $(a, b)$.',
    conceptTag: 'Intermediate Value Theorem',
  },
  {
    id: 'mcq-19-2',
    category: 'bisection',
    questionNumber: 2,
    questionText: 'In the bisection method, the first approximation $c_0$ on $[a, b]$ is given by:',
    options: [
      { key: 'A', text: '$\\frac{a - b}{2}$' },
      { key: 'B', text: '$\\frac{a + b}{2}$' },
      { key: 'C', text: '$\\sqrt{ab}$' },
      { key: 'D', text: '$\\frac{a f(b) - b f(a)}{f(b) - f(a)}$' },
    ],
    correctOptionKey: 'B',
    explanation: 'Bisection always takes the arithmetic midpoint $c_0 = \\frac{a + b}{2}$.',
    conceptTag: 'Bisection Formula',
  },
  {
    id: 'mcq-19-3',
    category: 'bisection',
    questionNumber: 3,
    questionText: 'The bisection method is also known as:',
    options: [
      { key: 'A', text: 'Tangent method' },
      { key: 'B', text: 'Bolzano method' },
      { key: 'C', text: 'Secant method' },
      { key: 'D', text: 'Fixed-point method' },
    ],
    correctOptionKey: 'B',
    explanation: 'The bisection method is based on Bolzano’s Intermediate Value Theorem and is also called Bolzano’s method.',
    conceptTag: 'Terminology',
  },
  {
    id: 'mcq-19-4',
    category: 'convergence',
    questionNumber: 4,
    questionText: 'The order of convergence of the bisection method is:',
    options: [
      { key: 'A', text: '$0$' },
      { key: 'B', text: '$1$ (linear)' },
      { key: 'C', text: '$1.618$' },
      { key: 'D', text: '$2$ (quadratic)' },
    ],
    correctOptionKey: 'B',
    explanation: 'Each bisection step halves the interval width, so the error shrinks by a constant factor $\\frac{1}{2}$, giving linear convergence ($p = 1$).',
    conceptTag: 'Convergence Rate',
  },
  {
    id: 'mcq-19-5',
    category: 'error-analysis',
    questionNumber: 5,
    questionText: 'If $[a, b] = [2, 3]$, what is the interval width after 3 bisection steps?',
    options: [
      { key: 'A', text: '$0.5$' },
      { key: 'B', text: '$0.25$' },
      { key: 'C', text: '$0.125$' },
      { key: 'D', text: '$0.0625$' },
    ],
    correctOptionKey: 'C',
    explanation: 'After $n = 3$ steps, the width is $\\frac{3 - 2}{2^3} = \\frac{1}{8} = 0.125$.',
    conceptTag: 'Error Bound',
  },
  {
    id: 'mcq-19-6',
    category: 'error-analysis',
    questionNumber: 6,
    questionText: 'How many bisection iterations are needed on $[1, 2]$ so the interval width is $\\le 2^{-10}$?',
    options: [
      { key: 'A', text: '$8$' },
      { key: 'B', text: '$9$' },
      { key: 'C', text: '$10$' },
      { key: 'D', text: '$11$' },
    ],
    correctOptionKey: 'C',
    explanation: 'Since $b - a = 1$, width after $n$ steps is $2^{-n} \\le 2^{-10} \\implies n = 10$.',
    conceptTag: 'Iteration Count',
  },
  {
    id: 'mcq-19-7',
    category: 'bisection',
    questionNumber: 7,
    questionText: 'For $f(x) = x^3 - x - 1$, which unit interval contains a real root?',
    options: [
      { key: 'A', text: '$(0, 1)$' },
      { key: 'B', text: '$(1, 2)$' },
      { key: 'C', text: '$(2, 3)$' },
      { key: 'D', text: '$(-1, 0)$' },
    ],
    correctOptionKey: 'B',
    explanation: '$f(1) = 1 - 1 - 1 = -1 < 0$ and $f(2) = 8 - 2 - 1 = 5 > 0$, so $f(1)f(2) < 0$.',
    conceptTag: 'Root Bracketing',
  },
  {
    id: 'mcq-19-8',
    category: 'bisection',
    questionNumber: 8,
    questionText: 'If $f(a_n) f(c_n) < 0$ in the bisection method, the next interval is:',
    options: [
      { key: 'A', text: '$(c_n, b_n)$' },
      { key: 'B', text: '$(a_n, c_n)$' },
      { key: 'C', text: '$(a_n, b_n)$' },
      { key: 'D', text: '$(c_n, c_n + 1)$' },
    ],
    correctOptionKey: 'B',
    explanation: 'Opposite signs at $a_n$ and $c_n$ mean the root is trapped in $(a_n, c_n)$.',
    conceptTag: 'Interval Selection',
  },
  {
    id: 'mcq-19-9',
    category: 'newton-raphson',
    questionNumber: 9,
    questionText: 'The Newton-Raphson iteration formula for solving $f(x) = 0$ is:',
    options: [
      { key: 'A', text: '$x_{n+1} = x_n + \\frac{f(x_n)}{f\'(x_n)}$' },
      { key: 'B', text: '$x_{n+1} = x_n - \\frac{f(x_n)}{f\'(x_n)}$' },
      { key: 'C', text: '$x_{n+1} = x_n - \\frac{f\'(x_n)}{f(x_n)}$' },
      { key: 'D', text: '$x_{n+1} = \\frac{f(x_n)}{f\'(x_n)}$' },
    ],
    correctOptionKey: 'B',
    explanation: 'Setting the tangent line $y - f(x_n) = f\'(x_n)(x - x_n)$ to $y = 0$ gives $x_{n+1} = x_n - \\frac{f(x_n)}{f\'(x_n)}$.',
    conceptTag: 'Newton-Raphson Formula',
  },
  {
    id: 'mcq-19-10',
    category: 'newton-raphson',
    questionNumber: 10,
    questionText: 'Geometrically, the Newton-Raphson method replaces the curve $y = f(x)$ at $x_n$ by its:',
    options: [
      { key: 'A', text: 'normal line' },
      { key: 'B', text: 'chord' },
      { key: 'C', text: 'tangent line' },
      { key: 'D', text: 'asymptote' },
    ],
    correctOptionKey: 'C',
    explanation: 'Newton-Raphson uses the $x$-intercept of the tangent line at $(x_n, f(x_n))$.',
    conceptTag: 'Geometric Interpretation',
  },
  {
    id: 'mcq-19-11',
    category: 'convergence',
    questionNumber: 11,
    questionText: 'Near a simple root ($f\'(x^*) \\neq 0$), the order of convergence of the Newton-Raphson method is:',
    options: [
      { key: 'A', text: '$1$' },
      { key: 'B', text: '$1.5$' },
      { key: 'C', text: '$2$' },
      { key: 'D', text: '$3$' },
    ],
    correctOptionKey: 'C',
    explanation: 'Newton-Raphson converges quadratically ($p = 2$) near a simple root.',
    conceptTag: 'Quadratic Convergence',
  },
  {
    id: 'mcq-19-12',
    category: 'newton-raphson',
    questionNumber: 12,
    questionText: 'The Newton-Raphson method fails at an iterate $x_n$ if:',
    options: [
      { key: 'A', text: '$f(x_n) > 0$' },
      { key: 'B', text: '$f\'(x_n) = 0$' },
      { key: 'C', text: '$x_n < 0$' },
      { key: 'D', text: '$f\'\'(x_n) = 0$' },
    ],
    correctOptionKey: 'B',
    explanation: 'When $f\'(x_n) = 0$, the tangent line is horizontal and division by $f\'(x_n)$ is undefined.',
    conceptTag: 'Failure Condition',
  },
  {
    id: 'mcq-19-13',
    category: 'newton-raphson',
    questionNumber: 13,
    questionText: 'Using Newton-Raphson for $\\sqrt{N}$, the iteration formula simplifies to:',
    options: [
      { key: 'A', text: '$x_{n+1} = \\frac{1}{2}\\left(x_n + \\frac{N}{x_n}\\right)$' },
      { key: 'B', text: '$x_{n+1} = \\frac{1}{2}\\left(x_n - \\frac{N}{x_n}\\right)$' },
      { key: 'C', text: '$x_{n+1} = x_n + \\frac{N}{2x_n}$' },
      { key: 'D', text: '$x_{n+1} = \\frac{N}{x_n}$' },
    ],
    correctOptionKey: 'A',
    explanation: 'With $f(x) = x^2 - N$, $x_n - \\frac{x_n^2 - N}{2x_n} = \\frac{1}{2}\\left(x_n + \\frac{N}{x_n}\\right)$.',
    conceptTag: 'Square Root Iteration',
  },
  {
    id: 'mcq-19-14',
    category: 'newton-raphson',
    questionNumber: 14,
    questionText: 'Using Newton-Raphson for $\\sqrt[3]{N}$, the iteration formula is:',
    options: [
      { key: 'A', text: '$x_{n+1} = \\frac{1}{3}\\left(x_n + \\frac{N}{x_n^2}\\right)$' },
      { key: 'B', text: '$x_{n+1} = \\frac{1}{3}\\left(2x_n + \\frac{N}{x_n^2}\\right)$' },
      { key: 'C', text: '$x_{n+1} = \\frac{1}{2}\\left(x_n + \\frac{N}{x_n^2}\\right)$' },
      { key: 'D', text: '$x_{n+1} = \\frac{1}{3}\\left(2x_n - \\frac{N}{x_n^2}\\right)$' },
    ],
    correctOptionKey: 'B',
    explanation: 'With $f(x) = x^3 - N$, $x_n - \\frac{x_n^3 - N}{3x_n^2} = \\frac{2x_n^3 + N}{3x_n^2} = \\frac{1}{3}\\left(2x_n + \\frac{N}{x_n^2}\\right)$.',
    conceptTag: 'Cube Root Iteration',
  },
  {
    id: 'mcq-19-15',
    category: 'newton-raphson',
    questionNumber: 15,
    questionText: 'Starting with $x_0 = 2$ for $f(x) = x^2 - 5$, the first Newton-Raphson iterate $x_1$ is:',
    options: [
      { key: 'A', text: '$2.2$' },
      { key: 'B', text: '$2.25$' },
      { key: 'C', text: '$2.5$' },
      { key: 'D', text: '$2.125$' },
    ],
    correctOptionKey: 'B',
    explanation: '$x_1 = \\frac{1}{2}\\left(2 + \\frac{5}{2}\\right) = \\frac{4.5}{2} = 2.25$.',
    conceptTag: 'First Iterate',
  },
  {
    id: 'mcq-19-16',
    category: 'newton-raphson',
    questionNumber: 16,
    questionText: 'For $f(x) = x^3 - 2x - 5$ with $x_0 = 2$, $x_1$ equals:',
    options: [
      { key: 'A', text: '$2.05$' },
      { key: 'B', text: '$2.10$' },
      { key: 'C', text: '$2.15$' },
      { key: 'D', text: '$2.20$' },
    ],
    correctOptionKey: 'B',
    explanation: '$f(2) = -1$ and $f\'(2) = 10$, so $x_1 = 2 - \\frac{-1}{10} = 2.1$.',
    conceptTag: 'Polynomial Iteration',
  },
  {
    id: 'mcq-19-17',
    category: 'convergence',
    questionNumber: 17,
    questionText: 'Which method always guarantees convergence when $f$ is continuous and $f(a)f(b) < 0$?',
    options: [
      { key: 'A', text: 'Newton-Raphson method' },
      { key: 'B', text: 'Bisection method' },
      { key: 'C', text: 'Secant method' },
      { key: 'D', text: 'None of these' },
    ],
    correctOptionKey: 'B',
    explanation: 'Bisection is unconditionally convergent under $f$ continuous and $f(a)f(b) < 0$.',
    conceptTag: 'Reliability',
  },
  {
    id: 'mcq-19-18',
    category: 'error-analysis',
    questionNumber: 18,
    questionText: 'For the bisection method on $[0, 1]$, what is the maximum error of the midpoint $c_0 = 0.5$?',
    options: [
      { key: 'A', text: '$1.0$' },
      { key: 'B', text: '$0.5$' },
      { key: 'C', text: '$0.25$' },
      { key: 'D', text: '$0.125$' },
    ],
    correctOptionKey: 'B',
    explanation: 'Since the root lies in $[0, 1]$ and $c_0 = 0.5$, $|c_0 - x^*| \\le \\frac{1 - 0}{2} = 0.5$.',
    conceptTag: 'Midpoint Error',
  },
  {
    id: 'mcq-19-19',
    category: 'newton-raphson',
    questionNumber: 19,
    questionText: 'In Newton-Raphson for $f(x) = x - \\cos x$, the derivative $f\'(x)$ is:',
    options: [
      { key: 'A', text: '$1 - \\sin x$' },
      { key: 'B', text: '$1 + \\sin x$' },
      { key: 'C', text: '$-\\sin x$' },
      { key: 'D', text: '$1 + \\cos x$' },
    ],
    correctOptionKey: 'B',
    explanation: '$\\frac{d}{dx}(x - \\cos x) = 1 - (-\\sin x) = 1 + \\sin x$.',
    conceptTag: 'Derivative Calculation',
  },
  {
    id: 'mcq-19-20',
    category: 'convergence',
    questionNumber: 20,
    questionText: 'Why is Newton-Raphson generally preferred over Bisection when $f\'(x)$ is easy to compute and a good initial guess is known?',
    options: [
      { key: 'A', text: 'It requires no initial guess' },
      { key: 'B', text: 'It has quadratic convergence, reaching high accuracy in far fewer iterations' },
      { key: 'C', text: 'It works for discontinuous functions' },
      { key: 'D', text: 'It never diverges' },
    ],
    correctOptionKey: 'B',
    explanation: 'Quadratic convergence doubles significant digits per iteration, making it dramatically faster than linear bisection.',
    conceptTag: 'Method Selection',
  },
];

export const MATH_CHAPTER19_IMPORTANT_QUESTIONS: MathChapter19ImportantQuestion[] = [
  {
    id: 'imp-19-1',
    number: 1,
    title: 'Derivation of Newton-Raphson Formula',
    type: 'theorem_proof',
    question: 'Derive the Newton-Raphson iteration formula $x_{n+1} = x_n - \\frac{f(x_n)}{f\'(x_n)}$ geometrically using the tangent line.',
    marks: 4,
    solution: 'Let $x_n$ be an approximation to a root of $f(x) = 0$. The tangent to $y = f(x)$ at $(x_n, f(x_n))$ has slope $f\'(x_n)$ and equation $y - f(x_n) = f\'(x_n)(x - x_n)$. Setting $y = 0$ at the $x$-intercept $x = x_{n+1}$ gives $-f(x_n) = f\'(x_n)(x_{n+1} - x_n)$, hence $x_{n+1} = x_n - \\frac{f(x_n)}{f\'(x_n)}$ provided $f\'(x_n) \\neq 0$.',
    nebRelevance: 'Frequently asked short derivation in NEB Grade 11 Unit 7.',
  },
  {
    id: 'imp-19-2',
    number: 2,
    title: 'Bisection Method Error Bound & Iteration Count',
    type: 'short_analytical',
    question: 'State the stopping criterion and derive the minimum number of bisection iterations needed on $[a, b]$ to guarantee error $< \\varepsilon$.',
    marks: 4,
    solution: 'After $n$ halvings, the interval width is $\\frac{b - a}{2^n}$. Requiring $\\frac{b - a}{2^n} < \\varepsilon$ gives $2^n > \\frac{b - a}{\\varepsilon}$, so $n > \\log_2\\left(\\frac{b - a}{\\varepsilon}\\right) = \\frac{\\ln((b - a)/\\varepsilon)}{\\ln 2}$.',
    nebRelevance: 'Core theoretical and numerical question in NEB exams.',
  },
  {
    id: 'imp-19-3',
    number: 3,
    title: 'Bisection Solution for Cubic Equation',
    type: 'applied_computation',
    question: 'Use the bisection method to find a positive root of $x^3 - 4x - 9 = 0$ in $(2, 3)$ correct to 3 decimal places.',
    marks: 5,
    solution: 'With $f(2) = -9 < 0$ and $f(3) = 6 > 0$, repeated halving gives $c_0 = 2.5, c_1 = 2.75, c_2 = 2.625, c_3 = 2.6875, c_4 = 2.71875$, converging to $x \\approx 2.707$.',
    nebRelevance: 'Standard 5-mark numerical computation problem.',
  },
  {
    id: 'imp-19-4',
    number: 4,
    title: 'Newton-Raphson for Transcendental Equation',
    type: 'applied_computation',
    question: 'Find a root of $x \\log_{10} x - 1.2 = 0$ near $x_0 = 2.5$ correct to 4 decimal places using Newton-Raphson.',
    marks: 5,
    solution: 'Using $f\'(x) = \\log_{10} x + 0.4342945$, we obtain $x_1 = 2.746505$, $x_2 = 2.740649$, $x_3 = 2.740646 \\approx 2.7406$.',
    nebRelevance: 'High-weightage transcendental equation problem.',
  },
  {
    id: 'imp-19-5',
    number: 5,
    title: 'Comparison of Bisection and Newton-Raphson',
    type: 'short_analytical',
    question: 'Compare the Bisection method and Newton-Raphson method in terms of convergence rate, reliability, and derivative requirement.',
    marks: 4,
    solution: 'Bisection requires two bracketing points, needs no derivative, converges linearly ($p=1$), and is guaranteed to converge for continuous functions. Newton-Raphson needs one guess and $f\'(x) \\neq 0$, converges quadratically ($p=2$), but may diverge if $f\'(x_n) \\approx 0$.',
    nebRelevance: 'Common conceptual comparison question.',
  },
  {
    id: 'imp-19-6',
    number: 6,
    title: 'Failure Cases of Newton-Raphson',
    type: 'short_analytical',
    question: 'Explain two situations in which the Newton-Raphson method fails or diverges.',
    marks: 3,
    solution: '1) When $f\'(x_n) = 0$ at an iterate (horizontal tangent, division by zero). 2) When the initial guess $x_0$ is far from the root or near an inflection point, causing iterates to oscillate or diverge.',
    nebRelevance: 'Conceptual question tested in NEB board papers.',
  },
  {
    id: 'imp-19-7',
    number: 7,
    title: 'Cube Root Formula via Newton-Raphson',
    type: 'long_derivation',
    question: 'Derive the iterative formula for $\\sqrt[3]{N}$ using Newton-Raphson and compute $\\sqrt[3]{12}$ to 4 decimal places from $x_0 = 2$.',
    marks: 5,
    solution: 'For $f(x) = x^3 - N$, $x_{n+1} = \\frac{1}{3}(2x_n + N/x_n^2)$. Starting at $x_0 = 2$ yields $x_1 = 2.3333$, $x_2 = 2.2902$, $x_3 = 2.2894$, $x_4 = 2.2894$.',
    nebRelevance: 'Classic 5-mark application.',
  },
  {
    id: 'imp-19-8',
    number: 8,
    title: 'Trigonometric Root by Newton-Raphson',
    type: 'applied_computation',
    question: 'Find the positive root of $x - \\cos x = 0$ near $x_0 = 0.75$ correct to 4 decimal places.',
    marks: 4,
    solution: 'With $f(x) = x - \\cos x$ and $f\'(x) = 1 + \\sin x$ in radians, $x_1 = 0.739111$, $x_2 = 0.739085 \\approx 0.7391$.',
    nebRelevance: 'Standard trigonometric root-finding problem.',
  },
];

export const MATH_CHAPTER19_ALL_SOLVED_QUESTIONS: SolvedQuestion[] = [
  ...MATH_CHAPTER19_WORKED_EXAMPLES.map((we): SolvedQuestion => ({
    id: `q-g11-mat-c19-we${String(we.exampleNumber).padStart(2, '0')}`,
    chapterId: 'g11-mat-text-c19',
    subjectId: 'g11-sci-math',
    grade: '11',
    stream: 'science',
    type: 'numerical',
    questionText: we.problem,
    topicTitle: we.concept,
    marks: 4,
    difficulty: 'medium',
    exerciseNumber: 'Worked Examples',
    exerciseId: 'worked',
    curriculumRef: `Grade 11 Mathematics Unit 7, Worked Example ${we.exampleNumber}`,
    questionNumber: `WE ${we.exampleNumber}`,
    isModelQuestion: true,
    givenData: [we.problem],
    toCalculateOrProve: we.title,
    intermediateSteps: we.steps,
    finalAnswer: we.finalAnswer,
    status: 'verified',
    sourceReferences: [
      {
        name: 'CDC Nepal Grade 11 Mathematics Curriculum',
        url: 'https://nebnotes.pages.dev/subjects/g11-sci-math/chapters/g11-mat-text-c19',
        license: 'public_curriculum',
        retrievedAt: '2026-11-28',
      },
    ],
  })),
  ...[...MATH_CHAPTER19_EXERCISE_19_1, ...MATH_CHAPTER19_EXERCISE_19_2].map((item): SolvedQuestion => ({
    id: `q-g11-mat-c19-ex${item.exerciseNumber.replace('.', '_')}-q${item.questionNumber.padStart(2, '0')}${item.subQuestionNumber ? '-' + item.subQuestionNumber.replace(/[()]/g, '') : ''}`,
    chapterId: 'g11-mat-text-c19',
    subjectId: 'g11-sci-math',
    grade: '11',
    stream: 'science',
    type: 'numerical',
    questionText: item.prompt,
    topicTitle: item.title,
    marks: 4,
    difficulty: item.difficulty,
    exerciseNumber: item.exerciseNumber,
    exerciseId: item.exerciseNumber,
    curriculumRef: `Grade 11 Mathematics Unit 7, Exercise ${item.exerciseNumber}, Question ${item.questionNumber}${item.subQuestionNumber || ''}`,
    questionNumber: `${item.questionNumber}${item.subQuestionNumber || ''}`,
    isModelQuestion: false,
    givenData: [item.prompt],
    toCalculateOrProve: item.title,
    relevantFormula: item.relevantFormula,
    intermediateSteps: item.steps,
    finalAnswer: item.finalAnswer,
    status: 'verified',
    sourceReferences: [
      {
        name: 'CDC Nepal Grade 11 Mathematics Curriculum',
        url: 'https://nebnotes.pages.dev/subjects/g11-sci-math/chapters/g11-mat-text-c19',
        license: 'public_curriculum',
        retrievedAt: '2026-11-28',
      },
    ],
  })),
];
