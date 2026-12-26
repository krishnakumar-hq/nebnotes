import type { PhysicsMcq } from './physicsChapter19Learning';

export const PHYSICS_CHAPTER19_MCQS: PhysicsMcq[] = [
  {
    id: 'mcq-19-1',
    questionNumber: 1,
    question: 'Two charged particles separated by distance d exert an attractive force F on each other. If the distance between the two charges is increased to 2d, what is the magnitude of the electrostatic force between them?',
    choices: [
      'attractive force of F/4',
      'repulsive force of F/4',
      'attractive force of F/2',
      'repulsive force of F/2',
    ],
    correctIndex: 0, // A
    explanation:
      'By Coulomb\'s law, electrostatic force is inversely proportional to the square of the distance: F \\propto 1/r^2. When the separation is doubled to 2d, the force becomes F\' = F / (2)^2 = F / 4. Because the charges remain opposite in sign, the force remains attractive.',
  },
  {
    id: 'mcq-19-2',
    questionNumber: 2,
    question: 'A body has a negative charge of -3.2 × 10^-7 C. How many excess electrons does the body possess?',
    choices: [
      '2.0 × 10^12 electrons',
      '1.6 × 10^12 electrons',
      '3.2 × 10^19 electrons',
      '5.0 × 10^11 electrons',
    ],
    correctIndex: 0, // A
    explanation:
      'By quantization of charge Q = n*e, the number of excess electrons is n = |Q| / e = (3.2 × 10^-7 C) / (1.6 × 10^-19 C) = 2.0 × 10^12 electrons.',
  },
  {
    id: 'mcq-19-3',
    questionNumber: 3,
    question: 'Two point charges placed in a medium of dielectric constant K = 4 experience an electrostatic force F. What force would they experience in vacuum at the same separation?',
    choices: ['F / 4', 'F / 2', '2F', '4F'],
    correctIndex: 3, // D
    explanation:
      'Electrostatic force in a dielectric medium is attenuated by factor K: F_medium = F_vacuum / K. Therefore, in vacuum the force is F_vacuum = K * F_medium = 4F.',
  },
  {
    id: 'mcq-19-4',
    questionNumber: 4,
    question: 'Two equal and opposite charges +q and -q are separated by distance 2a. What is the direction of the electric field at the midpoint between them?',
    choices: [
      'directed towards the positive charge',
      'directed towards the negative charge',
      'zero',
      'perpendicular to the line joining them',
    ],
    correctIndex: 1, // B
    explanation:
      'The electric field due to the positive charge points away from it (towards the negative charge), and the electric field due to the negative charge points towards itself. At the midpoint, both field vectors point in the exact same direction: towards the negative charge.',
  },
  {
    id: 'mcq-19-5',
    questionNumber: 5,
    question: 'Why can two electric field lines never cross each other in space?',
    choices: [
      'field lines repel each other',
      'at the intersection point, there would be two contradictory directions of the electric field',
      'they only travel in straight lines',
      'energy conservation would be violated',
    ],
    correctIndex: 1, // B
    explanation:
      'The tangent to a field line represents the unique direction of the electric field vector at that point. If two lines intersected, two tangents could be drawn at the point of intersection, implying two different directions of resultant electric field at a single point, which is physically impossible.',
  },
  {
    id: 'mcq-19-6',
    questionNumber: 6,
    question: 'What is the electrostatic force experienced by an electron placed in a uniform electric field of intensity E directed vertically upward?',
    choices: [
      'eE directed vertically upward',
      'eE directed vertically downward',
      'zero',
      'e / E directed upward',
    ],
    correctIndex: 1, // B
    explanation:
      'Electrostatic force is F = qE. Since the electron carries a negative charge q = -e, the force vector F = -eE is directed opposite to the electric field, which is vertically downward.',
  },
];
