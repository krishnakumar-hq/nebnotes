import type { PhysicsMCQ } from './physicsChapter26Learning';

export const PHYSICS_CHAPTER26_MCQS: PhysicsMCQ[] = [
  {
    id: 'mcq-26-1',
    questionNumber: 1,
    question: 'Which of the following subatomic particles is NOT a fundamental particle according to the Standard Model?',
    choices: [
      'Electron',
      'Proton',
      'Neutrino',
      'Quark',
    ],
    correctIndex: 1, // Option B: Proton
    explanation: 'The proton is a composite hadron made of three valence quarks ($uud$) bound by gluons, whereas electrons, neutrinos, and quarks are point-like fundamental particles without internal substructure.',
  },
  {
    id: 'mcq-26-2',
    questionNumber: 2,
    question: 'Which combination of up (u) and down (d) quarks forms a proton?',
    choices: [
      'u u u',
      'u u d',
      'u d d',
      'd d d',
    ],
    correctIndex: 1, // Option B: u u d
    explanation: 'A proton consists of two up quarks and one down quark ($uud$), giving net charge $+2/3 + 2/3 - 1/3 = +1e$.',
  },
  {
    id: 'mcq-26-3',
    questionNumber: 3,
    question: 'Baryons and mesons are types of hadrons that consist of quarks. Which row shows a possible quark composition for a baryon, and for a meson?',
    choices: [
      'Baryon: c ū | Meson: u c̄ d',
      'Baryon: u c d | Meson: c u',
      'Baryon: c ū | Meson: u c d',
      'Baryon: u c d | Meson: c ū',
    ],
    correctIndex: 3, // Option D: Baryon (ucd), Meson (c u_bar)
    explanation: 'A baryon must consist of three quarks ($qqq$, e.g. $u c d$), and a meson must consist of a quark and an antiquark ($q\\bar{q}$, e.g. $c\\bar{u}$). Hence, row D is correct.',
  },
];
