import type { PhysicsMCQ } from './physicsChapter24Learning';

export const PHYSICS_CHAPTER24_MCQS: PhysicsMCQ[] = [
  {
    id: 'mcq-24-18',
    questionNumber: 18,
    question: 'In the early 20th century, experiments were carried out to measure the scattering of alpha particles after striking thin gold foil. Which of the following could NOT be concluded directly from the results of these experiments?',
    choices: [
      'The nucleus contains most of the mass of the atom.',
      'The nucleus is made of protons and neutrons.',
      'The nucleus is positively charged.',
      'The nucleus has a much smaller radius than the radius of the atom.',
    ],
    correctIndex: 1, // Option B: Made of protons and neutrons
    explanation: 'Rutherford\'s alpha scattering experiment proved that the atom has a tiny, massive, positively charged nucleus. It could NOT reveal the internal nucleon composition (protons and neutrons); the neutron was not discovered until 1932 by James Chadwick.',
  },
  {
    id: 'mcq-24-19',
    questionNumber: 19,
    question: 'Two alpha particles with identical initial kinetic energy approach a heavy gold nucleus at different impact parameters. Which statement accurately describes their electrostatic deflection paths?',
    choices: [
      'Both alpha particles are deflected by the exact same angle.',
      'The particle with the smaller impact parameter experiences a stronger repulsive force and suffers greater deflection.',
      'The particle closer to the nucleus passes through with zero deflection.',
      'Both particles are attracted into the nucleus by the strong force.',
    ],
    correctIndex: 1, // Option B
    explanation: 'By Coulomb\'s law ($F \\propto 1/r^2$), an alpha particle on a closer trajectory (smaller impact parameter $b$) experiences a vastly greater repulsive Coulomb force and is consequently deflected through a much larger scattering angle.',
  },
  {
    id: 'mcq-24-20',
    questionNumber: 20,
    question: 'In an experiment to investigate the nature of the atom, a very thin gold film was bombarded with alpha particles. What pattern of deflection was observed?',
    choices: [
      'A few alpha particles were deflected through angles greater than a right angle.',
      'All alpha particles were deflected from their original path.',
      'Most alpha particles were deflected through angles greater than a right angle.',
      'No alpha particle was deflected through an angle greater than a right angle.',
    ],
    correctIndex: 0, // Option A: A few deflected > 90 deg
    explanation: 'The landmark finding was that the vast majority ($>99.9\\%$) passed straight through with negligible deviation, while only a very small fraction (roughly 1 in 8,000) suffered large-angle deflections exceeding $90^\\circ$.',
  },
  {
    id: 'mcq-24-21',
    questionNumber: 21,
    question: 'Three nuclei have proton and neutron numbers: X (6 protons, 6 neutrons), Y (6 protons, 8 neutrons), and Z (7 protons, 7 neutrons). Which nuclei are isotopes of the same element?',
    choices: [
      'X and Y',
      'X and Z',
      'Y and Z',
      'None of them',
    ],
    correctIndex: 0, // Option A: X and Y
    explanation: 'Isotopes are nuclides possessing the identical atomic/proton number $Z$. Both X and Y have $Z = 6$ (carbon), whereas Z has $Z = 7$ (nitrogen). Thus, X and Y are isotopes.',
  },
  {
    id: 'mcq-24-22',
    questionNumber: 22,
    question: 'Which of the following describes the correct shape of the graph of binding energy per nucleon against nucleon number A?',
    choices: [
      'A linear straight line constantly increasing with A.',
      'A curve starting low at light nuclei, rising to a broad maximum near A ≈ 56, and then gradually declining toward heavy nuclei.',
      'A constant horizontal line at 8.8 MeV.',
      'A curve that starts high at hydrogen and drops monotonically toward uranium.',
    ],
    correctIndex: 1, // Option B: Peaks near A=56
    explanation: 'The $BE/A$ curve starts low for hydrogen isotopes, exhibits sharp alpha peaks, reaches a peak of $\\approx 8.8\\text{ MeV/nucleon}$ near iron ($A \\approx 56$), and gently decreases toward $\\approx 7.6\\text{ MeV/nucleon}$ at uranium.',
  },
  {
    id: 'mcq-24-23',
    questionNumber: 23,
    question: 'From the binding energy per nucleon curve, which of the following four nuclei possesses the greatest nuclear stability?',
    choices: [
      'Helium (He-4)',
      'Magnesium (Mg-24)',
      'Calcium (Ca-40)',
      'Mercury (Hg-200)',
    ],
    correctIndex: 2, // Option C: Calcium (Ca-40) has BE/A ≈ 8.55 MeV, closest to Fe peak
    explanation: 'Nuclear stability is dictated by binding energy per nucleon ($BE/A$). Calcium-40 ($BE/A \\approx 8.55\\text{ MeV}$) lies closest to the iron peak ($A \\approx 56$), having higher $BE/A$ than Helium ($7.08\\text{ MeV}$), Magnesium ($8.26\\text{ MeV}$), and Mercury ($7.9\\text{ MeV}$).',
  },
  {
    id: 'mcq-24-24',
    questionNumber: 24,
    question: 'The mass defect for a Carbon-12 nucleus ($^{12}_6\\text{C}$) is $0.0990\\text{ u}$. What is the average binding energy per nucleon?',
    choices: [
      '8.01 MeV',
      '1.19 MeV',
      '92.2 MeV',
      '7.68 MeV',
    ],
    correctIndex: 3, // Option D: 7.68 MeV
    explanation: 'Total binding energy $BE = 0.0990\\text{ u} \\times 931.5\\text{ MeV/u} = 92.22\\text{ MeV}$. For Carbon-12 ($A = 12$), the binding energy per nucleon is $BE / A = 92.22 / 12 = 7.68\\text{ MeV/nucleon}$.',
  },
];
