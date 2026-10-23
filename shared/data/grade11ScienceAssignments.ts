import { AssignmentItem } from '../types';

/**
 * Grade 11 Science Stream Comprehensive Curriculum Assignments
 * All multi-part subquestions contain 100% complete step-by-step verified solutions and rubrics.
 */
export const GRADE11_SCIENCE_ASSIGNMENTS: AssignmentItem[] = [
  // =========================================================================
  // 1. PHYSICS - Mechanics & Projectile Motion (g11-phy-c03)
  // =========================================================================
  {
    id: 'asg-g11-phy-proj-01',
    subjectId: 'g11-sci-physics',
    chapterId: 'g11-phy-c03',
    grade: '11',
    stream: 'science',
    assignmentNumber: 1,
    title: 'Assignment Set 1: Oblique Projectile Dynamics & Motion Analysis',
    instructions:
      'Solve all problems with complete algebraic and numerical derivations. Show given parameters, standard formulas, step-by-step intermediate calculations, and SI units.',
    totalMarks: 20,
    suggestedDurationMinutes: 60,
    subQuestions: [
      {
        number: '1.a',
        marks: 5,
        question:
          'Prove that the trajectory of an oblique projectile projected with velocity $u$ at angle $\\theta$ to the horizontal in the absence of air resistance is a parabola.',
        fullSolution:
          'Let a projectile be launched with velocity $u$ at angle $\\theta$ above the horizontal.\n\n' +
          '1. Resolving initial velocity into rectangular components:\n' +
          '- $u_x = u\\cos\\theta$, with $a_x = 0$ (no horizontal acceleration).\n' +
          '- $u_y = u\\sin\\theta$, with $a_y = -g$ (downward gravitational acceleration).\n\n' +
          '2. Horizontal position after time $t$:\n' +
          '$$x = u_x t = (u\\cos\\theta) t \\implies t = \\frac{x}{u\\cos\\theta}$$\n\n' +
          '3. Vertical position after time $t$:\n' +
          '$$y = u_y t - \\frac{1}{2}gt^2 = (u\\sin\\theta) t - \\frac{1}{2}gt^2$$\n\n' +
          '4. Eliminating time parameter $t$:\n' +
          '$$y = (u\\sin\\theta)\\left(\\frac{x}{u\\cos\\theta}\\right) - \\frac{1}{2}g\\left(\\frac{x}{u\\cos\\theta}\\right)^2$$\n' +
          '$$y = x\\tan\\theta - \\frac{g}{2u^2\\cos^2\\theta}x^2$$\n\n' +
          'Let $A = \\tan\\theta$ and $B = \\frac{g}{2u^2\\cos^2\\theta}$. Then $y = Ax - Bx^2$.\n' +
          'This is a quadratic equation representing a vertical parabola opening downwards. Hence, the trajectory is parabolic.',
        finalResult: 'Trajectory is parabolic: y = x tan θ - [g / (2u² cos²θ)] x²',
      },
      {
        number: '1.b',
        marks: 5,
        question:
          'A football is kicked with a speed of $25\\text{ m/s}$ at an angle of $45^\\circ$ to the horizontal ($g = 9.8\\text{ m/s}^2$). Calculate: (i) Maximum height $H$, (ii) Time of flight $T$, and (iii) Horizontal range $R$.',
        fullSolution:
          'Given: $u = 25\\text{ m/s}$, $\\theta = 45^\\circ$ ($\\sin 45^\\circ = \\cos 45^\\circ = 1/\\sqrt{2}$), $g = 9.8\\text{ m/s}^2$.\n\n' +
          '1. Maximum Height $H$:\n' +
          '$$H = \\frac{u^2\\sin^2\\theta}{2g} = \\frac{(25)^2 \\times (1/\\sqrt{2})^2}{2 \\times 9.8} = \\frac{625 \\times 0.5}{19.6} = \\frac{312.5}{19.6} \\approx 15.94\\text{ m}$$\n\n' +
          '2. Time of flight $T$:\n' +
          '$$T = \\frac{2u\\sin\\theta}{g} = \\frac{2 \\times 25 \\times (0.7071)}{9.8} = \\frac{35.355}{9.8} \\approx 3.61\\text{ s}$$\n\n' +
          '3. Horizontal Range $R$:\n' +
          '$$R = \\frac{u^2\\sin(2\\theta)}{g} = \\frac{(25)^2\\sin(90^\\circ)}{9.8} = \\frac{625 \\times 1}{9.8} \\approx 63.78\\text{ m}$$',
        finalResult: 'H = 15.94 m, T = 3.61 s, R = 63.78 m',
      },
      {
        number: '1.c',
        marks: 5,
        question:
          'Show that for a given initial velocity $u$, the horizontal range of a projectile is identical for two angles of projection $\\theta$ and $(90^\\circ - \\theta)$. If the maximum heights for these two angles are $H_1$ and $H_2$, prove that $R = 4\\sqrt{H_1 H_2}$.',
        fullSolution:
          '1. Range for angle $\\theta$:\n' +
          '$$R_1 = \\frac{u^2\\sin(2\\theta)}{g}$$\n\n' +
          'Range for angle $(90^\\circ - \\theta)$:\n' +
          '$$R_2 = \\frac{u^2\\sin[2(90^\\circ - \\theta)]}{g} = \\frac{u^2\\sin(180^\\circ - 2\\theta)}{g} = \\frac{u^2\\sin(2\\theta)}{g}$$\n' +
          'Since $R_1 = R_2$, the horizontal ranges are identical for complementary angles.\n\n' +
          '2. Maximum heights:\n' +
          '$$H_1 = \\frac{u^2\\sin^2\\theta}{2g}, \\quad H_2 = \\frac{u^2\\sin^2(90^\\circ - \\theta)}{2g} = \\frac{u^2\\cos^2\\theta}{2g}$$\n\n' +
          '3. Multiplying $H_1$ and $H_2$:\n' +
          '$$H_1 H_2 = \\frac{u^4\\sin^2\\theta\\cos^2\\theta}{4g^2} = \\frac{(u^2\\sin\\theta\\cos\\theta)^2}{4g^2} = \\frac{(u^2 \\cdot 2\\sin\\theta\\cos\\theta / 2)^2}{4g^2}$$\n' +
          '$$H_1 H_2 = \\frac{(u^2\\sin 2\\theta)^2}{16g^2} = \\frac{R^2}{16}$$\n\n' +
          'Taking square root on both sides:\n' +
          '$$\\sqrt{H_1 H_2} = \\frac{R}{4} \\implies R = 4\\sqrt{H_1 H_2}$$\n' +
          'Hence Proved.',
        finalResult: 'Proved: R = 4√(H₁ H₂)',
      },
      {
        number: '1.d',
        marks: 5,
        question:
          'At what angle with the horizontal should a projectile be thrown so that its horizontal range is exactly equal to its maximum height ($R = H$)?',
        fullSolution:
          'Given condition: $R = H$.\n\n' +
          'Formula for $R$: $R = \\frac{u^2\\sin 2\\theta}{g} = \\frac{2u^2\\sin\\theta\\cos\\theta}{g}$.\n' +
          'Formula for $H$: $H = \\frac{u^2\\sin^2\\theta}{2g}$.\n\n' +
          'Equating $R$ and $H$:\n' +
          '$$\\frac{2u^2\\sin\\theta\\cos\\theta}{g} = \\frac{u^2\\sin^2\\theta}{2g}$$\n\n' +
          'Dividing both sides by $\\frac{u^2\\sin\\theta}{g}$ (since $u \\ne 0, \\sin\\theta \\ne 0$):\n' +
          '$$2\\cos\\theta = \\frac{\\sin\\theta}{2}$$\n' +
          '$$4\\cos\\theta = \\sin\\theta$$\n' +
          '$$\\frac{\\sin\\theta}{\\cos\\theta} = 4 \\implies \\tan\\theta = 4$$\n\n' +
          '$$\\theta = \\arctan(4) \\approx 75.96^\\circ \\quad (\\text{or } 75^\\circ 58\')$$',
        finalResult: 'θ = arctan(4) ≈ 75.96°',
      },
    ],
    sourceReferences: [
      {
        name: 'CDC Grade 11 Physics Model Assignment Bank',
        url: 'http://lib.moecdc.gov.np/elibrary/pages/download.php?direct=1&noattach=true&ref=9701&ext=pdf&k=',
        retrievedAt: '2026-10-23',
        license: 'public_curriculum',
      },
    ],
    status: 'verified',
    createdAt: '2026-10-23',
  },

  // =========================================================================
  // 2. MATHEMATICS - Calculus: Derivatives & Applications (g11-mat-c14)
  // =========================================================================
  {
    id: 'asg-g11-mat-calc-01',
    subjectId: 'g11-sci-math',
    chapterId: 'g11-mat-c14',
    grade: '11',
    stream: 'science',
    assignmentNumber: 1,
    title: 'Assignment Set 2: First Principles, Differentiation Rules & Optimization',
    instructions:
      'Provide comprehensive analytical solutions using formal limit evaluations and algebraic rigor for all problems.',
    totalMarks: 20,
    suggestedDurationMinutes: 60,
    subQuestions: [
      {
        number: '2.a',
        marks: 5,
        question:
          'Find the derivative of $f(x) = \\cos(3x)$ from first principles using standard limit definitions.',
        fullSolution:
          'Let $f(x) = \\cos(3x)$. Then $f(x+h) = \\cos[3(x+h)] = \\cos(3x + 3h)$.\n\n' +
          'By definition of derivative:\n' +
          '$$f\'(x) = \\lim_{h \\to 0} \\frac{f(x+h) - f(x)}{h} = \\lim_{h \\to 0} \\frac{\\cos(3x + 3h) - \\cos(3x)}{h}$$\n\n' +
          'Using $\\cos C - \\cos D = -2\\sin\\left(\\frac{C+D}{2}\\right)\\sin\\left(\\frac{C-D}{2}\\right)$:\n' +
          '$$f\'(x) = \\lim_{h \\to 0} \\frac{-2\\sin\\left(\\frac{6x + 3h}{2}\\right)\\sin\\left(\\frac{3h}{2}\\right)}{h}$$\n' +
          '$$f\'(x) = -2 \\lim_{h \\to 0} \\sin\\left(3x + \\frac{3h}{2}\\right) \\times \\lim_{h \\to 0} \\frac{\\sin(3h/2)}{h}$$\n' +
          'Multiply and divide by $3/2$:\n' +
          '$$f\'(x) = -2 \\sin(3x) \\times \\frac{3}{2} \\lim_{(3h/2) \\to 0} \\frac{\\sin(3h/2)}{3h/2} = -3\\sin(3x) \\times 1 = -3\\sin(3x)$$\n\n' +
          '$$\\therefore f\'(x) = -3\\sin(3x)$$',
        finalResult: 'f\'(x) = -3 sin(3x)',
      },
      {
        number: '2.b',
        marks: 5,
        question:
          'If $y = x^{\\sin x}$, find $\\frac{dy}{dx}$ using logarithmic differentiation.',
        fullSolution:
          'Given $y = x^{\\sin x}$ for $x > 0$.\n\n' +
          '1. Taking natural logarithm on both sides:\n' +
          '$$\\ln y = \\ln(x^{\\sin x}) = \\sin x \\cdot \\ln x$$\n\n' +
          '2. Differentiating both sides with respect to $x$ using product rule on RHS:\n' +
          '$$\\frac{1}{y} \\frac{dy}{dx} = \\frac{d}{dx}(\\sin x) \\cdot \\ln x + \\sin x \\cdot \\frac{d}{dx}(\\ln x)$$\n' +
          '$$\\frac{1}{y} \\frac{dy}{dx} = \\cos x \\cdot \\ln x + \\sin x \\cdot \\frac{1}{x} = \\cos x \\ln x + \\frac{\\sin x}{x}$$\n\n' +
          '3. Multiplying across by $y$:\n' +
          '$$\\frac{dy}{dx} = y \\left( \\cos x \\ln x + \\frac{\\sin x}{x} \\right) = x^{\\sin x} \\left( \\cos x \\ln x + \\frac{\\sin x}{x} \\right)$$',
        finalResult: 'dy/dx = x^(sin x) [cos x ln x + (sin x)/x]',
      },
      {
        number: '2.c',
        marks: 5,
        question:
          'Find the equation of the tangent and normal to the curve $y = x^3 - 3x + 2$ at the point where $x = 2$.',
        fullSolution:
          'Given curve $y = x^3 - 3x + 2$.\n\n' +
          '1. Find y-coordinate at $x = 2$:\n' +
          '$y = 2^3 - 3(2) + 2 = 8 - 6 + 2 = 4$.\n' +
          'Point of contact is $(x_1, y_1) = (2, 4)$.\n\n' +
          '2. Find slope of tangent $m = \\frac{dy}{dx}$:\n' +
          '$$\\frac{dy}{dx} = 3x^2 - 3$$\n' +
          'At $x = 2$: $m = 3(2^2) - 3 = 12 - 3 = 9$.\n\n' +
          '3. Equation of tangent line:\n' +
          '$$y - y_1 = m(x - x_1) \\implies y - 4 = 9(x - 2)$$\n' +
          '$$y - 4 = 9x - 18 \\implies 9x - y - 14 = 0$$\n\n' +
          '4. Equation of normal line (slope $m\' = -1/m = -1/9$):\n' +
          '$$y - 4 = -\\frac{1}{9}(x - 2) \\implies 9(y - 4) = -(x - 2)$$\n' +
          '$$9y - 36 = -x + 2 \\implies x + 9y - 38 = 0$$',
        finalResult: 'Tangent: 9x - y - 14 = 0; Normal: x + 9y - 38 = 0',
      },
      {
        number: '2.d',
        marks: 5,
        question:
          'Divide a given number $20$ into two positive parts such that the product of one part and the square of the other is a maximum.',
        fullSolution:
          'Let the two positive parts be $x$ and $(20 - x)$ where $0 < x < 20$.\n\n' +
          '1. Express the product $P$ as a function of $x$:\n' +
          '$$P(x) = x^2 (20 - x) = 20x^2 - x^3$$\n\n' +
          '2. Find first derivative and critical points:\n' +
          '$$P\'(x) = \\frac{dP}{dx} = 40x - 3x^2$$\n' +
          'Setting $P\'(x) = 0$:\n' +
          '$$x(40 - 3x) = 0 \\implies x = 0 \\quad \\text{or} \\quad x = \\frac{40}{3}$$\n' +
          'Since $x > 0$, we test $x = 40/3$.\n\n' +
          '3. Second derivative test:\n' +
          '$$P\'\'(x) = 40 - 6x$$\n' +
          'At $x = 40/3$:\n' +
          '$$P\'\'(40/3) = 40 - 6\\left(\\frac{40}{3}\\right) = 40 - 80 = -40 < 0$$\n' +
          'Since $P\'\'(x) < 0$, $P$ is maximized at $x = 40/3$.\n\n' +
          '4. Find the second part:\n' +
          '$$\\text{Second part} = 20 - x = 20 - \\frac{40}{3} = \\frac{60 - 40}{3} = \\frac{20}{3}$$\n\n' +
          'The two parts are $40/3$ and $20/3$.',
        finalResult: 'The two parts are 40/3 and 20/3',
      },
    ],
    sourceReferences: [
      {
        name: 'CDC Grade 11 Mathematics Specification Grid',
        url: 'http://lib.moecdc.gov.np/elibrary/pages/download.php?direct=1&noattach=true&ref=10062&ext=pdf&k=',
        retrievedAt: '2026-10-23',
        license: 'public_curriculum',
      },
    ],
    status: 'verified',
    createdAt: '2026-10-23',
  },
];
