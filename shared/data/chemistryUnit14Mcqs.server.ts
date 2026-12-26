import type { ChemistryUnit14Mcq } from './chemistryUnit14Learning';

export const CHEMISTRY_UNIT14_MCQS: ChemistryUnit14Mcq[] = [
  {
    id: 'u14-mcq-1',
    sourceId: 'Textbook Page 638, MCQ 1',
    question: 'Which type of hybridization does saturated hydrocarbon form?',
    choices: ['$s^3p$', '$sp$', '$sp^2$', '$sp^3$'],
    correct: 3,
    explanation: 'Saturated hydrocarbons (alkanes) possess four single sigma bonds per carbon atom directed toward the corners of a regular tetrahedron with 109.5° bond angles, corresponding to sp³ hybridization.'
  },
  {
    id: 'u14-mcq-2',
    sourceId: 'Textbook Page 638, MCQ 2',
    question: 'Which of the following is correct on the basis of the textbook bar diagram showing the masses of three consecutive unbranched alkanes (A = 16, B = 30, C = 44)?',
    choices: [
      'A is ethane, B is propane and C is butane.',
      'A is methane, B is propane and C is butane.',
      'A is methane, B is ethane and C is propane.',
      'A is propane, B is butane and C is pentane.'
    ],
    correct: 2,
    explanation: 'Molar mass of methane (CH₄) = 16 (Bar A). Molar mass of ethane (C₂H₆) = 30 (Bar B). Molar mass of propane (C₃H₈) = 44 (Bar C). Each consecutive member differs by 14 mass units (one -CH₂- group).'
  },
  {
    id: 'u14-mcq-3',
    sourceId: 'Textbook Page 638, MCQ 3',
    question: 'Which of the following is the general formula of an alkane?',
    choices: ['CnH2n+2', 'CnH2n-2', 'CnH2n', 'CnH2n+1'],
    correct: 0,
    explanation: 'Alkanes are open-chain saturated hydrocarbons with general molecular formula CnH2n+2. (CnH2n represents alkenes, CnH2n-2 represents alkynes, and CnH2n+1 represents alkyl radicals).'
  },
  {
    id: 'u14-mcq-4',
    sourceId: 'Textbook Page 638, MCQ 4',
    question: 'What is B in the following chemical equation: CH₃COONa + B --(heat)--> CH₄ + Na₂CO₃?',
    choices: ['Sodium hydroxide', 'Calcium hydroxide', 'Soda-lime', 'Soda-lime + heat'],
    correct: 3,
    explanation: 'The decarboxylation of sodium ethanoate requires heating with soda-lime (a dry solid mixture of NaOH and CaO in 3:1 ratio). Hence reagent B must supply soda-lime and heat.'
  },
  {
    id: 'u14-mcq-5',
    sourceId: 'Textbook Page 638, MCQ 5',
    question: 'Which of the following chemical equations is a perfect example of Wurtz\'s reaction?',
    choices: [
      'CH₃Cl + 2Na + Cl-CH₃ --(heat)--> CH₃-CH₃ + 2NaCl',
      'CH₃Cl + Na + Cl-CH₃ --(heat)--> CH₃-CH₃ + NaCl',
      'CH₃Cl + 2Na + Cl-CH₃ --(heat/dry ether)--> CH₃-CH₂-CH₃ + 2NaCl',
      '2CH₃Cl + 2Na --(heat/dry ether)--> CH₃-CH₃ + 2NaCl'
    ],
    correct: 3,
    explanation: 'Wurtz reaction involves heating two moles of an alkyl halide with two moles of metallic sodium in dry ether as solvent, producing a symmetrical alkane containing double the carbon count: 2CH₃Cl + 2Na --(heat/dry ether)--> CH₃-CH₃ + 2NaCl.'
  },
  {
    id: 'u14-mcq-6',
    sourceId: 'Textbook Page 638, MCQ 6',
    question: 'What type of hybridization is formed in alkene (at the double-bonded carbon)?',
    choices: ['sp³d', 'sp³', 'sp²', 'sp'],
    correct: 2,
    explanation: 'In alkenes, doubly bonded carbon atoms form three sigma bonds using sp² hybrid orbitals in a trigonal planar geometry (120° angles) and one lateral pi bond using unhybridized 2p orbitals.'
  },
  {
    id: 'u14-mcq-7',
    sourceId: 'Textbook Page 639, MCQ 7',
    question: 'What would be the product Y in the following sequence: CH₃CH₂Cl + alc. KOH --> Y + KCl + H₂O?',
    choices: ['Ethanol', 'Ethanal', '2-chloro ethane', 'Ethene'],
    correct: 3,
    explanation: 'Heating chloroethane with alcoholic potassium hydroxide causes dehydrohalogenation (beta-elimination), removing HCl to yield ethene (CH₂=CH₂).'
  },
  {
    id: 'u14-mcq-8',
    sourceId: 'Textbook Page 639, MCQ 8',
    question: 'Choose the correct option showing the proper matching between the two columns:\nColumn I: A. Markovnikov\'s rule, B. Wurtz\'s reaction, C. Ozonolysis, D. Baeyer\'s test\nColumn II: 1. KMnO₄/KOH, 2. Ethanal and methanal, 3. Butane, 4. 2-chloropropane',
    choices: [
      'A-1, B-2, C-3, D-4',
      'A-4, B-3, C-2, D-1',
      'A-3, B-1, C-4, D-2',
      'A-2, B-4, C-1, D-3'
    ],
    correct: 1,
    explanation: 'Markovnikov addition of HCl to propene yields 2-chloropropane (A-4); Wurtz reaction of chloroethane yields butane (B-3); Ozonolysis of propene yields ethanal and methanal (C-2); Baeyer\'s test uses cold alkaline KMnO₄/KOH (D-1). Hence: A-4, B-3, C-2, D-1.'
  },
  {
    id: 'u14-mcq-9',
    sourceId: 'Textbook Page 639, MCQ 9',
    question: 'Which of the following is correct related to the table:\n* P + Alc. KOH --> Ethene\n* But-2-ene + Q --> Ethanal\n* Sodium ethanoate + NaOH+CaO+heat --> R\n* Ethyne + S --> Ethanal',
    choices: [
      'P = chloroethane, Q = Zn/H₂O (after O₃), R = Methane, S = dil H₂SO₄+HgSO₄',
      'Q = chloroethane, R = Zn/H₂O, S = Methane, P = dil H₂SO₄+HgSO₄',
      'R = chloroethane, S = Zn/H₂O, P = Methane, Q = dil H₂SO₄+HgSO₄',
      'S = chloroethane, P = Zn/H₂O, Q = Methane, R = dil H₂SO₄+HgSO₄'
    ],
    correct: 0,
    explanation: 'P is chloroethane (CH₃CH₂Cl dehydrohalogenates to ethene); Q is ozonolysis reductive workup (O₃ followed by Zn/H₂O gives ethanal); R is methane (decarboxylation of sodium ethanoate); S is 1% HgSO₄ + dil. H₂SO₄ (hydration of ethyne to ethanal).'
  },
  {
    id: 'u14-mcq-10',
    sourceId: 'Textbook Page 639, MCQ 10',
    question: 'Which of the following is an alternative name (paraphrase) for alkane?',
    choices: ['Olefins', 'Ethylene', 'Acetylene', 'Paraffin'],
    correct: 3,
    explanation: 'Alkanes are known historically as paraffins (from Latin parum affinis = little affinity), describing their relative chemical inertness toward ordinary reagents.'
  }
];
export type ChemistryUnit14Bank = typeof CHEMISTRY_UNIT14_MCQS;
