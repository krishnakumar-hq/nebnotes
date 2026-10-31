// Grade 11 Physics Chapter 12: Rate of Heat Flow Learning Content
// Master CDC Curriculum & 2024 First Edition Textbook Alignment (Curriculum Development Centre, Sanothimi)
// Comprehensive Source Inventory: Pages 270–288

export type PhysicsChapter12Module = 'notes' | 'numericals' | 'exercises' | 'important';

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

export const PHYSICS_CHAPTER12_METADATA = {
  chapterNumber: 12,
  chapterTitle: 'Rate of Heat Flow',
  curriculumArea: 'Heat and Thermodynamics',
  subjectId: 'g11-sci-physics',
  chapterId: 'g11-phy-c12',
  totalTheorySections: 12,
  totalWorkedExamples: 6,
  totalMcqs: 15,
  totalWrittenQuestions: 8,
  totalProjects: 1,
  totalRevisionConcepts: 5,
};

export const PHYSICS_CHAPTER12_NOTES: PhysicsSection[] = [
  {
    id: 'sec-12-1',
    sectionNumber: '12.1',
    title: 'Modes of Heat Transfer: Conduction, Convection, and Radiation',
    summary: 'Comparative overview of three fundamental mechanisms of thermal energy propagation.',
    learningOutcomes: [
      'Compare conduction, convection, and radiation based on physical medium requirements and transport mechanism.',
      'Identify everyday applications of each heat transfer mode.',
    ],
    content: `Heat energy transfers spontaneously from regions of higher temperature to lower temperature via three distinct mechanisms:
1. **Conduction**: Transfer of heat through matter without any net macroscopic displacement of constituent particles, predominant in solids.
2. **Convection**: Transfer of heat by the actual physical migration of heated fluid particles, requiring a material fluid medium and a gravitational field.
3. **Radiation**: Transfer of heat in the form of electromagnetic waves (infrared photons), requiring no material medium and propagating across vacuum at the speed of light ($c = 3 \\times 10^8 \\text{ m/s}$).`,
  },
  {
    id: 'sec-12-2',
    sectionNumber: '12.2',
    title: 'Thermal Conduction and Microscopic Mechanism',
    summary: 'Lattice vibrational waves (phonons) and free electron drift in metals.',
    learningOutcomes: [
      'Explain how thermal conduction occurs through lattice vibrations and free electrons.',
      'Understand why good electrical conductors are generally good thermal conductors (Wiedemann-Franz law).',
    ],
    content: `In non-metallic solids, heat is conducted primarily via coupled atomic lattice vibrations (quantized as **phonons**).
- In metallic solids (copper, silver, aluminum), conduction is overwhelmingly dominated by the rapid drift and collisions of **free conduction electrons**, which transport thermal energy thousands of times faster than lattice vibrations alone.
- This electron mechanism explains why metals that conduct electricity with low resistance (e.g., copper, silver) are simultaneously the best thermal conductors.`,
  },
  {
    id: 'sec-12-3',
    sectionNumber: '12.3',
    title: 'Temperature Gradient and Steady State',
    summary: 'Definition of temperature gradient dT/dx, variable state vs steady state, and lagging.',
    learningOutcomes: [
      'Define temperature gradient and state its SI unit ($^\\circ\\text{C}\\cdot\\text{m}^{-1}$ or $\\text{K}\\cdot\\text{m}^{-1}$).',
      'Distinguish between variable state and steady state conduction.',
    ],
    content: `**Temperature Gradient** is defined as the rate of fall of temperature with distance along the direction of heat flow:

$$\\text{Temperature Gradient} = -\\frac{\\Delta \\theta}{\\Delta x} = -\\frac{\\theta_1 - \\theta_2}{L}$$

- **Variable State**: Immediately after heating starts, each cross-section absorbs some heat to raise its own temperature, loses some through radiation from side walls, and conducts the remainder forward. The temperature gradient varies with time.
- **Steady State**: When each cross-section reaches a stationary temperature, no heat is absorbed to raise temperature. If the rod is perfectly insulated (**well-lagged**), all heat entering the hot face passes out the cold face, producing a strictly **constant linear temperature gradient**.`,
  },
  {
    id: 'sec-12-4',
    sectionNumber: '12.4',
    title: 'Coefficient of Thermal Conductivity',
    summary: 'Formulation of Fourier’s law of heat conduction Q = K A (θ_1 - θ_2) t / L and units.',
    learningOutcomes: [
      'State Fourier’s law of heat conduction and define thermal conductivity $K$.',
      'Derive the SI unit ($\\text{W}\\cdot\\text{m}^{-1}\\cdot\\text{K}^{-1}$) and dimensional formula $[M L T^{-3} K^{-1}]$.',
    ],
    content: `In steady state, the quantity of heat $Q$ conducted through a uniform slab of cross-sectional area $A$ and thickness $L$ in time $t$ with end faces maintained at temperatures $\\theta_1$ and $\\theta_2$ (where $\\theta_1 > \\theta_2$) is:

$$Q \\propto A, \\quad Q \\propto (\\theta_1 - \\theta_2), \\quad Q \\propto t, \\quad Q \\propto \\frac{1}{L}$$

$$Q = \\frac{K A (\\theta_1 - \\theta_2) t}{L}$$

Rate of heat flow (thermal power $H$):
$$H = \\frac{Q}{t} = \\frac{K A (\\theta_1 - \\theta_2)}{L} = -K A \\frac{d \\theta}{d x}$$

where $K$ is the **coefficient of thermal conductivity** of the material:
- **SI Unit**: $\\text{W}\\cdot\\text{m}^{-1}\\cdot\\text{K}^{-1}$ or $\\text{J}\\cdot\\text{s}^{-1}\\cdot\\text{m}^{-1}\\cdot\\text{K}^{-1}$.
- **Dimensional Formula**: $[M L T^{-3} K^{-1}]$.
- Representative values: Copper ($K \\approx 385$), Steel ($K \\approx 50$), Glass ($K \\approx 0.8$), Air ($K \\approx 0.026$).`,
  },
  {
    id: 'sec-12-5',
    sectionNumber: '12.5',
    title: 'Thermal Resistance and Composite Slabs',
    summary: 'Electrical analogy of heat flow, thermal resistance R = L / (K A), series and parallel composite walls.',
    learningOutcomes: [
      'Define thermal resistance $R_{\\text{th}}$ and relate heat flow to Ohm’s law.',
      'Derive interface temperature and equivalent conductivity for multi-layered walls.',
    ],
    content: `Heat conduction is mathematically analogous to electric current flow:
$$\\text{Heat Current } H = \\frac{\\theta_1 - \\theta_2}{R_{\\text{th}}}, \\quad \\text{Electric Current } I = \\frac{V_1 - V_2}{R_e}$$

where **Thermal Resistance ($R_{\\text{th}}$)** is:
$$R_{\\text{th}} = \\frac{L}{K A}$$

### Composite Wall in Series:
For two slabs of materials $1$ and $2$ placed in series contact:
$$R_{\\text{total}} = R_1 + R_2 = \\frac{L_1}{K_1 A} + \\frac{L_2}{K_2 A}$$
$$H = \\frac{\\theta_1 - \\theta_2}{\\frac{L_1}{K_1 A} + \\frac{L_2}{K_2 A}}$$
Interface temperature $\\theta_0$:
$$\\frac{K_1 A (\\theta_1 - \\theta_0)}{L_1} = \\frac{K_2 A (\\theta_0 - \\theta_2)}{L_2}$$`,
  },
  {
    id: 'sec-12-6',
    sectionNumber: '12.6',
    title: 'Measurement of Thermal Conductivity of Good Conductors (Searle’s Method)',
    summary: 'Experimental technique using steam chamber, copper bar, guard rings, and cooling water coil.',
    learningOutcomes: [
      'Describe the construction and working of Searle’s thermal conductivity apparatus.',
      'Derive the formula $K = \\frac{m c_w (\\theta_4 - \\theta_3) d}{A (\\theta_1 - \\theta_2) t}$.',
    ],
    content: `Searle’s apparatus measures thermal conductivity of metallic bars:
- A thick copper rod has one end heated inside a steam chamber at $100^\\circ\\text{C}$ while the other end is cooled by water circulating through a coiled copper tube at a measured mass rate $m/t$.
- Two thermometers $T_1$ and $T_2$ placed in mercury wells separated by distance $d$ measure the steady-state temperature gradient $(\\theta_1 - \\theta_2)/d$.
- Two thermometers $T_3$ and $T_4$ measure the inflow and outflow temperatures of the cooling water.
- At steady state, heat conducted through the bar equals heat absorbed by circulating water:
  $$\\frac{K A (\\theta_1 - \\theta_2)}{d} = \\frac{m c_w (\\theta_4 - \\theta_3)}{t}$$
  $$K = \\frac{m c_w (\\theta_4 - \\theta_3) d}{A (\\theta_1 - \\theta_2) t}$$`,
  },
  {
    id: 'sec-12-7',
    sectionNumber: '12.7',
    title: 'Thermal Convection: Natural and Forced',
    summary: 'Buoyancy-driven vs fan-driven fluid circulation, sea and land breezes, domestic water heating.',
    learningOutcomes: [
      'Differentiate between natural (free) convection and forced convection.',
      'Explain meteorological land and sea breezes and atmospheric weather systems.',
    ],
    content: `**Convection** occurs exclusively in fluids (liquids and gases):
- **Natural (Free) Convection**: Heated fluid expands, its density decreases, and buoyant forces cause it to rise while cooler, denser fluid descends under gravity to replace it, forming continuous **convection currents**.
- **Forced Convection**: Fluid is mechanically propelled by an external pump, fan, or blower (e.g., human cardiovascular blood circulation, car radiator water pump).
- **Land and Sea Breezes**: During the day, land heats faster than the sea ($c_{\\text{soil}} < c_{\\text{water}}$); hot air over land rises and cool sea air blows inland (**sea breeze**). At night, land cools faster, reversing the flow (**land breeze**).`,
  },
  {
    id: 'sec-12-8',
    sectionNumber: '12.8',
    title: 'Thermal Radiation and Prevost’s Theory of Heat Exchanges',
    summary: 'Electromagnetic infrared emission, continuous exchange of radiation between body and surroundings.',
    learningOutcomes: [
      'State Prevost’s theory of heat exchanges.',
      'Explain dynamic radiative equilibrium at constant temperature.',
    ],
    content: `Pierre Prevost (1791) established that **all bodies at any temperature above absolute zero ($0 \\text{ K}$) continuously radiate thermal energy** into their surroundings and simultaneously absorb radiant energy emitted by surrounding bodies.
- If Emission $>$ Absorption: Body cools down.
- If Absorption $>$ Emission: Body warms up.
- If Emission $=$ Absorption: Body remains at constant temperature (**dynamic thermal radiative equilibrium**).`,
  },
  {
    id: 'sec-12-9',
    sectionNumber: '12.9',
    title: 'Reflection, Transmission, and Absorption of Radiation',
    summary: 'Conservation law r + a + t = 1, transparent, opaque, and athermanous substances.',
    learningOutcomes: [
      'Define reflectance $r$, absorptance $a$, and transmittance $t$.',
      'State the conservation law $r + a + t = 1$.',
    ],
    content: `When total radiant energy $Q$ falls on a surface:
$$Q = Q_r + Q_a + Q_t$$
Dividing by $Q$:
$$r + a + t = 1$$
where $r = Q_r/Q$ is reflectance, $a = Q_a/Q$ is absorptance, and $t = Q_t/Q$ is transmittance.
- **Diathermanous Substances**: High transmittance $t \\approx 1$ (rock salt, quartz, dry air).
- **Athermanous Substances**: Completely opaque to heat radiation $t = 0 \\implies r + a = 1$ (water, wood, metals).`,
  },
  {
    id: 'sec-12-10',
    sectionNumber: '12.10',
    title: 'Black Body Radiation and Kirchhoff’s Law',
    summary: 'Definition of ideal black body, Ferry’s cavity absorber, Kirchhoff’s law of radiation e_λ / a_λ = E_λ.',
    learningOutcomes: [
      'Define a perfectly black body and describe Ferry’s practical cavity absorber.',
      'State and explain Kirchhoff’s law: Good absorbers are good emitters.',
    ],
    content: `A **perfectly black body** is an ideal surface that completely absorbs all incident electromagnetic radiation of all wavelengths without reflecting or transmitting any: $a = 1, r = 0, t = 0$.

### Ferry’s Black Body:
A hollow, double-walled brass sphere coated inside with lampblack, featuring a tiny pinhole aperture and a conical projection directly opposite the hole to ensure multiple internal reflections until 99.8% of radiation is absorbed.

### Kirchhoff’s Law of Radiation:
At any given temperature, the ratio of emissive power ($e_\\lambda$) to absorptive power ($a_\\lambda$) for all bodies is a constant, equal to the emissive power of a perfectly black body ($E_\\lambda$):

$$\\frac{e_\\lambda}{a_\\lambda} = E_\\lambda$$

- **Fundamental Consequence**: A good absorber of a given wavelength must be a good emitter of that exact same wavelength. Highly polished silver ($r \\approx 0.98, a \\approx 0.02$) is a poor absorber and very poor emitter; lampblack is an excellent absorber and excellent emitter.`,
  },
  {
    id: 'sec-12-11',
    sectionNumber: '12.11',
    title: 'Stefan-Boltzmann Law of Radiation',
    summary: 'Total emissive power proportional to T^4, Stefan’s constant σ = 5.67 × 10^-8 W/(m^2·K^4), and net radiation.',
    learningOutcomes: [
      'State the Stefan-Boltzmann law for a black body and non-black body.',
      'Calculate net thermal energy loss to surroundings at temperature $T_0$.',
    ],
    content: `Josef Stefan (1879) and Ludwig Boltzmann (1884) established that the total thermal energy emitted per unit surface area per second by a black body is directly proportional to the fourth power of its absolute thermodynamic temperature:

$$E = \\sigma T^4$$

where $\\sigma = 5.67 \\times 10^{-8} \\text{ W}\\cdot\\text{m}^{-2}\\cdot\\text{K}^{-4}$ is **Stefan’s constant**.

For a non-black body with surface emissivity $\\epsilon$ ($0 < \\epsilon < 1$) and surface area $A$:
$$P_{\\text{emitted}} = \\epsilon \\sigma A T^4$$

### Net Radiative Heat Transfer:
When a body at temperature $T$ is enclosed inside surroundings at temperature $T_0$:
$$P_{\\text{net}} = \\frac{d Q}{d t} = \\epsilon \\sigma A (T^4 - T_0^4)$$`,
  },
  {
    id: 'sec-12-12',
    sectionNumber: '12.12',
    title: 'Solar Constant and Surface Temperature of the Sun',
    summary: 'Solar constant S = 1400 W/m^2, blackbody estimation of solar photosphere temperature T ≈ 5800 K.',
    learningOutcomes: [
      'Define the solar constant $S$ and state its standard measured value.',
      'Derive the surface temperature of the Sun using Stefan’s radiation law.',
    ],
    content: `The **Solar Constant ($S$)** is the quantity of solar radiant energy received normally per unit surface area per second at the outer boundary of Earth’s atmosphere at the mean Sun-Earth distance ($R_{\\text{SE}} = 1.5 \\times 10^{11} \\text{ m}$):

$$S \\approx 1400 \\text{ W}\\cdot\\text{m}^{-2} = 1.4 \\text{ kW}\\cdot\\text{m}^{-2}$$

### Estimating the Sun’s Surface Temperature:
Total power radiated by the Sun (assuming spherical blackbody of radius $R_s = 7.0 \\times 10^8 \\text{ m}$):
$$P_{\\text{total}} = 4 \\pi R_s^2 \\sigma T_s^4$$

This energy spreads uniformly over a sphere of radius equal to the Sun-Earth distance $R_{\\text{SE}}$:
$$S = \\frac{P_{\\text{total}}}{4 \\pi R_{\\text{SE}}^2} = \\frac{4 \\pi R_s^2 \\sigma T_s^4}{4 \\pi R_{\\text{SE}}^2} = \\left( \\frac{R_s}{R_{\\text{SE}}} \\right)^2 \\sigma T_s^4$$

Solving for solar surface temperature $T_s$:
$$T_s = \\left[ \\frac{S}{\\sigma} \\left( \\frac{R_{\\text{SE}}}{R_s} \\right)^2 \\right]^{1/4}$$
$$T_s = \\left[ \\frac{1400}{5.67 \\times 10^{-8}} \\left( \\frac{1.5 \\times 10^{11}}{7.0 \\times 10^8} \\right)^2 \\right]^{1/4} \\approx 5800 \\text{ K}$$`,
  },
];

export const PHYSICS_CHAPTER12_WORKED_EXAMPLES: PhysicsWorkedExample[] = [
  {
    id: 'ex-12-1',
    title: 'Heat Loss Rate Through a Glass Window Pane',
    problem: 'Estimate the rate of heat loss through a glass window pane of area $2.0 \\text{ m}^2$ and thickness 3.0 mm when the room temperature is 20 °C and the outside air temperature is 5 °C. (Given $K_{\\text{glass}} = 1.2 \\text{ W}\\cdot\\text{m}^{-1}\\cdot\\text{K}^{-1}$)',
    given: {
      'Area ($A$)': '2.0 m²',
      'Thickness ($L$)': '3.0 mm = 3.0 × 10⁻³ m',
      'Room temp ($\\theta_1$)': '20 °C',
      'Outside temp ($\\theta_2$)': '5 °C ⇒ Δθ = 15 °C',
      'Thermal conductivity ($K$)': '1.2 W/(m·K)',
    },
    required: 'Rate of heat flow H (W)',
    formula: 'H = \\frac{Q}{t} = \\frac{K A (\\theta_1 - \\theta_2)}{L}',
    steps: [
      'Substitute values into Fourier’s conduction law:',
      'H = \\frac{1.2 \\times 2.0 \\times (20 - 5)}{3.0 \\times 10^{-3}}',
      'H = \\frac{1.2 \\times 2.0 \\times 15}{3.0 \\times 10^{-3}} = \\frac{36}{3.0 \\times 10^{-3}} = 12,000 \\text{ W} = 1.2 \\times 10^4 \\text{ W}',
    ],
    result: 'H = 1.2 × 10⁴ W (12 kW)',
    explanation: 'Heat conducts through the glass window at a rate of 12 kilowatts, demonstrating why double-pane glazed windows are essential in cold climates.',
  },
  {
    id: 'ex-12-2',
    title: 'Temperature of Hot Stove Bottom Under an Evaporating Pot',
    problem: 'A cooking pot with a steel bottom 8.5 mm thick rests on a hot stove. The area of the pot bottom is $0.15 \\text{ m}^2$. Water inside is boiling at 100 °C, and 390 g of water evaporates every 3.0 minutes. Find the temperature of the lower surface of the pot in contact with the stove. (Given $K_{\\text{steel}} = 50.2 \\text{ W}\\cdot\\text{m}^{-1}\\cdot\\text{K}^{-1}$, $L_v = 2.26 \\times 10^6 \\text{ J}\\cdot\\text{kg}^{-1}$)',
    given: {
      'Thickness ($L$)': '8.5 mm = 8.5 × 10⁻³ m',
      'Area ($A$)': '0.15 m²',
      'Water temp ($\\theta_2$)': '100 °C',
      'Mass evaporated ($m$)': '390 g = 0.390 kg',
      'Time ($t$)': '3.0 min = 180 s',
      'K_steel': '50.2 W/(m·K)',
    },
    required: 'Lower surface temperature θ_1 (°C)',
    formula: '\\frac{K A (\\theta_1 - \\theta_2) t}{L} = m L_v',
    steps: [
      'Heat required for vaporization: $Q = m L_v = 0.390 \\times (2.26 \\times 10^6) = 881,400 \\text{ J}$',
      'Rate of heat flow: $H = \\frac{Q}{t} = \\frac{881,400}{180} = 4896.67 \\text{ W}$',
      'From Fourier’s law: $H = \\frac{K A (\\theta_1 - 100)}{L}$',
      '$\\theta_1 - 100 = \\frac{H \\cdot L}{K A} = \\frac{4896.67 \\times (8.5 \\times 10^{-3})}{50.2 \\times 0.15} = \\frac{41.6217}{7.53} = 5.527^\\circ\\text{C}$',
      '$\\theta_1 = 100 + 5.53 = 105.53^\\circ\\text{C} \\approx 105.5^\\circ\\text{C}$',
    ],
    result: 'θ_1 = 105.5 °C',
    explanation: 'The bottom surface in contact with the stove is at 105.5 °C, establishing the 5.5 °C gradient required to conduct 4.9 kW of heat.',
  },
  {
    id: 'ex-12-3',
    title: 'Operating Temperature of a 1 kW Electric Fire Element',
    problem: 'The heating element of a 1.0 kW electric fire has an effective radiating surface area of $0.0060 \\text{ m}^2$. Assuming it acts as a black body radiating into a cold room, estimate its working temperature. (Given $\\sigma = 5.7 \\times 10^{-8} \\text{ W}\\cdot\\text{m}^{-2}\\cdot\\text{K}^{-4}$)',
    given: {
      'Power ($P$)': '1.0 kW = 1000 W',
      'Area ($A$)': '0.0060 m²',
      'Stefan’s constant ($\\sigma$)': '5.7 × 10⁻⁸ W/(m²·K⁴)',
    },
    required: 'Working temperature T (K)',
    formula: 'P = \\sigma A T^4 \\implies T = \\left( \\frac{P}{\\sigma A} \\right)^{1/4}',
    steps: [
      'Substitute values into Stefan’s law:',
      'T^4 = \\frac{1000}{(5.7 \\times 10^{-8}) \\times 0.0060} = \\frac{1000}{3.42 \\times 10^{-10}} = 2.924 \\times 10^{12} \\text{ K}^4',
      'Take fourth root: $T = (2.924 \\times 10^{12})^{1/4} = 1307.6 \\text{ K}$ (or $1034.5^\\circ\\text{C}$)',
    ],
    result: 'T = 1307.6 K (1034.5 °C)',
    explanation: 'The electric heating element glows cherry red at approximately 1308 K (1035 °C).',
  },
  {
    id: 'ex-12-4',
    title: 'Experimental Determination of Stefan’s Constant',
    problem: 'A cooled black sphere of radius 2.00 cm is suspended inside a large evacuated enclosure with black walls maintained at 27 °C. If the rate of thermal energy absorption by the sphere is $1.85 \\text{ W}$ when its temperature is -73 °C, calculate the value of Stefan’s constant.',
    given: {
      'Radius ($r$)': '2.00 cm = 0.020 m',
      'Enclosure temp ($T_0$)': '27 °C = 300 K',
      'Sphere temp ($T$)': '-73 °C = 200 K',
      'Net power absorbed ($P$)': '1.85 W',
    },
    required: 'Stefan’s constant σ (W/(m²·K⁴))',
    formula: 'P = \\sigma A (T_0^4 - T^4), \\quad A = 4 \\pi r^2',
    steps: [
      'Surface area of sphere: $A = 4 \\pi (0.020)^2 = 4 \\pi (0.0004) = 5.0265 \\times 10^{-3} \\text{ m}^2$',
      'Fourth-power temperature difference: $T_0^4 - T^4 = (300)^4 - (200)^4 = 8.1 \\times 10^9 - 1.6 \\times 10^9 = 6.5 \\times 10^9 \\text{ K}^4$',
      'Calculate Stefan’s constant: $\\sigma = \\frac{P}{A (T_0^4 - T^4)} = \\frac{1.85}{(5.0265 \\times 10^{-3}) \\times (6.5 \\times 10^9)}$',
      '$\\sigma = \\frac{1.85}{3.2672 \\times 10^7} = 5.662 \\times 10^{-8} \\text{ W}\\cdot\\text{m}^{-2}\\cdot\\text{K}^{-4} \\approx 5.60 \\times 10^{-8} \\text{ W}\\cdot\\text{m}^{-2}\\cdot\\text{K}^{-4}$',
    ],
    result: 'σ = 5.60 × 10⁻⁸ W/(m²·K⁴)',
    explanation: 'The experimental radiation data confirms Stefan’s constant as 5.60 × 10⁻⁸ W/(m²·K⁴).',
  },
  {
    id: 'ex-12-5',
    title: 'Thermal Conductivity of a Lagged Metal Bar Melting Ice',
    problem: 'A metal rod of length 20 cm and cross-sectional area $3.14 \\text{ cm}^2$ is heavily lagged. One end is maintained at 100 °C while the other is placed in melting ice at 0 °C. If 25 g of ice melts in 5.0 minutes, calculate the thermal conductivity of the metal. (Given $L_f = 3.36 \\times 10^5 \\text{ J}\\cdot\\text{kg}^{-1}$)',
    given: {
      'Length ($L$)': '20 cm = 0.20 m',
      'Area ($A$)': '3.14 cm² = 3.14 × 10⁻⁴ m²',
      'Temperature difference': '100 - 0 = 100 °C',
      'Mass of ice melted': '25 g = 0.025 kg',
      'Time ($t$)': '5.0 min = 300 s',
      'L_f': '3.36 × 10⁵ J/kg',
    },
    required: 'Thermal conductivity K (W/(m·K))',
    formula: 'Q = m L_f = \\frac{K A \\Delta \\theta t}{L} \\implies K = \\frac{m L_f L}{A \\Delta \\theta t}',
    steps: [
      'Heat required to melt ice: $Q = 0.025 \\times (3.36 \\times 10^5) = 8400 \\text{ J}$',
      'Substitute values: $K = \\frac{8400 \\times 0.20}{(3.14 \\times 10^{-4}) \\times 100 \\times 300}$',
      'Denominator: $(3.14 \\times 10^{-4}) \\times 30000 = 9.42 \\text{ m}^2\\cdot\\text{s}\\cdot\\text{K}$',
      'Calculate K: $K = \\frac{1680}{9.42} = 178.344 \\text{ W}\\cdot\\text{m}^{-1}\\cdot\\text{K}^{-1} \\approx 178.34 \\text{ W}\\cdot\\text{m}^{-1}\\cdot\\text{K}^{-1}$',
    ],
    result: 'K = 178.34 W/(m·K)',
    explanation: 'The thermal conductivity of the metal bar is 178.34 W/(m·K), corresponding to an aluminum alloy.',
  },
  {
    id: 'ex-12-6',
    title: 'Surface Temperature of the Sun from Solar Constant',
    problem: 'Earth receives solar radiant energy at the rate of $1400 \\text{ W}\\cdot\\text{m}^{-2}$. The Sun-Earth distance is $1.5 \\times 10^{11} \\text{ m}$ and the Sun’s radius is $7.0 \\times 10^8 \\text{ m}$. Considering the Sun as a black body, find its surface temperature. (Given $\\sigma = 5.7 \\times 10^{-8} \\text{ W}\\cdot\\text{m}^{-2}\\cdot\\text{K}^{-4}$)',
    given: {
      'Solar constant ($S$)': '1400 W/m²',
      'Sun-Earth distance ($R$)': '1.5 × 10¹¹ m',
      'Sun’s radius ($r$)': '7.0 × 10⁸ m',
      'Stefan’s constant ($\\sigma$)': '5.7 × 10⁻⁸ W/(m²·K⁴)',
    },
    required: 'Surface temperature of the Sun T (K)',
    formula: 'S = \\left( \\frac{r}{R} \\right)^2 \\sigma T^4 \\implies T = \\left[ \\frac{S}{\\sigma} \\left( \\frac{R}{r} \\right)^2 \\right]^{1/4}',
    steps: [
      'Ratio of distances: $\\frac{R}{r} = \\frac{1.5 \\times 10^{11}}{7.0 \\times 10^8} = 214.286$',
      'Square of ratio: $(214.286)^2 = 45918.4$',
      'Energy quotient: $\\frac{S}{\\sigma} = \\frac{1400}{5.7 \\times 10^{-8}} = 2.456 \\times 10^{10}$',
      '$T^4 = (2.456 \\times 10^{10}) \\times 45918.4 = 1.1278 \\times 10^{15} \\text{ K}^4$',
      'Fourth root: $T = (1.1278 \\times 10^{15})^{1/4} = 5797.8 \\text{ K} \\approx 5.8 \\times 10^3 \\text{ K}$',
    ],
    result: 'T = 5800 K (5.8 × 10³ K)',
    explanation: 'The Sun’s photosphere temperature is approximately 5800 K.',
  },
];

export const PHYSICS_CHAPTER12_MCQS: PhysicsMcq[] = [
  {
    id: 'mcq-12-1',
    questionNumber: 1,
    question: 'Which of the following methods of heat transfer is fundamentally dependent on gravity?',
    choices: [
      'Convection',
      'Conduction',
      'Radiation',
      'Conduction and convection',
    ],
    correctIndex: 0,
    explanation: 'Natural convection relies on density differences generating buoyant upward forces (Archimedes’ principle). In a zero-gravity environment (such as an orbiting space station), buoyant forces are absent and natural convection cannot occur.',
    ruleCitation: 'CDC Textbook p. 277 & 286, Exercise MCQ 1',
  },
  {
    id: 'mcq-12-2',
    questionNumber: 2,
    question: 'Which of the following has NO effect on the total heat radiated by a hot surface into space?',
    choices: [
      'Surface area',
      'Nature and finish of the surface',
      'Absolute temperature of the body',
      'Stefan’s constant',
    ],
    correctIndex: 3,
    explanation: 'Stefan’s constant is a fundamental universal constant of nature (5.67 × 10⁻⁸ W/(m²·K⁴)) and does not vary or depend on any experimental parameter.',
    ruleCitation: 'CDC Textbook p. 283 & 286, Exercise MCQ 2',
  },
  {
    id: 'mcq-12-3',
    questionNumber: 3,
    question: 'According to Stefan’s law, the total radiant energy emitted per unit area per second by a black body is directly proportional to:',
    choices: [
      'Absolute temperature',
      'Square of absolute temperature',
      'Fourth power of absolute temperature',
      'Cube of absolute temperature',
    ],
    correctIndex: 2,
    explanation: 'Stefan-Boltzmann law states E = σ T⁴; the total emissive power is directly proportional to the fourth power of the absolute thermodynamic temperature.',
    ruleCitation: 'CDC Textbook p. 283 & 286, Exercise MCQ 3',
  },
  {
    id: 'mcq-12-4',
    questionNumber: 4,
    question: 'On which of the following does the coefficient of thermal conductivity of a substance depend?',
    choices: [
      'Cross-sectional area',
      'Temperature difference',
      'Nature of the material',
      'Length of the conductor',
    ],
    correctIndex: 2,
    explanation: 'Thermal conductivity K is an intrinsic characteristic property of the material itself (determined by atomic bonding and free electron density), independent of dimensions or temperature difference.',
    ruleCitation: 'CDC Textbook p. 274 & 286, Exercise MCQ 4',
  },
  {
    id: 'mcq-12-5',
    questionNumber: 5,
    question: 'According to Kirchhoff’s law of radiation, good absorbers are:',
    choices: [
      'Good reflectors',
      'Bad reflectors',
      'Bad emitters',
      'Good emitters',
    ],
    correctIndex: 3,
    explanation: 'Kirchhoff’s law of radiation dictates e_λ / a_λ = E_λ. A body that absorbs radiation effectively at a given wavelength must also emit radiation effectively at that same wavelength: good absorbers are good emitters.',
    ruleCitation: 'CDC Textbook p. 281 & 286, Exercise MCQ 5',
  },
  {
    id: 'mcq-12-6',
    questionNumber: 6,
    question: 'By what factor does the rate of heat radiated by a black body increase when its absolute temperature is doubled?',
    choices: [
      '2',
      '4',
      '8',
      '16',
    ],
    correctIndex: 3,
    explanation: 'According to Stefan’s law, E ∝ T⁴. When temperature doubles (T₂ = 2T₁), the radiant power increases by (2)⁴ = 16 times.',
    ruleCitation: 'CDC Textbook p. 286, Exercise MCQ 6',
  },
  {
    id: 'mcq-12-7',
    questionNumber: 7,
    question: 'At which of the following temperatures does a black body cease to radiate any heat energy?',
    choices: [
      '0 °C',
      '0 K (Absolute zero)',
      '273 °C',
      '273 K',
    ],
    correctIndex: 1,
    explanation: 'According to E = σ T⁴, radiant emission drops to zero if and only if T = 0 K (absolute zero).',
    ruleCitation: 'CDC Textbook p. 286, Exercise MCQ 7',
  },
  {
    id: 'mcq-12-8',
    questionNumber: 8,
    question: 'What does the rate of heat flow through a metal bar of cross-sectional area 1 m² maintained at a temperature gradient of 1 °C·m⁻¹ in steady state represent?',
    choices: [
      'Thermal conductivity of the metal',
      'Stefan’s constant',
      'Specific heat capacity',
      'Solar constant',
    ],
    correctIndex: 0,
    explanation: 'Fourier’s law states H = K A (dT/dx). When A = 1 m² and dT/dx = 1 K/m, H = K. Hence this rate represents the coefficient of thermal conductivity.',
    ruleCitation: 'CDC Textbook p. 274 & 286, Exercise MCQ 8',
  },
  {
    id: 'mcq-12-9',
    questionNumber: 9,
    question: 'Why is it significantly hotter above a flame than at an equal distance to its side?',
    choices: [
      'Heat radiates predominantly upward',
      'Air conducts heat upward',
      'Convection currents carry hot air upward',
      'All processes conduct upward',
    ],
    correctIndex: 2,
    explanation: 'On the side of a flame, heat reaches the hand almost exclusively via radiation. Above the flame, powerful upward buoyant convection currents carry hot gases directly toward the hand in addition to radiation.',
    ruleCitation: 'CDC Textbook p. 277 & 286, Exercise MCQ 9',
  },
  {
    id: 'mcq-12-10',
    questionNumber: 10,
    question: 'A solid sphere and a hollow sphere of the same material and outer radius are heated to the same temperature and allowed to cool in the same atmosphere. Which cools faster?',
    choices: [
      'Hollow sphere cools faster',
      'Solid sphere cools faster',
      'Both cool at the exact same rate',
      'Insufficient information',
    ],
    correctIndex: 0,
    explanation: 'Both spheres have identical surface areas, so their initial rate of heat radiation dQ/dt is identical. However, the hollow sphere has less mass and therefore a much smaller heat capacity C = mc. From dT/dt = (dQ/dt) / (mc), the hollow sphere experiences a much faster rate of temperature drop.',
    ruleCitation: 'CDC Textbook p. 286, Exercise MCQ 10',
  },
  {
    id: 'mcq-12-11',
    questionNumber: 11,
    question: 'Heat flows through two cylinders of the same material. The ratios of diameters and lengths are 1:2 and 2:1 respectively. If the temperature difference is the same, what is the ratio of heat conducted per unit time?',
    choices: [
      '1 : 8',
      '1 : 4',
      '8 : 1',
      '2 : 7',
    ],
    correctIndex: 0,
    explanation: 'H = K A Δθ / L = K (π d² / 4) Δθ / L ∝ d² / L. Ratio: H₁ / H₂ = (d₁ / d₂)² × (L₂ / L₁) = (1/2)² × (1/2) = (1/4) × (1/2) = 1 : 8.',
    ruleCitation: 'CDC Textbook p. 287, Exercise MCQ 11',
  },
  {
    id: 'mcq-12-12',
    questionNumber: 12,
    question: 'A uniform rod AB of length 150 cm has end A at 100 °C and end B at 25 °C. What is the temperature of point P at a distance of 50 cm from end B?',
    choices: [
      '50 °C',
      '60 °C',
      '75 °C',
      '80 °C',
    ],
    correctIndex: 0,
    explanation: 'Temperature gradient = (100 - 25) / 150 = 75 / 150 = 0.5 °C/cm. Distance of P from cold end B is 50 cm. Temperature of P = 25 + (0.5 × 50) = 25 + 25 = 50 °C.',
    ruleCitation: 'CDC Textbook p. 287, Exercise MCQ 12',
  },
  {
    id: 'mcq-12-13',
    questionNumber: 13,
    question: 'A wall has two layers A and B of equal thickness. Thermal conductivity of layer A is one-third that of layer B (K_A = K_B / 3). If the temperature difference across layer B is 15 °C, what is the temperature difference across layer A?',
    choices: [
      '5 °C',
      '20 °C',
      '45 °C',
      '60 °C',
    ],
    correctIndex: 2,
    explanation: 'In steady state series conduction, rate of heat flow is equal: H = K_A A Δθ_A / L = K_B A Δθ_B / L ⇒ K_A Δθ_A = K_B Δθ_B ⇒ (K_B / 3) Δθ_A = K_B (15) ⇒ Δθ_A = 3 × 15 = 45 °C.',
    ruleCitation: 'CDC Textbook p. 287, Exercise MCQ 13',
  },
  {
    id: 'mcq-12-14',
    questionNumber: 14,
    question: 'Four identical articles colored blue, red, black, and white are heated together to a high temperature and allowed to cool. Which article will cool the earliest?',
    choices: [
      'Blue',
      'Red',
      'Black',
      'White',
    ],
    correctIndex: 2,
    explanation: 'By Kirchhoff’s law of radiation, black is the best absorber and consequently the best emitter of radiant thermal energy, radiating heat at the fastest rate and cooling earliest.',
    ruleCitation: 'CDC Textbook p. 287, Exercise MCQ 14',
  },
  {
    id: 'mcq-12-15',
    questionNumber: 15,
    question: 'Why are gasoline fuel storage tanks generally painted with reflective aluminum or white paint?',
    choices: [
      'To increase heat absorption',
      'To improve structural strength',
      'To reflect solar radiation and prevent fuel evaporation',
      'To increase electrical grounding',
    ],
    correctIndex: 2,
    explanation: 'Aluminum and white paint have high reflectance (r ≈ 1) and very low absorptance, reflecting almost all incident solar radiation and preventing the tank interior from heating up and vaporizing volatile fuel.',
    ruleCitation: 'CDC Textbook p. 288, Exercise MCQ 15',
  },
];

export const PHYSICS_CHAPTER12_EXERCISES_WRITTEN: PhysicsWrittenQuestion[] = [
  {
    id: 'wq-12-15',
    questionNumber: 15,
    category: 'structured',
    title: 'Cloud Cover Insulation, Coated Thermometers, and Candle Flame Convection',
    prompt: 'Meteorological radiation trapping, comparative radiation absorption/emission of black vs silver bulbs, and convection dynamics of flames.',
    subparts: [
      {
        label: '(a)',
        prompt: 'On a winter night, why do you feel warmer when clouds cover the sky than when the sky is clear?',
        answer: 'The Earth continuously emits long-wavelength infrared thermal radiation into space. On a clear night, this radiant energy escapes unhindered into the upper atmosphere. When clouds are present, water droplets and vapor absorb the terrestrial radiation and reflect a significant fraction back to Earth (greenhouse effect), keeping surface temperatures warmer.',
      },
      {
        label: '(b)',
        prompt: 'The bulbs of two identical thermometers are coated, one with lampblack and the other with polished silver. Compare their readings when exposed: (i) to a hot sunny day, (ii) to a clear night.',
        answer: '(i) **Hot sunny day**: The lampblack bulb absorbs solar radiation efficiently ($a \\approx 1$), registering a significantly higher temperature than the silver bulb, which reflects almost all incident sunlight ($r \\approx 1$).\n(ii) **Clear night**: By Kirchhoff’s law, lampblack is also a far better emitter, radiating heat rapidly into the open sky and dropping to a lower temperature than the silver bulb.',
      },
      {
        label: '(c)',
        prompt: 'You can hold your fingers beside a candle flame without harm, but not above the flame. Why?',
        answer: 'Air is an extremely poor thermal conductor. Beside the flame, heat reaches the fingers almost exclusively by relatively weak radiation. Directly above the flame, powerful natural convection currents carry hot, buoyant combustion gases upward, transferring intense heat rapidly.',
      },
    ],
  },
  {
    id: 'wq-12-16',
    questionNumber: 16,
    category: 'structured',
    title: 'Chair Thermal Sensation, Potato Baking Nails, Quilt Insulation, and Steel Pot Bottom Temperature',
    prompt: 'Conduction sensations, internal cooking heat conduction, stagnant air insulation, and numerical calculation of stove contact temperature.',
    subparts: [
      {
        label: '(a)',
        prompt: 'At a wedding party on a cold winter evening, would you prefer to sit on a metal chair or a wooden chair? Explain.',
        answer: 'A wooden chair is preferred. Although both chairs are at the same ambient temperature, metal has a much higher thermal conductivity ($K_{\\text{metal}} \\gg K_{\\text{wood}}$). The metal chair conducts heat away from the body rapidly, triggering cold sensation nerves, whereas wood conducts heat slowly.',
      },
      {
        label: '(b)',
        prompt: 'Why does a potato bake much faster if a large metal nail is stuck through it?',
        answer: 'Potatoes consist largely of water and starch, which have low thermal conductivity ($K \\approx 0.5$). Inserting a high-conductivity metal nail ($K \\approx 50$) creates a thermal expressway that conducts heat directly into the deep interior core of the potato.',
      },
      {
        label: '(c)',
        prompt: 'Is an aluminum nail better than a steel nail for baking a potato? Give reason.',
        answer: 'Yes. Aluminum has a thermal conductivity ($K_{\\text{Al}} \\approx 205 \\text{ W/(m·K)}$) more than four times higher than steel ($K_{\\text{steel}} \\approx 50 \\text{ W/(m·K)}$), conducting heat into the potato interior much faster.',
      },
      {
        label: '(d)',
        prompt: 'Why is a newly fluffed cotton quilt warmer than an old compressed one?',
        answer: 'A new quilt traps large pockets of stationary, stagnant air between its loosely packed cotton fibers. Still air has an exceptionally low thermal conductivity ($K \\approx 0.026 \\text{ W/(m·K)}$), acting as an excellent insulator. Over time, an old quilt gets compressed, expelling trapped air and reducing insulation.',
      },
      {
        label: '(e)',
        prompt: 'A cooking pot with a steel bottom 8.5 mm thick rests on a hot stove. The bottom area is $0.15 \\text{ m}^2$. Water inside is at 100 °C, and 390 g evaporates every 3 minutes. Find the temperature of the lower surface in contact with the stove. ($K = 50.2 \\text{ W/(m·K)}$, $L_v = 2.26 \\times 10^6 \\text{ J/kg}$)',
        steps: [
          'Heat required for vaporization: $Q = m L_v = 0.390 \\times (2.26 \\times 10^6) = 881,400 \\text{ J}$',
          'Rate of heat flow: $H = \\frac{Q}{t} = \\frac{881,400}{180} = 4896.67 \\text{ W}$',
          'From Fourier’s law: $H = \\frac{K A (\\theta_1 - 100)}{L}$',
          '$\\theta_1 - 100 = \\frac{4896.67 \\times (8.5 \\times 10^{-3})}{50.2 \\times 0.15} = \\frac{41.6217}{7.53} = 5.527^\\circ\\text{C}$',
          '$\\theta_1 = 100 + 5.53 = 105.53^\\circ\\text{C} \\approx 105.5^\\circ\\text{C}$',
        ],
        result: 'θ_1 = 105.5 °C',
        answer: 'The temperature of the lower surface of the pot is 105.5 °C.',
      },
    ],
  },
  {
    id: 'wq-12-18',
    questionNumber: 18,
    category: 'structured',
    title: 'Thermos Flasks, Igloo Double Walls, Window Conduction Loss, and Bushy Tails',
    prompt: 'Insulation mechanics in flasks, igloos, animal adaptations, and numerical heat loss across window glass.',
    subparts: [
      {
        label: '(a)',
        prompt: 'How does tea in a thermos flask remain hot for a prolonged period?',
        answer: 'A thermos flask minimizes all three heat transfer mechanisms:\n1. **Vacuum between double walls**: Completely eliminates conduction and convection.\n2. **Silvered inner glass walls**: Highly reflective silver reflects thermal infrared radiation back into the liquid.\n3. **Insulating cork/plastic stopper**: Prevents heat loss via evaporation and upward convection.',
      },
      {
        label: '(b)',
        prompt: 'Why do Eskimos construct double-walled ice houses (igloos)?',
        answer: 'The air trapped between the two concentric snow/ice walls acts as a superb thermal insulator because still air has an extremely low thermal conductivity ($K \\approx 0.026 \\text{ W/(m·K)}$), preventing bodily heat from escaping into the sub-zero arctic environment.',
      },
      {
        label: '(c)',
        prompt: 'Estimate the rate of heat loss through a glass window pane of area $2.0 \\text{ m}^2$ and thickness 3.0 mm when the room temperature is 20 °C and the outside temperature is 5 °C. ($K = 1.2 \\text{ W/(m·K)}$)',
        steps: [
          'Given: $A = 2.0 \\text{ m}^2$, $L = 3.0 \\times 10^{-3} \\text{ m}$, $\\Delta \\theta = 20 - 5 = 15^\\circ\\text{C}$, $K = 1.2 \\text{ W/(m·K)}$',
          'Rate of heat loss: $H = \\frac{K A \\Delta \\theta}{L} = \\frac{1.2 \\times 2.0 \\times 15}{3.0 \\times 10^{-3}} = \\frac{36}{3.0 \\times 10^{-3}} = 1.2 \\times 10^4 \\text{ W}$',
        ],
        result: 'H = 1.2 × 10⁴ W (12 kW)',
        answer: 'The rate of heat loss through the window is 1.2 × 10⁴ W.',
      },
      {
        label: '(d)',
        prompt: 'Why does a squirrel wrap its bushy tail around its body during winter sleep?',
        answer: 'The thick, fluffy fur of the squirrel’s tail traps a layer of insulating still air against its body, dramatically reducing conductive and convective heat dissipation to the cold environment during hibernation.',
      },
    ],
  },
  {
    id: 'wq-12-19',
    questionNumber: 19,
    category: 'structured',
    title: 'Earth Radiative Equilibrium, Room Temperature Radiation, Sun vs Shade Sensation, and Electric Fire Element',
    prompt: 'Planetary energy balance, radiation exchange at 25 °C in 35 °C room, direct solar radiation sensation, and element temperature calculation.',
    subparts: [
      {
        label: '(a)',
        prompt: 'The Earth constantly receives radiant heat from the Sun. Why does the Earth not become as hot as the Sun?',
        answer: 'The Earth radiates thermal energy into space as a black body ($P_{\\text{emitted}} = \\sigma A_{\\text{Earth}} T^4$). As Earth’s temperature rises, its radiative loss increases with the fourth power of temperature until the rate of energy emitted into space exactly balances the solar energy absorbed, establishing a steady planetary equilibrium at approximately 288 K (15 °C).',
      },
      {
        label: '(b)',
        prompt: 'Does a body at 25 °C radiate heat in a room where room temperature is 35 °C? If yes, why does its temperature not fall further?',
        answer: 'Yes. By Prevost’s theory of heat exchanges, all bodies above 0 K continuously radiate heat. The 25 °C body radiates according to $T^4 = (298)^4$, but it simultaneously absorbs radiant energy from the 35 °C room at the higher rate $(308)^4$. Because absorption exceeds emission, its temperature rises rather than falls until reaching 35 °C.',
      },
      {
        label: '(c)',
        prompt: 'Standing in the sun is more pleasant on a cold winter day than in the shade. Is the air temperature in the sun considerably higher than in the shade?',
        answer: 'No. The ambient air temperature in the sun and nearby shade is virtually identical because clean air is diathermanous (transparent to solar radiation and heated primarily from the ground upward). You feel much warmer in the sun because your skin and clothing directly absorb incident solar radiation.',
      },
      {
        label: '(d)',
        prompt: 'The element of a 1 kW electric fire has a surface area of $0.0060 \\text{ m}^2$. Estimate its working temperature. ($\\\\sigma = 5.7 \\times 10^{-8} \\text{ W/(m²·K⁴)}$)',
        steps: [
          'From Stefan’s law: $P = \\sigma A T^4 \\implies T = \\left( \\frac{P}{\\sigma A} \\right)^{1/4}$',
          '$T^4 = \\frac{1000}{(5.7 \\times 10^{-8}) \\times 0.0060} = 2.924 \\times 10^{12} \\text{ K}^4$',
          '$T = (2.924 \\times 10^{12})^{1/4} = 1307.6 \\text{ K}$',
        ],
        result: 'T = 1307.6 K',
        answer: 'The working temperature of the electric heating element is 1307.6 K.',
      },
    ],
  },
  {
    id: 'wq-12-20',
    questionNumber: 20,
    category: 'structured',
    title: 'Earth-Sun Non-Equilibrium, Greenhouses, Stefan’s Constant Calculation, and Fuel Tanks',
    prompt: 'Astronomical distance and radiative equilibrium, greenhouse effect, laboratory determination of σ, and solar reflection on gasoline tanks.',
    subparts: [
      {
        label: '(a)',
        prompt: 'Why is the Earth not in thermal equilibrium with the Sun (which has a surface temperature of 5800 K)?',
        answer: 'The Earth intercepts only a tiny geometric fraction of the Sun’s total spherical radiant output ($R_{\\text{Earth}}^2 / 4 R_{\\text{SE}}^2 \\approx 4.5 \\times 10^{-10}$) due to the immense Sun-Earth separation ($1.5 \\times 10^{11} \\text{ m}$). Earth radiates heat into the surrounding 3 K cosmic space from its entire surface, equilibrating at ~288 K rather than 5800 K.',
      },
      {
        label: '(b)',
        prompt: 'How do glass greenhouses help in keeping plants warm in cold climates?',
        answer: 'Glass is transparent to high-energy, short-wavelength solar radiation, which enters easily and warms the soil and plants inside. The warmed plants re-emit low-temperature, long-wavelength infrared radiation to which glass is completely opaque (athermanous). The trapped radiant energy and suppressed convection maintain warm interior temperatures.',
      },
      {
        label: '(c)',
        prompt: 'A black sphere of radius 2.00 cm is cooled and suspended in an enclosure at 27 °C. If the rate of energy absorption is 1.85 W at -73 °C, calculate Stefan’s constant.',
        steps: [
          'Area $A = 4 \\pi (0.02)^2 = 5.0265 \\times 10^{-3} \\text{ m}^2$',
          '$T_0 = 300 \\text{ K}$, $T = 200 \\text{ K} \\implies T_0^4 - T^4 = (300)^4 - (200)^4 = 6.5 \\times 10^9 \\text{ K}^4$',
          '$\\sigma = \\frac{P}{A (T_0^4 - T^4)} = \\frac{1.85}{(5.0265 \\times 10^{-3}) \\times (6.5 \\times 10^9)} = 5.60 \\times 10^{-8} \\text{ W}\\cdot\\text{m}^{-2}\\cdot\\text{K}^{-4}$',
        ],
        result: 'σ = 5.60 × 10⁻⁸ W/(m²·K⁴)',
        answer: 'The calculated value of Stefan’s constant is 5.60 × 10⁻⁸ W/(m²·K⁴).',
      },
      {
        label: '(d)',
        prompt: 'Why are gasoline fuel storage tanks generally painted with aluminum paint?',
        answer: 'Aluminum paint provides a highly reflective surface ($r \\approx 0.85$) that reflects incident solar radiation, preventing fuel tanks from heating up and reducing volatile gasoline evaporation losses.',
      },
    ],
  },
  {
    id: 'wq-12-21',
    questionNumber: 21,
    category: 'structured',
    title: 'Copper Bottom Cooking Utensils and Lagged Metal Rod Thermal Conductivity',
    prompt: 'Culinary thermal distribution and numerical derivation of K from ice melting in calorimeter.',
    subparts: [
      {
        label: '(a)',
        prompt: 'Why are stainless steel cooking pans preferred with an extra copper bottom?',
        answer: 'Stainless steel is chemically inert and corrosion-resistant but has poor thermal conductivity ($K \\approx 16$). Copper has exceptionally high thermal conductivity ($K \\approx 385$), allowing heat to spread rapidly and uniformly across the entire base, eliminating localized hot spots that burn food.',
      },
      {
        label: '(b)',
        prompt: 'What special physical characteristics must an ideal cooking utensil possess?',
        answer: 'An ideal cooking utensil must have:\n1. High thermal conductivity at the base for rapid heat transmission.\n2. Low specific heat capacity so minimal fuel is wasted heating the pan.\n3. Low thermal conductivity handles (wood or bakelite) for safe handling.',
      },
      {
        label: '(c)',
        prompt: 'A metal rod of length 20 cm and area $3.14 \\text{ cm}^2$ is lagged. One end is at 100 °C, and the other is in ice at 0 °C. If 25 g of ice melts in 5 minutes, calculate the thermal conductivity of the metal. ($L_f = 3.36 \\times 10^5 \\text{ J/kg}$)',
        steps: [
          'Heat conducted: $Q = m L_f = 0.025 \\times (3.36 \\times 10^5) = 8400 \\text{ J}$',
          'Rate: $H = \\frac{8400}{300} = 28 \\text{ W}$',
          'Fourier’s law: $K = \\frac{H L}{A \\Delta \\theta} = \\frac{28 \\times 0.20}{(3.14 \\times 10^{-4}) \\times 100} = \\frac{5.6}{0.0314} = 178.34 \\text{ W}\\cdot\\text{m}^{-1}\\cdot\\text{K}^{-1}$',
        ],
        result: 'K = 178.34 W/(m·K)',
        answer: 'The thermal conductivity of the metal is 178.34 W/(m·K).',
      },
    ],
  },
  {
    id: 'wq-12-22',
    questionNumber: 22,
    category: 'numerical',
    title: 'Temperature of a Black Body Radiating in a 300 K Enclosure',
    prompt: 'A black body of surface area $10^{-4} \\text{ m}^2$ is heated and placed in an enclosure maintained at 300 K. The black body radiates heat to the enclosure at the net rate of 0.73 W. What is the temperature of the black body? (Given $\\sigma = 6.0 \\times 10^{-8} \\text{ W}\\cdot\\text{m}^{-2}\\cdot\\text{K}^{-4}$)',
    given: {
      'Area ($A$)': '10⁻⁴ m²',
      'Enclosure temp ($T_0$)': '300 K',
      'Net power ($P$)': '0.73 W',
      'Stefan’s constant ($\\sigma$)': '6.0 × 10⁻⁸ W/(m²·K⁴)',
    },
    required: 'Temperature T (K)',
    formula: 'P = \\sigma A (T^4 - T_0^4) \\implies T = [T_0^4 + \\frac{P}{\\sigma A}]^{1/4}',
    steps: [
      'Calculate $\\frac{P}{\\sigma A} = \\frac{0.73}{(6.0 \\times 10^{-8}) \\times 10^{-4}} = \\frac{0.73}{6.0 \\times 10^{-12}} = 1.2167 \\times 10^{11} \\text{ K}^4$',
      '$T_0^4 = (300)^4 = 8.1 \\times 10^9 \\text{ K}^4 = 0.081 \\times 10^{11} \\text{ K}^4$',
      '$T^4 = 1.2167 \\times 10^{11} + 0.081 \\times 10^{11} = 1.2977 \\times 10^{11} \\text{ K}^4$',
      '$T = (1.2977 \\times 10^{11})^{1/4} = 600.0 \\text{ K}$',
    ],
    result: 'T = 600 K',
    explanation: 'The black body has a temperature of 600 K.',
  },
  {
    id: 'wq-12-23',
    questionNumber: 23,
    category: 'numerical',
    title: 'Surface Temperature of the Sun from Solar Constant',
    prompt: 'One square meter of Earth’s surface receives solar energy at the rate of $1400 \\text{ J}\\cdot\\text{s}^{-1}$. The Sun-Earth distance is $1.5 \\times 10^{11} \\text{ m}$ and the Sun’s radius is $7.0 \\times 10^8 \\text{ m}$. Considering the Sun as a black body, find its surface temperature.',
    given: {
      'Solar constant ($S$)': '1400 W/m²',
      'Distance ($R$)': '1.5 × 10¹¹ m',
      'Sun radius ($r$)': '7.0 × 10⁸ m',
      'Stefan’s constant ($\\sigma$)': '5.7 × 10⁻⁸ W/(m²·K⁴)',
    },
    required: 'Sun surface temperature T (K)',
    formula: 'T = \\left[ \\frac{S}{\\sigma} \\left( \\frac{R}{r} \\right)^2 \\right]^{1/4}',
    steps: [
      'Substitute values: $T = \\left[ \\frac{1400}{5.7 \\times 10^{-8}} \\times \\left( \\frac{1.5 \\times 10^{11}}{7.0 \\times 10^8} \\right)^2 \\right]^{1/4}$',
      '$T = [2.456 \\times 10^{10} \\times 45918.4]^{1/4} = [1.1278 \\times 10^{15}]^{1/4} = 5797.8 \\text{ K} \\approx 5.8 \\times 10^3 \\text{ K}$',
    ],
    result: 'T = 5.8 × 10³ K (5800 K)',
    explanation: 'The surface temperature of the Sun is approximately 5800 K.',
  },
];

export const PHYSICS_CHAPTER12_PROJECT_WORK: ProjectWorkItem[] = [
  {
    id: 'proj-12-1',
    title: 'Project 12.1: Comparison of Thermal Conduction Rates in Different Metallic Bars',
    objective: 'Demonstrate and compare the rates of thermal conduction along rods of equal dimensions made of copper, brass, iron, and glass using wax melts (Ingenhousz apparatus).',
    materials: [
      'Ingenhousz trough with identical horizontal rods (copper, brass, iron, aluminum, glass)',
      'Paraffin wax and small metal ball bearings',
      'Boiling water bath and timer',
    ],
    procedure: [
      'Coat each metal rod with a uniform layer of melted paraffin wax and allow it to solidify.',
      'Pour boiling water into the trough to heat the inner ends of all rods simultaneously.',
      'Observe the length along each rod over which the wax melts as steady state is reached.',
      'Record the melt distance on each rod.',
    ],
    dataCalculations: [
      'Melt length l is proportional to the square root of thermal conductivity: l ∝ √K.',
      'Rank the materials: Copper > Aluminum > Brass > Iron > Glass.',
    ],
    finalResult: 'Validates that thermal conduction speed depends on thermal conductivity K.',
    notes: 'Ensure all rods have identical diameters and exposure lengths.',
  },
];

export const PHYSICS_CHAPTER12_REVISION_CONCEPTS: RevisionConcept[] = [
  {
    id: 'rev-12-1',
    title: 'Fourier’s Law of Thermal Conduction',
    tag: 'Fundamental Conduction',
    summary: 'Rate of heat conduction is proportional to area, temperature gradient, and thermal conductivity K.',
    bulletPoints: [
      'Fourier’s law: H = - K A (dT/dx).',
      'SI unit of K: W/(m·K); Copper (~385) >> Steel (~50) >> Glass (~0.8).',
      'Steady state in well-lagged bar gives a constant linear temperature gradient.',
    ],
    keyFormula: 'H = \\frac{K A (\\theta_1 - \\theta_2)}{L}',
  },
  {
    id: 'rev-12-2',
    title: 'Thermal Resistance & Composite Walls',
    tag: 'Circuit Analogy',
    summary: 'Heat flow behaves analogously to electric current through thermal resistors in series.',
    bulletPoints: [
      'Thermal resistance: R_th = L / (K A).',
      'Series slabs: R_total = R_1 + R_2.',
      'Temperature drop is largest across the layer of lowest thermal conductivity.',
    ],
    keyFormula: 'R_{\\text{th}} = \\frac{L}{K A}, \\quad H = \\frac{\\Delta \\theta}{R_{\\text{th}}}',
  },
  {
    id: 'rev-12-3',
    title: 'Convection & Gravitational Buoyancy',
    tag: 'Fluid Transport',
    summary: 'Natural convection requires gravity; forced convection relies on external pumps/fans.',
    bulletPoints: [
      'Heated fluid expands, decreases in density, and rises under gravity.',
      'Explains land/sea breezes, domestic water heating, and atmospheric trade winds.',
    ],
    keyFormula: '\\text{Buoyant Force } F_b = V (\\rho_{\\text{cold}} - \\rho_{\\text{hot}}) g',
  },
  {
    id: 'rev-12-4',
    title: 'Kirchhoff’s Radiation Law & Black Bodies',
    tag: 'Radiation Physics',
    summary: 'Good absorbers are good emitters; an ideal black body absorbs all incident radiation (a = 1).',
    bulletPoints: [
      'Ratio of emissive power to absorptive power is constant: e_λ / a_λ = E_λ.',
      'Ferry’s black body achieves a = 0.998 via cavity pinhole geometry.',
      'Reflective surfaces (silver, aluminum) are poor emitters.',
    ],
    keyFormula: '\\frac{e_\\lambda}{a_\\lambda} = E_\\lambda, \\quad r + a + t = 1',
  },
  {
    id: 'rev-12-5',
    title: 'Stefan-Boltzmann Law & Solar Photosphere',
    tag: 'Radiative Laws',
    summary: 'Emissive power scales with T^4; allows determining the Sun’s temperature from the solar constant.',
    bulletPoints: [
      'Stefan’s law: E = σ T⁴ (σ = 5.67 × 10⁻⁸ W/(m²·K⁴)).',
      'Net radiative loss: P_net = ε σ A (T⁴ - T_0⁴).',
      'Solar constant S = 1400 W/m² yields Sun surface temperature T ≈ 5800 K.',
    ],
    keyFormula: 'P = \\epsilon \\sigma A (T^4 - T_0^4), \\quad T_{\\text{sun}} \\approx 5800 \\text{ K}',
  },
];
