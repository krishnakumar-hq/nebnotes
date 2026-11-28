// Grade 11 Mathematics — Unit 7: Computational Methods
// Chapter 20: Numerical Integration
// Verified against CDC Nepal Grade 11 Mathematics Curriculum & Basic Mathematics Grade XI

import { SolvedQuestion } from '../types';

export type MathChapter20Module = 'notes' | 'worked' | 'exercises' | 'mcqs' | 'important';

export interface MathChapter20Section {
  id: string;
  number: string;
  title: string;
  learningOutcomes: string[];
  content: string;
}

export interface MathChapter20QuestionItem {
  id: string;
  exerciseNumber: '20.1' | '20.2';
  questionNumber: string;
  subQuestionNumber?: string;
  title: string;
  prompt: string;
  method: string;
  relevantFormula?: string;
  steps: string[];
  finalAnswer: string;
  conclusion?: string;
  verifiedNotes?: string;
  difficulty: 'easy' | 'medium' | 'hard';
}

export interface MathChapter20McqItem {
  id: string;
  category: 'trapezoidal' | 'simpson' | 'error-bound' | 'comparison';
  questionNumber: number;
  questionText: string;
  options: { key: 'A' | 'B' | 'C' | 'D'; text: string }[];
  correctOptionKey: 'A' | 'B' | 'C' | 'D';
  explanation: string;
  conceptTag: string;
}

export interface MathChapter20WorkedExample {
  id: string;
  exampleNumber: number;
  title: string;
  problem: string;
  concept: string;
  steps: string[];
  finalAnswer: string;
  conclusion?: string;
}

export interface MathChapter20ImportantQuestion {
  id: string;
  number: number;
  title: string;
  type: 'theorem_proof' | 'short_analytical' | 'long_derivation' | 'applied_integration';
  question: string;
  marks: number;
  solution: string;
  nebRelevance: string;
}

export const MATH_CHAPTER20_METADATA = {
  subject: 'Mathematics',
  grade: '11',
  unitNumber: 7,
  unitTitle: 'Computational Methods',
  chapterNumber: 20,
  chapterTitle: 'Numerical Integration',
  canonicalChapterId: 'g11-mat-text-c20',
  legacyChapterId: 'g11-mat-c16',
  sourceManual: 'CDC Nepal Grade 11 Mathematics & Basic Mathematics Grade XI (Sukunda Pustak Bhawan)',
  totalExercises: 2,
  exerciseSubparts: {
    '20.1': 18, // Q1(4) + Q2(4) + Q3(4) + Q4(6) = 18
    '20.2': 21, // Q1(3) + Q2(3) + Q3(3) + Q4(6) + Q5(3) + Q6(1) + Q7(2) = 21
  },
  totalExerciseProblems: 39,
  totalWorkedExamples: 6,
  totalMcqs: 17,
  totalImportantQuestions: 8,
  grandTotalItems: 70,
};

export const MATH_CHAPTER20_NOTES: MathChapter20Section[] = [
  {
    id: 'notes-sec-1',
    number: '20.1',
    title: 'Need for Numerical Integration (Quadrature)',
    learningOutcomes: [
      'Recognize definite integrals that lack elementary antiderivatives (e.g. e^{-x^2}, sqrt(sin x)).',
      'Partition an interval [a, b] into n equal sub-intervals of width h = (b - a)/n.',
      'Understand numerical integration as approximating the area under y = f(x) using discrete ordinates.',
    ],
    content: `When evaluating a definite integral $I = \\int_a^b f(x)\\,dx$, the Fundamental Theorem of Calculus requires an elementary antiderivative $F(x)$. However, many important integrals—such as $\\int_0^1 e^{-x^2}\\,dx$ or $\\int_0^{\\pi/2} \\sqrt{\\sin x}\\,dx$—have no closed-form elementary antiderivative, or $f(x)$ is only known from experimental data points $(x_i, y_i)$.

To approximate $I$, we divide $[a, b]$ into $n$ equal sub-intervals of width:

$$h = \\frac{b - a}{n}, \\qquad x_i = a + i h \\quad (i = 0, 1, \\dots, n), \\qquad y_i = f(x_i)$$`,
  },
  {
    id: 'notes-sec-2',
    number: '20.2',
    title: 'The Trapezoidal Rule',
    learningOutcomes: [
      'Derive the composite Trapezoidal Rule by joining consecutive points with straight lines.',
      'Apply the Trapezoidal formula for both tabular data and analytical functions.',
      'Evaluate the Trapezoidal error bound using the second derivative.',
    ],
    content: `In the **Trapezoidal Rule**, the curve $y = f(x)$ over each sub-interval $[x_{i-1}, x_i]$ is approximated by a straight chord, forming a trapezoid of area $\\frac{h}{2}(y_{i-1} + y_i)$.

Summing all $n$ trapezoids yields the **Composite Trapezoidal Rule**:

$$\\int_a^b f(x)\\,dx \\approx \\frac{h}{2}\\left[(y_0 + y_n) + 2(y_1 + y_2 + \\cdots + y_{n-1})\\right]$$

**Key Properties:**
- Works for **any** positive integer $n$ (even or odd).
- Exact for linear polynomials (degree $\\le 1$).
- **Error Bound:** If $|f''(x)| \\le M_2$ on $[a, b]$, then

$$|E_T| \\le \\frac{(b - a)^3}{12n^2} M_2 = \\frac{b - a}{12} h^2 M_2$$`,
  },
  {
    id: 'notes-sec-3',
    number: '20.3',
    title: 'Simpson’s 1/3 Rule',
    learningOutcomes: [
      'Understand Simpson’s 1/3 Rule as quadratic (parabolic) interpolation over pairs of sub-intervals.',
      'Apply the 1-4-2-4-...-2-4-1 weighting pattern accurately.',
      'Recognize why Simpson’s 1/3 Rule requires an even number of sub-intervals (n even).',
    ],
    content: `**Simpson’s 1/3 Rule** approximates $y = f(x)$ over each **pair** of sub-intervals $[x_{2k}, x_{2k+2}]$ using a parabola through three consecutive points $(x_{2k}, y_{2k})$, $(x_{2k+1}, y_{2k+1})$, $(x_{2k+2}, y_{2k+2})$.

Summing over $n/2$ pairs (so **$n$ MUST be even**) gives:

$$\\int_a^b f(x)\\,dx \\approx \\frac{h}{3}\\left[(y_0 + y_n) + 4(y_1 + y_3 + \\cdots + y_{n-1}) + 2(y_2 + y_4 + \\cdots + y_{n-2})\\right]$$

**Key Properties:**
- Requires **$n$ to be even** (meaning $n + 1$ data points, an odd number of ordinates).
- Exact for polynomials up to **degree 3 (cubic)**!
- **Error Bound:** If $|f^{(4)}(x)| \\le M_4$ on $[a, b]$, then

$$|E_S| \\le \\frac{(b - a)^5}{180n^4} M_4 = \\frac{b - a}{180} h^4 M_4$$`,
  },
  {
    id: 'notes-sec-4',
    number: '20.4',
    title: 'Comparison: Trapezoidal vs. Simpson’s 1/3 Rule',
    learningOutcomes: [
      'Compare accuracy, degree of precision, and sub-interval constraints of both quadrature rules.',
    ],
    content: `| Feature | Trapezoidal Rule | Simpson’s 1/3 Rule |
| :--- | :--- | :--- |
| **Curve approximation** | Straight line (degree 1) | Parabolic arc (degree 2) |
| **Sub-intervals $n$** | Any positive integer ($n \\ge 1$) | Must be **even** ($n = 2, 4, 6, \\dots$) |
| **Exact for degree** | $\\le 1$ (linear) | $\\le 3$ (cubic!) |
| **Error order** | $O(h^2)$ | $O(h^4)$ (much higher accuracy) |
| **Weights pattern** | $1, 2, 2, \\dots, 2, 1$ (times $h/2$) | $1, 4, 2, 4, \\dots, 2, 4, 1$ (times $h/3$) |`,
  },
];

export const MATH_CHAPTER20_WORKED_EXAMPLES: MathChapter20WorkedExample[] = [
  {
    id: 'we-20-1',
    exampleNumber: 1,
    title: 'Trapezoidal Rule on a Rational Integral',
    problem: 'Evaluate $\\int_0^1 \\frac{dx}{1 + x}$ using the Trapezoidal Rule with $n = 4$ sub-intervals, and compare with the exact value.',
    concept: 'Composite Trapezoidal Rule',
    steps: [
      'Here $a = 0, b = 1, n = 4 \\implies h = \\frac{1 - 0}{4} = 0.25$.',
      'Compute the ordinates: $$\\begin{aligned} y_0 &= \\frac{1}{1+0} = 1.0000, & y_1 &= \\frac{1}{1.25} = 0.8000, & y_2 &= \\frac{1}{1.5} = 0.6667 \\\\[8pt] y_3 &= \\frac{1}{1.75} = 0.5714, & y_4 &= \\frac{1}{2} = 0.5000 \\end{aligned}$$',
      'Apply the Trapezoidal Rule: $$\\begin{aligned} I_T &= \\frac{0.25}{2}\\left[(1.0000 + 0.5000) + 2(0.8000 + 0.6667 + 0.5714)\\right] \\\\[8pt] &= 0.125 \\times (1.5000 + 4.0762) = 0.6970 \\end{aligned}$$',
      'Exact value is $\\ln 2 \\approx 0.6931$, so the error is $0.0039$.',
    ],
    finalAnswer: '$$I_T \\approx 0.6970$$',
    conclusion: 'Thus, Need for Numerical Integration (Quadrature) is evaluated to the stated approximation.',
  },
  {
    id: 'we-20-2',
    exampleNumber: 2,
    title: 'Simpson’s 1/3 Rule on the Same Integral',
    problem: 'Evaluate $\\int_0^1 \\frac{dx}{1 + x}$ using Simpson’s 1/3 Rule with $n = 4$.',
    concept: 'Simpson’s 1/3 Rule',
    steps: [
      'Using the same $h = 0.25$ and ordinates $y_0 = 1, y_1 = 0.8, y_2 = 0.66667, y_3 = 0.57143, y_4 = 0.5$:',
      '$$\\begin{aligned} I_S &= \\frac{0.25}{3}\\left[(y_0 + y_4) + 4(y_1 + y_3) + 2(y_2)\\right] \\\\[8pt] &= \\frac{0.25}{3}\\left[(1 + 0.5) + 4(0.8 + 0.57143) + 2(0.66667)\\right] \\\\[8pt] &= \\frac{0.25}{3}(1.5 + 5.48571 + 1.33333) = 0.69325 \\end{aligned}$$',
      'Notice $0.69325$ is within $0.0001$ of $\\ln 2 \\approx 0.69315$!',
    ],
    finalAnswer: '$$I_S \\approx 0.6933$$',
    conclusion: 'Thus, Simpson’s 1/3 Rule on the Same Integral is evaluated to the stated approximation.',
  },
  {
    id: 'we-20-3',
    exampleNumber: 3,
    title: 'Simpson’s 1/3 Rule Exactness on Cubics',
    problem: 'Evaluate $\\int_0^2 (x^3 + 1)\\,dx$ using Simpson’s 1/3 Rule with $n = 2$.',
    concept: 'Exactness for Degree ≤ 3',
    steps: [
      'Here $h = \\frac{2 - 0}{2} = 1$, with $x_0 = 0, x_1 = 1, x_2 = 2$.',
      'Step: Tabulate the ordinates $y_i = f(x_i)$.\n\n| $i$ | $y_i = f(x_i)$ |\n| :---: | :---: |\n| 0 | $1$ |\n| & y_1 | $1^3 + 1$ |\n| & y_2 | $2^3 + 1$ |',
      '$$\\begin{aligned} I_S &= \\frac{1}{3}\\left[(1 + 9) + 4(2)\\right] = \\frac{18}{3} = 6 \\end{aligned}$$',
      'Exact value: $\\left[\\frac{x^4}{4} + x\\right]_0^2 = 4 + 2 = 6$. Exact match!',
    ],
    finalAnswer: '$$I_S = 6$$',
    conclusion: 'Thus, Simpson’s 1/3 Rule Exactness on Cubics is evaluated to the stated approximation.',
  },
  {
    id: 'we-20-4',
    exampleNumber: 4,
    title: 'Approximating π via Numerical Integration',
    problem: 'Use Simpson’s 1/3 Rule with $n = 4$ to evaluate $\\int_0^1 \\frac{dx}{1 + x^2}$ and hence approximate $\\pi$.',
    concept: 'Approximating Constants',
    steps: [
      'With $h = 0.25$, $y(x) = \\frac{1}{1 + x^2}$ gives:',
      'Step: Tabulate the ordinates $y_i = f(x_i)$.\n\n| $i$ | $y_i = f(x_i)$ |\n| :---: | :---: |\n| 0 | $1.00000$ |\n| & y_1 | $0.94118$ |\n| & y_2 | $0.80000$ |\n| & y_3 | $0.64000$ |\n| & y_4 | $0.50000$ |',
      '$$\\begin{aligned} I_S &= \\frac{0.25}{3}\\left[(1 + 0.5) + 4(0.94118 + 0.64000) + 2(0.80000)\\right] = 0.78539 \\end{aligned}$$',
      'Since $\\int_0^1 \\frac{dx}{1+x^2} = \\frac{\\pi}{4}$, we get $\\pi \\approx 4 \\times 0.78539 = 3.14157$.',
    ],
    finalAnswer: '$$I_S \\approx 0.7854,\\quad \\pi \\approx 3.1416$$',
    conclusion: 'Thus, Approximating π via Numerical Integration is evaluated to the stated approximation.',
  },
  {
    id: 'we-20-5',
    exampleNumber: 5,
    title: 'Distance from Velocity Table',
    problem: 'A car’s speed $v(t)$ (m/s) at 2-second intervals is: $t = 0, 2, 4, 6, 8$ with $v = 0, 6, 10, 8, 4$. Estimate the total distance travelled using Simpson’s 1/3 Rule.',
    concept: 'Tabular Data Integration',
    steps: [
      'Here $h = 2$, $n = 4$ (even).',
      '$$\\begin{aligned} \\text{Distance} &= \\int_0^8 v(t)\\,dt \\approx \\frac{2}{3}\\left[(0 + 4) + 4(6 + 8) + 2(10)\\right] \\\\[8pt] &= \\frac{2}{3}(4 + 56 + 20) = \\frac{160}{3} \\approx 53.33\\text{ m} \\end{aligned}$$',
    ],
    finalAnswer: '$$53.33\\text{ m}$$',
    conclusion: 'Thus, Distance from Velocity Table is evaluated to the stated approximation.',
  },
  {
    id: 'we-20-6',
    exampleNumber: 6,
    title: 'Minimum Sub-intervals for Trapezoidal Error Bound',
    problem: 'Find the minimum number of sub-intervals $n$ required so the Trapezoidal Rule approximates $\\int_0^2 e^x\\,dx$ with error $\\le 0.01$.',
    concept: 'Trapezoidal Error Bound',
    steps: [
      'Step 1: Write the given function and interval.\n$f(x) = e^x$\n$x \\in [0, 2]$',
      'Step 2: Calculate the first derivative.\n$f\'(x) = \\frac{d}{dx}(e^x)$\n$f\'(x) = e^x$',
      'Step 3: Calculate the second derivative.\n$f\'\'(x) = \\frac{d}{dx}(e^x)$\n$f\'\'(x) = e^x$',
      'Step 4: Write the maximum derivative expression.\n$M_2 = \\max_{x \\in [0, 2]} |f\'\'(x)|$',
      'Step 5: Substitute the second derivative.\n$M_2 = \\max_{x \\in [0, 2]} e^x$',
      'Step 6: Evaluate the maximum on the interval (since $e^x$ is strictly increasing).\n$M_2 = e^2$',
      'Step 7: Calculate the approximate numerical value of $M_2$.\n$M_2 \\approx 7.3891$',
      'Step 8: Substitute $a = 0$, $b = 2$, and $M_2 \\approx 7.3891$ into the Trapezoidal error bound.\n$|E_T| \\le \\frac{(b - a)^3}{12n^2} M_2$\n$\\frac{(2 - 0)^3 \\times 7.3891}{12n^2} \\le 0.01$',
      'Step 9: Solve the inequality for $n$.\n$\\frac{59.1128}{12n^2} \\le 0.01$\n$n^2 \\ge \\frac{59.1128}{0.12} \\approx 492.61$\n$n \\ge 22.19$',
    ],
    finalAnswer: '$n = 23$',
    conclusion: 'At least $23$ equal sub-intervals are required to guarantee that the Trapezoidal Rule error does not exceed $0.01$ on $[0, 2]$.',
  },
];

export const MATH_CHAPTER20_EXERCISE_20_1: MathChapter20QuestionItem[] = [
  {
    id: 'ex20-1-q1a',
    exerciseNumber: '20.1',
    questionNumber: '1',
    subQuestionNumber: '(a)',
    title: 'Trapezoidal Rule on Tabular Data (h = 0.5)',
    prompt: 'Evaluate $\\int_0^3 f(x)\\,dx$ using the Trapezoidal Rule from the table: $x = 0, 0.5, 1.0, 1.5, 2.0, 2.5, 3.0$ with $f(x) = 4, 15, 28, 39, 44, 37, 16$.',
    method: 'Trapezoidal Rule (Tabular)',
    relevantFormula: '$$I_T = \\frac{h}{2}\\left[(y_0 + y_n) + 2(y_1 + \\cdots + y_{n-1})\\right]$$',
    steps: [
      'Here $h = 0.5$, $y_0 = 4$, $y_6 = 16$, and interior ordinates are $15, 28, 39, 44, 37$.',
      '$$\\begin{aligned} I_T &= \\frac{0.5}{2}\\left[(4 + 16) + 2(15 + 28 + 39 + 44 + 37)\\right] \\\\[8pt] &= 0.25\\left[20 + 2(163)\\right] \\\\[8pt] &= 0.25 \\times 346 = 86.5 \\end{aligned}$$',
    ],
    finalAnswer: '$$86.5$$',
    conclusion: 'Thus, Minimum Sub-intervals for Trapezoidal Error Bound is evaluated to the stated approximation.',
    verifiedNotes: 'Exact sum inside brackets is 20 + 326 = 346, giving 86.5.',
    difficulty: 'easy',
  },
  {
    id: 'ex20-1-q1b',
    exerciseNumber: '20.1',
    questionNumber: '1',
    subQuestionNumber: '(b)',
    title: 'Distance from Velocity-Time Table',
    prompt: 'Estimate $\\int_0^6 v(t)\\,dt$ using the Trapezoidal Rule for $t = 0, 1, 2, 3, 4, 5, 6$ and $v = 0, 4, 9, 13, 15, 12, 8$.',
    method: 'Trapezoidal Rule (Tabular)',
    relevantFormula: '$$I_T = \\frac{h}{2}\\left[(v_0 + v_6) + 2\\sum_{i=1}^5 v_i\\right]$$',
    steps: [
      'Here $h = 1$, $v_0 = 0$, $v_6 = 8$.',
      '$$\\begin{aligned} I_T &= \\frac{1}{2}\\left[(0 + 8) + 2(4 + 9 + 13 + 15 + 12)\\right] \\\\[8pt] &= 0.5\\left[8 + 2(53)\\right] = 0.5 \\times 114 = 57 \\end{aligned}$$',
    ],
    finalAnswer: '$$57$$',
    conclusion: 'Thus, Distance from Velocity-Time Table is evaluated to the stated approximation.',
    difficulty: 'easy',
  },
  {
    id: 'ex20-1-q1c',
    exerciseNumber: '20.1',
    questionNumber: '1',
    subQuestionNumber: '(c)',
    title: 'Area Under Tabulated Curve (h = 1)',
    prompt: 'Use the Trapezoidal Rule to approximate $\\int_1^5 y\\,dx$ for $x = 1, 2, 3, 4, 5$ and $y = 2.1, 3.4, 4.2, 3.8, 2.5$.',
    method: 'Trapezoidal Rule (Tabular)',
    relevantFormula: '$$I_T = \\frac{h}{2}\\left[(y_0 + y_4) + 2(y_1 + y_2 + y_3)\\right]$$',
    steps: [
      'Here $h = 1$.',
      '$$\\begin{aligned} I_T &= \\frac{1}{2}\\left[(2.1 + 2.5) + 2(3.4 + 4.2 + 3.8)\\right] \\\\[8pt] &= 0.5\\left[4.6 + 2(11.4)\\right] = 0.5 \\times 27.4 = 13.7 \\end{aligned}$$',
    ],
    finalAnswer: '$$13.7$$',
    conclusion: 'Thus, Area Under Tabulated Curve (h = 1) is evaluated to the stated approximation.',
    difficulty: 'easy',
  },
  {
    id: 'ex20-1-q1d',
    exerciseNumber: '20.1',
    questionNumber: '1',
    subQuestionNumber: '(d)',
    title: 'Trapezoidal Rule with h = 0.2',
    prompt: 'Approximate $\\int_0^{1.2} f(x)\\,dx$ using the Trapezoidal Rule for $h = 0.2$ and $y = 1.00, 1.04, 1.16, 1.36, 1.64, 2.00, 2.44$.',
    method: 'Trapezoidal Rule (Tabular)',
    relevantFormula: '$$I_T = \\frac{0.2}{2}\\left[(y_0 + y_6) + 2\\sum_{i=1}^5 y_i\\right]$$',
    steps: [
      'Here $h = 0.2$.',
      '$$\\begin{aligned} I_T &= 0.1\\left[(1.00 + 2.44) + 2(1.04 + 1.16 + 1.36 + 1.64 + 2.00)\\right] \\\\[8pt] &= 0.1\\left[3.44 + 2(7.20)\\right] = 0.1 \\times 17.84 = 1.784 \\end{aligned}$$',
    ],
    finalAnswer: '$$1.784$$',
    conclusion: 'Thus, Trapezoidal Rule with h = 0.2 is evaluated to the stated approximation.',
    difficulty: 'easy',
  },
  {
    id: 'ex20-1-q2a',
    exerciseNumber: '20.1',
    questionNumber: '2',
    subQuestionNumber: '(a)',
    title: 'Trapezoidal Rule for ∫₀⁴ (x² + 1) dx',
    prompt: 'Evaluate $\\int_0^4 (x^2 + 1)\\,dx$ using the Trapezoidal Rule with $n = 4$.',
    method: 'Trapezoidal Rule',
    relevantFormula: '$$h = \\frac{4 - 0}{4} = 1$$',
    steps: [
      'Step 2: Tabulate the function values $y_i = f(x_i)$ at each node.\n\n| $i$ | $y_i = f(x_i)$ |\n| :---: | :---: |\n| 0 | $1$ |\n| 1 | $2$ |\n| 2 | $5$ |\n| 3 | $10$ |\n| 4 | $17$ |',
      '$$\\begin{aligned} I_T &= \\frac{1}{2}\\left[(1 + 17) + 2(2 + 5 + 10)\\right] \\\\[8pt] &= 0.5\\left[18 + 34\\right] = 26 \\end{aligned}$$',
    ],
    finalAnswer: '$$26$$',
    conclusion: 'Thus, Trapezoidal Rule for ∫₀⁴ (x² + 1) dx is evaluated to the stated approximation.',
    difficulty: 'easy',
  },
  {
    id: 'ex20-1-q2b',
    exerciseNumber: '20.1',
    questionNumber: '2',
    subQuestionNumber: '(b)',
    title: 'Trapezoidal Rule for ∫₁⁵ (2x - 1) dx',
    prompt: 'Evaluate $\\int_1^5 (2x - 1)\\,dx$ using the Trapezoidal Rule with $n = 4$.',
    method: 'Trapezoidal Rule (Exact for Linear)',
    relevantFormula: '$$h = \\frac{5 - 1}{4} = 1$$',
    steps: [
      'Step 2: Tabulate the function values $y_i = f(x_i)$ at each node.\n\n| $i$ | $y_i = f(x_i)$ |\n| :---: | :---: |\n| 0 | $1$ |\n| 1 | $3$ |\n| 2 | $5$ |\n| 3 | $7$ |\n| 4 | $9$ |',
      '$$\\begin{aligned} I_T &= \\frac{1}{2}\\left[(1 + 9) + 2(3 + 5 + 7)\\right] = 0.5(10 + 30) = 20 \\end{aligned}$$',
      'Exact value is $[x^2 - x]_1^5 = 20 - 0 = 20$.',
    ],
    finalAnswer: '$$20$$',
    conclusion: 'Thus, Trapezoidal Rule for ∫₁⁵ (2x - 1) dx is evaluated to the stated approximation.',
    difficulty: 'easy',
  },
  {
    id: 'ex20-1-q2c',
    exerciseNumber: '20.1',
    questionNumber: '2',
    subQuestionNumber: '(c)',
    title: 'Trapezoidal Rule for ∫₀³ (x² + 1) dx',
    prompt: 'Evaluate $\\int_0^3 (x^2 + 1)\\,dx$ using the Trapezoidal Rule with $n = 3$.',
    method: 'Trapezoidal Rule',
    relevantFormula: '$$h = \\frac{3 - 0}{3} = 1$$',
    steps: [
      'Step 2: Tabulate the function values $y_i = f(x_i)$ at each node.\n\n| $i$ | $y_i = f(x_i)$ |\n| :---: | :---: |\n| 0 | $1$ |\n| 1 | $2$ |\n| 2 | $5$ |\n| 3 | $10$ |',
      '$$\\begin{aligned} I_T &= \\frac{1}{2}\\left[(1 + 10) + 2(2 + 5)\\right] \\\\[8pt] &= 0.5(11 + 14) = 12.5 \\end{aligned}$$',
    ],
    finalAnswer: '$$12.5$$',
    conclusion: 'Thus, Trapezoidal Rule for ∫₀³ (x² + 1) dx is evaluated to the stated approximation.',
    difficulty: 'easy',
  },
  {
    id: 'ex20-1-q2d',
    exerciseNumber: '20.1',
    questionNumber: '2',
    subQuestionNumber: '(d)',
    title: 'Trapezoidal Rule for ∫₀² x³ dx',
    prompt: 'Evaluate $\\int_0^2 x^3\\,dx$ using the Trapezoidal Rule with $n = 4$.',
    method: 'Trapezoidal Rule',
    relevantFormula: '$$h = \\frac{2 - 0}{4} = 0.5$$',
    steps: [
      'Step: Tabulate the function values (x = 0, 0.5, 1.0, 1.5, 2.0).\n\n| $i$ | $y_i = f(x_i)$ |\n| :---: | :---: |\n| 0 | $0$ |\n| 1 | $0.125$ |\n| 2 | $1$ |\n| 3 | $3.375$ |\n| 4 | $8$ |',
      '$$\\begin{aligned} I_T &= \\frac{0.5}{2}\\left[(0 + 8) + 2(0.125 + 1 + 3.375)\\right] \\\\[8pt] &= 0.25\\left[8 + 9\\right] = 4.25 \\end{aligned}$$',
    ],
    finalAnswer: '$$4.25$$',
    conclusion: 'Thus, Trapezoidal Rule for ∫₀² x³ dx is evaluated to the stated approximation.',
    difficulty: 'easy',
  },
  {
    id: 'ex20-1-q3a',
    exerciseNumber: '20.1',
    questionNumber: '3',
    subQuestionNumber: '(a)',
    title: 'Trapezoidal Rule for ∫₀¹ dx/(1 + x)',
    prompt: 'Evaluate $\\int_0^1 \\frac{dx}{1 + x}$ by the Trapezoidal Rule taking $n = 4$.',
    method: 'Trapezoidal Rule',
    relevantFormula: '$$h = 0.25$$',
    steps: [
      'Step 2: Tabulate the function values $y_i = f(x_i)$ at each node.\n\n| $i$ | $y_i = f(x_i)$ |\n| :---: | :---: |\n| 0 | $1$ |\n| 1 | $0.8$ |\n| 2 | $0.66667$ |\n| 3 | $0.57143$ |\n| 4 | $0.5$ |',
      '$$\\begin{aligned} I_T &= \\frac{0.25}{2}\\left[(1 + 0.5) + 2(0.8 + 0.66667 + 0.57143)\\right] \\\\[8pt] &= 0.125(1.5 + 4.07619) = 0.69702 \\end{aligned}$$',
    ],
    finalAnswer: '$$0.6970$$',
    conclusion: 'Thus, Trapezoidal Rule for ∫₀¹ dx/(1 + x) is evaluated to the stated approximation.',
    difficulty: 'medium',
  },
  {
    id: 'ex20-1-q3b',
    exerciseNumber: '20.1',
    questionNumber: '3',
    subQuestionNumber: '(b)',
    title: 'Trapezoidal Rule for ∫₀¹ dx/(1 + x²)',
    prompt: 'Evaluate $\\int_0^1 \\frac{dx}{1 + x^2}$ using the Trapezoidal Rule with $n = 4$.',
    method: 'Trapezoidal Rule',
    relevantFormula: '$$h = 0.25$$',
    steps: [
      'Step 2: Tabulate the function values $y_i = f(x_i)$ at each node.\n\n| $i$ | $y_i = f(x_i)$ |\n| :---: | :---: |\n| 0 | $1$ |\n| 1 | $0.94118$ |\n| 2 | $0.8$ |\n| 3 | $0.64$ |\n| 4 | $0.5$ |',
      '$$\\begin{aligned} I_T &= \\frac{0.25}{2}\\left[(1 + 0.5) + 2(0.94118 + 0.8 + 0.64)\\right] \\\\[8pt] &= 0.125(1.5 + 4.76235) = 0.78279 \\end{aligned}$$',
    ],
    finalAnswer: '$$0.7828$$',
    conclusion: 'Thus, Trapezoidal Rule for ∫₀¹ dx/(1 + x²) is evaluated to the stated approximation.',
    difficulty: 'medium',
  },
  {
    id: 'ex20-1-q3c',
    exerciseNumber: '20.1',
    questionNumber: '3',
    subQuestionNumber: '(c)',
    title: 'Trapezoidal Rule for ∫₁² dx/x',
    prompt: 'Evaluate $\\int_1^2 \\frac{dx}{x}$ using the Trapezoidal Rule with $n = 4$.',
    method: 'Trapezoidal Rule',
    relevantFormula: '$$h = \\frac{2 - 1}{4} = 0.25$$',
    steps: [
      'Ordinates at $x = 1, 1.25, 1.5, 1.75, 2$: $y_0 = 1, y_1 = 0.8, y_2 = 0.66667, y_3 = 0.57143, y_4 = 0.5$.',
      '$$\\begin{aligned} I_T &= \\frac{0.25}{2}\\left[(1 + 0.5) + 2(0.8 + 0.66667 + 0.57143)\\right] = 0.69702 \\end{aligned}$$',
    ],
    finalAnswer: '$$0.6970$$',
    conclusion: 'Thus, Trapezoidal Rule for ∫₁² dx/x is evaluated to the stated approximation.',
    difficulty: 'medium',
  },
  {
    id: 'ex20-1-q3d',
    exerciseNumber: '20.1',
    questionNumber: '3',
    subQuestionNumber: '(d)',
    title: 'Trapezoidal Rule for ∫₀² √(1 + x²) dx',
    prompt: 'Evaluate $\\int_0^2 \\sqrt{1 + x^2}\\,dx$ using the Trapezoidal Rule with $n = 4$.',
    method: 'Trapezoidal Rule',
    relevantFormula: '$$h = 0.5$$',
    steps: [
      'Step: Tabulate the function values (x = 0, 0.5, 1.0, 1.5, 2.0).\n\n| $i$ | $y_i = f(x_i)$ |\n| :---: | :---: |\n| 0 | $1$ |\n| 1 | $1.11803$ |\n| 2 | $1.41421$ |\n| 3 | $1.80278$ |\n| 4 | $2.23607$ |',
      '$$\\begin{aligned} I_T &= \\frac{0.5}{2}\\left[(1 + 2.23607) + 2(1.11803 + 1.41421 + 1.80278)\\right] \\\\[8pt] &= 0.25(3.23607 + 8.67005) = 2.97653 \\end{aligned}$$',
    ],
    finalAnswer: '$$2.9765$$',
    conclusion: 'Thus, Trapezoidal Rule for ∫₀² √(1 + x²) dx is evaluated to the stated approximation.',
    difficulty: 'medium',
  },
  {
    id: 'ex20-1-q4a',
    exerciseNumber: '20.1',
    questionNumber: '4',
    subQuestionNumber: '(a)',
    title: 'Trapezoidal Rule for ∫₀¹ eˣ dx',
    prompt: 'Evaluate $\\int_0^1 e^x\\,dx$ using the Trapezoidal Rule with $n = 4$.',
    method: 'Trapezoidal Rule',
    relevantFormula: '$$h = 0.25$$',
    steps: [
      'Step 2: Tabulate the function values $y_i = f(x_i)$ at each node.\n\n| $i$ | $y_i = f(x_i)$ |\n| :---: | :---: |\n| 0 | $1$ |\n| 1 | $1.28403$ |\n| 2 | $1.64872$ |\n| 3 | $2.11700$ |\n| 4 | $2.71828$ |',
      '$$\\begin{aligned} I_T &= \\frac{0.25}{2}\\left[(1 + 2.71828) + 2(1.28403 + 1.64872 + 2.11700)\\right] = 1.72722 \\end{aligned}$$',
    ],
    finalAnswer: '$$1.7272$$',
    conclusion: 'Thus, Trapezoidal Rule for ∫₀¹ eˣ dx is evaluated to the stated approximation.',
    difficulty: 'medium',
  },
  {
    id: 'ex20-1-q4b',
    exerciseNumber: '20.1',
    questionNumber: '4',
    subQuestionNumber: '(b)',
    title: 'Trapezoidal Rule for ∫₀¹ e⁻ˣ² dx',
    prompt: 'Evaluate $\\int_0^1 e^{-x^2}\\,dx$ using the Trapezoidal Rule with $n = 4$.',
    method: 'Trapezoidal Rule',
    relevantFormula: '$$h = 0.25$$',
    steps: [
      'Step 2: Tabulate the function values $y_i = f(x_i)$ at each node.\n\n| $i$ | $y_i = f(x_i)$ |\n| :---: | :---: |\n| 0 | $1$ |\n| 1 | $0.93941$ |\n| 2 | $0.77880$ |\n| 3 | $0.56978$ |\n| 4 | $0.36788$ |',
      '$$\\begin{aligned} I_T &= 0.125\\left[(1 + 0.36788) + 2(0.93941 + 0.77880 + 0.56978)\\right] = 0.74298 \\end{aligned}$$',
    ],
    finalAnswer: '$$0.7430$$',
    conclusion: 'Thus, Trapezoidal Rule for ∫₀¹ e⁻ˣ² dx is evaluated to the stated approximation.',
    difficulty: 'medium',
  },
  {
    id: 'ex20-1-q4c',
    exerciseNumber: '20.1',
    questionNumber: '4',
    subQuestionNumber: '(c)',
    title: 'Trapezoidal Rule for ∫₁³ ln x dx',
    prompt: 'Evaluate $\\int_1^3 \\ln x\\,dx$ using the Trapezoidal Rule with $n = 4$.',
    method: 'Trapezoidal Rule',
    relevantFormula: '$$h = \\frac{3 - 1}{4} = 0.5$$',
    steps: [
      'Step: Tabulate the function values (x = 1, 1.5, 2, 2.5, 3).\n\n| $i$ | $y_i = f(x_i)$ |\n| :---: | :---: |\n| 0 | $0$ |\n| 1 | $0.40547$ |\n| 2 | $0.69315$ |\n| 3 | $0.91629$ |\n| 4 | $1.09861$ |',
      '$$\\begin{aligned} I_T &= 0.25\\left[(0 + 1.09861) + 2(0.40547 + 0.69315 + 0.91629)\\right] = 1.28210 \\end{aligned}$$',
    ],
    finalAnswer: '$$1.2821$$',
    conclusion: 'Thus, Trapezoidal Rule for ∫₁³ ln x dx is evaluated to the stated approximation.',
    difficulty: 'medium',
  },
  {
    id: 'ex20-1-q4d',
    exerciseNumber: '20.1',
    questionNumber: '4',
    subQuestionNumber: '(d)',
    title: 'Trapezoidal Rule for ∫₀^π sin x dx',
    prompt: 'Evaluate $\\int_0^\\pi \\sin x\\,dx$ using the Trapezoidal Rule with $n = 4$.',
    method: 'Trapezoidal Rule (Radians)',
    relevantFormula: '$$h = \\frac{\\pi}{4}$$',
    steps: [
      'Step: Tabulate the function values (x = 0, \\frac{\\pi}{4}, \\frac{\\pi}{2}, \\frac{3\\pi}{4}, \\pi).\n\n| $i$ | $y_i = f(x_i)$ |\n| :---: | :---: |\n| 0 | $0$ |\n| 1 | $0.70711$ |\n| 2 | $1$ |\n| 3 | $0.70711$ |\n| 4 | $0$ |',
      '$$\\begin{aligned} I_T &= \\frac{\\pi}{8}\\left[(0 + 0) + 2(0.70711 + 1 + 0.70711)\\right] = 1.89612 \\end{aligned}$$',
    ],
    finalAnswer: '$$1.8961$$',
    conclusion: 'Thus, Trapezoidal Rule for ∫₀^π sin x dx is evaluated to the stated approximation.',
    difficulty: 'medium',
  },
  {
    id: 'ex20-1-q4e',
    exerciseNumber: '20.1',
    questionNumber: '4',
    subQuestionNumber: '(e)',
    title: 'Trapezoidal Rule for ∫₀^(π/2) sin x dx',
    prompt: 'Evaluate $\\int_0^{\\pi/2} \\sin x\\,dx$ using the Trapezoidal Rule with $n = 2$.',
    method: 'Trapezoidal Rule (Radians)',
    relevantFormula: '$$h = \\frac{\\pi/2 - 0}{2} = \\frac{\\pi}{4}$$',
    steps: [
      'At $x = 0, \\frac{\\pi}{4}, \\frac{\\pi}{2}$: $y_0 = \\sin 0 = 0$, $y_1 = \\sin(\\pi/4) = 0.70711$, $y_2 = \\sin(\\pi/2) = 1$.',
      '$$\\begin{aligned} I_T &= \\frac{\\pi}{8}\\left[(0 + 1) + 2(0.70711)\\right] \\\\[8pt] &= \\frac{\\pi}{8}(2.41421) = 0.94806 \\end{aligned}$$',
    ],
    finalAnswer: '$$0.9481$$',
    conclusion: 'Thus, Trapezoidal Rule for ∫₀^(π/2) sin x dx is evaluated to the stated approximation.',
    verifiedNotes: 'Corrected source substitution where sqrt(sin(pi/4)) = 0.8409 was mistakenly used instead of sin(pi/4) = 0.707107.',
    difficulty: 'medium',
  },
  {
    id: 'ex20-1-q4f',
    exerciseNumber: '20.1',
    questionNumber: '4',
    subQuestionNumber: '(f)',
    title: 'Trapezoidal Rule for ∫₀^(π/4) sec x dx',
    prompt: 'Evaluate $\\int_0^{\\pi/4} \\sec x\\,dx$ using the Trapezoidal Rule with $n = 4$.',
    method: 'Trapezoidal Rule (Radians)',
    relevantFormula: '$$h = \\frac{\\pi}{16} \\approx 0.19635$$',
    steps: [
      'Step 2: Tabulate the function values $y_i = f(x_i)$ at each node.\n\n| $i$ | $y_i = f(x_i)$ |\n| :---: | :---: |\n| 0 | $1.00000$ |\n| 1 | $1.01959$ |\n| 2 | $1.08239$ |\n| 3 | $1.20269$ |\n| 4 | $1.41421$ |',
      '$$\\begin{aligned} I_T &= \\frac{\\pi}{32}\\left[(1 + 1.41421) + 2(1.01959 + 1.08239 + 1.20269)\\right] = 0.88589 \\end{aligned}$$',
    ],
    finalAnswer: '$$0.8859$$',
    conclusion: 'Thus, Trapezoidal Rule for ∫₀^(π/4) sec x dx is evaluated to the stated approximation.',
    difficulty: 'hard',
  },
];

export const MATH_CHAPTER20_EXERCISE_20_2: MathChapter20QuestionItem[] = [
  {
    id: 'ex20-2-q1a',
    exerciseNumber: '20.2',
    questionNumber: '1',
    subQuestionNumber: '(a)',
    title: 'Simpson’s 1/3 Rule for ∫₀⁴ x² dx',
    prompt: 'Evaluate $\\int_0^4 x^2\\,dx$ using Simpson’s 1/3 Rule with $n = 4$.',
    method: 'Simpson’s 1/3 Rule',
    relevantFormula: '$$I_S = \\frac{h}{3}\\left[(y_0 + y_n) + 4\\sum y_{\\text{odd}} + 2\\sum y_{\\text{even}}\\right]$$',
    steps: [
      'Here $h = 1$ and $y = 0, 1, 4, 9, 16$.',
      '$$\\begin{aligned} I_S &= \\frac{1}{3}\\left[(0 + 16) + 4(1 + 9) + 2(4)\\right] \\\\[8pt] &= \\frac{1}{3}(16 + 40 + 8) = \\frac{64}{3} = 21.3333 \\end{aligned}$$',
    ],
    finalAnswer: '$$\\frac{64}{3} \\approx 21.3333$$',
    conclusion: 'Thus, Simpson’s 1/3 Rule for ∫₀⁴ x² dx is evaluated to the stated approximation.',
    difficulty: 'easy',
  },
  {
    id: 'ex20-2-q1b',
    exerciseNumber: '20.2',
    questionNumber: '1',
    subQuestionNumber: '(b)',
    title: 'Simpson’s 1/3 Rule for ∫₀² x³ dx',
    prompt: 'Evaluate $\\int_0^2 x^3\\,dx$ using Simpson’s 1/3 Rule with $n = 4$.',
    method: 'Simpson’s 1/3 Rule',
    relevantFormula: '$$h = 0.5$$',
    steps: [
      'Step 2: Tabulate the function values $y_i = f(x_i)$ at each node.\n\n| $i$ | $y_i = f(x_i)$ |\n| :---: | :---: |\n| 0 | $0$ |\n| 1 | $0.125$ |\n| 2 | $1$ |\n| 3 | $3.375$ |\n| 4 | $8$ |',
      '$$\\begin{aligned} I_S &= \\frac{0.5}{3}\\left[(0 + 8) + 4(0.125 + 3.375) + 2(1)\\right] \\\\[8pt] &= \\frac{0.5}{3}(8 + 14 + 2) = 4 \\end{aligned}$$',
    ],
    finalAnswer: '$$4$$',
    conclusion: 'Thus, Simpson’s 1/3 Rule for ∫₀² x³ dx is evaluated to the stated approximation.',
    difficulty: 'easy',
  },
  {
    id: 'ex20-2-q1c',
    exerciseNumber: '20.2',
    questionNumber: '1',
    subQuestionNumber: '(c)',
    title: 'Simpson’s 1/3 Rule for ∫₁³ (x³ + 2x) dx',
    prompt: 'Evaluate $\\int_1^3 (x^3 + 2x)\\,dx$ using Simpson’s 1/3 Rule with $n = 4$.',
    method: 'Simpson’s 1/3 Rule',
    relevantFormula: '$$h = 0.5$$',
    steps: [
      'Step: Tabulate the function values (x = 1, 1.5, 2, 2.5, 3).\n\n| $i$ | $y_i = f(x_i)$ |\n| :---: | :---: |\n| 0 | $3$ |\n| 1 | $6.375$ |\n| 2 | $12$ |\n| 3 | $20.625$ |\n| 4 | $33$ |',
      '$$\\begin{aligned} I_S &= \\frac{0.5}{3}\\left[(3 + 33) + 4(6.375 + 20.625) + 2(12)\\right] \\\\[8pt] &= \\frac{0.5}{3}(36 + 108 + 24) = 28 \\end{aligned}$$',
    ],
    finalAnswer: '$$28$$',
    conclusion: 'Thus, Simpson’s 1/3 Rule for ∫₁³ (x³ + 2x) dx is evaluated to the stated approximation.',
    difficulty: 'easy',
  },
  {
    id: 'ex20-2-q2a',
    exerciseNumber: '20.2',
    questionNumber: '2',
    subQuestionNumber: '(a)',
    title: 'Simpson’s 1/3 Rule for ∫₀¹ dx/(1 + x)',
    prompt: 'Evaluate $\\int_0^1 \\frac{dx}{1 + x}$ using Simpson’s 1/3 Rule with $n = 4$.',
    method: 'Simpson’s 1/3 Rule',
    relevantFormula: '$$h = 0.25$$',
    steps: [
      'Step 2: Tabulate the function values $y_i = f(x_i)$ at each node.\n\n| $i$ | $y_i = f(x_i)$ |\n| :---: | :---: |\n| 0 | $1$ |\n| 1 | $0.8$ |\n| 2 | $0.66667$ |\n| 3 | $0.57143$ |\n| 4 | $0.5$ |',
      '$$\\begin{aligned} I_S &= \\frac{0.25}{3}\\left[(1 + 0.5) + 4(0.8 + 0.57143) + 2(0.66667)\\right] = 0.69325 \\end{aligned}$$',
    ],
    finalAnswer: '$$0.6933$$',
    conclusion: 'Thus, Simpson’s 1/3 Rule for ∫₀¹ dx/(1 + x) is evaluated to the stated approximation.',
    difficulty: 'medium',
  },
  {
    id: 'ex20-2-q2b',
    exerciseNumber: '20.2',
    questionNumber: '2',
    subQuestionNumber: '(b)',
    title: 'Simpson’s 1/3 Rule for ∫₀¹ dx/(1 + x²)',
    prompt: 'Evaluate $\\int_0^1 \\frac{dx}{1 + x^2}$ using Simpson’s 1/3 Rule with $n = 4$.',
    method: 'Simpson’s 1/3 Rule',
    relevantFormula: '$$h = 0.25$$',
    steps: [
      'Step 2: Tabulate the function values $y_i = f(x_i)$ at each node.\n\n| $i$ | $y_i = f(x_i)$ |\n| :---: | :---: |\n| 0 | $1$ |\n| 1 | $0.94118$ |\n| 2 | $0.8$ |\n| 3 | $0.64$ |\n| 4 | $0.5$ |',
      '$$\\begin{aligned} I_S &= \\frac{0.25}{3}\\left[(1 + 0.5) + 4(0.94118 + 0.64) + 2(0.8)\\right] = 0.78539 \\end{aligned}$$',
    ],
    finalAnswer: '$$0.7854$$',
    conclusion: 'Thus, Simpson’s 1/3 Rule for ∫₀¹ dx/(1 + x²) is evaluated to the stated approximation.',
    difficulty: 'medium',
  },
  {
    id: 'ex20-2-q2c',
    exerciseNumber: '20.2',
    questionNumber: '2',
    subQuestionNumber: '(c)',
    title: 'Simpson’s 1/3 Rule for ∫₁² dx/x',
    prompt: 'Evaluate $\\int_1^2 \\frac{dx}{x}$ using Simpson’s 1/3 Rule with $n = 4$.',
    method: 'Simpson’s 1/3 Rule',
    relevantFormula: '$$h = 0.25$$',
    steps: [
      'Ordinates at $x = 1, 1.25, 1.5, 1.75, 2$: $y_0 = 1, y_1 = 0.8, y_2 = 0.66667, y_3 = 0.57143, y_4 = 0.5$.',
      '$$\\begin{aligned} I_S &= \\frac{0.25}{3}\\left[(1 + 0.5) + 4(0.8 + 0.57143) + 2(0.66667)\\right] = 0.69325 \\end{aligned}$$',
    ],
    finalAnswer: '$$0.6933$$',
    conclusion: 'Thus, Simpson’s 1/3 Rule for ∫₁² dx/x is evaluated to the stated approximation.',
    difficulty: 'medium',
  },
  {
    id: 'ex20-2-q3a',
    exerciseNumber: '20.2',
    questionNumber: '3',
    subQuestionNumber: '(a)',
    title: 'Simpson’s 1/3 Rule for ∫₀⁴ √x dx',
    prompt: 'Evaluate $\\int_0^4 \\sqrt{x}\\,dx$ using Simpson’s 1/3 Rule with $n = 4$.',
    method: 'Simpson’s 1/3 Rule',
    relevantFormula: '$$h = 1$$',
    steps: [
      'Step 2: Tabulate the function values $y_i = f(x_i)$ at each node.\n\n| $i$ | $y_i = f(x_i)$ |\n| :---: | :---: |\n| 0 | $0$ |\n| 1 | $1$ |\n| 2 | $1.41421$ |\n| 3 | $1.73205$ |\n| 4 | $2$ |',
      '$$\\begin{aligned} I_S &= \\frac{1}{3}\\left[(0 + 2) + 4(1 + 1.73205) + 2(1.41421)\\right] = 5.25221 \\end{aligned}$$',
    ],
    finalAnswer: '$$5.2522$$',
    conclusion: 'Thus, Simpson’s 1/3 Rule for ∫₀⁴ √x dx is evaluated to the stated approximation.',
    difficulty: 'medium',
  },
  {
    id: 'ex20-2-q3b',
    exerciseNumber: '20.2',
    questionNumber: '3',
    subQuestionNumber: '(b)',
    title: 'Simpson’s 1/3 Rule for ∫₀¹ √(1 - x²) dx',
    prompt: 'Evaluate $\\int_0^1 \\sqrt{1 - x^2}\\,dx$ using Simpson’s 1/3 Rule with $n = 4$.',
    method: 'Simpson’s 1/3 Rule',
    relevantFormula: '$$h = 0.25$$',
    steps: [
      'Step 2: Tabulate the function values $y_i = f(x_i)$ at each node.\n\n| $i$ | $y_i = f(x_i)$ |\n| :---: | :---: |\n| 0 | $1$ |\n| 1 | $0.96825$ |\n| 2 | $0.86603$ |\n| 3 | $0.66144$ |\n| 4 | $0$ |',
      '$$\\begin{aligned} I_S &= \\frac{0.25}{3}\\left[(1 + 0) + 4(0.96825 + 0.66144) + 2(0.86603)\\right] = 0.77090 \\end{aligned}$$',
    ],
    finalAnswer: '$$0.7709$$',
    conclusion: 'Thus, Simpson’s 1/3 Rule for ∫₀¹ √(1 - x²) dx is evaluated to the stated approximation.',
    difficulty: 'medium',
  },
  {
    id: 'ex20-2-q3c',
    exerciseNumber: '20.2',
    questionNumber: '3',
    subQuestionNumber: '(c)',
    title: 'Simpson’s 1/3 Rule on Speed Table',
    prompt: 'Estimate $\\int_0^{12} v(t)\\,dt$ using Simpson’s 1/3 Rule for $t = 0, 2, 4, 6, 8, 10, 12$ with $v = 0, 10, 18, 25, 22, 14, 0$.',
    method: 'Simpson’s 1/3 Rule (Tabular)',
    relevantFormula: '$$h = 2$$',
    steps: [
      'Here $n = 6$ (even), $h = 2$.',
      '$$\\begin{aligned} I_S &= \\frac{2}{3}\\left[(0 + 0) + 4(10 + 25 + 14) + 2(18 + 22)\\right] \\\\[8pt] &= \\frac{2}{3}(0 + 196 + 80) = \\frac{552}{3} = 184 \\end{aligned}$$',
    ],
    finalAnswer: '$$184$$',
    conclusion: 'Thus, Simpson’s 1/3 Rule on Speed Table is evaluated to the stated approximation.',
    difficulty: 'easy',
  },
  {
    id: 'ex20-2-q4a',
    exerciseNumber: '20.2',
    questionNumber: '4',
    subQuestionNumber: '(a)',
    title: 'Simpson’s 1/3 Rule for ∫₀¹ eˣ dx',
    prompt: 'Evaluate $\\int_0^1 e^x\\,dx$ using Simpson’s 1/3 Rule with $n = 4$.',
    method: 'Simpson’s 1/3 Rule',
    relevantFormula: '$$h = 0.25$$',
    steps: [
      'Step 2: Tabulate the function values $y_i = f(x_i)$ at each node.\n\n| $i$ | $y_i = f(x_i)$ |\n| :---: | :---: |\n| 0 | $1$ |\n| 1 | $1.28403$ |\n| 2 | $1.64872$ |\n| 3 | $2.11700$ |\n| 4 | $2.71828$ |',
      '$$\\begin{aligned} I_S &= \\frac{0.25}{3}\\left[(1 + 2.71828) + 4(1.28403 + 2.11700) + 2(1.64872)\\right] = 1.71832 \\end{aligned}$$',
    ],
    finalAnswer: '$$1.7183$$',
    conclusion: 'Thus, Simpson’s 1/3 Rule for ∫₀¹ eˣ dx is evaluated to the stated approximation.',
    difficulty: 'medium',
  },
  {
    id: 'ex20-2-q4b',
    exerciseNumber: '20.2',
    questionNumber: '4',
    subQuestionNumber: '(b)',
    title: 'Simpson’s 1/3 Rule for ∫₁² (ln x)/x dx',
    prompt: 'Evaluate $\\int_1^2 \\frac{\\ln x}{x}\\,dx$ using Simpson’s 1/3 Rule with $n = 4$.',
    method: 'Simpson’s 1/3 Rule',
    relevantFormula: '$$h = 0.25$$',
    steps: [
      'Step 2: Tabulate the function values $y_i = f(x_i)$ at each node.\n\n| $i$ | $y_i = f(x_i)$ |\n| :---: | :---: |\n| 0 | $0$ |\n| 1 | $0.17851$ |\n| 2 | $0.27031$ |\n| 3 | $0.31978$ |\n| 4 | $\\frac{\\ln 2}{2}$ |',
      '$$\\begin{aligned} I_S &= \\frac{0.25}{3}\\left[(0 + 0.34657) + 4(0.17851 + 0.31978) + 2(0.27031)\\right] = 0.24003 \\end{aligned}$$',
    ],
    finalAnswer: '$$0.2400$$',
    conclusion: 'Thus, Simpson’s 1/3 Rule for ∫₁² (ln x)/x dx is evaluated to the stated approximation.',
    verifiedNotes: 'Corrected table entry y(2) = ln(2)/2 = 0.3466 (source table printed 0.4566).',
    difficulty: 'medium',
  },
  {
    id: 'ex20-2-q4c',
    exerciseNumber: '20.2',
    questionNumber: '4',
    subQuestionNumber: '(c)',
    title: 'Simpson’s 1/3 Rule for ∫₀¹ e⁻ˣ² dx',
    prompt: 'Evaluate $\\int_0^1 e^{-x^2}\\,dx$ using Simpson’s 1/3 Rule with $n = 4$.',
    method: 'Simpson’s 1/3 Rule',
    relevantFormula: '$$h = 0.25$$',
    steps: [
      'Step 2: Tabulate the function values $y_i = f(x_i)$ at each node.\n\n| $i$ | $y_i = f(x_i)$ |\n| :---: | :---: |\n| 0 | $1$ |\n| 1 | $0.93941$ |\n| 2 | $0.77880$ |\n| 3 | $0.56978$ |\n| 4 | $0.36788$ |',
      '$$\\begin{aligned} I_S &= \\frac{0.25}{3}\\left[(1 + 0.36788) + 4(0.93941 + 0.56978) + 2(0.77880)\\right] = 0.74686 \\end{aligned}$$',
    ],
    finalAnswer: '$$0.7469$$',
    conclusion: 'Thus, Simpson’s 1/3 Rule for ∫₀¹ e⁻ˣ² dx is evaluated to the stated approximation.',
    difficulty: 'medium',
  },
  {
    id: 'ex20-2-q4d',
    exerciseNumber: '20.2',
    questionNumber: '4',
    subQuestionNumber: '(d)',
    title: 'Simpson’s 1/3 Rule for ∫₀^π sin x dx',
    prompt: 'Evaluate $\\int_0^\\pi \\sin x\\,dx$ using Simpson’s 1/3 Rule with $n = 4$.',
    method: 'Simpson’s 1/3 Rule (Radians)',
    relevantFormula: '$$h = \\frac{\\pi}{4}$$',
    steps: [
      'Step 2: Tabulate the function values $y_i = f(x_i)$ at each node.\n\n| $i$ | $y_i = f(x_i)$ |\n| :---: | :---: |\n| 0 | $0$ |\n| 1 | $0.70711$ |\n| 2 | $1$ |\n| 3 | $0.70711$ |\n| 4 | $0$ |',
      '$$\\begin{aligned} I_S &= \\frac{\\pi}{12}\\left[(0 + 0) + 4(0.70711 + 0.70711) + 2(1)\\right] = 2.00456 \\end{aligned}$$',
    ],
    finalAnswer: '$$2.0046$$',
    conclusion: 'Thus, Simpson’s 1/3 Rule for ∫₀^π sin x dx is evaluated to the stated approximation.',
    difficulty: 'medium',
  },
  {
    id: 'ex20-2-q4e',
    exerciseNumber: '20.2',
    questionNumber: '4',
    subQuestionNumber: '(e)',
    title: 'Simpson’s 1/3 Rule for ∫₀^(π/2) cos x dx',
    prompt: 'Evaluate $\\int_0^{\\pi/2} \\cos x\\,dx$ using Simpson’s 1/3 Rule with $n = 4$.',
    method: 'Simpson’s 1/3 Rule (Radians)',
    relevantFormula: '$$h = \\frac{\\pi}{8}$$',
    steps: [
      'Step 2: Tabulate the function values $y_i = f(x_i)$ at each node.\n\n| $i$ | $y_i = f(x_i)$ |\n| :---: | :---: |\n| 0 | $1$ |\n| 1 | $0.92388$ |\n| 2 | $0.70711$ |\n| 3 | $0.38268$ |\n| 4 | $0$ |',
      '$$\\begin{aligned} I_S &= \\frac{\\pi}{24}\\left[(1 + 0) + 4(0.92388 + 0.38268) + 2(0.70711)\\right] = 1.00013 \\end{aligned}$$',
    ],
    finalAnswer: '$$1.0001$$',
    conclusion: 'Thus, Simpson’s 1/3 Rule for ∫₀^(π/2) cos x dx is evaluated to the stated approximation.',
    difficulty: 'medium',
  },
  {
    id: 'ex20-2-q4f',
    exerciseNumber: '20.2',
    questionNumber: '4',
    subQuestionNumber: '(f)',
    title: 'Simpson’s 1/3 Rule for ∫₀^π sin² x dx',
    prompt: 'Evaluate $\\int_0^\\pi \\sin^2 x\\,dx$ using Simpson’s 1/3 Rule with $n = 4$ ($h = \\frac{\\pi}{4}$).',
    method: 'Simpson’s 1/3 Rule (Radians)',
    relevantFormula: '$$h = \\frac{\\pi}{4}$$',
    steps: [
      'Step: Tabulate the function values (x = 0, \\frac{\\pi}{4}, \\frac{\\pi}{2}, \\frac{3\\pi}{4}, \\pi).\n\n| $i$ | $y_i = f(x_i)$ |\n| :---: | :---: |\n| 0 | $0$ |\n| 1 | $0.5$ |\n| 2 | $1$ |\n| 3 | $0.5$ |\n| 4 | $0$ |',
      '$$\\begin{aligned} I_S &= \\frac{\\pi}{12}\\left[(0 + 0) + 4(0.5 + 0.5) + 2(1)\\right] = \\frac{\\pi}{12}(6) = \\frac{\\pi}{2} \\approx 1.5708 \\end{aligned}$$',
    ],
    finalAnswer: '$$\\frac{\\pi}{2} \\approx 1.5708$$',
    conclusion: 'Thus, Simpson’s 1/3 Rule for ∫₀^π sin² x dx is evaluated to the stated approximation.',
    verifiedNotes: 'Aligned header to n = 4 (h = pi/4) matching the 5 ordinates.',
    difficulty: 'medium',
  },
  {
    id: 'ex20-2-q5a',
    exerciseNumber: '20.2',
    questionNumber: '5',
    subQuestionNumber: '(a)',
    title: 'Compare Trapezoidal, Simpson’s 1/3, and Exact for ∫₀⁴ x² dx',
    prompt: 'Evaluate $\\int_0^4 x^2\\,dx$ with $n = 4$ by (i) Trapezoidal Rule, (ii) Simpson’s 1/3 Rule, and compare with the exact value.',
    method: 'Comparison of Quadrature Rules',
    relevantFormula: '$$h = 1$$',
    steps: [
      'Ordinates at $x = 0, 1, 2, 3, 4$: $y = 0, 1, 4, 9, 16$.',
      '(i) Trapezoidal: $$I_T = \\frac{1}{2}\\left[(0 + 16) + 2(1 + 4 + 9)\\right] = 0.5(44) = 22$$',
      '(ii) Simpson’s 1/3: $$I_S = \\frac{1}{3}\\left[(0 + 16) + 4(1 + 9) + 2(4)\\right] = \\frac{64}{3} \\approx 21.3333$$',
      'Exact value: $\\left[\\frac{x^3}{3}\\right]_0^4 = \\frac{64}{3} \\approx 21.3333$. Simpson’s 1/3 Rule is exact.',
    ],
    finalAnswer: '$$I_T = 22,\\quad I_S = \\text{Exact} = 21.3333$$',
    conclusion: 'Thus, Compare Trapezoidal, Simpson’s 1/3, and Exact for ∫₀⁴ x² dx is evaluated to the stated approximation.',
    verifiedNotes: 'Corrected Trapezoidal formula to h/2 (source mistakenly used h/3).',
    difficulty: 'medium',
  },
  {
    id: 'ex20-2-q5b',
    exerciseNumber: '20.2',
    questionNumber: '5',
    subQuestionNumber: '(b)',
    title: 'Compare Trapezoidal and Simpson’s 1/3 for ∫₀¹ dx/(1 + x)',
    prompt: 'Compare the Trapezoidal Rule and Simpson’s 1/3 Rule approximations for $\\int_0^1 \\frac{dx}{1 + x}$ with $n = 4$ against $\\ln 2 \\approx 0.69315$.',
    method: 'Comparison of Quadrature Rules',
    relevantFormula: '$$h = 0.25$$',
    steps: [
      'Trapezoidal: $I_T = \\frac{0.25}{2}\\left[(1 + 0.5) + 2(0.8 + 0.66667 + 0.57143)\\right] = 0.69702$ (error $= 0.00387$).',
      'Simpson’s 1/3: $I_S = \\frac{0.25}{3}\\left[(1 + 0.5) + 4(0.8 + 0.57143) + 2(0.66667)\\right] = 0.69325$ (error $= 0.00010$).',
    ],
    finalAnswer: '$$I_T \\approx 0.69702,\\quad I_S \\approx 0.69325$$',
    conclusion: 'Thus, Compare Trapezoidal and Simpson’s 1/3 for ∫₀¹ dx/(1 + x) is evaluated to the stated approximation.',
    verifiedNotes: 'Fixed source factor typo 8(...) to 2(...) in Trapezoidal formula.',
    difficulty: 'medium',
  },
  {
    id: 'ex20-2-q5c',
    exerciseNumber: '20.2',
    questionNumber: '5',
    subQuestionNumber: '(c)',
    title: 'Compare Trapezoidal and Simpson’s 1/3 for ∫₀² eˣ dx',
    prompt: 'Compare the Trapezoidal Rule and Simpson’s 1/3 Rule for $\\int_0^2 e^x\\,dx$ with $n = 4$ against the exact value $e^2 - 1 \\approx 6.38906$.',
    method: 'Comparison of Quadrature Rules',
    relevantFormula: '$$h = 0.5$$',
    steps: [
      'Ordinates at $x = 0, 0.5, 1, 1.5, 2$: $y_0 = 1, y_1 = 1.64872, y_2 = 2.71828, y_3 = 4.48169, y_4 = 7.38906$.',
      '$$\\begin{aligned} I_T &= 0.25\\left[(1 + 7.38906) + 2(1.64872 + 2.71828 + 4.48169)\\right] = 6.52161 \\\\[8pt] I_S &= \\frac{0.5}{3}\\left[(1 + 7.38906) + 4(1.64872 + 4.48169) + 2(2.71828)\\right] = 6.39121 \\end{aligned}$$',
    ],
    finalAnswer: '$$I_T \\approx 6.5216,\\quad I_S \\approx 6.3912,\\quad \\text{Exact} \\approx 6.3891$$',
    conclusion: 'Thus, Compare Trapezoidal and Simpson’s 1/3 for ∫₀² eˣ dx is evaluated to the stated approximation.',
    difficulty: 'medium',
  },
  {
    id: 'ex20-2-q6',
    exerciseNumber: '20.2',
    questionNumber: '6',
    title: 'Minimum Sub-intervals for Trapezoidal Error Bound on ∫₁³ (2/x) dx',
    prompt: 'Find the minimum number of sub-intervals $n$ (and partition points $n + 1$) needed so that the Trapezoidal Rule approximates $\\int_1^3 \\frac{2}{x}\\,dx$ with error $\\le 0.05$.',
    method: 'Trapezoidal Error Bound',
    relevantFormula: '$$|E_T| \\le \\frac{(b - a)^3}{12n^2} M_2$$',
    steps: [
      'Here $f(x) = \\frac{2}{x}$ on $[1, 3]$, so $f\'(x) = -\\frac{2}{x^2}$ and $f\'\'(x) = \\frac{4}{x^3}$.',
      'On $[1, 3]$, $M_2 = \\max_{[1, 3]} \\left|\\frac{4}{x^3}\\right| = 4$ (at $x = 1$).',
      '$$\\begin{aligned} |E_T| &\\le \\frac{(3 - 1)^3 \\times 4}{12 n^2} = \\frac{32}{12 n^2} = \\frac{8}{3n^2} \\le 0.05 \\\\[8pt] n^2 &\\ge \\frac{8}{0.15} = 53.3333 \\implies n \\ge 7.303 \\end{aligned}$$',
      'Therefore $n = 8$ sub-intervals ($9$ partition points) are required.',
    ],
    finalAnswer: '$$n = 8 \\text{ sub-intervals (9 partition points)}$$',
    conclusion: 'Thus, Minimum Sub-intervals for Trapezoidal Error Bound on ∫₁³ (2/x) dx is evaluated to the stated approximation.',
    verifiedNotes: 'Explicitly verified error bound numerator (3-1)^3 * 4 / 12 = 8/3.',
    difficulty: 'hard',
  },
  {
    id: 'ex20-2-q7a',
    exerciseNumber: '20.2',
    questionNumber: '7',
    subQuestionNumber: '(a)',
    title: 'Simpson’s 1/3 Rule for ∫₀⁶ dx/(1 + x²)',
    prompt: 'Evaluate $\\int_0^6 \\frac{dx}{1 + x^2}$ using Simpson’s 1/3 Rule with $n = 6$.',
    method: 'Simpson’s 1/3 Rule',
    relevantFormula: '$$h = 1$$',
    steps: [
      'At $x = 0, 1, 2, 3, 4, 5, 6$: $y = 1, 0.5, 0.2, 0.1, 0.05882, 0.03846, 0.02703$.',
      '$$\\begin{aligned} I_S &= \\frac{1}{3}\\left[(1 + 0.02703) + 4(0.5 + 0.1 + 0.03846) + 2(0.2 + 0.05882)\\right] \\\\[8pt] &= \\frac{1}{3}(1.02703 + 2.55385 + 0.51765) = 1.36617 \\end{aligned}$$',
    ],
    finalAnswer: '$$1.3662$$',
    conclusion: 'Thus, Simpson’s 1/3 Rule for ∫₀⁶ dx/(1 + x²) is evaluated to the stated approximation.',
    difficulty: 'medium',
  },
  {
    id: 'ex20-2-q7b',
    exerciseNumber: '20.2',
    questionNumber: '7',
    subQuestionNumber: '(b)',
    title: 'Simpson’s 1/3 Rule for ∫₀^(π/2) √(sin x) dx',
    prompt: 'Evaluate $\\int_0^{\\pi/2} \\sqrt{\\sin x}\\,dx$ using Simpson’s 1/3 Rule with $n = 4$.',
    method: 'Simpson’s 1/3 Rule (Radians)',
    relevantFormula: '$$h = \\frac{\\pi}{8}$$',
    steps: [
      'Step: Tabulate the function values (x = 0, \\frac{\\pi}{8}, \\frac{\\pi}{4}, \\frac{3\\pi}{8}, \\frac{\\pi}{2}).\n\n| $i$ | $y_i = f(x_i)$ |\n| :---: | :---: |\n| 0 | $0$ |\n| 1 | $0.61862$ |\n| 2 | $0.84090$ |\n| 3 | $0.96119$ |\n| 4 | $1.00000$ |',
      '$$\\begin{aligned} I_S &= \\frac{\\pi}{24}\\left[(0 + 1) + 4(0.61862 + 0.96119) + 2(0.84090)\\right] = 1.17823 \\end{aligned}$$',
    ],
    finalAnswer: '$$1.1782$$',
    conclusion: 'Thus, Simpson’s 1/3 Rule for ∫₀^(π/2) √(sin x) dx is evaluated to the stated approximation.',
    verifiedNotes: 'Corrected integrand header to sqrt(sin x) matching the tabulated values.',
    difficulty: 'hard',
  },
];

export const MATH_CHAPTER20_MCQS: MathChapter20McqItem[] = [
  {
    id: 'mcq-20-1',
    category: 'trapezoidal',
    questionNumber: 1,
    questionText: 'In the Trapezoidal Rule for $\\int_a^b f(x)\\,dx$ divided into $n$ sub-intervals, the step size $h$ is:',
    options: [
      { key: 'A', text: '$\\frac{b + a}{n}$' },
      { key: 'B', text: '$\\frac{b - a}{n}$' },
      { key: 'C', text: '$\\frac{n}{b - a}$' },
      { key: 'D', text: '$\\frac{b - a}{2n}$' },
    ],
    correctOptionKey: 'B',
    explanation: 'Dividing $[a, b]$ into $n$ equal parts gives step width $h = \\frac{b - a}{n}$.',
    conceptTag: 'Step Size',
  },
  {
    id: 'mcq-20-2',
    category: 'trapezoidal',
    questionNumber: 2,
    questionText: 'In the composite Trapezoidal Rule, the interior ordinates $y_1, y_2, \\dots, y_{n-1}$ are multiplied by:',
    options: [
      { key: 'A', text: '$1$' },
      { key: 'B', text: '$2$' },
      { key: 'C', text: '$3$' },
      { key: 'D', text: '$4$' },
    ],
    correctOptionKey: 'B',
    explanation: 'Each interior ordinate is shared by two adjacent trapezoids, giving weight $2$.',
    conceptTag: 'Trapezoidal Weights',
  },
  {
    id: 'mcq-20-3',
    category: 'simpson',
    questionNumber: 3,
    questionText: 'Simpson’s 1/3 Rule is applicable only when the number of sub-intervals $n$ is:',
    options: [
      { key: 'A', text: 'odd' },
      { key: 'B', text: 'even' },
      { key: 'C', text: 'a multiple of 3' },
      { key: 'D', text: 'prime' },
    ],
    correctOptionKey: 'B',
    explanation: 'Simpson’s 1/3 Rule pairs consecutive sub-intervals, so $n$ must be even.',
    conceptTag: 'Sub-interval Requirement',
  },
  {
    id: 'mcq-20-4',
    category: 'simpson',
    questionNumber: 4,
    questionText: 'Simpson’s 1/3 Rule approximates the integrand on each pair of sub-intervals by a:',
    options: [
      { key: 'A', text: 'straight line' },
      { key: 'B', text: 'parabola (quadratic)' },
      { key: 'C', text: 'exponential curve' },
      { key: 'D', text: 'hyperbola' },
    ],
    correctOptionKey: 'B',
    explanation: 'Three points uniquely determine a quadratic polynomial (parabola).',
    conceptTag: 'Geometric Basis',
  },
  {
    id: 'mcq-20-5',
    category: 'simpson',
    questionNumber: 5,
    questionText: 'Simpson’s 1/3 Rule gives the exact value of $\\int_a^b f(x)\\,dx$ for polynomials of degree up to:',
    options: [
      { key: 'A', text: '$1$' },
      { key: 'B', text: '$2$' },
      { key: 'C', text: '$3$' },
      { key: 'D', text: '$4$' },
    ],
    correctOptionKey: 'C',
    explanation: 'Because the error term depends on $f^{(4)}(x)$, Simpson’s 1/3 Rule is exact for all polynomials of degree $\\le 3$.',
    conceptTag: 'Degree of Precision',
  },
  {
    id: 'mcq-20-6',
    category: 'trapezoidal',
    questionNumber: 6,
    questionText: 'The Trapezoidal Rule is exact for polynomials of degree at most:',
    options: [
      { key: 'A', text: '$0$' },
      { key: 'B', text: '$1$' },
      { key: 'C', text: '$2$' },
      { key: 'D', text: '$3$' },
    ],
    correctOptionKey: 'B',
    explanation: 'Linear functions have $f\'\'(x) = 0$, so the Trapezoidal Rule has zero error for degree $\\le 1$.',
    conceptTag: 'Trapezoidal Precision',
  },
  {
    id: 'mcq-20-7',
    category: 'simpson',
    questionNumber: 7,
    questionText: 'In Simpson’s 1/3 Rule, the coefficient sequence of $y_0, y_1, y_2, y_3, y_4$ (before multiplying by $h/3$) is:',
    options: [
      { key: 'A', text: '$1, 2, 2, 2, 1$' },
      { key: 'B', text: '$1, 4, 2, 4, 1$' },
      { key: 'C', text: '$1, 3, 3, 1, 1$' },
      { key: 'D', text: '$1, 2, 4, 2, 1$' },
    ],
    correctOptionKey: 'B',
    explanation: 'Odd-indexed ordinates get weight $4$ and interior even-indexed ordinates get weight $2$.',
    conceptTag: 'Simpson Weights',
  },
  {
    id: 'mcq-20-8',
    category: 'error-bound',
    questionNumber: 8,
    questionText: 'The global truncation error in the composite Trapezoidal Rule is proportional to:',
    options: [
      { key: 'A', text: '$h$' },
      { key: 'B', text: '$h^2$' },
      { key: 'C', text: '$h^3$' },
      { key: 'D', text: '$h^4$' },
    ],
    correctOptionKey: 'B',
    explanation: '$|E_T| \\le \\frac{b-a}{12} h^2 M_2 = O(h^2)$.',
    conceptTag: 'Error Order',
  },
  {
    id: 'mcq-20-9',
    category: 'error-bound',
    questionNumber: 9,
    questionText: 'The global truncation error in Simpson’s 1/3 Rule is proportional to:',
    options: [
      { key: 'A', text: '$h^2$' },
      { key: 'B', text: '$h^3$' },
      { key: 'C', text: '$h^4$' },
      { key: 'D', text: '$h^5$' },
    ],
    correctOptionKey: 'C',
    explanation: '$|E_S| \\le \\frac{b-a}{180} h^4 M_4 = O(h^4)$.',
    conceptTag: 'Error Order',
  },
  {
    id: 'mcq-20-10',
    category: 'trapezoidal',
    questionNumber: 10,
    questionText: 'If $y_0 = 2, y_1 = 4, y_2 = 6$ with $h = 1$, the Trapezoidal approximation is:',
    options: [
      { key: 'A', text: '$6$' },
      { key: 'B', text: '$8$' },
      { key: 'C', text: '$10$' },
      { key: 'D', text: '$12$' },
    ],
    correctOptionKey: 'B',
    explanation: '$I_T = \\frac{1}{2}[(2 + 6) + 2(4)] = \\frac{16}{2} = 8$.',
    conceptTag: 'Quick Calculation',
  },
  {
    id: 'mcq-20-11',
    category: 'simpson',
    questionNumber: 11,
    questionText: 'If $y_0 = 1, y_1 = 2, y_2 = 5$ with $h = 1$, Simpson’s 1/3 approximation is:',
    options: [
      { key: 'A', text: '$\\frac{14}{3}$' },
      { key: 'B', text: '$\\frac{16}{3}$' },
      { key: 'C', text: '$6$' },
      { key: 'D', text: '$7$' },
    ],
    correctOptionKey: 'A',
    explanation: '$I_S = \\frac{1}{3}[(1 + 5) + 4(2)] = \\frac{14}{3}$.',
    conceptTag: 'Quick Calculation',
  },
  {
    id: 'mcq-20-12',
    category: 'comparison',
    questionNumber: 12,
    questionText: 'If the step size $h$ is halved in Simpson’s 1/3 Rule, the error decreases roughly by a factor of:',
    options: [
      { key: 'A', text: '$2$' },
      { key: 'B', text: '$4$' },
      { key: 'C', text: '$8$' },
      { key: 'D', text: '$16$' },
    ],
    correctOptionKey: 'D',
    explanation: 'Since $E_S = O(h^4)$, halving $h$ reduces the error by $(1/2)^4 = 1/16$.',
    conceptTag: 'Step Size Scaling',
  },
  {
    id: 'mcq-20-13',
    category: 'comparison',
    questionNumber: 13,
    questionText: 'If the step size $h$ is halved in the Trapezoidal Rule, the error decreases roughly by a factor of:',
    options: [
      { key: 'A', text: '$2$' },
      { key: 'B', text: '$4$' },
      { key: 'C', text: '$8$' },
      { key: 'D', text: '$16$' },
    ],
    correctOptionKey: 'B',
    explanation: 'Since $E_T = O(h^2)$, halving $h$ reduces the error by $(1/2)^2 = 1/4$.',
    conceptTag: 'Step Size Scaling',
  },
  {
    id: 'mcq-20-14',
    category: 'simpson',
    questionNumber: 14,
    questionText: 'If $7$ equally spaced ordinates $y_0, y_1, \\dots, y_6$ are given, how many sub-intervals $n$ are there?',
    options: [
      { key: 'A', text: '$5$' },
      { key: 'B', text: '$6$' },
      { key: 'C', text: '$7$' },
      { key: 'D', text: '$8$' },
    ],
    correctOptionKey: 'B',
    explanation: '$n + 1$ ordinates correspond to $n$ sub-intervals, so $7 - 1 = 6$ sub-intervals (even).',
    conceptTag: 'Ordinates vs Sub-intervals',
  },
  {
    id: 'mcq-20-15',
    category: 'error-bound',
    questionNumber: 15,
    questionText: 'For a concave-up function ($f\'\'(x) > 0$) on $[a, b]$, the Trapezoidal Rule:',
    options: [
      { key: 'A', text: 'overestimates the integral' },
      { key: 'B', text: 'underestimates the integral' },
      { key: 'C', text: 'is always exact' },
      { key: 'D', text: 'is undefined' },
    ],
    correctOptionKey: 'A',
    explanation: 'Chords of a concave-up curve lie above the curve, so trapezoids overestimate the area.',
    conceptTag: 'Over/Under-estimation',
  },
  {
    id: 'mcq-20-16',
    category: 'comparison',
    questionNumber: 16,
    questionText: 'Which rule can be used when $n = 5$ sub-intervals are given?',
    options: [
      { key: 'A', text: 'Trapezoidal Rule only' },
      { key: 'B', text: 'Simpson’s 1/3 Rule only' },
      { key: 'C', text: 'Both rules equally' },
      { key: 'D', text: 'Neither rule' },
    ],
    correctOptionKey: 'A',
    explanation: 'Simpson’s 1/3 Rule requires $n$ to be even, whereas Trapezoidal Rule works for any $n$.',
    conceptTag: 'Applicability',
  },
  {
    id: 'mcq-20-17',
    category: 'simpson',
    questionNumber: 17,
    questionText: 'What is $\\int_0^2 x^3\\,dx$ computed by Simpson’s 1/3 Rule with $n = 2$?',
    options: [
      { key: 'A', text: '$3$' },
      { key: 'B', text: '$4$' },
      { key: 'C', text: '$5$' },
      { key: 'D', text: '$6$' },
    ],
    correctOptionKey: 'B',
    explanation: 'Simpson’s 1/3 Rule is exact for cubics, giving $\\frac{1}{3}[(0 + 8) + 4(1)] = 4$.',
    conceptTag: 'Cubic Exactness',
  },
];

export const MATH_CHAPTER20_IMPORTANT_QUESTIONS: MathChapter20ImportantQuestion[] = [
  {
    id: 'imp-20-1',
    number: 1,
    title: 'Derivation of Trapezoidal Rule',
    type: 'theorem_proof',
    question: 'Derive the composite Trapezoidal Rule for $\\int_a^b f(x)\\,dx$ using $n$ equal sub-intervals of width $h = \\frac{b-a}{n}$.',
    marks: 4,
    solution: 'Each sub-interval $[x_{i-1}, x_i]$ is approximated by a trapezoid of area $\\frac{h}{2}(y_{i-1} + y_i)$. Summing from $i = 1$ to $n$ counts $y_0$ and $y_n$ once and every interior ordinate $y_1, \\dots, y_{n-1}$ twice: $\\frac{h}{2}[(y_0 + y_n) + 2(y_1 + \\cdots + y_{n-1})]$.',
    nebRelevance: 'Frequently tested formula derivation in Unit 7.',
  },
  {
    id: 'imp-20-2',
    number: 2,
    title: 'Simpson’s 1/3 Rule vs Trapezoidal Rule',
    type: 'short_analytical',
    question: 'Explain why Simpson’s 1/3 Rule requires an even number of sub-intervals and why it is more accurate than the Trapezoidal Rule.',
    marks: 4,
    solution: 'Simpson’s 1/3 Rule fits a parabola through 3 consecutive points spanning 2 sub-intervals, so $[a, b]$ must be split into pairs ($n$ even). Because parabolic arcs capture curvature and achieve $O(h^4)$ error (exact up to degree 3), it is far more accurate than $O(h^2)$ linear chords.',
    nebRelevance: 'Core conceptual question in NEB Grade 11 Mathematics.',
  },
  {
    id: 'imp-20-3',
    number: 3,
    title: 'Gaussian Integral by Simpson’s 1/3 Rule',
    type: 'applied_integration',
    question: 'Evaluate $\\int_0^1 e^{-x^2}\\,dx$ using Simpson’s 1/3 Rule with $n = 4$.',
    marks: 5,
    solution: 'With $h = 0.25$ and $y = 1, 0.93941, 0.77880, 0.56978, 0.36788$, $I_S = \\frac{0.25}{3}[(1 + 0.36788) + 4(0.93941 + 0.56978) + 2(0.77880)] \\approx 0.7469$.',
    nebRelevance: 'Classic 5-mark non-elementary integral problem.',
  },
  {
    id: 'imp-20-4',
    number: 4,
    title: 'Approximating ln 2 via Numerical Integration',
    type: 'applied_integration',
    question: 'Compare Trapezoidal and Simpson’s 1/3 Rule for $\\int_1^2 \\frac{dx}{x}$ with $n = 4$ against $\\ln 2$.',
    marks: 5,
    solution: '$I_T \\approx 0.6970$ and $I_S \\approx 0.6933$, compared to exact $\\ln 2 \\approx 0.69315$.',
    nebRelevance: 'Standard NEB board comparison problem.',
  },
  {
    id: 'imp-20-5',
    number: 5,
    title: 'Trapezoidal Error Bound & Minimum n',
    type: 'long_derivation',
    question: 'Find the minimum number of sub-intervals $n$ required to approximate $\\int_1^3 \\frac{2}{x}\\,dx$ with Trapezoidal error $\\le 0.05$.',
    marks: 4,
    solution: '$M_2 = \\max_{[1,3]} |4/x^3| = 4$, so $\\frac{8 \\times 4}{12 n^2} = \\frac{8}{3n^2} \\le 0.05 \\implies n \\ge 8$.',
    nebRelevance: 'Important error-bound application.',
  },
  {
    id: 'imp-20-6',
    number: 6,
    title: 'Trigonometric Integral by Simpson’s 1/3 Rule',
    type: 'applied_integration',
    question: 'Evaluate $\\int_0^{\\pi/2} \\sqrt{\\sin x}\\,dx$ using Simpson’s 1/3 Rule with $n = 4$.',
    marks: 5,
    solution: 'With $h = \\pi/8$, $I_S \\approx 1.1782$.',
    nebRelevance: 'High-weightage trigonometric quadrature problem.',
  },
  {
    id: 'imp-20-7',
    number: 7,
    title: 'Tabular Distance Integration',
    type: 'applied_integration',
    question: 'Given velocity data at 2-second intervals ($0, 10, 18, 25, 22, 14, 0$ for $t = 0 \\dots 12$), find distance travelled using Simpson’s 1/3 Rule.',
    marks: 4,
    solution: '$I_S = \\frac{2}{3}[0 + 4(10 + 25 + 14) + 2(18 + 22)] = 184$.',
    nebRelevance: 'Applied physics/calculus crossover problem.',
  },
  {
    id: 'imp-20-8',
    number: 8,
    title: 'Approximating π via ∫₀¹ dx/(1+x²)',
    type: 'applied_integration',
    question: 'Evaluate $\\int_0^1 \\frac{dx}{1 + x^2}$ using Simpson’s 1/3 Rule with $n = 4$ and deduce an approximate value of $\\pi$.',
    marks: 5,
    solution: '$I_S \\approx 0.78539$, hence $\\pi \\approx 4 \\times 0.78539 = 3.1416$.',
    nebRelevance: 'Frequently asked 5-mark problem.',
  },
];

export const MATH_CHAPTER20_ALL_SOLVED_QUESTIONS: SolvedQuestion[] = [
  ...MATH_CHAPTER20_WORKED_EXAMPLES.map((we): SolvedQuestion => ({
    id: `q-g11-mat-c20-we${String(we.exampleNumber).padStart(2, '0')}`,
    chapterId: 'g11-mat-text-c20',
    subjectId: 'g11-sci-math',
    grade: '11',
    stream: 'science',
    type: 'numerical',
    questionText: we.problem,
    topicTitle: we.concept,
    marks: 4,
    difficulty: 'medium',
    exerciseNumber: 'Worked Examples',
    exerciseId: 'worked',
    curriculumRef: `Grade 11 Mathematics Unit 7, Worked Example ${we.exampleNumber}`,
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
        name: 'CDC Nepal Grade 11 Mathematics Curriculum',
        url: 'https://nebnotes.pages.dev/subjects/g11-sci-math/chapters/g11-mat-text-c20',
        license: 'public_curriculum',
        retrievedAt: '2026-11-28',
      },
    ],
  })),
  ...[...MATH_CHAPTER20_EXERCISE_20_1, ...MATH_CHAPTER20_EXERCISE_20_2].map((item): SolvedQuestion => ({
    id: `q-g11-mat-c20-ex${item.exerciseNumber.replace('.', '_')}-q${item.questionNumber.padStart(2, '0')}${item.subQuestionNumber ? '-' + item.subQuestionNumber.replace(/[()]/g, '') : ''}`,
    chapterId: 'g11-mat-text-c20',
    subjectId: 'g11-sci-math',
    grade: '11',
    stream: 'science',
    type: 'numerical',
    questionText: item.prompt,
    topicTitle: item.title,
    marks: 4,
    difficulty: item.difficulty,
    exerciseNumber: item.exerciseNumber,
    exerciseId: item.exerciseNumber,
    curriculumRef: `Grade 11 Mathematics Unit 7, Exercise ${item.exerciseNumber}, Question ${item.questionNumber}${item.subQuestionNumber || ''}`,
    questionNumber: `${item.questionNumber}${item.subQuestionNumber || ''}`,
    isModelQuestion: false,
    givenData: [item.prompt],
    toCalculateOrProve: item.title,
    relevantFormula: item.relevantFormula,
    intermediateSteps: item.steps,
    finalAnswer: item.finalAnswer,
    conclusionOrNote: item.conclusion,
    status: 'verified',
    sourceReferences: [
      {
        name: 'CDC Nepal Grade 11 Mathematics Curriculum',
        url: 'https://nebnotes.pages.dev/subjects/g11-sci-math/chapters/g11-mat-text-c20',
        license: 'public_curriculum',
        retrievedAt: '2026-11-28',
      },
    ],
  })),
];
