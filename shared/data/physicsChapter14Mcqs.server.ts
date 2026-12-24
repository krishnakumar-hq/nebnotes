import type { PhysicsMcq } from './physicsChapter14Learning';

export const PHYSICS_CHAPTER14_MCQS: PhysicsMcq[] = [
  {
    id: 'mcq-14-1',
    questionNumber: 1,
    question: 'Which of the following mirrors has the maximum field of view?',
    choices: ['plane mirror', 'concave mirror', 'convex mirror', 'cylindrical mirror'],
    correctIndex: 2, // c
    explanation:
      'A convex mirror curves outwards, causing reflected rays to diverge over a broad angle, providing a substantially wider field of view than flat or concave mirrors.',
  },
  {
    id: 'mcq-14-2',
    questionNumber: 2,
    question: 'What is the nature of the image formed when an object is placed between the pole and focus of a concave mirror?',
    choices: [
      'virtual, erect and magnified',
      'real, erect and magnified',
      'virtual and inverted',
      'virtual, erect and diminished',
    ],
    correctIndex: 0, // a
    explanation:
      'When an object is placed between pole P and focus F of a concave mirror (u < f), the reflected rays diverge and appear to meet behind the mirror, forming a virtual, erect, and magnified image.',
  },
  {
    id: 'mcq-14-3',
    questionNumber: 3,
    question: 'What conclusion can be drawn when an object is placed at 2F (center of curvature C) of a concave mirror?',
    choices: [
      'The size of object is equal to the size of image',
      'The size of object is larger than the size of image',
      'The size of object is smaller than the size of image',
      'The image is formed at infinity',
    ],
    correctIndex: 0, // a
    explanation:
      'At u = 2f = R, the image is formed at the center of curvature (v = 2f) with magnification |m| = v/u = 1. The image is real, inverted, and equal in size to the object.',
  },
  {
    id: 'mcq-14-4',
    questionNumber: 4,
    question: 'What conclusion can be drawn regarding image formation by a plane mirror for real and virtual objects?',
    choices: [
      'A plane mirror can form a virtual image only',
      'A plane mirror can form a real image only',
      'A plane mirror can form both types of images in all cases',
      'A plane mirror generally forms a virtual image, but for a virtual object (convergent incident rays) it gives a real image',
    ],
    correctIndex: 3, // d
    explanation:
      'A plane mirror forms a virtual image for real divergent rays, but if a convergent beam converges towards a virtual object behind the mirror, the reflected rays converge to form a real image in front of the mirror.',
  },
  {
    id: 'mcq-14-5',
    questionNumber: 5,
    question: 'Which of the following is the nature of the image produced by a convex mirror for a virtual object situated between the pole and focus?',
    choices: ['inverted', 'diminished', 'virtual', 'real'],
    correctIndex: 3, // d
    explanation:
      'For a virtual object situated behind a convex mirror between P and F, the reflected rays converge in front of the mirror, producing a real image.',
  },
  {
    id: 'mcq-14-6',
    questionNumber: 6,
    question: 'Which of the following mirrors is used for shaving and makeup?',
    choices: ['concave mirror', 'bifocal mirror', 'convex mirror', 'convex cylindrical mirror'],
    correctIndex: 0, // a
    explanation:
      'A concave mirror produces an erect, magnified virtual image when the face is held close to the mirror within its focal distance (u < f).',
  },
  {
    id: 'mcq-14-7',
    questionNumber: 7,
    question: 'Which of the following is the nature of image formed by a convex mirror for any real object placed in front of it?',
    choices: [
      'real, inverted and diminished',
      'virtual, erect and diminished',
      'real, erect and magnified',
      'virtual, inverted and magnified',
    ],
    correctIndex: 1, // b
    explanation:
      'A convex mirror always forms a virtual, erect, and diminished image located behind the mirror between the pole and the principal focus for any real object.',
  },
  {
    id: 'mcq-14-8',
    questionNumber: 8,
    question: 'A concave mirror of focal length f in air is immersed in water. Which of the following is true regarding its new focal length?',
    choices: [
      'remains f',
      'becomes (4/3) f',
      'becomes (3/4) f',
      'becomes zero',
    ],
    correctIndex: 0, // a
    explanation:
      'The focal length of a spherical mirror depends exclusively on its geometric radius of curvature (f = R/2) and the law of reflection, which is independent of the surrounding medium refractive index. Thus, f remains unchanged.',
  },
  {
    id: 'mcq-14-9',
    questionNumber: 9,
    question: 'Which of the following is true about the focal length of a concave mirror?',
    choices: [
      'It depends on the medium in which it is placed',
      'It depends on the color of incident light',
      'It is double its radius of curvature',
      'It is half of its radius of curvature',
    ],
    correctIndex: 3, // d
    explanation:
      'For any spherical mirror of small aperture, the focal length is half of its radius of curvature: f = R / 2.',
  },
  {
    id: 'mcq-14-10',
    questionNumber: 10,
    question: 'An object is placed at 20 cm from a convex mirror of focal length 10 cm. Which of the following is the image distance?',
    choices: ['20 cm', '10 cm', '6.67 cm', '3.33 cm'],
    correctIndex: 2, // c
    explanation:
      'For a convex mirror, f = +10 cm and u = -20 cm. 1/v = 1/f - 1/u = 1/10 - (-1/20) = 1/10 + 1/20 = 3/20. Thus v = 20/3 ≈ 6.67 cm behind the mirror.',
  },
  {
    id: 'mcq-14-11',
    questionNumber: 11,
    question: 'An erect object of size 1 m is placed in front of a concave mirror at infinity. Which is the image size?',
    choices: ['1 m', '0.5 m', 'infinite', 'diminished to a point (very small)'],
    correctIndex: 3, // d
    explanation:
      'When an object is at infinity (u = ∞), all rays converge at the principal focus (v = f). The magnification m = -f / ∞ = 0, so the image is highly diminished to a point.',
  },
  {
    id: 'mcq-14-12',
    questionNumber: 12,
    question: 'What will be the distance of the object when a concave mirror produces a real image of magnification m and focal length f?',
    choices: ['(m - 1) f', '((m + 1)/m) f', '(m + 1) f', '(1/m) f'],
    correctIndex: 1, // b
    explanation:
      'From magnification formula for a real image: m = v/u => v = mu. Substitute into 1/f = 1/u + 1/v = 1/u + 1/(mu) = (m + 1)/(mu). Thus u = ((m + 1)/m) f.',
  },
  {
    id: 'mcq-14-13',
    questionNumber: 13,
    question: 'A convergent beam of light converges at a point 12 cm from the pole behind a convex mirror. An inverted image of the same size is formed coincident with the virtual object. What is the focal length of the mirror?',
    choices: ['24 cm', '12 cm', '6 cm', '3 cm'],
    correctIndex: 2, // c
    explanation:
      'For the image to be coincident with the virtual object and of the same size, the rays must strike the mirror normally along the radius of curvature. Thus, the virtual object is at the center of curvature C, so R = 12 cm. The focal length is f = R/2 = 12/2 = 6 cm.',
  },
  {
    id: 'mcq-14-14',
    questionNumber: 14,
    question: 'A spherical mirror produces a real image of a pointed object placed in front of it. The distances of the object and the image from the mirror are 20 cm and 30 cm respectively. What is the focal length and type of mirror?',
    choices: [
      '120 mm, convex mirror',
      '60 mm, convex mirror',
      '120 mm, concave mirror',
      '60 mm, concave mirror',
    ],
    correctIndex: 2, // c
    explanation:
      'A convex mirror cannot produce a real image of a real object, so the mirror must be concave. 1/f = 1/u + 1/v = 1/20 + 1/30 = (3 + 2)/60 = 5/60 = 1/12. Thus f = 12 cm = 120 mm, concave mirror.',
  },
];
