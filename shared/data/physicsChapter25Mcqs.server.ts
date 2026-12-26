import type { PhysicsMCQ } from './physicsChapter25Learning';

export const PHYSICS_CHAPTER25_MCQS: PhysicsMCQ[] = [
  {
    id: 'mcq-25-1',
    questionNumber: 1,
    question: 'Barrier potential difference in semiconductor physics is the potential difference established across the:',
    choices: [
      'Terminals of a cell',
      'Depletion layer',
      'Capacitor plates',
      'Ends of a metallic conductor',
    ],
    correctIndex: 1, // Option B: Depletion layer
    explanation: 'The barrier potential difference is the electrostatic potential difference established across the depletion layer of a p-n junction due to immobile uncompensated donor and acceptor ions.',
  },
  {
    id: 'mcq-25-2',
    questionNumber: 2,
    question: 'A transformer is an electrical device designed specifically to:',
    choices: [
      'Convert mechanical energy into electrical energy',
      'Convert alternating current to direct current',
      'Convert direct current to alternating current',
      'Transform AC voltage to higher or lower levels',
    ],
    correctIndex: 3, // Option D: Transform AC voltage
    explanation: 'A transformer operates on Faraday\'s mutual electromagnetic induction to step up or step down alternating voltage levels at constant frequency.',
  },
  {
    id: 'mcq-25-3',
    questionNumber: 3,
    question: 'Alternating current (AC) is converted into direct current (DC) by using a:',
    choices: [
      'Transformer',
      'Rectifier',
      'Inductor',
      'Triode',
    ],
    correctIndex: 1, // Option B: Rectifier
    explanation: 'A rectifier circuit (utilizing p-n junction diodes) allows current to pass in only one direction, successfully converting bidirectional AC into unidirectional DC.',
  },
  {
    id: 'mcq-25-4',
    questionNumber: 4,
    question: 'When pure Germanium is doped with a trivalent impurity like Aluminium, the electrical conduction is predominantly due to:',
    choices: [
      'Conduction electrons',
      'Holes',
      'Lattice protons',
      'Positrons',
    ],
    correctIndex: 1, // Option B: Holes
    explanation: 'Trivalent impurities (Aluminium, Boron, Indium) have only 3 valence electrons, creating valence vacancies or holes that act as positive majority charge carriers.',
  },
  {
    id: 'mcq-25-5',
    questionNumber: 5,
    question: 'If Germanium is doped with a donor impurity to create an n-type semiconductor, the donor atoms should be:',
    choices: [
      'Tetravalent',
      'Pentavalent',
      'Trivalent',
      'Monovalent',
    ],
    correctIndex: 1, // Option B: Pentavalent
    explanation: 'Donor impurities must be pentavalent (5 valence electrons, e.g. Phosphorus, Arsenic, Antimony) so that the fifth extra electron can be donated as a free conduction carrier.',
  },
  {
    id: 'mcq-25-6',
    questionNumber: 6,
    question: 'A sample of n-type silicon crystal:',
    choices: [
      'Contains an excess of free electrons and therefore possesses a net negative charge',
      'Contains an excess of free electrons and remains electrically neutral overall',
      'Predominantly contains trivalent acceptor impurities',
      'Contains only tetravalent silicon atoms',
    ],
    correctIndex: 1, // Option B: Electrically neutral overall
    explanation: 'Although free electrons outnumber holes, the total number of protons in the nuclei of silicon and donor atoms exactly balances the total number of orbital electrons; hence the sample is strictly electrically neutral.',
  },
  {
    id: 'mcq-25-7',
    questionNumber: 7,
    question: 'When Arsenic is added as an impurity to Silicon, the resulting material formed is a:',
    choices: [
      'n-type conductor',
      'n-type semiconductor',
      'p-type conductor',
      'p-type semiconductor',
    ],
    correctIndex: 1, // Option B: n-type semiconductor
    explanation: 'Arsenic is a pentavalent donor impurity; when incorporated into tetravalent silicon, it produces an n-type semiconductor.',
  },
  {
    id: 'mcq-25-8',
    questionNumber: 8,
    question: 'Three semiconductors are arranged in increasing order of their forbidden energy gap (Eg). The correct arrangement is:',
    choices: [
      'Tellurium, Germanium, Silicon',
      'Tellurium, Silicon, Germanium',
      'Silicon, Germanium, Tellurium',
      'Silicon, Tellurium, Germanium',
    ],
    correctIndex: 0, // Option A: Te (0.33 eV) < Ge (0.67 eV) < Si (1.12 eV)
    explanation: 'The bandgap values are: Tellurium ($E_g \\approx 0.33\\text{ eV}$), Germanium ($E_g \\approx 0.67\\text{ eV}$), and Silicon ($E_g \\approx 1.12\\text{ eV}$).',
  },
  {
    id: 'mcq-25-9',
    questionNumber: 9,
    question: 'A p-type semiconductor is obtained when:',
    choices: [
      'A silicon crystal is doped with arsenic impurity',
      'A silicon crystal is doped with antimony impurity',
      'A germanium crystal is doped with boron impurity',
      'A germanium crystal is doped with phosphorus impurity',
    ],
    correctIndex: 2, // Option C: Germanium doped with boron
    explanation: 'Boron is a trivalent impurity (Group 13); doping tetravalent Germanium with Boron introduces hole carriers, forming a p-type semiconductor.',
  },
  {
    id: 'mcq-25-10',
    questionNumber: 10,
    question: 'The electric current passing through a p-n junction is virtually negligible when the junction is:',
    choices: [
      'Forward biased',
      'Reverse biased',
      'Positively biased',
      'Unbiased with zero barrier',
    ],
    correctIndex: 1, // Option B: Reverse biased
    explanation: 'Under reverse bias ($p \\to -, n \\to +$), the external voltage broadens the depletion layer and increases barrier height, preventing majority carrier flow and reducing current to a minuscule minority leakage current.',
  },
  {
    id: 'mcq-25-11',
    questionNumber: 11,
    question: 'Silicon is a semiconductor. On adding a small quantity of Arsenic dopant to it, its electrical conductivity:',
    choices: [
      'Increases',
      'Decreases',
      'Remains the same',
      'Becomes zero',
    ],
    correctIndex: 0, // Option A: Increases
    explanation: 'Doping with pentavalent Arsenic supplies millions of free conduction electrons per unit volume, increasing electrical conductivity by several orders of magnitude.',
  },
  {
    id: 'mcq-25-12',
    questionNumber: 12,
    question: 'Indium impurity is mixed in a silicon specimen. If on average, 1 Indium atom per 10^8 silicon atoms is doped and the number density of silicon is 5 × 10^28 atoms/m³, then the number and nature of dopant atoms per cubic metre will be:',
    choices: [
      '5 × 10^20 acceptor',
      '5 × 10^20 donor',
      '5 × 10^36 acceptor',
      '5 × 10^36 donor',
    ],
    correctIndex: 0, // Option A: 5 × 10^20 acceptor
    explanation: 'Indium is trivalent and acts as an acceptor impurity. Its density is $N_A = \\frac{5 \\times 10^{28}}{10^8} = 5 \\times 10^{20}\\text{ acceptor atoms/m}^3$.',
  },
];
