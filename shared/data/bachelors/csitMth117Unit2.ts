import { BachelorCourseResource } from '../../types/bachelors';

const UPDATED_AT = '2026-12-03T00:00:00.000Z';

export const MTH117_UNIT2_RESOURCES: BachelorCourseResource[] = [
  {
    id: 'csit-2079-mth117-u2-notes',
    programmeId: 'csit',
    curriculumProfileId: 'csit-2079-grading',
    semesterNumber: 1,
    courseId: 'csit-2079-mth117',
    unitId: 'csit-2079-mth117-u2',
    unitNumber: 2,
    resourceType: 'notes',
    title: 'Unit 2 — Limits and Continuity: Complete Notes & Concepts',
    summary:
      'Comprehensive lecture notes for MTH117 Unit 2 covering intuitive and precise epsilon-delta limits, one-sided limits, limit laws, limits at infinity, continuity (point, interval, piecewise, discontinuities), and vertical, horizontal, and slant asymptotes.',
    status: 'published',
    author: 'NEB Notes Nepal Editorial Team',
    updatedAt: UPDATED_AT,
    content: `## Unit Overview

**Course:** Mathematics-I (MTH117) — B.Sc. CSIT First Semester (3 Credit Hours, Theory)  
**Unit 2:** Limits and Continuity (4 Lecture Hours)  
**Prescribed Topics:** Precise definition of limit, Limits at infinity, Continuity, Horizontal asymptotes, Vertical asymptotes, Slant asymptotes.

### Learning Objectives
After studying this unit, you will be able to:
- Explain the difference between the limit $\\lim_{x\\to a} f(x)$ and the function value $f(a)$, and test existence using **one-sided limits**.
- State and apply the **precise $\\varepsilon$–$\\delta$ definition of a limit** to prove limits rigorously.
- Evaluate limits using **Limit Laws**, factoring, rationalization, standard trigonometric limits, and **limits at infinity**.
- Verify **continuity** at a point, on an interval $[a, b]$, and at piecewise joining points, and classify **removable, jump, and infinite discontinuities**.
- Find and interpret **horizontal, vertical, and slant (oblique) asymptotes** using limits.

---

## Section A — Introduction to Limits & One-Sided Limits

The statement $\\lim_{x \\to a} f(x) = L$ means that $f(x)$ can be made arbitrarily close to $L$ by taking $x$ sufficiently close to $a$ (with **$x \\neq a$**). Whether $f(a)$ is defined or equals $L$ does not affect the limit!

- **Left-hand limit:** $\\lim_{x \\to a^-} f(x)$ (approaching $a$ through values $x < a$).
- **Right-hand limit:** $\\lim_{x \\to a^+} f(x)$ (approaching $a$ through values $x > a$).
- **Existence Theorem:** $\\lim_{x \\to a} f(x) = L \\iff \\lim_{x \\to a^-} f(x) = L \\text{ and } \\lim_{x \\to a^+} f(x) = L$.

---

## Section B — Precise Definition of Limit ($\\varepsilon$–$\\delta$ Definition)

Let $f$ be defined on an open interval containing $a$ (except possibly at $a$ itself). We write:

$$\\lim_{x \\to a} f(x) = L$$

if for every $\\varepsilon > 0$, there exists a $\\delta > 0$ such that:

$$0 < |x - a| < \\delta \\implies |f(x) - L| < \\varepsilon$$

- **$\\varepsilon$ (epsilon):** Tolerance on the vertical axis around $L$ ($L - \\varepsilon < f(x) < L + \\varepsilon$).
- **$\\delta$ (delta):** Tolerance on the horizontal axis around $a$ ($a - \\delta < x < a + \\delta$, with $x \\neq a$).

![Precise epsilon-delta definition of limit around (a, L)](/images/csit/mth117/u2-epsilon-delta.svg)

### Worked $\\varepsilon$–$\\delta$ Proof (Linear): Prove $\\lim_{x \\to 2} (2x + 1) = 5$
1. **Scratchwork:** We want $|(2x + 1) - 5| < \\varepsilon$, i.e., $|2x - 4| = 2|x - 2| < \\varepsilon \\iff |x - 2| < \\frac{\\varepsilon}{2}$.
2. **Formal Proof:** Given $\\varepsilon > 0$, choose $\\delta = \\frac{\\varepsilon}{2} > 0$. Whenever $0 < |x - 2| < \\delta$, we have:
   $$|(2x + 1) - 5| = |2x - 4| = 2|x - 2| < 2\\delta = 2\\left(\\frac{\\varepsilon}{2}\\right) = \\varepsilon$$
   Hence $\\lim_{x \\to 2}(2x + 1) = 5$.

---

## Section C — Limit Laws & Standard Limits

Assuming $\\lim_{x\\to a} f(x)$ and $\\lim_{x\\to a} g(x)$ both exist:
- **Sum/Difference:** $\\lim [f(x) \\pm g(x)] = \\lim f(x) \\pm \\lim g(x)$
- **Product:** $\\lim [f(x)g(x)] = (\\lim f(x))(\\lim g(x))$
- **Quotient:** $\\lim \\frac{f(x)}{g(x)} = \\frac{\\lim f(x)}{\\lim g(x)}$ provided $\\lim g(x) \\neq 0$
- **Power / Root:** $\\lim [f(x)]^n = [\\lim f(x)]^n$

### Essential Standard Limits (angles in radians)
$$\\lim_{x \\to 0} \\frac{\\sin x}{x} = 1, \\qquad \\lim_{x \\to 0} \\frac{1 - \\cos x}{x^2} = \\frac{1}{2}, \\qquad \\lim_{u \\to 0} (1 + u)^{1/u} = e, \\qquad \\lim_{u \\to 0} \\frac{\\ln(1 + u)}{u} = 1$$

---

## Section D — Limits at Infinity

Limits as $x \\to \\infty$ or $x \\to -\\infty$ describe the **end behaviour** of a function. For rational functions, divide numerator and denominator by the highest power of $x$ in the denominator, noting that for $r > 0$, $\\lim_{x \\to \\pm\\infty} \\frac{1}{x^r} = 0$.

---

## Section E — Continuity

A function $f$ is **continuous at $x = a$** if all three conditions hold:
1. $f(a)$ is **defined**.
2. $\\lim_{x \\to a} f(x)$ **exists** (LHL $=$ RHL).
3. $\\lim_{x \\to a} f(x) = f(a)$.

On a **closed interval $[a, b]$**, $f$ is continuous if it is continuous at every interior point $(a, b)$, **right-continuous** at $a$ ($\\lim_{x\\to a^+} f(x) = f(a)$), and **left-continuous** at $b$ ($\\lim_{x\\to b^-} f(x) = f(b)$).

![Three types of discontinuity: removable, jump, and infinite](/images/csit/mth117/u2-discontinuities.svg)

---

## Section F, G & H — Horizontal, Vertical, and Slant Asymptotes

| Asymptote Type | Exact Limit Definition | How to Find for Rational $P(x)/Q(x)$ |
|---|---|---|
| **Vertical** ($x = a$) | $\\lim_{x \\to a^-} f(x) = \\pm\\infty$ or $\\lim_{x \\to a^+} f(x) = \\pm\\infty$ | $Q(a) = 0$ and $P(a) \\neq 0$ (after cancelling common factors) |
| **Horizontal** ($y = L$) | $\\lim_{x \\to \\infty} f(x) = L$ or $\\lim_{x \\to -\\infty} f(x) = L$ | $\\deg P < \\deg Q \\implies y = 0$; $\\deg P = \\deg Q \\implies y = \\frac{\\text{lead } P}{\\text{lead } Q}$ |
| **Slant / Oblique** ($y = mx + b$, $m \\neq 0$) | $\\lim_{x \\to \\pm\\infty} [f(x) - (mx + b)] = 0$ | $\\deg P = \\deg Q + 1$; divide $P(x) \\div Q(x)$ to get $(mx + b) + \\frac{R(x)}{Q(x)}$ |

---

## References
- James Stewart, *Calculus: Early Transcendentals*, 7th Edition, Cengage Learning.
- George B. Thomas Jr., *Thomas’ Calculus*, 12th Edition, Addison Wesley.`,
  },
  {
    id: 'csit-2079-mth117-u2-assignments',
    programmeId: 'csit',
    curriculumProfileId: 'csit-2079-grading',
    semesterNumber: 1,
    courseId: 'csit-2079-mth117',
    unitId: 'csit-2079-mth117-u2',
    unitNumber: 2,
    resourceType: 'assignments',
    title: 'Unit 2 — Assignment 2: Primary Questions & Line-by-Line Solutions',
    summary:
      'All 11 supplied primary questions from Assignment 2 (Limits and Continuity) preserved in exact order with complete line-by-line working, transparent notes on copied symbols, and static graphs.',
    status: 'published',
    author: 'NEB Notes Nepal Editorial Team',
    updatedAt: UPDATED_AT,
    content: '',
    questions: [
      {
        question: 'Prove that $\\lim_{x \\to 0} \\frac{|x|}{x}$ does not exist.',
        answer: `**Given:** $f(x) = \\frac{|x|}{x}$, $x \\neq 0$.

**Step 1: Rewrite $|x|$ piecewise**
$$|x| = \\begin{cases} -x, & x < 0 \\\\ x, & x \\ge 0 \\end{cases}$$

**Step 2: Left-hand limit ($x \\to 0^-$)**
$$\\lim_{x \\to 0^-} \\frac{|x|}{x} = \\lim_{x \\to 0^-} \\frac{-x}{x} = \\lim_{x \\to 0^-} (-1) = -1$$

**Step 3: Right-hand limit ($x \\to 0^+$)**
$$\\lim_{x \\to 0^+} \\frac{|x|}{x} = \\lim_{x \\to 0^+} \\frac{x}{x} = \\lim_{x \\to 0^+} (1) = 1$$

**Step 4: Compare one-sided limits**  
Since $-1 \\neq 1$, the left-hand and right-hand limits are unequal.

![A2 Q1 Graph of |x|/x showing jump at x = 0](/images/csit/mth117/u2-a2q1-signum.svg)

**Final Answer:** $\\lim_{x \\to 0} \\frac{|x|}{x}$ does not exist.`,
      },
      {
        question: 'Define continuity and show that $f(x) = 1 - \\sqrt{1 - x^2}$ is continuous on $[-1, 1]$.',
        answer: `**Note:** Assumes $f(x) = 1 - \\sqrt{1 - x^2}$ *(copied radical formatting was imperfect; if the original is $\\sqrt{1 - x^2}$, the method and conclusion are identical)*.

**Definition:** A function $f$ is continuous at $x = a$ if (1) $f(a)$ exists, (2) $\\lim_{x\\to a} f(x)$ exists, and (3) $\\lim_{x\\to a} f(x) = f(a)$.

**Step 1: Continuity on the open interval $(-1, 1)$**  
For $x \\in (-1, 1)$, $1 - x^2 > 0$. The polynomial $1 - x^2$ is continuous everywhere, and $\\sqrt{u}$ is continuous on $[0, \\infty)$. By composition and difference of continuous functions, $1 - \\sqrt{1 - x^2}$ is continuous at every $a \\in (-1, 1)$.

**Step 2: Endpoint continuity**
- At $x = -1$: $\\lim_{x \\to -1^+} \\big(1 - \\sqrt{1 - x^2}\\big) = 1 - \\sqrt{0} = 1 = f(-1)$ (right-continuous).
- At $x = 1$: $\\lim_{x \\to 1^-} \\big(1 - \\sqrt{1 - x^2}\\big) = 1 - \\sqrt{0} = 1 = f(1)$ (left-continuous).

![A2 Q2 Graph of 1 - sqrt(1 - x^2) on [-1, 1]](/images/csit/mth117/u2-a2q2-cont.svg)

**Final Answer:** $f(x)$ is continuous on $[-1, 1]$.`,
      },
      {
        question: 'Prove that $\\lim_{x \\to 2} \\frac{|x - 2|}{x - 2}$ does not exist.',
        answer: `**Step 1: Piecewise form around $x = 2$**  
- For $x < 2$: $x - 2 < 0 \\implies |x - 2| = -(x - 2)$.
- For $x > 2$: $x - 2 > 0 \\implies |x - 2| = x - 2$.

**Step 2: Compute one-sided limits**
$$\\lim_{x \\to 2^-} \\frac{|x - 2|}{x - 2} = \\lim_{x \\to 2^-} \\frac{-(x - 2)}{x - 2} = -1$$
$$\\lim_{x \\to 2^+} \\frac{|x - 2|}{x - 2} = \\lim_{x \\to 2^+} \\frac{x - 2}{x - 2} = 1$$

Since LHL $(-1) \\neq$ RHL $(1)$, the two-sided limit does not exist.

**Final Answer:** $\\lim_{x \\to 2} \\frac{|x - 2|}{x - 2}$ does not exist.`,
      },
      {
        question: 'Find the horizontal and vertical asymptotes of $f(x) = \\frac{2x^2 + 1}{3x - 5}$.',
        answer: `**Step 1: Vertical Asymptote**  
Set denominator equal to zero:
$$3x - 5 = 0 \\implies x = \\frac{5}{3}$$
Check numerator at $x = \\frac{5}{3}$: $2\\left(\\frac{5}{3}\\right)^2 + 1 = \\frac{50}{9} + 1 = \\frac{59}{9} \\neq 0$.  
Thus $x = \\frac{5}{3}$ is a vertical asymptote.

**Step 2: Horizontal / Slant Asymptote**  
Since $\\deg(\\text{numerator}) = 2 > \\deg(\\text{denominator}) = 1$, there is **no horizontal asymptote**. Because $2 = 1 + 1$, perform polynomial long division to find the slant asymptote:
$$\\frac{2x^2 + 1}{3x - 5} = \\frac{2}{3}x + \\frac{10}{9} + \\frac{59/9}{3x - 5}$$
As $x \\to \\pm\\infty$, $\\frac{59/9}{3x - 5} \\to 0$, so $y = \\frac{2}{3}x + \\frac{10}{9}$ is a slant asymptote.

![A2 Q4 Graph of (2x^2+1)/(3x-5) with V.A. and slant asymptote](/images/csit/mth117/u2-a2q4-slant.svg)

**Final Answer:** Vertical asymptote: $x = \\frac{5}{3}$; no horizontal asymptote; slant asymptote: $y = \\frac{2}{3}x + \\frac{10}{9}$.`,
      },
      {
        question: 'Evaluate $\\lim_{x \\to 0} (1 + \\sin 4x)^{\\cot x}$.',
        answer: `**Note:** The pasted question omitted the limit subscript; $x \\to 0$ is the standard intended form ($1^\\infty$ indeterminate form).

**Step 1: Take natural logarithms**  
Let $L = \\lim_{x \\to 0} (1 + \\sin 4x)^{\\cot x}$. Assuming the limit exists and is positive:
$$\\ln L = \\lim_{x \\to 0} \\Big[\\cot x \\cdot \\ln(1 + \\sin 4x)\\Big]$$

**Step 2: Rewrite using standard limits $\\frac{\\ln(1+u)}{u} \\to 1$ and $\\frac{\\sin u}{u} \\to 1$**
$$\\ln L = \\lim_{x \\to 0} \\left[\\frac{\\ln(1 + \\sin 4x)}{\\sin 4x} \\cdot \\sin 4x \\cdot \\cot x\\right]$$
Rewrite $\\sin 4x \\cdot \\cot x = 4\\cdot \\frac{\\sin 4x}{4x}\\cdot \\frac{x}{\\tan x} = 4\\cdot \\frac{\\sin 4x}{4x}\\cdot \\frac{x}{\\sin x}\\cdot \\cos x$:
- $\\lim_{x \\to 0} \\frac{\\ln(1 + \\sin 4x)}{\\sin 4x} = 1$
- $\\lim_{x \\to 0} \\frac{\\sin 4x}{4x} = 1$
- $\\lim_{x \\to 0} \\frac{x}{\\sin x}\\cos x = 1 \\cdot 1 = 1$

Therefore:
$$\\ln L = 1 \\cdot 4 \\cdot 1 \\cdot 1 = 4 \\implies L = e^4$$

**Final Answer:** $e^4 \\approx 54.59815$.`,
      },
      {
        question: 'Show that $f(x) = 5 - \\sqrt{9 - x^2}$ is continuous on $[-3, 3]$.',
        answer: `**Note:** Assumes $f(x) = 5 - \\sqrt{9 - x^2}$.

**Step 1:** For $x \\in [-3, 3]$, $9 - x^2 \\ge 0$, so $\\sqrt{9 - x^2}$ is real-valued.  
**Step 2:** $9 - x^2$ is a polynomial (continuous on $\\mathbb{R}$) and $\\sqrt{u}$ is continuous on $[0, \\infty)$, so $\\sqrt{9 - x^2}$ and $5 - \\sqrt{9 - x^2}$ are continuous on $(-3, 3)$.  
**Step 3:** At the endpoints:
- $\\lim_{x \\to -3^+} (5 - \\sqrt{9 - x^2}) = 5 - 0 = 5 = f(-3)$
- $\\lim_{x \\to 3^-} (5 - \\sqrt{9 - x^2}) = 5 - 0 = 5 = f(3)$

![A2 Q6 Graph of 5 - sqrt(9 - x^2) on [-3, 3]](/images/csit/mth117/u2-a2q6-cont.svg)

**Final Answer:** $f$ is continuous on $[-3, 3]$.`,
      },
      {
        question: 'Use continuity to evaluate the limit involving $\\frac{5 + \\sqrt{x}}{5 + x}$ as $x \\to a$.',
        answer: `**Note on Missing Subscript:** The copied text lost the approach value $a$ after the limit symbol. Below is the exact general result for any $a \\ge 0$ (and conditional examples).

**Step 1: Check continuity**  
For $a \\ge 0$, both $5 + \\sqrt{x}$ and $5 + x$ are continuous at $x = a$, and the denominator $5 + a \\ge 5 > 0$.

**Step 2: Evaluate by continuity (direct substitution)**
$$\\lim_{x \\to a} \\frac{5 + \\sqrt{x}}{5 + x} = \\frac{5 + \\sqrt{a}}{5 + a}, \\qquad a \\ge 0$$

- *Conditional example:* If $a = 4$, the limit is $\\frac{5 + \\sqrt{4}}{5 + 4} = \\frac{7}{9}$. If $a = 0$, the limit is $\\frac{5}{5} = 1$.

**Final Answer:** $\\frac{5 + \\sqrt{a}}{5 + a}$ for $a \\ge 0$ ($\\frac{7}{9}$ if $a = 4$).`,
      },
      {
        question: 'Find the asymptotes of $f(x) = \\frac{2x^2 - 3x}{4x + 2}$.',
        answer: `**Step 1: Vertical Asymptote**  
$$4x + 2 = 0 \\implies x = -\\frac{1}{2}$$
At $x = -\\frac{1}{2}$, the numerator is $2\\left(-\\frac{1}{2}\\right)^2 - 3\\left(-\\frac{1}{2}\\right) = \\frac{1}{2} + \\frac{3}{2} = 2 \\neq 0$. Thus $x = -\\frac{1}{2}$ is a vertical asymptote.

**Step 2: Horizontal / Slant Asymptote**  
Since $\\deg(\\text{num}) = 2 = \\deg(\\text{den}) + 1$, there is no horizontal asymptote. Divide polynomials:
$$\\frac{2x^2 - 3x}{4x + 2} = \\frac{x}{2} - 1 + \\frac{2}{4x + 2}$$
As $x \\to \\pm\\infty$, $\\frac{2}{4x + 2} \\to 0$, so $y = \\frac{x}{2} - 1$ is a slant asymptote.

![A2 Q8 Graph of (2x^2-3x)/(4x+2) with V.A. and slant asymptote](/images/csit/mth117/u2-a2q8-slant.svg)

**Final Answer:** Vertical asymptote: $x = -\\frac{1}{2}$; Slant asymptote: $y = \\frac{x}{2} - 1$; No horizontal asymptote.`,
      },
      {
        question: 'Find the horizontal and vertical asymptotes of $f(x) = \\frac{x^2 + 1}{2x^2 - 3x - 21}$.',
        answer: `**Step 1: Horizontal Asymptote**  
Numerator and denominator both have degree $2$:
$$\\lim_{x \\to \\pm\\infty} \\frac{x^2 + 1}{2x^2 - 3x - 21} = \\lim_{x \\to \\pm\\infty} \\frac{1 + 1/x^2}{2 - 3/x - 21/x^2} = \\frac{1}{2}$$
Thus $y = \\frac{1}{2}$ is the horizontal asymptote.

**Step 2: Vertical Asymptotes**  
Solve $2x^2 - 3x - 21 = 0$ using the quadratic formula:
$$x = \\frac{3 \\pm \\sqrt{(-3)^2 - 4(2)(-21)}}{2(2)} = \\frac{3 \\pm \\sqrt{9 + 168}}{4} = \\frac{3 \\pm \\sqrt{177}}{4}$$
Since $x^2 + 1 \\ge 1 > 0$ for all real $x$, neither root cancels.  
Numerically: $x \\approx 4.07603$ and $x \\approx -2.57603$.

![A2 Q9 Graph of (x^2+1)/(2x^2-3x-21) with H.A. and two V.A.s](/images/csit/mth117/u2-a2q9-asymptotes.svg)

**Final Answer:** Horizontal asymptote: $y = \\frac{1}{2}$; Vertical asymptotes: $x = \\frac{3 \\pm \\sqrt{177}}{4}$.`,
      },
      {
        question: 'Show that $f(x) = 4 - x^2$ is continuous on $[-2, 2]$.',
        answer: `**Step 1:** $f(x) = 4 - x^2$ is a polynomial function.  
**Step 2:** Every polynomial is continuous on $(-\\infty, \\infty)$. Specifically, for any $a \\in [-2, 2]$:
$$\\lim_{x \\to a} (4 - x^2) = 4 - a^2 = f(a)$$
(with one-sided limits matching at $a = -2$ and $a = 2$).

**Final Answer:** $f(x) = 4 - x^2$ is continuous on $[-2, 2]$.`,
      },
      {
        question: 'Define a limit and solve the incomplete limit expression.',
        answer: `**Part 1: Precise Definition of a Limit**  
Let $f$ be defined on an open interval containing $a$ (except possibly at $a$). We say:
$$\\lim_{x \\to a} f(x) = L$$
if for every $\\varepsilon > 0$, there exists a $\\delta > 0$ such that:
$$0 < |x - a| < \\delta \\implies |f(x) - L| < \\varepsilon$$

**Part 2: Unresolved Copied Expression (Transparent Disclosure)**  
In the supplied source, the limit expression following “Find” was corrupted during copying—only fragments resembling $x - x$ appeared, with no readable exponents, fraction bar, or approach value $x \\to a$. Per academic integrity rules, a fabricated numerical expression is **not** invented; confirm the complete expression from the original printed sheet.`,
      },
    ],
  },
  {
    id: 'csit-2079-mth117-u2-solved',
    programmeId: 'csit',
    curriculumProfileId: 'csit-2079-grading',
    semesterNumber: 1,
    courseId: 'csit-2079-mth117',
    unitId: 'csit-2079-mth117-u2',
    unitNumber: 2,
    resourceType: 'solved_questions',
    title: 'Unit 2 — Additional Examination & Practice Problems (Solved Line-by-Line)',
    summary:
      '10 additional solved problems covering epsilon-delta proofs (linear & quadratic), factoring, rationalization, trigonometric limits, limits at infinity, piecewise continuity, and slant asymptotes.',
    status: 'published',
    author: 'NEB Notes Nepal Editorial Team',
    updatedAt: UPDATED_AT,
    content: '',
    questions: [
      {
        question: 'Prove using the $\\varepsilon$–$\\delta$ definition that $\\lim_{x \\to 3} (4x - 5) = 7$.',
        answer: `**Scratchwork:** $|(4x - 5) - 7| = |4x - 12| = 4|x - 3| < \\varepsilon \\iff |x - 3| < \\frac{\\varepsilon}{4}$.  
**Proof:** Given $\\varepsilon > 0$, choose $\\delta = \\frac{\\varepsilon}{4} > 0$. If $0 < |x - 3| < \\delta$, then:
$$|(4x - 5) - 7| = 4|x - 3| < 4\\delta = 4\\left(\\frac{\\varepsilon}{4}\\right) = \\varepsilon$$
Hence $\\lim_{x \\to 3}(4x - 5) = 7$.`,
      },
      {
        question: 'Prove using the $\\varepsilon$–$\\delta$ definition that $\\lim_{x \\to 2} x^2 = 4$.',
        answer: `**Scratchwork:** $|x^2 - 4| = |x - 2||x + 2|$. Restrict $\\delta \\le 1$, so $|x - 2| < 1 \\implies 1 < x < 3 \\implies 3 < x + 2 < 5 \\implies |x + 2| < 5$.  
**Proof:** Given $\\varepsilon > 0$, choose $\\delta = \\min\\left(1, \\frac{\\varepsilon}{5}\\right) > 0$. Whenever $0 < |x - 2| < \\delta$:
1. $|x - 2| < 1 \\implies |x + 2| < 5$.
2. $|x^2 - 4| = |x - 2||x + 2| < \\frac{\\varepsilon}{5} \\cdot 5 = \\varepsilon$.
Hence $\\lim_{x \\to 2} x^2 = 4$.`,
      },
      {
        question: 'Evaluate $\\lim_{x \\to 3} \\frac{x^2 - 9}{x^2 - 5x + 6}$.',
        answer: `Direct substitution gives $0/0$. Factorize numerator and denominator:
$$\\lim_{x \\to 3} \\frac{(x - 3)(x + 3)}{(x - 3)(x - 2)} = \\lim_{x \\to 3} \\frac{x + 3}{x - 2} \\quad (x \\neq 3)$$
$$= \\frac{3 + 3}{3 - 2} = 6$$`,
      },
      {
        question: 'Evaluate $\\lim_{x \\to 0} \\frac{\\sqrt{x + 9} - 3}{x}$.',
        answer: `Multiply numerator and denominator by the conjugate $\\sqrt{x + 9} + 3$:
$$\\lim_{x \\to 0} \\frac{(\\sqrt{x + 9} - 3)(\\sqrt{x + 9} + 3)}{x(\\sqrt{x + 9} + 3)} = \\lim_{x \\to 0} \\frac{(x + 9) - 9}{x(\\sqrt{x + 9} + 3)}$$
$$= \\lim_{x \\to 0} \\frac{1}{\\sqrt{x + 9} + 3} = \\frac{1}{\\sqrt{9} + 3} = \\frac{1}{6}$$`,
      },
      {
        question: 'Evaluate $\\lim_{x \\to 0} \\frac{\\sin 5x}{\\sin 3x}$.',
        answer: `Rewrite using $\\lim_{u \\to 0} \\frac{\\sin u}{u} = 1$:
$$\\lim_{x \\to 0} \\frac{\\sin 5x}{\\sin 3x} = \\lim_{x \\to 0} \\frac{5}{3} \\cdot \\frac{\\frac{\\sin 5x}{5x}}{\\frac{\\sin 3x}{3x}} = \\frac{5}{3} \\cdot \\frac{1}{1} = \\frac{5}{3}$$`,
      },
      {
        question: 'Evaluate $\\lim_{x \\to \\infty} \\frac{3x^3 - 2x + 7}{5x^3 + 4x^2 - 1}$.',
        answer: `Divide numerator and denominator by $x^3$:
$$\\lim_{x \\to \\infty} \\frac{3 - \\frac{2}{x^2} + \\frac{7}{x^3}}{5 + \\frac{4}{x} - \\frac{1}{x^3}} = \\frac{3 - 0 + 0}{5 + 0 - 0} = \\frac{3}{5}$$`,
      },
      {
        question: 'Evaluate $\\lim_{x \\to -\\infty} \\frac{\\sqrt{4x^2 + 1}}{x - 3}$.',
        answer: `For $x < 0$, $\\sqrt{x^2} = |x| = -x$. Divide numerator and denominator by $x$ (using $x = -\\sqrt{x^2}$ in the numerator):
$$\\lim_{x \\to -\\infty} \\frac{-\\sqrt{4 + 1/x^2}}{1 - 3/x} = \\frac{-\\sqrt{4 + 0}}{1 - 0} = -2$$`,
      },
      {
        question: 'Find the value of $k$ that makes $f(x) = \\begin{cases} kx^2 + 1, & x \\le 2 \\\\ 3x - 1, & x > 2 \\end{cases}$ continuous at $x = 2$.',
        answer: `1. $f(2) = k(2)^2 + 1 = 4k + 1$.
2. $\\lim_{x \\to 2^-} f(x) = 4k + 1$.
3. $\\lim_{x \\to 2^+} f(x) = 3(2) - 1 = 5$.
Set LHL $=$ RHL: $4k + 1 = 5 \\implies 4k = 4 \\implies k = 1$.`,
      },
      {
        question: 'Find all asymptotes of $f(x) = \\frac{x^2 - 1}{x - 2}$.',
        answer: `- **Vertical asymptote:** $x = 2$ (numerator $2^2 - 1 = 3 \\neq 0$).
- **Slant asymptote:** Long division gives $\\frac{x^2 - 1}{x - 2} = x + 2 + \\frac{3}{x - 2}$, so $y = x + 2$.
- **Horizontal asymptote:** None.`,
      },
      {
        question: 'Evaluate $\\lim_{x \\to \\infty} (\\sqrt{x^2 + 4x} - x)$.',
        answer: `Rationalize by multiplying by $\\frac{\\sqrt{x^2 + 4x} + x}{\\sqrt{x^2 + 4x} + x}$:
$$\\lim_{x \\to \\infty} \\frac{(x^2 + 4x) - x^2}{\\sqrt{x^2 + 4x} + x} = \\lim_{x \\to \\infty} \\frac{4x}{x\\sqrt{1 + 4/x} + x} = \\lim_{x \\to \\infty} \\frac{4}{\\sqrt{1 + 4/x} + 1} = \\frac{4}{1 + 1} = 2$$`,
      },
    ],
  },
  {
    id: 'csit-2079-mth117-u2-important',
    programmeId: 'csit',
    curriculumProfileId: 'csit-2079-grading',
    semesterNumber: 1,
    courseId: 'csit-2079-mth117',
    unitId: 'csit-2079-mth117-u2',
    unitNumber: 2,
    resourceType: 'important_questions',
    title: 'Unit 2 — Formula Sheet, Common Mistakes & Quick Revision',
    summary:
      'Essential limits, continuity conditions, asymptote rules, and common exam pitfalls for Unit 2.',
    status: 'published',
    author: 'NEB Notes Nepal Editorial Team',
    updatedAt: UPDATED_AT,
    content: `## Unit 2 Formula Sheet

| Topic | Formula / Condition | Key Detail |
|---|---|---|
| **$\\varepsilon$–$\\delta$ Limit** | $\\forall \\varepsilon>0,\\; \\exists \\delta>0: 0<|x-a|<\\delta \\implies |f(x)-L|<\\varepsilon$ | Requires $x \\neq a$ |
| **Existence** | $\\lim_{x\\to a} f(x) = L \\iff \\text{LHL} = \\text{RHL} = L$ | Both one-sided limits must agree |
| **Continuity at $a$** | $f(a)$ defined, $\\lim_{x\\to a} f(x)$ exists, $\\lim_{x\\to a} f(x) = f(a)$ | All 3 must hold |
| **Horizontal Asymptote** | $\\lim_{x\\to \\pm\\infty} f(x) = L \\implies y = L$ | Graph may cross an H.A. |
| **Vertical Asymptote** | $\\lim_{x\\to a^\\pm} f(x) = \\pm\\infty \\implies x = a$ | Check for common-factor holes first |
| **Slant Asymptote** | $\\lim_{x\\to\\pm\\infty}[f(x)-(mx+b)] = 0$ | Polynomial long division when $\\deg P = \\deg Q + 1$ |

## Common Mistakes to Avoid
1. **Assuming $\\lim_{x\\to a} f(x) = f(a)$ always:** A limit depends on values *near* $a$, not at $a$.
2. **Calling a removable hole a vertical asymptote:** Always factor and cancel before declaring a V.A.
3. **Writing $\\sqrt{x^2} = x$ as $x \\to -\\infty$:** For $x < 0$, $\\sqrt{x^2} = |x| = -x$.`,
  },
  {
    id: 'csit-2079-mth117-u2-mcqs',
    programmeId: 'csit',
    curriculumProfileId: 'csit-2079-grading',
    semesterNumber: 1,
    courseId: 'csit-2079-mth117',
    unitId: 'csit-2079-mth117-u2',
    unitNumber: 2,
    resourceType: 'mcqs',
    title: 'Unit 2 — Practice MCQs with Answers & Explanations',
    summary:
      '12 multiple-choice questions covering epsilon-delta limits, one-sided limits, continuity, discontinuities, and asymptotes.',
    status: 'published',
    author: 'NEB Notes Nepal Editorial Team',
    updatedAt: UPDATED_AT,
    content: '',
    questions: [
      {
        question: 'In the $\\varepsilon$–$\\delta$ definition of $\\lim_{x\\to a} f(x) = L$, why do we write $0 < |x - a| < \\delta$ instead of $|x - a| < \\delta$?',
        options: [
          'To allow x = a',
          'To exclude x = a so f(a) need not equal L or even be defined',
          'To make δ negative',
          'To ensure f is linear',
        ],
        correctIndex: 1,
        answer: 'The condition $0 < |x - a|$ specifically excludes $x = a$ because a limit depends only on behaviour near $a$.',
      },
      {
        question: 'What is $\\lim_{x \\to 0} \\frac{|x|}{x}$?',
        options: ['1', '-1', '0', 'Does not exist'],
        correctIndex: 3,
        answer: 'LHL $= -1$ and RHL $= +1$; since they are unequal, the two-sided limit does not exist.',
      },
      {
        question: 'Which three conditions are ALL required for $f$ to be continuous at $x = a$?',
        options: [
          'f(a) exists, f\'(a) exists, and f(a) = 0',
          'f(a) exists, lim(x→a) f(x) exists, and lim(x→a) f(x) = f(a)',
          'LHL exists, RHL exists, and LHL ≠ RHL',
          'f is a polynomial, f(a) > 0, and f\'(a) > 0',
        ],
        correctIndex: 1,
        answer: 'Continuity at $a$ requires $f(a)$ defined, $\\lim_{x\\to a}f(x)$ exists, and both are equal.',
      },
      {
        question: 'For $f(x) = \\frac{2x^2 + 1}{3x - 5}$, the vertical and slant asymptotes are:',
        options: [
          'V.A. x = 5/3; Slant y = (2/3)x + 10/9',
          'V.A. x = 3/5; Horizontal y = 2/3',
          'V.A. x = 5/3; Horizontal y = 0',
          'V.A. x = -5/3; Slant y = (2/3)x',
        ],
        correctIndex: 0,
        answer: '$3x - 5 = 0 \\implies x = 5/3$, and long division gives $(2/3)x + 10/9 + \\frac{59/9}{3x-5}$.',
      },
      {
        question: 'The value of $\\lim_{x \\to 0} (1 + \\sin 4x)^{\\cot x}$ is:',
        options: ['1', 'e', 'e⁴', '4'],
        correctIndex: 2,
        answer: 'Taking logs gives $\\lim_{x\\to 0} \\cot x\\ln(1+\\sin 4x) = 4$, so the limit is $e^4$.',
      },
      {
        question: 'If a rational function $P(x)/Q(x)$ has $\\deg(P) = \\deg(Q)$, its horizontal asymptote is:',
        options: ['y = 0', 'Ratio of leading coefficients of P and Q', 'y = x', 'Does not exist'],
        correctIndex: 1,
        answer: 'Dividing by the highest power of $x$ leaves the ratio of the leading coefficients.',
      },
      {
        question: 'The horizontal asymptote of $f(x) = \\frac{x^2 + 1}{2x^2 - 3x - 21}$ is:',
        options: ['y = 0', 'y = 2', 'y = 1/2', 'y = -1/21'],
        correctIndex: 2,
        answer: 'Equal degrees (2 and 2), so the horizontal asymptote is $1/2$.',
      },
      {
        question: 'If $(x - 2)$ is a factor of both $P(x)$ and $Q(x)$ in $P(x)/Q(x)$ and cancels completely from the denominator, then $x = 2$ is a:',
        options: ['Vertical asymptote', 'Horizontal asymptote', 'Removable discontinuity (hole)', 'Slant asymptote'],
        correctIndex: 2,
        answer: 'When a common factor cancels completely from the denominator, the excluded point is a removable hole.',
      },
      {
        question: 'The value of $\\lim_{x \\to 0} \\frac{\\sin 5x}{x}$ (with $x$ in radians) is:',
        options: ['1', '5', '1/5', '0'],
        correctIndex: 1,
        answer: '$\\lim_{x\\to 0} 5\\cdot \\frac{\\sin 5x}{5x} = 5(1) = 5$.',
      },
      {
        question: 'Continuity of $f$ on a closed interval $[a, b]$ requires at the left endpoint $a$:',
        options: ['Left-hand continuity', 'Right-hand continuity', 'f\'(a) = 0', 'f(a) = 0'],
        correctIndex: 1,
        answer: 'Inside $[a, b]$ we only approach $a$ from the right, so right-hand continuity $\\lim_{x\\to a^+}f(x)=f(a)$ is required.',
      },
      {
        question: 'What is $\\lim_{x \\to -\\infty} \\frac{\\sqrt{4x^2 + 1}}{x}$?',
        options: ['2', '-2', '0', 'Does not exist'],
        correctIndex: 1,
        answer: 'For $x < 0$, $\\frac{\\sqrt{4x^2+1}}{x} = -\\sqrt{4 + 1/x^2} \\to -2$.',
      },
      {
        question: 'A slant asymptote $y = mx + b$ ($m \\neq 0$) exists for $f(x) = P(x)/Q(x)$ when:',
        options: ['deg(P) < deg(Q)', 'deg(P) = deg(Q)', 'deg(P) = deg(Q) + 1', 'deg(Q) = 0'],
        correctIndex: 2,
        answer: 'A linear quotient $mx + b$ ($m \\neq 0$) occurs when the numerator degree exceeds the denominator degree by $1$.',
      },
    ],
  },
];
