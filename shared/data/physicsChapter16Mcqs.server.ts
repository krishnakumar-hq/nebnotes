import type { PhysicsMcq } from './physicsChapter16Learning';

export const PHYSICS_CHAPTER16_MCQS: PhysicsMcq[] = [
  {
    id: 'mcq-16-1',
    questionNumber: 1,
    question: 'Which of the following must be equal to the angle of emergence for minimum deviation of light in a prism?',
    choices: [
      'angle of incidence',
      'angle of refraction at first surface',
      'angle of prism',
      'angle of deviation',
    ],
    correctIndex: 0, // a
    explanation:
      'At the position of minimum deviation, ray propagation through the prism is completely symmetrical, which requires the angle of incidence to equal the angle of emergence (i = e).',
  },
  {
    id: 'mcq-16-2',
    questionNumber: 2,
    question: 'Which of the following statements is FALSE for a prism placed in the position of minimum deviation?',
    choices: [
      'The angle of incidence is equal to the angle of emergence (i = e)',
      'The internal refraction angles are equal (r1 = r2)',
      'The refracted ray inside the prism is perpendicular to the base',
      'The refracted ray inside the prism is parallel to the base',
    ],
    correctIndex: 2, // c
    explanation:
      'For an isosceles or equilateral prism at minimum deviation, the refracted ray inside the prism is parallel to the base, NOT perpendicular to the base. Thus statement (c) is false.',
  },
  {
    id: 'mcq-16-3',
    questionNumber: 3,
    question: 'The critical angle for the material of a prism is C, and the angle of the prism is A. Under which of the following conditions will a light ray NOT emerge from the second face (total internal reflection occurs)?',
    choices: ['A < C', 'A = C', 'A > 2C', 'A < 2C'],
    correctIndex: 2, // c
    explanation:
      'For a ray to emerge, r2 must be less than C. Since r1 <= C, the maximum value of r1 + r2 is 2C. If the prism angle A > 2C, then r2 > C for all possible incident angles, and total internal reflection occurs at the second face with no light emerging.',
  },
  {
    id: 'mcq-16-4',
    questionNumber: 4,
    question: 'What should be the refracting angle of a prism of refractive index 1.5 so that a ray of light falling normally on one face just grazes along the second face?',
    choices: ['60°', '30°', '41.8°', '45°'],
    correctIndex: 2, // c
    explanation:
      'At normal incidence, i1 = 0°, so r1 = 0°. For grazing emergence, r2 = C (critical angle). Thus A = r1 + r2 = 0 + C = C. Since sin C = 1/1.5 = 0.6667, C = arcsin(0.6667) = 41.8°.',
  },
  {
    id: 'mcq-16-5',
    questionNumber: 5,
    question: 'An equilateral prism has a refractive index of sqrt(2). What is the angle of incidence for minimum deviation?',
    choices: ['30°', '45°', '60°', '90°'],
    correctIndex: 1, // b
    explanation:
      'For an equilateral prism, A = 60°. At minimum deviation, r = A/2 = 30°. By Snell\'s law: sin i = mu * sin r = sqrt(2) * sin 30° = sqrt(2) * 0.5 = 1/sqrt(2). Therefore, i = 45°.',
  },
  {
    id: 'mcq-16-6',
    questionNumber: 6,
    question: 'The angle of a prism is A and the angle of minimum deviation is (180° - 2A). What must be the refractive index of the prism?',
    choices: ['sin(A/2)', 'cos(A/2)', 'tan(A/2)', 'cot(A/2)'],
    correctIndex: 3, // d
    explanation:
      'i = (A + D_m)/2 = (A + 180° - 2A)/2 = (180° - A)/2 = 90° - A/2. r = A/2. mu = sin i / sin r = sin(90° - A/2) / sin(A/2) = cos(A/2) / sin(A/2) = cot(A/2).',
  },
  {
    id: 'mcq-16-7',
    questionNumber: 7,
    question: 'The refracting angle of a prism is A and the refractive index of its material is cot(A/2). What is the angle of minimum deviation?',
    choices: ['180° - 3A', '180° - 2A', '90° - A', '180° + 2A'],
    correctIndex: 1, // b
    explanation:
      'From the relation mu = cos(A/2) / sin(A/2) = sin(90° - A/2) / sin(A/2), equating to sin((A + D_m)/2) gives (A + D_m)/2 = 90° - A/2 => A + D_m = 180° - A => D_m = 180° - 2A.',
  },
];
