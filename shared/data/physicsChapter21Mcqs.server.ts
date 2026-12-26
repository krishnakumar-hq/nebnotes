import type { PhysicsMcq } from './physicsChapter21Learning';

export const PHYSICS_CHAPTER21_MCQS: PhysicsMcq[] = [
  {
    id: 'mcq-21-1',
    questionNumber: 1,
    question: 'The electric field between two charged plates is known to be 650 N/C. If the distance between the plates is 12 cm, what is the potential difference between the plates?',
    choices: ['54 V', '78 V', '4500 V', '7800 V'],
    correctIndex: 1, // B (78 V)
    explanation:
      'For a uniform field between plates: V = E * d = 650 N/C * 0.12 m = 78 V.',
  },
  {
    id: 'mcq-21-2',
    questionNumber: 2,
    question: 'A diagram depicts uniform, parallel, and equidistant field lines in a region of space. Which type of field could this represent?',
    choices: [
      'could only be a gravitational field',
      'could only be a magnetic field',
      'could only be an electric field',
      'could be any one of gravitational, magnetic or electric fields',
    ],
    correctIndex: 3, // D
    explanation:
      'Any uniform field—whether gravitational (near Earth surface), magnetic (inside a long solenoid), or electric (between parallel capacitor plates)—is geometrically depicted by straight, parallel, equidistant lines of force.',
  },
  {
    id: 'mcq-21-3',
    questionNumber: 3,
    question: 'A +0.2 μC charge is situated at a point in an electric field. What happens if that charge is replaced by a +0.4 μC charge?',
    choices: [
      'The electric potential doubles, but the electric potential energy stays the same.',
      'The electric potential stays the same, but the electric potential energy doubles.',
      'Both the electric potential and electric potential energy double.',
      'Both the electric potential and electric potential energy stay the same.',
    ],
    correctIndex: 1, // B
    explanation:
      'Electric potential V is a property of the source field and location, independent of the test charge placed there (V stays constant). Potential energy is U = qV; doubling the test charge from +0.2 μC to +0.4 μC doubles the potential energy U.',
  },
  {
    id: 'mcq-21-4',
    questionNumber: 4,
    question: 'Which of the following statements is valid regarding electric field and potential?',
    choices: [
      'If the potential at a particular point is zero, the field at that point must be zero.',
      'If the field at a particular point is zero, the potential at that point must be zero.',
      'If the field throughout a particular region is constant, the potential throughout that region must be zero.',
      'If the potential throughout a particular region is constant, the field throughout that region must be zero.',
    ],
    correctIndex: 3, // D
    explanation:
      'By E = -dV/dr, if potential V is constant throughout a region, dV/dr = 0, which guarantees that the electric field E is identically zero throughout that region (e.g. inside a hollow charged conductor).',
  },
  {
    id: 'mcq-21-5',
    questionNumber: 5,
    question: 'Two identical positive charges are placed near each other. At the point halfway between the two charges:',
    choices: [
      'the electric field is zero and the potential is positive.',
      'the electric field is zero and the potential is zero.',
      'the electric field is not zero and the potential is positive.',
      'the electric field is not zero and the potential is zero.',
    ],
    correctIndex: 0, // A
    explanation:
      'Electric field is a vector: at the midpoint, the two equal and opposite vectors cancel completely (E = 0). Potential is a scalar: both positive charges contribute positive scalars that add to a non-zero positive potential V = 2kQ / r > 0.',
  },
  {
    id: 'mcq-21-6',
    questionNumber: 6,
    question: 'A proton and an electron are in a constant electric field created by oppositely charged plates. Which particle experiences the larger electric force?',
    choices: [
      'The proton.',
      'The electron.',
      'Neither—there is no force.',
      'The magnitude of the force is the same for both and in the same direction.',
      'The magnitude of the force is the same for both but in opposite directions.',
    ],
    correctIndex: 4, // E
    explanation:
      'Both particles carry the exact same magnitude of charge |q| = e = 1.6 × 10^-19 C, so force magnitude |F| = eE is identical. Because they have opposite signs, the positive proton is pushed along the field while the negative electron is pushed opposite to the field.',
  },
];
