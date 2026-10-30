export type ChemistryUnitContentStatus = 'complete' | 'practice' | 'coming-soon';

export interface Grade11ChemistryUnit {
  number: number;
  title: string;
  summary: string;
  area: 'general' | 'inorganic' | 'organic' | 'applied';
  status: ChemistryUnitContentStatus;
  route?: string;
  statusLabel: string;
  resourceDescription: string;
}

/** Titles and order transcribed from the supplied 2024 CDC Grade 11 textbook contents. */
export const GRADE11_CHEMISTRY_UNITS: Grade11ChemistryUnit[] = [
  { number: 1, title: 'Fundamentals of Chemistry', summary: 'Matter, atoms and molecules, relative masses, ions, formulae and percentage composition.', area: 'general', status: 'complete', route: '/subjects/g11-sci-chem/chapters/g11-chem-c01', statusLabel: 'Four learning modules', resourceDescription: 'Notes, worked numericals, textbook exercises and curriculum-based high-yield review.' },
  { number: 2, title: 'Stoichiometry', summary: 'Dalton’s theory, laws of chemical combination, mole concept and quantitative chemical calculations.', area: 'general', status: 'complete', route: '/subjects/g11-sci-chem/chapters/g11-chem-stoich-practice', statusLabel: 'Four learning modules', resourceDescription: 'Notes, worked numericals, textbook exercises and curriculum-based high-yield review.' },
  { number: 3, title: 'Atomic Structure', summary: 'Nuclear evidence, Bohr’s hydrogen model, matter waves, quantum numbers, orbitals and electron configurations.', area: 'general', status: 'complete', route: '/subjects/g11-sci-chem/chapters/g11-chem-c02', statusLabel: 'Four learning modules', resourceDescription: 'Notes, worked examples, textbook exercise solutions and interactive practice.' },
  { number: 4, title: 'Classification of Elements and Periodic Table', summary: 'Modern periodic law, groups, periods, blocks, element families and periodic trends.', area: 'general', status: 'complete', route: '/subjects/g11-sci-chem/chapters/g11-chem-c03', statusLabel: 'Four learning modules', resourceDescription: 'Notes, an interactive periodic table, worked examples, textbook exercises and curriculum-based review.' },
  { number: 5, title: 'Chemical Bonding and the Shape of Molecules', summary: 'Ionic and covalent bonds, Lewis structures, molecular geometry, bonding models and intermolecular forces.', area: 'general', status: 'complete', route: '/subjects/g11-sci-chem/chapters/g11-chem-c04', statusLabel: 'Four learning modules', resourceDescription: 'Notes, interactive molecular shapes, solved examples, source exercise solutions and curriculum review.' },
  { number: 6, title: 'Oxidation and Reduction', summary: 'Oxidation states, electron transfer, redox balancing, electrolysis and Faraday’s laws.', area: 'general', status: 'complete', route: '/subjects/g11-sci-chem/chapters/g11-chem-c05', statusLabel: 'Four learning modules', resourceDescription: 'Notes, worked electrolysis numericals, source exercises and revision questions.' },
  { number: 7, title: 'States of Matter', summary: 'Gas laws, liquid properties, liquid crystals, solids and crystal structure.', area: 'general', status: 'complete', route: '/subjects/g11-sci-chem/chapters/g11-chem-unit-7-gaseous-state', statusLabel: 'Four learning modules', resourceDescription: 'Notes, gas numericals, interactive exercises and revision questions across the three states of matter.' },
  { number: 8, title: 'Chemical Equilibrium', summary: 'Physical and chemical equilibrium, equilibrium constants, and Le Chatelier’s principle.', area: 'general', status: 'complete', route: '/subjects/g11-sci-chem/chapters/g11-chem-c06', statusLabel: 'Four learning modules', resourceDescription: 'Notes, source-based derivations, textbook exercises and curriculum-based review.' },
  { number: 9, title: 'Chemistry of Non-Metals', summary: 'Hydrogen, oxygen, ozone, nitrogen, halogens, carbon, phosphorus, sulphur, allotropes and analytical reactions.', area: 'inorganic', status: 'complete', route: '/subjects/g11-sci-chem/chapters/g11-chem-c07', statusLabel: 'Four learning modules', resourceDescription: 'Notes, worked numericals and derivations, textbook exercises, interactive MCQs, and laboratory activities.' },
  { number: 10, title: 'Chemistry of Metals', summary: 'Occurrence of metals, metallurgy, alkali metals, alkaline earth metals, extraction of sodium, important compounds, and solubility/stability trends.', area: 'inorganic', status: 'complete', route: '/subjects/g11-sci-chem/chapters/g11-chem-c08', statusLabel: 'Four learning modules', resourceDescription: 'Notes, solved examples and derivations, textbook exercises with interactive MCQs, laboratory activities, and important exam questions.' },
  { number: 11, title: 'Bio-inorganic Chemistry', summary: 'Macronutrients & micronutrients, biological roles of metal ions, sodium-potassium pump, sodium-glucose cotransporter, and heavy metal toxicity.', area: 'inorganic', status: 'complete', route: '/subjects/g11-sci-chem/chapters/g11-chem-c09', statusLabel: 'Four learning modules', resourceDescription: 'Notes, solved examples and derivations, textbook exercises with interactive MCQs, laboratory activities, and important exam questions.' },
  { number: 12, title: 'Basic Concept of Organic Chemistry', summary: 'Introduction, Vital Force Theory, carbon tetracovalency, catenation, classification, functional groups, formulae, cracking, reforming, octane and cetane numbers.', area: 'organic', status: 'complete', route: '/subjects/g11-sci-chem/chapters/g11-chem-c10', statusLabel: 'Four learning modules', resourceDescription: 'Notes, solved examples and derivations, textbook exercises with interactive MCQs, laboratory activities, and important exam questions.' },
  { number: 13, title: 'Fundamental Principle of Organic Chemistry', summary: 'IUPAC nomenclature, Lassaigne’s elemental detection, structural and stereoisomerism, bond fission, reaction intermediates, and electronic effects.', area: 'organic', status: 'complete', route: '/subjects/g11-sci-chem/chapters/g11-chem-c11', statusLabel: 'Four learning modules', resourceDescription: 'Notes, solved examples and derivations, textbook exercises with interactive MCQs, laboratory activities, and important exam questions.' },
  { number: 14, title: 'Hydrocarbons', summary: 'Aliphatic hydrocarbons: alkanes, alkenes and alkynes, preparation, chemical properties, Markownikoff rule, ozonolysis and unsaturation tests.', area: 'organic', status: 'complete', route: '/subjects/g11-sci-chem/chapters/g11-chem-c12', statusLabel: 'Four learning modules', resourceDescription: 'Notes, solved reactions and derivations, textbook exercises with interactive MCQs, laboratory activities, and important exam questions.' },
  { number: 15, title: 'Aromatic Hydrocarbons', summary: 'Benzene, aromaticity and characteristic reactions.', area: 'organic', status: 'coming-soon', statusLabel: 'Notes coming soon', resourceDescription: 'No lesson is registered yet.' },
  { number: 16, title: 'Fundamentals of Applied Chemistry', summary: 'Chemistry concepts applied to useful materials, processes and everyday contexts.', area: 'applied', status: 'coming-soon', statusLabel: 'Notes coming soon', resourceDescription: 'No lesson is registered yet.' },
  { number: 17, title: 'Modern Chemical Manufactures', summary: 'Selected industrial chemical processes and their applications.', area: 'applied', status: 'coming-soon', statusLabel: 'Notes coming soon', resourceDescription: 'No lesson is registered yet.' },
];

export const GRADE11_CHEMISTRY_AREAS = [
  { key: 'general', label: 'General & Physical Chemistry', range: 'Units 1–8' },
  { key: 'inorganic', label: 'Inorganic Chemistry', range: 'Units 9–11' },
  { key: 'organic', label: 'Organic Chemistry', range: 'Units 12–15' },
  { key: 'applied', label: 'Applied Chemistry', range: 'Units 16–17' },
] as const;
