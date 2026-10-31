# Chapter 20 (Electric Field) Source-to-Implementation Inventory

## 1. Overview
- **Chapter**: 20 — Electric Field (Grade 11 Physics)
- **Source Range**: CDC Grade 11 Physics Textbook, pp. 387–402 (16 pages)
- **Status**: 100% Implemented & Verified
- **Theme**: Sky-Blue Physics System (`#0284c7`, `#0369a1`, `#e0f2fe`)

## 2. Theory Sections (7 Sections)
1. `sec-20-1`: The Concept of Electric Field & Physical Meaning ($\vec{E} = \lim_{q_0 \to 0} \frac{\vec{F}}{q_0}$)
2. `sec-20-2`: Electric Field Lines & Geometry of Force (Properties, non-intersection)
3. `sec-20-3`: Uniform Electric Field Between Parallel Plates ($E = V/d$)
4. `sec-20-4`: Motion of a Charged Particle in a Uniform Electric Field (Parabolic trajectory $y = \frac{1}{2}\frac{qE}{mv_x^2}x^2$)
5. `sec-20-5`: Electric Flux & Area Vector ($\Phi_E = \vec{E} \cdot \vec{A} = EA\cos\theta$)
6. `sec-20-6`: Gauss's Law of Electrostatics ($\oint \vec{E} \cdot d\vec{A} = \frac{q_{\text{enclosed}}}{\varepsilon_0}$)
7. `sec-20-7`: Applications of Gauss's Law (Spherical shell $E_{\text{in}} = 0, E_{\text{out}} = \frac{kQ}{r^2}$; Infinite line charge $E = \frac{\lambda}{2\pi\varepsilon_0 r}$; Plane sheet $E = \frac{\sigma}{2\varepsilon_0}$)

## 3. Worked Examples (4 Step-by-Step Problems)
1. `ex-20-1`: Potential Difference and Electric Field Between Parallel Plates ($V = 78\text{ V}$)
2. `ex-20-2`: Electron Deflection in a Transverse Electric Field ($y = 2.20\text{ cm}$)
3. `ex-20-3`: Electric Flux Through a Cube in a Uniform Field ($\Phi_{\text{net}} = 0$)
4. `ex-20-4`: Electric Field of an Infinite Line Charge ($\lambda = 0.10\,\mu\text{C/m}$)

## 4. Practice MCQs (5 Questions, MCQs 1–5)
- `mcq-20-1`: Electron trajectory in downward electric field $\implies$ parabolic path upward (Key: **B**)
- `mcq-20-2`: Field pattern of isolated negative charge $\implies$ radially inward straight lines (Key: **B**)
- `mcq-20-3`: Definition of electric field strength $\implies$ force per unit charge (Key: **B**)
- `mcq-20-4`: $E = 650\text{ N/C}, d = 12\text{ cm} \implies V = 78\text{ V}$ (Key: **B**)
- `mcq-20-5`: $d = 5\text{ cm}, V = 10\text{ V} \implies E = 200\text{ V/m}$ (Key: **C**)

## 5. Written Exercises (3 Problems, Q6–Q8)
- `q-20-6`: Identification of student drawing errors for parallel plates (Direction error and non-uniform spacing/curvature) (Subparts a, b)
- `q-20-7`: Graph of nuclear electric field $E$ vs $1/r^2$ and gradient change after alpha emission (Subparts a, b)
- `q-20-8`: Millikan's oil drop experiment (Droplet charge $q \approx 1.1 \times 10^{-18}\text{ C}$ and $n = 7$ excess electrons) (Subparts a, b)

## 6. Visual & Interactive Components
1. `MillikanOilDropSimulation`: Dynamic chamber simulation with voltage slider ($0$ to $3000\text{ V}$), electron count ($1$ to $12\text{ e}^-$), drop radius, auto-balance calculator, and status display (Falling / Rising / Stationary).
2. `ElectronBeamDeflectionSVG`: Detailed vector kinematics diagram of transverse deflection between plates onto a fluorescent screen.
3. `GaussLawSphericalShellSVG`: Comparative diagram of inner ($E=0$) and outer ($E \propto 1/r^2$) Gaussian surfaces with $E$ vs $r$ graph.

## 7. Project Work & Revision
- `project-20-1`: Mapping electric field lines and equipotentials with an electrolytic tank.
- 5 High-Yield Revision cards with board examination takeaways.
