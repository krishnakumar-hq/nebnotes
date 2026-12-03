import { BachelorCourseResource } from '../../types/bachelors';

const UPDATED_AT = '2026-12-03T00:00:00.000Z';

export const MTH117_UNIT1_RESOURCES: BachelorCourseResource[] = [
  {
    id: 'csit-2079-mth117-u1-notes',
    programmeId: 'csit',
    curriculumProfileId: 'csit-2079-grading',
    semesterNumber: 1,
    courseId: 'csit-2079-mth117',
    unitId: 'csit-2079-mth117-u1',
    unitNumber: 1,
    resourceType: 'notes',
    title: 'Unit 1 — Function of One Variable: Complete Notes & Concepts',
    summary:
      'Comprehensive lecture notes for MTH117 Unit 1 covering functions, domain/codomain/range, vertical line test, four representations, linear models, polynomial, rational, trigonometric, exponential, and logarithmic functions, function combinations/composition, and static graphs.',
    status: 'published',
    author: 'NEB Notes Nepal Editorial Team',
    updatedAt: UPDATED_AT,
    content: `## Unit Overview

**Course:** Mathematics-I (MTH117) — B.Sc. CSIT First Semester (3 Credit Hours, Theory)  
**Unit 1:** Function of One Variable (5 Lecture Hours)  
**Prescribed Topics:** Four ways of representing a function, Linear mathematical model, Polynomial functions, Rational functions, Trigonometric functions, Exponential functions, Logarithmic functions, Combination of functions, Range and domain of functions and their graphs.

### Learning Objectives
After studying this unit, you will be able to:
- Distinguish a **function** from a general relation using the **Vertical Line Test**, and clearly separate **domain**, **codomain**, and **range**.
- Represent the same function **verbally, numerically, graphically, and algebraically**.
- Build and interpret **linear mathematical models** $y = mx + b$ from data points or rates of change.
- Analyze the domains, ranges, asymptotes, symmetries, and graphs of **polynomial, rational, trigonometric, exponential, and logarithmic** functions.
- Combine functions algebraically ($f+g, f-g, fg, f/g$) and by **composition** ($f\\circ g, g\\circ f$), and find the exact domain of the resulting function.

---

## Section A — Introduction to Functions

A **function** $f : D \\to B$ is a rule that assigns to each element $x$ in a set $D$ **exactly one** element $f(x)$ in a set $B$.

- **Independent variable ($x$):** The input value chosen from the domain.
- **Dependent variable ($y = f(x)$):** The output value determined by $x$.
- **Domain ($D$):** The set of all permitted input values $x$ for which $f(x)$ is defined as a real number.
- **Codomain ($B$):** The declared target set into which $f$ maps inputs (typically $\\mathbb{R}$).
- **Range:** The set of **actual** output values $\\{f(x) : x \\in D\\}$. The range is always a subset of the codomain, and need not equal the codomain.
- **Image & Preimage:** If $y = f(x)$, then $y$ is the *image* of $x$, and $x$ is a *preimage* of $y$.

### Vertical Line Test
A curve in the $xy$-plane is the graph of a function $y = f(x)$ if and only if **no vertical line intersects the curve more than once**.

![Vertical Line Test: Function vs Non-Function](/images/csit/mth117/u1-function-vlt.svg)

---

## Section B — Four Ways of Representing a Function

The same mathematical relationship can be expressed in four complementary forms:

| Representation | Description | Example (Taxi Fare: Rs. 50 base + Rs. 20/km) |
|---|---|---|
| **1. Verbal** | A description in words | “Total fare starts at Rs. 50 and increases by Rs. 20 for each kilometre $x$.” |
| **2. Numerical** | A table of input–output pairs | $x = 0 \\to 50$, $x = 1 \\to 70$, $x = 2 \\to 90$, $x = 3 \\to 110$ |
| **3. Algebraic** | An explicit formula | $C(x) = 50 + 20x$ ($x \\ge 0$) |
| **4. Graphical** | A plotted curve in the coordinate plane | Straight line starting at $(0, 50)$ with slope $20$ |

---

## Section C — Linear Mathematical Model

A **linear function** has the form:

$$f(x) = mx + b$$

where **$m$** is the **slope** (constant rate of change of $y$ with respect to $x$) and **$b$** is the **$y$-intercept** (value when $x = 0$).

Given two points $(x_1, y_1)$ and $(x_2, y_2)$ with $x_1 \\neq x_2$:

$$m = \\frac{y_2 - y_1}{x_2 - x_1}$$

| Slope Value | Line Behaviour | Meaning |
|---|---|---|
| $m > 0$ | Rises left to right | Output increases as input increases |
| $m < 0$ | Falls left to right | Output decreases as input increases |
| $m = 0$ | Horizontal line $y = b$ | Constant output (zero rate of change) |
| $m$ undefined | Vertical line $x = a$ | Not a function of $x$ |

---

## Section D — Polynomial Functions

A **polynomial function** of degree $n$ ($n$ a non-negative integer) has the form:

$$P(x) = a_n x^n + a_{n-1} x^{n-1} + \\dots + a_1 x + a_0 \\qquad (a_n \\neq 0)$$

- **Domain:** All real numbers $(-\\infty, \\infty)$ (no division by zero, no even roots of negatives).
- **Families:** Constant ($n=0$), Linear ($n=1$), Quadratic ($n=2$, parabola opening up if $a_2 > 0$ or down if $a_2 < 0$), Cubic ($n=3$), and higher-degree polynomials.
- **End Behaviour:** Determined by the leading term $a_n x^n$ as $x \\to \\pm\\infty$.

---

## Section E — Rational Functions

A **rational function** is a ratio of two polynomials:

$$f(x) = \\frac{P(x)}{Q(x)}, \\qquad Q(x) \\neq 0$$

- **Domain:** All real $x$ except where $Q(x) = 0$.
- **Vertical Asymptote vs. Hole:**
  - If $Q(a) = 0$ and $P(a) \\neq 0$ (after cancelling common factors), $x = a$ is a **vertical asymptote**.
  - If $(x - a)$ cancels from both $P(x)$ and $Q(x)$, $x = a$ is a **removable hole**—it is *still excluded* from the domain of the original function!
- **Horizontal Asymptote:** Compare $\\deg(P) = n$ and $\\deg(Q) = m$: $n < m \\implies y = 0$; $n = m \\implies y = \\frac{a_n}{b_m}$; $n > m \\implies$ no horizontal asymptote.

---

## Section F — Trigonometric Functions

In calculus, angles are always measured in **radians** ($\\pi\\text{ rad} = 180^\\circ$).

| Function | Domain | Range | Period | Symmetry |
|---|---|---|---|---|
| $\\sin x$ | $(-\\infty, \\infty)$ | $[-1, 1]$ | $2\\pi$ | Odd ($\\sin(-x) = -\\sin x$) |
| $\\cos x$ | $(-\\infty, \\infty)$ | $[-1, 1]$ | $2\\pi$ | Even ($\\cos(-x) = \\cos x$) |
| $\\tan x = \\frac{\\sin x}{\\cos x}$ | $x \\neq (2k+1)\\frac{\\pi}{2}$ | $(-\\infty, \\infty)$ | $\\pi$ | Odd ($\\tan(-x) = -\\tan x$) |
| $\\csc x = \\frac{1}{\\sin x}$ | $x \\neq k\\pi$ | $(-\\infty,-1]\\cup[1,\\infty)$ | $2\\pi$ | Odd |
| $\\sec x = \\frac{1}{\\cos x}$ | $x \\neq (2k+1)\\frac{\\pi}{2}$ | $(-\\infty,-1]\\cup[1,\\infty)$ | $2\\pi$ | Even |
| $\\cot x = \\frac{\\cos x}{\\sin x}$ | $x \\neq k\\pi$ | $(-\\infty, \\infty)$ | $\\pi$ | Odd |

For the transformed wave $y = A\\sin(Bx + C) + D$: **Amplitude** $= |A|$, **Period** $= \\frac{2\\pi}{|B|}$, **Phase shift** $= -\\frac{C}{B}$, **Vertical shift** $= D$.

![Trigonometric functions sin x, cos x, and tan x on [-pi, pi]](/images/csit/mth117/u1-trig-functions.svg)

---

## Section G & H — Exponential and Logarithmic Functions

### Exponential Functions: $f(x) = a^x$ ($a > 0, a \\neq 1$)
- **Domain:** $(-\\infty, \\infty)$; **Range:** $(0, \\infty)$ (strictly positive); **$y$-intercept:** $(0, 1)$; **Horizontal asymptote:** $y = 0$.
- **Growth ($a > 1$):** Increasing (e.g., $y = 2^x$, $y = e^x$). **Decay ($0 < a < 1$):** Decreasing (e.g., $y = (1/2)^x$).

### Logarithmic Functions: $y = \\log_a x$ ($a > 0, a \\neq 1$)
Defined as the **inverse** of $a^y = x$:
$$y = \\log_a x \\iff a^y = x$$
- **Domain:** $(0, \\infty)$; **Range:** $(-\\infty, \\infty)$; **$x$-intercept:** $(1, 0)$; **Vertical asymptote:** $x = 0$.
- **Natural logarithm:** $\\ln x = \\log_e x$; **Common logarithm:** $\\log_{10} x$.
- **Logarithm Laws ($x, y > 0$):** $\\log_a(xy) = \\log_a x + \\log_a y$, $\\log_a(x/y) = \\log_a x - \\log_a y$, $\\log_a(x^k) = k\\log_a x$, and $\\log_a x = \\frac{\\ln x}{\\ln a}$.

![Exponential and logarithmic inverse symmetry across y = x](/images/csit/mth117/u1-exp-log-inverse.svg)

---

## Section I & J — Combination of Functions, Domain & Range

Given $f$ with domain $A$ and $g$ with domain $B$:
- **Sum / Difference / Product:** $(f \\pm g)(x) = f(x) \\pm g(x)$ and $(fg)(x) = f(x)g(x)$ have domain $A \\cap B$.
- **Quotient:** $(f/g)(x) = \\frac{f(x)}{g(x)}$ has domain $\\{x \\in A \\cap B : g(x) \\neq 0\\}$.
- **Composition:** $(f \\circ g)(x) = f(g(x))$ applies $g$ first, then $f$. Its domain is:
  $$\\text{Dom}(f \\circ g) = \\{x \\in \\text{Dom}(g) : g(x) \\in \\text{Dom}(f)\\}$$
  Composition is **not** commutative in general: $f \\circ g \\neq g \\circ f$.

---

## References
- James Stewart, *Calculus: Early Transcendentals*, 7th Edition, Cengage Learning.
- George B. Thomas Jr., *Thomas’ Calculus*, 12th Edition, Addison Wesley.`,
  },
  {
    id: 'csit-2079-mth117-u1-assignments',
    programmeId: 'csit',
    curriculumProfileId: 'csit-2079-grading',
    semesterNumber: 1,
    courseId: 'csit-2079-mth117',
    unitId: 'csit-2079-mth117-u1',
    unitNumber: 1,
    resourceType: 'assignments',
    title: 'Unit 1 — Assignment 1: Primary Questions & Line-by-Line Solutions',
    summary:
      'All 15 supplied primary questions from Assignment 1 (Function of One Variable) preserved in exact order with complete line-by-line working, domain/range verification, tables, and static graphs.',
    status: 'published',
    author: 'NEB Notes Nepal Editorial Team',
    updatedAt: UPDATED_AT,
    content: '',
    questions: [
      {
        question: 'For the piecewise function $f(x) = \\begin{cases} x + 2, & x < 0 \\\\ 1 - x, & x > 0 \\end{cases}$, calculate $f(-1)$, $f(3)$, and sketch the graph.',
        answer: `**Note:** No rule is given at $x = 0$, so $x = 0$ is excluded from the domain.

**Step 1: Evaluate $f(-1)$**  
Since $-1 < 0$, use the first branch $f(x) = x + 2$:
$$f(-1) = -1 + 2 = 1$$

**Step 2: Evaluate $f(3)$**  
Since $3 > 0$, use the second branch $f(x) = 1 - x$:
$$f(3) = 1 - 3 = -2$$

**Step 3: Domain and Endpoints at $x = 0$**  
- Domain: $(-\\infty, 0) \\cup (0, \\infty) = \\mathbb{R} \\setminus \\{0\\}$.
- Left branch ($x < 0$) approaches $(0, 2)$ $\\implies$ **open circle** at $(0, 2)$.
- Right branch ($x > 0$) approaches $(0, 1)$ $\\implies$ **open circle** at $(0, 1)$.

![A1 Q1 Piecewise function with open endpoints at x = 0](/images/csit/mth117/u1-a1q1-piecewise.svg)

**Final Answer:** $f(-1) = 1$, $f(3) = -2$, Domain $= \\mathbb{R} \\setminus \\{0\\}$.`,
      },
      {
        question: 'Find $f \\circ g$ and $g \\circ f$, where $f(x) = x$ and $g(x) = 3 - x$.',
        answer: `**Given:** $f(x) = x$ (identity function, domain $\\mathbb{R}$) and $g(x) = 3 - x$ (domain $\\mathbb{R}$).

**Step 1: Compute $(f \\circ g)(x)$**
$$(f \\circ g)(x) = f(g(x)) = f(3 - x) = 3 - x$$

**Step 2: Compute $(g \\circ f)(x)$**
$$(g \\circ f)(x) = g(f(x)) = g(x) = 3 - x$$

Both functions have domain $\\mathbb{R}$ with no restrictions.

**Final Answer:** $(f \\circ g)(x) = 3 - x$ and $(g \\circ f)(x) = 3 - x$; both domains are $\\mathbb{R}$.`,
      },
      {
        question: 'For the piecewise function $f(x) = \\begin{cases} 1 - x, & x \\le -1 \\\\ x^2, & x > -1 \\end{cases}$, evaluate $f(-3)$, $f(-1)$, $f(0)$, and sketch the graph.',
        answer: `**Step 1: Evaluate each point using the matching condition**
- For $x = -3$: since $-3 \\le -1$, use $1 - x$:
  $$f(-3) = 1 - (-3) = 4$$
- For $x = -1$: since $-1 \\le -1$, use $1 - x$:
  $$f(-1) = 1 - (-1) = 2$$
- For $x = 0$: since $0 > -1$, use $x^2$:
  $$f(0) = 0^2 = 0$$

**Step 2: Boundary behaviour at $x = -1$**  
- First branch ($x \\le -1$) includes $(-1, 2)$ $\\implies$ **filled dot** at $(-1, 2)$.
- Second branch ($x > -1$) approaches $(-1, (-1)^2) = (-1, 1)$ $\\implies$ **open circle** at $(-1, 1)$.

![A1 Q3 Piecewise function with closed (-1, 2) and open (-1, 1)](/images/csit/mth117/u1-a1q3-piecewise.svg)

**Final Answer:** $f(-3) = 4$, $f(-1) = 2$, $f(0) = 0$.`,
      },
      {
        question: 'Linear temperature model for rising dry air: at ground level ($h = 0\\text{ km}$) the temperature is $T = 20^\\circ\\text{C}$, and at $h = 1\\text{ km}$ the temperature is $T = 10^\\circ\\text{C}$. Assume a linear model $T(h) = mh + b$. Find the model and compute $T(2.5)$.',
        answer: `**Given:** Two points $(0, 20)$ and $(1, 10)$, linear model $T(h) = mh + b$.

**Step 1: Find the slope $m$**
$$m = \\frac{T_2 - T_1}{h_2 - h_1} = \\frac{10 - 20}{1 - 0} = -10\\text{ }^\\circ\\text{C/km}$$

**Step 2: Find the intercept $b$**  
At $h = 0$, $T = 20$, so $b = 20$. Thus:
$$T(h) = 20 - 10h$$

**Step 3: Evaluate at $h = 2.5\\text{ km}$**
$$T(2.5) = 20 - 10(2.5) = 20 - 25 = -5^\\circ\\text{C}$$

![A1 Q4 Linear temperature model T(h) = 20 - 10h](/images/csit/mth117/u1-a1q4-linear-temp.svg)

**Final Answer:** $T(h) = 20 - 10h\\text{ }(^\\circ\\text{C})$ and $T(2.5) = -5^\\circ\\text{C}$.`,
      },
      {
        question: 'Find $f \\circ g$ and $g \\circ f$ for $f(x) = x^2 - 1$ and $g(x) = 2x + 1$, along with their domains.',
        answer: `**Step 1: Compute $(f \\circ g)(x)$**
$$(f \\circ g)(x) = f(g(x)) = f(2x + 1) = (2x + 1)^2 - 1$$
$$= (4x^2 + 4x + 1) - 1 = 4x^2 + 4x$$

**Step 2: Compute $(g \\circ f)(x)$**
$$(g \\circ f)(x) = g(f(x)) = g(x^2 - 1) = 2(x^2 - 1) + 1$$
$$= 2x^2 - 2 + 1 = 2x^2 - 1$$

Since both $f$ and $g$ are polynomials, there are no restrictions.

**Final Answer:** $(f \\circ g)(x) = 4x^2 + 4x$ and $(g \\circ f)(x) = 2x^2 - 1$; both domains are $\\mathbb{R}$.`,
      },
      {
        question: 'Sketch $f(x) = x^2$ and find its domain and range.',
        answer: `**Step 1: Domain and Range**  
- **Domain:** Since $x^2$ is a polynomial, it is defined for every real $x$: $(-\\infty, \\infty)$.
- **Range:** Since $x^2 \\ge 0$ for all $x$ and achieves its minimum $0$ at $x = 0$, the range is $[0, \\infty)$.

**Step 2: Table of Values**

| $x$ | $-2$ | $-1$ | $0$ | $1$ | $2$ |
|---|---:|---:|---:|---:|---:|
| $f(x) = x^2$ | $4$ | $1$ | $0$ | $1$ | $4$ |

![A1 Q6 Graph of f(x) = x^2](/images/csit/mth117/u1-a1q6-parabola.svg)

**Final Answer:** Domain $= \\mathbb{R} = (-\\infty, \\infty)$; Range $= [0, \\infty)$.`,
      },
      {
        question: 'For $f(x) = |x|$, calculate $f(-3)$, $f(4)$, and sketch its graph.',
        answer: `**Step 1: Piecewise definition and evaluation**
$$|x| = \\begin{cases} -x, & x < 0 \\\\ x, & x \\ge 0 \\end{cases}$$
- $f(-3) = |-3| = -(-3) = 3$
- $f(4) = |4| = 4$

**Step 2: Domain, Range & Graph**  
- Domain: $\\mathbb{R}$; Range: $[0, \\infty)$ (since $|x| \\ge 0$ for all $x$).

![A1 Q7 Graph of f(x) = |x|](/images/csit/mth117/u1-a1q7-abs.svg)

**Final Answer:** $f(-3) = 3$, $f(4) = 4$; Domain $= \\mathbb{R}$; Range $= [0, \\infty)$.`,
      },
      {
        question: 'Find the domain and sketch $f(x) = \\sqrt{x^2 - 6x}$.',
        answer: `**Note:** This solution assumes the radical $\\sqrt{x^2 - 6x}$ *(if the original expression is $x^2 - 6x$ without a root, its domain is $\\mathbb{R}$)*.

**Step 1: Set the radicand non-negative**
$$x^2 - 6x \\ge 0 \\implies x(x - 6) \\ge 0$$

**Step 2: Solve the inequality via sign chart**  
- For $x \\le 0$: $x \\le 0$ and $x - 6 < 0 \\implies x(x - 6) \\ge 0$ (valid).
- For $0 < x < 6$: $x > 0$ and $x - 6 < 0 \\implies x(x - 6) < 0$ (invalid).
- For $x \\ge 6$: $x > 0$ and $x - 6 \\ge 0 \\implies x(x - 6) \\ge 0$ (valid).

Thus Domain $= (-\\infty, 0] \\cup [6, \\infty)$ and Range $= [0, \\infty)$.

![A1 Q8 Graph of y = sqrt(x^2 - 6x)](/images/csit/mth117/u1-a1q8-sqrt-branches.svg)

**Final Answer:** Domain $= (-\\infty, 0] \\cup [6, \\infty)$; Range $= [0, \\infty)$.`,
      },
      {
        question: 'If $f(x) = x^2$, find $\\frac{f(2 + h) - f(2)}{h}$ ($h \\neq 0$).',
        answer: `**Step 1: Compute $f(2 + h)$ and $f(2)$**
$$f(2 + h) = (2 + h)^2 = 4 + 4h + h^2$$
$$f(2) = 2^2 = 4$$

**Step 2: Substitute into the difference quotient**
$$\\frac{f(2 + h) - f(2)}{h} = \\frac{(4 + 4h + h^2) - 4}{h} = \\frac{4h + h^2}{h}$$
Factor out $h$ ($h \\neq 0$):
$$= \\frac{h(4 + h)}{h} = 4 + h$$

**Final Answer:** $4 + h$ ($h \\neq 0$).`,
      },
      {
        question: 'For $f(x) = 2x^2 - 5x + 1$, find $\\frac{f(a + h) - f(a)}{h}$ ($h \\neq 0$).',
        answer: `**Step 1: Expand $f(a + h)$**
$$f(a + h) = 2(a + h)^2 - 5(a + h) + 1$$
$$= 2(a^2 + 2ah + h^2) - 5a - 5h + 1$$
$$= 2a^2 + 4ah + 2h^2 - 5a - 5h + 1$$

**Step 2: Subtract $f(a) = 2a^2 - 5a + 1$**
$$f(a + h) - f(a) = (2a^2 + 4ah + 2h^2 - 5a - 5h + 1) - (2a^2 - 5a + 1)$$
$$= 4ah + 2h^2 - 5h$$

**Step 3: Divide by $h$ ($h \\neq 0$)**
$$\\frac{f(a + h) - f(a)}{h} = \\frac{h(4a + 2h - 5)}{h} = 4a + 2h - 5$$

**Final Answer:** $4a + 2h - 5$ ($h \\neq 0$).`,
      },
      {
        question: 'For $f(x) = \\frac{1}{x + 3}$ and $g(x) = \\frac{x}{x - 2}$, find (a) $f \\circ g$ and its domain, and (b) $g \\circ f$ and its domain.',
        answer: `**Individual Domains:** $\\text{Dom}(f) = \\mathbb{R} \\setminus \\{-3\\}$ and $\\text{Dom}(g) = \\mathbb{R} \\setminus \\{2\\}$.

**(a) Find $(f \\circ g)(x)$ and its domain**
$$(f \\circ g)(x) = f(g(x)) = \\frac{1}{\\frac{x}{x - 2} + 3} = \\frac{1}{\\frac{x + 3(x - 2)}{x - 2}} = \\frac{x - 2}{4x - 6}$$
**Restrictions:**
1. $x \\in \\text{Dom}(g) \\implies x \\neq 2$.
2. $g(x) \\in \\text{Dom}(f) \\implies g(x) \\neq -3$:
   $$\\frac{x}{x - 2} = -3 \\implies x = -3x + 6 \\implies 4x = 6 \\implies x = \\frac{3}{2}$$
Thus $\\text{Dom}(f \\circ g) = \\mathbb{R} \\setminus \\{2, \\frac{3}{2}\\}$.

**(b) Find $(g \\circ f)(x)$ and its domain**
$$(g \\circ f)(x) = g(f(x)) = \\frac{\\frac{1}{x + 3}}{\\frac{1}{x + 3} - 2} = \\frac{1}{1 - 2(x + 3)} = \\frac{1}{-2x - 5} = -\\frac{1}{2x + 5}$$
**Restrictions:**
1. $x \\in \\text{Dom}(f) \\implies x \\neq -3$.
2. $f(x) \\in \\text{Dom}(g) \\implies f(x) \\neq 2$:
   $$\\frac{1}{x + 3} = 2 \\implies 1 = 2x + 6 \\implies 2x = -5 \\implies x = -\\frac{5}{2}$$
Thus $\\text{Dom}(g \\circ f) = \\mathbb{R} \\setminus \\{-3, -\\frac{5}{2}\\}$.

**Final Answer:** (a) $\\frac{x - 2}{4x - 6}$, domain $\\mathbb{R} \\setminus \\{2, 3/2\\}$; (b) $-\\frac{1}{2x + 5}$, domain $\\mathbb{R} \\setminus \\{-3, -5/2\\}$.`,
      },
      {
        question: 'Write $F(x) = \\cos^2(x + 9)$ as a composition $f \\circ g \\circ h$.',
        answer: `**Given:** $F(x) = [\\cos(x + 9)]^2$.

Choose functions from inside to outside:
- Innermost: $h(x) = x + 9$
- Middle: $g(u) = \\cos u$
- Outermost: $f(v) = v^2$

**Check:**
$$(f \\circ g \\circ h)(x) = f(g(h(x))) = f(g(x + 9)) = f(\\cos(x + 9)) = [\\cos(x + 9)]^2 = \\cos^2(x + 9)$$

**Final Answer:** $h(x) = x + 9$, $g(x) = \\cos x$, $f(x) = x^2$.`,
      },
      {
        question: 'Find $f \\circ g$, $g \\circ f$, $f \\circ f$, and $g \\circ g$ where $f(x) = x$ and $g(x) = 2 - x$.',
        answer: `**Given:** $f(x) = x$ and $g(x) = 2 - x$.

1. $(f \\circ g)(x) = f(2 - x) = 2 - x$
2. $(g \\circ f)(x) = g(x) = 2 - x$
3. $(f \\circ f)(x) = f(x) = x$
4. $(g \\circ g)(x) = g(2 - x) = 2 - (2 - x) = x$

All four domains are $\\mathbb{R}$.  
*(Note: If the printed sheet has $f(x) = x^2$ instead of $f(x) = x$, the four compositions are $(2 - x)^2$, $2 - x^2$, $x^4$, and $x$, all with domain $\\mathbb{R}$.)*

**Final Answer:** $f\\circ g = 2 - x$, $g\\circ f = 2 - x$, $f\\circ f = x$, $g\\circ g = x$; all domains are $\\mathbb{R}$.`,
      },
      {
        question: 'Find the domain and range of (a) $y = \\sqrt{25 - x^2}$ and (b) $y = \\sqrt{6 - x - x^2}$.',
        answer: `**(a) $y = \\sqrt{25 - x^2}$**  
1. **Domain:** $25 - x^2 \\ge 0 \\implies x^2 \\le 25 \\implies -5 \\le x \\le 5$, so Domain $= [-5, 5]$.
2. **Range:** Since $0 \\le 25 - x^2 \\le 25$ on $[-5, 5]$, taking the non-negative square root gives $0 \\le y \\le 5$. Thus Range $= [0, 5]$.

![A1 Q14(a) Upper semicircle y = sqrt(25 - x^2)](/images/csit/mth117/u1-a1q14a-semicircle.svg)

**(b) $y = \\sqrt{6 - x - x^2}$**  
1. **Domain:** $6 - x - x^2 \\ge 0 \\implies x^2 + x - 6 \\le 0 \\implies (x + 3)(x - 2) \\le 0 \\implies -3 \\le x \\le 2$. Domain $= [-3, 2]$.
2. **Range:** Complete the square inside the radical:
   $$6 - x - x^2 = \\frac{25}{4} - \\left(x + \\frac{1}{2}\\right)^2$$
   Maximum occurs at $x = -\\frac{1}{2}$, giving $y_{\\max} = \\sqrt{\\frac{25}{4}} = \\frac{5}{2}$; minimum is $y = 0$ at $x = -3, 2$. Thus Range $= [0, \\frac{5}{2}]$.

![A1 Q14(b) Upper semicircle y = sqrt(6 - x - x^2)](/images/csit/mth117/u1-a1q14b-semicircle.svg)

**Final Answer:** (a) Domain $[-5, 5]$, Range $[0, 5]$; (b) Domain $[-3, 2]$, Range $[0, 5/2]$.`,
      },
      {
        question: 'Find $f \\circ g$, $g \\circ f$, $f \\circ f$, and $g \\circ g$ for $f(x) = 1 - 3x$ and $g(x) = \\cos x$.',
        answer: `1. $(f \\circ g)(x) = f(\\cos x) = 1 - 3\\cos x$
2. $(g \\circ f)(x) = g(1 - 3x) = \\cos(1 - 3x)$
3. $(f \\circ f)(x) = f(1 - 3x) = 1 - 3(1 - 3x) = 1 - 3 + 9x = 9x - 2$
4. $(g \\circ g)(x) = g(\\cos x) = \\cos(\\cos x)$

Since both $1 - 3x$ and $\\cos x$ are defined for all real numbers, all four composition domains are $\\mathbb{R}$.

**Final Answer:** $f\\circ g = 1 - 3\\cos x$, $g\\circ f = \\cos(1 - 3x)$, $f\\circ f = 9x - 2$, $g\\circ g = \\cos(\\cos x)$; all domains are $\\mathbb{R}$.`,
      },
    ],
  },
  {
    id: 'csit-2079-mth117-u1-solved',
    programmeId: 'csit',
    curriculumProfileId: 'csit-2079-grading',
    semesterNumber: 1,
    courseId: 'csit-2079-mth117',
    unitId: 'csit-2079-mth117-u1',
    unitNumber: 1,
    resourceType: 'solved_questions',
    title: 'Unit 1 — Additional Examination & Practice Problems (Solved Line-by-Line)',
    summary:
      '10 additional solved problems covering domain/range of rational and logarithmic functions, linear models, trigonometric transformations, exponential growth, and function combinations.',
    status: 'published',
    author: 'NEB Notes Nepal Editorial Team',
    updatedAt: UPDATED_AT,
    content: '',
    questions: [
      {
        question: 'Find the domain of $f(x) = \\frac{\\sqrt{x + 2}}{x^2 - 9}$.',
        answer: `**Step 1:** Square-root restriction: $x + 2 \\ge 0 \\implies x \\ge -2$.  
**Step 2:** Denominator restriction: $x^2 - 9 \\neq 0 \\implies x \\neq -3, 3$.  
Since $-3 < -2$, only $x = 3$ lies in $[-2, \\infty)$.

**Final Answer:** Domain $= [-2, 3) \\cup (3, \\infty)$.`,
      },
      {
        question: 'Find the domain of $g(x) = \\ln(4 - x^2)$.',
        answer: `**Rule:** Logarithmic argument must be strictly positive ($> 0$):
$$4 - x^2 > 0 \\implies x^2 < 4 \\implies -2 < x < 2$$

**Final Answer:** Domain $= (-2, 2)$.`,
      },
      {
        question: 'A monthly internet plan charges a fixed fee of Rs. $800$ plus Rs. $25$ per GB of extra data. Write a linear model $C(x)$ for total monthly cost and find the cost for $12\\text{ GB}$ of extra data.',
        answer: `**Step 1:** Fixed cost $b = 800$, rate of change $m = 25$ Rs/GB.  
**Step 2:** Linear model: $C(x) = 25x + 800$ ($x \\ge 0$).  
**Step 3:** $C(12) = 25(12) + 800 = 300 + 800 = 1100$.

**Final Answer:** $C(x) = 25x + 800$; cost for $12\\text{ GB}$ is Rs. $1100$.`,
      },
      {
        question: 'Find the amplitude, period, and range of $y = 3\\sin(2x) - 1$.',
        answer: `Compare with $y = A\\sin(Bx + C) + D$: $A = 3, B = 2, D = -1$.
- **Amplitude:** $|A| = 3$.
- **Period:** $\\frac{2\\pi}{|B|} = \\frac{2\\pi}{2} = \\pi$.
- **Range:** Since $-1 \\le \\sin(2x) \\le 1$, we have $-3 - 1 \\le y \\le 3 - 1 \\implies [-4, 2]$.

**Final Answer:** Amplitude $3$, Period $\\pi$, Range $[-4, 2]$.`,
      },
      {
        question: 'Find the range of $f(x) = x^2 - 4x + 7$ by completing the square.',
        answer: `$$f(x) = (x^2 - 4x + 4) + 3 = (x - 2)^2 + 3$$
Since $(x - 2)^2 \\ge 0$ for all $x \\in \\mathbb{R}$, $f(x) \\ge 3$, with minimum $3$ at $x = 2$.

**Final Answer:** Range $= [3, \\infty)$.`,
      },
      {
        question: 'Solve for $x$: $\\log_2(x - 1) + \\log_2(x + 1) = 3$.',
        answer: `**Domain:** $x - 1 > 0$ and $x + 1 > 0 \\implies x > 1$.  
**Step 1:** Use product rule: $\\log_2[(x - 1)(x + 1)] = 3 \\implies x^2 - 1 = 2^3 = 8$.  
**Step 2:** $x^2 = 9 \\implies x = \\pm 3$. Only $x = 3$ satisfies $x > 1$.

**Final Answer:** $x = 3$.`,
      },
      {
        question: 'Determine whether $f(x) = \\frac{x^3}{x^2 + 1}$ is even, odd, or neither.',
        answer: `$$f(-x) = \\frac{(-x)^3}{(-x)^2 + 1} = \\frac{-x^3}{x^2 + 1} = -f(x)$$
Since $f(-x) = -f(x)$, the function is **odd** (symmetric about the origin).`,
      },
      {
        question: 'Given $f(x) = \\sqrt{x}$ and $g(x) = x - 4$, find $(f/g)(x)$ and its domain.',
        answer: `$$(f/g)(x) = \\frac{\\sqrt{x}}{x - 4}$$
Restrictions: $x \\ge 0$ (from $\\sqrt{x}$) and $x - 4 \\neq 0 \\implies x \\neq 4$.

**Final Answer:** $\\frac{\\sqrt{x}}{x - 4}$, Domain $= [0, 4) \\cup (4, \\infty)$.`,
      },
      {
        question: 'A bacterial culture doubles every $3$ hours starting from $N_0 = 500$. Write the exponential model $N(t)$ and find $N(9)$.',
        answer: `$$N(t) = 500 \\cdot 2^{t/3}$$
At $t = 9$: $N(9) = 500 \\cdot 2^{9/3} = 500 \\cdot 2^3 = 500(8) = 4000$.

**Final Answer:** $N(t) = 500\\cdot 2^{t/3}$; $N(9) = 4000$ bacteria.`,
      },
      {
        question: 'Distinguish the hole and vertical asymptote of $f(x) = \\frac{x^2 - 4}{x^2 - x - 2}$ and state its domain.',
        answer: `Factor numerator and denominator:
$$f(x) = \\frac{(x - 2)(x + 2)}{(x - 2)(x + 1)}$$
- **Domain:** $x \\neq 2, -1$.
- $(x - 2)$ cancels, so $x = 2$ is a **removable hole** (not a vertical asymptote).
- $(x + 1)$ remains in the denominator, so $x = -1$ is a **vertical asymptote**.

**Final Answer:** Domain $\\mathbb{R} \\setminus \\{-1, 2\\}$; hole at $x = 2$; vertical asymptote at $x = -1$.`,
      },
    ],
  },
  {
    id: 'csit-2079-mth117-u1-important',
    programmeId: 'csit',
    curriculumProfileId: 'csit-2079-grading',
    semesterNumber: 1,
    courseId: 'csit-2079-mth117',
    unitId: 'csit-2079-mth117-u1',
    unitNumber: 1,
    resourceType: 'important_questions',
    title: 'Unit 1 — Formula Sheet, Common Mistakes & Quick Revision',
    summary:
      'Quick-reference formula table, domain/range checklist, and common mistakes for Unit 1.',
    status: 'published',
    author: 'NEB Notes Nepal Editorial Team',
    updatedAt: UPDATED_AT,
    content: `## Unit 1 Formula Sheet

| Concept | Formula / Rule | Domain / Condition |
|---|---|---|
| **Linear Model** | $y = mx + b$, $m = \\frac{y_2 - y_1}{x_2 - x_1}$ | $x_1 \\neq x_2$ |
| **Difference Quotient** | $\\frac{f(a+h) - f(a)}{h}$ | $h \\neq 0$ |
| **Composition** | $(f \\circ g)(x) = f(g(x))$ | $x \\in \\text{Dom}(g)$ and $g(x) \\in \\text{Dom}(f)$ |
| **Quotient Function** | $(f/g)(x) = \\frac{f(x)}{g(x)}$ | $x \\in \\text{Dom}(f)\\cap\\text{Dom}(g)$ and $g(x) \\neq 0$ |
| **Even / Odd Symmetry** | Even: $f(-x) = f(x)$; Odd: $f(-x) = -f(x)$ | $y$-axis vs. origin symmetry |
| **Logarithm Inverse** | $y = \\log_a x \\iff a^y = x$ | $x > 0, a > 0, a \\neq 1$ |

## Common Mistakes to Avoid
1. **Cancelling a factor does NOT restore a domain value:** In $\\frac{x^2-4}{x-2}$, $x = 2$ is still excluded (hole).
2. **Confusing $(f\\circ g)(x)$ with $f(x)g(x)$:** Composition substitutes $g(x)$ into $f$, not multiplication.
3. **Assuming $f\\circ g = g\\circ f$:** Composition is generally not commutative.
4. **Using the wrong piecewise branch at a boundary:** Always check $\\le$ vs. $<$ before evaluating.`,
  },
  {
    id: 'csit-2079-mth117-u1-mcqs',
    programmeId: 'csit',
    curriculumProfileId: 'csit-2079-grading',
    semesterNumber: 1,
    courseId: 'csit-2079-mth117',
    unitId: 'csit-2079-mth117-u1',
    unitNumber: 1,
    resourceType: 'mcqs',
    title: 'Unit 1 — Practice MCQs with Answers & Explanations',
    summary:
      '12 multiple-choice questions covering function definitions, vertical line test, domain/range, linear models, trig/exp/log functions, and compositions.',
    status: 'published',
    author: 'NEB Notes Nepal Editorial Team',
    updatedAt: UPDATED_AT,
    content: '',
    questions: [
      {
        question: 'Which graphical test determines whether a curve in the $xy$-plane represents a function $y = f(x)$?',
        options: ['Horizontal Line Test', 'Vertical Line Test', 'First Derivative Test', 'Ratio Test'],
        correctIndex: 1,
        answer: 'A curve represents $y = f(x)$ iff every vertical line intersects it at most once (each $x$ has at most one $y$).',
      },
      {
        question: 'What is the domain of $f(x) = \\sqrt{25 - x^2}$?',
        options: ['[0, 5]', '(-5, 5)', '[-5, 5]', '(-∞, 5]'],
        correctIndex: 2,
        answer: '$25 - x^2 \\ge 0 \\implies x^2 \\le 25 \\implies -5 \\le x \\le 5$.',
      },
      {
        question: 'What is the range of $f(x) = \\sqrt{25 - x^2}$?',
        options: ['[-5, 5]', '[0, 5]', '(0, 5)', '[0, 25]'],
        correctIndex: 1,
        answer: 'The principal square root is non-negative and reaches its maximum $\\sqrt{25} = 5$ at $x = 0$.',
      },
      {
        question: 'For $f(x) = x^2 - 1$ and $g(x) = 2x + 1$, $(f \\circ g)(x)$ equals:',
        options: ['2x² - 1', '4x² + 4x', '4x² + 1', '2x² + 2x - 1'],
        correctIndex: 1,
        answer: '$(f\\circ g)(x) = (2x+1)^2 - 1 = 4x^2 + 4x + 1 - 1 = 4x^2 + 4x$.',
      },
      {
        question: 'Which of the following is NOT one of the four standard ways of representing a function?',
        options: ['Verbal', 'Numerical', 'Graphical', 'Exponential'],
        correctIndex: 3,
        answer: 'The four representations are Verbal, Numerical (table), Graphical, and Algebraic (formula).',
      },
      {
        question: 'For a linear model $T(h) = 20 - 10h$, the value $-10$ represents:',
        options: ['The initial temperature at h = 0', 'The rate of change of temperature per km', 'The x-intercept', 'The domain'],
        correctIndex: 1,
        answer: 'The slope $m = -10$ is the constant rate of change ($-10^\\circ\\text{C/km}$).',
      },
      {
        question: 'The period and range of $f(x) = \\sin x$ are:',
        options: ['Period π, Range [-1, 1]', 'Period 2π, Range [-1, 1]', 'Period 2π, Range (-∞, ∞)', 'Period π, Range [0, 1]'],
        correctIndex: 1,
        answer: '$\\sin x$ repeats every $2\\pi$ radians and takes values in $[-1, 1]$.',
      },
      {
        question: 'The domain of the logarithmic function $y = \\log_a x$ ($a > 0, a \\neq 1$) is:',
        options: ['(-∞, ∞)', '[0, ∞)', '(0, ∞)', 'ℝ \\ {0}'],
        correctIndex: 2,
        answer: 'Logarithms over $\\mathbb{R}$ are defined only for strictly positive arguments $x > 0$.',
      },
      {
        question: 'Which symmetry does an **even** function $f(-x) = f(x)$ have?',
        options: ['Symmetry about the x-axis', 'Symmetry about the y-axis', 'Symmetry about the origin', 'Symmetry about y = x'],
        correctIndex: 1,
        answer: 'Replacing $x$ with $-x$ leaves $y$ unchanged, which is reflection across the $y$-axis.',
      },
      {
        question: 'For $f(x) = \\frac{1}{x + 3}$ and $g(x) = \\frac{x}{x - 2}$, which values are excluded from $\\text{Dom}(f \\circ g)$?',
        options: ['x = -3 and x = 2', 'x = 2 and x = 3/2', 'x = -3 and x = -5/2', 'x = 2 only'],
        correctIndex: 1,
        answer: '$x \\neq 2$ (for $g$) and $g(x) \\neq -3 \\implies \\frac{x}{x-2} \\neq -3 \\implies x \\neq 3/2$.',
      },
      {
        question: 'If $f(x) = x^2$, the simplified difference quotient $\\frac{f(2 + h) - f(2)}{h}$ ($h \\neq 0$) is:',
        options: ['2 + h', '4 + h', '4 + h²', '2h'],
        correctIndex: 1,
        answer: '$\\frac{(2+h)^2 - 4}{h} = \\frac{4h + h^2}{h} = 4 + h$.',
      },
      {
        question: 'The horizontal asymptote of $f(x) = 2^x$ is:',
        options: ['x = 0', 'y = 0', 'y = 1', 'y = 2'],
        correctIndex: 1,
        answer: 'As $x \\to -\\infty$, $2^x \\to 0$, so $y = 0$ is the horizontal asymptote.',
      },
    ],
  },
];
