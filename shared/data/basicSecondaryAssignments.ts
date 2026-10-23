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
];
