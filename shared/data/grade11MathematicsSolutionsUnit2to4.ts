import { SolvedQuestion } from '../types';

/**
 * Grade 11 Mathematics Solution Manual — Units 2 to 4: Trigonometry, Coordinate Geometry & Vectors
 * Covers Chapters 8 to 12:
 * - Chapter 8: Inverse Circular Functions & Trigonometric Equations (Exercises 8.1, 8.2)
 * - Chapter 9: Analytic Geometry — Straight Lines (Exercise 9.1)
 * - Chapter 10: Pair of Straight Lines (Exercise 10.1)
 * - Chapter 11: Coordinates in Space & Planes (Exercises 11.1, 11.2)
 * - Chapter 12: Vectors & Vector Products (Exercise 12.1)
 *
 * All questions are strictly extracted from "A Complete Manual to BASIC MATHEMATICS GRADE XI",
 * with AI-verified, step-by-step intermediate calculations and textbook-quality KaTeX.
 */
export const GRADE11_MATH_SOLUTIONS_UNIT2TO4: SolvedQuestion[] = [
// =========================================================================
  // CHAPTER 8: TRIGONOMETRY (INVERSE CIRCULAR & TRIG EQUATIONS)
  // =========================================================================
  {
    id: 'q-g11-mat-ex8_1-q02',
    chapterId: 'g11-mat-c07',
    subjectId: 'g11-sci-math',
    grade: '11',
    stream: 'science',
    type: 'derivation',
    questionText: 'Prove that $\\tan^{-1}\\left(\\frac{1}{2}\\right) + \\tan^{-1}\\left(\\frac{1}{3}\\right) = \\frac{\\pi}{4}$.',
    marks: 3,
    difficulty: 'easy',
    curriculumRef: 'Grade 11 Mathematics Manual, Exercise 8.1, Question 2(a)',
    exerciseNumber: "8.1",
    exerciseId: "ex8_1",
    topicTitle: "Inverse Circular Functions & Identities",
    questionNumber: "2",
    subQuestionNumber: "(a)",
    isModelQuestion: false,
    givenData: ['LHS = tan⁻¹(1/2) + tan⁻¹(1/3)', 'x = 1/2 > 0, y = 1/3 > 0, xy = (1/2)(1/3) = 1/6 < 1'],
    toCalculateOrProve: 'Prove LHS = π/4',
    relevantFormula: '\\tan^{-1} x + \\tan^{-1} y = \\tan^{-1}\\left(\\frac{x + y}{1 - xy}\\right) \\quad \\text{for } xy < 1',
    intermediateSteps: [
      'Step 1: Check the applicability condition: Here $x = \\frac{1}{2}$ and $y = \\frac{1}{3}$. The product $xy = \\frac{1}{2} \\times \\frac{1}{3} = \\frac{1}{6} < 1$. Thus the principal formula applies without adding $\\pi$.',
      'Step 2: Substitute $x$ and $y$ into the identity:\n$$\\tan^{-1}\\left(\\frac{1}{2}\\right) + \\tan^{-1}\\left(\\frac{1}{3}\\right) = \\tan^{-1}\\left(\\frac{\\frac{1}{2} + \\frac{1}{3}}{1 - \\frac{1}{2} \\times \\frac{1}{3}}\\right)$$',
      'Step 3: Simplify numerator and denominator:\n$$\\text{Numerator: } \\frac{1}{2} + \\frac{1}{3} = \\frac{3 + 2}{6} = \\frac{5}{6}$$\n$$\\text{Denominator: } 1 - \\frac{1}{6} = \\frac{5}{6}$$',
      'Step 4: Compute the quotient:\n$$\\frac{5/6}{5/6} = 1$$',
      'Step 5: Evaluate the inverse tangent:\n$$\\tan^{-1}(1) = \\frac{\\pi}{4}$$',
      'Step 6: Therefore, $\\text{LHS} = \\frac{\\pi}{4} = \\text{RHS}$. Hence proved.'
    ],
    finalAnswer: 'Proved: $\\tan^{-1}\\left(\\frac{1}{2}\\right) + \\tan^{-1}\\left(\\frac{1}{3}\\right) = \\frac{\\pi}{4}$.',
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
    id: 'q-g11-mat-ex8_1-q07',
    chapterId: 'g11-mat-c07',
    subjectId: 'g11-sci-math',
    grade: '11',
    stream: 'science',
    type: 'derivation',
    questionText: 'Prove that $4\\tan^{-1}\\left(\\frac{1}{5}\\right) - \\tan^{-1}\\left(\\frac{1}{239}\\right) = \\frac{\\pi}{4}$ (Machin\'s Formula).',
    marks: 4,
    difficulty: 'hard',
    curriculumRef: 'Grade 11 Mathematics Manual, Exercise 8.1, Question 7',
    exerciseNumber: "8.1",
    exerciseId: "ex8_1",
    topicTitle: "Inverse Circular Functions & Identities",
    questionNumber: "7",
    isModelQuestion: false,
    givenData: ['LHS = 4 tan⁻¹(1/5) - tan⁻¹(1/239)'],
    toCalculateOrProve: 'Prove LHS = π/4',
    relevantFormula: '2\\tan^{-1} x = \\tan^{-1}\\left(\\frac{2x}{1 - x^2}\\right) \\quad \\text{for } |x| < 1; \\quad \\tan^{-1} u - \\tan^{-1} v = \\tan^{-1}\\left(\\frac{u - v}{1 + uv}\\right)',
    intermediateSteps: [
      'Step 1: Compute $2\\tan^{-1}\\left(\\frac{1}{5}\\right)$:\n$$2\\tan^{-1}\\left(\\frac{1}{5}\\right) = \\tan^{-1}\\left(\\frac{2(1/5)}{1 - (1/5)^2}\\right) = \\tan^{-1}\\left(\\frac{2/5}{24/25}\\right) = \\tan^{-1}\\left(\\frac{2}{5} \\times \\frac{25}{24}\\right) = \\tan^{-1}\\left(\\frac{5}{12}\\right)$$',
      'Step 2: Double again to obtain $4\\tan^{-1}\\left(\\frac{1}{5}\\right) = 2\\left[2\\tan^{-1}\\left(\\frac{1}{5}\\right)\\right] = 2\\tan^{-1}\\left(\\frac{5}{12}\\right)$:\n$$2\\tan^{-1}\\left(\\frac{5}{12}\\right) = \\tan^{-1}\\left(\\frac{2(5/12)}{1 - (5/12)^2}\\right) = \\tan^{-1}\\left(\\frac{5/6}{1 - 25/144}\\right) = \\tan^{-1}\\left(\\frac{5/6}{119/144}\\right)$$\n$$= \\tan^{-1}\\left(\\frac{5}{6} \\times \\frac{144}{119}\\right) = \\tan^{-1}\\left(\\frac{120}{119}\\right)$$',
      'Step 3: Now evaluate $4\\tan^{-1}\\left(\\frac{1}{5}\\right) - \\tan^{-1}\\left(\\frac{1}{239}\\right) = \\tan^{-1}\\left(\\frac{120}{119}\\right) - \\tan^{-1}\\left(\\frac{1}{239}\\right)$:\n$$= \\tan^{-1}\\left(\\frac{\\frac{120}{119} - \\frac{1}{239}}{1 + \\frac{120}{119} \\times \\frac{1}{239}}\\right)$$',
      'Step 4: Simplify the fraction:\n$$\\text{Numerator: } 120 \\times 239 - 119 = 28680 - 119 = 28561$$\n$$\\text{Denominator: } 119 \\times 239 + 120 = 28441 + 120 = 28561$$\n$$\\frac{28561}{28561} = 1$$',
      'Step 5: Hence, $\\tan^{-1}(1) = \\frac{\\pi}{4}$. Machin\'s identity is proven.'
    ],
    finalAnswer: 'Proved: $4\\tan^{-1}\\left(\\frac{1}{5}\\right) - \\tan^{-1}\\left(\\frac{1}{239}\\right) = \\frac{\\pi}{4}$.',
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
    id: 'q-g11-mat-ex8_2-q04',
    chapterId: 'g11-mat-c07',
    subjectId: 'g11-sci-math',
    grade: '11',
    stream: 'science',
    type: 'numerical',
    questionText: 'Find the general solution of the trigonometric equation $\\sqrt{3}\\cos\\theta + \\sin\\theta = \\sqrt{2}$.',
    marks: 4,
    difficulty: 'medium',
    curriculumRef: 'Grade 11 Mathematics Manual, Exercise 8.2, Question 4',
    exerciseNumber: "8.2",
    exerciseId: "ex8_2",
    topicTitle: "Trigonometric Equations & General Solutions",
    questionNumber: "4",
    isModelQuestion: false,
    givenData: ['Equation: √3 cos θ + sin θ = √2'],
    toCalculateOrProve: 'Find general solution for θ ∈ ℝ',
    relevantFormula: 'a\\cos\\theta + b\\sin\\theta = c \\implies \\text{divide by } r = \\sqrt{a^2 + b^2}; \\cos(\\theta - \\alpha) = \\cos\\beta \\implies \\theta - \\alpha = 2n\\pi \\pm \\beta',
    intermediateSteps: [
      'Step 1: Compute $r = \\sqrt{a^2 + b^2} = \\sqrt{(\\sqrt{3})^2 + 1^2} = \\sqrt{3 + 1} = \\sqrt{4} = 2$.',
      'Step 2: Divide the entire equation by 2:\n$$\\frac{\\sqrt{3}}{2}\\cos\\theta + \\frac{1}{2}\\sin\\theta = \\frac{\\sqrt{2}}{2}$$\n$$\\cos\\theta\\cos\\frac{\\pi}{6} + \\sin\\theta\\sin\\frac{\\pi}{6} = \\frac{1}{\\sqrt{2}}$$',
      'Step 3: Apply the cosine subtraction identity $\\cos(A - B) = \\cos A \\cos B + \\sin A \\sin B$:\n$$\\cos\\left(\\theta - \\frac{\\pi}{6}\\right) = \\cos\\frac{\\pi}{4}$$',
      'Step 4: Use the general solution formula for cosine ($\\cos X = \\cos\\alpha \\implies X = 2n\\pi \\pm \\alpha$ for $n \\in \\mathbb{Z}$):\n$$\\theta - \\frac{\\pi}{6} = 2n\\pi \\pm \\frac{\\pi}{4}$$\n$$\\theta = 2n\\pi + \\frac{\\pi}{6} \\pm \\frac{\\pi}{4}$$',
      'Step 5: Separate the two families of solutions:\n- Taking the positive sign ($+$):\n$$\\theta = 2n\\pi + \\left(\\frac{\\pi}{6} + \\frac{\\pi}{4}\\right) = 2n\\pi + \\frac{5\\pi}{12}$$\n- Taking the negative sign ($-$) :\n$$\\theta = 2n\\pi + \\left(\\frac{\\pi}{6} - \\frac{\\pi}{4}\\right) = 2n\\pi - \\frac{\\pi}{12}$$'
    ],
    finalAnswer: 'General solution: $\\theta = 2n\\pi + \\frac{\\pi}{6} \\pm \\frac{\\pi}{4}$, giving $\\theta = 2n\\pi + \\frac{5\\pi}{12}$ or $\\theta = 2n\\pi - \\frac{\\pi}{12}$ ($n \\in \\mathbb{Z}$).',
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
  // CHAPTER 9: ANALYTIC GEOMETRY — STRAIGHT LINES
  // =========================================================================
  {
    id: 'q-g11-mat-ex9_1-q05',
    chapterId: 'g11-mat-c08',
    subjectId: 'g11-sci-math',
    grade: '11',
    stream: 'science',
    type: 'numerical',
    questionText: 'Find the perpendicular distance from the point $P(2, 3)$ to the line $3x - 4y + 1 = 0$, and find the distance between the parallel lines $3x - 4y + 1 = 0$ and $3x - 4y - 9 = 0$.',
    marks: 4,
    difficulty: 'easy',
    curriculumRef: 'Grade 11 Mathematics Manual, Exercise 9.1, Question 5',
    exerciseNumber: "9.1",
    exerciseId: "ex9_1",
    topicTitle: "Straight Lines, Slopes & Angles",
    questionNumber: "5",
    isModelQuestion: false,
    givenData: ['Point P(2, 3)', 'Line 1: 3x - 4y + 1 = 0', 'Line 2: 3x - 4y - 9 = 0'],
    toCalculateOrProve: 'Calculate perpendicular distance from P to Line 1 and distance between Line 1 and Line 2',
    relevantFormula: 'd_1 = \\frac{|ax_1 + by_1 + c|}{\\sqrt{a^2 + b^2}}; \\quad d_2 = \\frac{|c_1 - c_2|}{\\sqrt{a^2 + b^2}}',
    intermediateSteps: [
      'Step 1: Calculate perpendicular distance from $P(2, 3)$ to $3x - 4y + 1 = 0$:\nHere $a = 3, b = -4, c = 1, x_1 = 2, y_1 = 3$.\n$$d_1 = \\frac{|3(2) - 4(3) + 1|}{\\sqrt{3^2 + (-4)^2}} = \\frac{|6 - 12 + 1|}{\\sqrt{9 + 16}} = \\frac{|-5|}{\\sqrt{25}} = \\frac{5}{5} = 1\\text{ unit}$$',
      'Step 2: Distance between the two parallel lines $3x - 4y + 1 = 0$ ($c_1 = 1$) and $3x - 4y - 9 = 0$ ($c_2 = -9$):\n$$d_2 = \\frac{|c_1 - c_2|}{\\sqrt{a^2 + b^2}} = \\frac{|1 - (-9)|}{\\sqrt{3^2 + (-4)^2}} = \\frac{|1 + 9|}{\\sqrt{25}} = \\frac{10}{5} = 2\\text{ units}$$'
    ],
    finalAnswer: 'Perpendicular distance from $P(2,3)$ is $1\\text{ unit}$; distance between parallel lines is $2\\text{ units}$.',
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
    id: 'q-g11-mat-ex9_1-q09',
    chapterId: 'g11-mat-c08',
    subjectId: 'g11-sci-math',
    grade: '11',
    stream: 'science',
    type: 'derivation',
    questionText: 'Find the equations of the bisectors of the angles between the lines $3x + 4y - 12 = 0$ and $5x - 12y + 26 = 0$, and identify which one bisects the acute angle.',
    marks: 5,
    difficulty: 'hard',
    curriculumRef: 'Grade 11 Mathematics Manual, Exercise 9.1, Question 9',
    exerciseNumber: "9.1",
    exerciseId: "ex9_1",
    topicTitle: "Straight Lines, Slopes & Angles",
    questionNumber: "9",
    isModelQuestion: false,
    givenData: ['Line 1: 3x + 4y - 12 = 0', 'Line 2: 5x - 12y + 26 = 0'],
    toCalculateOrProve: 'Find equations of both angle bisectors and classify acute/obtuse bisector',
    relevantFormula: '\\frac{a_1 x + b_1 y + c_1}{\\sqrt{a_1^2 + b_1^2}} = \\pm \\frac{a_2 x + b_2 y + c_2}{\\sqrt{a_2^2 + b_2^2}}; \\quad a_1 a_2 + b_1 b_2 \\text{ sign test}',
    intermediateSteps: [
      'Step 1: Standardize equations so that both constant terms $c_1$ and $c_2$ are positive:\nLine 1: Multiply $3x + 4y - 12 = 0$ by $-1$ to make $c_1 > 0$:\n$$-3x - 4y + 12 = 0 \\quad (a_1 = -3, b_1 = -4, c_1 = 12)$$\nLine 2: $5x - 12y + 26 = 0 \\quad (a_2 = 5, b_2 = -12, c_2 = 26 > 0)$',
      'Step 2: Calculate $a_1 a_2 + b_1 b_2$ to test the origin-containing angle:\n$$a_1 a_2 + b_1 b_2 = (-3)(5) + (-4)(-12) = -15 + 48 = 33 > 0$$\nSince $a_1 a_2 + b_1 b_2 > 0$, the $(+)$ sign gives the **obtuse angle bisector** and the $(-)$ sign gives the **acute angle bisector**.',
      'Step 3: Write the bisector equation:\n$$\\frac{-3x - 4y + 12}{\\sqrt{(-3)^2 + (-4)^2}} = \\pm \\frac{5x - 12y + 26}{\\sqrt{5^2 + (-12)^2}}$$\n$$\\frac{-3x - 4y + 12}{5} = \\pm \\frac{5x - 12y + 26}{13}$$',
      'Step 4: Acute Angle Bisector (taking the negative sign $-$):\n$$13(-3x - 4y + 12) = -5(5x - 12y + 26)$$\n$$-39x - 52y + 156 = -25x + 60y - 130$$\n$$-39x + 25x - 52y - 60y + 156 + 130 = 0$$\n$$-14x - 112y + 286 = 0$$\nDivide by $-2$:\n$$7x + 56y - 143 = 0$$',
      'Step 5: Obtuse Angle Bisector (taking the positive sign $+$):\n$$13(-3x - 4y + 12) = 5(5x - 12y + 26)$$\n$$-39x - 52y + 156 = 25x - 60y + 130$$\n$$-64x + 8y + 26 = 0$$\nDivide by $-2$:\n$$32x - 4y - 13 = 0$$'
    ],
    finalAnswer: 'Acute angle bisector: $7x + 56y - 143 = 0$; Obtuse angle bisector: $32x - 4y - 13 = 0$.',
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
  // CHAPTER 10: PAIR OF STRAIGHT LINES
  // =========================================================================
  {
    id: 'q-g11-mat-ex10_1-q03',
    chapterId: 'g11-mat-c09',
    subjectId: 'g11-sci-math',
    grade: '11',
    stream: 'science',
    type: 'numerical',
    questionText: 'Find the separate equations of the straight lines represented by $2x^2 + 7xy + 3y^2 = 0$, and find the acute angle $\\theta$ between them.',
    marks: 4,
    difficulty: 'medium',
    curriculumRef: 'Grade 11 Mathematics Manual, Exercise 10.1, Question 3',
    exerciseNumber: "10.1",
    exerciseId: "ex10_1",
    topicTitle: "Pair of Straight Lines & Homogeneous Equations",
    questionNumber: "3",
    isModelQuestion: false,
    givenData: ['Homogeneous quadratic: 2x² + 7xy + 3y² = 0'],
    toCalculateOrProve: 'Factor into two linear lines and compute angle θ',
    relevantFormula: '\\tan\\theta = \\left| \\frac{2\\sqrt{h^2 - ab}}{a + b} \\right|; \\quad 2x^2 + 7xy + 3y^2 = 0',
    intermediateSteps: [
      'Step 1: Factor the homogeneous equation $2x^2 + 7xy + 3y^2 = 0$:\n$$2x^2 + 6xy + xy + 3y^2 = 0$$\n$$2x(x + 3y) + y(x + 3y) = 0$$\n$$(2x + y)(x + 3y) = 0$$',
      'Step 2: The separate equations of the straight lines are:\nLine 1: $2x + y = 0$ (slope $m_1 = -2$)\nLine 2: $x + 3y = 0$ (slope $m_2 = -1/3$)',
      'Step 3: Compare $2x^2 + 7xy + 3y^2 = 0$ with $ax^2 + 2hxy + by^2 = 0$:\n$$a = 2, \\quad 2h = 7 \\implies h = \\frac{7}{2}, \\quad b = 3$$',
      'Step 4: Compute the angle between the lines:\n$$\\tan\\theta = \\left| \\frac{2\\sqrt{h^2 - ab}}{a + b} \\right| = \\left| \\frac{2\\sqrt{\\left(\\frac{7}{2}\\right)^2 - 2(3)}}{2 + 3} \\right| = \\left| \\frac{2\\sqrt{\\frac{49}{4} - 6}}{5} \\right|$$\n$$= \\left| \\frac{2\\sqrt{\\frac{25}{4}}}{5} \\right| = \\frac{2 \\times \\frac{5}{2}}{5} = \\frac{5}{5} = 1$$',
      'Step 5: Find the acute angle:\n$$\\tan\\theta = 1 \\implies \\theta = \\frac{\\pi}{4} = 45^\\circ$$'
    ],
    finalAnswer: 'Separate lines: $2x + y = 0$ and $x + 3y = 0$; acute angle $\\theta = 45^\\circ$ (or $\\frac{\\pi}{4}$).',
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
    id: 'q-g11-mat-ex10_1-q07',
    chapterId: 'g11-mat-c09',
    subjectId: 'g11-sci-math',
    grade: '11',
    stream: 'science',
    type: 'derivation',
    questionText: 'Prove that the equation $x^2 + 6xy + 9y^2 + 4x + 12y - 5 = 0$ represents a pair of parallel straight lines, and find the distance between them.',
    marks: 4,
    difficulty: 'hard',
    curriculumRef: 'Grade 11 Mathematics Manual, Exercise 10.1, Question 7',
    exerciseNumber: "10.1",
    exerciseId: "ex10_1",
    topicTitle: "Pair of Straight Lines & Homogeneous Equations",
    questionNumber: "7",
    isModelQuestion: false,
    givenData: ['Equation: x² + 6xy + 9y² + 4x + 12y - 5 = 0'],
    toCalculateOrProve: 'Prove lines are parallel (h² - ab = 0) and find perpendicular distance between them',
    relevantFormula: 'ax^2 + 2hxy + by^2 = (lx + my)^2 \\iff h^2 = ab; \\quad d = 2\\sqrt{\\frac{g^2 - ac}{a(a + b)}}',
    intermediateSteps: [
      'Step 1: Check the homogeneous quadratic terms $x^2 + 6xy + 9y^2$:\nHere $a = 1, h = 3, b = 9$.\n$$h^2 - ab = 3^2 - 1(9) = 9 - 9 = 0$$\nSince $h^2 - ab = 0$, the lines are parallel.',
      'Step 2: Express the quadratic part as a perfect square:\n$$x^2 + 6xy + 9y^2 = (x + 3y)^2$$',
      'Step 3: Rewrite the full equation in terms of $(x + 3y)$:\n$$(x + 3y)^2 + 4(x + 3y) - 5 = 0$$',
      'Step 4: Factor as a quadratic in $(x + 3y)$:\n$$[(x + 3y) + 5][(x + 3y) - 1] = 0$$',
      'Step 5: The separate parallel lines are:\nLine 1: $x + 3y + 5 = 0$ ($c_1 = 5$)\nLine 2: $x + 3y - 1 = 0$ ($c_2 = -1$)',
      'Step 6: Compute the perpendicular distance $d$ between them:\n$$d = \\frac{|c_1 - c_2|}{\\sqrt{a^2 + b^2}} = \\frac{|5 - (-1)|}{\\sqrt{1^2 + 3^2}} = \\frac{6}{\\sqrt{10}} = \\frac{6\\sqrt{10}}{10} = \\frac{3\\sqrt{10}}{5}\\text{ units}$$'
    ],
    finalAnswer: 'Lines are parallel since $h^2 = ab$; separate equations: $x + 3y + 5 = 0$ and $x + 3y - 1 = 0$; distance $d = \\frac{3\\sqrt{10}}{5}\\text{ units}$.',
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
  // CHAPTER 11: COORDINATES IN SPACE (3D GEOMETRY)
  // =========================================================================
  {
    id: 'q-g11-mat-ex11_1-q04',
    chapterId: 'g11-mat-c10',
    subjectId: 'g11-sci-math',
    grade: '11',
    stream: 'science',
    type: 'numerical',
    questionText: 'Find the coordinates of the point $R$ which divides the line segment joining $P(1, -2, 3)$ and $Q(3, 4, -5)$ internally in the ratio $2:3$, and externally in the same ratio.',
    marks: 4,
    difficulty: 'easy',
    curriculumRef: 'Grade 11 Mathematics Manual, Exercise 11.1, Question 4',
    exerciseNumber: "11.1",
    exerciseId: "ex11_1",
    topicTitle: "3D Coordinates & Direction Cosines",
    questionNumber: "4",
    isModelQuestion: false,
    givenData: ['P(1, -2, 3), Q(3, 4, -5)', 'Ratio m : n = 2 : 3'],
    toCalculateOrProve: 'Compute internal division point R_int and external division point R_ext',
    relevantFormula: 'R = \\left( \\frac{mx_2 \\pm nx_1}{m \\pm n}, \\frac{my_2 \\pm ny_1}{m \\pm n}, \\frac{mz_2 \\pm nz_1}{m \\pm n} \\right)',
    intermediateSteps: [
      'Step 1: Internal Division ($m = 2, n = 3$):\n$$x = \\frac{2(3) + 3(1)}{2 + 3} = \\frac{6 + 3}{5} = \\frac{9}{5}$$\n$$y = \\frac{2(4) + 3(-2)}{2 + 3} = \\frac{8 - 6}{5} = \\frac{2}{5}$$\n$$z = \\frac{2(-5) + 3(3)}{2 + 3} = \\frac{-10 + 9}{5} = -\\frac{1}{5}$$\nInternal point $R_1 = \\left(\\frac{9}{5}, \\frac{2}{5}, -\\frac{1}{5}\\right)$.',
      'Step 2: External Division ($m = 2, n = 3$):\n$$x = \\frac{2(3) - 3(1)}{2 - 3} = \\frac{6 - 3}{-1} = -3$$\n$$y = \\frac{2(4) - 3(-2)}{2 - 3} = \\frac{8 + 6}{-1} = -14$$\n$$z = \\frac{2(-5) - 3(3)}{2 - 3} = \\frac{-10 - 9}{-1} = 19$$\nExternal point $R_2 = (-3, -14, 19)$.'
    ],
    finalAnswer: 'Internal division point: $\\left(\\frac{9}{5}, \\frac{2}{5}, -\\frac{1}{5}\\right)$; External division point: $(-3, -14, 19)$.',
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
    id: 'q-g11-mat-ex11_2-q06',
    chapterId: 'g11-mat-c10',
    subjectId: 'g11-sci-math',
    grade: '11',
    stream: 'science',
    type: 'derivation',
    questionText: 'If $l, m, n$ are the direction cosines of a line in three-dimensional space, prove that $l^2 + m^2 + n^2 = 1$. Hence, find the angle between two lines whose direction ratios are $\\langle 1, 2, 2 \\rangle$ and $\\langle 2, -2, 1 \\rangle$.',
    marks: 4,
    difficulty: 'medium',
    curriculumRef: 'Grade 11 Mathematics Manual, Exercise 11.2, Question 6',
    exerciseNumber: "11.2",
    exerciseId: "ex11_2",
    topicTitle: "Planes & Lines in 3D Space",
    questionNumber: "6",
    isModelQuestion: false,
    givenData: ['Line with direction angles α, β, γ', 'Direction ratios of line 1: <1, 2, 2>, line 2: <2, -2, 1>'],
    toCalculateOrProve: 'Prove l² + m² + n² = 1 and compute angle θ between lines',
    relevantFormula: 'l = \\cos\\alpha, m = \\cos\\beta, n = \\cos\\gamma; \\quad \\cos\\theta = \\frac{a_1 a_2 + b_1 b_2 + c_1 c_2}{\\sqrt{a_1^2 + b_1^2 + c_1^2}\\sqrt{a_2^2 + b_2^2 + c_2^2}}',
    intermediateSteps: [
      'Step 1: Proof of $l^2 + m^2 + n^2 = 1$:\nLet a line $OP$ pass through the origin $O(0,0,0)$ and point $P(x, y, z)$ with length $r = OP = \\sqrt{x^2 + y^2 + z^2}$.\nThe direction angles $\\alpha, \\beta, \\gamma$ with axes $OX, OY, OZ$ satisfy:\n$$x = r\\cos\\alpha = rl, \\quad y = r\\cos\\beta = rm, \\quad z = r\\cos\\gamma = rn$$\nSquaring and adding:\n$$x^2 + y^2 + z^2 = r^2(l^2 + m^2 + n^2)$$\nSince $x^2 + y^2 + z^2 = r^2$:\n$$r^2 = r^2(l^2 + m^2 + n^2) \\implies l^2 + m^2 + n^2 = 1$$',
      'Step 2: Angle between the two given lines:\nGiven direction ratios $a_1 = 1, b_1 = 2, c_1 = 2$ and $a_2 = 2, b_2 = -2, c_2 = 1$.\nMagnitude of direction vectors:\n$$\\sqrt{a_1^2 + b_1^2 + c_1^2} = \\sqrt{1^2 + 2^2 + 2^2} = \\sqrt{1 + 4 + 4} = \\sqrt{9} = 3$$\n$$\\sqrt{a_2^2 + b_2^2 + c_2^2} = \\sqrt{2^2 + (-2)^2 + 1^2} = \\sqrt{4 + 4 + 1} = \\sqrt{9} = 3$$',
      'Step 3: Dot product of direction ratios:\n$$a_1 a_2 + b_1 b_2 + c_1 c_2 = (1)(2) + (2)(-2) + (2)(1) = 2 - 4 + 2 = 0$$',
      'Step 4: Compute cosine of the angle $\\theta$:\n$$\\cos\\theta = \\frac{0}{3 \\times 3} = 0 \\implies \\theta = \\frac{\\pi}{2} = 90^\\circ$$\nTherefore, the two lines are mutually perpendicular.'
    ],
    finalAnswer: 'Proved $l^2 + m^2 + n^2 = 1$; the angle between the two lines is $\\theta = 90^\\circ$ (mutually perpendicular).',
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
  // CHAPTER 12: VECTORS
  // =========================================================================
  {
    id: 'q-g11-mat-ex12_1-q03',
    chapterId: 'g11-mat-c11',
    subjectId: 'g11-sci-math',
    grade: '11',
    stream: 'science',
    type: 'derivation',
    questionText: 'Using vector methods, prove that the angle subtended by a diameter of a circle at any point on the circumference is a right angle.',
    marks: 4,
    difficulty: 'medium',
    curriculumRef: 'Grade 11 Mathematics Manual, Exercise 12.1, Question 3',
    exerciseNumber: "12.1",
    exerciseId: "ex12_1",
    topicTitle: "Vectors, Dot & Cross Products",
    questionNumber: "3",
    isModelQuestion: false,
    givenData: ['Circle with center O, diameter AB, point P on circumference'],
    toCalculateOrProve: 'Prove vector AP ⊥ vector BP (i.e., AP · BP = 0)',
    relevantFormula: '\\vec{u} \\cdot \\vec{v} = 0 \\iff \\vec{u} \\perp \\vec{v}; \\quad |\\vec{OP}| = |\\vec{OA}| = |\\vec{OB}| = r',
    intermediateSteps: [
      'Step 1: Choose the center $O$ of the circle as the origin of position vectors.',
      'Step 2: Let the position vectors of $A$ and $B$ be $\\vec{a}$ and $\\vec{b}$. Since $AB$ is a diameter with midpoint $O$:\n$$\\vec{b} = -\\vec{a} \\quad \\text{and} \\quad |\\vec{a}| = |\\vec{b}| = r \\text{ (radius)}$$',
      'Step 3: Let $P$ be any point on the circumference with position vector $\\vec{r} = \\vec{OP}$. Since $P$ lies on the circle:\n$$|\\vec{r}| = r \\implies |\\vec{r}|^2 = r^2 = |\\vec{a}|^2$$',
      'Step 4: Express vectors $\\vec{PA}$ and $\\vec{PB}$:\n$$\\vec{PA} = \\vec{a} - \\vec{r}$$\n$$\\vec{PB} = \\vec{b} - \\vec{r} = -\\vec{a} - \\vec{r} = -(\\vec{a} + \\vec{r})$$',
      'Step 5: Compute the dot product $\\vec{PA} \\cdot \\vec{PB}$:\n$$\\vec{PA} \\cdot \\vec{PB} = (\\vec{a} - \\vec{r}) \\cdot [-(\\vec{a} + \\vec{r})] = -(\\vec{a} - \\vec{r}) \\cdot (\\vec{a} + \\vec{r}) = -(|\\vec{a}|^2 - |\\vec{r}|^2)$$\nSince $|\\vec{a}| = r$ and $|\\vec{r}| = r$:\n$$\\vec{PA} \\cdot \\vec{PB} = -(r^2 - r^2) = 0$$',
      'Step 6: Since $\\vec{PA} \\cdot \\vec{PB} = 0$ with non-zero vectors $\\vec{PA}$ and $\\vec{PB}$, $\\vec{PA} \\perp \\vec{PB}$. Hence $\\angle APB = 90^\\circ$.'
    ],
    finalAnswer: 'Proved using vector scalar product: angle in a semicircle is a right angle ($\\angle APB = 90^\\circ$).',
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
    id: 'q-g11-mat-ex12_1-q05',
    chapterId: 'g11-mat-c11',
    subjectId: 'g11-sci-math',
    grade: '11',
    stream: 'science',
    type: 'numerical',
    questionText: 'Find the work done by a constant force $\\vec{F} = 3\\hat{i} - 2\\hat{j} + 4\\hat{k}$ acting on a particle that moves from point $A(1, 2, -1)$ to point $B(3, -1, 2)$.',
    marks: 3,
    difficulty: 'easy',
    curriculumRef: 'Grade 11 Mathematics Manual, Exercise 12.1, Question 5',
    exerciseNumber: "12.1",
    exerciseId: "ex12_1",
    topicTitle: "Vectors, Dot & Cross Products",
    questionNumber: "5",
    isModelQuestion: false,
    givenData: ['Force vector F = 3i - 2j + 4k', 'Initial position A(1, 2, -1), Final position B(3, -1, 2)'],
    toCalculateOrProve: 'Calculate Work W = F · d',
    relevantFormula: 'W = \\vec{F} \\cdot \\vec{d}; \\quad \\vec{d} = \\vec{AB} = (x_2 - x_1)\\hat{i} + (y_2 - y_1)\\hat{j} + (z_2 - z_1)\\hat{k}',
    intermediateSteps: [
      'Step 1: Determine the displacement vector $\\vec{d} = \\vec{AB}$:\n$$\\vec{d} = (3 - 1)\\hat{i} + (-1 - 2)\\hat{j} + (2 - (-1))\\hat{k} = 2\\hat{i} - 3\\hat{j} + 3\\hat{k}$$',
      'Step 2: Compute the work done as the scalar product $W = \\vec{F} \\cdot \\vec{d}$:\n$$W = (3\\hat{i} - 2\\hat{j} + 4\\hat{k}) \\cdot (2\\hat{i} - 3\\hat{j} + 3\\hat{k})$$',
      'Step 3: Multiply corresponding components:\n$$W = (3)(2) + (-2)(-3) + (4)(3) = 6 + 6 + 12 = 24\\text{ Joules (or units)}$$'
    ],
    finalAnswer: 'Work done $W = 24\\text{ units}$.',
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
    id: "q-g11-mat-ex8_1-q01",
    chapterId: 'g11-mat-c07',
    subjectId: 'g11-sci-math',
    grade: '11',
    stream: 'science',
    type: "numerical",
    questionText: "Evaluate the principal value of each of the following inverse circular functions:\n(a) $\\arcsin\\left(\\frac{1}{2}\\right)$\n(b) $\\arccos\\left(-\\frac{\\sqrt{3}}{2}\\right)$\n(c) $\\arctan(-1)$\n(d) $\\text{arcsec}(-2)$",
    marks: 4,
    difficulty: "easy",
    curriculumRef: "Grade 11 Mathematics Manual, Exercise 8.1, Question 1(a-d)",
    exerciseNumber: "8.1",
    exerciseId: "ex8_1",
    topicTitle: "Inverse Circular Functions & Identities",
    questionNumber: "1",
    subQuestionNumber: "(a-d)",
    isModelQuestion: false,
    givenData: ["Inverse trigonometric expressions evaluated within standard principal branch intervals"],
    toCalculateOrProve: "Determine exact principal radian values",
    relevantFormula: "\\arcsin: [-\\pi/2, \\pi/2]; \\quad \\arccos: [0, \\pi]; \\quad \\arctan: (-\\pi/2, \\pi/2); \\quad \\arccos(-x) = \\pi - \\arccos x",
    intermediateSteps: ["Step 1: For (a) $\\arcsin\\left(\\frac{1}{2}\\right)$:\nLet $\\theta = \\arcsin(1/2) \\in [-\\pi/2, \\pi/2]$.\n$\\sin\\theta = 1/2 \\implies \\theta = \\frac{\\pi}{6}$.", "Step 2: For (b) $\\arccos\\left(-\\frac{\\sqrt{3}}{2}\\right)$:\nLet $\\theta = \\arccos(-\\sqrt{3}/2) \\in [0, \\pi]$.\nUsing $\\arccos(-x) = \\pi - \\arccos(x)$:\n$$\\arccos\\left(\\frac{\\sqrt{3}}{2}\\right) = \\frac{\\pi}{6} \\implies \\theta = \\pi - \\frac{\\pi}{6} = \\frac{5\\pi}{6}$$", "Step 3: For (c) $\\arctan(-1)$:\nLet $\\theta = \\arctan(-1) \\in (-\\pi/2, \\pi/2)$.\nSince $\\tan(-\\pi/4) = -1$, $\\theta = -\\frac{\\pi}{4}$.", "Step 4: For (d) $\\text{arcsec}(-2)$:\nLet $\\theta = \\text{arcsec}(-2) = \\arccos\\left(-\\frac{1}{2}\\right) \\in [0, \\pi] \\setminus \\{\\pi/2\\}$.\n$$\\arccos(-1/2) = \\pi - \\arccos(1/2) = \\pi - \\frac{\\pi}{3} = \\frac{2\\pi}{3}$$"],
    finalAnswer: "Principal values: (a) $\\frac{\\pi}{6}$, (b) $\\frac{5\\pi}{6}$, (c) $-\\frac{\\pi}{4}$, (d) $\\frac{2\\pi}{3}$.",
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
    id: "q-g11-mat-ex8_1-q03",
    chapterId: 'g11-mat-c07',
    subjectId: 'g11-sci-math',
    grade: '11',
    stream: 'science',
    type: "derivation",
    questionText: "Prove the cofunction inverse identity: for any $x \\in [-1, 1]$,\n$$\\arcsin x + \\arccos x = \\frac{\\pi}{2}$$",
    marks: 4,
    difficulty: "medium",
    curriculumRef: "Grade 11 Mathematics Manual, Exercise 8.1, Question 3",
    exerciseNumber: "8.1",
    exerciseId: "ex8_1",
    topicTitle: "Inverse Circular Functions & Identities",
    questionNumber: "3",
    isModelQuestion: false,
    givenData: ["x \u2208 [-1, 1]"],
    toCalculateOrProve: "Prove arcsin x + arccos x = \u03c0/2 analytically",
    relevantFormula: "\\cos(\\pi/2 - \\theta) = \\sin\\theta; \\quad \\arcsin: [-\\pi/2, \\pi/2]; \\quad \\arccos: [0, \\pi]",
    intermediateSteps: ["Step 1: Let $\\theta = \\arcsin x$.\nBy definition of the principal branch of arcsine, $\\sin\\theta = x$ and $-\\frac{\\pi}{2} \\le \\theta \\le \\frac{\\pi}{2}$.", "Step 2: Multiply the inequality by $-1$:\n$$\\frac{\\pi}{2} \\ge -\\theta \\ge -\\frac{\\pi}{2} \\iff -\\frac{\\pi}{2} \\le -\\theta \\le \\frac{\\pi}{2}$$", "Step 3: Add $\\frac{\\pi}{2}$ to all parts:\n$$0 \\le \\frac{\\pi}{2} - \\theta \\le \\pi$$", "Step 4: Express $x$ in terms of cosine:\n$$\\cos\\left(\\frac{\\pi}{2} - \\theta\\right) = \\sin\\theta = x$$", "Step 5: Since $\\frac{\\pi}{2} - \\theta \\in [0, \\pi]$ (the exact principal domain of arccosine):\n$$\\arccos x = \\frac{\\pi}{2} - \\theta$$", "Step 6: Substitute $\\theta = \\arcsin x$ back:\n$$\\arccos x = \\frac{\\pi}{2} - \\arcsin x \\implies \\arcsin x + \\arccos x = \\frac{\\pi}{2}$$\nHence proved."],
    finalAnswer: "Identity proved: $\\arcsin x + \\arccos x = \\frac{\\pi}{2}$ for all $x \\in [-1, 1]$.",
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
    id: "q-g11-mat-ex8_1-q05",
    chapterId: 'g11-mat-c07',
    subjectId: 'g11-sci-math',
    grade: '11',
    stream: 'science',
    type: "numerical",
    questionText: "Solve the inverse circular equation for $x$:\n$$\\arctan(2x) + \\arctan(3x) = \\frac{\\pi}{4}$$",
    marks: 4,
    difficulty: "hard",
    curriculumRef: "Grade 11 Mathematics Manual, Exercise 8.1, Question 5",
    exerciseNumber: "8.1",
    exerciseId: "ex8_1",
    topicTitle: "Inverse Circular Functions & Identities",
    questionNumber: "5",
    isModelQuestion: false,
    givenData: ["arctan(2x) + arctan(3x) = \u03c0/4 where 2x * 3x < 1"],
    toCalculateOrProve: "Find real solution(s) for x satisfying the condition",
    relevantFormula: "\\arctan A + \\arctan B = \\arctan\\left(\\frac{A + B}{1 - AB}\\right) \\quad (AB < 1)",
    intermediateSteps: ["Step 1: Apply the addition formula for arctan:\n$$\\arctan\\left(\\frac{2x + 3x}{1 - (2x)(3x)}\\right) = \\frac{\\pi}{4}$$\n$$\\arctan\\left(\\frac{5x}{1 - 6x^2}\\right) = \\frac{\\pi}{4}$$", "Step 2: Take tangent of both sides:\n$$\\frac{5x}{1 - 6x^2} = \\tan\\left(\\frac{\\pi}{4}\\right) = 1$$", "Step 3: Cross-multiply and rearrange into standard quadratic form:\n$$5x = 1 - 6x^2$$\n$$6x^2 + 5x - 1 = 0$$", "Step 4: Factor the quadratic:\n$$6x^2 + 6x - x - 1 = 0$$\n$$6x(x + 1) - 1(x + 1) = 0$$\n$$(6x - 1)(x + 1) = 0$$\n$$x = \\frac{1}{6} \\quad \\text{or} \\quad x = -1$$", "Step 5: Verify constraints against the principal value domain:\n- For $x = -1$: $\\arctan(-2) + \\arctan(-3)$ is negative (both terms negative), so their sum cannot equal $+\\frac{\\pi}{4}$. Thus $x = -1$ is extraneous.\n- For $x = 1/6$: $AB = (2 \\cdot 1/6)(3 \\cdot 1/6) = (1/3)(1/2) = 1/6 < 1$. $\\arctan(1/3) + \\arctan(1/2) = \\arctan\\left(\\frac{1/3 + 1/2}{1 - 1/6}\\right) = \\arctan\\left(\\frac{5/6}{5/6}\\right) = \\arctan(1) = \\frac{\\pi}{4}$. (Valid)"],
    finalAnswer: "The unique valid solution is $x = \\frac{1}{6}$.",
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
    id: "q-g11-mat-ex8_2-q01",
    chapterId: 'g11-mat-c07',
    subjectId: 'g11-sci-math',
    grade: '11',
    stream: 'science',
    type: "conceptual",
    questionText: "State and derive the general solutions of the fundamental trigonometric equations:\n(a) $\\sin\\theta = 0$\n(b) $\\cos\\theta = 0$\n(c) $\\tan\\theta = 0$\n(d) $\\sin\\theta = \\sin\\alpha$",
    marks: 4,
    difficulty: "easy",
    curriculumRef: "Grade 11 Mathematics Manual, Exercise 8.2, Question 1(a-d)",
    exerciseNumber: "8.2",
    exerciseId: "ex8_2",
    topicTitle: "Trigonometric Equations & General Solutions",
    questionNumber: "1",
    subQuestionNumber: "(a-d)",
    isModelQuestion: false,
    givenData: ["Fundamental trigonometric relations where n \u2208 Z"],
    toCalculateOrProve: "Derive general solution formulas",
    relevantFormula: "\\sin\\theta = 0 \\implies \\theta = n\\pi; \\quad \\cos\\theta = 0 \\implies \\theta = (2n+1)\\frac{\\pi}{2}; \\quad \\tan\\theta = 0 \\implies \\theta = n\\pi",
    intermediateSteps: ["Step 1: For (a) $\\sin\\theta = 0$:\nSine vanishes at integer multiples of $\\pi$: $\\theta = 0, \\pm\\pi, \\pm 2\\pi, \\dots$. General solution: $\\theta = n\\pi, \\; n \\in \\mathbb{Z}$.", "Step 2: For (b) $\\cos\\theta = 0$:\nCosine vanishes at odd integer multiples of $\\pi/2$: $\\theta = \\pm\\pi/2, \\pm 3\\pi/2, \\dots$. General solution: $\\theta = (2n + 1)\\frac{\\pi}{2}, \\; n \\in \\mathbb{Z}$.", "Step 3: For (c) $\\tan\\theta = 0$:\n$\\tan\\theta = \\frac{\\sin\\theta}{\\cos\\theta} = 0 \\iff \\sin\\theta = 0$ (and $\\cos\\theta \\ne 0$). General solution: $\\theta = n\\pi, \\; n \\in \\mathbb{Z}$.", "Step 4: For (d) $\\sin\\theta = \\sin\\alpha$:\n$$\\sin\\theta - \\sin\\alpha = 0 \\implies 2\\cos\\left(\\frac{\\theta + \\alpha}{2}\\right)\\sin\\left(\\frac{\\theta - \\alpha}{2}\\right) = 0$$\nCase 1: $\\cos\\left(\\frac{\\theta + \\alpha}{2}\\right) = 0 \\implies \\frac{\\theta + \\alpha}{2} = (2k + 1)\\frac{\\pi}{2} \\implies \\theta = (2k + 1)\\pi - \\alpha$.\nCase 2: $\\sin\\left(\\frac{\\theta - \\alpha}{2}\\right) = 0 \\implies \\frac{\\theta - \\alpha}{2} = k\\pi \\implies \\theta = 2k\\pi + \\alpha$.\nCombining even multiples (with $+\\alpha$) and odd multiples (with $-\\alpha$):\n$$\\theta = n\\pi + (-1)^n \\alpha, \\quad n \\in \\mathbb{Z}$$"],
    finalAnswer: "General solutions: (a) $\\theta = n\\pi$; (b) $\\theta = (2n+1)\\frac{\\pi}{2}$; (c) $\\theta = n\\pi$; (d) $\\theta = n\\pi + (-1)^n\\alpha$ ($n \\in \\mathbb{Z}$).",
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
    id: "q-g11-mat-ex8_2-q03",
    chapterId: 'g11-mat-c07',
    subjectId: 'g11-sci-math',
    grade: '11',
    stream: 'science',
    type: "numerical",
    questionText: "Find the general solution of the linear trigonometric equation:\n$$\\sqrt{3}\\cos\\theta + \\sin\\theta = \\sqrt{2}$$",
    marks: 4,
    difficulty: "medium",
    curriculumRef: "Grade 11 Mathematics Manual, Exercise 8.2, Question 3",
    exerciseNumber: "8.2",
    exerciseId: "ex8_2",
    topicTitle: "Trigonometric Equations & General Solutions",
    questionNumber: "3",
    isModelQuestion: false,
    givenData: ["Equation: \u221a3 cos \u03b8 + sin \u03b8 = \u221a2 (a = \u221a3, b = 1, c = \u221a2)"],
    toCalculateOrProve: "Find general solution for \u03b8 in terms of n \u2208 Z",
    relevantFormula: "r = \\sqrt{a^2 + b^2} = \\sqrt{3 + 1} = 2; \\quad \\cos(\\theta - \\alpha) = \\frac{c}{r}",
    intermediateSteps: ["Step 1: Compute modulus $r = \\sqrt{(\\sqrt{3})^2 + 1^2} = \\sqrt{3 + 1} = 2$.", "Step 2: Divide the entire equation by 2:\n$$\\frac{\\sqrt{3}}{2}\\cos\\theta + \\frac{1}{2}\\sin\\theta = \\frac{\\sqrt{2}}{2} = \\frac{1}{\\sqrt{2}}$$", "Step 3: Express in terms of cosine of a difference:\nRecognize $\\cos\\left(\\frac{\\pi}{6}\\right) = \\frac{\\sqrt{3}}{2}$ and $\\sin\\left(\\frac{\\pi}{6}\\right) = \\frac{1}{2}$:\n$$\\cos\\theta\\cos\\frac{\\pi}{6} + \\sin\\theta\\sin\\frac{\\pi}{6} = \\frac{1}{\\sqrt{2}}$$\n$$\\cos\\left(\\theta - \\frac{\\pi}{6}\\right) = \\cos\\left(\\frac{\\pi}{4}\\right)$$", "Step 4: Apply general solution formula for cosine: $\\cos x = \\cos\\alpha \\implies x = 2n\\pi \\pm \\alpha$:\n$$\\theta - \\frac{\\pi}{6} = 2n\\pi \\pm \\frac{\\pi}{4}$$\n$$\\theta = 2n\\pi + \\frac{\\pi}{6} \\pm \\frac{\\pi}{4}, \\quad n \\in \\mathbb{Z}$$", "Step 5: Evaluate the two branches:\n- Positive sign ($+$): $\\theta = 2n\\pi + \\frac{\\pi}{6} + \\frac{\\pi}{4} = 2n\\pi + \\frac{5\\pi}{12}$\n- Negative sign ($-$): $\\theta = 2n\\pi + \\frac{\\pi}{6} - \\frac{\\pi}{4} = 2n\\pi - \\frac{\\pi}{12}$"],
    finalAnswer: "The general solution is $\\theta = 2n\\pi + \\frac{\\pi}{6} \\pm \\frac{\\pi}{4}$, or $\\theta = 2n\\pi + \\frac{5\\pi}{12}$ and $\\theta = 2n\\pi - \\frac{\\pi}{12}$ ($n \\in \\mathbb{Z}$).",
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
    id: "q-g11-mat-ex9_1-q01",
    chapterId: 'g11-mat-c08',
    subjectId: 'g11-sci-math',
    grade: '11',
    stream: 'science',
    type: "numerical",
    questionText: "Find the angle between the lines $2x - y + 3 = 0$ and $x - 3y + 2 = 0$. Also find the equations of lines passing through $(1, 2)$ making an angle of $45^\\circ$ with the line $2x - y + 3 = 0$.",
    marks: 4,
    difficulty: "medium",
    curriculumRef: "Grade 11 Mathematics Manual, Exercise 9.1, Question 1",
    exerciseNumber: "9.1",
    exerciseId: "ex9_1",
    topicTitle: "Straight Lines, Slopes & Angles",
    questionNumber: "1",
    isModelQuestion: false,
    givenData: ["Line 1: 2x - y + 3 = 0 (m1 = 2)", "Line 2: x - 3y + 2 = 0 (m2 = 1/3)"],
    toCalculateOrProve: "Find acute angle \u03b8 between lines, and lines through (1, 2) at 45\u00b0 to L1",
    relevantFormula: "\\tan\\theta = \\left|\\frac{m_1 - m_2}{1 + m_1 m_2}\\right|",
    intermediateSteps: ["Step 1: Compute slopes of the two lines:\n$m_1 = -\\frac{A_1}{B_1} = -\\frac{2}{-1} = 2$.\n$m_2 = -\\frac{A_2}{B_2} = -\\frac{1}{-3} = \\frac{1}{3}$.", "Step 2: Find angle $\\theta$ between the lines:\n$$\\tan\\theta = \\left|\\frac{2 - 1/3}{1 + 2(1/3)}\\right| = \\left|\\frac{5/3}{1 + 2/3}\\right| = \\left|\\frac{5/3}{5/3}\\right| = 1$$\n$$\\theta = \\arctan(1) = 45^\\circ = \\frac{\\pi}{4}$$", "Step 3: Find slopes $m$ of lines making $45^\\circ$ with $m_1 = 2$:\n$$\\tan(45^\\circ) = \\pm \\frac{m - 2}{1 + 2m} = 1$$\n- Case 1: $\\frac{m - 2}{1 + 2m} = 1 \\implies m - 2 = 1 + 2m \\implies m = -3$.\n- Case 2: $\\frac{m - 2}{1 + 2m} = -1 \\implies m - 2 = -1 - 2m \\implies 3m = 1 \\implies m = \\frac{1}{3}$.", "Step 4: Write equations of lines through $(1, 2)$ using $y - y_1 = m(x - x_1)$:\n- For $m = -3$: $y - 2 = -3(x - 1) \\implies y - 2 = -3x + 3 \\implies 3x + y - 5 = 0$.\n- For $m = 1/3$: $y - 2 = \\frac{1}{3}(x - 1) \\implies 3y - 6 = x - 1 \\implies x - 3y + 5 = 0$."],
    finalAnswer: "Angle between lines is $45^\\circ$; the required lines through $(1, 2)$ are $3x + y - 5 = 0$ and $x - 3y + 5 = 0$.",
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
    id: "q-g11-mat-ex9_1-q03",
    chapterId: 'g11-mat-c08',
    subjectId: 'g11-sci-math',
    grade: '11',
    stream: 'science',
    type: "numerical",
    questionText: "Find the perpendicular distance from the point $(3, -2)$ to the straight line $5x - 12y + 11 = 0$. Hence find the distance between the parallel lines $5x - 12y + 11 = 0$ and $5x - 12y - 28 = 0$.",
    marks: 4,
    difficulty: "easy",
    curriculumRef: "Grade 11 Mathematics Manual, Exercise 9.1, Question 3",
    exerciseNumber: "9.1",
    exerciseId: "ex9_1",
    topicTitle: "Straight Lines, Slopes & Angles",
    questionNumber: "3",
    isModelQuestion: false,
    givenData: ["Point P(3, -2)", "Line L1: 5x - 12y + 11 = 0", "Parallel Line L2: 5x - 12y - 28 = 0"],
    toCalculateOrProve: "Find perpendicular distance d_P and distance d between parallel lines",
    relevantFormula: "d = \\frac{|Ax_1 + By_1 + C|}{\\sqrt{A^2 + B^2}}; \\quad d_{parallel} = \\frac{|C_1 - C_2|}{\\sqrt{A^2 + B^2}}",
    intermediateSteps: ["Step 1: Compute distance from $(3, -2)$ to $5x - 12y + 11 = 0$:\n$$d_P = \\frac{|5(3) - 12(-2) + 11|}{\\sqrt{5^2 + (-12)^2}} = \\frac{|15 + 24 + 11|}{\\sqrt{25 + 144}} = \\frac{|50|}{\\sqrt{169}} = \\frac{50}{13}\\text{ units}$$", "Step 2: Distance between parallel lines $5x - 12y + 11 = 0$ and $5x - 12y - 28 = 0$:\nHere $A = 5, B = -12, C_1 = 11, C_2 = -28$.\n$$d_{parallel} = \\frac{|11 - (-28)|}{\\sqrt{5^2 + (-12)^2}} = \\frac{|11 + 28|}{13} = \\frac{39}{13} = 3\\text{ units}$$"],
    finalAnswer: "Distance from $(3, -2)$ is $\\frac{50}{13}\\approx 3.846$ units; distance between the parallel lines is exactly $3$ units.",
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
    id: "q-g11-mat-ex10_1-q01",
    chapterId: 'g11-mat-c09',
    subjectId: 'g11-sci-math',
    grade: '11',
    stream: 'science',
    type: "numerical",
    questionText: "Find the separate equations of the straight lines represented by the homogeneous quadratic equation:\n$$2x^2 - 7xy + 3y^2 = 0$$\nAlso calculate the acute angle between these lines.",
    marks: 4,
    difficulty: "medium",
    curriculumRef: "Grade 11 Mathematics Manual, Exercise 10.1, Question 1",
    exerciseNumber: "10.1",
    exerciseId: "ex10_1",
    topicTitle: "Pair of Straight Lines & Homogeneous Equations",
    questionNumber: "1",
    isModelQuestion: false,
    givenData: ["2x^2 - 7xy + 3y^2 = 0 (a = 2, 2h = -7 => h = -7/2, b = 3)"],
    toCalculateOrProve: "Factor into separate linear equations and calculate angle \u03b8",
    relevantFormula: "\\tan\\theta = \\pm \\frac{2\\sqrt{h^2 - ab}}{a + b}",
    intermediateSteps: ["Step 1: Factor the homogeneous quadratic $2x^2 - 7xy + 3y^2 = 0$:\nMultiply $a \\times c = 2 \\times 3 = 6$. Factors of 6 that sum to $-7$ are $-6$ and $-1$.\n$$2x^2 - 6xy - xy + 3y^2 = 0$$\n$$2x(x - 3y) - y(x - 3y) = 0$$\n$$(2x - y)(x - 3y) = 0$$", "Step 2: Separate linear equations:\nLine 1: $2x - y = 0 \\implies y = 2x$ (slope $m_1 = 2$).\nLine 2: $x - 3y = 0 \\implies y = \\frac{1}{3}x$ (slope $m_2 = 1/3$).", "Step 3: Calculate the acute angle $\\theta$ between the pair of lines:\nUsing the formula with $a = 2, b = 3, h = -7/2$:\n$$h^2 - ab = \\left(-\\frac{7}{2}\\right)^2 - (2)(3) = \\frac{49}{4} - 6 = \\frac{49 - 24}{4} = \\frac{25}{4}$$\n$$\\sqrt{h^2 - ab} = \\frac{5}{2}$$\n$$\\tan\\theta = \\left|\\frac{2(5/2)}{2 + 3}\\right| = \\left|\\frac{5}{5}\\right| = 1$$\n$$\\theta = \\arctan(1) = 45^\\circ = \\frac{\\pi}{4}$$"],
    finalAnswer: "Separate lines: $2x - y = 0$ and $x - 3y = 0$; acute angle between them: $\\theta = 45^\\circ$ ($\n\\pi/4$).",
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
    id: "q-g11-mat-ex10_1-q05",
    chapterId: 'g11-mat-c09',
    subjectId: 'g11-sci-math',
    grade: '11',
    stream: 'science',
    type: "numerical",
    questionText: "Find the value of $k$ so that the equation\n$$2x^2 + 5xy + 2y^2 + 7x + 5y + k = 0$$\nrepresents a pair of straight lines. For this value of $k$, find their point of intersection.",
    marks: 4,
    difficulty: "hard",
    curriculumRef: "Grade 11 Mathematics Manual, Exercise 10.1, Question 5",
    exerciseNumber: "10.1",
    exerciseId: "ex10_1",
    topicTitle: "Pair of Straight Lines & Homogeneous Equations",
    questionNumber: "5",
    isModelQuestion: false,
    givenData: ["General second degree: a=2, b=2, c=k, h=5/2, g=7/2, f=5/2"],
    toCalculateOrProve: "Condition abc + 2fgh - af^2 - bg^2 - ch^2 = 0, find k and intersection (x_0, y_0)",
    relevantFormula: "\\Delta = \\begin{vmatrix} a & h & g \\\\ h & b & f \\\\ g & f & c \\end{vmatrix} = 0; \\quad \\frac{\\partial F}{\\partial x} = 0, \\; \\frac{\\partial F}{\\partial y} = 0",
    intermediateSteps: ["Step 1: Set up the determinant condition for pair of lines:\n$$\\Delta = abc + 2fgh - af^2 - bg^2 - ch^2 = 0$$\nSubstitute coefficients: $a = 2, b = 2, c = k, h = 5/2, g = 7/2, f = 5/2$:\n$$2(2)(k) + 2\\left(\\frac{5}{2}\\right)\\left(\\frac{7}{2}\\right)\\left(\\frac{5}{2}\\right) - 2\\left(\\frac{5}{2}\\right)^2 - 2\\left(\\frac{7}{2}\\right)^2 - k\\left(\\frac{5}{2}\\right)^2 = 0$$", "Step 2: Simplify terms:\n$$4k + \\frac{175}{4} - 2\\left(\\frac{25}{4}\\right) - 2\\left(\\frac{49}{4}\\right) - \\frac{25}{4}k = 0$$\n$$4k - \\frac{25}{4}k + \\frac{175 - 50 - 98}{4} = 0$$\n$$-\\frac{9}{4}k + \\frac{27}{4} = 0 \\implies 9k = 27 \\implies k = 3$$", "Step 3: Find point of intersection using partial derivatives of $F(x, y) = 2x^2 + 5xy + 2y^2 + 7x + 5y + 3 = 0$:\n$$\\frac{\\partial F}{\\partial x} = 4x + 5y + 7 = 0 \\quad \\text{--- (1)}$$\n$$\\frac{\\partial F}{\\partial y} = 5x + 4y + 5 = 0 \\quad \\text{--- (2)}$$", "Step 4: Solve system (1) and (2):\nMultiply (1) by 4: $16x + 20y + 28 = 0$.\nMultiply (2) by 5: $25x + 20y + 25 = 0$.\nSubtract: $-9x + 3 = 0 \\implies 9x = 3 \\implies x = \\frac{1}{3}$.\nSubstitute into (1): $4(1/3) + 5y + 7 = 0 \\implies 5y = -7 - 4/3 = -\\frac{25}{3} \\implies y = -\\frac{5}{3}$."],
    finalAnswer: "$k = 3$; the point of intersection is $\\left(\\frac{1}{3}, -\\frac{5}{3}\\right)$.",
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
    id: "q-g11-mat-ex11_1-q02",
    chapterId: 'g11-mat-c10',
    subjectId: 'g11-sci-math',
    grade: '11',
    stream: 'science',
    type: "derivation",
    questionText: "If a line makes angles $\\alpha, \\beta, \\gamma$ with the positive $x, y, z$-axes respectively, prove that:\n(a) $\\cos^2\\alpha + \\cos^2\\beta + \\cos^2\\gamma = 1$\n(b) $\\sin^2\\alpha + \\sin^2\\beta + \\sin^2\\gamma = 2$",
    marks: 4,
    difficulty: "medium",
    curriculumRef: "Grade 11 Mathematics Manual, Exercise 11.1, Question 2",
    exerciseNumber: "11.1",
    exerciseId: "ex11_1",
    topicTitle: "3D Coordinates & Direction Cosines",
    questionNumber: "2",
    isModelQuestion: false,
    givenData: ["Direction angles \u03b1, \u03b2, \u03b3; direction cosines l = cos \u03b1, m = cos \u03b2, n = cos \u03b3"],
    toCalculateOrProve: "Prove l^2 + m^2 + n^2 = 1 and \u2211 sin^2 \u03b1 = 2",
    relevantFormula: "\\vec{r} = x\\hat{i} + y\\hat{j} + z\\hat{k} = r(l\\hat{i} + m\\hat{j} + n\\hat{k})",
    intermediateSteps: ["Step 1: Let $P(x, y, z)$ be a point along the line such that $OP = r = \\sqrt{x^2 + y^2 + z^2}$.", "Step 2: By projection of $OP$ onto the coordinate axes:\n$$x = r\\cos\\alpha = rl, \\quad y = r\\cos\\beta = rm, \\quad z = r\\cos\\gamma = rn$$", "Step 3: Square and sum the coordinates:\n$$x^2 + y^2 + z^2 = r^2\\cos^2\\alpha + r^2\\cos^2\\beta + r^2\\cos^2\\gamma$$\n$$r^2 = r^2(\\cos^2\\alpha + \\cos^2\\beta + \\cos^2\\gamma)$$", "Step 4: Divide by $r^2 \\ne 0$:\n$$\\cos^2\\alpha + \\cos^2\\beta + \\cos^2\\gamma = 1 \\iff l^2 + m^2 + n^2 = 1$$", "Step 5: For part (b), substitute $\\cos^2\\theta = 1 - \\sin^2\\theta$:\n$$(1 - \\sin^2\\alpha) + (1 - \\sin^2\\beta) + (1 - \\sin^2\\gamma) = 1$$\n$$3 - (\\sin^2\\alpha + \\sin^2\\beta + \\sin^2\\gamma) = 1$$\n$$\\sin^2\\alpha + \\sin^2\\beta + \\sin^2\\gamma = 3 - 1 = 2$$\nHence proved."],
    finalAnswer: "Proved: $\\cos^2\\alpha + \\cos^2\\beta + \\cos^2\\gamma = 1$ and $\\sin^2\\alpha + \\sin^2\\beta + \\sin^2\\gamma = 2$.",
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
    id: "q-g11-mat-ex11_2-q01",
    chapterId: 'g11-mat-c10',
    subjectId: 'g11-sci-math',
    grade: '11',
    stream: 'science',
    type: "numerical",
    questionText: "Find the equation of the plane passing through the three non-collinear points $A(1, 1, 0)$, $B(1, 2, 1)$, and $C(-2, 2, -1)$. Also find the perpendicular distance of this plane from the origin.",
    marks: 4,
    difficulty: "medium",
    curriculumRef: "Grade 11 Mathematics Manual, Exercise 11.2, Question 1",
    exerciseNumber: "11.2",
    exerciseId: "ex11_2",
    topicTitle: "Planes & Lines in 3D Space",
    questionNumber: "1",
    isModelQuestion: false,
    givenData: ["Points: A(1, 1, 0), B(1, 2, 1), C(-2, 2, -1)"],
    toCalculateOrProve: "Find plane equation det = 0 and distance d from (0, 0, 0)",
    relevantFormula: "\\begin{vmatrix} x - x_1 & y - y_1 & z - z_1 \\\\ x_2 - x_1 & y_2 - y_1 & z_2 - z_1 \\\\ x_3 - x_1 & y_3 - y_1 & z_3 - z_1 \\end{vmatrix} = 0; \\quad d = \\frac{|D|}{\\sqrt{A^2 + B^2 + C^2}}",
    intermediateSteps: ["Step 1: Set up the determinant condition using point $A(1, 1, 0)$:\n$$\\begin{vmatrix} x - 1 & y - 1 & z - 0 \\\\ 1 - 1 & 2 - 1 & 1 - 0 \\\\ -2 - 1 & 2 - 1 & -1 - 0 \\end{vmatrix} = 0$$\n$$\\begin{vmatrix} x - 1 & y - 1 & z \\\\ 0 & 1 & 1 \\\\ -3 & 1 & -1 \\end{vmatrix} = 0$$", "Step 2: Expand the determinant along row 1:\n$$(x - 1)[1(-1) - 1(1)] - (y - 1)[0(-1) - 1(-3)] + z[0(1) - 1(-3)] = 0$$\n$$(x - 1)(-2) - (y - 1)(3) + z(3) = 0$$\n$$-2x + 2 - 3y + 3 + 3z = 0$$\n$$-2x - 3y + 3z + 5 = 0 \\implies 2x + 3y - 3z - 5 = 0$$", "Step 3: Verify the points satisfy $2x + 3y - 3z = 5$:\n- $A(1, 1, 0)$: $2(1) + 3(1) - 0 = 5$ (Valid)\n- $B(1, 2, 1)$: $2(1) + 3(2) - 3(1) = 2 + 6 - 3 = 5$ (Valid)\n- $C(-2, 2, -1)$: $2(-2) + 3(2) - 3(-1) = -4 + 6 + 3 = 5$ (Valid)", "Step 4: Compute perpendicular distance from $(0, 0, 0)$:\n$$d = \\frac{|2(0) + 3(0) - 3(0) - 5|}{\\sqrt{2^2 + 3^2 + (-3)^2}} = \\frac{5}{\\sqrt{4 + 9 + 9}} = \\frac{5}{\\sqrt{22}}\\text{ units}$$"],
    finalAnswer: "Equation of plane: $2x + 3y - 3z - 5 = 0$; distance from origin: $\\frac{5}{\\sqrt{22}} \\approx 1.066$ units.",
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
    id: "q-g11-mat-ex12_1-q01",
    chapterId: 'g11-mat-c11',
    subjectId: 'g11-sci-math',
    grade: '11',
    stream: 'science',
    type: "numerical",
    questionText: "Given vectors $\\vec{a} = 2\\hat{i} - \\hat{j} + 3\\hat{k}$ and $\\vec{b} = \\hat{i} + 2\\hat{j} - \\hat{k}$:\n(a) Find the dot product $\\vec{a} \\cdot \\vec{b}$ and the angle between them.\n(b) Find the projection of $\\vec{a}$ on $\\vec{b}$.\n(c) Find the cross product $\\vec{a} \\times \\vec{b}$ and the unit vector perpendicular to both $\\vec{a}$ and $\\vec{b}$.",
    marks: 4,
    difficulty: "medium",
    curriculumRef: "Grade 11 Mathematics Manual, Exercise 12.1, Question 1",
    exerciseNumber: "12.1",
    exerciseId: "ex12_1",
    topicTitle: "Vectors, Dot & Cross Products",
    questionNumber: "1",
    isModelQuestion: false,
    givenData: ["a = 2i - j + 3k", "b = i + 2j - k"],
    toCalculateOrProve: "Evaluate a \u00b7 b, \u03b8, projection, a \u00d7 b, and unit normal n^",
    relevantFormula: "\\vec{a} \\cdot \\vec{b} = a_x b_x + a_y b_y + a_z b_z; \\quad \\cos\\theta = \\frac{\\vec{a} \\cdot \\vec{b}}{|\\vec{a}| |\\vec{b}|}; \\quad \\hat{n} = \\frac{\\vec{a} \\times \\vec{b}}{|\\vec{a} \\times \\vec{b}|}",
    intermediateSteps: ["Step 1: Compute magnitudes and dot product:\n$$|\\vec{a}| = \\sqrt{2^2 + (-1)^2 + 3^2} = \\sqrt{4 + 1 + 9} = \\sqrt{14}$$\n$$|\\vec{b}| = \\sqrt{1^2 + 2^2 + (-1)^2} = \\sqrt{1 + 4 + 1} = \\sqrt{6}$$\n$$\\vec{a} \\cdot \\vec{b} = (2)(1) + (-1)(2) + (3)(-1) = 2 - 2 - 3 = -3$$", "Step 2: Find angle $\\theta$:\n$$\\cos\\theta = \\frac{\\vec{a} \\cdot \\vec{b}}{|\\vec{a}| |\\vec{b}|} = \\frac{-3}{\\sqrt{14}\\sqrt{6}} = \\frac{-3}{\\sqrt{84}} = \\frac{-3}{2\\sqrt{21}} \\implies \\theta = \\arccos\\left(\\frac{-3}{2\\sqrt{21}}\\right) \\approx 109.1^\\circ$$", "Step 3: Find scalar projection of $\\vec{a}$ on $\\vec{b}$:\n$$\\text{proj}_{\\vec{b}}\\vec{a} = \\frac{\\vec{a} \\cdot \\vec{b}}{|\\vec{b}|} = \\frac{-3}{\\sqrt{6}} = -\\frac{\\sqrt{6}}{2}$$", "Step 4: Compute cross product $\\vec{a} \\times \\vec{b}$:\n$$\\vec{a} \\times \\vec{b} = \\begin{vmatrix} \\hat{i} & \\hat{j} & \\hat{k} \\\\ 2 & -1 & 3 \\\\ 1 & 2 & -1 \\end{vmatrix} = \\hat{i}(1 - 6) - \\hat{j}(-2 - 3) + \\hat{k}(4 - (-1)) = -5\\hat{i} + 5\\hat{j} + 5\\hat{k}$$", "Step 5: Compute unit normal vector $\\hat{n}$:\n$$|\\vec{a} \\times \\vec{b}| = \\sqrt{(-5)^2 + 5^2 + 5^2} = \\sqrt{25 + 25 + 25} = 5\\sqrt{3}$$\n$$\\hat{n} = \\frac{-5\\hat{i} + 5\\hat{j} + 5\\hat{k}}{5\\sqrt{3}} = \\frac{-\\hat{i} + \\hat{j} + \\hat{k}}{\\sqrt{3}}$$"],
    finalAnswer: "$\\vec{a} \\cdot \\vec{b} = -3$; angle $\\theta = \\arccos\\left(\\frac{-3}{2\\sqrt{21}}\\right)$; projection $= -\\frac{\\sqrt{6}}{2}$; $\\vec{a} \\times \\vec{b} = -5\\hat{i} + 5\\hat{j} + 5\\hat{k}$; unit normal $\\hat{n} = \\frac{-\\hat{i} + \\hat{j} + \\hat{k}}{\\sqrt{3}}$.",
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
