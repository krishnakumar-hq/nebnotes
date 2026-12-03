import { BachelorCourseResource } from '../../types/bachelors';

const UPDATED_AT = '2026-12-03T00:00:00.000Z';

export const MTH117_UNIT5_RESOURCES: BachelorCourseResource[] = [
  {
    id: 'csit-2079-mth117-u5-notes',
    programmeId: 'csit',
    curriculumProfileId: 'csit-2079-grading',
    semesterNumber: 1,
    courseId: 'csit-2079-mth117',
    unitId: 'csit-2079-mth117-u5',
    unitNumber: 5,
    resourceType: 'notes',
    title: 'Unit 5 — Antiderivatives: Complete Notes & Concepts',
    summary:
      'Comprehensive lecture notes for MTH117 Unit 5 covering antiderivatives, basic integration formulas, rectilinear motion, net change theorem, definite integrals, Riemann sums, Fundamental Theorem of Calculus (Parts 1 and 2), and improper integrals (Types 1 and 2).',
    status: 'published',
    author: 'NEB Notes Nepal Editorial Team',
    updatedAt: UPDATED_AT,
    content: `## Unit Overview

**Course:** Mathematics-I (MTH117) — B.Sc. CSIT First Semester (3 Credit Hours, Theory)  
**Unit 5:** Antiderivatives (5 Lecture Hours)  
**Prescribed Topics:** Review of antiderivatives, Rectilinear motion, Indefinite integrals and Net change, Definite integral, The Fundamental theorem of calculus, Improper integrals.

### Learning Objectives
After studying this unit, you will be able to:
- Define an antiderivative and explain why every indefinite integral includes an arbitrary constant $C$.
- Apply basic integration formulas and verify results by differentiation.
- Recover velocity and position from acceleration using initial conditions, and distinguish **displacement** from **total distance travelled**.
- Interpret a definite integral as signed area and as the limit of Riemann sums (left, right, and midpoint).
- Apply both parts of the **Fundamental Theorem of Calculus** and the **Net Change Theorem**.
- Classify and evaluate **improper integrals** (Type 1: infinite intervals; Type 2: unbounded integrands) using proper limit notation.

---

## Section A — Introduction to Antiderivatives

A function $F$ is called an **antiderivative** of $f$ on an interval $I$ if:

$$F'(x) = f(x) \\quad \\text{for all } x \\in I$$

Because the derivative of any constant $C$ is zero, if $F(x)$ is one antiderivative of $f(x)$, then **$F(x) + C$** represents the **entire family of antiderivatives** of $f(x)$.

$$\int f(x)\\,dx = F(x) + C$$

Here $\\int$ is the **integral sign**, $f(x)$ is the **integrand**, $dx$ indicates the **variable of integration**, and $C$ is the **constant of integration**.

![Family of antiderivatives F(x) = x^2 + C for C = -2, 0, 2](/images/csit/mth117/u5-antiderivative-family.svg)

---

## Section B — Basic Integration Formulas

| Function $f(x)$ | Indefinite Integral $\\int f(x)\\,dx$ | Condition / Verification |
|---|---|---|
| $k$ (constant) | $kx + C$ | $\\frac{d}{dx}(kx + C) = k$ |
| $x^n$ | $\\frac{x^{n+1}}{n+1} + C$ | $n \\neq -1$ |
| $\\frac{1}{x}$ | $\\ln|x| + C$ | $x \\neq 0$ |
| $e^x$ | $e^x + C$ | $\\frac{d}{dx}(e^x) = e^x$ |
| $a^x$ | $\\frac{a^x}{\\ln a} + C$ | $a > 0, a \\neq 1$ |
| $\\sin x$ | $-\\cos x + C$ | $\\frac{d}{dx}(-\\cos x) = \\sin x$ |
| $\\cos x$ | $\\sin x + C$ | $\\frac{d}{dx}(\\sin x) = \\cos x$ |
| $\\sec^2 x$ | $\\tan x + C$ | $\\frac{d}{dx}(\\tan x) = \\sec^2 x$ |
| $\\csc^2 x$ | $-\\cot x + C$ | $\\frac{d}{dx}(-\\cot x) = \\csc^2 x$ |
| $\\sec x \\tan x$ | $\\sec x + C$ | $\\frac{d}{dx}(\\sec x) = \\sec x\\tan x$ |
| $\\frac{1}{1+x^2}$ | $\\tan^{-1} x + C$ | $\\frac{d}{dx}(\\tan^{-1} x) = \\frac{1}{1+x^2}$ |
| $\\frac{1}{\\sqrt{1-x^2}}$ | $\\sin^{-1} x + C$ | $|x| < 1$ |

> **Indefinite vs. Definite Integral:** $\\int f(x)\\,dx$ is a **family of functions** (always include $+C$). $\\int_a^b f(x)\\,dx$ is a **number** (never add $+C$ to the final numerical value).

---

## Section C — Rectilinear Motion

Rectilinear motion describes a particle moving along a straight line with position $s(t)$, velocity $v(t)$, and acceleration $a(t)$:

$$v(t) = \\frac{ds}{dt}, \\qquad a(t) = \\frac{dv}{dt} = \\frac{d^2 s}{dt^2}$$

Reversing differentiation by integration:

$$v(t) = \\int a(t)\\,dt, \\qquad s(t) = \\int v(t)\\,dt$$

Initial conditions such as $v(0) = v_0$ and $s(0) = s_0$ determine the constants of integration.

### Displacement vs. Total Distance Travelled
| Quantity | Formula on $[t_1, t_2]$ | Meaning |
|---|---|---|
| **Displacement** | $\\int_{t_1}^{t_2} v(t)\\,dt = s(t_2) - s(t_1)$ | **Net** change in position (signed) |
| **Total Distance** | $\\int_{t_1}^{t_2} |v(t)|\\,dt$ | **Total** path length; split at every $t$ where $v(t) = 0$ and changes sign |

---

## Section D — Indefinite Integrals and Net Change

### Net Change Theorem
The integral of a rate of change $F'(x)$ over $[a, b]$ equals the **net change** in $F(x)$:

$$\\int_a^b F'(x)\\,dx = F(b) - F(a)$$

![Signed area and Net Change: positive and negative regions](/images/csit/mth117/u5-signed-area-ftc.svg)

---

## Section E — Definite Integrals & Riemann Sums

Divide $[a, b]$ into $n$ equal subintervals of width $\\Delta x = \\frac{b - a}{n}$ with grid points $x_i = a + i\\Delta x$. Choosing a sample point $x_i^*$ in each $[x_{i-1}, x_i]$ forms a **Riemann sum**:

$$R_n = \\sum_{i=1}^n f(x_i^*)\\,\\Delta x$$

- **Left Riemann sum:** $x_i^* = x_{i-1}$
- **Right Riemann sum:** $x_i^* = x_i$
- **Midpoint Riemann sum:** $x_i^* = \\frac{x_{i-1} + x_i}{2}$

![Midpoint Riemann sum rectangles approximating area under a curve](/images/csit/mth117/u5-riemann-sums.svg)

Taking the limit as $n \\to \\infty$ defines the **definite integral**:

$$\\int_a^b f(x)\\,dx = \\lim_{n \\to \\infty} \\sum_{i=1}^n f(x_i^*)\\,\\Delta x$$

### Key Properties of Definite Integrals
1. $\\int_a^a f(x)\\,dx = 0$
2. $\\int_b^a f(x)\\,dx = -\\int_a^b f(x)\\,dx$
3. $\\int_a^b [c\\,f(x) \\pm g(x)]\\,dx = c\\int_a^b f(x)\\,dx \\pm \\int_a^b g(x)\\,dx$
4. **Additivity:** $\\int_a^c f(x)\\,dx + \\int_c^b f(x)\\,dx = \\int_a^b f(x)\\,dx$

---

## Section F — Fundamental Theorem of Calculus (FTC)

- **FTC Part 1:** If $f$ is continuous on $[a, b]$, then $g(x) = \\int_a^x f(t)\\,dt$ is differentiable on $(a, b)$ and:
  $$g'(x) = \\frac{d}{dx}\\int_a^x f(t)\\,dt = f(x)$$
- **FTC Part 2 (Evaluation Theorem):** If $f$ is continuous on $[a, b]$ and $F$ is any antiderivative of $f$ ($F' = f$), then:
  $$\\int_a^b f(x)\\,dx = \\Big[F(x)\\Big]_a^b = F(b) - F(a)$$

---

## Section G — Improper Integrals

An integral is **improper** if either an integration limit is infinite or the integrand becomes unbounded on the interval. **Never** evaluate an improper integral without replacing the problematic endpoint/point by a limit.

### Type 1: Infinite Intervals
$$\\int_a^\\infty f(x)\\,dx = \\lim_{b \\to \\infty} \\int_a^b f(x)\\,dx, \\qquad \\int_{-\\infty}^b f(x)\\,dx = \\lim_{a \\to -\\infty} \\int_a^b f(x)\\,dx$$

### Type 2: Discontinuous / Unbounded Integrands
- Unbounded at $a$: $\\int_a^b f(x)\\,dx = \\lim_{\\varepsilon \\to 0^+} \\int_{a+\\varepsilon}^b f(x)\\,dx$
- Unbounded at $b$: $\\int_a^b f(x)\\,dx = \\lim_{\\varepsilon \\to 0^+} \\int_a^{b-\\varepsilon} f(x)\\,dx$
- Unbounded at interior $c \\in (a, b)$: split at $c$ into $\\int_a^c f(x)\\,dx + \\int_c^b f(x)\\,dx$; both must converge.

### $p$-Integral Reference Test
- $\\int_1^\\infty \\frac{1}{x^p}\\,dx$ **converges** if $p > 1$ and **diverges** if $p \\le 1$.
- $\\int_0^1 \\frac{1}{x^p}\\,dx$ **converges** if $p < 1$ and **diverges** if $p \\ge 1$.

![Comparison of divergent 1/x and convergent 1/x^2 on [1, infinity)](/images/csit/mth117/u5-a5q6-q7-p-integrals.svg)

---

## References
- James Stewart, *Calculus: Early Transcendentals*, 7th Edition, Cengage Learning.
- George B. Thomas Jr., *Thomas’ Calculus*, 12th Edition, Addison Wesley.`,
  },
  {
    id: 'csit-2079-mth117-u5-assignments',
    programmeId: 'csit',
    curriculumProfileId: 'csit-2079-grading',
    semesterNumber: 1,
    courseId: 'csit-2079-mth117',
    unitId: 'csit-2079-mth117-u5',
    unitNumber: 5,
    resourceType: 'assignments',
    title: 'Unit 5 — Assignment 5 (Unit 5 Questions): Primary Questions & Solutions',
    summary:
      'All 9 Unit 5 primary questions from Assignment 5 (Q3, Q4, Q5, Q6, Q7, Q9, Q10, Q11, Q12) preserved in exact order with complete line-by-line working, limit evaluations, verification, and static graphs.',
    status: 'published',
    author: 'NEB Notes Nepal Editorial Team',
    updatedAt: UPDATED_AT,
    content: 'Complete worked solutions and practice questions for Unit 5 (Antiderivatives).',
    questions: [
      {
        question: '(Assignment 5, Q3) Evaluate $\\int_0^1 \\ln x\\,dx$.',
        answer: `**Given:** $\\int_0^1 \\ln x\\,dx$.  
**Observation:** As $x \\to 0^+$, $\\ln x \\to -\\infty$. Thus the integrand is unbounded at the lower limit $x = 0$, making this a **Type 2 improper integral**.

**Step 1: Rewrite as a right-hand limit**
$$I = \\lim_{\\varepsilon \\to 0^+} \\int_\\varepsilon^1 \\ln x\\,dx$$

**Step 2: Find an antiderivative of $\\ln x$ using integration by parts**  
Let $u = \\ln x$ and $dv = dx$. Then $du = \\frac{1}{x}\\,dx$ and $v = x$:
$$\\int \\ln x\\,dx = x\\ln x - \\int x \\cdot \\frac{1}{x}\\,dx = x\\ln x - \\int 1\\,dx = x\\ln x - x + C$$

**Step 3: Evaluate the definite integral from $\\varepsilon$ to $1$**
$$I = \\lim_{\\varepsilon \\to 0^+} \\Big[x\\ln x - x\\Big]_\\varepsilon^1$$
$$I = \\lim_{\\varepsilon \\to 0^+} \\Big[(1\\ln 1 - 1) - (\\varepsilon\\ln\\varepsilon - \\varepsilon)\\Big]$$
Since $\\ln 1 = 0$:
$$I = \\lim_{\\varepsilon \\to 0^+} \\Big[-1 - \\varepsilon\\ln\\varepsilon + \\varepsilon\\Big]$$

**Step 4: Evaluate $\\lim_{\\varepsilon \\to 0^+} \\varepsilon \\ln \\varepsilon$ using L’Hôpital’s Rule**  
$$\\lim_{\\varepsilon \\to 0^+} \\varepsilon\\ln\\varepsilon = \\lim_{\\varepsilon \\to 0^+} \\frac{\\ln\\varepsilon}{1/\\varepsilon} = \\lim_{\\varepsilon \\to 0^+} \\frac{1/\\varepsilon}{-1/\\varepsilon^2} = \\lim_{\\varepsilon \\to 0^+} (-\\varepsilon) = 0$$
Therefore:
$$I = -1 - 0 + 0 = -1$$

![A5 Q3 Improper integral of ln x on (0, 1]](/images/csit/mth117/u5-a5q3-improper-lnx.svg)

**Final Answer:** $\\int_0^1 \\ln x\\,dx = -1$ (convergent).`,
      },
      {
        question: '(Assignment 5, Q4) Evaluate $\\int_0^3 \\frac{x^3}{1 + x^2}\\,dx$.',
        answer: `**Given:** $\\int_0^3 \\frac{x^3}{1 + x^2}\\,dx$ *(fraction and limits reconstructed from copied assignment layout)*.

**Step 1: Rewrite the improper rational integrand by algebraic division**
$$\\frac{x^3}{1 + x^2} = \\frac{x(x^2 + 1) - x}{1 + x^2} = x - \\frac{x}{1 + x^2}$$

**Step 2: Split the integral**
$$I = \\int_0^3 x\\,dx - \\int_0^3 \\frac{x}{1 + x^2}\\,dx$$

**Step 3: Integrate each term**  
For the first term: $\\int x\\,dx = \\frac{x^2}{2}$.  
For the second term, let $u = 1 + x^2 \\implies du = 2x\\,dx \\implies x\\,dx = \\frac{1}{2}du$:
$$\\int \\frac{x}{1 + x^2}\\,dx = \\frac{1}{2}\\int \\frac{1}{u}\\,du = \\frac{1}{2}\\ln(1 + x^2)$$

**Step 4: Apply limits $0$ to $3$**
$$I = \\left[\\frac{x^2}{2} - \\frac{1}{2}\\ln(1 + x^2)\\right]_0^3$$
$$I = \\left(\\frac{3^2}{2} - \\frac{1}{2}\\ln(1 + 3^2)\\right) - \\left(\\frac{0^2}{2} - \\frac{1}{2}\\ln(1 + 0^2)\\right)$$
$$I = \\left(\\frac{9}{2} - \\frac{1}{2}\\ln 10\\right) - (0 - 0) = \\frac{9 - \\ln 10}{2} \\approx 3.34870745$$

![A5 Q4 Definite integral of x^3 / (1 + x^2) on [0, 3]](/images/csit/mth117/u5-a5q4-definite-integral.svg)

**Final Answer:** $\\frac{9 - \\ln 10}{2} \\approx 3.34870745$.`,
      },
      {
        question: '(Assignment 5, Q5) A particle has velocity $v(t) = t^2 - t - 6\\text{ m/s}$. Find displacement and distance during the time period.',
        answer: `**Note on Missing Condition:** The start and end times were omitted from the copied question. Below is the exact general solution on $[a, b]$ ($0 \\le a < b$), followed by a clearly marked conditional example on $[0, 4]$.

**Step 1: Factor velocity and find an antiderivative**
$$v(t) = t^2 - t - 6 = (t - 3)(t + 2)$$
An antiderivative of $v(t)$ is:
$$F(t) = \\int (t^2 - t - 6)\\,dt = \\frac{t^3}{3} - \\frac{t^2}{2} - 6t$$

**Step 2: General Displacement over $[a, b]$**
$$\\text{Displacement} = \\int_a^b v(t)\\,dt = F(b) - F(a) = \\left(\\frac{b^3}{3} - \\frac{b^2}{2} - 6b\\right) - \\left(\\frac{a^3}{3} - \\frac{a^2}{2} - 6a\\right)$$

**Step 3: General Distance Travelled over $[a, b]$**  
For $t \\ge 0$, $v(t) < 0$ on $[0, 3)$ and $v(t) > 0$ on $(3, \\infty)$. The particle changes direction at $t = 3\\text{ s}$.

| Time Interval | Distance Travelled $\\int_a^b |v(t)|\\,dt$ |
|---|---|
| $0 \\le a < b \\le 3$ | $F(a) - F(b)$ |
| $3 \\le a < b$ | $F(b) - F(a)$ |
| $0 \\le a < 3 < b$ | $[F(a) - F(3)] + [F(b) - F(3)]$ |

**Conditional Illustrative Example (if $[a, b] = [0, 4]$):**  
$F(0) = 0$, $F(3) = 9 - \\frac{9}{2} - 18 = -\\frac{27}{2}$, $F(4) = \\frac{64}{3} - 8 - 24 = -\\frac{32}{3}$.
- **Displacement:** $F(4) - F(0) = -\\frac{32}{3}\\text{ m}$.
- **Distance:** $[F(0) - F(3)] + [F(4) - F(3)] = \\frac{27}{2} + \\left(-\\frac{32}{3} + \\frac{27}{2}\\right) = \\frac{27}{2} + \\frac{17}{6} = \\frac{49}{3}\\text{ m}$.

![A5 Q5 Velocity v(t) = t^2 - t - 6 on illustrative interval [0, 4]](/images/csit/mth117/u5-a5q5-rectilinear-motion.svg)

**Final Answer:** Displacement $= F(b) - F(a)$ and Distance $= \\int_a^b |v(t)|\\,dt$ (split at $t = 3$ if $a < 3 < b$), where $F(t) = \\frac{t^3}{3} - \\frac{t^2}{2} - 6t$.`,
      },
      {
        question: '(Assignment 5, Q6) Determine whether $\\int_1^\\infty \\frac{1}{x}\\,dx$ is convergent or divergent.',
        answer: `**Given:** $\\int_1^\\infty \\frac{1}{x}\\,dx$ (Type 1 improper integral with infinite upper limit).

**Step 1: Replace $\\infty$ with a finite upper limit $b$ and take the limit**
$$I = \\lim_{b \\to \\infty} \\int_1^b \\frac{1}{x}\\,dx$$

**Step 2: Integrate and apply limits**
$$I = \\lim_{b \\to \\infty} \\Big[\\ln x\\Big]_1^b$$
$$I = \\lim_{b \\to \\infty} (\\ln b - \\ln 1)$$
Since $\\ln 1 = 0$:
$$I = \\lim_{b \\to \\infty} \\ln b = +\\infty$$

![A5 Q6 and Q7 Comparison of 1/x and 1/x^2 on [1, infinity)](/images/csit/mth117/u5-a5q6-q7-p-integrals.svg)

**Final Answer:** The integral **diverges** (it does not have a finite value).`,
      },
      {
        question: '(Assignment 5, Q7) Show that $\\int_1^\\infty \\frac{1}{x^2}\\,dx$ converges.',
        answer: `**Given:** $\\int_1^\\infty \\frac{1}{x^2}\\,dx$ (Type 1 improper integral).

**Step 1: Express as a limit**
$$I = \\lim_{b \\to \\infty} \\int_1^b x^{-2}\\,dx$$

**Step 2: Integrate using the power rule**
$$I = \\lim_{b \\to \\infty} \\left[\\frac{x^{-1}}{-1}\\right]_1^b = \\lim_{b \\to \\infty} \\left[-\\frac{1}{x}\\right]_1^b$$

**Step 3: Apply limits and evaluate as $b \\to \\infty$**
$$I = \\lim_{b \\to \\infty} \\left(-\\frac{1}{b} - \\left(-\\frac{1}{1}\\right)\\right) = \\lim_{b \\to \\infty} \\left(1 - \\frac{1}{b}\\right) = 1 - 0 = 1$$

**Final Answer:** The improper integral **converges**, and its value is $1$.`,
      },
      {
        question: '(Assignment 5, Q9) Find $f$ if $f\'\'(x) = 12x^2 + 6x - 4$, $f(0) = 4$, and $f(1) = 1$.',
        answer: `**Given:** $f''(x) = 12x^2 + 6x - 4$, $f(0) = 4$, $f(1) = 1$.  
**Required:** Function $f(x)$.

**Step 1: Integrate $f''(x)$ to find $f'(x)$**
$$f'(x) = \\int (12x^2 + 6x - 4)\\,dx = 12\\cdot\\frac{x^3}{3} + 6\\cdot\\frac{x^2}{2} - 4x + C_1$$
$$f'(x) = 4x^3 + 3x^2 - 4x + C_1$$

**Step 2: Integrate $f'(x)$ to find $f(x)$**
$$f(x) = \\int (4x^3 + 3x^2 - 4x + C_1)\\,dx = x^4 + x^3 - 2x^2 + C_1 x + C_2$$

**Step 3: Apply $f(0) = 4$**
$$f(0) = 0 + 0 - 0 + 0 + C_2 = 4 \\implies C_2 = 4$$

**Step 4: Apply $f(1) = 1$**
$$f(1) = 1^4 + 1^3 - 2(1)^2 + C_1(1) + 4 = 1$$
$$1 + 1 - 2 + C_1 + 4 = 1 \\implies C_1 + 4 = 1 \\implies C_1 = -3$$

**Verification:** $f(0) = 4$, $f(1) = 1 + 1 - 2 - 3 + 4 = 1$, $f'(x) = 4x^3 + 3x^2 - 4x - 3$, $f''(x) = 12x^2 + 6x - 4$.

**Final Answer:** $f(x) = x^4 + x^3 - 2x^2 - 3x + 4$.`,
      },
      {
        question: '(Assignment 5, Q10) A particle has acceleration $a(t) = 6t + 4$, $v(0) = -6\\text{ cm/s}$, and $s(0) = 9\\text{ cm}$. Find $s(t)$.',
        answer: `**Given:** $a(t) = 6t + 4$, $v(0) = -6\\text{ cm/s}$, $s(0) = 9\\text{ cm}$.  
**Required:** Position function $s(t)$.

**Step 1: Integrate acceleration to find velocity**
$$v(t) = \\int a(t)\\,dt = \\int (6t + 4)\\,dt = 3t^2 + 4t + C_1$$
Apply $v(0) = -6$:
$$v(0) = 0 + 0 + C_1 = -6 \\implies C_1 = -6$$
$$v(t) = 3t^2 + 4t - 6$$

**Step 2: Integrate velocity to find position**
$$s(t) = \\int v(t)\\,dt = \\int (3t^2 + 4t - 6)\\,dt = t^3 + 2t^2 - 6t + C_2$$
Apply $s(0) = 9$:
$$s(0) = 0 + 0 - 0 + C_2 = 9 \\implies C_2 = 9$$

**Verification:** $s'(t) = 3t^2 + 4t - 6 = v(t)$ and $v'(t) = 6t + 4 = a(t)$, with $v(0)=-6$ and $s(0)=9$.

**Final Answer:** $s(t) = t^3 + 2t^2 - 6t + 9\\text{ cm}$.`,
      },
      {
        question: '(Assignment 5, Q11) A ball is thrown upward at $48\\text{ ft/s}$ from a cliff $432\\text{ ft}$ above the ground. Find its height function, maximum height and time, and landing time.',
        answer: `**Given:** $v_0 = 48\\text{ ft/s}$, $h_0 = 432\\text{ ft}$, $a(t) = -32\\text{ ft/s}^2$ (taking upward as positive).

**Step 1: Derive $v(t)$ and $h(t)$ by integration**
$$v(t) = \\int (-32)\\,dt = -32t + C_1$$
Using $v(0) = 48 \\implies C_1 = 48$, so $v(t) = 48 - 32t$.
$$h(t) = \\int (48 - 32t)\\,dt = 48t - 16t^2 + C_2$$
Using $h(0) = 432 \\implies C_2 = 432$, so:
$$h(t) = 432 + 48t - 16t^2$$

**Step 2: Maximum height and time**  
At maximum height, $v(t) = 0$:
$$48 - 32t = 0 \\implies t = \\frac{48}{32} = 1.5\\text{ s}$$
$$h(1.5) = 432 + 48(1.5) - 16(1.5)^2 = 432 + 72 - 36 = 468\\text{ ft}$$

**Step 3: Landing time ($h(t) = 0$)**
$$432 + 48t - 16t^2 = 0$$
Divide by $-16$:
$$t^2 - 3t - 27 = 0$$
Use the quadratic formula:
$$t = \\frac{3 \\pm \\sqrt{(-3)^2 - 4(1)(-27)}}{2} = \\frac{3 \\pm \\sqrt{9 + 108}}{2} = \\frac{3 \\pm \\sqrt{117}}{2} = \\frac{3 \\pm 3\\sqrt{13}}{2}$$
Since $t > 0$:
$$t = \\frac{3 + 3\\sqrt{13}}{2} \\approx 6.90832691\\text{ s}$$

![A5 Q11 Ball height h(t) = 432 + 48t - 16t^2](/images/csit/mth117/u5-a5q11-projectile-height.svg)

**Final Answer:** Height $h(t) = 432 + 48t - 16t^2\\text{ ft}$; maximum height $468\\text{ ft}$ at $t = 1.5\\text{ s}$; lands at $t = \\frac{3 + 3\\sqrt{13}}{2} \\approx 6.9083\\text{ s}$.`,
      },
      {
        question: '(Assignment 5, Q12) Evaluate $\\int_2^5 \\frac{1}{x - 2}\\,dx$.',
        answer: `**Given:** $\\int_2^5 \\frac{1}{x - 2}\\,dx$ *(assumes lower limit $2$ and upper limit $5$)*.  
**Observation:** The integrand $\\frac{1}{x - 2}$ is undefined (unbounded) at $x = 2$, so this is a **Type 2 improper integral**.

**Step 1: Replace lower limit $2$ with $2 + \\varepsilon$ and take $\\varepsilon \\to 0^+$**
$$I = \\lim_{\\varepsilon \\to 0^+} \\int_{2+\\varepsilon}^5 \\frac{1}{x - 2}\\,dx$$

**Step 2: Integrate and apply limits**
$$I = \\lim_{\\varepsilon \\to 0^+} \\Big[\\ln|x - 2|\\Big]_{2+\\varepsilon}^5$$
$$I = \\lim_{\\varepsilon \\to 0^+} \\Big[\\ln(3) - \\ln(\\varepsilon)\\Big]$$

**Step 3: Evaluate the limit**  
As $\\varepsilon \\to 0^+$, $\\ln(\\varepsilon) \\to -\\infty$, so $-\\ln(\\varepsilon) \\to +\\infty$:
$$I = \\ln 3 - (-\\infty) = +\\infty$$

**Final Answer:** The integral **diverges to $+\\infty$**.`,
      },
    ],
  },
  {
    id: 'csit-2079-mth117-u5-solved',
    programmeId: 'csit',
    curriculumProfileId: 'csit-2079-grading',
    semesterNumber: 1,
    courseId: 'csit-2079-mth117',
    unitId: 'csit-2079-mth117-u5',
    unitNumber: 5,
    resourceType: 'solved_questions',
    title: 'Unit 5 — Additional Examination & Practice Problems (Solved Line-by-Line)',
    summary:
      '10 additional solved problems covering general antiderivatives, Net Change Theorem, Riemann sums, Fundamental Theorem of Calculus Part 1 & Part 2, and Type 1/Type 2 improper integrals.',
    status: 'published',
    author: 'NEB Notes Nepal Editorial Team',
    updatedAt: UPDATED_AT,
    content: 'Complete worked solutions and practice questions for Unit 5 (Antiderivatives).',
    questions: [
      {
        question: 'Find the most general antiderivative of $f(x) = 3\\sqrt{x} - \\frac{2}{x} + 5e^x$.',
        answer: `**Step 1: Rewrite using power notation**
$$f(x) = 3x^{1/2} - 2\\cdot\\frac{1}{x} + 5e^x$$

**Step 2: Integrate term by term**
$$F(x) = 3\\cdot\\frac{x^{3/2}}{3/2} - 2\\ln|x| + 5e^x + C$$
$$F(x) = 2x^{3/2} - 2\\ln|x| + 5e^x + C$$

**Verification:** $F'(x) = 2\\cdot\\frac{3}{2}x^{1/2} - \\frac{2}{x} + 5e^x = 3\\sqrt{x} - \\frac{2}{x} + 5e^x$.`,
      },
      {
        question: 'Use Part 1 of the Fundamental Theorem of Calculus to find $\\frac{d}{dx}\\int_1^{x^3} \\cos(t^2)\\,dt$.',
        answer: `**Concept:** FTC Part 1 combined with the Chain Rule: if $g(x) = \\int_a^{u(x)} f(t)\\,dt$, then $g'(x) = f(u(x))\\cdot u'(x)$.

**Step 1: Identify $f(t)$ and $u(x)$**
$$f(t) = \\cos(t^2), \\quad u(x) = x^3 \\implies u'(x) = 3x^2$$

**Step 2: Apply the formula**
$$\\frac{d}{dx}\\int_1^{x^3} \\cos(t^2)\\,dt = \\cos\\big((x^3)^2\\big)\\cdot (3x^2) = 3x^2\\cos(x^6)$$

**Final Answer:** $3x^2\\cos(x^6)$.`,
      },
      {
        question: 'Evaluate $\\int_{-2}^3 |x - 1|\\,dx$.',
        answer: `**Step 1: Split at $x = 1$ where $x - 1$ changes sign**
- For $x < 1$: $|x - 1| = -(x - 1) = 1 - x$.
- For $x \\ge 1$: $|x - 1| = x - 1$.

**Step 2: Evaluate each integral**
$$\\int_{-2}^3 |x - 1|\\,dx = \\int_{-2}^1 (1 - x)\\,dx + \\int_1^3 (x - 1)\\,dx$$
$$= \\left[x - \\frac{x^2}{2}\\right]_{-2}^1 + \\left[\\frac{x^2}{2} - x\\right]_1^3$$
$$= \\left(\\left(1 - \\frac{1}{2}\\right) - \\left(-2 - 2\\right)\\right) + \\left(\\left(\\frac{9}{2} - 3\\right) - \\left(\\frac{1}{2} - 1\\right)\\right)$$
$$= \\left(\\frac{1}{2} + 4\\right) + \\left(\\frac{3}{2} + \\frac{1}{2}\\right) = \\frac{9}{2} + 2 = \\frac{13}{2}$$

**Final Answer:** $\\frac{13}{2} = 6.5$.`,
      },
      {
        question: 'Water flows into a tank at a rate of $r(t) = 200 - 4t$ litres/min ($0 \\le t \\le 50$). By the Net Change Theorem, how much water enters the tank during the first $20$ minutes?',
        answer: `**Concept:** Net Change $= \\int_0^{20} r(t)\\,dt$.

**Step 1: Integrate $r(t)$ from $0$ to $20$**
$$\\int_0^{20} (200 - 4t)\\,dt = \\Big[200t - 2t^2\\Big]_0^{20}$$
$$= (200(20) - 2(20)^2) - 0 = 4000 - 800 = 3200\\text{ litres}$$

**Final Answer:** $3200$ litres of water enter the tank in the first $20$ minutes.`,
      },
      {
        question: 'Evaluate $\\int_0^{\\pi/4} (\\sec^2 x + 2\\sin x)\\,dx$.',
        answer: `**Step 1: Find the antiderivative**
$$\\int (\\sec^2 x + 2\\sin x)\\,dx = \\tan x - 2\\cos x$$

**Step 2: Apply limits $0$ to $\\pi/4$**
$$\\Big[\\tan x - 2\\cos x\\Big]_0^{\\pi/4} = \\left(\\tan\\frac{\\pi}{4} - 2\\cos\\frac{\\pi}{4}\\right) - (\\tan 0 - 2\\cos 0)$$
$$= \\left(1 - 2\\cdot\\frac{\\sqrt{2}}{2}\\right) - (0 - 2(1)) = 1 - \\sqrt{2} + 2 = 3 - \\sqrt{2}$$

**Final Answer:** $3 - \\sqrt{2}$.`,
      },
      {
        question: 'Determine whether $\\int_0^\\infty x e^{-x^2}\\,dx$ converges or diverges, and find its value if convergent.',
        answer: `**Step 1: Write as a limit**
$$I = \\lim_{b \\to \\infty} \\int_0^b x e^{-x^2}\\,dx$$

**Step 2: Substitute $u = -x^2 \\implies du = -2x\\,dx$**
$$\\int x e^{-x^2}\\,dx = -\\frac{1}{2}e^{-x^2}$$

**Step 3: Evaluate the limit**
$$I = \\lim_{b \\to \\infty} \\left[-\\frac{1}{2}e^{-x^2}\\right]_0^b = \\lim_{b \\to \\infty} \\left(-\\frac{1}{2}e^{-b^2} + \\frac{1}{2}e^0\\right) = 0 + \\frac{1}{2} = \\frac{1}{2}$$

**Final Answer:** Converges to $\\frac{1}{2}$.`,
      },
      {
        question: 'Evaluate the improper integral $\\int_0^4 \\frac{1}{\\sqrt{4 - x}}\\,dx$.',
        answer: `**Observation:** Unbounded at $x = 4$ (Type 2).

**Step 1: Rewrite as a left-hand limit**
$$I = \\lim_{\\varepsilon \\to 0^+} \\int_0^{4-\\varepsilon} (4 - x)^{-1/2}\\,dx$$

**Step 2: Integrate**
$$\\int (4 - x)^{-1/2}\\,dx = -2\\sqrt{4 - x}$$

**Step 3: Apply limits**
$$I = \\lim_{\\varepsilon \\to 0^+} \\Big[-2\\sqrt{4 - x}\\Big]_0^{4-\\varepsilon} = \\lim_{\\varepsilon \\to 0^+} \\left(-2\\sqrt{\\varepsilon} + 2\\sqrt{4}\\right) = 0 + 4 = 4$$

**Final Answer:** Converges to $4$.`,
      },
      {
        question: 'Evaluate $\\int_0^1 \\frac{dx}{1 + x^2}$ and verify using the derivative.',
        answer: `**Step 1: Antiderivative**
$$\\int \\frac{1}{1 + x^2}\\,dx = \\tan^{-1} x$$

**Step 2: Apply limits**
$$\\Big[\\tan^{-1} x\\Big]_0^1 = \\tan^{-1}(1) - \\tan^{-1}(0) = \\frac{\\pi}{4} - 0 = \\frac{\\pi}{4}$$

**Verification:** $\\frac{d}{dx}(\\tan^{-1} x) = \\frac{1}{1 + x^2}$.  
**Final Answer:** $\\frac{\\pi}{4}$.`,
      },
      {
        question: 'Compute the Right Riemann Sum $R_4$ for $f(x) = 2x + 1$ on $[1, 3]$ and compare with the exact integral.',
        answer: `**Step 1: Subinterval width and grid points**
$$\\Delta x = \\frac{3 - 1}{4} = 0.5$$
Right endpoints: $x_1 = 1.5, x_2 = 2.0, x_3 = 2.5, x_4 = 3.0$.

**Step 2: Compute $R_4$**
$$R_4 = 0.5\\big[f(1.5) + f(2.0) + f(2.5) + f(3.0)\\big] = 0.5(4 + 5 + 6 + 7) = 0.5(22) = 11$$

**Step 3: Exact Integral**
$$\\int_1^3 (2x + 1)\\,dx = \\Big[x^2 + x\\Big]_1^3 = (9 + 3) - (1 + 1) = 12 - 2 = 10$$
Since $f(x) = 2x + 1$ is increasing, $R_4 = 11 > 10$ overestimates the exact value.

**Final Answer:** $R_4 = 11$; exact integral $= 10$.`,
      },
      {
        question: 'Evaluate $\\int_{-\\infty}^\\infty \\frac{1}{1 + x^2}\\,dx$.',
        answer: `**Step 1: Split at $x = 0$**
$$\\int_{-\\infty}^\\infty \\frac{1}{1 + x^2}\\,dx = \\int_{-\\infty}^0 \\frac{1}{1 + x^2}\\,dx + \\int_0^\\infty \\frac{1}{1 + x^2}\\,dx$$

**Step 2: Evaluate each improper integral**
$$\\lim_{a \\to -\\infty} \\Big[\\tan^{-1} x\\Big]_a^0 = 0 - \\left(-\\frac{\\pi}{2}\\right) = \\frac{\\pi}{2}$$
$$\\lim_{b \\to \\infty} \\Big[\\tan^{-1} x\\Big]_0^b = \\frac{\\pi}{2} - 0 = \\frac{\\pi}{2}$$

**Step 3: Sum**
$$\\frac{\\pi}{2} + \\frac{\\pi}{2} = \\pi$$

**Final Answer:** Converges to $\\pi$.`,
      },
    ],
  },
  {
    id: 'csit-2079-mth117-u5-important',
    programmeId: 'csit',
    curriculumProfileId: 'csit-2079-grading',
    semesterNumber: 1,
    courseId: 'csit-2079-mth117',
    unitId: 'csit-2079-mth117-u5',
    unitNumber: 5,
    resourceType: 'important_questions',
    title: 'Unit 5 — Formula Sheet, Common Mistakes & Quick Revision',
    summary:
      'Complete quick-reference sheet for antiderivatives, rectilinear motion, Riemann sums, Fundamental Theorem of Calculus, and improper integral convergence.',
    status: 'published',
    author: 'NEB Notes Nepal Editorial Team',
    updatedAt: UPDATED_AT,
    content: `## Unit 5 Formula Sheet

| Topic | Key Formula | Notes |
|---|---|---|
| **Power Rule** | $\\int x^n\\,dx = \\frac{x^{n+1}}{n+1} + C$ | $n \\neq -1$ |
| **Logarithm** | $\\int \\frac{1}{x}\\,dx = \\ln|x| + C$ | Use absolute value $|x|$ |
| **Rectilinear Motion** | $v(t) = \\int a(t)\\,dt$, $s(t) = \\int v(t)\\,dt$ | Find $C$ from initial conditions |
| **Displacement vs. Distance** | $\\Delta s = \\int_a^b v(t)\\,dt$; $d = \\int_a^b |v(t)|\\,dt$ | Split distance where $v(t)=0$ |
| **FTC Part 1** | $\\frac{d}{dx}\\int_a^x f(t)\\,dt = f(x)$ | Differentiation undoes integration |
| **FTC Part 2** | $\\int_a^b f(x)\\,dx = F(b) - F(a)$ | $F'(x) = f(x)$ |
| **Type 1 Improper** | $\\int_a^\\infty f(x)\\,dx = \\lim_{b\\to\\infty}\\int_a^b f(x)\\,dx$ | Converges iff limit is finite |
| **$p$-Integral on $[1, \\infty)$** | $\\int_1^\\infty \\frac{1}{x^p}\\,dx$ | Converges iff $p > 1$ |

## Common Mistakes to Avoid
1. **Forgetting $+C$** in indefinite integrals, or **adding $+C$** to definite integrals.
2. **Confusing displacement with distance:** If $v(t)$ changes sign on $[a, b]$, you must split $\\int |v(t)|\\,dt$ at the turning time(s).
3. **Evaluating improper integrals without limits:** Always write $\\lim_{b\\to\\infty}$ or $\\lim_{\\varepsilon\\to 0^+}$; never plug in $\\infty$ or divide by $0$ directly.
4. **Reversing $F(b) - F(a)$:** Always subtract the lower-limit evaluation from the upper-limit evaluation.`,
  },
  {
    id: 'csit-2079-mth117-u5-mcqs',
    programmeId: 'csit',
    curriculumProfileId: 'csit-2079-grading',
    semesterNumber: 1,
    courseId: 'csit-2079-mth117',
    unitId: 'csit-2079-mth117-u5',
    unitNumber: 5,
    resourceType: 'mcqs',
    title: 'Unit 5 — Practice MCQs with Answers & Explanations',
    summary:
      '12 multiple-choice questions covering antiderivatives, rectilinear motion, Riemann sums, Fundamental Theorem of Calculus, and improper integrals.',
    status: 'published',
    author: 'NEB Notes Nepal Editorial Team',
    updatedAt: UPDATED_AT,
    content: 'Complete worked solutions and practice questions for Unit 5 (Antiderivatives).',
    questions: [
      {
        question: 'The general antiderivative of $f(x) = \\frac{1}{x}$ ($x \\neq 0$) is:',
        options: ['x⁰ + C', 'ln|x| + C', '-1/x² + C', 'eˣ + C'],
        correctIndex: 1,
        answer: 'Since $\\frac{d}{dx}(\\ln|x|) = \\frac{1}{x}$ for $x \\neq 0$, $\\int \\frac{1}{x}\\,dx = \\ln|x| + C$.',
      },
      {
        question: 'Why does an indefinite integral include an arbitrary constant $C$?',
        options: [
          'Because the derivative of any constant is 1',
          'Because the derivative of any constant is 0',
          'Because limits of integration are infinite',
          'To make the integral converge',
        ],
        correctIndex: 1,
        answer: 'If $F\'(x) = f(x)$, then $(F(x) + C)\' = f(x) + 0 = f(x)$ for any constant $C$.',
      },
      {
        question: 'If a particle moves with velocity $v(t)$, its **total distance travelled** on $[a, b]$ is given by:',
        options: [
          '∫ₐᵇ v(t) dt',
          'v(b) - v(a)',
          '∫ₐᵇ |v(t)| dt',
          '∫ₐᵇ v\'(t) dt',
        ],
        correctIndex: 2,
        answer: 'Displacement is $\\int_a^b v(t)\\,dt$, whereas total distance travelled is $\\int_a^b |v(t)|\\,dt$.',
      },
      {
        question: 'For $v(t) = t^2 - t - 6$ ($t \\ge 0$), at what time does the particle change direction?',
        options: ['t = 1 s', 't = 2 s', 't = 3 s', 't = 6 s'],
        correctIndex: 2,
        answer: '$v(t) = (t - 3)(t + 2) = 0$ gives $t = 3\\text{ s}$ for $t \\ge 0$, where $v(t)$ changes sign from $-$ to $+$.',
      },
      {
        question: 'By Part 1 of the Fundamental Theorem of Calculus, $\\frac{d}{dx}\\int_2^x \\sqrt{t^3 + 1}\\,dt$ equals:',
        options: ['√(x³ + 1)', '3x² / (2√(x³ + 1))', '√(x³ + 1) - 3', '2√(x³ + 1)'],
        correctIndex: 0,
        answer: 'FTC Part 1 directly gives $\\frac{d}{dx}\\int_a^x f(t)\\,dt = f(x) = \\sqrt{x^3 + 1}$.',
      },
      {
        question: 'The value of $\\int_0^1 \\ln x\\,dx$ is:',
        options: ['0', '1', '-1', 'Divergent'],
        correctIndex: 2,
        answer: '$\\lim_{\\varepsilon\\to 0^+} [x\\ln x - x]_\\varepsilon^1 = -1 - 0 = -1$.',
      },
      {
        question: 'The improper integral $\\int_1^\\infty \\frac{1}{x^p}\\,dx$ converges if and only if:',
        options: ['p < 1', 'p ≤ 1', 'p > 1', 'p = 1'],
        correctIndex: 2,
        answer: 'By the $p$-integral test, $\\int_1^\\infty \\frac{1}{x^p}\\,dx$ converges iff $p > 1$.',
      },
      {
        question: 'Which of the following improper integrals diverges?',
        options: [
          '∫₁^∞ 1/x² dx',
          '∫₁^∞ 1/x dx',
          '∫₀^∞ e⁻ˣ dx',
          '∫₀¹ 1/√x dx',
        ],
        correctIndex: 1,
        answer: '$\\int_1^\\infty \\frac{1}{x}\\,dx = \\lim_{b\\to\\infty} \\ln b = +\\infty$, so it diverges ($p = 1$).',
      },
      {
        question: 'If $\\int_1^5 f(x)\\,dx = 12$ and $\\int_1^3 f(x)\\,dx = 5$, then $\\int_3^5 f(x)\\,dx$ equals:',
        options: ['17', '7', '-7', '60'],
        correctIndex: 1,
        answer: 'By additivity, $\\int_1^3 f + \\int_3^5 f = \\int_1^5 f \\implies 5 + \\int_3^5 f = 12 \\implies \\int_3^5 f = 7$.',
      },
      {
        question: 'If $f(x)$ is increasing on $[a, b]$, then the Left Riemann Sum $L_n$ compared to $\\int_a^b f(x)\\,dx$ is:',
        options: [
          'An overestimate',
          'An underestimate',
          'Always exact',
          'Always zero',
        ],
        correctIndex: 1,
        answer: 'For an increasing function, the left endpoint gives the minimum height on each subinterval, so $L_n$ underestimates the integral.',
      },
      {
        question: 'Why is $\\int_2^5 \\frac{1}{x - 2}\\,dx$ classified as an improper integral?',
        options: [
          'The upper limit is 5',
          'The integrand is negative on [2, 5]',
          'The integrand is unbounded at the lower limit x = 2',
          'It has no antiderivative',
        ],
        correctIndex: 2,
        answer: 'At $x = 2$, the denominator $x - 2 = 0$, so the integrand is unbounded at the lower endpoint.',
      },
      {
        question: 'If $f\'\'(x) = 12x^2 + 6x - 4$, $f(0) = 4$, and $f(1) = 1$, then $f(x)$ is:',
        options: [
          'x⁴ + x³ - 2x² - 3x + 4',
          'x⁴ + x³ - 2x² + 3x + 4',
          '4x³ + 3x² - 4x + 4',
          'x⁴ + 2x³ - 2x² - 3x + 4',
        ],
        correctIndex: 0,
        answer: 'Integrating twice gives $x^4 + x^3 - 2x^2 + C_1 x + C_2$; $f(0)=4 \\implies C_2=4$ and $f(1)=1 \\implies C_1=-3$.',
      },
    ],
  },
];
