export type ChemistryUnit1Module = 'notes' | 'numericals' | 'exercises' | 'important';

export interface ChemistryUnit1NoteSection {
  id: string;
  title: string;
  body: string;
}

export interface ChemistryUnit1WorkedExample {
  title: string;
  question: string;
  given: string[];
  formula: string;
  working: string[];
  answer: string;
  check: string;
}

export interface ChemistryUnit1Mcq {
  number: number;
  question: string;
  choices: string[];
  acceptedAnswers: number[];
  explanation: string;
}

export interface ChemistryUnit1Question {
  number: number;
  question: string;
  answer: string;
  highYield?: boolean;
}

export const CHEMISTRY_UNIT1_NOTES: ChemistryUnit1NoteSection[] = [
  {
    id: 'chemistry-and-scope',
    title: '1. Chemistry and its scope',
    body: `Chemistry is the study of the composition, structure and properties of matter and the changes matter undergoes. **Matter** has mass and occupies space. A chemical change forms substances with a different composition; burning carbon in oxygen forms carbon dioxide: $\\mathrm{C + O_2 \\rightarrow CO_2}$.

Chemistry is called a **central science** because it connects the particles and transformations of materials to biology, medicine, physics, geology, agriculture and environmental science. It supports the development and testing of medicines, fertilizers, fuels, building materials and electronics, and it helps identify and control pollutants.

| Branch | Main focus | Example |
|---|---|---|
| Organic chemistry | Structures and reactions of carbon compounds | Fuels, polymers, medicines |
| Inorganic chemistry | Elements and their compounds, especially minerals, metals and salts | Metals and mineral salts |
| Physical chemistry | Energy, rates and physical principles in chemical systems | Reaction energy and rates |
| Analytical chemistry | Identifying substances and measuring their amounts | Measuring arsenic in water |
| Biochemistry | Chemical substances and processes in living things | Enzymes and DNA |
| Environmental chemistry | Chemical processes in air, water and soil | Monitoring pollutants |
| Nuclear chemistry | Changes in atomic nuclei and radioactivity | Radioisotopes in diagnosis |`,
  },
  {
    id: 'atoms-molecules-elements-compounds',
    title: '2. Atoms, molecules, elements and compounds',
    body: `An **atom** is the smallest unit of an element that retains its chemical identity. An atom is neutral when it has equal numbers of protons and electrons, but atoms can gain or lose electrons to form ions.

A **molecule** is a discrete, electrically neutral group of two or more bonded atoms. $\\mathrm{H_2}$ is a molecule of one element; $\\mathrm{H_2O}$ is a molecule containing two elements. The number of atoms in one molecule is its **atomicity**: $\\mathrm{O_2}$ is diatomic and $\\mathrm{NH_3}$ is tetra-atomic.

An **element** is a pure substance made of one kind of atom. A **compound** is a pure substance whose different elements are chemically combined in a fixed ratio. A compound's properties differ from those of its constituent elements. A **mixture** contains substances physically combined in variable proportions.

| Species | What it represents | Example |
|---|---|---|
| Atom | One neutral or ionizable elemental particle | $\\mathrm{Na}$, He |
| Molecule | A discrete neutral bonded particle | $\\mathrm{H_2}$, $\\mathrm{H_2O}$ |
| Ion | A charged atom or group of atoms | $\\mathrm{Na^+}$, $\\mathrm{SO_4^{2-}}$ |
| Formula unit | Simplest neutral ion ratio in an ionic solid | $\\mathrm{NaCl}$ |

Ionic solids such as sodium chloride form extended lattices, not separate $\\mathrm{NaCl}$ molecules. Use **formula unit** and **relative formula mass** for them. Dalton's early atomic theory introduced atoms and whole-number combining ratios; modern evidence shows atoms contain subatomic particles and elements can have isotopes.`,
  },
  {
    id: 'relative-masses-and-u',
    title: '3. Relative masses and the atomic mass unit',
    body: `Individual atoms and molecules are too small to weigh conveniently in grams, so chemists compare their masses with a reference. One unified atomic mass unit is defined as one-twelfth of the mass of a neutral carbon-12 atom in its ground state:

$$1\\,\\mathrm{u}=\\frac{1}{12}m(^{12}\\mathrm C)\\approx1.66054\\times10^{-27}\\,\\mathrm{kg}$$

The older symbol **amu** is common in school materials; **u** is the modern symbol. The carbon-12 reference atom has a mass of exactly $12\\,\\mathrm u$ by definition.

| Quantity | Meaning | Unit |
|---|---|---|
| Atomic mass | Mass of one specified atom | Often $\\mathrm u$ |
| Relative atomic mass, $A_r$ | Abundance-weighted mean atom mass divided by $m(^{12}\\mathrm C)/12$ | None; dimensionless |
| Relative molecular mass, $M_r$ | Mass of a molecule relative to $m(^{12}\\mathrm C)/12$ | None; dimensionless |
| Relative formula mass | Relative mass of the atoms represented by an ionic formula unit | None; dimensionless |
| Molar mass, $M$ | Mass per mole of specified entities | For example, $\\mathrm{g\\,mol^{-1}}$ |

For a formula, add the relative atomic masses of all its atoms: $M_r(\\mathrm{H_2O})=2(1)+16=18$. Relative masses are ratios without units. Molar mass is a different quantity with units; water has an approximate molar mass of $18\\,\\mathrm{g\\,mol^{-1}}$ using school values. Natural elements can have fractional $A_r$ values because the value is a weighted average over isotopes; no individual isotope has that average mass.`,
  },
  {
    id: 'ions-valency-formula-writing',
    title: '4. Ions, radicals, valency and formula writing',
    body: `An **ion** is an atom or group of atoms with a net electric charge. Loss of electrons forms a positive **cation**; gain forms a negative **anion**. A charged group such as $\\mathrm{NO_3^-}$ is a **polyatomic ion**. Older school texts sometimes call an ion or polyatomic ion a **radical**. In modern terminology, a *free radical* is a species with an unpaired electron, so these terms are not interchangeable.

**Valency** means combining capacity. For simple ionic formula-writing exercises it is often represented by the magnitude of an ion's charge. Write subscripts so the total positive and negative charges cancel, use the smallest whole-number ratio, and put parentheses around a polyatomic ion when more than one is needed.

| Ions | Charge balance | Formula |
|---|---:|---|
| $\\mathrm{Na^+}$ and $\\mathrm{Cl^-}$ | $+1-1=0$ | $\\mathrm{NaCl}$ |
| $\\mathrm{Ca^{2+}}$ and $\\mathrm{Cl^-}$ | $+2+2(-1)=0$ | $\\mathrm{CaCl_2}$ |
| $\\mathrm{Al^{3+}}$ and $\\mathrm{O^{2-}}$ | $2(+3)+3(-2)=0$ | $\\mathrm{Al_2O_3}$ |
| $\\mathrm{Ca^{2+}}$ and $\\mathrm{NO_3^-}$ | $+2+2(-1)=0$ | $\\mathrm{Ca(NO_3)_2}$ |

Common ions in this unit include:

| Cation | Name | Anion | Name |
|---|---|---|---|
| $\\mathrm{Na^+}$ | Sodium | $\\mathrm{Cl^-}$ | Chloride |
| $\\mathrm{K^+}$ | Potassium | $\\mathrm{F^-}$ | Fluoride |
| $\\mathrm{NH_4^+}$ | Ammonium | $\\mathrm{NO_3^-}$ | Nitrate |
| $\\mathrm{Ca^{2+}}$ | Calcium | $\\mathrm{NO_2^-}$ | Nitrite |
| $\\mathrm{Zn^{2+}}$ | Zinc | $\\mathrm{OH^-}$ | Hydroxide |
| $\\mathrm{Fe^{2+}}$, $\\mathrm{Fe^{3+}}$ | Iron(II), iron(III) | $\\mathrm{HCO_3^-}$ | Hydrogen carbonate |
| $\\mathrm{Cu^+}$, $\\mathrm{Cu^{2+}}$ | Copper(I), copper(II) | $\\mathrm{CO_3^{2-}}$ | Carbonate |
| $\\mathrm{Al^{3+}}$ | Aluminium | $\\mathrm{SO_4^{2-}}$ | Sulfate |
| $\\mathrm{H^+}$ | Hydrogen | $\\mathrm{CrO_4^{2-}}$ | Chromate |
|  |  | $\\mathrm{Cr_2O_7^{2-}}$ | Dichromate |
|  |  | $\\mathrm{MnO_4^-}$ | Permanganate |
|  |  | $\\mathrm{PO_4^{3-}}$ | Phosphate |
|  |  | $\\mathrm{HPO_4^{2-}}$, $\\mathrm{H_2PO_4^-}$ | Hydrogen phosphate, dihydrogen phosphate |
|  |  | $\\mathrm{CN^-}$, $\\mathrm{C_2O_4^{2-}}$ | Cyanide, oxalate |

Other ions shown in the textbook reference table include $\\mathrm{Br^-}$ (bromide), $\\mathrm{I^-}$ (iodide), $\\mathrm{H^-}$ (hydride), $\\mathrm{O^{2-}}$ (oxide), $\\mathrm{O_2^{2-}}$ (peroxide), $\\mathrm{O_2^-}$ (superoxide), $\\mathrm{S^{2-}}$ (sulfide), $\\mathrm{CNO^-}$ (cyanate), $\\mathrm{SCN^-}$ (thiocyanate), $\\mathrm{SiO_4^{4-}}$ (orthosilicate), $\\mathrm{MnO_4^{2-}}$ (manganate), $\\mathrm{S_2O_3^{2-}}$ (thiosulfate), $\\mathrm{HSO_4^-}$ (hydrogen sulfate) and $\\mathrm{SO_3^{2-}}$ (sulfite). The supplied table prints several charges ambiguously; the standard ion charges are used here.

Ions also have biological roles: $\\mathrm{Na^+}$ and $\\mathrm{K^+}$ help transmit nerve impulses, $\\mathrm{Ca^{2+}}$ is involved in muscle contraction and blood clotting, and $\\mathrm{Cl^-}$ contributes to electrolyte balance and digestion.

The subscript in $\\mathrm{H_2}$ counts atoms in one molecule. The coefficient in $2\\mathrm{H_2}$ counts two molecules.`,
  },
  {
    id: 'molecular-and-empirical-formulae',
    title: '5. Molecular and empirical formulae',
    body: `A **molecular formula** gives the actual number of each kind of atom in one molecule. An **empirical formula** gives the simplest whole-number ratio of those atoms. Divide all molecular subscripts by their greatest common divisor to obtain the empirical formula.

| Substance | Molecular formula | Simplest ratio | Empirical formula |
|---|---|---:|---|
| Hydrogen peroxide | $\\mathrm{H_2O_2}$ | $2:2$ | $\\mathrm{HO}$ |
| Glucose | $\\mathrm{C_6H_{12}O_6}$ | $1:2:1$ | $\\mathrm{CH_2O}$ |
| Benzene | $\\mathrm{C_6H_6}$ | $1:1$ | $\\mathrm{CH}$ |
| Water | $\\mathrm{H_2O}$ | $2:1$ | $\\mathrm{H_2O}$ |

If an empirical formula and a molecular mass are known, then $n=M_r(\\text{compound})/M_r(\\text{empirical formula})$ must be a positive whole number. Multiply every empirical subscript by $n$ to get the molecular formula. A **structural formula** additionally shows how atoms are connected; for example, ethanol is $\\mathrm{CH_3CH_2OH}$.`,
  },
  {
    id: 'percentage-composition',
    title: '6. Percentage composition from a formula',
    body: `Percentage composition is the mass percentage contributed by each element in a pure compound. For element $E$:

$$\\%E=\\frac{(\\text{number of }E\\text{ atoms})\\times A_r(E)}{M_r(\\text{molecule})\\text{ or relative formula mass}}\\times100\\%$$

Write the correct formula, find the total relative molecular or formula mass, calculate each element's full mass contribution, divide that contribution by the total, then multiply by 100. Check that the elemental percentages sum to approximately 100%; small differences can result from rounding. Percentage composition from a given formula belongs to Unit 1. Finding an empirical formula from percentage data and mole-based stoichiometric calculations are treated later in Unit 2.`,
  },
  {
    id: 'revision-and-source-note',
    title: '7. Quick revision and source notes',
    body: `- Chemistry links matter's composition, structure, properties and changes to useful applications.
- Distinguish atoms, discrete molecules, charged ions and ionic formula units.
- $A_r$, $M_r$ and relative formula mass are dimensionless; molar mass has units.
- Balance ionic charges and reduce subscripts to the simplest whole-number ratio.
- Molecular formulae show actual atom counts; empirical formulae show simplest ratios.
- In percentage composition, multiply each atomic mass by its subscript before dividing by total formula mass.
- Keep mole calculations, limiting reactants, yields and empirical formula from percentage data in Unit 2.

**Sources:** the supplied CDC *Chemistry, Grade 11*, first edition (2024), Unit 1; the supplied secondary “Language of Chemistry” PDF (dated 18 Dec 2021; used only as supplementary notes); CDC Secondary Level Curriculum 2078; IUPAC Gold Book; NIST SP 811; CIAAW Abridged Standard Atomic Weights 2024. The supplied secondary notes are not an official textbook or verified exam-paper source.`,
  },
];

export const CHEMISTRY_UNIT1_WORKED_EXAMPLES: ChemistryUnit1WorkedExample[] = [
  {
    title: 'Relative molecular mass of ammonia',
    question: 'Calculate $M_r$ for $\\mathrm{NH_3}$.',
    given: ['Use $A_r(\\mathrm N)=14$ and $A_r(\\mathrm H)=1$.'],
    formula: '$M_r=\\sum A_r\\text{ for every atom in the formula}$',
    working: ['$M_r(\\mathrm{NH_3})=1(14)+3(1)$', '$M_r(\\mathrm{NH_3})=14+3=17$'],
    answer: '$M_r(\\mathrm{NH_3})=17$ (dimensionless).',
    check: 'One nitrogen plus three hydrogen atoms gives four atoms in total; do not attach g mol$^{-1}$ to $M_r$.',
  },
  {
    title: 'Relative formula mass of calcium carbonate',
    question: 'Calculate relative formula mass for ionic solid $\\mathrm{CaCO_3}$.',
    given: ['Use Ca=40, C=12 and O=16.'],
    formula: '$M_r=\\sum (\\text{subscript}\\times A_r)$',
    working: ['$M_r(\\mathrm{CaCO_3})=40+12+3(16)$', '$M_r=40+12+48=100$'],
    answer: 'Relative formula mass $=100$ (dimensionless).',
    check: 'Calcium carbonate is an ionic solid, so “relative formula mass” is more precise than “relative molecular mass.”',
  },
  {
    title: 'Empirical formula from a molecular formula',
    question: 'Find the empirical formula of ethene, $\\mathrm{C_2H_4}$.',
    given: ['Atom ratio C:H = 2:4.'],
    formula: 'Divide all subscripts by their greatest common divisor.',
    working: ['Greatest common divisor of 2 and 4 is 2.', 'C:H = $2:4 \\div 2 = 1:2$.'],
    answer: 'Empirical formula $=\\mathrm{CH_2}$.',
    check: '$\\mathrm{CH_2}$ gives the same 1:2 ratio as $\\mathrm{C_2H_4}$.',
  },
  {
    title: 'Element percentages in water',
    question: 'Find the mass percentages of hydrogen and oxygen in $\\mathrm{H_2O}$.',
    given: ['H=1, O=16; $M_r(\\mathrm{H_2O})=2(1)+16=18$.'],
    formula: '$\\%E=\\frac{\\text{mass contribution of }E}{\\text{total formula mass}}\\times100\\%$',
    working: ['Hydrogen contribution $=2(1)=2$; $\\%H=2/18\\times100=11.11\\%$.', 'Oxygen contribution $=1(16)=16$; $\\%O=16/18\\times100=88.89\\%$.'],
    answer: 'H $=11.11\\%$; O $=88.89\\%$.',
    check: '$11.11+88.89=100.00\\%$. In 18 g of water, the corresponding masses are 2 g H and 16 g O.',
  },
  {
    title: 'Element percentages in carbon dioxide',
    question: 'Calculate the percentage composition of $\\mathrm{CO_2}$.',
    given: ['C=12, O=16; formula mass $=12+2(16)=44$.'],
    formula: '$\\%E=\\frac{\\text{element contribution}}{44}\\times100\\%$',
    working: ['C contribution $=1(12)=12$; $\\%C=12/44\\times100=27.27\\%$.', 'O contribution $=2(16)=32$; $\\%O=32/44\\times100=72.73\\%$.'],
    answer: 'C $=27.27\\%$; O $=72.73\\%$.',
    check: 'The contributions are 12+32=44 and the percentages total 100.00%.',
  },
  {
    title: 'Urea: full percentage-composition example',
    question: 'Urea is $\\mathrm{CO(NH_2)_2}$. Calculate the percentage of each element.',
    given: ['C=12, O=16, N=14, H=1.', 'Formula contains 1 C, 1 O, 2 N and 4 H atoms.'],
    formula: '$\\%E=\\frac{n_EA_r(E)}{M_r(\\text{urea})}\\times100\\%$',
    working: [
      '$M_r=1(12)+1(16)+2(14)+4(1)=12+16+28+4=60$.',
      'C: contribution 12; $12/60\\times100=20.00\\%$.',
      'O: contribution 16; $16/60\\times100=26.67\\%$.',
      'N: contribution 28; $28/60\\times100=46.67\\%$.',
      'H: contribution 4; $4/60\\times100=6.67\\%$.',
    ],
    answer: 'C $=20.00\\%$; O $=26.67\\%$; N $=46.67\\%$; H $=6.67\\%$.',
    check: 'Unrounded fractions total exactly 100%. Rounded to two decimals they sum to 100.01%, a normal rounding effect. The source’s 20%, 26.66%, 46.67%, 6.67% is also consistent with its rounding.',
  },
  {
    title: 'Ethanol: checking all element contributions',
    question: 'Calculate the percentage composition of ethanol, $\\mathrm{C_2H_5OH}$ (same atom count as $\\mathrm{C_2H_6O}$).',
    given: ['C=12, H=1, O=16.', 'Atom counts: 2 C, 6 H, 1 O.'],
    formula: '$\\%E=\\frac{\\text{element mass contribution}}{M_r}\\times100\\%$',
    working: ['Formula mass $=2(12)+6(1)+16=46$.', 'C: $24/46\\times100=52.17\\%$.', 'H: $6/46\\times100=13.04\\%$.', 'O: $16/46\\times100=34.78\\%$.'],
    answer: 'C $=52.17\\%$; H $=13.04\\%$; O $=34.78\\%$.',
    check: 'Percentages total approximately 100%; the printed source gives C as 52.14%, a small arithmetic/rounding discrepancy (24/46 is 52.17%).',
  },
  {
    title: 'Molecular formula from empirical formula and molecular mass',
    question: 'Glucose has empirical formula $\\mathrm{CH_2O}$ and relative molecular mass 180. Find its molecular formula.',
    given: ['Empirical formula mass $=12+2(1)+16=30$.', '$M_r(\\text{glucose})=180$.'],
    formula: '$n=M_r(\\text{molecule})/M_r(\\text{empirical formula})$',
    working: ['$n=180/30=6$.', 'Multiply every empirical subscript by 6: $\\mathrm{CH_2O}\\times6=\\mathrm{C_6H_{12}O_6}$.'],
    answer: 'Molecular formula $=\\mathrm{C_6H_{12}O_6}$.',
    check: 'The molecular-formula factor is the positive whole number 6.',
  },
  {
    title: 'Writing an ionic formula from charges',
    question: 'Write the neutral formula formed by calcium ions and nitrate ions.',
    given: ['$\\mathrm{Ca^{2+}}$ has charge +2; $\\mathrm{NO_3^-}$ has charge −1.'],
    formula: 'Choose the smallest subscripts for which total charge is zero.',
    working: ['Two nitrate ions give charge $2(-1)=-2$.', 'Total charge $=+2-2=0$; two nitrate groups require parentheses.'],
    answer: '$\\mathrm{Ca(NO_3)_2}$.',
    check: 'The formula has one Ca, two N and six O atoms and is electrically neutral.',
  },
];

export const CHEMISTRY_UNIT1_MCQS: ChemistryUnit1Mcq[] = [
  { number: 1, question: 'Which particles make up the major portion of an atom’s mass?', choices: ['Neutrons and protons', 'Electrons and protons', 'Electrons and neutrons', 'Neutrons and positrons'], acceptedAnswers: [0], explanation: 'Protons and neutrons are in the nucleus and contribute almost all of the atom’s mass; an electron is much lighter.' },
  { number: 2, question: 'Two isotopes are atoms of the same element. Which property is common to both?', choices: ['Atomic weight', 'Chemical reactivity', 'Number of neutrons', 'Number of protons'], acceptedAnswers: [1, 3], explanation: 'The number of protons is exactly the same by definition. Their electron arrangements, and thus broad chemical behaviour, are also usually similar. The wording allows both B and D; D is the unambiguous defining property.' },
  { number: 3, question: 'Which statement about compounds is true?', choices: ['They are pure substances of two or more elements in a fixed proportion.', 'They cannot be broken down chemically.', 'All compounds have the same structure and properties.', 'They are mixtures.'], acceptedAnswers: [0], explanation: 'A compound has a definite composition and can be decomposed chemically. It is a pure substance, not a mixture.' },
  { number: 4, question: 'For a neutral chlorine-35 atom, $^{35}_{17}\\mathrm{Cl}$, which particle counts are correct?', choices: ['17 protons, 17 electrons, 17 neutrons', '17 protons, 17 electrons, 18 neutrons', '17 protons, 18 electrons, 17 neutrons', '35 protons, 35 electrons, 17 neutrons'], acceptedAnswers: [1], explanation: 'Atomic number 17 gives 17 protons and, for a neutral atom, 17 electrons. Neutrons $=35-17=18$.' },
  { number: 5, question: 'Which formula has the greatest number of atoms in one represented particle?', choices: ['$\\mathrm{KClO}$', '$\\mathrm{KClO_2}$', '$\\mathrm{KClO_3}$', '$\\mathrm{KClO_4}$'], acceptedAnswers: [3], explanation: '$\\mathrm{KClO_4}$ represents six atoms per formula unit: one K, one Cl and four O.' },
  { number: 6, question: 'Which listed radical (polyatomic ion) has the greatest valency?', choices: ['Nitrate', 'Nitrite', 'Cyanide', 'Sulfate'], acceptedAnswers: [3], explanation: 'Sulfate, $\\mathrm{SO_4^{2-}}$, has charge magnitude 2; the other listed ions have charge magnitude 1.' },
  { number: 7, question: 'Which atom has a mass closest to one atomic mass unit?', choices: ['One carbon atom', 'One oxygen atom', 'One hydrogen atom', 'One chlorine atom'], acceptedAnswers: [2], explanation: 'A hydrogen atom has a mass close to 1 u, making it the closest option. The definition of 1 u is exactly one-twelfth of the mass of a carbon-12 atom, not the mass of hydrogen.' },
  { number: 8, question: 'Which choice is a tetra-atomic molecule?', choices: ['Ozone, $\\mathrm{O_3}$', 'Ammonium chloride, $\\mathrm{NH_4Cl}$', 'Glucose, $\\mathrm{C_6H_{12}O_6}$', 'Ammonia, $\\mathrm{NH_3}$'], acceptedAnswers: [3], explanation: 'One $\\mathrm{NH_3}$ molecule has one N and three H atoms, four atoms total. Ammonium chloride is ionic and glucose has many more atoms.' },
  { number: 9, question: 'Which calcium compound is used to make casts for fractured bones?', choices: ['$\\mathrm{CaSO_4}$', '$\\mathrm{CaSO_4\\cdot H_2O}$', '$\\mathrm{CaSO_4\\cdot2H_2O}$', '$\\mathrm{CaSO_4\\cdot\\tfrac12H_2O}$'], acceptedAnswers: [3], explanation: 'Plaster of Paris is calcium sulfate hemihydrate, $\\mathrm{CaSO_4\\cdot\\tfrac12H_2O}$. Gypsum ($\\mathrm{CaSO_4\\cdot2H_2O}$) is the starting mineral.' },
  { number: 10, question: 'Which compounds have the same empirical and molecular formula?', choices: ['Glucose, $\\mathrm{C_6H_{12}O_6}$', 'Sucrose, $\\mathrm{C_{12}H_{22}O_{11}}$', 'Ethanol, $\\mathrm{C_2H_6O}$', 'Carbon tetrachloride, $\\mathrm{CCl_4}$'], acceptedAnswers: [1, 2, 3], explanation: 'B, C and D all have subscripts with greatest common divisor 1, so each is already in its simplest ratio. Glucose reduces to $\\mathrm{CH_2O}$. The printed question has multiple correct answers.' },
  { number: 11, question: 'What percentage of $\\mathrm{CuSO_4\\cdot5H_2O}$ is water? Use Cu=63.5, S=32, O=16, H=1.', choices: ['7.21%', '14.42%', '21.63%', '36.07%'], acceptedAnswers: [3], explanation: 'Water contributes $5(18)=90$; total formula mass is $63.5+32+64+90=249.5$. Thus $90/249.5\\times100=36.07\\%$.' },
  { number: 12, question: 'Which sample is heaviest? Use N=14, H=1, Ca=40, C=12 and O=16.', choices: ['100 nitrogen atoms', '30 ammonia molecules', '20 calcium carbonate formula units', '10 oxygen molecules'], acceptedAnswers: [2], explanation: 'Relative totals: N atoms $=100(14)=1400$ u; $\\mathrm{NH_3}=30(17)=510$ u; $\\mathrm{CaCO_3}=20(100)=2000$ u; $\\mathrm{O_2}=10(32)=320$ u. The third sample is heaviest. Calcium carbonate is ionic, so “formula units” is more accurate than “molecules.”' },
];

export const CHEMISTRY_UNIT1_SHORT_ANSWERS: ChemistryUnit1Question[] = [
  { number: 1, question: 'Define chemistry. How does its study help society? Give four contributions.', answer: `Chemistry studies matter’s composition, structure, properties and changes. It contributes by developing medicines and diagnostics; improving agriculture through soil analysis and fertilizers; producing useful materials and energy-storage systems; and identifying pollutants and improving water treatment and waste management.` },
  { number: 2, question: 'Why is chemistry called the central science? Give two roles in agriculture and two in medicine.', answer: `Chemistry connects the composition and transformations of matter to biology, physics, geology, medicine and materials science. **Agriculture:** chemical soil and plant tests guide lime/fertilizer use; chemistry develops nutrients and crop-protection products and helps measure residues. **Medicine:** chemistry supports drug design, production and purity testing; clinical chemistry measures substances in blood and other samples for diagnosis.` },
  { number: 3, question: 'Gypsum, $\\mathrm{CaSO_4\\cdot2H_2O}$: (a) count atoms in one formula unit, (b) calculate formula mass, (c) explain its connection to plaster of Paris, and (d) calculate the mass percentage of the sulfate group.', answer: `(a) $1+1+4+2(2+1)=11$ atoms per formula unit. It is an ionic crystal, so “formula unit” is more accurate than “molecule.” (b) With Ca=40, S=32, O=16 and H=1: $40+32+4(16)+2[2(1)+16]=172$. (c) Controlled heating removes some water of crystallization to form plaster of Paris; adding water makes the plaster set. (d) Sulfate group mass $=32+4(16)=96$; $96/172\\times100=55.81\\%$. This is the percentage of the whole $\\mathrm{SO_4}$ group, not sulfur alone.` },
  { number: 4, question: 'For ammonia and ammonium nitrate: (a) write each formula, (b) calculate the nitrogen percentage, and (c) explain which is the better fertilizer.', answer: `(a) $\\mathrm{NH_3}$ and $\\mathrm{NH_4NO_3}$. (b) Ammonia: $M_r=14+3=17$, so N $=14/17\\times100=82.35\\%$. Ammonium nitrate: $M_r=2(14)+4(1)+3(16)=80$, so N $=28/80\\times100=35.00\\%$. (c) Ammonia has the higher nitrogen mass fraction. “Best” overall depends on crop, soil, handling, storage and local practice: anhydrous ammonia requires specialized pressurized equipment, while ammonium nitrate is a solid.` },
  { number: 5, question: 'Complete the formula table for cations K$^+$, Zn$^{2+}$, Fe$^{3+}$ and Cu$^+$ with the listed anions.', answer: `Balance total charge to zero and reduce subscripts:

| Anion | K$^+$ | Zn$^{2+}$ | Fe$^{3+}$ | Cu$^+$ |
|---|---|---|---|---|
| Permanganate $\\mathrm{MnO_4^-}$ | $\\mathrm{KMnO_4}$ | $\\mathrm{Zn(MnO_4)_2}$ | $\\mathrm{Fe(MnO_4)_3}$ | $\\mathrm{CuMnO_4}$ |
| Manganate $\\mathrm{MnO_4^{2-}}$ | $\\mathrm{K_2MnO_4}$ | $\\mathrm{ZnMnO_4}$ | $\\mathrm{Fe_2(MnO_4)_3}$ | $\\mathrm{Cu_2MnO_4}$ |
| Dichromate $\\mathrm{Cr_2O_7^{2-}}$ | $\\mathrm{K_2Cr_2O_7}$ | $\\mathrm{ZnCr_2O_7}$ | $\\mathrm{Fe_2(Cr_2O_7)_3}$ | $\\mathrm{Cu_2Cr_2O_7}$ |
| Oxide $\\mathrm{O^{2-}}$ | $\\mathrm{K_2O}$ | $\\mathrm{ZnO}$ | $\\mathrm{Fe_2O_3}$ | $\\mathrm{Cu_2O}$ |
| Nitride $\\mathrm{N^{3-}}$ | $\\mathrm{K_3N}$ | $\\mathrm{Zn_3N_2}$ | $\\mathrm{FeN}$ | $\\mathrm{Cu_3N}$ |
| Phosphate $\\mathrm{PO_4^{3-}}$ | $\\mathrm{K_3PO_4}$ | $\\mathrm{Zn_3(PO_4)_2}$ | $\\mathrm{FePO_4}$ | $\\mathrm{Cu_3PO_4}$ |` },
  { number: 6, question: 'Give two differences for each pair: (a) atom/molecule, (b) atomic/molecular mass, (c) molecular/empirical formula, (d) atom/“radical”, and (e) acid/basic radicals.', answer: `**(a)** An atom is one elemental unit; a molecule is a discrete group of bonded atoms. An atom may occur in an extended solid; a molecule is a discrete particle. **(b)** Atomic mass is the mass of an atom; molecular mass is the mass of a specified molecule. Molecular mass is found by adding the atomic masses represented by its formula. **(c)** Molecular formula gives actual atom counts; empirical formula gives the simplest ratio. **(d)** An atom is a single neutral species; a radical in the older school sense is an ion or group of atoms acting as one unit, often charged. **(e)** An acid radical is an anion such as $\\mathrm{SO_4^{2-}}$; a basic radical is a cation such as $\\mathrm{Ca^{2+}}$. The modern terms anion and cation are clearer.` },
  { number: 7, question: 'Why is it difficult to measure an atom’s or molecule’s mass directly? Define 1 amu and calculate it in grams.', answer: `Their masses are extremely small for an ordinary balance. By definition, $1\\,\\mathrm u=\\frac1{12}m(^{12}\\mathrm C)$. Using $m(^{12}\\mathrm C)=1.99265\\times10^{-23}$ g: $1\\,\\mathrm u=(1.99265\\times10^{-23})/12=1.66054\\times10^{-24}$ g, or about $1.66\\times10^{-24}$ g.` },
  { number: 8, question: 'Classify each species as monatomic/polyatomic and cation/anion: phosphate, iodide, fluoride, cyanide, carbonate, nitride, oxalate, nitrate, sodium, aluminium and ammonium.', answer: `| Species | Formula | Type | Charge class |
|---|---|---|---|
| Phosphate | $\\mathrm{PO_4^{3-}}$ | Polyatomic | Anion |
| Iodide | $\\mathrm{I^-}$ | Monatomic | Anion |
| Fluoride | $\\mathrm{F^-}$ | Monatomic | Anion |
| Cyanide | $\\mathrm{CN^-}$ | Polyatomic | Anion |
| Carbonate | $\\mathrm{CO_3^{2-}}$ | Polyatomic | Anion |
| Nitride | $\\mathrm{N^{3-}}$ | Monatomic | Anion |
| Oxalate | $\\mathrm{C_2O_4^{2-}}$ | Polyatomic | Anion |
| Nitrate | $\\mathrm{NO_3^-}$ | Polyatomic | Anion |
| Sodium | $\\mathrm{Na^+}$ | Monatomic | Cation |
| Aluminium | $\\mathrm{Al^{3+}}$ | Monatomic | Cation |
| Ammonium | $\\mathrm{NH_4^+}$ | Polyatomic | Cation |` },
  { number: 9, question: 'In the exercise figure, red spheres are oxygen and grey spheres are hydrogen. Count the atoms and write the formula of each molecule.', answer: `The figure shows two hydrogen peroxide molecules. Each molecule contains 2 O and 2 H atoms, so its molecular formula is $\\mathrm{H_2O_2}$. Across both pictured molecules there are 4 O atoms and 4 H atoms.` },
  { number: 10, question: 'Explain chemistry’s role in (a) new scientific products, (b) environmental protection and sustainable practice, and (c) electronic materials and devices.', answer: `(a) Chemistry connects composition and structure to measurable properties and helps develop medicines, batteries and semiconductors. (b) Chemical analysis identifies contaminants and measures concentrations; treatment can use processes such as precipitation, adsorption and oxidation, while green chemistry reduces hazardous inputs, waste and energy use. (c) Chemistry selects and processes semiconductors, conductive metals, glass, polymers, battery compounds and protective coatings; composition and purity affect device performance and service life.` },
  { number: 11, question: 'Penicillin is printed in the textbook as $\\mathrm{C_{14}H_{20}N_2SO_4}$: (a) why is it a compound, (b) count its atoms, (c) calculate formula mass, and (d) calculate each element’s mass percent.', answer: `The printed formula contains several elements chemically combined in a fixed ratio, so it represents a compound. (b) Atoms $=14+20+2+1+4=41$. (c) With C=12, H=1, N=14, S=32, O=16: mass $=14(12)+20+2(14)+32+4(16)=312$. (d) Contributions and percentages: C $168/312=53.85\\%$; H $20/312=6.41\\%$; N $28/312=8.97\\%$; S $32/312=10.26\\%$; O $64/312=20.51\\%$. These sum to 100.00%. **Source correction:** this printed formula is not penicillin G (benzylpenicillin); PubChem gives penicillin G as $\\mathrm{C_{16}H_{18}N_2O_4S}$, molar mass about 334.4 g mol$^{-1}$. The textbook-data calculation is preserved, and the error is disclosed.` },
  { number: 12, question: 'From the structural drawing in the source, find (a) molecular and empirical formulae, (b) formula masses, and (c) carbon and hydrogen percentages.', answer: `Counting the drawing gives $\\mathrm{C_6H_{12}O_6}$. Dividing subscripts by 6 gives empirical formula $\\mathrm{CH_2O}$. (b) Molecular mass $=6(12)+12(1)+6(16)=180$; empirical formula mass $=12+2+16=30$. (c) Carbon contribution $=72$, so C $=72/180\\times100=40.00\\%$. Hydrogen contribution $=12$, so H $=12/180\\times100=6.67\\%$.` },
  { number: 13, question: 'Nicotine contains C 74.02%, N 17.27%, H 8.710%; its molecular mass is 162. Determine the molecular formula.', answer: `Assume 100 g. Mole ratios: C $=74.02/12=6.168$; N $=17.27/14=1.234$; H $=8.710/1=8.710$. Divide by the smallest: C:N:H $=5.00:1.00:7.06\\approx5:1:7$, giving empirical formula $\\mathrm{C_5H_7N}$ and empirical formula mass 81. Factor $n=162/81=2$; molecular formula $=\\boxed{\\mathrm{C_{10}H_{14}N_2}}$. The rounded percentages are consistent with that formula.` },
];

export const CHEMISTRY_UNIT1_ACTIVITY_ANSWERS: ChemistryUnit1Question[] = [
  { number: 1, question: 'How does the transition from the Stone Age to the Carbon Age represent human civilization?', answer: `It describes how control of materials and energy changed society: stone tools gave way to charcoal and coal, iron and steel, cement, fuels, polymers and engineered carbon materials. Chemistry explains how resources are transformed and helps assess benefits and environmental costs. “Carbon Age” is a metaphor, not a formal geological age.` },
  { number: 2, question: 'The source shows food being cooked over a fire. Identify the resulting substance and state applications.', answer: `The picture shows cooked food, which is a mixture rather than one uniquely identifiable pure chemical. Heating causes physical changes and reactions such as protein denaturation and browning. Cooked food is used for nutrition and flavour; some cooking or processing methods also improve preservation. The image does not support naming one specific chemical product.` },
  { number: 3, question: 'If chemists detect arsenic in Kathmandu Valley drinking water, which branch is relevant and why?', answer: `Analytical chemistry identifies arsenic and measures its concentration. Those results support public-health decisions, source tracing, treatment and compliance monitoring.` },
  { number: 4, question: 'How does chemistry help agriculture?', answer: `Soil and plant analysis guides fertilizer, micronutrient and lime use; chemistry develops crop nutrients and protection products and enables residue and contaminant testing. Evidence-based use can improve yields while reducing waste and environmental harm.` },
  { number: 5, question: 'The source compares gold and water. What particles make them up and why do their properties differ?', answer: `Solid gold is an elemental metallic lattice of gold atoms. Water is a molecular compound made of discrete $\\mathrm{H_2O}$ particles with H:O ratio 2:1. Their structures and compositions differ, so their properties differ.` },
  { number: 6, question: 'Compare the two molecules $\\mathrm{H_2}$ and $\\mathrm{HCl}$.', answer: `Both are diatomic. $\\mathrm{H_2}$ is homonuclear and contains one element; $\\mathrm{HCl}$ is heteronuclear and is a compound containing hydrogen and chlorine.` },
  { number: 7, question: 'Classify H, $\\mathrm{H^+}$, $\\mathrm{Cl^-}$ and $\\mathrm{H_2}$.', answer: `H is a neutral atom; $\\mathrm{H^+}$ is a monatomic cation; $\\mathrm{Cl^-}$ is a monatomic anion; $\\mathrm{H_2}$ is a neutral diatomic molecule.` },
  { number: 8, question: 'In the two balance diagrams, identify the reference and unknown weights.', answer: `In both diagrams, A is the standard/reference weight and B is the unknown being compared against it. For atomic mass, the carbon-12 atom shown on pan A is the standard.` },
  { number: 9, question: 'For iron(III) oxide, find its formula mass using Fe=56 and O=16. Why may iron’s tabulated atomic weight be fractional?', answer: `$\\mathrm{Fe_2O_3}$; relative formula mass $=2(56)+3(16)=160$. Natural iron contains isotopes, so its standard atomic weight is an abundance-weighted mean and can be fractional. With CIAAW 2024 rounded Fe=55.845, the relative formula mass is about 159.69.` },
  { number: 10, question: 'A household-products activity shows baking soda, washing soda, detergent and vinegar. Give common uses and identify their chemical composition where a single formula is meaningful.', answer: `Baking soda ($\\mathrm{NaHCO_3}$) is used in baking and cleaning. Washing soda is commonly sodium carbonate decahydrate ($\\mathrm{Na_2CO_3\\cdot10H_2O}$), used in laundry and water softening. Vinegar’s main acid is acetic acid ($\\mathrm{CH_3COOH}$), used as a food ingredient and preservative. Laundry detergent is a mixture whose ingredients vary; it has no single molecular formula.` },
  { number: 11, question: 'The source asks for lactic acid’s molecular formula from empirical formula $\\mathrm{CH_2O}$ and “molecular weight 9.” Can this be solved as printed?', answer: `No. Empirical formula mass is $12+2(1)+16=30$, and the molecular-formula factor must be a positive whole number; $9/30$ is less than 1 and not an integer. The apparent intended value is 90: $90/30=3$, giving $\\mathrm{C_3H_6O_3}$. This correction is identified as an inference, not silently substituted.` },
  { number: 12, question: 'For the ethane structural and ball-and-stick models, count atoms and find molecular and empirical formulae.', answer: `Each model has 2 carbon and 6 hydrogen atoms. Molecular formula $\\mathrm{C_2H_6}$; divide the subscripts by 2 to get empirical formula $\\mathrm{CH_3}$.` },
  { number: 13, question: 'The cement-composition activity asks why listed percentages differ and how much H and O occur in 18 g of water.', answer: `OPC and PPC are different formulations, so their ingredient mass percentages differ. In water $M_r=18$, H contributes 2 and O contributes 16. Thus in 18 g water, H mass $=18(2/18)=2$ g and O mass $=18(16/18)=16$ g.` },
  { number: 14, question: 'Write formulae for sodium thiosulfate, calcium oxalate, ferric ferrocyanide, sodium nitroprusside and ammonium acetate.', answer: `Sodium thiosulfate $\\mathrm{Na_2S_2O_3}$; calcium oxalate $\\mathrm{CaC_2O_4}$; ferric ferrocyanide $\\mathrm{Fe_4[Fe(CN)_6]_3}$; common sodium nitroprusside dihydrate $\\mathrm{Na_2[Fe(CN)_5NO]\\cdot2H_2O}$; ammonium acetate $\\mathrm{CH_3COONH_4}$.` },
  { number: 15, question: 'Write the correct formulae and percentage composition requested in the source’s final “Test yourself” problems.', answer: `Using C=12, H=1, N=14, O=16 and S=32:

| Compound | Formula | Formula mass | Element percentages |
|---|---|---:|---|
| Citric acid | $\\mathrm{C_6H_8O_7}$ | 192 | C 37.50%, H 4.17%, O 58.33% |
| Sulfuric acid | $\\mathrm{H_2SO_4}$ | 98 | H 2.04%, S 32.65%, O 65.31% |
| Paracetamol | $\\mathrm{C_8H_9NO_2}$ | 151 | C 63.58%, H 5.96%, N 9.27%, O 21.19% |
| Ammonia | $\\mathrm{NH_3}$ | 17 | N 82.35%, H 17.65% |` },
];

export const CHEMISTRY_UNIT1_HIGH_YIELD: ChemistryUnit1Question[] = [
  { number: 1, highYield: true, question: 'Define chemistry and state its importance.', answer: `Chemistry studies matter’s composition, structure, properties and changes. Its importance includes health and medicines, agriculture, useful materials and energy, and environmental monitoring and treatment.` },
  { number: 2, highYield: true, question: 'Define an atom, molecule and ion.', answer: `An atom is the smallest unit of an element retaining its chemical identity; a molecule is a discrete neutral group of two or more bonded atoms; an ion is an atom or group of atoms with a net charge.` },
  { number: 3, highYield: true, question: 'Differentiate a cation and an anion.', answer: `A cation is positive, usually formed when electrons are lost. An anion is negative, usually formed when electrons are gained.` },
  { number: 4, highYield: true, question: 'What is a compound radical in older school usage?', answer: `It is a charged atom group acting as a unit, usually called a polyatomic ion in modern terminology, for example $\\mathrm{SO_4^{2-}}$. It should not be confused with a modern free radical, which has an unpaired electron.` },
  { number: 5, highYield: true, question: 'Define one unified atomic mass unit.', answer: `$1\\,\\mathrm u=\\frac{1}{12}$ of the mass of a neutral carbon-12 atom in its ground state; approximately $1.66054\\times10^{-27}$ kg.` },
  { number: 6, highYield: true, question: 'Define relative atomic mass and explain why it can be fractional.', answer: `It is the abundance-weighted mean mass of an element’s atoms divided by one-twelfth of a carbon-12 atom’s mass. It can be fractional because naturally occurring elements can contain isotopes in different abundances.` },
  { number: 7, highYield: true, question: 'Define relative molecular mass and relative formula mass.', answer: `$M_r$ is the relative mass of a molecule compared with $m(^{12}\\mathrm C)/12$. Relative formula mass is the sum of relative atomic masses represented by a formula unit, particularly for ionic solids. Both are dimensionless.` },
  { number: 8, highYield: true, question: 'Differentiate relative molecular mass from molar mass.', answer: `Relative molecular mass is a dimensionless ratio for one molecule; molar mass is mass per mole and has units such as g mol$^{-1}$. Their numerical values in g mol$^{-1}$ are approximately equal at this level, but they are different quantities.` },
  { number: 9, highYield: true, question: 'Define molecular and empirical formulae.', answer: `A molecular formula gives actual numbers of each atom in a molecule. An empirical formula gives their simplest whole-number ratio.` },
  { number: 10, highYield: true, question: 'Find empirical formulae for $\\mathrm{H_2O_2}$, $\\mathrm{C_6H_6}$ and $\\mathrm{C_6H_{12}O_6}$.', answer: `$\\mathrm{H_2O_2\\rightarrow HO}$; $\\mathrm{C_6H_6\\rightarrow CH}$; $\\mathrm{C_6H_{12}O_6\\rightarrow CH_2O}$. Divide each set of subscripts by its greatest common divisor.` },
  { number: 11, highYield: true, question: 'How do you write a neutral formula from ionic charges?', answer: `Choose the smallest subscripts that make the sum of positive and negative charges zero, and use parentheses for repeated polyatomic ions. Example: $\\mathrm{Ca^{2+}}$ with $\\mathrm{NO_3^-}$ gives $\\mathrm{Ca(NO_3)_2}$.` },
  { number: 12, highYield: true, question: 'Define percentage composition and give its formula.', answer: `It is the mass percentage contributed by each element: $\\%E=[n_EA_r(E)/M_r(\\text{formula})]\\times100\\%$.` },
  { number: 13, highYield: true, question: 'Why must empirical and molecular formula calculations give a whole-number factor?', answer: `A molecule contains an integer number of each atom. Thus $n=M_r(\\text{molecule})/M_r(\\text{empirical formula})$ must be a positive integer; otherwise check the data and rounding.` },
];

export const CHEMISTRY_UNIT1_HIGH_YIELD_NUMERICALS: ChemistryUnit1Question[] = [
  { number: 1, highYield: true, question: 'Calculate $M_r$ for $\\mathrm{H_2O}$, $\\mathrm{NH_3}$, $\\mathrm{CO_2}$, $\\mathrm{CH_4}$ and $\\mathrm{H_2SO_4}$.', answer: `Using H=1, C=12, N=14, O=16 and S=32: $M_r(\\mathrm{H_2O})=18$; $M_r(\\mathrm{NH_3})=17$; $M_r(\\mathrm{CO_2})=44$; $M_r(\\mathrm{CH_4})=16$; $M_r(\\mathrm{H_2SO_4})=98$. Each value is dimensionless.` },
  { number: 2, highYield: true, question: 'Calculate relative formula masses for $\\mathrm{NaCl}$, $\\mathrm{CaCO_3}$ and $\\mathrm{Al_2O_3}$.', answer: `Using Na=23, Cl=35.5, Ca=40, C=12, O=16, Al=27: NaCl $=23+35.5=58.5$; CaCO$_3=40+12+3(16)=100$; Al$_2$O$_3=2(27)+3(16)=102$.` },
  { number: 3, highYield: true, question: 'Calculate the percentage composition of water.', answer: `**Given:** $\\mathrm{H_2O}$; $A_r(\\mathrm H)=1$, $A_r(\\mathrm O)=16$.\n\n**Formula mass:** $M_r=2(1)+16=18$.\n\n**Mass contributions:** hydrogen $=2(1)=2$; oxygen $=1(16)=16$.\n\n**Percentages:** $\\%\\mathrm H=(2/18)\\times100=11.11\\%$; $\\%\\mathrm O=(16/18)\\times100=88.89\\%$.\n\n**Check:** $11.11+88.89=100.00\\%$.` },
  { number: 4, highYield: true, question: 'Calculate percentage carbon in carbon dioxide.', answer: `**Given:** $\\mathrm{CO_2}$; C=12 and O=16.\n\n**Formula mass:** $M_r=12+2(16)=44$. Carbon contributes 12 mass units.\n\n**Calculation:** $\\%\\mathrm C=(12/44)\\times100=27.27\\%$.\n\n**Answer:** carbon is 27.27% by mass. The remaining 72.73% is oxygen.` },
  { number: 5, highYield: true, question: 'Calculate percentage nitrogen in ammonia.', answer: `**Given:** $\\mathrm{NH_3}$; N=14 and H=1.\n\n**Formula mass:** $M_r=14+3(1)=17$. Nitrogen contributes 14 mass units.\n\n**Calculation:** $\\%\\mathrm N=(14/17)\\times100=82.35\\%$.\n\n**Answer:** nitrogen is 82.35% by mass; hydrogen is the balance, 17.65%.` },
  { number: 6, highYield: true, question: 'Calculate percentage composition of calcium carbonate.', answer: `**Given:** $\\mathrm{CaCO_3}$; Ca=40, C=12, O=16.\n\n**Formula mass:** $M_r=40+12+3(16)=100$. The contributions are Ca=40, C=12 and O=48.\n\n**Percentages:** Ca $=(40/100)\\times100=40.00\\%$; C $=(12/100)\\times100=12.00\\%$; O $=(48/100)\\times100=48.00\\%$.\n\n**Check:** the percentages sum to 100.00%.` },
];

export const CHEMISTRY_UNIT1_SOURCE_ACTIVITY_COUNT = CHEMISTRY_UNIT1_ACTIVITY_ANSWERS.length;
