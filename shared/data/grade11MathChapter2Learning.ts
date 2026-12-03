// Grade 11 Mathematics — Unit 2: Functions
// Chapter 2: Relations, Functions and Graphs
// Primary Source: A Complete Manual to BASIC MATHEMATICS: Grade XI (Sukunda Pustak Bhawan), pp. 19–38
// Curriculum Alignment: CDC Nepal Grade 11 Mathematics (Algebra 1.3: Functions)

import { SolvedQuestion } from '../types';

export type MathChapter2Module = 'notes' | 'worked' | 'exercises' | 'mcqs' | 'important';

export interface MathChapter2Section {
  id: string;
  number: string;
  title: string;
  learningOutcomes: string[];
  content: string;
}

export interface MathChapter2QuestionItem {
  id: string;
  exerciseNumber: '2.1' | '2.2' | '2.3' | 'Additional';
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

export interface MathChapter2McqItem {
  id: string;
  category: 'function' | 'inverse-composition' | 'logarithmic';
  questionNumber: number;
  questionText: string;
  options: { key: 'A' | 'B' | 'C' | 'D'; text: string }[];
  correctOptionKey: 'A' | 'B' | 'C' | 'D';
  explanation: string;
  conceptTag: string;
}

export interface MathChapter2WorkedExample {
  id: string;
  exampleNumber: number;
  title: string;
  problem: string;
  concept: string;
  steps: string[];
  finalAnswer: string;
  conclusion: string;
}

export interface MathChapter2ImportantQuestion {
  id: string;
  number: number;
  title: string;
  type: 'domain_range' | 'bijection_inverse' | 'composite' | 'logarithmic';
  question: string;
  marks: number;
  solution: string;
  nebRelevance: string;
}

export const MATH_CHAPTER2_METADATA = {
  subject: 'Mathematics',
  grade: '11',
  unitNumber: 1,
  unitTitle: 'Algebra (Unit 2 — Functions)',
  chapterNumber: 2,
  chapterTitle: 'Functions',
  canonicalChapterId: 'g11-mat-text-c02',
  legacyChapterId: 'g11-mat-c03',
  sourceManual: 'A Complete Manual to BASIC MATHEMATICS: Grade XI (Sukunda Pustak Bhawan) & CDC Nepal Grade 11 Curriculum',
  totalExercises: 4,
  exerciseSubparts: {
    '2.1': 35,
    '2.2': 41,
    '2.3': 14,
    'Additional': 11,
  },
  totalExerciseProblems: 101,
  totalWorkedExamples: 6,
  totalMcqs: 30,
  totalImportantQuestions: 8,
};

export const MATH_CHAPTER2_NOTES: MathChapter2Section[] = [
  {
    id: 'notes-2-1-intro',
    number: '2.1',
    title: 'Relations, Functions, Domain, Codomain & Range',
    learningOutcomes: [
      'Distinguish a general relation (subset of X × Y) from a function.',
      'Differentiate clearly between domain, codomain, and range.',
      'Evaluate images, preimages, and piecewise-defined functions.',
    ],
    content: `Given two non-empty sets $X$ and $Y$, their **Cartesian product** is $X \\times Y = \\{(x, y) : x \\in X, y \\in Y\\}$. A **relation** $R$ from $X$ to $Y$ is any subset of $X \\times Y$.

A **function** $f : X \\to Y$ is a special relation in which **every** element $x \\in X$ is associated with **exactly one (unique)** element $y = f(x) \\in Y$.

| Term | Symbol | Meaning |
| :--- | :---: | :--- |
| **Domain** | $\\text{Dom}(f) = X$ | Set of all valid input elements $x$ |
| **Codomain** | $Y$ | Target set containing all possible outputs |
| **Range** | $\\text{Ran}(f) = f(X)$ | Actual set of outputs $\\{f(x) : x \\in X\\} \\subseteq Y$ |
| **Image** | $f(x)$ | Output element in $Y$ paired with $x \\in X$ |
| **Preimage** | $f^{-1}(y)$ | Set of input(s) $x \\in X$ such that $f(x) = y$ |`,
  },
  {
    id: 'notes-2-2-types',
    number: '2.2',
    title: 'Types of Functions: Injective, Surjective & Bijective',
    learningOutcomes: [
      'Test whether a function is one-one (injective) or many-one.',
      'Test whether a function is onto (surjective) or into.',
      'Identify bijective functions and understand why bijection guarantees invertibility.',
    ],
    content: `Let $f : A \\to B$ be a function:

| Classification | Mathematical Condition | Geometric / Mapping Meaning |
| :--- | :--- | :--- |
| **One-One (Injective)** | $f(x_1) = f(x_2) \\implies x_1 = x_2$ | Distinct inputs have distinct outputs |
| **Many-One** | $\\exists x_1 \\neq x_2$ with $f(x_1) = f(x_2)$ | Two or more inputs share an output |
| **Onto (Surjective)** | $\\text{Ran}(f) = B$ (every $y \\in B$ has a preimage) | Codomain is completely covered |
| **Into** | $\\text{Ran}(f) \\subsetneq B$ | At least one $y \\in B$ has no preimage |
| **Bijective** | Both **one-one** and **onto** | Exact one-to-one pairing; invertible |
| **Constant / Identity** | $f(x) = c$ / $f(x) = x$ | Single output / maps each $x$ to itself |`,
  },
  {
    id: 'notes-2-3-domain-range',
    number: '2.3',
    title: 'Finding Domain and Range of Real Functions',
    learningOutcomes: [
      'Apply denominator, even-root, and logarithmic restrictions to determine domains.',
      'Solve for x in terms of y or complete the square to determine ranges.',
    ],
    content: `For a real-valued function $y = f(x)$:
1. **Polynomial functions** ($ax + b$, $ax^2 + bx + c$, $x^3$) have domain $\\mathbb{R}$.
2. **Rational functions** $\\frac{P(x)}{Q(x)}$ require $Q(x) \\neq 0$ (no division by zero).
3. **Even-root radicals** $\\sqrt{g(x)}$ require $g(x) \\ge 0$ (or $g(x) > 0$ when in a denominator).
4. **Logarithmic functions** $\\log_a g(x)$ ($a > 0, a \\neq 1$) require $g(x) > 0$.

To find the **range** algebraically, either express $x$ in terms of $y$ and check where $y$ yields real $x$, or rewrite quadratics in vertex form $y = a(x - h)^2 + k$.`,
  },
  {
    id: 'notes-2-4-inverse-comp',
    number: '2.4',
    title: 'Inverse Functions & Composite Functions',
    learningOutcomes: [
      'Determine when f⁻¹ exists (bijection) and compute f⁻¹(x) algebraically.',
      'Verify f(f⁻¹(x)) = f⁻¹(f(x)) = x and interpret the reflection across y = x.',
      'Compute composite functions (f ∘ g)(x) = f(g(x)) and (g ∘ f)(x) = g(f(x)) in the correct order.',
    ],
    content: `**Inverse Function:**
If $f : A \\to B$ is **bijective** (one-one and onto), its inverse $f^{-1} : B \\to A$ exists and is defined by $f^{-1}(y) = x \\iff f(x) = y$.
- $\\text{Dom}(f^{-1}) = \\text{Ran}(f)$ and $\\text{Ran}(f^{-1}) = \\text{Dom}(f)$.
- $(f \\circ f^{-1})(x) = x$ and $(f^{-1} \\circ f)(x) = x$.
- Geometrically, the graph of $y = f^{-1}(x)$ is the reflection of $y = f(x)$ across the line $y = x$.

**Composite Function:**
For $g : A \\to B$ and $f : B \\to C$, the composite function $f \\circ g : A \\to C$ applies **$g$ first, then $f$**:
$$(f \\circ g)(x) = f(g(x))$$
In general, $(f \\circ g)(x) \\neq (g \\circ f)(x)$.`,
  },
  {
    id: 'notes-2-5-alg-trans',
    number: '2.5',
    title: 'Algebraic & Transcendental Functions (Exponential & Logarithmic)',
    learningOutcomes: [
      'Summarize domains, ranges, and shapes of linear, quadratic, cubic, trigonometric, exponential, and logarithmic functions.',
      'Apply logarithm laws to prove algebraic identities.',
    ],
    content: `| Function Type | Standard Form | Domain | Range |
| :--- | :---: | :---: | :---: |
| Linear | $y = mx + c$ ($m \\neq 0$) | $\\mathbb{R}$ | $\\mathbb{R}$ |
| Quadratic | $y = ax^2 + bx + c$ ($a > 0$) | $\\mathbb{R}$ | $[k, \\infty)$ |
| Cubic | $y = x^3$ | $\\mathbb{R}$ | $\\mathbb{R}$ |
| Exponential | $y = a^x$ ($a > 0, a \\neq 1$) | $\\mathbb{R}$ | $(0, \\infty)$ |
| Logarithmic | $y = \\log_a x$ ($a > 0, a \\neq 1$) | $(0, \\infty)$ | $\\mathbb{R}$ |
| Sine / Cosine | $y = \\sin x,\\; \\cos x$ | $\\mathbb{R}$ | $[-1, 1]$ |

**Laws of Logarithms ($a > 0, a \\neq 1, M, N > 0$):**
- $\\log_a(MN) = \\log_a M + \\log_a N$
- $\\log_a\\left(\\frac{M}{N}\\right) = \\log_a M - \\log_a N$
- $\\log_a(M^k) = k\\log_a M$, $\\quad a^{\\log_a x} = x$, $\\quad \\log_a(a^x) = x$.`,
  },
];

export const MATH_CHAPTER2_WORKED_EXAMPLES: MathChapter2WorkedExample[] = [
  {
    id: 'we-2-1',
    exampleNumber: 1,
    title: 'Testing One-One and Onto Properties',
    problem: 'Examine whether $f : \\mathbb{Q} \\to \\mathbb{Q}$ defined by $f(x) = 6x + 5$ is one-one, onto, or bijective.',
    concept: 'Bijection Verification',
    steps: [
      'Step 1: Test one-one (injectivity) by assuming $f(x_1) = f(x_2)$ for $x_1, x_2 \\in \\mathbb{Q}$.\n$$6x_1 + 5 = 6x_2 + 5$$\n$$6x_1 = 6x_2$$\n$$x_1 = x_2$$',
      'Step 2: Test onto (surjectivity) by taking any $y \\in \\mathbb{Q}$ and solving $f(x) = y$.\n$$6x + 5 = y$$\n$$x = \\frac{y - 5}{6}$$',
      'Step 3: Check membership of $x$ in the domain $\\mathbb{Q}$.\n$$y \\in \\mathbb{Q} \\implies \\frac{y - 5}{6} \\in \\mathbb{Q}$$',
    ],
    finalAnswer: '$$f \\text{ is bijective (both one-one and onto).}$$',
    conclusion: 'Because every output has a unique preimage in $\\mathbb{Q}$, $f$ is a bijection.',
  },
  {
    id: 'we-2-2',
    exampleNumber: 2,
    title: 'Finding Domain and Range of a Radical Function',
    problem: 'Find the domain and range of $y = \\sqrt{21 - 4x - x^2}$.',
    concept: 'Domain & Range of Radicals',
    steps: [
      'Step 1: Complete the square inside the square root.\n$$21 - 4x - x^2 = 25 - (x^2 + 4x + 4)$$\n$$= 25 - (x + 2)^2$$',
      'Step 2: Apply the even-root restriction $25 - (x + 2)^2 \\ge 0$ for the domain.\n$$(x + 2)^2 \\le 25$$\n$$-5 \\le x + 2 \\le 5$$\n$$-7 \\le x \\le 3$$',
      'Step 3: Find the range using $y \\ge 0$ and $y^2 = 25 - (x + 2)^2$.\n$$0 \\le y^2 \\le 25$$\n$$0 \\le y \\le 5$$',
    ],
    finalAnswer: '$$\\text{Domain} = [-7, 3],\\quad \\text{Range} = [0, 5]$$',
    conclusion: 'The graph is the upper semicircle of radius $5$ centered at $(-2, 0)$.',
  },
  {
    id: 'we-2-3',
    exampleNumber: 3,
    title: 'Finding the Inverse of a Rational Bijection',
    problem: 'Let $f : \\mathbb{R} - \\{2\\} \\to \\mathbb{R} - \\{3\\}$ be defined by $f(x) = \\frac{3x}{x - 2}$. Find $f^{-1}(x)$ and verify $f(f^{-1}(x)) = x$.',
    concept: 'Inverse of Rational Function',
    steps: [
      'Step 1: Set $y = f(x)$ and solve for $x$ in terms of $y$.\n$$y = \\frac{3x}{x - 2}$$\n$$y(x - 2) = 3x$$\n$$xy - 3x = 2y$$\n$$x(y - 3) = 2y$$\n$$x = \\frac{2y}{y - 3}$$',
      'Step 2: Replace $y$ with $x$ to write $f^{-1}(x)$.\n$$f^{-1}(x) = \\frac{2x}{x - 3}, \\quad x \\neq 3$$',
      'Step 3: Verify $f(f^{-1}(x)) = x$.\n$$f\\left(\\frac{2x}{x - 3}\\right) = \\frac{3\\left(\\frac{2x}{x - 3}\\right)}{\\frac{2x}{x - 3} - 2} = \\frac{6x}{2x - 2(x - 3)} = \\frac{6x}{6} = x$$',
    ],
    finalAnswer: '$$f^{-1}(x) = \\frac{2x}{x - 3}$$',
    conclusion: 'Composition confirms $f(f^{-1}(x)) = x$ on $\\mathbb{R} - \\{3\\}$.',
  },
  {
    id: 'we-2-4',
    exampleNumber: 4,
    title: 'Computing Composite Functions f ∘ g and g ∘ f',
    problem: 'Given $f(x) = 3x^2 - 4$ and $g(x) = 2x - 5$, find $(g \\circ f)(x)$ and $(f \\circ g)(x)$.',
    concept: 'Function Composition',
    steps: [
      'Step 1: Evaluate $(g \\circ f)(x) = g(f(x))$ by substituting $f(x) = 3x^2 - 4$ into $g$.\n$$(g \\circ f)(x) = 2(3x^2 - 4) - 5$$\n$$= 6x^2 - 8 - 5$$\n$$= 6x^2 - 13$$',
      'Step 2: Evaluate $(f \\circ g)(x) = f(g(x))$ by substituting $g(x) = 2x - 5$ into $f$.\n$$(f \\circ g)(x) = 3(2x - 5)^2 - 4$$\n$$= 3(4x^2 - 20x + 25) - 4$$\n$$= 12x^2 - 60x + 71$$',
    ],
    finalAnswer: '$$(g \\circ f)(x) = 6x^2 - 13,\\quad (f \\circ g)(x) = 12x^2 - 60x + 71$$',
    conclusion: 'This illustrates that function composition is not commutative: $f \\circ g \\neq g \\circ f$.',
  },
  {
    id: 'we-2-5',
    exampleNumber: 5,
    title: 'Tabulating & Graphing a Quadratic Function',
    problem: 'Construct a table of values for $f(x) = x^2 - 1$ on $[-2, 2]$ and determine its domain and range.',
    concept: 'Function Table & Graph',
    steps: [
      'Step 1: Compute $f(x) = x^2 - 1$ at integer points $x = -2, -1, 0, 1, 2$.\n\n| $x$ | $-2$ | $-1$ | $0$ | $1$ | $2$ |\n| :---: | :---: | :---: | :---: | :---: | :---: |\n| $f(x) = x^2 - 1$ | $3$ | $0$ | $-1$ | $0$ | $3$ |',
      'Step 2: Identify domain and minimum value.\n$$\\text{Dom}(f) = \\mathbb{R}$$\n$$x^2 \\ge 0 \\implies y = x^2 - 1 \\ge -1$$',
    ],
    finalAnswer: '$$\\text{Domain} = \\mathbb{R},\\quad \\text{Range} = [-1, \\infty)$$',
    conclusion: 'The parabola opens upward with vertex at $(0, -1)$ and $x$-intercepts at $(-1, 0)$ and $(1, 0)$.',
  },
  {
    id: 'we-2-6',
    exampleNumber: 6,
    title: 'Proving a Logarithmic Identity',
    problem: 'If $a^2 + b^2 = 2ab$ ($a, b > 0$), prove that $\\log\\left(\\frac{a + b}{2}\\right) = \\frac{\\log a + \\log b}{2}$.',
    concept: 'Logarithmic Identities',
    steps: [
      'Step 1: Express $(a + b)^2$ using the given condition $a^2 + b^2 = 2ab$.\n$$(a + b)^2 = a^2 + b^2 + 2ab = 2ab + 2ab = 4ab$$\n$$a + b = 2\\sqrt{ab}$$',
      'Step 2: Substitute $a + b = 2\\sqrt{ab}$ into the LHS.\n$$\\text{LHS} = \\log\\left(\\frac{2\\sqrt{ab}}{2}\\right) = \\log(\\sqrt{ab})$$',
      'Step 3: Apply logarithm power and product laws.\n$$\\log\\left((ab)^{1/2}\\right) = \\frac{1}{2}\\log(ab) = \\frac{\\log a + \\log b}{2}$$',
    ],
    finalAnswer: '$$\\log\\left(\\frac{a + b}{2}\\right) = \\frac{\\log a + \\log b}{2}$$',
    conclusion: 'Both sides are equal, proving the identity.',
  },
];

export const MATH_CHAPTER2_EXERCISE_2_1: MathChapter2QuestionItem[] = [
  // Q1(a)-(e)
  {
    id: 'ex2-1-q1a', exerciseNumber: '2.1', questionNumber: '1', subQuestionNumber: '(a)',
    title: 'Test Relation R₁ for Function Property',
    prompt: 'Let $X = \\{a, b, c\\}$ and $Y = \\{p, r, s\\}$. Determine whether $R_1 = \\{(a, p), (a, r), (b, r), (c, b)\\}$ is a function from $X$ to $Y$.',
    method: 'Uniqueness of Image Check',
    steps: [
      'Step 1: Inspect the ordered pairs starting with $a \\in X$.\n$$(a, p) \\in R_1 \\text{ and } (a, r) \\in R_1$$',
      'Step 2: Check whether $R_1 \\subseteq X \\times Y$.\n$$b \\notin Y \\text{ in } (c, b), \\text{ and } a \\text{ has two images } p \\neq r.$$',
    ],
    finalAnswer: '$$R_1 \\text{ is not a function.}$$',
    conclusion: 'Element $a$ does not have a unique image in $Y$ (and $b \\notin Y$), so $R_1$ is not a function from $X$ to $Y$.',
    difficulty: 'easy',
  },
  {
    id: 'ex2-1-q1b', exerciseNumber: '2.1', questionNumber: '1', subQuestionNumber: '(b)',
    title: 'Test Relation R₂ for Function Property',
    prompt: 'Determine whether $R_2 = \\{(a, p), (b, r)\\}$ from $X = \\{a, b, c\\}$ to $Y = \\{p, r, s\\}$ is a function.',
    method: 'Domain Coverage Check',
    steps: [
      'Step 1: Check if every element of $X = \\{a, b, c\\}$ appears as a first coordinate.\n$$c \\in X \\text{ has no image in } R_2.$$',
    ],
    finalAnswer: '$$R_2 \\text{ is not a function.}$$',
    conclusion: 'Because $c \\in X$ has no image in $Y$, $R_2$ fails the definition of a function on $X$.',
    difficulty: 'easy',
  },
  {
    id: 'ex2-1-q1c', exerciseNumber: '2.1', questionNumber: '1', subQuestionNumber: '(c)',
    title: 'Test Relation R₃ for Function Property',
    prompt: 'Determine whether $R_3 = \\{(a, s), (b, s), (c, s)\\}$ from $X = \\{a, b, c\\}$ to $Y = \\{p, r, s\\}$ is a function.',
    method: 'Function Definition Check',
    steps: [
      'Step 1: Check each element of $X$.\n$$R_3(a) = s,\\; R_3(b) = s,\\; R_3(c) = s$$',
    ],
    finalAnswer: '$$R_3 \\text{ is a function (constant function).}$$',
    conclusion: 'Every element in $X$ has a unique image $s \\in Y$.',
    difficulty: 'easy',
  },
  {
    id: 'ex2-1-q1d', exerciseNumber: '2.1', questionNumber: '1', subQuestionNumber: '(d)',
    title: 'Test Relation R₄ for Function Property',
    prompt: 'Determine whether $R_4 = \\{(a, p), (b, p), (c, s)\\}$ from $X = \\{a, b, c\\}$ to $Y = \\{p, r, s\\}$ is a function.',
    method: 'Function Definition Check',
    steps: [
      'Step 1: Verify every $x \\in X$ has exactly one image in $Y$.\n$$R_4(a) = p,\\; R_4(b) = p,\\; R_4(c) = s$$',
    ],
    finalAnswer: '$$R_4 \\text{ is a function.}$$',
    conclusion: 'Each element of $X$ is paired with a unique element of $Y$ (many-one into).',
    difficulty: 'easy',
  },
  {
    id: 'ex2-1-q1e', exerciseNumber: '2.1', questionNumber: '1', subQuestionNumber: '(e)',
    title: 'Test Relation R₅ for Function Property',
    prompt: 'Determine whether $R_5 = \\{(a, p), (b, r), (c, s)\\}$ from $X = \\{a, b, c\\}$ to $Y = \\{p, r, s\\}$ is a function.',
    method: 'Function Definition Check',
    steps: [
      'Step 1: Verify every $x \\in X$ has a unique image in $Y$.\n$$R_5(a) = p,\\; R_5(b) = r,\\; R_5(c) = s$$',
    ],
    finalAnswer: '$$R_5 \\text{ is a function (bijective).}$$',
    conclusion: 'Every element in $X$ has a distinct unique image covering $Y$.',
    difficulty: 'easy',
  },
  // Q2
  {
    id: 'ex2-1-q2', exerciseNumber: '2.1', questionNumber: '2',
    title: 'Images Under f(x) = 1 - x',
    prompt: 'If $f : A \\to B$ where $A, B \\subseteq \\mathbb{R}$ is defined by $f(x) = 1 - x$, find the images of $1, \\frac{3}{2}, -1, 2 \\in A$.',
    method: 'Direct Function Evaluation',
    steps: [
      'Step 1: Substitute each input into $f(x) = 1 - x$.\n$$f(1) = 1 - 1 = 0$$\n$$f\\left(\\frac{3}{2}\\right) = 1 - \\frac{3}{2} = -\\frac{1}{2}$$\n$$f(-1) = 1 - (-1) = 2$$\n$$f(2) = 1 - 2 = -1$$',
    ],
    finalAnswer: '$$0,\\; -\\frac{1}{2},\\; 2,\\; -1$$',
    conclusion: 'The required images are $0, -\\frac{1}{2}, 2,$ and $-1$ respectively.',
    difficulty: 'easy',
  },
  // Q3(a)-(f)
  {
    id: 'ex2-1-q3a', exerciseNumber: '2.1', questionNumber: '3', subQuestionNumber: '(a)',
    title: 'Evaluate f(-1) and g(-1) on [-1, 2]',
    prompt: 'Let $f(x) = x + 2$ and $g(x) = 2|x| + 3x$ on $-1 \\le x \\le 2$. Find $f(-1)$ and $g(-1)$.',
    method: 'Domain Check & Substitution',
    steps: [
      'Step 1: Confirm $-1 \\in [-1, 2]$ and evaluate $f(-1)$ and $g(-1)$.\n$$f(-1) = -1 + 2 = 1$$\n$$g(-1) = 2|-1| + 3(-1) = 2 - 3 = -1$$',
    ],
    finalAnswer: '$$f(-1) = 1,\\; g(-1) = -1$$',
    conclusion: 'Both functions are defined at $x = -1$ and evaluate to $1$ and $-1$.',
    difficulty: 'easy',
  },
  {
    id: 'ex2-1-q3b', exerciseNumber: '2.1', questionNumber: '3', subQuestionNumber: '(b)',
    title: 'Evaluate f(0) and g(0) on [-1, 2]',
    prompt: 'Let $f(x) = x + 2$ and $g(x) = 2|x| + 3x$ on $-1 \\le x \\le 2$. Find $f(0)$ and $g(0)$.',
    method: 'Domain Check & Substitution',
    steps: [
      'Step 1: Substitute $x = 0 \\in [-1, 2]$.\n$$f(0) = 0 + 2 = 2$$\n$$g(0) = 2|0| + 3(0) = 0$$',
    ],
    finalAnswer: '$$f(0) = 2,\\; g(0) = 0$$',
    conclusion: 'At $x = 0$, $f(0) = 2$ and $g(0) = 0$.',
    difficulty: 'easy',
  },
  {
    id: 'ex2-1-q3c', exerciseNumber: '2.1', questionNumber: '3', subQuestionNumber: '(c)',
    title: 'Evaluate f(1) and g(1) on [-1, 2]',
    prompt: 'Let $f(x) = x + 2$ and $g(x) = 2|x| + 3x$ on $-1 \\le x \\le 2$. Find $f(1)$ and $g(1)$.',
    method: 'Domain Check & Substitution',
    steps: [
      'Step 1: Substitute $x = 1 \\in [-1, 2]$.\n$$f(1) = 1 + 2 = 3$$\n$$g(1) = 2|1| + 3(1) = 5$$',
    ],
    finalAnswer: '$$f(1) = 3,\\; g(1) = 5$$',
    conclusion: 'At $x = 1$, $f(1) = 3$ and $g(1) = 5$.',
    difficulty: 'easy',
  },
  {
    id: 'ex2-1-q3d', exerciseNumber: '2.1', questionNumber: '3', subQuestionNumber: '(d)',
    title: 'Evaluate f(2) and g(2) on [-1, 2]',
    prompt: 'Let $f(x) = x + 2$ and $g(x) = 2|x| + 3x$ on $-1 \\le x \\le 2$. Find $f(2)$ and $g(2)$.',
    method: 'Domain Check & Substitution',
    steps: [
      'Step 1: Substitute $x = 2 \\in [-1, 2]$.\n$$f(2) = 2 + 2 = 4$$\n$$g(2) = 2|2| + 3(2) = 4 + 6 = 10$$',
    ],
    finalAnswer: '$$f(2) = 4,\\; g(2) = 10$$',
    conclusion: 'At $x = 2$, $f(2) = 4$ and $g(2) = 10$.',
    difficulty: 'easy',
  },
  {
    id: 'ex2-1-q3e', exerciseNumber: '2.1', questionNumber: '3', subQuestionNumber: '(e)',
    title: 'Check f(-2) and g(-2) Outside [-1, 2]',
    prompt: 'For $f(x) = x + 2$ and $g(x) = 2|x| + 3x$ restricted to $-1 \\le x \\le 2$, find $f(-2)$ and $g(-2)$.',
    method: 'Domain Restriction Check',
    steps: [
      'Step 1: Check whether $x = -2$ lies in $[-1, 2]$.\n$$-2 \\notin [-1, 2]$$',
    ],
    finalAnswer: '$$\\text{Not defined}$$',
    conclusion: 'Because $-2$ lies outside the given domain $[-1, 2]$, neither $f(-2)$ nor $g(-2)$ is defined.',
    difficulty: 'easy',
  },
  {
    id: 'ex2-1-q3f', exerciseNumber: '2.1', questionNumber: '3', subQuestionNumber: '(f)',
    title: 'Check f(3) and g(3) Outside [-1, 2]',
    prompt: 'For $f(x) = x + 2$ and $g(x) = 2|x| + 3x$ restricted to $-1 \\le x \\le 2$, find $f(3)$ and $g(3)$.',
    method: 'Domain Restriction Check',
    steps: [
      'Step 1: Check whether $x = 3$ lies in $[-1, 2]$.\n$$3 \\notin [-1, 2]$$',
    ],
    finalAnswer: '$$\\text{Not defined}$$',
    conclusion: 'Because $3$ lies outside $[-1, 2]$, neither $f(3)$ nor $g(3)$ is defined.',
    difficulty: 'easy',
  },
  // Q4(i)(a)-(d)
  {
    id: 'ex2-1-q4ia', exerciseNumber: '2.1', questionNumber: '4(i)', subQuestionNumber: '(a)',
    title: 'Piecewise Function Value f(-1/2)',
    prompt: 'For $f(x) = \\begin{cases} 3 + 2x, & -\\frac{1}{2} \\le x < 0 \\\\ 3 - 2x, & 0 \\le x < \\frac{1}{2} \\\\ -3 - 2x, & x \\ge \\frac{1}{2} \\end{cases}$, find $f\\left(-\\frac{1}{2}\\right)$.',
    method: 'Piecewise Branch Selection',
    steps: [
      'Step 1: Select the branch containing $x = -\\frac{1}{2}$ ($-\\frac{1}{2} \\le x < 0$).\n$$f(x) = 3 + 2x$$',
      'Step 2: Substitute $x = -\\frac{1}{2}$.\n$$f\\left(-\\frac{1}{2}\\right) = 3 + 2\\left(-\\frac{1}{2}\\right) = 3 - 1 = 2$$',
    ],
    finalAnswer: '$$2$$',
    conclusion: 'Using the first branch yields $f(-1/2) = 2$.',
    difficulty: 'easy',
  },
  {
    id: 'ex2-1-q4ib', exerciseNumber: '2.1', questionNumber: '4(i)', subQuestionNumber: '(b)',
    title: 'Piecewise Function Value f(0)',
    prompt: 'Using the same piecewise function $f(x)$, find $f(0)$.',
    method: 'Piecewise Branch Selection',
    steps: [
      'Step 1: Select the branch containing $x = 0$ ($0 \\le x < \\frac{1}{2}$).\n$$f(0) = 3 - 2(0) = 3$$',
    ],
    finalAnswer: '$$3$$',
    conclusion: 'At $x = 0$, $f(0) = 3$.',
    difficulty: 'easy',
  },
  {
    id: 'ex2-1-q4ic', exerciseNumber: '2.1', questionNumber: '4(i)', subQuestionNumber: '(c)',
    title: 'Piecewise Function Value f(1/2)',
    prompt: 'Using the same piecewise function $f(x)$, find $f\\left(\\frac{1}{2}\\right)$.',
    method: 'Piecewise Branch Selection',
    steps: [
      'Step 1: Select the branch containing $x = \\frac{1}{2}$ ($x \\ge \\frac{1}{2}$).\n$$f\\left(\\frac{1}{2}\\right) = -3 - 2\\left(\\frac{1}{2}\\right) = -3 - 1 = -4$$',
    ],
    finalAnswer: '$$-4$$',
    conclusion: 'Using the third branch gives $f(1/2) = -4$.',
    difficulty: 'easy',
  },
  {
    id: 'ex2-1-q4id', exerciseNumber: '2.1', questionNumber: '4(i)', subQuestionNumber: '(d)',
    title: 'Difference Quotient (f(h) - f(0))/h',
    prompt: 'Using the same piecewise function $f(x)$, find $\\frac{f(h) - f(0)}{h}$ for $0 < h < \\frac{1}{2}$.',
    method: 'Difference Quotient',
    steps: [
      'Step 1: Evaluate $f(h)$ on $0 < h < \\frac{1}{2}$ and $f(0)$.\n$$f(h) = 3 - 2h$$\n$$f(0) = 3$$',
      'Step 2: Substitute into $\\frac{f(h) - f(0)}{h}$ and simplify ($h \\neq 0$).\n$$\\frac{(3 - 2h) - 3}{h} = \\frac{-2h}{h} = -2$$',
    ],
    finalAnswer: '$$-2$$',
    conclusion: 'The difference quotient simplifies to the slope $-2$ of the middle linear branch.',
    difficulty: 'medium',
  },
  // Q4(ii)(a)-(e)
  {
    id: 'ex2-1-q4iia', exerciseNumber: '2.1', questionNumber: '4(ii)', subQuestionNumber: '(a)',
    title: 'Piecewise Value f(2)',
    prompt: 'Let $f(x) = \\begin{cases} 4x - 2, & x \\ge 1 \\\\ 2x, & x < 1 \\end{cases}$. Find $f(2)$.',
    method: 'Piecewise Branch Selection',
    steps: ['Step 1: Since $2 \\ge 1$, use $f(x) = 4x - 2$.\n$$f(2) = 4(2) - 2 = 6$$'],
    finalAnswer: '$$6$$',
    conclusion: '$f(2) = 6$.',
    difficulty: 'easy',
  },
  {
    id: 'ex2-1-q4iib', exerciseNumber: '2.1', questionNumber: '4(ii)', subQuestionNumber: '(b)',
    title: 'Piecewise Value f(1)',
    prompt: 'Using $f(x) = \\begin{cases} 4x - 2, & x \\ge 1 \\\\ 2x, & x < 1 \\end{cases}$, find $f(1)$.',
    method: 'Piecewise Branch Selection',
    steps: ['Step 1: Since $1 \\ge 1$, use $f(x) = 4x - 2$.\n$$f(1) = 4(1) - 2 = 2$$'],
    finalAnswer: '$$2$$',
    conclusion: '$f(1) = 2$.',
    difficulty: 'easy',
  },
  {
    id: 'ex2-1-q4iic', exerciseNumber: '2.1', questionNumber: '4(ii)', subQuestionNumber: '(c)',
    title: 'Piecewise Value f(0)',
    prompt: 'Using $f(x) = \\begin{cases} 4x - 2, & x \\ge 1 \\\\ 2x, & x < 1 \\end{cases}$, find $f(0)$.',
    method: 'Piecewise Branch Selection',
    steps: ['Step 1: Since $0 < 1$, use $f(x) = 2x$.\n$$f(0) = 2(0) = 0$$'],
    finalAnswer: '$$0$$',
    conclusion: '$f(0) = 0$.',
    difficulty: 'easy',
  },
  {
    id: 'ex2-1-q4iid', exerciseNumber: '2.1', questionNumber: '4(ii)', subQuestionNumber: '(d)',
    title: 'Piecewise Value f(-1)',
    prompt: 'Using $f(x) = \\begin{cases} 4x - 2, & x \\ge 1 \\\\ 2x, & x < 1 \\end{cases}$, find $f(-1)$.',
    method: 'Piecewise Branch Selection',
    steps: ['Step 1: Since $-1 < 1$, use $f(x) = 2x$.\n$$f(-1) = 2(-1) = -2$$'],
    finalAnswer: '$$-2$$',
    conclusion: '$f(-1) = -2$.',
    difficulty: 'easy',
  },
  {
    id: 'ex2-1-q4iie', exerciseNumber: '2.1', questionNumber: '4(ii)', subQuestionNumber: '(e)',
    title: 'Evaluate (f(h) - f(1))/h for h > 1',
    prompt: 'Using $f(x) = \\begin{cases} 4x - 2, & x \\ge 1 \\\\ 2x, & x < 1 \\end{cases}$, find $\\frac{f(h) - f(1)}{h}$ for $h > 1$.',
    method: 'Algebraic Simplification',
    steps: [
      'Step 1: Evaluate $f(h)$ for $h > 1$ and $f(1)$.\n$$f(h) = 4h - 2$$\n$$f(1) = 2$$',
      'Step 2: Substitute and factor the numerator.\n$$\\frac{f(h) - f(1)}{h} = \\frac{4h - 2 - 2}{h} = \\frac{4(h - 1)}{h}$$',
    ],
    finalAnswer: '$$\\frac{4(h - 1)}{h}$$',
    conclusion: 'For $h > 1$, the expression equals $\\frac{4(h - 1)}{h}$.',
    difficulty: 'medium',
  },
  // Q5(i)-(ii)
  {
    id: 'ex2-1-q5i', exerciseNumber: '2.1', questionNumber: '5', subQuestionNumber: '(i)',
    title: 'Range of f(x) = x/(x + 2) on Finite Domain',
    prompt: 'Let $A = \\{-1, 0, 2, 4, 6\\}$ and $f : A \\to \\mathbb{R}$ be defined by $f(x) = \\frac{x}{x + 2}$. Find the range of $f$.',
    method: 'Tabular Evaluation',
    steps: [
      'Step 1: Compute $f(x) = \\frac{x}{x + 2}$ for every $x \\in A$.\n\n| $x$ | $-1$ | $0$ | $2$ | $4$ | $6$ |\n| :---: | :---: | :---: | :---: | :---: | :---: |\n| $f(x)$ | $-1$ | $0$ | $\\frac{1}{2}$ | $\\frac{2}{3}$ | $\\frac{3}{4}$ |',
    ],
    finalAnswer: '$$\\text{Ran}(f) = \\left\\{-1,\\; 0,\\; \\frac{1}{2},\\; \\frac{2}{3},\\; \\frac{3}{4}\\right\\}$$',
    conclusion: 'Evaluating $f$ at all 5 elements of $A$ gives the complete range.',
    difficulty: 'easy',
  },
  {
    id: 'ex2-1-q5ii', exerciseNumber: '2.1', questionNumber: '5', subQuestionNumber: '(ii)',
    title: 'Range of f(x) = x(x + 1)/(x + 2) on Finite Domain',
    prompt: 'Let $A = \\{-1, 0, 2, 4, 6\\}$ and $f : A \\to \\mathbb{R}$ be defined by $f(x) = \\frac{x(x + 1)}{x + 2}$. Find the range of $f$.',
    method: 'Tabular Evaluation',
    steps: [
      'Step 1: Compute $f(x) = \\frac{x(x + 1)}{x + 2}$ for every $x \\in A$.\n\n| $x$ | $-1$ | $0$ | $2$ | $4$ | $6$ |\n| :---: | :---: | :---: | :---: | :---: | :---: |\n| $f(x)$ | $0$ | $0$ | $\\frac{3}{2}$ | $\\frac{10}{3}$ | $\\frac{21}{4}$ |',
    ],
    finalAnswer: '$$\\text{Ran}(f) = \\left\\{0,\\; \\frac{3}{2},\\; \\frac{10}{3},\\; \\frac{21}{4}\\right\\}$$',
    conclusion: 'Since $f(-1) = f(0) = 0$, the distinct range set has 4 elements.',
    difficulty: 'easy',
  },
  // Q6
  {
    id: 'ex2-1-q6', exerciseNumber: '2.1', questionNumber: '6',
    title: 'Equality of Two Functions f and g',
    prompt: 'Determine whether $f(x) = x^2$ on $A = \\{-1, -2, -3\\}$ and $g = \\{(-1, 1), (-2, 4), (-3, 9)\\}$ (shown in the arrow diagram) are equal.',
    method: 'Function Equality Check',
    steps: [
      'Step 1: List the ordered pairs of $f$.\n$$f(-1) = 1,\\; f(-2) = 4,\\; f(-3) = 9$$\n$$f = \\{(-1, 1), (-2, 4), (-3, 9)\\}$$',
      'Step 2: Compare $f$ and $g$.\n$$f = g$$',
    ],
    finalAnswer: '$$f \\text{ and } g \\text{ are equal.}$$',
    conclusion: 'Both functions have the same domain $A$ and assign the exact same image to every element.',
    difficulty: 'easy',
  },
  // Q7(a)-(d)
  {
    id: 'ex2-1-q7a', exerciseNumber: '2.1', questionNumber: '7', subQuestionNumber: '(a)',
    title: 'One-One Test on Finite Mapping',
    prompt: 'Let $A = \\{-2, -1, 0, 1, 2\\}$, $B = \\{4, 0, 1\\}$, with $f(-2) = f(2) = 4$, $f(0) = 0$, $f(-1) = f(1) = 1$. Is $f$ one-one?',
    method: 'Counterexample Check',
    steps: [
      'Step 1: Compare images of distinct elements $-2$ and $2$.\n$$-2 \\neq 2 \\quad \\text{but} \\quad f(-2) = f(2) = 4$$',
    ],
    finalAnswer: '$$f \\text{ is not one-one.}$$',
    conclusion: 'Because distinct inputs share the same output, $f$ is many-one.',
    difficulty: 'easy',
  },
  {
    id: 'ex2-1-q7b', exerciseNumber: '2.1', questionNumber: '7', subQuestionNumber: '(b)',
    title: 'One-One Test for f(x) = x² on Positive Integers',
    prompt: 'Let $A = \\{1, 2, 3, \\dots\\}$ and $B = \\{1, 4, 9, \\dots\\}$ with $f(x) = x^2$. Is $f$ one-one?',
    method: 'Injectivity Proof',
    steps: [
      'Step 1: Assume $f(x_1) = f(x_2)$ for $x_1, x_2 \\in A$ ($x_1, x_2 > 0$).\n$$x_1^2 = x_2^2$$\n$$x_1 = x_2 \\quad (\\text{since } x_1, x_2 > 0)$$',
    ],
    finalAnswer: '$$f \\text{ is one-one (and onto).}$$',
    conclusion: 'Restricting $x^2$ to positive integers makes it strictly increasing and therefore one-one.',
    difficulty: 'easy',
  },
  {
    id: 'ex2-1-q7c', exerciseNumber: '2.1', questionNumber: '7', subQuestionNumber: '(c)',
    title: 'One-One Test for f(x) = x² on [-2, 2]',
    prompt: 'Determine whether $f : [-2, 2] \\to \\mathbb{R}$ defined by $f(x) = x^2$ is one-one.',
    method: 'Counterexample Check',
    steps: [
      'Step 1: Test $x_1 = -2$ and $x_2 = 2$ in $[-2, 2]$.\n$$f(-2) = (-2)^2 = 4$$\n$$f(2) = 2^2 = 4$$',
      'Step 2: Note that $-2 \\neq 2$ while $f(-2) = f(2)$.\n$$f \\text{ fails the one-one condition.}$$',
    ],
    finalAnswer: '$$f \\text{ is not one-one.}$$',
    conclusion: 'On a symmetric interval around $0$, $x^2$ maps opposite numbers to the same square.',
    verifiedNotes: 'Fixed source typo x₁² = (-x₂)² and wrong alternative conclusion ("not onto" instead of "not one-one").',
    difficulty: 'easy',
  },
  {
    id: 'ex2-1-q7d', exerciseNumber: '2.1', questionNumber: '7', subQuestionNumber: '(d)',
    title: 'One-One Test for f(x) = x² on [0, 3]',
    prompt: 'Determine whether $f : [0, 3] \\to \\mathbb{R}$ defined by $f(x) = x^2$ is one-one.',
    method: 'Injectivity Proof',
    steps: [
      'Step 1: Assume $f(x_1) = f(x_2)$ for $x_1, x_2 \\in [0, 3]$.\n$$x_1^2 = x_2^2$$\n$$x_1 = x_2 \\quad (\\text{since } x_1, x_2 \\ge 0)$$',
    ],
    finalAnswer: '$$f \\text{ is one-one.}$$',
    conclusion: 'On $[0, 3]$, $x \\ge 0$, so $x^2$ is strictly increasing and one-one.',
    verifiedNotes: 'Corrected source domain typo [0, -3] to [0, 3].',
    difficulty: 'easy',
  },
  // Q8(i)-(v)
  {
    id: 'ex2-1-q8i', exerciseNumber: '2.1', questionNumber: '8', subQuestionNumber: '(i)',
    title: 'Classify f : {1, -3, 3} → {1, 9}, f(x) = x²',
    prompt: 'Examine whether $f : A \\to B$ defined by $f(x) = x^2$ with $A = \\{1, -3, 3\\}$ and $B = \\{1, 9\\}$ is one-one, onto, both, or neither.',
    method: 'Element Evaluation',
    steps: [
      'Step 1: Evaluate all images.\n$$f(1) = 1,\\; f(-3) = 9,\\; f(3) = 9$$',
      'Step 2: Check injectivity and surjectivity.\n$$f(-3) = f(3) = 9 \\implies \\text{not one-one}$$\n$$\\text{Ran}(f) = \\{1, 9\\} = B \\implies \\text{onto}$$',
    ],
    finalAnswer: '$$\\text{Not one-one, but onto.}$$',
    conclusion: 'The function covers $B$ completely while mapping $-3$ and $3$ to $9$.',
    difficulty: 'easy',
  },
  {
    id: 'ex2-1-q8ii', exerciseNumber: '2.1', questionNumber: '8', subQuestionNumber: '(ii)',
    title: 'Classify f : N → N, f(x) = 2x',
    prompt: 'Examine whether $f : \\mathbb{N} \\to \\mathbb{N}$ defined by $f(x) = 2x$ is one-one, onto, both, or neither.',
    method: 'Injectivity & Surjectivity Test',
    steps: [
      'Step 1: Test one-one.\n$$f(x_1) = f(x_2) \\implies 2x_1 = 2x_2 \\implies x_1 = x_2$$',
      'Step 2: Test onto ($y = 2x \\implies x = \\frac{y}{2}$).\n$$\\text{For odd } y \\in \\mathbb{N} \\text{ (e.g. } y = 1\\text{), } x = \\frac{1}{2} \\notin \\mathbb{N}.$$',
    ],
    finalAnswer: '$$\\text{One-one, but not onto.}$$',
    conclusion: 'Every natural number has a unique double, but odd natural numbers have no preimage in $\\mathbb{N}$.',
    difficulty: 'easy',
  },
  {
    id: 'ex2-1-q8iii', exerciseNumber: '2.1', questionNumber: '8', subQuestionNumber: '(iii)',
    title: 'Classify f : (-2, 2) → R, f(x) = x²',
    prompt: 'Examine whether $f : (-2, 2) \\to \\mathbb{R}$ defined by $f(x) = x^2$ is one-one, onto, both, or neither.',
    method: 'Counterexample Test',
    steps: [
      'Step 1: Test one-one.\n$$f(-1) = 1 = f(1) \\text{ with } -1 \\neq 1 \\implies \\text{not one-one}$$',
      'Step 2: Test onto.\n$$\\text{For } y = -1 \\in \\mathbb{R},\\; x^2 = -1 \\text{ has no real solution.}$$',
    ],
    finalAnswer: '$$\\text{Neither one-one nor onto.}$$',
    conclusion: 'Negative numbers have no preimage and opposite inputs share squares.',
    difficulty: 'easy',
  },
  {
    id: 'ex2-1-q8iv', exerciseNumber: '2.1', questionNumber: '8', subQuestionNumber: '(iv)',
    title: 'Classify f : Q → Q, f(x) = 6x + 5',
    prompt: 'Examine whether $f : \\mathbb{Q} \\to \\mathbb{Q}$ defined by $f(x) = 6x + 5$ is one-one, onto, both, or neither.',
    method: 'Bijection Proof',
    steps: [
      'Step 1: Test one-one.\n$$6x_1 + 5 = 6x_2 + 5 \\implies x_1 = x_2$$',
      'Step 2: Test onto.\n$$y = 6x + 5 \\implies x = \\frac{y - 5}{6} \\in \\mathbb{Q} \\text{ for all } y \\in \\mathbb{Q}.$$',
    ],
    finalAnswer: '$$\\text{Both one-one and onto (bijective).}$$',
    conclusion: 'Non-zero linear functions over $\\mathbb{Q}$ are bijections.',
    difficulty: 'easy',
  },
  {
    id: 'ex2-1-q8v', exerciseNumber: '2.1', questionNumber: '8', subQuestionNumber: '(v)',
    title: 'Classify f : R → R, f(x) = x³',
    prompt: 'Examine whether $f : \\mathbb{R} \\to \\mathbb{R}$ defined by $f(x) = x^3$ is one-one, onto, both, or neither.',
    method: 'Bijection Proof',
    steps: [
      'Step 1: Test one-one.\n$$x_1^3 = x_2^3 \\implies x_1 = x_2$$',
      'Step 2: Test onto.\n$$y = x^3 \\implies x = \\sqrt[3]{y} \\in \\mathbb{R} \\text{ for all } y \\in \\mathbb{R}.$$',
    ],
    finalAnswer: '$$\\text{Both one-one and onto (bijective).}$$',
    conclusion: 'Every real number has a unique real cube root, so $f(x) = x^3$ is bijective on $\\mathbb{R}$.',
    difficulty: 'easy',
  },
  // Q9(a)-(b)
  {
    id: 'ex2-1-q9a', exerciseNumber: '2.1', questionNumber: '9', subQuestionNumber: '(a)',
    title: 'Range & Classification of f(x) = x²/6',
    prompt: 'Let $f : A \\to B$ be defined by $f(x) = \\frac{x^2}{6}$ with $A = \\{-2, -1, 0, 1, 2\\}$ and $B = \\left\\{0, \\frac{1}{6}, \\frac{2}{3}\\right\\}$. Find $\\text{Ran}(f)$ and check if $f$ is one-one and onto.',
    method: 'Tabular Evaluation & Mapping',
    steps: [
      'Step 1: Tabulate $f(x) = \\frac{x^2}{6}$ for all $x \\in A$.\n\n| $x$ | $-2$ | $-1$ | $0$ | $1$ | $2$ |\n| :---: | :---: | :---: | :---: | :---: | :---: |\n| $f(x)$ | $\\frac{2}{3}$ | $\\frac{1}{6}$ | $0$ | $\\frac{1}{6}$ | $\\frac{2}{3}$ |',
      'Step 2: Classify.\n$$f(-2) = f(2) = \\frac{2}{3} \\implies \\text{not one-one}$$\n$$\\text{Ran}(f) = \\left\\{0, \\frac{1}{6}, \\frac{2}{3}\\right\\} = B \\implies \\text{onto}$$',
    ],
    finalAnswer: '$$\\text{Ran}(f) = \\left\\{0, \\frac{1}{6}, \\frac{2}{3}\\right\\};\\; \\text{not one-one, but onto.}$$',
    conclusion: 'All elements of $B$ are hit, but symmetric inputs share images.',
    difficulty: 'medium',
  },
  {
    id: 'ex2-1-q9b', exerciseNumber: '2.1', questionNumber: '9', subQuestionNumber: '(b)',
    title: 'Range & Bijection Adjustment for f(x) = (x+1)/(2x-1)',
    prompt: 'Let $f : A \\to B$ be defined by $f(x) = \\frac{x + 1}{2x - 1}$ with $A = \\{-1, 0, 1, 2, 3, 4\\}$ and $B = \\left\\{-1, 0, \\frac{4}{5}, \\frac{5}{7}, 1, 2, 3\\right\\}$. Find $\\text{Ran}(f)$, check if $f$ is bijective, and state how to make it bijective.',
    method: 'Tabular Evaluation & Codomain Restriction',
    steps: [
      'Step 1: Compute $f(x) = \\frac{x + 1}{2x - 1}$ for all $x \\in A$.\n\n| $x$ | $-1$ | $0$ | $1$ | $2$ | $3$ | $4$ |\n| :---: | :---: | :---: | :---: | :---: | :---: | :---: |\n| $f(x)$ | $0$ | $-1$ | $2$ | $1$ | $\\frac{4}{5}$ | $\\frac{5}{7}$ |',
      'Step 2: Compare $\\text{Ran}(f)$ with $B$.\n$$\\text{Ran}(f) = \\left\\{-1, 0, \\frac{4}{5}, \\frac{5}{7}, 1, 2\\right\\} \\subsetneq B \\quad (3 \\notin \\text{Ran}(f))$$',
    ],
    finalAnswer: '$$\\text{Ran}(f) = \\left\\{-1, 0, \\frac{4}{5}, \\frac{5}{7}, 1, 2\\right\\};\\; \\text{one-one and into. Remove } 3 \\text{ from } B \\text{ to make } f \\text{ bijective.}$$',
    conclusion: 'All 6 images are distinct (one-one), and excluding the uncovered element $3$ from $B$ makes $f$ onto as well.',
    verifiedNotes: 'Restored 0 and 1 to Ran(f) (omitted in the manual’s printed Ran(f) list).',
    difficulty: 'medium',
  },
];

export const MATH_CHAPTER2_EXERCISE_2_2: MathChapter2QuestionItem[] = [
  // Q1(a)-(f)
  {
    id: 'ex2-2-q1a', exerciseNumber: '2.2', questionNumber: '1', subQuestionNumber: '(a)',
    title: 'Preimage f⁻¹(1) from Arrow Diagram',
    prompt: 'From the given arrow diagram of $f : A \\to B$ where $A = B = \\{1, 2, 3, 4, 5\\}$, find $f^{-1}(1)$.',
    method: 'Arrow Diagram Preimage',
    steps: ['Step 1: Locate the element(s) in $A$ mapped to $1 \\in B$.\n$$f(2) = 1 \\implies f^{-1}(1) = \\{2\\}$$'],
    finalAnswer: '$$\\{2\\}$$',
    conclusion: 'Only $2$ maps to $1$.',
    difficulty: 'easy',
  },
  {
    id: 'ex2-2-q1b', exerciseNumber: '2.2', questionNumber: '1', subQuestionNumber: '(b)',
    title: 'Preimage f⁻¹(3) from Arrow Diagram',
    prompt: 'From the given arrow diagram of $f : A \\to B$, find $f^{-1}(3)$.',
    method: 'Arrow Diagram Preimage',
    steps: ['Step 1: Locate all elements in $A$ mapped to $3 \\in B$.\n$$f(1) = f(3) = f(5) = 3 \\implies f^{-1}(3) = \\{1, 3, 5\\}$$'],
    finalAnswer: '$$\\{1, 3, 5\\}$$',
    conclusion: 'Three elements ($1, 3, 5$) share the image $3$.',
    difficulty: 'easy',
  },
  {
    id: 'ex2-2-q1c', exerciseNumber: '2.2', questionNumber: '1', subQuestionNumber: '(c)',
    title: 'Preimage f⁻¹(5) from Arrow Diagram',
    prompt: 'From the given arrow diagram of $f : A \\to B$, find $f^{-1}(5)$.',
    method: 'Arrow Diagram Preimage',
    steps: ['Step 1: Locate the element(s) in $A$ mapped to $5 \\in B$.\n$$f(4) = 5 \\implies f^{-1}(5) = \\{4\\}$$'],
    finalAnswer: '$$\\{4\\}$$',
    conclusion: 'Only $4$ maps to $5$.',
    difficulty: 'easy',
  },
  {
    id: 'ex2-2-q1d', exerciseNumber: '2.2', questionNumber: '1', subQuestionNumber: '(d)',
    title: 'Preimage f⁻¹(2) from Arrow Diagram',
    prompt: 'From the given arrow diagram of $f : A \\to B$, find $f^{-1}(2)$.',
    method: 'Arrow Diagram Preimage',
    steps: ['Step 1: Check if any arrow points to $2 \\in B$.\n$$\\text{No element maps to } 2 \\implies f^{-1}(2) = \\emptyset$$'],
    finalAnswer: '$$\\emptyset$$',
    conclusion: 'The preimage of $2$ is empty.',
    difficulty: 'easy',
  },
  {
    id: 'ex2-2-q1e', exerciseNumber: '2.2', questionNumber: '1', subQuestionNumber: '(e)',
    title: 'Preimage f⁻¹({1, 3, 5}) from Arrow Diagram',
    prompt: 'From the given arrow diagram of $f : A \\to B$, find $f^{-1}(\\{1, 3, 5\\})$.',
    method: 'Union of Preimages',
    steps: ['Step 1: Take the union $f^{-1}(1) \\cup f^{-1}(3) \\cup f^{-1}(5)$.\n$$\\{2\\} \\cup \\{1, 3, 5\\} \\cup \\{4\\} = \\{1, 2, 3, 4, 5\\}$$'],
    finalAnswer: '$$\\{1, 2, 3, 4, 5\\}$$',
    conclusion: 'Every element of $A$ maps into $\\{1, 3, 5\\}$.',
    difficulty: 'easy',
  },
  {
    id: 'ex2-2-q1f', exerciseNumber: '2.2', questionNumber: '1', subQuestionNumber: '(f)',
    title: 'Preimage f⁻¹({2, 4}) from Arrow Diagram',
    prompt: 'From the given arrow diagram of $f : A \\to B$, find $f^{-1}(\\{2, 4\\})$.',
    method: 'Union of Preimages',
    steps: ['Step 1: Check if any element maps to $2$ or $4$.\n$$f^{-1}(2) = \\emptyset,\\; f^{-1}(4) = \\emptyset \\implies f^{-1}(\\{2, 4\\}) = \\emptyset$$'],
    finalAnswer: '$$\\emptyset$$',
    conclusion: 'Neither $2$ nor $4$ has a preimage in $A$.',
    difficulty: 'easy',
  },
  // Q2(a)-(b)
  {
    id: 'ex2-2-q2a', exerciseNumber: '2.2', questionNumber: '2', subQuestionNumber: '(a)',
    title: 'Inverse Ordered Pairs from Finite Function',
    prompt: 'If $A = \\{0, 1, 2, 3\\}$, $B = \\{10, 13, 16, 19\\}$ and $f : A \\to B$ has $f(0)=10, f(1)=13, f(2)=16, f(3)=19$, write $f^{-1} : B \\to A$ as ordered pairs.',
    method: 'Ordered Pair Inversion',
    steps: [
      'Step 1: Write $f$ as ordered pairs.\n$$f = \\{(0, 10), (1, 13), (2, 16), (3, 19)\\}$$',
      'Step 2: Swap each $(x, y)$ to $(y, x)$.\n$$f^{-1} = \\{(10, 0), (13, 1), (16, 2), (19, 3)\\}$$',
    ],
    finalAnswer: '$$f^{-1} = \\{(10, 0), (13, 1), (16, 2), (19, 3)\\}$$',
    conclusion: 'Swapping coordinates yields the inverse bijection $f^{-1} : B \\to A$.',
    verifiedNotes: 'Included 13 in B and fixed (1, 3) OCR typo to (1, 13).',
    difficulty: 'easy',
  },
  {
    id: 'ex2-2-q2b', exerciseNumber: '2.2', questionNumber: '2', subQuestionNumber: '(b)',
    title: 'Inverse Ordered Pairs for Fractional Images',
    prompt: 'If $X = \\{-1, 1, 2, 4\\}$, $Y = \\left\\{\\frac{1}{5}, \\frac{2}{5}, \\frac{1}{2}, 1\\right\\}$ and $f(-1)=\\frac{1}{5}, f(1)=1, f(2)=\\frac{1}{2}, f(4)=\\frac{2}{5}$, write $f^{-1}$ as ordered pairs.',
    method: 'Ordered Pair Inversion',
    steps: [
      'Step 1: Swap $(x, y)$ to $(y, x)$.\n$$f^{-1} = \\left\\{\\left(\\frac{1}{5}, -1\\right),\\; (1, 1),\\; \\left(\\frac{1}{2}, 2\\right),\\; \\left(\\frac{2}{5}, 4\\right)\\right\\}$$',
    ],
    finalAnswer: '$$f^{-1} = \\left\\{\\left(\\frac{1}{5}, -1\\right), (1, 1), \\left(\\frac{1}{2}, 2\\right), \\left(\\frac{2}{5}, 4\\right)\\right\\}$$',
    conclusion: 'Reversing each ordered pair gives $f^{-1}$.',
    verifiedNotes: 'Clarified Y = {1/5, 2/5, 1/2, 1} matching f(4) = 2/5.',
    difficulty: 'easy',
  },
  // Q3(a)-(e)
  {
    id: 'ex2-2-q3a', exerciseNumber: '2.2', questionNumber: '3', subQuestionNumber: '(a)',
    title: 'Inverse of f(x) = x + 1',
    prompt: 'Find $f^{-1}(x)$ for $f : \\mathbb{R} \\to \\mathbb{R}$ defined by $f(x) = x + 1$.',
    method: 'Bijection Check & Algebraic Inversion',
    steps: [
      'Step 1: Verify one-one and onto ($f$ is bijective on $\\mathbb{R}$).\n$$f(x_1) = f(x_2) \\implies x_1 + 1 = x_2 + 1 \\implies x_1 = x_2$$',
      'Step 2: Solve $y = x + 1$ for $x$.\n$$x = y - 1 \\implies f^{-1}(y) = y - 1$$',
      'Step 3: Replace dummy variable $y$ with $x$.\n$$f^{-1}(x) = x - 1$$',
    ],
    finalAnswer: '$$f^{-1}(x) = x - 1$$',
    conclusion: 'Subtracting $1$ undoes adding $1$.',
    difficulty: 'easy',
  },
  {
    id: 'ex2-2-q3b', exerciseNumber: '2.2', questionNumber: '3', subQuestionNumber: '(b)',
    title: 'Inverse of f(x) = 2x + 3',
    prompt: 'Find $f^{-1}(x)$ for $f : \\mathbb{R} \\to \\mathbb{R}$ defined by $f(x) = 2x + 3$.',
    method: 'Bijection Check & Algebraic Inversion',
    steps: [
      'Step 1: Verify one-one and onto.\n$$2x_1 + 3 = 2x_2 + 3 \\implies x_1 = x_2$$',
      'Step 2: Solve $y = 2x + 3$ for $x$.\n$$2x = y - 3$$\n$$x = \\frac{y - 3}{2}$$',
      'Step 3: Replace $y$ by $x$.\n$$f^{-1}(x) = \\frac{x - 3}{2}$$',
    ],
    finalAnswer: '$$f^{-1}(x) = \\frac{x - 3}{2}$$',
    conclusion: 'The inverse of $f(x) = 2x + 3$ is $\\frac{x - 3}{2}$.',
    verifiedNotes: 'Fixed source header typo f(x) = 2x + 1 to 2x + 3.',
    difficulty: 'easy',
  },
  {
    id: 'ex2-2-q3c', exerciseNumber: '2.2', questionNumber: '3', subQuestionNumber: '(c)',
    title: 'Inverse of f(x) = 2x + 5',
    prompt: 'Find $f^{-1}(x)$ for $f : \\mathbb{R} \\to \\mathbb{R}$ defined by $f(x) = 2x + 5$.',
    method: 'Algebraic Inversion',
    steps: [
      'Step 1: Set $y = 2x + 5$ and solve for $x$.\n$$x = \\frac{y - 5}{2}$$',
      'Step 2: Replace $y$ by $x$.\n$$f^{-1}(x) = \\frac{x - 5}{2}$$',
    ],
    finalAnswer: '$$f^{-1}(x) = \\frac{x - 5}{2}$$',
    conclusion: 'The inverse formula is $\\frac{x - 5}{2}$.',
    difficulty: 'easy',
  },
  {
    id: 'ex2-2-q3d', exerciseNumber: '2.2', questionNumber: '3', subQuestionNumber: '(d)',
    title: 'Inverse of f(x) = x³ + 5',
    prompt: 'Find $f^{-1}(x)$ for $f : \\mathbb{R} \\to \\mathbb{R}$ defined by $f(x) = x^3 + 5$.',
    method: 'Algebraic Inversion',
    steps: [
      'Step 1: Verify bijection on $\\mathbb{R}$ and solve $y = x^3 + 5$ for $x$.\n$$x^3 = y - 5$$\n$$x = \\sqrt[3]{y - 5}$$',
      'Step 2: Replace $y$ by $x$.\n$$f^{-1}(x) = \\sqrt[3]{x - 5}$$',
    ],
    finalAnswer: '$$f^{-1}(x) = \\sqrt[3]{x - 5}$$',
    conclusion: 'Because $x^3 + 5$ is strictly increasing and onto $\\mathbb{R}$, its inverse is $\\sqrt[3]{x - 5}$.',
    difficulty: 'medium',
  },
  {
    id: 'ex2-2-q3e', exerciseNumber: '2.2', questionNumber: '3', subQuestionNumber: '(e)',
    title: 'Inverse of f(x) = 3x - 2',
    prompt: 'Find $f^{-1}(x)$ for $f : \\mathbb{R} \\to \\mathbb{R}$ defined by $f(x) = 3x - 2$.',
    method: 'Algebraic Inversion',
    steps: [
      'Step 1: Set $y = 3x - 2$ and solve for $x$.\n$$x = \\frac{y + 2}{3}$$',
      'Step 2: Replace $y$ by $x$.\n$$f^{-1}(x) = \\frac{x + 2}{3}$$',
    ],
    finalAnswer: '$$f^{-1}(x) = \\frac{x + 2}{3}$$',
    conclusion: 'The inverse formula is $\\frac{x + 2}{3}$.',
    difficulty: 'easy',
  },
  // Q4(a)-(d)
  {
    id: 'ex2-2-q4a', exerciseNumber: '2.2', questionNumber: '4', subQuestionNumber: '(a)',
    title: 'Composite Functions for f(x) = 2x + 1, g(x) = 3x - 1',
    prompt: 'Let $f(x) = 2x + 1$ and $g(x) = 3x - 1$. Find $(g \\circ f)(x)$ and $(f \\circ g)(x)$.',
    method: 'Function Composition',
    steps: [
      'Step 1: Compute $(g \\circ f)(x) = g(f(x))$.\n$$g(2x + 1) = 3(2x + 1) - 1 = 6x + 2$$',
      'Step 2: Compute $(f \\circ g)(x) = f(g(x))$.\n$$f(3x - 1) = 2(3x - 1) + 1 = 6x - 1$$',
    ],
    finalAnswer: '$$(g \\circ f)(x) = 6x + 2,\\; (f \\circ g)(x) = 6x - 1$$',
    conclusion: 'The two compositions differ in constant term.',
    difficulty: 'easy',
  },
  {
    id: 'ex2-2-q4b', exerciseNumber: '2.2', questionNumber: '4', subQuestionNumber: '(b)',
    title: 'Composite Functions for f(x) = 3x² - 4, g(x) = 2x - 5',
    prompt: 'Let $f(x) = 3x^2 - 4$ and $g(x) = 2x - 5$. Find $(g \\circ f)(x)$ and $(f \\circ g)(x)$.',
    method: 'Function Composition',
    steps: [
      'Step 1: Compute $(g \\circ f)(x) = g(f(x))$.\n$$g(3x^2 - 4) = 2(3x^2 - 4) - 5 = 6x^2 - 13$$',
      'Step 2: Compute $(f \\circ g)(x) = f(g(x))$.\n$$f(2x - 5) = 3(2x - 5)^2 - 4 = 3(4x^2 - 20x + 25) - 4 = 12x^2 - 60x + 71$$',
    ],
    finalAnswer: '$$(g \\circ f)(x) = 6x^2 - 13,\\; (f \\circ g)(x) = 12x^2 - 60x + 71$$',
    conclusion: 'Both composite polynomials are expanded and simplified.',
    difficulty: 'medium',
  },
  {
    id: 'ex2-2-q4c', exerciseNumber: '2.2', questionNumber: '4', subQuestionNumber: '(c)',
    title: 'Composite Functions for f(x) = x³ - 1, g(x) = x²',
    prompt: 'Let $f(x) = x^3 - 1$ and $g(x) = x^2$. Find $(g \\circ f)(x)$ and $(f \\circ g)(x)$.',
    method: 'Function Composition',
    steps: [
      'Step 1: Compute $(g \\circ f)(x) = g(x^3 - 1)$.\n$$(g \\circ f)(x) = (x^3 - 1)^2$$',
      'Step 2: Compute $(f \\circ g)(x) = f(x^2)$.\n$$(f \\circ g)(x) = (x^2)^3 - 1 = x^6 - 1$$',
    ],
    finalAnswer: '$$(g \\circ f)(x) = (x^3 - 1)^2,\\; (f \\circ g)(x) = x^6 - 1$$',
    conclusion: 'Applying $f$ first squares $(x^3 - 1)$, whereas applying $g$ first yields $x^6 - 1$.',
    difficulty: 'easy',
  },
  {
    id: 'ex2-2-q4d', exerciseNumber: '2.2', questionNumber: '4', subQuestionNumber: '(d)',
    title: 'Composite Functions for f(x) = x² + 1, g(x) = x⁵',
    prompt: 'Let $f(x) = x^2 + 1$ and $g(x) = x^5$. Find $(g \\circ f)(x)$ and $(f \\circ g)(x)$.',
    method: 'Function Composition',
    steps: [
      'Step 1: Compute $(g \\circ f)(x) = g(x^2 + 1)$.\n$$(g \\circ f)(x) = (x^2 + 1)^5$$',
      'Step 2: Compute $(f \\circ g)(x) = f(x^5)$.\n$$(f \\circ g)(x) = (x^5)^2 + 1 = x^{10} + 1$$',
    ],
    finalAnswer: '$$(g \\circ f)(x) = (x^2 + 1)^5,\\; (f \\circ g)(x) = x^{10} + 1$$',
    conclusion: 'Order of composition determines which power is applied first.',
    difficulty: 'easy',
  },
  // Q5(a)-(b)
  {
    id: 'ex2-2-q5a', exerciseNumber: '2.2', questionNumber: '5', subQuestionNumber: '(a)',
    title: 'Composition of Ordered-Pair Functions',
    prompt: 'If $f = \\{(1, 5), (2, 6), (3, 7), (4, 6)\\}$ and $g = \\{(5, 1), (6, 2), (7, 3)\\}$, find $g \\circ f$ and $f \\circ g$.',
    method: 'Ordered Pair Composition',
    steps: [
      'Step 1: Compute $(g \\circ f)(x) = g(f(x))$ for $x \\in \\{1, 2, 3, 4\\}$.\n$$(g \\circ f)(1) = g(5) = 1,\\; (g \\circ f)(2) = g(6) = 2,\\; (g \\circ f)(3) = g(7) = 3,\\; (g \\circ f)(4) = g(6) = 2$$',
      'Step 2: Compute $(f \\circ g)(x) = f(g(x))$ for $x \\in \\{5, 6, 7\\}$.\n$$(f \\circ g)(5) = f(1) = 5,\\; (f \\circ g)(6) = f(2) = 6,\\; (f \\circ g)(7) = f(3) = 7$$',
    ],
    finalAnswer: '$$g \\circ f = \\{(1, 1), (2, 2), (3, 3), (4, 2)\\},\\; f \\circ g = \\{(5, 5), (6, 6), (7, 7)\\}$$',
    conclusion: 'On $\\{5, 6, 7\\}$, $f \\circ g$ is the identity mapping.',
    verifiedNotes: 'Corrected source typo in f∘g: f(g(5)) = f(1) = 5 (not 6), so f∘g = {(5,5),(6,6),(7,7)}.',
    difficulty: 'medium',
  },
  {
    id: 'ex2-2-q5b', exerciseNumber: '2.2', questionNumber: '5', subQuestionNumber: '(b)',
    title: 'Composition of Ordered-Pair Functions (Set 2)',
    prompt: 'If $f = \\{(1, 2), (3, 5), (4, 1)\\}$ and $g = \\{(2, 3), (5, 1), (1, 3)\\}$, find $g \\circ f$ and $f \\circ g$.',
    method: 'Ordered Pair Composition',
    steps: [
      'Step 1: Compute $(g \\circ f)(x) = g(f(x))$ for $x \\in \\{1, 3, 4\\}$.\n$$(g \\circ f)(1) = g(2) = 3,\\; (g \\circ f)(3) = g(5) = 1,\\; (g \\circ f)(4) = g(1) = 3$$',
      'Step 2: Compute $(f \\circ g)(x) = f(g(x))$ for $x \\in \\{2, 5, 1\\}$.\n$$(f \\circ g)(2) = f(3) = 5,\\; (f \\circ g)(5) = f(1) = 2,\\; (f \\circ g)(1) = f(3) = 5$$',
    ],
    finalAnswer: '$$g \\circ f = \\{(1, 3), (3, 1), (4, 3)\\},\\; f \\circ g = \\{(2, 5), (5, 2), (1, 5)\\}$$',
    conclusion: 'Both composite sets are evaluated element-by-element.',
    difficulty: 'medium',
  },
  // Q6(a)-(b)
  {
    id: 'ex2-2-q6a', exerciseNumber: '2.2', questionNumber: '6', subQuestionNumber: '(a)',
    title: 'Show (f ∘ f)(1/2) = -1 for f(x) = 1/(1 - x)',
    prompt: 'If $f(x) = \\frac{1}{1 - x}$ ($x \\neq 1$), show that $(f \\circ f)\\left(\\frac{1}{2}\\right) = -1$.',
    method: 'Self-Composition Evaluation',
    steps: [
      'Step 1: Evaluate the inner value $f\\left(\\frac{1}{2}\\right)$.\n$$f\\left(\\frac{1}{2}\\right) = \\frac{1}{1 - \\frac{1}{2}} = 2$$',
      'Step 2: Apply $f$ again.\n$$(f \\circ f)\\left(\\frac{1}{2}\\right) = f(2) = \\frac{1}{1 - 2} = -1$$',
    ],
    finalAnswer: '$$(f \\circ f)\\left(\\frac{1}{2}\\right) = -1$$',
    conclusion: 'The identity is verified.',
    difficulty: 'easy',
  },
  {
    id: 'ex2-2-q6b', exerciseNumber: '2.2', questionNumber: '6', subQuestionNumber: '(b)',
    title: 'Show (f ∘ f)(4) = -1/4 for f(x) = (x - 1)/(x + 1)',
    prompt: 'If $f(x) = \\frac{x - 1}{x + 1}$ ($x \\neq -1$), show that $(f \\circ f)(4) = -\\frac{1}{4}$.',
    method: 'Self-Composition Evaluation',
    steps: [
      'Step 1: Evaluate $f(4)$.\n$$f(4) = \\frac{4 - 1}{4 + 1} = \\frac{3}{5}$$',
      'Step 2: Apply $f$ to $\\frac{3}{5}$.\n$$(f \\circ f)(4) = f\\left(\\frac{3}{5}\\right) = \\frac{\\frac{3}{5} - 1}{\\frac{3}{5} + 1} = \\frac{-2/5}{8/5} = -\\frac{1}{4}$$',
    ],
    finalAnswer: '$$(f \\circ f)(4) = -\\frac{1}{4}$$',
    conclusion: 'The identity is verified.',
    difficulty: 'easy',
  },
  // Q7(a)-(m)
  {
    id: 'ex2-2-q7a', exerciseNumber: '2.2', questionNumber: '7', subQuestionNumber: '(a)',
    title: 'Domain & Range of y = 3x + 1',
    prompt: 'Find the domain and range of $y = 3x + 1$.',
    method: 'Linear Function Analysis',
    steps: [
      'Step 1: Check domain.\n$$\\text{Dom}(f) = \\mathbb{R}$$',
      'Step 2: Solve for $x = \\frac{y - 1}{3}$ to find range.\n$$\\text{Ran}(f) = \\mathbb{R}$$',
    ],
    finalAnswer: '$$\\text{Dom}(f) = \\mathbb{R},\\; \\text{Ran}(f) = \\mathbb{R}$$',
    conclusion: 'Linear functions with non-zero slope map $\\mathbb{R}$ onto $\\mathbb{R}$.',
    difficulty: 'easy',
  },
  {
    id: 'ex2-2-q7b', exerciseNumber: '2.2', questionNumber: '7', subQuestionNumber: '(b)',
    title: 'Domain & Range of y = x² - 1',
    prompt: 'Find the domain and range of $y = x^2 - 1$.',
    method: 'Quadratic Range Analysis',
    steps: [
      'Step 1: Domain is all real numbers.\n$$\\text{Dom}(f) = \\mathbb{R}$$',
      'Step 2: Solve $x = \\pm\\sqrt{y + 1}$, requiring $y + 1 \\ge 0$.\n$$y \\ge -1 \\implies \\text{Ran}(f) = [-1, \\infty)$$',
    ],
    finalAnswer: '$$\\text{Dom}(f) = \\mathbb{R},\\; \\text{Ran}(f) = [-1, \\infty)$$',
    conclusion: 'The minimum value is $-1$ at $x = 0$.',
    difficulty: 'easy',
  },
  {
    id: 'ex2-2-q7c', exerciseNumber: '2.2', questionNumber: '7', subQuestionNumber: '(c)',
    title: 'Domain & Range of y = x³',
    prompt: 'Find the domain and range of $y = x^3$.',
    method: 'Cubic Function Analysis',
    steps: [
      'Step 1: Domain is $\\mathbb{R}$ and $x = \\sqrt[3]{y}$ is real for every $y \\in \\mathbb{R}$.\n$$\\text{Dom}(f) = (-\\infty, \\infty),\\; \\text{Ran}(f) = (-\\infty, \\infty)$$',
    ],
    finalAnswer: '$$\\text{Dom}(f) = \\mathbb{R},\\; \\text{Ran}(f) = \\mathbb{R}$$',
    conclusion: 'Every real number has a unique real cube root.',
    difficulty: 'easy',
  },
  {
    id: 'ex2-2-q7d', exerciseNumber: '2.2', questionNumber: '7', subQuestionNumber: '(d)',
    title: 'Domain & Range of y = -x² + 4x - 3',
    prompt: 'Find the domain and range of $y = -x^2 + 4x - 3$.',
    method: 'Completing the Square',
    steps: [
      'Step 1: Domain is all real numbers.\n$$\\text{Dom}(f) = \\mathbb{R}$$',
      'Step 2: Rewrite in vertex form.\n$$y = -(x^2 - 4x + 4) + 1 = 1 - (x - 2)^2$$',
      'Step 3: Since $(x - 2)^2 \\ge 0$, $y \\le 1$.\n$$\\text{Ran}(f) = (-\\infty, 1]$$',
    ],
    finalAnswer: '$$\\text{Dom}(f) = \\mathbb{R},\\; \\text{Ran}(f) = (-\\infty, 1]$$',
    conclusion: 'The downward parabola attains its maximum value $1$ at $x = 2$.',
    verifiedNotes: 'Corrected source open bracket (-∞, 1) to closed (-∞, 1] since y = 1 is attained at x = 2.',
    difficulty: 'medium',
  },
  {
    id: 'ex2-2-q7e', exerciseNumber: '2.2', questionNumber: '7', subQuestionNumber: '(e)',
    title: 'Domain & Range of y = √(x - 2)',
    prompt: 'Find the domain and range of $y = \\sqrt{x - 2}$.',
    method: 'Radical Restriction',
    steps: [
      'Step 1: Require $x - 2 \\ge 0$.\n$$x \\ge 2 \\implies \\text{Dom}(f) = [2, \\infty)$$',
      'Step 2: Principal square root is always non-negative.\n$$y \\ge 0 \\implies \\text{Ran}(f) = [0, \\infty)$$',
    ],
    finalAnswer: '$$\\text{Dom}(f) = [2, \\infty),\\; \\text{Ran}(f) = [0, \\infty)$$',
    conclusion: 'Outputs start at $0$ when $x = 2$ and grow without bound.',
    difficulty: 'easy',
  },
  {
    id: 'ex2-2-q7f', exerciseNumber: '2.2', questionNumber: '7', subQuestionNumber: '(f)',
    title: 'Domain & Range of y = 1/(x + 1)',
    prompt: 'Find the domain and range of $y = \\frac{1}{x + 1}$.',
    method: 'Rational Function Restrictions',
    steps: [
      'Step 1: Exclude $x + 1 = 0$.\n$$\\text{Dom}(f) = \\mathbb{R} - \\{-1\\}$$',
      'Step 2: Solve $x = \\frac{1 - y}{y}$, which requires $y \\neq 0$.\n$$\\text{Ran}(f) = \\mathbb{R} - \\{0\\}$$',
    ],
    finalAnswer: '$$\\text{Dom}(f) = \\mathbb{R} - \\{-1\\},\\; \\text{Ran}(f) = \\mathbb{R} - \\{0\\}$$',
    conclusion: 'Vertical asymptote at $x = -1$ and horizontal asymptote at $y = 0$.',
    difficulty: 'easy',
  },
  {
    id: 'ex2-2-q7g', exerciseNumber: '2.2', questionNumber: '7', subQuestionNumber: '(g)',
    title: 'Domain & Range of y = (3 - x)² - 8',
    prompt: 'Find the domain and range of $y = (3 - x)^2 - 8$.',
    method: 'Vertex Form Analysis',
    steps: [
      'Step 1: Domain is $\\mathbb{R}$. Since $(3 - x)^2 \\ge 0$, $y \\ge -8$.\n$$\\text{Dom}(f) = \\mathbb{R},\\; \\text{Ran}(f) = [-8, \\infty)$$',
    ],
    finalAnswer: '$$\\text{Dom}(f) = \\mathbb{R},\\; \\text{Ran}(f) = [-8, \\infty)$$',
    conclusion: 'Minimum value $-8$ occurs at $x = 3$.',
    difficulty: 'easy',
  },
  {
    id: 'ex2-2-q7h', exerciseNumber: '2.2', questionNumber: '7', subQuestionNumber: '(h)',
    title: 'Domain & Range of y = 3 - (x + 1)²',
    prompt: 'Find the domain and range of $y = 3 - (x + 1)^2$.',
    method: 'Vertex Form Analysis',
    steps: [
      'Step 1: Domain is $\\mathbb{R}$. Since $(x + 1)^2 \\ge 0$, $y \\le 3$.\n$$\\text{Dom}(f) = \\mathbb{R},\\; \\text{Ran}(f) = (-\\infty, 3]$$',
    ],
    finalAnswer: '$$\\text{Dom}(f) = \\mathbb{R},\\; \\text{Ran}(f) = (-\\infty, 3]$$',
    conclusion: 'Maximum value $3$ occurs at $x = -1$.',
    difficulty: 'easy',
  },
  {
    id: 'ex2-2-q7i', exerciseNumber: '2.2', questionNumber: '7', subQuestionNumber: '(i)',
    title: 'Domain & Range of y = 1/√(3 - x)',
    prompt: 'Find the domain and range of $y = \\frac{1}{\\sqrt{3 - x}}$.',
    method: 'Denominator Radical Restriction',
    steps: [
      'Step 1: Require $3 - x > 0$ strictly.\n$$x < 3 \\implies \\text{Dom}(f) = (-\\infty, 3)$$',
      'Step 2: Since $\\sqrt{3 - x} > 0$, $y = \\frac{1}{\\sqrt{3 - x}} > 0$.\n$$\\text{Ran}(f) = (0, \\infty)$$',
    ],
    finalAnswer: '$$\\text{Dom}(f) = (-\\infty, 3),\\; \\text{Ran}(f) = (0, \\infty)$$',
    conclusion: 'Note that $y$ is strictly positive (never negative or zero).',
    verifiedNotes: 'Refined source range R - {0} to (0, ∞) since principal square root is positive.',
    difficulty: 'medium',
  },
  {
    id: 'ex2-2-q7j', exerciseNumber: '2.2', questionNumber: '7', subQuestionNumber: '(j)',
    title: 'Domain & Range of y = (x² - 16)/(x - 4)',
    prompt: 'Find the domain and range of $y = \\frac{x^2 - 16}{x - 4}$.',
    method: 'Removable Discontinuity Analysis',
    steps: [
      'Step 1: Exclude $x - 4 = 0$.\n$$\\text{Dom}(f) = \\mathbb{R} - \\{4\\}$$',
      'Step 2: For $x \\neq 4$, $y = x + 4$, so $y = 4 + 4 = 8$ is never attained.\n$$\\text{Ran}(f) = \\mathbb{R} - \\{8\\}$$',
    ],
    finalAnswer: '$$\\text{Dom}(f) = \\mathbb{R} - \\{4\\},\\; \\text{Ran}(f) = \\mathbb{R} - \\{8\\}$$',
    conclusion: 'The graph is the line $y = x + 4$ with a hole at $(4, 8)$.',
    difficulty: 'medium',
  },
  {
    id: 'ex2-2-q7k', exerciseNumber: '2.2', questionNumber: '7', subQuestionNumber: '(k)',
    title: 'Domain & Range of y = √(x² - 2x - 8)',
    prompt: 'Find the domain and range of $y = \\sqrt{x^2 - 2x - 8}$.',
    method: 'Quadratic Radical Inequality',
    steps: [
      'Step 1: Require $x^2 - 2x - 8 \\ge 0$.\n$$(x + 2)(x - 4) \\ge 0 \\implies x \\le -2 \\text{ or } x \\ge 4$$',
      'Step 2: Non-negative radical takes all values $\\ge 0$.\n$$\\text{Ran}(f) = [0, \\infty)$$',
    ],
    finalAnswer: '$$\\text{Dom}(f) = (-\\infty, -2] \\cup [4, \\infty),\\; \\text{Ran}(f) = [0, \\infty)$$',
    conclusion: 'Endpoints $-2$ and $4$ are included because $\\sqrt{0} = 0$ is real.',
    verifiedNotes: 'Corrected source open endpoints (-2, 4) to closed [-2, 4] brackets.',
    difficulty: 'medium',
  },
  {
    id: 'ex2-2-q7l', exerciseNumber: '2.2', questionNumber: '7', subQuestionNumber: '(l)',
    title: 'Domain & Range of y = √(21 - 4x - x²)',
    prompt: 'Find the domain and range of $y = \\sqrt{21 - 4x - x^2}$.',
    method: 'Completing the Square',
    steps: [
      'Step 1: Rewrite as $\\sqrt{25 - (x + 2)^2}$ and require $(x + 2)^2 \\le 25$.\n$$-7 \\le x \\le 3 \\implies \\text{Dom}(f) = [-7, 3]$$',
      'Step 2: Since $y \\ge 0$ and $y^2 = 25 - (x + 2)^2 \\le 25$.\n$$\\text{Ran}(f) = [0, 5]$$',
    ],
    finalAnswer: '$$\\text{Dom}(f) = [-7, 3],\\; \\text{Ran}(f) = [0, 5]$$',
    conclusion: 'The function describes an upper semicircle of radius $5$.',
    difficulty: 'medium',
  },
  {
    id: 'ex2-2-q7m', exerciseNumber: '2.2', questionNumber: '7', subQuestionNumber: '(m)',
    title: 'Domain & Range of y = |x - 1|/(x - 1)',
    prompt: 'Find the domain and range of $y = \\frac{|x - 1|}{x - 1}$.',
    method: 'Piecewise Modulus Evaluation',
    steps: [
      'Step 1: Exclude $x = 1$ (division by zero).\n$$\\text{Dom}(f) = \\mathbb{R} - \\{1\\}$$',
      'Step 2: Evaluate for $x > 1$ and $x < 1$.\n$$f(x) = \\begin{cases} 1, & x > 1 \\\\ -1, & x < 1 \\end{cases}$$',
    ],
    finalAnswer: '$$\\text{Dom}(f) = \\mathbb{R} - \\{1\\},\\; \\text{Ran}(f) = \\{-1, 1\\}$$',
    conclusion: 'The signum-type function takes only two values, $-1$ and $1$.',
    difficulty: 'easy',
  },
  // Q8(a)-(d)
  {
    id: 'ex2-2-q8a', exerciseNumber: '2.2', questionNumber: '8', subQuestionNumber: '(a)',
    title: 'Domain of y = 1/√(1 - x²)',
    prompt: 'Find the domain of $y = \\frac{1}{\\sqrt{1 - x^2}}$.',
    method: 'Denominator Radical Restriction',
    steps: ['Step 1: Require $1 - x^2 > 0$.\n$$x^2 < 1 \\implies -1 < x < 1$$'],
    finalAnswer: '$$\\text{Dom}(f) = (-1, 1)$$',
    conclusion: 'Only $x$ strictly between $-1$ and $1$ keep the denominator positive and real.',
    difficulty: 'easy',
  },
  {
    id: 'ex2-2-q8b', exerciseNumber: '2.2', questionNumber: '8', subQuestionNumber: '(b)',
    title: 'Domain of y = √(x² - 25)',
    prompt: 'Find the domain of $y = \\sqrt{x^2 - 25}$.',
    method: 'Radical Inequality',
    steps: ['Step 1: Require $x^2 - 25 \\ge 0$.\n$$x^2 \\ge 25 \\implies x \\le -5 \\text{ or } x \\ge 5$$'],
    finalAnswer: '$$\\text{Dom}(f) = (-\\infty, -5] \\cup [5, \\infty)$$',
    conclusion: 'Values with $|x| \\ge 5$ yield real outputs.',
    difficulty: 'easy',
  },
  {
    id: 'ex2-2-q8c', exerciseNumber: '2.2', questionNumber: '8', subQuestionNumber: '(c)',
    title: 'Domain of y = 1/√(x² + 6x + 8)',
    prompt: 'Find the domain of $y = \\frac{1}{\\sqrt{x^2 + 6x + 8}}$.',
    method: 'Quadratic Denominator Radical',
    steps: [
      'Step 1: Factor the quadratic.\n$$x^2 + 6x + 8 = (x + 4)(x + 2) > 0$$',
      'Step 2: Solve for $x$.\n$$x < -4 \\text{ or } x > -2$$',
    ],
    finalAnswer: '$$\\text{Dom}(f) = (-\\infty, -4) \\cup (-2, \\infty)$$',
    conclusion: 'Points inside $[-4, -2]$ make $x^2 + 6x + 8 \\le 0$ and are excluded.',
    difficulty: 'medium',
  },
  {
    id: 'ex2-2-q8d', exerciseNumber: '2.2', questionNumber: '8', subQuestionNumber: '(d)',
    title: 'Domain of y = (x - 1)/(x² - 1)',
    prompt: 'Find the domain of $y = \\frac{x - 1}{x^2 - 1}$.',
    method: 'Denominator Restriction',
    steps: [
      'Step 1: Set denominator $x^2 - 1 \\neq 0$.\n$$x^2 \\neq 1 \\implies x \\neq \\pm 1$$',
    ],
    finalAnswer: '$$\\text{Dom}(f) = \\mathbb{R} - \\{-1, 1\\}$$',
    conclusion: 'Both $1$ and $-1$ cause division by zero and are excluded.',
    difficulty: 'easy',
  },
  // Q9
  {
    id: 'ex2-2-q9', exerciseNumber: '2.2', questionNumber: '9',
    title: 'Inverse Verification for Linear Function f(x) = cx + d',
    prompt: 'Show that $f : \\mathbb{R} \\to \\mathbb{R}$ defined by $f(x) = cx + d$ ($c \\neq 0$) is bijective, find $f^{-1}(x)$, and verify $f(f^{-1}(x)) = f^{-1}(f(x)) = x$.',
    method: 'Bijection, Inversion & Composition Verification',
    steps: [
      'Step 1: Solve $y = cx + d$ for $x$.\n$$x = \\frac{y - d}{c} \\implies f^{-1}(x) = \\frac{x - d}{c}$$',
      'Step 2: Verify $f(f^{-1}(x)) = x$ and $f^{-1}(f(x)) = x$.\n$$f\\left(\\frac{x - d}{c}\\right) = c\\left(\\frac{x - d}{c}\\right) + d = x$$\n$$f^{-1}(cx + d) = \\frac{(cx + d) - d}{c} = x$$',
    ],
    finalAnswer: '$$f^{-1}(x) = \\frac{x - d}{c};\\quad f(f^{-1}(x)) = f^{-1}(f(x)) = x$$',
    conclusion: 'Both compositions equal the identity $x$, confirming $f^{-1}$.',
    difficulty: 'medium',
  },
  // Q10(i)-(ii)
  {
    id: 'ex2-2-q10i', exerciseNumber: '2.2', questionNumber: '10', subQuestionNumber: '(i)',
    title: 'Bijection & Inverse of f(x) = 3x/(x - 2)',
    prompt: 'Show that $f : \\mathbb{R} - \\{2\\} \\to \\mathbb{R} - \\{3\\}$ defined by $f(x) = \\frac{3x}{x - 2}$ is bijective and find $f^{-1}(x)$.',
    method: 'Bijection Proof & Algebraic Inversion',
    steps: [
      'Step 1: Test one-one.\n$$\\frac{3x_1}{x_1 - 2} = \\frac{3x_2}{x_2 - 2} \\implies 3x_1 x_2 - 6x_1 = 3x_1 x_2 - 6x_2 \\implies x_1 = x_2$$',
      'Step 2: Solve $y = \\frac{3x}{x - 2}$ for $x$.\n$$x = \\frac{2y}{y - 3} \\in \\mathbb{R} - \\{2\\} \\text{ for all } y \\neq 3$$',
      'Step 3: Write $f^{-1}(x)$.\n$$f^{-1}(x) = \\frac{2x}{x - 3}$$',
    ],
    finalAnswer: '$$f \\text{ is bijective};\\quad f^{-1}(x) = \\frac{2x}{x - 3}$$',
    conclusion: 'Since $\\frac{2y}{y - 3} = 2$ has no solution ($0 = -6$), every $y \\neq 3$ maps to a unique $x \\neq 2$.',
    difficulty: 'hard',
  },
  {
    id: 'ex2-2-q10ii', exerciseNumber: '2.2', questionNumber: '10', subQuestionNumber: '(ii)',
    title: 'Bijection & Inverse of f(x) = (2x + 3)/x',
    prompt: 'Show that $f : \\mathbb{R} - \\{0\\} \\to \\mathbb{R} - \\{2\\}$ defined by $f(x) = \\frac{2x + 3}{x}$ is bijective and find $f^{-1}(x)$.',
    method: 'Bijection Proof & Algebraic Inversion',
    steps: [
      'Step 1: Test one-one.\n$$\\frac{2x_1 + 3}{x_1} = \\frac{2x_2 + 3}{x_2} \\implies 2x_1 x_2 + 3x_2 = 2x_1 x_2 + 3x_1 \\implies x_1 = x_2$$',
      'Step 2: Solve $y = \\frac{2x + 3}{x}$ for $x$.\n$$x = \\frac{3}{y - 2} \\in \\mathbb{R} - \\{0\\} \\text{ for all } y \\neq 2$$',
      'Step 3: Write $f^{-1}(x)$.\n$$f^{-1}(x) = \\frac{3}{x - 2}$$',
    ],
    finalAnswer: '$$f \\text{ is bijective};\\quad f^{-1}(x) = \\frac{3}{x - 2}$$',
    conclusion: 'The function is bijective with inverse $f^{-1}(x) = \\frac{3}{x - 2}$.',
    difficulty: 'hard',
  },
];

export const MATH_CHAPTER2_EXERCISE_2_3: MathChapter2QuestionItem[] = [
  {
    id: 'ex2-3-q1a', exerciseNumber: '2.3', questionNumber: '1', subQuestionNumber: '(a)',
    title: 'Prove logₐ(xy³/z²) = logₐx + 3logₐy - 2logₐz',
    prompt: 'Prove that $\\log_a\\left(\\frac{xy^3}{z^2}\\right) = \\log_a x + 3\\log_a y - 2\\log_a z$.',
    method: 'Logarithm Laws',
    steps: [
      'Step 1: Apply quotient and product laws.\n$$\\text{LHS} = \\log_a(xy^3) - \\log_a(z^2) = \\log_a x + \\log_a(y^3) - \\log_a(z^2)$$',
      'Step 2: Apply the power law.\n$$= \\log_a x + 3\\log_a y - 2\\log_a z = \\text{RHS}$$',
    ],
    finalAnswer: '$$\\log_a\\left(\\frac{xy^3}{z^2}\\right) = \\log_a x + 3\\log_a y - 2\\log_a z$$',
    conclusion: 'Proved using the product, quotient, and power rules of logarithms.',
    difficulty: 'easy',
  },
  {
    id: 'ex2-3-q1b', exerciseNumber: '2.3', questionNumber: '1', subQuestionNumber: '(b)',
    title: 'Prove logₐ(2x) + 3(logₐx - logₐy) = logₐ(2x⁴/y³)',
    prompt: 'Prove that $\\log_a(2x) + 3(\\log_a x - \\log_a y) = \\log_a\\left(\\frac{2x^4}{y^3}\\right)$.',
    method: 'Logarithm Laws',
    steps: [
      'Step 1: Combine $\\log_a x - \\log_a y = \\log_a\\left(\\frac{x}{y}\\right)$ and apply the power rule.\n$$\\text{LHS} = \\log_a(2x) + \\log_a\\left(\\frac{x^3}{y^3}\\right)$$',
      'Step 2: Apply the product rule.\n$$= \\log_a\\left(2x \\cdot \\frac{x^3}{y^3}\\right) = \\log_a\\left(\\frac{2x^4}{y^3}\\right) = \\text{RHS}$$',
    ],
    finalAnswer: '$$\\text{LHS} = \\log_a\\left(\\frac{2x^4}{y^3}\\right)$$',
    conclusion: 'Proved.',
    difficulty: 'easy',
  },
  {
    id: 'ex2-3-q1c', exerciseNumber: '2.3', questionNumber: '1', subQuestionNumber: '(c)',
    title: 'Prove logₐ(x²) - 2logₐ(√x) = logₐx',
    prompt: 'Prove that $\\log_a(x^2) - 2\\log_a\\sqrt{x} = \\log_a x$.',
    method: 'Logarithm Laws',
    steps: [
      'Step 1: Apply power law to both terms.\n$$\\text{LHS} = 2\\log_a x - \\log_a\\left((\\sqrt{x})^2\\right) = 2\\log_a x - \\log_a x = \\log_a x$$',
    ],
    finalAnswer: '$$\\text{LHS} = \\log_a x$$',
    conclusion: 'Proved.',
    difficulty: 'easy',
  },
  {
    id: 'ex2-3-q1d', exerciseNumber: '2.3', questionNumber: '1', subQuestionNumber: '(d)',
    title: 'Prove a^(logₐ x) = x',
    prompt: 'Prove that $a^{\\log_a x} = x$.',
    method: 'Exponential-Logarithmic Definition',
    steps: [
      'Step 1: Let $M = \\log_a x$. By definition of logarithm, $a^M = x$.\n$$a^{\\log_a x} = a^M = x$$',
    ],
    finalAnswer: '$$a^{\\log_a x} = x$$',
    conclusion: 'Proved directly from the definition of logarithm.',
    difficulty: 'easy',
  },
  {
    id: 'ex2-3-q1e', exerciseNumber: '2.3', questionNumber: '1', subQuestionNumber: '(e)',
    title: 'Prove logₐ(aˣ) = x',
    prompt: 'Prove that $\\log_a(a^x) = x$.',
    method: 'Logarithm Power Law',
    steps: [
      'Step 1: Apply the power law and $\\log_a a = 1$.\n$$\\log_a(a^x) = x \\log_a a = x(1) = x$$',
    ],
    finalAnswer: '$$\\log_a(a^x) = x$$',
    conclusion: 'Proved.',
    difficulty: 'easy',
  },
  {
    id: 'ex2-3-q1f', exerciseNumber: '2.3', questionNumber: '1', subQuestionNumber: '(f)',
    title: 'Prove (log a)² - (log b)² = log(ab) · log(a/b)',
    prompt: 'Prove that $(\\log a)^2 - (\\log b)^2 = \\log(ab) \\cdot \\log\\left(\\frac{a}{b}\\right)$.',
    method: 'Difference of Squares & Log Laws',
    steps: [
      'Step 1: Factor the difference of squares.\n$$(\\log a)^2 - (\\log b)^2 = (\\log a + \\log b)(\\log a - \\log b)$$',
      'Step 2: Apply product and quotient laws.\n$$= \\log(ab) \\cdot \\log\\left(\\frac{a}{b}\\right) = \\text{RHS}$$',
    ],
    finalAnswer: '$$(\\log a)^2 - (\\log b)^2 = \\log(ab)\\log\\left(\\frac{a}{b}\\right)$$',
    conclusion: 'Proved.',
    difficulty: 'easy',
  },
  {
    id: 'ex2-3-q1g', exerciseNumber: '2.3', questionNumber: '1', subQuestionNumber: '(g)',
    title: 'Prove log(1 + 2 + 3) = log 1 + log 2 + log 3',
    prompt: 'Prove that $\\log(1 + 2 + 3) = \\log 1 + \\log 2 + \\log 3$.',
    method: 'Arithmetic & Product Law',
    steps: [
      'Step 1: Use $1 + 2 + 3 = 6 = 1 \\times 2 \\times 3$.\n$$\\log(1 + 2 + 3) = \\log(1 \\cdot 2 \\cdot 3) = \\log 1 + \\log 2 + \\log 3$$',
    ],
    finalAnswer: '$$\\log(1 + 2 + 3) = \\log 1 + \\log 2 + \\log 3$$',
    conclusion: 'Proved.',
    difficulty: 'easy',
  },
  {
    id: 'ex2-3-q1h', exerciseNumber: '2.3', questionNumber: '1', subQuestionNumber: '(h)',
    title: 'Prove x^(log y - log z) y^(log z - log x) z^(log x - log y) = 1',
    prompt: 'Prove that $x^{\\log y - \\log z} y^{\\log z - \\log x} z^{\\log x - \\log y} = 1$.',
    method: 'Logarithmic Transformation',
    steps: [
      'Step 1: Let $M = x^{\\log y - \\log z} y^{\\log z - \\log x} z^{\\log x - \\log y}$ and take $\\log$ of both sides.\n$$\\log M = (\\log y - \\log z)\\log x + (\\log z - \\log x)\\log y + (\\log x - \\log y)\\log z$$',
      'Step 2: Expand and cancel terms.\n$$\\log M = 0 = \\log 1 \\implies M = 1$$',
    ],
    finalAnswer: '$$M = 1$$',
    conclusion: 'Proved.',
    difficulty: 'medium',
  },
  {
    id: 'ex2-3-q1i', exerciseNumber: '2.3', questionNumber: '1', subQuestionNumber: '(i)',
    title: 'Prove (yz)^(log y - log z) (zx)^(log z - log x) (xy)^(log x - log y) = 1',
    prompt: 'Prove that $(yz)^{\\log y - \\log z} (zx)^{\\log z - \\log x} (xy)^{\\log x - \\log y} = 1$.',
    method: 'Logarithmic Transformation',
    steps: [
      'Step 1: Let $M$ be the LHS and take $\\log$ on both sides.\n$$\\log M = (\\log y - \\log z)(\\log y + \\log z) + (\\log z - \\log x)(\\log z + \\log x) + (\\log x - \\log y)(\\log x + \\log y)$$',
      'Step 2: Expand differences of squares.\n$$\\log M = (\\log y)^2 - (\\log z)^2 + (\\log z)^2 - (\\log x)^2 + (\\log x)^2 - (\\log y)^2 = 0 = \\log 1$$',
      'Step 3: Conclude $M = 1$.\n$$M = 1$$',
    ],
    finalAnswer: '$$M = 1$$',
    conclusion: 'Proved.',
    difficulty: 'hard',
  },
  {
    id: 'ex2-3-q1j', exerciseNumber: '2.3', questionNumber: '1', subQuestionNumber: '(j)',
    title: 'Prove logₐ √(a √(a √(a²))) = 1',
    prompt: 'Prove that $\\log_a\\sqrt{a\\sqrt{a\\sqrt{a^2}}} = 1$.',
    method: 'Nested Radical Simplification',
    steps: [
      'Step 1: Simplify the nested radicals from inside out ($a > 0$).\n$$\\sqrt{a^2} = a$$\n$$\\sqrt{a \\cdot a} = a$$\n$$\\sqrt{a \\cdot a} = a$$',
      'Step 2: Evaluate the logarithm.\n$$\\log_a a = 1$$',
    ],
    finalAnswer: '$$1$$',
    conclusion: 'Proved.',
    difficulty: 'medium',
  },
  {
    id: 'ex2-3-q2', exerciseNumber: '2.3', questionNumber: '2',
    title: 'Prove log((a + b)/2) = (log a + log b)/2 when a² + b² = 2ab',
    prompt: 'If $a^2 + b^2 = 2ab$ ($a, b > 0$), show that $\\log\\left(\\frac{a + b}{2}\\right) = \\frac{\\log a + \\log b}{2}$.',
    method: 'Algebraic Substitution',
    steps: [
      'Step 1: Use $a + b = \\sqrt{a^2 + b^2 + 2ab} = \\sqrt{4ab} = 2\\sqrt{ab}$.',
      'Step 2: Substitute into LHS.\n$$\\log\\left(\\frac{2\\sqrt{ab}}{2}\\right) = \\log(\\sqrt{ab}) = \\frac{1}{2}(\\log a + \\log b)$$',
    ],
    finalAnswer: '$$\\log\\left(\\frac{a + b}{2}\\right) = \\frac{\\log a + \\log b}{2}$$',
    conclusion: 'Proved.',
    difficulty: 'medium',
  },
  {
    id: 'ex2-3-q3', exerciseNumber: '2.3', questionNumber: '3',
    title: 'Prove f(2ab/(1 + a²b²)) = 2f(ab) for f(x) = log((1 - x)/(1 + x))',
    prompt: 'If $f(x) = \\log\\left(\\frac{1 - x}{1 + x}\\right)$ ($-1 < x < 1$), show that $f\\left(\\frac{2ab}{1 + a^2 b^2}\\right) = 2f(ab)$ where $|ab| < 1$.',
    method: 'Function Substitution',
    steps: [
      'Step 1: Substitute $x = \\frac{2ab}{1 + a^2b^2}$ into $f(x)$.\n$$f\\left(\\frac{2ab}{1 + a^2 b^2}\\right) = \\log\\left(\\frac{1 + a^2b^2 - 2ab}{1 + a^2b^2 + 2ab}\\right) = \\log\\left(\\frac{(1 - ab)^2}{(1 + ab)^2}\\right)$$',
      'Step 2: Apply the logarithm power rule.\n$$= 2\\log\\left(\\frac{1 - ab}{1 + ab}\\right) = 2f(ab)$$',
    ],
    finalAnswer: '$$f\\left(\\frac{2ab}{1 + a^2b^2}\\right) = 2f(ab)$$',
    conclusion: 'Proved.',
    difficulty: 'hard',
  },
  {
    id: 'ex2-3-q4', exerciseNumber: '2.3', questionNumber: '4',
    title: 'Prove xyz + 1 = 2yz',
    prompt: 'If $x = \\log_{2a} a$, $y = \\log_{3a} 2a$, and $z = \\log_{4a} 3a$, prove that $xyz + 1 = 2yz$.',
    method: 'Exponential Conversion',
    steps: [
      'Step 1: Convert each logarithm to exponential form.\n$$a = (2a)^x,\\; 2a = (3a)^y,\\; 3a = (4a)^z$$',
      'Step 2: Chain the substitutions.\n$$a = (4a)^{xyz}$$',
      'Step 3: Multiply both sides by $4a$ and substitute $4a^2 = (2a)^2 = (4a)^{2yz}$.\n$$(4a)^{xyz + 1} = (4a)^{2yz} \\implies xyz + 1 = 2yz$$',
    ],
    finalAnswer: '$$xyz + 1 = 2yz$$',
    conclusion: 'Proved by equating exponents of base $4a$.',
    difficulty: 'hard',
  },
  {
    id: 'ex2-3-q5', exerciseNumber: '2.3', questionNumber: '5',
    title: 'Prove xˣ yʸ zᶻ = 1',
    prompt: 'If $\\frac{\\log x}{y - z} = \\frac{\\log y}{z - x} = \\frac{\\log z}{x - y}$, prove that $x^x y^y z^z = 1$.',
    method: 'Proportionality Constant k',
    steps: [
      'Step 1: Set each ratio equal to $k$.\n$$\\log x = k(y - z),\\; \\log y = k(z - x),\\; \\log z = k(x - y)$$',
      'Step 2: Multiply by $x, y, z$ respectively and add.\n$$x\\log x + y\\log y + z\\log z = k[x(y - z) + y(z - x) + z(x - y)] = 0$$',
      'Step 3: Combine logarithms.\n$$\\log(x^x y^y z^z) = 0 = \\log 1 \\implies x^x y^y z^z = 1$$',
    ],
    finalAnswer: '$$x^x y^y z^z = 1$$',
    conclusion: 'Proved.',
    difficulty: 'hard',
  },
];

export const MATH_CHAPTER2_ADDITIONAL: MathChapter2QuestionItem[] = [
  {
    id: 'ex2-add-q1', exerciseNumber: 'Additional', questionNumber: '1',
    title: 'Relation vs Function & Finding Linear Parameters a, b',
    prompt: 'Distinguish a relation from a function. Is $f = \\{(1, 1), (2, 3), (3, 5), (4, 7)\\}$ a function? If $f(x) = ax + b$, find $a$ and $b$.',
    method: 'Linear System',
    steps: [
      'Step 1: A relation is any subset of $A \\times B$, whereas a function assigns a unique output to every input in its domain. Here $1, 2, 3, 4$ each map uniquely, so $f$ is a function.',
      'Step 2: Substitute $(1, 1)$ and $(2, 3)$ into $f(x) = ax + b$.\n$$a + b = 1$$\n$$2a + b = 3$$',
      'Step 3: Subtract to solve for $a$ and $b$.\n$$a = 2,\\; b = -1$$',
    ],
    finalAnswer: '$$f \\text{ is a function with } a = 2,\\; b = -1$$',
    conclusion: 'Thus $f(x) = 2x - 1$.',
    difficulty: 'easy',
  },
  {
    id: 'ex2-add-q2', exerciseNumber: 'Additional', questionNumber: '2',
    title: 'Domain vs Range & One-One Check for f(x) = x²/2',
    prompt: 'Distinguish domain from range. Let $A = \\{-1, -2, 0, 1, 2\\}$ and $f : A \\to B$ be $f(x) = \\frac{x^2}{2}$. Find $\\text{Ran}(f)$ and test if $f$ is one-one.',
    method: 'Tabular Evaluation',
    steps: [
      'Step 1: Evaluate $f(x) = \\frac{x^2}{2}$ on $A$.\n\n| $x$ | $-2$ | $-1$ | $0$ | $1$ | $2$ |\n| :---: | :---: | :---: | :---: | :---: | :---: |\n| $f(x)$ | $2$ | $\\frac{1}{2}$ | $0$ | $\\frac{1}{2}$ | $2$ |',
      'Step 2: Check one-one.\n$$f(-1) = f(1) = \\frac{1}{2} \\text{ with } -1 \\neq 1 \\implies \\text{not one-one}$$',
    ],
    finalAnswer: '$$\\text{Ran}(f) = \\left\\{0, \\frac{1}{2}, 2\\right\\};\\; f \\text{ is not one-one.}$$',
    conclusion: 'Domain is the input set $A$, while range is the set of actual outputs $\\{0, 1/2, 2\\}$.',
    difficulty: 'easy',
  },
  {
    id: 'ex2-add-q3', exerciseNumber: 'Additional', questionNumber: '3',
    title: 'Bijection Adjustment for f(x) = (x - 1)/(x + 2)',
    prompt: 'Let $f : A \\to B$ be $f(x) = \\frac{x - 1}{x + 2}$ with $A = \\{-1, 0, 1, 2, 3, 4\\}$ and $B = \\left\\{-2, -\\frac{1}{2}, 0, \\frac{1}{4}, \\frac{2}{5}, \\frac{1}{2}, 1\\right\\}$. Find $\\text{Ran}(f)$, test bijectivity, and adjust $B$.',
    method: 'Tabular Evaluation',
    steps: [
      'Step 1: Compute $f(x)$ for all $x \\in A$.\n\n| $x$ | $-1$ | $0$ | $1$ | $2$ | $3$ | $4$ |\n| :---: | :---: | :---: | :---: | :---: | :---: | :---: |\n| $f(x)$ | $-2$ | $-\\frac{1}{2}$ | $0$ | $\\frac{1}{4}$ | $\\frac{2}{5}$ | $\\frac{1}{2}$ |',
      'Step 2: Since $1 \\in B$ has no preimage, $f$ is one-one and into. Excluding $1$ from $B$ makes $f$ bijective.',
    ],
    finalAnswer: '$$\\text{Ran}(f) = \\left\\{-2, -\\frac{1}{2}, 0, \\frac{1}{4}, \\frac{2}{5}, \\frac{1}{2}\\right\\};\\; \\text{exclude } 1 \\text{ from } B.$$',
    conclusion: 'Removing the uncovered element $1$ makes $f$ onto and hence bijective.',
    difficulty: 'medium',
  },
  {
    id: 'ex2-add-q4', exerciseNumber: 'Additional', questionNumber: '4',
    title: 'Bijection Adjustment for f(x) = x/(2 + x)',
    prompt: 'Let $f : A \\to B$ be $f(x) = \\frac{x}{2 + x}$ with $A = \\{-1, 0, 1, 2, 3, 4\\}$ and $B = \\left\\{-1, 0, \\frac{1}{3}, \\frac{1}{2}, \\frac{3}{5}, \\frac{2}{3}, 1\\right\\}$. Find $\\text{Ran}(f)$ and adjust $B$ for bijection.',
    method: 'Tabular Evaluation',
    steps: [
      'Step 1: Compute $f(x)$ for all $x \\in A$.\n\n| $x$ | $-1$ | $0$ | $1$ | $2$ | $3$ | $4$ |\n| :---: | :---: | :---: | :---: | :---: | :---: | :---: |\n| $f(x)$ | $-1$ | $0$ | $\\frac{1}{3}$ | $\\frac{1}{2}$ | $\\frac{3}{5}$ | $\\frac{2}{3}$ |',
      'Step 2: Exclude $1$ from $B$ to make $f$ onto (and bijective).',
    ],
    finalAnswer: '$$\\text{Ran}(f) = \\left\\{-1, 0, \\frac{1}{3}, \\frac{1}{2}, \\frac{3}{5}, \\frac{2}{3}\\right\\};\\; \\text{remove } 1 \\text{ from } B.$$',
    conclusion: 'All 6 inputs yield distinct images, and removing $1$ from $B$ yields a bijection.',
    difficulty: 'medium',
  },
  {
    id: 'ex2-add-q5', exerciseNumber: 'Additional', questionNumber: '5',
    title: 'Bijection Proof for f : Q → Q, f(x) = 3x + 5',
    prompt: 'Show that $f : \\mathbb{Q} \\to \\mathbb{Q}$ defined by $f(x) = 3x + 5$ is one-one and onto.',
    method: 'Bijection Proof',
    steps: [
      'Step 1: One-one: $3x_1 + 5 = 3x_2 + 5 \\implies x_1 = x_2$.',
      'Step 2: Onto: for any $y \\in \\mathbb{Q}$, $x = \\frac{y - 5}{3} \\in \\mathbb{Q}$ satisfies $f(x) = y$.',
    ],
    finalAnswer: '$$f \\text{ is one-one and onto (bijective).}$$',
    conclusion: 'Proved.',
    difficulty: 'easy',
  },
  {
    id: 'ex2-add-q6a', exerciseNumber: 'Additional', questionNumber: '6', subQuestionNumber: '(a)',
    title: 'Show f : [-2, 0] → R, f(x) = x² is One-One but Not Onto',
    prompt: 'Show that $f : [-2, 0] \\to \\mathbb{R}$ defined by $f(x) = x^2$ is one-one but not onto.',
    method: 'Restricted Domain Analysis',
    steps: [
      'Step 1: For $x_1, x_2 \\in [-2, 0]$, $x_1^2 = x_2^2 \\implies x_1 = x_2$ (since both are $\\le 0$), so $f$ is one-one.',
      'Step 2: $\\text{Ran}(f) = [0, 4] \\subsetneq \\mathbb{R}$, so negative numbers have no preimage.',
    ],
    finalAnswer: '$$f \\text{ is one-one, not onto.}$$',
    conclusion: 'Proved.',
    difficulty: 'medium',
  },
  {
    id: 'ex2-add-q6b', exerciseNumber: 'Additional', questionNumber: '6', subQuestionNumber: '(b)',
    title: 'Show f : [0, ∞) → R, f(x) = |x| is One-One but Not Onto R',
    prompt: 'Show that $f : [0, \\infty) \\to \\mathbb{R}$ defined by $f(x) = |x|$ is one-one (and onto $[0, \\infty)$, though not onto all of $\\mathbb{R}$).',
    method: 'Restricted Domain Analysis',
    steps: [
      'Step 1: For $x_1, x_2 \\in [0, \\infty)$, $|x_1| = |x_2| \\implies x_1 = x_2$, so $f$ is one-one.',
      'Step 2: $\\text{Ran}(f) = [0, \\infty) \\subsetneq \\mathbb{R}$, so negative reals have no preimage.',
    ],
    finalAnswer: '$$f \\text{ is one-one; onto } [0, \\infty) \\text{ (into } \\mathbb{R}\\text{).}$$',
    conclusion: 'Proved.',
    verifiedNotes: 'Clarified source copy-paste domain [-2, 0] and onto-codomain distinction.',
    difficulty: 'medium',
  },
  {
    id: 'ex2-add-q7', exerciseNumber: 'Additional', questionNumber: '7',
    title: 'Bijection Proof for f : R₀ → R₀, f(x) = 1/x',
    prompt: 'Let $\\mathbb{R}_0 = \\mathbb{R} - \\{0\\}$ and $f : \\mathbb{R}_0 \\to \\mathbb{R}_0$ be $f(x) = \\frac{1}{x}$. Show that $f$ is one-one and onto.',
    method: 'Reciprocal Bijection Proof',
    steps: [
      'Step 1: One-one: $\\frac{1}{x_1} = \\frac{1}{x_2} \\implies x_1 = x_2$.',
      'Step 2: Onto: for any $y \\in \\mathbb{R}_0$, $x = \\frac{1}{y} \\in \\mathbb{R}_0$ satisfies $f(x) = y$.',
    ],
    finalAnswer: '$$f \\text{ is bijective on } \\mathbb{R}_0.$$',
    conclusion: 'Proved ($f$ is its own inverse).',
    difficulty: 'easy',
  },
  {
    id: 'ex2-add-q8', exerciseNumber: 'Additional', questionNumber: '8',
    title: 'Inverse Definition & f(x) = 2x - 4 Verification',
    prompt: 'Define an inverse function and its existence condition. Find $f^{-1}(x)$ for $f(x) = 2x - 4$ and verify $f(f^{-1}(x)) = f^{-1}(f(x)) = x$.',
    method: 'Inverse & Composition Verification',
    steps: [
      'Step 1: $f^{-1}$ exists if and only if $f$ is bijective (one-one and onto).',
      'Step 2: Solve $y = 2x - 4$ for $x$.\n$$x = \\frac{y + 4}{2} \\implies f^{-1}(x) = \\frac{x + 4}{2}$$',
      'Step 3: Verify both compositions.\n$$f\\left(\\frac{x + 4}{2}\\right) = 2\\left(\\frac{x + 4}{2}\\right) - 4 = x$$\n$$f^{-1}(2x - 4) = \\frac{(2x - 4) + 4}{2} = x$$',
    ],
    finalAnswer: '$$f^{-1}(x) = \\frac{x + 4}{2}$$',
    conclusion: 'Verified.',
    difficulty: 'easy',
  },
  {
    id: 'ex2-add-q9', exerciseNumber: 'Additional', questionNumber: '9',
    title: 'Bijection & Inverse of f(x) = x³',
    prompt: 'Show that $f : \\mathbb{R} \\to \\mathbb{R}$ defined by $f(x) = x^3$ is bijective and $f^{-1}(x) = \\sqrt[3]{x}$.',
    method: 'Bijection & Inverse',
    steps: [
      'Step 1: $x_1^3 = x_2^3 \\implies x_1 = x_2$ (one-one), and $y = x^3 \\implies x = \\sqrt[3]{y} \\in \\mathbb{R}$ (onto).',
      'Step 2: Replace $y$ by $x$.\n$$f^{-1}(x) = \\sqrt[3]{x}$$',
    ],
    finalAnswer: '$$f^{-1}(x) = \\sqrt[3]{x}$$',
    conclusion: 'Proved.',
    difficulty: 'easy',
  },
  {
    id: 'ex2-add-q10', exerciseNumber: 'Additional', questionNumber: '10',
    title: 'One-One Proof of f ∘ g and g ∘ f',
    prompt: 'Let $f(x) = 2x$ and $g(x) = x + 1$ on $\\mathbb{R}$. Find $(f \\circ g)(x)$ and $(g \\circ f)(x)$ and show both are one-one.',
    method: 'Composition & Injectivity',
    steps: [
      'Step 1: Compute both compositions.\n$$(f \\circ g)(x) = 2(x + 1)$$\n$$(g \\circ f)(x) = 2x + 1$$',
      'Step 2: Verify injectivity for both.\n$$2(x_1 + 1) = 2(x_2 + 1) \\implies x_1 = x_2$$\n$$2x_1 + 1 = 2x_2 + 1 \\implies x_1 = x_2$$',
    ],
    finalAnswer: '$$(f \\circ g)(x) = 2(x + 1),\\; (g \\circ f)(x) = 2x + 1;\\; \\text{both are one-one.}$$',
    conclusion: 'The composition of two one-one functions is always one-one.',
    difficulty: 'easy',
  },
];

export const MATH_CHAPTER2_MCQS: MathChapter2McqItem[] = [
  // Function MCQs (1-7)
  { id: 'mcq-2-f1', category: 'function', questionNumber: 1, questionText: 'Which relation from $A = \\{a, b, c\\}$ to $B = \\{x, y, z\\}$ is a function?', options: [{ key: 'A', text: '$\\{(a, x), (a, y), (b, z)\\}$' }, { key: 'B', text: '$\\{(a, x), (b, y), (c, z)\\}$' }, { key: 'C', text: '$\\{(a, x), (b, y)\\}$' }, { key: 'D', text: '$\\{(a, x), (b, x), (b, z)\\}$' }], correctOptionKey: 'B', explanation: 'Every element of $A$ has a unique image in $B$.', conceptTag: 'Function Definition' },
  { id: 'mcq-2-f2', category: 'function', questionNumber: 2, questionText: 'If $f(x) = 3|x| - 2$, then $f(-1)$ equals:', options: [{ key: 'A', text: '$-5$' }, { key: 'B', text: '$1$' }, { key: 'C', text: '$-1$' }, { key: 'D', text: '$5$' }], correctOptionKey: 'B', explanation: '$3|-1| - 2 = 3 - 2 = 1$.', conceptTag: 'Modulus Evaluation' },
  { id: 'mcq-2-f3', category: 'function', questionNumber: 3, questionText: 'If $f(x) = |x - 2| + x - 2$, then $f(-2)$ equals:', options: [{ key: 'A', text: '$0$' }, { key: 'B', text: '$8$' }, { key: 'C', text: '$-8$' }, { key: 'D', text: '$4$' }], correctOptionKey: 'A', explanation: '$|-2 - 2| + (-2 - 2) = 4 - 4 = 0$.', conceptTag: 'Modulus Evaluation' },
  { id: 'mcq-2-f4', category: 'function', questionNumber: 4, questionText: 'If $f(x) = 3 + 2x$ for $x < 1$ and $3 - 2x$ for $x \\ge 1$, then $f(0) - f(3)$ is:', options: [{ key: 'A', text: '$0$' }, { key: 'B', text: '$6$' }, { key: 'C', text: '$-6$' }, { key: 'D', text: '$3$' }], correctOptionKey: 'B', explanation: '$f(0) = 3$ and $f(3) = 3 - 6 = -3$, so $3 - (-3) = 6$.', conceptTag: 'Piecewise Function' },
  { id: 'mcq-2-f5', category: 'function', questionNumber: 5, questionText: 'If $f(x) = 3x + 4$ for $x \\in \\{-1, 0, 1\\}$ and $f(x) = 1 - x$ for $x \\in \\{2, 3\\}$, the range is:', options: [{ key: 'A', text: '$\\{-2, -1, 1, 4, 7\\}$' }, { key: 'B', text: '$\\{1, 4, 7\\}$' }, { key: 'C', text: '$\\{-2, -1\\}$' }, { key: 'D', text: '$\\{0, 1, 4\\}$' }], correctOptionKey: 'A', explanation: 'Values are $1, 4, 7, -1, -2$.', conceptTag: 'Range' },
  { id: 'mcq-2-f6', category: 'function', questionNumber: 6, questionText: 'The function $f : \\mathbb{R} \\to \\mathbb{R}$ defined by $f(x) = x^2$ is:', options: [{ key: 'A', text: 'one-one and onto' }, { key: 'B', text: 'one-one only' }, { key: 'C', text: 'onto only' }, { key: 'D', text: 'neither one-one nor onto' }], correctOptionKey: 'D', explanation: '$f(-2)=f(2)=4$ (not one-one), and negative reals have no real preimage (not onto $\\mathbb{R}$).', conceptTag: 'Classification' },
  { id: 'mcq-2-f7', category: 'function', questionNumber: 7, questionText: 'If $A = \\{0, 2, 3, 4\\}$ and $f(0)=-2, f(2)=4, f(3)=\\frac{5}{2}, f(4)=2$, the range is:', options: [{ key: 'A', text: '$\\{0, 2, 3, 4\\}$' }, { key: 'B', text: '$\\{-2, 2, \\frac{5}{2}, 4\\}$' }, { key: 'C', text: '$\\{-2, 4\\}$' }, { key: 'D', text: '$\\{2, 4\\}$' }], correctOptionKey: 'B', explanation: 'Collect all image values.', conceptTag: 'Range' },
  // Inverse & Composition MCQs (8-21)
  { id: 'mcq-2-ic1', category: 'inverse-composition', questionNumber: 8, questionText: 'If $f = \\{(2, 15), (5, 10), (8, 20)\\}$, then $f^{-1}$ is:', options: [{ key: 'A', text: '$\\{(15, 2), (10, 5), (20, 8)\\}$' }, { key: 'B', text: '$\\{(2, 10), (5, 15)\\}$' }, { key: 'C', text: '$\\{(10, 2), (15, 5), (20, 8)\\}$' }, { key: 'D', text: 'does not exist' }], correctOptionKey: 'A', explanation: 'Swap coordinates of each pair.', conceptTag: 'Inverse Pairs' },
  { id: 'mcq-2-ic2', category: 'inverse-composition', questionNumber: 9, questionText: 'The function $f : \\mathbb{R} \\to \\mathbb{R}$ defined by $f(x) = 5x - 2$ has an inverse because it is:', options: [{ key: 'A', text: 'constant' }, { key: 'B', text: 'one-one and onto' }, { key: 'C', text: 'even' }, { key: 'D', text: 'quadratic' }], correctOptionKey: 'B', explanation: 'Bijectivity guarantees invertibility.', conceptTag: 'Invertibility' },
  { id: 'mcq-2-ic3', category: 'inverse-composition', questionNumber: 10, questionText: 'If $f(x) = \\frac{1 - 3x}{2}$, then $f^{-1}(x)$ equals:', options: [{ key: 'A', text: '$\\frac{1 - 2x}{3}$' }, { key: 'B', text: '$\\frac{2x - 1}{3}$' }, { key: 'C', text: '$\\frac{1 + 2x}{3}$' }, { key: 'D', text: '$\\frac{3x - 1}{2}$' }], correctOptionKey: 'A', explanation: '$y = \\frac{1 - 3x}{2} \\implies 3x = 1 - 2y \\implies f^{-1}(x) = \\frac{1 - 2x}{3}$.', conceptTag: 'Inverse Formula' },
  { id: 'mcq-2-ic4', category: 'inverse-composition', questionNumber: 11, questionText: 'If $f(x) = \\frac{5x - 2}{4}$, then $f^{-1}(1)$ equals:', options: [{ key: 'A', text: '$\\frac{3}{4}$' }, { key: 'B', text: '$\\frac{6}{5}$' }, { key: 'C', text: '$\\frac{5}{6}$' }, { key: 'D', text: '$2$' }], correctOptionKey: 'B', explanation: '$\\frac{5x - 2}{4} = 1 \\implies 5x = 6 \\implies x = \\frac{6}{5}$.', conceptTag: 'Inverse Evaluation' },
  { id: 'mcq-2-ic5', category: 'inverse-composition', questionNumber: 12, questionText: 'If $f(x) = 3x + 1$ and $g(x) = x - 1$, then $(f \\circ g)(x)$ is:', options: [{ key: 'A', text: '$3x + 2$' }, { key: 'B', text: '$3x - 2$' }, { key: 'C', text: '$3x$' }, { key: 'D', text: '$3x - 1$' }], correctOptionKey: 'B', explanation: '$f(x - 1) = 3(x - 1) + 1 = 3x - 2$.', conceptTag: 'Composition' },
  { id: 'mcq-2-ic6', category: 'inverse-composition', questionNumber: 13, questionText: 'If $f(x) = 1 - 2x$ and $g(x) = \\frac{1}{3 - x}$, then $(g \\circ f)(1)$ is:', options: [{ key: 'A', text: '$\\frac{1}{2}$' }, { key: 'B', text: '$\\frac{1}{4}$' }, { key: 'C', text: '$4$' }, { key: 'D', text: '$-1$' }], correctOptionKey: 'B', explanation: '$f(1) = -1$, so $g(-1) = \\frac{1}{3 - (-1)} = \\frac{1}{4}$.', conceptTag: 'Composition Evaluation' },
  { id: 'mcq-2-ic7', category: 'inverse-composition', questionNumber: 14, questionText: 'If $f(x) = 4x - 3$ and $(f \\circ g)(x) = 12x + 5$, then $g(x)$ is:', options: [{ key: 'A', text: '$3x + 2$' }, { key: 'B', text: '$3x - 2$' }, { key: 'C', text: '$4x + 2$' }, { key: 'D', text: '$3x + 5$' }], correctOptionKey: 'A', explanation: '$4(3x + 2) - 3 = 12x + 8 - 3 = 12x + 5$.', conceptTag: 'Decomposing Composition' },
  { id: 'mcq-2-ic8', category: 'inverse-composition', questionNumber: 15, questionText: 'If $f(x) = \\frac{x + 2}{x - 1}$, then $(f \\circ f)(5)$ equals:', options: [{ key: 'A', text: '$\\frac{7}{4}$' }, { key: 'B', text: '$5$' }, { key: 'C', text: '$4$' }, { key: 'D', text: '$1$' }], correctOptionKey: 'B', explanation: '$f(5) = \\frac{7}{4}$ and $f(7/4) = \\frac{15/4}{3/4} = 5$.', conceptTag: 'Self-Composition' },
  { id: 'mcq-2-ic9', category: 'inverse-composition', questionNumber: 16, questionText: 'The domain and range of $f(x) = \\frac{|x - 1|}{x - 1}$ are:', options: [{ key: 'A', text: '$\\mathbb{R}, \\mathbb{R}$' }, { key: 'B', text: '$\\mathbb{R} - \\{1\\}, \\{-1, 1\\}$' }, { key: 'C', text: '$\\mathbb{R} - \\{1\\}, [0, \\infty)$' }, { key: 'D', text: '$[1, \\infty), \\{1\\}$' }], correctOptionKey: 'B', explanation: 'Undefined at $x = 1$; takes only values $-1$ and $1$.', conceptTag: 'Domain & Range' },
  { id: 'mcq-2-ic10', category: 'inverse-composition', questionNumber: 17, questionText: 'The domain of $f(x) = \\sqrt{4 - x^2}$ is:', options: [{ key: 'A', text: '$(-2, 2)$' }, { key: 'B', text: '$[-2, 2]$' }, { key: 'C', text: '$[0, 2]$' }, { key: 'D', text: '$\\mathbb{R}$' }], correctOptionKey: 'B', explanation: '$4 - x^2 \\ge 0 \\iff -2 \\le x \\le 2$.', conceptTag: 'Radical Domain' },
  { id: 'mcq-2-ic11', category: 'inverse-composition', questionNumber: 18, questionText: 'The range of $f(x) = |x - 2|$ is:', options: [{ key: 'A', text: '$(-\\infty, \\infty)$' }, { key: 'B', text: '$[0, \\infty)$' }, { key: 'C', text: '$[2, \\infty)$' }, { key: 'D', text: '$(0, \\infty)$' }], correctOptionKey: 'B', explanation: 'Absolute value is always $\\ge 0$ and equals $0$ at $x = 2$.', conceptTag: 'Modulus Range' },
  { id: 'mcq-2-ic12', category: 'inverse-composition', questionNumber: 19, questionText: 'The range of $y = x^2 - 4x + 3$ is:', options: [{ key: 'A', text: '$[-1, \\infty)$' }, { key: 'B', text: '$[1, \\infty)$' }, { key: 'C', text: '$(-\\infty, -1]$' }, { key: 'D', text: '$[0, \\infty)$' }], correctOptionKey: 'A', explanation: '$y = (x - 2)^2 - 1 \\ge -1$.', conceptTag: 'Quadratic Range' },
  { id: 'mcq-2-ic13', category: 'inverse-composition', questionNumber: 20, questionText: 'A function $f : A \\to B$ has an inverse if and only if $f$ is:', options: [{ key: 'A', text: 'many-one' }, { key: 'B', text: 'into' }, { key: 'C', text: 'one-one and onto (bijective)' }, { key: 'D', text: 'constant' }], correctOptionKey: 'C', explanation: 'Bijectivity is necessary and sufficient for $f^{-1}$ to exist.', conceptTag: 'Invertibility Condition' },
  { id: 'mcq-2-ic14', category: 'inverse-composition', questionNumber: 21, questionText: 'If $f = \\{(1, 2), (3, 5), (4, 1)\\}$ and $g = \\{(2, 3), (5, 1), (1, 3)\\}$, then $g \\circ f$ is:', options: [{ key: 'A', text: '$\\{(1, 3), (3, 1), (4, 3)\\}$' }, { key: 'B', text: '$\\{(2, 5), (5, 2), (1, 5)\\}$' }, { key: 'C', text: '$\\{(1, 1), (3, 3)\\}$' }, { key: 'D', text: '$\\emptyset$' }], correctOptionKey: 'A', explanation: '$g(f(1)) = 3, g(f(3)) = 1, g(f(4)) = 3$.', conceptTag: 'Composition' },
  // Logarithmic MCQs (22-30)
  { id: 'mcq-2-log1', category: 'logarithmic', questionNumber: 22, questionText: 'The value of $\\log_8 32$ is:', options: [{ key: 'A', text: '$\\frac{3}{5}$' }, { key: 'B', text: '$\\frac{5}{3}$' }, { key: 'C', text: '$4$' }, { key: 'D', text: '$2$' }], correctOptionKey: 'B', explanation: '$8^y = 32 \\implies 2^{3y} = 2^5 \\implies y = \\frac{5}{3}$.', conceptTag: 'Logarithm Value' },
  { id: 'mcq-2-log2', category: 'logarithmic', questionNumber: 23, questionText: 'If $\\log_{x - 3} 81 = 4$, then $x$ equals:', options: [{ key: 'A', text: '$3$' }, { key: 'B', text: '$6$' }, { key: 'C', text: '$9$' }, { key: 'D', text: '$12$' }], correctOptionKey: 'B', explanation: '$(x - 3)^4 = 81 = 3^4 \\implies x - 3 = 3 \\implies x = 6$.', conceptTag: 'Logarithm Equation' },
  { id: 'mcq-2-log3', category: 'logarithmic', questionNumber: 24, questionText: '$\log(ab) + \\log\\left(\\frac{b}{a}\\right)$ simplifies to:', options: [{ key: 'A', text: '$2\\log a$' }, { key: 'B', text: '$2\\log b$' }, { key: 'C', text: '$\\log(a + b)$' }, { key: 'D', text: '$0$' }], correctOptionKey: 'B', explanation: '$\\log\\left(ab \\cdot \\frac{b}{a}\\right) = \\log(b^2) = 2\\log b$.', conceptTag: 'Log Laws' },
  { id: 'mcq-2-log4', category: 'logarithmic', questionNumber: 25, questionText: '$e^{\\ln(x - 1)}$ simplifies to:', options: [{ key: 'A', text: '$x$' }, { key: 'B', text: '$x - 1$' }, { key: 'C', text: '$e^x$' }, { key: 'D', text: '$1$' }], correctOptionKey: 'B', explanation: 'Using $e^{\\ln u} = u$ for $u > 0$.', conceptTag: 'Exponential-Log Identity' },
  { id: 'mcq-2-log5', category: 'logarithmic', questionNumber: 26, questionText: '$a^{2\\log_a x}$ equals:', options: [{ key: 'A', text: '$2x$' }, { key: 'B', text: '$x^2$' }, { key: 'C', text: '$a^2$' }, { key: 'D', text: '$x$' }], correctOptionKey: 'B', explanation: '$a^{\\log_a(x^2)} = x^2$.', conceptTag: 'Exponential-Log Identity' },
  { id: 'mcq-2-log6', category: 'logarithmic', questionNumber: 27, questionText: 'If $\\log_2 x \\cdot \\log_x y = 3$, then $y$ equals:', options: [{ key: 'A', text: '$6$' }, { key: 'B', text: '$8$' }, { key: 'C', text: '$9$' }, { key: 'D', text: '$16$' }], correctOptionKey: 'B', explanation: 'By change of base, $\\log_2 y = 3 \\implies y = 2^3 = 8$.', conceptTag: 'Change of Base' },
  { id: 'mcq-2-log7', category: 'logarithmic', questionNumber: 28, questionText: 'The product $\\log_2 3 \\cdot \\log_3 4 \\cdot \\log_4 5 \\cdot \\log_5 2$ equals:', options: [{ key: 'A', text: '$0$' }, { key: 'B', text: '$1$' }, { key: 'C', text: '$2$' }, { key: 'D', text: '$5$' }], correctOptionKey: 'B', explanation: 'Chain rule telescopes to $\\log_2 2 = 1$.', conceptTag: 'Change of Base' },
  { id: 'mcq-2-log8', category: 'logarithmic', questionNumber: 29, questionText: 'The domain of $y = \\log_a x$ ($a > 0, a \\neq 1$) is:', options: [{ key: 'A', text: '$\\mathbb{R}$' }, { key: 'B', text: '$(0, \\infty)$' }, { key: 'C', text: '$[0, \\infty)$' }, { key: 'D', text: '$\\mathbb{R} - \\{0\\}$' }], correctOptionKey: 'B', explanation: 'Logarithm is defined only for strictly positive real inputs.', conceptTag: 'Logarithm Domain' },
  { id: 'mcq-2-log9', category: 'logarithmic', questionNumber: 30, questionText: 'The range of $y = a^x$ ($a > 0, a \\neq 1$) is:', options: [{ key: 'A', text: '$\\mathbb{R}$' }, { key: 'B', text: '$(0, \\infty)$' }, { key: 'C', text: '$[0, \\infty)$' }, { key: 'D', text: '$(-\\infty, 0)$' }], correctOptionKey: 'B', explanation: 'Exponential outputs are strictly positive.', conceptTag: 'Exponential Range' },
];

export const MATH_CHAPTER2_IMPORTANT_QUESTIONS: MathChapter2ImportantQuestion[] = [
  { id: 'imp-2-1', number: 1, title: 'Bijection & Inverse of Rational Function', type: 'bijection_inverse', question: 'Show that $f : \\mathbb{R} - \\{2\\} \\to \\mathbb{R} - \\{3\\}$ defined by $f(x) = \\frac{3x}{x - 2}$ is bijective and find $f^{-1}(x)$.', marks: 4, solution: 'Verify $f(x_1) = f(x_2) \\implies x_1 = x_2$, solve $y = \\frac{3x}{x - 2}$ for $x = \\frac{2y}{y - 3}$, and conclude $f^{-1}(x) = \\frac{2x}{x - 3}$.', nebRelevance: 'High-frequency NEB 4-mark question.' },
  { id: 'imp-2-2', number: 2, title: 'Domain & Range of Semicircle Radical', type: 'domain_range', question: 'Find the domain and range of $y = \\sqrt{21 - 4x - x^2}$.', marks: 4, solution: 'Complete the square to $\\sqrt{25 - (x + 2)^2}$, giving domain $[-7, 3]$ and range $[0, 5]$.', nebRelevance: 'Classic quadratic radical problem.' },
  { id: 'imp-2-3', number: 3, title: 'Logarithmic Cyclic Identity', type: 'logarithmic', question: 'If $\\frac{\\log x}{y - z} = \\frac{\\log y}{z - x} = \\frac{\\log z}{x - y}$, prove $x^x y^y z^z = 1$.', marks: 4, solution: 'Set ratios to $k$, multiply by $x, y, z$, sum to $0$, and obtain $\\log(x^x y^y z^z) = 0$.', nebRelevance: 'Standard NEB logarithmic proof.' },
  { id: 'imp-2-4', number: 4, title: 'Composite Functions f ∘ g and g ∘ f', type: 'composite', question: 'If $f(x) = 3x^2 - 4$ and $g(x) = 2x - 5$, find $(g \\circ f)(x)$ and $(f \\circ g)(x)$.', marks: 4, solution: '$(g \\circ f)(x) = 6x^2 - 13$ and $(f \\circ g)(x) = 12x^2 - 60x + 71$.', nebRelevance: 'Core Exercise 2.2 problem.' },
  { id: 'imp-2-5', number: 5, title: 'Domain of Rational Radical', type: 'domain_range', question: 'Find the domain of $y = \\frac{1}{\\sqrt{x^2 + 6x + 8}}$.', marks: 2, solution: '$(x + 4)(x + 2) > 0 \\implies (-\\infty, -4) \\cup (-2, \\infty)$.', nebRelevance: 'Frequently tested 2-mark question.' },
  { id: 'imp-2-6', number: 6, title: 'Inverse Verification f(f⁻¹(x)) = x', type: 'bijection_inverse', question: 'If $f(x) = cx + d$ ($c \\neq 0$), find $f^{-1}(x)$ and show $f(f^{-1}(x)) = f^{-1}(f(x)) = x$.', marks: 4, solution: '$f^{-1}(x) = \\frac{x - d}{c}$; direct substitution gives $x$ in both orders.', nebRelevance: 'Fundamental inverse verification.' },
  { id: 'imp-2-7', number: 7, title: 'Logarithmic Substitution Proof', type: 'logarithmic', question: 'If $x = \\log_{2a} a$, $y = \\log_{3a} 2a$, $z = \\log_{4a} 3a$, prove $xyz + 1 = 2yz$.', marks: 4, solution: 'Express $a = (4a)^{xyz}$ and multiply by $4a$ to equate exponents: $(4a)^{xyz+1} = (4a)^{2yz}$.', nebRelevance: 'Popular Exercise 2.3 proof.' },
  { id: 'imp-2-8', number: 8, title: 'Codomain Restriction for Bijection', type: 'bijection_inverse', question: 'For $f(x) = \\frac{x + 1}{2x - 1}$ on $A = \\{-1, 0, 1, 2, 3, 4\\}$, find $\\text{Ran}(f)$ and restrict $B$ to make $f$ bijective.', marks: 4, solution: '$\\text{Ran}(f) = \\{-1, 0, \\frac{4}{5}, \\frac{5}{7}, 1, 2\\}$; remove $3$ from $B$.', nebRelevance: 'Tests distinction between codomain and range.' },
];

const allChapter2Exercises = [
  ...MATH_CHAPTER2_EXERCISE_2_1,
  ...MATH_CHAPTER2_EXERCISE_2_2,
  ...MATH_CHAPTER2_EXERCISE_2_3,
  ...MATH_CHAPTER2_ADDITIONAL,
];

export const MATH_CHAPTER2_ALL_SOLVED_QUESTIONS: SolvedQuestion[] = [
  ...MATH_CHAPTER2_WORKED_EXAMPLES.map((we): SolvedQuestion => ({
    id: `q-g11-mat-c02-we${String(we.exampleNumber).padStart(2, '0')}`,
    chapterId: 'g11-mat-text-c02',
    subjectId: 'g11-sci-math',
    grade: '11',
    stream: 'science',
    type: 'derivation',
    questionText: we.problem,
    topicTitle: we.concept,
    marks: 4,
    difficulty: 'medium',
    exerciseNumber: 'Worked Examples',
    exerciseId: 'worked',
    curriculumRef: `Grade 11 Mathematics Unit 2, Worked Example ${we.exampleNumber}`,
    questionNumber: `WE ${we.exampleNumber}`,
    isModelQuestion: true,
    givenData: [we.problem],
    toCalculateOrProve: we.title,
    intermediateSteps: we.steps,
    finalAnswer: we.finalAnswer,
    conclusionOrNote: we.conclusion,
    status: 'verified',
    sourceReferences: [
      {
        name: 'A Complete Manual to BASIC MATHEMATICS: Grade XI (Sukunda Pustak Bhawan)',
        url: 'https://nebnotes.pages.dev/subjects/g11-sci-math/chapters/g11-mat-text-c02',
        license: 'public_curriculum',
        retrievedAt: '2026-12-03',
      },
    ],
  })),
  ...allChapter2Exercises.map((item): SolvedQuestion => ({
    id: `q-g11-mat-c02-ex${item.exerciseNumber.replace('.', '_').toLowerCase()}-q${item.questionNumber.replace(/[()]/g, '')}${item.subQuestionNumber ? '-' + item.subQuestionNumber.replace(/[()]/g, '') : ''}`,
    chapterId: 'g11-mat-text-c02',
    subjectId: 'g11-sci-math',
    grade: '11',
    stream: 'science',
    type: 'derivation',
    questionText: item.prompt,
    topicTitle: item.title,
    marks: 4,
    difficulty: item.difficulty,
    exerciseNumber: item.exerciseNumber,
    exerciseId: item.exerciseNumber,
    curriculumRef: `Grade 11 Mathematics Unit 2, Exercise ${item.exerciseNumber}, Question ${item.questionNumber}${item.subQuestionNumber || ''}`,
    questionNumber: `${item.questionNumber}${item.subQuestionNumber || ''}`,
    isModelQuestion: false,
    givenData: [item.prompt],
    toCalculateOrProve: item.title,
    intermediateSteps: item.steps,
    finalAnswer: item.finalAnswer,
    conclusionOrNote: item.conclusion,
    status: 'verified',
    sourceReferences: [
      {
        name: 'A Complete Manual to BASIC MATHEMATICS: Grade XI (Sukunda Pustak Bhawan)',
        url: 'https://nebnotes.pages.dev/subjects/g11-sci-math/chapters/g11-mat-text-c02',
        license: 'public_curriculum',
        retrievedAt: '2026-12-03',
      },
    ],
  })),
];
