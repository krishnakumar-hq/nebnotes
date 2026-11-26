// Grade 11 Mathematics — Calculus
// Chapter 17: Application of Derivatives
// Fully source-verified against "A Complete Manual to BASIC MATHEMATICS: Grade XI (Sukunda Pustak Bhawan)"
// Textbook Unit 6 (Calculus), Textbook Page 452 (Exercise 17.1); Manual Pages 332–342.

import { SolvedQuestion } from '../types';

export type MathChapter17Module = 'notes' | 'worked' | 'exercises' | 'mcqs' | 'important';

export interface MathChapter17Section {
  id: string;
  number: string;
  title: string;
  learningOutcomes: string[];
  content: string;
}

export interface MathChapter17QuestionItem {
  id: string;
  exerciseNumber: '17.1';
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

export interface MathChapter17McqItem {
  id: string;
  category: 'monotonicity' | 'extrema' | 'concavity' | 'optimization';
  questionNumber: number;
  questionText: string;
  options: { key: 'A' | 'B' | 'C' | 'D'; text: string }[];
  correctOptionKey: 'A' | 'B' | 'C' | 'D';
  explanation: string;
  conceptTag: string;
}

export interface MathChapter17WorkedExample {
  id: string;
  exampleNumber: number;
  title: string;
  problem: string;
  concept: string;
  steps: string[];
  finalAnswer: string;
}

export interface MathChapter17ImportantQuestion {
  id: string;
  number: number;
  title: string;
  type: 'theorem_proof' | 'short_analytical' | 'long_derivation' | 'applied_optimization';
  question: string;
  marks: number;
  solution: string;
  nebRelevance: string;
}

// =========================================================================
// 1. SOURCE AUDIT & INVENTORY METADATA
// =========================================================================

export const MATH_CHAPTER17_METADATA = {
  subject: 'Mathematics',
  grade: '11',
  unitNumber: 6,
  unitTitle: 'Calculus',
  chapterNumber: 17,
  chapterTitle: 'Application of Derivatives',
  canonicalChapterId: 'g11-mat-text-c17',
  legacyChapterId: 'g11-mat-c14',
  sourceManual: 'A Complete Manual to BASIC MATHEMATICS: Grade XI (Sukunda Pustak Bhawan)',
  sourceManualPages: '332–342',
  textbookPages: '452 (Exercise 17.1)',
  totalExercises: 1,
  exerciseSubparts: {
    '17.1': 35, // Q1(2) + Q2(4) + Q3(5) + Q4(4) + Q5(8) + Q6(2) + Q7(4) + Q8-Q13(6) = 35
  },
  totalExerciseProblems: 35,
  totalWorkedExamples: 6,
  totalMcqs: 24, // Questions 1 to 24 from Manual pages 340–342
  totalImportantQuestions: 8,
  grandTotalItems: 73,
};

// =========================================================================
// 2. COMPREHENSIVE THEORY & NOTES (5 SECTIONS)
// =========================================================================

export const MATH_CHAPTER17_NOTES: MathChapter17Section[] = [
  {
    id: 'notes-sec-1',
    number: '17.1',
    title: 'Derivatives and Function Behaviour',
    learningOutcomes: [
      'Understand the physical and geometric interpretation of the first derivative as instantaneous rate of change',
      'Correlate the sign of f\'(x) with the geometric slope of tangent lines',
      'Distinguish between stationary points, critical numbers, and regular domain points'
    ],
    content: `### 1. Geometric & Physical Meaning of the First Derivative
Let $y = f(x)$ be a continuous function differentiable on an open interval $(a, b)$. The first derivative $f'(x) = \\frac{dy}{dx}$ measures the **instantaneous rate of change** of $y$ with respect to $x$, which geometrically represents the **slope of the tangent line** to the curve at the point $(x, f(x))$.

The algebraic sign of $f'(x)$ governs the immediate geometric direction of the curve:
1. **$f'(x) > 0$ (Positive Slope):** The tangent line makes an acute angle with the positive $x$-axis (slopes upwards from left to right). The function values $f(x)$ are strictly increasing.
2. **$f'(x) < 0$ (Negative Slope):** The tangent line makes an obtuse angle with the positive $x$-axis (slopes downwards from left to right). The function values $f(x)$ are strictly decreasing.
3. **$f'(x) = 0$ (Zero Slope):** The tangent line is perfectly horizontal (parallel to the $x$-axis). The rate of change momentarily pauses. Such points $x = c$ are termed **stationary points**.

$$\\begin{aligned}
\\text{Tangent Slope } m &= f'(x) = \\lim_{h \\to 0} \\frac{f(x + h) - f(x)}{h} \\\\
f'(x) > 0 &\\iff \\text{Function increases} \\\\
f'(x) < 0 &\\iff \\text{Function decreases} \\\\
f'(x) = 0 &\\iff \\text{Horizontal stationary tangent}
\\end{aligned}$$

### 2. Critical Numbers vs. Stationary Points
- **Stationary Point:** Any point $x = c$ in the domain of $f(x)$ where the derivative vanishes:
  $$f'(c) = 0$$
- **Critical Number:** Any point $x = c$ in the domain of $f(x)$ where either:
  1. $f'(c) = 0$ (a stationary critical number), OR
  2. $f'(c)$ does not exist (a sharp corner, cusp, or vertical tangent where $f(c)$ remains defined).

> [!NOTE]
> Every stationary point is a critical number, but not every critical number is a stationary point. In polynomial calculus, because polynomials are everywhere smooth and differentiable, all critical numbers are stationary points.`
  },
  {
    id: 'notes-sec-2',
    number: '17.2',
    title: 'Monotonicity: Increasing and Decreasing Functions',
    learningOutcomes: [
      'Define strictly increasing and strictly decreasing functions on intervals',
      'Formulate and apply the First Derivative Test for Monotonicity',
      'Construct rigorous sign charts by partitioning domains using critical numbers'
    ],
    content: `### 1. Formal Mathematical Definitions
Let $f(x)$ be defined on an interval $I$:
- **Strictly Increasing:** For any two numbers $x_1, x_2 \\in I$:
  $$x_1 < x_2 \\implies f(x_1) < f(x_2)$$
- **Strictly Decreasing:** For any two numbers $x_1, x_2 \\in I$:
  $$x_1 < x_2 \\implies f(x_1) > f(x_2)$$

### 2. The Derivative Criterion for Monotonicity
Let $f(x)$ be continuous on the closed interval $[a, b]$ and differentiable on the open interval $(a, b)$:
1. If $f'(x) > 0$ for all $x \\in (a, b)$, then $f(x)$ is **strictly increasing** on $[a, b]$.
2. If $f'(x) < 0$ for all $x \\in (a, b)$, then $f(x)$ is **strictly decreasing** on $[a, b]$.
3. If $f'(x) = 0$ for all $x \\in (a, b)$, then $f(x)$ is **constant** on $[a, b]$.

$$\\begin{aligned}
f'(x) &> 0 \\quad \\forall x \\in (a, b) \\implies f(x) \\uparrow \\text{ (Increasing on } [a, b]\\text{)} \\\\
f'(x) &< 0 \\quad \\forall x \\in (a, b) \\implies f(x) \\downarrow \\text{ (Decreasing on } [a, b]\\text{)}
\\end{aligned}$$

### 3. Systematic Algorithm for Finding Monotonic Intervals
To determine the intervals of increase and decrease for a differentiable function $f(x)$:
1. Compute the first derivative $f'(x)$.
2. Solve the equation $f'(x) = 0$ to find all stationary points $c_1 < c_2 < \\dots < c_k$. Include any points where $f'(x)$ is undefined.
3. These critical points subdivide the domain into open test intervals: $(-\\infty, c_1), (c_1, c_2), \\dots, (c_k, \\infty)$.
4. Choose an arbitrary test point $x_0$ inside each sub-interval and compute the sign of $f'(x_0)$.
5. Summarize findings in a **Monotonicity Sign Table**:

| Test Interval | Test Point $x_0$ | Sign of Factors of $f'(x)$ | Sign of $f'(x)$ | Conclusion on $f(x)$ |
| :--- | :--- | :--- | :--- | :--- |
| $(-\\infty, c_1)$ | $t_1$ | Evaluated signs | $+$ or $-$ | Increasing / Decreasing |
| $(c_1, c_2)$ | $t_2$ | Evaluated signs | $+$ or $-$ | Increasing / Decreasing |
| $(c_2, \\infty)$ | $t_3$ | Evaluated signs | $+$ or $-$ | Increasing / Decreasing |`
  },
  {
    id: 'notes-sec-3',
    number: '17.3',
    title: 'Extreme Values of Functions: Local & Absolute Extrema',
    learningOutcomes: [
      'Distinguish between local (relative) and global (absolute) extrema',
      'Master the First Derivative Test for local maxima and minima',
      'Apply the Second Derivative Test and understand its limitation when f\'\'(c) = 0',
      'Implement the Extreme Value Theorem algorithm on closed intervals [a, b]'
    ],
    content: `### 1. Local Extrema vs. Absolute Extrema
- **Local Maximum:** $f(c)$ is a local maximum if there exists an open interval $(c - h, c + h)$ around $c$ such that:
  $$f(c) \\ge f(x) \\quad \\forall x \\in (c - h, c + h)$$
- **Local Minimum:** $f(c)$ is a local minimum if there exists an open interval $(c - h, c + h)$ around $c$ such that:
  $$f(c) \\le f(x) \\quad \\forall x \\in (c - h, c + h)$$
- **Absolute (Global) Extremum:** The overall highest or lowest value attained on the entire domain $D$:
  $$\\text{Absolute Max: } f(c) \\ge f(x) \\; \\forall x \\in D; \\quad \\text{Absolute Min: } f(c) \\le f(x) \\; \\forall x \\in D$$

> [!IMPORTANT]
> **Fermat’s Theorem on Stationary Points:** If $f(x)$ has a local extremum at an interior point $x = c$ and $f'(c)$ exists, then $f'(c) = 0$. However, $f'(c) = 0$ is a **necessary condition**, NOT a sufficient condition (e.g., $f(x) = x^3$ has $f'(0) = 0$, but $x = 0$ is a horizontal inflection point, neither maximum nor minimum).

### 2. The First Derivative Test for Local Extrema
Let $c$ be a critical number of a continuous function $f(x)$:
1. **Local Maximum:** If $f'(x)$ changes sign from **positive to negative** as $x$ increases through $c$ ($+$ to $-$), then $f(c)$ is a **local maximum**.
2. **Local Minimum:** If $f'(x)$ changes sign from **negative to positive** as $x$ increases through $c$ ($-$ to $+$), then $f(c)$ is a **local minimum**.
3. **No Extremum:** If $f'(x)$ does NOT change sign as $x$ passes through $c$ ($+$ to $+$, or $-$ to $-$), then $f(c)$ is neither a local maximum nor a local minimum.

### 3. The Second Derivative Test
Let $f(x)$ be twice differentiable on an open interval containing $c$ with $f'(c) = 0$:
1. If $f''(c) < 0$, then the curve is concave downward, and $f(c)$ is a **local maximum value**.
2. If $f''(c) > 0$, then the curve is concave upward, and $f(c)$ is a **local minimum value**.
3. If $f''(c) = 0$, the test is **inconclusive**! (You must revert to the First Derivative Test or inspect higher derivatives).

$$\\begin{aligned}
\\begin{cases}
f'(c) = 0 \\\\
f''(c) < 0
\\end{cases} &\\implies \\text{Local Maximum at } x = c \\\\
\\begin{cases}
f'(c) = 0 \\\\
f''(c) > 0
\\end{cases} &\\implies \\text{Local Minimum at } x = c
\\end{aligned}$$

### 4. Closed Interval Method (Absolute Extrema on $[a, b]$)
By the **Extreme Value Theorem**, a continuous function on a closed bounded interval $[a, b]$ is guaranteed to attain both an absolute maximum and an absolute minimum:
1. Find all critical numbers $c_1, c_2, \\dots \\in (a, b)$ where $f'(c) = 0$ or $f'(c)$ is undefined.
2. Evaluate $f(x)$ at all critical points: $f(c_1), f(c_2), \\dots$
3. Evaluate $f(x)$ at the domain endpoints: $f(a)$ and $f(b)$.
4. The largest of these values is the **absolute maximum**, and the smallest is the **absolute minimum**.`
  },
  {
    id: 'notes-sec-4',
    number: '17.4',
    title: 'Concavity and Points of Inflection',
    learningOutcomes: [
      'Define concavity upward (convex) and concavity downward (concave)',
      'Establish the Second Derivative Concavity Test',
      'Identify and verify points of inflection with true sign reversal of f\'\'(x)'
    ],
    content: `### 1. Geometric Concept of Concavity
Concavity describes the bending curvature of a graph relative to its tangent lines:
- **Concave Upward (CU):** The graph lies strictly **above** all its tangent lines on an open interval $I$. The slope of the tangent $f'(x)$ is an increasing function, which means the rate of change of slope is positive:
  $$f''(x) > 0 \\quad \\forall x \\in I$$
- **Concave Downward (CD):** The graph lies strictly **below** all its tangent lines on an open interval $I$. The slope of the tangent $f'(x)$ is a decreasing function, which means the rate of change of slope is negative:
  $$f''(x) < 0 \\quad \\forall x \\in I$$

$$\\begin{aligned}
f''(x) &> 0 \\iff \\text{Concave Upward } \\bigcup \\text{ (Smiling curve)} \\\\
f''(x) &< 0 \\iff \\text{Concave Downward } \\bigcap \\text{ (Frowning curve)}
\\end{aligned}$$

### 2. Definition & Verification of Points of Inflection
A point $P(c, f(c))$ on the curve is called a **point of inflection** if:
1. The function is continuous at $x = c$, AND
2. The curve changes concavity at $x = c$ (transitions from concave upward to concave downward, or from concave downward to concave upward).

> [!WARNING]
> **False Inflection Fallacy:** The algebraic condition $f''(c) = 0$ is a candidate condition, but it is **not sufficient**. For example, for $f(x) = x^4$, $f''(x) = 12x^2 \\implies f''(0) = 0$. However, for $x < 0$, $f''(x) > 0$ and for $x > 0$, $f''(x) > 0$. The graph remains concave upward on both sides, so $(0, 0)$ is a local minimum, NOT a point of inflection! Always verify that $f''(x)$ strictly changes sign across $x = c$.

| Test Interval | Test Point $x_0$ | Sign of $f''(x_0)$ | Concavity State |
| :--- | :--- | :--- | :--- |
| $x < c$ | Left test point | Negative ($-$) | Concave Downward $\\bigcap$ |
| $x = c$ | Candidate point | $f''(c) = 0$ | **Point of Inflection** |
| $x > c$ | Right test point | Positive ($+$) | Concave Upward $\\bigcup$ |`
  },
  {
    id: 'notes-sec-5',
    number: '17.5',
    title: 'Applied Optimization: Geometric & Physical Modeling',
    learningOutcomes: [
      'Translate verbal word problems into single-variable objective functions',
      'Establish geometric constraint equations and realistic domain boundaries',
      'Apply derivative tests to maximize area/volume and minimize cost/material'
    ],
    content: `### 1. The 5-Stage Mathematical Optimization Protocol
Applied optimization problems require translating physical constraints into differential calculus models:

1. **Step 1 (Variable Identification & Diagram):** Draw a clear geometric sketch where applicable. Assign symbols to independent and dependent quantities (e.g., length $x$, width $y$, area $A$, perimeter $P$, volume $V$).
2. **Step 2 (Primary Objective Function):** Write the formula for the quantity to be maximized or minimized (e.g., $A = xy$).
3. **Step 3 (Secondary Constraint Equation):** Use the given physical condition to eliminate excess variables, expressing the objective function entirely in terms of a single independent variable:
   $$\\text{Constraint: } 2x + 2y = P \\implies y = \\frac{P - 2x}{2} \\implies A(x) = x\\left(\\frac{P - 2x}{2}\\right)$$
4. **Step 4 (Feasible Physical Domain):** Establish domain boundaries from non-negativity of dimensions (e.g., $x > 0$ and $y > 0 \\implies 0 < x < P/2$).
5. **Step 5 (Differentiation & Extremum Verification):** Compute $A'(x)$, set $A'(x) = 0$ to find critical values, and verify optimality using the Second Derivative Test:
   $$A''(x) < 0 \\implies \\text{Maximum Area}; \\quad A''(x) > 0 \\implies \\text{Minimum Cost}$$

### 2. Standard NEB Grade 11 Optimization Archetypes
- **Fencing Rectangular Garden:** Enclosing maximum rectangular area with fixed perimeter $P$. Optimal geometry is always a **square** ($x = y = P/4$, maximum area $A = P^2/16$).
- **Partitioned Field:** A rectangular enclosure subdivided into two plots by a parallel fence ($2x + 3y = L$). Optimal area occurs when fencing along the three parallel lengths equals fencing along the two perpendicular sides.
- **Norman Window:** A rectangle surmounted by a semi-circle with fixed perimeter. Maximizing light admission requires optimal radius $r = \\frac{P}{\\pi + 4}$.
- **Closed Cylindrical Can:** Minimizing surface area for fixed volume $V = \\pi r^2 h$. Optimal shape satisfies $h = 2r$ (height equals diameter).
- **Sum of Squares:** Two numbers $x, y$ with fixed sum $S$ whose sum of squares $x^2 + y^2$ is minimum. Optimal solution requires $x = y = S/2$.`.trim()
  }
];

// =========================================================================
// 3. SOLVED METHODOLOGY EXAMPLES (6 REPRESENTATIVE MODELS)
// =========================================================================

export const MATH_CHAPTER17_WORKED_EXAMPLES: MathChapter17WorkedExample[] = [
  {
    id: 'we-17-01',
    exampleNumber: 1,
    title: 'Monotonicity Analysis and Interval Partitioning',
    problem: 'Find the intervals in which the function $f(x) = 2x^3 - 3x^2 - 36x + 7$ is strictly increasing or strictly decreasing.',
    concept: 'Monotonicity & Sign Chart Algorithm',
    steps: [
      'Compute the first derivative $f\'(x)$:\\\n\n$$\n\\begin{aligned}\n\\\nf(x) &= 2x^3 - 3x^2 - 36x + 7 \\\\[8pt]\n\\\nf\'(x) &= \\frac{d}{dx}(2x^3 - 3x^2 - 36x + 7) \\\\[8pt]\n\\\n&= 6x^2 - 6x - 36 \\\\[8pt]\n\\\n&= 6(x^2 - x - 6) \\\\[8pt]\n\\\n&= 6(x - 3)(x + 2)\\\n\\end{aligned}\n$$',
      'Find stationary critical points:\\\nSetting $f\'(x) = 0$ gives:\\\n\n$$\n\\begin{aligned}\n\\\n6(x - 3)(x + 2) &= 0 \\\\[8pt]\n\\\nx - 3 = 0 \\quad &\\text{or} \\quad x + 2 = 0 \\\\[8pt]\n\\\nx &= 3 \\quad \\text{or} \\quad x = -2\\\n\\end{aligned}\n$$\n\\\nThe points $x = -2$ and $x = 3$ divide the real number line $(-\\infty, \\infty)$ into three disjoint open intervals: $(-\\infty, -2)$, $(-2, 3)$, and $(3, \\infty)$.',
      'Construct the interval sign table:\\\n\\\n| Interval | Test Value $x$ | Factor $(x - 3)$ | Factor $(x + 2)$ | Sign of $f\'(x)$ | Behaviour of $f(x)$ |\\\n| :--- | :--- | :--- | :--- | :--- | :--- |\\\n| $(-\\infty, -2)$ | $x = -3$ | $(-)$ | $(-)$ | $(+)(-) = + > 0$ | **Strictly Increasing** $\\uparrow$ |\\\n| $(-2, 3)$ | $x = 0$ | $(-)$ | $(+)$ | $(-)(+) = - < 0$ | **Strictly Decreasing** $\\downarrow$ |\\\n| $(3, \\infty)$ | $x = 4$ | $(+)$ | $(+)$ | $(+)(+) = + > 0$ | **Strictly Increasing** $\\uparrow$ |',
      'Formulate the final conclusion:\\\n\n$$\n\\begin{aligned}\n\\\nf(x) &\\text{ is strictly increasing on } (-\\infty, -2) \\cup (3, \\infty) \\\\[8pt]\n\\\nf(x) &\\text{ is strictly decreasing on } (-2, 3)\\\n\\end{aligned}\n$$'
    ],
    finalAnswer: '$$\\textbf{Answer:}\\quad \\boxed{\\text{Increasing on } (-\\infty, -2) \\cup (3, \\infty), \\; \\text{Decreasing on } (-2, 3)}$$'
  },
  {
    id: 'we-17-02',
    exampleNumber: 2,
    title: 'Local Extrema Classification via Second Derivative Test',
    problem: 'Find all local maximum and minimum values of $f(x) = x^3 - 3x^2 - 9x + 5$ and verify their nature using the Second Derivative Test.',
    concept: 'Stationary Points & Second Derivative Test',
    steps: [
      'Compute first and second derivatives:\\\n\n$$\n\\begin{aligned}\n\\\nf(x) &= x^3 - 3x^2 - 9x + 5 \\\\[8pt]\n\\\nf\'(x) &= 3x^2 - 6x - 9 \\\\[8pt]\n&= 3(x^2 - 2x - 3) \\\\[8pt]\n&= 3(x - 3)(x + 1) \\\\[8pt]\n\\\nf\'\'(x) &= \\frac{d}{dx}(3x^2 - 6x - 9) \\\\[8pt]\n&= 6x - 6 \\\\[8pt]\n&= 6(x - 1)\\\n\\end{aligned}\n$$',
      'Solve for stationary critical points:\\\n\n$$\n\\begin{aligned}\n\\\nf\'(x) &= 0 \\\\[8pt]\n\\\n3(x - 3)(x + 1) &= 0 \\\\[8pt]\n\\\nx &= 3 \\quad \\text{or} \\quad x = -1\\\n\\end{aligned}\n$$',
      'Apply the Second Derivative Test at each candidate:\\\n\n$$\n\\begin{aligned}\n\\\n\\text{At } x &= -1: \\quad f\'\'(-1) \\\\[8pt]\n&= 6(-1 - 1) \\\\[8pt]\n&= -12 < 0 \\\\[8pt]\n\\\n\\implies x &= -1 \\text{ is a point of local maximum.} \\\\[8pt]\n\\\n\\text{At } x &= 3: \\quad f\'\'(3) \\\\[8pt]\n&= 6(3 - 1) \\\\[8pt]\n&= 12 > 0 \\\\[8pt]\n\\\n\\implies x &= 3 \\text{ is a point of local minimum.}\\\n\\end{aligned}\n$$',
      'Calculate the corresponding local extreme values:\\\n\n$$\n\\begin{aligned}\n\\\n\\text{Local Maximum Value: } f(-1) &= (-1)^3 - 3(-1)^2 - 9(-1) + 5 \\\\[8pt]\n\\\n&= -1 - 3 + 9 + 5 \\\\[8pt]\n\\\n&= 10 \\\\[8pt]\n\\\n\\text{Local Minimum Value: } f(3) &= 3^3 - 3(3)^2 - 9(3) + 5 \\\\[8pt]\n\\\n&= 27 - 27 - 27 + 5 \\\\[8pt]\n\\\n&= -22\\\n\\end{aligned}\n$$'
    ],
    finalAnswer: '$$\\textbf{Answer:}\\quad \\boxed{\\text{Local Max } = 10 \\text{ at } x = -1, \\; \\text{Local Min } = -22 \\text{ at } x = 3}$$'
  },
  {
    id: 'we-17-03',
    exampleNumber: 3,
    title: 'Absolute Extrema on a Closed Bounded Interval',
    problem: 'Find the absolute maximum and absolute minimum values of $f(x) = 2x^3 - 3x^2 - 12x + 1$ on the closed interval $[-2, 3]$.',
    concept: 'Extreme Value Theorem & Closed Interval Method',
    steps: [
      'Differentiate and find interior critical numbers:\\\n\n$$\n\\begin{aligned}\n\\\nf(x) &= 2x^3 - 3x^2 - 12x + 1 \\\\[8pt]\n\\\nf\'(x) &= 6x^2 - 6x - 12 \\\\[8pt]\n&= 6(x^2 - x - 2) \\\\[8pt]\n&= 6(x - 2)(x + 1) \\\\[8pt]\n\\\nf\'(x) &= 0 \\implies x = -1 \\quad \\text{or} \\quad x = 2\\\n\\end{aligned}\n$$\n\\\nBoth interior critical points $x = -1$ and $x = 2$ lie strictly inside $[-2, 3]$.',
      'Evaluate $f(x)$ at all critical points and interval endpoints:\\\n\n$$\n\\begin{aligned}\n\\\n\\text{Left Endpoint: } f(-2) &= 2(-2)^3 - 3(-2)^2 - 12(-2) + 1 \\\\[8pt]\n\\ &= -16 - 12 + 24 + 1 \\\\[8pt]\n&= -3 \\\\[8pt]\n\\\n\\text{Critical Point: } f(-1) &= 2(-1)^3 - 3(-1)^2 - 12(-1) + 1 \\\\[8pt]\n\\ &= -2 - 3 + 12 + 1 \\\\[8pt]\n&= 8 \\\\[8pt]\n\\\n\\text{Critical Point: } f(2) &= 2(2)^3 - 3(2)^2 - 12(2) + 1 \\\\[8pt]\n\\ &= 16 - 12 - 24 + 1 \\\\[8pt]\n&= -19 \\\\[8pt]\n\\\n\\text{Right Endpoint: } f(3) &= 2(3)^3 - 3(3)^2 - 12(3) + 1 \\\\[8pt]\n\\ &= 54 - 27 - 36 + 1 \\\\[8pt]\n&= -8\\\n\\end{aligned}\n$$',
      'Compare candidate values:\\\nAmong the evaluated set $\\{-3, 8, -19, -8\\}$:\\\n\n$$\n\\begin{aligned}\n\\\n\\text{Maximum Candidate Value} &= 8 \\quad (\\text{at } x = -1) \\\\[8pt]\n\\\n\\text{Minimum Candidate Value} &= -19 \\quad (\\text{at } x = 2)\\\n\\end{aligned}\n$$'
    ],
    finalAnswer: '$$\\textbf{Answer:}\\quad \\boxed{\\text{Absolute Maximum} = 8 \\text{ at } x = -1, \\; \\text{Absolute Minimum} = -19 \\text{ at } x = 2}$$'
  },
  {
    id: 'we-17-04',
    exampleNumber: 4,
    title: 'Concavity Intervals and Points of Inflection',
    problem: 'Determine the intervals of concavity and find all points of inflection of the curve $f(x) = 3x^4 - 4x^3 - 12x^2 + 5$.',
    concept: 'Second Derivative Concavity Test & Inflection Criterion',
    steps: [
      'Compute first and second derivatives:\\\n\n$$\n\\begin{aligned}\n\\\nf(x) &= 3x^4 - 4x^3 - 12x^2 + 5 \\\\[8pt]\n\\\nf\'(x) &= 12x^3 - 12x^2 - 24x \\\\[8pt]\n&= 12x(x^2 - x - 2) \\\\[8pt]\n&= 12x(x - 2)(x + 1) \\\\[8pt]\n\\\nf\'\'(x) &= 36x^2 - 24x - 24 \\\\[8pt]\n&= 12(3x^2 - 2x - 2)\\\n\\end{aligned}\n$$',
      'Solve $f\'\'(x) = 0$ for inflection candidates:\\\n\n$$\n\\begin{aligned}\n\\\n3x^2 - 2x - 2 &= 0 \\\\[8pt]\n\\\nx &= \\frac{-(-2) \\pm \\sqrt{(-2)^2 - 4(3)(-2)}}{2(3)} \\\\[8pt]\n\\ &= \\frac{2 \\pm \\sqrt{4 + 24}}{6} \\\\[8pt]\n&= \\frac{2 \\pm \\sqrt{28}}{6} \\\\[8pt]\n&= \\frac{1 \\pm \\sqrt{7}}{3}\\\n\\end{aligned}\n$$\n\\\nLet $c_1 = \\frac{1 - \\sqrt{7}}{3} \\approx -0.55$ and $c_2 = \\frac{1 + \\sqrt{7}}{3} \\approx 1.22$.',
      'Construct concavity sign chart:\\\nSince $3x^2 - 2x - 2$ is an upward parabola:\\\n- For $x < c_1$: $f\'\'(x) > 0 \\implies$ **Concave Upward** $\\bigcup$\\\n- For $c_1 < x < c_2$: $f\'\'(x) < 0 \\implies$ **Concave Downward** $\\bigcap$\\\n- For $x > c_2$: $f\'\'(x) > 0 \\implies$ **Concave Upward** $\\bigcup$\\\nBecause $f\'\'(x)$ changes sign across both $c_1$ and $c_2$, both candidates yield genuine points of inflection.'
    ],
    finalAnswer: '$$\\textbf{Answer:}\\quad \\boxed{\\text{CU on } \\left(-\\infty, \\frac{1-\\sqrt{7}}{3}\\right) \\cup \\left(\\frac{1+\\sqrt{7}}{3}, \\infty\\right), \\; \\text{CD on } \\left(\\frac{1-\\sqrt{7}}{3}, \\frac{1+\\sqrt{7}}{3}\\right)}$$'
  },
  {
    id: 'we-17-05',
    exampleNumber: 5,
    title: 'Geometric Optimization: Maximum Rectangular Enclosure',
    problem: 'A farmer has $200\\text{ meters}$ of fencing material to enclose a rectangular pasture. Find the dimensions that maximize the enclosed area.',
    concept: 'Constrained Geometric Area Maximization',
    steps: [
      'Define variables and formulate perimeter constraint:\\\nLet $x$ denote length and $y$ denote breadth in meters.\\\n\n$$\n\\begin{aligned}\n\\\n\\text{Perimeter } P &= 2x + 2y \\\\[8pt]\n&= 200 \\\\[8pt]\n\\\nx + y &= 100 \\\\[8pt]\n\\\ny &= 100 - x\\\n\\end{aligned}\n$$\n\\\nSince physical dimensions must be positive, $x > 0$ and $100 - x > 0 \\implies 0 < x < 100$.',
      'Express Area as a single-variable function:\\\n\n$$\n\\begin{aligned}\n\\\nA(x) &= x \\cdot y \\\\[8pt]\n\\\n&= x(100 - x) \\\\[8pt]\n\\\n&= 100x - x^2\\\n\\end{aligned}\n$$',
      'Differentiate and find critical value:\\\n\n$$\n\\begin{aligned}\n\\\nA\'(x) &= \\frac{d}{dx}(100x - x^2) \\\\[8pt]\n&= 100 - 2x \\\\[8pt]\n\\\nA\'(x) &= 0 \\implies 100 - 2x = 0 \\implies 2x = 100 \\implies x = 50\\text{ m}\\\n\\end{aligned}\n$$',
      'Verify maximum via Second Derivative Test:\\\n\n$$\n\\begin{aligned}\n\\\nA\'\'(x) &= \\frac{d}{dx}(100 - 2x) \\\\[8pt]\n&= -2 \\\\[8pt]\n\\\nA\'\'(50) &= -2 < 0 \\implies \\text{Strict global maximum at } x = 50\\text{ m.}\\\n\\end{aligned}\n$$\n\\\nBreadth: $y = 100 - 50 = 50\\text{ m}$. Maximum Area: $A = 50 \\times 50 = 2500\\text{ m}^2$.'
    ],
    finalAnswer: '$$\\textbf{Answer:}\\quad \\boxed{\\text{Dimensions: } 50\\text{ m} \\times 50\\text{ m} \\text{ (Square)}, \\; \\text{Maximum Area} = 2500\\text{ m}^2}$$'
  },
  {
    id: 'we-17-06',
    exampleNumber: 6,
    title: '3D Box Optimization: Open Sheet Folding',
    problem: 'An open rectangular box is to be constructed from a flat sheet of tin $16\\text{ cm}$ long and $10\\text{ cm}$ wide by cutting equal squares of side $x$ from each corner and bending up the sides. Find the value of $x$ that maximizes the volume of the box.',
    concept: 'Volumetric Optimization with Boundary Constraints',
    steps: [
      'Express box dimensions in terms of corner cut $x$:\\\nWhen squares of side $x$ are removed from the corners:\\\n\n$$\n\\begin{aligned}\n\\\n\\text{Length } L &= 16 - 2x \\\\[8pt]\n\\\n\\text{Width } W &= 10 - 2x \\\\[8pt]\n\\\n\\text{Height } H &= x\\\n\\end{aligned}\n$$\n\\\nPhysical feasibility requires all dimensions to be positive:\\\n$$x > 0, \\quad 10 - 2x > 0 \\implies x < 5 \\implies 0 < x < 5$$',
      'Formulate volume objective function $V(x)$:\\\n\n$$\n\\begin{aligned}\n\\\nV(x) &= L \\cdot W \\cdot H \\\\[8pt]\n\\\n&= (16 - 2x)(10 - 2x)x \\\\[8pt]\n\\\n&= (160 - 52x + 4x^2)x \\\\[8pt]\n\\\n&= 4x^3 - 52x^2 + 160x\\\n\\end{aligned}\n$$',
      'Differentiate and solve $V\'(x) = 0$:\\\n\n$$\n\\begin{aligned}\n\\\nV\'(x) &= 12x^2 - 104x + 160 \\\\[8pt]\n\\\n&= 4(3x^2 - 26x + 40) \\\\[8pt]\n\\\n&= 4(3x - 20)(x - 2) \\\\[8pt]\n\\\nV\'(x) &= 0 \\implies x = 2 \\quad \\text{or} \\quad x = \\frac{20}{3} \\approx 6.67\\\n\\end{aligned}\n$$\n\\\nSince $x = 20/3 > 5$ lies outside the physical domain, the only viable critical candidate is $x = 2\\text{ cm}$.',
      'Verify maximum via Second Derivative Test:\\\n\n$$\n\\begin{aligned}\n\\\nV\'\'(x) &= 24x - 104 \\\\[8pt]\n\\\nV\'\'(2) &= 24(2) - 104 = 48 - 104 = -56 < 0 \\implies \\text{Maximum Volume}\\\n\\end{aligned}\n$$\n\\\nMaximum Volume: $V(2) = (16 - 4)(10 - 4)(2) = 12 \\times 6 \\times 2 = 144\\text{ cm}^3$.'
    ],
    finalAnswer: '$$\\textbf{Answer:}\\quad \\boxed{\\text{Corner Cut } x = 2\\text{ cm}, \\; \\text{Maximum Volume} = 144\\text{ cm}^3}$$'
  }
];

// =========================================================================
// 4. TEXTBOOK EXERCISES (EXERCISE 17.1 — ALL 35 SOURCE PROBLEMS)
// =========================================================================

export const MATH_CHAPTER17_EXERCISE_17_1: MathChapter17QuestionItem[] = [
  // -------------------------------------------------------------------------
  // Question 1: Point-Wise Monotonicity Testing (2 Subparts)
  // -------------------------------------------------------------------------
  {
    id: 'ex17_1-q01-i',
    exerciseNumber: '17.1',
    questionNumber: '1',
    subQuestionNumber: '(i)',
    title: 'Point Monotonicity of Quadratic Function',
    prompt: 'Examine whether the function $f(x) = 15x^2 - 14x + 1$ is increasing or decreasing at $x = \\frac{2}{5}$ and $x = \\frac{5}{2}$.',
    method: 'First Derivative Sign Evaluation',
    relevantFormula: 'f\'(x) > 0 \\implies \\text{Increasing}, \\quad f\'(x) < 0 \\implies \\text{Decreasing}',
    steps: [
      '**Differentiate the given quadratic function with respect to $x$:**\\\n\n$$\n\\begin{aligned}\n\\\nf(x) &= 15x^2 - 14x + 1 \\\\[8pt]\n\\\nf\'(x) &= \\frac{d}{dx}(15x^2 - 14x + 1) \\\\[8pt]\n\\\n&= 30x - 14\\\n\\end{aligned}\n$$',
      '**Evaluate the derivative at the first point $x = \\frac{2}{5}$:**\\\n\n$$\n\\begin{aligned}\n\\\nf\'\\left(\\frac{2}{5}\\right) &= 30\\left(\\frac{2}{5}\\right) - 14 \\\\[8pt]\n\\\n&= 6 \\times 2 - 14 \\\\[8pt]\n\\\n&= 12 - 14 \\\\[8pt]\n\\\n&= -2 < 0\\\n\\end{aligned}\n$$\n\\\nSince $f\'\\left(\\frac{2}{5}\\right) < 0$, the function $f(x)$ is **strictly decreasing** at $x = \\frac{2}{5}$.',
      '**Evaluate the derivative at the second point $x = \\frac{5}{2}$:**\\\n\n$$\n\\begin{aligned}\n\\\nf\'\\left(\\frac{5}{2}\\right) &= 30\\left(\\frac{5}{2}\\right) - 14 \\\\[8pt]\n\\\n&= 15 \\times 5 - 14 \\\\[8pt]\n\\\n&= 75 - 14 \\\\[8pt]\n\\\n&= 61 > 0\\\n\\end{aligned}\n$$\n\\\nSince $f\'\\left(\\frac{5}{2}\\right) > 0$, the function $f(x)$ is **strictly increasing** at $x = \\frac{5}{2}$.'
    ],
    finalAnswer: '$$\\textbf{Answer:}\\quad \\boxed{\\text{Decreasing at } x = \\frac{2}{5}, \\; \\text{Increasing at } x = \\frac{5}{2}}$$',
    verifiedNotes: 'Source Typo Note: The printed manual page 332 contained an unseparated typo ("–12 0"); the correct arithmetic is $30(2/5) - 14 = 12 - 14 = -2 < 0$.',
    difficulty: 'easy'
  },
  {
    id: 'ex17_1-q01-ii',
    exerciseNumber: '17.1',
    questionNumber: '1',
    subQuestionNumber: '(ii)',
    title: 'Point Monotonicity of Cubic Function',
    prompt: 'Show that the function $f(x) = 2x^3 - 24x + 15$ is increasing at $x = 3$ and decreasing at $x = \\frac{3}{2}$.',
    method: 'First Derivative Sign Evaluation',
    relevantFormula: 'f\'(x) > 0 \\implies \\text{Increasing}, \\quad f\'(x) < 0 \\implies \\text{Decreasing}',
    steps: [
      '**Differentiate the given cubic function:**\\\n\n$$\n\\begin{aligned}\n\\\nf(x) &= 2x^3 - 24x + 15 \\\\[8pt]\n\\\nf\'(x) &= \\frac{d}{dx}(2x^3 - 24x + 15) \\\\[8pt]\n\\\n&= 6x^2 - 24 \\\\[8pt]\n\\\n&= 6(x^2 - 4)\\\n\\end{aligned}\n$$',
      '**Evaluate the derivative at $x = 3$:**\\\n\n$$\n\\begin{aligned}\n\\\nf\'(3) &= 6(3^2 - 4) \\\\[8pt]\n\\\n&= 6(9 - 4) \\\\[8pt]\n\\\n&= 6(5) \\\\[8pt]\n\\\n&= 30 > 0\\\n\\end{aligned}\n$$\n\\\nSince $f\'(3) = 30 > 0$, $f(x)$ is **increasing** at $x = 3$.',
      '**Evaluate the derivative at $x = \\frac{3}{2}$:**\\\n\n$$\n\\begin{aligned}\n\\\nf\'\\left(\\frac{3}{2}\\right) &= 6\\left[\\left(\\frac{3}{2}\\right)^2 - 4\\right] \\\\[8pt]\n\\\n&= 6\\left(\\frac{9}{4} - 4\\right) \\\\[8pt]\n\\\n&= 6\\left(\\frac{9 - 16}{4}\\right) \\\\[8pt]\n\\\n&= 6\\left(-\\frac{7}{4}\\right) \\\\[8pt]\n\\\n&= -\\frac{21}{2} < 0\\\n\\end{aligned}\n$$\n\\\nSince $f\'\\left(\\frac{3}{2}\\right) = -\\frac{21}{2} < 0$, $f(x)$ is **decreasing** at $x = \\frac{3}{2}$.'
    ],
    finalAnswer: '$$\\textbf{Answer:}\\quad \\boxed{f\'(3) = 30 > 0 \\text{ (Increasing)}, \\; f\'\\left(\\frac{3}{2}\\right) = -\\frac{21}{2} < 0 \\text{ (Decreasing)}}$$',
    difficulty: 'easy'
  },

  // -------------------------------------------------------------------------
  // Question 2: Monotonicity on Intervals and Global Real Line (4 Subparts)
  // -------------------------------------------------------------------------
  {
    id: 'ex17_1-q02-i',
    exerciseNumber: '17.1',
    questionNumber: '2',
    subQuestionNumber: '(i)',
    title: 'Monotonicity on Half-Open Interval',
    prompt: 'Test whether the function $f(x) = 2x^2 - 4x + 3$ is increasing or decreasing on the interval $(1, 4]$.',
    method: 'Derivative Factor Sign Analysis',
    relevantFormula: 'f\'(x) > 0 \\; \\forall x \\in I \\implies f(x) \\text{ is increasing on } I',
    steps: [
      '**Compute the derivative of the quadratic function:**\\\n\n$$\n\\begin{aligned}\n\\\nf(x) &= 2x^2 - 4x + 3 \\\\[8pt]\n\\\nf\'(x) &= \\frac{d}{dx}(2x^2 - 4x + 3) \\\\[8pt]\n\\\n&= 4x - 4 \\\\[8pt]\n\\\n&= 4(x - 1)\\\n\\end{aligned}\n$$',
      '**Analyze the sign of $f\'(x)$ on $(1, 4]$:**\\\nFor all $x \\in (1, 4]$, we have $x > 1$:\\\n\n$$\n\\begin{aligned}\n\\\nx &> 1 \\\\[8pt]\n\\\nx - 1 &> 0 \\\\[8pt]\n\\\n4(x - 1) &> 0 \\\\[8pt]\n\\\n\\implies f\'(x) &> 0 \\quad \\forall x \\in (1, 4]\\\n\\end{aligned}\n$$\n\\\nSince the first derivative is strictly positive throughout $(1, 4]$, the function $f(x)$ is **strictly increasing** on $(1, 4]$.'
    ],
    finalAnswer: '$$\\textbf{Answer:}\\quad \\boxed{f(x) \\text{ is strictly increasing on the interval } (1, 4]}$$',
    difficulty: 'easy'
  },
  {
    id: 'ex17_1-q02-ii',
    exerciseNumber: '17.1',
    questionNumber: '2',
    subQuestionNumber: '(ii)',
    title: 'Monotonicity on Negative Semi-Infinite Interval',
    prompt: 'Examine whether the function $f(x) = 16x - \\frac{4}{3}x^3$ is increasing or decreasing on the interval $(-\\infty, -2)$.',
    method: 'Factorization and Sign Evaluation',
    relevantFormula: 'f\'(x) < 0 \\; \\forall x \\in I \\implies f(x) \\text{ is decreasing on } I',
    steps: [
      '**Differentiate $f(x)$ with respect to $x$:**\\\n\n$$\n\\begin{aligned}\n\\\nf(x) &= 16x - \\frac{4}{3}x^3 \\\\[8pt]\n\\\nf\'(x) &= 16 - \\frac{4}{3}(3x^2) \\\\[8pt]\n\\\n&= 16 - 4x^2 \\\\[8pt]\n\\ &= 4(4 - x^2) \\\\[8pt]\n&= 4(2 - x)(2 + x)\\\n\\end{aligned}\n$$',
      '**Determine the sign of $f\'(x)$ for $x \\in (-\\infty, -2)$:**\\\nFor any $x < -2$:\\\n\n$$\n\\begin{aligned}\n\\\nx &< -2 \\\\[8pt]\n\\\nx^2 &> 4 \\\\[8pt]\n\\\n4 - x^2 &< 0 \\\\[8pt]\n\\\n4(4 - x^2) &< 0 \\\\[8pt]\n\\\n\\implies f\'(x) &< 0 \\quad \\forall x \\in (-\\infty, -2)\\\n\\end{aligned}\n$$\n\\\nSince $f\'(x) < 0$ on the entire interval $(-\\infty, -2)$, $f(x)$ is **strictly decreasing** on $(-\\infty, -2)$.'
    ],
    finalAnswer: '$$\\textbf{Answer:}\\quad \\boxed{f(x) \\text{ is strictly decreasing on } (-\\infty, -2)}$$',
    difficulty: 'easy'
  },
  {
    id: 'ex17_1-q02-iii',
    exerciseNumber: '17.1',
    questionNumber: '2',
    subQuestionNumber: '(iii)',
    title: 'Universal Decreasing Behaviour on All Real Numbers',
    prompt: 'Show that the function $f(x) = -x^3 + 6x^2 - 13x + 20$ is decreasing for all $x \\in \\mathbb{R}$.',
    method: 'Completing the Square on First Derivative',
    relevantFormula: 'f\'(x) < 0 \\; \\forall x \\in \\mathbb{R} \\implies f(x) \\text{ is strictly decreasing on } \\mathbb{R}',
    steps: [
      '**Differentiate $f(x)$:**\\\n\n$$\n\\begin{aligned}\n\\\nf(x) &= -x^3 + 6x^2 - 13x + 20 \\\\[8pt]\n\\\nf\'(x) &= \\frac{d}{dx}(-x^3 + 6x^2 - 13x + 20) \\\\[8pt]\n\\\n&= -3x^2 + 12x - 13\\\n\\end{aligned}\n$$',
      '**Complete the square on the quadratic derivative:**\\\n\n$$\n\\begin{aligned}\n\\\nf\'(x) &= -3(x^2 - 4x) - 13 \\\\[8pt]\n\\\n&= -3(x^2 - 4x + 4 - 4) - 13 \\\\[8pt]\n\\\n&= -3[(x - 2)^2 - 4] - 13 \\\\[8pt]\n\\\n&= -3(x - 2)^2 + 12 - 13 \\\\[8pt]\n\\\n&= -3(x - 2)^2 - 1\\\n\\end{aligned}\n$$',
      '**Deduce the sign of $f\'(x)$:**\\\nSince $(x - 2)^2 \\ge 0$ for all real numbers $x$:\\\n\n$$\n\\begin{aligned}\n\\\n-3(x - 2)^2 &\\le 0 \\\\[8pt]\n\\\n-3(x - 2)^2 - 1 &\\le -1 < 0 \\quad \\forall x \\in \\mathbb{R} \\\\[8pt]\n\\\n\\implies f\'(x) &< 0 \\quad \\forall x \\in \\mathbb{R}\\\n\\end{aligned}\n$$\n\\\nSince $f\'(x)$ is strictly negative everywhere on $\\mathbb{R}$, $f(x)$ is strictly decreasing for all $x \\in \\mathbb{R}$.'
    ],
    finalAnswer: '$$\\textbf{Answer:}\\quad \\boxed{f\'(x) = -3(x - 2)^2 - 1 \\le -1 < 0 \\implies f(x) \\text{ is decreasing for all } x \\in \\mathbb{R}}$$',
    difficulty: 'medium'
  },
  {
    id: 'ex17_1-q02-iv',
    exerciseNumber: '17.1',
    questionNumber: '2',
    subQuestionNumber: '(iv)',
    title: 'Monotonicity with a Punctured Domain',
    prompt: 'Show that the function $f(x) = 4x - \\frac{9}{x} + 6$ is increasing for all $x \\in \\mathbb{R}$ except at $x = 0$.',
    method: 'Power Rule and Algebraic Sign Proof',
    relevantFormula: 'x^2 > 0 \\; \\forall x \\ne 0 \\implies f\'(x) > 0',
    steps: [
      '**Differentiate $f(x) = 4x - 9x^{-1} + 6$:**\\\n\n$$\n\\begin{aligned}\n\\\nf(x) &= 4x - \\frac{9}{x} + 6 \\\\[8pt]\n\\\nf\'(x) &= \\frac{d}{dx}(4x - 9x^{-1} + 6) \\\\[8pt]\n\\\n&= 4 - 9(-1)x^{-2} + 0 \\\\[8pt]\n\\\n&= 4 + \\frac{9}{x^2}\\\n\\end{aligned}\n$$',
      '**Analyze the sign for all $x \\\ne 0$:**\\\nFor any real $x \\\ne 0$, the square of a real number is strictly positive:\\\n\n$$\n\\begin{aligned}\n\\\nx^2 &> 0 \\\\[8pt]\n\\\n\\frac{9}{x^2} &> 0 \\\\[8pt]\n\\\n4 + \\frac{9}{x^2} &> 4 > 0 \\quad \\forall x \\in \\mathbb{R} \\setminus \\{0\\}\\\n\\end{aligned}\n$$\n\\\nAt $x = 0$, both $f(x)$ and $f\'(x)$ are undefined.\\\nTherefore, $f(x)$ is strictly increasing for all $x \\in \\mathbb{R}$ except at $x = 0$.'
    ],
    finalAnswer: '$$\\textbf{Answer:}\\quad \\boxed{f\'(x) = 4 + \\frac{9}{x^2} \\ge 4 > 0 \\implies f(x) \\text{ is increasing for all } x \\in \\mathbb{R} \\setminus \\{0\\}}$$',
    difficulty: 'easy'
  },

  // -------------------------------------------------------------------------
  // Question 3: Intervals of Increase and Decrease (5 Subparts)
  // -------------------------------------------------------------------------
  {
    id: 'ex17_1-q03-i',
    exerciseNumber: '17.1',
    questionNumber: '3',
    subQuestionNumber: '(i)',
    title: 'Monotonic Intervals of Quadratic Parabola',
    prompt: 'Find the intervals in which the function $f(x) = 3x^2 - 6x + 5$ is increasing or decreasing.',
    method: 'Stationary Point Partitioning',
    steps: [
      '**Find the first derivative:**\\\n\n$$\n\\begin{aligned}\n\\\nf(x) &= 3x^2 - 6x + 5 \\\\[8pt]\n\\\nf\'(x) &= 6x - 6 \\\\[8pt]\n&= 6(x - 1)\\\n\\end{aligned}\n$$',
      '**Find the stationary critical point:**\\\n\n$$\n\\begin{aligned}\n\\\nf\'(x) &= 0 \\implies 6(x - 1) = 0 \\implies x = 1\\\n\\end{aligned}\n$$\n\\\nThe point $x = 1$ divides the domain into two intervals: $(-\\infty, 1)$ and $(1, \\infty)$.',
      '**Test the sign of $f\'(x)$ on each interval:**\\\n- For $x < 1$: $x - 1 < 0 \\implies f\'(x) = 6(x - 1) < 0$. Hence, $f(x)$ is decreasing on $(-\\infty, 1)$.\\\n- For $x > 1$: $x - 1 > 0 \\implies f\'(x) = 6(x - 1) > 0$. Hence, $f(x)$ is increasing on $(1, \\infty)$.'
    ],
    finalAnswer: '$$\\textbf{Answer:}\\quad \\boxed{\\text{Increasing on } (1, \\infty), \\; \\text{Decreasing on } (-\\infty, 1)}$$',
    difficulty: 'easy'
  },
  {
    id: 'ex17_1-q03-ii',
    exerciseNumber: '17.1',
    questionNumber: '3',
    subQuestionNumber: '(ii)',
    title: 'Monotonic Intervals of Quartic Function',
    prompt: 'Find the intervals in which the function $f(x) = x^4 - \\frac{1}{3}x^3$ is increasing or decreasing.',
    method: 'Factoring Higher-Order Derivative',
    steps: [
      '**Differentiate $f(x)$:**\\\n\n$$\n\\begin{aligned}\n\\\nf(x) &= x^4 - \\frac{1}{3}x^3 \\\\[8pt]\n\\\nf\'(x) &= 4x^3 - \\frac{1}{3}(3x^2) \\\\[8pt]\n\\\n&= 4x^3 - x^2 \\\\[8pt]\n\\\n&= 4x^2\\left(x - \\frac{1}{4}\\right)\\\n\\end{aligned}\n$$',
      '**Determine stationary points:**\\\n\n$$\n\\begin{aligned}\n\\\nf\'(x) &= 0 \\implies 4x^2\\left(x - \\frac{1}{4}\\right) = 0 \\\\[8pt]\n\\\nx &= 0 \\quad \\text{or} \\quad x = \\frac{1}{4}\\\n\\end{aligned}\n$$',
      '**Analyze the sign on partitioned intervals:**\\\nSince $4x^2 > 0$ for all $x \\\ne 0$, the sign of $f\'(x)$ is entirely dictated by $(x - 1/4)$:\\\n- On $(-\\infty, 0)$ and $(0, 1/4)$: $x < 1/4 \\implies x - 1/4 < 0 \\implies f\'(x) < 0$. Hence $f(x)$ is decreasing on $(-\\infty, 1/4)$.\\\n- On $(1/4, \\infty)$: $x > 1/4 \\implies x - 1/4 > 0 \\implies f\'(x) > 0$. Hence $f(x)$ is increasing on $(1/4, \\infty)$.'
    ],
    finalAnswer: '$$\\textbf{Answer:}\\quad \\boxed{\\text{Increasing on } \\left(\\frac{1}{4}, \\infty\\right), \\; \\text{Decreasing on } \\left(-\\infty, \\frac{1}{4}\\right)}$$',
    difficulty: 'medium'
  },
  {
    id: 'ex17_1-q03-iii',
    exerciseNumber: '17.1',
    questionNumber: '3',
    subQuestionNumber: '(iii)',
    title: 'Monotonic Intervals of Cubic Polynomial',
    prompt: 'Find the intervals in which the function $f(x) = 5x^3 - 135x + 22$ is increasing or decreasing.',
    method: 'Quadratic Difference of Squares Partitioning',
    steps: [
      '**Compute the first derivative:**\\\n\n$$\n\\begin{aligned}\n\\\nf(x) &= 5x^3 - 135x + 22 \\\\[8pt]\n\\\nf\'(x) &= 15x^2 - 135 \\\\[8pt]\n\\\n&= 15(x^2 - 9) \\\\[8pt]\n\\\n&= 15(x + 3)(x - 3)\\\n\\end{aligned}\n$$',
      '**Find the stationary points:**\\\n\n$$\n\\begin{aligned}\n\\\nf\'(x) &= 0 \\implies 15(x + 3)(x - 3) = 0 \\implies x = -3, \\; 3\\\n\\end{aligned}\n$$\n\\\nThe real line is partitioned into: $(-\\infty, -3)$, $(-3, 3)$, and $(3, \\infty)$.',
      '**Evaluate the sign of $f\'(x)$ across intervals:**\\\n- On $(-\\infty, -3)$: $x < -3 \\implies (x+3) < 0, (x-3) < 0 \\implies f\'(x) > 0$ (Increasing).\\\n- On $(-3, 3)$: $-3 < x < 3 \\implies (x+3) > 0, (x-3) < 0 \\implies f\'(x) < 0$ (Decreasing).\\\n- On $(3, \\infty)$: $x > 3 \\implies (x+3) > 0, (x-3) > 0 \\implies f\'(x) > 0$ (Increasing).'
    ],
    finalAnswer: '$$\\textbf{Answer:}\\quad \\boxed{\\text{Increasing on } (-\\infty, -3) \\cup (3, \\infty), \\; \\text{Decreasing on } (-3, 3)}$$',
    difficulty: 'medium'
  },
  {
    id: 'ex17_1-q03-iv',
    exerciseNumber: '17.1',
    questionNumber: '3',
    subQuestionNumber: '(iv)',
    title: 'Monotonic Intervals of Inverted Cubic Function',
    prompt: 'Find the intervals in which the function $f(x) = 6 + 12x + 3x^2 - 2x^3$ is increasing or decreasing.',
    method: 'Factoring Quadratic with Negative Leading Coefficient',
    steps: [
      '**Differentiate $f(x)$:**\\\n\n$$\n\\begin{aligned}\n\\\nf(x) &= 6 + 12x + 3x^2 - 2x^3 \\\\[8pt]\n\\\nf\'(x) &= 12 + 6x - 6x^2 \\\\[8pt]\n\\\n&= -6(x^2 - x - 2) \\\\[8pt]\n\\ &= -6(x - 2)(x + 1) \\\\[8pt]\n&= 6(2 - x)(1 + x)\\\n\\end{aligned}\n$$',
      '**Find critical stationary points:**\\\n\n$$\n\\begin{aligned}\n\\\nf\'(x) &= 0 \\implies -6(x - 2)(x + 1) = 0 \\implies x = -1 \\quad \\text{or} \\quad x = 2\\\n\\end{aligned}\n$$',
      '**Determine interval signs:**\\\n- For $x < -1$: $(x - 2) < 0, (x + 1) < 0 \\implies f\'(x) = -6(-)(-) < 0$ (Decreasing).\\\n- For $-1 < x < 2$: $(x - 2) < 0, (x + 1) > 0 \\implies f\'(x) = -6(-)(+) > 0$ (Increasing).\\\n- For $x > 2$: $(x - 2) > 0, (x + 1) > 0 \\implies f\'(x) = -6(+)(+) < 0$ (Decreasing).'
    ],
    finalAnswer: '$$\\textbf{Answer:}\\quad \\boxed{\\text{Increasing on } (-1, 2), \\; \\text{Decreasing on } (-\\infty, -1) \\cup (2, \\infty)}$$',
    difficulty: 'medium'
  },
  {
    id: 'ex17_1-q03-v',
    exerciseNumber: '17.1',
    questionNumber: '3',
    subQuestionNumber: '(v)',
    title: 'Monotonic Intervals on Bounded Closed Domain',
    prompt: 'Find the intervals in which $f(x) = x^3 - 12x$ defined on the closed interval $[-3, 5]$ is increasing or decreasing.',
    method: 'Domain-Restricted Sign Chart',
    steps: [
      '**Compute the derivative:**\\\n\n$$\n\\begin{aligned}\n\\\nf(x) &= x^3 - 12x \\\\[8pt]\n\\\nf\'(x) &= 3x^2 - 12 \\\\[8pt]\n&= 3(x^2 - 4) \\\\[8pt]\n&= 3(x + 2)(x - 2)\\\n\\end{aligned}\n$$',
      '**Find stationary points inside $[-3, 5]$:**\\\n\n$$\n\\begin{aligned}\n\\\nf\'(x) &= 0 \\implies 3(x + 2)(x - 2) = 0 \\implies x = -2, \\; 2 \\in [-3, 5]\\\n\\end{aligned}\n$$\n\\\nThe domain $[-3, 5]$ is subdivided into: $[-3, -2)$, $(-2, 2)$, and $(2, 5]$.',
      '**Sign analysis within domain bounds:**\\\n- On $[-3, -2)$: Test $x = -2.5 \\implies f\'(x) = 3(-0.5)(-4.5) > 0$ (Increasing).\\\n- On $(-2, 2)$: Test $x = 0 \\implies f\'(0) = -12 < 0$ (Decreasing).\\\n- On $(2, 5]$: Test $x = 3 \\implies f\'(3) = 3(5)(1) = 15 > 0$ (Increasing).'
    ],
    finalAnswer: '$$\\textbf{Answer:}\\quad \\boxed{\\text{Increasing on } [-3, -2) \\cup (2, 5], \\; \\text{Decreasing on } (-2, 2)}$$',
    difficulty: 'medium'
  },

  // -------------------------------------------------------------------------
  // Question 4: Absolute Extrema on Closed Intervals (4 Subparts)
  // -------------------------------------------------------------------------
  {
    id: 'ex17_1-q04-i',
    exerciseNumber: '17.1',
    questionNumber: '4',
    subQuestionNumber: '(i)',
    title: 'Absolute Extrema of Quadratic on [-1, 2]',
    prompt: 'Find the absolute maximum and the absolute minimum values of the function $f(x) = 3x^2 - 6x + 4$ on the interval $[-1, 2]$.',
    method: 'Closed Interval Method',
    steps: [
      '**Differentiate and locate interior stationary points:**\\\n\n$$\n\\begin{aligned}\n\\\nf(x) &= 3x^2 - 6x + 4 \\\\[8pt]\n\\\nf\'(x) &= 6x - 6 \\\\[8pt]\n&= 6(x - 1) \\\\[8pt]\n\\\nf\'(x) &= 0 \\implies 6(x - 1) = 0 \\implies x = 1 \\in [-1, 2]\\\n\\end{aligned}\n$$',
      '**Evaluate $f(x)$ at interior critical point and endpoints:**\\\n\n$$\n\\begin{aligned}\n\\\n\\text{Left Endpoint: } f(-1) &= 3(-1)^2 - 6(-1) + 4 \\\\[8pt]\n&= 3 + 6 + 4 \\\\[8pt]\n&= 13 \\\\[8pt]\n\\\n\\text{Critical Point: } f(1) &= 3(1)^2 - 6(1) + 4 \\\\[8pt]\n&= 3 - 6 + 4 \\\\[8pt]\n&= 1 \\\\[8pt]\n\\\n\\text{Right Endpoint: } f(2) &= 3(2)^2 - 6(2) + 4 \\\\[8pt]\n&= 12 - 12 + 4 \\\\[8pt]\n&= 4\\\n\\end{aligned}\n$$',
      '**Identify global extrema:**\\\nComparing $\\{13, 1, 4\\}$ gives maximum $13$ and minimum $1$.'
    ],
    finalAnswer: '$$\\textbf{Answer:}\\quad \\boxed{\\text{Absolute Maximum} = 13 \\text{ at } x = -1, \\; \\text{Absolute Minimum} = 1 \\text{ at } x = 1}$$',
    difficulty: 'easy'
  },
  {
    id: 'ex17_1-q04-ii',
    exerciseNumber: '17.1',
    questionNumber: '4',
    subQuestionNumber: '(ii)',
    title: 'Absolute Extrema of Cubic Monomial Sum on [-2, 4]',
    prompt: 'Find the absolute maximum and the absolute minimum values of $f(x) = 2x^3 - 9x^2$ on $[-2, 4]$.',
    method: 'Closed Interval Method',
    steps: [
      '**Find critical numbers:**\\\n\n$$\n\\begin{aligned}\n\\\nf(x) &= 2x^3 - 9x^2 \\\\[8pt]\n\\\nf\'(x) &= 6x^2 - 18x \\\\[8pt]\n&= 6x(x - 3) \\\\[8pt]\n\\\nf\'(x) &= 0 \\implies x = 0 \\quad \\text{or} \\quad x = 3 \\in [-2, 4]\\\n\\end{aligned}\n$$',
      '**Evaluate at critical numbers and endpoints:**\\\n\n$$\n\\begin{aligned}\n\\\n\\text{Left Endpoint: } f(-2) &= 2(-2)^3 - 9(-2)^2 \\\\[8pt]\n&= -16 - 36 \\\\[8pt]\n&= -52 \\\\[8pt]\n\\\n\\text{Critical Point: } f(0) &= 2(0)^3 - 9(0)^2 \\\\[8pt]\n&= 0 \\\\[8pt]\n\\\n\\text{Critical Point: } f(3) &= 2(3)^3 - 9(3)^2 \\\\[8pt]\n&= 54 - 81 \\\\[8pt]\n&= -27 \\\\[8pt]\n\\\n\\text{Right Endpoint: } f(4) &= 2(4)^3 - 9(4)^2 \\\\[8pt]\n&= 128 - 144 \\\\[8pt]\n&= -16\\\n\\end{aligned}\n$$',
      '**Identify global extrema:**\\\nComparing $\\{-52, 0, -27, -16\\}$ gives maximum $0$ and minimum $-52$.'
    ],
    finalAnswer: '$$\\textbf{Answer:}\\quad \\boxed{\\text{Absolute Maximum} = 0 \\text{ at } x = 0, \\; \\text{Absolute Minimum} = -52 \\text{ at } x = -2}$$',
    difficulty: 'medium'
  },
  {
    id: 'ex17_1-q04-iii',
    exerciseNumber: '17.1',
    questionNumber: '4',
    subQuestionNumber: '(iii)',
    title: 'Absolute Extrema of Cubic Polynomial on [0, 5]',
    prompt: 'Find the absolute maximum and the absolute minimum values of $f(x) = x^3 - 6x^2 + 9x$ on $[0, 5]$.',
    method: 'Closed Interval Method',
    steps: [
      '**Differentiate and solve for critical points:**\\\n\n$$\n\\begin{aligned}\n\\\nf(x) &= x^3 - 6x^2 + 9x \\\\[8pt]\n\\\nf\'(x) &= 3x^2 - 12x + 9 \\\\[8pt]\n&= 3(x^2 - 4x + 3) \\\\[8pt]\n&= 3(x - 1)(x - 3) \\\\[8pt]\n\\\nf\'(x) &= 0 \\implies x = 1 \\quad \\text{or} \\quad x = 3 \\in [0, 5]\\\n\\end{aligned}\n$$',
      '**Compute candidate function values:**\\\n\n$$\n\\begin{aligned}\n\\\n\\text{Left Endpoint: } f(0) &= 0^3 - 6(0)^2 + 9(0) \\\\[8pt]\n&= 0 \\\\[8pt]\n\\\n\\text{Critical Point: } f(1) &= 1^3 - 6(1)^2 + 9(1) \\\\[8pt]\n&= 1 - 6 + 9 \\\\[8pt]\n&= 4 \\\\[8pt]\n\\\n\\text{Critical Point: } f(3) &= 3^3 - 6(3)^2 + 9(3) \\\\[8pt]\n&= 27 - 54 + 27 \\\\[8pt]\n&= 0 \\\\[8pt]\n\\\n\\text{Right Endpoint: } f(5) &= 5^3 - 6(5)^2 + 9(5) \\\\[8pt]\n&= 125 - 150 + 45 \\\\[8pt]\n&= 20\\\n\\end{aligned}\n$$',
      '**Compare values:**\\\nMaximum value is $20$ (at $x = 5$); Minimum value is $0$ (at $x = 0$ and $x = 3$).'
    ],
    finalAnswer: '$$\\textbf{Answer:}\\quad \\boxed{\\text{Absolute Maximum} = 20 \\text{ at } x = 5, \\; \\text{Absolute Minimum} = 0 \\text{ at } x = 0, 3}$$',
    difficulty: 'medium'
  },
  {
    id: 'ex17_1-q04-iv',
    exerciseNumber: '17.1',
    questionNumber: '4',
    subQuestionNumber: '(iv)',
    title: 'Absolute Extrema of Cubic with Constant Shift on [1, 4]',
    prompt: 'Find the absolute maximum and the absolute minimum values of $f(x) = 2x^3 - 15x^2 + 36x + 10$ on $[1, 4]$.',
    method: 'Closed Interval Method',
    steps: [
      '**Differentiate to locate critical numbers:**\\\n\n$$\n\\begin{aligned}\n\\\nf(x) &= 2x^3 - 15x^2 + 36x + 10 \\\\[8pt]\n\\\nf\'(x) &= 6x^2 - 30x + 36 \\\\[8pt]\n&= 6(x^2 - 5x + 6) \\\\[8pt]\n&= 6(x - 2)(x - 3) \\\\[8pt]\n\\\nf\'(x) &= 0 \\implies x = 2 \\quad \\text{or} \\quad x = 3 \\in [1, 4]\\\n\\end{aligned}\n$$',
      '**Evaluate $f(x)$ at critical numbers and boundaries:**\\\n\n$$\n\\begin{aligned}\n\\\n\\text{Left Endpoint: } f(1) &= 2(1)^3 - 15(1)^2 + 36(1) + 10 \\\\[8pt]\n&= 2 - 15 + 36 + 10 \\\\[8pt]\n&= 33 \\\\[8pt]\n\\\n\\text{Critical Point: } f(2) &= 2(8) - 15(4) + 36(2) + 10 \\\\[8pt]\n&= 16 - 60 + 72 + 10 \\\\[8pt]\n&= 38 \\\\[8pt]\n\\\n\\text{Critical Point: } f(3) &= 2(27) - 15(9) + 36(3) + 10 \\\\[8pt]\n&= 54 - 135 + 108 + 10 \\\\[8pt]\n&= 37 \\\\[8pt]\n\\\n\\text{Right Endpoint: } f(4) &= 2(64) - 15(16) + 36(4) + 10 \\\\[8pt]\n&= 128 - 240 + 144 + 10 \\\\[8pt]\n&= 42\\\n\\end{aligned}\n$$',
      '**Select absolute extrema:**\\\nComparing $\\{33, 38, 37, 42\\}$ yields maximum $42$ and minimum $33$.'
    ],
    finalAnswer: '$$\\textbf{Answer:}\\quad \\boxed{\\text{Absolute Maximum} = 42 \\text{ at } x = 4, \\; \\text{Absolute Minimum} = 33 \\text{ at } x = 1}$$',
    difficulty: 'medium'
  },

  // -------------------------------------------------------------------------
  // Question 5: Local Maxima, Minima, and Points of Inflection (8 Subparts)
  // -------------------------------------------------------------------------
  {
    id: 'ex17_1-q05-i',
    exerciseNumber: '17.1',
    questionNumber: '5',
    subQuestionNumber: '(i)',
    title: 'Extrema and Inflection of Quadratic Function',
    prompt: 'Find the local maxima, local minima, and points of inflection for $f(x) = 3x^2 - 6x + 3$.',
    method: 'Second Derivative Test',
    steps: [
      '**Compute first and second derivatives:**\\\n\n$$\n\\begin{aligned}\n\\\nf(x) &= 3x^2 - 6x + 3 \\\\[8pt]\n\\\nf\'(x) &= 6x - 6 \\\\[8pt]\n\\\nf\'\'(x) &= 6\\\n\\end{aligned}\n$$',
      '**Stationary point and extremum classification:**\\\n\n$$\n\\begin{aligned}\n\\\nf\'(x) &= 0 \\implies 6x - 6 = 0 \\implies x = 1 \\\\[8pt]\n\\\nf\'\'(1) &= 6 > 0 \\implies \\text{Local minimum at } x = 1 \\\\[8pt]\n\\\nf(1) &= 3(1)^2 - 6(1) + 3 \\\\[8pt]\n&= 0\\\n\\end{aligned}\n$$',
      '**Point of inflection investigation:**\\\nSince $f\'\'(x) = 6 \\\ne 0$ for all $x$, there are no points of inflection.'
    ],
    finalAnswer: '$$\\textbf{Answer:}\\quad \\boxed{\\text{Local Minimum} = 0 \\text{ at } x = 1, \\; \\text{No Point of Inflection}}$$',
    difficulty: 'easy'
  },
  {
    id: 'ex17_1-q05-ii',
    exerciseNumber: '17.1',
    questionNumber: '5',
    subQuestionNumber: '(ii)',
    title: 'Extrema and Inflection of Standard Cubic Polynomial',
    prompt: 'Find the local maxima, local minima, and points of inflection for $f(x) = x^3 - 12x + 8$.',
    method: 'Second Derivative Test and Concavity Root',
    steps: [
      '**Compute first and second derivatives:**\\\n\n$$\n\\begin{aligned}\n\\\nf(x) &= x^3 - 12x + 8 \\\\[8pt]\n\\\nf\'(x) &= 3x^2 - 12 \\\\[8pt]\n&= 3(x^2 - 4) \\\\[8pt]\n&= 3(x - 2)(x + 2) \\\\[8pt]\n\\\nf\'\'(x) &= 6x\\\n\\end{aligned}\n$$',
      '**Locate and classify stationary points:**\\\n\n$$\n\\begin{aligned}\n\\\nf\'(x) &= 0 \\implies x = 2 \\quad \\text{or} \\quad x = -2 \\\\[8pt]\n\\\n\\text{At } x = 2: \\quad f\'\'(2) &= 6(2) = 12 > 0 \\implies \\text{Local Minimum} \\\\[8pt]\n\\\nf(2) &= 2^3 - 12(2) + 8 \\\\[8pt]\n&= 8 - 24 + 8 \\\\[8pt]\n&= -8 \\\\[8pt]\n\\\n\\text{At } x = -2: \\quad f\'\'(-2) &= 6(-2) = -12 < 0 \\implies \\text{Local Maximum} \\\\[8pt]\n\\\nf(-2) &= (-2)^3 - 12(-2) + 8 \\\\[8pt]\n&= -8 + 24 + 8 \\\\[8pt]\n&= 24\\\n\\end{aligned}\n$$',
      '**Find point of inflection:**\\\n\n$$\n\\begin{aligned}\n\\\nf\'\'(x) &= 0 \\implies 6x = 0 \\implies x = 0 \\\\[8pt]\n\\\nf(0) &= 0^3 - 12(0) + 8 \\\\[8pt]\n&= 8\\\n\\end{aligned}\n$$\n\\\nSince $f\'\'(x)$ changes sign from negative ($x < 0$) to positive ($x > 0$), $(0, 8)$ is a genuine point of inflection.'
    ],
    finalAnswer: '$$\\textbf{Answer:}\\quad \\boxed{\\text{Local Max} = 24 \\text{ at } x = -2, \\; \\text{Local Min} = -8 \\text{ at } x = 2, \\; \\text{Inflection Point at } (0, 8)}$$',
    difficulty: 'medium'
  },
  {
    id: 'ex17_1-q05-iii',
    exerciseNumber: '17.1',
    questionNumber: '5',
    subQuestionNumber: '(iii)',
    title: 'Extrema and Inflection of Quadratic-Coupled Cubic',
    prompt: 'Find the local maxima, local minima, and points of inflection for $f(x) = x^3 - 6x^2 + 3$.',
    method: 'Second Derivative Test',
    steps: [
      '**Compute derivatives:**\\\n\n$$\n\\begin{aligned}\n\\\nf(x) &= x^3 - 6x^2 + 3 \\\\[8pt]\n\\\nf\'(x) &= 3x^2 - 12x \\\\[8pt]\n&= 3x(x - 4) \\\\[8pt]\n\\\nf\'\'(x) &= 6x - 12 \\\\[8pt]\n&= 6(x - 2)\\\n\\end{aligned}\n$$',
      '**Classify stationary points:**\\\n\n$$\n\\begin{aligned}\n\\\nf\'(x) &= 0 \\implies x = 0 \\quad \\text{or} \\quad x = 4 \\\\[8pt]\n\\\n\\text{At } x = 0: \\quad f\'\'(0) &= -12 < 0 \\implies \\text{Local Maximum} \\\\[8pt]\n\\\nf(0) &= 0^3 - 6(0)^2 + 3 \\\\[8pt]\n&= 3 \\\\[8pt]\n\\\n\\text{At } x = 4: \\quad f\'\'(4) &= 24 - 12 = 12 > 0 \\implies \\text{Local Minimum} \\\\[8pt]\n\\\nf(4) &= 4^3 - 6(4)^2 + 3 \\\\[8pt]\n&= 64 - 96 + 3 \\\\[8pt]\n&= -29\\\n\\end{aligned}\n$$',
      '**Find point of inflection:**\\\n\n$$\n\\begin{aligned}\n\\\nf\'\'(x) &= 0 \\implies 6x - 12 = 0 \\implies x = 2 \\\\[8pt]\n\\\nf(2) &= 2^3 - 6(2)^2 + 3 \\\\[8pt]\n&= 8 - 24 + 3 \\\\[8pt]\n&= -13\\\n\\end{aligned}\n$$\n\\\nConcavity transitions from downward to upward across $x = 2$, confirming $(2, -13)$ as an inflection point.'
    ],
    finalAnswer: '$$\\textbf{Answer:}\\quad \\boxed{\\text{Local Max} = 3 \\text{ at } x = 0, \\; \\text{Local Min} = -29 \\text{ at } x = 4, \\; \\text{Inflection Point at } (2, -13)}$$',
    difficulty: 'medium'
  },
  {
    id: 'ex17_1-q05-iv',
    exerciseNumber: '17.1',
    questionNumber: '5',
    subQuestionNumber: '(iv)',
    title: 'Extrema and Inflection of Full Cubic Polynomial',
    prompt: 'Find the local maxima, local minima, and points of inflection for $f(x) = 2x^3 - 15x^2 + 36x + 5$.',
    method: 'Second Derivative Test',
    steps: [
      '**Compute derivatives:**\\\n\n$$\n\\begin{aligned}\n\\\nf(x) &= 2x^3 - 15x^2 + 36x + 5 \\\\[8pt]\n\\\nf\'(x) &= 6x^2 - 30x + 36 \\\\[8pt]\n&= 6(x^2 - 5x + 6) \\\\[8pt]\n&= 6(x - 2)(x - 3) \\\\[8pt]\n\\\nf\'\'(x) &= 12x - 30 \\\\[8pt]\n&= 6(2x - 5)\\\n\\end{aligned}\n$$',
      '**Classify stationary points:**\\\n\n$$\n\\begin{aligned}\n\\\nf\'(x) &= 0 \\implies x = 2 \\quad \\text{or} \\quad x = 3 \\\\[8pt]\n\\\n\\text{At } x = 2: \\quad f\'\'(2) &= 12(2) - 30 = -6 < 0 \\implies \\text{Local Maximum} \\\\[8pt]\n\\\nf(2) &= 2(2)^3 - 15(2)^2 + 36(2) + 5 \\\\[8pt]\n&= 16 - 60 + 72 + 5 \\\\[8pt]\n&= 33 \\\\[8pt]\n\\\n\\text{At } x = 3: \\quad f\'\'(3) &= 12(3) - 30 = 6 > 0 \\implies \\text{Local Minimum} \\\\[8pt]\n\\\nf(3) &= 2(3)^3 - 15(3)^2 + 36(3) + 5 \\\\[8pt]\n&= 54 - 135 + 108 + 5 \\\\[8pt]\n&= 32\\\n\\end{aligned}\n$$',
      '**Find point of inflection:**\\\n\n$$\n\\begin{aligned}\n\\\nf\'\'(x) &= 0 \\implies 12x - 30 = 0 \\implies x = \\frac{30}{12} = \\frac{5}{2} \\\\[8pt]\n\\\nf\\left(\\frac{5}{2}\\right) &= 2\\left(\\frac{125}{8}\\right) - 15\\left(\\frac{25}{4}\\right) + 36\\left(\\frac{5}{2}\\right) + 5 \\\\[8pt]\n\\ &= \\frac{125}{4} - \\frac{375}{4} + 90 + 5 \\\\[8pt]\n&= -\\frac{250}{4} + 95 \\\\[8pt]\n&= -62.5 + 95 \\\\[8pt]\n&= \\frac{65}{2}\\\n\\end{aligned}\n$$'
    ],
    finalAnswer: '$$\\textbf{Answer:}\\quad \\boxed{\\text{Local Max} = 33 \\text{ at } x = 2, \\; \\text{Local Min} = 32 \\text{ at } x = 3, \\; \\text{Inflection Point at } \\left(\\frac{5}{2}, \\frac{65}{2}\\right)}$$',
    difficulty: 'medium'
  },
  {
    id: 'ex17_1-q05-v',
    exerciseNumber: '17.1',
    questionNumber: '5',
    subQuestionNumber: '(v)',
    title: 'Extrema and Inflection of Asymmetric Cubic Curve',
    prompt: 'Find the local maxima, local minima, and points of inflection for $f(x) = 2x^3 - 9x^2 - 24x + 3$.',
    method: 'Second Derivative Test with Arithmetic Verification',
    steps: [
      '**Compute derivatives:**\\\n\n$$\n\\begin{aligned}\n\\\nf(x) &= 2x^3 - 9x^2 - 24x + 3 \\\\[8pt]\n\\\nf\'(x) &= 6x^2 - 18x - 24 \\\\[8pt]\n&= 6(x^2 - 3x - 4) \\\\[8pt]\n&= 6(x - 4)(x + 1) \\\\[8pt]\n\\\nf\'\'(x) &= 12x - 18 \\\\[8pt]\n&= 6(2x - 3)\\\n\\end{aligned}\n$$',
      '**Classify stationary points:**\\\n\n$$\n\\begin{aligned}\n\\\nf\'(x) &= 0 \\implies x = -1 \\quad \\text{or} \\quad x = 4 \\\\[8pt]\n\\\n\\text{At } x = -1: \\quad f\'\'(-1) &= 12(-1) - 18 = -30 < 0 \\implies \\text{Local Maximum} \\\\[8pt]\n\\\nf(-1) &= 2(-1)^3 - 9(-1)^2 - 24(-1) + 3 \\\\[8pt]\n&= -2 - 9 + 24 + 3 \\\\[8pt]\n&= 16 \\\\[8pt]\n\\\n\\text{At } x = 4: \\quad f\'\'(4) &= 12(4) - 18 = 30 > 0 \\implies \\text{Local Minimum} \\\\[8pt]\n\\\nf(4) &= 2(4)^3 - 9(4)^2 - 24(4) + 3 \\\\[8pt]\n&= 128 - 144 - 96 + 3 \\\\[8pt]\n&= -109\\\n\\end{aligned}\n$$',
      '**Find point of inflection:**\\\n\n$$\n\\begin{aligned}\n\\\nf\'\'(x) &= 0 \\implies 12x - 18 = 0 \\implies x = \\frac{18}{12} = \\frac{3}{2} \\\\[8pt]\n\\\nf\\left(\\frac{3}{2}\\right) &= 2\\left(\\frac{27}{8}\\right) - 9\\left(\\frac{9}{4}\\right) - 24\\left(\\frac{3}{2}\\right) + 3 \\\\[8pt]\n\\ &= \\frac{27}{4} - \\frac{81}{4} - 36 + 3 \\\\[8pt]\n&= -\\frac{54}{4} - 33 \\\\[8pt]\n&= -13.5 - 33 \\\\[8pt]\n&= -\\frac{93}{2}\\\n\\end{aligned}\n$$'
    ],
    finalAnswer: '$$\\textbf{Answer:}\\quad \\boxed{\\text{Local Max} = 16 \\text{ at } x = -1, \\; \\text{Local Min} = -109 \\text{ at } x = 4, \\; \\text{Inflection Point at } \\left(\\frac{3}{2}, -\\frac{93}{2}\\right)}$$',
    verifiedNotes: 'Source Arithmetic Note: The source manual page 334 printed $f(-1) = -32$ due to an erroneous minus sign on $-24(-1)$; the correct evaluation is $-2 - 9 + 24 + 3 = 16$.',
    difficulty: 'medium'
  },
  {
    id: 'ex17_1-q05-vi',
    exerciseNumber: '17.1',
    questionNumber: '5',
    subQuestionNumber: '(vi)',
    title: 'Extrema and Inflection with Fractional Critical Number',
    prompt: 'Find the local maxima, local minima, and points of inflection for $f(x) = 4x^3 - 15x^2 + 12x + 7$.',
    method: 'Second Derivative Test',
    steps: [
      '**Compute derivatives:**\\\n\n$$\n\\begin{aligned}\n\\\nf(x) &= 4x^3 - 15x^2 + 12x + 7 \\\\[8pt]\n\\\nf\'(x) &= 12x^2 - 30x + 12 \\\\[8pt]\n&= 6(2x^2 - 5x + 2) \\\\[8pt]\n&= 6(2x - 1)(x - 2) \\\\[8pt]\n\\\nf\'\'(x) &= 24x - 30 \\\\[8pt]\n&= 6(4x - 5)\\\n\\end{aligned}\n$$',
      '**Classify stationary points:**\\\n\n$$\n\\begin{aligned}\n\\\nf\'(x) &= 0 \\implies x = \\frac{1}{2} \\quad \\text{or} \\quad x = 2 \\\\[8pt]\n\\\n\\text{At } x = \\frac{1}{2}: \\quad f\'\'\\left(\\frac{1}{2}\\right) &= 24\\left(\\frac{1}{2}\\right) - 30 = 12 - 30 = -18 < 0 \\implies \\text{Local Maximum} \\\\[8pt]\n\\\nf\\left(\\frac{1}{2}\\right) &= 4\\left(\\frac{1}{8}\\right) - 15\\left(\\frac{1}{4}\\right) + 12\\left(\\frac{1}{2}\\right) + 7 \\\\[8pt]\n&= \\frac{1}{2} - \\frac{15}{4} + 6 + 7 \\\\[8pt]\n&= \\frac{39}{4} \\\\[8pt]\n\\\n\\text{At } x = 2: \\quad f\'\'(2) &= 24(2) - 30 = 18 > 0 \\implies \\text{Local Minimum} \\\\[8pt]\n\\\nf(2) &= 4(8) - 15(4) + 12(2) + 7 \\\\[8pt]\n&= 32 - 60 + 24 + 7 \\\\[8pt]\n&= 3\\\n\\end{aligned}\n$$',
      '**Find point of inflection:**\\\n\n$$\n\\begin{aligned}\n\\\nf\'\'(x) &= 0 \\implies 24x - 30 = 0 \\implies x = \\frac{30}{24} = \\frac{5}{4} \\\\[8pt]\n\\\nf\\left(\\frac{5}{4}\\right) &= 4\\left(\\frac{125}{64}\\right) - 15\\left(\\frac{25}{16}\\right) + 12\\left(\\frac{5}{4}\\right) + 7 \\\\[8pt]\n\\ &= \\frac{125}{16} - \\frac{375}{16} + 15 + 7 \\\\[8pt]\n&= -\\frac{250}{16} + 22 \\\\[8pt]\n&= -\\frac{125}{8} + \\frac{176}{8} \\\\[8pt]\n&= \\frac{51}{8}\\\n\\end{aligned}\n$$'
    ],
    finalAnswer: '$$\\textbf{Answer:}\\quad \\boxed{\\text{Local Max} = \\frac{39}{4} \\text{ at } x = \\frac{1}{2}, \\; \\text{Local Min} = 3 \\text{ at } x = 2, \\; \\text{Inflection Point at } \\left(\\frac{5}{4}, \\frac{51}{8}\\right)}$$',
    difficulty: 'medium'
  },
  {
    id: 'ex17_1-q05-vii',
    exerciseNumber: '17.1',
    questionNumber: '5',
    subQuestionNumber: '(vii)',
    title: 'Extrema and Inflection on Open Bounded Interval',
    prompt: 'Find the local maxima, local minima, and points of inflection for $f(x) = 4x^3 - 6x^2 - 9x + 1$ on the interval $(-1, 2)$.',
    method: 'Second Derivative Test with Fractional Roots',
    steps: [
      '**Compute derivatives:**\\\n\n$$\n\\begin{aligned}\n\\\nf(x) &= 4x^3 - 6x^2 - 9x + 1 \\\\[8pt]\n\\\nf\'(x) &= 12x^2 - 12x - 9 \\\\[8pt]\n&= 3(4x^2 - 4x - 3) \\\\[8pt]\n&= 3(2x + 1)(2x - 3) \\\\[8pt]\n\\\nf\'\'(x) &= 24x - 12 \\\\[8pt]\n&= 12(2x - 1)\\\n\\end{aligned}\n$$',
      '**Locate stationary points inside $(-1, 2)$:**\\\n\n$$\n\\begin{aligned}\n\\\nf\'(x) &= 0 \\implies x = -\\frac{1}{2} \\quad \\text{or} \\quad x = \\frac{3}{2} \\in (-1, 2) \\\\[8pt]\n\\\n\\text{At } x = -\\frac{1}{2}: \\quad f\'\'\\left(-\\frac{1}{2}\\right) &= 24\\left(-\\frac{1}{2}\\right) - 12 = -24 < 0 \\implies \\text{Local Maximum} \\\\[8pt]\n\\\nf\\left(-\\frac{1}{2}\\right) &= 4\\left(-\\frac{1}{8}\\right) - 6\\left(\\frac{1}{4}\\right) - 9\\left(-\\frac{1}{2}\\right) + 1 \\\\[8pt]\n&= -\\frac{1}{2} - \\frac{3}{2} + \\frac{9}{2} + 1 \\\\[8pt]\n&= \\frac{7}{2} \\\\[8pt]\n\\\n\\text{At } x = \\frac{3}{2}: \\quad f\'\'\\left(\\frac{3}{2}\\right) &= 24\\left(\\frac{3}{2}\\right) - 12 = 24 > 0 \\implies \\text{Local Minimum} \\\\[8pt]\n\\\nf\\left(\\frac{3}{2}\\right) &= 4\\left(\\frac{27}{8}\\right) - 6\\left(\\frac{9}{4}\\right) - 9\\left(\\frac{3}{2}\\right) + 1 \\\\[8pt]\n&= \\frac{27}{2} - \\frac{27}{2} - \\frac{27}{2} + 1 \\\\[8pt]\n&= -\\frac{25}{2}\\\n\\end{aligned}\n$$',
      '**Find point of inflection:**\\\n\n$$\n\\begin{aligned}\n\\\nf\'\'(x) &= 0 \\implies 24x - 12 = 0 \\implies x = \\frac{1}{2} \\in (-1, 2) \\\\[8pt]\n\\\nf\\left(\\frac{1}{2}\\right) &= 4\\left(\\frac{1}{8}\\right) - 6\\left(\\frac{1}{4}\\right) - 9\\left(\\frac{1}{2}\\right) + 1 \\\\[8pt]\n&= \\frac{1}{2} - \\frac{3}{2} - \\frac{9}{2} + 1 \\\\[8pt]\n&= -\\frac{9}{2}\\\n\\end{aligned}\n$$'
    ],
    finalAnswer: '$$\\textbf{Answer:}\\quad \\boxed{\\text{Local Max} = \\frac{7}{2} \\text{ at } x = -\\frac{1}{2}, \\; \\text{Local Min} = -\\frac{25}{2} \\text{ at } x = \\frac{3}{2}, \\; \\text{Inflection Point at } \\left(\\frac{1}{2}, -\\frac{9}{2}\\right)}$$',
    verifiedNotes: 'Source Typo Note: The manual page 335 miscalculated $f(3/2)$ as -121/2; the verified step calculation is $27/2 - 27/2 - 27/2 + 1 = -25/2$.',
    difficulty: 'medium'
  },
  {
    id: 'ex17_1-q05-viii',
    exerciseNumber: '17.1',
    questionNumber: '5',
    subQuestionNumber: '(viii)',
    title: 'Extrema and Inflection of Rational Sum Function',
    prompt: 'Find the local maxima, local minima, and points of inflection for $f(x) = x + \\frac{100}{x} - 5$.',
    method: 'Quotient Differentiation and Domain Discontinuity',
    steps: [
      '**Differentiate with respect to $x$ ($x \\\ne 0$):**\\\n\n$$\n\\begin{aligned}\n\\\nf(x) &= x + 100x^{-1} - 5 \\\\[8pt]\n\\\nf\'(x) &= 1 - 100x^{-2} \\\\[8pt]\n&= 1 - \\frac{100}{x^2} \\\\[8pt]\n&= \\frac{x^2 - 100}{x^2} \\\\[8pt]\n\\\nf\'\'(x) &= \\frac{d}{dx}(1 - 100x^{-2}) \\\\[8pt]\n&= 200x^{-3} \\\\[8pt]\n&= \\frac{200}{x^3}\\\n\\end{aligned}\n$$',
      '**Stationary points and extremum classification:**\\\n\n$$\n\\begin{aligned}\n\\\nf\'(x) &= 0 \\implies x^2 - 100 = 0 \\implies x = \\pm 10 \\\\[8pt]\n\\\n\\text{At } x = 10: \\quad f\'\'(10) &= \\frac{200}{1000} = \\frac{1}{5} > 0 \\implies \\text{Local Minimum} \\\\[8pt]\n\\\nf(10) &= 10 + \\frac{100}{10} - 5 \\\\[8pt]\n&= 10 + 10 - 5 \\\\[8pt]\n&= 15 \\\\[8pt]\n\\\n\\text{At } x = -10: \\quad f\'\'(-10) &= \\frac{200}{-1000} = -\\frac{1}{5} < 0 \\implies \\text{Local Maximum} \\\\[8pt]\n\\\nf(-10) &= -10 + \\frac{100}{-10} - 5 \\\\[8pt]\n&= -10 - 10 - 5 \\\\[8pt]\n&= -25\\\n\\end{aligned}\n$$',
      '**Check for point of inflection:**\\\nSetting $f\'\'(x) = 0 \\implies \\frac{200}{x^3} = 0$, which has no real solution. At $x = 0$, $f(x)$ is undefined (vertical asymptote). Thus, there is no point of inflection.'
    ],
    finalAnswer: '$$\\textbf{Answer:}\\quad \\boxed{\\text{Local Max} = -25 \\text{ at } x = -10, \\; \\text{Local Min} = 15 \\text{ at } x = 10, \\; \\text{No Point of Inflection}}$$',
    difficulty: 'medium'
  },

  // -------------------------------------------------------------------------
  // Question 6: Non-Existence of Extrema Proofs (2 Subparts)
  // -------------------------------------------------------------------------
  {
    id: 'ex17_1-q06-i',
    exerciseNumber: '17.1',
    questionNumber: '6',
    subQuestionNumber: '(i)',
    title: 'Non-Existence of Extrema: Strictly Positive Derivative',
    prompt: 'Show that the function $f(x) = x^3 - 6x^2 + 24x + 4$ has neither maximum nor minimum value.',
    method: 'Discriminant and Quadratic Positivity Proof',
    steps: [
      '**Differentiate $f(x)$:**\\\n\n$$\n\\begin{aligned}\n\\\nf(x) &= x^3 - 6x^2 + 24x + 4 \\\\[8pt]\n\\\nf\'(x) &= 3x^2 - 12x + 24 \\\\[8pt]\n\\\n&= 3(x^2 - 4x + 8)\\\n\\end{aligned}\n$$',
      '**Complete the square on the quadratic expression:**\\\n\n$$\n\\begin{aligned}\n\\\nf\'(x) &= 3[(x - 2)^2 + 4] \\\\[8pt]\n&= 3(x - 2)^2 + 12\\\n\\end{aligned}\n$$\n\\\nSince $(x - 2)^2 \\ge 0$ for all real $x$:\\\n\n$$\n\\begin{aligned}\n\\\n3(x - 2)^2 + 12 &\\ge 12 > 0 \\quad \\forall x \\in \\mathbb{R}\\\n\\end{aligned}\n$$',
      '**Conclusion on extreme values:**\\\nSince $f\'(x) \\ge 12 > 0$, the equation $f\'(x) = 0$ has no real solutions (no critical points exist). Because the derivative never vanishes or changes sign, $f(x)$ is strictly increasing everywhere and has neither a maximum nor a minimum value.'
    ],
    finalAnswer: '$$\\textbf{Answer:}\\quad \\boxed{f\'(x) = 3(x - 2)^2 + 12 \\ge 12 > 0 \\implies \\text{No critical points exist; neither max nor min}}$$',
    difficulty: 'easy'
  },
  {
    id: 'ex17_1-q06-ii',
    exerciseNumber: '17.1',
    questionNumber: '6',
    subQuestionNumber: '(ii)',
    title: 'Non-Existence of Extrema: Horizontal Inflection Point',
    prompt: 'Show that the function $f(x) = x^3 - 6x^2 + 12x - 3$ has neither maximum nor minimum value.',
    method: 'Higher-Order Derivative and Sign Invariance Test',
    steps: [
      '**Compute derivatives of the function:**\\\n\n$$\n\\begin{aligned}\n\\\nf(x) &= x^3 - 6x^2 + 12x - 3 \\\\[8pt]\n\\\nf\'(x) &= 3x^2 - 12x + 12 \\\\[8pt]\n&= 3(x^2 - 4x + 4) \\\\[8pt]\n&= 3(x - 2)^2 \\\\[8pt]\n\\\nf\'\'(x) &= 6(x - 2) \\\\[8pt]\n\\\nf\'\'\'(x) &= 6\\\n\\end{aligned}\n$$',
      '**Analyze stationary critical point $x = 2$:**\\\nSetting $f\'(x) = 0 \\implies 3(x - 2)^2 = 0 \\implies x = 2$.',
      '**Apply the First Derivative Test around $x = 2$:**\\\n- For $x < 2$: $(x - 2)^2 > 0 \\implies f\'(x) = 3(x - 2)^2 > 0$\\\n- For $x > 2$: $(x - 2)^2 > 0 \\implies f\'(x) = 3(x - 2)^2 > 0$\\\nBecause $f\'(x)$ remains positive on both sides of $x = 2$ and does not change sign, $x = 2$ is NOT an extremum.',
      '**Higher-order derivative confirmation:**\\\n\n$$\n\\begin{aligned}\n\\\nf\'\'(2) &= 0 \\\\[8pt]\n\\\nf\'\'\'(2) &= 6 \\\ne 0\\\n\\end{aligned}\n$$\n\\\nSince the first non-vanishing higher derivative at the stationary point is of odd order ($n = 3$), $x = 2$ is a horizontal point of inflection. Hence, $f(x)$ possesses neither a maximum nor a minimum value.'
    ],
    finalAnswer: '$$\\textbf{Answer:}\\quad \\boxed{f\'(x) = 3(x - 2)^2 \\ge 0 \\text{ (no sign change, } f\'\'\'(2) = 6 \\ne 0\\text{)} \\implies \\text{Neither max nor min}}$$',
    difficulty: 'medium'
  },

  // -------------------------------------------------------------------------
  // Question 7: Determination of Concavity Intervals (4 Subparts)
  // -------------------------------------------------------------------------
  {
    id: 'ex17_1-q07-i',
    exerciseNumber: '17.1',
    questionNumber: '7',
    subQuestionNumber: '(i)',
    title: 'Concavity Intervals of Quartic Function',
    prompt: 'Determine where the graph of $f(x) = x^4 - 2x^3 + 5$ is concave upwards and where it is concave downwards.',
    method: 'Second Derivative Concavity Test',
    steps: [
      '**Compute the first and second derivatives:**\\\n\n$$\n\\begin{aligned}\n\\\nf(x) &= x^4 - 2x^3 + 5 \\\\[8pt]\n\\\nf\'(x) &= 4x^3 - 6x^2 \\\\[8pt]\n\\\nf\'\'(x) &= 12x^2 - 12x \\\\[8pt]\n&= 12x(x - 1)\\\n\\end{aligned}\n$$',
      '**Find the roots of $f\'\'(x) = 0$:**\\\n\n$$\n\\begin{aligned}\n\\\n12x(x - 1) = 0 \\implies x = 0 \\quad \\text{or} \\quad x = 1\\\n\\end{aligned}\n$$\n\\\nThese points divide the domain into three intervals: $(-\\infty, 0)$, $(0, 1)$, and $(1, \\infty)$.',
      '**Test concavity via the sign of $f\'\'(x)$:**\\\n- On $(-\\infty, 0)$: Test $x = -1 \\implies f\'\'(-1) = 12(-1)(-2) = 24 > 0 \\implies$ **Concave Upward** $\\bigcup$\\\n- On $(0, 1)$: Test $x = 0.5 \\implies f\'\'(0.5) = 12(0.5)(-0.5) = -3 < 0 \\implies$ **Concave Downward** $\\bigcap$\\\n- On $(1, \\infty)$: Test $x = 2 \\implies f\'\'(2) = 12(2)(1) = 24 > 0 \\implies$ **Concave Upward** $\\bigcup$'
    ],
    finalAnswer: '$$\\textbf{Answer:}\\quad \\boxed{\\text{Concave Upward on } (-\\infty, 0) \\cup (1, \\infty), \\; \\text{Concave Downward on } (0, 1)}$$',
    verifiedNotes: 'Source Incompleteness Note: The manual page 336 stated "concave upward for $x > 1$ and downward for $x < 1$", erroneously omitting the positive interval $(-\\infty, 0)$ where $12(-x)(-x-1) > 0$. The complete rigorous intervals are given above.',
    difficulty: 'medium'
  },
  {
    id: 'ex17_1-q07-ii',
    exerciseNumber: '17.1',
    questionNumber: '7',
    subQuestionNumber: '(ii)',
    title: 'Concavity Intervals of Shifted Quartic Curve',
    prompt: 'Determine where the graph of $f(x) = x^4 - 8x^3 + 18x^2 - 24$ is concave upwards and where it is concave downwards.',
    method: 'Second Derivative Factoring and Sign Test',
    steps: [
      '**Find the first and second derivatives:**\\\n\n$$\n\\begin{aligned}\n\\\nf(x) &= x^4 - 8x^3 + 18x^2 - 24 \\\\[8pt]\n\\\nf\'(x) &= 4x^3 - 24x^2 + 36x \\\\[8pt]\n\\\nf\'\'(x) &= 12x^2 - 48x + 36 \\\\[8pt]\n&= 12(x^2 - 4x + 3) \\\\[8pt]\n&= 12(x - 1)(x - 3)\\\n\\end{aligned}\n$$',
      '**Solve $f\'\'(x) = 0$ for candidate inflection points:**\\\n\n$$\n\\begin{aligned}\n\\\n12(x - 1)(x - 3) = 0 \\implies x = 1 \\quad \\text{or} \\quad x = 3\\\n\\end{aligned}\n$$',
      '**Evaluate concavity across intervals:**\\\n- On $(-\\infty, 1)$: $x < 1 \\implies (x - 1) < 0, (x - 3) < 0 \\implies f\'\'(x) > 0$ (**Concave Upward** $\\bigcup$).\\\n- On $(1, 3)$: $1 < x < 3 \\implies (x - 1) > 0, (x - 3) < 0 \\implies f\'\'(x) < 0$ (**Concave Downward** $\\bigcap$).\\\n- On $(3, \\infty)$: $x > 3 \\implies (x - 1) > 0, (x - 3) > 0 \\implies f\'\'(x) > 0$ (**Concave Upward** $\\bigcup$).'
    ],
    finalAnswer: '$$\\textbf{Answer:}\\quad \\boxed{\\text{Concave Upward on } (-\\infty, 1) \\cup (3, \\infty), \\; \\text{Concave Downward on } (1, 3)}$$',
    difficulty: 'medium'
  },
  {
    id: 'ex17_1-q07-iii',
    exerciseNumber: '17.1',
    questionNumber: '7',
    subQuestionNumber: '(iii)',
    title: 'Concavity Intervals of Quintic Curve',
    prompt: 'Determine where the graph of $y = 3x^5 + 10x^3 + 15x$ is concave upwards and where it is concave downwards.',
    method: 'Second Derivative Odd-Power Sign Test',
    steps: [
      '**Compute first and second derivatives:**\\\n\n$$\n\\begin{aligned}\n\\\ny &= 3x^5 + 10x^3 + 15x \\\\[8pt]\n\\\n\\frac{dy}{dx} &= 15x^4 + 30x^2 + 15 \\\\[8pt]\n\\\n\\frac{d^2y}{dx^2} &= 60x^3 + 60x \\\\[8pt]\n&= 60x(x^2 + 1)\\\n\\end{aligned}\n$$',
      '**Analyze the sign of the second derivative:**\\\nSince $x^2 + 1 \\ge 1 > 0$ for all real numbers $x$, the quadratic factor is strictly positive everywhere.\\\nConsequently, the sign of $\\frac{d^2y}{dx^2}$ is identical to the sign of $x$:\\\n- For $x > 0$: $60x(x^2 + 1) > 0 \\implies$ **Concave Upward** $\\bigcup$\\\n- For $x < 0$: $60x(x^2 + 1) < 0 \\implies$ **Concave Downward** $\\bigcap$\\\n- At $x = 0$: $\\frac{d^2y}{dx^2} = 0$, representing the point of inflection at $(0, 0)$.'
    ],
    finalAnswer: '$$\\textbf{Answer:}\\quad \\boxed{\\text{Concave Upward for } x > 0 \\; ((0, \\infty)), \\; \\text{Concave Downward for } x < 0 \\; ((-\\infty, 0))}$$',
    difficulty: 'easy'
  },
  {
    id: 'ex17_1-q07-iv',
    exerciseNumber: '17.1',
    questionNumber: '7',
    subQuestionNumber: '(iv)',
    title: 'Concavity on Closed Bounded Interval',
    prompt: 'Determine where the graph of $f(x) = x^3 - 9x^2$ defined on $[-2, 5]$ is concave upwards and where it is concave downwards.',
    method: 'Linear Second Derivative Root within Domain',
    steps: [
      '**Compute first and second derivatives:**\\\n\n$$\n\\begin{aligned}\n\\\nf(x) &= x^3 - 9x^2 \\\\[8pt]\n\\\nf\'(x) &= 3x^2 - 18x \\\\[8pt]\n\\\nf\'\'(x) &= 6x - 18 \\\\[8pt]\n&= 6(x - 3)\\\n\\end{aligned}\n$$',
      '**Find the root of $f\'\'(x) = 0$ inside $[-2, 5]$:**\\\n\n$$\n\\begin{aligned}\n\\\n6(x - 3) = 0 \\implies x = 3 \\in [-2, 5]\\\n\\end{aligned}\n$$',
      '**Evaluate concavity across partitioned domain intervals:**\\\n- For $-2 \\le x < 3$: $x - 3 < 0 \\implies f\'\'(x) = 6(x - 3) < 0 \\implies$ **Concave Downward** on $[-2, 3)$.\\\n- For $3 < x \\le 5$: $x - 3 > 0 \\implies f\'\'(x) = 6(x - 3) > 0 \\implies$ **Concave Upward** on $(3, 5]$.'
    ],
    finalAnswer: '$$\\textbf{Answer:}\\quad \\boxed{\\text{Concave Upward on } (3, 5], \\; \\text{Concave Downward on } [-2, 3)}$$',
    difficulty: 'easy'
  },

  // -------------------------------------------------------------------------
  // Questions 8 to 13: Applied Optimization Word Problems (6 Problems)
  // -------------------------------------------------------------------------
  {
    id: 'ex17_1-q08',
    exerciseNumber: '17.1',
    questionNumber: '8',
    title: 'Optimization: Maximum Area of Enclosed Garden',
    prompt: 'A man who has 144 meters of fencing material wishes to enclose a rectangular garden. Find the maximum area he can enclose.',
    method: 'Perimeter Constraint and Second Derivative Test',
    relevantFormula: 'P = 2x + 2y = 144 \\implies y = 72 - x; \\quad A = xy',
    steps: [
      '**Define variables and state the perimeter constraint:**\\\nLet $x$ be the length and $y$ be the breadth of the rectangular garden in meters.\\\n\n$$\n\\begin{aligned}\n\\\n\\text{Perimeter } P &= 2x + 2y \\\\[8pt]\n&= 144 \\\\[8pt]\n\\\nx + y &= 72 \\\\[8pt]\n\\\ny &= 72 - x\\\n\\end{aligned}\n$$\n\\\nPhysical feasibility requires $x > 0$ and $y = 72 - x > 0 \\implies 0 < x < 72$.',
      '**Formulate the area function $A(x)$:**\\\n\n$$\n\\begin{aligned}\n\\\nA(x) &= x \\cdot y \\\\[8pt]\n\\\n&= x(72 - x) \\\\[8pt]\n\\\n&= 72x - x^2\\\n\\end{aligned}\n$$',
      '**Find the stationary critical value:**\\\n\n$$\n\\begin{aligned}\n\\\n\\frac{dA}{dx} &= \\frac{d}{dx}(72x - x^2) \\\\[8pt]\n&= 72 - 2x \\\\[8pt]\n\\\n\\frac{dA}{dx} &= 0 \\implies 72 - 2x = 0 \\implies 2x = 72 \\implies x = 36\\text{ meters}\\\n\\end{aligned}\n$$',
      '**Verify maximum using the Second Derivative Test:**\\\n\n$$\n\\begin{aligned}\n\\\n\\frac{d^2A}{dx^2} &= \\frac{d}{dx}(72 - 2x) \\\\[8pt]\n&= -2 \\\\[8pt]\n\\\n\\left.\\frac{d^2A}{dx^2}\\right|_{x = 36} &= -2 < 0 \\implies \\text{Area is maximized at } x = 36\\text{ m.}\\\n\\end{aligned}\n$$',
      '**Compute corresponding breadth and maximum area:**\\\n\n$$\n\\begin{aligned}\n\\\ny &= 72 - 36 \\\\[8pt]\n&= 36\\text{ meters} \\\\[8pt]\n\\\n\\text{Maximum Area } A &= 36 \\times 36 \\\\[8pt]\n&= 1296\\text{ m}^2\\\n\\end{aligned}\n$$'
    ],
    finalAnswer: '$$\\textbf{Answer:}\\quad \\boxed{\\text{Dimensions: } 36\\text{ m} \\times 36\\text{ m}, \\; \\text{Maximum Area} = 1296\\text{ m}^2}$$',
    difficulty: 'easy'
  },
  {
    id: 'ex17_1-q09',
    exerciseNumber: '17.1',
    questionNumber: '9',
    title: 'Optimization Proof: Maximum Rectangular Area is a Square',
    prompt: 'Show that the rectangle of largest possible area, for a given perimeter, is a square.',
    method: 'Calculus Extremum Proof with Literal Perimeter Parameter P',
    relevantFormula: 'P = 2x + 2y \\implies y = \\frac{P - 2x}{2}; \\quad A = xy',
    steps: [
      '**Define variables in terms of arbitrary fixed perimeter $P$:**\\\nLet $x$ and $y$ denote the length and breadth of the rectangle.\\\n\n$$\n\\begin{aligned}\n\\\n\\text{Perimeter } P &= 2x + 2y \\\\[8pt]\n\\\n2y &= P - 2x \\\\[8pt]\n\\\ny &= \\frac{P}{2} - x\\\n\\end{aligned}\n$$',
      '**Express Area $A$ as a function of $x$:**\\\n\n$$\n\\begin{aligned}\n\\\nA(x) &= x \\cdot y \\\\[8pt]\n\\\n&= x\\left(\\frac{P}{2} - x\\right) \\\\[8pt]\n\\\n&= \\frac{P}{2}x - x^2\\\n\\end{aligned}\n$$',
      '**Differentiate and locate critical dimensions:**\\\n\n$$\n\\begin{aligned}\n\\\n\\frac{dA}{dx} &= \\frac{P}{2} - 2x \\\\[8pt]\n\\\n\\frac{dA}{dx} &= 0 \\implies \\frac{P}{2} - 2x = 0 \\implies 2x = \\frac{P}{2} \\implies x = \\frac{P}{4}\\\n\\end{aligned}\n$$',
      '**Confirm maximum via second derivative:**\\\n\n$$\n\\begin{aligned}\n\\\n\\frac{d^2A}{dx^2} &= \\frac{d}{dx}\\left(\\frac{P}{2} - 2x\\right) \\\\[8pt]\n&= -2 < 0 \\quad \\forall x\\\n\\end{aligned}\n$$\n\\\nSince $\\frac{d^2A}{dx^2} = -2 < 0$, the area is strictly maximized when $x = \\frac{P}{4}$.',
      '**Compare length and breadth:**\\\n\n$$\n\\begin{aligned}\n\\\ny &= \\frac{P}{2} - x \\\\[8pt]\n&= \\frac{P}{2} - \\frac{P}{4} \\\\[8pt]\n&= \\frac{P}{4}\\\n\\end{aligned}\n$$\n\\\nSince length $x = \\frac{P}{4}$ equals breadth $y = \\frac{P}{4}$ ($x = y$), the rectangle of largest area is necessarily a **square**.'
    ],
    finalAnswer: '$$\\textbf{Answer:}\\quad \\boxed{x = y = \\frac{P}{4} \\implies \\text{The rectangle of largest area for a given perimeter is a square}}$$',
    difficulty: 'medium'
  },
  {
    id: 'ex17_1-q10',
    exerciseNumber: '17.1',
    questionNumber: '10',
    title: 'Optimization: Norman Window with Maximum Light Admission',
    prompt: 'A window is in the form of a rectangle surmounted by a semi-circle. If the total perimeter is 9 meters, find the radius of the semi-circle for the greatest window area.',
    method: 'Composite Perimeter Constraint and Area Maximization',
    relevantFormula: 'P = 2x + 2y + \\pi x = 9; \\quad A = 2xy + \\frac{1}{2}\\pi x^2',
    steps: [
      '**Assign geometric variables and state the perimeter constraint:**\\\nLet $x$ be the radius of the semi-circle. Then the width of the rectangle is $2x$, and let $y$ be the height of the rectangle in meters.\\\n\n$$\n\\begin{aligned}\n\\\n\\text{Perimeter } P &= 2x + 2y + \\pi x \\\\[8pt]\n&= 9 \\\\[8pt]\n\\\n(2 + \\pi)x + 2y &= 9 \\\\[8pt]\n\\\n2y &= 9 - (2 + \\pi)x \\\\[8pt]\n\\\ny &= \\frac{9 - (\\pi + 2)x}{2}\\\n\\end{aligned}\n$$',
      '**Formulate the composite area objective function $A(x)$:**\\\n\n$$\n\\begin{aligned}\n\\\nA(x) &= \\text{Area of Rectangle} + \\text{Area of Semi-Circle} \\\\[8pt]\n\\\n&= 2xy + \\frac{1}{2}\\pi x^2 \\\\[8pt]\n\\\n&= x(2y) + \\frac{1}{2}\\pi x^2 \\\\[8pt]\n\\\n&= x[9 - (2 + \\pi)x] + \\frac{1}{2}\\pi x^2 \\\\[8pt]\n\\\n&= 9x - 2x^2 - \\pi x^2 + \\frac{1}{2}\\pi x^2 \\\\[8pt]\n\\\n&= 9x - \\left(2 + \\frac{\\pi}{2}\\right)x^2 \\\\[8pt]\n\\\n&= 9x - \\frac{\\pi + 4}{2}x^2\\\n\\end{aligned}\n$$',
      '**Differentiate and solve for critical radius $x$:**\\\n\n$$\n\\begin{aligned}\n\\\n\\frac{dA}{dx} &= 9 - 2\\left(\\frac{\\pi + 4}{2}\\right)x \\\\[8pt]\n\\\n&= 9 - (\\pi + 4)x \\\\[8pt]\n\\\n\\frac{dA}{dx} &= 0 \\implies 9 - (\\pi + 4)x = 0 \\implies x = \\frac{9}{\\pi + 4}\\text{ meters}\\\n\\end{aligned}\n$$',
      '**Verify maximum area using the Second Derivative Test:**\\\n\n$$\n\\begin{aligned}\n\\\n\\frac{d^2A}{dx^2} &= \\frac{d}{dx}[9 - (\\pi + 4)x] \\\\[8pt]\n&= -(\\pi + 4) \\\\[8pt]\n\\\n\\left.\\frac{d^2A}{dx^2}\\right|_{x = \\frac{9}{\\pi + 4}} &= -(\\pi + 4) < 0 \\implies \\text{Strict maximum area}\\\n\\end{aligned}\n$$'
    ],
    finalAnswer: '$$\\textbf{Answer:}\\quad \\boxed{\\text{Radius of semi-circle } r = \\frac{9}{\\pi + 4}\\text{ meters}}$$',
    difficulty: 'hard'
  },
  {
    id: 'ex17_1-q11',
    exerciseNumber: '17.1',
    questionNumber: '11',
    title: 'Optimization: Minimum Surface Area of Closed Cylindrical Can',
    prompt: 'A closed cylindrical can is to be made so that its volume is $52\\pi\\text{ cm}^3$. Find its dimensions if the surface area is to be a minimum.',
    method: 'Cylinder Surface Area Minimization with Volume Constraint',
    relevantFormula: 'V = \\pi r^2 h = 52\\pi \\implies h = \\frac{52}{r^2}; \\quad S = 2\\pi rh + 2\\pi r^2',
    steps: [
      '**Establish volume constraint and express height $h$ in terms of radius $r$:**\\\n\n$$\n\\begin{aligned}\n\\\n\\text{Volume } V &= \\pi r^2 h \\\\[8pt]\n&= 52\\pi \\\\[8pt]\n\\\nr^2 h &= 52 \\\\[8pt]\n\\\nh &= \\frac{52}{r^2}\\\n\\end{aligned}\n$$',
      '**Formulate total surface area $S(r)$:**\\\n\n$$\n\\begin{aligned}\n\\\nS(r) &= 2\\pi rh + 2\\pi r^2 \\\\[8pt]\n\\\n&= 2\\pi r\\left(\\frac{52}{r^2}\\right) + 2\\pi r^2 \\\\[8pt]\n\\ &= \\frac{104\\pi}{r} + 2\\pi r^2 \\\\[8pt]\n&= 104\\pi r^{-1} + 2\\pi r^2\\\n\\end{aligned}\n$$',
      '**Differentiate and locate stationary critical radius:**\\\n\n$$\n\\begin{aligned}\n\\\n\\frac{dS}{dr} &= -\\frac{104\\pi}{r^2} + 4\\pi r \\\\[8pt]\n\\\n\\frac{dS}{dr} &= 0 \\implies 4\\pi r = \\frac{104\\pi}{r^2} \\\\[8pt]\n\\\n4r^3 &= 104 \\\\[8pt]\n\\\nr^3 &= 26 \\\\[8pt]\n\\\nr &= \\sqrt[3]{26}\\text{ cm}\\\n\\end{aligned}\n$$',
      '**Verify minimum via the Second Derivative Test:**\\\n\n$$\n\\begin{aligned}\n\\\n\\frac{d^2S}{dr^2} &= \\frac{208\\pi}{r^3} + 4\\pi \\\\[8pt]\n\\\n\\left.\\frac{d^2S}{dr^2}\\right|_{r^3 = 26} &= \\frac{208\\pi}{26} + 4\\pi = 8\\pi + 4\\pi = 12\\pi > 0 \\implies \\text{Minimum surface area}\\\n\\end{aligned}\n$$',
      '**Determine height dimension $h$:**\\\n\n$$\n\\begin{aligned}\n\\\nh &= \\frac{52}{r^2} \\\\[8pt]\n&= \\frac{52r}{r^3} \\\\[8pt]\n&= \\frac{52\\sqrt[3]{26}}{26} \\\\[8pt]\n&= 2\\sqrt[3]{26}\\text{ cm} \\\\[8pt]\n&= 2r\\\n\\end{aligned}\n$$\n\\\nNotice that the height of the cylinder equals its diameter ($h = 2r$).'
    ],
    finalAnswer: '$$\\textbf{Answer:}\\quad \\boxed{\\text{Radius } r = \\sqrt[3]{26}\\text{ cm}, \\; \\text{Height } h = 2\\sqrt[3]{26}\\text{ cm} \\; (h = 2r)}$$',
    difficulty: 'hard'
  },
  {
    id: 'ex17_1-q12',
    exerciseNumber: '17.1',
    questionNumber: '12',
    title: 'Optimization: Partitioned Rectangular Enclosure with Internal Fence',
    prompt: 'A gardener having 120 meters of fencing wishes to enclose a rectangular plot of land and also to erect a fence across the land parallel to two of the sides. Find the maximum area he can enclose.',
    method: 'Partitioned Linear Constraint Area Optimization',
    relevantFormula: '2x + 3y = 120 \\implies y = \\frac{120 - 2x}{3}; \\quad A = xy',
    steps: [
      '**Identify variables and set up constraint equation:**\\\nLet $x$ denote length along the outer sides and $y$ denote the breadth along the two boundary sides plus the internal dividing fence (total of 3 segments of length $y$ and 2 segments of length $x$).\\\n\n$$\n\\begin{aligned}\n\\\n\\text{Total Fence Length} &= 2x + 3y \\\\[8pt]\n&= 120 \\\\[8pt]\n\\\n3y &= 120 - 2x \\\\[8pt]\n\\\ny &= \\frac{120 - 2x}{3}\\\n\\end{aligned}\n$$',
      '**Formulate the area objective function $A(x)$:**\\\n\n$$\n\\begin{aligned}\n\\\nA(x) &= x \\cdot y \\\\[8pt]\n\\\n&= x\\left(\\frac{120 - 2x}{3}\\right) \\\\[8pt]\n\\\n&= 40x - \\frac{2}{3}x^2\\\n\\end{aligned}\n$$',
      '**Differentiate and determine critical length:**\\\n\n$$\n\\begin{aligned}\n\\\n\\frac{dA}{dx} &= 40 - \\frac{4}{3}x \\\\[8pt]\n\\\n\\frac{dA}{dx} &= 0 \\implies 40 - \\frac{4}{3}x = 0 \\implies \\frac{4}{3}x = 40 \\implies 4x = 120 \\implies x = 30\\text{ meters}\\\n\\end{aligned}\n$$',
      '**Verify maximum using Second Derivative Test:**\\\n\n$$\n\\begin{aligned}\n\\\n\\frac{d^2A}{dx^2} &= -\\frac{4}{3} < 0 \\quad \\forall x \\implies \\text{Area is strictly maximized at } x = 30\\text{ m.}\\\n\\end{aligned}\n$$',
      '**Compute corresponding breadth and maximum area:**\\\n\n$$\n\\begin{aligned}\n\\\ny &= \\frac{120 - 2(30)}{3} \\\\[8pt]\n&= \\frac{120 - 60}{3} \\\\[8pt]\n&= \\frac{60}{3} \\\\[8pt]\n&= 20\\text{ meters} \\\\[8pt]\n\\\n\\text{Maximum Area } A &= x \\cdot y \\\\[8pt]\n&= 30 \\times 20 \\\\[8pt]\n&= 600\\text{ m}^2\\\n\\end{aligned}\n$$'
    ],
    finalAnswer: '$$\\textbf{Answer:}\\quad \\boxed{\\text{Dimensions: } 30\\text{ m} \\times 20\\text{ m}, \\; \\text{Maximum Area} = 600\\text{ m}^2}$$',
    difficulty: 'medium'
  },
  {
    id: 'ex17_1-q13',
    exerciseNumber: '17.1',
    questionNumber: '13',
    title: 'Optimization: Minimum Sum of Squares with Fixed Sum',
    prompt: 'Find two numbers whose sum is 10 and the sum of whose squares is minimum.',
    method: 'Single-Variable Quadratic Optimization',
    relevantFormula: 'x + y = 10 \\implies y = 10 - x; \\quad S = x^2 + y^2',
    steps: [
      '**Define variables and express in terms of single variable:**\\\nLet $x$ and $y$ be the two numbers such that $x + y = 10 \\implies y = 10 - x$.',
      '**Formulate the objective function for sum of squares $S(x)$:**\\\n\n$$\n\\begin{aligned}\n\\\nS(x) &= x^2 + y^2 \\\\[8pt]\n\\\n&= x^2 + (10 - x)^2 \\\\[8pt]\n\\\n&= x^2 + 100 - 20x + x^2 \\\\[8pt]\n\\\n&= 2x^2 - 20x + 100\\\n\\end{aligned}\n$$',
      '**Differentiate and locate stationary number:**\\\n\n$$\n\\begin{aligned}\n\\\n\\frac{dS}{dx} &= 4x - 20 \\\\[8pt]\n\\\n\\frac{dS}{dx} &= 0 \\implies 4x - 20 = 0 \\implies 4x = 20 \\implies x = 5\\\n\\end{aligned}\n$$',
      '**Verify minimum via the Second Derivative Test:**\\\n\n$$\n\\begin{aligned}\n\\\n\\frac{d^2S}{dx^2} &= 4 > 0 \\quad \\forall x \\implies \\text{Strict minimum at } x = 5\\\n\\end{aligned}\n$$',
      '**Determine both numbers:**\\\n\n$$\n\\begin{aligned}\n\\\nx &= 5 \\\\[8pt]\n\\\ny &= 10 - x \\\\[8pt]\n&= 10 - 5 \\\\[8pt]\n&= 5 \\\\[8pt]\n\\\n\\text{Minimum Sum of Squares } S &= 5^2 + 5^2 \\\\[8pt]\n&= 25 + 25 \\\\[8pt]\n&= 50\\\n\\end{aligned}\n$$'
    ],
    finalAnswer: '$$\\textbf{Answer:}\\quad \\boxed{\\text{The two numbers are } 5 \\text{ and } 5 \\; (\\text{Minimum Sum of Squares} = 50)}$$',
    difficulty: 'easy'
  }
];

// =========================================================================
// 5. INTERACTIVE SOURCE MANUAL MCQS (ALL 24 QUESTIONS)
// =========================================================================

export const MATH_CHAPTER17_MCQS: MathChapter17McqItem[] = [
  {
    id: 'mcq-17-01',
    category: 'monotonicity',
    questionNumber: 1,
    questionText: 'A differentiable function $f(x)$ is strictly increasing in the open interval $(a, b)$ if for all $x \\in (a, b)$:',
    options: [
      { key: 'A', text: '$f\'(x) < 0$' },
      { key: 'B', text: '$f\'(x) > 0$' },
      { key: 'C', text: '$f\'(x) = 0$' },
      { key: 'D', text: '$f\'\'(x) > 0$' }
    ],
    correctOptionKey: 'B',
    explanation: 'By the monotonicity criterion, if the first derivative is positive ($f\'(x) > 0$) throughout an interval, the slope of the tangent is positive and the function values strictly increase.',
    conceptTag: 'Monotonicity Criterion'
  },
  {
    id: 'mcq-17-02',
    category: 'monotonicity',
    questionNumber: 2,
    questionText: 'By definition, a function $f(x)$ is decreasing in $(a, b)$ if for any $x_1, x_2 \\in (a, b)$ with $x_2 > x_1$:',
    options: [
      { key: 'A', text: '$f(x_2) > f(x_1)$' },
      { key: 'B', text: '$f(x_2) = f(x_1)$' },
      { key: 'C', text: '$f(x_2) < f(x_1)$' },
      { key: 'D', text: '$f(x_2) \\ge f(x_1)$' }
    ],
    correctOptionKey: 'C',
    explanation: 'A function is strictly decreasing when larger domain inputs produce smaller function outputs: $x_2 > x_1 \\implies f(x_2) < f(x_1)$.',
    conceptTag: 'Decreasing Definition'
  },
  {
    id: 'mcq-17-03',
    category: 'monotonicity',
    questionNumber: 3,
    questionText: 'For the function $f(x) = x^2 + 3x - 6$, at the point $x = 2$, the function is:',
    options: [
      { key: 'A', text: 'Decreasing' },
      { key: 'B', text: 'Stationary' },
      { key: 'C', text: 'Increasing' },
      { key: 'D', text: 'Undefined' }
    ],
    correctOptionKey: 'C',
    explanation: 'Evaluating $f\'(x) = 2x + 3$: at $x = 2$, $f\'(2) = 2(2) + 3 = 7 > 0$. Since $f\'(2) > 0$, the function is increasing at $x = 2$.',
    conceptTag: 'Point Monotonicity'
  },
  {
    id: 'mcq-17-04',
    category: 'monotonicity',
    questionNumber: 4,
    questionText: 'For $f(x) = x^2 - 5x + 4$, evaluating at $x_1 = 0$ gives $f(0) = 4$ and at $x_2 = 2$ gives $f(2) = -2$. Since $x_2 > x_1 \\implies f(x_2) < f(x_1)$, the function is:',
    options: [
      { key: 'A', text: 'Increasing on $[0, 2]$' },
      { key: 'B', text: 'Decreasing on $[0, 2]$' },
      { key: 'C', text: 'Constant on $[0, 2]$' },
      { key: 'D', text: 'Discontinuous on $[0, 2]$' }
    ],
    correctOptionKey: 'B',
    explanation: 'Here $f\'(x) = 2x - 5$. For all $x \\in [0, 2]$, $2x - 5 \\le -1 < 0$. Since $f\'(x) < 0$ on $[0, 2]$, $f(x)$ is decreasing.',
    conceptTag: 'Interval Decreasing Test'
  },
  {
    id: 'mcq-17-05',
    category: 'extrema',
    questionNumber: 5,
    questionText: 'A point $x = a$ on the curve $y = f(x)$ is called a stationary point if:',
    options: [
      { key: 'A', text: '$f\'(a) > 0$' },
      { key: 'B', text: '$f\'(a) < 0$' },
      { key: 'C', text: '$f\'(a) = 0$' },
      { key: 'D', text: '$f\'\'(a) = 0$' }
    ],
    correctOptionKey: 'C',
    explanation: 'A stationary point is defined as a point where the tangent to the curve is horizontal, which corresponds algebraically to $f\'(a) = 0$.',
    conceptTag: 'Stationary Point Definition'
  },
  {
    id: 'mcq-17-06',
    category: 'extrema',
    questionNumber: 6,
    questionText: 'The turning (stationary) points of the curve $y = \\frac{1}{3}x^3 - 4x^2 + 15x$ are:',
    options: [
      { key: 'A', text: '$x = 1, 5$' },
      { key: 'B', text: '$x = 3, 5$' },
      { key: 'C', text: '$x = -3, -5$' },
      { key: 'D', text: '$x = 2, 4$' }
    ],
    correctOptionKey: 'B',
    explanation: 'Differentiating gives $\\frac{dy}{dx} = x^2 - 8x + 15$. Setting $\\frac{dy}{dx} = 0 \\implies (x - 3)(x - 5) = 0 \\implies x = 3, 5$.',
    conceptTag: 'Turning Points'
  },
  {
    id: 'mcq-17-07',
    category: 'monotonicity',
    questionNumber: 7,
    questionText: 'The quadratic curve $y = x^2 - 4x$ is strictly increasing for all $x$ satisfying:',
    options: [
      { key: 'A', text: '$x < 2$' },
      { key: 'B', text: '$x > 2$' },
      { key: 'C', text: '$x < -2$' },
      { key: 'D', text: '$x > -2$' }
    ],
    correctOptionKey: 'B',
    explanation: 'Here $\\frac{dy}{dx} = 2x - 4 = 2(x - 2)$. For the function to be increasing, $\\frac{dy}{dx} > 0 \\implies 2(x - 2) > 0 \\implies x > 2$.',
    conceptTag: 'Increasing Inequality'
  },
  {
    id: 'mcq-17-08',
    category: 'monotonicity',
    questionNumber: 8,
    questionText: 'The parabola $y = 6x - 3x^2$ is decreasing for all $x$ in the interval:',
    options: [
      { key: 'A', text: '$(-\\infty, 1)$' },
      { key: 'B', text: '$(1, \\infty)$' },
      { key: 'C', text: '$(-1, 1)$' },
      { key: 'D', text: '$(0, 2)$' }
    ],
    correctOptionKey: 'B',
    explanation: 'Here $\\frac{dy}{dx} = 6 - 6x = 6(1 - x)$. For decreasing behaviour, $6(1 - x) < 0 \\implies 1 - x < 0 \\implies x > 1$, or $x \\in (1, \\infty)$.',
    conceptTag: 'Decreasing Interval'
  },
  {
    id: 'mcq-17-09',
    category: 'monotonicity',
    questionNumber: 9,
    questionText: 'The function $f(x) = x^3 - \\frac{1}{x}$ is strictly increasing on:',
    options: [
      { key: 'A', text: '$\\mathbb{R}$' },
      { key: 'B', text: '$\\mathbb{R} \\setminus \\{0\\}$' },
      { key: 'C', text: '$(0, \\infty)$ only' },
      { key: 'D', text: '$(-\\infty, 0)$ only' }
    ],
    correctOptionKey: 'B',
    explanation: '$f\'(x) = 3x^2 + \\frac{1}{x^2}$. For any real $x \\\ne 0$, both $3x^2 > 0$ and $1/x^2 > 0$, so $f\'(x) > 0$ on $\\mathbb{R} \\setminus \\{0\\}$.',
    conceptTag: 'Derivative Positivity'
  },
  {
    id: 'mcq-17-10',
    category: 'concavity',
    questionNumber: 10,
    questionText: 'The parabolic graph of $y = ax^2 + bx + c$ has upward concavity when:',
    options: [
      { key: 'A', text: '$a < 0$' },
      { key: 'B', text: '$a = 0$' },
      { key: 'C', text: '$a > 0$' },
      { key: 'D', text: '$b > 0$' }
    ],
    correctOptionKey: 'C',
    explanation: 'Concavity is governed by the second derivative: $\\frac{d^2y}{dx^2} = 2a$. Upward concavity requires $\\frac{d^2y}{dx^2} > 0 \\iff 2a > 0 \\iff a > 0$.',
    conceptTag: 'Parabola Concavity'
  },
  {
    id: 'mcq-17-11',
    category: 'concavity',
    questionNumber: 11,
    questionText: 'The polynomial function $f(x) = x^4 - 2x^3$ is concave downward on the interval:',
    options: [
      { key: 'A', text: '$(-\\infty, 0)$' },
      { key: 'B', text: '$(0, 1)$' },
      { key: 'C', text: '$(1, \\infty)$' },
      { key: 'D', text: '$(-1, 1)$' }
    ],
    correctOptionKey: 'B',
    explanation: '$f\'(x) = 4x^3 - 6x^2 \\implies f\'\'(x) = 12x^2 - 12x = 12x(x - 1)$. Concave downward requires $f\'\'(x) < 0 \\iff 12x(x - 1) < 0 \\iff 0 < x < 1$.',
    conceptTag: 'Concave Downward Interval'
  },
  {
    id: 'mcq-17-12',
    category: 'extrema',
    questionNumber: 12,
    questionText: 'A continuous function $y = f(x)$ has a local maximum at $x = a$ if for all sufficiently small $h > 0$:',
    options: [
      { key: 'A', text: '$f(a) < f(a \\pm h)$' },
      { key: 'B', text: '$f(a) > f(a + h) \\text{ and } f(a) > f(a - h)$' },
      { key: 'C', text: '$f(a) = f(a + h)$' },
      { key: 'D', text: '$f(a) \\le f(a - h)$' }
    ],
    correctOptionKey: 'B',
    explanation: 'By the geometric and analytic definition of a local maximum, the value $f(a)$ must exceed function values at all immediate neighbouring points on both the left ($a - h$) and right ($a + h$).',
    conceptTag: 'Local Maxima Definition'
  },
  {
    id: 'mcq-17-13',
    category: 'extrema',
    questionNumber: 13,
    questionText: 'A continuous function $y = f(x)$ has a local minimum at $x = a$ if for all sufficiently small $h > 0$:',
    options: [
      { key: 'A', text: '$f(a) > f(a \\pm h)$' },
      { key: 'B', text: '$f(a) < f(a + h) \\text{ and } f(a) < f(a - h)$' },
      { key: 'C', text: '$f(a) = f(a \\pm h)$' },
      { key: 'D', text: '$f\'(a) > 0$' }
    ],
    correctOptionKey: 'B',
    explanation: 'A local minimum means that $f(a)$ is lower than surrounding values in an open neighbourhood: $f(a) < f(a \\pm h)$.',
    conceptTag: 'Local Minima Definition'
  },
  {
    id: 'mcq-17-14',
    category: 'extrema',
    questionNumber: 14,
    questionText: 'The criteria for a differentiable function $y = f(x)$ to attain a local maximum at $x = a$ using derivative tests is:',
    options: [
      { key: 'A', text: '$\\frac{dy}{dx} = 0, \\; \\frac{d^2y}{dx^2} > 0$' },
      { key: 'B', text: '$\\frac{dy}{dx} = 0, \\; \\frac{d^2y}{dx^2} < 0$' },
      { key: 'C', text: '$\\frac{dy}{dx} > 0, \\; \\frac{d^2y}{dx^2} = 0$' },
      { key: 'D', text: '$\\frac{dy}{dx} < 0, \\; \\frac{d^2y}{dx^2} < 0$' }
    ],
    correctOptionKey: 'B',
    explanation: 'At a local maximum, the tangent is horizontal ($\\frac{dy}{dx} = 0$) and the curve is concave downward ($\\frac{d^2y}{dx^2} < 0$).',
    conceptTag: 'Second Derivative Max Criteria'
  },
  {
    id: 'mcq-17-15',
    category: 'extrema',
    questionNumber: 15,
    questionText: 'A function $y = f(x)$ has neither maxima nor minima at a stationary point $x = a$ if:',
    options: [
      { key: 'A', text: '$f\'(a) = 0, \\; f\'\'(a) > 0$' },
      { key: 'B', text: '$f\'(a) = 0, \\; f\'\'(a) < 0$' },
      { key: 'C', text: '$f\'(a) = 0, \\; f\'\'(a) = 0, \\text{ but } f\'\'\'(a) \\ne 0$' },
      { key: 'D', text: '$f\'(a) \\ne 0, \\; f\'\'(a) = 0$' }
    ],
    correctOptionKey: 'C',
    explanation: 'When the first non-vanishing higher derivative at a stationary point is of odd order ($f\'\'\'(a) \\\ne 0$), the point is an inflection point with horizontal tangent, not an extremum.',
    conceptTag: 'Higher Derivative Test'
  },
  {
    id: 'mcq-17-16',
    category: 'extrema',
    questionNumber: 16,
    questionText: 'For the quadratic function $f(x) = x^2 - 6x$, the minimum value occurs at:',
    options: [
      { key: 'A', text: '$x = -3$' },
      { key: 'B', text: '$x = 0$' },
      { key: 'C', text: '$x = 3$' },
      { key: 'D', text: '$x = 6$' }
    ],
    correctOptionKey: 'C',
    explanation: '$f\'(x) = 2x - 6 = 0 \\implies x = 3$. Since $f\'\'(x) = 2 > 0$, the minimum value strictly occurs at $x = 3$.',
    conceptTag: 'Quadratic Minimum Location'
  },
  {
    id: 'mcq-17-17',
    category: 'extrema',
    questionNumber: 17,
    questionText: 'For the inverted parabola $f(x) = 4 - x^2$, a local maximum exists at:',
    options: [
      { key: 'A', text: '$x = 2$' },
      { key: 'B', text: '$x = -2$' },
      { key: 'C', text: '$x = 0$' },
      { key: 'D', text: '$x = 4$' }
    ],
    correctOptionKey: 'C',
    explanation: '$f\'(x) = -2x = 0 \\implies x = 0$. Since $f\'\'(x) = -2 < 0$, the local maximum is located at $x = 0$ with value $f(0) = 4$.',
    conceptTag: 'Local Maximum Location'
  },
  {
    id: 'mcq-17-18',
    category: 'concavity',
    questionNumber: 18,
    questionText: 'A necessary condition for a point of inflection on a smooth curve $y = f(x)$ at $x = a$ is:',
    options: [
      { key: 'A', text: '$f\'(a) = 0$' },
      { key: 'B', text: '$f\'\'(a) = 0$' },
      { key: 'C', text: '$f\'\'(a) > 0$' },
      { key: 'D', text: '$f\'\'(a) < 0$' }
    ],
    correctOptionKey: 'B',
    explanation: 'At an inflection point where concavity changes, the second derivative passes through zero ($f\'\'(a) = 0$) or fails to exist.',
    conceptTag: 'Inflection Condition'
  },
  {
    id: 'mcq-17-19',
    category: 'concavity',
    questionNumber: 19,
    questionText: 'The point of inflection on the standard cubic curve $y = x^3$ occurs at:',
    options: [
      { key: 'A', text: '$x = 1$' },
      { key: 'B', text: '$x = -1$' },
      { key: 'C', text: '$x = 0$' },
      { key: 'D', text: 'Does not exist' }
    ],
    correctOptionKey: 'C',
    explanation: '$\\frac{dy}{dx} = 3x^2 \\implies \\frac{d^2y}{dx^2} = 6x = 0 \\implies x = 0$. For $x < 0, y\'\' < 0$ and for $x > 0, y\'\' > 0$, so $(0, 0)$ is an inflection point.',
    conceptTag: 'Cubic Inflection Point'
  },
  {
    id: 'mcq-17-20',
    category: 'concavity',
    questionNumber: 20,
    questionText: 'The number of points of inflection for the curve $f(x) = x^3 - 6x^2 + 9x + 25$ is:',
    options: [
      { key: 'A', text: '0' },
      { key: 'B', text: '1' },
      { key: 'C', text: '2' },
      { key: 'D', text: '3' }
    ],
    correctOptionKey: 'B',
    explanation: '$f\'(x) = 3x^2 - 12x + 9 \\implies f\'\'(x) = 6x - 12 = 0 \\implies x = 2$. A non-degenerate cubic polynomial always has exactly 1 point of inflection.',
    conceptTag: 'Number of Inflection Points'
  },
  {
    id: 'mcq-17-21',
    category: 'concavity',
    questionNumber: 21,
    questionText: 'For the quadratic function $f(x) = x^2 - 5x + 6$, the number of points of inflection is:',
    options: [
      { key: 'A', text: '1' },
      { key: 'B', text: '2' },
      { key: 'C', text: '0' },
      { key: 'D', text: 'Infinitely many' }
    ],
    correctOptionKey: 'C',
    explanation: '$f\'(x) = 2x - 5 \\implies f\'\'(x) = 2 \\\ne 0$. Since $f\'\'(x)$ is a constant non-zero value, concavity never changes, so there are 0 points of inflection.',
    conceptTag: 'Quadratic Inflection Count'
  },
  {
    id: 'mcq-17-22',
    category: 'extrema',
    questionNumber: 22,
    questionText: 'For the function $f(x) = 4x - \\frac{1}{3}x^3$, the local maximum value occurs at:',
    options: [
      { key: 'A', text: '$x = -2$' },
      { key: 'B', text: '$x = 0$' },
      { key: 'C', text: '$x = 2$' },
      { key: 'D', text: '$x = \\sqrt{2}$' }
    ],
    correctOptionKey: 'C',
    explanation: '$f\'(x) = 4 - x^2 = 0 \\implies x = \\pm 2$. $f\'\'(x) = -2x$. At $x = 2$, $f\'\'(2) = -4 < 0$, which confirms a local maximum at $x = 2$.',
    conceptTag: 'Extremum Identification'
  },
  {
    id: 'mcq-17-23',
    category: 'optimization',
    questionNumber: 23,
    questionText: 'If the parabola $y = ax^2 - 12x + 20$ has a minimum at $x = 2$, the value of $a$ is:',
    options: [
      { key: 'A', text: '1' },
      { key: 'B', text: '2' },
      { key: 'C', text: '3' },
      { key: 'D', text: '6' }
    ],
    correctOptionKey: 'C',
    explanation: '$\\frac{dy}{dx} = 2ax - 12 = 0$ at $x = 2 \\implies 2a(2) - 12 = 0 \\implies 4a = 12 \\implies a = 3$. (Also $y\'\' = 2(3) = 6 > 0$, confirming a minimum).',
    conceptTag: 'Unknown Coefficient Determination'
  },
  {
    id: 'mcq-17-24',
    category: 'optimization',
    questionNumber: 24,
    questionText: 'If two real numbers $x$ and $y$ satisfy $x + y = 8$, the sum of their squares $x^2 + y^2$ is minimized when:',
    options: [
      { key: 'A', text: '$x = 2, y = 6$' },
      { key: 'B', text: '$x = 3, y = 5$' },
      { key: 'C', text: '$x = 4, y = 4$' },
      { key: 'D', text: '$x = 1, y = 7$' }
    ],
    correctOptionKey: 'C',
    explanation: 'Substitute $y = 8 - x$ into $S = x^2 + (8 - x)^2 = 2x^2 - 16x + 64$. $\\frac{dS}{dx} = 4x - 16 = 0 \\implies x = 4$. Then $y = 8 - 4 = 4$.',
    conceptTag: 'Minimum Sum of Squares'
  }
];

// =========================================================================
// 6. SUPPLEMENTARY NEB IMPORTANT BOARD QUESTIONS (8 CURATED PROBLEMS)
// =========================================================================

export const MATH_CHAPTER17_IMPORTANT_QUESTIONS: MathChapter17ImportantQuestion[] = [
  {
    id: 'iq-17-01',
    number: 1,
    title: 'Theorem & Analytic Proof: First Derivative Test for Local Extrema',
    type: 'theorem_proof',
    marks: 4,
    question: 'State and prove the First Derivative Test for local extrema of a continuous function $f(x)$ at an interior critical point $c$. Explain why $f\'(c) = 0$ is a necessary but not a sufficient condition for an extremum.',
    nebRelevance: 'Core NEB theoretical question examining the conceptual foundations of calculus.',
    solution: `**1. Statement of the First Derivative Test:**
Let $f(x)$ be continuous on an open interval $I$ containing a critical number $c$, and differentiable on $I$ except possibly at $c$:
1. If $f'(x)$ changes sign from **positive to negative** as $x$ increases through $c$, then $f(c)$ is a **local maximum**.
2. If $f'(x)$ changes sign from **negative to positive** as $x$ increases through $c$, then $f(c)$ is a **local minimum**.
3. If $f'(x)$ has the same sign on both sides of $c$, then $f(c)$ is **neither a local maximum nor a local minimum**.

**2. Proof for Case 1 (Local Maximum):**
Suppose $f'(x) > 0$ on $(c - \\delta, c)$ and $f'(x) < 0$ on $(c, c + \\delta)$ for some $\\delta > 0$:
- For any $x \\in (c - \\delta, c)$, applying the Mean Value Theorem on $[x, c]$ guarantees a $\\xi_1 \\in (x, c)$ such that:
  $$\\frac{f(c) - f(x)}{c - x} = f'(\\xi_1) > 0 \\implies f(c) - f(x) > 0 \\implies f(c) > f(x)$$
- For any $x \\in (c, c + \\delta)$, applying the Mean Value Theorem on $[c, x]$ guarantees a $\\xi_2 \\in (c, x)$ such that:
  $$\\frac{f(x) - f(c)}{x - c} = f'(\\xi_2) < 0 \\implies f(x) - f(c) < 0 \\implies f(c) > f(x)$$
Combining both sides, $f(c) \\ge f(x)$ for all $x \\in (c - \\delta, c + \\delta)$, proving $f(c)$ is a local maximum.

**3. Necessary vs. Sufficient Condition:**
$f'(c) = 0$ is a necessary condition for a smooth interior extremum (Fermat\'s Theorem). However, it is **not sufficient** because a stationary point may be a horizontal point of inflection. For example, consider $f(x) = x^3$:
$$\\begin{aligned}
f'(x) &= 3x^2 \\\\
f'(0) &= 0 \\\\
\\text{For } x < 0: \\quad f'(x) &= 3x^2 > 0 \\\\
\\text{For } x > 0: \\quad f'(x) &= 3x^2 > 0
\\end{aligned}$$
Since $f'(x)$ does not change sign across $x = 0$, $f(0) = 0$ is neither a maximum nor a minimum.`
  },
  {
    id: 'iq-17-02',
    number: 2,
    title: 'Derivation and Justification: Second Derivative Test',
    type: 'long_derivation',
    marks: 4,
    question: 'State and justify the Second Derivative Test for local extrema. Discuss in detail why the test is inconclusive when $f\'\'(c) = 0$ and explain the alternative testing procedure.',
    nebRelevance: 'Frequently examined in NEB Grade 11 board exams to test derivative application rules.',
    solution: `**1. Statement of the Second Derivative Test:**
Let $f(x)$ be twice differentiable on an open interval containing $c$ with $f'(c) = 0$:
- If $f''(c) < 0$, then $f(x)$ has a **local maximum** at $x = c$.
- If $f''(c) > 0$, then $f(x)$ has a **local minimum** at $x = c$.
- If $f''(c) = 0$, the test is **inconclusive**.

**2. Justification via Definition of Second Derivative:**
Recall the definition of $f''(c)$:
$$f''(c) = \\lim_{x \\to c} \\frac{f'(x) - f'(c)}{x - c} = \\lim_{x \\to c} \\frac{f'(x)}{x - c}$$
- If $f''(c) < 0$, then for $x$ sufficiently close to $c$, $\\frac{f'(x)}{x - c} < 0$:
  - When $x < c$ ($x - c < 0$), we must have $f'(x) > 0$.
  - When $x > c$ ($x - c > 0$), we must have $f'(x) < 0$.
  Thus $f'(x)$ changes sign from $+$ to $-$, which confirms a **local maximum** by the First Derivative Test.
- If $f''(c) > 0$, then $\\frac{f'(x)}{x - c} > 0$:
  - When $x < c$, $f'(x) < 0$.
  - When $x > c$, $f'(x) > 0$.
  Thus $f'(x)$ changes sign from $-$ to $+$, confirming a **local minimum**.

**3. Why $f''(c) = 0$ is Inconclusive:**
When $f''(c) = 0$, the function can possess a local minimum, a local maximum, or neither:
- $f(x) = x^4 \\implies f'(0) = 0, f''(0) = 0$, but $x = 0$ is a **local minimum**.
- $f(x) = -x^4 \\implies f'(0) = 0, f''(0) = 0$, but $x = 0$ is a **local maximum**.
- $f(x) = x^3 \\implies f'(0) = 0, f''(0) = 0$, but $x = 0$ is an **inflection point** (neither).
**Remedy:** When $f''(c) = 0$, revert to the First Derivative Sign Test or evaluate higher derivatives.`
  },
  {
    id: 'iq-17-03',
    number: 3,
    title: 'Analytical Distinction: Inflection Point vs Zero Second Derivative',
    type: 'short_analytical',
    marks: 4,
    question: 'Define a point of inflection. Prove that while $f\'\'(c) = 0$ is a candidate condition for an inflection point on a twice-differentiable curve, it is not a sufficient condition. Provide counterexamples.',
    nebRelevance: 'Distinction problem frequently featured in analytical board questions.',
    solution: `**1. Definition of Point of Inflection:**
A point $(c, f(c))$ on a curve $y = f(x)$ is a point of inflection if $f(x)$ is continuous at $x = c$ and the curve strictly **changes its concavity** from upward to downward or from downward to upward across $x = c$.

**2. Candidate vs Sufficient Condition:**
If $f''(x)$ is continuous and changes sign across $x = c$, by the Intermediate Value Theorem $f''(c)$ must equal $0$ (or fail to exist). Hence $f''(c) = 0$ is a **necessary candidate condition**.
However, $f''(c) = 0$ does not guarantee a sign change.

**3. Rigorous Counterexample ($f(x) = x^4$):**
$$\\begin{aligned}
f(x) &= x^4 \\\\
f'(x) &= 4x^3 \\\\
f''(x) &= 12x^2 \\\\
f''(0) &= 12(0)^2 = 0
\\end{aligned}$$
Checking concavity on both sides of $x = 0$:
- For $x < 0$: $x^2 > 0 \\implies f''(x) = 12x^2 > 0 \\implies$ **Concave Upward** $\\bigcup$
- For $x > 0$: $x^2 > 0 \\implies f''(x) = 12x^2 > 0 \\implies$ **Concave Upward** $\\bigcup$
Because the curve is concave upward on both sides, concavity does NOT change. Therefore, $(0, 0)$ is a local minimum, **NOT a point of inflection**.`
  },
  {
    id: 'iq-17-04',
    number: 4,
    title: 'Cubic Curve Parameter Determination with Prescribed Extrema',
    type: 'applied_optimization',
    marks: 4,
    question: 'Determine the values of constants $a$ and $b$ such that the cubic curve $f(x) = x^3 + ax^2 + bx + 1$ has a local maximum at $x = -1$ and a local minimum at $x = 3$. Hence find the extreme values.',
    nebRelevance: 'Classic NEB 4-mark algebraic differentiation problem.',
    solution: `**Step 1: Compute first derivative:**
$$f'(x) = 3x^2 + 2ax + b$$

**Step 2: Use given local extrema conditions:**
Since local extrema occur at stationary points:
$$\\begin{aligned}
f'(-1) &= 0 \\implies 3(-1)^2 + 2a(-1) + b = 0 \\implies 3 - 2a + b = 0 \\implies 2a - b = 3 \\quad \\text{--- (i)} \\\\
f'(3) &= 0 \\implies 3(3)^2 + 2a(3) + b = 0 \\implies 27 + 6a + b = 0 \\implies 6a + b = -27 \\quad \\text{--- (ii)}
\\end{aligned}$$

**Step 3: Solve the simultaneous linear equations:**
Adding equations (i) and (ii):
$$\\begin{aligned}
(2a - b) + (6a + b) &= 3 + (-27) \\\\
8a &= -24 \\\\
a &= -3
\\end{aligned}$$
Substitute $a = -3$ into equation (i):
$$2(-3) - b = 3 \\implies -6 - b = 3 \\implies b = -9$$

**Step 4: Verify extrema with Second Derivative:**
$$f''(x) = 6x + 2a = 6x - 6$$
- At $x = -1$: $f''(-1) = 6(-1) - 6 = -12 < 0 \\implies$ **Local Maximum** confirmed!
- At $x = 3$: $f''(3) = 6(3) - 6 = 12 > 0 \\implies$ **Local Minimum** confirmed!

**Step 5: Compute local extreme values:**
The curve is $f(x) = x^3 - 3x^2 - 9x + 1$:
$$\\begin{aligned}
\\text{Local Maximum Value: } f(-1) &= (-1)^3 - 3(-1)^2 - 9(-1) + 1 = -1 - 3 + 9 + 1 = 6 \\\\
\\text{Local Minimum Value: } f(3) &= 3^3 - 3(3)^2 - 9(3) + 1 = 27 - 27 - 27 + 1 = -26
\\end{aligned}$$

$$\\textbf{Answer:}\\quad \\boxed{a = -3, \\; b = -9; \\quad \\text{Local Max} = 6, \\; \\text{Local Min} = -26}`
  },
  {
    id: 'iq-17-05',
    number: 5,
    title: 'Multi-Interval Concavity Analysis of Rational Curve',
    type: 'long_derivation',
    marks: 4,
    question: 'Find the intervals of concavity and the coordinates of all points of inflection of the rational function $f(x) = \\frac{x^2 - 1}{x^2 + 1}$.',
    nebRelevance: 'Tests advanced quotient rule differentiation and concavity intervals.',
    solution: `**Step 1: Simplify and compute first derivative:**
$$\\begin{aligned}
f(x) &= \\frac{x^2 + 1 - 2}{x^2 + 1} = 1 - 2(x^2 + 1)^{-1} \\\\
f'(x) &= 0 - 2(-1)(x^2 + 1)^{-2}(2x) = \\frac{4x}{(x^2 + 1)^2}
\\end{aligned}$$

**Step 2: Compute second derivative using quotient rule:**
$$\\begin{aligned}
f''(x) &= \\frac{4(x^2 + 1)^2 - 4x \\cdot 2(x^2 + 1)(2x)}{(x^2 + 1)^4} \\\\
&= \\frac{4(x^2 + 1) - 16x^2}{(x^2 + 1)^3} = \\frac{4 - 12x^2}{(x^2 + 1)^3} = \\frac{4(1 - 3x^2)}{(x^2 + 1)^3}
\\end{aligned}$$

**Step 3: Solve $f\'\'(x) = 0$ for candidate inflection points:**
Since $(x^2 + 1)^3 > 0$ for all real $x$:
$$1 - 3x^2 = 0 \\implies x^2 = \\frac{1}{3} \\implies x = \\pm \\frac{1}{\\sqrt{3}}$$

**Step 4: Concavity sign table:**
- On $\\left(-\\infty, -\\frac{1}{\\sqrt{3}}\\right)$: $1 - 3x^2 < 0 \\implies f''(x) < 0 \\implies$ **Concave Downward** $\\bigcap$
- On $\\left(-\\frac{1}{\\sqrt{3}}, \\frac{1}{\\sqrt{3}}\\right)$: $1 - 3x^2 > 0 \\implies f''(x) > 0 \\implies$ **Concave Upward** $\\bigcup$
- On $\\left(\\frac{1}{\\sqrt{3}}, \\infty\\right)$: $1 - 3x^2 < 0 \\implies f''(x) < 0 \\implies$ **Concave Downward** $\\bigcap$

**Step 5: Compute coordinates of inflection points:**
At $x = \\pm 1/\\sqrt{3}$, $x^2 = 1/3$:
$$f\\left(\\pm \\frac{1}{\\sqrt{3}}\\right) = \\frac{1/3 - 1}{1/3 + 1} = \\frac{-2/3}{4/3} = -\\frac{1}{2}$$

$$\\textbf{Answer:}\\quad \\boxed{\\text{Inflection Points at } \\left(-\\frac{1}{\\sqrt{3}}, -\\frac{1}{2}\\right) \\text{ and } \\left(\\frac{1}{\\sqrt{3}}, -\\frac{1}{2}\\right)}`
  },
  {
    id: 'iq-17-06',
    number: 6,
    title: 'Practical Optimization: Minimizing Fence Cost Along River Boundary',
    type: 'applied_optimization',
    marks: 4,
    question: 'A rectangular field of area $1800\\text{ m}^2$ is to be enclosed. One side of the field lies along a straight river and requires no fencing. Find the dimensions of the field that minimize the total length of fencing required.',
    nebRelevance: 'Standard real-world optimization application in NEB examinations.',
    solution: `**Step 1: Set up geometric variables and area constraint:**
Let $x$ be the length of the side parallel to the river and $y$ be the length of the two perpendicular sides in meters.
$$\\text{Area } A = xy = 1800 \\implies y = \\frac{1800}{x} \\quad (x > 0)$$

**Step 2: Formulate fencing length function $L(x)$:**
Since the side along the river needs no fence:
$$L(x) = x + 2y = x + 2\\left(\\frac{1800}{x}\\right) = x + \\frac{3600}{x}$$

**Step 3: Differentiate and find stationary dimension:**
$$\\begin{aligned}
L'(x) &= 1 - \\frac{3600}{x^2} \\\\
L'(x) &= 0 \\implies 1 = \\frac{3600}{x^2} \\implies x^2 = 3600 \\implies x = 60\\text{ meters } (x > 0)
\\end{aligned}$$

**Step 4: Verify minimum via Second Derivative Test:**
$$\\begin{aligned}
L''(x) &= \\frac{7200}{x^3} \\\\
L''(60) &= \\frac{7200}{216000} > 0 \\implies \\text{Strict minimum fencing length!}
\\end{aligned}$$

**Step 5: Calculate optimal dimensions and minimum fence length:**
$$\\begin{aligned}
y &= \\frac{1800}{60} = 30\\text{ meters} \\\\
\\text{Minimum Fencing Required } L &= 60 + 2(30) = 120\\text{ meters}
\\end{aligned}$$

$$\\textbf{Answer:}\\quad \\boxed{\\text{Parallel Side: } 60\\text{ m}, \\; \\text{Perpendicular Sides: } 30\\text{ m}, \\; \\text{Minimum Fencing} = 120\\text{ m}}`
  },
  {
    id: 'iq-17-07',
    number: 7,
    title: 'General 3D Optimization Proof: Cylinder Surface Area Minimization',
    type: 'theorem_proof',
    marks: 4,
    question: 'Prove that of all closed circular cylinders of a given volume $V$, the cylinder that has the least total surface area is that whose height is equal to the diameter of its base ($h = 2r$).',
    nebRelevance: 'Classic calculus solid geometry optimization proof in NEB curriculum.',
    solution: `**Step 1: Formulate volume constraint:**
Let $r$ and $h$ denote the radius and height of the closed cylinder:
$$V = \\pi r^2 h = \\text{constant} \\implies h = \\frac{V}{\\pi r^2}$$

**Step 2: Express total surface area $S(r)$:**
$$\\begin{aligned}
S(r) &= 2\\pi rh + 2\\pi r^2 \\\\
&= 2\\pi r\\left(\\frac{V}{\\pi r^2}\\right) + 2\\pi r^2 = \\frac{2V}{r} + 2\\pi r^2 = 2V r^{-1} + 2\\pi r^2
\\end{aligned}$$

**Step 3: Differentiate and set to zero:**
$$\\begin{aligned}
\\frac{dS}{dr} &= -\\frac{2V}{r^2} + 4\\pi r \\\\
\\frac{dS}{dr} &= 0 \\implies 4\\pi r = \\frac{2V}{r^2} \\implies 2\\pi r^3 = V
\\end{aligned}$$

**Step 4: Verify minimum via Second Derivative:**
$$\\frac{d^2S}{dr^2} = \\frac{4V}{r^3} + 4\\pi$$
Since volume $V > 0$ and $r > 0$, $\\frac{d^2S}{dr^2} > 0$ strictly, guaranteeing a minimum surface area.

**Step 5: Substitute $V = \\pi r^2 h$ into the optimality condition:**
$$\\begin{aligned}
2\\pi r^3 &= \\pi r^2 h \\\\
2r &= h \\quad \\text{or} \\quad h = 2r
\\end{aligned}$$
Hence, the surface area is minimum when the height equals the base diameter ($h = 2r$).

$$\\textbf{Answer:}\\quad \\boxed{h = 2r \\implies \\text{Height equals diameter for minimum surface area}}`
  },
  {
    id: 'iq-17-08',
    number: 8,
    title: 'Applied Economics Optimization: Maximum Profit & Optimal Production',
    type: 'applied_optimization',
    marks: 4,
    question: 'A manufacturer determines that the demand function for their product is $P(x) = 100 - 2x$ and the total cost function is $C(x) = 20x + 100$, where $x$ is the number of units produced. Find the production level $x$ that maximizes total profit and determine the maximum profit.',
    nebRelevance: 'Aligns directly with CDC Grade 11 business and economics application outcome.',
    solution: `**Step 1: Formulate total revenue function $R(x)$:**
Revenue is unit price multiplied by quantity produced:
$$R(x) = x \\cdot P(x) = x(100 - 2x) = 100x - 2x^2$$

**Step 2: Formulate total profit function $\\Pi(x)$:**
Profit is Total Revenue minus Total Cost:
$$\\begin{aligned}
\\Pi(x) &= R(x) - C(x) \\\\
&= (100x - 2x^2) - (20x + 100) \\\\
&= -2x^2 + 80x - 100
\\end{aligned}$$

**Step 3: Differentiate and find critical production quantity:**
$$\\begin{aligned}
\\frac{d\\Pi}{dx} &= -4x + 80 \\\\
\\frac{d\\Pi}{dx} &= 0 \\implies -4x + 80 = 0 \\implies 4x = 80 \\implies x = 20\\text{ units}
\\end{aligned}$$

**Step 4: Verify maximum via Second Derivative Test:**
$$\\frac{d^2\\Pi}{dx^2} = -4 < 0 \\implies \\text{Profit is strictly maximized at } x = 20\\text{ units.}$$

**Step 5: Calculate maximum profit:**
$$\\Pi(20) = -2(20)^2 + 80(20) - 100 = -2(400) + 1600 - 100 = -800 + 1600 - 100 = 700$$

$$\\textbf{Answer:}\\quad \\boxed{\\text{Optimal Production Level } x = 20\\text{ units}, \\; \\text{Maximum Profit} = 700}`
  }
];

// =========================================================================
// 7. EXPORT ALL SOLVED QUESTIONS FOR DATA STORE
// =========================================================================

export const MATH_CHAPTER17_ALL_SOLVED_QUESTIONS: SolvedQuestion[] = [
  ...MATH_CHAPTER17_WORKED_EXAMPLES.map((we): SolvedQuestion => ({
    id: `q-g11-mat-c17-we${String(we.exampleNumber).padStart(2, '0')}`,
    chapterId: 'g11-mat-text-c17',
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
    curriculumRef: `Grade 11 Mathematics Manual, Worked Example ${we.exampleNumber}`,
    questionNumber: `WE ${we.exampleNumber}`,
    isModelQuestion: true,
    givenData: [we.problem],
    toCalculateOrProve: we.title,
    intermediateSteps: we.steps,
    finalAnswer: we.finalAnswer,
    status: 'verified',
    sourceReferences: [
      {
        name: 'A Complete Manual to BASIC MATHEMATICS: Grade XI (Sukunda Pustak Bhawan)',
        url: 'https://nebnotes.pages.dev/subjects/g11-sci-math/chapters/g11-mat-text-c17',
        license: 'public_curriculum',
        retrievedAt: '2026-11-23'
      }
    ]
  })),
  ...MATH_CHAPTER17_EXERCISE_17_1.map((item): SolvedQuestion => ({
    id: `q-g11-mat-c17-ex17_1-q${item.questionNumber.padStart(2, '0')}${item.subQuestionNumber ? '-' + item.subQuestionNumber.replace(/[()]/g, '') : ''}`,
    chapterId: 'g11-mat-text-c17',
    subjectId: 'g11-sci-math',
    grade: '11',
    stream: 'science',
    type: 'numerical',
    questionText: item.prompt,
    topicTitle: item.title,
    marks: 4,
    difficulty: item.difficulty,
    exerciseNumber: '17.1',
    exerciseId: '17.1',
    curriculumRef: `Grade 11 Mathematics Manual, Exercise 17.1, Question ${item.questionNumber}${item.subQuestionNumber || ''}`,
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
        name: 'A Complete Manual to BASIC MATHEMATICS: Grade XI (Sukunda Pustak Bhawan)',
        url: 'https://nebnotes.pages.dev/subjects/g11-sci-math/chapters/g11-mat-text-c17',
        license: 'public_curriculum',
        retrievedAt: '2026-11-23'
      }
    ]
  }))
];
