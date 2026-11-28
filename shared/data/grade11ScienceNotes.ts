import { ChapterNote } from '../types';
import {
  CHEMISTRY_UNIT1_ACTIVITY_ANSWERS,
  CHEMISTRY_UNIT1_HIGH_YIELD,
  CHEMISTRY_UNIT1_HIGH_YIELD_NUMERICALS,
  CHEMISTRY_UNIT1_MCQS,
  CHEMISTRY_UNIT1_NOTES,
  CHEMISTRY_UNIT1_SHORT_ANSWERS,
  CHEMISTRY_UNIT1_WORKED_EXAMPLES,
} from './chemistryUnit1Learning';
import {
  CHEMISTRY_UNIT2_EXERCISES,
  CHEMISTRY_UNIT2_HIGH_YIELD,
  CHEMISTRY_UNIT2_MCQS,
  CHEMISTRY_UNIT2_NOTES,
  CHEMISTRY_UNIT2_NUMERICALS,
  CHEMISTRY_UNIT2_PDF_QUESTIONS,
  CHEMISTRY_UNIT2_TEXTBOOK_ANSWERS,
} from './chemistryUnit2Learning';

/**
 * Grade 11 Science Stream Comprehensive Chapter Notes
 * Conforming to NCF 2076 & NEB Specification Grids
 */
export const GRADE11_SCIENCE_NOTES: ChapterNote[] = [
  {
    id: 'note-g11-chem-c01-fundamentals',
    chapterId: 'g11-chem-c01',
    subjectId: 'g11-sci-chem',
    grade: '11',
    stream: 'science',
    unitNumber: 1,
    unitTitle: 'Fundamentals of Chemistry',
    title: 'Fundamentals of Chemistry',
    summary: 'Chemistry studies matter and its changes. Unit 1 introduces particles, relative masses, ions, formulae and percentage composition through four focused learning modules.',
    introduction: 'This original study guide follows the supplied 2024 CDC Grade 11 Chemistry textbook Unit 1 and the official Grade 11 curriculum boundary. Stoichiometry and atomic structure remain separate units.',
    lessonText: [
      ...CHEMISTRY_UNIT1_NOTES.map((section) => `${section.title}\n${section.body}`),
      ...CHEMISTRY_UNIT1_WORKED_EXAMPLES.map((example) => `${example.title}\n${example.question}\n${example.given.join(' ')}\n${example.working.join(' ')}\n${example.answer}`),
      ...CHEMISTRY_UNIT1_MCQS.map((question) => `${question.question}\n${question.choices.join(' ')}\n${question.explanation}`),
      ...CHEMISTRY_UNIT1_SHORT_ANSWERS.map((question) => `${question.question}\n${question.answer}`),
      ...CHEMISTRY_UNIT1_ACTIVITY_ANSWERS.map((question) => `${question.question}\n${question.answer}`),
      ...CHEMISTRY_UNIT1_HIGH_YIELD.map((question) => `${question.question}\n${question.answer}`),
      ...CHEMISTRY_UNIT1_HIGH_YIELD_NUMERICALS.map((question) => `${question.question}\n${question.answer}`),
    ].join('\n\n'),
    sections: [],
    definitions: [
      { term: 'Atom', definition: 'The smallest unit of an element that retains its chemical identity.' },
      { term: 'Molecule', definition: 'A discrete neutral group of two or more chemically bonded atoms.' },
      { term: 'Ion', definition: 'An atom or group of atoms with a net electric charge.' },
      { term: 'Relative atomic mass', definition: 'The abundance-weighted mean atom mass relative to one-twelfth of a carbon-12 atom; dimensionless.' },
      { term: 'Empirical formula', definition: 'The simplest whole-number ratio of atoms in a compound.' },
    ],
    formulas: [
      { name: 'Unified atomic mass unit', latex: '1\\,\\mathrm{u}=m(^{12}\\mathrm{C})/12', explanation: 'One-twelfth of a neutral carbon-12 atom mass.', units: 'u or Da; dimensionless in relative-mass ratios' },
      { name: 'Molecular-formula factor', latex: 'n=M_r(\\text{molecule})/M_r(\\text{empirical formula})', explanation: 'Multiply each empirical subscript by the positive whole-number factor n.' },
      { name: 'Percentage composition', latex: '\\%E=[n_EA_r(E)/M_r(\\text{formula})]\\times100\\%', explanation: 'nE is the number of E atoms represented by the formula.' },
    ],
    stepByStepExamples: [],
    quickRevisionPoints: [
      'A molecule is a discrete neutral particle; an ionic solid is described by formula units.',
      'Relative atomic, molecular and formula masses are dimensionless; molar mass has units.',
      'Ionic formula subscripts must balance total charge to zero.',
      'Molecular formulae give actual atom counts; empirical formulae give simplest ratios.',
      'Calculate every element mass contribution before finding its percentage.',
    ],
    commonMistakesToAvoid: [
      { mistake: 'Calling every formula a molecule.', correction: 'Use formula unit for ionic solids such as sodium chloride.', why: 'Ionic solids form extended lattices rather than discrete molecules.' },
      { mistake: 'Giving units to relative mass quantities.', correction: 'Ar, Mr and relative formula mass are dimensionless; molar mass carries units.', why: 'Relative masses are ratios to a reference mass.' },
      { mistake: 'Using one atom mass instead of the total element contribution.', correction: 'Multiply the atomic mass by its formula subscript.', why: 'A formula may contain several atoms of that element.' },
    ],
    keyGlossary: [
      { term: 'Cation', definition: 'A positively charged ion.' },
      { term: 'Anion', definition: 'A negatively charged ion.' },
      { term: 'Polyatomic ion', definition: 'A charged group of atoms that behaves as a unit.' },
      { term: 'Formula unit', definition: 'The simplest electrically neutral ratio of ions in an ionic solid.' },
      { term: 'Molar mass', definition: 'Mass per mole of specified entities, commonly in g mol−1.' },
    ],
    sourceReferences: [
      { name: 'CDC, Chemistry Grade 11, first edition 2024, Unit 1 (user-supplied PDF)', url: 'https://moecdc.gov.np/content/602/chemistry-grade---11/', publisher: 'Curriculum Development Centre, Government of Nepal', retrievedAt: '2026-10-29', license: 'citation_only', notes: 'Supplied PDF cover and publisher pages identify CDC and first edition 2024; explanations and solutions are original.' },
      { name: 'CDC Secondary Level Curriculum 2078, Chemistry grades 11–12', url: 'https://moecdc.gov.np/storage/gallery/1674713459.pdf', publisher: 'Curriculum Development Centre, Government of Nepal', retrievedAt: '2026-10-29', license: 'public_curriculum', notes: 'Official indexed scope and sequence used to verify Unit 1 boundaries; direct PDF rendering timed out.' },
      { name: 'Language of Chemistry notes, dated 18 December 2021 (user-supplied PDF)', url: 'https://nepalenotes.com/2021/12/class-11-chemistry-language-of/', publisher: 'Nepal Enotes; user-supplied secondary notes', retrievedAt: '2026-10-29', license: 'citation_only', notes: 'Compared as user-provided material; not visited or treated as an official textbook or exam paper.' },
      { name: 'IUPAC Gold Book: Relative molecular mass', url: 'https://goldbook.iupac.org/terms/view/R05271', publisher: 'International Union of Pure and Applied Chemistry', retrievedAt: '2026-10-29', license: 'citation_only' },
      { name: 'NIST SP 811, Guide for the Use of the International System of Units, section 8.4', url: 'https://physics.nist.gov/cuu/pdf/sp811.pdf', publisher: 'National Institute of Standards and Technology', retrievedAt: '2026-10-29', license: 'citation_only' },
      { name: 'CIAAW Abridged Standard Atomic Weights 2024', url: 'https://ciaaw.org/abridged-atomic-weights.htm', publisher: 'Commission on Isotopic Abundances and Atomic Weights', retrievedAt: '2026-10-29', license: 'citation_only' },
    ],
    status: 'verified',
    version: 2,
    author: 'NEB Notes Nepal Chemistry Editorial Team',
    verifiedBy: 'Curriculum and calculation review',
    lastUpdated: '2026-10-29',
    readTimeMinutes: 35,
  },
  {
    id: 'note-g11-chem-unit-2-stoichiometry',
    chapterId: 'g11-chem-stoich-practice',
    subjectId: 'g11-sci-chem',
    grade: '11',
    stream: 'science',
    unitNumber: 2,
    unitTitle: 'Stoichiometry',
    title: 'Stoichiometry',
    summary: 'Dalton’s theory, laws of chemical combination, gas-volume relationships, mole concept, reacting quantities, limiting reactants, yield and formula calculations.',
    introduction: 'This four-module study guide follows the Stoichiometry scope in the supplied Grade XI textbook excerpt and cross-checks its learning outcomes against the CDC secondary chemistry curriculum. Source inconsistencies are explained beside the affected answers.',
    lessonText: [
      ...CHEMISTRY_UNIT2_NOTES.map((section) => `${section.title}\n${section.body}`),
      ...CHEMISTRY_UNIT2_NUMERICALS.map((item) => `${item.number}\n${item.question}\n${item.solution}`),
      ...CHEMISTRY_UNIT2_MCQS.map((item) => `${item.question}\n${item.choices.join(' ')}\n${item.explanation}`),
      ...CHEMISTRY_UNIT2_TEXTBOOK_ANSWERS.map((item) => `${item.number}\n${item.question}\n${item.solution}`),
      ...CHEMISTRY_UNIT2_EXERCISES.map((item) => `${item.number}\n${item.question}\n${item.solution}`),
      ...CHEMISTRY_UNIT2_PDF_QUESTIONS.map((item) => `${item.number}\n${item.question}\n${item.solution}`),
      ...CHEMISTRY_UNIT2_HIGH_YIELD.map((item) => `${item.number}\n${item.question}\n${item.answer}`),
    ].join('\n\n'),
    sections: [],
    definitions: [
      { term: 'Stoichiometry', definition: 'Quantitative relationships among reactants and products in chemical reactions.' },
      { term: 'Mole', definition: 'Amount containing exactly 6.02214076 × 10²³ specified entities.' },
      { term: 'Limiting reactant', definition: 'Reactant consumed first, which determines the theoretical maximum product.' },
      { term: 'Theoretical yield', definition: 'Maximum product amount calculated from the limiting reactant.' },
      { term: 'Empirical formula', definition: 'Simplest whole-number ratio of atoms in a compound.' },
    ],
    formulas: [
      { name: 'Amount from mass', latex: 'n=m/M', explanation: 'm is sample mass and M is molar mass.', units: 'mol' },
      { name: 'Number of entities', latex: 'N=nN_A', explanation: 'Name the entities counted.', units: 'entities' },
      { name: 'School STP molar volume', latex: 'V=n(22.4\\,\\mathrm{L\\,mol^{-1}})', explanation: 'Use only for the textbook convention 0 °C and 1 atm.', units: 'L' },
      { name: 'Percentage yield', latex: '\\%yield=(actual/theoretical)\\times100\\%', explanation: 'Actual and theoretical quantities must use the same unit.', units: '%' },
    ],
    stepByStepExamples: [],
    quickRevisionPoints: [
      'Balance the equation before using its coefficient ratios.',
      'Convert to moles before comparing reactants or relating products.',
      'Equal gas volumes imply equal molecule counts only at the same temperature and pressure.',
      'Distinguish actual yield from theoretical yield.',
      'Percentage composition alone gives an empirical formula; molecular mass is needed for a molecular formula.',
    ],
    commonMistakesToAvoid: [
      { mistake: 'Treating equation coefficients as mass ratios.', correction: 'Use coefficients as mole or particle ratios, then convert with molar mass.', why: 'Different substances have different molar masses.' },
      { mistake: 'Calling 22.4 L mol⁻¹ universal.', correction: 'State the textbook reference conditions (0 °C, 1 atm).', why: 'Molar gas volume varies with temperature and pressure.' },
      { mistake: 'Assuming the smallest mass is limiting.', correction: 'Compare available moles divided by balanced coefficients.', why: 'Limiting status depends on stoichiometric proportions.' },
    ],
    keyGlossary: [
      { term: 'Avogadro constant', definition: 'Exactly 6.02214076 × 10²³ entities per mole.' },
      { term: 'Excess reactant', definition: 'Reactant remaining after the limiting reactant is consumed.' },
      { term: 'Actual yield', definition: 'Product amount obtained experimentally.' },
      { term: 'Molar mass', definition: 'Mass per mole of specified entities, commonly in g mol⁻¹.' },
    ],
    sourceReferences: [
      { name: 'CDC, Chemistry Grade 11, feedback edition 2081 landing page', url: 'https://moecdc.gov.np/content/602/chemistry-grade---11/', publisher: 'Curriculum Development Centre, Government of Nepal', retrievedAt: '2026-10-29', license: 'citation_only', notes: 'Official landing page accessible; downloadable textbook was not exposed by page extraction in this run.' },
      { name: 'CDC Secondary Level Curriculum 2078, Chemistry grades 11–12', url: 'https://moecdc.gov.np/storage/gallery/1674713459.pdf', publisher: 'Curriculum Development Centre, Government of Nepal', retrievedAt: '2026-10-29', license: 'public_curriculum', notes: 'Official indexed learning outcomes 2.1–2.8 cross-checked; direct PDF rendering was inaccessible.' },
      { name: 'Grade XI Chemistry textbook, Stoichiometry, supplied excerpt (book pp. 31–67)', url: 'https://moecdc.gov.np/content/602/chemistry-grade---11/', publisher: 'Curriculum Development Centre, Government of Nepal', retrievedAt: '2026-10-29', license: 'citation_only', notes: 'User-supplied PDF excerpt; not represented as downloaded from CDC in this task.' },
      { name: 'Stoichiometry Definition and Laws, supplied secondary notes PDF', url: 'https://nepalenotes.com/', publisher: 'User-provided study notes', retrievedAt: '2026-10-29', license: 'citation_only', notes: 'Compared as user-supplied material; no external site was visited.' },
      { name: 'IUPAC Gold Book: Stoichiometry', url: 'https://goldbook.iupac.org/terms/view/S06026', publisher: 'International Union of Pure and Applied Chemistry', retrievedAt: '2026-10-29', license: 'citation_only' },
      { name: 'NIST: SI units, amount of substance', url: 'https://www.nist.gov/pml/owm/si-units-amount-substance', publisher: 'National Institute of Standards and Technology', retrievedAt: '2026-10-29', license: 'citation_only' },
      { name: 'CIAAW Abridged Standard Atomic Weights 2024', url: 'https://ciaaw.org/abridged-atomic-weights.htm', publisher: 'Commission on Isotopic Abundances and Atomic Weights', retrievedAt: '2026-10-29', license: 'citation_only', notes: 'School rounded atomic masses are stated in lesson; standard weights used only to flag convention/rounding differences.' },
    ],
    status: 'verified',
    version: 1,
    author: 'NEB Notes Nepal Chemistry Editorial Team',
    verifiedBy: 'Curriculum and calculation review',
    lastUpdated: '2026-10-29',
    readTimeMinutes: 70,
  },
  {
    id: 'note-g11-chem-unit-7-gaseous-state',
    chapterId: 'g11-chem-unit-7-gaseous-state',
    subjectId: 'g11-sci-chem',
    grade: '11',
    stream: 'science',
    unitNumber: 7,
    unitTitle: 'States of Matter',
    title: 'States of Matter',
    summary:
      'Study particle behaviour in gases, liquids and solids, including gas laws, liquid properties, liquid crystals and crystal structure.',
    introduction:
      'This unit connects particle models in gases, liquids and solids to measurable properties. Gas laws describe how pressure, volume and temperature vary under controlled conditions; liquid properties reflect cohesion and mobility; solid structure depends on particle order.',
    lessonText: `## Learning goals
By the end of this lesson, you should be able to:
- state the conditions and equations for Boyle’s and Charles’s laws;
- convert Celsius temperatures to kelvin before substituting into gas-law equations;
- read and sketch the characteristic graphs;
- solve gas-law problems with consistent units and explain what the results mean.

## 1. Gas state and useful quantities
A gas has no fixed shape or volume; it expands to fill its container. Its particles are widely separated, move continuously and randomly, and are readily compressed compared with particles in a liquid or solid. Gases usually have low density and diffuse to form mixtures.

For a gas sample, the main state variables are pressure $P$, volume $V$, temperature $T$, and amount $n$. Pressure is force per area. Common pressure conversions are:
$$1\\,\\mathrm{atm}=760\\,\\mathrm{mmHg}=760\\,\\mathrm{Torr}=101325\\,\\mathrm{Pa}=1.01325\\,\\mathrm{bar}$$
The amount of gas in moles is $n=m/M$, where $m$ is the sample mass and $M$ is its molar mass. Always use temperature on the absolute scale:
$$T(\\mathrm{K})=t(^{\\circ}\\mathrm{C})+273.15$$
In many school calculations, $273$ is used as a rounded conversion. Use $273.15$ when the question expects greater precision.

At $273.15\\,\\mathrm{K}$ and $1\\,\\mathrm{atm}$, one mole of an ideal gas occupies about $22.4\\,\\mathrm{L}$. This is the conventional textbook STP value; at $1\\,\\mathrm{bar}$ the ideal molar volume is about $22.7\\,\\mathrm{L}$. State the reference pressure when using a quoted molar volume.

## 2. Boyle’s law: pressure and volume
**Statement.** For a fixed amount of gas at constant temperature, volume is inversely proportional to pressure:
$$V\\propto\\frac{1}{P}$$
Therefore,
$$PV=k$$
where $k$ is constant for that sample at that temperature. Between two states of the same sample:
$$P_1V_1=P_2V_2$$
If pressure increases, volume decreases in the same proportion, provided temperature and amount of gas do not change. A plot of $V$ against $P$ is a decreasing curve; a plot of $V$ against $1/P$ is a straight line through the origin. The product $PV$ remains constant on an isotherm.

**Why it matters.** When a flexible gas volume is exposed to lower external pressure, it can expand if temperature is approximately unchanged. At high altitude, the atmospheric pressure and oxygen partial pressure are lower; this makes oxygen uptake more difficult. Mountaineers may carry supplemental oxygen for that reason. A gas sample does not simply contain a smaller oxygen fraction at altitude: the important change is the lower partial pressure.

## 3. Charles’s law: volume and temperature
**Statement.** For a fixed amount of gas at constant pressure, volume is directly proportional to its absolute temperature:
$$V\\propto T \\qquad\\text{or}\\qquad \\frac{V}{T}=k$$
Thus, for two states at the same pressure:
$$\\frac{V_1}{T_1}=\\frac{V_2}{T_2}$$
Temperatures in this equation must be in kelvin. Using Celsius directly can give a wrong or even nonsensical result because Celsius zero is not the zero of the absolute temperature scale.

The familiar school derivation starts with a gas volume $V_0$ at $0^{\\circ}\\mathrm{C}$. Near this reference temperature, the volume change is approximately $V_0/273.15$ per Celsius degree at constant pressure. Therefore, at $t^{\\circ}\\mathrm{C}$:
$$V_t=V_0\\left(1+\\frac{t}{273.15}\\right)=V_0\\frac{t+273.15}{273.15}$$
Since $T=t+273.15$, this gives $V/T=V_0/273.15$ for the same sample and pressure. Extrapolating an ideal-gas line on a Celsius graph reaches zero volume at $-273.15^{\\circ}\\mathrm{C}$ (zero kelvin). This is a theoretical limit: real gases liquefy or solidify before a zero-volume state can be reached.

**Applications.** Air in a flexible balloon expands when warmed at approximately constant external pressure. A hot-air balloon rises because heating makes the air inside less dense than the surrounding cooler air at roughly similar pressure; buoyancy, rather than volume increase alone, explains the lift.

## 4. Combining the laws
For a fixed amount of gas, Boyle’s law gives $V\\propto 1/P$, while Charles’s law gives $V\\propto T$. Combining them:
$$V\\propto\\frac{T}{P} \\qquad\\Longrightarrow\\qquad \\frac{PV}{T}=k$$
Hence the combined gas equation is:
$$\\frac{P_1V_1}{T_1}=\\frac{P_2V_2}{T_2}$$
It applies when the amount of gas is unchanged. If the amount changes, use the ideal gas equation:
$$PV=nR_\\mathrm{u}T$$
Here $n$ is amount in moles and $R_\\mathrm{u}$ is the universal gas constant. For a sample of mass $m$, one may instead write $PV=mR_\\mathrm{s}T$, where $R_\\mathrm{s}$ is the gas-specific constant. Do not confuse $R_\\mathrm{s}$ with the universal constant.

Useful values of the universal gas constant are:
| Value | Units |
|---|---|
| 8.314 J mol⁻¹ K⁻¹ | SI units |
| 0.08206 L atm mol⁻¹ K⁻¹ | litre–atmosphere units |
| 1.987 cal mol⁻¹ K⁻¹ | calorie units |
| 8.314 × 10⁷ erg mol⁻¹ K⁻¹ | cgs energy units |
The unit is energy per mole per kelvin. $R_\\mathrm{u}$ is a proportionality constant in the ideal-gas equation; it is not itself a molar heat capacity.

## 5. Worked examples

### Example 1: Cooling chlorine at constant pressure
**Problem.** A $600\\,\\mathrm{mL}$ sample of chlorine at $27^{\\circ}\\mathrm{C}$ is cooled to $-23^{\\circ}\\mathrm{C}$ at the same pressure. Find the contraction in volume.

**Given:** $V_1=600\\,\\mathrm{mL}$, $T_1=300.15\\,\\mathrm{K}$, $T_2=250.15\\,\\mathrm{K}$.

Using Charles’s law:
$$V_2=V_1\\frac{T_2}{T_1}=600\\times\\frac{250.15}{300.15}=499.9\\,\\mathrm{mL}$$
Contraction $=V_1-V_2=100.1\\,\\mathrm{mL}$, or about $100\\,\\mathrm{mL}$ to three significant figures.

### Example 2: Boyle’s law with pressure in mmHg
**Problem.** A gas occupies $50\\,\\mathrm{cm^3}$ at $730\\,\\mathrm{mmHg}$ and $20^{\\circ}\\mathrm{C}$. Find its volume at $650\\,\\mathrm{mmHg}$ if temperature is unchanged.

$$V_2=\\frac{P_1V_1}{P_2}=\\frac{730\\times50}{650}=56.2\\,\\mathrm{cm^3}$$

### Example 3: Transferring gas to a larger vessel
**Problem.** Gas in a $1500\\,\\mathrm{cm^3}$ vessel at $1\\,\\mathrm{atm}$ is transferred at the same temperature into a $2500\\,\\mathrm{cm^3}$ vessel. Find the final pressure.

$$P_2=\\frac{P_1V_1}{V_2}=1\\times\\frac{1500}{2500}=0.600\\,\\mathrm{atm}$$
In mmHg, $P_2=0.600\\times760=456\\,\\mathrm{mmHg}$.

### Example 4: A one-degree temperature change near zero Celsius
**Problem.** A gas occupies $273\\,\\mathrm{mL}$ at $0^{\\circ}\\mathrm{C}$. Find the volume at $1^{\\circ}\\mathrm{C}$ and at $-1^{\\circ}\\mathrm{C}$, at constant pressure.

Using the rounded school conversion $T=273+t$:
$$V_{1^{\\circ}C}=273\\times\\frac{274}{273}=274\\,\\mathrm{mL}$$
$$V_{-1^{\\circ}C}=273\\times\\frac{272}{273}=272\\,\\mathrm{mL}$$

### Example 5: Heating at constant pressure
**Problem.** A $2.00\\,\\mathrm{L}$ sample is heated from $10^{\\circ}\\mathrm{C}$ to $50^{\\circ}\\mathrm{C}$ at constant pressure.

$$V_2=2.00\\times\\frac{323.15}{283.15}=2.28\\,\\mathrm{L}$$

### Example 6: Cooling nitrogen at constant pressure
**Problem.** A $150\\,\\mathrm{mL}$ nitrogen sample at $25^{\\circ}\\mathrm{C}$ is cooled to $10^{\\circ}\\mathrm{C}$ at constant pressure.

$$V_2=150\\times\\frac{283.15}{298.15}=142.5\\,\\mathrm{mL}$$
The source gives a result near $142.44$ but labels it litres. The numerical value is in millilitres because the starting volume is in millilitres; the litre label is an error.

## 6. Practice questions with answers
These are practice questions adapted from the supplied lesson; they are not claimed to be official NEB examination questions.

1. **Why do gases spread through a container instead of settling at its bottom?** Gas particles are in continuous random motion and diffuse through the available space. Gravity has only a small effect on ordinary small gas samples.
2. **Why may a flexible balloon expand as external pressure falls?** If temperature and gas amount remain nearly fixed, Boyle’s law predicts a larger volume at lower pressure. A real balloon’s elasticity also affects its final volume.
3. **What temperature does a Charles’s-law volume–temperature line approach at zero volume?** Its ideal-gas extrapolation reaches $0\\,\\mathrm{K}$, equal to $-273.15^{\\circ}\\mathrm{C}$.
4. **A gas at $2.0\\,\\mathrm{L}$ is warmed from $10^{\\circ}\\mathrm{C}$ to $50^{\\circ}\\mathrm{C}$ at constant pressure. What is its new volume?** About $2.28\\,\\mathrm{L}$.
5. **A gas occupies $100\\,\\mathrm{mL}$ at $800\\,\\mathrm{mmHg}$. What volume will it occupy at $1000\\,\\mathrm{mmHg}$ at the same temperature?** $V_2=(800\\times100)/1000=80\\,\\mathrm{mL}$.

### Quick review from the wider Gaseous State unit
The supplied source also lists questions on topics beyond Boyle’s and Charles’s laws. These belong to other parts of the CDC Gaseous State unit:
- **Dalton’s law:** for a mixture of non-reacting ideal gases, total pressure equals the sum of their partial pressures, $P_\\mathrm{total}=\\sum_i P_i$.
- **Diffusion:** Graham’s law gives $r_1/r_2=\\sqrt{M_2/M_1}$ under the same conditions; hydrogen therefore diffuses about four times as fast as oxygen ($\\sqrt{32/2}=4$).
- **Gas collected over water:** the dry-gas pressure is $P_\\mathrm{dry}=P_\\mathrm{total}-P_\\mathrm{H_2O}$.
- **Density from the ideal-gas equation:** $d=PM/(R_\\mathrm{u}T)$ for molar mass $M$; at the same pressure and temperature, density is proportional to molar mass.
- **Ideal-gas behavior:** the model assumes negligible particle volume and negligible intermolecular attraction; real gases approach it most closely at low pressure and high temperature.
- **Kinetic model:** gas particles move randomly; their collisions are elastic; particle volume and attractions are neglected in the ideal model; average translational kinetic energy is proportional to kelvin temperature.

## 7. Common mistakes
- **Using Celsius in a gas-law ratio:** convert every temperature to kelvin first.
- **Changing more than one condition without using the combined equation:** identify which variables are fixed before choosing a law.
- **Mixing units:** pressure units may be any consistent set in a ratio, but report the requested unit; use SI or compatible units with $R_\\mathrm{u}$.
- **Calling $-273.15^{\\circ}\\mathrm{C}$ an attainable zero-volume state:** it is the ideal-gas extrapolation to absolute zero.
- **Losing the volume unit in a numerical answer:** carry the unit through each line and check that it matches the initial and requested quantities.

## Revision summary
$$\\begin{aligned}
\\text{Boyle (fixed }n,T):&\\quad PV=k,\\quad P_1V_1=P_2V_2\\\\
\\text{Charles (fixed }n,P):&\\quad V/T=k,\\quad V_1/T_1=V_2/T_2\\\\
\\text{Combined law (fixed }n):&\\quad P_1V_1/T_1=P_2V_2/T_2\\\\
\\text{Ideal gas:}&\\quad PV=nR_\\mathrm{u}T
\\end{aligned}$$
Always use kelvin in temperature ratios and check the final unit.

**Source note.** This original study guide is based on the user-supplied lesson PDF (Gaseous State: Boyle’s and Charles’s Laws, dated 6 May 2021) and aligned to CDC Chemistry curriculum item 7.1.2.1. The CDC Grade 11 Chemistry page identifies the 2081 feedback edition, but its textbook contents were not accessible for page-by-page comparison in this session. The supplied text has been reorganized and corrected, not reproduced verbatim.`,
    isPrescribedText: false,
    mainThemes: [
      'Boyle’s law connects pressure and volume for a fixed amount of gas at constant temperature.',
      'Charles’s law connects volume and absolute temperature for a fixed amount of gas at constant pressure.',
      'The combined gas equation applies when the amount of gas stays fixed; all temperature ratios use kelvin.',
      'Graphs and units help check whether a calculation and its physical meaning are reasonable.',
    ],
    sections: [
      {
        heading: 'Boyle’s and Charles’s laws',
        content: 'For a fixed amount of gas, Boyle’s law applies at constant temperature and Charles’s law applies at constant pressure. The full explanation, diagrams, examples, and practice answers are in the lesson reading above.',
      },
    ],
    definitions: [
      { term: 'Boyle’s law', definition: 'For a fixed amount of gas at constant temperature, pressure multiplied by volume is constant: PV = k.' },
      { term: 'Charles’s law', definition: 'For a fixed amount of gas at constant pressure, volume is directly proportional to absolute temperature: V/T = k.' },
      { term: 'Absolute temperature', definition: 'Temperature measured from absolute zero on the kelvin scale; T(K) = t(°C) + 273.15.' },
      { term: 'Universal gas constant', definition: 'The proportionality constant Rᵤ in PV = nRᵤT; its SI value is about 8.314 J mol⁻¹ K⁻¹.' },
    ],
    formulas: [
      { name: 'Boyle’s law', latex: 'P_1V_1=P_2V_2', explanation: 'Fixed amount of gas at constant temperature.' },
      { name: 'Charles’s law', latex: '\\frac{V_1}{T_1}=\\frac{V_2}{T_2}', explanation: 'Fixed amount of gas at constant pressure; T is in kelvin.' },
      { name: 'Combined gas equation', latex: '\\frac{P_1V_1}{T_1}=\\frac{P_2V_2}{T_2}', explanation: 'Fixed amount of gas; T is in kelvin.' },
      { name: 'Ideal gas equation', latex: 'PV=nR_\\mathrm{u}T', explanation: 'Relates pressure, volume, amount, and absolute temperature.' },
    ],
    stepByStepExamples: [
      {
        problemStatement: 'A 600 mL chlorine sample at 27 °C is cooled to −23 °C at constant pressure. Find its contraction.',
        given: ['V₁ = 600 mL', 'T₁ = 300.15 K', 'T₂ = 250.15 K'],
        toFind: 'Contraction in volume',
        formulaUsed: 'V₁/T₁ = V₂/T₂',
        solutionSteps: ['V₂ = 600 × 250.15/300.15 = 499.9 mL.', 'Contraction = 600 − 499.9 = 100.1 mL.'],
        finalAnswer: 'The contraction is about 100 mL (100.1 mL using 273.15 K conversion).',
      },
      {
        problemStatement: 'A sample occupies 50 cm³ at 730 mmHg. Find its volume at 650 mmHg and constant temperature.',
        given: ['P₁ = 730 mmHg', 'V₁ = 50 cm³', 'P₂ = 650 mmHg'],
        toFind: 'V₂',
        formulaUsed: 'P₁V₁ = P₂V₂',
        solutionSteps: ['V₂ = P₁V₁/P₂.', 'V₂ = (730 × 50)/650 = 56.15 cm³.'],
        finalAnswer: 'V₂ ≈ 56.2 cm³.',
      },
      {
        problemStatement: 'A 150 mL nitrogen sample at 25 °C is cooled to 10 °C at constant pressure.',
        given: ['V₁ = 150 mL', 'T₁ = 298.15 K', 'T₂ = 283.15 K'],
        toFind: 'V₂',
        formulaUsed: 'V₁/T₁ = V₂/T₂',
        solutionSteps: ['V₂ = 150 × 283.15/298.15.', 'V₂ = 142.45 mL.'],
        finalAnswer: 'V₂ ≈ 142.5 mL; the source’s “lit” unit is incorrect.',
      },
    ],
    quickRevisionPoints: [
      'Boyle: P₁V₁ = P₂V₂ when amount and temperature are fixed.',
      'Charles: V₁/T₁ = V₂/T₂ when amount and pressure are fixed; T must be in kelvin.',
      'For a fixed amount of gas, P₁V₁/T₁ = P₂V₂/T₂.',
      'The ideal-gas line extrapolates to zero volume at 0 K, not at an attainable gas state.',
    ],
    commonMistakesToAvoid: [
      { mistake: 'Substituting Celsius temperatures directly into V₁/T₁ = V₂/T₂.', correction: 'Convert each Celsius value to kelvin before calculation.', why: 'Charles’s law uses absolute temperature; Celsius ratios do not preserve proportionality.' },
      { mistake: 'Reporting 142.44 L when the initial nitrogen volume is 150 mL.', correction: 'Keep the result in millilitres: approximately 142.5 mL.', why: 'The volume ratio gives a result in the same unit as the initial volume.' },
      { mistake: 'Applying Boyle’s law while temperature changes.', correction: 'Use the combined gas equation when both pressure and temperature change.', why: 'Boyle’s law requires constant temperature.' },
    ],
    keyGlossary: [
      { term: 'Isotherm', definition: 'A curve or process at constant temperature.' },
      { term: 'STP', definition: 'A stated standard reference condition; always check which pressure convention is being used.' },
      { term: 'Partial pressure', definition: 'The pressure contributed by one gas in a mixture.' },
    ],
    sourceReferences: [
      {
        name: 'User-supplied PDF: “Gaseous State—Boyle’s and Charless Laws” (NEB Grade 11 Physical Chemistry, 6 May 2021)',
        url: 'https://sajhanotes.com/gaseous-state',
        publisher: 'Sajha Notes (PDF supplied by the user)',
        retrievedAt: '2026-10-29',
        license: 'citation_only',
        notes: 'Used only as the user-provided source file; the website was not accessed. Content has been transformed and corrected in original wording.',
      },
      {
        name: 'Optional Chemistry, Grade 11 (feedback edition 2081)',
        url: 'https://moecdc.gov.np/content/602/chemistry-grade---11/',
        publisher: 'Curriculum Development Center Nepal',
        retrievedAt: '2026-10-29',
        license: 'public_curriculum',
        notes: 'The official page exposes the textbook title and edition, but not readable textbook pages in this session.',
      },
      {
        name: 'Secondary Level Curriculum, Chemistry, Unit 7: States of Matter',
        url: 'https://moecdc.gov.np/storage/gallery/1674713056.pdf',
        publisher: 'Curriculum Development Center Nepal',
        retrievedAt: '2026-10-29',
        license: 'public_curriculum',
        notes: 'The indexed official curriculum lists Gaseous State topic 7.1.2.1 as Boyle’s law and Charles’s law. Direct PDF retrieval returned 404, so the full PDF could not be inspected here.',
      },
    ],
    status: 'needs_review',
    version: 1,
    author: 'NEB Notes Nepal Editorial Team',
    lastUpdated: '2026-10-29',
    readTimeMinutes: 16,
  },

  // =========================================================================
  // 1. PHYSICS - Vectors (g11-phy-c02)
  // =========================================================================
  {
    id: 'note-g11-phy-c02',
    chapterId: 'g11-phy-c02',
    subjectId: 'g11-sci-physics',
    grade: '11',
    stream: 'science',
    title: 'Vectors: Addition, Resolution, Scalar & Vector Products',
    summary:
      'Master vector representations, triangle & parallelogram laws of vector addition, rectangular resolution in 2D and 3D space, scalar dot product, and vector cross product with physical interpretations.',
    introduction:
      'In NEB Grade 11 Physics under the Mechanics content area, vector analysis serves as the mathematical language of mechanics, kinematics, and electromagnetism. Scalars possess only magnitude, whereas vectors possess both magnitude and direction and obey specific geometric laws of addition.',
    sections: [
      {
        heading: 'Parallelogram Law of Vector Addition',
        content:
          'If two vectors $\\vec{P}$ and $\\vec{Q}$ acting simultaneously at a point are represented in magnitude and direction by two adjacent sides of a parallelogram drawn from a common point, their resultant $\\vec{R}$ is represented completely by the diagonal of the parallelogram passing through that point.\n\n' +
          'Let the angle between $\\vec{P}$ and $\\vec{Q}$ be $\\theta$. By dropping a perpendicular from the tip of the diagonal onto the extended base:\n\n' +
          '$$R = \\sqrt{P^2 + Q^2 + 2PQ\\cos\\theta}$$\n\n' +
          'The direction $\\alpha$ of the resultant $\\vec{R}$ with respect to vector $\\vec{P}$ is given by:\n\n' +
          '$$\\tan\\alpha = \\frac{Q\\sin\\theta}{P + Q\\cos\\theta}$$\n\n' +
          'Special cases:\n' +
          '1. Parallel vectors ($\\theta = 0^\\circ$): $R_{\\max} = P + Q$.\n' +
          '2. Antiparallel vectors ($\\theta = 180^\\circ$): $R_{\\min} = |P - Q|$.\n' +
          '3. Orthogonal vectors ($\\theta = 90^\\circ$): $R = \\sqrt{P^2 + Q^2}$ and $\\tan\\alpha = Q/P$.',
        callout: {
          type: 'tip',
          title: 'NEB Board Exam Caution',
          text: 'Do not forget to state both magnitude AND direction when asked to find the resultant vector in numerical questions.',
        },
      },
      {
        heading: 'Scalar (Dot) Product of Two Vectors',
        content:
          'The scalar product of two vectors $\\vec{A}$ and $\\vec{B}$ is defined as the product of their magnitudes and the cosine of the angle $\\theta$ between them:\n\n' +
          '$$\\vec{A} \\cdot \\vec{B} = AB\\cos\\theta$$\n\n' +
          'In Cartesian component form where $\\vec{A} = A_x\\hat{i} + A_y\\hat{j} + A_z\\hat{k}$ and $\\vec{B} = B_x\\hat{i} + B_y\\hat{j} + B_z\\hat{k}$:\n\n' +
          '$$\\vec{A} \\cdot \\vec{B} = A_x B_x + A_y B_y + A_z B_z$$\n\n' +
          'Key Properties:\n' +
          '- Commutative: $\\vec{A} \\cdot \\vec{B} = \\vec{B} \\cdot \\vec{A}$.\n' +
          '- Condition of orthogonality: Two non-zero vectors are perpendicular if and only if $\\vec{A} \\cdot \\vec{B} = 0$.\n' +
          '- Work done by a force: $W = \\vec{F} \\cdot \\vec{s} = F s\\cos\\theta$.',
      },
      {
        heading: 'Vector (Cross) Product of Two Vectors',
        content:
          'The vector product of $\\vec{A}$ and $\\vec{B}$ is a vector whose magnitude equals $AB\\sin\\theta$ and whose direction is perpendicular to the plane containing $\\vec{A}$ and $\\vec{B}$ given by the right-hand thumb rule:\n\n' +
          '$$\\vec{A} \\times \\vec{B} = (AB\\sin\\theta)\\hat{n}$$\n\n' +
          'In determinant form:\n\n' +
          '$$\\vec{A} \\times \\vec{B} = \\begin{vmatrix} \\hat{i} & \\hat{j} & \\hat{k} \\\\ A_x & A_y & A_z \\\\ B_x & B_y & B_z \\end{vmatrix} = (A_y B_z - A_z B_y)\\hat{i} - (A_x B_z - A_z B_x)\\hat{j} + (A_x B_y - A_y B_x)\\hat{k}$$\n\n' +
          'Properties:\n' +
          '- Anti-commutative: $\\vec{A} \\times \\vec{B} = -(\\vec{B} \\times \\vec{A})$.\n' +
          '- Condition of collinearity: $\\vec{A} \\times \\vec{B} = \\vec{0}$.\n' +
          '- Geometrical significance: $|\\vec{A} \\times \\vec{B}|$ represents the area of the parallelogram formed by $\\vec{A}$ and $\\vec{B}$.',
      },
    ],
    definitions: [
      {
        term: 'Unit Vector',
        nepaliTerm: 'एकाइ भ्याक्टर',
        definition:
          'A vector of unit magnitude whose sole purpose is to specify a direction in space: $\\hat{A} = \\frac{\\vec{A}}{|\\vec{A}|}$.',
      },
      {
        term: 'Orthogonal Vectors',
        nepaliTerm: 'लम्ब भ्याक्टरहरू',
        definition: 'Two vectors situated at an angle of $90^\\circ$ whose scalar dot product is identically zero.',
      },
    ],
    formulas: [
      {
        name: 'Resultant Magnitude',
        latex: 'R = \\sqrt{P^2 + Q^2 + 2PQ\\cos\\theta}',
        explanation: 'Magnitude of resultant of two vectors inclined at angle θ',
        units: 'N, m/s, or appropriate vector unit',
      },
      {
        name: 'Angle of Resultant',
        latex: '\\tan\\alpha = \\frac{Q\\sin\\theta}{P + Q\\cos\\theta}',
        explanation: 'Direction of resultant with respect to vector P',
      },
      {
        name: 'Dot Product',
        latex: '\\vec{A} \\cdot \\vec{B} = A_x B_x + A_y B_y + A_z B_z',
        explanation: 'Cartesian expansion of scalar product',
      },
    ],
    stepByStepExamples: [
      {
        problemStatement:
          'Two forces of $30\\text{ N}$ and $40\\text{ N}$ act at an angle of $60^\\circ$. Find the magnitude and direction of their resultant with respect to the $30\\text{ N}$ force.',
        given: ['P = 30 N', 'Q = 40 N', 'θ = 60° (cos 60° = 0.5, sin 60° = √3/2 ≈ 0.866)'],
        toFind: 'Resultant magnitude R and direction angle α',
        formulaUsed: 'R = √(P² + Q² + 2PQ cos θ) and tan α = (Q sin θ) / (P + Q cos θ)',
        solutionSteps: [
          'Calculate R² = 30² + 40² + 2(30)(40)cos 60°',
          'R² = 900 + 1600 + 2400(0.5) = 2500 + 1200 = 3700',
          'R = √3700 ≈ 60.83 N',
          'Calculate tan α = (40 × 0.866) / (30 + 40 × 0.5) = 34.64 / 50 = 0.6928',
          'α = arctan(0.6928) ≈ 34.71°',
        ],
        finalAnswer: 'Resultant force R ≈ 60.83 N at an angle of 34.71° to the 30 N force.',
      },
    ],
    quickRevisionPoints: [
      'Scalar product is maximum when vectors are parallel (θ = 0°) and zero when perpendicular (θ = 90°).',
      'Vector product is zero when vectors are parallel (θ = 0° or 180°) and maximum when perpendicular (θ = 90°).',
      'Cross product obeys anti-commutativity: A × B = - (B × A).',
      'Area of triangle formed by adjacent vectors A and B is (1/2)|A × B|.',
    ],
    commonMistakesToAvoid: [
      {
        mistake: 'Treating the cross product result as a scalar magnitude.',
        correction: 'Cross product is a vector quantity with direction determined by the right hand rule.',
        why: 'Forgetting the unit normal vector n^ produces a dimensional mismatch in physical derivations.',
      },
    ],
    keyGlossary: [
      { term: 'Collinear Vectors', definition: 'Vectors acting along the same line or parallel lines.' },
      { term: 'Coplanar Vectors', definition: 'Vectors located within the same geometric plane.' },
    ],
    sourceReferences: [
      {
        name: 'CDC Grade 11 Physics Curriculum & Specification Grid',
        url: 'http://lib.moecdc.gov.np/elibrary/pages/download.php?direct=1&noattach=true&ref=9701&ext=pdf&k=',
        retrievedAt: '2026-10-23',
        license: 'public_curriculum',
      },
    ],
    status: 'verified',
    version: 1,
    author: 'NEB Physics Subject Specialist',
    lastUpdated: '2026-10-23',
    readTimeMinutes: 20,
  },

  // =========================================================================
  // 2. PHYSICS - Kinematics & Projectile Motion (g11-phy-c03)
  // =========================================================================
  {
    id: 'note-g11-phy-c03',
    chapterId: 'g11-phy-c03',
    subjectId: 'g11-sci-physics',
    grade: '11',
    stream: 'science',
    title: 'Kinematics: Projectile Motion Derivations & Trajectory',
    summary:
      'Rigorous derivation of oblique projectile trajectory, parabolic path equation, time of flight, maximum height, horizontal range, and condition for maximum range.',
    introduction:
      'A projectile is any object thrown into space upon which the only acting force is gravity (neglecting air resistance). Under CDC Grade 11 Physics, motion in a vertical plane is resolved into two independent orthogonal motions: uniform horizontal velocity and uniformly accelerated vertical motion.',
    sections: [
      {
        heading: 'Oblique Projectile Motion: Path of a Parabola',
        content:
          'Suppose a body is projected with an initial velocity $u$ at an angle $\\theta$ with the horizontal.\n\n' +
          '1. Horizontal component of velocity: $u_x = u\\cos\\theta$, with horizontal acceleration $a_x = 0$.\n' +
          '2. Vertical component of velocity: $u_y = u\\sin\\theta$, with vertical acceleration $a_y = -g$.\n\n' +
          'Horizontal displacement after time $t$:\n' +
          '$$x = u_x t = (u\\cos\\theta) t \\implies t = \\frac{x}{u\\cos\\theta}$$\n\n' +
          'Vertical displacement after time $t$:\n' +
          '$$y = u_y t - \\frac{1}{2}gt^2 = (u\\sin\\theta) t - \\frac{1}{2}gt^2$$\n\n' +
          'Substituting for $t$:\n' +
          '$$y = (u\\sin\\theta)\\left(\\frac{x}{u\\cos\\theta}\\right) - \\frac{1}{2}g\\left(\\frac{x}{u\\cos\\theta}\\right)^2$$\n\n' +
          '$$y = x\\tan\\theta - \\frac{g}{2u^2\\cos^2\\theta}x^2$$\n\n' +
          'This is of the form $y = Ax - Bx^2$, which represents the equation of a parabola opening downwards. Hence, the trajectory of a projectile is parabolic.',
      },
      {
        heading: 'Derivations of Time of Flight, Maximum Height, and Range',
        content:
          '**1. Time of Flight ($T$):**\n' +
          'When the projectile returns to the ground, total vertical displacement $y = 0$:\n' +
          '$$0 = (u\\sin\\theta)T - \\frac{1}{2}gT^2 \\implies T\\left(u\\sin\\theta - \\frac{1}{2}gT\\right) = 0$$\n' +
          'Since $T \\ne 0$:\n' +
          '$$T = \\frac{2u\\sin\\theta}{g}$$\n\n' +
          '**2. Maximum Height ($H$):**\n' +
          'At maximum height, the vertical velocity becomes zero ($v_y = 0$):\n' +
          '$$v_y^2 = u_y^2 - 2gH \\implies 0 = (u\\sin\\theta)^2 - 2gH$$\n' +
          '$$H = \\frac{u^2\\sin^2\\theta}{2g}$$\n\n' +
          '**3. Horizontal Range ($R$):**\n' +
          'Horizontal range is the horizontal distance travelled during the time of flight $T$:\n' +
          '$$R = u_x \\times T = (u\\cos\\theta)\\left(\\frac{2u\\sin\\theta}{g}\\right) = \\frac{u^2 (2\\sin\\theta\\cos\\theta)}{g}$$\n' +
          '$$R = \\frac{u^2\\sin 2\\theta}{g}$$\n\n' +
          '**Condition for Maximum Range:**\n' +
          '$R$ is maximum when $\\sin 2\\theta = 1 \\implies 2\\theta = 90^\\circ \\implies \\theta = 45^\\circ$.\n' +
          '$$R_{\\max} = \\frac{u^2}{g}$$\n' +
          'Also, for any complementary angles $\\theta$ and $(90^\\circ - \\theta)$, the horizontal ranges are identical.',
      },
    ],
    definitions: [
      {
        term: 'Trajectory',
        nepaliTerm: 'प्रक्षेप्य पथ',
        definition: 'The curved geometric path traced out by a projectile in space under gravitational acceleration.',
      },
    ],
    formulas: [
      { name: 'Time of Flight', latex: 'T = \\frac{2u\\sin\\theta}{g}', explanation: 'Total airborne duration' },
      { name: 'Maximum Height', latex: 'H = \\frac{u^2\\sin^2\\theta}{2g}', explanation: 'Peak vertical altitude' },
      { name: 'Horizontal Range', latex: 'R = \\frac{u^2\\sin 2\\theta}{g}', explanation: 'Maximum horizontal reach' },
    ],
    stepByStepExamples: [
      {
        problemStatement:
          'A cricket ball is thrown with a velocity of $28\\text{ m/s}$ at an angle of $30^\\circ$ with the horizontal ($g = 9.8\\text{ m/s}^2$). Calculate: (a) Maximum height reached, (b) Time taken to return to the same level, (c) Distance from thrower to where ball lands.',
        given: ['u = 28 m/s', 'θ = 30° (sin 30° = 0.5, sin 60° = 0.866)', 'g = 9.8 m/s²'],
        toFind: 'H, T, R',
        formulaUsed: 'H = u² sin²θ / (2g), T = 2u sin θ / g, R = u² sin 2θ / g',
        solutionSteps: [
          'H = (28)² × (0.5)² / (2 × 9.8) = (784 × 0.25) / 19.6 = 196 / 19.6 = 10 m',
          'T = (2 × 28 × 0.5) / 9.8 = 28 / 9.8 ≈ 2.86 s',
          'R = (28)² × sin 60° / 9.8 = (784 × 0.866) / 9.8 = 678.96 / 9.8 ≈ 69.28 m',
        ],
        finalAnswer: '(a) Maximum height H = 10 m, (b) Time of flight T ≈ 2.86 s, (c) Range R ≈ 69.28 m.',
      },
    ],
    quickRevisionPoints: [
      'Horizontal acceleration is zero throughout flight in the absence of air resistance.',
      'At the highest point, speed is not zero; it is equal to u cos θ.',
      'Two angles θ and 90° - θ give the exact same range for a given velocity.',
      'When θ = 45°, R_max = 4H.',
    ],
    commonMistakesToAvoid: [
      {
        mistake: 'Assuming the velocity of a projectile at its peak altitude is zero.',
        correction: 'Only the vertical component v_y = 0; horizontal component v_x = u cos θ remains constant.',
        why: 'Kinetic energy at maximum height is (1/2)m(u cos θ)², not zero.',
      },
    ],
    keyGlossary: [{ term: 'Time of Flight', definition: 'The total time elapsed between launch and impact.' }],
    sourceReferences: [
      {
        name: 'CDC Grade 11 Physics Curriculum',
        url: 'http://lib.moecdc.gov.np/elibrary/pages/download.php?direct=1&noattach=true&ref=9701&ext=pdf&k=',
        retrievedAt: '2026-10-23',
        license: 'public_curriculum',
      },
    ],
    status: 'verified',
    version: 1,
    author: 'NEB Physics Subject Specialist',
    lastUpdated: '2026-10-23',
    readTimeMinutes: 22,
  },

  // =========================================================================
  // 3. MATHEMATICS - Pair of Straight Lines (g11-mat-c09)
  // =========================================================================
  {
    id: 'note-g11-mat-c09',
    chapterId: 'g11-mat-c09',
    subjectId: 'g11-sci-math',
    grade: '11',
    stream: 'science',
    title: 'Pair of Straight Lines: Homogeneous Equations & Angle Bisectors',
    summary:
      'Comprehensive study of second-degree homogeneous equations ax² + 2hxy + by² = 0, angle between two lines, condition for perpendicularity and coincidence, and combined equation of angle bisectors.',
    introduction:
      'In NEB Grade 11 Mathematics under Coordinate Geometry, a homogeneous quadratic equation in $x$ and $y$ represents a pair of straight lines passing through the origin. This forms an essential algebraic bridge between linear geometry and conics.',
    sections: [
      {
        heading: 'Homogeneous Equation of Degree Two',
        content:
          'The general homogeneous equation of second degree in $x$ and $y$ is:\n\n' +
          '$$ax^2 + 2hxy + by^2 = 0$$\n\n' +
          'Dividing by $x^2$ (assuming $x \\ne 0$):\n' +
          '$$b\\left(\\frac{y}{x}\\right)^2 + 2h\\left(\\frac{y}{x}\\right) + a = 0$$\n\n' +
          'Putting $m = \\frac{y}{x}$ gives the quadratic equation in slope $m$:\n' +
          '$$bm^2 + 2hm + a = 0$$\n\n' +
          'If $m_1$ and $m_2$ are the roots (representing slopes of lines $y = m_1 x$ and $y = m_2 x$):\n' +
          '$$m_1 + m_2 = -\\frac{2h}{b}$$\n' +
          '$$m_1 m_2 = \\frac{a}{b}$$',
      },
      {
        heading: 'Angle Between the Pair of Lines',
        content:
          'Let $\\theta$ be the angle between the lines with slopes $m_1$ and $m_2$:\n\n' +
          '$$\\tan\\theta = \\pm \\frac{m_1 - m_2}{1 + m_1 m_2} = \\pm \\frac{\\sqrt{(m_1 + m_2)^2 - 4m_1 m_2}}{1 + m_1 m_2}$$\n\n' +
          'Substituting the values of sum and product of slopes:\n' +
          '$$\\tan\\theta = \\pm \\frac{\\sqrt{\\left(-\\frac{2h}{b}\\right)^2 - 4\\left(\\frac{a}{b}\\right)}}{1 + \\frac{a}{b}} = \\pm \\frac{\\sqrt{\\frac{4h^2 - 4ab}{b^2}}}{\\frac{a + b}{b}}$$\n\n' +
          '$$\\tan\\theta = \\pm \\frac{2\\sqrt{h^2 - ab}}{a + b}$$\n\n' +
          '**Conditions:**\n' +
          '1. **Lines are Perpendicular ($\\theta = 90^\\circ$):**\n' +
          '$\\tan 90^\\circ = \\infty \\implies a + b = 0$, i.e., $\\text{Coefficient of } x^2 + \\text{Coefficient of } y^2 = 0$.\n\n' +
          '2. **Lines are Coincident ($\\theta = 0^\\circ$):**\n' +
          '$\\tan 0^\\circ = 0 \\implies h^2 - ab = 0 \\implies h^2 = ab$.',
      },
      {
        heading: 'Combined Equation of Angle Bisectors',
        content:
          'The combined equation of the bisectors of angles between the lines $ax^2 + 2hxy + by^2 = 0$ is:\n\n' +
          '$$\\frac{x^2 - y^2}{a - b} = \\frac{xy}{h}$$\n\n' +
          'Notice that the sum of coefficients of $x^2$ and $y^2$ in this bisector equation is:\n' +
          '$h - (-h) = 0$, which proves that the two angle bisectors are always perpendicular to each other.',
      },
    ],
    definitions: [
      {
        term: 'Homogeneous Equation',
        nepaliTerm: 'समघाती समीकरण',
        definition: 'An algebraic equation where every term has the exact same degree.',
      },
    ],
    formulas: [
      {
        name: 'Angle between Lines',
        latex: '\\tan\\theta = \\pm \\frac{2\\sqrt{h^2 - ab}}{a + b}',
        explanation: 'For ax² + 2hxy + by² = 0',
      },
      {
        name: 'Angle Bisectors',
        latex: '\\frac{x^2 - y^2}{a - b} = \\frac{xy}{h}',
        explanation: 'Joint equation of perpendicular angle bisectors',
      },
    ],
    stepByStepExamples: [
      {
        problemStatement:
          'Find the acute angle between the pair of straight lines represented by $2x^2 + 7xy + 3y^2 = 0$.',
        given: ['a = 2', '2h = 7 => h = 7/2 = 3.5', 'b = 3'],
        toFind: 'Acute angle θ between the lines',
        formulaUsed: 'tan θ = [2√(h² - ab)] / (a + b)',
        solutionSteps: [
          'Calculate h² - ab = (7/2)² - (2)(3) = 49/4 - 6 = 25/4',
          'Calculate numerator: 2√(25/4) = 2 × (5/2) = 5',
          'Calculate denominator: a + b = 2 + 3 = 5',
          'tan θ = 5 / 5 = 1',
          'θ = arctan(1) = 45°',
        ],
        finalAnswer: 'The acute angle between the pair of lines is 45° (or π/4 radians).',
      },
    ],
    quickRevisionPoints: [
      'ax² + 2hxy + by² = 0 always passes through origin (0, 0).',
      'If a + b = 0, lines are mutually perpendicular.',
      'If h² = ab, lines are coincident (real and coincident).',
      'If h² < ab, lines are imaginary.',
    ],
    commonMistakesToAvoid: [
      {
        mistake: 'Taking 2h as h directly when identifying coefficients.',
        correction: 'Always divide the coefficient of xy by 2 to obtain h.',
        why: 'In ax² + 2hxy + by² = 0, the middle coefficient is 2h.',
      },
    ],
    keyGlossary: [
      {
        term: 'Slope Form',
        definition: 'Representation of lines as y = mx passing through origin.',
      },
    ],
    sourceReferences: [
      {
        name: 'CDC Grade 11 Mathematics Curriculum',
        url: 'http://lib.moecdc.gov.np/elibrary/pages/download.php?direct=1&noattach=true&ref=10062&ext=pdf&k=',
        retrievedAt: '2026-10-23',
        license: 'public_curriculum',
      },
    ],
    status: 'verified',
    version: 1,
    author: 'NEB Mathematics Subject Specialist',
    lastUpdated: '2026-10-23',
    readTimeMinutes: 20,
  },

  // =========================================================================
  // 3b. MATHEMATICS - Limits and Continuity (g11-mat-c13 / g11-mat-text-c15)
  // =========================================================================
  {
    id: 'note-g11-mat-c13',
    chapterId: 'g11-mat-c13',
    subjectId: 'g11-sci-math',
    grade: '11',
    stream: 'science',
    unitNumber: 6,
    unitTitle: 'Calculus',
    lessonNumber: 15,
    lessonTitle: 'Limits and Continuity',
    title: 'Limits and Continuity: Algebraic & Trigonometric Limits, Squeeze Theorem, and Discontinuity Classification',
    summary:
      'Rigorous foundation of Calculus: definition of limits, left-hand and right-hand limits, existence criteria, resolution of indeterminate forms (0/0, ∞/∞, ∞ - ∞), factorization, conjugate rationalization, standard trigonometric limit lim_{θ->0} (sin θ)/θ = 1 via the Squeeze Theorem, exponential and logarithmic limits, and testing continuity at a point.',
    introduction:
      'In NEB Grade 11 Mathematics, Calculus is introduced through the limit process. The limit examines the behavior of a function near a point rather than its direct value. This distinction is paramount when analyzing points of discontinuity or calculating instantaneous rates of change.',
    lessonText: `### 1. Intuitive and Formal Concept of Limits
Let $y = f(x)$ be a real-valued function. When $x$ approaches a fixed real number $a$ arbitrarily closely without actually equaling $a$ ($x \\ne a$), if $f(x)$ approaches a unique finite number $L$, we write:
$$\\lim_{x \\to a} f(x) = L$$

**One-Sided Limits and Fundamental Existence Theorem:**
* **Left-Hand Limit (LHL):** $\\lim_{x \\to a^-} f(x) = \\lim_{h \\to 0} f(a - h), \\quad h > 0$
* **Right-Hand Limit (RHL):** $\\lim_{x \\to a^+} f(x) = \\lim_{h \\to 0} f(a + h), \\quad h > 0$
* **Existence Criterion:** The two-sided limit $\\lim_{x \\to a} f(x) = L$ exists if and only if both $\\text{LHL}$ and $\\text{RHL}$ exist and are equal:
$$\\lim_{x \\to a^-} f(x) = \\lim_{x \\to a^+} f(x) = L$$

---

### 2. Indeterminate Forms and Algebraic Evaluation Methods
When direct substitution yields expressions such as $\\left[\\frac{0}{0}\\right]$, $\\left[\\frac{\\infty}{\\infty}\\right]$, or $[\\infty - \\infty]$, algebraic techniques must be used to eliminate the vanishing factor:
1. **Factorization:** Factor polynomial numerator and denominator to cancel the non-zero common factor $(x - a)$.
2. **Rationalization:** Multiply numerator and denominator by the conjugate radical factor $(\\sqrt{A} + \\sqrt{B})$ to resolve surd differences.
3. **Power Theorem:** $\\lim_{x \\to a} \\frac{x^n - a^n}{x - a} = n a^{n-1}$ for any rational number $n$.
4. **Limits at Infinity ($x \\to \\infty$):** Divide every term by the highest power of $x$ appearing in the denominator, utilizing $\\lim_{x \\to \\infty} \\frac{1}{x^p} = 0$ ($p > 0$).

---

### 3. Trigonometric, Exponential, and Logarithmic Limits
* **Fundamental Trigonometric Limit:** If $\\theta$ is in radians,
$$\\lim_{\\theta \\to 0} \\frac{\\sin\\theta}{\\theta} = 1, \\quad \\lim_{\\theta \\to 0} \\frac{\\tan\\theta}{\\theta} = 1$$
Derived geometrically on the unit circle using the Squeeze (Sandwich) Theorem: $\\cos\\theta < \\frac{\\sin\\theta}{\\theta} < 1$.
* **Standard Exponential Limits:**
$$\\lim_{x \\to 0} \\frac{e^x - 1}{x} = 1, \\quad \\lim_{x \\to 0} \\frac{a^x - 1}{x} = \\ln a \\quad (a > 0, a \\ne 1)$$
* **Standard Logarithmic Limit:**
$$\\lim_{x \\to 0} \\frac{\\ln(1 + x)}{x} = 1$$

---

### 4. Continuity of Functions at a Point
A function $f(x)$ is continuous at $x = a$ if and only if:
1. $f(a)$ is defined and real.
2. $\\lim_{x \\to a} f(x)$ exists finitely ($\\text{LHL} = \\text{RHL}$).
3. $\\lim_{x \\to a} f(x) = f(a)$.

**Classification of Discontinuities:**
* **Removable (Hole) Discontinuity:** $\\lim_{x \\to a} f(x)$ exists, but $f(a)$ is undefined or $f(a) \\ne \\lim_{x \\to a} f(x)$. Removed by redefining $f(a) = \\lim_{x \\to a} f(x)$.
* **Jump (Ordinary) Discontinuity:** $\\text{LHL} \\ne \\text{RHL}$ where both are finite.
* **Infinite (Asymptotic) Discontinuity:** At least one of $\\lim_{x \\to a^\\pm} f(x)$ diverges to $\\pm\\infty$.`,
    isPrescribedText: false,
    mainThemes: [
      'Distinction between limiting value and functional value',
      'Fundamental existence theorem: LHL = RHL',
      'Algebraic methods: Factorization, single & double rationalization, standard power limit',
      'Limits at infinity and degree comparison',
      'Trigonometric standard limits and the Squeeze Theorem',
      'Exponential and logarithmic standard forms',
      'Three necessary and sufficient conditions for continuity at a point',
      'Classification into Removable, Jump, and Infinite discontinuities'
    ],
    sections: [
      {
        heading: 'Meaning and Existence of Limits',
        content:
          'A limit describes the value that a function approaches as the input approaches some point. Formally, $\\lim_{x \\to a} f(x) = L$ means that for every $\\epsilon > 0$, there exists $\\delta > 0$ such that $0 < |x - a| < \\delta \\implies |f(x) - L| < \\epsilon$.\n\n' +
          'For a two-sided limit to exist, the left-hand approach ($x \\to a^-$) and right-hand approach ($x \\to a^+$) must agree:\n\n' +
          '$$\\lim_{x \\to a^-} f(x) = \\lim_{x \\to a^+} f(x) = L$$\n\n' +
          'If the one-sided limits differ, the limit does not exist (DNE).',
      },
      {
        heading: 'Algebraic Methods for Indeterminate Forms',
        content:
          'When direct substitution yields $\\frac{0}{0}$:\n\n' +
          '1. **Factorization:** Factor $(x - a)$ out of both numerator and denominator and cancel before evaluating.\n\n' +
          '2. **Rationalization:** For surds $(\\sqrt{f(x)} - \\sqrt{g(x)})$, multiply numerator and denominator by $(\\sqrt{f(x)} + \\sqrt{g(x)})$. If both numerator and denominator have surds, apply double rationalization simultaneously.\n\n' +
          '3. **Standard Power Formula:** For any rational $n$:\n$$\\lim_{x \\to a} \\frac{x^n - a^n}{x - a} = n a^{n-1}$$',
      },
      {
        heading: 'Trigonometric Limits and Squeeze Theorem',
        content:
          'The fundamental trigonometric limit is:\n\n' +
          '$$\\lim_{\\theta \\to 0} \\frac{\\sin\\theta}{\\theta} = 1 \\quad (\\theta \\text{ in radians})$$\n\n' +
          '**Squeeze Theorem:** If $g(x) \\le f(x) \\le h(x)$ for all $x$ near $a$, and $\\lim_{x \\to a} g(x) = \\lim_{x \\to a} h(x) = L$, then $\\lim_{x \\to a} f(x) = L$.\n\n' +
          'Key identities for evaluation:\n' +
          '* $1 - \\cos kx = 2\\sin^2\\left(\\frac{kx}{2}\\right)$\n' +
          '* $\\cos ax - \\cos bx = 2\\sin\\left(\\frac{a+b}{2}x\\right)\\sin\\left(\\frac{b-a}{2}x\\right)$',
      },
      {
        heading: 'Continuity & Discontinuity Testing',
        content:
          'A function is continuous at $x = a$ when:\n' +
          '$$\\lim_{x \\to a^-} f(x) = \\lim_{x \\to a^+} f(x) = f(a)$$\n\n' +
          '**Types of Discontinuity:**\n' +
          '* **Removable:** $\\lim_{x \\to a} f(x)$ exists but $\\ne f(a)$.\n' +
          '* **Jump:** $\\lim_{x \\to a^-} f(x) \\ne \\lim_{x \\to a^+} f(x)$, both finite.\n' +
          '* **Infinite:** One or both one-sided limits are $\\pm\\infty$.',
      },
    ],
    definitions: [
      {
        term: 'Limit of a Function',
        nepaliTerm: 'फलनको सीमा',
        definition: 'The value that a function f(x) approaches as the input variable x approaches a specific value a.',
      },
      {
        term: 'Indeterminate Form',
        nepaliTerm: 'अनिर्णित रूप',
        definition: 'An algebraic expression obtained by direct substitution that does not provide sufficient information to determine the limit, such as 0/0, ∞/∞, or ∞ - ∞.',
      },
      {
        term: 'Continuity at a Point',
        nepaliTerm: 'बिन्दुमा निरन्तरता',
        definition: 'A function f(x) is continuous at x = a if f(a) is defined, the limit as x approaches a exists, and the limit equals f(a).',
      },
      {
        term: 'Removable Discontinuity',
        nepaliTerm: 'हटाउन सकिने विच्छिन्नता',
        definition: 'A discontinuity where the limit exists finitely but does not match the function value, which can be removed by defining or redefining f(a) to equal the limit.',
      },
    ],
    formulas: [
      {
        name: 'Standard Power Limit',
        latex: '\\lim_{x \\to a} \\frac{x^n - a^n}{x - a} = n a^{n-1}',
        explanation: 'Valid for all rational exponents n and a > 0.',
      },
      {
        name: 'Fundamental Trigonometric Limit',
        latex: '\\lim_{\\theta \\to 0} \\frac{\\sin\\theta}{\\theta} = 1, \\quad \\lim_{\\theta \\to 0} \\frac{\\tan\\theta}{\\theta} = 1',
        explanation: 'Theta must be measured in radians.',
      },
      {
        name: 'Natural Exponential Limit',
        latex: '\\lim_{x \\to 0} \\frac{e^x - 1}{x} = 1, \\quad \\lim_{x \\to 0} \\frac{a^x - 1}{x} = \\ln a',
        explanation: 'Standard exponential difference quotient at x = 0.',
      },
      {
        name: 'Natural Logarithmic Limit',
        latex: '\\lim_{x \\to 0} \\frac{\\ln(1 + x)}{x} = 1',
        explanation: 'Standard logarithmic limit as x approaches 0.',
      },
    ],
    stepByStepExamples: [
      {
        problemStatement: 'Evaluate the algebraic limit: lim_{x -> 2} (x^2 - 5x + 6) / (x^2 - x - 2)',
        given: ['f(x) = (x^2 - 5x + 6) / (x^2 - x - 2)', 'x approaches 2'],
        toFind: 'Value of the finite limit',
        formulaUsed: 'Factorization of quadratic polynomials',
        solutionSteps: [
          'Substitute x = 2: (4 - 10 + 6) / (4 - 2 - 2) = 0/0 (indeterminate form).',
          'Factor numerator: x^2 - 5x + 6 = (x - 2)(x - 3).',
          'Factor denominator: x^2 - x - 2 = (x - 2)(x + 1).',
          'Cancel common non-zero factor (x - 2): lim_{x -> 2} (x - 3) / (x + 1).',
          'Substitute x = 2: (2 - 3) / (2 + 1) = -1/3.'
        ],
        finalAnswer: '-1/3',
        tips: 'Always check if the canceled factor equals 0 at the limit point (x - 2 -> 0).'
      }
    ],
    quickRevisionPoints: [
      'A limit is about behavior NEAR a point, NOT the value AT the point.',
      'lim_{x -> a} f(x) exists <=> LHL = RHL.',
      'Rationalize surds by multiplying both numerator and denominator by conjugate.',
      'In lim_{theta -> 0} (sin theta)/theta = 1, theta must be in radians.',
      'If lim_{x -> a} f(x) exists but != f(a), the discontinuity is removable.'
    ],
    commonMistakesToAvoid: [
      {
        mistake: 'Assuming lim (cos x / x) = 1 as x -> 0.',
        correction: 'cos(0)/0 = 1/0 = undefined; this is NOT an indeterminate form and diverges.',
        why: 'The standard limit is for sin x / x or tan x / x, not cos x / x.'
      },
      {
        mistake: 'Applying lim (sin x / x) = 1 when x is in degrees without conversion.',
        correction: 'Convert x degrees to radians first: x deg = (pi * x) / 180 rad.',
        why: 'The geometric derivation strictly relies on radian sector area 1/2 r^2 theta.'
      }
    ],
    keyGlossary: [
      { term: 'LHL', definition: 'Left-Hand Limit: limit of f(x) as x approaches a from values less than a.' },
      { term: 'RHL', definition: 'Right-Hand Limit: limit of f(x) as x approaches a from values greater than a.' },
      { term: 'Squeeze Theorem', definition: 'Theorem stating that if a function is trapped between two functions that approach the same limit, it must also approach that limit.' }
    ],
    sourceReferences: [
      {
        name: 'A Complete Manual to BASIC MATHEMATICS: Grade XI',
        url: 'https://nebnotes.pages.dev',
        license: 'public_curriculum',
        retrievedAt: '2026-10-31'
      }
    ],
    status: 'verified',
    version: 1,
    author: 'NEB Mathematics Subject Specialist',
    lastUpdated: '2026-10-31',
    readTimeMinutes: 25,
  },

  // =========================================================================
  // 4. MATHEMATICS - Derivatives from First Principles (g11-mat-c14)
  // =========================================================================
  {
    id: 'note-g11-mat-c14',
    chapterId: 'g11-mat-c14',
    subjectId: 'g11-sci-math',
    grade: '11',
    stream: 'science',
    title: 'Derivatives: First Principles, Rules, and Tangents',
    summary:
      'Rigorous mathematical formulation of derivative as a limit of difference quotient, first principle derivations of trigonometric and transcendental functions, chain rule, and geometric tangent slopes.',
    introduction:
      'Calculus under the NEB Grade 11 framework forms the bedrock for advanced scientific modeling. The derivative measures the instantaneous rate of change of a dependent variable with respect to an independent variable, defined through the limit process.',
    sections: [
      {
        heading: 'Definition of Derivative from First Principles',
        content:
          'Let $y = f(x)$ be a continuous function defined on an interval containing $x$. If $x$ increases by a small increment $\\Delta x = h$, the corresponding increment in $y$ is $\\Delta y = f(x + h) - f(x)$.\n\n' +
          'The derivative of $f(x)$ with respect to $x$, denoted by $f\'(x)$ or $\\frac{dy}{dx}$, is:\n\n' +
          '$$f\'(x) = \\lim_{h \\to 0} \\frac{f(x + h) - f(x)}{h}$$\n\n' +
          'provided this limit exists.',
      },
      {
        heading: 'First Principles Derivation: f(x) = sin x',
        content:
          'Let $f(x) = \\sin x$. Then $f(x + h) = \\sin(x + h)$.\n\n' +
          '$$f\'(x) = \\lim_{h \\to 0} \\frac{\\sin(x + h) - \\sin x}{h}$$\n\n' +
          'Applying the trigonometric identity $\\sin C - \\sin D = 2\\cos\\left(\\frac{C+D}{2}\\right)\\sin\\left(\\frac{C-D}{2}\\right)$:\n\n' +
          '$$f\'(x) = \\lim_{h \\to 0} \\frac{2\\cos\\left(\\frac{2x + h}{2}\\right)\\sin\\left(\\frac{h}{2}\\right)}{h}$$\n\n' +
          'Rearranging into standard limit forms:\n\n' +
          '$$f\'(x) = \\lim_{h \\to 0} \\cos\\left(x + \\frac{h}{2}\\right) \\times \\lim_{h \\to 0} \\frac{\\sin(h/2)}{h/2}$$\n\n' +
          'Since $\\lim_{\\theta \\to 0} \\frac{\\sin\\theta}{\\theta} = 1$:\n\n' +
          '$$f\'(x) = \\cos(x + 0) \\times 1 = \\cos x$$\n\n' +
          '$$\\therefore \\frac{d}{dx}(\\sin x) = \\cos x$$',
      },
      {
        heading: 'Quotient Rule and Chain Rule',
        content:
          '**Quotient Rule:**\n' +
          '$$\\frac{d}{dx}\\left(\\frac{u}{v}\\right) = \\frac{v \\frac{du}{dx} - u \\frac{dv}{dx}}{v^2}$$\n\n' +
          '**Chain Rule (Function of a Function):**\n' +
          'If $y = f(u)$ and $u = g(x)$:\n' +
          '$$\\frac{dy}{dx} = \\frac{dy}{du} \\cdot \\frac{du}{dx}$$',
      },
    ],
    definitions: [
      {
        term: 'Derivative',
        nepaliTerm: 'अवकलन',
        definition: 'The limiting value of the ratio of increment of the function to the increment of the variable as the variable increment approaches zero.',
      },
    ],
    formulas: [
      { name: 'First Principles Formula', latex: 'f\'(x) = \\lim_{h \\to 0} \\frac{f(x + h) - f(x)}{h}', explanation: 'Core calculus definition' },
      { name: 'Power Rule', latex: '\\frac{d}{dx}(x^n) = n x^{n-1}', explanation: 'Valid for all real n' },
    ],
    stepByStepExamples: [
      {
        problemStatement: 'Differentiate $f(x) = e^{\\sqrt{x}}$ from first principles.',
        given: ['f(x) = e^(√x)', 'f(x+h) = e^(√(x+h))'],
        toFind: 'f\'(x)',
        formulaUsed: 'f\'(x) = lim_{h->0} [f(x+h) - f(x)] / h with lim_{z->0} (e^z - 1)/z = 1',
        solutionSteps: [
          'f\'(x) = lim_{h->0} [e^(√(x+h)) - e^(√x)] / h',
          'Factor out e^(√x): f\'(x) = e^(√x) lim_{h->0} [e^(√(x+h) - √x) - 1] / h',
          'Multiply and divide by (√(x+h) - √x):',
          'f\'(x) = e^(√x) lim_{h->0} [e^(√(x+h) - √x) - 1]/[√(x+h) - √x] × lim_{h->0} [√(x+h) - √x]/h',
          'First limit = 1. For the second limit, rationalize the numerator by multiplying by (√(x+h) + √x):',
          '[x + h - x] / [h(√(x+h) + √x)] = h / [h(√(x+h) + √x)] = 1 / [√(x+h) + √x]',
          'As h -> 0: 1 / [√x + √x] = 1 / (2√x)',
          'f\'(x) = e^(√x) / (2√x)',
        ],
        finalAnswer: 'f\'(x) = \\frac{e^{\\sqrt{x}}}{2\\sqrt{x}}',
      },
    ],
    quickRevisionPoints: [
      'Always express [f(x+h) - f(x)] using factorization, rationalization, or trigonometric identities before dividing by h.',
      'lim_{x->0} (sin x)/x = 1 requires x to be in radians.',
      'Derivative of a constant function is always zero.',
    ],
    commonMistakesToAvoid: [
      {
        mistake: 'Cancelling h from denominator before establishing the limit form.',
        correction: 'Simplify the numerator algebraically until h factors out cleanly from every term.',
        why: 'Direct substitution yields the indeterminate form 0/0.',
      },
    ],
    keyGlossary: [{ term: 'Differentiability', definition: 'A function is differentiable at x if left-hand derivative equals right-hand derivative.' }],
    sourceReferences: [
      {
        name: 'CDC Grade 11 Mathematics Curriculum',
        url: 'http://lib.moecdc.gov.np/elibrary/pages/download.php?direct=1&noattach=true&ref=10062&ext=pdf&k=',
        retrievedAt: '2026-10-23',
        license: 'public_curriculum',
      },
    ],
    status: 'verified',
    version: 1,
    author: 'NEB Mathematics Subject Specialist',
    lastUpdated: '2026-10-23',
    readTimeMinutes: 25,
  },

  // =========================================================================
  // =========================================================================
  // 4b. MATHEMATICS - Application of Derivatives (g11-mat-text-c17)
  // =========================================================================
  {
    id: 'note-g11-mat-c17',
    chapterId: 'g11-mat-text-c17',
    subjectId: 'g11-sci-math',
    grade: '11',
    stream: 'science',
    unitNumber: 6,
    unitTitle: 'Calculus',
    lessonNumber: 17,
    lessonTitle: 'Application of Derivatives',
    title: 'Application of Derivatives: Monotonicity, Extrema, Concavity, Inflection Points, and Applied Optimization',
    summary:
      'Master differential analysis: monotonicity intervals, stationary critical points, local and absolute extrema via first and second derivative tests, concavity, points of inflection, and applied geometric and physical optimization models.',
    introduction:
      'Application of derivatives translates differential calculus into powerful analytical tools for investigating curve behavior, locating peaks and valleys, testing curvature, and solving real-world optimization problems under physical constraints.',
    lessonText: `### 1. Monotonicity and Sign of the First Derivative
Let $f(x)$ be continuous on $[a, b]$ and differentiable on $(a, b)$:
1. If $f'(x) > 0$ for all $x \in (a, b)$, then $f(x)$ is **strictly increasing** on $[a, b]$.
2. If $f'(x) < 0$ for all $x \in (a, b)$, then $f(x)$ is **strictly decreasing** on $[a, b]$.
3. If $f'(x) = 0$ for all $x \in (a, b)$, then $f(x)$ is **constant** on $[a, b]$.

---

### 2. Critical Points & Local Extrema
A point $c \in \text{Dom}(f)$ is a **critical point** if $f'(c) = 0$ (stationary point) or $f'(c)$ does not exist.
* **First Derivative Test:**
  * If $f'(x)$ changes from $+$ to $-$ across $c$, then $f(c)$ is a **local maximum**.
  * If $f'(x)$ changes from $-$ to $+$ across $c$, then $f(c)$ is a **local minimum**.
  * If $f'(x)$ does not change sign across $c$, then $c$ is **neither** (e.g. saddle or plateau).
* **Second Derivative Test:**
  * If $f'(c) = 0$ and $f''(c) < 0$, then $f(c)$ is a **local maximum**.
  * If $f'(c) = 0$ and $f''(c) > 0$, then $f(c)$ is a **local minimum**.
  * If $f''(c) = 0$, the test is **inconclusive**; fall back to the First Derivative Test.

---

### 3. Concavity & Points of Inflection
* The graph of $f(x)$ is **concave upward** (\bigcup) on an interval if $f''(x) > 0$.
* The graph of $f(x)$ is **concave downward** (\bigcap) on an interval if $f''(x) < 0$.
* A point $(c, f(c))$ is a **point of inflection** if $f(x)$ is continuous at $c$ and the curve strictly transitions from concave upward to downward (or vice versa). Setting $f''(c) = 0$ is a candidate condition, but sign change verification is mandatory.

---

### 4. Applied Mathematical Optimization
Optimization problems require translating verbal geometric or physical conditions into single-variable calculus functions:
1. Draw a diagram and assign variable names.
2. Formulate the primary objective equation (e.g. Area $A = xy$).
3. Use the secondary constraint equation (e.g. Perimeter $2x + 2y = P$) to express the objective function in terms of one variable.
4. Establish the physical domain boundaries (e.g. dimensions $> 0$).
5. Differentiate, locate critical values, and verify optimality via $A''(x) < 0$ (for maximum) or $A''(x) > 0$ (for minimum).`,
    sections: [
      {
        heading: 'Monotonicity and Interval Sign Charts',
        content:
          'A function is strictly increasing where $f\'(x) > 0$ and strictly decreasing where $f\'(x) < 0$. Critical points divide the real domain into test intervals where sign tables are evaluated.'
      },
      {
        heading: 'First and Second Derivative Tests for Extrema',
        content:
          'Stationary points occur where $f\'(x) = 0$. The Second Derivative Test classifies these points: $f^{\\prime\\prime}(c) < 0$ implies a local maximum, while $f^{\\prime\\prime}(c) > 0$ implies a local minimum.'
      },
      {
        heading: 'Concavity & Points of Inflection',
        content:
          'Concavity reflects the rate of change of the tangent slope. Where $f^{\\prime\\prime}(x) > 0$, the curve is concave upward. Where $f^{\\prime\\prime}(x) < 0$, it is concave downward. The transition point where concavity changes sign is an inflection point.'
      },
      {
        heading: 'Applied Geometric & Physical Optimization',
        content:
          'Applied optimization utilizes differential calculus to maximize volume, area, or efficiency, or minimize cost and material under given physical constraint boundaries.'
      }
    ],
    definitions: [
      {
        term: 'Critical Point',
        nepaliTerm: 'क्रान्तिक बिन्दु',
        definition: 'A point c in the domain of f where either f\'(c) = 0 or f\'(c) does not exist.'
      },
      {
        term: 'Point of Inflection',
        nepaliTerm: 'विन्दुको मोड / विपरित वक्रता बिन्दु',
        definition: 'A point on a continuous curve where the direction of concavity changes from upward to downward or vice versa.'
      },
      {
        term: 'Local Extremum',
        nepaliTerm: 'स्थानीय चरम मान',
        definition: 'A local maximum or local minimum value attained by a function in an open neighborhood around a point.'
      }
    ],
    formulas: [
      {
        name: 'First Derivative Monotonicity Test',
        latex: 'f\'(x) > 0 \\implies \\text{Increasing}, \\quad f\'(x) < 0 \\implies \\text{Decreasing}',
        explanation: 'Determines whether the curve is ascending or descending.'
      },
      {
        name: 'Second Derivative Extremum Test',
        latex: 'f\'(c) = 0 \\text{ and } f^{\\prime\\prime}(c) < 0 \\implies \\text{Local Max}; \\quad f\'(c) = 0 \\text{ and } f^{\\prime\\prime}(c) > 0 \\implies \\text{Local Min}',
        explanation: 'Classifies stationary critical points based on local curvature.'
      },
      {
        name: 'Point of Inflection Condition',
        latex: 'f^{\\prime\\prime}(c) = 0 \\text{ with strict sign transition of } f^{\\prime\\prime}(x)',
        explanation: 'Identifies where curvature transitions between concave up and concave down.'
      }
    ],
    stepByStepExamples: [
      {
        problemStatement: 'Find the local maximum and minimum values of f(x) = x^3 - 3x^2 - 9x + 5.',
        given: ['f(x) = x^3 - 3x^2 - 9x + 5'],
        toFind: 'Local extrema and their corresponding coordinates',
        formulaUsed: 'Second Derivative Test',
        solutionSteps: [
          'Differentiate: f\'(x) = 3x^2 - 6x - 9 = 3(x - 3)(x + 1).',
          'Find critical points: f\'(x) = 0 => x = 3 or x = -1.',
          'Second derivative: f^{\\prime\\prime}(x) = 6x - 6 = 6(x - 1).',
          'Evaluate at x = -1: f^{\\prime\\prime}(-1) = -12 < 0 => Local Maximum at x = -1 with f(-1) = 10.',
          'Evaluate at x = 3: f^{\\prime\\prime}(3) = 12 > 0 => Local Minimum at x = 3 with f(3) = -22.'
        ],
        finalAnswer: 'Local Maximum = 10 at x = -1; Local Minimum = -22 at x = 3',
        tips: 'Always check that critical values lie inside the permissible domain before classifying.'
      }
    ],
    quickRevisionPoints: [
      'f\'(x) > 0 means strictly increasing; f\'(x) < 0 means strictly decreasing.',
      'Stationary points are critical points where f\'(x) = 0.',
      'Second Derivative Test: negative second derivative means peak (max); positive means trough (min).',
      'Inflection requires a genuine sign change in f^{\\prime\\prime}(x), not merely f^{\\prime\\prime}(c) = 0.',
      'For fixed perimeter P, the rectangle of maximum area is always a square.'
    ],
    commonMistakesToAvoid: [
      {
        mistake: 'Assuming f^{\\prime\\prime}(c) = 0 automatically implies an inflection point.',
        correction: 'Verify that f^{\\prime\\prime}(x) strictly changes sign across c. For f(x) = x^4, f^{\\prime\\prime}(0) = 0 but (0, 0) is a minimum.',
        why: 'Second derivative must transition between positive and negative to change concavity.'
      }
    ],
    keyGlossary: [
      { term: 'Monotonicity', definition: 'The property of a function being either entirely non-increasing or non-decreasing.' },
      { term: 'Stationary Point', definition: 'A point on a differentiable curve where the tangent line is horizontal (slope zero).' }
    ],
    sourceReferences: [
      {
        name: 'A Complete Manual to BASIC MATHEMATICS: Grade XI (Sukunda Pustak Bhawan)',
        url: 'https://nebnotes.pages.dev',
        license: 'public_curriculum',
        retrievedAt: '2026-11-23'
      }
    ],
    status: 'verified',
    version: 1,
    author: 'NEB Mathematics Subject Specialist',
    lastUpdated: '2026-11-23',
    readTimeMinutes: 30,
  },

  // =========================================================================
  // 4c. MATHEMATICS - Numerical Computation (g11-mat-text-c19)
  // =========================================================================
  {
    id: 'note-g11-mat-c19',
    chapterId: 'g11-mat-text-c19',
    subjectId: 'g11-sci-math',
    grade: '11',
    stream: 'science',
    unitNumber: 7,
    unitTitle: 'Computational Methods',
    lessonNumber: 19,
    lessonTitle: 'Numerical Computation',
    title: 'Numerical Computation: Root Finding by Bisection and Newton-Raphson Methods',
    summary:
      'Master iterative root-finding methods for algebraic and transcendental equations: Intermediate Value Theorem bracketing, Bisection error bounds, and Newton-Raphson quadratic convergence.',
    introduction:
      'Numerical computation enables accurate approximation of roots for equations that cannot be solved in closed algebraic form.',
    lessonText: `### 1. Bisection Method\nIf $f$ is continuous on $[a, b]$ with $f(a)f(b) < 0$, repeatedly halve the interval using $c_n = \\frac{a_n + b_n}{2}$ until $|c_n - x^*| < \\varepsilon$.\n\n### 2. Newton-Raphson Method\nUsing tangent lines, $x_{n+1} = x_n - \\frac{f(x_n)}{f'(x_n)}$ converges quadratically near a simple root when $f'(x_n) \\neq 0$.`,
    sections: [
      {
        heading: 'Bisection Method & Error Bound',
        content: 'After $n$ halvings, the interval width is $(b - a)/2^n$, guaranteeing linear convergence.'
      },
      {
        heading: 'Newton-Raphson Iteration',
        content: 'Tangent-based iteration $x_{n+1} = x_n - f(x_n)/f\'(x_n)$ doubles significant digits per step near simple roots.'
      }
    ],
    definitions: [
      {
        term: 'Root Bracketing',
        nepaliTerm: 'मूल घेराबन्दी',
        definition: 'Finding [a, b] where f(a) and f(b) have opposite signs.'
      }
    ],
    formulas: [
      {
        name: 'Newton-Raphson Formula',
        latex: 'x_{n+1} = x_n - \\frac{f(x_n)}{f\'(x_n)}',
        explanation: 'Computes the next root estimate from the tangent x-intercept.'
      }
    ],
    stepByStepExamples: [],
    quickRevisionPoints: [
      'Bisection always converges when f is continuous and f(a)f(b) < 0.',
      'Newton-Raphson fails when f\'(x_n) = 0.'
    ],
    commonMistakesToAvoid: [],
    keyGlossary: [],
    sourceReferences: [
      {
        name: 'CDC Nepal Grade 11 Mathematics Curriculum',
        url: 'https://nebnotes.pages.dev/subjects/g11-sci-math/chapters/g11-mat-text-c19',
        license: 'public_curriculum',
        retrievedAt: '2026-11-28'
      }
    ],
    status: 'verified',
    version: 1,
    author: 'NEB Mathematics Subject Specialist',
    lastUpdated: '2026-11-28',
    readTimeMinutes: 25,
  },

  // =========================================================================
  // 4d. MATHEMATICS - Numerical Integration (g11-mat-text-c20)
  // =========================================================================
  {
    id: 'note-g11-mat-c20',
    chapterId: 'g11-mat-text-c20',
    subjectId: 'g11-sci-math',
    grade: '11',
    stream: 'science',
    unitNumber: 7,
    unitTitle: 'Computational Methods',
    lessonNumber: 20,
    lessonTitle: 'Numerical Integration',
    title: 'Numerical Integration: Trapezoidal Rule, Simpson’s 1/3 Rule & Error Bounds',
    summary:
      'Approximate definite integrals of tabulated data and non-elementary functions using the Composite Trapezoidal Rule and Simpson’s 1/3 Rule.',
    introduction:
      'Numerical quadrature evaluates definite integrals when an antiderivative is unavailable or only discrete data points are known.',
    lessonText: `### 1. Trapezoidal Rule\n$$\\int_a^b f(x)\\,dx \\approx \\frac{h}{2}\\left[(y_0 + y_n) + 2(y_1 + \\cdots + y_{n-1})\\right]$$\n\n### 2. Simpson’s 1/3 Rule ($n$ even)\n$$\\int_a^b f(x)\\,dx \\approx \\frac{h}{3}\\left[(y_0 + y_n) + 4(y_1 + y_3 + \\cdots) + 2(y_2 + y_4 + \\cdots)\\right]$$`,
    sections: [
      {
        heading: 'Trapezoidal Rule',
        content: 'Approximates sub-intervals by linear chords with $O(h^2)$ error for any $n \\ge 1$.'
      },
      {
        heading: 'Simpson’s 1/3 Rule',
        content: 'Approximates pairs of sub-intervals by parabolas with $O(h^4)$ error for even $n$.'
      }
    ],
    definitions: [
      {
        term: 'Step Size (h)',
        nepaliTerm: 'चरण चौडाइ',
        definition: 'Uniform sub-interval width h = (b - a)/n.'
      }
    ],
    formulas: [
      {
        name: 'Simpson’s 1/3 Rule',
        latex: 'I_S = \\frac{h}{3}\\left[(y_0 + y_n) + 4\\sum y_{\\text{odd}} + 2\\sum y_{\\text{even}}\\right]',
        explanation: 'Exact for polynomials up to degree 3 when n is even.'
      }
    ],
    stepByStepExamples: [],
    quickRevisionPoints: [
      'Simpson’s 1/3 Rule requires n to be even.',
      'Simpson’s 1/3 Rule is exact for cubics.'
    ],
    commonMistakesToAvoid: [],
    keyGlossary: [],
    sourceReferences: [
      {
        name: 'CDC Nepal Grade 11 Mathematics Curriculum',
        url: 'https://nebnotes.pages.dev/subjects/g11-sci-math/chapters/g11-mat-text-c20',
        license: 'public_curriculum',
        retrievedAt: '2026-11-28'
      }
    ],
    status: 'verified',
    version: 1,
    author: 'NEB Mathematics Subject Specialist',
    lastUpdated: '2026-11-28',
    readTimeMinutes: 25,
  },

  // =========================================================================
  // 5. CHEMISTRY - Hydrocarbons & Markovnikov Rule (g11-chem-c12)
  // =========================================================================
  {
    id: 'note-g11-chem-c12',
    chapterId: 'g11-chem-c12',
    subjectId: 'g11-sci-chem',
    grade: '11',
    stream: 'science',
    unitNumber: 14,
    unitTitle: 'Hydrocarbons',
    title: 'Hydrocarbons: Markovnikov Rule, Peroxide Effect & Ozonolysis',
    summary:
      'Detailed mechanisms of electrophilic additions to alkenes, Markovnikov addition, Kharasch peroxide effect (anti-Markovnikov), and ozonolysis for locating double bonds.',
    introduction:
      'In NEB Grade 11 Organic Chemistry, alkenes contain a reactive carbon-carbon pi (π) bond susceptible to electrophilic addition. The regioselectivity of additions of unsymmetrical reagents to unsymmetrical alkenes is governed by carbocation stability.',
    sections: [
      {
        heading: 'Markovnikov Rule and Carbocation Mechanism',
        content:
          '**Markovnikov Rule Statement:**\n' +
          'When an unsymmetrical reagent (such as $\\text{H-X}$) adds to an unsymmetrical alkene, the negative part (electronegative part/nucleophile) of the reagent attaches to that doubly bonded carbon atom which carries the lesser number of hydrogen atoms.\n\n' +
          '**Mechanism:**\n' +
          'Consider addition of $\\text{HBr}$ to propene ($\\text{CH}_3\\text{-CH=CH}_2$):\n' +
          '1. **Step 1 (Electrophilic Attack):** Proton $\\text{H}^+$ attacks the $\\pi$-bond. Two possible carbocations can form:\n' +
          '   - Path A: $\\text{CH}_3\\text{-}\\overset{+}{\\text{C}}\\text{H-CH}_3$ ($2^\\circ$ carbocation — stabilized by inductive and hyperconjugation effects with 6 $\\alpha$-hydrogens).\n' +
          '   - Path B: $\\text{CH}_3\\text{-CH}_2\\text{-}\\overset{+}{\\text{C}}\\text{H}_2$ ($1^\\circ$ carbocation — less stable with only 2 $\\alpha$-hydrogens).\n\n' +
          '2. **Step 2 (Nucleophilic Attack):** The bromide ion $\\text{Br}^-$ rapidly attacks the more stable $2^\\circ$ carbocation:\n' +
          '$$\\text{CH}_3\\text{-CH=CH}_2 + \\text{HBr} \\rightarrow \\text{CH}_3\\text{-CH(Br)-CH}_3 \\quad (2\\text{-bromopropane, major)}$$',
      },
      {
        heading: 'Peroxide Effect (Kharasch Anti-Markovnikov Addition)',
        content:
          'When $\\text{HBr}$ is added to an unsymmetrical alkene in the presence of organic peroxides (e.g. benzoyl peroxide $\\text{(C}_6\\text{H}_5\\text{COO)}_2$), the addition takes place opposite to Markovnikov rule:\n\n' +
          '$$\\text{CH}_3\\text{-CH=CH}_2 + \\text{HBr} \\xrightarrow{\\text{Peroxide}} \\text{CH}_3\\text{-CH}_2\\text{-CH}_2\\text{Br} \\quad (1\\text{-bromopropane})$$\n\n' +
          '**Mechanism (Free Radical Chain):**\n' +
          '- The reaction proceeds via a free-radical mechanism involving homolytic cleavage.\n' +
          '- The bromine radical $\\text{Br}^\\bullet$ adds first to the terminal carbon to form the more stable $2^\\circ$ free radical $\\text{CH}_3\\text{-}\\dot{\\text{C}}\\text{H-CH}_2\\text{Br}$.\n\n' +
          '**Crucial Exam Note:** The peroxide effect is observed **only with $\\text{HBr}$**. It does NOT occur with $\\text{HCl}$ (strong $\\text{H-Cl}$ bond, endothermic step) or $\\text{HI}$ (iodine radicals rapidly combine to form $\\text{I}_2$ rather than adding to alkene).',
      },
      {
        heading: 'Ozonolysis of Alkenes',
        content:
          'Ozonolysis involves the reaction of an alkene with ozone ($\\text{O}_3$) to form an ozonide, followed by reductive cleavage with zinc dust and water ($\\text{Zn/H}_2\\text{O}$):\n\n' +
          '$$\\text{R-CH=CH-R\'} + \\text{O}_3 \\xrightarrow{\\text{CH}_2\\text{Cl}_2} \\text{Molozonide} \\rightarrow \\text{Ozonide} \\xrightarrow{\\text{Zn/H}_2\\text{O}} \\text{R-CHO} + \\text{R\'-CHO} + \\text{ZnO}$$\n\n' +
          'Zinc dust prevents hydrogen peroxide from oxidizing the aldehydes formed into carboxylic acids.',
      },
    ],
    definitions: [
      {
        term: 'Electrophilic Addition',
        nepaliTerm: 'इलेक्ट्रोनरागी योग',
        definition: 'A reaction where an electrophile attacks an electron-rich double/triple bond followed by nucleophilic capture.',
      },
    ],
    formulas: [
      { name: 'Markovnikov Addition', latex: '\\text{CH}_3\\text{-CH=CH}_2 + \\text{HBr} \\rightarrow \\text{CH}_3\\text{-CH(Br)-CH}_3', explanation: 'Major product 2-bromopropane' },
      { name: 'Peroxide Effect', latex: '\\text{CH}_3\\text{-CH=CH}_2 + \\text{HBr} \\xrightarrow{\\text{Peroxide}} \\text{CH}_3\\text{-CH}_2\\text{-CH}_2\\text{Br}', explanation: 'Anti-Markovnikov 1-bromopropane' },
    ],
    stepByStepExamples: [
      {
        problemStatement:
          'An alkene on ozonolysis followed by Zn/H₂O cleavage yields acetone (propan-2-one) and formaldehyde (methanal). Deduce the structure and IUPAC name of the alkene.',
        given: ['Products of ozonolysis: CH₃-CO-CH₃ (acetone) and HCHO (formaldehyde)'],
        toFind: 'Original alkene structure and IUPAC name',
        formulaUsed: 'Combine carbonyl carbons by replacing oxygen atoms with C=C double bond',
        solutionSteps: [
          'Write structures of carbonyl fragments facing each other: (CH₃)₂C=O and O=CH₂',
          'Remove both oxygen atoms and join the two carbon atoms with a double bond: (CH₃)₂C=CH₂',
          'Identify the longest carbon chain containing the double bond: 3 carbons (prop-1-ene).',
          'Identify methyl substituent at carbon-2: 2-methylprop-1-ene (isobutylene).',
        ],
        finalAnswer: 'Structure is (CH₃)₂C=CH₂; IUPAC name is 2-methylprop-1-ene.',
      },
    ],
    quickRevisionPoints: [
      'Markovnikov rule is governed by carbocation stability (3° > 2° > 1°).',
      'Peroxide effect operates via free radicals and works ONLY for HBr.',
      'Zn dust in ozonolysis acts as a reducing agent to quench H₂O₂.',
    ],
    commonMistakesToAvoid: [
      {
        mistake: 'Applying peroxide effect to HCl or HI.',
        correction: 'HCl and HI always follow Markovnikov rule even in the presence of peroxides.',
        why: 'H-Cl bond is too strong (103 kcal/mol) and I-I coupling is energetically favored over radical addition.',
      },
    ],
    keyGlossary: [{ term: 'Regioselectivity', definition: 'Preference of one direction of chemical bond making or breaking over all other possible directions.' }],
    sourceReferences: [
      {
        name: 'CDC Grade 11 Chemistry Curriculum',
        url: 'http://lib.moecdc.gov.np/elibrary/pages/download.php?direct=1&noattach=true&ref=9701&ext=pdf&k=',
        retrievedAt: '2026-10-23',
        license: 'public_curriculum',
      },
    ],
    status: 'verified',
    version: 1,
    author: 'NEB Chemistry Subject Specialist',
    lastUpdated: '2026-10-23',
    readTimeMinutes: 22,
  },

  // =========================================================================
  // 6. BIOLOGY - Floral Diversity: Families Solanaceae & Fabaceae (g11-bio-c02)
  // =========================================================================
  {
    id: 'note-g11-bio-c02',
    chapterId: 'g11-bio-c02',
    subjectId: 'g11-sci-bio',
    grade: '11',
    stream: 'science',
    title: 'Floral Diversity: Angiosperm Families (Solanaceae and Fabaceae)',
    summary:
      'Comparative study of floral characteristics, floral formulas, floral diagrams, and economic importance of family Solanaceae (Potato family) and family Fabaceae (Pea/Legume family).',
    introduction:
      'Angiosperm taxonomy in NEB Grade 11 Botany focuses on identifying diagnostic vegetative and floral characters, formulating floral formulas, and recognizing economically vital medicinal, agricultural, and commercial plants of Nepal.',
    sections: [
      {
        heading: 'Family Solanaceae (Nightshade or Potato Family)',
        content:
          '**Diagnostic Characters:**\n' +
          '- **Stem:** Herbaceous or woody, aerial, erect, branched, often solid or fistular, presence of bicollateral vascular bundles.\n' +
          '- **Leaves:** Alternate, simple, exstipulate, reticulate venation.\n' +
          '- **Inflorescence:** Solitary axillary or cymose (helicoid or scorpioid cyme).\n' +
          '- **Flower:** Ebracteate or bracteate, pedicellate, actinomorphic (radial symmetry), bisexual, pentamerous, hypogynous.\n' +
          '- **Calyx:** Sepals 5, gamosepalous, valvate, persistent (accrecent in *Physalis*).\n' +
          '- **Corolla:** Petals 5, gamopetalous, rotate or infundibuliform, valvate or plicate.\n' +
          '- **Androecium:** Stamens 5, epipetalous, polyandrous, alternipetalous, anthers dithecous, basifixed, dehiscing by apical pores or longitudinal slits.\n' +
          '- **Gynoecium:** Bicarpellary, syncarpous, superior ovary, bilocular becoming tetralocular due to false septum, placentation swollen axile with many ovules, ovary placed obliquely at $45^\\circ$.\n' +
          '- **Fruit:** Berry (*Solanum*, *Lycopersicon*) or Capsule (*Datura*).\n\n' +
          '**Floral Formula:**\n' +
          '$$\\oplus \\; \\text{o}\\kern-0.5em\\text{+}^{\\text{T}} \\; K_{(5)} \\; \\overbrace{C_{(5)} \\; A_5} \\; \\underline{G}_{(2)}$$\n\n' +
          '**Economic Importance:**\n' +
          '- Food: *Solanum tuberosum* (Potato/आलु), *Solanum melongena* (Brinjal/भाण्टा), *Lycopersicon esculentum* (Tomato/गोलभेँडा).\n' +
          '- Medicine: *Atropa belladonna* (Atropine), *Withania somnifera* (Ashwagandha).\n' +
          '- Narcotics: *Nicotiana tabacum* (Tobacco/सुर्ती).',
      },
      {
        heading: 'Family Fabaceae (Legume or Pea Family - Papilionaceae)',
        content:
          '**Diagnostic Characters:**\n' +
          '- **Root:** Tap root with root nodules containing nitrogen-fixing bacteria (*Rhizobium leguminosarum*).\n' +
          '- **Leaves:** Alternate, pinnately compound, stipulate, pulvinus leaf base (swollen).\n' +
          '- **Inflorescence:** Racemose raceme.\n' +
          '- **Flower:** Zygomorphic (bilateral symmetry), bisexual, pentamerous, complete, hypogynous.\n' +
          '- **Calyx:** Sepals 5, gamosepalous, imbricate or valvate.\n' +
          '- **Corolla:** Petals 5, polypetalous, papilionaceous (butterfly-like): 1 posterior standard (vexillum), 2 lateral wings (alae), and 2 anterior fused keel (carina) enclosing stamens and pistil. Vexillary aestivation.\n' +
          '- **Androecium:** Stamens 10, diadelphous $(9) + 1$ (9 filaments united in a tube, 1 posterior stamen free).\n' +
          '- **Gynoecium:** Monocarpellary, superior ovary, unilocular, marginal placentation with two rows of ovules.\n' +
          '- **Fruit:** Legume or pod, dehiscing by both sutures.\n\n' +
          '**Floral Formula:**\n' +
          '$$\\% \\; \\text{o}\\kern-0.5em\\text{+}^{\\text{T}} \\; K_{(5)} \\; C_{1+2+(2)} \\; A_{(9)+1} \\; \\underline{G}_1$$\n\n' +
          '**Economic Importance:**\n' +
          '- Pulses: *Pisum sativum* (Pea/केराउ), *Lens culinaris* (Lentil/मुसुरो), *Cicer arietinum* (Gram/चना).\n' +
          '- Edible Oil: *Glycine max* (Soybean/भटमास), *Arachis hypogaea* (Groundnut/बदाम).\n' +
          '- Soil Fertility: Enhances nitrogen through bacterial nodulation.',
      },
    ],
    definitions: [
      {
        term: 'Epipetalous',
        nepaliTerm: 'दललग्न पुंकेशर',
        definition: 'Stamens physically attached or fused to the petals of the corolla.',
      },
      {
        term: 'Diadelphous',
        nepaliTerm: 'द्विसङ्घी पुंकेशर',
        definition: 'Stamens united by their filaments into two distinct bundles, as in (9)+1 in Fabaceae.',
      },
    ],
    formulas: [
      {
        name: 'Solanaceae Formula',
        latex: '\\oplus \\; \\text{o}\\kern-0.5em\\text{+}^{\\text{T}} \\; K_{(5)} \\; \\overbrace{C_{(5)} \\; A_5} \\; \\underline{G}_{(2)}',
        explanation: 'Actinomorphic, bisexual, persistent calyx, epipetalous, oblique bicarpellary ovary',
      },
      {
        name: 'Fabaceae Formula',
        latex: '\\% \\; \\text{o}\\kern-0.5em\\text{+}^{\\text{T}} \\; K_{(5)} \\; C_{1+2+(2)} \\; A_{(9)+1} \\; \\underline{G}_1',
        explanation: 'Zygomorphic, papilionaceous corolla, diadelphous 9+1 stamens, marginal placentation',
      },
    ],
    stepByStepExamples: [
      {
        problemStatement: 'Differentiate between the androecium and gynoecium of Solanaceae and Fabaceae.',
        given: ['Family Solanaceae', 'Family Fabaceae'],
        toFind: 'Key diagnostic distinctions in reproductive structures',
        formulaUsed: 'Comparative morphological matrix',
        solutionSteps: [
          'Androecium in Solanaceae: 5 stamens, polyandrous (free from each other), epipetalous (fused to corolla).',
          'Androecium in Fabaceae: 10 stamens, diadelphous with (9)+1 arrangement, not epipetalous.',
          'Gynoecium in Solanaceae: Bicarpellary, syncarpous, bilocular, swollen axile placentation, ovary oriented obliquely at 45°.',
          'Gynoecium in Fabaceae: Monocarpellary, unilocular, marginal placentation with ovules in two rows.',
        ],
        finalAnswer: 'Solanaceae: Stamens 5 epipetalous, Gynoecium bicarpellary with swollen axile placenta; Fabaceae: Stamens 10 diadelphous (9)+1, Gynoecium monocarpellary with marginal placenta.',
      },
    ],
    quickRevisionPoints: [
      'Solanaceae flowers are actinomorphic (radial symmetry); Fabaceae flowers are zygomorphic (bilateral symmetry).',
      'Solanaceae ovary is oblique and bilocular with swollen axile placenta.',
      'Fabaceae corolla exhibits vexillary aestivation: standard (1) + wings (2) + fused keel (2).',
    ],
    commonMistakesToAvoid: [
      {
        mistake: 'Writing actinomorphic symbol for Fabaceae or zygomorphic for Solanaceae.',
        correction: 'Use ⊕ (actinomorphic) for Solanaceae and % or ↑ (zygomorphic) for Fabaceae.',
        why: 'Flower symmetry is a primary diagnostic character in botanical classification.',
      },
    ],
    keyGlossary: [
      { term: 'Papilionaceous', definition: 'Butterfly-shaped corolla characteristic of Fabaceae.' },
      { term: 'Axile Placentation', definition: 'Placentation where ovules are attached to a central axis in a multilocular ovary.' },
    ],
    sourceReferences: [
      {
        name: 'CDC Grade 11 Biology Curriculum',
        url: 'http://lib.moecdc.gov.np/elibrary/pages/download.php?direct=1&noattach=true&ref=9701&ext=pdf&k=',
        retrievedAt: '2026-10-23',
        license: 'public_curriculum',
      },
    ],
    status: 'verified',
    version: 1,
    author: 'NEB Biology Subject Specialist',
    lastUpdated: '2026-10-23',
    readTimeMinutes: 24,
  },

  // =========================================================================
  // 7. ENVIRONMENT SCIENCE - Earth as Closed System & Population (g11-env-c01)
  // =========================================================================
  {
    id: 'note-g11-env-c01',
    chapterId: 'g11-env-c01',
    subjectId: 'g11-sci-env',
    grade: '11',
    stream: 'science',
    title: 'Earth as a Closed System, Ecology & Population Strategies',
    summary:
      'Thermodynamic nature of Earth as a closed system, interspheric biogeochemical flows, trophic energy transfer via Lindeman 10% law, and comparative population dynamics of r-selected versus K-selected species.',
    introduction:
      'Environment Science under NEB Code 4131 treats planet Earth as a holistic thermodynamic and ecological system. While radiant solar energy flows continuously through the biosphere and radiates back to space, chemical matter remains fixed and circulates continuously across abiotic and biotic spheres.',
    sections: [
      {
        heading: 'Earth as a Thermodynamic Closed System',
        content:
          'In thermodynamics:\n' +
          '1. **Open System:** Exchanges both matter and energy with its surroundings.\n' +
          '2. **Closed System:** Exchanges energy (heat and radiation) with its surroundings but essentially NO significant matter.\n' +
          '3. **Isolated System:** Exchanges neither matter nor energy.\n\n' +
          'Earth functions as a **closed system**:\n' +
          '- **Energy Exchange:** Sunlight enters from outer space as shortwave solar radiation ($1361\\text{ W/m}^2$ solar constant) and leaves as longwave infrared thermal radiation.\n' +
          '- **Matter Conservation:** Except for negligible meteorites and minimal atmospheric hydrogen escape, total matter on Earth remains constant.\n' +
          '- **Ecological Implication:** All nutrients, minerals, water, and toxins must be recycled through biogeochemical cycles (Carbon, Nitrogen, Phosphorus, Hydrological). Waste cannot simply "disappear" outside our planetary boundary.',
      },
      {
        heading: 'Population Growth Strategies: r-selected vs K-selected Species',
        content:
          'Ecologist Robert MacArthur and E. O. Wilson introduced $r/K$ selection theory based on the logistic growth equation:\n\n' +
          '$$\\frac{dN}{dt} = rN\\left(1 - \\frac{N}{K}\\right)$$\n\n' +
          'where $r$ is the intrinsic rate of natural increase, $N$ is population size, and $K$ is environmental carrying capacity.\n\n' +
          '**Comparison Table:**\n\n' +
          '| Parameter | r-Selected Species | K-Selected Species |\n' +
          '|---|---|---|\n' +
          '| Strategy | Maximizing reproductive rate ($r$) | Maximizing carrying capacity efficiency ($K$) |\n' +
          '| Environment | Unstable, unpredictable, disturbed | Stable, predictable, crowded |\n' +
          '| Body Size | Small (e.g., insects, rodents, weeds) | Large (e.g., elephants, humans, tigers) |\n' +
          '| Offspring Number | Many, small offspring per reproductive event | Few, large offspring per reproductive event |\n' +
          '| Parental Care | Little to none | Extensive, prolonged parental care |\n' +
          '| Maturation | Rapid maturation, short lifespan | Slow maturation, long lifespan |\n' +
          '| Survivorship Curve | Type III (heavy early mortality) | Type I (low early/middle mortality) |',
      },
    ],
    definitions: [
      {
        term: 'Carrying Capacity (K)',
        nepaliTerm: 'वहन क्षमता',
        definition: 'The maximum population size of a species that a given environment can sustainably support indefinitely without degrading the habitat.',
      },
      {
        term: 'Lindeman 10% Law',
        nepaliTerm: 'लिन्डेम्यानको १०% नियम',
        definition: 'Only approximately 10 percent of the organic energy from one trophic level is transferred to the next higher trophic level; 90% is dissipated as metabolic heat and respiration.',
      },
    ],
    formulas: [
      {
        name: 'Logistic Population Growth',
        latex: '\\frac{dN}{dt} = rN\\left(1 - \\frac{N}{K}\\right)',
        explanation: 'Sigmoidal population growth restricted by environmental resistance',
      },
    ],
    stepByStepExamples: [
      {
        problemStatement:
          'In a grassland ecosystem, green plants synthesize $50,000\\text{ kcal}$ of net primary energy. Calculate the energy available to the tertiary consumers (top carnivores) following Lindeman 10% law.',
        given: ['Producer Energy E₁ = 50,000 kcal', 'Trophic transfer efficiency = 10% = 0.10'],
        toFind: 'Energy at Tertiary Consumer level (E₄)',
        formulaUsed: 'E_{n+1} = E_n × 0.10',
        solutionSteps: [
          'Primary Consumers (Herbivores, E₂): 50,000 × 0.10 = 5,000 kcal',
          'Secondary Consumers (Primary Carnivores, E₃): 5,000 × 0.10 = 500 kcal',
          'Tertiary Consumers (Top Carnivores, E₄): 500 × 0.10 = 50 kcal',
        ],
        finalAnswer: 'Energy available to tertiary consumers is 50 kcal (0.1% of initial primary production).',
      },
    ],
    quickRevisionPoints: [
      'Earth exchanges energy with space but retains constant matter.',
      'r-selected species thrive in disturbed habitats; K-selected species thrive in stable climax ecosystems.',
      'Energy flow in an ecosystem is unidirectional and non-cyclic, whereas nutrient flow is cyclic.',
    ],
    commonMistakesToAvoid: [
      {
        mistake: 'Confusing open and closed systems when describing Earth.',
        correction: 'Earth is closed to matter, but open to energy.',
        why: 'Sunlight constantly enters and thermal radiation exits into outer space.',
      },
    ],
    keyGlossary: [{ term: 'Biogeochemical Cycle', definition: 'The pathway by which a chemical substance moves through biotic and abiotic compartments of Earth.' }],
    sourceReferences: [
      {
        name: 'CDC Grade 11 Environment Science Model Curriculum',
        url: 'https://www.collegenp.com/uploads/pdf/2021/07/class-11-environment-science-model-question.pdf',
        retrievedAt: '2026-10-23',
        license: 'public_curriculum',
      },
    ],
    status: 'verified',
    version: 1,
    author: 'NEB Environmental Science Specialist',
    lastUpdated: '2026-10-23',
    readTimeMinutes: 20,
  },
];
