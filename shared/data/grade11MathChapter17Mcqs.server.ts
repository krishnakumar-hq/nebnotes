import type { MathChapter17McqItem } from './grade11MathChapter17Learning';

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
