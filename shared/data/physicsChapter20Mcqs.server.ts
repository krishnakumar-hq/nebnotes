import type { PhysicsMcq } from './physicsChapter20Learning';

export const PHYSICS_CHAPTER20_MCQS: PhysicsMcq[] = [
  {
    id: 'mcq-20-1',
    questionNumber: 1,
    question: 'An electron enters horizontally into a uniform downward electric field between two parallel plates. Which path represents the possible trajectory of the electron?',
    choices: [
      'straight path through the center without deflection',
      'parabolic path curving upward toward the positive plate',
      'parabolic path curving downward toward the negative plate',
      'circular loop inside the plates',
    ],
    correctIndex: 1, // B
    explanation:
      'Because the electric field is directed vertically downward, a negatively charged electron experiences an upward electrostatic force F = -eE. This constant upward acceleration produces an upward-curving parabolic trajectory toward the positive plate.',
  },
  {
    id: 'mcq-20-2',
    questionNumber: 2,
    question: 'Which of the following correctly describes the electric field pattern of an isolated negative point charge?',
    choices: [
      'straight lines directed radially outward in all directions',
      'straight lines directed radially inward in all directions',
      'concentric closed circles centered on the charge',
      'parallel lines moving toward infinity',
    ],
    correctIndex: 1, // B
    explanation:
      'By definition, electric field lines represent the direction of force on a positive test charge. A positive test charge is attracted toward a negative charge, so the field lines point radially inward toward -Q.',
  },
  {
    id: 'mcq-20-3',
    questionNumber: 3,
    question: 'Which one of the following correctly defines the electric field strength at a point in space?',
    choices: [
      'it is defined as charge per unit force',
      'it is defined as force per unit charge',
      'it is defined as energy per unit charge',
      'it is defined as charge per unit energy',
    ],
    correctIndex: 1, // B
    explanation:
      'Electric field strength is defined as the electrostatic force experienced per unit positive test charge: E = F / q0, with SI units of N/C.',
  },
  {
    id: 'mcq-20-4',
    questionNumber: 4,
    question: 'The electric field between two charged parallel plates is 650 N/C. If the distance between the plates is 12 cm, what is the potential difference between the plates?',
    choices: ['54 V', '78 V', '4500 V', '7800 V'],
    correctIndex: 1, // B (78 V)
    explanation:
      'For a uniform electric field, V = E * d = 650 N/C * 0.12 m = 78 V.',
  },
  {
    id: 'mcq-20-5',
    questionNumber: 5,
    question: 'Two conducting plates are 5 cm apart with a potential difference of 10 V between them. What is the magnitude of the uniform electric field between the plates?',
    choices: ['2 V/m', '50 V/m', '200 V/m', '500 V/m'],
    correctIndex: 2, // C (200 V/m)
    explanation:
      'Electric field magnitude is E = V / d = 10 V / 0.05 m = 200 V/m (or 200 N/C).',
  },
];
