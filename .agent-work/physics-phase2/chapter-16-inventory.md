# Chapter 16: Refraction Through Prisms — Source Inventory & Verification Report

## 1. Textbook Provenance
- **Textbook:** CDC Grade 11 Physics
- **Unit:** Wave and Optics
- **Chapter 16:** Refraction Through Prisms
- **Textbook Pages:** 336–344 (PDF pages 154–162)
- **Status:** Complete & Verified

## 2. Structural Quantities
- **Theory Sections:** 5 sections (`sec-16-1` to `sec-16-5`)
- **Worked Examples:** 4 official examples (Examples 16.1 to 16.4)
- **Multiple Choice Questions:** 7 MCQs (MCQ 1 to 7, matching official CDC key)
- **Written Exercises:** 11 comprehensive problems (Q8 to Q18 with lettered subparts)
- **Practical / Project Work:** Project 16.1 (Determination of minimum deviation angle and refractive index on drawing board)
- **Revision Key Concepts:** 5 high-yield exam summary cards

## 3. Visualizations & Animations
- `PrismRefractionAndDeviationAnimation`: Interactive ray tracer with prism angle $A$, refractive index $\mu$, and incident angle $i$ sliders, computing internal rays, $r_1, r_2$, emergent angle $e$, total deviation $\delta = i + e - A$, with a live $i-\delta$ characteristic curve graph tracking the minimum deviation state where $i = e$ and $r = A/2$.
- `PrismGeometryDeviationDerivationSVG`: Classic geometric diagram of triangular prism $ABC$ with incident ray $PQ$, normal lines, internal refracted ray $QR$, emergent ray $RS$, and deviation angle $\delta$ demonstrating the proofs $A = r_1 + r_2$ and $\delta = i + e - A$.
- `SmallAngledPrismDeviationSVG`: Thin prism diagram ($A < 10^\circ$) illustrating the constant angular deviation $\delta = (\mu - 1)A$ independent of small angles of incidence.

## 4. Verification Check
- Verification Script: `scripts/verify-physics-chapter16.mjs` — PASS (100%)
