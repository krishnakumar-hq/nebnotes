import type { PhysicsMcq } from './physicsChapter15Learning';

export const PHYSICS_CHAPTER15_MCQS: PhysicsMcq[] = [
  {
    id: 'mcq-15-1',
    questionNumber: 1,
    question: 'What remains unchanged for light during its refraction from one medium to another?',
    choices: ['velocity', 'wavelength', 'frequency', 'amplitude'],
    correctIndex: 2, // c
    explanation:
      'Frequency is an intrinsic property determined by the oscillating atomic source, so it remains strictly constant during refraction. Velocity and wavelength change proportionally (v = f * lambda).',
  },
  {
    id: 'mcq-15-2',
    questionNumber: 2,
    question: 'What happens when monochromatic light travels from air into glass?',
    choices: [
      'its velocity and wavelength increase',
      'its velocity increases while wavelength decreases',
      'its velocity and wavelength decrease while frequency remains constant',
      'all properties remain unchanged',
    ],
    correctIndex: 2, // c
    explanation:
      'Glass is optically denser than air (mu = 1.5 > 1). Thus, light slows down (v = c/mu) and its wavelength decreases (lambda = lambda_0/mu), while its frequency remains unchanged.',
  },
  {
    id: 'mcq-15-3',
    questionNumber: 3,
    question: 'The refractive index of glass with respect to air is 1.5. What is the velocity of light in glass?',
    choices: ['3 x 10^8 m/s', '2 x 10^8 m/s', '1.5 x 10^8 m/s', '2.25 x 10^8 m/s'],
    correctIndex: 1, // b
    explanation:
      'v = c / mu = (3 x 10^8 m/s) / 1.5 = 2.0 x 10^8 m/s.',
  },
  {
    id: 'mcq-15-4',
    questionNumber: 4,
    question: 'A glass slab has a thickness of 6 mm and mu = 1.5. What is the time in nanoseconds required for light to pass normally through the slab?',
    choices: ['0.02 ns', '0.03 ns', '0.04 ns', '0.05 ns'],
    correctIndex: 1, // b
    explanation:
      'Speed in glass v = c/mu = 2 x 10^8 m/s. Thickness d = 6 x 10^-3 m. Time t = d / v = (6 x 10^-3) / (2 x 10^8) = 3 x 10^-11 s = 0.03 ns.',
  },
  {
    id: 'mcq-15-5',
    questionNumber: 5,
    question: 'An air bubble inside a glass slab of refractive index mu = 1.5 appears at 6 cm when viewed normally from one side. What is the actual distance of the bubble from that surface?',
    choices: ['4 cm', '6 cm', '9 cm', '12 cm'],
    correctIndex: 2, // c
    explanation:
      'Real depth = Apparent depth * mu = 6 cm * 1.5 = 9 cm.',
  },
  {
    id: 'mcq-15-6',
    questionNumber: 6,
    question: 'The refractive index of water is 4/3 and that of glass is 3/2. What is the refractive index of glass with respect to water?',
    choices: ['1/2', '2', '9/8', '8/9'],
    correctIndex: 2, // c
    explanation:
      'w_mu_g = a_mu_g / a_mu_w = (3/2) / (4/3) = 9/8 = 1.125.',
  },
  {
    id: 'mcq-15-7',
    questionNumber: 7,
    question: 'Critical angle for total internal reflection from a medium to a vacuum is 30°. What is the velocity of light in that medium?',
    choices: ['1.5 x 10^8 m/s', '2.0 x 10^8 m/s', '3.0 x 10^8 m/s', '0.75 x 10^8 m/s'],
    correctIndex: 0, // a
    explanation:
      'mu = 1 / sin C = 1 / sin 30° = 1 / 0.5 = 2. Velocity in medium v = c / mu = (3 x 10^8 m/s) / 2 = 1.5 x 10^8 m/s.',
  },
  {
    id: 'mcq-15-8',
    questionNumber: 8,
    question: 'On what physical principle are optical fibers based?',
    choices: ['refraction', 'dispersion', 'interference', 'total internal reflection'],
    correctIndex: 3, // d
    explanation:
      'Optical fibers transmit light along their core via repeated lossless total internal reflections at the core-cladding boundary.',
  },
  {
    id: 'mcq-15-9',
    questionNumber: 9,
    question: 'For which of the following colors of light is the critical angle minimum for a given pair of media?',
    choices: ['red', 'yellow', 'green', 'violet'],
    correctIndex: 3, // d
    explanation:
      'By Cauchy formula, refractive index is maximum for violet light (mu_v > mu_r). Since sin C = 1/mu, a larger refractive index produces a smaller critical angle. Thus, C is minimum for violet light.',
  },
  {
    id: 'mcq-15-10',
    questionNumber: 10,
    question: 'When a ray of light enters from one medium to another, then its velocity in the second medium is doubled. What is the angle of incidence so that total internal reflection may not take place?',
    choices: ['30°', '60°', '90°', '180°'],
    correctIndex: 0, // a
    explanation:
      'v2 = 2 * v1 means light enters a rarer medium with relative index 1/mu = v1/v2 = 1/2. The critical angle is C = arcsin(1/2) = 30°. For total internal reflection NOT to take place, the angle of incidence must be less than or equal to the critical angle (i <= 30°).',
  },
];
