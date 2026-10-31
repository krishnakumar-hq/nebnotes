# Grade 11 Physics Chapter 22: Capacitors — Implementation Inventory

## 1. Metadata and Curriculum Alignment
- **Chapter Number:** 22
- **Chapter Title:** Capacitors
- **Unit / Group:** Group C — Electricity and Magnetism
- **Source Range:** CDC Grade 11 Physics Textbook, pp. 416–430
- **Route:** `/subjects/physics/chapters/capacitors`

## 2. Content Inventory
- **Theory Sections:** 7 comprehensive sections
  1. Introduction to Capacitors and Charge Separation ($+Q, -Q$, zero net system charge)
  2. Definition of Capacitance and the Farad ($C = Q/V$, SI base unit $\text{A}^2\text{s}^4\text{kg}^{-1}\text{m}^{-2}$, $\mu\text{F}, \text{nF}, \text{pF}$)
  3. Parallel-Plate Capacitor and Geometric Capacitance ($C_0 = \frac{\varepsilon_0 A}{d}$)
  4. Action of Dielectric and Relative Permittivity ($E_{\text{net}} = E_0 - E_{\text{ind}}$, $\varepsilon_r = C/C_0$, battery connected vs disconnected comparisons)
  5. Practical Capacitors and Supercapacitors (electrolytic, mica, ceramic, rolled paper, double-layer supercapacitors)
  6. Combination of Capacitors (Parallel: $C_p = C_1 + C_2$, same $V$; Series: $1/C_s = 1/C_1 + 1/C_2$, same $Q$)
  7. Energy Stored in a Capacitor and Energy Density ($W = \frac{1}{2}QV = \frac{1}{2}CV^2 = \frac{1}{2}\frac{Q^2}{C}$, $50\%$ resistive loss, $u = \frac{1}{2}\varepsilon_0 E^2$)
- **Worked Examples:** 5 complete step-by-step solved problems
  1. Capacitance from Stored Charge and Voltage ($Q = 2.5\ \mu\text{C}, V = 15\text{ V} \implies C = 170\text{ nF}$)
  2. Geometric Capacitance of Parallel Plates ($A = 0.015\text{ m}^2, d = 2.0\text{ mm} \implies C = 67\text{ pF}$)
  3. Effect of Polystyrene Dielectric on Capacitance ($A = 100\text{ cm}^2, d = 1.5\text{ cm} \implies C_{\text{air}} = 5.9\text{ pF}, C_{\text{poly}} = 18\text{ pF}$)
  4. Mixed Series-Parallel Network ($C \parallel 2C$ in series with $3C \implies C_{\text{total}} = 1.5C$)
  5. Energy Stored in an Electrolytic Capacitor ($C = 5000\ \mu\text{F}, V = 25\text{ V} \implies W = 1.56\text{ J} \approx 1.6\text{ J}$)
- **Practice MCQs:** 3 official curriculum MCQs
  - MCQ 1: Stored charge on $220\ \mu\text{F}$ at $6\text{ V}$ $\implies$ Option B ($1.32\text{ mC}$)
  - MCQ 2: Capacitors $4200\ \mu\text{F}$ and $420\ \mu\text{F}$ ratio of energy and charge $\implies$ Option B ($10:1$ and $10:1$)
  - MCQ 3: Capacitor $24\ \mu\text{C}$ at $12\text{ V}$ capacitance and stored energy $\implies$ Option B ($C = 2.0\ \mu\text{F}, W = 144\ \mu\text{J}$)
- **Written Exercises:** 6 questions (Q4–Q9 with all lettered subparts and numerical solutions)
  - Q4: Capacitance definition and $V-Q$ graph calculation ($C = 5.0\ \mu\text{F}$)
  - Q5: Parallel pair ($4\ \mu\text{F}, 6\ \mu\text{F}$) at $12\text{ V}$ $\implies Q_1 = 48\ \mu\text{C}, Q_2 = 72\ \mu\text{C}, C_{\text{eq}} = 10\ \mu\text{F}$
  - Q6: Series pair ($3\ \mu\text{F}, 6\ \mu\text{F}$) at $12\text{ V}$ $\implies C_{\text{eq}} = 2.0\ \mu\text{F}, Q = 24\ \mu\text{C}, V_1 = 8.0\text{ V}, V_2 = 4.0\text{ V}$
  - Q7: Energy calculations at $100\ \mu\text{C}, 200\ \mu\text{C}, 500\ \mu\text{C}$ and parabolic $W-Q$ relationship
  - Q8: Disconnected capacitor dielectric removal: change in potential difference $\Delta V = +37.9\text{ V}$
  - Q9: Energy stored in $8.0\ \mu\text{F}$ at $12\text{ V}$ $\implies W = 0.58\text{ mJ}$

## 3. Visuals and Interactive Simulations
- `CapacitorDielectricSimulator`: Interactive simulation with sliders for plate area $A$, separation $d$, dielectric material toggle ($\kappa = 1.0$ to $8.0$), and voltage, displaying dynamic electric field lines, polarization bound charges, and metric cards for $C, Q, E, W$.
- `SeriesParallelCircuitSVG`: Crisp comparative schematics displaying circuit branch currents, node charges, and voltages for parallel vs series configurations.
- `EnergyChargeParabolaGraphSVG`: Dual-panel graph displaying linear $V-Q$ integration triangle ($W = \frac{1}{2}QV$) alongside the parabolic $W-Q$ trajectory ($W \propto Q^2$).

## 4. Test Verification
- All tests passing 100% via `scripts/verify-physics-chapter22.mjs`.
