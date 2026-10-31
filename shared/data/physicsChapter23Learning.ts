/**
 * Comprehensive learning data for Grade 11 Physics Chapter 23: D.C. Circuits
 * Textbook pages 431-458
 */

export interface PhysicsNoteSection {
  id: string;
  title: string;
  content: string;
  keyTakeaways: string[];
}

export interface PhysicsWorkedExample {
  id: string;
  title: string;
  problem: string;
  given: Record<string, string>;
  formula: string;
  steps: string[];
  result: string;
  explanation: string;
}

export interface PhysicsMCQ {
  id: string;
  questionNumber: number;
  question: string;
  choices: string[];
  correctIndex: number;
  explanation: string;
}

export interface ExerciseSubpart {
  label: string;
  prompt: string;
  answer: string;
}

export interface PhysicsWrittenQuestion {
  id: string;
  questionNumber: number;
  category: 'Theoretical' | 'Numerical' | 'Conceptual';
  title: string;
  prompt: string;
  subparts?: ExerciseSubpart[];
  answer: string;
}

export interface PhysicsRevisionConcept {
  id: string;
  title: string;
  summary: string;
  formulae: string[];
}

export const PHYSICS_CHAPTER23_METADATA = {
  chapterNumber: 23,
  chapterId: 'g11-phy-c23',
  title: 'D.C. Circuits',
  subtitle: 'Electric Current, Drift Velocity, Ohm\'s Law, Kirchhoff\'s Laws, and Potential Dividers',
  curriculumArea: 'Electricity and Magnetism',
  sourcePages: '431–458',
};

export const PHYSICS_CHAPTER23_NOTES: PhysicsNoteSection[] = [
  {
    id: 'note-23-1',
    title: '1. Electric Current and Microscopic Drift Velocity',
    content: `**Electric current ($I$)** is defined as the net rate of flow of electric charge through a given cross-sectional area of a conductor:
$$I = \\frac{\\Delta Q}{\\Delta t}$$
The SI unit is the **ampere (A)** ($1\\text{ A} = 1\\text{ C}\\cdot\\text{s}^{-1}$), which is a fundamental SI base quantity.

### Microscopic Model of Electric Current:
Inside a metallic conductor, free conduction electrons undergo chaotic thermal motion with speeds $\\sim 10^5 - 10^6\\text{ m/s}$, frequently colliding with the vibrating lattice ions. When an external electric field $\\vec{E}$ is applied, an electrostatic force $\\vec{F} = -e\\vec{E}$ superimposes a slow, directed net migration termed the **mean drift velocity ($v_d$)**.

Let:
- $n$ = number density of charge carriers (carriers per unit volume, $\\text{m}^{-3}$)
- $A$ = cross-sectional area of conductor ($\\text{m}^2$)
- $q = e = 1.602 \\times 10^{-19}\\text{ C}$ = charge per carrier
- $v_d$ = mean drift speed ($\\text{m/s}$)

In time $\\Delta t$, the carriers advance through a length $\\Delta x = v_d \\Delta t$.
The volume swept out is $\\Delta V = A \\cdot v_d \\Delta t$.
The total number of carriers within this volume is $\\Delta N = n A v_d \\Delta t$.
The total charge passing through the cross-section is:
$$\\Delta Q = \\Delta N \\cdot q = n A v_d q \\Delta t$$
Dividing by $\\Delta t$ gives the fundamental **transport equation**:
$$I = n A v_d q$$
$$v_d = \\frac{I}{n A q}$$

In typical copper wires ($n \\approx 8.5 \\times 10^{28}\\text{ m}^{-3}$), the drift velocity is remarkably slow—often less than a fraction of a millimetre per second ($10^{-4}\\text{ m/s}$), even though the electrical signal propagates at nearly the speed of light ($c$).`,
    keyTakeaways: [
      'Electric current $I = \\Delta Q / \\Delta t$ is the rate of charge transfer.',
      'Microscopic current transport equation: $I = n A v_d q$.',
      'Drift velocity $v_d$ in metals is very slow ($\\\\sim 10^{-4}\\text{ m/s}$), while electric signals travel at relativistic speeds.',
    ],
  },
  {
    id: 'note-23-2',
    title: '2. Electromotive Force (EMF) and Potential Difference (p.d.)',
    content: `Although both are measured in volts ($1\\text{ V} = 1\\text{ J/C}$), EMF and potential difference describe opposite energy conversion processes:

1. **Electromotive Force (EMF, $\\varepsilon$):**
EMF represents the total energy converted from non-electrical forms (chemical in cells, mechanical in generators, light in solar panels) into electrical energy per unit coulomb of charge that passes through the source:
$$\\varepsilon = \\frac{W_{\\text{non-electrical} \\to \\text{electrical}}}{Q}$$

2. **Potential Difference (p.d., $V$):**
Potential difference represents the electrical energy converted into other forms (thermal energy in resistors, light in bulbs, mechanical work in motors) per unit coulomb of charge flowing between two points in a circuit:
$$V = \\frac{W_{\\text{electrical} \\to \\text{other}}}{Q}$$

3. **Internal Resistance ($r$) and Terminal Voltage ($V$):**
Every real source of EMF possesses an inherent internal resistance $r$ due to its internal chemicals and electrodes. When delivering a load current $I$:
$$\\varepsilon = V + I r = I R + I r = I(R + r)$$
The terminal potential difference across the battery terminals is:
$$V = \\varepsilon - I r$$
- When no current is drawn (open circuit, $I = 0$): $V = \\varepsilon$.
- When delivering current ($I > 0$): $V < \\varepsilon$ due to the internal "lost volts" ($I r$).`,
    keyTakeaways: [
      'EMF converts non-electrical energy to electrical energy; p.d. converts electrical energy to other forms.',
      'Terminal potential difference: $V = \\varepsilon - Ir$.',
      'On a $V$ vs $I$ graph, the y-intercept is EMF $\\varepsilon$ and the negative slope magnitude is internal resistance $r$.',
    ],
  },
  {
    id: 'note-23-3',
    title: '3. Ohm\'s Law and Electrical Characteristics',
    content: `### Ohm\'s Law:
Ohm\'s law states that the current $I$ passing through a metallic conductor is directly proportional to the potential difference $V$ maintained across its ends, provided physical conditions such as temperature and mechanical strain remain strictly constant:
$$I \\propto V \\implies V = I R$$
where $R$ is the electrical resistance in ohms ($\\Omega$).

### I-V Characteristics of Circuit Components:
- **Ohmic Conductor (Metallic wire at constant temperature):**
  A linear straight line through the origin ($I \\propto V$). Resistance $R = 1/\\text{gradient}$ is constant.
- **Filament Lamp (Non-Ohmic):**
  As current increases, Joule heating raises filament temperature, increasing lattice vibrations and electron scattering. Resistance rises with current, causing the $I-V$ curve to bend towards the voltage axis.
- **Semiconductor Diode:**
  Conducts minimal current under reverse bias (high resistance). In forward bias, current remains negligible until a threshold turn-on voltage ($\\approx 0.6\\text{ V}$ for Silicon), beyond which current rises exponentially with very low dynamic resistance.
- **Thermistor (NTC):**
  A Negative Temperature Coefficient thermistor shows resistance decreasing rapidly with increasing temperature, as thermal energy excites bound electrons into the conduction band ($n$ increases dramatically).
- **Light-Dependent Resistor (LDR):**
  Resistance drops from megaohms in darkness to a few hundred ohms under bright illumination due to photon-induced carrier generation.`,
    keyTakeaways: [
      'Ohm\'s law $V = IR$ holds strictly at constant temperature.',
      'Filament lamp resistance increases with temperature (concave toward V-axis).',
      'NTC thermistors and LDRs decrease resistance when subjected to heat and light, respectively.',
    ],
  },
  {
    id: 'note-23-4',
    title: '4. Resistivity and Temperature Coefficient of Resistance',
    content: `For a uniform conductor of length $L$ and cross-sectional area $A$, resistance obeys:
$$R \\propto L \\quad\\text{and}\\quad R \\propto \\frac{1}{A} \\implies R = \\rho \\frac{L}{A}$$

where $\\rho$ is the **electrical resistivity** of the material, measured in ohm-metres ($\\Omega\\cdot\\text{m}$).
$$\\rho = \\frac{R A}{L}$$
Conductivity $\\sigma$ is the reciprocal of resistivity: $\\sigma = 1/\\rho$ in Siemens per metre ($\\text{S/m}$).

### Temperature Dependence:
For metallic conductors, resistivity increases with temperature according to:
$$\\rho_T = \\rho_0 [1 + \\alpha(T - T_0)]$$
$$R_T = R_0 [1 + \\alpha(T - T_0)]$$
where $\\alpha$ is the **temperature coefficient of resistance** ($\\text{K}^{-1}$ or $^{\\circ}\\text{C}^{-1}$).
- For pure metals: $\\alpha > 0$ (positive, typically $\\sim +0.004\\text{ K}^{-1}$).
- For semiconductors and insulators: $\\alpha < 0$ (negative, as carrier concentration $n$ increases exponentially with $T$).
- For standard alloys like Nichrome, Constantan, and Manganin: $\\alpha$ is negligible, making them ideal for standard resistors and bridge circuits.`,
    keyTakeaways: [
      'Resistance depends on dimensions ($R = \\rho L / A$), whereas resistivity $\\rho$ is an intrinsic material property.',
      'Temperature variation: $R_T = R_0(1 + \\alpha \\Delta T)$.',
      'Metals have positive $\\alpha$; semiconductors and thermistors have negative $\\alpha$.',
    ],
  },
  {
    id: 'note-23-5',
    title: '5. Resistors in Series and Parallel Combinations',
    content: `### Resistors in Series:
When resistors are connected end-to-end:
- **Current:** The current $I$ passing through each resistor is identical:
$$I_1 = I_2 = \\dots = I$$
- **Voltage:** Total potential difference across the chain is the sum of individual voltage drops:
$$V = V_1 + V_2 + \\dots = I R_1 + I R_2 + \\dots$$
- **Equivalent Resistance:**
$$R_{\\text{series}} = R_1 + R_2 + R_3 + \\dots$$

---

### Resistors in Parallel:
When resistors are connected across the same pair of nodes:
- **Voltage:** The potential difference $V$ across each branch is identical:
$$V_1 = V_2 = \\dots = V$$
- **Current:** By Kirchhoff\'s current law, the total supply current splits across the branches:
$$I = I_1 + I_2 + \\dots = \\frac{V}{R_1} + \\frac{V}{R_2} + \\dots$$
- **Equivalent Resistance:**
$$\\frac{1}{R_{\\text{parallel}}} = \\frac{1}{R_1} + \\frac{1}{R_2} + \\frac{1}{R_3} + \\dots$$
For two resistors in parallel:
$$R_{\\text{parallel}} = \\frac{R_1 R_2}{R_1 + R_2}$$
The equivalent parallel resistance is always smaller than the smallest branch resistor.`,
    keyTakeaways: [
      'Series: Currents are identical; equivalent resistance $R_s = \\sum R_i$ is larger than any single component.',
      'Parallel: Voltages are identical; equivalent resistance $R_p = \\frac{R_1 R_2}{R_1 + R_2}$ is smaller than the smallest branch.',
      'Current divides inversely proportional to branch resistance ($I_1 / I_2 = R_2 / R_1$).',
    ],
  },
  {
    id: 'note-23-6',
    title: '6. Potential Divider Circuits and Sensor Applications',
    content: `A **potential divider** is a simple circuit consisting of two or more resistors in series connected across an input voltage supply $V_{\\text{in}}$, designed to tap off a fraction of the voltage as an output $V_{\\text{out}}$.

### Potential Divider Formula:
Consider two resistors $R_1$ and $R_2$ connected in series across $V_{\\text{in}}$:
- Circuit current: $I = \\frac{V_{\\text{in}}}{R_1 + R_2}$
- Output voltage across $R_2$:
$$V_{\\text{out}} = I R_2 = \\left(\\frac{R_2}{R_1 + R_2}\\right) V_{\\text{in}}$$
Similarly, the output across $R_1$ is $V_1 = \\left(\\frac{R_1}{R_1 + R_2}\\right) V_{\\text{in}}$.

### Potential Dividers as Electronic Sensors:
By replacing one of the fixed resistors with an environment-sensitive transducer, the divider produces an output voltage that varies dynamically with environmental stimuli:
1. **Light Sensor (LDR Divider):**
   When ambient light dims, LDR resistance increases dramatically, raising the potential difference across it. This rising voltage triggers a switching transistor or comparator to switch on street lights or nocturnal garden lamps automatically.
2. **Temperature Sensor (Thermistor Divider):**
   Using an NTC thermistor, rising temperature decreases resistance, causing the voltage across the fixed series resistor to increase, activating an electric cooling fan or climate alarm.`,
    keyTakeaways: [
      'Potential divider relation: $V_{\\text{out}} = \\frac{R_2}{R_1 + R_2} V_{\\text{in}}$.',
      'The ratio of voltage drops equals the ratio of resistances: $V_1 / V_2 = R_1 / R_2$.',
      'Transducer-based potential dividers convert changes in physical quantities (temperature, light, strain) into calibrated electrical voltages.',
    ],
  },
  {
    id: 'note-23-7',
    title: '7. Electrical Energy, Power, and Joule Heating',
    content: `When a current $I$ passes through a circuit component across a potential difference $V$ for time $t$:
1. **Electrical Work and Energy ($W$):**
$$W = Q V = (I t) V = V I t$$

2. **Electrical Power ($P$):**
The rate of energy delivery is:
$$P = \\frac{W}{t} = V I$$
Using Ohm\'s law ($V = IR$ or $I = V/R$), power dissipated as heat in a resistor of resistance $R$ is:
$$P = V I = I^2 R = \\frac{V^2}{R}$$

3. **Joule\'s Law of Heating:**
The thermal heat $H$ generated in a conductor is proportional to the square of current, the resistance, and duration:
$$H = I^2 R t\\quad\\text{Joules}$$

4. **Maximum Power Transfer Theorem:**
A source with internal resistance $r$ delivers maximum power to an external load resistor $R$ when the load resistance equals the source internal resistance:
$$R_{\\text{load}} = r$$
Under this matched condition, the maximum power output is $P_{\\text{max}} = \\frac{\\varepsilon^2}{4r}$ with an efficiency of $50\\%$.`,
    keyTakeaways: [
      'Power formulations: $P = VI = I^2 R = V^2 / R$.',
      'Joule heat dissipated is $H = I^2 R t$.',
      'Maximum power transfer occurs when load resistance matches internal resistance ($R = r$).',
    ],
  },
];

export const PHYSICS_CHAPTER23_WORKED_EXAMPLES: PhysicsWorkedExample[] = [
  {
    id: 'ex-23-1',
    title: 'Drift Velocity in Tungsten Filament and Connecting Copper Leads',
    problem: 'A light bulb circuit draws a current of $0.25\\text{ A}$. The tungsten lamp filament has a diameter of $0.025\\text{ mm}$ and electron density $n_w = 4.0 \\times 10^{28}\\text{ m}^{-3}$. The connecting copper lead wire has a diameter of $0.72\\text{ mm}$ and electron density $n_c = 8.0 \\times 10^{28}\\text{ m}^{-3}$. Calculate the mean drift velocity of electrons in: (a) the tungsten filament, and (b) the copper leads.',
    given: {
      'Current ($I$)': '0.25 A',
      'Tungsten diameter ($d_w$)': '0.025 mm = 2.5 × 10^-5 m',
      'Tungsten electron density ($n_w$)': '4.0 × 10^28 m^-3',
      'Copper diameter ($d_c$)': '0.72 mm = 7.2 × 10^-4 m',
      'Copper electron density ($n_c$)': '8.0 × 10^28 m^-3',
      'Elementary charge ($e$)': '1.60 × 10^-19 C',
    },
    formula: 'v_d = \\frac{I}{n A e} = \\frac{4 I}{n \\pi d^2 e}',
    steps: [
      'Step 1: Calculate drift velocity in the tungsten filament:',
      'Cross-sectional area $A_w = \\frac{\\pi d_w^2}{4} = \\frac{\\pi (2.5 \\times 10^{-5})^2}{4} = 4.909 \\times 10^{-10}\\text{ m}^2$.',
      '$$v_{d,w} = \\frac{0.25}{(4.0 \\times 10^{28})(4.909 \\times 10^{-10})(1.60 \\times 10^{-19})} = \\frac{0.25}{3.142 \\times 10^0} = 7.96 \\times 10^{-2}\\text{ m/s} \\approx 80\\text{ mm/s}$$.',
      'Step 2: Calculate drift velocity in the copper lead wire:',
      'Cross-sectional area $A_c = \\frac{\\pi (7.2 \\times 10^{-4})^2}{4} = 4.072 \\times 10^{-7}\\text{ m}^2$.',
      '$$v_{d,c} = \\frac{0.25}{(8.0 \\times 10^{28})(4.072 \\times 10^{-7})(1.60 \\times 10^{-19})} = \\frac{0.25}{5.212 \\times 10^3} = 4.80 \\times 10^{-5}\\text{ m/s} = 0.048\\text{ mm/s}$$.',
    ],
    result: '(a) v_d(tungsten) ≈ 80 mm/s, (b) v_d(copper) ≈ 0.048 mm/s',
    explanation: 'Due to the extremely narrow filament cross-section ($A_w \\ll A_c$), electrons must drift over 1600 times faster in the lamp filament than in the thick supply leads to maintain current continuity.',
  },
  {
    id: 'ex-23-2',
    title: 'Potential Difference of an Electric Kettle from Energy and Current',
    problem: 'An electric kettle operating at a steady current of $12.5\\text{ A}$ produces $540\\text{ kJ}$ of thermal energy in $3.0\\text{ minutes}$. Calculate the electric potential difference across the heating element.',
    given: {
      'Current ($I$)': '12.5 A',
      'Thermal energy ($W$)': '540 kJ = 5.4 × 10^5 J',
      'Time interval ($t$)': '3.0 min = 180 s',
    },
    formula: 'V = \\frac{W}{Q} = \\frac{W}{I t}',
    steps: [
      'Step 1: Calculate the total electric charge that passed through the heating element:',
      '$$Q = I \\cdot t = (12.5\\text{ A}) \\times (180\\text{ s}) = 2250\\text{ C}$$.',
      'Step 2: Use the definition of potential difference as energy converted per unit charge:',
      '$$V = \\frac{W}{Q} = \\frac{5.4 \\times 10^5\\text{ J}}{2250\\text{ C}} = 240\\text{ V}$$.',
    ],
    result: 'V = 240 V',
    explanation: 'A potential difference of 240 volts converts 240 joules of electrical energy into thermal heat per coulomb of passing charge.',
  },
  {
    id: 'ex-23-3',
    title: 'Resistivity and Resistance Calculation for Nichrome Wire',
    problem: 'A spool of uniform Nichrome wire has a length of $2.5\\text{ m}$ and cross-sectional area $0.50\\text{ mm}^2$. If the resistivity of Nichrome is $1.10 \\times 10^{-6}\\ \\Omega\\cdot\\text{m}$, calculate the total electrical resistance of the wire.',
    given: {
      'Length ($L$)': '2.5 m',
      'Cross-sectional area ($A$)': '0.50 mm² = 5.0 × 10^-7 m²',
      'Resistivity ($\\rho$)': '1.10 × 10^-6 Ω·m',
    },
    formula: 'R = \\rho \\frac{L}{A}',
    steps: [
      'Confirm all units in standard SI: $L = 2.5\\text{ m}$, $A = 0.50 \\times 10^{-6}\\text{ m}^2 = 5.0 \\times 10^{-7}\\text{ m}^2$.',
      'Substitute into the resistance-resistivity formula:',
      '$$R = (1.10 \\times 10^{-6}\\ \\Omega\\cdot\\text{m}) \\times \\frac{2.5\\text{ m}}{5.0 \\times 10^{-7}\\text{ m}^2}$$.',
      '$$R = \\frac{2.75 \\times 10^{-6}}{5.0 \\times 10^{-7}} = 5.5\\ \\Omega$$.',
    ],
    result: 'R = 5.5 Ω',
    explanation: 'High resistivity makes Nichrome wire particularly well-suited for compact heating elements and wirewound rheostats.',
  },
  {
    id: 'ex-23-4',
    title: 'Output Voltage Calculation in a Light-Sensor Potential Divider',
    problem: 'A potential divider circuit consists of a fixed resistor $R_1 = 10\\text{ k}\\Omega$ connected in series with a light-dependent resistor (LDR) $R_2$ across a $9.0\\text{ V}$ DC supply. Calculate the output voltage across the LDR when: (a) in bright sunlight where $R_2 = 500\\ \\Omega$, and (b) in dark moonlight where $R_2 = 40\\text{ k}\\Omega$.',
    given: {
      'Supply voltage ($V_{\\text{in}}$)': '9.0 V',
      'Fixed resistor ($R_1$)': '10 kΩ = 10,000 Ω',
      'LDR light resistance ($R_{2,\\text{light}}$)': '500 Ω',
      'LDR dark resistance ($R_{2,\\text{dark}}$)': '40 kΩ = 40,000 Ω',
    },
    formula: 'V_{\\text{out}} = \\left(\\frac{R_2}{R_1 + R_2}\\right) V_{\\text{in}}',
    steps: [
      'Part (a): In bright sunlight ($R_2 = 500\\ \\Omega$):',
      '$$V_{\\text{out}} = \\left(\\frac{500}{10000 + 500}\\right) \\times 9.0\\text{ V} = \\left(\\frac{500}{10500}\\right) \\times 9.0 = 0.429\\text{ V} \\approx 0.43\\text{ V}$$.',
      'Part (b): In darkness ($R_2 = 40\\text{ k}\\Omega$):',
      '$$V_{\\text{out}} = \\left(\\frac{40000}{10000 + 40000}\\right) \\times 9.0\\text{ V} = \\left(\\frac{40000}{50000}\\right) \\times 9.0 = 0.80 \\times 9.0 = 7.2\\text{ V}$$.',
    ],
    result: '(a) V_out(light) = 0.43 V, (b) V_out(dark) = 7.2 V',
    explanation: 'The output voltage swings dramatically from 0.43 V up to 7.2 V as illumination decreases, providing a reliable trigger signal for twilight lighting relays.',
  },
  {
    id: 'ex-23-5',
    title: 'Determination of Cell EMF and Internal Resistance',
    problem: 'When a cell is connected across an external load resistor of $4.0\\ \\Omega$, a current of $0.80\\text{ A}$ flows. When the load resistor is replaced with an $8.0\\ \\Omega$ resistor, the current falls to $0.45\\text{ A}$. Calculate: (a) the internal resistance $r$, and (b) the electromotive force $\\varepsilon$ of the cell.',
    given: {
      'Condition 1': 'R_1 = 4.0 Ω, I_1 = 0.80 A',
      'Condition 2': 'R_2 = 8.0 Ω, I_2 = 0.45 A',
    },
    formula: '\\varepsilon = I(R + r)',
    steps: [
      'Set up the two circuit equations for the two external load conditions:',
      'Equation 1: $\\varepsilon = 0.80(4.0 + r) = 3.20 + 0.80 r$',
      'Equation 2: $\\varepsilon = 0.45(8.0 + r) = 3.60 + 0.45 r$',
      'Equate both expressions for $\\varepsilon$:',
      '$$3.20 + 0.80 r = 3.60 + 0.45 r$$.',
      'Rearrange terms: $0.80 r - 0.45 r = 3.60 - 3.20 \\implies 0.35 r = 0.40$.',
      '$$r = \\frac{0.40}{0.35} = 1.143\\ \\Omega \\approx 1.14\\ \\Omega$$.',
      'Substitute $r$ back into Equation 1 to find $\\varepsilon$:',
      '$$\\varepsilon = 3.20 + 0.80(1.143) = 3.20 + 0.914 = 4.114\\text{ V} \\approx 4.11\\text{ V}$$.',
    ],
    result: '(a) r = 1.14 Ω, (b) ε = 4.11 V',
    explanation: 'Solving simultaneous circuit loop equations demonstrates that the terminal voltage falls under higher current load due to internal voltage drop across r.',
  },
];

export const PHYSICS_CHAPTER23_MCQS: PhysicsMCQ[] = [
  {
    id: 'mcq-23-1',
    questionNumber: 1,
    question: 'Four resistors of resistances $1.0\\ \\Omega$, $2.0\\ \\Omega$, $3.0\\ \\Omega$, and $4.0\\ \\Omega$ are connected such that the $2.0\\ \\Omega, 3.0\\ \\Omega, 4.0\\ \\Omega$ are in series ($9.0\\ \\Omega$ branch) in parallel with the $1.0\\ \\Omega$ resistor, and a battery is connected across the network. If $I_0$ is the total battery current and $I_1$ is the current through the $4.0\\ \\Omega$ resistor, which one gives the ratio $I_0 / I_1$?',
    choices: [
      '0.1',
      '0.5',
      '1.5',
      '10',
    ],
    correctIndex: 3, // Option D: 10
    explanation: 'The branch containing the $4.0\\ \\Omega$ resistor has total resistance $R_{\\text{branch}} = 2.0 + 3.0 + 4.0 = 9.0\\ \\Omega$. This branch is in parallel with the $1.0\\ \\Omega$ resistor. Since voltages are equal: $I_{\\text{branch}} \\times 9.0 = I_{\\text{other}} \\times 1.0 \\implies I_{\\text{other}} = 9 I_1$. Total battery current is $I_0 = I_1 + I_{\\text{other}} = I_1 + 9 I_1 = 10 I_1$. Therefore, the ratio $I_0 / I_1 = 10$. Hence, option D is correct.',
  },
  {
    id: 'mcq-23-2',
    questionNumber: 2,
    question: 'Four different types of lamps produce the same brightness: filament (60 W), fluorescent (12 W), halogen (48 W), and LED (6 W). Which type of lamp has the greatest energy efficiency?',
    choices: [
      'Filament lamp',
      'Fluorescent lamp',
      'Halogen lamp',
      'LED lamp',
    ],
    correctIndex: 3, // Option D: LED
    explanation: 'Efficiency $\\eta = \\frac{\\text{Useful Light Output}}{\\text{Total Electrical Power Input}}$. Since all lamps produce the identical luminous brightness (same useful output), the lamp consuming the least input electrical power (LED at only 6 W) has the greatest efficiency.',
  },
  {
    id: 'mcq-23-3',
    questionNumber: 3,
    question: 'In a DC circuit, a battery converts an amount $E$ of chemical energy into electrical energy when charge $Q$ passes through a resistor in time $t$. Which expressions give the e.m.f. of the battery and the current in the resistor?',
    choices: [
      'EMF = E · Q, Current = Q / t',
      'EMF = E / Q, Current = Q · t',
      'EMF = E / Q, Current = Q / t',
      'EMF = E · Q, Current = Q · t',
    ],
    correctIndex: 2, // Option C: EMF = E/Q, Current = Q/t
    explanation: 'By definition, electromotive force is energy converted per unit charge: $\\varepsilon = E / Q$. Electric current is the rate of charge flow: $I = Q / t$.',
  },
  {
    id: 'mcq-23-4',
    questionNumber: 4,
    question: 'A lightning strike lasts a time $t$. During the strike, electrons are discharged to Earth creating a steady average current $I$. What is the expression for the total number of electrons discharged to the Earth?',
    choices: [
      'I · t / e',
      'I / (t · e)',
      'e / (I · t)',
      '(t · e) / I',
    ],
    correctIndex: 0, // Option A: I*t / e
    explanation: 'Total charge transferred is $Q = I \\cdot t$. Since charge is quantized as $Q = n e$, the total number of electrons is $n = \\frac{Q}{e} = \\frac{I t}{e}$.',
  },
  {
    id: 'mcq-23-5',
    questionNumber: 5,
    question: 'The combined resistance $R$ of two resistors $R_1$ and $R_2$ in parallel is given by $\\frac{1}{R} = \\frac{1}{R_1} + \\frac{1}{R_2}$. Which statement is fundamentally used in the physical derivation of this formula?',
    choices: [
      'The currents through the two resistors are equal.',
      'The potential difference across each resistor is the same.',
      'The supply current is split in the same ratio as their resistances.',
      'The total power dissipated is the sum of separate powers.',
    ],
    correctIndex: 1, // Option B: Potential difference across each is the same
    explanation: 'In parallel combination, both branches share the same pair of common nodes; hence, the potential difference $V$ across each branch resistor is identical ($V_1 = V_2 = V$). This allows substituting $I = I_1 + I_2 \\implies V/R = V/R_1 + V/R_2$.',
  },
  {
    id: 'mcq-23-6',
    questionNumber: 6,
    question: 'A cell of electromotive force $\\varepsilon$ with internal resistance $r$ is connected to an external load resistor of resistance $R$. The circuit current is $I$. Which of the following is an expression for the terminal potential difference $V$ across the cell?',
    choices: [
      'V = ε - I · R',
      'V = ε + I · R',
      'V = ε + I · r',
      'V = ε - I · r',
    ],
    correctIndex: 3, // Option D: V = ε - Ir
    explanation: 'Terminal potential difference equals the total EMF minus the internal potential drop ("lost volts") across the internal resistance: $V = \\varepsilon - I r$.',
  },
  {
    id: 'mcq-23-7',
    questionNumber: 7,
    question: 'An electric motor is used to lift a mass $m$ through a vertical height $h$ in a time $t$. When a current $I$ is drawn from a power supply at potential difference $V$, which of the following is a correct expression for the efficiency of the system?',
    choices: [
      'V · I / (m · g · h)',
      'm · g · h / (V · I)',
      'V · I · t / (m · g · h)',
      'm · g · h / (V · I · t)',
    ],
    correctIndex: 3, // Option D: mgh / (VIt)
    explanation: 'Efficiency $\\eta = \\frac{\\text{Useful Work Done}}{\\text{Total Electrical Energy Input}} = \\frac{m g h}{V I t}$.',
  },
  {
    id: 'mcq-23-8',
    questionNumber: 8,
    question: 'A student measures terminal p.d. $V$ across a cell against current $I$ as load resistance varies, obtaining a linear graph with negative slope. How are the cell\'s EMF $\\varepsilon$ and internal resistance $r$ determined from this graph?',
    choices: [
      'ε = gradient, r = y-intercept',
      'ε = x-intercept, r = y-intercept',
      'ε = area under curve, r = gradient',
      'ε = y-intercept, r = -gradient',
    ],
    correctIndex: 3, // Option D
    explanation: 'From $V = \\varepsilon - r I = (-r) I + \\varepsilon$, comparing with $y = m x + c$: the $y$-intercept ($I = 0$) gives the EMF $\\varepsilon$, and the magnitude of the negative gradient gives the internal resistance $r = -\\frac{\\Delta V}{\\Delta I}$.',
  },
  {
    id: 'mcq-23-9',
    questionNumber: 9,
    question: 'A battery with internal resistance is connected to a fixed resistor, an ammeter, and a voltmeter. If the battery is replaced by another battery having the same EMF but a greater internal resistance, what happens to the ammeter and voltmeter readings?',
    choices: [
      'Ammeter increases, Voltmeter increases',
      'Ammeter decreases, Voltmeter increases',
      'Ammeter decreases, Voltmeter decreases',
      'Ammeter stays constant, Voltmeter decreases',
    ],
    correctIndex: 2, // Option C: Both decrease
    explanation: 'With larger internal resistance $r$, total circuit resistance $R_{\\text{total}} = R + r$ increases, so circuit current $I = \\varepsilon / (R + r)$ decreases (ammeter reading decreases). The terminal voltage measured across the fixed external load is $V = I R$; since $I$ decreases and $R$ is fixed, the voltmeter reading also decreases.',
  },
  {
    id: 'mcq-23-10',
    questionNumber: 10,
    question: 'Four identical lamps P, Q, R, and S each rated for normal brightness at supply voltage $V$ are connected in parallel across the full supply line. What brightness do the lamps exhibit?',
    choices: [
      'The lamps do not light.',
      'The lamps are less bright than normal.',
      'The lamps have normal brightness.',
      'The lamps burn out instantly.',
    ],
    correctIndex: 2, // Option C: Normal brightness
    explanation: 'In parallel connection, each lamp branch receives the full rated supply voltage $V$ independently. Thus each bulb draws its full rated current and operates at normal brightness.',
  },
  {
    id: 'mcq-23-11',
    questionNumber: 11,
    question: 'A Nichrome wire is $1.0\\text{ m}$ long with cross-sectional area $1.0 \\times 10^{-6}\\text{ m}^2$. When connected across a potential difference of $2.0\\text{ V}$, a current of $4.0\\text{ A}$ exists in the wire. What is the resistivity of this Nichrome wire?',
    choices: [
      '2.0 × 10^-7 Ω·m',
      '4.0 × 10^-7 Ω·m',
      '5.0 × 10^-7 Ω·m',
      '8.0 × 10^-7 Ω·m',
    ],
    correctIndex: 2, // Option C: 5.0 × 10^-7 Ω·m
    explanation: 'First, find the resistance: $R = V / I = 2.0\\text{ V} / 4.0\\text{ A} = 0.50\\ \\Omega$. Then calculate resistivity: $\\rho = \\frac{R A}{L} = \\frac{(0.50\\ \\Omega)(1.0 \\times 10^{-6}\\text{ m}^2)}{1.0\\text{ m}} = 5.0 \\times 10^{-7}\\ \\Omega\\cdot\\text{m}$.',
  },
];

export const PHYSICS_CHAPTER23_EXERCISES_WRITTEN: PhysicsWrittenQuestion[] = [
  {
    id: 'q-23-12',
    questionNumber: 12,
    category: 'Numerical',
    title: 'Drift Velocity in Household Copper Wiring and Copper Sulphate Electrolyte',
    prompt: 'Calculate the mean drift velocities for conduction carriers in household metallic wiring and liquid electrolytic solutions:',
    subparts: [
      {
        label: '(a)',
        prompt: 'The copper wire supplying socket outlets in a domestic installation has a cross-sectional area of 2.5 mm². A hairdryer draws a current of 8.2 A. Calculate the mean drift velocity of the electrons in this wire, assuming the electron number density of copper is n = 8.49 × 10^28 m^-3.',
        answer: '1. Given: $A = 2.5\\text{ mm}^2 = 2.5 \\times 10^{-6}\\text{ m}^2$, $I = 8.2\\text{ A}$, $n = 8.49 \\times 10^{28}\\text{ m}^{-3}$, $e = 1.60 \\times 10^{-19}\\text{ C}$.\n2. Formula: $v_d = \\frac{I}{n A e}$.\n3. Substitution:\n$$v_d = \\frac{8.2}{(8.49 \\times 10^{28}\\text{ m}^{-3})(2.5 \\times 10^{-6}\\text{ m}^2)(1.60 \\times 10^{-19}\\text{ C})}$$\n$$v_d = \\frac{8.2}{3.396 \\times 10^4} = 2.41 \\times 10^{-4}\\text{ m/s} = 0.24\\text{ mm/s}$$.\n**Result:** The electron drift speed is $2.4 \\times 10^{-4}\\text{ m/s}$ ($0.24\\text{ mm/s}$).',
      },
      {
        label: '(b)',
        prompt: 'A 1 molar solution of copper sulphate contains 6.02 × 10^23 Cu²⁺ ions per cubic metre. A beaker of this solution has two electrodes placed in it across a cross-sectional area of 100 cm², passing a current of 30 mA. What is the mean drift velocity of the copper ions?',
        answer: '1. Given: $n = 6.02 \\times 10^{23}\\text{ m}^{-3}$, $I = 30\\text{ mA} = 0.030\\text{ A}$, $A = 100\\text{ cm}^2 = 0.010\\text{ m}^2$, carrier charge $q = 2e = 2(1.60 \\times 10^{-19}\\text{ C}) = 3.20 \\times 10^{-19}\\text{ C}$.\n2. Formula: $v_d = \\frac{I}{n A q}$.\n3. Substitution:\n$$v_d = \\frac{0.030}{(6.02 \\times 10^{23})(0.010)(3.20 \\times 10^{-19})}$$\n$$v_d = \\frac{0.030}{1.926 \\times 10^3} = 1.56 \\times 10^{-5}\\text{ m/s} = 0.016\\text{ mm/s}$$.\n**Result:** The copper ions drift at $1.56 \\times 10^{-5}\\text{ m/s}$ ($0.016\\text{ mm/s}$).',
      },
    ],
    answer: 'Complete step-by-step drift velocity calculations for metallic solid conductors and liquid electrolytes.',
  },
  {
    id: 'q-23-13',
    questionNumber: 13,
    category: 'Numerical',
    title: 'Drift Velocity in an Incandescent Tungsten Filament',
    prompt: 'A tungsten lamp filament having a diameter of $0.046\\text{ mm}$ carries a steady current of $0.50\\text{ A}$. Calculate the mean drift velocity of electrons inside the filament. Assume the electron number density of tungsten is $n = 1.26 \\times 10^{29}\\text{ m}^{-3}$.',
    answer: `1. **Given Data:**
- Filament diameter: $d = 0.046\\text{ mm} = 4.6 \\times 10^{-5}\\text{ m}$
- Current: $I = 0.50\\text{ A}$
- Electron number density: $n = 1.26 \\times 10^{29}\\text{ m}^{-3}$
- Elementary charge: $e = 1.60 \\times 10^{-19}\\text{ C}$

2. **Cross-Sectional Area ($A$):**
$$A = \\frac{\\pi d^2}{4} = \\frac{\\pi (4.6 \\times 10^{-5}\\text{ m})^2}{4} = 1.662 \\times 10^{-9}\\text{ m}^2$$

3. **Drift Velocity Calculation:**
$$v_d = \\frac{I}{n A e}$$
$$v_d = \\frac{0.50}{(1.26 \\times 10^{29}\\text{ m}^{-3})(1.662 \\times 10^{-9}\\text{ m}^2)(1.60 \\times 10^{-19}\\text{ C})}$$
$$v_d = \\frac{0.50}{335.06} = 1.492 \\times 10^{-3}\\text{ m/s} \\approx 1.5\\text{ mm/s}$$

**Result:** The mean drift velocity of electrons in the tungsten filament is $1.5 \\times 10^{-3}\\text{ m/s}$ ($1.5\\text{ mm/s}$).`,
  },
  {
    id: 'q-23-14',
    questionNumber: 14,
    category: 'Numerical',
    title: 'Drift Speed in a Narrow Copper Wire',
    prompt: 'A copper wire of diameter $0.65\\text{ mm}$ carries a current of $0.25\\text{ A}$. There are $8.5 \\times 10^{28}$ charge carriers in each cubic metre of copper, each carrying elementary charge $1.6 \\times 10^{-19}\\text{ C}$. Calculate the drift speed of the charge carriers.',
    answer: `1. **Given Data:**
- Diameter: $d = 0.65\\text{ mm} = 6.5 \\times 10^{-4}\\text{ m}$
- Current: $I = 0.25\\text{ A}$
- Carrier density: $n = 8.5 \\times 10^{28}\\text{ m}^{-3}$
- Charge: $e = 1.60 \\times 10^{-19}\\text{ C}$

2. **Cross-Sectional Area:**
$$A = \\frac{\\pi d^2}{4} = \\frac{\\pi (6.5 \\times 10^{-4}\\text{ m})^2}{4} = 3.318 \\times 10^{-7}\\text{ m}^2$$

3. **Drift Speed:**
$$v_d = \\frac{I}{n A e} = \\frac{0.25}{(8.5 \\times 10^{28})(3.318 \\times 10^{-7})(1.60 \\times 10^{-19})}$$
$$v_d = \\frac{0.25}{4512.5} = 5.54 \\times 10^{-5}\\text{ m/s} \\approx 0.055\\text{ mm/s}$$

**Result:** The drift speed in the $0.65\\text{ mm}$ copper wire is $5.5 \\times 10^{-5}\\text{ m/s}$ ($0.055\\text{ mm/s}$).`,
  },
  {
    id: 'q-23-15',
    questionNumber: 15,
    category: 'Conceptual',
    title: 'Current Transport Equation and Semiconductor Ribbon Drift Velocity',
    prompt: 'Consider the microscopic transport equation governing electrical conduction in materials:',
    subparts: [
      {
        label: '(a)',
        prompt: 'State what physical quantity is represented by each term in the equation: I = n A v q.',
        answer: '- $I$: Electric current passing through the cross-section (Amperes, A)\n- $n$: Number density of charge carriers (carriers per unit volume, $\\text{m}^{-3}$)\n- $A$: Cross-sectional area perpendicular to current flow ($\\text{m}^2$)\n- $v$: Mean drift velocity of the mobile charge carriers ($\\text{m/s}$)\n- $q$: Electric charge carried by each individual mobile carrier (Coulombs, C)',
      },
      {
        label: '(b)',
        prompt: 'A semiconducting strip 6.0 mm wide and 0.50 mm thick carries a current of 10 mA. If n for the semiconductor is 7.0 × 10^22 m^-3 and carrier charge is 1.6 × 10^-19 C, show that the drift speed is about 0.3 m/s.',
        answer: '1. Strip dimensions: Width $w = 6.0\\text{ mm} = 6.0 \\times 10^{-3}\\text{ m}$, thickness $t = 0.50\\text{ mm} = 5.0 \\times 10^{-4}\\text{ m}$.\n2. Cross-sectional area: $A = w \\cdot t = (6.0 \\times 10^{-3})(5.0 \\times 10^{-4}) = 3.0 \\times 10^{-6}\\text{ m}^2$.\n3. Current: $I = 10\\text{ mA} = 1.0 \\times 10^{-2}\\text{ A}$.\n4. Drift velocity calculation:\n$$v = \\frac{I}{n A q} = \\frac{1.0 \\times 10^{-2}\\text{ A}}{(7.0 \\times 10^{22}\\text{ m}^{-3})(3.0 \\times 10^{-6}\\text{ m}^2)(1.6 \\times 10^{-19}\\text{ C})}$$\n$$v = \\frac{0.010}{0.0336} = 0.2976\\text{ m/s} \\approx 0.30\\text{ m/s}$$.\n**Conclusion:** This rigorously proves that $v \\approx 0.3\\text{ m/s}$. Because $n$ in semiconductors is orders of magnitude smaller than in metals, the charge carriers must drift thousands of times faster to carry even small currents.',
      },
    ],
    answer: 'Complete physical definition of transport variables and mathematical demonstration of semiconductor drift velocity.',
  },
  {
    id: 'q-23-16',
    questionNumber: 16,
    category: 'Theoretical',
    title: 'Light-Dependent Resistor Potential Divider Circuit Design',
    prompt: 'A manufacturer of automatic twilight switches designs a potential divider circuit incorporating a Light-Dependent Resistor (LDR) to activate garden floodlights when outdoor light drops below $200\\text{ lux}$, at which point the LDR resistance is $R_{\\text{LDR}} = 10\\text{ k}\\Omega$. Design a potential divider powered from a $9.0\\text{ V}$ DC supply that produces an output voltage $V_{\\text{out}} \\le 2.5\\text{ V}$ across the LDR at or below this threshold.',
    answer: `1. **Circuit Architecture:**
Connect a fixed resistor $R_1$ in series with the LDR ($R_2$) across the $9.0\\text{ V}$ DC supply rail, taking $V_{\\text{out}}$ across the LDR:
$$V_{\\text{out}} = \\left(\\frac{R_{\\text{LDR}}}{R_1 + R_{\\text{LDR}}}\\right) V_{\\text{in}}$$

2. **Determining the Fixed Resistor ($R_1$):**
Set $V_{\\text{out}} = 2.5\\text{ V}$, $V_{\\text{in}} = 9.0\\text{ V}$, and $R_{\\text{LDR}} = 10\\text{ k}\\Omega$:
$$\\frac{2.5}{9.0} = \\frac{10\\text{ k}\\Omega}{R_1 + 10\\text{ k}\\Omega}$$
$$2.5 (R_1 + 10) = 9.0 \\times 10 = 90$$
$$2.5 R_1 + 25 = 90 \\implies 2.5 R_1 = 65$$
$$R_1 = \\frac{65}{2.5} = 26\\text{ k}\\Omega$$

3. **Operation & Behavior:**
- Under daylight ($> 200\\text{ lux}$), $R_{\\text{LDR}} < 10\\text{ k}\\Omega$, so $V_{\\text{out}} < 2.5\\text{ V}$.
- At twilight ($200\\text{ lux}$), $R_{\\text{LDR}} = 10\\text{ k}\\Omega$ and $V_{\\text{out}} = 2.5\\text{ V}$.
- In darkness, $R_{\\text{LDR}}$ climbs above $10\\text{ k}\\Omega$, elevating $V_{\\text{out}}$ above $2.5\\text{ V}$ to switch on a transistor or relay controlling the garden lights.`,
  },
  {
    id: 'q-23-17',
    questionNumber: 17,
    category: 'Numerical',
    title: 'Network Analysis and Branch Disconnection Current Shift',
    prompt: 'In a DC circuit, a $12\\text{ V}$ supply is connected across a network where a resistor $R$ is in parallel with a $60\\ \\Omega$ resistor, and this parallel combination is connected in series with a $15\\ \\Omega$ resistor. The total ammeter reading entering the circuit is $220\\text{ mA}$.',
    subparts: [
      {
        label: '(a)',
        prompt: 'Calculate the value of the resistance R.',
        answer: '1. Total circuit resistance: $R_{\\text{total}} = \\frac{V}{I} = \\frac{12\\text{ V}}{0.220\\text{ A}} = 54.55\\ \\Omega$.\n2. Since the $15\\ \\Omega$ resistor is in series with the parallel pair ($R_p$):\n$$R_p = R_{\\text{total}} - 15 = 54.55 - 15 = 39.55\\ \\Omega$$.\n3. The parallel pair consists of $60\\ \\Omega$ and $R$:\n$$\\frac{1}{R_p} = \\frac{1}{60} + \\frac{1}{R} \\implies \\frac{1}{R} = \\frac{1}{39.55} - \\frac{1}{60} = 0.02528 - 0.01667 = 0.00861\\ \\Omega^{-1}$$.\n$$R = \\frac{1}{0.00861} = 116.1\\ \\Omega \\approx 116\\ \\Omega$$.\n**Result:** $R \\approx 116\\ \\Omega$.',
      },
      {
        label: '(b)',
        prompt: 'Describe how the total current in the circuit would change if resistor R were disconnected from the circuit. Explain why.',
        answer: 'If resistor $R$ is disconnected from the parallel branch:\n1. The parallel combination reverts to just the single $60\\ \\Omega$ resistor.\n2. The new total resistance of the circuit increases from $54.55\\ \\Omega$ to $R_{\\text{new}} = 15 + 60 = 75\\ \\Omega$.\n3. By Ohm\'s law ($I = V / R_{\\text{total}}$), the total current drawn from the $12\\text{ V}$ supply decreases from $220\\text{ mA}$ to $I_{\\text{new}} = \\frac{12\\text{ V}}{75\\ \\Omega} = 0.160\\text{ A} = 160\\text{ mA}$.\n**Explanation:** Removing a parallel branch eliminates one available conductive path for charge flow, thereby increasing overall circuit impedance and strictly reducing total supply current.',
      },
    ],
    answer: 'Complete calculation of resistor R and physical circuit analysis of branch removal effect on current.',
  },
];

export const PHYSICS_CHAPTER23_REVISION_CONCEPTS: PhysicsRevisionConcept[] = [
  {
    id: 'rev-23-1',
    title: 'Electric Current Transport and Drift Velocity',
    summary: 'Microscopic charge carrier motion under electric field; slow drift vs relativistic signal.',
    formulae: ['I = \\frac{\\Delta Q}{\\Delta t}', 'I = n A v_d q', 'v_d = \\frac{I}{n A e}'],
  },
  {
    id: 'rev-23-2',
    title: 'EMF, Terminal Voltage, and Internal Resistance',
    summary: 'Energy conversion in sources; terminal voltage decreases with current due to internal lost volts.',
    formulae: ['\\varepsilon = V + I r', 'V = \\varepsilon - I r = I R', 'r = -\\frac{\\Delta V}{\\Delta I}'],
  },
  {
    id: 'rev-23-3',
    title: 'Resistance, Resistivity, and Temperature Effects',
    summary: 'Geometric resistance scaling, material resistivity, and linear temperature coefficients.',
    formulae: ['R = \\rho \\frac{L}{A}', '\\rho_T = \\rho_0(1 + \\alpha \\Delta T)', 'R_T = R_0(1 + \\alpha \\Delta T)'],
  },
  {
    id: 'rev-23-4',
    title: 'Network Combinations and Potential Dividers',
    summary: 'Series and parallel equivalences; ratio-based voltage divider tapping for sensors.',
    formulae: ['R_s = R_1 + R_2', '\\frac{1}{R_p} = \\frac{1}{R_1} + \\frac{1}{R_2}', 'V_{\\text{out}} = \\left(\\frac{R_2}{R_1 + R_2}\\right) V_{\\text{in}}'],
  },
  {
    id: 'rev-23-5',
    title: 'Electrical Power and Maximum Power Transfer',
    summary: 'Joule heating dissipation and condition for maximum power delivery to load.',
    formulae: ['P = V I = I^2 R = \\frac{V^2}{R}', 'H = I^2 R t', 'P_{\\text{max}} = \\frac{\\varepsilon^2}{4r}\\quad(R = r)'],
  },
];

export const PHYSICS_CHAPTER23_PROJECT_WORK = {
  title: 'Investigating Cell EMF and Internal Resistance via Terminal p.d. Load Variation',
  description: 'Construct a test circuit using a standard dry cell (or solar cell) connected across a decade resistance box, high-precision digital ammeter, and digital voltmeter. Measure terminal voltage $V$ across external load resistances ranging from $1\\ \\Omega$ to $50\\ \\Omega$. Plot $V$ on the vertical axis against $I$ on the horizontal axis. Determine the cell EMF from the vertical axis intercept and internal resistance $r$ from the negative gradient.',
};
