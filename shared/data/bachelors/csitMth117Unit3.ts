import { BachelorCourseResource } from '../../types/bachelors';

const UPDATED_AT = '2026-12-03T00:00:00.000Z';

export const MTH117_UNIT3_RESOURCES: BachelorCourseResource[] = [
  {
    id: 'csit-2079-mth117-u3-notes',
    programmeId: 'csit',
    curriculumProfileId: 'csit-2079-grading',
    semesterNumber: 1,
    courseId: 'csit-2079-mth117',
    unitId: 'csit-2079-mth117-u3',
    unitNumber: 3,
    resourceType: 'notes',
    title: 'Unit 3 — Derivatives: Complete Notes & Concepts',
    summary:
      'Comprehensive lecture notes for MTH117 Unit 3 covering tangents and velocity, rate of change, differentiation rules (including logarithmic differentiation), differentiability vs. continuity, Mean Value Theorem & Rolle’s Theorem, indeterminate forms, and L’Hospital’s Rule.',
    status: 'published',
    author: 'NEB Notes Nepal Editorial Team',
    updatedAt: UPDATED_AT,
    content: `## Unit Overview

**Course:** Mathematics-I (MTH117) — B.Sc. CSIT First Semester (3 Credit Hours, Theory)  
**Unit 3:** Derivatives (4 Lecture Hours)  
**Prescribed Topics:** Tangents and velocity, Rate of change, Review of derivative, Differentiability of a function, Mean value theorem, Indeterminate forms and L’Hospital rule.

### Learning Objectives
After studying this unit, you will be able to:
- Compute the slope of a tangent line and instantaneous velocity from first principles using the difference quotient limit.
- Interpret $f'(x)$ as an **instantaneous rate of change** with proper physical units.
- Apply standard differentiation rules (power, product, quotient, chain, trigonometric, exponential, logarithmic, and logarithmic differentiation).
- Determine where a function is **differentiable**, and explain why differentiability implies continuity while the converse fails.
- Verify the hypotheses and find $c \\in (a, b)$ for the **Mean Value Theorem** and **Rolle’s Theorem**.
- Identify all seven **indeterminate forms** and apply **L’Hospital’s Rule** safely.

---

## Section A & B — Tangents, Velocity, and Rate of Change

### 1. Secant Line to Tangent Line
The **secant line** through $P(a, f(a))$ and $Q(a + h, f(a + h))$ has slope $\\frac{f(a+h) - f(a)}{h}$ (average rate of change). Taking $h \\to 0$ gives the **tangent slope** (derivative at $a$):

$$f'(a) = \\lim_{h \\to 0} \\frac{f(a + h) - f(a)}{h}$$

The **equation of the tangent line** at $(a, f(a))$ is:

$$y - f(a) = f'(a)(x - a)$$

![Secant line approaching tangent line at P(1, 1) on y = x^2](/images/csit/mth117/u3-secant-tangent.svg)

### 2. Velocity and Acceleration
For an object moving along a line with position $s(t)$:
- **Average velocity** on $[t_1, t_2]$: $\\frac{s(t_2) - s(t_1)}{t_2 - t_1}$
- **Instantaneous velocity:** $v(t) = s'(t) = \\frac{ds}{dt}$
- **Speed:** $|v(t)|$ (always $\\ge 0$)
- **Acceleration:** $a(t) = v'(t) = s''(t)$

---

## Section C & D — Review of Differentiation Rules

| Rule / Function | Formula | Condition / Note |
|---|---|---|
| **Constant** | $\\frac{d}{dx}(c) = 0$ | $c$ constant |
| **Power Rule** | $\\frac{d}{dx}(x^n) = n x^{n-1}$ | Real $n$ |
| **Sum / Difference** | $(f \\pm g)' = f' \\pm g'$ | Linearity |
| **Product Rule** | $(fg)' = f'g + fg'$ | **Not** $f'g'$ |
| **Quotient Rule** | $\\left(\\frac{f}{g}\\right)' = \\frac{gf' - fg'}{g^2}$ | $g(x) \\neq 0$ |
| **Chain Rule** | $\\frac{d}{dx}[f(g(x))] = f'(g(x))\\,g'(x)$ | Composite functions |
| **Trigonometric** | $(\\sin x)' = \\cos x$, $(\\cos x)' = -\\sin x$, $(\\tan x)' = \\sec^2 x$ | Angles in **radians** |
| **Exponential** | $(e^x)' = e^x$, $(a^x)' = a^x \\ln a$ | $a > 0, a \\neq 1$ |
| **Logarithmic** | $(\\ln x)' = \\frac{1}{x}$, $(\\log_a x)' = \\frac{1}{x\\ln a}$ | $x > 0$ |
| **Logarithmic Diff.** | For $y = u(x)^{v(x)}$ ($u > 0$): $\\ln y = v\\ln u \\implies y' = y\\left[v'\\ln u + v\\frac{u'}{u}\\right]$ | E.g., $\\frac{d}{dx}(x^x) = x^x(\\ln x + 1)$ |

---

## Section E — Differentiability of a Function

A function $f$ is **differentiable at $x = a$** if $f'(a)$ exists—meaning the left-hand and right-hand derivatives both exist and are equal:

$$f'_-(a) = \\lim_{h \\to 0^-} \\frac{f(a+h) - f(a)}{h} = \\lim_{h \\to 0^+} \\frac{f(a+h) - f(a)}{h} = f'_+(a)$$

### Key Theorem: Differentiability Implies Continuity
- **If $f$ is differentiable at $a$, then $f$ is continuous at $a$.**
- **Converse is FALSE:** A continuous function need not be differentiable (e.g., $f(x) = |x|$ is continuous at $x = 0$ but has a sharp corner with $f'_-(0) = -1 \\neq 1 = f'_+(0)$).

Differentiability fails at: (1) **discontinuities**, (2) **sharp corners**, (3) **cusps**, and (4) **vertical tangents**.

![Three ways differentiability fails: sharp corner, cusp, vertical tangent](/images/csit/mth117/u3-differentiability-fail.svg)

---

## Section F — Mean Value Theorem (Lagrange) & Rolle’s Theorem

### Lagrange’s Mean Value Theorem (MVT)
If $f$ satisfies:
1. $f$ is **continuous** on the closed interval $[a, b]$, and
2. $f$ is **differentiable** on the open interval $(a, b)$,

then there exists at least one $c \\in (a, b)$ such that:

$$f'(c) = \\frac{f(b) - f(a)}{b - a}$$

**Geometric Meaning:** At some interior point $c \\in (a, b)$, the tangent line is **parallel** to the secant line connecting $(a, f(a))$ and $(b, f(b))$.

### Rolle’s Theorem (Special Case)
If $f$ is continuous on $[a, b]$, differentiable on $(a, b)$, and **$f(a) = f(b)$**, then there exists at least one $c \\in (a, b)$ such that **$f'(c) = 0$**.

---

## Section G & H — Indeterminate Forms and L’Hospital’s Rule

### The 7 Indeterminate Forms
$$\\frac{0}{0}, \\quad \\frac{\\infty}{\\infty}, \\quad 0 \\cdot \\infty, \\quad \\infty - \\infty, \\quad 0^0, \\quad 1^\\infty, \\quad \\infty^0$$

### L’Hospital’s Rule
Suppose $\\lim_{x\\to a} \\frac{f(x)}{g(x)}$ produces $\\frac{0}{0}$ or $\\frac{\\infty}{\\infty}$, where $f$ and $g$ are differentiable near $a$ with $g'(x) \\neq 0$ near $a$. If $\\lim_{x\\to a} \\frac{f'(x)}{g'(x)}$ exists (or is $\\pm\\infty$), then:

$$\\lim_{x \\to a} \\frac{f(x)}{g(x)} = \\lim_{x \\to a} \\frac{f'(x)}{g'(x)}$$

- **Important:** Differentiate numerator and denominator **separately** (do NOT use the Quotient Rule!).
- **Transform other forms first:**
  - $0 \\cdot \\infty$: rewrite $f\\cdot g = \\frac{f}{1/g}$ or $\\frac{g}{1/f}$.
  - $\\infty - \\infty$: combine into a single fraction or factor.
  - $0^0, 1^\\infty, \\infty^0$: let $L = \\lim f(x)^{g(x)}$, take $\\ln L = \\lim g(x)\\ln f(x)$, evaluate, then $L = e^{\\lim \\ln L}$.
- **Never** apply L’Hospital’s Rule to a non-indeterminate limit (e.g., $\\frac{1}{0}$ or $\\frac{2}{3}$).

---

## References
- James Stewart, *Calculus: Early Transcendentals*, 7th Edition, Cengage Learning.
- George B. Thomas Jr., *Thomas’ Calculus*, 12th Edition, Addison Wesley.`,
  },
  {
    id: 'csit-2079-mth117-u3-assignments',
    programmeId: 'csit',
    curriculumProfileId: 'csit-2079-grading',
    semesterNumber: 1,
    courseId: 'csit-2079-mth117',
    unitId: 'csit-2079-mth117-u3',
    unitNumber: 3,
    resourceType: 'assignments',
    title: 'Unit 3 — Assignment 3: Primary Questions & Line-by-Line Solutions',
    summary:
      'All 10 supplied primary questions from Assignment 3 (Derivatives) preserved in exact order with complete line-by-line working, subparts, verification, and static graphs.',
    status: 'published',
    author: 'NEB Notes Nepal Editorial Team',
    updatedAt: UPDATED_AT,
    content: '',
    questions: [
      {
        question: 'Evaluate $(1 + \\sin 4x)^{\\cot x}$ (as $x \\to 0$).',
        answer: `**Note:** In the supplied assignment text, this expression matches Assignment 2, Q5 and appears as the limit $\\lim_{x\\to 0}(1+\\sin 4x)^{\\cot x}$ *(if the original printed sheet asks for the derivative $\\frac{d}{dx}(1+\\sin 4x)^{\\cot x}$ instead, logarithmic differentiation applies)*. Below is the limit evaluation following the wording “Evaluate”.

**Step 1: Take natural logarithms ($1^\\infty$ form)**  
Let $L = \\lim_{x \\to 0} (1 + \\sin 4x)^{\\cot x}$:
$$\\ln L = \\lim_{x \\to 0} \\cot x \\cdot \\ln(1 + \\sin 4x) = \\lim_{x \\to 0} \\frac{\\ln(1 + \\sin 4x)}{\\tan x}$$

**Step 2: Apply L’Hospital’s Rule ($0/0$ form) or standard limits**  
Using standard limits:
$$\\ln L = \\lim_{x \\to 0} \\left[\\frac{\\ln(1 + \\sin 4x)}{\\sin 4x}\\right] \\cdot \\left[4\\cdot\\frac{\\sin 4x}{4x} \\cdot \\frac{x}{\\sin x} \\cdot \\cos x\\right] = 1 \\cdot 4 \\cdot 1 \\cdot 1 \\cdot 1 = 4$$
Therefore:
$$L = e^4$$

**Final Answer:** $e^4$ (for the limit as $x \\to 0$).`,
      },
      {
        question: 'Where is $f(x) = |x|$ differentiable? Discuss.',
        answer: `**Step 1: Write $|x|$ in piecewise form**
$$f(x) = \\begin{cases} -x, & x < 0 \\\\ x, & x \\ge 0 \\end{cases}$$

**Step 2: Check differentiability for $x < 0$ and $x > 0$**
- For $x < 0$: $f(x) = -x \\implies f'(x) = -1$ (exists for all $x < 0$).
- For $x > 0$: $f(x) = x \\implies f'(x) = 1$ (exists for all $x > 0$).

**Step 3: Check differentiability at $x = 0$ via one-sided derivatives**
$$f'_-(0) = \\lim_{h \\to 0^-} \\frac{|0 + h| - |0|}{h} = \\lim_{h \\to 0^-} \\frac{-h}{h} = -1$$
$$f'_+(0) = \\lim_{h \\to 0^+} \\frac{|0 + h| - |0|}{h} = \\lim_{h \\to 0^+} \\frac{h}{h} = 1$$

Since $f'_-(0) = -1 \\neq 1 = f'_+(0)$, $f'(0)$ does **not** exist (sharp corner at $(0, 0)$), even though $f$ is continuous at $x = 0$.

![A3 Q2 Graph of f(x) = |x| showing corner at (0, 0)](/images/csit/mth117/u3-a3q2-abs-corner.svg)

**Final Answer:** $f(x) = |x|$ is differentiable for all $x \\neq 0$, and **not differentiable** at $x = 0$ (continuous everywhere).`,
      },
      {
        question: 'A ball is thrown upward at $48\\text{ ft/s}$ from a cliff $432\\text{ ft}$ above the ground. Find:\n(a) Height after $t$ seconds\n(b) Time and height at maximum\n(c) Time when the ball hits the ground',
        answer: `**Given:** Initial height $s_0 = 432\\text{ ft}$, initial velocity $v_0 = 48\\text{ ft/s}$, gravitational acceleration $g = 32\\text{ ft/s}^2$ downward (taking upward as positive).

### (a) Height after $t$ seconds
$$s(t) = s_0 + v_0 t - \\frac{1}{2}gt^2 = 432 + 48t - 16t^2\\text{ feet}$$

### (b) Time and height at maximum
Differentiate $s(t)$ to find velocity:
$$v(t) = s'(t) = 48 - 32t$$
At maximum height, instantaneous velocity $v(t) = 0$:
$$48 - 32t = 0 \\implies t = \\frac{48}{32} = 1.5\\text{ s}$$
Substitute $t = 1.5$ into $s(t)$:
$$s(1.5) = 432 + 48(1.5) - 16(1.5)^2 = 432 + 72 - 36 = 468\\text{ ft}$$

### (c) Time when the ball hits the ground
Set $s(t) = 0$:
$$432 + 48t - 16t^2 = 0$$
Divide by $-16$:
$$t^2 - 3t - 27 = 0$$
Apply the quadratic formula:
$$t = \\frac{3 \\pm \\sqrt{(-3)^2 - 4(1)(-27)}}{2} = \\frac{3 \\pm \\sqrt{9 + 108}}{2} = \\frac{3 \\pm \\sqrt{117}}{2} = \\frac{3 \\pm 3\\sqrt{13}}{2}$$
Since $t > 0$:
$$t = \\frac{3 + 3\\sqrt{13}}{2} \\approx 6.9083\\text{ s}$$

![A3 Q3 Ball height s(t) = 432 + 48t - 16t^2](/images/csit/mth117/u3-a3q3-ball-height.svg)

**Final Answer:** (a) $s(t) = 432 + 48t - 16t^2\\text{ ft}$; (b) max height $468\\text{ ft}$ at $t = 1.5\\text{ s}$; (c) hits ground at $t = \\frac{3+3\\sqrt{13}}{2} \\approx 6.9083\\text{ s}$.`,
      },
      {
        question: 'State and geometrically interpret the Mean Value Theorem; verify it for $f(x) = 2x^2 - 3x + 1$ on $[0, 2]$.',
        answer: `**Statement:** If $f$ is continuous on $[a, b]$ and differentiable on $(a, b)$, then there exists at least one $c \\in (a, b)$ such that $f'(c) = \\frac{f(b) - f(a)}{b - a}$.  
**Geometric Interpretation:** There is at least one point $(c, f(c))$ with $a < c < b$ where the tangent line is parallel to the secant line through $(a, f(a))$ and $(b, f(b))$.

**Verification for $f(x) = 2x^2 - 3x + 1$ on $[0, 2]$:**
1. **Hypotheses:** $f$ is a polynomial, so it is continuous on $[0, 2]$ and differentiable on $(0, 2)$.
2. **Average slope:**
   $$f(0) = 1, \\quad f(2) = 2(4) - 3(2) + 1 = 3$$
   $$\\frac{f(2) - f(0)}{2 - 0} = \\frac{3 - 1}{2} = 1$$
3. **Solve $f'(c) = 1$:**
   $$f'(x) = 4x - 3 \\implies 4c - 3 = 1 \\implies 4c = 4 \\implies c = 1$$
Since $1 \\in (0, 2)$, the Mean Value Theorem is verified.

![A3 Q4 MVT for f(x) = 2x^2 - 3x + 1 on [0, 2]](/images/csit/mth117/u3-a3q4-mvt.svg)

**Final Answer:** MVT holds, with $c = 1 \\in (0, 2)$.`,
      },
      {
        question: 'Verify Rolle’s Theorem for $f(x) = x^3 - x^2 - 6x + 2$ on $[0, 3]$.',
        answer: `**Step 1: Check the three hypotheses of Rolle’s Theorem**
1. $f$ is a polynomial, so it is **continuous** on $[0, 3]$.
2. $f$ is **differentiable** on $(0, 3)$.
3. Endpoint values: $f(0) = 2$ and $f(3) = 27 - 9 - 18 + 2 = 2$, so **$f(0) = f(3)$**.

**Step 2: Solve $f'(c) = 0$**
$$f'(x) = 3x^2 - 2x - 6$$
$$3c^2 - 2c - 6 = 0 \\implies c = \\frac{2 \\pm \\sqrt{4 - 4(3)(-6)}}{6} = \\frac{2 \\pm \\sqrt{76}}{6} = \\frac{1 \\pm \\sqrt{19}}{3}$$
- $\\frac{1 - \\sqrt{19}}{3} < 0 \\notin (0, 3)$.
- $\\frac{1 + \\sqrt{19}}{3} \\approx 1.786 \\in (0, 3)$.

![A3 Q5 Rolle's Theorem on [0, 3]](/images/csit/mth117/u3-a3q5-rolle.svg)

**Final Answer:** Rolle’s Theorem is verified at $c = \\frac{1 + \\sqrt{19}}{3} \\approx 1.786 \\in (0, 3)$.`,
      },
      {
        question: 'Verify the Mean Value Theorem for $f(x) = x^3 - 3x + 3$ on $[-1, 2]$.',
        answer: `**Step 1: Hypotheses**  
$f$ is a polynomial, hence continuous on $[-1, 2]$ and differentiable on $(-1, 2)$.

**Step 2: Average slope**
$$f(-1) = (-1)^3 - 3(-1) + 3 = -1 + 3 + 3 = 5$$
$$f(2) = 2^3 - 3(2) + 3 = 8 - 6 + 3 = 5$$
$$\\frac{f(2) - f(-1)}{2 - (-1)} = \\frac{5 - 5}{3} = 0$$

**Step 3: Solve $f'(c) = 0$ in $(-1, 2)$**
$$f'(x) = 3x^2 - 3$$
$$3c^2 - 3 = 0 \\implies c^2 = 1 \\implies c = \\pm 1$$
Note that $c = -1$ is an **endpoint** and does not lie in the open interval $(-1, 2)$. Only $c = 1 \\in (-1, 2)$.

![A3 Q6 MVT for x^3 - 3x + 3 on [-1, 2]](/images/csit/mth117/u3-a3q6-mvt-cubic.svg)

**Final Answer:** MVT is verified at $c = 1$ only.`,
      },
      {
        question: 'Find the tangent to $y = x^2 + x + 1$ at $(0, 1)$.',
        answer: `**Step 1: Differentiate to find the slope function**
$$\\frac{dy}{dx} = 2x + 1$$

**Step 2: Evaluate slope at $x = 0$**
$$m = 2(0) + 1 = 1$$

**Step 3: Use point-slope form $y - y_1 = m(x - x_1)$ at $(0, 1)$**
$$y - 1 = 1(x - 0) \\implies y = x + 1$$

![A3 Q7 & Q8 Tangent lines](/images/csit/mth117/u3-a3q7-q8-tangents.svg)

**Final Answer:** Tangent line: $y = x + 1$.`,
      },
      {
        question: 'Find the tangent at $(1, 2)$ to $y = 2x^2$.',
        answer: `**Step 1: Differentiate**
$$\\frac{dy}{dx} = 4x$$

**Step 2: Evaluate slope at $x = 1$**
$$m = 4(1) = 4$$

**Step 3: Point-slope equation at $(1, 2)$**
$$y - 2 = 4(x - 1) \\implies y = 4x - 2$$

**Final Answer:** Tangent line: $y = 4x - 2$.`,
      },
      {
        question: 'Find the derivative of $x^x$ ($x > 0$).',
        answer: `**Concept:** Both base and exponent depend on $x$, so use **logarithmic differentiation**.

**Step 1: Take natural logarithm of $y = x^x$ ($x > 0$)**
$$\\ln y = \\ln(x^x) = x \\ln x$$

**Step 2: Differentiate both sides with respect to $x$**  
Apply the Chain Rule on the left and the Product Rule on the right:
$$\\frac{1}{y}\\frac{dy}{dx} = (1)\\ln x + x\\left(\\frac{1}{x}\\right) = \\ln x + 1$$

**Step 3: Solve for $\\frac{dy}{dx}$ and substitute $y = x^x$**
$$\\frac{dy}{dx} = y(\\ln x + 1) = x^x(\\ln x + 1)$$

**Final Answer:** $\\frac{dy}{dx} = x^x(\\ln x + 1)$ for $x > 0$.`,
      },
      {
        question: 'Evaluate $\\lim_{x \\to 0} \\frac{\\tan x - x}{x^3}$ using L’Hospital’s Rule.',
        answer: `**Note:** Assumes $x \\to 0$ with $x$ in radians.

**Step 1: Check indeterminate form**  
At $x = 0$: $\\tan(0) - 0 = 0$ and $0^3 = 0$, giving the $\\frac{0}{0}$ form.

**Step 2: Apply L’Hospital’s Rule once**
$$\\lim_{x \\to 0} \\frac{\\tan x - x}{x^3} = \\lim_{x \\to 0} \\frac{\\sec^2 x - 1}{3x^2}$$

**Step 3: Simplify using $\\sec^2 x - 1 = \\tan^2 x$**
$$= \\lim_{x \\to 0} \\frac{\\tan^2 x}{3x^2} = \\frac{1}{3} \\lim_{x \\to 0} \\left(\\frac{\\tan x}{x}\\right)^2$$
Since $\\lim_{x \\to 0} \\frac{\\tan x}{x} = 1$:
$$= \\frac{1}{3}(1)^2 = \\frac{1}{3}$$

*(Verification by repeated L’Hospital: differentiating $\\frac{\\sec^2 x - 1}{3x^2}$ twice also yields $\\frac{2}{6} = \\frac{1}{3}$.)*

**Final Answer:** $\\frac{1}{3}$.`,
      },
    ],
  },
  {
    id: 'csit-2079-mth117-u3-solved',
    programmeId: 'csit',
    curriculumProfileId: 'csit-2079-grading',
    semesterNumber: 1,
    courseId: 'csit-2079-mth117',
    unitId: 'csit-2079-mth117-u3',
    unitNumber: 3,
    resourceType: 'solved_questions',
    title: 'Unit 3 — Additional Examination & Practice Problems (Solved Line-by-Line)',
    summary:
      '10 additional solved problems covering derivative from first principles, product/quotient/chain rules, piecewise differentiability, Mean Value Theorem, and L’Hospital’s Rule on all indeterminate forms.',
    status: 'published',
    author: 'NEB Notes Nepal Editorial Team',
    updatedAt: UPDATED_AT,
    content: '',
    questions: [
      {
        question: 'Find the derivative of $f(x) = \\sqrt{x}$ ($x > 0$) directly from the first-principle definition.',
        answer: `$$f'(x) = \\lim_{h \\to 0} \\frac{\\sqrt{x + h} - \\sqrt{x}}{h}$$
Multiply numerator and denominator by $\\sqrt{x + h} + \\sqrt{x}$:
$$= \\lim_{h \\to 0} \\frac{(x + h) - x}{h(\\sqrt{x + h} + \\sqrt{x})} = \\lim_{h \\to 0} \\frac{1}{\\sqrt{x + h} + \\sqrt{x}} = \\frac{1}{2\\sqrt{x}}$$`,
      },
      {
        question: 'Differentiate $y = \\frac{x e^x}{x^2 + 1}$ using the Product and Quotient Rules.',
        answer: `Let $u = x e^x \\implies u' = e^x + x e^x = (x + 1)e^x$, and $v = x^2 + 1 \\implies v' = 2x$.
$$\\frac{dy}{dx} = \\frac{(x^2 + 1)(x + 1)e^x - x e^x(2x)}{(x^2 + 1)^2} = \\frac{e^x(x^3 + x^2 + x + 1 - 2x^2)}{(x^2 + 1)^2} = \\frac{e^x(x^3 - x^2 + x + 1)}{(x^2 + 1)^2}$$`,
      },
      {
        question: 'Differentiate $y = \\ln(\\sin(3x^2 + 1))$ using the Chain Rule.',
        answer: `$$\\frac{dy}{dx} = \\frac{1}{\\sin(3x^2 + 1)} \\cdot \\cos(3x^2 + 1) \\cdot (6x) = 6x\\cot(3x^2 + 1)$$`,
      },
      {
        question: 'Determine whether $f(x) = \\begin{cases} x^2, & x \\le 1 \\\\ 2x - 1, & x > 1 \\end{cases}$ is differentiable at $x = 1$.',
        answer: `1. **Continuity:** $f(1) = 1$, LHL $= 1^2 = 1$, RHL $= 2(1) - 1 = 1 \\implies$ continuous at $x = 1$.
2. **One-sided derivatives:**
   - $f'_-(1) = \\left.\\frac{d}{dx}(x^2)\\right|_{x=1} = 2(1) = 2$.
   - $f'_+(1) = \\left.\\frac{d}{dx}(2x - 1)\\right|_{x=1} = 2$.
Since $f'_-(1) = f'_+(1) = 2$, $f$ **is differentiable** at $x = 1$ with $f'(1) = 2$.`,
      },
      {
        question: 'Evaluate $\\lim_{x \\to \\infty} \\frac{x^2}{e^x}$ using L’Hospital’s Rule.',
        answer: `Form $\\frac{\\infty}{\\infty}$. Apply L’Hospital’s Rule twice:
$$\\lim_{x \\to \\infty} \\frac{x^2}{e^x} = \\lim_{x \\to \\infty} \\frac{2x}{e^x} = \\lim_{x \\to \\infty} \\frac{2}{e^x} = 0$$`,
      },
      {
        question: 'Evaluate $\\lim_{x \\to 0^+} x \\ln x$ ($0 \\cdot (-\\infty)$ indeterminate form).',
        answer: `Rewrite as a quotient $\\frac{\\ln x}{1/x}$ ($-\\infty/\\infty$ form), then apply L’Hospital’s Rule:
$$\\lim_{x \\to 0^+} \\frac{\\ln x}{x^{-1}} = \\lim_{x \\to 0^+} \\frac{1/x}{-x^{-2}} = \\lim_{x \\to 0^+} (-x) = 0$$`,
      },
      {
        question: 'Evaluate $\\lim_{x \\to 0^+} x^x$ ($0^0$ indeterminate form).',
        answer: `Let $L = \\lim_{x \\to 0^+} x^x$. Then $\\ln L = \\lim_{x \\to 0^+} x\\ln x = 0$ (from previous problem).  
Hence $L = e^0 = 1$.`,
      },
      {
        question: 'Evaluate $\\lim_{x \\to 0} \\left(\\frac{1}{\\sin x} - \\frac{1}{x}\\right)$ ($\\infty - \\infty$ indeterminate form).',
        answer: `Combine into a single fraction ($0/0$ form):
$$\\lim_{x \\to 0} \\frac{x - \\sin x}{x\\sin x} \\stackrel{\\text{L'H}}{=} \\lim_{x \\to 0} \\frac{1 - \\cos x}{\\sin x + x\\cos x} \\stackrel{\\text{L'H}}{=} \\lim_{x \\to 0} \\frac{\\sin x}{2\\cos x - x\\sin x} = \\frac{0}{2} = 0$$`,
      },
      {
        question: 'Find the instantaneous rate of change of the area $A = \\pi r^2$ of a circle with respect to its radius $r$ when $r = 5\\text{ cm}$.',
        answer: `$$\\frac{dA}{dr} = 2\\pi r$$
At $r = 5\\text{ cm}$: $\\left.\\frac{dA}{dr}\\right|_{r=5} = 2\\pi(5) = 10\\pi\\text{ cm}^2/\\text{cm}$.`,
      },
      {
        question: 'Why does the Mean Value Theorem NOT apply to $f(x) = |x|$ on $[-1, 1]$?',
        answer: `Although $f(x) = |x|$ is continuous on $[-1, 1]$, it is **not differentiable** at $x = 0 \\in (-1, 1)$ because $f'_-(0) = -1 \\neq 1 = f'_+(0)$. Note that $\\frac{f(1)-f(-1)}{1-(-1)} = 0$, yet $f'(c)$ is never $0$ on $(-1, 1)$.`,
      },
    ],
  },
  {
    id: 'csit-2079-mth117-u3-important',
    programmeId: 'csit',
    curriculumProfileId: 'csit-2079-grading',
    semesterNumber: 1,
    courseId: 'csit-2079-mth117',
    unitId: 'csit-2079-mth117-u3',
    unitNumber: 3,
    resourceType: 'important_questions',
    title: 'Unit 3 — Formula Sheet, Common Mistakes & Quick Revision',
    summary:
      'Quick-reference differentiation rules, Mean Value Theorem & Rolle’s Theorem conditions, indeterminate forms, and L’Hospital’s Rule checklist.',
    status: 'published',
    author: 'NEB Notes Nepal Editorial Team',
    updatedAt: UPDATED_AT,
    content: `## Unit 3 Formula Sheet

| Concept | Formula | Condition |
|---|---|---|
| **First Principle** | $f'(x) = \\lim_{h\\to 0} \\frac{f(x+h)-f(x)}{h}$ | Limit must exist |
| **Tangent Line** | $y - f(a) = f'(a)(x - a)$ | $f'(a)$ exists |
| **Product / Quotient** | $(fg)' = f'g + fg'$, $\\left(\\frac{f}{g}\\right)' = \\frac{gf' - fg'}{g^2}$ | $g(x) \\neq 0$ |
| **Chain Rule** | $[f(g(x))]' = f'(g(x))g'(x)$ | $g$ diff. at $x$, $f$ diff. at $g(x)$ |
| **Mean Value Theorem** | $f'(c) = \\frac{f(b) - f(a)}{b - a}$ for some $c \\in (a, b)$ | Continuous $[a,b]$, diff. $(a,b)$ |
| **Rolle’s Theorem** | $f'(c) = 0$ for some $c \\in (a, b)$ | MVT + $f(a) = f(b)$ |
| **L’Hospital’s Rule** | $\\lim \\frac{f(x)}{g(x)} = \\lim \\frac{f'(x)}{g'(x)}$ | Only for $0/0$ or $\\infty/\\infty$ |

## Common Mistakes to Avoid
1. **Using the Quotient Rule in L’Hospital’s Rule:** Differentiate numerator and denominator *separately*.
2. **Applying L’Hospital’s Rule to non-indeterminate forms** (like $\\frac{1}{0}$) or directly to $0\\cdot\\infty, \\infty-\\infty, 1^\\infty$ without rewriting.
3. **Choosing an endpoint as $c$ in MVT / Rolle’s Theorem:** $c$ must lie strictly inside the open interval $(a, b)$.
4. **Assuming continuity implies differentiability:** $|x|$ is continuous at $0$ but not differentiable at $0$.`,
  },
  {
    id: 'csit-2079-mth117-u3-mcqs',
    programmeId: 'csit',
    curriculumProfileId: 'csit-2079-grading',
    semesterNumber: 1,
    courseId: 'csit-2079-mth117',
    unitId: 'csit-2079-mth117-u3',
    unitNumber: 3,
    resourceType: 'mcqs',
    title: 'Unit 3 — Practice MCQs with Answers & Explanations',
    summary:
      '12 multiple-choice questions covering tangent lines, velocity, differentiation rules, differentiability, MVT/Rolle’s Theorem, and L’Hospital’s Rule.',
    status: 'published',
    author: 'NEB Notes Nepal Editorial Team',
    updatedAt: UPDATED_AT,
    content: '',
    questions: [
      {
        question: 'The derivative $f\'(a)$ geometrically represents:',
        options: [
          'The y-intercept of f',
          'The slope of the tangent line to y = f(x) at x = a',
          'The area under f from 0 to a',
          'The average value of f',
        ],
        correctIndex: 1,
        answer: '$f\'(a) = \\lim_{h\\to 0}\\frac{f(a+h)-f(a)}{h}$ is the slope of the tangent line at $(a, f(a))$.',
      },
      {
        question: 'Which statement about differentiability and continuity at $x = a$ is true?',
        options: [
          'Continuity implies differentiability',
          'Differentiability implies continuity',
          'Neither implies the other',
          'A corner is always differentiable',
        ],
        correctIndex: 1,
        answer: 'Every differentiable function at $a$ is continuous at $a$, though continuous functions like $|x|$ need not be differentiable.',
      },
      {
        question: 'For $f(x) = |x|$ at $x = 0$, the left-hand and right-hand derivatives are:',
        options: ['Both 0', 'Both 1', 'f\'₋(0) = -1 and f\'₊(0) = 1', 'f\'₋(0) = 1 and f\'₊(0) = -1'],
        correctIndex: 2,
        answer: 'For $x < 0$, $f\'(x) = -1$; for $x > 0$, $f\'(x) = 1$. Since they differ, $f\'(0)$ does not exist.',
      },
      {
        question: 'What is the equation of the tangent line to $y = 2x^2$ at $(1, 2)$?',
        options: ['y = 2x', 'y = 4x - 2', 'y = 4x + 2', 'y = x + 1'],
        correctIndex: 1,
        answer: '$y\' = 4x \\implies m = 4$, so $y - 2 = 4(x - 1) \\implies y = 4x - 2$.',
      },
      {
        question: 'The derivative of $y = x^x$ ($x > 0$) is:',
        options: ['x · xˣ⁻¹', 'xˣ ln x', 'xˣ(ln x + 1)', 'eˣ(ln x + 1)'],
        correctIndex: 2,
        answer: 'Using logarithmic differentiation: $\\ln y = x\\ln x \\implies y\'/y = \\ln x + 1 \\implies y\' = x^x(\\ln x + 1)$.',
      },
      {
        question: 'For $f(x) = 2x^2 - 3x + 1$ on $[0, 2]$, the value of $c \\in (0, 2)$ guaranteed by the Mean Value Theorem is:',
        options: ['c = 0', 'c = 1', 'c = 2', 'c = 1/2'],
        correctIndex: 1,
        answer: '$\\frac{f(2)-f(0)}{2-0} = \\frac{3-1}{2} = 1$, and $f\'(c) = 4c - 3 = 1 \\implies c = 1$.',
      },
      {
        question: 'In Rolle’s Theorem on $[a, b]$, in addition to continuity on $[a, b]$ and differentiability on $(a, b)$, we require:',
        options: ['f(a) = 0', 'f\'(a) = f\'(b)', 'f(a) = f(b)', 'f(b) > f(a)'],
        correctIndex: 2,
        answer: 'Rolle’s Theorem requires $f(a) = f(b)$ so that the average slope is $0$, guaranteeing $f\'(c) = 0$.',
      },
      {
        question: 'Which of the following is NOT an indeterminate form?',
        options: ['0 / 0', '∞ / ∞', '1^∞', '0 / ∞'],
        correctIndex: 3,
        answer: '$0/\\infty = 0$ is determinate; the seven indeterminate forms are $0/0, \\infty/\\infty, 0\\cdot\\infty, \\infty-\\infty, 0^0, 1^\\infty, \\infty^0$.',
      },
      {
        question: 'The value of $\\lim_{x \\to 0} \\frac{\\tan x - x}{x^3}$ is:',
        options: ['0', '1', '1/3', '1/2'],
        correctIndex: 2,
        answer: 'L’Hospital’s Rule gives $\\lim_{x\\to 0}\\frac{\\sec^2 x - 1}{3x^2} = \\frac{1}{3}\\lim_{x\\to 0}(\\frac{\\tan x}{x})^2 = \\frac{1}{3}$.',
      },
      {
        question: 'If a ball’s height is $s(t) = 432 + 48t - 16t^2\\text{ ft}$, at what time does it reach maximum height?',
        options: ['t = 1.0 s', 't = 1.5 s', 't = 2.0 s', 't = 3.0 s'],
        correctIndex: 1,
        answer: '$v(t) = s\'(t) = 48 - 32t = 0 \\implies t = 1.5\\text{ s}$.',
      },
      {
        question: 'For $f(x) = x^3 - 3x + 3$ on $[-1, 2]$, solving $f\'(c) = 0$ gives $c = \\pm 1$. Which value satisfies the MVT?',
        options: ['c = -1 only', 'c = 1 only', 'Both c = -1 and c = 1', 'Neither'],
        correctIndex: 1,
        answer: 'MVT requires $c$ in the **open** interval $(-1, 2)$, so endpoint $c = -1$ is excluded and only $c = 1$ qualifies.',
      },
      {
        question: 'When applying L’Hospital’s Rule to $\\lim_{x\\to a} \\frac{f(x)}{g(x)}$ ($0/0$ form), you:',
        options: [
          'Apply the Quotient Rule to f(x)/g(x)',
          'Differentiate f(x) and g(x) separately',
          'Integrate f(x) and g(x)',
          'Set g\'(x) = 0',
        ],
        correctIndex: 1,
        answer: 'L’Hospital’s Rule replaces $\\frac{f(x)}{g(x)}$ with $\\frac{f\'(x)}{g\'(x)}$ by differentiating numerator and denominator separately.',
      },
    ],
  },
];
