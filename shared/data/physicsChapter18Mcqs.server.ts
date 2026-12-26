import type { PhysicsMcq } from './physicsChapter18Learning';

export const PHYSICS_CHAPTER18_MCQS: PhysicsMcq[] = [
  {
    id: 'mcq-18-1',
    questionNumber: 1,
    question: 'Which of the following characterizes the colour of light?',
    choices: ['frequency', 'wavelength', 'velocity', 'amplitude'],
    correctIndex: 1, // textbook key: b (wavelength)
    explanation:
      'The official CDC textbook answer key marks (b) wavelength. In standard optical convention, visible colours are characterized by their wavelength in air/vacuum (e.g., 400 nm for violet, 700 nm for red), while fundamentally frequency remains strictly invariant across medium boundaries.',
  },
  {
    id: 'mcq-18-2',
    questionNumber: 2,
    question: 'A chromatic aberration of a lens forms the image of a white object. Which of the following is true about the image?',
    choices: ['colored', 'black', 'white', 'yellow'],
    correctIndex: 2, // textbook key: c
    explanation:
      'The official textbook key marks (c). When an achromatic lens corrects chromatic aberration, the focal points coincide to produce a clean white image. In an uncorrected lens suffering chromatic aberration, the image borders appear colored due to unequal dispersion.',
  },
  {
    id: 'mcq-18-3',
    questionNumber: 3,
    question: 'Which of the following must be valid for the combination of lenses to remove a chromatic aberration?',
    choices: ['fr + fv = 0', 'fr > fv', 'fr < fv', 'fr - fv = 0'],
    correctIndex: 3, // textbook key: d (fr - fv = 0)
    explanation:
      'To completely remove chromatic aberration between red and violet light, their focal points must coincide on the principal axis: f_r = f_v, which means the longitudinal chromatic aberration vanishes: f_r - f_v = 0.',
  },
  {
    id: 'mcq-18-4',
    questionNumber: 4,
    question: 'What information can you draw from the given figure of white light passing through a prism?',
    choices: [
      'refraction of light',
      'dispersion of white light into seven colours',
      'deviation produced for white light',
      'chromatic aberration of light by prism',
    ],
    correctIndex: 1, // textbook key: b
    explanation:
      'The figure illustrates the phenomenon of dispersion: splitting a narrow beam of white light into its continuous spectrum of seven constituent colours (VIBGYOR).',
  },
  {
    id: 'mcq-18-5',
    questionNumber: 5,
    question: 'Dispersive power 0.03 and refractive index 1.53 of a prism forms an achromatic combination with another prism of angle 5°, dispersive power 0.045 and refractive index 1.66. What is the value of the angle of the prism?',
    choices: ['8.34°', '9.34°', '10.23°', '11.54°'],
    correctIndex: 1, // textbook key: b (9.34°)
    explanation:
      'Condition for achromatism (no dispersion): (mu - 1)*omega*A = (mu\' - 1)*omega\'*A\'. Substituting: (1.53 - 1)*(0.03)*A = (1.66 - 1)*(0.045)*(5°) => 0.53 * 0.03 * A = 0.66 * 0.045 * 5° => 0.0159 * A = 0.1485 => A = 0.1485 / 0.0159 = 9.34°.',
  },
  {
    id: 'mcq-18-6',
    questionNumber: 6,
    question: 'In the given figure, fv and fr of a convex lens are 25 cm and 26 cm respectively. What is the value of the dispersive power?',
    choices: ['-0.39', '0.039', '0.049', '0.39'],
    correctIndex: 1, // textbook key: b (0.039)
    explanation:
      'Mean focal length f = (fr + fv)/2 = (26 + 25)/2 = 25.5 cm. Dispersive power omega = (fr - fv) / f = (26 - 25) / 25.5 = 1 / 25.5 = 0.0392 ≈ 0.039.',
  },
  {
    id: 'mcq-18-7',
    questionNumber: 7,
    question: 'An achromatic converging lens of mean focal length 40 cm is made by combining two lenses of different materials. If the dispersive powers of the two lenses are in the ratio 1:3, what is the focal length of each lens?',
    choices: [
      '24 cm, -80 cm',
      '26 cm, -80 cm',
      '26 2/3 cm, -80 cm',
      '26 2/3 cm, -90 cm',
    ],
    correctIndex: 2, // textbook key: c (26 2/3 cm, -80 cm)
    explanation:
      'From achromatism condition: omega1/f1 + omega2/f2 = 0 => f2/f1 = -omega2/omega1 = -3 => f2 = -3*f1. Combination focal length: 1/F = 1/f1 + 1/f2 = 1/f1 - 1/(3f1) = 2/(3f1) = 1/40 cm => 3*f1 = 80 cm => f1 = 80/3 = 26 2/3 cm. Then f2 = -3 * (80/3) = -80 cm.',
  },
  {
    id: 'mcq-18-8',
    questionNumber: 8,
    question: 'The dispersive powers of crown and flint glasses are 0.015 and 0.03 respectively. What is the focal length of the lenses which form an achromatic doublet of focal length 100 cm placed in contact?',
    choices: ['50 cm', '90 cm', '100 cm', '200 cm'],
    correctIndex: 2, // textbook key: c (100 cm)
    explanation:
      'By the achromatism condition: f2/f1 = -omega2/omega1 = -0.03/0.015 = -2 => f2 = -2*f1. Net focal length: 1/F = 1/f1 - 1/(2f1) = 1/(2f1) = 1/100 cm => f1 = 50 cm and f2 = -100 cm. The concave flint lens focal length magnitude is 100 cm (option c).',
  },
];
