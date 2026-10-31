/**
 * Grade 11 Physics - Chapter 20: Electric Field
 * Master Curriculum Data File - NEB Notes Nepal
 * Verified against Curriculum Development Centre (CDC) Grade 11 Physics (pp. 387–402)
 */

export type PhysicsChapter20Module = 'notes' | 'numericals' | 'exercises' | 'important';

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

export const PHYSICS_CHAPTER20_METADATA = {
  chapterNumber: 20,
  chapterTitle: 'Electric Field',
  subject: 'Physics',
  grade: 11,
  textbookPageRange: 'pp. 387–402',
  totalSections: 7,
  totalWorkedExamples: 4,
  totalMcqs: 5,
  totalWrittenQuestions: 3,
  themeColor: '#0284c7',
};

export const PHYSICS_CHAPTER20_NOTES: PhysicsTheorySection[] = [
  {
    id: 'sec-20-1',
    sectionNumber: '20.1',
    title: 'The Concept of Electric Field & Physical Meaning',
    summary:
      'Field formulation of non-contact electrostatic interactions and definition of electric field strength.',
    content: `In classical electromagnetism, the concept of a field replaces instantaneous action-at-a-distance. A stationary charge or distribution of charges alters the electromagnetic state of the surrounding space by generating an **electric field**.

When another charge enters this altered space, it experiences an electrostatic Coulomb force directly through interaction with the local field at that exact location.

### Definition of Electric Field Strength ($\\vec{E}$):
The electric field strength at any point is defined as the electrostatic force experienced per unit positive infinitesimal test charge $q_0$ placed at that point:
$$\\vec{E} = \\lim_{q_0 \\to 0} \\frac{\\vec{F}}{q_0}$$
- **SI Units:** Newton per Coulomb ($\\text{N C}^{-1}$) or Volt per metre ($\\text{V m}^{-1}$).
- **Dimensions:** $[\\text{M L T}^{-3}\\text{ A}^{-1}]$.`,
    learningOutcomes: [
      'Explain the field concept as a mediator of electrostatic interactions',
      'Define electric field strength with formula, SI units, and vector direction',
    ],
  },
  {
    id: 'sec-20-2',
    sectionNumber: '20.2',
    title: 'Electric Field Lines & Geometry of Force',
    summary:
      'Topological characteristics of electric field lines, lines of force, and non-intersection principle.',
    content: `An **electric field line** is an imaginary line drawn in an electric field such that the tangent to it at any point indicates the direction of the electric field vector $\\vec{E}$ at that point.

### Fundamental Properties of Field Lines:
1. They begin on positive charges and terminate on negative charges (or extend to infinity).
2. The number of field lines originating or terminating is directly proportional to the magnitude of the charge.
3. Field lines never intersect. If two lines crossed, two different tangents could be drawn at the intersection point, implying two contradictory directions of electric field at the same point in space.
4. Field lines never form closed loops in electrostatics, reflecting the conservative nature of electrostatic forces ($\\oint \\vec{E} \\cdot d\\vec{r} = 0$).
5. Field lines meet conducting surfaces perpendicularly in electrostatic equilibrium.`,
    learningOutcomes: [
      'State the five fundamental rules of electric field lines',
      'Prove why two electric field lines can never cross each other',
    ],
  },
  {
    id: 'sec-20-3',
    sectionNumber: '20.3',
    title: 'Uniform Electric Field Between Parallel Plates ($E = V/d$)',
    summary:
      'Electrostatic field between two oppositely charged conducting plates and relationship with potential difference.',
    content: `When two flat parallel conducting plates separated by a distance $d$ are maintained at a potential difference $V$:
- The electric field between the plates (away from the edges) is completely **uniform**: the field lines are parallel, straight, and equidistant.
- At the edges, the field lines curve outward (fringing effect).

### Derivation of $E = V/d$:
Work done in moving a positive test charge $q_0$ across a small distance $\\Delta x$ against the field $\\vec{E}$:
$$\\Delta W = -F \\Delta x = -q_0 E \\Delta x$$
By definition of electric potential difference $\\Delta V = \\frac{\\Delta W}{q_0}$:
$$\\Delta V = -E \\Delta x \\implies E = -\\frac{dV}{dx}$$
The electric field equals the negative gradient of the electric potential. For uniform field between plates separated by distance $d$:
$$E = \\frac{V}{d}$$`,
    learningOutcomes: [
      'Describe the features of a uniform electric field between parallel plates',
      'Derive the relationship $E = V/d$ from work and potential definitions',
      'Relate the units $\\text{N C}^{-1}$ and $\\text{V m}^{-1}$',
    ],
  },
  {
    id: 'sec-20-4',
    sectionNumber: '20.4',
    title: 'Motion of a Charged Particle in a Uniform Electric Field',
    summary:
      'Kinematics and parabolic trajectory of an electron or charged projectile traversing a transverse electric field.',
    content: `Consider a particle of mass $m$ and charge $q$ entering horizontally with initial velocity $\\vec{v} = v_x \\hat{i}$ into a uniform electric field $\\vec{E} = -E \\hat{j}$ directed downward between two parallel plates of length $L$:

### 1. Horizontal Motion (along x-axis):
Since there is no horizontal force ($F_x = 0$):
$$a_x = 0 \\implies x = v_x t \\implies t = \\frac{x}{v_x}$$

### 2. Vertical Motion (along y-axis):
The particle experiences a constant vertical electrostatic force:
$$F_y = q E \\implies a_y = \\frac{q E}{m}$$
Initial vertical velocity $u_y = 0$. The vertical displacement $y$ at time $t$ is:
$$y = u_y t + \\frac{1}{2} a_y t^2 = \\frac{1}{2}\\left(\\frac{q E}{m}\\right) t^2$$

### 3. Equation of Trajectory:
Substituting $t = \\frac{x}{v_x}$:
$$y = \\frac{1}{2}\\left(\\frac{q E}{m v_x^2}\\right) x^2$$
This is the equation of a **parabola** ($y = k x^2$). A charged particle moving transversely through a uniform electric field follows a parabolic trajectory, entirely analogous to a mass projected horizontally in a uniform gravitational field.`,
    learningOutcomes: [
      'Derive the parabolic trajectory equation $y = \\frac{1}{2}\\frac{qE}{m}\\frac{x^2}{v_x^2}$',
      'Compare projectile motion in gravity with charged particle motion in electric fields',
    ],
  },
  {
    id: 'sec-20-5',
    sectionNumber: '20.5',
    title: 'Electric Flux & Area Vector',
    summary:
      'Dot-product definition of electric flux passing through an oriented surface.',
    content: `**Electric flux** (denoted by $\\Phi_E$) is a quantitative measure of the total number of electric field lines passing through a given surface area.

### Mathematical Definition:
For a planar area $A$ in a uniform electric field $\\vec{E}$:
$$\\Phi_E = \\vec{E} \\cdot \\vec{A} = E A \\cos\\theta$$
where:
- $\\vec{A} = A \\hat{n}$ is the **area vector**, oriented perpendicular to the surface.
- $\\theta$ is the angle between the electric field vector $\\vec{E}$ and the surface normal $\\hat{n}$.

### Special Orientations:
1. **Field perpendicular to plane ($\\theta = 0^\\circ$):** $\\Phi_E = E A$ (maximum flux).
2. **Field parallel to plane ($\\theta = 90^\\circ$):** $\\Phi_E = 0$ (no field lines cross the surface).

For an arbitrary curved surface in a non-uniform field:
$$\\Phi_E = \\iint_S \\vec{E} \\cdot d\\vec{A}$$
- **SI Unit:** Newton-metre squared per Coulomb ($\\text{N m}^2\\text{ C}^{-1}$) or Volt-metre ($\\text{V m}$).`,
    learningOutcomes: [
      'Define electric flux as a scalar dot product $\\Phi_E = \\vec{E} \\cdot \\vec{A}$',
      'Specify the SI units of electric flux ($\\text{N m}^2\\text{ C}^{-1}$ or $\\text{V m}$)',
      'Calculate flux through surfaces inclined at arbitrary angles $\\theta$',
    ],
  },
  {
    id: 'sec-20-6',
    sectionNumber: '20.6',
    title: 'Gauss\'s Law of Electrostatics',
    summary:
      'Fundamental relationship between total electric flux through a closed surface and net enclosed charge.',
    content: `Formulated by Carl Friedrich Gauss, **Gauss\'s Law** states that:

The total electric flux passing through any closed imaginary surface (known as a **Gaussian surface**) is equal to $\\frac{1}{\\varepsilon_0}$ times the net algebraic electric charge enclosed within that surface.

Mathematically:
$$\\Phi_E = \\oint_S \\vec{E} \\cdot d\\vec{A} = \\frac{q_{\\text{enclosed}}}{\\varepsilon_0}$$

### Crucial Aspects of Gauss\'s Law:
1. **Independent of Shape and Size:** The flux depends solely on the net enclosed charge $q_{\\text{enclosed}}$, not on the dimensions, shape, or location of charges inside the surface.
2. **Charges Outside:** Charges situated outside the Gaussian surface contribute zero net flux because any field line entering the closed volume must exit it.
3. **Equivalence to Coulomb\'s Law:** Gauss\'s law is an exact, fundamental consequence of the inverse-square nature of Coulomb\'s law and the principle of superposition.`,
    learningOutcomes: [
      'State Gauss\'s law in clear scientific words and closed-integral notation',
      'Explain why charges outside a Gaussian surface contribute zero net flux',
      'Select appropriate symmetric Gaussian surfaces (spherical, cylindrical, planar)',
    ],
  },
  {
    id: 'sec-20-7',
    sectionNumber: '20.7',
    title: 'Applications of Gauss\'s Law',
    summary:
      'Derivations of electric field for spherical conductors, infinite line charges, and planar sheets.',
    content: `### 1. Uniformly Charged Spherical Shell (Radius $R$, Total Charge $Q$):
- **Point Outside ($r > R$):** Choose concentric spherical Gaussian surface of radius $r$:
$$\\oint \\vec{E} \\cdot d\\vec{A} = E (4\\pi r^2) = \\frac{Q}{\\varepsilon_0} \\implies E = \\frac{1}{4\\pi\\varepsilon_0}\\frac{Q}{r^2}$$
The shell behaves as though its entire charge were concentrated at the center.
- **On the Surface ($r = R$):**
$$E = \\frac{1}{4\\pi\\varepsilon_0}\\frac{Q}{R^2} = \\frac{\\sigma}{\\varepsilon_0}$$
- **Point Inside ($r < R$):** No charge is enclosed ($q_{\\text{enclosed}} = 0$):
$$E (4\\pi r^2) = 0 \\implies E = 0$$
The electric field inside a charged conducting shell is **identically zero** (Electrostatic Shielding / Faraday Cage).

### 2. Infinitely Long Straight Line Charge (Linear Charge Density $\\lambda$):
Choose a coaxial cylindrical Gaussian surface of radius $r$ and length $l$:
- Flux through flat circular ends is zero because $\\vec{E} \\perp \\hat{n}$.
- Flux through curved surface:
$$\\oint \\vec{E} \\cdot d\\vec{A} = E (2\\pi r l) = \\frac{\\lambda l}{\\varepsilon_0} \\implies E = \\frac{\\lambda}{2\\pi\\varepsilon_0 r}$$

### 3. Infinite Flat Non-Conducting Plane Sheet (Surface Density $\\sigma$):
Choose a cylindrical pillbox perpendicular to the sheet:
$$\\oint \\vec{E} \\cdot d\\vec{A} = 2 E A = \\frac{\\sigma A}{\\varepsilon_0} \\implies E = \\frac{\\sigma}{2\\varepsilon_0}$$`,
    learningOutcomes: [
      'Derive the electric field inside, on, and outside a spherical shell using Gauss\'s law',
      'Derive the electric field of an infinite line charge: $E = \\frac{\\lambda}{2\\pi\\varepsilon_0 r}$',
      'Explain the physical principle of electrostatic shielding',
    ],
  },
];

export const PHYSICS_CHAPTER20_WORKED_EXAMPLES: PhysicsWorkedExample[] = [
  {
    id: 'ex-20-1',
    title: 'Potential Difference and Electric Field Between Parallel Plates',
    problem:
      'The electric field between two charged parallel plates separated by 12 cm is 650 N/C. Calculate the potential difference maintained between the plates.',
    given: {
      'Electric field ($E$)': '650 N C^-1',
      'Plate separation ($d$)': '12 cm = 0.12 m',
    },
    formula: 'V = E \\times d',
    steps: [
      'For a uniform electric field between parallel plates: $E = \\frac{V}{d}$.',
      'Rearrange to solve for potential difference: $V = E \\times d$.',
      'Substitute values: $V = 650\\text{ N C}^{-1} \\times 0.12\\text{ m} = 78\\text{ V}$.',
    ],
    result: 'Potential Difference V = 78 V',
    explanation:
      'A potential difference of 78 V across a 12 cm gap establishes a uniform field of 650 N/C (or 650 V/m).',
  },
  {
    id: 'ex-20-2',
    title: 'Electron Deflection in a Transverse Electric Field',
    problem:
      'An electron enters horizontally with velocity v_x = 2.0 × 10^7 m/s into a uniform electric field E = 1.0 × 10^4 N/C between two parallel plates of length L = 10 cm. Find the vertical deflection y of the electron as it leaves the plates.',
    given: {
      'Initial velocity ($v_x$)': '2.0 × 10^7 m s^-1',
      'Electric field ($E$)': '1.0 × 10^4 N C^-1',
      'Plate length ($L$)': '10 cm = 0.10 m',
      'Electron mass ($m$)': '9.11 × 10^-31 kg',
      'Electron charge ($e$)': '1.60 × 10^-19 C',
    },
    formula: 'y = \\frac{1}{2} \\left(\\frac{e E}{m}\\right) \\left(\\frac{L}{v_x}\\right)^2',
    steps: [
      'Time of flight between the plates: $t = \\frac{L}{v_x} = \\frac{0.10\\text{ m}}{2.0 \\times 10^7\\text{ m/s}} = 5.0 \\times 10^{-9}\\text{ s}$.',
      'Vertical acceleration: $a_y = \\frac{e E}{m} = \\frac{(1.60 \\times 10^{-19}) \\times (1.0 \\times 10^4)}{9.11 \\times 10^{-31}} = \\frac{1.60 \\times 10^{-15}}{9.11 \\times 10^{-31}} \\approx 1.756 \\times 10^{15}\\text{ m s}^{-2}$.',
      'Vertical deflection: $y = \\frac{1}{2} a_y t^2 = \\frac{1}{2} \\times (1.756 \\times 10^{15}) \\times (5.0 \\times 10^{-9})^2$.',
      '$$y = 0.878 \\times 10^{15} \\times 25.0 \\times 10^{-18} = 2.195 \\times 10^{-2}\\text{ m} \\approx 2.20\\text{ cm}$$.',
    ],
    result: 'Vertical Deflection y = 2.20 cm (toward positive plate)',
    explanation:
      'The electron traverses a parabolic trajectory and emerges deflected 2.2 cm towards the positively charged plate.',
  },
  {
    id: 'ex-20-3',
    title: 'Electric Flux Through a Cube in a Uniform Field',
    problem:
      'A cube of edge length s = 0.20 m is placed in a uniform electric field E = 400 N/C directed along the positive x-axis. Calculate the net electric flux passing through the cube.',
    given: {
      'Cube side ($s$)': '0.20 m',
      'Electric field ($E$)': '400 N C^-1 along +x',
    },
    formula: '\\Phi_{\\text{net}} = \\oint \\vec{E} \\cdot d\\vec{A} = \\frac{q_{\\text{enclosed}}}{\\varepsilon_0}',
    steps: [
      'The cube has 6 planar faces. The electric field is along the x-axis.',
      'For the 4 faces parallel to the x-axis (top, bottom, front, back), $\\vec{E} \\perp \\hat{n}$, so $\\theta = 90^\\circ$ and flux $\\Phi = 0$.',
      'For the left face at $x = 0$, outward normal $\\hat{n} = -\\hat{i}$, so $\\theta = 180^\\circ$: $\\Phi_{\\text{left}} = E A \\cos 180^\\circ = -E s^2 = -400 \\times (0.20)^2 = -16.0\\text{ N m}^2\\text{ C}^{-1}$.',
      'For the right face at $x = s$, outward normal $\\hat{n} = +\\hat{i}$, so $\\theta = 0^\\circ$: $\\Phi_{\\text{right}} = E A \\cos 0^\\circ = +E s^2 = +400 \\times (0.20)^2 = +16.0\\text{ N m}^2\\text{ C}^{-1}$.',
      'Total net flux: $\\Phi_{\\text{net}} = \\Phi_{\\text{left}} + \\Phi_{\\text{right}} = -16.0 + 16.0 = 0\\text{ N m}^2\\text{ C}^{-1}$.',
    ],
    result: 'Net Flux Φ = 0 N m^2/C',
    explanation:
      'Because no charge is enclosed within the cube ($q_{\\text{enclosed}} = 0$), Gauss\'s law confirms that the number of field lines entering equals the number exiting.',
  },
  {
    id: 'ex-20-4',
    title: 'Electric Field of an Infinite Line Charge',
    problem:
      'An infinite line of charge produces an electric field of 9.0 × 10^4 N/C at a perpendicular distance of 2.0 cm. Calculate the linear charge density λ.',
    given: {
      'Electric field ($E$)': '9.0 × 10^4 N C^-1',
      'Radial distance ($r$)': '2.0 cm = 0.02 m',
      'Constant ($1 / 4\\pi\\varepsilon_0$)': '9.0 × 10^9 N m^2 C^-2',
    },
    formula: 'E = \\frac{\\lambda}{2\\pi\\varepsilon_0 r} = \\frac{2k\\lambda}{r}',
    steps: [
      'From Gauss\'s law for an infinite line charge: $E = \\frac{2 k \\lambda}{r}$.',
      'Rearrange to solve for $\\lambda$: $\\lambda = \\frac{E \\times r}{2k}$.',
      'Substitute values: $\\lambda = \\frac{(9.0 \\times 10^4) \\times 0.02}{2 \\times (9.0 \\times 10^9)} = \\frac{1800}{1.8 \\times 10^{10}} = 1.0 \\times 10^{-7}\\text{ C m}^{-1}$.',
    ],
    result: 'Linear Charge Density λ = 0.10 μC/m (1.0 × 10^-7 C/m)',
    explanation:
      'The linear charge density required to generate 90 kN/C at a 2 cm distance is 0.10 microcoulombs per metre.',
  },
];

export const PHYSICS_CHAPTER20_MCQS: PhysicsMcq[] = [
  {
    id: 'mcq-20-1',
    questionNumber: 1,
    question: 'An electron enters horizontally into a uniform downward electric field between two parallel plates. Which path represents the possible trajectory of the electron?',
    choices: [
      'straight path through the center without deflection',
      'parabolic path curving upward toward the positive plate',
      'parabolic path curving downward toward the negative plate',
      'circular loop inside the plates',
    ],
    correctIndex: 1, // B
    explanation:
      'Because the electric field is directed vertically downward, a negatively charged electron experiences an upward electrostatic force F = -eE. This constant upward acceleration produces an upward-curving parabolic trajectory toward the positive plate.',
  },
  {
    id: 'mcq-20-2',
    questionNumber: 2,
    question: 'Which of the following correctly describes the electric field pattern of an isolated negative point charge?',
    choices: [
      'straight lines directed radially outward in all directions',
      'straight lines directed radially inward in all directions',
      'concentric closed circles centered on the charge',
      'parallel lines moving toward infinity',
    ],
    correctIndex: 1, // B
    explanation:
      'By definition, electric field lines represent the direction of force on a positive test charge. A positive test charge is attracted toward a negative charge, so the field lines point radially inward toward -Q.',
  },
  {
    id: 'mcq-20-3',
    questionNumber: 3,
    question: 'Which one of the following correctly defines the electric field strength at a point in space?',
    choices: [
      'it is defined as charge per unit force',
      'it is defined as force per unit charge',
      'it is defined as energy per unit charge',
      'it is defined as charge per unit energy',
    ],
    correctIndex: 1, // B
    explanation:
      'Electric field strength is defined as the electrostatic force experienced per unit positive test charge: E = F / q0, with SI units of N/C.',
  },
  {
    id: 'mcq-20-4',
    questionNumber: 4,
    question: 'The electric field between two charged parallel plates is 650 N/C. If the distance between the plates is 12 cm, what is the potential difference between the plates?',
    choices: ['54 V', '78 V', '4500 V', '7800 V'],
    correctIndex: 1, // B (78 V)
    explanation:
      'For a uniform electric field, V = E * d = 650 N/C * 0.12 m = 78 V.',
  },
  {
    id: 'mcq-20-5',
    questionNumber: 5,
    question: 'Two conducting plates are 5 cm apart with a potential difference of 10 V between them. What is the magnitude of the uniform electric field between the plates?',
    choices: ['2 V/m', '50 V/m', '200 V/m', '500 V/m'],
    correctIndex: 2, // C (200 V/m)
    explanation:
      'Electric field magnitude is E = V / d = 10 V / 0.05 m = 200 V/m (or 200 N/C).',
  },
];

export const PHYSICS_CHAPTER20_EXERCISES_WRITTEN: PhysicsWrittenQuestion[] = [
  {
    id: 'q-20-6',
    questionNumber: 6,
    category: 'Conceptual',
    title: 'Identification of Errors in Electric Field Pattern Between Parallel Plates',
    prompt:
      'A student draws an electric field pattern for two oppositely charged parallel conducting plates. State two fundamental errors made by the student in the drawing of the field pattern.',
    subparts: [
      {
        label: '(a)',
        prompt: 'Identify the direction error in the field lines.',
        answer:
          'Error 1: The arrowheads on the field lines were drawn pointing from the negative plate to the positive plate. Electric field lines must always originate on positive charges and terminate on negative charges, so they must be directed from the positive plate toward the negative plate.',
      },
      {
        label: '(b)',
        prompt: 'Identify the uniformity and spacing error in the field lines.',
        answer:
          'Error 2: The field lines between the plates were drawn with varying curvature, non-uniform spacing, or intersecting lines. In the central region between parallel conducting plates, the electric field is strictly uniform; the field lines must be drawn parallel, straight, perpendicular to the plates, and equally spaced, with outward curvature (fringing) restricted solely to the edges.',
      },
    ],
    answer: 'Complete evaluation of student diagram errors: incorrect vector direction and lack of uniform parallel spacing.',
  },
  {
    id: 'q-20-7',
    questionNumber: 7,
    category: 'Theoretical',
    title: 'Nuclear Electric Field vs 1/r^2 Graph and Alpha Decay Gradient Shift',
    prompt:
      'At a distance r from the centre of a radioactive nucleus, the electric field strength is E. Answer the following questions based on the graph of E against 1/r^2:',
    subparts: [
      {
        label: '(a)',
        prompt: 'Determine the gradient of the graph of E against 1/r^2 and explain how it yields the nuclear charge Q.',
        answer:
          'From Coulomb\'s law and the definition of electric field for a spherical nucleus: $E = \\frac{1}{4\\pi\\varepsilon_0} \\frac{Q}{r^2} = \\left(\\frac{Q}{4\\pi\\varepsilon_0}\\right) \\left(\\frac{1}{r^2}\\right)$. Comparing this with the linear equation $y = m x$ (where $y = E$ and $x = 1/r^2$), the graph is a straight line through the origin with gradient $m = \\frac{Q}{4\\pi\\varepsilon_0} = k Q$. Therefore, the total charge in the nucleus is calculated directly as: $Q = \\frac{\\text{Gradient}}{k} = \\frac{\\text{Gradient}}{9.0 \\times 10^9\\text{ N m}^2\\text{ C}^{-2}}$.',
      },
      {
        label: '(b)',
        prompt: 'The radioactive nucleus emits an alpha particle. State and explain the change to the graph for the daughter nucleus.',
        answer:
          'An alpha particle consists of two protons and two neutrons (a helium nucleus, ${}_2^4\\text{He}^{2+}$) carrying a charge of $+2e$. When the parent nucleus emits an alpha particle, its atomic number decreases by 2 ($Z_{\\text{daughter}} = Z_{\\text{parent}} - 2$), and its nuclear charge decreases by $\\Delta Q = 2e = 3.20 \\times 10^{-19}\\text{ C}$. Because the gradient of the graph is directly proportional to the nuclear charge ($m = k Q$), the gradient of the line decreases, resulting in a less steep straight line through the origin.',
      },
    ],
    answer: 'Complete solutions for nuclear charge from graph gradient and slope attenuation after alpha decay.',
  },
  {
    id: 'q-20-8',
    questionNumber: 8,
    category: 'Numerical',
    title: 'Millikan\'s Oil Drop Experiment: Equilibrium Charge and Electron Count',
    prompt:
      'A negatively charged spherical oil droplet is held stationary between two horizontal plates separated by 2.10 cm with a potential difference of 1.50 kV. The droplet has a radius of 1.27 × 10^-6 m and oil density of 950 kg/m^3. Answer the following questions:',
    subparts: [
      {
        label: '(a)',
        prompt: 'Show that the magnitude of charge on the droplet is about 1.1 × 10^-18 C.',
        answer:
          'Apply the condition of electrostatic equilibrium where upward electric force balances downward gravitational weight:',
        steps: [
          'Volume of spherical droplet: $V = \\frac{4}{3} \\pi r^3 = \\frac{4}{3} \\pi (1.27 \\times 10^{-6}\\text{ m})^3 = 8.580 \\times 10^{-18}\\text{ m}^3$.',
          'Mass of droplet: $m = \\rho V = 950\\text{ kg m}^{-3} \\times 8.580 \\times 10^{-18}\\text{ m}^3 = 8.151 \\times 10^{-15}\\text{ kg}$.',
          'Gravitational downward weight: $W = m g = 8.151 \\times 10^{-15}\\text{ kg} \\times 9.80\\text{ m s}^{-2} = 7.988 \\times 10^{-14}\\text{ N}$.',
          'Electric field between plates: $E = \\frac{V}{d} = \\frac{1500\\text{ V}}{0.0210\\text{ m}} = 7.143 \\times 10^4\\text{ V m}^{-1}$.',
          'Equating forces for stationary droplet: $q E = m g \\implies q = \\frac{m g}{E}$.',
          '$$q = \\frac{7.988 \\times 10^{-14}\\text{ N}}{7.143 \\times 10^4\\text{ V m}^{-1}} = 1.118 \\times 10^{-18}\\text{ C} \\approx 1.1 \\times 10^{-18}\\text{ C}$$.',
        ],
        result: 'q ≈ 1.12 × 10^-18 C (proven)',
      },
      {
        label: '(b)',
        prompt: 'Calculate the number of excess electrons causing the charge on the droplet.',
        answer:
          'Apply the quantization of charge principle:',
        steps: [
          'Elementary quantum of charge: $e = 1.602 \\times 10^{-19}\\text{ C}$.',
          'Number of electrons: $n = \\frac{q}{e} = \\frac{1.118 \\times 10^{-18}\\text{ C}}{1.602 \\times 10^{-19}\\text{ C}} = 6.98 \\approx 7\\text{ electrons}$.',
        ],
        result: 'n = 7 excess electrons',
      },
    ],
    answer: 'Complete proof of droplet charge q ≈ 1.1 × 10^-18 C and quantization yielding exactly 7 electrons.',
  },
];

export const PHYSICS_CHAPTER20_PROJECT_WORK = {
  projectNumber: '20.1',
  title: 'Mapping Electric Field Lines and Equipotentials with an Electrolytic Tank',
  instructions:
    'Map the two-dimensional electric field lines and equipotential contours established between two parallel conducting bar electrodes and between two concentric cylindrical electrodes using a shallow conducting water tray.',
  apparatus: [
    'Shallow glass electrolytic tray with 1 cm water depth',
    'Low-voltage AC power supply (6 V to 12 V, 50 Hz)',
    'Parallel brass plate electrodes and point electrodes',
    'Voltmeter or high-impedance digital multimeter with mobile sensing probe',
    'Centimetre grid paper beneath the transparent tray',
  ],
  methodology:
    'Connect the parallel electrodes to the AC supply. Move the searching probe across the grid to locate points having identical potential (e.g. 2V, 4V, 6V). Trace equipotential lines, then construct electric field lines everywhere perpendicular to these equipotentials.',
  precautions:
    'Use low-voltage AC instead of DC to prevent chemical electrolysis and polarization bubbling at the electrode surfaces.',
};

export const PHYSICS_CHAPTER20_REVISION_CONCEPTS: PhysicsRevisionCard[] = [
  {
    id: 'rev-20-1',
    title: 'Uniform Electric Field Relation (E = V/d)',
    category: 'Core Formula',
    content: `$$E = -\\frac{dV}{dx} \\implies E = \\frac{V}{d}$$
- Units: $\\text{N C}^{-1} \\equiv \\text{V m}^{-1}$.
- Field lines are parallel, uniform, and perpendicular to plates.
- Fringing occurs exclusively at plate edges.`,
    boardExamRelevance:
      'High-frequency calculation in NEB exams for parallel plates, electron beams, and Millikan apparatus.',
  },
  {
    id: 'rev-20-2',
    title: 'Parabolic Deflection in Transverse Field',
    category: 'Kinematics',
    content: `$$y = \\frac{1}{2}\\left(\\frac{q E}{m v_x^2}\\right) x^2$$
- Horizontal: constant velocity ($v_x = \\text{const}$).
- Vertical: constant acceleration ($a_y = qE/m$).
- Parabolic path analogous to projectile under gravity.`,
    boardExamRelevance:
      'Standard 4-mark derivation question in Grade 11 board examinations.',
  },
  {
    id: 'rev-20-3',
    title: 'Gauss\'s Law Master Statement',
    category: 'Electromagnetic Law',
    content: `$$\\oint_S \\vec{E} \\cdot d\\vec{A} = \\frac{q_{\\text{enclosed}}}{\\varepsilon_0}$$
- Valid for any closed Gaussian surface of arbitrary shape.
- External charges create equal entering and exiting flux (net zero).
- Fundamental consequence of Coulomb inverse-square law.`,
    boardExamRelevance:
      'Must-know definition and theorem appearing in every board examination.',
  },
  {
    id: 'rev-20-4',
    title: 'Gauss\'s Law Applications Summary',
    category: 'Standard Results',
    content: `1. **Spherical Shell ($R$):**
   - Inside ($r < R$): $E = 0$ (Shielding)
   - Outside ($r \\ge R$): $E = \\frac{1}{4\\pi\\varepsilon_0}\\frac{Q}{r^2}$
2. **Infinite Line Charge:** $E = \\frac{\\lambda}{2\\pi\\varepsilon_0 r}$
3. **Plane Sheet:** $E = \\frac{\\sigma}{2\\varepsilon_0}$`,
    boardExamRelevance:
      'One of these three derivations is practically guaranteed on the NEB exam.',
  },
  {
    id: 'rev-20-5',
    title: 'Millikan Oil Drop Equilibrium',
    category: 'Experimental Physics',
    content: `$$q E = m g \\implies q\\left(\\frac{V}{d}\\right) = \\left(\\frac{4}{3}\\pi r^3 \\rho\\right) g$$
$$q = n e \\implies n = \\frac{q}{e}$$
Proved that electric charge is quantized in integral multiples of $e = 1.6 \\times 10^{-19}\\text{ C}$.`,
    boardExamRelevance:
      'Frequent 3-mark numerical problem in NEB physics papers.',
  },
];
