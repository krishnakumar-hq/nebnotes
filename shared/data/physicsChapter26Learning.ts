/**
 * Comprehensive learning data for Grade 11 Physics Chapter 26: Solids & Recent Advances in Physics
 * Textbook pages 496-516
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

export const PHYSICS_CHAPTER26_METADATA = {
  chapterNumber: 26,
  chapterId: 'g11-phy-c26',
  title: 'Solids',
  subtitle: 'Elementary Particle Physics, The Standard Model, Quarks, Black Holes, and Big Bang Cosmology',
  curriculumArea: 'Modern Physics',
  sourcePages: '496–516',
};

export const PHYSICS_CHAPTER26_NOTES: PhysicsNoteSection[] = [
  {
    id: 'note-26-1',
    title: '1. Particles and Antiparticles',
    content: `In 1928, Paul Dirac combined quantum mechanics with special relativity, predicting that every fundamental particle possesses a corresponding **antiparticle**:
- An antiparticle has the **exact same rest mass, lifetime, and spin** as its particle counterpart.
- It possesses the **exact opposite electric charge, magnetic moment, and quantum numbers** (baryon number, lepton number, strangeness).

### Examples:
- **Electron ($e^-$):** Antiparticle is the **positron ($e^+$)**, charge $+e$, mass $9.109 \\times 10^{-31}\\text{ kg}$.
- **Proton ($p$):** Antiparticle is the **antiproton ($\\bar{p}$)**, charge $-e$, mass $1.673 \\times 10^{-27}\\text{ kg}$.
- **Neutron ($n$):** Antiparticle is the **antineutron ($\\bar{n}$)**, charge $0$, but composed of antiquarks ($\\bar{u}\\bar{d}\\bar{d}$) with opposite magnetic moment.
- **Photon ($\\gamma$):** The photon is its own antiparticle.

### Mutual Annihilation:
When a particle meets its antiparticle, both are annihilated, converting their entire invariant rest mass into pure high-energy electromagnetic radiation:
$$e^- + e^+ \\to 2\\gamma$$
To conserve linear momentum in the centre-of-mass frame, at least two photons must be emitted in opposite directions, each having minimum energy $E_\\gamma = m_e c^2 = 0.511\\text{ MeV}$.`,
    keyTakeaways: [
      'Every particle has an antiparticle with equal mass and opposite charge/quantum numbers.',
      'Positron ($e^+$) is the anti-electron; antiproton ($\\bar{p}$) carries charge $-e$.',
      'Matter-antimatter annihilation converts 100% of rest mass into gamma-ray photons: $e^- + e^+ \\to 2\\gamma$.',
    ],
  },
  {
    id: 'note-26-2',
    title: '2. The Standard Model: Leptons, Quarks, and Fundamental Forces',
    content: `The **Standard Model of Particle Physics** is the comprehensive quantum field theory describing all known elementary particles and their interactions.

### Classification of Particles:
1. **Fermions (Matter Particles, Spin $1/2$):**
   Divided into two fundamental families of point-like, indivisible constituents:
   - **Leptons (6 flavors):** Do not experience the strong nuclear force.
     - Electron ($e^-$) and Electron Neutrino ($\\nu_e$)
     - Muon ($\\mu^-$) and Muon Neutrino ($\\nu_\\mu$)
     - Tau ($\\tau^-$) and Tau Neutrino ($\\nu_\\tau$)
   - **Quarks (6 flavors):** Experience all four fundamental interactions, carrying fractional electric charges:
     - Up ($u$, $+2/3 e$) and Down ($d$, $-1/3 e$)
     - Charm ($c$, $+2/3 e$) and Strange ($s$, $-1/3 e$)
     - Top ($t$, $+2/3 e$) and Bottom ($b$, $-1/3 e$)

2. **Gauge Bosons (Exchange Force Carriers, Spin $1$):**
   Fundamental interactions are mediated by the exchange of virtual vector bosons:
   - **Strong Interaction:** Mediated by **Gluons ($g$)**, binds quarks into hadrons.
   - **Electromagnetic Interaction:** Mediated by **Photons ($\\gamma$)**, acts between charged particles.
   - **Weak Interaction:** Mediated by massive vector bosons **$W^+, W^-, Z^0$**, responsible for beta decay.
   - **Gravitational Interaction:** Hypothetically mediated by **Gravitons** ($2\\text{ spin}$), acts between all masses.`,
    keyTakeaways: [
      'Fundamental matter consists of 6 Quarks and 6 Leptons.',
      'Leptons (electron, muon, tau, neutrinos) do not feel the strong force.',
      'Four fundamental forces are mediated by exchange bosons: gluons, photons, W/Z bosons, and gravitons.',
    ],
  },
  {
    id: 'note-26-3',
    title: '3. Hadrons: Baryons and Mesons',
    content: `Particles composed of quarks bound together by the strong interaction are collectively called **Hadrons**. Because of color confinement, individual quarks can never exist in isolation; they must cluster into color-neutral composites:

### 1. Baryons (Fermionic Hadrons, 3 Quarks: $qqq$):
- **Proton ($p$):** Composed of two up quarks and one down quark ($uud$).
  $$\\text{Charge} = +\\frac{2}{3}e + \\frac{2}{3}e - \\frac{1}{3}e = +1e$$
- **Neutron ($n$):** Composed of one up quark and two down quarks ($udd$).
  $$\\text{Charge} = +\\frac{2}{3}e - \\frac{1}{3}e - \\frac{1}{3}e = 0$$
- **Antiproton ($\\bar{p}$):** Composed of three antiquarks ($\\bar{u}\\bar{u}\\bar{d}$), charge $-1e$.

### 2. Mesons (Bosonic Hadrons, Quark-Antiquark Pair: $q\\bar{q}$):
- **Positive Pion ($\\pi^+$):** Composed of $u\\bar{d}$, charge $+2/3 - (-1/3) = +1e$.
- **Positive Kaon ($K^+$):** Composed of $u\\bar{s}$, charge $+2/3 - (-1/3) = +1e$.
- Mesons have integer spin and act as intermediary carriers of the residual strong nuclear force binding nucleons together inside atomic nuclei.`,
    keyTakeaways: [
      'Hadrons are quark composites: Baryons contain 3 quarks ($qqq$); Mesons contain a quark-antiquark pair ($q\\bar{q}$).',
      'Proton is $uud$ (charge $+1e$); Neutron is $udd$ (charge $0$).',
      'Quarks possess fractional electric charges ($+2/3e$ and $-1/3e$).',
    ],
  },
  {
    id: 'note-26-4',
    title: '4. Cosmology and the Cosmological Principle',
    content: `**Cosmology** is the scientific study of the origin, large-scale structure, evolution, and eventual fate of the universe as a whole.

### The Cosmological Principle:
On sufficiently large cosmic scales (greater than $\\sim 300\\text{ million light-years}$), the universe satisfies two fundamental tenets:
1. **Homogeneity:** The universe is uniform; the average density of matter and galaxy distribution is the same everywhere. There is no unique "centre" or "edge".
2. **Isotropy:** The universe looks the same in every direction to any observer.

### Olbers' Paradox (Why is the night sky dark?):
If the universe were infinite in extent, static, and populated uniformly with eternal stars, every line of sight would eventually terminate on the surface of a star, making the entire night sky blaze as bright as the surface of the Sun.
- **Resolution:** The night sky is dark because **the universe has a finite age ($\\\\approx 13.8\\text{ billion years}$)** and is expanding. Light from stars beyond the cosmological horizon has not had sufficient time to reach us, and expanding space redshifts distant radiation to lower, invisible energies.`,
    keyTakeaways: [
      'Cosmological Principle: The universe is homogeneous and isotropic on large scales.',
      'There is no centre or edge to the expanding universe.',
      'Olbers\' paradox is resolved by the finite age ($13.8\\text{ Gyr}$) and metric expansion of the universe.',
    ],
  },
  {
    id: 'note-26-5',
    title: '5. The Expanding Universe and Hubble\'s Law',
    content: `In 1929, Edwin Hubble measured the distances $d$ to remote spiral galaxies and their line-of-sight recessional speeds $v$ using Doppler redshift of absorption lines.

### Cosmological Redshift ($z$):
As light travels across expanding space, its wavelength stretches with the cosmic scale factor:
$$z = \\frac{\\Delta \\lambda}{\\lambda_0} = \\frac{\\lambda_{\\text{observed}} - \\lambda_{\\text{emitted}}}{\\lambda_0}$$
For non-relativistic recessional speeds ($v \\ll c$):
$$z \\approx \\frac{v}{c}$$

### Hubble\'s Law:
Hubble discovered that the recessional speed $v$ of a distant galaxy is directly proportional to its proper distance $d$ from Earth:
$$v = H_0 \\cdot d$$

where $H_0$ is the **Hubble Constant**.
- In standard cosmological units: $H_0 \\approx 70\\text{ km}\\cdot\\text{s}^{-1}\\cdot\\text{Mpc}^{-1}$.
- In standard SI units: $H_0 \\approx 2.3 \\times 10^{-18}\\text{ s}^{-1}$.

### Estimating the Age of the Universe ($T$):
Assuming constant expansion rate since the Big Bang:
$$d = v \\cdot T = (H_0 d) T \\implies T = \\frac{1}{H_0}$$
$$T = \\frac{1}{2.3 \\times 10^{-18}\\text{ s}^{-1}} \\approx 4.35 \\times 10^{17}\\text{ seconds} \\approx 13.8\\text{ billion years}$$
This remarkably simple estimate closely matches modern precision cosmic microwave background measurements ($13.787 \\pm 0.020\\text{ Gyr}$).`,
    keyTakeaways: [
      'Hubble\'s law: $v = H_0 d$, where recessional speed is proportional to distance.',
      'Cosmological redshift: $z = \\Delta\\lambda / \\lambda_0 \\approx v/c$.',
      'The Hubble time $T = 1/H_0$ estimates the age of the universe at $\\\\approx 13.8\\text{ billion years}$.',
    ],
  },
  {
    id: 'note-26-6',
    title: '6. The Big Bang and Cosmic Microwave Background Radiation (CMBR)',
    content: `The **Hot Big Bang model** asserts that approximately $13.8\\text{ billion years ago}$, the entire observable universe was concentrated in an unimaginably hot, dense singularity that expanded rapidly, cooling as it grew.

### Major Evidences for the Big Bang:
1. **Hubble Expansion:** Galaxies are moving away from each other in all directions, tracing back to a common cosmic origin.
2. **Cosmic Microwave Background Radiation (CMBR):**
   - Predicted by George Gamow, Ralph Alpher, and Robert Herman in 1948.
   - Discovered accidentally in 1965 by Arno Penzias and Robert Wilson as an isotropic microwave hiss.
   - At $t \\approx 380{,}000\\text{ years}$ after the Big Bang (recombination era, $T \\sim 3000\\text{ K}$), neutral hydrogen formed and the universe became transparent to photons.
   - Over $13.8\\text{ billion years}$, cosmic expansion stretched these primeval photons by a factor of 1100, cooling the radiation to a near-perfect blackbody temperature of **$T = 2.725\\text{ K}$** in the microwave spectrum.
3. **Primordial Nucleosynthesis Abundances:**
   The observed universal cosmic mass ratio of approximately **$75\\%\\text{ Hydrogen}$ and $25\\%\\text{ Helium-4}$** perfectly matches theoretical Big Bang nuclear synthesis predictions during the first 3 minutes.`,
    keyTakeaways: [
      'The Big Bang occurred $13.8\\text{ billion years ago}$, initiating the metric expansion of spacetime.',
      'CMBR is the relic thermal radiation from recombination, cooled to $2.725\\text{ K}$ by cosmic expansion.',
      'Cosmic abundance of $75\\%\\text{ H}$ and $25\\%\\text{ He}$ is direct proof of primordial nucleosynthesis.',
    ],
  },
  {
    id: 'note-26-7',
    title: '7. Dark Matter, Dark Energy, and Black Holes',
    content: `Modern precision astrophysics reveals that ordinary visible baryonic matter (atoms, stars, planets, gas) makes up only **$5\\%$** of the total cosmic energy density:

### 1. Dark Matter ($\\approx 27\\%$ of Universe):
- **Evidence from Galactic Rotation Curves:** The orbital velocity of stars at the outer perimeter of galaxies remains flat and high ($v = \\text{const}$), rather than falling off as Keplerian dynamics ($v \\propto 1/\\sqrt{r}$) predicts.
- Invisible non-baryonic mass permeates galactic halos, exerting gravitational attraction without absorbing or emitting light.

### 2. Dark Energy ($\\approx 68\\%$ of Universe):
- Observations of distant Type Ia supernovae in 1998 revealed that cosmic expansion is **accelerating**, driven by a mysterious smooth energy density acting as negative gravitational pressure.

### 3. Black Holes and General Relativity:
According to Einstein\'s General Relativity, mass curves spacetime. When a massive dying star undergoes catastrophic gravitational collapse within its **Schwarzschild Radius ($R_s$)**, an event horizon forms from which nothing—not even light—can escape:
$$R_s = \\frac{2 G M}{c^2}$$
where $G = 6.674 \\times 10^{-11}\\text{ N}\\cdot\\text{m}^2/\\text{kg}^2$. For our Sun ($M = 2.0 \\times 10^{30}\\text{ kg}$), $R_s \\approx 2.96\\text{ km} \\approx 3.0\\text{ km}$.

### Gravitational Waves:
Accelerating massive compact binaries (colliding black holes or neutron stars) emit cosmic ripples in spacetime propagating at light speed, directly detected by LIGO in 2015.`,
    keyTakeaways: [
      'The cosmic budget: $68\\%$ Dark Energy, $27\\%$ Dark Matter, and only $5\\%$ Ordinary Baryonic Matter.',
      'Dark matter explains flat galactic rotation curves; dark energy accelerates cosmic expansion.',
      'A black hole event horizon has Schwarzschild radius $R_s = \\frac{2GM}{c^2}$.',
    ],
  },
];

export const PHYSICS_CHAPTER26_WORKED_EXAMPLES: PhysicsWorkedExample[] = [
  {
    id: 'ex-26-1',
    title: 'Quark Charge Composition for Protons and Neutrons',
    problem: 'Using the fractional elementary electric charges of the up quark ($q_u = +2/3 e$) and down quark ($q_d = -1/3 e$), show algebraically that: (a) a proton ($uud$) carries total charge $+1e$, and (b) a neutron ($udd$) carries net charge zero.',
    given: {
      'Up quark charge (q_u)': '+2/3 e',
      'Down quark charge (q_d)': '-1/3 e',
    },
    formula: 'Q_{\\text{total}} = \\sum q_i',
    steps: [
      'Part (a): Proton composed of three valence quarks (u, u, d):',
      '$$Q_p = q_u + q_u + q_d = \\left(+\\frac{2}{3}e\\right) + \\left(+\\frac{2}{3}e\\right) + \\left(-\\frac{1}{3}e\\right)$$.',
      '$$Q_p = \\frac{2 + 2 - 1}{3}e = \\frac{3}{3}e = +1.0 e$$.',
      'Part (b): Neutron composed of three valence quarks (u, d, d):',
      '$$Q_n = q_u + q_d + q_d = \\left(+\\frac{2}{3}e\\right) + \\left(-\\frac{1}{3}e\\right) + \\left(-\\frac{1}{3}e\\right)$$.',
      '$$Q_n = \\frac{2 - 1 - 1}{3}e = \\frac{0}{3}e = 0$$.',
    ],
    result: '(a) Q_proton = +1 e, (b) Q_neutron = 0',
    explanation: 'Quark charge fractional summation rigorously accounts for the net integer charges of standard nucleons.',
  },
  {
    id: 'ex-26-2',
    title: 'Galactic Recessional Velocity from Hubble\'s Law',
    problem: 'A distant spiral galaxy is located at a distance of $1.6 \\times 10^8\\text{ light-years}$ from Earth. Given the Hubble constant $H_0 = 2.3 \\times 10^{-18}\\text{ s}^{-1}$, calculate: (a) the galaxy\'s distance in metres, and (b) its recessional velocity as observed from Earth.',
    given: {
      'Distance (d)': '1.6 × 10^8 light-years',
      '1 light-year': '9.461 × 10^15 m',
      'Hubble constant (H_0)': '2.3 × 10^-18 s^-1',
    },
    formula: 'd = (\\text{light-years}) \\times (9.461 \\times 10^{15}),\\quad v = H_0 \\cdot d',
    steps: [
      'Step 1: Convert light-years to metres:',
      '$$d = (1.6 \\times 10^8) \\times (9.461 \\times 10^{15}\\text{ m}) = 1.5138 \\times 10^{24}\\text{ m}$$.',
      'Step 2: Apply Hubble\'s Law $v = H_0 d$:',
      '$$v = (2.3 \\times 10^{-18}\\text{ s}^{-1}) \\times (1.5138 \\times 10^{24}\\text{ m})$$.',
      '$$v = 3.4817 \\times 10^6\\text{ m/s} \\approx 3.5 \\times 10^6\\text{ m/s} = 3500\\text{ km/s}$$.',
    ],
    result: '(a) d = 1.51 × 10^24 m, (b) v = 3.5 × 10^6 m/s',
    explanation: 'The galaxy recedes from our Milky Way at over 3,500 kilometres per second due to the metric expansion of intergalactic space.',
  },
  {
    id: 'ex-26-3',
    title: 'Cosmic Redshift and Wavelength Shift of Hydrogen Spectrum',
    problem: 'A laboratory hydrogen line is measured at wavelength $\\lambda_0 = 486.0\\text{ nm}$ (H-beta). When observed in the emission spectrum of the galaxy in Example 2 (receding at $v = 3.48 \\times 10^6\\text{ m/s}$), calculate: (a) the cosmological redshift $z$, and (b) the observed wavelength $\\lambda_{\\text{obs}}$ in nanometres.',
    given: {
      'Rest wavelength (\\lambda_0)': '486.0 nm',
      'Recessional velocity (v)': '3.48 × 10^6 m/s',
      'Speed of light (c)': '3.0 × 10^8 m/s',
    },
    formula: 'z = \\frac{v}{c} = \\frac{\\Delta\\lambda}{\\lambda_0},\\quad \\lambda_{\\text{obs}} = \\lambda_0(1 + z)',
    steps: [
      'Step 1: Calculate cosmological redshift parameter $z$:',
      '$$z = \\frac{v}{c} = \\frac{3.4817 \\times 10^6\\text{ m/s}}{3.0 \\times 10^8\\text{ m/s}} = 0.011606$$.',
      'Step 2: Calculate wavelength shift $\\Delta\\lambda$:',
      '$$\\Delta\\lambda = z \\cdot \\lambda_0 = 0.011606 \\times 486.0\\text{ nm} = 5.64\\text{ nm}$$.',
      'Step 3: Calculate observed wavelength:',
      '$$\\lambda_{\\text{obs}} = \\lambda_0 + \\Delta\\lambda = 486.0\\text{ nm} + 5.64\\text{ nm} = 491.64\\text{ nm} \\approx 492\\text{ nm}$$.',
    ],
    result: '(a) z = 0.0116, (b) λ_obs = 491.6 nm ≈ 492 nm',
    explanation: 'The line is Doppler-shifted by +5.6 nm toward the red end of the spectrum, proving cosmic recession.',
  },
  {
    id: 'ex-26-4',
    title: 'Schwarzschild Radius of a Stellar Black Hole',
    problem: 'Calculate the Schwarzschild event horizon radius $R_s$ for a collapsed stellar remnant of mass equal to 3 solar masses ($M = 3.0 M_{\\odot} = 6.0 \\times 10^{30}\\text{ kg}$).',
    given: {
      'Mass (M)': '6.0 × 10^30 kg',
      'Gravitational constant (G)': '6.674 × 10^-11 N·m²/kg²',
      'Speed of light (c)': '2.998 × 10^8 m/s',
    },
    formula: 'R_s = \\frac{2 G M}{c^2}',
    steps: [
      'Use the Schwarzschild radius formula derived from general relativity:',
      '$$R_s = \\frac{2 G M}{c^2}$$.',
      'Numerator: $2 \\times (6.674 \\times 10^{-11}) \\times (6.0 \\times 10^{30}) = 8.0088 \\times 10^{20}\\text{ N}\\cdot\\text{m}^2/\\text{kg}$.',
      'Denominator: $c^2 = (2.998 \\times 10^8)^2 = 8.988 \\times 10^{16}\\text{ m}^2/\\text{s}^2$.',
      '$$R_s = \\frac{8.0088 \\times 10^{20}}{8.988 \\times 10^{16}} = 8910\\text{ m} \\approx 8.9\\text{ km}$$.',
    ],
    result: 'R_s = 8.9 km',
    explanation: 'A star with three times the mass of the Sun must collapse down to a sphere of radius less than 8.9 km to form a black hole.',
  },
];

export const PHYSICS_CHAPTER26_MCQS: PhysicsMCQ[] = [
  {
    id: 'mcq-26-1',
    questionNumber: 1,
    question: 'Which of the following subatomic particles is NOT a fundamental particle according to the Standard Model?',
    choices: [
      'Electron',
      'Proton',
      'Neutrino',
      'Quark',
    ],
    correctIndex: 1, // Option B: Proton
    explanation: 'The proton is a composite hadron made of three valence quarks ($uud$) bound by gluons, whereas electrons, neutrinos, and quarks are point-like fundamental particles without internal substructure.',
  },
  {
    id: 'mcq-26-2',
    questionNumber: 2,
    question: 'Which combination of up (u) and down (d) quarks forms a proton?',
    choices: [
      'u u u',
      'u u d',
      'u d d',
      'd d d',
    ],
    correctIndex: 1, // Option B: u u d
    explanation: 'A proton consists of two up quarks and one down quark ($uud$), giving net charge $+2/3 + 2/3 - 1/3 = +1e$.',
  },
  {
    id: 'mcq-26-3',
    questionNumber: 3,
    question: 'Baryons and mesons are types of hadrons that consist of quarks. Which row shows a possible quark composition for a baryon, and for a meson?',
    choices: [
      'Baryon: c ū | Meson: u c̄ d',
      'Baryon: u c d | Meson: c u',
      'Baryon: c ū | Meson: u c d',
      'Baryon: u c d | Meson: c ū',
    ],
    correctIndex: 3, // Option D: Baryon (ucd), Meson (c u_bar)
    explanation: 'A baryon must consist of three quarks ($qqq$, e.g. $u c d$), and a meson must consist of a quark and an antiquark ($q\\bar{q}$, e.g. $c\\bar{u}$). Hence, row D is correct.',
  },
];

export const PHYSICS_CHAPTER26_EXERCISES_WRITTEN: PhysicsWrittenQuestion[] = [
  {
    id: 'q-26-4',
    questionNumber: 4,
    category: 'Theoretical',
    title: 'Hadron Classifications, Meson/Baryon Structures, and the Antiproton',
    prompt: 'The group of subatomic particles known as hadrons is composed of quarks, divided into mesons and baryons:',
    subparts: [
      {
        label: '(a)',
        prompt: 'What is the fundamental property that defines a hadron?',
        answer: 'A hadron is defined as any subatomic particle that experiences the **strong nuclear interaction** (mediated by gluons) and is composed of quarks bound together.',
      },
      {
        label: '(b)',
        prompt: 'State the quark structure of a meson.',
        answer: 'A meson consists of **one quark and one antiquark** ($q\\bar{q}$).',
      },
      {
        label: '(c)',
        prompt: 'State the quark structure of a baryon.',
        answer: 'A baryon consists of **three quarks** ($qqq$).',
      },
      {
        label: '(d)',
        prompt: 'The antiproton is the antiparticle of the proton. State one similarity and one difference between them.',
        answer: '- **Similarity:** Both have the exact same rest mass ($1.673 \\times 10^{-27}\\text{ kg}$), spin ($1/2$), and magnitude of charge.\n- **Difference:** The proton has positive charge ($+1e$) and baryon number $+1$, whereas the antiproton has negative charge ($-1e$) and baryon number $-1$.',
      },
      {
        label: '(e)',
        prompt: 'What are the charge and quark structure of an antiproton?',
        answer: '- **Charge:** $-1e$ (or $-1.602 \\times 10^{-19}\\text{ C}$)\n- **Quark Structure:** Composed of three antiquarks: $\\bar{u}\\bar{u}\\bar{d}$ (two anti-up quarks and one anti-down quark).',
      },
    ],
    answer: 'Complete definitions of hadron families, quark structures, and antiproton characteristics.',
  },
  {
    id: 'q-26-5',
    questionNumber: 5,
    category: 'Theoretical',
    title: 'Particle Classification: Leptons, Hadrons, and Exchange Particles',
    prompt: 'Consider the following list of particles: electron, proton, neutron, muon, pion.',
    subparts: [
      {
        label: '(a)',
        prompt: 'From the list, state the name of one lepton and one hadron.',
        answer: '- **Lepton:** Electron (or Muon)\n- **Hadron:** Proton (or Neutron, or Pion)',
      },
      {
        label: '(b)',
        prompt: 'State one fundamental difference between leptons and hadrons.',
        answer: 'Hadrons experience the **strong nuclear force** and are composite particles made of quarks, whereas leptons **do not experience the strong force** and are point-like fundamental particles.',
      },
      {
        label: '(c)',
        prompt: 'State the difference in structure between baryons and mesons.',
        answer: 'Baryons are composed of **three quarks** ($qqq$), whereas mesons are composed of **one quark and one antiquark** ($q\\bar{q}$).',
      },
      {
        label: '(d)',
        prompt: 'From the list, state the names of one baryon and one meson.',
        answer: '- **Baryon:** Proton (or Neutron)\n- **Meson:** Pion',
      },
    ],
    answer: 'Complete taxonomy of elementary and composite subatomic particles.',
  },
  {
    id: 'q-26-6',
    questionNumber: 6,
    category: 'Theoretical',
    title: 'Hadron Property Identification and Positron-Electron Comparison',
    prompt: 'Complete subatomic particle inventories for pions, neutrons, kaons, and lepton antiparticles:',
    subparts: [
      {
        label: '(a)',
        prompt: 'Identify the hadron class, particle name, and charge for: (1) u d̄, (2) u d d, and (3) Kaon K+.',
        answer: '1. $u\\bar{d}$: Name is **Pion ($\\pi^+$)**; it is a **Meson**; charge is $+\\frac{2}{3}e - (-\\frac{1}{3}e) = +1e$.\n2. $udd$: Name is **Neutron ($n$)**; it is a **Baryon**; charge is $+\\frac{2}{3}e - \\frac{1}{3}e - \\frac{1}{3}e = 0$.\n3. Kaon ($K^+$): Quark structure is $u\\bar{s}$; it is a **Meson**; charge is $+1e$.',
      },
      {
        label: '(b)',
        prompt: 'State one example of a baryon and its antibaryon not in the list, and state their quark structures.',
        answer: '- **Baryon:** Proton ($p$), quark structure $uud$.\n- **Antibaryon:** Antiproton ($\\bar{p}$), quark structure $\\bar{u}\\bar{u}\\bar{d}$.',
      },
      {
        label: '(c)',
        prompt: 'The electron and positron are an example of a particle-antiparticle pair. State one property that is the same and one that is different.',
        answer: '- **Same Property:** Identical rest mass ($9.109 \\times 10^{-31}\\text{ kg}$) and spin ($1/2$).\n- **Different Property:** Opposite electric charge ($-e$ for electron, $+e$ for positron) and opposite lepton number ($+1$ vs $-1$).',
      },
    ],
    answer: 'Complete tabulation of hadron properties and particle-antiparticle relationships.',
  },
  {
    id: 'q-26-7',
    questionNumber: 7,
    category: 'Theoretical',
    title: 'Subatomic Particle Count in a Neutral Sodium Atom',
    prompt: 'A neutral sodium atom (with 11 electrons, 11 protons, and 12 neutrons) is evaluated for its elementary and composite constituents. Determine the numbers of hadrons, baryons, mesons, and leptons:',
    subparts: [
      {
        label: '(a)',
        prompt: 'Calculate the total number of hadrons in the sodium atom.',
        answer: 'Hadrons are particles composed of quarks (protons and neutrons). Total hadrons = 11 protons + 12 neutrons = **23 hadrons**.',
      },
      {
        label: '(b)',
        prompt: 'Calculate the total number of baryons in the sodium atom.',
        answer: 'Both protons and neutrons are baryons (composed of 3 quarks). Total baryons = 11 protons + 12 neutrons = **23 baryons**.',
      },
      {
        label: '(c)',
        prompt: 'Calculate the total number of mesons in the sodium atom.',
        answer: 'Mesons consist of a quark-antiquark pair ($q\\bar{q}$). An isolated neutral sodium atom in its ground state contains **0 mesons**.',
      },
      {
        label: '(d)',
        prompt: 'Calculate the total number of leptons in the sodium atom.',
        answer: 'Electrons are fundamental leptons. With 11 orbital electrons, the atom contains **11 leptons**.',
      },
    ],
    answer: 'Complete subatomic inventory for neutral sodium: 23 hadrons, 23 baryons, 0 mesons, and 11 leptons.',
  },
  {
    id: 'q-26-8',
    questionNumber: 8,
    category: 'Conceptual',
    title: 'Electric Charges of Elementary and Subatomic Particles',
    prompt: 'State the electric charge (in units of elementary charge e) for each of the following particles:',
    subparts: [
      { label: '(a)', prompt: 'Electron', answer: 'Charge = $-1e$ (or $-1.602 \\times 10^{-19}\\text{ C}$)' },
      { label: '(b)', prompt: 'Muon-neutrino', answer: 'Charge = $0$' },
      { label: '(c)', prompt: 'Up quark', answer: 'Charge = $+\\frac{2}{3}e$' },
      { label: '(d)', prompt: 'Positron', answer: 'Charge = $+1e$' },
      { label: '(e)', prompt: 'Down quark', answer: 'Charge = $-\\frac{1}{3}e$' },
      { label: '(f)', prompt: 'Strange quark', answer: 'Charge = $-\\frac{1}{3}e$' },
    ],
    answer: 'Explicit elementary charges for fundamental leptons and quarks.',
  },
  {
    id: 'q-26-9',
    questionNumber: 9,
    category: 'Conceptual',
    title: 'Universal Particle-Antiparticle Duality Principles',
    prompt: 'State one universal similarity and one universal difference between a particle and its antiparticle.',
    answer: `1. **Universal Similarity:**
A particle and its antiparticle have the exact same rest mass, lifetime, and spin.

2. **Universal Difference:**
They possess opposite electric charges and opposite additive quantum numbers (such as lepton number, baryon number, and strangeness). When brought into contact, they undergo mutual annihilation into photons or other particle-antiparticle pairs.`,
  },
  {
    id: 'q-26-10',
    questionNumber: 10,
    category: 'Theoretical',
    title: 'Why Quarks are Believed to be Fundamental Particles',
    prompt: 'Why are quarks believed to be "fundamental particles" while protons and neutrons are not?',
    answer: `1. **Definition of Fundamental:**
A particle is classified as fundamental if it has no detectable internal substructure and cannot be broken down into smaller, simpler constituents.

2. **Experimental Evidence:**
- High-energy deep inelastic lepton-nucleon scattering experiments reveal that protons and neutrons have point-like scattering centres within them (quarks), proving that nucleons have internal substructure.
- Conversely, experimental probing down to $10^{-19}\\text{ m}$ reveals that quarks and leptons behave as point-like entities with no internal parts or spatial extent. Hence, quarks are fundamental.`,
  },
  {
    id: 'q-26-11',
    questionNumber: 11,
    category: 'Conceptual',
    title: 'Categorization of Representative Subatomic Particles',
    prompt: 'Consider the list: proton, pion, muon, photon, neutron. Answer the following classifications:',
    subparts: [
      { label: '(a)', prompt: 'Which particle is a lepton?', answer: '**Muon** (fundamental lepton of the second generation).' },
      { label: '(b)', prompt: 'Which particles are hadrons?', answer: '**Proton, Neutron, and Pion** (all composed of quarks interacting via the strong force).' },
      { label: '(c)', prompt: 'Which particles are fundamental particles?', answer: '**Photon** (gauge boson) and **Muon** (lepton).' },
      { label: '(d)', prompt: 'Which particle is a meson?', answer: '**Pion** ($u\\bar{d}$, quark-antiquark pair).' },
      { label: '(e)', prompt: 'Which particle is an exchange particle?', answer: '**Photon** (gauge vector boson mediating the electromagnetic force).' },
    ],
    answer: 'Complete accurate subatomic classification for all five particles.',
  },
  {
    id: 'q-26-12',
    questionNumber: 12,
    category: 'Conceptual',
    title: 'Fundamental Quark versus Composite Neutron',
    prompt: 'A quark is a fundamental particle but a neutron is not. Explain the precise meaning of this statement.',
    answer: `1. **Composite Neutron:**
A neutron is not a fundamental particle because it is a composite hadron consisting of three smaller constituent quarks ($udd$) bound together by the exchange of gluons. It has a finite measurable radius ($\\\\sim 0.8\\text{ fm}$) and an internal charge distribution.

2. **Fundamental Quark:**
A quark is an indivisible, elementary building block with no internal sub-components, possessing point-like spatial dimensions. It cannot be subdivided further according to the Standard Model.`,
  },
  {
    id: 'q-26-13',
    questionNumber: 13,
    category: 'Numerical',
    title: 'Quark Charge Deduction from Nucleon Charges',
    prompt: 'A proton and a neutron each contain three quarks (up or down). Deduce why quarks must possess fractional electric charges.',
    subparts: [
      {
        label: '(a)',
        prompt: 'Show the charge on a proton, neutron, and their constituent quarks in a table.',
        answer: '- **Proton:** Charge $= +1e$, Quarks $= uud$\n- **Neutron:** Charge $= 0$, Quarks $= udd$',
      },
      {
        label: '(b)',
        prompt: 'Using the information, explain algebraically why some quarks must carry positive charge and some negative charge.',
        answer: 'Let $q_u$ be the charge of an up quark and $q_d$ be the charge of a down quark:\n1. Proton: $2 q_u + q_d = +1$\n2. Neutron: $q_u + 2 q_d = 0 \\implies q_u = -2 q_d$\n3. Substitute into proton equation:\n   $$2(-2 q_d) + q_d = +1 \\implies -4 q_d + q_d = +1 \\implies -3 q_d = +1$$\n   $$q_d = -\\frac{1}{3}e$$\n4. Calculate $q_u$:\n   $$q_u = -2\\left(-\\frac{1}{3}e\\right) = +\\frac{2}{3}e$$\nThus, to satisfy both integer charge states simultaneously with three quarks, the up quark must have positive fractional charge ($+2/3e$) and the down quark must have negative fractional charge ($-1/3e$).',
      },
    ],
    answer: 'Complete simultaneous algebraic derivation of fractional quark charges.',
  },
  {
    id: 'q-26-14',
    questionNumber: 14,
    category: 'Numerical',
    title: 'Hubble Constant Calculations and Galactic Spectrum Redshift',
    prompt: 'The Hubble constant is $H_0 = 2.3 \\times 10^{-18}\\text{ s}^{-1}$.',
    subparts: [
      {
        label: '(a)(i)',
        prompt: 'A galaxy is 1.6 × 10^8 light-years from Earth. Show that its recessional speed is about 3.5 × 10^6 m/s.',
        answer: '1. Distance in metres: $d = (1.6 \\times 10^8\\text{ ly}) \\times (9.461 \\times 10^{15}\\text{ m/ly}) = 1.514 \\times 10^{24}\\text{ m}$.\n2. Recessional speed from Hubble\'s law: $v = H_0 d = (2.3 \\times 10^{-18}\\text{ s}^{-1}) \\times (1.514 \\times 10^{24}\\text{ m}) = 3.482 \\times 10^6\\text{ m/s} \\approx 3.5 \\times 10^6\\text{ m/s}$.',
      },
      {
        label: '(a)(ii)',
        prompt: 'A line in the hydrogen spectrum measured on Earth has wavelength 486 nm. Calculate in nm the wavelength observed in the galaxy spectrum.',
        answer: '1. Redshift parameter: $z = \\frac{v}{c} = \\frac{3.482 \\times 10^6\\text{ m/s}}{3.00 \\times 10^8\\text{ m/s}} = 0.0116$.\n2. Wavelength shift: $\\Delta\\lambda = z \\cdot \\lambda_0 = 0.0116 \\times 486\\text{ nm} = 5.64\\text{ nm}$.\n3. Observed wavelength: $\\lambda = 486 + 5.64 = 491.64\\text{ nm} \\approx 492\\text{ nm}$.',
      },
      {
        label: '(b)',
        prompt: 'Outline how observations of spectra from distant galaxies provide evidence that the universe is expanding.',
        answer: 'Spectral lines from virtually all distant galaxies are systematic shifted toward longer (redder) wavelengths. The observed fractional wavelength stretch ($\\\\Delta\\lambda/\\lambda_0$) is directly proportional to galaxy distance, demonstrating that galaxies are moving away from Earth in all directions as intergalactic space metrics expand.',
      },
    ],
    answer: 'Complete step-by-step Hubble velocity and spectral redshift calculations.',
  },
  {
    id: 'q-26-15',
    questionNumber: 15,
    category: 'Theoretical',
    title: 'Hubble\'s Law, Doppler Principles, and Evidence for Expanding Universe and Big Bang',
    prompt: 'Examine cosmic expansion metrics, Doppler principles, and empirical observational pillars:',
    subparts: [
      {
        label: '(a)',
        prompt: 'State Hubble\'s Law.',
        answer: 'Hubble\'s Law states that the recessional speed $v$ of a distant galaxy is directly proportional to its proper distance $d$ from Earth: $v = H_0 \\cdot d$, where $H_0$ is the Hubble constant.',
      },
      {
        label: '(b)',
        prompt: 'Explain the principles used by observers on Earth to determine the speeds of distant galaxies.',
        answer: 'Astronomers compare absorption lines (such as Fraunhofer hydrogen or calcium lines) in galactic light against laboratory terrestrial reference spectra. By the relativistic Doppler effect / cosmological redshift formula ($z = \\frac{\\Delta\\lambda}{\\lambda_0} \\approx \\frac{v}{c}$), the measured fractional wavelength increase yields the recessional velocity $v = c \\cdot \\frac{\\Delta\\lambda}{\\lambda_0}$.',
      },
      {
        label: '(c)',
        prompt: 'Describe how observations about distant galaxies provide evidence for: (i) the expanding universe, and (ii) the Big Bang theory.',
        answer: '1. **Expanding Universe:** Widespread galactic redshift showing speed increasing linearly with distance ($v \\propto d$) proves that space itself is stretching isotropically in all directions.\n2. **Big Bang Theory:** Running cosmic expansion backwards implies all matter and energy originated at a single dense cosmic point $\\\\approx 13.8\\text{ billion years ago}$. The universal Cosmic Microwave Background Radiation ($2.7\\text{ K}$) and the cosmic $75\\%\\text{ H} / 25\\%\\text{ He}$ mass abundance constitute indisputable signatures of this primeval hot explosion.',
      },
    ],
    answer: 'Comprehensive scientific formulation of Hubble\'s law, Doppler redshift principles, and Big Bang empirical pillars.',
  },
];

export const PHYSICS_CHAPTER26_REVISION_CONCEPTS: PhysicsRevisionConcept[] = [
  {
    id: 'rev-26-1',
    title: 'Standard Model Particle Taxonomy',
    summary: '6 Leptons (electron, muon, tau, neutrinos) and 6 Quarks (u, d, c, s, t, b) form all fundamental matter.',
    formulae: ['\\text{Leptons: } e, \\mu, \\tau, \\nu_e, \\nu_\\mu, \\nu_\\tau', '\\text{Quarks: } q_u = +\\frac{2}{3}e,\\; q_d = -\\frac{1}{3}e'],
  },
  {
    id: 'rev-26-2',
    title: 'Hadron Composition: Baryons and Mesons',
    summary: 'Baryons are 3-quark systems (uud = proton, udd = neutron); Mesons are quark-antiquark pairs.',
    formulae: ['p = uud \\;(+1e)', 'n = udd \\;(0)', '\\pi^+ = u\\bar{d} \\;(+1e)', '\\bar{p} = \\bar{u}\\bar{u}\\bar{d} \\;(-1e)'],
  },
  {
    id: 'rev-26-3',
    title: 'Hubble\'s Law and Universe Expansion',
    summary: 'Recessional velocity is proportional to galactic distance; Hubble time yields age of the cosmos.',
    formulae: ['v = H_0 \\cdot d', 'z = \\frac{\\Delta\\lambda}{\\lambda_0} \\approx \\frac{v}{c}', 'T = \\frac{1}{H_0} \\approx 13.8\\text{ Gyr}'],
  },
  {
    id: 'rev-26-4',
    title: 'Cosmic Microwave Background and Big Bang',
    summary: 'Thermal blackbody radiation relic at 2.7 K and primordial 75% H / 25% He abundance verify the Big Bang.',
    formulae: ['T_{\\text{CMBR}} = 2.725\\text{ K}', '\\lambda_{\\text{peak}} T = b \\approx 2.898 \\times 10^{-3}\\text{ m}\\cdot\\text{K}'],
  },
  {
    id: 'rev-26-5',
    title: 'Black Holes and Schwarzschild Radius',
    summary: 'Gravitational collapse curves spacetime into an event horizon where escape velocity reaches light speed.',
    formulae: ['R_s = \\frac{2GM}{c^2}', '\\text{Solar Mass: } R_s \\approx 2.96\\text{ km}'],
  },
];

export const PHYSICS_CHAPTER26_PROJECT_WORK = {
  title: 'Analyzing Cosmological Redshift from Sloan Digital Sky Survey (SDSS) Galactic Spectra',
  description: 'Access publicly available astronomical optical spectra from the Sloan Digital Sky Survey (SDSS). Extract the observed wavelengths of the $H_\\alpha$ ($656.3\\text{ nm}$) and $H_\\beta$ ($486.1\\text{ nm}$) absorption lines for 5 distant galaxies. Calculate the redshift parameter $z$ and recessional velocity $v$ for each galaxy. Using independent Cepheid variable distance estimates, plot $v$ against $d$ and extract your own experimental value for the Hubble constant $H_0$.',
};
