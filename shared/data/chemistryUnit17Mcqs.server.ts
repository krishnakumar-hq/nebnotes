import type { ChemistryUnit17Mcq } from './chemistryUnit17Learning';

export const CHEMISTRY_UNIT17_MCQS: ChemistryUnit17Mcq[] = [
  {
    id: 'u17-mcq-1',
    sourceId: 'chem-u17-mcq-1',
    question:
      'What is the catalyst used in Haber’s process?',
    choices: [
      'Cobalt (Co)',
      'Iron (Fe)',
      'Iron (Fe) with promoter',
      'Cobalt (Co) with promoter'
    ],
    correct: 2,
    explanation:
      'Haber’s process employs finely divided iron (Fe) as catalyst along with promoters like alumina (Al2O3) or potassium oxide (K2O) to enhance catalytic activity and thermal stability.'
  },
  {
    id: 'u17-mcq-2',
    sourceId: 'chem-u17-mcq-2',
    question:
      'Which of the following is correct about the Haber process diagram given below (showing gas inlet X, condenser Y, and collected liquid Z)?',
    choices: [
      'X-NH3, Y- catalyst chamber, Z-Catalyst chamber',
      'Y-NH3, Z- catalyst chamber, X-Catalyst chamber',
      'Z-NH3, Y- catalyst chamber, X-Nitrogen',
      'Z-NH3, Y- condenser, X-nitrogen'
    ],
    correct: 3,
    explanation:
      'In the Haber process flowsheet diagram: X represents nitrogen gas entering with hydrogen into the compressor; Y represents the cooling condenser; and Z represents the condensed liquid ammonia collected in the receiver.',
    imageHint: 'X is Nitrogen feed, Y is Condenser chamber, Z is liquid Ammonia receiver.'
  },
  {
    id: 'u17-mcq-3',
    sourceId: 'chem-u17-mcq-3',
    question:
      'By Ostwald’s process nitric acid is prepared by which of the following methods?',
    choices: [
      'By catalytic reduction of ammonia',
      'By catalytic oxidation of ammonia',
      'By liquefaction of ammonia',
      'By condensation of ammonia'
    ],
    correct: 1,
    explanation:
      'Ostwald’s process prepares nitric acid by the high-temperature catalytic oxidation of ammonia gas with atmospheric air over a Pt-Rh gauze catalyst: 4NH3 + 5O2 -> 4NO + 6H2O.'
  },
  {
    id: 'u17-mcq-4',
    sourceId: 'chem-u17-mcq-4',
    question:
      'Which of the following is the suitable criteria to manufacture high yielding of ammonia by Haber’s process?',
    choices: [
      'High temperature and high pressure',
      'High temperature and low pressure',
      'Low temperature and high pressure',
      'Low temperature and low pressure'
    ],
    correct: 2,
    explanation:
      'According to Le Chatelier’s principle, because the synthesis is exothermic and proceeds with a reduction in volume (4 vol -> 2 vol), low temperature and high pressure thermodynamically favor maximum equilibrium yield.'
  },
  {
    id: 'u17-mcq-5',
    sourceId: 'chem-u17-mcq-5',
    question:
      'What are the required conditions for high yielding of sulphuric acid in the Contact Process?',
    choices: [
      'Purity of oleum, catalyst V2O5, high temperature, low pressure',
      'Purity of gases, catalyst V2O5, high temperature, low pressure',
      'Purity of gases, catalyst Fe, low temperature, high pressure',
      'Purity of SO2 and O2, catalyst V2O5, low temperature, high pressure'
    ],
    correct: 3,
    explanation:
      'Maximum conversion of SO2 to SO3 requires high gas purity (free of catalyst poisons like As2O3), V2O5 catalyst, low/optimum temperature (450 °C), and excess oxygen/elevated pressure.'
  },
  {
    id: 'u17-mcq-6',
    sourceId: 'chem-u17-mcq-6',
    question:
      'Which reaction occurs in the contact chamber of the contact process?',
    choices: [
      'S + O2 --(Heat)--> SO2',
      '2SO2 + O2 --(V2O5 + Heat)--> 2SO3',
      'H2S2O7 + H2O ----> 2H2SO4',
      'SO3 + H2SO4 ----> H2S2O7'
    ],
    correct: 1,
    explanation:
      'The contact chamber specifically carries out the catalytic oxidation of sulphur dioxide to sulphur trioxide over vanadium pentoxide: 2SO2 + O2 <==[V2O5]==> 2SO3.'
  },
  {
    id: 'u17-mcq-7',
    sourceId: 'chem-u17-mcq-7',
    question:
      'Which of the following is the molecular formula of oleum (pyrosulphuric acid)?',
    choices: [
      'H2SO7',
      'HS2O7',
      'H2S2O7',
      'H2S3O7'
    ],
    correct: 2,
    explanation:
      'Oleum is formed by dissolving sulphur trioxide in 98% concentrated sulphuric acid: SO3 + H2SO4 -> H2S2O7.'
  },
  {
    id: 'u17-mcq-8',
    sourceId: 'chem-u17-mcq-8',
    question:
      'In which vessel does the following reaction occur during the Solvay process? NH3 + CO2 + H2O -> NH4HCO3; NH4HCO3 + NaCl -> NaHCO3 + NH4Cl',
    choices: [
      'Ammonia absorber tower',
      'Lime kiln',
      'Ammonia recovery chamber',
      'Carbonation tower'
    ],
    correct: 3,
    explanation:
      'These precipitation reactions occur inside the Solvay Carbonation Tower where ascending CO2 reacts with descending ammoniated brine to precipitate sodium bicarbonate.'
  },
  {
    id: 'u17-mcq-9',
    sourceId: 'chem-u17-mcq-9',
    question:
      'Which of the following by-products are reused/recycled in the Solvay ammonia process?',
    choices: [
      'Sodium chloride and carbon dioxide',
      'Sodium chloride and calcium chloride',
      'Carbon dioxide and ammonia',
      'Calcium oxide and ammonium chloride'
    ],
    correct: 2,
    explanation:
      'Both Carbon Dioxide (from calcining NaHCO3 and limestone) and Ammonia (regenerated from NH4Cl in the recovery tower) are recycled back into the process.'
  },
  {
    id: 'u17-mcq-10',
    sourceId: 'chem-u17-mcq-10',
    question:
      'Which of the following is the modern industrial method for the manufacture of sulphuric acid?',
    choices: [
      'Haber’s process',
      'Ostwald’s process',
      'Nelson’s process',
      'Contact process'
    ],
    correct: 3,
    explanation:
      'The modern global industrial manufacturing method for sulphuric acid is the Contact Process using a V2O5 catalyst.'
  },
  {
    id: 'u17-mcq-11',
    sourceId: 'chem-u17-mcq-11',
    question:
      'What would be the products when ammonium chloride is treated with slaked lime in the Solvay ammonia recovery tower?',
    choices: [
      'Calcium chloride, ammonia and water is obtained',
      'Potassium chloride, ammonia and water is obtained',
      'Calcium carbonate, ammonia and water is obtained',
      'Potassium carbonate, ammonia and water is obtained'
    ],
    correct: 0,
    explanation:
      'The reaction is: 2NH4Cl + Ca(OH)2 -> CaCl2 + 2NH3 + 2H2O, yielding calcium chloride, ammonia, and water.'
  },
  {
    id: 'u17-mcq-12',
    sourceId: 'chem-u17-mcq-12',
    question:
      'Plants are being wilted and leaves are turning yellow due to which farmers are sad. What could be your best suggestion to minimize this issue of the farmer?',
    choices: [
      'To use fertilizers in the farm',
      'To use nitrogenous fertilizer in the farm',
      'To use phosphatic fertilizer in the farm',
      'To use green fertilizer in the farm'
    ],
    correct: 1,
    explanation:
      'Yellowing of leaves (chlorosis) and stunted vegetative growth indicate nitrogen deficiency because nitrogen is the essential constituent of chlorophyll and amino acids. Applying nitrogenous fertilizer (such as urea) rectifies chlorosis.'
  },
  {
    id: 'u17-mcq-13',
    sourceId: 'chem-u17-mcq-13',
    question:
      'For what industrial purpose is ammonium carbamate (NH2COONH4) primarily synthesized?',
    choices: [
      'For manufacture of sodium carbonate',
      'For the manufacture of nitric acid',
      'For the manufacture of urea',
      'For the manufacture of sulphuric acid'
    ],
    correct: 2,
    explanation:
      'Ammonium carbamate is the critical reaction intermediate in the industrial manufacture of urea, formed by reacting ammonia and carbon dioxide under high pressure: 2NH3 + CO2 -> NH2COONH4 -> NH2CONH2 + H2O.'
  },
  {
    id: 'u17-mcq-14',
    sourceId: 'chem-u17-mcq-14',
    question:
      'A urea manufacturing company has the labelling "46.67%" on the sack. What is the meaning of this labelling?',
    choices: [
      'It consists of 46.67% hydrogen',
      'It consists of 46.67% carbon',
      'It consists of 46.67% oxygen',
      'It consists of 46.67% nitrogen'
    ],
    correct: 3,
    explanation:
      'The "46.67%" label indicates that the fertilizer contains 46.67% total elemental nitrogen by mass, which is derived from the chemical formula NH2CONH2 (28.02 / 60.06 * 100% = 46.67%).'
  }
];
export type ChemistryUnit17Bank = typeof CHEMISTRY_UNIT17_MCQS;
