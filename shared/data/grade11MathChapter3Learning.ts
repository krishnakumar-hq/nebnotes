// Grade 11 Mathematics — Unit 1: Algebra — Lesson 3: Curve Sketching
// Chapter 3: Curve Sketching
// Primary Source: A Complete Manual to BASIC MATHEMATICS: Grade XI (Sukunda Pustak Bhawan), pp. 39–51 (Exercise 3.1, Textbook p. 95)
// Curriculum Alignment: CDC Nepal Grade 11 Mathematics (Unit 1 — Algebra, 1.4 Curve Sketching)

import { SolvedQuestion } from '../types';

export type MathChapter3Module = 'notes' | 'worked' | 'exercises' | 'mcqs' | 'important';

export interface MathChapter3Section {
  id: string;
  number: string;
  title: string;
  learningOutcomes: string[];
  content: string;
}

export interface MathChapter3QuestionItem {
  id: string;
  exerciseNumber: '3.1';
  questionNumber: string;
  subQuestionNumber?: string;
  title: string;
  prompt: string;
  method: string;
  steps: string[];
  finalAnswer: string;
  conclusion: string;
  verifiedNotes?: string;
  difficulty: 'easy' | 'medium' | 'hard';
}

export interface MathChapter3McqItem {
  id: string;
  category: 'symmetry-parity' | 'periodicity-monotonicity' | 'algebraic-curves' | 'transcendental-shifts';
  questionNumber: number;
  questionText: string;
  options: { key: 'A' | 'B' | 'C' | 'D'; text: string }[];
  correctOptionKey: 'A' | 'B' | 'C' | 'D';
  explanation: string;
  conceptTag: string;
}

export interface MathChapter3WorkedExample {
  id: string;
  exampleNumber: number;
  title: string;
  concept: string;
  problem: string;
  steps: string[];
  finalAnswer: string;
  conclusion: string;
}

export interface MathChapter3ImportantQuestion {
  id: string;
  number: number;
  marks: number;
  title: string;
  question: string;
  solution: string;
  nebRelevance: string;
}

export const MATH_CHAPTER3_METADATA = {
  canonicalChapterId: 'g11-mat-text-c03',
  subjectId: 'g11-sci-math',
  unitTitle: 'Unit 1 — Algebra',
  lessonTitle: 'Lesson 3 — Curve Sketching',
  sourceManual: 'A Complete Manual to BASIC MATHEMATICS: Grade XI (Sukunda Pustak Bhawan), Chapter 3, pp. 39–51',
  curriculumRef: 'CDC Nepal Grade 11 Mathematics (Algebra 1.4: Curve Sketching)',
};

export const MATH_CHAPTER3_NOTES: MathChapter3Section[] = [
  {
    id: 'sec-3-1',
    number: '3.1',
    title: 'Introduction to Curve Sketching',
    learningOutcomes: [
      'Understand what curve sketching means and why algebraic characteristics are analysed before plotting.',
      'Identify how intercepts, symmetry, asymptotes, domain, and range determine the shape of a graph.',
    ],
    content: `**Curve sketching** is the systematic process of drawing the graph of a function $y = f(x)$ by analysing its algebraic properties rather than plotting dozens of arbitrary points.

When we examine the algebraic form of $f(x)$, five core features immediately reveal the global shape of the curve:
1. **Domain and Range:** The set of permissible $x$-values and resulting $y$-values.
2. **Intercepts:** Where the curve meets the $X$-axis ($y = 0$) and the $Y$-axis ($x = 0$).
3. **Parity & Symmetry:** Whether the graph repeats identically across an axis or the origin.
4. **Asymptotes & End Behaviour:** Boundary lines that the curve approaches as $x$ or $y$ grows without bound.
5. **Monotonicity & Periodicity:** Intervals where the curve rises or falls, and whether it repeats after a fixed interval $T$.`,
  },
  {
    id: 'sec-3-2',
    number: '3.2',
    title: 'Even Functions and Y-Axis Symmetry',
    learningOutcomes: [
      'Apply the algebraic test f(-x) = f(x) to identify even functions.',
      'Connect even parity to geometric reflection across the Y-axis.',
    ],
    content: `A function $y = f(x)$ is called an **even function** if for every $x$ in its domain, $-x$ is also in its domain and:
$$f(-x) = f(x)$$

**Geometric Meaning:** If $(x, y)$ lies on the graph of an even function, then $(-x, y)$ also lies on the graph. Therefore, the graph of every even function is **symmetric about the $Y$-axis** (folding along the $Y$-axis maps the right half onto the left half).

- **Standard Examples:** $f(x) = x^2$, $f(x) = x^4 + 3x^2 + 1$, $f(x) = \\cos x$, and $f(x) = x\\sin x + \\cos x$.
- **Counter-note:** Functions such as $f(x) = |x - 2|$ fail $f(-x) = f(x)$ because $|-x - 2| = |x + 2| \\neq |x - 2|$; thus $|x - 2|$ is neither even nor odd.`,
  },
  {
    id: 'sec-3-3',
    number: '3.3',
    title: 'Odd Functions and Origin Symmetry',
    learningOutcomes: [
      'Apply the algebraic test f(-x) = -f(x) to identify odd functions.',
      'Distinguish origin symmetry (half-turn rotation) from X-axis symmetry.',
    ],
    content: `A function $y = f(x)$ is called an **odd function** if for every $x$ in its domain, $-x$ is also in its domain and:
$$f(-x) = -f(x)$$

**Geometric Meaning:** If $(x, y)$ lies on the graph of an odd function, then $(-x, -y)$ also lies on the graph. Therefore, the graph is **symmetric about the origin $(0, 0)$** — a $180^\\circ$ (half-turn) rotation about the origin leaves the curve unchanged.

- **Important Distinction:** Do **not** confuse origin symmetry with $X$-axis symmetry. A non-zero function cannot be symmetric about the $X$-axis because $(x, y)$ and $(x, -y)$ for $y \\neq 0$ would violate the vertical-line test for a function.
- **Standard Examples:** $f(x) = x^3 - x$, $f(x) = \\sin x$, $f(x) = 10^x - 10^{-x}$, and $f(x) = \\frac{e^x - e^{-x}}{e^x + e^{-x}}$.`,
  },
  {
    id: 'sec-3-4',
    number: '3.4',
    title: 'Symmetry Tests for Curves',
    learningOutcomes: [
      'Perform the three standard algebraic symmetry tests (Y-axis, X-axis, Origin).',
      'Identify shifted symmetry centres such as (2, 0) for shifted odd polynomials.',
    ],
    content: `To test the symmetry of an equation $F(x, y) = 0$ or $y = f(x)$, apply the coordinate-replacement rules summarised below:

| Symmetry Type | Coordinate Change | Algebraic Test | Example |
| :--- | :--- | :--- | :--- |
| **$Y$-axis symmetry** | $(x, y) \\mapsto (-x, y)$ | Replacing $x$ by $-x$ gives the same equation; $f(-x) = f(x)$ | $y = x^4 + 3x^2 + 1$, $y = \\cos x$ |
| **$X$-axis symmetry** | $(x, y) \\mapsto (x, -y)$ | Replacing $y$ by $-y$ gives the same equation | $y^2 = 4ax$ (relation, not a function) |
| **Origin symmetry** | $(x, y) \\mapsto (-x, -y)$ | Replacing $(x, y)$ by $(-x, -y)$ gives the same equation; $f(-x) = -f(x)$ | $y = x^3 - x$, $xy = 1$ |`,
  },
  {
    id: 'sec-3-5',
    number: '3.5',
    title: 'Periodic Functions',
    learningOutcomes: [
      'Define periodicity using f(x + T) = f(x) and determine the fundamental period T.',
      'Distinguish amplitude from period for sine, cosine, and tangent functions in radians.',
    ],
    content: `A function $f(x)$ is **periodic** if there exists a smallest positive constant $T > 0$ (called the **fundamental period**) such that:
$$f(x + T) = f(x) \\quad \\text{for all } x \\text{ in the domain.}$$

**Standard Fundamental Periods (in radians):**
- For $y = a\\sin(bx + c)$ or $y = a\\cos(bx + c)$ with $b \\neq 0$:
$$T = \\frac{2\\pi}{|b|}$$
- For $y = a\\tan(bx + c)$ with $b \\neq 0$:
$$T = \\frac{\\pi}{|b|}$$
- **Amplitude vs. Period:** In $y = a\\sin bx$, $|a|$ is the **amplitude** (vertical half-height from the midline), whereas $T = \\frac{2\\pi}{|b|}$ is the **period** (horizontal length of one complete cycle). Changing $a$ stretches vertically; changing $b$ compresses or stretches horizontally.`,
  },
  {
    id: 'sec-3-6',
    number: '3.6',
    title: 'Monotonicity (Increasing, Decreasing & Constant Functions)',
    learningOutcomes: [
      'Test whether a function is increasing or decreasing on an interval using x₂ > x₁.',
      'Recognise that monotonicity is an interval property, not a single-point property.',
    ],
    content: `At the Grade 11 level, monotonicity is tested algebraically over an interval $I$ by taking any two numbers $x_1, x_2 \\in I$ with $x_2 > x_1$:

1. **Strictly Increasing on $I$:** $x_2 > x_1 \\implies f(x_2) > f(x_1)$ (equivalently, $f(x_2) - f(x_1) > 0$). The graph rises from left to right.
2. **Strictly Decreasing on $I$:** $x_2 > x_1 \\implies f(x_2) < f(x_1)$ (equivalently, $f(x_1) - f(x_2) > 0$). The graph falls from left to right.
3. **Constant on $I$:** $f(x_2) = f(x_1)$ for all $x_1, x_2 \\in I$. The graph is a horizontal line.

**Key Principle:** Monotonicity is always defined **over an interval**, never at a single isolated point. For example, $y = x^2 - 2x$ is decreasing on $(-\\infty, 1]$ and increasing on $[1, \\infty)$.`,
  },
  {
    id: 'sec-3-7',
    number: '3.7',
    title: 'Quadratic Functions: y = ax² + bx + c (a ≠ 0)',
    learningOutcomes: [
      'Determine opening direction, vertex, axis of symmetry, intercepts, and range of any parabola.',
      'Use the discriminant Δ = b² - 4ac to classify X-intercepts.',
    ],
    content: `A **quadratic function** $y = ax^2 + bx + c$ ($a \\neq 0$) graphs as a **parabola**:

- **Opening Direction:** Opens **upward** ($\cup$) if $a > 0$ (minimum at vertex); opens **downward** ($\cap$) if $a < 0$ (maximum at vertex).
- **Vertex:**
$$x_v = -\\frac{b}{2a}, \\qquad y_v = f\\left(-\\frac{b}{2a}\\right) = \\frac{4ac - b^2}{4a}$$
- **Axis of Symmetry:** The vertical line $x = -\\frac{b}{2a}$.
- **Intercepts:** $Y$-intercept is $(0, c)$. $X$-intercepts come from $ax^2 + bx + c = 0$, governed by the discriminant $\\Delta = b^2 - 4ac$:
  - $\\Delta > 0$: two distinct $X$-intercepts.
  - $\\Delta = 0$: one repeated $X$-intercept (vertex touches $X$-axis).
  - $\\Delta < 0$: no real $X$-intercept.
- **Domain & Range:** Domain is $\\mathbb{R}$. Range is $[y_v, \\infty)$ if $a > 0$, and $(-\\infty, y_v]$ if $a < 0$.`,
  },
  {
    id: 'sec-3-8',
    number: '3.8',
    title: 'Cubic Functions',
    learningOutcomes: [
      'Analyse intercepts, sign intervals, end behaviour, and symmetry of cubic polynomials.',
      'Distinguish an S-shaped cubic curve from a U-shaped quadratic parabola.',
    ],
    content: `A **cubic function** $y = ax^3 + bx^2 + cx + d$ ($a \\neq 0$) produces an S-shaped curve (often described in textbook manuals as a "double-bend" curve) whose domain and range are both $(-\\infty, \\infty) = \\mathbb{R}$.

**Sketching Checklist for Cubic Functions:**
1. **Factor to find $X$-intercepts:** For $y = x(x+1)(x-1)$, the roots are $x = -1, 0, 1$.
2. **$Y$-intercept:** Substitute $x = 0$.
3. **Sign Analysis on Intervals:** Test the sign of $y$ between consecutive roots (above $X$-axis if $y > 0$, below $X$-axis if $y < 0$).
4. **End Behaviour:** For $a > 0$, $y \\to \\infty$ as $x \\to \\infty$ and $y \\to -\\infty$ as $x \\to -\\infty$. For $a < 0$, the ends reverse.
5. **Turning Features:** Unlike a parabola (which has a single vertex and both ends pointing the same way), a cubic has opposite end behaviours and up to two turning bends.`,
  },
  {
    id: 'sec-3-9',
    number: '3.9',
    title: 'Rational Functions of the Form y = 1/(ax + b), a ≠ 0',
    learningOutcomes: [
      'Find the excluded domain point, vertical asymptote x = -b/a, and horizontal asymptote y = 0.',
      'Sketch the two hyperbolic branches in opposite quadrants separated by the asymptotes.',
    ],
    content: `For the reciprocal linear form:
$$y = \\frac{1}{ax + b}, \\qquad a \\neq 0$$

- **Domain Restriction & Vertical Asymptote:** The denominator is zero when $ax + b = 0 \\implies x = -\\frac{b}{a}$. Thus $x = -\\frac{b}{a}$ is **excluded from the domain** ($\\text{Domain} = \\mathbb{R} - \\{-b/a\\}$), and the vertical line $x = -\\frac{b}{a}$ is the **vertical asymptote**.
- **Horizontal Asymptote & Range:** Since $1/(ax + b)$ can never equal $0$, $y = 0$ (the $X$-axis) is the **horizontal asymptote**, and $\\text{Range} = \\mathbb{R} - \\{0\\}$.
- **Branch Behaviour:** The curve consists of two separate hyperbolic branches in opposite quadrants formed by $x = -b/a$ and $y = 0$. For $a > 0$, $y > 0$ when $x > -b/a$ and $y < 0$ when $x < -b/a$.`,
  },
  {
    id: 'sec-3-10',
    number: '3.10',
    title: 'Trigonometric Functions: y = a sin bx and y = a cos bx',
    learningOutcomes: [
      'Identify amplitude |a|, period 2π/|b|, domain R, range [-|a|, |a|], and key five-point values.',
      'Sketch complete cycles of sine and cosine waves in radians.',
    ],
    content: `For $y = a\\sin bx$ and $y = a\\cos bx$ ($a \\neq 0, b \\neq 0$):

| Property | $y = a\\sin bx$ | $y = a\\cos bx$ |
| :--- | :--- | :--- |
| **Domain** | $\\mathbb{R} = (-\\infty, \\infty)$ | $\\mathbb{R} = (-\\infty, \\infty)$ |
| **Range** | $[-|a|, |a|]$ | $[-|a|, |a|]$ |
| **Amplitude** | $|a|$ | $|a|$ |
| **Fundamental Period** | $T = \\frac{2\\pi}{|b|}$ | $T = \\frac{2\\pi}{|b|}$ |
| **Parity / Symmetry** | Odd (origin symmetry) | Even ($Y$-axis symmetry) |
| **Zeros (for $b=1$)** | $x = n\\pi$ ($n \\in \\mathbb{Z}$) | $x = (2n+1)\\frac{\\pi}{2}$ ($n \\in \\mathbb{Z}$) |`,
  },
  {
    id: 'sec-3-11',
    number: '3.11',
    title: 'Exponential Function: y = eˣ (and y = aˣ)',
    learningOutcomes: [
      'State the domain, range, Y-intercept (0, 1), and horizontal asymptote y = 0 of y = e^x.',
      'Compare exponential growth (a > 1) and exponential decay (a < 1 or 2^-x).',
    ],
    content: `The **natural exponential function** is $y = e^x$ where $e \\approx 2.71828$:

- **Domain:** $(-\\infty, \\infty) = \\mathbb{R}$.
- **Range:** $(0, \\infty)$ — $e^x > 0$ for every real $x$, so the curve never touches or crosses below the $X$-axis.
- **$Y$-intercept:** $(0, 1)$ because $e^0 = 1$. There is **no $X$-intercept**.
- **Horizontal Asymptote:** $y = 0$ (the negative $X$-axis, since $e^x \\to 0^+$ as $x \\to -\\infty$).
- **Monotonicity:** Strictly increasing on $\\mathbb{R}$ for $y = e^x$ and $y = a^x$ ($a > 1$), and strictly decreasing on $\\mathbb{R}$ for $y = a^{-x} = (1/a)^x$ ($a > 1$).`,
  },
  {
    id: 'sec-3-12',
    number: '3.12',
    title: 'Logarithmic Function: y = ln x (and y = logₐ x)',
    learningOutcomes: [
      'Explain why the domain of y = ln x is restricted to x > 0.',
      'Connect y = ln x to y = e^x as its inverse reflection across y = x.',
    ],
    content: `The **natural logarithmic function** $y = \\ln x = \\log_e x$ is the inverse of $y = e^x$:

- **Why $x$ must be positive:** $y = \\ln x \\iff e^y = x$. Since $e^y > 0$ for all real $y$, $x$ must satisfy $x > 0$. Thus **Domain** $= (0, \\infty)$.
- **Range:** $(-\\infty, \\infty) = \\mathbb{R}$.
- **$X$-intercept:** $(1, 0)$ because $\\ln 1 = 0$. There is **no $Y$-intercept**.
- **Vertical Asymptote:** $x = 0$ (the negative $Y$-axis, since $\\ln x \\to -\\infty$ as $x \\to 0^+$).
- **Monotonicity & Reflection:** Strictly increasing on $(0, \\infty)$, and its graph is the mirror image of $y = e^x$ across the line $y = x$.

### Scope Note on Concavity
The official CDC Grade 11 Curve Sketching curriculum (1.4) specifies parity, periodicity, symmetry, monotonicity, and the standard algebraic/trigonometric/exponential/logarithmic curves above without derivative-based concavity or inflection tests. Accordingly, all explanations and solutions here use Grade 11 algebraic and graphical reasoning.`,
  },
];

export const MATH_CHAPTER3_WORKED_EXAMPLES: MathChapter3WorkedExample[] = [
  {
    id: 'we-3-1',
    exampleNumber: 1,
    title: 'Testing Parity and Symmetry',
    concept: 'Even, Odd & Symmetry',
    problem: 'Examine whether $f(x) = x\\cos x + \\sin x$ and $g(x) = x^4 + 3x^2 + 1$ are even or odd, and state their symmetry.',
    steps: [
      'Step 1: Substitute $-x$ into $f(x) = x\\cos x + \\sin x$.\n$$f(-x) = (-x)\\cos(-x) + \\sin(-x)$$',
      'Step 2: Apply $\\cos(-x) = \\cos x$ and $\\sin(-x) = -\\sin x$.\n$$f(-x) = -x\\cos x - \\sin x = -(x\\cos x + \\sin x) = -f(x)$$',
      'Step 3: Substitute $-x$ into $g(x) = x^4 + 3x^2 + 1$.\n$$g(-x) = (-x)^4 + 3(-x)^2 + 1 = x^4 + 3x^2 + 1 = g(x)$$',
    ],
    finalAnswer: '$$f(x) \\text{ is odd (symmetric about the origin)}; \\quad g(x) \\text{ is even (symmetric about the } Y\\text{-axis).}$$',
    conclusion: 'Odd functions satisfy $f(-x) = -f(x)$ with origin symmetry, while even functions satisfy $g(-x) = g(x)$ with $Y$-axis symmetry.',
  },
  {
    id: 'we-3-2',
    exampleNumber: 2,
    title: 'Finding Period and Amplitude',
    concept: 'Periodic Functions',
    problem: 'Find the amplitude and fundamental period of $f(x) = 3\\sin 2x$, and the fundamental period of $g(x) = \\tan\\left(\\frac{3x}{4}\\right)$.',
    steps: [
      'Step 1: Compare $f(x) = 3\\sin 2x$ with $a\\sin bx$ to identify $a = 3$ and $b = 2$.\n$$\\text{Amplitude} = |a| = |3| = 3$$',
      'Step 2: Compute the fundamental period of $f(x)$.\n$$T_f = \\frac{2\\pi}{|b|} = \\frac{2\\pi}{2} = \\pi$$',
      'Step 3: For $g(x) = \\tan\\left(\\frac{3x}{4}\\right)$, use the tangent period formula $T = \\frac{\\pi}{|b|}$ with $b = \\frac{3}{4}$.\n$$T_g = \\frac{\\pi}{3/4} = \\frac{4\\pi}{3}$$',
    ],
    finalAnswer: '$$f(x): \\text{ Amplitude} = 3,\\; T = \\pi; \\qquad g(x): \\; T = \\frac{4\\pi}{3}$$',
    conclusion: 'Sine has base period $2\\pi$ scaled by $1/|b|$, whereas tangent has base period $\\pi$ scaled by $1/|b|$.',
  },
  {
    id: 'we-3-3',
    exampleNumber: 3,
    title: 'Algebraic Proof of Monotonicity',
    concept: 'Increasing & Decreasing Functions',
    problem: 'Prove algebraically that $f(x) = 3 + 5x$ is strictly increasing for all $x \\in \\mathbb{R}$.',
    steps: [
      'Step 1: Choose arbitrary $x_1, x_2 \\in \\mathbb{R}$ with $x_2 > x_1$.\n$$x_2 - x_1 > 0$$',
      'Step 2: Evaluate $f(x_2) - f(x_1)$.\n$$f(x_2) - f(x_1) = (3 + 5x_2) - (3 + 5x_1) = 5(x_2 - x_1)$$',
      'Step 3: Determine the sign of $f(x_2) - f(x_1)$.\n$$5 > 0 \\text{ and } (x_2 - x_1) > 0 \\implies f(x_2) - f(x_1) > 0 \\implies f(x_2) > f(x_1)$$',
    ],
    finalAnswer: '$$f(x) = 3 + 5x \\text{ is strictly increasing on } \\mathbb{R}.$$',
    conclusion: 'Because every pair $x_2 > x_1$ gives $f(x_2) > f(x_1)$, the linear function rises everywhere on $\\mathbb{R}$.',
  },
  {
    id: 'we-3-4',
    exampleNumber: 4,
    title: 'Complete Quadratic Curve Analysis',
    concept: 'Quadratic Parabola',
    problem: 'Analyse and prepare a coordinate table for $y = x^2 - 6x + 5$.',
    steps: [
      'Step 1: Identify $a = 1 > 0$, $b = -6$, $c = 5$. Since $a > 0$, the parabola opens upward.',
      'Step 2: Find the vertex $(x_v, y_v)$.\n$$x_v = -\\frac{-6}{2(1)} = 3, \\qquad y_v = 3^2 - 6(3) + 5 = -4$$',
      'Step 3: Find the $Y$-intercept ($x = 0$) and $X$-intercepts ($y = 0$).\n$$Y\\text{-intercept: } (0, 5); \\qquad x^2 - 6x + 5 = (x-1)(x-5) = 0 \\implies X\\text{-intercepts: } (1, 0), (5, 0)$$',
      'Step 4: Tabulate key points around the axis of symmetry $x = 3$.\n\n| $x$ | $0$ | $1$ | $3$ | $5$ | $6$ |\n|---:|---:|---:|---:|---:|---:|\n| $y$ | $5$ | $0$ | $-4$ | $0$ | $5$ |',
    ],
    finalAnswer: '$$\\text{Vertex: } (3, -4),\\quad \\text{Domain: } \\mathbb{R},\\quad \\text{Range: } [-4, \\infty)$$',
    conclusion: 'The upward-opening parabola has minimum value $-4$ at $x = 3$ and crosses the $X$-axis at $x = 1$ and $x = 5$.',
  },
  {
    id: 'we-3-5',
    exampleNumber: 5,
    title: 'Rational Function Asymptotes & Table',
    concept: 'Rational Function 1/(ax + b)',
    problem: 'Determine the domain, asymptotes, intercepts, and coordinate table for $y = \\frac{1}{x - 3}$.',
    steps: [
      'Step 1: Set denominator to zero to find the excluded point and vertical asymptote.\n$$x - 3 = 0 \\implies x = 3$$',
      'Step 2: Find the horizontal asymptote and $Y$-intercept ($x = 0$).\n$$\\text{Horizontal asymptote: } y = 0; \\qquad x = 0 \\implies y = -\\frac{1}{3} \\text{ so } \\left(0, -\\frac{1}{3}\\right)$$',
      'Step 3: Evaluate sample points on both sides of $x = 3$.\n\n| $x$ | $1$ | $2$ | $3$ | $4$ | $5$ |\n|---:|---:|---:|---:|---:|---:|\n| $y$ | $-0.5$ | $-1$ | Undefined | $1$ | $0.5$ |',
    ],
    finalAnswer: '$$\\text{Domain: } \\mathbb{R} - \\{3\\},\\quad \\text{Range: } \\mathbb{R} - \\{0\\},\\quad \\text{Asymptotes: } x = 3,\\; y = 0$$',
    conclusion: 'The curve lies in the upper-right region ($x > 3, y > 0$) and lower-left region ($x < 3, y < 0$) relative to $x = 3$ and $y = 0$.',
  },
  {
    id: 'we-3-6',
    exampleNumber: 6,
    title: 'Exponential & Logarithmic Comparison',
    concept: 'Exponential & Logarithmic Curves',
    problem: 'Compare the domain, range, intercepts, and asymptotes of $y = e^x$ and $y = \\ln x$.',
    steps: [
      'Step 1: State the properties of $y = e^x$.\n$$\\text{Domain: } \\mathbb{R}, \\quad \\text{Range: } (0, \\infty), \\quad Y\\text{-intercept: } (0, 1), \\quad \\text{Horizontal asymptote: } y = 0$$',
      'Step 2: Interchange domain/range and coordinates for the inverse $y = \\ln x$.\n$$\\text{Domain: } (0, \\infty), \\quad \\text{Range: } \\mathbb{R}, \\quad X\\text{-intercept: } (1, 0), \\quad \\text{Vertical asymptote: } x = 0$$',
      'Step 3: Compare key coordinates.\n\n| $x$ (for $e^x$) | $-1$ | $0$ | $1$ |\n|---:|---:|---:|---:|\n| $e^x$ | $e^{-1} \\approx 0.37$ | $1$ | $e \\approx 2.72$ |\n| $\\ln(e^x)$ | $-1$ | $0$ | $1$ |',
    ],
    finalAnswer: '$$y = e^x \\text{ and } y = \\ln x \\text{ are reflections of each other across } y = x.$$',
    conclusion: 'Both functions are strictly increasing on their domains, with $y = e^x$ bounded below by $y = 0$ and $y = \\ln x$ restricted to $x > 0$.',
  },
];

export const MATH_CHAPTER3_EXERCISE_3_1: MathChapter3QuestionItem[] = [
  // Q1(a)-(f)
  {
    id: 'ex3-1-q1a',
    exerciseNumber: '3.1',
    questionNumber: '1',
    subQuestionNumber: '(a)',
    title: 'Parity of x sin x + cos x',
    prompt: 'Examine whether $f(x) = x\\sin x + \\cos x$ is even, odd, or neither.',
    method: 'Parity Test f(-x)',
    steps: [
      'Step 1: Replace $x$ with $-x$ in $f(x) = x\\sin x + \\cos x$.\n$$f(-x) = (-x)\\sin(-x) + \\cos(-x)$$',
      'Step 2: Use $\\sin(-x) = -\\sin x$ and $\\cos(-x) = \\cos x$.\n$$f(-x) = (-x)(-\\sin x) + \\cos x = x\\sin x + \\cos x = f(x)$$',
    ],
    finalAnswer: '$$f(x) = x\\sin x + \\cos x \\text{ is an even function.}$$',
    conclusion: 'Since $f(-x) = f(x)$, the graph is symmetric about the $Y$-axis.',
    difficulty: 'easy',
  },
  {
    id: 'ex3-1-q1b',
    exerciseNumber: '3.1',
    questionNumber: '1',
    subQuestionNumber: '(b)',
    title: 'Parity of 5x⁴ + sin² x',
    prompt: 'Examine whether $f(x) = 5x^4 + \\sin^2 x$ is even, odd, or neither.',
    method: 'Parity Test f(-x)',
    steps: [
      'Step 1: Substitute $-x$ into $f(x) = 5x^4 + (\\sin x)^2$.\n$$f(-x) = 5(-x)^4 + (\\sin(-x))^2$$',
      'Step 2: Simplify using $(-x)^4 = x^4$ and $(-\\sin x)^2 = \\sin^2 x$.\n$$f(-x) = 5x^4 + \\sin^2 x = f(x)$$',
    ],
    finalAnswer: '$$f(x) = 5x^4 + \\sin^2 x \\text{ is an even function.}$$',
    conclusion: 'Both $5x^4$ and $\\sin^2 x$ are even terms, so their sum is even.',
    difficulty: 'easy',
  },
  {
    id: 'ex3-1-q1c',
    exerciseNumber: '3.1',
    questionNumber: '1',
    subQuestionNumber: '(c)',
    title: 'Parity of √(1 + x²) - √(1 - x²)',
    prompt: 'Examine whether $f(x) = \\sqrt{1 + x^2} - \\sqrt{1 - x^2}$ is even, odd, or neither.',
    method: 'Parity Test f(-x)',
    steps: [
      'Step 1: Note the symmetric domain $1 - x^2 \\ge 0 \\implies x \\in [-1, 1]$, and replace $x$ with $-x$.\n$$f(-x) = \\sqrt{1 + (-x)^2} - \\sqrt{1 - (-x)^2}$$',
      'Step 2: Simplify $(-x)^2 = x^2$.\n$$f(-x) = \\sqrt{1 + x^2} - \\sqrt{1 - x^2} = f(x)$$',
    ],
    finalAnswer: '$$f(x) = \\sqrt{1 + x^2} - \\sqrt{1 - x^2} \\text{ is an even function.}$$',
    conclusion: 'The expression depends only on $x^2$, so $f(-x) = f(x)$ on $[-1, 1]$.',
    difficulty: 'easy',
  },
  {
    id: 'ex3-1-q1d',
    exerciseNumber: '3.1',
    questionNumber: '1',
    subQuestionNumber: '(d)',
    title: 'Parity of √(1 + x) - √(1 - x)',
    prompt: 'Examine whether $f(x) = \\sqrt{1 + x} - \\sqrt{1 - x}$ is even, odd, or neither.',
    method: 'Parity Test f(-x)',
    steps: [
      'Step 1: Note the symmetric domain $x \\in [-1, 1]$, and substitute $-x$.\n$$f(-x) = \\sqrt{1 + (-x)} - \\sqrt{1 - (-x)} = \\sqrt{1 - x} - \\sqrt{1 + x}$$',
      'Step 2: Factor out $-1$ to compare with $f(x)$.\n$$f(-x) = -\\left(\\sqrt{1 + x} - \\sqrt{1 - x}\\right) = -f(x)$$',
    ],
    finalAnswer: '$$f(x) = \\sqrt{1 + x} - \\sqrt{1 - x} \\text{ is an odd function.}$$',
    conclusion: 'Since $f(-x) = -f(x)$ on $[-1, 1]$, the function is odd and symmetric about the origin.',
    difficulty: 'medium',
  },
  {
    id: 'ex3-1-q1e',
    exerciseNumber: '3.1',
    questionNumber: '1',
    subQuestionNumber: '(e)',
    title: 'Parity of 10ˣ - 10⁻ˣ',
    prompt: 'Examine whether $f(x) = 10^x - 10^{-x}$ is even, odd, or neither.',
    method: 'Parity Test f(-x)',
    steps: [
      'Step 1: Substitute $-x$ into $f(x)$.\n$$f(-x) = 10^{-x} - 10^{-(-x)} = 10^{-x} - 10^x$$',
      'Step 2: Factor out $-1$.\n$$f(-x) = -(10^x - 10^{-x}) = -f(x)$$',
    ],
    finalAnswer: '$$f(x) = 10^x - 10^{-x} \\text{ is an odd function.}$$',
    conclusion: 'Negating $x$ swaps the two terms and reverses the sign of the difference.',
    difficulty: 'easy',
  },
  {
    id: 'ex3-1-q1f',
    exerciseNumber: '3.1',
    questionNumber: '1',
    subQuestionNumber: '(f)',
    title: 'Parity of (eˣ - e⁻ˣ)/(eˣ + e⁻ˣ)',
    prompt: 'Examine whether $f(x) = \\frac{e^x - e^{-x}}{e^x + e^{-x}}$ is even, odd, or neither.',
    method: 'Parity Test f(-x)',
    steps: [
      'Step 1: Substitute $-x$ into numerator and denominator.\n$$f(-x) = \\frac{e^{-x} - e^{-(-x)}}{e^{-x} + e^{-(-x)}} = \\frac{e^{-x} - e^x}{e^{-x} + e^x}$$',
      'Step 2: Factor $-1$ from the numerator.\n$$f(-x) = -\\frac{e^x - e^{-x}}{e^x + e^{-x}} = -f(x)$$',
    ],
    finalAnswer: '$$f(x) = \\frac{e^x - e^{-x}}{e^x + e^{-x}} \\text{ is an odd function.}$$',
    conclusion: 'The ratio of an odd numerator to an even denominator is an odd function (this is $\\tanh x$).',
    difficulty: 'medium',
  },
  // Q2(a)-(d)
  {
    id: 'ex3-1-q2a',
    exerciseNumber: '3.1',
    questionNumber: '2',
    subQuestionNumber: '(a)',
    title: 'Symmetry of f(x) = x⁴ + 3x² + 1',
    prompt: 'Test the symmetry of $f(x) = x^4 + 3x^2 + 1$.',
    method: 'Symmetry Test',
    steps: [
      'Step 1: Replace $x$ with $-x$.\n$$f(-x) = (-x)^4 + 3(-x)^2 + 1 = x^4 + 3x^2 + 1 = f(x)$$',
    ],
    finalAnswer: '$$f(x) = x^4 + 3x^2 + 1 \\text{ is symmetric about the } Y\\text{-axis.}$$',
    conclusion: 'Because $f(-x) = f(x)$, the curve is invariant under reflection across the $Y$-axis.',
    difficulty: 'easy',
  },
  {
    id: 'ex3-1-q2b',
    exerciseNumber: '3.1',
    questionNumber: '2',
    subQuestionNumber: '(b)',
    title: 'Symmetry of f(x) = cos x on [-π/2, π/2]',
    prompt: 'Test the symmetry of $f(x) = \\cos x$ ($-\\frac{\\pi}{2} \\le x \\le \\frac{\\pi}{2}$).',
    method: 'Symmetry Test',
    steps: [
      'Step 1: Note the interval $[-\\pi/2, \\pi/2]$ is symmetric about $0$, and evaluate $f(-x)$.\n$$f(-x) = \\cos(-x) = \\cos x = f(x)$$',
    ],
    finalAnswer: '$$f(x) = \\cos x \\text{ on } [-\\pi/2, \\pi/2] \\text{ is symmetric about the } Y\\text{-axis.}$$',
    conclusion: 'Cosine is an even function on a symmetric domain, so its graph is symmetric about the $Y$-axis.',
    difficulty: 'easy',
  },
  {
    id: 'ex3-1-q2c',
    exerciseNumber: '3.1',
    questionNumber: '2',
    subQuestionNumber: '(c)',
    title: 'Symmetry of f(x) = x³ - x',
    prompt: 'Test the symmetry of $f(x) = x^3 - x$.',
    method: 'Symmetry Test',
    steps: [
      'Step 1: Replace $x$ with $-x$.\n$$f(-x) = (-x)^3 - (-x) = -x^3 + x$$',
      'Step 2: Factor out $-1$.\n$$f(-x) = -(x^3 - x) = -f(x)$$',
    ],
    finalAnswer: '$$f(x) = x^3 - x \\text{ is symmetric about the origin } (0, 0).$$',
    conclusion: 'Because $f(-x) = -f(x)$, rotating the graph $180^\\circ$ about the origin maps it onto itself.',
    difficulty: 'easy',
  },
  {
    id: 'ex3-1-q2d',
    exerciseNumber: '3.1',
    questionNumber: '2',
    subQuestionNumber: '(d)',
    title: 'Symmetry of f(x) = 4 - x²',
    prompt: 'Test the symmetry of $f(x) = 4 - x^2$.',
    method: 'Symmetry Test',
    steps: [
      'Step 1: Replace $x$ with $-x$.\n$$f(-x) = 4 - (-x)^2 = 4 - x^2 = f(x)$$',
    ],
    finalAnswer: '$$f(x) = 4 - x^2 \\text{ is symmetric about the } Y\\text{-axis.}$$',
    conclusion: 'Its vertex is $(0, 4)$ on the $Y$-axis, which serves as the axis of symmetry.',
    difficulty: 'easy',
  },
  // Q3(a)-(e)
  {
    id: 'ex3-1-q3a',
    exerciseNumber: '3.1',
    questionNumber: '3',
    subQuestionNumber: '(a)',
    title: 'Periodicity of f(x) = sin 2x',
    prompt: 'Test the periodicity of $f(x) = \\sin 2x$ and find its fundamental period.',
    method: 'Periodicity Test f(x + T) = f(x)',
    steps: [
      'Step 1: Use $T = \\frac{2\\pi}{|b|}$ with $b = 2$ to get $T = \\frac{2\\pi}{2} = \\pi$.',
      'Step 2: Verify $f(x + \\pi) = f(x)$.\n$$f(x + \\pi) = \\sin 2(x + \\pi) = \\sin(2x + 2\\pi) = \\sin 2x = f(x)$$',
    ],
    finalAnswer: '$$f(x) = \\sin 2x \\text{ is periodic with fundamental period } T = \\pi.$$',
    conclusion: 'Doubling the coefficient of $x$ halves the fundamental period from $2\\pi$ to $\\pi$.',
    difficulty: 'easy',
  },
  {
    id: 'ex3-1-q3b',
    exerciseNumber: '3.1',
    questionNumber: '3',
    subQuestionNumber: '(b)',
    title: 'Periodicity of f(x) = cos πx',
    prompt: 'Test the periodicity of $f(x) = \\cos \\pi x$ and find its fundamental period.',
    method: 'Periodicity Test f(x + T) = f(x)',
    steps: [
      'Step 1: With $b = \\pi$, compute $T = \\frac{2\\pi}{|\\pi|} = 2$.',
      'Step 2: Verify $f(x + 2) = f(x)$.\n$$f(x + 2) = \\cos \\pi(x + 2) = \\cos(\\pi x + 2\\pi) = \\cos \\pi x = f(x)$$',
    ],
    finalAnswer: '$$f(x) = \\cos \\pi x \\text{ is periodic with fundamental period } T = 2.$$',
    conclusion: 'The $\\pi$ factor cancels in $2\\pi/\\pi$, yielding a rational fundamental period of $2$.',
    verifiedNotes: 'Source OCR printed "cos x" while its working divided by π to get period 2π/π = 2, confirming the intended function is cos(πx).',
    difficulty: 'medium',
  },
  {
    id: 'ex3-1-q3c',
    exerciseNumber: '3.1',
    questionNumber: '3',
    subQuestionNumber: '(c)',
    title: 'Periodicity of f(x) = tan(x/4)',
    prompt: 'Test the periodicity of $f(x) = \\tan\\left(\\frac{x}{4}\\right)$ and find its fundamental period.',
    method: 'Periodicity Test f(x + T) = f(x)',
    steps: [
      'Step 1: For tangent, $T = \\frac{\\pi}{|b|}$ with $b = \\frac{1}{4}$, so $T = \\frac{\\pi}{1/4} = 4\\pi$.',
      'Step 2: Verify $f(x + 4\\pi) = f(x)$.\n$$f(x + 4\\pi) = \\tan\\left(\\frac{x + 4\\pi}{4}\\right) = \\tan\\left(\\frac{x}{4} + \\pi\\right) = \\tan\\left(\\frac{x}{4}\\right) = f(x)$$',
    ],
    finalAnswer: '$$f(x) = \\tan\\left(\\frac{x}{4}\\right) \\text{ is periodic with fundamental period } T = 4\\pi.$$',
    conclusion: 'Multiplying $x$ by $1/4$ stretches the tangent period $\\pi$ by a factor of $4$ to $4\\pi$.',
    difficulty: 'easy',
  },
  {
    id: 'ex3-1-q3d',
    exerciseNumber: '3.1',
    questionNumber: '3',
    subQuestionNumber: '(d)',
    title: 'Periodicity of f(x) = sin(ax + b)',
    prompt: 'Test the periodicity of $f(x) = \\sin(ax + b)$ ($a \\neq 0$) and find its fundamental period.',
    method: 'Periodicity Test f(x + T) = f(x)',
    steps: [
      'Step 1: Set $T = \\frac{2\\pi}{|a|}$ (for $a > 0$, $T = \\frac{2\\pi}{a}$).',
      'Step 2: Verify $f\\left(x + \\frac{2\\pi}{|a|}\\right) = f(x)$.\n$$f\\left(x + \\frac{2\\pi}{|a|}\\right) = \\sin\\left(a\\left(x + \\frac{2\\pi}{|a|}\\right) + b\\right) = \\sin(ax + b \\pm 2\\pi) = \\sin(ax + b) = f(x)$$',
    ],
    finalAnswer: '$$f(x) = \\sin(ax + b) \\text{ is periodic with fundamental period } T = \\frac{2\\pi}{|a|}.$$',
    conclusion: 'The phase constant $b$ shifts the wave horizontally without affecting the period $2\\pi/|a|$.',
    difficulty: 'medium',
  },
  {
    id: 'ex3-1-q3e',
    exerciseNumber: '3.1',
    questionNumber: '3',
    subQuestionNumber: '(e)',
    title: 'Periodicity of f(x) = sin x + cos x',
    prompt: 'Test the periodicity of $f(x) = \\sin x + \\cos x$ and find its fundamental period.',
    method: 'Periodicity Test f(x + T) = f(x)',
    steps: [
      'Step 1: Both $\\sin x$ and $\\cos x$ have fundamental period $2\\pi$.',
      'Step 2: Verify $f(x + 2\\pi) = f(x)$.\n$$f(x + 2\\pi) = \\sin(x + 2\\pi) + \\cos(x + 2\\pi) = \\sin x + \\cos x = f(x)$$',
    ],
    finalAnswer: '$$f(x) = \\sin x + \\cos x \\text{ is periodic with fundamental period } T = 2\\pi.$$',
    conclusion: 'Writing $\\sin x + \\cos x = \\sqrt{2}\\sin(x + \\pi/4)$ also confirms the smallest positive period is $2\\pi$.',
    difficulty: 'easy',
  },
  // Q4(a)-(b)
  {
    id: 'ex3-1-q4a',
    exerciseNumber: '3.1',
    questionNumber: '4',
    subQuestionNumber: '(a)',
    title: 'Prove f(x) = 3 + 5x is Increasing',
    prompt: 'Prove that $f(x) = 3 + 5x$ is increasing for all $x \\in \\mathbb{R}$.',
    method: 'Algebraic Monotonicity Proof',
    steps: [
      'Step 1: Let $x_1, x_2 \\in \\mathbb{R}$ with $x_2 > x_1$.\n$$x_2 - x_1 > 0$$',
      'Step 2: Subtract $f(x_1)$ from $f(x_2)$.\n$$f(x_2) - f(x_1) = (3 + 5x_2) - (3 + 5x_1) = 5(x_2 - x_1) > 0$$',
      'Step 3: Conclude the inequality.\n$$f(x_2) > f(x_1)$$',
    ],
    finalAnswer: '$$f(x) = 3 + 5x \\text{ is strictly increasing for all } x \\in \\mathbb{R}.$$',
    conclusion: 'Positive slope $5 > 0$ ensures $f(x_2) > f(x_1)$ whenever $x_2 > x_1$.',
    difficulty: 'easy',
  },
  {
    id: 'ex3-1-q4b',
    exerciseNumber: '3.1',
    questionNumber: '4',
    subQuestionNumber: '(b)',
    title: 'Prove f(x) = 5 - 4x is Decreasing',
    prompt: 'Prove that $f(x) = 5 - 4x$ is decreasing for all $x \\in \\mathbb{R}$.',
    method: 'Algebraic Monotonicity Proof',
    steps: [
      'Step 1: Let $x_1, x_2 \\in \\mathbb{R}$ with $x_2 > x_1$.\n$$x_2 - x_1 > 0$$',
      'Step 2: Compute $f(x_1) - f(x_2)$.\n$$f(x_1) - f(x_2) = (5 - 4x_1) - (5 - 4x_2) = 4(x_2 - x_1) > 0$$',
      'Step 3: Conclude the inequality.\n$$f(x_1) > f(x_2) \\iff f(x_2) < f(x_1)$$',
    ],
    finalAnswer: '$$f(x) = 5 - 4x \\text{ is strictly decreasing for all } x \\in \\mathbb{R}.$$',
    conclusion: 'Negative slope $-4 < 0$ ensures $f(x_2) < f(x_1)$ whenever $x_2 > x_1$.',
    difficulty: 'easy',
  },
  // Q5(a)(i)-(viii)
  {
    id: 'ex3-1-q5ai',
    exerciseNumber: '3.1',
    questionNumber: '5(a)',
    subQuestionNumber: '(i)',
    title: 'Graph of y = x² - 2x',
    prompt: 'Draw the graph of $y = x^2 - 2x$ by analysing its vertex, intercepts, domain, and range.',
    method: 'Quadratic Parabola Analysis',
    steps: [
      'Step 1: Identify $a = 1 > 0$, $b = -2$, $c = 0$. The graph is an upward-opening parabola.',
      'Step 2: Find the vertex.\n$$x_v = -\\frac{-2}{2(1)} = 1, \\qquad y_v = 1^2 - 2(1) = -1 \\implies \\text{Vertex } (1, -1)$$',
      'Step 3: Find the intercepts.\n$$x = 0 \\implies y = 0; \\qquad y = 0 \\implies x(x - 2) = 0 \\implies (0, 0) \\text{ and } (2, 0)$$',
      'Step 4: Complete the square for range and tabulate coordinates.\n$$y = (x - 1)^2 - 1 \\ge -1$$\n\n| $x$ | $-1$ | $0$ | $1$ | $2$ | $3$ |\n|---:|---:|---:|---:|---:|---:|\n| $y$ | $3$ | $0$ | $-1$ | $0$ | $3$ |',
    ],
    finalAnswer: '$$\\text{Upward parabola, Vertex } (1, -1),\\; X\\text{-intercepts } (0, 0), (2, 0),\\; \\text{Domain } \\mathbb{R},\\; \\text{Range } [-1, \\infty)$$',
    conclusion: 'The parabola is symmetric about $x = 1$ with minimum value $-1$.',
    difficulty: 'easy',
  },
  {
    id: 'ex3-1-q5aii',
    exerciseNumber: '3.1',
    questionNumber: '5(a)',
    subQuestionNumber: '(ii)',
    title: 'Graph of y = 3x - x²',
    prompt: 'Draw the graph of $y = 3x - x^2$ by analysing its vertex, intercepts, domain, and range.',
    method: 'Quadratic Parabola Analysis',
    steps: [
      'Step 1: Rewrite as $y = -x^2 + 3x$ ($a = -1 < 0$, $b = 3$, $c = 0$). The parabola opens downward.',
      'Step 2: Find the vertex.\n$$x_v = -\\frac{3}{2(-1)} = \\frac{3}{2}, \\qquad y_v = 3\\left(\\frac{3}{2}\\right) - \\left(\\frac{3}{2}\\right)^2 = \\frac{9}{4} \\implies \\text{Vertex } \\left(\\frac{3}{2}, \\frac{9}{4}\\right)$$',
      'Step 3: Find the intercepts.\n$$x = 0 \\implies y = 0; \\qquad y = 0 \\implies x(3 - x) = 0 \\implies (0, 0) \\text{ and } (3, 0)$$',
      'Step 4: Express in vertex form and tabulate values.\n$$y - \\frac{9}{4} = -\\left(x - \\frac{3}{2}\\right)^2 \\le 0 \\implies y \\le \\frac{9}{4}$$\n\n| $x$ | $0$ | $1$ | $1.5$ | $2$ | $3$ |\n|---:|---:|---:|---:|---:|---:|\n| $y$ | $0$ | $2$ | $2.25$ | $2$ | $0$ |',
    ],
    finalAnswer: '$$\\text{Downward parabola, Vertex } \\left(\\frac{3}{2}, \\frac{9}{4}\\right),\\; X\\text{-intercepts } (0, 0), (3, 0),\\; \\text{Domain } \\mathbb{R},\\; \\text{Range } \\left(-\\infty, \\frac{9}{4}\\right]$$',
    conclusion: 'Because $a = -1 < 0$, the parabola opens downward with maximum value $9/4$ at $x = 3/2$.',
    verifiedNotes: 'Source text printed range as [9/4, ∞) and wrote (x - 9/4)²; corrected transparently to (-∞, 9/4] and (x - 3/2)².',
    difficulty: 'medium',
  },
  {
    id: 'ex3-1-q5aiii',
    exerciseNumber: '3.1',
    questionNumber: '5(a)',
    subQuestionNumber: '(iii)',
    title: 'Graph of y = x² - 6x + 5',
    prompt: 'Draw the graph of $y = x^2 - 6x + 5$ by analysing its vertex, intercepts, domain, and range.',
    method: 'Quadratic Parabola Analysis',
    steps: [
      'Step 1: Identify $a = 1 > 0$, $b = -6$, $c = 5$. The parabola opens upward.',
      'Step 2: Find the vertex.\n$$x_v = -\\frac{-6}{2(1)} = 3, \\qquad y_v = 3^2 - 6(3) + 5 = -4 \\implies \\text{Vertex } (3, -4)$$',
      'Step 3: Find the $Y$-intercept and $X$-intercepts.\n$$x = 0 \\implies (0, 5); \\qquad (x - 1)(x - 5) = 0 \\implies (1, 0), (5, 0)$$',
      'Step 4: Tabulate key points.\n\n| $x$ | $0$ | $1$ | $3$ | $5$ | $6$ |\n|---:|---:|---:|---:|---:|---:|\n| $y$ | $5$ | $0$ | $-4$ | $0$ | $5$ |',
    ],
    finalAnswer: '$$\\text{Upward parabola, Vertex } (3, -4),\\; X\\text{-intercepts } (1, 0), (5, 0),\\; Y\\text{-intercept } (0, 5),\\; \\text{Range } [-4, \\infty)$$',
    conclusion: 'The parabola has domain $\\mathbb{R}$, axis of symmetry $x = 3$, and minimum $-4$.',
    difficulty: 'easy',
  },
  {
    id: 'ex3-1-q5aiv',
    exerciseNumber: '3.1',
    questionNumber: '5(a)',
    subQuestionNumber: '(iv)',
    title: 'Graph of y = x² + 4x + 3',
    prompt: 'Draw the graph of $y = x^2 + 4x + 3$ by analysing its vertex, intercepts, domain, and range.',
    method: 'Quadratic Parabola Analysis',
    steps: [
      'Step 1: Identify $a = 1 > 0$, $b = 4$, $c = 3$. The parabola opens upward.',
      'Step 2: Find the vertex.\n$$x_v = -\\frac{4}{2(1)} = -2, \\qquad y_v = (-2)^2 + 4(-2) + 3 = -1 \\implies \\text{Vertex } (-2, -1)$$',
      'Step 3: Find the intercepts.\n$$x = 0 \\implies (0, 3); \\qquad (x + 1)(x + 3) = 0 \\implies (-1, 0), (-3, 0)$$',
      'Step 4: Tabulate key points.\n\n| $x$ | $-4$ | $-3$ | $-2$ | $-1$ | $0$ |\n|---:|---:|---:|---:|---:|---:|\n| $y$ | $3$ | $0$ | $-1$ | $0$ | $3$ |',
    ],
    finalAnswer: '$$\\text{Upward parabola, Vertex } (-2, -1),\\; X\\text{-intercepts } (-3, 0), (-1, 0),\\; Y\\text{-intercept } (0, 3),\\; \\text{Range } [-1, \\infty)$$',
    conclusion: 'Symmetric about $x = -2$ with minimum value $-1$.',
    verifiedNotes: 'Source figure mislabelled Y-intercept (0, 3) as (0, 5); corrected to (0, 3).',
    difficulty: 'easy',
  },
  {
    id: 'ex3-1-q5av',
    exerciseNumber: '3.1',
    questionNumber: '5(a)',
    subQuestionNumber: '(v)',
    title: 'Graph of f(x) = -x² + 4x - 3',
    prompt: 'Draw the graph of $f(x) = -x^2 + 4x - 3$ by analysing its vertex, intercepts, domain, and range.',
    method: 'Quadratic Parabola Analysis',
    steps: [
      'Step 1: Identify $a = -1 < 0$, $b = 4$, $c = -3$. The parabola opens downward.',
      'Step 2: Find the vertex.\n$$x_v = -\\frac{4}{2(-1)} = 2, \\qquad y_v = -(2)^2 + 4(2) - 3 = 1 \\implies \\text{Vertex } (2, 1)$$',
      'Step 3: Find the intercepts.\n$$x = 0 \\implies (0, -3); \\qquad -(x - 1)(x - 3) = 0 \\implies (1, 0), (3, 0)$$',
      'Step 4: Tabulate key points.\n\n| $x$ | $0$ | $1$ | $2$ | $3$ | $4$ |\n|---:|---:|---:|---:|---:|---:|\n| $y$ | $-3$ | $0$ | $1$ | $0$ | $-3$ |',
    ],
    finalAnswer: '$$\\text{Downward parabola, Vertex } (2, 1),\\; X\\text{-intercepts } (1, 0), (3, 0),\\; Y\\text{-intercept } (0, -3),\\; \\text{Range } (-\\infty, 1]$$',
    conclusion: 'Opens downward with maximum value $1$ at $x = 2$.',
    difficulty: 'easy',
  },
  {
    id: 'ex3-1-q5avi',
    exerciseNumber: '3.1',
    questionNumber: '5(a)',
    subQuestionNumber: '(vi)',
    title: 'Graph of f(x) = 9 - (x - 2)²',
    prompt: 'Draw the graph of $f(x) = 9 - (x - 2)^2$ by analysing its vertex, intercepts, domain, and range.',
    method: 'Quadratic Parabola Analysis',
    steps: [
      'Step 1: Expand $y = 9 - (x - 2)^2 = -x^2 + 4x + 5$ ($a = -1 < 0$, downward parabola).',
      'Step 2: Read the vertex directly from vertex form $y - 9 = -(x - 2)^2$.\n$$\\text{Vertex: } (2, 9)$$',
      'Step 3: Find the intercepts.\n$$x = 0 \\implies y = 9 - 4 = 5 \\text{ so } (0, 5); \\qquad (x - 2)^2 = 9 \\implies x = -1, 5 \\text{ so } (-1, 0), (5, 0)$$',
      'Step 4: Tabulate key points.\n\n| $x$ | $-1$ | $0$ | $2$ | $4$ | $5$ |\n|---:|---:|---:|---:|---:|---:|\n| $y$ | $0$ | $5$ | $9$ | $5$ | $0$ |',
    ],
    finalAnswer: '$$\\text{Downward parabola, Vertex } (2, 9),\\; X\\text{-intercepts } (-1, 0), (5, 0),\\; Y\\text{-intercept } (0, 5),\\; \\text{Range } (-\\infty, 9]$$',
    conclusion: 'Maximum value $9$ occurs at $x = 2$, and the curve crosses the $X$-axis at $-1$ and $5$.',
    difficulty: 'easy',
  },
  {
    id: 'ex3-1-q5avii',
    exerciseNumber: '3.1',
    questionNumber: '5(a)',
    subQuestionNumber: '(vii)',
    title: 'Graph of f(x) = (x + 3)² - 4',
    prompt: 'Draw the graph of $f(x) = (x + 3)^2 - 4$ by analysing its vertex, intercepts, domain, and range.',
    method: 'Quadratic Parabola Analysis',
    steps: [
      'Step 1: Expand $y = (x + 3)^2 - 4 = x^2 + 6x + 5$ ($a = 1 > 0$, upward parabola).',
      'Step 2: Read the vertex directly from $y + 4 = (x + 3)^2$.\n$$\\text{Vertex: } (-3, -4)$$',
      'Step 3: Find the intercepts.\n$$x = 0 \\implies (0, 5); \\qquad (x + 3)^2 = 4 \\implies x = -1, -5 \\text{ so } (-5, 0), (-1, 0)$$',
      'Step 4: Tabulate key points.\n\n| $x$ | $-5$ | $-4$ | $-3$ | $-1$ | $0$ |\n|---:|---:|---:|---:|---:|---:|\n| $y$ | $0$ | $-3$ | $-4$ | $0$ | $5$ |',
    ],
    finalAnswer: '$$\\text{Upward parabola, Vertex } (-3, -4),\\; X\\text{-intercepts } (-5, 0), (-1, 0),\\; Y\\text{-intercept } (0, 5),\\; \\text{Range } [-4, \\infty)$$',
    conclusion: 'Minimum value $-4$ occurs at $x = -3$, symmetric about $x = -3$.',
    difficulty: 'easy',
  },
  {
    id: 'ex3-1-q5aviii',
    exerciseNumber: '3.1',
    questionNumber: '5(a)',
    subQuestionNumber: '(viii)',
    title: 'Graph of f(x) = (x - 3)²',
    prompt: 'Draw the graph of $f(x) = (x - 3)^2$ by analysing its vertex, intercepts, domain, and range.',
    method: 'Quadratic Parabola Analysis',
    steps: [
      'Step 1: Expand $y = (x - 3)^2 = x^2 - 6x + 9$ ($a = 1 > 0$, upward parabola).',
      'Step 2: Read the vertex.\n$$\\text{Vertex: } (3, 0)$$',
      'Step 3: Find the intercepts.\n$$x = 0 \\implies (0, 9); \\qquad y = 0 \\implies x = 3 \\text{ (touches } X\\text{-axis at } (3, 0)\\text{)}$$',
      'Step 4: Tabulate key points.\n\n| $x$ | $0$ | $1$ | $3$ | $5$ | $6$ |\n|---:|---:|---:|---:|---:|---:|\n| $y$ | $9$ | $4$ | $0$ | $4$ | $9$ |',
    ],
    finalAnswer: '$$\\text{Upward parabola tangent to } X\\text{-axis at Vertex } (3, 0),\\; Y\\text{-intercept } (0, 9),\\; \\text{Range } [0, \\infty)$$',
    conclusion: 'Because $(x - 3)^2 \\ge 0$ for all $x \\in \\mathbb{R}$, the parabola never goes below the $X$-axis.',
    verifiedNotes: 'Source text printed (x + 3)² ≥ 0 in step (vi); corrected to (x - 3)² ≥ 0.',
    difficulty: 'easy',
  },
  // Q5(b)(i)-(iii)
  {
    id: 'ex3-1-q5bi',
    exerciseNumber: '3.1',
    questionNumber: '5(b)',
    subQuestionNumber: '(i)',
    title: 'Graph of y = 1/x',
    prompt: 'Draw the graph of $y = \\frac{1}{x}$ by analysing its asymptotes, symmetry, domain, and range.',
    method: 'Rational Function 1/(ax + b)',
    steps: [
      'Step 1: Find the asymptotes.\n$$x = 0 \\text{ (} Y\\text{-axis) is the vertical asymptote}; \\qquad y = 0 \\text{ (} X\\text{-axis) is the horizontal asymptote.}$$',
      'Step 2: Note domain, range, and odd symmetry ($f(-x) = -1/x = -f(x)$).\n$$\\text{Domain: } \\mathbb{R} - \\{0\\}, \\qquad \\text{Range: } \\mathbb{R} - \\{0\\}$$',
      'Step 3: Tabulate points in the 1st and 3rd quadrants.\n\n| $x$ | $-2$ | $-1$ | $-0.5$ | $0.5$ | $1$ | $2$ |\n|---:|---:|---:|---:|---:|---:|---:|\n| $y$ | $-0.5$ | $-1$ | $-2$ | $2$ | $1$ | $0.5$ |',
    ],
    finalAnswer: '$$\\text{Rectangular hyperbola in Q1 and Q3; Asymptotes } x = 0, y = 0; \\text{ Domain and Range } \\mathbb{R} - \\{0\\}$$',
    conclusion: 'The two branches lie in opposite quadrants (Q1 and Q3) and approach both coordinate axes asymptotically.',
    verifiedNotes: 'Source text misstated domain and range as (0, ∞); corrected to R - {0}.',
    difficulty: 'easy',
  },
  {
    id: 'ex3-1-q5bii',
    exerciseNumber: '3.1',
    questionNumber: '5(b)',
    subQuestionNumber: '(ii)',
    title: 'Graph of y = 1/(x - 3)',
    prompt: 'Draw the graph of $y = \\frac{1}{x - 3}$ by analysing its asymptotes, intercepts, domain, and range.',
    method: 'Rational Function 1/(ax + b)',
    steps: [
      'Step 1: Set denominator $x - 3 = 0$ for the vertical asymptote.\n$$\\text{Vertical asymptote: } x = 3, \\qquad \\text{Horizontal asymptote: } y = 0$$',
      'Step 2: Find the $Y$-intercept ($x = 0$).\n$$y = \\frac{1}{0 - 3} = -\\frac{1}{3} \\implies \\left(0, -\\frac{1}{3}\\right)$$',
      'Step 3: Tabulate sample points on either side of $x = 3$.\n\n| $x$ | $1$ | $2$ | $3$ | $4$ | $5$ |\n|---:|---:|---:|---:|---:|---:|\n| $y$ | $-0.5$ | $-1$ | Undefined | $1$ | $0.5$ |',
    ],
    finalAnswer: '$$\\text{Asymptotes } x = 3,\\; y = 0;\\; Y\\text{-intercept } \\left(0, -\\frac{1}{3}\\right);\\; \\text{Domain } \\mathbb{R} - \\{3\\},\\; \\text{Range } \\mathbb{R} - \\{0\\}$$',
    conclusion: 'The graph of $y = 1/x$ shifted $3$ units to the right.',
    verifiedNotes: 'Source text printed (3, 1) in step (v) and (0, ∞) for range; corrected to (4, 1) and R - {0}.',
    difficulty: 'medium',
  },
  {
    id: 'ex3-1-q5biii',
    exerciseNumber: '3.1',
    questionNumber: '5(b)',
    subQuestionNumber: '(iii)',
    title: 'Graph of y = 1/(x + 2)',
    prompt: 'Draw the graph of $y = \\frac{1}{x + 2}$ by analysing its asymptotes, intercepts, domain, and range.',
    method: 'Rational Function 1/(ax + b)',
    steps: [
      'Step 1: Set denominator $x + 2 = 0$ for the vertical asymptote.\n$$\\text{Vertical asymptote: } x = -2, \\qquad \\text{Horizontal asymptote: } y = 0$$',
      'Step 2: Find the $Y$-intercept ($x = 0$).\n$$y = \\frac{1}{0 + 2} = \\frac{1}{2} \\implies \\left(0, \\frac{1}{2}\\right)$$',
      'Step 3: Tabulate sample points on either side of $x = -2$.\n\n| $x$ | $-4$ | $-3$ | $-2$ | $-1$ | $0$ | $3$ |\n|---:|---:|---:|---:|---:|---:|---:|\n| $y$ | $-0.5$ | $-1$ | Undefined | $1$ | $0.5$ | $0.2$ |',
    ],
    finalAnswer: '$$\\text{Asymptotes } x = -2,\\; y = 0;\\; Y\\text{-intercept } \\left(0, \\frac{1}{2}\\right);\\; \\text{Domain } \\mathbb{R} - \\{-2\\},\\; \\text{Range } \\mathbb{R} - \\{0\\}$$',
    conclusion: 'The graph of $y = 1/x$ shifted $2$ units to the left.',
    verifiedNotes: 'Source text printed (0, ∞) for range; corrected to R - {0}.',
    difficulty: 'medium',
  },
  // Q5(c)(i)-(iv)
  {
    id: 'ex3-1-q5ci',
    exerciseNumber: '3.1',
    questionNumber: '5(c)',
    subQuestionNumber: '(i)',
    title: 'Graph of y = x(x + 1)(x - 1)',
    prompt: 'Draw the graph of $y = x(x + 1)(x - 1)$.',
    method: 'Cubic Curve Sign & Intercept Analysis',
    steps: [
      'Step 1: Expand and find intercepts.\n$$y = x^3 - x; \\qquad X\\text{-intercepts: } (-1, 0), (0, 0), (1, 0); \\qquad Y\\text{-intercept: } (0, 0)$$',
      'Step 2: Test symmetry.\n$$f(-x) = (-x)^3 - (-x) = -(x^3 - x) = -f(x) \\implies \\text{Odd (origin symmetry)}$$',
      'Step 3: Analyse sign intervals.\n\n| Interval | $( -\\infty, -1)$ | $(-1, 0)$ | $(0, 1)$ | $(1, \\infty)$ |\n|---|---|---|---|---|\n| Sign of $y$ | $y < 0$ (below $X$-axis) | $y > 0$ (above $X$-axis) | $y < 0$ (below $X$-axis) | $y > 0$ (above $X$-axis) |',
    ],
    finalAnswer: '$$\\text{Cubic curve passing through } (-1, 0), (0, 0), (1, 0); \\text{ Domain and Range } \\mathbb{R}$$',
    conclusion: 'Symmetric about $(0, 0)$ with positive end behaviour as $x \\to \\infty$ and negative end behaviour as $x \\to -\\infty$.',
    difficulty: 'medium',
  },
  {
    id: 'ex3-1-q5cii',
    exerciseNumber: '3.1',
    questionNumber: '5(c)',
    subQuestionNumber: '(ii)',
    title: 'Graph of f(x) = (x - 1)(x - 2)(x - 3)',
    prompt: 'Draw the graph of $f(x) = (x - 1)(x - 2)(x - 3)$.',
    method: 'Cubic Curve Sign & Intercept Analysis',
    steps: [
      'Step 1: Find the $X$-intercepts ($y = 0$) and $Y$-intercept ($x = 0$).\n$$X\\text{-intercepts: } (1, 0), (2, 0), (3, 0); \\qquad f(0) = (-1)(-2)(-3) = -6 \\implies (0, -6)$$',
      'Step 2: Note point symmetry about $(2, 0)$ (since $f(2 + t) = -f(2 - t)$).',
      'Step 3: Analyse sign intervals.\n\n| Interval | $(-\\infty, 1)$ | $(1, 2)$ | $(2, 3)$ | $(3, \\infty)$ |\n|---|---|---|---|---|\n| Sign of $f(x)$ | $y < 0$ | $y > 0$ | $y < 0$ | $y > 0$ |',
    ],
    finalAnswer: '$$X\\text{-intercepts } (1, 0), (2, 0), (3, 0);\\; Y\\text{-intercept } (0, -6);\\; \\text{Symmetric about } (2, 0)$$',
    conclusion: 'This is the curve $y = x^3 - x$ shifted $2$ units right.',
    verifiedNotes: 'Source text printed symmetry centre (0, 2); corrected to (2, 0).',
    difficulty: 'medium',
  },
  {
    id: 'ex3-1-q5ciii',
    exerciseNumber: '3.1',
    questionNumber: '5(c)',
    subQuestionNumber: '(iii)',
    title: 'Graph of y = x²(x - 2)',
    prompt: 'Draw the graph of $y = x^2(x - 2)$.',
    method: 'Cubic Curve Sign & Intercept Analysis',
    steps: [
      'Step 1: Find intercepts.\n$$y = 0 \\implies x = 0 \\text{ (double root, touches } X\\text{-axis) or } x = 2 \\text{ (crosses } X\\text{-axis)}$$',
      'Step 2: Analyse sign intervals ($x^2 \\ge 0$ always, so sign depends on $x - 2$).\n\n| Interval | $(-\\infty, 0)$ | $(0, 2)$ | $(2, \\infty)$ |\n|---|---|---|---|\n| Sign of $y$ | $y < 0$ | $y < 0$ | $y > 0$ |',
    ],
    finalAnswer: '$$\\text{Touches } X\\text{-axis at } (0, 0),\\; \\text{crosses at } (2, 0);\\; \\text{Domain and Range } \\mathbb{R}$$',
    conclusion: 'Because $x = 0$ has multiplicity $2$, the curve touches $(0, 0)$ from below without crossing into $y > 0$ until $x > 2$.',
    difficulty: 'medium',
  },
  {
    id: 'ex3-1-q5civ',
    exerciseNumber: '3.1',
    questionNumber: '5(c)',
    subQuestionNumber: '(iv)',
    title: 'Graph of f(x) = x(x - 1)²',
    prompt: 'Draw the graph of $f(x) = x(x - 1)^2$.',
    method: 'Cubic Curve Sign & Intercept Analysis',
    steps: [
      'Step 1: Find intercepts.\n$$y = 0 \\implies x = 0 \\text{ (crosses) or } x = 1 \\text{ (double root, touches } X\\text{-axis)}$$',
      'Step 2: Analyse sign intervals ($(x - 1)^2 \\ge 0$ always, so sign matches $x$).\n\n| Interval | $(-\\infty, 0)$ | $(0, 1)$ | $(1, \\infty)$ |\n|---|---|---|---|\n| Sign of $f(x)$ | $y < 0$ | $y > 0$ | $y > 0$ |',
    ],
    finalAnswer: '$$\\text{Crosses } X\\text{-axis at } (0, 0),\\; \\text{touches } X\\text{-axis at } (1, 0);\\; \\text{Domain and Range } \\mathbb{R}$$',
    conclusion: 'The curve crosses from below to above at $(0, 0)$ and touches $(1, 0)$ from above.',
    difficulty: 'medium',
  },
  // Q6(a)-(g)
  {
    id: 'ex3-1-q6a',
    exerciseNumber: '3.1',
    questionNumber: '6',
    subQuestionNumber: '(a)',
    title: 'Graph of y = 2⁻ˣ',
    prompt: 'Draw the graph of $y = 2^{-x}$.',
    method: 'Exponential Decay Analysis',
    steps: [
      'Step 1: Find the $Y$-intercept and horizontal asymptote.\n$$x = 0 \\implies y = 2^0 = 1 \\text{ so } (0, 1); \\qquad \\text{Horizontal asymptote: } y = 0 \\text{ (as } x \\to \\infty\\text{)}$$',
      'Step 2: Tabulate values and check monotonicity (strictly decreasing on $\\mathbb{R}$).\n\n| $x$ | $-2$ | $-1$ | $0$ | $1$ | $2$ |\n|---:|---:|---:|---:|---:|---:|\n| $y = 2^{-x}$ | $4$ | $2$ | $1$ | $0.5$ | $0.25$ |',
    ],
    finalAnswer: '$$\\text{Strictly decreasing exponential curve through } (0, 1);\\; \\text{Domain } \\mathbb{R},\\; \\text{Range } (0, \\infty),\\; \\text{Asymptote } y = 0$$',
    conclusion: 'Always positive above the $X$-axis, decaying toward $y = 0$ as $x \\to \\infty$.',
    difficulty: 'easy',
  },
  {
    id: 'ex3-1-q6b',
    exerciseNumber: '3.1',
    questionNumber: '6',
    subQuestionNumber: '(b)',
    title: 'Graph of y = 3ˣ',
    prompt: 'Draw the graph of $y = 3^x$.',
    method: 'Exponential Growth Analysis',
    steps: [
      'Step 1: Find the $Y$-intercept and horizontal asymptote.\n$$x = 0 \\implies y = 3^0 = 1 \\text{ so } (0, 1); \\qquad \\text{Horizontal asymptote: } y = 0 \\text{ (as } x \\to -\\infty\\text{)}$$',
      'Step 2: Tabulate values and check monotonicity (strictly increasing on $\\mathbb{R}$).\n\n| $x$ | $-1$ | $0$ | $1$ | $2$ |\n|---:|---:|---:|---:|---:|\n| $y = 3^x$ | $1/3$ | $1$ | $3$ | $9$ |',
    ],
    finalAnswer: '$$\\text{Strictly increasing exponential curve through } (0, 1);\\; \\text{Domain } \\mathbb{R},\\; \\text{Range } (0, \\infty),\\; \\text{Asymptote } y = 0$$',
    conclusion: 'Because $3 > 1$, $y = 3^x$ grows rapidly for $x > 0$ and approaches $y = 0$ as $x \\to -\\infty$.',
    verifiedNotes: 'Source text printed range as (-∞, 0); corrected to (0, ∞) since 3^x > 0 for all real x.',
    difficulty: 'easy',
  },
  {
    id: 'ex3-1-q6c',
    exerciseNumber: '3.1',
    questionNumber: '6',
    subQuestionNumber: '(c)',
    title: 'Graph of y = (1/3)ˣ',
    prompt: 'Draw the graph of $y = \\left(\\frac{1}{3}\\right)^x$.',
    method: 'Exponential Decay Analysis',
    steps: [
      'Step 1: Rewrite $\\left(\\frac{1}{3}\\right)^x = 3^{-x}$ and find the $Y$-intercept $(0, 1)$ and asymptote $y = 0$.',
      'Step 2: Tabulate coordinates.\n\n| $x$ | $-1$ | $0$ | $1$ | $2$ |\n|---:|---:|---:|---:|---:|\n| $y = (1/3)^x$ | $3$ | $1$ | $1/3$ | $1/9$ |',
    ],
    finalAnswer: '$$\\text{Strictly decreasing curve through } (0, 1);\\; \\text{Domain } \\mathbb{R},\\; \\text{Range } (0, \\infty),\\; \\text{Asymptote } y = 0$$',
    conclusion: 'Reflection of $y = 3^x$ across the $Y$-axis.',
    difficulty: 'easy',
  },
  {
    id: 'ex3-1-q6d',
    exerciseNumber: '3.1',
    questionNumber: '6',
    subQuestionNumber: '(d)',
    title: 'Graph of y = log₃ x',
    prompt: 'Draw the graph of $y = \\log_3 x$.',
    method: 'Logarithmic Curve Analysis',
    steps: [
      'Step 1: Identify domain $x > 0$, range $\\mathbb{R}$, $X$-intercept $(1, 0)$, and vertical asymptote $x = 0$.',
      'Step 2: Tabulate exact logarithmic points.\n\n| $x$ | $1/3$ | $1$ | $3$ | $9$ |\n|---:|---:|---:|---:|---:|\n| $y = \\log_3 x$ | $-1$ | $0$ | $1$ | $2$ |',
    ],
    finalAnswer: '$$\\text{Strictly increasing logarithmic curve through } (1, 0), (3, 1);\\; \\text{Domain } (0, \\infty),\\; \\text{Range } \\mathbb{R},\\; \\text{Asymptote } x = 0$$',
    conclusion: 'The curve lies entirely to the right of the $Y$-axis and is the reflection of $y = 3^x$ across $y = x$.',
    verifiedNotes: 'Source text mistakenly stated "does not lie right side to the y-axis"; corrected to "lies entirely to the right of the y-axis (x > 0)".',
    difficulty: 'easy',
  },
  {
    id: 'ex3-1-q6e',
    exerciseNumber: '3.1',
    questionNumber: '6',
    subQuestionNumber: '(e)',
    title: 'Graph of y = log₁₀ x',
    prompt: 'Draw the graph of $y = \\log_{10} x$.',
    method: 'Logarithmic Curve Analysis',
    steps: [
      'Step 1: Identify domain $(0, \\infty)$, range $\\mathbb{R}$, $X$-intercept $(1, 0)$, and vertical asymptote $x = 0$.',
      'Step 2: Tabulate key powers of $10$.\n\n| $x$ | $0.1$ | $1$ | $10$ |\n|---:|---:|---:|---:|\n| $y = \\log_{10} x$ | $-1$ | $0$ | $1$ |',
    ],
    finalAnswer: '$$\\text{Strictly increasing curve through } (1, 0), (10, 1);\\; \\text{Domain } (0, \\infty),\\; \\text{Range } \\mathbb{R},\\; \\text{Asymptote } x = 0$$',
    conclusion: 'Common logarithm curve rising slowly for $x > 1$ and approaching $-\\infty$ as $x \\to 0^+$.',
    verifiedNotes: 'Source text printed log_3 instead of log_10 in its working lines; corrected to log_10.',
    difficulty: 'easy',
  },
  {
    id: 'ex3-1-q6f',
    exerciseNumber: '3.1',
    questionNumber: '6',
    subQuestionNumber: '(f)',
    title: 'Graph of y = cos x on [0, 2π]',
    prompt: 'Draw the graph of $y = \\cos x$ for $0 \\le x \\le 2\\pi$.',
    method: 'Trigonometric Five-Point Analysis',
    steps: [
      'Step 1: Identify amplitude $1$, period $2\\pi$, and range $[-1, 1]$.',
      'Step 2: Tabulate the five key points on $[0, 2\\pi]$.\n\n| $x$ | $0$ | $\\pi/2$ | $\\pi$ | $3\\pi/2$ | $2\\pi$ |\n|---:|---:|---:|---:|---:|---:|\n| $y = \\cos x$ | $1$ | $0$ | $-1$ | $0$ | $1$ |',
      'Step 3: Note monotonicity: decreasing on $[0, \\pi]$ from $1$ to $-1$, and increasing on $[\\pi, 2\\pi]$ from $-1$ to $1$.',
    ],
    finalAnswer: '$$\\text{One complete cosine wave on } [0, 2\\pi] \\text{ with amplitude } 1 \\text{ and range } [-1, 1]$$',
    conclusion: 'Starts and ends at maximum $y = 1$ with minimum $-1$ at $x = \\pi$.',
    verifiedNotes: 'Source diagram mislabelled (π/2, 0) and (3π/2, 0) with y = 1; corrected to y = 0.',
    difficulty: 'easy',
  },
  {
    id: 'ex3-1-q6g',
    exerciseNumber: '3.1',
    questionNumber: '6',
    subQuestionNumber: '(g)',
    title: 'Graph of y = sin x on [-π, π]',
    prompt: 'Draw the graph of $y = \\sin x$ for $-\\pi \\le x \\le \\pi$.',
    method: 'Trigonometric Five-Point Analysis',
    steps: [
      'Step 1: Identify amplitude $1$, period $2\\pi$, range $[-1, 1]$, and odd symmetry about $(0, 0)$.',
      'Step 2: Tabulate the five key points on $[-\\pi, \\pi]$.\n\n| $x$ | $-\\pi$ | $-\\pi/2$ | $0$ | $\\pi/2$ | $\\pi$ |\n|---:|---:|---:|---:|---:|---:|\n| $y = \\sin x$ | $0$ | $-1$ | $0$ | $1$ | $0$ |',
      'Step 3: Note monotonicity: decreasing on $[-\\pi, -\\pi/2]$, increasing on $[-\\pi/2, \\pi/2]$, and decreasing on $[\\pi/2, \\pi]$.',
    ],
    finalAnswer: '$$\\text{One complete sine wave on } [-\\pi, \\pi] \\text{ symmetric about } (0, 0) \\text{ with range } [-1, 1]$$',
    conclusion: 'Passes through $(-\\pi, 0)$, $(0, 0)$, and $(\\pi, 0)$ with minimum $-1$ at $-\\pi/2$ and maximum $1$ at $\\pi/2$.',
    difficulty: 'easy',
  },
  // Q7(a)-(d)
  {
    id: 'ex3-1-q7a',
    exerciseNumber: '3.1',
    questionNumber: '7',
    subQuestionNumber: '(a)',
    title: 'Transform y = x² to (x - 2)² and x² - 6x + 5',
    prompt: 'Sketch the graph of $y = x^2$ and hence draw the graphs of (i) $y = (x - 2)^2$ and (ii) $y = x^2 - 6x + 5$.',
    method: 'Horizontal & Vertical Translation',
    steps: [
      'Step 1: Base curve $y = x^2$ is an upward parabola with vertex $(0, 0)$ and range $[0, \\infty)$.',
      'Step 2: For (i) $y = (x - 2)^2$, replace $x$ by $x - 2$: shift $y = x^2$ by **$2$ units right**, giving vertex $(2, 0)$ and $Y$-intercept $(0, 4)$.',
      'Step 3: For (ii) $y = x^2 - 6x + 5 = (x - 3)^2 - 4$, shift $y = x^2$ by **$3$ units right and $4$ units down**, giving vertex $(3, -4)$, $X$-intercepts $(1, 0), (5, 0)$, and $Y$-intercept $(0, 5)$.',
    ],
    finalAnswer: '$$(i)\\text{ Shift } y = x^2 \\text{ right } 2 \\text{ units to } (2, 0); \\qquad (ii)\\text{ Shift } y = x^2 \\text{ right } 3 \\text{ and down } 4 \\text{ to } (3, -4)$$',
    conclusion: 'All three parabolas have identical shape and opening width, differing only by rigid translations of the vertex.',
    difficulty: 'medium',
  },
  {
    id: 'ex3-1-q7b',
    exerciseNumber: '3.1',
    questionNumber: '7',
    subQuestionNumber: '(b)',
    title: 'Transform y = x² - 2x - 3 to y = x² + 2x - 3',
    prompt: 'Sketch the graph of $y = x^2 - 2x - 3$ and hence draw the graph of $y = x^2 + 2x - 3$.',
    method: 'Horizontal Shift & Y-Axis Reflection',
    steps: [
      'Step 1: Complete the square for the base curve.\n$$y = x^2 - 2x - 3 = (x - 1)^2 - 4 \\implies \\text{Upward parabola, Vertex } (1, -4)$$',
      'Step 2: Complete the square for the target curve.\n$$y = x^2 + 2x - 3 = (x + 1)^2 - 4 \\implies \\text{Upward parabola, Vertex } (-1, -4)$$',
      'Step 3: Compare vertices: $(1, -4)$ moves $2$ units left to $(-1, -4)$ (equivalently, $y = (-x)^2 - 2(-x) - 3 = x^2 + 2x - 3$ is the reflection across the $Y$-axis).',
    ],
    finalAnswer: '$$\\text{Shift } y = x^2 - 2x - 3 \\text{ left } 2 \\text{ units (or reflect across } Y\\text{-axis) to Vertex } (-1, -4)$$',
    conclusion: 'Replacing $x$ with $-x$ reflects the parabola across the $Y$-axis, moving its $X$-intercepts from $(-1, 0), (3, 0)$ to $(-3, 0), (1, 0)$.',
    difficulty: 'medium',
  },
  {
    id: 'ex3-1-q7c',
    exerciseNumber: '3.1',
    questionNumber: '7',
    subQuestionNumber: '(c)',
    title: 'Transform y = x³ to y = (x - 1)³ - 2',
    prompt: 'Sketch the graph of $y = x^3$ and hence draw the graph of $y = (x - 1)^3 - 2$.',
    method: 'Cubic Translation',
    steps: [
      'Step 1: Base curve $y = x^3$ is an odd cubic passing through $(-1, -1), (0, 0), (1, 1)$.',
      'Step 2: Rewrite $y = (x - 1)^3 - 2$ as $y + 2 = (x - 1)^3$.',
      'Step 3: Shift every point of $y = x^3$ by **$1$ unit right and $2$ units down**, moving $(0, 0)$ to $(1, -2)$ and $(1, 1)$ to $(2, -1)$.',
    ],
    finalAnswer: '$$\\text{Shift } y = x^3 \\text{ right } 1 \\text{ unit and down } 2 \\text{ units; centre moves from } (0, 0) \\text{ to } (1, -2)$$',
    conclusion: 'The translated cubic crosses the $Y$-axis at $(0, -3)$ and the $X$-axis at $(1 + 2^{1/3}, 0)$.',
    difficulty: 'medium',
  },
  {
    id: 'ex3-1-q7d',
    exerciseNumber: '3.1',
    questionNumber: '7',
    subQuestionNumber: '(d)',
    title: 'Reflect y = x - x² to y = -x + x²',
    prompt: 'Sketch the graph of $y = x - x^2$ and hence draw the graph of $y = -x + x^2$.',
    method: 'Reflection Across X-Axis',
    steps: [
      'Step 1: Complete the square for $y = x - x^2$.\n$$y = -\\left(x - \\frac{1}{2}\\right)^2 + \\frac{1}{4} \\implies \\text{Downward parabola, Vertex } \\left(\\frac{1}{2}, \\frac{1}{4}\\right),\\; X\\text{-intercepts } (0, 0), (1, 0)$$',
      'Step 2: Notice that $y = -x + x^2 = -(x - x^2)$ replaces $y$ with $-y$.',
      'Step 3: Reflect the graph of $y = x - x^2$ across the **$X$-axis** to obtain an upward parabola with vertex $\\left(\\frac{1}{2}, -\\frac{1}{4}\\right)$ and the same $X$-intercepts $(0, 0), (1, 0)$.',
    ],
    finalAnswer: '$$y = -x + x^2 \\text{ is the reflection of } y = x - x^2 \\text{ across the } X\\text{-axis, with Vertex } \\left(\\frac{1}{2}, -\\frac{1}{4}\\right)$$',
    conclusion: 'Negating the entire function flips the downward parabola into an upward parabola sharing $(0, 0)$ and $(1, 0)$.',
    difficulty: 'medium',
  },
  // Q8(a)-(b)
  {
    id: 'ex3-1-q8a',
    exerciseNumber: '3.1',
    questionNumber: '8',
    subQuestionNumber: '(a)',
    title: 'Vertical Shift Graph of y = x² - x + 2',
    prompt: 'Sketch the graph of $y = x^2 - x + 2$.',
    method: 'Vertical Shift Transformation',
    steps: [
      'Step 1: Separate the base parabola $y_0 = x^2 - x$ and the vertical shift $+2$.\n$$y_0 = \\left(x - \\frac{1}{2}\\right)^2 - \\frac{1}{4} \\implies \\text{Upward parabola, Vertex } \\left(\\frac{1}{2}, -\\frac{1}{4}\\right),\\; X\\text{-intercepts } (0, 0), (1, 0)$$',
      'Step 2: Shift $y_0 = x^2 - x$ upward by **$2$ units**.\n$$\\text{New vertex: } \\left(\\frac{1}{2}, -\\frac{1}{4} + 2\\right) = \\left(\\frac{1}{2}, \\frac{7}{4}\\right)$$',
      'Step 3: Check intercepts: $Y$-intercept is $(0, 2)$ and since $y \\ge 7/4 > 0$, there are no $X$-intercepts.',
    ],
    finalAnswer: '$$\\text{Shift } y = x^2 - x \\text{ up } 2 \\text{ units; Vertex } \\left(\\frac{1}{2}, \\frac{7}{4}\\right),\\; Y\\text{-intercept } (0, 2),\\; \\text{Range } \\left[\\frac{7}{4}, \\infty\\right)$$',
    conclusion: 'Lifting the parabola by $2$ units places the entire curve strictly above the $X$-axis.',
    difficulty: 'medium',
  },
  {
    id: 'ex3-1-q8b',
    exerciseNumber: '3.1',
    questionNumber: '8',
    subQuestionNumber: '(b)',
    title: 'Vertical Shift Graph of y = x³ - x - 3',
    prompt: 'Sketch the graph of $y = x^3 - x - 3$.',
    method: 'Vertical Shift Transformation',
    steps: [
      'Step 1: Start from the base odd cubic $y_0 = x^3 - x = x(x - 1)(x + 1)$, which passes through $(-1, 0), (0, 0), (1, 0)$.',
      'Step 2: Shift $y_0 = x^3 - x$ downward by **$3$ units** to obtain $y = (x^3 - x) - 3$.',
      'Step 3: Track key shifted points: $(-1, 0) \\mapsto (-1, -3)$, $(0, 0) \\mapsto (0, -3)$ ($Y$-intercept), and $(1, 0) \\mapsto (1, -3)$.',
    ],
    finalAnswer: '$$\\text{Shift } y = x^3 - x \\text{ down } 3 \\text{ units; } Y\\text{-intercept } (0, -3),\\; \\text{Domain and Range } \\mathbb{R}$$',
    conclusion: 'The point of symmetry $(0, 0)$ shifts vertically to $(0, -3)$ while preserving the cubic shape and end behaviour.',
    difficulty: 'medium',
  },
];

export const MATH_CHAPTER3_MCQS: MathChapter3McqItem[] = [
  {
    id: 'mcq-3-1',
    category: 'symmetry-parity',
    questionNumber: 1,
    questionText: 'A function $y = f(x)$ is symmetric about the origin if:',
    options: [
      { key: 'A', text: '$f(-x) = f(x)$' },
      { key: 'B', text: '$f(-x) = -f(x)$' },
      { key: 'C', text: '$f(x) = -f(x)$' },
      { key: 'D', text: '$f(x + T) = f(x)$' },
    ],
    correctOptionKey: 'B',
    explanation: 'When $f(-x) = -f(x)$, every point $(x, y)$ pairs with $(-x, -y)$, giving origin symmetry.',
    conceptTag: 'Origin Symmetry',
  },
  {
    id: 'mcq-3-2',
    category: 'symmetry-parity',
    questionNumber: 2,
    questionText: 'The function $f(x) = |x - 2|$ is:',
    options: [
      { key: 'A', text: 'Even' },
      { key: 'B', text: 'Odd' },
      { key: 'C', text: 'Neither even nor odd' },
      { key: 'D', text: 'Both even and odd' },
    ],
    correctOptionKey: 'C',
    explanation: '$f(-x) = |-x - 2| = |x + 2|$, which equals neither $f(x)$ nor $-f(x)$.',
    conceptTag: 'Parity Classification',
  },
  {
    id: 'mcq-3-3',
    category: 'symmetry-parity',
    questionNumber: 3,
    questionText: 'The function $f(x) = x\\cos x + \\sin x$ is:',
    options: [
      { key: 'A', text: 'Even' },
      { key: 'B', text: 'Odd' },
      { key: 'C', text: 'Neither even nor odd' },
      { key: 'D', text: 'Constant' },
    ],
    correctOptionKey: 'B',
    explanation: '$f(-x) = (-x)\\cos(-x) + \\sin(-x) = -x\\cos x - \\sin x = -f(x)$, so it is odd.',
    conceptTag: 'Odd Function',
  },
  {
    id: 'mcq-3-4',
    category: 'symmetry-parity',
    questionNumber: 4,
    questionText: 'The graph of $f(x) = x^2$ is symmetric about the:',
    options: [
      { key: 'A', text: '$X$-axis' },
      { key: 'B', text: '$Y$-axis' },
      { key: 'C', text: 'Origin' },
      { key: 'D', text: 'Line $y = x$' },
    ],
    correctOptionKey: 'B',
    explanation: '$f(-x) = (-x)^2 = x^2 = f(x)$, so $f(x)$ is even and symmetric about the $Y$-axis.',
    conceptTag: 'Y-Axis Symmetry',
  },
  {
    id: 'mcq-3-5',
    category: 'periodicity-monotonicity',
    questionNumber: 5,
    questionText: 'The function $f(x) = x^2 - 4$ on the interval $[2, \\infty)$ is:',
    options: [
      { key: 'A', text: 'Increasing' },
      { key: 'B', text: 'Decreasing' },
      { key: 'C', text: 'Constant' },
      { key: 'D', text: 'Periodic' },
    ],
    correctOptionKey: 'A',
    explanation: 'For $x_2 > x_1 \\ge 2$, $x_2^2 - 4 > x_1^2 - 4$, so $f(x_2) > f(x_1)$ and the function is increasing.',
    conceptTag: 'Monotonicity',
  },
  {
    id: 'mcq-3-6',
    category: 'periodicity-monotonicity',
    questionNumber: 6,
    questionText: 'What is the fundamental period of $y = \\tan\\left(\\frac{3x}{4}\\right)$?',
    options: [
      { key: 'A', text: '$\\frac{3\\pi}{4}$' },
      { key: 'B', text: '$\\frac{2\\pi}{3}$' },
      { key: 'C', text: '$\\frac{8\\pi}{3}$' },
      { key: 'D', text: '$\\frac{4\\pi}{3}$' },
    ],
    correctOptionKey: 'D',
    explanation: 'The period of $y = \\tan(kx)$ is $\\frac{\\pi}{|k|}$. With $k = \\frac{3}{4}$, $T = \\frac{\\pi}{3/4} = \\frac{4\\pi}{3}$.',
    conceptTag: 'Tangent Period',
  },
  {
    id: 'mcq-3-7',
    category: 'periodicity-monotonicity',
    questionNumber: 7,
    questionText: 'What is the fundamental period of $f(x) = \\sin x + \\cos x$?',
    options: [
      { key: 'A', text: '$\\pi$' },
      { key: 'B', text: '$2\\pi$' },
      { key: 'C', text: '$\\frac{\\pi}{2}$' },
      { key: 'D', text: '$4\\pi$' },
    ],
    correctOptionKey: 'B',
    explanation: '$\\sin x + \\cos x = \\sqrt{2}\\sin(x + \\pi/4)$, which has fundamental period $2\\pi$.',
    conceptTag: 'Trigonometric Period',
  },
  {
    id: 'mcq-3-8',
    category: 'algebraic-curves',
    questionNumber: 8,
    questionText: 'For $a \\neq 0$, the graph of $y = ax^2 + bx + c$ is a:',
    options: [
      { key: 'A', text: 'Straight line' },
      { key: 'B', text: 'Circle' },
      { key: 'C', text: 'Parabola' },
      { key: 'D', text: 'Hyperbola' },
    ],
    correctOptionKey: 'C',
    explanation: 'Every quadratic polynomial $y = ax^2 + bx + c$ ($a \\neq 0$) represents a parabola.',
    conceptTag: 'Quadratic Graph',
  },
  {
    id: 'mcq-3-9',
    category: 'algebraic-curves',
    questionNumber: 9,
    questionText: 'For $a > 0$, the parabola $y = ax^2 + bx + c$ opens:',
    options: [
      { key: 'A', text: 'Upward' },
      { key: 'B', text: 'Downward' },
      { key: 'C', text: 'Rightward' },
      { key: 'D', text: 'Leftward' },
    ],
    correctOptionKey: 'A',
    explanation: 'When the leading coefficient $a > 0$, $y \\to +\\infty$ as $x \\to \\pm\\infty$, so the parabola opens upward.',
    conceptTag: 'Parabola Opening',
  },
  {
    id: 'mcq-3-10',
    category: 'algebraic-curves',
    questionNumber: 10,
    questionText: 'The coordinates of the vertex of the parabola $y = ax^2 + bx + c$ ($a \\neq 0$) are:',
    options: [
      { key: 'A', text: '$\\left(\\frac{b}{2a}, \\frac{b^2 - 4ac}{4a}\\right)$' },
      { key: 'B', text: '$\\left(-\\frac{b}{2a}, \\frac{4ac - b^2}{4a}\\right)$' },
      { key: 'C', text: '$\\left(-\\frac{b}{a}, \\frac{c}{a}\\right)$' },
      { key: 'D', text: '$\\left(\\frac{b}{a}, -\\frac{c}{a}\\right)$' },
    ],
    correctOptionKey: 'B',
    explanation: 'Completing the square gives $y = a\\left(x + \\frac{b}{2a}\\right)^2 + \\frac{4ac - b^2}{4a}$, so the vertex is $\\left(-\\frac{b}{2a}, \\frac{4ac - b^2}{4a}\\right)$.',
    conceptTag: 'Parabola Vertex',
  },
  {
    id: 'mcq-3-11',
    category: 'algebraic-curves',
    questionNumber: 11,
    questionText: 'The horizontal asymptote of $y = \\frac{1}{x - 1}$ is:',
    options: [
      { key: 'A', text: '$y = 0$' },
      { key: 'B', text: '$y = 1$' },
      { key: 'C', text: '$x = 1$' },
      { key: 'D', text: '$x = 0$' },
    ],
    correctOptionKey: 'A',
    explanation: 'As $x \\to \\pm\\infty$, $y = \\frac{1}{x - 1} \\to 0$, so the horizontal asymptote is $y = 0$.',
    conceptTag: 'Horizontal Asymptote',
  },
  {
    id: 'mcq-3-12',
    category: 'algebraic-curves',
    questionNumber: 12,
    questionText: 'The vertical asymptote of $y = \\frac{1}{x - 1}$ is:',
    options: [
      { key: 'A', text: '$x = -1$' },
      { key: 'B', text: '$y = 1$' },
      { key: 'C', text: '$x = 1$' },
      { key: 'D', text: '$y = 0$' },
    ],
    correctOptionKey: 'C',
    explanation: 'As $x \\to 1$, $|y| \\to \\infty$ because the denominator $x - 1 = 0$ at $x = 1$. Thus $x = 1$ is the vertical asymptote.',
    conceptTag: 'Vertical Asymptote',
  },
  {
    id: 'mcq-3-13',
    category: 'algebraic-curves',
    questionNumber: 13,
    questionText: 'The parabola $y = x^2 - 3x + 2$ cuts the $X$-axis at:',
    options: [
      { key: 'A', text: '$(-1, 0)$ and $(-2, 0)$' },
      { key: 'B', text: '$(1, 0)$ and $(2, 0)$' },
      { key: 'C', text: '$(0, 1)$ and $(0, 2)$' },
      { key: 'D', text: '$(1, 0)$ and $(3, 0)$' },
    ],
    correctOptionKey: 'B',
    explanation: 'Setting $y = 0$ gives $x^2 - 3x + 2 = (x - 1)(x - 2) = 0$, so $x = 1, 2$.',
    conceptTag: 'X-Intercepts',
  },
  {
    id: 'mcq-3-14',
    category: 'algebraic-curves',
    questionNumber: 14,
    questionText: 'The vertex of the parabola $y = x^2 + 4x + 3$ is:',
    options: [
      { key: 'A', text: '$(2, 1)$' },
      { key: 'B', text: '$(-2, 1)$' },
      { key: 'C', text: '$(-2, -1)$' },
      { key: 'D', text: '$(2, -1)$' },
    ],
    correctOptionKey: 'C',
    explanation: '$x_v = -\\frac{4}{2(1)} = -2$ and $y_v = (-2)^2 + 4(-2) + 3 = -1$, giving $(-2, -1)$.',
    conceptTag: 'Vertex Calculation',
  },
  {
    id: 'mcq-3-15',
    category: 'transcendental-shifts',
    questionNumber: 15,
    questionText: 'For $a > 0$, the graph of $y = f(x - a)$ is obtained by shifting $y = f(x)$:',
    options: [
      { key: 'A', text: '$a$ units to the right' },
      { key: 'B', text: '$a$ units to the left' },
      { key: 'C', text: '$a$ units upward' },
      { key: 'D', text: '$a$ units downward' },
    ],
    correctOptionKey: 'A',
    explanation: 'Replacing $x$ with $x - a$ ($a > 0$) translates the graph horizontally $a$ units to the right.',
    conceptTag: 'Horizontal Shift',
  },
  {
    id: 'mcq-3-16',
    category: 'transcendental-shifts',
    questionNumber: 16,
    questionText: 'For $b < 0$, the graph of $y = f(x) + b$ is obtained by shifting $y = f(x)$:',
    options: [
      { key: 'A', text: '$|b|$ units upward' },
      { key: 'B', text: '$|b|$ units downward' },
      { key: 'C', text: '$|b|$ units to the right' },
      { key: 'D', text: '$|b|$ units to the left' },
    ],
    correctOptionKey: 'B',
    explanation: 'Adding a negative constant $b < 0$ lowers every $y$-coordinate, shifting the curve downward.',
    conceptTag: 'Vertical Shift',
  },
  {
    id: 'mcq-3-17',
    category: 'transcendental-shifts',
    questionNumber: 17,
    questionText: 'The graphs of $y = a^x$ ($a > 0, a \\neq 1$) and $y = \\log_a x$ are reflections of each other about the line:',
    options: [
      { key: 'A', text: '$X$-axis' },
      { key: 'B', text: '$Y$-axis' },
      { key: 'C', text: '$y = x$' },
      { key: 'D', text: '$y = -x$' },
    ],
    correctOptionKey: 'C',
    explanation: 'Because $y = a^x$ and $y = \\log_a x$ are inverse functions, their graphs are symmetric about the line $y = x$.',
    conceptTag: 'Inverse Reflection',
  },
  {
    id: 'mcq-3-18',
    category: 'transcendental-shifts',
    questionNumber: 18,
    questionText: 'The reflection of $f(x) = x^2 - 2x - 3$ about the $X$-axis is:',
    options: [
      { key: 'A', text: '$g(x) = x^2 + 2x - 3$' },
      { key: 'B', text: '$g(x) = -x^2 + 2x + 3$' },
      { key: 'C', text: '$g(x) = -x^2 - 2x - 3$' },
      { key: 'D', text: '$g(x) = x^2 - 2x + 3$' },
    ],
    correctOptionKey: 'B',
    explanation: 'Reflecting across the $X$-axis negates the output: $g(x) = -f(x) = -(x^2 - 2x - 3) = -x^2 + 2x + 3$.',
    conceptTag: 'X-Axis Reflection',
  },
  {
    id: 'mcq-3-19',
    category: 'transcendental-shifts',
    questionNumber: 19,
    questionText: 'The reflection of $f(x) = 2x^2 - 5x - 4$ about the $Y$-axis is:',
    options: [
      { key: 'A', text: '$2x^2 + 5x - 4$' },
      { key: 'B', text: '$-2x^2 + 5x + 4$' },
      { key: 'C', text: '$-2x^2 - 5x - 4$' },
      { key: 'D', text: '$2x^2 - 5x + 4$' },
    ],
    correctOptionKey: 'A',
    explanation: 'Reflecting across the $Y$-axis replaces $x$ by $-x$: $f(-x) = 2(-x)^2 - 5(-x) - 4 = 2x^2 + 5x - 4$.',
    conceptTag: 'Y-Axis Reflection',
  },
  {
    id: 'mcq-3-20',
    category: 'transcendental-shifts',
    questionNumber: 20,
    questionText: 'The graph of $f(x) = (x - 1)^2 + 2$ is obtained from $y = x^2$ by shifting:',
    options: [
      { key: 'A', text: '$1$ unit left and $2$ units up' },
      { key: 'B', text: '$1$ unit right and $2$ units down' },
      { key: 'C', text: '$1$ unit right and $2$ units up' },
      { key: 'D', text: '$2$ units right and $1$ unit up' },
    ],
    correctOptionKey: 'C',
    explanation: '$x - 1$ shifts $1$ unit to the right and $+2$ shifts $2$ units upward.',
    conceptTag: 'Combined Shift',
  },
];

export const MATH_CHAPTER3_IMPORTANT_QUESTIONS: MathChapter3ImportantQuestion[] = [
  {
    id: 'imp-3-1',
    number: 1,
    marks: 4,
    title: 'Parity & Symmetry of Hyperbolic/Exponential Ratios',
    question: 'Examine whether $f(x) = \\frac{e^x - e^{-x}}{e^x + e^{-x}}$ is even or odd, and state its symmetry.',
    solution: 'Replace $x$ with $-x$: $f(-x) = \\frac{e^{-x} - e^x}{e^{-x} + e^x} = -\\frac{e^x - e^{-x}}{e^x + e^{-x}} = -f(x)$. Hence $f(x)$ is odd and symmetric about the origin $(0, 0)$.',
    nebRelevance: 'Frequently tested 2–4 mark short question on parity of exponential combinations.',
  },
  {
    id: 'imp-3-2',
    number: 2,
    marks: 4,
    title: 'Periodicity of Scaled Trigonometric Functions',
    question: 'Find the fundamental period of $f(x) = \\sin(ax + b)$ and $g(x) = \\tan(x/4)$ using $f(x + T) = f(x)$.',
    solution: 'For $f(x)$, $T = 2\\pi/|a|$ since $\\sin(a(x + 2\\pi/|a|) + b) = \\sin(ax + b \\pm 2\\pi) = \\sin(ax + b)$. For $g(x)$, $T = \\pi/(1/4) = 4\\pi$ since $\\tan((x + 4\\pi)/4) = \\tan(x/4 + \\pi) = \\tan(x/4)$.',
    nebRelevance: 'Core CDC 1.4 periodicity verification problem.',
  },
  {
    id: 'imp-3-3',
    number: 3,
    marks: 4,
    title: 'Algebraic Proof of Monotonicity',
    question: 'Prove algebraically that $f(x) = 3 + 5x$ is increasing and $g(x) = 5 - 4x$ is decreasing on $\\mathbb{R}$.',
    solution: 'Let $x_2 > x_1$. Then $f(x_2) - f(x_1) = 5(x_2 - x_1) > 0 \\implies f(x_2) > f(x_1)$ (increasing), while $g(x_1) - g(x_2) = 4(x_2 - x_1) > 0 \\implies g(x_2) < g(x_1)$ (decreasing).',
    nebRelevance: 'Standard Grade 11 non-derivative monotonicity proof.',
  },
  {
    id: 'imp-3-4',
    number: 4,
    marks: 5,
    title: 'Complete Quadratic Sketching',
    question: 'Find the vertex, intercepts, domain, range, and sketch $y = x^2 - 6x + 5$.',
    solution: '$a = 1 > 0$ (opens upward). Vertex: $x_v = 3$, $y_v = -4$, so $(3, -4)$. $Y$-intercept $(0, 5)$; $X$-intercepts $(1, 0), (5, 0)$. Domain $\\mathbb{R}$, Range $[-4, \\infty)$.',
    nebRelevance: 'High-yield 4–5 mark NEB quadratic sketching question.',
  },
  {
    id: 'imp-3-5',
    number: 5,
    marks: 5,
    title: 'Rational Function Asymptotes & Graph',
    question: 'Sketch $y = \\frac{1}{x - 3}$ by stating its asymptotes, intercepts, domain, and range.',
    solution: 'Vertical asymptote $x = 3$; horizontal asymptote $y = 0$; $Y$-intercept $(0, -1/3)$; Domain $\\mathbb{R} - \\{3\\}$; Range $\\mathbb{R} - \\{0\\}$. Branches lie in $(3, \\infty) \\times (0, \\infty)$ and $(-\\infty, 3) \\times (-\\infty, 0)$.',
    nebRelevance: 'Direct match to CDC 1.4 rational function $1/(ax + b)$ requirement.',
  },
  {
    id: 'imp-3-6',
    number: 6,
    marks: 5,
    title: 'Cubic Sign Analysis & Graph',
    question: 'Sketch $y = x(x + 1)(x - 1)$ by finding intercepts, symmetry, and sign intervals.',
    solution: 'Roots at $-1, 0, 1$; $f(-x) = -f(x)$ (origin symmetry). Sign is negative on $(-\\infty, -1)$ and $(0, 1)$, and positive on $(-1, 0)$ and $(1, \\infty)$.',
    nebRelevance: 'Classic cubic curve sketching question in NEB Grade 11.',
  },
  {
    id: 'imp-3-7',
    number: 7,
    marks: 4,
    title: 'Exponential & Logarithmic Inverse Graphs',
    question: 'Sketch $y = 3^x$ and $y = \\log_3 x$ on the same axes and state their domains, ranges, and asymptotes.',
    solution: '$y = 3^x$ has domain $\\mathbb{R}$, range $(0, \\infty)$, $Y$-intercept $(0, 1)$, asymptote $y = 0$. $y = \\log_3 x$ has domain $(0, \\infty)$, range $\\mathbb{R}$, $X$-intercept $(1, 0)$, asymptote $x = 0$. They reflect across $y = x$.',
    nebRelevance: 'Tests inverse relationship between exponential and logarithmic curves.',
  },
  {
    id: 'imp-3-8',
    number: 8,
    marks: 4,
    title: 'Curve Transformations & Reflections',
    question: 'Explain how $y = (x - 1)^3 - 2$ is obtained from $y = x^3$, and how $y = -x + x^2$ is obtained from $y = x - x^2$.',
    solution: '$y = (x - 1)^3 - 2$ translates $y = x^3$ $1$ unit right and $2$ units down (centre $(1, -2)$). $y = -x + x^2 = -(x - x^2)$ reflects $y = x - x^2$ across the $X$-axis.',
    nebRelevance: 'Tests geometric transformations of polynomial graphs.',
  },
];

const workedAsSolved: SolvedQuestion[] = MATH_CHAPTER3_WORKED_EXAMPLES.map((we) => ({
  id: `q-g11-mat-c03-${we.id}`,
  chapterId: 'g11-mat-text-c03',
  subjectId: 'g11-sci-math',
  grade: '11',
  stream: 'science',
  type: 'numerical',
  questionText: we.problem,
  topicTitle: we.title,
  marks: 4,
  difficulty: 'medium',
  exerciseNumber: 'Worked Example',
  exerciseId: 'worked-examples',
  curriculumRef: `Grade 11 Mathematics, Unit 1 Lesson 3 (Curve Sketching), Worked Example ${we.exampleNumber}`,
  questionNumber: `WE ${we.exampleNumber}`,
  isModelQuestion: true,
  givenData: [we.concept],
  toCalculateOrProve: we.title,
  relevantFormula: we.concept,
  intermediateSteps: we.steps,
  finalAnswer: `${we.finalAnswer}\n\n${we.conclusion}`,
  status: 'verified',
  sourceReferences: [
    {
      name: MATH_CHAPTER3_METADATA.sourceManual,
      url: 'https://moecdc.gov.np/storage/gallery/1672286726.pdf',
      license: 'public_curriculum',
      retrievedAt: '2026-12-03',
    },
  ],
}));

const exerciseAsSolved: SolvedQuestion[] = MATH_CHAPTER3_EXERCISE_3_1.map((q) => ({
  id: `q-g11-mat-c03-${q.id}`,
  chapterId: 'g11-mat-text-c03',
  subjectId: 'g11-sci-math',
  grade: '11',
  stream: 'science',
  type: 'numerical',
  questionText: q.prompt,
  topicTitle: q.title,
  marks: 4,
  difficulty: q.difficulty,
  exerciseNumber: q.exerciseNumber,
  exerciseId: 'ex3_1',
  curriculumRef: `Grade 11 Mathematics, Exercise ${q.exerciseNumber}, Question ${q.questionNumber}${q.subQuestionNumber || ''}`,
  questionNumber: q.questionNumber,
  subQuestionNumber: q.subQuestionNumber,
  isModelQuestion: false,
  givenData: [q.method],
  toCalculateOrProve: q.title,
  relevantFormula: q.method,
  intermediateSteps: q.steps,
  finalAnswer: `${q.finalAnswer}\n\n${q.conclusion}`,
  status: 'verified',
  sourceReferences: [
    {
      name: MATH_CHAPTER3_METADATA.sourceManual,
      url: 'https://moecdc.gov.np/storage/gallery/1672286726.pdf',
      license: 'public_curriculum',
      retrievedAt: '2026-12-03',
    },
  ],
}));

export const MATH_CHAPTER3_ALL_SOLVED_QUESTIONS: SolvedQuestion[] = [
  ...workedAsSolved,
  ...exerciseAsSolved,
];
