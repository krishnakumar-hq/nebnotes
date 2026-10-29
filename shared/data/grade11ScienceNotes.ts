import { ChapterNote } from '../types';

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
    summary: 'A complete guide to chemistry, matter, atoms and molecules, relative masses, ions and formula writing, empirical formulae, and percentage composition, with worked answers to the Unit 1 questions.',
    introduction: 'Unit 1 builds the language used throughout chemistry: what substances are made of, how their particles are represented, and how composition is calculated. The worked answers follow the 2024 CDC Grade 11 Chemistry textbook exercise and retain its question numbering.',
    lessonText: `## Contents
1. [Chemistry and matter](#lesson-chemistry-and-matter)
2. [Importance, scope, and branches](#lesson-importance-scope-and-branches)
3. [Atoms, molecules, elements, and compounds](#lesson-atoms-molecules-elements-and-compounds)
4. [Relative masses and the atomic mass unit](#lesson-relative-masses-and-the-atomic-mass-unit)
5. [Ions, radicals, valency, and formula writing](#lesson-ions-valency-and-formula-writing)
6. [Molecular and empirical formulae](#lesson-molecular-and-empirical-formulae)
7. [Percentage composition](#lesson-percentage-composition)
8. [Activities and “Test yourself” answers](#lesson-activities-and-test-yourself-answers)
9. [Textbook exercise: multiple-choice answers](#lesson-exercise-mcq)
10. [Textbook exercise: short-answer solutions](#lesson-exercise-short-answer)
11. [Project work](#lesson-project-work)
12. [Revision checklist](#lesson-revision-checklist)

## Chemistry and matter
Chemistry studies the composition, structure, properties, and transformations of matter. **Matter** has mass and occupies space. A chemical change produces one or more substances with a different composition; burning carbon, for example, forms carbon dioxide: $\\mathrm{C + O_2 \\rightarrow CO_2}$.

Matter may be a **pure substance** or a **mixture**. A pure substance has a fixed composition and characteristic properties. An element contains one kind of atom; a compound contains two or more elements chemically combined in a definite ratio. A mixture contains substances physically combined in variable proportions and can often be separated by physical methods. Elements and compounds are pure substances; air and salt water are mixtures.

## Importance, scope, and branches
Chemistry connects the microscopic particles in materials to their observable properties and to the reactions used to make useful products. It supports biology and medicine (molecules and medicines), agriculture (soil nutrients and fertilizers), physics and materials science (semiconductors, alloys, and batteries), geology (minerals), and environmental science (pollutants and their treatment).

| Branch | Main focus | Example |
|---|---|---|
| Inorganic chemistry | Elements and most compounds not classified as organic | Minerals, salts, metals |
| Organic chemistry | Carbon compounds, especially their structures and reactions | Fuels, polymers, medicines |
| Physical chemistry | Energy, rates, and physical principles of chemical systems | Reaction energy and kinetics |
| Analytical chemistry | Identifying substances and measuring their amounts | Testing drinking water for arsenic |
| Biochemistry | Chemical processes in living organisms | DNA, enzymes, metabolism |
| Nuclear chemistry | Changes in atomic nuclei and radioactivity | Radioisotopes in diagnosis |
| Environmental chemistry | Chemical processes in air, water, and soil | Tracking and reducing pollution |
| Forensic chemistry | Chemical analysis of evidence | Identifying unknown seized substances |

Other applied areas include food, agricultural, medicinal, petroleum, polymer, and geochemistry. Chemistry contributes to society through medicines and diagnostics, safer water, crop nutrients, useful materials, energy storage, and methods for monitoring and reducing pollution. Chemical products also require responsible risk assessment, safe handling, and waste management.

## Atoms, molecules, elements, and compounds
An **atom** is the smallest unit of an element that retains its chemical identity. It has a small, dense nucleus containing protons and neutrons, with electrons around it. Nearly all atomic mass is in the nucleus; an atom is electrically neutral when its proton and electron numbers are equal.

A **molecule** is a discrete, electrically neutral group of two or more atoms joined by chemical bonds. Oxygen gas is made of $\\mathrm{O_2}$ molecules; water is made of $\\mathrm{H_2O}$ molecules. The number of atoms in one molecule is its atomicity: $\\mathrm{O_2}$ is diatomic, $\\mathrm{O_3}$ triatomic, and $\\mathrm{NH_3}$ tetra-atomic. Some elements, such as iron and diamond, are extended structures of atoms rather than separate molecules.

An **element** is a pure substance made from one kind of atom. A **compound** is a pure substance whose different elements are chemically combined in a fixed ratio. Water is a molecular compound; sodium chloride is an ionic compound made of an extended lattice of ions. For ionic solids, use **formula unit** and **formula mass**, not a discrete molecule or molecular mass. A compound has properties different from those of its constituent elements.

Dalton’s historical atomic theory introduced atoms and simple whole-number combining ratios. Modern evidence refines it: atoms of an element can have different masses (isotopes), atoms are divisible into subatomic particles, and chemical reactions rearrange nuclei-preserving atoms rather than creating or destroying them.

## Relative masses and the atomic mass unit
Atoms and molecules are far too small to weigh conveniently in grams one at a time, so their masses are compared with a standard. The unified atomic mass unit is $u$ (also called dalton, Da):
$$1\\,u = \\frac{1}{12}m(^{12}\\mathrm C) \\approx 1.66054\\times10^{-24}\\,\\mathrm g.$$
The carbon-12 reference atom has mass exactly $12\\,u$ by definition.

| Quantity | Meaning | Example and unit |
|---|---|---|
| Atomic mass of an isotope | Mass of one specified atom | A carbon-12 atom is exactly $12\\,u$ |
| Relative atomic mass, $A_r$ | Weighted mean atom mass of an element relative to $m(^{12}\\mathrm C)/12$ | Dimensionless; chlorine is about $35.45$ |
| Relative molecular mass, $M_r$ | Mass of a specified molecule divided by $u$; sum the constituent atomic relative masses | Dimensionless; $M_r(\\mathrm{H_2O})=18.0$ using H=1, O=16 |
| Relative formula mass | Relative mass of a formula unit, commonly an ionic solid | Dimensionless; $M_r(\\mathrm{NaCl})=58.5$ using Na=23, Cl=35.5 |
| Molar mass, $M$ | Mass per mole of specified entities | Has units such as $\\mathrm{g\\,mol^{-1}}$; water is about $18.0\\,\\mathrm{g\\,mol^{-1}}$ |

Relative masses are ratios and therefore have **no units**. Molar mass has units. Their numerical values in $\\mathrm{g\\,mol^{-1}}$ are approximately the same at this level, but they are different quantities. An element’s relative atomic mass may be fractional because it is an abundance-weighted average of naturally occurring isotopes; it does not mean every atom has that fractional mass.

**Example: chloroform.** $M_r(\\mathrm{CHCl_3})=(1\\times12)+(1\\times1)+(3\\times35.5)=119.5$. Thus its relative molecular mass is 119.5 (dimensionless), and its approximate molar mass is $119.5\\,\\mathrm{g\\,mol^{-1}}$.

## Ions, valency, and formula writing
An **ion** is an atom or group of atoms with a net electric charge, formed by loss or gain of electrons. A positive ion is a **cation**; a negative ion is an **anion**. A polyatomic ion carries a charge as a group: nitrate is $\\mathrm{NO_3^-}$ and ammonium is $\\mathrm{NH_4^+}$. A neutral molecule has no net charge. In this school unit, “radical” is used in the older sense of an ion or group of atoms acting as one unit; in modern chemistry, **free radical** specifically means a species with an unpaired electron, so the terms are not interchangeable.

**Valency** is combining capacity, often represented by the magnitude of an ion’s charge in simple formula-writing exercises. A Roman numeral gives a transition-metal ion’s charge in Stock nomenclature: iron(II) is $\\mathrm{Fe^{2+}}$ and iron(III) is $\\mathrm{Fe^{3+}}$. Prefer Stock names to the older ferrous/ferric “-ous/-ic” names.

Common ions: $\\mathrm{Na^+, K^+, Zn^{2+}, Al^{3+}, Fe^{2+}, Fe^{3+}, Cu^+, Cu^{2+}, NH_4^+, H^+, Cl^-, O^{2-}, N^{3-}, OH^-, CN^-, NO_3^-, NO_2^-, SO_4^{2-}, CO_3^{2-}, PO_4^{3-}, C_2O_4^{2-}, MnO_4^-, Cr_2O_7^{2-}}$.

To write an ionic formula, choose subscripts so total positive and negative charge cancel; reduce to the smallest whole-number ratio and use parentheses around a polyatomic ion when more than one is needed. For example, $\\mathrm{Al^{3+}}$ and $\\mathrm{SO_4^{2-}}$ give $\\mathrm{Al_2(SO_4)_3}$ because $2(+3)+3(-2)=0$. Subscripts count atoms inside one species; coefficients count separate species: $\\mathrm{H_2}$ is one hydrogen molecule, $2\\mathrm H$ means two hydrogen atoms, and $2\\mathrm{H_2}$ means two hydrogen molecules.

## Molecular and empirical formulae
A **molecular formula** gives the actual number of each kind of atom in one molecule, e.g. glucose $\\mathrm{C_6H_{12}O_6}$. An **empirical formula** gives the simplest whole-number ratio, e.g. glucose $\\mathrm{CH_2O}$. A **structural formula** shows how atoms are connected, e.g. ethanol $\\mathrm{CH_3CH_2OH}$; different structural formulae can share a molecular formula.

To obtain an empirical formula from a molecular formula, divide all subscripts by their greatest common divisor. To obtain a molecular formula from an empirical formula and molecular mass:
$$n=\\frac{M_r(\\text{compound})}{M_r(\\text{empirical formula})},\\qquad \\text{molecular formula}=n\\times\\text{empirical formula}.$$
The value of $n$ must be a positive whole number. If it is not, check the supplied data, units, and rounding.

**Example: glucose.** Its empirical formula is $\\mathrm{CH_2O}$, whose formula mass is $12+2(1)+16=30$. Given molecular mass $180$, $n=180/30=6$, so its molecular formula is $\\mathrm{C_6H_{12}O_6}$.

## Percentage composition
The mass percentage of element $E$ in a pure compound is:
$$\\%E=\\frac{(\\text{number of E atoms per formula})\\times A_r(E)}{M_r(\\text{formula})}\\times100\\%.$$
Steps: (1) list each element and subscript, (2) multiply each subscript by its relative atomic mass, (3) add the contributions to find formula mass, (4) divide each contribution by the total and multiply by 100. Percentages should sum to approximately 100% (small differences can come from rounding).

**Example: urea, $\\mathrm{CO(NH_2)_2}$.** With C=12, O=16, N=14, H=1, formula mass $=12+16+28+4=60$. Contributions are C=12, O=16, N=28, H=4. Therefore C=$12/60\\times100=20.00\\%$; O=$16/60\\times100=26.67\\%$; N=$28/60\\times100=46.67\\%$; H=$4/60\\times100=6.67\\%$. Sum $=100.01\\%$ from rounding.

**Example: carbon dioxide, $\\mathrm{CO_2}$.** Formula mass $=12+2(16)=44$. Carbon contributes $12/44\\times100=27.27\\%$; oxygen contributes $32/44\\times100=72.73\\%$.

### Activities and “Test yourself” answers
**Activity 1 (Stone Age to Carbon Age).** The phrase describes how control of materials and energy changed society: stone tools gave way to charcoal and coal, iron and steel, cement, fuels, polymers, semiconductors, and engineered carbon materials. Chemistry explains how resources are transformed and helps assess the benefits and environmental costs. “Carbon Age” is a metaphor for modern carbon-based fuels and materials, not a formal geological age.

**Activity 2 (cooking picture).** The picture shows food being cooked over a fire. Cooking produces a mixture of cooked foods, not one uniquely identifiable pure chemical from the image. Heating causes physical changes and chemical reactions such as protein denaturation and browning; cooked food is used for nutrition, flavour, and preservation in some processes. The source picture does not show enough detail to name a single product.

**Test yourself — arsenic in Kathmandu Valley drinking water.** This is analytical chemistry: analysts identify arsenic and measure its concentration. The result supports public-health decisions, source tracing, treatment, and compliance monitoring.

**Test yourself — chemistry in agriculture.** Soil and plant analysis guides fertilizer and lime use; chemistry develops fertilizers, micronutrients, crop-protection products, and safer storage; and chemical testing can detect residues and contaminants. Efficient, evidence-based use reduces waste and environmental harm.

**Activity 3 (gold and water figures).** Gold is an element whose solid is a metallic lattice of gold atoms; water is a compound whose discrete particles are $\\mathrm{H_2O}$ molecules. Their properties differ because gold is a metallic element, whereas water is a molecular compound made from hydrogen and oxygen in a fixed 2:1 atom ratio.

**Test yourself — $\\mathrm{H_2}$ and $\\mathrm{HCl}$.** Both are diatomic molecules. $\\mathrm{H_2}$ is a homonuclear molecule containing two atoms of one element; $\\mathrm{HCl}$ is a heteronuclear molecule and compound containing one hydrogen and one chlorine atom.

**Test yourself — classify $\\mathrm{H, H^+, Cl^-, H_2}$.** H is a neutral atom; $\\mathrm{H^+}$ and $\\mathrm{Cl^-}$ are ions (a cation and an anion, respectively); $\\mathrm{H_2}$ is a neutral diatomic molecule. They are classified by whether each is a single neutral atom, a charged species, or a group of bonded atoms.

**Activity (ethane model).** The ball-and-stick and structural models each show two carbon atoms and six hydrogen atoms: molecular formula $\\mathrm{C_2H_6}$. Dividing subscripts by 2 gives empirical formula $\\mathrm{CH_3}$.

**Activity 4 (balance).** In both drawings, A is the standard/reference and B is the unknown being compared. In the atomic-mass drawing, the carbon-12 atom on pan A is the standard; the cluster of atoms on pan B is the unknown mass to compare against it.

**Activity 6 (pictured products).** (a) Baking soda is used in baking and cleaning; washing soda is used for laundry and water softening; detergent is used to wash clothes; vinegar is used as a food ingredient and preservative. (b–c) Baking soda is sodium hydrogen carbonate, $\\mathrm{NaHCO_3}$ (Na, H, C, O); washing soda is commonly sodium carbonate decahydrate, $\\mathrm{Na_2CO_3\\cdot10H_2O}$ (Na, C, O, H); vinegar’s main acid is acetic acid, $\\mathrm{CH_3COOH}$ (C, H, O). Laundry detergent is a mixture of surfactants and additives, so the packet does not have one molecular formula; its ingredients vary by product.

**Try yourself — iron(III) oxide.** Formula $\\mathrm{Fe_2O_3}$; using Fe=56 and O=16, formula mass $=2(56)+3(16)=160$. The common relative atomic mass of iron is fractional because natural iron is a mixture of isotopes; using 55.85 gives $M_r=159.7$.

**Test yourself — lactic acid.** Empirical formula $\\mathrm{CH_2O}$ has formula mass 30. The source says molecular weight 9, which is impossible because $9/30$ is not a positive integer and is below the empirical formula mass. With the evidently intended value $90$, $n=90/30=3$ and molecular formula is $\\mathrm{C_3H_6O_3}$. The source’s value is corrected transparently here.

**Activity — composition labels.** Different percentage values mean different mass fractions of the listed ingredients; OPC and PPC are distinct cement formulations. For water, $M_r(\\mathrm{H_2O})=18$ and the hydrogen and oxygen contributions are 2 and 16. In 18 g of water: hydrogen mass $=18(2/18)=2$ g; oxygen mass $=18(16/18)=16$ g.

**Test yourself — formula and composition.** Using C=12, H=1, N=14, O=16, S=32:

| Compound | Formula | Formula mass | Mass percentage by element |
|---|---|---:|---|
| Citric acid | $\\mathrm{C_6H_8O_7}$ | 192 | C 37.50%, H 4.17%, O 58.33% |
| Sulfuric acid | $\\mathrm{H_2SO_4}$ | 98 | H 2.04%, S 32.65%, O 65.31% |
| Paracetamol | $\\mathrm{C_8H_9NO_2}$ | 151 | C 63.58%, H 5.96%, N 9.27%, O 21.19% |
| Ammonia | $\\mathrm{NH_3}$ | 17 | N 82.35%, H 17.65% |

**Test yourself — write formulae.** Sodium thiosulfate $\\mathrm{Na_2S_2O_3}$; calcium oxalate $\\mathrm{CaC_2O_4}$; ferric ferrocyanide $\\mathrm{Fe_4[Fe(CN)_6]_3}$; sodium nitroprusside (common dihydrate) $\\mathrm{Na_2[Fe(CN)_5NO]\\cdot2H_2O}$; ammonium acetate $\\mathrm{CH_3COONH_4}$.

### Project work
The following seven government institutions are documented examples of work that uses chemical analysis. This is a representative list, not a claim that it covers every employer or that every listed task is done only by a chemist. The textbook’s “refining” description of Nepal Oil Corporation is imprecise: its documented chemistry role is quality testing for petroleum products it distributes.

| Organization | Chemistry-related work |
|---|---|
| Nepal Oil Corporation | Quality assurance and laboratory testing of petroleum products for distribution. |
| Department of Food Technology and Quality Control | Laboratory analysis of food and feed for quality standards, contaminants, additives, and microbiological quality. |
| National Medicine Laboratory, Department of Drug Administration | Chemical and instrumental testing of medicines; evaluates drug-testing laboratories and reference standards. |
| Nepal Bureau of Standards and Metrology | Chemical and microbiology laboratory testing for product quality standards and certification. |
| Nepal Agricultural Research Council, National Soil Science Research Centre | Soil analysis including pH, texture, nitrogen, phosphorus, potassium, micronutrients, and organic matter to support soil-fertility research. |
| Department of Environment | Air-quality monitoring and environmental monitoring/testing to assess pollution and support environmental standards. |
| National Public Health Laboratory | Clinical chemistry testing, diagnostic laboratory quality assurance, and public-health surveillance. |

These examples are supported by the official organizations’ published functions and services. For a truly comprehensive local directory, students should check current organization structures and contact offices directly. For the pictorial chart, group chemistry applications into health, agriculture, materials, energy, household products, and environment; caption each example with the substance or process involved.

### Textbook exercise: multiple-choice answers
1. **a — neutrons and protons.** They make up nearly all an atom’s mass; electrons contribute very little.
2. **d — the number of protons (the exact defining property).** Isotopes of one element have the same atomic number but different neutron numbers. Their chemical reactivity is also broadly similar because they have the same electron arrangement, so the wording could make **b** seem correct too; “same number of protons” is the unambiguous answer.
3. **a.** A compound is a pure substance of elements chemically combined in fixed proportions. It can be decomposed chemically; it is not a mixture.
4. **b — 17 protons, 17 electrons, 18 neutrons.** For neutral $^{35}_{17}\\mathrm{Cl}$, neutrons $=35-17=18$.
5. **d — $\\mathrm{KClO_4}$.** It contains six atoms per formula unit, more than the other choices.
6. **d — sulfate.** $\\mathrm{SO_4^{2-}}$ has valency 2; nitrate, nitrite, and cyanide each have charge magnitude 1.
7. **c is the closest offered estimate, but the question is imprecise.** One $u$ is exactly one-twelfth the mass of a carbon-12 atom, about $1.66\\times10^{-24}$ g; a hydrogen atom is close to $1u$, but is not its definition.
8. **d — ammonia, $\\mathrm{NH_3}$.** One N plus three H atoms makes four atoms. Ozone is triatomic; ammonium chloride is an ionic formula unit, not a molecule.
9. **d — plaster of Paris, $\\mathrm{CaSO_4\\cdot\\tfrac12H_2O}$.** This hemihydrate hardens after mixing with water and is used in fracture casts. Gypsum, $\\mathrm{CaSO_4\\cdot2H_2O}$, is the mineral from which it is prepared by controlled heating.
10. **d — carbon tetrachloride, $\\mathrm{CCl_4}$.** Its subscripts have no common divisor greater than one, so empirical and molecular formulae match. The source options also give ethanol, whose $\\mathrm{C_2H_6O}$ subscripts likewise reduce by no common divisor; **both c and d are correct**, so this is a multiple-answer item as printed.
11. **d — 36.07%.** Hydrate water mass $=5(18)=90$; total $=63.5+32+4(16)+90=249.5$; percent water $=90/249.5\\times100=36.07\\%$.
12. **c — 20 formula units of calcium carbonate.** Compare relative totals: N atoms $100(14)=1400$; NH$_3$ molecules $30(17)=510$; CaCO$_3$ formula units $20(100)=2000$; O$_2$ molecules $10(32)=320$. The calcium carbonate sample is heaviest.

### Textbook exercise: short-answer solutions
**1. Define chemistry; give four contributions to society.** Chemistry is the study of matter’s composition, structure, properties, and changes. It helps society by: (i) developing medicines, diagnostics, and medical materials; (ii) improving agriculture through soil testing and carefully formulated fertilizers; (iii) producing useful materials, fuels, and energy-storage systems; and (iv) identifying and reducing pollutants while enabling safer water and waste treatment.

**2. Central science; agriculture and medicine.** Chemistry is called the central science because it connects the composition and transformations of matter to biology, physics, geology, medicine, and materials science. Agriculture: (i) tests soil nutrients and pH to guide amendments; (ii) formulates fertilizers and crop-protection products and measures residues. Medicine: (i) designs and manufactures drugs and evaluates their purity; (ii) supports clinical diagnosis with chemical analysis of blood and other samples.

**3. Gypsum, $\\mathrm{CaSO_4\\cdot2H_2O}$.** (a) One formula unit contains $1+1+4+2(2+1)=11$ atoms. It is an ionic crystal, so “formula unit” is more accurate than “molecule.” (b) Formula mass $=40+32+4(16)+2[2(1)+16]=172$. (c) Controlled heating removes part of its water of crystallization to form plaster of Paris, which sets after water is added. (d) Sulfate-group mass $=32+4(16)=96$; percentage sulfate $=96/172\\times100=55.81\\%$. This is the mass percent of the $\\mathrm{SO_4}$ group, distinct from sulfur’s elemental percentage.

**4. Ammonia and ammonium nitrate.** (a) Ammonia $\\mathrm{NH_3}$; ammonium nitrate $\\mathrm{NH_4NO_3}$. (b) Ammonia: N contribution 14, formula mass 17, so N=$14/17\\times100=82.35\\%$. Ammonium nitrate: N contribution $2(14)=28$, formula mass $2(14)+4(1)+3(16)=80$, so N=$28/80\\times100=35.00\\%$. (c) By nitrogen mass fraction, ammonia is higher. Calling it “best” overall needs qualification: anhydrous ammonia requires specialized pressurized handling, while ammonium nitrate is a solid; crop, soil, storage, safety, and local practice determine the appropriate fertilizer.

**5. Complete the cation–anion formula table.** Columns are K$^+$, Zn$^{2+}$, Fe$^{3+}$, Cu$^+$; rows are the printed ions. Balance charges and reduce subscripts:

| Anion | K$^+$ | Zn$^{2+}$ | Fe$^{3+}$ | Cu$^+$ |
|---|---|---|---|---|
| Permanganate, $\\mathrm{MnO_4^-}$ | $\\mathrm{KMnO_4}$ | $\\mathrm{Zn(MnO_4)_2}$ | $\\mathrm{Fe(MnO_4)_3}$ | $\\mathrm{CuMnO_4}$ |
| Manganate, $\\mathrm{MnO_4^{2-}}$ | $\\mathrm{K_2MnO_4}$ | $\\mathrm{ZnMnO_4}$ | $\\mathrm{Fe_2(MnO_4)_3}$ | $\\mathrm{Cu_2MnO_4}$ |
| Dichromate, $\\mathrm{Cr_2O_7^{2-}}$ | $\\mathrm{K_2Cr_2O_7}$ | $\\mathrm{ZnCr_2O_7}$ | $\\mathrm{Fe_2(Cr_2O_7)_3}$ | $\\mathrm{Cu_2Cr_2O_7}$ |
| Oxide, $\\mathrm{O^{2-}}$ | $\\mathrm{K_2O}$ | $\\mathrm{ZnO}$ | $\\mathrm{Fe_2O_3}$ | $\\mathrm{Cu_2O}$ |
| Nitride, $\\mathrm{N^{3-}}$ | $\\mathrm{K_3N}$ | $\\mathrm{Zn_3N_2}$ | $\\mathrm{FeN}$ | $\\mathrm{Cu_3N}$ |
| Phosphate, $\\mathrm{PO_4^{3-}}$ | $\\mathrm{K_3PO_4}$ | $\\mathrm{Zn_3(PO_4)_2}$ | $\\mathrm{FePO_4}$ | $\\mathrm{Cu_3PO_4}$ |

**6. Give two differences.**

| Pair | Difference 1 | Difference 2 |
|---|---|---|
| Atom / molecule | An atom is one atom; a molecule contains two or more bonded atoms. | An atom may be part of an extended solid; a molecule is a discrete species with its own formula. |
| Atomic / molecular mass | Atomic mass refers to an atom; molecular mass to a molecule. | The latter is found by summing atomic masses in the molecular formula; an individual isotopic mass is for a specified isotope. |
| Molecular / empirical formula | Molecular formula gives actual atom counts per molecule. | Empirical formula gives the simplest ratio and may differ (glucose $\\mathrm{C_6H_{12}O_6}$ vs $\\mathrm{CH_2O}$). |
| Atom / ion (“radical” in older school usage) | An atom is neutral; an ion has net charge. | An ion may be one atom or a polyatomic group; an atom is a single nucleus with electrons. |
| Acid / basic radicals (older terminology) | “Acid radical” means an anion, e.g. $\\mathrm{SO_4^{2-}}$. | “Basic radical” means a cation, e.g. $\\mathrm{Ca^{2+}}$; the modern terms anion and cation are clearer. |

**7. Tiny-particle masses and $u$.** (a) An atom or molecule has an extremely small mass, so its mass in grams is inconveniently tiny and difficult to measure directly with an ordinary balance. (b) $1u=\\frac1{12}m(^{12}\\mathrm C)$. With carbon-12 atom mass $1.99265\\times10^{-23}$ g, $1u=(1.99265\\times10^{-23})/12=1.66054\\times10^{-24}$ g, approximately $1.66\\times10^{-24}$ g.

**8. Classify each ion.**

| Name | Formula | Monatomic / polyatomic | Cation / anion |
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
| Ammonium | $\\mathrm{NH_4^+}$ | Polyatomic | Cation |

**9. Ball-and-stick figure.** The two pictured molecules are hydrogen peroxide, each $\\mathrm{H_2O_2}$. Total: 4 oxygen atoms and 4 hydrogen atoms; molecular formula of each molecule $\\mathrm{H_2O_2}$.

**10. Chemistry across science, environment, and electronics.** (a) Chemistry identifies composition and structure, then tests how controlled changes in composition or reaction conditions create materials and products with desired properties; examples include medicines, batteries, and semiconductors. (b) Chemical monitoring identifies contaminants and their concentrations; treatment uses processes such as precipitation, adsorption, and oxidation, while green chemistry seeks to reduce hazardous inputs, waste, and energy use. (c) Chemistry selects and processes semiconductor materials, conductive metals, glass, polymers, battery compounds, and protective coatings; composition and purity strongly affect device performance and lifetime.

**11. Penicillin.** (a) It is a compound because it contains different elements chemically combined in a fixed ratio. (b) For the formula printed in the exercise, $\\mathrm{C_{14}H_{20}N_2SO_4}$, atoms per molecule $=14+20+2+1+4=41$. (c–d) Using C=12, H=1, N=14, S=32, O=16, the printed formula mass is $14(12)+20(1)+2(14)+32+4(16)=312$; C=53.85%, H=6.41%, N=8.97%, S=10.26%, O=20.51%. **Correction:** the printed formula is not the formula of penicillin G (benzylpenicillin). PubChem gives penicillin G as $\\mathrm{C_{16}H_{18}N_2O_4S}$, relative molecular mass about 334.4. Using the rounded school masses, that formula gives 41 atoms and $M_r=334$; C=57.49%, H=5.39%, N=8.38%, S=9.58%, O=19.16%. The exercise calculations above preserve its stated data while making the error explicit.

**12. Structural formula in the figure.** Counting the displayed chain gives molecular formula $\\mathrm{C_6H_{12}O_6}$ (six C, twelve H, six O). Dividing subscripts by 6 gives empirical formula $\\mathrm{CH_2O}$. With C=12, H=1, O=16, molecular mass $=6(12)+12(1)+6(16)=180$; empirical formula mass $=12+2(1)+16=30$. Carbon percentage $=72/180\\times100=40.00\\%$; hydrogen percentage $=12/180\\times100=6.67\\%$.

**13. Nicotine formula from composition.** Assume 100 g: C $=74.02/12=6.168$ mol; N $=17.27/14=1.234$ mol; H $=8.710/1=8.710$ mol. Divide by the smallest: C:N:H $=5.00:1.00:7.06\approx5:1:7$, giving empirical formula $\\mathrm{C_5H_7N}$, empirical formula mass $=81$. Given molecular mass 162, $n=162/81=2$; molecular formula $\\boxed{\\mathrm{C_{10}H_{14}N_2}}$. The rounded percentages are consistent with the stated molecular mass.

### Revision checklist
- Distinguish an element, compound, mixture, atom, molecule, and ion.
- State that $A_r$, $M_r$, and relative formula mass are dimensionless; molar mass has units.
- Use $1u=m(^{12}\\mathrm C)/12$ and explain fractional elemental $A_r$ through isotopes.
- Balance ionic charges and distinguish coefficients from subscripts.
- Reduce molecular formula subscripts to get an empirical formula; use the whole-number factor to reverse the process.
- Show every element’s mass contribution before calculating percentage composition; check that the percentages total about 100%.
- Keep mole conversions, Avogadro’s constant, limiting reactants, and reaction stoichiometry in Unit 2, not Unit 1.

**Scope note.** The CDC Grade 11 Chemistry curriculum calls this area “Foundation and Fundamentals” and specifies general introduction, importance and scope, basic concepts (atoms, molecules, relative masses, amu, radicals, molecular and empirical formulae), and percentage composition. The supplied 2024 feedback-edition textbook titles Unit 1 “Fundamentals of Chemistry.” Mole calculations and stoichiometry begin in Unit 2; atomic structure begins in Unit 3. This lesson follows the textbook’s Unit 1 boundary.

**References consulted.** User-supplied CDC, *Chemistry, Grade 11*, first edition 2024, Unit 1, textbook pages 1–30 (PDF pages 5–34); CDC, *Secondary Level Curriculum 2078*, Chemistry grades 11–12, Scope and Sequence, official PDF https://moecdc.gov.np/storage/gallery/1674713459.pdf; CDC Grade 11 Chemistry page, feedback edition 2081 https://moecdc.gov.np/content/602/chemistry-grade---11/; IUPAC Gold Book, relative molecular mass https://goldbook.iupac.org/terms/view/R05271; NIST, *Guide for the Use of the International System of Units*, SP 811 section 8.4 https://physics.nist.gov/cuu/pdf/sp811.pdf; CIAAW, Abridged Standard Atomic Weights 2024 https://ciaaw.org/abridged-atomic-weights.htm. The CDC curriculum PDF timed out when opened for direct page rendering, but its official indexed full text was searchable and the Unit 1 scope and sequence was verified. The CDC page loads; its download attachment was not exposed by the page viewer. The supplied textbook’s CDC publisher and first-edition statements were read from its cover and publisher pages. The optional college copy was not needed.
`,
    sections: [],
    definitions: [
      { term: 'Atom', definition: 'The smallest unit of an element that retains its chemical identity.' },
      { term: 'Molecule', definition: 'A discrete neutral group of two or more chemically bonded atoms.' },
      { term: 'Relative atomic mass (Ar)', definition: 'The weighted mean mass of an element’s atoms relative to one-twelfth of a carbon-12 atom; dimensionless.' },
      { term: 'Empirical formula', definition: 'The simplest whole-number ratio of atoms in a compound.' },
      { term: 'Ion', definition: 'An atom or group of atoms with a net electric charge.' },
    ],
    formulas: [
      { name: 'Atomic mass unit', latex: '1u=m(^{12}\\mathrm{C})/12', explanation: 'Unified atomic mass unit defined from carbon-12.', units: 'g per atom when converted to grams' },
      { name: 'Molecular formula factor', latex: 'n=M_r/\\text{empirical formula mass}', explanation: 'Multiply all empirical subscripts by the whole-number factor n.' },
      { name: 'Mass percentage', latex: '\\%E=\\frac{n_EA_r(E)}{M_r}\\times100\\%', explanation: 'nE is the number of atoms of E in the formula.' },
    ],
    stepByStepExamples: [],
    quickRevisionPoints: [
      'Relative masses are dimensionless; molar mass carries units such as g mol⁻¹.',
      'Use formula units and relative formula mass for ionic solids such as sodium chloride.',
      'Total ionic formula charge must be zero.',
      'Empirical formulae show the simplest ratio; molecular formulae give actual molecule atom counts.',
      'Percent composition is each element’s mass contribution divided by total formula mass, times 100.',
    ],
    commonMistakesToAvoid: [
      { mistake: 'Calling the formula mass of an ionic solid its molecular mass.', correction: 'Use formula unit and relative formula mass.', why: 'Ionic solids form extended lattices rather than discrete molecules.' },
      { mistake: 'Giving units to relative atomic or molecular mass.', correction: 'These relative quantities are dimensionless; molar mass has units.', why: 'They describe ratios to the atomic mass unit.' },
      { mistake: 'Using only the mass of one atom when finding an element percentage.', correction: 'Multiply atomic mass by the element subscript first.', why: 'The formula may contain several atoms of that element.' },
    ],
    keyGlossary: [
      { term: 'Cation', definition: 'A positively charged ion.' },
      { term: 'Anion', definition: 'A negatively charged ion.' },
      { term: 'Valency', definition: 'Combining capacity; in simple ionic formula writing, often the magnitude of an ion charge.' },
      { term: 'Formula unit', definition: 'The simplest electrically neutral ratio of ions in an ionic solid.' },
      { term: 'Molar mass', definition: 'Mass of one mole of specified entities, usually in g mol⁻¹.' },
    ],
    sourceReferences: [
      { name: 'CDC, Chemistry Grade 11 (first edition, 2024), Unit 1, user-supplied copy', url: 'https://moecdc.gov.np/content/602/chemistry-grade---11/', publisher: 'Curriculum Development Centre, Government of Nepal', retrievedAt: '2026-10-29', license: 'citation_only', notes: 'Textbook cover and publisher statement identify CDC and first edition 2024; PDF supplied by user. Original explanations and independently written solutions.' },
      { name: 'CDC Secondary Level Curriculum 2078, Chemistry grades 11–12', url: 'https://moecdc.gov.np/storage/gallery/1674713459.pdf', publisher: 'Curriculum Development Centre, Government of Nepal', retrievedAt: '2026-10-29', license: 'public_curriculum', notes: 'Official PDF endpoint timed out in page rendering; official indexed text verified the Unit 1 scope and sequence.' },
      { name: 'PubChem: Penicillin G (benzylpenicillin)', url: 'https://pubchem.ncbi.nlm.nih.gov/compound/benzylpenicillin', publisher: 'National Center for Biotechnology Information', retrievedAt: '2026-10-29', license: 'citation_only', notes: 'Formula C16H18N2O4S, molecular weight 334.4 g mol−1; used to identify the exercise formula error.' },
      { name: 'Department of Food Technology and Quality Control, Nepal: Food Regulation', url: 'https://www.dftqc.gov.np/rules/download-%2813%29-1742819788.pdf', publisher: 'Government of Nepal', retrievedAt: '2026-10-29', license: 'citation_only', notes: 'Confirms food-analysis laboratory functions; examples in the project list are suggested leads, not a comprehensive directory.' },
      { name: 'Department of Food Technology and Quality Control: Major Activities', url: 'https://dftqc.gov.np/en/pages/73/13402445/', publisher: 'Government of Nepal', retrievedAt: '2026-10-29', license: 'citation_only' },
      { name: 'National Medicine Laboratory, Department of Drug Administration', url: 'https://www.dda.gov.np/pages/nml/', publisher: 'Government of Nepal', retrievedAt: '2026-10-29', license: 'citation_only' },
      { name: 'Nepal Bureau of Standards and Metrology: Chemical and Microbiology Laboratory', url: 'https://www.nbsm.gov.np/pages/111/45859326/', publisher: 'Government of Nepal', retrievedAt: '2026-10-29', license: 'citation_only' },
      { name: 'Nepal Oil Corporation: Quality Assurance Laboratory Modernization', url: 'https://noc.org.np/publicView/fileData/1116', publisher: 'Government of Nepal', retrievedAt: '2026-10-29', license: 'citation_only' },
      { name: 'Nepal Agricultural Research Council: Soil Data', url: 'https://soil.narc.gov.np/data', publisher: 'Government of Nepal', retrievedAt: '2026-10-29', license: 'citation_only' },
      { name: 'Department of Environment: Status of Air Quality in Nepal, Annual Report 2024', url: 'https://doenv.gov.np/progressfiles/AQMS-Report-2024-1767241449.pdf', publisher: 'Government of Nepal', retrievedAt: '2026-10-29', license: 'citation_only' },
      { name: 'National Public Health Laboratory: Quality Control and Training Department', url: 'https://nphl.gov.np/page?-Training-Department=&id=58&title=Quality-Control-%28QC%29-', publisher: 'Government of Nepal', retrievedAt: '2026-10-29', license: 'citation_only' },
      { name: 'IUPAC Gold Book: relative molecular mass', url: 'https://goldbook.iupac.org/terms/view/R05271', publisher: 'International Union of Pure and Applied Chemistry', retrievedAt: '2026-10-29', license: 'citation_only' },
      { name: 'NIST SP 811: Guide for the Use of the International System of Units, section 8.4', url: 'https://physics.nist.gov/cuu/pdf/sp811.pdf', publisher: 'National Institute of Standards and Technology', retrievedAt: '2026-10-29', license: 'citation_only' },
      { name: 'CIAAW Abridged Standard Atomic Weights 2024', url: 'https://ciaaw.org/abridged-atomic-weights.htm', publisher: 'Commission on Isotopic Abundances and Atomic Weights', retrievedAt: '2026-10-29', license: 'citation_only' },
    ],
    status: 'verified',
    version: 1,
    author: 'NEB Notes Nepal Chemistry Editorial Team',
    verifiedBy: 'Curriculum and calculation review',
    lastUpdated: '2026-10-29',
    readTimeMinutes: 45,
  },
  {
    id: 'note-g11-chem-unit-7-gaseous-state',
    chapterId: 'g11-chem-unit-7-gaseous-state',
    subjectId: 'g11-sci-chem',
    grade: '11',
    stream: 'science',
    unitNumber: 7,
    unitTitle: 'States of Matter',
    title: 'Gaseous State: Boyle’s and Charles’s Laws',
    summary:
      'Use Boyle’s law to relate pressure and volume at constant temperature, Charles’s law to relate volume and absolute temperature at constant pressure, and the combined gas law to solve changes between gas states.',
    introduction:
      'Gas particles move freely and spread to fill their container. Two useful experimental laws describe how the volume of a fixed amount of gas changes when pressure or temperature changes. The controlled conditions matter: Boyle’s law keeps temperature constant, while Charles’s law keeps pressure constant.',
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
  // 5. CHEMISTRY - Hydrocarbons & Markovnikov Rule (g11-chem-c12)
  // =========================================================================
  {
    id: 'note-g11-chem-c12',
    chapterId: 'g11-chem-c12',
    subjectId: 'g11-sci-chem',
    grade: '11',
    stream: 'science',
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
