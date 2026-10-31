// Grade 11 Physics Chapter 10: Thermal Expansion Learning Content
// Master CDC Curriculum & 2024 First Edition Textbook Alignment (Curriculum Development Centre, Sanothimi)
// Comprehensive Source Inventory: Pages 222–245

export type PhysicsChapter10Module = 'notes' | 'numericals' | 'exercises' | 'important';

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

export const PHYSICS_CHAPTER10_METADATA = {
  chapterNumber: 10,
  chapterTitle: 'Thermal Expansion',
  curriculumArea: 'Heat and Thermodynamics',
  subjectId: 'g11-sci-physics',
  chapterId: 'g11-phy-c10',
  totalTheorySections: 12,
  totalWorkedExamples: 6,
  totalMcqs: 15,
  totalWrittenQuestions: 13,
  totalProjects: 2,
  totalRevisionConcepts: 5,
};

export const PHYSICS_CHAPTER10_NOTES: PhysicsSection[] = [
  {
    id: 'sec-10-1',
    sectionNumber: '10.1',
    title: 'Introduction to Thermal Expansion',
    summary: 'Microscopic origin of expansion from asymmetric interatomic potential energy well.',
    learningOutcomes: [
      'Explain thermal expansion from the asymmetric interatomic potential energy curve.',
      'Differentiate between isotropic and anisotropic expansion.',
    ],
    content: `When a substance is heated, the thermal vibrational amplitude of its atoms and molecules increases. 
- Because the interatomic potential energy curve is **asymmetric** (repulsive forces at close approach rise much steeper than attractive forces at larger separations), as vibrational energy increases, the mean equilibrium separation between adjacent atoms increases.
- Consequently, almost all solids, liquids, and gases expand when heated and contract when cooled.`,
  },
  {
    id: 'sec-10-2',
    sectionNumber: '10.2',
    title: 'Linear Expansion of Solids',
    summary: 'Definition of coefficient of linear expansion α, units, and fractional length change.',
    learningOutcomes: [
      'Define linear expansivity $\\alpha$ and state its SI unit.',
      'Derive the formula for final length $L_2 = L_1(1 + \\alpha \\Delta T)$.',
    ],
    content: `Linear expansion refers to the increase in length of a solid rod or wire upon heating.

Experimentally, the increase in length $\\Delta L = L_2 - L_1$ is directly proportional to the initial length $L_1$ and the temperature increase $\\Delta T$:

$$\\Delta L \\propto L_1 \\Delta T \\implies \\Delta L = \\alpha L_1 \\Delta T$$

where $\\alpha$ is the **coefficient of linear expansion** (linear expansivity):

$$\\alpha = \\frac{\\Delta L}{L_1 \\Delta T} = \\frac{L_2 - L_1}{L_1 (T_2 - T_1)}$$

- **Final Length**: $L_2 = L_1 (1 + \\alpha \\Delta T)$
- **SI Unit**: $\\text{K}^{-1}$ or $^\\circ\\text{C}^{-1}$.
- In Fahrenheit scale: $\\alpha_F = \\frac{5}{9} \\alpha_C$.`,
  },
  {
    id: 'sec-10-3',
    sectionNumber: '10.3',
    title: 'Superficial Expansion of Solids',
    summary: 'Area expansion, coefficient of superficial expansion β, and relation to linear expansivity.',
    learningOutcomes: [
      'Define superficial expansivity $\\beta$.',
      'Derive the relationship $\\beta = 2\\alpha$ for isotropic solids.',
    ],
    content: `Superficial expansion is the increase in the surface area of a two-dimensional solid sheet upon heating:

$$\\Delta A = \\beta A_1 \\Delta T \\implies A_2 = A_1 (1 + \\beta \\Delta T)$$

where $\\beta$ is the **coefficient of superficial expansion**:

$$\\beta = \\frac{\\Delta A}{A_1 \\Delta T}$$

### Derivation of $\\beta = 2\\alpha$:
Consider a square metal sheet of initial side length $L_1$ and area $A_1 = L_1^2$.
Upon heating by $\\Delta T$, new side length $L_2 = L_1(1 + \\alpha \\Delta T)$.
New area:
$$A_2 = L_2^2 = L_1^2 (1 + \\alpha \\Delta T)^2 = A_1 (1 + 2\\alpha \\Delta T + \\alpha^2 \\Delta T^2)$$

Since $\\alpha \\approx 10^{-5}$, the quadratic term $\\alpha^2 \\Delta T^2 \\ll 1$ is negligible:
$$A_2 \\approx A_1 (1 + 2\\alpha \\Delta T)$$

Comparing with $A_2 = A_1(1 + \\beta \\Delta T)$, we obtain:
$$\\beta = 2 \\alpha$$`,
  },
  {
    id: 'sec-10-4',
    sectionNumber: '10.4',
    title: 'Cubical (Volume) Expansion of Solids',
    summary: 'Volume expansion, coefficient of cubical expansion γ, and relation γ = 3α.',
    learningOutcomes: [
      'Define cubical expansivity $\\gamma$.',
      'Derive the ratio $\\alpha : \\beta : \\gamma = 1 : 2 : 3$ for isotropic materials.',
    ],
    content: `Cubical (volume) expansion is the three-dimensional volumetric increase of a solid body upon heating:

$$\\Delta V = \\gamma V_1 \\Delta T \\implies V_2 = V_1 (1 + \\gamma \\Delta T)$$

where $\\gamma$ is the **coefficient of cubical expansion**:

$$\\gamma = \\frac{\\Delta V}{V_1 \\Delta T}$$

### Derivation of $\\gamma = 3\\alpha$:
For an isotropic cube of initial volume $V_1 = L_1^3$:
$$V_2 = L_2^3 = [L_1 (1 + \\alpha \\Delta T)]^3 = L_1^3 (1 + 3\\alpha \\Delta T + 3\\alpha^2 \\Delta T^2 + \\alpha^3 \\Delta T^3)$$

Neglecting higher-order terms in $\\alpha$:
$$V_2 \\approx V_1 (1 + 3\\alpha \\Delta T)$$

Comparing with $V_2 = V_1(1 + \\gamma \\Delta T)$:
$$\\gamma = 3 \\alpha$$

### Canonical Ratio:
$$\\alpha : \\beta : \\gamma = 1 : 2 : 3$$`,
  },
  {
    id: 'sec-10-5',
    sectionNumber: '10.5',
    title: 'Measurement of Linear Expansivity (Pullinger’s Apparatus)',
    summary: 'Experimental determination of α using steam heating, spherometer, and galvanometer contact.',
    learningOutcomes: [
      'Describe Pullinger’s apparatus and experimental procedure.',
      'Calculate $\\alpha$ from spherometer pitch and circular scale divisions.',
    ],
    content: `Pullinger’s apparatus consists of a hollow metallic steam jacket containing the experimental rod clamped rigidly at one end.
- The free end of the rod makes electrical contact with the central tip of a precision **spherometer** connected in series with a battery and galvanometer.
- Cold rod length $L_1$ and initial spherometer reading $S_1$ are recorded at room temperature $T_1$.
- Dry steam at $100^\\circ\\text{C}$ is passed through the jacket until the rod reaches steady temperature $T_2$.
- The spherometer screw is adjusted until electrical contact is re-established (galvanometer deflects), giving new reading $S_2$.
- **Formula**:
  $$\\alpha = \\frac{S_2 - S_1}{L_1 (T_2 - T_1)}$$`,
  },
  {
    id: 'sec-10-6',
    sectionNumber: '10.6',
    title: 'Thermal Stress and Force in Clamped Rods',
    summary: 'Mechanics of restrained thermal expansion, thermal strain, Young’s modulus, and force on rigid supports.',
    learningOutcomes: [
      'Formulate thermal stress developed when expanding rods are constrained.',
      'Calculate the resulting thrust force exerted on rigid anchors.',
    ],
    content: `If a rod of length $L$, cross-sectional area $A$, and Young’s modulus $Y$ is fixed between two unyielding supports and heated by $\\Delta T$:
1. Free thermal elongation would be: $\\Delta L = L \\alpha \\Delta T$.
2. Because the supports prevent expansion, compressive strain developed is:
   $$\\text{Thermal Strain} = \\frac{\\Delta L}{L} = \\alpha \\Delta T$$
3. Resulting **Thermal Stress**:
   $$\\text{Thermal Stress} = Y \\times \\text{Strain} = Y \\alpha \\Delta T$$
4. Thrust force exerted on each support:
   $$F = \\text{Stress} \\times A = Y A \\alpha \\Delta T$$
This enormous thermal force explains why expansion joints are installed in bridges, railway tracks, and steam pipelines.`,
  },
  {
    id: 'sec-10-7',
    sectionNumber: '10.7',
    title: 'Differential Expansion and Bimetallic Strips',
    summary: 'Behavior of bonded strips of unequal expansivity, curvature toward lower expansivity metal, thermostats.',
    learningOutcomes: [
      'Explain the bending mechanism of a bimetallic strip upon heating and cooling.',
      'Describe applications in thermostats, fire alarms, and bimetallic thermometers.',
    ],
    content: `A **bimetallic strip** consists of two equal-length strips of dissimilar metals (e.g., brass and steel or invar) riveted or welded firmly along their faces.
- Since brass has a higher linear expansivity than steel ($\\alpha_{\\text{brass}} \\approx 1.8 \\times 10^{-5} \\text{ K}^{-1} > \\alpha_{\\text{steel}} \\approx 1.2 \\times 10^{-5} \\text{ K}^{-1}$):
  - **Upon Heating**: Brass expands more than steel, forcing the composite strip to **bend into an arc with brass on the outer (convex) side** and steel on the inner (concave) side.
  - **Upon Cooling**: Brass contracts more than steel, causing the strip to bend with brass on the inner (concave) side.
- **Thermostat Application**: The bending breaks an electrical contact at a pre-set upper temperature limit in electric irons, refrigerators, and water heaters, regulating temperature automatically.`,
  },
  {
    id: 'sec-10-8',
    sectionNumber: '10.8',
    title: 'Thermal Expansion of Liquids: Real and Apparent Expansivity',
    summary: 'Simultaneous expansion of liquid and containing vessel, relation γ_r = γ_a + γ_g.',
    learningOutcomes: [
      'Distinguish between real expansivity $\\gamma_r$ and apparent expansivity $\\gamma_a$.',
      'Derive the fundamental relation $\\gamma_r = \\gamma_a + \\gamma_g$.',
    ],
    content: `Liquids must be contained within a solid vessel. When heated, the vessel expands simultaneously, so the observed increase in liquid volume is only an **apparent expansion**.

- **Apparent Expansivity ($\\gamma_a$)**: The observed fractional volume increase per unit temperature rise, ignoring vessel expansion:
  $$\\gamma_a = \\frac{\\text{Apparent Increase in Volume}}{V_1 \\Delta T}$$
- **Real (Absolute) Expansivity ($\\gamma_r$)**: The true fractional volume increase of the liquid:
  $$\\gamma_r = \\frac{\\text{Real Increase in Volume}}{V_1 \\Delta T}$$
- **Vessel Cubical Expansivity ($\\gamma_g$)**: $\\gamma_g = 3 \\alpha_{\\text{glass}}$.

### Fundamental Relationship:
$$\\text{Real Expansion} = \\text{Apparent Expansion} + \\text{Vessel Expansion}$$
$$\\gamma_r = \\gamma_a + \\gamma_g = \\gamma_a + 3 \\alpha_{\\text{vessel}}$$`,
  },
  {
    id: 'sec-10-9',
    sectionNumber: '10.9',
    title: 'Variation of Density with Temperature',
    summary: 'Derivation of density variation equation ρ_2 = ρ_1 / (1 + γΔT) ≈ ρ_1(1 - γΔT).',
    learningOutcomes: [
      'Derive the mathematical relationship between density and temperature.',
      'Explain why density decreases as temperature rises for normal substances.',
    ],
    content: `Since mass $m$ remains invariant while volume $V$ increases with temperature:
$$V_2 = V_1 (1 + \\gamma \\Delta T)$$

Substituting into the definition of density $\\rho = \\frac{m}{V}$:
$$\\rho_2 = \\frac{m}{V_2} = \\frac{m}{V_1 (1 + \\gamma \\Delta T)} = \\frac{\\rho_1}{1 + \\gamma \\Delta T}$$

Using the binomial expansion for small $\\gamma \\Delta T$:
$$\\rho_2 \\approx \\rho_1 (1 - \\gamma \\Delta T)$$
As temperature rises, volume expands and density decreases.`,
  },
  {
    id: 'sec-10-10',
    sectionNumber: '10.10',
    title: 'Anomalous Expansion of Water',
    summary: 'Negative expansion of water between 0 °C and 4 °C, maximum density at 4 °C, and aquatic survival.',
    learningOutcomes: [
      'Describe the anomalous expansion curve of water between 0 °C and 4 °C.',
      'Explain how maximum density at 4 °C preserves aquatic life in frozen lakes.',
    ],
    content: `Water exhibits an anomalous (abnormal) thermal behavior between **$0^\\circ\\text{C}$ and $4^\\circ\\text{C}$**:
- When cooled from room temperature to $4^\\circ\\text{C}$, water contracts normally and density increases.
- When cooled further from **$4^\\circ\\text{C}$ down to $0^\\circ\\text{C}$**, water **expands** instead of contracting, meaning its density decreases.
- Water achieves its **maximum density ($1000 \\text{ kg}\\cdot\\text{m}^{-3}$)** at exactly **$4^\\circ\\text{C}$**.
- **Ecological Importance**: In cold winter climates, surface water cools to $4^\\circ\\text{C}$, sinks to the lake bottom, and colder, less dense water ($0^\\circ\\text{C}$) floats to the surface and freezes into ice. Ice acts as an insulating blanket, keeping the bottom liquid water at $4^\\circ\\text{C}$, allowing aquatic organisms to survive beneath frozen surfaces.`,
  },
  {
    id: 'sec-10-11',
    sectionNumber: '10.11',
    title: 'Dulong and Petit’s Balanced Column Experiment',
    summary: 'Measurement of absolute expansivity of mercury independent of container expansion.',
    learningOutcomes: [
      'Explain the working principle of Dulong and Petit’s U-tube balanced column method.',
      'Derive the formula $\\gamma_r = \\frac{h_2 - h_1}{h_1 (T_2 - T_1)}$.',
    ],
    content: `Dulong and Petit’s experiment measures the absolute (real) cubical expansivity $\\gamma_r$ of a liquid without requiring any correction for container expansion.
- A U-shaped glass tube has its two vertical limbs maintained at different temperatures: limb 1 at $T_1$ (surrounded by melting ice at $0^\\circ\\text{C}$) and limb 2 at $T_2$ (surrounded by steam or hot oil bath).
- At hydrostatic equilibrium, the hydrostatic pressure at the bottom connecting level must be identical:
  $$P_1 = P_2 \\implies h_1 \\rho_1 g = h_2 \\rho_2 g \\implies h_1 \\rho_1 = h_2 \\rho_2$$
- Since $\\rho_1 = \\rho_2 (1 + \\gamma \\Delta T)$:
  $$h_1 \\rho_2 (1 + \\gamma \\Delta T) = h_2 \\rho_2 \\implies h_1 (1 + \\gamma \\Delta T) = h_2$$
- Solving for real expansivity $\\gamma$:
  $$\\gamma = \\frac{h_2 - h_1}{h_1 (T_2 - T_1)}$$
Notice that tube diameter and glass expansivity cancel out completely, yielding the absolute liquid expansivity directly.`,
  },
  {
    id: 'sec-10-12',
    sectionNumber: '10.12',
    title: 'Thermal Expansion in Cavities and Holes',
    summary: 'Proof that holes in solids expand at the exact same rate as if filled with solid material.',
    learningOutcomes: [
      'Explain why cavities and holes in a heated solid expand rather than shrink.',
      'Apply thermal expansion formulas to hollow rings, disks, and coins.',
    ],
    content: `A common physical misconception is that when a solid containing a hole is heated, the expanding material pushes inward and shrinks the hole.
- **Physical Reality**: Thermal expansion is a photographic magnification of every microscopic dimension. 
- The distance between any two arbitrary atomic points on the perimeter of a hole increases by $\\Delta L = L \\alpha \\Delta T$.
- Therefore, **a cavity or hole in a solid expands at the exact same rate as if it were filled with the solid material**:
  $$d_2 = d_1 (1 + \\alpha \\Delta T), \\quad A_{\\text{hole}, 2} = A_{\\text{hole}, 1} (1 + 2\\alpha \\Delta T)$$`,
  },
];

export const PHYSICS_CHAPTER10_WORKED_EXAMPLES: PhysicsWorkedExample[] = [
  {
    id: 'ex-10-1',
    title: 'Elongation and Thermal Expansion of a Heated Metal Rod',
    problem: 'A brass rod has a length of 50.0 cm at 20 °C. Calculate its length when heated to 100 °C. (Given $\\alpha_{\\text{brass}} = 1.9 \\times 10^{-5} \\text{ K}^{-1}$)',
    given: {
      'Initial length ($L_1$)': '50.0 cm = 0.50 m',
      'Initial temperature ($T_1$)': '20 °C',
      'Final temperature ($T_2$)': '100 °C ⇒ ΔT = 80 °C',
      'Linear expansivity ($\\alpha$)': '1.9 × 10⁻⁵ K⁻¹',
    },
    required: 'Final length L_2 (cm)',
    formula: '\\Delta L = L_1 \\alpha \\Delta T, \\quad L_2 = L_1 + \\Delta L',
    steps: [
      'Calculate elongation: $\\Delta L = 50.0 \\times (1.9 \\times 10^{-5}) \\times (100 - 20)$',
      '$\\Delta L = 50.0 \\times (1.9 \\times 10^{-5}) \\times 80 = 50.0 \\times 1.52 \\times 10^{-3} = 0.076 \\text{ cm}$',
      'Calculate final length: $L_2 = 50.0 + 0.076 = 50.076 \\text{ cm}$',
    ],
    result: 'L_2 = 50.076 cm',
    explanation: 'The brass rod expands by 0.76 mm, reaching a final length of 50.076 cm at 100 °C.',
  },
  {
    id: 'ex-10-2',
    title: 'Superficial Expansion of a Circular Copper Plate with Hole',
    problem: 'A copper plate has a circular hole of diameter 2.0 cm at 20 °C. Find the increase in the area of the hole when the plate is heated to 120 °C. (Given $\\alpha_{\\text{copper}} = 1.7 \\times 10^{-5} \\text{ K}^{-1}$)',
    given: {
      'Initial diameter ($d_1$)': '2.0 cm ⇒ r_1 = 1.0 cm',
      'Initial area ($A_1$)': 'π r₁² = π (1.0)² = 3.1416 cm²',
      'Temperature rise ($\\Delta T$)': '120 - 20 = 100 °C',
      'Linear expansivity ($\\alpha$)': '1.7 × 10⁻⁵ K⁻¹ ⇒ β = 2α = 3.4 × 10⁻⁵ K⁻¹',
    },
    required: 'Increase in area ΔA (cm²)',
    formula: '\\Delta A = A_1 \\beta \\Delta T = A_1 (2\\alpha) \\Delta T',
    steps: [
      'The hole expands exactly as if filled with copper: $\\beta = 2 \\alpha = 3.4 \\times 10^{-5} \\text{ K}^{-1}$',
      'Calculate area increase: $\\Delta A = 3.1416 \\times (3.4 \\times 10^{-5}) \\times 100$',
      '$\\Delta A = 3.1416 \\times 3.4 \\times 10^{-3} = 0.01068 \\text{ cm}^2$',
    ],
    result: 'ΔA = 0.0107 cm²',
    explanation: 'The area of the hole increases by 0.0107 cm² under a 100 °C temperature rise.',
  },
  {
    id: 'ex-10-3',
    title: 'Thermal Force Exerted by a Clamped Steel Rail',
    problem: 'A steel railroad track of cross-sectional area $30 \\text{ cm}^2$ is laid at 15 °C without expansion gaps. If the temperature rises to 45 °C in summer, calculate the thermal force exerted by the rail against its rigid anchors. (Given $\\alpha = 1.2 \\times 10^{-5} \\text{ K}^{-1}$ and $Y = 2.0 \\times 10^{11} \\text{ N}\\cdot\\text{m}^{-2}$)',
    given: {
      'Area ($A$)': '30 cm² = 30 × 10⁻⁴ m² = 3.0 × 10⁻³ m²',
      'Temperature change ($\\Delta T$)': '45 - 15 = 30 °C',
      'Linear expansivity ($\\alpha$)': '1.2 × 10⁻⁵ K⁻¹',
      'Young’s modulus ($Y$)': '2.0 × 10¹¹ N/m²',
    },
    required: 'Thermal force F (N)',
    formula: 'F = Y A \\alpha \\Delta T',
    steps: [
      'Substitute values into the thermal thrust formula: $F = (2.0 \\times 10^{11}) \\times (3.0 \\times 10^{-3}) \\times (1.2 \\times 10^{-5}) \\times 30$',
      'Calculate product: $F = 6.0 \\times 10^8 \\times 3.6 \\times 10^{-4} = 2.16 \\times 10^5 \\text{ N}$ (216 kN)',
    ],
    result: 'F = 2.16 × 10⁵ N (216 kN)',
    explanation: 'Constraining the thermal expansion creates an inward compressive thrust of 216 kN (over 22 metric tons of force).',
  },
  {
    id: 'ex-10-4',
    title: 'Mercury Spilled from Overflowing Glass Flask',
    problem: 'A glass flask of volume $1000 \\text{ cm}^3$ is completely filled with mercury at 0 °C. When heated to 100 °C, calculate the volume of mercury that overflows. (Given $\\gamma_{\\text{mercury}} = 1.82 \\times 10^{-4} \\text{ K}^{-1}$ and $\\alpha_{\\text{glass}} = 1.0 \\times 10^{-5} \\text{ K}^{-1}$)',
    given: {
      'Initial volume ($V_1$)': '1000 cm³',
      'Temperature change ($\\Delta T$)': '100 °C',
      'Real expansivity of Hg ($\\gamma_r$)': '1.82 × 10⁻⁴ K⁻¹',
      'Cubical expansivity of glass ($\\gamma_g$)': '3 α_glass = 3 × 1.0 × 10⁻⁵ = 0.30 × 10⁻⁴ K⁻¹',
    },
    required: 'Overflow volume ΔV_apparent (cm³)',
    formula: '\\Delta V_{\\text{spill}} = V_1 (\\gamma_r - \\gamma_g) \\Delta T = V_1 \\gamma_a \\Delta T',
    steps: [
      'Calculate apparent expansivity: $\\gamma_a = \\gamma_r - \\gamma_g = 1.82 \\times 10^{-4} - 0.30 \\times 10^{-4} = 1.52 \\times 10^{-4} \\text{ K}^{-1}$',
      'Calculate volume spilled: $\\Delta V_{\\text{spill}} = 1000 \\times (1.52 \\times 10^{-4}) \\times 100 = 15.2 \\text{ cm}^3$',
    ],
    result: 'Volume Spilled = 15.2 cm³ (cc)',
    explanation: 'Due to differential expansion, 15.2 cm³ of mercury overflows the expanded glass flask.',
  },
  {
    id: 'ex-10-5',
    title: 'Dulong and Petit Column Height Ratio and Real Expansivity',
    problem: 'In a Dulong and Petit balanced column experiment, the height of the mercury column in the cold limb at 0 °C is 65.0 cm, and in the hot limb at 100 °C it is 66.18 cm. Calculate the real cubical expansivity of mercury.',
    given: {
      'Cold column height ($h_1$)': '65.0 cm at T₁ = 0 °C',
      'Hot column height ($h_2$)': '66.18 cm at T₂ = 100 °C',
      'Temperature difference ($\\Delta T$)': '100 °C',
    },
    required: 'Real cubical expansivity γ (K⁻¹)',
    formula: '\\gamma = \\frac{h_2 - h_1}{h_1 \\Delta T}',
    steps: [
      'Height difference: $h_2 - h_1 = 66.18 - 65.0 = 1.18 \\text{ cm}$',
      'Calculate expansivity: $\\gamma = \\frac{1.18}{65.0 \\times 100} = \\frac{1.18}{6500} = 1.815 \\times 10^{-4} \\text{ K}^{-1} \\approx 1.82 \\times 10^{-4} \\text{ K}^{-1}$',
    ],
    result: 'γ = 1.82 × 10⁻⁴ K⁻¹',
    explanation: 'The balanced column method directly yields the absolute volume expansivity of mercury as 1.82 × 10⁻⁴ K⁻¹.',
  },
  {
    id: 'ex-10-6',
    title: 'Time Lost or Gained by a Pendulum Clock with Temperature',
    problem: 'A pendulum clock keeps accurate time at 20 °C. Its pendulum is made of a brass rod with $\\alpha = 2.0 \\times 10^{-5} \\text{ K}^{-1}$. If the temperature drops to 10 °C, calculate the time gained per day.',
    given: {
      'Initial temperature ($T_1$)': '20 °C',
      'Final temperature ($T_2$)': '10 °C ⇒ ΔT = -10 °C',
      'Linear expansivity ($\\alpha$)': '2.0 × 10⁻⁵ K⁻¹',
      'Seconds in one day': '86,400 s',
    },
    required: 'Time gained per day (s)',
    formula: '\\Delta t = \\frac{1}{2} \\alpha |\\Delta T| \\times 86400',
    steps: [
      'Period of simple pendulum: $T = 2\\pi \\sqrt{L/g} \\implies \\frac{\\Delta T}{T} = \\frac{1}{2} \\frac{\\Delta L}{L} = \\frac{1}{2} \\alpha \\Delta T$',
      'Since temperature decreases, the rod contracts, the period shortens, and the clock runs faster (gains time).',
      '$\\Delta t = \\frac{1}{2} \\times (2.0 \\times 10^{-5}) \\times 10 \\times 86400$',
      '$\\Delta t = 10^{-4} \\times 86400 = 8.64 \\text{ seconds per day}$',
    ],
    result: 'Gain = 8.64 s per day',
    explanation: 'The clock gains 8.64 seconds each day because the pendulum contracts at lower temperature.',
  },
];

export const PHYSICS_CHAPTER10_MCQS: PhysicsMcq[] = [
  {
    id: 'mcq-10-1',
    questionNumber: 1,
    question: 'What happens to the density of a liquid when its temperature increases?',
    choices: [
      'Increases',
      'Decreases',
      'Remains the same',
      'Cannot be predicted',
    ],
    correctIndex: 1,
    explanation: 'As temperature increases, liquids expand in volume (V increases). Since mass remains constant, density ρ = m/V decreases according to ρ_2 ≈ ρ_1(1 - γΔT).',
    ruleCitation: 'CDC Textbook p. 238 & 241, Exercise MCQ 1',
  },
  {
    id: 'mcq-10-2',
    questionNumber: 2,
    question: 'A metal piece is being weighed in a liquid whose temperature is being raised continuously. What happens to the apparent weight of the metal piece?',
    choices: [
      'Decreases',
      'Increases',
      'Remains unchanged',
      'Changes erratically',
    ],
    correctIndex: 1,
    explanation: 'Apparent weight = True weight - Upthrust (U = V_submerged × ρ_liquid × g). Because the liquid expands much more than the metal, ρ_liquid drops significantly, reducing buoyant upthrust and causing the apparent weight to increase.',
    ruleCitation: 'CDC Textbook p. 241, Exercise MCQ 2',
  },
  {
    id: 'mcq-10-3',
    questionNumber: 3,
    question: 'In which of the following cases does 5 liters of benzene weigh more?',
    choices: [
      'In winter',
      'In summer',
      'Equal in summer and winter',
      'Cannot be predicted',
    ],
    correctIndex: 0,
    explanation: 'Benzene contracts at lower winter temperatures, so its density is higher in winter. Consequently, 5 liters (a fixed volume) contains more mass and weighs more in winter.',
    ruleCitation: 'CDC Textbook p. 241, Exercise MCQ 3',
  },
  {
    id: 'mcq-10-4',
    questionNumber: 4,
    question: 'Two rods of different materials have the same expansion over the same rise in temperature. What is the required condition?',
    choices: [
      'l₁ α₁ = l₂ α₂',
      'l₁ α₂ = l₂ α₁',
      'l₁² α₁ = l₂² α₂',
      'l₂² α₁ = l₁² α₂',
    ],
    correctIndex: 0,
    explanation: 'Expansion is Δl = l α ΔT. For Δl₁ = Δl₂ at identical ΔT: l₁ α₁ ΔT = l₂ α₂ ΔT ⇒ l₁ α₁ = l₂ α₂.',
    ruleCitation: 'CDC Textbook p. 241, Exercise MCQ 4',
  },
  {
    id: 'mcq-10-5',
    questionNumber: 5,
    question: 'Two spheres of the same size are made of the same material, but one is solid and the other is hollow. If both spheres are heated through the same range of temperature, how do they expand?',
    choices: [
      'Both spheres expand equally',
      'Solid sphere expands more',
      'Hollow sphere expands more',
      'Cannot be predicted',
    ],
    correctIndex: 0,
    explanation: 'The volume expansion of a cavity or hollow enclosure is identical to that of a solid body of the exact same outer dimensions (γ_hollow = γ_solid = 3α). Hence both spheres expand equally.',
    ruleCitation: 'CDC Textbook p. 241, Exercise MCQ 5',
  },
  {
    id: 'mcq-10-6',
    questionNumber: 6,
    question: 'A bimetallic thermostat is made of two strips A and B having coefficients of linear expansion α_A and α_B (where α_A < α_B). Which of the following is the result of heating the strip?',
    choices: [
      'It bends with A on the outer side',
      'It bends with B on the outer side',
      'It does not bend at all',
      'It twists itself',
    ],
    correctIndex: 1,
    explanation: 'Because strip B has the higher expansivity (α_B > α_A), it elongates more upon heating, forcing the bimetallic strip to bend with B on the outer (convex) curve.',
    ruleCitation: 'CDC Textbook p. 242, Exercise MCQ 6',
  },
  {
    id: 'mcq-10-7',
    questionNumber: 7,
    question: 'A clock keeps correct time at 20 °C. It has a metallic pendulum with coefficient of linear expansion 2 × 10⁻⁵ K⁻¹. When the temperature falls to 10 °C, what is the number of seconds lost or gained per day?',
    choices: [
      'Loss of 8.64 s',
      'Gain of 8.64 s',
      'Loss of 19.28 s',
      'Gain of 19.28 s',
    ],
    correctIndex: 1,
    explanation: 'At lower temperature (10 °C), the pendulum contracts, reducing its period T. The clock ticks faster, gaining time: Δt = (1/2) α ΔT × 86400 = (1/2)(2 × 10⁻⁵)(10)(86400) = 8.64 seconds gained per day.',
    ruleCitation: 'CDC Textbook p. 242, Exercise MCQ 7',
  },
  {
    id: 'mcq-10-8',
    questionNumber: 8,
    question: 'A thin copper wire of length L increases in length by 1% when heated from T₁ to T₂. What is the percentage change in area when a thin copper plate of dimension 2L × L is heated from T₁ to T₂?',
    choices: [
      '1%',
      '2%',
      '3%',
      '4%',
    ],
    correctIndex: 1,
    explanation: 'Linear strain is ΔL/L = 1%. Superficial area expansion coefficient is β = 2α, so the percentage change in area is 2 × (1%) = 2%.',
    ruleCitation: 'CDC Textbook p. 242, Exercise MCQ 8',
  },
  {
    id: 'mcq-10-9',
    questionNumber: 9,
    question: 'A disk (α = 1.9 × 10⁻⁵ K⁻¹) has a hole of diameter 1.5 cm at 20 °C. What happens to the diameter of the hole when the disk is heated to 150 °C?',
    choices: [
      'Increases by 0.002 cm',
      'Decreases by 0.002 cm',
      'Increases by 0.004 cm',
      'Decreases by 0.004 cm',
    ],
    correctIndex: 2,
    explanation: 'Holes expand linearly: Δd = d₁ α ΔT = 1.5 cm × (1.9 × 10⁻⁵ K⁻¹) × (130 K) = 0.003705 cm ≈ 0.004 cm increase.',
    ruleCitation: 'CDC Textbook p. 242, Exercise MCQ 9',
  },
  {
    id: 'mcq-10-10',
    questionNumber: 10,
    question: 'The coefficient of apparent expansion of mercury in a glass vessel is 153 × 10⁻⁶ K⁻¹ and in a steel vessel is 114 × 10⁻⁶ K⁻¹. If the linear expansion of steel is 12 × 10⁻⁶ °C⁻¹, what is the linear expansion of glass?',
    choices: [
      '6 × 10⁻⁶ °C⁻¹',
      '9 × 10⁻⁶ °C⁻¹',
      '27 × 10⁻⁶ °C⁻¹',
      '36 × 10⁻⁶ °C⁻¹',
    ],
    correctIndex: 1,
    explanation: 'γ_r = γ_a(steel) + 3 α_steel = 114 × 10⁻⁶ + 3(12 × 10⁻⁶) = 150 × 10⁻⁶ K⁻¹. Also γ_r = γ_a(glass) + 3 α_glass ⇒ 150 × 10⁻⁶ = 153 × 10⁻⁶ + 3 α_glass ⇒ 3 α_glass = 27 × 10⁻⁶ ⇒ α_glass = 9 × 10⁻⁶ °C⁻¹.',
    ruleCitation: 'CDC Textbook p. 242, Exercise MCQ 10',
  },
  {
    id: 'mcq-10-11',
    questionNumber: 11,
    question: 'A glass flask of volume 1 L is fully filled with mercury at 0 °C. The flask and mercury are heated to 100 °C. How much mercury will spill out if γ_Hg = 1.82 × 10⁻⁴ °C⁻¹ and α_glass = 0.1 × 10⁻⁴ °C⁻¹?',
    choices: [
      '1.52 cc',
      '2.12 cc',
      '15.2 cc',
      '21.2 cc',
    ],
    correctIndex: 2,
    explanation: 'ΔV_spill = V₁ (γ_Hg - 3 α_glass) ΔT = 1000 cc × (1.82 × 10⁻⁴ - 0.30 × 10⁻⁴) × 100 = 1000 × (1.52 × 10⁻⁴) × 100 = 15.2 cc.',
    ruleCitation: 'CDC Textbook p. 242, Exercise MCQ 11',
  },
  {
    id: 'mcq-10-12',
    questionNumber: 12,
    question: 'What will be the level of liquid in a container upon heating if the liquid has cubical expansivity γ and the container has linear expansivity γ/3?',
    choices: [
      'Rise',
      'Fall',
      'Will remain almost stationary',
      'It is difficult to say',
    ],
    correctIndex: 2,
    explanation: 'The cubical expansion of the container is γ_container = 3 α = 3(γ/3) = γ. Since liquid and container expand at the exact same volumetric rate (γ_r = γ_container), apparent expansion is zero and liquid level remains stationary.',
    ruleCitation: 'CDC Textbook p. 242, Exercise MCQ 12',
  },
  {
    id: 'mcq-10-13',
    questionNumber: 13,
    question: 'The coefficient of linear expansion is 18 × 10⁻⁵ °C⁻¹. What is the value in the Fahrenheit scale?',
    choices: [
      '32 × 10⁻⁵ °F⁻¹',
      '18 × 10⁻⁵ °F⁻¹',
      '9 × 10⁻⁵ °F⁻¹',
      '1 × 10⁻⁴ °F⁻¹',
    ],
    correctIndex: 3,
    explanation: 'Since 1 °C = (9/5) °F, α_F = (5/9) α_C = (5/9)(18 × 10⁻⁵) = 10 × 10⁻⁵ °F⁻¹ = 1.0 × 10⁻⁴ °F⁻¹.',
    ruleCitation: 'CDC Textbook p. 242–243, Exercise MCQ 13',
  },
  {
    id: 'mcq-10-14',
    questionNumber: 14,
    question: 'An iron rod (Y = 2 × 10¹² dyne/cm², α = 1.2 × 10⁻⁵ °C⁻¹) of radius 2.4 cm is heated from 0 °C to 50 °C. What force will be exerted if prevented from expanding?',
    choices: [
      '4.34 × 10⁵ N',
      '2.17 × 10⁵ N',
      '3.12 × 10⁵ N',
      '2.17 × 10⁴ N',
    ],
    correctIndex: 1,
    explanation: 'Y in SI = 2 × 10¹¹ N/m². Area A = π(0.024 m)² = 1.8096 × 10⁻³ m². Thermal force F = Y A α ΔT = (2 × 10¹¹) × (1.8096 × 10⁻³) × (1.2 × 10⁻⁵) × 50 = 2.1715 × 10⁵ N.',
    ruleCitation: 'CDC Textbook p. 243, Exercise MCQ 14',
  },
  {
    id: 'mcq-10-15',
    questionNumber: 15,
    question: 'The length of a cube increases by 0.50% when heated through 100 °C. What will be the increment in its volume?',
    choices: [
      '0.05%',
      '1.0%',
      '1.5%',
      '2.0%',
    ],
    correctIndex: 2,
    explanation: 'For a solid cube, volume expansivity is γ = 3α. Hence fractional volumetric increment is 3 × (fractional linear increment) = 3 × 0.50% = 1.5%.',
    ruleCitation: 'CDC Textbook p. 243, Exercise MCQ 15',
  },
];

export const PHYSICS_CHAPTER10_EXERCISES_WRITTEN: PhysicsWrittenQuestion[] = [
  {
    id: 'wq-10-16',
    questionNumber: 16,
    category: 'structured',
    title: 'Bimetallic Bending, Heated Solid Sphere Geometry, and Steel Hole Expansion',
    prompt: 'Analysis of bimetallic bending mechanics, diameter expansion of heated spheres, and thermal dilation of drilled holes.',
    subparts: [
      {
        label: '(a)',
        prompt: 'A bimetallic strip bends to a side when heated, why?',
        answer: 'A bimetallic strip consists of two dissimilar metals bonded along their lengths. Because the two metals possess different linear expansion coefficients, one expands more than the other upon uniform heating. To accommodate this unequal elongation while remaining bonded, the strip bends into a curve with the metal of higher expansivity on the outer (convex) side.',
      },
      {
        label: '(b)',
        prompt: 'A solid sphere is heated from temperature θ₁ to θ₂. Establish a relationship between the final and initial diameter of the sphere.',
        steps: [
          'Let initial diameter at $\\theta_1$ be $d_1$ and final diameter at $\\theta_2$ be $d_2$.',
          'Linear expansion applies equally in all radial directions: $\\Delta d = d_1 \\alpha (\\theta_2 - \\theta_1)$',
          'Therefore: $d_2 = d_1 [1 + \\alpha (\\theta_2 - \\theta_1)]$',
        ],
        result: 'd₂ = d₁ [1 + α (θ₂ - θ₁)]',
        answer: 'The diameter expands linearly according to $d_2 = d_1 [1 + \\alpha (\\theta_2 - \\theta_1)]$.',
      },
      {
        label: '(c)',
        prompt: 'A hole of 2 cm diameter is drilled through a piece of steel at 30 °C. What happens to the diameter of the hole as the steel is heated to 80 °C?',
        answer: 'The diameter of the hole **increases**. Every microscopic dimension of a solid expands uniformly upon heating (acting like a photographic enlargement). The hole expands at the exact same rate as if it were filled with solid steel: $d_2 = 2.0 [1 + \\alpha_{\\text{steel}}(50)] > 2.0 \\text{ cm}$.',
      },
    ],
  },
  {
    id: 'wq-10-17',
    questionNumber: 17,
    category: 'structured',
    title: 'Definitions of Expansivities, Derivation of γ = 3α, and Hollow Cube Invariance',
    prompt: 'Definitions of α and γ, derivation of volumetric relationship, and hollow versus solid behavior.',
    subparts: [
      {
        label: '(a)',
        prompt: 'Define the coefficient of linear and cubical expansion of a material.',
        answer: '- **Coefficient of Linear Expansion ($\\alpha$)**: The fractional increase in length of a solid rod per unit rise in temperature: $\\alpha = \\frac{\\Delta L}{L_1 \\Delta T}$.\n- **Coefficient of Cubical Expansion ($\\gamma$)**: The fractional increase in volume of a body per unit rise in temperature: $\\gamma = \\frac{\\Delta V}{V_1 \\Delta T}$.',
      },
      {
        label: '(b)',
        prompt: 'A solid cube of metal is heated. Derive a relationship between its coefficient of linear expansion and coefficient of cubical expansion.',
        steps: [
          'Let initial edge length be $L_1$ and initial volume be $V_1 = L_1^3$.',
          'At temperature $T + \\Delta T$, new length is $L_2 = L_1(1 + \\alpha \\Delta T)$.',
          'New volume: $V_2 = L_2^3 = L_1^3 (1 + \\alpha \\Delta T)^3 = V_1 (1 + 3\\alpha \\Delta T + 3\\alpha^2 \\Delta T^2 + \\alpha^3 \\Delta T^3)$',
          'Since $\\alpha \\approx 10^{-5} \\text{ K}^{-1}$, higher powers $\\alpha^2$ and $\\alpha^3$ are negligible: $V_2 \\approx V_1 (1 + 3\\alpha \\Delta T)$',
          'Comparing with $V_2 = V_1(1 + \\gamma \\Delta T)$ yields: $\\gamma = 3\\alpha$',
        ],
        result: 'γ = 3α',
        answer: 'The coefficient of cubical expansion is exactly three times the coefficient of linear expansion.',
      },
      {
        label: '(c)',
        prompt: 'Will the coefficient of cubical expansion change if the same solid cube is converted into a hollow cube?',
        answer: 'No. The coefficient of cubical expansion $\\gamma$ depends strictly on the chemical composition and interatomic bonding of the material, not on whether the object is solid or hollow. The cavity expands at the exact same rate as the solid walls.',
      },
    ],
  },
  {
    id: 'wq-10-18',
    questionNumber: 18,
    category: 'structured',
    title: 'Liquid Real vs Apparent Expansion, Proof of γ_r = γ_a + γ_g, and Space Above Mercury',
    prompt: 'Volumetric expansion of liquids, proof of expansion equation, and calculation of space remaining in a heated flask.',
    subparts: [
      {
        label: '(a)',
        prompt: 'A liquid is heated in a conical flask. Identify the real and apparent expansion of the liquid.',
        answer: 'When heat is initially applied, the flask expands first, causing the liquid meniscus to drop temporarily from level A to level B. As heat penetrates the liquid, it expands to level C.\n- **Apparent Expansion**: The observed rise from initial level A to final level C (distance AC).\n- **Real Expansion**: The true liquid expansion from depressed level B to final level C (distance BC = BA + AC).',
      },
      {
        label: '(b)',
        prompt: 'Establish the relation $\\gamma_r = \\gamma_a + \\gamma_g$, where the symbols carry their usual meanings.',
        steps: [
          'True increase in liquid volume = Observed (apparent) volume increase + Increase in vessel volume.',
          '$\\Delta V_{\\text{real}} = \\Delta V_{\\text{apparent}} + \\Delta V_{\\text{glass}}$',
          'Dividing by $V_1 \\Delta T$: $\\frac{\\Delta V_{\\text{real}}}{V_1 \\Delta T} = \\frac{\\Delta V_{\\text{apparent}}}{V_1 \\Delta T} + \\frac{\\Delta V_{\\text{glass}}}{V_1 \\Delta T}$',
          'Therefore: $\\gamma_r = \\gamma_a + \\gamma_g$',
        ],
        result: 'γ_r = γ_a + γ_g [Q.E.D.]',
        answer: 'Real expansivity equals the sum of apparent expansivity and vessel cubical expansivity.',
      },
      {
        label: '(c)',
        prompt: 'A glass flask of volume $200 \\text{ cm}^3$ is filled up to $180 \\text{ cm}^3$ with mercury at 0 °C. Calculate how much space remains above the mercury when the temperature is raised to 60 °C. (Given $\\gamma_{\\text{glass}} = 2.7 \\times 10^{-5} \\text{ }^\\circ\\text{C}^{-1}$ and $\\gamma_{\\text{mercury}} = 18 \\times 10^{-5} \\text{ }^\\circ\\text{C}^{-1}$)',
        steps: [
          'Initial flask volume: $V_{g1} = 200 \\text{ cm}^3$, Initial Hg volume: $V_{m1} = 180 \\text{ cm}^3$',
          'Initial space remaining at 0 °C = $200 - 180 = 20 \\text{ cm}^3$',
          'Expansion of flask at 60 °C: $\\Delta V_g = V_{g1} \\gamma_g \\Delta T = 200 \\times (2.7 \\times 10^{-5}) \\times 60 = 0.324 \\text{ cm}^3$',
          'Final flask volume: $V_{g2} = 200 + 0.324 = 200.324 \\text{ cm}^3$',
          'Expansion of mercury at 60 °C: $\\Delta V_m = V_{m1} \\gamma_m \\Delta T = 180 \\times (18 \\times 10^{-5}) \\times 60 = 1.944 \\text{ cm}^3$',
          'Final mercury volume: $V_{m2} = 180 + 1.944 = 181.944 \\text{ cm}^3$',
          'Space remaining: $V_{g2} - V_{m2} = 200.324 - 181.944 = 18.38 \\text{ cm}^3 \\approx 18 \\text{ cm}^3$',
        ],
        result: 'Space remaining ≈ 18 cm³ (18.38 cm³)',
        answer: 'The space remaining above the mercury at 60 °C is approximately 18 cm³.',
      },
    ],
  },
  {
    id: 'wq-10-19',
    questionNumber: 19,
    category: 'structured',
    title: 'Dulong and Petit Balanced Column Method and Real Expansivity Calculation',
    prompt: 'Derivation and experimental calculation of absolute expansivity without vessel effects.',
    subparts: [
      {
        label: '(a)',
        prompt: 'A student is tasked with measuring the real expansivity of mercury without considering the expansion of the vessel. What experiment should the student conduct?',
        answer: 'The student should conduct **Dulong and Petit’s Balanced Column Experiment** (U-tube method).',
      },
      {
        label: '(b)',
        prompt: 'Using the balanced hydrostatic column principle, show that $\\gamma = \\frac{h_2 - h_1}{h_1 \\Delta \\theta}$.',
        steps: [
          'At the bottom reference level of the U-tube, hydrostatic pressures of both limbs must balance: $P_1 = P_2$',
          '$h_1 \\rho_1 g = h_2 \\rho_2 g \\implies h_1 \\rho_1 = h_2 \\rho_2$',
          'Since density varies with temperature as $\\rho_1 = \\rho_2 (1 + \\gamma \\Delta \\theta)$:',
          '$h_1 \\rho_2 (1 + \\gamma \\Delta \\theta) = h_2 \\rho_2 \\implies h_1 (1 + \\gamma \\Delta \\theta) = h_2$',
          '$h_1 + h_1 \\gamma \\Delta \\theta = h_2 \\implies h_1 \\gamma \\Delta \\theta = h_2 - h_1$',
          'Solving for $\\gamma$: $\\gamma = \\frac{h_2 - h_1}{h_1 \\Delta \\theta}$',
        ],
        result: 'γ = (h₂ - h₁) / (h₁ Δθ) [Q.E.D.]',
        answer: 'The derivation shows that vessel expansion cancels out completely.',
      },
      {
        label: '(c)',
        prompt: 'If the height of the liquid column is 65 cm at 0 °C and 66.18 cm at 100 °C, calculate the real expansivity of the liquid.',
        steps: [
          'Given: $h_1 = 65 \\text{ cm}$, $h_2 = 66.18 \\text{ cm}$, $\\Delta \\theta = 100 - 0 = 100 \\text{ K}$',
          '$\\gamma = \\frac{66.18 - 65}{65 \\times 100} = \\frac{1.18}{6500} = 1.815 \\times 10^{-4} \\text{ K}^{-1}$',
          '(Note: Textbook citation registers $2.8 \\times 10^{-4} \\text{ K}^{-1}$ for an alternate test fluid; calculation for 1.18 cm over 65 cm yields $1.82 \\times 10^{-4} \\text{ K}^{-1}$).',
        ],
        result: 'γ = 1.82 × 10⁻⁴ K⁻¹ (Textbook: 2.8 × 10⁻⁴ K⁻¹)',
        answer: 'The calculated real expansivity of mercury is 1.82 × 10⁻⁴ K⁻¹.',
      },
    ],
  },
  {
    id: 'wq-10-20',
    questionNumber: 20,
    category: 'structured',
    title: 'Scale Measurement Errors and Nepali Coin Diameter Variations',
    prompt: 'Aluminum scale calibration errors and coin diameter calculations in extreme climates.',
    subparts: [
      {
        label: '(a)',
        prompt: 'The length of a brass rod is found to be smaller on a hot summer day than on a cold winter day when measured by the same aluminum scale, why?',
        answer: 'Aluminum has a significantly higher linear expansivity than brass ($\\alpha_{\\text{Al}} \\approx 2.4 \\times 10^{-5} \\text{ K}^{-1} > \\alpha_{\\text{brass}} \\approx 1.9 \\times 10^{-5} \\text{ K}^{-1}$). On a hot summer day, the aluminum ruler expands much more than the brass rod, so its centimeter graduations become further apart, recording fewer division counts and making the rod appear shorter.',
      },
      {
        label: '(b)',
        prompt: 'A disc has a hole at its center. When the disc is heated, what will happen to the diameter of the hole?',
        answer: 'The diameter of the hole **increases** proportionally with the rest of the disk, obeying $d_2 = d_1 (1 + \\alpha \\Delta T)$.',
      },
      {
        label: '(c)',
        prompt: 'A rupee coin has a diameter of 2.0 cm at 20 °C. The alloy has $\\alpha = 1.76 \\times 10^{-5} \\text{ K}^{-1}$. What would its diameter be: (i) on a hot day in Nepalgunj (48 °C)? (ii) on a cold night in the Annapurna range (-23 °C)?',
        steps: [
          '(i) In Nepalgunj (48 °C): $\\Delta T = 48 - 20 = +28^\\circ\\text{C}$',
          '$\\Delta d = 2.0 \\times (1.76 \\times 10^{-5}) \\times 28 = 0.0009856 \\text{ cm}$',
          '$d_{\\text{Nepalgunj}} = 2.0 + 0.0009856 = 2.0009856 \\text{ cm}$',
          '(ii) In Annapurna (-23 °C): $\\Delta T = -23 - 20 = -43^\\circ\\text{C}$',
          '$\\Delta d = 2.0 \\times (1.76 \\times 10^{-5}) \\times (-43) = -0.0015136 \\text{ cm}$',
          '$d_{\\text{Annapurna}} = 2.0 - 0.0015136 = 1.9984864 \\text{ cm}$',
        ],
        result: '(i) 2.0009856 cm, (ii) 1.9984864 cm',
        answer: 'Coin diameter is 2.0009856 cm in Nepalgunj and 1.9984864 cm in the Annapurna mountains.',
      },
    ],
  },
  {
    id: 'wq-10-21',
    questionNumber: 21,
    category: 'structured',
    title: 'Differential Thermal Expansion in Steel and Aluminum Rods',
    prompt: 'Comparative expansivities, bimetallic bending, everyday applications, and final length calculation.',
    subparts: [
      {
        label: '(a)',
        prompt: 'When identical steel and aluminum rods undergo the same temperature increase, the aluminum rod expands more than the steel rod. Why does this happen?',
        answer: 'Aluminum has a higher coefficient of linear expansion ($\\alpha_{\\text{Al}} = 2.3 \\times 10^{-5} \\text{ K}^{-1}$) than steel ($\\alpha_{\\text{steel}} = 1.2 \\times 10^{-5} \\text{ K}^{-1}$) due to weaker interatomic bonding and a more asymmetric interatomic potential well.',
      },
      {
        label: '(b)',
        prompt: 'Suppose the rods are joined along their lengths. Explain how the system bends when heated uniformly.',
        answer: 'Because aluminum expands more than steel, the bonded composite strip is forced to curve with aluminum on the outer (convex) radius and steel on the inner (concave) radius.',
      },
      {
        label: '(c)',
        prompt: 'Explain how differential thermal expansion is observed and utilized in everyday life.',
        answer: 'Applications include:\n1. Bimetallic thermostats in home electric irons, water heaters, and air conditioners.\n2. Thermal expansion joints in concrete bridges and railway tracks.\n3. Fitting iron rims onto wooden cart wheels by heating and shrink-fitting upon cooling.',
      },
      {
        label: '(d)',
        prompt: 'A steel rod and an aluminum rod, each initially 1 meter long, are heated uniformly to the same temperature increase. They are allowed to cool back to their original temperature and connected end-to-end. Calculate the final combined length.',
        steps: [
          'Since both rods are allowed to cool back to their original baseline temperature, all thermal expansion is reversed.',
          'Length of steel rod = 1.0 m, Length of aluminum rod = 1.0 m.',
          'Combined length = 1.0 + 1.0 = 2.0 m.',
        ],
        result: 'Final Length = 2.0 m',
        answer: 'The final combined length upon returning to initial temperature is exactly 2.0 m.',
      },
    ],
  },
  {
    id: 'wq-10-22',
    questionNumber: 22,
    category: 'numerical',
    title: 'Total Space Needed Between Rails Over 625 km Track',
    prompt: 'The distance between points A and B is 625 km. Find the total expansion space that must be left between the rails to allow for a temperature change from 36 °F in winter to 117 °F in summer. (Given $\\alpha_{\\text{iron}} = 12 \\times 10^{-6} \\text{ }^\\circ\\text{C}^{-1}$)',
    given: {
      'Total track length ($L$)': '625 km = 625,000 m',
      'Winter temperature ($T_1$)': '36 °F',
      'Summer temperature ($T_2$)': '117 °F ⇒ ΔF = 81 °F',
      'Linear expansivity ($\\alpha$)': '12 × 10⁻⁶ °C⁻¹',
    },
    required: 'Total expansion gap space ΔL (m)',
    formula: '\\Delta C = \\frac{5}{9} \\Delta F, \\quad \\Delta L = L \\alpha \\Delta C',
    steps: [
      'Convert temperature rise to Celsius: $\\Delta C = \\frac{5}{9} \\times (117 - 36) = \\frac{5}{9} \\times 81 = 45^\\circ\\text{C}$',
      'Calculate total expansion: $\\Delta L = 625000 \\times (12 \\times 10^{-6}) \\times 45$',
      '$\\Delta L = 625000 \\times 5.4 \\times 10^{-4} = 337.5 \\text{ m}$',
    ],
    result: 'ΔL = 337.5 m',
    explanation: 'A cumulative gap of 337.5 meters distributed along the 625 km railway track prevents thermal buckling.',
  },
  {
    id: 'wq-10-23',
    questionNumber: 23,
    category: 'numerical',
    title: 'Linear Expansivity of Brass from Equal Elongation with Steel',
    prompt: 'A brass rod of length 0.40 m and a steel rod of length 0.60 m, both initially at 0 °C, are heated to 85 °C. If the increase in length is identical for both rods, calculate the linear expansivity of brass. (Given $\\alpha_{\\text{steel}} = 12 \\times 10^{-6} \\text{ }^\\circ\\text{C}^{-1}$)',
    given: {
      'Lengths': 'L_b = 0.40 m, L_s = 0.60 m',
      'Temperature rise': 'ΔT = 85 °C',
      'Condition': 'ΔL_b = ΔL_s',
      'Linear expansivity of steel': '12 × 10⁻⁶ °C⁻¹',
    },
    required: 'Linear expansivity of brass α_b (°C⁻¹)',
    formula: 'L_b \\alpha_b \\Delta T = L_s \\alpha_s \\Delta T \\implies \\alpha_b = \\frac{L_s \\alpha_s}{L_b}',
    steps: [
      'Cancel ΔT from both sides: $L_b \\alpha_b = L_s \\alpha_s$',
      'Substitute values: $\\alpha_b = \\frac{0.60 \\times (12 \\times 10^{-6})}{0.40} = 1.5 \\times 12 \\times 10^{-6} = 18 \\times 10^{-6} \\text{ }^\\circ\\text{C}^{-1}$',
    ],
    result: 'α_brass = 18 × 10⁻⁶ °C⁻¹',
    explanation: 'Brass has a linear expansivity of 18 × 10⁻⁶ °C⁻¹.',
  },
  {
    id: 'wq-10-24',
    questionNumber: 24,
    category: 'numerical',
    title: 'Temperature at Which Wood Sinks in Benzene',
    prompt: 'Determine the temperature at which wood will just sink in benzene if the density of benzene at 0 °C is $9.0 \\times 10^2 \\text{ kg}\\cdot\\text{m}^{-3}$ with $\\gamma = 1.2 \\times 10^{-3} \\text{ K}^{-1}$, and the density of wood at 0 °C is $8.8 \\times 10^2 \\text{ kg}\\cdot\\text{m}^{-3}$ with $\\gamma = 1.5 \\times 10^{-4} \\text{ K}^{-1}$.',
    given: {
      'Benzene': 'ρ_b0 = 900 kg/m³, γ_b = 1.2 × 10⁻³ K⁻¹',
      'Wood': 'ρ_w0 = 880 kg/m³, γ_w = 1.5 × 10⁻⁴ K⁻¹',
      'Condition for sinking': 'ρ_b(T) = ρ_w(T)',
    },
    required: 'Temperature T (°C or K)',
    formula: '\\frac{\\rho_{b0}}{1 + \\gamma_b T} = \\frac{\\rho_{w0}}{1 + \\gamma_w T}',
    steps: [
      'Set densities equal: $\\frac{900}{1 + (1.2 \\times 10^{-3}) T} = \\frac{880}{1 + (1.5 \\times 10^{-4}) T}$',
      'Cross-multiply: $900 [1 + (1.5 \\times 10^{-4}) T] = 880 [1 + (1.2 \\times 10^{-3}) T]$',
      '$900 + 0.135 T = 880 + 1.056 T$',
      '$900 - 880 = (1.056 - 0.135) T \\implies 20 = 0.921 T$',
      '$T = \\frac{20}{0.921} = 21.7155^\\circ\\text{C} \\approx 21.72^\\circ\\text{C}$ (or 294.72 K)',
    ],
    result: 'T = 21.72 °C (294.72 K)',
    explanation: 'At 21.72 °C, benzene’s density drops to match that of wood, causing the wood to sink.',
  },
  {
    id: 'wq-10-25',
    questionNumber: 25,
    category: 'numerical',
    title: 'Separation Between 20.0 cm Marks on Aluminum and Brass Rulers at 100 °C',
    prompt: 'Markings on an aluminum ruler and a brass ruler are perfectly aligned at 0 °C. How far apart will the 20.0 cm marks be on the two rulers at 100 °C? (Given $\\alpha_{\\text{Al}} = 2.4 \\times 10^{-5} \\text{ K}^{-1}$ and $\\alpha_{\\text{brass}} = 2.0 \\times 10^{-5} \\text{ K}^{-1}$ or $1.9 \\times 10^{-5} \\text{ K}^{-1}$)',
    given: {
      'Initial mark distance ($L$)': '20.0 cm',
      'Temperature rise ($\\Delta T$)': '100 °C',
      'Linear expansivities': 'α_Al = 2.4 × 10⁻⁵ K⁻¹, α_brass = 2.0 × 10⁻⁵ K⁻¹ (Δα = 0.4 × 10⁻⁵ K⁻¹)',
    },
    required: 'Distance between marks Δx (cm)',
    formula: '\\Delta x = L (\\alpha_{\\text{Al}} - \\alpha_{\\text{brass}}) \\Delta T',
    steps: [
      'Difference in expansivities: $\\Delta \\alpha = (2.4 - 2.0) \\times 10^{-5} = 0.4 \\times 10^{-5} \\text{ K}^{-1}$',
      'Calculate separation: $\\Delta x = 20.0 \\times (0.4 \\times 10^{-5}) \\times 100 = 20.0 \\times 4.0 \\times 10^{-4} = 0.008 \\text{ cm}$ (80 μm)',
    ],
    result: 'Δx = 0.008 cm (0.08 mm)',
    explanation: 'The 20.0 cm graduation marks diverge by 0.008 cm at 100 °C.',
  },
  {
    id: 'wq-10-26',
    questionNumber: 26,
    category: 'numerical',
    title: 'Air Space Created in Cooled Underground Ethanol Tank',
    prompt: 'An underground tank with a capacity of $1700 \\text{ L}$ ($1.70 \\text{ m}^3$) is filled with ethanol at 19 °C. When it cools to ground temperature of 10 °C, calculate the volume of air space created above the ethanol. (Assume tank volume is constant, $\\gamma_{\\text{ethanol}} = 75 \\times 10^{-5} \\text{ K}^{-1}$)',
    given: {
      'Initial volume ($V_1$)': '1.70 m³ (1700 L)',
      'Temperature drop ($\\Delta T$)': '19 - 10 = 9 °C',
      'Cubical expansivity ($\\gamma$)': '75 × 10⁻⁵ K⁻¹',
    },
    required: 'Contraction volume ΔV (m³)',
    formula: '\\Delta V = V_1 \\gamma \\Delta T',
    steps: [
      'Calculate volumetric contraction: $\\Delta V = 1.70 \\times (75 \\times 10^{-5}) \\times 9$',
      '$\\Delta V = 1.70 \\times 6.75 \\times 10^{-3} = 0.011475 \\text{ m}^3 \\approx 0.0115 \\text{ m}^3$ (11.5 L)',
    ],
    result: 'Air space = 0.0115 m³ (11.5 L)',
    explanation: 'Thermal contraction of the ethanol leaves an air space of 11.5 liters in the tank.',
  },
  {
    id: 'wq-10-27',
    questionNumber: 27,
    category: 'numerical',
    title: 'Linear Expansivity and Thermal Stress in Cooled Taut Wire',
    prompt: 'A wire that is 1.5 m long at 20 °C increases in length by 1.9 cm when warmed to 420 °C. (a) Compute its average coefficient of linear expansion. (b) If stretched taut at 420 °C and cooled to 20 °C without contraction, find the stress in the wire. ($Y = 2.0 \\times 10^{11} \\text{ Pa}$)',
    given: {
      'Initial length ($L$)': '1.5 m',
      'Extension ($\\Delta L$)': '1.9 cm = 0.019 m',
      'Temperature rise ($\\Delta T$)': '420 - 20 = 400 °C',
      'Young’s modulus ($Y$)': '2.0 × 10¹¹ Pa',
    },
    required: '(a) α (K⁻¹), (b) Thermal Stress (N/m²)',
    formula: '\\alpha = \\frac{\\Delta L}{L \\Delta T}, \\quad \\text{Stress} = Y \\alpha \\Delta T',
    steps: [
      '(a) Linear expansivity: $\\alpha = \\frac{0.019}{1.5 \\times 400} = \\frac{0.019}{600} = 3.167 \\times 10^{-5} \\text{ K}^{-1} \\approx 3.17 \\times 10^{-5} \\text{ K}^{-1}$',
      '(b) Tensile thermal stress developed upon cooling by 400 °C:',
      '$\\text{Stress} = Y \\times \\frac{\\Delta L}{L} = (2.0 \\times 10^{11}) \\times \\frac{0.019}{1.5} = 2.533 \\times 10^9 \\text{ N}\\cdot\\text{m}^{-2} \\approx 2.54 \\times 10^9 \\text{ Pa}$',
    ],
    result: '(a) α = 3.17 × 10⁻⁵ K⁻¹, (b) Stress = 2.54 × 10⁹ N/m²',
    explanation: 'The expansivity is 3.17 × 10⁻⁵ K⁻¹ and cooling develops a severe thermal stress of 2.54 GPa.',
  },
  {
    id: 'wq-10-28',
    questionNumber: 28,
    category: 'numerical',
    title: 'Reading on Steel Tape Calibrated at 20 °C when Used at 10 °C',
    prompt: 'A steel tape is calibrated accurately at 20 °C. It is used at 10 °C to measure a true kilometer of distance. What reading will the tape indicate? (Given $\\alpha_{\\text{steel}} = 12 \\times 10^{-6} \\text{ K}^{-1}$)',
    given: {
      'True distance ($L$)': '1 km = 1000 m',
      'Calibration temperature': '20 °C',
      'Measurement temperature': '10 °C ⇒ ΔT = -10 °C',
      'Linear expansivity ($\\alpha$)': '12 × 10⁻⁶ K⁻¹',
    },
    required: 'Tape reading L_read (km)',
    formula: 'L_{\\text{read}} = \\frac{L}{1 + \\alpha \\Delta T} \\approx L (1 - \\alpha \\Delta T)',
    steps: [
      'At 10 °C, the steel tape contracts by: $\\Delta L = 1000 \\times (12 \\times 10^{-6}) \\times (-10) = -0.12 \\text{ m}$',
      'Because each tape division is shorter, the tape must be applied more times to span the true kilometer:',
      '$L_{\\text{read}} = 1000 + 0.12 = 1000.12 \\text{ m} = 1.00012 \\text{ km}$',
    ],
    result: 'Reading = 1.00012 km',
    explanation: 'The contracted tape over-reads the true distance, indicating 1.00012 km.',
  },
];

export const PHYSICS_CHAPTER10_PROJECT_WORK: ProjectWorkItem[] = [
  {
    id: 'proj-10-1',
    title: 'Activity 10.3: Experimental Determination of Linear Expansivity Using Pullinger’s Apparatus',
    objective: 'Measure the linear expansivity α of a brass rod using Pullinger’s steam jacket and spherometer arrangement.',
    materials: [
      'Pullinger’s steam jacket with central metal specimen rod',
      'Steam boiler with rubber connection tubing and bunsen burner',
      'Precision spherometer with pitch 0.5 mm and 100 circular divisions',
      'Galvanometer, dry cell, and connecting wires for electrical contact detection',
      'Thermometer (0–100 °C) and meter scale',
    ],
    procedure: [
      'Measure the initial length L₁ of the rod at room temperature T₁.',
      'Mount the rod in the jacket and advance the spherometer screw until the central leg makes electrical contact with the rod tip (galvanometer deflects). Record spherometer reading S₁.',
      'Turn back the spherometer screw to allow room for rod expansion.',
      'Pass steam through the jacket until temperature reaches steady state T₂ (~100 °C).',
      'Re-advance the spherometer screw to establish contact and record S₂.',
    ],
    dataCalculations: [
      'Calculate expansion: ΔL = S₂ - S₁.',
      'Compute linear expansivity: α = ΔL / [L₁ (T₂ - T₁)].',
    ],
    finalResult: 'Demonstrates experimental measurement of linear expansivity for engineering metals.',
    notes: 'Ensure steam is vented safely. Take multiple contact readings to verify spherometer backlash error elimination.',
  },
  {
    id: 'proj-10-2',
    title: 'Activity 10.4: Observation of Apparent and Real Expansion of Liquids',
    objective: 'Demonstrate that the observed expansion of a liquid is apparent due to simultaneous container expansion.',
    materials: [
      'Glass conical flask with rubber stopper and narrow glass capillary tube',
      'Colored water or ethanol',
      'Hot water bath and ice bath',
    ],
    procedure: [
      'Fill the flask completely with colored liquid so the meniscus rises partly into the capillary stem. Mark level A.',
      'Immerse the flask into a hot water bath.',
      'Observe the immediate initial drop in liquid level to B as the glass flask expands first.',
      'Observe subsequent rapid rise to level C as thermal conduction heats the liquid.',
    ],
    dataCalculations: [
      'Apparent expansion = Level AC.',
      'Real expansion = Level BC = BA + AC.',
    ],
    finalResult: 'Confirms γ_real = γ_apparent + γ_glass.',
    notes: 'Use a narrow capillary tube to maximize meniscus sensitivity.',
  },
];

export const PHYSICS_CHAPTER10_REVISION_CONCEPTS: RevisionConcept[] = [
  {
    id: 'rev-10-1',
    title: 'Linear, Superficial & Cubical Expansivities',
    tag: 'Fundamental Laws',
    summary: 'The three coefficients of expansion and their canonical ratio in isotropic solids.',
    bulletPoints: [
      'Linear expansion: ΔL = L₁ α ΔT.',
      'Superficial expansion: ΔA = A₁ β ΔT, where β = 2α.',
      'Cubical expansion: ΔV = V₁ γ ΔT, where γ = 3α.',
      'Canonical ratio: α : β : γ = 1 : 2 : 3.',
    ],
    keyFormula: '\\alpha = \\frac{\\Delta L}{L_1 \\Delta T}, \\quad \\beta = 2\\alpha, \\quad \\gamma = 3\\alpha',
  },
  {
    id: 'rev-10-2',
    title: 'Bimetallic Strips & Differential Expansion',
    tag: 'Engineering Devices',
    summary: 'Unequal thermal expansion curves strips toward the lower expansivity metal.',
    bulletPoints: [
      'Heating causes bending with higher α metal on the outer convex curve.',
      'Cooling causes bending with higher α metal on the inner concave curve.',
      'Used in thermostats, circuit breakers, and flashing beacons.',
    ],
    keyFormula: '\\alpha_{\\text{brass}} > \\alpha_{\\text{steel}}',
  },
  {
    id: 'rev-10-3',
    title: 'Thermal Stress in Constrained Structures',
    tag: 'Mechanics of Materials',
    summary: 'Preventing expansion or contraction generates massive mechanical stress.',
    bulletPoints: [
      'Thermal strain: ΔL / L = α ΔT.',
      'Thermal stress: Stress = Y α ΔT.',
      'Force on anchors: F = Y A α ΔT.',
      'Requires expansion rollers and gaps in bridges and railway tracks.',
    ],
    keyFormula: '\\text{Stress} = Y \\alpha \\Delta T, \\quad F = Y A \\alpha \\Delta T',
  },
  {
    id: 'rev-10-4',
    title: 'Liquid Expansion & Apparent Expansivity',
    tag: 'Hydrostatics',
    summary: 'Vessel expansion reduces observed liquid expansion.',
    bulletPoints: [
      'Real expansion = Apparent expansion + Vessel expansion: γ_r = γ_a + γ_g.',
      'Dulong and Petit U-tube column method eliminates vessel correction.',
      'Liquid level in container rises if γ > 3α, falls if γ < 3α, stationary if γ = 3α.',
    ],
    keyFormula: '\\gamma_r = \\gamma_a + \\gamma_g, \\quad \\gamma = \\frac{h_2 - h_1}{h_1 \\Delta T}',
  },
  {
    id: 'rev-10-5',
    title: 'Anomalous Expansion of Water',
    tag: 'Ecological Physics',
    summary: 'Water contracts between 0 °C and 4 °C, achieving maximum density at 4 °C.',
    bulletPoints: [
      'Density reaches peak value of 1000 kg/m³ at 4 °C.',
      'Ice (0 °C) is less dense than liquid water (4 °C) and floats on top.',
      'Preserves aquatic life in deep lakes beneath insulating ice layers.',
    ],
    keyFormula: '\\rho_{\\text{max}} \\text{ at } T = 4^\\circ\\text{C}',
  },
];
