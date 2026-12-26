import type { ChemistryUnit12Mcq } from './chemistryUnit12Learning';

export const CHEMISTRY_UNIT12_MCQS: ChemistryUnit12Mcq[] = [
  {
    id: 'u12-mcq-1',
    sourceId: 'Textbook Page 562, Q1',
    question: 'How many electrons of the valence shell of carbon participate to make the bond?',
    choices: ['2', '3', '4', '5'],
    correct: 2,
    explanation: 'Carbon has 4 electrons in its valence shell (2s² 2p²). In the excited state, it promotes one 2s electron to 2p_z, providing 4 half-filled orbitals that all participate to form 4 covalent bonds (tetracovalency).'
  },
  {
    id: 'u12-mcq-2',
    sourceId: 'Textbook Page 562, Q2',
    question: 'Two methyl groups make a molecule of ethane. What type of property does the condition explain?',
    choices: ['Combination', 'Catenation', 'Alkylation', 'Methylation'],
    correct: 1,
    explanation: 'When two methyl radicals combine to form ethane (CH₃—CH₃), a direct carbon-carbon covalent bond is formed. This ability of carbon atoms to link directly with one another is called catenation.'
  },
  {
    id: 'u12-mcq-3',
    sourceId: 'Textbook Page 562, Q3',
    question: 'In the given molecular structure, CH₃—C(CH₃)₂—CH₂—CH₂—CH₃, how many secondary carbons are there?',
    choices: ['2', '3', '4', '5'],
    correct: 0,
    explanation: 'A secondary (2°) carbon is bonded to exactly two other carbon atoms. In CH₃—C(CH₃)₂—CH₂—CH₂—CH₃: C1 is 1° (attached to C2); C2 is 4° (attached to 4 carbons); C3 (—CH₂—) is 2° (attached to C2 and C4); C4 (—CH₂—) is 2° (attached to C3 and C5); C5 is 1°. Thus, there are exactly 2 secondary carbons.'
  },
  {
    id: 'u12-mcq-4',
    sourceId: 'Textbook Page 562, Q4',
    question: 'Which functional group does the following compound consist of? CH₃—CO—OCH₃',
    choices: ['Carboxylic acid', 'Ketone', 'Aldehyde', 'Ester'],
    correct: 3,
    explanation: 'The compound contains a carbonyl group bonded to an alkoxy oxygen atom (—CO—O—), representing an ester functional group (specifically, methyl ethanoate / methyl acetate).'
  },
  {
    id: 'u12-mcq-5',
    sourceId: 'Textbook Page 563, Q5',
    question: 'What is the relation between these two compounds? Compound 1: CH₃—O—CH₃ and Compound 2: CH₃—CH₂—CH₂—CH₃',
    choices: [
      'Both of them have same alkyl groups.',
      'Compound 1 has molecular mass 46 but compound 2 has molecular mass 58 amu.',
      'Both compounds are functional isomers.',
      'Compound 1 and compound 2 are homologues.'
    ],
    correct: 1,
    explanation: 'Compound 1 (dimethyl ether, C₂H₆O) has molecular mass (2×12 + 6×1 + 16) = 46 amu. Compound 2 (butane, C₄H₁₀) has molecular mass (4×12 + 10×1) = 58 amu.'
  },
  {
    id: 'u12-mcq-6',
    sourceId: 'Textbook Page 563, Q6',
    question: 'Molecular mass of three organic compounds are given as follows: Compound 1 = 16 amu, Compound 2 = 30 amu, Compound 3 = 44 amu. Which property of organic compounds does the data represent?',
    choices: [
      'Compound 1 is alkane, compound 2 and 3 are alcohols.',
      'Compound 1 is alcohol and compound 2 and 3 are alkane.',
      'Compound 2 is alkane, compound 1 and 3 are alkenes.',
      'Compound 2 and 3 are homologues of compound 1.'
    ],
    correct: 3,
    explanation: 'Compound 1 (CH₄, mass 16), Compound 2 (C₂H₆, mass 30), and Compound 3 (C₃H₈, mass 44) belong to the alkane homologous series, each consecutive member differing by exactly 14 amu (—CH₂— unit).'
  },
  {
    id: 'u12-mcq-7',
    sourceId: 'Textbook Page 563, Q7',
    question: 'What do you understand by octane number 75?',
    choices: [
      'The organic compound having 75 carbon atoms',
      'The organic compound having perfect quality of iso-octane',
      'The organic fuel has the anti-knocking property of a mixture of 75% iso-octane and 25% n-heptane.',
      'The organic compound having 75% purity'
    ],
    correct: 2,
    explanation: 'By definition, an octane number of 75 means that the fuel possesses the same knocking resistance as a mixture containing 75% iso-octane and 25% n-heptane by volume.'
  },
  {
    id: 'u12-mcq-8',
    sourceId: 'Textbook Page 563, Q8',
    question: 'Which of the following is used as an anti-knocking agent in gasoline?',
    choices: ['Lead acetate', 'Ethyl acetate', 'Tetraethyl lead', 'Platinum tetrachloride'],
    correct: 2,
    explanation: 'Tetraethyl lead [TEL, (C₂H₅)₄Pb] is the classic anti-knocking agent added to petrol in small quantities (0.01%) to prevent premature pre-ignition knocking.'
  },
  {
    id: 'u12-mcq-9',
    sourceId: 'Textbook Page 564, Q9',
    question: 'What does the reaction of breaking a higher petroleum hydrocarbon into simpler molecules at high temperature indicate?',
    choices: ['Decomposition reaction', 'Fusion reaction', 'Reforming reaction', 'Cracking reaction'],
    correct: 3,
    explanation: 'The process of decomposing higher-boiling, long-chain petroleum hydrocarbons into smaller, more volatile hydrocarbons by heat is called cracking or pyrolysis.'
  },
  {
    id: 'u12-mcq-10',
    sourceId: 'Textbook Page 564, Q10',
    question: 'What is the octane number of n-heptane?',
    choices: ['0', '70', '80', '100'],
    correct: 0,
    explanation: 'n-Heptane (a straight-chain alkane) knocks severely in internal combustion engines and is assigned an arbitrary Octane Number of 0.'
  },
  {
    id: 'u12-mcq-11',
    sourceId: 'Textbook Page 564, Q11',
    question: 'Who proposed the Vital Force Theory?',
    choices: ['Berzelius', 'Wöhler', 'Kolbe', 'Kekulé'],
    correct: 0,
    explanation: 'Jöns Jacob Berzelius proposed the Vital Force Theory in 1815, assuming that organic compounds could only be generated in living organisms by a vital life force.'
  },
  {
    id: 'u12-mcq-12',
    sourceId: 'Textbook Page 564, Q12',
    question: 'Which one is the first synthesized organic compound in the laboratory from inorganic precursors?',
    choices: ['Methane', 'Formaldehyde', 'Formic acid', 'Urea'],
    correct: 3,
    explanation: 'Urea (NH₂CONH₂) was synthesized in 1828 by Friedrich Wöhler by heating ammonium cyanate, making it the first organic compound created in a laboratory.'
  },
  {
    id: 'u12-mcq-13',
    sourceId: 'Textbook Page 564, Q13',
    question: 'What will be the molecular formula of the organic compound having empirical formula CH₂O and molecular weight 90?',
    choices: ['C₃H₆O₃', 'C₆H₁₂O₆', 'C₄H₈O₃', 'C₂H₆O₂'],
    correct: 0,
    explanation: 'Empirical mass of CH₂O = 12 + 2 + 16 = 30 amu. Multiple n = 90 / 30 = 3. Therefore, Molecular Formula = (CH₂O)₃ = C₃H₆O₃ (Lactic acid).'
  },
  {
    id: 'u12-mcq-14',
    sourceId: 'Textbook Page 564, Q14',
    question: 'A motorbike is producing some explosive rattling sound while running on the road. What could be the reason for such a sound?',
    choices: [
      'Due to rough road condition',
      'Due to high speed of the bike',
      'Due to high volume of petrol in the tank',
      'Due to low quality petrol causing engine knocking'
    ],
    correct: 3,
    explanation: 'Low-quality petrol with a low octane rating ignites prematurely and irregularly before the spark fires, causing violent pressure waves (engine knocking) that produce explosive rattling sounds.'
  },
  {
    id: 'u12-mcq-15',
    sourceId: 'Textbook Page 564–565, Q15',
    question: 'Which of the following branched compounds is used as the standard anti-knocking benchmark rated at 100 on the octane scale?',
    choices: ['Iso-octane (2,2,4-trimethylpentane)', 'Iso-heptane', 'Iso-pentane', 'Iso-butane'],
    correct: 0,
    explanation: 'Iso-octane (2,2,4-trimethylpentane) burns smoothly under high compression ratios without premature detonation and is assigned an Octane Number of 100.'
  }
];
export type ChemistryUnit12Bank = typeof CHEMISTRY_UNIT12_MCQS;
