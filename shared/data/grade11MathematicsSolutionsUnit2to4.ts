import { SolvedQuestion } from '../types';

/**
 * Grade 11 Mathematics Solution Manual — Units 2 to 4:
 * Trigonometry, Analytic Geometry, and Vectors
 * Covers Chapters 8 to 12:
 * - Chapter 8: Trigonometry (Inverse Circular Functions & Trigonometric Equations) (Exercises 8.1, 8.2)
 * - Chapter 9: Analytic Geometry — Straight Lines (Exercise 9.1)
 * - Chapter 10: Pair of Straight Lines (Exercise 10.1)
 * - Chapter 11: Coordinates in Space (3D Geometry) (Exercises 11.1, 11.2)
 * - Chapter 12: Vectors (Exercise 12.1)
 *
 * All questions are strictly aligned with the NEB/CDC Grade 11 Mathematics curriculum.
 */
export const GRADE11_MATH_SOLUTIONS_UNIT2TO4: SolvedQuestion[] = [
  // =========================================================================
  // CHAPTER 8: TRIGONOMETRY (INVERSE CIRCULAR & TRIG EQUATIONS)
  // =========================================================================
  {
    id: 'q-g11-mat-ex8_1-q02',
    chapterId: 'g11-mat-c08',
    subjectId: 'g11-sci-math',
    grade: '11',
    stream: 'science',
    type: 'derivation',
    questionText: 'Prove that $\\tan^{-1}\\left(\\frac{1}{2}\\right) + \\tan^{-1}\\left(\\frac{1}{3}\\right) = \\frac{\\pi}{4}$.',
    marks: 3,
    difficulty: 'easy',
    curriculumRef: 'Grade 11 Mathematics Manual, Exercise 8.1, Question 2(a)',
    isModelQuestion: false,
    givenData: ['LHS = tan⁻¹(1/2) + tan⁻¹(1/3)', 'x = 1/2 > 0, y = 1/3 > 0, xy = (1/2)(1/3) = 1/6 < 1'],
    toCalculateOrProve: 'Prove LHS = π/4',
    relevantFormula: '\\tan^{-1} x + \\tan^{-1} y = \\tan^{-1}\\left(\\frac{x + y}{1 - xy}\\right) \\quad \\text{for } xy < 1',
    intermediateSteps: [
      'Step 1: Check the applicability condition: Here $x = \\frac{1}{2}$ and $y = \\frac{1}{3}$. The product $xy = \\frac{1}{2} \\times \\frac{1}{3} = \\frac{1}{6} < 1$. Thus the principal formula applies without adding $\\pi$.',
      'Step 2: Substitute $x$ and $y$ into the identity:\n$$\\tan^{-1}\\left(\\frac{1}{2}\\right) + \\tan^{-1}\\left(\\frac{1}{3}\\right) = \\tan^{-1}\\left(\\frac{\\frac{1}{2} + \\frac{1}{3}}{1 - \\frac{1}{2} \\times \\frac{1}{3}}\\right)$$',
      'Step 3: Simplify numerator and denominator:\nNumerator: $\\frac{1}{2} + \\frac{1}{3} = \\frac{3 + 2}{6} = \\frac{5}{6}$\nDenominator: $1 - \\frac{1}{6} = \\frac{5}{6}$',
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
    chapterId: 'g11-mat-c08',
    subjectId: 'g11-sci-math',
    grade: '11',
    stream: 'science',
    type: 'derivation',
    questionText: 'Prove that $4\\tan^{-1}\\left(\\frac{1}{5}\\right) - \\tan^{-1}\\left(\\frac{1}{239}\\right) = \\frac{\\pi}{4}$ (Machin\'s Formula).',
    marks: 4,
    difficulty: 'hard',
    curriculumRef: 'Grade 11 Mathematics Manual, Exercise 8.1, Question 7',
    isModelQuestion: false,
    givenData: ['LHS = 4 tan⁻¹(1/5) - tan⁻¹(1/239)'],
    toCalculateOrProve: 'Prove LHS = π/4',
    relevantFormula: '2\\tan^{-1} x = \\tan^{-1}\\left(\\frac{2x}{1 - x^2}\\right) \\quad \\text{for } |x| < 1; \\quad \\tan^{-1} u - \\tan^{-1} v = \\tan^{-1}\\left(\\frac{u - v}{1 + uv}\\right)',
    intermediateSteps: [
      'Step 1: Compute $2\\tan^{-1}\\left(\\frac{1}{5}\\right)$:\n$$2\\tan^{-1}\\left(\\frac{1}{5}\\right) = \\tan^{-1}\\left(\\frac{2(1/5)}{1 - (1/5)^2}\\right) = \\tan^{-1}\\left(\\frac{2/5}{24/25}\\right) = \\tan^{-1}\\left(\\frac{2}{5} \\times \\frac{25}{24}\\right) = \\tan^{-1}\\left(\\frac{5}{12}\\right)$$',
      'Step 2: Double again to obtain $4\\tan^{-1}\\left(\\frac{1}{5}\\right) = 2\\left[2\\tan^{-1}\\left(\\frac{1}{5}\\right)\\right] = 2\\tan^{-1}\\left(\\frac{5}{12}\\right)$:\n$$2\\tan^{-1}\\left(\\frac{5}{12}\\right) = \\tan^{-1}\\left(\\frac{2(5/12)}{1 - (5/12)^2}\\right) = \\tan^{-1}\\left(\\frac{5/6}{1 - 25/144}\\right) = \\tan^{-1}\\left(\\frac{5/6}{119/144}\\right)$$\n$$= \\tan^{-1}\\left(\\frac{5}{6} \\times \\frac{144}{119}\\right) = \\tan^{-1}\\left(\\frac{120}{119}\\right)$$',
      'Step 3: Now evaluate $4\\tan^{-1}\\left(\\frac{1}{5}\\right) - \\tan^{-1}\\left(\\frac{1}{239}\\right) = \\tan^{-1}\\left(\\frac{120}{119}\\right) - \\tan^{-1}\\left(\\frac{1}{239}\\right)$:\n$$= \\tan^{-1}\\left(\\frac{\\frac{120}{119} - \\frac{1}{239}}{1 + \\frac{120}{119} \\times \\frac{1}{239}}\\right)$$',
      'Step 4: Simplify the fraction:\nNumerator: $120 \\times 239 - 119 = 28680 - 119 = 28561$\nDenominator: $119 \\times 239 + 120 = 28441 + 120 = 28561$\n$$\\frac{28561}{28561} = 1$$',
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
    chapterId: 'g11-mat-c08',
    subjectId: 'g11-sci-math',
    grade: '11',
    stream: 'science',
    type: 'numerical',
    questionText: 'Find the general solution of the trigonometric equation $\\sqrt{3}\\cos\\theta + \\sin\\theta = \\sqrt{2}$.',
    marks: 4,
    difficulty: 'medium',
    curriculumRef: 'Grade 11 Mathematics Manual, Exercise 8.2, Question 4',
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
    chapterId: 'g11-mat-c09',
    subjectId: 'g11-sci-math',
    grade: '11',
    stream: 'science',
    type: 'numerical',
    questionText: 'Find the perpendicular distance from the point $P(2, 3)$ to the line $3x - 4y + 1 = 0$, and find the distance between the parallel lines $3x - 4y + 1 = 0$ and $3x - 4y - 9 = 0$.',
    marks: 4,
    difficulty: 'easy',
    curriculumRef: 'Grade 11 Mathematics Manual, Exercise 9.1, Question 5',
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
    chapterId: 'g11-mat-c09',
    subjectId: 'g11-sci-math',
    grade: '11',
    stream: 'science',
    type: 'derivation',
    questionText: 'Find the equations of the bisectors of the angles between the lines $3x + 4y - 12 = 0$ and $5x - 12y + 26 = 0$, and identify which one bisects the acute angle.',
    marks: 5,
    difficulty: 'hard',
    curriculumRef: 'Grade 11 Mathematics Manual, Exercise 9.1, Question 9',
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
  }
];
