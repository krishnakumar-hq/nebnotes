/**
 * Grade 11 Physics - Chapter 19: Electric Charges
 * Master Curriculum Data File - NEB Notes Nepal
 * Verified against Curriculum Development Centre (CDC) Grade 11 Physics (pp. 378–386)
 */

export type PhysicsChapter19Module = 'notes' | 'numericals' | 'exercises' | 'important';

export interface PhysicsTheorySection {
  id: string;
  sectionNumber: string;
  title: string;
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

export interface PhysicsSubpart {
  label: string;
  prompt: string;
  answer: string;
  steps?: string[];
  result?: string;
}

export interface PhysicsWrittenQuestion {
  id: string;
  questionNumber: number;
  category: 'Theoretical' | 'Numerical' | 'Conceptual' | 'Derivation';
  title: string;
  prompt: string;
  subparts?: PhysicsSubpart[];
  given?: Record<string, string>;
  formula?: string;
  steps?: string[];
  result?: string;
  answer?: string;
}

export interface PhysicsRevisionCard {
  id: string;
  title: string;
  category: string;
  content: string;
  boardExamRelevance: string;
}

export const PHYSICS_CHAPTER19_METADATA = {
  chapterNumber: 19,
  chapterTitle: 'Electric Charges',
  subject: 'Physics',
  grade: 11,
  textbookPageRange: 'pp. 378–386',
  totalSections: 7,
  totalWorkedExamples: 3,
  totalMcqs: 6,
  totalWrittenQuestions: 5,
  themeColor: '#0284c7',
};

export const PHYSICS_CHAPTER19_NOTES: PhysicsTheorySection[] = [
  {
    id: 'sec-19-1',
    sectionNumber: '19.1',
    title: 'Introduction to Electric Charges & Fundamental Properties',
    summary:
      'Dual nature of charge (positive and negative), electrostatic force interactions, and microscopic origins.',
    content: `All matter is composed of atoms containing positively charged protons, negatively charged electrons, and uncharged neutrons.

### Fundamental Properties of Electric Charge:
1. **Two Kinds of Charges:** Positive charge (carried by protons, $+e$) and negative charge (carried by electrons, $-e$).
2. **Fundamental Law of Electrostatics:** Like charges repel each other, whereas unlike charges attract each other.
3. **Additive Nature of Charge:** The total electric charge of an isolated system is the algebraic sum of all individual point charges: $Q = q_1 + q_2 + \\dots + q_n$.
4. **Conservation of Electric Charge:** In any closed or isolated system, the total net electric charge remains constant. Charge can neither be created nor destroyed, but only transferred from one body to another.
5. **Quantization of Electric Charge:** Electric charge always exists in integral multiples of the fundamental elementary quantum $e = 1.602 \\times 10^{-19}\\text{ C}$:
$$Q = \\pm n e, \\quad \\text{where } n = 1, 2, 3, \\dots$$
Fractional charges do not exist in isolated, stable free states.`,
    learningOutcomes: [
      'State the law of conservation of charge',
      'Explain the quantization of electric charge $Q = \\pm ne$',
      'State the fundamental law of electrostatic interaction',
    ],
  },
  {
    id: 'sec-19-2',
    sectionNumber: '19.2',
    title: 'Methods of Charging: Friction, Conduction & Induction',
    summary:
      'Triboelectric charging by rubbing, contact conduction, and electrostatic induction without physical contact.',
    content: `An uncharged (neutral) object contains equal quantities of positive and negative charges. It can be charged by three primary processes:

### 1. Charging by Friction (Triboelectric Effect):
When two suitable insulating materials are rubbed together, thermal and mechanical friction dislodges loosely bound electrons from the material with lower work function to the one with higher work function.
- Glass rod rubbed with silk: Electrons transfer from glass to silk; the glass becomes **positively charged** and the silk becomes **negatively charged**.
- Ebonite (or amber) rubbed with fur: Fur transfers electrons to ebonite; ebonite becomes **negatively charged** and fur becomes **positively charged**.

### 2. Charging by Conduction:
When a charged conducting body physically touches an uncharged insulated conductor, free electrons redistribute until both bodies reach electrostatic equilibrium. The uncharged conductor acquires a charge of the **same sign** as the charging body.

### 3. Charging by Induction:
Charging by induction is the process of acquiring a net electric charge without direct physical contact with the charging body:
1. Bring a negatively charged rod close to an insulated neutral metal conductor. Free electrons are repelled to the far side, leaving positive bound charges on the near side.
2. Ground (earth) the far side: Free electrons flow from the conductor to ground.
3. Remove the grounding connection while keeping the charged rod in place.
4. Finally, remove the charged rod: The trapped positive charge redistributes uniformly over the surface. The conductor acquires a charge **opposite** to that of the inducing rod.`,
    learningOutcomes: [
      'Compare charging by friction, conduction, and induction',
      'Describe the role of electron transfer in charging neutral bodies',
      'Explain the step-by-step process of charging a metal sphere positively by induction',
    ],
  },
  {
    id: 'sec-19-3',
    sectionNumber: '19.3',
    title: 'Conductors, Insulators & Semiconductors',
    summary:
      'Classification of materials based on electron mobility and free carrier concentration.',
    content: `Materials are classified into three primary electrical categories depending on how easily free electric charges move through them:

### 1. Conductors:
Substances containing a huge concentration of free conduction electrons (approximately $10^{28}\\text{ electrons m}^{-3}$) that move freely through the metallic crystal lattice under an electric potential gradient.
- Examples: Metals (copper, silver, aluminium), human body, tap water, Earth.
- When an isolated conductor is charged, all excess charge distributes exclusively over its **outer surface** to minimize potential energy.

### 2. Insulators (Dielectrics):
Substances in which valence electrons are tightly bound to individual atomic nuclei, with virtually zero free charge carriers under standard room temperature.
- Examples: Glass, rubber, plastic, dry wood, quartz, mica.
- Excess charges deposited on an insulator remain localized where placed.

### 3. Semiconductors:
Materials whose electrical conductivity lies intermediate between conductors and insulators. At absolute zero ($0\\text{ K}$), they behave as perfect insulators, but at room temperature, thermal energy liberates electron-hole pairs, facilitating conduction.
- Examples: Silicon (Si), Germanium (Ge).`,
    learningOutcomes: [
      'Distinguish between conductors, insulators, and semiconductors in terms of charge carrier mobility',
      'Explain why static charges reside exclusively on the outer surface of conductors',
    ],
  },
  {
    id: 'sec-19-4',
    sectionNumber: '19.4',
    title: 'Coulomb\'s Law of Electrostatic Force',
    summary:
      'Inverse-square law governing the electrostatic interaction between two stationary point charges.',
    content: `Formulated experimentally by Charles-Augustin de Coulomb in 1785, **Coulomb\'s Law** states that:

The magnitude of the electrostatic force of attraction or repulsion between two stationary point charges is directly proportional to the product of the magnitudes of the charges and inversely proportional to the square of the distance between them, acting along the straight line joining them.

Mathematically, for two point charges $q_1$ and $q_2$ separated by distance $r$:
$$F \\propto \\frac{|q_1 q_2|}{r^2} \\implies F = k \\frac{|q_1 q_2|}{r^2}$$

### Electrostatic Constant ($k$):
In vacuum or air:
$$k = \\frac{1}{4 \\pi \\varepsilon_0} \\approx 8.988 \\times 10^9\\text{ N m}^2\\text{ C}^{-2} \\approx 9.0 \\times 10^9\\text{ N m}^2\\text{ C}^{-2}$$
where $\\varepsilon_0$ is the **permittivity of free space (vacuum)**:
$$\\varepsilon_0 = 8.854 \\times 10^{-12}\\text{ C}^2\\text{ N}^{-1}\\text{ m}^{-2} = 8.854 \\times 10^{-12}\\text{ F m}^{-1}$$

### Vector Form of Coulomb\'s Law:
The force $\\vec{F}_{12}$ exerted on charge $q_1$ by charge $q_2$ along the unit vector $\\hat{r}_{21}$:
$$\\vec{F}_{12} = \\frac{1}{4 \\pi \\varepsilon_0} \\frac{q_1 q_2}{r^2} \\hat{r}_{21} = -\\vec{F}_{21}$$
Coulomb\'s law strictly obeys **Newton\'s third law of motion** ($\\,\\vec{F}_{12} = -\\vec{F}_{21}\\,$, action-reaction pair).

### Effect of a Material Dielectric Medium:
When point charges are immersed in a medium of relative permittivity $\\varepsilon_r$ (or dielectric constant $K = \\varepsilon / \\varepsilon_0$):
$$F_{\\text{medium}} = \\frac{1}{4 \\pi \\varepsilon} \\frac{|q_1 q_2|}{r^2} = \\frac{1}{4 \\pi \\varepsilon_0 \\varepsilon_r} \\frac{|q_1 q_2|}{r^2} = \\frac{F_{\\text{vacuum}}}{\\varepsilon_r}$$
Because $\\varepsilon_r > 1$ for all material dielectrics (e.g. $\\varepsilon_r \\approx 80$ for water), the electrostatic force between charges is substantially attenuated in a material medium.`,
    learningOutcomes: [
      'State Coulomb\'s law in scalar and vector forms',
      'Recall the value and SI units of the electrostatic constant $k$ and permittivity $\\varepsilon_0$',
      'Explain how a dielectric medium reduces the electrostatic force between two charges by factor $\\varepsilon_r$',
    ],
  },
  {
    id: 'sec-19-5',
    sectionNumber: '19.5',
    title: 'Principle of Superposition of Electrostatic Forces',
    summary:
      'Vector summation of forces exerted on a test charge by a collection of multiple point charges.',
    content: `When several point charges interact simultaneously, the net electrostatic force acting on any single charge is the vector sum of the independent forces exerted on it by all other individual charges, each calculated as if other charges were absent:

$$\\vec{F}_{\\text{net}} = \\vec{F}_1 + \\vec{F}_2 + \\vec{F}_3 + \\dots + \\vec{F}_n = \\sum_{i=1}^n \\vec{F}_i$$

The presence of a third charge does not alter the mutual electrostatic interaction between any existing pair of charges.`,
    learningOutcomes: [
      'State the principle of superposition for electrostatic forces',
      'Calculate the resultant force on a charge in two-dimensional configurations using vector addition',
    ],
  },
  {
    id: 'sec-19-6',
    sectionNumber: '19.6',
    title: 'Electric Field & Electric Field Strength',
    summary:
      'Field concept of electrostatic interactions, test charge definition, and field intensity formula.',
    content: `An electric charge modifies the physical properties of the space surrounding it, establishing an **electric field**. Any other charge placed within this region experiences an electrostatic force.

### Definition of Electric Field Strength (Intensity) $\\vec{E}$:
The electric field strength $\\vec{E}$ at any point in space is defined as the electrostatic force experienced per unit positive infinitesimal test charge $q_0$ placed at that point:
$$\\vec{E} = \\lim_{q_0 \\to 0} \\frac{\\vec{F}}{q_0}$$
- **SI Unit:** Newton per Coulomb ($\\text{N C}^{-1}$) or Volt per metre ($\\text{V m}^{-1}$).
- **Vector Quantity:** The direction of $\\vec{E}$ is the direction of the force experienced by a positive test charge (away from positive source charges, towards negative source charges).

### Field of an Isolated Point Charge $Q$:
Placing a test charge $q_0$ at distance $r$ from point charge $Q$:
$$F = \\frac{1}{4 \\pi \\varepsilon_0} \\frac{|Q| q_0}{r^2} \\implies E = \\frac{F}{q_0} = \\frac{1}{4 \\pi \\varepsilon_0} \\frac{|Q|}{r^2}$$
Vectorially:
$$\\vec{E} = \\frac{1}{4 \\pi \\varepsilon_0} \\frac{Q}{r^2} \\hat{r}$$
The electric field obeys the inverse-square law ($E \\propto 1/r^2$).`,
    learningOutcomes: [
      'Define electric field strength with formula and SI units',
      'Derive the formula for electric field due to a point charge: $E = k Q / r^2$',
      'Explain the necessity of using an infinitesimal test charge ($q_0 \\to 0$)',
    ],
  },
  {
    id: 'sec-19-7',
    sectionNumber: '19.7',
    title: 'Electric Field Lines & Electric Dipole',
    summary:
      'Visual representation of vector fields and characteristics of an electric dipole system.',
    content: `### Electric Field Lines (Lines of Force):
An electric field line is an imaginary continuous path drawn through an electric field such that the tangent to it at any point indicates the direction of the electric field $\\vec{E}$ at that point.

#### Properties of Electric Field Lines:
1. Field lines originate on positive charges and terminate on negative charges (or extend to infinity).
2. The tangent to a field line at any point gives the direction of $\\vec{E}$ at that point.
3. Two field lines can **never intersect** each other. If they intersected, two different tangents could be drawn at the point of intersection, implying two contradictory directions of electric field at the same point, which is physically impossible.
4. The relative spatial density of lines is directly proportional to field magnitude: lines are tightly bunched in regions of strong electric field and widely spaced in weak fields.
5. Field lines enter or leave conducting surfaces perpendicularly in electrostatic equilibrium.

### The Electric Dipole:
An **electric dipole** consists of a pair of equal and opposite point charges $+q$ and $-q$ separated by a small distance $2a$.

The **electric dipole moment** $\\vec{p}$ is a vector quantity defined as:
$$\\vec{p} = q (2\\vec{a})$$
- **Magnitude:** $p = 2aq$.
- **SI Unit:** Coulomb-metre ($\\text{C m}$).
- **Direction:** By international convention, from the negative charge $-q$ to the positive charge $+q$.`,
    learningOutcomes: [
      'Sketch electric field line patterns for isolated charges, like charges, and dipoles',
      'Explain why electric field lines can never cross each other',
      'Define electric dipole moment with formula, SI units, and vector direction',
    ],
  },
];

export const PHYSICS_CHAPTER19_WORKED_EXAMPLES: PhysicsWorkedExample[] = [
  {
    id: 'ex-19-1',
    title: 'Electric Force on Electron by Proton in Hydrogen Atom',
    problem:
      'Determine the magnitude and direction of the electric force on the electron of a hydrogen atom exerted by the single proton in the nucleus. Assume the average orbital radius of the electron is r = 0.53 × 10^-10 m.',
    given: {
      'Electron charge ($q_1$)': '-1.60 × 10^-19 C',
      'Proton charge ($q_2$)': '+1.60 × 10^-19 C',
      'Distance ($r$)': '0.53 × 10^-10 m',
      'Electrostatic constant ($k$)': '9.0 × 10^9 N m^2 C^-2',
    },
    formula: 'F = k \\frac{|q_1 q_2|}{r^2}',
    steps: [
      'Apply Coulomb\'s law: $F = (9.0 \\times 10^9) \\frac{(1.60 \\times 10^{-19}) \\times (1.60 \\times 10^{-19})}{(0.53 \\times 10^{-10})^2}$.',
      'Numerator: $(9.0 \\times 10^9) \\times (2.56 \\times 10^{-38}) = 2.304 \\times 10^{-28}\\text{ N m}^2$.',
      'Denominator: $(0.53 \\times 10^{-10})^2 = 0.2809 \\times 10^{-20}\\text{ m}^2$.',
      'Divide: $F = \\frac{2.304 \\times 10^{-28}}{0.2809 \\times 10^{-20}} \\approx 8.2 \\times 10^{-8}\\text{ N}$.',
      'Direction: The charges have opposite algebraic signs, so the force on the electron is attractive and directed radially toward the proton.',
    ],
    result: 'F = 8.2 × 10^-8 N (attractive, towards proton)',
    explanation:
      'This electrostatic attraction provides the necessary centripetal force holding the electron in stable orbit around the nucleus.',
  },
  {
    id: 'ex-19-2',
    title: 'Electric Field of a Single Isolated Point Charge',
    problem:
      'Calculate the magnitude and direction of the electric field at a point P located 30 cm to the right of a point charge Q = +3.0 μC.',
    given: {
      'Source charge ($Q$)': '+3.0 μC = 3.0 × 10^-6 C',
      'Distance ($r$)': '30 cm = 0.30 m',
      'Constant ($k$)': '9.0 × 10^9 N m^2 C^-2',
    },
    formula: 'E = k \\frac{|Q|}{r^2}',
    steps: [
      'Substitute values into field equation: $E = (9.0 \\times 10^9) \\frac{3.0 \\times 10^{-6}}{(0.30)^2}$.',
      'Numerator: $9.0 \\times 10^9 \\times 3.0 \\times 10^{-6} = 2.7 \\times 10^4\\text{ N m}^2\\text{ C}^{-1}$.',
      'Denominator: $(0.30)^2 = 0.09\\text{ m}^2$.',
      'Divide: $E = \\frac{2.7 \\times 10^4}{0.09} = 3.0 \\times 10^5\\text{ N/C}$.',
      'Direction: Because $Q$ is positive, the electric field vector points radially outward away from the charge (to the right).',
    ],
    result: 'E = 3.0 × 10^5 N/C (directed to the right)',
    explanation:
      'Electric fields from positive charges radiate outward in all directions; at 30 cm to the right, it points directly rightward.',
  },
  {
    id: 'ex-19-3',
    title: 'Electric Field and Electron Acceleration Between Two Charges',
    problem:
      'Two point charges Q_1 = -25 μC and Q_2 = +50 μC are separated by 10.0 cm. (a) Determine the magnitude and direction of the electric field at point P located on the line joining them, 2.0 cm from the negative charge. (b) If an electron (mass m = 9.11 × 10^-31 kg) is released from rest at P, calculate its initial acceleration.',
    given: {
      'Charge 1 ($Q_1$)': '-25 μC = -25 × 10^-6 C',
      'Charge 2 ($Q_2$)': '+50 μC = +50 × 10^-6 C',
      'Distance from Q1 ($r_1$)': '2.0 cm = 0.02 m',
      'Distance from Q2 ($r_2$)': '8.0 cm = 0.08 m',
      'Electron mass ($m$)': '9.11 × 10^-31 kg',
      'Electron charge ($e$)': '1.60 × 10^-19 C',
    },
    formula: 'E_{\\text{total}} = E_1 + E_2 = k\\left(\\frac{|Q_1|}{r_1^2} + \\frac{|Q_2|}{r_2^2}\\right), \\quad a = \\frac{eE}{m}',
    steps: [
      'Field due to negative charge $Q_1$ points towards $Q_1$ (to the left): $E_1 = (9.0 \\times 10^9) \\frac{25 \\times 10^{-6}}{(0.02)^2} = \\frac{2.25 \\times 10^5}{0.0004} = 5.625 \\times 10^8\\text{ N/C}$ (left).',
      'Field due to positive charge $Q_2$ points away from $Q_2$ (also to the left): $E_2 = (9.0 \\times 10^9) \\frac{50 \\times 10^{-6}}{(0.08)^2} = \\frac{4.5 \\times 10^5}{0.0064} = 0.703 \\times 10^8\\text{ N/C}$ (left).',
      'Both fields point to the left, so they add: $E = E_1 + E_2 = (5.625 + 0.703) \\times 10^8 = 6.33 \\times 10^8\\text{ N/C} \\approx 6.3 \\times 10^8\\text{ N/C}$ (to the left).',
      'Calculate force on electron: $\\vec{F} = q \\vec{E} = -e \\vec{E}$. Since the electron has negative charge, the force is directed opposite to the field, i.e., to the right: $F = (1.60 \\times 10^{-19}) \\times (6.33 \\times 10^8) = 1.013 \\times 10^{-10}\\text{ N}$.',
      'Calculate acceleration: $a = \\frac{F}{m} = \\frac{1.013 \\times 10^{-10}\\text{ N}}{9.11 \\times 10^{-31}\\text{ kg}} \\approx 1.1 \\times 10^{20}\\text{ m s}^{-2}$ (to the right).',
    ],
    result: 'E = 6.3 × 10^8 N/C (left), a = 1.1 × 10^20 m/s^2 (right)',
    explanation:
      'Because both charges contribute fields in the same direction at P, their magnitudes reinforce to produce an intense electric field.',
  },
];

export const PHYSICS_CHAPTER19_MCQS: PhysicsMcq[] = [
  {
    id: 'mcq-19-1',
    questionNumber: 1,
    question: 'Two charged particles separated by distance d exert an attractive force F on each other. If the distance between the two charges is increased to 2d, what is the magnitude of the electrostatic force between them?',
    choices: [
      'attractive force of F/4',
      'repulsive force of F/4',
      'attractive force of F/2',
      'repulsive force of F/2',
    ],
    correctIndex: 0, // A
    explanation:
      'By Coulomb\'s law, electrostatic force is inversely proportional to the square of the distance: F \\propto 1/r^2. When the separation is doubled to 2d, the force becomes F\' = F / (2)^2 = F / 4. Because the charges remain opposite in sign, the force remains attractive.',
  },
  {
    id: 'mcq-19-2',
    questionNumber: 2,
    question: 'A body has a negative charge of -3.2 × 10^-7 C. How many excess electrons does the body possess?',
    choices: [
      '2.0 × 10^12 electrons',
      '1.6 × 10^12 electrons',
      '3.2 × 10^19 electrons',
      '5.0 × 10^11 electrons',
    ],
    correctIndex: 0, // A
    explanation:
      'By quantization of charge Q = n*e, the number of excess electrons is n = |Q| / e = (3.2 × 10^-7 C) / (1.6 × 10^-19 C) = 2.0 × 10^12 electrons.',
  },
  {
    id: 'mcq-19-3',
    questionNumber: 3,
    question: 'Two point charges placed in a medium of dielectric constant K = 4 experience an electrostatic force F. What force would they experience in vacuum at the same separation?',
    choices: ['F / 4', 'F / 2', '2F', '4F'],
    correctIndex: 3, // D
    explanation:
      'Electrostatic force in a dielectric medium is attenuated by factor K: F_medium = F_vacuum / K. Therefore, in vacuum the force is F_vacuum = K * F_medium = 4F.',
  },
  {
    id: 'mcq-19-4',
    questionNumber: 4,
    question: 'Two equal and opposite charges +q and -q are separated by distance 2a. What is the direction of the electric field at the midpoint between them?',
    choices: [
      'directed towards the positive charge',
      'directed towards the negative charge',
      'zero',
      'perpendicular to the line joining them',
    ],
    correctIndex: 1, // B
    explanation:
      'The electric field due to the positive charge points away from it (towards the negative charge), and the electric field due to the negative charge points towards itself. At the midpoint, both field vectors point in the exact same direction: towards the negative charge.',
  },
  {
    id: 'mcq-19-5',
    questionNumber: 5,
    question: 'Why can two electric field lines never cross each other in space?',
    choices: [
      'field lines repel each other',
      'at the intersection point, there would be two contradictory directions of the electric field',
      'they only travel in straight lines',
      'energy conservation would be violated',
    ],
    correctIndex: 1, // B
    explanation:
      'The tangent to a field line represents the unique direction of the electric field vector at that point. If two lines intersected, two tangents could be drawn at the point of intersection, implying two different directions of resultant electric field at a single point, which is physically impossible.',
  },
  {
    id: 'mcq-19-6',
    questionNumber: 6,
    question: 'What is the electrostatic force experienced by an electron placed in a uniform electric field of intensity E directed vertically upward?',
    choices: [
      'eE directed vertically upward',
      'eE directed vertically downward',
      'zero',
      'e / E directed upward',
    ],
    correctIndex: 1, // B
    explanation:
      'Electrostatic force is F = qE. Since the electron carries a negative charge q = -e, the force vector F = -eE is directed opposite to the electric field, which is vertically downward.',
  },
];

export const PHYSICS_CHAPTER19_EXERCISES_WRITTEN: PhysicsWrittenQuestion[] = [
  {
    id: 'q-19-1',
    questionNumber: 1,
    category: 'Conceptual',
    title: 'Force Scaling with Distance and Charge Modification',
    prompt:
      'Two charged particles at a distance d apart exert an attractive force of F. The charge of each particle is changed and the distance between the two charges is increased to 2d. What is the force between the two charges now? [Attractive force of F/4]',
    given: {
      'Initial separation': 'd',
      'Initial force': 'F (attractive)',
      'New separation': '2d',
    },
    formula: 'F = k \\frac{|q_1 q_2|}{r^2}',
    steps: [
      'Initial Coulomb force between opposite charges: $F = k \\frac{|q_1 q_2|}{d^2}$.',
      'When the separation between the charges is doubled to $r\' = 2d$ while maintaining charge magnitude proportionality:',
      '$$F\' = k \\frac{|q_1 q_2|}{(2d)^2} = k \\frac{|q_1 q_2|}{4d^2} = \\frac{F}{4}$$',
      'Because the charges retain opposite polarities, the force remains an attractive force of $F/4$.',
    ],
    result: 'Attractive force of F/4',
    answer:
      'The electrostatic force decreases by a factor of 4 due to the inverse-square law, resulting in an attractive force of F/4.',
  },
  {
    id: 'q-19-2',
    questionNumber: 2,
    category: 'Numerical',
    title: 'Zero Electric Field Point for Two Unequal Opposite Charges',
    prompt:
      'Two point charges Q_1 = -32 μC and Q_2 = +45 μC are separated by a distance of 12 cm. The electric field at point P on the line joining them is zero. How far from Q_1 is P? [64.6 cm]',
    given: {
      'Charge 1 ($Q_1$)': '-32 μC',
      'Charge 2 ($Q_2$)': '+45 μC',
      'Separation ($d$)': '12 cm = 0.12 m',
    },
    formula: 'E_1 = E_2 \\implies k \\frac{|Q_1|}{x^2} = k \\frac{|Q_2|}{(x + d)^2}',
    steps: [
      'Because the charges have opposite signs, their electric fields point in the same direction in the region between them (never zero between them).',
      'The zero field point P must lie on the line outside the charges, closer to the charge of smaller magnitude ($|Q_1| = 32\\,\\mu\\text{C} < |Q_2| = 45\\,\\mu\\text{C}$).',
      'Let $x$ be the distance from $Q_1$ to $P$. The distance from $Q_2$ to $P$ is $(x + d)$.',
      'At point P, the magnitudes of both fields must be equal:',
      '$$k \\frac{|Q_1|}{x^2} = k \\frac{|Q_2|}{(x + d)^2} \\implies \\frac{x + d}{x} = \\sqrt{\\frac{|Q_2|}{|Q_1|}}$$',
      '$$\\frac{x + 0.12}{x} = \\sqrt{\\frac{45}{32}} = \\sqrt{1.40625} \\approx 1.18585$$',
      '$$1 + \\frac{0.12}{x} = 1.18585 \\implies \\frac{0.12}{x} = 0.18585$$',
      '$$x = \\frac{0.12}{0.18585} \\approx 0.6457\\text{ m} \\approx 64.6\\text{ cm}$$',
    ],
    result: 'Distance x = 64.6 cm from Q1 (on the side away from Q2)',
    answer:
      'Point P is located 64.6 cm from the negative charge Q_1 on the side opposite to Q_2.',
  },
  {
    id: 'q-19-3',
    questionNumber: 3,
    category: 'Theoretical',
    title: 'Ratio of Charges from Position of Zero Electric Field',
    prompt:
      'You are given two unknown point charges, Q_1 and Q_2. At a point on the line joining them, one-third of the way from Q_1 to Q_2, the electric field is zero. What is the ratio Q_1 / Q_2? [1/4 = 0.25]',
    given: {
      'Distance from Q1 ($r_1$)': 'd / 3',
      'Distance from Q2 ($r_2$)': '2d / 3',
      'Total separation': 'd',
    },
    formula: 'k \\frac{Q_1}{r_1^2} = k \\frac{Q_2}{r_2^2}',
    steps: [
      'Since the null point lies between the two charges, the electric fields produced by $Q_1$ and $Q_2$ must point in opposite directions at this point.',
      'This requires both charges to have the same sign (either both positive or both negative).',
      'Equating the electric field magnitudes at the null point:',
      '$$k \\frac{Q_1}{r_1^2} = k \\frac{Q_2}{r_2^2} \\implies \\frac{Q_1}{Q_2} = \\frac{r_1^2}{r_2^2}$$',
      'Substitute the distances $r_1 = \\frac{d}{3}$ and $r_2 = \\frac{2d}{3}$:',
      '$$\\frac{Q_1}{Q_2} = \\frac{(d/3)^2}{(2d/3)^2} = \\frac{d^2 / 9}{4d^2 / 9} = \\frac{1}{4} = 0.25$$',
    ],
    result: 'Q1 / Q2 = 1 / 4 (or 1 : 4)',
    answer:
      'The ratio of charges Q_1 / Q_2 is 1/4 (0.25). Both charges have the same sign.',
  },
  {
    id: 'q-19-4',
    questionNumber: 4,
    category: 'Numerical',
    title: 'Electric Dipole Mutual Force, Midpoint Field, and Field Sketch',
    prompt:
      'Two point charges of +30 nC and -30 nC form an electric dipole of length 0.25 m. Answer the following questions:',
    subparts: [
      {
        label: '(a)',
        prompt: 'Calculate the force between the charges.',
        answer:
          'Apply Coulomb\'s law for mutual force between the dipole charges:',
        steps: [
          'Given: $q_1 = +30\\text{ nC} = 30 \\times 10^{-9}\\text{ C}$, $q_2 = -30\\text{ nC} = -30 \\times 10^{-9}\\text{ C}$, $r = 0.25\\text{ m}$.',
          '$$F = (9.0 \\times 10^9) \\frac{(30 \\times 10^{-9}) \\times (30 \\times 10^{-9})}{(0.25)^2}$$',
          '$$F = (9.0 \\times 10^9) \\frac{900 \\times 10^{-18}}{0.0625} = \\frac{8.1 \\times 10^{-6}}{0.0625} \\approx 1.30 \\times 10^{-4}\\text{ N}$$',
        ],
        result: 'F = 1.30 × 10^-4 N (attractive)',
      },
      {
        label: '(b)',
        prompt: 'Calculate the electric field strength at the midpoint between the charges.',
        answer:
          'Find the resultant electric field at the midpoint:',
        steps: [
          'Distance from each charge to midpoint: $r = \\frac{0.25\\text{ m}}{2} = 0.125\\text{ m}$.',
          'Field due to $+30\\text{ nC}$ points away from it (towards $-30\\text{ nC}$): $E_1 = (9.0 \\times 10^9) \\frac{30 \\times 10^{-9}}{(0.125)^2} = \\frac{270}{0.015625} = 17,280\\text{ N/C}$.',
          'Field due to $-30\\text{ nC}$ points towards it (same direction): $E_2 = 17,280\\text{ N/C}$.',
          'Resultant field is the sum of both: $E_{\\text{total}} = E_1 + E_2 = 2 \\times 17,280\\text{ N/C} = 34,560\\text{ N/C} \\approx 3.46 \\times 10^4\\text{ N/C}$ (directed towards the negative charge).',
        ],
        result: 'E = 3.46 × 10^4 N/C (directed towards negative charge)',
      },
      {
        label: '(c)',
        prompt: 'Sketch the shape of the electric field in the region of the dipole.',
        answer:
          'The electric field lines originate on the $+30\\text{ nC}$ charge and curve symmetrically through space to terminate on the $-30\\text{ nC}$ charge. Along the axial line between the charges, lines run straight from positive to negative. In the equatorial plane, lines run parallel to the dipole axis from positive side to negative side, forming closed-looking looping arcs characteristic of an electric dipole.',
      },
    ],
    answer: 'Complete solutions for dipole mutual force, midpoint electric field, and qualitative field topology.',
  },
  {
    id: 'q-19-5',
    questionNumber: 5,
    category: 'Numerical',
    title: 'Equilibrium of Repelling Charged Polystyrene Spheres',
    prompt:
      'Two light polystyrene spheres coated in conducting metallic paint are charged positively and suspended by pieces of cotton 15 cm long. They are pushed apart by mutual electrostatic repulsion. The mass of each sphere is 0.08 g. Calculate the charge on each sphere given their equilibrium separation. [q ≈ 6.0 nC]',
    given: {
      'Mass of sphere ($m$)': '0.08 g = 8.0 × 10^-5 kg',
      'Cotton thread length ($L$)': '15 cm = 0.15 m',
      'Acceleration of gravity ($g$)': '9.8 m s^-2',
      'Equilibrium separation ($r$)': '5.0 cm = 0.05 m',
    },
    formula: 'T \\sin\\theta = F_e = k \\frac{q^2}{r^2}, \\quad T \\cos\\theta = mg \\implies \\tan\\theta = \\frac{k q^2}{r^2 mg} \\approx \\frac{r}{2L}',
    steps: [
      'In equilibrium, each sphere is acted upon by three forces: tension $T$ along the thread, gravitational weight $mg$ downward, and horizontal Coulomb repulsion $F_e = k \\frac{q^2}{r^2}$ outward.',
      'Resolving forces: $T \\sin\\theta = F_e$ and $T \\cos\\theta = mg$. Dividing gives: $\\tan\\theta = \\frac{F_e}{mg} = \\frac{k q^2}{r^2 mg}$.',
      'For small deflection angles: $\\tan\\theta \\approx \\sin\\theta = \\frac{r/2}{L} = \\frac{r}{2L}$.',
      'Equating the expressions: $\\frac{r}{2L} = \\frac{k q^2}{r^2 mg} \\implies q^2 = \\frac{m g r^3}{2 k L}$.',
      'Substitute values ($m = 8.0 \\times 10^{-5}\\text{ kg}$, $g = 9.8\\text{ m/s}^2$, $r = 0.05\\text{ m}$, $k = 9.0 \\times 10^9\\text{ N m}^2\\text{ C}^{-2}$, $L = 0.15\\text{ m}$):',
      '$$q^2 = \\frac{(8.0 \\times 10^{-5}) \\times 9.8 \\times (0.05)^3}{2 \\times (9.0 \\times 10^9) \\times 0.15}$$',
      '$$q^2 = \\frac{7.84 \\times 10^{-4} \\times 1.25 \\times 10^{-4}}{2.70 \\times 10^9} = \\frac{9.80 \\times 10^{-8}}{2.70 \\times 10^9} \\approx 3.63 \\times 10^{-17}\\text{ C}^2$$',
      '$$q = \\sqrt{3.63 \\times 10^{-17}} \\approx 6.02 \\times 10^{-9}\\text{ C} \\approx 6.0\\text{ nC}$$',
    ],
    result: 'q ≈ 6.0 nC on each sphere',
    answer:
      'The electrostatic charge on each conducting polystyrene sphere is approximately 6.0 nC.',
  },
];

export const PHYSICS_CHAPTER19_PROJECT_WORK = {
  projectNumber: '19.1',
  title: 'Fabrication and Calibration of a Gold Leaf Electroscope',
  instructions:
    'Construct a sensitive gold leaf electroscope using a clean glass flask, an insulated brass rod with top disc, and gold/aluminium foil leaves. Test charging by conduction, charging by induction, and verify the inverse-square divergence of leaves.',
  apparatus: [
    'Glass bell jar or conical flask with rubber stopper',
    'Brass rod with top horizontal brass disc and bottom L-hook',
    'Thin aluminium foil or gold foil strips (2 cm × 0.5 cm)',
    'Ebonite rod, glass rod, fur, and silk cloth',
    'Grounding wire with clip',
  ],
  methodology:
    'Charge the electroscope positively by induction using a negatively charged ebonite rod. Observe leaf divergence. Bring unknown charged objects near the disc: increased divergence identifies positive charge, while collapsed divergence indicates negative charge or grounding.',
  precautions:
    'Ensure all glass surfaces and rubber stoppers are completely dry and free from dust to avoid electrostatic charge leakage.',
};

export const PHYSICS_CHAPTER19_REVISION_CONCEPTS: PhysicsRevisionCard[] = [
  {
    id: 'rev-19-1',
    title: 'Coulomb\'s Law & Inverse-Square Dependency',
    category: 'Core Master Equation',
    content: `$$F = \\frac{1}{4 \\pi \\varepsilon_0} \\frac{|q_1 q_2|}{r^2}$$
- Central force directed along the line joining charge centers.
- Strictly obeys Newton's third law: $\\vec{F}_{12} = -\\vec{F}_{21}$.
- In a material medium of relative permittivity $\\varepsilon_r$, $F_{\\text{medium}} = F_{\\text{vacuum}} / \\varepsilon_r$.`,
    boardExamRelevance:
      'Fundamental equation for 2-mark and 4-mark electrostatic problems in NEB exams.',
  },
  {
    id: 'rev-19-2',
    title: 'Quantization & Conservation Principles',
    category: 'Fundamental Law',
    content: `1. **Quantization:** $Q = \\pm ne$, where $e = 1.602 \\times 10^{-19}\\text{ C}$. No free fraction of $e$ exists.
2. **Conservation:** Net algebraic charge of an isolated system is strictly invariant under all physical, chemical, and nuclear processes.`,
    boardExamRelevance:
      'Frequently asked short conceptual question testing number of electrons in a given charge.',
  },
  {
    id: 'rev-19-3',
    title: 'Charging by Induction Mechanism',
    category: 'Experimental Technique',
    content: `Induction produces an **opposite** charge without physical contact:
$$\\text{Neutral Sphere} \\xrightarrow{\\text{bring rod}} \\text{Charge separation} \\xrightarrow{\\text{ground far side}} \\text{Electrons exit} \\xrightarrow{\\text{remove rod}} \\text{Uniform positive charge}$$
Grounding allows free repelled electrons to escape, leaving bound charges behind.`,
    boardExamRelevance:
      'Standard diagram and explanation question in Grade 11 exams.',
  },
  {
    id: 'rev-19-4',
    title: 'Electric Field & Test Charge Concept',
    category: 'Field Theory',
    content: `$$\\vec{E} = \\lim_{q_0 \\to 0} \\frac{\\vec{F}}{q_0} = \\frac{1}{4 \\pi \\varepsilon_0} \\frac{Q}{r^2} \\hat{r}$$
- Vector quantity with SI units $\\text{N C}^{-1}$ or $\\text{V m}^{-1}$.
- Must employ an infinitesimal test charge ($q_0 \\to 0$) so that its own field does not perturb the source charge distribution.`,
    boardExamRelevance:
      'Essential conceptual definition required for field and potential derivations.',
  },
  {
    id: 'rev-19-5',
    title: 'Electric Dipole & Dipole Moment',
    category: 'Symmetric Systems',
    content: `$$\\vec{p} = q(2\\vec{a})$$
- Directed from $-q$ to $+q$.
- Electric field along axial line at large distance: $E_{\\text{axial}} = \\frac{2kp}{r^3}$.
- Electric field along equatorial line: $E_{\\text{equatorial}} = \\frac{kp}{r^3}$.
- Ratio: $E_{\\text{axial}} = 2 E_{\\text{equatorial}}$.`,
    boardExamRelevance:
      'Foundation for Grade 12 advanced electrostatics and electric dipoles.',
  },
];
