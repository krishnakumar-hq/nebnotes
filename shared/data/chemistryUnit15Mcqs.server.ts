import type { ChemistryUnit15Mcq } from './chemistryUnit15Learning';

export const CHEMISTRY_UNIT15_MCQS: ChemistryUnit15Mcq[] = [
  {
    id: 'u15-mcq-1',
    sourceId: 'Textbook p. 659 MCQ 1',
    question: 'Which of the following compounds is non-benzenoid aromatic?',
    choices: ['Naphthalene', 'Anthracene', 'Tropylium cation', 'Phenanthrene'],
    correct: 2,
    explanation:
      'Naphthalene, anthracene, and phenanthrene all contain fused six-membered benzene rings and are benzenoid aromatic compounds. The tropylium cation (cycloheptatrienyl cation, $\\mathrm{C_7H_7^+}$) is a planar 7-membered conjugated ring with $6\\pi$ electrons ($n=1$) that obeys Hückel’s rule without containing a benzene ring, making it a classic non-benzenoid aromatic species.'
  },
  {
    id: 'u15-mcq-2',
    sourceId: 'Textbook p. 659 MCQ 2',
    question: 'What is the value of n in Hückel’s (4n+2)π rule for naphthalene (C₁₀H₈)?',
    choices: ['n = 1', 'n = 2', 'n = 3', 'n = 4'],
    correct: 1,
    explanation:
      'Naphthalene has 10 delocalized $\\pi$-electrons across its two fused rings. Setting $4n + 2 = 10 \\Rightarrow 4n = 8 \\Rightarrow n = 2$.'
  },
  {
    id: 'u15-mcq-3',
    sourceId: 'Textbook p. 659 MCQ 3',
    question: 'The carbon–carbon bond length in benzene is experimentally determined to be:',
    choices: ['1.54 Å', '1.34 Å', '1.39 Å', '1.20 Å'],
    correct: 2,
    explanation:
      'Due to resonance delocalization, all six C–C bonds in benzene are identical at $1.39\\ \\text{\\AA}\\ (139\\ \\text{pm})$, intermediate between a pure single C–C bond ($1.54\\ \\text{\\AA}$) and a pure double C=C bond ($1.34\\ \\text{\\AA}$).'
  },
  {
    id: 'u15-mcq-4',
    sourceId: 'Textbook p. 659 MCQ 4',
    question: 'When phenol is heated and distilled with zinc dust, the product formed is:',
    choices: ['Benzaldehyde', 'Benzoic acid', 'Benzene', 'Toluene'],
    correct: 2,
    explanation:
      'Zinc dust reduces phenol by stripping the oxygen atom: $\\mathrm{C_6H_5OH + Zn \\xrightarrow{\\Delta} C_6H_6 + ZnO}$.'
  },
  {
    id: 'u15-mcq-5',
    sourceId: 'Textbook p. 659 MCQ 5',
    question: 'In the nitration of benzene with concentrated HNO₃ and H₂SO₄, the attacking electrophile is:',
    choices: ['NO₂⁻ (nitrite ion)', 'NO₂⁺ (nitronium ion)', 'NO⁺ (nitrosonium ion)', 'HNO₃ molecule'],
    correct: 1,
    explanation:
      'Concentrated $\\mathrm{H_2SO_4}$ protonates $\\mathrm{HNO_3}$, generating water and the linear, electron-deficient nitronium ion ($\\mathrm{NO_2^+}$), which attacks the benzene ring.'
  },
  {
    id: 'u15-mcq-6',
    sourceId: 'Textbook p. 660 MCQ 6',
    question: 'Which of the following functional groups is deactivating but ortho- and para-directing towards electrophilic aromatic substitution?',
    choices: ['-OH', '-NO₂', '-CH₃', '-Cl'],
    correct: 3,
    explanation:
      'Halogens (such as $-\\mathrm{Cl}$) have an electron-withdrawing inductive effect ($-I$) stronger than their resonance-donating effect ($+M$), making the ring less reactive (deactivating). However, resonance stabilization of the intermediate arenium ion operates selectively at the ortho and para positions, so halogens direct substitution to ortho and para positions.'
  },
  {
    id: 'u15-mcq-7',
    sourceId: 'Textbook p. 660 MCQ 7',
    question: 'When benzene is treated with chlorine in the presence of ultraviolet light (sunlight) without a catalyst, the product is:',
    choices: ['Chlorobenzene', 'Hexachlorobenzene', 'Benzene hexachloride (BHC / Lindane)', '1,4-dichlorobenzene'],
    correct: 2,
    explanation:
      'In UV light without a Lewis acid, chlorine undergoes homolytic fission to generate chlorine free radicals that undergo addition across the three double bonds: $\\mathrm{C_6H_6 + 3\\,Cl_2 \\xrightarrow{h\\nu} C_6H_6Cl_6}$ (benzene hexachloride, BHC or Lindane).'
  },
  {
    id: 'u15-mcq-8',
    sourceId: 'Textbook p. 660 MCQ 8',
    question: 'What is the resonance stabilization energy of benzene?',
    choices: ['36 kJ/mol', '150.6 kJ/mol', '207.9 kJ/mol', '358.5 kJ/mol'],
    correct: 1,
    explanation:
      'The resonance energy of benzene is $150.6\\ \\text{kJ/mol}$ ($36.0\\ \\text{kcal/mol}$), calculated from the difference between the theoretical heat of hydrogenation of hypothetical 1,3,5-cyclohexatriene ($-358.5\\ \\text{kJ/mol}$) and actual benzene ($-207.9\\ \\text{kJ/mol}$).'
  },
  {
    id: 'u15-mcq-9',
    sourceId: 'Textbook p. 660 MCQ 9',
    question: 'Which of the following compounds gives benzoic acid upon vigorous refluxing with alkaline KMnO₄ followed by acidification?',
    choices: ['Toluene', 'Ethylbenzene', 'Isopropylbenzene', 'All of the above'],
    correct: 3,
    explanation:
      'Any alkylbenzene possessing at least one benzylic hydrogen atom (toluene has 3, ethylbenzene has 2, isopropylbenzene has 1) undergoes oxidative degradation of the side chain to yield benzoic acid. Therefore, all of the above give benzoic acid.'
  },
  {
    id: 'u15-mcq-10',
    sourceId: 'Textbook p. 660 MCQ 10',
    question: 'The product of the catalytic oxidation of benzene with air over V₂O₅ at 450–500 °C is:',
    choices: ['Benzoic acid', 'Phthalic anhydride', 'Maleic anhydride', 'Phenol'],
    correct: 2,
    explanation:
      'At $450-500^\\circ\\text{C}$ over $\\mathrm{V_2O_5}$, benzene undergoes oxidative ring cleavage and loss of two carbon atoms as $\\mathrm{CO_2}$ to yield maleic anhydride ($\\mathrm{C_4H_2O_3}$).'
  }
];
export type ChemistryUnit15Bank = typeof CHEMISTRY_UNIT15_MCQS;
