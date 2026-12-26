import type { PhysicsMCQ } from './physicsChapter23Learning';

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
