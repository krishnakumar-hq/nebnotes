import os, json

manifest_content = """# NEB Notes Nepal — Grade 11 Physics Phase 2 Master Manifest
## Chapters 8 to 26 Master Source Inventory and Architecture Ledger

| Ch # | Chapter Title | Textbook Pages | Area | Status | Planned Visuals & Animations |
|---|---|---|---|---|---|
| 8 | Elasticity | 184–207 | Mechanics | In Progress | Stress-Strain Curve, Hooke's Law spring deformation |
| 9 | Heat and Temperature | 208–221 | Heat & Thermodynamics | In Progress | Temperature scale calibration, Mercury/Gas thermometer |
| 10 | Thermal Expansion | 222–245 | Heat & Thermodynamics | In Progress | Linear/Cubical expansion, Bimetallic thermostat |
| 11 | Quantity of Heat | 246–269 | Heat & Thermodynamics | In Progress | Calorimeter, Newton's law of cooling, Phase change |
| 12 | Rate of Heat Flow | 270–288 | Heat & Thermodynamics | In Progress | Searle's apparatus, Conduction through composite slab |
| 13 | Ideal Gas | 289–306 | Heat & Thermodynamics | In Progress | Kinetic theory molecular pressure, Maxwell speed curve |
| 14 | Reflection at Curved Mirror | 307–318 | Wave & Optics | In Progress | Concave/convex mirror ray tracing, spherical aberration |
| 15 | Refraction at Plane Surfaces | 319–335 | Wave & Optics | In Progress | Snell's law, Total internal reflection, Optical fiber |
| 16 | Refraction Through Prisms | 336–344 | Wave & Optics | In Progress | Prism ray geometry, Minimum deviation angle curve |
| 17 | Lens | 345–363 | Wave & Optics | In Progress | Lens maker formula, Focal combinations, Ray optics |
| 18 | Dispersion | 364–377 | Wave & Optics | In Progress | White light dispersion, Achromatic doublet prism/lens |
| 19 | Electric Charges | 378–386 | Electricity & Magnetism | In Progress | Coulomb force vector, Electrostatic induction |
| 20 | Electric Field | 387–402 | Electricity & Magnetism | In Progress | Electric field lines, Gauss's law flux surfaces |
| 21 | Electric Potential | 403–415 | Electricity & Magnetism | In Progress | Equipotential surfaces, Potential gradient vector |
| 22 | Capacitors | 416–430 | Electricity & Magnetism | In Progress | Parallel plate capacitor, Dielectric slab insertion |
| 23 | D.C. Circuits | 431–458 | Electricity & Magnetism | In Progress | Drift velocity, Kirchhoff's loop laws, Potentiometer |
| 24 | Nuclear Physics | 459–486 | Modern Physics | In Progress | Rutherford scattering, Binding energy curve, Decay |
| 25 | Energy Levels | 487–495 | Modern Physics | In Progress | Bohr energy level transitions, Hydrogen spectrum |
| 26 | Solids | 496–516 | Modern Physics | In Progress | Energy band theory (metal/semiconductor/insulator) |

---
## Technical Standards & Verification Gates
1. **Four Modular Learning Hubs per Chapter**: Notes & Concepts, Solved Examples, Exercises & Practice (MCQs + Structured Written), Revision & Key Topics.
2. **Approved Visual Design**: Pure Tailwind sky-blue palette (`#0284c7`, `#0369a1`, `#e0f2fe`), seamless typography, collapsible question cards with difficulty and category badges.
3. **Mathematical Precision**: 100% rendered with KaTeX / `<MathRenderer>` without raw LaTeX leaks.
4. **Curriculum Alignment**: Exact CDC 2024 Grade 11 Physics textbook definitions, balanced derivations, and step-by-step numerical calculations.
5. **Quality Gates**: `npm run test:physics` covering all 26 chapters, TypeScript compilation (`tsc --noEmit`), Next.js production build (`npm --prefix web run build`).
"""

with open('.agent-work/physics-phase2/master-manifest.md', 'w', encoding='utf-8') as f:
    f.write(manifest_content)

print("Generated master-manifest.md")
