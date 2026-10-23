import { SolvedQuestion } from '../types';

export const SOLVED_QUESTIONS: SolvedQuestion[] = [
  // Grade 12 Physics (Rotational Dynamics)
  {
    id: 'q-g12-phy-01',
    chapterId: 'g12-phy-c01',
    subjectId: 'g12-sci-physics',
    grade: '12',
    stream: 'science',
    type: 'derivation',
    questionText: 'State the law of conservation of angular momentum. Derive an expression for the rotational kinetic energy of a rigid body rotating about a fixed axis with uniform angular velocity $\\omega$.',
    marks: 4,
    difficulty: 'medium',
    curriculumRef: 'Unit 1: Rotational Dynamics (NEB 2079 / 2080 Model Question)',
    isModelQuestion: true,
    pastExamYear: 2080,
    intermediateSteps: [
      '**Statement of Conservation Law:** When the net external torque acting on a rotating system is zero ($\\tau_{ext} = 0$), the total angular momentum of the system remains conserved: $I\\omega = \\text{constant}$.',
      '**Derivation Setup:** Consider a rigid body of total mass $M$ rotating about a fixed axis with uniform angular velocity $\\omega$. Let the body consist of $n$ particles of masses $m_1, m_2, \\dots, m_n$ situated at perpendicular distances $r_1, r_2, \\dots, r_n$ from the axis of rotation.',
      '**Linear Velocities:** The linear velocity of the $i$-th particle is given by $v_i = r_i \\omega$.',
      '**Kinetic Energy of Particles:** The kinetic energy of the $i$-th particle is $K_i = \\frac{1}{2} m_i v_i^2 = \\frac{1}{2} m_i (r_i \\omega)^2 = \\frac{1}{2} m_i r_i^2 \\omega^2$.',
      '**Total Rotational Kinetic Energy:** Summing up the kinetic energies of all $n$ constituent particles:\n$$K_{rot} = \\sum_{i=1}^n K_i = \\sum_{i=1}^n \\frac{1}{2} m_i r_i^2 \\omega^2 = \\frac{1}{2} \\omega^2 \\left(\\sum_{i=1}^n m_i r_i^2\\right)$$',
      '**Moment of Inertia Substitution:** By definition, moment of inertia $I = \\sum_{i=1}^n m_i r_i^2$. Substituting this into the sum gives:\n$$K_{rot} = \\frac{1}{2} I \\omega^2$$'
    ],
    finalAnswer: 'Rotational Kinetic Energy: K_rot = (1/2) * I * ω²',
    conclusionOrNote: 'This expression is strictly analogous to linear translational kinetic energy K_trans = (1/2) * m * v², where moment of inertia I replaces mass m and angular velocity ω replaces linear velocity v.',
    status: 'verified',
    sourceReferences: [
      {
        name: 'NEB Model Question 2080 (Physics)',
        url: 'https://neb.gov.np/',
        retrievedAt: '2026-10-23',
        license: 'public_curriculum'
      }
    ]
  },
  {
    id: 'q-g12-phy-02',
    chapterId: 'g12-phy-c01',
    subjectId: 'g12-sci-physics',
    grade: '12',
    stream: 'science',
    type: 'numerical',
    questionText: 'A solid cylinder of mass $4\\text{ kg}$ and radius $10\\text{ cm}$ rolls without slipping down an inclined plane of inclination $30^\\circ$. Find: (i) the acceleration of the cylinder down the incline, and (ii) the frictional force acting on the cylinder. (Take $g = 9.8\\text{ m/s}^2$)',
    marks: 4,
    difficulty: 'medium',
    curriculumRef: 'Unit 1: Rolling Motion on Incline Plane',
    pastExamYear: 2078,
    givenData: [
      'Mass of cylinder $M = 4\\text{ kg}$',
      'Radius of cylinder $R = 10\\text{ cm} = 0.10\\text{ m}$',
      'Angle of inclination $\\theta = 30^\\circ$',
      'Moment of inertia of solid cylinder about its geometric axis $I = \\frac{1}{2} M R^2$, so $k^2/R^2 = 0.5$',
      'Acceleration due to gravity $g = 9.8\\text{ m/s}^2$'
    ],
    toCalculateOrProve: 'Linear acceleration a and static frictional force f',
    relevantFormula: 'a = \\frac{g \\sin\\theta}{1 + k^2/R^2}, \\quad f = M g \\sin\\theta - M a',
    intermediateSteps: [
      '**Step 1: Calculate linear acceleration (a):**\n$$a = \\frac{g \\sin\\theta}{1 + \\frac{k^2}{R^2}} = \\frac{9.8 \\times \\sin(30^\\circ)}{1 + 0.5} = \\frac{9.8 \\times 0.5}{1.5} = \\frac{4.9}{1.5} = 3.267 \\text{ m/s}^2$$',
      '**Step 2: Equation of motion along the plane:**\n$$M g \\sin\\theta - f = M a \\implies f = M g \\sin\\theta - M a$$',
      '**Step 3: Calculate frictional force (f):**\n$$f = 4 \\times (9.8 \\times 0.5) - 4 \\times 3.267 = 19.6 - 13.067 = 6.533 \\text{ N}$$',
      '*(Verification using torque: $\\tau = f \\cdot R = I \\alpha \\implies f \\cdot R = \\frac{1}{2} M R^2 \\left(\\frac{a}{R}\\right) \\implies f = \\frac{1}{2} M a = 0.5 \\times 4 \\times 3.267 = 6.534 \\text{ N}$. Consistent!)*'
    ],
    finalAnswer: 'Acceleration a = 3.27 m/s²; Frictional force f = 6.53 N',
    unit: 'm/s² and N',
    status: 'verified',
    sourceReferences: [
      {
        name: 'NEB Board Examination 2078 (Science)',
        url: 'https://neb.gov.np/',
        retrievedAt: '2026-10-23',
        license: 'public_curriculum'
      }
    ]
  },
  {
    id: 'q-g12-phy-03',
    chapterId: 'g12-phy-c01',
    subjectId: 'g12-sci-physics',
    grade: '12',
    stream: 'science',
    type: 'conceptual',
    questionText: 'Why does a dancer suddenly increase her spin speed when she brings her arms closer to her body? Explain on the basis of physical principles.',
    marks: 2,
    difficulty: 'easy',
    curriculumRef: 'Unit 1: Angular Momentum Application',
    intermediateSteps: [
      '**1. Absence of External Torque:** During the spin on ice or the floor, the vertical normal reaction and gravity act through the axis of rotation, so the net external torque acting on the dancer is zero ($\\tau_{ext} = 0$).',
      '**2. Conservation of Angular Momentum:** Since $\\tau_{ext} = 0$, the total angular momentum $L = I \\omega$ must remain strictly constant.',
      '**3. Variation of Moment of Inertia:** The moment of inertia $I = \\sum m_i r_i^2$ is directly dependent on the radial distance of mass particles from the rotational axis. When she pulls her outstretched arms inward, $r_i$ decreases, causing a sharp drop in her moment of inertia ($I$).',
      '**4. Conclusion:** Since $I_1 \\omega_1 = I_2 \\omega_2$ and $I_2 < I_1$, her angular velocity $\\omega_2$ must proportionally increase to maintain a constant angular momentum product.'
    ],
    finalAnswer: 'The dancer spins faster because bringing arms inward decreases her moment of inertia (I), which increases her angular velocity (ω) to conserve angular momentum (L = Iω = constant).',
    status: 'verified',
    sourceReferences: [
      {
        name: 'CDC Nepal Physics Learning Objectives',
        url: 'https://moecdc.gov.np/',
        retrievedAt: '2026-10-23',
        license: 'public_curriculum'
      }
    ]
  },
  {
    id: 'q-g12-phy-04',
    chapterId: 'g12-phy-c01',
    subjectId: 'g12-sci-physics',
    grade: '12',
    stream: 'science',
    type: 'mcq',
    questionText: 'A solid sphere, a thin circular ring, and a uniform disc, all having the same mass and identical radius, are released simultaneously from rest at the top of a smooth inclined plane. Which one reaches the bottom first?',
    marks: 1,
    difficulty: 'medium',
    curriculumRef: 'Unit 1: NEB Multiple Choice Question Bank',
    options: [
      { key: 'A', text: 'The thin circular ring' },
      { key: 'B', text: 'The uniform circular disc' },
      { key: 'C', text: 'The solid sphere' },
      { key: 'D', text: 'All three reach the bottom at the same time' }
    ],
    correctOptionKey: 'C',
    mcqExplanation: 'The linear acceleration down an incline is given by $a = \\frac{g \\sin\\theta}{1 + k^2/R^2}$. The body with the lowest value of $\\frac{k^2}{R^2}$ has the highest acceleration and reaches the bottom first. Here: for solid sphere $k^2/R^2 = 2/5 = 0.40$; for disc $k^2/R^2 = 1/2 = 0.50$; for thin ring $k^2/R^2 = 1.0$. Since $0.40 < 0.50 < 1.0$, the solid sphere possesses the largest acceleration and reaches the bottom first.',
    intermediateSteps: [],
    finalAnswer: 'C (The solid sphere)',
    status: 'verified',
    sourceReferences: [
      {
        name: 'NEB Physics Multiple Choice Sample Bank 2080',
        url: 'https://neb.gov.np/',
        retrievedAt: '2026-10-23',
        license: 'public_curriculum'
      }
    ]
  },

  // Grade 12 Accountancy (Management)
  {
    id: 'q-g12-acc-01',
    chapterId: 'g12-acc-c01',
    subjectId: 'g12-mgmt-acc',
    grade: '12',
    stream: 'management',
    type: 'numerical',
    questionText: 'A company forfeited 500 equity shares of NPR 100 each held by Ram for non-payment of allotment money of NPR 30 per share and first call money of NPR 20 per share. He had paid only application money of NPR 30 per share. The final call of NPR 20 per share has not yet been made. Later, 300 of these forfeited shares were re-issued as NPR 80 paid-up for NPR 70 per share. Pass necessary journal entries for Forfeiture, Re-issue, and Transfer to Capital Reserve.',
    marks: 5,
    difficulty: 'hard',
    curriculumRef: 'NEB Management Model Question (Acc.104 Unit 2)',
    isModelQuestion: true,
    pastExamYear: 2080,
    intermediateSteps: [
      '**Analysis of Called-up Amount:**\nTotal face value = NPR 100.\nUncalled final call = NPR 20.\nTherefore, Called-up value per share = NPR 30 (Application) + NPR 30 (Allotment) + NPR 20 (First Call) = NPR 80 per share.\nTotal called-up on 500 shares = $500 \\times \\text{NPR } 80 = \\text{NPR } 40,000$.',
      '**Analysis of Amounts Paid & Arrears:**\nPaid up by Ram = Application only = $500 \\times \\text{NPR } 30 = \\text{NPR } 15,000$ (credit to Share Forfeiture A/C).\nCalls-in-Arrears = Allotment (NPR 30) + First call (NPR 20) = $500 \\times \\text{NPR } 50 = \\text{NPR } 25,000$.',
      '**Journal Entry 1: Forfeiture of 500 Shares:**\n```\nShare Capital A/C (500 * NPR 80) ..... Dr. NPR 40,000\n  To Share Forfeiture A/C (500 * NPR 30)       NPR 15,000\n  To Calls-in-Arrears A/C (500 * NPR 50)       NPR 25,000\n(Being 500 shares forfeited for non-payment of allotment and call)\n```',
      '**Journal Entry 2: Re-issue of 300 Shares as NPR 80 paid-up for NPR 70:**\nRe-issue cash received = $300 \\times \\text{NPR } 70 = \\text{NPR } 21,000$.\nDiscount allowed = $300 \\times (80 - 70) = 300 \\times \\text{NPR } 10 = \\text{NPR } 3,000$.\n```\nBank A/C (300 * NPR 70) ............. Dr. NPR 21,000\nShare Forfeiture A/C (300 * NPR 10) .. Dr. NPR  3,000\n  To Share Capital A/C (300 * NPR 80)         NPR 24,000\n(Being 300 forfeited shares re-issued @ NPR 70 as NPR 80 paid-up)\n```',
      '**Journal Entry 3: Transfer to Capital Reserve on 300 Re-issued Shares:**\nForfeited amount on 300 shares = $300 \\times \\text{NPR } 30 = \\text{NPR } 9,000$.\nLess discount utilized on re-issue = NPR 3,000.\nNet capital gain to transfer = $\\text{NPR } 9,000 - \\text{NPR } 3,000 = \\text{NPR } 6,000$.\n```\nShare Forfeiture A/C ................ Dr. NPR  6,000\n  To Capital Reserve A/C                      NPR  6,000\n(Being profit on re-issue of 300 shares transferred to capital reserve)\n```'
    ],
    finalAnswer: 'Amount transferred to Capital Reserve = NPR 6,000. Balance retained in Share Forfeiture A/C (for 200 unissued shares) = NPR 6,000.',
    conclusionOrNote: 'Crucial observation: Share Capital was debited with NPR 80 per share, NOT NPR 100, because the final call of NPR 20 was uncalled.',
    status: 'verified',
    sourceReferences: [
      {
        name: 'NEB Model Paper Grade 12 Accountancy (Acc.104)',
        url: 'https://neb.gov.np/',
        retrievedAt: '2026-10-23',
        license: 'public_curriculum'
      }
    ]
  },

  // Grade 10 Science (SEE)
  {
    id: 'q-g10-sci-01',
    chapterId: 'g10-sci-c01',
    subjectId: 'g10-sci',
    grade: '10',
    stream: 'general',
    type: 'numerical',
    questionText: 'What will be the weight of a stone having mass $20\\text{ kg}$ on the surface of the Moon? If the mass of the Moon is $7.35 \\times 10^{22}\\text{ kg}$ and its radius is $1.74 \\times 10^6\\text{ m}$, calculate its acceleration due to gravity. ($G = 6.67 \\times 10^{-11} \\text{ N}\\cdot\\text{m}^2/\\text{kg}^2$)',
    marks: 4,
    difficulty: 'medium',
    curriculumRef: 'SEE Compulsory Science Unit 1 (Force)',
    pastExamYear: 2079,
    givenData: [
      'Mass of stone $m = 20\\text{ kg}$',
      'Mass of Moon $M_m = 7.35 \\times 10^{22}\\text{ kg}$',
      'Radius of Moon $R_m = 1.74 \\times 10^6\\text{ m}$',
      'Gravitational constant $G = 6.67 \\times 10^{-11} \\text{ N}\\cdot\\text{m}^2/\\text{kg}^2$'
    ],
    toCalculateOrProve: 'Acceleration due to gravity on Moon (g_m) and weight of the stone (W_m)',
    relevantFormula: 'g_m = \\frac{G M_m}{R_m^2}, \\quad W_m = m \\times g_m',
    intermediateSteps: [
      '**Step 1: Formula formulation:**\n$$g_m = \\frac{G M_m}{R_m^2}$$',
      '**Step 2: Substitution of values:**\n$$g_m = \\frac{6.67 \\times 10^{-11} \\times 7.35 \\times 10^{22}}{(1.74 \\times 10^6)^2}$$',
      '**Step 3: Calculating numerator and denominator:**\nNumerator: $6.67 \\times 7.35 \\times 10^{11} = 49.0245 \\times 10^{11}$\nDenominator: $(1.74)^2 \\times 10^{12} = 3.0276 \\times 10^{12}$',
      '**Step 4: Division:**\n$$g_m = \\frac{49.0245 \\times 10^{11}}{3.0276 \\times 10^{12}} = \\frac{4.90245}{3.0276} = 1.619 \\text{ m/s}^2 \\approx 1.62 \\text{ m/s}^2$$',
      '**Step 5: Weight on Moon:**\n$$W_m = m \\times g_m = 20 \\times 1.62 = 32.4 \\text{ N}$$'
    ],
    finalAnswer: 'Acceleration due to gravity on Moon g_m = 1.62 m/s²; Weight of stone on Moon = 32.4 N (approx 1/6th of its Earth weight of 196 N).',
    unit: 'm/s² and N',
    status: 'verified',
    sourceReferences: [
      {
        name: 'SEE Board Examination 2079 (Compulsory Science)',
        url: 'https://moecdc.gov.np/',
        retrievedAt: '2026-10-23',
        license: 'public_curriculum'
      }
    ]
  },

  // Grade 10 Compulsory Mathematics (SEE)
  {
    id: 'q-g10-cmath-01',
    chapterId: 'g10-cmath-c01',
    subjectId: 'g10-cmath',
    grade: '10',
    stream: 'general',
    type: 'numerical',
    questionText: 'A person deposited NPR 100,000 in a commercial bank for 2 years. The bank offers compound interest at the rate of 10% per annum compounded semi-annually. Find: (i) the compound amount after 2 years, and (ii) the total compound interest earned.',
    marks: 4,
    difficulty: 'medium',
    curriculumRef: 'SEE Compulsory Mathematics Unit 1 (Arithmetic: Compound Interest)',
    isModelQuestion: true,
    givenData: [
      'Principal $P = \\text{NPR } 100,000$',
      'Time period $T = 2\\text{ years}$',
      'Annual rate of interest $R = 10\\%$',
      'Compounding frequency: Half-yearly (semi-annually)'
    ],
    toCalculateOrProve: 'Compound Amount (CA) and Compound Interest (CI)',
    relevantFormula: 'CA = P \\left(1 + \\frac{R}{200}\\right)^{2T}, \\quad CI = CA - P',
    intermediateSteps: [
      '**Step 1: Write down the semi-annual compounding formula:**\n$$CA = P \\left(1 + \\frac{R}{200}\\right)^{2T}$$',
      '**Step 2: Substitute given values:**\n$$CA = 100,000 \\left(1 + \\frac{10}{200}\\right)^{2 \\times 2} = 100,000 \\left(1 + 0.05\\right)^4 = 100,000 \\times (1.05)^4$$',
      '**Step 3: Calculate power $(1.05)^4$:**\n$1.05^2 = 1.1025$\n$1.05^4 = (1.1025)^2 = 1.21550625$',
      '**Step 4: Multiply by principal:**\n$$CA = 100,000 \\times 1.21550625 = \\text{NPR } 121,550.63$$',
      '**Step 5: Calculate compound interest:**\n$$CI = CA - P = 121,550.63 - 100,000 = \\text{NPR } 21,550.63$$'
    ],
    finalAnswer: 'Compound Amount = NPR 121,550.63; Compound Interest = NPR 21,550.63',
    unit: 'NPR',
    conclusionOrNote: 'Notice that annual compounding would yield NPR 121,000. Semi-annual compounding yields NPR 550.63 extra due to more frequent reinvestment of accrued interest.',
    status: 'verified',
    sourceReferences: [
      {
        name: 'CDC Nepal Class 10 Compulsory Mathematics Curriculum',
        url: 'https://moecdc.gov.np/',
        retrievedAt: '2026-10-23',
        license: 'public_curriculum'
      }
    ]
  }
];
