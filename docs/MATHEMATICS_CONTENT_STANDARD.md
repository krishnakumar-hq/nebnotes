# NEB Notes Nepal — Permanent Mathematics Content & Presentation Standard

This standard governs all Grade 11 and Grade 12 Mathematics lessons (Lessons 1–20 and all future chapters).

## 1. Textbook Reading Experience (No Cards, No Hidden Solutions)
- **Natural textbook flow:** Render lessons in vertical reading order:
  1. Lesson Title & Introduction
  2. Notes & Concepts (Definitions, Formulas, Derivations, Interactive Visuals)
  3. Textbook Exercises (with complete step-by-step solutions)
  4. Worked Examples
  5. Interactive MCQs (self-check)
  6. Important Board Questions
- **No hidden ordinary solutions:** Never use `Show Solution`, `Hide Solution`, `Expand Answer`, `Expand All`, `Collapse All`, or accordions for worked examples or textbook exercise solutions. Every solution must be visible on initial page load.
- **No card-around-every-step clutter:** Use subtle horizontal dividers (`divide-y divide-[#E5E5EA]`) between questions instead of nested bordered boxes around every question, solution, or step.

## 2. One Mathematical Operation Per Step
- Every meaningful operation (differentiation, substitution, algebraic simplification, limit evaluation, error-bound setup) must have its own step.
- **Explanation above, display equation(s) below:**
  ```text
  Step 2: Calculate the first derivative.
  $$f'(x) = \frac{d}{dx}(e^x)$$
  $$f'(x) = e^x$$
  ```
- **Never compress multiple operations into one inline sentence** (e.g. avoid `"For f(x) = e^x, f''(x) = e^x, so M_2 = e^2 ≈ 7.3891"`).
- **Never chain 3+ unrelated transformations horizontally** when vertical display lines are clearer.

## 3. Mandatory Structured Tables
- Whenever numerical data represents ordinates ($x_i, y_i$), bisection/Newton-Raphson iterations, logic truth tables, or frequency distributions, use a real HTML `<table>` (via Markdown pipe tables in `MathRenderer` or `SolutionStep.table` in `MathSolutionLayout`).
- Never list table ordinates as a comma-separated inline sentence.

## 4. Final Answer and Conclusion
- Every worked solution must end with:
  - **Final Answer:** Clearly boxed or highlighted result (`\boxed{...}`).
  - **Conclusion:** A meaningful interpretation of what was calculated, proved, or approximated (avoid empty generic filler).

## 5. Architecture & Cloudflare Bundle Safety
- Use `MathSolutionLayout` (`web/components/MathSolutionLayout.tsx`) for all mathematical solutions.
- Use the starter template in `shared/data/mathLessonTemplate.ts` when authoring new chapters.
- Import new chapter hubs dynamically via `next/dynamic(..., { ssr: false })` in `web/app/subjects/[subjectId]/chapters/[chapterId]/page.tsx` to keep the Cloudflare Pages Edge Worker bundle safely below 25 MiB (target `<= 23 MiB`).
- Run `npm run test:math-standard` before committing any Mathematics lesson.

## 6. Continuous Exercise Anchors, Static Graphs & LaTeX Safety
- **Continuous exercise visibility:** Keep all exercise sections (e.g., Exercise 1.1 / 1.2 / 1.3, Exercise 2.1 / 2.2 / 2.3 / Additional, Exercise 3.1 groups) continuously visible on one scrollable page with clickable in-page anchor buttons (`<a href="#ex-...">`) at the top of the Exercises section — never hide exercises behind tabs or accordions.
- **Static textbook graphs:** Place static SVG graphs with labelled axes, intercepts, dashed asymptotes, and real coordinate tables immediately below the concept they explain; do not use continuous animations as substitutes for textbook diagrams.
- **LaTeX escaping safety:** Never break `\notin`, `\neq`, `\nu`, `\nabla`, or `\not` during newline normalization in `MathSolutionLayout.tsx` or `MathRenderer.tsx`.
