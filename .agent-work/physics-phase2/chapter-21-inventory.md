# Grade 11 Physics Chapter 21: Potential, Potential Difference and Potential Energy — Implementation Inventory

## 1. Metadata and Curriculum Alignment
- **Chapter Number:** 21
- **Chapter Title:** Potential, Potential Difference and Potential Energy
- **Unit / Group:** Group C — Electricity and Magnetism
- **Source Range:** CDC Grade 11 Physics Textbook, pp. 403–415
- **Route:** `/subjects/physics/chapters/potential-potential-difference-and-potential-energy`

## 2. Content Inventory
- **Theory Sections:** 7 comprehensive sections
  1. Concept of Electric Potential and Potential Difference ($V = W/q$, $1\text{ V} = 1\text{ J/C}$)
  2. Potential Due to a Point Charge ($V = \frac{1}{4\pi\varepsilon_0}\frac{Q}{r}$)
  3. Electric Potential Energy ($U = \frac{1}{4\pi\varepsilon_0}\frac{q_1 q_2}{r}$)
  4. Relation Between Electric Field and Potential Gradient ($E = -\frac{dV}{dr}$)
  5. Equipotential Surfaces and Orthogonality to Electric Field Lines
  6. Potential Due to Charged Spherical Conductor (Interior, Surface, Exterior)
  7. Electron Volt and Kinetic Energy of Accelerated Charges ($1\text{ eV} = 1.6 \times 10^{-19}\text{ J}$)
- **Worked Examples:** 4 complete step-by-step solved problems
  1. Zero Potential Points for Two Opposite Charges ($Q_1 = +30\text{ nC}, Q_2 = -20\text{ nC}, d = 15\text{ cm} \implies x = 9\text{ cm}, 45\text{ cm}$)
  2. Bohr Hydrogen Atom ($r = 0.53 \text{ \AA} \implies V = 27.2\text{ V}, U = -27.2\text{ eV}, E = -13.6\text{ eV}$)
  3. Potential Gradient and Field Strength Between Parallel Plates ($V = 150\text{ V}, d = 5.0\text{ mm} \implies E = 30\text{ kV/m}$)
  4. Final Velocity of Accelerated Electron ($V = 1200\text{ V} \implies v = 2.05 \times 10^7\text{ m/s}$)
- **Practice MCQs:** 6 official curriculum MCQs
  - MCQ 1: Electric potential difference definition $\implies$ Option B ($dW/dq$)
  - MCQ 2: Relation between $E$ and $V$ $\implies$ Option D ($E = -dV/dr$)
  - MCQ 3: Equipotential region property $\implies$ Option B (electric field must be zero)
  - MCQ 4: Work done on equipotential surface $\implies$ Option D (zero)
  - MCQ 5: Hollow charged sphere potential at interior $\implies$ Option A ($100\text{ V}$)
  - MCQ 6: Two unlike charges potential/field behavior $\implies$ Option E (none of these)
- **Written Exercises:** 12 questions (9 conceptual with complete lettered subparts, 3 numericals)
  - Q1: Small test charges and polarity conventions
  - Q2: Non-intersection of field lines and work on equipotential surfaces
  - Q3: Zero potential location between $+Q$ and $+2Q$ vs $+Q$ and $-2Q$
  - Q4: Spontaneous motion of charges and potential energy changes
  - Q5: Distinctions between potential & field, potential & potential energy
  - Q6: Electron speed scaling with potential difference ($\sqrt{V}$)
  - Q7: Electric field and potential at midpoint of two equal positive charges
  - Q8: Counter-examples where $V=0$ but $E\neq 0$, and $E=0$ but $V\neq 0$
  - Q9: Sign significance in electrostatic potential energy
  - Q10: Work done moving $-7.7\ \mu\text{C}$ across $+65\text{ V}$ ($W = -5.0 \times 10^{-4}\text{ J}$)
  - Q11: Stopping potential for electron with speed $6.0 \times 10^5\text{ m/s}$ ($V_0 = 1.02\text{ V}$)
  - Q12: Accelerating potential for proton touching Silicon nucleus ($V = 5.3\text{ MV}$)

## 3. Visuals and Interactive Simulations
- `EquipotentialSurfacesInteractiveEngine`: Interactive electric dipole / point charge equipotential contours, field lines, and test-charge work calculation.
- `PotentialVsDistanceGraphSVG`: Graph comparing $V \propto 1/r$ and $E \propto 1/r^2$.
- `ChargedSphericalConductorPotentialSVG`: Internal vs external radial variation curves showing constant interior potential $V_0$.

## 4. Test Verification
- All tests passing 100% via `scripts/verify-physics-chapter21.mjs`.
