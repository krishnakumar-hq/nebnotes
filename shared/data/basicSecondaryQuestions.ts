import { SolvedQuestion } from '../types';

/**
 * Basic (Grades 6–8) and Grade 9 Solved Examination Questions
 * Conforming strictly to SolvedQuestion in shared/types.ts
 */
export const BASIC_SECONDARY_QUESTIONS: SolvedQuestion[] = [
  // ==========================================
  // GRADE 9 COMPULSORY MATHEMATICS: VAT & DISCOUNT
  // ==========================================
  {
    id: 'q-g9-cmath-01',
    subjectId: 'g9-cmath',
    chapterId: 'g9-cmath-c01',
    grade: '9',
    type: 'numerical',
    questionText:
      'The marked price of a smartphone is Rs. 24,000. The shopkeeper allows a 15% festival discount and then levies 13% Value Added Tax (VAT). Find:\n(a) The selling price after discount\n(b) The amount of VAT charged\n(c) The total amount paid by the customer.',
    marks: 4,
    difficulty: 'medium',
    curriculumRef: 'Unit 2: Profit & Loss with VAT',
    isModelQuestion: true,
    givenData: ['Marked Price (MP) = Rs. 24,000', 'Discount = 15%', 'VAT = 13%'],
    toCalculateOrProve: 'Discounted SP, VAT Amount, and Total Customer Price',
    relevantFormula: 'SP = MP - Discount, \\quad \\text{VAT} = 13\\% \\text{ of } SP, \\quad \\text{Total} = SP + \\text{VAT}',
    intermediateSteps: [
      'Discount Amount = 15% of 24,000 = Rs. 3,600.',
      'Selling Price (SP) = 24,000 - 3,600 = Rs. 20,400.',
      'VAT Amount = 13% of 20,400 = Rs. 2,652.',
      'Total Customer Price = 20,400 + 2,652 = Rs. 23,052.',
    ],
    finalAnswer: 'SP = Rs. 20,400, VAT Amount = Rs. 2,652, Total Paid = Rs. 23,052.',
    unit: 'Rs.',
    status: 'verified',
    sourceReferences: [
      {
        name: 'CDC Grade 9 Compulsory Mathematics Textbook',
        url: 'https://www.hupen.com.np/files/Class-9-Book-Compulsory-Math_1754408454.pdf',
        retrievedAt: '2026-10-23',
        license: 'public_curriculum',
      },
    ],
  },

  // ==========================================
  // GRADE 9 COMPUTER SCIENCE: NUMBER CONVERSION
  // ==========================================
  {
    id: 'q-g9-cs-01',
    subjectId: 'g9-cs',
    chapterId: 'g9-cs-c01',
    grade: '9',
    type: 'numerical',
    questionText:
      '(a) Convert decimal (45)₁₀ to binary.\n(b) Convert binary (1101101)₂ to octal and hexadecimal.',
    marks: 4,
    difficulty: 'medium',
    curriculumRef: 'Unit 1: Number Systems 0-15',
    isModelQuestion: true,
    givenData: ['Decimal (45)₁₀', 'Binary (1101101)₂'],
    toCalculateOrProve: 'Base conversions',
    relevantFormula: 'Successive division & grouping (3 bits for octal, 4 bits for hex)',
    intermediateSteps: [
      'Divide 45 by 2: 45/2=22 (r1), 22/2=11 (r0), 11/2=5 (r1), 5/2=2 (r1), 2/2=1 (r0), 1/2=0 (r1). Bottom-to-top: (101101)₂.',
      'Convert (1101101)₂ to Octal: Group into 3 bits (001 101 101)₂ = (155)₈.',
      'Convert (1101101)₂ to Hex: Group into 4 bits (0110 1101)₂ = (6D)₁₆.',
    ],
    finalAnswer: '(45)₁₀ = (101101)₂; (1101101)₂ = (155)₈ and (6D)₁₆.',
    status: 'verified',
    sourceReferences: [
      {
        name: 'CDC Grade 9 Computer Science (2081 Ed.)',
        url: 'https://hupen.com.np/files/Class-9-Book-Computer-Science-2081_1758105741.pdf',
        retrievedAt: '2026-10-23',
        license: 'public_curriculum',
      },
    ],
  },

  // ==========================================
  // GRADE 7 SCIENCE: UNIFORM ACCELERATION
  // ==========================================
  {
    id: 'q-g7-sci-01',
    subjectId: 'g7-sci',
    chapterId: 'g7-sci-u06',
    grade: '7',
    type: 'numerical',
    questionText:
      'A motorcycle moves with an initial velocity of 10 m/s and accelerates uniformly at 2 m/s² for 5 seconds. Find:\n(a) The final velocity\n(b) The distance covered\n(c) Accelerating force if total mass is 150 kg.',
    marks: 4,
    difficulty: 'easy',
    curriculumRef: 'Unit 6: Force & Motion (p. 165-191)',
    isModelQuestion: true,
    givenData: ['u = 10 m/s', 'a = 2 m/s²', 't = 5 s', 'm = 150 kg'],
    toCalculateOrProve: 'Final velocity v, distance s, and force F',
    relevantFormula: 'v = u + at, \\quad s = ut + \\frac{1}{2}at^2, \\quad F = ma',
    intermediateSteps: [
      'Final velocity: v = 10 + 2(5) = 20 m/s.',
      'Distance: s = (10)(5) + 0.5(2)(5)² = 50 + 25 = 75 metres.',
      'Force: F = 150 kg × 2 m/s² = 300 Newtons.',
    ],
    finalAnswer: 'Final Velocity = 20 m/s, Distance = 75 m, Force = 300 N.',
    unit: 'SI Units',
    status: 'verified',
    sourceReferences: [
      {
        name: 'Grade 7 Science and Technology Textbook',
        url: 'https://s3-np1.datahub.com.np/veda-app/assets/806203/downloads/2023-04-27/H7b5tAFrXUVqfro7-1682585903.pdf',
        retrievedAt: '2026-10-23',
        license: 'public_curriculum',
      },
    ],
  },

  // ==========================================
  // GRADE 8 BLE SCIENCE: SIMPLE MACHINES
  // ==========================================
  {
    id: 'q-g8-sci-c02-01',
    subjectId: 'g8-sci',
    chapterId: 'g8-sci-c02',
    grade: '8',
    type: 'numerical',
    questionText:
      'An effort of 250 N is applied on an inclined plane of length 6 m to lift a load of 1,000 N to a height of 1.2 m. Calculate MA, VR, and Efficiency.',
    marks: 4,
    difficulty: 'medium',
    curriculumRef: 'Unit 2: Force & Simple Machines',
    isModelQuestion: true,
    givenData: ['Load L = 1000 N', 'Effort E = 250 N', 'Length l = 6 m', 'Height h = 1.2 m'],
    toCalculateOrProve: 'MA, VR, and Efficiency η',
    relevantFormula: 'MA = L/E, \\quad VR = l/h, \\quad \\eta = (MA/VR) * 100%',
    intermediateSteps: [
      'Mechanical Advantage: MA = 1,000 / 250 = 4.',
      'Velocity Ratio: VR = 6 / 1.2 = 5.',
      'Efficiency: η = (4 / 5) × 100% = 80%.',
    ],
    finalAnswer: 'MA = 4, VR = 5, Efficiency = 80%.',
    unit: '%',
    status: 'verified',
    sourceReferences: [
      {
        name: 'BLE Grade 8 Science Model Paper',
        url: 'http://lib.moecdc.gov.np/elibrary/pages/download.php?direct=1&noattach=true&ref=11102&ext=pdf&k=',
        retrievedAt: '2026-10-23',
        license: 'public_curriculum',
      },
    ],
  },

  // ==========================================
  // GRADE 9 CONSTRUCTION TECHNOLOGY (REF 3804)
  // ==========================================
  {
    id: 'q-g9-construct-01',
    subjectId: 'g9-construct',
    chapterId: 'g9-construct-c01',
    grade: '9',
    type: 'sa',
    questionText:
      'State any four essential field tests conducted on clay bricks at a construction site to evaluate their quality. What is the maximum permissible water absorption percentage for a first-class brick according to Nepal Standard specifications?',
    marks: 4,
    difficulty: 'medium',
    curriculumRef: 'Unit 1: Building Construction Materials (Ref 3804)',
    isModelQuestion: true,
    givenData: ['First-class clay brick requirements per CDC Ref 3804'],
    toCalculateOrProve: 'Four field tests and maximum water absorption limit',
    relevantFormula: '\\text{Water Absorption (\\%)} = \\frac{W_2 - W_1}{W_1} \\times 100\\% \\le 20\\%',
    intermediateSteps: [
      '1. Hardness Test: Make a scratch on the brick surface with a fingernail; no scratch impression should remain.',
      '2. Soundness Test: Strike two bricks together; they must produce a clear, sharp metallic ringing sound.',
      '3. Structure & Homogeneity Test: Break a brick to inspect its fractured cross-section; it must be compact, dense, free from lumps, voids, or cracks.',
      '4. Drop / Toughness Test: Drop a brick flat from a height of about 1 metre onto level ground; it should not break into pieces.',
      'Water Absorption Limit: For a first-class brick, 24-hour cold water absorption must not exceed 20% of its dry weight.',
    ],
    finalAnswer: 'Four field tests: Hardness, Soundness, Structure, Drop test. Water absorption limit = 20% of dry weight.',
    status: 'verified',
    sourceReferences: [
      {
        name: 'CDC Grade 9 Construction Technology (Ref 3804)',
        url: 'http://lib.moecdc.gov.np/elibrary/pages/download.php?direct=1&noattach=true&ref=3804&ext=pdf&k=',
        retrievedAt: '2026-10-23',
        license: 'public_curriculum',
      },
    ],
  },
  {
    id: 'q-g9-construct-02',
    subjectId: 'g9-construct',
    chapterId: 'g9-construct-c01',
    grade: '9',
    type: 'sa',
    questionText:
      'Differentiate between Ordinary Portland Cement (OPC) and Portland Pozzolana Cement (PPC) on the basis of composition, heat of hydration, setting rate, and recommended construction applications.',
    marks: 4,
    difficulty: 'medium',
    curriculumRef: 'Unit 1: Building Construction Materials (Ref 3804)',
    isModelQuestion: true,
    givenData: ['OPC vs PPC technical specifications'],
    toCalculateOrProve: 'Four-point technical comparison',
    intermediateSteps: [
      '1. Composition: OPC is manufactured solely by grinding clinker and gypsum; PPC contains 15-35% pozzolanic material (e.g. fly ash).',
      '2. Heat of Hydration: OPC releases high heat rapidly; PPC generates significantly lower heat of hydration during setting.',
      '3. Rate of Strength Gain: OPC develops high early strength (3-7 days); PPC gains strength more gradually but achieves higher ultimate strength.',
      '4. Applications: OPC is used for fast-track RCC columns, beams, and pre-cast concrete; PPC is ideal for plastering, brick masonry, foundations, and mass concrete structures.',
    ],
    finalAnswer: 'OPC: 100% clinker, high heat, rapid early strength. PPC: blended with fly ash, low heat, durable for masonry & mass concrete.',
    status: 'verified',
    sourceReferences: [
      {
        name: 'CDC Grade 9 Construction Technology (Ref 3804)',
        url: 'http://lib.moecdc.gov.np/elibrary/pages/download.php?direct=1&noattach=true&ref=3804&ext=pdf&k=',
        retrievedAt: '2026-10-23',
        license: 'public_curriculum',
      },
    ],
  },

  // ==========================================
  // GRADE 9 COMPUTER SCIENCE: QBASIC
  // ==========================================
  {
    id: 'q-g9-cs-02',
    subjectId: 'g9-cs',
    chapterId: 'g9-cs-c02',
    grade: '9',
    type: 'sa',
    questionText:
      'Write a QBASIC modular program using a SUB procedure to display the Fibonacci series up to the tenth term (1, 1, 2, 3, 5, 8, ...).',
    marks: 4,
    difficulty: 'medium',
    curriculumRef: 'Unit 2: QBASIC Modular Programming',
    isModelQuestion: true,
    givenData: ['First 10 terms of Fibonacci sequence'],
    toCalculateOrProve: 'QBASIC code with DECLARE SUB and CALL SUB',
    intermediateSteps: [
      'DECLARE SUB Fibo ()',
      'CLS',
      'CALL Fibo',
      'END',
      'SUB Fibo',
      '  a = 1: b = 1',
      '  PRINT a; b;',
      '  FOR i = 3 TO 10',
      '    c = a + b',
      '    PRINT c;',
      '    a = b: b = c',
      '  NEXT i',
      'END SUB',
    ],
    finalAnswer: 'Complete modular QBASIC code generating: 1 1 2 3 5 8 13 21 34 55.',
    status: 'verified',
    sourceReferences: [
      {
        name: 'CDC Grade 9 Computer Science Textbook (2081 Ed.)',
        url: 'https://hupen.com.np/files/Class-9-Book-Computer-Science-2081_1758105741.pdf',
        retrievedAt: '2026-10-23',
        license: 'public_curriculum',
      },
    ],
  },

  // ==========================================
  // GRADE 9 OPTIONAL MATHEMATICS: CRAMER'S RULE
  // ==========================================
  {
    id: 'q-g9-optmath-01',
    subjectId: 'g9-optmath',
    chapterId: 'g9-optmath-c01',
    grade: '9',
    type: 'numerical',
    questionText:
      'Solve the following system of linear equations using Cramer\'s Rule:\n$$3x + 2y = 12$$\n$$2x - y = 1$$',
    marks: 4,
    difficulty: 'medium',
    curriculumRef: 'Unit 1: Functions, Polynomials & Matrices',
    isModelQuestion: true,
    givenData: ['3x + 2y = 12', '2x - y = 1'],
    toCalculateOrProve: 'Values of x and y using determinants',
    relevantFormula: 'D = \\begin{vmatrix} 3 & 2 \\\\ 2 & -1 \\end{vmatrix}, \\quad D_x = \\begin{vmatrix} 12 & 2 \\\\ 1 & -1 \\end{vmatrix}, \\quad D_y = \\begin{vmatrix} 3 & 12 \\\\ 2 & 1 \\end{vmatrix}',
    intermediateSteps: [
      'Compute main determinant D: D = (3)(-1) - (2)(2) = -3 - 4 = -7.',
      'Since D = -7 ≠ 0, unique solution exists.',
      'Compute D_x: D_x = (12)(-1) - (2)(1) = -12 - 2 = -14.',
      'Compute D_y: D_y = (3)(1) - (12)(2) = 3 - 24 = -21.',
      'Calculate x: x = D_x / D = -14 / -7 = 2.',
      'Calculate y: y = D_y / D = -21 / -7 = 3.',
      'Check: 3(2) + 2(3) = 6 + 6 = 12 (verified); 2(2) - 3 = 4 - 3 = 1 (verified).',
    ],
    finalAnswer: 'x = 2, y = 3.',
    status: 'verified',
    sourceReferences: [
      {
        name: 'CDC Grade 9 Optional Mathematics Specification Grid',
        url: 'https://moecdc.gov.np/content/659/class-10th-optional-mathematics-specification-table--model/',
        retrievedAt: '2026-10-23',
        license: 'public_curriculum',
      },
    ],
  },

  // ==========================================
  // GRADE 8 BLE ENGLISH: CONDITIONALS & PHONETICS
  // ==========================================
  {
    id: 'q-g8-eng-01',
    subjectId: 'g8-eng',
    chapterId: 'g8-eng-c05',
    grade: '8',
    type: 'sa',
    questionText:
      '(a) Complete the conditional sentences Type II with correct verb forms:\n(i) If I ______ (have) enough money, I ______ (buy) a laptop.\n(ii) If you ______ (study) regularly, you ______ (get) an A+ grade in BLE.\n(b) Divide the following words into syllables and state the number of syllables:\n(i) Education, (ii) Beautiful.',
    marks: 4,
    difficulty: 'easy',
    curriculumRef: 'Unit 5: Conditionals Type II & Phonetics (Ref 10501)',
    isModelQuestion: true,
    givenData: ['Verbs to conjugate: have, buy; study, get', 'Words to divide: Education, Beautiful'],
    toCalculateOrProve: 'Grammatical conjugation and phonetic syllable division',
    intermediateSteps: [
      '(a)(i) "If I had enough money, I would buy a laptop."',
      '(a)(ii) "If you studied regularly, you would get an A+ grade in BLE."',
      '(b)(i) Education -> ed-u-ca-tion (4 syllables).',
      '(b)(ii) Beautiful -> beau-ti-ful (3 syllables).',
    ],
    finalAnswer: '(a)(i) had ... would buy, (ii) studied ... would get; (b)(i) ed-u-ca-tion (4), (ii) beau-ti-ful (3).',
    status: 'verified',
    sourceReferences: [
      {
        name: 'CDC Grade 8 English Curriculum & Syllable Guide (Ref 10501)',
        url: 'http://lib.moecdc.gov.np/elibrary/pages/download.php?direct=1&noattach=true&ref=10501&ext=pdf&k=',
        retrievedAt: '2026-10-23',
        license: 'public_curriculum',
      },
    ],
  },

  // ==========================================
  // GRADE 7 SCIENCE: DENSITY OF IRREGULAR SOLID
  // ==========================================
  {
    id: 'q-g7-sci-02',
    subjectId: 'g7-sci',
    chapterId: 'g7-sci-u01',
    grade: '7',
    type: 'numerical',
    questionText:
      'In a school science laboratory, a student measures the volume of an irregular stone using a graduated cylinder. The initial water level is 65 mL. After carefully submerging the stone tied to a thread, the water level reaches 105 mL. If the mass of the stone is 108 grams, calculate:\n(a) The volume of the stone in cm³\n(b) The density of the stone in g/cm³ and kg/m³.',
    marks: 4,
    difficulty: 'easy',
    curriculumRef: 'Unit 1: Scientific Learning (p. 7-25)',
    isModelQuestion: true,
    givenData: ['Initial level V1 = 65 mL', 'Final level V2 = 105 mL', 'Mass M = 108 g'],
    toCalculateOrProve: 'Volume and Density in CGS and SI units',
    relevantFormula: 'V = V_2 - V_1, \\quad D = \\frac{M}{V}',
    intermediateSteps: [
      'Displaced volume: V = 105 mL - 65 mL = 40 mL = 40 cm³.',
      'Density in g/cm³: D = 108 g / 40 cm³ = 2.70 g/cm³.',
      'Convert to SI units: 2.70 × 1,000 = 2,700 kg/m³.',
    ],
    finalAnswer: 'Volume = 40 cm³; Density = 2.70 g/cm³ (2,700 kg/m³).',
    unit: 'g/cm³ and kg/m³',
    status: 'verified',
    sourceReferences: [
      {
        name: 'Grade 7 Science and Technology Textbook (p. 7-25)',
        url: 'https://s3-np1.datahub.com.np/veda-app/assets/806203/downloads/2023-04-27/H7b5tAFrXUVqfro7-1682585903.pdf',
        retrievedAt: '2026-10-23',
        license: 'public_curriculum',
      },
    ],
  },
];
