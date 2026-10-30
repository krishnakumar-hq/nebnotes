// Grade 11 Chemistry - Unit 13: Fundamental Principle of Organic Chemistry
// Official Source: Curriculum Development Centre (CDC) Nepal Grade 11 Chemistry (2024 Edition, pp. 569–609)
// Design System: Standard 4 Learning Modules (Notes, Solved Examples, Exercises & Practice, Important Questions)

export type ChemistryUnit13Module = 'notes' | 'numericals' | 'exercises' | 'important';

export interface ChemistryUnit13Section {
  id: string;
  number: string;
  title: string;
  learningOutcomes: string[];
  content: string;
}

export interface ChemistryUnit13WorkedExample {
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

export interface ChemistryUnit13Mcq {
  id: string;
  sourceId: string;
  question: string;
  choices: string[];
  correct: number;
  explanation: string;
}

export interface ChemistryUnit13Subpart {
  label: string;
  prompt: string;
  answer: string;
}

export interface ChemistryUnit13Question {
  sourceId: string;
  question: string;
  subparts?: ChemistryUnit13Subpart[];
  answer?: string;
  visual?: string;
  important?: boolean;
}

export interface ChemistryUnit13Activity {
  number: number;
  title: string;
  sourceRef: string;
  image?: string;
  imageAlt?: string;
  imageCaption?: string;
  question: string;
  answer: string;
}

export const CHEMISTRY_UNIT13_METADATA = {
  id: 'g11-chem-c11',
  unitNumber: 13,
  title: 'Fundamental Principle of Organic Chemistry',
  nepaliTitle: 'कार्बनिक रसायनका आधारभूत सिद्धान्तहरू',
  syllabusRef: 'Curriculum Development Centre (CDC) Grade 11 Chemistry, Unit 13 (pp. 569–609)',
  description: 'Comprehensive study of organic chemistry fundamentals: IUPAC systematic nomenclature of hydrocarbons and mono/polyfunctional compounds up to six carbon atoms, qualitative elemental detection by Lassaigne\'s sodium fusion test (N, S, Halogens), classification and types of structural isomerism (chain, position, functional, metamerism, tautomerism), geometrical (cis/trans) and optical isomerism (chirality, enantiomers, plane-polarized light), and preliminary reaction mechanisms including homolytic/heterolytic bond fission, electrophiles, nucleophiles, free radicals, inductive (+I / -I) effects, and resonance (+R / -R) electron delocalization.',
  totalSections: 7,
  totalWorkedExamples: 6,
  totalMcqs: 15,
  totalShortAnswer: 15,
  totalLongAnswer: 7,
  totalActivities: 2,
  totalImportantQuestions: 6
};

// =========================================================================
// MODULE 1: THEORETICAL NOTES (SECTIONS 13.1 TO 13.7)
// =========================================================================

export const CHEMISTRY_UNIT13_NOTES: ChemistryUnit13Section[] = [
  {
    id: 'iupac-nomenclature-principles',
    number: '13.1',
    title: 'IUPAC Systematic Nomenclature of Organic Compounds (Up to C6)',
    learningOutcomes: [
      'Understand the four fundamental components of an IUPAC name: Prefix + Word Root + Primary Suffix + Secondary Suffix',
      'Identify word roots for carbon chains from C1 to C12 (Meth, Eth, Prop, But, Pent, Hex)',
      'Apply the rules for alkanes: longest continuous chain, lowest locant rule, lowest sum rule, and alphabetical order',
      'Name alkenes and alkynes with proper numbering priority and poly-unsaturated suffixes (-diene, -diyne, -enyne)',
      'Name monofunctional compounds (alcohols, aldehydes, ketones, carboxylic acids, ethers, esters, amides, acyl halides, amines, acid anhydrides)',
      'Apply priority hierarchy to determine principal functional groups in polyfunctional molecules'
    ],
    content: `### 13.1.1 The IUPAC Naming Architecture

In 1957, the **International Union of Pure and Applied Chemistry (IUPAC)** evolved a systematic, globally standardized system of chemical nomenclature. Every systematic IUPAC name consists of four logical components:

$$\\mathbf{IUPAC\\ Name = Prefix(es) + WORD\\ ROOT + PRIMARY\\ SUFFIX + Secondary\\ Suffix}$$

* **Example Anatomy:** In $\\mathrm{5-methylhex-3-en-2-ol}$:
  * **Prefix:** $\\mathrm{5-methyl-}$ (substituent attached to carbon 5)
  * **Word Root:** $\\mathrm{hex}$ (longest continuous parent chain contains 6 carbons)
  * **Primary Suffix:** $\\mathrm{-3-en-}$ (carbon-carbon double bond between C3 and C4)
  * **Secondary Suffix:** $\\mathrm{-2-ol}$ (principal alcohol functional group at carbon 2)

#### 1. Word Root (Parent Carbon Chain):
The word root denotes the number of carbon atoms in the longest continuous parent chain:

| Number of Carbon Atoms | Word Root | Number of Carbon Atoms | Word Root |
| :---: | :--- | :---: | :--- |
| **C1** | Meth- | **C7** | Hept- |
| **C2** | Eth- | **C8** | Oct- |
| **C3** | Prop- | **C9** | Non- |
| **C4** | But- | **C10** | Dec- |
| **C5** | Pent- | **C11** | Undec- |
| **C6** | Hex- | **C12** | Dodec- |

#### 2. Primary Suffix (Degree of Saturation):
Indicates the nature of carbon-carbon linkages in the principal parent chain:

| Carbon-Carbon Linkage | Nature of Chain | Primary Suffix | Example Compound | IUPAC Name |
| :--- | :--- | :--- | :--- | :--- |
| $\\mathrm{C-C}$ (all single bonds) | Saturated | **-ane** | $\\mathrm{CH_3CH_2CH_3}$ | Propane |
| $\\mathrm{C=C}$ (one double bond) | Unsaturated | **-ene** | $\\mathrm{CH_3CH=CH_2}$ | Propene |
| $\\mathrm{C\\equiv C}$ (one triple bond) | Unsaturated | **-yne** | $\\mathrm{CH_3C\\equiv CH}$ | Propyne |
| Two double bonds | Poly-unsaturated | **-adiene** | $\\mathrm{CH_2=CH-CH=CH_2}$ | Buta-1,3-diene |

*(Note: The terminal 'a' is added to the word root when the suffix begins with a consonant, e.g., **buta**-1,3-diene).*

#### 3. Secondary Suffix (Principal Functional Group):
Identifies the characteristic functional group attached to the parent chain:

| Functional Group Class | Functional Group Structure | Secondary Suffix | Example Compound | IUPAC Name |
| :--- | :--- | :--- | :--- | :--- |
| **Alcohols** | –OH | **-ol** | $\\mathrm{CH_3CH_2OH}$ | Ethanol |
| **Aldehydes** | –CHO | **-al** | $\\mathrm{CH_3CHO}$ | Ethanal |
| **Ketones** | >C=O (–CO–) | **-one** | $\\mathrm{CH_3COCH_3}$ | Propan-2-one |
| **Carboxylic Acids** | –COOH | **-oic acid** | $\\mathrm{CH_3COOH}$ | Ethanoic acid |
| **Esters** | –COO– | **-oate** | $\\mathrm{CH_3COOCH_3}$ | Methyl ethanoate |
| **Acid Amides** | –CONH₂ | **-amide** | $\\mathrm{CH_3CONH_2}$ | Ethanamide |
| **Acid Halides** | –COX | **-oyl halide** | $\\mathrm{CH_3COCl}$ | Ethanoyl chloride |
| **Acid Anhydrides** | –CO–O–CO– | **-oic anhydride** | $\\mathrm{(CH_3CO)_2O}$ | Ethanoic anhydride |
| **Nitriles** | –C≡N | **-nitrile** | $\\mathrm{CH_3CN}$ | Ethanenitrile |
| **Amines** | –NH₂ | **-amine** | $\\mathrm{CH_3CH_2NH_2}$ | Ethanamine |

#### 4. Prefixes (Substituents and Side Chains):
Substituents not included in the parent chain are designated by prefixes placed before the word root:

| Substituent Class | Symbol / Group | Prefix Name | Example |
| :--- | :--- | :--- | :--- |
| **Halogens** | –F, –Cl, –Br, –I | Fluoro-, Chloro-, Bromo-, Iodo- | 2-Chloropropane |
| **Alkyl Radicals** | –CH₃, –C₂H₅ | Methyl-, Ethyl- | 3-Methylpentane |
| **Alkoxy Groups** | –OCH₃, –OC₂H₅ | Methoxy-, Ethoxy- | Methoxyethane |
| **Nitro Group** | –NO₂ | Nitro- | 2-Nitropropane |
| **Diazo / Azo** | –N=N– | Azo- / Diazo- | Azobenzene |

### 13.1.2 Systematic Rules for Naming Alkanes (Saturated Hydrocarbons)

1. **Longest Chain Rule:** Select the continuous carbon chain containing the maximum number of carbon atoms as the parent chain. If two chains of equal length compete, select the one possessing the greater number of side-chain branches.
2. **Lowest Locant Rule:** Number carbon atoms consecutively from the end that gives the lowest locant (numerical position) to the first substituent.
3. **Lowest Sum of Locants Rule:** When two or more substituents are present, numbering is carried out from the terminal direction that gives the minimum sum of positional locants (e.g., in tetramethylpentane, numbering from the end yielding locants 2,2,3,4 is correct, sum = 11, vs. 2,3,4,4, sum = 13).
4. **Alphabetical Order:** When different alkyl groups are present, list them alphabetically (ethyl before methyl), ignoring multiplying prefixes (**di-**, **tri-**, **tetra-**, **sec-**, **tert-**), but considering **iso-** and **neo-**.
5. **Punctuation:** Separate numbers from words with hyphens (e.g., \`3-methyl\`) and numbers from numbers with commas (e.g., \`2,2-dimethyl\`).

### 13.1.3 Priority Hierarchy for Polyfunctional Compounds

When an organic molecule contains more than one functional group, one group is designated the **principal functional group** based on official IUPAC priority order. The principal group takes the secondary suffix, while all remaining groups are relegated to substituents and named as prefixes:

$$\\mathbf{-COOH > -SO_3H > -(CO)_2O > -COOR > -COX > -CONH_2 > -CN > -CHO > >C=O > -OH > -NH_2 > -C\\equiv C- > -C=C-}$$

#### Subsidiary Functional Group Prefixes:

| Functional Group | Structure | Prefix Name as Subsidiary Group |
| :--- | :--- | :--- |
| **Carboxylic Acid** | –COOH | Carboxy- |
| **Sulphonic Acid** | –SO₃H | Sulpho- |
| **Ester** | –COOR | Alkoxycarbonyl- or Carboalkoxy- |
| **Acid Halide** | –COX | Halocarbonyl- (e.g., Chlorocarbonyl-) |
| **Amide** | –CONH₂ | Carbamoyl- / Carboxamido- |
| **Nitrile** | –CN | Cyano- |
| **Aldehyde** | –CHO | Formyl- or Oxo- |
| **Ketone** | >C=O | Oxo- or Keto- |
| **Alcohol** | –OH | Hydroxy- |
| **Amine** | –NH₂ | Amino- |

* **Example:** In $\\mathrm{CH_3-CH(OH)-CH(NH_2)-COOH}$, the $-\\mathrm{COOH}$ group has highest priority and determines the suffix (\`-oic acid\`). Numbering starts at $-\\mathrm{COOH}$ ($C1$). The $-\\mathrm{NH_2}$ ($C2$) and $-\\mathrm{OH}$ ($C3$) groups become prefixes arranged alphabetically: **2-amino-3-hydroxybutanoic acid**.

### 13.1.4 Comprehensive Structural Analysis of Fifteen Representative Organic Compounds

To master the relationship between the four structural components (**Prefix + Word Root + Primary Suffix + Secondary Suffix**), examine the following verified 15 representative organic compounds:

* **Prefix:** Substituents or auxiliary groups placed before the parent root.
* **Word Root:** Number of carbon atoms in the longest continuous parent carbon chain.
* **Primary Suffix:** Nature of carbon-carbon linkages and saturation (–ane, –ene, –yne).
* **Secondary Suffix:** Principal characteristic functional group attached to the skeleton (–ol, –al, –one, –oic acid, –amide, –amine, –nitrile, etc.).
* **Terminal Vowel Elision:** When a secondary suffix begins with a vowel (a, e, i, o, u), the terminal 'e' of the primary suffix is dropped (e.g., methan-1-ol, propanal). When it begins with a consonant (e.g., -nitrile, -dioic acid), the terminal 'e' is preserved (e.g., propanenitrile, ethanedioic acid).

| S.N. | Compound Formula | Prefix | Word Root | Primary Suffix | Secondary Suffix | Complete IUPAC Name |
| :---: | :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | Cl–CH₂–CH₂–OH | 2-chloro– | eth | –ane | –1–ol | 2-chloroethan-1-ol |
| 2 | CH₃–CH₂–CHO | — | prop | –ane | –al | Propanal |
| 3 | CH₃–CO–CH₃ | — | prop | –ane | –2–one | Propan-2-one |
| 4 | CH₃–CH₂–COOH | — | prop | –ane | –oic acid | Propanoic acid |
| 5 | CH₂=CH–CH₂–OH | — | prop | –2–en | –1–ol | Prop-2-en-1-ol |
| 6 | CH₃–CH(CH₃)–CH₂–Cl | 1-chloro-2-methyl– | prop | –ane | — | 1-chloro-2-methylpropane |
| 7 | CH₃–CH₂–COO–CH₃ | Methyl– (ester alkyl part) | prop | –ane | –oate | Methyl propanoate |
| 8 | CH₃–CONH₂ | — | eth | –ane | –amide | Ethanamide |
| 9 | CH₃–CH₂–NH₂ | — | eth | –ane | –amine | Ethanamine |
| 10 | CH₃–CH₂–C≡N | — | prop | –ane | –nitrile | Propanenitrile |
| 11 | HOOC–COOH | — | eth | –ane | –dioic acid | Ethanedioic acid |
| 12 | CH₂=CH–CH=CH₂ | — | buta | –1,3–diene | — | Buta-1,3-diene |
| 13 | CH₃–C≡C–CH₃ | — | but | –2–yne | — | But-2-yne |
| 14 | CH₃–O–CH₂–CH₃ | Methoxy– | eth | –ane | — | Methoxyethane |
| 15 | CH₃–CO–Cl | — | eth | –ane | –oyl chloride | Ethanoyl chloride |`
  },
  {
    id: 'lassaigne-qualitative-analysis',
    number: '13.2',
    title: 'Qualitative Analysis of Organic Compounds (Lassaigne\'s Test)',
    learningOutcomes: [
      'Explain the fundamental principle of Lassaigne\'s sodium fusion test',
      'Detail the step-by-step preparation and filtration of the sodium extract (Lassaigne\'s filtrate)',
      'Explain the chemistry and balanced reactions for detecting Nitrogen via the Prussian Blue test',
      'Explain the detection of Sulphur via Sodium Nitroprusside (purple complex) and Lead Acetate (black PbS)',
      'Explain the detection of Halogens (Cl, Br, I) via Silver Nitrate after boiling with dilute HNO3',
      'State the chemical reasons for boiling with dilute HNO3 to eliminate interfering cyanide and sulphide ions'
    ],
    content: `### 13.2.1 Principle of Sodium Fusion

In organic compounds, hetero-elements (**Nitrogen, Sulphur, and Halogens: Cl, Br, I**) are bound to carbon through **covalent bonds**. Consequently, organic molecules do not ionize in aqueous solution and fail to respond to standard inorganic ionic reagents (such as $\\mathrm{AgNO_3}$ or $\\mathrm{FeCl_3}$).

To detect them, the organic compound is fused with metallic sodium in an ignition tube. Metallic sodium strongly reduces the covalent bonds, converting the hetero-elements into water-soluble, highly ionizable **sodium salts**:

$$\\\mathrm{Na + C + N} \\xrightarrow{\\Delta} \\mathrm{NaCN} \\quad \\text{(Sodium cyanide, for Nitrogen)}
\\mathrm{2Na + S} \\xrightarrow{\\Delta} \\mathrm{Na_2S} \\quad \\text{(Sodium sulphide, for Sulphur)}
\\mathrm{Na + X} \\xrightarrow{\\Delta} \\mathrm{NaX} \\quad \\text{(Sodium halide, where X = Cl, Br, I)}
\\mathrm{Na + C + N + S} \\xrightarrow{\\Delta} \\mathrm{NaSCN} \\quad \\text{(Sodium thiocyanate, when both N and S are present)}$$

### 13.2.2 Preparation of Sodium Fusion Extract (Lassaigne's Filtrate)

1. A small pellet of clean, dry sodium metal (dried between filter paper folds) is placed inside a small, thin-walled glass **ignition tube**.
2. The tube is heated gently over a Bunsen flame until the sodium melts into a shining, silvery spherical bead.
3. A pinch of the organic compound is added directly over the molten sodium.
4. The ignition tube is heated gently at first to initiate reaction, then heated strongly until the lower portion turns **red-hot**.
5. The red-hot tube is immediately plunged into a porcelain mortar containing $10\\text{--}15\\text{ mL}$ of distilled water. The glass tube shatters instantaneously due to thermal shock.
6. The contents are ground thoroughly with a pestle, boiled for $5\\text{ minutes}$ to dissolve all extracted salts, and filtered through Whatman filter paper.
7. The clear, alkaline filtrate is collected as the **Sodium Extract** and partitioned for element detection tests.

### 13.2.3 Detection of Nitrogen: Prussian Blue Test

To $2\\text{ mL}$ of sodium extract, freshly prepared ferrous sulphate solution ($\\mathrm{FeSO_4}$) is added along with a few drops of $\\mathrm{NaOH}$ to ensure distinct alkalinity. The mixture is boiled gently, cooled, and treated with a few drops of ferric chloride ($\\mathrm{FeCl_3}$). Finally, excess concentrated hydrochloric acid ($\\mathrm{HCl}$) is added.

* **Observation:** Formation of a rich, intense **Prussian blue precipitate or coloration** confirms the presence of Nitrogen.
* **Chemical Mechanism & Balanced Equations:**
  1. Base reacts with ferrous salt to precipitate dirty-green ferrous hydroxide:
     $$\\mathrm{FeSO_4 + 2NaOH \\longrightarrow Fe(OH)_2\\downarrow + Na_2SO_4}$$
  2. Sodium cyanide converts ferrous hydroxide into sodium ferrocyanide:
     $$\\mathrm{Fe(OH)_2 + 2NaCN \\longrightarrow Fe(CN)_2 + 2NaOH}$$
     $$\\mathrm{Fe(CN)_2 + 4NaCN \\longrightarrow Na_4[Fe(CN)_6] \\quad \\text{(Sodium hexacyanoferrate(II))}}$$
  3. Ferric chloride oxidizes the complex to insoluble ferric ferrocyanide (Prussian blue):
     $$\\mathrm{3Na_4[Fe(CN)_6] + 4FeCl_3 \\longrightarrow Fe_4[Fe(CN)_6]_3\\downarrow \\text{ (Prussian blue)} + 12NaCl}$$
  4. **Crucial Role of Concentrated HCl:** Heating in alkaline medium generates excess unreacted $\\mathrm{Fe(OH)_2}$ and $\\mathrm{Fe(OH)_3}$, which produce a muddy yellow-green suspension that masks the Prussian blue hue. Concentrated $\\mathrm{HCl}$ dissolves these iron hydroxides, rendering the Prussian blue complex brilliantly visible:
     $$\\mathrm{Fe(OH)_3 + 3HCl \\longrightarrow FeCl_3 + 3H_2O}$$

### 13.2.4 Detection of Sulphur

#### Test A: Sodium Nitroprusside Reaction
To $1\\text{ mL}$ of sodium extract, a few drops of freshly prepared sodium nitroprusside solution ($\\mathrm{Na_2[Fe(CN)_5NO]}$) are added:
* **Observation:** Appearance of a deep, brilliant **purple / violet coloration** confirms Sulphur.
* **Balanced Equation:**
  $$\\mathrm{Na_2S + Na_2[Fe(CN)_5NO] \\longrightarrow Na_4[Fe(CN)_5NOS] \\quad \\text{(Sodium sulphonitroprusside, purple)}}$$

#### Test B: Lead Acetate Reaction
To $1\\text{ mL}$ of sodium extract, dilute acetic acid ($\\mathrm{CH_3COOH}$) is added to acidify the solution, followed by lead acetate solution:
* **Observation:** A dense **black precipitate** of lead sulphide ($\\mathrm{PbS}$) confirms Sulphur.
* **Balanced Equation:**
  $$\\mathrm{Na_2S + (CH_3COO)_2Pb \\xrightarrow{CH_3COOH} PbS\\downarrow \\text{ (black)} + 2CH_3COONa}$$

#### Special Case: Simultaneous Presence of Both Nitrogen and Sulphur
If Nitrogen and Sulphur are both present, sodium fusion forms **sodium thiocyanate** ($\\mathrm{NaSCN}$):
$$\\mathrm{Na + C + N + S \\xrightarrow{\\Delta} NaSCN}$$
Upon addition of $\\mathrm{FeCl_3}$ acidified with $\\mathrm{HCl}$, a characteristic **blood-red coloration** of ferric thiocyanate develops without any Prussian blue:
$$\\mathrm{FeCl_3 + 3NaSCN \\longrightarrow Fe(SCN)_3 \\text{ (blood-red)} + 3NaCl}$$

### 13.2.5 Detection of Halogens (Silver Nitrate Test)

To $2\\text{ mL}$ of sodium extract, dilute nitric acid ($\\mathrm{HNO_3}$) is added, and the solution is **boiled for 2–3 minutes**. It is then cooled, and silver nitrate solution ($\\mathrm{AgNO_3}$) is added:

| Halogen Detected | Precipitate Formed | Color of Precipitate | Solubility in Aqueous $\\mathrm{NH_4OH}$ |
| :--- | :--- | :--- | :--- |
| **Chlorine (Cl)** | Silver chloride (AgCl) | Curdy White | **Completely soluble** (forms colorless complex $[\\mathrm{Ag(NH_3)_2}]\\mathrm{Cl}$); reprecipitates upon adding dilute $\\mathrm{HNO_3}$. |
| **Bromine (Br)** | Silver bromide (AgBr) | Pale Yellow | **Sparingly (partially) soluble** in dilute ammonium hydroxide. |
| **Iodine (I)** | Silver iodide (AgI) | Deep Canary Yellow | **Completely insoluble** in ammonium hydroxide solution. |

* **Reactions of Silver Halide Formation & Dissolution:**
  $$\\mathrm{NaCl + AgNO_3 \\longrightarrow AgCl\\downarrow \\text{ (white)} + NaNO_3}$$
  $$\\mathrm{AgCl + 2NH_4OH \\longrightarrow [Ag(NH_3)_2]Cl \\text{ (diamminesilver(I) chloride, soluble)} + 2H_2O}$$
  $$\\mathrm{[Ag(NH_3)_2]Cl + 2HNO_3 \\longrightarrow AgCl\\downarrow \\text{ (white)} + 2NH_4NO_3}$$

#### Critical Reason for Boiling with Dilute Nitric Acid:
If the organic compound contains Nitrogen or Sulphur alongside Halogens, the sodium extract will contain $\\mathrm{NaCN}$ and $\\mathrm{Na_2S}$. If $\\mathrm{AgNO_3}$ were added directly, it would precipitate white silver cyanide ($\\mathrm{AgCN}$) and black silver sulphide ($\\mathrm{Ag_2S}$), giving false-positive test results:
$$\\mathrm{NaCN + AgNO_3 \\longrightarrow AgCN\\downarrow \\text{ (white)} + NaNO_3}$$
$$\\mathrm{Na_2S + 2AgNO_3 \\longrightarrow Ag_2S\\downarrow \\text{ (black)} + 2NaNO_3}$$
Boiling with dilute $\\mathrm{HNO_3}$ decomposes these interfering salts into volatile hydrogen cyanide and hydrogen sulphide gases, expelling them before $\\mathrm{AgNO_3}$ is introduced:
$$\\mathrm{NaCN + HNO_3 \\xrightarrow{\\Delta} NaNO_3 + HCN\\uparrow}$$
$$\\mathrm{Na_2S + 2HNO_3 \\xrightarrow{\\Delta} 2NaNO_3 + H_2S\\uparrow}$$`
  },
  {
    id: 'isomerism-classification-concept',
    number: '13.3',
    title: 'Isomerism in Organic Compounds: Classification & Taxonomy',
    learningOutcomes: [
      'Define isomerism and isomers according to Jöns Jacob Berzelius (1830)',
      'Classify isomerism into its two overarching classes: Structural Isomerism and Stereoisomerism',
      'Distinguish configurational isomerism from conformational isomerism',
      'Construct a complete taxonomic flowchart mapping all branches of isomerism'
    ],
    content: `### 13.3.1 Definition & Historical Background

The phenomenon of **isomerism** was first recognized when Friedrich Wöhler (1828) discovered that ammonium cyanate and urea share the identical elemental formula ($\\mathrm{CH_4N_2O}$) but possess radically different chemical and physical properties. In 1830, **Jöns Jacob Berzelius** coined the term *isomer* (from Greek *isos* = equal, *meros* = part).

* **Definition:** Two or more chemical compounds that possess the **identical molecular formula** but differ in their **structural connectivity, spatial orientation of atoms, or physical/chemical properties** are called **isomers**, and this phenomenon is called **isomerism**.

### 13.3.2 Comprehensive Classification Tree of Isomerism

Isomerism is divided into two primary categories depending on whether the difference lies in connectivity or in three-dimensional spatial orientation:

$$\\boxed{\\textbf{ISOMERISM (Same Molecular Formula)}}$$
$$\\swarrow \\qquad \\qquad \\searrow$$
$$\\boxed{\\textbf{1. Structural Isomerism (Constitutional)}} \\qquad \\qquad \\boxed{\\textbf{2. Stereoisomerism (Spatial)}}$$
$$\\begin{matrix}
\\bullet \\text{ Chain Isomerism} \\\\
\\bullet \\text{ Position Isomerism} \\\\
\\bullet \\text{ Functional Group Isomerism} \\\\
\\bullet \\text{ Metamerism} \\\\
\\bullet \\text{ Tautomerism (Keto-Enol)}
\\end{matrix} \\qquad \\qquad \\qquad \\begin{matrix}
\\textbf{A. Conformational} & \\textbf{B. Configurational} \\\\
\\text{(Free rotation around C-C)} & \\text{(Bond-breaking required)} \\\\
\\text{Staggered, Eclipsed} & \\swarrow \\qquad \\searrow \\\\
& \\textbf{Geometrical} \\quad \\textbf{Optical} \\\\
& \\text{(Cis / Trans)} \\quad \\text{(Chiral Enantiomers)}
\\end{matrix}$$

#### Fundamental Distinctions:
* **Structural Isomers:** Differ in the order and connectivity in which their constituent atoms are bonded to each other.
* **Stereoisomers:** Possess identical atom-to-atom connectivity and bonding sequence, but differ in the three-dimensional spatial orientation of atoms in space.`
  },
  {
    id: 'structural-isomerism-types',
    number: '13.4',
    title: 'Types of Structural (Constitutional) Isomerism',
    learningOutcomes: [
      'Define and distinguish all five types of structural isomerism with verified examples',
      'Calculate isomer counts for alkanes (pentane C5H12: 3 isomers; hexane C6H14: 5 isomers)',
      'Explain functional isomerism pairs (alcohols/ethers, aldehydes/ketones, acids/esters)',
      'Explain metamerism as unequal distribution of alkyl groups about a polyvalent functional group',
      'Explain tautomerism as dynamic equilibrium mediated by labile alpha-hydrogen migration'
    ],
    content: `### 13.4.1 The Five Types of Structural Isomerism

Structural isomerism arises from variations in the arrangement of the carbon skeleton, the location of substituents, or the functional group identity.

#### 1. Chain (Nuclear / Skeletal) Isomerism:
Arises from differences in the order and connectivity of the parent carbon chain (straight vs. branched skeletons):
* **Example 1: Butane ($\\mathrm{C_4H_{10}}$):**
  1. $\\mathrm{CH_3-CH_2-CH_2-CH_3}$ (n-Butane, straight chain, b.p. $-0.5^{\\circ}\\mathrm{C}$)
  2. $\\mathrm{CH_3-CH(CH_3)-CH_3}$ (2-Methylpropane / Isobutane, branched, b.p. $-11.7^{\\circ}\\mathrm{C}$)
* **Example 2: Pentane ($\\mathrm{C_5H_{12}}$) — 3 Isomers:**
  1. $\\mathrm{CH_3-CH_2-CH_2-CH_2-CH_3}$ (n-Pentane, b.p. $36^{\\circ}\\mathrm{C}$)
  2. $\\mathrm{CH_3-CH(CH_3)-CH_2-CH_3}$ (2-Methylbutane / Isopentane, b.p. $28^{\\circ}\\mathrm{C}$)
  3. $\\mathrm{(CH_3)_4C}$ (2,2-Dimethylpropane / Neopentane, b.p. $9.5^{\\circ}\\mathrm{C}$)

#### 2. Position Isomerism:
Compounds share the identical carbon framework and the same functional group or substituent, but differ in the position locant of the functional group, substituent, or multiple bond:
* **Example 1: Chlorobutane ($\\mathrm{C_4H_9Cl}$):**
  * $\\mathrm{CH_3CH_2CH_2CH_2Cl}$ (1-Chlorobutane)
  * $\\mathrm{CH_3CH_2CH(Cl)CH_3}$ (2-Chlorobutane)
* **Example 2: Propyl Alcohol ($\\mathrm{C_3H_8O}$):**
  * $\\mathrm{CH_3CH_2CH_2OH}$ (Propan-1-ol)
  * $\\mathrm{CH_3CH(OH)CH_3}$ (Propan-2-ol)
* **Example 3: Butene ($\\mathrm{C_4H_8}$):**
  * $\\mathrm{CH_2=CH-CH_2-CH_3}$ (But-1-ene)
  * $\\mathrm{CH_3-CH=CH-CH_3}$ (But-2-ene)

#### 3. Functional Group Isomerism:
Compounds have the identical molecular formula but possess entirely different functional groups, exhibiting radically distinct chemical properties:
* **Pair A: Alcohols and Ethers (General Formula $\\mathrm{C_nH_{2n+2}O}$):**
  * $\\mathrm{C_2H_6O}$: Ethanol ($\\mathrm{CH_3CH_2OH}$, b.p. $78^{\\circ}\\mathrm{C}$, liquid, reacts with Na) vs. Dimethyl ether ($\\mathrm{CH_3OCH_3}$, b.p. $-24^{\\circ}\\mathrm{C}$, gas, unreactive to Na).
* **Pair B: Aldehydes and Ketones (General Formula $\\mathrm{C_nH_{2n}O}$):**
  * $\\mathrm{C_3H_6O}$: Propanal ($\\mathrm{CH_3CH_2CHO}$, reduces Tollens' reagent) vs. Propanone ($\\mathrm{CH_3COCH_3}$, does not reduce Tollens' reagent).
* **Pair C: Carboxylic Acids and Esters (General Formula $\\mathrm{C_nH_{2n}O_2}$):**
  * $\\mathrm{C_3H_6O_2}$: Propanoic acid ($\\mathrm{CH_3CH_2COOH}$, sour, turns litmus red) vs. Methyl ethanoate ($\\mathrm{CH_3COOCH_3}$, pleasant fruity odor, neutral).
* **Pair D: Cyanides and Isocyanides:**
  * $\\mathrm{C_3H_5N}$: Ethyl cyanide ($\\mathrm{CH_3CH_2CN}$) vs. Ethyl isocyanide ($\\mathrm{CH_3CH_2NC}$).

#### 4. Metamerism:
Arises from the unequal distribution of carbon atoms (alkyl groups) on either side of a **polyvalent functional group** (such as $-O-$, $-S-$, $-NH-$, $-CO-$):
* **In Ethers ($\\mathrm{C_4H_{10}O}$):**
  * $\\mathrm{CH_3-O-CH_2CH_2CH_3}$ (1-Methoxypropane / Methyl propyl ether)
  * $\\mathrm{CH_3CH_2-O-CH_2CH_3}$ (Ethoxyethane / Diethyl ether)
* **In Secondary Amines ($\\mathrm{C_4H_{11}N}$):**
  * $\\mathrm{CH_3CH_2-NH-CH_2CH_3}$ (N-Ethylethanamine / Diethylamine)
  * $\\mathrm{CH_3-NH-CH_2CH_2CH_3}$ (N-Methylpropan-1-amine / Methyl propyl amine)
* **In Ketones ($\\mathrm{C_5H_{10}O}$):**
  * $\\mathrm{CH_3-CO-CH_2CH_2CH_3}$ (Pentan-2-one)
  * $\\mathrm{CH_3CH_2-CO-CH_2CH_3}$ (Pentan-3-one)

#### 5. Tautomerism (Keto-Enol Isomerism):
A dynamic, reversible structural isomerism where two interconvertible functional isomers exist in **dynamic equilibrium**, mediated by the rapid oscillation of a mobile (**labile**) hydrogen atom (proton transfer) accompanied by shifting of a $\\pi$-bond:
* **Keto-Enol Tautomerism in Propanone (Acetone):**
  $$\\mathrm{\\underset{\\text{Keto form (99.99\\%)}}{\\text{CH}_3-\\overset{\\overset{\\text{O}}{\\parallel}}{\\text{C}}-\\text{CH}_3} \\;\\xrightleftharpoons{\\quad\\text{rapid equilibrium}\\quad}\\; \\underset{\\text{Enol form (0.001\\%)}}{\\text{CH}_3-\\overset{\\overset{\\text{OH}}{\\mid}}{\\text{C}}=\\text{CH}_2}}$$
* **Mechanism:** The acidic $\\alpha$-hydrogen of the keto form migrates to the highly electronegative carbonyl oxygen, while the double bond shifts between the carbonyl carbon and the adjacent $\\alpha$-carbon. The keto form strongly predominates in simple carbonyl compounds due to the high thermodynamic stability of the $\\mathrm{C=O}$ bond ($364\\text{ kJ/mol}$) relative to the $\\mathrm{C=C}$ bond.

### 13.4.2 Comparative Master Table of Structural Isomerism

| Type of Isomerism | Defining Cause | Distinguishing Structural Feature | Representative Pair of Isomers |
| :--- | :--- | :--- | :--- |
| **Chain Isomerism** | Different arrangement of carbon skeleton | Straight vs. branched parent chain | Butane vs. 2-Methylpropane |
| **Position Isomerism** | Different locant position of substituent / bond | Same carbon skeleton, different location of group | Propan-1-ol vs. Propan-2-ol |
| **Functional Isomerism**| Entirely different functional group families | Same molecular formula, different active centers | Ethanol (alcohol) vs. Dimethyl ether (ether) |
| **Metamerism** | Unequal alkyl chains about polyvalent heteroatom | Same functional group, different attached alkyl radicals | Diethyl ether vs. Methyl propyl ether |
| **Tautomerism** | Dynamic proton migration with pi-bond shift | Interconvertible forms in dynamic equilibrium | Acetone (keto) vs. Prop-1-en-2-ol (enol) |`
  },
  {
    id: 'stereoisomerism-geometrical-optical',
    number: '13.5',
    title: 'Stereoisomerism: Geometrical (Cis/Trans) and Optical Isomerism',
    learningOutcomes: [
      'Explain the physical origin of geometrical isomerism: restricted rotation around carbon-carbon double bonds',
      'Identify the strict structural requirements for geometrical isomerism (abC=Cab and abC=Ccd)',
      'Differentiate cis and trans isomers in dipole moment, melting point, and stability',
      'Define optical isomerism, plane-polarized light, and polarimetry',
      'Identify chiral (asymmetric) carbon centers and draw non-superimposable mirror-image enantiomers',
      'Explain dextrorotatory (+) and laevorotatory (-) optical activity with lactic acid and tartaric acid'
    ],
    content: `### 13.5.1 Geometrical Isomerism (Cis–Trans Isomerism)

Geometrical isomerism is a form of configurational stereoisomerism resulting from **restricted rotation around a carbon-carbon double bond ($\\mathrm{C=C}$)** or ring system.

#### 1. Why Free Rotation is Impossible:
* In a $\\mathrm{C-C}$ single bond ($\\sigma$-bond), electron density is symmetric along the internuclear axis, permitting free, unrestricted rotational movement.
* In a $\\mathrm{C=C}$ double bond, the $\\pi$-bond is formed by the lateral (sideways) overlap of parallel unhybridized $2p$-orbitals above and below the molecular plane. Any rotation would disrupt this orbital overlap and break the $\\pi$-bond (requiring $\\sim 260\\text{ kJ/mol}$ of thermal energy). Consequently, rotation is frozen at room temperature.

#### 2. Necessary Conditions for Geometrical Isomerism:
1. Presence of a double bond (or ring system) establishing restricted rotation.
2. **Crucial Asymmetry Condition:** Each double-bonded carbon atom must be attached to **two different atoms or groups**:
   * $\\mathrm{abC=Cab}$ or $\\mathrm{abC=Ccd}$ shows geometrical isomerism.
   * If either carbon holds two identical groups (e.g., $\\mathrm{a_2C=Ccd}$ like propene $\\mathrm{CH_2=CHCH_3}$), no geometrical isomerism is possible.

#### 3. Cis vs. Trans Configurations:
* **Cis-isomer (Latin *cis* = on this side):** Identical or higher-priority groups lie on the **same side** of the double bond plane.
* **Trans-isomer (Latin *trans* = across):** Identical or higher-priority groups lie on **opposite sides** across the double bond plane.

#### 4. Verified Textbook Examples:
1. **But-2-ene ($\\mathrm{CH_3-CH=CH-CH_3}$):**
   * *cis-But-2-ene:* Both $-\\mathrm{CH_3}$ groups lie on the same side. Dipole moment $\\mu = 0.33\\text{ D}$, b.p. $3.7^{\\circ}\\mathrm{C}$, m.p. $-139^{\\circ}\\mathrm{C}$.
   * *trans-But-2-ene:* $-\\mathrm{CH_3}$ groups lie across from each other. Individual bond dipoles cancel ($\\mu = 0\\text{ D}$), b.p. $0.9^{\\circ}\\mathrm{C}$, m.p. $-106^{\\circ}\\mathrm{C}$ (higher melting point due to superior crystal packing symmetry).
2. **1,2-Dichloroethene ($\\mathrm{CHCl=CHCl}$):**
   * *cis-1,2-dichloroethene:* Polar ($\\mu = 1.90\\text{ D}$).
   * *trans-1,2-dichloroethene:* Non-polar ($\\mu = 0\\text{ D}$).

### 13.5.2 Optical Isomerism

Optical isomerism is a form of stereoisomerism in which compounds possess identical molecular formulas and connectivity, but rotate the plane of **plane-polarized light** in opposite directions.

#### 1. Plane-Polarized Light & Polarimetry:
* Ordinary light oscillates in all possible planes perpendicular to the direction of propagation.
* When passed through a **Nicol prism** (made of calcite $\\mathrm{CaCO_3}$) or Polaroid filter, vibrations in all directions except one are extinguished. The resulting light wave that vibrates in **only one single plane** is termed **plane-polarized light**.
* An instrument that measures the degree and direction of rotation of plane-polarized light is called a **polarimeter**.

#### 2. Chirality and Asymmetric Carbon:
* A carbon atom bonded to **four entirely different atoms or groups** is called a **chiral carbon (asymmetric carbon)**, conventionally marked with an asterisk ($\\mathrm{C^*}$).
* Molecules possessing a chiral carbon lack an internal plane of symmetry and exist as a pair of **non-superimposable mirror images**, just like human left and right hands. This property is called **chirality**.

#### 3. Enantiomers:
Two stereoisomers that are **non-superimposable mirror images** of each other are called **enantiomers**:
* Enantiomers possess identical boiling points, melting points, densities, refractive indices, and chemical reactivities toward achiral reagents.
* They differ exclusively in their interaction with plane-polarized light and chiral biological receptors:
  * **Dextrorotatory (+ or d-isomer):** Rotates the plane of polarized light to the **right (clockwise)**.
  * **Laevorotatory (- or l-isomer):** Rotates the plane of polarized light to the **left (anticlockwise)** by the identical angular magnitude.
  * **Racemic Mixture ($\\pm$ or dl-pair):** An equimolar (50:50) mixture of d- and l-enantiomers. The clockwise rotation of one isomer is exactly canceled by the counter-clockwise rotation of the other through *external compensation*, rendering the mixture optically inactive.

#### 4. Textbook Archetypes:
1. **Lactic Acid (2-Hydroxypropanoic acid, $\\mathrm{CH_3-\\overset{*}{\\text{C}}H(OH)-COOH}$):**
   * Central carbon $C2$ is bonded to four distinct groups: $-\\mathrm{H}$, $-\\mathrm{OH}$, $-\\mathrm{CH_3}$, and $-\\mathrm{COOH}$.
   * Exists as two enantiomers: **(+)-Lactic acid** (found in muscle tissue after vigorous exercise) and **(-)-Lactic acid** (produced in sour milk fermentation).
2. **Tartaric Acid (2,3-Dihydroxybutanedioic acid, $\\mathrm{HOOC-\\overset{*}{\\text{C}}H(OH)-\\overset{*}{\\text{C}}H(OH)-COOH}$):**
   * Contains **two chiral carbons**.
   * Exists as (+)-tartaric acid, (-)-tartaric acid, and an optically inactive **meso-tartaric acid** (possesses an internal plane of symmetry causing *internal compensation*).

### 13.5.3 Master Comparison: Geometrical vs. Optical Isomerism

| Feature | Geometrical Isomerism | Optical Isomerism |
| :--- | :--- | :--- |
| **Underlying Physical Cause** | Restricted rotation around carbon-carbon double bond (or ring) | Asymmetry of molecule due to presence of chiral carbon center(s) |
| **Mirror Image Relationship** | Cis and trans isomers are **not mirror images** of each other (diastereomers) | Enantiomers are **non-superimposable mirror images** of each other |
| **Action on Polarized Light**| Generally optically inactive (unless a separate chiral center is present) | Optically active: rotates plane of polarized light clockwise (+) or counter-clockwise (-) |
| **Physical Constants** | Distinct melting points, boiling points, dipole moments, and densities | Identical melting points, boiling points, densities; differ only in optical rotation sign |`
  },
  {
    id: 'reaction-mechanisms-fission',
    number: '13.6',
    title: 'Reaction Mechanisms: Homolytic & Heterolytic Bond Fission',
    learningOutcomes: [
      'Define a reaction mechanism as the detailed step-by-step pathway of electron rearrangement',
      'Distinguish homolytic fission from heterolytic fission with electron-movement curved arrows',
      'Explain the formation, structure, and sp2 hybridization of free radicals',
      'Explain the formation and geometry of carbocations (carbonium ions) and carbanions',
      'Contrast electrophiles (Lewis acids) and nucleophiles (Lewis bases) with comprehensive classification'
    ],
    content: `### 13.6.1 The Nature of Organic Reaction Mechanisms

A **reaction mechanism** is the sequential, step-by-step description of electronic rearrangements, covalent bond cleavages, short-lived reactive intermediates, and bond-forming events that occur as reactants transform into products:

$$\\mathbf{Substrate + Attacking\\ Reagent \\xrightarrow{Conditions} [Reactive\\ Intermediate] \\xrightarrow{Fast} Products}$$

* **Substrate:** The organic molecule providing carbon atoms to the new bond.
* **Attacking Reagent:** The chemical species (electrophile, nucleophile, or free radical) that initiates the attack.

### 13.6.2 Homolytic and Heterolytic Bond Fission

#### 1. Homolytic Fission (Symmetrical Cleavage):
* **Principle:** The covalent bond between two atoms breaks symmetrically such that **each departing atom retains exactly one electron** of the shared pair.
* **Notation:** Represented by **single-barbed fishhook arrows** ($\\rightharpoonup$), denoting the movement of a single electron.
* **Reaction:**
  $$\\mathrm{A-B \\xrightarrow{h\\nu \\text{ or } \\Delta} A^{\\bullet} + B^{\\bullet}}$$
  $$\\mathrm{Cl-Cl \\xrightarrow{h\\nu} Cl^{\\bullet} + Cl^{\\bullet} \\quad \\text{(Chlorine free radicals)}}$$
  $$\\mathrm{CH_3-CH_3 \\xrightarrow{\\Delta} CH_3^{\\bullet} + CH_3^{\\bullet} \\quad \\text{(Methyl free radicals)}}$$
* **Favorable Conditions:** Non-polar covalent bonds, vapor/gas phase, initiated by ultraviolet light ($h\\nu$), high temperatures, or organic peroxides ($\\mathrm{R-O-O-R}$).
* **Products — Free Radicals:** Highly reactive, neutral chemical species bearing an unpaired (odd) electron:
  * **Geometry:** The carbon atom in an alkyl free radical ($\\mathrm{CH_3^{\\bullet}}$) is **$\\mathrm{sp^2}$ hybridized**, with planar triangular geometry ($120^{\\circ}$ bond angles) and the odd unpaired electron residing in an unhybridized perpendicular $2p$-orbital.

#### 2. Heterolytic Fission (Unsymmetrical Cleavage):
* **Principle:** The covalent bond breaks unsymmetrically such that **one atom carries away both electrons** of the shared pair, leaving the other atom with an empty valence orbital.
* **Notation:** Represented by a **double-barbed curved arrow** ($\\curvearrowright$), denoting the movement of an electron pair.
* **Reaction:**
  * If B is more electronegative than A:
    $$\\mathrm{A-B \\longrightarrow A^+ + :B^-}$$
  * *Example (Formation of Carbocation):*
    $$\\mathrm{CH_3-CH_2-Cl \\xrightarrow{\\text{polar solvent}} CH_3-CH_2^+ \\, (\\text{Ethyl carbocation}) + :Cl^-}$$
* **Favorable Conditions:** Polar covalent bonds, presence of polar protic solvents ($\\mathrm{H_2O, ROH}$), low temperatures.
* **Products — Charged Ions:**
  * **Carbocation (Carbonium Ion):** Carbon atom bears a positive charge and 6 valence electrons (electron-deficient sextet). The carbon is **$\\mathrm{sp^2}$ hybridized** and planar. Stability: $3^{\\circ} > 2^{\\circ} > 1^{\\circ} > \\mathrm{CH_3^+}$.
  * **Carbanion:** Carbon atom carries a negative charge and an unshared lone pair (8 valence electrons). The carbon is **$\\mathrm{sp^3}$ hybridized** with pyramidal geometry. Stability: $\\mathrm{CH_3^-} > 1^{\\circ} > 2^{\\circ} > 3^{\\circ}$.

### 13.6.3 Comparative Master Table: Homolytic vs. Heterolytic Fission

| Parameter | Homolytic Fission | Heterolytic Fission |
| :--- | :--- | :--- |
| **Electron Pair Cleavage** | Symmetrical: one electron to each bonded atom | Unsymmetrical: both electrons go to the more electronegative atom |
| **Resulting Intermediates** | Neutral **Free Radicals** bearing unpaired electron | Charged **Ions** (Carbocations and Carbanions) |
| **Curved Arrow Notation** | Half-headed fishhook arrows ($\\rightharpoonup$) | Full-headed curved arrows ($\\curvearrowright$) |
| **Ideal Medium & Catalyst** | Non-polar solvent, vapor phase, UV light ($h\\nu$), peroxides | Polar solvents ($\\mathrm{H_2O}$), presence of acids/bases |
| **Characteristic Reactions** | Free-radical substitutions and additions | Polar ionic substitutions and eliminations ($S_N1, S_N2, E1$) |

### 13.6.4 Electrophiles, Nucleophiles, and Free Radicals

#### 1. Electrophiles (Electron-Loving, $E^+$):
Chemical species that are **electron-deficient** and seek electron-rich centers in a substrate. They act as **Lewis acids** (electron pair acceptors):
* **Positively Charged Electrophiles:** $\\mathrm{H^+, H_3O^+, NO_2^+, Cl^+, Br^+, I^+, CH_3^+, R_3C^+}$.
* **Neutral Electrophiles (Incomplete octets or polar centers):** $\\mathrm{BF_3, AlCl_3, FeCl_3, SO_3, ZnCl_2}$, and carbonyl carbons ($\\mathrm{>C^{\\delta+}=O^{\\delta-}}$).

#### 2. Nucleophiles (Nucleus-Loving, $Nu^-$):
Chemical species that are **electron-rich** and donate an electron pair to an electron-deficient carbon center. They act as **Lewis bases** (electron pair donors):
* **Negatively Charged Nucleophiles:** $\\mathrm{OH^-, Cl^-, Br^-, I^-, CN^-, RO^-, NH_2^-, CH_3COO^-, H^-}$.
* **Neutral Nucleophiles (Possessing unshared lone pairs):** $\\mathrm{\\ddot{N}H_3, H_2\\ddot{O}:, R-\\ddot{N}H_2, R-\\ddot{O}-H, R-\\ddot{O}-R'}$.`
  },
  {
    id: 'electronic-effects-inductive-resonance',
    number: '13.7',
    title: 'Electronic Displacements: Inductive Effect (+I / -I) & Resonance Effect (+R / -R)',
    learningOutcomes: [
      'Define inductive effect as permanent sigma-bond polarization caused by electronegativity differences',
      'Distinguish +I (electron-releasing) and -I (electron-withdrawing) groups with their order of strength',
      'Explain the attenuation of inductive effect with increasing distance along the carbon chain',
      'Define resonance (mesomerism), resonance hybrid, and conditions for resonance stability',
      'Distinguish +R (ortho/para-activating) and -R (meta-directing) effects with benzene and nitrobenzene mechanisms',
      'Compare inductive vs. resonance effects in origin, transmitted bonds, and magnitude'
    ],
    content: `### 13.7.1 Inductive Effect (I-Effect)

The **inductive effect** is the permanent polarization of a $\\sigma$-covalent bond arising from the difference in electronegativity between two bonded atoms, which is progressively transmitted along an adjacent carbon chain through $\\sigma$-bonds:

$$\\mathrm{C_3^{\\delta\\delta\\delta+} \\longrightarrow C_2^{\\delta\\delta+} \\longrightarrow C_1^{\\delta+} \\longrightarrow Cl^{\\delta-}}$$

#### Fundamental Characteristics of Inductive Effect:
1. Operates exclusively through **$\\sigma$-bonds**; $\\pi$-electrons are not involved.
2. It is a **permanent displacement** of shared electrons, not an instantaneous polarization.
3. **Distance Dependent (Attenuation):** The magnitude of charge displacement decreases sharply as distance from the polar substituent increases and becomes virtually negligible beyond the third carbon atom ($C3$).
4. Hydrogen atom is taken as the arbitrary zero reference ($\\mathrm{I = 0}$).

#### 1. Negative Inductive Effect (-I Effect):
Atoms or functional groups that are more electronegative than hydrogen withdraw $\\sigma$-electron density towards themselves:
* **Relative Order of -I Groups:**
  $$\\mathbf{-NO_2 > -CN > -COOH > -F > -Cl > -Br > -I > -OH > -OCH_3 > -C_6H_5 > -H}$$
* **Chemical Consequence (Acid Strength):** Electron-withdrawing groups stabilize conjugate bases by dispersing negative charge. Thus, **chloroacetic acid ($\\\\mathrm{Cl-CH_2-COOH}$)** is a far stronger acid than acetic acid ($\\\\mathrm{CH_3-COOH}$) because the $-I$ effect of chlorine stabilizes the carboxylate anion:
  $$\\mathrm{Cl \\leftarrow CH_2-COO^- \\quad \\text{(Stabilized by charge dispersal)}}$$

#### 2. Positive Inductive Effect (+I Effect):
Atoms or groups that release or donate $\\sigma$-electron density towards the carbon atom more strongly than hydrogen:
* **Alkyl Groups Order of +I Strength:**
  $$\\mathbf{-(CH_3)_3C \\, (tert\\text{-}butyl) > -CH(CH_3)_2 \\, (isopropyl) > -CH_2CH_3 \\, (ethyl) > -CH_3 \\, (methyl) > -H}$$
* Greater alkyl branching concentrates more electron density on the attached carbon center.

### 13.7.2 Resonance Effect (Mesomeric Effect, R-Effect)

The **resonance effect (mesomeric effect)** is the permanent electronic displacement resulting from the interaction and delocalization of $\\pi$-electrons between two conjugated $\\pi$-bonds, or between a $\\pi$-bond and an unshared lone pair of electrons on an adjacent atom:

* When a single Lewis structure fails to explain all physical and chemical properties of a molecule, two or more canonical contributing structures are written. The actual molecule is a **resonance hybrid** of these structures:
* In benzene ($\\mathrm{C_6H_6}$), the two Kekulé structures with alternating single and double bonds are canonical contributors, while the real molecule is a symmetric planar ring with uniform carbon-carbon bond lengths of **$139\\text{ pm}$** (intermediate between single $154\\text{ pm}$ and double $134\\text{ pm}$).

#### 1. Positive Resonance Effect (+R / +M Effect):
Groups that donate an unshared lone pair of electrons into an adjacent conjugated $\\pi$-system or aromatic ring by delocalization:
* **Typical +R Groups:** $-\\mathrm{OH}, -\\mathrm{OR}, -\\mathrm{NH_2}, -\\mathrm{NHR}, -\\mathrm{SH}, -\\mathrm{Cl}, -\\mathrm{Br}, -\\mathrm{I}$.
* **Mechanism in Phenol / Aniline:** The lone pair on oxygen or nitrogen delocalizes into the benzene ring, creating excess electron density specifically at the **ortho- and para-positions**:
  $$\\mathrm{:\\ddot{O}H \\curvearrowright Ring \\implies \\text{ortho } (\\delta-) \\text{ and para } (\\delta-) \\text{ activated}}$$
* Consequently, +R groups act as **ortho/para-directors** and strongly activate the benzene ring toward electrophilic aromatic substitution ($S_E$).

#### 2. Negative Resonance Effect (-R / -M Effect):
Groups that withdraw $\\pi$-electron density away from an adjacent conjugated carbon atom or aromatic ring toward themselves:
* **Typical -R Groups:** $-\\mathrm{NO_2}, -\\mathrm{CHO}, >\\mathrm{C=O}, -\\mathrm{COOH}, -\\mathrm{COOR}, -\\mathrm{CN}$.
* **Mechanism in Nitrobenzene:** The strongly electronegative nitrogen and oxygen atoms draw $\\pi$-electrons out of the ring, creating partial positive charges ($\\delta+$) at the **ortho- and para-positions**.
* Consequently, the meta-position retains relatively higher electron density by comparison. Thus, -R groups act as **meta-directors** and strongly **deactivate** the aromatic ring toward electrophilic attack.

### 13.7.3 Master Comparison: Inductive vs. Resonance Effect

| Comparison Parameter | Inductive Effect (I) | Resonance Effect (R / M) |
| :--- | :--- | :--- |
| **Bonds Involved** | Exclusively transmitted through **$\\sigma$-bonds** | Transmitted through **$\\pi$-bonds** and conjugated p-orbitals |
| **Electron Displacement** | Partial shifting of $\\sigma$-electron cloud (atoms retain octets) | Complete delocalization of $\\pi$-electrons or unshared lone pairs |
| **Distance Attenuation** | Strongly distance-dependent; negligible beyond carbon 3 | Transmitted without diminishing along the entire conjugated system |
| **Magnitude of Effect** | Relatively weak electronic displacement | Enormously powerful; generally overrides the inductive effect |`
  }
];

// =========================================================================
// MODULE 2: SOLVED EXAMPLES & SYSTEMATIC DERIVATIONS
// =========================================================================

export const CHEMISTRY_UNIT13_WORKED: ChemistryUnit13WorkedExample[] = [
  {
    id: 'u13-ex-1',
    number: 1,
    title: 'Systematic IUPAC Derivation of a Poly-Substituted Alkane',
    problem: 'Determine the systematic IUPAC name for the following branched hydrocarbon: CH3-CH(CH3)-CH2-C(CH3)2-CH2-CH3.',
    givenData: [
      'Molecular structure: CH3-CH(CH3)-CH2-C(CH3)2-CH2-CH3',
      'Contains only carbon and hydrogen with all single bonds'
    ],
    formula: 'IUPAC Name = Locant-Prefix(es) + Word Root + Primary Suffix',
    steps: [
      'Step 1 (Parent Chain): Find the longest continuous chain of carbon atoms. The horizontal chain contains 6 carbons (Word root = hex).',
      'Step 2 (Primary Suffix): All carbon-carbon bonds are single bonds, so the primary suffix is -ane (Hexane).',
      'Step 3 (Numbering Direction & Locants):',
      'Numbering from Left to Right: Substituents are at carbons 2, 4, 4 (Sum = 2 + 4 + 4 = 10).',
      'Numbering from Right to Left: Substituents are at carbons 3, 3, 5 (Sum = 3 + 3 + 5 = 11).',
      'By the lowest locant rule (first point of difference: 2 vs. 3), Left to Right is the correct numbering.',
      'Step 4 (Assemble Substituents): Three methyl groups (-CH3) at positions 2, 4, 4 -> 2,4,4-trimethyl.',
      'Step 5 (Final Synthesis): Combine prefix and parent name -> 2,4,4-trimethylhexane.'
    ],
    result: '2,4,4-Trimethylhexane',
    note: 'Always compare the locant set at the first point of difference (2 vs 3) rather than relying solely on the sum.'
  },
  {
    id: 'u13-ex-2',
    number: 2,
    title: 'IUPAC Nomenclature of an En-yne Unsaturated Hydrocarbon',
    problem: 'Write the IUPAC name for HC≡C-CH2-CH=CH-CH3, explaining numbering priority between double and triple bonds.',
    givenData: [
      'Structure: HC≡C-CH2-CH=CH-CH3',
      'Chain length: 6 carbon atoms',
      'Contains both one double bond and one triple bond'
    ],
    formula: 'Name = Word Root + -en-locant + -yne-locant (Alphabetical order of suffixes: \'en\' precedes \'yn\')',
    steps: [
      'Step 1 (Parent Chain): 6 carbon atoms containing both multiple bonds -> Word root = hex.',
      'Step 2 (Numbering Priority):',
      'Numbering from Left: Triple bond at C1, double bond at C4 -> Locant set: (1, 4).',
      'Numbering from Right: Double bond at C2, triple bond at C5 -> Locant set: (2, 5).',
      'By the lowest locant rule, the first point of difference gives priority to the Left-to-Right direction (1 < 2).',
      'Step 3 (Suffix Assembly):',
      'Double bond is at carbon 4 -> -4-en',
      'Triple bond is at carbon 1 -> -1-yne',
      'Step 4 (Elision Rule): Drop the terminal \'e\' of \'-ene\' before \'-yne\' -> hex-4-en-1-yne.'
    ],
    result: 'Hex-4-en-1-yne',
    note: 'When double and triple bonds are at equivalent distances from opposite ends, the double bond gets lower numbering priority. However, here locant 1 beats locant 2.'
  },
  {
    id: 'u13-ex-3',
    number: 3,
    title: 'Deduction of Hetero-Elements from Lassaigne\'s Test Observations',
    problem: 'An unlabelled organic compound was subjected to Lassaigne\'s test. The sodium fusion filtrate gave: (i) A blood-red coloration on adding FeCl3 and dil. HCl; (ii) A white precipitate on adding AgNO3 after boiling with dil. HNO3, which dissolved readily in excess NH4OH. Identify all hetero-elements present with balanced chemical equations.',
    givenData: [
      'Observation (i): Blood-red color with FeCl3 and HCl',
      'Observation (ii): Curdy white precipitate with AgNO3 soluble in NH4OH'
    ],
    formula: 'Na + C + N + S -> NaSCN; 3NaSCN + FeCl3 -> Fe(SCN)3 (blood-red); NaCl + AgNO3 -> AgCl (white)',
    steps: [
      'Step 1 (Analysis of Observation i):',
      'The formation of a blood-red coloration upon adding FeCl3 indicates the formation of ferric thiocyanate [Fe(SCN)3].',
      'Thiocyanate ions (SCN-) can only form during sodium fusion when BOTH Nitrogen (N) and Sulphur (S) are present simultaneously:',
      'Na + C + N + S -> NaSCN',
      '3NaSCN + FeCl3 -> Fe(SCN)3 (blood-red) + 3NaCl',
      'Step 2 (Analysis of Observation ii):',
      'The formation of a curdy white precipitate with AgNO3 that is completely soluble in NH4OH confirms Chlorine (Cl) as silver chloride (AgCl):',
      'NaCl + AgNO3 -> AgCl (white ppt) + NaNO3',
      'AgCl + 2NH4OH -> [Ag(NH3)2]Cl (colorless, soluble) + 2H2O',
      'Step 3 (Deduction): The organic compound contains Nitrogen (N), Sulphur (S), and Chlorine (Cl).'
    ],
    result: 'Hetero-elements present: Nitrogen (N), Sulphur (S), and Chlorine (Cl).',
    note: 'Boiling with dilute HNO3 was essential to decompose excess NaSCN, ensuring that thiocyanate did not interfere with the AgCl precipitation test.'
  },
  {
    id: 'u13-ex-4',
    number: 4,
    title: 'Determination of All Structural Isomers for Pentane (C5H12)',
    problem: 'Derive all possible structural chain isomers for the molecular formula C5H12. Draw their condensed structural formulae and state their systematic IUPAC names.',
    givenData: [
      'Molecular Formula: C5H12',
      'Belongs to alkane general formula CnH2n+2 (where n = 5)'
    ],
    formula: 'Number of constitutional isomers for alkanes CnH2n+2 with n=5 is 2^(n-4) + 1 = 2^1 + 1 = 3',
    steps: [
      'Step 1: Calculate total theoretical isomers using the alkane isomer formula: 2^(5-4) + 1 = 2^1 + 1 = 3 isomers.',
      'Step 2: Construct the unbranched 5-carbon parent chain:',
      'CH3-CH2-CH2-CH2-CH3 -> IUPAC Name: Pentane (n-Pentane)',
      'Step 3: Construct a 4-carbon parent chain with one methyl branch:',
      'Attach -CH3 at C2: CH3-CH(CH3)-CH2-CH3 -> IUPAC Name: 2-Methylbutane (Isopentane)',
      '(Note: Attaching -CH3 at C3 yields the identical molecule numbered from the opposite end).',
      'Step 4: Construct a 3-carbon parent chain with two methyl branches:',
      'Attach two -CH3 groups at C2: C(CH3)4 -> IUPAC Name: 2,2-Dimethylpropane (Neopentane)'
    ],
    result: 'Exactly 3 structural isomers: (1) Pentane, (2) 2-Methylbutane, and (3) 2,2-Dimethylpropane.',
    note: 'Boiling points decrease with branching: Pentane (36°C) > 2-Methylbutane (28°C) > 2,2-Dimethylpropane (9.5°C) due to decreasing molecular surface area and weaker van der Waals dispersion forces.'
  },
  {
    id: 'u13-ex-5',
    number: 5,
    title: 'Structural Verification of Geometrical Isomerism in Alkenes',
    problem: 'Examine whether the following three compounds exhibit geometrical (cis-trans) isomerism: (i) Propene, (ii) But-2-ene, (iii) 2-Methylbut-2-ene. Provide complete structural justification.',
    givenData: [
      '(i) Propene: CH2=CH-CH3',
      '(ii) But-2-ene: CH3-CH=CH-CH3',
      '(iii) 2-Methylbut-2-ene: (CH3)2C=CH-CH3'
    ],
    formula: 'Condition: abC=Cab or abC=Ccd (Both substituents on each double-bonded carbon must be different)',
    steps: [
      'Step 1 (Test Compound i - Propene):',
      'Structure: H2C=CH-CH3. Carbon 1 holds two identical hydrogen atoms (-H and -H).',
      'Because C1 has two identical groups, swapping their positions yields an identical spatial arrangement.',
      'Conclusion for Propene: DOES NOT exhibit geometrical isomerism.',
      'Step 2 (Test Compound ii - But-2-ene):',
      'Structure: CH3-CH=CH-CH3. C2 holds -H and -CH3 (different). C3 holds -H and -CH3 (different).',
      'Because both double-bonded carbons hold two different groups, it forms distinct spatial isomers:',
      'cis-But-2-ene (both -CH3 groups on same side) and trans-But-2-ene (the -CH3 groups on opposite sides).',
      'Conclusion for But-2-ene: EXHIBITS geometrical isomerism.',
      'Step 3 (Test Compound iii - 2-Methylbut-2-ene):',
      'Structure: (CH3)2C=CH-CH3. C2 holds two identical methyl groups (-CH3 and -CH3).',
      'Because C2 has identical substituents, geometrical isomerism is impossible.',
      'Conclusion for 2-Methylbut-2-ene: DOES NOT exhibit geometrical isomerism.'
    ],
    result: 'Only But-2-ene exhibits geometrical isomerism. Propene and 2-Methylbut-2-ene do not.',
    note: 'Always check each double-bonded carbon atom independently. If either carbon possesses two identical attached atoms or groups, cis-trans isomerism cannot exist.'
  },
  {
    id: 'u13-ex-6',
    number: 6,
    title: 'Inductive Effect and Acid Strength Comparison',
    problem: 'Arrange the following carboxylic acids in order of increasing acid strength and explain the ordering using inductive effects: CH3COOH, ClCH2COOH, Cl2CHCOOH, and Cl3CCOOH.',
    givenData: [
      'Compounds: Ethanoic acid (CH3COOH), Monochloroacetic acid (ClCH2COOH), Dichloroacetic acid (Cl2CHCOOH), Trichloroacetic acid (Cl3CCOOH)',
      'Substituent: Chlorine (-I electron-withdrawing group)'
    ],
    formula: 'Acid Strength increases with stabilization of carboxylate conjugate base: R-COO- + H+',
    steps: [
      'Step 1: Acid strength is governed by the ease of proton donation and the thermodynamic stability of the resulting carboxylate anion (R-COO-).',
      'Step 2: Chlorine is highly electronegative and exerts a powerful negative inductive (-I) effect, drawing electron density away from the carboxyl group through sigma bonds.',
      'Step 3: This electron withdrawal disperses the negative charge over the carboxylate oxygen atoms, stabilizing the conjugate base.',
      'Step 4: As the number of chlorine atoms increases from 0 to 3, the cumulative -I effect multiplies:',
      'CH3COOH (0 Cl, +I methyl destabilizes anion) -> pKa = 4.76',
      'ClCH2COOH (1 Cl, single -I withdrawal) -> pKa = 2.86',
      'Cl2CHCOOH (2 Cl, double -I withdrawal) -> pKa = 1.29',
      'Cl3CCOOH (3 Cl, extreme -I withdrawal) -> pKa = 0.65'
    ],
    result: 'CH3COOH < ClCH2COOH < Cl2CHCOOH < Cl3CCOOH (Trichloroacetic acid is the strongest acid).',
    note: 'The greater the number of electron-withdrawing groups attached to the alpha-carbon, the greater the charge dispersal and the higher the acid strength.'
  }
];

// =========================================================================
// MODULE 3: EXERCISES & PRACTICE (ALL 15 MCQS, 15 SHORT, 7 LONG, 2 PROJECTS)
// =========================================================================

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

export const CHEMISTRY_UNIT13_SHORT: ChemistryUnit13Question[] = [
  {
    sourceId: 'Textbook Page 606, Q1',
    important: true,
    question: 'Explain the following terms used in IUPAC nomenclature:',
    subparts: [
      {
        label: 'a',
        prompt: 'Prefix',
        answer: 'A prefix is a word or syllable placed before the word root to indicate the presence, identity, and locant position of substituent groups (e.g., chloro-, bromo-) or side alkyl chains (e.g., methyl-, ethyl-) attached to the parent carbon chain.'
      },
      {
        label: 'b',
        prompt: 'Word root',
        answer: 'The word root denotes the basic unit of the name that indicates the total number of carbon atoms in the continuous parent chain (e.g., Meth- for C1, Eth- for C2, Prop- for C3, But- for C4, Pent- for C5, Hex- for C6).'
      },
      {
        label: 'c',
        prompt: 'Primary suffix',
        answer: 'A suffix attached immediately to the word root to denote the degree of saturation or unsaturation of the carbon framework: \'-ane\' for single bonds, \'-ene\' for double bonds, and \'-yne\' for triple bonds.'
      },
      {
        label: 'd',
        prompt: 'Secondary suffix',
        answer: 'A suffix added after the primary suffix to designate the principal functional group characterizing the chemical family (e.g., \'-ol\' for alcohols, \'-al\' for aldehydes, \'-one\' for ketones, \'-oic acid\' for carboxylic acids).'
      },
      {
        label: 'e',
        prompt: 'Substituent',
        answer: 'An atom or group of atoms (such as an alkyl radical or halogen) that replaces one or more hydrogen atoms on the parent carbon chain and is not included as part of the principal carbon framework.'
      }
    ]
  },
  {
    sourceId: 'Textbook Page 606, Q2',
    question: 'Write an example and structure for each of the following functional groups:',
    subparts: [
      {
        label: 'a',
        prompt: '–NHCO– (Secondary amide / peptide linkage)',
        answer: 'Example: N-Methylacetamide (CH3-CONH-CH3). Structure: Methyl group bonded to carbonyl carbon, which is linked to an -NH-CH3 group.'
      },
      {
        label: 'b',
        prompt: '–COOH (Carboxylic acid)',
        answer: 'Example: Ethanoic acid (Acetic acid, CH3COOH). Structure: Carbonyl group directly bonded to a hydroxyl group: CH3-C(=O)-OH.'
      },
      {
        label: 'c',
        prompt: '–CHO (Aldehyde)',
        answer: 'Example: Ethanal (Acetaldehyde, CH3CHO). Structure: Carbonyl carbon bonded to hydrogen: CH3-C(=O)-H.'
      },
      {
        label: 'd',
        prompt: '–O– (Ether)',
        answer: 'Example: Methoxyethane (Ethyl methyl ether, CH3-O-CH2CH3). Structure: Divalent oxygen atom bridging two alkyl groups.'
      },
      {
        label: 'e',
        prompt: '–COOCO– (Acid anhydride)',
        answer: 'Example: Ethanoic anhydride [(CH3CO)2O]. Structure: Two acyl groups joined through an oxygen bridge: CH3-C(=O)-O-C(=O)-CH3.'
      }
    ]
  },
  {
    sourceId: 'Textbook Page 606, Q3',
    important: true,
    question: 'Write the chemistry of detection of nitrogen present in urea (NH2CONH2) by Lassaigne\'s test with all balanced equations.',
    answer: `**Chemistry of Nitrogen Detection in Urea:**

1. **Sodium Fusion:** Solid urea is fused with metallic sodium. The covalent carbon-nitrogen bond is cleaved, converting nitrogen and carbon into ionic sodium cyanide:
   $$\\mathrm{NH_2CONH_2 + 2Na \\xrightarrow{\\Delta} 2NaCN + 2H_2\\uparrow + CO}$$
2. **Reaction with Ferrous Sulphate:** The sodium extract is boiled with freshly prepared $\\mathrm{FeSO_4}$ in alkaline medium:
   $$\\mathrm{FeSO_4 + 2NaOH \\longrightarrow Fe(OH)_2\\downarrow + Na_2SO_4}$$
   $$\\mathrm{Fe(OH)_2 + 6NaCN \\longrightarrow Na_4[Fe(CN)_6] \\text{ (Sodium ferrocyanide)} + 2NaOH}$$
3. **Prussian Blue Formation:** Upon adding $\\mathrm{FeCl_3}$ and acidifying with concentrated $\\mathrm{HCl}$, an intense Prussian blue precipitate of ferric ferrocyanide forms:
   $$\\mathrm{3Na_4[Fe(CN)_6] + 4FeCl_3 \\longrightarrow Fe_4[Fe(CN)_6]_3\\downarrow \\text{ (Prussian blue)} + 12NaCl}$$
4. **Role of HCl:** Excess concentrated $\\mathrm{HCl}$ dissolves unreacted $\\mathrm{Fe(OH)_2}$ and $\\mathrm{Fe(OH)_3}$, preventing muddy green-yellow precipitate interference.`
  },
  {
    sourceId: 'Textbook Page 606, Q4',
    question: 'Answer the comparative questions below:',
    subparts: [
      {
        label: 'a',
        prompt: 'Differences between nucleophile and electrophile',
        answer: `| Parameter | Nucleophile (Nu⁻) | Electrophile (E⁺) |
| :--- | :--- | :--- |
| **Meaning** | Nucleus-loving (seeks positive centers) | Electron-loving (seeks negative centers) |
| **Electronic Nature** | Electron-rich; contains unshared lone pairs or negative charge | Electron-deficient; contains vacant orbitals or positive charge |
| **Lewis Behavior** | Acts as a **Lewis Base** (electron pair donor) | Acts as a **Lewis Acid** (electron pair acceptor) |
| **Examples** | OH⁻, CN⁻, NH₃, H₂O, RO⁻ | NO₂⁺, Cl⁺, CH₃⁺, BF₃, AlCl₃ |`
      },
      {
        label: 'b',
        prompt: 'Differences between chain isomers and position isomers',
        answer: `| Parameter | Chain Isomers | Position Isomers |
| :--- | :--- | :--- |
| **Carbon Skeleton** | Different skeletal arrangements (straight vs branched chains) | Identical carbon skeleton framework |
| **Functional Group Position**| Functional group attached to different carbon chains | Same chain, but functional group/substituent is attached to different position locants |
| **Example** | Butane (CH₃CH₂CH₂CH₃) vs 2-Methylpropane [CH(CH₃)₃] | 1-Chlorobutane (C₄H₉Cl at C1) vs 2-Chlorobutane (C₄H₉Cl at C2) |`
      }
    ]
  },
  {
    sourceId: 'Textbook Page 606, Q5',
    important: true,
    question: 'Explain the process and importance of preparation of sodium extract solution. Write the complete reaction for the detection of nitrogen as a foreign element.',
    answer: `**Process & Importance of Sodium Extract (Lassaigne's Filtrate):**
* **Importance:** Elements such as Nitrogen, Sulphur, and Halogens are bound by non-ionizable **covalent bonds** in organic molecules. They cannot react with standard inorganic precipitation reagents. Fusing the compound with highly electropositive metallic sodium breaks these covalent bonds and converts hetero-elements into water-soluble, ionizable inorganic salts ($\\mathrm{NaCN, Na_2S, NaX}$).
* **Preparation Procedure:** A small dried sodium pellet is melted in a fusion tube until a silvery spherical bead forms. A pinch of organic compound is added, heated gently, then heated to red-hot. The tube is plunged into $10\\text{ mL}$ distilled water in a mortar, pulverized, boiled, and filtered.

**Complete Reactions for Nitrogen Detection:**
1. Fusion: $\\mathrm{Na + C + N \\xrightarrow{\\Delta} NaCN}$
2. Conversion to Ferrocyanide:
   $$\\mathrm{FeSO_4 + 2NaOH \\longrightarrow Fe(OH)_2\\downarrow + Na_2SO_4}$$
   $$\\mathrm{Fe(OH)_2 + 2NaCN \\longrightarrow Fe(CN)_2 + 2NaOH}$$
   $$\\mathrm{Fe(CN)_2 + 4NaCN \\longrightarrow Na_4[Fe(CN)_6]}$$
3. Complexation:
   $$\\mathrm{3Na_4[Fe(CN)_6] + 4FeCl_3 \\longrightarrow Fe_4[Fe(CN)_6]_3\\downarrow \\text{ (Prussian blue)} + 12NaCl}$$`
  },
  {
    sourceId: 'Textbook Page 606, Q6',
    question: 'Explain the process and reactions for the detection of foreign elements present in thiourea (H2N-CS-NH2).',
    answer: `**Foreign Element Detection in Thiourea:**
Thiourea contains both **Nitrogen (N)** and **Sulphur (S)** as hetero-elements:

1. **Sodium Fusion Reaction:** When fused with sodium, both elements combine with carbon to form sodium thiocyanate:
   $$\\mathrm{NH_2-CS-NH_2 + 2Na \\xrightarrow{\\Delta} 2NaSCN + 2H_2\\uparrow}$$
   *(If excess sodium is used, it decomposes into separate cyanide and sulphide: $\\mathrm{NaSCN + 2Na \\longrightarrow NaCN + Na_2S}$).*

2. **Test with Ferric Chloride:** A portion of the sodium extract is acidified with dilute $\\mathrm{HCl}$ and treated with $\\mathrm{FeCl_3}$:
   $$\\mathrm{FeCl_3 + 3NaSCN \\longrightarrow Fe(SCN)_3 \\text{ (blood-red coloration)} + 3NaCl}$$
   The development of an intense **blood-red coloration** confirms the simultaneous presence of both Nitrogen and Sulphur.

3. **Confirmatory Test for Sulphur (Lead Acetate):**
   $$\\mathrm{Na_2S + (CH_3COO)_2Pb \\longrightarrow PbS\\downarrow \\text{ (black ppt)} + 2CH_3COONa}$$`
  },
  {
    sourceId: 'Textbook Page 606, Q7',
    question: 'How many isomers are possible from the molecular formula C5H12? Write their structural formulae and IUPAC names.',
    answer: `For the molecular formula $\\mathrm{C_5H_{12}}$, exactly **three structural chain isomers** exist:

1. **Pentane (n-Pentane):**
   $$\\mathrm{CH_3-CH_2-CH_2-CH_2-CH_3}$$
   *Continuous unbranched 5-carbon straight chain (b.p. $36^{\\circ}\\mathrm{C}$).*

2. **2-Methylbutane (Isopentane):**
   $$\\mathrm{CH_3-\\overset{\\overset{\\text{CH}_3}{\\mid}}{\\text{C}}H-CH_2-CH_3}$$
   *4-carbon parent chain with a single methyl branch at C2 (b.p. $28^{\\circ}\\mathrm{C}$).*

3. **2,2-Dimethylpropane (Neopentane):**
   $$\\mathrm{CH_3-\\underset{\\underset{\\text{CH}_3}{\\mid}}{\\overset{\\overset{\\text{CH}_3}{\\mid}}{\\text{C}}}-CH_3}$$
   *3-carbon parent chain with two methyl branches at C2 (b.p. $9.5^{\\circ}\\mathrm{C}$).*`
  },
  {
    sourceId: 'Textbook Page 606, Q8',
    question: 'Explain about structural isomerism with an example of each type.',
    answer: `**Structural Isomerism** occurs when compounds have the same molecular formula but different bonding connectivity:

1. **Chain Isomerism:** Difference in carbon skeletal branching.
   * *Example:* Butane ($\\mathrm{CH_3CH_2CH_2CH_3}$) and 2-Methylpropane [$\\mathrm{CH(CH_3)_3}$].
2. **Position Isomerism:** Same functional group at different positions on the same carbon skeleton.
   * *Example:* Propan-1-ol ($\\mathrm{CH_3CH_2CH_2OH}$) and Propan-2-ol [$\\mathrm{CH_3CH(OH)CH_3}$].
3. **Functional Isomerism:** Different functional group families.
   * *Example:* Ethanol ($\\mathrm{C_2H_5OH}$) and Dimethyl ether ($\\mathrm{CH_3OCH_3}$).
4. **Metamerism:** Unequal distribution of alkyl groups on either side of a polyvalent functional group.
   * *Example:* Diethyl ether ($\\mathrm{C_2H_5-O-C_2H_5}$) and Methyl propyl ether ($\\mathrm{CH_3-O-C_3H_7}$).
5. **Tautomerism:** Dynamic equilibrium mediated by proton transfer.
   * *Example:* Propanone ($\\mathrm{CH_3COCH_3}$, keto) and Prop-1-en-2-ol [$\\mathrm{CH_3C(OH)=CH_2}$, enol].`
  },
  {
    sourceId: 'Textbook Page 606, Q9',
    important: true,
    question: 'What are optical isomers? Why is a chiral carbon necessary to show optical activity? Explain with an example.',
    answer: `**Optical Isomers & Chirality:**
* **Optical Isomers:** Stereoisomers that possess identical molecular formulas and constitution but rotate the plane of plane-polarized light in equal and opposite directions.
* **Necessity of Chiral Carbon:** A carbon atom bonded to four different atoms or groups ($\\mathrm{-a, -b, -d, -e}$) lacks an internal plane of symmetry. This geometric asymmetry prevents the molecule from being superimposed on its mirror image, giving rise to left- and right-handed enantiomers.
* **Archetype Example — Lactic Acid:**
  $$\\mathrm{CH_3-\\overset{*}{\\text{C}}H(OH)-COOH}$$
  The central carbon is chiral because its four substituents are: $-\\mathrm{H}$, $-\\mathrm{OH}$, $-\\mathrm{CH_3}$, and $-\\mathrm{COOH}$.
  * **(+)-Lactic acid:** Rotates plane-polarized light clockwise (dextrorotatory).
  * **(-)-Lactic acid:** Rotates plane-polarized light counter-clockwise (laevorotatory).`
  },
  {
    sourceId: 'Textbook Page 606, Q10',
    question: 'Explain about the following terms with an example of each:',
    subparts: [
      {
        label: 'a',
        prompt: 'Homolytic fission',
        answer: 'Symmetrical cleavage of a covalent bond where each atom takes one electron, forming free radicals. Example: Cl-Cl -> 2Cl• under ultraviolet light.'
      },
      {
        label: 'b',
        prompt: 'Nucleophiles',
        answer: 'Electron-rich species (Lewis bases) that donate an electron pair to electron-deficient centers. Example: Hydroxide ion (OH⁻) or Ammonia (:NH₃).'
      },
      {
        label: 'c',
        prompt: 'Free radicals',
        answer: 'Neutral chemical species possessing an odd (unpaired) electron, formed by homolytic cleavage. Example: Methyl free radical (•CH₃).'
      },
      {
        label: 'd',
        prompt: 'Inductive effect',
        answer: 'Permanent displacement of sigma electrons along a carbon chain caused by electronegativity differences. Example: Chlorine withdrawing electrons in Cl-CH₂-CH₃.'
      },
      {
        label: 'e',
        prompt: 'Electrophiles',
        answer: 'Electron-deficient species (Lewis acids) that accept an electron pair from electron-rich centers. Example: Nitronium ion (NO₂⁺) or Boron trifluoride (BF₃).'
      }
    ]
  },
  {
    sourceId: 'Textbook Page 606, Q11',
    question: 'What is Lassaigne\'s test? Explain about the detection of chlorine as a foreign element in an organic compound.',
    answer: `**Lassaigne\'s Test for Chlorine:**
* **Principle:** Fusion with sodium metal breaks the covalent carbon-chlorine bond, producing water-soluble ionic sodium chloride:
  $$\\mathrm{R-Cl + Na \\xrightarrow{\\Delta} NaCl + R-R}$$
* **Procedure:**
  1. Take $2\\text{ mL}$ of the sodium extract in a test tube.
  2. Acidify with dilute nitric acid ($\\mathrm{HNO_3}$) and boil for 2 minutes to expel any interfering $\\mathrm{HCN}$ or $\\mathrm{H_2S}$ gases.
  3. Cool the solution and add aqueous silver nitrate ($\\mathrm{AgNO_3}$) solution.
* **Observation:** Formation of a **curdy white precipitate** of silver chloride confirms chlorine:
  $$\\mathrm{NaCl + AgNO_3 \\longrightarrow AgCl\\downarrow \\text{ (curdy white)} + NaNO_3}$$
* **Confirmatory Dissolution:** Add dilute ammonium hydroxide ($\\mathrm{NH_4OH}$); the white precipitate dissolves completely, forming a colorless complex:
  $$\\mathrm{AgCl + 2NH_4OH \\longrightarrow [Ag(NH_3)_2]Cl + 2H_2O}$$`
  },
  {
    sourceId: 'Textbook Page 606, Q12',
    question: 'What are geometrical isomers? Explain about E and Z nomenclature of geometrical isomers.',
    answer: `**Geometrical Isomers & E/Z System:**
* **Geometrical Isomers:** Stereoisomers that owe their existence to restricted rotation about a double bond, resulting in different spatial arrangements of substituents (e.g., cis- and trans-but-2-ene).
* **E and Z Nomenclature:** When an alkene has three or four different substituents (tri- or tetra-substituted), simple *cis/trans* terminology fails. The Cahn-Ingold-Prelog (CIP) priority rules assign priority based on atomic number:
  1. Priority is assigned to the two atoms attached to each double-bonded carbon independently (higher atomic number = higher priority).
  2. **(Z)-Isomer (from German *zusammen* = together):** The two higher-priority groups are on the **same side** of the double bond.
  3. **(E)-Isomer (from German *entgegen* = opposite):** The two higher-priority groups are on **opposite sides** across the double bond.
* **Example:** In 1-bromo-1-chloro-2-fluoroethene, on C1, Br > Cl; on C2, F > H. When Br and F are on the same side, it is the (Z)-isomer; when on opposite sides, it is the (E)-isomer.`
  },
  {
    sourceId: 'Textbook Page 607, Q13',
    question: 'Examine the urea molecule [H2N-C(=O)-NH2]: Write the elements present. Choose the element which is not fundamental to simple hydrocarbons. How do you confirm its presence by Lassaigne\'s test?',
    answer: `**Analysis of Urea:**
1. **Elements Present:** Carbon (C), Hydrogen (H), Oxygen (O), and Nitrogen (N).
2. **Non-Fundamental Hetero-Element:** **Nitrogen (N)** (since fundamental organic hydrocarbons contain only C and H).
3. **Confirmation by Lassaigne\'s Test:**
   * Fusing urea with sodium yields sodium cyanide:
     $$\\mathrm{H_2N-CO-NH_2 + 2Na \\xrightarrow{\\Delta} 2NaCN + 2H_2 + CO}$$
   * The extract is boiled with freshly prepared $\\mathrm{FeSO_4}$ and $\\mathrm{NaOH}$, forming sodium ferrocyanide:
     $$\\mathrm{Fe(OH)_2 + 6NaCN \\longrightarrow Na_4[Fe(CN)_6] + 2NaOH}$$
   * Addition of $\\mathrm{FeCl_3}$ and concentrated $\\mathrm{HCl}$ gives a brilliant **Prussian blue precipitate**:
     $$\\mathrm{3Na_4[Fe(CN)_6] + 4FeCl_3 \\longrightarrow Fe_4[Fe(CN)_6]_3\\downarrow \\text{ (Prussian blue)} + 12NaCl}$$`
  },
  {
    sourceId: 'Textbook Page 607, Q14',
    important: true,
    question: 'Analyze the canonical structures of benzene: Which property does it indicate? State two features of the compound and write two differences between +R and -R effects.',
    subparts: [
      {
        label: 'a',
        prompt: 'Property indicated and two features of the compound',
        answer: 'The figures indicate **Resonance (Mesomerism)** and electron delocalization. Two key features of benzene: (1) All six carbon-carbon bonds are of identical length (139 pm), intermediate between single (154 pm) and double (134 pm) bonds; (2) Exceptional thermodynamic stability due to resonance energy (approx. 150.6 kJ/mol), preferring substitution over addition reactions.'
      },
      {
        label: 'b',
        prompt: 'Two differences between +R and -R effects',
        answer: `| Parameter | +R Effect (Positive Resonance) | -R Effect (Negative Resonance) |
| :--- | :--- | :--- |
| **Electron Flow** | Groups donate unshared lone pairs into the conjugated ring/system | Groups withdraw pi-electron density away from the ring toward themselves |
| **Ring Activation** | Activates benzene ring at **ortho- and para-positions** (ortho/para director) | Deactivates ring at ortho/para positions, directing electrophiles to **meta-position** |
| **Examples** | -OH, -NH₂, -OR, -Cl | -NO₂, -CHO, -COOH, -CN |`
      }
    ]
  },
  {
    sourceId: 'Textbook Page 607, Q15',
    question: 'Why is the IUPAC system superior to the common (trivial) system of naming organic compounds?',
    answer: `The IUPAC system is vastly superior to trivial nomenclature for the following reasons:
1. **Logical & Systematic:** IUPAC nomenclature correlates the structure of an organic compound directly with its name following unambiguous mathematical and hierarchical rules. A student can deduce the exact structural formula solely from the name.
2. **Infinite Capacity:** With over 10 million organic compounds known, memorizing arbitrary trivial names (like formic acid from ants or acetic acid from vinegar) is humanly impossible. The IUPAC system easily names newly synthesized molecules.
3. **Universal Standardization:** It provides a single, uniform global scientific language, eliminating confusion across different languages and geographical regions.`
  }
];

export const CHEMISTRY_UNIT13_LONG: ChemistryUnit13Question[] = [
  {
    sourceId: 'Textbook Page 607, LA 1',
    important: true,
    question: 'Write the systematic IUPAC names for the following eight organic structures:',
    subparts: [
      {
        label: 'a',
        prompt: 'C2H5-CH(OH)-CH3',
        answer: 'Expanding structure: CH3-CH2-CH(OH)-CH3. Longest chain = 4 carbons (butan-). Numbering from right gives the -OH group locant 2. Name: **Butan-2-ol**.'
      },
      {
        label: 'b',
        prompt: 'CH3-CH(CH3)-CH2-CH2-CH3',
        answer: 'Longest chain = 5 carbons (pentane). Methyl group is located at carbon 2. Name: **2-Methylpentane**.'
      },
      {
        label: 'c',
        prompt: 'CH3-C(F)(C2H5)-CH2-C(Cl)(C2H5)-CH3',
        answer: 'Expanding both ethyl groups: CH3-C(F)(CH2CH3)-CH2-C(Cl)(CH2CH3)-CH3. Longest continuous chain contains 7 carbons (heptane). Numbering from right gives locants 3 for Cl and 5 for F. Alphabetical order of prefixes: 3-chloro-5-fluoro-3,5-dimethylheptane. Name: **3-Chloro-5-fluoro-3,5-dimethylheptane**.'
      },
      {
        label: 'd',
        prompt: 'CH3-C(F)(C2H5)-CH2-C(Cl)(C2H5)-CH3 (Structural confirmation)',
        answer: 'Parent chain is heptane (7 carbons). Alphabetical prefix listing: 3-chloro, 5-fluoro, 3,5-dimethyl. Systematic IUPAC Name: **3-Chloro-5-fluoro-3,5-dimethylheptane**.'
      },
      {
        label: 'e',
        prompt: 'Complex branched alkane with isopropyl and methyl groups on octane chain',
        answer: 'Selecting longest continuous 8-carbon parent chain (octane) with lowest locants at branching points. Name: **3,5-Diisopropyl-2,6-dimethyloctane**.'
      },
      {
        label: 'f',
        prompt: 'CH3-C(CH3)2-CH(Cl)-CH3',
        answer: 'Longest chain = 4 carbons (butane). Numbering from right gives chlorine at C2 and two methyl groups at C3 (sum: 2+3+3=8). Alphabetical ordering: 2-chloro-3,3-dimethylbutane. Name: **2-Chloro-3,3-dimethylbutane**.'
      },
      {
        label: 'g',
        prompt: 'CH3-CH(Br)-CO-CH(CH3)-CH3',
        answer: 'Principal functional group is ketone (>C=O). Longest chain = 5 carbons (pentan-3-one). Numbering from left gives bromo at C2 and methyl at C4. Alphabetical ordering: 2-bromo-4-methylpentan-3-one. Name: **2-Bromo-4-methylpentan-3-one**.'
      },
      {
        label: 'h',
        prompt: '(CH3)2CHCOOH',
        answer: 'Structure: CH3-CH(CH3)-COOH. Longest chain containing carboxylic acid = 3 carbons (propanoic acid). Methyl group at C2. Name: **2-Methylpropanoic acid**.'
      }
    ]
  },
  {
    sourceId: 'Textbook Page 608, LA 2',
    important: true,
    question: 'What is Lassaigne\'s test? If you are given three unlabelled organic compounds, one of which contains Sulphur and another Bromine as a foreign element, prepare a complete laboratory work report describing all procedures, observations, equations, and conclusions to identify them.',
    answer: `**Laboratory Report: Qualitative Identification of Foreign Elements**

### 1. Principle:
Covalently bound hetero-elements are reduced to ionic sodium salts by heating with metallic sodium:
$$\\mathrm{2Na + S \\xrightarrow{\\Delta} Na_2S} \\qquad \\mathrm{Na + Br \\xrightarrow{\\Delta} NaBr}$$

### 2. Preparation of Sodium Extracts:
Extract solutions are prepared independently for each unknown sample by fusing $0.1\\text{ g}$ sample with dry sodium metal in an ignition tube, heating red-hot, plunging into $10\\text{ mL}$ distilled water, boiling, and filtering.

### 3. Systematic Testing Scheme:

| Step & Test | Procedure | Observation for Sulphur Sample | Observation for Bromine Sample | Observation for Control Sample |
| :--- | :--- | :--- | :--- | :--- |
| **Test 1: Sodium Nitroprusside** | To $1\\text{ mL}$ extract, add 2 drops fresh $\\mathrm{Na_2[Fe(CN)_5NO]}$. | **Brilliant deep violet / purple coloration** | No color change | No color change |
| **Test 2: Lead Acetate** | To $1\\text{ mL}$ extract, add $\\mathrm{CH_3COOH}$ + lead acetate. | **Dense black precipitate (PbS)** | No precipitate | No precipitate |
| **Test 3: Silver Nitrate** | To $2\\text{ mL}$ extract, add dil. $\\mathrm{HNO_3}$, boil 2 min, cool, add $\\mathrm{AgNO_3}$. | No precipitate (or black $\\mathrm{Ag_2S}$ if not boiled) | **Pale yellow precipitate (AgBr)** | No precipitate |
| **Test 4: Solubility in $\\mathrm{NH_4OH}$** | Add aqueous $\\mathrm{NH_4OH}$ to the precipitate from Test 3. | — | **Sparingly (partially) soluble** | — |

### 4. Balanced Chemical Equations:
* **For Sulphur:**
  $$\\mathrm{Na_2S + Na_2[Fe(CN)_5NO] \\longrightarrow Na_4[Fe(CN)_5NOS] \\text{ (purple)}}$$
  $$\\mathrm{Na_2S + (CH_3COO)_2Pb \\longrightarrow PbS\\downarrow \\text{ (black)} + 2CH_3COONa}$$
* **For Bromine:**
  $$\\mathrm{NaBr + AgNO_3 \\longrightarrow AgBr\\downarrow \\text{ (pale yellow)} + NaNO_3}$$
  $$\\mathrm{AgBr + 2NH_4OH \\longrightarrow [Ag(NH_3)_2]Br \\text{ (partially soluble)} + 2H_2O}$$

### 5. Conclusion:
* Sample giving purple nitroprusside and black $\\mathrm{PbS}$ precipitate contains **Sulphur**.
* Sample yielding pale yellow $\\mathrm{AgBr}$ partially soluble in $\\mathrm{NH_4OH}$ contains **Bromine**.
* Sample giving negative results for both contains neither element.`
  },
  {
    sourceId: 'Textbook Page 608, LA 3',
    question: 'Who coined the term isomer? Explain about the types of isomerism with all subtypes, giving verified structural examples of each.',
    answer: `The term **isomer** was coined in 1830 by Swedish chemist **Jöns Jacob Berzelius**.

Isomerism is divided into two primary divisions:
### A. Structural Isomerism (Constitutional Isomerism):
1. **Chain Isomerism:** Differences in parent carbon skeleton.
   * *Example:* Pentane ($\\mathrm{CH_3(CH_2)_3CH_3}$) and 2-Methylbutane [$\\mathrm{CH_3CH(CH_3)CH_2CH_3}$].
2. **Position Isomerism:** Same functional group at different carbon locants.
   * *Example:* 1-Bromopropane ($\\mathrm{CH_3CH_2CH_2Br}$) and 2-Bromopropane [$\\mathrm{CH_3CH(Br)CH_3}$].
3. **Functional Isomerism:** Different functional groups with identical molecular formula.
   * *Example:* Ethanol ($\\mathrm{C_2H_5OH}$) and Dimethyl ether ($\\mathrm{CH_3OCH_3}$).
4. **Metamerism:** Unequal alkyl chains around a polyvalent heteroatom.
   * *Example:* Diethyl ether ($\\mathrm{C_2H_5-O-C_2H_5}$) and Methyl propyl ether ($\\mathrm{CH_3-O-C_3H_7}$).
5. **Tautomerism:** Dynamic equilibrium involving proton migration.
   * *Example:* Acetone ($\\mathrm{CH_3COCH_3}$) and Prop-1-en-2-ol [$\\mathrm{CH_3C(OH)=CH_2}$].

### B. Stereoisomerism:
1. **Geometrical Isomerism (Cis/Trans):** Caused by restricted rotation around $\\mathrm{C=C}$ double bonds.
   * *Example:* cis-But-2-ene and trans-But-2-ene.
2. **Optical Isomerism:** Non-superimposable mirror images caused by chiral carbon centers.
   * *Example:* (+)-Lactic acid and (-)-Lactic acid.`
  },
  {
    sourceId: 'Textbook Page 608, LA 4',
    important: true,
    question: 'Differentiate between optically active and optically inactive organic compounds. Compare positive inductive (+I) and negative inductive (-I) effects. Explain what makes the products of homolytic and heterolytic bond fission different.',
    subparts: [
      {
        label: 'a',
        prompt: 'Optically active vs. optically inactive compounds',
        answer: `| Feature | Optically Active Compounds | Optically Inactive Compounds |
| :--- | :--- | :--- |
| **Polarized Light** | Rotates the plane of plane-polarized light clockwise (+) or counter-clockwise (-) | Does not rotate the plane of plane-polarized light |
| **Molecular Asymmetry** | Contains at least one **chiral carbon** and lacks an internal plane of symmetry | Contains achiral carbons or possesses an internal symmetry plane (e.g., meso-compounds) |
| **Examples** | Lactic acid, (+)-Glucose | Ethanol, Acetic acid, Meso-tartaric acid |`
      },
      {
        label: 'b',
        prompt: 'Positive (+I) vs. negative (-I) inductive effects',
        answer: `| Parameter | Positive Inductive Effect (+I) | Negative Inductive Effect (-I) |
| :--- | :--- | :--- |
| **Electronic Shift** | Electron-releasing: pushes sigma electrons towards carbon | Electron-withdrawing: pulls sigma electrons away from carbon |
| **Electronegativity** | Groups are less electronegative than hydrogen | Groups are more electronegative than hydrogen |
| **Strength Order** | -(CH₃)₃C > -CH(CH₃)₂ > -CH₂CH₃ > -CH₃ | -NO₂ > -CN > -COOH > -F > -Cl > -Br > -I |`
      },
      {
        label: 'c',
        prompt: 'Comparison of homolytic vs. heterolytic fission products',
        answer: 'In homolytic fission, each atom retains one electron of the shared pair, yielding neutral, highly reactive **free radicals** with an unpaired electron. In heterolytic fission, the more electronegative atom claims both electrons, forming charged **ions** (positively charged carbocation with 6 valence electrons, and negatively charged carbanion with 8 valence electrons).'
      }
    ]
  },
  {
    sourceId: 'Textbook Page 608, LA 5',
    question: 'Draw the resonating structures of benzene. Explain how geometrical isomerism differs from optical isomerism. Is 2-chlorobutane optically active? Explain.',
    subparts: [
      {
        label: 'a',
        prompt: 'Resonating structures of benzene',
        answer: 'Benzene is represented as a resonance hybrid of two Kekulé canonical structures with alternating single and double bonds. The six pi-electrons are delocalized uniformly across all six carbon atoms, giving equal C-C bond lengths of 139 pm and an aromatic ring of high thermodynamic stability.'
      },
      {
        label: 'b',
        prompt: 'Differences between geometrical and optical isomerism',
        answer: 'Geometrical isomerism arises from restricted rotation around a double bond; isomers are diastereomers (not mirror images) with different melting and boiling points. Optical isomerism arises from molecular chirality; isomers are enantiomers (non-superimposable mirror images) with identical physical properties except for the direction of rotating plane-polarized light.'
      },
      {
        label: 'c',
        prompt: 'Optical activity of 2-chlorobutane',
        answer: 'Structure: CH3-C*(H)(Cl)-CH2-CH3. The carbon C2 is a **chiral center** because it is bonded to four entirely different atoms and groups: (1) -H, (2) -Cl, (3) -CH3, and (4) -CH2CH3. Because it lacks an internal plane of symmetry, 2-chlorobutane is **optically active** and exists as (+) and (-) enantiomers.'
      }
    ]
  },
  {
    sourceId: 'Textbook Page 608, LA 6',
    question: 'State the systematic IUPAC rules for naming mono-functional organic compounds with suitable examples.',
    answer: `**IUPAC Rules for Mono-functional Compounds:**

1. **Select the Longest Chain Containing the Functional Group:** The parent chain MUST contain the carbon atom attached to or participating in the functional group, even if a longer hydrocarbon chain exists without it.
2. **Numbering Direction:** Number from the end that gives the carbon carrying the functional group the **lowest possible locant number**, giving it priority over alkyl branches and multiple bonds.
3. **Primary and Secondary Suffix Integration:**
   * Drop the terminal letter \`-e\` of the parent alkane name before a secondary suffix beginning with a vowel (\`-ol\`, \`-al\`, \`-one\`, \`-oic acid\`).
   * Retain the terminal \`-e\` if the suffix begins with a consonant or is preceded by a multiplying prefix (\`-dioic acid\`, \`-diol\`).
4. **Locant Placement:** Indicate the position of the functional group immediately before the suffix (e.g., \`Pentan-2-ol\`).

**Representative Examples:**
* **Alcohol:** $\\mathrm{CH_3CH_2CH(OH)CH_3}$ -> Longest chain = 4 carbons, -OH at C2 -> **Butan-2-ol**.
* **Aldehyde:** $\\mathrm{CH_3CH_2CH_2CHO}$ -> Carbonyl carbon is always C1 -> **Butanal**.
* **Carboxylic Acid:** $\\mathrm{CH_3CH(CH_3)COOH}$ -> Chain = 3 carbons, methyl at C2 -> **2-Methylpropanoic acid**.`
  },
  {
    sourceId: 'Textbook Page 608, LA 7',
    important: true,
    question: 'Write all the step-by-step procedures to perform Lassaigne\'s test for Sulphur, detailing reagents, observations, and balanced equations.',
    answer: `**Complete Procedure for Lassaigne\'s Test of Sulphur:**

### 1. Preparation of Sodium Extract:
Fuse $0.1\\text{ g}$ of the organic substance with a dried pellet of metallic sodium in a glass ignition tube until red-hot. Plunge into $15\\text{ mL}$ distilled water, crush with a pestle, boil for 5 minutes, and filter. Sulphur forms ionic sodium sulphide:
$$\\mathrm{2Na + S \\xrightarrow{\\Delta} Na_2S}$$

### 2. Confirmatory Test A (Sodium Nitroprusside Test):
1. Place $1\\text{ mL}$ of the sodium extract into a clean test tube.
2. Add 2 to 3 drops of freshly prepared aqueous **sodium nitroprusside** solution [$\\mathrm{Na_2[Fe(CN)_5NO]}$].
* **Observation:** Instant development of an intense, brilliant **purple / violet coloration** confirms the presence of Sulphur.
* **Balanced Reaction:**
  $$\\mathrm{Na_2S + Na_2[Fe(CN)_5NO] \\longrightarrow Na_4[Fe(CN)_5NOS] \\quad \\text{(Sodium sulphonitroprusside, purple)}}$$

### 3. Confirmatory Test B (Lead Acetate Test):
1. Place $1\\text{ mL}$ of the sodium extract into a separate test tube.
2. Acidify the solution with dilute **acetic acid** ($\\mathrm{CH_3COOH}$).
3. Add a few drops of **lead acetate** solution [$\\mathrm{(CH_3COO)_2Pb}$].
* **Observation:** Formation of a dense **black precipitate** of lead sulphide confirms Sulphur.
* **Balanced Reaction:**
  $$\\mathrm{Na_2S + (CH_3COO)_2Pb \\xrightarrow{CH_3COOH} PbS\\downarrow \\text{ (black ppt)} + 2CH_3COONa}$$`
  }
];

export const CHEMISTRY_UNIT13_ACTIVITIES: ChemistryUnit13Activity[] = [
  {
    number: 1,
    title: 'Project Work 1: Comprehensive Prefix, Root, and Suffix Tabular Analysis',
    sourceRef: 'Textbook Page 609, Project Work 1',
    question: 'Make a chart of prefix, word root, primary suffix, and secondary suffix for 15 representative organic compounds as prescribed in the official textbook format.',
    answer: `**Comprehensive Structural Analysis of Fifteen Representative Organic Compounds:**

Four-Column Nomenclature Architecture:
* **Prefix:** Substituents or side chains placed before the parent root.
* **Word Root:** Number of carbon atoms in the longest continuous parent chain.
* **Primary Suffix:** Nature of carbon-carbon linkages and saturation (–ane, –ene, –yne).
* **Secondary Suffix:** Principal characteristic functional group attached to the skeleton (–ol, –al, –one, –oic acid, etc.).

| S.N. | Compound Formula | Prefix | Word Root | Primary Suffix | Secondary Suffix | Complete IUPAC Name |
| :---: | :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | Cl–CH₂–CH₂–OH | 2-chloro– | eth | –ane | –1–ol | 2-chloroethan-1-ol |
| 2 | CH₃–CH₂–CHO | — | prop | –ane | –al | Propanal |
| 3 | CH₃–CO–CH₃ | — | prop | –ane | –2–one | Propan-2-one |
| 4 | CH₃–CH₂–COOH | — | prop | –ane | –oic acid | Propanoic acid |
| 5 | CH₂=CH–CH₂–OH | — | prop | –2–en | –1–ol | Prop-2-en-1-ol |
| 6 | CH₃–CH(CH₃)–CH₂–Cl | 1-chloro-2-methyl– | prop | –ane | — | 1-chloro-2-methylpropane |
| 7 | CH₃–CH₂–COO–CH₃ | Methyl– (ester alkyl part) | prop | –ane | –oate | Methyl propanoate |
| 8 | CH₃–CONH₂ | — | eth | –ane | –amide | Ethanamide |
| 9 | CH₃–CH₂–NH₂ | — | eth | –ane | –amine | Ethanamine |
| 10 | CH₃–CH₂–C≡N | — | prop | –ane | –nitrile | Propanenitrile |
| 11 | HOOC–COOH | — | eth | –ane | –dioic acid | Ethanedioic acid |
| 12 | CH₂=CH–CH=CH₂ | — | buta | –1,3–diene | — | Buta-1,3-diene |
| 13 | CH₃–C≡C–CH₃ | — | but | –2–yne | — | But-2-yne |
| 14 | CH₃–O–CH₂–CH₃ | Methoxy– | eth | –ane | — | Methoxyethane |
| 15 | CH₃–CO–Cl | — | eth | –ane | –oyl chloride | Ethanoyl chloride |

**Key Nomenclature Verifications:**
1. **Row 1 (2-chloroethan-1-ol):** Numbering begins at the carbon carrying the principal hydroxyl group (-OH, C1), giving the chlorine substituent locant 2.
2. **Row 2 (Propanal) & Row 4 (Propanoic acid):** In terminal functional groups (-CHO, -COOH), the functional carbon is included in the parent chain as C1; redundant locant '1-' is standardly omitted in acyclic mono-functional systems.
3. **Row 5 (Prop-2-en-1-ol):** Numbering prioritizes the principal functional suffix (-ol) over the double bond (-en-), yielding prop-2-en-1-ol.
4. **Row 7 (Methyl propanoate):** The alcohol-derived alkyl group (methyl) forms the separate first word, followed by the carboxylate-derived chain (propanoate).
5. **Row 11 (Ethanedioic acid):** Because the suffix begins with a consonant ('d'), the terminal 'e' of the primary suffix is retained.
6. **Row 12 (Buta-1,3-diene):** Euphonic 'a' is appended to the root 'but' because the suffix starts with consonant 'd'.`
  },
  {
    number: 2,
    title: 'Project Work 2: Chart Paper Taxonomy of Organic Isomerism',
    sourceRef: 'Textbook Page 609, Project Work 2',
    question: 'Prepare an educational chart mapping all major types of isomerism in organic compounds, providing a clear structural example of each.',
    answer: `**Classroom Wall Chart Outline: Taxonomy of Organic Isomerism**

$$\boxed{\textbf{ORGANIC ISOMERISM}}$$

1. **STRUCTURAL ISOMERISM (Different connectivity of atoms):**
   * **Chain Isomerism:** Pentane ($\mathrm{CH_3(CH_2)_3CH_3}$) vs 2-Methylbutane [$\mathrm{CH_3CH(CH_3)CH_2CH_3}$]
   * **Position Isomerism:** But-1-ene ($\mathrm{CH_2=CHCH_2CH_3}$) vs But-2-ene ($\mathrm{CH_3CH=CHCH_3}$)
   * **Functional Isomerism:** Ethanol ($\mathrm{CH_3CH_2OH}$) vs Dimethyl ether ($\mathrm{CH_3OCH_3}$)
   * **Metamerism:** Diethyl ether ($\mathrm{C_2H_5-O-C_2H_5}$) vs Methyl propyl ether ($\mathrm{CH_3-O-C_3H_7}$)
   * **Tautomerism:** Acetone ($\mathrm{CH_3COCH_3}$) $\rightleftharpoons$ Prop-1-en-2-ol [$\mathrm{CH_3C(OH)=CH_2}$]

2. **STEREOISOMERISM (Same connectivity, different 3D spatial arrangement):**
   * **Geometrical Isomerism (Restricted rotation around C=C):**
     * *cis-1,2-Dichloroethene* (both Cl atoms on same side)
     * *trans-1,2-Dichloroethene* (Cl atoms on opposite sides across double bond)
   * **Optical Isomerism (Chiral carbon with 4 different groups):**
     * *(+)-Lactic acid* (dextrorotatory enantiomer)
     * *(-)-Lactic acid* (laevorotatory enantiomer)`
  }
];

export const CHEMISTRY_UNIT13_IMPORTANT: ChemistryUnit13Question[] = [
  {
    sourceId: 'NEB Board High-Yield Question 1',
    important: true,
    question: 'Explain why monochloroacetic acid (Cl-CH2-COOH) is a stronger acid than acetic acid (CH3-COOH), whereas propanoic acid is weaker than acetic acid. Correlate with inductive effects.',
    answer: `**Explanation based on Inductive Effect:**
1. **Cl-CH2-COOH vs CH3-COOH:** Chlorine is an electronegative halogen that exerts a strong electron-withdrawing negative inductive (-I) effect. When chloroacetic acid ionizes, the chlorine atom pulls electron density away from the carboxylate group through sigma bonds, dispersing the negative charge over the oxygen atoms and stabilizing the $\\mathrm{Cl-CH_2-COO^-}$ conjugate base. In contrast, the methyl group in acetic acid exerts an electron-releasing (+I) effect, concentrating negative charge on the carboxylate group and destabilizing the anion. Therefore, chloroacetic acid ($\\\\mathrm{p}K_a = 2.86$) is approximately 100 times stronger than acetic acid ($\\\\mathrm{p}K_a = 4.76$).
2. **CH3-CH2-COOH vs CH3-COOH:** The ethyl group ($\\mathrm{-C_2H_5}$) exerts a stronger positive inductive (+I) effect than the methyl group ($\\mathrm{-CH_3}$). This greater electron donation destabilizes the propanoate anion further, making propanoic acid ($\\\\mathrm{p}K_a = 4.88$) a slightly weaker acid than acetic acid.`
  },
  {
    sourceId: 'NEB Board High-Yield Question 2',
    important: true,
    question: 'Explain the ortho- and para-directing effect of the -OH group in phenol and the meta-directing effect of the -NO2 group in nitrobenzene using resonance structures.',
    answer: `**Resonance Directing Effects in Benzene Derivatives:**
1. **-OH Group in Phenol (+R Effect):**
   * The oxygen atom has two unshared lone pairs of electrons. One lone pair delocalizes into the aromatic ring through resonance ($+R$ effect).
   * Canonical resonance structures show that negative charges ($\\delta^-$) accumulate specifically at the **ortho- and para-positions** of the ring.
   * Incoming electrophiles ($E^+$) preferentially attack these electron-rich ortho and para centers. Hence, the $-\\mathrm{OH}$ group is **ortho/para-directing and ring-activating**.

2. **-NO2 Group in Nitrobenzene (-R Effect):**
   * The nitro group has an electronegative nitrogen and oxygen double bond. It withdraws $\\pi$-electron density from the ring toward itself through resonance ($-R$ effect).
   * Canonical structures reveal that positive charges ($\\delta^+$) develop at the **ortho- and para-positions**, severely deactivating them toward electrophiles.
   * The **meta-positions** are comparatively less electron-deficient. Consequently, an incoming electrophile attacks the meta-carbon. Hence, the $-\\mathrm{NO_2}$ group is **meta-directing and ring-deactivating**.`
  },
  {
    sourceId: 'NEB Board High-Yield Question 3',
    important: true,
    question: 'State the IUPAC names of the following high-yield examination compounds: (a) CH2=CH-CH(CH3)-CH2-CH3, (b) CH3-CH(OH)-CH2-CHO, (c) CH3-CO-CH2-COOH, (d) CH≡C-CH=CH2.',
    answer: `**Step-by-Step IUPAC Identification:**
* **(a) CH2=CH-CH(CH3)-CH2-CH3:** Longest chain containing double bond = 5 carbons (pent-1-ene). Methyl group at C3. IUPAC Name: **3-Methylpent-1-ene**.
* **(b) CH3-CH(OH)-CH2-CHO:** Principal functional group is aldehyde (-CHO, C1). Hydroxyl group at C3 is subsidiary (prefix \`hydroxy-\`). IUPAC Name: **3-Hydroxybutanal**.
* **(c) CH3-CO-CH2-COOH:** Principal functional group is carboxylic acid (-COOH, C1). Keto group at C3 is named as prefix \`oxo-\` or \`keto-\`. IUPAC Name: **3-Oxobutanoic acid**.
* **(d) CH≡C-CH=CH2:** Contains 4 carbons (but-). Double bond at C1 has numbering priority over triple bond at C3. IUPAC Name: **But-1-en-3-yne**.`
  },
  {
    sourceId: 'NEB Board High-Yield Question 4',
    important: true,
    question: 'Why does homolytic bond fission require high energy or UV light, whereas heterolytic fission occurs readily at room temperature in aqueous solution?',
    answer: `**Energetic Comparison of Bond Fission:**
1. **Homolytic Fission:** Symmetrical cleavage of a non-polar covalent bond requires supplying the full bond dissociation enthalpy (e.g., $436\\text{ kJ/mol}$ for $\\mathrm{H-H}$ or $242\\text{ kJ/mol}$ for $\\mathrm{Cl-Cl}$) without any solvent assistance. High-energy ultraviolet photons ($h\\nu$) or elevated temperatures are required to overcome this energy barrier.
2. **Heterolytic Fission in Polar Solvents:** In polar solvents like water, the generated carbocation and anion are immediately surrounded by solvent dipoles (**solvation / hydration**). The enormous enthalpy of solvation released (which can reach $-300$ to $-400\\text{ kJ/mol}$) strongly compensates for the bond cleavage energy, allowing heterolytic dissociation to proceed smoothly at room temperature.`
  },
  {
    sourceId: 'NEB Board High-Yield Question 5',
    important: true,
    question: 'Differentiate between enantiomers and diastereomers with suitable stereochemical examples.',
    answer: `| Parameter | Enantiomers | Diastereomers |
| :--- | :--- | :--- |
| **Mirror Image Relationship** | Non-superimposable **mirror images** of each other | Stereoisomers that are **NOT mirror images** of each other |
| **Optical Activity** | Optically active; rotate plane-polarized light in equal and opposite directions | May be optically active or inactive (e.g., geometrical cis/trans isomers) |
| **Physical Properties** | Identical melting point, boiling point, density, refractive index | Distinct melting points, boiling points, solubilities, and dipole moments |
| **Separation** | Cannot be separated by fractional distillation; requires chiral resolution | Easily separated by conventional fractional distillation or crystallization |
| **Examples** | (+)-Lactic acid and (-)-Lactic acid | cis-But-2-ene and trans-But-2-ene |`
  },
  {
    sourceId: 'NEB Board High-Yield Question 6',
    important: true,
    question: 'What is a racemic mixture? Why is a racemic mixture optically inactive even though its constituent molecules possess chiral carbons?',
    answer: `**Racemic Mixture & External Compensation:**
* **Definition:** An equimolar (1:1) mixture of two enantiomers (dextrorotatory and laevorotatory forms of the same compound) is called a **racemic mixture** or **dl-pair** (denoted by symbol $\\pm$).
* **Reason for Optical Inactivity:** Although individual molecules contain asymmetric chiral carbons that rotate plane-polarized light, the net optical rotation of the mixture is **zero**.
* **External Compensation:** For every molecule of the (+)-enantiomer rotating plane-polarized light clockwise by an angle $+\\alpha$, there is an identical molecule of the (-)-enantiomer rotating it counter-clockwise by an equal angle $-\\alpha$. This mutual cancellation between separate molecules is called **external compensation**.`
  }
];
