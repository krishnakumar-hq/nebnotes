// Grade 11 Chemistry - Unit 12: Basic Concept of Organic Chemistry
// Official Source: Curriculum Development Centre (CDC) Nepal Grade 11 Chemistry (2024 Edition, pp. 541–568)
// Design System: Standard 4 Learning Modules (Notes, Solved Examples, Exercises & Practice, Important Questions)

export type ChemistryUnit12Module = 'notes' | 'numericals' | 'exercises' | 'important';

export interface ChemistryUnit12Section {
  id: string;
  number: string;
  title: string;
  learningOutcomes: string[];
  content: string;
}

export interface ChemistryUnit12WorkedExample {
  id: string;
  number: number;
  title: string;
  problem: string;
  givenData: string[];
  formula: string;
  steps: string[];
  result: string;
  note?: string;
}

export interface ChemistryUnit12Mcq {
  id: string;
  sourceId: string;
  question: string;
  choices: string[];
  correct: number;
  explanation: string;
}

export interface ChemistryUnit12Subpart {
  label: string;
  prompt: string;
  answer: string;
}

export interface ChemistryUnit12Question {
  sourceId: string;
  question: string;
  subparts?: ChemistryUnit12Subpart[];
  answer?: string;
  visual?: string;
  important?: boolean;
}

export interface ChemistryUnit12Activity {
  number: number;
  title: string;
  sourceRef: string;
  image?: string;
  imageAlt?: string;
  imageCaption?: string;
  question: string;
  answer: string;
}

export const CHEMISTRY_UNIT12_METADATA = {
  id: 'g11-chem-c10',
  unitNumber: 12,
  title: 'Basic Concept of Organic Chemistry',
  nepaliTitle: 'कार्बनिक रसायनको आधारभूत अवधारणा',
  syllabusRef: 'Curriculum Development Centre (CDC) Grade 11 Chemistry, Unit 12 (pp. 541–568)',
  description: 'Comprehensive study of organic chemistry fundamentals: Vital Force Theory and its dismissal, unique characteristics of carbon, tetracovalency and catenation, classification of organic compounds, alkyl and functional groups, homologous series, chemical formulae (empirical, molecular, structural, condensed, bond-line), cracking and reforming, knocking, octane and cetane numbers, and gasoline additives.',
  totalSections: 7,
  totalWorkedExamples: 4,
  totalMcqs: 15,
  totalShortAnswer: 16,
  totalLongAnswer: 8,
  totalActivities: 4,
  totalImportantQuestions: 6
};

// =========================================================================
// MODULE 1: THEORETICAL NOTES (SECTIONS 12.1 TO 12.7)
// =========================================================================

export const CHEMISTRY_UNIT12_NOTES: ChemistryUnit12Section[] = [
  {
    id: 'intro-and-vital-force',
    number: '12.1',
    title: 'Introduction to Organic Chemistry & Dismissal of Vital Force Theory',
    learningOutcomes: [
      'Define organic chemistry as the study of hydrocarbons and their derivatives',
      'Describe the Vital Force Theory proposed by J.J. Berzelius (1815)',
      'Explain Friedrich Wöhler\'s 1828 laboratory synthesis of urea from ammonium cyanate',
      'Detail the contributions of Kolbe (acetic acid, 1845) and Berthelot (methane, 1856)',
      'List inorganic carbon compound exceptions and justify why they are excluded from organic chemistry'
    ],
    content: `### 12.1.1 Historical Evolution of Organic Chemistry

Historically, chemical substances were categorized based on their origin:
* **Mineral / Inorganic Substances:** Derived from non-living inanimate matter (rocks, ores, salts).
* **Organic Substances:** Derived exclusively from living organisms (plants and animals), such as sugars, fats, urea, and proteins.

In **1815, Swedish chemist Jöns Jacob Berzelius** formalized this belief by proposing the **Vital Force Theory** (*vis vitalis*). He postulated that organic compounds could only be synthesized within living cells under the supernatural influence of a "vital force" inherent to life, and that creating organic matter from purely inorganic laboratory reagents was impossible.

### 12.1.2 Demise of Vital Force Theory: Landmark Laboratory Syntheses

The Vital Force Theory was decisively overthrown by a series of revolutionary nineteenth-century chemical breakthroughs:

1. **Friedrich Wöhler\'s Synthesis of Urea (1828):**
   While attempting to prepare ammonium cyanate by heating potassium cyanate with ammonium chloride, German chemist Friedrich Wöhler unexpectedly synthesized **urea**—an authentic organic compound previously isolated solely from mammalian urine:
   $$\\mathrm{NH_4Cl + KCNO \\longrightarrow NH_4CNO + KCl}$$
   $$\\mathrm{NH_4CNO \\xrightarrow{\\Delta} H_2N-CO-NH_2 \\quad (\\text{Urea})}$$
   This molecular rearrangement proved that organic molecules obey the same fundamental physical and chemical laws as mineral salts and can be created synthetically in the laboratory.

2. **Hermann Kolbe\'s Synthesis of Acetic Acid (1845):**
   Kolbe synthesized **acetic acid** ($\\mathrm{CH_3COOH}$) directly from its constituent chemical elements (carbon, hydrogen, and oxygen), completely banishing the requirement of any living precursor.

3. **Marcellin Berthelot\'s Synthesis of Methane (1856):**
   Berthelot synthesized **methane** ($\\mathrm{CH_4}$) from carbon disulfide ($\\mathrm{CS_2}$) and hydrogen sulfide ($\\mathrm{H_2S}$) over heated copper:
   $$\\mathrm{CS_2 + 2H_2S + 8Cu \\xrightarrow{\\Delta} CH_4 + 4Cu_2S}$$

### 12.1.3 Modern Definition of Organic Chemistry

Organic chemistry is defined as the **chemistry of hydrocarbons (compounds containing solely carbon and hydrogen) and their chemical derivatives**.

### 12.1.4 Inorganic Carbon Exceptions

Although carbon is the defining element of organic chemistry, several simple carbon-containing compounds are traditionally classified under **inorganic chemistry**:
* **Carbon Monoxide ($\\mathrm{CO}$) and Carbon Dioxide ($\\mathrm{CO_2}$)**
* **Carbon Disulfide ($\\mathrm{CS_2}$)**
* **Metal Carbonates (e.g., $\\mathrm{CaCO_3, Na_2CO_3}$) and Bicarbonates ($\\mathrm{NaHCO_3}$)**
* **Metal Cyanides ($\\mathrm{KCN, NaCN}$) and Cyanates ($\\mathrm{KCNO}$)**
* **Metal Carbides (e.g., $\\mathrm{CaC_2, Al_4C_3}$)**

**Scientific Justification:** These compounds possess typical mineral characteristics—they form high-melting ionic crystal lattices, dissociate into simple inorganic ions in water, and exhibit simple stoichiometry devoid of catenated carbon chains or organic isomerism.`
  },
  {
    id: 'separate-study-reasons',
    number: '12.2',
    title: 'Reasons for the Separate Study of Organic Compounds',
    learningOutcomes: [
      'Explain why organic chemistry is treated as a separate, autonomous branch of chemistry',
      'Compare the total number of organic compounds with inorganic compounds',
      'Distinguish between organic and inorganic compounds across physical and chemical parameters'
    ],
    content: `### 12.2.1 Why Study Organic Compounds Separately?

Organic chemistry is recognized as a distinct, major branch of natural science due to four unique factors:

1. **Immense Number of Known Compounds:** Over 10 million organic compounds have been identified, with hundreds of thousands synthesized annually. In contrast, all remaining 117 elements of the periodic table collectively form only around 100,000 inorganic compounds.
2. **Unique Chemical Bonding & Catenation:** Carbon has the extraordinary capability to link with itself through covalent bonds, forming chains of arbitrary length, branches, and rings.
3. **Pervasive Isomerism:** The phenomenon where multiple distinct compounds possess the identical molecular formula but different structural arrangements and properties is widespread in organic chemistry.
4. **Homology:** Organic compounds fall naturally into homologous families (alkanes, alcohols, aldehydes, carboxylic acids), where members share common functional groups, predictable reactions, and graded physical properties.

### 12.2.2 Comparative Summary: Organic vs. Inorganic Compounds

| Comparison Parameter | Organic Compounds | Inorganic Compounds |
| :--- | :--- | :--- |
| **Elemental Composition** | Primarily $\\mathrm{C}$ and $\\mathrm{H}$; often accompanied by $\\mathrm{O, N, S, P, Halogens}$. | Formed by combinations of all 118 known periodic elements. |
| **Nature of Chemical Bonding** | Predominantly **covalent bonds** formed by mutual electron sharing. | Predominantly **electrovalent (ionic) bonds**; coordinate and covalent bonds also occur. |
| **Melting and Boiling Points** | Comparatively **low** (held by relatively weak intermolecular van der Waals forces or dipole-dipole attractions). | Comparatively **high** (held by intense electrostatic lattice attractions between oppositely charged ions). |
| **Combustibility & Flammability** | Highly **combustible** and inflammable; burn in oxygen to yield $\\mathrm{CO_2}$ and $\\mathrm{H_2O}$. | Mostly **non-combustible**; do not readily catch fire or burn under normal conditions. |
| **Solubility Profile** | Generally insoluble in polar water; readily soluble in non-polar organic solvents (benzene, ether, $\\mathrm{CCl_4}$). | Readily soluble in polar solvents (water); generally insoluble in non-polar organic liquids. |
| **Electrical Conductivity** | Non-electrolytes in solution or molten state (do not produce mobile free ions). | Good electrolytes; conduct electricity efficiently in aqueous solution or molten state. |
| **Reaction Rates & Mechanisms** | Reactions occur between **molecules** via covalent bond cleavage and reformation; relatively slow, reversible, and often require catalysts. | Reactions occur between **free ions**; extremely rapid, instantaneous, and stoichiometric. |
| **Isomerism** | Highly characteristic and universal feature. | Rare (restricted mainly to coordination complexes). |`
  },
  {
    id: 'tetracovalency-and-catenation',
    number: '12.3',
    title: 'Tetracovalency and Catenation of Carbon',
    learningOutcomes: [
      'Explain the electronic origin of carbon\'s tetravalency via ground-state and excited-state configurations',
      'Describe sp³, sp², and sp hybridization and bond geometry (109.5°, 120°, 180°)',
      'Define catenation and state the structural conditions necessary for high catenation capacity',
      'Compare carbon catenation with silicon and other Group 14 elements'
    ],
    content: `### 12.3.1 Tetracovalency of Carbon

Carbon ($Z = 6$) has the ground-state electronic configuration:
$$\\mathrm{C_{ground}: 1s^2 \\, 2s^2 \\, 2p_x^1 \\, 2p_y^1 \\, 2p_z^0}$$
In this ground state, carbon has only two unpaired electrons in its valence shell, suggesting a valency of two (divalent).

To form four covalent bonds, carbon absorbs excitation energy (approx. $400\\text{ kJ/mol}$, compensated by the energy liberated upon forming two additional covalent bonds) to promote one electron from the $2s$ orbital into the vacant $2p_z$ orbital:
$$\\mathrm{C_{excited}: 1s^2 \\, 2s^1 \\, 2p_x^1 \\, 2p_y^1 \\, 2p_z^1}$$
With four half-filled atomic orbitals, carbon exhibits **tetracovalency**—sharing its four valence electrons with four other atoms to achieve a stable octet ($2s^2 2p^6$, neon configuration).

### 12.3.2 Hybridization and Geometrical Orientations

Carbon utilizes three hybridization modes to achieve stable spatial orientations:

1. **$sp^3$ Hybridization (Tetrahedral):**
   * One $2s$ and three $2p$ orbitals mix to form four equivalent $sp^3$ hybrid orbitals directed toward the vertices of a regular tetrahedron.
   * Bond angle: **$109.5^\\circ$** ($109^\\circ 28'$).
   * Forms $4\\sigma$ bonds (e.g., methane $\\mathrm{CH_4}$, ethane $\\mathrm{C_2H_6}$).
2. **$sp^2$ Hybridization (Trigonal Planar):**
   * One $2s$ and two $2p$ orbitals mix to form three coplanar $sp^2$ hybrid orbitals; the remaining unhybridized $2p$ orbital lies perpendicular to the plane.
   * Bond angle: **$120^\\circ$**.
   * Forms $3\\sigma$ bonds and $1\\pi$ bond (e.g., ethene $\\mathrm{H_2C=CH_2}$).
3. **$sp$ Hybridization (Linear):**
   * One $2s$ and one $2p$ orbital mix to form two collinear $sp$ hybrid orbitals; two unhybridized $2p$ orbitals remain mutually perpendicular.
   * Bond angle: **$180^\\circ$**.
   * Forms $2\\sigma$ bonds and $2\\pi$ bonds (e.g., ethyne $\\mathrm{HC\\equiv CH}$).

### 12.3.3 Catenation: The Structural Backbone of Organic Matter

**Catenation** is the inherent property of an element by which its atoms unite with one another through strong covalent bonds to form straight chains, branched frameworks, or closed rings of varying sizes.

**Conditions Governing Maximum Catenation in Carbon:**
1. **Valency $\\ge 2$:** Carbon is tetravalent, enabling each atom to link simultaneously to adjacent carbons while binding functional groups or hydrogen.
2. **Exceptional Bond Enthalpy ($E_{\\mathrm{C-C}}$):** The carbon-carbon single bond enthalpy is remarkably high (**$348\\text{ kJ/mol}$**), surpassing all other elements:
   $$E_{\\mathrm{C-C}} (348\\text{ kJ/mol}) > E_{\\mathrm{Si-Si}} (222\\text{ kJ/mol}) > E_{\\mathrm{Ge-Ge}} (167\\text{ kJ/mol}) > E_{\\mathrm{Sn-Sn}} (155\\text{ kJ/mol})$$
3. **Small Atomic Radius ($77\\text{ pm}$):** The small size of carbon allows atomic nuclei to approach closely, creating effective orbital overlap and chemically durable $\\sigma$ and $\\pi$ bonds resistant to environmental oxidation.
4. **Absence of Low-Lying $d$-Orbitals:** Unlike silicon, carbon cannot expand its octet beyond eight electrons, protecting its covalent chain from nucleophilic displacement reactions.`
  },
  {
    id: 'classification-of-organic-compounds',
    number: '12.4',
    title: 'Classification of Organic Compounds',
    learningOutcomes: [
      'Classify organic compounds into acyclic (aliphatic) and cyclic systems',
      'Distinguish between saturated and unsaturated hydrocarbons',
      'Differentiate between homocyclic (carbocyclic) and heterocyclic systems',
      'Distinguish alicyclic from aromatic compounds and benzenoid from non-benzenoid aromatics'
    ],
    content: `### 12.4.1 Comprehensive Classification Scheme

Organic compounds are systematically classified based on the carbon skeleton and presence of heteroatoms:

$$\\boxed{\\textbf{ORGANIC COMPOUNDS}}$$
$$\\swarrow \\qquad \\searrow$$
$$\\boxed{\\textbf{Open-Chain (Acyclic / Aliphatic)}} \\qquad \\qquad \\boxed{\\textbf{Closed-Chain (Cyclic / Ring)}}$$
$$\\swarrow \\qquad \\searrow \\qquad \\qquad \\qquad \\qquad \\swarrow \\qquad \\searrow$$
$$\\text{Saturated (Alkanes)} \\quad \\text{Unsaturated (Alkenes/Alkynes)} \\quad \\boxed{\\textbf{Homocyclic (Carbocyclic)}} \\quad \\boxed{\\textbf{Heterocyclic}}$$
$$\\qquad \\qquad \\qquad \\qquad \\qquad \\qquad \\qquad \\qquad \\swarrow \\qquad \\searrow \\qquad \\qquad \\swarrow \\qquad \\searrow$$
$$\\qquad \\qquad \\qquad \\qquad \\qquad \\qquad \\qquad \\text{Alicyclic} \\quad \\text{Aromatic} \\quad \\text{Alicyclic} \\quad \\text{Aromatic}$$

### 12.4.2 Major Classes & Representative Examples

1. **Open-Chain / Acyclic / Aliphatic Compounds:**
   * Contain open carbon chains (straight or branched) with terminal carbon atoms not linked in a ring.
   * **Saturated Alkanes:** Contain only single $\\mathrm{C-C}$ bonds (e.g., propane $\\mathrm{CH_3CH_2CH_3}$, 2-methylpropane $\\mathrm{CH(CH_3)_3}$).
   * **Unsaturated Alkenes & Alkynes:** Contain carbon-carbon double or triple bonds (e.g., propene $\\mathrm{CH_3CH=CH_2}$, propyne $\\mathrm{CH_3C\\equiv CH}$).

2. **Closed-Chain / Cyclic Compounds:**
   * Contain at least one closed ring of bonded atoms.
   * **A. Homocyclic / Carbocyclic Compounds:** Rings formed entirely of carbon atoms.
     * **Alicyclic Compounds:** Cyclic compounds resembling aliphatic hydrocarbons in chemical behavior (e.g., cyclopropane $\\mathrm{C_3H_6}$, cyclobutane $\\mathrm{C_4H_8}$, cyclohexane $\\mathrm{C_6H_{12}}$).
     * **Aromatic Compounds:** Cyclic, planar, fully conjugated systems possessing $(4n+2)\\pi$ delocalized electrons (Hückel's rule):
       * *Benzenoid Aromatics:* Contain one or more benzene rings (e.g., benzene $\\mathrm{C_6H_6}$, toluene $\\mathrm{C_6H_5CH_3}$, naphthalene $\\mathrm{C_{10}H_8}$).
       * *Non-Benzenoid Aromatics:* Aromatic compounds lacking a benzene ring (e.g., tropolone, azulene).
   * **B. Heterocyclic Compounds:** Rings containing one or more heteroatoms (atoms other than carbon, such as $\\mathrm{O, N, S}$):
     * **Alicyclic Heterocyclic:** e.g., Oxirane (ethylene oxide, with $\\mathrm{O}$), Tetrahydrofuran (THF).
     * **Aromatic Heterocyclic:** e.g., Furan (with $\\mathrm{O}$), Thiophene (with $\\mathrm{S}$), Pyrrole (with $\\mathrm{NH}$), Pyridine (with $\\mathrm{N}$).`
  },
  {
    id: 'alkyl-functional-groups-homology',
    number: '12.5',
    title: 'Alkyl Groups, Functional Groups, and Homologous Series',
    learningOutcomes: [
      'Define alkyl radicals and derive their names from parent alkanes',
      'Define a functional group and identify all 17 classes from the official textbook syllabus',
      'Explain the characteristics and significance of homologous series'
    ],
    content: `### 12.5.1 Alkyl Groups (Radicals)

An **alkyl group** (represented by symbol $R-$) is a univalent radical derived from an alkane by removing one hydrogen atom:
$$\\mathrm{Alkane \\, (C_nH_{2n+2}) \\xrightarrow{-H} Alkyl \\, (C_nH_{2n+1}-)}$$
* $\\mathrm{CH_4} \\xrightarrow{-H} -\\mathrm{CH_3}$ (Methyl)
* $\\mathrm{CH_3CH_3} \\xrightarrow{-H} -\\mathrm{CH_2CH_3}$ or $-\\mathrm{C_2H_5}$ (Ethyl)
* $\\mathrm{CH_3CH_2CH_3} \\xrightarrow{-H} -\\mathrm{CH_2CH_2CH_3}$ (n-Propyl) or $-\\mathrm{CH(CH_3)_2}$ (Isopropyl)
* $\\mathrm{CH_3CH_2CH_2CH_3} \\xrightarrow{-H}$ n-Butyl, sec-Butyl, Isobutyl, and tert-Butyl radicals.

### 12.5.2 Functional Groups: The Active Chemical Centers

A **functional group** is an atom or specific collection of bonded atoms within a molecule that determines its characteristic chemical reactivity and properties. The hydrocarbon backbone ($R-$) governs mostly physical properties (solubility, melting/boiling points).

#### Official Seventeen-Class Functional Groups Table:

| S.N. | Class of compound | Functional-group structure | Name of group | General formula | Representative example |
| :---: | :--- | :--- | :--- | :--- | :--- |
| 1 | **Haloalkanes** | –X (X = F, Cl, Br, I) | Halogeno (halo) | R–X | Chloroethane, CH₃CH₂Cl |
| 2 | **Alcohols / Phenols** | –OH | Hydroxyl | R–OH / Ar–OH | Ethanol, C₂H₅OH |
| 3 | **Ethers** | –O– | Ether / alkoxy | R–O–R′ | Dimethyl ether, CH₃OCH₃ |
| 4 | **Aldehydes** | –CHO | Formyl / aldehyde | R–CHO | Ethanal, CH₃CHO |
| 5 | **Ketones** | &gt;C=O | Carbonyl / keto | R–CO–R′ | Propanone, CH₃COCH₃ |
| 6 | **Carboxylic acids** | –COOH | Carboxyl | R–COOH | Ethanoic acid, CH₃COOH |
| 7 | **Acyl halides** | –COX | Acyl halide | R–COX | Ethanoyl chloride, CH₃COCl |
| 8 | **Amides** | –CONH₂ | Amide | R–CONH₂ | Ethanamide, CH₃CONH₂ |
| 9 | **Acid anhydrides** | –CO–O–CO– | Acid anhydride | (RCO)₂O | Ethanoic anhydride, (CH₃CO)₂O |
| 10 | **Esters** | –COO– | Ester | R–COO–R′ | Methyl ethanoate, CH₃COOCH₃ |
| 11 | **Azo compounds** | –N=N– | Azo | R–N=N–R′ | Azobenzene, C₆H₅–N=N–C₆H₅ |
| 12 | **Nitro compounds** | –NO₂ | Nitro | R–NO₂ | Nitroethane, CH₃CH₂NO₂ |
| 13 | **Amines** | –NH₂ / –NHR / –NR₂ | Amino | R–NH₂ / R₂NH / R₃N | Ethanamine, C₂H₅NH₂ |
| 14 | **Nitroso compounds** | –N=O | Nitroso | R–N=O | Nitrosobenzene, C₆H₅NO |
| 15 | **Sulphonic acids** | –SO₃H | Sulphonic acid | R–SO₃H | Benzenesulphonic acid, C₆H₅SO₃H |
| 16 | **Nitriles (cyanides)** | –C≡N | Cyano / nitrile | R–C≡N | Ethanenitrile, CH₃CN |
| 17 | **Thiocyanates** | –S–C≡N | Thiocyanato | R–SCN | Ethyl thiocyanate, C₂H₅SCN |

### 12.5.3 Homologous Series

A **homologous series** is a family of structurally related organic compounds containing the same functional group, where members can be represented by a common general molecular formula.

#### Core Characteristics of a Homologous Series:

| S.N. | Characteristic | Explanation | Example or clarification |
| :---: | :--- | :--- | :--- |
| 1 | **Common general formula** | Members of a homologous series follow the same general molecular formula for that family. | Alkanes: CₙH₂ₙ₊₂; saturated acyclic monohydric alcohols: CₙH₂ₙ₊₁OH |
| 2 | **Same functional group** | Members of the same series have the same characteristic functional group, where applicable. | Alcohols contain the hydroxyl group (–OH); carboxylic acids contain the carboxyl group (–COOH). |
| 3 | **Successive difference** | Two consecutive members differ by one methylene unit, –CH₂–. | CH₄, C₂H₆, C₃H₈ for alkanes; CH₃OH, C₂H₅OH, C₃H₇OH for alcohols. |
| 4 | **Relative molecular mass difference** | The relative molecular mass of consecutive members differs by 14 u; the corresponding molar mass difference is 14 g mol⁻¹. | One –CH₂– unit contributes 12 + 2(1) = 14. |
| 5 | **Similar chemical properties** | Members usually show similar characteristic chemical behaviour because they share a functional group or structural family, although reactivity can vary with structure. | Members of an alcohol homologous series undergo characteristic esterification, oxidation, and dehydration reactions. |
| 6 | **Gradation in physical properties** | Physical properties change progressively with increasing molecular size. | Boiling point commonly increases with chain length; other trends depend on the family and should not be described as universally smooth. |
`
  },
  {
    id: 'chemical-formulae-types',
    number: '12.6',
    title: 'Types of Chemical Formulae in Organic Chemistry',
    learningOutcomes: [
      'Define empirical, molecular, structural, condensed, and bond-line formulae',
      'Convert structures between expanded, condensed, and bond-line representations',
      'Calculate molecular formula from empirical formula and molecular mass'
    ],
    content: `### 12.6.1 Chemical Formula Representations

Organic molecules can be depicted using five distinct notations:

1. **Empirical Formula:**
   * Shows the simplest whole-number ratio of atoms of each element in the compound.
   * Derived directly from percentage elemental composition.
   * *Example:* Glucose ($\\mathrm{CH_2O}$), Benzene ($\\mathrm{CH}$), Acetic acid ($\\mathrm{CH_2O}$).

2. **Molecular Formula:**
   * Represents the actual total number of atoms of each element present in one molecule.
   * Related to empirical formula by:
     $$\\mathrm{Molecular\\ Formula = (Empirical\\ Formula)_n}$$
     $$n = \\frac{\\text{Molar Mass}}{\\text{Empirical Formula Mass}}$$
   * *Example:* Glucose ($\\mathrm{C_6H_{12}O_6}$, where $n = 6$), Benzene ($\\mathrm{C_6H_6}$, where $n = 6$), Acetic acid ($\\mathrm{C_2H_4O_2}$, where $n = 2$).

3. **Expanded Structural (Dash) Formula:**
   * Shows every individual atom and explicitly illustrates each covalent single, double, or triple bond as an individual dash ($-$).

4. **Condensed / Contracted Formula:**
   * Omits individual covalent single bonds, grouping identical adjacent atoms or methylene units with numerical subscripts.
   * *Example:* Butane is written as $\\mathrm{CH_3CH_2CH_2CH_3}$ or $\\mathrm{CH_3(CH_2)_2CH_3}$.

5. **Bond-Line (Skeletal) Notation:**
   * Carbon atoms and their attached hydrogens are not written out explicitly.
   * The carbon framework is represented by a zig-zag line:
     * **Line vertices and ends:** Represent carbon atoms with their required complement of hydrogens.
     * **Double/Triple lines:** Represent double or triple bonds.
     * **Heteroatoms ($\\mathrm{O, N, S, Halogens}$):** Are explicitly written, along with any hydrogens directly bonded to them ($-\\mathrm{OH, -NH_2}$).
   * *Examples:* Butane is drawn as a 3-segment zig-zag ($\\sim\\sim$); Ethanol is a 2-segment line ending in $-\\mathrm{OH}$.`
  },
  {
    id: 'cracking-reforming-fuel-quality',
    number: '12.7',
    title: 'Cracking, Reforming, Fuel Quality & Knocking',
    learningOutcomes: [
      'Define thermal and catalytic cracking and state their operational conditions',
      'Explain reforming (platforming / aromatization) of straight-chain alkanes to aromatic hydrocarbons',
      'Explain engine knocking, anti-knocking properties, and the Octane Number scale',
      'Explain Cetane Number as the quality metric for diesel fuel',
      'Describe gasoline additives (TEL) and explain why leaded petrol is environmentally banned'
    ],
    content: `### 12.7.1 Cracking (Pyrolysis) of Petroleum Fractions

**Cracking** is the thermal or catalytic cleavage of high-molecular-weight, high-boiling, long-chain hydrocarbons into lower-molecular-weight, volatile, and commercially valuable hydrocarbons (gasoline and alkenes) through homolytic cleavage of $\\mathrm{C-C}$ and $\\mathrm{C-H}$ bonds:

1. **Thermal Cracking (Pyrolysis):**
   * Carried out at high temperatures ($450\\text{--}750^\\circ\\mathrm{C}$) under elevated pressures ($1\\text{--}70\\text{ atm}$) in the absence of air/catalyst.
   * Produces substantial amounts of lower alkenes (ethene, propene).
2. **Catalytic Cracking:**
   * Performed at milder temperatures ($400\\text{--}500^\\circ\\mathrm{C}$) and lower pressures ($1\\text{--}5\\text{ atm}$) in the presence of a catalyst.
   * Catalyst: Synthetic **silica-alumina ($\\mathrm{SiO_2 : Al_2O_3}$ in 4:1 ratio)** or zeolites.
   * Yields high-octane gasoline rich in branched-chain alkanes and aromatics.
   * *Example Reaction:*
     $$\\mathrm{C_{10}H_{22} \\xrightarrow{450^\\circ\\mathrm{C}, \\, \\mathrm{SiO_2/Al_2O_3}} C_5H_{12} \\, (\\text{pentane}) + C_5H_{10} \\, (\\text{pentene})}$$

### 12.7.2 Reforming (Aromatization / Platforming)

**Reforming** is the chemical restructuring of straight-chain aliphatic hydrocarbons ($C_6\\text{--}C_8$) into branched and cyclic aromatic hydrocarbons without altering the total carbon count:
* Carried out at **$670\\text{ K}$** ($400\\text{--}500^\\circ\\mathrm{C}$) under $10\\text{--}20\\text{ atm}$ pressure over a **Platinum catalyst supported on alumina ($\\mathrm{Pt/Al_2O_3}$)**, which is why the industrial process is called **Platforming**.
* *Conversion of n-Hexane to Benzene:*
  $$\\mathrm{CH_3(CH_2)_4CH_3 \\xrightarrow{670\\text{ K, Pt}} C_6H_6 \\, (\\text{Benzene}) + 4H_2\\uparrow}$$
* *Conversion of n-Heptane to Toluene:*
  $$\\mathrm{CH_3(CH_2)_5CH_3 \\xrightarrow{670\\text{ K, Pt}} C_6H_5CH_3 \\, (\\text{Toluene}) + 4H_2\\uparrow}$$

### 12.7.3 Engine Knocking and Octane Number

In internal combustion engines, a compressed gasoline-air mixture is ignited by a spark plug:
* **Knocking:** Inferior fuels burn irregularly and prematurely before the spark fires (pre-ignition). This premature explosion slams against the upward-moving piston, causing loss of power, engine overheating, and a sharp metallic sound termed **knocking**.
* **Anti-knocking Property:** The capability of a gasoline fuel to resist premature explosive detonation under high compression ratios.

#### The Octane Number Scale:
An arbitrary rating scale based on two reference hydrocarbons:
1. **n-Heptane ($\\mathrm{CH_3(CH_2)_5CH_3}$):** Straight-chain alkane that knocks violently; assigned **Octane Number = 0**.
2. **Iso-octane (2,2,4-trimethylpentane):** Highly branched alkane that burns smoothly; assigned **Octane Number = 100**.

$$\\mathrm{Octane\\ Number = \\text{Percentage by volume of iso-octane in a blend with n-heptane}}$$
For example, **Octane Number 85** signifies that the fuel has the identical anti-knocking combustion characteristics as a mixture containing **$85\\%$ iso-octane and $15\\%$ n-heptane by volume**.

#### Structural Rules Governing Octane Number:
* Straight-chain alkanes have very low octane ratings (n-heptane = 0; n-octane = -19).
* **Branching** increases the octane rating significantly (2,2,4-trimethylpentane = 100).
* **Cyclic compounds and alkenes** have higher octane numbers than corresponding straight alkanes.
* **Aromatic hydrocarbons** possess exceptionally high octane values (benzene = 106, toluene = 120).

#### Comparative Summary: Cracking vs. Reforming

| Parameter | Cracking (Pyrolysis) | Reforming (Platforming / Aromatization) |
| :--- | :--- | :--- |
| **Primary Objective** | Cleaves higher-molecular-weight long chains into lower volatile hydrocarbons. | Rearranges straight-chain alkanes into branched or aromatic hydrocarbons without loss of carbon atoms. |
| **Molecular Size Change** | Carbon chain length decreases (e.g., C₁₀ → C₅ + C₅). | Carbon number remains unchanged (e.g., C₆H₁₄ → C₆H₆ + 4H₂). |
| **Typical Conditions** | Thermal (450–750°C, 1–70 atm) or Catalytic (400–500°C, SiO₂/Al₂O₃ zeolite). | 670 K (400–500°C), 10–20 atm over Pt/Al₂O₃ catalyst. |
| **Primary Products** | Light alkanes (petrol) and lower alkenes (ethene, propene). | Branched alkanes, cycloalkanes, and high-octane aromatics (benzene, toluene). |

### 12.7.4 Cetane Number (Diesel Fuel Rating)

While gasoline engines require fuels that resist spontaneous ignition, **diesel engines** rely on compression ignition without a spark plug:
* **Cetane Number:** Measures the ignition delay and quality of diesel fuel.
* **Reference Scale:**
  * **Cetane (n-hexadecane, $\\mathrm{C_{16}H_{34}}$):** Ignites very rapidly; assigned **Cetane Number = 100**.
  * **$\\alpha$-Methylnaphthalene ($\\mathrm{C_{11}H_{10}}$):** Ignites very slowly; assigned **Cetane Number = 0**.
* High-cetane diesel fuels ignite promptly upon injection, ensuring smooth engine operation.

#### Comparative Summary: Octane Number vs. Cetane Number

| Comparison Feature | Octane Number | Cetane Number |
| :--- | :--- | :--- |
| **Fuel Type Evaluated** | Gasoline / Petrol (spark-ignition internal combustion engines). | Diesel fuel (compression-ignition engines). |
| **Desired Fuel Quality** | High resistance to auto-ignition / pre-ignition knocking. | Short ignition delay and rapid spontaneous ignition under compression. |
| **Zero Reference (0)** | n-Heptane (CH₃(CH₂)₅CH₃, knocks severely). | α-Methylnaphthalene (C₁₁H₁₀, slow ignition). |
| **Hundred Reference (100)** | Iso-octane (2,2,4-trimethylpentane, burns smoothly). | Cetane (n-hexadecane, C₁₆H₃₄, ignites immediately). |
| **Structural Relationship** | Higher for branched, cyclic, and aromatic hydrocarbons. | Higher for unbranched, long straight-chain hydrocarbons. |

### 12.7.5 Gasoline Additives and Environmental Lead Ban

To boost octane ratings economically, anti-knocking additives were historically introduced:
* **Tetraethyl Lead (TEL, $\\mathrm{(C_2H_5)_4Pb}$):** Added in tiny fractions ($0.01\\%$) to gasoline; thermally decomposes into ethyl free radicals that scavenge chain-propagating radicals, preventing pre-ignition.
* **Role of Ethylene Dibromide Scavenger:** When TEL burns, it forms non-volatile lead oxide ($\\mathrm{PbO}$), which deposits inside the cylinder and destroys spark plugs. **Ethylene dibromide ($\\mathrm{BrCH_2CH_2Br}$)** is co-mixed to react with lead:
  $$\\mathrm{PbO + C_2H_4Br_2 \\longrightarrow PbBr_2\\uparrow + CO + H_2O}$$
  Volatile lead dibromide ($\\mathrm{PbBr_2}$) escapes through the exhaust.
* **Environmental Ban on Leaded Petrol:** Escaping lead fumes cause severe airborne environmental pollution, irreversible neurotoxicity in children (cognitive impairment, lowered IQ), cardiovascular damage, and permanently deactivate catalytic converters. Leaded petrol is now globally banned and replaced by high-octane aromatic platformates and oxygenates (ethanol, MTBE).`
  }
];

// =========================================================================
// MODULE 2: SOLVED EXAMPLES & NUMERICALS
// =========================================================================

export const CHEMISTRY_UNIT12_WORKED: ChemistryUnit12WorkedExample[] = [
  {
    id: 'u12-ex-1',
    number: 1,
    title: 'Determination of Empirical and Molecular Formula from Elemental Composition',
    problem: 'An organic compound contains 40.0% Carbon, 6.67% Hydrogen, and 53.33% Oxygen by mass. If its vapor density is determined to be 30, calculate the empirical formula and molecular formula of the compound.',
    givenData: [
      'Percentage of Carbon (%C) = 40.0%',
      'Percentage of Hydrogen (%H) = 6.67%',
      'Percentage of Oxygen (%O) = 53.33%',
      'Vapor Density (V.D.) = 30'
    ],
    formula: 'Molar Mass = 2 * Vapor Density; n = (Molar Mass) / (Empirical Formula Mass); Molecular Formula = (Empirical Formula)_n',
    steps: [
      'Step 1: Calculate moles of each element in 100 g of compound:',
      'Moles of C = 40.0 / 12 = 3.333 mol',
      'Moles of H = 6.67 / 1 = 6.670 mol',
      'Moles of O = 53.33 / 16 = 3.333 mol',
      'Step 2: Calculate simplest molar ratio by dividing by lowest value (3.333):',
      'C : H : O = (3.333/3.333) : (6.670/3.333) : (3.333/3.333) = 1 : 2 : 1',
      'Therefore, Empirical Formula = CH₂O',
      'Step 3: Calculate empirical formula mass:',
      'Empirical Formula Mass = 12 + (2 * 1) + 16 = 30 g/mol',
      'Step 4: Calculate molecular mass from vapor density:',
      'Molecular Mass = 2 * Vapor Density = 2 * 30 = 60 g/mol',
      'Step 5: Determine multiplier n:',
      'n = Molecular Mass / Empirical Mass = 60 / 30 = 2',
      'Step 6: Determine molecular formula:',
      'Molecular Formula = (CH₂O)₂ = C₂H₄O₂ (Acetic acid / Ethanoic acid)'
    ],
    result: 'Empirical Formula = CH₂O; Molecular Formula = C₂H₄O₂ (Ethanoic acid, M = 60 g/mol)',
    note: 'Reasonableness check: Carbon mass percent in C₂H₄O₂ = (24/60) * 100% = 40.0%, precisely matching the initial analytical data.'
  },
  {
    id: 'u12-ex-2',
    number: 2,
    title: 'Determination of Empirical Formula from Hydrocarbon Combustion Data',
    problem: 'Complete combustion of 0.44 g of a gaseous hydrocarbon produced 1.32 g of Carbon Dioxide (CO₂) and 0.72 g of Water (H₂O). Determine the empirical formula of the hydrocarbon.',
    givenData: [
      'Mass of hydrocarbon sample = 0.44 g',
      'Mass of CO₂ produced = 1.32 g',
      'Mass of H₂O produced = 0.72 g'
    ],
    formula: 'Mass of C = (12/44) * Mass of CO₂; Mass of H = (2/18) * Mass of H₂O',
    steps: [
      'Step 1: Calculate mass of Carbon in sample:',
      'Mass of C = (12 / 44) * 1.32 g = 0.36 g',
      'Step 2: Calculate mass of Hydrogen in sample:',
      'Mass of H = (2 / 18) * 0.72 g = 0.08 g',
      'Check sum: 0.36 g + 0.08 g = 0.44 g (confirms compound is a pure hydrocarbon)',
      'Step 3: Calculate number of moles of C and H:',
      'Moles of C = 0.36 / 12 = 0.030 mol',
      'Moles of H = 0.08 / 1 = 0.080 mol',
      'Step 4: Find simplest atomic ratio:',
      'C : H = (0.030 / 0.030) : (0.080 / 0.030) = 1 : 2.667',
      'Step 5: Convert fractional ratio to whole numbers by multiplying by 3:',
      'C = 1 * 3 = 3',
      'H = 2.667 * 3 = 8'
    ],
    result: 'Empirical Formula = C₃H₈ (Propane, which is also its molecular formula since n = 1)',
    note: 'Hydrocarbons with odd valencies are impossible; the whole number multiplier 3 resolves the 2.667 fractional ratio.'
  },
  {
    id: 'u12-ex-3',
    number: 3,
    title: 'Calculation of Octane Number of a Binary Fuel Blend',
    problem: 'A laboratory fuel sample is formulated by blending 170 mL of iso-octane (2,2,4-trimethylpentane) and 30 mL of n-heptane. Determine the octane number of this fuel blend, and state whether it would perform well in a modern high-compression motorcycle engine.',
    givenData: [
      'Volume of iso-octane = 170 mL',
      'Volume of n-heptane = 30 mL',
      'Total volume of blend = 170 + 30 = 200 mL'
    ],
    formula: 'Octane Number = (Volume of iso-octane / Total Volume of Fuel) * 100',
    steps: [
      'Step 1: Calculate total volume of fuel blend:',
      'Total Volume = 170 mL + 30 mL = 200 mL',
      'Step 2: Calculate volume percentage of iso-octane:',
      'Percentage iso-octane = (170 mL / 200 mL) * 100% = 85%',
      'Step 3: Apply the definition of Octane Number:',
      'Octane Number is defined as the volume percentage of iso-octane in an iso-octane/n-heptane blend having identical anti-knocking resistance.'
    ],
    result: 'Octane Number = 85',
    note: 'Evaluation: Modern motorcycle engines with compression ratios above 9:1 generally require fuels with Octane Number ≥ 90 to 95. An octane rating of 85 will cause knocking under heavy acceleration and high thermal loads.'
  },
  {
    id: 'u12-ex-4',
    number: 4,
    title: 'Molecular Formula Determination from Empirical Formula and Molecular Weight',
    problem: 'An organic compound has an empirical formula of CH₂O and an experimentally determined molecular weight of 90 amu. Find its molecular formula and identify the biological compound it represents.',
    givenData: [
      'Empirical Formula = CH₂O',
      'Molecular Weight = 90 amu'
    ],
    formula: 'n = Molecular Weight / Empirical Formula Weight; Molecular Formula = (Empirical Formula)_n',
    steps: [
      'Step 1: Calculate empirical formula weight for CH₂O:',
      'Empirical Weight = (1 * 12) + (2 * 1) + (1 * 16) = 12 + 2 + 16 = 30 amu',
      'Step 2: Determine whole number multiple n:',
      'n = Molecular Weight / Empirical Weight = 90 / 30 = 3',
      'Step 3: Multiply empirical formula subscripts by n = 3:',
      'Molecular Formula = (CH₂O)₃ = C₃H₆O₃'
    ],
    result: 'Molecular Formula = C₃H₆O₃ (Lactic acid / 2-hydroxypropanoic acid)',
    note: 'Lactic acid (CH₃-CH(OH)-COOH) is produced in anaerobic muscle respiration and milk fermentation, possessing molecular mass 90.08 g/mol.'
  }
];

// =========================================================================
// MODULE 3: EXERCISES & PRACTICE
// 15 MCQS (pp. 562–565), 16 SHORT QUESTIONS (pp. 565–566), 8 LONG QUESTIONS (pp. 566–567), 4 ACTIVITIES (p. 568)
// =========================================================================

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

export const CHEMISTRY_UNIT12_SHORT: ChemistryUnit12Question[] = [
  {
    sourceId: 'Textbook Page 565, Q1',
    important: true,
    question: 'Why is it necessary to study organic compounds separately? Explain with five suitable reasons.',
    answer: `Organic chemistry is treated as a separate, specialized discipline due to the following five fundamental reasons:

1. **Vast Abundance of Compounds:** Carbon forms over 10 million known compounds—far outnumbering all inorganic compounds formed by the other 117 elements combined.
2. **Exceptional Catenation:** Carbon has the unique ability to link with other carbon atoms through strong covalent bonds ($348\\text{ kJ/mol}$) to form long chains, branched structures, and rings.
3. **Pervasive Isomerism:** The occurrence of multiple distinct chemical substances having the identical molecular formula but different structural arrangements is unique and ubiquitous in organic chemistry.
4. **Distinct Physical Characteristics:** Organic compounds are held by covalent bonds with low melting/boiling points, high flammability, and solubility in non-polar organic solvents, unlike high-melting ionic inorganic salts.
5. **Slow Molecular Reactions:** Organic reactions involve covalent bond cleavage and reorganization; they are generally molecular, slower, and often require catalysts, contrasting with instantaneous ionic inorganic reactions.`
  },
  {
    sourceId: 'Textbook Page 565, Q2',
    question: 'Write the characteristics of homologous series.',
    answer: `A **homologous series** exhibits the following four defining characteristics:

1. **Common General Formula:** All members of a homologous series can be represented by a single general algebraic formula (e.g., Alkanes: $\\mathrm{C_nH_{2n+2}}$; Alcohols: $\\mathrm{C_nH_{2n+1}OH}$).
2. **Successive Methylene Difference:** Adjacent consecutive members differ in structural composition by exactly one methylene unit ($-\\mathrm{CH_2}-$).
3. **Constant Molecular Mass Difference:** Successive members differ in molecular mass by exactly **$14\\text{ amu}$** ($\\mathrm{C=12} + 2\\times\\mathrm{H=1}$).
4. **Identical Chemical Properties with Graded Physical Trends:** Members exhibit similar chemical reactions due to the same functional group, while showing a regular gradation in physical properties (boiling point, density, viscosity) as molecular weight increases.`
  },
  {
    sourceId: 'Textbook Page 565, Q3',
    question: 'Differentiate between the following pairs of hydrocarbons:',
    subparts: [
      {
        label: 'a',
        prompt: 'Differentiate between Ethene and Ethane.',
        answer: `| Parameter | Ethene ($\\mathrm{C_2H_4}$) | Ethane ($\\mathrm{C_2H_6}$) |
| :--- | :--- | :--- |
| **Bonding** | Contains a carbon-carbon double bond ($\\mathrm{C=C}$, $1\\sigma + 1\\pi$). | Contains only carbon-carbon single bonds ($\\mathrm{C-C}$, $1\\sigma$). |
| **Saturation** | **Unsaturated** hydrocarbon (alkene). | **Saturated** hydrocarbon (alkane). |
| **Hybridization** | Carbon atoms are **$sp^2$ hybridized** (planar, $120^\\circ$). | Carbon atoms are **$sp^3$ hybridized** (tetrahedral, $109.5^\\circ$). |
| **Bromine Water Test** | Decolorizes brown bromine water rapidly via addition reaction. | Does not decolorize bromine water in the dark (unreactive to addition). |`
      },
      {
        label: 'b',
        prompt: 'Differentiate between Propyne and Propane.',
        answer: `| Parameter | Propyne ($\\mathrm{CH_3C\\equiv CH}$) | Propane ($\\mathrm{CH_3CH_2CH_3}$) |
| :--- | :--- | :--- |
| **Bonding** | Contains a carbon-carbon triple bond ($\\mathrm{C\\equiv C}$, $1\\sigma + 2\\pi$). | Contains only single covalent bonds (all $\\sigma$ bonds). |
| **Saturation** | Highly **unsaturated** hydrocarbon (alkyne). | **Saturated** hydrocarbon (alkane). |
| **Terminal Acidity** | Contains an acidic acetylenic hydrogen; forms a white precipitate with ammoniacal silver nitrate ($\\mathrm{AgNO_3}$). | Chemically inert alkane; does not react with ammoniacal $\\mathrm{AgNO_3}$. |
| **Baeyer\'s Reagent** | Decolorizes cold alkaline $\\mathrm{KMnO_4}$ solution. | Shows no reaction with alkaline $\\mathrm{KMnO_4}$. |`
      }
    ]
  },
  {
    sourceId: 'Textbook Page 565, Q4',
    question: 'How is organic compound originated? Explain with the help of vital force theory.',
    answer: `According to the historical **Vital Force Theory** proposed by J.J. Berzelius in 1815:

1. **Origin in Living Organisms:** Organic compounds were believed to originate exclusively within living plants and animals.
2. **Postulate of Supernatural Force:** Berzelius postulated that a mysterious "vital force" (*vis vitalis*), operating solely within living cells, was indispensable for synthesizing organic substances.
3. **Impossibility of Laboratory Synthesis:** The theory asserted that humans could never synthesize organic compounds from inanimate mineral or inorganic matter in a laboratory because human apparatus lacked the vital life force.
4. **Historical Impact:** This dogma held sway until 1828, when Friedrich Wöhler successfully synthesized organic urea from inorganic ammonium cyanate, proving that organic substances originate through normal chemical laws rather than supernatural vitality.`
  },
  {
    sourceId: 'Textbook Page 565, Q5',
    question: 'How was urea obtained for the first time? Write the balanced chemical reaction and explain its historical significance.',
    answer: `**First Synthesis of Urea (Wöhler, 1828):**

1. **Experimental Method:** Friedrich Wöhler was attempting to prepare inorganic ammonium cyanate by evaporating an aqueous solution of potassium cyanate and ammonium chloride:
   $$\\mathrm{NH_4Cl + KCNO \\longrightarrow NH_4CNO + KCl}$$
2. **Thermal Rearrangement:** Upon gently heating the solid ammonium cyanate, it underwent an internal molecular rearrangement (isomerization) without loss of atoms:
   $$\\mathrm{NH_4CNO \\xrightarrow{\\Delta} H_2N-CO-NH_2 \\quad (\\text{Urea})}$$
3. **Identification:** Wöhler recognized that the white crystalline product was identical in every chemical and physical test to natural urea isolated from animal urine.
4. **Historical Significance:** This single experiment marked the birth of modern synthetic organic chemistry, decisively disproving the Vital Force Theory by showing that an organic compound could be synthesized directly from inorganic mineral reagents.`
  },
  {
    sourceId: 'Textbook Page 565, Q6',
    question: 'Write any five differences between organic and inorganic compounds.',
    answer: `| S.N. | Parameter | Organic Compounds | Inorganic Compounds |
| :--- | :--- | :--- | :--- |
| 1 | **Elemental Composition** | Essentially contain carbon, almost always combined with hydrogen, oxygen, nitrogen, or halogens. | Composed of combinations of any of the 118 known elements. |
| 2 | **Type of Bonding** | Predominantly held by **covalent bonds** formed by electron sharing. | Predominantly held by **ionic (electrovalent) bonds** formed by electron transfer. |
| 3 | **Melting & Boiling Points** | Relatively **low** due to weak intermolecular van der Waals forces. | Relatively **high** due to intense electrostatic crystal lattice energy. |
| 4 | **Solubility** | Generally insoluble in polar water; dissolve in non-polar organic solvents (benzene, ether, $\\mathrm{CCl_4}$). | Readily soluble in polar water; generally insoluble in non-polar organic solvents. |
| 5 | **Reaction Rate** | Molecular reactions; typically slow, reversible, and require specific heat or catalysts. | Ionic reactions; exceptionally fast, instantaneous, and stoichiometric. |`
  },
  {
    sourceId: 'Textbook Page 565, Q7',
    important: true,
    visual: 'tetracovalency-hybridization',
    question: 'The following compounds have a common characteristic of carbon: Methane (CH4), Ethane (C2H6), Ethene (C2H4), and Ethyne (C2H2). Which characteristic of carbon do these compounds represent? Explain about the bonding of carbon in each compound.',
    answer: `**Common Characteristic Represented:** These compounds illustrate the **Tetracovalency of Carbon** and its versatile capacity to form single, double, and triple covalent bonds through orbital hybridization.

**Bonding Breakdown in Each Compound:**
1. **Methane ($\\mathrm{CH_4}$):**
   * **Hybridization:** Carbon is **$sp^3$ hybridized**.
   * **Bonding:** $4\\sigma$ bonds formed by head-on overlap of carbon\'s four $sp^3$ orbitals with hydrogen $1s$ orbitals.
   * **Geometry:** Regular tetrahedral with bond angles of **$109.5^\\circ$**.
2. **Ethane ($\\mathrm{C_2H_6}$ or $\\mathrm{CH_3-CH_3}$):**
   * **Hybridization:** Both carbons are **$sp^3$ hybridized**.
   * **Bonding:** Contains **$1\\sigma$ $\\mathrm{C-C}$ bond** ($sp^3-sp^3$ overlap) and **$6\\sigma$ $\\mathrm{C-H}$ bonds** ($sp^3-1s$ overlap). Total = $7\\sigma$ bonds.
   * **Geometry:** Tetrahedral geometry around each carbon atom ($109.5^\\circ$).
3. **Ethene ($\\mathrm{C_2H_4}$ or $\\mathrm{H_2C=CH_2}$):**
   * **Hybridization:** Both carbons are **$sp^2$ hybridized**.
   * **Bonding:** Contains **$1\\sigma + 1\\pi$ $\\mathrm{C=C}$ double bond** (the $\\sigma$ bond from $sp^2-sp^2$ overlap; the $\\pi$ bond from lateral sidewise overlap of unhybridized $2p_z$ orbitals) and **$4\\sigma$ $\\mathrm{C-H}$ bonds**. Total = $5\\sigma + 1\\pi$ bonds.
   * **Geometry:** Trigonal planar geometry with bond angles of **$120^\\circ$**.
4. **Ethyne ($\\mathrm{C_2H_2}$ or $\\mathrm{HC\\equiv CH}$):**
   * **Hybridization:** Both carbons are **$sp$ hybridized**.
   * **Bonding:** Contains **$1\\sigma + 2\\pi$ $\\mathrm{C\\equiv C}$ triple bond** (one $sp-sp$ $\\sigma$ bond, plus two mutually perpendicular $\\pi$ bonds from lateral overlap of $2p_y$ and $2p_z$ orbitals) and **$2\\sigma$ $\\mathrm{C-H}$ bonds**. Total = $3\\sigma + 2\\pi$ bonds.
   * **Geometry:** Linear geometry with bond angles of **$180^\\circ$**.`
  },
  {
    sourceId: 'Textbook Page 565, Q8',
    visual: 'classification-chart',
    question: 'How do we classify organic compounds? Explain the classification process with the help of a chart.',
    answer: `Organic compounds are classified into two broad divisions based on whether the carbon skeleton forms an open chain or a closed ring:

$$\\boxed{\\textbf{ORGANIC COMPOUNDS}}$$
$$\\swarrow \\qquad \\qquad \\searrow$$
$$\\boxed{\\textbf{Open-Chain (Aliphatic)}} \\qquad \\qquad \\boxed{\\textbf{Closed-Chain (Cyclic)}}$$
$$\\swarrow \\qquad \\searrow \\qquad \\qquad \\qquad \\qquad \\swarrow \\qquad \\searrow$$
$$\\text{Saturated} \\quad \\text{Unsaturated} \\quad \\boxed{\\textbf{Homocyclic (Carbocyclic)}} \\quad \\boxed{\\textbf{Heterocyclic}}$$
$$\\qquad \\qquad \\qquad \\qquad \\qquad \\qquad \\qquad \\qquad \\swarrow \\qquad \\searrow \\qquad \\qquad \\swarrow \\qquad \\searrow$$
$$\\qquad \\qquad \\qquad \\qquad \\qquad \\qquad \\qquad \\text{Alicyclic} \\quad \\text{Aromatic} \\quad \\text{Alicyclic} \\quad \\text{Aromatic}$$

1. **Acyclic (Aliphatic):** Open chains of carbon atoms.
   * *Saturated:* Only single bonds (e.g., Ethane $\\mathrm{C_2H_6}$).
   * *Unsaturated:* Contain $\\mathrm{C=C}$ or $\\mathrm{C\\equiv C}$ (e.g., Ethene $\\mathrm{C_2H_4}$, Ethyne $\\mathrm{C_2H_2}$).
2. **Cyclic (Ring):**
   * *Homocyclic (Carbocyclic):* Ring composed exclusively of carbon atoms.
     * *Alicyclic:* Resemble aliphatic compounds (e.g., Cyclopropane $\\mathrm{C_3H_6}$, Cyclohexane $\\mathrm{C_6H_{12}}$).
     * *Aromatic:* Possess conjugated planar $(4n+2)\\pi$ rings (e.g., Benzene $\\mathrm{C_6H_6}$, Toluene $\\mathrm{C_7H_8}$).
   * *Heterocyclic:* Ring contains one or more heteroatoms ($\\mathrm{O, N, S}$) (e.g., Furan, Pyridine, Thiophene).`
  },
  {
    sourceId: 'Textbook Page 565, Q9',
    question: 'Structures of two compounds have been given below: Ethanol (CH3-CH2-OH) and Dimethyl Ether (CH3-O-CH3). Are these two compounds different? If so, in which respect these compounds are different? Find any four differences in them.',
    answer: `Yes, although Ethanol and Dimethyl Ether share the identical molecular formula ($\\mathrm{C_2H_6O}$), they are completely different chemical substances. They are **functional group isomers**:

| S.N. | Parameter | Ethanol ($\\mathrm{CH_3CH_2OH}$) | Dimethyl Ether ($\\mathrm{CH_3-O-CH_3}$) |
| :--- | :--- | :--- | :--- |
| 1 | **Functional Group** | Hydroxyl group ($-\\mathrm{OH}$, an **alcohol**). | Ether linkage ($-\\mathrm{O}-$, an **ether**). |
| 2 | **Physical State & Boiling Point** | **Liquid** at room temperature; high b.p. of **$78.4^\\circ\\mathrm{C}$** due to intermolecular hydrogen bonding. | **Gas** at room temperature; low b.p. of **$-24^\\circ\\mathrm{C}$** (lacks hydrogen bonding). |
| 3 | **Reaction with Sodium Metal** | Reacts vigorously with sodium metal, releasing hydrogen gas: $2\\mathrm{C_2H_5OH} + 2\\mathrm{Na} \\to 2\\mathrm{C_2H_5ONa} + \\mathrm{H_2\\uparrow}$. | **Completely inert**; does not react with sodium metal under normal conditions. |
| 4 | **Reaction with $\\mathrm{PCl_5}$** | Reacts vigorously, evolving white fumes of $\\mathrm{HCl}$ gas: $\\mathrm{C_2H_5OH + PCl_5 \\to C_2H_5Cl + POCl_3 + HCl\\uparrow}$. | Reacts only upon heating to form alkyl halides without evolving $\\mathrm{HCl}$ gas: $\\mathrm{CH_3OCH_3 + PCl_5 \\to 2CH_3Cl + POCl_3}$. |`
  },
  {
    sourceId: 'Textbook Page 565, Q10',
    question: 'Write the first five members of the alcohol homologous series. Also find the difference in mass of any two consecutive members.',
    answer: `**First Five Members of the Alcohol (Alkanol) Homologous Series:**

| Member | IUPAC Name | Common Name | Condensed Molecular Formula | Molecular Mass (amu) |
| :--- | :--- | :--- | :--- | :--- |
| 1st | **Methanol** | Methyl alcohol | $\\mathrm{CH_3OH}$ | $12 + (4\\times 1) + 16 = \\mathbf{32}$ |
| 2nd | **Ethanol** | Ethyl alcohol | $\\mathrm{CH_3CH_2OH}$ ($\\mathrm{C_2H_5OH}$) | $(2\\times 12) + (6\\times 1) + 16 = \\mathbf{46}$ |
| 3rd | **Propan-1-ol**| n-Propyl alcohol | $\\mathrm{CH_3CH_2CH_2OH}$ ($\\mathrm{C_3H_7OH}$) | $(3\\times 12) + (8\\times 1) + 16 = \\mathbf{60}$ |
| 4th | **Butan-1-ol** | n-Butyl alcohol | $\\mathrm{CH_3(CH_2)_3OH}$ ($\\mathrm{C_4H_9OH}$) | $(4\\times 12) + (10\\times 1) + 16 = \\mathbf{74}$ |
| 5th | **Pentan-1-ol**| n-Pentyl alcohol | $\\mathrm{CH_3(CH_2)_4OH}$ ($\\mathrm{C_5H_{11}OH}$) | $(5\\times 12) + (12\\times 1) + 16 = \\mathbf{88}$ |

**Difference in Mass of Consecutive Members:**
* Mass of 2nd member (Ethanol) $-$ Mass of 1st member (Methanol) = $46 - 32 = \\mathbf{14\\text{ amu}}$
* Mass of 3rd member (Propan-1-ol) $-$ Mass of 2nd member (Ethanol) = $60 - 46 = \\mathbf{14\\text{ amu}}$

**Scientific Reason:** Every consecutive homologue differs structurally by one methylene group ($-\\mathrm{CH_2}-$), which corresponds exactly to:
$$\\text{Mass of } -\\mathrm{CH_2}- = 12 + (2 \\times 1) = \\mathbf{14\\text{ amu}}$$`
  },
  {
    sourceId: 'Textbook Page 565, Q11',
    question: 'Why does HCOOH have a unique property in comparison with other members of carboxylic acid? Explain. Write any three characteristics of homologous series.',
    answer: `### 1. Unique Nature of Formic Acid ($\\mathrm{HCOOH}$ / Methanoic Acid)
Unlike all higher carboxylic acids ($\\mathrm{R-COOH}$), where the carboxyl carbon is attached to an alkyl radical, in **methanoic acid ($\\mathrm{HCOOH}$)**, the carboxyl group is directly attached to a single hydrogen atom:
$$\\mathrm{H - \\overset{\\displaystyle O}{\\overset{\\parallel}{C}} - OH}$$
* Looking from the right side, it contains a **carboxyl group** ($-\\mathrm{COOH}$), behaving as an acid.
* Looking from the left side, it contains a **formyl / aldehydic group** ($-\\mathrm{CHO}$).
* Consequently, formic acid possesses unique **reducing properties** not shown by any other carboxylic acid: it readily reduces Tollens\' reagent to a silver mirror and Fehling\'s solution to red cuprous oxide ($\\mathrm{Cu_2O}$), becoming oxidized to $\\mathrm{CO_2}$ and $\\mathrm{H_2O}$.

### 2. Three Characteristics of Homologous Series
1. **Uniform Molecular Formula:** All members can be represented by a single general formula (e.g., Alkanes: $\\mathrm{C_nH_{2n+2}}$).
2. **Constant Structural Increment:** Consecutive members differ by a $-\\mathrm{CH_2}-$ group ($14\\text{ amu}$).
3. **Similar Chemical Reactivity:** Possess the same functional group, resulting in identical characteristic chemical reactions.`
  },
  {
    sourceId: 'Textbook Page 565, Q12',
    question: 'Write the structural formula of C6H6, C6H12, and C3H7OH. How is this formula different from the contracted formula? Explain.',
    answer: `### 1. Structural vs. Contracted Formulae

| Compound | Expanded Structural Formula | Contracted (Condensed) Formula |
| :--- | :--- | :--- |
| **$\\mathrm{C_6H_6}$ (Benzene)** | Planar hexagonal ring of 6 carbons with alternating single and double bonds, each $\\mathrm{C}$ bearing one $-\\mathrm{H}$ bond. | Ring hexagon with alternating bonds or inscribed circle, written as $\\mathrm{C_6H_6}$. |
| **$\\mathrm{C_6H_{12}}$ (Cyclohexane / 1-Hexene)** | Ring of 6 carbons with $2\\mathrm{H}$ per carbon, or open-chain $\\mathrm{H_2C=CH-CH_2-CH_2-CH_2-CH_3}$ showing all individual bonds. | Cyclohexane: $\\mathrm{(CH_2)_6}$ or hexagon; 1-Hexene: $\\mathrm{CH_2=CH(CH_2)_3CH_3}$. |
| **$\\mathrm{C_3H_7OH}$ (Propan-1-ol)** | Three carbons in a chain with single bonds, 7 explicit $\\mathrm{C-H}$ bonds and one $\\mathrm{C-O-H}$ linkage. | $\\mathrm{CH_3CH_2CH_2OH}$ or $\\mathrm{CH_3(CH_2)_2OH}$. |

### 2. Difference Between Structural and Contracted Formulae
* **Expanded Structural Formula:** Depicts **every single covalent bond** (represented as dashes) between all individual atoms in the molecule, showing the complete 2D connectivity.
* **Contracted (Condensed) Formula:** Omits the covalent single bonds; identical adjacent atoms or groups are clustered together using numerical subscripts (e.g., $-\\mathrm{CH_2-CH_2}-$ condensed into $-\\mathrm{(CH_2)_2}-$) to conserve space while retaining unambiguous molecular sequence.`
  },
  {
    sourceId: 'Textbook Page 565–566, Q13',
    question: 'Which process is represented by the following reaction: n-Hexane heated over Pt catalyst at 670 K to yield Benzene + 4H2? How is it different from cracking?',
    answer: `**Process Represented:** The reaction represents **Reforming (Aromatization or Platforming)**:
$$\\mathrm{CH_3(CH_2)_4CH_3 \\xrightarrow{670\\text{ K, Pt}} C_6H_6 \\, (\\text{Benzene}) + 4H_2\\uparrow}$$

**Differences Between Reforming and Cracking:**
| Parameter | Reforming (Platforming) | Cracking (Pyrolysis) |
| :--- | :--- | :--- |
| **Primary Objective** | Convert open straight-chain alkanes into **cyclic and aromatic hydrocarbons** to upgrade octane rating. | Break down **heavy, long-chain petroleum fractions** into smaller, volatile gasoline fractions. |
| **Carbon Chain Length** | Total number of carbon atoms per molecule remains **unchanged** (e.g., $C_6 \\to C_6$). | Carbon chains are cleaved into **shorter fragments** (e.g., $C_{10} \\to C_5 + C_5$). |
| **Catalyst & Conditions** | Requires **Platinum supported on alumina ($\\mathrm{Pt/Al_2O_3}$)** at $670\\text{ K}$ and $10\\text{--}20\\text{ atm}$. | Uses silica-alumina catalyst at $450\\text{--}500^\\circ\\mathrm{C}$, or high thermal heat alone ($500\\text{--}750^\\circ\\mathrm{C}$). |
| **Gas Byproducts** | Liberates clean **hydrogen gas ($\\mathrm{H_2}$)**. | Produces mixtures of lower **alkenes** ($\\mathrm{CH_2=CH_2, CH_3CH=CH_2}$). |`
  },
  {
    sourceId: 'Textbook Page 566, Q14',
    question: 'Explain about octane number and cetane number with examples. How is knocking property different from anti-knocking property?',
    answer: `### 1. Octane Number & Cetane Number
* **Octane Number (Gasoline Fuel Rating):** Measures resistance to premature pre-ignition in spark-ignition engines.
  * Based on an arbitrary scale where **n-heptane = 0** (knocks severely) and **iso-octane (2,2,4-trimethylpentane) = 100** (smooth combustion).
  * *Example:* Octane number 90 means the gasoline burns with the same knocking resistance as a blend of $90\\%$ iso-octane and $10\\%$ n-heptane.
* **Cetane Number (Diesel Fuel Rating):** Measures the ignition delay in compression-ignition diesel engines.
  * Based on a scale where **cetane (n-hexadecane) = 100** (short ignition delay) and **$\\alpha$-methylnaphthalene = 0** (long ignition delay).
  * *Example:* Cetane number 50 diesel fuel matches the ignition performance of a mixture containing $50\\%$ cetane and $50\\%$ $\\alpha$-methylnaphthalene.

### 2. Knocking vs. Anti-Knocking Property
* **Knocking Property:** The undesirable tendency of a fuel-air mixture to detonate prematurely and irregularly before the spark fires, creating sharp pressure shockwaves that hammer the engine piston with an explosive rattling sound.
* **Anti-Knocking Property:** The beneficial capability of a fuel to withstand high compression ratios without detonating prematurely, ensuring smooth and uniform flame propagation.`
  },
  {
    sourceId: 'Textbook Page 566, Q15',
    question: 'How has the octane number of fuel increased? A mixture of n-heptane and iso-octane contains 40% n-heptane. What is the octane number of the mixture? Write any two differences between cracking and reforming.',
    answer: `### 1. How Octane Number Is Increased
1. **Catalytic Reforming (Platforming):** Converting straight-chain alkanes into aromatic hydrocarbons (toluene, benzene) with octane ratings $>100$.
2. **Isomerization:** Converting straight-chain alkanes into branched isomers using $\\mathrm{AlCl_3/HCl}$ catalysts.
3. **Alkylation & Catalytic Cracking:** Cleaving heavy oils to produce branched alkanes.
4. **Oxygenate Additives:** Blending fuels with ethanol ($10\\%$) or Methyl tert-butyl ether (MTBE), replacing toxic lead.

### 2. Octane Number Calculation
* The mixture contains $40\\%$ n-heptane by volume.
* Therefore, the percentage of iso-octane = $100\\% - 40\\% = \\mathbf{60\\%}$.
* By definition, the octane number equals the volume percentage of iso-octane in the mixture:
  $$\\mathbf{\\text{Octane Number} = 60}$$

### 3. Two Differences Between Cracking and Reforming
1. **Reaction Mechanism:** Cracking breaks long carbon chains into smaller molecules ($C_{12} \\to C_7 + C_5$); reforming rearranges straight chains into cyclic aromatic rings without changing the carbon count ($C_6 \\to C_6$).
2. **Industrial Goal:** Cracking converts heavy gas oils into gasoline; reforming upgrades low-octane gasoline into high-octane aromatic fuel.`
  },
  {
    sourceId: 'Textbook Page 566, Q16',
    question: 'What is vital force theory? How was this theory discarded? Explain.',
    answer: `### 1. Vital Force Theory
Proposed by Jöns Jacob Berzelius in 1815, the **Vital Force Theory** asserted that:
* Organic compounds could only be produced by living organisms (plants and animals).
* A mysterious, non-physical vital force (*vis vitalis*) provided by life was essential for their creation.
* Inanimate mineral reagents in a laboratory could never synthesize an organic compound.

### 2. How the Theory Was Discarded
The dogma was progressively shattered by landmark laboratory syntheses:
1. **Wöhler\'s Synthesis of Urea (1828):** Friedrich Wöhler heated inorganic ammonium cyanate and produced **urea** ($\\mathrm{NH_2CONH_2}$), an authentic organic compound found in urine:
   $$\\mathrm{NH_4CNO \\xrightarrow{\\Delta} H_2N-CO-NH_2}$$
2. **Kolbe\'s Synthesis of Acetic Acid (1845):** Hermann Kolbe synthesized acetic acid ($\\mathrm{CH_3COOH}$) entirely from its constituent elements ($\\mathrm{C, H_2, O_2}$).
3. **Berthelot\'s Synthesis of Methane (1856):** Marcellin Berthelot synthesized methane ($\\mathrm{CH_4}$) from carbon disulfide and hydrogen sulfide.

These definitive syntheses proved that organic molecules are governed by the same universal laws of physics and chemical bonding as inorganic substances, permanently discarding the Vital Force Theory.`
  }
];

export const CHEMISTRY_UNIT12_LONG: ChemistryUnit12Question[] = [
  {
    sourceId: 'Textbook Page 566, LA1',
    important: true,
    question: 'Answer the following fundamental organic chemistry questions:',
    subparts: [
      {
        label: 'a',
        prompt: 'Explain about the tetracovalency of carbon with an example.',
        answer: `Carbon has atomic number 6 with ground-state configuration $1s^2 2s^2 2p_x^1 2p_y^1 2p_z^0$, having only two unpaired electrons.

Upon receiving excitation energy, one $2s$ electron promotes to the empty $2p_z$ orbital:
$$\\mathrm{C^*: 1s^2 \\, 2s^1 \\, 2p_x^1 \\, 2p_y^1 \\, 2p_z^1}$$
Carbon now has four half-filled orbitals. In **methane ($\\mathrm{CH_4}$)**, these four orbitals mix via **$sp^3$ hybridization** to form four equivalent hybrid orbitals directed toward the corners of a regular tetrahedron with bond angles of **$109.5^\\circ$**. Each overlaps head-on with a hydrogen $1s$ orbital to form $4\\sigma$ bonds, completely satisfying carbon\'s tetracovalency.`
      },
      {
        label: 'b',
        prompt: 'In which respect is knocking sound different from antiknocking sound?',
        answer: `* **Knocking Sound:** An irregular, high-pitched metallic pinging or rattling sound generated inside an internal combustion engine cylinder when a low-octane fuel ignites prematurely and unevenly before the spark plug fires. This creates violent shockwaves that slam against the piston face, causing mechanical vibration, engine overheating, and power loss.
* **Antiknocking Sound (Smooth Combustion):** Characterizes the operation of a high-octane fuel that resists pre-ignition. The air-fuel mixture ignites only when the electric spark discharges, producing a steady, controlled flame front that expands smoothly against the descending piston without explosive shockwaves, resulting in quiet, efficient engine hum.`
      },
      {
        label: 'c',
        prompt: 'In an organic compound consisting of an alkyl group and a functional group, which part acts as the active site?',
        answer: `The **functional group** acts as the chemically active site of the organic molecule:
* **The Functional Group:** Possesses polarized bonds, multiple bonds ($\\mathrm{C=C, C\\equiv C}$), or electronegative heteroatoms with lone pairs ($\\mathrm{-OH, -CHO, -COOH, -NH_2}$). These localized electron densities make the functional group susceptible to electrophilic and nucleophilic attack, thereby dictating the chemical reactivity and reaction mechanisms of the compound.
* **The Alkyl Radical ($R-$):** Consists of non-polar single $\\mathrm{C-C}$ and $\\mathrm{C-H}$ bonds that are chemically unreactive under normal conditions, primarily serving as an inert structural backbone that governs physical properties such as solubility, melting point, and boiling point.`
      }
    ]
  },
  {
    sourceId: 'Textbook Page 566, LA2',
    question: 'An example of a homologous series is given below: HCOOH, X, CH3CH2COOH. Answer the following questions:',
    subparts: [
      {
        label: 'a',
        prompt: 'Write the contracted formula of X.',
        answer: 'The contracted formula of X is **$\\mathrm{CH_3COOH}$** (Ethanoic acid / Acetic acid).'
      },
      {
        label: 'b',
        prompt: 'Which of them has the highest melting point and boiling point? Give a reason.',
        answer: '**$\\mathrm{CH_3CH_2COOH}$ (Propanoic acid)** has the highest boiling point ($141.2^\\circ\\mathrm{C}$) and highest melting point among the three. As molecular mass increases ($\\mathrm{HCOOH} = 46 < \\mathrm{CH_3COOH} = 60 < \\mathrm{CH_3CH_2COOH} = 74\\text{ amu}$), the electron cloud expands, strengthening intermolecular van der Waals dispersion forces between carboxylic acid hydrogen-bonded dimers and requiring greater thermal energy to boil.'
      },
      {
        label: 'c',
        prompt: 'What is the molecular mass and IUPAC name of X?',
        answer: '* **IUPAC Name of X:** **Ethanoic acid** (commonly Acetic acid)\n* **Molecular Mass of X:** $(2 \\times 12) + (4 \\times 1) + (2 \\times 16) = 24 + 4 + 32 = \\mathbf{60\\text{ amu}}$'
      },
      {
        label: 'd',
        prompt: 'What would be the IUPAC name of the fourth compound of the series?',
        answer: 'The fourth member contains four carbon atoms: $\\mathrm{CH_3(CH_2)_2COOH}$ or $\\mathrm{CH_3CH_2CH_2COOH}$. Its IUPAC name is **Butanoic acid** (commonly Butyric acid).'
      }
    ]
  },
  {
    sourceId: 'Textbook Page 566, LA3',
    question: 'A motorbike rider is hearing an explosive rattling sound nowadays from the engine. Answer the following diagnostic and chemical questions:',
    subparts: [
      {
        label: 'a',
        prompt: 'What could be the reason for hearing this explosive sound?',
        answer: 'The explosive sound is **engine knocking (pinging)**. It is caused by fueling the motorcycle with low-octane, low-quality petrol. In a high-compression engine, low-octane petrol undergoes premature auto-ignition before the spark plug fires, producing supersonic explosive pressure shockwaves that hammer against the cylinder walls and piston head.'
      },
      {
        label: 'b',
        prompt: 'What suggestions would you give him to minimize the sound heard from the motorbike silencer?',
        answer: '1. Switch immediately to higher-octane gasoline (such as Premium/Speed petrol with Octane Number $\\ge 95$).\n2. Have the engine ignition timing inspected by a mechanic to ensure the spark fires at the precise factory-calibrated advance angle.\n3. Remove carbon deposits from inside the combustion chamber, as hot glowing carbon spots can trigger premature fuel pre-ignition.'
      },
      {
        label: 'c',
        prompt: 'Is there any problem with the mechanical engine of the motorbike? Explain.',
        answer: 'Not necessarily initially, but persistent knocking will rapidly create severe mechanical engine failure. The repetitive high-pressure shockwaves cause intense mechanical fatigue, leading to warped or broken piston rings, blown cylinder head gaskets, burned exhaust valves, and damage to connecting rod bearings.'
      },
      {
        label: 'd',
        prompt: 'How does tetraethyl lead work to reduce explosive sound, and why is it banned?',
        answer: 'Tetraethyl lead [TEL, $\\mathrm{(C_2H_5)_4Pb}$] decomposes at high combustion temperatures into ethyl free radicals: $\\mathrm{(C_2H_5)_4Pb \\xrightarrow{\\Delta} Pb + 4C_2H_5^\\bullet}$. These radicals scavenge and terminate chain-propagating peroxy radicals in the fuel-air mixture, slowing down the pre-flame oxidation reactions and preventing premature explosion.\n\n**Why Banned:** Combustion emits toxic lead dust ($\\mathrm{PbBr_2}$ and $\\mathrm{PbO}$) into the atmosphere, causing permanent pediatric neurological impairment, organ damage, and poisoning exhaust catalytic converters.'
      }
    ]
  },
  {
    sourceId: 'Textbook Page 566–567, LA4',
    question: 'Write the compounds according to the information given in the table for carbon numbers 2, 3, 4, and 5 containing -OH and -NH2 functional groups:',
    answer: `| Number of Carbon Atoms | Compounds of Hydroxyl Group ($-\\mathrm{OH}$) | Compounds of Amino Group ($-\\mathrm{NH_2}$) |
| :---: | :--- | :--- |
| **2** | **Ethanol** (Ethyl alcohol)<br/>Formula: $\\mathrm{CH_3CH_2OH}$ | **Ethanamine** (Ethylamine)<br/>Formula: $\\mathrm{CH_3CH_2NH_2}$ |
| **3** | **Propan-1-ol** (n-Propyl alcohol)<br/>Formula: $\\mathrm{CH_3CH_2CH_2OH}$ | **Propan-1-amine** (n-Propylamine)<br/>Formula: $\\mathrm{CH_3CH_2CH_2NH_2}$ |
| **4** | **Butan-1-ol** (n-Butyl alcohol)<br/>Formula: $\\mathrm{CH_3(CH_2)_2CH_2OH}$ | **Butan-1-amine** (n-Butylamine)<br/>Formula: $\\mathrm{CH_3(CH_2)_2CH_2NH_2}$ |
| **5** | **Pentan-1-ol** (n-Pentyl alcohol)<br/>Formula: $\\mathrm{CH_3(CH_2)_3CH_2OH}$ | **Pentan-1-amine** (n-Pentylamine)<br/>Formula: $\\mathrm{CH_3(CH_2)_3CH_2NH_2}$ |`
  },
  {
    sourceId: 'Textbook Page 567, LA5',
    question: 'Are octane numbers and cetane numbers comparable? Write the similarities and dissimilarities of them in any three points of each.',
    answer: `Yes, both numbers are standardized fuel combustion quality scales, but they measure opposing ignition behaviors in different engine types:

### 1. Three Similarities:
1. **Quality Metric Scales:** Both scales measure fuel quality and combustion suitability in internal combustion engines against calibrated binary reference mixtures.
2. **Arbitrary Reference Hydrocarbons:** Both scales assign arbitrary values of **100** to a premium reference hydrocarbon (iso-octane for octane; n-hexadecane for cetane) and **0** to a poor reference hydrocarbon (n-heptane for octane; $\\alpha$-methylnaphthalene for cetane).
3. **Engine Protection Objective:** Both ratings aim to ensure smooth flame propagation, prevent destructive engine knocking, and maximize thermodynamic engine efficiency.

### 2. Three Dissimilarities:
| Parameter | Octane Number | Cetane Number |
| :--- | :--- | :--- |
| **Engine Application** | Used exclusively for **spark-ignition gasoline (petrol) engines**. | Used exclusively for **compression-ignition diesel engines**. |
| **Ignition Property Measured** | Measures resistance to auto-ignition (anti-knocking ability); **higher is better** for petrol. | Measures speed of auto-ignition (short ignition delay); **higher is better** for diesel. |
| **Chemical Structural Preference** | Favors **highly branched alkanes and aromatics** (straight chains have 0 rating). | Favors **straight-chain long alkanes** (aromatics have 0 rating). |`
  },
  {
    sourceId: 'Textbook Page 567, LA6',
    question: 'An example of a homologous series is given below: HCHO, X, CH3CH2CHO. Answer the following questions:',
    subparts: [
      {
        label: 'a',
        prompt: 'Write the contracted formula of X.',
        answer: 'The contracted formula of X is **$\\mathrm{CH_3CHO}$** (Ethanal / Acetaldehyde).'
      },
      {
        label: 'b',
        prompt: 'Which of them has the highest melting point and boiling point? Give a reason.',
        answer: '**$\\mathrm{CH_3CH_2CHO}$ (Propanal)** has the highest boiling point ($48^\\circ\\mathrm{C}$) and melting point. Because it has the largest molecular mass ($\\mathrm{HCHO} = 30 < \\mathrm{CH_3CHO} = 44 < \\mathrm{CH_3CH_2CHO} = 58\\text{ amu}$), its larger polarizable electron cloud produces stronger intermolecular dipole-dipole and van der Waals dispersion forces.'
      },
      {
        label: 'c',
        prompt: 'Why does HCHO have a unique nature in comparison to the second and third compounds?',
        answer: `1. **Physical State:** Formaldehyde ($\\mathrm{HCHO}$) is a **gas** at room temperature (b.p. $-19^\\circ\\mathrm{C}$), whereas ethanal and propanal are volatile liquids.
2. **Absence of Alkyl Group & $\\alpha$-Hydrogen:** The carbonyl carbon in $\\mathrm{HCHO}$ is attached only to hydrogens; lacking an $\\alpha$-carbon, it cannot undergo self-aldol condensation and instead undergoes the Cannizzaro reaction.
3. **Formalin Solution:** Readily dissolves in water up to $40\\%$ to form **formalin**, widely used as a biological tissue preservative and disinfectant.`
      },
      {
        label: 'd',
        prompt: 'What is the molecular mass and IUPAC name of X?',
        answer: '* **IUPAC Name of X:** **Ethanal** (commonly Acetaldehyde)\n* **Molecular Mass of X:** $(2 \\times 12) + (4 \\times 1) + 16 = 24 + 4 + 16 = \\mathbf{44\\text{ amu}}$'
      }
    ]
  },
  {
    sourceId: 'Textbook Page 567, LA7',
    visual: 'classification-chart',
    question: 'Make a chart of classification of organic compounds and give an example of each class.',
    answer: `**Comprehensive Classification Chart with Representative Examples:**

$$\\boxed{\\textbf{ORGANIC COMPOUNDS}}$$
$$\\swarrow \\qquad \\qquad \\searrow$$
$$\\boxed{\\textbf{Acyclic (Aliphatic)}} \\qquad \\qquad \\boxed{\\textbf{Cyclic (Ring)}}$$
$$\\swarrow \\qquad \\searrow \\qquad \\qquad \\qquad \\qquad \\swarrow \\qquad \\searrow$$
$$\\text{Saturated} \\quad \\text{Unsaturated} \\quad \\boxed{\\textbf{Homocyclic (Carbocyclic)}} \\quad \\boxed{\\textbf{Heterocyclic}}$$
$$\\qquad \\qquad \\qquad \\qquad \\qquad \\qquad \\qquad \\qquad \\swarrow \\qquad \\searrow \\qquad \\qquad \\swarrow \\qquad \\searrow$$
$$\\qquad \\qquad \\qquad \\qquad \\qquad \\qquad \\qquad \\text{Alicyclic} \\quad \\text{Aromatic} \\quad \\text{Alicyclic} \\quad \\text{Aromatic}$$

1. **Acyclic (Aliphatic) Compounds:**
   * **Saturated Alkanes:** Ethane ($\\mathrm{CH_3-CH_3}$)
   * **Unsaturated Alkenes:** Ethene ($\\mathrm{CH_2=CH_2}$)
   * **Unsaturated Alkynes:** Ethyne ($\\mathrm{HC\\equiv CH}$)
2. **Homocyclic (Carbocyclic) Compounds:**
   * **Alicyclic:** Cyclohexane ($\\mathrm{C_6H_{12}}$)
   * **Aromatic Benzenoid:** Benzene ($\\mathrm{C_6H_6}$), Toluene ($\\mathrm{C_6H_5CH_3}$)
   * **Aromatic Non-Benzenoid:** Tropolone ($\\mathrm{C_7H_6O_2}$)
3. **Heterocyclic Compounds:**
   * **Alicyclic Heterocyclic:** Oxirane / Ethylene oxide ($\\mathrm{C_2H_4O}$)
   * **Aromatic Heterocyclic:** Furan (with oxygen), Thiophene (with sulfur), Pyridine (with nitrogen)`
  },
  {
    sourceId: 'Textbook Page 567, LA8',
    question: 'Write the functional group(s) present in the following biological compounds: Urea, Chlorophyll, and Hemoglobin.',
    answer: `1. **Urea ($\\mathrm{NH_2CONH_2}$):**
   * **Amide functional group ($-\\mathrm{CONH_2}$):** Contains a carbonyl group ($>\\mathrm{C=O}$) directly linked to two amino groups ($-\\mathrm{NH_2}$).
   * Exhibited functions: Primary diamide of carbonic acid.

2. **Chlorophyll:**
   * **Ester groups ($-\\mathrm{COOR}$):** Contains methyl ester ($-\\mathrm{COOCH_3}$) and long-chain phytyl ester ($-\\mathrm{COOC_{20}H_{39}}$) linkages.
   * **Cyclic Ketone / Carbonyl group ($>\\mathrm{C=O}$):** Present on the cyclopentanone ring (Ring V).
   * **Chlorin Macrocyclic Chelate:** Tetradentate porphyrin derivative with four pyrrole nitrogen atoms coordinating a central magnesium ion ($\\mathrm{Mg^{2+}}$).

3. **Hemoglobin (Heme Group):**
   * **Carboxyl groups ($-\\mathrm{COOH}$):** Two propionic acid side-chains ($-\\mathrm{CH_2CH_2COOH}$).
   * **Alkenyl / Vinyl groups ($-\\mathrm{CH=CH_2}$):** Two vinyl double bonds attached to the porphyrin periphery.
   * **Porphyrin Nitrogen Coordination:** Four pyrrole nitrogen donor atoms coordinating a central iron ion ($\\mathrm{Fe^{2+}}$).`
  }
];

export const CHEMISTRY_UNIT12_ACTIVITIES: ChemistryUnit12Activity[] = [
  {
    number: 1,
    title: 'Construction of Ball-and-Stick Molecular Models of Hydrocarbons',
    sourceRef: 'Textbook Page 568, Practical Chemistry',
    question: 'Assemble ball-and-stick models for Methane (CH4), Ethane (C2H6), Ethene (C2H4), and Ethyne (C2H2). Observe and compare their bond angles and spatial geometries.',
    answer: `**Procedure & Scientific Observations:**
1. **Methane ($\\mathrm{CH_4}$):** Insert 4 single wooden pegs into the tetrahedral carbon sphere ($sp^3$). Attach 4 hydrogen spheres. Observed bond angle = **$109.5^\\circ$**.
2. **Ethane ($\\mathrm{C_2H_6}$):** Connect two tetrahedral carbon spheres with a single peg ($\\sigma$ bond) and attach 6 hydrogens. Free rotation is observed around the $\\mathrm{C-C}$ single bond.
3. **Ethene ($\\mathrm{C_2H_4}$):** Use two planar carbon spheres ($sp^2$) linked by two flexible springs (representing $1\\sigma + 1\\pi$ double bond). The structure is rigid and planar ($120^\\circ$ bond angles); rotation is restricted.
4. **Ethyne ($\\mathrm{C_2H_2}$):** Use two linear carbon spheres ($sp$) connected by three springs ($1\\sigma + 2\\pi$). The molecule forms a completely straight line with **$180^\\circ$** bond angles.`
  },
  {
    number: 2,
    title: 'Qualitative Detection of Carbon and Hydrogen in Organic Compounds (Copper Oxide Test)',
    sourceRef: 'Textbook Page 568, Lab Activity',
    question: 'Perform the dry copper(II) oxide test on a sample of dry glucose or starch to confirm the presence of Carbon and Hydrogen.',
    answer: `**Experimental Procedure & Chemical Reactions:**
1. Intimately mix $0.5\\text{ g}$ of dry organic compound (glucose) with $1.5\\text{ g}$ of pure, dry copper(II) oxide ($\\mathrm{CuO}$) in a hard glass test tube.
2. Fit with a delivery tube bent twice, dipping into a test tube containing freshly prepared clear lime water [$\\mathrm{Ca(OH)_2}$].
3. Heat the mixture strongly:
   * **Carbon Detection:** Carbon in the compound reduces $\\mathrm{CuO}$ to produce $\\mathrm{CO_2}$ gas:
     $$\\mathrm{C + 2CuO \\xrightarrow{\\Delta} 2Cu + CO_2\\uparrow}$$
     The escaping $\\mathrm{CO_2}$ turns the lime water milky due to insoluble $\\mathrm{CaCO_3}$ precipitate:
     $$\\mathrm{Ca(OH)_2 + CO_2 \\longrightarrow CaCO_3\\downarrow + H_2O}$$
   * **Hydrogen Detection:** Hydrogen reduces $\\mathrm{CuO}$ to form water vapor:
     $$\\mathrm{2H + CuO \\xrightarrow{\\Delta} Cu + H_2O}$$
     Water droplets condense on the cooler upper tube walls; turning anhydrous white $\\mathrm{CuSO_4}$ into deep blue hydrated copper sulphate ($\\mathrm{CuSO_4 \\cdot 5H_2O}$).`
  },
  {
    number: 3,
    title: 'Functional Group Chemical Differentiation Tests: Alcohols vs. Carboxylic Acids',
    sourceRef: 'Textbook Page 568, Lab Activity',
    question: 'Carry out sodium bicarbonate effervescence and esterification tests to distinguish between an alcohol (Ethanol) and a carboxylic acid (Acetic acid).',
    answer: `**Chemical Tests & Comparative Observations:**
1. **Sodium Bicarbonate Effervescence Test:**
   * Add a pinch of solid $\\mathrm{NaHCO_3}$ to both test tubes:
   * **Acetic Acid:** Produces immediate vigorous effervescence of colorless $\\mathrm{CO_2}$ gas:
     $$\\mathrm{CH_3COOH + NaHCO_3 \\longrightarrow CH_3COONa + H_2O + CO_2\\uparrow}$$
   * **Ethanol:** Shows no reaction and no effervescence.
2. **Esterification Test (Fruity Odor Test):**
   * Warm $1\\text{ mL}$ of sample with $1\\text{ mL}$ of the other reagent in the presence of $3\\text{--}4$ drops of conc. $\\mathrm{H_2SO_4}$, then pour into $20\\text{ mL}$ of sodium carbonate solution:
     $$\\mathrm{CH_3COOH + C_2H_5OH \\xrightarrow{\\mathrm{conc.\\ H_2SO_4}} \\underset{\\text{Ethyl ethanoate (sweet fruity smell)}}{CH_3COOC_2H_5} + H_2O}$$`
  },
  {
    number: 4,
    title: 'Project Work: Seven Functional Groups Chart with Ethyl Derivatives',
    sourceRef: 'Textbook Page 568, Project Work',
    question: 'Take a chart paper. Make a list of any 7 functional groups. Add ethyl groups to each functional group. Write their structural formulae as given in the official textbook format.',
    answer: `**Official Project Work Table (Ethyl Group Attached to Seven Functional Groups):**

| S.N. | Functional Group Symbol | Functional Group Name | Derived Ethyl Compound | IUPAC Name | Condensed / Structural Formula |
| :---: | :--- | :--- | :--- | :--- | :--- |
| **1** | $-\\mathrm{OH}$ | Hydroxyl (Alcohol) | Ethyl alcohol | **Ethanol** | $\\mathrm{CH_3-CH_2-OH}$ |
| **2** | $-\\mathrm{X}$ ($\\mathrm{-Cl}$) | Halogeno (Halo) | Ethyl chloride | **Chloroethane** | $\\mathrm{CH_3-CH_2-Cl}$ |
| **3** | $-\\mathrm{CHO}$ | Formyl (Aldehyde) | Propionaldehyde | **Propanal** | $\\mathrm{CH_3-CH_2-CHO}$ |
| **4** | $-\\mathrm{COOH}$ | Carboxyl (Carboxylic acid) | Propionic acid | **Propanoic acid** | $\\mathrm{CH_3-CH_2-COOH}$ |
| **5** | $-\\mathrm{NH_2}$ | Amino (Primary Amine) | Ethylamine | **Ethanamine** | $\\mathrm{CH_3-CH_2-NH_2}$ |
| **6** | $-\\mathrm{O}-$ | Ether (Alkoxy) | Diethyl ether | **Ethoxyethane** | $\\mathrm{CH_3-CH_2-O-CH_2-CH_3}$ |
| **7** | $-\\mathrm{CONH_2}$ | Amide | Propionamide | **Propanamide** | $\\mathrm{CH_3-CH_2-CONH_2}$ |`
  }
];

// =========================================================================
// MODULE 4: IMPORTANT QUESTIONS FOR NEB EXAMINATIONS
// =========================================================================

export const CHEMISTRY_UNIT12_IMPORTANT: ChemistryUnit12Question[] = [
  {
    sourceId: 'NEB Board High-Yield Question 1',
    important: true,
    question: 'Compare and contrast Aliphatic, Alicyclic, Aromatic, and Heterocyclic organic compounds with balanced structural illustrations.',
    answer: `| Class of Compound | Structural Definition | Key Physical & Chemical Properties | Benchmark Example |
| :--- | :--- | :--- | :--- |
| **Aliphatic (Acyclic)** | Open continuous or branched carbon chains without closed rings. | Burn with non-sooty flames; undergo addition (alkenes) or free-radical substitution (alkanes). | **n-Butane** ($\\mathrm{CH_3CH_2CH_2CH_3}$) |
| **Alicyclic** | Closed rings composed solely of carbon atoms that behave chemically like aliphatic compounds. | Ring strain in small rings ($C_3, C_4$); undergo substitution and ring cleavage. | **Cyclohexane** ($\\mathrm{C_6H_{12}}$, chair conformation) |
| **Aromatic (Benzenoid)** | Planar cyclic conjugated rings obeying Hückel\'s $(4n+2)\\pi$ electron rule. | Possess extra resonance stabilization energy ($150.7\\text{ kJ/mol}$ in benzene); burn with smoky sooty flames; undergo **electrophilic aromatic substitution** rather than addition. | **Benzene** ($\\mathrm{C_6H_6}$) and **Toluene** ($\\mathrm{C_6H_5CH_3}$) |
| **Heterocyclic** | Closed rings containing one or more heteroatoms ($\\mathrm{O, N, S}$) within the ring skeleton. | Exhibit unique acid-base and coordination properties; widespread in medicinal biochemistry and DNA bases. | **Pyridine** ($\\mathrm{C_5H_5N}$, aromatic with basic nitrogen) and **Furan** ($\\mathrm{C_4H_4O}$) |`
  },
  {
    sourceId: 'NEB Board High-Yield Question 2',
    important: true,
    question: 'Explain the mechanism of Catalytic Cracking versus Platforming Reforming in modern petroleum refineries. Why are both essential for manufacturing high-octane gasoline?',
    answer: `**1. Catalytic Cracking:**
* **Purpose:** Cracks heavy, long-chain vacuum gas oil fractions ($C_{16}\\text{--}C_{30}$) into gasoline-range hydrocarbons ($C_5\\text{--}C_{10}$).
* **Mechanism:** Operates via an acidic **carbocation mechanism** over zeolite / silica-alumina catalysts at $480\\text{--}520^\\circ\\mathrm{C}$. The Lewis/Brønsted acid sites on the catalyst generate carbenium ions that undergo rapid skeletal hydride and methyl shifts, producing a high proportion of **branched-chain alkanes** with significantly higher octane ratings than the straight-chain feed.

**2. Platforming (Catalytic Reforming):**
* **Purpose:** Converts low-octane straight-chain heavy naphtha ($C_6\\text{--}C_8$, octane rating 40–50) into high-octane aromatic hydrocarbons (benzene, toluene, xylenes—octane rating 100–120).
* **Mechanism:** Operates on a bifunctional platinum-alumina catalyst ($\\mathrm{Pt/Al_2O_3}$) at $670\\text{ K}$ and $15\\text{ atm}$. Straight-chain alkanes undergo dehydrogenation to alkenes on Pt sites, cyclize to cyclopentanes/cyclohexanes on acid sites, and undergo final dehydrogenative aromatization on Pt sites to form stable aromatic rings, releasing clean $\\mathrm{H_2}$ gas.

**3. Synergy in High-Octane Gasoline:**
Neither process alone is sufficient: Cracking provides the required liquid volume yield of automotive fuel from crude oil, while Reforming provides the aromatic octane boosters required to attain commercial pump ratings (91–95 octane) without toxic tetraethyl lead.`
  },
  {
    sourceId: 'NEB Board High-Yield Question 3',
    question: 'How do you deduce the empirical formula and molecular formula of an unknown organic compound from combustion analysis? Provide a rigorous mathematical derivation.',
    answer: `**Stepwise Analytical Protocol:**

1. **Calculate Masses of Carbon and Hydrogen:**
   From masses of sample ($w\\text{ g}$), $\\mathrm{CO_2}$ ($m_{\\mathrm{CO_2}}\\text{ g}$), and $\\mathrm{H_2O}$ ($m_{\\mathrm{H_2O}}\\text{ g}$):
   $$\\text{Mass of C} = m_{\\mathrm{CO_2}} \\times \\frac{12.011}{44.01}$$
   $$\\text{Mass of H} = m_{\\mathrm{H_2O}} \\times \\frac{2.016}{18.015}$$

2. **Calculate Percentages:**
   $$\\%\\mathrm{C} = \\frac{\\text{Mass of C}}{w} \\times 100\\%$$
   $$\\%\\mathrm{H} = \\frac{\\text{Mass of H}}{w} \\times 100\\%$$
   $$\\%\\mathrm{O} = 100\\% - (\\%\\mathrm{C} + \\%\\mathrm{H} + \\%\\text{Other Elements})$$

3. **Determine Relative Molar Ratios:**
   $$\\text{Moles of C} = \\frac{\\%\\mathrm{C}}{12}, \\quad \\text{Moles of H} = \\frac{\\%\\mathrm{H}}{1}, \\quad \\text{Moles of O} = \\frac{\\%\\mathrm{O}}{16}$$
   Divide each molar quantity by the lowest value to obtain the simplest whole-number ratio: $x : y : z$.
   $$\\mathbf{\\text{Empirical Formula} = C_xH_yO_z}$$

4. **Calculate Multiplier $n$ and Molecular Formula:**
   $$n = \\frac{\\text{Experimental Molar Mass}}{\\text{Empirical Formula Mass}} = \\frac{2 \\times \\text{Vapor Density}}{12x + y + 16z}$$
   $$\\mathbf{\\text{Molecular Formula} = (C_xH_yO_z)_n = C_{nx}H_{ny}O_{nz}}$$`
  },
  {
    sourceId: 'NEB Board High-Yield Question 4',
    question: 'Compare Condensed, Dash-structural, Bond-line, and 3D Wedge-dash representations. State the precise IUPAC conventions for drawing bond-line structures.',
    answer: `**1. Conventions for Drawing Bond-Line Structures:**
* **Rule 1 (Carbon Skeleton):** Carbon atoms are represented strictly by line vertices (angles) and terminal line ends. Carbon-carbon bonds are drawn in a zig-zag configuration to reflect the $109.5^\\circ$ tetrahedral bond angle.
* **Rule 2 (Implicit Hydrogens):** Hydrogen atoms bonded directly to carbon are omitted completely. Their count is understood implicitly from carbon\'s tetravalency ($4 - \\text{number of visible bonds}$).
* **Rule 3 (Heteroatoms):** All heteroatoms ($\\mathrm{O, N, S, P, Cl, Br}$) and any hydrogens directly bonded to them (e.g., $-\\mathrm{OH}, -\\mathrm{NH_2}, -\\mathrm{COOH}$) must be explicitly written out.
* **Rule 4 (Multiple Bonds):** Double bonds are drawn as two parallel lines ($=$); triple bonds are drawn as three parallel lines ($\\equiv$).

**2. Comparative Structural Matrix:**
* **Dash-structural:** Explicitly writes every atom and displays every single and multiple covalent bond as a separate line.
* **Condensed:** Clustered textual formula omitting single bonds (e.g., $\\mathrm{CH_3(CH_2)_4COOH}$).
* **Bond-line:** Minimalist zig-zag lines showing only non-carbon atoms and functional groups; standard notation in modern organic research.
* **3D Wedge-Dash:** Uses solid wedges (bonds projecting forward toward viewer), dashed wedges (bonds projecting backward behind page), and solid lines (bonds in plane of page) to represent spatial stereochemistry.`
  },
  {
    sourceId: 'NEB Board High-Yield Question 5',
    question: 'Explain the chemical mechanism of Tetraethyl Lead (TEL) as an anti-knocking agent. How did ethylene dibromide act as a scavenger, and why has leaded petrol been phased out worldwide?',
    answer: `**1. Chemical Mechanism of TEL:**
In high-compression engines, gasoline hydrocarbons undergo rapid free-radical chain branching reactions, forming volatile organic hydroperoxides ($\\mathrm{ROOH}$) that detonate violently ahead of the spark flame. When tetraethyl lead [$\\mathrm{(C_2H_5)_4Pb}$] is present, it undergoes thermal decomposition at $200\\text{--}300^\\circ\\mathrm{C}$:
$$\\mathrm{(C_2H_5)_4Pb \\xrightarrow{\\Delta} Pb + 4C_2H_5^\\bullet}$$
$$\\mathrm{Pb + O_2 \\longrightarrow PbO_2 \\longrightarrow PbO}$$
Colloidal lead monoxide ($\\mathrm{PbO}$) particles destroy chain-propagating peroxy and hydroxyl radicals:
$$\\mathrm{ROO^\\bullet + PbO \\longrightarrow \\text{Non-reactive products}}$$
This breaks the explosion cascade, ensuring smooth and uniform combustion.

**2. Scavenging Action of 1,2-Dibromoethane:**
Combustion of TEL produces solid lead oxide ($\\mathrm{PbO}$), which would rapidly deposit on spark plugs and cylinder heads. Ethylene dibromide ($\\mathrm{BrCH_2CH_2Br}$) is added to convert solid $\\mathrm{PbO}$ into volatile lead dibromide ($\\mathrm{PbBr_2}$, b.p. $916^\\circ\\mathrm{C}$), which exhausts out with flue gases:
$$\\mathrm{PbO + C_2H_4Br_2 \\longrightarrow PbBr_2\\uparrow + CO + H_2O}$$

**3. Reasons for Worldwide Ban:**
* **Severe Airborne Lead Toxicity:** Exhausted $\\mathrm{PbBr_2}$ enters the atmosphere and accumulates in children, causing irreversible neurological and cognitive impairment, IQ loss, and behavioral disorders.
* **Catalytic Converter Poisoning:** Lead coats the platinum/rhodium active sites of modern exhaust catalytic converters, permanently deactivating their emission-control capability.`
  },
  {
    sourceId: 'NEB Board High-Yield Question 6',
    question: 'Why does carbon exhibit the highest catenation power among all Group 14 elements? Provide thermodynamic, electronic, and structural justifications.',
    answer: `Carbon possesses the greatest catenation power of all elements due to four unique physical and thermodynamic properties:

1. **Very High Single Bond Enthalpy ($E_{\\mathrm{C-C}}$):**
   The $\\mathrm{C-C}$ single bond enthalpy is an exceptionally high **$348\\text{ kJ/mol}$**, whereas silicon-silicon single bonds are much weaker (**$222\\text{ kJ/mol}$**). Long chains of silicon atoms (silanes) undergo spontaneous thermal and oxidative cleavage, whereas carbon chains are indefinitely stable.
2. **Small Atomic Radius ($77\\text{ pm}$):**
   Carbon has a compact atomic size with only two electron shells. The bonding electron pair is held tightly between the two positive nuclei, producing effective orbital overlap and minimal steric congestion. In contrast, larger Group 14 elements ($\\mathrm{Si, Ge, Sn}$) have diffuse electron clouds and poor orbital overlap.
3. **Absence of Low-Lying Empty $d$-Orbitals:**
   Carbon belongs to Period 2 and lacks empty $d$-orbitals in its valence shell. It cannot expand its coordination number beyond four. In contrast, silicon has empty $3d$-orbitals that readily accept lone pairs from nucleophiles (water, oxygen), causing rapid hydrolysis of $\\mathrm{Si-Si}$ chains in moist air.
4. **Equal $\\mathrm{C-C}$ and $\\mathrm{C-O}$ Bond Enthalpies:**
   The $\\mathrm{C-C}$ bond ($348\\text{ kJ/mol}$) is comparable in strength to the $\\mathrm{C-O}$ bond ($360\\text{ kJ/mol}$), making carbon chains stable against air oxidation. For silicon, the $\\mathrm{Si-O}$ bond ($464\\text{ kJ/mol}$) is vastly stronger than the $\\mathrm{Si-Si}$ bond ($222\\text{ kJ/mol}$), driving spontaneous decomposition of silicon chains into silicates and silica.`
  }
];
