# Grade 11 Physics Chapter 25: Energy Levels — Implementation Inventory

## 1. Metadata and Curriculum Alignment
- **Chapter Number:** 25
- **Chapter Title:** Energy Levels
- **Unit / Group:** Group D — Modern Physics (Chapter 2 of Group D)
- **Source Range:** CDC Grade 11 Physics Textbook, pp. 487–495
- **Route:** `/subjects/physics/chapters/energy-levels`

## 2. Content Inventory
- **Theory Sections:** 7 comprehensive sections
  1. Quantized Energy Levels in Isolated Atoms (Bohr hydrogen spectrum, ground state $-13.6\\text{ eV}$, excited states, Bohr frequency condition $\\Delta E = hc/\\lambda$)
  2. Band Theory of Solids and Pauli Exclusion (splitting of atomic levels into continuous valence and conduction bands, forbidden bandgap $E_g$)
  3. Classification of Solids: Conductors, Semiconductors, and Insulators based on energy band structure
  4. Intrinsic Semiconductors and Hole Conduction (thermal electron-hole pair generation, $n_e = n_h = n_i$, effective positive hole charge $+e$)
  5. Extrinsic Semiconductors: Doping Principles (n-type via pentavalent donors P/As/Sb; p-type via trivalent acceptors B/Al/In; bulk electrical neutrality)
  6. The p-n Junction Diode and Depletion Layer (carrier diffusion, electron-hole recombination, immobile ion cores, barrier potential $V_0 \\approx 0.7\\text{ V}$ in Si)
  7. Biasing of the p-n Junction: Forward and Reverse Characteristics (narrowing vs widening of depletion layer, one-way rectification)
- **Worked Examples:** 4 complete step-by-step solved problems
  1. Photon Emission Wavelength for Hydrogen $n=3 \\to n=2$ (Balmer H-alpha $\\lambda = 656\\text{ nm}$, $\\Delta E = 1.88\\text{ eV}$)
  2. Energy Bandgap from Optical Absorption Cutoff ($\\lambda_{\\text{cutoff}} = 1.1\\ \\mu\\text{m} \\implies E_g = 1.13\\text{ eV}$ for Silicon)
  3. Acceptor Atom Concentration in Indium-Doped Silicon ($1$ per $10^8$ Si atoms $\\implies N_A = 5.0 \\times 10^{20}\\text{ acceptor atoms/m}^3$)
  4. Threshold Photon Wavelength for Germanium Photodetector ($E_g = 0.67\\text{ eV} \\implies \\lambda_{\\text{max}} = 1.85\\ \\mu\\text{m}$ infrared)
- **Practice MCQs:** 12 official curriculum MCQs
  - MCQ 1: Barrier potential difference across $\\implies$ Option B (Depletion layer)
  - MCQ 2: Transformer function $\\implies$ Option D (Transform AC voltage)
  - MCQ 3: AC to DC conversion device $\\implies$ Option B (Rectifier)
  - MCQ 4: Germanium doped with Aluminium majority carriers $\\implies$ Option B (Holes)
  - MCQ 5: Donor impurity valency $\\implies$ Option B (Pentavalent)
  - MCQ 6: n-type silicon sample charge state $\\implies$ Option B (excess free electrons, electrically neutral)
  - MCQ 7: Arsenic added to Silicon $\\implies$ Option B (n-type semiconductor)
  - MCQ 8: Semiconductors in increasing energy gap $\\implies$ Option A (Tellurium, Germanium, Silicon)
  - MCQ 9: p-type semiconductor material $\\implies$ Option C (germanium crystal doped with boron impurity)
  - MCQ 10: Negligible current condition $\\implies$ Option B (Reverse biased)
  - MCQ 11: Arsenic doping effect on conductivity $\\implies$ Option A (Increases)
  - MCQ 12: Indium doping number and nature $\\implies$ Option A ($5 \\times 10^{20}$ acceptor)
- **Written Exercises:** 9 questions (Q13–Q21 with comprehensive physical derivations and answers)
  - Q13: Band theory distinction between conductors and semiconductors
  - Q14: Microscopic formation and conduction mechanism in p-type semiconductors
  - Q15: Physical reason for depletion layer formation at p-n junction boundary
  - Q16: Exponential variation of semiconductor conductivity with temperature
  - Q17: University Physics conceptual explanation of low intrinsic conductivity at room temperature
  - Q18: Insulating behavior of semiconductors near absolute zero
  - Q19: Definition and technological significance of semiconductor doping
  - Q20: Definition and physical characteristics of the forbidden energy gap
  - Q21: Extrinsic semiconductor definition and detailed formation of potential barrier and depletion layer

## 3. Visuals and Interactive Simulations
- `BohrEnergyLevelsHydrogenSimulator`: Interactive quantum ladder simulation for hydrogen transitions from $n=1$ to $5$, with dynamic photon emission, spectral wavelength calculation, and Balmer/Lyman/Paschen series classification.
- `EnergyBandStructureComparisonSVG`: Comparative schematic illustrating energy band structures across Conductors ($E_g = 0$), Semiconductors ($E_g \\approx 1.1\\text{ eV}$), and Insulators ($E_g > 5.0\\text{ eV}$).
- `PNJunctionDepletionLayerSVG`: Interactive p-n junction interface with toggles for Unbiased, Forward Bias, and Reverse Bias, showing real-time depletion layer width variation and built-in electric field.

## 4. Test Verification
- All tests passing 100% via `scripts/verify-physics-chapter25.mjs`.
