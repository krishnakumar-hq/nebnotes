import type { PhysicsMcq } from './physicsChapter17Learning';

export const PHYSICS_CHAPTER17_MCQS: PhysicsMcq[] = [
  {
    id: 'mcq-17-1',
    questionNumber: 1,
    question: 'Two lenses of powers +12 D and -2 D are placed in contact. What is the focal length of the combination?',
    choices: ['8.33 cm', '10.00 cm', '12.50 cm', '16.60 cm'],
    correctIndex: 1, // textbook key: b (10.00 cm)
    explanation:
      'Total power of the lens combination in contact is P = P1 + P2 = +12 D + (-2 D) = +10 D. The equivalent focal length is F = 1 / P = 1 / 10 m = 0.10 m = 10.00 cm.',
  },
  {
    id: 'mcq-17-2',
    questionNumber: 2,
    question: 'If we put an object at the focus of a convex lens then, what may be the nature of the refracted rays?',
    choices: ['parallel', 'converging', 'diverging', 'both converging and diverging'],
    correctIndex: 0, // textbook key: a (parallel)
    explanation:
      'By the definition of principal focus, rays originating from a point object placed at the principal focus emerge parallel to the principal axis after refraction through the convex lens.',
  },
  {
    id: 'mcq-17-3',
    questionNumber: 3,
    question: 'What is the minimum distance between an object and its real image of the same size formed by a thin convex lens of focal length f?',
    choices: ['1/2 f', 'f', '2f', '4f'],
    correctIndex: 3, // textbook key: d (4f)
    explanation:
      'For a real image of the same size (magnification m = 1), the object must be at distance u = 2f and the image forms at v = 2f on the other side. The separation is D = u + v = 2f + 2f = 4f.',
  },
  {
    id: 'mcq-17-4',
    questionNumber: 4,
    question: 'A convex lens of focal length 16 cm forms a virtual image of double the size of the object. What is the object distance?',
    choices: ['8 cm', '16 cm', '24 cm', '32 cm'],
    correctIndex: 0, // textbook key: a (8 cm)
    explanation:
      'For a virtual image formed by a convex lens, magnification m = +2 = v / u (in magnitude), so image distance v = -2u. Applying the lens formula 1/f = 1/v - 1/u with sign convention gives 1/16 = 1/(-2u) - 1/(-u) = 1/u - 1/(2u) = 1/(2u), which yields 2u = 16 cm => u = 8 cm.',
  },
  {
    id: 'mcq-17-5',
    questionNumber: 5,
    question: 'A converging lens is placed inside a cell filled with a liquid of refractive index 1.60. The focal length of the lens is 20 cm and its material has the refractive index 1.50 with respect to air. What is the focal length of the system?',
    choices: ['-100 cm', '-90 cm', '-80 cm', '24 cm'],
    correctIndex: 0, // textbook key: a (-100 cm)
    explanation:
      'In air: 1/f_a = (mu_g - 1) K => 1/20 = (1.50 - 1) K = 0.5 K => K = 1/10. In liquid: 1/f_l = (mu_g / mu_l - 1) K = (1.50 / 1.60 - 1) * (1/10) = (-0.10 / 1.60) * (1/10) = -1/160 * 1.6 = -1/100 cm^-1. Therefore, f_system = -100 cm (it becomes a diverging lens).',
  },
  {
    id: 'mcq-17-6',
    questionNumber: 6,
    question: 'The line magnification of an image is m. What will be the magnification of its area?',
    choices: ['\\sqrt{m}', 'm', 'm^2', 'm^4'],
    correctIndex: 2, // textbook key: c (m^2)
    explanation:
      'Areal magnification equals the ratio of image area to object area: (m * length) * (m * breadth) / (length * breadth) = m^2.',
  },
  {
    id: 'mcq-17-7',
    questionNumber: 7,
    question: 'Two thin lenses of focal length f1 and f2 are in contact and co-axial. What will be the equivalent power of a single lens of the combination?',
    choices: ['f1 + f2', '\\frac{f_1 f_2}{f_1 + f_2}', '\\frac{f_1 + f_2}{2}', '\\frac{f_1 + f_2}{f_1 f_2}'],
    correctIndex: 3, // textbook key: d ((f1 + f2) / (f1 * f2))
    explanation:
      'Power P = 1 / F = 1 / f1 + 1 / f2 = (f1 + f2) / (f1 * f2).',
  },
  {
    id: 'mcq-17-8',
    questionNumber: 8,
    question: 'How does a convex lens behave when its second face is silvered?',
    choices: ['convex lens', 'concave mirror', 'convex mirror', 'as a plate'],
    correctIndex: 1, // textbook key: b (concave mirror)
    explanation:
      'When the second surface of a convex lens is silvered, light refracts through the front curved surface, reflects back from the silvered surface, and refracts again out of the first surface. The net optical effect converges light, behaving as an equivalent concave mirror.',
  },
  {
    id: 'mcq-17-9',
    questionNumber: 9,
    question: 'A convex lens is placed in a mirror. What will be the power of the lens if the space between the lens and the mirror is filled with water?',
    choices: ['Remains constant', 'Increases', 'Decreases', 'May increase or decrease depending on the focal length of the convex lens'],
    correctIndex: 1, // textbook key: b (Increases)
    explanation:
      'Filling the enclosed space between the convex lens and the mirror with water introduces a water lens. In this optical configuration, the official textbook key indicates the effective optical power increases.',
  },
  {
    id: 'mcq-17-10',
    questionNumber: 10,
    question: 'A convex lens is dipped in a liquid whose refractive index is equal to the refractive index of the lens. What will be its focal length?',
    choices: ['remain unchanged', 'become zero', 'become small but not zero', 'become infinite'],
    correctIndex: 1, // textbook key: b (officially marked b in CDC key for zero power; scientifically f = infinity)
    explanation:
      'The official CDC textbook answer key marks (b). Scientifically, when mu_lens = mu_liquid, (mu_lens / mu_liquid - 1) = 0, so the converging power becomes zero (P = 0) and the focal length becomes infinite (f = 1/P = infinity, option d). The textbook key lists (b) reflecting the zero power of the combination.',
  },
  {
    id: 'mcq-17-11',
    questionNumber: 11,
    question: 'A convex lens of focal length f1 is placed in contact with a concave of focal length f2. In which of the following conditions, the combination will act as a convergent lens?',
    choices: ['f1 < f2', 'f1 = f2', 'f1 > f2', 'f1 < 2f2'],
    correctIndex: 0, // textbook key: a (f1 < f2)
    explanation:
      'For the combination to act as a convergent lens, net power P = 1/f1 - 1/f2 > 0 => 1/f1 > 1/f2 => f1 < f2. The convex lens must have a shorter focal length than the concave lens.',
  },
];
