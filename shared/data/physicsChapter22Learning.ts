/**
 * Comprehensive learning data for Grade 11 Physics Chapter 22: Capacitors
 * Textbook pages 416-430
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

export const PHYSICS_CHAPTER22_METADATA = {
  chapterNumber: 22,
  chapterId: 'g11-phy-c22',
  title: 'Capacitors',
  subtitle: 'Capacitance, Dielectrics, Combinations, and Energy Storage',
  curriculumArea: 'Electricity and Magnetism',
  sourcePages: '416–430',
};

export const PHYSICS_CHAPTER22_NOTES: PhysicsNoteSection[] = [
  {
    id: 'note-22-1',
    title: '1. Introduction to Capacitors and Charge Separation',
    content: `A **capacitor** is an electrical circuit component designed to temporarily store electric charge and electrical potential energy. It consists fundamentally of two conducting plates separated by an insulating medium known as a **dielectric** (such as air, paper, mica, ceramics, or plastic films).

When connected across a source of electromotive force ($E$), electrons are drawn away from one plate (giving it a net positive charge $+Q$) and deposited onto the opposite plate (giving it an equal magnitude negative charge $-Q$). Because charge is conserved throughout the isolated system:
- The net charge on the whole capacitor is always zero ($+Q + (-Q) = 0$).
- When we speak of the "charge on a capacitor", we refer strictly to the magnitude of charge $Q$ accumulated on either plate.
- The flow of transient charging current ceases as soon as the potential difference across the plates equals the applied electromotive force of the supply.`,
    keyTakeaways: [
      'A capacitor stores separated electric charge and electrostatic energy in the electric field between its plates.',
      'The net electrical charge of the entire capacitor remains zero at all times.',
      'Transient charging current terminates when plate potential difference matches the external battery voltage.',
    ],
  },
  {
    id: 'note-22-2',
    title: '2. Definition of Capacitance and the Farad',
    content: `For any given capacitor, experiments reveal that the stored charge $Q$ is directly proportional to the potential difference $V$ maintained between its conducting plates:
$$Q \\propto V \\implies Q = C V$$

The constant of proportionality $C$ is termed the **capacitance** of the capacitor:
$$C = \\frac{Q}{V}$$

**Physical Definition:**
Capacitance is defined as the ratio of the magnitude of electric charge on either conductor plate to the potential difference between them. Equivalently, it is the amount of electric charge required to raise the potential difference between the plates by one volt.

**Units of Capacitance:**
- The SI unit of capacitance is the **farad (F)**, named after Michael Faraday:
$$1\\text{ F} = 1\\text{ Coulomb per Volt} = 1\\text{ C}\\cdot\\text{V}^{-1}$$
- In fundamental SI base units:
$$1\\text{ F} = \\frac{1\\text{ C}}{1\\text{ V}} = \\frac{\\text{A}\\cdot\\text{s}}{\\text{kg}\\cdot\\text{m}^2\\cdot\\text{s}^{-3}\\cdot\\text{A}^{-1}} = \\text{A}^2\\cdot\\text{s}^4\\cdot\\text{kg}^{-1}\\cdot\\text{m}^{-2}$$
- One Farad is an extraordinarily large capacitance for everyday benchtop electronics. Practical submultiples include:
  - Microfarad: $1\\ \\mu\\text{F} = 10^{-6}\\text{ F}$
  - Nanofarad: $1\\text{ nF} = 10^{-9}\\text{ F}$
  - Picofarad: $1\\text{ pF} = 10^{-12}\\text{ F}$`,
    keyTakeaways: [
      'Capacitance $C = Q/V$ represents charge storage capacity per unit potential difference.',
      'The SI unit is the Farad (F), dimensionally equivalent to $\\text{A}^2\\text{s}^4\\text{kg}^{-1}\\text{m}^{-2}$.',
      'The graph of charge $Q$ against potential difference $V$ is a straight line through the origin whose slope equals $C$.',
    ],
  },
  {
    id: 'note-22-3',
    title: '3. Parallel-Plate Capacitor and Geometric Capacitance',
    content: `Consider two parallel conducting plates each of area $A$, separated by a distance $d$ that is small compared to the plate dimensions. Let the plates hold surface charge densities $+\\sigma$ and $-\\sigma$, where $\\sigma = Q/A$.

1. **Electric Field between Plates:**
By Gauss's law, the uniform electric field between the plates (neglecting fringing edge effects) is:
$$E = \\frac{\\sigma}{\\varepsilon_0} = \\frac{Q}{\\varepsilon_0 A}$$

2. **Potential Difference between Plates:**
Since the field is uniform:
$$V = E \\cdot d = \\frac{Q d}{\\varepsilon_0 A}$$

3. **Capacitance:**
Substituting into the capacitance definition:
$$C_0 = \\frac{Q}{V} = \\frac{Q}{\\frac{Q d}{\\varepsilon_0 A}} = \\frac{\\varepsilon_0 A}{d}$$
where $\\varepsilon_0 = 8.854 \\times 10^{-12}\\text{ F}\\cdot\\text{m}^{-1}$ is the permittivity of free space.

**Factors Governing Capacitance:**
- **Plate Area ($A$):** $C \\propto A$ (larger area accommodates more charges before potential rises).
- **Plate Separation ($d$):** $C \\propto 1/d$ (closer plates produce stronger attractive coupling, reducing $V$ for a given $Q$).
- **Dielectric Medium:** $C \\propto \\varepsilon_r$ (polarization shields the field, allowing more charge storage).`,
    keyTakeaways: [
      'For a parallel-plate capacitor in vacuum/air: $C_0 = \\frac{\\varepsilon_0 A}{d}$.',
      'Capacitance is strictly determined by geometry (area $A$ and separation $d$) and the intervening dielectric medium.',
      'Capacitance is independent of the charge $Q$ and applied potential difference $V$.',
    ],
  },
  {
    id: 'note-22-4',
    title: '4. Action of Dielectric and Relative Permittivity',
    content: `When an insulating dielectric material is inserted between the charged plates of a capacitor, the external electric field $\\vec{E}_0$ induces electric dipoles throughout the dielectric by polarizing its neutral atoms and molecules.

1. **Induced Bound Charges and Opposing Field:**
The aligned dipoles create an internal induced bound surface charge density $\\sigma_b$, generating an opposing internal field $\\vec{E}_{\\text{ind}}$ directed against the external field:
$$\\vec{E}_{\\text{net}} = \\vec{E}_0 - \\vec{E}_{\\text{ind}}$$

2. **Dielectric Constant (Relative Permittivity $\\varepsilon_r$ or $\\kappa$):**
The factor by which the electric field is reduced is defined as the dielectric constant:
$$\\varepsilon_r = \\frac{E_0}{E_{\\text{net}}} = \\frac{V_0}{V} > 1$$

3. **Capacitance Enhancement:**
Because the potential difference decreases to $V = V_0 / \\varepsilon_r$ while charge $Q$ remains fixed on disconnected plates:
$$C = \\frac{Q}{V} = \\frac{Q}{V_0 / \\varepsilon_r} = \\varepsilon_r \\left(\\frac{Q}{V_0}\\right) = \\varepsilon_r C_0 = \\frac{\\varepsilon_r \\varepsilon_0 A}{d}$$

**Comparison of Battery Connected vs Disconnected Scenarios:**
- **Battery Disconnected:** Charge $Q$ is constant. Field $E = E_0 / \\varepsilon_r$, voltage $V = V_0 / \\varepsilon_r$, capacitance $C = \\varepsilon_r C_0$, stored energy $U = U_0 / \\varepsilon_r$.
- **Battery Kept Connected:** Voltage $V$ is constant. Field $E = V/d$ is constant, charge increases to $Q = \\varepsilon_r Q_0$, capacitance $C = \\varepsilon_r C_0$, stored energy $U = \\varepsilon_r U_0$.`,
    keyTakeaways: [
      'Dielectric polarization creates an internal counter-field, decreasing the net electric field and potential difference.',
      'The dielectric constant $\\varepsilon_r = C / C_0 > 1$ amplifies capacitance.',
      'Dielectrics also provide physical plate support and prevent dielectric breakdown under high operating voltages.',
    ],
  },
  {
    id: 'note-22-5',
    title: '5. Practical Capacitors and Supercapacitors',
    content: `Practical capacitors are manufactured in a wide array of formats tailored to specific electronic applications:
- **Paper & Plastic Film Capacitors:** Alternate strips of metallic foil and waxed paper or polyester rolled into a compact cylinder.
- **Mica Capacitors:** Stacked interleaved sheets of mica and metal foil offering high precision and high voltage stability.
- **Ceramic Capacitors:** Ceramic discs coated with silver film, providing compact size and excellent high-frequency characteristics.
- **Electrolytic Capacitors:** Feature an extremely thin chemically formed aluminium oxide dielectric layer on etched aluminium foil with an electrolyte paste. Because $d$ is sub-micrometre, they deliver very high capacitance ($1\\ \\mu\\text{F}$ to $100{,}000\\ \\mu\\text{F}$) but must be connected with correct polarity.
- **Supercapacitors (Electric Double-Layer Capacitors):** Exploit nanostructured activated carbon providing thousands of square metres of surface area and atomic-scale Helmholtz double-layer separation, achieving capacitances of thousands of farads for rapid energy storage and regenerative braking.`,
    keyTakeaways: [
      'Rolled foil and electrolytic geometries minimize separation $d$ and maximize plate area $A$.',
      'Electrolytic capacitors are polarized and must be wired in the correct orientation.',
      'Supercapacitors provide thousands of farads by combining nanostructured electrode area with nanometre-scale charge separation.',
    ],
  },
  {
    id: 'note-22-6',
    title: '6. Combination of Capacitors: Series and Parallel',
    content: `### Capacitors in Parallel
When two or more capacitors are connected in parallel across a common voltage source $V$:
- **Voltage:** Every capacitor experiences the identical potential difference:
$$V_1 = V_2 = \\dots = V$$
- **Charge:** Total charge supplied by the source equals the sum of the charges on the individual capacitors:
$$Q = Q_1 + Q_2 + \\dots = C_1 V + C_2 V + \\dots$$
- **Equivalent Capacitance:**
$$C_{\\text{parallel}} = C_1 + C_2 + C_3 + \\dots$$
Parallel connection increases the total effective plate area, yielding an equivalent capacitance greater than any individual capacitor.

---

### Capacitors in Series
When capacitors are connected in series end-to-end:
- **Charge:** By conservation of charge and electrostatic induction, each capacitor holds the exact same charge $Q$:
$$Q_1 = Q_2 = \\dots = Q$$
- **Voltage:** The total potential difference $V$ across the combination is shared across individual units:
$$V = V_1 + V_2 + \\dots = \\frac{Q}{C_1} + \\frac{Q}{C_2} + \\dots$$
- **Equivalent Capacitance:**
$$\\frac{1}{C_{\\text{series}}} = \\frac{1}{C_1} + \\frac{1}{C_2} + \\frac{1}{C_3} + \\dots$$
For two capacitors in series:
$$C_{\\text{series}} = \\frac{C_1 C_2}{C_1 + C_2}$$
Series connection increases the effective separation between outer plates, resulting in an equivalent capacitance smaller than the smallest individual capacitance.`,
    keyTakeaways: [
      'In parallel, voltages are equal and capacitances add directly: $C_p = \\sum C_i$.',
      'In series, charges are identical and reciprocals add: $1/C_s = \\sum 1/C_i$.',
      'Complex bridge and ladder networks are solved systematically by reducing nested parallel and series clusters.',
    ],
  },
  {
    id: 'note-22-7',
    title: '7. Energy Stored in a Capacitor and Energy Density',
    content: `When a capacitor is charged, work must be performed by the battery against the electrostatic repulsion of accumulated charges to transfer each subsequent infinitesimal charge $dq$ onto the plates.

1. **Derivation of Stored Energy:**
At an intermediate stage when charge is $q$ and instantaneous potential difference is $v = q/C$:
$$dW = v \\cdot dq = \\frac{q}{C}\\,dq$$
Integrating from uncharged state ($q = 0$) to full charge ($q = Q$):
$$W = \\int_0^Q \\frac{q}{C}\\,dq = \\left[\\frac{q^2}{2C}\\right]_0^Q = \\frac{Q^2}{2C}$$

Using $Q = CV$, we obtain the three classic formulations:
$$W = \\frac{1}{2}QV = \\frac{1}{2}CV^2 = \\frac{1}{2}\\frac{Q^2}{C}$$

2. **Graphical Interpretation:**
On a plot of potential difference $V$ versus charge $Q$, the total energy stored equals the area of the triangle bounded under the straight line:
$$\\text{Area} = \\frac{1}{2} \\times \\text{base} \\times \\text{height} = \\frac{1}{2} Q V$$

3. **Energy Dissipation During Charging:**
The battery supplies total work $W_{\\text{battery}} = Q V$. However, the capacitor stores only $W = \\frac{1}{2}QV$. Exactly half of the energy delivered by the battery is inevitably dissipated as Joule heat in connecting leads and radiation, regardless of circuit resistance.

4. **Electrostatic Energy Density ($u$):**
Since the energy is localized within the electric field between plates of volume $A \\cdot d$:
$$u = \\frac{W}{\\text{Volume}} = \\frac{\\frac{1}{2} C V^2}{A d} = \\frac{\\frac{1}{2}\\left(\\frac{\\varepsilon_0 A}{d}\\right)(E d)^2}{A d} = \\frac{1}{2}\\varepsilon_0 E^2$$
In a dielectric medium of permittivity $\\varepsilon$:
$$u = \\frac{1}{2}\\varepsilon E^2 = \\frac{1}{2}\\varepsilon_r \\varepsilon_0 E^2$$`,
    keyTakeaways: [
      'Electrostatic energy stored is $W = \\frac{1}{2}QV = \\frac{1}{2}CV^2 = \\frac{1}{2}\\frac{Q^2}{C}$.',
      'Exactly 50% of the energy supplied by the charging source is dissipated as heat during resistive charging.',
      'Energy is stored directly in the electric field with volume energy density $u = \\frac{1}{2}\\varepsilon_0 E^2$.',
    ],
  },
];

export const PHYSICS_CHAPTER22_WORKED_EXAMPLES: PhysicsWorkedExample[] = [
  {
    id: 'ex-22-1',
    title: 'Capacitance from Stored Charge and Voltage',
    problem: 'A pair of parallel metal plates stores $2.5 \\times 10^{-6}\\text{ C}$ of charge when connected across a potential difference of $15\\text{ V}$. Calculate the capacitance of this capacitor in standard units and in nanofarads.',
    given: {
      'Stored charge ($Q$)': '2.5 × 10^-6 C',
      'Potential difference ($V$)': '15 V',
    },
    formula: 'C = \\frac{Q}{V}',
    steps: [
      'Recall the fundamental relationship between charge, capacitance, and potential difference: $C = \\frac{Q}{V}$.',
      'Substitute the given values into the formula:',
      '$$C = \\frac{2.5 \\times 10^{-6}\\text{ C}}{15\\text{ V}} = 1.667 \\times 10^{-7}\\text{ F}$$.',
      'Convert to nanofarads ($1\\text{ nF} = 10^{-9}\\text{ F}$):',
      '$$C = 1.667 \\times 10^{-7}\\text{ F} = 166.7\\text{ nF} \\approx 170\\text{ nF}$$.',
    ],
    result: 'C = 1.7 × 10^-7 F = 170 nF',
    explanation: 'The capacitance represents a charge storage rate of 170 nanocoulombs per volt applied across the plates.',
  },
  {
    id: 'ex-22-2',
    title: 'Geometric Capacitance of Parallel Plates',
    problem: 'Two parallel metal plates, each having an area of $0.015\\text{ m}^2$, are placed in vacuum separated by a distance of $2.0 \\times 10^{-3}\\text{ m}$. Calculate the capacitance of this arrangement.',
    given: {
      'Plate area ($A$)': '0.015 m²',
      'Separation ($d$)': '2.0 × 10^-3 m',
      'Permittivity of vacuum ($\\varepsilon_0$)': '8.854 × 10^-12 F/m',
    },
    formula: 'C = \\frac{\\varepsilon_0 A}{d}',
    steps: [
      'Use the geometric capacitance formula for a parallel-plate capacitor with vacuum/air dielectric:',
      '$$C = \\frac{\\varepsilon_0 A}{d}$$.',
      'Substitute the numerical values:',
      '$$C = \\frac{(8.854 \\times 10^{-12}\\text{ F/m})(0.015\\text{ m}^2)}{2.0 \\times 10^{-3}\\text{ m}}$$.',
      'Evaluate numerator: $8.854 \\times 10^{-12} \\times 0.015 = 1.328 \\times 10^{-13}$.',
      'Divide by separation: $C = \\frac{1.328 \\times 10^{-13}}{2.0 \\times 10^{-3}} = 6.64 \\times 10^{-11}\\text{ F} \\approx 67\\text{ pF}$.',
    ],
    result: 'C = 6.7 × 10^-11 F = 67 pF',
    explanation: 'A plate area of 150 cm² with 2 mm spacing yields a capacitance in the tens of picofarads.',
  },
  {
    id: 'ex-22-3',
    title: 'Effect of Polystyrene Dielectric on Capacitance',
    problem: 'In a laboratory experiment, two parallel plates, each of area $100\\text{ cm}^2$, are separated by $1.5\\text{ cm}$. Calculate the capacitance when the gap is filled with: (a) air, and (b) polystyrene (dielectric constant $\\kappa = 3.0$).',
    given: {
      'Plate area ($A$)': '100 cm² = 100 × 10^-4 m² = 0.01 m²',
      'Plate separation ($d$)': '1.5 cm = 0.015 m',
      'Permittivity ($\\varepsilon_0$)': '8.85 × 10^-12 F/m',
      'Dielectric constant of polystyrene ($\\kappa$)': '3.0',
    },
    formula: 'C_{\\text{air}} = \\frac{\\varepsilon_0 A}{d},\\quad C_{\\text{dielectric}} = \\kappa C_{\\text{air}}',
    steps: [
      'Part (a): Air-filled capacitor capacitance:',
      '$$C_{\\text{air}} = \\frac{(8.85 \\times 10^{-12}\\text{ F/m})(0.01\\text{ m}^2)}{0.015\\text{ m}} = \\frac{8.85 \\times 10^{-14}}{0.015} = 5.9 \\times 10^{-12}\\text{ F} = 5.9\\text{ pF}$$.',
      'Part (b): When filled with polystyrene of dielectric constant $\\kappa = 3.0$:',
      '$$C_{\\text{polystyrene}} = \\kappa \\cdot C_{\\text{air}} = 3.0 \\times 5.9 \\times 10^{-12}\\text{ F} = 1.77 \\times 10^{-11}\\text{ F} \\approx 18\\text{ pF}$$.',
    ],
    result: '(a) C_air = 5.9 pF, (b) C_polystyrene = 18 pF',
    explanation: 'Introducing the dielectric with relative permittivity 3 multiplies the charge-storing capacity by a factor of 3.',
  },
  {
    id: 'ex-22-4',
    title: 'Capacitance of a Mixed Series-Parallel Network',
    problem: 'Calculate the equivalent capacitance of a circuit where two capacitors of capacitances $C$ and $2C$ are connected in parallel, and this combination is subsequently connected in series with a third capacitor of capacitance $3C$.',
    given: {
      'Parallel branch capacitors': 'C and 2C',
      'Series capacitor': '3C',
    },
    formula: 'C_p = C_1 + C_2,\\quad \\frac{1}{C_{\\text{total}}} = \\frac{1}{C_p} + \\frac{1}{C_3}',
    steps: [
      'Step 1: Simplify the parallel branch. For capacitors in parallel, capacitances add directly:',
      '$$C_p = C + 2C = 3C$$.',
      'Step 2: Combine the equivalent parallel branch ($C_p = 3C$) in series with the third capacitor ($C_3 = 3C$):',
      '$$\\frac{1}{C_{\\text{total}}} = \\frac{1}{C_p} + \\frac{1}{C_3} = \\frac{1}{3C} + \\frac{1}{3C} = \\frac{2}{3C}$$.',
      'Invert to find total capacitance:',
      '$$C_{\\text{total}} = \\frac{3C}{2} = 1.5 C$$.',
    ],
    result: 'C_total = 1.5 C',
    explanation: 'Systematic stepwise reduction from innermost parallel loops to outer series connections gives the overall equivalent capacitance.',
  },
  {
    id: 'ex-22-5',
    title: 'Energy Stored in a Charged Electrolytic Capacitor',
    problem: 'Calculate the electrostatic energy stored in a $5000\\ \\mu\\text{F}$ capacitor that is charged to a potential difference of $25\\text{ V}$.',
    given: {
      'Capacitance ($C$)': '5000 μF = 5.0 × 10^-3 F',
      'Potential difference ($V$)': '25 V',
    },
    formula: 'W = \\frac{1}{2} C V^2',
    steps: [
      'Convert microfarads to farads: $C = 5000 \\times 10^{-6}\\text{ F} = 5.0 \\times 10^{-3}\\text{ F}$.',
      'Use the stored energy formula in terms of capacitance and voltage: $W = \\frac{1}{2} C V^2$.',
      'Substitute the values:',
      '$$W = \\frac{1}{2} \\times (5.0 \\times 10^{-3}\\text{ F}) \\times (25\\text{ V})^2$$.',
      'Calculate the square of potential: $25^2 = 625\\text{ V}^2$.',
      '$$W = 0.5 \\times 5.0 \\times 10^{-3} \\times 625 = 1.5625\\text{ J} \\approx 1.6\\text{ J}$$.',
    ],
    result: 'W = 1.56 J ≈ 1.6 J',
    explanation: 'Over 1.5 Joules of potential energy is stored in the electrostatic field, sufficient to produce a powerful camera flash.',
  },
];

export const PHYSICS_CHAPTER22_MCQS: PhysicsMCQ[] = [
  {
    id: 'mcq-22-1',
    questionNumber: 1,
    question: 'What is the charge stored on a $220\\ \\mu\\text{F}$ capacitor with a $6\\text{ V}$ potential difference across it?',
    choices: [
      '36.6 mC',
      '1.32 mC',
      '2.70 mC',
      '3.96 mC',
    ],
    correctIndex: 1, // Option B: 1.32 mC
    explanation: 'Using $Q = C V$: $Q = (220 \\times 10^{-6}\\text{ F}) \\times 6\\text{ V} = 1.32 \\times 10^{-3}\\text{ C} = 1.32\\text{ mC}$. Hence, option B is correct.',
  },
  {
    id: 'mcq-22-2',
    questionNumber: 2,
    question: 'Two capacitors, P and Q, are both charged by the same $12\\text{ V}$ battery. The capacitance of P is $4200\\ \\mu\\text{F}$, and the capacitance of Q is $420\\ \\mu\\text{F}$. What are the ratios of energy stored ($W_P / W_Q$) and charge stored ($Q_P / Q_Q$)?',
    choices: [
      'Energy ratio = 1 : 10, Charge ratio = 1 : 10',
      'Energy ratio = 10 : 1, Charge ratio = 10 : 1',
      'Energy ratio = 100 : 1, Charge ratio = 10 : 1',
      'Energy ratio = 10 : 1, Charge ratio = 1 : 1',
    ],
    correctIndex: 1, // Option B: 10:1 and 10:1
    explanation: 'Since both capacitors are connected across the same voltage $V = 12\\text{ V}$: Charge ratio $Q_P / Q_Q = (C_P V) / (C_Q V) = C_P / C_Q = 4200 / 420 = 10 : 1$. Energy ratio $W_P / W_Q = (\\frac{1}{2} C_P V^2) / (\\frac{1}{2} C_Q V^2) = C_P / C_Q = 10 : 1$. Both ratios are 10 : 1.',
  },
  {
    id: 'mcq-22-3',
    questionNumber: 3,
    question: 'A capacitor shows a charge of $24\\ \\mu\\text{C}$ when charged to a potential difference of $12\\text{ V}$. Which row gives the correct values for its capacitance and the energy stored at $12\\text{ V}$?',
    choices: [
      'Capacitance = 0.5 μF, Energy stored = 144 μJ',
      'Capacitance = 2.0 μF, Energy stored = 144 μJ',
      'Capacitance = 2.0 μF, Energy stored = 288 μJ',
      'Capacitance = 4.0 μF, Energy stored = 288 μJ',
    ],
    correctIndex: 1, // Option B: C = 2.0 μF, W = 144 μJ
    explanation: 'Capacitance $C = Q / V = (24\\ \\mu\\text{C}) / (12\\text{ V}) = 2.0\\ \\mu\\text{F}$. Energy stored $W = \\frac{1}{2} Q V = \\frac{1}{2} (24\\ \\mu\\text{C})(12\\text{ V}) = 144\\ \\mu\\text{J}$.',
  },
];

export const PHYSICS_CHAPTER22_EXERCISES_WRITTEN: PhysicsWrittenQuestion[] = [
  {
    id: 'q-22-4',
    questionNumber: 4,
    category: 'Conceptual',
    title: 'Capacitance Definition and Characteristic Graph Interpretation',
    prompt: 'The potential difference across a test capacitor was measured as it was progressively charged from a DC source, producing a linear voltage versus charge characteristic.',
    subparts: [
      {
        label: '(a)',
        prompt: 'Explain what is meant by the term "capacitance".',
        answer: 'Capacitance is the property of a conducting system that quantifies its ability to store separated electric charge per unit potential difference established between its plates: $C = Q / V$. In SI units, one farad corresponds to storing one coulomb of charge when energized by a potential difference of one volt.',
      },
      {
        label: '(b)',
        prompt: 'If the graph shows a potential difference of 5.0 V when storing 25 μC, calculate the capacitance of the capacitor.',
        answer: 'From the recorded point on the linear characteristic: $C = \\frac{Q}{V} = \\frac{25 \\times 10^{-6}\\text{ C}}{5.0\\text{ V}} = 5.0 \\times 10^{-6}\\text{ F} = 5.0\\ \\mu\\text{F}$.',
      },
    ],
    answer: 'Complete conceptual definition of capacitance and calculation from graphical experimental data.',
  },
  {
    id: 'q-22-5',
    questionNumber: 5,
    category: 'Numerical',
    title: 'Parallel Capacitor Pair Connected to 12 V Supply',
    prompt: 'Two capacitors of capacitances $C_1 = 4.0\\ \\mu\\text{F}$ and $C_2 = 6.0\\ \\mu\\text{F}$ are connected in parallel across terminals P and Q maintained at a potential difference of $12\\text{ V}$.',
    subparts: [
      {
        label: '(a)',
        prompt: 'Calculate the charge on each capacitor.',
        answer: 'In a parallel combination, both capacitors experience the full applied potential difference $V = 12\\text{ V}$.\n- Charge on $C_1$: $Q_1 = C_1 V = (4.0 \\times 10^{-6}\\text{ F})(12\\text{ V}) = 4.8 \\times 10^{-5}\\text{ C} = 48\\ \\mu\\text{C}$.\n- Charge on $C_2$: $Q_2 = C_2 V = (6.0 \\times 10^{-6}\\text{ F})(12\\text{ V}) = 7.2 \\times 10^{-5}\\text{ C} = 72\\ \\mu\\text{C}$.',
      },
      {
        label: '(b)',
        prompt: 'What single capacitor placed between P and Q would be equivalent to the two shown? Comment on your answer.',
        answer: 'The equivalent capacitance in parallel is: $C_{\\text{eq}} = C_1 + C_2 = 4.0\\ \\mu\\text{F} + 6.0\\ \\mu\\text{F} = 10.0\\ \\mu\\text{F}$.\n**Comment:** Connecting capacitors in parallel increases the effective plate surface area, resulting in an equivalent capacitance strictly greater than each individual component, and the total charge stored is the sum $Q_{\\text{total}} = 48 + 72 = 120\\ \\mu\\text{C}$.',
      },
    ],
    answer: 'Complete evaluation of parallel capacitor branch voltages, individual plate charges, and equivalent capacitance.',
  },
  {
    id: 'q-22-6',
    questionNumber: 6,
    category: 'Numerical',
    title: 'Series Capacitor Pair Connected to 12 V Supply',
    prompt: 'Two capacitors of capacitances $C_1 = 3.0\\ \\mu\\text{F}$ and $C_2 = 6.0\\ \\mu\\text{F}$ are connected in series across terminals P and Q maintained at a potential difference of $12\\text{ V}$.',
    subparts: [
      {
        label: '(a)',
        prompt: 'What is the potential difference across each capacitor? Explain your answer.',
        answer: 'In series, both capacitors accumulate the exact same charge $Q$ due to charge conservation.\n1. Equivalent capacitance: $\\frac{1}{C_{\\text{eq}}} = \\frac{1}{3.0} + \\frac{1}{6.0} = \\frac{3}{6.0} = \\frac{1}{2.0} \\implies C_{\\text{eq}} = 2.0\\ \\mu\\text{F}$.\n2. Common charge: $Q = C_{\\text{eq}} V = (2.0 \\times 10^{-6}\\text{ F})(12\\text{ V}) = 24\\ \\mu\\text{C}$.\n3. Potential difference across $C_1$: $V_1 = \\frac{Q}{C_1} = \\frac{24\\ \\mu\\text{C}}{3.0\\ \\mu\\text{F}} = 8.0\\text{ V}$.\n4. Potential difference across $C_2$: $V_2 = \\frac{Q}{C_2} = \\frac{24\\ \\mu\\text{C}}{6.0\\ \\mu\\text{F}} = 4.0\\text{ V}$.\n**Check:** $V_1 + V_2 = 8.0\\text{ V} + 4.0\\text{ V} = 12.0\\text{ V}$, confirming Kirchhoff\'s voltage law.',
      },
      {
        label: '(b)',
        prompt: 'What single capacitor placed between P and Q would be equivalent to the two shown? Comment on your answer.',
        answer: 'The equivalent single capacitor is $C_{\\text{eq}} = 2.0\\ \\mu\\text{F}$.\n**Comment:** Connecting capacitors in series effectively increases the dielectric separation between terminal plates, making the combined capacitance lower than even the smallest component in the chain ($2.0\\ \\mu\\text{F} < 3.0\\ \\mu\\text{F}$).',
      },
    ],
    answer: 'Complete step-by-step determination of series capacitor equivalent capacitance, shared charge, and individual voltage drops.',
  },
  {
    id: 'q-22-7',
    questionNumber: 7,
    category: 'Numerical',
    title: 'Energy Calculation at Multiple Charge Stages and Energy-Charge Graph',
    prompt: 'A capacitor is progressively charged from zero to higher voltages. At a potential difference of 20 V, it stores a charge of 500 μC.',
    subparts: [
      {
        label: '(a)',
        prompt: 'What is the capacitance of the capacitor?',
        answer: '$$C = \\frac{Q}{V} = \\frac{500 \\times 10^{-6}\\text{ C}}{20\\text{ V}} = 25 \\times 10^{-6}\\text{ F} = 25\\ \\mu\\text{F}$$.',
      },
      {
        label: '(b)',
        prompt: 'Calculate the energy stored in the capacitor when it has a charge of 100 μC, 200 μC, and 500 μC.',
        answer: 'Using $W = \\frac{Q^2}{2C}$ where $C = 25\\ \\mu\\text{F}$:\n1. For $Q_1 = 100\\ \\mu\\text{C} = 1.0 \\times 10^{-4}\\text{ C}$:\n$$W_1 = \\frac{(1.0 \\times 10^{-4})^2}{2 \\times 25 \\times 10^{-6}} = \\frac{1.0 \\times 10^{-8}}{5.0 \\times 10^{-5}} = 2.0 \\times 10^{-4}\\text{ J} = 0.20\\text{ mJ}$$.\n2. For $Q_2 = 200\\ \\mu\\text{C} = 2.0 \\times 10^{-4}\\text{ C}$:\n$$W_2 = \\frac{(2.0 \\times 10^{-4})^2}{5.0 \\times 10^{-5}} = \\frac{4.0 \\times 10^{-8}}{5.0 \\times 10^{-5}} = 8.0 \\times 10^{-4}\\text{ J} = 0.80\\text{ mJ}$$.\n3. For $Q_3 = 500\\ \\mu\\text{C} = 5.0 \\times 10^{-4}\\text{ C}$:\n$$W_3 = \\frac{(5.0 \\times 10^{-4})^2}{5.0 \\times 10^{-5}} = \\frac{2.5 \\times 10^{-7}}{5.0 \\times 10^{-5}} = 5.0 \\times 10^{-3}\\text{ J} = 5.0\\text{ mJ}$$.',
      },
      {
        label: '(c)',
        prompt: 'Sketch and explain the relationship between stored energy W and stored charge Q.',
        answer: 'Because $W = \\frac{1}{2C} Q^2$, the graph of stored energy $W$ against charge $Q$ is an upward-opening parabola passing through the origin $(0,0)$. Doubling the stored charge quadruples the stored electrostatic energy ($W \\propto Q^2$).',
      },
    ],
    answer: 'Complete capacitance determination, quadratic stored energy evaluations, and parabolic energy-charge relationship.',
  },
  {
    id: 'q-22-8',
    questionNumber: 8,
    category: 'Numerical',
    title: 'Potential Difference Shift Upon Removing Dielectric Slab',
    prompt: 'A capacitor with a capacitance of $137\\text{ pF}$ is charged until it stores a charge of $2.47\\text{ nC}$, and is then disconnected from the power supply. The dielectric between its plates has a relative permittivity of $\\varepsilon_r = 3.1$. The dielectric is now gently removed so that vacuum separates the plates, while all other dimensions remain unchanged. Calculate the change in potential difference across the capacitor.',
    answer: `1. **Initial Condition (with dielectric):**
- Initial capacitance: $C_1 = 137\\text{ pF} = 1.37 \\times 10^{-10}\\text{ F}$.
- Stored charge: $Q = 2.47\\text{ nC} = 2.47 \\times 10^{-9}\\text{ C}$.
- Initial potential difference across plates:
$$V_1 = \\frac{Q}{C_1} = \\frac{2.47 \\times 10^{-9}\\text{ C}}{1.37 \\times 10^{-10}\\text{ F}} = 18.03\\text{ V}$$

2. **Final Condition (dielectric removed, vacuum):**
Because the capacitor was disconnected from the supply prior to removal, **charge $Q$ is strictly conserved** ($Q = 2.47\\text{ nC}$).
Removing the dielectric reduces capacitance by the factor $\\varepsilon_r = 3.1$:
$$C_2 = \\frac{C_1}{\\varepsilon_r} = \\frac{137\\text{ pF}}{3.1} = 44.19\\text{ pF} = 4.419 \\times 10^{-11}\\text{ F}$$
The new potential difference across the plates is:
$$V_2 = \\frac{Q}{C_2} = \\varepsilon_r V_1 = 3.1 \\times 18.03\\text{ V} = 55.89\\text{ V}$$

3. **Change in Potential Difference:**
$$\\Delta V = V_2 - V_1 = 55.89\\text{ V} - 18.03\\text{ V} = +37.86\\text{ V} \\approx +37.9\\text{ V}$$

**Physical Note:** The potential difference increases by $+37.9\\text{ V}$ because external mechanical work was performed against electrostatic attraction to pull the dielectric slab out from between the oppositely charged plates.`,
  },
  {
    id: 'q-22-9',
    questionNumber: 9,
    category: 'Numerical',
    title: 'Energy Stored from 12 V Supply',
    prompt: 'An $8.0\\ \\mu\\text{F}$ capacitor is fully charged from a $12\\text{ V}$ direct current supply. Calculate the electrostatic energy stored by the capacitor in millijoules.',
    answer: `1. **Given Data:**
- Capacitance: $C = 8.0\\ \\mu\\text{F} = 8.0 \\times 10^{-6}\\text{ F}$
- Supply voltage: $V = 12\\text{ V}$

2. **Formula:**
$$W = \\frac{1}{2} C V^2$$

3. **Calculation:**
$$W = \\frac{1}{2} \\times (8.0 \\times 10^{-6}\\text{ F}) \\times (12\\text{ V})^2$$
$$W = 0.5 \\times 8.0 \\times 10^{-6} \\times 144 = 5.76 \\times 10^{-4}\\text{ J}$$

4. **Conversion to Millijoules:**
$$W = 5.76 \\times 10^{-4}\\text{ J} = 0.576\\text{ mJ} \\approx 0.58\\text{ mJ}$$

**Result:** The stored electrostatic energy is $5.76 \\times 10^{-4}\\text{ J}$ ($0.58\\text{ mJ}$).`,
  },
];

export const PHYSICS_CHAPTER22_REVISION_CONCEPTS: PhysicsRevisionConcept[] = [
  {
    id: 'rev-22-1',
    title: 'Capacitance and Parallel Plate Geometry',
    summary: 'Charge stored per volt of potential difference, purely determined by geometry and medium.',
    formulae: ['C = \\frac{Q}{V}', 'C_0 = \\frac{\\varepsilon_0 A}{d}', 'C = \\frac{\\varepsilon_r \\varepsilon_0 A}{d}'],
  },
  {
    id: 'rev-22-2',
    title: 'Dielectric Polarization and Permittivity',
    summary: 'Bound surface charges create opposing field reducing net voltage and elevating capacitance.',
    formulae: ['E_{\\text{net}} = E_0 - E_{\\text{ind}} = \\frac{E_0}{\\varepsilon_r}', '\\varepsilon_r = \\frac{C}{C_0} = \\frac{V_0}{V}'],
  },
  {
    id: 'rev-22-3',
    title: 'Combinations of Capacitors',
    summary: 'Parallel connections add capacitances directly; series connections sum reciprocal capacitances.',
    formulae: ['C_p = C_1 + C_2 + \\dots', '\\frac{1}{C_s} = \\frac{1}{C_1} + \\frac{1}{C_2} + \\dots', 'C_s = \\frac{C_1 C_2}{C_1 + C_2}'],
  },
  {
    id: 'rev-22-4',
    title: 'Electrostatic Energy Storage and Loss',
    summary: 'Energy is stored in the electric field; half of supplied battery energy is lost to resistive heat.',
    formulae: ['W = \\frac{1}{2}QV = \\frac{1}{2}CV^2 = \\frac{1}{2}\\frac{Q^2}{C}', 'W_{\\text{battery}} = QV = 2W'],
  },
  {
    id: 'rev-22-5',
    title: 'Electrostatic Energy Density',
    summary: 'Energy localized per unit volume of the electrostatic dielectric field.',
    formulae: ['u = \\frac{1}{2}\\varepsilon_0 E^2', 'u = \\frac{1}{2}\\varepsilon E^2 = \\frac{1}{2}\\varepsilon_r \\varepsilon_0 E^2'],
  },
];

export const PHYSICS_CHAPTER22_PROJECT_WORK = {
  title: 'Investigating Dielectric Constant using a Homemade Parallel-Plate Capacitor',
  description: 'Construct a parallel-plate capacitor using two flat sheets of aluminium foil separated by dielectric sheets (waxed paper, glass, plastic films). Use a digital LCR meter to record capacitance as a function of dielectric material and plate separation $d$. Verify that $C \\propto 1/d$ and deduce the dielectric constant $\\kappa$ for each material.',
};
