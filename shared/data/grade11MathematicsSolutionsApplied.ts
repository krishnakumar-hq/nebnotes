import { SolvedQuestion } from '../types';
import { MATH_CHAPTER19_ALL_SOLVED_QUESTIONS } from './grade11MathChapter19Learning';
import { MATH_CHAPTER20_ALL_SOLVED_QUESTIONS } from './grade11MathChapter20Learning';

/**
 * Grade 11 Mathematics Solution Manual — Applied Mathematics, Statistics & Mechanics (COMPLETE CURRICULUM IMPORT)
 * Covers Chapters 13, 14, 19, 20, 21, 22:
 * - Chapter 13: Measures of Dispersion (Exercises 13.1, 13.2)
 * - Chapter 14: Probability (Exercise 14.1)
 * - Chapter 19: Numerical Computation — Root Finding (Exercises 19.1, 19.2)
 * - Chapter 20: Numerical Integration — Trapezoidal & Simpson's (Exercises 20.1, 20.2)
 * - Chapter 21: Statics — Coplanar Forces & Equilibrium (Exercises 21.1, 21.2)
 * - Chapter 22: Dynamics — Rectilinear, Gravity & Projectiles (Exercises 22.1, 22.2, 22.3)
 *
 * All questions are strictly extracted from "A Complete Manual to BASIC MATHEMATICS GRADE XI",
 * with AI-verified, step-by-step intermediate calculations and textbook-quality KaTeX.
 */
export const GRADE11_MATH_SOLUTIONS_APPLIED: SolvedQuestion[] = [
// =========================================================================
  // CHAPTER 12: STATISTICS AND PROBABILITY
  // =========================================================================
  {
    id: 'q-g11-mat-ex13_1-q04',
    chapterId: 'g11-mat-c12',
    subjectId: 'g11-sci-math',
    grade: '11',
    stream: 'science',
    type: 'numerical',
    questionText: 'The following table gives the scores of two groups of students, Group A and Group B. Which group shows greater consistency in performance?\n\n- Group A: Mean $\\bar{x}_A = 65$, Standard Deviation $\\sigma_A = 13$\n- Group B: Mean $\\bar{x}_B = 72$, Standard Deviation $\\sigma_B = 18$',
    marks: 4,
    difficulty: 'easy',
    curriculumRef: 'Grade 11 Mathematics Manual, Exercise 13.1, Question 4',
    exerciseNumber: "13.1",
    exerciseId: "ex13_1",
    topicTitle: "Measures of Dispersion (Range & QD)",
    questionNumber: "4",
    isModelQuestion: false,
    givenData: ['Group A: x̄_A = 65, σ_A = 13', 'Group B: x̄_B = 72, σ_B = 18'],
    toCalculateOrProve: 'Calculate Coefficient of Variation (CV) for both groups and conclude which is more consistent',
    relevantFormula: 'CV = \\frac{\\sigma}{\\bar{x}} \\times 100\\%; \\quad \\text{Lower } CV \\implies \\text{greater consistency / stability}',
    intermediateSteps: [
      'Step 1: Understand consistency criterion: The group with the **lower Coefficient of Variation (CV)** has less relative variability and is therefore considered more consistent (more uniform).',
      'Step 2: Calculate $CV$ for Group A:\n$$CV_A = \\frac{\\sigma_A}{\\bar{x}_A} \\times 100\\% = \\frac{13}{65} \\times 100\\% = \\frac{1}{5} \\times 100\\% = 20\\%$$',
      'Step 3: Calculate $CV$ for Group B:\n$$CV_B = \\frac{\\sigma_B}{\\bar{x}_B} \\times 100\\% = \\frac{18}{72} \\times 100\\% = \\frac{1}{4} \\times 100\\% = 25\\%$$',
      'Step 4: Compare coefficients of variation:\n$$CV_A (20\\%) < CV_B (25\\%)$$',
      'Step 5: Conclusion: Since Group A has a smaller coefficient of variation than Group B, Group A exhibits greater consistency and homogeneity in scores.'
    ],
    finalAnswer: '$CV_A = 20\\%$, $CV_B = 25\\%$. **Group A** shows greater consistency.',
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
    id: 'q-g11-mat-ex13_2-q06',
    chapterId: 'g11-mat-c12',
    subjectId: 'g11-sci-math',
    grade: '11',
    stream: 'science',
    type: 'numerical',
    questionText: 'For a moderately skewed frequency distribution, the mean is $45$, median is $48$, and standard deviation is $15$. Calculate Karl Pearson\'s coefficient of skewness ($S_k$) and state the nature of the skewness.',
    marks: 3,
    difficulty: 'easy',
    curriculumRef: 'Grade 11 Mathematics Manual, Exercise 13.2, Question 6',
    exerciseNumber: "13.2",
    exerciseId: "ex13_2",
    topicTitle: "Standard Deviation & Coefficient of Variation",
    questionNumber: "6",
    isModelQuestion: false,
    givenData: ['Mean x̄ = 45', 'Median Md = 48', 'Standard Deviation σ = 15'],
    toCalculateOrProve: 'Compute Karl Pearson\'s Sk and determine direction of skewness',
    relevantFormula: 'S_k = \\frac{3(\\bar{x} - M_d)}{\\sigma}',
    intermediateSteps: [
      'Step 1: Since mode is not directly given, use Karl Pearson\'s empirical formula based on median:\n$$S_k = \\frac{3(\\bar{x} - M_d)}{\\sigma}$$',
      'Step 2: Substitute the given values:\n$$S_k = \\frac{3(45 - 48)}{15} = \\frac{3(-3)}{15} = \\frac{-9}{15} = -0.6$$',
      'Step 3: Interpretation:\nSince $S_k = -0.6 < 0$, the distribution is **negatively skewed** (skewed to the left), meaning the longer tail of the frequency curve extends towards smaller values, and $\\text{Mean} < \\text{Median} < \\text{Mode}$.'
    ],
    finalAnswer: '$S_k = -0.6$; the distribution is **negatively skewed** (left-skewed).',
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
    id: 'q-g11-mat-ex14_1-q07',
    chapterId: 'g11-mat-c12',
    subjectId: 'g11-sci-math',
    grade: '11',
    stream: 'science',
    type: 'numerical',
    questionText: 'A problem in mathematics is given to three students $A, B$, and $C$, whose chances of solving it independently are $\\frac{1}{2}, \\frac{1}{3}$, and $\\frac{1}{4}$ respectively. Find the probability that the problem is solved.',
    marks: 4,
    difficulty: 'medium',
    curriculumRef: 'Grade 11 Mathematics Manual, Exercise 14.1, Question 7',
    exerciseNumber: "14.1",
    exerciseId: "ex14_1",
    topicTitle: "Probability & Independent Events",
    questionNumber: "7",
    isModelQuestion: false,
    givenData: ['P(A) = 1/2, P(B) = 1/3, P(C) = 1/4', 'Events A, B, C are mutually independent'],
    toCalculateOrProve: 'Calculate P(problem is solved) = 1 - P(none solves)',
    relevantFormula: 'P(\\text{At least one}) = 1 - P(\\bar{A} \\cap \\bar{B} \\cap \\bar{C}) = 1 - P(\\bar{A})P(\\bar{B})P(\\bar{C})',
    intermediateSteps: [
      'Step 1: Determine the probabilities of each student failing to solve the problem:\n$$P(\\bar{A}) = 1 - P(A) = 1 - \\frac{1}{2} = \\frac{1}{2}$$\n$$P(\\bar{B}) = 1 - P(B) = 1 - \\frac{1}{3} = \\frac{2}{3}$$\n$$P(\\bar{C}) = 1 - P(C) = 1 - \\frac{1}{4} = \\frac{3}{4}$$',
      'Step 2: Since the events are mutually independent, the probability that *none* of them solves the problem is:\n$$P(\\text{None solves}) = P(\\bar{A} \\cap \\bar{B} \\cap \\bar{C}) = P(\\bar{A}) \\times P(\\bar{B}) \\times P(\\bar{C})$$\n$$= \\frac{1}{2} \\times \\frac{2}{3} \\times \\frac{3}{4} = \\frac{6}{24} = \\frac{1}{4}$$',
      'Step 3: The problem is solved if at least one student solves it:\n$$P(\\text{Problem is solved}) = 1 - P(\\text{None solves}) = 1 - \\frac{1}{4} = \\frac{3}{4}$$'
    ],
    finalAnswer: 'Probability that the problem is solved is $P = \\frac{3}{4}$ (or $0.75$).',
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
  // CHAPTER 16: COMPUTATIONAL METHODS (NUMERICAL ANALYSIS)
  // =========================================================================
  {
    id: 'q-g11-mat-ex19_1-q02',
    chapterId: 'g11-mat-c16',
    subjectId: 'g11-sci-math',
    grade: '11',
    stream: 'science',
    type: 'numerical',
    questionText: 'Find a real root of the equation $f(x) = x^3 - 4x - 9 = 0$ lying in the interval $[2, 3]$ using three iterations of the Bisection Method.',
    marks: 4,
    difficulty: 'medium',
    curriculumRef: 'Grade 11 Mathematics Manual, Exercise 19.1, Question 2',
    exerciseNumber: "19.1",
    exerciseId: "ex19_1",
    topicTitle: "Bisection Method",
    questionNumber: "2",
    isModelQuestion: false,
    givenData: ['Equation: f(x) = x³ - 4x - 9 = 0', 'Interval: [2, 3]'],
    toCalculateOrProve: 'Perform 3 bisection iterations and find approximate root c₃',
    relevantFormula: 'c_n = \\frac{a_n + b_n}{2}; \\quad \\text{if } f(a)f(c) < 0, \\text{ root in } [a, c], \\text{ else in } [c, b]',
    intermediateSteps: [
      'Step 1: Check initial interval $[a_1, b_1] = [2, 3]$:\n$$f(2) = 2^3 - 4(2) - 9 = 8 - 8 - 9 = -9 < 0$$\n$$f(3) = 3^3 - 4(3) - 9 = 27 - 12 - 9 = +6 > 0$$\nSince $f(2)f(3) < 0$, a real root lies in $[2, 3]$ by the Intermediate Value Theorem.',
      'Step 2: Iteration 1:\nMidpoint $c_1 = \\frac{2 + 3}{2} = 2.5$\n$$f(2.5) = (2.5)^3 - 4(2.5) - 9 = 15.625 - 10 - 9 = -3.375 < 0$$\nSince $f(2.5) < 0$ and $f(3) > 0$, new interval is $[a_2, b_2] = [2.5, 3]$.',
      'Step 3: Iteration 2:\nMidpoint $c_2 = \\frac{2.5 + 3}{2} = 2.75$\n$$f(2.75) = (2.75)^3 - 4(2.75) - 9 = 20.796875 - 11 - 9 = +0.7969 > 0$$\nSince $f(2.5) < 0$ and $f(2.75) > 0$, new interval is $[a_3, b_3] = [2.5, 2.75]$.',
      'Step 4: Iteration 3:\nMidpoint $c_3 = \\frac{2.5 + 2.75}{2} = \\frac{5.25}{2} = 2.625$\n$$f(2.625) = (2.625)^3 - 4(2.625) - 9 = 18.0879 - 10.5 - 9 = -1.4121 < 0$$\nSince $f(2.625) < 0$ and $f(2.75) > 0$, root lies in $[2.625, 2.75]$.'
    ],
    finalAnswer: 'After three bisection iterations, the approximate root is $x \\approx 2.625$ (lying in $[2.625, 2.75]$).',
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
    id: 'q-g11-mat-ex19_2-q03',
    chapterId: 'g11-mat-c16',
    subjectId: 'g11-sci-math',
    grade: '11',
    stream: 'science',
    type: 'numerical',
    questionText: 'Using the Newton-Raphson method, find the positive real root of $x^3 - 2x - 5 = 0$ correct to three decimal places, taking initial guess $x_0 = 2$.',
    marks: 4,
    difficulty: 'medium',
    curriculumRef: 'Grade 11 Mathematics Manual, Exercise 19.2, Question 3',
    exerciseNumber: "19.2",
    exerciseId: "ex19_2",
    topicTitle: "Newton-Raphson Method",
    questionNumber: "3",
    isModelQuestion: false,
    givenData: ['f(x) = x³ - 2x - 5 = 0', 'Initial guess: x₀ = 2'],
    toCalculateOrProve: 'Compute iterations x_{n+1} = x_n - f(x_n)/f\'(x_n) to 3 decimal places',
    relevantFormula: 'x_{n+1} = x_n - \\frac{f(x_n)}{f\'(x_n)}; \\quad f\'(x) = 3x^2 - 2',
    intermediateSteps: [
      'Step 1: Set up the iteration formula:\n$$f(x) = x^3 - 2x - 5, \\quad f\'(x) = 3x^2 - 2$$\n$$x_{n+1} = x_n - \\frac{x_n^3 - 2x_n - 5}{3x_n^2 - 2} = \\frac{x_n(3x_n^2 - 2) - (x_n^3 - 2x_n - 5)}{3x_n^2 - 2} = \\frac{2x_n^3 + 5}{3x_n^2 - 2}$$',
      'Step 2: Iteration 1 ($x_0 = 2$):\n$$f(2) = 2^3 - 2(2) - 5 = 8 - 4 - 5 = -1$$\n$$f\'(2) = 3(2)^2 - 2 = 12 - 2 = 10$$\n$$x_1 = 2 - \\frac{-1}{10} = 2 + 0.1 = 2.1000$$',
      'Step 3: Iteration 2 ($x_1 = 2.1$):\n$$f(2.1) = (2.1)^3 - 2(2.1) - 5 = 9.261 - 4.2 - 5 = 0.061$$\n$$f\'(2.1) = 3(2.1)^2 - 2 = 3(4.41) - 2 = 13.23 - 2 = 11.23$$\n$$x_2 = 2.1 - \\frac{0.061}{11.23} = 2.1 - 0.005432 = 2.094568 \\approx 2.0946$$',
      'Step 4: Iteration 3 ($x_2 = 2.094568$):\n$$f(2.094568) = (2.094568)^3 - 2(2.094568) - 5 = 9.189154 - 4.189136 - 5 = 0.000018$$\n$$f\'(2.094568) = 3(2.094568)^2 - 2 \\approx 11.162$$\n$$x_3 = 2.094568 - \\frac{0.000018}{11.162} = 2.094551 \\approx 2.095$$',
      'Step 5: Since $x_2$ and $x_3$ agree to three decimal places ($2.095$), convergence is achieved.'
    ],
    finalAnswer: 'The positive root is $x \\approx 2.095$ (correct to 3 decimal places).',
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
    id: 'q-g11-mat-ex20_1-q03',
    chapterId: 'g11-mat-c16',
    subjectId: 'g11-sci-math',
    grade: '11',
    stream: 'science',
    type: 'numerical',
    questionText: 'Evaluate the integral $\\int_1^5 \\frac{1}{x} \\, dx$ using the Trapezoidal Rule with $n = 4$ subintervals, and compare the result with the analytical value $\\ln 5$.',
    marks: 4,
    difficulty: 'medium',
    curriculumRef: 'Grade 11 Mathematics Manual, Exercise 20.1, Question 3',
    exerciseNumber: "20.1",
    exerciseId: "ex20_1",
    topicTitle: "Trapezoidal Rule for Numerical Integration",
    questionNumber: "3",
    isModelQuestion: false,
    givenData: ['Integral: ∫₁⁵ (1/x) dx', 'Number of subintervals n = 4, interval [1, 5]'],
    toCalculateOrProve: 'Compute numerical approximation using Trapezoidal Rule and compare with ln 5',
    relevantFormula: 'h = \\frac{b - a}{n}; \\quad \\int_a^b f(x)\\,dx \\approx \\frac{h}{2} [y_0 + y_n + 2(y_1 + y_2 + \\dots + y_{n-1})]',
    intermediateSteps: [
      'Step 1: Step size $h = \\frac{b - a}{n} = \\frac{5 - 1}{4} = \\frac{4}{4} = 1$.',
      'Step 2: Table of ordinates for $x_i = 1, 2, 3, 4, 5$ and $y_i = \\frac{1}{x_i}$:\n- $x_0 = 1 \\implies y_0 = \\frac{1}{1} = 1.0000$\n- $x_1 = 2 \\implies y_1 = \\frac{1}{2} = 0.5000$\n- $x_2 = 3 \\implies y_2 = \\frac{1}{3} \\approx 0.3333$\n- $x_3 = 4 \\implies y_3 = \\frac{1}{4} = 0.2500$\n- $x_4 = 5 \\implies y_4 = \\frac{1}{5} = 0.2000$',
      'Step 3: Apply the Trapezoidal Rule:\n$$I_{\\text{trap}} = \\frac{h}{2} [y_0 + y_4 + 2(y_1 + y_2 + y_3)]$$\n$$= \\frac{1}{2} [1.0000 + 0.2000 + 2(0.5000 + 0.3333 + 0.2500)]$$\n$$= \\frac{1}{2} [1.2000 + 2(1.0833)] = \\frac{1}{2} [1.2000 + 2.1666] = \\frac{1}{2} [3.3666] = 1.6833$$',
      'Step 4: Analytical exact value:\n$$I_{\\text{exact}} = [\\ln x]_1^5 = \\ln 5 - \\ln 1 = \\ln 5 \\approx 1.6094$$',
      'Step 5: Absolute error: $|1.6833 - 1.6094| = 0.0739$. The trapezoidal approximation slightly overestimates because $y = 1/x$ is concave upward ($f\'\'(x) = 2/x^3 > 0$).'
    ],
    finalAnswer: 'Trapezoidal approximation $I \\approx 1.6833$ (Exact $\\ln 5 \\approx 1.6094$; error $\\approx 0.0739$).',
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
  // CHAPTER 17: MECHANICS — STATICS
  // =========================================================================
  {
    id: 'q-g11-mat-ex21_1-q05',
    chapterId: 'g11-mat-c17',
    subjectId: 'g11-sci-math',
    grade: '11',
    stream: 'science',
    type: 'derivation',
    questionText: 'Two forces $P$ and $Q$ act at an angle $\\alpha$ and their resultant is $R$. If $Q$ is doubled, the new resultant is perpendicular to $P$. Prove that $Q = R$.',
    marks: 4,
    difficulty: 'hard',
    curriculumRef: 'Grade 11 Mathematics Manual, Exercise 21.1, Question 5',
    exerciseNumber: "21.1",
    exerciseId: "ex21_1",
    topicTitle: "Composition & Resolution of Forces",
    questionNumber: "5",
    isModelQuestion: false,
    givenData: ['Initial forces P, Q at angle α with resultant R: R² = P² + Q² + 2PQ cos α', 'When Q becomes 2Q, new resultant R\' is perpendicular to P (θ = 90°)'],
    toCalculateOrProve: 'Prove that Q = R',
    relevantFormula: '\\tan\\theta = \\frac{Q\'\\sin\\alpha}{P + Q\'\\cos\\alpha}; \\quad \\theta = 90^\\circ \\implies P + Q\'\\cos\\alpha = 0',
    intermediateSteps: [
      'Step 1: Formula for direction of resultant of two forces $P$ and $Q\'$ acting at angle $\\alpha$:\n$$\\tan\\theta = \\frac{Q\'\\sin\\alpha}{P + Q\'\\cos\\alpha}$$',
      'Step 2: Here $Q\' = 2Q$, and the new resultant is perpendicular to $P$, so $\\theta = 90^\\circ$:\n$$\\tan 90^\\circ = \\infty \\implies P + 2Q\\cos\\alpha = 0$$\n$$2Q\\cos\\alpha = -P \\implies \\cos\\alpha = -\\frac{P}{2Q} \\quad \\text{--- (1)}$$',
      'Step 3: Substitute $\\cos\\alpha = -\\frac{P}{2Q}$ into the initial resultant magnitude formula $R^2 = P^2 + Q^2 + 2PQ\\cos\\alpha$:\n$$R^2 = P^2 + Q^2 + 2PQ\\left(-\\frac{P}{2Q}\\right)$$\n$$R^2 = P^2 + Q^2 - P^2$$\n$$R^2 = Q^2$$',
      'Step 4: Taking the positive square root (since magnitudes are positive):\n$$R = Q \\quad \\text{or} \\quad Q = R$$\nHence proved.'
    ],
    finalAnswer: 'Proved: $Q = R$.',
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
    id: 'q-g11-mat-ex21_2-q03',
    chapterId: 'g11-mat-c17',
    subjectId: 'g11-sci-math',
    grade: '11',
    stream: 'science',
    type: 'numerical',
    questionText: 'A weight of $20\\text{ N}$ is suspended by two strings $OA$ and $OB$ of lengths $3\\text{ m}$ and $4\\text{ m}$ respectively from two points $A$ and $B$ on the same horizontal line, with $AB = 5\\text{ m}$. Find the tensions $T_1$ and $T_2$ in the two strings.',
    marks: 4,
    difficulty: 'medium',
    curriculumRef: 'Grade 11 Mathematics Manual, Exercise 21.2, Question 3',
    exerciseNumber: "21.2",
    exerciseId: "ex21_2",
    topicTitle: "Lami's Theorem & Static Equilibrium",
    questionNumber: "3",
    isModelQuestion: false,
    givenData: ['OA = 3 m, OB = 4 m, AB = 5 m', 'Suspended weight W = 20 N'],
    toCalculateOrProve: 'Find tensions T₁ (in OA) and T₂ (in OB) using equilibrium conditions or Lami\'s theorem',
    relevantFormula: '\\text{Pythagoras: } 3^2 + 4^2 = 5^2 \\implies \\angle AOB = 90^\\circ; \\quad \\frac{T_1}{\\sin\\beta} = \\frac{T_2}{\\sin\\alpha} = \\frac{W}{\\sin\\gamma}',
    intermediateSteps: [
      'Step 1: Check triangle geometry $\\triangle OAB$:\n$OA^2 + OB^2 = 3^2 + 4^2 = 9 + 16 = 25 = AB^2 = 5^2$.\nBy the converse of Pythagoras theorem, $\\triangle OAB$ is a right-angled triangle with $\\angle AOB = 90^\\circ$.',
      'Step 2: Let $\\angle OAB = \\alpha$ and $\\angle OBA = \\beta$. Then $\\alpha + \\beta = 90^\\circ$.\n$$\\cos\\alpha = \\frac{OA}{AB} = \\frac{3}{5}, \\quad \\sin\\alpha = \\frac{OB}{AB} = \\frac{4}{5}$$\n$$\\cos\\beta = \\frac{OB}{AB} = \\frac{4}{5}, \\quad \\sin\\beta = \\frac{OA}{AB} = \\frac{3}{5}$$',
      'Step 3: In the equilibrium of the three concurrent forces ($T_1, T_2$, and vertical weight $W = 20\\text{ N}$):\nResolve forces horizontally:\n$$T_1 \\cos\\alpha = T_2 \\cos\\beta \\implies T_1\\left(\\frac{3}{5}\\right) = T_2\\left(\\frac{4}{5}\\right) \\implies 3T_1 = 4T_2 \\implies T_2 = \\frac{3}{4}T_1$$',
      'Step 4: Resolve forces vertically:\n$$T_1 \\sin\\alpha + T_2 \\sin\\beta = W = 20$$\n$$T_1\\left(\\frac{4}{5}\\right) + \\left(\\frac{3}{4}T_1\\right)\\left(\\frac{3}{5}\\right) = 20$$\n$$\\frac{4}{5}T_1 + \\frac{9}{20}T_1 = 20$$\n$$\\frac{16 + 9}{20}T_1 = 20 \\implies \\frac{25}{20}T_1 = 20 \\implies \\frac{5}{4}T_1 = 20$$\n$$T_1 = \\frac{20 \\times 4}{5} = 16\\text{ N}$$',
      'Step 5: Compute tension $T_2$:\n$$T_2 = \\frac{3}{4}T_1 = \\frac{3}{4}(16) = 12\\text{ N}$$'
    ],
    finalAnswer: 'Tension in $OA$ is $T_1 = 16\\text{ N}$; Tension in $OB$ is $T_2 = 12\\text{ N}$.',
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
  // CHAPTER 18: MECHANICS — DYNAMICS
  // =========================================================================
  {
    id: 'q-g11-mat-ex22_1-q04',
    chapterId: 'g11-mat-c18',
    subjectId: 'g11-sci-math',
    grade: '11',
    stream: 'science',
    type: 'derivation',
    questionText: 'A particle moves along a straight line with uniform acceleration $a$. It covers distances $s_1$ and $s_2$ in consecutive intervals of time $t_1$ and $t_2$. Prove that the acceleration is given by $a = \\frac{2(s_2 t_1 - s_1 t_2)}{t_1 t_2 (t_1 + t_2)}$.',
    marks: 4,
    difficulty: 'hard',
    curriculumRef: 'Grade 11 Mathematics Manual, Exercise 22.1, Question 4',
    exerciseNumber: "22.1",
    exerciseId: "ex22_1",
    topicTitle: "Rectilinear Motion with Uniform Acceleration",
    questionNumber: "4",
    isModelQuestion: false,
    givenData: ['Uniform acceleration a', 'Distance s₁ in time t₁', 'Distance s₂ in next time t₂'],
    toCalculateOrProve: 'Prove a = 2(s₂t₁ - s₁t₂) / [t₁t₂(t₁ + t₂)]',
    relevantFormula: 's = ut + \\frac{1}{2}at^2',
    intermediateSteps: [
      'Step 1: Let $u$ be the initial velocity at the start of the first interval $t_1$.\nThe distance $s_1$ covered in time $t_1$ is:\n$$s_1 = u t_1 + \\frac{1}{2} a t_1^2 \\implies \\frac{s_1}{t_1} = u + \\frac{1}{2} a t_1 \\quad \\text{--- (1)}$$',
      'Step 2: In the total time $T = t_1 + t_2$, the total distance covered from the start is $s_1 + s_2$:\n$$s_1 + s_2 = u(t_1 + t_2) + \\frac{1}{2} a (t_1 + t_2)^2$$\n$$\\frac{s_1 + s_2}{t_1 + t_2} = u + \\frac{1}{2} a (t_1 + t_2) \\quad \\text{--- (2)}$$',
      'Step 3: Subtract equation (1) from equation (2) to eliminate the initial velocity $u$:\n$$\\frac{s_1 + s_2}{t_1 + t_2} - \\frac{s_1}{t_1} = \\left(u + \\frac{1}{2} a (t_1 + t_2)\\right) - \\left(u + \\frac{1}{2} a t_1\\right)$$\n$$= \\frac{1}{2} a t_1 + \\frac{1}{2} a t_2 - \\frac{1}{2} a t_1 = \\frac{1}{2} a t_2$$',
      'Step 4: Combine the fractions on the left-hand side over common denominator $t_1(t_1 + t_2)$:\n$$\\frac{t_1(s_1 + s_2) - s_1(t_1 + t_2)}{t_1(t_1 + t_2)} = \\frac{s_1 t_1 + s_2 t_1 - s_1 t_1 - s_1 t_2}{t_1(t_1 + t_2)} = \\frac{s_2 t_1 - s_1 t_2}{t_1(t_1 + t_2)}$$',
      'Step 5: Equate to $\\frac{1}{2} a t_2$ and solve for $a$:\n$$\\frac{1}{2} a t_2 = \\frac{s_2 t_1 - s_1 t_2}{t_1(t_1 + t_2)}$$\n$$a = \\frac{2(s_2 t_1 - s_1 t_2)}{t_1 t_2 (t_1 + t_2)}$$\nHence proved.'
    ],
    finalAnswer: 'Proved: $a = \\frac{2(s_2 t_1 - s_1 t_2)}{t_1 t_2 (t_1 + t_2)}$.',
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
    id: 'q-g11-mat-ex22_3-q03',
    chapterId: 'g11-mat-c18',
    subjectId: 'g11-sci-math',
    grade: '11',
    stream: 'science',
    type: 'numerical',
    questionText: 'A body slides down a rough plane inclined at $30^\\circ$ to the horizontal. If the coefficient of kinetic friction is $\\mu_k = \\frac{1}{2\\sqrt{3}}$, find the acceleration of the body down the incline and the distance traveled in $4\\text{ seconds}$ from rest ($g = 9.8\\text{ m/s}^2$).',
    marks: 4,
    difficulty: 'medium',
    curriculumRef: 'Grade 11 Mathematics Manual, Exercise 22.3, Question 3',
    exerciseNumber: "22.3",
    exerciseId: "ex22_3",
    topicTitle: "Projectile Motion on Flat Ground",
    questionNumber: "3",
    isModelQuestion: false,
    givenData: ['Inclination angle α = 30°', 'Coefficient of kinetic friction μ_k = 1 / (2√3)', 'Time t = 4 s, initial speed u = 0, g = 9.8 m/s²'],
    toCalculateOrProve: 'Calculate acceleration a and distance s',
    relevantFormula: 'a = g(\\sin\\alpha - \\mu_k\\cos\\alpha); \\quad s = ut + \\frac{1}{2}at^2',
    intermediateSteps: [
      'Step 1: Compute trigonometric components for $\\alpha = 30^\\circ$:\n$$\\sin 30^\\circ = \\frac{1}{2} = 0.5$$\n$$\\cos 30^\\circ = \\frac{\\sqrt{3}}{2}$$',
      'Step 2: Calculate the frictional term $\\mu_k \\cos\\alpha$:\n$$\\mu_k \\cos 30^\\circ = \\left(\\frac{1}{2\\sqrt{3}}\\right)\\left(\\frac{\\sqrt{3}}{2}\\right) = \\frac{1}{4} = 0.25$$',
      'Step 3: Calculate the effective acceleration $a$ down the rough inclined plane:\n$$a = g(\\sin 30^\\circ - \\mu_k \\cos 30^\\circ) = 9.8 \\left( \\frac{1}{2} - \\frac{1}{4} \\right) = 9.8 \\left( \\frac{1}{4} \\right) = 2.45\\text{ m/s}^2$$',
      'Step 4: Calculate the distance $s$ traveled from rest ($u = 0$) in $t = 4\\text{ s}$:\n$$s = ut + \\frac{1}{2} a t^2 = 0 + \\frac{1}{2}(2.45)(4)^2 = \\frac{1}{2}(2.45)(16) = 8 \\times 2.45 = 19.6\\text{ m}$$'
    ],
    finalAnswer: 'Acceleration $a = 2.45\\text{ m/s}^2$; distance traveled $s = 19.6\\text{ m}$.',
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
    id: "q-g11-mat-ex13_1-q01",
    chapterId: 'g11-mat-c12',
    subjectId: 'g11-sci-math',
    grade: '11',
    stream: 'science',
    type: "numerical",
    questionText: "Calculate the Range, Coefficient of Range, Quartile Deviation ($QD$), and Coefficient of Quartile Deviation for the following discrete data:\nData ($x$): $12, 18, 25, 32, 40, 48, 55, 63, 70, 78, 85$.",
    marks: 4,
    difficulty: "easy",
    curriculumRef: "Grade 11 Mathematics Manual, Exercise 13.1, Question 1",
    exerciseNumber: "13.1",
    exerciseId: "ex13_1",
    topicTitle: "Measures of Dispersion (Range & QD)",
    questionNumber: "1",
    isModelQuestion: false,
    givenData: ["Ordered data of N = 11 observations: 12, 18, 25, 32, 40, 48, 55, 63, 70, 78, 85"],
    toCalculateOrProve: "Calculate Range, Coeff. of Range, QD, Coeff. of QD",
    relevantFormula: "R = L - S; \\; \\text{Coeff of } R = \\frac{L - S}{L + S}; \\; Q_1 = \\left(\\frac{N+1}{4}\\right)^{\\text{th}}; \\; Q_3 = 3\\left(\\frac{N+1}{4}\\right)^{\\text{th}}; \\; QD = \\frac{Q_3 - Q_1}{2}; \\; \\text{Coeff of } QD = \\frac{Q_3 - Q_1}{Q_3 + Q_1}",
    intermediateSteps: ["Step 1: Compute Range:\nLargest value $L = 85$, Smallest value $S = 12$.\n$$\\text{Range} = L - S = 85 - 12 = 73$$\n$$\\text{Coefficient of Range} = \\frac{L - S}{L + S} = \\frac{85 - 12}{85 + 12} = \\frac{73}{97} \\approx 0.753$$", "Step 2: Find first quartile $Q_1$:\n$$Q_1 = \\text{Value of } \\left(\\frac{11 + 1}{4}\\right)^{\\text{th}} \\text{ term} = \\text{3rd term} = 25$$", "Step 3: Find third quartile $Q_3$:\n$$Q_3 = \\text{Value of } 3\\left(\\frac{11 + 1}{4}\\right)^{\\text{th}} \\text{ term} = \\text{9th term} = 70$$", "Step 4: Compute Quartile Deviation ($QD$):\n$$QD = \\frac{Q_3 - Q_1}{2} = \\frac{70 - 25}{2} = \\frac{45}{2} = 22.5$$", "Step 5: Compute Coefficient of Quartile Deviation:\n$$\\text{Coefficient of } QD = \\frac{Q_3 - Q_1}{Q_3 + Q_1} = \\frac{70 - 25}{70 + 25} = \\frac{45}{95} = \\frac{9}{19} \\approx 0.474$$"],
    finalAnswer: "Range $= 73$; Coeff. of Range $\\approx 0.753$; $QD = 22.5$; Coeff. of $QD = \\frac{9}{19} \\approx 0.474$.",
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
    id: "q-g11-mat-ex13_2-q01",
    chapterId: 'g11-mat-c12',
    subjectId: 'g11-sci-math',
    grade: '11',
    stream: 'science',
    type: "numerical",
    questionText: "Calculate the Standard Deviation ($\\sigma$) and Coefficient of Variation ($CV$) for the following frequency distribution:\n$$\\begin{array}{|c|c|c|c|c|c|}\n\\hline\n\\text{Marks } (x) & 10 & 20 & 30 & 40 & 50 \\\\\n\\hline\n\\text{Frequency } (f) & 3 & 7 & 12 & 6 & 2 \\\\\n\\hline\n\\end{array}$$",
    marks: 4,
    difficulty: "medium",
    curriculumRef: "Grade 11 Mathematics Manual, Exercise 13.2, Question 1",
    exerciseNumber: "13.2",
    exerciseId: "ex13_2",
    topicTitle: "Standard Deviation & Coefficient of Variation",
    questionNumber: "1",
    isModelQuestion: false,
    givenData: ["Values x = [10, 20, 30, 40, 50]", "Frequencies f = [3, 7, 12, 6, 2], N = \u2211 f = 30"],
    toCalculateOrProve: "Find mean x\u0304, variance \u03c3^2, standard deviation \u03c3, and CV",
    relevantFormula: "\\bar{x} = \\frac{\\sum fx}{N}; \\quad \\sigma = \\sqrt{\\frac{\\sum fx^2}{N} - (\\bar{x})^2}; \\quad CV = \\frac{\\sigma}{\\bar{x}} \\times 100\\%",
    intermediateSteps: ["Step 1: Calculate $N = \\sum f = 3 + 7 + 12 + 6 + 2 = 30$.", "Step 2: Calculate $\\sum fx$:\n$$\\sum fx = 3(10) + 7(20) + 12(30) + 6(40) + 2(50) = 30 + 140 + 360 + 240 + 100 = 870$$\n$$\\bar{x} = \\frac{870}{30} = 29$$", "Step 3: Calculate $\\sum fx^2$:\n$$\\sum fx^2 = 3(100) + 7(400) + 12(900) + 6(1600) + 2(2500) = 300 + 2800 + 10800 + 9600 + 5000 = 28500$$", "Step 4: Compute Variance $\\sigma^2$ and Standard Deviation $\\sigma$:\n$$\\sigma^2 = \\frac{28500}{30} - (29)^2 = 950 - 841 = 109$$\n$$\\sigma = \\sqrt{109} \\approx 10.44$$", "Step 5: Compute Coefficient of Variation ($CV$):\n$$CV = \\frac{\\sigma}{\\bar{x}} \\times 100\\% = \\frac{10.44}{29} \\times 100\\% \\approx 36.00\\%$$"],
    finalAnswer: "Mean $\\bar{x} = 29$, Standard Deviation $\\sigma = \\sqrt{109} \\approx 10.44$, Coefficient of Variation $CV \\approx 36.0\\%$.",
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
    id: "q-g11-mat-ex14_1-q01",
    chapterId: 'g11-mat-c12',
    subjectId: 'g11-sci-math',
    grade: '11',
    stream: 'science',
    type: "numerical",
    questionText: "A card is drawn from a well-shuffled standard pack of 52 cards. What is the probability that the card drawn is:\n(a) A King or a Spade?\n(b) Neither a King nor a Queen?\n(c) A face card or an Ace?",
    marks: 4,
    difficulty: "easy",
    curriculumRef: "Grade 11 Mathematics Manual, Exercise 14.1, Question 1",
    exerciseNumber: "14.1",
    exerciseId: "ex14_1",
    topicTitle: "Probability & Independent Events",
    questionNumber: "1",
    isModelQuestion: false,
    givenData: ["Standard deck of 52 cards: 4 Kings, 13 Spades (1 King of Spades), 12 Face cards, 4 Aces"],
    toCalculateOrProve: "Calculate probabilities using Addition Theorem of Probability",
    relevantFormula: "P(A \\cup B) = P(A) + P(B) - P(A \\cap B); \\quad P(A') = 1 - P(A)",
    intermediateSteps: ["Step 1: Total sample space $n(S) = 52$.\nFor (a) King or Spade:\nLet $A$ = King $\\implies n(A) = 4$, $B$ = Spade $\\implies n(B) = 13$.\n$A \\cap B$ = King of Spades $\\implies n(A \\cap B) = 1$.\n$$P(A \\cup B) = P(A) + P(B) - P(A \\cap B) = \\frac{4}{52} + \\frac{13}{52} - \\frac{1}{52} = \\frac{16}{52} = \\frac{4}{13}$$", "Step 2: For (b) Neither a King nor a Queen:\nTotal Kings and Queens $= 4 + 4 = 8$ (disjoint events).\n$$P(K \\cup Q) = \\frac{8}{52} = \\frac{2}{13}$$\n$$P(\\text{Neither}) = 1 - P(K \\cup Q) = 1 - \\frac{2}{13} = \\frac{11}{13}$$", "Step 3: For (c) Face card or an Ace:\nTotal Face cards (J, Q, K of 4 suits) $= 12$.\nTotal Aces $= 4$. Since no Ace is a face card, they are mutually exclusive:\n$$P(\\text{Face } \\cup \\text{ Ace}) = \\frac{12 + 4}{52} = \\frac{16}{52} = \\frac{4}{13}$$"],
    finalAnswer: "Probabilities: (a) $\\frac{4}{13}$, (b) $\\frac{11}{13}$, (c) $\\frac{4}{13}$.",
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
    id: "q-g11-mat-ex14_1-q02",
    chapterId: 'g11-mat-c12',
    subjectId: 'g11-sci-math',
    grade: '11',
    stream: 'science',
    type: "numerical",
    questionText: "Two problems in mathematics are given to two students $A$ and $B$. The probabilities that $A$ and $B$ solve a problem independently are $\\frac{1}{2}$ and $\\frac{1}{3}$ respectively. Find the probability that:\n(a) The problem is solved.\n(b) Exactly one of them solves the problem.\n(c) Neither solves the problem.",
    marks: 4,
    difficulty: "medium",
    curriculumRef: "Grade 11 Mathematics Manual, Exercise 14.1, Question 2",
    exerciseNumber: "14.1",
    exerciseId: "ex14_1",
    topicTitle: "Probability & Independent Events",
    questionNumber: "2",
    isModelQuestion: false,
    givenData: ["P(A) = 1/2, P(B) = 1/3, independent events"],
    toCalculateOrProve: "Calculate P(A \u222a B), P(exactly one), and P(A' \u2229 B')",
    relevantFormula: "P(A \\cap B) = P(A)P(B); \\quad P(A \\cup B) = 1 - P(A')P(B')",
    intermediateSteps: ["Step 1: Complement probabilities:\n$$P(A') = 1 - \\frac{1}{2} = \\frac{1}{2}, \\quad P(B') = 1 - \\frac{1}{3} = \\frac{2}{3}$$", "Step 2: For (c) Neither solves the problem:\nSince attempts are independent:\n$$P(\\text{Neither}) = P(A' \\cap B') = P(A') \\cdot P(B') = \\frac{1}{2} \\cdot \\frac{2}{3} = \\frac{1}{3}$$", "Step 3: For (a) Problem is solved:\n$$P(\\text{Solved}) = 1 - P(\\text{Neither}) = 1 - \\frac{1}{3} = \\frac{2}{3}$$", "Step 4: For (b) Exactly one solves the problem:\nEvent $= (A \\cap B') \\cup (A' \\cap B)$ (mutually exclusive):\n$$P(\\text{Exactly one}) = P(A)P(B') + P(A')P(B) = \\left(\\frac{1}{2}\\right)\\left(\\frac{2}{3}\\right) + \\left(\\frac{1}{2}\\right)\\left(\\frac{1}{3}\\right) = \\frac{2}{6} + \\frac{1}{6} = \\frac{3}{6} = \\frac{1}{2}$$"],
    finalAnswer: "Probabilities: (a) Solved: $\\frac{2}{3}$, (b) Exactly one: $\\frac{1}{2}$, (c) Neither: $\\frac{1}{3}$.",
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
    id: "q-g11-mat-ex19_1-q01",
    chapterId: 'g11-mat-c16',
    subjectId: 'g11-sci-math',
    grade: '11',
    stream: 'science',
    type: "numerical",
    questionText: "Find a positive real root of the equation $f(x) = x^3 - x - 1 = 0$ correct to 2 decimal places using the Bisection Method in the interval $[1, 2]$. Show all iterations clearly.",
    marks: 4,
    difficulty: "medium",
    curriculumRef: "Grade 11 Mathematics Manual, Exercise 19.1, Question 1",
    exerciseNumber: "19.1",
    exerciseId: "ex19_1",
    topicTitle: "Bisection Method",
    questionNumber: "1",
    isModelQuestion: false,
    givenData: ["f(x) = x^3 - x - 1 in interval [a_0, b_0] = [1, 2]"],
    toCalculateOrProve: "Perform bisection iterations until |f(c)| < 0.01 or |b - a| < 0.02",
    relevantFormula: "c_n = \\frac{a_n + b_n}{2}; \\quad f(a_n)f(c_n) < 0 \\implies b_{n+1} = c_n \\;\\text{else } a_{n+1} = c_n",
    intermediateSteps: ["Step 1: Check endpoint signs:\n$$f(1) = 1^3 - 1 - 1 = -1 < 0$$\n$$f(2) = 2^3 - 2 - 1 = 5 > 0$$\nSince $f(1) \\cdot f(2) < 0$, a real root lies in $[1, 2]$.", "Step 2: Iteration 1:\n$$c_1 = \\frac{1 + 2}{2} = 1.5$$\n$$f(1.5) = (1.5)^3 - 1.5 - 1 = 3.375 - 1.5 - 1 = 0.875 > 0$$\nRoot lies in $[1, 1.5]$.", "Step 3: Iteration 2:\n$$c_2 = \\frac{1 + 1.5}{2} = 1.25$$\n$$f(1.25) = (1.25)^3 - 1.25 - 1 = 1.9531 - 1.25 - 1 = -0.2969 < 0$$\nRoot lies in $[1.25, 1.5]$.", "Step 4: Iteration 3:\n$$c_3 = \\frac{1.25 + 1.5}{2} = 1.375$$\n$$f(1.375) = (1.375)^3 - 1.375 - 1 = 2.5996 - 1.375 - 1 = 0.2246 > 0$$\nRoot lies in $[1.25, 1.375]$.", "Step 5: Iteration 4:\n$$c_4 = \\frac{1.25 + 1.375}{2} = 1.3125$$\n$$f(1.3125) = (1.3125)^3 - 1.3125 - 1 = 2.261 - 1.3125 - 1 = -0.0515 < 0$$\nRoot lies in $[1.3125, 1.375]$.", "Step 6: Iteration 5:\n$$c_5 = \\frac{1.3125 + 1.375}{2} = 1.34375$$\n$$f(1.34375) = 2.426 - 1.34375 - 1 = 0.082 > 0$$\nRoot lies in $[1.3125, 1.34375]$. Midpoint $\\approx 1.328 \\approx 1.32$."],
    finalAnswer: "The positive real root of $x^3 - x - 1 = 0$ is approximately $x \\approx 1.32$.",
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
    id: "q-g11-mat-ex19_2-q01",
    chapterId: 'g11-mat-c16',
    subjectId: 'g11-sci-math',
    grade: '11',
    stream: 'science',
    type: "numerical",
    questionText: "Derive the Newton-Raphson iteration formula and use it to find the square root $\\sqrt{12}$ correct to 3 decimal places starting with initial guess $x_0 = 3.5$.",
    marks: 4,
    difficulty: "medium",
    curriculumRef: "Grade 11 Mathematics Manual, Exercise 19.2, Question 1",
    exerciseNumber: "19.2",
    exerciseId: "ex19_2",
    topicTitle: "Newton-Raphson Method",
    questionNumber: "1",
    isModelQuestion: false,
    givenData: ["x = \u221a12 => f(x) = x^2 - 12 = 0, initial approximation x_0 = 3.5"],
    toCalculateOrProve: "Derive x_{n+1} = 0.5(x_n + 12/x_n) and compute until convergence",
    relevantFormula: "x_{n+1} = x_n - \\frac{f(x_n)}{f'(x_n)} = x_n - \\frac{x_n^2 - N}{2x_n} = \\frac{1}{2}\\left(x_n + \\frac{N}{x_n}\\right)",
    intermediateSteps: ["Step 1: Derivation of Newton-Raphson formula:\nExpand $f(x)$ about $x_n$ using first-order Taylor series:\n$$f(x) \\approx f(x_n) + f'(x_n)(x - x_n) = 0$$\nSetting $x = x_{n+1}$ and solving for $x_{n+1}$:\n$$x_{n+1} = x_n - \\frac{f(x_n)}{f'(x_n)}$$", "Step 2: Specific formula for square root $x = \\sqrt{N}$:\n$f(x) = x^2 - N \\implies f'(x) = 2x$.\n$$x_{n+1} = x_n - \\frac{x_n^2 - N}{2x_n} = \\frac{2x_n^2 - x_n^2 + N}{2x_n} = \\frac{1}{2}\\left(x_n + \\frac{N}{x_n}\\right)$$", "Step 3: Iterations for $N = 12$ with $x_0 = 3.5$:\nIteration 1:\n$$x_1 = \\frac{1}{2}\\left(3.5 + \\frac{12}{3.5}\\right) = \\frac{1}{2}(3.5 + 3.42857) = \\frac{1}{2}(6.92857) = 3.46429$$", "Step 4: Iteration 2:\n$$x_2 = \\frac{1}{2}\\left(3.46429 + \\frac{12}{3.46429}\\right) = \\frac{1}{2}(3.46429 + 3.46391) = \\frac{1}{2}(6.92820) = 3.46410$$", "Step 5: Check convergence:\n$|x_2 - x_1| = |3.46410 - 3.46429| = 0.00019 < 0.0005$.\nSquaring: $(3.4641)^2 = 11.99999 \\approx 12$."],
    finalAnswer: "Newton-Raphson iterative scheme derived; $\\sqrt{12} \\approx 3.464$.",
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
    id: "q-g11-mat-ex20_1-q01",
    chapterId: 'g11-mat-c16',
    subjectId: 'g11-sci-math',
    grade: '11',
    stream: 'science',
    type: "numerical",
    questionText: "Evaluate the definite integral $\\int_0^1 \\frac{1}{1 + x^2} dx$ using the Trapezoidal Rule with $n = 4$ subintervals. Compare the numerical estimate with the exact analytical value.",
    marks: 4,
    difficulty: "easy",
    curriculumRef: "Grade 11 Mathematics Manual, Exercise 20.1, Question 1",
    exerciseNumber: "20.1",
    exerciseId: "ex20_1",
    topicTitle: "Trapezoidal Rule for Numerical Integration",
    questionNumber: "1",
    isModelQuestion: false,
    givenData: ["f(x) = 1/(1 + x^2) on [0, 1] with n = 4"],
    toCalculateOrProve: "Compute step size h, table of ordinates y_i, trapezoidal sum, and compare to exact \u03c0/4",
    relevantFormula: "h = \\frac{b - a}{n}; \\quad \\int_a^b f(x) dx \\approx \\frac{h}{2}\\left[y_0 + y_n + 2(y_1 + y_2 + \\dots + y_{n-1})\\right]",
    intermediateSteps: ["Step 1: Calculate step size $h$:\n$$h = \\frac{1 - 0}{4} = 0.25$$", "Step 2: Compute ordinates $x_i$ and $y_i = \\frac{1}{1 + x_i^2}$:\n- $x_0 = 0 \\implies y_0 = \\frac{1}{1 + 0} = 1.0000$\n- $x_1 = 0.25 \\implies y_1 = \\frac{1}{1 + (0.25)^2} = \\frac{1}{1.0625} \\approx 0.9412$\n- $x_2 = 0.50 \\implies y_2 = \\frac{1}{1 + (0.5)^2} = \\frac{1}{1.25} = 0.8000$\n- $x_3 = 0.75 \\implies y_3 = \\frac{1}{1 + (0.75)^2} = \\frac{1}{1.5625} = 0.6400$\n- $x_4 = 1.00 \\implies y_4 = \\frac{1}{1 + 1^2} = \\frac{1}{2} = 0.5000$", "Step 3: Apply the Trapezoidal Rule formula:\n$$I \\approx \\frac{0.25}{2}\\left[(y_0 + y_4) + 2(y_1 + y_2 + y_3)\\right]$$\n$$= 0.125 \\left[(1.0000 + 0.5000) + 2(0.9412 + 0.8000 + 0.6400)\\right]$$\n$$= 0.125 \\left[1.5000 + 2(2.3812)\\right] = 0.125 \\left[1.5000 + 4.7624\\right] = 0.125(6.2624) = 0.7828$$", "Step 4: Analytical exact value:\n$$\\int_0^1 \\frac{1}{1 + x^2} dx = [\\arctan x]_0^1 = \\arctan(1) - \\arctan(0) = \\frac{\\pi}{4} \\approx 0.7854$$", "Step 5: Absolute error: $|0.7854 - 0.7828| = 0.0026$ (relative error $\\approx 0.33\\%$)."],
    finalAnswer: "Numerical integral by Trapezoidal Rule $\\approx 0.7828$; exact value $= \\frac{\\pi}{4} \\approx 0.7854$.",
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
    id: "q-g11-mat-ex20_2-q01",
    chapterId: 'g11-mat-c16',
    subjectId: 'g11-sci-math',
    grade: '11',
    stream: 'science',
    type: "numerical",
    questionText: "Evaluate the integral $\\int_0^1 \\frac{1}{1 + x} dx$ using Simpson's $1/3$ Rule with $n = 4$ subintervals. Hence compute an approximation for $\\ln(2)$.",
    marks: 4,
    difficulty: "medium",
    curriculumRef: "Grade 11 Mathematics Manual, Exercise 20.2, Question 1",
    exerciseNumber: "20.2",
    exerciseId: "ex20_2",
    topicTitle: "Simpson's 1/3 Rule for Numerical Integration",
    questionNumber: "1",
    isModelQuestion: false,
    givenData: ["f(x) = 1/(1 + x) on [0, 1], n = 4 (even number of intervals)"],
    toCalculateOrProve: "Apply Simpson's 1/3 Rule and approximate ln(2)",
    relevantFormula: "I \\approx \\frac{h}{3}\\left[y_0 + y_n + 4(y_1 + y_3 + \\dots) + 2(y_2 + y_4 + \\dots)\\right]",
    intermediateSteps: ["Step 1: Compute step size $h$:\n$$h = \\frac{1 - 0}{4} = 0.25$$", "Step 2: Table of values for $y_i = \\frac{1}{1 + x_i}$:\n- $x_0 = 0.00 \\implies y_0 = \\frac{1}{1} = 1.00000$\n- $x_1 = 0.25 \\implies y_1 = \\frac{1}{1.25} = 0.80000$ (odd)\n- $x_2 = 0.50 \\implies y_2 = \\frac{1}{1.50} = 0.66667$ (even)\n- $x_3 = 0.75 \\implies y_3 = \\frac{1}{1.75} \\approx 0.57143$ (odd)\n- $x_4 = 1.00 \\implies y_4 = \\frac{1}{2.00} = 0.50000$", "Step 3: Apply Simpson's $1/3$ Rule:\n$$I \\approx \\frac{0.25}{3} \\left[(y_0 + y_4) + 4(y_1 + y_3) + 2(y_2)\\right]$$\n$$= \\frac{0.25}{3} \\left[(1.00000 + 0.50000) + 4(0.80000 + 0.57143) + 2(0.66667)\\right]$$\n$$= \\frac{0.25}{3} \\left[1.50000 + 4(1.37143) + 1.33334\\right]$$\n$$= \\frac{0.25}{3} \\left[1.50000 + 5.48572 + 1.33334\\right] = \\frac{0.25}{3}(8.31906) = 0.693255$$", "Step 4: Comparison with exact analytical value:\n$$\\int_0^1 \\frac{1}{1 + x} dx = [\\ln(1 + x)]_0^1 = \\ln(2) - \\ln(1) = \\ln(2) \\approx 0.693147$$", "Step 5: Error is $|0.693255 - 0.693147| = 0.000108$ (exceptional accuracy with only 4 subintervals)."],
    finalAnswer: "Simpson's $1/3$ Rule yields $\\int_0^1 \\frac{1}{1+x} dx \\approx 0.69326$, approximating $\\ln(2) \\approx 0.6933$.",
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
    id: "q-g11-mat-ex21_1-q01",
    chapterId: 'g11-mat-c17',
    subjectId: 'g11-sci-math',
    grade: '11',
    stream: 'science',
    type: "numerical",
    questionText: "Two forces of magnitudes $8\\text{ N}$ and $6\\text{ N}$ act at a point at an angle of $60^\\circ$ to each other. Calculate:\n(a) The magnitude of their resultant force $R$.\n(b) The angle which the resultant makes with the $8\\text{ N}$ force.",
    marks: 4,
    difficulty: "easy",
    curriculumRef: "Grade 11 Mathematics Manual, Exercise 21.1, Question 1",
    exerciseNumber: "21.1",
    exerciseId: "ex21_1",
    topicTitle: "Composition & Resolution of Forces",
    questionNumber: "1",
    isModelQuestion: false,
    givenData: ["P = 8 N", "Q = 6 N", "\u03b1 = 60\u00b0 (cos 60\u00b0 = 0.5, sin 60\u00b0 = \u221a3/2 \u2248 0.866)"],
    toCalculateOrProve: "Find resultant magnitude R and direction \u03b8 relative to P",
    relevantFormula: "R = \\sqrt{P^2 + Q^2 + 2PQ\\cos\\alpha}; \\quad \\tan\\theta = \\frac{Q\\sin\\alpha}{P + Q\\cos\\alpha}",
    intermediateSteps: ["Step 1: Apply Parallelogram Law for Resultant magnitude $R$:\n$$R = \\sqrt{P^2 + Q^2 + 2PQ\\cos\\alpha}$$\n$$R = \\sqrt{8^2 + 6^2 + 2(8)(6)\\cos(60^\\circ)} = \\sqrt{64 + 36 + 96(0.5)} = \\sqrt{100 + 48} = \\sqrt{148} \\approx 12.165\\text{ N}$$", "Step 2: Calculate direction $\\theta$ with respect to the $8\\text{ N}$ force:\n$$\\tan\\theta = \\frac{Q\\sin\\alpha}{P + Q\\cos\\alpha} = \\frac{6\\sin(60^\\circ)}{8 + 6\\cos(60^\\circ)} = \\frac{6(\\sqrt{3}/2)}{8 + 6(0.5)} = \\frac{3\\sqrt{3}}{8 + 3} = \\frac{3\\sqrt{3}}{11}$$\n$$\\tan\\theta = \\frac{5.196}{11} \\approx 0.4724$$\n$$\\theta = \\arctan(0.4724) \\approx 25.28^\\circ$$"],
    finalAnswer: "Resultant magnitude $R = \\sqrt{148} \\approx 12.17\\text{ N}$; direction $\\theta \\approx 25.28^\\circ$ with the $8\\text{ N}$ force.",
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
    id: "q-g11-mat-ex21_2-q01",
    chapterId: 'g11-mat-c17',
    subjectId: 'g11-sci-math',
    grade: '11',
    stream: 'science',
    type: "derivation",
    questionText: "State and prove Lami's Theorem for three coplanar forces acting at a point in static equilibrium.\nHence, if a mass of $10\\text{ kg}$ is suspended by two strings of lengths $3\\text{ m}$ and $4\\text{ m}$ from two points on a horizontal ceiling $5\\text{ m}$ apart, find the tension in each string (taking $g = 9.8\\text{ m/s}^2$).",
    marks: 4,
    difficulty: "hard",
    curriculumRef: "Grade 11 Mathematics Manual, Exercise 21.2, Question 1",
    exerciseNumber: "21.2",
    exerciseId: "ex21_2",
    topicTitle: "Lami's Theorem & Static Equilibrium",
    questionNumber: "1",
    isModelQuestion: false,
    givenData: ["Coplanar forces P, Q, R in equilibrium", "Suspended mass m = 10 kg => W = mg = 98 N, string lengths 3 m, 4 m, 5 m"],
    toCalculateOrProve: "Prove P/sin \u03b1 = Q/sin \u03b2 = R/sin \u03b3, and find tensions T_1, T_2",
    relevantFormula: "\\frac{P}{\\sin\\alpha} = \\frac{Q}{\\sin\\beta} = \\frac{R}{\\sin\\gamma} \\quad (\\alpha, \\beta, \\gamma \\text{ are angles between opposite forces})",
    intermediateSteps: ["Step 1: Proof of Lami's Theorem:\nLet $\\vec{P}, \\vec{Q}, \\vec{R}$ be three coplanar forces in equilibrium at point $O$. Then $\\vec{P} + \\vec{Q} + \\vec{R} = \\vec{0}$.\nBy the Triangle Law of Forces, these vectors can be represented by the sides $BC, CA, AB$ of a triangle $\\triangle ABC$.\nLet $\\alpha, \\beta, \\gamma$ be the angles between $(\\vec{Q}, \\vec{R})$, $(\\vec{R}, \\vec{P})$, and $(\\vec{P}, \\vec{Q})$ respectively.\nThe interior angles of $\\triangle ABC$ are $(\\pi - \\alpha), (\\pi - \\beta), (\\pi - \\gamma)$.\nApplying the Sine Rule to $\\triangle ABC$:\n$$\\frac{BC}{\\sin(\\pi - \\alpha)} = \\frac{CA}{\\sin(\\pi - \\beta)} = \\frac{AB}{\\sin(\\pi - \\gamma)}$$\nSince $\\sin(\\pi - \\theta) = \\sin\\theta$, and side lengths are proportional to force magnitudes:\n$$\\frac{P}{\\sin\\alpha} = \\frac{Q}{\\sin\\beta} = \\frac{R}{\\sin\\gamma}$$\nThis proves Lami's Theorem.", "Step 2: Application to the suspended mass problem:\nThe triangle formed by ceiling $5\\text{ m}$ and strings $3\\text{ m}, 4\\text{ m}$ is a right-angled triangle ($3^2 + 4^2 = 9 + 16 = 25 = 5^2$).\nAngle opposite to $5\\text{ m}$ hypotenuse is $90^\\circ$.\nLet $\\theta_1$ be the angle between the $3\\text{ m}$ string and the vertical: $\\cos\\theta_1 = \\frac{3}{5} = 0.6 \\implies \\sin\\theta_1 = 0.8$.\nFor the $4\\text{ m}$ string: $\\cos\\theta_2 = \\frac{4}{5} = 0.8 \\implies \\sin\\theta_2 = 0.6$.\nWeight $W = 10 \\times 9.8 = 98\\text{ N}$ acts vertically downward.", "Step 3: Resolving horizontally and vertically (or using Lami's theorem):\nHorizontal equilibrium: $T_1 \\sin\\theta_1 = T_2 \\sin\\theta_2 \\implies T_1(0.8) = T_2(0.6) \\implies T_1 = \\frac{3}{4}T_2$.\nVertical equilibrium: $T_1 \\cos\\theta_1 + T_2 \\cos\\theta_2 = W = 98$.\n$$\\left(\\frac{3}{4}T_2\\right)(0.6) + T_2(0.8) = 98$$\n$$0.45 T_2 + 0.8 T_2 = 98 \\implies 1.25 T_2 = 98 \\implies T_2 = \\frac{98}{1.25} = 78.4\\text{ N}$$\n$$T_1 = \\frac{3}{4}(78.4) = 58.8\\text{ N}$$"],
    finalAnswer: "Lami's Theorem proved; Tensions: $T_1 = 58.8\\text{ N}$ (in $3\\text{ m}$ string) and $T_2 = 78.4\\text{ N}$ (in $4\\text{ m}$ string).",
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
    id: "q-g11-mat-ex22_1-q01",
    chapterId: 'g11-mat-c18',
    subjectId: 'g11-sci-math',
    grade: '11',
    stream: 'science',
    type: "numerical",
    questionText: "A train starts from rest at station $A$ with uniform acceleration $a = 0.5\\text{ m/s}^2$ for $40\\text{ seconds}$, then runs at constant speed for $2\\text{ minutes}$, and finally retards uniformly to rest at station $B$ in $20\\text{ seconds}$. Calculate:\n(a) The maximum speed reached by the train.\n(b) The total distance between stations $A$ and $B$.\n(c) The average speed of the train for the whole journey.",
    marks: 4,
    difficulty: "medium",
    curriculumRef: "Grade 11 Mathematics Manual, Exercise 22.1, Question 1",
    exerciseNumber: "22.1",
    exerciseId: "ex22_1",
    topicTitle: "Rectilinear Motion with Uniform Acceleration",
    questionNumber: "1",
    isModelQuestion: false,
    givenData: ["Phase 1: u = 0, a1 = 0.5 m/s^2, t1 = 40 s", "Phase 2: uniform speed, t2 = 120 s", "Phase 3: retards to v3 = 0, t3 = 20 s"],
    toCalculateOrProve: "Find v_max, s_total = s1 + s2 + s3, and v_avg",
    relevantFormula: "v = u + at; \\quad s = ut + \\frac{1}{2}at^2; \\quad s = vt; \\quad v_{avg} = \\frac{s_{total}}{t_{total}}",
    intermediateSteps: ["Step 1: Phase 1 \u2014 Acceleration:\nMaximum speed reached: $v_{max} = u + a_1 t_1 = 0 + 0.5(40) = 20\\text{ m/s}$.\nDistance covered: $s_1 = \\frac{1}{2} a_1 t_1^2 = \\frac{1}{2}(0.5)(40)^2 = 0.25(1600) = 400\\text{ m}$.", "Step 2: Phase 2 \u2014 Uniform velocity:\nTime $t_2 = 2\\text{ minutes} = 120\\text{ s}$.\nDistance covered: $s_2 = v_{max} \\times t_2 = 20 \\times 120 = 2400\\text{ m}$.", "Step 3: Phase 3 \u2014 Deceleration:\nInitial speed $u_3 = 20\\text{ m/s}$, final speed $v_3 = 0$, time $t_3 = 20\\text{ s}$.\nDistance covered: $s_3 = \\left(\\frac{u_3 + v_3}{2}\\right) t_3 = \\left(\\frac{20 + 0}{2}\\right)(20) = 10 \\times 20 = 200\\text{ m}$.", "Step 4: Total distance and total time:\n$$s_{total} = s_1 + s_2 + s_3 = 400 + 2400 + 200 = 3000\\text{ m} = 3.0\\text{ km}$$\n$$t_{total} = t_1 + t_2 + t_3 = 40 + 120 + 20 = 180\\text{ s} = 3\\text{ minutes}$$", "Step 5: Average speed:\n$$v_{avg} = \\frac{s_{total}}{t_{total}} = \\frac{3000}{180} = \\frac{50}{3} \\approx 16.67\\text{ m/s}$$"],
    finalAnswer: "Maximum speed $= 20\\text{ m/s}$; total distance $= 3000\\text{ m}$ ($3\\text{ km}$); average speed $= \\frac{50}{3} \\approx 16.67\\text{ m/s}$.",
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
    id: "q-g11-mat-ex22_2-q01",
    chapterId: 'g11-mat-c18',
    subjectId: 'g11-sci-math',
    grade: '11',
    stream: 'science',
    type: "numerical",
    questionText: "A stone is thrown vertically upwards with a velocity of $29.4\\text{ m/s}$ from the ground. Taking $g = 9.8\\text{ m/s}^2$, find:\n(a) The maximum height reached.\n(b) The time taken to reach the maximum height.\n(c) The velocity of the stone $2\\text{ seconds}$ after projection.\n(d) The total time of flight before striking the ground.",
    marks: 4,
    difficulty: "easy",
    curriculumRef: "Grade 11 Mathematics Manual, Exercise 22.2, Question 1",
    exerciseNumber: "22.2",
    exerciseId: "ex22_2",
    topicTitle: "Vertical Motion Under Gravity",
    questionNumber: "1",
    isModelQuestion: false,
    givenData: ["u = 29.4 m/s upward, g = 9.8 m/s^2 downward"],
    toCalculateOrProve: "Calculate H_max, t_up, v at t = 2s, and T_flight",
    relevantFormula: "H_{max} = \\frac{u^2}{2g}; \\quad t_{up} = \\frac{u}{g}; \\quad v = u - gt; \\quad T = \\frac{2u}{g}",
    intermediateSteps: ["Step 1: Compute maximum height $H_{max}$:\n$$H_{max} = \\frac{u^2}{2g} = \\frac{(29.4)^2}{2(9.8)} = \\frac{864.36}{19.6} = 44.1\\text{ m}$$", "Step 2: Time to reach maximum height ($t_{up}$):\n$$t_{up} = \\frac{u}{g} = \\frac{29.4}{9.8} = 3.0\\text{ s}$$", "Step 3: Velocity after $2\\text{ seconds}$:\n$$v = u - gt = 29.4 - 9.8(2) = 29.4 - 19.6 = +9.8\\text{ m/s} \\;\\text{(upward)}$$", "Step 4: Total time of flight ($T$):\n$$T = 2 t_{up} = 2(3.0) = 6.0\\text{ s}$$"],
    finalAnswer: "Maximum height $= 44.1\\text{ m}$; time to max height $= 3.0\\text{ s}$; velocity at $t = 2\\text{ s}$ is $9.8\\text{ m/s}$ upwards; total flight time $= 6.0\\text{ s}$.",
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
  ...MATH_CHAPTER19_ALL_SOLVED_QUESTIONS,
  ...MATH_CHAPTER20_ALL_SOLVED_QUESTIONS,
];
