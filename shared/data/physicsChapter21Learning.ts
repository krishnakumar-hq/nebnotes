/**
 * Grade 11 Physics - Chapter 21: Potential, Potential Difference and Potential Energy
 * Master Curriculum Data File - NEB Notes Nepal
 * Verified against Curriculum Development Centre (CDC) Grade 11 Physics (pp. 403–415)
 */

export type PhysicsChapter21Module = 'notes' | 'numericals' | 'exercises' | 'important';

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

export const PHYSICS_CHAPTER21_METADATA = {
  chapterNumber: 21,
  chapterTitle: 'Potential, Potential Difference and Potential Energy',
  subject: 'Physics',
  grade: 11,
  textbookPageRange: 'pp. 403–415',
  totalSections: 7,
  totalWorkedExamples: 4,
  totalMcqs: 6,
  totalWrittenQuestions: 12,
  themeColor: '#0284c7',
};

export const PHYSICS_CHAPTER21_NOTES: PhysicsTheorySection[] = [
  {
    id: 'sec-21-1',
    sectionNumber: '21.1',
    title: 'Electric Potential and Potential Difference',
    summary:
      'Scalar concept of electrostatic potential, work done per unit test charge, and conservative property.',
    content: `Electrostatic force is conservative, which means the work done in moving a test charge between two points in an electrostatic field is completely independent of the path taken and depends solely on the initial and final endpoints.

### Definition of Electric Potential ($V$):
The electric potential $V$ at any point in an electrostatic field is defined as the work done per unit positive test charge by an external agent in bringing an infinitesimal test charge from infinity to that point against electrostatic forces:
$$V = \\frac{W_{\\infty \\to P}}{q_0}$$
- **Scalar Quantity:** Electric potential is a scalar, unlike the vector electric field $\\vec{E}$.
- **SI Unit:** Volt ($\\text{V}$), where $1\\text{ Volt} = 1\\text{ Joule per Coulomb} = 1\\text{ J C}^{-1}$.

### Electric Potential Difference ($\\Delta V$):
The potential difference between two points $A$ and $B$ is the work done per unit positive test charge in moving it from $A$ to $B$:
$$V_B - V_A = \\frac{W_{A \\to B}}{q_0}$$`,
    learningOutcomes: [
      'Define electric potential and potential difference with SI units',
      'Explain why electric potential is a scalar quantity',
      'Relate work done, charge, and potential difference: $W = q \\Delta V$',
    ],
  },
  {
    id: 'sec-21-2',
    sectionNumber: '21.2',
    title: 'Electric Potential Due to a Point Charge',
    summary:
      'Integral derivation of Coulomb potential $V = kQ/r$ from infinity to distance $r$.',
    content: `Consider a stationary point charge $+Q$ located at the origin $O$. To evaluate the potential at point $P$ at distance $r$ from $O$:

1. Place an infinitesimal positive test charge $+q_0$ at an intermediate distance $x$ from $O$.
2. The repulsive electrostatic force on $q_0$ is:
$$F = \\frac{1}{4 \\pi \\varepsilon_0} \\frac{Q q_0}{x^2}$$
3. Small work done by an external agent in moving $q_0$ through displacement $dx$ towards $O$ (against the field):
$$dW = -F dx = -\\frac{1}{4 \\pi \\varepsilon_0} \\frac{Q q_0}{x^2} dx$$
4. Total work done in bringing $q_0$ from infinity ($x = \\infty$) to distance $r$ ($x = r$):
$$W = \\int_\\infty^r -\\frac{Q q_0}{4 \\pi \\varepsilon_0 x^2} dx = -\\frac{Q q_0}{4 \\pi \\varepsilon_0} \\left[ -\\frac{1}{x} \\right]_\\infty^r = \\frac{1}{4 \\pi \\varepsilon_0} \\frac{Q q_0}{r}$$

Dividing by test charge $q_0$ yields the **electric potential due to a point charge**:
$$V = \\frac{W}{q_0} = \\frac{1}{4 \\pi \\varepsilon_0} \\frac{Q}{r}$$

- For a positive charge ($Q > 0$): $V$ is positive and decreases toward zero at infinity.
- For a negative charge ($Q < 0$): $V$ is negative.`,
    learningOutcomes: [
      'Derive the formula $V = \\frac{1}{4\\pi\\varepsilon_0}\\frac{Q}{r}$ using calculus integration',
      'Explain the sign convention for positive and negative source charges',
    ],
  },
  {
    id: 'sec-21-3',
    sectionNumber: '21.3',
    title: 'Electric Potential Energy of a System of Charges',
    summary:
      'Interaction energy of point charge pairs and work required to assemble charge configurations.',
    content: `The **electric potential energy** $U$ of a system of point charges is defined as the total work done by an external agent in assembling the charges from an initial state of infinite separation to their given final spatial positions:

### Two-Charge System:
For two point charges $q_1$ and $q_2$ separated by distance $r_{12}$:
$$U = \\frac{1}{4 \\pi \\varepsilon_0} \\frac{q_1 q_2}{r_{12}}$$

- **Like Charges ($q_1 q_2 > 0$):** $U > 0$. Work must be performed by an external agent against mutual repulsion to push them together.
- **Unlike Charges ($q_1 q_2 < 0$):** $U < 0$. Mutual attraction performs work, binding the charges into an energetically stable state (e.g., electron orbiting a proton).

### Multi-Charge System:
For a collection of $n$ point charges, the total potential energy is the sum over all unique interacting pairs:
$$U = \\sum_{i < j} \\frac{1}{4 \\pi \\varepsilon_0} \\frac{q_i q_j}{r_{ij}}$$`,
    learningOutcomes: [
      'Define electric potential energy of interacting charge systems',
      'Interpret the physical meaning of positive versus negative potential energy',
      'Calculate the total potential energy of multi-charge geometries',
    ],
  },
  {
    id: 'sec-21-4',
    sectionNumber: '21.4',
    title: 'Relation Between Electric Field and Electric Potential',
    summary:
      'Gradient formulation $E = -dV/dr$ and negative slope interpretation.',
    content: `Consider two closely spaced points $A$ and $B$ separated by distance $dr$ along an electric field $\\vec{E}$.

The electrostatic force on a test charge $+q_0$ is $\\vec{F} = q_0 \\vec{E}$.
Work done by the field in moving $q_0$ by $dr$:
$$dW = \\vec{F} \\cdot d\\vec{r} = q_0 E dr$$
The change in potential energy is $dU = -dW = -q_0 E dr$.
By definition, change in potential $dV = dU / q_0 = -E dr$.

Rearranging yields:
$$E = -\\frac{dV}{dr}$$

### Physical Interpretations:
1. The electric field $\\vec{E}$ at any point in space equals the **negative gradient of the electric potential** at that point.
2. The negative sign signifies that the direction of the electric field vector always points in the direction of **steepest decrease** of electric potential.
3. Units: This provides the fundamental equivalence between $1\\text{ N C}^{-1}$ and $1\\text{ V m}^{-1}$.`,
    learningOutcomes: [
      'Derive the relation $E = -dV/dr$ from first principles',
      'Explain the physical significance of the negative sign in $E = -dV/dr$',
      'Prove the equivalence between units $\\text{N C}^{-1}$ and $\\text{V m}^{-1}$',
    ],
  },
  {
    id: 'sec-21-5',
    sectionNumber: '21.5',
    title: 'Equipotential Surfaces & Properties',
    summary:
      'Surfaces of constant potential, perpendicularity to electric field lines, and work-free transport.',
    content: `An **equipotential surface** is any surface over which the electric potential has the exact same value at every single point ($V = \\text{constant}$).

### Crucial Properties of Equipotential Surfaces:
1. **Zero Work Done:** The work done in moving a test charge between any two points lying on the same equipotential surface is identically zero:
$$W = q \\Delta V = q (V_B - V_A) = 0$$
2. **Perpendicularity to Field Lines:** The electric field vector $\\vec{E}$ is everywhere perpendicular to the equipotential surface:
$$dW = q \\vec{E} \\cdot d\\vec{r} = q E dr \\cos\\theta = 0 \\implies \\cos\\theta = 0 \\implies \\theta = 90^\\circ$$
3. **No Intersection:** Two equipotential surfaces can never intersect. If they did, a single point would have two different values of potential, which is physically impossible.
4. **Spacing Indicates Field Strength:** Equipotential surfaces are closely spaced in regions of strong electric fields and widely separated in regions of weak fields ($dr = -dV/E$).

### Standard Geometries:
- **Point Charge:** Concentric spherical equipotential shells centered on the charge.
- **Uniform Field:** Equidistant planar surfaces perpendicular to the parallel field lines.`,
    learningOutcomes: [
      'Define an equipotential surface',
      'Prove that no work is done in moving a charge along an equipotential surface',
      'Prove that electric field lines are always normal to equipotential surfaces',
    ],
  },
  {
    id: 'sec-21-6',
    sectionNumber: '21.6',
    title: 'Graphical Interpretation of Potential and Field',
    summary:
      'Interpreting $V-r$ curves and $E-r$ graphs, slope relationships, and area integrals.',
    content: `The mathematical duality $E = -\\frac{dV}{dr}$ and $\\Delta V = -\\int E dr$ enables straightforward graphical transitions:

1. **Slope of $V$ vs $r$ Graph:**
   The negative of the tangent slope at any point on the electric potential-distance ($V-r$) curve yields the magnitude of the electric field $E$ at that location:
   $$E = -\\left(\\text{Slope of } V-r \\text{ graph}\\right)$$
   - Where $V$ is flat (constant), $E = 0$.
   - Where $V$ drops steeply, $E$ is strong.

2. **Area Under $E$ vs $r$ Graph:**
   The area under the electric field-distance ($E-r$) curve between two radii $r_1$ and $r_2$ represents the potential difference:
   $$\\Delta V = V_1 - V_2 = \\int_{r_1}^{r_2} E dr$$`,
    learningOutcomes: [
      'Deduce electric field from the negative slope of a potential-distance curve',
      'Calculate potential differences from the area under an electric field-distance graph',
    ],
  },
  {
    id: 'sec-21-7',
    sectionNumber: '21.7',
    title: 'Similarities Between Electric and Gravitational Fields',
    summary:
      'Comparison between Newton\'s gravitational field and Coulomb\'s electrostatic field.',
    content: `| Feature | Gravitational Field | Electrostatic Field |
| :--- | :--- | :--- |
| **Source** | Mass ($m$) | Electric Charge ($q$) |
| **Governing Law** | Newton: $F = G \\frac{m_1 m_2}{r^2}$ | Coulomb: $F = k \\frac{|q_1 q_2|}{r^2}$ |
| **Nature of Force** | Strictly Attractive | Attractive (unlike) or Repulsive (like) |
| **Medium Dependence** | Completely independent of medium | Strongly attenuated by dielectric medium ($1/\\varepsilon_r$) |
| **Field Strength** | $\\vec{g} = \\vec{F}/m = -\\frac{GM}{r^2}\\hat{r}$ | $\\vec{E} = \\vec{F}/q = \\frac{kQ}{r^2}\\hat{r}$ |
| **Potential** | $V_g = -\\frac{GM}{r}$ (always negative) | $V = \\frac{kQ}{r}$ (positive or negative) |
| **Gradient Relation** | $g = -\\frac{dV_g}{dr}$ | $E = -\\frac{dV}{dr}$ |
| **Conservative Nature** | Strictly Conservative | Strictly Conservative |`,
    learningOutcomes: [
      'Compare gravitational and electrostatic fields across source, force nature, and medium dependence',
      'Recognize structural similarities in potential gradient relations',
    ],
  },
];

export const PHYSICS_CHAPTER21_WORKED_EXAMPLES: PhysicsWorkedExample[] = [
  {
    id: 'ex-21-1',
    title: 'Zero Potential Points for Two Opposite Charges',
    problem:
      'Two point charges Q_1 = +3.0 × 10^-8 C and Q_2 = -2.0 × 10^-8 C are located 15 cm apart. At what points along the line joining the two charges is the electric potential zero?',
    given: {
      'Charge 1 ($Q_1$)': '+3.0 × 10^-8 C',
      'Charge 2 ($Q_2$)': '-2.0 × 10^-8 C',
      'Separation ($d$)': '15 cm',
    },
    formula: 'V_{\\text{total}} = \\frac{k Q_1}{r_1} + \\frac{k Q_2}{r_2} = 0',
    steps: [
      'Electric potential is a scalar, so potentials add algebraically: $V = k\\left(\\frac{Q_1}{r_1} + \\frac{Q_2}{r_2}\\right) = 0 \\implies \\frac{Q_1}{r_1} = -\\frac{Q_2}{r_2} = \\frac{|Q_2|}{r_2}$.',
      'Case 1: Point P lies BETWEEN the charges at distance x from Q1: $r_1 = x$ and $r_2 = 15 - x$.',
      '$$\\frac{3.0 \\times 10^{-8}}{x} = \\frac{2.0 \\times 10^{-8}}{15 - x} \\implies 3(15 - x) = 2x \\implies 45 - 3x = 2x \\implies 5x = 45 \\implies x = 9\\text{ cm}$$.',
      'Case 2: Point P lies on the EXTENDED line beyond the smaller charge Q2 at distance x from Q1: $r_1 = x$ and $r_2 = x - 15$.',
      '$$\\frac{3.0 \\times 10^{-8}}{x} = \\frac{2.0 \\times 10^{-8}}{x - 15} \\implies 3(x - 15) = 2x \\implies 3x - 45 = 2x \\implies x = 45\\text{ cm}$$.',
    ],
    result: 'x = 9 cm (between charges) and x = 45 cm (beyond Q2) from positive charge',
    explanation:
      'Because potential is scalar, there are two distinct points along the line where the positive potential from Q1 cancels the negative potential from Q2.',
  },
  {
    id: 'ex-21-2',
    title: 'Bohr Hydrogen Atom Potential and Energy Parameters',
    problem:
      'In the Bohr model of the hydrogen atom, an electron orbits a proton in a circular orbit of radius r = 0.53 × 10^-10 m. Calculate: (a) the electric potential at the electron orbit due to the proton, (b) the kinetic energy, and (c) the total bound orbital energy of the electron.',
    given: {
      'Proton charge ($e$)': '+1.60 × 10^-19 C',
      'Orbit radius ($r$)': '0.53 × 10^-10 m',
      'Constant ($k$)': '9.0 × 10^9 N m^2 C^-2',
    },
    formula: 'V = \\frac{ke}{r}, \\quad K = \\frac{1}{2} e V, \\quad E = -K = \\frac{1}{2} U',
    steps: [
      '(a) Electric potential due to proton: $V = \\frac{(9.0 \\times 10^9) \\times (1.60 \\times 10^{-19})}{0.53 \\times 10^{-10}} = \\frac{1.44 \\times 10^{-9}}{0.53 \\times 10^{-10}} = 27.17\\text{ V} \\approx 27.2\\text{ V}$.',
      '(b) Potential energy of electron: $U = -e V = -(1.60 \\times 10^{-19}\\text{ C}) \\times 27.17\\text{ V} = -4.35 \\times 10^{-18}\\text{ J} = -27.2\\text{ eV}$.',
      'Centripetal condition: $\\frac{m v^2}{r} = \\frac{k e^2}{r^2} \\implies K = \\frac{1}{2} m v^2 = \\frac{k e^2}{2r} = \\frac{1}{2} |U| = 13.6\\text{ eV} = 2.18 \\times 10^{-18}\\text{ J}$.',
      '(c) Total energy: $E = K + U = +13.6\\text{ eV} + (-27.2\\text{ eV}) = -13.6\\text{ eV} = -2.18 \\times 10^{-18}\\text{ J}$.',
    ],
    result: 'V = 27.2 V, K = 13.6 eV, E_total = -13.6 eV',
    explanation:
      'The negative total energy (-13.6 eV) signifies a bound quantum mechanical state requiring +13.6 eV of ionization energy to liberate.',
  },
  {
    id: 'ex-21-3',
    title: 'Potential Gradient and Field Strength Between Parallel Plates',
    problem:
      'Two flat parallel plates are separated by 6.8 mm and connected across a potential difference of 220 V. Calculate the electric field strength in the region between the plates.',
    given: {
      'Potential difference ($V$)': '220 V',
      'Plate separation ($d$)': '6.8 mm = 6.8 × 10^-3 m',
    },
    formula: 'E = \\frac{V}{d}',
    steps: [
      'In a uniform electric field, the potential gradient is constant: $E = \\frac{V}{d}$.',
      'Substitute values: $E = \\frac{220\\text{ V}}{6.8 \\times 10^{-3}\\text{ m}} \\approx 32,353\\text{ V m}^{-1} \\approx 3.24 \\times 10^4\\text{ V/m}$.',
    ],
    result: 'Electric Field E = 3.24 × 10^4 V/m (or N/C)',
    explanation:
      'A compact 6.8 mm gap across 220 V creates a strong electric field of over 32 kilovolts per metre.',
  },
  {
    id: 'ex-21-4',
    title: 'Final Velocity of an Electron Accelerated Across 1200 Volts',
    problem:
      'An electron is emitted from a hot filament and accelerated toward an anode maintained at a potential 1200 V positive relative to the filament. What is the speed of the electron when it strikes the anode?',
    given: {
      'Accelerating potential ($V$)': '1200 V',
      'Electron charge ($e$)': '1.60 × 10^-19 C',
      'Electron mass ($m$)': '9.11 × 10^-31 kg',
    },
    formula: '\\frac{1}{2} m v^2 = e V \\implies v = \\sqrt{\\frac{2 e V}{m}}',
    steps: [
      'By the conservation of energy, electrical potential energy lost equals kinetic energy gained: $\\frac{1}{2} m v^2 = e V$.',
      'Solve for velocity: $v = \\sqrt{\\frac{2 e V}{m}}$.',
      'Substitute values: $v = \\sqrt{\\frac{2 \\times (1.60 \\times 10^{-19}\\text{ C}) \\times 1200\\text{ V}}{9.11 \\times 10^{-31}\\text{ kg}}} = \\sqrt{\\frac{3.84 \\times 10^{-16}}{9.11 \\times 10^{-31}}} = \\sqrt{4.215 \\times 10^{14}} \\approx 2.05 \\times 10^7\\text{ m s}^{-1}$.',
    ],
    result: 'Final Speed v = 2.05 × 10^7 m/s (approx 6.8% speed of light)',
    explanation:
      'An accelerating voltage of 1.2 kV accelerates the lightweight electron to over 20,000 kilometres per second.',
  },
];

export const PHYSICS_CHAPTER21_MCQS: PhysicsMcq[] = [
  {
    id: 'mcq-21-1',
    questionNumber: 1,
    question: 'The electric field between two charged plates is known to be 650 N/C. If the distance between the plates is 12 cm, what is the potential difference between the plates?',
    choices: ['54 V', '78 V', '4500 V', '7800 V'],
    correctIndex: 1, // B (78 V)
    explanation:
      'For a uniform field between plates: V = E * d = 650 N/C * 0.12 m = 78 V.',
  },
  {
    id: 'mcq-21-2',
    questionNumber: 2,
    question: 'A diagram depicts uniform, parallel, and equidistant field lines in a region of space. Which type of field could this represent?',
    choices: [
      'could only be a gravitational field',
      'could only be a magnetic field',
      'could only be an electric field',
      'could be any one of gravitational, magnetic or electric fields',
    ],
    correctIndex: 3, // D
    explanation:
      'Any uniform field—whether gravitational (near Earth surface), magnetic (inside a long solenoid), or electric (between parallel capacitor plates)—is geometrically depicted by straight, parallel, equidistant lines of force.',
  },
  {
    id: 'mcq-21-3',
    questionNumber: 3,
    question: 'A +0.2 μC charge is situated at a point in an electric field. What happens if that charge is replaced by a +0.4 μC charge?',
    choices: [
      'The electric potential doubles, but the electric potential energy stays the same.',
      'The electric potential stays the same, but the electric potential energy doubles.',
      'Both the electric potential and electric potential energy double.',
      'Both the electric potential and electric potential energy stay the same.',
    ],
    correctIndex: 1, // B
    explanation:
      'Electric potential V is a property of the source field and location, independent of the test charge placed there (V stays constant). Potential energy is U = qV; doubling the test charge from +0.2 μC to +0.4 μC doubles the potential energy U.',
  },
  {
    id: 'mcq-21-4',
    questionNumber: 4,
    question: 'Which of the following statements is valid regarding electric field and potential?',
    choices: [
      'If the potential at a particular point is zero, the field at that point must be zero.',
      'If the field at a particular point is zero, the potential at that point must be zero.',
      'If the field throughout a particular region is constant, the potential throughout that region must be zero.',
      'If the potential throughout a particular region is constant, the field throughout that region must be zero.',
    ],
    correctIndex: 3, // D
    explanation:
      'By E = -dV/dr, if potential V is constant throughout a region, dV/dr = 0, which guarantees that the electric field E is identically zero throughout that region (e.g. inside a hollow charged conductor).',
  },
  {
    id: 'mcq-21-5',
    questionNumber: 5,
    question: 'Two identical positive charges are placed near each other. At the point halfway between the two charges:',
    choices: [
      'the electric field is zero and the potential is positive.',
      'the electric field is zero and the potential is zero.',
      'the electric field is not zero and the potential is positive.',
      'the electric field is not zero and the potential is zero.',
    ],
    correctIndex: 0, // A
    explanation:
      'Electric field is a vector: at the midpoint, the two equal and opposite vectors cancel completely (E = 0). Potential is a scalar: both positive charges contribute positive scalars that add to a non-zero positive potential V = 2kQ / r > 0.',
  },
  {
    id: 'mcq-21-6',
    questionNumber: 6,
    question: 'A proton and an electron are in a constant electric field created by oppositely charged plates. Which particle experiences the larger electric force?',
    choices: [
      'The proton.',
      'The electron.',
      'Neither—there is no force.',
      'The magnitude of the force is the same for both and in the same direction.',
      'The magnitude of the force is the same for both but in opposite directions.',
    ],
    correctIndex: 4, // E
    explanation:
      'Both particles carry the exact same magnitude of charge |q| = e = 1.6 × 10^-19 C, so force magnitude |F| = eE is identical. Because they have opposite signs, the positive proton is pushed along the field while the negative electron is pushed opposite to the field.',
  },
];

export const PHYSICS_CHAPTER21_EXERCISES_WRITTEN: PhysicsWrittenQuestion[] = [
  {
    id: 'q-21-1',
    questionNumber: 1,
    category: 'Theoretical',
    title: 'Test Charge Dimensions and Polarity Convention',
    prompt:
      'Answer the following conceptual questions on the definition of test charges in electric field measurements:',
    subparts: [
      {
        label: '(a)',
        prompt: 'Explain why the test charges we use when measuring electric fields must be small.',
        answer:
          'A test charge must be vanishingly small ($q_0 \\to 0$) so that its own electric field does not exert significant forces on the source charges, thereby preventing any redistribution of charges or distortion of the original electric field under investigation.',
      },
      {
        label: '(b)',
        prompt: 'When determining an electric field, must we use a positive test charge, or would a negative one do as well? Explain.',
        answer:
          'A negative test charge would work just as well physically. By definition, $\\vec{E} = \\vec{F} / q$. If a negative test charge is used, it experiences a force in the direction opposite to $\\vec{E}$, but dividing $\\vec{F}$ by the negative scalar $q$ mathematically yields the exact same vector direction for $\\vec{E}$. Using a positive test charge is simply an international sign convention.',
      },
    ],
    answer: 'Complete answers on test charge perturbation limits and charge sign invariance in field definitions.',
  },
  {
    id: 'q-21-2',
    questionNumber: 2,
    category: 'Theoretical',
    title: 'Non-Intersection of Field Lines and Work on Equipotential Surfaces',
    prompt:
      'Answer the following fundamental conceptual questions on field lines and equipotential surfaces:',
    subparts: [
      {
        label: '(a)',
        prompt: 'Why can electric field lines never cross?',
        answer:
          'The tangent to a field line indicates the unique direction of the electric field vector $\\vec{E}$ at that point. If two field lines crossed, two different tangents could be drawn at the intersection point, implying two contradictory directions of electric field at the same location, which is physically impossible.',
      },
      {
        label: '(b)',
        prompt: 'If two points are at the same potential, does this mean that no net work is done in moving a test charge from one to the other? Does this imply that no force is exerted? Explain.',
        answer:
          'Yes, no net work is done because $W = q \\Delta V = q (V_B - V_A) = 0$. However, this does NOT mean that no force is exerted. An electrostatic force $\\vec{F} = q \\vec{E}$ acts on the charge throughout the displacement, but because the electric field is perpendicular to the equipotential displacement at every point ($\\vec{F} \\perp d\\vec{r}$), the dot product $dW = \\vec{F} \\cdot d\\vec{r} = F dr \\cos 90^\\circ = 0$.',
      },
    ],
    answer: 'Complete explanations of field line uniqueness and perpendicular work cancellation on equipotentials.',
  },
  {
    id: 'q-21-3',
    questionNumber: 3,
    category: 'Theoretical',
    title: 'Positions of Zero Potential for Q and 2Q Charges',
    prompt:
      'Given two point charges Q and 2Q separated by distance d along a straight line, is there a point where the electric potential is zero when their signs are (a) opposite, (b) the same? State roughly where this point will be.',
    subparts: [
      {
        label: '(a)',
        prompt: 'Determine the points of zero potential when the charges have OPPOSITE signs (+Q and -2Q).',
        answer:
          'Yes, two zero-potential points exist: (1) Between the charges: closer to the smaller magnitude charge $Q$, at $x = d/3$ from $Q$. (2) On the external line beyond the smaller charge $Q$: at a distance $x = d$ outside $Q$ (i.e. $2d$ from $-2Q$), because $kQ/d + k(-2Q)/(2d) = 0$.',
      },
      {
        label: '(b)',
        prompt: 'Determine the points of zero potential when the charges have the SAME sign (+Q and +2Q).',
        answer:
          'No finite point of zero potential exists. Because both charges have the same sign, their scalar potentials are both positive everywhere: $V = kQ/r_1 + 2kQ/r_2 > 0$. The potential only reaches zero at infinity ($r \\to \\infty$).',
      },
    ],
    answer: 'Complete derivation of zero-potential locations for opposite versus same-sign charge pairs.',
  },
  {
    id: 'q-21-4',
    questionNumber: 4,
    category: 'Theoretical',
    title: 'Motion of Charges in Field and Potential Energy Variation',
    prompt:
      'Answer the following questions on how positive and negative charges move in electric fields and how their potential energies change:',
    subparts: [
      {
        label: '(a)',
        prompt: 'If a negative charge is initially at rest in an electric field, will it move toward a region of higher potential or lower potential? How does its potential energy change?',
        answer:
          'A negative charge experiences an electric force $\\vec{F} = -e \\vec{E}$ directed opposite to the field lines. Since electric field lines point from higher potential to lower potential, the negative charge accelerates toward the region of HIGHER potential. As it gains kinetic energy, its electric potential energy DECREASES ($\\,\\Delta U = q \\Delta V < 0\\,$ since $q < 0$ and $\\Delta V > 0$).',
      },
      {
        label: '(b)',
        prompt: 'What happens to a positive charge initially at rest in an electric field? How does its potential energy change?',
        answer:
          'A positive charge experiences a force $\\vec{F} = +q \\vec{E}$ along the field lines, accelerating toward the region of LOWER potential. Its electric potential energy DECREASES as it speeds up ($\\,\\Delta U = q \\Delta V < 0\\,$ since $q > 0$ and $\\Delta V < 0$). In both cases, free particles naturally move so as to minimize their potential energy.',
      },
    ],
    answer: 'Complete physical reasoning showing that both positive and negative charges naturally decrease their potential energy.',
  },
  {
    id: 'q-21-5',
    questionNumber: 5,
    category: 'Theoretical',
    title: 'Distinctions: Potential vs Field, and Potential vs Potential Energy',
    prompt:
      'State clearly the differences: (a) between electric potential and electric field, and (b) between electric potential and electric potential energy.',
    subparts: [
      {
        label: '(a)',
        prompt: 'Distinguish between electric potential and electric field.',
        answer:
          'Electric field $\\vec{E}$ is a VECTOR quantity representing the electrostatic force per unit test charge ($F/q_0$), having units of $\\text{N/C}$ or $\\text{V/m}$. Electric potential $V$ is a SCALAR quantity representing the work done per unit test charge in bringing it from infinity ($W/q_0$), having units of Volts ($\\text{J/C}$). They are related by the gradient $E = -dV/dr$.',
      },
      {
        label: '(b)',
        prompt: 'Distinguish between electric potential and electric potential energy.',
        answer:
          'Electric potential $V$ is a characteristic of the source field at a point in space, independent of any test charge placed there (measured in Volts). Electric potential energy $U = qV$ is an interaction property of the entire system of charges, depending directly on the magnitude and sign of the charge $q$ positioned at that point (measured in Joules).',
      },
    ],
    answer: 'Complete rigorous distinctions between vector and scalar field representations and energy concepts.',
  },
  {
    id: 'q-21-6',
    questionNumber: 6,
    category: 'Theoretical',
    title: 'Electron Speed Scaling with Accelerating Potential',
    prompt:
      'An electron is accelerated from rest by a potential difference of 0.10 V. How much greater would its final speed be if it is accelerated with four times as much voltage? Explain. [2 times greater]',
    given: {
      'Initial voltage ($V_1$)': '0.10 V',
      'New voltage ($V_2$)': '4 V_1 = 0.40 V',
    },
    formula: '\\frac{1}{2} m v^2 = e V \\implies v = \\sqrt{\\frac{2eV}{m}} \\propto \\sqrt{V}',
    steps: [
      'The kinetic energy gained from rest equals the electrical work done: $K = \\frac{1}{2} m v^2 = e V$.',
      'Solving for velocity: $v = \\sqrt{\\frac{2 e V}{m}}$, showing that $v \\propto \\sqrt{V}$.',
      'When the accelerating voltage is quadrupled ($V_2 = 4 V_1$):',
      '$$\\frac{v_2}{v_1} = \\sqrt{\\frac{V_2}{V_1}} = \\sqrt{\\frac{4 V_1}{V_1}} = \\sqrt{4} = 2$$',
      'Therefore, the final speed of the electron will be exactly twice (2 times) as great.',
    ],
    result: 'v2 = 2 × v1 (speed doubles)',
    answer:
      'The speed is proportional to the square root of voltage (v ∝ √V), so quadrupling the voltage doubles the electron speed.',
  },
  {
    id: 'q-21-7',
    questionNumber: 7,
    category: 'Theoretical',
    title: 'Midpoint of Two Equal Positive Charges',
    prompt:
      'Is there a point along the line joining two equal positive charges where the electric field is zero? Where the electric potential is zero? Explain.',
    subparts: [
      {
        label: '(a)',
        prompt: 'Is there a point where the electric field is zero?',
        answer:
          'Yes, at the exact midpoint halfway between the two equal positive charges, the electric field is zero ($\\vec{E} = 0$). Because electric field is a vector, the two equal and opposite field vectors $\\vec{E}_1$ and $\\vec{E}_2$ cancel completely.',
      },
      {
        label: '(b)',
        prompt: 'Is there a point where the electric potential is zero?',
        answer:
          'No, the electric potential is NOT zero anywhere at a finite distance. Because electric potential is a scalar, both positive charges contribute positive values ($V = kQ/r_1 + kQ/r_2 > 0$). At the midpoint, the potential has a non-zero positive value: $V = \\frac{4kQ}{d} > 0$. Potential only approaches zero as $r \\to \\infty$.',
      },
    ],
    answer: 'Complete answers clarifying that the midpoint has zero electric field but a positive non-zero potential.',
  },
  {
    id: 'q-21-8',
    questionNumber: 8,
    category: 'Theoretical',
    title: 'Counter-Examples: V = 0 vs E = 0',
    prompt:
      'If V = 0 at a point in space, must E = 0 there? If E = 0 at some point, must V = 0 at that point? Explain and provide clear physical examples for each.',
    subparts: [
      {
        label: '(a)',
        prompt: 'If V = 0 at a point, must E = 0 there? Explain with an example.',
        answer:
          'No. $E$ depends on the spatial rate of change of potential ($E = -dV/dr$), not the absolute value of $V$. Example: At the midpoint of an electric dipole ($+q$ and $-q$), the potential is zero ($V = kq/a - kq/a = 0$), yet the electric field is non-zero and points strongly from positive to negative: $E = 2kq/a^2 \\neq 0$.',
      },
      {
        label: '(b)',
        prompt: 'If E = 0 at a point, must V = 0 at that point? Explain with an example.',
        answer:
          'No. If $E = 0$, it only means the potential is spatially constant ($dV/dr = 0$). Example: Everywhere inside a uniformly charged conducting spherical shell of radius $R$ and charge $Q$, the electric field is zero ($E = 0$), but the potential is non-zero and equal to the surface potential: $V = \\frac{1}{4\\pi\\varepsilon_0}\\frac{Q}{R} \\neq 0$.',
      },
    ],
    answer: 'Complete conceptual proofs and physical counter-examples for the independence of V and E.',
  },
  {
    id: 'q-21-9',
    questionNumber: 9,
    category: 'Theoretical',
    title: 'Sign Significance of Potential Energy for Like vs Unlike Charges',
    prompt:
      'Is the electric potential energy of two isolated unlike charges positive or negative? What about two like charges? What is the physical significance of the sign in each case?',
    subparts: [
      {
        label: '(a)',
        prompt: 'Explain the potential energy of unlike charges.',
        answer:
          'For two unlike charges ($+q_1$ and $-q_2$), the potential energy is NEGATIVE: $U = -\\frac{k q_1 q_2}{r} < 0$. The negative sign indicates a stable, bound state where mutual attraction holds the charges together; external positive work must be supplied to separate them to infinity.',
      },
      {
        label: '(b)',
        prompt: 'Explain the potential energy of like charges.',
        answer:
          'For two like charges, the potential energy is POSITIVE: $U = +\\frac{k q_1 q_2}{r} > 0$. The positive sign signifies an unstable, mutually repelling state; positive work was performed by an external agent to force the repelling charges together from infinity.',
      },
    ],
    answer: 'Complete thermodynamic and mechanical explanations of potential energy sign conventions.',
  },
  {
    id: 'q-21-10',
    questionNumber: 10,
    category: 'Numerical',
    title: 'Work Done Moving a -7.7 μC Charge Across +65 V',
    prompt:
      'How much work does the electric field do in moving a -7.7 μC charge from ground (0 V) to a point whose potential is +65 V higher? [+5.0 × 10^-4 J]',
    given: {
      'Charge ($q$)': '-7.7 μC = -7.7 × 10^-6 C',
      'Initial potential ($V_i$)': '0 V (ground)',
      'Final potential ($V_f$)': '+65 V',
    },
    formula: 'W_{\\text{field}} = -\\Delta U = -q (V_f - V_i)',
    steps: [
      'The work done by the electric field equals the negative change in potential energy: $W_{\\text{field}} = -\\Delta U = -q \\Delta V$.',
      'Potential difference: $\\Delta V = V_f - V_i = +65\\text{ V} - 0\\text{ V} = +65\\text{ V}$.',
      'Calculate work done: $W_{\\text{field}} = -(-7.7 \\times 10^{-6}\\text{ C}) \\times (+65\\text{ V}) = +(7.7 \\times 10^{-6}) \\times 65 = +5.005 \\times 10^{-4}\\text{ J} \\approx +5.0 \\times 10^{-4}\\text{ J}$.',
      'The positive sign indicates that the electric field naturally accelerates the negative charge toward the higher potential.',
    ],
    result: 'W_field = +5.0 × 10^-4 J',
    answer:
      'The electric field performs +5.0 × 10^-4 J of positive work in moving the negative charge to the higher potential.',
  },
  {
    id: 'q-21-11',
    questionNumber: 11,
    category: 'Numerical',
    title: 'Stopping Potential for an Electron (v = 6.0 × 10^5 m/s)',
    prompt:
      'What potential difference is needed to bring an electron to rest that has an initial velocity of 6.0 × 10^5 m/s? [1.02 V]',
    given: {
      'Initial velocity ($v$)': '6.0 × 10^5 m s^-1',
      'Electron mass ($m$)': '9.11 × 10^-31 kg',
      'Electron charge ($e$)': '1.60 × 10^-19 C',
    },
    formula: 'e V_0 = \\frac{1}{2} m v^2 \\implies V_0 = \\frac{m v^2}{2e}',
    steps: [
      'By conservation of energy, the kinetic energy of the electron is completely converted into potential energy: $\\frac{1}{2} m v^2 = e V_0$.',
      'Solve for stopping potential: $V_0 = \\frac{m v^2}{2e}$.',
      'Numerator: $m v^2 = (9.11 \\times 10^{-31}) \\times (6.0 \\times 10^5)^2 = 9.11 \\times 10^{-31} \\times 3.60 \\times 10^{11} = 3.280 \\times 10^{-19}\\text{ J}$.',
      'Denominator: $2e = 2 \\times 1.602 \\times 10^{-19} = 3.204 \\times 10^{-19}\\text{ C}$.',
      'Divide: $V_0 = \\frac{3.280 \\times 10^{-19}}{3.204 \\times 10^{-19}} \\approx 1.024\\text{ V} \\approx 1.02\\text{ V}$.',
    ],
    result: 'Stopping Potential V_0 = 1.02 V',
    answer:
      'A retarding potential difference of 1.02 V is required to bring the electron to a complete halt.',
  },
  {
    id: 'q-21-12',
    questionNumber: 12,
    category: 'Numerical',
    title: 'Accelerating Voltage for Proton to Touch a Silicon Nucleus',
    prompt:
      'How much voltage must be used to accelerate a proton (radius 1.2 × 10^-15 m) so that it has sufficient energy to just "touch" a silicon nucleus (charge +14e, radius 2.6 × 10^-15 m)? [5.3 MV]',
    given: {
      'Proton radius ($r_p$)': '1.2 × 10^-15 m',
      'Silicon nucleus radius ($r_{\\text{Si}}$)': '2.6 × 10^-15 m',
      'Silicon charge ($Q$)': '+14e = 14 × 1.60 × 10^-19 C',
      'Proton charge ($q$)': '+e = 1.60 × 10^-19 C',
    },
    formula: 'e V = \\frac{1}{4\\pi\\varepsilon_0} \\frac{q Q}{r_{\\text{touch}}} \\implies V = \\frac{k (14e)}{r_p + r_{\\text{Si}}}',
    steps: [
      'Center-to-center touching distance: $r = r_p + r_{\\text{Si}} = (1.2 + 2.6) \\times 10^{-15}\\text{ m} = 3.8 \\times 10^{-15}\\text{ m}$.',
      'At closest approach, kinetic energy gained from accelerating voltage $V$ equals Coulomb potential energy: $e V = \\frac{k (e)(14e)}{r} \\implies V = \\frac{14 k e}{r}$.',
      'Numerator: $14 \\times (9.0 \\times 10^9) \\times (1.602 \\times 10^{-19}) = 2.0185 \\times 10^{-8}\\text{ V m}$.',
      'Denominator: $3.8 \\times 10^{-15}\\text{ m}$.',
      'Calculate voltage: $V = \\frac{2.0185 \\times 10^{-8}}{3.8 \\times 10^{-15}} \\approx 5.31 \\times 10^6\\text{ V} = 5.3\\text{ MV}$.',
    ],
    result: 'Accelerating Voltage V = 5.3 MV (5.3 × 10^6 V)',
    answer:
      'An accelerating potential of 5.3 million volts (5.3 MV) is required to overcome the Coulomb barrier and touch the silicon nucleus.',
  },
];

export const PHYSICS_CHAPTER21_PROJECT_WORK = {
  projectNumber: '21.1',
  title: 'Equipotential Line Mapping and Gradient Profiling',
  instructions:
    'Construct an experimental equipotential contour map using a conductive graphite sheet or water tray with point and plane electrodes. Measure potentials at grid intersections and calculate the local electric field using numerical potential gradients $E = -\\Delta V / \\Delta x$.',
  apparatus: [
    'Teledeltos conductive paper or shallow electrolyte tray',
    'DC power supply (12 V) and connecting leads',
    'Cylindrical point electrodes and parallel bar electrodes',
    'High-impedance digital multimeter with sharp sensing needle probe',
    'Millimetre graph overlay sheet',
  ],
  methodology:
    'Mark 2V, 4V, 6V, 8V, and 10V equipotential lines across the grid. At three selected test locations, measure the perpendicular spacing $\\Delta r$ between adjacent equipotentials and compute $E = 2\\text{ V} / \\Delta r$. Compare the measured values with theoretical Coulomb field predictions.',
  precautions:
    'Hold the sensing probe lightly perpendicular to the surface without puncturing or scratching the conductive graphite layer.',
};

export const PHYSICS_CHAPTER21_REVISION_CONCEPTS: PhysicsRevisionCard[] = [
  {
    id: 'rev-21-1',
    title: 'Point Charge Potential (V = kQ/r)',
    category: 'Core Formula',
    content: `$$V = \\frac{1}{4 \\pi \\varepsilon_0} \\frac{Q}{r}$$
- Scalar quantity: add algebraically with signs ($+Q$ gives positive $V$, $-Q$ gives negative $V$).
- Decreases as $1/r$ (compared to $E \\propto 1/r^2$).
- Reference zero potential is chosen at infinity ($V_\\infty = 0$).`,
    boardExamRelevance:
      'Essential formula for finding null potential points and superposition calculations.',
  },
  {
    id: 'rev-21-2',
    title: 'Electric Field as Negative Potential Gradient',
    category: 'Differential Relation',
    content: `$$E = -\\frac{dV}{dr}$$
- Vector $\\vec{E}$ points in the direction of steepest potential decrease.
- Negative sign indicates motion along field lines reduces electric potential.
- $1\\text{ N C}^{-1} \\equiv 1\\text{ V m}^{-1}$.`,
    boardExamRelevance:
      'High-probability derivation and conceptual problem in board exams.',
  },
  {
    id: 'rev-21-3',
    title: 'Equipotential Surface Rules',
    category: 'Geometric Principles',
    content: `1. $V = \\text{const} \\implies W = q\\Delta V = 0$.
2. $\\vec{E} \\perp$ equipotential surface everywhere.
3. Spacing $\\Delta r = -\\Delta V / E$: lines are closer where field is stronger.
4. Two equipotentials never intersect.`,
    boardExamRelevance:
      'Standard 2-mark conceptual question asking students to state two properties.',
  },
  {
    id: 'rev-21-4',
    title: 'Potential Energy & Bound Systems',
    category: 'Energy Formulations',
    content: `$$U = \\frac{1}{4 \\pi \\varepsilon_0} \\frac{q_1 q_2}{r}$$
- Unlike charges: $U < 0$ (Bound, attractive state).
- Like charges: $U > 0$ (Repulsive state).
- In hydrogen atom: $U = -27.2\\text{ eV}, K = 13.6\\text{ eV}, E_{\\text{total}} = -13.6\\text{ eV}$.`,
    boardExamRelevance:
      'Fundamental bridge between electrostatics and atomic physics in Chapter 25.',
  },
  {
    id: 'rev-21-5',
    title: 'Electric vs Gravitational Comparison',
    category: 'Cross-Topic Synthesis',
    content: `| Feature | Gravitation | Electrostatics |
|---|---|---|
| Force | $G m_1 m_2 / r^2$ | $k q_1 q_2 / r^2$ |
| Nature | Attractive only | Attractive or Repulsive |
| Medium | Invariant | Attenuated ($F/\\varepsilon_r$) |
| Potential | $-GM/r$ ($< 0$) | $kQ/r$ ($\\pm$) |`,
    boardExamRelevance:
      'Standard 3-mark comparative question in NEB physics syllabus.',
  },
];
