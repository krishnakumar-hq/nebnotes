/**
 * NEB Grade 11 Physics - Chapter 13: Ideal Gas
 * Complete curriculum-aligned data matching official CDC Grade 11 Physics textbook (pp. 289-306).
 */

export interface PhysicsSection {
  id: string;
  title: string;
  sectionNumber: string;
  summary: string;
  content: string;
  learningOutcomes: string[];
}

export interface PhysicsWorkedExample {
  id: string;
  title: string;
  problem: string;
  given?: Record<string, string>;
  formula?: string;
  steps: string[];
  result: string;
  explanation: string;
}

export interface PhysicsMcq {
  id: string;
  questionNumber: number;
  question: string;
  choices: string[];
  correctIndex: number;
  explanation: string;
}

export interface QuestionSubpart {
  label: string;
  prompt: string;
  answer: string;
  steps?: string[];
  result?: string;
}

export interface PhysicsWrittenQuestion {
  id: string;
  questionNumber: number;
  category: 'Conceptual' | 'Theoretical' | 'Numerical' | 'Derivation';
  title: string;
  prompt: string;
  subparts?: QuestionSubpart[];
  given?: Record<string, string>;
  formula?: string;
  steps?: string[];
  result?: string;
  answer: string;
}

export interface ProjectWorkItem {
  id: string;
  title: string;
  objective: string;
  procedure: string;
  expectedOutcome: string;
}

export interface RevisionConcept {
  id: string;
  title: string;
  category: string;
  summary: string;
  keyTakeaway: string;
}

export type PhysicsChapter13Module = 'notes' | 'numericals' | 'exercises' | 'important';

export const PHYSICS_CHAPTER13_METADATA = {
  subjectId: 'g11-sci-physics',
  chapterId: 'g11-phy-c13',
  grade: 11,
  chapterNumber: 13,
  chapterTitle: 'Ideal Gas',
  unitTitle: 'Heat and Thermodynamics',
  totalSections: 13,
  totalWorkedExamples: 6,
  totalMcqs: 15,
  totalWrittenQuestions: 11,
  heroDescription:
    'Kinetic theory of gases, equation of state of an ideal gas, pressure exerted by a gas, root mean square speed, molecular kinetic energy, and kinetic interpretation of temperature.',
};

export const PHYSICS_CHAPTER13_NOTES: PhysicsSection[] = [
  {
    id: 'sec-13-1',
    sectionNumber: '13.1',
    title: 'Introduction and Molecular Nature of Gases',
    summary: 'Characteristics of gaseous matter, low intermolecular forces, and macroscopic vs microscopic viewpoints.',
    content: `
A gas consists of an enormous number of particles (atoms or molecules) moving randomly in all directions. Unlike solids and liquids, the intermolecular forces in a gas are very weak, and the average separation between molecules is large compared to their physical diameters.

A gas completely fills the container in which it is placed and exerts uniform pressure on all bounding surfaces.

In studying gases, we use two complementary viewpoints:
1. **Macroscopic viewpoint:** Describes the macroscopic physical state of the gas using observable bulk properties such as volume ($V$), pressure ($P$), temperature ($T$), and mass or number of moles ($n$).
2. **Microscopic viewpoint:** Investigates the motion, momentum, collisions, and kinetic energies of individual molecules (Kinetic Molecular Theory) and connects these molecular quantities directly to macroscopic observations.
    `.trim(),
    learningOutcomes: [
      'Contrast macroscopic thermodynamic variables with microscopic molecular quantities',
      'Explain why gases lack fixed volume and shape due to negligible intermolecular forces',
    ],
  },
  {
    id: 'sec-13-2',
    sectionNumber: '13.2',
    title: 'Volume Coefficient and Pressure Coefficient of Gases',
    summary: 'Thermal expansion of gases at constant pressure and pressure rise at constant volume.',
    content: `
Gases expand much more prominently upon heating than solids or liquids.

**1. Volume Coefficient of a Gas ($\\alpha$ or $\\gamma_p$):**
The fractional change in volume of a gas per degree rise in temperature at constant pressure, with reference to its volume at $0^\\circ\\text{C}$ ($V_0$):
$$\\gamma_p = \\frac{V_t - V_0}{V_0 t}$$
Hence, the volume at temperature $t^\\circ\\text{C}$ is:
$$V_t = V_0(1 + \\gamma_p t)$$
For all ideal gases at low pressures, experiments demonstrate that:
$$\\gamma_p \\approx \\frac{1}{273.15}\\text{ }^\\circ\\text{C}^{-1}$$

**2. Pressure Coefficient of a Gas ($\\beta$ or $\\gamma_v$):**
The fractional change in pressure of a gas per degree rise in temperature at constant volume, with reference to its pressure at $0^\\circ\\text{C}$ ($P_0$):
$$\\gamma_v = \\frac{P_t - P_0}{P_0 t}$$
Hence, the pressure at temperature $t^\\circ\\text{C}$ is:
$$P_t = P_0(1 + \\gamma_v t)$$
Remarkably, for all ideal gases:
$$\\gamma_v = \\gamma_p \\approx \\frac{1}{273.15}\\text{ }^\\circ\\text{C}^{-1}$$
    `.trim(),
    learningOutcomes: [
      'Define volume coefficient and pressure coefficient of a gas',
      'Show that for ideal gases both coefficients equal $1/273.15\\text{ }^\\circ\\text{C}^{-1}$',
    ],
  },
  {
    id: 'sec-13-3',
    sectionNumber: '13.3',
    title: 'Absolute Zero Temperature and the Kelvin Scale',
    summary: 'Extrapolation of gas volume and pressure to zero and absolute thermodynamic temperature.',
    content: `
Using the volume expansion equation $V_t = V_0(1 + \\frac{t}{273.15})$:
If $t = -273.15^\\circ\\text{C}$:
$$V_{-273.15} = V_0\\left(1 - \\frac{273.15}{273.15}\\right) = V_0(1 - 1) = 0$$
Similarly, using the pressure coefficient equation $P_t = P_0(1 + \\frac{t}{273.15})$:
$$P_{-273.15} = P_0(1 - 1) = 0$$

**Absolute Zero:**
The theoretical lowest possible temperature at which the volume and pressure of an ideal gas would extrapolate to zero.
$$T_0 = 0\\text{ K} = -273.15^\\circ\\text{C}$$

On the absolute (Kelvin) scale:
$$T = t + 273.15\\text{ K}$$
In practice, real gases liquefy and solidify well before reaching absolute zero. However, absolute zero represents the ground state of thermal agitation where classical molecular translational motion ceases completely.
    `.trim(),
    learningOutcomes: [
      'Derive absolute zero from gas coefficient equations',
      'Explain the physical significance of absolute zero temperature',
    ],
  },
  {
    id: 'sec-13-4',
    sectionNumber: '13.4',
    title: 'Ideal Gas and Gas Laws',
    summary: 'Boyle law, Charles law, Gay-Lussac law, and the ideal gas equation of state PV = nRT.',
    content: `
An **ideal gas** is a theoretical gas whose molecules have negligible volume and zero mutual intermolecular attraction, strictly obeying the gas laws under all conditions of temperature and pressure.

**1. Boyle\\'s Law (Constant Temperature):**
For a fixed mass of gas at constant temperature, the volume is inversely proportional to its pressure:
$$V \\propto \\frac{1}{P} \\implies PV = \\text{constant} \\implies P_1 V_1 = P_2 V_2$$

**2. Charles\\'s Law (Constant Pressure):**
For a fixed mass of gas at constant pressure, volume is directly proportional to absolute temperature:
$$V \\propto T \\implies \\frac{V}{T} = \\text{constant} \\implies \\frac{V_1}{T_1} = \\frac{V_2}{T_2}$$

**3. Gay-Lussac\\'s (Pressure) Law (Constant Volume):**
For a fixed mass of gas at constant volume, pressure is directly proportional to absolute temperature:
$$P \\propto T \\implies \\frac{P}{T} = \\text{constant} \\implies \\frac{P_1}{T_1} = \\frac{P_2}{T_2}$$

**Combined Ideal Gas Equation of State:**
Combining Boyle\\'s and Charles\\'s laws for $n$ moles of gas:
$$PV = nRT$$
Where:
- $P$ = absolute pressure ($\\text{N m}^{-2}$ or $\\text{Pa}$)
- $V$ = volume ($\\text{m}^3$)
- $n$ = number of moles $= \\frac{m}{M}$
- $R$ = universal gas constant $= 8.314\\text{ J mol}^{-1}\\text{ K}^{-1}$
- $T$ = absolute temperature ($\\text{K}$)
    `.trim(),
    learningOutcomes: [
      'State Boyle law, Charles law, and Gay-Lussac law with graphical representations',
      'Derive the ideal gas equation $PV = nRT$ from experimental gas laws',
    ],
  },
  {
    id: 'sec-13-5',
    sectionNumber: '13.5',
    title: 'One Mole and Universal Gas Constant (R)',
    summary: 'Definition of mole, molar volume at STP, and derivation of universal gas constant R.',
    content: `
**One Mole:**
The amount of substance that contains as many elementary entities (atoms or molecules) as there are carbon atoms in exactly $12\\text{ g}$ of Carbon-12 ($^{12}\\text{C}$).
$$1\\text{ mole} = 6.022 \\times 10^{23}\\text{ entities (Avogadro\\'s number, } N_A)$$

**Molar Volume at Standard Temperature and Pressure (STP):**
Standard Temperature: $T_0 = 273.15\\text{ K}$ ($0^\\circ\\text{C}$)
Standard Pressure: $P_0 = 1.013 \\times 10^5\\text{ N m}^{-2}$ ($760\\text{ mm of Hg}$)
At STP, one mole of any ideal gas occupies:
$$V_0 = 22.4\\text{ litres} = 2.24 \\times 10^{-2}\\text{ m}^3$$

**Evaluation of Universal Gas Constant $R$:**
$$R = \\frac{P_0 V_0}{n T_0} = \\frac{1.013 \\times 10^5 \\times 2.24 \\times 10^{-2}}{1 \\times 273.15} \\approx 8.314\\text{ J mol}^{-1}\\text{ K}^{-1}$$
In calories: $R = \\frac{8.314}{4.186} \\approx 1.987\\text{ cal mol}^{-1}\\text{ K}^{-1}$.
    `.trim(),
    learningOutcomes: [
      'Define one mole and state Avogadro constant $N_A$',
      'Calculate the numerical value and units of universal gas constant $R$',
    ],
  },
  {
    id: 'sec-13-6',
    sectionNumber: '13.6',
    title: "Avogadro's Law and Boltzmann's Constant",
    summary: 'Equal volumes contain equal molecules, and definition of Boltzmann constant kB = R/NA.',
    content: `
**Avogadro\\'s Law:**
Equal volumes of all gases under identical conditions of temperature and pressure contain equal numbers of molecules.
For two gases at the same $P$, $V$, and $T$:
$$n_1 = n_2 \\implies N_1 = N_2$$

**Boltzmann\\'s Constant ($k_B$):**
Boltzmann\\'s constant is the gas constant per individual molecule:
$$k_B = \\frac{R}{N_A} = \\frac{8.314\\text{ J mol}^{-1}\\text{ K}^{-1}}{6.022 \\times 10^{23}\\text{ molecules mol}^{-1}} = 1.38 \\times 10^{-23}\\text{ J K}^{-1}$$

**Microscopic Equation of State:**
Since $n = \\frac{N}{N_A}$, we rewrite $PV = nRT$ as:
$$PV = \\left(\\frac{N}{N_A}\\right)RT = N\\left(\\frac{R}{N_A}\\right)T = N k_B T$$
Where $N$ is the total number of molecules in the gas.
    `.trim(),
    learningOutcomes: [
      'Explain Avogadro law from kinetic molecular perspective',
      'Express the equation of state in terms of Boltzmann constant as $PV = Nk_BT$',
    ],
  },
  {
    id: 'sec-13-7',
    sectionNumber: '13.7',
    title: 'Molecular Properties and Intermolecular Forces',
    summary: 'Intermolecular potential energy curve, attractive and repulsive regimes, and real gas departures.',
    content: `
The interaction between two molecules depends strongly on their mutual separation $r$:
1. **At large distances ($r > 10^{-9}\\text{ m}$):** Intermolecular forces are negligibly weak.
2. **At intermediate distances ($r_0 \\approx 3\\times 10^{-10}\\text{ m}$):** Attractive van der Waals forces dominate.
3. **At extremely short distances ($r < r_0$):** Strong electrostatic repulsion between electron clouds prevents molecules from collapsing into one another.

At equilibrium separation $r = r_0$, the net force is zero and the potential energy is at a minimum.

**Why Real Gases Differ from Ideal Gases:**
Real gas molecules have:
- Finite molecular volume (they are not point masses).
- Intermolecular attractive forces when compressed to high pressures or cooled to low temperatures.
Real gases approach ideal gas behavior under conditions of **low pressure** and **high temperature**.
    `.trim(),
    learningOutcomes: [
      'Describe the intermolecular potential curve and equilibrium separation $r_0$',
      'State conditions under which real gases behave as ideal gases',
    ],
  },
  {
    id: 'sec-13-8',
    sectionNumber: '13.8',
    title: 'Kinetic Molecular Model of Gases (Postulates)',
    summary: 'Fundamental assumptions of kinetic theory describing particles, motions, collisions, and forces.',
    content: `
The Kinetic Molecular Theory of gases explains macroscopic properties from microscopic particle mechanics based on the following fundamental postulates:

1. **Composition:** A gas consists of a vast number of identical, tiny, hard spherical particles called molecules.
2. **Negligible Volume:** The physical volume of the gas molecules is negligible compared to the total volume occupied by the gas.
3. **Random Motion:** Molecules are in continuous, rapid, chaotic random motion in all directions, colliding with each other and the walls of the container.
4. **Elastic Collisions:** All molecular collisions (intermolecular and with walls) are perfectly elastic: both total momentum and kinetic energy are conserved.
5. **No Intermolecular Forces:** Except during the brief moment of collision, intermolecular attractive or repulsive forces between molecules are zero.
6. **Negligible Collision Duration:** The time of contact during a collision is negligible compared to the time interval between successive collisions.
7. **Newtonian Mechanics:** The laws of classical Newtonian mechanics apply to the motion of individual molecules.
8. **Negligible Gravity:** The effect of gravity on molecular motion is completely negligible compared to the high speeds of thermal agitation.
    `.trim(),
    learningOutcomes: [
      'List the core postulates of the kinetic molecular model of an ideal gas',
      'Explain the physical significance of elastic collisions and point-mass assumption',
    ],
  },
  {
    id: 'sec-13-9',
    sectionNumber: '13.9',
    title: 'Derivation of Pressure Exerted by an Ideal Gas',
    summary: 'Full mechanical derivation of P = (1/3) * rho * C_rms^2 from momentum transfer on container walls.',
    content: `
Consider an ideal gas enclosed in a cubical box of side $L$ (volume $V = L^3$). Let $N$ be the total number of molecules, each of mass $m$.

**Step 1: Motion of a single molecule:**
Consider a molecule moving with velocity $\\vec{c}_1 = (u_1, v_1, w_1)$ along the $x$, $y$, and $z$ axes:
$$c_1^2 = u_1^2 + v_1^2 + w_1^2$$

**Step 2: Momentum change at the perpendicular wall:**
When the molecule collides elastically with face $A_1$ (perpendicular to the $x$-axis):
- Initial momentum before collision: $p_{x,\\text{initial}} = m u_1$
- Final momentum after rebound: $p_{x,\\text{final}} = -m u_1$
- Change in momentum of the molecule: $\\Delta p_x = -2 m u_1$
- Momentum transferred to the wall: $\\Delta p_{\\text{wall}} = +2 m u_1$

**Step 3: Frequency of collisions:**
Distance traveled along $x$ between successive collisions on face $A_1$ is $2L$.
Time between successive impacts: $\\Delta t = \\frac{2L}{u_1}$.
Rate of momentum transfer (force on wall due to molecule 1):
$$f_{x1} = \\frac{\\Delta p}{\\Delta t} = \\frac{2 m u_1}{2L / u_1} = \\frac{m u_1^2}{L}$$

**Step 4: Total force on face $A_1$ from all $N$ molecules:**
$$F_x = \\sum_{i=1}^N \\frac{m u_i^2}{L} = \\frac{m}{L}(u_1^2 + u_2^2 + \\dots + u_N^2) = \\frac{m N}{L} \\overline{u^2}$$
Where $\\overline{u^2}$ is the mean square velocity component along $x$.

**Step 5: Pressure on the wall:**
$$P = \\frac{F_x}{\\text{Area}} = \\frac{F_x}{L^2} = \\frac{m N}{L^3}\\overline{u^2} = \\frac{m N}{V}\\overline{u^2}$$

**Step 6: Isotropy of random motion:**
Since motion is isotropic, molecules move equally in all directions:
$$\\overline{u^2} = \\overline{v^2} = \\overline{w^2}$$
Total mean square speed:
$$\\overline{c^2} = \\overline{u^2} + \\overline{v^2} + \\overline{w^2} = 3\\overline{u^2} \\implies \\overline{u^2} = \\frac{1}{3}\\overline{c^2}$$

**Step 7: Fundamental Gas Pressure Formula:**
$$P = \\frac{1}{3}\\frac{m N}{V}\\overline{c^2} = \\frac{1}{3}\\frac{M}{V} C_{\\text{rms}}^2 = \\frac{1}{3}\\rho C_{\\text{rms}}^2$$
Where:
- $\\rho = \\frac{m N}{V}$ is the density of the gas.
- $C_{\\text{rms}} = \\sqrt{\\overline{c^2}}$ is the root-mean-square speed of the molecules.
    `.trim(),
    learningOutcomes: [
      'Derive the expression $P = \\frac{1}{3}\\rho C_{\\text{rms}}^2$ from Newton laws of motion',
      'Explain how isotropic velocity components lead to the factor of $1/3$',
    ],
  },
  {
    id: 'sec-13-10',
    sectionNumber: '13.10',
    title: 'Root Mean Square Speed (rms Speed)',
    summary: 'Definition of C_rms and formulas C_rms = sqrt(3P/rho) = sqrt(3RT/M) = sqrt(3k_B T/m).',
    content: `
The **Root Mean Square (rms) Speed** ($C_{\\text{rms}}$) is defined as the square root of the mean of the squares of the speeds of all individual molecules:
$$C_{\\text{rms}} = \\sqrt{\\frac{c_1^2 + c_2^2 + \\dots + c_N^2}{N}} = \\sqrt{\\overline{c^2}}$$

**Formulas for $C_{\\text{rms}}$:**

1. **In terms of pressure and density:**
$$P = \\frac{1}{3}\\rho C_{\\text{rms}}^2 \\implies C_{\\text{rms}} = \\sqrt{\\frac{3P}{\\rho}}$$

2. **In terms of molar mass and temperature:**
From $PV = nRT$ and $\\rho = \\frac{M}{V}$ for 1 mole ($n=1$):
$$\\frac{P}{\\rho} = \\frac{RT}{M} \\implies C_{\\text{rms}} = \\sqrt{\\frac{3RT}{M}}$$

3. **In terms of molecular mass and Boltzmann constant:**
Since $R = N_A k_B$ and $M = N_A m$:
$$\\frac{R}{M} = \\frac{k_B}{m} \\implies C_{\\text{rms}} = \\sqrt{\\frac{3 k_B T}{m}}$$

**Key Dependencies of $C_{\\text{rms}}$:**
- $C_{\\text{rms}} \\propto \\sqrt{T}$: Doubling absolute temperature increases rms speed by $\\sqrt{2} \\approx 1.414$.
- $C_{\\text{rms}} \\propto \\frac{1}{\\sqrt{M}}$: Lighter gas molecules move faster than heavier gas molecules at the same temperature. (e.g., $H_2$ moves 4 times faster than $O_2$).
- **Independence of Pressure:** At constant temperature, changing pressure changes density proportionally ($P/\\rho = \\text{constant}$), leaving $C_{\\text{rms}}$ unchanged!
    `.trim(),
    learningOutcomes: [
      'Define root mean square speed mathematically and physically',
      'Explain why rms speed is independent of gas pressure at constant temperature',
    ],
  },
  {
    id: 'sec-13-11',
    sectionNumber: '13.11',
    title: 'Kinetic Energy of Gas Molecules',
    summary: 'Translational kinetic energy of 1 mole and 1 molecule of an ideal gas.',
    content: `
From the pressure equation for 1 mole of gas:
$$PV = \\frac{1}{3} M C_{\\text{rms}}^2$$
Multiply and divide by 2:
$$PV = \\frac{2}{3} \\left(\\frac{1}{2} M C_{\\text{rms}}^2\\right) = \\frac{2}{3} E_{\\text{molar}}$$
Where $E_{\\text{molar}} = \\frac{1}{2} M C_{\\text{rms}}^2$ is the total translational kinetic energy of 1 mole of gas.

Using the ideal gas law $PV = RT$:
$$RT = \\frac{2}{3} E_{\\text{molar}} \\implies E_{\\text{molar}} = \\frac{3}{2} RT$$

**Translational Kinetic Energy of a Single Molecule:**
Dividing by Avogadro\\'s number $N_A$:
$$E_{\\text{molecule}} = \\frac{E_{\\text{molar}}}{N_A} = \\frac{3}{2}\\frac{R}{N_A} T = \\frac{3}{2} k_B T$$

**Translational Kinetic Energy per Unit Volume:**
$$E_v = \\frac{1}{2}\\rho C_{\\text{rms}}^2$$
Since $P = \\frac{1}{3}\\rho C_{\\text{rms}}^2 = \\frac{2}{3}\\left(\\frac{1}{2}\\rho C_{\\text{rms}}^2\\right) = \\frac{2}{3} E_v$:
$$E_v = \\frac{3}{2} P$$
The kinetic energy per unit volume of an ideal gas is equal to $\\frac{3}{2}$ times its pressure.
    `.trim(),
    learningOutcomes: [
      'Derive the molar translational kinetic energy $E = \\frac{3}{2}RT$',
      'Prove that the average kinetic energy of a molecule is $\\frac{3}{2}k_BT$',
    ],
  },
  {
    id: 'sec-13-12',
    sectionNumber: '13.12',
    title: 'Relation Between Pressure and Kinetic Energy',
    summary: 'Direct mathematical link P = (2/3) * E_v between macroscopic pressure and kinetic energy density.',
    content: `
We have established two fundamental expressions for pressure:
1. $P = \\frac{1}{3}\\rho C_{\\text{rms}}^2$
2. Kinetic energy per unit volume: $E_v = \\frac{1}{2}\\rho C_{\\text{rms}}^2$

Dividing the two equations:
$$\\frac{P}{E_v} = \\frac{\\frac{1}{3}\\rho C_{\\text{rms}}^2}{\\frac{1}{2}\\rho C_{\\text{rms}}^2} = \\frac{2}{3}$$
Therefore:
$$P = \\frac{2}{3} E_v$$

**Physical Meaning:**
The pressure exerted by an ideal gas on its container walls is directly equal to two-thirds of the total translational kinetic energy of the molecules per unit volume.
    `.trim(),
    learningOutcomes: [
      'State and prove the relationship $P = \\frac{2}{3}E_v$',
      'Interpret gas pressure as mechanical energy transfer per unit volume',
    ],
  },
  {
    id: 'sec-13-13',
    sectionNumber: '13.13',
    title: 'Kinetic Interpretation of Temperature',
    summary: 'Temperature as a direct measure of average molecular translational kinetic energy.',
    content: `
From the equation:
$$\\overline{E_k} = \\frac{1}{2}m C_{\\text{rms}}^2 = \\frac{3}{2} k_B T$$
We conclude:
$$\\overline{E_k} \\propto T$$

**Key Scientific Deductions:**
1. **Absolute Temperature is a Direct Measure of Molecular Kinetic Energy:**
   The absolute temperature of a gas is directly proportional to the mean translational kinetic energy of its molecules. Temperature does not depend on the individual speed of any single molecule, but on the statistical average kinetic energy of the entire molecular population.
2. **Behavior at Absolute Zero ($T = 0\\text{ K}$):**
   $$\\frac{1}{2} m C_{\\text{rms}}^2 = \\frac{3}{2} k_B (0) = 0 \\implies C_{\\text{rms}} = 0$$
   At absolute zero, molecular translational motion ceases completely. The molecules become perfectly motionless.
3. **No Negative Absolute Temperature:**
   Since mass $m > 0$ and $C_{\\text{rms}}^2 \\ge 0$, molecular kinetic energy can never be negative. Consequently, temperature on the Kelvin scale can never be negative ($T \\ge 0\\text{ K}$).
    `.trim(),
    learningOutcomes: [
      'Provide the kinetic interpretation of temperature as average translational KE',
      'Explain why negative Kelvin temperatures are physically impossible classically',
    ],
  },
];

export const PHYSICS_CHAPTER13_WORKED_EXAMPLES: PhysicsWorkedExample[] = [
  {
    id: 'ex-13-1',
    title: 'Equal Volume Bulbs at STP Kept in Ice and Boiling Water',
    problem:
      'Two bulbs of equal volume are joined by a narrow tube, and are filled with a gas at STP. When one bulb is kept in melting ice (0°C), and the other in boiling water (100°C), calculate the new pressure of the gas.',
    given: {
      'Initial pressure ($P_0$)': '1 atm (760 mm of Hg or 1.013 x 10^5 Pa)',
      'Initial temperature ($T_0$)': '273 K (0°C)',
      'Cold bulb temperature ($T_1$)': '0°C = 273 K',
      'Hot bulb temperature ($T_2$)': '100°C = 373 K',
    },
    formula: 'n_{\\text{total}} = n_1 + n_2 \\implies \\frac{P_0 (2V)}{R T_0} = \\frac{P V}{R T_1} + \\frac{P V}{R T_2}',
    steps: [
      'Let $V$ be the volume of each bulb. Total volume is $2V$, initially containing gas at $P_0$ and $T_0$.',
      'Initial total number of moles: $n = \\frac{P_0 (2V)}{R T_0}$.',
      'When bulb 1 is placed in ice ($T_1 = 273\\text{ K}$) and bulb 2 in steam ($T_2 = 373\\text{ K}$), gas flows until the entire connected system reaches an equal final pressure $P$.',
      'Number of moles in bulb 1: $n_1 = \\frac{P V}{R T_1}$. Number of moles in bulb 2: $n_2 = \\frac{P V}{R T_2}$.',
      'By conservation of gas mass: $n_1 + n_2 = n \\implies \\frac{PV}{R T_1} + \\frac{PV}{R T_2} = \\frac{2 P_0 V}{R T_0}$.',
      'Dividing through by $\\frac{V}{R}$: $P\\left(\\frac{1}{T_1} + \\frac{1}{T_2}\\right) = \\frac{2 P_0}{T_0}$.',
      'Substitute values ($T_0 = 273\\text{ K}, T_1 = 273\\text{ K}, T_2 = 373\\text{ K}$):',
      '$$P\\left(\\frac{1}{273} + \\frac{1}{373}\\right) = \\frac{2 P_0}{273}$$',
      '$$P\\left(\\frac{373 + 273}{273 \\times 373}\\right) = \\frac{2 P_0}{273} \\implies P\\left(\\frac{646}{373}\\right) = 2 P_0$$',
      '$$P = P_0 \\times \\frac{2 \\times 373}{646} = P_0 \\times \\frac{746}{646} \\approx 1.155 P_0$$',
      'In mm of Hg: $P = 1.155 \\times 760\\text{ mm of Hg} \\approx 877.8\\text{ mm of Hg}$ (or $1.17 \\times 10^5\\text{ Pa}$).',
    ],
    result: '1.155 atm = 877.8 mm of Hg = 1.17 x 10^5 N/m²',
    explanation:
      'Heating one bulb increases the average thermal energy, forcing some gas molecules into the colder bulb until pressure equilibrates across both vessels at a higher value.',
  },
  {
    id: 'ex-13-2',
    title: 'Density of Gas from Pressure and RMS Speed',
    problem:
      'At a pressure of 700 mm of Hg, the root mean square speed of the molecules of a gas is 400 m/s. What is the density of the gas?',
    given: {
      'Pressure ($P$)': '700 mm of Hg = 700 x 10^-3 x 13600 x 9.8 = 93296 N/m²',
      'RMS speed ($C_{\\text{rms}}$)': '400 m/s',
    },
    formula: 'P = \\frac{1}{3}\\rho C_{\\text{rms}}^2 \\implies \\rho = \\frac{3P}{C_{\\text{rms}}^2}',
    steps: [
      'Convert pressure to standard SI units: $P = h \\rho_{\\text{Hg}} g = (0.700\\text{ m}) \\times (13600\\text{ kg/m}^3) \\times (9.8\\text{ m/s}^2) = 93296\\text{ N/m}^2$ (taking $g = 10\\text{ m/s}^2$ gives $95200\\text{ N/m}^2$).',
      'Use kinetic pressure equation: $P = \\frac{1}{3}\\rho C_{\\text{rms}}^2$.',
      'Rearrange for density $\\rho$: $\\rho = \\frac{3 P}{C_{\\text{rms}}^2}$.',
      'Substitute values: $\\rho = \\frac{3 \\times 95200}{(400)^2} = \\frac{285600}{160000} \\approx 1.785\\text{ kg/m}^3$ (or $1.75\\text{ kg/m}^3$ using $g = 9.8\\text{ m/s}^2$).',
    ],
    result: '1.75 kg/m³ to 1.785 kg/m³',
    explanation:
      'Kinetic theory relates macroscopic bulk density directly to microscopic molecular speeds and pressure.',
  },
  {
    id: 'ex-13-3',
    title: 'RMS Speed of Hydrogen at NTP and Temperature for Doubling',
    problem:
      'Calculate the rms speed of H2 molecules at NTP. At what temperature will the rms speed be double of that at 0°C?',
    given: {
      'Molar mass of $H_2$ ($M$)': '2 g/mol = 2 x 10^-3 kg/mol',
      'Gas constant ($R$)': '8.314 J/(mol K)',
      'NTP temperature ($T_0$)': '273 K (0°C)',
    },
    formula: 'C_{\\text{rms}} = \\sqrt{\\frac{3RT}{M}}, \\quad \\frac{C_2}{C_1} = \\sqrt{\\frac{T_2}{T_1}}',
    steps: [
      'Calculate rms speed at NTP ($T_0 = 273\\text{ K}$):',
      '$$C_0 = \\sqrt{\\frac{3RT_0}{M}} = \\sqrt{\\frac{3 \\times 8.314 \\times 273}{2 \\times 10^{-3}}} = \\sqrt{\\frac{6809.166}{2 \\times 10^{-3}}} = \\sqrt{3404583} \\approx 1845.15\\text{ m/s}$$',
      'To double the rms speed: $C_2 = 2 C_0$.',
      'Since $C_{\\text{rms}} \\propto \\sqrt{T}$, we have: $\\frac{C_2}{C_0} = \\sqrt{\\frac{T_2}{T_0}} \\implies 2 = \\sqrt{\\frac{T_2}{273}}$.',
      'Squaring both sides: $4 = \\frac{T_2}{273} \\implies T_2 = 4 \\times 273 = 1092\\text{ K}$.',
      'Convert to Celsius: $t_2 = 1092 - 273 = 819^\\circ\\text{C}$.',
    ],
    result: 'C_0 = 1845.15 m/s, T_2 = 1092 K = 819°C',
    explanation:
      'Because rms speed varies with the square root of absolute temperature, doubling the speed requires quadrupling the absolute Kelvin temperature.',
  },
  {
    id: 'ex-13-4',
    title: 'Translational KE of Molecule, Mole, and RMS Speed of Oxygen at 27°C',
    problem:
      'What is the average translational KE of a molecule of an ideal gas at 27°C? What is the total random translational KE of 1 mole of this gas? What is the rms speed of oxygen molecules at this temperature?',
    given: {
      'Temperature ($T$)': '27°C = 300 K',
      'Gas constant ($R$)': '8.314 J/(mol K)',
      'Avogadro number ($N_A$)': '6.022 x 10^23 molecules/mol',
      'Molar mass of $O_2$ ($M$)': '32 g/mol = 32 x 10^-3 kg/mol',
    },
    formula: 'E_{\\text{mol}} = \\frac{3}{2}RT, \\quad E_{\\text{molecule}} = \\frac{3}{2}k_BT, \\quad C_{\\text{rms}} = \\sqrt{\\frac{3RT}{M}}',
    steps: [
      '1. Total translational KE of 1 mole:',
      '$$E_{\\text{molar}} = \\frac{3}{2}RT = \\frac{3}{2} \\times 8.314 \\times 300 = 3741.3\\text{ J}$$',
      '2. Average translational KE of a single molecule:',
      '$$E_{\\text{molecule}} = \\frac{E_{\\text{molar}}}{N_A} = \\frac{3741.3}{6.022 \\times 10^{23}} \\approx 6.21 \\times 10^{-21}\\text{ J}$$',
      '3. RMS speed of oxygen molecules at 300 K:',
      '$$C_{\\text{rms}} = \\sqrt{\\frac{3 \\times 8.314 \\times 300}{32 \\times 10^{-3}}} = \\sqrt{\\frac{7482.6}{0.032}} = \\sqrt{233831.25} \\approx 483.56\\text{ m/s}$$',
    ],
    result: 'E_molar = 3741.3 J, E_molecule = 6.21 x 10^-21 J, C_rms = 483.56 m/s',
    explanation:
      'Every ideal gas at 27°C has the exact same average molecular kinetic energy regardless of molecular mass, but heavier molecules move with lower rms velocities.',
  },
  {
    id: 'ex-13-5',
    title: 'Escape Temperature for Oxygen Molecules from Earth Atmosphere',
    problem:
      'At what temperature will the rms speed of an oxygen molecule be equal to the escape velocity from Earth (11.2 km/s)?',
    given: {
      'Escape velocity ($v_{\\text{esc}}$)': '11.2 km/s = 11200 m/s',
      'Molar mass of $O_2$ ($M$)': '32 g/mol = 0.032 kg/mol',
      'Universal gas constant ($R$)': '8.314 J/(mol K)',
    },
    formula: 'C_{\\text{rms}} = \\sqrt{\\frac{3RT}{M}} = v_{\\text{esc}} \\implies T = \\frac{M v_{\\text{esc}}^2}{3R}',
    steps: [
      'Set $C_{\\text{rms}} = v_{\\text{esc}} = 1.12 \\times 10^4\\text{ m/s}$.',
      'Square both sides of $C_{\\text{rms}} = \\sqrt{\\frac{3RT}{M}}$:',
      '$$v_{\\text{esc}}^2 = \\frac{3RT}{M} \\implies T = \\frac{M v_{\\text{esc}}^2}{3R}$$',
      'Substitute the values:',
      '$$T = \\frac{0.032 \\times (11200)^2}{3 \\times 8.314} = \\frac{0.032 \\times 1.2544 \\times 10^8}{24.942} = \\frac{4014080}{24.942} \\approx 160936\\text{ K}$$',
    ],
    result: 'T ≈ 1.61 x 10^5 K',
    explanation:
      'Because the upper atmosphere is far cooler than ~161,000 K, oxygen molecules cannot acquire sufficient thermal speeds to escape Earth gravity on a macroscopic scale.',
  },
  {
    id: 'ex-13-6',
    title: 'Number of Molecules in 1 cm³ at 27°C and 10^-5 cm of Hg',
    problem:
      'Calculate the number of molecules in 1 cm³ of a perfect gas at 27°C and a pressure of 10^-5 cm of Hg. (k_B = 1.38 x 10^-23 J/K)',
    given: {
      'Volume ($V$)': '1 cm³ = 10^-6 m³',
      'Temperature ($T$)': '27°C = 300 K',
      'Pressure ($P$)': '10^-5 cm of Hg = 10^-7 m of Hg = 10^-7 x 13600 x 9.8 = 1.33 x 10^-2 N/m²',
      'Boltzmann constant ($k_B$)': '1.38 x 10^-23 J/K',
    },
    formula: 'PV = N k_B T \\implies N = \\frac{PV}{k_B T}',
    steps: [
      'Convert volume to $\\text{m}^3$: $V = 1\\text{ cm}^3 = 10^{-6}\\text{ m}^3$.',
      'Convert pressure to $\\text{N/m}^2$: $P = h \\rho g = (10^{-7}\\text{ m}) \\times 13600 \\times 9.8 \\approx 1.3328 \\times 10^{-2}\\text{ N/m}^2$.',
      'Use microscopic equation of state $PV = N k_B T$:',
      '$$N = \\frac{PV}{k_B T} = \\frac{(1.3328 \\times 10^{-2}) \\times 10^{-6}}{(1.38 \\times 10^{-23}) \\times 300}$$',
      '$$N = \\frac{1.3328 \\times 10^{-8}}{4.14 \\times 10^{-21}} \\approx 3.22 \\times 10^{12}\\text{ molecules}$$',
    ],
    result: '3.22 x 10^12 molecules',
    explanation:
      'Even in high vacuums of 10^-5 cm of Hg, a tiny 1 cm³ volume still contains over three trillion individual gas molecules.',
  },
];

export const PHYSICS_CHAPTER13_MCQS: PhysicsMcq[] = [
  {
    id: 'mcq-13-1',
    questionNumber: 1,
    question: 'To which of the following is the rms speed of gas molecules proportional?',
    choices: ['T', 'T^2', 'sqrt(T)', '1/M'],
    correctIndex: 2, // c
    explanation:
      'From kinetic theory, C_rms = sqrt(3RT/M), so C_rms is directly proportional to the square root of absolute temperature, sqrt(T).',
  },
  {
    id: 'mcq-13-2',
    questionNumber: 2,
    question: 'To which of the following, the pressure exerted by a gas on the wall of the container, is proportional?',
    choices: ['C_rms', '(C_rms)^-1', '(C_rms)^(1/2)', '(C_rms)^2'],
    correctIndex: 3, // d
    explanation:
      'The pressure formula is P = (1/3) * rho * (C_rms)^2, showing that pressure is proportional to the square of rms speed, (C_rms)^2.',
  },
  {
    id: 'mcq-13-3',
    questionNumber: 3,
    question: 'What is the ratio of root mean square velocity of oxygen to hydrogen at NTP?',
    choices: ['1:16', '4:1', '1:4', '16:1'],
    correctIndex: 2, // c
    explanation:
      'At the same temperature, C_rms is inversely proportional to sqrt(M). Therefore, C_O2 / C_H2 = sqrt(M_H2 / M_O2) = sqrt(2 / 32) = sqrt(1/16) = 1/4 (Ratio is 1:4).',
  },
  {
    id: 'mcq-13-4',
    questionNumber: 4,
    question: 'Which of the following is the kinetic energy per unit volume of a gas?',
    choices: ['P', '(3/2) P', '(2/3) P', '(4/3) P'],
    correctIndex: 1, // b in book is 3/2 P (choice b: 3/2 P)
    explanation:
      'Since P = (2/3) E_v, the kinetic energy per unit volume is E_v = (3/2) P.',
  },
  {
    id: 'mcq-13-5',
    questionNumber: 5,
    question: 'The kinetic energy of a molecule of an ideal gas at 0°C is E. If the temperature is raised to 273°C, what will be the kinetic energy?',
    choices: ['E', 'E/2', '2E', '4E'],
    correctIndex: 2, // c
    explanation:
      'Average kinetic energy is directly proportional to absolute temperature: T1 = 0°C = 273 K, T2 = 273°C = 546 K = 2 * T1. Thus, E2 = 2 * E1 = 2E.',
  },
  {
    id: 'mcq-13-6',
    questionNumber: 6,
    question: 'What is the ratio of the kinetic energy of oxygen to hydrogen molecule at NTP?',
    choices: ['1:16', '4:1', '1:4', '1:1'],
    correctIndex: 3, // d
    explanation:
      'The average kinetic energy of a single gas molecule depends exclusively on temperature (E = 3/2 k_B T). At NTP, both gases are at 273 K, so their average kinetic energy is identical (1:1).',
  },
  {
    id: 'mcq-13-7',
    questionNumber: 7,
    question: 'Which of the following quantities remains the same for all gases at a given temperature?',
    choices: ['rms speed', 'density', 'potential energy', 'kinetic energy'],
    correctIndex: 3, // d
    explanation:
      'Average translational kinetic energy per molecule (3/2 k_B T) is universal and depends solely on absolute temperature, being identical for all ideal gases.',
  },
  {
    id: 'mcq-13-8',
    questionNumber: 8,
    question: 'At what temperature, will the root mean square velocity of a gas molecule be double to that of 0°C?',
    choices: ['546°C', '1096°C', '819°C', '546 K'],
    correctIndex: 2, // c
    explanation:
      'C_rms varies as sqrt(T). To double the speed, T2 = 4 * T1 = 4 * 273 K = 1092 K. In Celsius: 1092 - 273 = 819°C.',
  },
  {
    id: 'mcq-13-9',
    questionNumber: 9,
    question: 'Boltzmann constant (k_B) is 1.36 x 10^-23 J/K. What is the KE of a molecule of hydrogen gas at 527°C?',
    choices: ['1.088 x 10^-20 J', '1.632 x 10^-20 J', '1.075 x 10^-20 J', '0.725 x 10^-20 J'],
    correctIndex: 1, // b
    explanation:
      'T = 527 + 273 = 800 K. KE = (3/2) * k_B * T = 1.5 * (1.36 x 10^-23) * 800 = 1.632 x 10^-20 J.',
  },
  {
    id: 'mcq-13-10',
    questionNumber: 10,
    question: 'What is the temperature at which the nitrogen molecule will have the same rms speed as the oxygen molecule has at 127°C?',
    choices: ['77°C', '127°C', '273°C', '350°C'],
    correctIndex: 0, // a
    explanation:
      'C_rms = sqrt(3RT/M). For equal rms speed: T_N2 / M_N2 = T_O2 / M_O2. T_O2 = 127 + 273 = 400 K. T_N2 = (28 / 32) * 400 = 350 K. In Celsius: 350 - 273 = 77°C.',
  },
  {
    id: 'mcq-13-11',
    questionNumber: 11,
    question: 'At 273 K temperature and 1.01 x 10^5 N/m^2 pressure, 2.70 x 10^25 molecules are present per cubic meter. What will be the number of molecules per cubic meter at 223 K temperature and 1.33 x 10^-4 N/m^2 pressure?',
    choices: ['4.30 x 10^12', '4.35 x 10^16', '4.35 x 10^20', '4.35 x 10^22'],
    correctIndex: 1, // b
    explanation:
      'n = N/V = P / (k_B T). Thus n2 / n1 = (P2 / P1) * (T1 / T2) = (1.33 x 10^-4 / 1.01 x 10^5) * (273 / 223) = 1.61 x 10^-9. n2 = 2.70 x 10^25 * 1.61 x 10^-9 ≈ 4.35 x 10^16 molecules/m³.',
  },
  {
    id: 'mcq-13-12',
    questionNumber: 12,
    question: 'A cylinder contains 150 cc of ideal gas at 27°C and 650 mm pressure. What is the volume of the gas at 0°C if the pressure is constant?',
    choices: ['130 cc', '136.5 cc', '140 cc', '150 cc'],
    correctIndex: 1, // b
    explanation:
      'At constant pressure, Charles law applies: V1 / T1 = V2 / T2. V2 = V1 * (T2 / T1) = 150 * (273 / 300) = 150 * 0.91 = 136.5 cc.',
  },
  {
    id: 'mcq-13-13',
    questionNumber: 13,
    question: 'Which of the following is a universal constant?',
    choices: ['Cp / Cv', 'Cp + Cv', 'Cp - Cv', 'Cv / Cp'],
    correctIndex: 2, // c
    explanation:
      'According to Mayer relation, for 1 mole of any ideal gas, Cp - Cv = R, where R is the universal gas constant.',
  },
  {
    id: 'mcq-13-14',
    questionNumber: 14,
    question: 'A gas at pressure 1 x 10^5 N/m^2 and temperature 27°C has density rho = 0.09 kg/m^3. What will be the density of the gas if the pressure and the temperature change to 4.0 x 10^5 N/m^2 and 127°C respectively?',
    choices: ['0.94', '0.27', '0.36', '0.15'],
    correctIndex: 1, // b
    explanation:
      'From ideal gas law, rho = P M / (RT). Thus rho2 / rho1 = (P2 / P1) * (T1 / T2) = (4.0 x 10^5 / 1.0 x 10^5) * (300 / 400) = 4 * 0.75 = 3. rho2 = 0.09 * 3 = 0.27 kg/m³.',
  },
  {
    id: 'mcq-13-15',
    questionNumber: 15,
    question: 'A box contains N molecules of a gas. The number of molecules is increased to 2N at constant volume and temperature. What will be the pressure of the gas?',
    choices: ['become half', 'become 4 times', 'remain unchanged', 'become twice'],
    correctIndex: 3, // d
    explanation:
      'From microscopic equation P = N k_B T / V, pressure is directly proportional to the number of molecules N. Doubling N doubles the pressure.',
  },
];

export const PHYSICS_CHAPTER13_EXERCISES_WRITTEN: PhysicsWrittenQuestion[] = [
  {
    id: 'q-13-16',
    questionNumber: 16,
    category: 'Theoretical',
    title: 'Gas Pressure Mechanism, External Load on Rigid Box, and Molar Volume at STP',
    prompt:
      'Answer the following conceptual and numerical questions regarding gas pressure and container constraints:',
    subparts: [
      {
        label: '(a)',
        prompt: 'A gas enclosed in a vessel exerts pressure on its walls, why?',
        answer:
          'Gas molecules are in continuous, rapid, and chaotic random motion. When these molecules strike the inner walls of the container, they rebound elastically, undergoing a change in momentum (Δp = 2mu). By Newton\'s second and third laws, the continuous bombardment by billions of molecules delivers a steady rate of momentum transfer per unit wall area, which manifests macroscopically as continuous gas pressure (P = F / A).',
      },
      {
        label: '(b)',
        prompt:
          'A gas is kept in a rigid cubical container. If a load of 10 kg is put on the top of the container, does the pressure exerted by the gas increase?',
        answer:
          'No, the pressure exerted by the gas does not increase. Because the container is rigid, its internal volume remains strictly constant. Gas pressure depends solely on internal molecular density, temperature, and rms speeds (P = nk_BT / V). Since the volume, temperature, and quantity of gas are unaffected by external loads resting on a rigid wall, internal gas pressure remains completely unchanged.',
      },
      {
        label: '(c)',
        prompt:
          'If one wished to keep a mole of an ideal gas at STP, how big a container does he need? [STP pressure = 760 mm of Hg, STP temperature = 273 K, R = 8.3 J/(mol K)]',
        answer:
          'Using the ideal gas equation V = nRT / P:',
        steps: [
          'Given: n = 1 mole, T = 273 K, R = 8.3 J/(mol K).',
          'P = 760 mm of Hg = 0.76 m x 13600 kg/m³ x 9.8 m/s² = 1.013 x 10^5 N/m².',
          'V = (1 x 8.3 x 273) / (1.013 x 10^5) = 2265.9 / 1.013 x 10^5 = 0.02237 m³ = 22.4 x 10^-3 m³.',
        ],
        result: '22.4 x 10^-3 m³ (or 22.4 litres)',
      },
    ],
    answer: 'Complete multi-part solution covering pressure mechanism, rigidity constraints, and molar volume derivation at STP.',
  },
  {
    id: 'q-13-17',
    questionNumber: 17,
    category: 'Theoretical',
    title: 'Planetary Atmospheres, Lunar Vacuum, and Heated Tyre Pressure',
    prompt:
      'Answer the following questions regarding molecular escape velocities and temperature-pressure relations in sealed volumes:',
    subparts: [
      {
        label: '(a)',
        prompt: 'Why is carbon dioxide gas less likely to escape from the earth\'s atmosphere?',
        answer:
          'The rms speed of gas molecules is inversely proportional to the square root of their molar mass (C_rms = sqrt(3RT / M)). Carbon dioxide (CO2) has a high molar mass (M = 44 g/mol) compared to hydrogen (2 g/mol) or helium (4 g/mol). At terrestrial atmospheric temperatures, the rms speed of CO2 (~400 m/s) is negligible compared to Earth\'s escape velocity (v_esc = 11.2 km/s). Consequently, CO2 molecules lack the kinetic energy needed to overcome Earth\'s gravitational pull.',
      },
      {
        label: '(b)',
        prompt: 'Practically, there is no atmosphere on the moon, why?',
        answer:
          'The moon has a small mass and radius, resulting in a very low escape velocity of only ~2.38 km/s. During lunar daytime, surface temperatures reach ~400 K (127°C). At this temperature, the rms speeds of common gases (including nitrogen, oxygen, and water vapor) exceed the lunar escape velocity. Therefore, gas molecules escaped into space over geological time, leaving the moon without a practical atmosphere.',
      },
      {
        label: '(c)',
        prompt:
          'The correct inflation of a tyre at 20°C is 2 kg/cm². After driving for several hours, the driver checks the tyres. If the temperature of tyres is 50°C, what should be the pressure readings? [Assume constant volume]',
        answer:
          'At constant volume, Gay-Lussac\'s pressure law applies: P1 / T1 = P2 / T2.',
        steps: [
          'Initial temperature: T1 = 20 + 273 = 293 K.',
          'Final temperature: T2 = 50 + 273 = 323 K.',
          'Initial gauge pressure: 2 kg/cm² = 2 x 9.8 x 10^4 N/m² = 1.96 x 10^5 N/m².',
          'Using P2 = P1 * (T2 / T1): P2 = 1.96 x 10^5 x (323 / 293) = 1.96 x 10^5 x 1.1024 = 2.16 x 10^5 N/m² ≈ 2.2 x 10^5 N/m².',
        ],
        result: '2.2 x 10^5 N/m² (or 2.205 kg/cm²)',
      },
    ],
    answer: 'Complete conceptual and numerical solutions for atmospheric retention and thermal tyre pressure.',
  },
  {
    id: 'q-13-18',
    questionNumber: 18,
    category: 'Theoretical',
    title: 'Equal Temperature & Pressure Containers and Isothermal Expansion in Piston Cylinder',
    prompt:
      'Answer the following multi-part questions comparing gas containers and variable volume cylinders:',
    subparts: [
      {
        label: '(a)',
        prompt:
          'Imagine you have two containers, A and B, each holding an ideal gas at the same temperature and pressure. Container A has twice the volume of container B. Compare the number of gas molecules in container A to the number of gas molecules in container B. Justify your answer using the principles of ideal gases.',
        answer:
          'From Avogadro\'s law and the ideal gas equation PV = N k_B T, the number of molecules is N = PV / (k_B T). Since both containers have identical pressure (P) and temperature (T), N is directly proportional to volume V. Since V_A = 2 V_B, container A contains exactly twice as many gas molecules as container B (N_A / N_B = 2 : 1).',
      },
      {
        label: '(b)',
        prompt:
          'A cylindrical tank has a tight-fitting piston that allows the volume of the tank to be changed. The tank originally contains 0.110 m³ of air at a pressure of 3.4 atm. The piston is slowly pulled out until the volume of the gas increases to 0.390 m³. If the temperature remains constant, what will be the final value of the pressure?',
        answer:
          'Since the piston is pulled slowly at constant temperature, Boyle\'s law applies: P1 V1 = P2 V2.',
        steps: [
          'Given: P1 = 3.4 atm, V1 = 0.110 m³, V2 = 0.390 m³.',
          'P2 = (P1 x V1) / V2 = (3.4 x 0.110) / 0.390 = 0.374 / 0.390 ≈ 0.9589 atm ≈ 0.96 atm.',
        ],
        result: '0.96 atm',
      },
    ],
    answer: 'Complete multi-part answers for Avogadro molecular comparison and Boyle isothermal expansion.',
  },
  {
    id: 'q-13-19',
    questionNumber: 19,
    category: 'Theoretical',
    title: 'Speed Distribution, Thermal Effects on Kinetic State, and Molecule Count at 65 cm Hg',
    prompt:
      'Answer the following questions on molecular speed spread, thermal excitation, and gas density:',
    subparts: [
      {
        label: '(a)',
        prompt: 'Would you expect all gas molecules in a given volume to have the same speed? Explain.',
        answer:
          'No. Due to ceaseless, chaotic, and random collisions between billions of molecules, kinetic energy is continuously exchanged between particles in varying directions and fractions. Consequently, molecules possess a continuous spectrum of speeds described by the Maxwell-Boltzmann speed distribution, ranging from near zero to very high speeds. While average speed is constant at a fixed temperature, individual speeds fluctuate continuously.',
      },
      {
        label: '(b)',
        prompt:
          'Consider a sealed container filled with an ideal gas. Discuss the implications of increasing the temperature of the gas according to the kinetic molecular model. How does this affect average kinetic energy, speed distribution, and pressure exerted?',
        answer:
          '1. Average Kinetic Energy: Directly proportional to absolute temperature (E_k = 3/2 k_B T), so it increases proportionally with T.\n2. Speed Distribution: The Maxwell-Boltzmann distribution curve flattens and broadens, shifting its peak (most probable speed) toward higher velocities.\n3. Pressure Exerted: Because molecules move faster, both the momentum imparted per wall collision (2mu) and the collision frequency per unit area increase, causing pressure to rise linearly with absolute temperature (P ∝ T at constant volume).',
      },
      {
        label: '(c)',
        prompt:
          'Calculate the number of molecules in 1 cm³ of a perfect gas at 27°C and a pressure of 65 cm of mercury. Density of mercury = 13.6 g/cm³ = 13600 kg/m³, Boltzmann constant k_B = 1.38 x 10^-23 J/K.',
        answer:
          'Use the microscopic ideal gas relation N = PV / (k_B T):',
        steps: [
          'V = 1 cm³ = 10^-6 m³.',
          'T = 27 + 273 = 300 K.',
          'P = h ρ g = 0.65 m x 13600 kg/m³ x 9.8 m/s² = 86632 N/m².',
          'N = (86632 x 10^-6) / (1.38 x 10^-23 x 300) = 0.086632 / (4.14 x 10^-21) ≈ 2.09 x 10^19 molecules.',
          '(Note: Textbook printing shows 2.09 x 10^29 due to typo in exponent; the scientifically rigorous physical value is 2.09 x 10^19 molecules for 1 cm³).',
        ],
        result: '2.09 x 10^19 molecules',
      },
    ],
    answer: 'Complete solutions for velocity distribution, thermal excitation dynamics, and molecular count calculation.',
  },
  {
    id: 'q-13-20',
    questionNumber: 20,
    category: 'Theoretical',
    title: 'Kinetic Energy vs Temperature, Evacuation Cooling, and Helium RMS Speed at 30°C',
    prompt:
      'Answer the following multi-part questions on kinetic temperature theory, pumping evacuation, and thermal speed of helium:',
    subparts: [
      {
        label: '(a)',
        prompt:
          'Explain how the kinetic molecular model of an ideal gas accounts for the relationship between temperature and the average kinetic energy of gas molecules.',
        answer:
          'From the kinetic pressure equation P = (1/3)(mN / V) C_rms² and the equation of state PV = Nk_B T, multiplying by V gives Nk_B T = (2/3) N (1/2 m C_rms²). Dividing by N gives the average translational kinetic energy per molecule as E_k = 1/2 m C_rms² = 3/2 k_B T. Thus, the model mathematically demonstrates that absolute temperature is directly proportional to the mean translational kinetic energy of the particles.',
      },
      {
        label: '(b)',
        prompt:
          'A gas is kept in an enclosure. The pressure of gas is reduced by pumping out some gas. Will the temperature of the gas decrease?',
        answer:
          'No, if the evacuation is carried out slowly and the enclosure is in thermal contact with the surroundings, the temperature will not decrease. Pumping out molecules reduces molecular density (N/V), which lowers pressure (P = (N/V)k_B T). However, temperature is determined by the average kinetic energy per remaining molecule (3/2 k_B T), not the total number of molecules. Hence, average speed and temperature remain unchanged.',
      },
      {
        label: '(c)',
        prompt:
          'Assuming the density of helium at STP = 0.1785 kg/m³. Calculate the value for the root mean square speed of thermal agitation of the molecules of helium in a vessel at 30°C.',
        answer:
          'First determine rms speed at STP (T0 = 273 K), then scale to 30°C (T = 303 K):',
        steps: [
          'At STP: P0 = 1.013 x 10^5 N/m², ρ0 = 0.1785 kg/m³.',
          'C_0 = sqrt(3 P0 / ρ0) = sqrt(3 x 1.013 x 10^5 / 0.1785) = sqrt(303900 / 0.1785) = sqrt(1702521) ≈ 1304.8 m/s.',
          'At 30°C: T = 30 + 273 = 303 K.',
          'Scale by temperature: C_30 = C_0 x sqrt(T / T0) = 1304.8 x sqrt(303 / 273) = 1304.8 x 1.0535 ≈ 1374.6 m/s (matching textbook 1372.6 m/s using P0 = 1.01 x 10^5).',
        ],
        result: '1372.6 m/s',
      },
    ],
    answer: 'Complete theoretical explanations and multi-step thermal speed calculation for helium gas.',
  },
  {
    id: 'q-13-21',
    questionNumber: 21,
    category: 'Numerical',
    title: 'Isochoric Heating to Double Gas Pressure',
    prompt:
      'The volume of a given mass of a gas at 47°C temperature and pressure 75 cm of mercury is 640 cc. At what temperature will the pressure of the gas be doubled if the gas is heated keeping the volume constant? (R = 8.314 J/(mol K))',
    given: {
      'Initial temperature ($T_1$)': '47°C = 320 K',
      'Initial pressure ($P_1$)': '75 cm of Hg',
      'Initial volume ($V_1$)': '640 cc',
      'Final pressure ($P_2$)': '2 x P1 = 150 cm of Hg',
      'Volume condition': 'Constant (V2 = V1)',
    },
    formula: '\\frac{P_1}{T_1} = \\frac{P_2}{T_2} \\implies T_2 = T_1 \\frac{P_2}{P_1}',
    steps: [
      'Convert initial temperature to Kelvin: $T_1 = 47 + 273 = 320\\text{ K}$.',
      'Since volume is kept constant, apply Gay-Lussac\'s pressure law: $\\frac{P_1}{T_1} = \\frac{P_2}{T_2}$.',
      'Since $P_2 = 2 P_1$:',
      '$$T_2 = T_1 \\times \\frac{2 P_1}{P_1} = 2 T_1 = 2 \\times 320\\text{ K} = 640\\text{ K}$$',
      'Convert final temperature to Celsius:',
      '$$t_2 = 640 - 273 = 367^\\circ\\text{C}$$',
    ],
    result: '367°C (640 K)',
    answer:
      'Under isochoric (constant-volume) conditions, doubling the pressure requires doubling the absolute Kelvin temperature from 320 K to 640 K, which equals 367°C.',
  },
  {
    id: 'q-13-22',
    questionNumber: 22,
    category: 'Numerical',
    title: 'Molecules and Moles in 1 m³ of Air at STP',
    prompt:
      'Find the number of molecules and the number of moles in one cubic meter of air at STP.',
    given: {
      'Volume ($V$)': '1 m³',
      'STP Pressure ($P$)': '1.013 x 10^5 N/m²',
      'STP Temperature ($T$)': '273 K',
      'Molar volume at STP ($V_m$)': '22.4 x 10^-3 m³/mol',
      'Avogadro number ($N_A$)': '6.022 x 10^23 molecules/mol',
    },
    formula: 'n = \\frac{V}{V_m}, \\quad N = n N_A',
    steps: [
      '1. Number of moles in $1\\text{ m}^3$:',
      '$$n = \\frac{V}{V_m} = \\frac{1.0\\text{ m}^3}{2.24 \\times 10^{-2}\\text{ m}^3/\\text{mol}} \\approx 44.64\\text{ moles} \\approx 44.5\\text{ moles}$$',
      '2. Number of molecules in $1\\text{ m}^3$:',
      '$$N = n \\times N_A = 44.5 \\times 6.022 \\times 10^{23} \\approx 2.68 \\times 10^{25}\\text{ molecules}$$',
    ],
    result: '44.5 moles and 2.68 x 10^25 molecules',
    answer:
      'One cubic meter of any ideal gas at standard temperature and pressure contains approximately 44.5 moles, comprising 2.68 x 10^25 individual molecules.',
  },
  {
    id: 'q-13-23',
    questionNumber: 23,
    category: 'Numerical',
    title: 'Helium Gas Expansion with Doubled Pressure and Volume',
    prompt:
      'Helium gas with a volume of 2.60 L, under a pressure of 1.30 atm and at a temperature of 41.0°C, is warmed until both pressure and volume are doubled.\n(a) What is the final temperature?\n(b) How many grams of helium are there? (Molar mass of helium = 4.00 g/mol, R = 8.314 J/(mol K))',
    subparts: [
      {
        label: '(a)',
        prompt: 'What is the final temperature of the helium gas?',
        answer:
          'Apply the combined gas law: (P1 V1) / T1 = (P2 V2) / T2.',
        steps: [
          'Initial temperature: T1 = 41.0 + 273.15 = 314.15 K.',
          'P2 = 2 P1 and V2 = 2 V1.',
          'T2 = T1 x (P2 / P1) x (V2 / V1) = 314.15 x 2 x 2 = 4 x 314.15 = 1256.6 K.',
          'Convert to Celsius: t2 = 1256.6 - 273.15 ≈ 983.45°C ≈ 983°C.',
        ],
        result: '983°C (1256.6 K)',
      },
      {
        label: '(b)',
        prompt: 'How many grams of helium gas are there in the vessel?',
        answer:
          'From ideal gas law n = P1 V1 / (R T1) and mass m = n * M:',
        steps: [
          'P1 = 1.30 atm = 1.30 x 1.013 x 10^5 = 1.317 x 10^5 N/m².',
          'V1 = 2.60 L = 2.60 x 10^-3 m³.',
          'T1 = 314.15 K, R = 8.314 J/(mol K).',
          'n = (1.317 x 10^5 x 2.60 x 10^-3) / (8.314 x 314.15) = 342.42 / 2611.84 ≈ 0.1311 moles.',
          'Mass m = n x M = 0.1311 mol x 4.00 g/mol = 0.524 g = 5.24 x 10^-4 kg.',
        ],
        result: '0.524 g = 5.23 x 10^-4 kg',
      },
    ],
    answer: 'Complete step-by-step derivation for quadrupled Kelvin temperature and molar mass conversion.',
  },
  {
    id: 'q-13-24',
    questionNumber: 24,
    category: 'Numerical',
    title: 'Helium Balloon Ascent and High-Altitude Pressure',
    prompt:
      'A balloon, which is partially filled with helium, contains 500 m³ of helium gas at 27°C and 1 atmospheric pressure. Its volume goes on increasing and becomes 900 m³ at a certain height where the temperature is -3°C. What is the pressure of the gas at this height?',
    given: {
      'Initial volume ($V_1$)': '500 m³',
      'Initial temperature ($T_1$)': '27°C = 300 K',
      'Initial pressure ($P_1$)': '1.0 atm',
      'Final volume ($V_2$)': '900 m³',
      'Final temperature ($T_2$)': '-3°C = 270 K',
    },
    formula: '\\frac{P_1 V_1}{T_1} = \\frac{P_2 V_2}{T_2} \\implies P_2 = P_1 \\left(\\frac{V_1}{V_2}\\right)\\left(\\frac{T_2}{T_1}\\right)',
    steps: [
      'Convert temperatures to Kelvin: $T_1 = 27 + 273 = 300\\text{ K}$, $T_2 = -3 + 273 = 270\\text{ K}$.',
      'Apply combined gas equation: $P_2 = P_1 \\times \\frac{V_1}{V_2} \\times \\frac{T_2}{T_1}$.',
      'Substitute values: $P_2 = 1.0\\text{ atm} \\times \\left(\\frac{500}{900}\\right) \\times \\left(\\frac{270}{300}\\right)$.',
      '$$P_2 = 1.0 \\times \\frac{5}{9} \\times \\frac{9}{10} = \\frac{5}{10} = 0.50\\text{ atm}$$',
    ],
    result: '0.50 atm (5.07 x 10^4 N/m²)',
    answer:
      'At high altitude where the gas expands to 900 m³ at -3°C, the internal pressure drops to exactly 0.50 atm.',
  },
  {
    id: 'q-13-25',
    questionNumber: 25,
    category: 'Numerical',
    title: 'Density of Methane Gas at 20°C and 5 Atmospheres',
    prompt:
      'Determine the density of methane gas at 20°C and 5 atmospheric pressures. (Given: 1 mol of methane = 16 g, R = 8.314 J/(mol K), 1 atm = 1.013 x 10^5 N/m²)',
    given: {
      'Temperature ($T$)': '20°C = 293.15 K',
      'Pressure ($P$)': '5 atm = 5 x 1.013 x 10^5 = 5.065 x 10^5 N/m²',
      'Molar mass of methane ($M$)': '16 g/mol = 0.016 kg/mol',
      'Universal gas constant ($R$)': '8.314 J/(mol K)',
    },
    formula: 'PV = \\frac{m}{M}RT \\implies \\rho = \\frac{m}{V} = \\frac{P M}{R T}',
    steps: [
      'Convert temperature: $T = 20 + 273.15 = 293.15\\text{ K}$.',
      'Convert pressure: $P = 5 \\times 1.013 \\times 10^5 = 5.065 \\times 10^5\\text{ N/m}^2$.',
      'Use density formula derived from equation of state: $\\rho = \\frac{PM}{RT}$.',
      'Substitute values:',
      '$$\\rho = \\frac{5.065 \\times 10^5 \\times 0.016}{8.314 \\times 293.15} = \\frac{8104}{2437.25} \\approx 3.325\\text{ kg/m}^3 \\approx 3.33\\text{ kg/m}^3$$',
    ],
    result: '3.33 kg/m³',
    answer:
      'The density of methane gas under 5 atmospheres of pressure at 20°C is 3.33 kg/m³.',
  },
  {
    id: 'q-13-26',
    questionNumber: 26,
    category: 'Numerical',
    title: 'Oxygen Gas Pressure in Chamber from Molecular Mass and RMS Speed',
    prompt:
      'A chamber of volume 1 x 10^-3 m³ contains 1 x 10^25 molecules of oxygen. Calculate the pressure of the gas if the molecular mass of oxygen is 2.7 x 10^-28 kg and its rms speed is 400 m/s.',
    given: {
      'Chamber volume ($V$)': '1 x 10^-3 m³',
      'Number of molecules ($N$)': '1 x 10^25',
      'Mass of single molecule ($m$)': '2.7 x 10^-28 kg',
      'RMS speed ($C_{\\text{rms}}$)': '400 m/s',
    },
    formula: 'P = \\frac{1}{3}\\frac{m N}{V} C_{\\text{rms}}^2',
    steps: [
      'Total mass of oxygen gas: $M_{\\text{total}} = N \\times m = (1 \\times 10^{25}) \\times (2.7 \\times 10^{-28}\\text{ kg}) = 2.7 \\times 10^{-3}\\text{ kg}$.',
      'Gas density: $\\rho = \\frac{M_{\\text{total}}}{V} = \\frac{2.7 \\times 10^{-3}\\text{ kg}}{1 \\times 10^{-3}\\text{ m}^3} = 2.7\\text{ kg/m}^3$.',
      'Apply kinetic pressure equation: $P = \\frac{1}{3} \\rho C_{\\text{rms}}^2$.',
      'Substitute values:',
      '$$P = \\frac{1}{3} \\times 2.7 \\times (400)^2 = 0.9 \\times 160000 = 144000\\text{ N/m}^2 = 1.44 \\times 10^5\\text{ N/m}^2 = 14.4 \\times 10^4\\text{ N/m}^2$$',
    ],
    result: '14.4 x 10^4 N/m² (1.44 x 10^5 Pa)',
    answer:
      'The pressure exerted by the oxygen molecules on the chamber walls is 14.4 x 10^4 N/m² (1.44 x 10^5 Pa).',
  },
];

export const PHYSICS_CHAPTER13_PROJECT_WORK: ProjectWorkItem[] = [
  {
    id: 'proj-13-1',
    title: 'CDC Project Work 13.1: Verification of Boyle\'s Law and Temperature Dependence',
    objective:
      'Experimentally verify Boyle\'s law using a Quill tube or Boyle\'s law apparatus, observing pressure changes with volume at constant ambient temperature.',
    procedure:
      '1. Trap an air column of length L in a uniform capillary tube sealed with a mercury pellet of length h.\n2. Incline the tube vertically upward, horizontally, and vertically downward to record corresponding pressures P = H + h, P = H, and P = H - h.\n3. Measure the corresponding lengths of air column L.\n4. Plot P vs 1/L and verify that the graph is a straight line passing through the origin, proving Boyle\'s law PV = constant.',
    expectedOutcome:
      'The product P * L remains constant within experimental error, confirming inverse proportionality between gas pressure and volume at isothermal room conditions.',
  },
];

export const PHYSICS_CHAPTER13_REVISION_CONCEPTS: RevisionConcept[] = [
  {
    id: 'rev-13-1',
    title: 'Kinetic Pressure Equation: P = (1/3) * rho * C_rms^2',
    category: 'Core Formula',
    summary:
      'Gas pressure originates from the elastic rate of momentum transfer of chaotic molecules against container walls. The factor 1/3 arises from three-dimensional isotropic symmetry (u² = v² = w² = (1/3) c²).',
    keyTakeaway:
      'Pressure depends on density and the square of rms speed. It is proportional to the kinetic energy per unit volume: P = (2/3) E_v.',
  },
  {
    id: 'rev-13-2',
    title: 'RMS Speed Triad: Formulas for C_rms',
    category: 'Velocity Spectrum',
    summary:
      'C_rms = sqrt(3P / rho) = sqrt(3RT / M) = sqrt(3 k_B T / m). RMS speed depends solely on temperature and molecular mass. At constant temperature, pressure changes cause density to change in equal proportion, keeping C_rms constant.',
    keyTakeaway:
      'C_rms is independent of gas pressure at constant temperature. Lighter gases travel much faster than heavier gases at the same temperature.',
  },
  {
    id: 'rev-13-3',
    title: 'Translational Kinetic Energy: E = (3/2) * k_B * T',
    category: 'Thermal Principle',
    summary:
      'The average translational kinetic energy of any gas molecule is strictly (3/2) k_B T. For 1 mole, E_molar = (3/2) RT. At absolute zero (0 K), classical translational motion ceases entirely.',
    keyTakeaway:
      'All ideal gases at the same temperature possess the exact same average molecular kinetic energy, regardless of mass or composition.',
  },
  {
    id: 'rev-13-4',
    title: 'Ideal Gas vs Real Gas Conditions',
    category: 'Physical Limits',
    summary:
      'An ideal gas has zero intermolecular attraction and zero molecular volume. Real gases closely approximate ideal gas behavior at high temperatures (overcoming attraction) and low pressures (molecules far apart).',
    keyTakeaway:
      'Real gases deviate from ideal behavior at high pressures and low temperatures where molecular volumes and van der Waals attractions become significant.',
  },
  {
    id: 'rev-13-5',
    title: 'Universal Gas Constant (R) and Boltzmann Constant (k_B)',
    category: 'Constants & Scales',
    summary:
      'R = 8.314 J/(mol K) applies to molar quantities (PV = nRT). Boltzmann constant k_B = R / N_A = 1.38 x 10^-23 J/K applies to individual molecules (PV = N k_B T).',
    keyTakeaway:
      'Molar calculations use n and R; single-molecule kinetic calculations use N and k_B.',
  },
];
