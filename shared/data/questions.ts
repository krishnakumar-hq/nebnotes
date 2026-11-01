import { SolvedQuestion } from '../types';
import { GRADE12_SCIENCE_QUESTIONS } from './grade12ScienceQuestions';
import { GRADE12_MANAGEMENT_QUESTIONS } from './grade12ManagementQuestions';
import { SEE_GRADE10_QUESTIONS } from './seeGrade10Questions';
import { GRADE11_SCIENCE_QUESTIONS } from './grade11ScienceQuestions';
import { GRADE11_ENGLISH_QUESTIONS } from './grade11EnglishQuestions';
import { GRADE12_ENGLISH_QUESTIONS } from './grade12EnglishQuestions';
import { GRADE11_MANAGEMENT_QUESTIONS } from './grade11ManagementQuestions';
import { BASIC_SECONDARY_QUESTIONS } from './basicSecondaryQuestions';
import { GRADE11_NEPALI_QUESTIONS } from './grade11NepaliQuestions';
import { GRADE12_NEPALI_QUESTIONS_LESSON1 } from './grade12NepaliQuestionsLesson1';

export { GRADE12_SCIENCE_QUESTIONS } from './grade12ScienceQuestions';
export { GRADE12_MANAGEMENT_QUESTIONS } from './grade12ManagementQuestions';
export { SEE_GRADE10_QUESTIONS } from './seeGrade10Questions';
export { GRADE11_SCIENCE_QUESTIONS } from './grade11ScienceQuestions';
export { GRADE11_ENGLISH_QUESTIONS } from './grade11EnglishQuestions';
export { GRADE12_ENGLISH_QUESTIONS } from './grade12EnglishQuestions';
export { GRADE11_MANAGEMENT_QUESTIONS } from './grade11ManagementQuestions';
export { BASIC_SECONDARY_QUESTIONS } from './basicSecondaryQuestions';
export { GRADE11_NEPALI_QUESTIONS } from './grade11NepaliQuestions';
export { GRADE12_NEPALI_QUESTIONS_LESSON1 } from './grade12NepaliQuestionsLesson1';

export const SOLVED_QUESTIONS: SolvedQuestion[] = [
  ...GRADE12_SCIENCE_QUESTIONS,
  ...GRADE12_MANAGEMENT_QUESTIONS,
  ...SEE_GRADE10_QUESTIONS,
  ...GRADE11_SCIENCE_QUESTIONS,
  ...GRADE11_ENGLISH_QUESTIONS,
  ...GRADE12_ENGLISH_QUESTIONS,
  ...GRADE11_NEPALI_QUESTIONS,
  ...GRADE12_NEPALI_QUESTIONS_LESSON1,
  ...GRADE11_MANAGEMENT_QUESTIONS,
  ...BASIC_SECONDARY_QUESTIONS,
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
  {
    id: 'q-g12-phy-05',
    chapterId: 'g12-phy-c01',
    subjectId: 'g12-sci-physics',
    grade: '12',
    stream: 'science',
    type: 'vsa',
    questionText: 'What is the physical significance of the radius of gyration of a rotating rigid body? Why are the flywheels of steam and diesel engines deliberately constructed with a heavy outer rim and thin spokes?',
    marks: 1,
    difficulty: 'easy',
    curriculumRef: 'Unit 1: Moment of Inertia and Radius of Gyration',
    intermediateSteps: [
      '**1. Physical Significance:** Radius of gyration ($k = \\sqrt{I/M}$) indicates how the mass of a rotating body is distributed relative to the axis of rotation. A larger $k$ means mass is concentrated further away from the axis, resulting in a much larger moment of inertia ($I = M k^2$).',
      '**2. Flywheel Construction:** Flywheels are manufactured with heavy outer rims and thin spokes so that almost the entire mass $M$ is placed at the maximum possible radial distance $R$ from the axle. This maximizes $k$ and consequently maximizes $I = M k^2$. A large moment of inertia prevents sudden speed fluctuations during cycle variations, delivering smooth rotational motion.'
    ],
    finalAnswer: 'The radius of gyration represents the effective distance of mass distribution from the rotation axis. Flywheels have heavy rims to maximize radius of gyration (k), maximizing moment of inertia (I = Mk²) to resist sudden fluctuations in speed.',
    status: 'verified',
    sourceReferences: [
      {
        name: 'CDC Nepal Grade 12 Physics Curriculum Guidelines',
        url: 'https://moecdc.gov.np/',
        retrievedAt: '2026-10-23',
        license: 'public_curriculum'
      }
    ]
  },
  {
    id: 'q-g12-phy-06',
    chapterId: 'g12-phy-c01',
    subjectId: 'g12-sci-physics',
    grade: '12',
    stream: 'science',
    type: 'vsa',
    questionText: 'Is the moment of inertia of a rigid body a scalar or a vector quantity? Does it depend on the body’s angular velocity or external torque?',
    marks: 1,
    difficulty: 'easy',
    curriculumRef: 'Unit 1: Rotational Dynamics Concepts',
    intermediateSteps: [
      '**1. Nature of Quantity:** Moment of inertia is neither a scalar nor a vector; it is a **tensor** of rank 2 because its value depends on the orientation of the chosen axis in three-dimensional space.',
      '**2. Independence of Kinematic/Dynamic Quantities:** Moment of inertia does NOT depend on angular velocity ($\\omega$), angular acceleration ($\\alpha$), or applied torque ($\\tau$). It is purely a geometric and structural property determined strictly by: (a) total mass of the body, (b) distribution of mass relative to the axis, and (c) position and orientation of the rotational axis.'
    ],
    finalAnswer: 'Moment of inertia is a tensor (rank-2) and does NOT depend on angular velocity or torque. It depends solely on total mass, mass distribution, and the position/orientation of the rotation axis.',
    status: 'verified',
    sourceReferences: [
      {
        name: 'NEB Class 12 Physics Theoretical Question Bank',
        url: 'https://neb.gov.np/',
        retrievedAt: '2026-10-23',
        license: 'public_curriculum'
      }
    ]
  },
  {
    id: 'q-g12-phy-07',
    chapterId: 'g12-phy-c01',
    subjectId: 'g12-sci-physics',
    grade: '12',
    stream: 'science',
    type: 'derivation',
    questionText: 'A rigid body of mass $M$ and radius $R$ rolls without slipping on a horizontal plane with linear velocity $v$. Derive an expression for its total kinetic energy in terms of its radius of gyration $k$. Hence, calculate the fraction of total kinetic energy associated with rotation for a uniform circular disc.',
    marks: 4,
    difficulty: 'medium',
    curriculumRef: 'Unit 1: Kinetic Energy of Rolling Motion',
    isModelQuestion: true,
    intermediateSteps: [
      '**Step 1: Partition of Kinetic Energy:** Rolling without slipping is a superposition of pure linear translation of the center of mass (CM) and pure rotation about an axis through the CM:\n$$K_{total} = K_{trans} + K_{rot} = \\frac{1}{2} M v^2 + \\frac{1}{2} I_{cm} \\omega^2$$',
      '**Step 2: Rolling without slipping constraint:** In pure rolling, the instantaneous point of contact with the ground is at rest, requiring:\n$$v = R \\omega \\implies \\omega = \\frac{v}{R}$$',
      '**Step 3: Introduce radius of gyration ($k$):** By definition, $I_{cm} = M k^2$. Substituting $I_{cm}$ and $\\omega$:\n$$K_{rot} = \\frac{1}{2} (M k^2) \\left(\\frac{v}{R}\\right)^2 = \\frac{1}{2} M v^2 \\left(\\frac{k^2}{R^2}\\right)$$',
      '**Step 4: Total Kinetic Energy Expression:**\n$$K_{total} = \\frac{1}{2} M v^2 + \\frac{1}{2} M v^2 \\left(\\frac{k^2}{R^2}\\right) = \\frac{1}{2} M v^2 \\left(1 + \\frac{k^2}{R^2}\\right)$$',
      '**Step 5: Fractional rotational energy for a uniform circular disc:** For a disc, $I_{cm} = \\frac{1}{2} M R^2 \\implies k^2/R^2 = 1/2 = 0.50$.\n$$\\frac{K_{rot}}{K_{total}} = \\frac{\\frac{1}{2} M v^2 (k^2/R^2)}{\\frac{1}{2} M v^2 (1 + k^2/R^2)} = \\frac{k^2/R^2}{1 + k^2/R^2} = \\frac{0.50}{1 + 0.50} = \\frac{0.50}{1.50} = \\frac{1}{3}$$'
    ],
    finalAnswer: 'Total Kinetic Energy: K_total = (1/2) * M * v² * (1 + k²/R²). For a circular disc, rotational KE is exactly 1/3 (or 33.33%) of the total kinetic energy.',
    conclusionOrNote: 'For a disc, 2/3 (66.67%) of the kinetic energy is translational and 1/3 (33.33%) is rotational.',
    status: 'verified',
    sourceReferences: [
      {
        name: 'NEB Grade 12 Physics Model Examination',
        url: 'https://neb.gov.np/',
        retrievedAt: '2026-10-23',
        license: 'public_curriculum'
      }
    ]
  },
  {
    id: 'q-g12-phy-08',
    chapterId: 'g12-phy-c01',
    subjectId: 'g12-sci-physics',
    grade: '12',
    stream: 'science',
    type: 'derivation',
    questionText: 'Establish the fundamental relationship between external torque and angular momentum for a rotating rigid body: $\\tau = \\frac{dL}{dt}$. Hence, state and prove the law of conservation of angular momentum.',
    marks: 4,
    difficulty: 'medium',
    curriculumRef: 'Unit 1: Angular Momentum and Torque Relationship',
    intermediateSteps: [
      '**Step 1: Define Angular Momentum of a Rigid Body:** The angular momentum $L$ of a rigid body rotating about a fixed axis with angular velocity $\\omega$ is given by $L = I \\omega$, where $I$ is the moment of inertia about the axis.',
      '**Step 2: Differentiating with respect to time ($t$):**\n$$\\frac{dL}{dt} = \\frac{d}{dt}(I \\omega)$$',
      'For a rigid body rotating about a fixed axis, its mass distribution and geometry are invariable, so $I$ is constant over time:\n$$\\frac{dL}{dt} = I \\left(\\frac{d\\omega}{dt}\\right)$$',
      '**Step 3: Substitute angular acceleration ($\\alpha$):** By definition, $\\alpha = \\frac{d\\omega}{dt}$.\n$$\\frac{dL}{dt} = I \\alpha$$',
      '**Step 4: Relate with Torque:** From Newton’s rotational law, the applied torque is $\\tau = I \\alpha$. Therefore:\n$$\\tau = \\frac{dL}{dt}$$',
      '**Step 5: Statement & Proof of Conservation of Angular Momentum:**\n- *Statement:* If the net external torque acting on a rotating system is zero ($\\tau_{ext} = 0$), the total angular momentum of the system remains strictly constant.\n- *Proof:* Since $\\tau = \\frac{dL}{dt}$, if $\\tau_{ext} = 0$, then:\n$$\\frac{dL}{dt} = 0 \\implies L = \\text{constant} \\implies I_1 \\omega_1 = I_2 \\omega_2$$'
    ],
    finalAnswer: 'Relation: τ = dL/dt. Conservation: If τ_ext = 0, then L = Iω = constant (I₁ω₁ = I₂ω₂).',
    status: 'verified',
    sourceReferences: [
      {
        name: 'CDC Class 12 Physics Syllabus Unit 1',
        url: 'https://moecdc.gov.np/',
        retrievedAt: '2026-10-23',
        license: 'public_curriculum'
      }
    ]
  },
  {
    id: 'q-g12-phy-09',
    chapterId: 'g12-phy-c01',
    subjectId: 'g12-sci-physics',
    grade: '12',
    stream: 'science',
    type: 'numerical',
    questionText: 'A heavy industrial flywheel of mass $120\\text{ kg}$ and radius of gyration $0.6\\text{ m}$ is mounted on a frictionless horizontal axle. A steady torque of $216\\text{ N}\\cdot\\text{m}$ is applied to it from rest. Calculate: (i) the angular acceleration produced, (ii) the angular velocity attained after $10\\text{ s}$, (iii) the kinetic energy acquired after $10\\text{ s}$, and (iv) the instantaneous power delivered at $t = 10\\text{ s}$.',
    marks: 4,
    difficulty: 'hard',
    curriculumRef: 'Unit 1: Dynamics of Rotational Motion and Energy',
    pastExamYear: 2079,
    givenData: [
      'Mass of flywheel $M = 120\\text{ kg}$',
      'Radius of gyration $k = 0.6\\text{ m}$',
      'Constant torque $\\tau = 216\\text{ N}\\cdot\\text{m}$',
      'Initial angular velocity $\\omega_0 = 0\\text{ rad/s}$',
      'Time elapsed $t = 10\\text{ s}$'
    ],
    toCalculateOrProve: 'Angular acceleration (α), angular velocity at 10s (ω), kinetic energy (K_rot), and instantaneous power (P)',
    relevantFormula: 'I = M k^2, \\quad \\tau = I \\alpha, \\quad \\omega = \\omega_0 + \\alpha t, \\quad K = \\frac{1}{2} I \\omega^2, \\quad P = \\tau \\omega',
    intermediateSteps: [
      '**Step 1: Calculate Moment of Inertia ($I$):**\n$$I = M k^2 = 120 \\times (0.6)^2 = 120 \\times 0.36 = 43.2 \\text{ kg}\\cdot\\text{m}^2$$',
      '**Step 2: Calculate Angular Acceleration ($\\alpha$):**\n$$\\alpha = \\frac{\\tau}{I} = \\frac{216}{43.2} = 5.0 \\text{ rad/s}^2$$',
      '**Step 3: Calculate Angular Velocity after $10\\text{ s}$ ($\\omega$):**\n$$\\omega = \\omega_0 + \\alpha t = 0 + (5.0 \\times 10) = 50 \\text{ rad/s}$$',
      '**Step 4: Calculate Rotational Kinetic Energy after $10\\text{ s}$ ($K_{rot}$):**\n$$K_{rot} = \\frac{1}{2} I \\omega^2 = \\frac{1}{2} \\times 43.2 \\times (50)^2 = 21.6 \\times 2500 = 54,000 \\text{ J} = 54.0 \\text{ kJ}$$',
      '**Step 5: Calculate Instantaneous Power at $t = 10\\text{ s}$ ($P$):**\n$$P = \\tau \\times \\omega = 216 \\times 50 = 10,800 \\text{ W} = 10.8 \\text{ kW}$$',
      '*(Self-check via Work-Energy Theorem: Total angle turned $\\theta = \\omega_0 t + \\frac{1}{2} \\alpha t^2 = 0 + 0.5 \\times 5 \\times 100 = 250\\text{ rad}$. Work done $W = \\tau \\theta = 216 \\times 250 = 54,000\\text{ J}$, which exactly matches $K_{rot}$.)*'
    ],
    finalAnswer: 'Angular acceleration α = 5 rad/s²; Angular velocity ω = 50 rad/s; Rotational KE = 54 kJ; Instantaneous power = 10.8 kW',
    unit: 'rad/s², rad/s, kJ, and kW',
    status: 'verified',
    sourceReferences: [
      {
        name: 'NEB Class 12 Board Exam 2079 (Physics)',
        url: 'https://neb.gov.np/',
        retrievedAt: '2026-10-23',
        license: 'public_curriculum'
      }
    ]
  },
  {
    id: 'q-g12-phy-10',
    chapterId: 'g12-phy-c01',
    subjectId: 'g12-sci-physics',
    grade: '12',
    stream: 'science',
    type: 'numerical',
    questionText: 'A uniform solid sphere of mass $5\\text{ kg}$ and radius $0.2\\text{ m}$ rolls without slipping up an inclined plane making an angle of $30^\\circ$ with the horizontal. Its initial translational velocity at the bottom of the incline is $6\\text{ m/s}$. Find: (i) the initial total kinetic energy of the sphere, (ii) the maximum linear distance it travels up along the incline before momentarily coming to rest, and (iii) the linear deceleration experienced by the sphere during its ascent. (Take $g = 9.8\\text{ m/s}^2$)',
    marks: 4,
    difficulty: 'hard',
    curriculumRef: 'Unit 1: Energy Conservation in Rolling Motion',
    pastExamYear: 2080,
    givenData: [
      'Mass of solid sphere $M = 5\\text{ kg}$',
      'Radius of sphere $R = 0.2\\text{ m}$',
      'Inclination angle $\\theta = 30^\\circ$',
      'Initial translational speed $v_0 = 6\\text{ m/s}$',
      'For solid sphere: $I = \\frac{2}{5} M R^2 \\implies \\frac{k^2}{R^2} = \\frac{2}{5} = 0.40$',
      'Acceleration due to gravity $g = 9.8\\text{ m/s}^2$'
    ],
    toCalculateOrProve: 'Initial total kinetic energy (K_tot), maximum distance along incline (s), and deceleration (a)',
    relevantFormula: 'K_{tot} = \\frac{1}{2} M v^2 \\left(1 + \\frac{k^2}{R^2}\\right), \\quad Mgh = K_{tot}, \\quad s = \\frac{h}{\\sin\\theta}, \\quad a = \\frac{g \\sin\\theta}{1 + k^2/R^2}',
    intermediateSteps: [
      '**Step 1: Calculate Initial Total Kinetic Energy ($K_{tot}$):**\n$$K_{tot} = \\frac{1}{2} M v_0^2 \\left(1 + \\frac{k^2}{R^2}\\right) = \\frac{1}{2} \\times 5 \\times (6)^2 \\times (1 + 0.40) = 2.5 \\times 36 \\times 1.40 = 126.0 \\text{ J}$$',
      '**Step 2: Calculate Maximum Vertical Height ($h$):**\nBy conservation of mechanical energy, all kinetic energy converts into gravitational potential energy at the peak ($v=0$):\n$$Mgh = K_{tot} \\implies 5 \\times 9.8 \\times h = 126.0 \\implies 49 h = 126.0 \\implies h = \\frac{126}{49} = 2.5714 \\text{ m}$$',
      '**Step 3: Calculate Distance along Incline ($s$):**\nFrom geometry, $\\sin\\theta = \\frac{h}{s} \\implies s = \\frac{h}{\\sin(30^\\circ)}$:\n$$s = \\frac{2.5714}{0.50} = 5.143 \\text{ m}$$',
      '**Step 4: Calculate Linear Deceleration ($a$):**\n$$a = \\frac{g \\sin\\theta}{1 + \\frac{k^2}{R^2}} = \\frac{9.8 \\times \\sin(30^\\circ)}{1 + 0.40} = \\frac{9.8 \\times 0.50}{1.40} = \\frac{4.9}{1.40} = 3.50 \\text{ m/s}^2$$',
      '*(Kinematic Verification: $v^2 = u^2 - 2as \\implies 0 = 6^2 - 2(3.50)s \\implies 7s = 36 \\implies s = 36/7 = 5.143\\text{ m}$. Completely verified!)*'
    ],
    finalAnswer: 'Initial total KE = 126.0 J; Maximum distance along incline = 5.14 m; Deceleration = 3.50 m/s²',
    unit: 'J, m, and m/s²',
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
  {
    id: 'q-g12-acc-02',
    chapterId: 'g12-acc-c01',
    subjectId: 'g12-mgmt-acc',
    grade: '12',
    stream: 'management',
    type: 'numerical',
    questionText: 'Pokhara Renewable Energy Ltd. issued 40,000 equity shares of NPR 100 each payable as: NPR 25 on Application, NPR 45 on Allotment, and NPR 30 on First & Final Call. Applications were received for 60,000 shares. Allotment was finalized as follows: (i) Applicants for 10,000 shares were rejected and their application money was refunded, (ii) Applicants for 50,000 shares were allotted 40,000 shares on a pro-rata basis. Excess application money was adjusted towards the amount due on allotment. All moneys due on allotment and call were duly received in full. Prepare the Pro-rata Allotment Table and pass necessary journal entries in the books of the company.',
    marks: 5,
    difficulty: 'medium',
    curriculumRef: 'Unit 2: Pro-Rata Allotment and Application Adjustment (Acc.104)',
    intermediateSteps: [
      '**Step 1: Pro-Rata Allotment & Cash Allocation Table:**\n\n| Category | Applied Shares | Allotted Shares | App. Money Received (Dr Bank @ 25) | To Share Capital (@ 25) | Excess App. Money | Adjusted to Allotment | Refund (Cr Bank) |\n| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |\n| **Cat A (Rejected)** | 10,000 | Nil | NPR 250,000 | Nil | NPR 250,000 | Nil | NPR 250,000 |\n| **Cat B (Pro-rata 5:4)** | 50,000 | 40,000 | NPR 1,250,000 | NPR 1,000,000 | NPR 250,000 | NPR 250,000 | Nil |\n| **Total** | **60,000** | **40,000** | **NPR 1,500,000** | **NPR 1,000,000** | **NPR 500,000** | **NPR 250,000** | **NPR 250,000** |',
      '**Step 2: Journal Entries on Application:**\n1. Receipt of Application Money on 60,000 shares @ NPR 25:\n```\nBank A/C (60,000 * NPR 25) ................. Dr. NPR 1,500,000\n    To Share Application A/C                         NPR 1,500,000\n(Being application money received on 60,000 shares @ NPR 25)\n```\n2. Transfer of Application Money to Share Capital, Allotment & Bank:\n```\nShare Application A/C ..................... Dr. NPR 1,500,000\n    To Share Capital A/C (40,000 * NPR 25)           NPR 1,000,000\n    To Share Allotment A/C (Excess adjusted)         NPR   250,000\n    To Bank A/C (10,000 rejected shares refunded)    NPR   250,000\n(Being application money transferred to capital, excess adjusted, and balance refunded)\n```',
      '**Step 3: Journal Entries on Allotment:**\n1. Allotment Money Due on 40,000 shares @ NPR 45:\n```\nShare Allotment A/C (40,000 * NPR 45) ..... Dr. NPR 1,800,000\n    To Share Capital A/C                             NPR 1,800,000\n(Being allotment money due on 40,000 shares @ NPR 45)\n```\n2. Receipt of Allotment Money (Net of NPR 250,000 advance adjustment):\n$$\\text{Net Cash Received} = \\text{NPR } 1,800,000 - \\text{NPR } 250,000 = \\text{NPR } 1,550,000$$\n```\nBank A/C .................................. Dr. NPR 1,550,000\n    To Share Allotment A/C                           NPR 1,550,000\n(Being balance allotment money received in full)\n```',
      '**Step 4: Journal Entries on First & Final Call:**\n1. Call Due on 40,000 shares @ NPR 30:\n```\nShare First & Final Call A/C (40,000 * 30) .. Dr. NPR 1,200,000\n    To Share Capital A/C                             NPR 1,200,000\n(Being first and final call due on 40,000 shares @ NPR 30)\n```\n2. Call Money Received in Full:\n```\nBank A/C .................................. Dr. NPR 1,200,000\n    To Share First & Final Call A/C                  NPR 1,200,000\n(Being first and final call received in full)\n```'
    ],
    finalAnswer: 'Allotment Table completed. Net bank received on allotment = NPR 1,550,000; First & final call bank received = NPR 1,200,000; Total share capital credited = NPR 4,000,000.',
    conclusionOrNote: 'Notice that Share Allotment A/C balances out to zero: Dr NPR 1,800,000 against Cr NPR 250,000 (from application) + Cr NPR 1,550,000 (from bank).',
    status: 'verified',
    sourceReferences: [
      {
        name: 'NEB Accountancy Practical Problem Bank (Acc.104)',
        url: 'https://moecdc.gov.np/',
        retrievedAt: '2026-10-23',
        license: 'public_curriculum'
      }
    ]
  },
  {
    id: 'q-g12-acc-03',
    chapterId: 'g12-acc-c01',
    subjectId: 'g12-mgmt-acc',
    grade: '12',
    stream: 'management',
    type: 'numerical',
    questionText: 'Lumbini Agro Industries Ltd. issued 20,000 equity shares of NPR 100 each at a premium of NPR 20 per share, payable as follows: NPR 30 on Application, NPR 50 on Allotment (including premium of NPR 20), and NPR 40 on First & Final Call. All shares were fully subscribed and allotted. Hari, holding 400 shares, failed to pay the allotment money, but paid his arrears along with the first & final call. Sita, holding 200 shares, paid the entire remaining call money in advance along with her allotment money. Pass necessary journal entries for the Allotment stage and the First & Final Call stage.',
    marks: 5,
    difficulty: 'hard',
    curriculumRef: 'Unit 2: Calls-in-Arrears and Calls-in-Advance at Premium',
    intermediateSteps: [
      '**Step 1: Allotment Due on 20,000 shares @ NPR 50 (Capital NPR 30 + Premium NPR 20):**\n```\nShare Allotment A/C (20,000 * NPR 50) ..... Dr. NPR 1,000,000\n    To Share Capital A/C (20,000 * NPR 30)           NPR   600,000\n    To Securities Premium A/C (20,000 * NPR 20)      NPR   400,000\n(Being allotment money due including premium of NPR 20 per share)\n```',
      '**Step 2: Allotment Cash Received with Arrears & Advance:**\n- Allotment due = NPR 1,000,000.\n- Hari\'s Calls-in-Arrears on Allotment = $400 \\times \\text{NPR } 50 = \\text{NPR } 20,000$.\n- Sita\'s Calls-in-Advance (First & Final Call paid early) = $200 \\times \\text{NPR } 40 = \\text{NPR } 8,000$.\n- Actual cash received in bank = $\\text{NPR } 1,000,000 - \\text{NPR } 20,000 + \\text{NPR } 8,000 = \\text{NPR } 988,000$.\n```\nBank A/C .................................. Dr. NPR   988,000\nCalls-in-Arrears A/C (Hari: 400 * 50) ..... Dr. NPR    20,000\n    To Share Allotment A/C                           NPR 1,000,000\n    To Calls-in-Advance A/C (Sita: 200 * 40)         NPR     8,000\n(Being allotment received less arrears, plus calls in advance received)\n```',
      '**Step 3: First & Final Call Due on 20,000 shares @ NPR 40:**\n```\nShare First & Final Call A/C (20,000 * 40) .. Dr. NPR   800,000\n    To Share Capital A/C                             NPR   800,000\n(Being first and final call due on 20,000 shares @ NPR 40)\n```',
      '**Step 4: First & Final Call Cash Received:**\n- Total call due = NPR 800,000.\n- Less Sita\'s call money already adjusted from Calls-in-Advance = $\\text{NPR } 8,000$.\n- Net call money due from remaining shareholders = $\\text{NPR } 792,000$.\n- Hari pays his call money ($400 \\times 40 = \\text{NPR } 16,000$) PLUS his past allotment arrears ($\\text{NPR } 20,000$).\n- Total cash deposited into Bank = $\\text{NPR } 792,000 + \\text{NPR } 20,000 = \\text{NPR } 812,000$.\n```\nBank A/C .................................. Dr. NPR   812,000\nCalls-in-Advance A/C (Sita) ............... Dr. NPR     8,000\n    To Share First & Final Call A/C                  NPR   800,000\n    To Calls-in-Arrears A/C (Hari settlement)        NPR    20,000\n(Being call money received, calls-in-advance adjusted, and past arrears cleared)\n```'
    ],
    finalAnswer: 'Allotment bank received = NPR 988,000; First & Final call bank received = NPR 812,000; Calls-in-Advance and Calls-in-Arrears accounts both cleared to zero balance.',
    conclusionOrNote: 'This problem demonstrates how Calls-in-Arrears and Calls-in-Advance can occur concurrently in the same board question.',
    status: 'verified',
    sourceReferences: [
      {
        name: 'NEB Management Principles of Accounting Specification',
        url: 'https://moecdc.gov.np/',
        retrievedAt: '2026-10-23',
        license: 'public_curriculum'
      }
    ]
  },
  {
    id: 'q-g12-acc-04',
    chapterId: 'g12-acc-c01',
    subjectId: 'g12-mgmt-acc',
    grade: '12',
    stream: 'management',
    type: 'numerical',
    questionText: 'Everest Infotech Ltd. issued 10,000 equity shares of NPR 100 each at a premium of 10% (NPR 10 per share) payable as: NPR 30 on Application, NPR 40 on Allotment (including premium), and NPR 40 on First & Final Call. Sunil, who held 300 shares, failed to pay the allotment money and the first & final call money. His shares were forfeited by the Board of Directors. Subsequently, 200 of these forfeited shares were re-issued to Ramesh as fully paid-up for NPR 80 per share. Pass necessary journal entries for: (i) Forfeiture of 300 shares, (ii) Re-issue of 200 shares, and (iii) Transfer of profit on re-issue to Capital Reserve.',
    marks: 5,
    difficulty: 'hard',
    curriculumRef: 'Unit 2: Forfeiture with Unpaid Premium and Partial Re-issue',
    isModelQuestion: true,
    pastExamYear: 2080,
    intermediateSteps: [
      '**Step 1: Analyze Default & Status of Premium:**\n- Face value = NPR 100 (fully called up).\n- Premium = NPR 10 per share (due on allotment).\n- Since Sunil defaulted on allotment, he DID NOT pay the premium.\n- Rule: When premium has NOT been received, Securities Premium A/C MUST be debited on forfeiture to cancel the credit previously booked during allotment due.',
      '**Step 2: Journal Entry for Forfeiture of 300 Shares:**\n- Share Capital Dr = $300 \\times \\text{NPR } 100 = \\text{NPR } 30,000$.\n- Securities Premium Dr = $300 \\times \\text{NPR } 10 = \\text{NPR } 3,000$.\n- Amount received from Sunil = Application only = $300 \\times \\text{NPR } 30 = \\text{NPR } 9,000$ (credit to Share Forfeiture A/C).\n- Total unpaid (Calls-in-Arrears) = Allotment ($300 \\times 40 = 12,000$) + Call ($300 \\times 40 = 12,000$) = $\\text{NPR } 24,000$.\n```\nShare Capital A/C (300 * NPR 100) ........ Dr. NPR 30,000\nSecurities Premium A/C (300 * NPR 10) .... Dr. NPR  3,000\n    To Share Forfeiture A/C (300 * NPR 30)           NPR  9,000\n    To Calls-in-Arrears A/C (300 * NPR 80)           NPR 24,000\n(Being 300 shares forfeited for non-payment of allotment and call, premium cancelled)\n```',
      '**Step 3: Journal Entry for Re-issue of 200 Shares @ NPR 80 Fully Paid:**\n- Cash received = $200 \\times \\text{NPR } 80 = \\text{NPR } 16,000$.\n- Discount allowed on re-issue = $200 \\times (100 - 80) = 200 \\times \\text{NPR } 20 = \\text{NPR } 4,000$.\n- Share Capital credited = $200 \\times \\text{NPR } 100 = \\text{NPR } 20,000$.\n```\nBank A/C (200 * NPR 80) .................. Dr. NPR 16,000\nShare Forfeiture A/C (200 * NPR 20) ....... Dr. NPR  4,000\n    To Share Capital A/C (200 * NPR 100)             NPR 20,000\n(Being 200 forfeited shares re-issued @ NPR 80 as fully paid)\n```',
      '**Step 4: Journal Entry for Transfer to Capital Reserve:**\n- Total forfeiture money available on 300 shares = NPR 9,000.\n- Proportional forfeiture money on 200 re-issued shares = $\\frac{\\text{NPR } 9,000}{300} \\times 200 = \\text{NPR } 6,000$.\n- Less discount utilized on re-issue = NPR 4,000.\n- Net profit on re-issue = $\\text{NPR } 6,000 - \\text{NPR } 4,000 = \\text{NPR } 2,000$.\n```\nShare Forfeiture A/C ..................... Dr. NPR  2,000\n    To Capital Reserve A/C                           NPR  2,000\n(Being net gain on re-issue of 200 forfeited shares transferred to capital reserve)\n```'
    ],
    finalAnswer: 'Amount transferred to Capital Reserve = NPR 2,000. Balance retained in Share Forfeiture A/C (for 100 unreissued shares: 100 * NPR 30) = NPR 3,000.',
    conclusionOrNote: 'Common Pitfall: Had Sunil paid allotment, Securities Premium A/C would NOT be debited on forfeiture. Because he defaulted on allotment, cancelling the unpaid premium is mandatory.',
    status: 'verified',
    sourceReferences: [
      {
        name: 'NEB Model Paper 2080 Principles of Accounting',
        url: 'https://neb.gov.np/',
        retrievedAt: '2026-10-23',
        license: 'public_curriculum'
      }
    ]
  },
  {
    id: 'q-g12-acc-05',
    chapterId: 'g12-acc-c01',
    subjectId: 'g12-mgmt-acc',
    grade: '12',
    stream: 'management',
    type: 'numerical',
    questionText: 'Trishuli Cement Ltd. invited applications for 50,000 equity shares of NPR 100 each payable: NPR 30 on Application, NPR 40 on Allotment, and NPR 30 on First & Final Call. Total applications were received for 75,000 shares. Directors resolved: (i) To reject applications for 15,000 shares and refund their money, and (ii) To allot the remaining 60,000 applications pro-rata among 50,000 shares (ratio 6:5). Excess application money was adjusted toward allotment. Bikash, to whom 1,000 shares were allotted, failed to pay the allotment money and call money. His 1,000 shares were subsequently forfeited. 700 of these forfeited shares were later re-issued to Gita as fully paid-up for NPR 90 per share. Required: (a) Working notes for Bikash\'s net allotment arrears, (b) Journal entries for Forfeiture, Re-issue, and Transfer to Capital Reserve, (c) Ledger Accounts for Share Capital A/C and Share Forfeiture A/C, and (d) Extract of Balance Sheet showing the presentation of Share Capital.',
    marks: 8,
    difficulty: 'hard',
    curriculumRef: 'Unit 2: Comprehensive Board Problem with Ledgers & Balance Sheet Extract',
    isModelQuestion: true,
    pastExamYear: 2079,
    intermediateSteps: [
      '**Requirement (a): Working Notes for Bikash\'s Default on Allotment:**\n1. Allotted shares to Bikash = 1,000 shares.\n2. Applied shares by Bikash = $1,000 \\times \\frac{60,000}{50,000} = 1,200 \\text{ shares}$.\n3. Application money paid by Bikash = $1,200 \\times \\text{NPR } 30 = \\text{NPR } 36,000$.\n4. Application money required on 1,000 shares = $1,000 \\times \\text{NPR } 30 = \\text{NPR } 30,000$.\n5. Excess application money adjusted to allotment = $\\text{NPR } 36,000 - \\text{NPR } 30,000 = \\text{NPR } 6,000$.\n6. Total allotment money due from Bikash = $1,000 \\times \\text{NPR } 40 = \\text{NPR } 40,000$.\n7. **Net Calls-in-Arrears on Allotment** = $\\text{NPR } 40,000 - \\text{NPR } 6,000 = \\mathbf{NPR\\ 34,000}$.\n8. Calls-in-Arrears on First & Final Call = $1,000 \\times \\text{NPR } 30 = \\mathbf{NPR\\ 30,000}$.\n9. Total Calls-in-Arrears = $\\text{NPR } 34,000 + \\text{NPR } 30,000 = \\mathbf{NPR\\ 64,000}$.\n10. Total amount received from Bikash (credited to Share Forfeiture) = Application money paid = $\\mathbf{NPR\\ 36,000}$.',
      '**Requirement (b): Journal Entries:**\n1. **Forfeiture of 1,000 Shares:**\n```\nShare Capital A/C (1,000 * NPR 100) ....... Dr. NPR 100,000\n    To Share Forfeiture A/C                           NPR  36,000\n    To Calls-in-Arrears A/C                           NPR  64,000\n(Being 1,000 shares forfeited for non-payment of allotment and call)\n```\n2. **Re-issue of 700 Shares @ NPR 90 Fully Paid:**\n- Cash received = $700 \\times 90 = \\text{NPR } 63,000$.\n- Discount on re-issue = $700 \\times (100 - 90) = \\text{NPR } 7,000$.\n```\nBank A/C (700 * NPR 90) ................... Dr. NPR  63,000\nShare Forfeiture A/C (700 * NPR 10) ....... Dr. NPR   7,000\n    To Share Capital A/C (700 * NPR 100)              NPR  70,000\n(Being 700 forfeited shares re-issued @ NPR 90 as fully paid)\n```\n3. **Transfer to Capital Reserve:**\n- Forfeiture amount on 700 re-issued shares = $\\frac{\\text{NPR } 36,000}{1,000} \\times 700 = \\text{NPR } 25,200$.\n- Less discount utilized = NPR 7,000.\n- Net gain transferred = $\\text{NPR } 25,200 - \\text{NPR } 7,000 = \\mathbf{NPR\\ 18,200}$.\n```\nShare Forfeiture A/C ..................... Dr. NPR  18,200\n    To Capital Reserve A/C                            NPR  18,200\n(Being profit on re-issue of 700 shares transferred to capital reserve)\n```',
      '**Requirement (c): Ledger Accounts:**\n\n```text\nDr.                            SHARE CAPITAL ACCOUNT                               Cr.\nDate       Particulars          Amount (NPR)   Date       Particulars          Amount (NPR)\n-------------------------------------------------------------------------------------------\n           To Share Forfeiture        36,000              By Balance b/d         5,000,000\n           To Calls-in-Arrears        64,000              By Bank (Re-issue)        63,000\n           To Balance c/d          4,970,000              By Share Forfeiture        7,000\n-------------------------------------------------------------------------------------------\n           Total                   5,070,000              Total                  5,070,000\n-------------------------------------------------------------------------------------------\n\nDr.                          SHARE FORFEITURE ACCOUNT                             Cr.\nDate       Particulars          Amount (NPR)   Date       Particulars          Amount (NPR)\n-------------------------------------------------------------------------------------------\n           To Share Capital (Disc)     7,000              By Share Capital          36,000\n           To Capital Reserve         18,200\n           To Balance c/d (300 sh)    10,800\n-------------------------------------------------------------------------------------------\n           Total                      36,000              Total                     36,000\n-------------------------------------------------------------------------------------------\n```',
      '**Requirement (d): Extract of Balance Sheet:**\n\n```text\nTRISHULI CEMENT LTD.\nStatement of Financial Position (Balance Sheet Extract as at Date)\n===============================================================================\nParticulars                                                         Amount (NPR)\n===============================================================================\nEQUITY AND LIABILITIES:\n1. Shareholders\' Equity:\n   (a) Share Capital:\n       - Issued Capital: 50,000 Equity Shares of NPR 100 each         5,000,000\n       - Subscribed & Fully Paid-up Capital:\n         49,700 Equity Shares of NPR 100 each fully paid             4,970,000\n       - Add: Share Forfeiture Account (Balance on 300 shares)           10,800\n                                                                    -----------\n         Total Paid-up Share Capital                                  4,980,800\n\n   (b) Reserves and Surplus:\n       - Capital Reserve                                                 18,200\n===============================================================================\n```'
    ],
    finalAnswer: 'Net arrears on allotment = NPR 34,000; Capital Reserve transferred = NPR 18,200; Retained Share Forfeiture balance on 300 unreissued shares = NPR 10,800; Total Paid-up Capital on Balance Sheet = NPR 4,980,800.',
    conclusionOrNote: 'Verification of Forfeiture Account balance: $36,000 - 7,000 - 18,200 = 10,800$. Exactly matches $300 \\text{ shares} \\times \\text{NPR } 36 = \\text{NPR } 10,800$.',
    status: 'verified',
    sourceReferences: [
      {
        name: 'NEB Board Question Paper 2079 (Acc.104)',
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
  },
  {
    id: 'q-g10-cmath-02',
    chapterId: 'g10-cmath-c02',
    subjectId: 'g10-cmath',
    grade: '10',
    stream: 'general',
    type: 'numerical',
    questionText: 'A metallic solid right circular cone of base radius $6\\text{ cm}$ and height $8\\text{ cm}$ is melted and recast into small identical spherical lead shots of radius $1\\text{ cm}$ each without any loss of metal. Find: (i) the total number of spherical lead shots formed, and (ii) the total combined surface area of all the newly formed spherical lead shots. (Take $\\pi = \\frac{22}{7}$)',
    marks: 5,
    difficulty: 'medium',
    curriculumRef: 'SEE Compulsory Mathematics Mensuration (Cylinder, Sphere & Cone)',
    isModelQuestion: true,
    pastExamYear: 2080,
    givenData: [
      'Radius of cone $r_c = 6\\text{ cm}$',
      'Height of cone $h_c = 8\\text{ cm}$',
      'Radius of each sphere $r_s = 1\\text{ cm}$',
      'Volume is conserved during melting and recasting'
    ],
    toCalculateOrProve: 'Number of spherical shots (N) and total combined surface area (A_total)',
    relevantFormula: 'V_{cone} = \\frac{1}{3}\\pi r_c^2 h_c, \\quad V_{sphere} = \\frac{4}{3}\\pi r_s^3, \\quad N = \\frac{V_{cone}}{V_{sphere}}, \\quad A_{total} = N \\times (4\\pi r_s^2)',
    intermediateSteps: [
      '**Step 1: Calculate Volume of the Cone:**\n$$V_{cone} = \\frac{1}{3} \\pi r_c^2 h_c = \\frac{1}{3} \\times \\pi \\times (6)^2 \\times 8 = \\frac{1}{3} \\times \\pi \\times 36 \\times 8 = 96\\pi \\text{ cm}^3$$',
      '**Step 2: Calculate Volume of One Spherical Shot:**\n$$V_{sphere} = \\frac{4}{3} \\pi r_s^3 = \\frac{4}{3} \\pi (1)^3 = \\frac{4}{3}\\pi \\text{ cm}^3$$',
      '**Step 3: Calculate Number of Spherical Shots ($N$):**\n$$N = \\frac{V_{cone}}{V_{sphere}} = \\frac{96\\pi}{\\frac{4}{3}\\pi} = 96 \\times \\frac{3}{4} = 24 \\times 3 = 72 \\text{ lead shots}$$',
      '**Step 4: Surface Area of One Spherical Shot:**\n$$A_1 = 4 \\pi r_s^2 = 4 \\times \\frac{22}{7} \\times (1)^2 = \\frac{88}{7} = 12.5714 \\text{ cm}^2$$',
      '**Step 5: Total Surface Area of All 72 Spherical Shots:**\n$$A_{total} = 72 \\times \\frac{88}{7} = \\frac{6,336}{7} \\approx 905.14 \\text{ cm}^2$$'
    ],
    finalAnswer: 'Number of spherical lead shots = 72; Total combined surface area = 905.14 cm²',
    unit: 'shots and cm²',
    conclusionOrNote: 'Notice that while total volume remains invariant (96π cm³), the surface area increases substantially after recasting into smaller particles.',
    status: 'verified',
    sourceReferences: [
      {
        name: 'SEE Model Question 2080 (Compulsory Mathematics)',
        url: 'https://moecdc.gov.np/',
        retrievedAt: '2026-10-23',
        license: 'public_curriculum'
      }
    ]
  },

  // Grade 11 Science (Physics)
  {
    id: 'q-g11-phy-01',
    chapterId: 'g11-phy-c01',
    subjectId: 'g11-sci-physics',
    grade: '11',
    stream: 'science',
    type: 'derivation',
    questionText: 'State the parallelogram law of vector addition. Derive an analytical expression for the magnitude and direction of the resultant of two vectors $\\vec{P}$ and $\\vec{Q}$ acting at a point inclined at an angle $\\theta$ to each other.',
    marks: 4,
    difficulty: 'medium',
    curriculumRef: 'Unit 1: Parallelogram Law of Vectors (NEB Class 11)',
    isModelQuestion: true,
    intermediateSteps: [
      '**1. Statement:** If two vectors are represented both in magnitude and direction by the two adjacent sides of a parallelogram drawn from a common vertex, their resultant vector is represented completely by the diagonal of the parallelogram originating from that same vertex.',
      '**2. Setup:** Let $\\vec{OA} = \\vec{P}$ and $\\vec{OB} = \\vec{Q}$ make an angle $\\theta$ at point $O$. Complete parallelogram $OACB$. Diagonal $\\vec{OC} = \\vec{R}$. Drop a perpendicular $CD$ on $OA$ produced.',
      '**3. Geometrical Resolution:** In $\\Delta CAD$:\n$$AD = AC \\cos\\theta = Q \\cos\\theta, \\quad CD = AC \\sin\\theta = Q \\sin\\theta$$',
      '**4. Applying Pythagoras Theorem in $\\Delta ODC$:**\n$$OC^2 = OD^2 + CD^2 = (OA + AD)^2 + CD^2$$\n$$R^2 = (P + Q\\cos\\theta)^2 + (Q\\sin\\theta)^2 = P^2 + 2PQ\\cos\\theta + Q^2(\\cos^2\\theta + \\sin^2\\theta)$$\n$$R = \\sqrt{P^2 + Q^2 + 2PQ\\cos\\theta}$$',
      '**5. Direction Angle $\\alpha$ with Vector $\\vec{P}$:**\n$$\\tan\\alpha = \\frac{CD}{OD} = \\frac{Q\\sin\\theta}{P + Q\\cos\\theta} \\implies \\alpha = \\tan^{-1}\\left(\\frac{Q\\sin\\theta}{P + Q\\cos\\theta}\\right)$$'
    ],
    finalAnswer: 'Resultant Magnitude: R = √(P² + Q² + 2PQ cos θ); Direction: α = arctan((Q sin θ) / (P + Q cos θ))',
    status: 'verified',
    sourceReferences: [
      {
        name: 'NEB Grade 11 Physics Model Paper',
        url: 'https://neb.gov.np/',
        retrievedAt: '2026-10-23',
        license: 'public_curriculum'
      }
    ]
  },
  {
    id: 'q-g11-phy-02',
    chapterId: 'g11-phy-c01',
    subjectId: 'g11-sci-physics',
    grade: '11',
    stream: 'science',
    type: 'numerical',
    questionText: 'Two vectors are given by $\\vec{A} = 2\\hat{i} + 3\\hat{j} + 4\\hat{k}$ and $\\vec{B} = 4\\hat{i} - 2\\hat{j} + 3\\hat{k}$. Calculate: (i) the scalar product $\\vec{A} \\cdot \\vec{B}$, (ii) the magnitude of both vectors, (iii) the angle between $\\vec{A}$ and $\\vec{B}$, and (iv) state whether the vectors are orthogonal.',
    marks: 4,
    difficulty: 'medium',
    curriculumRef: 'Unit 1: Dot Product of Vectors',
    givenData: [
      'Vector A = 2i + 3j + 4k',
      'Vector B = 4i - 2j + 3k'
    ],
    toCalculateOrProve: 'Dot product (A·B), magnitudes |A| and |B|, angle θ, and orthogonality test',
    relevantFormula: '\\vec{A} \\cdot \\vec{B} = A_x B_x + A_y B_y + A_z B_z, \\quad \\cos\\theta = \\frac{\\vec{A} \\cdot \\vec{B}}{|A||B|}',
    intermediateSteps: [
      '**Step 1: Calculate Dot Product:**\n$$\\vec{A} \\cdot \\vec{B} = (2)(4) + (3)(-2) + (4)(3) = 8 - 6 + 12 = 14$$',
      '**Step 2: Calculate Magnitude of $\\vec{A}$:**\n$$|\\vec{A}| = \\sqrt{2^2 + 3^2 + 4^2} = \\sqrt{4 + 9 + 16} = \\sqrt{29} \\approx 5.385$$',
      '**Step 3: Calculate Magnitude of $\\vec{B}$:**\n$$|\\vec{B}| = \\sqrt{4^2 + (-2)^2 + 3^2} = \\sqrt{16 + 4 + 9} = \\sqrt{29} \\approx 5.385$$',
      '**Step 4: Calculate Angle $\\theta$:**\n$$\\cos\\theta = \\frac{\\vec{A} \\cdot \\vec{B}}{|\\vec{A}||\\vec{B}|} = \\frac{14}{\\sqrt{29} \\times \\sqrt{29}} = \\frac{14}{29} \\approx 0.4828$$\n$$\\theta = \\cos^{-1}(0.4828) \\approx 61.13^\\circ$$',
      '**Step 5: Orthogonality Test:**\nFor two vectors to be orthogonal, their dot product must equal zero ($\\vec{A} \\cdot \\vec{B} = 0$). Since $\\vec{A} \\cdot \\vec{B} = 14 \\neq 0$, the vectors are **NOT orthogonal**.'
    ],
    finalAnswer: 'A·B = 14; |A| = √29; |B| = √29; Angle θ = 61.13°; Vectors are NOT orthogonal.',
    status: 'verified',
    sourceReferences: [
      {
        name: 'CDC Physics Grade 11 Practice Set',
        url: 'https://moecdc.gov.np/',
        retrievedAt: '2026-10-23',
        license: 'public_curriculum'
      }
    ]
  },

  // Grade 11 Management (Accountancy)
  {
    id: 'q-g11-acc-01',
    chapterId: 'g11-acc-c01',
    subjectId: 'g11-mgmt-acc',
    grade: '11',
    stream: 'management',
    type: 'numerical',
    questionText: 'Prepare an Accounting Equation from the following transactions of Kathmandu Enterprises:\n(a) Started business with cash NPR 300,000 and furniture NPR 50,000.\n(b) Opened a bank account by depositing NPR 100,000 from cash.\n(c) Purchased merchandise goods on credit from Himalayan Suppliers for NPR 60,000.\n(d) Sold goods costing NPR 40,000 for NPR 55,000 on cash.\n(e) Withdrew cash NPR 15,000 from business for domestic personal use.',
    marks: 5,
    difficulty: 'medium',
    curriculumRef: 'Unit 2: Accounting Equation (Acc.103)',
    intermediateSteps: [
      '**Transaction (a):** Cash (+300,000) + Furniture (+50,000) = Liabilities (0) + Capital (+350,000).\n*Equation:* Assets NPR 350,000 = Liabilities NPR 0 + Capital NPR 350,000.',
      '**Transaction (b):** Bank (+100,000) - Cash (-100,000) = Liabilities (0) + Capital (0).\n*Equation:* Assets (Cash 200k + Bank 100k + Furn 50k = 350,000) = Liabilities (0) + Capital (350,000).',
      '**Transaction (c):** Goods/Inventory (+60,000) = Creditors (+60,000) + Capital (0).\n*Equation:* Assets (Cash 200k + Bank 100k + Furn 50k + Goods 60k = 410,000) = Liabilities (60,000) + Capital (350,000).',
      '**Transaction (d):** Cash (+55,000) - Goods (-40,000) = Liabilities (0) + Capital profit (+15,000).\n*Equation:* Assets (Cash 255k + Bank 100k + Furn 50k + Goods 20k = 425,000) = Liabilities (60,000) + Capital (365,000).',
      '**Transaction (e):** Cash (-15,000) = Liabilities (0) - Capital drawings (-15,000).\n*Final Assets:* Cash NPR 240,000 + Bank NPR 100,000 + Furniture NPR 50,000 + Goods NPR 20,000 = **NPR 410,000**.\n*Final Liabilities & Capital:* Creditors NPR 60,000 + Capital NPR 350,000 = **NPR 410,000**.'
    ],
    finalAnswer: 'Final Accounting Equation: Total Assets (NPR 410,000) = Total Liabilities (NPR 60,000) + Capital (NPR 350,000).',
    conclusionOrNote: 'Drawings reduce both cash assets and owner capital; profits increase cash and capital.',
    status: 'verified',
    sourceReferences: [
      {
        name: 'NEB Class 11 Principles of Accounting Curriculum Guidelines',
        url: 'https://moecdc.gov.np/',
        retrievedAt: '2026-10-23',
        license: 'public_curriculum'
      }
    ]
  },

  // Grade 9 Science
  {
    id: 'q-g9-sci-01',
    chapterId: 'g9-sci-c02',
    subjectId: 'g9-sci',
    grade: '9',
    stream: 'general',
    type: 'conceptual',
    questionText: 'State Newton’s second law of motion and derive the formula $F = ma$. Explain why a cricket fielder pulls his hands backward while catching a fast-moving cricket ball.',
    marks: 4,
    difficulty: 'medium',
    curriculumRef: 'Grade 9 Science Unit 2 (Force and Motion)',
    intermediateSteps: [
      '**1. Statement:** The rate of change of linear momentum of a body is directly proportional to the applied unbalanced external force and takes place in the direction in which the force acts.',
      '**2. Derivation:** Let a body of mass $m$ move with initial velocity $u$. An external force $F$ acts on it for time $t$, changing its velocity to $v$.\n- Initial momentum $p_1 = mu$, Final momentum $p_2 = mv$.\n- Change in momentum: $\\Delta p = p_2 - p_1 = m(v - u)$.\n- Rate of change of momentum = $\\frac{m(v - u)}{t} = ma$ (since acceleration $a = \\frac{v - u}{t}$).\n- By Newton\'s second law: $F \\propto ma \\implies F = k ma$.\n- In SI units, the unit of force (Newton) is chosen such that $k = 1$. Hence:\n$$F = ma$$',
      '**3. Cricket Catching Explanation:**\n- According to Newton\'s second law, $F = \\frac{\\Delta p}{\\Delta t}$.\n- A fast-moving cricket ball has high linear momentum. To bring it to rest, $\\Delta p$ is fixed.\n- By pulling his hands backwards, the fielder increases the time duration of impact ($\\Delta t$).\n- Since force is inversely proportional to time ($F \\propto \\frac{1}{\\Delta t}$), increasing $\\Delta t$ drastically reduces the stopping force ($F$) exerted on his palms, preventing injury.'
    ],
    finalAnswer: 'Newton Second Law: F = ma. A fielder pulls his hands back to increase impact time (Δt), thereby minimizing the stopping force (F = Δp/Δt) on his hands.',
    status: 'verified',
    sourceReferences: [
      {
        name: 'CDC Nepal Grade 9 Science Textbook',
        url: 'https://moecdc.gov.np/',
        retrievedAt: '2026-10-23',
        license: 'public_curriculum'
      }
    ]
  },

  // Grade 8 BLE Science
  {
    id: 'q-g8-sci-01',
    chapterId: 'g8-sci-c02',
    subjectId: 'g8-sci',
    grade: '8',
    stream: 'general',
    type: 'numerical',
    questionText: 'In a first-class lever, a load of $600\\text{ N}$ is lifted by applying an effort of $150\\text{ N}$. If the effort arm is $80\\text{ cm}$ and the load arm is $16\\text{ cm}$, calculate: (i) the Mechanical Advantage (MA), (ii) the Velocity Ratio (VR), and (iii) the Efficiency ($\\eta$) of the lever. Why is its efficiency less than $100\\%$?',
    marks: 4,
    difficulty: 'easy',
    curriculumRef: 'BLE Class 8 Science Unit 2 (Simple Machines)',
    pastExamYear: 2079,
    givenData: [
      'Load L = 600 N',
      'Effort E = 150 N',
      'Effort Arm = 80 cm',
      'Load Arm = 16 cm'
    ],
    toCalculateOrProve: 'Mechanical Advantage (MA), Velocity Ratio (VR), Efficiency (η), and physical reasoning',
    relevantFormula: '\\text{MA} = \\frac{L}{E}, \\quad \\text{VR} = \\frac{\\text{Effort Arm}}{\\text{Load Arm}}, \\quad \\eta = \\frac{\\text{MA}}{\\text{VR}} \\times 100\\%',
    intermediateSteps: [
      '**Step 1: Calculate Mechanical Advantage (MA):**\n$$\\text{MA} = \\frac{\\text{Load}}{\\text{Effort}} = \\frac{600\\text{ N}}{150\\text{ N}} = 4.0$$',
      '**Step 2: Calculate Velocity Ratio (VR):**\n$$\\text{VR} = \\frac{\\text{Effort Arm}}{\\text{Load Arm}} = \\frac{80\\text{ cm}}{16\\text{ cm}} = 5.0$$',
      '**Step 3: Calculate Efficiency ($\\eta$):**\n$$\\eta = \\frac{\\text{MA}}{\\text{VR}} \\times 100\\% = \\frac{4.0}{5.0} \\times 100\\% = 80\\%$$',
      '**Step 4: Physical Explanation:**\nEfficiency is less than $100\\%$ ($80\\%$) because a portion of the input effort work is wasted in overcoming friction at the fulcrum axis and lifting the self-weight of the lever beam.'
    ],
    finalAnswer: 'MA = 4.0; VR = 5.0; Efficiency = 80%. Efficiency is below 100% due to friction at the fulcrum and the weight of the lever itself.',
    status: 'verified',
    sourceReferences: [
      {
        name: 'BLE Class 8 Board Exam 2079 (Science & Technology)',
        url: 'https://moecdc.gov.np/',
        retrievedAt: '2026-10-23',
        license: 'public_curriculum'
      }
    ]
  },

  // Grade 6 Science
  {
    id: 'q-g6-sci-01',
    chapterId: 'g6-sci-c01',
    subjectId: 'g6-sci',
    grade: '6',
    stream: 'general',
    type: 'vsa',
    questionText: 'Why is a hand-span (*bitta*) or cubit (*haath*) not considered a standard unit of measurement? Name the standard SI base units for length, mass, and time.',
    marks: 2,
    difficulty: 'easy',
    curriculumRef: 'Grade 6 Science Unit 1 (Introduction to Science & Measurement)',
    intermediateSteps: [
      '**1. Hand-span limitation:** A hand-span or cubit varies from person to person because people have different body sizes. A measurement taken by a child will not match the measurement taken by an adult. Hence, it is not reliable or standard.',
      '**2. Standard SI Units:**\n- Length: **Metre (m)**\n- Mass: **Kilogram (kg)**\n- Time: **Second (s)**'
    ],
    finalAnswer: 'A hand-span is not standard because its size varies from person to person. The SI units are: Length = metre (m), Mass = kilogram (kg), Time = second (s).',
    status: 'verified',
    sourceReferences: [
      {
        name: 'CDC Grade 6 Science Textbook',
        url: 'https://moecdc.gov.np/',
        retrievedAt: '2026-10-23',
        license: 'public_curriculum'
      }
    ]
  }
];
