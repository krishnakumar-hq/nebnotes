// Grade 11 Physics Chapter 8: Elasticity Learning Content
// Master CDC Curriculum & 2024 First Edition Textbook Alignment (Curriculum Development Centre, Sanothimi)
// Comprehensive Source Inventory: Pages 184–207

export type PhysicsChapter8Module = 'notes' | 'numericals' | 'exercises' | 'important';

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
  category: 'conceptual' | 'derivation' | 'numerical' | 'structured' | 'diagram';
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

export interface RevisionConcept {
  id: string;
  title: string;
  tag: string;
  summary: string;
  bulletPoints: string[];
  keyFormula?: string;
}

export interface ProjectWorkItem {
  id: string;
  title: string;
  objective: string;
  materials: string[];
  procedure: string[];
  dataCalculations: string[];
  finalResult: string;
  notes: string;
}

export const PHYSICS_CHAPTER8_METADATA = {
  chapterNumber: 8,
  chapterTitle: 'Elasticity',
  curriculumArea: 'Mechanics',
  subjectId: 'g11-sci-physics',
  chapterId: 'g11-phy-c08',
  totalTheorySections: 12,
  totalWorkedExamples: 5,
  totalMcqs: 12,
  totalWrittenQuestions: 17,
  totalProjects: 1,
  totalRevisionConcepts: 5,
};

export const PHYSICS_CHAPTER8_NOTES: PhysicsSection[] = [
  {
    id: 'sec-8-1',
    sectionNumber: '8.1',
    title: 'Introduction and Elastic Behavior',
    summary: 'Definition of elasticity, deforming force, restoring force, perfectly elastic and plastic bodies.',
    learningOutcomes: [
      'Define elasticity and explain the molecular origin of restoring forces.',
      'Differentiate between perfectly elastic, plastic, and elastomeric materials.',
      'Understand the concept of internal molecular forces during deformation.',
    ],
    content: `When an external force is applied to a body, it alters the size, shape, or both of the body. Such an external force is termed a **deforming force**. 

**Elasticity** is the property of a material body by virtue of which it tends to regain its original size and shape after the removal of the deforming force.
- **Perfectly Elastic Body**: A body that recovers its original shape and size completely and instantaneously upon removal of the deforming force. While no real body is perfectly elastic, quartz fiber and phosphor bronze approach this ideal state.
- **Plastic Body**: A body that does not show any tendency to recover its original configuration after the deforming force is removed, remaining permanently deformed. Putty, clay, and paraffin wax behave essentially as plastic bodies.
- **Molecular Origin**: At equilibrium separation, interatomic forces are zero. When deformed (stretched or compressed), electrostatic interatomic attractive or repulsive forces come into play to restore equilibrium.`,
  },
  {
    id: 'sec-8-2',
    sectionNumber: '8.2',
    title: 'Hooke’s Law',
    summary: 'Statement of Hooke’s law, limit of proportionality, and force constant of an elastic system.',
    learningOutcomes: [
      'State Hooke’s law and its domain of validity.',
      'Define the elastic limit and spring constant k.',
      'Analyze the linear force-extension relationship.',
    ],
    content: `Discovered experimentally by Robert Hooke in 1676, Hooke’s law states that within the elastic limit, the extension produced in a body is directly proportional to the applied deforming force:

$$\\text{Force } (F) \\propto \\text{Extension } (x) \\implies F = k x$$

where $k$ is the **force constant** (or spring constant) of the body, measured in Newtons per meter ($N\\cdot m^{-1}$).
- **Elastic Limit**: The maximum stress or deforming force that a material can withstand without undergoing permanent deformation. Beyond this limit, Hooke’s law fails and the material exhibits plastic behavior.`,
  },
  {
    id: 'sec-8-3',
    sectionNumber: '8.3',
    title: 'Stress: Tensile, Compressive, and Shearing',
    summary: 'Definition of stress as internal restoring force per unit area, with units, dimensions, and types.',
    learningOutcomes: [
      'Define stress mathematically and in terms of internal restoring force.',
      'Distinguish between normal stress (tensile/compressive) and tangential (shear) stress.',
    ],
    content: `When a deforming force acts on a body, an internal restoring force develops within the material opposing the deformation. 

**Stress** is defined as the internal restoring force acting per unit cross-sectional area of the deformed body:

$$\\text{Stress} = \\frac{\\text{Restoring Force}}{\\text{Area}} = \\frac{F}{A}$$

- **SI Unit**: Pascal ($Pa$) or Newton per square meter ($N\\cdot m^{-2}$).
- **Dimensional Formula**: $[M L^{-1} T^{-2}]$.

### Types of Stress:
1. **Normal Stress**: When the deforming force acts perpendicular to the surface.
   - **Tensile Stress**: Increases the length of the body under tension.
   - **Compressive Stress**: Decreases the length or volume under compression.
2. **Tangential (Shearing) Stress**: When the deforming force acts parallel (tangential) to the surface of the body, causing an angular distortion without changing volume.`,
  },
  {
    id: 'sec-8-4',
    sectionNumber: '8.4',
    title: 'Strain: Longitudinal, Volumetric, and Shearing',
    summary: 'Definition of strain as relative change in dimension, dimensionless character, and three primary forms.',
    learningOutcomes: [
      'Define strain and explain why it is a dimensionless ratio.',
      'Calculate longitudinal, volumetric, and shearing strains from geometric changes.',
    ],
    content: `**Strain** is defined as the ratio of change in dimension produced in a body to its original dimension under the action of a deforming force:

$$\\text{Strain} = \\frac{\\text{Change in Dimension}}{\\text{Original Dimension}}$$

Since strain is the ratio of two identical physical quantities, it is a pure dimensionless number without any physical units.

### Three Types of Strain:
1. **Longitudinal (Tensile) Strain**: Ratio of change in length ($\\Delta L$ or $x$) to original length ($L$):
   $$\\text{Longitudinal Strain} = \\frac{\\Delta L}{L}$$
2. **Volumetric Strain**: Ratio of change in volume ($\\Delta V$) to original volume ($V$):
   $$\\text{Volumetric Strain} = -\\frac{\\Delta V}{V}$$
3. **Shearing Strain**: Measured by the angular displacement $\\theta$ (in radians) of planes perpendicular to the fixed surface:
   $$\\theta \\approx \\tan \\theta = \\frac{x}{L}$$`,
  },
  {
    id: 'sec-8-5',
    sectionNumber: '8.5',
    title: 'Moduli of Elasticity: Young’s, Bulk, and Shear Moduli',
    summary: 'Hooke’s generalized law, Young’s modulus Y, Bulk modulus B, compressibility, and Shear modulus.',
    learningOutcomes: [
      'Define the modulus of elasticity as stress divided by strain.',
      'Formulate and calculate Young’s modulus $Y$, Bulk modulus $B$, and Shear modulus $\\eta$.',
      'Define compressibility as the reciprocal of bulk modulus.',
    ],
    content: `According to the generalized Hooke’s law, within the elastic limit, stress is directly proportional to strain:

$$\\frac{\\text{Stress}}{\\text{Strain}} = E \\text{ (Modulus of Elasticity)}$$

### 1. Young’s Modulus ($Y$):
Applicable exclusively to solids with longitudinal deformation:
$$Y = \\frac{\\text{Longitudinal Stress}}{\\text{Longitudinal Strain}} = \\frac{F / A}{\\Delta L / L} = \\frac{F \\cdot L}{A \\cdot \\Delta L}$$

### 2. Bulk Modulus ($B$):
Applicable to solids, liquids, and gases undergoing volumetric change under uniform pressure:
$$B = -\\frac{\\text{Normal Stress (Pressure)}}{\\text{Volumetric Strain}} = -\\frac{\\Delta P}{\\Delta V / V} = -V \\frac{\\Delta P}{\\Delta V}$$
- **Compressibility ($K$)**: The reciprocal of Bulk Modulus: $K = \\frac{1}{B}$.

### 3. Shear Modulus or Modulus of Rigidity ($\\eta$):
Applicable to bodies undergoing tangential deformation:
$$\\eta = \\frac{\\text{Tangential Stress}}{\\text{Shearing Strain}} = \\frac{F / A}{\\theta}$$`,
  },
  {
    id: 'sec-8-6',
    sectionNumber: '8.6',
    title: 'Measurement of Young’s Modulus (Searle’s Apparatus)',
    summary: 'Experimental setup using reference and experimental wires to eliminate thermal errors and measure extension.',
    learningOutcomes: [
      'Describe the working principle of Searle’s apparatus.',
      'Explain how thermal expansion and sag errors are eliminated using a reference wire.',
    ],
    content: `Searle’s apparatus consists of two identical wires, $A$ (reference wire) and $B$ (experimental wire), of the same material, length, and cross-section, suspended side by side from a common rigid support.
- **Reference Wire $A$**: Holds a main millimeter scale and is kept taut by a constant dead load.
- **Experimental Wire $B$**: Holds a Vernier scale and spirit level, loaded in equal increments.
- **Elimination of Errors**: Any thermal expansion or yielding of the ceiling affects both wires equally, keeping the spirit level sensitive only to true mechanical load extension.
- **Formula**:
  $$Y = \\frac{M g L}{\\pi r^2 x}$$
  where $M$ is applied mass, $L$ is original length, $r$ is wire radius, and $x$ is measured extension.`,
  },
  {
    id: 'sec-8-7',
    sectionNumber: '8.7',
    title: 'Elastic Potential Energy in a Stretched Wire',
    summary: 'Derivation of work done during stretching, strain energy, and energy density formulas.',
    learningOutcomes: [
      'Derive the formula for elastic potential energy $U = \\frac{1}{2} F x$.',
      'Express energy density in terms of stress, strain, and Young’s modulus.',
    ],
    content: `When a wire of length $L$ and area $A$ is stretched by a force $F$ producing an extension $x$, work is done against internal molecular forces. 

For an intermediate extension $y$, restoring force $f = \\frac{Y A y}{L}$. The work done in producing an infinitesimal additional extension $d y$ is:

$$d W = f \\cdot d y = \\frac{Y A y}{L} d y$$

Integrating from $y = 0$ to $y = x$:

$$W = \\int_0^x \\frac{Y A y}{L} d y = \\frac{Y A}{L} \\left[ \\frac{y^2}{2} \\right]_0^x = \\frac{1}{2} \\left( \\frac{Y A x}{L} \\right) x = \\frac{1}{2} F x$$

### Energy Density ($u$):
The elastic energy stored per unit volume of the wire:

$$u = \\frac{W}{\\text{Volume}} = \\frac{\\frac{1}{2} F x}{A \\cdot L} = \\frac{1}{2} \\left( \\frac{F}{A} \\right) \\left( \\frac{x}{L} \\right) = \\frac{1}{2} \\times \\text{Stress} \\times \\text{Strain}$$

Since $\\text{Stress} = Y \\times \\text{Strain}$:

$$u = \\frac{1}{2} Y (\\text{Strain})^2 = \\frac{1}{2} \\frac{(\\text{Stress})^2}{Y}$$`,
  },
  {
    id: 'sec-8-8',
    sectionNumber: '8.8',
    title: 'Poisson’s Ratio',
    summary: 'Longitudinal extension accompanies lateral contraction; definition and theoretical limits of Poisson’s ratio.',
    learningOutcomes: [
      'Define lateral strain and longitudinal strain.',
      'Formulate Poisson’s ratio $\\sigma$ and explain its physical significance.',
      'State the theoretical and practical limits of Poisson’s ratio.',
    ],
    content: `When a wire or rod is stretched longitudinally, its length increases while its diameter contracts simultaneously.

- **Longitudinal Strain**: $\\alpha = \\frac{\\Delta L}{L} = \\frac{x}{L}$ (axial extension).
- **Lateral Strain**: $\\beta = -\\frac{\\Delta D}{D}$ (transverse contraction).

**Poisson’s Ratio ($\\sigma$)** is the ratio of lateral strain to longitudinal strain within the elastic limit:

$$\\sigma = \\frac{\\text{Lateral Strain}}{\\text{Longitudinal Strain}} = -\\frac{\\Delta D / D}{\\Delta L / L} = -\\frac{\\Delta D \\cdot L}{D \\cdot x}$$

- **Sign**: The negative sign indicates that lateral dimension decreases when length increases.
- **Limits**:
  - Theoretical limits: $-1.0 \\le \\sigma \\le +0.5$.
  - Practical engineering materials: $0.2 \\le \\sigma \\le 0.4$ (for steel $\\sigma \\approx 0.28$, rubber $\\sigma \\approx 0.49$).`,
  },
  {
    id: 'sec-8-9',
    sectionNumber: '8.9',
    title: 'The Stress-Strain Curve',
    summary: 'Comprehensive analysis of proportional limit, elastic limit, yield point, ultimate tensile strength, and fracture.',
    learningOutcomes: [
      'Interpret each distinct region and transition point on a complete stress-strain diagram.',
      'Differentiate between proportional limit, elastic limit, yield point, and breaking stress.',
    ],
    content: `A standardized tensile test of a metallic ductile wire (e.g., mild steel) reveals several characteristic stages:

1. **Origin to Point A (Proportional Limit)**: Stress is strictly proportional to strain; Hooke’s law is obeyed precisely. The graph is a straight line.
2. **Point A to Point B (Elastic Limit / Yield Point)**: Stress and strain are no longer linear, but upon removal of the load, the material completely recovers its original dimensions. Point B is the true elastic limit.
3. **Point B to Point C (Yield Point / Plastic Flow)**: Beyond B, a slight increase in stress produces large strain. If the load is removed at C, the wire retains a permanent elongation called **permanent set**.
4. **Point C to Point D (Ultimate Tensile Strength)**: Material undergoes substantial plastic deformation (necking). Point D represents the maximum engineering stress the wire can support.
5. **Point D to Point E (Fracture / Breaking Point)**: Even after load reduction, the wire continues to thin locally and breaks at point E.`,
  },
  {
    id: 'sec-8-10',
    sectionNumber: '8.10',
    title: 'Ductile, Brittle, and Elastomeric Substances',
    summary: 'Classification of engineering materials based on their stress-strain behavior and plastic region extent.',
    learningOutcomes: [
      'Classify materials into ductile, brittle, and elastomers.',
      'Compare rubber and steel elasticity from physical and engineering perspectives.',
    ],
    content: `Materials exhibit fundamentally distinct mechanical behaviors depending on the extent of their plastic region:

- **Ductile Materials**: Exhibit a large plastic deformation range between the elastic limit and breaking point. They can be drawn into thin wires or hammered into sheets. Examples: copper, aluminum, mild steel, gold.
- **Brittle Materials**: Have very little or no plastic deformation beyond the elastic limit. They fracture almost immediately after surpassing the elastic limit. Examples: glass, cast iron, ceramics.
- **Elastomers**: Materials that can undergo very large elastic strains (several hundred percent) without permanent deformation, but do not obey Hooke’s law even within the elastic limit. Example: vulcanized rubber, tissue of aorta.
- **Steel vs Rubber**: Steel is fundamentally **more elastic** than rubber because for a given applied stress, steel produces a much smaller strain, meaning Young’s modulus for steel is vastly higher ($Y_{\\text{steel}} \\approx 2 \\times 10^{11} \\text{ Pa}$ vs $Y_{\\text{rubber}} \\approx 5 \\times 10^8 \\text{ Pa}$).`,
  },
  {
    id: 'sec-8-11',
    sectionNumber: '8.11',
    title: 'Elastic After-Effect, Hysteresis, and Fatigue',
    summary: 'Time-dependent elastic delay, energy loss in cyclic loading, and mechanical failure under repeated stress.',
    learningOutcomes: [
      'Define elastic after-effect and explain its importance in galvanometer suspension coils.',
      'Explain elastic hysteresis and the significance of the hysteresis loop area.',
      'Understand elastic fatigue and structural safety implications.',
    ],
    content: `Real materials exhibit time-dependent and cyclic elastic phenomena:

### 1. Elastic After-Effect:
The temporary delay in regaining the original configuration after the complete removal of a deforming force.
- Negligible in quartz fiber and phosphor bronze, making them ideal for suspensions in moving-coil galvanometers.
- Significant in glass fiber and rubber.

### 2. Elastic Hysteresis:
When a material is subjected to repeated cycles of loading and unloading, the unloading stress-strain curve does not retrace the loading curve, forming an **elastic hysteresis loop**.
- The area enclosed by the loop represents the mechanical energy converted into internal thermal energy per unit volume during each cycle.
- Rubber exhibits a very large hysteresis loop, making it an excellent shock and vibration absorber for automobile engine mountings and tires.

### 3. Elastic Fatigue:
The loss of strength and elasticity of a material caused by prolonged alternating or cyclic deforming forces. After millions of cycles, the material fractures at stresses well below its static tensile strength.
- Bridges and railway tracks are retired after designated service lifespans to prevent catastrophic fatigue failure.`,
  },
  {
    id: 'sec-8-12',
    sectionNumber: '8.12',
    title: 'Thermal Stress in Clamped Rods',
    summary: 'Derivation of thermal force and stress generated when a heated or cooled rod is prevented from expanding.',
    learningOutcomes: [
      'Formulate thermal strain and thermal stress in constrained rods.',
      'Calculate the resulting tensile or compressive force on rigid supports.',
    ],
    content: `When a rod of length $L$, cross-sectional area $A$, and Young’s modulus $Y$ is fixed between two unyielding supports and its temperature is raised by $\\Delta T$:

1. Unconstrained thermal expansion would be:
   $$\\Delta L = L \\alpha \\Delta T$$
   where $\\alpha$ is the coefficient of linear expansion.
2. Since rigid supports prevent this expansion, compressive strain developed is:
   $$\\text{Thermal Strain} = \\frac{\\Delta L}{L} = \\alpha \\Delta T$$
3. Therefore, the resulting **Thermal Stress** is:
   $$\\text{Thermal Stress} = Y \\times \\text{Strain} = Y \\alpha \\Delta T$$
4. The force exerted on the fixed supports is:
   $$F = \\text{Stress} \\times A = Y A \\alpha \\Delta T$$`,
  },
];

export const PHYSICS_CHAPTER8_WORKED_EXAMPLES: PhysicsWorkedExample[] = [
  {
    id: 'ex-8-1',
    title: 'Force Required to Produce Extension in Steel Wire',
    problem: 'What force must be applied to a steel wire 6 m long and diameter 1.6 mm to produce an extension of 1 mm? (Given Young’s modulus $Y = 2.0 \\times 10^{11} \\text{ N}\\cdot\\text{m}^{-2}$)',
    given: {
      'Length of wire ($L$)': '6 m',
      'Diameter ($d$)': '1.6 mm = 1.6 × 10⁻³ m',
      'Extension ($x$)': '1 mm = 10⁻³ m',
      'Young’s modulus ($Y$)': '2.0 × 10¹¹ N/m²',
    },
    required: 'Tension force F (N)',
    formula: 'F = \\frac{Y A x}{L} = \\frac{Y (\\pi d^2 / 4) x}{L}',
    steps: [
      'Calculate cross-sectional area: A = \\frac{\\pi d^2}{4} = \\frac{\\pi (1.6 \\times 10^{-3})^2}{4} = 2.0106 \\times 10^{-6} \\text{ m}^2',
      'Substitute values into Hooke’s law: F = \\frac{2.0 \\times 10^{11} \\times 2.0106 \\times 10^{-6} \\times 10^{-3}}{6}',
      'F = \\frac{4.0212 \\times 10^2}{6} = 67.02 \\text{ N}',
    ],
    result: 'F = 67 N',
    explanation: 'A tensile load of approximately 67 N stretching the 1.6 mm diameter steel wire produces exactly 1 mm of elastic extension.',
  },
  {
    id: 'ex-8-2',
    title: 'Stress and Force for Fractional Percentage Elongation',
    problem: 'What stress would cause a wire to increase in length by one-tenth of 1% if Young’s modulus for the wire is $12.0 \\times 10^{10} \\text{ N}\\cdot\\text{m}^{-2}$? What force would produce this stress if the diameter of the wire is 0.56 mm?',
    given: {
      'Fractional elongation (Strain)': '(1/10) × 1% = 0.1% = 0.001 = 10⁻³',
      'Young’s modulus ($Y$)': '12.0 × 10¹⁰ N/m²',
      'Diameter of wire ($d$)': '0.56 mm = 0.56 × 10⁻³ m',
    },
    required: 'Stress (N/m²) and Force F (N)',
    formula: '\\text{Stress} = Y \\times \\text{Strain}, \\quad F = \\text{Stress} \\times A',
    steps: [
      'Calculate strain: \\text{Strain} = \\frac{x}{L} = \\frac{1}{10} \\times \\frac{1}{100} = 10^{-3}',
      'Calculate tensile stress: \\text{Stress} = Y \\times \\text{Strain} = 12.0 \\times 10^{10} \\times 10^{-3} = 1.2 \\times 10^8 \\text{ N}\\cdot\\text{m}^{-2}',
      'Calculate cross-sectional area: A = \\frac{\\pi d^2}{4} = \\frac{\\pi (0.56 \\times 10^{-3})^2}{4} = 2.463 \\times 10^{-7} \\text{ m}^2',
      'Calculate required force: F = \\text{Stress} \\times A = 1.2 \\times 10^8 \\times 2.463 \\times 10^{-7} = 29.56 \\text{ N}',
    ],
    result: 'Stress = 1.2 × 10⁸ N/m², Force = 29.6 N',
    explanation: 'A stress of 120 MPa produces the 0.1% strain, which translates to a force of 29.6 N over a 0.56 mm diameter cross section.',
  },
  {
    id: 'ex-8-3',
    title: 'Elastic Potential Energy from Force-Extension Graph',
    problem: 'A spring undergoes an extension of 0.50 m when subjected to a tensile force of 25 N within its proportional limit. Find the elastic potential energy stored in the spring.',
    given: {
      'Extension ($x$)': '0.50 m',
      'Tensile Force ($F$)': '25 N',
    },
    required: 'Elastic potential energy U (J)',
    formula: 'U = \\frac{1}{2} F x',
    steps: [
      'The elastic energy stored equals the area under the force-extension graph: U = \\frac{1}{2} F x',
      'Substitute values: U = \\frac{1}{2} \\times 25 \\times 0.50 = 6.25 \\text{ J}',
      'Rounding to two significant figures gives 6.3 J.',
    ],
    result: 'U = 6.25 J ≈ 6.3 J',
    explanation: 'The area under the linear force-extension graph represents the net mechanical work done against internal spring forces, stored as elastic potential energy.',
  },
  {
    id: 'ex-8-4',
    title: 'Catapult Velocity from Stored Elastic Energy',
    problem: 'The rubber cord of a catapult has a cross-sectional area of $1.0 \\text{ mm}^2$ and an unstretched length of 10 cm. It is stretched to 12 cm and released to project a missile of mass 5.0 g. From energy conservation, calculate the velocity of projection. (Given $Y = 5.0 \\times 10^8 \\text{ N}\\cdot\\text{m}^{-2}$)',
    given: {
      'Cross-sectional area ($A$)': '1.0 mm² = 1.0 × 10⁻⁶ m²',
      'Original length ($L$)': '10 cm = 0.10 m',
      'Stretched length ($L + x$)': '12 cm = 0.12 m ⇒ Extension x = 0.02 m',
      'Mass of missile ($m$)': '5.0 g = 0.005 kg',
      'Young’s modulus ($Y$)': '5.0 × 10⁸ N/m²',
    },
    required: 'Projection velocity v (m/s)',
    formula: 'U = \\frac{1}{2} \\frac{Y A x^2}{L} = \\frac{1}{2} m v^2 \\implies v = \\sqrt{\\frac{Y A x^2}{m L}}',
    steps: [
      'Calculate elastic potential energy stored in rubber: U = \\frac{1}{2} \\frac{Y A x^2}{L}',
      'U = \\frac{1}{2} \\times \\frac{5.0 \\times 10^8 \\times 1.0 \\times 10^{-6} \\times (0.02)^2}{0.10} = \\frac{1}{2} \\times \\frac{500 \\times 0.0004}{0.10} = 1.0 \\text{ J}',
      'Equate stored elastic energy to kinetic energy of projectile: \\frac{1}{2} m v^2 = U \\implies \\frac{1}{2} (0.005) v^2 = 1.0',
      'v^2 = \\frac{2.0}{0.005} = 400 \\implies v = \\sqrt{400} = 20 \\text{ m}\\cdot\\text{s}^{-1}',
    ],
    result: 'v = 20 m/s',
    explanation: 'All 1.0 J of stored elastic strain energy converts completely into kinetic energy of the 5.0 g projectile upon release, imparting a velocity of 20 m/s.',
  },
  {
    id: 'ex-8-5',
    title: 'Ratio of Stored Elastic Energies in Two Wires',
    problem: 'Wires A and B are made from the same material. Wire A has twice the diameter and three times the length of wire B. If both wires are stretched by the same tension within their elastic limits, find the ratio of elastic energy stored in wire A to that in wire B.',
    given: {
      'Diameter ratio': 'd_A = 2 d_B ⇒ A_A = 4 A_B',
      'Length ratio': 'L_A = 3 L_B',
      'Tension': 'F_A = F_B = F',
      'Material': 'Y_A = Y_B = Y',
    },
    required: 'Ratio of energies U_A / U_B',
    formula: 'U = \\frac{1}{2} F x = \\frac{1}{2} F \\left( \\frac{F L}{A Y} \\right) = \\frac{F^2 L}{2 A Y}',
    steps: [
      'Express energy stored in terms of tension F: U = \\frac{F^2 L}{2 A Y}',
      'Set up ratio for both wires: \\frac{U_A}{U_B} = \\left( \\frac{F^2 L_A}{2 A_A Y} \\right) \\div \\left( \\frac{F^2 L_B}{2 A_B Y} \\right) = \\left( \\frac{L_A}{L_B} \\right) \\times \\left( \\frac{A_B}{A_A} \\right)',
      'Substitute geometric ratios: \\frac{L_A}{L_B} = 3, \\quad \\frac{A_B}{A_A} = \\frac{1}{4}',
      '\\frac{U_A}{U_B} = 3 \\times \\frac{1}{4} = \\frac{3}{4}',
    ],
    result: 'U_A : U_B = 3 : 4',
    explanation: 'Wire A has 3 times the length (increasing stored energy) but 4 times the area (reducing stress and strain energy), yielding a net ratio of 3:4.',
  },
];

export const PHYSICS_CHAPTER8_MCQS: PhysicsMcq[] = [
  {
    id: 'mcq-8-1',
    questionNumber: 1,
    question: 'Which is the correct alternative for the modulus of elasticity that applies to liquids?',
    choices: [
      'Shear modulus',
      'Bulk modulus of elasticity',
      'Young’s modulus of elasticity',
      'All of the above',
    ],
    correctIndex: 1,
    explanation: 'Liquids can neither sustain tensile stress (cannot be stretched into wires) nor withstand shearing stress (they flow). Therefore, only Bulk modulus (volumetric elasticity) applies to liquids and gases.',
    ruleCitation: 'CDC Textbook p. 193 & 204, Exercise MCQ 1',
  },
  {
    id: 'mcq-8-2',
    questionNumber: 2,
    question: 'What is the elongation produced in a steel wire with a spring constant k when a mass m is attached to one end, the other end is fixed to a ceiling, and the mass is suddenly released?',
    choices: [
      'mg / k',
      '2mg / k',
      'mg / 2k',
      '3mg / k',
    ],
    correctIndex: 1,
    explanation: 'When a mass is suddenly released from rest, the loss in gravitational potential energy mgx converts into spring elastic energy (1/2)kx² at the maximum downward extension. Hence mgx = (1/2)kx² ⇒ x = 2mg/k.',
    ruleCitation: 'CDC Textbook p. 203–204, Exercise MCQ 2',
  },
  {
    id: 'mcq-8-3',
    questionNumber: 3,
    question: 'Which one is the correct expression for Poisson’s ratio σ?',
    choices: [
      '(ΔR / L) × (R / ΔL)',
      '(ΔR / R) × (L / ΔL)',
      '(ΔR / ΔR) × (L / ΔL)',
      '(ΔR / R) × ΔL × L',
    ],
    correctIndex: 1,
    explanation: 'Poisson’s ratio is lateral strain divided by longitudinal strain: σ = (ΔR/R) / (ΔL/L) = (ΔR/R) × (L/ΔL).',
    ruleCitation: 'CDC Textbook p. 200 & 204, Exercise MCQ 3',
  },
  {
    id: 'mcq-8-4',
    questionNumber: 4,
    question: 'A rod is placed between two fixed supports and heated. What type of stress is developed in the rod?',
    choices: [
      'Compressive stress',
      'Tensile stress',
      'Shear stress',
      'Relative stress',
    ],
    correctIndex: 0,
    explanation: 'Heating causes the rod to expand. Because the fixed rigid supports prevent this outward elongation, the supports push inward on the rod, developing compressive stress.',
    ruleCitation: 'CDC Textbook p. 203 & 204, Exercise MCQ 4',
  },
  {
    id: 'mcq-8-5',
    questionNumber: 5,
    question: 'Which of the following substances has the highest elasticity?',
    choices: [
      'Rubber',
      'Sponge',
      'Copper',
      'Steel',
    ],
    correctIndex: 3,
    explanation: 'In physics, elasticity is quantified by Young’s modulus Y = Stress / Strain. For a given deforming stress, steel undergoes far smaller strain than rubber or copper, meaning steel has the highest Young’s modulus (~2 × 10¹¹ Pa) and is therefore the most elastic.',
    ruleCitation: 'CDC Textbook p. 204, Exercise MCQ 5',
  },
  {
    id: 'mcq-8-6',
    questionNumber: 6,
    question: 'How does the value of Young’s modulus change with a rise in temperature?',
    choices: [
      'Increases',
      'Decreases',
      'Remains unchanged',
      'Changes erratically',
    ],
    correctIndex: 1,
    explanation: 'As temperature increases, thermal vibrations increase interatomic spacing and weaken intermolecular attractive forces, making the material softer and easier to deform, which decreases Young’s modulus.',
    ruleCitation: 'CDC Textbook p. 204, Exercise MCQ 6',
  },
  {
    id: 'mcq-8-7',
    questionNumber: 7,
    question: 'What are the substances called that can be stretched to cause large strains without breaking?',
    choices: [
      'Brittle',
      'Ductile',
      'Plastic',
      'Elastomer',
    ],
    correctIndex: 3,
    explanation: 'Substances like vulcanized rubber that can be stretched to several times their original length with enormous elastic strain before failure are called elastomers.',
    ruleCitation: 'CDC Textbook p. 202 & 204, Exercise MCQ 7',
  },
  {
    id: 'mcq-8-8',
    questionNumber: 8,
    question: 'Which property of a body is changed when a shearing stress is applied?',
    choices: [
      'Length',
      'Breadth',
      'Shape',
      'Volume',
    ],
    correctIndex: 2,
    explanation: 'Shearing stress acts tangentially to parallel layers, producing an angular distortion θ that alters the shape of the body while keeping its volume strictly constant.',
    ruleCitation: 'CDC Textbook p. 189 & 204, Exercise MCQ 8',
  },
  {
    id: 'mcq-8-9',
    questionNumber: 9,
    question: 'A uniform wire of mass m, length L, cross-sectional area A and Young’s modulus Y hangs vertically from the ceiling. What is its elongation under its own weight?',
    choices: [
      'Zero',
      'mgL / (2AY)',
      '2mgL / (AY)',
      'mgL / (AY)',
    ],
    correctIndex: 1,
    explanation: 'The tensile force due to gravity varies linearly from zero at the bottom to mg at the ceiling. The effective average stretching force acts at the center of gravity (L/2). Therefore, extension x = (mg/2)L / (AY) = mgL / (2AY).',
    ruleCitation: 'CDC Textbook p. 204, Exercise MCQ 9',
  },
  {
    id: 'mcq-8-10',
    questionNumber: 10,
    question: 'How is shearing strain expressed?',
    choices: [
      'Angle of shear',
      'Angle of twist',
      'Decrease in volume',
      'Increase in volume',
    ],
    correctIndex: 0,
    explanation: 'Shearing strain is defined by the angular displacement θ (in radians) of planes perpendicular to the fixed face, known as the angle of shear.',
    ruleCitation: 'CDC Textbook p. 190 & 204, Exercise MCQ 10',
  },
  {
    id: 'mcq-8-11',
    questionNumber: 11,
    question: 'A spherical ball contracts in volume by 0.01% when subjected to a normal pressure of 100 atmospheres. What is the Bulk modulus of its material in N/m²?',
    choices: [
      '1 × 10¹⁰',
      '2 × 10¹¹',
      '1 × 10¹³',
      '1 × 10¹¹',
    ],
    correctIndex: 3,
    explanation: 'Pressure ΔP = 100 atm = 100 × 1.013 × 10⁵ Pa ≈ 1.013 × 10⁷ N/m². Volumetric strain = 0.01% = 10⁻⁴. Bulk modulus B = ΔP / (ΔV/V) = 1.013 × 10⁷ / 10⁻⁴ ≈ 1.0 × 10¹¹ N/m².',
    ruleCitation: 'CDC Textbook p. 204, Exercise MCQ 11',
  },
  {
    id: 'mcq-8-12',
    questionNumber: 12,
    question: 'What is the phenomenon of temporary delay in regaining the original configuration by an elastic body after the removal of a deforming force?',
    choices: [
      'Elastic fatigue',
      'Elasticity',
      'Plasticity',
      'Elastic after-effect',
    ],
    correctIndex: 3,
    explanation: 'The time lag or delay exhibited by certain materials before completely recovering their original undeformed configuration is called the elastic after-effect.',
    ruleCitation: 'CDC Textbook p. 202 & 204, Exercise MCQ 12',
  },
];

export const PHYSICS_CHAPTER8_EXERCISES_WRITTEN: PhysicsWrittenQuestion[] = [
  {
    id: 'wq-8-13',
    questionNumber: 13,
    category: 'structured',
    title: 'Hooke’s Law and Maximum Elongation of Steel Wire',
    prompt: 'Comprehensive inquiry into Hooke’s law and elastic elongation under safe tensile stress.',
    subparts: [
      {
        label: '(a)',
        prompt: 'State Hooke’s law.',
        answer: 'Hooke’s law states that within the elastic limit, the extension produced in a body is directly proportional to the applied deforming force ($F \\propto x$), or equivalently, stress is directly proportional to strain ($\\text{Stress} \\propto \\text{Strain}$).',
      },
      {
        label: '(b)',
        prompt: 'Is Hooke’s law applicable to all materials?',
        answer: 'No. Hooke’s law is not universally applicable. It fails for elastomers (such as vulcanized rubber) which can undergo hundreds of percent strain without a linear stress-strain relationship, and for brittle materials like glass which fracture before significant proportional deformation occurs.',
      },
      {
        label: '(c)',
        prompt: 'The elastic limit of steel is $8 \\times 10^8 \\text{ N}\\cdot\\text{m}^{-2}$ and Young’s modulus is $2 \\times 10^{11} \\text{ N}\\cdot\\text{m}^{-2}$. What will be the maximum elongation of a half-meter steel wire that can be given without exceeding the elastic limit?',
        steps: [
          'Given: Maximum allowable stress = $8 \\times 10^8 \\text{ N}\\cdot\\text{m}^{-2}$, $L = 0.5 \\text{ m}$, $Y = 2 \\times 10^{11} \\text{ N}\\cdot\\text{m}^{-2}$',
          'We know: $Y = \\frac{\\text{Stress}}{\\text{Strain}} = \\frac{\\text{Stress}}{x / L} \\implies x = \\frac{\\text{Stress} \\times L}{Y}$',
          'Substitute: $x = \\frac{8 \\times 10^8 \\times 0.5}{2 \\times 10^{11}} = \\frac{4 \\times 10^8}{2 \\times 10^{11}} = 2 \\times 10^{-3} \\text{ m}$ (or 2 mm)',
        ],
        result: 'x = 2 × 10⁻³ m (2.0 mm)',
        answer: 'The maximum permissible elongation without exceeding the elastic limit is 2.0 mm.',
      },
    ],
  },
  {
    id: 'wq-8-14',
    questionNumber: 14,
    category: 'structured',
    title: 'Moduli of Elasticity and Guitar String Elongation',
    prompt: 'Analysis of elastic moduli types, liquid elasticity, and guitar string tension calculations.',
    subparts: [
      {
        label: '(a)',
        prompt: 'Name the three types of moduli of elasticity.',
        answer: 'The three types of elastic moduli are:\n1. Young’s Modulus ($Y$) — corresponds to longitudinal/linear deformation.\n2. Bulk Modulus ($B$) — corresponds to uniform volumetric deformation.\n3. Shear Modulus or Modulus of Rigidity ($\\eta$) — corresponds to tangential/shape deformation.',
      },
      {
        label: '(b)',
        prompt: 'Which type of elasticity does water possess?',
        answer: 'Water (and liquids in general) possesses only **Bulk Modulus of Elasticity** (volumetric elasticity). Liquids cannot sustain tensile stress to form wires and have zero rigidity (they yield to any shear stress and flow).',
      },
      {
        label: '(c)',
        prompt: 'An 80 cm long and 1.0 mm diameter guitar steel string is to be tightened to a tension of 2000 N by turning a screw. How far is the string stretched? (Given $Y = 2.0 \\times 10^{11} \\text{ N}\\cdot\\text{m}^{-2}$)',
        steps: [
          'Given: $L = 80 \\text{ cm} = 0.80 \\text{ m}$, $d = 1.0 \\text{ mm} = 1.0 \\times 10^{-3} \\text{ m}$, $F = 2000 \\text{ N}$, $Y = 2.0 \\times 10^{11} \\text{ N}\\cdot\\text{m}^{-2}$',
          'Cross-sectional area: $A = \\frac{\\pi d^2}{4} = \\frac{\\pi (1.0 \\times 10^{-3})^2}{4} = 7.854 \\times 10^{-7} \\text{ m}^2$',
          'From Hooke’s law: $x = \\frac{F L}{A Y} = \\frac{2000 \\times 0.80}{7.854 \\times 10^{-7} \\times 2.0 \\times 10^{11}}$',
          'Calculate: $x = \\frac{1600}{1.5708 \\times 10^5} = 0.010186 \\text{ m} = 1.02 \\times 10^{-2} \\text{ m}$ (or 1.02 cm)',
        ],
        result: 'x = 1.02 × 10⁻² m (1.02 cm)',
        answer: 'The guitar string stretches by 1.02 cm when tightened to 2000 N.',
      },
    ],
  },
  {
    id: 'wq-8-15',
    questionNumber: 15,
    category: 'structured',
    title: 'Poisson’s Ratio, Elastic After-Effect, and Compressed Brass Bar',
    prompt: 'Formulations of transverse strains, elastic time delays, and strain energy in compressed bars.',
    subparts: [
      {
        label: '(a)',
        prompt: 'State what you mean by Poisson’s ratio.',
        answer: 'Poisson’s ratio ($\\sigma$) is defined as the ratio of lateral strain to longitudinal strain within the elastic limit when a body is subjected to a uniaxial deforming force: $\\sigma = -\\frac{\\Delta D / D}{\\Delta L / L}$.',
      },
      {
        label: '(b)',
        prompt: 'Define the term elastic after-effect.',
        answer: 'Elastic after-effect is the temporary delay or time lag in regaining the original undeformed configuration by an elastic body after the complete removal of the deforming force.',
      },
      {
        label: '(c)',
        prompt: 'Calculate the increase in energy of a brass bar of length 0.5 m and cross-sectional area $1 \\times 10^{-4} \\text{ m}^2$ when compressed with a load of 5 kg along its length. (Given $Y = 1.0 \\times 10^{11} \\text{ N}\\cdot\\text{m}^{-2}$, $g = 10 \\text{ m}\\cdot\\text{s}^{-2}$)',
        steps: [
          'Given: $L = 0.5 \\text{ m}$, $A = 1 \\times 10^{-4} \\text{ m}^2$, $m = 5 \\text{ kg} \\implies F = m g = 5 \\times 10 = 50 \\text{ N}$',
          'Compressive strain energy: $U = \\frac{F^2 L}{2 A Y}$',
          'Substitute: $U = \\frac{(50)^2 \\times 0.5}{2 \\times (1 \\times 10^{-4}) \\times (1.0 \\times 10^{11})} = \\frac{2500 \\times 0.5}{2 \\times 10^7} = \\frac{1250}{2 \\times 10^7} = 6.25 \\times 10^{-5} \\text{ J}$',
        ],
        result: 'U = 6.25 × 10⁻⁵ J',
        answer: 'The elastic strain energy stored in the compressed brass bar is 6.25 × 10⁻⁵ J.',
      },
    ],
  },
  {
    id: 'wq-8-16',
    questionNumber: 16,
    category: 'structured',
    title: 'Elastic Energy Derivation, Volumetric Strain with Poisson Ratio, and Area Contraction',
    prompt: 'Mathematical proofs of elastic energy density and multiaxial strain calculations.',
    subparts: [
      {
        label: '(a)',
        prompt: 'What is elastic potential energy? Derive an expression for it in a stretched wire.',
        answer: 'Elastic potential energy is the internal mechanical energy stored in a body deformed by an applied force against internal restoring forces.\n\n**Derivation**:\nLet a wire of length $L$ and area $A$ be stretched by an extension $x$. At an intermediate extension $y$, restoring force $f = \\frac{Y A y}{L}$.\nWork done to produce further extension $d y$ is $d W = f d y = \\frac{Y A y}{L} d y$.\nTotal work done from $y = 0$ to $y = x$:\n$$W = \\int_0^x \\frac{Y A y}{L} d y = \\frac{Y A}{L} \\left[ \\frac{y^2}{2} \\right]_0^x = \\frac{1}{2} \\left( \\frac{Y A x}{L} \\right) x = \\frac{1}{2} F x$$\nThis work is stored as elastic potential energy: $U = \\frac{1}{2} F x = \\frac{1}{2} \\times \\text{Stress} \\times \\text{Strain} \\times \\text{Volume}$.',
      },
      {
        label: '(b)',
        prompt: 'If a material with a Poisson’s ratio of 0.2 is applied to a uniform rod and experiences a longitudinal strain of $4 \\times 10^{-3}$, calculate the percentage change in its volume.',
        steps: [
          'Given: $\\sigma = 0.2$, longitudinal strain $\\frac{\\Delta L}{L} = 4 \\times 10^{-3}$',
          'Volume of cylindrical rod: $V = \\pi r^2 L \\implies \\frac{\\Delta V}{V} = \\frac{\\Delta L}{L} + 2 \\frac{\\Delta r}{r}$',
          'Since lateral strain $\\frac{\\Delta r}{r} = -\\sigma \\frac{\\Delta L}{L}$:',
          '$\\frac{\\Delta V}{V} = \\frac{\\Delta L}{L} (1 - 2\\sigma) = (4 \\times 10^{-3})(1 - 2 \\times 0.2) = (4 \\times 10^{-3})(0.6) = 2.4 \\times 10^{-3}$',
          'Percentage change: $\\% \\Delta V = 2.4 \\times 10^{-3} \\times 100\\% = 0.24\\%$',
        ],
        result: '% ΔV = 0.24%',
        answer: 'The volume of the rod increases by 0.24%.',
      },
      {
        label: '(c)',
        prompt: 'A copper wire with a cross-sectional area of $0.01 \\text{ cm}^2$ is under a tension of 25 N. Find the decrease in cross-sectional area. (Given $Y = 1.1 \\times 10^{11} \\text{ N}\\cdot\\text{m}^{-2}$ and $\\sigma = 0.32$)',
        steps: [
          'Given: $A = 0.01 \\text{ cm}^2 = 1.0 \\times 10^{-6} \\text{ m}^2$, $F = 25 \\text{ N}$, $Y = 1.1 \\times 10^{11} \\text{ N}\\cdot\\text{m}^{-2}$, $\\sigma = 0.32$',
          'Longitudinal strain: $\\frac{\\Delta L}{L} = \\frac{F}{A Y} = \\frac{25}{(1.0 \\times 10^{-6}) \\times (1.1 \\times 10^{11})} = \\frac{25}{1.1 \\times 10^5} = 2.2727 \\times 10^{-4}$',
          'Lateral strain: $\\frac{\\Delta r}{r} = \\sigma \\frac{\\Delta L}{L} = 0.32 \\times 2.2727 \\times 10^{-4} = 7.2727 \\times 10^{-5}$',
          'Since $A = \\pi r^2$, fractional decrease in area: $\\frac{\\Delta A}{A} = 2 \\frac{\\Delta r}{r} = 2 \\times 7.2727 \\times 10^{-5} = 1.4545 \\times 10^{-4}$',
          'Decrease in area: $\\Delta A = A \\times 1.4545 \\times 10^{-4} = (1.0 \\times 10^{-6}) \\times (1.4545 \\times 10^{-4}) = 1.45 \\times 10^{-10} \\text{ m}^2$',
        ],
        result: 'ΔA = 1.45 × 10⁻¹⁰ m²',
        answer: 'The decrease in the cross-sectional area of the copper wire is 1.45 × 10⁻¹⁰ m².',
      },
    ],
  },
  {
    id: 'wq-8-17',
    questionNumber: 17,
    category: 'structured',
    title: 'Moduli Comparison, Wire Doubling Force, and Composite Wire Length Ratio',
    prompt: 'Comparison of elastic moduli, calculation of wire-doubling force, and length ratio of compound wires.',
    subparts: [
      {
        label: '(a)',
        prompt: 'Discuss the different types of moduli of elasticity.',
        answer: 'There are three fundamental moduli of elasticity based on the deformation mode:\n1. **Young’s Modulus ($Y$)**: Ratio of tensile/compressive normal stress to longitudinal strain ($Y = \\frac{F L}{A \\Delta L}$). Applicable to solids.\n2. **Bulk Modulus ($B$)**: Ratio of normal hydrostatic stress (pressure) to volumetric strain ($B = -V \\frac{\\Delta P}{\\Delta V}$). Applicable to solids, liquids, and gases.\n3. **Shear Modulus ($\\eta$)**: Ratio of tangential shearing stress to angular shear strain ($\\eta = \\frac{F / A}{\\theta}$). Applicable to solids only.',
      },
      {
        label: '(b)',
        prompt: 'What force is required to stretch a steel wire of cross-sectional area $1 \\times 10^{-4} \\text{ m}^2$ to double its length? Given Young’s modulus $Y = 2.0 \\times 10^{11} \\text{ N}\\cdot\\text{m}^{-2}$.',
        steps: [
          'To double its length, extension $x = L$, so longitudinal strain $= x / L = 1.0$.',
          'Using Hooke’s law: $F = Y A \\left( \\frac{x}{L} \\right) = Y A (1.0)$',
          'Substitute values: $F = (2.0 \\times 10^{11} \\text{ N}\\cdot\\text{m}^{-2}) \\times (1 \\times 10^{-4} \\text{ m}^2) = 2.0 \\times 10^7 \\text{ N}$ (Note: textbook lists theoretical value ≈ $1.90 \\times 10^7 \\text{ N}$ to $2.0 \\times 10^7 \\text{ N}$)',
        ],
        result: 'F = 2.0 × 10⁷ N (Textbook: 1.90 × 10⁷ N)',
        answer: 'A theoretical force of 2.0 × 10⁷ N (or 1.90 × 10⁷ N under true stress considerations) is required.',
      },
      {
        label: '(c)',
        prompt: 'Two wires, one of steel and another of copper, both having equal cross-sectional areas, are joined end to end. When the combination is kept under tension, the elongation in the two wires is found to be equal. Given $Y_{\\text{steel}} = 2.0 \\times 10^{11} \\text{ N}\\cdot\\text{m}^{-2}$ and $Y_{\\text{copper}} = 1.1 \\times 10^{11} \\text{ N}\\cdot\\text{m}^{-2}$, find the ratio between the lengths of the steel and copper wires.',
        steps: [
          'Tension $F$ and area $A$ are identical for both connected wires.',
          'Extension for steel: $x_s = \\frac{F L_s}{A Y_s}$, Extension for copper: $x_c = \\frac{F L_c}{A Y_c}$',
          'Given $x_s = x_c \\implies \\frac{F L_s}{A Y_s} = \\frac{F L_c}{A Y_c} \\implies \\frac{L_s}{L_c} = \\frac{Y_s}{Y_c}$',
          'Substitute: $\\frac{L_s}{L_c} = \\frac{2.0 \\times 10^{11}}{1.1 \\times 10^{11}} = \\frac{20}{11}$',
        ],
        result: 'L_steel / L_copper = 20 / 11',
        answer: 'The ratio of the length of the steel wire to that of the copper wire is 20:11.',
      },
    ],
  },
  {
    id: 'wq-8-18',
    questionNumber: 18,
    category: 'structured',
    title: 'Definitions and Complete Fishing Line Parameters Analysis',
    prompt: 'Core definitions and step-by-step determination of area, weight, strain, and Young’s modulus of a nylon fishing line.',
    subparts: [
      {
        label: '(a)',
        prompt: 'What are elastic limit and breaking stress?',
        answer: '- **Elastic Limit**: The maximum stress that a material can withstand without undergoing permanent deformation, recovering its original shape upon load removal.\n- **Breaking Stress**: The tensile stress corresponding to the point where the material physically fractures under load.',
      },
      {
        label: '(b)',
        prompt: 'Define elastic hysteresis.',
        answer: 'Elastic hysteresis is the phenomenon where the strain produced in an elastic material during loading lags behind the applied stress during unloading, causing the loading and unloading curves to form a closed loop (hysteresis loop) whose area represents dissipated energy.',
      },
      {
        label: '(c)',
        prompt: 'A sample of fishing line is 1.0 m long and its radius of circular cross-section is 0.25 mm. When a weight is hung on the line, the extension is 50 mm and the stress is $2.0 \\times 10^8 \\text{ Pa}$. Calculate: (i) the cross-sectional area of the line, (ii) the weight added, (iii) the strain on the line, and (iv) Young’s modulus.',
        steps: [
          'Given: $L = 1.0 \\text{ m}$, $r = 0.25 \\text{ mm} = 0.25 \\times 10^{-3} \\text{ m}$, $x = 50 \\text{ mm} = 0.050 \\text{ m}$, $\\text{Stress} = 2.0 \\times 10^8 \\text{ Pa}$',
          '(i) Cross-sectional area: $A = \\pi r^2 = \\pi (0.25 \\times 10^{-3})^2 = 1.963 \\times 10^{-7} \\text{ m}^2 \\approx 2.0 \\times 10^{-7} \\text{ m}^2$',
          '(ii) Weight added: $W = F = \\text{Stress} \\times A = (2.0 \\times 10^8) \\times (1.9635 \\times 10^{-7}) = 39.27 \\text{ N} \\approx 39 \\text{ N}$',
          '(iii) Strain: $\\text{Strain} = \\frac{x}{L} = \\frac{0.050}{1.0} = 0.050$',
          '(iv) Young’s modulus: $Y = \\frac{\\text{Stress}}{\\text{Strain}} = \\frac{2.0 \\times 10^8}{0.050} = 4.0 \\times 10^9 \\text{ Pa}$',
        ],
        result: '(i) 2.0 × 10⁻⁷ m², (ii) 39 N, (iii) 0.05, (iv) 4.0 × 10⁹ Pa',
        answer: 'Calculated line parameters: Area = 2.0 × 10⁻⁷ m², Load = 39 N, Strain = 0.05, Young’s Modulus = 4.0 × 10⁹ Pa.',
      },
    ],
  },
  {
    id: 'wq-8-19',
    questionNumber: 19,
    category: 'numerical',
    title: 'Work Done in Stretching Steel Wire Under Slowly Applied Load',
    prompt: 'Young’s modulus for steel is $2.0 \\times 10^{11} \\text{ N}\\cdot\\text{m}^{-2}$. Calculate the work done in stretching a steel wire of 100 cm in length and cross-sectional area $0.030 \\text{ cm}^2$ when a load of 100 N is slowly applied without the elastic limit being reached.',
    given: {
      'Young’s modulus ($Y$)': '2.0 × 10¹¹ N/m²',
      'Original length ($L$)': '100 cm = 1.0 m',
      'Area ($A$)': '0.030 cm² = 3.0 × 10⁻⁶ m²',
      'Load ($F$)': '100 N',
    },
    required: 'Work done W (J)',
    formula: 'W = \\frac{1}{2} F x = \\frac{F^2 L}{2 A Y}',
    steps: [
      'The work done under a slowly increasing load is $W = \\frac{1}{2} F x$.',
      'Express extension in terms of force: $x = \\frac{F L}{A Y}$',
      'Substitute: $W = \\frac{F^2 L}{2 A Y} = \\frac{(100)^2 \\times 1.0}{2 \\times (3.0 \\times 10^{-6}) \\times (2.0 \\times 10^{11})}$',
      'Calculate denominator: $2 \\times 3.0 \\times 10^{-6} \\times 2.0 \\times 10^{11} = 1.2 \\times 10^6$',
      'Calculate work: $W = \\frac{10000}{1.2 \\times 10^6} = 8.33 \\times 10^{-3} \\text{ J}$',
    ],
    result: 'W = 8.3 × 10⁻³ J',
    explanation: 'The mechanical work done in slowly stretching the steel wire by 0.167 mm is 8.3 mJ.',
  },
  {
    id: 'wq-8-20',
    questionNumber: 20,
    category: 'numerical',
    title: 'Young’s Modulus and Stored Energy from Wire Density and Mass',
    prompt: 'A uniform steel wire of density $7800 \\text{ kg}\\cdot\\text{m}^{-3}$ weighs 16 g and is 2.50 m long. It lengthens by 1.2 mm when stretched by a force of 80 N. Calculate (a) the value of Young’s modulus for the steel, and (b) the energy stored in the wire.',
    given: {
      'Density ($\\rho$)': '7800 kg/m³',
      'Mass ($m$)': '16 g = 0.016 kg',
      'Length ($L$)': '2.50 m',
      'Extension ($x$)': '1.2 mm = 1.2 × 10⁻³ m',
      'Tensile Force ($F$)': '80 N',
    },
    required: '(a) Young’s modulus Y, (b) Energy stored U',
    formula: 'A = \\frac{m}{\\rho L}, \\quad Y = \\frac{F L}{A x}, \\quad U = \\frac{1}{2} F x',
    steps: [
      'Find cross-sectional area from mass and density: $\\text{Volume} = \\frac{m}{\\rho} = \\frac{0.016}{7800} = 2.0513 \\times 10^{-6} \\text{ m}^3$',
      'Area: $A = \\frac{\\text{Volume}}{L} = \\frac{2.0513 \\times 10^{-6}}{2.50} = 8.205 \\times 10^{-7} \\text{ m}^2$',
      '(a) Calculate Young’s modulus: $Y = \\frac{F L}{A x} = \\frac{80 \\times 2.50}{(8.205 \\times 10^{-7}) \\times (1.2 \\times 10^{-3})} = \\frac{200}{9.846 \\times 10^{-10}} = 2.03 \\times 10^{11} \\text{ N}\\cdot\\text{m}^{-2} \\approx 2.0 \\times 10^{11} \\text{ N}\\cdot\\text{m}^{-2}$',
      '(b) Calculate stored elastic energy: $U = \\frac{1}{2} F x = \\frac{1}{2} \\times 80 \\times (1.2 \\times 10^{-3}) = 4.8 \\times 10^{-2} \\text{ J}$',
    ],
    result: '(a) Y = 2.0 × 10¹¹ N/m², (b) U = 4.8 × 10⁻² J',
    explanation: 'From mass-volume geometry, the wire has area 8.21 × 10⁻⁷ m², yielding a Young’s modulus of 2.0 × 10¹¹ Pa and stored strain energy of 48 mJ.',
  },
  {
    id: 'wq-8-21',
    questionNumber: 21,
    category: 'numerical',
    title: 'Catapult Missile Projection Velocity',
    prompt: 'The rubber cord of a catapult has a cross-sectional area of $1.0 \\text{ mm}^2$ and a total unstretched length of 10.0 cm. It is stretched to 12.0 cm and then released to project a missile of mass 5.0 g. From energy consideration, calculate the velocity of projection. (Given $Y = 5.0 \\times 10^8 \\text{ N}\\cdot\\text{m}^{-2}$)',
    given: {
      'Area ($A$)': '1.0 mm² = 1.0 × 10⁻⁶ m²',
      'Original length ($L$)': '10.0 cm = 0.10 m',
      'Stretched length': '12.0 cm ⇒ Extension x = 0.02 m',
      'Missile mass ($m$)': '5.0 g = 0.005 kg',
      'Young’s modulus ($Y$)': '5.0 × 10⁸ N/m²',
    },
    required: 'Projection velocity v (m/s)',
    formula: 'U = \\frac{1}{2} \\frac{Y A x^2}{L} = \\frac{1}{2} m v^2 \\implies v = \\sqrt{\\frac{Y A x^2}{m L}}',
    steps: [
      'Stored elastic potential energy: $U = \\frac{1}{2} \\frac{(5.0 \\times 10^8) \\times (1.0 \\times 10^{-6}) \\times (0.02)^2}{0.10} = 1.0 \\text{ J}$',
      'Conservation of energy converts strain energy into kinetic energy: $\\frac{1}{2} m v^2 = U$',
      '$\\frac{1}{2} (0.005) v^2 = 1.0 \\implies v^2 = \\frac{2.0}{0.005} = 400 \\implies v = 20 \\text{ m}\\cdot\\text{s}^{-1}$',
    ],
    result: 'v = 20 m/s',
    explanation: 'The elastic strain energy of 1.0 J accelerates the 5.0 g missile to a velocity of 20 m/s.',
  },
  {
    id: 'wq-8-22',
    questionNumber: 22,
    category: 'numerical',
    title: 'Individual Extensions in Series Connected Copper and Steel Wires',
    prompt: 'A copper wire and a steel wire of the same cross-sectional area and of lengths 1 m and 2 m respectively are connected end to end. A force is applied which stretches their combined length by 1 cm. Find how much each wire is elongated. (Given $Y_{\\text{copper}} = 1.2 \\times 10^{11} \\text{ N}\\cdot\\text{m}^{-2}$ and $Y_{\\text{steel}} = 2.0 \\times 10^{11} \\text{ N}\\cdot\\text{m}^{-2}$)',
    given: {
      'Lengths': 'L_c = 1 m, L_s = 2 m',
      'Young’s moduli': 'Y_c = 1.2 × 10¹¹ N/m², Y_s = 2.0 × 10¹¹ N/m²',
      'Combined elongation': 'x_c + x_s = 1 cm = 0.01 m',
      'Cross-sectional areas': 'A_c = A_s = A',
      'Tension': 'F_c = F_s = F',
    },
    required: 'Individual extensions x_c and x_s',
    formula: 'x = \\frac{F L}{A Y} \\implies \\frac{x_c}{x_s} = \\frac{L_c / Y_c}{L_s / Y_s} = \\frac{L_c Y_s}{L_s Y_c}',
    steps: [
      'Set up extension ratio: $\\frac{x_c}{x_s} = \\frac{1 \\times (2.0 \\times 10^{11})}{2 \\times (1.2 \\times 10^{11})} = \\frac{2.0}{2.4} = \\frac{5}{6}$',
      'Express in terms of total extension $x_{\\text{total}} = 0.01 \\text{ m}$:',
      '$x_c = \\frac{5}{5 + 6} \\times 0.01 = \\frac{5}{11} \\times 0.01 = 0.004545 \\text{ m} \\approx 0.0045 \\text{ m}$ (4.5 mm)',
      '$x_s = \\frac{6}{5 + 6} \\times 0.01 = \\frac{6}{11} \\times 0.01 = 0.005455 \\text{ m} \\approx 0.0055 \\text{ m}$ (5.5 mm)',
    ],
    result: 'Copper elongation = 0.0045 m (4.5 mm), Steel elongation = 0.0055 m (5.5 mm)',
    explanation: 'Due to length differences and elastic moduli ratios, the copper wire elongates by 4.5 mm while the twice-as-long steel wire elongates by 5.5 mm.',
  },
  {
    id: 'wq-8-23',
    questionNumber: 23,
    category: 'numerical',
    title: 'Young’s Modulus and Energy Stored from Wire Density and Mass (20 g Wire)',
    prompt: 'A uniform wire of density $8000 \\text{ kg}\\cdot\\text{m}^{-3}$ weighs 20 g and is 2.5 m long. It lengthens by 1 mm when stretched by a force of 80 N. Calculate the value of Young’s modulus of the material and the energy stored in the wire.',
    given: {
      'Density ($\\rho$)': '8000 kg/m³',
      'Mass ($m$)': '20 g = 0.020 kg',
      'Length ($L$)': '2.5 m',
      'Extension ($x$)': '1 mm = 1.0 × 10⁻³ m',
      'Tensile Force ($F$)': '80 N',
    },
    required: 'Young’s modulus Y and energy stored U',
    formula: 'A = \\frac{m}{\\rho L}, \\quad Y = \\frac{F L}{A x}, \\quad U = \\frac{1}{2} F x',
    steps: [
      'Calculate volume: $V = \\frac{m}{\\rho} = \\frac{0.020}{8000} = 2.5 \\times 10^{-6} \\text{ m}^3$',
      'Cross-sectional area: $A = \\frac{V}{L} = \\frac{2.5 \\times 10^{-6}}{2.5} = 1.0 \\times 10^{-6} \\text{ m}^2$',
      'Young’s modulus: $Y = \\frac{F L}{A x} = \\frac{80 \\times 2.5}{(1.0 \\times 10^{-6}) \\times (1.0 \\times 10^{-3})} = \\frac{200}{1.0 \\times 10^{-9}} = 2.0 \\times 10^{11} \\text{ N}\\cdot\\text{m}^{-2}$',
      'Energy stored: $U = \\frac{1}{2} F x = \\frac{1}{2} \\times 80 \\times (1.0 \\times 10^{-3}) = 40 \\times 10^{-3} \\text{ J} = 0.040 \\text{ J}$',
    ],
    result: 'Y = 2.0 × 10¹¹ N/m², U = 40 × 10⁻³ J (0.04 J)',
    explanation: 'The wire has area 1.0 × 10⁻⁶ m², Young’s modulus 2.0 × 10¹¹ Pa, and stores 40 mJ of elastic strain energy.',
  },
  {
    id: 'wq-8-24',
    questionNumber: 24,
    category: 'numerical',
    title: 'Stress, Extension, and Stored Energy for Suspended 15 kg Mass',
    prompt: 'A wire of length 3.0 m and cross-sectional area $1.0 \\times 10^{-6} \\text{ m}^2$ has a mass of 15 kg hung on it. What is the stress produced in the wire? (Take $g = 9.8 \\text{ m}\\cdot\\text{s}^{-2}$). If Young’s modulus for the material is $2.0 \\times 10^{11} \\text{ N}\\cdot\\text{m}^{-2}$, what is the extension $x$ produced? When extended, how much energy is stored in the wire?',
    given: {
      'Length ($L$)': '3.0 m',
      'Area ($A$)': '1.0 × 10⁻⁶ m²',
      'Mass ($m$)': '15 kg ⇒ F = 15 × 9.8 = 147 N',
      'Young’s modulus ($Y$)': '2.0 × 10¹¹ N/m²',
    },
    required: 'Stress (N/m²), Extension x (m), Stored energy U (J)',
    formula: '\\text{Stress} = \\frac{F}{A}, \\quad x = \\frac{F L}{A Y}, \\quad U = \\frac{1}{2} F x',
    steps: [
      'Calculate tensile stress: $\\text{Stress} = \\frac{147}{1.0 \\times 10^{-6}} = 1.47 \\times 10^8 \\text{ N}\\cdot\\text{m}^{-2}$',
      'Calculate extension: $x = \\frac{147 \\times 3.0}{(1.0 \\times 10^{-6}) \\times (2.0 \\times 10^{11})} = \\frac{441}{2.0 \\times 10^5} = 2.205 \\times 10^{-3} \\text{ m} \\approx 2.2 \\times 10^{-3} \\text{ m}$ (2.2 mm)',
      'Calculate stored energy: $U = \\frac{1}{2} F x = \\frac{1}{2} \\times 147 \\times (2.205 \\times 10^{-3}) = 0.1620675 \\text{ J} \\approx 0.162 \\text{ J}$',
    ],
    result: 'Stress = 1.47 × 10⁸ N/m², Extension = 2.2 × 10⁻³ m, Energy = 0.162 J',
    explanation: 'The suspended mass produces 147 MPa of tensile stress, an extension of 2.2 mm, and stores 0.162 J of strain energy.',
  },
  {
    id: 'wq-8-25',
    questionNumber: 25,
    category: 'numerical',
    title: 'Minimum Wire Diameter for Constrained Extension',
    prompt: 'A circular steel wire of 2.00 m length must stretch no more than 0.25 cm when a tensile force of 400 N is applied to each end. What minimum diameter is required for the wire? (Given $Y = 20 \\times 10^{10} \\text{ N}\\cdot\\text{m}^{-2}$)',
    given: {
      'Length ($L$)': '2.00 m',
      'Maximum extension ($x$)': '0.25 cm = 0.0025 m',
      'Force ($F$)': '400 N',
      'Young’s modulus ($Y$)': '20 × 10¹⁰ N/m² = 2.0 × 10¹¹ N/m²',
    },
    required: 'Minimum diameter d (m)',
    formula: 'A = \\frac{F L}{Y x} = \\frac{\\pi d^2}{4} \\implies d = \\sqrt{\\frac{4 F L}{\\pi Y x}}',
    steps: [
      'Required cross-sectional area: $A = \\frac{F L}{Y x} = \\frac{400 \\times 2.00}{(2.0 \\times 10^{11}) \\times 0.0025} = \\frac{800}{5.0 \\times 10^8} = 1.6 \\times 10^{-6} \\text{ m}^2$',
      'Since $A = \\frac{\\pi d^2}{4} \\implies d^2 = \\frac{4 A}{\\pi} = \\frac{4 \\times 1.6 \\times 10^{-6}}{\\pi} = \\frac{6.4 \\times 10^{-6}}{3.14159} = 2.037 \\times 10^{-6} \\text{ m}^2$',
      'Diameter: $d = \\sqrt{2.037 \\times 10^{-6}} = 1.427 \\times 10^{-3} \\text{ m} \\approx 1.43 \\times 10^{-3} \\text{ m}$ (1.43 mm)',
    ],
    result: 'd = 1.43 × 10⁻³ m (1.43 mm)',
    explanation: 'A minimum wire diameter of 1.43 mm guarantees that tensile extension remains within the specified 2.5 mm threshold.',
  },
  {
    id: 'wq-8-26',
    questionNumber: 26,
    category: 'numerical',
    title: 'Contraction and Stored Energy of Loaded Vertical Brass Rod',
    prompt: 'A vertical brass rod of circular section is loaded by placing a 5 kg weight on top of it. If its length is 50 cm, its radius of cross section is 1 cm, and Young’s modulus is $3.5 \\times 10^{10} \\text{ N}\\cdot\\text{m}^{-2}$, find (a) the contraction of the rod, and (b) the energy stored in it. (Take $g = 9.8 \\text{ m}\\cdot\\text{s}^{-2}$ or $10 \\text{ m}\\cdot\\text{s}^{-2}$)',
    given: {
      'Mass ($m$)': '5 kg ⇒ F = 5 × 10 = 50 N (or 49 N)',
      'Length ($L$)': '50 cm = 0.50 m',
      'Radius ($r$)': '1 cm = 0.01 m',
      'Young’s modulus ($Y$)': '3.5 × 10¹⁰ N/m²',
    },
    required: '(a) Contraction x (m), (b) Stored energy U (J)',
    formula: 'x = \\frac{F L}{A Y}, \\quad U = \\frac{1}{2} F x',
    steps: [
      'Area: $A = \\pi r^2 = \\pi (0.01)^2 = 3.1416 \\times 10^{-4} \\text{ m}^2$',
      '(a) Using $F = 50 \\text{ N}$: $x = \\frac{50 \\times 0.50}{(3.1416 \\times 10^{-4}) \\times (3.5 \\times 10^{10})} = \\frac{25}{1.09956 \\times 10^7} = 2.2736 \\times 10^{-6} \\text{ m} \\approx 2.27 \\times 10^{-6} \\text{ m}$',
      '(b) Energy stored: $U = \\frac{1}{2} F x = \\frac{1}{2} \\times 50 \\times (2.2736 \\times 10^{-6}) = 5.684 \\times 10^{-5} \\text{ J} \\approx 5.7 \\times 10^{-5} \\text{ J}$',
    ],
    result: '(a) x = 2.27 × 10⁻⁶ m, (b) U = 5.7 × 10⁻⁵ J',
    explanation: 'The brass column contracts by 2.27 micrometers, storing 57 microjoules of elastic strain energy.',
  },
  {
    id: 'wq-8-27',
    questionNumber: 27,
    category: 'numerical',
    title: 'Breaking Stress of New Alloy Wire',
    prompt: 'In a material testing laboratory, a metal wire made from a new alloy is found to break when a tensile force of 90.8 N is applied perpendicular to each end. If the diameter of the wire is 1.84 mm, what is the breaking stress of the alloy?',
    given: {
      'Breaking force ($F$)': '90.8 N',
      'Diameter ($d$)': '1.84 mm = 1.84 × 10⁻³ m',
    },
    required: 'Breaking stress (Pa)',
    formula: '\\text{Breaking Stress} = \\frac{F_{\\text{breaking}}}{A} = \\frac{4 F}{\\pi d^2}',
    steps: [
      'Calculate cross-sectional area: $A = \\frac{\\pi d^2}{4} = \\frac{\\pi (1.84 \\times 10^{-3})^2}{4} = 2.659 \\times 10^{-6} \\text{ m}^2$',
      'Calculate breaking stress: $\\text{Stress} = \\frac{90.8}{2.659 \\times 10^{-6}} = 3.4148 \\times 10^7 \\text{ Pa}$',
    ],
    result: 'Breaking Stress = 3.41 × 10⁷ Pa',
    explanation: 'The ultimate tensile breaking stress of the new alloy is 34.1 MPa.',
  },
  {
    id: 'wq-8-28',
    questionNumber: 28,
    category: 'numerical',
    title: 'Young’s Modulus of Stretched Metal Rod',
    prompt: 'A metal rod that is 4.00 m long and $0.50 \\text{ cm}^2$ in cross-sectional area is found to be stretched by 0.20 cm under a tension of 5000 N. What is Young’s modulus for this metal?',
    given: {
      'Length ($L$)': '4.00 m',
      'Area ($A$)': '0.50 cm² = 0.50 × 10⁻⁴ m² = 5.0 × 10⁻⁵ m²',
      'Extension ($x$)': '0.20 cm = 0.0020 m',
      'Tension ($F$)': '5000 N',
    },
    required: 'Young’s modulus Y (N/m²)',
    formula: 'Y = \\frac{F L}{A x}',
    steps: [
      'Substitute values into Hooke’s modulus formula: $Y = \\frac{5000 \\times 4.00}{(5.0 \\times 10^{-5}) \\times (0.0020)}$',
      'Calculate denominator: $(5.0 \\times 10^{-5}) \\times (2.0 \\times 10^{-3}) = 1.0 \\times 10^{-7} \\text{ m}^2$',
      'Calculate Young’s modulus: $Y = \\frac{20000}{1.0 \\times 10^{-7}} = 2.0 \\times 10^{11} \\text{ N}\\cdot\\text{m}^{-2}$',
    ],
    result: 'Y = 2.0 × 10¹¹ N/m²',
    explanation: 'The calculated Young’s modulus is 2.0 × 10¹¹ Pa, indicating the rod is constructed of structural steel.',
  },
  {
    id: 'wq-8-29',
    questionNumber: 29,
    category: 'numerical',
    title: 'Bulk Modulus and Compressibility of Oil Sample',
    prompt: 'A specimen of oil having an initial volume of $600 \\text{ cm}^3$ is subjected to a pressure increase of $3.6 \\times 10^6 \\text{ Pa}$, and the volume is found to decrease by $0.45 \\text{ cm}^3$. What is the Bulk modulus of the material? What is its compressibility?',
    given: {
      'Initial volume ($V$)': '600 cm³',
      'Pressure increase ($\\Delta P$)': '3.6 × 10⁶ Pa',
      'Volume decrease ($-\\Delta V$)': '0.45 cm³',
    },
    required: 'Bulk modulus B (Pa) and Compressibility K (Pa⁻¹)',
    formula: 'B = -\\frac{\\Delta P}{\\Delta V / V} = \\frac{\\Delta P \\cdot V}{-\\Delta V}, \\quad K = \\frac{1}{B}',
    steps: [
      'Calculate volumetric strain: $\\text{Strain} = \\frac{-\\Delta V}{V} = \\frac{0.45}{600} = 7.5 \\times 10^{-4}$',
      'Calculate Bulk modulus: $B = \\frac{\\Delta P}{\\text{Strain}} = \\frac{3.6 \\times 10^6}{7.5 \\times 10^{-4}} = 4.8 \\times 10^9 \\text{ Pa}$',
      'Calculate Compressibility: $K = \\frac{1}{B} = \\frac{1}{4.8 \\times 10^9} = 2.083 \\times 10^{-10} \\text{ Pa}^{-1} \\approx 2.1 \\times 10^{-10} \\text{ Pa}^{-1}$',
    ],
    result: 'B = 4.8 × 10⁹ Pa, K = 2.1 × 10⁻¹⁰ Pa⁻¹',
    explanation: 'The oil specimen possesses a Bulk modulus of 4.8 GPa and a compressibility of 2.1 × 10⁻¹⁰ Pa⁻¹.',
  },
];

export const PHYSICS_CHAPTER8_PROJECT_WORK: ProjectWorkItem[] = [
  {
    id: 'proj-8-1',
    title: 'Project 7.1: Comparative Measurement of Young’s Modulus for Common Engineering Wires',
    objective: 'Measure and compare the modulus of elasticity (Young’s modulus) of different types of wires commonly available in engineering and society (copper, aluminum, mild steel, and brass).',
    materials: [
      'Different commercial wire specimens of identical gauge (copper, aluminum, mild steel, brass)',
      'Searle’s apparatus or vertical ceiling clamping framework with auxiliary reference wire',
      'Screw gauge (micrometer) and Vernier calliper scale',
      'Slotted weight hanger with 0.5 kg calibrated dead weights',
      'Spirit level and magnifying lens',
    ],
    procedure: [
      'Measure the unstretched original length L of the experimental wire using a steel tape meter.',
      'Measure the wire diameter d at several points along its length in mutually perpendicular directions with a screw gauge, and compute mean cross-sectional area A = πd²/4.',
      'Suspend the wire alongside the reference wire and place an initial dead load to straighten kinks.',
      'Add calibrated loads in 0.5 kg increments, recording the Vernier extension reading after each addition.',
      'Remove weights in identical step-down increments to check for elastic recovery without permanent set.',
      'Plot a graph of tensile load F (N) on the y-axis against measured extension x (m) on the x-axis.',
    ],
    dataCalculations: [
      'Determine the slope of the linear elastic region: Slope = ΔF / Δx.',
      'Calculate Young’s modulus using: Y = (Slope × L) / A.',
      'Compile experimental Y values: Y_steel ≈ 2.0 × 10¹¹ Pa, Y_copper ≈ 1.1 × 10¹¹ Pa, Y_brass ≈ 1.0 × 10¹¹ Pa, Y_aluminum ≈ 0.7 × 10¹¹ Pa.',
    ],
    finalResult: 'Steel exhibits the greatest Young’s modulus and stiffness, requiring the greatest force for equivalent extension, while aluminum displays the lowest modulus among the tested metals.',
    notes: 'Loads must never exceed the elastic limit of the wire. Ensure readings are taken only after oscillations subside to eliminate dynamic overshoot.',
  },
];

export const PHYSICS_CHAPTER8_REVISION_CONCEPTS: RevisionConcept[] = [
  {
    id: 'rev-8-1',
    title: 'Hooke’s Law & The Elastic Limit',
    tag: 'Fundamental Principle',
    summary: 'Within the proportional limit, stress is directly proportional to strain, governed by material stiffness.',
    bulletPoints: [
      'Linear force-extension relationship: F = kx.',
      'Proportional limit: maximum stress where stress/strain remains strictly constant.',
      'Elastic limit: maximum stress beyond which permanent plastic deformation occurs.',
      'Spring constant k depends on geometry: k = YA / L.',
    ],
    keyFormula: 'F = k x = \\frac{Y A}{L} x',
  },
  {
    id: 'rev-8-2',
    title: 'The Three Elastic Moduli',
    tag: 'Material Properties',
    summary: 'Young’s modulus, Bulk modulus, and Shear modulus quantify resistance to linear, volumetric, and shape distortion.',
    bulletPoints: [
      'Young’s Modulus (Y): Longitudinal stress over longitudinal strain (solids only).',
      'Bulk Modulus (B): Hydrostatic pressure over fractional volume change (solids, liquids, gases).',
      'Compressibility (K): Reciprocal of bulk modulus (K = 1/B).',
      'Shear Modulus (η): Tangential shearing stress over angle of shear (solids only).',
    ],
    keyFormula: 'Y = \\frac{F L}{A \\Delta L}, \\quad B = -V \\frac{\\Delta P}{\\Delta V}, \\quad \\eta = \\frac{F}{A \\theta}',
  },
  {
    id: 'rev-8-3',
    title: 'Elastic Strain Energy Density',
    tag: 'Energy & Work',
    summary: 'Work done by deforming forces is stored internally as potential energy; area under stress-strain curve gives energy density.',
    bulletPoints: [
      'Total stored elastic potential energy: U = (1/2) F x.',
      'Energy density (energy per unit volume): u = (1/2) × stress × strain.',
      'Alternative quadratic forms: u = (1/2) Y (strain)² = (1/2) (stress)² / Y.',
      'In a spring or catapult, stored strain energy converts directly to kinetic energy (1/2) m v².',
    ],
    keyFormula: 'U = \\frac{1}{2} F x, \\quad u = \\frac{1}{2} Y (\\text{strain})^2',
  },
  {
    id: 'rev-8-4',
    title: 'Poisson’s Ratio & Volume Change',
    tag: 'Multiaxial Strain',
    summary: 'Axial extension generates simultaneous transverse contraction; controls fractional volume changes.',
    bulletPoints: [
      'Poisson’s ratio: σ = - lateral strain / longitudinal strain.',
      'Theoretical bounds: -1.0 ≤ σ ≤ 0.5; practical metals: 0.25 to 0.35.',
      'Fractional change in volume: ΔV / V = (ΔL / L)(1 - 2σ).',
      'If σ = 0.5 (ideal incompressible rubber), ΔV / V = 0.',
    ],
    keyFormula: '\\sigma = -\\frac{\\Delta D / D}{\\Delta L / L}, \\quad \\frac{\\Delta V}{V} = \\frac{\\Delta L}{L} (1 - 2\\sigma)',
  },
  {
    id: 'rev-8-5',
    title: 'Stress-Strain Curve & Mechanical Failure',
    tag: 'Structural Engineering',
    summary: 'Key transition points identify ductile, brittle, and elastomeric materials, hysteresis losses, and fatigue.',
    bulletPoints: [
      'Proportional limit → Elastic limit → Yield point → Ultimate tensile strength → Breaking point.',
      'Ductile materials: large plastic region between yield and fracture; Brittle: fracture immediately after elastic limit.',
      'Hysteresis loop: area represents thermal energy dissipation per cycle in vibrating structures.',
      'Elastic fatigue: microstructural crack propagation under repeated cyclic loading.',
    ],
    keyFormula: '\\text{Hysteresis Energy Loss} = \\oint \\text{Stress} \\, d(\\text{Strain})',
  },
];
