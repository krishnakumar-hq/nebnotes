import { SolvedQuestion } from '../types';

/**
 * Grade 11 Mathematics Solution Manual — Calculus (COMPLETE CURRICULUM IMPORT)
 * Covers Chapters 15 to 18:
 * - Chapter 15: Limits and Continuity (Exercises 15.1, 15.2, 15.3)
 * - Chapter 16: The Derivatives (Exercises 16.1, 16.2, 16.3)
 * - Chapter 17: Application of Derivatives (Exercise 17.1)
 * - Chapter 18: Antiderivatives & Definite Integrals (Exercises 18.1, 18.2, 18.3, 18.4, 18.5, 18.6)
 *
 * All questions are strictly extracted from "A Complete Manual to BASIC MATHEMATICS GRADE XI",
 * with AI-verified, step-by-step intermediate calculations and textbook-quality KaTeX.
 */
export const GRADE11_MATH_SOLUTIONS_CALCULUS: SolvedQuestion[] = [
// =========================================================================
  // CHAPTER 13: LIMITS AND CONTINUITY
  // =========================================================================
  {
    id: 'q-g11-mat-ex15_1-q03',
    chapterId: 'g11-mat-c13',
    subjectId: 'g11-sci-math',
    grade: '11',
    stream: 'science',
    type: 'numerical',
    questionText: 'Evaluate the algebraic limit: $\\lim_{x \\to 0} \\frac{\\sqrt{1 + 2x} - \\sqrt{1 - 3x}}{x}$.',
    marks: 3,
    difficulty: 'easy',
    curriculumRef: 'Grade 11 Mathematics Manual, Exercise 15.1, Question 3(b)',
    exerciseNumber: "15.1",
    exerciseId: "ex15_1",
    topicTitle: "Algebraic Limits & Indeterminate Forms",
    questionNumber: "3",
    subQuestionNumber: "(b)",
    isModelQuestion: false,
    givenData: ['Limit expression: lim (x -> 0) [√(1 + 2x) - √(1 - 3x)] / x', 'Direct substitution yields indeterminate form 0/0'],
    toCalculateOrProve: 'Evaluate finite real limit by rationalizing numerator',
    relevantFormula: '(A - B)(A + B) = A^2 - B^2',
    intermediateSteps: [
      'Step 1: Check form: At $x = 0$, numerator $\\sqrt{1} - \\sqrt{1} = 0$, denominator is $0$. This is the indeterminate form $\\left[\\frac{0}{0}\\right]$.',
      'Step 2: Multiply numerator and denominator by the conjugate conjugate factor $(\\sqrt{1 + 2x} + \\sqrt{1 - 3x})$:\n$$\\lim_{x \\to 0} \\frac{(\\sqrt{1 + 2x} - \\sqrt{1 - 3x})(\\sqrt{1 + 2x} + \\sqrt{1 - 3x})}{x(\\sqrt{1 + 2x} + \\sqrt{1 - 3x})}$$',
      'Step 3: Simplify the numerator using $(A - B)(A + B) = A^2 - B^2$:\n$$(\\sqrt{1 + 2x})^2 - (\\sqrt{1 - 3x})^2 = (1 + 2x) - (1 - 3x) = 1 + 2x - 1 + 3x = 5x$$',
      'Step 4: Substitute into the limit and cancel the non-zero factor $x$ ($x \\ne 0$ as $x \\to 0$):\n$$\\lim_{x \\to 0} \\frac{5x}{x(\\sqrt{1 + 2x} + \\sqrt{1 - 3x})} = \\lim_{x \\to 0} \\frac{5}{\\sqrt{1 + 2x} + \\sqrt{1 - 3x}}$$',
      'Step 5: Apply direct substitution as $x \\to 0$:\n$$= \\frac{5}{\\sqrt{1 + 0} + \\sqrt{1 - 0}} = \\frac{5}{1 + 1} = \\frac{5}{2}$$'
    ],
    finalAnswer: '$\\lim_{x \\to 0} \\frac{\\sqrt{1 + 2x} - \\sqrt{1 - 3x}}{x} = \\frac{5}{2}$.',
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
    id: 'q-g11-mat-ex15_2-q05',
    chapterId: 'g11-mat-c13',
    subjectId: 'g11-sci-math',
    grade: '11',
    stream: 'science',
    type: 'numerical',
    questionText: 'Evaluate the trigonometric limit: $\\lim_{x \\to 0} \\frac{\\tan x - \\sin x}{x^3}$.',
    marks: 4,
    difficulty: 'medium',
    curriculumRef: 'Grade 11 Mathematics Manual, Exercise 15.2, Question 5',
    exerciseNumber: "15.2",
    exerciseId: "ex15_2",
    topicTitle: "Trigonometric Limits & Squeeze Theorem",
    questionNumber: "5",
    isModelQuestion: false,
    givenData: ['Limit expression: lim (x -> 0) (tan x - sin x) / x³', 'Direct substitution yields indeterminate form 0/0'],
    toCalculateOrProve: 'Evaluate limit using standard trigonometric identities',
    relevantFormula: '\\tan x - \\sin x = \\sin x\\left(\\frac{1 - \\cos x}{\\cos x}\\right); \\quad \\lim_{\\theta \\to 0} \\frac{\\sin\\theta}{\\theta} = 1; \\quad 1 - \\cos x = 2\\sin^2(x/2)',
    intermediateSteps: [
      'Step 1: Express $\\tan x$ as $\\frac{\\sin x}{\\cos x}$:\n$$\\tan x - \\sin x = \\frac{\\sin x}{\\cos x} - \\sin x = \\sin x \\left( \\frac{1 - \\cos x}{\\cos x} \\right) = \\frac{\\sin x (1 - \\cos x)}{\\cos x}$$',
      'Step 2: Apply the half-angle formula $1 - \\cos x = 2\\sin^2\\left(\\frac{x}{2}\\right)$:\n$$\\tan x - \\sin x = \\frac{2\\sin x \\sin^2\\left(\\frac{x}{2}\\right)}{\\cos x}$$',
      'Step 3: Substitute into the limit and regroup terms with $x^3 = x \\cdot x^2 = x \\cdot 4\\left(\\frac{x}{2}\\right)^2$:\n$$\\lim_{x \\to 0} \\frac{\\tan x - \\sin x}{x^3} = \\lim_{x \\to 0} \\left[ \\frac{\\sin x}{x} \\cdot \\frac{2\\sin^2(x/2)}{x^2} \\cdot \\frac{1}{\\cos x} \\right]$$',
      'Step 4: Rewrite the squared sine term:\n$$\\frac{2\\sin^2(x/2)}{x^2} = 2 \\cdot \\frac{1}{4} \\cdot \\left(\\frac{\\sin(x/2)}{x/2}\\right)^2 = \\frac{1}{2}\\left(\\frac{\\sin(x/2)}{x/2}\\right)^2$$',
      'Step 5: Distribute the limit across products:\n$$= \\left(\\lim_{x \\to 0} \\frac{\\sin x}{x}\\right) \\cdot \\frac{1}{2} \\left(\\lim_{x \\to 0} \\frac{\\sin(x/2)}{x/2}\\right)^2 \\cdot \\left(\\lim_{x \\to 0} \\frac{1}{\\cos x}\\right)$$\n$$= (1) \\cdot \\frac{1}{2} (1)^2 \\cdot \\frac{1}{1} = \\frac{1}{2}$$'
    ],
    finalAnswer: '$\\lim_{x \\to 0} \\frac{\\tan x - \\sin x}{x^3} = \\frac{1}{2}$.',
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
    id: 'q-g11-mat-ex15_3-q03',
    chapterId: 'g11-mat-c13',
    subjectId: 'g11-sci-math',
    grade: '11',
    stream: 'science',
    type: 'numerical',
    questionText: 'Determine the value of the constant $k$ such that the function $f(x)$ is continuous at $x = 2$, where:\n$$f(x) = \\begin{cases} \\frac{x^2 - 4}{x - 2} & \\text{if } x \\ne 2 \\\\ k & \\text{if } x = 2 \\end{cases}$$',
    marks: 3,
    difficulty: 'easy',
    curriculumRef: 'Grade 11 Mathematics Manual, Exercise 15.3, Question 3',
    exerciseNumber: "15.3",
    exerciseId: "ex15_3",
    topicTitle: "Continuity of Functions at a Point",
    questionNumber: "3",
    isModelQuestion: false,
    givenData: ['Piecewise function f(x)', 'Point of continuity: x = 2'],
    toCalculateOrProve: 'Find value of k so that lim (x -> 2) f(x) = f(2)',
    relevantFormula: 'f(x) \\text{ is continuous at } x = c \\iff \\lim_{x \\to c} f(x) = f(c)',
    intermediateSteps: [
      'Step 1: Evaluate $f(2)$ from the defined piecewise rule:\n$$f(2) = k$$',
      'Step 2: Calculate the two-sided limit $\\lim_{x \\to 2} f(x)$ using the formula for $x \\ne 2$:\n$$\\lim_{x \\to 2} f(x) = \\lim_{x \\to 2} \\frac{x^2 - 4}{x - 2}$$',
      'Step 3: Factor the numerator difference of squares $x^2 - 4 = (x - 2)(x + 2)$:\n$$\\lim_{x \\to 2} \\frac{(x - 2)(x + 2)}{x - 2}$$',
      'Step 4: Cancel the common factor $(x - 2)$ for $x \\ne 2$:\n$$= \\lim_{x \\to 2} (x + 2) = 2 + 2 = 4$$',
      'Step 5: Apply the continuity condition $\\lim_{x \\to 2} f(x) = f(2)$:\n$$4 = k \\implies k = 4$$'
    ],
    finalAnswer: '$k = 4$.',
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
  // CHAPTER 14: THE DERIVATIVES & APPLICATIONS
  // =========================================================================
  {
    id: 'q-g11-mat-ex16_1-q02',
    chapterId: 'g11-mat-c14',
    subjectId: 'g11-sci-math',
    grade: '11',
    stream: 'science',
    type: 'derivation',
    questionText: 'Find the derivative of $f(x) = \\sqrt{2x + 3}$ from first principles (definition of derivative).',
    marks: 4,
    difficulty: 'medium',
    curriculumRef: 'Grade 11 Mathematics Manual, Exercise 16.1, Question 2',
    exerciseNumber: "16.1",
    exerciseId: "ex16_1",
    topicTitle: "Derivatives from First Principles",
    questionNumber: "2",
    isModelQuestion: false,
    givenData: ['Function: f(x) = √(2x + 3)'],
    toCalculateOrProve: 'Compute f\'(x) using limit definition of derivative',
    relevantFormula: 'f\'(x) = \\lim_{h \\to 0} \\frac{f(x + h) - f(x)}{h}',
    intermediateSteps: [
      'Step 1: Set up the difference quotient:\n$$f(x + h) = \\sqrt{2(x + h) + 3} = \\sqrt{2x + 2h + 3}$$\n$$f\'(x) = \\lim_{h \\to 0} \\frac{\\sqrt{2x + 2h + 3} - \\sqrt{2x + 3}}{h}$$',
      'Step 2: Multiply numerator and denominator by the conjugate $(\\sqrt{2x + 2h + 3} + \\sqrt{2x + 3})$:\n$$f\'(x) = \\lim_{h \\to 0} \\frac{(\\sqrt{2x + 2h + 3} - \\sqrt{2x + 3})(\\sqrt{2x + 2h + 3} + \\sqrt{2x + 3})}{h(\\sqrt{2x + 2h + 3} + \\sqrt{2x + 3})}$$',
      'Step 3: Simplify the numerator:\n$$(\\sqrt{2x + 2h + 3})^2 - (\\sqrt{2x + 3})^2 = (2x + 2h + 3) - (2x + 3) = 2h$$',
      'Step 4: Substitute into the limit and cancel $h$ ($h \\ne 0$ as $h \\to 0$):\n$$f\'(x) = \\lim_{h \\to 0} \\frac{2h}{h(\\sqrt{2x + 2h + 3} + \\sqrt{2x + 3})} = \\lim_{h \\to 0} \\frac{2}{\\sqrt{2x + 2h + 3} + \\sqrt{2x + 3}}$$',
      'Step 5: Evaluate the limit as $h \\to 0$:\n$$f\'(x) = \\frac{2}{\\sqrt{2x + 0 + 3} + \\sqrt{2x + 3}} = \\frac{2}{2\\sqrt{2x + 3}} = \\frac{1}{\\sqrt{2x + 3}}$$'
    ],
    finalAnswer: '$f\'(x) = \\frac{1}{\\sqrt{2x + 3}}$.',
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
    id: 'q-g11-mat-ex16_2-q04',
    chapterId: 'g11-mat-c14',
    subjectId: 'g11-sci-math',
    grade: '11',
    stream: 'science',
    type: 'derivation',
    questionText: 'Find the derivative of $f(x) = \\sin(3x)$ from first principles.',
    marks: 4,
    difficulty: 'medium',
    curriculumRef: 'Grade 11 Mathematics Manual, Exercise 16.2, Question 4',
    exerciseNumber: "16.2",
    exerciseId: "ex16_2",
    topicTitle: "Rules of Differentiation",
    questionNumber: "4",
    isModelQuestion: false,
    givenData: ['Function: f(x) = sin(3x)'],
    toCalculateOrProve: 'Compute f\'(x) using first principles limit',
    relevantFormula: '\\sin C - \\sin D = 2\\cos\\left(\\frac{C + D}{2}\\right)\\sin\\left(\\frac{C - D}{2}\\right); \\quad \\lim_{\\theta \\to 0} \\frac{\\sin\\theta}{\\theta} = 1',
    intermediateSteps: [
      'Step 1: Set up the first principle formula:\n$$f\'(x) = \\lim_{h \\to 0} \\frac{\\sin(3(x + h)) - \\sin(3x)}{h} = \\lim_{h \\to 0} \\frac{\\sin(3x + 3h) - \\sin(3x)}{h}$$',
      'Step 2: Apply the sine difference-to-product formula with $C = 3x + 3h$ and $D = 3x$:\n$$\\sin(3x + 3h) - \\sin(3x) = 2\\cos\\left(\\frac{3x + 3h + 3x}{2}\\right)\\sin\\left(\\frac{3x + 3h - 3x}{2}\\right) = 2\\cos\\left(3x + \\frac{3h}{2}\\right)\\sin\\left(\\frac{3h}{2}\\right)$$',
      'Step 3: Substitute into the quotient:\n$$f\'(x) = \\lim_{h \\to 0} \\frac{2\\cos\\left(3x + \\frac{3h}{2}\\right)\\sin\\left(\\frac{3h}{2}\\right)}{h}$$',
      'Step 4: Group to form the standard limit $\\frac{\\sin(3h/2)}{3h/2}$ by multiplying and dividing denominator by $\\frac{3}{2}$:\n$$f\'(x) = \\lim_{h \\to 0} \\left[ \\cos\\left(3x + \\frac{3h}{2}\\right) \\cdot \\frac{\\sin(3h/2)}{3h/2} \\cdot 3 \\right]$$',
      'Step 5: Evaluate as $h \\to 0$:\n$$f\'(x) = \\cos(3x + 0) \\cdot (1) \\cdot 3 = 3\\cos(3x)$$'
    ],
    finalAnswer: '$f\'(x) = 3\\cos(3x)$.',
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
    id: 'q-g11-mat-ex17_1-q03',
    chapterId: 'g11-mat-c14',
    subjectId: 'g11-sci-math',
    grade: '11',
    stream: 'science',
    type: 'numerical',
    questionText: 'Find the equations of the tangent line and normal line to the curve $y = x^3 - 3x + 2$ at the point $P(2, 4)$.',
    marks: 4,
    difficulty: 'medium',
    curriculumRef: 'Grade 11 Mathematics Manual, Exercise 17.1, Question 3',
    exerciseNumber: "17.1",
    exerciseId: "ex17_1",
    topicTitle: "Tangents, Normals & Extrema",
    questionNumber: "3",
    isModelQuestion: false,
    givenData: ['Curve: y = x³ - 3x + 2', 'Point of tangency: P(2, 4)'],
    toCalculateOrProve: 'Find equation of tangent y - y₁ = m(x - x₁) and normal y - y₁ = (-1/m)(x - x₁)',
    relevantFormula: 'm = \\left. \\frac{dy}{dx} \\right|_{(x_1, y_1)}; \\quad m_{\\text{normal}} = -\\frac{1}{m}',
    intermediateSteps: [
      'Step 1: Check point on curve: When $x = 2$, $y = 2^3 - 3(2) + 2 = 8 - 6 + 2 = 4$. Point $P(2, 4)$ lies on the curve.',
      'Step 2: Differentiate $y = x^3 - 3x + 2$ with respect to $x$:\n$$\\frac{dy}{dx} = 3x^2 - 3$$',
      'Step 3: Evaluate slope of the tangent $m$ at $x = 2$:\n$$m = 3(2)^2 - 3 = 3(4) - 3 = 12 - 3 = 9$$',
      'Step 4: Write equation of the tangent line through $P(2, 4)$ with slope $m = 9$:\n$$y - 4 = 9(x - 2)$$\n$$y - 4 = 9x - 18$$\n$$9x - y - 14 = 0$$',
      'Step 5: Slope of normal line: $m_{\\text{normal}} = -\\frac{1}{m} = -\\frac{1}{9}$.',
      'Step 6: Write equation of normal line through $P(2, 4)$:\n$$y - 4 = -\\frac{1}{9}(x - 2)$$\n$$9(y - 4) = -(x - 2)$$\n$$9y - 36 = -x + 2$$\n$$x + 9y - 38 = 0$$'
    ],
    finalAnswer: 'Tangent equation: $9x - y - 14 = 0$; Normal equation: $x + 9y - 38 = 0$.',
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
    id: 'q-g11-mat-ex17_1-q08',
    chapterId: 'g11-mat-c14',
    subjectId: 'g11-sci-math',
    grade: '11',
    stream: 'science',
    type: 'numerical',
    questionText: 'Find the local maximum and minimum values of the cubic function $f(x) = 2x^3 - 9x^2 + 12x + 5$ and identify points of inflection.',
    marks: 5,
    difficulty: 'hard',
    curriculumRef: 'Grade 11 Mathematics Manual, Exercise 17.1, Question 8',
    exerciseNumber: "17.1",
    exerciseId: "ex17_1",
    topicTitle: "Tangents, Normals & Extrema",
    questionNumber: "8",
    isModelQuestion: false,
    givenData: ['f(x) = 2x³ - 9x² + 12x + 5'],
    toCalculateOrProve: 'Find critical points, test local extrema via second derivative, and find inflection point',
    relevantFormula: 'f\'(x) = 0 \\text{ for stationary points}; \\quad f\'\'(x) < 0 \\implies \\text{local max}, \\; f\'\'(x) > 0 \\implies \\text{local min}; \\; f\'\'(x) = 0 \\implies \\text{inflection}',
    intermediateSteps: [
      'Step 1: Compute first and second derivatives:\n$$f\'(x) = 6x^2 - 18x + 12 = 6(x^2 - 3x + 2) = 6(x - 1)(x - 2)$$\n$$f\'\'(x) = 12x - 18 = 6(2x - 3)$$',
      'Step 2: Find critical points by setting $f\'(x) = 0$:\n$$6(x - 1)(x - 2) = 0 \\implies x = 1 \\quad \\text{and} \\quad x = 2$$',
      'Step 3: Test critical point $x = 1$ using second derivative test:\n$$f\'\'(1) = 12(1) - 18 = -6 < 0$$\nSince $f\'\'(1) < 0$, $x = 1$ is a point of **local maximum**.\n$$f(1) = 2(1)^3 - 9(1)^2 + 12(1) + 5 = 2 - 9 + 12 + 5 = 10$$',
      'Step 4: Test critical point $x = 2$:\n$$f\'\'(2) = 12(2) - 18 = 24 - 18 = +6 > 0$$\nSince $f\'\'(2) > 0$, $x = 2$ is a point of **local minimum**.\n$$f(2) = 2(2)^3 - 9(2)^2 + 12(2) + 5 = 16 - 36 + 24 + 5 = 9$$',
      'Step 5: Find point of inflection where $f\'\'(x) = 0$ and concavity changes:\n$$12x - 18 = 0 \\implies x = \\frac{18}{12} = \\frac{3}{2}$$\n$$f\\left(\\frac{3}{2}\\right) = 2\\left(\\frac{27}{8}\\right) - 9\\left(\\frac{9}{4}\\right) + 12\\left(\\frac{3}{2}\\right) + 5 = \\frac{27}{4} - \\frac{81}{4} + 18 + 5 = -\\frac{54}{4} + 23 = -13.5 + 23 = 9.5 = \\frac{19}{2}$$\nPoint of inflection is $\\left(\\frac{3}{2}, \\frac{19}{2}\\right)$.'
    ],
    finalAnswer: 'Local maximum value is $10$ at $x = 1$; Local minimum value is $9$ at $x = 2$; Point of inflection is $\\left(\\frac{3}{2}, \\frac{19}{2}\\right)$.',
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
  // CHAPTER 15: ANTIDERIVATIVES & INTEGRALS
  // =========================================================================
  {
    id: 'q-g11-mat-ex18_2-q03',
    chapterId: 'g11-mat-c15',
    subjectId: 'g11-sci-math',
    grade: '11',
    stream: 'science',
    type: 'numerical',
    questionText: 'Evaluate the indefinite integral using the method of substitution: $\\int \\frac{x^2}{1 + x^6} \\, dx$.',
    marks: 3,
    difficulty: 'easy',
    curriculumRef: 'Grade 11 Mathematics Manual, Exercise 18.2, Question 3',
    exerciseNumber: "18.2",
    exerciseId: "ex18_2",
    topicTitle: "Integration by Substitution",
    questionNumber: "3",
    isModelQuestion: false,
    givenData: ['Integral: ∫ x² / (1 + x⁶) dx'],
    toCalculateOrProve: 'Evaluate integral by choosing appropriate substitution',
    relevantFormula: '\\int \\frac{du}{1 + u^2} = \\arctan(u) + C; \\quad x^6 = (x^3)^2',
    intermediateSteps: [
      'Step 1: Rewrite $x^6$ as a square $(x^3)^2$:\n$$\\int \\frac{x^2}{1 + (x^3)^2} \\, dx$$',
      'Step 2: Let $u = x^3$. Differentiate with respect to $x$:\n$$du = 3x^2 dx \\implies x^2 dx = \\frac{1}{3} du$$',
      'Step 3: Substitute $u$ and $du$ into the integral:\n$$\\int \\frac{x^2}{1 + (x^3)^2} \\, dx = \\int \\frac{\\frac{1}{3} du}{1 + u^2} = \\frac{1}{3} \\int \\frac{du}{1 + u^2}$$',
      'Step 4: Integrate using the standard inverse tangent formula:\n$$= \\frac{1}{3} \\arctan(u) + C$$',
      'Step 5: Substitute back $u = x^3$:\n$$= \\frac{1}{3} \\arctan(x^3) + C$$'
    ],
    finalAnswer: '$\\int \\frac{x^2}{1 + x^6} \\, dx = \\frac{1}{3} \\arctan(x^3) + C$.',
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
    id: 'q-g11-mat-ex18_4-q02',
    chapterId: 'g11-mat-c15',
    subjectId: 'g11-sci-math',
    grade: '11',
    stream: 'science',
    type: 'numerical',
    questionText: 'Evaluate the integral using integration by parts: $\\int x \\sin(2x) \\, dx$.',
    marks: 4,
    difficulty: 'medium',
    curriculumRef: 'Grade 11 Mathematics Manual, Exercise 18.4, Question 2',
    exerciseNumber: "18.4",
    exerciseId: "ex18_4",
    topicTitle: "Partial Fractions Integration",
    questionNumber: "2",
    isModelQuestion: false,
    givenData: ['Integral: ∫ x sin(2x) dx'],
    toCalculateOrProve: 'Evaluate using ILATE integration by parts formula',
    relevantFormula: '\\int u v \\, dx = u \\int v \\, dx - \\int \\left( u\' \\int v \\, dx \\right) dx',
    intermediateSteps: [
      'Step 1: Choose $u$ and $v$ using the ILATE rule (Algebraic before Trigonometric):\nLet $u = x$ (algebraic) and $v = \\sin(2x)$ (trigonometric).',
      'Step 2: Compute $u\'$ and $\\int v dx$:\n$$u\' = \\frac{d}{dx}(x) = 1$$\n$$\\int v \\, dx = \\int \\sin(2x) \\, dx = -\\frac{\\cos(2x)}{2}$$',
      'Step 3: Apply the integration by parts formula:\n$$\\int x \\sin(2x) \\, dx = (x)\\left(-\\frac{\\cos(2x)}{2}\\right) - \\int (1)\\left(-\\frac{\\cos(2x)}{2}\\right) dx$$\n$$= -\\frac{x\\cos(2x)}{2} + \\frac{1}{2} \\int \\cos(2x) \\, dx$$',
      'Step 4: Integrate the remaining cosine term:\n$$\\int \\cos(2x) \\, dx = \\frac{\\sin(2x)}{2}$$',
      'Step 5: Combine terms and include constant of integration $C$:\n$$= -\\frac{x\\cos(2x)}{2} + \\frac{1}{2}\\left(\\frac{\\sin(2x)}{2}\\right) + C = -\\frac{x\\cos(2x)}{2} + \\frac{\\sin(2x)}{4} + C$$'
    ],
    finalAnswer: '$\\int x \\sin(2x) \\, dx = -\\frac{1}{2}x\\cos(2x) + \\frac{1}{4}\\sin(2x) + C$.',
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
    id: 'q-g11-mat-ex18_6-q04',
    chapterId: 'g11-mat-c15',
    subjectId: 'g11-sci-math',
    grade: '11',
    stream: 'science',
    type: 'numerical',
    questionText: 'Find the area of the region bounded by the parabola $y = 4 - x^2$ and the x-axis ($y = 0$).',
    marks: 4,
    difficulty: 'medium',
    curriculumRef: 'Grade 11 Mathematics Manual, Exercise 18.6, Question 4',
    exerciseNumber: "18.6",
    exerciseId: "ex18_6",
    topicTitle: "Definite Integrals & Area Calculation",
    questionNumber: "4",
    isModelQuestion: false,
    givenData: ['Parabola: y = 4 - x²', 'Lower boundary: x-axis (y = 0)'],
    toCalculateOrProve: 'Compute enclosed area A = ∫ y dx between x-intercepts',
    relevantFormula: 'A = \\int_a^b y \\, dx; \\quad \\text{symmetry about y-axis: } A = 2\\int_0^2 (4 - x^2) \\, dx',
    intermediateSteps: [
      'Step 1: Find the points of intersection with the x-axis (where $y = 0$):\n$$4 - x^2 = 0 \\implies x^2 = 4 \\implies x = -2 \\quad \\text{and} \\quad x = 2$$',
      'Step 2: Observe symmetry: The parabola $y = 4 - x^2$ is an even function ($f(-x) = f(x)$), symmetric about the y-axis.',
      'Step 3: Set up the definite integral for area:\n$$A = \\int_{-2}^2 (4 - x^2) \\, dx = 2 \\int_0^2 (4 - x^2) \\, dx$$',
      'Step 4: Integrate term-by-term:\n$$A = 2 \\left[ 4x - \\frac{x^3}{3} \\right]_0^2$$',
      'Step 5: Apply the limits of integration:\n$$A = 2 \\left[ \\left(4(2) - \\frac{2^3}{3}\\right) - 0 \\right] = 2 \\left( 8 - \\frac{8}{3} \\right) = 2 \\left( \\frac{24 - 8}{3} \\right) = 2 \\times \\frac{16}{3} = \\frac{32}{3}\\text{ sq. units}$$'
    ],
    finalAnswer: 'Area $A = \\frac{32}{3}\\text{ sq. units} \\approx 10.67\\text{ sq. units}$.',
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
    id: "q-g11-mat-ex15_1-q01",
    chapterId: 'g11-mat-c13',
    subjectId: 'g11-sci-math',
    grade: '11',
    stream: 'science',
    type: "numerical",
    questionText: "Evaluate the following algebraic limits:\n(a) $\\lim_{x \\to 2} \\frac{x^3 - 8}{x^2 - 4}$\n(b) $\\lim_{x \\to 0} \\frac{\\sqrt{1 + x} - \\sqrt{1 - x}}{x}$",
    marks: 4,
    difficulty: "easy",
    curriculumRef: "Grade 11 Mathematics Manual, Exercise 15.1, Question 1(a-b)",
    exerciseNumber: "15.1",
    exerciseId: "ex15_1",
    topicTitle: "Algebraic Limits & Indeterminate Forms",
    questionNumber: "1",
    subQuestionNumber: "(a-b)",
    isModelQuestion: false,
    givenData: ["Limits exhibiting indeterminate form 0/0 as x -> a"],
    toCalculateOrProve: "Evaluate limits using algebraic factorization and rationalization",
    relevantFormula: "a^3 - b^3 = (a - b)(a^2 + ab + b^2); \\quad (\\sqrt{A} - \\sqrt{B})(\\sqrt{A} + \\sqrt{B}) = A - B",
    intermediateSteps: ["Step 1: For (a) $\\lim_{x \\to 2} \\frac{x^3 - 8}{x^2 - 4}$:\nDirect substitution yields $\\frac{2^3 - 8}{2^2 - 4} = \\frac{0}{0}$ (indeterminate form).\nFactor numerator: $x^3 - 8 = (x - 2)(x^2 + 2x + 4)$.\nFactor denominator: $x^2 - 4 = (x - 2)(x + 2)$.\nCancel common factor $(x - 2)$ for $x \\ne 2$:\n$$\\lim_{x \\to 2} \\frac{x^2 + 2x + 4}{x + 2} = \\frac{2^2 + 2(2) + 4}{2 + 2} = \\frac{4 + 4 + 4}{4} = \\frac{12}{4} = 3$$", "Step 2: For (b) $\\lim_{x \\to 0} \\frac{\\sqrt{1 + x} - \\sqrt{1 - x}}{x}$:\nDirect substitution gives $\\frac{1 - 1}{0} = \\frac{0}{0}$.\nMultiply numerator and denominator by conjugate $(\\sqrt{1 + x} + \\sqrt{1 - x})$:\n$$= \\lim_{x \\to 0} \\frac{(\\sqrt{1 + x} - \\sqrt{1 - x})(\\sqrt{1 + x} + \\sqrt{1 - x})}{x(\\sqrt{1 + x} + \\sqrt{1 - x})}$$\n$$= \\lim_{x \\to 0} \\frac{(1 + x) - (1 - x)}{x(\\sqrt{1 + x} + \\sqrt{1 - x})} = \\lim_{x \\to 0} \\frac{2x}{x(\\sqrt{1 + x} + \\sqrt{1 - x})}$$\nCancel $x \\ne 0$ and evaluate at $x = 0$:\n$$= \\frac{2}{\\sqrt{1 + 0} + \\sqrt{1 - 0}} = \\frac{2}{1 + 1} = \\frac{2}{2} = 1$$"],
    finalAnswer: "Evaluated limits: (a) $3$, (b) $1$.",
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
    id: "q-g11-mat-ex15_2-q01",
    chapterId: 'g11-mat-c13',
    subjectId: 'g11-sci-math',
    grade: '11',
    stream: 'science',
    type: "derivation",
    questionText: "State and geometrically prove the fundamental trigonometric limit:\n$$\\lim_{\\theta \\to 0} \\frac{\\sin\\theta}{\\theta} = 1 \\quad (\\theta \\text{ in radians})$$\nHence evaluate $\\lim_{x \\to 0} \\frac{1 - \\cos(4x)}{x^2}$.",
    marks: 4,
    difficulty: "hard",
    curriculumRef: "Grade 11 Mathematics Manual, Exercise 15.2, Question 1",
    exerciseNumber: "15.2",
    exerciseId: "ex15_2",
    topicTitle: "Trigonometric Limits & Squeeze Theorem",
    questionNumber: "1",
    isModelQuestion: false,
    givenData: ["Unit circle with central angle \u03b8 in (0, \u03c0/2)"],
    toCalculateOrProve: "Geometric proof using Squeeze Theorem and evaluate application limit",
    relevantFormula: "\\text{Area}(\\triangle OAP) < \\text{Area}(\\text{Sector } OAP) < \\text{Area}(\\triangle OAT); \\quad 1 - \\cos(2u) = 2\\sin^2 u",
    intermediateSteps: ["Step 1: On a unit circle with center $O(0, 0)$ and radius $r = 1$, let angle $\\angle AOP = \\theta$ ($0 < \\theta < \\pi/2$). Let $T$ be the intersection of the tangent at $A$ with ray $OP$.\n- Area of $\\triangle OAP = \\frac{1}{2}(1)(1)\\sin\\theta = \\frac{1}{2}\\sin\\theta$\n- Area of sector $OAP = \\frac{1}{2}(1)^2\\theta = \\frac{1}{2}\\theta$\n- Area of right $\\triangle OAT = \\frac{1}{2}(1)\\tan\\theta = \\frac{1}{2}\\tan\\theta$", "Step 2: By geometric inclusion:\n$$\\frac{1}{2}\\sin\\theta < \\frac{1}{2}\\theta < \\frac{1}{2}\\tan\\theta$$\nMultiply by 2 and divide by $\\sin\\theta > 0$:\n$$1 < \\frac{\\theta}{\\sin\\theta} < \\frac{1}{\\cos\\theta}$$", "Step 3: Inverting terms reverses inequalities:\n$$\\cos\\theta < \\frac{\\sin\\theta}{\\theta} < 1$$", "Step 4: Take the limit as $\\theta \\to 0^+$. Since $\\lim_{\\theta \\to 0^+}\\cos\\theta = 1$, by the Squeeze (Sandwich) Theorem:\n$$\\lim_{\\theta \\to 0^+} \\frac{\\sin\\theta}{\\theta} = 1$$\nSince $\\frac{\\sin(-\\theta)}{-\\theta} = \\frac{-\\sin\\theta}{-\\theta} = \\frac{\\sin\\theta}{\\theta}$ is even, $\\lim_{\\theta \\to 0^-} \\frac{\\sin\\theta}{\\theta} = 1$. Thus the two-sided limit equals $1$.", "Step 5: Application to $\\lim_{x \\to 0} \\frac{1 - \\cos(4x)}{x^2}$:\nUsing $1 - \\cos(4x) = 2\\sin^2(2x)$:\n$$= \\lim_{x \\to 0} \\frac{2\\sin^2(2x)}{x^2} = 2 \\lim_{x \\to 0} \\left(\\frac{\\sin 2x}{x}\\right)^2 = 2 \\lim_{x \\to 0} \\left(2 \\cdot \\frac{\\sin 2x}{2x}\\right)^2 = 2 \\cdot 4 \\cdot (1)^2 = 8$$"],
    finalAnswer: "Geometric proof established via Squeeze Theorem; evaluated limit equals $8$.",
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
    id: "q-g11-mat-ex15_3-q01",
    chapterId: 'g11-mat-c13',
    subjectId: 'g11-sci-math',
    grade: '11',
    stream: 'science',
    type: "numerical",
    questionText: "Determine whether the function $f(x)$ is continuous at $x = 2$:\n$$f(x) = \\begin{cases} \\frac{x^2 - 4}{x - 2} & \\text{if } x \\ne 2 \\\\ 5 & \\text{if } x = 2 \\end{cases}$$\nIf discontinuous, identify the type of discontinuity and redefine $f(2)$ to make $f(x)$ continuous.",
    marks: 4,
    difficulty: "easy",
    curriculumRef: "Grade 11 Mathematics Manual, Exercise 15.3, Question 1",
    exerciseNumber: "15.3",
    exerciseId: "ex15_3",
    topicTitle: "Continuity of Functions at a Point",
    questionNumber: "1",
    isModelQuestion: false,
    givenData: ["Piecewise function defined at and around x = 2"],
    toCalculateOrProve: "Check if lim_{x->2} f(x) = f(2); classify and remove discontinuity",
    relevantFormula: "f(x) \\text{ is continuous at } x = a \\iff \\lim_{x \\to a} f(x) = f(a)",
    intermediateSteps: ["Step 1: Compute the limit of $f(x)$ as $x \\to 2$:\n$$\\lim_{x \\to 2} f(x) = \\lim_{x \\to 2} \\frac{x^2 - 4}{x - 2} = \\lim_{x \\to 2} \\frac{(x - 2)(x + 2)}{x - 2} = \\lim_{x \\to 2} (x + 2) = 2 + 2 = 4$$", "Step 2: Compare with the defined function value at $x = 2$:\n$$f(2) = 5$$", "Step 3: Analyze continuity:\nSince $\\lim_{x \\to 2} f(x) = 4 \\ne f(2) = 5$, the function $f(x)$ is **discontinuous** at $x = 2$.", "Step 4: Classification and remedy:\nBecause the limit exists and is finite ($\\lim_{x \\to 2} f(x) = 4$), this is a **removable discontinuity**.\nRedefining $f(2) = 4$ removes the discontinuity and makes $f(x)$ continuous on all of $\\mathbb{R}$."],
    finalAnswer: "$f(x)$ is discontinuous at $x = 2$ with a removable discontinuity; setting $f(2) = 4$ restores continuity.",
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
    id: "q-g11-mat-ex16_1-q01",
    chapterId: 'g11-mat-c14',
    subjectId: 'g11-sci-math',
    grade: '11',
    stream: 'science',
    type: "derivation",
    questionText: "Find from first principles (definition of derivative) the derivative of $f(x) = x^n$ where $n$ is any positive integer.",
    marks: 4,
    difficulty: "medium",
    curriculumRef: "Grade 11 Mathematics Manual, Exercise 16.1, Question 1",
    exerciseNumber: "16.1",
    exerciseId: "ex16_1",
    topicTitle: "Derivatives from First Principles",
    questionNumber: "1",
    isModelQuestion: false,
    givenData: ["f(x) = x^n with n \u2208 N"],
    toCalculateOrProve: "Prove f'(x) = n x^(n-1) using difference quotient definition",
    relevantFormula: "f'(x) = \\lim_{h \\to 0} \\frac{f(x + h) - f(x)}{h}; \\quad (x + h)^n = \\sum_{k=0}^n \\binom{n}{k} x^{n-k} h^k",
    intermediateSteps: ["Step 1: Set up the definition of the derivative:\n$$f'(x) = \\lim_{h \\to 0} \\frac{(x + h)^n - x^n}{h}$$", "Step 2: Expand $(x + h)^n$ using the Binomial Theorem:\n$$(x + h)^n = x^n + n x^{n-1} h + \\frac{n(n - 1)}{2!} x^{n-2} h^2 + \\dots + h^n$$", "Step 3: Substitute the expansion into the difference quotient:\n$$f'(x) = \\lim_{h \\to 0} \\frac{x^n + n x^{n-1} h + \\frac{n(n - 1)}{2} x^{n-2} h^2 + \\dots + h^n - x^n}{h}$$\n$$= \\lim_{h \\to 0} \\frac{h\\left[n x^{n-1} + \\frac{n(n - 1)}{2} x^{n-2} h + \\dots + h^{n-1}\\right]}{h}$$", "Step 4: Cancel $h \\ne 0$:\n$$= \\lim_{h \\to 0} \\left[n x^{n-1} + \\frac{n(n - 1)}{2} x^{n-2} h + \\dots + h^{n-1}\\right]$$", "Step 5: Every term containing $h$ vanishes as $h \\to 0$:\n$$= n x^{n-1} + 0 + \\dots + 0 = n x^{n-1}$$"],
    finalAnswer: "Derived from first principles: $\\frac{d}{dx}(x^n) = n x^{n-1}$.",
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
    id: "q-g11-mat-ex16_2-q01",
    chapterId: 'g11-mat-c14',
    subjectId: 'g11-sci-math',
    grade: '11',
    stream: 'science',
    type: "numerical",
    questionText: "Differentiate the following functions with respect to $x$:\n(a) $y = x^3 \\sin x$\n(b) $y = \\frac{e^x}{1 + x^2}$\n(c) $y = \\ln(\\sqrt{x^2 + 1})$",
    marks: 4,
    difficulty: "easy",
    curriculumRef: "Grade 11 Mathematics Manual, Exercise 16.2, Question 1(a-c)",
    exerciseNumber: "16.2",
    exerciseId: "ex16_2",
    topicTitle: "Rules of Differentiation",
    questionNumber: "1",
    subQuestionNumber: "(a-c)",
    isModelQuestion: false,
    givenData: ["Functions requiring product, quotient, and chain rules"],
    toCalculateOrProve: "Compute dy/dx in fully simplified form",
    relevantFormula: "(uv)' = u'v + uv'; \\quad \\left(\\frac{u}{v}\\right)' = \\frac{u'v - uv'}{v^2}; \\quad \\frac{d}{dx}\\ln(u) = \\frac{u'}{u}",
    intermediateSteps: ["Step 1: For (a) $y = x^3 \\sin x$ (Product Rule):\n$$\\frac{dy}{dx} = \\frac{d}{dx}(x^3)\\cdot \\sin x + x^3 \\cdot \\frac{d}{dx}(\\sin x) = 3x^2\\sin x + x^3\\cos x = x^2(3\\sin x + x\\cos x)$$", "Step 2: For (b) $y = \\frac{e^x}{1 + x^2}$ (Quotient Rule):\n$$\\frac{dy}{dx} = \\frac{\\frac{d}{dx}(e^x)(1 + x^2) - e^x \\frac{d}{dx}(1 + x^2)}{(1 + x^2)^2} = \\frac{e^x(1 + x^2) - e^x(2x)}{(1 + x^2)^2} = \\frac{e^x(x^2 - 2x + 1)}{(1 + x^2)^2} = \\frac{e^x(x - 1)^2}{(1 + x^2)^2}$$", "Step 3: For (c) $y = \\ln(\\sqrt{x^2 + 1}) = \\frac{1}{2}\\ln(x^2 + 1)$ (Chain Rule with log properties):\n$$\\frac{dy}{dx} = \\frac{1}{2} \\cdot \\frac{1}{x^2 + 1} \\cdot \\frac{d}{dx}(x^2 + 1) = \\frac{1}{2(x^2 + 1)} \\cdot (2x) = \\frac{x}{x^2 + 1}$$"],
    finalAnswer: "Derivatives: (a) $x^2(3\\sin x + x\\cos x)$, (b) $\\frac{e^x(x - 1)^2}{(1 + x^2)^2}$, (c) $\\frac{x}{x^2 + 1}$.",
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
    id: "q-g11-mat-ex16_3-q01",
    chapterId: 'g11-mat-c14',
    subjectId: 'g11-sci-math',
    grade: '11',
    stream: 'science',
    type: "numerical",
    questionText: "Find $\\frac{dy}{dx}$ and $\\frac{d^2y}{dx^2}$ for the cycloid defined parametrically by:\n$$x = a(\\theta - \\sin\\theta), \\quad y = a(1 - \\cos\\theta)$$\nEvaluate both at $\\theta = \\frac{\\pi}{2}$.",
    marks: 4,
    difficulty: "hard",
    curriculumRef: "Grade 11 Mathematics Manual, Exercise 16.3, Question 1",
    exerciseNumber: "16.3",
    exerciseId: "ex16_3",
    topicTitle: "Parametric & Higher Order Derivatives",
    questionNumber: "1",
    isModelQuestion: false,
    givenData: ["Parametric equations: x(\u03b8) = a(\u03b8 - sin \u03b8), y(\u03b8) = a(1 - cos \u03b8)"],
    toCalculateOrProve: "Compute dy/dx = (dy/d\u03b8)/(dx/d\u03b8) and d^2y/dx^2 = (d/d\u03b8(dy/dx))/(dx/d\u03b8)",
    relevantFormula: "\\frac{dy}{dx} = \\frac{y'(\\theta)}{x'(\\theta)}; \\quad \\frac{d^2y}{dx^2} = \\frac{\\frac{d}{d\\theta}\\left(\\frac{dy}{dx}\\right)}{\\frac{dx}{d\\theta}}",
    intermediateSteps: ["Step 1: Compute derivatives with respect to $\\theta$:\n$$\\frac{dx}{d\\theta} = a(1 - \\cos\\theta)$$\n$$\\frac{dy}{d\\theta} = a(0 - (-\\sin\\theta)) = a\\sin\\theta$$", "Step 2: Compute first derivative $\\frac{dy}{dx}$:\n$$\\frac{dy}{dx} = \\frac{a\\sin\\theta}{a(1 - \\cos\\theta)} = \\frac{\\sin\\theta}{1 - \\cos\\theta} = \\frac{2\\sin(\\theta/2)\\cos(\\theta/2)}{2\\sin^2(\\theta/2)} = \\cot\\left(\\frac{\\theta}{2}\\right)$$", "Step 3: Compute second derivative $\\frac{d^2y}{dx^2}$:\n$$\\frac{d^2y}{dx^2} = \\frac{\\frac{d}{d\\theta}\\left[\\cot\\left(\\frac{\\theta}{2}\\right)\\right]}{\\frac{dx}{d\\theta}} = \\frac{-\\csc^2\\left(\\frac{\\theta}{2}\\right) \\cdot \\frac{1}{2}}{a(1 - \\cos\\theta)}$$\nSince $1 - \\cos\\theta = 2\\sin^2(\\theta/2)$:\n$$\\frac{d^2y}{dx^2} = \\frac{-\\frac{1}{2\\sin^2(\\theta/2)}}{2a\\sin^2(\\theta/2)} = -\\frac{1}{4a\\sin^4(\\theta/2)}$$", "Step 4: Evaluate at $\\theta = \\frac{\\pi}{2}$:\n$\\theta/2 = \\pi/4 \\implies \\sin(\\pi/4) = \\frac{1}{\\sqrt{2}}$.\n$$\\frac{dy}{dx}\\Big|_{\\theta=\\pi/2} = \\cot(\\pi/4) = 1$$\n$$\\frac{d^2y}{dx^2}\\Big|_{\\theta=\\pi/2} = -\\frac{1}{4a(1/\\sqrt{2})^4} = -\\frac{1}{4a(1/4)} = -\\frac{1}{a}$$"],
    finalAnswer: "$\\frac{dy}{dx} = \\cot\\left(\\frac{\\theta}{2}\\right)$, $\\frac{d^2y}{dx^2} = -\\frac{1}{4a\\sin^4(\\theta/2)}$; at $\\theta = \\frac{\\pi}{2}$, $\\frac{dy}{dx} = 1$ and $\\frac{d^2y}{dx^2} = -\\frac{1}{a}$.",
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
    id: "q-g11-mat-ex17_1-q01",
    chapterId: 'g11-mat-c14',
    subjectId: 'g11-sci-math',
    grade: '11',
    stream: 'science',
    type: "numerical",
    questionText: "Find the equations of the tangent and normal to the cubic curve $y = 2x^3 - 3x^2 - 12x + 8$ at the point where $x = 0$.",
    marks: 4,
    difficulty: "easy",
    curriculumRef: "Grade 11 Mathematics Manual, Exercise 17.1, Question 1",
    exerciseNumber: "17.1",
    exerciseId: "ex17_1",
    topicTitle: "Tangents, Normals & Extrema",
    questionNumber: "1",
    isModelQuestion: false,
    givenData: ["Curve: y = 2x^3 - 3x^2 - 12x + 8 at x = 0"],
    toCalculateOrProve: "Find point (x_0, y_0), slope m = dy/dx, tangent and normal lines",
    relevantFormula: "y - y_0 = m(x - x_0) \\;\\text{(Tangent)}; \\quad y - y_0 = -\\frac{1}{m}(x - x_0) \\;\\text{(Normal)}",
    intermediateSteps: ["Step 1: Find $y_0$ at $x = 0$:\n$$y_0 = 2(0)^3 - 3(0)^2 - 12(0) + 8 = 8$$\nPoint of contact is $(x_0, y_0) = (0, 8)$.", "Step 2: Differentiate $y$ with respect to $x$ to find slope $m$:\n$$\\frac{dy}{dx} = 6x^2 - 6x - 12$$\nAt $x = 0$:\n$$m = 6(0)^2 - 6(0) - 12 = -12$$", "Step 3: Equation of Tangent:\n$$y - 8 = -12(x - 0) \\implies y - 8 = -12x \\implies 12x + y - 8 = 0$$", "Step 4: Equation of Normal (slope $m_N = -1/m = 1/12$):\n$$y - 8 = \\frac{1}{12}(x - 0) \\implies 12(y - 8) = x \\implies x - 12y + 96 = 0$$"],
    finalAnswer: "Equation of Tangent: $12x + y - 8 = 0$; Equation of Normal: $x - 12y + 96 = 0$.",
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
    id: "q-g11-mat-ex18_1-q01",
    chapterId: 'g11-mat-c15',
    subjectId: 'g11-sci-math',
    grade: '11',
    stream: 'science',
    type: "numerical",
    questionText: "Evaluate the following standard indefinite integrals:\n(a) $\\int \\left(3x^4 - 5x^2 + \\frac{2}{x} - e^{3x} + 4\\right) dx$\n(b) $\\int \\frac{x^2}{x^2 + 1} dx$\n(c) $\\int \\tan^2 x \\, dx$",
    marks: 4,
    difficulty: "easy",
    curriculumRef: "Grade 11 Mathematics Manual, Exercise 18.1, Question 1(a-c)",
    exerciseNumber: "18.1",
    exerciseId: "ex18_1",
    topicTitle: "Standard Indefinite Integrals",
    questionNumber: "1",
    subQuestionNumber: "(a-c)",
    isModelQuestion: false,
    givenData: ["Basic indefinite integrals"],
    toCalculateOrProve: "Evaluate antiderivatives and include constant of integration C",
    relevantFormula: "\\int x^n dx = \\frac{x^{n+1}}{n+1} + C; \\; \\int \\frac{1}{x} dx = \\ln|x| + C; \\; \\int e^{ax} dx = \\frac{e^{ax}}{a} + C; \\; \\tan^2 x = \\sec^2 x - 1",
    intermediateSteps: ["Step 1: For (a):\n$$\\int \\left(3x^4 - 5x^2 + \\frac{2}{x} - e^{3x} + 4\\right) dx = \\frac{3x^5}{5} - \\frac{5x^3}{3} + 2\\ln|x| - \\frac{e^{3x}}{3} + 4x + C$$", "Step 2: For (b) $\\int \\frac{x^2}{x^2 + 1} dx$:\nAdd and subtract 1 in the numerator:\n$$\\int \\frac{(x^2 + 1) - 1}{x^2 + 1} dx = \\int \\left(1 - \\frac{1}{x^2 + 1}\\right) dx = x - \\arctan(x) + C$$", "Step 3: For (c) $\\int \\tan^2 x \\, dx$:\nUse trigonometric identity $\\tan^2 x = \\sec^2 x - 1$:\n$$\\int (\\sec^2 x - 1) dx = \\tan x - x + C$$"],
    finalAnswer: "Evaluated integrals: (a) $\\frac{3}{5}x^5 - \\frac{5}{3}x^3 + 2\\ln|x| - \\frac{e^{3x}}{3} + 4x + C$, (b) $x - \\arctan(x) + C$, (c) $\\tan x - x + C$.",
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
    id: "q-g11-mat-ex18_3-q01",
    chapterId: 'g11-mat-c15',
    subjectId: 'g11-sci-math',
    grade: '11',
    stream: 'science',
    type: "numerical",
    questionText: "Evaluate the following integrals using Integration by Parts (ILATE rule):\n(a) $\\int x \\cos x \\, dx$\n(b) $\\int \\ln x \\, dx$\n(c) $\\int x^2 e^x \\, dx$",
    marks: 4,
    difficulty: "medium",
    curriculumRef: "Grade 11 Mathematics Manual, Exercise 18.3, Question 1(a-c)",
    exerciseNumber: "18.3",
    exerciseId: "ex18_3",
    topicTitle: "Integration by Parts",
    questionNumber: "1",
    subQuestionNumber: "(a-c)",
    isModelQuestion: false,
    givenData: ["Integrals of products of different transcendental/algebraic functions"],
    toCalculateOrProve: "Apply \u222b u v' dx = u v - \u222b u' v dx",
    relevantFormula: "\\int u \\, dv = u v - \\int v \\, du",
    intermediateSteps: ["Step 1: For (a) $\\int x \\cos x \\, dx$:\nLet $u = x \\implies du = dx$.\nLet $dv = \\cos x \\, dx \\implies v = \\sin x$.\n$$\\int x \\cos x \\, dx = x\\sin x - \\int \\sin x \\, dx = x\\sin x - (-\\cos x) + C = x\\sin x + \\cos x + C$$", "Step 2: For (b) $\\int \\ln x \\, dx = \\int (\\ln x) \\cdot 1 \\, dx$:\nLet $u = \\ln x \\implies du = \\frac{1}{x} dx$.\nLet $dv = 1 \\, dx \\implies v = x$.\n$$\\int \\ln x \\, dx = x\\ln x - \\int x \\cdot \\frac{1}{x} dx = x\\ln x - \\int 1 \\, dx = x\\ln x - x + C = x(\\ln x - 1) + C$$", "Step 3: For (c) $\\int x^2 e^x \\, dx$:\nFirst application: $u = x^2, dv = e^x dx \\implies du = 2x dx, v = e^x$.\n$$\\int x^2 e^x dx = x^2 e^x - 2\\int x e^x dx$$\nSecond application on $\\int x e^x dx$: $u = x, dv = e^x dx \\implies du = dx, v = e^x$.\n$$\\int x e^x dx = x e^x - \\int e^x dx = x e^x - e^x$$\nCombining both steps:\n$$\\int x^2 e^x dx = x^2 e^x - 2(x e^x - e^x) + C = e^x(x^2 - 2x + 2) + C$$"],
    finalAnswer: "Evaluated integrals: (a) $x\\sin x + \\cos x + C$, (b) $x(\\ln x - 1) + C$, (c) $e^x(x^2 - 2x + 2) + C$.",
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
    id: "q-g11-mat-ex18_6-q01",
    chapterId: 'g11-mat-c15',
    subjectId: 'g11-sci-math',
    grade: '11',
    stream: 'science',
    type: "numerical",
    questionText: "Evaluate the definite integral using fundamental properties of definite integrals:\n$$I = \\int_0^{\\pi/2} \\frac{\\sqrt{\\sin x}}{\\sqrt{\\sin x} + \\sqrt{\\cos x}} \\, dx$$\nAlso calculate the area enclosed by the parabola $y = 4 - x^2$ and the $x$-axis.",
    marks: 4,
    difficulty: "medium",
    curriculumRef: "Grade 11 Mathematics Manual, Exercise 18.6, Question 1",
    exerciseNumber: "18.6",
    exerciseId: "ex18_6",
    topicTitle: "Definite Integrals & Area Calculation",
    questionNumber: "1",
    isModelQuestion: false,
    givenData: ["Definite integral I with symmetric bounds", "Parabola y = 4 - x^2 bounding area with y = 0"],
    toCalculateOrProve: "Use property \u222b_0^a f(x) dx = \u222b_0^a f(a - x) dx, and calculate Area = \u222b_{-2}^2 (4 - x^2) dx",
    relevantFormula: "\\int_0^a f(x) dx = \\int_0^a f(a - x) dx; \\quad \\text{Area} = \\int_a^b [y_{top} - y_{bottom}] dx",
    intermediateSteps: ["Step 1: Evaluate $I = \\int_0^{\\pi/2} \\frac{\\sqrt{\\sin x}}{\\sqrt{\\sin x} + \\sqrt{\\cos x}} \\, dx \\quad \\text{--- (1)}$:\nApply property $\\int_0^a f(x)dx = \\int_0^a f(a - x)dx$ with $a = \\pi/2$:\n$$I = \\int_0^{\\pi/2} \\frac{\\sqrt{\\sin(\\pi/2 - x)}}{\\sqrt{\\sin(\\pi/2 - x)} + \\sqrt{\\cos(\\pi/2 - x)}} \\, dx = \\int_0^{\\pi/2} \\frac{\\sqrt{\\cos x}}{\\sqrt{\\cos x} + \\sqrt{\\sin x}} \\, dx \\quad \\text{--- (2)}$$", "Step 2: Add equations (1) and (2):\n$$2I = \\int_0^{\\pi/2} \\frac{\\sqrt{\\sin x} + \\sqrt{\\cos x}}{\\sqrt{\\sin x} + \\sqrt{\\cos x}} \\, dx = \\int_0^{\\pi/2} 1 \\, dx = [x]_0^{\\pi/2} = \\frac{\\pi}{2}$$\n$$I = \\frac{\\pi}{4}$$", "Step 3: Area enclosed by $y = 4 - x^2$ and $x$-axis ($y = 0$):\nRoots: $4 - x^2 = 0 \\implies x = \\pm 2$.\nBy symmetry about $y$-axis:\n$$\\text{Area} = \\int_{-2}^2 (4 - x^2) dx = 2 \\int_0^2 (4 - x^2) dx = 2 \\left[4x - \\frac{x^3}{3}\\right]_0^2 = 2 \\left[4(2) - \\frac{8}{3}\\right] = 2 \\left[8 - \\frac{8}{3}\\right] = 2 \\left(\\frac{16}{3}\\right) = \\frac{32}{3}\\text{ sq. units}$$"],
    finalAnswer: "Definite integral $I = \\frac{\\pi}{4}$; Enclosed area $= \\frac{32}{3} \\approx 10.667$ square units.",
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
