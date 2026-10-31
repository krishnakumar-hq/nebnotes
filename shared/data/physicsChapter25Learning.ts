/**
 * Comprehensive learning data for Grade 11 Physics Chapter 25: Energy Levels
 * Textbook pages 487-495
 */

export interface PhysicsNoteSection {
  id: string;
  title: string;
  content: string;
  keyTakeaways: string[];
}

export interface PhysicsWorkedExample {
  id: string;
  title: string;
  problem: string;
  given: Record<string, string>;
  formula: string;
  steps: string[];
  result: string;
  explanation: string;
}

export interface PhysicsMCQ {
  id: string;
  questionNumber: number;
  question: string;
  choices: string[];
  correctIndex: number;
  explanation: string;
}

export interface ExerciseSubpart {
  label: string;
  prompt: string;
  answer: string;
}

export interface PhysicsWrittenQuestion {
  id: string;
  questionNumber: number;
  category: 'Theoretical' | 'Numerical' | 'Conceptual';
  title: string;
  prompt: string;
  subparts?: ExerciseSubpart[];
  answer: string;
}

export interface PhysicsRevisionConcept {
  id: string;
  title: string;
  summary: string;
  formulae: string[];
}

export const PHYSICS_CHAPTER25_METADATA = {
  chapterNumber: 25,
  chapterId: 'g11-phy-c25',
  title: 'Energy Levels',
  subtitle: 'Atomic Energy Levels, Band Theory of Solids, Semiconductors, and the p-n Junction',
  curriculumArea: 'Modern Physics',
  sourcePages: '487–495',
};

export const PHYSICS_CHAPTER25_NOTES: PhysicsNoteSection[] = [
  {
    id: 'note-25-1',
    title: '1. Quantized Energy Levels in Isolated Atoms',
    content: `In an isolated atom, bound electrons are restricted to discrete, quantized orbits characterized by specific, non-continuous energy levels:
$$E_n = -\\frac{13.6\\text{ eV}}{n^2}\\quad (n = 1, 2, 3, \\dots)$$

### Hydrogen Energy Hierarchy:
- **Ground State ($n = 1$):** Lowest possible energy state: $E_1 = -13.58\\text{ eV} \\approx -13.6\\text{ eV}$.
- **First Excited State ($n = 2$):** $E_2 = -\\frac{13.58}{4} = -3.39\\text{ eV}$.
- **Second Excited State ($n = 3$):** $E_3 = -\\frac{13.58}{9} = -1.51\\text{ eV}$.
- **Third Excited State ($n = 4$):** $E_4 = -\\frac{13.58}{16} = -0.85\\text{ eV}$.
- **Ionization Limit ($n \\to \\infty$):** $E_\\infty = 0\\text{ eV}$.

An electron in a hydrogen atom can never possess intermediate energies (e.g. $-5.92\\text{ eV}$ or $-10.21\\text{ eV}$). When transitioning from an upper state $E_i$ to a lower state $E_f$, a photon is emitted with energy:
$$\\Delta E = E_i - E_f = h \\nu = \\frac{h c}{\\lambda}$$`,
    keyTakeaways: [
      'Atomic energy levels are quantized: $E_n = -13.6 / n^2\\text{ eV}$.',
      'The ground state of hydrogen is $-13.6\\text{ eV}$; ionization requires $+13.6\\text{ eV}$.',
      'Photon emission/absorption obeys the Bohr frequency condition: $\\Delta E = h\\nu = hc/\\lambda$.',
    ],
  },
  {
    id: 'note-25-2',
    title: '2. Band Theory of Solids and Pauli Exclusion',
    content: `When billions of atoms condense into a crystalline solid, their electron clouds overlap. By Pauli's exclusion principle, no two electrons can occupy the identical quantum state. As a consequence, each sharply defined discrete atomic energy level splits into $N$ closely spaced sub-levels forming a continuous **energy band**.

### Primary Energy Bands:
1. **Valence Band (VB):**
   The highest occupied energy band formed by valence electrons involved in bonding. At absolute zero ($0\\text{ K}$), the valence band is completely filled.
2. **Conduction Band (CB):**
   The next higher band composed of higher unoccupied energy states. Electrons in this band have broken free from parent atoms and can drift freely under an external electric field to conduct electric current.
3. **Forbidden Energy Gap (Bandgap, $E_g$):**
   The energy zone separating the top of the valence band from the bottom of the conduction band, in which no electron energy states can physically exist.`,
    keyTakeaways: [
      'Atomic energy level splitting in crystalline lattices creates continuous energy bands.',
      'Valence band contains bonding valence electrons; conduction band contains free charge carriers.',
      'Forbidden energy gap $E_g$ has zero allowed quantum energy states.',
    ],
  },
  {
    id: 'note-25-3',
    title: '3. Classification of Solids: Conductors, Semiconductors, and Insulators',
    content: `The electrical conductivity of solids varies by over 20 orders of magnitude, explained completely by their energy band structures:

### 1. Conductors (Metals):
- The valence band and conduction band **overlap** ($E_g = 0$), or the conduction band is partially filled even at $0\\text{ K}$.
- Vast numbers of electrons are permanently free to move ($n \\sim 10^{28}\\text{ m}^{-3}$).
- As temperature increases, lattice vibrations increase electron scattering, so **resistivity increases** (positive temperature coefficient $\\alpha > 0$).

### 2. Insulators:
- The valence band is completely full, and the conduction band is completely empty.
- They are separated by a **very wide forbidden gap** ($E_g > 3\\text{ to } 6\\text{ eV}$, e.g. Diamond $E_g \\approx 5.5\\text{ eV}$).
- Thermal energy at room temperature ($k_B T \\approx 0.026\\text{ eV}$) is utterly insufficient to excite electrons across the gap, resulting in negligible conductivity.

### 3. Semiconductors:
- Possess a **narrow forbidden gap** ($E_g \\approx 1.1\\text{ eV}$ for Silicon, $0.67\\text{ eV}$ for Germanium).
- At absolute zero ($0\\text{ K}$), they behave as perfect insulators.
- At room temperature, thermal excitation enables a small fraction of electrons to jump across $E_g$ into the conduction band.
- As temperature rises, carrier concentration multiplies exponentially, so **resistivity decreases** (negative temperature coefficient $\\alpha < 0$).`,
    keyTakeaways: [
      'Conductors: Bands overlap ($E_g = 0$); resistance rises with temperature.',
      'Insulators: Huge bandgap ($E_g > 3\\text{ eV}$); zero conduction at normal temperatures.',
      'Semiconductors: Moderate bandgap ($E_g \\sim 1\\text{ eV}$); resistance falls rapidly with temperature.',
    ],
  },
  {
    id: 'note-25-4',
    title: '4. Intrinsic Semiconductors and Hole Conduction',
    content: `An **intrinsic semiconductor** is a chemically pure semiconductor crystal (such as pure Silicon or Germanium) without any foreign dopant atoms.

### The Mechanism of Electron-Hole Pair Generation:
- Silicon has 4 valence electrons forming covalent bonds with 4 neighbouring silicon atoms.
- When thermal energy breaks a covalent bond, an electron is promoted to the conduction band, leaving behind an empty valence vacancy termed a **hole**.
- The hole behaves physically as an effective positive mobile charge ($+e = +1.602 \\times 10^{-19}\\text{ C}$) because neighbouring valence electrons can hop into the vacancy, causing the vacancy to migrate in the opposite direction.
- In intrinsic semiconductors, electrons and holes are generated in equal pairs:
$$n_e = n_h = n_i$$
where $n_i$ is the intrinsic carrier concentration (for Silicon at $300\\text{ K}$, $n_i \\approx 1.5 \\times 10^{16}\\text{ m}^{-3}$).

Total electric current in an intrinsic semiconductor is the sum of electron current and hole current:
$$I = I_e + I_h = e A (n_e v_e + n_h v_h)$$`,
    keyTakeaways: [
      'Thermal excitation generates electron-hole pairs simultaneously ($n_e = n_h = n_i$).',
      'A hole behaves as an effective mobile positive charge ($+e$) in the valence band.',
      'Both electrons in the CB and holes in the VB contribute to electrical conduction.',
    ],
  },
  {
    id: 'note-25-5',
    title: '5. Extrinsic Semiconductors: Doping Principles (n-type and p-type)',
    content: `Because the electrical conductivity of intrinsic semiconductors is very low, it is controlled and enhanced by several orders of magnitude through **doping**—the deliberate addition of a tiny controlled fraction (e.g. 1 part in $10^6$ to $10^8$) of suitable impurity atoms.

### 1. n-Type Semiconductor (Negative Majority):
- Produced by doping tetravalent Silicon ($4\\text{ valence electrons}$) with a **pentavalent donor impurity** having 5 valence electrons (Phosphorus $\\text{P}$, Arsenic $\\text{As}$, or Antimony $\\text{Sb}$).
- Four valence electrons form covalent bonds with surrounding Si atoms; the fifth extra electron is loosely bound and easily promoted to the conduction band at room temperature.
- **Majority carriers:** Free conduction electrons ($n_e \\gg n_h$).
- **Minority carriers:** Thermally generated holes.
- **Electrical Neutrality:** Despite excess mobile electrons, the bulk n-type crystal remains strictly **electrically neutral**, because each free electron is matched by a positively charged immobile donor ion ($P^+$) fixed in the lattice.

### 2. p-Type Semiconductor (Positive Majority):
- Produced by doping Silicon with a **trivalent acceptor impurity** having 3 valence electrons (Boron $\\text{B}$, Aluminium $\\text{Al}$, Gallium $\\text{Ga}$, or Indium $\\text{In}$).
- Three electrons bond with neighbours, leaving an incomplete covalent bond—a vacancy or **hole**.
- Valence electrons readily hop into this vacancy, leaving a hole elsewhere while creating an immobile negative acceptor ion ($B^-$).
- **Majority carriers:** Holes ($n_h \\gg n_e$).
- **Minority carriers:** Free electrons.
- The bulk p-type crystal is also completely **electrically neutral**.`,
    keyTakeaways: [
      'Doping with pentavalent donors (P, As) creates n-type semiconductors (majority electrons).',
      'Doping with trivalent acceptors (B, Al, In) creates p-type semiconductors (majority holes).',
      'Both n-type and p-type semiconductor crystals remain strictly electrically neutral overall.',
    ],
  },
  {
    id: 'note-25-6',
    title: '6. The p-n Junction Diode and Depletion Layer',
    content: `When a p-type semiconductor and an n-type semiconductor are fabricated as a continuous single crystalline structure, a **p-n junction** is formed.

### Formation of Depletion Layer and Barrier Potential:
1. **Carrier Diffusion:**
   Across the interface, majority holes from the p-region diffuse into the n-region, and majority electrons from the n-region diffuse into the p-region down their steep concentration gradients.
2. **Recombination and Immobile Ions:**
   Near the junction, diffusing electrons recombine with holes, neutralizing mobile charge carriers. This leaves behind a zone of uncompensated, immobile positive donor ions ($D^+$) on the n-side and immobile negative acceptor ions ($A^-$) on the p-side.
3. **Depletion Layer:**
   This thin central region (thickness $\\sim 0.1 - 1\\ \\mu\\text{m}$) depleted of mobile charge carriers is termed the **depletion layer**.
4. **Built-in Barrier Potential ($V_0$):**
   The uncompensated ions create an internal electric field $\\vec{E}_{\\text{barrier}}$ pointing from the n-side to the p-side. This field exerts a repulsive force halting further majority carrier diffusion. The resulting potential difference across the depletion layer is the **barrier potential** ($V_0 \\approx 0.7\\text{ V}$ for Silicon, $0.3\\text{ V}$ for Germanium).`,
    keyTakeaways: [
      'Carrier diffusion across the junction leaves behind a zone of immobile ions: the depletion layer.',
      'The internal barrier field prevents further majority carrier diffusion, achieving thermal equilibrium.',
      'Built-in barrier potential is $\\\\approx 0.7\\text{ V}$ for Silicon and $\\\\approx 0.3\\text{ V}$ for Germanium.',
    ],
  },
  {
    id: 'note-25-7',
    title: '7. Biasing of the p-n Junction: Forward and Reverse Characteristics',
    content: `### 1. Forward Biasing:
- Connect the **p-side to the positive terminal** and the **n-side to the negative terminal** of an external battery.
- The external voltage opposes the internal barrier potential.
- When $V_{\\text{applied}} > V_0$ ($0.7\\text{ V}$ for Si):
  - The depletion layer width shrinks drastically.
  - The potential barrier is overcome.
  - Majority carriers cross the junction in vast numbers, producing a large forward current that rises exponentially with voltage.

### 2. Reverse Biasing:
- Connect the **p-side to the negative terminal** and the **n-side to the positive terminal**.
- The external voltage reinforces the internal barrier potential.
  - The depletion layer widens significantly.
  - The barrier height increases, completely blocking majority carrier flow.
  - Only a minute, temperature-dependent **reverse saturation current** ($I_0 \\sim \\text{nA}$ to $\\mu\\text{A}$) flows, carried by minority carriers.
- Thus, the p-n junction acts as a **one-way valve (rectifier)** for electric current.`,
    keyTakeaways: [
      'Forward bias ($p \\to +, n \\to -$): Depletion layer narrows; large current flows beyond $V_0$.',
      'Reverse bias ($p \\to -, n \\to +$): Depletion layer widens; only minute minority leakage current flows.',
      'The p-n junction enables AC-to-DC rectification and digital switching.',
    ],
  },
];

export const PHYSICS_CHAPTER25_WORKED_EXAMPLES: PhysicsWorkedExample[] = [
  {
    id: 'ex-25-1',
    title: 'Photon Emission Wavelength for Hydrogen Transition n = 3 to n = 2',
    problem: 'An electron in a hydrogen atom undergoes a transition from the second excited state ($n = 3, E_3 = -1.51\\text{ eV}$) down to the first excited state ($n = 2, E_2 = -3.39\\text{ eV}$). Calculate the energy of the emitted photon in electron-volts and its wavelength in nanometres. Identify which spectral line this corresponds to.',
    given: {
      'Initial energy (E_3)': '-1.51 eV',
      'Final energy (E_2)': '-3.39 eV',
      'Planck constant (h)': '6.626 × 10^-34 J·s',
      'Speed of light (c)': '3.0 × 10^8 m/s',
      'Conversion': '1 eV = 1.602 × 10^-19 J',
    },
    formula: '\\Delta E = E_3 - E_2 = \\frac{h c}{\\lambda} \\implies \\lambda = \\frac{h c}{\\Delta E}',
    steps: [
      'Step 1: Calculate energy difference in eV:',
      '$$\\Delta E = E_3 - E_2 = -1.51\\text{ eV} - (-3.39\\text{ eV}) = +1.88\\text{ eV}$$.',
      'Step 2: Convert photon energy into Joules:',
      '$$\\Delta E = 1.88\\text{ eV} \\times (1.602 \\times 10^{-19}\\text{ J/eV}) = 3.012 \\times 10^{-19}\\text{ J}$$.',
      'Step 3: Calculate wavelength using $\\lambda = \\frac{h c}{\\Delta E}$:',
      '$$\\lambda = \\frac{(6.626 \\times 10^{-34}\\text{ J}\\cdot\\text{s})(3.0 \\times 10^8\\text{ m/s})}{3.012 \\times 10^{-19}\\text{ J}} = \\frac{1.988 \\times 10^{-25}}{3.012 \\times 10^{-19}} = 6.60 \\times 10^{-7}\\text{ m} = 656\\text{ nm}$$.',
    ],
    result: 'ΔE = 1.88 eV, λ = 656 nm (Red H-alpha line of Balmer series)',
    explanation: 'A wavelength of 656 nm lies in the red portion of the visible spectrum and represents the famous H-alpha line of the Balmer emission series.',
  },
  {
    id: 'ex-25-2',
    title: 'Energy Bandgap from Optical Absorption Cutoff Wavelength',
    problem: 'Pure silicon crystal becomes transparent to electromagnetic radiation for wavelengths longer than $1.1\\ \\mu\\text{m}$. Calculate the forbidden energy gap $E_g$ of silicon in electron-volts.',
    given: {
      'Cutoff wavelength (\\lambda_{\\text{cutoff}})': '1.1 μm = 1.1 × 10^-6 m',
      'Planck constant (h)': '6.63 × 10^-34 J·s',
      'Speed of light (c)': '3.0 × 10^8 m/s',
    },
    formula: 'E_g = \\frac{h c}{\\lambda_{\\text{cutoff}}}',
    steps: [
      'Photons with energy less than the bandgap cannot promote valence electrons into the conduction band and thus pass through unabsorbed.',
      'Calculate threshold photon energy in Joules:',
      '$$E_g = \\frac{(6.63 \\times 10^{-34}\\text{ J}\\cdot\\text{s})(3.0 \\times 10^8\\text{ m/s})}{1.1 \\times 10^{-6}\\text{ m}} = \\frac{1.989 \\times 10^{-25}}{1.1 \\times 10^{-6}} = 1.808 \\times 10^{-19}\\text{ J}$$.',
      'Convert to electron-volts:',
      '$$E_g = \\frac{1.808 \\times 10^{-19}\\text{ J}}{1.602 \\times 10^{-19}\\text{ J/eV}} = 1.128\\text{ eV} \\approx 1.13\\text{ eV}$$.',
    ],
    result: 'E_g = 1.13 eV',
    explanation: 'The fundamental optical absorption edge directly yields the semiconductor bandgap of 1.1 eV for crystalline silicon.',
  },
  {
    id: 'ex-25-3',
    title: 'Acceptor Atom Concentration in Indium-Doped Silicon',
    problem: 'A silicon specimen has an atomic number density of $5.0 \\times 10^{28}\\text{ atoms/m}^3$. If it is doped with Indium (trivalent) at a ratio of 1 Indium atom per $10^8$ silicon atoms, calculate the number and nature of dopant atoms per cubic metre.',
    given: {
      'Silicon atomic density': '5.0 × 10^28 atoms/m³',
      'Doping ratio': '1 Indium per 10^8 Silicon',
      'Indium valency': '3 (Trivalent)',
    },
    formula: 'N_A = \\frac{\\text{Silicon Density}}{\\text{Doping Ratio}}',
    steps: [
      'Since Indium is trivalent (Group 13), it creates holes and acts as an **acceptor** impurity.',
      'Calculate acceptor concentration $N_A$:',
      '$$N_A = \\frac{5.0 \\times 10^{28}\\text{ atoms/m}^3}{10^8} = 5.0 \\times 10^{20}\\text{ atoms/m}^3$$.',
      'Each Indium atom contributes one mobile hole in the valence band.',
    ],
    result: 'N_A = 5.0 × 10^20 acceptor atoms/m³',
    explanation: 'Doping at a minuscule ratio of 1 part in 100 million provides 5 × 10^20 holes/m³, increasing conductivity by over a factor of 10,000.',
  },
  {
    id: 'ex-25-4',
    title: 'Threshold Photon Wavelength for Germanium Photodetector',
    problem: 'Germanium has a narrow forbidden energy bandgap of $E_g = 0.67\\text{ eV}$. What is the maximum wavelength of an incident photon capable of creating an electron-hole pair in a Germanium photodiode?',
    given: {
      'Bandgap (E_g)': '0.67 eV = 0.67 × 1.602 × 10^-19 J = 1.073 × 10^-19 J',
      'h · c': '1.989 × 10^-25 J·m',
    },
    formula: '\\lambda_{\\text{max}} = \\frac{h c}{E_g}',
    steps: [
      'Use the threshold condition where photon energy equals bandgap energy: $E_\\gamma = E_g$.',
      '$$\\lambda_{\\text{max}} = \\frac{h c}{E_g} = \\frac{1.989 \\times 10^{-25}\\text{ J}\\cdot\\text{m}}{1.073 \\times 10^{-19}\\text{ J}} = 1.853 \\times 10^{-6}\\text{ m} = 1.85\\ \\mu\\text{m}$$.',
    ],
    result: 'λ_max = 1.85 μm (Infrared radiation)',
    explanation: 'Because Germanium responds to infrared wavelengths up to 1.85 μm, it is extensively used in optical fibre telecommunication receivers operating at 1.3 μm and 1.55 μm.',
  },
];

export const PHYSICS_CHAPTER25_MCQS: PhysicsMCQ[] = [
  {
    id: 'mcq-25-1',
    questionNumber: 1,
    question: 'Barrier potential difference in semiconductor physics is the potential difference established across the:',
    choices: [
      'Terminals of a cell',
      'Depletion layer',
      'Capacitor plates',
      'Ends of a metallic conductor',
    ],
    correctIndex: 1, // Option B: Depletion layer
    explanation: 'The barrier potential difference is the electrostatic potential difference established across the depletion layer of a p-n junction due to immobile uncompensated donor and acceptor ions.',
  },
  {
    id: 'mcq-25-2',
    questionNumber: 2,
    question: 'A transformer is an electrical device designed specifically to:',
    choices: [
      'Convert mechanical energy into electrical energy',
      'Convert alternating current to direct current',
      'Convert direct current to alternating current',
      'Transform AC voltage to higher or lower levels',
    ],
    correctIndex: 3, // Option D: Transform AC voltage
    explanation: 'A transformer operates on Faraday\'s mutual electromagnetic induction to step up or step down alternating voltage levels at constant frequency.',
  },
  {
    id: 'mcq-25-3',
    questionNumber: 3,
    question: 'Alternating current (AC) is converted into direct current (DC) by using a:',
    choices: [
      'Transformer',
      'Rectifier',
      'Inductor',
      'Triode',
    ],
    correctIndex: 1, // Option B: Rectifier
    explanation: 'A rectifier circuit (utilizing p-n junction diodes) allows current to pass in only one direction, successfully converting bidirectional AC into unidirectional DC.',
  },
  {
    id: 'mcq-25-4',
    questionNumber: 4,
    question: 'When pure Germanium is doped with a trivalent impurity like Aluminium, the electrical conduction is predominantly due to:',
    choices: [
      'Conduction electrons',
      'Holes',
      'Lattice protons',
      'Positrons',
    ],
    correctIndex: 1, // Option B: Holes
    explanation: 'Trivalent impurities (Aluminium, Boron, Indium) have only 3 valence electrons, creating valence vacancies or holes that act as positive majority charge carriers.',
  },
  {
    id: 'mcq-25-5',
    questionNumber: 5,
    question: 'If Germanium is doped with a donor impurity to create an n-type semiconductor, the donor atoms should be:',
    choices: [
      'Tetravalent',
      'Pentavalent',
      'Trivalent',
      'Monovalent',
    ],
    correctIndex: 1, // Option B: Pentavalent
    explanation: 'Donor impurities must be pentavalent (5 valence electrons, e.g. Phosphorus, Arsenic, Antimony) so that the fifth extra electron can be donated as a free conduction carrier.',
  },
  {
    id: 'mcq-25-6',
    questionNumber: 6,
    question: 'A sample of n-type silicon crystal:',
    choices: [
      'Contains an excess of free electrons and therefore possesses a net negative charge',
      'Contains an excess of free electrons and remains electrically neutral overall',
      'Predominantly contains trivalent acceptor impurities',
      'Contains only tetravalent silicon atoms',
    ],
    correctIndex: 1, // Option B: Electrically neutral overall
    explanation: 'Although free electrons outnumber holes, the total number of protons in the nuclei of silicon and donor atoms exactly balances the total number of orbital electrons; hence the sample is strictly electrically neutral.',
  },
  {
    id: 'mcq-25-7',
    questionNumber: 7,
    question: 'When Arsenic is added as an impurity to Silicon, the resulting material formed is a:',
    choices: [
      'n-type conductor',
      'n-type semiconductor',
      'p-type conductor',
      'p-type semiconductor',
    ],
    correctIndex: 1, // Option B: n-type semiconductor
    explanation: 'Arsenic is a pentavalent donor impurity; when incorporated into tetravalent silicon, it produces an n-type semiconductor.',
  },
  {
    id: 'mcq-25-8',
    questionNumber: 8,
    question: 'Three semiconductors are arranged in increasing order of their forbidden energy gap (Eg). The correct arrangement is:',
    choices: [
      'Tellurium, Germanium, Silicon',
      'Tellurium, Silicon, Germanium',
      'Silicon, Germanium, Tellurium',
      'Silicon, Tellurium, Germanium',
    ],
    correctIndex: 0, // Option A: Te (0.33 eV) < Ge (0.67 eV) < Si (1.12 eV)
    explanation: 'The bandgap values are: Tellurium ($E_g \\approx 0.33\\text{ eV}$), Germanium ($E_g \\approx 0.67\\text{ eV}$), and Silicon ($E_g \\approx 1.12\\text{ eV}$).',
  },
  {
    id: 'mcq-25-9',
    questionNumber: 9,
    question: 'A p-type semiconductor is obtained when:',
    choices: [
      'A silicon crystal is doped with arsenic impurity',
      'A silicon crystal is doped with antimony impurity',
      'A germanium crystal is doped with boron impurity',
      'A germanium crystal is doped with phosphorus impurity',
    ],
    correctIndex: 2, // Option C: Germanium doped with boron
    explanation: 'Boron is a trivalent impurity (Group 13); doping tetravalent Germanium with Boron introduces hole carriers, forming a p-type semiconductor.',
  },
  {
    id: 'mcq-25-10',
    questionNumber: 10,
    question: 'The electric current passing through a p-n junction is virtually negligible when the junction is:',
    choices: [
      'Forward biased',
      'Reverse biased',
      'Positively biased',
      'Unbiased with zero barrier',
    ],
    correctIndex: 1, // Option B: Reverse biased
    explanation: 'Under reverse bias ($p \\to -, n \\to +$), the external voltage broadens the depletion layer and increases barrier height, preventing majority carrier flow and reducing current to a minuscule minority leakage current.',
  },
  {
    id: 'mcq-25-11',
    questionNumber: 11,
    question: 'Silicon is a semiconductor. On adding a small quantity of Arsenic dopant to it, its electrical conductivity:',
    choices: [
      'Increases',
      'Decreases',
      'Remains the same',
      'Becomes zero',
    ],
    correctIndex: 0, // Option A: Increases
    explanation: 'Doping with pentavalent Arsenic supplies millions of free conduction electrons per unit volume, increasing electrical conductivity by several orders of magnitude.',
  },
  {
    id: 'mcq-25-12',
    questionNumber: 12,
    question: 'Indium impurity is mixed in a silicon specimen. If on average, 1 Indium atom per 10^8 silicon atoms is doped and the number density of silicon is 5 × 10^28 atoms/m³, then the number and nature of dopant atoms per cubic metre will be:',
    choices: [
      '5 × 10^20 acceptor',
      '5 × 10^20 donor',
      '5 × 10^36 acceptor',
      '5 × 10^36 donor',
    ],
    correctIndex: 0, // Option A: 5 × 10^20 acceptor
    explanation: 'Indium is trivalent and acts as an acceptor impurity. Its density is $N_A = \\frac{5 \\times 10^{28}}{10^8} = 5 \\times 10^{20}\\text{ acceptor atoms/m}^3$.',
  },
];

export const PHYSICS_CHAPTER25_EXERCISES_WRITTEN: PhysicsWrittenQuestion[] = [
  {
    id: 'q-25-13',
    questionNumber: 13,
    category: 'Theoretical',
    title: 'Distinction Between Conductors and Semiconductors Based on Band Theory',
    prompt: 'Based on the energy band theory of solids, how do you distinguish between an electrical conductor and a semiconductor?',
    answer: `1. **Conductors (Metals):**
- **Band Structure:** The valence band and conduction band **overlap** ($E_g = 0$), or the conduction band is partially filled even at absolute zero ($0\\text{ K}$).
- **Charge Carriers:** A vast reservoir of free electrons ($\\\\sim 10^{28}\\text{ m}^{-3}$) is permanently available in the conduction band without requiring thermal excitation.
- **Temperature Effect:** As temperature rises, lattice vibrations scatter conduction electrons, so **resistivity increases** (positive temperature coefficient).

2. **Semiconductors:**
- **Band Structure:** The valence band is completely filled and conduction band is completely empty at $0\\text{ K}$, separated by a **narrow forbidden energy gap** ($E_g \\sim 1\\text{ eV}$, e.g. $1.1\\text{ eV}$ for Si, $0.67\\text{ eV}$ for Ge).
- **Charge Carriers:** At room temperature, thermal excitation promotes electrons into the conduction band, simultaneously creating holes in the valence band.
- **Temperature Effect:** Rising temperature exponentially increases the concentration of electron-hole pairs, so **resistivity decreases** (negative temperature coefficient).`,
  },
  {
    id: 'q-25-14',
    questionNumber: 14,
    category: 'Theoretical',
    title: 'Formation of p-Type Semiconductor by Doping',
    prompt: 'How is a p-type semiconductor formed? Explain the microscopic mechanism of conduction.',
    answer: `1. **Formation:**
A p-type semiconductor is created by doping a pure tetravalent semiconductor crystal (Silicon or Germanium, with 4 valence electrons) with a small, controlled concentration of a **trivalent acceptor impurity** (such as Boron, Aluminium, Gallium, or Indium, having 3 valence electrons).

2. **Microscopic Mechanism:**
- The trivalent atom takes the place of a silicon atom in the crystal lattice. Its 3 valence electrons form covalent bonds with three adjacent silicon atoms.
- For the fourth bond, there is a missing electron, creating a vacancy or **hole**.
- A small amount of thermal energy allows an electron from a neighbouring covalent bond to jump into this vacancy, leaving a new hole behind.
- Consequently, the hole migrates freely through the valence band, behaving as a mobile positive charge ($+1.6 \\times 10^{-19}\\text{ C}$).
- The acceptor atom, having acquired an electron, becomes an immobile negative ion ($B^-$).
- **Majority Carriers:** Holes; **Minority Carriers:** Thermally generated electrons.`,
  },
  {
    id: 'q-25-15',
    questionNumber: 15,
    category: 'Conceptual',
    title: 'Formation of Depletion Layer at p-n Junction Interface',
    prompt: 'When p-type and n-type semiconductor materials are interfaced, there exists a depletion layer at the boundary. Why does this layer form?',
    answer: `1. **Carrier Diffusion:**
At the instant the p-n junction is formed, a steep concentration gradient exists across the boundary: the p-side has an overwhelming abundance of holes, while the n-side has an abundance of free electrons. Consequently, holes diffuse into the n-region and electrons diffuse into the p-region.

2. **Recombination and Immobile Ions:**
As diffusing electrons cross the metallurgical interface, they fall into holes and recombine. This recombination completely eliminates mobile charge carriers near the junction.
- On the n-side, donors that lost electrons become **immobile positive ions** ($P^+$).
- On the p-side, acceptors that gained electrons become **immobile negative ions** ($B^-$).

3. **Creation of the Depletion Layer:**
This region devoid of free mobile carriers is called the **depletion layer**. The uncompensated immobile ions generate an internal electric field directed from the n-side to the p-side, establishing an electrostatic barrier potential ($V_0$) that counterbalances diffusion and prevents further carrier transfer.`,
  },
  {
    id: 'q-25-16',
    questionNumber: 16,
    category: 'Theoretical',
    title: 'Variation of Semiconductor Conductivity with Temperature',
    prompt: 'How does the electrical conductivity of a semiconductor vary with temperature? Explain the underlying physical mechanism.',
    answer: `1. **Temperature Relationship:**
The electrical conductivity ($\\sigma$) of a semiconductor **increases exponentially with increasing temperature** (its resistivity decreases, $\\alpha < 0$).

2. **Physical Mechanism:**
- Conductivity is given by $\\sigma = e(n_e \\mu_e + n_h \\mu_h)$, where $n$ is carrier number density and $\\mu$ is carrier mobility.
- In semiconductors, as temperature $T$ rises, thermal energy ($k_B T$) breaks additional covalent bonds, promoting electrons from the valence band across the forbidden gap $E_g$ into the conduction band:
$$n_i(T) \\propto T^{3/2} e^{-E_g / (2 k_B T)}$$
- Although increased lattice vibrations slightly reduce carrier mobility $\\mu$, the exponential multiplication in carrier density $n$ overwhelmingly dominates.
- Consequently, the electrical conductivity rises sharply with temperature, making semiconductors valuable as thermistors and thermal sensors.`,
  },
  {
    id: 'q-25-17',
    questionNumber: 17,
    category: 'Conceptual',
    title: 'Low Electrical Conductivity of Intrinsic Semiconductors',
    prompt: 'The electrical conductivity of an intrinsic semiconductor is exceptionally low at room temperature. Why?',
    answer: `1. In an intrinsic (pure) semiconductor like Silicon, all four valence electrons are tightly bound in stable, localized covalent bonds.
2. To participate in conduction, an electron must overcome the forbidden bandgap ($E_g \\approx 1.12\\text{ eV}$ for Si).
3. At standard room temperature ($T = 300\\text{ K}$), the average thermal energy per degree of freedom is only $k_B T \\approx 0.026\\text{ eV}$, which is far smaller than the $1.12\\text{ eV}$ required.
4. By the Maxwell-Boltzmann/Fermi-Dirac distribution, only an infinitesimal fraction ($e^{-E_g / 2k_B T} \\approx e^{-21.5} \\approx 10^{-10}$) of electrons possesses sufficient energy to cross the gap.
5. In pure silicon, this yields an intrinsic carrier concentration of only $n_i \\approx 1.5 \\times 10^{16}\\text{ m}^{-3}$, compared to $10^{28}\\text{ m}^{-3}$ in copper. With so few free carriers, intrinsic conductivity is virtually negligible.`,
  },
  {
    id: 'q-25-18',
    questionNumber: 18,
    category: 'Conceptual',
    title: 'Semiconductor Insulating Behavior Near Absolute Zero',
    prompt: 'Why is a pure semiconductor virtually an insulator at low temperatures and absolute zero?',
    answer: `1. At absolute zero ($0\\text{ K}$), all thermal agitation ceases completely.
2. Every valence electron occupies its lowest available energy state, rendering the valence band completely filled and the conduction band completely empty.
3. Because no thermal energy exists to bridge the forbidden energy gap ($E_g$), zero electrons enter the conduction band and zero holes exist in the valence band.
4. When an external electric field is applied, no unoccupied quantum states are accessible within the filled valence band (Pauli exclusion principle), and no carriers exist in the conduction band.
5. Therefore, no electric charge can drift, and the pure semiconductor behaves as a perfect electrical insulator.`,
  },
  {
    id: 'q-25-19',
    questionNumber: 19,
    category: 'Conceptual',
    title: 'Definition and Significance of Doping',
    prompt: 'What do you mean by doping in semiconductor physics? Why is it performed?',
    answer: `1. **Definition:**
Doping is the deliberate and controlled addition of a minute concentration of specific impurity atoms (typically 1 part per $10^6$ to $10^8$) to an intrinsic semiconductor crystal lattice.

2. **Significance & Purpose:**
- Pure intrinsic semiconductors have poor, thermally dependent conductivity unsuitable for reliable electronic circuits.
- Doping introduces energy levels inside the forbidden gap close to band edges:
  - **Donor levels** just below the conduction band in n-type material.
  - **Acceptor levels** just above the valence band in p-type material.
- This dramatically elevates majority carrier concentration by thousands of times at room temperature, enabling precise electronic control to fabricate diodes, transistors, integrated circuits, and solar cells.`,
  },
  {
    id: 'q-25-20',
    questionNumber: 20,
    category: 'Theoretical',
    title: 'Definition of the Forbidden Energy Gap',
    prompt: 'What do you mean by the forbidden energy gap in band theory?',
    answer: `1. **Definition:**
The **forbidden energy gap** (or bandgap, $E_g$) is the energy difference between the top of the highest occupied valence band ($E_v$) and the bottom of the lowest unoccupied conduction band ($E_c$):
$$E_g = E_c - E_v$$

2. **Physical Characteristics:**
- No quantum electron energy states are permitted to exist within this energy interval in a perfect crystal lattice.
- An electron must absorb energy at least equal to $E_g$ (via thermal excitation, photon absorption, or high electric field) to jump from the valence band into the conduction band.
- The magnitude of $E_g$ determines whether a substance is a conductor ($E_g = 0$), semiconductor ($E_g \\approx 1\\text{ eV}$), or insulator ($E_g > 3\\text{ eV}$).`,
  },
  {
    id: 'q-25-21',
    questionNumber: 21,
    category: 'Theoretical',
    title: 'Extrinsic Semiconductors and Formation of Potential Barrier in p-n Junction',
    prompt: 'What is an extrinsic semiconductor? Explain in detail the formation of the potential barrier and depletion layer in a p-n junction.',
    answer: `1. **Extrinsic Semiconductor:**
An extrinsic semiconductor is a doped semiconductor whose electrical properties are dominated by intentionally introduced impurity atoms (either n-type via pentavalent donors or p-type via trivalent acceptors).

2. **Formation of Depletion Layer and Potential Barrier:**
- When p-type and n-type regions are formed in intimate crystalline contact, carrier diffusion begins immediately due to the concentration gradient: holes diffuse from p to n, and electrons diffuse from n to p.
- As crossing electrons and holes meet near the interface, they recombine and neutralize each other.
- This leaves behind unneutralized, fixed ion cores embedded in the crystal lattice:
  - Positive donor ions ($D^+$) on the n-side.
  - Negative acceptor ions ($A^-$) on the p-side.
- This central region, devoid of mobile charge carriers, is the **depletion layer**.
- The separated positive and negative space charge sets up an internal electric field $\\vec{E}$ from n to p.
- This field creates an electrostatic potential difference across the junction termed the **potential barrier** ($V_0 \\approx 0.7\\text{ V}$ in Si). The barrier exerts a force opposing further majority diffusion, establishing stable dynamic equilibrium.`,
  },
];

export const PHYSICS_CHAPTER25_REVISION_CONCEPTS: PhysicsRevisionConcept[] = [
  {
    id: 'rev-25-1',
    title: 'Quantized Energy Levels in Atoms',
    summary: 'Discrete electronic states in isolated atoms; ground state of hydrogen is -13.6 eV.',
    formulae: ['E_n = -\\frac{13.6\\text{ eV}}{n^2}', '\\Delta E = E_i - E_f = h\\nu = \\frac{hc}{\\lambda}'],
  },
  {
    id: 'rev-25-2',
    title: 'Band Theory and Solid Classification',
    summary: 'Valence band, conduction band, and forbidden gap determine conductor, semiconductor, and insulator behavior.',
    formulae: ['E_g = E_c - E_v', '\\text{Conductors: } E_g = 0', '\\text{Insulators: } E_g > 3\\text{ eV}'],
  },
  {
    id: 'rev-25-3',
    title: 'Intrinsic and Extrinsic Semiconductors',
    summary: 'Pure semiconductors have n_e = n_h = n_i; doping with donors creates n-type, acceptors create p-type.',
    formulae: ['n_e n_h = n_i^2', 'I = eA(n_e v_e + n_h v_h)', '\\sigma = e(n_e \\mu_e + n_h \\mu_h)'],
  },
  {
    id: 'rev-25-4',
    title: 'p-n Junction Diode and Depletion Layer',
    summary: 'Diffusion of majority carriers creates depletion layer of uncompensated ions and built-in barrier potential.',
    formulae: ['V_0(\\text{Si}) \\approx 0.7\\text{ V}', 'V_0(\\text{Ge}) \\approx 0.3\\text{ V}'],
  },
  {
    id: 'rev-25-5',
    title: 'Junction Biasing and Rectification',
    summary: 'Forward bias collapses barrier for large conduction; reverse bias widens barrier blocking majority flow.',
    formulae: ['I = I_0(e^{eV / k_B T} - 1)', '\\text{Forward: } V > V_0', '\\text{Reverse: } I \\approx -I_0'],
  },
];

export const PHYSICS_CHAPTER25_PROJECT_WORK = {
  title: 'Investigating Temperature-Dependent Resistance of an NTC Thermistor',
  description: 'Set up an experiment using an NTC thermistor immersed in a temperature-controlled water bath. Record thermistor resistance using a digital multimeter from $0^\\circ\\text{C}$ to $100^\\circ\\text{C}$ in $10^\\circ\\text{C}$ increments. Plot $\\ln(R)$ against $1/T$ (in Kelvin). From the slope of the resulting linear Arrhenius characteristic, determine the semiconductor energy bandgap $E_g$ of the thermistor material.',
};
