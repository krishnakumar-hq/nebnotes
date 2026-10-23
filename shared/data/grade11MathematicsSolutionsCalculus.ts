import { SolvedQuestion } from '../types';

/**
 * Grade 11 Mathematics Solution Manual — Unit 6: Calculus
 * Covers Chapters 13 to 15:
 * - Chapter 13: Limits and Continuity (Exercises 15.1, 15.2, 15.3)
 * - Chapter 14: The Derivatives & Applications (Exercises 16.1, 16.2, 16.3, 17.1)
 * - Chapter 15: Antiderivatives & Integrals (Exercises 18.1, 18.2, 18.3, 18.4, 18.5, 18.6)
 *
 * All questions are strictly aligned with the NEB/CDC Grade 11 Mathematics curriculum.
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
  }
];
