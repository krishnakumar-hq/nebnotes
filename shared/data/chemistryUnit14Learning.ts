// Grade 11 Chemistry Unit 14: Hydrocarbons Learning Content
// Master CDC Curriculum & 2024 Textbook Alignment (Printed pp. 610–642)

export type ChemistryUnit14Module = 'notes' | 'numericals' | 'exercises' | 'important';

export interface ChemistryUnit14Section {
  id: string;
  title: string;
  lectureNumber: number;
  learningOutcomes: string[];
  visual?: string;
  content: string;
}

export interface ChemistryUnit14WorkedExample {
  id: string;
  title: string;
  problem: string;
  steps: string[];
  result: string;
  explanation: string;
  note?: string;
}

export interface ChemistryUnit14Mcq {
  id: string;
  sourceId: string;
  question: string;
  choices: string[];
  correct: number;
  explanation: string;
}

export interface ChemistryUnit14QuestionSubpart {
  label: string;
  prompt: string;
  answer: string;
}

export interface ChemistryUnit14Question {
  id?: string;
  sourceId: string;
  question: string;
  answer?: string;
  subparts?: ChemistryUnit14QuestionSubpart[];
  important?: boolean;
}

export interface ChemistryUnit14Activity {
  id: string;
  title: string;
  type: string;
  aim: string;
  procedure: string[];
  observations: string;
  chemicalReaction?: string;
  safetyNote?: string;
}

export const CHEMISTRY_UNIT14_METADATA = {
  id: 'g11-chem-c12',
  unitNumber: 14,
  title: 'Hydrocarbons',
  nepaliTitle: 'हाइड्रोकार्बन (Hydrocarbons)',
  curriculumBoard: 'Curriculum Development Centre (CDC), Nepal',
  textbookEdition: 'Grade 11 Chemistry (2024 Edition), pp. 610–642',
  totalLectures: 8,
  area: 'organic',
  status: 'complete',
  statusLabel: 'Four learning modules',
  description: 'Comprehensive study of aliphatic hydrocarbons: Alkanes (orbital structure, isomerism, Wurtz reaction, decarboxylation, halogenation free-radical mechanism, nitration, sulphonation, and combustion), Alkenes (orbital structure, Saytzeff dehydrohalogenation, dehydration, Markovnikov addition, peroxide effect, ozonolysis, and hydration), Alkynes (orbital structure, Berthelot synthesis, terminal alkyne acidity, heavy-metal acetylides), qualitative unsaturation tests, comparative physical properties, and Kolbe electrolytic synthesis.'
};

export const CHEMISTRY_UNIT14_NOTES: ChemistryUnit14Section[] = [
  {
    id: 'u14-sec-1',
    title: '14.1 Saturated Hydrocarbons (Alkanes; Paraffins, CnH2n+2)',
    lectureNumber: 1,
    learningOutcomes: [
      'Define saturated hydrocarbons and state the origin of the term paraffin (parum affinis)',
      'Explain the sp3 hybridization and regular tetrahedral geometry of carbon in alkanes',
      'Classify carbon atoms into primary (1°), secondary (2°), tertiary (3°), and quaternary (4°)',
      'Calculate the number of chain isomers using the formula 2^(n-4) + 1 and draw all isomers of butane and pentane',
      'Formulate preparation methods: reduction of haloalkanes, Wurtz reaction, decarboxylation, and catalytic hydrogenation',
      'Explain the critical limitation of the Wurtz reaction for odd-carbon alkanes',
      'Detail chemical properties: free-radical halogenation mechanism (initiation, propagation, termination), nitration, sulphonation, and combustion'
    ],
    visual: 'orbital-bonding-inspector',
    content: `### 14.1.1 Introduction and General Characteristics

**Hydrocarbons** are binary organic compounds composed exclusively of carbon and hydrogen atoms. They form the fundamental framework of organic chemistry.

#### 1. Definition and Etymology:
* **Aliphatic Compounds:** Organic compounds containing open (acyclic) chains of carbon atoms, whether straight or branched.
* **Saturated Hydrocarbons (Alkanes):** Hydrocarbons in which all carbon atoms are linked exclusively by single covalent sigma ($\\\\sigma$) bonds. Since every carbon utilizes its full valency of 4, there are no vacant sites for addition reactions. Alkanes undergo **substitution reactions only**.
* **Paraffins:** Derived from Latin *parum* (little) + *affinis* (affinity/reactivity). Due to the strong non-polar $\\\\mathrm{C-C}$ and $\\\\mathrm{C-H}$ single bonds, alkanes are relatively inert under ordinary laboratory conditions toward acids, bases, and oxidizing agents.
* **General Molecular Formula:** $\\\\mathrm{C_nH_{2n+2}}$ (where $n = 1, 2, 3, \\\\dots$)
* **Electronic Structure & Geometry:** The carbon atom in alkanes is **$sp^3$ hybridized**, forming four equivalent hybrid orbitals directed toward the four corners of a regular tetrahedron with bond angles of **$109.5^{\\circ}$** ($109^{\\circ} 28'$).
* **Bond Parameters:** The $\\\\mathrm{C-C}$ single bond length is $1.54\\\\text{ \\\\AA}$ ($154\\\\text{ pm}$) with a bond dissociation energy of $348\\\\text{ kJ mol}^{-1}$. The $\\\\mathrm{C-H}$ bond length is $1.09\\\\text{ \\\\AA}$ ($109\\\\text{ pm}$).

---

### 14.1.2 Nomenclature and Classification

#### 1. Straight-Chain Alkanes ($n$-Alkanes):
The systematic IUPAC name is derived from **Word Root + Primary Suffix (-ane)**:

| Molecular Formula | Condensed Structural Formula | Common Name | IUPAC Name | Boiling Point |
| :---: | :---: | :---: | :---: | :---: |
| $\\\\mathrm{CH_4}$ | $\\\\mathrm{CH_4}$ | Methane | **Methane** | $-161.5^{\\circ}\\\\text{C}$ |
| $\\\\mathrm{C_2H_6}$ | $\\\\mathrm{CH_3-CH_3}$ | $n$-Ethane | **Ethane** | $-88.6^{\\circ}\\\\text{C}$ |
| $\\\\mathrm{C_3H_8}$ | $\\\\mathrm{CH_3-CH_2-CH_3}$ | $n$-Propane | **Propane** | $-42.1^{\\circ}\\\\text{C}$ |
| $\\\\mathrm{C_4H_{10}}$ | $\\\\mathrm{CH_3-(CH_2)_2-CH_3}$ | $n$-Butane | **Butane** | $-0.5^{\\circ}\\\\text{C}$ |
| $\\\\mathrm{C_5H_{12}}$ | $\\\\mathrm{CH_3-(CH_2)_3-CH_3}$ | $n$-Pentane | **Pentane** | $36.1^{\\circ}\\\\text{C}$ |
| $\\\\mathrm{C_6H_{14}}$ | $\\\\mathrm{CH_3-(CH_2)_4-CH_3}$ | $n$-Hexane | **Hexane** | $68.7^{\\circ}\\\\text{C}$ |

#### 2. Structural Classification:
* **Open-Chain (Acyclic) Alkanes:**
  * **Straight-Chain:** Unbranched continuous sequence of carbon atoms (e.g., $n$-butane).
  * **Branched-Chain:** Carbon chain possesses alkyl side groups (e.g., 2-methylpropane, 2-methyl-3-ethylhexane).
* **Closed-Chain (Cycloalkanes, $\\\\mathrm{C_nH_{2n}}$):** Saturated ring hydrocarbons where terminal carbons are bonded together:
  * **Cyclopropane ($\\\\mathrm{C_3H_6}$):** 3-membered ring (triangle)
  * **Cyclobutane ($\\\\mathrm{C_4H_8}$):** 4-membered ring (square)
  * **Cyclopentane ($\\\\mathrm{C_5H_{10}}$):** 5-membered ring (pentagon)
  * **Cyclohexane ($\\\\mathrm{C_6H_{12}}$):** 6-membered ring (hexagon)
  * **Bicyclic Decalin ($\\\\mathrm{C_{10}H_{18}}$):** Two fused cyclohexane rings sharing a common $\\\\mathrm{C-C}$ bond.

#### 3. Classification of Carbon and Hydrogen Atoms:
* **Primary Carbon ($1^{\\circ}$):** Carbon bonded directly to only one other carbon atom (or none, as in $\\\\mathrm{CH_4}$). Hydrogens attached to $1^{\\circ}$ carbon are **$1^{\\circ}$ hydrogens**.
* **Secondary Carbon ($2^{\\circ}$):** Carbon bonded directly to two other carbon atoms. Hydrogens attached are **$2^{\\circ}$ hydrogens**.
* **Tertiary Carbon ($3^{\\circ}$):** Carbon bonded directly to three other carbon atoms. The hydrogen attached is a **$3^{\\circ}$ hydrogen**.
* **Quaternary Carbon ($4^{\\circ}$):** Carbon bonded directly to four other carbon atoms. It bears no hydrogens.

---

### 14.1.3 Isomerism in Alkanes

Alkanes exhibit **chain (nuclear) isomerism**, arising from differences in the branching pattern of the carbon skeleton:
* Methane ($\\\\mathrm{CH_4}$), ethane ($\\\\mathrm{C_2H_6}$), and propane ($\\\\mathrm{C_3H_8}$) have no isomers (only 1 possible structural arrangement).
* For higher alkanes ($n = 4, 5, 6, 7$), the number of chain isomers can be calculated using the empirical formula:
  $$\\\\text{Number of chain isomers} = 2^{n - 4} + 1$$
* **Butane ($\\\\mathrm{C_4H_{10}}$) ($n = 4$):** $2^{4-4} + 1 = 2^0 + 1 = 1 + 1 = \\\\mathbf{2\\\\text{ isomers}}$:
  1. **$n$-Butane:** $\\\\mathrm{CH_3-CH_2-CH_2-CH_3}$ (IUPAC: **Butane**, b.p. $-0.5^{\\circ}\\\\text{C}$)
  2. **Isobutane:** $\\\\mathrm{CH_3-CH(CH_3)-CH_3}$ (IUPAC: **2-Methylpropane**, b.p. $-11.7^{\\circ}\\\\text{C}$)
* **Pentane ($\\\\mathrm{C_5H_{12}}$) ($n = 5$):** $2^{5-4} + 1 = 2^1 + 1 = 2 + 1 = \\\\mathbf{3\\\\text{ isomers}}$:
  1. **$n$-Pentane:** $\\\\mathrm{CH_3-CH_2-CH_2-CH_2-CH_3}$ (IUPAC: **Pentane**, b.p. $36.1^{\\circ}\\\\text{C}$)
  2. **Isopentane:** $\\\\mathrm{CH_3-CH(CH_3)-CH_2-CH_3}$ (IUPAC: **2-Methylbutane**, b.p. $27.8^{\\circ}\\\\text{C}$)
  3. **Neopentane:** $\\\\mathrm{C(CH_3)_4}$ (IUPAC: **2,2-Dimethylpropane**, b.p. $9.5^{\\circ}\\\\text{C}$)
* **Heptane ($\\\\mathrm{C_7H_{16}}$) ($n = 7$):** $2^{7-4} + 1 = 2^3 + 1 = 8 + 1 = \\\\mathbf{9\\\\text{ isomers}}$ (e.g., $n$-heptane, 2-methylhexane, 3-methylhexane, 2,2-dimethylpentane, 2,3-dimethylpentane, 2,4-dimethylpentane, 3,3-dimethylpentane, 3-ethylpentane, 2,2,3-trimethylbutane).

---

### 14.1.4 Methods of Preparation of Alkanes

#### 1. By Reduction of Haloalkanes (Alkyl Halides):
Alkyl halides are reduced to alkanes with nascent hydrogen generated in situ by reacting zinc with dilute hydrochloric acid ($\\\\mathrm{Zn + HCl}$):
$$\\\\mathrm{R-X + 2[H] \\\\xrightarrow{Zn + HCl} R-H + HX}$$
* **Specific Concrete Examples:**
  $$\\\\mathrm{CH_3-I + 2[H] \\\\xrightarrow{Zn + HCl} CH_4 + HI \\\\quad \\\\text{(Methane)}}$$
  $$\\\\mathrm{CH_3-CH_2-Cl + 2[H] \\\\xrightarrow{Zn + HCl} CH_3-CH_3 + HCl \\\\quad \\\\text{(Ethane)}}$$
  $$\\\\mathrm{CH_3-CH_2-CH_2-Cl + 2[H] \\\\xrightarrow{Zn + HCl} CH_3-CH_2-CH_3 + HCl \\\\quad \\\\text{(Propane)}}$$
* *Alternative reducing agents:* Lithium aluminium hydride ($\\\\mathrm{LiAlH_4}$ in dry ether) or catalytic hydrogenation with $\\\\mathrm{H_2 / Ni}$ or $\\\\mathrm{Pd}$ also reduces alkyl halides smoothly.

#### 2. By Wurtz's Reaction:
When an alkyl halide is heated with metallic sodium in dry ether as solvent, a symmetrical alkane containing double the number of carbon atoms of the starting alkyl halide is produced:
$$\\\\mathrm{R-X + 2Na + X-R \\\\xrightarrow{\\\\text{dry ether}} R-R + 2NaX}$$
* **Specific Concrete Examples:**
  $$\\\\mathrm{CH_3-Cl + 2Na + Cl-CH_3 \\\\xrightarrow{\\\\text{dry ether}} CH_3-CH_3 + 2NaCl \\\\quad \\\\text{(Ethane)}}$$
  $$\\\\mathrm{CH_3CH_2-Cl + 2Na + Cl-CH_2CH_3 \\\\xrightarrow{\\\\text{dry ether}} CH_3CH_2CH_2CH_3 + 2NaCl \\\\quad \\\\text{(n-Butane)}}$$
* **Critical Limitation of Wurtz Reaction:**
  * Symmetrical, even-carbon numbered alkanes are prepared in excellent yields.
  * **Odd-carbon numbered alkanes cannot be prepared in good yield.** If two different alkyl halides are used (e.g., $\\\\mathrm{CH_3I}$ and $\\\\mathrm{CH_3CH_2I}$ to prepare propane), three competitive coupling reactions take place simultaneously:
    1. $\\\\mathrm{CH_3I + 2Na + ICH_3 \\\\rightarrow CH_3-CH_3}$ (Ethane)
    2. $\\\\mathrm{CH_3CH_2I + 2Na + ICH_2CH_3 \\\\rightarrow CH_3CH_2CH_2CH_3}$ (Butane)
    3. $\\\\mathrm{CH_3I + 2Na + ICH_2CH_3 \\\\rightarrow CH_3CH_2CH_3}$ (Propane)
  * This generates an inseparable ternary mixture of alkanes having very close boiling points, leading to extremely poor yields of the desired odd alkane.

#### 3. By Decarboxylation Method (Dumas Decarboxylation):
Heating the anhydrous sodium salt of a fatty carboxylic acid with **soda-lime** (a $3:1$ dry solid mixture of $\\\\mathrm{NaOH}$ and $\\\\mathrm{CaO}$) eliminates the carboxyl group as $\\\\mathrm{Na_2CO_3}$, producing an alkane with **one carbon less** than the starting carboxylate salt:
$$\\\\mathrm{R-COONa + NaOH \\\\xrightarrow{CaO / \\\\Delta} R-H + Na_2CO_3}$$
* **Specific Concrete Examples:**
  $$\\\\mathrm{CH_3COONa + NaOH \\\\xrightarrow{CaO / \\\\Delta} CH_4 + Na_2CO_3 \\\\quad \\\\text{(Methane from Sodium Ethanoate)}}$$
  $$\\\\mathrm{CH_3CH_2COONa + NaOH \\\\xrightarrow{CaO / \\\\Delta} CH_3-CH_3 + Na_2CO_3 \\\\quad \\\\text{(Ethane from Sodium Propanoate)}}$$
* *Role of CaO:* Calcium oxide ($\\\\mathrm{CaO}$) keeps the sodium hydroxide dry and porous, prevents glass vessels from melting, and prevents rapid deliquescence of $\\\\mathrm{NaOH}$.

#### 4. By Catalytic Hydrogenation of Alkenes and Alkynes (Sabatier-Senderens Reaction):
Unsaturated alkenes or alkynes add molecular hydrogen when heated in the presence of finely divided Raney nickel ($\\\\mathrm{Ni}$ at $200\\text{--}300^{\\circ}\\\\text{C}$) or platinum/palladium ($\\\\mathrm{Pt / Pd}$ at room temperature):
$$\\\\mathrm{R-CH=CH_2 + H_2 \\\\xrightarrow{Ni / 200\\text{--}300^{\\circ}\\text{C}} R-CH_2CH_3}$$
$$\\\\mathrm{R-C\\\\equiv CH + 2H_2 \\\\xrightarrow{Ni / 200\\text{--}300^{\\circ}\\text{C}} R-CH_2CH_3}$$
* **Specific Concrete Examples:**
  $$\\\\mathrm{CH_3-CH=CH_2 + H_2 \\\\xrightarrow{Ni / \\\\Delta} CH_3-CH_2-CH_3 \\\\quad \\\\text{(Propane from Propene)}}$$
  $$\\\\mathrm{CH_3-C\\\\equiv CH + 2H_2 \\\\xrightarrow{Ni / \\\\Delta} CH_3-CH_2-CH_3 \\\\quad \\\\text{(Propane from Propyne)}}$$
* *Note on Lindlar's Catalyst:* If hydrogenation of an alkyne is performed using **Lindlar's catalyst** ($\\\\mathrm{Pd/BaSO_4}$ deactivated with quinoline), the reduction stops cleanly at the **alkene stage** without further reduction to alkane.

---

### 14.1.5 Chemical Properties of Alkanes

Alkanes possess strong single sigma bonds and lack $\\\\pi$-electrons or polar functional groups. Consequently, they do not undergo addition reactions. They undergo **substitution reactions** under vigorous conditions (heat or light) and **oxidation**.

#### 1. Free-Radical Halogenation (Chlorination of Methane):
When methane is treated with chlorine in the presence of diffused sunlight or ultraviolet light ($h\\\\nu$), successive replacement of hydrogen atoms occurs:
$$\\\\mathrm{CH_4 + Cl_2 \\\\xrightarrow{h\\\\nu} CH_3Cl + HCl \\\\quad \\\\text{(Chloromethane)}}$$
$$\\\\mathrm{CH_3Cl + Cl_2 \\\\xrightarrow{h\\\\nu} CH_2Cl_2 + HCl \\\\quad \\\\text{(Dichloromethane)}}$$
$$\\\\mathrm{CH_2Cl_2 + Cl_2 \\\\xrightarrow{h\\\\nu} CHCl_3 + HCl \\\\quad \\\\text{(Trichloromethane / Chloroform)}}$$
$$\\\\mathrm{CHCl_3 + Cl_2 \\\\xrightarrow{h\\\\nu} CCl_4 + HCl \\\\quad \\\\text{(Tetrachloromethane / Carbon tetrachloride)}}$$
* If methane is taken in large excess, methyl chloride ($\\\\mathrm{CH_3Cl}$) is the major product. If chlorine is in excess, $\\\\mathrm{CCl_4}$ is the major product.

#### Complete Free-Radical Chain Mechanism:
1. **Chain Initiation Step (Endothermic Homolytic Fission):**
   Light energy dissociates chlorine molecules homolytically into reactive chlorine free radicals:
   $$\\\\mathrm{Cl-Cl \\\\xrightarrow{h\\\\nu} 2Cl^{\\\\bullet}} \\\\quad (\\\\Delta H^{\\\\circ} = +242\\\\text{ kJ mol}^{-1})$$
2. **Chain Propagation Steps (Exothermic Self-Sustaining Cycle):**
   * Chlorine radical abstracts a hydrogen atom from methane to yield a methyl radical and hydrogen chloride:
     $$\\\\mathrm{Cl^{\\\\bullet} + CH_4 \\\\rightarrow ^{\\\\bullet}CH_3 + HCl}$$
   * The methyl radical attacks another chlorine molecule, generating chloromethane and regenerating the chlorine radical:
     $$\\\\mathrm{^{\\\\bullet}CH_3 + Cl_2 \\\\rightarrow CH_3Cl + Cl^{\\\\bullet}}$$
3. **Chain Termination Steps (Radical Recombination):**
   When radical concentrations increase, radicals combine to terminate the chain:
   $$\\\\mathrm{Cl^{\\\\bullet} + Cl^{\\\\bullet} \\\\rightarrow Cl_2}$$
   $$\\\\mathrm{^{\\\\bullet}CH_3 + Cl^{\\\\bullet} \\\\rightarrow CH_3Cl}$$
   $$\\\\mathrm{^{\\\\bullet}CH_3 + ^{\\\\bullet}CH_3 \\\\rightarrow CH_3-CH_3 \\\\quad \\\\text{(Ethane formation conclusively proves free-radical pathway)}}$$

* **Halogenation of Higher Alkanes:**
  $$\\\\mathrm{CH_3-CH_3 + Cl_2 \\\\xrightarrow{UV\\\\ light} CH_3-CH_2Cl + HCl \\\\quad \\\\text{(Chloroethane)}}$$
  $$\\\\mathrm{CH_3-CH_2-CH_3 + Cl_2 \\\\xrightarrow{h\\\\nu} CH_3-CH_2-CH_2Cl + CH_3-CH(Cl)-CH_3 + HCl}$$

#### 2. Nitration of Alkanes:
Alkanes react with fuming concentrated nitric acid in the vapour phase at elevated temperatures ($400\\text{--}500^{\\circ}\\\\text{C}$):
$$\\\\mathrm{R-H + HNO_3 \\\\xrightarrow{400\\text{--}500^{\\circ}\\text{C}} R-NO_2 + H_2O}$$
* **Specific Concrete Examples:**
  $$\\\\mathrm{CH_3-CH_3 + HNO_3 \\\\xrightarrow{400\\text{--}500^{\\circ}\\text{C}} CH_3-CH_2NO_2 + H_2O \\\\quad \\\\text{(Nitroethane)}}$$
  $$\\\\mathrm{CH_4 + HNO_3 \\\\xrightarrow{400\\text{--}500^{\\circ}\\text{C}} CH_3-NO_2 + H_2O \\\\quad \\\\text{(Nitromethane)}}$$
  *(Note: At this high temperature, $\\\\mathrm{C-C}$ fission also occurs in higher alkanes, giving a mixture of lower nitroalkanes).*

#### 3. Sulphonation:
Prolonged heating of higher alkanes with fuming concentrated sulphuric acid ($\\\\mathrm{H_2SO_4}$ containing dissolved $\\\\mathrm{SO_3}$) replaces a hydrogen with a sulphonic acid group ($-\\\\mathrm{SO_3H}$):
$$\\\\mathrm{R-H + \\\\text{conc. } H_2SO_4(SO_3) \\\\xrightarrow{\\\\Delta} R-SO_3H + H_2O}$$
$$\\\\mathrm{CH_3CH_2-H + \\\\text{conc. } H_2SO_4 \\\\xrightarrow{\\\\Delta} CH_3-CH_2-SO_3H + H_2O \\\\quad \\\\text{(Ethanesulphonic acid)}}$$

#### 4. Oxidation of Alkanes:
* **Complete Combustion:** Alkanes burn readily in excess oxygen with a non-sooty, clean blue flame, releasing carbon dioxide, water vapour, and massive thermal energy (exothermic fuel reaction):
  $$\\\\mathrm{CH_4 + 2O_2 \\\\xrightarrow{\\\\Delta} CO_2 + 2H_2O} \\\\quad (\\\\Delta H = -890\\\\text{ kJ mol}^{-1})$$
  $$\\\\mathrm{2C_2H_6 + 7O_2 \\\\xrightarrow{\\\\Delta} 4CO_2 + 6H_2O + \\\\text{energy}}$$
* **Catalytic Controlled Oxidation:**
  1. With copper tube at $200^{\\circ}\\\\text{C}$ and $100\\\\text{ atm}$:
     $$\\\\mathrm{2CH_4 + O_2 \\\\xrightarrow{Cu, 100\\\\text{ atm} / 200^{\\circ}\\text{C}} 2CH_3OH \\\\quad \\\\text{(Methanol)}}$$
  2. With molybdenum oxide catalyst ($\\\\mathrm{MoO}$) at $200\\\\text{ atm}$:
     $$\\\\mathrm{CH_4 + O_2 \\\\xrightarrow{MoO, 200\\\\text{ atm} / \\\\Delta} HCHO + H_2O \\\\quad \\\\text{(Formaldehyde / Methanal)}}$$`
  },
  {
    id: 'u14-sec-2',
    title: '14.2 Unsaturated Hydrocarbons (Alkenes; Olefins, CnH2n)',
    lectureNumber: 2,
    learningOutcomes: [
      'Define alkenes (olefins) and explain the carbon-carbon double bond consisting of one sigma and one pi bond',
      'Explain the sp2 hybridization and trigonal planar geometry (120°) of ethene',
      'Formulate preparation methods: dehydration of alcohols (Al2O3 and conc. H2SO4) and Saytzeff rule',
      'Detail dehydrohalogenation of alkyl halides with alcoholic KOH (beta-elimination) and order of reactivity',
      'Formulate controlled hydrogenation of alkynes using Lindlar catalyst and dehalogenation of vicinal dihalides',
      'Explain electrophilic addition of HX: Markovnikov rule vs Peroxide (Kharasch) effect with thermodynamic reasoning',
      'Formulate hydration of alkenes, ozonolysis reductive cleavage, and addition of sulphuric acid'
    ],
    visual: 'markovnikov-peroxide-simulator',
    content: `### 14.2.1 Introduction and Orbital Structure of Ethene

**Alkenes** are acyclic unsaturated hydrocarbons containing at least one carbon-carbon double bond ($\\\\mathrm{C=C}$).
* **Olefins:** Historical name derived from Latin *oleum facere* (oil-making), because lower members (like ethene) react with halogens to form oily liquid dihalides.
* **General Molecular Formula:** $\\\\mathrm{C_nH_{2n}}$ ($n = 2, 3, 4, \\\\dots$)
* **Orbital Structure of Ethene ($\\\\mathrm{C_2H_4}$):**
  * Each carbon atom undergoes **$sp^2$ hybridization**, creating three planar hybrid orbitals oriented at **$120^{\\circ}$** to each other in a trigonal planar geometry.
  * Two $sp^2$ orbitals on each carbon overlap axially with $1s$ orbitals of two hydrogen atoms to form four $\\\\mathrm{C-H}$ $\\\\sigma$-bonds.
  * One $sp^2$ orbital on each carbon overlaps axially with the other carbon to form a strong $\\\\mathrm{C-C}$ $\\\\sigma$-bond ($348\\\\text{ kJ mol}^{-1}$).
  * The unhybridized $2p_z$ orbital on each carbon atom overlaps **laterally (sideways)** to form a $\\\\pi$-bond ($264\\\\text{ kJ mol}^{-1}$).
  * Total bonds: **five $\\\\sigma$-bonds** and **one $\\\\pi$-bond**.
  * Bond parameters: $\\\\mathrm{C=C}$ bond length is **$1.34\\\\text{ \\\\AA}$** ($134\\\\text{ pm}$), noticeably shorter than the alkane $\\\\mathrm{C-C}$ bond ($1.54\\\\text{ \\\\AA}$).

---

### 14.2.2 Methods of Preparation of Alkenes

#### 1. By Dehydration of Alcohols:
Elimination of a molecule of water from an alcohol using acidic or mineral dehydrating agents:
* **With Alumina ($\\\\mathrm{Al_2O_3}$):** Passing alcohol vapour over heated alumina at $350\\text{--}400^{\\circ}\\\\text{C}$:
  $$\\\\mathrm{CH_3-CH_2OH \\\\xrightarrow{Al_2O_3 / 400^{\\circ}\\text{C}} CH_2=CH_2 + H_2O \\\\quad \\\\text{(Ethene)}}$$
* **With Concentrated Sulphuric Acid ($\\\\mathrm{H_2SO_4}$):** Heating ethanol with excess concentrated $\\\\mathrm{H_2SO_4}$ at $160\\text{--}170^{\\circ}\\\\text{C}$:
  $$\\\\mathrm{CH_3CH_2-OH + H_2SO_4 \\\\xrightarrow{170^{\\circ}\\text{C}} CH_3CH_2HSO_4 + H_2O}$$
  $$\\\\mathrm{CH_3CH_2HSO_4 \\\\xrightarrow{170^{\\circ}\\text{C}} CH_2=CH_2 + H_2SO_4 \\\\quad \\\\text{(Ethene)}}$$
  $$\\\\mathrm{CH_3-CH(OH)-CH_3 \\\\xrightarrow{\\\\text{conc. } H_2SO_4 / 170^{\\circ}\\text{C}} CH_3-CH=CH_2 + H_2O \\\\quad \\\\text{(Propene)}}$$

#### Saytzeff's Rule (Zaitsev's Regioselectivity):
In the dehydration of secondary and tertiary alcohols where elimination can yield isomeric alkenes, the **predominant major product is the more substituted alkene** (i.e., the alkene bearing the greater number of alkyl groups attached to the double-bonded carbons):
* **Dehydration of Butan-2-ol:**
  $$\\\\mathrm{CH_3-CH_2-CH(OH)-CH_3 \\\\xrightarrow{H_2SO_4 / 170^{\\circ}\\text{C}} \\\\underset{\\\\text{But-2-ene (Major, symmetrical)}}{CH_3-CH=CH-CH_3} + \\\\underset{\\\\text{But-1-ene (Minor)}}{CH_3-CH_2-CH=CH_2} + H_2O}$$
* **Dehydration of Pentan-2-ol:**
  $$\\\\mathrm{CH_3-CH_2-CH_2-CH(OH)-CH_3 \\\\xrightarrow{170^{\\circ}\\text{C}} \\\\underset{\\\\text{Pent-2-ene (Major)}}{CH_3-CH_2-CH=CH-CH_3} + \\\\underset{\\\\text{Pent-1-ene (Minor)}}{CH_3-CH_2-CH_2-CH=CH_2} + H_2O}$$

#### 2. By Dehydrohalogenation of Alkyl Halides:
When an alkyl halide is heated with **alcoholic potassium hydroxide** ($\\\\mathrm{KOH}$ dissolved in ethanol), a hydrogen atom is eliminated from the $\\\\beta$-carbon and a halogen atom from the $\\\\alpha$-carbon ($\\\\beta$-elimination):
$$\\\\mathrm{CH_3-CH_2Br + \\\\text{alc. } KOH \\\\xrightarrow{\\\\text{boil}} CH_2=CH_2 + KBr + H_2O \\\\quad \\\\text{(Ethene)}}$$
$$\\\\mathrm{(CH_3)_2CH-Cl + \\\\text{alc. } KOH \\\\xrightarrow{\\\\Delta} CH_3-CH=CH_2 + KCl + H_2O \\\\quad \\\\text{(Propene)}}$$
$$\\\\mathrm{(CH_3)_3C-Cl + \\\\text{alc. } KOH \\\\xrightarrow{\\\\Delta} CH_2=C(CH_3)_2 + KCl + H_2O \\\\quad \\\\text{(2-Methylpropene)}}$$
* **Ease of dehydrohalogenation:** $3^{\\circ}\\\\text{ alkyl halide} > 2^{\\circ}\\\\text{ alkyl halide} > 1^{\\circ}\\\\text{ alkyl halide}$.

#### 3. By Catalytic Hydrogenation of Alkynes:
Controlled reduction of alkynes using **Lindlar's catalyst** ($\\\\mathrm{Pd}$ deposited on $\\\\mathrm{BaSO_4}$ and poisoned with quinoline):
$$\\\\mathrm{H-C\\\\equiv C-H + H_2 \\\\xrightarrow{Pd/BaSO_4/\\\\text{quinoline}} CH_2=CH_2 \\\\quad \\\\text{(Ethene)}}$$
$$\\\\mathrm{CH_3-C\\\\equiv C-H + H_2 \\\\xrightarrow{Pd/BaSO_4/\\\\text{quinoline}} CH_3-CH=CH_2 \\\\quad \\\\text{(Propene)}}$$

#### 4. By Dehalogenation of Vicinal Dihalides:
Heating vicinal dihalides (compounds having two halogen atoms on adjacent carbons) with zinc dust in boiling alcohol:
$$\\\\mathrm{CH_2Br-CH_2Br + Zn \\\\xrightarrow{\\\\text{alcohol} / \\\\Delta} CH_2=CH_2 + ZnBr_2 \\\\quad \\\\text{(Ethene)}}$$
$$\\\\mathrm{CH_3-CHBr-CH_2Br + Zn \\\\xrightarrow{\\\\text{alcohol} / \\\\Delta} CH_3-CH=CH_2 + ZnBr_2 \\\\quad \\\\text{(Propene)}}$$

---

### 14.2.3 Chemical Properties of Alkenes

Due to the presence of the loosely held, exposed $\\\\pi$-electron cloud above and below the molecular plane, alkenes act as electron-rich nucleophiles and undergo **electrophilic addition reactions**.

#### 1. Addition of Hydrogen Halides ($\\\\mathrm{HX}$) & Markovnikov's Rule:
When an unsymmetrical reagent (e.g., $\\\\mathrm{HBr}$) adds across the double bond of an unsymmetrical alkene (e.g., propene), two regioisomeric products are possible:
$$\\\\mathrm{CH_3-CH=CH_2 + HBr \\\\rightarrow \\\\underset{\\\\text{2-Bromopropane (Major, 90\\\%)}}{CH_3-CH(Br)-CH_3} + \\\\underset{\\\\text{1-Bromopropane (Minor, 10\\%)}}{CH_3-CH_2-CH_2Br}}$$
* **Markovnikov's Rule:** In the addition of an unsymmetrical reagent to an unsymmetrical alkene or alkyne, the positive part (electrophile, $\\\\mathrm{H^+}$) adds to the double-bonded carbon containing the **greater number of hydrogen atoms**, while the negative part (nucleophile, $\\\\mathrm{Br^-}$) adds to the carbon containing the **lesser number of hydrogen atoms**.
* **Carbocation Mechanism:** Protonation of propene creates the more stable $2^{\\circ}$ carbocation ($\\\\mathrm{CH_3-\\overset{+}{C}H-CH_3}$) rather than the unstable $1^{\\circ}$ carbocation ($\\\\mathrm{CH_3-CH_2-\\overset{+}{C}H_2}$). Nucleophilic attack by $\\\\mathrm{Br^-}$ on the $2^{\\circ}$ carbocation gives 2-bromopropane as the major product.

#### Peroxide Effect / Kharasch Effect (Anti-Markovnikov Addition):
In 1933, M. S. Kharasch and F. R. Mayo discovered that when $\\\\mathrm{HBr}$ adds to an unsymmetrical alkene in the presence of an organic peroxide ($\\\\mathrm{R-O-O-R}$, such as benzoyl peroxide), the addition occurs **contrary to Markovnikov's rule**:
$$\\\\mathrm{CH_3-CH=CH_2 + HBr \\\\xrightarrow{\\\\text{Peroxide}} \\\\underset{\\\\text{1-Bromopropane (Major)}}{CH_3-CH_2-CH_2Br}}$$
* **Thermodynamic Reason for Exclusivity to HBr:**
  * For **$\\\\mathrm{HCl}$:** The $\\\\mathrm{H-Cl}$ bond is exceptionally strong ($431\\\\text{ kJ mol}^{-1}$); the alkoxy radical ($\\\\mathrm{RO^{\\\\bullet}}$) cannot cleave it homolytically, making the first propagation step endothermically unfavorable.
  * For **$\\\\mathrm{HI}$:** The $\\\\mathrm{H-I}$ bond is weak ($297\\\\text{ kJ mol}^{-1}$), but iodine radicals ($\\\\mathrm{I^{\\\\bullet}}$) are large and unreactive toward double bonds. They preferentially combine with each other to regenerate molecular iodine ($\\\\mathrm{2I^{\\\\bullet} \\\\rightarrow I_2}$).
  * Only for **$\\\\mathrm{HBr}$** ($366\\\\text{ kJ mol}^{-1}$) are **both propagation steps exothermic**, allowing a sustained free-radical chain reaction.

#### 2. Addition of Water (Acid-Catalyzed Hydration):
Alkenes react with water in the presence of dilute mineral acids ($\\\\mathrm{H_2SO_4}$) following Markovnikov's rule to produce alcohols:
$$\\\\mathrm{CH_2=CH_2 + H_2O \\\\xrightarrow{H^+} CH_3-CH_2OH \\\\quad \\\\text{(Ethanol)}}$$
$$\\\\mathrm{CH_3-CH=CH_2 + H_2O \\\\xrightarrow{\\\\text{dil. } H_2SO_4} CH_3-CH(OH)-CH_3 \\\\quad \\\\text{(Propan-2-ol)}}$$
$$\\\\mathrm{(CH_3)_2C=CH_2 + H_2O \\\\xrightarrow{H^+} (CH_3)_3C-OH \\\\quad \\\\text{(2-Methylpropan-2-ol / tert-Butyl alcohol)}}$$

#### 3. Addition of Ozone (Ozonolysis):
Passing ozone through a solution of alkene in an inert solvent ($\\\\mathrm{CCl_4}$ or ether) at low temperature yields an unstable ozonide. Reductive cleavage of the ozonide with zinc dust and water ($\\\\mathrm{Zn / H_2O}$) cleaves the double bond into carbonyl compounds (aldehydes and ketones):
$$\\\\mathrm{CH_2=CH_2 + O_3 \\\\xrightarrow{CCl_4} \\\\text{Ethylene ozonide} \\\\xrightarrow{Zn / H_2O} 2HCHO + H_2O_2 \\\\quad \\\\text{(Formaldehyde)}}$$
$$\\\\mathrm{CH_3-CH=CH_2 + O_3 \\\\xrightarrow{CCl_4} \\\\text{Propylene ozonide} \\\\xrightarrow{Zn / H_2O} CH_3CHO + HCHO + H_2O_2 \\\\quad \\\\text{(Acetaldehyde + Formaldehyde)}}$$
*Role of Zinc:* Zinc reduces hydrogen peroxide ($\\\\mathrm{Zn + H_2O_2 \\\\rightarrow ZnO + H_2O}$), preventing the aldehydes from being oxidized into carboxylic acids.

#### 4. Addition of Sulphuric Acid:
Cold concentrated sulphuric acid adds across the double bond of alkenes to form alkyl hydrogen sulphates:
$$\\\\mathrm{CH_2=CH_2 + H_2SO_4 \\\\rightarrow CH_3-CH_2-OSO_3H \\\\quad \\\\text{(Ethyl hydrogen sulphate)}}$$
$$\\\\mathrm{CH_3-CH=CH_2 + H_2SO_4 \\\\rightarrow CH_3-CH(OSO_3H)-CH_3 \\\\quad \\\\text{(Isopropyl hydrogen sulphate)}}$$`
  },
  {
    id: 'u14-sec-3',
    title: '14.3 Unsaturated Hydrocarbons (Alkynes; CnH2n-2)',
    lectureNumber: 3,
    learningOutcomes: [
      'Define alkynes and describe the sp hybridization and linear geometry (180°) of ethyne',
      'Explain the nature of bonds in alkynes (one sigma bond and two mutually perpendicular pi bonds)',
      'Formulate preparation methods: Berthelot synthesis, dehydrohalogenation of 1,2-dibromoethane, and dehalogenation of chloroform/iodoform',
      'Formulate chemical addition reactions: addition of H2, HX (gem-dihalides), and hydration to carbonyl compounds',
      'Explain the acidic nature of terminal alkynes based on sp hybridization and 50% s-character',
      'Formulate reactions with sodium in liquid NH3, Tollens reagent (disilver acetylide), and ammoniacal cuprous chloride (dicuprous acetylide)'
    ],
    visual: 'ozonolysis-cleavage-simulator',
    content: `### 14.3.1 Introduction and Orbital Structure of Ethyne

**Alkynes** are acyclic unsaturated hydrocarbons containing at least one carbon-carbon triple bond ($\\\\mathrm{C\\\\equiv C}$).
* **General Molecular Formula:** $\\\\mathrm{C_nH_{2n-2}}$ ($n = 2, 3, 4, \\\\dots$)
* **Orbital Structure of Ethyne ($\\\\mathrm{C_2H_2}$):**
  * Each carbon atom undergoes **$sp$ hybridization**, forming two linear hybrid orbitals oriented at **$180^{\\circ}$**.
  * One $sp$ orbital on each carbon overlaps axially with the $1s$ orbital of a hydrogen atom to form two $\\\\mathrm{C-H}$ $\\\\sigma$-bonds.
  * The second $sp$ orbital on each carbon overlaps axially to form a strong $\\\\mathrm{C-C}$ $\\\\sigma$-bond.
  * The two unhybridized $2p_y$ and $2p_z$ orbitals on each carbon overlap laterally in two mutually perpendicular planes to form **two $\\\\pi$-bonds**.
  * Total bonds: **three $\\\\sigma$-bonds** and **two $\\\\pi$-bonds**.
  * Bond parameters: $\\\\mathrm{C\\\\equiv C}$ bond length is **$1.20\\\\text{ \\\\AA}$** ($120\\\\text{ pm}$), with total bond dissociation energy of $837\\\\text{ kJ mol}^{-1}$.

---

### 14.3.2 Methods of Preparation of Alkynes

#### 1. From Carbon and Hydrogen (Berthelot's Synthesis):
Passing a stream of hydrogen gas through an electric arc struck between carbon electrodes fused with silica at $1500\\text{--}2000^{\\circ}\\\\text{C}$:
$$\\\\mathrm{2C + H_2 \\\\xrightarrow{\\\\text{electric arc}} H-C\\\\equiv C-H \\\\quad \\\\text{(Ethyne / Acetylene)}}$$

#### 2. By Dehydrohalogenation of 1,2-Dibromoethane (Vicinal Dihalides):
Heating 1,2-dibromoethane with concentrated alcoholic potassium hydroxide eliminates two molecules of hydrogen bromide in two successive stages:
$$\\\\mathrm{CH_2Br-CH_2Br + \\\\text{alc. } KOH \\\\xrightarrow{\\\\Delta} CH_2=CH-Br + KBr + H_2O \\\\quad \\\\text{(Vinyl bromide)}}$$
$$\\\\mathrm{CH_2=CH-Br + \\\\text{alc. } KOH \\\\xrightarrow{\\\\Delta} CH\\\\equiv CH + KBr + H_2O \\\\quad \\\\text{(Ethyne)}}$$
* *Use of Sodamide ($\\\\mathrm{NaNH_2}$):* Since vinyl halides are less reactive due to resonance, using sodamide in liquid ammonia ($\\\\mathrm{NaNH_2 / liq. NH_3}$) in the second step affords quantitative conversion:
  $$\\\\mathrm{CH_2=CH-Br + NaNH_2 \\\\xrightarrow{\\\\text{liq. } NH_3} CH\\\\equiv CH + NaBr + NH_3}$$
  $$\\\\mathrm{CH_3-CHBr-CH_2Br \\\\xrightarrow{\\\\text{alc. } KOH} CH_3-C(Br)=CH_2 \\\\xrightarrow{NaNH_2} CH_3-C\\\\equiv CH \\\\quad \\\\text{(Propyne)}}$$

#### 3. From Chloroform or Iodoform:
Heating haloforms (trichloromethane or triiodomethane) with finely divided silver powder at elevated temperature:
$$\\\\mathrm{2CHCl_3 + 6Ag \\\\xrightarrow{\\\\Delta} H-C\\\\equiv C-H + 6AgCl\\\\downarrow \\\\quad \\\\text{(Ethyne)}}$$
$$\\\\mathrm{2CHI_3 + 6Ag \\\\xrightarrow{\\\\Delta} H-C\\\\equiv C-H + 6AgI\\\\downarrow \\\\quad \\\\text{(Ethyne)}}$$

---

### 14.3.3 Chemical Properties of Alkynes

Due to two exposed, reactive $\\\\pi$-bonds, alkynes undergo two-step electrophilic addition reactions and display unique acidic character at terminal positions.

#### 1. Addition of Hydrogen:
* Complete hydrogenation with nickel catalyst at $200^{\\circ}\\\\text{C}$ gives alkanes:
  $$\\\\mathrm{CH\\\\equiv CH + H_2 \\\\xrightarrow{Ni / \\\\Delta} CH_2=CH_2 \\\\xrightarrow{H_2 / Ni / \\\\Delta} CH_3-CH_3}$$
  $$\\\\mathrm{CH_3-C\\\\equiv C-CH_3 + 2H_2 \\\\xrightarrow{Ni / \\\\Delta} CH_3-CH_2-CH_2-CH_3 \\\\quad \\\\text{(Butane)}}$$
* Controlled reduction with Lindlar's catalyst gives the corresponding alkene:
  $$\\\\mathrm{CH_3-C\\\\equiv C-CH_3 + H_2 \\\\xrightarrow{Pd/BaSO_4/\\\\text{quinoline}} CH_3-CH=CH-CH_3 \\\\quad \\\\text{(But-2-ene)}}$$

#### 2. Addition of Hydrogen Halides ($\\\\mathrm{HX}$):
Addition occurs in two stages following Markovnikov's rule, yielding **geminal dihalides** (dihalides having both halogen atoms on the same carbon):
$$\\\\mathrm{CH\\\\equiv CH + HCl \\\\xrightarrow{\\\\text{slow}} CH_2=CHCl \\\\quad \\\\text{(Vinyl chloride / Chloroethene)}}$$
$$\\\\mathrm{CH_2=CHCl + HCl \\\\xrightarrow{} CH_3-CHCl_2 \\\\quad \\\\text{(1,1-Dichloroethane, gem-dichloride)}}$$
$$\\\\mathrm{CH_3-C\\\\equiv CH + 2HBr \\\\xrightarrow{} CH_3-CBr_2-CH_3 \\\\quad \\\\text{(2,2-Dibromopropane)}}$$

#### 3. Addition of Water (Hydration):
Alkynes add water in the presence of **$1\\\\%$ mercuric sulphate ($\\\\mathrm{HgSO_4}$)** and **$40\\\\%$ dilute sulphuric acid ($\\\\mathrm{H_2SO_4}$)** at $60^{\\circ}\\\\text{C}$. The initial unstable enol rapidly tautomerizes into a stable carbonyl compound:
* **Hydration of Ethyne (yields Aldehyde):**
  $$\\\\mathrm{CH\\\\equiv CH + H_2O \\\\xrightarrow{1\\% HgSO_4 / 40\\% H_2SO_4, 60^{\\circ}\\text{C}} [CH_2=CH-OH] \\\\xrightarrow{\\\\text{keto-enol tautomerism}} CH_3-CHO \\\\quad \\\\text{(Ethanal)}}$$
* **Hydration of Propyne and Higher Alkynes (yields Ketones):**
  $$\\\\mathrm{CH_3-C\\\\equiv CH + H_2O \\\\xrightarrow{1\\% HgSO_4 / 40\\% H_2SO_4} [CH_3-C(OH)=CH_2] \\\\xrightarrow{\\\\text{tautomerism}} CH_3-CO-CH_3 \\\\quad \\\\text{(Propan-2-one / Acetone)}}$$

---

### 14.3.4 Acidic Nature of Terminal Alkynes

Hydrogens attached directly to triply bonded carbon atoms in terminal alkynes ($\\\\mathrm{R-C\\\\equiv C-H}$) exhibit weak acidic properties and can be abstracted by strong bases.

#### Reason for Acidity:
* **Hybridization and % s-character:**
  * In ethane ($\\\\mathrm{sp^3}$): $25\\\\%\\\\text{ s-character}$
  * In ethene ($\\\\mathrm{sp^2}$): $33.3\\\\%\\\\text{ s-character}$
  * In ethyne ($\\\\mathrm{sp}$): $50\\\\%\\\\text{ s-character}$
* An $s$-orbital is spherical and holds electrons closer to the positive nucleus than a $p$-orbital. As $\% s$-character increases, the electronegativity of the carbon atom increases significantly:
  $$\\\\text{Electronegativity: } C(sp) > C(sp^2) > C(sp^3)$$
* The $sp$ hybridized carbon strongly pulls the $\\\\sigma$-electron pair of the $\\\\mathrm{C-H}$ bond toward itself, polarizing the bond and enabling the terminal hydrogen to be released as a proton ($\\\\mathrm{H^+}$).
* **Relative Acidity Order:** $\\\\mathbf{HC\\\\equiv CH > CH_2=CH_2 > CH_3-CH_3}$

#### Chemical Reactions Proving Terminal Alkyne Acidity:
1. **Reaction with Sodium Metal in Liquid Ammonia:**
   $$\\\\mathrm{2CH\\\\equiv CH + 2Na \\\\xrightarrow{\\\\text{liq. } NH_3} 2HC\\\\equiv C^-Na^+ + H_2\\\\uparrow \\\\quad \\\\text{(Monosodium acetylide)}}$$
   $$\\\\mathrm{2HC\\\\equiv C^-Na^+ + 2Na \\\\xrightarrow{\\\\text{liq. } NH_3} 2Na^+C^-\\\\equiv C^-Na^+ + H_2\\\\uparrow \\\\quad \\\\text{(Disodium acetylide)}}$$
2. **Reaction with Ammoniacal Silver Nitrate (Tollens' Reagent):**
   Passing ethyne through ammoniacal silver nitrate solution forms a distinctive **white precipitate of disilver acetylide**:
   $$\\\\mathrm{CH\\\\equiv CH + 2[Ag(NH_3)_2]OH \\\\rightarrow Ag-C\\\\equiv C-Ag\\\\downarrow + 2H_2O + 4NH_3 \\\\quad \\\\text{(White precipitate)}}$$
3. **Reaction with Ammoniacal Cuprous Chloride ($\\\\mathrm{Cu_2Cl_2}$):**
   Passing ethyne through ammoniacal cuprous chloride produces a **heavy chocolate-red precipitate of dicuprous acetylide**:
   $$\\\\mathrm{CH\\\\equiv CH + Cu_2Cl_2 + 2NH_4OH \\\\rightarrow Cu-C\\\\equiv C-Cu\\\\downarrow + 2NH_4Cl + 2H_2O \\\\quad \\\\text{(Red precipitate)}}$$
* *Analytical Distinction:* Non-terminal alkynes (such as but-2-yne, $\\\\mathrm{CH_3-C\\\\equiv C-CH_3}$) lack acidic terminal hydrogen atoms and **do not form precipitates** with ammoniacal $\\\\mathrm{AgNO_3}$ or $\\\\mathrm{Cu_2Cl_2}$.`
  },
  {
    id: 'u14-sec-4',
    title: '14.4 Tests of Unsaturation (Ethene and Ethyne)',
    lectureNumber: 4,
    learningOutcomes: [
      'Describe the Bromine water / Br2 in CCl4 test for carbon-carbon unsaturation',
      'Explain Baeyer test with alkaline KMnO4 and manganese dioxide precipitation',
      'Formulate chemical differentiation protocols between alkenes and terminal alkynes'
    ],
    visual: 'test-tube-unsaturation-lab',
    content: `### 14.4.1 Qualitative Tests for Carbon-Carbon Unsaturation

To determine whether an unknown hydrocarbon sample is saturated (alkane) or unsaturated (alkene or alkyne), two classic laboratory tests are performed:

#### 1. Bromine Water / Bromine in Carbon Tetrachloride Test:
* **Procedure:** To $1\\text{--}2\\\\text{ mL}$ of the hydrocarbon liquid, add a few drops of a $5\\\\%$ solution of bromine dissolved in carbon tetrachloride ($\\\\mathrm{Br_2 / CCl_4}$) or bromine water.
* **Observation:**
  * **Saturated Alkanes (e.g., Octane, Hexane):** No reaction occurs at room temperature in the dark; the distinctive **reddish-orange / brownish colour of bromine persists**.
  * **Unsaturated Alkenes & Alkynes (e.g., Ethene, Propene, Ethyne):** The reddish-brown colour is **discharged instantaneously**, leaving a completely colourless solution without any evolution of hydrogen bromide ($\\\\mathrm{HBr}$) gas.
* **Underlying Chemical Equations:**
  $$\\\\mathrm{CH_2=CH_2 + \\\\underset{\\\\text{Reddish-brown}}{Br_2} \\\\xrightarrow{CCl_4} \\\\underset{\\\\text{1,2-Dibromoethane (Colourless)}}{CH_2Br-CH_2Br}}$$
  $$\\\\mathrm{CH\\\\equiv CH + 2Br_2 \\\\xrightarrow{CCl_4} \\\\underset{\\\\text{1,1,2,2-Tetrabromoethane (Colourless)}}{CHBr_2-CHBr_2}}$$

#### 2. Baeyer's Reagent Test (Alkaline Potassium Permanganate):
* **Reagent:** Cold, dilute ($1\\\\%$), aqueous alkaline solution of **potassium permanganate** ($\\\\mathrm{KMnO_4}$ containing $\\\\mathrm{Na_2CO_3}$ or $\\\\mathrm{KOH}$).
* **Observation:**
  * **Saturated Alkanes:** Do not react; the vibrant **pink / purple colour of $\\\\mathrm{KMnO_4}$ remains unchanged**.
  * **Unsaturated Alkenes & Alkynes:** The intense purple colour rapidly vanishes, and a fine **dark brown precipitate of manganese dioxide ($\\\\mathrm{MnO_2}$)** settles down.
* **Underlying Chemical Equations:**
  $$\\\\mathrm{CH_2=CH_2 + H_2O + [O] \\\\xrightarrow{\\\\text{cold alk. } KMnO_4} \\\\underset{\\\\text{Ethane-1,2-diol (Ethylene glycol, colourless)}}{CH_2(OH)-CH_2(OH)} + \\\\underset{\\\\text{Brown ppt}}{MnO_2\\\\downarrow}}$$
  $$\\\\mathrm{CH\\\\equiv CH + 4[O] \\\\xrightarrow{\\\\text{alk. } KMnO_4} \\\\underset{\\\\text{Oxalic acid}}{HOOC-COOH} + MnO_2\\\\downarrow}$$

---

### 14.4.2 Chemical Differentiation: Ethene vs Ethyne

While both ethene and ethyne decolourize bromine water and Baeyer's reagent, they are distinguished using heavy-metal acetylide reactions:

| Diagnostic Test Reagent | Ethene (Alkene, $\\\\mathrm{CH_2=CH_2}$) | Ethyne (Alkyne, $\\\\mathrm{CH\\\\equiv CH}$) |
| :--- | :--- | :--- |
| **Ammoniacal Silver Nitrate (Tollens' Reagent)** | **No reaction** (solution remains clear) | Forms a distinct **white precipitate of disilver acetylide** ($\\\\mathrm{AgC\\\\equiv CAg\\\\downarrow}$) |
| **Ammoniacal Cuprous Chloride ($\\\\mathrm{Cu_2Cl_2}$)** | **No reaction** (solution remains clear) | Forms a distinct **chocolate-red precipitate of dicuprous acetylide** ($\\\\mathrm{CuC\\\\equiv CCu\\\\downarrow}$) |
| **Sodium Metal in Liquid $\\\\mathrm{NH_3}$** | **No reaction** | Releases **hydrogen gas ($\\\\mathrm{H_2}$)** with effervescence, forming monosodium acetylide |`
  },
  {
    id: 'u14-sec-5',
    title: '14.5 Comparative Study of Physical Properties of Alkane, Alkene and Alkyne',
    lectureNumber: 5,
    learningOutcomes: [
      'Compare states of matter across alkane, alkene, and alkyne homologous series',
      'Explain water insolubility and organic solvent solubility based on polarity',
      'Contrast acid-base behavior and link it to carbon hybridization'
    ],
    content: `### 14.5.1 Master Comparative Physical Properties Table

The physical properties of aliphatic hydrocarbons depend systematically upon molecular mass, carbon-chain geometry, and orbital hybridization:

| Physical & Structural Parameter | Alkanes (Paraffins) | Alkenes (Olefins) | Alkynes (Acetylenes) |
| :--- | :--- | :--- | :--- |
| **General Formula** | $\\\\mathrm{C_nH_{2n+2}}$ | $\\\\mathrm{C_nH_{2n}}$ | $\\\\mathrm{C_nH_{2n-2}}$ |
| **Carbon Hybridization** | **$sp^3$** (all single $\\\\sigma$-bonds) | **$sp^2$** at double bond (one $\\\\sigma$, one $\\\\pi$) | **$sp$** at triple bond (one $\\\\sigma$, two $\\\\pi$) |
| **Bond Geometry & Angle** | Tetrahedral, **$109.5^{\\circ}$** | Trigonal planar, **$120^{\\circ}$** | Linear, **$180^{\\circ}$** |
| **Carbon-Carbon Bond Length** | **$1.54\\\\text{ \\\\AA}$ ($154\\\\text{ pm}$)** | **$1.34\\\\text{ \\\\AA}$ ($134\\\\text{ pm}$)** | **$1.20\\\\text{ \\\\AA}$ ($120\\\\text{ pm}$)** |
| **Bond Energy** | $348\\\\text{ kJ mol}^{-1}$ | $611\\\\text{ kJ mol}^{-1}$ | $837\\\\text{ kJ mol}^{-1}$ |
| **Degree of Saturation** | Fully saturated; undergoes substitution | Unsaturated; undergoes electrophilic addition | Unsaturated; undergoes two-step electrophilic addition |
| **Physical State at 25 °C** | $\\\\mathrm{C_1\\text{--}C_4}$: Gases; $\\\\mathrm{C_5\\text{--}C_{17}}$: Liquids; $\\\\ge \\\\mathrm{C_{18}}$: Solids | $\\\\mathrm{C_2\\text{--}C_4}$: Gases; $\\\\mathrm{C_5\\text{--}C_{15}}$: Liquids; $\\\\ge \\\\mathrm{C_{16}}$: Solids | $\\\\mathrm{C_2\\text{--}C_4}$: Gases; $\\\\mathrm{C_5\\text{--}C_{12}}$: Liquids; $\\\\ge \\\\mathrm{C_{13}}$: Solids |
| **Density & Water Solubility** | Density $< 0.8\\\\text{ g cm}^{-3}$ (floats on water); insoluble in water; soluble in non-polar solvents | Insoluble in polar water; soluble in petrol, ether, benzene, $\\\\mathrm{CCl_4}$ | Slightly more soluble in water than alkanes; freely soluble in acetone, benzene, chloroform |
| **Acidic Character** | **Non-acidic** ($sp^3$, $25\\\\%$ s-character) | **Non-acidic** ($sp^2$, $33\\\\%$ s-character) | **Weakly acidic terminal protons** ($sp$, $50\\\\%$ s-character) |
| **Combustion Flame** | Non-sooty clean blue flame | Slightly luminous flame | Highly luminous, sooty flame with black smoke |`
  },
  {
    id: 'u14-sec-6',
    title: '14.6 Kolbe\'s Electrolysis Method of Preparation',
    lectureNumber: 6,
    learningOutcomes: [
      'Explain the electrochemical principle of Kolbe electrolytic synthesis',
      'Formulate electrode half-reactions for preparing alkanes from sodium acetate',
      'Formulate electrode half-reactions for preparing alkenes from succinate salts',
      'Formulate electrode half-reactions for preparing alkynes from maleate salts'
    ],
    content: `### 14.6.1 Electrochemical Principle of Kolbe's Synthesis

In 1849, **Hermann Kolbe** established that electrolysis of a concentrated aqueous solution of the alkali metal salt (sodium or potassium) of a carboxylic acid results in oxidative decarboxylation at the anode, yielding hydrocarbons.

---

### 14.6.2 Preparation of Alkanes (from Monocarboxylates)

When a concentrated aqueous solution of sodium or potassium acetate is electrolyzed, **ethane** is liberated at the anode, while hydrogen gas and sodium hydroxide collect at the cathode:
$$\\\\mathrm{2CH_3COONa + 2H_2O \\\\xrightarrow{\\\\text{Electrolysis}} CH_3-CH_3\\\\uparrow + 2CO_2\\\\uparrow + 2NaOH + H_2\\\\uparrow}$$

#### Step-by-Step Mechanism:
1. **Electrolytic Ionization in Solution:**
   $$\\\\mathrm{2CH_3COONa \\\\rightleftharpoons 2CH_3COO^- + 2Na^+}$$
   $$\\\\mathrm{2H_2O \\\\rightleftharpoons 2H^+ + 2OH^-}$$
2. **Anodic Reactions (Oxidation & Decarboxylation):**
   * Acetate anions migrate to the anode and lose two electrons:
     $$\\\\mathrm{2CH_3COO^- - 2e^- \\\\rightarrow 2[CH_3COO^{\\\\bullet}] \\\\quad \\\\text{(Unstable Acetate Radicals)}}$$
   * The acetate radicals undergo spontaneous homolytic cleavage, eliminating carbon dioxide to yield methyl free radicals:
     $$\\\\mathrm{2[CH_3COO^{\\\\bullet}] \\\\rightarrow 2^{\\\\bullet}CH_3 + 2CO_2\\\\uparrow}$$
   * Two methyl radicals couple (dimerize) to form **ethane gas**:
     $$\\\\mathrm{^{\\\\bullet}CH_3 + ^{\\\\bullet}CH_3 \\\\rightarrow \\\\mathbf{CH_3-CH_3\\\\uparrow} \\\\quad \\\\text{(Anode Product)}}$$
3. **Cathodic Reactions (Reduction):**
   * Hydrogen ions ($\\\\mathrm{H^+}$) have a lower discharge potential than sodium ions ($\\\\mathrm{Na^+}$) and are preferentially discharged:
     $$\\\\mathrm{2H^+ + 2e^- \\\\rightarrow 2H^{\\\\bullet} \\\\rightarrow H_2\\\\uparrow \\\\quad \\\\text{(Cathode Product)}}$$
   * Sodium ions and hydroxide ions combine in solution to form sodium hydroxide ($\\\\mathrm{NaOH}$), making the solution alkaline.

---

### 14.6.3 Preparation of Alkenes (from Dicarboxylates / Succinates)

When an aqueous solution of **potassium or sodium succinate** (salt of a saturated dicarboxylic acid) is electrolyzed, **ethene** and carbon dioxide are obtained at the anode:
$$\\\\mathrm{CH_2COOK-CH_2COOK + 2H_2O \\\\xrightarrow{\\\\text{Electrolysis}} CH_2=CH_2\\\\uparrow + 2CO_2\\\\uparrow + 2KOH + H_2\\\\uparrow}$$

#### Step-by-Step Mechanism:
1. **Ionization:**
   $$\\\\mathrm{(CH_2COO^-)_2 + 2K^+ + 2H_2O \\\\rightleftharpoons (CH_2COO^-)_2 + 2K^+ + 2H^+ + 2OH^-}$$
2. **At Anode:**
   * Succinate dianion loses two electrons:
     $$\\\\mathrm{(CH_2COO^-)_2 - 2e^- \\\\rightarrow (CH_2COO^{\\\\bullet})_2}$$
   * Homolytic cleavage of both carboxyl groups eliminates two molecules of $\\\\mathrm{CO_2}$ and forms an ethylene diradical that immediately collapses into a double bond:
     $$\\\\mathrm{(CH_2COO^{\\\\bullet})_2 \\\\rightarrow [^{\\\\bullet}CH_2-CH_2^{\\\\bullet}] + 2CO_2\\\\uparrow \\\\rightarrow \\\\mathbf{CH_2=CH_2\\\\uparrow} + 2CO_2\\\\uparrow}$$
3. **At Cathode:**
   $$\\\\mathrm{2H^+ + 2e^- \\\\rightarrow H_2\\\\uparrow}$$

---

### 14.6.4 Preparation of Alkynes (from Unsaturated Dicarboxylates / Maleates)

When an aqueous solution of **potassium or sodium maleate** (salt of cis-butenedioic acid) or fumarate is electrolyzed, **ethyne (acetylene)** is produced at the anode:
$$\\\\mathrm{CHCOOK=CHCOOK + 2H_2O \\\\xrightarrow{\\\\text{Electrolysis}} CH\\\\equiv CH\\\\uparrow + 2CO_2\\\\uparrow + 2KOH + H_2\\\\uparrow}$$

#### Step-by-Step Mechanism:
1. **Ionization:**
   $$\\\\mathrm{(CHCOO^-)_2 + 2K^+ \\\\rightleftharpoons (CHCOO^-)_2 + 2K^+}$$
2. **At Anode:**
   * Maleate dianion loses two electrons:
     $$\\\\mathrm{(CHCOO^-)_2 - 2e^- \\\\rightarrow (CHCOO^{\\\\bullet})_2}$$
   * Homolytic loss of two $\\\\mathrm{CO_2}$ molecules forms an acetylenic intermediate that collapses into a carbon-carbon triple bond:
     $$\\\\mathrm{(CHCOO^{\\\\bullet})_2 \\\\rightarrow [^{\\\\bullet}CH=CH^{\\\\bullet}] + 2CO_2\\\\uparrow \\\\rightarrow \\\\mathbf{CH\\\\equiv CH\\\\uparrow} + 2CO_2\\\\uparrow}$$
3. **At Cathode:**
   $$\\\\mathrm{2H^+ + 2e^- \\\\rightarrow H_2\\\\uparrow}$$`
  }
];

export const CHEMISTRY_UNIT14_WORKED: ChemistryUnit14WorkedExample[] = [
  {
    id: 'u14-work-1',
    title: 'Worked Example 1: Regioselectivity in Alkyl Halide Dehydrohalogenation (Saytzeff Rule)',
    problem: 'Predict the major and minor organic products formed when 2-bromobutane is heated with concentrated alcoholic potassium hydroxide (KOH). State the rule governing this regioselectivity.',
    steps: [
      'Identify the structure of 2-bromobutane: $\\\\mathrm{CH_3-CH_2-CH(Br)-CH_3}$. The carbon bearing the bromine is C-2 (alpha carbon).',
      'Identify adjacent beta carbons: C-1 has three beta-hydrogens (-CH3), while C-3 has two beta-hydrogens (-CH2-).',
      'Elimination of H from C-1 and Br from C-2 yields but-1-ene: $\\\\mathrm{CH_3-CH_2-CH=CH_2}$.',
      'Elimination of H from C-3 and Br from C-2 yields but-2-ene: $\\\\mathrm{CH_3-CH=CH-CH_3}$.',
      'Apply Saytzeff rule: In dehydrohalogenation, hydrogen is preferentially lost from the adjacent carbon atom carrying fewer hydrogen atoms to give the more alkyl-substituted, more stable alkene.'
    ],
    result: 'Major Product: But-2-ene (81% yield, disubstituted alkene); Minor Product: But-1-ene (19% yield, monosubstituted alkene).',
    explanation: 'But-2-ene has two electron-releasing methyl groups attached to the doubly bonded carbons, offering six hyperconjugative alpha-hydrogens, whereas but-1-ene has only two hyperconjugative hydrogens.'
  },
  {
    id: 'u14-work-2',
    title: 'Worked Example 2: Markovnikov vs Anti-Markovnikov Addition to Propene',
    problem: 'Formulate the complete chemical equations and identify the major product when propene reacts with hydrogen bromide (HBr): (a) in the absence of peroxides, and (b) in the presence of benzoyl peroxide.',
    steps: [
      'In the absence of peroxides, addition proceeds via an ionic electrophilic mechanism following Markovnikov rule.',
      'Electrophilic attack by H+ generates the secondary carbocation $\\\\mathrm{CH_3-\\overset{+}{C}H-CH_3}$ (more stable than 1° carbocation). Attack by Br- yields 2-bromopropane as the major product.',
      'In the presence of benzoyl peroxide, addition proceeds via a free-radical mechanism (Kharasch effect).',
      'The Br• radical attacks the terminal carbon (C-1) to form the more stable secondary free radical $\\\\mathrm{CH_3-\\overset{\\\\bullet}{C}H-CH_2Br}$. Subsequent abstraction of H from HBr gives 1-bromopropane as the major product.'
    ],
    result: '(a) Without Peroxide: 2-Bromopropane (Major); (b) With Peroxide: 1-Bromopropane (Major).',
    explanation: 'Both pathways are governed by the relative stability of intermediates: 2° carbocation > 1° carbocation in ionic addition; 2° free radical > 1° free radical in peroxide addition.'
  },
  {
    id: 'u14-work-3',
    title: 'Worked Example 3: Structural Elucidation of Hydrocarbon by Ozonolysis',
    problem: 'An unknown alkene (A) of molecular formula C6H12 on ozonolysis followed by reductive cleavage with Zn/H2O yields equimolar amounts of propan-2-one (acetone) and propanal. Deduce the IUPAC name and structure of alkene (A).',
    steps: [
      'Write the carbonyl fragments with their oxygen atoms facing each other: $\\\\mathrm{(CH_3)_2C=O}$ (propan-2-one) and $\\\\mathrm{O=CH-CH_2-CH_3}$ (propanal).',
      'Remove both oxygen atoms and join the two carbonyl carbons with a carbon-carbon double bond: $\\\\mathrm{(CH_3)_2C=CH-CH_2-CH_3}$.',
      'Find the longest continuous carbon chain containing the double bond: 5 carbons (pentene). Number from the end closer to the double bond (left): C-2 has the double bond and a methyl substituent.'
    ],
    result: 'Structure: $\\\\mathrm{(CH_3)_2C=CH-CH_2-CH_3}$; IUPAC Name: 2-Methylpent-2-ene.',
    explanation: 'Reductive ozonolysis cleaves the C=C double bond cleanly without altering adjacent carbon skeletons, making it an invaluable diagnostic tool for locating double bonds.'
  },
  {
    id: 'u14-work-4',
    title: 'Worked Example 4: Identifying Terminal vs Non-Terminal Alkynes',
    problem: 'Two isomeric alkynes of formula C4H6 are contained in separate test tubes labeled A and B. Sample A produces a white precipitate with ammoniacal silver nitrate, while Sample B does not react. Identify A and B and write the balanced equation.',
    steps: [
      'Write the two possible structural isomers for alkyne C4H6: (1) But-1-yne: $\\\\mathrm{CH_3-CH_2-C\\\\equiv CH}$ (terminal alkyne); (2) But-2-yne: $\\\\mathrm{CH_3-C\\\\equiv C-CH_3}$ (non-terminal alkyne).',
      'Terminal alkynes possess an acidic hydrogen attached to an sp hybridized carbon ($50\\\\%\\\\text{ s-character}$), allowing replacement by Ag+ ions.',
      'Non-terminal alkynes lack an acidic hydrogen on the triple-bonded carbons and cannot react with Tollens reagent.',
      'Therefore, Sample A is but-1-yne, and Sample B is but-2-yne.'
    ],
    result: 'Sample A: But-1-yne ($\\\\mathrm{CH_3CH_2C\\\\equiv CH}$); Sample B: But-2-yne ($\\\\mathrm{CH_3C\\\\equiv CCH_3}$).',
    explanation: 'Balanced equation for Sample A: $\\\\mathrm{CH_3CH_2C\\\\equiv CH + [Ag(NH_3)_2]OH \\\\rightarrow CH_3CH_2C\\\\equiv CAg\\\\downarrow (white\\\\ ppt) + 2NH_3 + H_2O}$.'
  },
  {
    id: 'u14-work-5',
    title: 'Worked Example 5: Multistep Conversion of Methane to Ethyne',
    problem: 'Formulate a laboratory synthesis of ethyne (acetylene) starting from methane using standard laboratory reagents.',
    steps: [
      'Step 1 (Chlorination to Chloroform): React methane with excess chlorine under ultraviolet light: $\\\\mathrm{CH_4 + 3Cl_2 \\\\xrightarrow{h\\\\nu} CHCl_3 + 3HCl}$ (Trichloromethane / Chloroform).',
      'Step 2 (Dehalogenation with Silver Powder): Heat two molecules of chloroform with silver powder: $\\\\mathrm{2CHCl_3 + 6Ag \\\\xrightarrow{\\\\Delta} CH\\\\equiv CH\\\\uparrow + 6AgCl\\\\downarrow}$.',
      'Alternative Industrial Pyrolysis: Methane undergoes thermal cracking at $1500^{\\circ}\\\\text{C}$ in an electric arc: $\\\\mathrm{2CH_4 \\\\xrightarrow{1500^{\\circ}\\text{C}} C_2H_2 + 3H_2}$.'
    ],
    result: 'Synthesized Ethyne ($\\\\mathrm{CH\\\\equiv CH}$) via chloroform intermediate or electric-arc pyrolysis.',
    explanation: 'Heating haloforms with silver powder is a classic laboratory method for coupling one-carbon units into a two-carbon alkyne.'
  },
  {
    id: 'u14-work-6',
    title: 'Worked Example 6: Kolbe Electrolytic Synthesis Half-Reactions',
    problem: 'Write the complete electrode half-reactions (anode and cathode) for the Kolbe electrolytic preparation of ethane from an aqueous solution of sodium ethanoate (sodium acetate).',
    steps: [
      'Electrolyte Ionization: $\\\\mathrm{2CH_3COONa \\\\rightleftharpoons 2CH_3COO^- + 2Na^+}$.',
      'Anode Reaction (Oxidation): Acetate ions lose electrons to form acetate radicals: $\\\\mathrm{2CH_3COO^- - 2e^- \\\\rightarrow 2[CH_3COO^{\\\\bullet}]}$.',
      'Decarboxylation & Coupling: $\\\\mathrm{2[CH_3COO^{\\\\bullet}] \\\\rightarrow 2^{\\\\bullet}CH_3 + 2CO_2\\\\uparrow}$; then $\\\\mathrm{^{\\\\bullet}CH_3 + ^{\\\\bullet}CH_3 \\\\rightarrow CH_3-CH_3\\\\uparrow}$.',
      'Cathode Reaction (Reduction): $\\\\mathrm{2H_2O + 2e^- \\\\rightarrow H_2\\\\uparrow + 2OH^-}$; $\\\\mathrm{2Na^+ + 2OH^- \\\\rightarrow 2NaOH}$.'
    ],
    result: 'Anode Products: Ethane ($\\\\mathrm{C_2H_6}$) and Carbon Dioxide ($\\\\mathrm{CO_2}$); Cathode Products: Hydrogen ($\\\\mathrm{H_2}$) and Sodium Hydroxide ($\\\\mathrm{NaOH}$).',
    explanation: 'Ethane is formed at the anode via the coupling of two methyl free radicals produced by decarboxylation of acetate radicals.'
  }
];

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

export const CHEMISTRY_UNIT14_SHORT: ChemistryUnit14Question[] = [
  {
    sourceId: 'Textbook Page 639, Short Q1',
    question: 'How many isomers are there of the hydrocarbon C4H10? Write all possible isomers and write their IUPAC names.',
    answer: `**Isomers of Butane (C4H10):**
There are **two** structural chain isomers for the molecular formula $\\\\mathrm{C_4H_{10}}$ ($2^{4-4} + 1 = 2$):

1. **Continuous Straight Chain ($n$-Butane):**
   * **Condensed Structural Formula:** $\\\\mathrm{CH_3-CH_2-CH_2-CH_3}$
   * **Systematic IUPAC Name:** **Butane**
   * **Physical Property:** Boiling point = $-0.5^{\\circ}\\\\text{C}$

2. **Branched Chain (Isobutane):**
   * **Condensed Structural Formula:** $\\\\mathrm{CH_3-CH(CH_3)-CH_3}$
   * **Systematic IUPAC Name:** **2-Methylpropane**
   * **Physical Property:** Boiling point = $-11.7^{\\circ}\\\\text{C}$ (lower b.p. due to branching decreasing surface area and van der Waals attractions).`
  },
  {
    sourceId: 'Textbook Page 640, Short Q2',
    question: 'Suggest a possible reason why the peroxide effect is observed for HBr, but not for HCl or HI. Why is Wurtz reaction not a good method for preparing alkanes containing an odd number of carbon atoms? Explain with examples.',
    subparts: [
      {
        label: '(a)',
        prompt: 'Thermodynamic reason for the exclusivity of the peroxide effect to HBr:',
        answer: 'The peroxide effect operates via a free-radical chain mechanism consisting of two propagation steps: (1) addition of halogen radical to the double bond, and (2) hydrogen abstraction from HX by the resulting carbon radical. For HCl, the H-Cl bond is exceptionally strong (431 kJ/mol); alkoxy radicals cannot cleave it homolytically, making step 2 endothermically prohibitive. For HI, the H-I bond is weak (297 kJ/mol), but the resulting large iodine radicals (I•) lack sufficient energy to add across the double bond; instead, they preferentially dimerize into molecular iodine (2I• -> I2). Only for HBr (366 kJ/mol) are BOTH propagation steps exothermic, sustaining the chain reaction.'
      },
      {
        label: '(b)',
        prompt: 'Why Wurtz reaction is unsuitable for preparing odd-carbon alkanes:',
        answer: 'Preparing an odd-carbon alkane (such as propane, C3H8) requires coupling two different alkyl halides (e.g., chloromethane, CH3Cl, and chloroethane, CH3CH2Cl) with sodium metal. Because sodium reacts indiscriminately with both halides, three simultaneous coupling reactions occur: (1) CH3Cl + CH3Cl -> CH3-CH3 (Ethane, even); (2) CH3CH2Cl + CH3CH2Cl -> CH3CH2CH2CH3 (Butane, even); (3) CH3Cl + CH3CH2Cl -> CH3CH2CH3 (Propane, odd). This produces an inseparable ternary mixture of alkanes with very close boiling points, resulting in poor yields of the desired odd-carbon alkane.'
      }
    ]
  },
  {
    sourceId: 'Textbook Page 640, Short Q3',
    question: 'Give an example with a balanced chemical equation of each of the following organic transformations:',
    subparts: [
      {
        label: '(a)',
        prompt: 'Wurtz\'s reaction:',
        answer: 'Preparation of ethane from chloromethane: $$\\mathrm{2CH_3Cl + 2Na \\xrightarrow{\\text{dry ether} / \\Delta} CH_3-CH_3 + 2NaCl}$$'
      },
      {
        label: '(b)',
        prompt: 'Kolbe\'s electrolysis:',
        answer: 'Electrochemical preparation of ethane at the anode from aqueous sodium ethanoate: $$\\mathrm{2CH_3COONa + 2H_2O \\xrightarrow{\\text{electrolysis}} CH_3-CH_3\\uparrow + 2CO_2\\uparrow + 2NaOH + H_2\\uparrow}$$'
      },
      {
        label: '(c)',
        prompt: 'Decarboxylation reaction:',
        answer: 'Preparation of methane by heating anhydrous sodium ethanoate with soda-lime: $$\\mathrm{CH_3COONa + NaOH \\xrightarrow{CaO / \\Delta} CH_4\\uparrow + Na_2CO_3}$$'
      },
      {
        label: '(d)',
        prompt: 'Markovnikov\'s rule:',
        answer: 'Addition of hydrogen bromide to propene yielding 2-bromopropane as major product: $$\\mathrm{CH_3-CH=CH_2 + HBr \\longrightarrow CH_3-CH(Br)-CH_3 \\quad \\text{(2-Bromopropane)}}$$'
      },
      {
        label: '(e)',
        prompt: 'Dehydrohalogenation:',
        answer: 'Beta-elimination of chloroethane with hot alcoholic KOH to produce ethene: $$\\mathrm{CH_3-CH_2-Cl + alc.\\ KOH \\xrightarrow{\\Delta} CH_2=CH_2 + KCl + H_2O}$$'
      }
    ]
  },
  {
    sourceId: 'Textbook Page 640, Short Q4',
    question: 'Identify the following compounds P, Q, R, S and T in the following conditions in which reactants, conditions and products lie in the same row:\n* P + Alc. KOH --> Propene\n* But-1-ene + Q --> Propanal and methanal\n* Sodium propanoate + NaOH+CaO+heat --> R\n* Propyne + S --> Propan-2-one\n* T + Peroxide --> 1-chloropropane',
    answer: `**Identification of Compounds P, Q, R, S, and T:**

| Reactant(s) | Condition(s) | Product(s) | Identified Identity & Formula |
| :--- | :--- | :--- | :--- |
| **P** | Alc. KOH, $\\\\Delta$ | Propene | **P = 1-Chloropropane or 2-Chloropropane** ($\\\\mathrm{CH_3CH_2CH_2Cl}$ or $\\\\mathrm{CH_3CH(Cl)CH_3}$) |
| But-1-ene | **Q** | Propanal + methanal | **Q = Ozonolysis followed by reductive cleavage** ($\\\\mathrm{O_3}$ followed by $\\\\mathrm{Zn / H_2O}$) |
| Sodium propanoate | $\\\\mathrm{NaOH + CaO + \\\\Delta}$ | **R** | **R = Ethane** ($\\\\mathrm{CH_3-CH_3}$) |
| Propyne | **S** | Propan-2-one | **S = $1\\\\%\\\\ \\\\mathrm{HgSO_4} + 40\\\\%\\\\ \\\\mathrm{H_2SO_4}$ at $60^{\\circ}\\\\text{C}$** |
| **T** | Peroxide | 1-chloropropane | **T = Propene + HCl** (Note: Textbook includes this conceptual check to confirm that the peroxide effect fails for HCl, yielding 2-chloropropane in reality; for anti-Markovnikov halogenation, $\\\\mathrm{HBr}$ is required). |`
  },
  {
    sourceId: 'Textbook Page 640, Short Q5',
    question: 'Convert methane into ethyne.',
    answer: `**Multistep Laboratory Conversion of Methane into Ethyne:**

1. **Step 1: Chlorination of Methane to Trichloromethane (Chloroform):**
   React methane with excess chlorine under ultraviolet light:
   $$\\\\mathrm{CH_4 + 3Cl_2 \\\\xrightarrow{h\\\\nu} CHCl_3 + 3HCl \\\\quad \\\\text{(Chloroform)}}$$

2. **Step 2: Dehalogenation of Chloroform with Silver Powder:**
   Heat chloroform with finely divided silver powder:
   $$\\\\mathrm{2CHCl_3 + 6Ag \\\\xrightarrow{\\\\Delta} CH\\\\equiv CH\\\\uparrow + 6AgCl\\\\downarrow \\\\quad \\\\text{(Ethyne / Acetylene)}}$$

*(Alternative Industrial Process: Direct high-temperature electric-arc pyrolysis of methane at $1500^{\\circ}\\\\text{C}$ with rapid water quenching: $2\\\\mathrm{CH_4} \\\\xrightarrow{1500^{\\circ}\\\\text{C}} \\\\mathrm{C_2H_2} + 3\\\\mathrm{H_2}$).*`
  },
  {
    sourceId: 'Textbook Page 640, Short Q6',
    question: 'Two containers contain but-2-ene and octane. How do you recognize the presence of these compounds by a chemical test? Explain with a chemical equation.',
    answer: `**Chemical Differentiation Protocol:**

To distinguish between **but-2-ene** (unsaturated alkene) and **octane** (saturated alkane), perform the **Bromine Water Test** or **Baeyer\'s Test**:

* **Bromine in $\\\\mathrm{CCl_4}$ Test:**
  * Take $2\\\\text{ mL}$ of each liquid in separate test tubes and add a few drops of reddish-brown $5\\\\%\\\\ \\\\mathrm{Br_2 / CCl_4}$ solution in the dark.
  * **Observation for But-2-ene:** The reddish-brown colour is **rapidly discharged**, forming colourless 2,3-dibromobutane:
    $$\\\\mathrm{CH_3-CH=CH-CH_3 + \\\\underset{\\\\text{Reddish-brown}}{Br_2} \\\\xrightarrow{CCl_4} \\\\underset{\\\\text{2,3-Dibromobutane (Colourless)}}{CH_3-CH(Br)-CH(Br)-CH_3}}$$
  * **Observation for Octane:** No reaction occurs at room temperature in the dark; the **reddish-brown bromine colour persists unchanged**.

* **Baeyer\'s Test:** But-2-ene rapidly decolourizes cold dilute alkaline $\\\\mathrm{KMnO_4}$ solution with formation of a brown precipitate of $\\\\mathrm{MnO_2}$, while octane leaves the purple solution unchanged.`
  },
  {
    sourceId: 'Textbook Page 640, Short Q7',
    question: 'Differentiate between examples of each:\n(a) Wurtz\'s reaction and decarboxylation reaction\n(b) Markovnikov\'s rule and anti-markovnikov\'s rule\n(c) Olefins and paraffin',
    subparts: [
      {
        label: '(a)',
        prompt: 'Wurtz\'s reaction vs Decarboxylation reaction:',
        answer: 'Wurtz reaction is a coupling reaction where an alkyl halide is heated with sodium in dry ether to yield an alkane with DOUBLE the carbon count (chain lengthening, e.g., 2CH3Cl + 2Na -> CH3-CH3 + 2NaCl). Decarboxylation is an elimination reaction where a sodium carboxylate is heated with soda-lime to yield an alkane with ONE LESS carbon atom (chain shortening, e.g., CH3COONa + NaOH -> CH4 + Na2CO3).'
      },
      {
        label: '(b)',
        prompt: 'Markovnikov\'s rule vs Anti-Markovnikov\'s rule:',
        answer: 'In Markovnikov addition of unsymmetrical HX to an unsymmetrical alkene, the negative part (X-) adds to the double-bonded carbon bearing fewer hydrogen atoms via a stable carbocation intermediate (e.g., propene + HBr -> 2-bromopropane). In Anti-Markovnikov addition (peroxide effect), HBr adds in the presence of organic peroxides via free radicals such that the halogen adds to the carbon bearing more hydrogen atoms (e.g., propene + HBr + peroxide -> 1-bromopropane).'
      },
      {
        label: '(c)',
        prompt: 'Olefins vs Paraffins:',
        answer: 'Paraffins (alkanes, CnH2n+2) are open-chain saturated hydrocarbons containing only single sigma bonds (sp3 hybridized, 109.5°); they have little chemical affinity and undergo substitution reactions only. Olefins (alkenes, CnH2n) are unsaturated hydrocarbons containing a carbon-carbon double bond (sp2 hybridized, 120°, one sigma and one pi bond); they are reactive and undergo electrophilic addition reactions.'
      }
    ]
  },
  {
    sourceId: 'Textbook Page 640, Short Q8',
    question: 'What product would you obtain by the ozonolysis of following compounds followed by Zn/H2O reductive cleavage?\n(a) Ethene\n(b) Propene\n(c) But-2-ene\n(d) 2-methyl but-2-ene\n(e) 2,3-dimethyl but-2-ene',
    subparts: [
      {
        label: '(a)',
        prompt: 'Ethene (CH2=CH2):',
        answer: 'Yields two moles of formaldehyde (methanal): $$\\mathrm{CH_2=CH_2 + O_3 \\xrightarrow{Zn/H_2O} 2HCHO + H_2O_2}$$'
      },
      {
        label: '(b)',
        prompt: 'Propene (CH3-CH=CH2):',
        answer: 'Yields one mole of acetaldehyde (ethanal) and one mole of formaldehyde (methanal): $$\\mathrm{CH_3-CH=CH_2 + O_3 \\xrightarrow{Zn/H_2O} CH_3CHO + HCHO + H_2O_2}$$'
      },
      {
        label: '(c)',
        prompt: 'But-2-ene (CH3-CH=CH-CH3):',
        answer: 'Yields two moles of acetaldehyde (ethanal): $$\\mathrm{CH_3-CH=CH-CH_3 + O_3 \\xrightarrow{Zn/H_2O} 2CH_3CHO + H_2O_2}$$'
      },
      {
        label: '(d)',
        prompt: '2-Methylbut-2-ene ((CH3)2C=CH-CH3):',
        answer: 'Yields one mole of propan-2-one (acetone) and one mole of acetaldehyde (ethanal): $$\\mathrm{(CH_3)_2C=CH-CH_3 + O_3 \\xrightarrow{Zn/H_2O} CH_3COCH_3 + CH_3CHO + H_2O_2}$$'
      },
      {
        label: '(e)',
        prompt: '2,3-Dimethylbut-2-ene ((CH3)2C=C(CH3)2):',
        answer: 'Yields two moles of propan-2-one (acetone): $$\\mathrm{(CH_3)_2C=C(CH_3)_2 + O_3 \\xrightarrow{Zn/H_2O} 2CH_3COCH_3 + H_2O_2}$$'
      }
    ]
  },
  {
    sourceId: 'Textbook Page 640, Short Q9',
    question: 'Addition reaction is impossible in alkanes and it is possible in alkenes and alkynes, but substitution reaction is possible in alkanes, explain with an example of each.',
    answer: `**Structural and Electronic Rationale:**

1. **Why Addition is Impossible in Alkanes:**
   * In alkanes, every carbon atom is $sp^3$ hybridized and forms four strong, localized single $\\\\sigma$-bonds with tetrahedral geometry ($109.5^{\\circ}$).
   * All bonding valencies are fully saturated; there are no unshared electrons or exposed $\\\\pi$-orbitals. Adding atoms would require exceeding carbon\'s octet, which is energetically forbidden.
   * Alkanes can react only by displacing an existing hydrogen atom (**substitution**):
     $$\\\\mathrm{CH_4 + Cl_2 \\\\xrightarrow{h\\\\nu} CH_3Cl + HCl \\\\quad \\\\text{(Substitution Reaction)}}$$

2. **Why Addition is Favorable in Alkenes and Alkynes:**
   * Alkenes contain a $\\\\mathrm{C=C}$ double bond ($sp^2$) with one weak lateral $\\\\pi$-bond ($264\\\\text{ kJ mol}^{-1}$); alkynes contain a $\\\\mathrm{C\\\\equiv C}$ triple bond ($sp$) with two weak $\\\\pi$-bonds.
   * The $\\\\pi$-electron clouds are exposed above and below the plane of the nuclei, making them readily accessible to attacking electrophiles.
   * Adding reagents breaks the weaker $\\\\pi$-bonds to form stronger, energetically more stable $\\\\sigma$-bonds ($348\\\\text{ kJ mol}^{-1}$), making addition highly exothermic:
     $$\\\\mathrm{CH_2=CH_2 + Br_2 \\\\xrightarrow{CCl_4} CH_2Br-CH_2Br \\\\quad \\\\text{(Addition Reaction)}}$$`
  },
  {
    sourceId: 'Textbook Page 640, Short Q10',
    question: 'CH3CH3, CH2=CH2 and CH≡CH, among these three compounds which one is most acidic? Explain with examples.',
    answer: `**Acidity Comparison: Ethane vs Ethene vs Ethyne:**

Among the three hydrocarbons, **ethyne ($\\\\mathrm{CH\\\\equiv CH}$) is the most acidic**.
$$\\\\mathbf{CH\\\\equiv CH > CH_2=CH_2 > CH_3-CH_3}$$

**Scientific Explanation Based on Hybridization:**
1. In ethyne, the carbon atoms are **$sp$ hybridized** with **$50\\\\%\\\\text{ s-character}$**.
2. In ethene, the carbon atoms are **$sp^2$ hybridized** with **$33.3\\\\%\\\\text{ s-character}$**.
3. In ethane, the carbon atoms are **$sp^3$ hybridized** with **$25\\\\%\\\\text{ s-character}$**.

Because an $s$-orbital is spherical and penetrates closer to the atomic nucleus than a $p$-orbital, an increase in $\% s$-character pulls bonding electron pairs tighter toward the carbon nucleus, significantly increasing carbon\'s electronegativity:
$$\\\\text{Electronegativity: } C(sp) > C(sp^2) > C(sp^3)$$
Consequently, the $\\\\mathrm{C-H}$ bond in ethyne is strongly polarized, allowing the hydrogen to be abstracted as a proton ($\\\\mathrm{H^+}$) by strong bases. The conjugate base (acetylide anion, $\\\\mathrm{HC\\\\equiv C^-}$) is stabilized by housing the negative charge in an $sp$ orbital close to the nucleus.

**Experimental Proof:**
Ethyne reacts with metallic sodium to evolve hydrogen gas, whereas ethane and ethene do not react:
$$\\\\mathrm{2CH\\\\equiv CH + 2Na \\\\xrightarrow{\\\\text{liq. } NH_3} 2HC\\\\equiv C^-Na^+ + H_2\\\\uparrow}$$`
  },
  {
    sourceId: 'Textbook Page 640, Short Q11',
    question: 'Draw the orbital structures of methane, ethene and ethyne. Also mention the number and nature of bonds formed between carbon-carbon atoms on them.',
    answer: `**Orbital Structures and Bond Nature Analysis:**

1. **Methane ($\\\\mathrm{CH_4}$):**
   * **Hybridization:** $sp^3$ hybridized carbon with tetrahedral geometry ($109.5^{\\circ}$).
   * **Carbon-Carbon Bonds:** None (single carbon atom).
   * **Bonds:** Four equivalent $\\\\sigma$-bonds formed by axial overlap of carbon $sp^3$ hybrid orbitals with hydrogen $1s$ orbitals ($\\\\mathrm{C_{sp^3}-H_{1s}}$).

2. **Ethene ($\\\\mathrm{C_2H_4}$):**
   * **Hybridization:** Both carbons are $sp^2$ hybridized with trigonal planar geometry ($120^{\\circ}$).
   * **Carbon-Carbon Bonds:** **One $\\\\sigma$-bond** (axial overlap of $\\\\mathrm{C_{sp^2}-C_{sp^2}}$) and **one $\\\\pi$-bond** (sidewise lateral overlap of unhybridized $2p_z$ orbitals).
   * **Carbon-Hydrogen Bonds:** Four $\\\\sigma$-bonds ($\\\\mathrm{C_{sp^2}-H_{1s}}$).

3. **Ethyne ($\\\\mathrm{C_2H_2}$):**
   * **Hybridization:** Both carbons are $sp$ hybridized with linear cylindrical geometry ($180^{\\circ}$).
   * **Carbon-Carbon Bonds:** **One $\\\\sigma$-bond** (axial overlap of $\\\\mathrm{C_{sp}-C_{sp}}$) and **two mutually perpendicular $\\\\pi$-bonds** (lateral overlap of unhybridized $2p_y-2p_y$ and $2p_z-2p_z$ orbitals).
   * **Carbon-Hydrogen Bonds:** Two $\\\\sigma$-bonds ($\\\\mathrm{C_{sp}-H_{1s}}$).`
  }
];

export const CHEMISTRY_UNIT14_LONG: ChemistryUnit14Question[] = [
  {
    sourceId: 'Textbook Page 641, Long Q1',
    question: 'Alkanes are saturated hydrocarbons. How do we confirm this? Explain with examples. Alkanes are less acidic than that of alkynes, how do you elaborate this statement? What product would you obtain when ethane is under nitration and sulphonation individually? Explain with suitable examples.',
    answer: `**Comprehensive Evaluation:**

1. **Confirmation of Saturation in Alkanes:**
   * Saturated hydrocarbons contain only single sigma ($\\\\sigma$) bonds; carbon has utilized all four covalent valencies to bond with surrounding atoms.
   * **Chemical Confirmation:** When an alkane (such as $n$-hexane or octane) is mixed with bromine in carbon tetrachloride ($\\\\mathrm{Br_2 / CCl_4}$) or alkaline potassium permanganate ($\\\\mathrm{KMnO_4}$ / Baeyer\'s reagent) in the dark, **no decolourization occurs**. Saturated alkanes do not give addition reactions.
   * They undergo substitution reactions exclusively under energetic conditions (heat or light):
     $$\\\\mathrm{CH_4 + Cl_2 \\\\xrightarrow{h\\\\nu} CH_3Cl + HCl}$$

2. **Why Alkanes are Less Acidic than Alkynes:**
   * In alkanes (ethane, $\\\\mathrm{CH_3-CH_3}$), carbon is **$sp^3$ hybridized** with only **$25\\\\%\\\\text{ s-character}$**. The bonding electrons are distant from the carbon nucleus, making the $\\\\mathrm{C-H}$ bond non-polar and release of $\\\\mathrm{H^+}$ virtually impossible ($pK_a \\\\approx 50$).
   * In terminal alkynes (ethyne, $\\\\mathrm{CH\\\\equiv CH}$), carbon is **$sp$ hybridized** with **$50\\\\%\\\\text{ s-character}$**. The higher $s$-character increases the electronegativity of carbon, pulling electron density away from hydrogen, stabilizing the resulting acetylide conjugate base ($pK_a \\\\approx 25$).
   * Therefore, alkynes react with bases like sodium metal ($\\\\mathrm{2C_2H_2 + 2Na \\\\rightarrow 2C_2HNa + H_2\\\\uparrow}$), whereas alkanes are completely unreactive.

3. **Nitration and Sulphonation of Ethane:**
   * **Nitration of Ethane:** Ethane reacts with fuming concentrated nitric acid in the vapour phase at $400\\text{--}450^{\\circ}\\\\text{C}$. The primary reaction yields nitroethane, along with nitromethane produced by thermal $\\\\mathrm{C-C}$ bond cleavage:
     $$\\\\mathrm{CH_3-CH_3 + HNO_3 \\\\xrightarrow{450^{\\circ}\\text{C}} \\\\underset{\\\\text{Nitroethane (Major)}}{CH_3-CH_2NO_2} + \\\\underset{\\\\text{Nitromethane (Minor)}}{CH_3-NO_2} + H_2O}$$
   * **Sulphonation of Ethane:** When heated with fuming sulphuric acid ($\\\\mathrm{H_2SO_4 + SO_3}$), ethane undergoes substitution of a hydrogen atom by a sulphonic acid group ($-\\\\mathrm{SO_3H}$):
     $$\\\\mathrm{CH_3-CH_3 + \\\\text{conc. } H_2SO_4(SO_3) \\\\xrightarrow{\\\\Delta} \\\\underset{\\\\text{Ethanesulphonic acid}}{CH_3-CH_2-SO_3H} + H_2O}$$`
  },
  {
    sourceId: 'Textbook Page 641, Long Q2',
    question: 'Compare any three physical and any five chemical properties of alkane, alkene and alkynes.',
    answer: `**Comparative Analysis of Hydrocarbon Classes:**

### Part A: Comparison of Three Physical Properties:
| Physical Property | Alkanes (e.g., Ethane) | Alkenes (e.g., Ethene) | Alkynes (e.g., Ethyne) |
| :--- | :--- | :--- | :--- |
| **1. Physical State at 25 °C** | $\\\\mathrm{C_1\\text{--}C_4}$ are colourless gases; $\\\\mathrm{C_5\\text{--}C_{17}}$ are liquids; $\\\\ge \\\\mathrm{C_{18}}$ are waxy solids | $\\\\mathrm{C_2\\text{--}C_4}$ are gases; $\\\\mathrm{C_5\\text{--}C_{15}}$ are liquids; $\\\\ge \\\\mathrm{C_{16}}$ are solids | $\\\\mathrm{C_2\\text{--}C_4}$ are gases; $\\\\mathrm{C_5\\text{--}C_{12}}$ are liquids; $\\\\ge \\\\mathrm{C_{13}}$ are solids |
| **2. Solubility in Water & Polarity** | Non-polar; completely insoluble in water; soluble in petrol, ether, benzene | Insoluble in polar water; soluble in organic solvents | Slightly more soluble in water due to $sp$ polarization; soluble in acetone and benzene |
| **3. Density Relative to Water** | Density $< 0.8\\\\text{ g cm}^{-3}$; all alkanes float on water | Slightly denser than alkanes but still lighter than water | Denser than alkanes and alkenes of corresponding carbon count |

---

### Part B: Comparison of Five Chemical Properties:
| Chemical Reaction | Alkanes (Paraffins) | Alkenes (Olefins) | Alkynes (Acetylenes) |
| :--- | :--- | :--- | :--- |
| **1. Bromine Water ($\\\\mathrm{Br_2/CCl_4}$)** | **No reaction** in the dark; reddish-brown colour persists | **Decolourizes rapidly** to give colourless dibromoalkane | **Decolourizes in two stages** to give colourless tetrabromoalkane |
| **2. Baeyer\'s Reagent (alk. $\\\\mathrm{KMnO_4}$)** | **No reaction**; purple colour remains unchanged | **Decolourizes purple colour**, forming dark brown $\\\\mathrm{MnO_2}$ ppt and vicinal glycol | **Decolourizes purple colour**, forming carboxylic acids (oxalic acid) and $\\\\mathrm{MnO_2}$ ppt |
| **3. Addition of Hydrogen ($\\\\mathrm{H_2 / Ni}$)** | **No reaction** (already fully saturated) | Adds one mole of $\\\\mathrm{H_2}$ at $200^{\\circ}\\\\text{C}$ to yield alkane | Adds two moles of $\\\\mathrm{H_2}$ in two stages to yield alkane |
| **4. Action with Ammoniacal $\\\\mathrm{AgNO_3}$** | **No reaction** | **No reaction** | **Forms white precipitate of disilver acetylide** ($\\\\mathrm{AgC\\\\equiv CAg\\\\downarrow}$) |
| **5. Action with Halogens in Sunlight** | Undergoes **free-radical substitution** ($\\\\mathrm{CH_4 + Cl_2 \\\\rightarrow CH_3Cl + HCl}$) | Undergoes rapid **electrophilic addition** ($\\\\mathrm{CH_2=CH_2 + Cl_2 \\\\rightarrow CH_2Cl-CH_2Cl}$) | Undergoes two-step **electrophilic addition** to form tetrahaloalkanes |`
  },
  {
    sourceId: 'Textbook Page 641, Long Q3',
    question: 'Study the following table in which three requirements for a complete chemical reaction are given. Write the structure and name of P, Q, R, S, T, U, V, W:\n* P + Na/dry ether/heat --> CH3CH2CH2CH3\n* CH2=CH2 + Q --> CH3-CH3\n* CH3-CH2Cl + alc.KOH --> R\n* S + HgSO4/H+ --> CH3CHO\n* CH3CH2OH + T --> CH2=CH2\n* CH≡CH + Na/NH4OH --> U\n* V + HCl --> CH3CHClCH3\n* W + NaOH/CaO --> CH4',
    answer: `**Deduction of Reaction Intermediates (P through W):**

| Reactants | Conditions | Products | Structure & Systematic IUPAC Name |
| :--- | :--- | :--- | :--- |
| **P** | $\\\\mathrm{Na / dry\\\\ ether / \\\\Delta}$ | $\\\\mathrm{CH_3CH_2CH_2CH_3}$ | **P = Chloroethane ($\\\\mathrm{CH_3-CH_2Cl}$)** (Wurtz coupling of two ethyl units) |
| $\\\\mathrm{CH_2=CH_2}$ | **Q** | $\\\\mathrm{CH_3-CH_3}$ | **Q = $\\\\mathrm{H_2 / Ni}$ at $200\\text{--}300^{\\circ}\\\\text{C}$** (Catalytic hydrogenation) |
| $\\\\mathrm{CH_3-CH_2Cl}$ | $\\\\mathrm{alc.\\\\ KOH}$ | **R** | **R = Ethene ($\\\\mathrm{CH_2=CH_2}$)** (Dehydrohalogenation elimination) |
| **S** | $\\\\mathrm{HgSO_4 / H^+}$ | $\\\\mathrm{CH_3CHO}$ | **S = Ethyne / Acetylene ($\\\\mathrm{CH\\\\equiv CH}$)** (Acid-catalyzed hydration) |
| $\\\\mathrm{CH_3CH_2OH}$ | **T** | $\\\\mathrm{CH_2=CH_2}$ | **T = Concentrated $\\\\mathrm{H_2SO_4}$ at $160\\text{--}170^{\\circ}\\\\text{C}$** (or $\\\\mathrm{Al_2O_3}$ at $400^{\\circ}\\\\text{C}$) |
| $\\\\mathrm{CH\\\\equiv CH}$ | $\\\\mathrm{Na / liq.\\\\ NH_3}$ | **U** | **U = Monosodium acetylide ($\\\\mathrm{HC\\\\equiv C^-Na^+}$)** (Salt of acidic terminal alkyne) |
| **V** | $\\\\mathrm{HCl}$ | $\\\\mathrm{CH_3CHClCH_3}$ | **V = Propene ($\\\\mathrm{CH_3-CH=CH_2}$)** (Markovnikov electrophilic addition) |
| **W** | $\\\\mathrm{NaOH / CaO}$ | $\\\\mathrm{CH_4}$ | **W = Sodium ethanoate / Sodium acetate ($\\\\mathrm{CH_3COONa}$)** (Decarboxylation) |`
  },
  {
    sourceId: 'Textbook Page 641, Long Q4',
    question: 'Convert methane into ethene.',
    answer: `**Multistep Synthesis of Ethene from Methane:**

To convert methane (one-carbon saturated alkane) into ethene (two-carbon unsaturated alkene), use the following 4-step sequence:

1. **Step 1: Free-Radical Monochlorination of Methane:**
   Treat methane with chlorine in diffused sunlight to yield chloromethane:
   $$\\\\mathrm{CH_4 + Cl_2 \\\\xrightarrow{\\\\text{diffused sunlight}} CH_3Cl + HCl \\\\quad \\\\text{(Chloromethane)}}$$

2. **Step 2: Wurtz Reaction to Step-Up Carbon Chain:**
   Heat chloromethane with metallic sodium in dry ether to synthesize ethane:
   $$\\\\mathrm{2CH_3Cl + 2Na \\\\xrightarrow{\\\\text{dry ether} / \\\\Delta} CH_3-CH_3 + 2NaCl \\\\quad \\\\text{(Ethane)}}$$

3. **Step 3: Monochlorination of Ethane:**
   React ethane with chlorine in the presence of light to form chloroethane:
   $$\\\\mathrm{CH_3-CH_3 + Cl_2 \\\\xrightarrow{h\\\\nu} CH_3-CH_2Cl + HCl \\\\quad \\\\text{(Chloroethane)}}$$

4. **Step 4: Dehydrohalogenation of Chloroethane:**
   Boil chloroethane with alcoholic potassium hydroxide ($\\\\beta$-elimination) to produce ethene:
   $$\\\\mathrm{CH_3-CH_2Cl + \\\\text{alc. } KOH \\\\xrightarrow{\\\\Delta} \\\\mathbf{CH_2=CH_2} + KCl + H_2O \\\\quad \\\\text{(Ethene)}}$$`
  },
  {
    sourceId: 'Textbook Page 641, Long Q5',
    question: 'What happens when:\n(a) Ethane is treated with iodine?\n(b) Ethane is treated with concentrated nitric acid?\n(c) Ethane is treated with concentrated sulphuric acid?\n(d) Chloroethane is heated with sodium metal in presence of dry ether?\n(e) Ethylene is heated with hydrogen in presence of nickel?\n(f) Ethane is combusted with air?\n(g) Sodium acetate is heated with soda-lime?\n(h) Chloroethane is heated with zinc and HCl?',
    subparts: [
      {
        label: '(a)',
        prompt: 'Ethane is treated with iodine:',
        answer: 'Ethane reacts reversibly with iodine to form iodoethane and hydrogen iodide: $$\\mathrm{C_2H_6 + I_2 \\rightleftharpoons C_2H_5I + HI}$$. Because HI is a powerful reducing agent that reduces iodoethane back to ethane, the reaction must be carried out in the presence of an oxidizing agent (such as HNO3 or HIO3) to destroy HI as it forms.'
      },
      {
        label: '(b)',
        prompt: 'Ethane is treated with concentrated nitric acid:',
        answer: 'When ethane vapour is heated with concentrated nitric acid at 400–450°C (vapour-phase nitration), a hydrogen atom is replaced by a nitro group (-NO2) to form nitroethane, along with minor nitromethane from C-C cleavage: $$\\mathrm{CH_3-CH_3 + HNO_3 \\xrightarrow{450^{\\circ}\\text{C}} CH_3-CH_2NO_2 + H_2O}$$'
      },
      {
        label: '(c)',
        prompt: 'Ethane is treated with concentrated sulphuric acid:',
        answer: 'When ethane is heated with fuming concentrated sulphuric acid (containing dissolved SO3), it undergoes sulphonation to yield ethanesulphonic acid: $$\\mathrm{CH_3-CH_3 + \\text{conc. } H_2SO_4(SO_3) \\xrightarrow{\\Delta} CH_3-CH_2-SO_3H + H_2O}$$'
      },
      {
        label: '(d)',
        prompt: 'Chloroethane is heated with sodium metal in presence of dry ether:',
        answer: 'Two molecules of chloroethane couple via Wurtz reaction to double the carbon chain, producing n-butane and sodium chloride: $$\\mathrm{2CH_3CH_2Cl + 2Na \\xrightarrow{\\text{dry ether} / \\Delta} CH_3-CH_2-CH_2-CH_3 + 2NaCl}$$'
      },
      {
        label: '(e)',
        prompt: 'Ethylene is heated with hydrogen in presence of nickel:',
        answer: 'Ethylene undergoes catalytic hydrogenation (Sabatier-Senderens reaction) across its double bond at 200–300°C to form ethane: $$\\mathrm{CH_2=CH_2 + H_2 \\xrightarrow{Ni / 200\\text{--}300^{\\circ}\\text{C}} CH_3-CH_3}$$'
      },
      {
        label: '(f)',
        prompt: 'Ethane is combusted with air:',
        answer: 'Ethane burns completely in excess oxygen with a clean blue flame, releasing carbon dioxide, water vapour, and high thermal energy: $$\\mathrm{2C_2H_6 + 7O_2 \\xrightarrow{\\Delta} 4CO_2 + 6H_2O + \\text{energy}}$$'
      },
      {
        label: '(g)',
        prompt: 'Sodium acetate is heated with soda-lime:',
        answer: 'Sodium acetate (sodium ethanoate) undergoes Dumas decarboxylation when heated with soda-lime (NaOH + CaO in 3:1 ratio), eliminating sodium carbonate to yield methane gas: $$\\mathrm{CH_3COONa + NaOH \\xrightarrow{CaO / \\Delta} CH_4\\uparrow + Na_2CO_3}$$'
      },
      {
        label: '(h)',
        prompt: 'Chloroethane is heated with zinc and HCl:',
        answer: 'Zinc and dilute hydrochloric acid generate active nascent hydrogen [H], which reduces chloroethane to ethane: $$\\mathrm{CH_3-CH_2-Cl + 2[H] \\xrightarrow{Zn + HCl} CH_3-CH_3 + HCl}$$'
      }
    ]
  }
];

export const CHEMISTRY_UNIT14_ACTIVITIES: ChemistryUnit14Activity[] = [
  {
    id: 'u14-act-1',
    title: 'Textbook Project Work (Page 642): Daily-Life Hydrocarbons Survey',
    type: 'project',
    aim: 'Compile a systematic survey table of 10 real-world alkanes, alkenes, and alkynes encountered in daily life, documenting their chemical formulas, hydrocarbon class, and practical domestic or industrial applications.',
    procedure: [
      'Research domestic and commercial fuels, polymer precursors, ripening agents, and industrial solvents using chemistry reference databases.',
      'Classify each hydrocarbon systematically into saturated alkane (paraffin), alkene (olefin), or alkyne (acetylene).',
      'Record systematic molecular and condensed structural formulas.',
      'Document primary consumer, commercial, and laboratory applications in tabular format.'
    ],
    observations: `| S.N. | Name of the Compound | Chemical Formula | Hydrocarbon Class | Real-World Practical Application |
| :---: | :--- | :--- | :--- | :--- |
| **1** | **Methane** | $\\\\mathrm{CH_4}$ | Alkane | Primary component (60–70%) of domestic **biogas (gobar gas)** and compressed natural gas (CNG) used for clean municipal cooking and transit. |
| **2** | **Propane** | $\\\\mathrm{C_3H_8}$ | Alkane | Major fuel constituent of Liquefied Petroleum Gas (**LPG cylinders**) for household cooking and portable outdoor heaters. |
| **3** | **Butane** | $\\\\mathrm{C_4H_{10}}$ | Alkane | Liquefied fuel used in **cigarette lighters**, portable camping stoves, and propellant in aerosol spray cans. |
| **4** | **Octane** | $\\\\mathrm{C_8H_{18}}$ | Alkane | Key constituent of commercial **petrol (gasoline)**; standard reference for octane rating (anti-knock property in internal combustion engines). |
| **5** | **Paraffin Wax** | $\\\\mathrm{C_{20}\\text{--}C_{40}}$ | Alkane | Solid waxy alkane mixture used in making **candles**, vaseline petroleum jelly, wax paper, and waterproof coatings. |
| **6** | **Ethene (Ethylene)** | $\\\\mathrm{C_2H_4}$ | Alkene | Natural plant hormone used for **artificial ripening of green fruits** (bananas, mangoes) and industrial monomer for **polyethylene plastic bags**. |
| **7** | **Propene (Propylene)** | $\\\\mathrm{C_3H_6}$ | Alkene | Industrial monomer polymerized into **polypropylene plastic** used for laboratory containers, thermal ropes, and automotive bumpers. |
| **8** | **Buta-1,3-diene** | $\\\\mathrm{C_4H_6}$ | Alkene (Diene) | Synthetic monomer copolymerized with styrene to produce **Buna-S synthetic rubber** for vehicle tires and shoe soles. |
| **9** | **Ethyne (Acetylene)** | $\\\\mathrm{C_2H_2}$ | Alkyne | Burned with oxygen in **oxy-acetylene torches** generating intense $3000^{\\circ}\\\\text{C}$ flames for cutting and welding steel. |
| **10** | **Propyne (Methylacetylene)** | $\\\\mathrm{C_3H_4}$ | Alkyne | High-energy fuel component of **MAPP gas** used in high-temperature metal brazing and refrigeration pipe soldering. |`,
    safetyNote: 'All low-molecular-weight hydrocarbons are highly flammable. Keep cylinders away from open sparks, ensure proper ventilation, and store under approved pressure conditions.'
  }
];

export const CHEMISTRY_UNIT14_IMPORTANT: ChemistryUnit14Question[] = [
  {
    sourceId: 'NEB Board High-Yield Question 1',
    important: true,
    question: 'Explain the mechanism of addition of HBr to propene in the presence of organic peroxides. Why does the peroxide effect fail for HCl and HI?',
    answer: `**Peroxide Effect Mechanism and Halogen Acid Specificity:**

1. **Free-Radical Chain Mechanism:**
   * **Initiation:** Organic peroxide undergoes homolytic cleavage to generate alkoxy radicals, which abstract hydrogen from HBr:
     $$\\\\mathrm{R-O-O-R \\\\xrightarrow{\\\\Delta} 2RO^{\\\\bullet}}$$
     $$\\\\mathrm{RO^{\\\\bullet} + HBr \\\\rightarrow ROH + Br^{\\\\bullet}}$$
   * **Propagation:**
     * Bromine radical adds to the terminal carbon of propene to generate the more stable $2^{\\circ}$ free radical:
       $$\\\\mathrm{CH_3-CH=CH_2 + Br^{\\\\bullet} \\\\rightarrow \\\\underset{\\\\text{2° free radical (more stable)}}{CH_3-\\overset{\\\\bullet}{C}H-CH_2Br}}$$
     * The $2^{\\circ}$ radical abstracts hydrogen from HBr, generating 1-bromopropane and regenerating $\\\\mathrm{Br^{\\\\bullet}}$:
       $$\\\\mathrm{CH_3-\\overset{\\\\bullet}{C}H-CH_2Br + HBr \\\\rightarrow \\\\mathbf{CH_3-CH_2-CH_2Br} + Br^{\\\\bullet}}$$

2. **Why Peroxide Effect Fails for HCl and HI:**
   * For **HCl**, the $\\\\mathrm{H-Cl}$ bond dissociation energy is too high ($431\\\\text{ kJ mol}^{-1}$); the alkoxy radical cannot homolytically cleave $\\\\mathrm{HCl}$ (endothermic), breaking the chain.
   * For **HI**, the $\\\\mathrm{H-I}$ bond is weak ($297\\\\text{ kJ mol}^{-1}$), but iodine radicals are bulky and lack energy to add across the double bond; they rapidly recombine with each other into iodine molecules ($\\\\mathrm{2I^{\\\\bullet} \\\\rightarrow I_2}$).
   * Only for **HBr** are both propagation steps energetically exothermic and favorable.`
  },
  {
    sourceId: 'NEB Board High-Yield Question 2',
    important: true,
    question: 'How is ethene converted into: (a) Ethylene glycol, (b) 1,2-Dibromoethane, and (c) Ethanol? Write balanced chemical equations with specific reaction conditions.',
    answer: `**Transformations of Ethene:**

1. **(a) Conversion to Ethylene Glycol (Ethane-1,2-diol):**
   React ethene with cold, dilute alkaline $\\\\mathrm{KMnO_4}$ solution (Baeyer\'s reagent):
   $$\\\\mathrm{CH_2=CH_2 + H_2O + [O] \\\\xrightarrow{\\\\text{cold alk. } KMnO_4} CH_2(OH)-CH_2(OH) \\\\quad \\\\text{(Ethane-1,2-diol)}}$$

2. **(b) Conversion to 1,2-Dibromoethane:**
   Pass ethene gas through bromine dissolved in carbon tetrachloride at room temperature:
   $$\\\\mathrm{CH_2=CH_2 + Br_2 \\\\xrightarrow{CCl_4} CH_2Br-CH_2Br \\\\quad \\\\text{(1,2-Dibromoethane)}}$$

3. **(c) Conversion to Ethanol:**
   Pass ethene into concentrated sulphuric acid at $80^{\\circ}\\\\text{C}$ to form ethyl hydrogen sulphate, followed by boiling with water:
   $$\\\\mathrm{CH_2=CH_2 + H_2SO_4 \\\\rightarrow CH_3CH_2OSO_3H \\\\xrightarrow{H_2O / \\\\Delta} CH_3CH_2OH + H_2SO_4 \\\\quad \\\\text{(Ethanol)}}$$`
  },
  {
    sourceId: 'NEB Board High-Yield Question 3',
    important: true,
    question: 'How can you prepare ethyne from calcium carbide in the laboratory? What happens when ethyne is passed through: (a) Ammoniacal silver nitrate, and (b) Ammoniacal cuprous chloride?',
    answer: `**Laboratory Preparation of Ethyne and Heavy-Metal Acetylides:**

1. **Preparation from Calcium Carbide ($\\\\mathrm{CaC_2}$):**
   In the laboratory, ethyne is prepared by dropping cold water onto lumps of calcium carbide placed on a layer of sand in a conical flask:
   $$\\\\mathrm{CaC_2 + 2H_2O \\\\rightarrow H-C\\\\equiv C-H\\\\uparrow + Ca(OH)_2}$$

2. **Action with Ammoniacal Silver Nitrate (Tollens\' Reagent):**
   Ethyne precipitates white disilver acetylide:
   $$\\\\mathrm{C_2H_2 + 2[Ag(NH_3)_2]OH \\\\rightarrow Ag-C\\\\equiv C-Ag\\\\downarrow \\\\text{ (White ppt)} + 4NH_3 + 2H_2O}$$

3. **Action with Ammoniacal Cuprous Chloride ($\\\\mathrm{Cu_2Cl_2}$):**
   Ethyne precipitates chocolate-red dicuprous acetylide:
   $$\\\\mathrm{C_2H_2 + 2[Cu(NH_3)_2]Cl \\\\rightarrow Cu-C\\\\equiv C-Cu\\\\downarrow \\\\text{ (Red ppt)} + 2NH_4Cl + 2NH_3}$$`
  },
  {
    sourceId: 'NEB Board High-Yield Question 4',
    important: true,
    question: 'State Saytzeff rule. Explain why the dehydrohalogenation of 2-chlorobutane gives but-2-ene as the major product rather than but-1-ene.',
    answer: `**Saytzeff\'s Rule and Regiochemical Analysis:**

* **Saytzeff\'s Rule:** When an alkyl halide undergoes dehydrohalogenation (or an alcohol undergoes dehydration) to form isomeric alkenes, the predominant product is the more substituted alkene (the alkene bearing the greater number of alkyl substituents attached to the double-bonded carbon atoms).
* **Application to 2-Chlorobutane:**
  Heating 2-chlorobutane with hot alcoholic potassium hydroxide allows elimination from two different $\\\\beta$-carbons:
  1. Loss of $\\\\mathrm{H}$ from C-1: forms but-1-ene (monosubstituted alkene, only 2 hyperconjugative $\\\\alpha$-hydrogens).
  2. Loss of $\\\\mathrm{H}$ from C-3: forms but-2-ene (disubstituted alkene, 6 hyperconjugative $\\\\alpha$-hydrogens).
  $$\\\\mathrm{CH_3-CH_2-CH(Cl)-CH_3 + alc.\\\\ KOH \\\\xrightarrow{\\\\Delta} \\\\underset{\\\\text{But-2-ene (80\\\%, Major)}}{CH_3-CH=CH-CH_3} + \\\\underset{\\\\text{But-1-ene (20\\\%, Minor)}}{CH_3-CH_2-CH=CH_2} + KCl + H_2O}$$
  Because more alkyl groups confer greater hyperconjugative stabilization to the transition state and resulting $\\\\pi$-bond, but-2-ene is the major product.`
  },
  {
    sourceId: 'NEB Board High-Yield Question 5',
    important: true,
    question: 'Explain the mechanism of Kolbe\'s electrolytic synthesis for the preparation of ethane. What are the products formed at the anode and cathode?',
    answer: `**Detailed Electrochemical Mechanism of Kolbe\'s Synthesis:**

When a concentrated aqueous solution of potassium or sodium ethanoate is electrolyzed using inert platinum electrodes:
$$2\\\\mathrm{CH_3COOK} \\\\rightleftharpoons 2\\\\mathrm{CH_3COO^-} + 2\\\\mathrm{K^+}$$
$$2\\\\mathrm{H_2O} \\\\rightleftharpoons 2\\\\mathrm{H^+} + 2\\\\mathrm{OH^-}$$

1. **Anode Half-Reaction (Oxidation):**
   * Acetate ions migrate to the anode and lose two electrons:
     $$2\\\\mathrm{CH_3COO^-} - 2e^- \\\\rightarrow 2\\\\mathrm{CH_3COO^{\\\\bullet}} \\\\quad \\\\text{(Acetate Radicals)}$$
   * Acetate radicals undergo spontaneous decarboxylation, releasing carbon dioxide:
     $$2\\\\mathrm{CH_3COO^{\\\\bullet}} \\\\rightarrow 2^{\\\\bullet}\\\\mathrm{CH_3} + 2\\\\mathrm{CO_2\\\\uparrow}$$
   * Two methyl radicals couple to form ethane gas:
     $$^{\\\\bullet}\\\\mathrm{CH_3} + ^{\\\\bullet}\\\\mathrm{CH_3} \\\\rightarrow \\\\mathbf{CH_3-CH_3\\\\uparrow}$$

2. **Cathode Half-Reaction (Reduction):**
   * Hydrogen ions ($\\\\mathrm{H^+}$) are discharged preferentially over potassium ions:
     $$2\\\\mathrm{H^+} + 2e^- \\\\rightarrow \\\\mathbf{H_2\\\\uparrow}$$
   * Hydroxide ions ($\\\\mathrm{OH^-}$) and $\\\\mathrm{K^+}$ remain in solution, forming potassium hydroxide ($\\\\mathrm{KOH}$).

**Summary of Products:**
* **At Anode:** Ethane gas ($\\\\mathrm{C_2H_6}$) and Carbon dioxide gas ($\\\\mathrm{CO_2}$).
* **At Cathode:** Hydrogen gas ($\\\\mathrm{H_2}$) and an alkaline solution of $\\\\mathrm{KOH}$.`
  },
  {
    sourceId: 'NEB Board High-Yield Question 6',
    important: true,
    question: 'How do you distinguish chemically between but-1-yne and but-2-yne? Give balanced chemical equations.',
    answer: `**Chemical Differentiation of Isomeric Butynes:**

Both but-1-yne and but-2-yne are unsaturated alkynes ($\\\\mathrm{C_4H_6}$) that decolourize bromine water and Baeyer\'s reagent. However, they are distinguished by testing for **terminal alkyne acidity**:

1. **Ammoniacal Silver Nitrate Test (Tollens\' Reagent):**
   * **But-1-yne ($\\\\mathrm{CH_3CH_2C\\\\equiv CH}$):** Contains an acidic terminal hydrogen ($sp$ hybridized). It reacts with ammoniacal silver nitrate to form a distinct **white precipitate of silver but-1-ynide**:
     $$\\\\mathrm{CH_3CH_2C\\\\equiv CH + [Ag(NH_3)_2]OH \\\\rightarrow CH_3CH_2C\\\\equiv CAg\\\\downarrow \\\\text{ (White ppt)} + 2NH_3 + H_2O}$$
   * **But-2-yne ($\\\\mathrm{CH_3-C\\\\equiv C-CH_3}$):** A non-terminal alkyne with no hydrogen atom on the triply bonded carbons. It shows **no reaction** (solution remains clear).

2. **Ammoniacal Cuprous Chloride Test:**
   * **But-1-yne** produces a **chocolate-red precipitate of copper but-1-ynide**:
     $$\\\\mathrm{CH_3CH_2C\\\\equiv CH + [Cu(NH_3)_2]Cl \\\\rightarrow CH_3CH_2C\\\\equiv CCu\\\\downarrow \\\\text{ (Red ppt)} + NH_4Cl + NH_3}$$
   * **But-2-yne** shows **no reaction**.`
  }
];
