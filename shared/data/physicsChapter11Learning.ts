// Grade 11 Physics Chapter 11: Quantity of Heat Learning Content
// Master CDC Curriculum & 2024 First Edition Textbook Alignment (Curriculum Development Centre, Sanothimi)
// Comprehensive Source Inventory: Pages 246–269

export type PhysicsChapter11Module = 'notes' | 'numericals' | 'exercises' | 'important';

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

export const PHYSICS_CHAPTER11_METADATA = {
  chapterNumber: 11,
  chapterTitle: 'Quantity of Heat',
  curriculumArea: 'Heat and Thermodynamics',
  subjectId: 'g11-sci-physics',
  chapterId: 'g11-phy-c11',
  totalTheorySections: 17,
  totalWorkedExamples: 7,
  totalMcqs: 15,
  totalWrittenQuestions: 10,
  totalProjects: 2,
  totalRevisionConcepts: 5,
};

export const PHYSICS_CHAPTER11_NOTES: PhysicsSection[] = [
  {
    id: 'sec-11-1',
    sectionNumber: '11.1',
    title: 'Introduction to Calorimetry and Heat Quantity',
    summary: 'Mechanical equivalent of heat, calorimetry apparatus, and conservation of thermal energy.',
    learningOutcomes: [
      'Define calorimetry and describe the construction of a typical copper calorimeter.',
      'State the principle of conservation of thermal energy.',
    ],
    content: `**Calorimetry** is the experimental technique of measuring quantities of heat absorbed or released during physical state transitions or chemical reactions.
- A standard calorimeter consists of a thin-walled vessel made of high-conductivity copper, polished on the outside to minimize radiation losses, placed inside a wooden insulating box packed with glass wool or felt.
- A copper stirrer ensures rapid uniform temperature distribution throughout the liquid.`,
  },
  {
    id: 'sec-11-2',
    sectionNumber: '11.2',
    title: 'The Fundamental Heat Equation',
    summary: 'Relationship Q = m c ΔT, factors governing heat transfer during temperature changes.',
    learningOutcomes: [
      'State the factors determining the quantity of heat required to change temperature.',
      'Derive the heat equation $Q = m s \\Delta T$.',
    ],
    content: `When a body of mass $m$ undergoes a temperature change $\\Delta T = T_2 - T_1$ without altering its physical phase:
1. $Q \\propto m$ (heat required is proportional to mass).
2. $Q \\propto \\Delta T$ (heat required is proportional to temperature increase).

Combining both relations:
$$Q = m c \\Delta T = m s \\Delta T$$
where $c$ (or $s$) is the **specific heat capacity** of the material.`,
  },
  {
    id: 'sec-11-3',
    sectionNumber: '11.3',
    title: 'Heat Capacity (Thermal Capacity)',
    summary: 'Definition of heat capacity C = m c, units J/K, extensive physical nature.',
    learningOutcomes: [
      'Define thermal heat capacity $C$.',
      'Distinguish between heat capacity and specific heat capacity.',
    ],
    content: `**Heat Capacity (or Thermal Capacity, $C$)** of a body is the quantity of heat required to raise the temperature of the entire body by $1 \\text{ K}$ (or $1^\\circ\\text{C}$):

$$C = \\frac{Q}{\\Delta T} = m c$$

- **SI Unit**: Joule per Kelvin ($\\text{J}\\cdot\\text{K}^{-1}$).
- While specific heat capacity $c$ is an **intensive material property**, heat capacity $C$ is an **extensive property** proportional to the body’s mass.
- **Water Equivalent ($W$)**: The mass of water that would absorb or release the exact same amount of heat as the given body for the same temperature change: $W = m \\frac{c}{c_w} = \\frac{C}{4200}$.`,
  },
  {
    id: 'sec-11-4',
    sectionNumber: '11.4',
    title: 'Specific Heat Capacity',
    summary: 'Definition of c, SI units J/(kg·K), high specific heat of water and practical consequences.',
    learningOutcomes: [
      'Define specific heat capacity $c$ mathematically and conceptually.',
      'Explain the physical significance of water having an unusually high specific heat capacity ($4200 \\text{ J}\\cdot\\text{kg}^{-1}\\cdot\\text{K}^{-1}$).',
    ],
    content: `**Specific Heat Capacity ($c$)** is the quantity of heat required to raise the temperature of unit mass ($1 \\text{ kg}$) of a substance by $1 \\text{ K}$ (or $1^\\circ\\text{C}$):

$$c = \\frac{Q}{m \\Delta T}$$

- **SI Unit**: $\\text{J}\\cdot\\text{kg}^{-1}\\cdot\\text{K}^{-1}$.
- **Dimensional Formula**: $[L^2 T^{-2} K^{-1}]$.

### The Significance of Water ($c = 4200 \\text{ J}\\cdot\\text{kg}^{-1}\\cdot\\text{K}^{-1}$):
Water has one of the highest specific heat capacities of any common substance.
- It heats up very slowly and cools down very slowly, storing enormous amounts of thermal energy per kilogram.
- **Coolant in Engines**: Radiators in automobiles and industrial power plants circulate water because it absorbs substantial heat with only a modest rise in temperature.
- **Hot Water Bottles**: Used for thermal compresses because water retains warmth over prolonged periods.
- **Maritime Climate Moderation**: Coastal regions experience mild summers and winters because ocean water acts as a thermal buffer, creating sea and land breezes.`,
  },
  {
    id: 'sec-11-5',
    sectionNumber: '11.5',
    title: 'Applications of High and Low Specific Heat Capacity',
    summary: 'Cooking utensils, sand baths, thermal storage, and engine cooling systems.',
    learningOutcomes: [
      'Explain why cooking utensil bases are made of copper or aluminum while handles are wood/bakelite.',
      'Explain why raw peanuts and grains are roasted in a sand bath.',
    ],
    content: `1. **Cooking Utensil Bases**: Made of copper ($385 \\text{ J}\\cdot\\text{kg}^{-1}\\cdot\\text{K}^{-1}$) or aluminum ($900 \\text{ J}\\cdot\\text{kg}^{-1}\\cdot\\text{K}^{-1}$) because their low specific heat capacities allow them to heat up rapidly with minimal fuel consumption.
2. **Roasting Peanuts in Sand Baths**: Sand has a low specific heat capacity ($c \\approx 800 \\text{ J}\\cdot\\text{kg}^{-1}\\cdot\\text{K}^{-1}$), enabling it to reach high roasting temperatures quickly while providing uniform thermal contact without burning the peanuts.`,
  },
  {
    id: 'sec-11-6',
    sectionNumber: '11.6',
    title: 'Newton’s Law of Cooling',
    summary: 'Rate of cooling proportional to excess temperature over surroundings for small differences.',
    learningOutcomes: [
      'State Newton’s law of cooling and its mathematical differential form.',
      'Identify the validity conditions (small excess temperature $\\Delta T \\le 30^\\circ\\text{C}$ under steady air draft).',
    ],
    content: `Sir Isaac Newton formulated that the rate of loss of heat by a hot body is directly proportional to the difference in temperature between the body and its surroundings, provided the temperature difference is relatively small:

$$-\\frac{d Q}{d t} \\propto (T - T_0) \\implies -\\frac{d Q}{d t} = k (T - T_0)$$

Since $d Q = m c d T$:
$$-m c \\frac{d T}{d t} = k (T - T_0) \\implies -\\frac{d T}{d t} = K (T - T_0)$$
where $K = \\frac{k}{m c}$ is the cooling constant.

Integrating from initial temperature $T_1$ to $T_2$ over time $t$:
$$\\ln\\left(\\frac{T - T_0}{T_i - T_0}\\right) = -K t \\implies T(t) = T_0 + (T_i - T_0) e^{-K t}$$

### Approximate Practical Form:
For cooling from $T_1$ to $T_2$ in time $t$ in surroundings at $T_0$:
$$\\frac{T_1 - T_2}{t} = K \\left( \\frac{T_1 + T_2}{2} - T_0 \\right)$$`,
  },
  {
    id: 'sec-11-7',
    sectionNumber: '11.7',
    title: 'Principle of Calorimetry (Method of Mixtures)',
    summary: 'Conservation of thermal energy: Heat lost by hot bodies = Heat gained by cold bodies.',
    learningOutcomes: [
      'State the principle of calorimetry.',
      'Formulate thermal mixture equations accounting for calorimeter heat capacity.',
    ],
    content: `When two or more bodies at different initial temperatures are mixed inside an insulated system with no heat lost to or gained from the surroundings:

$$\\text{Heat Lost by Hot Bodies} = \\text{Heat Gained by Cold Bodies}$$

$$\\sum m_h c_h (T_h - T_f) = \\sum m_c c_c (T_f - T_c) + m_{\\text{cal}} c_{\\text{cal}} (T_f - T_c)$$
where $T_f$ is the common final equilibrium temperature.`,
  },
  {
    id: 'sec-11-8',
    sectionNumber: '11.8',
    title: 'Determination of Specific Heat Capacity of Solids (Regnault’s Method)',
    summary: 'Experimental technique using steam chamber heater and copper calorimeter.',
    learningOutcomes: [
      'Describe Regnault’s method of mixtures apparatus.',
      'Calculate solid specific heat capacity from experimental masses and temperatures.',
    ],
    content: `In Regnault’s apparatus, solid metallic pellets of mass $m_s$ are suspended inside a double-walled steam chamber until reaching steady temperature $T_s \\approx 100^\\circ\\text{C}$.
- The hot pellets are rapidly released into a copper calorimeter of mass $m_c$ containing water of mass $m_w$ at temperature $T_1$.
- The mixture is stirred until reaching maximum equilibrium temperature $T_2$.
- Heat lost by solid = Heat gained by water + Heat gained by calorimeter:
  $$m_s c_s (T_s - T_2) = (m_w c_w + m_c c_c)(T_2 - T_1)$$
- Solving for solid specific heat:
  $$c_s = \\frac{(m_w c_w + m_c c_c)(T_2 - T_1)}{m_s (T_s - T_2)}$$`,
  },
  {
    id: 'sec-11-9',
    sectionNumber: '11.9',
    title: 'Phase Transitions and Latent Heat',
    summary: 'Isothermal state changes, breaking intermolecular bonds, and latent heat definition.',
    learningOutcomes: [
      'Define phase change and latent heat.',
      'Explain why temperature remains strictly constant during a phase change.',
    ],
    content: `A **phase change** is the transition of matter from one state to another (solid $\\leftrightarrow$ liquid $\\leftrightarrow$ gas).
- During a phase transition, absorbed thermal energy does **not** increase molecular kinetic energy (temperature remains constant). Instead, it overcomes electrostatic intermolecular bonding forces, increasing molecular **potential energy**.
- **Latent Heat ($L$)**: The quantity of heat required to change the state of unit mass ($1 \\text{ kg}$) of a substance without any change in temperature:
  $$Q = m L \\implies L = \\frac{Q}{m}$$
- **SI Unit**: $\\text{J}\\cdot\\text{kg}^{-1}$.`,
  },
  {
    id: 'sec-11-10',
    sectionNumber: '11.10',
    title: 'Specific Latent Heat of Fusion',
    summary: 'Solid to liquid transition, latent heat of fusion of ice L_f = 3.36 × 10^5 J/kg.',
    learningOutcomes: [
      'Define specific latent heat of fusion $L_f$.',
      'Explain why melting ice cools drinks more effectively than cold water at 0 °C.',
    ],
    content: `**Specific Latent Heat of Fusion ($L_f$)** is the quantity of heat required to convert $1 \\text{ kg}$ of a solid into its liquid state at its melting point without any change in temperature:

$$Q = m L_f$$

- For water/ice: $L_f = 3.36 \\times 10^5 \\text{ J}\\cdot\\text{kg}^{-1}$ ($80 \\text{ cal}\\cdot\\text{g}^{-1}$).
- **Cooling Effectiveness**: $1 \\text{ kg}$ of melting ice at $0^\\circ\\text{C}$ absorbs $3.36 \\times 10^5 \\text{ J}$ of latent heat just to melt into water at $0^\\circ\\text{C}$, cooling a beverage far more drastically than $1 \\text{ kg}$ of liquid water already at $0^\\circ\\text{C}$.`,
  },
  {
    id: 'sec-11-11',
    sectionNumber: '11.11',
    title: 'Specific Latent Heat of Vaporization',
    summary: 'Liquid to vapor transition, latent heat of vaporization of water L_v = 2.26 × 10^6 J/kg.',
    learningOutcomes: [
      'Define specific latent heat of vaporization $L_v$.',
      'Explain why steam burns are significantly more severe than boiling water burns at 100 °C.',
    ],
    content: `**Specific Latent Heat of Vaporization ($L_v$)** is the quantity of heat required to convert $1 \\text{ kg}$ of liquid into its vapor state at its boiling point without any change in temperature:

$$Q = m L_v$$

- For water/steam: $L_v = 2.26 \\times 10^6 \\text{ J}\\cdot\\text{kg}^{-1}$ ($540 \\text{ cal}\\cdot\\text{g}^{-1}$).
- **Why Steam Burns are More Severe**: $1 \\text{ g}$ of steam at $100^\\circ\\text{C}$ possesses $2260 \\text{ J}$ of extra latent heat energy compared to $1 \\text{ g}$ of boiling water at $100^\\circ\\text{C}$. When steam contacts the skin, it condenses, releasing all $2260 \\text{ J}$ of latent heat before cooling further as liquid water, causing deep tissue damage.`,
  },
  {
    id: 'sec-11-12',
    sectionNumber: '11.12',
    title: 'Measurement of Latent Heat of Fusion of Ice by Method of Mixtures',
    summary: 'Experimental calorimetry procedure for determining L_f of ice.',
    learningOutcomes: [
      'Describe the experimental steps to measure $L_f$ of ice.',
      'Formulate heat balance equation including ice melting and melt-water heating.',
    ],
    content: `Dry, blotted pieces of ice at $0^\\circ\\text{C}$ of mass $m_i$ are added to a calorimeter of mass $m_c$ containing water of mass $m_w$ at initial temperature $T_1$.
- The mixture is stirred until all ice melts, reaching final equilibrium temperature $T_2$.
- Heat lost by water and calorimeter = Heat gained to melt ice + Heat gained to warm melt-water from $0^\\circ\\text{C}$ to $T_2$:
  $$(m_w c_w + m_c c_c)(T_1 - T_2) = m_i L_f + m_i c_w (T_2 - 0)$$
- Solving for $L_f$:
  $$L_f = \\frac{(m_w c_w + m_c c_c)(T_1 - T_2) - m_i c_w T_2}{m_i}$$`,
  },
  {
    id: 'sec-11-13',
    sectionNumber: '11.13',
    title: 'Boiling vs Evaporation',
    summary: 'Detailed physical comparison between bulk boiling and surface evaporation.',
    learningOutcomes: [
      'Compare boiling and evaporation across 5 distinct thermodynamic criteria.',
      'Explain the cooling effect produced by evaporation.',
    ],
    content: `| Characteristic | Evaporation | Boiling |
|---|---|---|
| **Location** | Surface phenomenon only | Bulk phenomenon (throughout entire liquid) |
| **Temperature** | Occurs spontaneously at all temperatures | Occurs only at fixed boiling point |
| **Bubbles** | No vapor bubbles formed within liquid | Vigorous vapor bubble formation throughout |
| **Thermal Effect** | Causes cooling of the remaining liquid | Temperature remains strictly constant |
| **Driver** | High-energy molecules escaping surface | Saturated vapor pressure equals external atmospheric pressure |

- **Cooling by Evaporation**: The highest kinetic energy molecules escape the liquid surface, reducing the average kinetic energy of remaining molecules and lowering temperature.`,
  },
  {
    id: 'sec-11-14',
    sectionNumber: '11.14',
    title: 'Effect of Pressure on Boiling Point (Pressure Cookers)',
    summary: 'Boiling occurs when saturated vapor pressure equals external pressure.',
    learningOutcomes: [
      'Explain how external atmospheric pressure dictates boiling point.',
      'Explain the working principle of a pressure cooker and cooking at high altitudes.',
    ],
    content: `A liquid boils when its **saturated vapor pressure ($SVP$) equals the prevailing external atmospheric pressure**.
- **Pressure Cooker**: Confines steam inside an airtight vessel, increasing internal pressure to approximately $2 \\text{ atm}$. At $2 \\text{ atm}$, water boils at $\\approx 120^\\circ\\text{C}$ instead of $100^\\circ\\text{C}$, cooking food three to four times faster.
- **High Altitude Cooking**: In high Himalayan regions (e.g., Namche Bazaar, Everest Base Camp), atmospheric pressure is low, so water boils at $80^\\circ\\text{C}$ to $85^\\circ\\text{C}$. Food takes much longer to cook or cannot be properly boiled without a pressure cooker.`,
  },
  {
    id: 'sec-11-15',
    sectionNumber: '11.15',
    title: 'Effect of Pressure on Melting Point (Regelation)',
    summary: 'Substances that contract on melting have lower melting points under pressure; regelation phenomenon.',
    learningOutcomes: [
      'Explain why ice melts at lower temperatures under high pressure.',
      'Define regelation and describe the wire-through-ice block experiment.',
    ],
    content: `According to the Clausius-Clapeyron equation:
- **Substances that Expand on Melting** (wax, paraffin, lead): Increasing pressure increases the melting point.
- **Substances that Contract on Melting** (ice, bismuth): Increasing pressure **lowers** the melting point below $0^\\circ\\text{C}$.
- **Regelation**: The phenomenon where ice melts under applied pressure and refreezes when pressure is relieved.
  - A weighted thin wire placed over a block of ice cuts completely through the block without splitting it into two halves, because high pressure beneath the wire causes melting, and cold water flowing above the wire refreezes immediately under atmospheric pressure.
  - Enables ice-skating: Pressure of skate blades creates a thin lubricating liquid water film beneath the blade.`,
  },
  {
    id: 'sec-11-16',
    sectionNumber: '11.16',
    title: 'Phase Diagrams and the Triple Point',
    summary: 'Sublimation, vaporization, fusion curves, and unique triple point of water.',
    learningOutcomes: [
      'Interpret a P-T phase diagram showing fusion, vaporization, and sublimation curves.',
      'Define the triple point and state the exact coordinates for water.',
    ],
    content: `A **Phase Diagram ($P-T$ diagram)** graphically plots the boundaries separating solid, liquid, and gas phases:
1. **Sublimation Curve (Hoar Frost Line)**: Boundary between solid and vapor.
2. **Fusion Curve (Ice Line)**: Boundary between solid and liquid (slopes negatively for water due to anomalous expansion).
3. **Vaporization Curve (Steam Line)**: Boundary between liquid and vapor, terminating at the **critical point** ($374^\\circ\\text{C}, 218 \\text{ atm}$).

### Triple Point of Water:
The unique, invariant point on the $P-T$ phase diagram where solid ice, liquid water, and water vapor coexist in stable thermodynamic equilibrium:
- **Temperature**: $T_{\\text{tr}} = 0.01^\\circ\\text{C} = 273.16 \\text{ K}$
- **Pressure**: $P_{\\text{tr}} = 4.58 \\text{ mm of Hg} = 611.65 \\text{ Pa} = 0.006 \\text{ atm}$
Because of its absolute reproducibility, the triple point of water serves as the international primary reference standard for calibrating thermodynamic temperature.`,
  },
  {
    id: 'sec-11-17',
    sectionNumber: '11.17',
    title: 'Mechanical Equivalent of Heat (Joule’s Law)',
    summary: 'Mechanical work conversion into thermal energy, Joule’s constant J = 4.186 J/cal.',
    learningOutcomes: [
      'State Joule’s mechanical equivalent of heat relation $W = J Q$.',
      'Calculate temperature rise in kinetic impacts and falling waterfalls.',
    ],
    content: `James Prescott Joule demonstrated that whenever mechanical work $W$ is converted entirely into heat $Q$, the work done is strictly proportional to the heat produced:

$$W = J Q$$
where $J = 4.186 \\text{ J}\\cdot\\text{cal}^{-1}$ is **Joule’s mechanical equivalent of heat**.
- In falling water from height $h$: $\\frac{1}{2} m g h = m c \\Delta T \\implies \\Delta T = \\frac{g h}{2 c}$.
- In impact of a moving projectile: $\\frac{1}{2} m v^2 \\times \\eta = m c \\Delta T \\implies \\Delta T = \\frac{\\eta v^2}{2 c}$.`,
  },
];

export const PHYSICS_CHAPTER11_WORKED_EXAMPLES: PhysicsWorkedExample[] = [
  {
    id: 'ex-11-1',
    title: 'Heat Required for Multi-Stage Ice to Steam Transformation',
    problem: 'Calculate the total heat required to convert 10 g of ice at -10 °C into steam at 100 °C. (Given $c_{\\text{ice}} = 2100 \\text{ J}\\cdot\\text{kg}^{-1}\\cdot\\text{K}^{-1}$, $L_f = 3.36 \\times 10^5 \\text{ J}\\cdot\\text{kg}^{-1}$, $c_{\\text{water}} = 4200 \\text{ J}\\cdot\\text{kg}^{-1}\\cdot\\text{K}^{-1}$, $L_v = 2.26 \\times 10^6 \\text{ J}\\cdot\\text{kg}^{-1}$)',
    given: {
      'Mass ($m$)': '10 g = 0.010 kg',
      'Initial temperature': '-10 °C',
      'Final state': 'Steam at 100 °C',
    },
    required: 'Total heat Q (J)',
    formula: 'Q = Q_1 + Q_2 + Q_3 + Q_4',
    steps: [
      'Stage 1: Warming ice from -10 °C to 0 °C: $Q_1 = m c_{\\text{ice}} \\Delta T = 0.010 \\times 2100 \\times 10 = 210 \\text{ J}$',
      'Stage 2: Melting ice at 0 °C to water at 0 °C: $Q_2 = m L_f = 0.010 \\times (3.36 \\times 10^5) = 3360 \\text{ J}$',
      'Stage 3: Heating water from 0 °C to 100 °C: $Q_3 = m c_{\\text{water}} \\Delta T = 0.010 \\times 4200 \\times 100 = 4200 \\text{ J}$',
      'Stage 4: Vaporizing water at 100 °C to steam: $Q_4 = m L_v = 0.010 \\times (2.26 \\times 10^6) = 22600 \\text{ J}$',
      'Total heat: $Q = 210 + 3360 + 4200 + 22600 = 30370 \\text{ J} = 3.04 \\times 10^4 \\text{ J}$',
    ],
    result: 'Q = 30,370 J (30.37 kJ)',
    explanation: 'Over 74% of the total thermal energy is consumed in Stage 4 overcoming molecular bonds during vaporization.',
  },
  {
    id: 'ex-11-2',
    title: 'Temperature of Three-Liquid Thermal Mixture',
    problem: 'Three liquids A, B, and C have initial temperatures of 10 °C, 25 °C, and 40 °C respectively. When equal masses of A and B are mixed, the equilibrium temperature is 15 °C. When equal masses of B and C are mixed, the equilibrium temperature is 30 °C. What is the equilibrium temperature when equal masses of A and C are mixed?',
    given: {
      'Initial temperatures': 'T_A = 10 °C, T_B = 25 °C, T_C = 40 °C',
      'Mixture (A+B)': 'T_AB = 15 °C',
      'Mixture (B+C)': 'T_BC = 30 °C',
    },
    required: 'Mixture temperature T_AC (°C)',
    formula: 'm c_1 (T_1 - T_f) = m c_2 (T_f - T_2)',
    steps: [
      'From A and B mixture: $c_B (25 - 15) = c_A (15 - 10) \\implies 10 c_B = 5 c_A \\implies c_A = 2 c_B$',
      'From B and C mixture: $c_C (40 - 30) = c_B (30 - 25) \\implies 10 c_C = 5 c_B \\implies c_B = 2 c_C$',
      'Express c_A in terms of c_C: $c_A = 2(2 c_C) = 4 c_C$',
      'For A and C mixture with equilibrium temperature T:',
      'Heat lost by C = Heat gained by A: $c_C (40 - T) = c_A (T - 10)$',
      'Substitute $c_A = 4 c_C$: $c_C (40 - T) = 4 c_C (T - 10)$',
      '$40 - T = 4 T - 40 \\implies 5 T = 80 \\implies T = 16^\\circ\\text{C}$',
    ],
    result: 'T_AC = 16 °C',
    explanation: 'The resulting equilibrium temperature of the mixture of liquids A and C is 16 °C.',
  },
  {
    id: 'ex-11-3',
    title: 'Newton’s Law of Cooling Multi-Interval Temperature Prediction',
    problem: 'A body cools from 100 °C to 60 °C in 5 minutes in a room at 20 °C. Calculate its temperature after an additional 5 minutes (at t = 10 minutes total).',
    given: {
      'T_initial': '100 °C',
      'T at 5 min': '60 °C',
      'Room temp (T_0)': '20 °C',
      't_1': '5 min',
    },
    required: 'Temperature T_2 after 10 min total',
    formula: '\\frac{T_1 - T_2}{t} = K \\left( \\frac{T_1 + T_2}{2} - T_0 \\right)',
    steps: [
      'For first 5 minutes: $\\frac{100 - 60}{5} = K \\left( \\frac{100 + 60}{2} - 20 \\right)$',
      '$\\frac{40}{5} = K (80 - 20) \\implies 8 = 60 K \\implies K = \\frac{8}{60} = \\frac{2}{15} \\text{ min}^{-1}$',
      'For second 5 minutes (cooling from 60 °C to T_2):',
      '$\\frac{60 - T_2}{5} = \\frac{2}{15} \\left( \\frac{60 + T_2}{2} - 20 \\right)$',
      'Multiply by 15: $3(60 - T_2) = 2 \\left( 10 + \\frac{T_2}{2} \\right) = 20 + T_2$',
      '$180 - 3 T_2 = 20 + T_2 \\implies 4 T_2 = 160 \\implies T_2 = 40^\\circ\\text{C}$',
    ],
    result: 'T = 40 °C (and 30 °C at 15 minutes)',
    explanation: 'The body cools to 40 °C after 10 minutes, and to 30 °C after 15 minutes as cooling slows down.',
  },
  {
    id: 'ex-11-4',
    title: 'Equilibrium Mixture of Steam and Ice',
    problem: 'What is the resulting temperature when 1.0 g of steam at 100 °C is mixed with 5.0 g of ice at 0 °C in an insulated vessel? (Given $L_f = 3.36 \\times 10^5 \\text{ J/kg}$, $L_v = 2.26 \\times 10^6 \\text{ J/kg}$, $c = 4200 \\text{ J/(kg·K)}$)',
    given: {
      'Steam': 'm_s = 1.0 g = 0.001 kg at 100 °C',
      'Ice': 'm_i = 5.0 g = 0.005 kg at 0 °C',
    },
    required: 'Final equilibrium state and temperature T (°C)',
    formula: '\\text{Heat Lost by Steam} = \\text{Heat Gained by Ice}',
    steps: [
      'Heat required to melt all 5 g of ice: $Q_{\\text{melt}} = m_i L_f = 0.005 \\times (3.36 \\times 10^5) = 1680 \\text{ J}$',
      'Heat released if 1 g of steam condenses completely to water at 100 °C: $Q_{\\text{cond}} = m_s L_v = 0.001 \\times (2.26 \\times 10^6) = 2260 \\text{ J}$',
      'Since $2260 \\text{ J} > 1680 \\text{ J}$, all ice melts completely and steam condenses completely into water!',
      'Let common final temperature be T (°C):',
      'Heat lost by condensed steam cooling to T: $Q_s = 2260 + 0.001 \\times 4200 \\times (100 - T) = 2260 + 4.2(100 - T) = 2680 - 4.2 T$',
      'Heat gained by ice melting and warming to T: $Q_i = 1680 + 0.005 \\times 4200 \\times (T - 0) = 1680 + 21 T$',
      'Equating heat exchange: $2680 - 4.2 T = 1680 + 21 T \\implies 25.2 T = 1000$',
      '$T = \\frac{1000}{25.2} = 39.68^\\circ\\text{C} \\approx 40^\\circ\\text{C}$',
    ],
    result: 'Final State: 6.0 g of liquid water at 40 °C',
    explanation: 'All ice melts and all steam condenses, leaving a homogeneous mixture of 6 g of liquid water at 40 °C.',
  },
  {
    id: 'ex-11-5',
    title: 'Temperature Rise of a Lead Bullet Striking a Target',
    problem: 'A lead bullet strikes an armor target with a velocity of $500 \\text{ m}\\cdot\\text{s}^{-1}$. Assuming that 40% of the mechanical kinetic energy produced is absorbed as heat within the bullet, calculate the temperature rise of the bullet. (Given $c_{\\text{lead}} = 126 \\text{ J}\\cdot\\text{kg}^{-1}\\cdot\\text{K}^{-1}$)',
    given: {
      'Velocity ($v$)': '500 m/s',
      'Efficiency factor ($\\eta$)': '40% = 0.40',
      'Specific heat of lead ($c$)': '126 J/(kg·K)',
    },
    required: 'Temperature rise ΔT (°C)',
    formula: '\\eta \\times \\left( \\frac{1}{2} m v^2 \\right) = m c \\Delta T \\implies \\Delta T = \\frac{\\eta v^2}{2 c}',
    steps: [
      'Equate absorbed kinetic energy to heat gained: $0.40 \\times \\left( \\frac{1}{2} m v^2 \\right) = m c \\Delta T$',
      'Cancel mass m: $\\Delta T = \\frac{0.40 \\times v^2}{2 c} = \\frac{0.20 \\times (500)^2}{126}$',
      '$\\Delta T = \\frac{0.20 \\times 250000}{126} = \\frac{50000}{126} = 396.825^\\circ\\text{C} \\approx 396.8^\\circ\\text{C}$',
    ],
    result: 'ΔT = 396.8 °C',
    explanation: 'The lead bullet heats up by 396.8 °C upon impact, exceeding lead’s melting point (327 °C) and causing local melting.',
  },
  {
    id: 'ex-11-6',
    title: 'Heat Capacity of an Electric Kettle',
    problem: 'A 1 kW immersion heater heats 1.0 liter of water in an electric kettle for 5.0 minutes. If the water temperature rises by 60 °C, calculate the heat capacity of the kettle. (Given $c_{\\text{water}} = 4200 \\text{ J}\\cdot\\text{kg}^{-1}\\cdot\\text{K}^{-1}$)',
    given: {
      'Power ($P$)': '1 kW = 1000 W',
      'Time ($t$)': '5 min = 300 s',
      'Mass of water ($m_w$)': '1.0 L = 1.0 kg',
      'Temperature rise ($\\Delta T$)': '60 °C',
    },
    required: 'Heat capacity of kettle C_k (J/K)',
    formula: 'P \\times t = (m_w c_w + C_k) \\Delta T',
    steps: [
      'Total electrical energy supplied: $E = P \\times t = 1000 \\times 300 = 300,000 \\text{ J}$',
      'Heat absorbed by water: $Q_w = m_w c_w \\Delta T = 1.0 \\times 4200 \\times 60 = 252,000 \\text{ J}$',
      'Heat absorbed by kettle: $Q_k = E - Q_w = 300,000 - 252,000 = 48,000 \\text{ J}$',
      'Heat capacity of kettle: $C_k = \\frac{Q_k}{\\Delta T} = \\frac{48000}{60} = 800 \\text{ J}\\cdot\\text{K}^{-1} = 0.8 \\times 10^3 \\text{ J}\\cdot\\text{K}^{-1}$',
    ],
    result: 'C_k = 800 J/K (0.8 × 10³ J/K)',
    explanation: 'The kettle has a thermal capacity of 800 J/K, absorbing 48 kJ of the supplied 300 kJ.',
  },
  {
    id: 'ex-11-7',
    title: 'Cooling of Water Droplets in a Falling Waterfall',
    problem: 'Water falls from a height of 84 m. If half of its gravitational potential energy is converted into thermal energy retained in the water, calculate the temperature increase of the water on striking the bottom. (Take $g = 9.8 \\text{ m}\\cdot\\text{s}^{-2}$ or $10 \\text{ m}\\cdot\\text{s}^{-2}$)',
    given: {
      'Height ($h$)': '84 m',
      'Fraction converted': '50% = 0.50',
      'Specific heat of water': '4200 J/(kg·K)',
      'g': '10 m/s²',
    },
    required: 'Temperature increase ΔT (°C)',
    formula: '0.50 \\times m g h = m c \\Delta T \\implies \\Delta T = \\frac{0.50 g h}{c}',
    steps: [
      'Substitute values: $\\Delta T = \\frac{0.50 \\times 10 \\times 84}{4200}$',
      '$\\Delta T = \\frac{420}{4200} = 0.10^\\circ\\text{C}$',
    ],
    result: 'ΔT = 0.10 °C',
    explanation: 'The temperature of the water rises by 0.10 °C upon striking the pool below.',
  },
];

export const PHYSICS_CHAPTER11_MCQS: PhysicsMcq[] = [
  {
    id: 'mcq-11-1',
    questionNumber: 1,
    question: 'Which of the following is correct about a substance having a low specific heat capacity?',
    choices: [
      'Gets heated quickly and stores heat for a long time',
      'Gets heated slowly and stores heat for a short time',
      'Gets heated quickly and stores heat for a short time',
      'Gets heated slowly and stores heat for a long time',
    ],
    correctIndex: 2,
    explanation: 'A substance with low specific heat capacity requires very little heat to raise its temperature (heats quickly) and holds comparatively little thermal energy at that temperature (cools down rapidly).',
    ruleCitation: 'CDC Textbook p. 248 & 267, Exercise MCQ 1',
  },
  {
    id: 'mcq-11-2',
    questionNumber: 2,
    question: 'What is the value of the specific heat capacity of water during boiling?',
    choices: [
      '0',
      '0.5',
      '1',
      'Infinite',
    ],
    correctIndex: 3,
    explanation: 'Specific heat capacity is defined as c = Q / (m ΔT). During boiling, heat is absorbed while temperature remains strictly constant (ΔT = 0). Dividing by zero gives c = Q / 0 = infinite.',
    ruleCitation: 'CDC Textbook p. 267, Exercise MCQ 2',
  },
  {
    id: 'mcq-11-3',
    questionNumber: 3,
    question: 'What must be the difference in temperature between a body and its surroundings for Newton’s law of cooling to be valid?',
    choices: [
      'Small',
      'Large',
      'Very large',
      'Any value',
    ],
    correctIndex: 0,
    explanation: 'Newton’s law of cooling is a first-order linear approximation derived from Stefan’s radiation law and is strictly valid only when the excess temperature (T - T_0) is small (typically ≤ 30 °C).',
    ruleCitation: 'CDC Textbook p. 251 & 267, Exercise MCQ 3',
  },
  {
    id: 'mcq-11-4',
    questionNumber: 4,
    question: 'Which of the following produces the most severe burn on human skin?',
    choices: [
      'Boiling water',
      'Steam at 100 °C',
      'Hot air',
      'Normal water',
    ],
    correctIndex: 1,
    explanation: 'Steam at 100 °C carries 2.26 × 10⁶ J/kg of latent heat of vaporization in addition to sensible heat. When steam condenses on the skin, it releases this enormous latent heat at once, producing deep burns.',
    ruleCitation: 'CDC Textbook p. 258 & 267, Exercise MCQ 4',
  },
  {
    id: 'mcq-11-5',
    questionNumber: 5,
    question: 'A 10 kg iron bar (specific heat 462 J/(kg·K)) at 80 °C is placed on a large block of ice at 0 °C (latent heat of fusion = 3.36 × 10⁵ J/kg). How much ice melts?',
    choices: [
      '1.1 kg',
      '10 kg',
      '16 kg',
      '60 kg',
    ],
    correctIndex: 0,
    explanation: 'Heat released by iron cooling to 0 °C: Q = m c ΔT = 10 × 462 × 80 = 369,600 J. Mass of ice melted: m_ice = Q / L_f = 369600 / (3.36 × 10⁵) = 1.1 kg.',
    ruleCitation: 'CDC Textbook p. 267, Exercise MCQ 5',
  },
  {
    id: 'mcq-11-6',
    questionNumber: 6,
    question: 'Three liquids A, B, and C are at 10 °C, 25 °C, and 40 °C. When equal masses of A and B are mixed, the final temperature is 15 °C. When B and C are mixed, the final temperature is 30 °C. What is the final temperature when equal masses of A and C are mixed?',
    choices: [
      '16 °C',
      '12 °C',
      '8 °C',
      '4 °C',
    ],
    correctIndex: 0,
    explanation: 'From mixture AB: c_A = 2 c_B. From mixture BC: c_B = 2 c_C. Hence c_A = 4 c_C. For AC mixture: c_C (40 - T) = 4 c_C (T - 10) ⇒ 40 - T = 4T - 40 ⇒ 5T = 80 ⇒ T = 16 °C.',
    ruleCitation: 'CDC Textbook p. 267, Exercise MCQ 6',
  },
  {
    id: 'mcq-11-7',
    questionNumber: 7,
    question: 'Two liquids of the same volume have densities in the ratio 1:3 and specific heats in the ratio 3:1. What will be the ratio of their thermal heat capacities?',
    choices: [
      '1 : 1',
      '1 : 3',
      '1 : 9',
      '9 : 1',
    ],
    correctIndex: 0,
    explanation: 'Mass is m = V ρ. Thermal capacity is C = m c = (V ρ) c = V (ρ c). Ratio: C₁ / C₂ = (ρ₁ c₁) / (ρ₂ c₂) = (1 × 3) / (3 × 1) = 3 / 3 = 1 : 1.',
    ruleCitation: 'CDC Textbook p. 267, Exercise MCQ 7',
  },
  {
    id: 'mcq-11-8',
    questionNumber: 8,
    question: 'Which statement is correct regarding the melting point of ice under pressure?',
    choices: [
      'Decreases with a decrease in pressure',
      'Increases with an increase in pressure',
      'Is independent of pressure',
      'Decreases with an increase in pressure',
    ],
    correctIndex: 3,
    explanation: 'Water expands on freezing (ice is less dense than water). By Le Chatelier’s principle, increasing pressure favors the more compact liquid phase, thereby lowering the melting point of ice.',
    ruleCitation: 'CDC Textbook p. 265 & 267, Exercise MCQ 8',
  },
  {
    id: 'mcq-11-9',
    questionNumber: 9,
    question: 'The latent heat of fusion of ice is 3.36 × 10⁵ J/kg and specific heat of ice is 2100 J/(kg·K). What is the total heat required to change 1 kg of ice from -10 °C to water at 50 °C?',
    choices: [
      '5.04 × 10⁵ J',
      '5.67 × 10⁵ J',
      '6.51 × 10⁵ J',
      '7.56 × 10⁵ J',
    ],
    correctIndex: 1,
    explanation: 'Q = m c_ice (10) + m L_f + m c_water (50) = 1(2100)(10) + 1(3.36 × 10⁵) + 1(4200)(50) = 21,000 + 336,000 + 210,000 = 567,000 J = 5.67 × 10⁵ J.',
    ruleCitation: 'CDC Textbook p. 267, Exercise MCQ 9',
  },
  {
    id: 'mcq-11-10',
    questionNumber: 10,
    question: 'When two blocks of ice are pressed together, they join to form a single solid block. What is the physical mechanism?',
    choices: [
      'Due to heat production',
      'Due to an increase in specific heat capacity',
      'Due to a decrease in melting point under pressure followed by refreezing',
      'Due to an increase in melting point of ice',
    ],
    correctIndex: 2,
    explanation: 'This is the phenomenon of regelation: the applied pressure lowers the melting point of ice, causing interface ice to melt. When pressure is released, the melting point returns to 0 °C and the water refreezes, fusing the blocks.',
    ruleCitation: 'CDC Textbook p. 265 & 267, Exercise MCQ 10',
  },
  {
    id: 'mcq-11-11',
    questionNumber: 11,
    question: 'Two substances have specific heat capacities s₁ J/(kg·K) and s₂ J/(kg·°F). Which of the following relations is valid?',
    choices: [
      's₁ = s₂',
      's₁ < s₂',
      's₁ ≤ s₂',
      's₁ > s₂',
    ],
    correctIndex: 3,
    explanation: 'Since 1 K = (9/5) °F, a temperature change of 1 K is 1.8 times larger than 1 °F. Therefore, raising 1 kg by 1 K requires 1.8 times more heat than raising it by 1 °F: s₁ = 1.8 s₂ ⇒ s₁ > s₂.',
    ruleCitation: 'CDC Textbook p. 267, Exercise MCQ 11',
  },
  {
    id: 'mcq-11-12',
    questionNumber: 12,
    question: 'Water falls from a height of 84 m. Half of its kinetic energy converts into heat. What is the rise in temperature of the water? (g = 10 m/s², c = 4200 J/(kg·K))',
    choices: [
      '0.10 °C',
      '0.20 °C',
      '0.30 °C',
      '0.40 °C',
    ],
    correctIndex: 0,
    explanation: 'ΔT = (0.50 g h) / c = (0.50 × 10 × 84) / 4200 = 420 / 4200 = 0.10 °C.',
    ruleCitation: 'CDC Textbook p. 267, Exercise MCQ 12',
  },
  {
    id: 'mcq-11-13',
    questionNumber: 13,
    question: 'Two liquids at 20 °C and 40 °C are mixed in equal masses, giving an equilibrium temperature of 32 °C. What is the ratio of their specific heat capacities c₁ / c₂?',
    choices: [
      '3 / 1',
      '2 / 3',
      '5 / 2',
      '3 / 2',
    ],
    correctIndex: 1,
    explanation: 'Heat gained by cooler liquid = Heat lost by warmer liquid: m c₁ (32 - 20) = m c₂ (40 - 32) ⇒ 12 c₁ = 8 c₂ ⇒ c₁ / c₂ = 8 / 12 = 2 / 3.',
    ruleCitation: 'CDC Textbook p. 267, Exercise MCQ 13',
  },
  {
    id: 'mcq-11-14',
    questionNumber: 14,
    question: '10 g of ice at -20 °C is dropped into a calorimeter containing 10 g of water at 10 °C. The specific heat of water is twice that of ice. What are the contents at equilibrium?',
    choices: [
      '10 g of ice and 10 g of water',
      '20 g of water',
      '5 g of ice and 15 g of water',
      '20 g of ice',
    ],
    correctIndex: 0,
    explanation: 'Heat released by water cooling from 10 °C to 0 °C: Q_water = 10 × c_w × 10 = 100 c_w. Heat absorbed by ice warming from -20 °C to 0 °C: Q_ice = 10 × (c_w/2) × 20 = 100 c_w. The heat gained exactly equals the heat lost at 0 °C with zero heat remaining for melting! Thus all 10 g of ice and 10 g of water remain at 0 °C.',
    ruleCitation: 'CDC Textbook p. 267, Exercise MCQ 14',
  },
  {
    id: 'mcq-11-15',
    questionNumber: 15,
    question: 'A 1 kW immersion heater heats 1 L of water in a kettle for 5 minutes. If temperature rises by 60 °C, what is the heat capacity of the kettle?',
    choices: [
      '400 J/K',
      '600 J/K',
      '800 J/K',
      '1000 J/K',
    ],
    correctIndex: 2,
    explanation: 'Total heat E = 1000 W × 300 s = 300,000 J. Water heat = 1 × 4200 × 60 = 252,000 J. Kettle heat = 300,000 - 252,000 = 48,000 J. Heat capacity = 48,000 / 60 = 800 J/K.',
    ruleCitation: 'CDC Textbook p. 267, Exercise MCQ 15',
  },
];

export const PHYSICS_CHAPTER11_EXERCISES_WRITTEN: PhysicsWrittenQuestion[] = [
  {
    id: 'wq-11-16',
    questionNumber: 16,
    category: 'structured',
    title: 'Water Specific Heat Meaning, Sand Bath Peanuts, and Flu Fever Heat',
    prompt: 'Conceptual understanding of specific heat capacity, culinary sand baths, and metabolic thermal energy during high fever.',
    subparts: [
      {
        label: '(a)',
        prompt: 'What do you mean by the statement: “The specific heat capacity of water is 4200 J·kg⁻¹·K⁻¹”?',
        answer: 'This statement means that exactly 4200 Joules of heat energy must be supplied to raise the temperature of 1 kilogram of pure liquid water by 1 Kelvin (or 1 °C), or conversely, 4200 Joules of heat is released when 1 kilogram of water cools by 1 Kelvin.',
      },
      {
        label: '(b)',
        prompt: 'Why do we fry raw peanuts in a sand bath?',
        answer: 'Sand has a very low specific heat capacity (approximately 800 J·kg⁻¹·K⁻¹), so it heats up very quickly to high roasting temperatures. Additionally, the small sand grains flow around each peanut, ensuring uniform heat conduction from all directions and preventing localized scorching.',
      },
      {
        label: '(c)',
        prompt: 'When an 80 kg man suffers from the flu, he has a fever of 39.0 °C instead of his normal 37.0 °C. Assuming the human body is mostly water, how much heat is required to raise his temperature by this amount? (Given $c = 4200 \\text{ J}\\cdot\\text{kg}^{-1}\\cdot\\text{K}^{-1}$)',
        steps: [
          'Given: $m = 80 \\text{ kg}$, $c = 4200 \\text{ J}\\cdot\\text{kg}^{-1}\\cdot\\text{K}^{-1}$, $\\Delta T = 39.0 - 37.0 = 2.0^\\circ\\text{C}$',
          'Calculate heat: $Q = m c \\Delta T = 80 \\times 4200 \\times 2.0$',
          '$Q = 160 \\times 4200 = 672,000 \\text{ J} = 6.72 \\times 10^5 \\text{ J} \\approx 6.7 \\times 10^5 \\text{ J}$',
        ],
        result: 'Q = 6.7 × 10⁵ J (672 kJ)',
        answer: 'The body absorbs approximately 6.7 × 10⁵ Joules of metabolic heat to sustain the 2 °C fever.',
      },
    ],
  },
  {
    id: 'wq-11-17',
    questionNumber: 17,
    category: 'structured',
    title: 'Newton’s Law of Cooling and Body Temperature at 15 Minutes',
    prompt: 'Statement of Newton’s law of cooling and numerical multi-step cooling calculation.',
    subparts: [
      {
        label: '(a)',
        prompt: 'State and explain Newton’s law of cooling.',
        answer: 'Newton’s law of cooling states that the rate of heat loss of a body is directly proportional to the difference in temperature between the body and its surroundings, provided the temperature difference is small and heat loss occurs primarily through natural convection and radiation:\n$$-\\frac{d T}{d t} = K (T - T_0)$$',
      },
      {
        label: '(b)',
        prompt: 'A body initially at 100 °C cools to 60 °C in 5 minutes, and to 40 °C in 10 minutes. What will be the temperature of the body at the end of 15 minutes?',
        steps: [
          'Let surroundings temperature be $T_0$ and cooling constant be $K$.',
          'Interval 1 (0 to 5 min): $\\frac{100 - 60}{5} = K \\left(\\frac{100 + 60}{2} - T_0\\right) \\implies 8 = K (80 - T_0)$',
          'Interval 2 (5 to 10 min): $\\frac{60 - 40}{5} = K \\left(\\frac{60 + 40}{2} - T_0\\right) \\implies 4 = K (50 - T_0)$',
          'Dividing equations: $\\frac{8}{4} = \\frac{80 - T_0}{50 - T_0} \\implies 2(50 - T_0) = 80 - T_0$',
          '$100 - 2 T_0 = 80 - T_0 \\implies T_0 = 20^\\circ\\text{C}$',
          'Cooling constant: $K = \\frac{8}{80 - 20} = \\frac{8}{60} = \\frac{2}{15} \\text{ min}^{-1}$',
          'Interval 3 (10 to 15 min, cooling from 40 °C to T₃):',
          '$\\frac{40 - T_3}{5} = \\frac{2}{15} \\left( \\frac{40 + T_3}{2} - 20 \\right)$',
          'Multiply by 15: $3(40 - T_3) = 2 \\left( \\frac{T_3}{2} \\right) = T_3$',
          '$120 - 3 T_3 = T_3 \\implies 4 T_3 = 120 \\implies T_3 = 30^\\circ\\text{C}$',
        ],
        result: 'T₃ = 30 °C',
        answer: 'At the end of 15 minutes, the temperature of the body will be exactly 30 °C.',
      },
    ],
  },
  {
    id: 'wq-11-18',
    questionNumber: 18,
    category: 'structured',
    title: 'Complete Water Heating Curve from -30 °C to 120 °C Analysis',
    prompt: 'Exhaustive analysis of the temperature versus energy added graph for 1.00 g of ice.',
    subparts: [
      {
        label: '(a)',
        prompt: 'What do portions B and D represent?',
        answer: '- **Portion B**: Isothermal phase change of melting (fusion) where solid ice at 0 °C converts into liquid water at 0 °C.\n- **Portion D**: Isothermal phase change of boiling (vaporization) where liquid water at 100 °C converts into steam at 100 °C.',
      },
      {
        label: '(b)',
        prompt: 'Are the slopes of portions A, C, and E equal or different, and why?',
        answer: 'The slopes are **different**. On a $T$ vs $Q$ plot, slope $= \\frac{d T}{d Q} = \\frac{1}{m c}$. Because ice ($c \\approx 2100 \\text{ J/(kg·K)}$), liquid water ($c = 4200 \\text{ J/(kg·K)}$), and steam ($c \\approx 2000 \\text{ J/(kg·K)}$) have different specific heats, water has the lowest slope (requires twice as much heat per degree), while steam has the steepest slope.',
      },
      {
        label: '(c)',
        prompt: 'Why is the length of portion D significantly greater than that of portion B?',
        answer: 'Portion D represents the heat of vaporization ($L_v = 2.26 \\times 10^6 \\text{ J/kg}$), which is nearly seven times larger than the heat of fusion ($L_f = 3.36 \\times 10^5 \\text{ J/kg}$). Complete separation of liquid molecules into gaseous steam requires far more energy than merely breaking the rigid crystalline ice lattice into liquid water.',
      },
      {
        label: '(d)',
        prompt: 'What are the temperatures corresponding to portions B and D called?',
        answer: '- Portion B corresponds to the **Melting Point** (Ice Point, 0 °C or 273.15 K).\n- Portion D corresponds to the **Boiling Point** (Steam Point, 100 °C or 373.15 K).',
      },
      {
        label: '(e)',
        prompt: 'From the given thermodynamic values, state the specific latent heat of fusion of ice and vaporization of water.',
        answer: '- Specific Latent Heat of Fusion of Ice: $L_f = 3.36 \\times 10^5 \\text{ J}\\cdot\\text{kg}^{-1}$ (or $336 \\text{ J/g}$).\n- Specific Latent Heat of Vaporization of Water: $L_v = 2.26 \\times 10^6 \\text{ J}\\cdot\\text{kg}^{-1}$ (or $2260 \\text{ J/g}$).',
      },
    ],
  },
  {
    id: 'wq-11-19',
    questionNumber: 19,
    category: 'structured',
    title: 'Heat Addition vs Temperature Rise and Hammer Striking Nail',
    prompt: 'Conceptual necessity of temperature rise during heating and mechanical impact energy conversion.',
    subparts: [
      {
        label: '(a)',
        prompt: 'To raise the temperature of an object, do you need to add heat to it? If you add heat to an object, do you need to raise its temperature? Explain.',
        answer: '- **No** to the first part: Work can raise an object’s temperature without adding heat (e.g., adiabatic compression or vigorous friction).\n- **No** to the second part: Adding heat during a phase transition (such as melting ice or boiling water) increases molecular potential energy without changing temperature.',
      },
      {
        label: '(b)',
        prompt: 'A 1.80 kg hammer strikes an 8.00 g aluminum nail ten times with a speed of 7.80 m/s. If 60% of the kinetic energy delivered is transformed into heat retained in the nail, calculate the temperature increase of the nail. (Given $c_{\\text{Al}} = 910 \\text{ J}\\cdot\\text{kg}^{-1}\\cdot\\text{K}^{-1}$)',
        steps: [
          'Kinetic energy per blow: $E_k = \\frac{1}{2} m_h v^2 = \\frac{1}{2} (1.80) (7.80)^2 = 0.90 \\times 60.84 = 54.756 \\text{ J}$',
          'Total kinetic energy for 10 blows: $E_{\\text{total}} = 10 \\times 54.756 = 547.56 \\text{ J}$',
          'Heat absorbed by nail: $Q = 0.60 \\times 547.56 = 328.536 \\text{ J}$',
          'Temperature increase: $\\Delta T = \\frac{Q}{m_{\\text{nail}} c_{\\text{Al}}} = \\frac{328.536}{(0.00800 \\text{ kg}) \\times 910} = \\frac{328.536}{7.28} = 45.128^\\circ\\text{C} \\approx 45.1^\\circ\\text{C}$',
        ],
        result: 'ΔT = 45.1 °C',
        answer: 'The aluminum nail heats up by 45.1 °C after ten hammer strikes.',
      },
    ],
  },
  {
    id: 'wq-11-20',
    questionNumber: 20,
    category: 'structured',
    title: 'Reduced Pressure Boiling and Steam-Ice Calorimetry',
    prompt: 'Thermodynamics of evaporative boiling under partial vacuum and steam-ice thermal mixture.',
    subparts: [
      {
        label: '(a)',
        prompt: 'When air pressure in an enclosure containing water at room temperature is slowly reduced, the water begins to boil, but its temperature drops slightly. Why?',
        answer: 'Boiling occurs as soon as the external pressure falls below the saturated vapor pressure of water at room temperature. Because no external heat is supplied, the escaping vapor molecules draw the necessary latent heat of vaporization directly from the internal thermal energy of the liquid itself, causing its temperature to drop.',
      },
      {
        label: '(b)',
        prompt: 'What is the resulting temperature of the mixture of 1.0 g of steam at 100 °C and 5.0 g of ice at 0 °C?',
        steps: [
          'Heat needed to melt 5 g ice: $5 \\times 336 = 1680 \\text{ J}$',
          'Heat released by 1 g steam condensing: $1 \\times 2260 = 2260 \\text{ J}$',
          'Excess heat melts all ice and warms the 6 g total water to temperature T:',
          '$2260 + 1 \\times 4.2(100 - T) = 1680 + 5 \\times 4.2(T - 0)$',
          '$2260 + 420 - 4.2 T = 1680 + 21 T \\implies 25.2 T = 1000 \\implies T = 39.7^\\circ\\text{C} \\approx 40^\\circ\\text{C}$',
        ],
        result: 'Final State: 6 g water at 40 °C',
        answer: 'The resulting mixture is 6 grams of liquid water at approximately 40 °C.',
      },
    ],
  },
  {
    id: 'wq-11-21',
    questionNumber: 21,
    category: 'structured',
    title: 'Latent Heat Significance, Ice Calorimetry Experiment, and Pressure-Melting Relation',
    prompt: 'Exhaustive examination of latent heat, experimental design for L_f of ice, and Clausius-Clapeyron pressure-melting dynamics.',
    subparts: [
      {
        label: '(a)',
        prompt: 'Explain the significance of latent heat in phase transitions and how it influences temperature.',
        answer: 'Latent heat represents the energy required to break or form intermolecular bonds during a phase change. Because all absorbed energy alters molecular potential energy rather than kinetic energy, temperature remains strictly stationary until the entire mass changes state.',
      },
      {
        label: '(b)',
        prompt: 'Design an experiment to calculate the energy required to convert 1 kg of ice from solid to liquid state. Outline steps, equipment, and variables.',
        answer: 'Use the **Method of Mixtures in a Copper Calorimeter**:\n1. Equipment: Calibrated copper calorimeter, thermometer, dry ice pieces, water, electronic balance.\n2. Procedure: Weigh calorimeter and water. Add dry blotted ice pieces at 0 °C. Stir until melted and record lowest equilibrium temperature.\n3. Equation: $L_f = \\frac{(m_w c_w + m_c c_c)(T_1 - T_2) - m_i c_w T_2}{m_i}$.',
      },
      {
        label: '(c)',
        prompt: 'Discuss the relationship between pressure and the melting point of substances.',
        answer: 'For substances like ice that contract on melting, increasing pressure lowers the melting point (regelation). For substances like paraffin wax that expand on melting, increasing pressure raises the melting point.',
      },
    ],
  },
  {
    id: 'wq-11-22',
    questionNumber: 22,
    category: 'numerical',
    title: 'Kettle Heat Capacity with 1 kW Heater',
    prompt: 'A 1 kW immersion heater can heat one liter of water in a kettle for 5 minutes. If the temperature rises by 60 °C, calculate the heat capacity of the kettle in J·K⁻¹.',
    given: {
      'Power ($P$)': '1 kW = 1000 W',
      'Time ($t$)': '5 min = 300 s',
      'Water volume': '1 L = 1 kg',
      'Temperature rise': 'ΔT = 60 °C',
      'c_water': '4200 J/(kg·K)',
    },
    required: 'Heat capacity of kettle C_k (J/K)',
    formula: 'P t = (m_w c_w + C_k) \\Delta T \\implies C_k = \\frac{P t - m_w c_w \\Delta T}{\\Delta T}',
    steps: [
      'Total electrical energy supplied: $P t = 1000 \\times 300 = 300,000 \\text{ J}$',
      'Heat absorbed by water: $Q_w = 1.0 \\times 4200 \\times 60 = 252,000 \\text{ J}$',
      'Heat absorbed by kettle: $Q_k = 300,000 - 252,000 = 48,000 \\text{ J}$',
      'Kettle heat capacity: $C_k = \\frac{48,000}{60} = 800 \\text{ J}\\cdot\\text{K}^{-1} = 0.8 \\times 10^3 \\text{ J}\\cdot\\text{K}^{-1}$',
    ],
    result: 'C_k = 800 J/K (0.8 × 10³ J/K)',
    explanation: 'The heat capacity of the kettle is 800 J/K.',
  },
  {
    id: 'wq-11-23',
    questionNumber: 23,
    category: 'numerical',
    title: 'Temperature Rise of 500 m/s Lead Bullet',
    prompt: 'A lead bullet strikes a target with a velocity of 500 m/s. Calculate the rise in temperature of the bullet assuming that 40% of the heat produced is used in heating the bullet. (Specific heat of lead = 126 J/(kg·K)).',
    given: {
      'Velocity ($v$)': '500 m/s',
      'Efficiency': '40% = 0.40',
      'Specific heat of lead ($c$)': '126 J/(kg·K)',
    },
    required: 'Temperature rise ΔT (°C)',
    formula: '\\Delta T = \\frac{0.40 v^2}{2 c}',
    steps: [
      'Substitute values: $\\Delta T = \\frac{0.40 \\times (500)^2}{2 \\times 126} = \\frac{0.40 \\times 250000}{252}$',
      '$\\Delta T = \\frac{100000}{252} = 396.825^\\circ\\text{C} \\approx 396.8^\\circ\\text{C}$',
    ],
    result: 'ΔT = 396.8 °C',
    explanation: 'The impact raises the bullet’s temperature by 396.8 °C.',
  },
  {
    id: 'wq-11-24',
    questionNumber: 24,
    category: 'numerical',
    title: 'Rate of Temperature Rise of Silicon Microchip Element',
    prompt: 'You are designing an electronic circuit element made of 23 mg of silicon. The electric current through it adds energy at the rate of $7.4 \\times 10^{-3} \\text{ J}\\cdot\\text{s}^{-1}$. If your design doesn’t allow any heat transfer out, at what rate does its temperature increase? (Specific heat of silicon is $705 \\text{ J}\\cdot\\text{kg}^{-1}\\cdot\\text{K}^{-1}$)',
    given: {
      'Mass ($m$)': '23 mg = 2.3 × 10⁻⁵ kg',
      'Power rate ($dQ/dt$)': '7.4 × 10⁻³ J/s (W)',
      'Specific heat ($c$)': '705 J/(kg·K)',
    },
    required: 'Rate of temperature rise dT/dt (K/s)',
    formula: '\\frac{d Q}{d t} = m c \\frac{d T}{d t} \\implies \\frac{d T}{d t} = \\frac{d Q / d t}{m c}',
    steps: [
      'Substitute values: $\\frac{d T}{d t} = \\frac{7.4 \\times 10^{-3}}{(2.3 \\times 10^{-5}) \\times 705}$',
      'Denominator: $2.3 \\times 10^{-5} \\times 705 = 1.6215 \\times 10^{-2}$',
      'Rate: $\\frac{d T}{d t} = \\frac{7.4 \\times 10^{-3}}{1.6215 \\times 10^{-2}} = 0.45636 \\text{ K}\\cdot\\text{s}^{-1} \\approx 0.46 \\text{ K}\\cdot\\text{s}^{-1}$',
    ],
    result: 'dT/dt = 0.46 K/s',
    explanation: 'The uncooled silicon chip heats up at a rate of 0.46 K per second.',
  },
  {
    id: 'wq-11-25',
    questionNumber: 25,
    category: 'numerical',
    title: 'Final Temperature of Hot Coffee in Field Aluminum Cup',
    prompt: 'A geologist working in the field drinks morning coffee out of an aluminum cup of mass 0.120 kg initially at 20.0 °C. She pours 0.300 kg of coffee initially at 70.0 °C into it. What is the final equilibrium temperature? (Specific heat of aluminum = 900 J/(kg·K), coffee specific heat = 4200 J/(kg·K)).',
    given: {
      'Cup': 'm_c = 0.120 kg, c_c = 900 J/(kg·K), T_c = 20.0 °C',
      'Coffee': 'm_w = 0.300 kg, c_w = 4200 J/(kg·K), T_w = 70.0 °C',
    },
    required: 'Final temperature T (°C)',
    formula: 'm_w c_w (T_w - T) = m_c c_c (T - T_c)',
    steps: [
      'Heat capacity of coffee: $0.300 \\times 4200 = 1260 \\text{ J/K}$',
      'Heat capacity of aluminum cup: $0.120 \\times 900 = 108 \\text{ J/K}$',
      'Energy balance: $1260(70.0 - T) = 108(T - 20.0)$',
      '$88200 - 1260 T = 108 T - 2160$',
      '$88200 + 2160 = 1368 T \\implies 90360 = 1368 T$',
      '$T = \\frac{90360}{1368} = 66.05^\\circ\\text{C} \\approx 66.0^\\circ\\text{C}$',
    ],
    result: 'Final Temperature = 66.0 °C',
    explanation: 'Thermal equilibrium is achieved at 66.0 °C.',
  },
];

export const PHYSICS_CHAPTER11_PROJECT_WORK: ProjectWorkItem[] = [
  {
    id: 'proj-11-1',
    title: 'Project 11.1: Experimental Verification of Newton’s Law of Cooling',
    objective: 'Plot the cooling curve of hot water over time and verify that the rate of cooling is directly proportional to excess temperature.',
    materials: [
      'Calorimeter vessel with insulating lid and stirrer',
      'Hot water bath at ~80 °C',
      'Precision thermometer (0.1 °C resolution)',
      'Digital stopwatch and room thermometer',
    ],
    procedure: [
      'Record the ambient room temperature T_0.',
      'Fill the calorimeter with hot water at ~80 °C and stir continuously.',
      'Record water temperature every 1 minute for 20 minutes.',
      'Plot temperature T vs time t (cooling curve).',
      'Plot rate of temperature drop dT/dt vs excess temperature (T - T_0).',
    ],
    dataCalculations: [
      'Slope of dT/dt vs (T - T_0) yields the cooling constant K.',
      'Verify that the plot forms a straight line through the origin for small temperature differences.',
    ],
    finalResult: 'Validates Newton’s law of cooling for excess temperatures up to 30 °C.',
    notes: 'Maintain steady ambient room draft without sudden air currents.',
  },
  {
    id: 'proj-11-2',
    title: 'Project 11.2: Measurement of Latent Heat of Fusion of Ice',
    objective: 'Determine the specific latent heat of fusion of ice using a copper calorimeter by the method of mixtures.',
    materials: [
      'Copper calorimeter with stirrer and insulating jacket',
      'Crushed ice, blotting paper, and sensitive digital balance',
      'Warm water at ~30 °C and thermometer',
    ],
    procedure: [
      'Measure mass of empty calorimeter m_c.',
      'Add warm water (~30 °C) and record total mass and initial temperature T_1.',
      'Thoroughly dry ice pieces with blotting paper and add to the calorimeter.',
      'Stir gently until all ice melts, recording minimum temperature T_2.',
      'Re-weigh the calorimeter to determine mass of added ice m_i.',
    ],
    dataCalculations: [
      'L_f = [(m_w c_w + m_c c_c)(T_1 - T_2) - m_i c_w T_2] / m_i.',
      'Compare experimental L_f with standard 3.36 × 10⁵ J/kg.',
    ],
    finalResult: 'Confirms energy conservation during solid-liquid phase transformation.',
    notes: 'Ice must be dry to prevent pre-melted water from corrupting mass measurements.',
  },
];

export const PHYSICS_CHAPTER11_REVISION_CONCEPTS: RevisionConcept[] = [
  {
    id: 'rev-11-1',
    title: 'Heat Equation & Thermal Capacity',
    tag: 'Fundamental Principles',
    summary: 'Sensible heat transfer depends on mass, specific heat, and temperature change.',
    bulletPoints: [
      'Heat equation: Q = m c ΔT.',
      'Heat capacity: C = m c (J/K).',
      'Water has high specific heat (4200 J/(kg·K)), functioning as an exceptional coolant and thermal buffer.',
    ],
    keyFormula: 'Q = m c \\Delta T, \\quad C = m c',
  },
  {
    id: 'rev-11-2',
    title: 'Newton’s Law of Cooling',
    tag: 'Empirical Law',
    summary: 'Rate of cooling is proportional to temperature excess over surroundings.',
    bulletPoints: [
      'Differential form: -dT/dt = K (T - T_0).',
      'Exponential cooling: T(t) = T_0 + (T_i - T_0) e^(-Kt).',
      'Valid only for small excess temperatures (≤ 30 °C).',
    ],
    keyFormula: '-\\frac{d T}{d t} = K (T - T_0), \\quad \\frac{T_1 - T_2}{t} = K \\left( \\frac{T_1 + T_2}{2} - T_0 \\right)',
  },
  {
    id: 'rev-11-3',
    title: 'Principle of Calorimetry',
    tag: 'Energy Conservation',
    summary: 'In an isolated thermal system, heat lost by hot bodies equals heat gained by cold bodies.',
    bulletPoints: [
      'Σ Q_lost = Σ Q_gained.',
      'Method of mixtures accounts for calorimeter and stirrer heat absorption.',
      'Equilibrium temperature lies strictly between highest and lowest initial temperatures.',
    ],
    keyFormula: 'm_h c_h (T_h - T_f) = (m_c c_c + m_{\\text{cal}} c_{\\text{cal}})(T_f - T_c)',
  },
  {
    id: 'rev-11-4',
    title: 'Latent Heat & Phase Transitions',
    tag: 'Phase Dynamics',
    summary: 'Isothermal heat absorption changes molecular potential energy without changing temperature.',
    bulletPoints: [
      'Latent heat formula: Q = m L.',
      'Latent heat of fusion of ice: L_f = 3.36 × 10⁵ J/kg.',
      'Latent heat of vaporization of water: L_v = 2.26 × 10⁶ J/kg.',
      'Steam produces more severe burns than boiling water due to high L_v.',
    ],
    keyFormula: 'Q = m L_f, \\quad Q = m L_v',
  },
  {
    id: 'rev-11-5',
    title: 'Phase Diagrams & Triple Point',
    tag: 'Thermodynamic States',
    summary: 'State boundaries on P-T plane and the unique triple point of water.',
    bulletPoints: [
      'Ice line has negative slope: pressure lowers melting point (regelation).',
      'Steam line terminates at critical point (374 °C, 218 atm).',
      'Triple point of water: T = 0.01 °C (273.16 K), P = 4.58 mm Hg (611.65 Pa).',
    ],
    keyFormula: 'T_{\\text{triple}} = 273.16 \\text{ K}, \\quad P_{\\text{triple}} = 611.65 \\text{ Pa}',
  },
];
