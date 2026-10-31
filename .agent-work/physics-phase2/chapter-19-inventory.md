# Chapter 19 (Electric Charges) Source-to-Implementation Inventory

## 1. Overview
- **Chapter**: 19 — Electric Charges (Grade 11 Physics)
- **Source Range**: CDC Grade 11 Physics Textbook, pp. 378–386 (9 pages)
- **Status**: 100% Implemented & Verified
- **Theme**: Sky-Blue Physics System (`#0284c7`, `#0369a1`, `#e0f2fe`)
- **Milestone**: Group C (Electricity & Magnetism) underway!

## 2. Theory Sections (7 Sections)
1. `sec-19-1`: Introduction to Electric Charges & Fundamental Properties (Conservation, Quantization $Q = \pm ne$, additivity)
2. `sec-19-2`: Methods of Charging: Friction, Conduction & Induction (Triboelectric series, ground path)
3. `sec-19-3`: Conductors, Insulators & Semiconductors (Charge carrier mobility, surface distribution)
4. `sec-19-4`: Coulomb's Law of Electrostatic Force ($F = k \frac{|q_1 q_2|}{r^2}$, permittivity $\varepsilon_0$, dielectric attenuation $F/\varepsilon_r$)
5. `sec-19-5`: Principle of Superposition of Electrostatic Forces ($\vec{F}_{\text{net}} = \sum \vec{F}_i$)
6. `sec-19-6`: Electric Field & Electric Field Strength ($\vec{E} = \lim_{q_0 \to 0} \frac{\vec{F}}{q_0} = \frac{kQ}{r^2}\hat{r}$)
7. `sec-19-7`: Electric Field Lines & Electric Dipole (Non-intersecting lines, dipole moment $\vec{p} = q(2\vec{a})$)

## 3. Worked Examples (3 Step-by-Step Problems)
1. `ex-19-1`: Electric Force on Electron by Proton in Hydrogen Atom ($r = 0.53 \times 10^{-10}\text{ m} \implies F = 8.2 \times 10^{-8}\text{ N}$)
2. `ex-19-2`: Electric Field of a Single Isolated Point Charge ($Q = +3.0\,\mu\text{C}, r = 0.30\text{ m} \implies E = 3.0 \times 10^5\text{ N/C}$)
3. `ex-19-3`: Electric Field and Electron Acceleration Between Two Charges ($Q_1 = -25\,\mu\text{C}, Q_2 = +50\,\mu\text{C} \implies E = 6.3 \times 10^8\text{ N/C}, a = 1.1 \times 10^{20}\text{ m s}^{-2}$)

## 4. Practice MCQs (6 Conceptual & Analytical MCQs)
- `mcq-19-1`: Distance doubled to $2d \implies F/4$ attractive force (Key: **A**)
- `mcq-19-2`: $Q = -3.2 \times 10^{-7}\text{ C} \implies 2.0 \times 10^{12}$ excess electrons (Key: **A**)
- `mcq-19-3`: Medium with $K = 4 \implies F_{\text{vacuum}} = 4F$ (Key: **D**)
- `mcq-19-4`: Midpoint field of electric dipole $\implies$ directed towards negative charge (Key: **B**)
- `mcq-19-5`: Why field lines never cross $\implies$ two contradictory directions of electric field (Key: **B**)
- `mcq-19-6`: Force on electron in upward field $\implies eE$ vertically downward (Key: **B**)

## 5. Written Exercises (5 Problems, Q1–Q5)
- `q-19-1`: Distance scaling and Coulomb force ($F/4$ attractive)
- `q-19-2`: Zero electric field point for $Q_1 = -32\,\mu\text{C}$ and $Q_2 = +45\,\mu\text{C}$ ($x = 64.6\text{ cm}$ from $Q_1$)
- `q-19-3`: Zero electric field at $1/3$ distance $\implies Q_1 / Q_2 = 1/4 = 0.25$
- `q-19-4`: Electric dipole $+30\text{ nC}$ and $-30\text{ nC}$ separated by $0.25\text{ m}$ (Mutual force, midpoint field $3.46 \times 10^4\text{ N/C}$, field sketch)
- `q-19-5`: Equilibrium of repelling charged polystyrene spheres ($q \approx 6.0\text{ nC}$)

## 6. Visual & Interactive Components
1. `CoulombLawInteractiveEngine`: Dynamic simulator with sliders for $q_1, q_2$, separation $r$, and medium dielectric selector (Air, Glass, Water), displaying real-time vectors $\vec{F}_{12}$ and $\vec{F}_{21}$.
2. `ElectricFieldLinesSimulationSVG`: Interactive vector diagram toggleable between Dipole, Like charges, Single $+Q$, and Single $-Q$.
3. `ChargingByInductionSVG`: 4-stage diagram illustrating charging an insulated metal sphere positively by induction.

## 7. Project Work & Revision
- `project-19-1`: Fabrication and calibration of a gold leaf electroscope.
- 5 High-Yield Revision cards with board examination takeaways.
