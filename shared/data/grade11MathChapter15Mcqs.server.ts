import type { MathChapter15McqItem } from './grade11MathChapter15Learning';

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
