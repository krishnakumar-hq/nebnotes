/**
 * Comprehensive learning data for Grade 11 Physics Chapter 24: Nuclear Physics
 * Textbook pages 459-486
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

export const PHYSICS_CHAPTER24_METADATA = {
  chapterNumber: 24,
  chapterId: 'g11-phy-c24',
  title: 'Nuclear Physics',
  subtitle: 'Rutherford Scattering, Mass Defect, Binding Energy, Fission, and Thermonuclear Fusion',
  curriculumArea: 'Modern Physics',
  sourcePages: '459–486',
};

export const PHYSICS_CHAPTER24_NOTES: PhysicsNoteSection[] = [
  {
    id: 'note-24-1',
    title: '1. Discovery of the Nucleus: Rutherford\'s Alpha-Scattering Experiment',
    content: `In 1911, Ernest Rutherford, Hans Geiger, and Ernest Marsden bombarded a very thin sheet of gold foil (thickness $\\sim 10^{-7}\\text{ m}$) with energetic alpha particles ($\\text{He}^{2+}$ nuclei, $E_k \\approx 4 - 8\\text{ MeV}$) emitted from a radioactive bismuth/radium source inside an evacuated chamber.

### Observations:
1. **Most $\\alpha$-particles ($> 99.9\\%$)** passed straight through the gold foil undeflected or with negligible scattering angles ($< 1^\\circ$).
2. **A small fraction (about 1 in 8,000)** suffered substantial deflections through angles greater than $90^\\circ$.
3. **Very rarely**, an alpha particle rebounded backwards along its trajectory with a deflection of nearly $180^\\circ$.

### Rutherford\'s Deductions:
- Because the vast majority passed through without deflection, **most of the volume of the atom is entirely empty space**.
- The large-angle deflections and backward rebounding prove that **the positive charge and virtually all the mass of the atom are concentrated in an extraordinarily dense, compact central core called the nucleus**.
- The orbiting electrons occupy the vast surrounding space and contribute negligible inertia to affect the massive $\\alpha$-particle trajectory.

### Distance of Closest Approach ($r_0$):
For a head-on collision (scattering angle $\\theta = 180^\\circ$), an $\\alpha$-particle of mass $m$, charge $q_1 = +2e$, and initial velocity $v$ decelerates as it approaches the stationary gold nucleus of charge $q_2 = +Ze$. At closest approach distance $r_0$, all initial kinetic energy converts into electrostatic potential energy:
$$E_k = \\frac{1}{4\\pi\\varepsilon_0} \\frac{(2e)(Ze)}{r_0}$$
$$r_0 = \\frac{1}{4\\pi\\varepsilon_0} \\frac{2 Z e^2}{E_k}$$
For gold ($Z = 79$) and $E_k = 7.7\\text{ MeV} = 1.23 \\times 10^{-12}\\text{ J}$:
$$r_0 \\approx 3.0 \\times 10^{-14}\\text{ m} = 30\\text{ fm}$$
This demonstrates that nuclear dimensions are on the order of femtometres ($10^{-15}\\text{ m}$), roughly $10{,}000$ times smaller than the overall atomic diameter ($10^{-10}\\text{ m}$).`,
    keyTakeaways: [
      'Alpha scattering proved the existence of a dense, positively charged nucleus in empty atomic space.',
      'Head-on distance of closest approach: $r_0 = \\frac{2 Z e^2}{4\\pi\\varepsilon_0 E_k}$.',
      'Nuclear radius ($\\\\sim 10^{-14}\\text{ m}$) is about $10^{-4}$ times smaller than the atomic radius ($\\\\sim 10^{-10}\\text{ m}$).',
    ],
  },
  {
    id: 'note-24-2',
    title: '2. Nuclear Constitution, Size, and Density',
    content: `### Nuclear Terminology:
An atomic nucleus contains $Z$ protons and $N$ neutrons, collectively referred to as **nucleons**.
- **Atomic Number ($Z$):** Number of protons; determines chemical element identity.
- **Neutron Number ($N$):** Number of neutrons.
- **Mass Number ($A$):** Total nucleon count: $A = Z + N$.
- **Nuclide Notation:** $^A_Z\\text{X}$ (e.g., $^{235}_{92}\\text{U}$, $^{12}_6\\text{C}$).

### Isotopes, Isobars, and Isotones:
- **Isotopes:** Nuclides with identical proton number $Z$ but differing nucleon numbers $A$ (e.g., $^{12}_6\\text{C}, ^{14}_6\\text{C}$).
- **Isobars:** Nuclides with identical nucleon number $A$ but differing proton numbers $Z$ (e.g., $^{40}_{18}\\text{Ar}, ^{40}_{20}\\text{Ca}$).
- **Isotones:** Nuclides with identical neutron number $N = A - Z$.

### Nuclear Radius:
High-energy electron scattering measurements demonstrate that nuclear radius scales with nucleon number $A$:
$$R = R_0 A^{1/3}$$
where $R_0 = 1.2 \\times 10^{-15}\\text{ m} = 1.2\\text{ fm}$.

### Nuclear Density:
Nuclear volume is $V = \\frac{4}{3}\\pi R^3 = \\frac{4}{3}\\pi R_0^3 A$.
With average nucleon mass $m \\approx 1.66 \\times 10^{-27}\\text{ kg}$, nuclear mass is $M = A \\cdot m$.
$$\\rho_{\\text{nuclear}} = \\frac{M}{V} = \\frac{A m}{\\frac{4}{3}\\pi R_0^3 A} = \\frac{3 m}{4\\pi R_0^3}$$
Notice that $A$ cancels out completely. Hence, **all atomic nuclei possess approximately the same immense density**:
$$\\rho_{\\text{nuclear}} \\approx 2.3 \\times 10^{17}\\text{ kg}\\cdot\\text{m}^{-3}$$
A single cubic centimetre of pure nuclear matter would have a mass of over 200 million metric tons.`,
    keyTakeaways: [
      'Nuclear radius scales cubically: $R = R_0 A^{1/3}$ ($R_0 \\approx 1.2\\text{ fm}$).',
      'Nuclear density is independent of nucleon number $A$: $\\rho \\approx 2.3 \\times 10^{17}\\text{ kg/m}^3$.',
      'Unified atomic mass unit: $1\\text{ u} = 1.6605 \\times 10^{-27}\\text{ kg} = 931.5\\text{ MeV}/c^2$.',
    ],
  },
  {
    id: 'note-24-3',
    title: '3. Mass-Energy Equivalence, Annihilation, and Pair Creation',
    content: `In 1905, Albert Einstein deduced from Special Relativity that mass and energy are interconvertible manifestations of the same entity:
$$E = m c^2$$
where $c = 2.998 \\times 10^8\\text{ m/s}$ is the speed of light in vacuum.

### Unified Atomic Mass Unit ($1\\text{ u}$) to Energy:
$$E = (1.66054 \\times 10^{-27}\\text{ kg}) \\times (2.9979 \\times 10^8\\text{ m/s})^2 = 1.4924 \\times 10^{-10}\\text{ J}$$
Converting to Mega-electronvolts ($1\\text{ eV} = 1.6022 \\times 10^{-19}\\text{ J}$):
$$1\\text{ u} \\equiv \\frac{1.4924 \\times 10^{-10}\\text{ J}}{1.6022 \\times 10^{-13}\\text{ J/MeV}} = 931.5\\text{ MeV}$$

### Annihilation and Pair Production:
- **Pair Annihilation:** When a particle encounters its antiparticle (e.g., an electron $e^-$ and positron $e^+$), their rest mass is entirely converted into electromagnetic radiation (two high-energy gamma-ray photons emitted in opposite directions to conserve linear momentum):
$$e^- + e^+ \\to 2\\gamma$$
The minimum photon energy is $E_\\gamma = m_e c^2 = 0.511\\text{ MeV}$.
- **Pair Creation:** A high-energy gamma-ray photon ($h\\nu \\ge 2 m_e c^2 = 1.022\\text{ MeV}$) passing near a heavy nucleus can spontaneously transform into an electron-positron pair:
$$\\gamma \\to e^- + e^+$$`,
    keyTakeaways: [
      'Einstein relation: $E = \\Delta m c^2$.',
      'One atomic mass unit ($1\\text{ u}$) is equivalent to $931.5\\text{ MeV}$.',
      'Pair annihilation $e^- + e^+ \\to 2\\gamma$ and pair creation $\\gamma \\to e^- + e^+$ directly demonstrate mass-energy interconversion.',
    ],
  },
  {
    id: 'note-24-4',
    title: '4. Strong Nuclear Force, Mass Defect, and Binding Energy',
    content: `### Strong Nuclear Force:
Inside the tiny nucleus ($r \\sim 1\\text{ fm}$), electrostatic Coulomb repulsion between positively charged protons is immense ($F_e \\sim 230\\text{ N}$). The nucleus remains bound because of the **strong nuclear force**:
- **Strongest fundamental force** in nature (roughly 100 times stronger than electromagnetism).
- **Extremely short range** ($< 2 - 3\\text{ fm}$), dropping precipitously to zero at greater distances.
- **Charge-independent** (acts equally between $p-p$, $n-n$, and $p-n$).
- **Becomes repulsive** at ultra-short distances ($< 0.5\\text{ fm}$), preventing collapse.

### Mass Defect ($\\Delta m$):
Careful mass spectrometry reveals that the measured rest mass of any stable bound nucleus is always strictly less than the combined mass of its constituent free protons and neutrons:
$$\\Delta m = [Z m_p + (A - Z) m_n] - M_{\\text{nucleus}}$$

### Binding Energy ($BE$):
The missing mass $\\Delta m$ was converted into energy when the nucleons coalesced to form the nucleus. By conservation of mass-energy:
$$BE = \\Delta m \\cdot c^2 = \\Delta m(\\text{in u}) \\times 931.5\\text{ MeV}$$
Binding energy represents the work that must be supplied from outside to completely tear the nucleus apart into its separate free constituent nucleons.`,
    keyTakeaways: [
      'Strong nuclear force is short-range ($\\\\sim 10^{-15}\\text{ m}$), charge-independent, and saturated.',
      'Mass defect: $\\Delta m = [Z m_p + (A - Z)m_n] - M_{\\text{nucleus}}$.',
      'Binding energy: $BE = \\Delta m \\times 931.5\\text{ MeV}$.',
    ],
  },
  {
    id: 'note-24-5',
    title: '5. Binding Energy per Nucleon Curve and Nuclear Stability',
    content: `To compare the relative stability of different nuclides, we calculate the **average binding energy per nucleon**:
$$\\text{Binding Energy per Nucleon} = \\frac{BE}{A}$$

### Key Features of the $BE/A$ Curve:
1. **Light Nuclei ($A < 20$):**
   $BE/A$ begins low for $^2_1\\text{H}$ ($1.11\\text{ MeV}$) and exhibits distinct sharp peaks for tightly bound "magic" alpha-conjugate nuclei: $^4_2\\text{He}$ ($7.07\\text{ MeV}$), $^{12}_6\\text{C}$ ($7.68\\text{ MeV}$), and $^{16}_8\\text{O}$ ($7.98\\text{ MeV}$).
2. **Broad Peak Around Iron ($A \\approx 56 - 62$):**
   $BE/A$ reaches its maximum value of approximately **$8.8\\text{ MeV/nucleon}$** near Iron-56 ($^{56}_{26}\\text{Fe}$) and Nickel-62 ($^{62}_{28}\\text{Ni}$). These represent the most tightly bound and energetically stable nuclei in the universe.
3. **Heavy Nuclei ($A > 100$):**
   Beyond iron, $BE/A$ gradually and steadily decreases to about **$7.6\\text{ MeV/nucleon}$** for Uranium-235 ($^{235}_{92}\\text{U}$). This gentle decline occurs because long-range electrostatic Coulomb repulsion between numerous protons grows as $Z^2$, destabilizing the heavy nucleus.

### Energy Release Mechanisms:
- **Nuclear Fusion:** Combining light nuclei ($A < 20$) into heavier elements moves the system up the steep left slope of the curve towards higher $BE/A$, converting excess mass defect into immense energy.
- **Nuclear Fission:** Splitting a massive heavy nucleus ($A \\sim 235$) into two medium-sized fragments ($A \\sim 95 - 140$) moves the products up to higher $BE/A$ ($7.6 \\to 8.5\\text{ MeV}$), releasing approximately $200\\text{ MeV}$ per fission event.`,
    keyTakeaways: [
      'Peak stability is at $^{56}_{26}\\text{Fe}$ with $BE/A \\approx 8.8\\text{ MeV/nucleon}$.',
      'Nuclear fusion moves up the curve from the light left side.',
      'Nuclear fission splits heavy nuclei from the right side towards the peak, releasing $\\\\sim 200\\text{ MeV}$ per fission.',
    ],
  },
  {
    id: 'note-24-6',
    title: '6. Nuclear Fission and Controlled Chain Reactions',
    content: `**Nuclear fission** is the splitting of a heavy, unstable nucleus into two lighter nuclei of roughly comparable masses, accompanied by the emission of 2 to 3 fast neutrons and large quantities of energy:
$$^1_0n + {^{235}_{92}\\text{U}} \\to [{^{236}_{92}\\text{U}}]^* \\to {^{144}_{56}\\text{Ba}} + {^{89}_{36}\\text{Kr}} + 3\\,^1_0n + 170 - 200\\text{ MeV}$$

### Fission Energetics:
Average binding energy per nucleon:
- Before fission: $^{235}\\text{U} \\approx 7.6\\text{ MeV/nucleon}$
- After fission: Fission fragments $\\approx 8.5\\text{ MeV/nucleon}$
$$\\Delta E = 235 \\times (8.5 - 7.6) = 235 \\times 0.9\\text{ MeV} \\approx 211\\text{ MeV}$$
Most of this energy ($\\\\approx 168\\text{ MeV}$) appears as kinetic energy of the recoiling fission fragments, which is converted to thermal heat through collisions in the surrounding reactor fuel.

### Chain Reaction and Criticality:
Because each fission event liberates 2 to 3 secondary neutrons, these neutrons can induce further fissions:
- **Subcritical ($k < 1$):** Neutrons escape or are absorbed; reaction dies out.
- **Critical ($k = 1$):** Exactly one neutron from each fission induces another fission; steady, controlled power generation in nuclear reactors.
- **Supercritical ($k > 1$):** Reaction rate multiplies exponentially; uncontrolled explosion in atomic weapons.

**Key Reactor Components:**
- **Moderator:** Light materials (heavy water $\\text{D}_2\\text{O}$, graphite) that slow down fast neutrons ($2\\text{ MeV}$) to thermal speeds ($0.025\\text{ eV}$) through elastic collisions.
- **Control Rods:** Neutron-absorbing elements (cadmium or boron) inserted to regulate neutron multiplication factor $k$.`,
    keyTakeaways: [
      'Fission of $^{235}\\text{U}$ releases $\\\\sim 200\\text{ MeV}$ and 2 to 3 fast neutrons.',
      'Controlled power requires critical multiplication factor $k = 1$.',
      'Moderators thermalize neutrons; control rods absorb excess neutrons.',
    ],
  },
  {
    id: 'note-24-7',
    title: '7. Thermonuclear Fusion and Stellar Nucleosynthesis',
    content: `**Nuclear fusion** is the nuclear process in which two light nuclei fuse together at extremely high kinetic energies to form a single heavier, more tightly bound nucleus, releasing tremendous quantities of energy per unit mass.

### Thermonuclear Conditions:
Because atomic nuclei are positively charged, they experience strong Coulomb repulsion as they approach. To overcome the Coulomb barrier and bring nucleons within range of the attractive strong nuclear force ($r \\le 1\\text{ fm}$):
1. **Ultra-high Temperatures ($T \\sim 10^7 - 10^8\\text{ K}$):** Particles possess sufficient thermal kinetic energy ($E_k = \\frac{3}{2} k_B T$) to overcome Coulomb repulsion.
2. **High Density and Confinement Time:** Ensures a high frequency of collision before plasma dissipates.

### Stellar Fusion (Proton-Proton Cycle in the Sun):
In the core of stars like our Sun ($T \\approx 1.5 \\times 10^7\\text{ K}$), hydrogen fuses into helium via the **p-p chain**:
1. $^1_1p + {^1_1p} \\to {^2_1\\text{H}} + e^+ + \\nu_e + 0.42\\text{ MeV}$
2. $^2_1\\text{H} + {^1_1p} \\to {^3_2\\text{He}} + \\gamma + 5.49\\text{ MeV}$
3. $^3_2\\text{He} + {^3_2\\text{He}} \\to {^4_2\\text{He}} + 2\\,^1_1p + 12.86\\text{ MeV}$

The overall net reaction is:
$$4\\,^1_1p \\to {^4_2\\text{He}} + 2e^+ + 2\\nu_e + 2\\gamma + 26.7\\text{ MeV}$$

### Terrestrial Fusion (D-T Reaction):
The most promising reaction for experimental thermonuclear fusion reactors (like ITER and Tokamaks) is the Deuterium-Tritium reaction:
$$^2_1\\text{H} + {^3_1\\text{H}} \\to {^4_2\\text{He}} (3.5\\text{ MeV}) + {^1_0n} (14.1\\text{ MeV}) + 17.6\\text{ MeV}$$
Fusion produces no long-lived radioactive fission products and uses abundant hydrogen isotopes as fuel.`,
    keyTakeaways: [
      'Fusion requires high temperature ($10^7 - 10^8\\text{ K}$) and density to overcome the Coulomb repulsion barrier.',
      'Solar p-p fusion: $4\\,^1_1p \\to {^4_2\\text{He}} + 2e^+ + 2\\nu_e + 26.7\\text{ MeV}$.',
      'The D-T reaction releases $17.6\\text{ MeV}$ and represents the primary candidate for clean fusion energy.',
    ],
  },
];

export const PHYSICS_CHAPTER24_WORKED_EXAMPLES: PhysicsWorkedExample[] = [
  {
    id: 'ex-24-1',
    title: 'Distance of Closest Approach of Alpha Particle to Gold Nucleus',
    problem: 'An alpha particle ($q_1 = +2e$) with an initial kinetic energy of $7.7\\text{ MeV}$ is directed head-on towards a stationary gold nucleus ($Z = 79$). Calculate the distance of closest approach $r_0$ of the alpha particle before it momentarily comes to rest and rebounds.',
    given: {
      'Kinetic energy ($E_k$)': '7.7 MeV = 7.7 × 1.602 × 10^-13 J = 1.234 × 10^-12 J',
      'Gold atomic number ($Z$)': '79',
      'Alpha charge ($q_1$)': '2e = 3.204 × 10^-19 C',
      'Gold nuclear charge ($q_2$)': '79e = 1.266 × 10^-17 C',
      'Coulomb constant ($k$)': '8.988 × 10^9 N·m²/C²',
    },
    formula: 'r_0 = \\frac{1}{4\\pi\\varepsilon_0} \\frac{2 Z e^2}{E_k}',
    steps: [
      'Convert kinetic energy to joules:',
      '$$E_k = 7.7 \\times 10^6\\text{ eV} \\times (1.602 \\times 10^{-19}\\text{ J/eV}) = 1.2335 \\times 10^{-12}\\text{ J}$$.',
      'Apply conservation of energy: at closest approach, initial kinetic energy equals electrostatic potential energy:',
      '$$E_k = \\frac{k (2e)(Ze)}{r_0} \\implies r_0 = \\frac{k \\cdot 2 Z e^2}{E_k}$$.',
      'Substitute values:',
      '$$r_0 = \\frac{(8.988 \\times 10^9)(2)(79)(1.602 \\times 10^{-19})^2}{1.2335 \\times 10^{-12}}$$.',
      'Numerator $= (8.988 \\times 10^9)(158)(2.566 \\times 10^{-38}) = 3.644 \\times 10^{-26}\\text{ J}\\cdot\\text{m}$.',
      '$$r_0 = \\frac{3.644 \\times 10^{-26}}{1.2335 \\times 10^{-12}} = 2.954 \\times 10^{-14}\\text{ m} \\approx 30\\text{ fm}$$.',
    ],
    result: 'r_0 = 2.95 × 10^-14 m ≈ 30 fm',
    explanation: 'The alpha particle penetrates to within 30 femtometres of the gold nucleus, establishing an experimental upper bound on the nuclear radius.',
  },
  {
    id: 'ex-24-2',
    title: 'Binding Energy and Binding Energy per Nucleon of Helium-4',
    problem: 'The atomic mass of a helium-4 nucleus ($^4_2\\text{He}$) is $4.00151\\text{ u}$. The mass of a free proton is $1.00728\\text{ u}$ and the mass of a free neutron is $1.00867\\text{ u}$. Calculate: (a) the mass defect $\\Delta m$, (b) total binding energy in MeV, and (c) average binding energy per nucleon.',
    given: {
      'Protons ($Z$)': '2, m_p = 1.00728 u',
      'Neutrons ($N$)': '2, m_n = 1.00867 u',
      'Nuclear mass ($M$)': '4.00151 u',
    },
    formula: '\\Delta m = (Z m_p + N m_n) - M,\\quad BE = \\Delta m \\times 931.5\\text{ MeV}',
    steps: [
      'Step 1: Calculate total mass of constituent free nucleons:',
      '$$M_{\\text{free}} = 2(1.00728\\text{ u}) + 2(1.00867\\text{ u}) = 2.01456 + 2.01734 = 4.03190\\text{ u}$$.',
      'Step 2: Calculate mass defect:',
      '$$\\Delta m = 4.03190\\text{ u} - 4.00151\\text{ u} = 0.03039\\text{ u}$$.',
      'Step 3: Calculate total binding energy:',
      '$$BE = 0.03039\\text{ u} \\times 931.5\\text{ MeV/u} = 28.308\\text{ MeV} \\approx 28.31\\text{ MeV}$$.',
      'Step 4: Calculate binding energy per nucleon for $A = 4$:',
      '$$\\frac{BE}{A} = \\frac{28.308\\text{ MeV}}{4} = 7.077\\text{ MeV/nucleon} \\approx 7.08\\text{ MeV/nucleon}$$.',
    ],
    result: '(a) Δm = 0.03039 u, (b) BE = 28.31 MeV, (c) BE/A = 7.08 MeV/nucleon',
    explanation: 'Helium-4 has an exceptionally high binding energy per nucleon compared to its neighbours, explaining why alpha particles are extraordinarily stable.',
  },
  {
    id: 'ex-24-3',
    title: 'Energy Released in U-235 Thermal Neutron Fission',
    problem: 'Consider the fission reaction of Uranium-235: $^1_0n + {^{235}_{92}\\text{U}} \\to {^{144}_{56}\\text{Ba}} + {^{89}_{36}\\text{Kr}} + 3\\,^1_0n$. Given the rest masses: $m(^{235}\\text{U}) = 235.0439\\text{ u}$, $m(^{144}\\text{Ba}) = 143.9229\\text{ u}$, $m(^{89}\\text{Kr}) = 88.9176\\text{ u}$, and $m_n = 1.00867\\text{ u}$. Calculate the energy released per fission event in MeV and Joules.',
    given: {
      'm(U-235)': '235.0439 u',
      'm(Ba-144)': '143.9229 u',
      'm(Kr-89)': '88.9176 u',
      'm_n': '1.00867 u',
    },
    formula: '\\Delta m = m_{\\text{initial}} - m_{\\text{final}},\\quad Q = \\Delta m \\times 931.5\\text{ MeV}',
    steps: [
      'Step 1: Calculate total initial mass:',
      '$$m_{\\text{initial}} = m(^{235}\\text{U}) + m_n = 235.0439 + 1.00867 = 236.05257\\text{ u}$$.',
      'Step 2: Calculate total final mass of products:',
      '$$m_{\\text{final}} = m(^{144}\\text{Ba}) + m(^{89}\\text{Kr}) + 3 m_n = 143.9229 + 88.9176 + 3(1.00867) = 232.8405 + 3.02601 = 235.86651\\text{ u}$$.',
      'Step 3: Find mass decrease:',
      '$$\\Delta m = 236.05257 - 235.86651 = 0.18606\\text{ u}$$.',
      'Step 4: Compute Q-value in MeV and Joules:',
      '$$Q = 0.18606\\text{ u} \\times 931.5\\text{ MeV/u} = 173.31\\text{ MeV} \\approx 173.3\\text{ MeV}$$.',
      '$$Q = 173.31 \\times (1.6022 \\times 10^{-13}\\text{ J/MeV}) = 2.777 \\times 10^{-11}\\text{ J}$$.',
    ],
    result: 'Q = 173.3 MeV = 2.78 × 10^-11 J per fission',
    explanation: 'A single fission event releases over 20 million times more energy than the combustion of a single carbon atom in coal.',
  },
  {
    id: 'ex-24-4',
    title: 'Energy Released in Deuterium-Tritium Thermonuclear Fusion',
    problem: 'In a fusion reactor, deuterium and tritium fuse: $^2_1\\text{H} + {^3_1\\text{H}} \\to {^4_2\\text{He}} + {^1_0n}$. Given: $m(^2\\text{H}) = 2.01355\\text{ u}$, $m(^3\\text{H}) = 3.01550\\text{ u}$, $m(^4\\text{He}) = 4.00151\\text{ u}$, and $m_n = 1.00867\\text{ u}$. Calculate: (a) mass change $\\Delta m$, and (b) energy liberated in MeV.',
    given: {
      'm(Deuterium)': '2.01355 u',
      'm(Tritium)': '3.01550 u',
      'm(Helium-4)': '4.00151 u',
      'm(Neutron)': '1.00867 u',
    },
    formula: 'Q = \\Delta m \\times 931.5\\text{ MeV}',
    steps: [
      'Total mass before reaction: $m_{\\text{initial}} = 2.01355 + 3.01550 = 5.02905\\text{ u}$.',
      'Total mass after reaction: $m_{\\text{final}} = 4.00151 + 1.00867 = 5.01018\\text{ u}$.',
      'Mass decrease: $\\Delta m = 5.02905 - 5.01018 = 0.01887\\text{ u}$.',
      'Calculate energy release:',
      '$$Q = 0.01887\\text{ u} \\times 931.5\\text{ MeV/u} = 17.577\\text{ MeV} \\approx 17.6\\text{ MeV}$$.',
    ],
    result: '(a) Δm = 0.01887 u, (b) Q = 17.6 MeV',
    explanation: 'The fusion of just 5 atomic mass units releases 17.6 MeV, yielding roughly 4 times more energy per kilogram of fuel than uranium fission.',
  },
  {
    id: 'ex-24-5',
    title: 'Binding Energy and Mass Defect of Calcium-40',
    problem: 'The most abundant isotope of calcium is $^{40}_{20}\\text{Ca}$, having nuclear mass $39.9626\\text{ u}$. Protons and neutrons have masses $1.00728\\text{ u}$ and $1.00867\\text{ u}$ respectively. Calculate: (a) mass defect $\\Delta m$, (b) total binding energy in MeV, and (c) binding energy per nucleon.',
    given: {
      'Nucleus': 'Ca-40, Z = 20, N = 20, A = 40',
      'Nuclear mass': '39.9626 u',
      'm_p': '1.00728 u',
      'm_n': '1.00867 u',
    },
    formula: '\\Delta m = (20 m_p + 20 m_n) - M,\\quad BE = \\Delta m \\times 931.5\\text{ MeV}',
    steps: [
      'Mass of free constituent nucleons: $20(1.00728) + 20(1.00867) = 20.1456 + 20.1734 = 40.3190\\text{ u}$.',
      'Mass defect: $\\Delta m = 40.3190 - 39.9626 = 0.3564\\text{ u}$.',
      'Total binding energy: $BE = 0.3564 \\times 931.5\\text{ MeV/u} = 331.98\\text{ MeV} \\approx 332.0\\text{ MeV}$.',
      'Binding energy per nucleon: $BE/A = 331.98 / 40 = 8.30\\text{ MeV/nucleon}$.',
    ],
    result: '(a) Δm = 0.3564 u, (b) BE = 332.0 MeV, (c) BE/A = 8.30 MeV/nucleon',
    explanation: 'With 20 protons and 20 neutrons (both magic numbers), Calcium-40 is a doubly magic nucleus exhibiting superior stability ($8.30\\text{ MeV/nucleon}$).',
  },
];

export const PHYSICS_CHAPTER24_MCQS: PhysicsMCQ[] = [
  {
    id: 'mcq-24-18',
    questionNumber: 18,
    question: 'In the early 20th century, experiments were carried out to measure the scattering of alpha particles after striking thin gold foil. Which of the following could NOT be concluded directly from the results of these experiments?',
    choices: [
      'The nucleus contains most of the mass of the atom.',
      'The nucleus is made of protons and neutrons.',
      'The nucleus is positively charged.',
      'The nucleus has a much smaller radius than the radius of the atom.',
    ],
    correctIndex: 1, // Option B: Made of protons and neutrons
    explanation: 'Rutherford\'s alpha scattering experiment proved that the atom has a tiny, massive, positively charged nucleus. It could NOT reveal the internal nucleon composition (protons and neutrons); the neutron was not discovered until 1932 by James Chadwick.',
  },
  {
    id: 'mcq-24-19',
    questionNumber: 19,
    question: 'Two alpha particles with identical initial kinetic energy approach a heavy gold nucleus at different impact parameters. Which statement accurately describes their electrostatic deflection paths?',
    choices: [
      'Both alpha particles are deflected by the exact same angle.',
      'The particle with the smaller impact parameter experiences a stronger repulsive force and suffers greater deflection.',
      'The particle closer to the nucleus passes through with zero deflection.',
      'Both particles are attracted into the nucleus by the strong force.',
    ],
    correctIndex: 1, // Option B
    explanation: 'By Coulomb\'s law ($F \\propto 1/r^2$), an alpha particle on a closer trajectory (smaller impact parameter $b$) experiences a vastly greater repulsive Coulomb force and is consequently deflected through a much larger scattering angle.',
  },
  {
    id: 'mcq-24-20',
    questionNumber: 20,
    question: 'In an experiment to investigate the nature of the atom, a very thin gold film was bombarded with alpha particles. What pattern of deflection was observed?',
    choices: [
      'A few alpha particles were deflected through angles greater than a right angle.',
      'All alpha particles were deflected from their original path.',
      'Most alpha particles were deflected through angles greater than a right angle.',
      'No alpha particle was deflected through an angle greater than a right angle.',
    ],
    correctIndex: 0, // Option A: A few deflected > 90 deg
    explanation: 'The landmark finding was that the vast majority ($>99.9\\%$) passed straight through with negligible deviation, while only a very small fraction (roughly 1 in 8,000) suffered large-angle deflections exceeding $90^\\circ$.',
  },
  {
    id: 'mcq-24-21',
    questionNumber: 21,
    question: 'Three nuclei have proton and neutron numbers: X (6 protons, 6 neutrons), Y (6 protons, 8 neutrons), and Z (7 protons, 7 neutrons). Which nuclei are isotopes of the same element?',
    choices: [
      'X and Y',
      'X and Z',
      'Y and Z',
      'None of them',
    ],
    correctIndex: 0, // Option A: X and Y
    explanation: 'Isotopes are nuclides possessing the identical atomic/proton number $Z$. Both X and Y have $Z = 6$ (carbon), whereas Z has $Z = 7$ (nitrogen). Thus, X and Y are isotopes.',
  },
  {
    id: 'mcq-24-22',
    questionNumber: 22,
    question: 'Which of the following describes the correct shape of the graph of binding energy per nucleon against nucleon number A?',
    choices: [
      'A linear straight line constantly increasing with A.',
      'A curve starting low at light nuclei, rising to a broad maximum near A ≈ 56, and then gradually declining toward heavy nuclei.',
      'A constant horizontal line at 8.8 MeV.',
      'A curve that starts high at hydrogen and drops monotonically toward uranium.',
    ],
    correctIndex: 1, // Option B: Peaks near A=56
    explanation: 'The $BE/A$ curve starts low for hydrogen isotopes, exhibits sharp alpha peaks, reaches a peak of $\\approx 8.8\\text{ MeV/nucleon}$ near iron ($A \\approx 56$), and gently decreases toward $\\approx 7.6\\text{ MeV/nucleon}$ at uranium.',
  },
  {
    id: 'mcq-24-23',
    questionNumber: 23,
    question: 'From the binding energy per nucleon curve, which of the following four nuclei possesses the greatest nuclear stability?',
    choices: [
      'Helium (He-4)',
      'Magnesium (Mg-24)',
      'Calcium (Ca-40)',
      'Mercury (Hg-200)',
    ],
    correctIndex: 2, // Option C: Calcium (Ca-40) has BE/A ≈ 8.55 MeV, closest to Fe peak
    explanation: 'Nuclear stability is dictated by binding energy per nucleon ($BE/A$). Calcium-40 ($BE/A \\approx 8.55\\text{ MeV}$) lies closest to the iron peak ($A \\approx 56$), having higher $BE/A$ than Helium ($7.08\\text{ MeV}$), Magnesium ($8.26\\text{ MeV}$), and Mercury ($7.9\\text{ MeV}$).',
  },
  {
    id: 'mcq-24-24',
    questionNumber: 24,
    question: 'The mass defect for a Carbon-12 nucleus ($^{12}_6\\text{C}$) is $0.0990\\text{ u}$. What is the average binding energy per nucleon?',
    choices: [
      '8.01 MeV',
      '1.19 MeV',
      '92.2 MeV',
      '7.68 MeV',
    ],
    correctIndex: 3, // Option D: 7.68 MeV
    explanation: 'Total binding energy $BE = 0.0990\\text{ u} \\times 931.5\\text{ MeV/u} = 92.22\\text{ MeV}$. For Carbon-12 ($A = 12$), the binding energy per nucleon is $BE / A = 92.22 / 12 = 7.68\\text{ MeV/nucleon}$.',
  },
];

export const PHYSICS_CHAPTER24_EXERCISES_WRITTEN: PhysicsWrittenQuestion[] = [
  {
    id: 'q-24-25',
    questionNumber: 25,
    category: 'Numerical',
    title: 'Mass Defect and Binding Energy of Calcium-40',
    prompt: 'The most common isotope of calcium is $^{40}_{20}\\text{Ca}$, having a measured nuclear mass of $39.9626\\text{ u}$. (Given: $m_p = 1.00728\\text{ u}$, $m_n = 1.00867\\text{ u}$)',
    subparts: [
      {
        label: '(a)',
        prompt: 'Calculate the mass defect of this isotope in atomic mass units (u).',
        answer: 'Constituent free nucleon mass: $M_{\\text{free}} = 20(1.00728\\text{ u}) + 20(1.00867\\text{ u}) = 20.1456 + 20.1734 = 40.3190\\text{ u}$.\nMass defect: $\\Delta m = 40.3190\\text{ u} - 39.9626\\text{ u} = 0.3564\\text{ u}$.',
      },
      {
        label: '(b)',
        prompt: 'Calculate the total binding energy in MeV and the binding energy per nucleon.',
        answer: 'Total binding energy: $BE = 0.3564\\text{ u} \\times 931.5\\text{ MeV/u} = 331.99\\text{ MeV} \\approx 332.0\\text{ MeV}$.\nBinding energy per nucleon: $\\frac{BE}{A} = \\frac{331.99\\text{ MeV}}{40} = 8.30\\text{ MeV/nucleon}$.',
      },
    ],
    answer: 'Complete evaluation of mass defect and total binding energy for Calcium-40.',
  },
  {
    id: 'q-24-26',
    questionNumber: 26,
    category: 'Numerical',
    title: 'Alpha Particle Mass Defect and Binding Energy per Nucleon',
    prompt: 'Evaluate the nuclear stability parameters for an alpha particle ($^4_2\\text{He}$):',
    subparts: [
      {
        label: '(a)',
        prompt: 'Show that the mass defect in a helium nucleus (alpha particle) of mass 4.00151 u is 0.03039 u.',
        answer: 'Mass of 2 free protons and 2 free neutrons: $2(1.00728\\text{ u}) + 2(1.00867\\text{ u}) = 2.01456 + 2.01734 = 4.03190\\text{ u}$.\n$$\\Delta m = 4.03190\\text{ u} - 4.00151\\text{ u} = 0.03039\\text{ u}$$.\nThis rigorously verifies the mass defect.',
      },
      {
        label: '(b)',
        prompt: 'Calculate the binding energy per nucleon in MeV.',
        answer: 'Total binding energy: $BE = 0.03039\\text{ u} \\times 931.5\\text{ MeV/u} = 28.308\\text{ MeV}$.\nBinding energy per nucleon ($A = 4$): $\\frac{BE}{A} = \\frac{28.308\\text{ MeV}}{4} = 7.077\\text{ MeV/nucleon} \\approx 7.08\\text{ MeV/nucleon}$.',
      },
    ],
    answer: 'Complete verification of alpha particle mass defect and binding energy per nucleon.',
  },
  {
    id: 'q-24-27',
    questionNumber: 27,
    category: 'Theoretical',
    title: 'Hydrogen Thermonuclear Fusion Reaction and Ignition Conditions',
    prompt: 'Examine the formation of helium from hydrogen through thermonuclear fusion:',
    subparts: [
      {
        label: '(a)',
        prompt: 'Write down an equation to show how helium is formed from hydrogen by fusion.',
        answer: '$$4\\,^1_1p \\to {^4_2\\text{He}} + 2e^+ + 2\\nu_e + 2\\gamma + 26.7\\text{ MeV}$$\nFour protons fuse into one helium-4 nucleus, releasing two positrons, two electron neutrinos, two gamma photons, and 26.7 MeV of energy.',
      },
      {
        label: '(b)',
        prompt: 'Explain the physical conditions needed for the reaction to occur.',
        answer: '1. **Extremely High Temperature ($T \\sim 10^7 - 10^8\\text{ K}$):** Protons must have sufficient thermal kinetic energy to overcome mutual electrostatic Coulomb repulsion and approach within $1\\text{ fm}$, where the attractive strong nuclear force takes over.\n2. **High Plasma Density and Confinement Time:** Nuclei must be sufficiently concentrated for frequent collisions to sustain a self-maintaining fusion rate before thermal energy dissipates.',
      },
    ],
    answer: 'Complete balanced fusion equation and detailed explanation of thermonuclear temperature and density conditions.',
  },
  {
    id: 'q-24-28',
    questionNumber: 28,
    category: 'Numerical',
    title: 'Mass Equivalent to Released Energy',
    prompt: 'Calculate the mass of material that is converted into $5.0 \\times 10^{13}\\text{ J}$ of energy during a nuclear process.',
    answer: `1. **Formula:**
From Einstein's mass-energy equation:
$$E = \\Delta m \\cdot c^2 \\implies \\Delta m = \\frac{E}{c^2}$$

2. **Calculation:**
$$\\Delta m = \\frac{5.0 \\times 10^{13}\\text{ J}}{(2.998 \\times 10^8\\text{ m/s})^2} = \\frac{5.0 \\times 10^{13}}{8.988 \\times 10^{16}} = 5.563 \\times 10^{-4}\\text{ kg} \\approx 0.56\\text{ g}$$

**Result:** A mass deficit of only $5.56 \\times 10^{-4}\\text{ kg}$ ($0.56\\text{ grams}$) produces $5.0 \\times 10^{13}\\text{ J}$ of energy.`,
  },
  {
    id: 'q-24-29',
    questionNumber: 29,
    category: 'Numerical',
    title: 'Radon-220 Alpha Decay and Energy Release',
    prompt: 'A typical alpha decay is exhibited by Radon-220: $^{220}_{86}\\text{Rn} \\to {^A_Z\\text{X}} + \\alpha + \\text{energy}$.',
    subparts: [
      {
        label: '(a)',
        prompt: 'Give the values of A and Z for both daughter nucleus X and the alpha particle.',
        answer: '- For the $\\alpha$-particle: It is a helium nucleus, so $A_\\alpha = 4$ and $Z_\\alpha = 2$.\n- By conservation of charge ($Z$) and nucleon number ($A$):\n  $Z_X = 86 - 2 = 84$ (Polonium, Po)\n  $A_X = 220 - 4 = 216$\nThus, daughter nucleus X is $^{216}_{84}\\text{Po}$.',
      },
      {
        label: '(b)',
        prompt: 'If the mass decrease is 0.00685 u, calculate the energy released in MeV and Joules by one nucleus of Radon.',
        answer: 'Energy in MeV: $Q = 0.00685\\text{ u} \\times 931.5\\text{ MeV/u} = 6.381\\text{ MeV} \\approx 6.38\\text{ MeV}$.\nEnergy in Joules: $Q = 6.381 \\times 1.602 \\times 10^{-13}\\text{ J/MeV} = 1.022 \\times 10^{-12}\\text{ J}$.',
      },
    ],
    answer: 'Complete balanced nuclide identity and decay Q-value determination.',
  },
  {
    id: 'q-24-30',
    questionNumber: 30,
    category: 'Numerical',
    title: 'Proton-Deuterium Fusion to Helium-3',
    prompt: 'In a fusion reaction, a proton and a deuterium nucleus fuse: $^2_1\\text{H} + {^1_1p} \\to {^A_2\\text{He}} + \\text{energy}$. Given: $m_p = 1.00728\\text{ u}$, $m_D = 2.01355\\text{ u}$, and $m(^A\\text{He}) = 3.01493\\text{ u}$.',
    subparts: [
      {
        label: '(a)',
        prompt: 'Write down the isotope of helium formed, in nuclide notation.',
        answer: 'By nucleon conservation ($A = 2 + 1 = 3$), the nuclide formed is Helium-3: $^{3}_{2}\\text{He}$.',
      },
      {
        label: '(b)',
        prompt: 'Calculate the energy given out by this interaction in MeV.',
        answer: 'Total initial mass: $1.00728 + 2.01355 = 3.02083\\text{ u}$.\nFinal mass: $3.01493\\text{ u}$.\nMass defect: $\\Delta m = 3.02083 - 3.01493 = 0.00590\\text{ u}$.\nEnergy released: $Q = 0.00590\\text{ u} \\times 931.5\\text{ MeV/u} = 5.496\\text{ MeV} \\approx 5.50\\text{ MeV}$.',
      },
    ],
    answer: 'Complete balanced nuclide determination and fusion energy yield calculation.',
  },
  {
    id: 'q-24-31',
    questionNumber: 31,
    category: 'Numerical',
    title: 'Electron Capture Decay in Beryllium-7',
    prompt: 'Beryllium-7 decays by orbital electron capture to Lithium-7: $^7_4\\text{Be} + e^- \\to {^7_3\\text{Li}} + \\nu_e$. Given: $m(^7\\text{Be}) = 7.014727\\text{ u}$, $m(^7\\text{Li}) = 7.014356\\text{ u}$, $m(e^-) = 0.000549\\text{ u}$, and neutrino mass is negligible. Calculate the energy change in this event.',
    answer: `1. **Initial Mass:**
$$m_{\\text{initial}} = m(^7\\text{Be}) + m_e = 7.014727 + 0.000549 = 7.015276\\text{ u}$$

2. **Final Mass:**
$$m_{\\text{final}} = m(^7\\text{Li}) = 7.014356\\text{ u}$$

3. **Mass Defect:**
$$\\Delta m = 7.015276 - 7.014356 = 0.000920\\text{ u}$$

4. **Energy Release (Q-value):**
$$Q = 0.000920\\text{ u} \\times 931.5\\text{ MeV/u} = 0.85698\\text{ MeV} \\approx 0.86\\text{ MeV}$$

**Result:** The electron capture reaction releases $0.857\\text{ MeV}$ ($1.37 \\times 10^{-13}\\text{ J}$), carried away primarily as kinetic energy by the monoenergetic electron neutrino $\\nu_e$.`,
  },
  {
    id: 'q-24-32',
    questionNumber: 32,
    category: 'Numerical',
    title: 'Beryllium Isotopes Nuclear Binding and Double Alpha Fusion',
    prompt: 'Examine the nuclear binding of Beryllium-9 and Beryllium-8:',
    subparts: [
      {
        label: '(a)',
        prompt: 'Beryllium-9 has Z = 4 and nuclear mass 9.01218 u. (1) Calculate the number of neutrons. (2) Calculate the mass defect.',
        answer: '1. Number of neutrons: $N = A - Z = 9 - 4 = 5$ neutrons.\n2. Mass of constituents: $4(1.00728) + 5(1.00867) = 4.02912 + 5.04335 = 9.07247\\text{ u}$.\n   Mass defect: $\\Delta m = 9.07247 - 9.01218 = 0.06029\\text{ u}$.',
      },
      {
        label: '(b)',
        prompt: 'Beryllium-8 has nuclear mass 8.00531 u. (1) Calculate its mass defect. (2) Show that the binding energy is 54.48 MeV. (3) Calculate BE per nucleon.',
        answer: '1. Constituent mass: $4(1.00728) + 4(1.00867) = 4.02912 + 4.03468 = 8.06380\\text{ u}$.\n   Mass defect: $\\Delta m = 8.06380 - 8.00531 = 0.05849\\text{ u}$.\n2. Binding energy: $BE = 0.05849\\text{ u} \\times 931.5\\text{ MeV/u} = 54.483\\text{ MeV} \\approx 54.48\\text{ MeV}$.\n3. Binding energy per nucleon: $BE/A = 54.483 / 8 = 6.81\\text{ MeV/nucleon}$.',
      },
      {
        label: '(c)',
        prompt: 'If the binding energy of one alpha particle is 28.31 MeV, calculate the energy change when two alpha particles fuse: He-4 + He-4 -> Be-8.',
        answer: '1. Total initial binding energy of two alpha particles: $2 \\times 28.31\\text{ MeV} = 56.62\\text{ MeV}$.\n2. Final binding energy of Be-8 is $54.48\\text{ MeV}$.\n   Energy change: $\\Delta E = BE(\\text{Be-8}) - 2 \\times BE(\\alpha) = 54.48 - 56.62 = -2.14\\text{ MeV}$.\nBecause $\\Delta E < 0$, Beryllium-8 is energetically unstable and spontaneously breaks apart into two alpha particles within $10^{-16}\\text{ seconds}$.',
      },
    ],
    answer: 'Complete evaluation of Beryllium isotope mass defects, binding energies, and instability of Beryllium-8.',
  },
  {
    id: 'q-24-33',
    questionNumber: 33,
    category: 'Numerical',
    title: 'Deuterium Fusion Reaction Chains and Avogadro Mass Conversion',
    prompt: 'Analyze the sequence of fusion reactions involving deuterium:',
    subparts: [
      {
        label: '(a)',
        prompt: 'Show that for 2H + 2H -> 3He + n, mass defect is ~3.5 × 10^-3 u and determine emitted energy.',
        answer: 'Initial mass: $2 \\times 2.01355 = 4.02710\\text{ u}$. Final mass: $3.01493 + 1.00867 = 4.02360\\text{ u}$.\n$$\\Delta m = 4.02710 - 4.02360 = 0.00350\\text{ u} = 3.50 \\times 10^{-3}\\text{ u}$$.\nEnergy emitted: $Q = 0.00350 \\times 931.5\\text{ MeV} = 3.26\\text{ MeV}$.',
      },
      {
        label: '(b)',
        prompt: 'Show that for 2H + 3H -> 4He + n, mass defect is ~1.9 × 10^-2 u and determine emitted energy.',
        answer: 'Initial mass: $2.01355 + 3.01550 = 5.02905\\text{ u}$. Final mass: $4.00151 + 1.00867 = 5.01018\\text{ u}$.\n$$\\Delta m = 5.02905 - 5.01018 = 0.01887\\text{ u} \\approx 1.89 \\times 10^{-2}\\text{ u}$$.\nEnergy emitted: $Q = 0.01887 \\times 931.5\\text{ MeV} = 17.58\\text{ MeV}$.',
      },
      {
        label: '(c)',
        prompt: 'Show that for 2H + 3He -> 4He + p, mass defect is ~0.020 u and determine emitted energy.',
        answer: 'Initial mass: $2.01355 + 3.01493 = 5.02848\\text{ u}$. Final mass: $4.00151 + 1.00782 = 5.00933\\text{ u}$.\n$$\\Delta m = 5.02848 - 5.00933 = 0.01915\\text{ u} \\approx 0.019\\text{ u}$$.\nEnergy emitted: $Q = 0.01915 \\times 931.5\\text{ MeV} = 17.84\\text{ MeV}$.',
      },
      {
        label: '(d)',
        prompt: 'If 6.0 × 10^23 particles react liberating 43 MeV per reaction set, calculate total energy in Joules and total mass converted.',
        answer: '1. Total energy: $E_{\\text{total}} = (6.0 \\times 10^{23}) \\times (43\\text{ MeV}) \\times (1.602 \\times 10^{-13}\\text{ J/MeV}) = 4.133 \\times 10^{12}\\text{ J}$.\n2. Mass converted: $\\Delta M = \\frac{E}{c^2} = \\frac{4.133 \\times 10^{12}\\text{ J}}{9.0 \\times 10^{16}\\text{ m}^2/\\text{s}^2} = 4.59 \\times 10^{-5}\\text{ kg} = 0.046\\text{ g}$.',
      },
    ],
    answer: 'Complete step-by-step verification of multi-branch deuterium fusion energetics and total mass conversion.',
  },
  {
    id: 'q-24-34',
    questionNumber: 34,
    category: 'Numerical',
    title: 'Fission Mass Loss per Nucleus and Nuclei Count for 1 Joule',
    prompt: 'In a certain fission reaction of U-235, the mass defect is $3.1 \\times 10^{-28}\\text{ kg}$ per fissioning nucleus.',
    subparts: [
      {
        label: '(a)',
        prompt: 'Determine the energy equivalence to this mass change in Joules and MeV.',
        answer: '$$E = \\Delta m \\cdot c^2 = (3.1 \\times 10^{-28}\\text{ kg}) \\times (2.998 \\times 10^8\\text{ m/s})^2$$\n$$E = (3.1 \\times 10^{-28}) \\times (8.988 \\times 10^{16}) = 2.786 \\times 10^{-11}\\text{ J}$$.\nIn MeV: $E = \\frac{2.786 \\times 10^{-11}\\text{ J}}{1.6022 \\times 10^{-13}\\text{ J/MeV}} = 173.9\\text{ MeV} \\approx 174\\text{ MeV}$.',
      },
      {
        label: '(b)',
        prompt: 'Calculate how many U-235 nuclei would be needed to produce exactly 1.0 J of energy.',
        answer: '$$N = \\frac{1.0\\text{ J}}{E_{\\text{single}}} = \\frac{1.0\\text{ J}}{2.786 \\times 10^{-11}\\text{ J/nucleus}} = 3.59 \\times 10^{10}\\text{ nuclei}$$.\nOnly approximately 36 billion nuclei are required to produce one joule.',
      },
    ],
    answer: 'Complete calculation of single-nucleus fission energy and required fission count for unit work.',
  },
  {
    id: 'q-24-35',
    questionNumber: 35,
    category: 'Theoretical',
    title: 'General Formulae for Mass Defect and Binding Energy per Nucleon',
    prompt: 'A nuclide is represented in standard notation as $^A_Z\\text{X}$ with measured nuclear mass $M$. Free proton mass is $m_p$ and free neutron mass is $m_n$.',
    subparts: [
      {
        label: '(a)',
        prompt: 'Write an algebraic expression to determine the mass defect Δm of the nucleus.',
        answer: '$$\\Delta m = [Z m_p + (A - Z) m_n] - M$$',
      },
      {
        label: '(b)',
        prompt: 'Write an algebraic expression to determine the binding energy per nucleon, E_b.',
        answer: '$$E_b = \\frac{BE}{A} = \\frac{\\Delta m \\cdot c^2}{A} = \\frac{[Z m_p + (A - Z) m_n - M] c^2}{A}$$',
      },
    ],
    answer: 'General algebraic formulations for nuclear mass defect and binding energy per nucleon.',
  },
  {
    id: 'q-24-36',
    questionNumber: 36,
    category: 'Conceptual',
    title: 'Binding Energy per Nucleon of U-235 and Fission Energy Mechanism',
    prompt: 'Examine Uranium-235 ($^{235}_{92}\\text{U}$) nuclear stability and the energetics of fission:',
    subparts: [
      {
        label: '(a)',
        prompt: 'Given mass of U-235 = 235.044 u, m_p = 1.00728 u, and m_n = 1.00867 u, calculate the binding energy per nucleon.',
        answer: '1. Constituent mass: $92(1.00728) + (235 - 92)(1.00867) = 92.66976 + 144.23981 = 236.90957\\text{ u}$.\n2. Mass defect: $\\Delta m = 236.90957 - 235.044 = 1.86557\\text{ u}$.\n3. Total binding energy: $BE = 1.86557 \\times 931.5\\text{ MeV} = 1737.78\\text{ MeV}$.\n4. Binding energy per nucleon: $\\frac{BE}{A} = \\frac{1737.78}{235} = 7.395\\text{ MeV/nucleon} \\approx 7.40\\text{ MeV/nucleon}$.',
      },
      {
        label: '(b)',
        prompt: 'Explain why fission energy is released when U-235 splits into lighter fragments.',
        answer: 'On the $BE/A$ curve, U-235 lies on the heavy slope with $BE/A \\approx 7.6\\text{ MeV/nucleon}$. The resulting fission fragments (with nucleon numbers $A \\approx 95 - 140$) lie closer to the Iron-56 stability peak where $BE/A \\approx 8.5\\text{ MeV/nucleon}$. Because the products are more tightly bound, the total binding energy increases by about $0.9\\text{ MeV}$ per nucleon, releasing $(235 \\times 0.9) \\approx 200\\text{ MeV}$ of net energy.',
      },
    ],
    answer: 'Complete numerical evaluation of U-235 binding energy per nucleon and conceptual physical explanation of fission energy release.',
  },
  {
    id: 'q-24-37',
    questionNumber: 37,
    category: 'Numerical',
    title: 'Energy Released in U-235 Fission into Xenon-144 and Strontium-90',
    prompt: 'A common fission reaction is: $^{235}_{92}\\text{U} + {^1_0n} \\to {^{144}_{56}\\text{Xe}} + {^{90}_{38}\\text{Sr}} + 2\\,^1_0n$. From binding energy data: $BE/A(\\text{U-235}) = 7.6\\text{ MeV}$, $BE/A(\\text{Sr-90}) = 8.7\\text{ MeV}$, and $BE/A(\\text{Xe-144}) = 8.3\\text{ MeV}$. Calculate the energy released.',
    answer: `1. **Initial Binding Energy:**
- Free neutron has zero binding energy.
- For U-235 ($A = 235$):
$$BE_{\\text{initial}} = 235 \\times 7.6\\text{ MeV} = 1786.0\\text{ MeV}$$

2. **Final Binding Energy:**
- For Strontium-90 ($A = 90$): $90 \\times 8.7\\text{ MeV} = 783.0\\text{ MeV}$
- For Xenon-144 ($A = 144$): $144 \\times 8.3\\text{ MeV} = 1195.2\\text{ MeV}$
- Neutrons have zero binding energy.
$$BE_{\\text{final}} = 783.0 + 1195.2 = 1978.2\\text{ MeV}$$

3. **Energy Released (Q-value):**
$$Q = BE_{\\text{final}} - BE_{\\text{initial}} = 1978.2\\text{ MeV} - 1786.0\\text{ MeV} = 192.2\\text{ MeV}$$

**Result:** The fission reaction releases $192.2\\text{ MeV}$ ($3.08 \\times 10^{-11}\\text{ J}$).`,
  },
  {
    id: 'q-24-38',
    questionNumber: 38,
    category: 'Numerical',
    title: 'Fragment Identification and Nuclear Power Station Fuel Consumption',
    prompt: 'Examine fission fragment stoichiometry and power reactor fuel economics:',
    subparts: [
      {
        label: '(a)',
        prompt: 'One fission reaction is: n + U-235 -> Ba-144 + X + 3n. Determine the proton number Z, nucleon number A, and element identity of X.',
        answer: '1. Conservation of atomic number: $0 + 92 = 56 + Z_X + 3(0) \\implies Z_X = 92 - 56 = 36$ (Krypton, Kr).\n2. Conservation of mass number: $1 + 235 = 144 + A_X + 3(1) \\implies 236 = 147 + A_X \\implies A_X = 236 - 147 = 89$.\nThus, nuclide X is Krypton-89: $^{89}_{36}\\text{Kr}$.',
      },
      {
        label: '(b)',
        prompt: 'A nuclear power station generates 1500 MW electrical output with 40% thermal efficiency. Show that the daily fissionable mass consumed is less than 5 kg, given that 1 kg uranium contains 6.8 × 10^13 J.',
        answer: '1. Required thermal power: $P_{\\text{thermal}} = \\frac{P_{\\text{electric}}}{\\eta} = \\frac{1500\\text{ MW}}{0.40} = 3750\\text{ MW} = 3.75 \\times 10^9\\text{ J/s}$.\n2. Thermal energy required per day ($86{,}400\\text{ s}$):\n   $$E_{\\text{day}} = (3.75 \\times 10^9\\text{ J/s}) \\times 86400\\text{ s} = 3.24 \\times 10^{14}\\text{ J}$$.\n3. Daily mass of fissionable U-235 consumed:\n   $$M_{\\text{fission}} = \\frac{3.24 \\times 10^{14}\\text{ J}}{6.8 \\times 10^{13}\\text{ J/kg}} = 4.76\\text{ kg}$$.\nSince $4.76\\text{ kg} < 5.0\\text{ kg}$, this rigorously satisfies the statement.',
      },
      {
        label: '(c)',
        prompt: 'If the fuel contains 5% fissionable U-235, determine the total amount of raw nuclear fuel needed per day.',
        answer: '$$M_{\\text{fuel}} = \\frac{4.765\\text{ kg}}{0.05} = 95.3\\text{ kg per day}$$.\nA massive 1500 MW electrical generator requires under 100 kg of enriched fuel per day, compared to over 12,000 tonnes of coal for a comparable fossil station.',
      },
    ],
    answer: 'Complete nuclide balancing and reactor fuel mass consumption calculations.',
  },
  {
    id: 'q-24-39',
    questionNumber: 39,
    category: 'Numerical',
    title: 'Binding Energy of Uranium-235 in Joules and Average BE per Nucleon',
    prompt: 'The mass defect of a Uranium-235 nucleus is $1.864557\\text{ u}$.',
    subparts: [
      {
        label: '(a)',
        prompt: 'Calculate the total binding energy in Joules. (1 MeV = 1.602 × 10^-13 J)',
        answer: '1. In MeV: $BE = 1.864557\\text{ u} \\times 931.5\\text{ MeV/u} = 1736.835\\text{ MeV}$.\n2. In Joules: $BE = 1736.835 \\times 1.6022 \\times 10^{-13}\\text{ J} = 2.783 \\times 10^{-10}\\text{ J}$.',
      },
      {
        label: '(b)',
        prompt: 'Calculate the average binding energy in MeV per nucleon.',
        answer: '$$\\frac{BE}{A} = \\frac{1736.835\\text{ MeV}}{235} = 7.391\\text{ MeV/nucleon} \\approx 7.39\\text{ MeV/nucleon}$$',
      },
    ],
    answer: 'Complete evaluation of U-235 binding energy in SI joules and MeV per nucleon.',
  },
  {
    id: 'q-24-40',
    questionNumber: 40,
    category: 'Numerical',
    title: 'Deuterium-Deuterium Fusion to Helium-3 Energy Release',
    prompt: 'The nuclear reaction $^2_1\\text{H} + {^2_1\\text{H}} \\to {^3_2\\text{He}} + {^1_0n}$ involves two deuterium nuclei. Given binding energy per nucleon: $0\\text{ MeV}$ for a neutron, $1.11\\text{ MeV}$ for $^2_1\\text{H}$, and $2.58\\text{ MeV}$ for $^3_2\\text{He}$.',
    subparts: [
      {
        label: '(a)',
        prompt: 'State what type of nuclear reaction this is.',
        answer: 'This is a **nuclear fusion** reaction, wherein two lighter nuclei fuse together to create a heavier nucleus with higher binding energy per nucleon.',
      },
      {
        label: '(b)',
        prompt: 'Use the binding energy per nucleon values to estimate the energy released by this reaction in MeV.',
        answer: '1. Initial total binding energy of reactants: $2 \\times [2 \\times 1.11\\text{ MeV}] = 4.44\\text{ MeV}$.\n2. Final total binding energy of products: $[3 \\times 2.58\\text{ MeV}] + 0 = 7.74\\text{ MeV}$.\n3. Energy released: $Q = BE_{\\text{final}} - BE_{\\text{initial}} = 7.74\\text{ MeV} - 4.44\\text{ MeV} = 3.30\\text{ MeV}$.',
      },
    ],
    answer: 'Complete reaction classification and binding-energy based Q-value calculation.',
  },
  {
    id: 'q-24-41',
    questionNumber: 41,
    category: 'Numerical',
    title: 'Solar Radiative Lifetime Estimation',
    prompt: 'The Sun radiates power at $4.0 \\times 10^{26}\\text{ W}$ and has a total mass of $1.99 \\times 10^{30}\\text{ kg}$. 73% of the Sun\'s mass is hydrogen, and astronomers estimate that the Sun can convert only the innermost 10% of its core hydrogen into helium. If each 4 protons convert 0.7% of their rest mass into energy, estimate how long the Sun can continue to shine at its present luminosity.',
    answer: `1. **Available Hydrogen Mass in Core:**
- Total hydrogen mass: $M_{\\text{H}} = 0.73 \\times (1.99 \\times 10^{30}\\text{ kg}) = 1.453 \\times 10^{30}\\text{ kg}$.
- Core hydrogen available for fusion:
$$M_{\\text{core}} = 0.10 \\times (1.453 \\times 10^{30}\\text{ kg}) = 1.453 \\times 10^{29}\\text{ kg}$$

2. **Total Nuclear Energy Stored in Core:**
In the proton-proton fusion chain, $0.71\\% = 0.0071$ of the hydrogen mass converts into energy ($E = \\Delta m c^2$):
$$\\Delta M = 0.0071 \\times (1.453 \\times 10^{29}\\text{ kg}) = 1.0316 \\times 10^{27}\\text{ kg}$$
$$E_{\\text{total}} = \\Delta M \\cdot c^2 = (1.0316 \\times 10^{27}\\text{ kg}) \\times (3.0 \\times 10^8\\text{ m/s})^2 = 9.284 \\times 10^{43}\\text{ J}$$

3. **Solar Lifetime:**
$$\\tau = \\frac{E_{\\text{total}}}{P_{\\text{Sun}}} = \\frac{9.284 \\times 10^{43}\\text{ J}}{4.0 \\times 10^{26}\\text{ J/s}} = 2.32 \\times 10^{17}\\text{ seconds}$$
Convert to years ($1\\text{ year} = 3.156 \\times 10^7\\text{ s}$):
$$\\tau = \\frac{2.32 \\times 10^{17}\\text{ s}}{3.156 \\times 10^7\\text{ s/year}} = 7.35 \\times 10^9\\text{ years} \\approx 7.4\\text{ to } 10\\text{ billion years}$$

**Result:** The Sun can continue to shine steadily for approximately $7.4 \\times 10^9\\text{ years}$ (around 7 to 10 billion years).`,
  },
  {
    id: 'q-24-42',
    questionNumber: 42,
    category: 'Numerical',
    title: 'Stellar Alpha-Capture Fusion of Calcium-40 to Titanium-44',
    prompt: 'In massive stellar interiors, Calcium-40 fuses with an alpha particle: $^{40}_{20}\\text{Ca} + {^4_2\\text{He}} \\to {^{44}_{22}\\text{Ti}} + \\text{energy}$. Given binding energy per nucleon data: $BE/A(^{40}\\text{Ca}) = 8.55\\text{ MeV}$, $BE/A(^{4}\\text{He}) = 7.07\\text{ MeV}$, and $BE/A(^{44}\\text{Ti}) = 8.53\\text{ MeV}$. Determine the energy released in this reaction.',
    answer: `1. **Initial Binding Energy of Reactants:**
- For Calcium-40 ($A = 40$): $40 \\times 8.55\\text{ MeV} = 342.0\\text{ MeV}$
- For Alpha particle ($A = 4$): $4 \\times 7.07\\text{ MeV} = 28.28\\text{ MeV}$
$$BE_{\\text{initial}} = 342.0 + 28.28 = 370.28\\text{ MeV}$$

2. **Final Binding Energy of Product:**
- For Titanium-44 ($A = 44$):
$$BE_{\\text{final}} = 44 \\times 8.53\\text{ MeV} = 375.32\\text{ MeV}$$

3. **Energy Released (Q-value):**
$$Q = BE_{\\text{final}} - BE_{\\text{initial}} = 375.32\\text{ MeV} - 370.28\\text{ MeV} = 5.04\\text{ MeV}$$

**Result:** The stellar alpha-capture fusion reaction releases $5.04\\text{ MeV}$ ($8.07 \\times 10^{-13}\\text{ J}$) of thermonuclear energy.`,
  },
];

export const PHYSICS_CHAPTER24_REVISION_CONCEPTS: PhysicsRevisionConcept[] = [
  {
    id: 'rev-24-1',
    title: 'Rutherford Alpha Scattering and Closest Approach',
    summary: 'Atom is mostly empty space with a dense positive nucleus; kinetic energy balances Coulomb potential energy.',
    formulae: ['r_0 = \\frac{1}{4\\pi\\varepsilon_0} \\frac{2Ze^2}{E_k}', 'R = R_0 A^{1/3}', '\\rho \\approx 2.3 \\times 10^{17}\\text{ kg/m}^3'],
  },
  {
    id: 'rev-24-2',
    title: 'Mass Defect and Binding Energy',
    summary: 'Rest mass of bound nucleus is less than sum of constituent nucleons; missing mass equals binding energy.',
    formulae: ['\\Delta m = [Zm_p + (A-Z)m_n] - M', 'BE = \\Delta m \\cdot c^2 = \\Delta m(\\text{u}) \\times 931.5\\text{ MeV}'],
  },
  {
    id: 'rev-24-3',
    title: 'Binding Energy per Nucleon Curve',
    summary: 'Peaks near Iron-56 (~8.8 MeV); fusion increases BE/A from left; fission splits heavy nuclei from right.',
    formulae: ['\\frac{BE}{A} = \\frac{\\Delta m c^2}{A}', 'Q = BE_{\\text{products}} - BE_{\\text{reactants}}'],
  },
  {
    id: 'rev-24-4',
    title: 'Nuclear Fission and Criticality',
    summary: 'Heavy nucleus splits into medium fragments, liberating ~200 MeV and 2-3 fast neutrons; controlled at k = 1.',
    formulae: ['^1_0n + {^{235}_{92}\\text{U}} \\to {^{144}_{56}\\text{Ba}} + {^{89}_{36}\\text{Kr}} + 3\\,^1_0n + 174\\text{ MeV}', 'P = \\frac{E}{\\Delta t}'],
  },
  {
    id: 'rev-24-5',
    title: 'Thermonuclear Fusion and Solar Cycle',
    summary: 'Light nuclei overcome Coulomb barrier at ~10^7 K to fuse into heavier elements with immense energy yield.',
    formulae: ['4\\,^1_1p \\to {^4_2\\text{He}} + 2e^+ + 2\\nu_e + 26.7\\text{ MeV}', '^2_1\\text{H} + {^3_1\\text{H}} \\to {^4_2\\text{He}} + n + 17.6\\text{ MeV}'],
  },
];

export const PHYSICS_CHAPTER24_PROJECT_WORK = {
  title: 'Modeling Nuclear Stability and Fission Energy using the Semi-Empirical Mass Formula (SEMF)',
  description: 'Construct a computational model (or spreadsheet) of the Weizsäcker Semi-Empirical Mass Formula (Volume, Surface, Coulomb, Asymmetry, and Pairing terms). Plot the binding energy per nucleon curve from $A = 1$ to $A = 240$. Identify the peak stability region around Iron-56, compute the expected energy yield for symmetric fission of Uranium-235, and compare against experimental textbook values.',
};
