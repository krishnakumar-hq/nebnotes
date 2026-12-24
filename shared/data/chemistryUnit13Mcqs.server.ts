import type { ChemistryUnit13Mcq } from './chemistryUnit13Learning';

export const CHEMISTRY_UNIT13_MCQS: ChemistryUnit13Mcq[] = [
  {
    id: 'u13-mcq-1',
    sourceId: 'Textbook Page 603, MCQ 1',
    question: 'What do W, X, and Y represent in the systematic IUPAC skeleton formula: W + X + Y + secondary suffix?',
    choices: [
      'W is prefix, X is primary suffix and Y is word root',
      'W is word root, X is primary suffix and Y is prefix',
      'W is prefix, X is word root and Y is primary suffix',
      'W is primary suffix, X is prefix and Y is word root'
    ],
    correct: 2,
    explanation: 'The IUPAC architecture builds systematically as: Prefix (substituents) + Word Root (carbon chain length) + Primary Suffix (saturation/bonds) + Secondary Suffix (principal functional group). Thus, W = prefix, X = word root, and Y = primary suffix.'
  },
  {
    id: 'u13-mcq-2',
    sourceId: 'Textbook Page 603, MCQ 2',
    question: 'Match the functional groups with their IUPAC class: (A) -CHO, (B) -CONH2, (C) -OH, (D) -COOH with 1. Amide, 2. Carboxylic acid, 3. Aldehyde, 4. Alcohol.',
    choices: [
      'A-1, B-2, C-3, D-4',
      'A-3, B-1, C-4, D-2',
      'A-2, B-3, C-1, D-4',
      'A-4, B-3, C-2, D-1'
    ],
    correct: 1,
    explanation: '-CHO is an aldehyde group (A-3), -CONH2 is an acid amide group (B-1), -OH is an alcohol hydroxyl group (C-4), and -COOH is a carboxylic acid group (D-2). Correct combination is A-3, B-1, C-4, D-2.'
  },
  {
    id: 'u13-mcq-3',
    sourceId: 'Textbook Page 604, MCQ 3',
    question: 'Which of the following chemical species is an electrophile?',
    choices: [
      'CH3-CH2⁻',
      'NH3',
      '-OR',
      'NO2⁺'
    ],
    correct: 3,
    explanation: 'NO2+ (nitronium ion) carries a positive charge and is electron-deficient, acting as an electrophile (Lewis acid). In contrast, CH3-CH2- and -OR are negatively charged nucleophiles, and NH3 has an unshared lone pair acting as a neutral nucleophile.'
  },
  {
    id: 'u13-mcq-4',
    sourceId: 'Textbook Page 604, MCQ 4',
    question: 'What is the length of the longest continuous carbon chain in the compound CH3-CH(CH3)-CH2-C(CH3)3?',
    choices: ['4', '5', '6', '7'],
    correct: 1,
    explanation: 'Expanding the structure gives CH3-CH(CH3)-CH2-C(CH3)2-CH3. The longest continuous chain of carbon atoms contains 5 carbons (pentane derivative: 2,2,4-trimethylpentane).'
  },
  {
    id: 'u13-mcq-5',
    sourceId: 'Textbook Page 604, MCQ 5',
    question: 'What is the systematic IUPAC name of HO-CH(COOH)-CH(OH)-COOH?',
    choices: [
      '1,2-dihydroxybutanoic acid',
      '1,2-dihydroxybutan-dioic acid',
      '2,4-dihydroxybutan-di-oic acid',
      '2,3-dihydroxybutanedioic acid'
    ],
    correct: 3,
    explanation: 'The continuous 4-carbon chain has carboxylic acid groups at carbons 1 and 4 (-dioic acid) and hydroxyl groups at carbons 2 and 3. The systematic IUPAC name is 2,3-dihydroxybutanedioic acid (commonly known as tartaric acid).'
  },
  {
    id: 'u13-mcq-6',
    sourceId: 'Textbook Page 604, MCQ 6',
    question: 'If Na⁺ and CNS⁻ (thiocyanate) are present in the sodium fusion extract, which foreign elements does the organic compound contain?',
    choices: [
      'Sodium only',
      'Sulphur only',
      'Nitrogen and sulphur only',
      'Nitrogen only'
    ],
    correct: 2,
    explanation: 'When both Nitrogen and Sulphur are present together in an organic compound, sodium fusion combines them with carbon to produce sodium thiocyanate (NaSCN <-> Na+ + CNS-). Hence, it confirms the simultaneous presence of Nitrogen and Sulphur.'
  },
  {
    id: 'u13-mcq-7',
    sourceId: 'Textbook Page 604, MCQ 7',
    question: 'Which formula is used to calculate the total number of constitutional chain isomers for alkanes containing n carbons (where n = 4 to 7)?',
    choices: [
      '2^(n-3) + 1',
      '2^(n-4) + 1',
      '2^(n-3) - 1',
      '2^(n-4) - 1'
    ],
    correct: 1,
    explanation: 'For alkanes with n = 4 to 7 carbon atoms, the total number of constitutional isomers is given by the empirical formula 2^(n-4) + 1. For butane (n=4): 2^0 + 1 = 2; for pentane (n=5): 2^1 + 1 = 3; for hexane (n=6): 2^2 + 1 = 5; for heptane (n=7): 2^3 + 1 = 9.'
  },
  {
    id: 'u13-mcq-8',
    sourceId: 'Textbook Page 604, MCQ 8',
    question: 'What is the primary fundamental objective accomplished during Lassaigne\'s sodium fusion test?',
    choices: [
      'Oxidation of the organic compound',
      'Reduction of the organic compound',
      'Rearrangement of foreign elements within the compound',
      'Conversion of covalently bonded elements into water-soluble ionic compounds'
    ],
    correct: 3,
    explanation: 'Hetero-elements (N, S, Halogens) in organic compounds are covalently bonded and do not give ionic reactions. Sodium fusion breaks these covalent bonds, converting them into water-soluble ionic salts (NaCN, Na2S, NaX) that readily precipitate with inorganic reagents.'
  },
  {
    id: 'u13-mcq-9',
    sourceId: 'Textbook Page 604, MCQ 9',
    question: 'An organic compound contains both Nitrogen and Sulphur. What product is formed when its sodium extract is treated with FeCl3 and HCl?',
    choices: [
      'FeSO4',
      'FeCl2',
      'FeCNS',
      'Fe(CNS)3 (Ferric thiocyanate)'
    ],
    correct: 3,
    explanation: 'When N and S are both present, the extract contains NaSCN. Reaction with ferric chloride yields ferric thiocyanate, Fe(CNS)3, which imparts a characteristic deep blood-red coloration: 3NaSCN + FeCl3 -> Fe(CNS)3 + 3NaCl.'
  },
  {
    id: 'u13-mcq-10',
    sourceId: 'Textbook Page 605, MCQ 10',
    question: 'Analyze the compound pairs: (CH3-O-C2H5 & C3H7OH), (CH3CH2CHO & CH3COCH3), (CH3COOCH3 & CH3CH2COOH), (CH3CH2CN & CH3CH2NC). Which statement is true?',
    choices: [
      'All the pairs have different molecular formulas',
      'All the pairs are functional isomers',
      'All the pairs are metamers',
      'All the pairs are position isomers'
    ],
    correct: 1,
    explanation: 'In every given pair, both compounds share the identical molecular formula but possess entirely different functional groups (ether/alcohol, aldehyde/ketone, ester/carboxylic acid, cyanide/isocyanide). Hence, all pairs are functional isomers.'
  },
  {
    id: 'u13-mcq-11',
    sourceId: 'Textbook Page 605, MCQ 11',
    question: 'In the structure CH3-C*(H)(C2H5)-Z, which of the following groups when substituted at \'Z\' will make the molecule chiral and non-superimposable on its mirror image?',
    choices: [
      '-H',
      '-CH2CH3',
      '-CH3',
      '-Br'
    ],
    correct: 3,
    explanation: 'A carbon atom is chiral only when bonded to four entirely different groups. The central carbon already holds -H, -CH3, and -C2H5. Substituting -H, -CH3, or -C2H5 would create two identical groups. Substituting -Br makes all four groups distinct (-H, -CH3, -C2H5, -Br), creating a chiral center.'
  },
  {
    id: 'u13-mcq-12',
    sourceId: 'Textbook Page 605, MCQ 12',
    question: 'An organic compound has empirical formula CH2O and molecular weight 90. What is its molecular formula?',
    choices: [
      'C3H6O3',
      'C4H8O4',
      'C5H10O5',
      'C6H12O6'
    ],
    correct: 0,
    explanation: 'Empirical formula mass of CH2O = 12 + 2(1) + 16 = 30. The molecular multiplier n = (Molecular Weight) / (Empirical Formula Mass) = 90 / 30 = 3. Therefore, Molecular Formula = (CH2O)3 = C3H6O3.'
  },
  {
    id: 'u13-mcq-13',
    sourceId: 'Textbook Page 605, MCQ 13',
    question: 'Compare compound A (Cl-CH2-CH2-COOH) and compound B (CH3-CH2-CH2-COOH). Which statement correctly describes their acid strength?',
    choices: [
      'Compound A is a stronger acid than compound B due to negative inductive (-I) effect',
      'Compound B is a stronger acid than compound A due to negative inductive (-I) effect',
      'Compound A is a stronger acid than compound B due to positive inductive (+I) effect',
      'Compound B is a stronger acid than compound A due to positive inductive (+I) effect'
    ],
    correct: 0,
    explanation: 'Chlorine is electronegative and exerts an electron-withdrawing negative inductive (-I) effect, which disperses the negative charge of the carboxylate anion and stabilizes it. Thus, 3-chloropropanoic acid (Compound A) is a stronger acid than butanoic acid (Compound B).'
  },
  {
    id: 'u13-mcq-14',
    sourceId: 'Textbook Page 605, MCQ 14',
    question: 'Which of the following chemical species functions as a nucleophile?',
    choices: [
      'AlCl3',
      'BF3',
      'CN⁻',
      'H3O⁺'
    ],
    correct: 2,
    explanation: 'CN- (cyanide ion) carries a negative charge and an unshared lone pair of electrons, making it an electron-rich nucleophile (Lewis base). In contrast, AlCl3 and BF3 are electron-deficient Lewis acids (electrophiles), and H3O+ is a cation.'
  },
  {
    id: 'u13-mcq-15',
    sourceId: 'Textbook Page 606, MCQ 15',
    question: 'Which of the following is the general molecular formula corresponding to propane (C3H8)?',
    choices: [
      'CnH2n-2',
      'CnH2n',
      'CnH2n-1',
      'CnH2n+2'
    ],
    correct: 3,
    explanation: 'Propane (C3H8) is an alkane. For n = 3, 2n + 2 = 2(3) + 2 = 8. Hence it follows the general molecular formula CnH2n+2.'
  }
];
export type ChemistryUnit13Bank = typeof CHEMISTRY_UNIT13_MCQS;
