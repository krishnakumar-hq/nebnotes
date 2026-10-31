# Grade 11 Physics Chapter 24: Nuclear Physics — Implementation Inventory

## 1. Metadata and Curriculum Alignment
- **Chapter Number:** 24
- **Chapter Title:** Nuclear Physics
- **Unit / Group:** Group D — Modern Physics (Chapter 1 of Group D)
- **Source Range:** CDC Grade 11 Physics Textbook, pp. 459–486
- **Route:** `/subjects/physics/chapters/nuclear-physics`

## 2. Content Inventory
- **Theory Sections:** 7 comprehensive sections
  1. Discovery of the Nucleus: Rutherford's Alpha-Scattering Experiment (observations, deductions, distance of closest approach $r_0 = \frac{2 Z e^2}{4\pi\varepsilon_0 E_k}$)
  2. Nuclear Constitution, Size, and Density ($A = Z + N$, isotopes, $R = R_0 A^{1/3}$, constant density $\rho \approx 2.3 \times 10^{17}\text{ kg/m}^3$)
  3. Mass-Energy Equivalence, Annihilation, and Pair Creation ($E = m c^2$, $1\text{ u} = 931.5\text{ MeV}$, $e^- + e^+ \to 2\gamma$)
  4. Strong Nuclear Force, Mass Defect, and Binding Energy ($\Delta m = [Z m_p + (A - Z)m_n] - M$, $BE = \Delta m \times 931.5\text{ MeV}$)
  5. Binding Energy per Nucleon Curve and Nuclear Stability (alpha peaks, $^{56}_{26}\text{Fe}$ peak at $8.8\text{ MeV/nucleon}$, fusion vs fission slopes)
  6. Nuclear Fission and Controlled Chain Reactions (thermal neutron fission of $^{235}\text{U}$, $200\text{ MeV}$ release, criticality $k = 1$, moderators, control rods)
  7. Thermonuclear Fusion and Stellar Nucleosynthesis (Coulomb barrier, p-p chain in the Sun $4p \to\ ^4\text{He} + 26.7\text{ MeV}$, D-T reaction $17.6\text{ MeV}$)
- **Worked Examples:** 5 complete step-by-step solved problems
  1. Distance of Closest Approach ($7.7\text{ MeV}$ alpha on Gold $\implies r_0 \approx 30\text{ fm}$)
  2. Binding Energy of Helium-4 ($\Delta m = 0.03039\text{ u}, BE = 28.31\text{ MeV}, BE/A = 7.08\text{ MeV/nucleon}$)
  3. Fission of U-235 into Ba-144 and Kr-89 ($Q = 173.3\text{ MeV} = 2.78 \times 10^{-11}\text{ J}$)
  4. Deuterium-Tritium Fusion ($Q = 17.6\text{ MeV}$)
  5. Binding Energy and Mass Defect of Calcium-40 ($\Delta m = 0.3564\text{ u}, BE = 332.0\text{ MeV}, BE/A = 8.30\text{ MeV/nucleon}$)
- **Practice MCQs:** 7 official curriculum MCQs
  - MCQ 18: Non-deducible conclusion $\implies$ Option B (nucleus made of protons and neutrons)
  - MCQ 19: Alpha deflection and impact parameter $\implies$ Option B (smaller $b$ deflected more)
  - MCQ 20: Scattering deflection pattern $\implies$ Option A (few deflected $> 90^\circ$)
  - MCQ 21: Isotope identification $\implies$ Option A (X and Y, same $Z = 6$)
  - MCQ 22: Shape of $BE/A$ curve $\implies$ Option B (peaks near $A \approx 56$)
  - MCQ 23: Most stable nucleus $\implies$ Option C (Calcium-40, closest to Fe peak)
  - MCQ 24: C-12 binding energy per nucleon $\implies$ Option D ($7.68\text{ MeV}$)
- **Written Exercises:** 18 questions (Q25–Q42 with all lettered subparts, balanced nuclide equations, and calculated solutions)
  - Q25: Calcium-40 mass defect ($0.3564\text{ u}$) and $BE$ ($332.0\text{ MeV}$)
  - Q26: Alpha particle mass defect ($0.03039\text{ u}$) and $BE/A$ ($7.08\text{ MeV/nucleon}$)
  - Q27: Solar hydrogen fusion equation and thermonuclear ignition conditions ($T \sim 10^7\text{ K}$)
  - Q28: Mass equivalent to $5.0 \times 10^{13}\text{ J}$ ($\Delta m = 0.56\text{ g}$)
  - Q29: Alpha decay of Radon-220 to Polonium-216 ($Q = 6.38\text{ MeV}$)
  - Q30: $^2\text{H} + p \to\ ^3\text{He} + 5.50\text{ MeV}$
  - Q31: Electron capture of Be-7 to Li-7 ($Q = 0.857\text{ MeV}$)
  - Q32: Beryllium-9 & Beryllium-8 binding, double alpha fusion instability
  - Q33: Multi-branch fusion reactions (D-D, D-T, D-$^3\text{He}$) and Avogadro mass conversion ($0.046\text{ g}$)
  - Q34: Single fission mass loss and nuclei count for $1.0\text{ J}$ ($3.59 \times 10^{10}$)
  - Q35: General algebraic expressions for $\Delta m$ and $BE/A$
  - Q36: U-235 $BE/A$ ($7.40\text{ MeV/nucleon}$) and mechanism of fission energy release
  - Q37: U-235 fission into Xe-144 and Sr-90 ($Q = 192.2\text{ MeV}$)
  - Q38: Identification of Krypton-89 fragment and power station fuel economics ($4.76\text{ kg/day} < 5\text{ kg}$)
  - Q39: U-235 binding energy ($2.78 \times 10^{-10}\text{ J}$) and $BE/A$ ($7.39\text{ MeV/nucleon}$)
  - Q40: Deuterium-deuterium fusion to helium-3 ($Q = 3.30\text{ MeV}$)
  - Q41: Solar radiative lifetime estimation ($\approx 7.4\text{ to } 10\text{ billion years}$)
  - Q42: Alpha-capture fusion of Calcium-40 to Titanium-44 in massive stars ($Q = 5.04\text{ MeV}$)

## 3. Visuals and Interactive Simulations
- `RutherfordScatteringInteractiveSimulator`: Interactive Coulomb deflection simulator with sliders for alpha energy $E_k$ and impact parameter $b$, displaying real-time hyperbolic trajectories, scattering angle $\theta$, and distance of closest approach $r_{\text{min}}$.
- `BindingEnergyPerNucleonCurveSVG`: Precision SVG chart tracing the $BE/A$ trajectory from Deuterium ($1.11\text{ MeV}$), Helium-4 ($7.08\text{ MeV}$), Carbon-12 ($7.68\text{ MeV}$), through the Iron-56 peak ($8.8\text{ MeV}$), down to Uranium-235 ($7.6\text{ MeV}$), with labeled Fusion and Fission energy release vectors.
- `NuclearFissionChainReactionSVG`: Multi-stage diagram depicting thermal neutron capture by U-235, intermediate compound nucleus $[^{236}\text{U}]^*$, binary fragmentation into Ba-144 + Kr-89, emission of 3 fast neutrons, and $\approx 200\text{ MeV}$ energy release.

## 4. Test Verification
- All tests passing 100% via `scripts/verify-physics-chapter24.mjs`.
