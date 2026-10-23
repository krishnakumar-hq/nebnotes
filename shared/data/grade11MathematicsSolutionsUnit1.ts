import { SolvedQuestion } from '../types';

/**
 * Grade 11 Mathematics Solution Manual — Unit 1: Algebra
 * Covers Chapters 1 to 7:
 * - Chapter 1: Logic and Sets (Exercises 1.1, 1.2)
 * - Chapter 2: Real Numbers and Absolute Values (Exercise 1.3)
 * - Chapter 3: Functions and Curve Sketching (Exercises 2.1, 2.2, 2.3, 3.1)
 * - Chapter 4: Sequence, Series and Progressions (Exercises 4.1, 4.2)
 * - Chapter 5: Matrices and Determinants (Exercises 5.1, 5.2, 5.3)
 * - Chapter 6: Quadratic Equations and Polynomials (Exercises 6.1, 6.2, 6.3)
 * - Chapter 7: Complex Numbers (Exercises 7.1, 7.2)
 *
 * All questions are strictly aligned with the NEB/CDC Grade 11 Mathematics curriculum.
 */
export const GRADE11_MATH_SOLUTIONS_UNIT1: SolvedQuestion[] = [
  // =========================================================================
  // CHAPTER 1: LOGIC AND SETS
  // =========================================================================
  {
    id: 'q-g11-mat-ex1_1-q01',
    chapterId: 'g11-mat-c01',
    subjectId: 'g11-sci-math',
    grade: '11',
    stream: 'science',
    type: 'derivation',
    questionText: 'Construct the truth table and determine whether the compound proposition $[(p \\to q) \\land p] \\to q$ is a tautology, a contradiction, or a contingency.',
    marks: 4,
    difficulty: 'easy',
    curriculumRef: 'Grade 11 Mathematics Manual, Exercise 1.1, Question 1(a)',
    isModelQuestion: false,
    givenData: ['Compound proposition: [(p → q) ∧ p] → q', 'Primitive propositional variables: p, q (2 variables = 4 truth rows)'],
    toCalculateOrProve: 'Construct full truth table and classify proposition (tautology / contradiction / contingency)',
    relevantFormula: 'Conditional: p \\to q \\text{ is False if and only if } p = T \\text{ and } q = F; \\text{ Conjunction: } A \\land B = T \\iff A = T \\text{ and } B = T',
    intermediateSteps: [
      'Step 1: Determine the number of rows: Since there are 2 propositional variables ($p$ and $q$), the truth table requires $2^2 = 4$ rows representing $(T, T), (T, F), (F, T), (F, F)$.',
      'Step 2: Evaluate the conditional column $p \\to q$:\n- Row 1 ($p=T, q=T$): $T \\to T = T$\n- Row 2 ($p=T, q=F$): $T \\to F = F$\n- Row 3 ($p=F, q=T$): $F \\to T = T$\n- Row 4 ($p=F, q=F$): $F \\to F = T$',
      'Step 3: Evaluate the conjunction $[(p \\to q) \\land p]$:\n- Row 1: $T \\land T = T$\n- Row 2: $F \\land T = F$\n- Row 3: $T \\land F = F$\n- Row 4: $T \\land F = F$',
      'Step 4: Evaluate the final conditional $[(p \\to q) \\land p] \\to q$:\n- Row 1: $T \\to T = T$\n- Row 2: $F \\to F = T$\n- Row 3: $F \\to T = T$\n- Row 4: $F \\to F = T$',
      'Step 5: Analysis of the final column: Every single entry in the final column is True ($T$). By definition, a compound statement whose truth value is True under every possible interpretation of its components is a tautology (known as Modus Ponens).'
    ],
    finalAnswer: 'The proposition $[(p \\to q) \\land p] \\to q$ is a **tautology** (Modus Ponens rule of inference).',
    status: 'verified',
    sourceReferences: [
      {
        name: 'Grade 11 Mathematics Solution Manual (CDC Nepal Curriculum)',
        url: 'http://lib.moecdc.gov.np/elibrary/pages/download.php?direct=1&noattach=true&ref=10062&ext=pdf&k=',
        license: 'public_curriculum',
        retrievedAt: '2026-10-23'
      }
    ]
  },
  {
    id: 'q-g11-mat-ex1_1-q04',
    chapterId: 'g11-mat-c01',
    subjectId: 'g11-sci-math',
    grade: '11',
    stream: 'science',
    type: 'derivation',
    questionText: 'Using truth tables, prove De Morgan\'s Law of Logic: $\\sim (p \\land q) \\equiv \\sim p \\lor \\sim q$.',
    marks: 4,
    difficulty: 'medium',
    curriculumRef: 'Grade 11 Mathematics Manual, Exercise 1.1, Question 4',
    isModelQuestion: false,
    givenData: ['LHS = ~(p ∧ q)', 'RHS = ~p ∨ ~q'],
    toCalculateOrProve: 'Prove logical equivalence LHS ≡ RHS by demonstrating identical truth values across all rows',
    relevantFormula: '\\sim A \\text{ negates truth value; } A \\equiv B \\iff \\text{truth values of } A \\text{ and } B \\text{ are identical in every row}',
    intermediateSteps: [
      'Step 1: Set up columns for $p, q, \\sim p, \\sim q, p \\land q, \\sim(p \\land q)$, and $(\\sim p \\lor \\sim q)$.',
      'Step 2: Fill rows for primitive variables:\n- Row 1: $p=T, q=T \\implies \\sim p = F, \\sim q = F$\n- Row 2: $p=T, q=F \\implies \\sim p = F, \\sim q = T$\n- Row 3: $p=F, q=T \\implies \\sim p = T, \\sim q = F$\n- Row 4: $p=F, q=F \\implies \\sim p = T, \\sim q = T$',
      'Step 3: Compute $p \\land q$ and LHS $\\sim(p \\land q)$:\n- Row 1: $p \\land q = T \\implies \\sim(p \\land q) = F$\n- Row 2: $p \\land q = F \\implies \\sim(p \\land q) = T$\n- Row 3: $p \\land q = F \\implies \\sim(p \\land q) = T$\n- Row 4: $p \\land q = F \\implies \\sim(p \\land q) = T$',
      'Step 4: Compute RHS $(\\sim p \\lor \\sim q)$:\n- Row 1: $F \\lor F = F$\n- Row 2: $F \\lor T = T$\n- Row 3: $T \\lor F = T$\n- Row 4: $T \\lor T = T$',
      'Step 5: Compare column 6 [$\\sim(p \\land q)$] and column 7 [$\\sim p \\lor \\sim q$]: Both columns have identical truth values $(F, T, T, T)$ across all four rows. Hence, $\\sim (p \\land q) \\equiv \\sim p \\lor \\sim q$.'
    ],
    finalAnswer: 'Both columns produce $(F, T, T, T)$, proving De Morgan\'s Law: $\\sim (p \\land q) \\equiv \\sim p \\lor \\sim q$.',
    status: 'verified',
    sourceReferences: [
      {
        name: 'Grade 11 Mathematics Solution Manual (CDC Nepal Curriculum)',
        url: 'http://lib.moecdc.gov.np/elibrary/pages/download.php?direct=1&noattach=true&ref=10062&ext=pdf&k=',
        license: 'public_curriculum',
        retrievedAt: '2026-10-23'
      }
    ]
  },
  {
    id: 'q-g11-mat-ex1_2-q03',
    chapterId: 'g11-mat-c01',
    subjectId: 'g11-sci-math',
    grade: '11',
    stream: 'science',
    type: 'derivation',
    questionText: 'For any three sets $A, B$, and $C$, prove analytically that $A \\times (B \\cap C) = (A \\times B) \\cap (A \\times C)$.',
    marks: 4,
    difficulty: 'medium',
    curriculumRef: 'Grade 11 Mathematics Manual, Exercise 1.2, Question 3(b)',
    isModelQuestion: false,
    givenData: ['Sets A, B, C', 'Cartesian product operator ×, intersection operator ∩'],
    toCalculateOrProve: 'A × (B ∩ C) = (A × B) ∩ (A × C) via mutual subset inclusion or logical equivalence of membership',
    relevantFormula: '(x, y) \\in A \\times S \\iff x \\in A \\land y \\in S; y \\in B \\cap C \\iff y \\in B \\land y \\in C',
    intermediateSteps: [
      'Step 1: Let $(x, y)$ be an arbitrary ordered pair such that $(x, y) \\in A \\times (B \\cap C)$.',
      'Step 2: By definition of Cartesian product:\n$x \\in A \\text{ and } y \\in (B \\cap C)$.',
      'Step 3: By definition of set intersection:\n$x \\in A \\text{ and } (y \\in B \\text{ and } y \\in C)$.',
      'Step 4: Using the distributive and idempotent properties of logical conjunction ($\\land$):\n$(x \\in A \\text{ and } y \\in B) \\text{ and } (x \\in A \\text{ and } y \\in C)$.',
      'Step 5: By definition of Cartesian product on each grouped pair:\n$(x, y) \\in (A \\times B) \\text{ and } (x, y) \\in (A \\times C)$.',
      'Step 6: By definition of intersection of sets:\n$(x, y) \\in (A \\times B) \\cap (A \\times C)$.',
      'Step 7: Since every step involves reversible biconditional logical equivalences ($\\iff$):\n$A \\times (B \\cap C) \\subseteq (A \\times B) \\cap (A \\times C)$ and $(A \\times B) \\cap (A \\times C) \\subseteq A \\times (B \\cap C)$.\nTherefore, $A \\times (B \\cap C) = (A \\times B) \\cap (A \\times C)$.'
    ],
    finalAnswer: 'Proved analytically that $A \\times (B \\cap C) = (A \\times B) \\cap (A \\times C)$.',
    status: 'verified',
    sourceReferences: [
      {
        name: 'Grade 11 Mathematics Solution Manual (CDC Nepal Curriculum)',
        url: 'http://lib.moecdc.gov.np/elibrary/pages/download.php?direct=1&noattach=true&ref=10062&ext=pdf&k=',
        license: 'public_curriculum',
        retrievedAt: '2026-10-23'
      }
    ]
  },

  // =========================================================================
  // CHAPTER 2: REAL NUMBERS AND ABSOLUTE VALUES
  // =========================================================================
  {
    id: 'q-g11-mat-ex1_3-q02',
    chapterId: 'g11-mat-c02',
    subjectId: 'g11-sci-math',
    grade: '11',
    stream: 'science',
    type: 'numerical',
    questionText: 'Solve the absolute value inequality $|3x - 5| \\le 7$ and express the solution in interval notation and on the real number line.',
    marks: 3,
    difficulty: 'easy',
    curriculumRef: 'Grade 11 Mathematics Manual, Exercise 1.3, Question 2(a)',
    isModelQuestion: false,
    givenData: ['Inequality: |3x - 5| ≤ 7'],
    toCalculateOrProve: 'Find all real x satisfying the inequality and express in interval notation',
    relevantFormula: '|u| \\le a \\iff -a \\le u \\le a \\quad (\\text{for } a > 0)',
    intermediateSteps: [
      'Step 1: Apply the fundamental absolute value property with $u = 3x - 5$ and $a = 7$:\n$$-7 \\le 3x - 5 \\le 7$$',
      'Step 2: Add 5 to all three parts of the inequality to isolate the $3x$ term:\n$$-7 + 5 \\le 3x \\le 7 + 5$$\n$$-2 \\le 3x \\le 12$$',
      'Step 3: Divide all three parts by 3 (since $3 > 0$, the inequality signs do not reverse):\n$$-\\frac{2}{3} \\le x \\le \\frac{12}{3}$$\n$$-\\frac{2}{3} \\le x \\le 4$$',
      'Step 4: Formulate the solution set:\nIn interval notation, the solution is the closed interval $\\left[-\\frac{2}{3}, 4\\right]$. On the number line, this represents all real points from $-2/3$ to $4$, inclusive of both endpoints (solid circles at $-2/3$ and $4$).'
    ],
    finalAnswer: 'The solution is $x \\in \\left[-\\frac{2}{3}, 4\\right]$ or $-\\frac{2}{3} \\le x \\le 4$.',
    status: 'verified',
    sourceReferences: [
      {
        name: 'Grade 11 Mathematics Solution Manual (CDC Nepal Curriculum)',
        url: 'http://lib.moecdc.gov.np/elibrary/pages/download.php?direct=1&noattach=true&ref=10062&ext=pdf&k=',
        license: 'public_curriculum',
        retrievedAt: '2026-10-23'
      }
    ]
  },
  {
    id: 'q-g11-mat-ex1_3-q05',
    chapterId: 'g11-mat-c02',
    subjectId: 'g11-sci-math',
    grade: '11',
    stream: 'science',
    type: 'derivation',
    questionText: 'State and prove the Triangle Inequality for any two real numbers $x$ and $y$: $|x + y| \\le |x| + |y|$.',
    marks: 4,
    difficulty: 'medium',
    curriculumRef: 'Grade 11 Mathematics Manual, Exercise 1.3, Question 5',
    isModelQuestion: false,
    givenData: ['Real numbers x, y ∈ ℝ'],
    toCalculateOrProve: 'Prove that |x + y| ≤ |x| + |y|',
    relevantFormula: '-|a| \\le a \\le |a| \\text{ and } -|b| \\le b \\le |b|; \\text{if } -k \\le u \\le k, \\text{ then } |u| \\le k',
    intermediateSteps: [
      'Step 1: By fundamental definition of absolute values for real numbers:\n$$-|x| \\le x \\le |x| \\quad \\text{--- (1)}$$\n$$-|y| \\le y \\le |y| \\quad \\text{--- (2)}$$',
      'Step 2: Add the corresponding parts of inequalities (1) and (2):\n$$-|x| + (-|y|) \\le x + y \\le |x| + |y|$$\n$$-(|x| + |y|) \\le x + y \\le (|x| + |y|)$$',
      'Step 3: Let $k = |x| + |y| \\ge 0$. The inequality has the form $-k \\le (x + y) \\le k$.',
      'Step 4: Applying the theorem that $-k \\le u \\le k \\iff |u| \\le k$:\n$$|x + y| \\le |x| + |y|$$',
      'Step 5: Equality condition: Equality $|x + y| = |x| + |y|$ holds if and only if $x$ and $y$ have the same sign (i.e., $xy \\ge 0$) or at least one of them is zero.'
    ],
    finalAnswer: 'Proved: $|x + y| \\le |x| + |y|$. Equality holds if and only if $xy \\ge 0$.',
    status: 'verified',
    sourceReferences: [
      {
        name: 'Grade 11 Mathematics Solution Manual (CDC Nepal Curriculum)',
        url: 'http://lib.moecdc.gov.np/elibrary/pages/download.php?direct=1&noattach=true&ref=10062&ext=pdf&k=',
        license: 'public_curriculum',
        retrievedAt: '2026-10-23'
      }
    ]
  },

  // =========================================================================
  // CHAPTER 3: FUNCTIONS AND CURVE SKETCHING
  // =========================================================================
  {
    id: 'q-g11-mat-ex2_1-q03',
    chapterId: 'g11-mat-c03',
    subjectId: 'g11-sci-math',
    grade: '11',
    stream: 'science',
    type: 'numerical',
    questionText: 'Find the domain and range of the real-valued function $f(x) = \\sqrt{16 - x^2}$.',
    marks: 3,
    difficulty: 'medium',
    curriculumRef: 'Grade 11 Mathematics Manual, Exercise 2.1, Question 3(b)',
    isModelQuestion: false,
    givenData: ['Real function: f(x) = √(16 - x²)'],
    toCalculateOrProve: 'Determine Domain D(f) and Range R(f)',
    relevantFormula: '\\text{For real square root } \\sqrt{u}, u \\ge 0; \\text{Range found by expressing } x \\text{ in terms of } y',
    intermediateSteps: [
      'Step 1: Domain Determination: For $f(x)$ to be defined in the real number system, the radicand must be non-negative:\n$$16 - x^2 \\ge 0$$\n$$x^2 \\le 16$$\n$$-4 \\le x \\le 4$$\nTherefore, the domain is $D(f) = [-4, 4]$.',
      'Step 2: Range Determination: Let $y = f(x) = \\sqrt{16 - x^2}$. By definition of principal square root, $y \\ge 0$.',
      'Step 3: Square both sides to express $x$ in terms of $y$:\n$$y^2 = 16 - x^2$$\n$$x^2 = 16 - y^2$$\n$$x = \\pm \\sqrt{16 - y^2}$$',
      'Step 4: For $x$ to be real, the radicand $16 - y^2$ must be non-negative:\n$$16 - y^2 \\ge 0 \\implies y^2 \\le 16 \\implies -4 \\le y \\le 4$$',
      'Step 5: Intersect with the condition $y \\ge 0$ (from step 2):\n$$0 \\le y \\le 4$$\nTherefore, the range is $R(f) = [0, 4]$.'
    ],
    finalAnswer: 'Domain: $[-4, 4]$; Range: $[0, 4]$.',
    status: 'verified',
    sourceReferences: [
      {
        name: 'Grade 11 Mathematics Solution Manual (CDC Nepal Curriculum)',
        url: 'http://lib.moecdc.gov.np/elibrary/pages/download.php?direct=1&noattach=true&ref=10062&ext=pdf&k=',
        license: 'public_curriculum',
        retrievedAt: '2026-10-23'
      }
    ]
  },
  {
    id: 'q-g11-mat-ex2_2-q04',
    chapterId: 'g11-mat-c03',
    subjectId: 'g11-sci-math',
    grade: '11',
    stream: 'science',
    type: 'numerical',
    questionText: 'If $f(x) = \\frac{2x + 1}{3x - 4}$ for $x \\ne \\frac{4}{3}$, find the inverse function $f^{-1}(x)$ and verify that $(f \\circ f^{-1})(x) = x$.',
    marks: 4,
    difficulty: 'medium',
    curriculumRef: 'Grade 11 Mathematics Manual, Exercise 2.2, Question 4',
    isModelQuestion: false,
    givenData: ['f(x) = (2x + 1) / (3x - 4), x ≠ 4/3'],
    toCalculateOrProve: 'Find inverse function f⁻¹(x) and show (f ∘ f⁻¹)(x) = x',
    relevantFormula: 'y = f(x) \\iff x = f^{-1}(y); (f \\circ f^{-1})(x) = f(f^{-1}(x)) = x',
    intermediateSteps: [
      'Step 1: Set $y = f(x)$:\n$$y = \\frac{2x + 1}{3x - 4}$$',
      'Step 2: Solve algebraically for $x$ in terms of $y$:\n$$y(3x - 4) = 2x + 1$$\n$$3xy - 4y = 2x + 1$$\n$$3xy - 2x = 4y + 1$$\n$$x(3y - 2) = 4y + 1$$\n$$x = \\frac{4y + 1}{3y - 2}$$',
      'Step 3: Replace $y$ with $x$ to write the inverse function:\n$$f^{-1}(x) = \\frac{4x + 1}{3x - 2} \\quad \\left(x \\ne \\frac{2}{3}\\right)$$',
      'Step 4: Verification of $(f \\circ f^{-1})(x)$:\n$$(f \\circ f^{-1})(x) = f\\left(f^{-1}(x)\\right) = f\\left(\\frac{4x + 1}{3x - 2}\\right)$$\n$$= \\frac{2\\left(\\frac{4x + 1}{3x - 2}\\right) + 1}{3\\left(\\frac{4x + 1}{3x - 2}\\right) - 4}$$\n$$= \\frac{\\frac{8x + 2 + (3x - 2)}{3x - 2}}{\\frac{12x + 3 - 4(3x - 2)}{3x - 2}} = \\frac{11x}{12x + 3 - 12x + 8} = \\frac{11x}{11} = x$$\nThis confirms the inverse function is exact.'
    ],
    finalAnswer: '$f^{-1}(x) = \\frac{4x + 1}{3x - 2}$ for $x \\ne \\frac{2}{3}$, and $(f \\circ f^{-1})(x) = x$ is verified.',
    status: 'verified',
    sourceReferences: [
      {
        name: 'Grade 11 Mathematics Solution Manual (CDC Nepal Curriculum)',
        url: 'http://lib.moecdc.gov.np/elibrary/pages/download.php?direct=1&noattach=true&ref=10062&ext=pdf&k=',
        license: 'public_curriculum',
        retrievedAt: '2026-10-23'
      }
    ]
  },
  {
    id: 'q-g11-mat-ex3_1-q02',
    chapterId: 'g11-mat-c03',
    subjectId: 'g11-sci-math',
    grade: '11',
    stream: 'science',
    type: 'conceptual',
    questionText: 'Analyze the curve $y = \\frac{x}{x^2 - 1}$ for symmetry, intercepts, asymptotes, and sketch its behavior.',
    marks: 5,
    difficulty: 'hard',
    curriculumRef: 'Grade 11 Mathematics Manual, Exercise 3.1, Question 2',
    isModelQuestion: false,
    givenData: ['Rational curve: y = x / (x² - 1)'],
    toCalculateOrProve: 'Find symmetry, intercepts, horizontal and vertical asymptotes, and behavior on both sides of asymptotes',
    relevantFormula: '\\text{Symmetry: } f(-x) = -f(x) \\implies \\text{origin symmetry}; \\text{Vertical asymptotes: denominator } = 0; \\text{Horizontal asymptote: } \\lim_{x\\to\\pm\\infty} f(x)',
    intermediateSteps: [
      'Step 1: Symmetry:\nReplace $x$ with $-x$:\n$$f(-x) = \\frac{-x}{(-x)^2 - 1} = -\\frac{x}{x^2 - 1} = -f(x)$$\nSince $f(-x) = -f(x)$, the function is **odd** and the curve is strictly symmetric about the origin $(0,0)$.',
      'Step 2: Intercepts:\n- y-intercept (set $x = 0$): $y = \\frac{0}{0 - 1} = 0$, so $(0,0)$ is an intercept.\n- x-intercept (set $y = 0$): $\\frac{x}{x^2 - 1} = 0 \\implies x = 0$. The origin $(0,0)$ is the unique intercept.',
      'Step 3: Vertical Asymptotes:\nSet the denominator equal to zero:\n$$x^2 - 1 = 0 \\implies x = 1 \\quad \\text{and} \\quad x = -1$$\nNear $x = 1$:\n- As $x \\to 1^+$, $y \\to +\\infty$\n- As $x \\to 1^-$, $y \\to -\\infty$\nNear $x = -1$:\n- As $x \\to -1^+$, $y \\to +\\infty$\n- As $x \\to -1^-$, $y \\to -\\infty$',
      'Step 4: Horizontal Asymptote:\nEvaluate the limit as $x \\to \\pm\\infty$:\n$$\\lim_{x \\to \\pm\\infty} \\frac{x}{x^2 - 1} = \\lim_{x \\to \\pm\\infty} \\frac{\\frac{1}{x}}{1 - \\frac{1}{x^2}} = 0$$\nTherefore, the horizontal asymptote is the line $y = 0$ (the x-axis).',
      'Step 5: Monotonicity and Sign Analysis:\nDerivative: $y\' = \\frac{(x^2 - 1)(1) - x(2x)}{(x^2 - 1)^2} = \\frac{-x^2 - 1}{(x^2 - 1)^2} = -\\frac{x^2 + 1}{(x^2 - 1)^2} < 0$ for all $x \\ne \\pm 1$.\nSince $y\' < 0$ everywhere on its domain, the function is strictly decreasing in $(-\\infty, -1)$, $(-1, 1)$, and $(1, \\infty)$.'
    ],
    finalAnswer: 'Symmetry: origin; Intercept: $(0,0)$; Vertical Asymptotes: $x = \\pm 1$; Horizontal Asymptote: $y = 0$; the function is strictly decreasing on all domain intervals.',
    status: 'verified',
    sourceReferences: [
      {
        name: 'Grade 11 Mathematics Solution Manual (CDC Nepal Curriculum)',
        url: 'http://lib.moecdc.gov.np/elibrary/pages/download.php?direct=1&noattach=true&ref=10062&ext=pdf&k=',
        license: 'public_curriculum',
        retrievedAt: '2026-10-23'
      }
    ]
  },

  // =========================================================================
  // CHAPTER 4: SEQUENCE, SERIES AND PROGRESSIONS
  // =========================================================================
  {
    id: 'q-g11-mat-ex4_1-q03',
    chapterId: 'g11-mat-c04',
    subjectId: 'g11-sci-math',
    grade: '11',
    stream: 'science',
    type: 'derivation',
    questionText: 'If $a, b, c$ are in Harmonic Progression (HP), prove that $\\frac{a}{b+c}, \\frac{b}{c+a}, \\frac{c}{a+b}$ are also in HP.',
    marks: 4,
    difficulty: 'medium',
    curriculumRef: 'Grade 11 Mathematics Manual, Exercise 4.1, Question 3(b)',
    isModelQuestion: false,
    givenData: ['a, b, c are in HP'],
    toCalculateOrProve: 'Prove a/(b+c), b/(c+a), c/(a+b) are in HP',
    relevantFormula: 'u, v, w \\text{ are in HP} \\iff \\frac{1}{u}, \\frac{1}{v}, \\frac{1}{w} \\text{ are in AP}',
    intermediateSteps: [
      'Step 1: Since $a, b, c$ are in HP, their reciprocals are in Arithmetic Progression (AP):\n$$\\frac{1}{a}, \\frac{1}{b}, \\frac{1}{c} \\in \\text{AP}$$',
      'Step 2: Multiply each term by the non-zero constant $(a + b + c)$. The terms remain in AP:\n$$\\frac{a + b + c}{a}, \\frac{a + b + c}{b}, \\frac{a + b + c}{c} \\in \\text{AP}$$',
      'Step 3: Rewrite each fraction:\n$$1 + \\frac{b + c}{a}, 1 + \\frac{c + a}{b}, 1 + \\frac{a + b}{c} \\in \\text{AP}$$',
      'Step 4: Subtract 1 from each term. The common difference is preserved, so:\n$$\\frac{b + c}{a}, \\frac{c + a}{b}, \\frac{a + b}{c} \\in \\text{AP}$$',
      'Step 5: Take the reciprocal of each term in AP to obtain a Harmonic Progression:\n$$\\frac{a}{b + c}, \\frac{b}{c + a}, \\frac{c}{a + b} \\in \\text{HP}$$\nHence proved.'
    ],
    finalAnswer: 'Proved: $\\frac{a}{b+c}, \\frac{b}{c+a}, \\frac{c}{a+b}$ are in HP.',
    status: 'verified',
    sourceReferences: [
      {
        name: 'Grade 11 Mathematics Solution Manual (CDC Nepal Curriculum)',
        url: 'http://lib.moecdc.gov.np/elibrary/pages/download.php?direct=1&noattach=true&ref=10062&ext=pdf&k=',
        license: 'public_curriculum',
        retrievedAt: '2026-10-23'
      }
    ]
  },
  {
    id: 'q-g11-mat-ex4_2-q04',
    chapterId: 'g11-mat-c04',
    subjectId: 'g11-sci-math',
    grade: '11',
    stream: 'science',
    type: 'numerical',
    questionText: 'Express the repeating decimal $0.2\\overline{36} = 0.2363636\\dots$ as a rational fraction in lowest terms using the sum of an infinite geometric series.',
    marks: 3,
    difficulty: 'easy',
    curriculumRef: 'Grade 11 Mathematics Manual, Exercise 4.2, Question 4',
    isModelQuestion: false,
    givenData: ['Repeating decimal: 0.2363636...'],
    toCalculateOrProve: 'Convert to rational fraction a/b using infinite GP sum formula',
    relevantFormula: 'S_\\infty = \\frac{a}{1 - r} \\quad \\text{for } |r| < 1',
    intermediateSteps: [
      'Step 1: Separate the non-repeating part and repeating part:\n$$0.2\\overline{36} = 0.2 + 0.036 + 0.00036 + 0.0000036 + \\dots$$\n$$= \\frac{2}{10} + \\left(\\frac{36}{1000} + \\frac{36}{100000} + \\frac{36}{10000000} + \\dots\\right)$$',
      'Step 2: Identify the infinite geometric series inside the parentheses:\nFirst term $a = \\frac{36}{1000} = \\frac{9}{250}$\nCommon ratio $r = \\frac{36/100000}{36/1000} = \\frac{1}{100} = 0.01 < 1$',
      'Step 3: Calculate the infinite sum $S_\\infty$:\n$$S_\\infty = \\frac{a}{1 - r} = \\frac{\\frac{36}{1000}}{1 - \\frac{1}{100}} = \\frac{\\frac{36}{1000}}{\\frac{99}{100}} = \\frac{36}{1000} \\times \\frac{100}{99} = \\frac{36}{990} = \\frac{4}{110} = \\frac{2}{55}$$',
      'Step 4: Add the initial non-repeating component $\\frac{2}{10} = \\frac{1}{5}$:\n$$\\text{Fraction} = \\frac{1}{5} + \\frac{2}{55} = \\frac{11}{55} + \\frac{2}{55} = \\frac{13}{55}$$',
      'Step 5: Verify: $13 \\div 55 = 0.2363636\\dots$, which matches perfectly.'
    ],
    finalAnswer: '$0.2\\overline{36} = \\frac{13}{55}$.',
    status: 'verified',
    sourceReferences: [
      {
        name: 'Grade 11 Mathematics Solution Manual (CDC Nepal Curriculum)',
        url: 'http://lib.moecdc.gov.np/elibrary/pages/download.php?direct=1&noattach=true&ref=10062&ext=pdf&k=',
        license: 'public_curriculum',
        retrievedAt: '2026-10-23'
      }
    ]
  },

  // =========================================================================
  // CHAPTER 5: MATRICES AND DETERMINANTS
  // =========================================================================
  {
    id: 'q-g11-mat-ex5_2-q03',
    chapterId: 'g11-mat-c05',
    subjectId: 'g11-sci-math',
    grade: '11',
    stream: 'science',
    type: 'derivation',
    questionText: 'Without expanding directly, prove that:\n$$\\begin{vmatrix} 1 & a & a^2 \\\\ 1 & b & b^2 \\\\ 1 & c & c^2 \\end{vmatrix} = (a - b)(b - c)(c - a)$$',
    marks: 4,
    difficulty: 'medium',
    curriculumRef: 'Grade 11 Mathematics Manual, Exercise 5.2, Question 3(a)',
    isModelQuestion: false,
    givenData: ['Determinant: | 1 a a² |; | 1 b b² |; | 1 c c² |'],
    toCalculateOrProve: 'Prove value equals (a - b)(b - c)(c - a) using row operations',
    relevantFormula: 'R_1 \\to R_1 - R_2, \\; R_2 \\to R_2 - R_3; \\text{Factoring out scalar multiples from rows}',
    intermediateSteps: [
      'Step 1: Let $\\Delta = \\begin{vmatrix} 1 & a & a^2 \\\\ 1 & b & b^2 \\\\ 1 & c & c^2 \\end{vmatrix}$.',
      'Step 2: Apply elementary row operations $R_1 \\to R_1 - R_2$ and $R_2 \\to R_2 - R_3$:\n$$\\Delta = \\begin{vmatrix} 1 - 1 & a - b & a^2 - b^2 \\\\ 1 - 1 & b - c & b^2 - c^2 \\\\ 1 & c & c^2 \\end{vmatrix} = \\begin{vmatrix} 0 & a - b & (a - b)(a + b) \\\\ 0 & b - c & (b - c)(b + c) \\\\ 1 & c & c^2 \\end{vmatrix}$$',
      'Step 3: Factor out $(a - b)$ from Row 1 and $(b - c)$ from Row 2:\n$$\\Delta = (a - b)(b - c) \\begin{vmatrix} 0 & 1 & a + b \\\\ 0 & 1 & b + c \\\\ 1 & c & c^2 \\end{vmatrix}$$',
      'Step 4: Expand along the first column $C_1$ (which contains two zeros):\n$$\\Delta = (a - b)(b - c) \\left[ 1 \\cdot \\begin{vmatrix} 1 & a + b \\\\ 1 & b + c \\end{vmatrix} \\right]$$',
      'Step 5: Evaluate the $2 \\times 2$ determinant:\n$$\\begin{vmatrix} 1 & a + b \\\\ 1 & b + c \\end{vmatrix} = (b + c) - (a + b) = b + c - a - b = c - a$$',
      'Step 6: Combine all factors:\n$$\\Delta = (a - b)(b - c)(c - a)$$\nHence proved.'
    ],
    finalAnswer: 'Proved: $\\begin{vmatrix} 1 & a & a^2 \\\\ 1 & b & b^2 \\\\ 1 & c & c^2 \\end{vmatrix} = (a - b)(b - c)(c - a)$.',
    status: 'verified',
    sourceReferences: [
      {
        name: 'Grade 11 Mathematics Solution Manual (CDC Nepal Curriculum)',
        url: 'http://lib.moecdc.gov.np/elibrary/pages/download.php?direct=1&noattach=true&ref=10062&ext=pdf&k=',
        license: 'public_curriculum',
        retrievedAt: '2026-10-23'
      }
    ]
  },
  {
    id: 'q-g11-mat-ex5_3-q05',
    chapterId: 'g11-mat-c05',
    subjectId: 'g11-sci-math',
    grade: '11',
    stream: 'science',
    type: 'numerical',
    questionText: 'Solve the following system of linear equations using the Matrix Inversion method:\n$$\\begin{aligned} x + 2y + z &= 8 \\\\ 2x - y + z &= 3 \\\\ x + y - z &= 0 \\end{aligned}$$',
    marks: 5,
    difficulty: 'hard',
    curriculumRef: 'Grade 11 Mathematics Manual, Exercise 5.3, Question 5',
    isModelQuestion: false,
    givenData: ['System of equations: x + 2y + z = 8, 2x - y + z = 3, x + y - z = 0'],
    toCalculateOrProve: 'Find x, y, z using X = A⁻¹ B',
    relevantFormula: 'A^{-1} = \\frac{1}{|A|}\\text{adj}(A); \\quad X = A^{-1}B',
    intermediateSteps: [
      'Step 1: Write in matrix form $AX = B$:\n$$A = \\begin{pmatrix} 1 & 2 & 1 \\\\ 2 & -1 & 1 \\\\ 1 & 1 & -1 \\end{pmatrix}, \\quad X = \\begin{pmatrix} x \\\\ y \\\\ z \\end{pmatrix}, \\quad B = \\begin{pmatrix} 8 \\\\ 3 \\\\ 0 \\end{pmatrix}$$',
      'Step 2: Evaluate the determinant $|A|$:\n$$|A| = 1((-1)(-1) - (1)(1)) - 2((2)(-1) - (1)(1)) + 1((2)(1) - (-1)(1))$$\n$$= 1(1 - 1) - 2(-2 - 1) + 1(2 + 1) = 0 - 2(-3) + 1(3) = 6 + 3 = 9 \\ne 0$$\nSince $|A| \\ne 0$, $A^{-1}$ exists and the system has a unique solution.',
      'Step 3: Find the matrix of cofactors $C_{ij}$ of $A$:\n- $C_{11} = + (1 - 1) = 0$\n- $C_{12} = - (-2 - 1) = 3$\n- $C_{13} = + (2 - (-1)) = 3$\n- $C_{21} = - (-2 - 1) = 3$\n- $C_{22} = + (-1 - 1) = -2$\n- $C_{23} = - (1 - 2) = 1$\n- $C_{31} = + (2 - (-1)) = 3$\n- $C_{32} = - (1 - 2) = 1$\n- $C_{33} = + (-1 - 4) = -5$',
      'Step 4: Transpose the cofactor matrix to obtain $\\text{adj}(A)$:\n$$\\text{adj}(A) = \\begin{pmatrix} 0 & 3 & 3 \\\\ 3 & -2 & 1 \\\\ 3 & 1 & -5 \\end{pmatrix}$$',
      'Step 5: Compute $X = A^{-1}B = \\frac{1}{9}\\text{adj}(A) B$:\n$$X = \\frac{1}{9} \\begin{pmatrix} 0 & 3 & 3 \\\\ 3 & -2 & 1 \\\\ 3 & 1 & -5 \\end{pmatrix} \\begin{pmatrix} 8 \\\\ 3 \\\\ 0 \\end{pmatrix} = \\frac{1}{9} \\begin{pmatrix} 0(8) + 3(3) + 3(0) \\\\ 3(8) - 2(3) + 1(0) \\\\ 3(8) + 1(3) - 5(0) \\end{pmatrix} = \\frac{1}{9} \\begin{pmatrix} 9 \\\\ 18 \\\\ 27 \\end{pmatrix} = \\begin{pmatrix} 1 \\\\ 2 \\\\ 3 \\end{pmatrix}$$',
      'Step 6: Check: $1 + 2(2) + 3 = 8$ (matches equation 1); $2(1) - 2 + 3 = 3$ (matches equation 2); $1 + 2 - 3 = 0$ (matches equation 3).'
    ],
    finalAnswer: '$x = 1, \\quad y = 2, \\quad z = 3$.',
    status: 'verified',
    sourceReferences: [
      {
        name: 'Grade 11 Mathematics Solution Manual (CDC Nepal Curriculum)',
        url: 'http://lib.moecdc.gov.np/elibrary/pages/download.php?direct=1&noattach=true&ref=10062&ext=pdf&k=',
        license: 'public_curriculum',
        retrievedAt: '2026-10-23'
      }
    ]
  },

  // =========================================================================
  // CHAPTER 6: QUADRATIC EQUATIONS AND POLYNOMIALS
  // =========================================================================
  {
    id: 'q-g11-mat-ex6_2-q06',
    chapterId: 'g11-mat-c06',
    subjectId: 'g11-sci-math',
    grade: '11',
    stream: 'science',
    type: 'numerical',
    questionText: 'If $\\alpha$ and $\\beta$ are the roots of the quadratic equation $ax^2 + bx + c = 0$, construct a quadratic equation whose roots are $\\frac{\\alpha}{\\beta}$ and $\\frac{\\beta}{\\alpha}$.',
    marks: 4,
    difficulty: 'medium',
    curriculumRef: 'Grade 11 Mathematics Manual, Exercise 6.2, Question 6',
    isModelQuestion: false,
    givenData: ['Roots of ax² + bx + c = 0 are α and β'],
    toCalculateOrProve: 'Form quadratic equation with roots α/β and β/α',
    relevantFormula: 'x^2 - (S)x + P = 0, \\text{ where } S = \\text{sum of roots}, P = \\text{product of roots}; \\alpha + \\beta = -b/a, \\alpha\\beta = c/a',
    intermediateSteps: [
      'Step 1: Using Vieta\'s relations for the original equation $ax^2 + bx + c = 0$:\n$$\\alpha + \\beta = -\\frac{b}{a}, \\quad \\alpha\\beta = \\frac{c}{a}$$',
      'Step 2: Find the sum of the new roots $S$:\n$$S = \\frac{\\alpha}{\\beta} + \\frac{\\beta}{\\alpha} = \\frac{\\alpha^2 + \\beta^2}{\\alpha\\beta} = \\frac{(\\alpha + \\beta)^2 - 2\\alpha\\beta}{\\alpha\\beta}$$',
      'Step 3: Substitute the Vieta relations into $S$:\n$$S = \\frac{\\left(-\\frac{b}{a}\\right)^2 - 2\\left(\\frac{c}{a}\\right)}{\\frac{c}{a}} = \\frac{\\frac{b^2}{a^2} - \\frac{2c}{a}}{\\frac{c}{a}} = \\frac{\\frac{b^2 - 2ac}{a^2}}{\\frac{c}{a}} = \\frac{b^2 - 2ac}{ac}$$',
      'Step 4: Find the product of the new roots $P$:\n$$P = \\left(\\frac{\\alpha}{\\beta}\\right) \\left(\\frac{\\beta}{\\alpha}\\right) = 1$$',
      'Step 5: Write the new quadratic equation $x^2 - Sx + P = 0$:\n$$x^2 - \\left(\\frac{b^2 - 2ac}{ac}\\right)x + 1 = 0$$\nMultiply through by $ac$:\n$$ac x^2 - (b^2 - 2ac)x + ac = 0$$'
    ],
    finalAnswer: '$ac x^2 - (b^2 - 2ac)x + ac = 0$.',
    status: 'verified',
    sourceReferences: [
      {
        name: 'Grade 11 Mathematics Solution Manual (CDC Nepal Curriculum)',
        url: 'http://lib.moecdc.gov.np/elibrary/pages/download.php?direct=1&noattach=true&ref=10062&ext=pdf&k=',
        license: 'public_curriculum',
        retrievedAt: '2026-10-23'
      }
    ]
  },
  {
    id: 'q-g11-mat-ex6_3-q03',
    chapterId: 'g11-mat-c06',
    subjectId: 'g11-sci-math',
    grade: '11',
    stream: 'science',
    type: 'derivation',
    questionText: 'Find the condition that the quadratic equations $a_1 x^2 + b_1 x + c_1 = 0$ and $a_2 x^2 + b_2 x + c_2 = 0$ have a common root.',
    marks: 4,
    difficulty: 'hard',
    curriculumRef: 'Grade 11 Mathematics Manual, Exercise 6.3, Question 3',
    isModelQuestion: false,
    givenData: ['Equations: a₁x² + b₁x + c₁ = 0 and a₂x² + b₂x + c₂ = 0 have common root α'],
    toCalculateOrProve: 'Derive algebraic condition for one common root',
    relevantFormula: '\\text{Cross-multiplication rule: } \\frac{\\alpha^2}{b_1c_2 - b_2c_1} = \\frac{\\alpha}{c_1a_2 - c_2a_1} = \\frac{1}{a_1b_2 - a_2b_1}',
    intermediateSteps: [
      'Step 1: Let $\\alpha$ be the common root of both equations. Then:\n$$a_1 \\alpha^2 + b_1 \\alpha + c_1 = 0 \\quad \\text{--- (1)}$$\n$$a_2 \\alpha^2 + b_2 \\alpha + c_2 = 0 \\quad \\text{--- (2)}$$',
      'Step 2: Apply the method of cross-multiplication treating $\\alpha^2$, $\\alpha$, and $1$ as variables:\n$$\\frac{\\alpha^2}{b_1 c_2 - b_2 c_1} = \\frac{\\alpha}{c_1 a_2 - c_2 a_1} = \\frac{1}{a_1 b_2 - a_2 b_1}$$',
      'Step 3: From the first and second ratios:\n$$\\alpha = \\frac{\\alpha^2}{\\alpha} = \\frac{b_1 c_2 - b_2 c_1}{c_1 a_2 - c_2 a_1} \\quad \\text{--- (3)}$$',
      'Step 4: From the second and third ratios:\n$$\\alpha = \\frac{c_1 a_2 - c_2 a_1}{a_1 b_2 - a_2 b_1} \\quad \\text{--- (4)}$$',
      'Step 5: Equate expressions (3) and (4) for $\\alpha$:\n$$\\frac{b_1 c_2 - b_2 c_1}{c_1 a_2 - c_2 a_1} = \\frac{c_1 a_2 - c_2 a_1}{a_1 b_2 - a_2 b_1}$$\nCross-multiplying yields:\n$$(c_1 a_2 - c_2 a_1)^2 = (a_1 b_2 - a_2 b_1)(b_1 c_2 - b_2 c_1)$$',
      'Step 6: This is the necessary and sufficient condition for the two quadratic equations to have a single common root.'
    ],
    finalAnswer: '$(c_1 a_2 - c_2 a_1)^2 = (a_1 b_2 - a_2 b_1)(b_1 c_2 - b_2 c_1)$.',
    status: 'verified',
    sourceReferences: [
      {
        name: 'Grade 11 Mathematics Solution Manual (CDC Nepal Curriculum)',
        url: 'http://lib.moecdc.gov.np/elibrary/pages/download.php?direct=1&noattach=true&ref=10062&ext=pdf&k=',
        license: 'public_curriculum',
        retrievedAt: '2026-10-23'
      }
    ]
  },

  // =========================================================================
  // CHAPTER 7: COMPLEX NUMBERS
  // =========================================================================
  {
    id: 'q-g11-mat-ex7_2-q03',
    chapterId: 'g11-mat-c07',
    subjectId: 'g11-sci-math',
    grade: '11',
    stream: 'science',
    type: 'numerical',
    questionText: 'Find the square roots of the complex number $z = 3 + 4i$.',
    marks: 4,
    difficulty: 'medium',
    curriculumRef: 'Grade 11 Mathematics Manual, Exercise 7.2, Question 3(a)',
    isModelQuestion: false,
    givenData: ['Complex number: z = 3 + 4i'],
    toCalculateOrProve: 'Find all complex numbers x + iy such that (x + iy)² = 3 + 4i',
    relevantFormula: '(x + iy)^2 = (x^2 - y^2) + 2xy i; \\quad x^2 + y^2 = |z| = \\sqrt{a^2 + b^2}',
    intermediateSteps: [
      'Step 1: Let $\\sqrt{3 + 4i} = x + iy$, where $x, y \\in \\mathbb{R}$.',
      'Step 2: Squaring both sides:\n$$3 + 4i = (x + iy)^2 = (x^2 - y^2) + 2xy i$$',
      'Step 3: Equating real and imaginary parts:\n$$x^2 - y^2 = 3 \\quad \\text{--- (1)}$$\n$$2xy = 4 \\implies xy = 2 \\quad \\text{--- (2)}$$',
      'Step 4: Use the identity $(x^2 + y^2)^2 = (x^2 - y^2)^2 + (2xy)^2$:\n$$(x^2 + y^2)^2 = 3^2 + 4^2 = 9 + 16 = 25$$\nSince $x^2 + y^2 \\ge 0$ for all real $x, y$:\n$$x^2 + y^2 = 5 \\quad \\text{--- (3)}$$',
      'Step 5: Solve equations (1) and (3):\nAdd (1) and (3): $2x^2 = 8 \\implies x^2 = 4 \\implies x = \\pm 2$.\nSubtract (1) from (3): $2y^2 = 2 \\implies y^2 = 1 \\implies y = \\pm 1$.',
      'Step 6: Determine signs using equation (2) ($xy = 2 > 0$):\nSince the product $xy$ is positive, $x$ and $y$ must have the same sign:\n- When $x = 2$, $y = 1 \\implies z_1 = 2 + i$\n- When $x = -2$, $y = -1 \\implies z_2 = -(2 + i)$'
    ],
    finalAnswer: '$\\sqrt{3 + 4i} = \\pm (2 + i)$.',
    status: 'verified',
    sourceReferences: [
      {
        name: 'Grade 11 Mathematics Solution Manual (CDC Nepal Curriculum)',
        url: 'http://lib.moecdc.gov.np/elibrary/pages/download.php?direct=1&noattach=true&ref=10062&ext=pdf&k=',
        license: 'public_curriculum',
        retrievedAt: '2026-10-23'
      }
    ]
  },
  {
    id: 'q-g11-mat-ex7_2-q08',
    chapterId: 'g11-mat-c07',
    subjectId: 'g11-sci-math',
    grade: '11',
    stream: 'science',
    type: 'numerical',
    questionText: 'Express the complex number $z = 1 + i\\sqrt{3}$ in polar form $r(\\cos\\theta + i\\sin\\theta)$ and find its principal argument.',
    marks: 3,
    difficulty: 'easy',
    curriculumRef: 'Grade 11 Mathematics Manual, Exercise 7.2, Question 8',
    isModelQuestion: false,
    givenData: ['Complex number: z = 1 + i√3 (x = 1, y = √3)'],
    toCalculateOrProve: 'Find modulus r, principal argument θ ∈ (-π, π], and polar representation',
    relevantFormula: 'r = |z| = \\sqrt{x^2 + y^2}; \\quad \\theta = \\arctan(y/x) \\text{ in first quadrant}',
    intermediateSteps: [
      'Step 1: Identify real and imaginary components: $x = 1 > 0$ and $y = \\sqrt{3} > 0$. Point $(1, \\sqrt{3})$ lies in the **first quadrant**.',
      'Step 2: Calculate the modulus $r$:\n$$r = |z| = \\sqrt{x^2 + y^2} = \\sqrt{1^2 + (\\sqrt{3})^2} = \\sqrt{1 + 3} = \\sqrt{4} = 2$$',
      'Step 3: Determine the principal argument $\\theta$:\n$$\\tan\\theta = \\frac{y}{x} = \\frac{\\sqrt{3}}{1} = \\sqrt{3}$$\nSince $z$ is in Quadrant I, $\\theta = \\frac{\\pi}{3}$ radians (or $60^\\circ$).',
      'Step 4: Formulate the polar form:\n$$z = r(\\cos\\theta + i\\sin\\theta) = 2\\left(\\cos\\frac{\\pi}{3} + i\\sin\\frac{\\pi}{3}\\right)$$',
      'Step 5: Euler\'s exponential notation: $z = 2e^{i\\pi/3}$.'
    ],
    finalAnswer: '$z = 2\\left(\\cos\\frac{\\pi}{3} + i\\sin\\frac{\\pi}{3}\\right)$ with modulus $r = 2$ and principal argument $\\theta = \\frac{\\pi}{3}$.',
    status: 'verified',
    sourceReferences: [
      {
        name: 'Grade 11 Mathematics Solution Manual (CDC Nepal Curriculum)',
        url: 'http://lib.moecdc.gov.np/elibrary/pages/download.php?direct=1&noattach=true&ref=10062&ext=pdf&k=',
        license: 'public_curriculum',
        retrievedAt: '2026-10-23'
      }
    ]
  }
];
