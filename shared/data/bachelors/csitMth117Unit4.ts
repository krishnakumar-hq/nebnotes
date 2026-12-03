import { BachelorCourseResource } from '../../types/bachelors';

const UPDATED_AT = '2026-12-03T00:00:00.000Z';

export const MTH117_UNIT4_RESOURCES: BachelorCourseResource[] = [
  {
    id: 'csit-2079-mth117-u4-notes',
    programmeId: 'csit',
    curriculumProfileId: 'csit-2079-grading',
    semesterNumber: 1,
    courseId: 'csit-2079-mth117',
    unitId: 'csit-2079-mth117-u4',
    unitNumber: 4,
    resourceType: 'notes',
    title: 'Unit 4 — Applications of Derivatives: Complete Notes & Concepts',
    summary:
      'Comprehensive lecture notes for MTH117 Unit 4 covering curve sketching, increasing/decreasing functions, local and absolute extrema, first and second derivative tests, concavity, inflection points, optimization problems, and Newton’s method with static graphs and line-by-line worked examples.',
    status: 'published',
    author: 'NEB Notes Nepal Editorial Team',
    updatedAt: UPDATED_AT,
    content: `## Unit Overview

**Course:** Mathematics-I (MTH117) — B.Sc. CSIT First Semester (3 Credit Hours, Theory)  
**Unit 4:** Applications of Derivatives (4 Lecture Hours)  
**Prescribed Topics:** Curve sketching, Review of maxima and minima of one variable, Optimization problems, Newton’s method.

### Learning Objectives
After studying this unit, you will be able to:
- Interpret the first derivative $f'(x)$ as an instantaneous rate of change and slope of the tangent line, and the second derivative $f''(x)$ as the rate of change of slope (concavity).
- Carry out a complete, systematic curve-sketching analysis (domain, symmetry, intercepts, asymptotes, critical numbers, monotonicity, concavity, and inflection points).
- Distinguish between local and absolute extrema and classify critical numbers using the First and Second Derivative Tests and the Extreme Value Theorem.
- Formulate real-world optimization problems into a single-variable objective function with a feasible domain and verify the optimum.
- Approximate roots of equations numerically using Newton’s method, organize iterations cleanly in a table, and recognize when the method can fail.

---

## Section A — Introduction to Applications of Derivatives

The derivative $f'(x)$ measures the **instantaneous rate of change** of $y = f(x)$ with respect to $x$. Geometrically, $f'(a)$ is the **slope of the tangent line** to the curve $y = f(x)$ at the point $(a, f(a))$:

$$m_{\\text{tan}} = f'(a) = \\lim_{h \\to 0} \\frac{f(a+h) - f(a)}{h}$$

![Geometrical interpretation of the derivative and tangent line at (1, 1)](/images/csit/mth117/u4-tangent-derivative.svg)

### How $f'(x)$ and $f''(x)$ Control Graph Behaviour
| Derivative | Sign / Condition | Meaning for $f(x)$ |
|---|---|---|
| $f'(x) > 0$ | Positive on an interval | $f$ is **increasing** (rises left to right) |
| $f'(x) < 0$ | Negative on an interval | $f$ is **decreasing** (falls left to right) |
| $f'(c) = 0$ or $f'(c)$ DNE | $c$ in domain of $f$ | $c$ is a **critical number** (candidate for extremum) |
| $f''(x) > 0$ | Positive on an interval | Graph is **concave upward** (tangent lies below curve) |
| $f''(x) < 0$ | Negative on an interval | Graph is **concave downward** (tangent lies above curve) |
| $f''(x)$ changes sign at $c$ | $f$ continuous at $c$ | $(c, f(c))$ is a **point of inflection** |

---

## Section B — Curve Sketching

To sketch $y = f(x)$ accurately without relying on trial-and-error plotting, follow this systematic checklist:

| Step | What to Check | How to Compute & Use |
|---|---|---|
| **1. Domain** | Where is $f(x)$ defined? | Exclude denominator zeros, negative even-root arguments, and non-positive log arguments. |
| **2. Symmetry** | Compare $f(-x)$ with $f(x)$ | **Even:** $f(-x) = f(x)$ ($y$-axis symmetry). **Odd:** $f(-x) = -f(x)$ (origin symmetry). |
| **3. Intercepts** | Axes crossings | $y$-intercept: set $x = 0$ to find $f(0)$. $x$-intercepts: solve $f(x) = 0$. |
| **4. Asymptotes** | Discontinuities & end behaviour | **Vertical:** $x = a$ where $\\lim_{x \\to a^\\pm} f(x) = \\pm\\infty$. **Horizontal:** $y = L$ if $\\lim_{x \\to \\pm\\infty} f(x) = L$. **Slant:** $y = mx + b$ when numerator degree = denominator degree $+ 1$. |
| **5. First Derivative** | $f'(x)$ and critical numbers | Solve $f'(x) = 0$ and find where $f'(x)$ DNE (within domain). Build a sign chart for $f'$. |
| **6. Local Extrema** | First Derivative Test | $+ \\to -$ gives local maximum; $- \\to +$ gives local minimum. |
| **7. Second Derivative** | $f''(x)$ and concavity | Solve $f''(x) = 0$ or DNE. Test sign of $f''$ on each subinterval. |
| **8. Inflection Points** | Concavity change | $(c, f(c))$ where $f$ is continuous and $f''$ changes sign. *(Note: $f''(c) = 0$ alone does not guarantee an inflection point—e.g. $f(x) = x^4$ at $x = 0$ has $f''(0)=0$ but no sign change.)* |
| **9. Final Sketch** | Combine all features | Draw asymptotes as dashed lines, plot intercepts, extrema, and inflection points, then connect branches smoothly. |

![Local extrema, concavity, and inflection point on f(x) = x³ - 3x](/images/csit/mth117/u4-extrema-concavity.svg)

---

## Section C — Maxima and Minima of One Variable

### Definitions
- **Absolute (Global) Maximum:** $f(c) \\ge f(x)$ for all $x$ in the domain $D$.
- **Absolute (Global) Minimum:** $f(c) \\le f(x)$ for all $x$ in the domain $D$.
- **Local (Relative) Maximum:** $f(c) \\ge f(x)$ for all $x$ in an open interval around $c$.
- **Local (Relative) Minimum:** $f(c) \\le f(x)$ for all $x$ in an open interval around $c$.

### Key Theorems
1. **Fermat’s Theorem:** If $f$ has a local maximum or minimum at $c$, and $f'(c)$ exists, then $f'(c) = 0$.
2. **Extreme Value Theorem (EVT):** If $f$ is continuous on a closed interval $[a, b]$, then $f$ attains both an absolute maximum and an absolute minimum on $[a, b]$.
3. **Closed Interval Method:** To find absolute extrema of a continuous function $f$ on $[a, b]$:
   - Find all critical numbers $c$ in $(a, b)$.
   - Evaluate $f(c)$ at each critical number.
   - Evaluate $f(a)$ and $f(b)$ at the endpoints.
   - The largest value is the absolute maximum; the smallest is the absolute minimum.

### First vs. Second Derivative Test
- **First Derivative Test:** Always works at any continuous critical number $c$. Check the sign of $f'(x)$ immediately to the left and right of $c$.
- **Second Derivative Test:** Suppose $f''$ is continuous near $c$ and $f'(c) = 0$:
  - If $f''(c) > 0$, then $f$ has a **local minimum** at $c$ (concave up).
  - If $f''(c) < 0$, then $f$ has a **local maximum** at $c$ (concave down).
  - If $f''(c) = 0$, the test is **inconclusive** — fall back to the First Derivative Test.

---

## Section D — Optimization Problems

Optimization translates a practical word problem into maximizing or minimizing a single-variable **objective function** over a **feasible domain**.

### Standard 10-Step Optimization Workflow
1. **Given Information:** List all known constants and relationships.
2. **Required Quantity:** Identify what must be maximized or minimized.
3. **Variables:** Define clear symbols (draw and label a diagram for geometric problems).
4. **Constraint Equation:** Express the physical restriction linking the variables.
5. **Objective Function:** Eliminate extra variables using the constraint so the objective depends on one variable.
6. **Feasible Domain:** Determine physical bounds (e.g., lengths $> 0$, bounded intervals).
7. **First Derivative:** Compute the derivative of the objective function.
8. **Critical Points:** Solve $f'(x) = 0$ (and check endpoints if the domain is closed).
9. **Verification:** Confirm a maximum or minimum using the Second Derivative Test ($f'' < 0$ or $f'' > 0$) or First Derivative Test.
10. **Final Answer:** State all requested dimensions/values with proper units.

---

## Section E — Newton’s Method (Newton–Raphson Method)

When an equation $f(x) = 0$ cannot be solved exactly by elementary algebra, **Newton’s method** uses successive tangent-line approximations to converge rapidly toward a root.

### Derivation of the Iteration Formula
Start with an initial guess $x_n$. The tangent line to $y = f(x)$ at $(x_n, f(x_n))$ is:

$$y - f(x_n) = f'(x_n)(x - x_n)$$

Setting $y = 0$ to find the $x$-intercept $x_{n+1}$ of this tangent line (assuming $f'(x_n) \\neq 0$):

$$0 - f(x_n) = f'(x_n)(x_{n+1} - x_n)$$

$$x_{n+1} = x_n - \\frac{f(x_n)}{f'(x_n)}$$

### Crucial Notation & Accuracy Rules
- **Starting Index Convention:** Textbooks and assignments may label the initial guess as $x_0$ or $x_1$. If $x_1$ is the starting approximation, then $x_2$ is the first update and **$x_3$ is the third approximation** (second update). Always check the question’s starting index!
- **Keep Intermediate Precision:** Never round intermediate values early (keep at least 8–10 decimal places during iteration); round only the final reported value.
- **When Newton’s Method Can Fail:**
  1. $f'(x_n) = 0$ (horizontal tangent never crosses the $x$-axis).
  2. $f'(x_n)$ is very close to $0$ (tangent shoots far away from the root).
  3. Poor initial guess causes oscillation or divergence to another root.

---

## References
- James Stewart, *Calculus: Early Transcendentals*, 7th Edition, Cengage Learning (Primary Prescribed Text).
- George B. Thomas Jr., *Thomas’ Calculus*, 12th Edition, Addison Wesley (Reference Text).`,
  },
  {
    id: 'csit-2079-mth117-u4-assignments',
    programmeId: 'csit',
    curriculumProfileId: 'csit-2079-grading',
    semesterNumber: 1,
    courseId: 'csit-2079-mth117',
    unitId: 'csit-2079-mth117-u4',
    unitNumber: 4,
    resourceType: 'assignments',
    title: 'Unit 4 — Assignment 4: Primary Questions & Line-by-Line Solutions',
    summary:
      'All 10 supplied primary questions from Assignment 4 (Applications of Derivatives) preserved in exact order with complete line-by-line working, verification, tables, and exact static graphs.',
    status: 'published',
    author: 'NEB Notes Nepal Editorial Team',
    updatedAt: UPDATED_AT,
    content: 'Complete worked solutions for Assignment 4 (Applications of Derivatives).',
    questions: [
      {
        question: 'Sketch $y = \\frac{2x^2}{x^2 - 1}$ using curve-sketching guidelines.',
        answer: `**Given:** $f(x) = \\frac{2x^2}{x^2 - 1}$ *(fraction bar inferred from copied assignment layout)*.  
**Required:** Complete curve-sketching analysis and graph.

**Step 1: Domain**  
The denominator cannot be zero:
$$x^2 - 1 \\neq 0 \\implies (x - 1)(x + 1) \\neq 0 \\implies x \\neq -1, 1$$
Domain: $(-\\infty, -1) \\cup (-1, 1) \\cup (1, \\infty)$.

**Step 2: Symmetry**  
$$f(-x) = \\frac{2(-x)^2}{(-x)^2 - 1} = \\frac{2x^2}{x^2 - 1} = f(x)$$
Since $f(-x) = f(x)$, the function is **even** and symmetric about the $y$-axis.

**Step 3: Intercepts**  
- $x$-intercept ($y = 0$): $\\frac{2x^2}{x^2 - 1} = 0 \\implies 2x^2 = 0 \\implies x = 0$.  
- $y$-intercept ($x = 0$): $f(0) = \\frac{0}{-1} = 0$.  
Both intercepts occur at $(0, 0)$.

**Step 4: Asymptotes**  
- **Vertical asymptotes:** Denominator zeros are $x = -1$ and $x = 1$ (numerator is $2 \\neq 0$ there). Thus $x = -1$ and $x = 1$ are vertical asymptotes.
- **Horizontal asymptote:**
$$\\lim_{x \\to \\pm\\infty} \\frac{2x^2}{x^2 - 1} = \\lim_{x \\to \\pm\\infty} \\frac{2}{1 - 1/x^2} = 2$$
Thus $y = 2$ is the horizontal asymptote.

**Step 5: First Derivative & Increasing/Decreasing Intervals**  
Apply the quotient rule:
$$f'(x) = \\frac{(4x)(x^2 - 1) - (2x^2)(2x)}{(x^2 - 1)^2}$$
$$f'(x) = \\frac{4x^3 - 4x - 4x^3}{(x^2 - 1)^2} = \\frac{-4x}{(x^2 - 1)^2}$$
Setting $f'(x) = 0$ gives $-4x = 0 \\implies x = 0$. (Note: $x = \\pm 1$ are not in the domain.)

| Interval | Test Point | Sign of $f'(x) = \\frac{-4x}{(x^2 - 1)^2}$ | Behaviour |
|---|---|---|---|
| $(-\\infty, -1)$ | $x = -2$ | $+$ | Increasing |
| $(-1, 0)$ | $x = -0.5$ | $+$ | Increasing |
| $(0, 1)$ | $x = 0.5$ | $-$ | Decreasing |
| $(1, \\infty)$ | $x = 2$ | $-$ | Decreasing |

At $x = 0$, $f'(x)$ changes from $+$ to $-$, so $(0, 0)$ is a **local maximum**.

**Step 6: Second Derivative & Concavity**  
Differentiate $f'(x) = -4x(x^2 - 1)^{-2}$:
$$f''(x) = \\frac{-4(x^2 - 1)^2 - (-4x)\\cdot 2(x^2 - 1)(2x)}{(x^2 - 1)^4}$$
$$f''(x) = \\frac{-4(x^2 - 1) + 16x^2}{(x^2 - 1)^3} = \\frac{4(3x^2 + 1)}{(x^2 - 1)^3}$$
Since $4(3x^2 + 1) > 0$ for all $x$:
- On $(-\\infty, -1)$ and $(1, \\infty)$, $x^2 - 1 > 0 \\implies f''(x) > 0$ (**concave upward**).
- On $(-1, 1)$, $x^2 - 1 < 0 \\implies f''(x) < 0$ (**concave downward**).
- There are **no inflection points** because $x = \\pm 1$ are not in the domain.

**Step 7: Graph**  
![A4 Q1 Curve Sketch of y = 2x^2 / (x^2 - 1)](/images/csit/mth117/u4-a4q1-rational-sketch.svg)

**Final Answer:** Vertical asymptotes $x = -1, 1$; horizontal asymptote $y = 2$; local maximum $(0, 0)$; increasing on $(-\\infty, -1)$ and $(-1, 0)$; decreasing on $(0, 1)$ and $(1, \\infty)$; range $(-\\infty, 0] \\cup (2, \\infty)$.`,
      },
      {
        question: 'Find the third approximation $x_3$ to the root of $f(x) = x^3 - 2x - 5 = 0$, taking $x_1 = 2$.',
        answer: `**Given:** $f(x) = x^3 - 2x - 5$, initial approximation $x_1 = 2$.  
**Required:** Third approximation $x_3$.

**Step 1: Compute $f'(x)$ and set up Newton’s formula**  
$$f(x) = x^3 - 2x - 5$$
$$f'(x) = 3x^2 - 2$$
Newton’s iteration formula:
$$x_{n+1} = x_n - \\frac{f(x_n)}{f'(x_n)} = x_n - \\frac{x_n^3 - 2x_n - 5}{3x_n^2 - 2}$$

**Step 2: First update ($x_2$)**  
Substitute $x_1 = 2$:
$$f(2) = 2^3 - 2(2) - 5 = 8 - 4 - 5 = -1$$
$$f'(2) = 3(2)^2 - 2 = 12 - 2 = 10$$
$$x_2 = 2 - \\frac{-1}{10} = 2 + 0.1 = 2.1$$

**Step 3: Second update ($x_3$)**  
Substitute $x_2 = 2.1$:
$$f(2.1) = (2.1)^3 - 2(2.1) - 5 = 9.261 - 4.2 - 5 = 0.061$$
$$f'(2.1) = 3(2.1)^2 - 2 = 3(4.41) - 2 = 13.23 - 2 = 11.23$$
$$x_3 = 2.1 - \\frac{0.061}{11.23} \\approx 2.1 - 0.0054318789 = 2.0945681211$$

| Iteration | $x_n$ | $f(x_n)$ | $f'(x_n)$ | $x_{n+1}$ |
|---|---:|---:|---:|---:|
| $n = 1$ | $2.0000000000$ | $-1.0000000000$ | $10.0000000000$ | $2.1000000000$ |
| $n = 2$ | $2.1000000000$ | $0.0610000000$ | $11.2300000000$ | $2.0945681211$ |

**Verification:** $f(2.0945681211) \\approx (2.0945681211)^3 - 2(2.0945681211) - 5 \\approx 0.000185$, which is very close to $0$.

![A4 Q2 Newton's Method on f(x) = x^3 - 2x - 5](/images/csit/mth117/u4-a4q2-newton-tangent.svg)

**Final Answer:** $x_3 \\approx 2.09456812$.`,
      },
      {
        question: 'A farmer has $1200\\text{ m}$ of fencing and wants to fence a rectangular field bordering a straight river. Find the dimensions for maximum area.',
        answer: `**Note on Wording:** The literal wording does not explicitly state that the river side needs no fence, whereas the standard textbook problem assumes no fence is needed along the river. Both interpretations are solved completely below.

![A4 Q3 Rectangular Field Bordering a Straight River](/images/csit/mth117/u4-a4q3-river-optimization.svg)

### Case A — Literal Wording (All 4 Sides Fenced)
1. **Variables:** Let $x$ and $y$ be the lengths of the sides (in metres), with $x > 0, y > 0$.
2. **Constraint:** $2x + 2y = 1200 \\implies y = 600 - x$.
3. **Objective Function:**
$$A(x) = xy = x(600 - x) = 600x - x^2, \\quad 0 < x < 600$$
4. **Derivative & Critical Point:**
$$A'(x) = 600 - 2x$$
$$600 - 2x = 0 \\implies x = 300\\text{ m}$$
5. **Verification:** $A''(x) = -2 < 0$, confirming a maximum. Then $y = 600 - 300 = 300\\text{ m}$.
6. **Maximum Area:** $A(300) = 300 \\times 300 = 90{,}000\\text{ m}^2$.

---

### Case B — Standard River-Side Version (No Fence Along River; 3 Sides Fenced)
1. **Variables:** Let $x$ be the length of each side perpendicular to the river, and $y$ be the side parallel to the river.
2. **Constraint:** $2x + y = 1200 \\implies y = 1200 - 2x$.
3. **Objective Function:**
$$A(x) = xy = x(1200 - 2x) = 1200x - 2x^2, \\quad 0 < x < 600$$
4. **Derivative & Critical Point:**
$$A'(x) = 1200 - 4x$$
$$1200 - 4x = 0 \\implies x = 300\\text{ m}$$
5. **Verification:** $A''(x) = -4 < 0$, confirming a maximum. Then $y = 1200 - 2(300) = 600\\text{ m}$.
6. **Maximum Area:** $A(300) = 300 \\times 600 = 180{,}000\\text{ m}^2$.

**Final Answer:**  
- **If all 4 sides are fenced:** $300\\text{ m} \\times 300\\text{ m}$, maximum area $= 90{,}000\\text{ m}^2$.  
- **If no fence is needed along the river:** $300\\text{ m}$ perpendicular to the river by $600\\text{ m}$ along the river, maximum area $= 180{,}000\\text{ m}^2$.`,
      },
      {
        question: 'Sketch $y = x^2 + 1$ using curve-sketching guidelines.',
        answer: `**Given:** $f(x) = x^2 + 1$.  
**Required:** Complete curve-sketching analysis and graph.

1. **Domain:** All real numbers, $(-\\infty, \\infty)$.
2. **Symmetry:** $f(-x) = (-x)^2 + 1 = x^2 + 1 = f(x)$. The function is **even** (symmetric about the $y$-axis).
3. **Intercepts:**
   - $x$-intercept: $x^2 + 1 = 0 \\implies x^2 = -1$ (no real solution; no $x$-intercept).
   - $y$-intercept: $f(0) = 0^2 + 1 = 1 \\implies (0, 1)$.
4. **Asymptotes:** None (polynomial). $\\lim_{x \\to \\pm\\infty} (x^2 + 1) = +\\infty$.
5. **First Derivative:**
$$f'(x) = 2x$$
Setting $f'(x) = 0$ gives $x = 0$.
   - For $x < 0$, $f'(x) < 0$ (decreasing).
   - For $x > 0$, $f'(x) > 0$ (increasing).
6. **Second Derivative & Concavity:**
$$f''(x) = 2 > 0 \\text{ for all } x$$
The curve is **concave upward** everywhere; there are no inflection points. Since $f'(0) = 0$ and $f''(0) = 2 > 0$, $(0, 1)$ is the vertex and **absolute minimum**.
7. **Range:** $[1, \\infty)$.

![A4 Q4 Curve Sketch of y = x^2 + 1](/images/csit/mth117/u4-a4q4-parabola.svg)

**Final Answer:** Vertex and absolute minimum at $(0, 1)$; $y$-intercept $(0, 1)$; no $x$-intercept; decreasing on $(-\\infty, 0)$, increasing on $(0, \\infty)$; concave upward everywhere; range $[1, \\infty)$.`,
      },
      {
        question: 'Starting with $x_1 = 1$, find the third approximation $x_3$ to the root of $x^3 - x - 5 = 0$.',
        answer: `**Given:** $f(x) = x^3 - x - 5$, $x_1 = 1$.  
**Required:** Third approximation $x_3$.

**Step 1: Derivative and Newton’s Formula**  
$$f(x) = x^3 - x - 5$$
$$f'(x) = 3x^2 - 1$$
$$x_{n+1} = x_n - \\frac{x_n^3 - x_n - 5}{3x_n^2 - 1}$$

**Step 2: Calculate $x_2$**  
$$f(1) = 1^3 - 1 - 5 = -5$$
$$f'(1) = 3(1)^2 - 1 = 2$$
$$x_2 = 1 - \\frac{-5}{2} = 1 + 2.5 = 3.5$$

**Step 3: Calculate $x_3$**  
$$f(3.5) = (3.5)^3 - 3.5 - 5 = 42.875 - 8.5 = 34.375$$
$$f'(3.5) = 3(3.5)^2 - 1 = 3(12.25) - 1 = 36.75 - 1 = 35.75$$
$$x_3 = 3.5 - \\frac{34.375}{35.75} = 3.5 - \\frac{275}{286} \\approx 3.5 - 0.9615384615 = 2.5384615385$$

| Iteration | $x_n$ | $f(x_n)$ | $f'(x_n)$ | $x_{n+1}$ |
|---|---:|---:|---:|---:|
| $n = 1$ | $1.0000000000$ | $-5.0000000000$ | $2.0000000000$ | $3.5000000000$ |
| $n = 2$ | $3.5000000000$ | $34.3750000000$ | $35.7500000000$ | $2.5384615385$ |

**Verification:** Notice how $x_1 = 1$ had a small slope $f'(1) = 2$, causing $x_2 = 3.5$ to overshoot before $x_3 \\approx 2.5385$ moves back toward the true root ($\\approx 1.904$).

**Final Answer:** $x_3 \\approx 2.53846154$.`,
      },
      {
        question: 'Sketch $y = x^3 + x$ using curve-sketching guidelines.',
        answer: `**Given:** $f(x) = x^3 + x$.  
**Required:** Complete curve-sketching analysis and graph.

1. **Domain & Range:** Both are $(-\\infty, \\infty)$.
2. **Symmetry:** $f(-x) = (-x)^3 + (-x) = -(x^3 + x) = -f(x)$. The function is **odd** (origin symmetry).
3. **Intercepts:**
   - $y$-intercept: $f(0) = 0 \\implies (0, 0)$.
   - $x$-intercept: $x(x^2 + 1) = 0 \\implies x = 0$ only (since $x^2 + 1 > 0$).
4. **Asymptotes:** None (polynomial). $\\lim_{x \\to \\infty} f(x) = \\infty$, $\\lim_{x \\to -\\infty} f(x) = -\\infty$.
5. **First Derivative:**
$$f'(x) = 3x^2 + 1$$
Since $3x^2 \\ge 0$, $f'(x) \\ge 1 > 0$ for all $x \\in \\mathbb{R}$. Thus $f$ is **strictly increasing everywhere**, with **no critical numbers** and **no local extrema**.
6. **Second Derivative & Concavity:**
$$f''(x) = 6x$$
Setting $f''(x) = 0$ gives $x = 0$.
   - For $x < 0$, $f''(x) < 0$ (**concave downward**).
   - For $x > 0$, $f''(x) > 0$ (**concave upward**).
   - Concavity changes at $x = 0$, so $(0, 0)$ is a **point of inflection**.

![A4 Q6 Curve Sketch of y = x^3 + x](/images/csit/mth117/u4-a4q6-cubic-inflection.svg)

**Final Answer:** Strictly increasing on $(-\\infty, \\infty)$; odd symmetry; intercept and inflection point at $(0, 0)$; concave down on $(-\\infty, 0)$, concave up on $(0, \\infty)$; no local extrema.`,
      },
      {
        question: 'For $f(x) = 3x^4 - 4x^3 - 12x^2 + 5$, find the increasing/decreasing intervals and local extrema.',
        answer: `**Given:** $f(x) = 3x^4 - 4x^3 - 12x^2 + 5$.  
**Required:** Intervals of increase/decrease and local extrema.

**Step 1: Find $f'(x)$ and Critical Numbers**  
$$f'(x) = 12x^3 - 12x^2 - 24x$$
Factor out $12x$:
$$f'(x) = 12x(x^2 - x - 2) = 12x(x - 2)(x + 1)$$
Set $f'(x) = 0$:
$$x = -1, \\quad x = 0, \\quad x = 2$$

**Step 2: Sign Chart for $f'(x)$**  

| Interval | Test $x$ | Signs of $12x(x-2)(x+1)$ | Sign of $f'(x)$ | Conclusion |
|---|---|---|---|---|
| $(-\\infty, -1)$ | $-2$ | $(-)(-)(-)$ | $-$ | Decreasing |
| $(-1, 0)$ | $-0.5$ | $(-)(-)(+)$ | $+$ | Increasing |
| $(0, 2)$ | $1$ | $(+)(-)(+)$ | $-$ | Decreasing |
| $(2, \\infty)$ | $3$ | $(+)(+)(+)$ | $+$ | Increasing |

**Step 3: Classify Extrema & Evaluate $f$ at Critical Numbers**  
- At $x = -1$: $f'$ changes from $-$ to $+$ $\\implies$ **local minimum**.  
  $$f(-1) = 3(-1)^4 - 4(-1)^3 - 12(-1)^2 + 5 = 3 + 4 - 12 + 5 = 0$$
- At $x = 0$: $f'$ changes from $+$ to $-$ $\\implies$ **local maximum**.  
  $$f(0) = 5$$
- At $x = 2$: $f'$ changes from $-$ to $+$ $\\implies$ **local minimum** (and absolute minimum since $\\lim_{x \\to \\pm\\infty} f(x) = +\\infty$).  
  $$f(2) = 3(16) - 4(8) - 12(4) + 5 = 48 - 32 - 48 + 5 = -27$$

![A4 Q7 Local Extrema of f(x) = 3x^4 - 4x^3 - 12x^2 + 5](/images/csit/mth117/u4-a4q7-quartic-extrema.svg)

**Final Answer:** Increasing on $(-1, 0)$ and $(2, \\infty)$; decreasing on $(-\\infty, -1)$ and $(0, 2)$. Local maximum value $5$ at $(0, 5)$; local minimum values $0$ at $(-1, 0)$ and $-27$ at $(2, -27)$.`,
      },
      {
        question: 'Find the point on $y^2 = 2x$ closest to $(1, 4)$.',
        answer: `**Given:** Parabola $y^2 = 2x$, external point $P = (1, 4)$.  
**Required:** Point $Q = (x, y)$ on the parabola minimizing the distance to $P$, and the minimum distance.

**Step 1: Set up the Objective Function (Squared Distance)**  
Minimizing distance $d = \\sqrt{(x - 1)^2 + (y - 4)^2}$ is equivalent to minimizing $D = d^2$:
$$D = (x - 1)^2 + (y - 4)^2$$
From the constraint $y^2 = 2x$, substitute $x = \\frac{y^2}{2}$:
$$D(y) = \\left(\\frac{y^2}{2} - 1\\right)^2 + (y - 4)^2, \\quad y \\in \\mathbb{R}$$

**Step 2: Differentiate and Find Critical Point**  
$$D'(y) = 2\\left(\\frac{y^2}{2} - 1\\right)\\cdot y + 2(y - 4)$$
$$D'(y) = y^3 - 2y + 2y - 8 = y^3 - 8$$
Set $D'(y) = 0$:
$$y^3 - 8 = 0 \\implies y^3 = 8 \\implies y = 2$$
Then:
$$x = \\frac{y^2}{2} = \\frac{2^2}{2} = 2$$

**Step 3: Verify Minimum**  
$$D''(y) = 3y^2 \\implies D''(2) = 3(2)^2 = 12 > 0$$
Since $D''(2) > 0$ and $y = 2$ is the unique critical point, $D$ attains an absolute minimum at $(2, 2)$.

**Step 4: Compute Minimum Distance**  
$$d_{\\min} = \\sqrt{(2 - 1)^2 + (2 - 4)^2} = \\sqrt{1^2 + (-2)^2} = \\sqrt{1 + 4} = \\sqrt{5}\\text{ units}$$

![A4 Q8 Closest Point on y^2 = 2x to (1, 4)](/images/csit/mth117/u4-a4q8-nearest-parabola.svg)

**Final Answer:** Closest point is $(2, 2)$, and the minimum distance is $\\sqrt{5}$ units.`,
      },
      {
        question: 'Use Newton’s method to find $\\sqrt{6}$ correct to eight decimal places.',
        answer: `**Given:** Estimate $\\sqrt{6}$ to 8 decimal places *(radical/index reconstructed from copied assignment text)*.  
**Required:** $\\sqrt{6}$ accurate to 8 decimal places.

**Step 1: Formulate Equation and Iteration Formula**  
Let $x = \\sqrt{6}$, so $x^2 - 6 = 0$. Define:
$$f(x) = x^2 - 6, \\quad f'(x) = 2x$$
Newton’s formula becomes:
$$x_{n+1} = x_n - \\frac{x_n^2 - 6}{2x_n} = \\frac{1}{2}\\left(x_n + \\frac{6}{x_n}\\right)$$

**Step 2: Iterate Starting from $x_0 = 2$**  
- $x_0 = 2.000000000000$
- $x_1 = \\frac{1}{2}\\left(2 + \\frac{6}{2}\\right) = \\frac{1}{2}(2 + 3) = 2.500000000000$
- $x_2 = \\frac{1}{2}\\left(2.5 + \\frac{6}{2.5}\\right) = \\frac{1}{2}(2.5 + 2.4) = 2.450000000000$
- $x_3 = \\frac{1}{2}\\left(2.45 + \\frac{6}{2.45}\\right) = \\frac{1}{2}(2.45 + 2.448979591837) = 2.449489795918$
- $x_4 = \\frac{1}{2}\\left(2.449489795918 + \\frac{6}{2.449489795918}\\right) = 2.449489742783$
- $x_5 = \\frac{1}{2}\\left(2.449489742783 + \\frac{6}{2.449489742783}\\right) = 2.449489742783$

| Iteration | Approximation $x_n$ |
|---|---:|
| $x_0$ | $2.000000000000$ |
| $x_1$ | $2.500000000000$ |
| $x_2$ | $2.450000000000$ |
| $x_3$ | $2.449489795918$ |
| $x_4$ | $2.449489742783$ |
| $x_5$ | $2.449489742783$ |

**Verification:** $(2.44948974)^2 = 5.999999986\\dots \\approx 6$. Since the 9th decimal digit is $2$, rounding to 8 decimal places gives $2.44948974$.

**Final Answer:** $\\sqrt{6} \\approx 2.44948974$.`,
      },
      {
        question: 'Sketch $f(x) = \\frac{x^2}{x + 1}$ using curve-sketching guidelines.',
        answer: `**Given:** $f(x) = \\frac{x^2}{x + 1}$.  
**Required:** Complete curve-sketching analysis and graph.

1. **Domain:** $x + 1 \\neq 0 \\implies x \\neq -1$. Domain: $(-\\infty, -1) \\cup (-1, \\infty)$.
2. **Symmetry:** $f(-x) = \\frac{x^2}{-x + 1}$, which is neither $f(x)$ nor $-f(x)$ (no symmetry).
3. **Intercepts:** $x = 0 \\implies f(0) = 0$. Both intercepts are at $(0, 0)$.
4. **Asymptotes:**
   - **Vertical asymptote:** $x = -1$ (denominator zero, numerator $1 \\neq 0$).
   - **Slant asymptote:** Divide $x^2$ by $x + 1$:
     $$\\frac{x^2}{x + 1} = x - 1 + \\frac{1}{x + 1}$$
     As $x \\to \\pm\\infty$, $\\frac{1}{x+1} \\to 0$, so $y = x - 1$ is the slant asymptote.
5. **First Derivative:**
$$f'(x) = \\frac{2x(x + 1) - x^2(1)}{(x + 1)^2} = \\frac{x^2 + 2x}{(x + 1)^2} = \\frac{x(x + 2)}{(x + 1)^2}$$
Setting $f'(x) = 0$ gives critical numbers $x = -2$ and $x = 0$.

| Interval | Test $x$ | Sign of $f'(x)$ | Behaviour |
|---|---|---|---|
| $(-\\infty, -2)$ | $-3$ | $+$ | Increasing |
| $(-2, -1)$ | $-1.5$ | $-$ | Decreasing |
| $(-1, 0)$ | $-0.5$ | $-$ | Decreasing |
| $(0, \\infty)$ | $1$ | $+$ | Increasing |

   - $f(-2) = \\frac{4}{-1} = -4 \\implies (-2, -4)$ is a **local maximum**.
   - $f(0) = 0 \\implies (0, 0)$ is a **local minimum**.
6. **Second Derivative & Concavity:**
$$f''(x) = \\frac{d}{dx}\\left(x - 1 + (x+1)^{-1}\\right)' = \\frac{d}{dx}\\left(1 - (x+1)^{-2}\\right) = \\frac{2}{(x + 1)^3}$$
   - For $x < -1$, $f''(x) < 0$ (**concave downward**).
   - For $x > -1$, $f''(x) > 0$ (**concave upward**).
   - No inflection point (undefined at $x = -1$).

![A4 Q10 Curve Sketch of f(x) = x^2 / (x + 1)](/images/csit/mth117/u4-a4q10-slant-asymptote.svg)

**Final Answer:** Local maximum $(-2, -4)$; local minimum $(0, 0)$; vertical asymptote $x = -1$; slant asymptote $y = x - 1$; range $(-\\infty, -4] \\cup [0, \\infty)$.`,
      },
    ],
  },
  {
    id: 'csit-2079-mth117-u4-solved',
    programmeId: 'csit',
    curriculumProfileId: 'csit-2079-grading',
    semesterNumber: 1,
    courseId: 'csit-2079-mth117',
    unitId: 'csit-2079-mth117-u4',
    unitNumber: 4,
    resourceType: 'solved_questions',
    title: 'Unit 4 — Additional Examination & Practice Problems (Solved Line-by-Line)',
    summary:
      '10 additional examination-oriented problems covering absolute extrema on closed intervals, inflection points, asymptotes, optimization (box volume, cylinder surface area, minimum distance), and Newton’s method.',
    status: 'published',
    author: 'NEB Notes Nepal Editorial Team',
    updatedAt: UPDATED_AT,
    content: 'Complete worked solutions for Assignment 4 (Applications of Derivatives).',
    questions: [
      {
        question: 'Find the absolute maximum and absolute minimum values of $f(x) = x^3 - 3x^2 + 1$ on the closed interval $[-\\frac{1}{2}, 4]$.',
        answer: `**Concept:** Extreme Value Theorem & Closed Interval Method.

**Step 1: Find critical numbers in $(-\\frac{1}{2}, 4)$**
$$f'(x) = 3x^2 - 6x = 3x(x - 2)$$
Setting $f'(x) = 0$ gives $x = 0$ and $x = 2$ (both lie inside $(-\\frac{1}{2}, 4)$).

**Step 2: Evaluate $f$ at critical numbers and endpoints**
- $f\\left(-\\frac{1}{2}\\right) = \\left(-\\frac{1}{2}\\right)^3 - 3\\left(-\\frac{1}{2}\\right)^2 + 1 = -\\frac{1}{8} - \\frac{3}{4} + 1 = \\frac{1}{8} = 0.125$
- $f(0) = 0 - 0 + 1 = 1$
- $f(2) = 8 - 12 + 1 = -3$
- $f(4) = 64 - 48 + 1 = 17$

**Final Answer:** Absolute maximum is $17$ at $x = 4$; absolute minimum is $-3$ at $x = 2$.`,
      },
      {
        question: 'Find the intervals of concavity and all points of inflection of $f(x) = x^4 - 4x^3 + 10$.',
        answer: `**Step 1: Compute $f'(x)$ and $f''(x)$**
$$f'(x) = 4x^3 - 12x^2$$
$$f''(x) = 12x^2 - 24x = 12x(x - 2)$$

**Step 2: Find candidate inflection numbers**
$$12x(x - 2) = 0 \\implies x = 0, \\quad x = 2$$

**Step 3: Sign chart for $f''(x)$**
- On $(-\\infty, 0)$: test $x = -1 \\implies f''(-1) = 36 > 0$ (concave up).
- On $(0, 2)$: test $x = 1 \\implies f''(1) = -12 < 0$ (concave down).
- On $(2, \\infty)$: test $x = 3 \\implies f''(3) = 36 > 0$ (concave up).

**Step 4: Inflection points**
Concavity changes at both $x = 0$ and $x = 2$:
- $f(0) = 10 \\implies (0, 10)$
- $f(2) = 16 - 32 + 10 = -6 \\implies (2, -6)$

**Final Answer:** Concave upward on $(-\\infty, 0) \\cup (2, \\infty)$; concave downward on $(0, 2)$; inflection points at $(0, 10)$ and $(2, -6)$.`,
      },
      {
        question: 'An open-top rectangular box is to be made from a $12\\text{ cm} \\times 12\\text{ cm}$ square piece of cardboard by cutting equal squares of side $x$ from each corner and folding up the sides. Find the value of $x$ that maximizes the volume.',
        answer: `**Given:** Square sheet $12\\text{ cm} \\times 12\\text{ cm}$.  
**Variables:** Let $x$ be the side of each cut corner square (in cm).  
**Dimensions of Box:** Base is $(12 - 2x) \\times (12 - 2x)$, height is $x$.  
**Feasible Domain:** $0 < x < 6$.

**Step 1: Objective Function**
$$V(x) = x(12 - 2x)^2 = x(144 - 48x + 4x^2) = 4x^3 - 48x^2 + 144x$$

**Step 2: Differentiate and Solve $V'(x) = 0$**
$$V'(x) = 12x^2 - 96x + 144 = 12(x^2 - 8x + 12) = 12(x - 2)(x - 6)$$
Setting $V'(x) = 0$ gives $x = 2$ or $x = 6$. Only $x = 2$ lies in $(0, 6)$.

**Step 3: Verify Maximum**
$$V''(x) = 24x - 96 \\implies V''(2) = 48 - 96 = -48 < 0$$
Thus $x = 2\\text{ cm}$ gives a maximum.
$$V(2) = 2(12 - 4)^2 = 2(64) = 128\\text{ cm}^3$$

**Final Answer:** Cut squares of side $x = 2\\text{ cm}$ for a maximum volume of $128\\text{ cm}^3$.`,
      },
      {
        question: 'A cylindrical can without a top is to hold $1000\\text{ cm}^3$ of liquid. Find the radius $r$ and height $h$ that minimize the surface area of material used.',
        answer: `**Given:** Volume $V = \\pi r^2 h = 1000\\text{ cm}^3$.  
**Constraint:** $h = \\frac{1000}{\\pi r^2}$, with $r > 0$.

**Step 1: Objective Function (Open-Top Surface Area)**
$$S = \\pi r^2 + 2\\pi r h = \\pi r^2 + 2\\pi r\\left(\\frac{1000}{\\pi r^2}\\right) = \\pi r^2 + \\frac{2000}{r}$$

**Step 2: Differentiate and Find Critical Point**
$$S'(r) = 2\\pi r - \\frac{2000}{r^2}$$
Set $S'(r) = 0$:
$$2\\pi r = \\frac{2000}{r^2} \\implies r^3 = \\frac{1000}{\\pi} \\implies r = \\frac{10}{\\pi^{1/3}} \\approx 6.8278\\text{ cm}$$

**Step 3: Find $h$ and Verify Minimum**
$$h = \\frac{1000}{\\pi r^2} = \\frac{r^3 \\pi}{\\pi r^2} = r = \\frac{10}{\\pi^{1/3}} \\approx 6.8278\\text{ cm}$$
$$S''(r) = 2\\pi + \\frac{4000}{r^3} > 0 \\quad \\text{for all } r > 0$$

**Final Answer:** Minimum material occurs when $r = h = \\frac{10}{\\sqrt[3]{\\pi}} \\approx 6.83\\text{ cm}$.`,
      },
      {
        question: 'Find the dimensions of the rectangle of largest area that can be inscribed in a semicircle of radius $R$.',
        answer: `**Setup:** Place the semicircle $y = \\sqrt{R^2 - x^2}$ centered at the origin, $-R \\le x \\le R$.  
Let the upper right corner of the rectangle be $(x, y)$ with $0 < x < R$. Then width $= 2x$ and height $= y = \\sqrt{R^2 - x^2}$.

**Step 1: Objective Function**
$$A(x) = 2x\\sqrt{R^2 - x^2}$$
(Equivalently, maximize $f(x) = A^2 = 4x^2(R^2 - x^2) = 4R^2 x^2 - 4x^4$.)

**Step 2: Differentiate $f(x)$**
$$f'(x) = 8R^2 x - 16x^3 = 8x(R^2 - 2x^2)$$
Setting $f'(x) = 0$ for $x > 0$:
$$x^2 = \\frac{R^2}{2} \\implies x = \\frac{R}{\\sqrt{2}}$$

**Step 3: Height & Maximum Area**
$$y = \\sqrt{R^2 - \\frac{R^2}{2}} = \\frac{R}{\\sqrt{2}}$$
$$A_{\\max} = 2\\left(\\frac{R}{\\sqrt{2}}\\right)\\left(\\frac{R}{\\sqrt{2}}\\right) = R^2$$
Check $f''(R/\\sqrt{2}) = 8R^2 - 48(R^2/2) = -16R^2 < 0$ (maximum).

**Final Answer:** Width $= \\sqrt{2}R$, height $= \\frac{R}{\\sqrt{2}}$, maximum area $= R^2$.`,
      },
      {
        question: 'Use Newton’s method with initial approximation $x_1 = 1$ to find $x_3$, the third approximation to the root of $\\cos x = x$.',
        answer: `**Given:** $\\cos x = x \\implies f(x) = \\cos x - x = 0$, $x_1 = 1$ (in radians).  
**Derivative:** $f'(x) = -\\sin x - 1$.

**Step 1: Calculate $x_2$**
$$f(1) = \\cos(1) - 1 \\approx 0.5403023059 - 1 = -0.4596976941$$
$$f'(1) = -\\sin(1) - 1 \\approx -0.8414709848 - 1 = -1.8414709848$$
$$x_2 = 1 - \\frac{-0.4596976941}{-1.8414709848} \\approx 1 - 0.2496361322 = 0.7503638678$$

**Step 2: Calculate $x_3$**
$$f(0.7503638678) = \\cos(0.7503638678) - 0.7503638678 \\approx 0.7314424803 - 0.7503638678 = -0.0189213875$$
$$f'(0.7503638678) = -\\sin(0.7503638678) - 1 \\approx -0.6819037669 - 1 = -1.6819037669$$
$$x_3 = 0.7503638678 - \\frac{-0.0189213875}{-1.6819037669} \\approx 0.7391128909$$

**Final Answer:** $x_3 \\approx 0.73911289$ radians.`,
      },
      {
        question: 'Find two positive numbers whose product is $100$ and whose sum is a minimum.',
        answer: `**Variables:** Let the positive numbers be $x > 0$ and $y > 0$.  
**Constraint:** $xy = 100 \\implies y = \\frac{100}{x}$.

**Step 1: Objective Function**
$$S(x) = x + \\frac{100}{x}, \\quad x > 0$$

**Step 2: Differentiate and Solve**
$$S'(x) = 1 - \\frac{100}{x^2} = 0 \\implies x^2 = 100 \\implies x = 10 \\text{ (since } x > 0\\text{)}$$
Then $y = \\frac{100}{10} = 10$.

**Step 3: Verify Minimum**
$$S''(x) = \\frac{200}{x^3} \\implies S''(10) = 0.2 > 0$$

**Final Answer:** The two numbers are $10$ and $10$ (minimum sum $= 20$).`,
      },
      {
        question: 'Classify the critical numbers of $f(x) = x e^{-x}$ and find its inflection point.',
        answer: `**Step 1: First Derivative**
$$f'(x) = 1\\cdot e^{-x} + x(-e^{-x}) = (1 - x)e^{-x}$$
Since $e^{-x} > 0$ for all $x$, $f'(x) = 0 \\implies x = 1$.
- For $x < 1$, $f'(x) > 0$ (increasing).
- For $x > 1$, $f'(x) < 0$ (decreasing).
Thus $(1, e^{-1})$ is a **local (and absolute) maximum**.

**Step 2: Second Derivative**
$$f''(x) = -e^{-x} + (1 - x)(-e^{-x}) = (x - 2)e^{-x}$$
Setting $f''(x) = 0$ gives $x = 2$.
- For $x < 2$, $f''(x) < 0$ (concave down).
- For $x > 2$, $f''(x) > 0$ (concave up).
Thus $(2, 2e^{-2})$ is a **point of inflection**.

**Final Answer:** Local/absolute maximum at $(1, 1/e)$; point of inflection at $(2, 2/e^2)$.`,
      },
      {
        question: 'Show why Newton’s method fails for $f(x) = x^3 - 3x + 6$ if the initial guess is $x_1 = 1$.',
        answer: `**Step 1: Compute $f'(x)$**
$$f(x) = x^3 - 3x + 6 \\implies f'(x) = 3x^2 - 3$$

**Step 2: Evaluate $f'(1)$**
$$f'(1) = 3(1)^2 - 3 = 0$$

**Step 3: Conclusion**
In Newton’s formula $x_2 = x_1 - \\frac{f(x_1)}{f'(x_1)}$, we would divide by $f'(1) = 0$, which is undefined. Geometrically, the tangent line at $(1, 4)$ is horizontal and never intersects the $x$-axis.

**Final Answer:** Newton’s method fails at $x_1 = 1$ because $f'(1) = 0$ (horizontal tangent).`,
      },
      {
        question: 'Find the local extrema of $f(x) = x + \\frac{4}{x}$ using the Second Derivative Test.',
        answer: `**Domain:** $x \\neq 0$.

**Step 1: First Derivative**
$$f'(x) = 1 - \\frac{4}{x^2} = \\frac{x^2 - 4}{x^2}$$
Setting $f'(x) = 0$ gives $x^2 = 4 \\implies x = -2$ and $x = 2$.

**Step 2: Second Derivative Test**
$$f''(x) = \\frac{8}{x^3}$$
- At $x = -2$: $f''(-2) = \\frac{8}{-8} = -1 < 0 \\implies$ **local maximum** at $(-2, -4)$.
- At $x = 2$: $f''(2) = \\frac{8}{8} = 1 > 0 \\implies$ **local minimum** at $(2, 4)$.

**Final Answer:** Local maximum $-4$ at $x = -2$; local minimum $4$ at $x = 2$.`,
      },
    ],
  },
  {
    id: 'csit-2079-mth117-u4-important',
    programmeId: 'csit',
    curriculumProfileId: 'csit-2079-grading',
    semesterNumber: 1,
    courseId: 'csit-2079-mth117',
    unitId: 'csit-2079-mth117-u4',
    unitNumber: 4,
    resourceType: 'important_questions',
    title: 'Unit 4 — Formula Sheet, Common Mistakes & Quick Revision',
    summary:
      'High-yield revision summary of all Unit 4 theorems, derivative tests, asymptote rules, Newton’s method formula, and common examination mistakes.',
    status: 'published',
    author: 'NEB Notes Nepal Editorial Team',
    updatedAt: UPDATED_AT,
    content: `## Unit 4 Quick-Reference Formula Sheet

| Concept | Formula / Condition | Key Interpretation |
|---|---|---|
| **Critical Number** | $c \\in \\text{Dom}(f)$ with $f'(c) = 0$ or $f'(c)$ DNE | Candidate location for local extremum |
| **Monotonicity** | $f'(x) > 0 \\implies$ increasing; $f'(x) < 0 \\implies$ decreasing | Determined by sign chart of $f'$ |
| **First Derivative Test** | $+ \\to -$ at $c$: local max; $- \\to +$ at $c$: local min | Works even when $f''(c) = 0$ |
| **Second Derivative Test** | $f'(c) = 0$ and $f''(c) > 0 \\implies$ min; $f''(c) < 0 \\implies$ max | Inconclusive if $f''(c) = 0$ |
| **Concavity** | $f''(x) > 0 \\implies$ concave up; $f''(x) < 0 \\implies$ concave down | Shape of curve relative to tangents |
| **Inflection Point** | $f$ continuous at $c$ and $f''$ changes sign across $c$ | $f''(c) = 0$ alone is NOT sufficient |
| **Slant Asymptote** | $\\frac{P(x)}{Q(x)} = (mx + b) + \\frac{R(x)}{Q(x)}$ with $\\deg R < \\deg Q$ | Occurs when $\\deg P = \\deg Q + 1$ |
| **Newton’s Method** | $x_{n+1} = x_n - \\frac{f(x_n)}{f'(x_n)}$ ($f'(x_n) \\neq 0$) | Rapid root approximation via tangents |

---

## Common Mistakes to Avoid in Exams
1. **Assuming every critical point is an extremum:** For $f(x) = x^3$, $f'(0) = 0$, but $f'$ does not change sign—$(0,0)$ is an inflection point, not an extremum.
2. **Assuming $f''(c) = 0$ guarantees an inflection point:** For $f(x) = x^4$, $f''(0) = 0$, but $f''(x) = 12x^2 \\ge 0$ does not change sign.
3. **Treating vertical asymptotes as inflection points:** Concavity may change across $x = a$, but if $f$ is not defined at $a$, $(a, f(a))$ does not exist.
4. **Confusing iteration index in Newton’s method:** If $x_1$ is the starting guess, $x_3$ is the *second update*, not the third update.
5. **Rounding Newton iterates too early:** Keep full precision during intermediate steps and round only at the end.
6. **Forgetting to verify maximum/minimum in optimization:** Always confirm with $f''$ or a sign chart and include units.`,
  },
  {
    id: 'csit-2079-mth117-u4-mcqs',
    programmeId: 'csit',
    curriculumProfileId: 'csit-2079-grading',
    semesterNumber: 1,
    courseId: 'csit-2079-mth117',
    unitId: 'csit-2079-mth117-u4',
    unitNumber: 4,
    resourceType: 'mcqs',
    title: 'Unit 4 — Practice MCQs with Answers & Explanations',
    summary:
      '12 multiple-choice questions testing curve sketching, critical numbers, derivative tests, concavity, optimization, and Newton’s method.',
    status: 'published',
    author: 'NEB Notes Nepal Editorial Team',
    updatedAt: UPDATED_AT,
    content: 'Complete worked solutions for Assignment 4 (Applications of Derivatives).',
    questions: [
      {
        question: 'If $f\'(x) > 0$ on an interval $(a, b)$, then $f(x)$ on $(a, b)$ is:',
        options: ['Decreasing', 'Increasing', 'Constant', 'Concave downward'],
        correctIndex: 1,
        answer: 'A positive first derivative $f\'(x) > 0$ on an interval implies that $f(x)$ is strictly increasing on that interval.',
      },
      {
        question: 'For $f(x) = \\frac{2x^2}{x^2 - 1}$, what are the vertical and horizontal asymptotes?',
        options: [
          'Vertical: x = ±1; Horizontal: y = 2',
          'Vertical: x = 0; Horizontal: y = 1',
          'Vertical: x = ±2; Horizontal: y = 0',
          'Vertical: x = 1; Horizontal: y = -2',
        ],
        correctIndex: 0,
        answer: 'The denominator $x^2 - 1 = 0$ gives vertical asymptotes $x = \\pm 1$, and $\\lim_{x\\to\\pm\\infty} \\frac{2x^2}{x^2-1} = 2$ gives horizontal asymptote $y = 2$.',
      },
      {
        question: 'If $f\'(c) = 0$ and $f\'\'(c) < 0$, then at $x = c$ the function $f$ has a:',
        options: ['Local minimum', 'Point of inflection', 'Local maximum', 'Vertical asymptote'],
        correctIndex: 2,
        answer: 'By the Second Derivative Test, $f\'(c) = 0$ and $f\'\'(c) < 0$ (concave downward) indicates a local maximum.',
      },
      {
        question: 'If $f\'(c) = 0$ and $f\'\'(c) = 0$, the Second Derivative Test is:',
        options: [
          'Guaranteed to give a local minimum',
          'Guaranteed to give an inflection point',
          'Inconclusive',
          'Guaranteed to give a local maximum',
        ],
        correctIndex: 2,
        answer: 'When $f\'\'(c) = 0$, the Second Derivative Test is inconclusive; you must use the First Derivative Test.',
      },
      {
        question: 'Which statement is true for $f(x) = x^3 + x$?',
        options: [
          'It has a local maximum at x = 0',
          'It is strictly increasing everywhere with inflection point (0, 0)',
          'It has a vertical asymptote at x = 0',
          'It is an even function',
        ],
        correctIndex: 1,
        answer: '$f\'(x) = 3x^2 + 1 > 0$ for all $x$ (strictly increasing everywhere), and $f\'\'(x) = 6x$ changes sign at $x = 0$, giving inflection point $(0,0)$.',
      },
      {
        question: 'The slant asymptote of $f(x) = \\frac{x^2}{x + 1}$ is:',
        options: ['y = x + 1', 'y = x', 'y = x - 1', 'y = 2x - 1'],
        correctIndex: 2,
        answer: 'Long division gives $\\frac{x^2}{x+1} = x - 1 + \\frac{1}{x+1}$, so the slant asymptote is $y = x - 1$.',
      },
      {
        question: 'In Newton’s method, the iteration formula is:',
        options: [
          'xₙ₊₁ = xₙ + f(xₙ) / f\'(xₙ)',
          'xₙ₊₁ = xₙ - f\'(xₙ) / f(xₙ)',
          'xₙ₊₁ = xₙ - f(xₙ) / f\'(xₙ)',
          'xₙ₊₁ = f(xₙ) - xₙ / f\'(xₙ)',
        ],
        correctIndex: 2,
        answer: 'Newton’s method updates $x_{n+1} = x_n - \\frac{f(x_n)}{f\'(x_n)}$, derived from the $x$-intercept of the tangent line.',
      },
      {
        question: 'Newton’s method fails immediately at $x_n$ if:',
        options: ['f(xₙ) > 0', 'f\'(xₙ) = 0', 'f\'\'(xₙ) = 0', 'xₙ is negative'],
        correctIndex: 1,
        answer: 'If $f\'(x_n) = 0$, division by zero occurs in $\\frac{f(x_n)}{f\'(x_n)}$ because the tangent line is horizontal.',
      },
      {
        question: 'A rectangular field bordering a straight river is fenced on 3 sides using $1200\\text{ m}$ of fencing. The maximum possible area is:',
        options: ['90,000 m²', '120,000 m²', '180,000 m²', '360,000 m²'],
        correctIndex: 2,
        answer: 'With $2x + y = 1200$, $A(x) = 1200x - 2x^2$ peaks at $x = 300\\text{ m}, y = 600\\text{ m}$, giving $A = 180{,}000\\text{ m}^2$.',
      },
      {
        question: 'For $f(x) = 3x^4 - 4x^3 - 12x^2 + 5$, the critical numbers are:',
        options: ['x = -1, 0, 2', 'x = -2, 0, 1', 'x = 0, 1, 2', 'x = -1, 1, 2'],
        correctIndex: 0,
        answer: '$f\'(x) = 12x^3 - 12x^2 - 24x = 12x(x - 2)(x + 1) = 0$, so $x = -1, 0, 2$.',
      },
      {
        question: 'Which condition guarantees that a continuous function $f$ attains an absolute maximum and minimum on $[a, b]$?',
        options: [
          'Fermat’s Theorem',
          'Mean Value Theorem',
          'Extreme Value Theorem',
          'Newton’s Theorem',
        ],
        correctIndex: 2,
        answer: 'The Extreme Value Theorem states that a continuous function on a closed, bounded interval $[a, b]$ attains both an absolute maximum and an absolute minimum.',
      },
      {
        question: 'The point on the parabola $y^2 = 2x$ closest to $(1, 4)$ is:',
        options: ['(0, 0)', '(2, 2)', '(8, 4)', '(0.5, 1)'],
        correctIndex: 1,
        answer: 'Minimizing $D(y) = (y^2/2 - 1)^2 + (y - 4)^2$ gives $D\'(y) = y^3 - 8 = 0 \\implies y = 2, x = 2$.',
      },
    ],
  },
];
