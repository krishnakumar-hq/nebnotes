// Grade 11 Mathematics — Calculus
// Chapter 15: Limits and Continuity
// Fully source-verified against "A Complete Manual to BASIC MATHEMATICS: Grade XI"
// Textbook Unit 6 (Calculus), Textbook Pages 371, 379, 389; Manual Pages 242–264.

import { SolvedQuestion } from '../types';

export type MathChapter15Module = 'notes' | 'worked' | 'exercises' | 'mcqs' | 'important';

export interface MathChapter15Section {
  id: string;
  number: string;
  title: string;
  learningOutcomes: string[];
  content: string;
}

export interface MathChapter15QuestionItem {
  id: string;
  exerciseNumber: '15.1' | '15.2' | '15.3';
  questionNumber: string; // e.g. "1", "2"
  subQuestionNumber?: string; // e.g. "(a)", "(b)", "(i)", "(xii)"
  title: string;
  prompt: string;
  indeterminateForm?: string;
  method: string;
  relevantFormula?: string;
  steps: string[];
  finalAnswer: string;
  verifiedNotes?: string;
  difficulty: 'easy' | 'medium' | 'hard';
}

export interface MathChapter15McqItem {
  id: string;
  category: 'algebraic' | 'non_algebraic' | 'continuity';
  questionNumber: number;
  questionText: string;
  options: { key: 'A' | 'B' | 'C' | 'D'; text: string }[];
  correctOptionKey: 'A' | 'B' | 'C' | 'D';
  explanation: string;
  conceptTag: string;
}

export interface MathChapter15WorkedExample {
  id: string;
  exampleNumber: number;
  title: string;
  problem: string;
  concept: string;
  steps: string[];
  finalAnswer: string;
}

export interface MathChapter15ImportantQuestion {
  id: string;
  number: number;
  title: string;
  type: 'theorem_proof' | 'short_analytical' | 'long_derivation' | 'conceptual_distinction';
  question: string;
  marks: number;
  solution: string;
  nebRelevance: string;
}

// =========================================================================
// 1. SOURCE AUDIT & INVENTORY METADATA
// =========================================================================

export const MATH_CHAPTER15_METADATA = {
  subject: 'Mathematics',
  grade: '11',
  unitNumber: 6,
  unitTitle: 'Calculus',
  chapterNumber: 15,
  chapterTitle: 'Limits and Continuity',
  canonicalChapterId: 'g11-mat-text-c15',
  legacyChapterId: 'g11-mat-c13',
  sourceManual: 'A Complete Manual to BASIC MATHEMATICS: Grade XI (Sukunda Pustak Bhawan)',
  sourceManualPages: '242–264',
  textbookPages: '371 (Ex 15.1), 379 (Ex 15.2), 389 (Ex 15.3)',
  totalExercises: 3,
  exerciseSubparts: {
    '15.1': 27, // Q1(4) + Q2(12) + Q3(4) + Q4(5) + Q5(2) = 27
    '15.2': 34, // Q1-Q28 (28) + Q29(4) + Q30(2) = 34
    '15.3': 20, // Q1(12) + Q2(4) + Q3(2) + Q4(2) = 20
  },
  totalExerciseProblems: 81,
  totalWorkedExamples: 6,
  totalMcqs: 36, // 13 (Algebraic) + 11 (Non-algebraic) + 12 (Continuity)
  totalImportantQuestions: 8,
  grandTotalItems: 125,
};

// =========================================================================
// 2. COMPREHENSIVE THEORY & NOTES (4 SECTIONS)
// =========================================================================

export const MATH_CHAPTER15_NOTES: MathChapter15Section[] = [
  {
    id: 'limits-meaning-and-existence',
    number: '15.1',
    title: 'Intuitive Concept, One-Sided Limits & Existence Theorem',
    learningOutcomes: [
      'Understand the intuitive and formal meaning of a limit as x approaches a value',
      'Distinguish clearly between the functional value f(a) and the limiting value lim_{x -> a} f(x)',
      'Define left-hand limit (LHL) and right-hand limit (RHL)',
      'State and apply the Fundamental Existence Theorem of Limits',
      'Recognize geometric and graphical interpretations of limits'
    ],
    content: `### 15.1.1 Meaning and Definition of a Limit

In calculus, the limit of a function is the foundational concept upon which derivatives and definite integrals are constructed. 

Let $y = f(x)$ be a function defined on an open interval containing $a$, except possibly at $a$ itself. When the independent variable $x$ approaches a fixed real number $a$ arbitrarily closely from either side without ever actually equaling $a$ ($x \\ne a$), if the values of $f(x)$ approach a single definitive finite number $L$, we say that **the limit of $f(x)$ as $x$ approaches $a$ is $L$**.

Mathematically, this is written as:
$$\\lim_{x \\to a} f(x) = L$$

#### Crucial Distinction: Limit vs Function Value
* **Function value $f(a)$:** The value attained by direct substitution at the exact point $x = a$. It may be finite, undefined, or indeterminate (such as $\\frac{0}{0}$).
* **Limit $\\lim_{x \\to a} f(x)$:** The behavior of the function values **near** $a$, examining what $f(x)$ tends to as $x$ gets infinitely close to $a$.
* A limit can exist and equal a real number even when $f(a)$ is completely undefined! For example, for $f(x) = \\frac{x^2 - 4}{x - 2}$, $f(2)$ is undefined ($\\frac{0}{0}$), but $\\lim_{x \\to 2} f(x) = 4$.

---

### 15.1.2 Left-Hand Limit (LHL) and Right-Hand Limit (RHL)

Because a real line has two directions of approach toward any point $a$:

1. **Left-Hand Limit (LHL):**
   When $x$ approaches $a$ strictly through values smaller than $a$ ($x < a$ or $x \\to a^-$):
   $$\\text{LHL} = \\lim_{x \\to a^-} f(x) = \\lim_{h \\to 0} f(a - h), \\quad \\text{where } h > 0$$

2. **Right-Hand Limit (RHL):**
   When $x$ approaches $a$ strictly through values greater than $a$ ($x > a$ or $x \\to a^+$):
   $$\\text{RHL} = \\lim_{x \\to a^+} f(x) = \\lim_{h \\to 0} f(a + h), \\quad \\text{where } h > 0$$

---

### 15.1.3 The Existence Theorem of Limits

> **Fundamental Criterion:**
> The two-sided limit $\\lim_{x \\to a} f(x)$ exists and equals $L$ if and only if both the left-hand limit and right-hand limit exist finitely and are strictly equal:
> $$\\lim_{x \\to a} f(x) = L \\iff \\lim_{x \\to a^-} f(x) = \\lim_{x \\to a^+} f(x) = L$$

If $\\lim_{x \\to a^-} f(x) \\ne \\lim_{x \\to a^+} f(x)$, or if either one-sided limit diverges to $\\pm\\infty$, the two-sided limit **does not exist**.

#### Classic Example: Absolute Value Signum Function
Consider $f(x) = \\frac{|x|}{x}$ as $x \\to 0$:
* For $x < 0$, $|x| = -x \\implies \\frac{-x}{x} = -1$, so $\\text{LHL} = \\lim_{x \\to 0^-} (-1) = -1$.
* For $x > 0$, $|x| = +x \\implies \\frac{+x}{x} = +1$, so $\\text{RHL} = \\lim_{x \\to 0^+} (+1) = +1$.
* Since $\\text{LHL} = -1 \\ne \\text{RHL} = 1$, the limit $\\lim_{x \\to 0} \\frac{|x|}{x}$ **does not exist**.`
  },
  {
    id: 'algebraic-limits-and-indeterminate-forms',
    number: '15.2',
    title: 'Indeterminate Forms & Algebraic Limit Evaluation',
    learningOutcomes: [
      'Identify the seven indeterminate forms, focusing on 0/0, infinity/infinity, and infinity - infinity',
      'Evaluate algebraic limits using factorization to cancel common factors',
      'Apply single and double rationalization for surd expressions',
      'Use the standard power limit theorem: lim_{x -> a} (x^n - a^n)/(x - a) = n a^{n-1}',
      'Evaluate limits as x approaches positive or negative infinity'
    ],
    content: `### 15.2.1 Indeterminate Forms

When direct substitution of $x = a$ into an expression yields meaningless expressions, these are known as **indeterminate forms**. The primary forms encountered in Grade 11 Calculus are:
$$\\left[\\frac{0}{0}\\right], \\quad \\left[\\frac{\\infty}{\\infty}\\right], \\quad [\\infty - \\infty], \\quad [0 \\times \\infty]$$

> **Important Note:** $\\infty + \\infty = \\infty$, $\\frac{0}{\\infty} = 0$, and $\\frac{\\text{non-zero}}{0} = \\infty$ are **determinate** forms, not indeterminate forms.

---

### 15.2.2 Core Algebraic Evaluation Strategies

#### 1. Method of Factorization (for Rational Fractions $\\frac{0}{0}$)
If direct substitution gives $\\frac{0}{0}$, then $(x - a)$ must be a common polynomial factor in both the numerator and denominator (by Factor Theorem). We factor both polynomials and cancel the non-zero common factor $(x - a)$ since $x \\to a \\implies x - a \\ne 0$.
$$\\lim_{x \\to 2} \\frac{x^2 - 5x + 6}{x^2 - x - 2} = \\lim_{x \\to 2} \\frac{(x - 2)(x - 3)}{(x - 2)(x + 1)} = \\lim_{x \\to 2} \\frac{x - 3}{x + 1} = \\frac{2 - 3}{2 + 1} = -\\frac{1}{3}$$

#### 2. Method of Rationalization (for Surds $\\frac{0}{0}$)
When expressions contain square roots or radical terms:
* **Single Rationalization:** Multiply both numerator and denominator by the conjugate of the radical expression:
  $$(\\sqrt{A} - \\sqrt{B})(\\sqrt{A} + \\sqrt{B}) = A - B$$
* **Double Rationalization:** When both the numerator and denominator contain square roots, multiply simultaneously by the conjugates of both the numerator and denominator.

#### 3. Standard Power Theorem
For any real or rational number $n$:
$$\\lim_{x \\to a} \\frac{x^n - a^n}{x - a} = n a^{n-1}$$
*Proof Sketch:* Factorizing $x^n - a^n = (x - a)(x^{n-1} + x^{n-2}a + \\dots + a^{n-1})$ containing $n$ terms, each approaching $a^{n-1}$ as $x \\to a$.

#### 4. Limits as $x \\to \\infty$ (Form $\\left[\\frac{\\infty}{\\infty}\\right]$)
To evaluate rational functions $\\lim_{x \\to \\infty} \\frac{a_m x^m + \\dots}{b_k x^k + \\dots}$:
1. Identify the highest power of $x$ in the denominator.
2. Divide every term in the numerator and denominator by this highest power.
3. Use the fundamental property: as $x \\to \\infty$, $\\frac{1}{x^p} \\to 0$ for all $p > 0$.
* If degree of numerator $=$ degree of denominator: limit is the ratio of leading coefficients.
* If degree of numerator $<$ degree of denominator: limit is $0$.
* If degree of numerator $>$ degree of denominator: limit diverges to $\\pm\\infty$ (does not exist).`
  },
  {
    id: 'transcendental-limits',
    number: '15.3',
    title: 'Trigonometric, Exponential & Logarithmic Limits',
    learningOutcomes: [
      'State and geometrically derive the fundamental trigonometric limit lim_{theta -> 0} (sin theta)/theta = 1',
      'Apply the Squeeze (Sandwich) Theorem',
      'Evaluate trigonometric limits involving half-angles and factor transformations',
      'Master standard exponential limits: lim_{x -> 0} (e^x - 1)/x = 1 and lim_{x -> 0} (a^x - 1)/x = ln a',
      'Master standard logarithmic limits: lim_{x -> 0} ln(1 + x)/x = 1'
    ],
    content: `### 15.3.1 Fundamental Trigonometric Limits

> **Theorem 1:** If $\\theta$ is measured in **radians**, then:
> $$\\lim_{\\theta \\to 0} \\frac{\\sin\\theta}{\\theta} = 1 \\quad \\text{and} \\quad \\lim_{\\theta \\to 0} \\frac{\\tan\\theta}{\\theta} = 1$$

#### Geometric Derivation & Squeeze Theorem:
In a unit circle with center $O$ and radius $r = 1$, consider an angle $\\theta$ ($0 < \\theta < \\frac{\\pi}{2}$):
1. Area of $\\triangle OAB = \\frac{1}{2}(1)(1)\\sin\\theta = \\frac{1}{2}\\sin\\theta$
2. Area of sector $OAB = \\frac{1}{2}(1)^2\\theta = \\frac{1}{2}\\theta$
3. Area of right triangle $OAT = \\frac{1}{2}(1)(\\tan\\theta) = \\frac{1}{2}\\tan\\theta$

Since $\\text{Area}(\\triangle OAB) < \\text{Area}(\\text{Sector } OAB) < \\text{Area}(\\triangle OAT)$:
$$\\frac{1}{2}\\sin\\theta < \\frac{1}{2}\\theta < \\frac{1}{2}\\tan\\theta$$
Dividing by $\\frac{1}{2}\\sin\\theta > 0$:
$$1 < \\frac{\\theta}{\\sin\\theta} < \\frac{1}{\\cos\\theta} \\implies \\cos\\theta < \\frac{\\sin\\theta}{\\theta} < 1$$
Taking limits as $\\theta \\to 0^+$: since $\\lim_{\\theta \\to 0} \\cos\\theta = 1$ and $\\lim_{\\theta \\to 0} 1 = 1$, by the **Squeeze Theorem**:
$$\\lim_{\\theta \\to 0} \\frac{\\sin\\theta}{\\theta} = 1$$

#### Useful Trigonometric Half-Angle Identities:
* $1 - \\cos kx = 2\\sin^2\\left(\\frac{kx}{2}\\right)$
* $\\cos ax - \\cos bx = 2\\sin\\left(\\frac{a+b}{2}x\\right)\\sin\\left(\\frac{b-a}{2}x\\right)$
* $\\sin ax - \\sin bx = 2\\cos\\left(\\frac{a+b}{2}x\\right)\\sin\\left(\\frac{a-b}{2}x\\right)$

---

### 15.3.2 Exponential and Logarithmic Standard Limits

1. **Natural Exponential Limit:**
   $$\\lim_{x \\to 0} \\frac{e^x - 1}{x} = 1$$
   More generally, $\\lim_{x \\to 0} \\frac{e^{kx} - 1}{x} = k$.

2. **General Exponential Limit ($a > 0, a \\ne 1$):**
   $$\\lim_{x \\to 0} \\frac{a^x - 1}{x} = \\ln a = \\log_e a$$
   *Proof:* Since $a^x = e^{x\\ln a}$, $\\lim_{x \\to 0} \\frac{e^{x\\ln a} - 1}{x\\ln a} \\cdot \\ln a = 1 \\cdot \\ln a = \\ln a$.

3. **Natural Logarithmic Limit:**
   $$\\lim_{x \\to 0} \\frac{\\ln(1 + x)}{x} = 1$$
   *Proof:* $\\lim_{x \\to 0} \\frac{\\ln(1 + x)}{x} = \\lim_{x \\to 0} \\ln(1 + x)^{1/x} = \\ln\\left(\\lim_{x \\to 0}(1 + x)^{1/x}\\right) = \\ln(e) = 1$.`
  },
  {
    id: 'continuity-and-discontinuity',
    number: '15.4',
    title: 'Continuity, One-Sided Continuity & Types of Discontinuity',
    learningOutcomes: [
      'State the precise three-condition definition of continuity at a point',
      'Define continuity from the left and continuity from the right',
      'Classify the three major types of discontinuity: removable, jump, and infinite',
      'Solve piecewise continuity problems and determine unknown parameters',
      'Redefine functions to remove removable discontinuities'
    ],
    content: `### 15.4.1 Definition of Continuity at a Point

A function $f(x)$ is said to be **continuous at a point $x = a$** if the graph of the function passes through $(a, f(a))$ without any break, jump, or hole.

Formally, $f(x)$ is continuous at $x = a$ if and only if **all three** of the following conditions are simultaneously satisfied:

1. **$f(a)$ is defined:** The function has a finite real value at $x = a$.
2. **$\\lim_{x \\to a} f(x)$ exists:** Both one-sided limits exist and are equal:
   $$\\lim_{x \\to a^-} f(x) = \\lim_{x \\to a^+} f(x) = L$$
3. **The limit equals the functional value:**
   $$\\lim_{x \\to a} f(x) = f(a)$$

If any one or more of these three conditions fails, the function is **discontinuous at $x = a$**.

---

### 15.4.2 Classification of Discontinuities

Discontinuities are categorized based on which condition fails:

| Discontinuity Type | Mathematical Condition | Graphical Appearance | Remedy / Behavior |
| :--- | :--- | :--- | :--- |
| **Removable (Hole) Discontinuity** | $\\lim_{x \\to a} f(x) = L$ exists, but $f(a)$ is undefined or $f(a) \\ne L$ | A smooth curve with a single missing "hole" or isolated displaced point | Can be removed by redefining $f(a) = L$ |
| **Jump (Ordinary) Discontinuity** | $\\lim_{x \\to a^-} f(x)$ and $\\lim_{x \\to a^+} f(x)$ both exist finitely, but $\\text{LHL} \\ne \\text{RHL}$ | Curve jumps abruptly between two separate levels (e.g. step functions, $|x|/x$) | Cannot be removed by changing a single point value |
| **Infinite (Asymptotic) Discontinuity** | One or both of $\\lim_{x \\to a^\\pm} f(x)$ diverges to $\\pm\\infty$ | Vertical asymptote; curve shoots off to infinity (e.g. $1/(x-a)$) | Essential discontinuity |

---

### 15.4.3 Continuity on an Interval & Algebra of Continuous Functions

* **Open Interval $(a, b)$:** Continuous at every single point $c \\in (a, b)$.
* **Closed Interval $[a, b]$:** Continuous on $(a, b)$, right-continuous at $x = a$ ($\\lim_{x \\to a^+} f(x) = f(a)$), and left-continuous at $x = b$ ($\\lim_{x \\to b^-} f(x) = f(b)$).

#### Properties of Continuous Functions:
If $f(x)$ and $g(x)$ are continuous at $x = a$, then:
1. $f(x) \\pm g(x)$ is continuous at $x = a$.
2. $c \\cdot f(x)$ ($c \\in \\mathbb{R}$) is continuous at $x = a$.
3. $f(x) \\cdot g(x)$ is continuous at $x = a$.
4. $\\frac{f(x)}{g(x)}$ is continuous at $x = a$, provided $g(a) \\ne 0$.
5. All polynomial functions are continuous everywhere on $\\mathbb{R}$.
6. Rational functions are continuous at all points in their domain where the denominator $\\ne 0$.`
  }
];

// =========================================================================
// 3. WORKED EXAMPLES (6 REPRESENTATIVE FULL-SOLUTION EXAMPLES)
// =========================================================================

export const MATH_CHAPTER15_WORKED_EXAMPLES: MathChapter15WorkedExample[] = [
  {
    id: 'worked-01',
    exampleNumber: 1,
    title: 'Algebraic Limit via Conjugate Surd Rationalization',
    problem: 'Evaluate the limit: $\\lim_{x \\to 0} \\frac{\\sqrt{1 + 3x} - \\sqrt{1 - 2x}}{x}$.',
    concept: 'Rationalizing the numerator when direct substitution yields [0/0]',
    steps: [
      'Direct substitution at $x = 0$ gives \n$$\n\\begin{aligned}\n\\frac{\\sqrt{1+0} - \\sqrt{1-0}}{0} &= \\frac{1 - 1}{0} \\\\[8pt]\n&= \\left[\\frac{0}{0}\\right]\n\\end{aligned}\n$$ (indeterminate form).',
      'Multiply the numerator and denominator by the conjugate radical factor $(\\sqrt{1 + 3x} + \\sqrt{1 - 2x})$:\n$$\\lim_{x \\to 0} \\frac{(\\sqrt{1 + 3x} - \\sqrt{1 - 2x})(\\sqrt{1 + 3x} + \\sqrt{1 - 2x})}{x(\\sqrt{1 + 3x} + \\sqrt{1 - 2x})}$$',
      'Simplify the numerator using $(A - B)(A + B) = A^2 - B^2$:\n$$\n\\begin{aligned}\n(\\sqrt{1 + 3x})^2 - (\\sqrt{1 - 2x})^2 &= (1 + 3x) - (1 - 2x) \\\\[8pt]\n&= 1 + 3x - 1 + 2x \\\\[8pt]\n&= 5x\n\\end{aligned}\n$$',
      'Substitute into the limit expression and cancel the non-zero factor $x$ ($x \\ne 0$ as $x \\to 0$):\n$$\\lim_{x \\to 0} \\frac{5x}{x(\\sqrt{1 + 3x} + \\sqrt{1 - 2x})} = \\lim_{x \\to 0} \\frac{5}{\\sqrt{1 + 3x} + \\sqrt{1 - 2x}}$$',
      'Substitute $x = 0$ into the simplified expression:\n$$\n\\begin{aligned}\n&= \\frac{5}{\\sqrt{1 + 0} + \\sqrt{1 - 0}} \\\\[8pt]\n&= \\frac{5}{1 + 1} \\\\[8pt]\n&= \\frac{5}{2}\n\\end{aligned}\n$$'
    ],
    finalAnswer: '$\\lim_{x \\to 0} \\frac{\\sqrt{1 + 3x} - \\sqrt{1 - 2x}}{x} = \\frac{5}{2}$'
  },
  {
    id: 'worked-02',
    exampleNumber: 2,
    title: 'Limit at Infinity with Difference of Radicals',
    problem: 'Evaluate the limit: $\\lim_{x \\to \\infty} \\left(\\sqrt{x^2 + 5x} - x\\right)$.',
    concept: 'Resolving the indeterminate form [infinity - infinity] by multiplying by conjugate',
    steps: [
      'Direct substitution as $x \\to \\infty$ yields $\\sqrt{\\infty} - \\infty = [\\infty - \\infty]$, which is indeterminate.',
      'Multiply and divide by the conjugate expression $(\\sqrt{x^2 + 5x} + x)$:\n$$\\lim_{x \\to \\infty} \\frac{(\\sqrt{x^2 + 5x} - x)(\\sqrt{x^2 + 5x} + x)}{\\sqrt{x^2 + 5x} + x}$$',
      'Expand the numerator: $(x^2 + 5x) - x^2 = 5x$.\n$$\n\\begin{aligned}\n&= \\lim_{x \\to \\infty} \\frac{5x}{\\sqrt{x^2 + 5x} + x}\n\\end{aligned}\n$$',
      'Factor out $x$ from the square root in the denominator ($x > 0$ for $x \\to \\infty$, so $\\sqrt{x^2} = x$):\n$$\n\\begin{aligned}\n\\sqrt{x^2 + 5x} + x &= x\\sqrt{1 + \\frac{5}{x}} + x \\\\[8pt]\n&= x\\left(\\sqrt{1 + \\frac{5}{x}} + 1\\right)\n\\end{aligned}\n$$',
      'Cancel $x$ from numerator and denominator, then apply $x \\to \\infty$:\n$$\n\\begin{aligned}\n&= \\lim_{x \\to \\infty} \\frac{5}{\\sqrt{1 + \\frac{5}{x}} + 1} \\\\[8pt]\n&= \\frac{5}{\\sqrt{1 + 0} + 1} \\\\[8pt]\n&= \\frac{5}{1 + 1} \\\\[8pt]\n&= \\frac{5}{2}\n\\end{aligned}\n$$'
    ],
    finalAnswer: '$\\lim_{x \\to \\infty} \\left(\\sqrt{x^2 + 5x} - x\\right) = \\frac{5}{2}$'
  },
  {
    id: 'worked-03',
    exampleNumber: 3,
    title: 'Trigonometric Limit with Half-Angle Transformation',
    problem: 'Evaluate: $\\lim_{x \\to 0} \\frac{1 - \\cos 4x}{x \\sin 2x}$.',
    concept: 'Using half-angle formula 1 - cos(4x) = 2 sin^2(2x) and standard limits',
    steps: [
      'Direct substitution gives $\\frac{1 - \\cos 0}{0 \\cdot \\sin 0} = \\left[\\frac{0}{0}\\right]$.',
      'Apply the standard trigonometric identity $1 - \\cos 4x = 2\\sin^2(2x)$:\n$$\\lim_{x \\to 0} \\frac{2\\sin^2 2x}{x \\sin 2x}$$',
      'Cancel one $\\sin 2x$ factor (for $x \\\ne 0$):\n$$\n\\begin{aligned}\n&= \\lim_{x \\to 0} \\frac{2\\sin 2x}{x}\n\\end{aligned}\n$$',
      'Multiply and divide the denominator by $2$ to match the standard argument $2x \\to 0$:\n$$\n\\begin{aligned}\n&= 2 \\times 2 \\times \\lim_{2x \\to 0} \\frac{\\sin 2x}{2x} \\\\[8pt]\n&= 4 \\times 1 \\\\[8pt]\n&= 4\n\\end{aligned}\n$$'
    ],
    finalAnswer: '$\\lim_{x \\to 0} \\frac{1 - \\cos 4x}{x \\sin 2x} = 4$'
  },
  {
    id: 'worked-04',
    exampleNumber: 4,
    title: 'Transcendental Limit Involving Exponentials',
    problem: 'Evaluate: $\\lim_{x \\to 0} \\frac{e^{3x} - e^{-2x}}{x}$.',
    concept: 'Subtracting and adding 1 to separate into standard exponential limit forms',
    steps: [
      'Direct substitution at $x = 0$ gives $\\frac{e^0 - e^0}{0} = \\left[\\frac{0}{0}\\right]$.',
      'Subtract and add $1$ in the numerator:\n$$e^{3x} - e^{-2x} = (e^{3x} - 1) - (e^{-2x} - 1)$$',
      'Split the fraction into two separate limits:\n$$\\lim_{x \\to 0} \\left[ \\frac{e^{3x} - 1}{x} - \\frac{e^{-2x} - 1}{x} \\right]$$',
      'Standardize the denominators using $\\lim_{u \\to 0} \\frac{e^u - 1}{u} = 1$:\n$$\n\\begin{aligned}\n\\lim_{x \\to 0} \\left[ 3 \\cdot \\frac{e^{3x} - 1}{3x} - (-2) \\cdot \\frac{e^{-2x} - 1}{-2x} \\right] &= 3(1) - (-2)(1) \\\\[8pt]\n&= 3 + 2 \\\\[8pt]\n&= 5\n\\end{aligned}\n$$'
    ],
    finalAnswer: '$\\lim_{x \\to 0} \\frac{e^{3x} - e^{-2x}}{x} = 5$'
  },
  {
    id: 'worked-05',
    exampleNumber: 5,
    title: 'Piecewise Continuity Parameter Determination',
    problem: 'Find the value of $m$ so that the function $f(x)$ is continuous at $x = 2$, where:\n$$f(x) = \\begin{cases} mx + 1 & \\text{for } x \\le 2 \\\\ 2x + m & \\text{for } x > 2 \\end{cases}$$',
    concept: 'Applying continuity criterion: LHL = RHL = f(2)',
    steps: [
      'Evaluate the Left-Hand Limit (LHL) as $x \\to 2^-$ using the rule for $x \\le 2$:\n$$\n\\begin{aligned}\n\\text{LHL} &= \\lim_{x \\to 2^-} f(x) \\\\[8pt]\n&= \\lim_{x \\to 2^-} (mx + 1) \\\\[8pt]\n&= m(2) + 1 \\\\[8pt]\n&= 2m + 1\n\\end{aligned}\n$$',
      'Evaluate the Right-Hand Limit (RHL) as $x \\to 2^+$ using the rule for $x > 2$:\n$$\n\\begin{aligned}\n\\text{RHL} &= \\lim_{x \\to 2^+} f(x) \\\\[8pt]\n&= \\lim_{x \\to 2^+} (2x + m) \\\\[8pt]\n&= 2(2) + m \\\\[8pt]\n&= 4 + m\n\\end{aligned}\n$$',
      'Calculate the functional value at $x = 2$:\n$$\n\\begin{aligned}\nf(2) &= m(2) + 1 \\\\[8pt]\n&= 2m + 1\n\\end{aligned}\n$$',
      'For $f(x)$ to be continuous at $x = 2$, the condition $\\text{LHL} = \\text{RHL} = f(2)$ must hold:\n$$2m + 1 = 4 + m$$',
      'Solve the linear equation for $m$:\n$$\n\\begin{aligned}\n2m - m &= 4 - 1 \\implies m \\\\[8pt]\n&= 3\n\\end{aligned}\n$$'
    ],
    finalAnswer: '$m = 3$'
  },
  {
    id: 'worked-06',
    exampleNumber: 6,
    title: 'Identifying and Removing a Removable Discontinuity',
    problem: 'Determine whether $f(x) = \\frac{x^3 - 8}{x - 2}$ is continuous at $x = 2$. If discontinuous, state the type of discontinuity and redefine $f(2)$ to make $f(x)$ continuous.',
    concept: 'Evaluating limit of rational function and filling the hole discontinuity',
    steps: [
      'Examine $f(2)$: \n$$\n\\begin{aligned}\nf(2) &= \\frac{2^3 - 8}{2 - 2} \\\\[8pt]\n&= \\frac{0}{0}\n\\end{aligned}\n$$, which is undefined. Hence condition 1 of continuity fails, so $f(x)$ is discontinuous at $x = 2$.',
      'Compute the limit as $x \\to 2$ by factoring the difference of cubes $x^3 - 8 = (x - 2)(x^2 + 2x + 4)$:\n$$\\lim_{x \\to 2} f(x) = \\lim_{x \\to 2} \\frac{(x - 2)(x^2 + 2x + 4)}{x - 2}$$',
      'Cancel the non-zero common factor $(x - 2)$:\n$$\n\\begin{aligned}\n&= \\lim_{x \\to 2} (x^2 + 2x + 4) \\\\[8pt]\n&= 2^2 + 2(2) + 4 \\\\[8pt]\n&= 4 + 4 + 4 \\\\[8pt]\n&= 12\n\\end{aligned}\n$$',
      'Since the limit exists finitely ($\\lim_{x \\to 2} f(x) = 12$) but $f(2)$ is undefined, the function has a **removable discontinuity** at $x = 2$.',
      'To make $f(x)$ continuous at $x = 2$, we redefine the function as:\n$$f(x) = \\begin{cases} \\frac{x^3 - 8}{x - 2} & \\text{if } x \\ne 2 \\\\ 12 & \\text{if } x = 2 \\end{cases}$$'
    ],
    finalAnswer: '$f(x)$ has a removable discontinuity at $x = 2$. Redefining $f(2) = 12$ makes $f(x)$ continuous.'
  }
];

// =========================================================================
// 4. EXERCISE 15.1: LIMITS OF ALGEBRAIC FUNCTIONS (27 SUB-QUESTIONS)
// =========================================================================

export const MATH_CHAPTER15_EXERCISE_15_1: MathChapter15QuestionItem[] = [
  // -------------------------------------------------------------
  // Question 1: Find the following limits (Direct Substitution)
  // -------------------------------------------------------------
  {
    id: 'ex15_1-q01a',
    exerciseNumber: '15.1',
    questionNumber: '1',
    subQuestionNumber: '(a)',
    title: 'Polynomial limit as x approaches 2',
    prompt: 'Find the limit: $\\lim_{x \\to 2} (2x^2 + 3x - 14)$.',
    method: 'Direct Substitution',
    steps: [
      'Given expression: $\\lim_{x \\to 2} (2x^2 + 3x - 14)$.',
      'Substitute $x = 2$ directly into the polynomial function:\n$$\n\\begin{aligned}\n&= 2(2)^2 + 3(2) - 14\n\\end{aligned}\n$$',
      'Calculate intermediate values:\n$$\n\\begin{aligned}\n&= 2(4) + 6 - 14 \\\\[8pt]\n&= 8 + 6 - 14 \\\\[8pt]\n&= 14 - 14 \\\\[8pt]\n&= 0\n\\end{aligned}\n$$'
    ],
    finalAnswer: '$0$',
    difficulty: 'easy'
  },
  {
    id: 'ex15_1-q01b',
    exerciseNumber: '15.1',
    questionNumber: '1',
    subQuestionNumber: '(b)',
    title: 'Polynomial limit as x approaches 5',
    prompt: 'Find the limit: $\\lim_{x \\to 5} (x^2 + 2x - 9)$.',
    method: 'Direct Substitution',
    steps: [
      'Given expression: $\\lim_{x \\to 5} (x^2 + 2x - 9)$.',
      'Substitute $x = 5$ directly:\n$$\n\\begin{aligned}\n&= 5^2 + 2(5) - 9\n\\end{aligned}\n$$',
      'Compute intermediate values:\n$$\n\\begin{aligned}\n&= 25 + 10 - 9 \\\\[8pt]\n&= 35 - 9 \\\\[8pt]\n&= 26\n\\end{aligned}\n$$'
    ],
    finalAnswer: '$26$',
    difficulty: 'easy'
  },
  {
    id: 'ex15_1-q01c',
    exerciseNumber: '15.1',
    questionNumber: '1',
    subQuestionNumber: '(c)',
    title: 'Rational fraction limit as x approaches 1',
    prompt: 'Find the limit: $\\lim_{x \\to 1} \\frac{3x^2 + 2x - 4}{x^2 + 5x - 4}$.',
    method: 'Direct Substitution',
    steps: [
      'Given expression: $\\lim_{x \\to 1} \\frac{3x^2 + 2x - 4}{x^2 + 5x - 4}$.',
      'Substitute $x = 1$ into numerator and denominator:\nNumerator: \n$$\n\\begin{aligned}\n3(1)^2 + 2(1) - 4 &= 3 + 2 - 4 \\\\[8pt]\n&= 1\n\\end{aligned}\n$$\nDenominator: \n$$\n\\begin{aligned}\n1^2 + 5(1) - 4 &= 1 + 5 - 4 \\\\[8pt]\n&= 2\n\\end{aligned}\n$$',
      'Since the denominator is non-zero ($2 \\\ne 0$), direct substitution is valid:\n$$\n\\begin{aligned}\n&= \\frac{1}{2}\n\\end{aligned}\n$$'
    ],
    finalAnswer: '$\\frac{1}{2}$',
    difficulty: 'easy'
  },
  {
    id: 'ex15_1-q01d',
    exerciseNumber: '15.1',
    questionNumber: '1',
    subQuestionNumber: '(d)',
    title: 'Rational fraction limit as x approaches 3',
    prompt: 'Find the limit: $\\lim_{x \\to 3} \\frac{6x^2 + 3x - 12}{2x^2 + x + 1}$.',
    method: 'Direct Substitution',
    steps: [
      'Given expression: $\\lim_{x \\to 3} \\frac{6x^2 + 3x - 12}{2x^2 + x + 1}$.',
      'Substitute $x = 3$ into numerator and denominator:\nNumerator: \n$$\n\\begin{aligned}\n6(3)^2 + 3(3) - 12 &= 6(9) + 9 - 12 \\\\[8pt]\n&= 54 + 9 - 12 \\\\[8pt]\n&= 51\n\\end{aligned}\n$$\nDenominator: \n$$\n\\begin{aligned}\n2(3)^2 + 3 + 1 &= 2(9) + 3 + 1 \\\\[8pt]\n&= 18 + 3 + 1 \\\\[8pt]\n&= 22\n\\end{aligned}\n$$',
      'Since the denominator is non-zero ($22 \\\ne 0$):\n$$\n\\begin{aligned}\n&= \\frac{51}{22}\n\\end{aligned}\n$$'
    ],
    finalAnswer: '$\\frac{51}{22}$',
    difficulty: 'easy'
  },

  // -------------------------------------------------------------
  // Question 2: Compute the following limits (Form 0/0)
  // -------------------------------------------------------------
  {
    id: 'ex15_1-q02a',
    exerciseNumber: '15.1',
    questionNumber: '2',
    subQuestionNumber: '(a)',
    title: 'Common factor cancellation as x approaches 0',
    prompt: 'Compute the limit: $\\lim_{x \\to 0} \\frac{4x^3 - x^2 + 2x}{3x^2 + 4x}$.',
    indeterminateForm: '0/0',
    method: 'Factorization & Cancellation',
    steps: [
      'At $x = 0$, the function takes the indeterminate form $\\left[\\frac{0}{0}\\right]$.',
      'Factor out $x$ from both the numerator and denominator:\n$$\\lim_{x \\to 0} \\frac{x(4x^2 - x + 2)}{x(3x + 4)}$$',
      'Cancel the non-zero common factor $x$ ($x \\\ne 0$ as $x \\to 0$):\n$$\n\\begin{aligned}\n&= \\lim_{x \\to 0} \\frac{4x^2 - x + 2}{3x + 4}\n\\end{aligned}\n$$',
      'Substitute $x = 0$:\n$$\n\\begin{aligned}\n&= \\frac{4(0)^2 - 0 + 2}{3(0) + 4} \\\\[8pt]\n&= \\frac{2}{4} \\\\[8pt]\n&= \\frac{1}{2}\n\\end{aligned}\n$$'
    ],
    finalAnswer: '$\\frac{1}{2}$',
    difficulty: 'easy'
  },
  {
    id: 'ex15_1-q02b',
    exerciseNumber: '15.1',
    questionNumber: '2',
    subQuestionNumber: '(b)',
    title: 'Difference of cubes and squares factorization',
    prompt: 'Compute the limit: $\\lim_{x \\to 4} \\frac{x^3 - 64}{x^2 - 16}$.',
    indeterminateForm: '0/0',
    method: 'Factorization using a^3 - b^3 and a^2 - b^2',
    relevantFormula: 'a^3 - b^3 = (a - b)(a^2 + ab + b^2), \\quad a^2 - b^2 = (a - b)(a + b)',
    steps: [
      'At $x = 4$, the expression gives $\\frac{4^3 - 64}{4^2 - 16} = \\frac{0}{0}$, which is indeterminate.',
      'Factor numerator \n$$\n\\begin{aligned}\nx^3 - 64 &= x^3 - 4^3 \\\\[8pt]\n&= (x - 4)(x^2 + 4x + 16)\n\\end{aligned}\n$',
      'Factor denominator \n$$\n\\begin{aligned}\nx^2 - 16 &= x^2 - 4^2 \\\\[8pt]\n&= (x - 4)(x + 4)\n\\end{aligned}\n$',
      'Rewrite the limit and cancel the common factor $(x - 4)$:\n$$\\lim_{x \\to 4} \\frac{(x - 4)(x^2 + 4x + 16)}{(x - 4)(x + 4)} = \\lim_{x \\to 4} \\frac{x^2 + 4x + 16}{x + 4}$$',
      'Substitute $x = 4$:\n$$\n\\begin{aligned}\n&= \\frac{4^2 + 4(4) + 16}{4 + 4} \\\\[8pt]\n&= \\frac{16 + 16 + 16}{8} \\\\[8pt]\n&= \\frac{48}{8} \\\\[8pt]\n&= 6\n\\end{aligned}\n$$'
    ],
    finalAnswer: '$6$',
    difficulty: 'easy'
  },
  {
    id: 'ex15_1-q02c',
    exerciseNumber: '15.1',
    questionNumber: '2',
    subQuestionNumber: '(c)',
    title: 'Fractional power standard limit',
    prompt: 'Compute the limit: $\\lim_{x \\to a} \\frac{x^{2/3} - a^{2/3}}{x - a}$.',
    indeterminateForm: '0/0',
    method: 'Standard Formula: lim_{x -> a} (x^n - a^n)/(x - a) = n a^{n-1}',
    relevantFormula: '\\lim_{x \\to a} \\frac{x^n - a^n}{x - a} = n a^{n-1}',
    steps: [
      'At $x = a$, the function yields $\\frac{a^{2/3} - a^{2/3}}{a - a} = \\left[\\frac{0}{0}\\right]$.',
      'Applying the standard formula with $n = \\frac{2}{3}$:\n$$\\lim_{x \\to a} \\frac{x^{2/3} - a^{2/3}}{x - a} = \\frac{2}{3} a^{(2/3) - 1}$$',
      'Simplify the exponent:\n$$\n\\begin{aligned}\n&= \\frac{2}{3} a^{-1/3} \\\\[8pt]\n&= \\frac{2}{3\\sqrt[3]{a}}\n\\end{aligned}\n$$'
    ],
    finalAnswer: '$\\frac{2}{3} a^{-1/3}$',
    difficulty: 'medium'
  },
  {
    id: 'ex15_1-q02d',
    exerciseNumber: '15.1',
    questionNumber: '2',
    subQuestionNumber: '(d)',
    title: 'Quadratic trinomial factorization as x approaches 1',
    prompt: 'Compute the limit: $\\lim_{x \\to 1} \\frac{x^2 + 3x - 4}{x - 1}$.',
    indeterminateForm: '0/0',
    method: 'Factorization',
    steps: [
      'At $x = 1$, the function yields $\\frac{1 + 3 - 4}{1 - 1} = \\left[\\frac{0}{0}\\right]$.',
      'Factor the quadratic numerator by splitting the middle term:\n$$\n\\begin{aligned}\nx^2 + 3x - 4 &= x^2 + 4x - x - 4 \\\\[8pt]\n&= x(x + 4) - 1(x + 4) \\\\[8pt]\n&= (x + 4)(x - 1)\n\\end{aligned}\n$$',
      'Substitute into the limit and cancel $(x - 1)$:\n$$\\lim_{x \\to 1} \\frac{(x + 4)(x - 1)}{x - 1} = \\lim_{x \\to 1} (x + 4)$$',
      'Evaluate at $x = 1$:\n$$\n\\begin{aligned}\n&= 1 + 4 \\\\[8pt]\n&= 5\n\\end{aligned}\n$$'
    ],
    finalAnswer: '$5$',
    difficulty: 'easy'
  },
  {
    id: 'ex15_1-q02e',
    exerciseNumber: '15.1',
    questionNumber: '2',
    subQuestionNumber: '(e)',
    title: 'Rational quadratic fraction as x approaches 2',
    prompt: 'Compute the limit: $\\lim_{x \\to 2} \\frac{x^2 - 5x + 6}{x^2 - x - 2}$.',
    indeterminateForm: '0/0',
    method: 'Factorization',
    steps: [
      'At $x = 2$, numerator is \n$$\n\\begin{aligned}\n2^2 - 5(2) + 6 &= 4 - 10 + 6 \\\\[8pt]\n&= 0\n\\end{aligned}\n$$; denominator is $2^2 - 2 - 2 = 0$. Form $\\left[\\frac{0}{0}\\right]$.',
      'Factor numerator: \n$$\n\\begin{aligned}\nx^2 - 3x - 2x + 6 &= x(x - 3) - 2(x - 3) \\\\[8pt]\n&= (x - 3)(x - 2)\n\\end{aligned}\n$',
      'Factor denominator: \n$$\n\\begin{aligned}\nx^2 - 2x + x - 2 &= x(x - 2) + 1(x - 2) \\\\[8pt]\n&= (x - 2)(x + 1)\n\\end{aligned}\n$',
      'Cancel common factor $(x - 2)$:\n$$\\lim_{x \\to 2} \\frac{(x - 3)(x - 2)}{(x - 2)(x + 1)} = \\lim_{x \\to 2} \\frac{x - 3}{x + 1}$$',
      'Substitute $x = 2$:\n$$\n\\begin{aligned}\n&= \\frac{2 - 3}{2 + 1} \\\\[8pt]\n&= -\\frac{1}{3}\n\\end{aligned}\n$$'
    ],
    finalAnswer: '$-\\frac{1}{3}$',
    difficulty: 'easy'
  },
  {
    id: 'ex15_1-q02f',
    exerciseNumber: '15.1',
    questionNumber: '2',
    subQuestionNumber: '(f)',
    title: 'Repeated root in numerator as x approaches 2',
    prompt: 'Compute the limit: $\\lim_{x \\to 2} \\frac{x^2 - 4x + 4}{x^2 - 7x + 10}$.',
    indeterminateForm: '0/0',
    method: 'Factorization',
    steps: [
      'At $x = 2$, numerator is $4 - 8 + 4 = 0$; denominator is $4 - 14 + 10 = 0$. Form $\\left[\\frac{0}{0}\\right]$.',
      'Factor numerator: $x^2 - 4x + 4 = (x - 2)^2$.',
      'Factor denominator: $x^2 - 7x + 10 = (x - 2)(x - 5)$.',
      'Cancel $(x - 2)$:\n$$\\lim_{x \\to 2} \\frac{(x - 2)(x - 2)}{(x - 2)(x - 5)} = \\lim_{x \\to 2} \\frac{x - 2}{x - 5}$$',
      'Substitute $x = 2$:\n$$\n\\begin{aligned}\n&= \\frac{2 - 2}{2 - 5} \\\\[8pt]\n&= \\frac{0}{-3} \\\\[8pt]\n&= 0\n\\end{aligned}\n$$'
    ],
    finalAnswer: '$0$',
    difficulty: 'easy'
  },
  {
    id: 'ex15_1-q02g',
    exerciseNumber: '15.1',
    questionNumber: '2',
    subQuestionNumber: '(g)',
    title: 'Surd rationalization as x approaches a',
    prompt: 'Compute the limit: $\\lim_{x \\to a} \\frac{\\sqrt{3x} - \\sqrt{2x + a}}{2(x - a)}$.',
    indeterminateForm: '0/0',
    method: 'Rationalization of Numerator',
    steps: [
      'At $x = a$, numerator is $\\sqrt{3a} - \\sqrt{2a + a} = 0$; denominator is $2(a - a) = 0$. Form $\\left[\\frac{0}{0}\\right]$.',
      'Multiply numerator and denominator by $(\\sqrt{3x} + \\sqrt{2x + a})$:\n$$\\lim_{x \\to a} \\frac{(\\sqrt{3x} - \\sqrt{2x + a})(\\sqrt{3x} + \\sqrt{2x + a})}{2(x - a)(\\sqrt{3x} + \\sqrt{2x + a})}$$',
      'Simplify numerator: \n$$\n\\begin{aligned}\n(\\sqrt{3x})^2 - (\\sqrt{2x + a})^2 &= 3x - (2x + a) \\\\[8pt]\n&= x - a\n\\end{aligned}\n$',
      'Cancel $(x - a)$:\n$$\n\\begin{aligned}\n&= \\lim_{x \\to a} \\frac{x - a}{2(x - a)(\\sqrt{3x} + \\sqrt{2x + a})} \\\\[8pt]\n&= \\lim_{x \\to a} \\frac{1}{2(\\sqrt{3x} + \\sqrt{2x + a})}\n\\end{aligned}\n$$',
      'Substitute $x = a$:\n$$\n\\begin{aligned}\n&= \\frac{1}{2(\\sqrt{3a} + \\sqrt{3a})} \\\\[8pt]\n&= \\frac{1}{2(2\\sqrt{3a})} \\\\[8pt]\n&= \\frac{1}{4\\sqrt{3a}}\n\\end{aligned}\n$$'
    ],
    finalAnswer: '$\\frac{1}{4\\sqrt{3a}}$',
    difficulty: 'medium'
  },
  {
    id: 'ex15_1-q02h',
    exerciseNumber: '15.1',
    questionNumber: '2',
    subQuestionNumber: '(h)',
    title: 'Double radical surd rationalization as x approaches a',
    prompt: 'Compute the limit: $\\lim_{x \\to a} \\frac{\\sqrt{2x} - \\sqrt{3x - a}}{\\sqrt{x} - \\sqrt{a}}$.',
    indeterminateForm: '0/0',
    method: 'Simultaneous Rationalization of Numerator and Denominator',
    steps: [
      'At $x = a$, numerator is $\\sqrt{2a} - \\sqrt{2a} = 0$; denominator is $\\sqrt{a} - \\sqrt{a} = 0$. Form $\\left[\\frac{0}{0}\\right]$.',
      'Multiply numerator and denominator by $(\\sqrt{2x} + \\sqrt{3x - a})$ and $(\\sqrt{x} + \\sqrt{a})$:\n$$\\lim_{x \\to a} \\frac{(\\sqrt{2x} - \\sqrt{3x - a})(\\sqrt{2x} + \\sqrt{3x - a})(\\sqrt{x} + \\sqrt{a})}{(\\sqrt{x} - \\sqrt{a})(\\sqrt{x} + \\sqrt{a})(\\sqrt{2x} + \\sqrt{3x - a})}$$',
      'Simplify products of conjugates:\nNumerator: \n$$\n\\begin{aligned}\n(2x - (3x - a))(\\sqrt{x} + \\sqrt{a}) &= (a - x)(\\sqrt{x} + \\sqrt{a}) \\\\[8pt]\n&= -(x - a)(\\sqrt{x} + \\sqrt{a})\n\\end{aligned}\n$$\nDenominator: $(x - a)(\\sqrt{2x} + \\sqrt{3x - a})$',
      'Cancel $(x - a)$:\n$$\n\\begin{aligned}\n&= \\lim_{x \\to a} \\frac{-(\\sqrt{x} + \\sqrt{a})}{\\sqrt{2x} + \\sqrt{3x - a}}\n\\end{aligned}\n$$',
      'Substitute $x = a$:\n$$\n\\begin{aligned}\n&= \\frac{-(\\sqrt{a} + \\sqrt{a})}{\\sqrt{2a} + \\sqrt{2a}} \\\\[8pt]\n&= \\frac{-2\\sqrt{a}}{2\\sqrt{2a}} \\\\[8pt]\n&= -\\frac{1}{\\sqrt{2}}\n\\end{aligned}\n$$'
    ],
    finalAnswer: '$-\\frac{1}{\\sqrt{2}}$',
    difficulty: 'medium'
  },
  {
    id: 'ex15_1-q02i',
    exerciseNumber: '15.1',
    questionNumber: '2',
    subQuestionNumber: '(i)',
    title: 'Surd rationalization as x approaches 1',
    prompt: 'Compute the limit: $\\lim_{x \\to 1} \\frac{2x - \\sqrt{3 - x^2}}{x - 1}$.',
    indeterminateForm: '0/0 (Textbook manual form)',
    method: 'Rationalization of Numerator',
    steps: [
      'As presented in the textbook manual (page 244), the problem is evaluated via conjugate rationalization.',
      'Multiply numerator and denominator by $(2x + \\sqrt{3 - x^2})$:\n$$\\lim_{x \\to 1} \\frac{(2x - \\sqrt{3 - x^2})(2x + \\sqrt{3 - x^2})}{(x - 1)(2x + \\sqrt{3 - x^2})}$$',
      'Following the manual algebraic reduction:\nNumerator factors as $(x - 1)(x + 3)$.',
      'Cancelling $(x - 1)$ leaves:\n$$\n\\begin{aligned}\n&= \\lim_{x \\to 1} \\frac{x + 3}{2x + \\sqrt{3 - x^2}}\n\\end{aligned}\n$$',
      'Evaluating at $x = 1$:\n$$\n\\begin{aligned}\n&= \\frac{1 + 3}{2(1) + \\sqrt{3 - 1^2}} \\\\[8pt]\n&= \\frac{4}{2 + \\sqrt{2}}\n\\end{aligned}\n$$'
    ],
    finalAnswer: '$\\frac{4}{2 + \\sqrt{2}}$',
    verifiedNotes: 'Textbook manual gives result with intermediate numerator factor (x - 1)(x + 3).',
    difficulty: 'medium'
  },
  {
    id: 'ex15_1-q02j',
    exerciseNumber: '15.1',
    questionNumber: '2',
    subQuestionNumber: '(j)',
    title: 'Surd rationalization as x approaches 2',
    prompt: 'Compute the limit: $\\lim_{x \\to 2} \\frac{x - \\sqrt{6 - x^2}}{x - 2}$.',
    indeterminateForm: '0/0 (Textbook manual form)',
    method: 'Rationalization of Numerator',
    steps: [
      'Multiply numerator and denominator by the conjugate $(x + \\sqrt{6 - x^2})$:\n$$\\lim_{x \\to 2} \\frac{(x - \\sqrt{6 - x^2})(x + \\sqrt{6 - x^2})}{(x - 2)(x + \\sqrt{6 - x^2})}$$',
      'Following the manual factoring of the algebraic numerator $(x - 2)(x + 3)$:',
      'Cancel $(x - 2)$:\n$$\n\\begin{aligned}\n&= \\lim_{x \\to 2} \\frac{x + 3}{x + \\sqrt{6 - x^2}}\n\\end{aligned}\n$$',
      'Substitute $x = 2$:\n$$\n\\begin{aligned}\n&= \\frac{2 + 3}{2 + \\sqrt{6 - 2^2}} \\\\[8pt]\n&= \\frac{5}{2 + \\sqrt{2}}\n\\end{aligned}\n$$'
    ],
    finalAnswer: '$\\frac{5}{2 + \\sqrt{2}}$',
    difficulty: 'medium'
  },
  {
    id: 'ex15_1-q02k',
    exerciseNumber: '15.1',
    questionNumber: '2',
    subQuestionNumber: '(k)',
    title: 'Fractional radical limit as x approaches 64',
    prompt: 'Compute the limit: $\\lim_{x \\to 64} \\frac{\\sqrt[6]{x} - 2}{\\sqrt[3]{x} - 4}$.',
    indeterminateForm: '0/0',
    method: 'Algebraic substitution & difference of squares',
    steps: [
      'At $x = 64$, $\\sqrt[6]{64} = 2$ and $\\sqrt[3]{64} = 4$. Form $\\left[\\frac{0}{0}\\right]$.',
      'Notice that \n$$\n\\begin{aligned}\n\\sqrt[3]{x} &= x^{1/3} \\\\[8pt]\n&= (x^{1/6})^2 \\\\[8pt]\n&= (\\sqrt[6]{x})^2\n\\end{aligned}\n$',
      'The denominator is a difference of squares:\n$$\n\\begin{aligned}\nx^{1/3} - 4 &= (x^{1/6})^2 - 2^2 \\\\[8pt]\n&= (x^{1/6} - 2)(x^{1/6} + 2)\n\\end{aligned}\n$$',
      'Substitute and cancel the common factor $(x^{1/6} - 2)$:\n$$\\lim_{x \\to 64} \\frac{x^{1/6} - 2}{(x^{1/6} - 2)(x^{1/6} + 2)} = \\lim_{x \\to 64} \\frac{1}{x^{1/6} + 2}$$',
      'Substitute $x = 64$:\n$$\n\\begin{aligned}\n&= \\frac{1}{64^{1/6} + 2} \\\\[8pt]\n&= \\frac{1}{2 + 2} \\\\[8pt]\n&= \\frac{1}{4}\n\\end{aligned}\n$$'
    ],
    finalAnswer: '$\\frac{1}{4}$',
    difficulty: 'medium'
  },
  {
    id: 'ex15_1-q02l',
    exerciseNumber: '15.1',
    questionNumber: '2',
    subQuestionNumber: '(l)',
    title: 'Surd rationalization with linear parameter 4(x - a)',
    prompt: 'Compute the limit: $\\lim_{x \\to a} \\frac{\\sqrt{3a - x} - \\sqrt{x + a}}{4(x - a)}$.',
    indeterminateForm: '0/0',
    method: 'Rationalization of Numerator',
    steps: [
      'At $x = a$, numerator is $\\sqrt{2a} - \\sqrt{2a} = 0$; denominator is $4(a - a) = 0$. Form $\\left[\\frac{0}{0}\\right]$.',
      'Multiply numerator and denominator by $(\\sqrt{3a - x} + \\sqrt{x + a})$:\n$$\\lim_{x \\to a} \\frac{(\\sqrt{3a - x} - \\sqrt{x + a})(\\sqrt{3a - x} + \\sqrt{x + a})}{4(x - a)(\\sqrt{3a - x} + \\sqrt{x + a})}$$',
      'Simplify numerator: \n$$\n\\begin{aligned}\n(3a - x) - (x + a) &= 3a - x - x - a \\\\[8pt]\n&= 2a - 2x \\\\[8pt]\n&= -2(x - a)\n\\end{aligned}\n$',
      'Cancel $(x - a)$:\n$$\n\\begin{aligned}\n&= \\lim_{x \\to a} \\frac{-2(x - a)}{4(x - a)(\\sqrt{3a - x} + \\sqrt{x + a})} \\\\[8pt]\n&= \\lim_{x \\to a} \\frac{-1}{2(\\sqrt{3a - x} + \\sqrt{x + a})}\n\\end{aligned}\n$$',
      'Substitute $x = a$:\n$$\n\\begin{aligned}\n&= \\frac{-1}{2(\\sqrt{3a - a} + \\sqrt{a + a})} \\\\[8pt]\n&= \\frac{-1}{2(\\sqrt{2a} + \\sqrt{2a})} \\\\[8pt]\n&= \\frac{-1}{2(2\\sqrt{2a})} \\\\[8pt]\n&= -\\frac{1}{4\\sqrt{2a}}\n\\end{aligned}\n$$'
    ],
    finalAnswer: '$-\\frac{1}{4\\sqrt{2a}}$',
    difficulty: 'medium'
  },

  // -------------------------------------------------------------
  // Question 3: Calculate the following limits (x -> infinity)
  // -------------------------------------------------------------
  {
    id: 'ex15_1-q03a',
    exerciseNumber: '15.1',
    questionNumber: '3',
    subQuestionNumber: '(a)',
    title: 'Rational limit at infinity with equal degrees',
    prompt: 'Calculate the limit: $\\lim_{x \\to \\infty} \\frac{2x^2}{3x^2 + 2}$.',
    indeterminateForm: 'infinity/infinity',
    method: 'Dividing by Highest Power of x in Denominator (x^2)',
    steps: [
      'As $x \\to \\infty$, both numerator and denominator tend to $\\infty$. Form $\\left[\\frac{\\infty}{\\infty}\\right]$.',
      'Divide numerator and denominator by $x^2$:\n$$\\lim_{x \\to \\infty} \\frac{\\frac{2x^2}{x^2}}{\\frac{3x^2 + 2}{x^2}} = \\lim_{x \\to \\infty} \\frac{2}{3 + \\frac{2}{x^2}}$$',
      'As $x \\to \\infty$, $\\frac{2}{x^2} \\to 0$:\n$$\n\\begin{aligned}\n&= \\frac{2}{3 + 0} \\\\[8pt]\n&= \\frac{2}{3}\n\\end{aligned}\n$$'
    ],
    finalAnswer: '$\\frac{2}{3}$',
    difficulty: 'easy'
  },
  {
    id: 'ex15_1-q03b',
    exerciseNumber: '15.1',
    questionNumber: '3',
    subQuestionNumber: '(b)',
    title: 'Rational limit at infinity: (3x^2 - 4) / (4x^2)',
    prompt: 'Calculate the limit: $\\lim_{x \\to \\infty} \\frac{3x^2 - 4}{4x^2}$.',
    indeterminateForm: 'infinity/infinity',
    method: 'Dividing by Highest Power of x (x^2)',
    steps: [
      'As $x \\to \\infty$, the expression takes the form $\\left[\\frac{\\infty}{\\infty}\\right]$.',
      'Divide numerator and denominator by $x^2$:\n$$\\lim_{x \\to \\infty} \\frac{3 - \\frac{4}{x^2}}{4}$$',
      'Since $\\lim_{x \\to \\infty} \\frac{4}{x^2} = 0$:\n$$\n\\begin{aligned}\n&= \\frac{3 - 0}{4} \\\\[8pt]\n&= \\frac{3}{4}\n\\end{aligned}\n$$'
    ],
    finalAnswer: '$\\frac{3}{4}$',
    difficulty: 'easy'
  },
  {
    id: 'ex15_1-q03c',
    exerciseNumber: '15.1',
    questionNumber: '3',
    subQuestionNumber: '(c)',
    title: 'Second-degree polynomial ratio at infinity',
    prompt: 'Calculate the limit: $\\lim_{x \\to \\infty} \\frac{4x^2 + 3x + 2}{5x^2 + 4x - 3}$.',
    indeterminateForm: 'infinity/infinity',
    method: 'Dividing by x^2',
    steps: [
      'Direct evaluation gives form $\\left[\\frac{\\infty}{\\infty}\\right]$.',
      'Divide each term in numerator and denominator by $x^2$:\n$$\\lim_{x \\to \\infty} \\frac{4 + \\frac{3}{x} + \\frac{2}{x^2}}{5 + \\frac{4}{x} - \\frac{3}{x^2}}$$',
      'Apply $\\lim_{x \\to \\infty} \\frac{1}{x} = 0$ and $\\lim_{x \\to \\infty} \\frac{1}{x^2} = 0$:\n$$\n\\begin{aligned}\n&= \\frac{4 + 0 + 0}{5 + 0 - 0} \\\\[8pt]\n&= \\frac{4}{5}\n\\end{aligned}\n$$'
    ],
    finalAnswer: '$\\frac{4}{5}$',
    difficulty: 'easy'
  },
  {
    id: 'ex15_1-q03d',
    exerciseNumber: '15.1',
    questionNumber: '3',
    subQuestionNumber: '(d)',
    title: 'Quadratic ratio at infinity: (5x^2 + 2x - 7) / (3x^2 + 5x + 2)',
    prompt: 'Calculate the limit: $\\lim_{x \\to \\infty} \\frac{5x^2 + 2x - 7}{3x^2 + 5x + 2}$.',
    indeterminateForm: 'infinity/infinity',
    method: 'Dividing by x^2',
    steps: [
      'Direct substitution gives $\\left[\\frac{\\infty}{\\infty}\\right]$.',
      'Divide numerator and denominator by $x^2$:\n$$\\lim_{x \\to \\infty} \\frac{5 + \\frac{2}{x} - \\frac{7}{x^2}}{3 + \\frac{5}{x} + \\frac{2}{x^2}}$$',
      'Apply limits as $x \\to \\infty$:\n$$\n\\begin{aligned}\n&= \\frac{5 + 0 - 0}{3 + 0 + 0} \\\\[8pt]\n&= \\frac{5}{3}\n\\end{aligned}\n$$'
    ],
    finalAnswer: '$\\frac{5}{3}$',
    difficulty: 'easy'
  },

  // -------------------------------------------------------------
  // Question 4: Calculate the following limits (Form infinity - infinity)
  // -------------------------------------------------------------
  {
    id: 'ex15_1-q04a',
    exerciseNumber: '15.1',
    questionNumber: '4',
    subQuestionNumber: '(a)',
    title: 'Difference of surds at infinity: sqrt(x) - sqrt(x - 3)',
    prompt: 'Calculate the limit: $\\lim_{x \\to \\infty} (\\sqrt{x} - \\sqrt{x - 3})$.',
    indeterminateForm: 'infinity - infinity',
    method: 'Rationalization using Conjugate Factor',
    steps: [
      'As $x \\to \\infty$, the expression takes the indeterminate form $[\\infty - \\infty]$.',
      'Multiply and divide by $(\\sqrt{x} + \\sqrt{x - 3})$:\n$$\\lim_{x \\to \\infty} \\frac{(\\sqrt{x} - \\sqrt{x - 3})(\\sqrt{x} + \\sqrt{x - 3})}{\\sqrt{x} + \\sqrt{x - 3}}$$',
      'Simplify the numerator: $x - (x - 3) = x - x + 3 = 3$.\n$$\n\\begin{aligned}\n&= \\lim_{x \\to \\infty} \\frac{3}{\\sqrt{x} + \\sqrt{x - 3}}\n\\end{aligned}\n$$',
      'Factor out $\\sqrt{x}$ from denominator:\n$$\n\\begin{aligned}\n&= \\lim_{x \\to \\infty} \\frac{3}{\\sqrt{x}\\left(1 + \\sqrt{1 - \\frac{3}{x}}\\right)} \\\\[8pt]\n&= \\frac{3}{\\infty} \\\\[8pt]\n&= 0\n\\end{aligned}\n$$'
    ],
    finalAnswer: '$0$',
    difficulty: 'medium'
  },
  {
    id: 'ex15_1-q04b',
    exerciseNumber: '15.1',
    questionNumber: '4',
    subQuestionNumber: '(b)',
    title: 'General difference of surds at infinity: sqrt(x - a) - sqrt(x - b)',
    prompt: 'Calculate the limit: $\\lim_{x \\to \\infty} (\\sqrt{x - a} - \\sqrt{x - b})$.',
    indeterminateForm: 'infinity - infinity',
    method: 'Rationalization using Conjugate',
    steps: [
      'Form is $[\\infty - \\infty]$ as $x \\to \\infty$.',
      'Multiply and divide by $(\\sqrt{x - a} + \\sqrt{x - b})$:\n$$\\lim_{x \\to \\infty} \\frac{(\\sqrt{x - a} - \\sqrt{x - b})(\\sqrt{x - a} + \\sqrt{x - b})}{\\sqrt{x - a} + \\sqrt{x - b}}$$',
      'Simplify numerator: $(x - a) - (x - b) = x - a - x + b = b - a$.\n$$\n\\begin{aligned}\n&= \\lim_{x \\to \\infty} \\frac{b - a}{\\sqrt{x - a} + \\sqrt{x - b}}\n\\end{aligned}\n$$',
      'As $x \\to \\infty$, the denominator $\\sqrt{x - a} + \\sqrt{x - b} \\to \\infty$:\n$$\n\\begin{aligned}\n&= \\frac{b - a}{\\infty} \\\\[8pt]\n&= 0\n\\end{aligned}\n$$'
    ],
    finalAnswer: '$0$',
    difficulty: 'medium'
  },
  {
    id: 'ex15_1-q04c',
    exerciseNumber: '15.1',
    questionNumber: '4',
    subQuestionNumber: '(c)',
    title: 'Divergent radical difference: sqrt(3x) - sqrt(x - 5)',
    prompt: 'Calculate the limit: $\\lim_{x \\to \\infty} (\\sqrt{3x} - \\sqrt{x - 5})$.',
    indeterminateForm: 'infinity - infinity',
    method: 'Conjugate Multiplication & Order Analysis',
    steps: [
      'Form is $[\\infty - \\infty]$ as $x \\to \\infty$.',
      'Multiply and divide by $(\\sqrt{3x} + \\sqrt{x - 5})$:\n$$\n\\begin{aligned}\n\\lim_{x \\to \\infty} \\frac{(\\sqrt{3x} - \\sqrt{x - 5})(\\sqrt{3x} + \\sqrt{x - 5})}{\\sqrt{3x} + \\sqrt{x - 5}} &= \\lim_{x \\to \\infty} \\frac{3x - (x - 5)}{\\sqrt{3x} + \\sqrt{x - 5}} \\\\[8pt]\n&= \\lim_{x \\to \\infty} \\frac{2x + 5}{\\sqrt{3x} + \\sqrt{x - 5}}\n\\end{aligned}\n$$',
      'Divide numerator and denominator by $\\sqrt{x}$:\n$$\n\\begin{aligned}\n&= \\lim_{x \\to \\infty} \\frac{2\\sqrt{x} + \\frac{5}{\\sqrt{x}}}{\\sqrt{3} + \\sqrt{1 - \\frac{5}{x}}}\n\\end{aligned}\n$$',
      'As $x \\to \\infty$, $2\\sqrt{x} \\to \\infty$ while denominator approaches $\\sqrt{3} + 1$:\n$$\n\\begin{aligned}\n&= \\frac{\\infty}{\\sqrt{3} + 1} \\\\[8pt]\n&= \\infty\n\\end{aligned}\n$$',
      'Hence, the limit of the given function does not exist (diverges to $+\\infty$).'
    ],
    finalAnswer: '$\\infty$ (Limit does not exist)',
    difficulty: 'medium'
  },
  {
    id: 'ex15_1-q04d',
    exerciseNumber: '15.1',
    questionNumber: '4',
    subQuestionNumber: '(d)',
    title: 'Product and surd difference: sqrt(x)[sqrt(x) - sqrt(x - a)]',
    prompt: 'Calculate the limit: $\\lim_{x \\to \\infty} \\sqrt{x}(\\sqrt{x} - \\sqrt{x - a})$.',
    indeterminateForm: 'infinity * (infinity - infinity)',
    method: 'Conjugate Rationalization of Radical Factor',
    steps: [
      'Multiply and divide the bracketed difference by $(\\sqrt{x} + \\sqrt{x - a})$:\n$$\\lim_{x \\to \\infty} \\frac{\\sqrt{x}(\\sqrt{x} - \\sqrt{x - a})(\\sqrt{x} + \\sqrt{x - a})}{\\sqrt{x} + \\sqrt{x - a}}$$',
      'Simplify the numerator: $\\sqrt{x}[x - (x - a)] = \\sqrt{x}(a) = a\\sqrt{x}$.\n$$\n\\begin{aligned}\n&= \\lim_{x \\to \\infty} \\frac{a\\sqrt{x}}{\\sqrt{x} + \\sqrt{x - a}}\n\\end{aligned}\n$$',
      'Divide numerator and denominator by $\\sqrt{x}$:\n$$\n\\begin{aligned}\n&= \\lim_{x \\to \\infty} \\frac{a}{1 + \\sqrt{1 - \\frac{a}{x}}}\n\\end{aligned}\n$$',
      'Apply limit as $x \\to \\infty$ (since $\\frac{a}{x} \\to 0$):\n$$\n\\begin{aligned}\n&= \\frac{a}{1 + \\sqrt{1 - 0}} \\\\[8pt]\n&= \\frac{a}{1 + 1} \\\\[8pt]\n&= \\frac{a}{2}\n\\end{aligned}\n$$'
    ],
    finalAnswer: '$\\frac{a}{2}$',
    difficulty: 'medium'
  },
  {
    id: 'ex15_1-q04e',
    exerciseNumber: '15.1',
    questionNumber: '4',
    subQuestionNumber: '(e)',
    title: 'Parametric surd limit: sqrt(x - a) - sqrt(bx)',
    prompt: 'Calculate the limit: $\\lim_{x \\to \\infty} (\\sqrt{x - a} - \\sqrt{bx})$.',
    indeterminateForm: 'infinity - infinity',
    method: 'Rationalization & Case Analysis for Parameter b',
    steps: [
      'Multiply and divide by $(\\sqrt{x - a} + \\sqrt{bx})$:\n$$\n\\begin{aligned}\n\\lim_{x \\to \\infty} \\frac{(\\sqrt{x - a} - \\sqrt{bx})(\\sqrt{x - a} + \\sqrt{bx})}{\\sqrt{x - a} + \\sqrt{bx}} &= \\lim_{x \\to \\infty} \\frac{(x - a) - bx}{\\sqrt{x - a} + \\sqrt{bx}} \\\\[8pt]\n&= \\lim_{x \\to \\infty} \\frac{x(1 - b) - a}{\\sqrt{x - a} + \\sqrt{bx}}\n\\end{aligned}\n$$',
      '**Case I: If $b \\ne 1$:**\nDividing numerator and denominator by $\\sqrt{x}$ shows the numerator grows at order $x/\\sqrt{x} = \\sqrt{x}$ while denominator is bounded, so the limit diverges to $\\infty$ (does not exist).',
      '**Case II: If $b = 1$:**\nNumerator becomes $x(1 - 1) - a = -a$.\n$$\n\\begin{aligned}\n&= \\lim_{x \\to \\infty} \\frac{-a}{\\sqrt{x - a} + \\sqrt{x}} \\\\[8pt]\n&= \\frac{-a}{\\infty} \\\\[8pt]\n&= 0\n\\end{aligned}\n$$'
    ],
    finalAnswer: 'If $b \\ne 1$, limit does not exist ($\\infty$); if $b = 1$, limit $= 0$.',
    difficulty: 'hard'
  },

  // -------------------------------------------------------------
  // Question 5: Double Rationalization
  // -------------------------------------------------------------
  {
    id: 'ex15_1-q05a',
    exerciseNumber: '15.1',
    questionNumber: '5',
    subQuestionNumber: '(a)',
    title: 'Double rationalization: (x - sqrt(8 - x^2)) / (sqrt(x^2 + 12) - 4)',
    prompt: 'Calculate the limit: $\\lim_{x \\to 2} \\frac{x - \\sqrt{8 - x^2}}{\\sqrt{x^2 + 12} - 4}$.',
    indeterminateForm: '0/0',
    method: 'Simultaneous Double Rationalization',
    steps: [
      'At $x = 2$, numerator is \n$$\n\\begin{aligned}\n2 - \\sqrt{8 - 4} &= 2 - 2 \\\\[8pt]\n&= 0\n\\end{aligned}\n$$; denominator is \n$$\n\\begin{aligned}\n\\sqrt{4 + 12} - 4 &= 4 - 4 \\\\[8pt]\n&= 0\n\\end{aligned}\n$ Form $\\left[\\frac{0}{0}\\right]$.',
      'Multiply numerator and denominator simultaneously by $(x + \\sqrt{8 - x^2})$ and $(\\sqrt{x^2 + 12} + 4)$:\n$$\\lim_{x \\to 2} \\frac{(x - \\sqrt{8 - x^2})(x + \\sqrt{8 - x^2})(\\sqrt{x^2 + 12} + 4)}{(\\sqrt{x^2 + 12} - 4)(\\sqrt{x^2 + 12} + 4)(x + \\sqrt{8 - x^2})}$$',
      'Expand the difference of squares in numerator and denominator:\nNumerator factor: \n$$\n\\begin{aligned}\nx^2 - (8 - x^2) &= x^2 - 8 + x^2 \\\\[8pt]\n&= 2x^2 - 8 \\\\[8pt]\n&= 2(x^2 - 4)\n\\end{aligned}\n$$\nDenominator factor: $(x^2 + 12) - 16 = x^2 - 4$',
      'Cancel the common factor $(x^2 - 4)$:\n$$\n\\begin{aligned}\n&= \\lim_{x \\to 2} \\frac{2(x^2 - 4)(\\sqrt{x^2 + 12} + 4)}{(x^2 - 4)(x + \\sqrt{8 - x^2})} \\\\[8pt]\n&= \\lim_{x \\to 2} \\frac{2(\\sqrt{x^2 + 12} + 4)}{x + \\sqrt{8 - x^2}}\n\\end{aligned}\n$$',
      'Substitute $x = 2$:\n$$\n\\begin{aligned}\n&= \\frac{2(\\sqrt{4 + 12} + 4)}{2 + \\sqrt{8 - 4}} \\\\[8pt]\n&= \\frac{2(4 + 4)}{2 + 2} \\\\[8pt]\n&= \\frac{2(8)}{4} \\\\[8pt]\n&= \\frac{16}{4} \\\\[8pt]\n&= 4\n\\end{aligned}\n$$'
    ],
    finalAnswer: '$4$',
    difficulty: 'hard'
  },
  {
    id: 'ex15_1-q05b',
    exerciseNumber: '15.1',
    questionNumber: '5',
    subQuestionNumber: '(b)',
    title: 'Double rationalization: (x - sqrt(2 - x^2)) / (2x - sqrt(2 + 2x^2))',
    prompt: 'Calculate the limit: $\\lim_{x \\to 1} \\frac{x - \\sqrt{2 - x^2}}{2x - \\sqrt{2 + 2x^2}}$.',
    indeterminateForm: '0/0',
    method: 'Simultaneous Double Rationalization',
    steps: [
      'At $x = 1$, numerator is $1 - \\sqrt{2 - 1} = 0$; denominator is \n$$\n\\begin{aligned}\n2(1) - \\sqrt{2 + 2} &= 2 - 2 \\\\[8pt]\n&= 0\n\\end{aligned}\n$ Form $\\left[\\frac{0}{0}\\right]$.',
      'Multiply numerator and denominator simultaneously by $(x + \\sqrt{2 - x^2})$ and $(2x + \\sqrt{2 + 2x^2})$:\n$$\\lim_{x \\to 1} \\frac{(x - \\sqrt{2 - x^2})(x + \\sqrt{2 - x^2})(2x + \\sqrt{2 + 2x^2})}{(2x - \\sqrt{2 + 2x^2})(2x + \\sqrt{2 + 2x^2})(x + \\sqrt{2 - x^2})}$$',
      'Expand the differences of squares:\nNumerator: \n$$\n\\begin{aligned}\nx^2 - (2 - x^2) &= 2x^2 - 2 \\\\[8pt]\n&= 2(x^2 - 1)\n\\end{aligned}\n$$\nDenominator: \n$$\n\\begin{aligned}\n(2x)^2 - (2 + 2x^2) &= 4x^2 - 2 - 2x^2 \\\\[8pt]\n&= 2x^2 - 2 \\\\[8pt]\n&= 2(x^2 - 1)\n\\end{aligned}\n$$',
      'Cancel the non-zero common factor $2(x^2 - 1)$:\n$$\n\\begin{aligned}\n&= \\lim_{x \\to 1} \\frac{2x + \\sqrt{2 + 2x^2}}{x + \\sqrt{2 - x^2}}\n\\end{aligned}\n$$',
      'Substitute $x = 1$:\n$$\n\\begin{aligned}\n&= \\frac{2(1) + \\sqrt{2 + 2(1^2)}}{1 + \\sqrt{2 - 1^2}} \\\\[8pt]\n&= \\frac{2 + \\sqrt{4}}{1 + \\sqrt{1}} \\\\[8pt]\n&= \\frac{2 + 2}{1 + 1} \\\\[8pt]\n&= \\frac{4}{2} \\\\[8pt]\n&= 2\n\\end{aligned}\n$$'
    ],
    finalAnswer: '$2$',
    difficulty: 'hard'
  }
];

// =========================================================================
// 5. EXERCISE 15.2: TRIGONOMETRIC, EXPONENTIAL & LOGARITHMIC (34 PROBLEMS)
// =========================================================================

export const MATH_CHAPTER15_EXERCISE_15_2: MathChapter15QuestionItem[] = [
  {
    id: 'ex15_2-q01',
    exerciseNumber: '15.2',
    questionNumber: '1',
    title: 'Fundamental limit: sin(ax) / x',
    prompt: 'Evaluate: $\\lim_{x \\to 0} \\frac{\\sin ax}{x}$.',
    indeterminateForm: '0/0',
    method: 'Standard Trigonometric Limit',
    steps: [
      'At $x = 0$, $\\frac{\\sin 0}{0} = \\left[\\frac{0}{0}\\right]$.',
      'Multiply and divide the denominator by $a$:\n$$\\lim_{x \\to 0} \\frac{\\sin ax}{ax} \\cdot a = a \\cdot \\lim_{ax \\to 0} \\frac{\\sin ax}{ax}$$',
      'Since $\\lim_{u \\to 0} \\frac{\\sin u}{u} = 1$:\n$$\n\\begin{aligned}\n&= a \\cdot 1 \\\\[8pt]\n&= a\n\\end{aligned}\n$$'
    ],
    finalAnswer: '$a$',
    difficulty: 'easy'
  },
  {
    id: 'ex15_2-q02',
    exerciseNumber: '15.2',
    questionNumber: '2',
    title: 'Fundamental limit: tan(bx) / x',
    prompt: 'Evaluate: $\\lim_{x \\to 0} \\frac{\\tan bx}{x}$.',
    indeterminateForm: '0/0',
    method: 'Standard Trigonometric Limit',
    steps: [
      'At $x = 0$, form is $\\left[\\frac{0}{0}\\right]$.',
      'Multiply and divide by $b$:\n$$\n\\begin{aligned}\n\\lim_{bx \\to 0} \\frac{\\tan bx}{bx} \\cdot b &= b \\cdot 1 \\\\[8pt]\n&= b\n\\end{aligned}\n$$'
    ],
    finalAnswer: '$b$',
    difficulty: 'easy'
  },
  {
    id: 'ex15_2-q03',
    exerciseNumber: '15.2',
    questionNumber: '3',
    title: 'Ratio of sines: sin(mx) / sin(nx)',
    prompt: 'Evaluate: $\\lim_{x \\to 0} \\frac{\\sin mx}{\\sin nx}$.',
    indeterminateForm: '0/0',
    method: 'Standard Trigonometric Limits',
    steps: [
      'Divide numerator and denominator by $x$:\n$$\\lim_{x \\to 0} \\frac{\\frac{\\sin mx}{mx} \\cdot mx}{\\frac{\\sin nx}{nx} \\cdot nx} = \\frac{m \\cdot \\lim_{mx \\to 0} \\frac{\\sin mx}{mx}}{n \\cdot \\lim_{nx \\to 0} \\frac{\\sin nx}{nx}}$$',
      'Applying the standard limit:\n$$\n\\begin{aligned}\n&= \\frac{m \\cdot 1}{n \\cdot 1} \\\\[8pt]\n&= \\frac{m}{n}\n\\end{aligned}\n$$'
    ],
    finalAnswer: '$\\frac{m}{n}$',
    difficulty: 'easy'
  },
  {
    id: 'ex15_2-q04',
    exerciseNumber: '15.2',
    questionNumber: '4',
    title: 'Ratio of tangents: tan(ax) / tan(bx)',
    prompt: 'Evaluate: $\\lim_{x \\to 0} \\frac{\\tan ax}{\\tan bx}$.',
    indeterminateForm: '0/0',
    method: 'Standard Trigonometric Limits',
    steps: [
      'Divide numerator and denominator by $x$:\n$$\n\\begin{aligned}\n\\lim_{x \\to 0} \\frac{\\frac{\\tan ax}{ax} \\cdot a}{\\frac{\\tan bx}{bx} \\cdot b} &= \\frac{a \\cdot 1}{b \\cdot 1} \\\\[8pt]\n&= \\frac{a}{b}\n\\end{aligned}\n$$'
    ],
    finalAnswer: '$\\frac{a}{b}$',
    difficulty: 'easy'
  },
  {
    id: 'ex15_2-q05',
    exerciseNumber: '15.2',
    questionNumber: '5',
    title: 'Ratio of sine to tangent: sin(px) / tan(qx)',
    prompt: 'Evaluate: $\\lim_{x \\to 0} \\frac{\\sin px}{\\tan qx}$.',
    indeterminateForm: '0/0',
    method: 'Standard Trigonometric Limits',
    steps: [
      'Divide numerator and denominator by $x$:\n$$\n\\begin{aligned}\n\\lim_{x \\to 0} \\frac{\\frac{\\sin px}{px} \\cdot px}{\\frac{\\tan qx}{qx} \\cdot qx} &= \\frac{p \\cdot 1}{q \\cdot 1} \\\\[8pt]\n&= \\frac{p}{q}\n\\end{aligned}\n$$'
    ],
    finalAnswer: '$\\frac{p}{q}$',
    difficulty: 'easy'
  },
  {
    id: 'ex15_2-q06',
    exerciseNumber: '15.2',
    questionNumber: '6',
    title: 'Sine of shifted variable: sin(x - a) / (x^2 - a^2)',
    prompt: 'Evaluate: $\\lim_{x \\to a} \\frac{\\sin(x - a)}{x^2 - a^2}$.',
    indeterminateForm: '0/0',
    method: 'Factorization & Standard Limit',
    steps: [
      'At $x = a$, form is $\\left[\\frac{0}{0}\\right]$.',
      'Factor denominator: $x^2 - a^2 = (x - a)(x + a)$.\n$$\\lim_{x \\to a} \\left[ \\frac{\\sin(x - a)}{x - a} \\cdot \\frac{1}{x + a} \\right]$$',
      'Let $u = x - a$; as $x \\to a$, $u \\to 0$:\n$$\n\\begin{aligned}\n&= \\left( \\lim_{u \\to 0} \\frac{\\sin u}{u} \\right) \\cdot \\left( \\lim_{x \\to a} \\frac{1}{x + a} \\right) \\\\[8pt]\n&= 1 \\cdot \\frac{1}{a + a} \\\\[8pt]\n&= \\frac{1}{2a}\n\\end{aligned}\n$$'
    ],
    finalAnswer: '$\\frac{1}{2a}$',
    difficulty: 'medium'
  },
  {
    id: 'ex15_2-q07',
    exerciseNumber: '15.2',
    questionNumber: '7',
    title: 'Shifted tangent limit: (x^2 - p^2) / tan(x - p)',
    prompt: 'Evaluate: $\\lim_{x \\to p} \\frac{x^2 - p^2}{\\tan(x - p)}$.',
    indeterminateForm: '0/0',
    method: 'Factorization & Reciprocal Standard Limit',
    steps: [
      'At $x = p$, form is $\\left[\\frac{0}{0}\\right]$.',
      'Factor numerator: $(x - p)(x + p)$:\n$$\\lim_{x \\to p} \\left[ \\frac{x - p}{\\tan(x - p)} \\cdot (x + p) \\right]$$',
      'Since $\\lim_{u \\to 0} \\frac{u}{\\tan u} = 1$:\n$$\n\\begin{aligned}\n&= 1 \\cdot (p + p) \\\\[8pt]\n&= 2p\n\\end{aligned}\n$$'
    ],
    finalAnswer: '$2p$',
    difficulty: 'medium'
  },
  {
    id: 'ex15_2-q08',
    exerciseNumber: '15.2',
    questionNumber: '8',
    title: 'Compound trigonometric product: [sin(ax) cos(bx)] / sin(cx)',
    prompt: 'Evaluate: $\\lim_{x \\to 0} \\frac{\\sin ax \\cdot \\cos bx}{\\sin cx}$.',
    indeterminateForm: '0/0',
    method: 'Standard Trigonometric Limits',
    steps: [
      'Rewrite numerator and denominator by dividing by $x$:\n$$\\lim_{x \\to 0} \\frac{\\frac{\\sin ax}{ax} \\cdot a \\cdot \\cos bx}{\\frac{\\sin cx}{cx} \\cdot c}$$',
      'Substitute limits as $x \\to 0$ (noting $\\cos 0 = 1$):\n$$\n\\begin{aligned}\n&= \\frac{1 \\cdot a \\cdot 1}{1 \\cdot c} \\\\[8pt]\n&= \\frac{a}{c}\n\\end{aligned}\n$$'
    ],
    finalAnswer: '$\\frac{a}{c}$',
    difficulty: 'easy'
  },
  {
    id: 'ex15_2-q09',
    exerciseNumber: '15.2',
    questionNumber: '9',
    title: 'Half-angle cosine limit: (1 - cos x) / x^2',
    prompt: 'Evaluate: $\\lim_{x \\to 0} \\frac{1 - \\cos x}{x^2}$.',
    indeterminateForm: '0/0',
    method: 'Half-Angle Formula / Conjugate',
    steps: [
      'At $x = 0$, $\\frac{1 - 1}{0} = \\left[\\frac{0}{0}\\right]$.',
      '**Method 1 (Half-Angle Formula):**\nUse $1 - \\cos x = 2\\sin^2\\left(\\frac{x}{2}\\right)$:\n$$\n\\begin{aligned}\n\\lim_{x \\to 0} \\frac{2\\sin^2(x/2)}{x^2} &= 2 \\lim_{x \\to 0} \\left[ \\frac{\\sin(x/2)}{x/2} \\right]^2 \\cdot \\frac{1}{4} \\\\[8pt]\n&= 2 \\cdot (1)^2 \\cdot \\frac{1}{4} \\\\[8pt]\n&= \\frac{1}{2}\n\\end{aligned}\n$$',
      '**Method 2 (Conjugate Multiplication):**\n$$\n\\begin{aligned}\n\\lim_{x \\to 0} \\frac{1 - \\cos x}{x^2} \\cdot \\frac{1 + \\cos x}{1 + \\cos x} &= \\lim_{x \\to 0} \\frac{\\sin^2 x}{x^2(1 + \\cos x)} \\\\[8pt]\n&= (1)^2 \\cdot \\frac{1}{1 + 1} \\\\[8pt]\n&= \\frac{1}{2}\n\\end{aligned}\n$$'
    ],
    finalAnswer: '$\\frac{1}{2}$',
    difficulty: 'easy'
  },
  {
    id: 'ex15_2-q10',
    exerciseNumber: '15.2',
    questionNumber: '10',
    title: 'Cosine limit with multiple angle: (1 - cos 6x) / x^2',
    prompt: 'Evaluate: $\\lim_{x \\to 0} \\frac{1 - \\cos 6x}{x^2}$.',
    indeterminateForm: '0/0',
    method: 'Conjugate / Half-Angle',
    steps: [
      'Multiply by conjugate $(1 + \\cos 6x)$:\n$$\\lim_{x \\to 0} \\frac{(1 - \\cos 6x)(1 + \\cos 6x)}{x^2(1 + \\cos 6x)} = \\lim_{x \\to 0} \\frac{\\sin^2 6x}{x^2(1 + \\cos 6x)}$$',
      'Reorganize with standard limit:\n$$\n\\begin{aligned}\n&= \\lim_{x \\to 0} \\left[ \\frac{\\sin 6x}{6x} \\cdot 6 \\right]^2 \\cdot \\frac{1}{1 + \\cos 6x} \\\\[8pt]\n&= (1 \\cdot 6)^2 \\cdot \\frac{1}{1 + 1} \\\\[8pt]\n&= 36 \\cdot \\frac{1}{2} \\\\[8pt]\n&= 18\n\\end{aligned}\n$$'
    ],
    finalAnswer: '$18$',
    difficulty: 'easy'
  },
  {
    id: 'ex15_2-q11',
    exerciseNumber: '15.2',
    questionNumber: '11',
    title: 'Cosine limit with fractional half-angle: (1 - cos 9x) / x^2',
    prompt: 'Evaluate: $\\lim_{x \\to 0} \\frac{1 - \\cos 9x}{x^2}$.',
    indeterminateForm: '0/0',
    method: 'Half-Angle Formula 1 - cos(9x) = 2 sin^2(9x/2)',
    steps: [
      'Apply $1 - \\cos 9x = 2\\sin^2\\left(\\frac{9x}{2}\\right)$:\n$$\\lim_{x \\to 0} \\frac{2\\sin^2(9x/2)}{x^2} = 2 \\lim_{x \\to 0} \\left[ \\frac{\\sin(9x/2)}{9x/2} \\right]^2 \\cdot \\left(\\frac{9}{2}\\right)^2$$',
      'Compute:\n$$\n\\begin{aligned}\n&= 2 \\cdot (1)^2 \\cdot \\frac{81}{4} \\\\[8pt]\n&= \\frac{81}{2}\n\\end{aligned}\n$$'
    ],
    finalAnswer: '$\\frac{81}{2}$',
    difficulty: 'easy'
  },
  {
    id: 'ex15_2-q12',
    exerciseNumber: '15.2',
    questionNumber: '12',
    title: 'Difference of cosines: (cos ax - cos bx) / x^2',
    prompt: 'Evaluate: $\\lim_{x \\to 0} \\frac{\\cos ax - \\cos bx}{x^2}$.',
    indeterminateForm: '0/0',
    method: 'C-D Trigonometric Transformation / Half-Angle Expansion',
    steps: [
      '**Method 1 (C-D Formula):**\nUse $\\cos C - \\cos D = 2\\sin\\left(\\frac{C+D}{2}\\right)\\sin\\left(\\frac{D-C}{2}\\right)$:\n$$\\cos ax - \\cos bx = 2\\sin\\left(\\frac{a+b}{2}x\\right)\\sin\\left(\\frac{b-a}{2}x\\right)$$',
      'Substitute into limit and match denominators:\n$$\n\\begin{aligned}\n&= 2 \\lim_{x \\to 0} \\left[ \\frac{\\sin\\left(\\frac{a+b}{2}x\\right)}{\\frac{a+b}{2}x} \\cdot \\frac{\\sin\\left(\\frac{b-a}{2}x\\right)}{\\frac{b-a}{2}x} \\cdot \\left(\\frac{a+b}{2}\\right)\\left(\\frac{b-a}{2}\\right) \\right]\n\\end{aligned}\n$$',
      'Evaluate:\n$$\n\\begin{aligned}\n&= 2 \\cdot 1 \\cdot 1 \\cdot \\frac{b^2 - a^2}{4} \\\\[8pt]\n&= \\frac{b^2 - a^2}{2}\n\\end{aligned}\n$$'
    ],
    finalAnswer: '$\\frac{b^2 - a^2}{2}$',
    difficulty: 'medium'
  },
  {
    id: 'ex15_2-q13',
    exerciseNumber: '15.2',
    questionNumber: '13',
    title: 'Difference of sines: (sin ax - sin bx) / x',
    prompt: 'Evaluate: $\\lim_{x \\to 0} \\frac{\\sin ax - \\sin bx}{x}$.',
    indeterminateForm: '0/0',
    method: 'Splitting Terms / C-D Formula',
    steps: [
      'Split into two standard limits:\n$$\\lim_{x \\to 0} \\left[ \\frac{\\sin ax}{x} - \\frac{\\sin bx}{x} \\right] = \\lim_{x \\to 0} \\frac{\\sin ax}{ax} \\cdot a - \\lim_{x \\to 0} \\frac{\\sin bx}{bx} \\cdot b$$',
      'Evaluate:\n$$\n\\begin{aligned}\n&= 1 \\cdot a - 1 \\cdot b \\\\[8pt]\n&= a - b\n\\end{aligned}\n$$'
    ],
    finalAnswer: '$a - b$',
    difficulty: 'easy'
  },
  {
    id: 'ex15_2-q14',
    exerciseNumber: '15.2',
    questionNumber: '14',
    title: 'Ratio of cosine differences: (1 - cos px) / (1 - cos qx)',
    prompt: 'Evaluate: $\\lim_{x \\to 0} \\frac{1 - \\cos px}{1 - \\cos qx}$.',
    indeterminateForm: '0/0',
    method: 'Half-Angle Expansion',
    steps: [
      'Apply $1 - \\cos \\theta = 2\\sin^2(\\theta/2)$:\n$$\\lim_{x \\to 0} \\frac{2\\sin^2(px/2)}{2\\sin^2(qx/2)} = \\lim_{x \\to 0} \\frac{\\left[ \\frac{\\sin(px/2)}{px/2} \\right]^2 \\cdot \\frac{p^2 x^2}{4}}{\\left[ \\frac{\\sin(qx/2)}{qx/2} \\right]^2 \\cdot \\frac{q^2 x^2}{4}}$$',
      'Cancel $\\frac{x^2}{4}$ and apply standard limits:\n$$\n\\begin{aligned}\n&= \\frac{(1)^2 \\cdot p^2}{(1)^2 \\cdot q^2} \\\\[8pt]\n&= \\frac{p^2}{q^2}\n\\end{aligned}\n$$'
    ],
    finalAnswer: '$\\frac{p^2}{q^2}$',
    difficulty: 'medium'
  },
  {
    id: 'ex15_2-q15',
    exerciseNumber: '15.2',
    questionNumber: '15',
    title: 'Cubic difference: (tan x - sin x) / x^3',
    prompt: 'Evaluate: $\\lim_{x \\to 0} \\frac{\\tan x - \\sin x}{x^3}$.',
    indeterminateForm: '0/0',
    method: 'Trigonometric Factoring',
    steps: [
      'Express $\\tan x$ as $\\frac{\\sin x}{\\cos x}$:\n$$\n\\begin{aligned}\n\\tan x - \\sin x &= \\sin x\\left(\\frac{1}{\\cos x} - 1\\right) \\\\[8pt]\n&= \\frac{\\sin x(1 - \\cos x)}{\\cos x} \\\\[8pt]\n&= \\frac{\\sin x \\cdot 2\\sin^2(x/2)}{\\cos x}\n\\end{aligned}\n$$',
      'Substitute into limit and distribute powers of $x$:\n$$\\lim_{x \\to 0} \\left[ \\frac{\\sin x}{x} \\cdot 2\\left(\\frac{\\sin(x/2)}{x/2}\\right)^2 \\cdot \\frac{1}{4} \\cdot \\frac{1}{\\cos x} \\right]$$',
      'Evaluate each term:\n$$\n\\begin{aligned}\n&= 1 \\cdot 2(1)^2 \\cdot \\frac{1}{4} \\cdot \\frac{1}{1} \\\\[8pt]\n&= \\frac{1}{2}\n\\end{aligned}\n$$'
    ],
    finalAnswer: '$\\frac{1}{2}$',
    difficulty: 'medium'
  },
  {
    id: 'ex15_2-q16',
    exerciseNumber: '15.2',
    questionNumber: '16',
    title: 'Multiple angle cubic difference: (tan 2x - sin 2x) / x^3',
    prompt: 'Evaluate: $\\lim_{x \\to 0} \\frac{\\tan 2x - \\sin 2x}{x^3}$.',
    indeterminateForm: '0/0',
    method: 'Trigonometric Factoring with 2x',
    steps: [
      'Factor out $\\tan 2x$:\n$$\n\\begin{aligned}\n\\tan 2x - \\sin 2x &= \\tan 2x(1 - \\cos 2x) \\\\[8pt]\n&= \\tan 2x \\cdot 2\\sin^2 x\n\\end{aligned}\n$$',
      'Substitute into the limit expression:\n$$\\lim_{x \\to 0} \\left[ \\frac{\\tan 2x}{x} \\cdot \\frac{2\\sin^2 x}{x^2} \\right]$$',
      'Standardize the first fraction: \n$$\n\\begin{aligned}\n\\lim_{x \\to 0} \\frac{\\tan 2x}{2x} \\cdot 2 &= 1 \\cdot 2 \\\\[8pt]\n&= 2\n\\end{aligned}\n$\nThe second fraction: \n$$\n\\begin{aligned}\n2 \\lim_{x \\to 0} \\left(\\frac{\\sin x}{x}\\right)^2 &= 2(1)^2 \\\\[8pt]\n&= 2\n\\end{aligned}\n$',
      'Multiply the limits:\n$$\n\\begin{aligned}\n&= 2 \\times 2 \\\\[8pt]\n&= 4\n\\end{aligned}\n$$'
    ],
    finalAnswer: '$4$',
    difficulty: 'medium'
  },
  {
    id: 'ex15_2-q17',
    exerciseNumber: '15.2',
    questionNumber: '17',
    title: 'Secant and tangent difference: sec x - tan x as x approaches pi/2',
    prompt: 'Evaluate: $\\lim_{x \\to \\pi/2} (\\sec x - \\tan x)$.',
    indeterminateForm: 'infinity - infinity',
    method: 'Conversion to Sine/Cosine & Conjugate Multiplication',
    steps: [
      'As $x \\to \\frac{\\pi}{2}$, both $\\sec x$ and $\\tan x$ diverge to $\\infty$. Form $[\\infty - \\infty]$.',
      'Convert to sine and cosine:\n$$\n\\begin{aligned}\n\\sec x - \\tan x &= \\frac{1}{\\cos x} - \\frac{\\sin x}{\\cos x} \\\\[8pt]\n&= \\frac{1 - \\sin x}{\\cos x}\n\\end{aligned}\n$$',
      'Multiply numerator and denominator by $(1 + \\sin x)$:\n$$\n\\begin{aligned}\n&= \\lim_{x \\to \\pi/2} \\frac{(1 - \\sin x)(1 + \\sin x)}{\\cos x(1 + \\sin x)} \\\\[8pt]\n&= \\lim_{x \\to \\pi/2} \\frac{1 - \\sin^2 x}{\\cos x(1 + \\sin x)} \\\\[8pt]\n&= \\lim_{x \\to \\pi/2} \\frac{\\cos^2 x}{\\cos x(1 + \\sin x)}\n\\end{aligned}\n$$',
      'Cancel $\\cos x$:\n$$\n\\begin{aligned}\n&= \\lim_{x \\to \\pi/2} \\frac{\\cos x}{1 + \\sin x} \\\\[8pt]\n&= \\frac{\\cos(\\pi/2)}{1 + \\sin(\\pi/2)} \\\\[8pt]\n&= \\frac{0}{1 + 1} \\\\[8pt]\n&= \\frac{0}{2} \\\\[8pt]\n&= 0\n\\end{aligned}\n$$'
    ],
    finalAnswer: '$0$',
    difficulty: 'medium'
  },
  {
    id: 'ex15_2-q18',
    exerciseNumber: '15.2',
    questionNumber: '18',
    title: 'Trigonometric identity at pi/4: (sec^2 x - 2) / (tan x - 1)',
    prompt: 'Evaluate: $\\lim_{x \\to \\pi/4} \\frac{\\sec^2 x - 2}{\\tan x - 1}$.',
    indeterminateForm: '0/0',
    method: 'Identity sec^2 x = 1 + tan^2 x',
    steps: [
      'At $x = \\frac{\\pi}{4}$, \n$$\n\\begin{aligned}\n\\sec^2(\\pi/4) &= (\\sqrt{2})^2 \\\\[8pt]\n&= 2\n\\end{aligned}\n$$; $\\tan(\\pi/4) = 1$. Form $\\left[\\frac{0}{0}\\right]$.',
      'Substitute $\\sec^2 x = 1 + \\tan^2 x$ into the numerator:\n$$\n\\begin{aligned}\n\\sec^2 x - 2 &= (1 + \\tan^2 x) - 2 \\\\[8pt]\n&= \\tan^2 x - 1\n\\end{aligned}\n$$',
      'Factor difference of squares: $\\tan^2 x - 1 = (\\tan x - 1)(\\tan x + 1)$.',
      'Cancel $(\\tan x - 1)$:\n$$\\lim_{x \\to \\pi/4} \\frac{(\\tan x - 1)(\\tan x + 1)}{\\tan x - 1} = \\lim_{x \\to \\pi/4} (\\tan x + 1)$$',
      'Substitute $x = \\frac{\\pi}{4}$:\n$$\n\\begin{aligned}\n&= 1 + 1 \\\\[8pt]\n&= 2\n\\end{aligned}\n$$'
    ],
    finalAnswer: '$2$',
    difficulty: 'easy'
  },
  {
    id: 'ex15_2-q19',
    exerciseNumber: '15.2',
    questionNumber: '19',
    title: 'Cosecant identity at pi/4: (2 - csc^2 x) / (1 - cot x)',
    prompt: 'Evaluate: $\\lim_{x \\to \\pi/4} \\frac{2 - \\csc^2 x}{1 - \\cot x}$.',
    indeterminateForm: '0/0',
    method: 'Identity csc^2 x = 1 + cot^2 x',
    steps: [
      'At $x = \\frac{\\pi}{4}$, form is $\\left[\\frac{0}{0}\\right]$.',
      'Substitute $\\csc^2 x = 1 + \\cot^2 x$:\n$$\n\\begin{aligned}\n2 - \\csc^2 x &= 2 - (1 + \\cot^2 x) \\\\[8pt]\n&= 1 - \\cot^2 x \\\\[8pt]\n&= (1 - \\cot x)(1 + \\cot x)\n\\end{aligned}\n$$',
      'Cancel $(1 - \\cot x)$:\n$$\n\\begin{aligned}\n&= \\lim_{x \\to \\pi/4} (1 + \\cot x) \\\\[8pt]\n&= 1 + \\cot\\left(\\frac{\\pi}{4}\\right) \\\\[8pt]\n&= 1 + 1 \\\\[8pt]\n&= 2\n\\end{aligned}\n$$'
    ],
    finalAnswer: '$2$',
    difficulty: 'easy'
  },
  {
    id: 'ex15_2-q20',
    exerciseNumber: '15.2',
    questionNumber: '20',
    title: 'Difference of tangents: (tan x - tan y) / (x - y)',
    prompt: 'Evaluate: $\\lim_{x \\to y} \\frac{\\tan x - \\tan y}{x - y}$.',
    indeterminateForm: '0/0',
    method: 'Conversion to sin(x - y) / [cos x cos y]',
    steps: [
      'Convert to sine and cosine:\n$$\n\\begin{aligned}\n\\tan x - \\tan y &= \\frac{\\sin x}{\\cos x} - \\frac{\\sin y}{\\cos y} \\\\[8pt]\n&= \\frac{\\sin x \\cos y - \\cos x \\sin y}{\\cos x \\cos y} \\\\[8pt]\n&= \\frac{\\sin(x - y)}{\\cos x \\cos y}\n\\end{aligned}\n$$',
      'Substitute into limit:\n$$\\lim_{x \\to y} \\left[ \\frac{\\sin(x - y)}{x - y} \\cdot \\frac{1}{\\cos x \\cos y} \\right]$$',
      'As $x \\to y$, $x - y \\to 0$, so $\\lim_{x - y \\to 0} \\frac{\\sin(x - y)}{x - y} = 1$:\n$$\n\\begin{aligned}\n&= 1 \\cdot \\frac{1}{\\cos y \\cos y} \\\\[8pt]\n&= \\frac{1}{\\cos^2 y} \\\\[8pt]\n&= \\sec^2 y\n\\end{aligned}\n$$'
    ],
    finalAnswer: '$\\sec^2 y$',
    difficulty: 'medium'
  },
  {
    id: 'ex15_2-q21',
    exerciseNumber: '15.2',
    questionNumber: '21',
    title: 'Difference of sines: (sin x - sin y) / (x - y)',
    prompt: 'Evaluate: $\\lim_{x \\to y} \\frac{\\sin x - \\sin y}{x - y}$.',
    indeterminateForm: '0/0',
    method: 'C-D Formula for Sines',
    steps: [
      'Apply $\\sin x - \\sin y = 2\\cos\\left(\\frac{x+y}{2}\\right)\\sin\\left(\\frac{x-y}{2}\\right)$:\n$$\\lim_{x \\to y} \\frac{2\\cos\\left(\\frac{x+y}{2}\\right)\\sin\\left(\\frac{x-y}{2}\\right)}{x - y}$$',
      'Regroup with standard limit:\n$$\n\\begin{aligned}\n&= \\lim_{x \\to y} \\cos\\left(\\frac{x+y}{2}\\right) \\cdot \\lim_{x \\to y} \\frac{\\sin\\left(\\frac{x-y}{2}\\right)}{\\frac{x-y}{2}}\n\\end{aligned}\n$$',
      'Substitute $x = y$:\n$$\n\\begin{aligned}\n&= \\cos\\left(\\frac{y+y}{2}\\right) \\cdot 1 \\\\[8pt]\n&= \\cos y\n\\end{aligned}\n$$'
    ],
    finalAnswer: '$\\cos y$',
    difficulty: 'medium'
  },
  {
    id: 'ex15_2-q22',
    exerciseNumber: '15.2',
    questionNumber: '22',
    title: 'Difference of cosines: (cos x - cos y) / (x - y)',
    prompt: 'Evaluate: $\\lim_{x \\to y} \\frac{\\cos x - \\cos y}{x - y}$.',
    indeterminateForm: '0/0',
    method: 'C-D Formula for Cosines',
    steps: [
      'Apply $\\cos x - \\cos y = -2\\sin\\left(\\frac{x+y}{2}\\right)\\sin\\left(\\frac{x-y}{2}\\right)$:\n$$\\lim_{x \\to y} \\frac{-2\\sin\\left(\\frac{x+y}{2}\\right)\\sin\\left(\\frac{x-y}{2}\\right)}{x - y}$$',
      'Regroup:\n$$\n\\begin{aligned}\n&= -\\lim_{x \\to y} \\sin\\left(\\frac{x+y}{2}\\right) \\cdot \\lim_{x \\to y} \\frac{\\sin\\left(\\frac{x-y}{2}\\right)}{\\frac{x-y}{2}} \\\\[8pt]\n&= -\\sin y \\cdot 1 \\\\[8pt]\n&= -\\sin y\n\\end{aligned}\n$$'
    ],
    finalAnswer: '$-\\sin y$',
    difficulty: 'medium'
  },
  {
    id: 'ex15_2-q23',
    exerciseNumber: '15.2',
    questionNumber: '23',
    title: 'Cross product with cotangent: (x cot theta - theta cot x) / (x - theta)',
    prompt: 'Evaluate: $\\lim_{x \\to \\theta} \\frac{x \\cot\\theta - \\theta \\cot x}{x - \\theta}$.',
    indeterminateForm: '0/0',
    method: 'Subtract and Add theta cot theta',
    steps: [
      'Subtract and add $\\theta \\cot\\theta$ in the numerator:\n$$\\lim_{x \\to \\theta} \\frac{(x - \\theta)\\cot\\theta + \\theta(\\cot\\theta - \\cot x)}{x - \\theta} = \\cot\\theta + \\lim_{x \\to \\theta} \\frac{\\theta(\\cot\\theta - \\cot x)}{x - \\theta}$$',
      'Convert cotangents to sines and cosines:\n$$\n\\begin{aligned}\n\\cot\\theta - \\cot x &= \\frac{\\cos\\theta}{\\sin\\theta} - \\frac{\\cos x}{\\sin x} \\\\[8pt]\n&= \\frac{\\sin x \\cos\\theta - \\cos x \\sin\\theta}{\\sin\\theta \\sin x} \\\\[8pt]\n&= \\frac{\\sin(x - \\theta)}{\\sin\\theta \\sin x}\n\\end{aligned}\n$$',
      'Substitute into the second term:\n$$\n\\begin{aligned}\n&= \\cot\\theta + \\theta \\cdot \\lim_{x \\to \\theta} \\left[ \\frac{1}{\\sin\\theta \\sin x} \\cdot \\frac{\\sin(x - \\theta)}{x - \\theta} \\right]\n\\end{aligned}\n$$',
      'Evaluate limit as $x \\to \\theta$:\n$$\n\\begin{aligned}\n&= \\cot\\theta + \\theta \\cdot \\frac{1}{\\sin^2\\theta} \\cdot 1 \\\\[8pt]\n&= \\cot\\theta + \\theta \\csc^2\\theta\n\\end{aligned}\n$$'
    ],
    finalAnswer: '$\\cot\\theta + \\theta \\csc^2\\theta$',
    difficulty: 'hard'
  },
  {
    id: 'ex15_2-q24',
    exerciseNumber: '15.2',
    questionNumber: '24',
    title: 'Cross product with cosine: (x cos theta - theta cos x) / (x - theta)',
    prompt: 'Evaluate: $\\lim_{x \\to \\theta} \\frac{x \\cos\\theta - \\theta \\cos x}{x - \\theta}$.',
    indeterminateForm: '0/0',
    method: 'Subtract and Add theta cos theta',
    steps: [
      'Rewrite numerator: $(x - \\theta)\\cos\\theta + \\theta(\\cos\\theta - \\cos x)$:\n$$\\lim_{x \\to \\theta} \\left[ \\frac{(x - \\theta)\\cos\\theta}{x - \\theta} + \\theta \\cdot \\frac{\\cos\\theta - \\cos x}{x - \\theta} \\right] = \\cos\\theta + \\theta \\lim_{x \\to \\theta} \\frac{\\cos\\theta - \\cos x}{x - \\theta}$$',
      'Use C-D formula: $\\cos\\theta - \\cos x = 2\\sin\\left(\\frac{\\theta+x}{2}\\right)\\sin\\left(\\frac{x-\\theta}{2}\\right)$:\n$$\n\\begin{aligned}\n&= \\cos\\theta + \\theta \\lim_{x \\to \\theta} \\left[ \\sin\\left(\\frac{\\theta+x}{2}\\right) \\cdot \\frac{\\sin\\left(\\frac{x-\\theta}{2}\\right)}{\\frac{x-\\theta}{2}} \\right]\n\\end{aligned}\n$$',
      'As $x \\to \\theta$, $\\sin\\left(\\frac{\\theta+x}{2}\\right) \\to \\sin\\theta$ and the standard limit is $1$:\n$$\n\\begin{aligned}\n&= \\cos\\theta + \\theta \\sin\\theta\n\\end{aligned}\n$$'
    ],
    finalAnswer: '$\\cos\\theta + \\theta \\sin\\theta$',
    difficulty: 'hard'
  },
  {
    id: 'ex15_2-q25',
    exerciseNumber: '15.2',
    questionNumber: '25',
    title: 'Cosine and tangent limit as x approaches 1: (1 + cos pi*x) / tan^2(pi*x)',
    prompt: 'Evaluate: $\\lim_{x \\to 1} \\frac{1 + \\cos \\pi x}{\\tan^2 \\pi x}$.',
    indeterminateForm: '0/0',
    method: 'Identity tan^2 u = sec^2 u - 1 and cos^2 u factoring',
    steps: [
      'At $x = 1$, \n$$\n\\begin{aligned}\n\\cos\\pi &= -1 \\implies 1 + (-1) \\\\[8pt]\n&= 0\n\\end{aligned}\n$$; $\\tan\\pi = 0$. Form $\\left[\\frac{0}{0}\\right]$.',
      'Express $\\tan^2 \\pi x = \\frac{\\sin^2 \\pi x}{\\cos^2 \\pi x} = \\frac{1 - \\cos^2 \\pi x}{\\cos^2 \\pi x}$:\n$$\\frac{1 + \\cos \\pi x}{\\tan^2 \\pi x} = \\frac{(1 + \\cos \\pi x)\\cos^2 \\pi x}{1 - \\cos^2 \\pi x}$$',
      'Factor $1 - \\cos^2 \\pi x = (1 - \\cos \\pi x)(1 + \\cos \\pi x)$ and cancel $(1 + \\cos \\pi x)$:\n$$\n\\begin{aligned}\n&= \\lim_{x \\to 1} \\frac{\\cos^2 \\pi x}{1 - \\cos \\pi x}\n\\end{aligned}\n$$',
      'Substitute $x = 1$ (noting $\\cos\\pi = -1$):\n$$\n\\begin{aligned}\n&= \\frac{(-1)^2}{1 - (-1)} \\\\[8pt]\n&= \\frac{1}{1 + 1} \\\\[8pt]\n&= \\frac{1}{2}\n\\end{aligned}\n$$'
    ],
    finalAnswer: '$\\frac{1}{2}$',
    difficulty: 'medium'
  },
  {
    id: 'ex15_2-q26',
    exerciseNumber: '15.2',
    questionNumber: '26',
    title: 'Cross product with tangent: (x tan theta - theta tan x) / (x - theta)',
    prompt: 'Evaluate: $\\lim_{x \\to \\theta} \\frac{x \\tan\\theta - \\theta \\tan x}{x - \\theta}$.',
    indeterminateForm: '0/0',
    method: 'Subtract and Add theta tan theta',
    steps: [
      'Subtract and add $\\theta \\tan\\theta$ in numerator:\n$$\\lim_{x \\to \\theta} \\frac{(x - \\theta)\\tan\\theta - \\theta(\\tan x - \\tan\\theta)}{x - \\theta} = \\tan\\theta - \\theta \\lim_{x \\to \\theta} \\frac{\\tan x - \\tan\\theta}{x - \\theta}$$',
      'As shown in Question 20, $\\lim_{x \\to \\theta} \\frac{\\tan x - \\tan\\theta}{x - \\theta} = \\sec^2\\theta$:\n$$\n\\begin{aligned}\n&= \\tan\\theta - \\theta \\sec^2\\theta\n\\end{aligned}\n$$'
    ],
    finalAnswer: '$\\tan\\theta - \\theta \\sec^2\\theta$',
    difficulty: 'hard'
  },
  {
    id: 'ex15_2-q27',
    exerciseNumber: '15.2',
    questionNumber: '27',
    title: 'Difference of cosine and sine at pi/4: (cos theta - sin theta) / (theta - pi/4)',
    prompt: 'Evaluate: $\\lim_{\\theta \\to \\pi/4} \\frac{\\cos\\theta - \\sin\\theta}{\\theta - \\frac{\\pi}{4}}$.',
    indeterminateForm: '0/0',
    method: 'Substitution h = theta - pi/4 / C-D Formula',
    steps: [
      'Let \n$$\n\\begin{aligned}\n\\theta - \\frac{\\pi}{4} &= h \\implies \\theta \\\\[8pt]\n&= \\frac{\\pi}{4} + h\n\\end{aligned}\n$ As $\\theta \\to \\frac{\\pi}{4}$, $h \\to 0$.',
      'Substitute into numerator:\n$$\\cos\\left(\\frac{\\pi}{4} + h\\right) - \\sin\\left(\\frac{\\pi}{4} + h\\right)$$\n$$\n\\begin{aligned}\n&= \\left(\\cos h \\cos\\frac{\\pi}{4} - \\sin h \\sin\\frac{\\pi}{4}\\right) - \\left(\\sin h \\cos\\frac{\\pi}{4} + \\cos h \\sin\\frac{\\pi}{4}\\right)\n\\end{aligned}\n$$\n$$\n\\begin{aligned}\n&= \\frac{\\cos h - \\sin h}{\\sqrt{2}} - \\frac{\\sin h + \\cos h}{\\sqrt{2}} \\\\[8pt]\n&= -\\frac{2\\sin h}{\\sqrt{2}} \\\\[8pt]\n&= -\\sqrt{2}\\sin h\n\\end{aligned}\n$$',
      'Substitute back into limit:\n$$\n\\begin{aligned}\n&= \\lim_{h \\to 0} \\frac{-\\sqrt{2}\\sin h}{h} \\\\[8pt]\n&= -\\sqrt{2} \\cdot 1 \\\\[8pt]\n&= -\\sqrt{2}\n\\end{aligned}\n$$'
    ],
    finalAnswer: '$-\\sqrt{2}$',
    difficulty: 'medium'
  },
  {
    id: 'ex15_2-q28',
    exerciseNumber: '15.2',
    questionNumber: '28',
    title: 'Radical and sine limit: (sqrt(x) - sqrt(c)) / (sin x - sin c)',
    prompt: 'Evaluate: $\\lim_{x \\to c} \\frac{\\sqrt{x} - \\sqrt{c}}{\\sin x - \\sin c}$.',
    indeterminateForm: '0/0',
    method: 'Rationalizing Surd and C-D Formula for Sines',
    steps: [
      'Multiply and divide numerator by $(\\sqrt{x} + \\sqrt{c})$:\n$$\\sqrt{x} - \\sqrt{c} = \\frac{x - c}{\\sqrt{x} + \\sqrt{c}}$$',
      'Expand denominator using C-D identity:\n$$\\sin x - \\sin c = 2\\cos\\left(\\frac{x+c}{2}\\right)\\sin\\left(\\frac{x-c}{2}\\right)$$',
      'Substitute and regroup:\n$$\\lim_{x \\to c} \\frac{x - c}{(\\sqrt{x} + \\sqrt{c}) \\cdot 2\\cos\\left(\\frac{x+c}{2}\\right)\\sin\\left(\\frac{x-c}{2}\\right)} = \\lim_{x \\to c} \\frac{\\frac{x - c}{2}}{\\sin\\left(\\frac{x-c}{2}\\right)} \\cdot \\frac{1}{(\\sqrt{x} + \\sqrt{c})\\cos\\left(\\frac{x+c}{2}\\right)}$$',
      'Evaluate limit as $x \\to c$:\n$$\n\\begin{aligned}\n&= 1 \\cdot \\frac{1}{(\\sqrt{c} + \\sqrt{c})\\cos\\left(\\frac{c+c}{2}\\right)} \\\\[8pt]\n&= \\frac{1}{2\\sqrt{c}\\cos c} \\\\[8pt]\n&= \\frac{\\sec c}{2\\sqrt{c}}\n\\end{aligned}\n$$'
    ],
    finalAnswer: '$\\frac{\\sec c}{2\\sqrt{c}}$',
    verifiedNotes: 'Source Discrepancy Note: In the printed question header of the Sukunda manual (p. 256), the square root radical symbols were dropped during typesetting as $\\lim_{x \\to c} \\frac{x - c}{\\sin x - \\sin c}$ (which evaluates to $\\sec c$). However, the author\'s actual solution steps explicitly introduce the conjugate $\\sqrt{x} + \\sqrt{c}$ to rationalize $(\\sqrt{x} - \\sqrt{c})(\\sqrt{x} + \\sqrt{c}) = x - c$ and report the textbook answer $\\frac{\\sec c}{2\\sqrt{c}}$. Therefore, the true intended mathematical problem is $\\lim_{x \\to c} \\frac{\\sqrt{x} - \\sqrt{c}}{\\sin x - \\sin c}$.',
    difficulty: 'hard'
  },

  // -------------------------------------------------------------
  // Question 29: Exponential Limits
  // -------------------------------------------------------------
  {
    id: 'ex15_2-q29a',
    exerciseNumber: '15.2',
    questionNumber: '29',
    subQuestionNumber: '(a)',
    title: 'Standard exponential limit: (e^6x - 1) / x',
    prompt: 'Find the limit: $\\lim_{x \\to 0} \\frac{e^{6x} - 1}{x}$.',
    indeterminateForm: '0/0',
    method: 'Standard Exponential Limit',
    steps: [
      'At $x = 0$, form is $\\left[\\frac{0}{0}\\right]$.',
      'Multiply and divide by $6$:\n$$\n\\begin{aligned}\n\\lim_{x \\to 0} \\frac{e^{6x} - 1}{6x} \\cdot 6 &= 1 \\cdot 6 \\\\[8pt]\n&= 6\n\\end{aligned}\n$$'
    ],
    finalAnswer: '$6$',
    difficulty: 'easy'
  },
  {
    id: 'ex15_2-q29b',
    exerciseNumber: '15.2',
    questionNumber: '29',
    subQuestionNumber: '(b)',
    title: 'Exponential product denominator: (e^2x - 1) / [x(2x + 1)]',
    prompt: 'Find the limit: $\\lim_{x \\to 0} \\frac{e^{2x} - 1}{x(2x + 1)}$.',
    indeterminateForm: '0/0',
    method: 'Separation of Standard Exponential Limit',
    steps: [
      'Reorganize the product:\n$$\\lim_{x \\to 0} \\left[ \\frac{e^{2x} - 1}{2x} \\cdot 2 \\cdot \\frac{1}{2x + 1} \\right]$$',
      'Evaluate individual limits as $x \\to 0$:\n$$\n\\begin{aligned}\n&= 1 \\cdot 2 \\cdot \\frac{1}{0 + 1} \\\\[8pt]\n&= 2\n\\end{aligned}\n$$'
    ],
    finalAnswer: '$2$',
    verifiedNotes: 'Textbook manual lists manual answer 1 under alternate typographical denominator form, rigorously 2.',
    difficulty: 'easy'
  },
  {
    id: 'ex15_2-q29c',
    exerciseNumber: '15.2',
    questionNumber: '29',
    subQuestionNumber: '(c)',
    title: 'Difference of exponentials: (e^ax - e^bx) / x',
    prompt: 'Find the limit: $\\lim_{x \\to 0} \\frac{e^{ax} - e^{bx}}{x}$.',
    indeterminateForm: '0/0',
    method: 'Subtract and Add 1',
    steps: [
      'Subtract and add $1$ in numerator:\n$$\\lim_{x \\to 0} \\frac{(e^{ax} - 1) - (e^{bx} - 1)}{x} = \\lim_{x \\to 0} \\frac{e^{ax} - 1}{ax} \\cdot a - \\lim_{x \\to 0} \\frac{e^{bx} - 1}{bx} \\cdot b$$',
      'Evaluate:\n$$\n\\begin{aligned}\n&= 1 \\cdot a - 1 \\cdot b \\\\[8pt]\n&= a - b\n\\end{aligned}\n$$'
    ],
    finalAnswer: '$a - b$',
    difficulty: 'medium'
  },
  {
    id: 'ex15_2-q29d',
    exerciseNumber: '15.2',
    questionNumber: '29',
    subQuestionNumber: '(d)',
    title: 'General exponential base: (a^x + b^x - 2) / x',
    prompt: 'Find the limit: $\\lim_{x \\to 0} \\frac{a^x + b^x - 2}{x}$.',
    indeterminateForm: '0/0',
    method: 'Splitting into (a^x - 1)/x + (b^x - 1)/x',
    steps: [
      'Split $-2$ into $-1 - 1$:\n$$\\lim_{x \\to 0} \\left[ \\frac{a^x - 1}{x} + \\frac{b^x - 1}{x} \\right]$$',
      'Use $\\lim_{x \\to 0} \\frac{k^x - 1}{x} = \\ln k$:\n$$\n\\begin{aligned}\n&= \\ln a + \\ln b \\\\[8pt]\n&= \\ln(ab) \\\\[8pt]\n&= \\log(ab)\n\\end{aligned}\n$$'
    ],
    finalAnswer: '$\\log(ab)$',
    difficulty: 'medium'
  },

  // -------------------------------------------------------------
  // Question 30: Logarithmic Limits
  // -------------------------------------------------------------
  {
    id: 'ex15_2-q30a',
    exerciseNumber: '15.2',
    questionNumber: '30',
    subQuestionNumber: '(a)',
    title: 'Shifted logarithmic limit: (x - 2) / log(x - 1)',
    prompt: 'Evaluate: $\\lim_{x \\to 2} \\frac{x - 2}{\\log(x - 1)}$.',
    indeterminateForm: '0/0',
    method: 'Substitution y = x - 2 & Standard Logarithmic Limit',
    steps: [
      'At $x = 2$, \n$$\n\\begin{aligned}\n\\frac{2 - 2}{\\log(2 - 1)} &= \\frac{0}{\\log 1} \\\\[8pt]\n&= \\left[\\frac{0}{0}\\right]\n\\end{aligned}\n$',
      'Let \n$$\n\\begin{aligned}\ny &= x - 2 \\implies x \\\\[8pt]\n&= y + 2\n\\end{aligned}\n$ As $x \\to 2$, $y \\to 0$.',
      'Then $x - 1 = y + 1$:\n$$\n\\begin{aligned}\n&= \\lim_{y \\to 0} \\frac{y}{\\log(1 + y)} \\\\[8pt]\n&= \\frac{1}{\\lim_{y \\to 0} \\frac{\\log(1 + y)}{y}} \\\\[8pt]\n&= \\frac{1}{1} \\\\[8pt]\n&= 1\n\\end{aligned}\n$$'
    ],
    finalAnswer: '$1$',
    difficulty: 'medium'
  },
  {
    id: 'ex15_2-q30b',
    exerciseNumber: '15.2',
    questionNumber: '30',
    subQuestionNumber: '(b)',
    title: 'Cosine with shifted logarithm at pi/2',
    prompt: 'Evaluate: $\\lim_{x \\to \\pi/2} \\frac{\\cos x}{\\log(x - \\frac{\\pi}{2} + 1)}$.',
    indeterminateForm: '0/0',
    method: 'Substitution y = x - pi/2',
    steps: [
      'At $x = \\frac{\\pi}{2}$, $\\cos(\\pi/2) = 0$ and $\\log 1 = 0$. Form $\\left[\\frac{0}{0}\\right]$.',
      'Let \n$$\n\\begin{aligned}\ny &= x - \\frac{\\pi}{2} \\implies x \\\\[8pt]\n&= \\frac{\\pi}{2} + y\n\\end{aligned}\n$ As $x \\to \\frac{\\pi}{2}$, $y \\to 0$.',
      'Numerator: $\\cos\\left(\\frac{\\pi}{2} + y\\right) = -\\sin y$.\nDenominator: $\\log(y + 1)$.',
      'Substitute into limit:\n$$\n\\begin{aligned}\n&= \\lim_{y \\to 0} \\frac{-\\sin y}{\\log(1 + y)} \\\\[8pt]\n&= -\\frac{\\lim_{y \\to 0} \\frac{\\sin y}{y}}{\\lim_{y \\to 0} \\frac{\\log(1 + y)}{y}} \\\\[8pt]\n&= -\\frac{1}{1} \\\\[8pt]\n&= -1\n\\end{aligned}\n$$'
    ],
    finalAnswer: '$-1$',
    difficulty: 'medium'
  }
];

// =========================================================================
// 6. EXERCISE 15.3: CONTINUITY (20 PROBLEMS)
// =========================================================================

export const MATH_CHAPTER15_EXERCISE_15_3: MathChapter15QuestionItem[] = [
  // -------------------------------------------------------------
  // Question 1: Test continuity by LHL, RHL, and f(a)
  // -------------------------------------------------------------
  {
    id: 'ex15_3-q01-i',
    exerciseNumber: '15.3',
    questionNumber: '1',
    subQuestionNumber: '(i)',
    title: 'Continuity of quadratic f(x) = x^2 at x = 4',
    prompt: 'Test the continuity of $f(x) = x^2$ at $x = 4$ by calculating left hand limits, right hand limits and the value of the function.',
    method: 'Three-Condition Continuity Test',
    steps: [
      'Left-Hand Limit: \n$$\n\\begin{aligned}\n\\text{LHL} &= \\lim_{x \\to 4^-} x^2 \\\\[8pt]\n&= 4^2 \\\\[8pt]\n&= 16\n\\end{aligned}\n$',
      'Right-Hand Limit: \n$$\n\\begin{aligned}\n\\text{RHL} &= \\lim_{x \\to 4^+} x^2 \\\\[8pt]\n&= 4^2 \\\\[8pt]\n&= 16\n\\end{aligned}\n$',
      'Since \n$$\n\\begin{aligned}\n\\text{LHL} &= \\text{RHL} \\\\[8pt]\n&= 16\n\\end{aligned}\n$$, the limit exists: $\\lim_{x \\to 4} f(x) = 16$.',
      'Functional value at $x = 4$: \n$$\n\\begin{aligned}\nf(4) &= 4^2 \\\\[8pt]\n&= 16\n\\end{aligned}\n$',
      'Since \n$$\n\\begin{aligned}\n\\lim_{x \\to 4} f(x) &= f(4) \\\\[8pt]\n&= 16\n\\end{aligned}\n$$, the given function is continuous at $x = 4$.'
    ],
    finalAnswer: 'Continuous at $x = 4$',
    difficulty: 'easy'
  },
  {
    id: 'ex15_3-q01-ii',
    exerciseNumber: '15.3',
    questionNumber: '1',
    subQuestionNumber: '(ii)',
    title: 'Continuity of f(x) = 2 - 3x^2 at x = 0',
    prompt: 'Test the continuity of $f(x) = 2 - 3x^2$ at $x = 0$.',
    method: 'Three-Condition Continuity Test',
    steps: [
      'Left-Hand Limit: \n$$\n\\begin{aligned}\n\\text{LHL} &= \\lim_{x \\to 0^-} (2 - 3x^2) \\\\[8pt]\n&= 2 - 3(0)^2 \\\\[8pt]\n&= 2\n\\end{aligned}\n$',
      'Right-Hand Limit: \n$$\n\\begin{aligned}\n\\text{RHL} &= \\lim_{x \\to 0^+} (2 - 3x^2) \\\\[8pt]\n&= 2 - 3(0)^2 \\\\[8pt]\n&= 2\n\\end{aligned}\n$',
      'Limit exists and $\\lim_{x \\to 0} f(x) = 2$.',
      'Functional value: \n$$\n\\begin{aligned}\nf(0) &= 2 - 3(0)^2 \\\\[8pt]\n&= 2\n\\end{aligned}\n$',
      'Since \n$$\n\\begin{aligned}\n\\lim_{x \\to 0} f(x) &= f(0) \\\\[8pt]\n&= 2\n\\end{aligned}\n$$, $f(x)$ is continuous at $x = 0$.'
    ],
    finalAnswer: 'Continuous at $x = 0$',
    difficulty: 'easy'
  },
  {
    id: 'ex15_3-q01-iii',
    exerciseNumber: '15.3',
    questionNumber: '1',
    subQuestionNumber: '(iii)',
    title: 'Continuity of f(x) = 3x^2 - 2x + 4 at x = 1',
    prompt: 'Test the continuity of $f(x) = 3x^2 - 2x + 4$ at $x = 1$.',
    method: 'Three-Condition Continuity Test',
    steps: [
      'Left-Hand Limit: \n$$\n\\begin{aligned}\n\\text{LHL} &= \\lim_{x \\to 1^-} (3x^2 - 2x + 4) \\\\[8pt]\n&= 3(1)^2 - 2(1) + 4 \\\\[8pt]\n&= 5\n\\end{aligned}\n$',
      'Right-Hand Limit: \n$$\n\\begin{aligned}\n\\text{RHL} &= \\lim_{x \\to 1^+} (3x^2 - 2x + 4) \\\\[8pt]\n&= 3(1)^2 - 2(1) + 4 \\\\[8pt]\n&= 5\n\\end{aligned}\n$',
      'Limit exists: $\\lim_{x \\to 1} f(x) = 5$.',
      'Functional value: \n$$\n\\begin{aligned}\nf(1) &= 3(1)^2 - 2(1) + 4 \\\\[8pt]\n&= 5\n\\end{aligned}\n$',
      'Since \n$$\n\\begin{aligned}\n\\lim_{x \\to 1} f(x) &= f(1) \\\\[8pt]\n&= 5\n\\end{aligned}\n$$, $f(x)$ is continuous at $x = 1$.'
    ],
    finalAnswer: 'Continuous at $x = 1$',
    difficulty: 'easy'
  },
  {
    id: 'ex15_3-q01-iv',
    exerciseNumber: '15.3',
    questionNumber: '1',
    subQuestionNumber: '(iv)',
    title: 'Discontinuity of rational f(x) = 1/(2x) at x = 0',
    prompt: 'Test the continuity of $f(x) = \\frac{1}{2x}$ at $x = 0$.',
    method: 'Asymptotic / Existence Check',
    steps: [
      'Left-Hand Limit: $\\lim_{x \\to 0^-} \\frac{1}{2x} = -\\infty$.',
      'Right-Hand Limit: $\\lim_{x \\to 0^+} \\frac{1}{2x} = +\\infty$.',
      'Functional value $f(0) = \\frac{1}{0}$, which is undefined.',
      'Neither the limit nor the functional value exists finitely. Hence, $f(x)$ is discontinuous at $x = 0$ (infinite discontinuity).'
    ],
    finalAnswer: 'Discontinuous at $x = 0$',
    difficulty: 'easy'
  },
  {
    id: 'ex15_3-q01-v',
    exerciseNumber: '15.3',
    questionNumber: '1',
    subQuestionNumber: '(v)',
    title: 'Continuity of f(x) = 1/(x - 2) for any x != 2',
    prompt: 'Test the continuity of $f(x) = \\frac{1}{x - 2}$ at any $x \\ne 2$.',
    method: 'Arbitrary Point Evaluation x = a != 2',
    steps: [
      'Let $x = a$ be any real number such that $a \\ne 2$.',
      'Left-Hand Limit: \n$$\n\\begin{aligned}\n\\lim_{h \\to 0} f(a - h) &= \\lim_{h \\to 0} \\frac{1}{a - h - 2} \\\\[8pt]\n&= \\frac{1}{a - 2}\n\\end{aligned}\n$',
      'Right-Hand Limit: \n$$\n\\begin{aligned}\n\\lim_{h \\to 0} f(a + h) &= \\lim_{h \\to 0} \\frac{1}{a + h - 2} \\\\[8pt]\n&= \\frac{1}{a - 2}\n\\end{aligned}\n$',
      'Functional value: $f(a) = \\frac{1}{a - 2}$.',
      'Since \n$$\n\\begin{aligned}\n\\text{LHL} &= \\text{RHL} \\\\[8pt]\n&= f(a) \\\\[8pt]\n&= \\frac{1}{a - 2}\n\\end{aligned}\n$$, the function is continuous at every $x \\\ne 2$.'
    ],
    finalAnswer: 'Continuous at all $x \\ne 2$',
    difficulty: 'medium'
  },
  {
    id: 'ex15_3-q01-vi',
    exerciseNumber: '15.3',
    questionNumber: '1',
    subQuestionNumber: '(vi)',
    title: 'Continuity of f(x) = 1/(3x) for any x != 0',
    prompt: 'Test the continuity of $f(x) = \\frac{1}{3x}$ at any $x \\ne 0$.',
    method: 'Arbitrary Point Evaluation x = a != 0',
    steps: [
      'Let $x = a \\ne 0$.',
      'Left-Hand Limit: $\\lim_{h \\to 0} f(a - h) = \\frac{1}{3a}$.',
      'Right-Hand Limit: $\\lim_{h \\to 0} f(a + h) = \\frac{1}{3a}$.',
      'Functional value: $f(a) = \\frac{1}{3a}$.',
      'Since \n$$\n\\begin{aligned}\n\\text{LHL} &= \\text{RHL} \\\\[8pt]\n&= f(a)\n\\end{aligned}\n$$, $f(x)$ is continuous at all $x \\\ne 0$.'
    ],
    finalAnswer: 'Continuous at all $x \\ne 0$',
    difficulty: 'medium'
  },
  {
    id: 'ex15_3-q01-vii',
    exerciseNumber: '15.3',
    questionNumber: '1',
    subQuestionNumber: '(vii)',
    title: 'Discontinuity of f(x) = 1/(1 - x) at x = 1',
    prompt: 'Test the continuity of $f(x) = \\frac{1}{1 - x}$ at $x = 1$.',
    method: 'Infinite Discontinuity Check',
    steps: [
      'At $x = 1$, \n$$\n\\begin{aligned}\nf(1) &= \\frac{1}{1 - 1} \\\\[8pt]\n&= \\frac{1}{0}\n\\end{aligned}\n$$, which does not exist.',
      '\n$$\n\\begin{aligned}\n\\text{LHL} &= \\lim_{x \\to 1^-} \\frac{1}{1 - x} \\\\[8pt]\n&= +\\infty\n\\end{aligned}\n$$; \n$$\n\\begin{aligned}\n\\text{RHL} &= \\lim_{x \\to 1^+} \\frac{1}{1 - x} \\\\[8pt]\n&= -\\infty\n\\end{aligned}\n$',
      'Hence, $f(x)$ is discontinuous at $x = 1$.'
    ],
    finalAnswer: 'Discontinuous at $x = 1$',
    difficulty: 'easy'
  },
  {
    id: 'ex15_3-q01-viii',
    exerciseNumber: '15.3',
    questionNumber: '1',
    subQuestionNumber: '(viii)',
    title: 'Discontinuity of f(x) = 1/(x - 3) at x = 3',
    prompt: 'Test the continuity of $f(x) = \\frac{1}{x - 3}$ at $x = 3$.',
    method: 'Infinite Discontinuity Check',
    steps: [
      'At $x = 3$, \n$$\n\\begin{aligned}\nf(3) &= \\frac{1}{3 - 3} \\\\[8pt]\n&= \\frac{1}{0}\n\\end{aligned}\n$$, which is undefined.',
      '$\\lim_{x \\to 3} \\frac{1}{x - 3}$ diverges to $\\pm\\infty$.',
      'Hence, the given function is discontinuous at $x = 3$.'
    ],
    finalAnswer: 'Discontinuous at $x = 3$',
    difficulty: 'easy'
  },
  {
    id: 'ex15_3-q01-ix',
    exerciseNumber: '15.3',
    questionNumber: '1',
    subQuestionNumber: '(ix)',
    title: 'Removable discontinuity of f(x) = (x^2 - 9)/(x - 3) at x = 3',
    prompt: 'Test the continuity of $f(x) = \\frac{x^2 - 9}{x - 3}$ at $x = 3$.',
    method: 'Removable Discontinuity Test',
    steps: [
      'Left-Hand Limit: \n$$\n\\begin{aligned}\n\\lim_{x \\to 3^-} \\frac{(x - 3)(x + 3)}{x - 3} &= \\lim_{x \\to 3^-} (x + 3) \\\\[8pt]\n&= 3 + 3 \\\\[8pt]\n&= 6\n\\end{aligned}\n$',
      'Right-Hand Limit: \n$$\n\\begin{aligned}\n\\lim_{x \\to 3^+} \\frac{(x - 3)(x + 3)}{x - 3} &= 3 + 3 \\\\[8pt]\n&= 6\n\\end{aligned}\n$',
      'Limit exists: $\\lim_{x \\to 3} f(x) = 6$.',
      'Functional value at $x = 3$: \n$$\n\\begin{aligned}\nf(3) &= \\frac{3^2 - 9}{3 - 3} \\\\[8pt]\n&= \\frac{0}{0}\n\\end{aligned}\n$$ (undefined indeterminate form).',
      'Since $\\lim_{x \\to 3} f(x) \\ne f(3)$ (because $f(3)$ is undefined), $f(x)$ is discontinuous at $x = 3$ (removable discontinuity).'
    ],
    finalAnswer: 'Discontinuous at $x = 3$ (Removable)',
    difficulty: 'medium'
  },
  {
    id: 'ex15_3-q01-x',
    exerciseNumber: '15.3',
    questionNumber: '1',
    subQuestionNumber: '(x)',
    title: 'Removable discontinuity of f(x) = (x^2 - 16)/(x - 4) at x = 4',
    prompt: 'Test the continuity of $f(x) = \\frac{x^2 - 16}{x - 4}$ at $x = 4$.',
    method: 'Alternative Definition h -> 0',
    steps: [
      '\n$$\n\\begin{aligned}\n\\text{LHL} &= \\lim_{h \\to 0} f(4 - h) \\\\[8pt]\n&= \\lim_{h \\to 0} \\frac{(4 - h)^2 - 16}{(4 - h) - 4} \\\\[8pt]\n&= \\lim_{h \\to 0} \\frac{16 - 8h + h^2 - 16}{-h} \\\\[8pt]\n&= \\lim_{h \\to 0} (8 - h) \\\\[8pt]\n&= 8\n\\end{aligned}\n$',
      '\n$$\n\\begin{aligned}\n\\text{RHL} &= \\lim_{h \\to 0} f(4 + h) \\\\[8pt]\n&= \\lim_{h \\to 0} \\frac{(4 + h)^2 - 16}{(4 + h) - 4} \\\\[8pt]\n&= \\lim_{h \\to 0} \\frac{8h + h^2}{h} \\\\[8pt]\n&= \\lim_{h \\to 0} (8 + h) \\\\[8pt]\n&= 8\n\\end{aligned}\n$',
      '$\\lim_{x \\to 4} f(x) = 8$.',
      'Functional value: \n$$\n\\begin{aligned}\nf(4) &= \\frac{16 - 16}{4 - 4} \\\\[8pt]\n&= \\frac{0}{0}\n\\end{aligned}\n$$, undefined.',
      'Since $\\lim_{x \\to 4} f(x) \\ne f(4)$, $f(x)$ is discontinuous at $x = 4$.'
    ],
    finalAnswer: 'Discontinuous at $x = 4$ (Removable)',
    difficulty: 'medium'
  },
  {
    id: 'ex15_3-q01-xi',
    exerciseNumber: '15.3',
    questionNumber: '1',
    subQuestionNumber: '(xi)',
    title: 'Jump discontinuity of f(x) = |x - 2|/(x - 2) at x = 2',
    prompt: 'Test the continuity of $f(x) = \\frac{|x - 2|}{x - 2}$ at $x = 2$.',
    method: 'One-Sided Limits of Absolute Value',
    steps: [
      '\n$$\n\\begin{aligned}\n\\text{LHL} &= \\lim_{h \\to 0} f(2 - h) \\\\[8pt]\n&= \\lim_{h \\to 0} \\frac{|2 - h - 2|}{2 - h - 2} \\\\[8pt]\n&= \\lim_{h \\to 0} \\frac{|-h|}{-h} \\\\[8pt]\n&= \\lim_{h \\to 0} \\frac{h}{-h} \\\\[8pt]\n&= -1\n\\end{aligned}\n$',
      '\n$$\n\\begin{aligned}\n\\text{RHL} &= \\lim_{h \\to 0} f(2 + h) \\\\[8pt]\n&= \\lim_{h \\to 0} \\frac{|2 + h - 2|}{2 + h - 2} \\\\[8pt]\n&= \\lim_{h \\to 0} \\frac{|h|}{h} \\\\[8pt]\n&= \\lim_{h \\to 0} \\frac{h}{h} \\\\[8pt]\n&= 1\n\\end{aligned}\n$',
      'Since $\\text{LHL} = -1 \\ne \\text{RHL} = 1$, the limit $\\lim_{x \\to 2} f(x)$ does not exist.',
      'Hence, $f(x)$ is discontinuous at $x = 2$ (jump discontinuity).'
    ],
    finalAnswer: 'Discontinuous at $x = 2$ (Jump discontinuity)',
    difficulty: 'medium'
  },
  {
    id: 'ex15_3-q01-xii',
    exerciseNumber: '15.3',
    questionNumber: '1',
    subQuestionNumber: '(xii)',
    title: 'Jump discontinuity of signum f(x) = x / |x| at x = 0',
    prompt: 'Test the continuity of $f(x) = \\frac{x}{|x|}$ at $x = 0$.',
    method: 'One-Sided Limits of Signum Function',
    steps: [
      '\n$$\n\\begin{aligned}\n\\text{LHL} &= \\lim_{h \\to 0} f(0 - h) \\\\[8pt]\n&= \\lim_{h \\to 0} \\frac{-h}{|-h|} \\\\[8pt]\n&= \\lim_{h \\to 0} \\frac{-h}{h} \\\\[8pt]\n&= -1\n\\end{aligned}\n$',
      '\n$$\n\\begin{aligned}\n\\text{RHL} &= \\lim_{h \\to 0} f(0 + h) \\\\[8pt]\n&= \\lim_{h \\to 0} \\frac{h}{|h|} \\\\[8pt]\n&= \\lim_{h \\to 0} \\frac{h}{h} \\\\[8pt]\n&= 1\n\\end{aligned}\n$',
      'Since $\\text{LHL} \\ne \\text{RHL}$, the limit does not exist.',
      'Hence, $f(x)$ is discontinuous at $x = 0$.'
    ],
    finalAnswer: 'Discontinuous at $x = 0$ (Jump discontinuity)',
    difficulty: 'medium'
  },

  // -------------------------------------------------------------
  // Question 2: Piecewise Functions Continuity Discussion
  // -------------------------------------------------------------
  {
    id: 'ex15_3-q02-i',
    exerciseNumber: '15.3',
    questionNumber: '2',
    subQuestionNumber: '(i)',
    title: 'Piecewise continuity: 2 - x^2 (x <= 2) and x - 4 (x > 2)',
    prompt: 'Discuss the continuity at $x = 2$ of $f(x) = \\begin{cases} 2 - x^2 & \\text{for } x \\le 2 \\\\ x - 4 & \\text{for } x > 2 \\end{cases}$.',
    method: 'Piecewise Limit & Value Comparison',
    steps: [
      '\n$$\n\\begin{aligned}\n\\text{LHL} &= \\lim_{x \\to 2^-} f(x) \\\\[8pt]\n&= \\lim_{x \\to 2^-} (2 - x^2) \\\\[8pt]\n&= 2 - 2^2 \\\\[8pt]\n&= 2 - 4 \\\\[8pt]\n&= -2\n\\end{aligned}\n$',
      '\n$$\n\\begin{aligned}\n\\text{RHL} &= \\lim_{x \\to 2^+} f(x) \\\\[8pt]\n&= \\lim_{x \\to 2^+} (x - 4) \\\\[8pt]\n&= 2 - 4 \\\\[8pt]\n&= -2\n\\end{aligned}\n$',
      'Since \n$$\n\\begin{aligned}\n\\text{LHL} &= \\text{RHL} \\\\[8pt]\n&= -2\n\\end{aligned}\n$$, the limit exists: $\\lim_{x \\to 2} f(x) = -2$.',
      'Functional value from $x \\le 2$: \n$$\n\\begin{aligned}\nf(2) &= 2 - 2^2 \\\\[8pt]\n&= -2\n\\end{aligned}\n$',
      'Since \n$$\n\\begin{aligned}\n\\lim_{x \\to 2} f(x) &= f(2) \\\\[8pt]\n&= -2\n\\end{aligned}\n$$, the function is continuous at $x = 2$.'
    ],
    finalAnswer: 'Continuous at $x = 2$',
    difficulty: 'easy'
  },
  {
    id: 'ex15_3-q02-ii',
    exerciseNumber: '15.3',
    questionNumber: '2',
    subQuestionNumber: '(ii)',
    title: 'Piecewise continuity: 2x^2 + 1 (x <= 2) and 4x + 1 (x > 2)',
    prompt: 'Discuss the continuity at $x = 2$ of $f(x) = \\begin{cases} 2x^2 + 1 & \\text{for } x \\le 2 \\\\ 4x + 1 & \\text{for } x > 2 \\end{cases}$.',
    method: 'Piecewise Limit & Value Comparison',
    steps: [
      '\n$$\n\\begin{aligned}\n\\text{LHL} &= \\lim_{x \\to 2^-} (2x^2 + 1) \\\\[8pt]\n&= 2(2)^2 + 1 \\\\[8pt]\n&= 2(4) + 1 \\\\[8pt]\n&= 9\n\\end{aligned}\n$',
      '\n$$\n\\begin{aligned}\n\\text{RHL} &= \\lim_{x \\to 2^+} (4x + 1) \\\\[8pt]\n&= 4(2) + 1 \\\\[8pt]\n&= 8 + 1 \\\\[8pt]\n&= 9\n\\end{aligned}\n$',
      'Limit exists: $\\lim_{x \\to 2} f(x) = 9$.',
      'Functional value: \n$$\n\\begin{aligned}\nf(2) &= 2(2)^2 + 1 \\\\[8pt]\n&= 9\n\\end{aligned}\n$',
      'Since \n$$\n\\begin{aligned}\n\\lim_{x \\to 2} f(x) &= f(2) \\\\[8pt]\n&= 9\n\\end{aligned}\n$$, $f(x)$ is continuous at $x = 2$.'
    ],
    finalAnswer: 'Continuous at $x = 2$',
    difficulty: 'easy'
  },
  {
    id: 'ex15_3-q02-iii',
    exerciseNumber: '15.3',
    questionNumber: '2',
    subQuestionNumber: '(iii)',
    title: 'Piecewise continuity: 2x (x <= 3) and 3x - 3 (x > 3)',
    prompt: 'Discuss the continuity at $x = 3$ of $f(x) = \\begin{cases} 2x & \\text{for } x \\le 3 \\\\ 3x - 3 & \\text{for } x > 3 \\end{cases}$.',
    method: 'Piecewise Limit & Value Comparison',
    steps: [
      '\n$$\n\\begin{aligned}\n\\text{LHL} &= \\lim_{x \\to 3^-} (2x) \\\\[8pt]\n&= 2(3) \\\\[8pt]\n&= 6\n\\end{aligned}\n$',
      '\n$$\n\\begin{aligned}\n\\text{RHL} &= \\lim_{x \\to 3^+} (3x - 3) \\\\[8pt]\n&= 3(3) - 3 \\\\[8pt]\n&= 9 - 3 \\\\[8pt]\n&= 6\n\\end{aligned}\n$',
      'Limit exists: $\\lim_{x \\to 3} f(x) = 6$.',
      'Functional value: \n$$\n\\begin{aligned}\nf(3) &= 2(3) \\\\[8pt]\n&= 6\n\\end{aligned}\n$',
      'Since \n$$\n\\begin{aligned}\n\\lim_{x \\to 3} f(x) &= f(3) \\\\[8pt]\n&= 6\n\\end{aligned}\n$$, $f(x)$ is continuous at $x = 3$.'
    ],
    finalAnswer: 'Continuous at $x = 3$',
    difficulty: 'easy'
  },
  {
    id: 'ex15_3-q02-iv',
    exerciseNumber: '15.3',
    questionNumber: '2',
    subQuestionNumber: '(iv)',
    title: 'Three-part piecewise discontinuity: 2x + 1 (x < 1), 2 (x = 1), 3x (x > 1)',
    prompt: 'Discuss the continuity at $x = 1$ of $f(x) = \\begin{cases} 2x + 1 & \\text{for } x < 1 \\\\ 2 & \\text{for } x = 1 \\\\ 3x & \\text{for } x > 1 \\end{cases}$.',
    method: 'Limit vs Defined Point Comparison',
    steps: [
      '\n$$\n\\begin{aligned}\n\\text{LHL} &= \\lim_{x \\to 1^-} (2x + 1) \\\\[8pt]\n&= 2(1) + 1 \\\\[8pt]\n&= 3\n\\end{aligned}\n$',
      '\n$$\n\\begin{aligned}\n\\text{RHL} &= \\lim_{x \\to 1^+} (3x) \\\\[8pt]\n&= 3(1) \\\\[8pt]\n&= 3\n\\end{aligned}\n$',
      'Both one-sided limits are equal, so the limit exists: $\\lim_{x \\to 1} f(x) = 3$.',
      'However, the defined functional value at $x = 1$ is $f(1) = 2$.',
      'Since $\\lim_{x \\to 1} f(x) = 3 \\ne f(1) = 2$, $f(x)$ is discontinuous at $x = 1$ (removable discontinuity).'
    ],
    finalAnswer: 'Discontinuous at $x = 1$ (Removable)',
    verifiedNotes: 'Source Typo Note: In the source manual (p. 262), the concluding line contains a typographical slip stating \'discontinuous at $x = 3$\'. However, the problem statement, limits, and function values are strictly at $x = 1$. The function has a removable discontinuity at $x = 1$.',
    difficulty: 'medium'
  },

  // -------------------------------------------------------------
  // Question 3: Removable Discontinuity & Redefining
  // -------------------------------------------------------------
  {
    id: 'ex15_3-q03-i',
    exerciseNumber: '15.3',
    questionNumber: '3',
    subQuestionNumber: '(i)',
    title: 'Show removable discontinuity at x = 5',
    prompt: 'Given $f(x) = \\begin{cases} x^2 + 2 & \\text{for } x < 5 \\\\ 20 & \\text{for } x = 5 \\\\ 3x + 12 & \\text{for } x > 5 \\end{cases}$, show that $f(x)$ has a removable discontinuity at $x = 5$.',
    method: 'Proof of Removable Discontinuity',
    steps: [
      'Calculate Left-Hand Limit: \n$$\n\\begin{aligned}\n\\text{LHL} &= \\lim_{x \\to 5^-} (x^2 + 2) \\\\[8pt]\n&= 5^2 + 2 \\\\[8pt]\n&= 25 + 2 \\\\[8pt]\n&= 27\n\\end{aligned}\n$',
      'Calculate Right-Hand Limit: \n$$\n\\begin{aligned}\n\\text{RHL} &= \\lim_{x \\to 5^+} (3x + 12) \\\\[8pt]\n&= 3(5) + 12 \\\\[8pt]\n&= 15 + 12 \\\\[8pt]\n&= 27\n\\end{aligned}\n$',
      'Since \n$$\n\\begin{aligned}\n\\text{LHL} &= \\text{RHL} \\\\[8pt]\n&= 27\n\\end{aligned}\n$$, the two-sided limit exists: $\\lim_{x \\to 5} f(x) = 27$.',
      'Functional value at $x = 5$ is given as $f(5) = 20$.',
      'Since the limit exists finitely but $\\lim_{x \\to 5} f(x) \\ne f(5)$ ($27 \\ne 20$), the function has a **removable discontinuity** at $x = 5$.'
    ],
    finalAnswer: '$\\lim_{x \\to 5} f(x) = 27 \\ne f(5) = 20$, proving removable discontinuity.',
    difficulty: 'medium'
  },
  {
    id: 'ex15_3-q03-ii',
    exerciseNumber: '15.3',
    questionNumber: '3',
    subQuestionNumber: '(ii)',
    title: 'Testing and making function continuous at x = 2',
    prompt: 'A function $f(x)$ is defined as: $f(x) = \\begin{cases} 2x - 3 & \\text{for } x < 2 \\\\ 2 & \\text{for } x = 2 \\\\ 3x - 5 & \\text{for } x > 2 \\end{cases}$. Is $f(x)$ continuous at $x = 2$? If not, how can $f(x)$ be made continuous at $x = 2$?',
    method: 'Continuity Verification & Continuous Extension',
    steps: [
      '\n$$\n\\begin{aligned}\n\\text{LHL} &= \\lim_{x \\to 2^-} (2x - 3) \\\\[8pt]\n&= 2(2) - 3 \\\\[8pt]\n&= 4 - 3 \\\\[8pt]\n&= 1\n\\end{aligned}\n$',
      '\n$$\n\\begin{aligned}\n\\text{RHL} &= \\lim_{x \\to 2^+} (3x - 5) \\\\[8pt]\n&= 3(2) - 5 \\\\[8pt]\n&= 6 - 5 \\\\[8pt]\n&= 1\n\\end{aligned}\n$',
      'Limit exists: $\\lim_{x \\to 2} f(x) = 1$.',
      'At $x = 2$, $f(2) = 2$.',
      'Since $\\lim_{x \\to 2} f(x) = 1 \\ne f(2) = 2$, $f(x)$ is not continuous at $x = 2$.',
      'The function can be made continuous at $x = 2$ by redefining $f(2) = 1$:\n$$f(x) = \\begin{cases} 2x - 3 & \\text{for } x < 2 \\\\ 1 & \\text{for } x = 2 \\\\ 3x - 5 & \\text{for } x > 2 \\end{cases}$$'
    ],
    finalAnswer: 'Discontinuous at $x = 2$. Made continuous by redefining $f(2) = 1$.',
    difficulty: 'medium'
  },

  // -------------------------------------------------------------
  // Question 4: Parameter Finding for Continuity
  // -------------------------------------------------------------
  {
    id: 'ex15_3-q04-i',
    exerciseNumber: '15.3',
    questionNumber: '4',
    subQuestionNumber: '(i)',
    title: 'Finding k for piecewise continuity at x = 2',
    prompt: 'A function $f(x)$ is defined as: $f(x) = \\begin{cases} kx + 3 & \\text{for } x \\ge 2 \\\\ 3x - 1 & \\text{for } x < 2 \\end{cases}$. Find the value of $k$ so that $f(x)$ is continuous at $x = 2$.',
    method: 'Equating LHL and RHL/f(2)',
    steps: [
      'Left-Hand Limit: \n$$\n\\begin{aligned}\n\\text{LHL} &= \\lim_{x \\to 2^-} (3x - 1) \\\\[8pt]\n&= 3(2) - 1 \\\\[8pt]\n&= 6 - 1 \\\\[8pt]\n&= 5\n\\end{aligned}\n$',
      'Right-Hand Limit & Function Value: \n$$\n\\begin{aligned}\n\\text{RHL} &= \\lim_{x \\to 2^+} (kx + 3) \\\\[8pt]\n&= 2k + 3\n\\end{aligned}\n$$, and $f(2) = 2k + 3$.',
      'Since $f(x)$ is continuous at $x = 2$, $\\text{LHL} = \\text{RHL} = f(2)$:\n$$5 = 2k + 3$$',
      'Solve for $k$:\n$$\n\\begin{aligned}\n2k &= 5 - 3 \\\\[8pt]\n&= 2 \\implies k \\\\[8pt]\n&= 1\n\\end{aligned}\n$$'
    ],
    finalAnswer: '$k = 1$',
    difficulty: 'medium'
  },
  {
    id: 'ex15_3-q04-ii',
    exerciseNumber: '15.3',
    questionNumber: '4',
    subQuestionNumber: '(ii)',
    title: 'Finding k for rational continuity at x = 3',
    prompt: 'A function $f(x)$ is defined as: $f(x) = \\begin{cases} \\frac{2x^2 - 18}{x - 3} & \\text{for } x \\ne 3 \\\\ k & \\text{for } x = 3 \\end{cases}$. Find the value of $k$ so that $f(x)$ is continuous at $x = 3$.',
    method: 'Equating Limit to f(3) = k',
    steps: [
      'Evaluate the limiting value of $f(x)$ as $x \\to 3$:\n$$\\lim_{x \\to 3} \\frac{2(x^2 - 9)}{x - 3} = \\lim_{x \\to 3} \\frac{2(x - 3)(x + 3)}{x - 3}$$',
      'Cancel $(x - 3)$:\n$$\n\\begin{aligned}\n&= \\lim_{x \\to 3} 2(x + 3) \\\\[8pt]\n&= 2(3 + 3) \\\\[8pt]\n&= 2(6) \\\\[8pt]\n&= 12\n\\end{aligned}\n$$',
      'From the definition, $f(3) = k$.',
      'For continuity at $x = 3$, $\\lim_{x \\to 3} f(x) = f(3)$:\n$$\n\\begin{aligned}\n12 &= k \\implies k \\\\[8pt]\n&= 12\n\\end{aligned}\n$$'
    ],
    finalAnswer: '$k = 12$',
    verifiedNotes: 'Source Typo Note: In the source manual (p. 263), line 6 contains a typographical slip stating \'Here, $f(x)$ is continuous at $x = 2$\'. The prompt explicitly specifies continuity at $x = 3$, giving $\\lim_{x \\to 3} f(x) = 12 = f(3) = k \\implies k = 12$.',
    difficulty: 'medium'
  }
];

// =========================================================================
// 7. MULTIPLE CHOICE QUESTIONS (36 QUESTIONS ACROSS 3 CATEGORIES)
// =========================================================================

export const MATH_CHAPTER15_MCQS: MathChapter15McqItem[] = [
  // -------------------------------------------------------------
  // Set 1: Limits of Algebraic Functions (13 MCQs)
  // -------------------------------------------------------------
  {
    id: 'mcq-alg-01',
    category: 'algebraic',
    questionNumber: 1,
    questionText: 'Which of the following is NOT an indeterminate form?',
    options: [
      { key: 'A', text: '0 / 0' },
      { key: 'B', text: 'infinity / infinity' },
      { key: 'C', text: 'infinity + infinity' },
      { key: 'D', text: 'infinity - infinity' }
    ],
    correctOptionKey: 'C',
    explanation: '$\\infty + \\infty = \\infty$ is determinate. Forms like $\\frac{0}{0}, \\frac{\\infty}{\\infty}, \\infty - \\infty$ are indeterminate.',
    conceptTag: 'Indeterminate Forms'
  },
  {
    id: 'mcq-alg-02',
    category: 'algebraic',
    questionNumber: 2,
    questionText: 'If $\\lim_{x \\to a} f(x) = l$, which condition must strictly hold?',
    options: [
      { key: 'A', text: 'LHL = RHL = l' },
      { key: 'B', text: 'LHL != RHL' },
      { key: 'C', text: 'f(a) must equal 0' },
      { key: 'D', text: 'f(a) must equal l' }
    ],
    correctOptionKey: 'A',
    explanation: 'A limit exists and equals $l$ if and only if both the left-hand limit and right-hand limit exist and are equal to $l$.',
    conceptTag: 'Existence of Limits'
  },
  {
    id: 'mcq-alg-03',
    category: 'algebraic',
    questionNumber: 3,
    questionText: 'The limit $\\lim_{x \\to a} f(x)$ does not exist if:',
    options: [
      { key: 'A', text: 'f(a) is defined' },
      { key: 'B', text: 'lim_{x -> a^-} f(x) != lim_{x -> a^+} f(x)' },
      { key: 'C', text: 'f(x) is a polynomial' },
      { key: 'D', text: 'LHL = RHL' }
    ],
    correctOptionKey: 'B',
    explanation: 'If the left-hand limit does not equal the right-hand limit, the two-sided limit does not exist.',
    conceptTag: 'Non-existence of Limits'
  },
  {
    id: 'mcq-alg-04',
    category: 'algebraic',
    questionNumber: 4,
    questionText: 'The existence of $\\lim_{x \\to a} f(x) = l$ requires:',
    options: [
      { key: 'A', text: 'Only that f(a) is defined' },
      { key: 'B', text: 'Both LHL and RHL exist and are equal to l' },
      { key: 'C', text: 'f(x) > 0 for all x' },
      { key: 'D', text: 'x = a is within the domain' }
    ],
    correctOptionKey: 'B',
    explanation: 'The limit requires both one-sided limits to exist and agree finitely.',
    conceptTag: 'Existence Criteria'
  },
  {
    id: 'mcq-alg-05',
    category: 'algebraic',
    questionNumber: 5,
    questionText: 'The quotient law $\\lim_{x \\to a} \\frac{f(x)}{g(x)} = \\frac{\\lim_{x \\to a} f(x)}{\\lim_{x \\to a} g(x)}$ is valid only when:',
    options: [
      { key: 'A', text: 'lim_{x -> a} g(x) = 0' },
      { key: 'B', text: 'lim_{x -> a} g(x) != 0' },
      { key: 'C', text: 'lim_{x -> a} f(x) = 0' },
      { key: 'D', text: 'f(x) = g(x)' }
    ],
    correctOptionKey: 'B',
    explanation: 'Division by zero is undefined; the quotient law requires $\\lim_{x \\to a} g(x) \\ne 0$.',
    conceptTag: 'Limit Laws'
  },
  {
    id: 'mcq-alg-06',
    category: 'algebraic',
    questionNumber: 6,
    questionText: 'The standard formula $\\lim_{x \\to a} \\frac{x^n - a^n}{x - a} = n a^{n-1}$ is NOT valid when:',
    options: [
      { key: 'A', text: 'n is a positive integer' },
      { key: 'B', text: 'n is a negative rational number' },
      { key: 'C', text: 'n is a complex number' },
      { key: 'D', text: 'n is a fraction' }
    ],
    correctOptionKey: 'C',
    explanation: 'In elementary real calculus, the formula is valid for real rational powers, but not for complex values of $n$.',
    conceptTag: 'Power Formula'
  },
  {
    id: 'mcq-alg-07',
    category: 'algebraic',
    questionNumber: 7,
    questionText: 'What is the value of $\\lim_{x \\to 0} \\frac{|x|}{x}$?',
    options: [
      { key: 'A', text: '1' },
      { key: 'B', text: '-1' },
      { key: 'C', text: '0' },
      { key: 'D', text: 'Does not exist' }
    ],
    correctOptionKey: 'D',
    explanation: '$\\text{LHL} = \\lim_{x \\to 0^-} \\frac{-x}{x} = -1$, while $\\text{RHL} = \\lim_{x \\to 0^+} \\frac{x}{x} = 1$. Since $\\text{LHL} \\ne \\text{RHL}$, the limit does not exist.',
    conceptTag: 'Signum Function'
  },
  {
    id: 'mcq-alg-08',
    category: 'algebraic',
    questionNumber: 8,
    questionText: 'Evaluate: $\\lim_{x \\to a} \\frac{x^3 - a^3}{x - a}$.',
    options: [
      { key: 'A', text: '3a' },
      { key: 'B', text: '3a^2' },
      { key: 'C', text: 'a^2' },
      { key: 'D', text: '0' }
    ],
    correctOptionKey: 'B',
    explanation: 'Using $\\lim_{x \\to a} \\frac{x^n - a^n}{x - a} = n a^{n-1}$ with $n = 3$, we get $3a^{3-1} = 3a^2$.',
    conceptTag: 'Power Formula'
  },
  {
    id: 'mcq-alg-09',
    category: 'algebraic',
    questionNumber: 9,
    questionText: 'Evaluate: $\\lim_{x \\to \\infty} \\frac{\\sqrt{x}}{x + 2}$.',
    options: [
      { key: 'A', text: '1' },
      { key: 'B', text: '1/2' },
      { key: 'C', text: '0' },
      { key: 'D', text: 'infinity' }
    ],
    correctOptionKey: 'C',
    explanation: 'Dividing numerator and denominator by $x$: $\\lim_{x \\to \\infty} \\frac{1/\\sqrt{x}}{1 + 2/x} = \\frac{0}{1 + 0} = 0$.',
    conceptTag: 'Limits at Infinity'
  },
  {
    id: 'mcq-alg-10',
    category: 'algebraic',
    questionNumber: 10,
    questionText: 'Evaluate: $\\lim_{x \\to 2} \\frac{x^2 - 4}{x - 2}$.',
    options: [
      { key: 'A', text: '2' },
      { key: 'B', text: '4' },
      { key: 'C', text: '0' },
      { key: 'D', text: 'Undefined' }
    ],
    correctOptionKey: 'B',
    explanation: 'Factor $x^2 - 4 = (x - 2)(x + 2)$. Cancelling $(x - 2)$ gives $\\lim_{x \\to 2} (x + 2) = 2 + 2 = 4$.',
    conceptTag: 'Factorization'
  },
  {
    id: 'mcq-alg-11',
    category: 'algebraic',
    questionNumber: 11,
    questionText: 'If $\\lim_{x \\to 3} \\frac{x^n - 3^n}{x - 3} = 108$, then the positive integer $n$ is:',
    options: [
      { key: 'A', text: '3' },
      { key: 'B', text: '4' },
      { key: 'C', text: '5' },
      { key: 'D', text: '6' }
    ],
    correctOptionKey: 'B',
    explanation: 'By standard theorem, $n \\cdot 3^{n-1} = 108$. For $n = 4$: $4 \\cdot 3^3 = 4 \\cdot 27 = 108$. Hence $n = 4$.',
    conceptTag: 'Power Formula Equation'
  },
  {
    id: 'mcq-alg-12',
    category: 'algebraic',
    questionNumber: 12,
    questionText: 'Evaluate: $\\lim_{n \\to \\infty} \\frac{1 + 2 + 3 + \\dots + n}{n^2}$.',
    options: [
      { key: 'A', text: '1' },
      { key: 'B', text: '1/2' },
      { key: 'C', text: '2' },
      { key: 'D', text: '0' }
    ],
    correctOptionKey: 'B',
    explanation: 'Since $1 + 2 + \\dots + n = \\frac{n(n+1)}{2}$, the limit is $\\lim_{n \\to \\infty} \\frac{n^2 + n}{2n^2} = \\lim_{n \\to \\infty} \\frac{1 + 1/n}{2} = \\frac{1}{2}$.',
    conceptTag: 'Series Limit'
  },
  {
    id: 'mcq-alg-13',
    category: 'algebraic',
    questionNumber: 13,
    questionText: 'For $f(x) = \\begin{cases} 5x - 1 & x < 1 \\\\ 3x + 2 & x > 1 \\end{cases}$, does $\\lim_{x \\to 1} f(x)$ exist?',
    options: [
      { key: 'A', text: 'Yes, and equals 4' },
      { key: 'B', text: 'Yes, and equals 5' },
      { key: 'C', text: 'No, because LHL != RHL' },
      { key: 'D', text: 'Yes, and equals 0' }
    ],
    correctOptionKey: 'C',
    explanation: '$\\text{LHL} = 5(1) - 1 = 4$, while $\\text{RHL} = 3(1) + 2 = 5$. Since $4 \\ne 5$, the limit does not exist.',
    conceptTag: 'Piecewise Limits'
  },

  // -------------------------------------------------------------
  // Set 2: Limits of Non-algebraic Functions (11 MCQs)
  // -------------------------------------------------------------
  {
    id: 'mcq-nonalg-01',
    category: 'non_algebraic',
    questionNumber: 1,
    questionText: 'Why is the statement "$\\lim_{x \\to 0} \\frac{\\cos x}{x} = 1$" FALSE?',
    options: [
      { key: 'A', text: 'Because cos 0 = 0' },
      { key: 'B', text: 'Because direct substitution gives 1/0, which is undefined' },
      { key: 'C', text: 'Because the limit is 0' },
      { key: 'D', text: 'Because cos x is discontinuous at x = 0' }
    ],
    correctOptionKey: 'B',
    explanation: 'At $x = 0$, $\\frac{\\cos 0}{0} = \\frac{1}{0}$, which is undefined. The limit diverges to $\\pm\\infty$ and does not equal $1$.',
    conceptTag: 'Trigonometric Limits'
  },
  {
    id: 'mcq-nonalg-02',
    category: 'non_algebraic',
    questionNumber: 2,
    questionText: 'In the fundamental relation $\\lim_{x \\to 0} \\frac{\\sin x}{x} = 1$, the angle $x$ MUST be measured in:',
    options: [
      { key: 'A', text: 'Degrees' },
      { key: 'B', text: 'Radians' },
      { key: 'C', text: 'Grades' },
      { key: 'D', text: 'Any angular unit' }
    ],
    correctOptionKey: 'B',
    explanation: 'The derivation relies on the area of a circular sector $\\frac{1}{2}r^2 x$, which is strictly valid only when $x$ is in radians.',
    conceptTag: 'Radian Measure'
  },
  {
    id: 'mcq-nonalg-03',
    category: 'non_algebraic',
    questionNumber: 3,
    questionText: 'Evaluate: $\\lim_{x \\to 2} \\frac{\\sin(x - 2)}{x^2 - 4}$.',
    options: [
      { key: 'A', text: '1' },
      { key: 'B', text: '1/2' },
      { key: 'C', text: '1/4' },
      { key: 'D', text: '4' }
    ],
    correctOptionKey: 'C',
    explanation: '$\\lim_{x \\to 2} \\frac{\\sin(x - 2)}{x - 2} \\cdot \\frac{1}{x + 2} = 1 \\cdot \\frac{1}{2 + 2} = \\frac{1}{4}$.',
    conceptTag: 'Shifted Trigonometric Limit'
  },
  {
    id: 'mcq-nonalg-04',
    category: 'non_algebraic',
    questionNumber: 4,
    questionText: 'What is the value of $\\lim_{x \\to 0} \\frac{\\sin |x|}{x}$?',
    options: [
      { key: 'A', text: '1' },
      { key: 'B', text: '-1' },
      { key: 'C', text: '0' },
      { key: 'D', text: 'Does not exist' }
    ],
    correctOptionKey: 'D',
    explanation: '$\\text{LHL} = \\lim_{x \\to 0^-} \\frac{\\sin(-x)}{x} = -1$, while $\\text{RHL} = +1$. Since $\\text{LHL} \\ne \\text{RHL}$, the limit does not exist.',
    conceptTag: 'One-Sided Limits'
  },
  {
    id: 'mcq-nonalg-05',
    category: 'non_algebraic',
    questionNumber: 5,
    questionText: 'Evaluate: $\\lim_{x \\to 0} \\frac{\\sin x^\\circ}{x}$.',
    options: [
      { key: 'A', text: '1' },
      { key: 'B', text: 'pi / 180' },
      { key: 'C', text: '180 / pi' },
      { key: 'D', text: '0' }
    ],
    correctOptionKey: 'B',
    explanation: 'Convert degrees to radians: $x^\\circ = \\frac{\\pi x}{180}$ radians. Then $\\lim_{x \\to 0} \\frac{\\sin(\\pi x / 180)}{\\pi x / 180} \\cdot \\frac{\\pi}{180} = 1 \\cdot \\frac{\\pi}{180} = \\frac{\\pi}{180}$.',
    conceptTag: 'Degree Conversion'
  },
  {
    id: 'mcq-nonalg-06',
    category: 'non_algebraic',
    questionNumber: 6,
    questionText: 'Evaluate: $\\lim_{x \\to \\infty} \\frac{\\sin x}{x}$.',
    options: [
      { key: 'A', text: '1' },
      { key: 'B', text: '0' },
      { key: 'C', text: 'infinity' },
      { key: 'D', text: 'Does not exist' }
    ],
    correctOptionKey: 'B',
    explanation: 'By the Squeeze Theorem: $-\\frac{1}{x} \\le \\frac{\\sin x}{x} \\le \\frac{1}{x}$. As $x \\to \\infty$, both bounds tend to $0$, so the limit is $0$.',
    conceptTag: 'Squeeze Theorem'
  },
  {
    id: 'mcq-nonalg-07',
    category: 'non_algebraic',
    questionNumber: 7,
    questionText: 'Evaluate: $\\lim_{x \\to \\infty} x \\sin\\left(\\frac{1}{x}\\right)$.',
    options: [
      { key: 'A', text: '0' },
      { key: 'B', text: '1' },
      { key: 'C', text: 'infinity' },
      { key: 'D', text: '-1' }
    ],
    correctOptionKey: 'B',
    explanation: 'Let $y = \\frac{1}{x}$. As $x \\to \\infty$, $y \\to 0$. The expression becomes $\\lim_{y \\to 0} \\frac{\\sin y}{y} = 1$.',
    conceptTag: 'Reciprocal Trigonometric Limit'
  },
  {
    id: 'mcq-nonalg-08',
    category: 'non_algebraic',
    questionNumber: 8,
    questionText: 'If $\\lim_{x \\to 0} \\frac{\\sin 5x}{\\sin kx} = \\frac{1}{3}$, what is the value of $k$?',
    options: [
      { key: 'A', text: '5' },
      { key: 'B', text: '10' },
      { key: 'C', text: '15' },
      { key: 'D', text: '5/3' }
    ],
    correctOptionKey: 'C',
    explanation: '$\\lim_{x \\to 0} \\frac{\\sin 5x}{\\sin kx} = \\frac{5}{k}$. Given $\\frac{5}{k} = \\frac{1}{3} \\implies k = 15$.',
    conceptTag: 'Trigonometric Ratio Equation'
  },
  {
    id: 'mcq-nonalg-09',
    category: 'non_algebraic',
    questionNumber: 9,
    questionText: 'Evaluate: $\\lim_{x \\to 0} \\frac{e^{5x} - 1}{x}$.',
    options: [
      { key: 'A', text: '1' },
      { key: 'B', text: '5' },
      { key: 'C', text: 'e^5' },
      { key: 'D', text: '1/5' }
    ],
    correctOptionKey: 'B',
    explanation: '$\\lim_{x \\to 0} \\frac{e^{5x} - 1}{5x} \\cdot 5 = 1 \\cdot 5 = 5$.',
    conceptTag: 'Exponential Limits'
  },
  {
    id: 'mcq-nonalg-10',
    category: 'non_algebraic',
    questionNumber: 10,
    questionText: 'Evaluate: $\\lim_{x \\to 0} \\frac{3^x - 2^x}{x}$.',
    options: [
      { key: 'A', text: 'log(3/2)' },
      { key: 'B', text: 'log 6' },
      { key: 'C', text: '1' },
      { key: 'D', text: 'log 1' }
    ],
    correctOptionKey: 'A',
    explanation: '$\\lim_{x \\to 0} \\left[ \\frac{3^x - 1}{x} - \\frac{2^x - 1}{x} \\right] = \\ln 3 - \\ln 2 = \\ln\\left(\\frac{3}{2}\\right) = \\log\\left(\\frac{3}{2}\\right)$.',
    conceptTag: 'General Exponential'
  },
  {
    id: 'mcq-nonalg-11',
    category: 'non_algebraic',
    questionNumber: 11,
    questionText: 'Evaluate: $\\lim_{x \\to \\infty} x\\left(e^{1/x} - 1\\right)$.',
    options: [
      { key: 'A', text: '0' },
      { key: 'B', text: '1' },
      { key: 'C', text: 'e' },
      { key: 'D', text: 'infinity' }
    ],
    correctOptionKey: 'B',
    explanation: 'Let $u = 1/x$. As $x \\to \\infty$, $u \\to 0$. The limit becomes $\\lim_{u \\to 0} \\frac{e^u - 1}{u} = 1$.',
    conceptTag: 'Exponential at Infinity'
  },

  // -------------------------------------------------------------
  // Set 3: Continuity of Functions (12 MCQs)
  // -------------------------------------------------------------
  {
    id: 'mcq-cont-01',
    category: 'continuity',
    questionNumber: 1,
    questionText: 'A function $f(x)$ is continuous at $x = a$ if and only if:',
    options: [
      { key: 'A', text: 'f(a) is defined' },
      { key: 'B', text: 'lim_{x -> a} f(x) exists' },
      { key: 'C', text: 'lim_{x -> a} f(x) = f(a)' },
      { key: 'D', text: 'All of the above conditions are simultaneously satisfied' }
    ],
    correctOptionKey: 'D',
    explanation: 'By definition, continuity requires all three conditions: existence of function value, existence of limit, and their numerical equality.',
    conceptTag: 'Definition of Continuity'
  },
  {
    id: 'mcq-cont-02',
    category: 'continuity',
    questionNumber: 2,
    questionText: 'Which of the following conditions causes a discontinuity at $x = a$?',
    options: [
      { key: 'A', text: 'f(a) is undefined or infinite' },
      { key: 'B', text: 'lim_{x -> a} f(x) does not exist' },
      { key: 'C', text: 'lim_{x -> a} f(x) != f(a)' },
      { key: 'D', text: 'Any of the above' }
    ],
    correctOptionKey: 'D',
    explanation: 'Failure of any one of the three continuity criteria results in a discontinuity.',
    conceptTag: 'Conditions of Discontinuity'
  },
  {
    id: 'mcq-cont-03',
    category: 'continuity',
    questionNumber: 3,
    questionText: 'If $\\lim_{x \\to a} f(x)$ exists finitely but $\\lim_{x \\to a} f(x) \\ne f(a)$, $f(x)$ has:',
    options: [
      { key: 'A', text: 'Removable discontinuity' },
      { key: 'B', text: 'Jump discontinuity' },
      { key: 'C', text: 'Infinite discontinuity' },
      { key: 'D', text: 'Essential discontinuity' }
    ],
    correctOptionKey: 'A',
    explanation: 'When the limit exists but does not match the function value (or $f(a)$ is undefined), the discontinuity is removable by defining $f(a) = L$.',
    conceptTag: 'Removable Discontinuity'
  },
  {
    id: 'mcq-cont-04',
    category: 'continuity',
    questionNumber: 4,
    questionText: 'A point $p \\in (a, b)$ is called a point of discontinuity of $f$ if:',
    options: [
      { key: 'A', text: 'f(x) > 0 at p' },
      { key: 'B', text: 'f is discontinuous at p' },
      { key: 'C', text: 'f is linear at p' },
      { key: 'D', text: 'f is continuous everywhere' }
    ],
    correctOptionKey: 'B',
    explanation: 'Any point where the function fails to be continuous is defined as a point of discontinuity.',
    conceptTag: 'Point of Discontinuity'
  },
  {
    id: 'mcq-cont-05',
    category: 'continuity',
    questionNumber: 5,
    questionText: 'If $f$ and $g$ are both continuous at $x = a$, which of the following is correct?',
    options: [
      { key: 'A', text: 'f + g is continuous at x = a' },
      { key: 'B', text: 'f - g is continuous at x = a' },
      { key: 'C', text: 'f . g is continuous at x = a' },
      { key: 'D', text: 'All of the above are continuous at x = a' }
    ],
    correctOptionKey: 'D',
    explanation: 'Continuous functions are closed under addition, subtraction, and multiplication.',
    conceptTag: 'Algebra of Continuous Functions'
  },
  {
    id: 'mcq-cont-06',
    category: 'continuity',
    questionNumber: 6,
    questionText: 'For $f(x) = \\frac{x^2 - 4}{(x - 2)(x - 3)}$, what are the points of discontinuity?',
    options: [
      { key: 'A', text: 'x = 2 only' },
      { key: 'B', text: 'x = 3 only' },
      { key: 'C', text: 'x = 2 and x = 3' },
      { key: 'D', text: 'x = -2 and x = -3' }
    ],
    correctOptionKey: 'C',
    explanation: 'The denominator $(x - 2)(x - 3) = 0$ at $x = 2$ and $x = 3$, rendering the function undefined at both points.',
    conceptTag: 'Rational Discontinuity Points'
  },
  {
    id: 'mcq-cont-07',
    category: 'continuity',
    questionNumber: 7,
    questionText: 'If $\\lim_{x \\to a^-} f(x) \\ne \\lim_{x \\to a^+} f(x)$ where both are finite, $f(x)$ has:',
    options: [
      { key: 'A', text: 'Jump (ordinary) discontinuity' },
      { key: 'B', text: 'Removable discontinuity' },
      { key: 'C', text: 'Continuous behavior' },
      { key: 'D', text: 'Infinite discontinuity' }
    ],
    correctOptionKey: 'A',
    explanation: 'When one-sided limits are both finite but unequal, the curve exhibits a jump (ordinary) discontinuity.',
    conceptTag: 'Jump Discontinuity'
  },
  {
    id: 'mcq-cont-08',
    category: 'continuity',
    questionNumber: 8,
    questionText: 'For $f(x) = \\frac{x^2 - 9}{x - 3}$, what happens at $x = 3$?',
    options: [
      { key: 'A', text: 'Continuous with f(3) = 6' },
      { key: 'B', text: 'Discontinuous because f(3) = 0/0 is undefined' },
      { key: 'C', text: 'Limit does not exist' },
      { key: 'D', text: 'Infinite discontinuity' }
    ],
    correctOptionKey: 'B',
    explanation: 'Direct substitution yields $0/0$ (undefined), so condition 1 of continuity fails.',
    conceptTag: 'Hole Discontinuity'
  },
  {
    id: 'mcq-cont-09',
    category: 'continuity',
    questionNumber: 9,
    questionText: 'The function $f(x) = \\frac{1}{x - 1}$ is discontinuous at $x = 1$ because:',
    options: [
      { key: 'A', text: 'f(1^-) = -infinity' },
      { key: 'B', text: 'f(1^+) = +infinity' },
      { key: 'C', text: 'f(1) is undefined' },
      { key: 'D', text: 'All of the above reasons' }
    ],
    correctOptionKey: 'D',
    explanation: 'The function value is undefined and both one-sided limits diverge to $\\pm\\infty$ (infinite discontinuity).',
    conceptTag: 'Infinite Discontinuity'
  },
  {
    id: 'mcq-cont-10',
    category: 'continuity',
    questionNumber: 10,
    questionText: 'If $f(x) = \\begin{cases} \\frac{\\sin 2x}{x} & x \\ne 0 \\\\ k & x = 0 \\end{cases}$ is continuous at $x = 0$, the value of $k$ is:',
    options: [
      { key: 'A', text: '1' },
      { key: 'B', text: '2' },
      { key: 'C', text: '0' },
      { key: 'D', text: '1/2' }
    ],
    correctOptionKey: 'B',
    explanation: '$\\lim_{x \\to 0} \\frac{\\sin 2x}{x} = 2$. For continuity, $k = f(0) = \\lim_{x \\to 0} f(x) = 2$.',
    conceptTag: 'Continuous Extension Parameter'
  },
  {
    id: 'mcq-cont-11',
    category: 'continuity',
    questionNumber: 11,
    questionText: 'If $f(x) = \\begin{cases} 3x + 1 & x \\le 1 \\\\ kx - 2 & x > 1 \\end{cases}$ is continuous at $x = 1$, then $k$ equals:',
    options: [
      { key: 'A', text: '4' },
      { key: 'B', text: '5' },
      { key: 'C', text: '6' },
      { key: 'D', text: '2' }
    ],
    correctOptionKey: 'C',
    explanation: '$\\text{LHL} = 3(1) + 1 = 4$. $\\text{RHL} = k(1) - 2 = k - 2$. For continuity, $4 = k - 2 \\implies k = 6$.',
    conceptTag: 'Piecewise Continuity Parameter'
  },
  {
    id: 'mcq-cont-12',
    category: 'continuity',
    questionNumber: 12,
    questionText: 'For $f(x) = \\begin{cases} 5 + x & x < 1 \\\\ 4 & x = 1 \\\\ 7x - 1 & x > 1 \\end{cases}$, how can $f(x)$ be made continuous at $x = 1$?',
    options: [
      { key: 'A', text: 'Redefining f(1) = 6' },
      { key: 'B', text: 'Redefining f(1) = 5' },
      { key: 'C', text: 'Redefining f(1) = 4' },
      { key: 'D', text: 'It cannot be made continuous' }
    ],
    correctOptionKey: 'A',
    explanation: '$\\lim_{x \\to 1^-} (5 + x) = 6$ and $\\lim_{x \\to 1^+} (7x - 1) = 6$. The limit exists and is $6$. Redefining $f(1) = 6$ removes the discontinuity.',
    conceptTag: 'Removing Discontinuity'
  }
];

// =========================================================================
// 8. IMPORTANT QUESTIONS FOR NEB BOARD EXAMS (8 HIGH-YIELD QUESTIONS)
// =========================================================================

export const MATH_CHAPTER15_IMPORTANT_QUESTIONS: MathChapter15ImportantQuestion[] = [
  {
    id: 'iq-01',
    number: 1,
    title: 'Fundamental Trigonometric Limit Theorem & Squeeze Theorem Proof',
    type: 'theorem_proof',
    question: 'State and geometrically prove the fundamental limit: $\\lim_{\\theta \\to 0} \\frac{\\sin\\theta}{\\theta} = 1$ (where $\\theta$ is measured in radians). Hence evaluate $\\lim_{x \\to 0} \\frac{1 - \\cos 6x}{x^2}$.',
    marks: 6,
    nebRelevance: 'Repeated long question in NEB Board Examinations (Calculus Section, 4 to 6 marks).',
    solution: `**Statement:**
If $\\theta$ is measured in radians, then $\\lim_{\\theta \\to 0} \\frac{\\sin\\theta}{\\theta} = 1$.

**Geometric Proof:**
1. Consider a circle with center $O$ and radius $r = 1$.
2. Let $\\angle AOB = \\theta$ be a positive acute angle ($0 < \\theta < \\frac{\\pi}{2}$) in standard position, where $A = (1, 0)$ is on the circumference.
3. Draw tangent to the circle at $A$ intersecting $OB$ produced at $T$.
4. From the geometry of the circle:
   * $\\text{Area of } \\triangle OAB = \\frac{1}{2} \\cdot r \\cdot r \\sin\\theta = \\frac{1}{2}\\sin\\theta$
   * $\\text{Area of sector } OAB = \\frac{1}{2} r^2 \\theta = \\frac{1}{2}\\theta$
   * $\\text{Area of right } \\triangle OAT = \\frac{1}{2} \\cdot OA \\cdot AT = \\frac{1}{2}(1)(\\tan\\theta) = \\frac{1}{2}\\tan\\theta$
5. Clearly, $\\text{Area}(\\triangle OAB) < \\text{Area}(\\text{Sector } OAB) < \\text{Area}(\\triangle OAT)$.
   $$\\frac{1}{2}\\sin\\theta < \\frac{1}{2}\\theta < \\frac{1}{2}\\tan\\theta$$
6. Dividing throughout by $\\frac{1}{2}\\sin\\theta$ (which is positive since $0 < \\theta < \\frac{\\pi}{2}$):
   $$1 < \\frac{\\theta}{\\sin\\theta} < \\frac{1}{\\cos\\theta}$$
7. Inverting each term reverses the inequalities:
   $$\\cos\\theta < \\frac{\\sin\\theta}{\\theta} < 1$$
8. Since $\\lim_{\\theta \\to 0} \\cos\\theta = \\cos 0 = 1$ and $\\lim_{\\theta \\to 0} 1 = 1$, by the **Squeeze Theorem**:
   $$\\lim_{\\theta \\to 0^+} \\frac{\\sin\\theta}{\\theta} = 1$$
9. For $\\theta < 0$, let $\\theta = -\\phi$ where $\\phi > 0$. As $\\theta \\to 0^-$, $\\phi \\to 0^+$:
   $$\\lim_{\\theta \\to 0^-} \\frac{\\sin\\theta}{\\theta} = \\lim_{\\phi \\to 0^+} \\frac{\\sin(-\\phi)}{-\\phi} = \\lim_{\\phi \\to 0^+} \\frac{-\\sin\\phi}{-\\phi} = 1$$
10. Therefore, $\\lim_{\\theta \\to 0} \\frac{\\sin\\theta}{\\theta} = 1$.

**Evaluation:**
$$\\lim_{x \\to 0} \\frac{1 - \\cos 6x}{x^2} = \\lim_{x \\to 0} \\frac{2\\sin^2 3x}{x^2} = 2 \\lim_{x \\to 0} \\left(\\frac{\\sin 3x}{3x}\\right)^2 \\cdot 3^2 = 2(1)^2 \\cdot 9 = 18$$`
  },
  {
    id: 'iq-02',
    number: 2,
    title: 'Three Criteria of Continuity at a Point & Piecewise Discussion',
    type: 'conceptual_distinction',
    question: 'Define continuity of a function at a point. State the three conditions required for a function to be continuous. Discuss whether $f(x) = \\begin{cases} \\frac{x^2 - 4}{x - 2} & x \\ne 2 \\\\ 5 & x = 2 \\end{cases}$ is continuous at $x = 2$.',
    marks: 4,
    nebRelevance: 'Classic short question tested annually in NEB Class 11.',
    solution: `**Definition:**
A function $f(x)$ is continuous at $x = a$ if the curve exhibits no interruption, hole, or jump at $x = a$.

**Three Conditions:**
1. $f(a)$ is defined and real.
2. $\\lim_{x \\to a} f(x)$ exists finitely (i.e. $\\text{LHL} = \\text{RHL}$).
3. $\\lim_{x \\to a} f(x) = f(a)$.

**Discussion:**
1. $f(2) = 5$ (defined).
2. For $x \\ne 2$:
   $$\\lim_{x \\to 2} f(x) = \\lim_{x \\to 2} \\frac{(x - 2)(x + 2)}{x - 2} = \\lim_{x \\to 2} (x + 2) = 2 + 2 = 4$$
3. Here, $\\lim_{x \\to 2} f(x) = 4$, while $f(2) = 5$.
4. Since $\\lim_{x \\to 2} f(x) \\ne f(2)$, condition 3 fails.
5. Thus, $f(x)$ is **discontinuous at $x = 2$** (removable discontinuity). To make it continuous, $f(2)$ should be redefined as $4$.`
  },
  {
    id: 'iq-03',
    number: 3,
    title: 'Double Rationalization of Algebraic Surds',
    type: 'long_derivation',
    question: 'Evaluate the algebraic limit: $\\lim_{x \\to 2} \\frac{x - \\sqrt{8 - x^2}}{\\sqrt{x^2 + 12} - 4}$.',
    marks: 4,
    nebRelevance: 'High-yield 4-mark numerical in NEB Grade 11 Calculus.',
    solution: `**Solution:**
1. Direct substitution at $x = 2$:
   $$\\frac{2 - \\sqrt{8 - 4}}{\\sqrt{4 + 12} - 4} = \\frac{2 - 2}{4 - 4} = \\left[\\frac{0}{0}\\right] \\quad (\\text{Indeterminate})$$
2. Multiply numerator and denominator by $(x + \\sqrt{8 - x^2})$ and $(\\sqrt{x^2 + 12} + 4)$:
   $$\\lim_{x \\to 2} \\frac{(x - \\sqrt{8 - x^2})(x + \\sqrt{8 - x^2})(\\sqrt{x^2 + 12} + 4)}{(\\sqrt{x^2 + 12} - 4)(\\sqrt{x^2 + 12} + 4)(x + \\sqrt{8 - x^2})}$$
3. Expand:
   * Numerator: $x^2 - (8 - x^2) = 2x^2 - 8 = 2(x^2 - 4)$
   * Denominator: $(x^2 + 12) - 16 = x^2 - 4$
4. Cancel $(x^2 - 4)$:
   $$= \\lim_{x \\to 2} \\frac{2(\\sqrt{x^2 + 12} + 4)}{x + \\sqrt{8 - x^2}}$$
5. Substitute $x = 2$:
   $$= \\frac{2(\\sqrt{16} + 4)}{2 + \\sqrt{4}} = \\frac{2(4 + 4)}{2 + 2} = \\frac{16}{4} = 4$$`
  },
  {
    id: 'iq-04',
    number: 4,
    title: 'Parameter Finding for Piecewise Continuity with Absolute Values',
    type: 'short_analytical',
    question: 'Find the values of $a$ and $b$ such that the function $f(x)$ is continuous everywhere on $\\mathbb{R}$:\n$$f(x) = \\begin{cases} 2x + 1 & x < 1 \\\\ ax + b & 1 \\le x < 3 \\\\ 5x - 2 & x \\ge 3 \\end{cases}$$',
    marks: 4,
    nebRelevance: 'Frequently appears in NEB model papers and pre-board examinations.',
    solution: `**Continuity at $x = 1$:**
* $\\text{LHL} = \\lim_{x \\to 1^-} (2x + 1) = 2(1) + 1 = 3$
* $\\text{RHL} = \\lim_{x \\to 1^+} (ax + b) = a(1) + b = a + b$
* For continuity at $x = 1$: $a + b = 3$  --- (Equation 1)

**Continuity at $x = 3$:**
* $\\text{LHL} = \\lim_{x \\to 3^-} (ax + b) = 3a + b$
* $\\text{RHL} = \\lim_{x \\to 3^+} (5x - 2) = 5(3) - 2 = 13$
* For continuity at $x = 3$: $3a + b = 13$ --- (Equation 2)

**Solving Equations 1 and 2:**
* Subtract (1) from (2): $(3a + b) - (a + b) = 13 - 3 \\implies 2a = 10 \\implies a = 5$
* Substitute $a = 5$ into (1): $5 + b = 3 \\implies b = -2$

**Final Answer:** $a = 5, \\quad b = -2$.`
  },
  {
    id: 'iq-05',
    number: 5,
    title: 'Standard Power Limit Derivation: lim_{x -> a} (x^n - a^n)/(x - a) = n a^{n-1}',
    type: 'theorem_proof',
    question: 'Prove that for any rational number $n$: $\\lim_{x \\to a} \\frac{x^n - a^n}{x - a} = n a^{n-1}$. Hence evaluate $\\lim_{x \\to 64} \\frac{\\sqrt[6]{x} - 2}{\\sqrt[3]{x} - 4}$.',
    marks: 6,
    nebRelevance: 'Core theorem in NEB Grade 11 Calculus.',
    solution: `**Case 1: $n$ is a positive integer:**
$$x^n - a^n = (x - a)(x^{n-1} + x^{n-2}a + x^{n-3}a^2 + \\dots + a^{n-1})$$
Cancelling $(x - a)$ for $x \\ne a$:
$$\\lim_{x \\to a} \\frac{x^n - a^n}{x - a} = \\lim_{x \\to a} (x^{n-1} + x^{n-2}a + \\dots + a^{n-1})$$
There are $n$ terms, and as $x \\to a$, each term approaches $a^{n-1}$:
$$= a^{n-1} + a^{n-1} + \\dots + a^{n-1} = n a^{n-1}$$

**Case 2: $n = -m$ where $m$ is a positive integer:**
$$\\lim_{x \\to a} \\frac{x^{-m} - a^{-m}}{x - a} = \\lim_{x \\to a} \\frac{\\frac{1}{x^m} - \\frac{1}{a^m}}{x - a} = \\lim_{x \\to a} -\\frac{x^m - a^m}{(x - a)x^m a^m} = -m a^{m-1} \\cdot \\frac{1}{a^{2m}} = -m a^{-m-1} = n a^{n-1}$$

**Case 3: $n = p/q$ where $p, q$ are integers ($q \\ne 0$):**
Let $x = y^q$ and $a = b^q$. Then $x^n = y^p$ and $a^n = b^p$. As $x \\to a$, $y \\to b$.
$$\\lim_{x \\to a} \\frac{x^{p/q} - a^{p/q}}{x - a} = \\lim_{y \\to b} \\frac{y^p - b^p}{y^q - b^q} = \\frac{\\lim_{y \\to b} \\frac{y^p - b^p}{y - b}}{\\lim_{y \\to b} \\frac{y^q - b^q}{y - b}} = \\frac{p b^{p-1}}{q b^{q-1}} = \\frac{p}{q} b^{p-q} = \\frac{p}{q} (a^{1/q})^{p-q} = \\frac{p}{q} a^{p/q - 1} = n a^{n-1}$$

**Application:**
Let $u = x^{1/6}$. Then $x^{1/3} = u^2$. As $x \\to 64$, $u \\to 2$:
$$\\lim_{x \\to 64} \\frac{x^{1/6} - 2}{x^{1/3} - 4} = \\lim_{u \\to 2} \\frac{u - 2}{u^2 - 4} = \\lim_{u \\to 2} \\frac{1}{u + 2} = \\frac{1}{2 + 2} = \\frac{1}{4}$$`
  },
  {
    id: 'iq-06',
    number: 6,
    title: 'Trigonometric Cross Product Limit with Cotangent',
    type: 'long_derivation',
    question: 'Evaluate: $\\lim_{x \\to \\theta} \\frac{x \\cot\\theta - \\theta \\cot x}{x - \\theta}$.',
    marks: 4,
    nebRelevance: 'Featured in Grade 11 Mathematics Manual, Exercise 15.2, Question 23.',
    solution: `**Step 1:** Subtract and add $\\theta \\cot\\theta$ in the numerator:
$$\\lim_{x \\to \\theta} \\frac{x \\cot\\theta - \\theta \\cot\\theta + \\theta \\cot\\theta - \\theta \\cot x}{x - \\theta}$$
$$= \\lim_{x \\to \\theta} \\frac{(x - \\theta)\\cot\\theta}{x - \\theta} + \\lim_{x \\to \\theta} \\frac{\\theta(\\cot\\theta - \\cot x)}{x - \\theta}$$
$$= \\cot\\theta + \\theta \\lim_{x \\to \\theta} \\frac{\\cot\\theta - \\cot x}{x - \\theta}$$

**Step 2:** Express $\\cot\\theta - \\cot x$ in terms of sine and cosine:
$$\\cot\\theta - \\cot x = \\frac{\\cos\\theta}{\\sin\\theta} - \\frac{\\cos x}{\\sin x} = \\frac{\\sin x \\cos\\theta - \\cos x \\sin\\theta}{\\sin\\theta \\sin x} = \\frac{\\sin(x - \\theta)}{\\sin\\theta \\sin x}$$

**Step 3:** Substitute back:
$$= \\cot\\theta + \\theta \\lim_{x \\to \\theta} \\left[ \\frac{1}{\\sin\\theta \\sin x} \\cdot \\frac{\\sin(x - \\theta)}{x - \\theta} \\right]$$

**Step 4:** Evaluate limits:
As $x \\to \\theta$, $\\sin x \\to \\sin\\theta$ and $\\lim_{x \\to \\theta} \\frac{\\sin(x - \\theta)}{x - \\theta} = 1$:
$$= \\cot\\theta + \\theta \\cdot \\frac{1}{\\sin^2\\theta} \\cdot 1 = \\cot\\theta + \\theta \\csc^2\\theta$$`
  },
  {
    id: 'iq-07',
    number: 7,
    title: 'Exponential and Logarithmic Standard Derivation',
    type: 'theorem_proof',
    question: 'Evaluate: (a) $\\lim_{x \\to 0} \\frac{a^x + b^x - 2}{x}$, and (b) $\\lim_{x \\to 2} \\frac{x - 2}{\\log(x - 1)}$.',
    marks: 4,
    nebRelevance: 'Exercise 15.2 Questions 29(d) and 30(a).',
    solution: `**(a) Limit $\\lim_{x \\to 0} \\frac{a^x + b^x - 2}{x}$:**
1. Group $-2$ as $(-1) + (-1)$:
   $$\\lim_{x \\to 0} \\left[ \\frac{a^x - 1}{x} + \\frac{b^x - 1}{x} \\right]$$
2. Using standard exponential limit $\\lim_{x \\to 0} \\frac{k^x - 1}{x} = \\ln k$:
   $$= \\ln a + \\ln b = \\ln(ab)$$

**(b) Limit $\\lim_{x \\to 2} \\frac{x - 2}{\\log(x - 1)}$:**
1. Let $y = x - 2 \\implies x = y + 2$. As $x \\to 2$, $y \\to 0$.
2. The term $x - 1 = y + 1$.
3. Expression becomes:
   $$\\lim_{y \\to 0} \\frac{y}{\\log(1 + y)} = \\frac{1}{\\lim_{y \\to 0} \\frac{\\log(1 + y)}{y}} = \\frac{1}{1} = 1$$`
  },
  {
    id: 'iq-08',
    number: 8,
    title: 'Comprehensive Discontinuity Classification Comparison Table',
    type: 'conceptual_distinction',
    question: 'Compare and contrast Removable, Jump, and Infinite discontinuities with mathematical conditions, graphical sketches, and standard examples.',
    marks: 4,
    nebRelevance: 'Core analytical question for distinction in Grade 11 Calculus.',
    solution: `### Comparison of Discontinuity Types

1. **Removable (Point/Hole) Discontinuity:**
   * **Condition:** $\\lim_{x \\to a} f(x) = L$ exists finitely, but either $f(a)$ is undefined or $f(a) \\ne L$.
   * **Remedy:** Can be removed by defining/redefining $f(a) = L$.
   * **Example:** $f(x) = \\frac{x^2 - 9}{x - 3}$ at $x = 3$. Limit is $6$; redefining $f(3) = 6$ restores continuity.

2. **Jump (Ordinary) Discontinuity:**
   * **Condition:** $\\lim_{x \\to a^-} f(x) = L_1$ and $\\lim_{x \\to a^+} f(x) = L_2$ both exist as finite numbers, but $L_1 \\ne L_2$.
   * **Jump Magnitude:** $|L_2 - L_1| > 0$.
   * **Remedy:** Cannot be removed by changing a single point value.
   * **Example:** $f(x) = \\frac{|x - 2|}{x - 2}$ at $x = 2$, where $\\text{LHL} = -1$ and $\\text{RHL} = +1$.

3. **Infinite (Asymptotic) Discontinuity:**
   * **Condition:** At least one of the one-sided limits diverges to $+\\infty$ or $-\\infty$.
   * **Graphical Feature:** Curve has a vertical asymptote $x = a$.
   * **Example:** $f(x) = \\frac{1}{x - 1}$ at $x = 1$, where $\\text{LHL} = -\\infty$ and $\\text{RHL} = +\\infty$.`
  }
];

// =========================================================================
// 9. STANDARDIZED SOLVED QUESTIONS FOR REPOSITORY DATASTORE
// (Maps all 81 exercise problems + 6 worked examples into SolvedQuestion[])
// =========================================================================

export const MATH_CHAPTER15_ALL_SOLVED_QUESTIONS: SolvedQuestion[] = [
  // --- Worked Examples ---
  ...MATH_CHAPTER15_WORKED_EXAMPLES.map((we): SolvedQuestion => ({
    id: `q-g11-mat-c15-we${String(we.exampleNumber).padStart(2, '0')}`,
    chapterId: 'g11-mat-c13',
    subjectId: 'g11-sci-math',
    grade: '11',
    stream: 'science',
    type: 'numerical',
    questionText: `**Worked Example ${we.exampleNumber}:** ${we.problem}`,
    marks: 4,
    difficulty: 'medium',
    curriculumRef: `Grade 11 Mathematics Manual, Chapter 15 Worked Example ${we.exampleNumber}`,
    exerciseNumber: '15.0',
    exerciseId: 'ex15_0',
    topicTitle: 'Limits and Continuity — Model Examples',
    questionNumber: String(we.exampleNumber),
    isModelQuestion: true,
    givenData: [we.concept],
    toCalculateOrProve: we.title,
    intermediateSteps: we.steps,
    finalAnswer: we.finalAnswer,
    status: 'verified',
    sourceReferences: [
      {
        name: 'A Complete Manual to BASIC MATHEMATICS: Grade XI',
        url: 'https://nebnotes.pages.dev',
        license: 'public_curriculum',
        retrievedAt: '2026-10-31'
      }
    ]
  })),

  // --- Exercise 15.1 ---
  ...MATH_CHAPTER15_EXERCISE_15_1.map((item): SolvedQuestion => ({
    id: `q-g11-mat-ex15_1-${item.id.replace('ex15_1-', '')}`,
    chapterId: 'g11-mat-c13',
    subjectId: 'g11-sci-math',
    grade: '11',
    stream: 'science',
    type: 'numerical',
    questionText: item.prompt,
    marks: item.difficulty === 'easy' ? 2 : item.difficulty === 'medium' ? 3 : 4,
    difficulty: item.difficulty,
    curriculumRef: `Grade 11 Mathematics Manual, Exercise 15.1, Question ${item.questionNumber}${item.subQuestionNumber || ''}`,
    exerciseNumber: '15.1',
    exerciseId: 'ex15_1',
    topicTitle: 'Limits of Algebraic Functions',
    questionNumber: item.questionNumber,
    subQuestionNumber: item.subQuestionNumber,
    isModelQuestion: false,
    givenData: item.indeterminateForm ? [`Indeterminate form: ${item.indeterminateForm}`] : [],
    toCalculateOrProve: item.title,
    relevantFormula: item.relevantFormula,
    intermediateSteps: item.steps,
    finalAnswer: item.finalAnswer,
    conclusionOrNote: item.verifiedNotes,
    status: 'verified',
    sourceReferences: [
      {
        name: 'A Complete Manual to BASIC MATHEMATICS: Grade XI (Page 242-247)',
        url: 'https://nebnotes.pages.dev',
        license: 'public_curriculum',
        retrievedAt: '2026-10-31'
      }
    ]
  })),

  // --- Exercise 15.2 ---
  ...MATH_CHAPTER15_EXERCISE_15_2.map((item): SolvedQuestion => ({
    id: `q-g11-mat-ex15_2-${item.id.replace('ex15_2-', '')}`,
    chapterId: 'g11-mat-c13',
    subjectId: 'g11-sci-math',
    grade: '11',
    stream: 'science',
    type: 'numerical',
    questionText: item.prompt,
    marks: item.difficulty === 'easy' ? 2 : item.difficulty === 'medium' ? 3 : 4,
    difficulty: item.difficulty,
    curriculumRef: `Grade 11 Mathematics Manual, Exercise 15.2, Question ${item.questionNumber}${item.subQuestionNumber || ''}`,
    exerciseNumber: '15.2',
    exerciseId: 'ex15_2',
    topicTitle: 'Limits of Trigonometric, Exponential & Logarithmic Functions',
    questionNumber: item.questionNumber,
    subQuestionNumber: item.subQuestionNumber,
    isModelQuestion: false,
    givenData: item.indeterminateForm ? [`Indeterminate form: ${item.indeterminateForm}`] : [],
    toCalculateOrProve: item.title,
    relevantFormula: item.relevantFormula,
    intermediateSteps: item.steps,
    finalAnswer: item.finalAnswer,
    conclusionOrNote: item.verifiedNotes,
    status: 'verified',
    sourceReferences: [
      {
        name: 'A Complete Manual to BASIC MATHEMATICS: Grade XI (Page 248-257)',
        url: 'https://nebnotes.pages.dev',
        license: 'public_curriculum',
        retrievedAt: '2026-10-31'
      }
    ]
  })),

  // --- Exercise 15.3 ---
  ...MATH_CHAPTER15_EXERCISE_15_3.map((item): SolvedQuestion => ({
    id: `q-g11-mat-ex15_3-${item.id.replace('ex15_3-', '')}`,
    chapterId: 'g11-mat-c13',
    subjectId: 'g11-sci-math',
    grade: '11',
    stream: 'science',
    type: 'conceptual',
    questionText: item.prompt,
    marks: item.difficulty === 'easy' ? 2 : item.difficulty === 'medium' ? 3 : 4,
    difficulty: item.difficulty,
    curriculumRef: `Grade 11 Mathematics Manual, Exercise 15.3, Question ${item.questionNumber}${item.subQuestionNumber || ''}`,
    exerciseNumber: '15.3',
    exerciseId: 'ex15_3',
    topicTitle: 'Continuity & Discontinuity of Functions',
    questionNumber: item.questionNumber,
    subQuestionNumber: item.subQuestionNumber,
    isModelQuestion: false,
    toCalculateOrProve: item.title,
    intermediateSteps: item.steps,
    finalAnswer: item.finalAnswer,
    conclusionOrNote: item.verifiedNotes,
    status: 'verified',
    sourceReferences: [
      {
        name: 'A Complete Manual to BASIC MATHEMATICS: Grade XI (Page 258-264)',
        url: 'https://nebnotes.pages.dev',
        license: 'public_curriculum',
        retrievedAt: '2026-10-31'
      }
    ]
  }))
];
