import { AssignmentItem } from '../types';

/**
 * Basic (Grades 6–8) and Grade 9 Practice Assignments
 * Conforming strictly to AssignmentItem in shared/types.ts
 */
export const BASIC_SECONDARY_ASSIGNMENTS: AssignmentItem[] = [
  {
    id: 'asg-g7-sci-01',
    subjectId: 'g7-sci',
    chapterId: 'g7-sci-u01',
    grade: '7',
    assignmentNumber: 1,
    title: 'Grade 7 Science & Technology Assignment: Measurement & Force',
    instructions: 'Show full formula, units, and clear calculations for all parts.',
    totalMarks: 20,
    suggestedDurationMinutes: 50,
    subQuestions: [
      {
        number: '1.a',
        marks: 10,
        question:
          'A piece of iron has mass 390 g and volume 50 cm³. Find its density in g/cm³ and kg/m³. State with reason whether it will float or sink in water (density of water = 1 g/cm³).',
        fullSolution:
          '1. Density D = M / V = 390 g / 50 cm³ = 7.80 g/cm³.\n2. In SI units: 7.80 × 1,000 = 7,800 kg/m³.\n3. The iron will sink because its density (7.80 g/cm³) is greater than the density of water (1.0 g/cm³).',
        workingNotes: ['Substances with relative density > 1 sink in water.'],
        finalResult: 'Density = 7.80 g/cm³ (7,800 kg/m³). It sinks.',
      },
      {
        number: '1.b',
        marks: 10,
        question:
          'A bus travelling at 15 m/s comes to a stop in 5 seconds when brakes are applied. Find (i) the retardation and (ii) the distance travelled before stopping.',
        fullSolution:
          '1. u = 15 m/s, v = 0, t = 5 s.\n2. Acceleration a = (0 - 15) / 5 = -3.0 m/s². Retardation = 3.0 m/s².\n3. Distance s = ut + 0.5 a t² = (15)(5) + 0.5(-3)(25) = 75 - 37.5 = 37.5 metres.',
        workingNotes: ['Negative acceleration indicates retardation.'],
        finalResult: 'Retardation = 3.0 m/s², Distance = 37.5 metres',
      },
    ],
    sourceReferences: [
      {
        name: 'Grade 7 Science and Technology Textbook',
        url: 'https://s3-np1.datahub.com.np/veda-app/assets/806203/downloads/2023-04-27/H7b5tAFrXUVqfro7-1682585903.pdf',
        retrievedAt: '2026-10-23',
        license: 'public_curriculum',
      },
    ],
    status: 'verified',
    createdAt: '2026-10-23',
  },
  {
    id: 'asg-g9-cmath-01',
    subjectId: 'g9-cmath',
    chapterId: 'g9-cmath-c01',
    grade: '9',
    assignmentNumber: 1,
    title: 'Grade 9 Mathematics Assignment: Sets & Commercial Arithmetic',
    instructions: 'Draw Venn diagrams and show step-by-step arithmetic operations.',
    totalMarks: 20,
    suggestedDurationMinutes: 50,
    subQuestions: [
      {
        number: '1.a',
        marks: 10,
        question:
          'In a group of 50 students, 30 like football, 25 like volleyball, and 10 like both. Find the number of students who like (i) only football, and (ii) neither sport.',
        fullSolution:
          '1. n(U) = 50, n(F) = 30, n(V) = 25, n(F ∩ V) = 10.\n2. Only football: n_o(F) = n(F) - n(F ∩ V) = 30 - 10 = 20 students.\n3. Only volleyball: n_o(V) = n(V) - n(F ∩ V) = 25 - 10 = 15 students.\n4. Union n(F ∪ V) = 20 + 10 + 15 = 45 students.\n5. Liking neither: n(F ∪ V)\' = 50 - 45 = 5 students.',
        workingNotes: ['Sum of elements in universal set equals 50.'],
        finalResult: 'Only football = 20 students, Neither = 5 students',
      },
      {
        number: '1.b',
        marks: 10,
        question:
          'An article with cost price Rs. 5,000 has marked price fixed 20% above cost price. A discount of 10% is given. Find the marked price, selling price, and profit.',
        fullSolution:
          '1. Marked Price MP = 5,000 + 20% of 5,000 = 5,000 + 1,000 = Rs. 6,000.\n2. Discount = 10% of 6,000 = Rs. 600. Selling Price SP = 6,000 - 600 = Rs. 5,400.\n3. Profit = SP - CP = 5,400 - 5,000 = Rs. 400 (Profit margin = 8%).',
        workingNotes: ['Profit is evaluated against original cost price.'],
        finalResult: 'MP = Rs. 6,000, SP = Rs. 5,400, Profit = Rs. 400',
      },
    ],
    sourceReferences: [
      {
        name: 'CDC Grade 9 Compulsory Mathematics Textbook',
        url: 'https://www.hupen.com.np/files/Class-9-Book-Compulsory-Math_1754408454.pdf',
        retrievedAt: '2026-10-23',
        license: 'public_curriculum',
      },
    ],
    status: 'verified',
    createdAt: '2026-10-23',
  },
  {
    id: 'asg-g9-cs-01',
    subjectId: 'g9-cs',
    chapterId: 'g9-cs-c01',
    grade: '9',
    assignmentNumber: 1,
    title: 'Grade 9 Computer Science Assignment: Number Systems & Conversions',
    instructions: 'Show full step-by-step division, power expansion, and grouping.',
    totalMarks: 20,
    suggestedDurationMinutes: 45,
    subQuestions: [
      {
        number: '1.a',
        marks: 10,
        question:
          'Construct the complete standard conversion table for decimal numbers 10 through 15 in Binary (4 bits), Octal, and Hexadecimal.',
        fullSolution:
          '1. Decimal 10: Binary = 1010, Octal = 12, Hex = A.\n2. Decimal 11: Binary = 1011, Octal = 13, Hex = B.\n3. Decimal 12: Binary = 1100, Octal = 14, Hex = C.\n4. Decimal 13: Binary = 1101, Octal = 15, Hex = D.\n5. Decimal 14: Binary = 1110, Octal = 16, Hex = E.\n6. Decimal 15: Binary = 1111, Octal = 17, Hex = F.',
        workingNotes: ['Hexadecimal symbols 10-15 correspond to English capital letters A through F.'],
        finalResult: '10: (1010)₂=(12)₈=(A)₁₆ ... 15: (1111)₂=(17)₈=(F)₁₆',
      },
      {
        number: '1.b',
        marks: 10,
        question:
          'Convert the binary number (11010110)₂ into (i) Octal, and (ii) Hexadecimal by bit grouping.',
        fullSolution:
          '1. To Octal: Group into 3 bits from right: 011 | 010 | 110 -> (011)₂ = 3, (010)₂ = 2, (110)₂ = 6. Result: (326)₈.\n2. To Hexadecimal: Group into 4 bits from right: 1101 | 0110 -> (1101)₂ = 13 = D, (0110)₂ = 6. Result: (D6)₁₆.',
        workingNotes: ['Prepend leading zero to leftmost group if fewer than 3 or 4 bits.'],
        finalResult: '(11010110)₂ = (326)₈ = (D6)₁₆',
      },
    ],
    sourceReferences: [
      {
        name: 'CDC Grade 9 Computer Science Textbook (2081 Ed.)',
        url: 'https://hupen.com.np/files/Class-9-Book-Computer-Science-2081_1758105741.pdf',
        retrievedAt: '2026-10-23',
        license: 'public_curriculum',
      },
    ],
    status: 'verified',
    createdAt: '2026-10-23',
  },
  {
    id: 'asg-g8-sci-c02-01',
    subjectId: 'g8-sci',
    chapterId: 'g8-sci-u02',
    grade: '8',
    assignmentNumber: 1,
    title: 'Grade 8 BLE Science Assignment: Simple Machines & Hydraulics',
    instructions: 'Apply principle of moments and Pascal\'s Law with complete formulas and SI units.',
    totalMarks: 20,
    suggestedDurationMinutes: 45,
    subQuestions: [
      {
        number: '1.a',
        marks: 10,
        question:
          'A hydraulic lift has a small piston of cross-sectional area 0.02 m² and a large piston of area 1.5 m². If a force of 400 N is applied on the small piston, calculate: (i) the pressure transmitted through the hydraulic liquid, and (ii) the maximum load in kg that can be lifted by the large piston (g = 10 m/s²).',
        fullSolution:
          '1. Transmitted pressure P = F1 / A1 = 400 N / 0.02 m² = 20,000 N/m² (Pascals).\n2. Upward force on large piston F2 = P × A2 = 20,000 N/m² × 1.5 m² = 30,000 N.\n3. Maximum mass lifted m = F2 / g = 30,000 / 10 = 3,000 kg (3 metric tons).',
        workingNotes: ['Liquid pressure is transmitted undiminished in all directions per Pascal\'s Law.'],
        finalResult: 'Pressure = 20,000 Pa; Maximum lifted load = 3,000 kg',
      },
      {
        number: '1.b',
        marks: 10,
        question:
          'In a pulley system with 4 pulleys (VR = 4), a load of 1,200 N is raised by applying an effort of 400 N. Calculate the mechanical advantage and efficiency of the system.',
        fullSolution:
          '1. Mechanical Advantage MA = Load / Effort = 1,200 N / 400 N = 3.0.\n2. Given Velocity Ratio VR = 4.0.\n3. Efficiency η = (MA / VR) × 100% = (3.0 / 4.0) × 100% = 75%.',
        workingNotes: ['Efficiency is less than 100% due to friction in axle and weight of movable pulleys.'],
        finalResult: 'MA = 3.0, Efficiency = 75%',
      },
    ],
    sourceReferences: [
      {
        name: 'National Curriculum Framework Basic Education (Ref 11102)',
        url: 'http://lib.moecdc.gov.np/elibrary/pages/download.php?direct=1&noattach=true&ref=11102&ext=pdf&k=',
        retrievedAt: '2026-10-23',
        license: 'public_curriculum',
      },
    ],
    status: 'verified',
    createdAt: '2026-10-23',
  },
];
