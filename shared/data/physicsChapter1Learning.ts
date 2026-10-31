// Grade 11 Physics Chapter 1: Physical Quantities Learning Content
// Master CDC Curriculum & 2024 First Edition Textbook Alignment (Curriculum Development Centre, Sanothimi)

export type PhysicsChapter1Module = 'notes' | 'numericals' | 'exercises' | 'important';

export interface PhysicsSection {
  id: string;
  title: string;
  sectionNumber: string;
  learningOutcomes: string[];
  visualId?: string;
  summary: string;
  content: string;
}

export interface PhysicsWorkedExample {
  id: string;
  title: string;
  problem: string;
  given?: Record<string, string>;
  required?: string;
  formula?: string;
  steps: string[];
  result: string;
  explanation: string;
  note?: string;
}

export interface PhysicsMcq {
  id: string;
  questionNumber: number;
  question: string;
  choices: string[];
  correctIndex: number;
  explanation: string;
  ruleCitation?: string;
}

export interface PhysicsQuestionSubpart {
  label: string;
  prompt: string;
  answer: string;
  steps?: string[];
  result?: string;
  note?: string;
}

export interface PhysicsWrittenQuestion {
  id: string;
  questionNumber: number;
  category: 'diagram' | 'structured' | 'numerical' | 'derivation' | 'conversion';
  title: string;
  prompt: string;
  diagramId?: string;
  given?: Record<string, string>;
  required?: string;
  formula?: string;
  steps?: string[];
  result?: string;
  answer?: string;
  explanation?: string;
  subparts?: PhysicsQuestionSubpart[];
  sourceNote?: string;
}

export interface DimensionalQuantity {
  sn: number;
  quantity: string;
  formula: string;
  dimensionalFormula: string;
  siUnit: string;
  notes?: string;
}

export const PHYSICS_CHAPTER1_METADATA = {
  subjectId: 'g11-sci-physics',
  chapterId: 'g11-phy-c01',
  chapterNumber: 1,
  title: 'Physical Quantities',
  nepaliTitle: 'भौतिक परिमाणहरू',
  curriculumCode: 'Phy. 101',
  textbookEdition: 'CDC First Edition 2024 / Feedback Copy',
  totalSections: 6,
  totalWorkedExamples: 8,
  totalExerciseQuestions: 21,
  totalMcqs: 10,
  estimatedStudyTimeMinutes: 120,
};

// ============================================================================
// 35 DIMENSIONAL FORMULAS (Table 1.2 from CDC Textbook)
// ============================================================================
export const PHYSICS_CHAPTER1_DIMENSIONS_TABLE: DimensionalQuantity[] = [
  { sn: 1, quantity: 'Area', formula: 'length × breadth', dimensionalFormula: '[L^2]', siUnit: 'm^2' },
  { sn: 2, quantity: 'Volume', formula: 'length × breadth × height', dimensionalFormula: '[L^3]', siUnit: 'm^3' },
  { sn: 3, quantity: 'Density', formula: 'mass / volume', dimensionalFormula: '[M L^{-3}]', siUnit: 'kg m^{-3}' },
  { sn: 4, quantity: 'Specific gravity', formula: 'density of substance / density of water', dimensionalFormula: '[M^0 L^0 T^0]', siUnit: 'Dimensionless (no unit)' },
  { sn: 5, quantity: 'Frequency', formula: 'cycles / time', dimensionalFormula: '[T^{-1}]', siUnit: 'Hz (s^{-1})' },
  { sn: 6, quantity: 'Angle', formula: 'arc / radius', dimensionalFormula: '[M^0 L^0 T^0]', siUnit: 'rad (dimensionless)' },
  { sn: 7, quantity: 'Speed', formula: 'distance / time', dimensionalFormula: '[L T^{-1}]', siUnit: 'm s^{-1}' },
  { sn: 8, quantity: 'Velocity', formula: 'displacement / time', dimensionalFormula: '[L T^{-1}]', siUnit: 'm s^{-1}' },
  { sn: 9, quantity: 'Acceleration', formula: 'velocity / time', dimensionalFormula: '[L T^{-2}]', siUnit: 'm s^{-2}' },
  { sn: 10, quantity: 'Linear momentum', formula: 'mass × velocity', dimensionalFormula: '[M L T^{-1}]', siUnit: 'kg m s^{-1}' },
  { sn: 11, quantity: 'Force', formula: 'mass × acceleration', dimensionalFormula: '[M L T^{-2}]', siUnit: 'N (kg m s^{-2})' },
  { sn: 12, quantity: 'Impulse', formula: 'force × time', dimensionalFormula: '[M L T^{-1}]', siUnit: 'N s (kg m s^{-1})' },
  { sn: 13, quantity: 'Weight', formula: 'mass × acceleration due to gravity (mg)', dimensionalFormula: '[M L T^{-2}]', siUnit: 'N' },
  { sn: 14, quantity: 'Work or Energy', formula: 'force × displacement', dimensionalFormula: '[M L^2 T^{-2}]', siUnit: 'J (N m)' },
  { sn: 15, quantity: 'Power', formula: 'work / time', dimensionalFormula: '[M L^2 T^{-3}]', siUnit: 'W (J s^{-1})' },
  { sn: 16, quantity: 'Pressure', formula: 'force / area', dimensionalFormula: '[M L^{-1} T^{-2}]', siUnit: 'Pa (N m^{-2})' },
  { sn: 17, quantity: 'Angular Velocity', formula: 'angular displacement / time (θ / t)', dimensionalFormula: '[T^{-1}]', siUnit: 'rad s^{-1}' },
  { sn: 18, quantity: 'Angular Acceleration', formula: 'angular velocity / time (ω / t)', dimensionalFormula: '[T^{-2}]', siUnit: 'rad s^{-2}' },
  { sn: 19, quantity: 'Gravitational Constant (G)', formula: 'F r^2 / (M m)', dimensionalFormula: '[M^{-1} L^3 T^{-2}]', siUnit: 'N m^2 kg^{-2} (m^3 kg^{-1} s^{-2})' },
  { sn: 20, quantity: 'Gravitational Field Strength', formula: 'force / mass', dimensionalFormula: '[L T^{-2}]', siUnit: 'N kg^{-1} (m s^{-2})' },
  { sn: 21, quantity: 'Gravitational Potential', formula: 'work / mass', dimensionalFormula: '[L^2 T^{-2}]', siUnit: 'J kg^{-1}' },
  { sn: 22, quantity: 'Stress', formula: 'restoring force / area', dimensionalFormula: '[M L^{-1} T^{-2}]', siUnit: 'N m^{-2} (Pa)' },
  { sn: 23, quantity: 'Strain', formula: 'change in dimension / original dimension', dimensionalFormula: '[M^0 L^0 T^0]', siUnit: 'Dimensionless (no unit)' },
  { sn: 24, quantity: 'Modulus of Elasticity', formula: 'stress / strain', dimensionalFormula: '[M L^{-1} T^{-2}]', siUnit: 'N m^{-2} (Pa)' },
  { sn: 25, quantity: 'Surface Tension', formula: 'force / length', dimensionalFormula: '[M L^0 T^{-2}]', siUnit: 'N m^{-1} (kg s^{-2})' },
  { sn: 26, quantity: 'Velocity Gradient', formula: 'dv / dx', dimensionalFormula: '[T^{-1}]', siUnit: 's^{-1}' },
  { sn: 27, quantity: 'Coefficient of Viscosity (η)', formula: 'F / (A × (dv/dx))', dimensionalFormula: '[M L^{-1} T^{-1}]', siUnit: 'N s m^{-2} (kg m^{-1} s^{-1} or Pa s)' },
  { sn: 28, quantity: 'Torque / Couple / Moment of force', formula: 'force × perpendicular distance', dimensionalFormula: '[M L^2 T^{-2}]', siUnit: 'N m' },
  { sn: 29, quantity: 'Coefficient of Linear Expansion (α)', formula: 'ΔL / (L_0 × Δθ)', dimensionalFormula: '[K^{-1}]', siUnit: 'K^{-1}' },
  { sn: 30, quantity: 'Specific Heat Capacity (s)', formula: 'Q / (m × Δθ)', dimensionalFormula: '[L^2 T^{-2} K^{-1}]', siUnit: 'J kg^{-1} K^{-1}' },
  { sn: 31, quantity: 'Latent Heat (L)', formula: 'Q / m', dimensionalFormula: '[L^2 T^{-2}]', siUnit: 'J kg^{-1}' },
  { sn: 32, quantity: 'Coefficient of Thermal Conductivity (K)', formula: '(Q × dx) / (t × A × dθ)', dimensionalFormula: '[M L T^{-3} K^{-1}]', siUnit: 'W m^{-1} K^{-1}' },
  { sn: 33, quantity: 'Stefan constant (σ)', formula: 'E / (t × A × T^4)', dimensionalFormula: '[M T^{-3} K^{-4}]', siUnit: 'W m^{-2} K^{-4}', notes: 'Book prints Q/T^4 shorthand; standard radiation rate gives [M T^{-3} K^{-4}].' },
  { sn: 34, quantity: 'Universal Gas Constant (R)', formula: 'P V / (n T)', dimensionalFormula: '[M L^2 T^{-2} K^{-1} mol^{-1}]', siUnit: 'J mol^{-1} K^{-1}', notes: 'Book writes [L^2 T^{-2} K^{-1} N^{-1}] where N represents mole or amount of substance.' },
  { sn: 35, quantity: 'Electric Charge (Q)', formula: 'electric current × time (I × t)', dimensionalFormula: '[T A] or [T^1 I^1]', siUnit: 'C (A s)' },
];

// ============================================================================
// MODULE 1: NOTES & CONCEPT LEARNING
// ============================================================================
export const PHYSICS_CHAPTER1_NOTES: PhysicsSection[] = [
  {
    id: 'sec-1-1',
    sectionNumber: '1.1',
    title: 'Introduction to Physics & Physical Phenomena',
    summary: 'The scope of physics as a quantitative natural science dealing with mass, energy, and their fundamental interactions.',
    visualId: 'visual-intro',
    learningOutcomes: [
      'Understand the origin and scope of physics from natural observations.',
      'Recognize physics as the study of matter, energy, and their interactions.',
      'Appreciate Joseph Fourier contribution to dimensional analysis.',
    ],
    content: `
### Nature and Scope of Physics
Think of different phenomena occurring in nature: the formation and disappearance of clouds in the sky, the appearance of a rainbow, rainfall, evaporation of pond water, strong winds or storms, the cold dry winter, and hot summers. These are all examples of physical or natural phenomena.

A clear understanding of such phenomena requires laws of physics, and these laws are expressed quantitatively in terms of **physical quantities** such as length, time, mass, velocity, force, momentum, and temperature. The study of physics begins with the measurement of these physical quantities.

> **Historical Context: Joseph Fourier (1768–1830)**
> Joseph Fourier was an illustrious French mathematician and physicist born at Auxerre. He lost both parents at the age of 9 and went on to study at the Convent of St Mark. In 1822, Fourier introduced the groundbreaking concept of **physical dimension** and **dimensional analysis**. The modern concept of dimension was later formalized in 1863 by James Clerk Maxwell, synthesizing Fourier's foundational formulations.

### Etymology and Definition
* The word **physics** originates from the Latin word *physica* ('study of nature'), which is derived from the ancient Greek term **φύσις** (*phúsis*, meaning origin, nature, or property).
* In Sanskrit, physics is called **Bhautika** (भौतिक), signifying the physical or observable world.

If a student looks around, they will see desks, tables, benches, writing boards, buildings, trees, and vehicles. All of these possess **mass**. If organic substances are burned or transformed in nuclear processes, **energy** is released ($E = mc^2$). Apart from mass and energy, nothing exists in the observable cosmos. Hence, the entire physical universe is composed of two entities: **mass** and **energy**.

**Definition:**
$$\\text{Physics is the branch of science that deals with the properties of matter and energy along with their mutual interactions.}$$

Physics is fundamentally a **quantitative science** because it is founded on numerical measurements. Mathematics serves as the language of physics, allowing us to construct models that predict natural phenomena, test hypotheses, and verify theories experimentally.
    `,
  },
  {
    id: 'sec-1-2',
    sectionNumber: '1.2',
    title: 'Physical Quantities & Types',
    summary: 'Definition of physical quantities, the fundamental relationship Q = n × u, base quantities, and derived quantities.',
    visualId: 'visual-measurement',
    learningOutcomes: [
      'Define a physical quantity and formulate it as Q = n × u.',
      'Differentiate between fundamental (basic) and derived physical quantities.',
      'Identify the seven SI base quantities and two supplementary quantities.',
    ],
    content: `
### What is a Physical Quantity?
A **physical quantity** is any property of an object or phenomenon that can be measured quantitatively using an instrument or derived through mathematical laws.

Examples:
* $\\text{Mass} = 87.5\\text{ kg}$
* $\\text{Height} = 1.4\\text{ m}$
* $\\text{Time} = 2\\text{ hours}$
* $\\text{Distance} = 200\\text{ km}$

Every physical quantity is expressed as the product of two components:
$$\\text{Physical Quantity } Q = n \\times u$$
where:
* $n$ = numerical value (or magnitude), indicating how many times the standard unit is contained.
* $u$ = chosen unit of measurement (reference standard).

For example, when we say the distance is $200\\text{ km}$, $n = 200$ and $u = \\text{km}$. For a fixed physical quantity, the numerical value is inversely proportional to the size of the unit: $n_1 u_1 = n_2 u_2$, so $n \\propto \\frac{1}{u}$.

### Classification of Physical Quantities
Physical quantities are classified into two broad categories:

#### 1. Fundamental (or Basic) Quantities
These are physical quantities that are self-defined and completely independent of any other quantities. They cannot be defined in terms of simpler physical entities.
* The seven fundamental physical quantities are:
  1. **Length**
  2. **Mass**
  3. **Time**
  4. **Thermodynamic Temperature**
  5. **Electric Current**
  6. **Luminous Intensity** (illuminating power)
  7. **Amount of Substance**
* In addition, there are two **supplementary (sub-fundamental) quantities**:
  * **Plane angle** (measured in radians, $\\text{rad}$)
  * **Solid angle** (measured in steradians, $\\text{sr}$)

#### 2. Derived Quantities
These are physical quantities that are derived from fundamental quantities by multiplication, division, or both.
* **Velocity**:
  $$\\text{Velocity} = \\frac{\\text{Displacement}}{\\text{Time}} = \\frac{[\\text{Length}]}{[\\text{Time}]}$$
* **Linear Momentum**:
  $$\\text{Momentum} = \\text{Mass} \\times \\text{Velocity} = \\text{Mass} \\times \\frac{\\text{Displacement}}{\\text{Time}}$$
* **Force**: $\\text{Force} = \\text{Mass} \\times \\text{Acceleration} = \\text{Mass} \\times \\frac{\\text{Length}}{\\text{Time}^2}$
* **Pressure**: $\\text{Pressure} = \\frac{\\text{Force}}{\\text{Area}} = \\frac{\\text{Mass}}{\\text{Length} \\times \\text{Time}^2}$
    `,
  },
  {
    id: 'sec-1-3',
    sectionNumber: '1.3',
    title: 'Measurement and its Need',
    summary: 'The transition from subjective sensory perception to objective measurement, Lord Kelvin insight, and the scientific need for measurement.',
    visualId: 'visual-kelvin',
    learningOutcomes: [
      'Contrast subjective perception with objective quantitative measurement.',
      'Explain Lord Kelvin dictum on measurement in physics.',
      'List the three vital reasons why measurement is essential in science.',
    ],
    content: `
### The Need for Measurement
In ancient times, especially during the era of Aristotle, observations of natural science were largely **subjective** and varied widely from one observer to another because they relied solely on human sensory perceptions (touch, sight, estimation). Human senses are qualitative, prone to deception, and lack reproducibility. This made rigorous scientific communication and verification impossible.

For the accurate description of any physical phenomenon, physics requires an objective, reproducible system of measurement. As the eminent British physicist **Lord Kelvin (1824–1907)** famously stated:
> *"When you can measure what you are speaking about, and express it in numbers, you know something about it; but when you cannot measure it, when you cannot express it in numbers, your knowledge is of a meagre and unsatisfactory kind; it may be the beginning of knowledge, but you have scarcely in your thoughts advanced to the state of Science."*

### Scientific Definition of Measurement
$$\\text{Measurement is the process of comparing an unknown physical quantity with a known, accepted reference standard of the same kind.}$$
The fixed, internationally accepted reference standard is called a **unit**.

### Why do we need measurement?
1. **Hypothesis Testing:** To test the hypotheses and theoretical models we construct. When measured objectively, theoretical concepts become quantifiable variables.
2. **Experimental Investigation:** Understanding physical phenomena requires systematic experiments where physical properties (mass, length, time, potential difference) are precisely recorded.
3. **Verification of Laws and Theories:** Physical laws are mathematical statements of relationships between quantities. Validating or disproving these laws requires empirical measurement.
    `,
  },
  {
    id: 'sec-1-4',
    sectionNumber: '1.4',
    title: 'Units of Physical Quantities & SI Conventions',
    summary: 'Rules and conventions for writing physical units, metric systems (MKS, CGS, FPS), and the International System of Units (SI).',
    visualId: 'visual-si-units',
    learningOutcomes: [
      'Master the 8 standardized conventions for writing units and symbols.',
      'Identify historical systems of units (MKS, CGS, FPS).',
      'List the seven SI base units with their precise definitions.',
    ],
    content: `
### Standard Conventions in Writing Units
The International System of Units specifies strict typographic conventions to avoid ambiguity:

1. **Units Named After Scientists:**
   When written in full, the unit name always starts with a lowercase letter, even if named after an individual.
   *Correct:* newton, joule, watt, pascal, kelvin, ampere.
   *Incorrect:* Newton, Joule, Watt, Pascal.

2. **Unit Symbols:**
   If the unit is named after a person, its symbol is written with a **capital letter**. If not named after a person, the symbol is **lowercase**.
   *Named after persons:* $\\text{N}$ (newton), $\\text{J}$ (joule), $\\text{W}$ (watt), $\\text{Pa}$ (pascal), $\\text{K}$ (kelvin), $\\text{A}$ (ampere).
   *Not named after persons:* $\\text{m}$ (metre), $\\text{kg}$ (kilogram), $\\text{s}$ (second), $\\text{cd}$ (candela), $\\text{mol}$ (mole).

3. **Plural Form:**
   Symbols of units are mathematical entities and are **never pluralized**.
   *Correct:* $5\\text{ kg}$, $10\\text{ m}$, $5\\text{ erg}$.
   *Incorrect:* $5\\text{ kgs}$, $10\\text{ ms}$ (note: $\\text{ms}$ means millisecond!), $5\\text{ ergs}$.
   Full unit names can take normal plural suffixes (e.g., 5 kilograms, 10 metres, henries; however, lux, hertz, and siemens remain unchanged).

4. **Multiplication of Unit Symbols:**
   When symbols of derived units are formed by multiplication, they are joined with a raised centre dot ($\\cdot$) or a non-breaking space.
   *Correct:* $\\text{N}\\cdot\\text{m}$ or $\\text{N m}$.

5. **Division of Unit Symbols:**
   Symbols obtained by division are joined using a solidus ($/$) or written with negative exponents.
   *Correct:* $\\text{m/s}$ or $\\text{m s}^{-1}$; $\\text{kg m}^{-1}\\text{s}^{-2}$ or $\\text{kg}/(\\text{m s}^2)$.
   *Important rule:* A solidus must never be used more than once in an expression without parentheses (e.g., write $\\text{m s}^{-2}$ or $\\text{m}/\\text{s}^2$, but never $\\text{m}/\\text{s}/\\text{s}$).

6. **Mathematical Entities, Not Abbreviations:**
   Unit symbols are mathematical operators. Full stops (periods) are **never** appended unless appearing at the very end of a grammatical sentence.
   *Correct:* $50\\text{ mL}$, $50\\text{ cm}^3$.
   *Incorrect:* $50\\text{ m.l.}$, $50\\text{ c.c.}$, $10\\text{ m.}$

7. **Prefix Placement:**
   SI prefixes are prepended directly to the unit symbol without any intervening space or hyphen.
   *Examples:* $\\text{GHz}$ (gigahertz), $\\text{MPa}$ (megapascal), $\\text{km}$ (kilometre).

8. **Concept to Know: Distinction between $\\text{mN}$, $\\text{nm}$, and $\\text{Nm}$:**
   * $\\text{mN}$ = millinewton ($1\\text{ mN} = 10^{-3}\\text{ N}$, unit of force).
   * $\\text{nm}$ = nanometre ($1\\text{ nm} = 10^{-9}\\text{ m}$, unit of length).
   * $\\text{Nm}$ (or $\\text{N}\\cdot\\text{m}$) = newton metre ($1\\text{ N}\\cdot\\text{m} = 1\\text{ J}$, unit of torque or work/energy).

---

### Systems of Units
* **MKS System:** Length in metres ($\\text{m}$), mass in kilograms ($\\text{kg}$), time in seconds ($\\text{s}$). Developed in France.
* **CGS System:** Length in centimetres ($\\text{cm}$), mass in grams ($\\text{g}$), time in seconds ($\\text{s}$). Developed in France.
* **FPS System:** Length in feet ($\\text{ft}$), mass in pounds ($\\text{lb}$), time in seconds ($\\text{s}$). Known as the British engineering system.
* **SI Units (Système International d'Unités):** Adopted internationally in 1960 at the 11th General Conference on Weights and Measures (CGPM) in Paris to establish a comprehensive, rationalized metric system.

### Table 1.1: SI Fundamental and Supplementary Quantities
| Quantity | Fundamental Unit | Symbol | Standard Modern Definition |
| :--- | :--- | :--- | :--- |
| **Length** | metre | $\\text{m}$ | Length of path travelled by light in vacuum in $1 / 299\\,792\\,458$ of a second ($1\\text{ m} \\approx 3.28\\text{ ft}$). |
| **Mass** | kilogram | $\\text{kg}$ | Defined by fixing the numerical value of Planck's constant $h = 6.626\\,070\\,15 \\times 10^{-34}\\text{ J s}$ (historically the mass of a platinum-iridium cylinder of height and diameter $4\\text{ cm}$ at BIPM, Sèvres, Paris). |
| **Time** | second | $\\text{s}$ | Duration of $9\\,192\\,631\\,770$ periods of radiation corresponding to transition between the two hyperfine levels of the ground state of cesium-133 atom. |
| **Temperature** | kelvin | $\\text{K}$ | Defined by fixing the Boltzmann constant $k = 1.380\\,649 \\times 10^{-23}\\text{ J K}^{-1}$. |
| **Electric Current** | ampere | $\\text{A}$ | Defined by fixing the elementary charge $e = 1.602\\,176\\,634 \\times 10^{-19}\\text{ C}$. |
| **Luminous Intensity** | candela | $\\text{cd}$ | Luminous intensity in a given direction of a source emitting monochromatic radiation of frequency $540 \\times 10^{12}\\text{ Hz}$ with radiant intensity $1/683\\text{ W sr}^{-1}$. |
| **Amount of Substance** | mole | $\\text{mol}$ | Contains exactly $6.022\\,140\\,76 \\times 10^{23}$ elementary entities (Avogadro constant $N_A$). |
| *Plane Angle* | radian | $\\text{rad}$ | Angle subtended at the centre of a circle by an arc of length equal to its radius ($d\\theta = ds / r$). |
| *Solid Angle* | steradian | $\\text{sr}$ | Solid angle subtended at the centre of a sphere by a surface area equal to the square of its radius ($d\\Omega = dA / r^2$). |
    `,
  },
  {
    id: 'sec-1-5',
    sectionNumber: '1.5',
    title: 'Precision, Accuracy & Significant Figures',
    summary: 'The distinction between accuracy and precision, dartboard analogies, rules for significant figures, rounding off rules, and arithmetic operations.',
    visualId: 'visual-accuracy-precision',
    learningOutcomes: [
      'Contrast accuracy (closeness to truth) with precision (reproducibility).',
      'Apply the 6 canonical rules for counting significant figures.',
      'Round off numbers according to even/odd rules when dropping a 5.',
      'Execute addition, subtraction, multiplication, and division with significant figures.',
    ],
    content: `
### Accuracy vs Precision
In experimental physics, the terms **accuracy** and **precision** describe two completely different qualities of a measurement:

* **Accuracy:** Refers to how close a measured value is to the **true or accepted value** of the physical quantity.
* **Precision:** Refers to the degree of **agreement or consistency** among multiple independent measurements obtained under identical conditions, regardless of whether they are near the true value.

> **Activity 1.1: Dartboard Analogy**
> 1. **Low Accuracy, Low Precision:** Darts are widely scattered across the board, far away from the bullseye (neither consistent nor accurate).
> 2. **Low Accuracy, High Precision:** Darts hit tightly grouped in a cluster, but the cluster is far away from the bullseye (consistent systematic error, not accurate).
> 3. **High Accuracy, Low Precision:** Darts are scattered loosely around the bullseye; their average is near the centre, but individual shots have poor repeatability.
> 4. **High Accuracy, High Precision:** All darts are tightly clustered right in the centre of the bullseye.

#### Real-Life Example: 10 kg Backpack Measurement
Suppose a calibrated backpack has a true mass of $10.0\\text{ kg}$:
* Measurements: $9.8\\text{ kg}$, $10.2\\text{ kg}$, $10.1\\text{ kg}$ $\\rightarrow$ **Accurate** (clustered around the true value).
* Measurements: $12.5\\text{ kg}$, $12.6\\text{ kg}$, $12.4\\text{ kg}$ $\\rightarrow$ **Precise but Inaccurate** (repeatable, but biased away from true value by $+2.5\\text{ kg}$).
* Measurements: $10.1\\text{ kg}$, $10.0\\text{ kg}$, $10.0\\text{ kg}$ $\\rightarrow$ **Both Accurate and Precise**.

---

### Significant Figures
Significant figures are the digits in a measured quantity that are known reliably plus one final digit that is estimated or uncertain.
* The number of significant figures indicates the **precision** of the instrument used.
* For example, measuring a steel rod:
  * Using a metre scale: $L = 3.5\\text{ cm}$ (2 significant figures: 3 is certain, 5 is uncertain).
  * Using vernier callipers: $L = 3.56\\text{ cm}$ (3 significant figures: 3 and 5 are certain, 6 is uncertain).
  * Using a micrometer screw gauge: $L = 3.567\\text{ cm}$ (4 significant figures: 3, 5, 6 are certain, 7 is uncertain).
  The micrometer measurement is the most precise.

### Rules for Determining Significant Figures
1. **All non-zero digits are significant:**
   $21.48$ has **4** significant figures.
   $123.4$ has **4** significant figures.
2. **Zeros between two non-zero digits are always significant:**
   $15.0041$ has **6** significant figures.
   $2001$ has **4** significant figures.
3. **Leading zeros (to the left of the first non-zero digit) are never significant:**
   They serve only to locate the decimal point.
   $0.006$ has **1** significant figure.
   $0.00025$ has **2** significant figures.
   $0.0080038$ has **5** significant figures.
4. **Trailing zeros in a whole number without a decimal point are NOT significant:**
   $9800$ has **2** significant figures.
   $050600$ has **3** significant figures (5, 0, 6).
5. **Trailing zeros to the right of a decimal point are significant:**
   $5.00$ has **3** significant figures.
   $5.0$ has **2** significant figures.
   $0.200$ has **3** significant figures (2, 0, 0).
6. **Exponential terms in scientific notation ($N \\times 10^A$) do not affect significant figures:**
   Only the mantissa $N$ determines the significant figures.
   $1.6 \\times 10^{-19}\\text{ C}$ has **2** significant figures.
   $6.62 \\times 10^{-34}\\text{ J s}$ has **3** significant figures.

---

### Rules for Rounding Off
1. If the digit to be dropped is **less than 5**, the preceding digit remains unchanged:
   $123.42 \\approx 123.4$ (for 4 sig figs).
2. If the digit to be dropped is **greater than 5**, the preceding digit is increased by 1:
   $123.167 \\approx 123.17$ (for 5 sig figs) or $123.2$ (for 4 sig figs).
3. If the digit to be dropped is **exactly 5**:
   * If the preceding digit is **odd**, increase it by 1: $12.35 \\approx 12.4$ (to 3 sig figs).
   * If the preceding digit is **even**, leave it unchanged: $12.45 \\approx 12.4$ (to 3 sig figs).

---

### Significant Figures in Arithmetic Operations

In scientific measurement and experimental calculations, a computed result can never be more reliable or precise than the least precise input measurement. Different governing rules apply depending on whether the arithmetic involves addition/subtraction or multiplication/division.

---

#### Rule 1: Addition and Subtraction (Governed by Least Decimal Places)

> **The Fundamental Rule:**
> The final sum or difference must contain **no more decimal places** than the input measurement having the **fewest decimal places**.

* **Educational Procedure:**
  1. Identify the number of decimal places in each input quantity.
  2. Perform the arithmetic calculation retaining all guard digits.
  3. Identify the input measurement with the fewest decimal places (the limiting precision).
  4. Round the unrounded result to that governing number of decimal places.

##### Worked Example 1 (Addition):
$$\\text{Evaluate: } 3.240\\text{ m} + 7.14\\text{ m}$$
* **Step 1 (Input decimal places):** $3.240\\text{ m}$ has 3 decimal places (uncertainty in thousandths place); $7.14\\text{ m}$ has 2 decimal places (uncertainty in hundredths place).
* **Step 2 (Unrounded calculation):**
  $$3.240\\text{ m} + 7.14\\text{ m} = 10.380\\text{ m} \\quad \\text{(Unrounded)}$$
* **Step 3 (Limiting precision):** The input with the fewest decimal places is $7.14\\text{ m}$ (2 decimal places).
* **Step 4 (Final rounded result):**
  $$\\mathbf{10.38\\text{ m}}$$
  The digit to be dropped is 0. The final result correctly retains **2 decimal places** (4 significant figures).

##### Worked Example 2 (Subtraction):
$$\\text{Evaluate: } 3.266\\text{ m} - 2.1\\text{ m}$$
* **Step 1 (Input decimal places):** $3.266\\text{ m}$ has 3 decimal places; $2.1\\text{ m}$ has 1 decimal place.
* **Step 2 (Unrounded calculation):**
  $$3.266\\text{ m} - 2.1\\text{ m} = 1.166\\text{ m} \\quad \\text{(Unrounded)}$$
* **Step 3 (Limiting precision):** The input with the fewest decimal places is $2.1\\text{ m}$ (1 decimal place).
* **Step 4 (Final rounded result):**
  $$\\mathbf{1.2\\text{ m}}$$
  The dropped digit is 6 ($> 5$), so the preceding digit 1 is rounded up to 2. The final result correctly retains **1 decimal place** (2 significant figures).

##### Supplementary Example ($3.240\\text{ m} + 7.9\\text{ m}$):
* $3.240\\text{ m}$ (3 decimal places) $+ 7.9\\text{ m}$ (1 decimal place).
* Unrounded calculation: $3.240\\text{ m} + 7.9\\text{ m} = 11.140\\text{ m}$.
* Limited by $7.9\\text{ m}$ to 1 decimal place.
* Final rounded result: $\\mathbf{11.1\\text{ m}}$.

---

#### Rule 2: Multiplication and Division (Governed by Least Significant Figures)

> **The Fundamental Rule:**
> The final product or quotient must retain **no more significant figures** than the input measurement having the **fewest significant figures**.

* **Educational Procedure:**
  1. Count the number of significant figures in each input quantity.
  2. Perform the arithmetic operation retaining unrounded guard digits.
  3. Identify the input measurement with the fewest significant figures.
  4. Round the raw result to that governing number of significant figures, using scientific notation if necessary to eliminate ambiguity.

##### Worked Example 1 (Multiplication & Resolving Ambiguity):
$$\\text{Evaluate: } 118.6 \\times 16.2$$
* **Step 1 (Count significant figures):**
  * $118.6$ contains **4 significant figures** ($1, 1, 8, 6$).
  * $16.2$ contains **3 significant figures** ($1, 6, 2$).
* **Step 2 (Unrounded calculation):**
  $$118.6 \\times 16.2 = 1921.32 \\quad \\text{(Unrounded)}$$
* **Step 3 (Limiting significant figures):** The least number of significant figures in the inputs is **3** (from $16.2$).
* **Step 4 (Final rounded result & Scientific Notation):**
  * Rounding $1921.32$ to 3 significant figures: the fourth digit is 1 ($< 5$), so we round down.
  * Writing the result as $1920$ is **ambiguous** because trailing zeros in whole numbers without an explicit decimal point can be misread as 3 or 4 significant figures.
  * To resolve all ambiguity, the final answer MUST be expressed in **scientific notation**:
    $$\\mathbf{1.92 \\times 10^3}$$
    This unequivocally specifies exactly **3 significant figures**.

##### Worked Example 2 (Division of Measured Values):
$$\\text{Evaluate: } 118.6 \\div 16.2$$
* **Step 1 (Count significant figures):** $118.6$ has 4 significant figures; $16.2$ has 3 significant figures.
* **Step 2 (Unrounded calculation):**
  $$118.6 \\div 16.2 = 7.320987654\\ldots$$
* **Step 3 (Limiting significant figures):** Governed by $16.2$ to **3 significant figures**.
* **Step 4 (Final rounded result):**
  $$\\mathbf{7.32}$$
  The dropped digit is 0 ($< 5$), yielding exactly **3 significant figures**.

##### Worked Example 3 (Division by a Measured Divisor vs Exact Count):
$$\\text{Evaluate: } 125 \\div 3$$
* **Case A: When 3 is a MEASURED physical quantity (e.g., time measured to the nearest second):**
  * $125$ has 3 significant figures.
  * The measured divisor $3$ has **1 significant figure**.
  * Unrounded calculation: $125 \\div 3 = 41.6666\\ldots$
  * The result is strictly limited by the least precise measurement to **1 significant figure**:
    $$\\mathbf{4 \\times 10^1}$$
  * *Physical reason:* If a time measurement is reported as $3\\text{ s}$, the actual elapsed time could lie anywhere between $2.5\\text{ s}$ and $3.5\\text{ s}$. For $t = 2.5\\text{ s}$, $v = 125/2.5 = 50\\text{ m/s}$; for $t = 3.4\\text{ s}$, $v = 125/3.4 \\approx 36.8\\text{ m/s}$. Quoting $41.7\\text{ m/s}$ would falsely claim precision that does not exist in the experiment. The notation $\\mathbf{4 \\times 10^1}$ accurately reflects the experimental uncertainty.
* **Case B: When 3 is an EXACT COUNT or geometric definition:**
  * Exact counts (e.g., dividing $125\\text{ g}$ equally among 3 test tubes) and defined constants (such as 2 in $d = 2r$ or $1/2$ in $\\frac{1}{2}mv^2$) have **infinite significant figures** ($3.00000\\ldots$).
  * Exact numbers do **NOT** limit the precision of calculated results.
  * In that case, the result is governed solely by the 3 significant figures of 125:
    $$125 \\div 3 = \\mathbf{41.7} \\quad \\text{(to 3 significant figures)}$$
    `,
  },
  {
    id: 'sec-1-6',
    sectionNumber: '1.6',
    title: 'Dimensions of Physical Quantities & Principle of Homogeneity',
    summary: 'Dimensional formulas, dimensional equations, the 4 types of physical quantities, applications of dimensional analysis, and fundamental limitations.',
    visualId: 'visual-homogeneity',
    learningOutcomes: [
      'Write dimensional formulas and equations for derived physical quantities.',
      'State and apply the Principle of Homogeneity of Dimensions.',
      'Differentiate between dimensional variables, dimensionless variables, dimensional constants, and dimensionless constants.',
      'Utilize dimensional methods to check equations, derive relations, convert units, and find unknown dimensions.',
      'Recognize the three fundamental limitations of dimensional analysis.',
    ],
    content: `
### Definition of Dimensions
The **dimensions of a physical quantity** are the powers (or exponents) to which the fundamental quantities (mass, length, time, etc.) must be raised to represent that quantity.

In mechanics, the three primary fundamental dimensions are represented by:
* Mass: $[\\text{M}]$
* Length: $[\\text{L}]$
* Time: $[\\text{T}]$

In thermodynamics, electromagnetism, and optics:
* Thermodynamic Temperature: $[\\text{K}]$
* Electric Current: $[\\text{A}]$ or $[\\text{I}]$
* Amount of Substance: $[\\text{mol}]$ or $[\\text{N}]$
* Luminous Intensity: $[\\text{cd}]$ or $[\\text{J}]$

An expression that shows how and which of the base quantities represent the dimensions of a physical quantity is called its **dimensional formula**. When a physical quantity is equated with its dimensional formula, it is called a **dimensional equation**:
$$[X] = [\\text{M}^a \\text{L}^b \\text{T}^c]$$
where $a, b, c$ are the dimensions of $X$ in mass, length, and time respectively. Square brackets are read as "dimension of".

---

### Classification Based on Dimension
Based on their dimensional properties and numerical variability, physical quantities are categorized into four types:

1. **Dimensional Variables:**
   Physical quantities that do not have a fixed numerical value but possess dimensions.
   *Examples:* Area $[L^2]$, Velocity $[LT^{-1}]$, Acceleration $[LT^{-2}]$, Force $[MLT^{-2}]$, Work $[ML^2T^{-2}]$, Pressure $[ML^{-1}T^{-2}]$.

2. **Dimensionless Variables:**
   Physical quantities that have variable numerical values but no dimensions. They are pure numbers and have no units.
   *Examples:* Strain ($\\Delta L / L$), Specific Gravity ($\\rho_s / \\rho_w$), Refractive Index ($c/v$), Angle (arc/radius).

3. **Dimensional Constants:**
   Physical quantities that have fixed, constant numerical values and also possess physical dimensions.
   *Examples:* Universal Gravitational Constant $G = [M^{-1} L^3 T^{-2}]$, Planck's constant $h = [ML^2 T^{-1}]$, Speed of light in vacuum $c = [LT^{-1}]$.

4. **Dimensionless Constants:**
   Quantities that have fixed numerical values and possess neither dimensions nor units.
   *Examples:* Pure numbers ($1, 2, \\pi, e$), Coefficient of friction $\\mu$, Poisson's ratio $\\sigma$.

---

### The Principle of Homogeneity of Dimensions
$$\\text{In any valid physical equation, the dimensions of every term on the left-hand side must be identical to the dimensions of each term on the right-hand side.}$$

This principle is grounded in the fundamental physical truth that **only physical quantities of the same nature and dimension can be added, subtracted, or compared**.
* Mass can be added to mass, but never to length ($5\\text{ kg} + 2\\text{ m}$ is physically meaningless).
* In a dimensional sense:
  $$2[\\text{L}] + [\\text{L}] = [\\text{L}] \\quad \\text{and} \\quad [\\text{L}] - [\\text{L}] = [\\text{L}]$$
  Adding two lengths yields another length, not $3[\\text{L}]$.

---

### Applications of Dimensional Analysis
Dimensional analysis has four primary practical applications in physics:

#### 1. Checking the Correctness of a Physical Relation
Consider the kinematic equation of motion:
$$s = ut + \\frac{1}{2}at^2$$
* LHS: $[s] = [\\text{L}]$
* RHS Term 1: $[ut] = [\\text{L T}^{-1}] [\\text{T}] = [\\text{L}]$
* RHS Term 2: $\\left[\\frac{1}{2}at^2\\right] = [1] [\\text{L T}^{-2}] [\\text{T}^2] = [\\text{L}]$
Since every term on both sides has dimension $[\\text{L}]$, the equation is **dimensionally correct**.

> **Important Conclusion:**
> A dimensionally correct equation is not necessarily physically correct (for instance, $s = ut + at^2$ is dimensionally consistent, but physically incorrect because the factor $\\frac{1}{2}$ is missing). However, **a dimensionally incorrect equation is ALWAYS physically wrong**.

#### 2. Deriving Relations Between Physical Quantities
If the factors governing a phenomenon are known, dimensional analysis allows us to determine the algebraic relationship between them.
* *Example:* Deriving the period $T$ of a simple pendulum dependent on mass $m$, length $l$, and gravitational acceleration $g$:
  $$T = 2\\pi \\sqrt{\\frac{l}{g}}$$

#### 3. Converting Units from One System to Another
Using the principle $n_1 u_1 = n_2 u_2$, where $u = [M^a L^b T^c]$:
$$n_2 = n_1 \\left[\\frac{M_1}{M_2}\\right]^a \\left[\\frac{L_1}{L_2}\\right]^b \\left[\\frac{T_1}{T_2}\\right]^c$$

#### 4. Determining the Dimensions of Unknown Constants
When an empirical relation contains undetermined constants, the Principle of Homogeneity reveals their dimensions:
* In $v = A + Bt + Ct^2$:
  $[A] = [v] = [\\text{L T}^{-1}]$, $[B] = [\\text{L T}^{-2}]$, $[C] = [\\text{L T}^{-3}]$.

---

### Limitations of Dimensional Analysis
While powerful, dimensional analysis has notable limitations:
1. **No distinction between scalars and vectors:** It cannot determine whether a physical quantity is a scalar or a vector (e.g., work and torque have the same dimensional formula $[ML^2T^{-2}]$ but are fundamentally different physical concepts).
2. **Cannot handle transcendental functions:** It cannot deduce equations involving trigonometric functions ($\\sin, \\cos$), exponential functions ($e^x$), or logarithmic functions ($\\ln x$), because their arguments are dimensionless.
3. **Provides no information about dimensionless constants:** Numerical proportionality factors (such as $2\\pi, \\frac{1}{2}, \\sqrt{2}$) cannot be derived dimensionally and must be determined experimentally or by calculus.
    `,
  },
];

// ============================================================================
// MODULE 2: SOLVED EXAMPLES & NUMERICALS
// ============================================================================
export const PHYSICS_CHAPTER1_WORKED_EXAMPLES: PhysicsWorkedExample[] = [
  {
    id: 'ex-1',
    title: 'Worked Example 1: Dimensional Formula of Power',
    problem: 'Find the dimensional formula of power from its fundamental physical definition.',
    given: {
      Definition: 'Power (P) is the rate of doing work, P = Work / Time',
      'Work relation': 'Work = Force × Displacement',
    },
    required: 'Dimensional formula and dimensional equation of power [P].',
    formula: 'P = \\frac{W}{t} = \\frac{F \\times d}{t}',
    steps: [
      'Write the dimensions of the constituent physical quantities:',
      'Dimension of Force: $[F] = [M L T^{-2}]$',
      'Dimension of Displacement: $[d] = [L]$',
      'Dimension of Time: $[t] = [T]$',
      'Substitute these into the power equation:',
      '$[P] = \\frac{[M L T^{-2}][L]}{[T]} = \\frac{[M L^2 T^{-2}]}{[T]} = [M L^2 T^{-3}]$',
    ],
    result: '[P] = [M L^2 T^{-3}]',
    explanation: 'Power has dimensions 1 in mass, 2 in length, and -3 in time. Its SI unit is watt (W), where 1 W = 1 J s^{-1} = 1 kg m^2 s^{-3}.',
  },
  {
    id: 'ex-2',
    title: 'Worked Example 2: Energy in Terms of Force, Length, and Time',
    problem: 'Taking force [F], length [L], and time [T] as fundamental quantities, find the dimensional formula for energy.',
    given: {
      'New base quantities': 'Force [F], Length [L], Time [T]',
      'Energy formula': 'Energy = Work = Force × Displacement',
    },
    required: 'Dimensional formula [E] in the (F, L, T) system.',
    formula: '[E] = [F]^a [L]^b [T]^c',
    steps: [
      'Express energy in terms of the given fundamental quantities:',
      '$\\text{Energy} = \\text{Force} \\times \\text{Displacement}$',
      'Substitute the dimensions: $[\\text{Force}] = [F]$ and $[\\text{Displacement}] = [L]$',
      '$[\\text{Energy}] = [F] \\times [L] = [F L]$',
      'Writing with explicit exponents: $[E] = [F^1 L^1 T^0]$',
    ],
    result: '[E] = [F L T^0]',
    explanation: 'Energy does not depend on time when force and length are taken as independent fundamental dimensions.',
  },
  {
    id: 'ex-3',
    title: 'Worked Example 3: Power in Terms of Force, Length, and Time',
    problem: 'The power is expressed in a new system of units with fundamental quantities of force [F], length [L], and time [T]. Find the dimensional formula for the power.',
    given: {
      'Base quantities': 'Force [F], Length [L], Time [T]',
      'Power definition': 'Power = Work / Time = (Force × Length) / Time',
    },
    required: 'Dimensional formula of power [P] in (F, L, T).',
    formula: '[P] = \\frac{[F][L]}{[T]} = [F L T^{-1}]',
    steps: [
      'Power is work done per unit time: $P = \\frac{F \\times d}{t}$',
      'Substitute the fundamental dimensions: $[F] = [F]$, $[d] = [L]$, $[t] = [T]$',
      '$[P] = [F] [L] [T]^{-1} = [F L T^{-1}]$',
    ],
    result: '[P] = [F L T^{-1}]',
    explanation: 'Power equals force multiplied by velocity ($P = F v$). In terms of F, L, T, this directly confirms $[P] = [F][L T^{-1}] = [F L T^{-1}]$.',
  },
  {
    id: 'ex-4',
    title: 'Worked Example 4: Testing Escape Velocity Correctness',
    problem: 'A student writes the escape velocity formula as $v = \\sqrt{\\frac{2GM}{R}}$. Test the correctness of the equation using dimensional analysis.',
    given: {
      'Velocity [v]': '[M^0 L T^{-1}]',
      'Gravitational constant [G]': '[M^{-1} L^3 T^{-2}]',
      'Mass of planet [M]': '[M]',
      'Radius of planet [R]': '[L]',
      'Numerical factor': '2 is dimensionless ([1])',
    },
    required: 'Check if LHS dimensions equal RHS dimensions.',
    formula: 'v = \\sqrt{\\frac{2GM}{R}}',
    steps: [
      'Dimension of LHS: $[v] = [L T^{-1}]$',
      'Dimension of RHS inside square root: $\\left[\\frac{2GM}{R}\\right] = \\frac{[M^{-1} L^3 T^{-2}][M]}{[L]} = \\frac{[M^0 L^3 T^{-2}]}{[L]} = [L^2 T^{-2}]$',
      'Take the square root of the RHS dimension:',
      '$\\sqrt{[L^2 T^{-2}]} = [L^2 T^{-2}]^{1/2} = [L T^{-1}]$',
      'Comparing LHS and RHS: $[L T^{-1}] = [L T^{-1}]$',
    ],
    result: '\\text{Dimension of LHS} = \\text{Dimension of RHS} = [M^0 L T^{-1}]',
    explanation: 'Since both sides have identical dimensions, the escape velocity formula is dimensionally correct.',
  },
  {
    id: 'ex-5',
    title: 'Worked Example 5: Dimensional Addition and Subtraction',
    problem: 'A student writes in a dimensional sense as 2[L] + [L] = [L] and [L] - [L] = [L]. Justify the expressions.',
    given: {
      'Expression 1': '2[L] + [L] = [L]',
      'Expression 2': '[L] - [L] = [L]',
    },
    required: 'Physical justification based on the Principle of Homogeneity.',
    formula: '[Q] \\pm [Q] = [Q]',
    steps: [
      'In dimensional analysis, symbols inside brackets represent the physical nature (quality) of the quantity, not its numerical magnitude.',
      'In expression 1: When a length is added to another length, the resulting physical quantity is still a length. The numerical multiplier 2 does not alter the dimension.',
      'In expression 2: When a length is subtracted from another length, the difference remains a length. It does not cancel out to zero as an algebraic variable would.',
      'Conclusion: Addition or subtraction of physical quantities of the same dimension always produces a quantity having the same dimension: $[L] \\pm [L] = [L]$.',
    ],
    result: '\\text{Both expressions are dimensionally valid and physically sound.}',
    explanation: 'Dimensional formulas reflect the nature of the physical units involved. 10 metres minus 3 metres equals 7 metres; the unit and dimension remain metre [L].',
  },
  {
    id: 'ex-6',
    title: 'Worked Example 6: Deriving the Time Period of a Simple Pendulum',
    problem: 'Derive an expression for the time period (T) of a simple pendulum assuming it depends on the mass of the bob (m), length of the pendulum (l), and acceleration due to gravity (g).',
    given: {
      'Dependence': 'T \\propto m^a l^b g^c',
      'Bob mass [m]': '[M]',
      'Pendulum length [l]': '[L]',
      'Gravity [g]': '[L T^{-2}]',
      'Time period [T]': '[T]',
    },
    required: 'Derive relation $T = k \\sqrt{\\frac{l}{g}}$ and evaluate exponents $a, b, c$.',
    formula: 'T = k m^a l^b g^c',
    steps: [
      'Write the dimensional equation: $[M^0 L^0 T^1] = [M]^a [L]^b [L T^{-2}]^c$',
      'Combine dimensions on the RHS: $[M^0 L^0 T^1] = [M^a L^{b+c} T^{-2c}]$',
      'Equate exponents of M, L, and T from both sides (Principle of Homogeneity):',
      'For M: $a = 0$',
      'For T: $-2c = 1 \\implies c = -1/2$',
      'For L: $b + c = 0 \\implies b = -c = -(-1/2) = 1/2$',
      'Substitute a, b, and c back into the formula:',
      '$T = k m^0 l^{1/2} g^{-1/2} = k \\sqrt{\\frac{l}{g}}$',
      'Experiments establish that the dimensionless constant $k = 2\\pi$:',
      '$T = 2\\pi \\sqrt{\\frac{l}{g}}$',
    ],
    result: 'T = 2\\pi\\sqrt{\\frac{l}{g}}',
    explanation: 'Because a = 0, the time period of a simple pendulum is completely independent of the mass of the bob.',
  },
  {
    id: 'ex-7',
    title: 'Worked Example 7: Dimensions of Unknowns in Particle Velocity',
    problem: 'The velocity of a particle is given by $v = A + B t + C t^2$, where $t$ is time. Find the dimensional formulas of constants $A, B$, and $C$.',
    given: {
      Equation: 'v = A + B t + C t^2',
      Velocity: '[v] = [L T^{-1}]',
      Time: '[t] = [T]',
    },
    required: 'Dimensional formulas [A], [B], and [C].',
    formula: '[v] = [A] = [B t] = [C t^2]',
    steps: [
      'According to the Principle of Homogeneity, each term added must have the dimension of velocity [L T^{-1}]:',
      '1. For A: $[A] = [v] = [L T^{-1}]$',
      '2. For B: $[B t] = [v] \\implies [B] [T] = [L T^{-1}] \\implies [B] = \\frac{[L T^{-1}]}{[T]} = [L T^{-2}]$',
      '3. For C: $[C t^2] = [v] \\implies [C] [T^2] = [L T^{-1}] \\implies [C] = \\frac{[L T^{-1}]}{[T^2]} = [L T^{-3}]$',
    ],
    result: '[A] = [L T^{-1}], \\quad [B] = [L T^{-2}], \\quad [C] = [L T^{-3}]',
    explanation: 'A represents initial velocity (m/s), B represents acceleration (m/s^2), and C represents jerk/rate of change of acceleration (m/s^3).',
  },
  {
    id: 'ex-8',
    title: 'Worked Example 8: Wave Equation Propagation Constant',
    problem: 'In the traveling wave relation $y = a \\cos(\\omega t - k x)$, find the dimensional formula for $k$, where $t$ is time and $x$ is position.',
    given: {
      Relation: 'y = a \\cos(\\omega t - k x)',
      Position: '[x] = [L]',
      Time: '[t] = [T]',
    },
    required: 'Dimensional formula of the propagation constant [k].',
    formula: '[\\omega t - k x] = [1] \\text{ (dimensionless)}',
    steps: [
      'The argument of any trigonometric function (angle) must be dimensionless: $[\\omega t - k x] = [M^0 L^0 T^0] = [1]$.',
      'Therefore, each term in the difference must be individually dimensionless:',
      '$[k x] = [1]$',
      '$[k] [x] = [1] \\implies [k] = \\frac{1}{[x]} = \\frac{1}{[L]} = [L^{-1}]$',
      'In full M, L, T notation: $[k] = [M^0 L^{-1} T^0]$',
    ],
    result: '[k] = [L^{-1}]',
    explanation: 'k is known as the propagation constant or wave number ($k = 2\\pi / \\lambda$), with SI unit m^{-1} (or rad m^{-1}).',
  },
];

// ============================================================================
// MODULE 3: TEXTBOOK EXERCISES (All Questions 1–21 Faithful to Source)
// ============================================================================

export const PHYSICS_CHAPTER1_MCQS: PhysicsMcq[] = [
  {
    id: 'mcq-1',
    questionNumber: 1,
    question: 'Which of the following is dimensionally incorrect?',
    choices: [
      '$s = ut + at^2$',
      '$s = ut - \\frac{1}{2}at^2$',
      '$s = ut + 5at^2$',
      '$s = ut + \\frac{1}{2}at$',
    ],
    correctIndex: 3,
    explanation: 'In option (d), the dimension of the term $\\frac{1}{2}at$ is $[\\text{L} \\text{T}^{-2}][\\text{T}] = [\\text{L} \\text{T}^{-1}]$ (velocity), whereas the LHS is displacement $[\\text{L}]$. This violates the Principle of Homogeneity. Options (a), (b), and (c) all have each term with dimension $[\\text{L}]$.',
    ruleCitation: 'Principle of Homogeneity of Dimensions',
  },
  {
    id: 'mcq-2',
    questionNumber: 2,
    question: 'Which of the following is physically correct?',
    choices: [
      '$v = u + 2at$',
      '$v = u - \\frac{1}{2}at$',
      '$v = u + \\frac{1}{2}at$',
      '$v = at + u$',
    ],
    correctIndex: 3,
    explanation: 'The first equation of motion under constant acceleration is $v = u + at$, which by commutative addition is identical to $v = at + u$. The other choices have incorrect numerical coefficients ($2$ or $\\frac{1}{2}$) that do not satisfy Newtonian kinematics.',
    ruleCitation: 'Equations of Motion',
  },
  {
    id: 'mcq-3',
    questionNumber: 3,
    question: 'Which of the following is the best option for a physical quantity in any two systems of units?',
    choices: [
      'They have the same unit but different dimensions.',
      'They have the same dimensions but different units.',
      'They have the same units and the same dimensions.',
      'They have different units and dimensions.',
    ],
    correctIndex: 1,
    explanation: 'The physical nature (dimensions) of a quantity is invariant regardless of the measurement system used. For example, force always has dimension $[\\text{M} \\text{L} \\text{T}^{-2}]$, but its unit is newton ($\\text{N}$) in SI and dyne in CGS.',
    ruleCitation: 'Invariance of Dimensions Across Systems of Units',
  },
  {
    id: 'mcq-4',
    questionNumber: 4,
    question: 'Which of the following physical quantities is dimensionless?',
    choices: [
      'Gravitational constant',
      'Strain',
      'Universal Gas constant',
      'Stefan’s constant',
    ],
    correctIndex: 1,
    explanation: 'Strain is the ratio of change in dimension to original dimension ($\\Delta L/L$). Because it is a ratio of two like quantities, it has no units and dimension $[\\text{M}^0 \\text{L}^0 \\text{T}^0]$. $G$, $R$, and $\\sigma$ all possess physical dimensions.',
    ruleCitation: 'Dimensionless Variables',
  },
  {
    id: 'mcq-5',
    questionNumber: 5,
    question: 'The velocity of a particle is given in the equation $v = \\frac{b}{t} + c t^2$. What is the dimensional formula for $b$ in the above equation?',
    choices: ['$[\\text{L}]$', '$[\\text{M} \\text{L}]$', '$[\\text{T}]$', '$[\\text{M} \\text{L} \\text{T}^{-1}]$'],
    correctIndex: 0,
    explanation: 'By the Principle of Homogeneity, $[b/t] = [v] = [\\text{L} \\text{T}^{-1}]$. Therefore, $[b] = [\\text{L} \\text{T}^{-1}] \\times [t] = [\\text{L} \\text{T}^{-1}][\\text{T}] = [\\text{L}]$.',
    ruleCitation: 'Principle of Homogeneity of Dimensions',
  },
  {
    id: 'mcq-6',
    questionNumber: 6,
    question: 'If force $[\\text{F}]$, length $[\\text{L}]$, and time $[\\text{T}]$ are considered as fundamental units, what is the dimensional formula for momentum?',
    choices: ['$[\\text{F} \\text{T}^{-1}]$', '$[\\text{F} \\text{T}^2]$', '$[\\text{F} \\text{T}]$', '$[\\text{F} \\text{T}^{-2}]$'],
    correctIndex: 2,
    explanation: 'Impulse equals change in momentum: $\\text{Impulse} = \\text{Force} \\times \\text{Time}$. Therefore, $[\\text{Momentum}] = [\\text{Force}] \\times [\\text{Time}] = [\\text{F} \\text{T}]$.',
    ruleCitation: 'Derived Dimensions with Alternate Base Sets',
  },
  {
    id: 'mcq-7',
    questionNumber: 7,
    question: 'What are the dimensions of a light year?',
    choices: ['$[\\text{T}]$', '$[\\text{L} \\text{T}^{-1}]$', '$[\\text{L}]$', '$[\\text{T}^{-1}]$'],
    correctIndex: 2,
    explanation: 'A light year is the distance that light travels in vacuum in one Julian year (approx. $9.46 \\times 10^{15}\\text{ m}$). Despite having "year" in its name, it is a measure of length, so its dimension is $[\\text{L}]$.',
    ruleCitation: 'Astronomical Units of Length',
  },
  {
    id: 'mcq-8',
    questionNumber: 8,
    question: 'The sides of a rectangle are $(0.5 \\pm 0.01)\\text{ m}$ and $(0.2 \\pm 0.01)\\text{ m}$. Find its perimeter with its uncertainty.',
    choices: [
      '$(1.4 \\pm 0.02)\\text{ m}$',
      '$(1.4 \\pm 0.01)\\text{ m}$',
      '$(0.1 \\pm 0.01)\\text{ m}$',
      '$(0.1 \\pm 0.02)\\text{ m}$',
    ],
    correctIndex: 0,
    explanation: 'Perimeter $P = 2(l + b) = 2(0.5 + 0.2) = 1.4\\text{ m}$. In the textbook MCQ key, uncertainty is tabulated as $(0.01 + 0.01) = 0.02\\text{ m}$ giving $(1.4 \\pm 0.02)\\text{ m}$ (choice a). Note: In standard mathematical error propagation, $\\Delta P = 2(\\Delta l + \\Delta b) = 2(0.02) = 0.04\\text{ m}$, but choice (a) is the textbook-designated option.',
    ruleCitation: 'Propagation of Errors in Addition',
  },
  {
    id: 'mcq-9',
    questionNumber: 9,
    question: 'Which of the following numbers has the least number of significant figures?',
    choices: ['0.70860', '0.50300', '0.07086', '60.5370'],
    correctIndex: 2,
    explanation: 'Counting significant figures: (a) $0.70860$ has 5 ($7, 0, 8, 6, 0$); (b) $0.50300$ has 5 ($5, 0, 3, 0, 0$); (c) $0.07086$ has 4 ($7, 0, 8, 6$; leading zeros are not significant); (d) $60.5370$ has 6. Thus $0.07086$ has the least (4).',
    ruleCitation: 'Rules for Counting Significant Figures',
  },
  {
    id: 'mcq-10',
    questionNumber: 10,
    question: 'What is the number of significant figures in the measurement $0.0050 \\times 10^{-12}$?',
    choices: ['1', '2', '4', '5'],
    correctIndex: 1,
    explanation: 'In scientific notation $N \\times 10^A$, only the mantissa determines significant figures. In $0.0050$, the leading zeros ($0.00$) are not significant, but the non-zero digit ($5$) and the trailing zero after the decimal ($0$) are significant. Hence there are exactly 2 significant figures.',
    ruleCitation: 'Significant Figures in Scientific Notation',
  },
];

export const PHYSICS_CHAPTER1_EXERCISES_WRITTEN: PhysicsWrittenQuestion[] = [
  {
    id: 'q-11',
    questionNumber: 11,
    category: 'diagram',
    title: 'Question 11: Nature of Data Distribution (Accuracy vs Precision)',
    prompt: 'The figure below represents the nature of distribution of data of a measurement. Which one represents both accurate and precise measurement?',
    diagramId: 'diagram-distribution-q11',
    answer: 'Curve A represents both accurate and precise measurement.',
    explanation: `
* **Accuracy** is indicated by how close the mean (peak) of the distribution curve is to the **True Value**.
* **Precision** is indicated by the **narrowness (sharpness)** of the distribution curve (smaller standard deviation/spread).
* In **Curve A**, the distribution curve is very sharp and narrow (indicating high precision) and its mean peak coincides exactly with the True Value (indicating high accuracy).
* In **Curve B**, the peak is narrow (high precision) but shifted away from the True Value (low accuracy / systematic bias).
* In **Curve C**, the peak is centred on the True Value (high accuracy) but very wide/broad (low precision).
* In **Curve D**, the distribution is both wide (low precision) and shifted away from the True Value (low accuracy).
Hence, **Curve A** uniquely represents both accurate and precise measurement.
    `,
  },
  {
    id: 'q-12',
    questionNumber: 12,
    category: 'structured',
    title: 'Question 12: Dimensional Definition, Energy Base Conversion, and Poiseuille Flow',
    prompt: 'Complete all three parts of Question 12:',
    subparts: [
      {
        label: '(a)',
        prompt: 'Define dimensional formula of a physical quantity.',
        answer: 'The **dimensional formula** of a physical quantity is an algebraic expression that shows which of the fundamental quantities are involved and with what powers (dimensions) they enter into the definition of that quantity. It is typically enclosed within square brackets, e.g., $[\\text{Force}] = [M L T^{-2}]$.',
      },
      {
        label: '(b)',
        prompt: 'Taking force, length, and time to be fundamental quantities, find the dimensional formula of energy. (Ans: [F L T^0])',
        steps: [
          'Energy has the same dimensions as work: $\\text{Energy} = \\text{Work} = \\text{Force} \\times \\text{Displacement}$',
          'Given fundamental quantities: $[\\text{Force}] = [F]$, $[\\text{Displacement}] = [L]$',
          '$[\\text{Energy}] = [F][L] = [F L]$',
          'Expressing with explicit time exponent: $[E] = [F L T^0]$',
        ],
        result: '[E] = [F L T^0]',
        answer: 'The dimensional formula of energy in terms of force [F], length [L], and time [T] is $[F L T^0]$.',
      },
      {
        label: '(c)',
        prompt: 'The rate of flow of liquid through a horizontal pipe of length $l$ is given by $\\frac{k P a^x}{\\eta l}$, where $k$ is a dimensionless constant, $P$ is the pressure, $a$ is the radius of the pipe and $\\eta$ is the coefficient of viscosity ($[\\text{M} \\text{L}^{-1} \\text{T}^{-1}]$). Using the dimensional method, find the value of $x$. (Ans: $4$)',
        steps: [
          'Given formula for rate of flow (volume per unit time): $Q = \\frac{V}{t} = \\frac{k P a^x}{\\eta l}$',
          'Write dimensions of all participating physical quantities:',
          'LHS: Rate of flow $[Q] = \\left[\\frac{V}{t}\\right] = \\frac{[L^3]}{[T]} = [L^3 T^{-1}]$',
          'Pressure: $[P] = \\left[\\frac{F}{A}\\right] = [M L^{-1} T^{-2}]$',
          'Radius: $[a] = [L]$, so $[a^x] = [L^x]$',
          'Coefficient of viscosity: $[\\eta] = [M L^{-1} T^{-1}]$',
          'Length of pipe: $[l] = [L]$',
          'Dimensionless constant: $[k] = [1]$',
          'Equate LHS and RHS dimensions:',
          '$[L^3 T^{-1}] = \\frac{[M L^{-1} T^{-2}] [L^x]}{[M L^{-1} T^{-1}] [L]} = \\frac{[M L^{x-1} T^{-2}]}{[M L^0 T^{-1}]}$',
          '$[L^3 T^{-1}] = [M^{1-1} L^{(x-1)-0} T^{-2 - (-1)}] = [M^0 L^{x-1} T^{-1}]$',
          'Comparing the power of length [L] on both sides:',
          '$x - 1 = 3 \\implies x = 3 + 1 = 4$',
        ],
        result: 'x = 4',
        answer: 'The value of x is 4. (This is Poiseuille’s equation for streamline viscous flow: $Q = \\frac{\\pi P a^4}{8 \\eta l}$).',
      },
    ],
  },
  {
    id: 'q-13',
    questionNumber: 13,
    category: 'derivation',
    title: 'Question 13: Stretched String Vibration, Force Series Dimensions, and Frequency Derivation',
    prompt: 'Complete all three parts of Question 13:',
    subparts: [
      {
        label: '(a)',
        prompt: 'The frequency $f$ of vibration of a string depends on the length of the string $L$, tension produced on it $T$, and mass per unit length of the string $m$. Deduce the relation $f = \\frac{1}{2l}\\sqrt{\\frac{T}{m}}$.',
        steps: [
          'Let $f = k L^a T^b m^c$, where $k$ is a dimensionless constant.',
          'Dimensions of variables:',
          'Frequency $[f] = [T^{-1}] = [M^0 L^0 T^{-1}]$',
          'Length $[L] = [L]$',
          'Tension (force) $[T] = [M L T^{-2}]$',
          'Mass per unit length $[m] = \\left[\\frac{\\text{Mass}}{\\text{Length}}\\right] = [M L^{-1}]$',
          'Substitute dimensions into the relation:',
          '$[M^0 L^0 T^{-1}] = [L]^a [M L T^{-2}]^b [M L^{-1}]^c = [M^{b+c} L^{a+b-c} T^{-2b}]$',
          'Equating exponents of like base dimensions:',
          'For M: $b + c = 0 \\implies c = -b$',
          'For T: $-2b = -1 \\implies b = 1/2$',
          'Then $c = -1/2$',
          'For L: $a + b - c = 0 \\implies a + 1/2 - (-1/2) = 0 \\implies a + 1 = 0 \\implies a = -1$',
          'Substitute exponents back into equation:',
          '$f = k L^{-1} T^{1/2} m^{-1/2} = \\frac{k}{L} \\sqrt{\\frac{T}{m}}$',
          'Experimentally, for the fundamental mode of a vibrating string, $k = 1/2$:',
          '$f = \\frac{1}{2L} \\sqrt{\\frac{T}{m}}$',
        ],
        result: 'f = \\frac{1}{2L}\\sqrt{\\frac{T}{m}}',
        answer: 'The relation for the fundamental frequency of a stretched string is successfully deduced as $f = \\frac{1}{2L}\\sqrt{\\frac{T}{m}}$.',
      },
      {
        label: '(b)',
        prompt: 'A $5\\text{ N}$ force is expressed as $5\\text{ N} = a + bt + ct^2 + dt^3$. Find the dimensional formula for $a, b, c$ and $d$. (Ans: $a \\rightarrow [\\text{M} \\text{L} \\text{T}^{-2}]$, $b \\rightarrow [\\text{M} \\text{L} \\text{T}^{-3}]$, $c \\rightarrow [\\text{M} \\text{L} \\text{T}^{-4}]$, $d \\rightarrow [\\text{M} \\text{L} \\text{T}^{-5}]$)',
        steps: [
          'By the Principle of Homogeneity, each term added must have the dimension of force ($[5\\text{ N}] = [M L T^{-2}]$):',
          '$[a] = [\\text{Force}] = [M L T^{-2}]$',
          '$[b t] = [M L T^{-2}] \\implies [b] = \\frac{[M L T^{-2}]}{[T]} = [M L T^{-3}]$',
          '$[c t^2] = [M L T^{-2}] \\implies [c] = \\frac{[M L T^{-2}]}{[T^2]} = [M L T^{-4}]$',
          '$[d t^3] = [M L T^{-2}] \\implies [d] = \\frac{[M L T^{-2}]}{[T^3]} = [M L T^{-5}]$',
        ],
        result: '[a] = [M L T^{-2}], \\ [b] = [M L T^{-3}], \\ [c] = [M L T^{-4}], \\ [d] = [M L T^{-5}]',
        note: 'Note: The textbook feedback copy prints an editorial typo for d as [MLT^{-4}]; the correct mathematical step [MLT^{-2}]/[T^3] yields [MLT^{-5}].',
        answer: 'The dimensional formulas are: $[a] = [M L T^{-2}]$, $[b] = [M L T^{-3}]$, $[c] = [M L T^{-4}]$, and $[d] = [M L T^{-5}]$.',
      },
      {
        label: '(c)',
        prompt: 'Using the relation for the frequency above in 13 (a), find the dimensional formula for the frequency.',
        steps: [
          'Given formula: $f = \\frac{1}{2l}\\sqrt{\\frac{T}{m}}$',
          '$[f] = \\frac{1}{[L]} \\sqrt{\\frac{[M L T^{-2}]}{[M L^{-1}]}} = \\frac{1}{[L]} \\sqrt{[L^2 T^{-2}]} = \\frac{1}{[L]} [L T^{-1}] = [T^{-1}]$',
        ],
        result: '[f] = [T^{-1}] = [M^0 L^0 T^{-1}]',
        answer: 'The dimensional formula for frequency is $[T^{-1}]$ (or $[M^0 L^0 T^{-1}]$).',
      },
    ],
  },
  {
    id: 'q-14',
    questionNumber: 14,
    category: 'structured',
    title: 'Question 14: Precision vs Accuracy & Measurement Resolution',
    prompt: 'Complete both parts of Question 14:',
    subparts: [
      {
        label: '(a)',
        prompt: 'How do you differentiate between precision and accuracy? How is precision related to a significant figure?',
        answer: `
* **Accuracy:** Refers to how close a measured value is to the true or accepted standard value. It depends on minimizing systematic errors.
* **Precision:** Refers to the repeatability or degree of agreement among multiple measurements made under identical conditions, regardless of their closeness to the true value. It depends on the least count (resolution) of the measuring instrument.
* **Relation to Significant Figures:** The precision of a measurement is directly reflected in its number of significant figures. A measurement with a greater number of significant figures indicates smaller uncertainty and higher precision of the measuring instrument.
        `,
      },
      {
        label: '(b)',
        prompt: 'Which of the following measurements represents the most accurate and why? i. 2 cm, ii. 2.00 cm, iii. 2.000 cm, iv. 2.0000 cm (Ans: iv)',
        answer: `
**Answer: iv. 2.0000 cm**
* **Reason:** In physical measurement terminology, $2.0000\\text{ cm}$ has 5 significant figures and indicates a least count of $0.0001\\text{ cm}$ ($0.1\\text{ mm}$ or $1\\text{ µm}$). It possesses the highest resolution and smallest interval of uncertainty compared to $2\\text{ cm}$ (least count $1\\text{ cm}$), $2.00\\text{ cm}$ (least count $0.01\\text{ cm}$), and $2.000\\text{ cm}$ (least count $0.001\\text{ cm}$). Therefore, it represents the most precise and accurate measurement.
        `,
      },
    ],
  },
  {
    id: 'q-15',
    questionNumber: 15,
    category: 'structured',
    title: 'Question 15: Dimensions in Polynomial Velocity Equation',
    prompt: 'The velocity of a particle is given as $v = a + b t + c t^2$, where $t$ is time. Find the dimension of $a, b$ and $c$ if $v$ is in $\\text{m s}^{-1}$ and $t$ is in $\\text{s}$. (Ans: $[\\text{L} \\text{T}^{-1}]$, $[\\text{L} \\text{T}^{-2}]$, $[\\text{L} \\text{T}^{-3}]$)',
    given: {
      Equation: 'v = a + b t + c t^2',
      'Unit of v': 'm s^{-1} -> [v] = [L T^{-1}]',
      'Unit of t': 's -> [t] = [T]',
    },
    required: 'Dimensions of constants a, b, and c.',
    steps: [
      'By the Principle of Homogeneity of Dimensions, each additive term on the RHS must have the dimension of velocity $[v] = [L T^{-1}]$:',
      '1. $[a] = [v] = [L T^{-1}]$',
      '2. $[b t] = [v] \\implies [b][T] = [L T^{-1}] \\implies [b] = \\frac{[L T^{-1}]}{[T]} = [L T^{-2}]$',
      '3. $[c t^2] = [v] \\implies [c][T^2] = [L T^{-1}] \\implies [c] = \\frac{[L T^{-1}]}{[T^2]} = [L T^{-3}]$',
    ],
    result: '[a] = [L T^{-1}], \\quad [b] = [L T^{-2}], \\quad [c] = [L T^{-3}]',
    answer: 'The dimensions are: $[a] = [L T^{-1}]$, $[b] = [L T^{-2}]$, and $[c] = [L T^{-3}]$.',
  },
  {
    id: 'q-16',
    questionNumber: 16,
    category: 'derivation',
    title: 'Question 16: Retarding Force Exponent in High-Speed Aerodynamic Drag',
    prompt: 'A body moving in air at a high speed $v$ experiences a retarding force $F$ given by $F = k A \\rho v^x$, where $A$ is the surface area of the body, $\\rho$ is the density of the medium, and $k$ is a dimensionless constant. Deduce the value of $x$. (Ans: $x = 2$)',
    given: {
      Formula: 'F = k A \\rho v^x',
      Force: '[F] = [M L T^{-2}]',
      Area: '[A] = [L^2]',
      Density: '[\\rho] = [M L^{-3}]',
      Velocity: '[v] = [L T^{-1}]',
      Constant: '[k] = [1]',
    },
    required: 'Value of exponent x.',
    steps: [
      'Write the dimensional equation for the force:',
      '$[F] = [k][A][\\rho][v]^x$',
      '$[M L T^{-2}] = [1] [L^2] [M L^{-3}] [L T^{-1}]^x$',
      'Combine dimensions on the RHS:',
      '$[M^1 L^1 T^{-2}] = [M^1 L^{2 - 3 + x} T^{-x}] = [M^1 L^{x - 1} T^{-x}]$',
      'Equate exponents of time [T] from both sides:',
      '$-x = -2 \\implies x = 2$',
      'Verify with exponents of length [L]:',
      '$x - 1 = 1 \\implies x = 2$ (consistent)',
    ],
    result: 'x = 2',
    answer: 'The value of x is 2. (This confirms aerodynamic drag force is proportional to the square of velocity: $F_d = \\frac{1}{2} C_d A \\rho v^2$).',
  },
  {
    id: 'q-17',
    questionNumber: 17,
    category: 'structured',
    title: 'Question 17: Dimensions of Constants in Rational Velocity Expression',
    prompt: 'The velocity of a particle $v = a + b t + \\frac{c}{d + t}$. Find the dimensions of $a, b, c$ and $d$. (Ans: $[\\text{L} \\text{T}^{-1}]$, $[\\text{L} \\text{T}^{-2}]$, $[\\text{L}]$ and $[\\text{T}]$)',
    given: {
      Relation: '$v = a + b t + \\frac{c}{d + t}$',
      Velocity: '[v] = [L T^{-1}]',
      Time: '[t] = [T]',
    },
    required: 'Dimensions of a, b, c, and d.',
    steps: [
      '1. In the denominator $(d + t)$, $d$ is added to $t$. By the Principle of Homogeneity, only quantities of the same dimension can be added:',
      '$[d] = [t] = [T]$',
      '2. The entire term $\\frac{c}{d + t}$ must have the dimension of velocity $[v] = [L T^{-1}]$:',
      '$\\left[\\frac{c}{d + t}\\right] = \\frac{[c]}{[T]} = [L T^{-1}] \\implies [c] = [L T^{-1}][T] = [L]$',
      '3. The first term $a$ must equal the dimension of velocity:',
      '$[a] = [v] = [L T^{-1}]$',
      '4. The second term $b t$ must equal the dimension of velocity:',
      '$[b t] = [v] \\implies [b][T] = [L T^{-1}] \\implies [b] = [L T^{-2}]$',
    ],
    result: '[a] = [L T^{-1}], \\quad [b] = [L T^{-2}], \\quad [c] = [L], \\quad [d] = [T]',
    answer: 'The dimensions are: $[a] = [L T^{-1}]$, $[b] = [L T^{-2}]$, $[c] = [L]$, and $[d] = [T]$.',
  },
  {
    id: 'q-18',
    questionNumber: 18,
    category: 'numerical',
    title: 'Question 18: Conversion of Joule into a Custom Unit System',
    prompt: 'Find the value of $10\\text{ joule}$ on a system which has $10\\text{ cm}$, $100\\text{ g}$ and $30\\text{ s}$ as the fundamental units. (Ans: $9 \\times 10^6\\text{ new units}$)',
    given: {
      'SI System (System 1)': 'M_1 = 1\\text{ kg} = 1000\\text{ g}, \\ L_1 = 1\\text{ m} = 100\\text{ cm}, \\ T_1 = 1\\text{ s}',
      'Magnitude in SI': 'n_1 = 10\\text{ J}',
      'New System (System 2)': 'M_2 = 100\\text{ g}, \\ L_2 = 10\\text{ cm}, \\ T_2 = 30\\text{ s}',
      'Dimensional formula of work/energy': '[Work] = [M^1 L^2 T^{-2}] \\implies a = 1, b = 2, c = -2',
    },
    required: 'Value of energy in the new system (n_2).',
    formula: 'n_2 = n_1 \\left[\\frac{M_1}{M_2}\\right]^a \\left[\\frac{L_1}{L_2}\\right]^b \\left[\\frac{T_1}{T_2}\\right]^c',
    steps: [
      'Substitute the given values and dimensional exponents into the unit conversion formula:',
      '$n_2 = 10 \\times \\left[\\frac{1000\\text{ g}}{100\\text{ g}}\\right]^1 \\times \\left[\\frac{100\\text{ cm}}{10\\text{ cm}}\\right]^2 \\times \\left[\\frac{1\\text{ s}}{30\\text{ s}}\\right]^{-2}$',
      'Compute each term step by step:',
      'Mass ratio: $\\left[\\frac{1000}{100}\\right]^1 = 10^1 = 10$',
      'Length ratio: $\\left[\\frac{100}{10}\\right]^2 = 10^2 = 100$',
      'Time ratio: $\\left[\\frac{1}{30}\\right]^{-2} = 30^2 = 900$',
      'Multiply all factors together:',
      '$n_2 = 10 \\times 10 \\times 100 \\times 900 = 10 \\times 900{,}000 = 9{,}000{,}000 = 9 \\times 10^6$',
    ],
    result: '9 \\times 10^6 \\text{ new units}',
    answer: 'The value of 10 joule in the new system is $9 \\times 10^6\\text{ new units}$.',
  },
  {
    id: 'q-19',
    questionNumber: 19,
    category: 'numerical',
    title: 'Question 19: Area of a Rectangular Field with Uncertainty Propagation',
    prompt: 'The length and the breadth of a field measure $l = (110 \\pm 2)\\text{ m}$ and $b = (100 \\pm 4)\\text{ m}$ respectively. What is the area of the field? (Ans: $(1.1 \\pm 0.06) \\times 10^4\\text{ m}^2$)',
    given: {
      'Length (l)': '(110 \\pm 2)\\text{ m}',
      'Breadth (b)': '(100 \\pm 4)\\text{ m}',
    },
    required: 'Area of field with absolute uncertainty: A \\pm \\Delta A.',
    formula: 'A = l \\times b, \\quad \\frac{\\Delta A}{A} = \\frac{\\Delta l}{l} + \\frac{\\Delta b}{b}',
    steps: [
      '1. Calculate the nominal area of the field:',
      '$A = l \\times b = 110\\text{ m} \\times 100\\text{ m} = 11{,}000\\text{ m}^2 = 1.1 \\times 10^4\\text{ m}^2$',
      '2. Calculate fractional (relative) uncertainties:',
      '$\\frac{\\Delta l}{l} = \\frac{2}{110} \\approx 0.01818$',
      '$\\frac{\\Delta b}{b} = \\frac{4}{100} = 0.04000$',
      'Total relative uncertainty in area:',
      '$\\frac{\\Delta A}{A} = \\frac{\\Delta l}{l} + \\frac{\\Delta b}{b} = 0.01818 + 0.04000 = 0.05818$',
      '3. Calculate absolute uncertainty in area (\\Delta A):',
      '$\\Delta A = A \\times 0.05818 = 11{,}000\\text{ m}^2 \\times 0.05818 = 640\\text{ m}^2 = 0.064 \\times 10^4\\text{ m}^2$',
      'Rounding to one significant figure for uncertainty (or matching the 2 significant figures of the nominal value 1.1):',
      '$\\Delta A \\approx 0.06 \\times 10^4\\text{ m}^2$',
      '4. Express the final area:',
      '$A = (1.1 \\pm 0.06) \\times 10^4\\text{ m}^2$',
    ],
    result: '(1.1 \\pm 0.06) \\times 10^4 \\text{ m}^2',
    answer: 'The area of the field is $(1.1 \\pm 0.06) \\times 10^4\\text{ m}^2$.',
  },
  {
    id: 'q-20',
    questionNumber: 20,
    category: 'conversion',
    title: 'Question 20: Unit Conversions (Speed and Density)',
    prompt: 'Convert (i) $72\\text{ km/h}$ into $\\text{m s}^{-1}$ and (ii) $20\\text{ g/cm}^3$ into $\\text{kg/m}^3$. (Ans: $20\\text{ m s}^{-1}$ and $2.0 \\times 10^4\\text{ kg/m}^3$)',
    subparts: [
      {
        label: '(i)',
        prompt: 'Convert 72 km/h into m s^{-1}.',
        steps: [
          '$1\\text{ km} = 1000\\text{ m}$',
          '$1\\text{ h} = 3600\\text{ s}$',
          '$72\\text{ km/h} = 72 \\times \\frac{1000\\text{ m}}{3600\\text{ s}} = 72 \\times \\frac{5}{18}\\text{ m s}^{-1}$',
          '$= 4 \\times 5 = 20\\text{ m s}^{-1}$',
        ],
        result: '20 \\text{ m s}^{-1}',
        answer: '$72\\text{ km/h} = 20\\text{ m s}^{-1}$.',
      },
      {
        label: '(ii)',
        prompt: 'Convert 20 g/cm^3 into kg/m^3.',
        steps: [
          '$1\\text{ g} = 10^{-3}\\text{ kg}$',
          '$1\\text{ cm} = 10^{-2}\\text{ m} \\implies 1\\text{ cm}^3 = (10^{-2}\\text{ m})^3 = 10^{-6}\\text{ m}^3$',
          '$20\\text{ g/cm}^3 = 20 \\times \\frac{10^{-3}\\text{ kg}}{10^{-6}\\text{ m}^3} = 20 \\times 10^{-3 - (-6)}\\text{ kg m}^{-3}$',
          '$= 20 \\times 10^3\\text{ kg m}^{-3} = 2.0 \\times 10^4\\text{ kg m}^{-3}$',
        ],
        result: '2.0 \\times 10^4 \\text{ kg m}^{-3}',
        answer: '$20\\text{ g/cm}^3 = 2.0 \\times 10^4\\text{ kg m}^{-3}$.',
      },
    ],
  },
  {
    id: 'q-21',
    questionNumber: 21,
    category: 'derivation',
    title: 'Question 21: Proving Frequency Proportionality of a Stretched String',
    prompt: 'The frequency of vibration of a stretched string is a function of its tension $T$, the length $L$, and the mass per unit length $m$. From the knowledge of dimension, prove that $f \\propto \\frac{1}{L}\\sqrt{\\frac{T}{m}}$.',
    given: {
      Dependence: '$f \\propto T^a L^b m^c$',
      Frequency: '[f] = [T^{-1}] = [M^0 L^0 T^{-1}]',
      Tension: '[T] = [M L T^{-2}]',
      Length: '[L] = [L]',
      'Linear density': '[m] = [M L^{-1}]',
    },
    required: 'Prove $f \\propto \\frac{1}{L}\\sqrt{\\frac{T}{m}}$ by finding powers $a, b$, and $c$.',
    steps: [
      'Assume $f = k T^a L^b m^c$, where $k$ is a dimensionless proportionality constant.',
      'Substitute the dimensional formula for each participating physical quantity:',
      '$[M^0 L^0 T^{-1}] = [M L T^{-2}]^a [L]^b [M L^{-1}]^c$',
      'Group base dimensions together on the RHS:',
      '$[M^0 L^0 T^{-1}] = [M^{a+c} L^{a+b-c} T^{-2a}]$',
      'By the Principle of Homogeneity, equate exponents of M, L, and T:',
      '1. Equating powers of time T: $-2a = -1 \\implies a = 1/2$',
      '2. Equating powers of mass M: $a + c = 0 \\implies c = -a = -1/2$',
      '3. Equating powers of length L: $a + b - c = 0 \\implies 1/2 + b - (-1/2) = 0 \\implies b + 1 = 0 \\implies b = -1$',
      'Substitute $a = 1/2$, $b = -1$, and $c = -1/2$ back into the assumed relation:',
      '$f = k T^{1/2} L^{-1} m^{-1/2} = k \\frac{1}{L} \\frac{T^{1/2}}{m^{1/2}} = k \\frac{1}{L} \\sqrt{\\frac{T}{m}}$',
      'Since $k$ is a constant, this proves that:',
      '$$f \\propto \\frac{1}{L} \\sqrt{\\frac{T}{m}}$$',
    ],
    result: 'f \\propto \\frac{1}{L}\\sqrt{\\frac{T}{m}} \\quad \\text{(Q.E.D.)}',
    answer: 'Hence proved from the principles of dimensional analysis that $f \\propto \\frac{1}{L}\\sqrt{\\frac{T}{m}}$.',
  },
];

// ============================================================================
// MODULE 4: HIGH-YIELD REVISION & IMPORTANT CONCEPTS
// ============================================================================
export interface RevisionConcept {
  id: string;
  title: string;
  tag: string;
  summary: string;
  bulletPoints: string[];
  keyFormula?: string;
}

export const PHYSICS_CHAPTER1_REVISION_CONCEPTS: RevisionConcept[] = [
  {
    id: 'rev-homogeneity',
    title: 'Principle of Homogeneity of Dimensions',
    tag: 'Core Principle',
    summary: 'The bedrock of dimensional analysis: only physical quantities of the identical dimensional nature can be added, subtracted, or equated.',
    bulletPoints: [
      'In any equation $A = B + C$, we must have $[A] = [B] = [C]$.',
      'Dimensional addition does not alter dimension: $[L] + [L] = [L]$ and $[L] - [L] = [L]$.',
      'A dimensionally correct equation may be physically incorrect (missing numerical factors like 1/2 or 2π).',
      'A dimensionally incorrect equation is ALWAYS physically wrong.',
    ],
    keyFormula: '[\\text{LHS}] = [\\text{RHS}]',
  },
  {
    id: 'rev-accuracy-precision',
    title: 'Accuracy vs Precision Matrix',
    tag: 'Exam Distinction',
    summary: 'Mastering the differences between closeness to truth and reproducibility of measurement.',
    bulletPoints: [
      'Accuracy depends on eliminating systematic errors (calibration, zero error).',
      'Precision depends on minimizing random errors and the least count of the instrument.',
      'A measurement can be highly precise without being accurate (e.g. consistent target cluster off-centre).',
      'More decimal places / significant figures directly denote higher instrument precision.',
    ],
    keyFormula: '\\text{Accuracy: Closeness to } X_{\\text{true}} \\quad | \\quad \\text{Precision: Reproducibility}',
  },
  {
    id: 'rev-sig-figs-rules',
    title: 'Golden Rules of Significant Figures',
    tag: 'Arithmetic Rules',
    summary: 'Rules for counting digits, roundoff criteria, and propagation in calculations.',
    bulletPoints: [
      'Non-zeros are always significant ($21.48 \\rightarrow 4$).',
      'Sandwiched zeros are always significant ($15.0041 \\rightarrow 6$).',
      'Leading zeros are NEVER significant ($0.0050 \\rightarrow 2$).',
      'Trailing zeros without decimal are not significant ($9800 \\rightarrow 2$).',
      'Trailing zeros with decimal ARE significant ($5.00 \\rightarrow 3$).',
      'Addition/Subtraction: Governed by LEAST DECIMAL PLACES.',
      'Multiplication/Division: Governed by LEAST SIGNIFICANT FIGURES.',
    ],
  },
  {
    id: 'rev-limitations',
    title: 'Limitations of Dimensional Analysis',
    tag: 'High-Yield Theory',
    summary: 'The three boundaries where dimensional analysis cannot provide answers.',
    bulletPoints: [
      'Cannot provide information on whether a physical quantity is a scalar or vector.',
      'Cannot solve relations involving trigonometric ($\\\\sin, \\\\cos$), exponential ($e^x$), or logarithmic ($\\\\ln$) functions.',
      'Cannot evaluate the numerical value of dimensionless proportionality constants (e.g., $1/2, 2\\pi$).',
      'Cannot derive formulas if a quantity depends on more than 3 fundamental quantities in mechanics.',
    ],
  },
  {
    id: 'rev-unit-conventions',
    title: 'Critical SI Unit Conventions & Pitfalls',
    tag: 'Standard Writing',
    summary: 'Conventions to avoid common board examination penalties.',
    bulletPoints: [
      'Full unit name named after a person begins with a lowercase letter (newton, joule).',
      'Unit symbol for a person is capitalized (N, J, Pa), while ordinary units are lowercase (m, s, kg).',
      'Unit symbols are NEVER pluralized ($10\\text{ m}$, not $10\\text{ ms}$).',
      'Distinguish: $\\text{mN}$ (millinewton, $10^{-3}\\text{ N}$) vs $\\text{nm}$ (nanometre, $10^{-9}\\text{ m}$) vs $\\text{Nm}$ (newton metre, joule).',
      'Never write more than one slash ($/$) in a unit expression without parentheses.',
    ],
    keyFormula: '1\\text{ mN} = 10^{-3}\\text{ N} \\quad | \\quad 1\\text{ nm} = 10^{-9}\\text{ m} \\quad | \\quad 1\\text{ Nm} = 1\\text{ J}',
  },
];
