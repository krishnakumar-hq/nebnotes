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
    id: 'q-g8-sci-01',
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
];
