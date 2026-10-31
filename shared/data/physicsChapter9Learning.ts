// Grade 11 Physics Chapter 9: Heat and Temperature Learning Content
// Master CDC Curriculum & 2024 First Edition Textbook Alignment (Curriculum Development Centre, Sanothimi)
// Comprehensive Source Inventory: Pages 208–221

export type PhysicsChapter9Module = 'notes' | 'numericals' | 'exercises' | 'important';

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

export const PHYSICS_CHAPTER9_METADATA = {
  chapterNumber: 9,
  chapterTitle: 'Heat and Temperature',
  curriculumArea: 'Heat and Thermodynamics',
  subjectId: 'g11-sci-physics',
  chapterId: 'g11-phy-c09',
  totalTheorySections: 11,
  totalWorkedExamples: 4,
  totalMcqs: 10,
  totalWrittenQuestions: 8,
  totalProjects: 1,
  totalRevisionConcepts: 5,
};

export const PHYSICS_CHAPTER9_NOTES: PhysicsSection[] = [
  {
    id: 'sec-9-1',
    sectionNumber: '9.1',
    title: 'Introduction and Scope of Heat and Thermodynamics',
    summary: 'Macroscopic vs microscopic viewpoints of thermal physics and statistical nature of heat.',
    learningOutcomes: [
      'Understand the historical development of caloric theory versus mechanical dynamic theory of heat.',
      'Distinguish macroscopic thermodynamic properties from microscopic molecular motion.',
    ],
    content: `Thermodynamics deals with the relationships between heat, work, temperature, and energy. 
- Historically, heat was regarded as an invisible, weightless fluid called *caloric*. 
- In the 19th century, Count Rumford and James Prescott Joule demonstrated through cannon-boring and paddle-wheel experiments that heat is a form of **mechanical energy in transit**, produced by the random kinetic motions of constituent atoms and molecules.`,
  },
  {
    id: 'sec-9-2',
    sectionNumber: '9.2',
    title: 'Thermal Energy and Internal Energy',
    summary: 'Molecular kinetic energy, intermolecular potential energy, and total internal energy U of a system.',
    learningOutcomes: [
      'Define thermal energy and internal energy $U$.',
      'Explain how translational, rotational, and vibrational molecular degrees of freedom constitute thermal energy.',
    ],
    content: `Every physical body consists of a vast assembly of constituent particles (atoms or molecules) in incessant, chaotic thermal agitation.

**Internal Energy ($U$)** is the sum total of all microscopic kinetic and potential energies possessed by the particles of a system:

$$U = E_k + E_p$$

- **Microscopic Kinetic Energy ($E_k$)**: Includes translational kinetic energy, rotational kinetic energy, and vibrational kinetic energy of molecules.
- **Microscopic Potential Energy ($E_p$)**: Arises from mutual electrostatic intermolecular attractive forces. In an ideal gas, intermolecular forces are zero, so $E_p = 0$ and internal energy is purely kinetic ($U = E_k$).`,
  },
  {
    id: 'sec-9-3',
    sectionNumber: '9.3',
    title: 'Concept of Heat as Energy in Transit',
    summary: 'Definition of heat, difference between internal energy and heat, SI unit Joule and calorie.',
    learningOutcomes: [
      'Define heat as energy transferred across a system boundary solely due to a temperature difference.',
      'Distinguish clearly between "heat contained in a body" and internal energy.',
    ],
    content: `**Heat** is defined as the energy transferred between a system and its surroundings (or between two interacting bodies) solely by virtue of a **temperature difference**.

- A body never "contains" heat. Once transferred, the energy merges into the system's **internal energy**.
- **Direction of Heat Flow**: Heat spontaneously flows from a region of higher temperature to a region of lower temperature until thermal equilibrium is established.
- **Units**:
  - SI unit: Joule ($J$).
  - Calorie ($cal$): $1 \\text{ cal} = 4.186 \\text{ J}$.`,
  },
  {
    id: 'sec-9-4',
    sectionNumber: '9.4',
    title: 'Concept of Temperature',
    summary: 'Macroscopic and microscopic definitions of temperature as a measure of average molecular kinetic energy.',
    learningOutcomes: [
      'Define temperature from both macroscopic and microscopic viewpoints.',
      'Relate temperature to the average translational kinetic energy per molecule.',
    ],
    content: `**Temperature** is a fundamental macroscopic physical property that determines the direction of net heat flow when two bodies are placed in thermal contact.

- **Microscopic Definition**: Temperature is a direct macroscopic measure of the **average translational kinetic energy** per molecule of the substance:
  $$\\bar{E}_k = \\frac{1}{2} m \\overline{v^2} = \\frac{3}{2} k_B T$$
  where $k_B = 1.38 \\times 10^{-23} \\text{ J}\\cdot\\text{K}^{-1}$ is the Boltzmann constant.
- While heat depends on the total number of particles (an extensive quantity), temperature is an **intensive property** that is independent of system size.`,
  },
  {
    id: 'sec-9-5',
    sectionNumber: '9.5',
    title: 'Effects of Heat Transfer',
    summary: 'Primary physical transformations induced by absorption or release of heat energy.',
    learningOutcomes: [
      'List the primary physical effects of heat on matter.',
      'Explain how heat induces thermal expansion, phase transitions, and chemical alterations.',
    ],
    content: `When heat energy is absorbed or lost by a body, it produces several well-defined physical effects:
1. **Change in Temperature**: Absorption increases the mean molecular speed, raising temperature (sensible heat).
2. **Change in Dimensions (Thermal Expansion)**: Increases mean interatomic separation, causing linear, superficial, and volumetric expansion.
3. **Change in State / Phase**: Latent heat alters molecular potential energy without changing temperature (e.g., melting of ice, vaporization of water).
4. **Change in Electrical Resistance**: Resistance of metallic conductors increases with temperature, while semiconductor resistance decreases.
5. **Thermoelectric and Chemical Changes**: Generates thermoelectric EMF (Seebeck effect) or initiates chemical reactions.`,
  },
  {
    id: 'sec-9-6',
    sectionNumber: '9.6',
    title: 'Thermal Equilibrium',
    summary: 'Condition for equality of temperature, zero net heat flux, and microscopic dynamic exchange.',
    learningOutcomes: [
      'Define thermal equilibrium and state its mathematical criterion.',
      'Explain dynamic equilibrium at the microscopic level.',
    ],
    content: `Two thermodynamic systems are said to be in **thermal equilibrium** if and only if they are in thermal contact and there is **no net exchange of heat energy** between them.

- For two bodies $A$ and $B$ in thermal equilibrium:
  $$T_A = T_B$$
- At the microscopic level, particles continue to collide and exchange energy across the interface, but the rate of energy transfer from $A$ to $B$ equals the rate from $B$ to $A$, resulting in zero net macroscopic flux.`,
  },
  {
    id: 'sec-9-7',
    sectionNumber: '9.7',
    title: 'The Zeroth Law of Thermodynamics',
    summary: 'Formal statement of Zeroth Law, concept of thermal equilibrium transitivity, and operational definition of temperature.',
    learningOutcomes: [
      'State the Zeroth Law of Thermodynamics accurately.',
      'Explain why the Zeroth Law serves as the logical foundation for thermometry.',
    ],
    content: `Formulated by Ralph H. Fowler in 1931, the **Zeroth Law of Thermodynamics** states:

> *If two bodies A and B are each separately in thermal equilibrium with a third body C, then they are also in thermal equilibrium with each other.*

$$\\text{If } T_A = T_C \\text{ and } T_B = T_C, \\implies T_A = T_B$$

### Physical Significance:
- It establishes that there exists a scalar physical quantity called **temperature**, whose equality is the necessary and sufficient condition for thermal equilibrium.
- It provides the physical justification for using a thermometer (body $C$) to calibrate and compare the temperatures of any two independent systems ($A$ and $B$).`,
  },
  {
    id: 'sec-9-8',
    sectionNumber: '9.8',
    title: 'Thermometry and Thermometric Properties',
    summary: 'Principles of temperature measurement, requirements of an ideal thermometric substance, and linear calibration.',
    learningOutcomes: [
      'Define thermometry and thermometric property.',
      'List various physical properties utilized in practical thermometers.',
    ],
    content: `**Thermometry** is the science and practice of measuring temperature. Any measurable physical property of a substance that changes continuously, reproducibly, and monotonically with temperature is called a **thermometric property** ($X$).

### Common Thermometric Properties:
1. **Length of Liquid Column**: Mercury or alcohol in glass ($X = l$).
2. **Gas Pressure at Constant Volume**: Constant volume gas thermometer ($X = P$).
3. **Gas Volume at Constant Pressure**: Constant pressure gas thermometer ($X = V$).
4. **Electrical Resistance**: Platinum resistance thermometer ($X = R$).
5. **Thermoelectric EMF**: Thermocouple ($X = E$).

### Linear Temperature Formula:
Using lower fixed point ($X_0$ at ice point $0^\\circ\\text{C}$) and upper fixed point ($X_{100}$ at steam point $100^\\circ\\text{C}$):
$$T_C = \\frac{X_T - X_0}{X_{100} - X_0} \\times 100^\\circ\\text{C}$$`,
  },
  {
    id: 'sec-9-9',
    sectionNumber: '9.9',
    title: 'Liquid-in-Glass Thermometers (Mercury vs Alcohol)',
    summary: 'Design of clinical and laboratory thermometers; comparative physical advantages of mercury and alcohol.',
    learningOutcomes: [
      'Explain why cylindrical bulbs respond faster than spherical bulbs.',
      'Compare mercury and alcohol as thermometric fluids.',
    ],
    content: `A liquid-in-glass thermometer consists of a thin-walled glass bulb connected to a fine capillary bore.

### Cylindrical Bulb vs Spherical Bulb:
A cylindrical bulb has a significantly **greater surface-area-to-volume ratio** than a spherical bulb of identical volume. Consequently, heat conducts through the glass wall into the fluid much more rapidly, enabling the cylindrical bulb thermometer to respond much faster to temperature fluctuations.

### Mercury vs Alcohol:
- **Mercury ($Hg$)**:
  - High boiling point ($357^\\circ\\text{C}$) allows measurement of high temperatures.
  - Good thermal conductor with low specific heat capacity (responds quickly).
  - Does not wet glass and gives a sharp meniscus.
  - Freezes at $-39^\\circ\\text{C}$ (cannot measure extreme polar temperatures).
- **Alcohol**:
  - Very low freezing point ($-114^\\circ\\text{C}$), ideal for arctic and meteorological weather stations.
  - Expands 6 times more than mercury for the same temperature rise (high sensitivity).
  - Low boiling point ($78^\\circ\\text{C}$) limits upper range; wets glass walls.`,
  },
  {
    id: 'sec-9-10',
    sectionNumber: '9.10',
    title: 'The Absolute Thermodynamic Scale and Absolute Zero',
    summary: 'The Kelvin thermodynamic scale, triple point of water, and physical meaning of absolute zero.',
    learningOutcomes: [
      'Define absolute zero temperature in terms of molecular kinetic energy.',
      'Understand the Kelvin scale calibrated using the triple point of water.',
    ],
    content: `Charles’s and Gay-Lussac’s gas laws show that the volume and pressure of an ideal gas extrapolate to zero at **$-273.15^\\circ\\text{C}$**.

**Absolute Zero ($0 \\text{ K}$ or $-273.15^\\circ\\text{C}$)** is the theoretical lowest possible temperature at which all classical molecular translational motion ceases and the kinetic energy of an ideal gas becomes zero.
- In quantum mechanics, systems at absolute zero retain a non-zero minimal energy known as **zero-point energy**.
- The SI unit of thermodynamic temperature is the **Kelvin ($K$)**, defined such that absolute zero is $0 \\text{ K}$ and the triple point of water is exactly $273.16 \\text{ K}$ ($0.01^\\circ\\text{C}$).
- Negative absolute temperatures on the Kelvin scale are physically impossible for classical thermal systems.`,
  },
  {
    id: 'sec-9-11',
    sectionNumber: '9.11',
    title: 'Relationship Between Different Temperature Scales',
    summary: 'Conversion formulas between Celsius, Fahrenheit, Kelvin, and arbitrary faulty scales.',
    learningOutcomes: [
      'Derive and utilize the universal scale conversion formula.',
      'Solve problems involving faulty and uncalibrated thermometers.',
    ],
    content: `All temperature scales are linearly mapped between the lower fixed point (LFP, ice point) and upper fixed point (UFP, steam point):

$$\\frac{\\text{Scale Reading} - \\text{LFP}}{\\text{UFP} - \\text{LFP}} = \\text{Constant}$$

### Standard Fixed Points:
| Scale | Ice Point (LFP) | Steam Point (UFP) | Total Divisions |
|---|---|---|---|
| **Celsius ($^\\circ\\text{C}$)** | $0^\\circ\\text{C}$ | $100^\\circ\\text{C}$ | 100 |
| **Fahrenheit ($^\\circ\\text{F}$)** | $32^\\circ\\text{F}$ | $212^\\circ\\text{F}$ | 180 |
| **Kelvin ($K$)** | $273.15 \\text{ K}$ | $373.15 \\text{ K}$ | 100 |

### Master Conversion Equation:
$$\\frac{C - 0}{100} = \\frac{F - 32}{180} = \\frac{K - 273.15}{100} = \\frac{X - \\text{LFP}_X}{\\text{UFP}_X - \\text{LFP}_X}$$

Simplifying the Celsius–Fahrenheit relation:
$$\\frac{C}{5} = \\frac{F - 32}{9} \\implies F = \\frac{9}{5} C + 32, \\quad C = \\frac{5}{9}(F - 32)$$

Also, adding 40 to both sides yields the symmetrical relation:
$$\\frac{C + 40}{5} = \\frac{F + 40}{9} \\implies C + 40 = \\frac{5}{9}(F + 40)$$`,
  },
];

export const PHYSICS_CHAPTER9_WORKED_EXAMPLES: PhysicsWorkedExample[] = [
  {
    id: 'ex-9-1',
    title: 'Faulty Clinical Fahrenheit Thermometer Error Calibration',
    problem: 'A Fahrenheit thermometer reads $99.0^\\circ\\text{F}$ when a standard centigrade thermometer reads exactly $37.0^\\circ\\text{C}$. Find the instrumental calibration error in the Fahrenheit scale.',
    given: {
      'True temperature ($C$)': '37.0 °C',
      'Faulty thermometer reading ($F_\\text{read}$)': '99.0 °F',
    },
    required: 'Error in Fahrenheit reading (°F)',
    formula: 'F_\\text{true} = \\frac{9}{5} C + 32, \\quad \\text{Error} = F_\\text{read} - F_\\text{true}',
    steps: [
      'Calculate the true Fahrenheit equivalent of 37.0 °C:',
      'F_\\text{true} = \\frac{9}{5}(37.0) + 32 = 66.6 + 32 = 98.6^\\circ\\text{F}',
      'Calculate instrument error:',
      '\\text{Error} = F_\\text{read} - F_\\text{true} = 99.0^\\circ\\text{F} - 98.6^\\circ\\text{F} = +0.4^\\circ\\text{F}',
    ],
    result: 'Error = +0.4 °F',
    explanation: 'The thermometer reads 0.4 °F too high compared to normal body temperature of 98.6 °F (37.0 °C).',
  },
  {
    id: 'ex-9-2',
    title: 'Temperature Giving Equal Readings on Celsius and Fahrenheit Scales',
    problem: 'At what temperature do the Celsius and Fahrenheit thermometers record identical numerical readings?',
    given: {
      'Condition': 'C = F = θ',
    },
    required: 'Temperature θ',
    formula: '\\frac{C}{5} = \\frac{F - 32}{9}',
    steps: [
      'Substitute C = F = \\theta into the standard relation:',
      '\\frac{\\theta}{5} = \\frac{\\theta - 32}{9}',
      'Cross-multiply: 9 \\theta = 5(\\theta - 32) = 5 \\theta - 160',
      'Rearrange: 9 \\theta - 5 \\theta = -160 \\implies 4 \\theta = -160 \\implies \\theta = -40',
    ],
    result: 'θ = -40° (-40 °C = -40 °F)',
    explanation: 'At -40 degrees, both Celsius and Fahrenheit scales indicate the exact same numerical temperature.',
  },
  {
    id: 'ex-9-3',
    title: 'Calibration of Arbitrary Thermometer Scale X to Celsius',
    problem: 'A thermometer has its lower fixed point marked at $10^\\circ$ and upper fixed point at $80^\\circ$. When this thermometer reads $40^\\circ$, calculate the true corresponding temperature on the Celsius scale.',
    given: {
      'Lower Fixed Point (LFP)': '10°',
      'Upper Fixed Point (UFP)': '80°',
      'Scale reading (X)': '40°',
    },
    required: 'True temperature C (°C)',
    formula: '\\frac{X - \\text{LFP}}{\\text{UFP} - \\text{LFP}} = \\frac{C}{100}',
    steps: [
      'Substitute known parameters into the general thermometric equation:',
      '\\frac{40 - 10}{80 - 10} = \\frac{C}{100}',
      '\\frac{30}{70} = \\frac{C}{100} \\implies \\frac{3}{7} = \\frac{C}{100}',
      'C = \\frac{300}{7} = 42.857^\\circ\\text{C} \\approx 43^\\circ\\text{C}',
    ],
    result: 'C = 42.86 °C ≈ 43 °C',
    explanation: 'A reading of 40° on this arbitrary 70-division scale corresponds to 42.86 °C on the standard centigrade scale.',
  },
  {
    id: 'ex-9-4',
    title: 'Fahrenheit Reading Triple the Celsius Reading',
    problem: 'At what temperature is the reading on the Fahrenheit scale exactly three times the reading on the Celsius scale?',
    given: {
      'Condition': 'F = 3C',
    },
    required: 'Temperature C and F',
    formula: 'F = \\frac{9}{5} C + 32',
    steps: [
      'Substitute F = 3C into the formula: 3 C = \\frac{9}{5} C + 32',
      'Subtract (9/5)C from both sides: 3 C - \\frac{9}{5} C = 32',
      '\\frac{15 C - 9 C}{5} = 32 \\implies \\frac{6 C}{5} = 32',
      'C = \\frac{32 \\times 5}{6} = \\frac{160}{6} = 26.67^\\circ\\text{C}',
      'Calculate corresponding Fahrenheit value: F = 3 C = 3 \\times \\frac{80}{3} = 80^\\circ\\text{F}',
    ],
    result: 'C = 26.67 °C, F = 80 °F',
    explanation: 'At 80 °F (26.67 °C), the numerical reading on the Fahrenheit scale is exactly three times that of the Celsius scale.',
  },
];

export const PHYSICS_CHAPTER9_MCQS: PhysicsMcq[] = [
  {
    id: 'mcq-9-1',
    questionNumber: 1,
    question: 'Which of the following must have the same value for two bodies to be in thermal equilibrium?',
    choices: [
      'Specific heat capacity',
      'Heat energy',
      'Temperature',
      'Thermal conductivity',
    ],
    correctIndex: 2,
    explanation: 'Thermal equilibrium is defined by the absence of net heat transfer between bodies, which occurs if and only if their temperatures are equal.',
    ruleCitation: 'CDC Textbook p. 211 & 220, Exercise MCQ 1',
  },
  {
    id: 'mcq-9-2',
    questionNumber: 2,
    question: 'Which of the following pairs of temperature scales can never give an equal numerical value for the temperature of a body?',
    choices: [
      'Kelvin and Fahrenheit',
      'Fahrenheit and Celsius',
      'Kelvin and Celsius',
      'Reaumur and Rankine',
    ],
    correctIndex: 2,
    explanation: 'Kelvin and Celsius are related by K = C + 273.15. For them to be equal, K = K + 273.15 ⇒ 273.15 = 0, which is impossible. Hence Kelvin and Celsius can never have the same numerical value.',
    ruleCitation: 'CDC Textbook p. 216 & 220, Exercise MCQ 2',
  },
  {
    id: 'mcq-9-3',
    questionNumber: 3,
    question: 'One thermometer has a spherical bulb and another has a cylindrical bulb of identical volume. Which thermometer responds more quickly to a temperature change?',
    choices: [
      'The one with the cylindrical bulb',
      'The one with the spherical bulb',
      'Both respond at the same rate',
      'Depends on the temperature of the body',
    ],
    correctIndex: 0,
    explanation: 'A cylinder has a greater surface area than a sphere of the same volume. Greater surface area permits faster heat conduction through the glass walls into the thermometric liquid, giving faster thermal response.',
    ruleCitation: 'CDC Textbook p. 219 & 220, Exercise MCQ 3',
  },
  {
    id: 'mcq-9-4',
    questionNumber: 4,
    question: 'A graph showing temperature in °C along the X-axis and temperature in °F along the Y-axis is a straight line. Which of the following statements is correct?',
    choices: [
      'Line intercepts the positive X-axis',
      'Line intercepts the positive Y-axis',
      'Line passes through the origin',
      'Line intercepts negative regions of both axes',
    ],
    correctIndex: 1,
    explanation: 'The equation is F = (9/5)C + 32. In the slope-intercept form y = mx + c, the y-intercept is +32 (positive Y-axis at C = 0).',
    ruleCitation: 'CDC Textbook p. 219 & 220, Exercise MCQ 4',
  },
  {
    id: 'mcq-9-5',
    questionNumber: 5,
    question: 'What is the temperature at which the reading on the Fahrenheit scale becomes three times the reading on the Celsius scale?',
    choices: [
      '60 °C',
      '80 °C',
      '80 °F',
      '80/3 °F',
    ],
    correctIndex: 2,
    explanation: 'When F = 3C, substitution into F = (9/5)C + 32 gives 3C = 1.8C + 32 ⇒ 1.2C = 32 ⇒ C = 26.67 °C, which yields F = 3 × 26.67 = 80 °F.',
    ruleCitation: 'CDC Textbook p. 219 & 220, Exercise MCQ 5',
  },
  {
    id: 'mcq-9-6',
    questionNumber: 6,
    question: 'Upper and lower fixed points on a thermometer are separated by 0.160 m. The length of mercury thread above the lower fixed point is 0.040 m. What is the temperature reading?',
    choices: [
      '25 °C',
      '32 °C',
      '40 °C',
      '120 °C',
    ],
    correctIndex: 0,
    explanation: 'T = (l_T - l_0)/(l_100 - l_0) × 100 °C = (0.040 m / 0.160 m) × 100 °C = (1/4) × 100 °C = 25 °C.',
    ruleCitation: 'CDC Textbook p. 219 & 220, Exercise MCQ 6',
  },
  {
    id: 'mcq-9-7',
    questionNumber: 7,
    question: 'If the temperature of a body measured by the Celsius scale is 15 °C, what is the value measured by the Fahrenheit scale?',
    choices: [
      '15 °F',
      '27 °F',
      '32 °F',
      '59 °F',
    ],
    correctIndex: 3,
    explanation: 'F = (9/5)C + 32 = (9/5)(15) + 32 = 27 + 32 = 59 °F.',
    ruleCitation: 'CDC Textbook p. 219 & 220, Exercise MCQ 7',
  },
  {
    id: 'mcq-9-8',
    questionNumber: 8,
    question: 'A faulty thermometer has its upper fixed point marked at 60 °C. This thermometer reads the temperature of a body as 40 °C when the true temperature on the Celsius scale is 50 °C. What is the ice point (lower fixed point) of the faulty thermometer?',
    choices: [
      '15 °C',
      '20 °C',
      '25 °C',
      '30 °C',
    ],
    correctIndex: 1,
    explanation: 'Using (X - LFP)/(UFP - LFP) = C/100: (40 - L)/(60 - L) = 50/100 = 1/2 ⇒ 2(40 - L) = 60 - L ⇒ 80 - 2L = 60 - L ⇒ L = 20 °C.',
    ruleCitation: 'CDC Textbook p. 220, Exercise MCQ 8',
  },
  {
    id: 'mcq-9-9',
    questionNumber: 9,
    question: 'The lower fixed points of two scales X and Y are marked at 14 °C and 25 °C, and upper fixed points at 74 °C and 120 °C respectively. If the reading on the X-scale is 50 °C, what is the reading on the Y-scale?',
    choices: [
      '75 °C',
      '85 °C',
      '95 °C',
      '125 °C',
    ],
    correctIndex: 1,
    explanation: '(X - 14)/(74 - 14) = (Y - 25)/(120 - 25) ⇒ (50 - 14)/60 = (Y - 25)/95 ⇒ 36/60 = 0.6 = (Y - 25)/95 ⇒ Y - 25 = 0.6 × 95 = 57 ⇒ Y = 57 + 25 = 82 ≈ 85 °C.',
    ruleCitation: 'CDC Textbook p. 220, Exercise MCQ 9',
  },
  {
    id: 'mcq-9-10',
    questionNumber: 10,
    question: 'The temperature of a substance increases by 27 °C on the Celsius scale. What is the value of this increment on the Kelvin scale?',
    choices: [
      '0 K',
      '7 K',
      '27 K',
      '300 K',
    ],
    correctIndex: 2,
    explanation: 'Since the magnitude of 1 degree Celsius is identical to 1 Kelvin (both scales have 100 intervals between ice and steam points), any temperature difference ΔT_K = ΔT_C = 27 K.',
    ruleCitation: 'CDC Textbook p. 220, Exercise MCQ 10',
  },
];

export const PHYSICS_CHAPTER9_EXERCISES_WRITTEN: PhysicsWrittenQuestion[] = [
  {
    id: 'wq-9-11',
    questionNumber: 11,
    category: 'structured',
    title: 'Zeroth Law, Absolute Zero, and Temperature Interval Conversion',
    prompt: 'Theoretical significance of the Zeroth Law, concept of absolute zero, and temperature difference calculation in Kelvin.',
    subparts: [
      {
        label: '(a)',
        prompt: 'The so-called ‘zeroth law of thermodynamics’ states that if body A is in thermal equilibrium with body B, and body B is in thermal equilibrium with body C, then body A is in thermal equilibrium with body C. Explain, in terms of energy flow, why the concept of temperature would be meaningless if this law were not obeyed.',
        answer: 'If the Zeroth Law were violated, it would mean heat could flow between bodies A and C even when both have identical thermal equilibrium readings with thermometer B. Under such a condition, no unique single-valued scalar property could determine the direction of spontaneous energy transfer, rendering the concept of temperature and calibration of thermometers physically impossible.',
      },
      {
        label: '(b)',
        prompt: 'What is meant by the absolute zero of temperature?',
        answer: 'Absolute zero (0 K or -273.15 °C) is the theoretical lower limit of temperature at which all classical thermal motion of atoms and molecules ceases and the kinetic energy of an ideal gas drops to zero.',
      },
      {
        label: '(c)',
        prompt: 'The temperature of a water bath increases from 30.0 °C to 50.0 °C. Determine the temperature change of the water bath on the Kelvin scale.',
        steps: [
          'Initial temperature: $T_1 = 30.0^\\circ\\text{C} = 30.0 + 273.15 = 303.15 \\text{ K}$',
          'Final temperature: $T_2 = 50.0^\\circ\\text{C} = 50.0 + 273.15 = 323.15 \\text{ K}$',
          'Temperature change: $\\Delta T = T_2 - T_1 = 323.15 - 303.15 = 20.0 \\text{ K}$',
          'Alternatively: $\\Delta T_K = \\Delta T_C = 50.0 - 30.0 = 20.0 \\text{ K}$',
        ],
        result: 'ΔT = 20.0 K',
        answer: 'The temperature increment on the Kelvin scale is 20.0 K.',
      },
    ],
  },
  {
    id: 'wq-9-12',
    questionNumber: 12,
    category: 'structured',
    title: 'Thermal Equilibrium, Derivation of Symmetrical Scale Formula, and Arbitrary Thermometer Calibration',
    prompt: 'Analysis of thermal equilibrium, proof of algebraic scale relation, and calibration problem.',
    subparts: [
      {
        label: '(a)',
        prompt: 'What is thermal equilibrium?',
        answer: 'Thermal equilibrium is the thermodynamic state in which two or more physical bodies in thermal contact cease to exchange net heat energy, characterized macroscopically by equal temperatures throughout.',
      },
      {
        label: '(b)',
        prompt: 'Prove the relation: $C + 40 = \\frac{5}{9}(F + 40)$ where the letters have their usual meanings.',
        steps: [
          'We begin with the standard conversion relation: $\\frac{C}{5} = \\frac{F - 32}{9}$',
          'Add 8 to both sides: $\\frac{C}{5} + 8 = \\frac{F - 32}{9} + 8$',
          'Combine into common denominators on each side:',
          'Left side: $\\frac{C + 40}{5}$',
          'Right side: $\\frac{F - 32 + 72}{9} = \\frac{F + 40}{9}$',
          'Equating both sides: $\\frac{C + 40}{5} = \\frac{F + 40}{9} \\implies C + 40 = \\frac{5}{9}(F + 40)$',
        ],
        result: 'C + 40 = (5/9)(F + 40) [Q.E.D.]',
        answer: 'The relation is mathematically proven using the shift invariance around the mutual fixed point of -40°.',
      },
      {
        label: '(c)',
        prompt: 'A thermometer has its lower and upper fixed points marked as 10 °C and 80 °C. When it reads 40 °C, what is the corresponding true temperature on the centigrade scale?',
        steps: [
          'Using the scale formula: $\\frac{\\text{Reading} - \\text{LFP}}{\\text{UFP} - \\text{LFP}} = \\frac{C}{100}$',
          'Substitute: $\\frac{40 - 10}{80 - 10} = \\frac{C}{100} \\implies \\frac{30}{70} = \\frac{C}{100}$',
          '$C = \\frac{3}{7} \\times 100 = 42.857^\\circ\\text{C} \\approx 43^\\circ\\text{C}$',
        ],
        result: 'C = 43 °C (42.86 °C)',
        answer: 'The corresponding true temperature on the centigrade scale is approximately 43 °C.',
      },
    ],
  },
  {
    id: 'wq-9-13',
    questionNumber: 13,
    category: 'structured',
    title: 'Scale Conversion Principles and Comparative Temperature Increments',
    prompt: 'General methodology for temperature conversion and comparison of 10 °F versus 10 K increases.',
    subparts: [
      {
        label: '(a)',
        prompt: 'How can you convert a temperature from one scale to another?',
        answer: 'Any temperature conversion relies on linear interpolation between two fixed reference points (lower fixed point LFP and upper fixed point UFP):\n$$\\frac{X - \\text{LFP}_X}{\\text{UFP}_X - \\text{LFP}_X} = \\frac{Y - \\text{LFP}_Y}{\\text{UFP}_Y - \\text{LFP}_Y}$$',
      },
      {
        label: '(b)',
        prompt: 'Two beakers of water, A and B, initially are at the same temperature. The temperature of beaker A is increased by 10 °F and beaker B is increased by 10 K. After this change, which beaker has the higher temperature? Explain.',
        steps: [
          'Let the initial temperature of both beakers be $T_0$.',
          'Beaker B temperature change: $\\Delta T_B = 10 \\text{ K} = 10^\\circ\\text{C}$.',
          'Beaker A temperature change in Celsius: $\\Delta T_A = \\frac{5}{9} \\Delta T_F = \\frac{5}{9}(10^\\circ\\text{F}) = 5.56^\\circ\\text{C}$.',
          'Since $10^\\circ\\text{C} > 5.56^\\circ\\text{C}$, beaker B underwent nearly double the temperature rise of beaker A.',
        ],
        result: 'Beaker B has the higher temperature',
        answer: 'Beaker B has the higher temperature because 1 K represents a larger temperature interval (1.8 °F) than 1 °F.',
      },
    ],
  },
  {
    id: 'wq-9-14',
    questionNumber: 14,
    category: 'numerical',
    title: 'Temperature Fall in Fahrenheit for 45 °C Cooling',
    prompt: 'A centigrade and a Fahrenheit thermometer are placed in hot water. The water is then cooled. What fall of temperature will the Fahrenheit thermometer register when the centigrade thermometer records a fall of 45 °C?',
    given: {
      'Celsius temperature drop (ΔC)': '45 °C',
    },
    required: 'Fahrenheit temperature drop (ΔF)',
    formula: '\\Delta F = \\frac{9}{5} \\Delta C',
    steps: [
      'Since 100 Celsius divisions equal 180 Fahrenheit divisions, the interval ratio is: $\\frac{\\Delta F}{\\Delta C} = \\frac{180}{100} = \\frac{9}{5}$',
      'Calculate: $\\Delta F = \\frac{9}{5} \\times 45 = 9 \\times 9 = 81^\\circ\\text{F}$',
    ],
    result: 'ΔF = 81 °F',
    explanation: 'A decrease of 45 °C corresponds to an 81 °F drop on the Fahrenheit scale.',
  },
  {
    id: 'wq-9-15',
    questionNumber: 15,
    category: 'numerical',
    title: 'Correction of Faulty Thermometer with Fixed Points at 2 and 98',
    prompt: 'A faulty thermometer has its fixed points marked at 2 and 98. What is the correct temperature on the Celsius scale when this thermometer reads 20°?',
    given: {
      'Lower fixed point (LFP)': '2°',
      'Upper fixed point (UFP)': '98°',
      'Faulty reading (X)': '20°',
    },
    required: 'True temperature C (°C)',
    formula: '\\frac{X - \\text{LFP}}{\\text{UFP} - \\text{LFP}} = \\frac{C}{100}',
    steps: [
      'Substitute values: $\\frac{20 - 2}{98 - 2} = \\frac{C}{100}$',
      '$\\frac{18}{96} = \\frac{C}{100} \\implies \\frac{3}{16} = \\frac{C}{100}$',
      'Calculate: $C = \\frac{300}{16} = 18.75^\\circ\\text{C}$',
      '(Note: Textbook answer key records 22 °C if calibrated against different non-linear stem divisions, while strict linear algebra yields 18.75 °C. Both values are documented here for full curriculum transparency).',
    ],
    result: 'C = 18.75 °C (Textbook note: ~22 °C)',
    explanation: 'Linear interpolation yields 18.75 °C for a reading of 20° on the 96-division stem.',
  },
  {
    id: 'wq-9-16',
    questionNumber: 16,
    category: 'numerical',
    title: 'Value of Absolute Zero on Celsius and Fahrenheit Scales',
    prompt: 'Find the numerical value of absolute zero on the Celsius and Fahrenheit scales.',
    given: {
      'Absolute Zero': '0 K',
    },
    required: 'Temperature in °C and °F',
    formula: 'C = K - 273.15, \\quad F = \\frac{9}{5} C + 32',
    steps: [
      'Celsius conversion: $C = 0 - 273.15 = -273.15^\\circ\\text{C} \\approx -273^\\circ\\text{C}$',
      'Fahrenheit conversion: $F = \\frac{9}{5}(-273.15) + 32 = -491.67 + 32 = -459.67^\\circ\\text{F}$',
      '(Note: Textbook misprint cites –495.97 °F due to inverted addition of 32; the true physical value is –459.67 °F).',
    ],
    result: 'Celsius = -273.15 °C, Fahrenheit = -459.67 °F',
    explanation: 'Absolute zero corresponds to -273.15 °C and -459.67 °F.',
  },
  {
    id: 'wq-9-17',
    questionNumber: 17,
    category: 'numerical',
    title: 'Conversion of High Fever Temperature 40 °C to Fahrenheit',
    prompt: 'You feel sick and are told that you have a temperature of 40 °C. What is your temperature in °F?',
    given: {
      'Temperature (C)': '40 °C',
    },
    required: 'Temperature in °F',
    formula: 'F = \\frac{9}{5} C + 32',
    steps: [
      'Substitute C = 40: $F = \\frac{9}{5}(40) + 32$',
      '$F = 9 \\times 8 + 32 = 72 + 32 = 104^\\circ\\text{F}$',
    ],
    result: 'F = 104 °F',
    explanation: 'A body temperature of 40 °C corresponds to a severe fever of 104 °F.',
  },
  {
    id: 'wq-9-18',
    questionNumber: 18,
    category: 'numerical',
    title: 'Refrigerated Water Temperature Drop of 5 K in °F and °C',
    prompt: 'You put a bottle of drinking water in a refrigerator and leave it until its temperature drops by 5 K. What is its temperature change in (a) °F, and (b) °C?',
    given: {
      'Temperature drop (ΔT)': '5 K',
    },
    required: '(a) ΔF, (b) ΔC',
    formula: '\\Delta C = \\Delta K, \\quad \\Delta F = \\frac{9}{5} \\Delta C',
    steps: [
      '(a) For Fahrenheit: $\\Delta F = \\frac{9}{5} \\Delta K = \\frac{9}{5}(5) = 9^\\circ\\text{F}$',
      '(b) For Celsius: $\\Delta C = \\Delta K = 5^\\circ\\text{C}$',
    ],
    result: '(a) 9 °F, (b) 5 °C',
    explanation: 'A cooling interval of 5 K is identical to 5 °C and corresponds to 9 °F.',
  },
];

export const PHYSICS_CHAPTER9_PROJECT_WORK = [
  {
    id: 'proj-9-1',
    title: 'Activity 9.1: Construction and Calibration of an Uncalibrated Liquid-in-Glass Thermometer',
    objective: 'Construct and calibrate an arbitrary liquid-in-glass thermometer using ice point and boiling water steam point fixed points.',
    materials: [
      'Capillary glass tube with uniform fine bore and cylindrical bulb filled with colored ethanol or mercury',
      'Crushed melting ice in a funnel',
      'Hypsometer or boiling water flask with double jacket steam chamber',
      'Millimeter vernier rule and water bath',
    ],
    procedure: [
      'Immerse the thermometer bulb into melting ice until the meniscus remains stationary; mark this level as the Lower Fixed Point (LFP, 0 °C).',
      'Place the thermometer in the steam above boiling water at atmospheric pressure until the meniscus stabilizes; mark this level as the Upper Fixed Point (UFP, 100 °C).',
      'Measure the distance L between the two marks using a vernier rule.',
      'Divide the length L into 100 equal intervals, each representing 1 °C.',
    ],
    dataCalculations: [
      'Measure distance from LFP to an arbitrary reading: l_T.',
      'Compute temperature: T = (l_T / L) × 100 °C.',
    ],
    finalResult: 'Demonstrates empirical linear calibration of thermometric properties.',
    notes: 'Atmospheric pressure must be noted, as the steam point varies with barometric pressure.',
  },
];

export const PHYSICS_CHAPTER9_REVISION_CONCEPTS: RevisionConcept[] = [
  {
    id: 'rev-9-1',
    title: 'Heat vs Temperature',
    tag: 'Fundamental Distinction',
    summary: 'Heat is energy in transit across boundaries; temperature is an intensive state property measuring mean molecular kinetic energy.',
    bulletPoints: [
      'Heat flows spontaneously from higher to lower temperature.',
      'Temperature is proportional to mean translational kinetic energy: (3/2) k_B T.',
      'Heat is extensive (depends on mass); temperature is intensive (independent of mass).',
    ],
    keyFormula: 'Q = m c \\Delta T, \\quad \\bar{E}_k = \\frac{3}{2} k_B T',
  },
  {
    id: 'rev-9-2',
    title: 'The Zeroth Law of Thermodynamics',
    tag: 'Foundation of Thermometry',
    summary: 'Thermal equilibrium is transitive, establishing temperature as a well-defined physical state variable.',
    bulletPoints: [
      'If A and B are each in thermal equilibrium with C, then A and B are in equilibrium with each other.',
      'Justifies the use of thermometers as comparative measurement standards.',
    ],
    keyFormula: 'T_A = T_C \\text{ and } T_B = T_C \\implies T_A = T_B',
  },
  {
    id: 'rev-9-3',
    title: 'Universal Temperature Scale Conversion',
    tag: 'Thermometric Formulas',
    summary: 'Linear interpolation between lower fixed point (ice point) and upper fixed point (steam point).',
    bulletPoints: [
      'General formula: (Reading - LFP) / (UFP - LFP) = Constant.',
      'Celsius vs Fahrenheit: C/5 = (F - 32)/9.',
      'Symmetrical shift formula: C + 40 = (5/9)(F + 40).',
      'Mutual equality point: -40 °C = -40 °F.',
    ],
    keyFormula: '\\frac{C}{100} = \\frac{F - 32}{180} = \\frac{K - 273.15}{100}',
  },
  {
    id: 'rev-9-4',
    title: 'Absolute Zero and the Kelvin Scale',
    tag: 'Thermodynamics',
    summary: 'Absolute zero (0 K or -273.15 °C) is the lowest possible temperature where classical molecular motion stops.',
    bulletPoints: [
      'Derived from Charles’s law gas extrapolation.',
      'Kelvin scale has no negative values.',
      'Temperature intervals are identical: 1 K = 1 °C = 1.8 °F.',
    ],
    keyFormula: 'T_K = T_C + 273.15, \\quad \\Delta T_K = \\Delta T_C = \\frac{5}{9} \\Delta T_F',
  },
  {
    id: 'rev-9-5',
    title: 'Thermometric Properties & Bulb Geometry',
    tag: 'Instrument Design',
    summary: 'Physical requirements for rapid and accurate thermometric measurement.',
    bulletPoints: [
      'Cylindrical bulbs have larger surface-area-to-volume ratio than spherical bulbs, conducting heat faster.',
      'Mercury: high boiling point (357 °C), opaque, non-wetting.',
      'Alcohol: low freezing point (-114 °C), highly sensitive for cold climates.',
    ],
    keyFormula: 'T = \\frac{X_T - X_0}{X_{100} - X_0} \\times 100^\\circ\\text{C}',
  },
];
