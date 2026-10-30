// =========================================================================
// NEB Notes Nepal — Grade 11 Chemistry
// UNIT 14: HYDROCARBONS (ALKANES, ALKENES, ALKYNES)
// Source: CDC Grade 11 Chemistry Textbook (2024 Edition, pp. 610–642)
// Strictly Compliant with NEB Curriculum & Four-Module Architecture
// =========================================================================

export type ChemistryUnit14Module = 'notes' | 'numericals' | 'exercises' | 'important';

export interface ChemistryUnit14Section {
  id: string;
  number: string;
  title: string;
  learningOutcomes: string[];
  content: string;
  visual?: string;
}

export interface ChemistryUnit14WorkedExample {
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

export interface ChemistryUnit14Mcq {
  id: string;
  sourceId: string;
  question: string;
  choices: string[];
  correct: number;
  explanation: string;
}

export interface ChemistryUnit14Subpart {
  label: string;
  prompt: string;
  answer: string;
}

export interface ChemistryUnit14Question {
  sourceId: string;
  question: string;
  subparts?: ChemistryUnit14Subpart[];
  answer?: string;
  visual?: string;
  important?: boolean;
}

export interface ChemistryUnit14Activity {
  number: number;
  title: string;
  sourceRef: string;
  image?: string;
  imageAlt?: string;
  imageCaption?: string;
  question: string;
  answer: string;
}

export const CHEMISTRY_UNIT14_METADATA = {
  id: 'g11-chem-c12',
  unitNumber: 14,
  title: 'Hydrocarbons',
  nepaliTitle: 'हाइड्रोकार्बनहरू (अल्केन, अल्किन र अल्काइन)',
  syllabusRef: 'Curriculum Development Centre (CDC) Grade 11 Chemistry, Unit 14 (pp. 610–642)',
  description: 'Comprehensive study of aliphatic hydrocarbons: Alkanes (orbital sp3 structure, isomerism, preparation by reduction of haloalkanes, Wurtz reaction, decarboxylation, catalytic hydrogenation, and reactions including halogenation mechanism, nitration, sulphonation, and controlled combustion); Alkenes (orbital sp2 double bond, geometrical isomerism, preparation by alcohol dehydration, alkyl halide dehydrohalogenation, and alkyne partial hydrogenation, addition reactions: Markovnikov rule, peroxide Kharasch effect, ozonolysis, hydration, and H2SO4 addition); Alkynes (orbital sp linear geometry, preparation from carbon-hydrogen arc, vicinal dibromoethane, and haloforms, reactions: catalytic addition, hydration, and terminal alkyne acidity with sodium, ammoniacal AgNO3 and Cu2Cl2); Tests for unsaturation (bromine water, Baeyer reagent); Comparative physical properties table; and Kolbe electrolytic synthesis.',
  totalSections: 6,
  totalWorkedExamples: 6,
  totalMcqs: 10,
  totalShortAnswer: 11,
  totalLongAnswer: 5,
  totalActivities: 1,
  totalImportantQuestions: 6
};

// =========================================================================
// MODULE 1: THEORETICAL NOTES (SECTIONS 14.1 TO 14.6)
// =========================================================================

export const CHEMISTRY_UNIT14_NOTES: ChemistryUnit14Section[] = [
  {
    id: 'saturated-hydrocarbons-alkanes',
    number: '14.1',
    title: 'Saturated Hydrocarbons — Alkanes (Paraffins)',
    learningOutcomes: [
      'Define saturated hydrocarbons and explain the tetrahedral sp3 orbital hybridization of carbon (109.5° bond angle)',
      'Classify carbon atoms into primary (1°), secondary (2°), tertiary (3°), and quaternary (4°) types',
      'Describe chain isomerism in alkanes and apply the isomer formula 2^(n-4) + 1 for C4H10 and C5H12',
      'Explain four preparation methods: reduction of haloalkanes, Wurtz reaction, decarboxylation, and catalytic hydrogenation',
      'Detail chemical properties: free-radical halogenation mechanism (initiation, propagation, termination), nitration, sulphonation, and oxidation'
    ],
    visual: 'orbital-bonding-inspector',
    content: `### 14.1.1 Introduction and Nature of Alkanes

Hydrocarbons that contain **only carbon-carbon single sigma ($\sigma$) bonds** are called **saturated hydrocarbons** or **alkanes**. Because their carbon valencies are fully saturated with hydrogen, they exhibit remarkably low chemical reactivity toward acids, bases, oxidizing, and reducing agents under ambient laboratory conditions. Hence, they were historically designated as **paraffins** (Latin: *parum affinis* = little affinity).

* **General Molecular Formula:** $\mathrm{C_nH_{2n+2}}$ (where $n = 1, 2, 3, \dots$)
* **Electronic Geometry & Hybridization:** Every carbon atom in an alkane is **$sp^3$ hybridized**. The four equivalent $sp^3$ hybrid orbitals point toward the vertices of a regular tetrahedron, enclosing a characteristic bond angle of **$109^\circ 28' \approx 109.5^\circ$**.
* **Bond Characteristics:** The $\mathrm{C-C}$ bond length is $1.54\text{ \AA}$ ($154\text{ pm}$) with a bond dissociation energy of approximately $348\text{ kJ mol}^{-1}$. The $\mathrm{C-H}$ bond length is $1.09\text{ \AA}$ ($109\text{ pm}$) with a bond energy of $414\text{ kJ mol}^{-1}$.

#### Classification of Carbon Atoms in Alkanes:
1. **Primary Carbon ($1^\circ$):** A carbon bonded directly to only one other carbon atom (e.g., terminal carbons in n-alkanes).
2. **Secondary Carbon ($2^\circ$):** A carbon atom bonded directly to two other carbon atoms (e.g., internal $-\mathrm{CH_2}-$ methylene carbons).
3. **Tertiary Carbon ($3^\circ$):** A carbon atom bonded directly to three other carbon atoms (e.g., methine carbon in isobutane).
4. **Quaternary Carbon ($4^\circ$):** A carbon atom bonded directly to four other carbon atoms (e.g., central carbon in 2,2-dimethylpropane / neopentane).

#### Chain Isomerism in Alkanes:
Alkanes containing four or more carbon atoms exhibit **chain isomerism**:
* **Butane ($\mathrm{C_4H_{10}}$):** 2 structural isomers — n-butane [$\mathrm{CH_3(CH_2)_2CH_3}$, b.p. $-0.5^\circ\text{C}$] and 2-methylpropane / isobutane [$\mathrm{CH(CH_3)_3}$, b.p. $-11.7^\circ\text{C}$].
* **Pentane ($\mathrm{C_5H_{12}}$):** 3 structural isomers — n-pentane [$\mathrm{CH_3(CH_2)_3CH_3}$, b.p. $36.1^\circ\text{C}$], isopentane / 2-methylbutane [$\mathrm{CH_3CH(CH_3)CH_2CH_3}$, b.p. $28^\circ\text{C}$], and neopentane / 2,2-dimethylpropane [$\mathrm{C(CH_3)_4}$, b.p. $9.5^\circ\text{C}$].
* **Isomer Formula:** For unbranched to moderately branched alkanes with $n = 4$ to $7$ carbons, the total number of structural isomers is given by the empirical relation:
  $$\mathbf{N = 2^{n-4} + 1}$$
  *(For butane, $n=4 \implies 2^0 + 1 = 2$; for pentane, $n=5 \implies 2^1 + 1 = 3$; for hexane, $n=6 \implies 2^2 + 1 = 5$).*

---

### 14.1.2 Methods of Preparation of Alkanes

#### 1. By Reduction of Haloalkanes (Alkyl Halides):
Alkyl halides react with nascent hydrogen generated *in situ* by the combination of zinc dust and dilute hydrochloric acid (or zinc-copper couple in ethanol):
$$\mathrm{R-X + 2[H] \\xrightarrow{Zn + dil.\ HCl} R-H + HX}$$

* **Specific Examples:**
  $$\begin{aligned}
  \mathrm{CH_3-Cl + 2[H]} &\\xrightarrow{Zn / dil.\ HCl} \mathrm{CH_4 + HCl} \quad \text{(Methane)} \\
  \mathrm{CH_3-CH_2-Br + 2[H]} &\\xrightarrow{Zn / dil.\ HCl} \mathrm{CH_3-CH_3 + HBr} \quad \text{(Ethane)}
  \end{aligned}$$
* Catalytic reduction can also be achieved by passing hydrogen gas over palladium or platinum catalysts:
  $$\mathrm{CH_3CH_2Cl + H_2 \\xrightarrow{Pd / \Delta} CH_3CH_3 + HCl}$$

#### 2. By Wurtz Reaction (Coupling of Alkyl Halides):
When an alkyl halide is heated with metallic sodium in the presence of pure, anhydrous **dry ether**, two alkyl radicals couple together to produce a symmetrical higher alkane:
$$\mathrm{2R-X + 2Na \\xrightarrow[\Delta]{dry\ ether} R-R + 2NaX}$$

* **Synthesis of Ethane:**
  $$\mathrm{CH_3-I + 2Na + I-CH_3 \\xrightarrow[\Delta]{dry\ ether} CH_3-CH_3 + 2NaI}$$
* **Synthesis of n-Butane:**
  $$\mathrm{2CH_3CH_2Br + 2Na \\xrightarrow[\Delta]{dry\ ether} CH_3CH_2CH_2CH_3 + 2NaBr}$$
* **Critical Limitation of Wurtz Reaction:**
  * Wurtz reaction is unsuitable for preparing alkanes containing an **odd number of carbon atoms** (such as propane or pentane).
  * If two different alkyl halides (e.g., $\mathrm{CH_3I}$ and $\mathrm{C_2H_5I}$) are mixed with sodium, three distinct coupling reactions take place simultaneously, generating a mixture of three alkanes:
    $$\begin{aligned}
    \mathrm{CH_3I + 2Na + ICH_3} &\longrightarrow \mathrm{CH_3-CH_3} \quad \text{(Ethane)} \\
    \mathrm{CH_3CH_2I + 2Na + ICH_2CH_3} &\longrightarrow \mathrm{CH_3CH_2CH_2CH_3} \quad \text{(n-Butane)} \\
    \mathrm{CH_3I + 2Na + ICH_2CH_3} &\longrightarrow \mathrm{CH_3CH_2CH_3} \quad \text{(Propane)}
    \end{aligned}$$
  * Because these alkanes possess very close boiling points, their fractional distillation is practically challenging and gives poor individual yields.

#### 3. By Decarboxylation of Sodium Salts of Carboxylic Acids:
Heating anhydrous sodium alkanoate with solid **soda-lime** (a dry mixture of sodium hydroxide, $\mathrm{NaOH}$, and quicklime, $\mathrm{CaO}$, in a $3:1$ mass ratio) removes carbon dioxide as sodium carbonate, yielding an alkane containing **one less carbon atom** than the parent carboxylic acid:
$$\mathrm{R-COONa + NaOH \\xrightarrow[\Delta]{CaO} R-H + Na_2CO_3}$$

* **Synthesis of Methane:**
  $$\mathrm{CH_3COONa + NaOH \\xrightarrow[\Delta]{CaO} CH_4\\uparrow + Na_2CO_3}$$
* **Synthesis of Ethane:**
  $$\mathrm{CH_3CH_2COONa + NaOH \\xrightarrow[\Delta]{CaO} CH_3CH_3\\uparrow + Na_2CO_3}$$
* **Vital Roles of Quicklime ($\mathrm{CaO}$):**
  1. $\mathrm{CaO}$ is strongly hygroscopic and keeps the $\mathrm{NaOH}$ completely dry, preventing moisture-induced explosive spitting.
  2. It raises the fusion temperature of the mixture and prevents $\mathrm{NaOH}$ from attacking and melting the glass reaction tube.

#### 4. By Catalytic Hydrogenation of Alkenes and Alkynes (Sabatier-Senderens Reaction):
Unsaturated alkenes or alkynes react with hydrogen gas in the presence of finely divided Raney nickel at $200\text{--}300^\circ\text{C}$ (or platinum/palladium at room temperature) to yield alkanes:
$$\begin{aligned}
\mathrm{CH_2=CH_2 + H_2} &\\xrightarrow[200-300^\circ C]{Ni} \mathrm{CH_3-CH_3} \quad \text{(Ethane)} \\
\mathrm{CH\equiv CH + 2H_2} &\\xrightarrow[200-300^\circ C]{Ni} \mathrm{CH_3-CH_3} \quad \text{(Ethane)}
\end{aligned}$$

---

### 14.1.3 Chemical Properties of Alkanes

#### 1. Free-Radical Substitution (Halogenation):
Under the influence of diffused sunlight, ultraviolet light ($h\nu$), or elevated temperature ($250\text{--}400^\circ\text{C}$), alkanes undergo successive substitution reactions with halogens. 

* **Chlorination of Methane (Stepwise Pathway):**
  $$\begin{aligned}
  \mathrm{CH_4 + Cl_2} &\\xrightarrow{h\nu} \mathrm{CH_3Cl + HCl} \quad \text{(Chloromethane / Methyl chloride)} \\
  \mathrm{CH_3Cl + Cl_2} &\\xrightarrow{h\nu} \mathrm{CH_2Cl_2 + HCl} \quad \text{(Dichloromethane / Methylene chloride)} \\
  \mathrm{CH_2Cl_2 + Cl_2} &\\xrightarrow{h\nu} \mathrm{CHCl_3 + HCl} \quad \text{(Trichloromethane / Chloroform)} \\
  \mathrm{CHCl_3 + Cl_2} &\\xrightarrow{h\nu} \mathrm{CCl_4 + HCl} \quad \text{(Tetrachloromethane / Carbon tetrachloride)}
  \end{aligned}$$

* **Detailed Free-Radical Mechanism:**
  1. **Chain Initiation:** Symmetrical homolytic fission of chlorine molecule by UV photons:
     $$\mathrm{Cl-Cl \\xrightarrow{h\nu} 2Cl^\bullet} \quad (\Delta H = +242\text{ kJ mol}^{-1})$$
  2. **Chain Propagation (Cycle repeats thousands of times):**
     $$\begin{aligned}
     \mathrm{Cl^\bullet + CH_4} &\longrightarrow \mathrm{^\bullet CH_3 + HCl} \\
     \mathrm{^\bullet CH_3 + Cl_2} &\longrightarrow \mathrm{CH_3Cl + Cl^\bullet}
     \end{aligned}$$
  3. **Chain Termination (Destruction of free radicals by collision):**
     $$\begin{aligned}
     \mathrm{Cl^\bullet + Cl^\bullet} &\longrightarrow \mathrm{Cl_2} \\
     \mathrm{^\bullet CH_3 + Cl^\bullet} &\longrightarrow \mathrm{CH_3Cl} \\
     \mathrm{^\bullet CH_3 + ^\bullet CH_3} &\longrightarrow \mathrm{CH_3-CH_3} \quad \text{(Proves free radical mechanism via trace ethane formation)}
     \end{aligned}$$

* **Reactivity Order of Halogens:** $\mathbf{F_2 > Cl_2 > Br_2 > I_2}$.
  * Fluorination is violent and explosive even in the dark (requires nitrogen dilution).
  * Bromination is slower and highly selective for tertiary C-H bonds ($3^\circ > 2^\circ > 1^\circ$).
  * Iodination is reversible because the byproduct $\mathrm{HI}$ is a powerful reducing agent that reduces iodomethane back to methane:
    $$\mathrm{CH_4 + I_2 \rightleftharpoons CH_3I + HI}$$
    To drive the reaction forward, an oxidizing agent such as iodic acid ($\mathrm{HIO_3}$) or concentrated nitric acid ($\mathrm{HNO_3}$) must be added to consume $\mathrm{HI}$:
    $$5\mathrm{HI} + \mathrm{HIO_3} \longrightarrow 3\mathrm{I_2} + 3\mathrm{H_2O}$$

#### 2. Vapour Phase Nitration:
Alkanes do not react with nitric acid at room temperature. At $400\text{--}450^\circ\text{C}$ in the vapour phase, alkane $\mathrm{C-H}$ and $\mathrm{C-C}$ bonds cleave to yield a mixture of nitroalkanes:
$$\mathrm{C_2H_6 + HNO_3 \\xrightarrow{400-450^\circ C} C_2H_5NO_2 \text{ (Nitroethane)} + CH_3NO_2 \text{ (Nitromethane)} + H_2O}$$

#### 3. Sulphonation:
Lower alkanes do not react with sulphuric acid. Higher alkanes containing six or more carbon atoms undergo substitution when heated with fuming sulphuric acid (oleum, $\mathrm{H_2SO_4 + SO_3}$) to yield alkane sulphonic acids:
$$\mathrm{C_6H_{14} + H_2SO_4(SO_3) \\xrightarrow{\Delta} C_6H_{13}SO_3H + H_2O} \quad \text{(Hexanesulphonic acid)}$$

#### 4. Combustion & Controlled Catalytic Oxidation:
* **Complete Combustion:** In excess oxygen, alkanes burn cleanly with a blue, non-sooty flame releasing enormous quantities of heat:
  $$\mathrm{C_nH_{2n+2} + \left(\frac{3n+1}{2}\right)O_2 \longrightarrow nCO_2 + (n+1)H_2O + \Delta H}$$
  $$\mathrm{CH_4 + 2O_2 \longrightarrow CO_2 + 2H_2O} \quad (\Delta H = -890\text{ kJ mol}^{-1})$$
* **Controlled Catalytic Oxidation:**
  1. With copper tube at $200^\circ\text{C}$ and $100\text{ atm}$:
     $$\mathrm{2CH_4 + O_2 \\xrightarrow[100\ atm]{Cu, 200^\circ C} 2CH_3OH} \quad \text{(Methanol)}$$
  2. With heated molybdenum oxide catalyst ($\mathrm{Mo_2O_3}$):
     $$\mathrm{CH_4 + O_2 \\xrightarrow[\Delta]{Mo_2O_3} HCHO + H_2O} \quad \text{(Methanal / Formaldehyde)}$$`
  },
  {
    id: 'unsaturated-hydrocarbons-alkenes',
    number: '14.2',
    title: 'Unsaturated Hydrocarbons — Alkenes (Olefins)',
    learningOutcomes: [
      'Explain the sp2 orbital geometry of the carbon-carbon double bond (one sigma and one pi bond, 120°)',
      'Explain three preparation routes: dehydration of alcohols (conc. H2SO4 and Al2O3), dehydrohalogenation (alc. KOH), and partial hydrogenation of alkynes',
      'Formulate Markovnikov rule and explain its mechanism based on carbocation stability',
      'Explain the Peroxide / Kharasch effect and provide the thermodynamic reason why it is observed strictly with HBr',
      'Predict the products of alkene ozonolysis, catalytic hydration, and cold concentrated sulphuric acid addition'
    ],
    visual: 'markovnikov-peroxide-simulator',
    content: `### 14.2.1 Structure and Bonding in Alkenes

Hydrocarbons that contain at least one **carbon-carbon double bond ($\mathrm{C=C}$)** are called **alkenes**. They were historically termed **olefins** (Latin: *oleum facere* = oil-maker) because lower members like ethylene react with chlorine gas to form oily liquid dichlorides.

* **General Molecular Formula:** $\mathrm{C_nH_{2n}}$ (for mono-alkenes, $n = 2, 3, 4, \dots$)
* **Orbital Geometry:** Each doubly bonded carbon is **$sp^2$ hybridized**. The three $sp^2$ hybrid orbitals form three strong localized $\sigma$-bonds arranged in a planar trigonal configuration at **$120^\circ$** angles.
* **The Pi ($\pi$) Bond:** The unhybridized $2p_z$ atomic orbital on each carbon atom lies perpendicular to the nodal molecular plane. These parallel $p$-orbitals undergo lateral (sideways) overlap, generating a **$\pi$-electron cloud** with electron density distributed above and below the internuclear plane.
* **Bond Parameters:** Double bond length is **$1.34\text{ \AA}$ ($134\text{ pm}$)** with total bond energy of $611\text{ kJ mol}^{-1}$ (consisting of $347\text{ kJ mol}^{-1}$ $\sigma$-bond and $264\text{ kJ mol}^{-1}$ weaker $\pi$-bond).
* **High Chemical Reactivity:** The exposed, loosely held $\pi$-electrons act as a reservoir of electron density, making alkenes highly nucleophilic and prone to **electrophilic addition reactions**.

---

### 14.2.2 Methods of Preparation of Alkenes

#### 1. By Dehydration of Alcohols:
Heating an alcohol with concentrated sulphuric acid at $160\text{--}170^\circ\text{C}$ (or passing alcohol vapour over heated alumina, $\mathrm{Al_2O_3}$, at $350\text{--}400^\circ\text{C}$) eliminates a water molecule to generate an alkene:
$$\mathrm{CH_3CH_2OH \\xrightarrow[160-170^\circ C]{conc.\ H_2SO_4} CH_2=CH_2 + H_2O} \quad \text{(Ethene)}$$

* **Two-Step Mechanism with $\mathrm{H_2SO_4}$:**
  1. Protonation and ethyl hydrogen sulphate formation at $100\text{--}140^\circ\text{C}$:
     $$\mathrm{CH_3CH_2OH + H_2SO_4 \\xrightarrow{100^\circ C} CH_3CH_2OSO_3H + H_2O}$$
  2. Thermal elimination of $\mathrm{H_2SO_4}$ at $160\text{--}170^\circ\text{C}$:
     $$\mathrm{CH_3CH_2OSO_3H \\xrightarrow{160-170^\circ C} CH_2=CH_2 + H_2SO_4}$$
* **Dehydration over Alumina:**
  $$\mathrm{R-CH_2-CH_2-OH \\xrightarrow[350-400^\circ C]{Al_2O_3} R-CH=CH_2 + H_2O}$$
* **Saytzeff\'s Rule (Regioselectivity):** In unsymmetrical secondary or tertiary alcohols (e.g., butan-2-ol), dehydration preferentially yields the **more substituted, more stable alkene** containing the greater number of alkyl substituents attached to the double bond:
  $$\mathrm{CH_3-CH_2-CH(OH)-CH_3 \\xrightarrow[\Delta]{H^+} \\underset{\text{But-2-ene (80%, Major)}}{CH_3-CH=CH-CH_3} + \\underset{\text{But-1-ene (20%, Minor)}}{CH_3-CH_2-CH=CH_2}}$$

#### 2. By Dehydrohalogenation of Alkyl Halides:
When a haloalkane is heated with concentrated **alcoholic potassium hydroxide** ($\mathrm{KOH}$ in ethanol), hydrogen halide ($\mathrm{HX}$) is eliminated from adjacent carbon atoms (a $\beta$-elimination process):
$$\mathrm{CH_3-CH_2-Cl + alc.\ KOH \\xrightarrow{\Delta} CH_2=CH_2 + KCl + H_2O}$$
$$\mathrm{CH_3-CH_2-CH_2-Br + alc.\ KOH \\xrightarrow{\Delta} CH_3-CH=CH_2 + KBr + H_2O} \quad \text{(Propene)}$$

#### 3. By Controlled Catalytic Hydrogenation of Alkynes:
Alkynes can be selectively reduced to alkenes without over-hydrogenation to alkanes by using **Lindlar's catalyst** (palladium supported on barium sulphate and partially deactivated with quinoline or lead acetate):
$$\mathrm{CH\equiv CH + H_2 \\xrightarrow{Pd / BaSO_4,\ quinoline} CH_2=CH_2} \quad \text{(Ethene)}$$

---

### 14.2.3 Chemical Properties of Alkenes (Electrophilic Additions)

#### 1. Addition of Hydrogen Halides (HX) & Markovnikov\'s Rule:
When an unsymmetrical reagent like $\mathrm{HBr}$ adds across an unsymmetrical alkene (e.g., propene):
$$\mathbf{Markovnikov\'s\ Rule:}$$
> *In the addition of an unsymmetrical reagent (such as $\mathrm{H^\delta+ - X^\delta-}$) to an unsymmetrical alkene, the negative part of the addendum ($X^-$) attaches preferentially to that double-bonded carbon atom which carries the smaller number of hydrogen atoms.*

$$\mathrm{CH_3-CH=CH_2 + HBr \longrightarrow \\underset{\text{2-Bromopropane (Major)}}{CH_3-CH(Br)-CH_3} + \\underset{\text{1-Bromopropane (Minor)}}{CH_3-CH_2-CH_2-Br}}$$

* **Carbocation Mechanism:**
  1. The incoming electrophile ($H^+$) adds to the double bond:
     * Addition to C1 produces a **$2^\circ$ carbocation**: $\mathrm{CH_3-\overset{+}{C}H-CH_3}$ (stabilized by two $+I$ methyl groups and 6 hyperconjugative hydrogens).
     * Addition to C2 produces a **$1^\circ$ carbocation**: $\mathrm{CH_3-CH_2-\overset{+}{C}H_2}$ (less stable, only 2 hyperconjugative hydrogens).
  2. Because $2^\circ > 1^\circ$ in thermodynamic stability, the reaction proceeds exclusively via the $2^\circ$ carbocation, which is subsequently captured by $Br^-$ to give **2-bromopropane**.

#### 2. The Peroxide Effect (Anti-Markovnikov / Kharasch Effect):
In 1933, M. S. Kharasch and F. R. Mayo discovered that when $\mathrm{HBr}$ is added to an unsymmetrical alkene in the presence of **organic peroxides** (e.g., benzoyl peroxide, $\mathrm{C_6H_5-CO-O-O-CO-C_6H_5}$), the orientation of addition is reversed:
$$\mathrm{CH_3-CH=CH_2 + HBr \\xrightarrow{Peroxide} \\underset{\text{1-Bromopropane (Major, Anti-Markovnikov)}}{CH_3-CH_2-CH_2-Br}}$$

* **Fundamental Thermodynamic Limitation (Why ONLY HBr shows the Peroxide Effect):**
  * The peroxide effect operates via a **free radical mechanism** rather than an ionic carbocation pathway.
  * For **$\mathrm{HCl}$:** The $\mathrm{H-Cl}$ bond is exceptionally strong ($431\text{ kJ mol}^{-1}$). The attack of alkoxy free radicals ($RO^\bullet$) cannot homolytically cleave $\mathrm{H-Cl}$; hence, radical chain propagation is endothermic and fails.
  * For **$\mathrm{HI}$:** The $\mathrm{H-I}$ bond is relatively weak ($297\text{ kJ mol}^{-1}$), but iodine free radicals ($I^\bullet$) are bulky and unreactive toward the alkene double bond. Instead, they preferentially combine with each other to regenerate molecular iodine ($2I^\bullet \rightarrow I_2$).
  * Only for **$\mathrm{HBr}$** (bond energy $366\text{ kJ mol}^{-1}$) are **both propagation steps exothermic**, allowing smooth free-radical chain propagation.

#### 3. Addition of Water (Acid-Catalyzed Hydration):
Alkenes react with water in the presence of dilute sulphuric acid at elevated temperature to produce alcohols following Markovnikov\'s orientation:
$$\mathrm{CH_2=CH_2 + H_2O \\xrightarrow[\Delta]{dil.\ H_2SO_4} CH_3-CH_2-OH} \quad \text{(Ethanol)}$$
$$\mathrm{CH_3-CH=CH_2 + H_2O \\xrightarrow[\Delta]{dil.\ H_2SO_4} CH_3-CH(OH)-CH_3} \quad \text{(Propan-2-ol)}$$

#### 4. Ozonolysis (Ozone Cleavage):
Alkene reacts with ozone ($\mathrm{O_3}$) in an inert solvent ($\mathrm{CH_2Cl_2}$ or $\mathrm{CCl_4}$) at low temperature to form a cyclic **ozonide**. Subsequent reductive cleavage with **zinc dust and water** breaks the $\mathrm{C=C}$ double bond, producing carbonyl compounds (aldehydes or ketones):
$$\mathrm{R-CH=CH-R' + O_3 \longrightarrow \\underset{\text{Alkene Ozonide}}{\text{[Ozonide]}} \\xrightarrow[H_2O]{Zn} R-CHO + R'-CHO + ZnO}$$

* **Zinc dust** prevents the byproduct hydrogen peroxide ($\mathrm{H_2O_2}$) from oxidizing aldehydes to carboxylic acids.
* **Predictive cleavage outcomes:**
  * **Ethene ($\mathrm{CH_2=CH_2}$):** Yields two molecules of **methanal** ($2\mathrm{HCHO}$).
  * **Propene ($\mathrm{CH_3CH=CH_2}$):** Yields **ethanal** ($\mathrm{CH_3CHO}$) and **methanal** ($\mathrm{HCHO}$).
  * **But-2-ene ($\mathrm{CH_3CH=CHCH_3}$):** Yields two molecules of **ethanal** ($2\mathrm{CH_3CHO}$).
  * **2-Methylbut-2-ene [$\mathrm{(CH_3)_2C=CHCH_3}$]:** Yields **propan-2-one (acetone)** and **ethanal**.

#### 5. Addition of Sulphuric Acid:
Cold concentrated sulphuric acid dissolves alkenes via electrophilic addition to form alkyl hydrogen sulphates:
$$\mathrm{CH_2=CH_2 + H-OSO_3H(cold\ conc.) \longrightarrow CH_3-CH_2-OSO_3H} \quad \text{(Ethyl hydrogen sulphate)}$$
Boiling with water hydrolyzes the ester back to ethanol:
$$\mathrm{CH_3CH_2OSO_3H + H_2O \\xrightarrow{boil} CH_3CH_2OH + H_2SO_4}$$`
  },
  {
    id: 'unsaturated-hydrocarbons-alkynes',
    number: '14.3',
    title: 'Unsaturated Hydrocarbons — Alkynes (Acetylenes)',
    learningOutcomes: [
      'Explain the sp linear orbital geometry of the carbon-carbon triple bond (180°, one sigma and two pi bonds)',
      'Describe three laboratory preparation methods: carbon-hydrogen electric arc, vicinal dihalide dehydrohalogenation, and haloforms with silver powder',
      'Explain electrophilic addition reactions: catalytic hydrogenation, halogen halide addition, and Kucharov hydration to carbonyls',
      'Elaborate the acidic nature of terminal alkynes based on 50% s-character of sp carbon',
      'Formulate reactions with sodium, ammoniacal AgNO3 (Tollens test), and ammoniacal Cu2Cl2'
    ],
    visual: 'ozonolysis-cleavage-simulator',
    content: `### 14.3.1 Structure and Bonding in Alkynes

Hydrocarbons containing at least one **carbon-carbon triple bond ($\mathrm{C\equiv C}$)** are called **alkynes** or **acetylenes**.

* **General Molecular Formula:** $\mathrm{C_nH_{2n-2}}$ (for mono-alkynes, $n = 2, 3, 4, \dots$)
* **Orbital Geometry:** Each triply bonded carbon is **$sp$ hybridized**. The two $sp$ hybrid orbitals enclose a linear bond angle of **$180^\circ$**, forming one colinear $\sigma$-bond along the molecular axis.
* **Two Mutually Perpendicular Pi ($\pi$) Bonds:** The two unhybridized $2p_y$ and $2p_z$ atomic orbitals on each carbon overlap sideways in two mutually perpendicular planes, creating a cylindrical sheath of $\pi$-electron density surrounding the carbon-carbon internuclear axis.
* **Bond Parameters:** Triple bond length is **$1.20\text{ \AA}$ ($120\text{ pm}$)** with total bond dissociation energy of $837\text{ kJ mol}^{-1}$ (one strong $\sigma$-bond and two weaker $\pi$-bonds).

---

### 14.3.2 Methods of Preparation of Alkynes

#### 1. From Carbon and Hydrogen (Berthelot's Synthesis):
Striking an electric arc between two pure graphite electrodes in an atmosphere of hydrogen gas at approximately $3000^\circ\text{C}$ causes direct combination to yield ethyne (acetylene):
$$\mathrm{2C + H_2 \\xrightarrow{Electric\ arc,\ 3000^\circ C} CH\equiv CH} \quad \text{(Ethyne)}$$

#### 2. From 1,2-Dibromoethane (Dehydrohalogenation of Vicinal Dihalides):
Heating 1,2-dibromoethane with alcoholic potassium hydroxide eliminates one molecule of $\mathrm{HBr}$ to form bromoethene. Because vinyl halides are unreactive due to resonance, a much stronger base—**sodamide in liquid ammonia** ($\mathrm{NaNH_2 / liq.\ NH_3}$)—is employed to carry out the second dehydrohalogenation:
$$\begin{aligned}
\mathrm{CH_2Br-CH_2Br + alc.\ KOH} &\\xrightarrow{\Delta} \mathrm{CH_2=CH-Br + KBr + H_2O} \quad \text{(Vinyl bromide)} \\
\mathrm{CH_2=CH-Br + NaNH_2} &\\xrightarrow{liq.\ NH_3} \mathrm{CH\equiv CH + NaBr + NH_3} \quad \text{(Ethyne)}
\end{aligned}$$

#### 3. From Trihalomethanes (Chloroform or Iodoform with Silver Powder):
When chloroform (trichloromethane) or iodoform (triiodomethane) is heated with freshly precipitated silver powder, six halogen atoms are stripped to form ethyne:
$$\mathrm{2CHCl_3 + 6Ag \\xrightarrow{\Delta} CH\equiv CH + 6AgCl\downarrow} \quad \text{(From Chloroform)}$$
$$\mathrm{2CHI_3 + 6Ag \\xrightarrow{\Delta} CH\equiv CH + 6AgI\downarrow} \quad \text{(From Iodoform)}$$

---

### 14.3.3 Chemical Properties of Alkynes

#### 1. Catalytic Hydrogenation:
In the presence of Raney nickel catalyst and heat, alkynes undergo two successive additions of hydrogen, passing through an alkene stage to form saturated alkanes:
$$\mathrm{CH\equiv CH + H_2 \\xrightarrow[\Delta]{Ni} CH_2=CH_2 \\xrightarrow[\Delta]{H_2 / Ni} CH_3-CH_3}$$

#### 2. Addition of Hydrogen Halides (HX):
Alkynes add hydrogen halides in two consecutive steps conforming to Markovnikov\'s rule, producing a **geminal dihalide** (where both halogen atoms reside on the same carbon):
$$\mathrm{CH\equiv CH + HBr \longrightarrow CH_2=CH-Br \\xrightarrow{HBr} \\underset{\text{1,1-Dibromoethane (gem-dibromide)}}{CH_3-CHBr_2}}$$

#### 3. Addition of Water (Kucharov Reaction):
Alkynes react with water in the presence of **$1\%\text{ HgSO}_4$ and $40\%\text{ H}_2\text{SO}_4$** at $60^\circ\text{C}$. The initial enol intermediate instantaneously undergoes **keto-enol tautomerism** to yield stable carbonyl compounds:
* **With Ethyne:** Yields **ethanal (acetaldehyde)**:
  $$\mathrm{CH\equiv CH + H_2O \\xrightarrow[60^\circ C]{1\%\ HgSO_4,\ 40\%\ H_2SO_4} [CH_2=CH-OH] \rightleftharpoons CH_3-CHO}$$
* **With Propyne (or any higher alkyne):** Yields **propan-2-one (acetone)**:
  $$\mathrm{CH_3-C\equiv CH + H_2O \\xrightarrow[60^\circ C]{Hg^{2+} / H^+} [CH_3-C(OH)=CH_2] \rightleftharpoons CH_3-CO-CH_3}$$

---

### 14.3.4 Acidic Nature of Terminal Alkynes

Alkynes with a terminal hydrogen atom ($-\mathrm{C\equiv C-H}$, such as ethyne or but-1-yne) exhibit pronounced **weakly acidic properties**, whereas internal alkynes (such as but-2-yne, $\mathrm{CH_3C\equiv CCH_3}$) and alkenes/alkanes do not.

* **Electronic Reason:** The carbon atom of the triple bond is **$sp$ hybridized**, containing **$50\%\text{ s-character}$** (compared to $33.3\%$ in $sp^2$ alkenes and $25\%$ in $sp^3$ alkanes). Because $s$-orbitals penetrate closer to the nucleus, $sp$ carbon has higher effective electronegativity. It strongly pulls the $\sigma$-bonding electron pair toward itself, polarizing the $\equiv\mathrm{C-H}$ bond and releasing the proton ($H^+$) to sufficiently strong bases.

* **Reactions Exhibiting Terminal Acidity:**
  1. **Action with Sodium Metal:** Passing acetylene over molten sodium or treating with sodium in liquid ammonia releases hydrogen gas:
     $$\mathrm{2HC\equiv CH + 2Na \longrightarrow 2HC\equiv CNa + H_2\\uparrow} \quad \text{(Monosodium acetylide)}$$
     $$\mathrm{HC\equiv CH + 2Na \\xrightarrow{high\ temp} NaC\equiv CNa + H_2\\uparrow} \quad \text{(Disodium acetylide)}$$

  2. **Formation of Silver Acetylide (Tollens' Test):** Bubbling ethyne through ammoniacal silver nitrate yields a heavy **white precipitate of silver acetylide**:
     $$\mathrm{CH\equiv CH + 2[Ag(NH_3)_2]OH \longrightarrow \\underset{\text{Silver acetylide (White ppt.)}}{AgC\equiv CAg\downarrow} + 4NH_3 + 2H_2O}$$

  3. **Formation of Cuprous Acetylide:** Bubbling ethyne through ammoniacal cuprous chloride yields a characteristic **chocolate-red precipitate of cuprous acetylide**:
     $$\mathrm{CH\equiv CH + 2[Cu(NH_3)_2]Cl \longrightarrow \\underset{\text{Cuprous acetylide (Red ppt.)}}{CuC\equiv CCu\downarrow} + 2NH_4Cl + 2NH_3}$$`
  },
  {
    id: 'tests-for-unsaturation',
    number: '14.4',
    title: 'Tests for Unsaturation & Chemical Distinctions',
    learningOutcomes: [
      'Explain the chemistry and experimental observation of the Bromine Water test',
      'Explain the chemistry and observation of Baeyer reagent test (1% alkaline KMnO4)',
      'Perform chemical distinctions between saturated alkanes and unsaturated alkenes/alkynes',
      'Provide chemical tests to distinguish between ethene (alkene) and ethyne (alkyne)'
    ],
    visual: 'test-tube-unsaturation-lab',
    content: `### 14.4.1 Qualitative Tests for Carbon-Carbon Unsaturation

To determine whether an unknown hydrocarbon sample is saturated (alkane) or unsaturated (alkene or alkyne), two classic laboratory tests are performed:

#### 1. Bromine Water / Bromine in Carbon Tetrachloride Test:
* **Procedure:** To $1\text{--}2\text{ mL}$ of the hydrocarbon liquid, add a few drops of a $5\%$ solution of bromine dissolved in carbon tetrachloride ($\mathrm{Br_2 / CCl_4}$) or bromine water.
* **Observation:**
  * **Saturated Alkanes (e.g., Octane, Hexane):** No reaction occurs at room temperature in the dark; the distinctive **reddish-orange / brownish colour of bromine persists**.
  * **Unsaturated Alkenes & Alkynes (e.g., Ethene, Propene, Ethyne):** The reddish-brown colour is **discharged instantaneously**, leaving a completely colourless solution without any evolution of hydrogen bromide ($\mathrm{HBr}$) gas.
* **Underlying Chemical Equations:**
  $$\mathrm{CH_2=CH_2 + \\underset{\text{Reddish-brown}}{Br_2} \\xrightarrow{CCl_4} \\underset{\text{1,2-Dibromoethane (Colourless)}}{CH_2Br-CH_2Br}}$$
  $$\mathrm{CH\equiv CH + 2Br_2 \\xrightarrow{CCl_4} \\underset{\text{1,1,2,2-Tetrabromoethane (Colourless)}}{CHBr_2-CHBr_2}}$$

#### 2. Baeyer\'s Reagent Test (Alkaline Potassium Permanganate):
* **Reagent:** Cold, dilute ($1\%$), aqueous alkaline solution of **potassium permanganate** ($\mathrm{KMnO_4}$ containing $\mathrm{Na_2CO_3}$ or $\mathrm{KOH}$).
* **Observation:**
  * **Saturated Alkanes:** Do not react; the vibrant **pink / purple colour of $\mathrm{KMnO_4}$ remains unchanged**.
  * **Unsaturated Alkenes & Alkynes:** The intense purple colour rapidly vanishes, and a fine **dark brown precipitate of manganese dioxide ($\mathrm{MnO_2}$)** settles down.
* **Underlying Reactions:**
  $$\mathrm{CH_2=CH_2 + H_2O + [O] \\xrightarrow{cold\ alk.\ KMnO_4} \\underset{\text{Ethane-1,2-diol (Ethylene glycol)}}{CH_2(OH)-CH_2(OH)} + MnO_2\downarrow (brown)}$$

---

### 14.4.2 Chemical Distinction between Ethene and Ethyne

While both ethene and ethyne decolorize bromine water and Baeyer\'s reagent, they are chemically distinguished using reagents sensitive to **terminal alkyne acidity**:

| Diagnostic Test Reagent | Ethene (Alkene, $\mathrm{CH_2=CH_2}$) | Ethyne (Alkyne, $\mathrm{CH\equiv CH}$) | Chemical Reaction for Ethyne |
| :--- | :--- | :--- | :--- |
| **Ammoniacal Silver Nitrate (Tollens' Reagent)** | **No reaction** (solution remains clear) | Forms a dense **white precipitate** of silver acetylide | $\mathrm{C_2H_2 + 2Ag^+ \rightarrow Ag_2C_2\downarrow + 2H^+}$ |
| **Ammoniacal Cuprous Chloride** | **No reaction** (solution remains clear) | Forms a distinct **chocolate-red precipitate** of copper acetylide | $\mathrm{C_2H_2 + 2Cu^+ \rightarrow Cu_2C_2\downarrow + 2H^+}$ |
| **Sodium Metal in Liquid $\mathrm{NH_3}$** | **No reaction** | Releases **hydrogen gas ($\mathrm{H_2\\uparrow}$)** with effervescence | $\mathrm{C_2H_2 + 2Na \rightarrow Na_2C_2 + H_2\\uparrow}$ |`
  },
  {
    id: 'comparative-physical-properties',
    number: '14.5',
    title: 'Comparative Physical Properties of Alkanes, Alkenes & Alkynes',
    learningOutcomes: [
      'Compare general formulas, saturation, hybridization, bond lengths, and bond angles of the three hydrocarbon families',
      'Explain boiling point, density, and solubility trends across homologous series',
      'Understand how molecular symmetry and polarity affect melting points'
    ],
    content: `### 14.5.1 Comprehensive Hydrocarbon Family Comparison

The following table provides a complete comparative structural and physical analysis across alkanes, alkenes, and alkynes:

| Physical & Structural Parameter | Alkanes (Paraffins) | Alkenes (Olefins) | Alkynes (Acetylenes) |
| :--- | :--- | :--- | :--- |
| **General Formula** | $\mathrm{C_nH_{2n+2}}$ | $\mathrm{C_nH_{2n}}$ | $\mathrm{C_nH_{2n-2}}$ |
| **Carbon Hybridization** | **$sp^3$** (all single $\sigma$-bonds) | **$sp^2$** at double bond (one $\sigma$, one $\pi$) | **$sp$** at triple bond (one $\sigma$, two $\pi$) |
| **Bond Geometry & Angle** | Tetrahedral, **$109.5^\circ$** | Trigonal planar, **$120^\circ$** | Linear, **$180^\circ$** |
| **Carbon-Carbon Bond Length** | **$1.54\text{ \AA}$ ($154\text{ pm}$)** | **$1.34\text{ \AA}$ ($134\text{ pm}$)** | **$1.20\text{ \AA}$ ($120\text{ pm}$)** |
| **Bond Energy** | $348\text{ kJ mol}^{-1}$ | $611\text{ kJ mol}^{-1}$ | $837\text{ kJ mol}^{-1}$ |
| **Degree of Saturation** | Fully saturated; undergoes substitution | Unsaturated; undergoes electrophilic addition | Highly unsaturated; undergoes double additions |
| **Physical State at 25 °C** | $C_1\text{--}C_4$: Gases; $C_5\text{--}C_{17}$: Liquids; $\ge C_{18}$: Waxy solids | $C_2\text{--}C_4$: Gases; $C_5\text{--}C_{15}$: Liquids; $\ge C_{16}$: Solids | $C_2\text{--}C_4$: Gases; $C_5\text{--}C_{12}$: Liquids; $\ge C_{13}$: Solids |
| **Density & Water Solubility** | Density $< 0.8\text{ g cm}^{-3}$ (floats on water); insoluble in water, soluble in non-polar ether/benzene | Insoluble in water, soluble in organic solvents; slightly denser than alkanes | Insoluble in water; slightly more soluble than alkenes in polar solvents due to $sp$ dipole |
| **Boiling Point Trends** | Increases regularly with molecular weight by $20\text{--}30^\circ\text{C}$ per $-\mathrm{CH_2}-$; branched isomers have lower b.p. due to spherical surface | Slightly lower than corresponding alkanes due to fewer hydrogens and reduced dispersion surface | Higher boiling points than corresponding alkanes and alkenes due to cylindrical $\pi$-electron polarizability |`
  },
  {
    id: 'kolbe-electrolytic-synthesis',
    number: '14.6',
    title: 'Kolbe\'s Electrolytic Synthesis of Hydrocarbons',
    learningOutcomes: [
      'Explain the fundamental electrochemical principle of Kolbe\'s synthesis',
      'Formulate electrode half-reactions for preparing alkanes from sodium acetate',
      'Detail the synthesis of alkenes from potassium succinate',
      'Detail the synthesis of alkynes from potassium maleate or fumarate'
    ],
    content: `### 14.6.1 Electrochemical Principle of Kolbe\'s Synthesis

In 1849, **Hermann Kolbe** established that electrolysis of a concentrated aqueous solution of the alkali metal (sodium or potassium) salt of a carboxylic acid yields a hydrocarbon at the **anode** accompanied by carbon dioxide gas, while hydrogen gas is evolved at the **cathode**.

* **General Thermodynamic Scheme:**
  $$2\mathrm{R-COO^-K^+} + 2\mathrm{H_2O} \\xrightarrow{\text{Electrolysis}} \mathrm{R-R} + 2\mathrm{CO_2\\uparrow} + 2\mathrm{KOH} + \mathrm{H_2\\uparrow}$$

---

### 14.6.2 Synthesis of Alkanes (Preparation of Ethane)
When a concentrated solution of **potassium acetate ($\mathrm{CH_3COOK}$)** is electrolyzed:

* **In Solution (Ionization):**
  $$2\mathrm{CH_3COOK} \rightleftharpoons 2\mathrm{CH_3COO^-} + 2\mathrm{K^+}$$
  $$2\mathrm{H_2O} \rightleftharpoons 2\mathrm{H^+} + 2\mathrm{OH^-}$$

* **At the Anode (Oxidation):**
  1. Acetate anions migrate to the positive anode and discharge two electrons, forming unstable acetate free radicals:
     $$2\mathrm{CH_3COO^-} - 2e^- \longrightarrow 2\mathrm{CH_3COO^\bullet} \quad \text{(Acetate free radical)}$$
  2. The acetate free radical instantaneously eliminates carbon dioxide to produce methyl free radicals:
     $$2\mathrm{CH_3COO^\bullet} \longrightarrow 2^\bullet\mathrm{CH_3} + 2\mathrm{CO_2\\uparrow}$$
  3. Two methyl free radicals dimerize to generate **ethane gas**:
     $$^\bullet\mathrm{CH_3} + ^\bullet\mathrm{CH_3} \longrightarrow \mathbf{CH_3-CH_3\\uparrow} \quad \text{(Ethane at Anode)}$$

* **At the Cathode (Reduction):**
  Water molecules (or $H^+$ ions) accept electrons to evolve **hydrogen gas**:
  $$2\mathrm{H_2O} + 2e^- \longrightarrow 2\mathrm{OH^-} + \mathbf{H_2\\uparrow} \quad \text{(Hydrogen at Cathode)}$$
  *(The residual solution becomes increasingly alkaline due to $\mathrm{KOH}$ accumulation).*

---

### 14.6.3 Synthesis of Alkenes (Preparation of Ethene)
Electrolysis of a concentrated aqueous solution of **potassium succinate** (salt of a dicarboxylic acid) produces **ethene (ethylene)** at the anode:
* **At the Anode:**
  $$\begin{aligned}
  \\underset{\text{Succinate anion}}{\begin{matrix} \mathrm{CH_2-COO^-} \\ | \\ \mathrm{CH_2-COO^-} \end{matrix}} - 2e^- &\longrightarrow \begin{matrix} \mathrm{CH_2-COO^\bullet} \\ | \\ \mathrm{CH_2-COO^\bullet} \end{matrix} \\
  &\longrightarrow \mathbf{CH_2=CH_2\\uparrow} \text{ (Ethene)} + 2\mathrm{CO_2\\uparrow}
  \end{aligned}$$

---

### 14.6.4 Synthesis of Alkynes (Preparation of Ethyne)
Electrolysis of a concentrated solution of **potassium maleate** (cis-isomer) or **potassium fumarate** (trans-isomer) yields **ethyne (acetylene)** at the anode:
* **At the Anode:**
  $$\begin{aligned}
  \\underset{\text{Maleate anion}}{\begin{matrix} \mathrm{CH-COO^-} \\ || \\ \mathrm{CH-COO^-} \end{matrix}} - 2e^- &\longrightarrow \begin{matrix} \mathrm{CH-COO^\bullet} \\ || \\ \mathrm{CH-COO^\bullet} \end{matrix} \\
  &\longrightarrow \mathbf{CH\equiv CH\\uparrow} \text{ (Ethyne)} + 2\mathrm{CO_2\\uparrow}
  \end{aligned}$$`
  }
];

// =========================================================================
// MODULE 2: SOLVED EXAMPLES & WORKED REACTION MECHANISMS
// =========================================================================

export const CHEMISTRY_UNIT14_WORKED: ChemistryUnit14WorkedExample[] = [
  {
    id: 'u14-worked-1',
    number: 1,
    title: 'Deducing Alkane Molecular Mass and Identity from Molar Mass Ratios',
    problem: 'A textbook analytical exercise presents a series of unbranched alkanes A, B, and C whose molar masses are measured as 16 g/mol, 44 g/mol, and 58 g/mol respectively. Deduce the exact molecular formula, IUPAC name, and structural formula for each compound.',
    givenData: [
      'General alkane formula: CnH(2n+2)',
      'Atomic masses: C = 12.01 g/mol, H = 1.008 g/mol',
      'Alkane A molar mass = 16 g/mol',
      'Alkane B molar mass = 44 g/mol',
      'Alkane C molar mass = 58 g/mol'
    ],
    formula: 'M = 12n + (2n + 2) = 14n + 2',
    steps: [
      'For Alkane A: 14n + 2 = 16 => 14n = 14 => n = 1. Molecular formula is CH4 (Methane).',
      'For Alkane B: 14n + 2 = 44 => 14n = 42 => n = 3. Molecular formula is C3H8 (Propane, CH3-CH2-CH3).',
      'For Alkane C: 14n + 2 = 58 => 14n = 56 => n = 4. Molecular formula is C4H10 (n-Butane, CH3-CH2-CH2-CH3).',
      'Check: Difference between B and C = 58 - 44 = 14 g/mol, exactly corresponding to one -CH2- homologous increment.'
    ],
    result: 'Alkane A is Methane (CH4), Alkane B is Propane (C3H8), and Alkane C is Butane (C4H10).',
    note: 'Confirms Textbook Exercise MCQ 2 graphical representation.'
  },
  {
    id: 'u14-worked-2',
    number: 2,
    title: 'Regioselective Addition: Markovnikov vs. Anti-Markovnikov Addition on Propene',
    problem: 'Formulate the major organic product and complete balanced chemical equations when propene (CH3-CH=CH2) is treated separately with: (a) HBr in the absence of peroxide, (b) HBr in the presence of benzoyl peroxide, and (c) HCl in the presence of benzoyl peroxide.',
    givenData: [
      'Substrate: Propene (CH3-CH=CH2, unsymmetrical alkene)',
      'Reagents: HBr (pure), HBr + peroxide, HCl + peroxide'
    ],
    formula: 'Markovnikov addition vs. Free-Radical Kharasch effect',
    steps: [
      'Case (a) - HBr without peroxide: Proceeds via ionic electrophilic addition following Markovnikov rule. H+ adds to C1 generating the more stable secondary carbocation (CH3-CH+-CH3). Bromide ion then attacks C2. Product: 2-Bromopropane (CH3-CH(Br)-CH3).',
      'Case (b) - HBr WITH peroxide: Peroxide undergoes homolytic fission to generate alkoxy radicals, which abstract H from HBr to produce Br•. Br• attacks C1 of propene to generate the more stable secondary carbon free radical (CH3-•CH-CH2Br). The radical abstracts H• from HBr. Product: 1-Bromopropane (CH3-CH2-CH2-Br, Anti-Markovnikov).',
      'Case (c) - HCl WITH peroxide: The H-Cl bond is too strong (431 kJ/mol) to undergo homolytic cleavage by alkoxy radicals. Therefore, the free radical pathway cannot operate, and the reaction reverts to normal ionic Markovnikov addition. Product: 2-Chloropropane [CH3-CH(Cl)-CH3].'
    ],
    result: '(a) 2-Bromopropane; (b) 1-Bromopropane; (c) 2-Chloropropane.',
    note: 'Proves that the Kharasch peroxide effect is strictly limited to HBr.'
  },
  {
    id: 'u14-worked-3',
    number: 3,
    title: 'Retrosynthetic Deduction of Alkene Structure from Ozonolysis Cleavage Products',
    problem: 'An unknown alkene (X) on ozonolysis followed by reduction with Zn and H2O yields an equimolar mixture of propan-2-one (acetone, CH3-CO-CH3) and ethanal (acetaldehyde, CH3-CHO). Determine the structural formula and IUPAC name of alkene X.',
    givenData: [
      'Ozonolysis cleavage product 1: Propan-2-one [(CH3)2C=O]',
      'Ozonolysis cleavage product 2: Ethanal [CH3-CH=O]'
    ],
    formula: 'Join carbonyl carbons by removing oxygen atoms and restoring the double bond',
    steps: [
      'Write carbonyl products facing their oxygen atoms: (CH3)2C=O + O=CH-CH3.',
      'Remove both oxygen atoms and unite the carbonyl carbon atoms with a double bond: (CH3)2C = CH-CH3.',
      'Identify the longest carbon chain containing the double bond: 4 carbons (but-2-ene).',
      'Number from the left to give the methyl substituent locant 2: 2-methylbut-2-ene.'
    ],
    result: 'Alkene X is 2-Methylbut-2-ene [(CH3)2C=CH-CH3].',
    note: 'Retrosynthetic ozonolysis is the standard NEB method for locating double bonds.'
  },
  {
    id: 'u14-worked-4',
    number: 4,
    title: 'Multi-Step Synthesis: Converting Methane into Ethyne and Ethene',
    problem: 'Outline complete reaction pathways with all reagents, conditions, and balanced equations to convert: (a) Methane into Ethyne (Acetylene), and (b) Methane into Ethene (Ethylene).',
    givenData: [
      'Starting material: Methane (CH4, 1-carbon alkane)',
      'Target products: Ethyne (CH≡CH, 2 carbons) and Ethene (CH2=CH2, 2 carbons)'
    ],
    formula: 'Chlorination -> Coupling / Wurtz / Haloform -> Elimination',
    steps: [
      'Part (a) Methane to Ethyne:',
      'Step 1: Chlorination of methane in excess Cl2 to form chloroform: CH4 + 3Cl2 --(hν)--> CHCl3 + 3HCl.',
      'Step 2: Heating chloroform with silver powder: 2CHCl3 + 6Ag --(Δ)--> CH≡CH + 6AgCl↓.',
      'Alternative industrial route: High-temperature pyrolysis at 1500 °C: 2CH4 --(1500 °C, electric arc)--> CH≡CH + 3H2.',
      'Part (b) Methane to Ethene:',
      'Step 1: Monochlorination of methane: CH4 + Cl2 --(diffused sunlight)--> CH3Cl + HCl.',
      'Step 2: Wurtz coupling to double carbon count: 2CH3Cl + 2Na --(dry ether, Δ)--> CH3-CH3 + 2NaCl.',
      'Step 3: Monochlorination of ethane: CH3-CH3 + Cl2 --(hν)--> CH3-CH2Cl + HCl.',
      'Step 4: Dehydrohalogenation with alcoholic KOH: CH3-CH2Cl + alc. KOH --(Δ)--> CH2=CH2 + KCl + H2O.'
    ],
    result: 'Successfully synthesized ethyne via chloroform/Ag, and ethene via Wurtz coupling followed by dehydrohalogenation.',
    note: 'Directly addresses Exercise Short Question 5 and Long Question 4.'
  },
  {
    id: 'u14-worked-5',
    number: 5,
    title: 'Chemical Identification of Unknown Hydrocarbons in Unlabelled Containers',
    problem: 'Two unlabelled reagent bottles contain but-2-ene and octane. A third bottle contains but-1-yne. Describe unambiguous chemical tests with observations and balanced equations to identify the contents of each bottle.',
    givenData: [
      'Bottle 1: But-2-ene (alkene, internal double bond)',
      'Bottle 2: Octane (saturated alkane)',
      'Bottle 3: But-1-yne (alkyne, terminal triple bond)'
    ],
    formula: 'Bromine water test + Ammoniacal AgNO3 test',
    steps: [
      'Step 1 (Distinguish Saturated vs. Unsaturated): Add 1 mL of Br2 in CCl4 (reddish-brown) to a sample from each bottle.',
      'Octane shows NO reaction; the reddish-brown colour persists.',
      'Both but-2-ene and but-1-yne decolorize bromine water rapidly to form colourless addition products.',
      'Step 2 (Distinguish Alkene from Terminal Alkyne): Add ammoniacal silver nitrate (Tollens reagent) to the two unsaturated samples.',
      'But-2-ene shows NO precipitate because it lacks an acidic terminal acetylenic proton.',
      'But-1-yne forms a heavy WHITE precipitate of silver butynide: CH3CH2C≡CH + [Ag(NH3)2]OH --> CH3CH2C≡CAg↓ (white) + 2NH3 + H2O.'
    ],
    result: 'Octane: Bromine water remains brown. But-2-ene: Bromine water decolorizes, no Tollens precipitate. But-1-yne: Bromine water decolorizes, forms white precipitate with Tollens reagent.',
    note: 'Directly answers Exercise Short Question 6.'
  },
  {
    id: 'u14-worked-6',
    number: 6,
    title: 'Kolbe\'s Electrolysis: Predicting Anode Products for Alkanes and Alkenes',
    problem: 'Predict the gaseous products evolved at the anode and write balanced electrode reactions during the electrolysis of: (a) concentrated aqueous potassium propanoate, and (b) concentrated aqueous potassium succinate.',
    givenData: [
      'Substrate (a): Potassium propanoate (CH3CH2COOK)',
      'Substrate (b): Potassium succinate (KOOC-CH2-CH2-COOK)'
    ],
    formula: '2R-COO- - 2e- --> R-R + 2CO2',
    steps: [
      'Substrate (a) - Potassium propanoate: Propanoate anions (CH3CH2COO-) migrate to the anode and lose electrons: 2CH3CH2COO- - 2e- --> 2CH3CH2COO• --> 2•CH2CH3 + 2CO2↑.',
      'The ethyl free radicals couple: •CH2CH3 + •CH2CH3 --> CH3CH2CH2CH3 (n-Butane).',
      'Anode products: n-Butane gas and Carbon dioxide gas.',
      'Substrate (b) - Potassium succinate: Succinate dianion (-OOC-CH2-CH2-COO-) loses 2 electrons at the anode: -OOC-CH2-CH2-COO- - 2e- --> •OOC-CH2-CH2-COO• --> •CH2-CH2• + 2CO2↑.',
      'The diradical undergoes internal ring/bond closure: •CH2-CH2• --> CH2=CH2 (Ethene).',
      'Anode products: Ethene gas and Carbon dioxide gas.'
    ],
    result: '(a) n-Butane + CO2; (b) Ethene + CO2.',
    note: 'Demonstrates carbon-carbon bond construction via Kolbe electrolysis.'
  }
];

// =========================================================================
// MODULE 3: EXERCISES & PRACTICE (ALL TEXTBOOK QUESTIONS COMPLETE)
// =========================================================================

export const CHEMISTRY_UNIT14_MCQS: ChemistryUnit14Mcq[] = [
  {
    id: 'u14-mcq-1',
    sourceId: 'Textbook Page 638, MCQ 1',
    question: 'Which type of hybridization does saturated hydrocarbon form?',
    choices: ['s³p', 'sp', 'sp²', 'sp³'],
    correct: 3,
    explanation: 'Saturated hydrocarbons (alkanes) possess four single sigma bonds per carbon atom directed toward the corners of a regular tetrahedron with 109.5° bond angles, which corresponds to sp³ hybridization.'
  },
  {
    id: 'u14-mcq-2',
    sourceId: 'Textbook Page 638, MCQ 2',
    question: 'Which of the following is correct on the basis of the textbook bar diagram showing the masses of three consecutive unbranched alkanes (A = 16 g/mol, B = 30 g/mol, C = 44 g/mol)?',
    choices: [
      'A is ethane, B is propane and C is butane.',
      'A is methane, B is propane and C is butane.',
      'A is methane, B is ethane and C is propane.',
      'A is propane, B is butane and C is pentane.'
    ],
    correct: 2,
    explanation: 'Molar mass of methane (CH₄) = 16 g/mol (A). Molar mass of ethane (C₂H₆) = 30 g/mol (B). Molar mass of propane (C₃H₈) = 44 g/mol (C). Each differs by 14 g/mol (one -CH₂- unit).'
  },
  {
    id: 'u14-mcq-3',
    sourceId: 'Textbook Page 638, MCQ 3',
    question: 'Which of the following is the general formula of an alkane?',
    choices: ['CnH2n+2', 'CnH2n-2', 'CnH2n', 'CnH2n+1'],
    correct: 0,
    explanation: 'Alkanes are open-chain saturated hydrocarbons whose general molecular formula is CnH2n+2. (CnH2n corresponds to alkenes, CnH2n-2 to alkynes, and CnH2n+1 to alkyl radicals).'
  },
  {
    id: 'u14-mcq-4',
    sourceId: 'Textbook Page 638, MCQ 4',
    question: 'What is B in the following chemical equation: CH₃COONa + B --(Δ)--> CH₄ + Na₂CO₃?',
    choices: ['Sodium hydroxide', 'Calcium hydroxide', 'Soda-lime', 'Soda-lime + heat'],
    correct: 3,
    explanation: 'The decarboxylation of sodium ethanoate requires heating with soda-lime (a dry mixture of NaOH and CaO in 3:1 ratio). Hence reagent B must supply soda-lime and thermal energy (heat).'
  },
  {
    id: 'u14-mcq-5',
    sourceId: 'Textbook Page 638, MCQ 5',
    question: 'Which of the following chemical equations is a perfect example of Wurtz\'s reaction?',
    choices: [
      'CH₃Cl + 2Na + Cl-CH₃ --(heat)--> CH₃-CH₃ + 2NaCl',
      'CH₃Cl + Na + Cl-CH₃ --(heat)--> CH₃-CH₃ + NaCl',
      'CH₃Cl + 2Na + Cl-CH₃ --(heat / dry ether)--> CH₃-CH₂-CH₃ + 2NaCl',
      '2CH₃Cl + 2Na --(heat / dry ether)--> CH₃-CH₃ + 2NaCl'
    ],
    correct: 3,
    explanation: 'Option (d) represents the correct stoichiometry (two moles of methyl chloride and two moles of sodium) and the mandatory anhydrous solvent condition (dry ether and heat) to yield ethane.'
  },
  {
    id: 'u14-mcq-6',
    sourceId: 'Textbook Page 638, MCQ 6',
    question: 'What type of hybridization is formed in an alkene double bond?',
    choices: ['sp³d', 'sp³', 'sp²', 'sp'],
    correct: 2,
    explanation: 'In an alkene, each doubly bonded carbon atom uses three sp² hybrid orbitals in a planar trigonal arrangement (120° bond angle) to form three σ-bonds, leaving one unhybridized 2p orbital to form a lateral π-bond.'
  },
  {
    id: 'u14-mcq-7',
    sourceId: 'Textbook Page 639, MCQ 7',
    question: 'What would be the product Y in the following sequence: CH₃CH₂Cl --(alc. KOH, Δ)--> Y + KCl + H₂O?',
    choices: ['Ethanol', 'Ethanal', '2-chloroethane', 'Ethene'],
    correct: 3,
    explanation: 'Alcoholic KOH acts as a powerful dehydrohalogenating base, inducing β-elimination of HCl from chloroethane to yield ethene (CH₂=CH₂). (Aqueous KOH would yield ethanol by nucleophilic substitution).'
  },
  {
    id: 'u14-mcq-8',
    sourceId: 'Textbook Page 639, MCQ 8',
    question: 'Choose the correct option matching the relations between the two columns: (A) Markovnikov\'s rule, (B) Wurtz\'s reaction, (C) Ozonolysis, (D) Baeyer\'s test.',
    choices: [
      'A-1, B-2, C-3, D-4',
      'A-4, B-3, C-2, D-1',
      'A-3, B-1, C-4, D-2',
      'A-2, B-4, C-1, D-3'
    ],
    correct: 1,
    explanation: 'A (Markovnikov\'s rule) gives 2-chloropropane (4); B (Wurtz reaction) produces butane from ethyl halide (3); C (Ozonolysis of propene) yields ethanal and methanal (2); D (Baeyer\'s test) uses alkaline KMnO₄/KOH (1). Match: A-4, B-3, C-2, D-1.'
  },
  {
    id: 'u14-mcq-9',
    sourceId: 'Textbook Page 639, MCQ 9',
    question: 'Which of the following assignments is correct for the table: P + alc. KOH -> Ethene; But-2-ene + Q -> Ethanal; Sodium ethanoate + NaOH/CaO -> R; Ethyne + S -> Ethanal?',
    choices: [
      'P-chloroethane, Q- Zn/H₂O, R-Methane, S- dil H₂SO₄+HgSO₄',
      'Q-chloroethane, R- Zn/H₂O, S-Methane, P- dil H₂SO₄+HgSO₄',
      'R-chloroethane, S- Zn/H₂O, P-Methane, Q- dil H₂SO₄+HgSO₄',
      'S-chloroethane, P- Zn/H₂O, Q-Methane, R- dil H₂SO₄+HgSO₄'
    ],
    correct: 0,
    explanation: 'P is chloroethane (dehydrohalogenated to ethene); Q is ozonolysis reduction with Zn/H₂O; R is methane (decarboxylation product); S is Kucharov hydration (dil. H₂SO₄ + 1% HgSO₄).'
  },
  {
    id: 'u14-mcq-10',
    sourceId: 'Textbook Page 639, MCQ 10',
    question: 'Which of the following is an alternative historical name (paraphrase) for alkane?',
    choices: ['Olefins', 'Ethylene', 'Acetylene', 'Paraffin'],
    correct: 3,
    explanation: 'Alkanes are known as paraffins (from Latin parum affinis = little reactivity). In contrast, alkenes are called olefins, and alkynes are called acetylenes.'
  }
];

export const CHEMISTRY_UNIT14_SHORT: ChemistryUnit14Question[] = [
  {
    sourceId: 'Textbook Page 639, Short Q1',
    question: 'How many isomers are there of the hydrocarbon C4H10? Write all possible isomers and write their IUPAC names.',
    answer: `**Isomer Analysis of Butane (C4H10):**
There are **two** structural (chain) isomers for the molecular formula $\mathrm{C_4H_{10}}$:

1. **n-Butane (Continuous unbranched chain):**
   * **Condensed Formula:** $\mathrm{CH_3-CH_2-CH_2-CH_3}$
   * **IUPAC Name:** **Butane**
   * **Physical Properties:** Boiling point = $-0.5^\circ\text{C}$

2. **Isobutane (Branched chain):**
   * **Condensed Formula:** $\mathrm{CH_3-CH(CH_3)-CH_3}$
   * **IUPAC Name:** **2-Methylpropane**
   * **Physical Properties:** Boiling point = $-11.7^\circ\text{C}$ (lower b.p. due to compact spherical shape reducing van der Waals surface area).`
  },
  {
    sourceId: 'Textbook Page 640, Short Q2',
    question: 'Suggest a possible reason why the peroxide effect is observed for HBr, but not for HCl or HI. Why is Wurtz reaction not a good method for preparing alkanes containing an odd number of carbon atoms? Explain with examples.',
    subparts: [
      {
        label: '(a)',
        prompt: 'Thermodynamic reason for the exclusivity of the peroxide effect to HBr:',
        answer: 'The peroxide effect operates via a free-radical chain mechanism. For HCl, the H-Cl bond is extremely strong (431 kJ/mol); alkoxy radicals cannot cleave it homolytically, making the first propagation step endothermically prohibitive. For HI, the H-I bond is weak (297 kJ/mol), but the resulting iodine radicals (I•) are bulky and lack sufficient energy to add across the alkene double bond; instead, they preferentially dimerize into molecular iodine (2I• -> I2). Only for HBr (366 kJ/mol) are BOTH propagation steps exothermic, allowing a rapid chain reaction.'
      },
      {
        label: '(b)',
        prompt: 'Why Wurtz reaction is unsuitable for odd-carbon alkanes:',
        answer: 'Preparing an odd-carbon alkane (e.g., propane, C3H8) requires coupling two different alkyl halides (e.g., CH3I and CH3CH2I) with sodium. Because sodium cannot distinguish between the two halides, three competing coupling reactions occur simultaneously: (1) CH3I + CH3I -> CH3-CH3 (ethane); (2) CH3CH2I + CH3CH2I -> CH3CH2CH2CH3 (butane); (3) CH3I + CH3CH2I -> CH3CH2CH3 (propane). This produces an inseparable ternary mixture with very close boiling points, resulting in poor yields of the desired odd alkane.'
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
        answer: '$$\mathrm{2CH_3CH_2Br + 2Na \\xrightarrow[\Delta]{dry\ ether} CH_3CH_2CH_2CH_3 + 2NaBr} \quad \text{(Synthesis of n-butane)}$$'
      },
      {
        label: '(b)',
        prompt: 'Kolbe\'s electrolysis:',
        answer: '$$\mathrm{2CH_3COOK + 2H_2O \\xrightarrow{Electrolysis} CH_3-CH_3\\uparrow (anode) + 2CO_2\\uparrow (anode) + 2KOH + H_2\\uparrow (cathode)}$$'
      },
      {
        label: '(c)',
        prompt: 'Decarboxylation reaction:',
        answer: '$$\mathrm{CH_3COONa + NaOH \\xrightarrow[\Delta]{CaO} CH_4\\uparrow + Na_2CO_3} \quad \text{(Methane synthesis)}$$'
      },
      {
        label: '(d)',
        prompt: 'Markovnikov\'s rule addition:',
        answer: '$$\mathrm{CH_3-CH=CH_2 + HBr \longrightarrow CH_3-CH(Br)-CH_3} \quad \text{(2-Bromopropane)}$$'
      },
      {
        label: '(e)',
        prompt: 'Dehydrohalogenation:',
        answer: '$$\mathrm{CH_3-CH_2-Cl + alc.\ KOH \\xrightarrow{\Delta} CH_2=CH_2 + KCl + H_2O} \quad \text{(Ethene synthesis)}$$'
      }
    ]
  },
  {
    sourceId: 'Textbook Page 640, Short Q4',
    question: 'Identify the compounds P, Q, R, S and T in the following reaction conditions where reactants, conditions, and products lie in the same row.',
    answer: `**Identification of Unknown Chemical Species:**

| Row | Reactant(s) | Condition(s) | Product(s) | Identified Compound & IUPAC Name |
| :---: | :--- | :--- | :--- | :--- |
| **1** | **P** | Alc. KOH, $\Delta$ | Propene | **P = 1-Chloropropane or 2-Chloropropane** ($\mathrm{CH_3CH_2CH_2Cl}$) |
| **2** | But-1-ene | **Q** | Propanal and methanal | **Q = $\mathrm{O_3}$ followed by $\mathrm{Zn / H_2O}$** (Reductive ozonolysis) |
| **3** | Sodium propanoate | $\mathrm{NaOH + CaO + \Delta}$ | **R** | **R = Ethane** ($\mathrm{CH_3-CH_3}$) |
| **4** | Propyne | **S** | Propan-2-one (acetone) | **S = $1\%\ \mathrm{HgSO_4} + 40\%\ \mathrm{H_2SO_4},\ 60^\circ\text{C}$** (Hydration) |
| **5** | **T** | Peroxide | 1-chloropropane | **Note on Textbook Item T:** Kharasch effect strictly requires $\mathrm{HBr}$. If the source intended 1-bromopropane, $\mathbf{T = \text{Propene } (\mathrm{CH_3CH=CH_2}) + \mathrm{HBr}}$. If strictly 1-chloropropane, $\mathbf{T = \text{Propene } + \mathrm{HCl}}$ does NOT give 1-chloro via peroxide; hence item T represents Propene with radical initiator. |`
  },
  {
    sourceId: 'Textbook Page 640, Short Q5',
    question: 'Convert methane into ethyne (acetylene) using appropriate chemical steps.',
    answer: `**Multi-Step Conversion of Methane to Ethyne:**

$$\mathrm{Methane\ (CH_4) \\xrightarrow{Cl_2 / h\nu} Chloroform\ (CHCl_3) \\xrightarrow{Ag\ powder,\ \Delta} Ethyne\ (CH\equiv CH)}$$

1. **Step 1: Exhaustive Chlorination:** Methane is heated with excess chlorine in the presence of light:
   $$\mathrm{CH_4 + 3Cl_2 \\xrightarrow{h\nu} CHCl_3 + 3HCl} \quad \text{(Trichloromethane / Chloroform)}$$
2. **Step 2: Silver Powder Dehalogenation:** Heating chloroform with freshly prepared silver dust:
   $$\mathrm{2CHCl_3 + 6Ag \\xrightarrow{\Delta} CH\equiv CH\\uparrow + 6AgCl\downarrow} \quad \text{(Ethyne / Acetylene)}$$

*(Alternative modern method: High-temperature electric-arc pyrolysis at $1500^\circ\text{C}$ with rapid water quenching: $2\mathrm{CH_4} \\xrightarrow{1500^\circ C} \mathrm{C_2H_2} + 3\mathrm{H_2}$).*`
  },
  {
    sourceId: 'Textbook Page 640, Short Q6',
    question: 'Two containers contain but-2-ene and octane. How do you recognize the presence of these compounds by a chemical test? Explain with a chemical equation.',
    answer: `**Distinction between But-2-ene (alkene) and Octane (alkane):**

Add $1\text{ mL}$ of **bromine dissolved in carbon tetrachloride ($\mathrm{Br_2 / CCl_4}$)** (reddish-brown colour) to a sample from each container:

1. **Octane (Container with Saturated Alkane):**
   * **Observation:** The reddish-brown colour of bromine **persists indefinitely** in the dark; no reaction occurs at room temperature.

2. **But-2-ene (Container with Unsaturated Alkene):**
   * **Observation:** The reddish-brown colour of bromine is **discharged immediately**, leaving a clear, colourless solution of 2,3-dibromobutane.
   * **Chemical Equation:**
     $$\mathrm{CH_3-CH=CH-CH_3 + \\underset{\text{Reddish-brown}}{Br_2} \\xrightarrow{CCl_4} \\underset{\text{2,3-Dibromobutane (Colourless)}}{CH_3-CH(Br)-CH(Br)-CH_3}}$$

*(Alternatively, Baeyer\'s alkaline $\mathrm{KMnO_4}$ test can be used: but-2-ene discharges the purple colour forming butane-2,3-diol and brown $\mathrm{MnO_2\downarrow}$, while octane does not react).*`
  },
  {
    sourceId: 'Textbook Page 640, Short Q7',
    question: 'Differentiate between the following pairs with suitable examples of each:',
    subparts: [
      {
        label: '(a)',
        prompt: 'Wurtz\'s reaction vs. Decarboxylation reaction:',
        answer: 'Wurtz reaction couples two alkyl halides with sodium in dry ether to yield a HIGHER alkane with double the carbon atoms (e.g., 2CH3Cl + 2Na -> CH3-CH3 + 2NaCl). Decarboxylation heats a sodium alkanoate with soda-lime (NaOH+CaO) to yield a LOWER alkane containing ONE LESS carbon atom than the salt (e.g., CH3COONa + NaOH -> CH4 + Na2CO3).'
      },
      {
        label: '(b)',
        prompt: 'Markovnikov\'s rule vs. Anti-Markovnikov\'s rule:',
        answer: 'Markovnikov\'s rule applies to ionic electrophilic addition in the absence of peroxides, where the negative part (Br-) attaches to the carbon with FEWER hydrogens (e.g., CH3CH=CH2 + HBr -> 2-bromopropane). Anti-Markovnikov\'s rule applies to free-radical addition of HBr in the presence of organic peroxides, directing the bromine radical to the carbon with MORE hydrogens (e.g., CH3CH=CH2 + HBr + peroxide -> 1-bromopropane).'
      },
      {
        label: '(c)',
        prompt: 'Olefins vs. Paraffins:',
        answer: 'Paraffins (alkanes, CnH2n+2) are saturated hydrocarbons containing only single bonds; they are chemically inert at room temperature and undergo substitution reactions. Olefins (alkenes, CnH2n) are unsaturated hydrocarbons containing a C=C double bond; they are reactive nucleophiles that readily undergo electrophilic addition reactions and form oily dihalides.'
      }
    ]
  },
  {
    sourceId: 'Textbook Page 640, Short Q8',
    question: 'What product would you obtain by the ozonolysis of following compounds?',
    subparts: [
      {
        label: '(a)',
        prompt: 'Ethene (CH2=CH2):',
        answer: 'Cleaves symmetrically to yield two molecules of **methanal (formaldehyde)**: $$\mathrm{CH_2=CH_2 + O_3 \\xrightarrow{Zn/H_2O} 2HCHO}$$'
      },
      {
        label: '(b)',
        prompt: 'Propene (CH3-CH=CH2):',
        answer: 'Cleaves into one molecule of **ethanal (acetaldehyde)** and one molecule of **methanal**: $$\mathrm{CH_3-CH=CH_2 + O_3 \\xrightarrow{Zn/H_2O} CH_3CHO + HCHO}$$'
      },
      {
        label: '(c)',
        prompt: 'But-2-ene (CH3-CH=CH-CH3):',
        answer: 'Cleaves symmetrically into two molecules of **ethanal (acetaldehyde)**: $$\mathrm{CH_3-CH=CH-CH_3 + O_3 \\xrightarrow{Zn/H_2O} 2CH_3CHO}$$'
      },
      {
        label: '(d)',
        prompt: '2-Methylbut-2-ene [(CH3)2C=CH-CH3]:',
        answer: 'Cleaves into **propan-2-one (acetone)** and **ethanal**: $$\mathrm{(CH_3)_2C=CH-CH_3 + O_3 \\xrightarrow{Zn/H_2O} CH_3COCH_3 + CH_3CHO}$$'
      },
      {
        label: '(e)',
        prompt: '2,3-Dimethylbut-2-ene [(CH3)2C=C(CH3)2]:',
        answer: 'Cleaves symmetrically into two molecules of **propan-2-one (acetone)**: $$\mathrm{(CH_3)_2C=C(CH_3)_2 + O_3 \\xrightarrow{Zn/H_2O} 2CH_3COCH_3}$$'
      }
    ]
  },
  {
    sourceId: 'Textbook Page 640, Short Q9',
    question: 'Addition reaction is impossible in alkanes and it is possible in alkenes and alkynes, but substitution reaction is possible in alkanes. Explain with an example of each.',
    answer: `**Mechanism of Reactivity in Saturated vs. Unsaturated Systems:**

1. **Why Addition is Impossible in Alkanes:**
   * In alkanes, every carbon atom is fully saturated with four strong localized $\sigma$-bonds ($sp^3$ hybridization).
   * Carbon cannot expand its octet to accommodate five bonds. For any new atom to enter, an existing $\mathrm{C-H}$ or $\mathrm{C-C}$ bond must first be severed.
   * Hence, alkanes can undergo only **substitution reactions** (e.g., photochemical chlorination):
     $$\mathrm{CH_4 + Cl_2 \\xrightarrow{h\nu} CH_3Cl + HCl}$$

2. **Why Addition is Favourable in Alkenes and Alkynes:**
   * Alkenes contain a $\mathrm{C=C}$ double bond ($1\sigma + 1\pi$) and alkynes contain a $\mathrm{C\equiv C}$ triple bond ($1\sigma + 2\pi$).
   * The lateral $\pi$-bonds are weaker ($264\text{ kJ mol}^{-1}$) than $\sigma$-bonds ($348\text{ kJ mol}^{-1}$) and have electron density exposed above and below the molecular plane.
   * Electrophiles readily attack this $\pi$-cloud, converting the weaker $\pi$-bond into two new, stronger $\sigma$-bonds with net energy release:
     $$\mathrm{CH_2=CH_2 + Br_2 \longrightarrow CH_2Br-CH_2Br}$$`
  },
  {
    sourceId: 'Textbook Page 640, Short Q10',
    question: 'CH3CH3, CH2=CH2 and CH≡CH, among these three compounds which one is most acidic? Explain with examples.',
    answer: `**Acidity Comparison: Ethane vs. Ethene vs. Ethyne:**

$$\mathbf{CH\equiv CH\ (Ethyne) > CH_2=CH_2\ (Ethene) > CH_3-CH_3\ (Ethane)}$$

* **Ethyne is by far the most acidic** of the three hydrocarbons ($\mathrm{p}K_a \approx 25$ for ethyne, $\sim 44$ for ethene, $\sim 50$ for ethane).

* **Theoretical Explanation Based on Hybridization:**
  1. The carbon in ethyne is **$sp$ hybridized** with **$50\%\text{ s-character}$**.
  2. The carbon in ethene is **$sp^2$ hybridized** with **$33.3\%\text{ s-character}$**.
  3. The carbon in ethane is **$sp^3$ hybridized** with **$25\%\text{ s-character}$**.
  4. Electrons in $s$-orbitals are held closer to the positively charged nucleus. Consequently, greater $s$-character increases the electronegativity of the carbon atom.
  5. The $sp$ carbon of ethyne strongly pulls the $\mathrm{C-H}$ bonding pair toward itself, polarizing the bond and facilitating the release of hydrogen as a proton ($H^+$). The resulting acetylide conjugate base ($-\mathrm{C\equiv C^-}$) is highly stabilized.

* **Experimental Proof:** Ethyne readily reacts with molten sodium to evolve hydrogen gas:
  $$\mathrm{2CH\equiv CH + 2Na \longrightarrow 2CH\equiv CNa + H_2\\uparrow}$$
  Ethane and ethene show no reaction under identical conditions.`
  },
  {
    sourceId: 'Textbook Page 640, Short Q11',
    question: 'Draw the orbital structures of methane, ethene and ethyne. Also mention the number and nature of bonds formed between carbon-carbon atoms in them.',
    answer: `**Comparative Orbital Structures & Bond Analysis:**

1. **Methane (CH4):**
   * **Hybridization:** $sp^3$ tetrahedral ($109.5^\circ$ bond angles).
   * **Bonding:** No $\mathrm{C-C}$ bond. Four equivalent $\mathrm{C-H}$ $\sigma$-bonds formed by axial overlap of carbon $sp^3$ hybrid orbitals with hydrogen $1s$ orbitals.

2. **Ethene (CH2=CH2):**
   * **Hybridization:** $sp^2$ trigonal planar ($120^\circ$ bond angles).
   * **Carbon-Carbon Bonds:** **Two bonds** between carbon atoms:
     * One strong axial **$\sigma$-bond** ($sp^2 - sp^2$ overlap).
     * One lateral **$\pi$-bond** ($2p_z - 2p_z$ unhybridized sideways overlap).
   * Total bonds in molecule: $5\sigma + 1\pi = 6$ bonds.

3. **Ethyne (CH≡CH):**
   * **Hybridization:** $sp$ linear ($180^\circ$ bond angle).
   * **Carbon-Carbon Bonds:** **Three bonds** between carbon atoms:
     * One strong axial **$\sigma$-bond** ($sp - sp$ overlap).
     * Two mutually perpendicular **$\pi$-bonds** ($2p_y - 2p_y$ and $2p_z - 2p_z$ sideways overlaps forming a cylindrical electron cloud).
   * Total bonds in molecule: $3\sigma + 2\pi = 5$ bonds.`
  }
];

export const CHEMISTRY_UNIT14_LONG: ChemistryUnit14Question[] = [
  {
    sourceId: 'Textbook Page 641, Long Q1',
    question: 'Alkanes are saturated hydrocarbons. How do we confirm this? Explain with examples. Alkanes are less acidic than alkynes; how do you elaborate this statement? What products would you obtain when ethane undergoes nitration and sulphonation individually? Explain with suitable examples.',
    answer: `**Comprehensive Evaluation of Saturated Hydrocarbons (Alkanes):**

### 1. Experimental Confirmation of Alkane Saturation:
To confirm that an alkane is saturated:
1. **Bromine Water Test:** Add bromine dissolved in $\mathrm{CCl_4}$ to the hydrocarbon. An alkane does NOT decolorize the reddish-brown bromine solution in the dark, confirming the absence of reactive $\pi$-bonds.
2. **Baeyer\'s Test:** Add cold alkaline $1\%\ \mathrm{KMnO_4}$ solution. The purple colour persists without forming brown $\mathrm{MnO_2\downarrow}$, confirming that no double or triple bonds are available for addition.
3. **Hydrogenation Test:** Alkanes cannot take up hydrogen gas even in the presence of active platinum or nickel catalysts at high pressure.

### 2. Acidic Nature: Alkanes vs. Alkynes:
* In alkanes (ethane, $\mathrm{CH_3-CH_3}$), the carbon is **$sp^3$ hybridized** ($25\%\text{ s-character}$). The electronegativity of $sp^3$ carbon is low ($2.5$), meaning the $\mathrm{C-H}$ bond is non-polar and the conjugate carbanion ($\mathrm{CH_3CH_2^-}$) is extremely unstable. Hence, alkanes are virtually non-acidic ($\mathrm{p}K_a \approx 50$).
* In terminal alkynes (ethyne, $\mathrm{CH\equiv CH}$), carbon is **$sp$ hybridized** ($50\%\text{ s-character}$). The high electronegativity of $sp$ carbon polarizes the $\mathrm{\equiv C-H}$ bond, making the terminal hydrogen weakly acidic ($\mathrm{p}K_a \approx 25$). Ethyne liberates $\mathrm{H_2}$ gas with sodium and forms insoluble acetylide precipitates with $\mathrm{Ag^+}$ and $\mathrm{Cu^+}$, reactions that alkanes cannot undergo.

### 3. Vapour-Phase Nitration of Ethane:
When ethane is treated with fuming nitric acid vapour at $400\text{--}450^\circ\text{C}$, both $\mathrm{C-H}$ substitution and $\mathrm{C-C}$ bond cleavage occur to produce a mixture of two nitroalkanes:
$$\mathrm{CH_3-CH_3 + HNO_3 \\xrightarrow{450^\circ C} \\underset{\text{Nitroethane (Major)}}{CH_3-CH_2-NO_2} + \\underset{\text{Nitromethane (Minor, via C-C cleavage)}}{CH_3-NO_2} + H_2O}$$

### 4. Sulphonation of Ethane:
Ethane reacts sluggishly with fuming sulphuric acid (oleum) upon prolonged heating at high temperature to yield ethanesulphonic acid:
$$\mathrm{CH_3-CH_3 + H_2SO_4(SO_3) \\xrightarrow{\Delta} CH_3-CH_2-SO_3H + H_2O} \quad \text{(Ethanesulphonic acid)}$$`
  },
  {
    sourceId: 'Textbook Page 641, Long Q2',
    question: 'Compare any three physical and any five chemical properties of alkanes, alkenes and alkynes in a properly formatted comparative table.',
    answer: `**Comprehensive Comparison of Physical and Chemical Properties:**

### I. Physical Properties Comparison:

| Physical Property | Alkanes (e.g., Ethane) | Alkenes (e.g., Ethene) | Alkynes (e.g., Ethyne) |
| :--- | :--- | :--- | :--- |
| **1. Physical State & Odour** | Colourless, odourless gas at room temp (b.p. $-88.6^\circ\text{C}$) | Colourless gas with faint sweetish pleasant odour (b.p. $-103.7^\circ\text{C}$) | Colourless gas with characteristic garlic-like odour due to impurities (b.p. $-84^\circ\text{C}$) |
| **2. Solubility in Water** | Completely insoluble in water; non-polar | Insoluble in water; soluble in alcohol and ether | Slightly soluble in water ($1\text{ vol}$ in $1\text{ vol } \mathrm{H_2O}$ at $15^\circ\text{C}$) due to polar $\equiv\mathrm{C-H}$ |
| **3. Density Relative to Water** | Very low density (gas); liquid alkanes have density $\approx 0.65\text{--}0.78\text{ g cm}^{-3}$ | Slightly denser than corresponding alkanes | Denser than corresponding alkenes due to compact linear packing |

### II. Chemical Properties Comparison:

| Chemical Reaction | Alkanes (Paraffins) | Alkenes (Olefins) | Alkynes (Acetylenes) |
| :--- | :--- | :--- | :--- |
| **1. Bromine Water ($\\mathrm{Br_2/CCl_4}$)** | **No reaction** in the dark; reddish-brown colour persists | **Decolorizes immediately** to form colourless 1,2-dibromoalkane | **Decolorizes rapidly** in two steps to form 1,1,2,2-tetrabromoalkane |
| **2. Baeyer\'s Reagent (alk. $\\mathrm{KMnO_4}$)** | **No reaction**; purple colour remains unchanged | Purple colour discharged; brown precipitate of $\mathrm{MnO_2\downarrow}$ and diol form | Purple colour discharged; cleaved into carboxylic acids or diketones |
| **3. Reaction with $\\mathrm{H_2 / Ni}$** | **No reaction** (already fully saturated) | Adds one mole of $\mathrm{H_2}$ at $200^\circ\text{C}$ to form alkane | Adds two moles of $\mathrm{H_2}$ in two stages to form alkane |
| **4. Action with Ammoniacal $\\mathrm{AgNO_3}$** | **No reaction** | **No reaction** | Terminal alkynes form a dense **white precipitate** of $\mathrm{Ag_2C_2\downarrow}$ |
| **5. Action with Halogens ($\\mathrm{Cl_2 / h\\nu}$)** | Undergoes **free-radical substitution** releasing $\mathrm{HCl}$ gas | Undergoes **electrophilic addition** across double bond; no $\mathrm{HCl}$ gas | Undergoes **two-stage electrophilic addition**; no $\mathrm{HCl}$ gas |`
  },
  {
    sourceId: 'Textbook Page 641, Long Q3',
    question: 'Study the following table in which three requirements for a complete chemical reaction are given. Write the structure and IUPAC name of P, Q, R, S, T, U, V, and W.',
    answer: `**Deduction of Species P through W from Reaction Conditions:**

| Code | Reactants | Conditions | Products | Structure & Systematic IUPAC Name |
| :---: | :--- | :--- | :--- | :--- |
| **P** | **P** | $\mathrm{Na / dry\ ether / \Delta}$ | $\mathrm{CH_3CH_2CH_2CH_3}$ | **P = Chloroethane / Bromoethane** ($\mathrm{CH_3CH_2Br}$) via Wurtz coupling. |
| **Q** | $\mathrm{CH_2=CH_2}$ | **Q** | $\mathrm{CH_3-CH_3}$ | **Q = $\mathrm{H_2 / Ni,\ 200^\circ\text{C}}$** (Catalytic hydrogenation). |
| **R** | $\mathrm{CH_3-CH_2Cl}$ | $\mathrm{alc.\ KOH,\ \Delta}$ | **R** | **R = Ethene** ($\mathrm{CH_2=CH_2}$) via dehydrohalogenation. |
| **S** | **S** | $\mathrm{HgSO_4 / H^+}$ | $\mathrm{CH_3CHO}$ | **S = Ethyne (Acetylene)** ($\mathrm{CH\equiv CH}$) via hydration. |
| **T** | $\mathrm{CH_3CH_2OH}$ | **T** | $\mathrm{CH_2=CH_2}$ | **T = $\mathrm{conc.\ H_2SO_4,\ 160\text{--}170^\circ\text{C}}$** (or $\mathrm{Al_2O_3,\ 350^\circ\text{C}$). |
| **U** | $\mathrm{CH\equiv CH}$ | $\mathrm{Na / liq.\ NH_3}$ | **U** | **U = Monosodium acetylide** ($\mathrm{CH\equiv CNa}$) $+ \mathrm{H_2\\uparrow}$. |
| **V** | **V** | $\mathrm{HCl}$ | $\mathrm{CH_3CHClCH_3}$ | **V = Propene** ($\mathrm{CH_3-CH=CH_2}$) via Markovnikov addition. |
| **W** | **W** | $\mathrm{NaOH / CaO,\ \Delta}$ | $\mathrm{CH_4}$ | **W = Sodium ethanoate (Sodium acetate)** ($\mathrm{CH_3COONa}$). |`
  },
  {
    sourceId: 'Textbook Page 641, Long Q4',
    question: 'Convert methane into ethene (ethylene) using a complete sequence of balanced equations and reagents.',
    answer: `**Four-Stage Chemical Conversion of Methane to Ethene:**

$$\mathrm{\\underset{\text{Methane}}{CH_4} \\xrightarrow{Cl_2 / h\nu} \\underset{\text{Chloromethane}}{CH_3Cl} \\xrightarrow{Na / ether} \\underset{\text{Ethane}}{CH_3CH_3} \\xrightarrow{Cl_2 / h\nu} \\underset{\text{Chloroethane}}{CH_3CH_2Cl} \\xrightarrow{alc.\ KOH} \\underset{\text{Ethene}}{CH_2=CH_2}}$$

1. **Step 1: Monochlorination of Methane:**
   $$\mathrm{CH_4 + Cl_2 \\xrightarrow{diffused\ sunlight} CH_3Cl + HCl} \quad \text{(Chloromethane)}$$
2. **Step 2: Wurtz Coupling to Double the Carbon Skeleton:**
   $$\mathrm{2CH_3Cl + 2Na \\xrightarrow[\Delta]{dry\ ether} CH_3-CH_3 + 2NaCl} \quad \text{(Ethane)}$$
3. **Step 3: Monochlorination of Ethane:**
   $$\mathrm{CH_3-CH_3 + Cl_2 \\xrightarrow{h\nu} CH_3-CH_2Cl + HCl} \quad \text{(Chloroethane)}$$
4. **Step 4: Base-Induced Dehydrohalogenation:**
   $$\mathrm{CH_3-CH_2Cl + alc.\ KOH \\xrightarrow{\Delta} CH_2=CH_2 + KCl + H_2O} \quad \text{(Ethene / Ethylene)}$$`
  },
  {
    sourceId: 'Textbook Page 641, Long Q5',
    question: 'What happens when ethane and its derivatives undergo the following chemical transformations? Write balanced chemical equations for each part:',
    subparts: [
      {
        label: '(a)',
        prompt: 'Ethane is treated with iodine:',
        answer: 'Ethane reacts reversibly with iodine to yield iodoethane and hydrogen iodide. Because HI is a strong reducing agent, the reaction achieves equilibrium unless an oxidant like HNO3 or HIO3 is added: $$\mathrm{C_2H_6 + I_2 \rightleftharpoons C_2H_5I + HI}$$'
      },
      {
        label: '(b)',
        prompt: 'Ethane is treated with concentrated nitric acid:',
        answer: 'In the vapour phase at 400–450 °C, ethane undergoes nitration and C-C cleavage to yield a mixture of nitroethane and nitromethane: $$\mathrm{C_2H_6 + HNO_3 \\xrightarrow{450^\circ C} C_2H_5NO_2 + CH_3NO_2 + H_2O}$$'
      },
      {
        label: '(c)',
        prompt: 'Ethane is treated with concentrated sulphuric acid:',
        answer: 'Ethane is inert toward cold concentrated H2SO4. Under prolonged heating with fuming sulphuric acid (oleum), it undergoes slow sulphonation to ethanesulphonic acid: $$\mathrm{C_2H_6 + H_2SO_4(SO_3) \\xrightarrow{\Delta} C_2H_5SO_3H + H_2O}$$'
      },
      {
        label: '(d)',
        prompt: 'Chloroethane is heated with sodium metal in the presence of dry ether:',
        answer: 'Undergoes symmetrical Wurtz coupling to produce n-butane and sodium chloride: $$\mathrm{2CH_3CH_2Cl + 2Na \\xrightarrow[\Delta]{dry\ ether} CH_3CH_2CH_2CH_3 + 2NaCl}$$'
      },
      {
        label: '(e)',
        prompt: 'Ethylene is heated with hydrogen in the presence of nickel catalyst:',
        answer: 'Undergoes catalytic hydrogenation (Sabatier-Senderens reaction) at 200–300 °C to yield ethane: $$\mathrm{CH_2=CH_2 + H_2 \\xrightarrow[200-300^\circ C]{Ni} CH_3-CH_3}$$'
      },
      {
        label: '(f)',
        prompt: 'Ethane is combusted with excess air:',
        answer: 'Burns completely with a blue non-sooty flame releasing carbon dioxide, water vapour, and high enthalpy: $$\mathrm{2C_2H_6 + 7O_2 \longrightarrow 4CO_2 + 6H_2O + \Delta H} \quad (\Delta H = -3120\text{ kJ mol}^{-1})$$'
      },
      {
        label: '(g)',
        prompt: 'Sodium acetate is heated with soda-lime:',
        answer: 'Undergoes decarboxylation to eliminate CO2 as sodium carbonate, yielding methane gas: $$\mathrm{CH_3COONa + NaOH \\xrightarrow[\Delta]{CaO} CH_4\\uparrow + Na_2CO_3}$$'
      },
      {
        label: '(h)',
        prompt: 'Chloroethane is heated with zinc and dilute hydrochloric acid:',
        answer: 'Nascent hydrogen generated by Zn + HCl reduces chloroethane to ethane: $$\mathrm{CH_3CH_2Cl + 2[H] \\xrightarrow{Zn + dil.\ HCl} CH_3-CH_3 + HCl}$$'
      }
    ]
  }
];

export const CHEMISTRY_UNIT14_ACTIVITIES: ChemistryUnit14Activity[] = [
  {
    number: 1,
    title: 'Project Work: Household & Industrial Hydrocarbon Classification Inventory',
    sourceRef: 'Textbook Page 642, Project Work',
    question: 'Make a list of 10 alkanes, alkenes and alkynes used in our daily life with the help of the internet or reference materials and classify each by class and real-world practical application.',
    answer: `**Comprehensive Ten-Member Daily Life Hydrocarbon Inventory:**

| S.N. | Name of the Compound | Chemical Formula | Hydrocarbon Class | Real-World Practical Application in Nepal & Worldwide |
| :---: | :--- | :--- | :--- | :--- |
| **1** | **Methane** | $\mathrm{CH_4}$ | Alkane | Primary component (60–70%) of domestic **biogas (gobar gas)** and compressed natural gas (CNG). |
| **2** | **Propane** | $\mathrm{C_3H_8}$ | Alkane | Major fuel constituent of Liquefied Petroleum Gas (**LPG domestic cooking cylinders**). |
| **3** | **Butane** | $\mathrm{C_4H_{10}}$ | Alkane | Liquefied fuel used in **cigarette lighters**, portable camping stoves, and LPG propellant blends. |
| **4** | **Octane** | $\mathrm{C_8H_{18}}$ | Alkane | Key constituent of commercial **petrol (gasoline)**; 2,2,4-trimethylpentane serves as octane standard 100. |
| **5** | **Paraffin Wax** | $\mathrm{C_{20}\text{--}C_{40}}$ | Alkane | Solid waxy alkane mixture used to manufacture **candles**, waterproofing coatings, and Vaseline. |
| **6** | **Ethene (Ethylene)** | $\mathrm{C_2H_4}$ | Alkene | Natural plant hormone used for **artificial fruit ripening** (bananas, mangoes) and making polythene plastics. |
| **7** | **Propene (Propylene)** | $\mathrm{C_3H_6}$ | Alkene | Industrial monomer polymerized into **polypropylene** for manufacturing buckets, pipes, and ropes. |
| **8** | **Buta-1,3-diene** | $\mathrm{C_4H_6}$ | Alkene (Diene) | Synthetic monomer copolymerized with styrene to produce **Buna-S synthetic rubber** for automobile tires. |
| **9** | **Ethyne (Acetylene)** | $\mathrm{C_2H_2}$ | Alkyne | Burned with oxygen in **oxy-acetylene welding torches** reaching temperatures above $3000^\circ\text{C}$ to cut steel. |
| **10** | **Propyne (Methylacetylene)** | $\mathrm{C_3H_4}$ | Alkyne | High-energy fuel component of MAPP gas used for industrial metal brazing and specialized cutting. |`
  }
];

export const CHEMISTRY_UNIT14_IMPORTANT: ChemistryUnit14Question[] = [
  {
    sourceId: 'NEB Board High-Yield Question 1',
    important: true,
    question: 'State Markovnikov\'s rule. Explain the mechanism of addition of HBr to propene. Why does the peroxide effect fail for HCl and HI?',
    answer: `**Comprehensive NEB Examination Review on Markovnikov & Kharasch Effects:**

1. **Statement of Markovnikov\'s Rule:** When an unsymmetrical reagent ($\\mathrm{HX}$) adds to an unsymmetrical alkene, the negative part of the reagent ($X^-$) attaches to the carbon atom involved in the double bond that possesses the fewer number of hydrogen atoms.
2. **Carbocation Mechanism:**
   * Electrophilic attack of $H^+$ on propene ($\mathrm{CH_3CH=CH_2}$) can generate either a $1^\circ$ carbocation ($\mathrm{CH_3CH_2CH_2^+}$) or a $2^\circ$ carbocation ($\mathrm{CH_3CH^+CH_3}$).
   * The $2^\circ$ carbocation is far more stable due to electron-donating inductive (+I) effects and 6 hyperconjugative structures (compared to only 2 in $1^\circ$).
   * Nucleophilic attack of $Br^-$ on the $2^\circ$ carbocation exclusively yields **2-bromopropane**.
3. **Failure of Peroxide Effect for HCl and HI:**
   * The peroxide effect relies on a free-radical chain mechanism.
   * For **HCl**, the $\mathrm{H-Cl}$ bond dissociation energy is too high ($431\text{ kJ mol}^{-1}$); alkoxy radicals cannot abstract hydrogen, making the first propagation step endothermic.
   * For **HI**, the $\mathrm{H-I}$ bond is weak ($297\text{ kJ mol}^{-1}$), but iodine radicals are bulky and endothermically unreactive toward alkenes; they dimerize into $I_2$.
   * Only for **HBr** are both propagation steps exothermic.`
  },
  {
    sourceId: 'NEB Board High-Yield Question 2',
    important: true,
    question: 'How is ethene prepared in the laboratory by dehydration of ethanol? Write the experimental conditions, temperature control, and side-reactions to avoid.',
    answer: `**Laboratory Preparation of Ethene via Ethanol Dehydration:**

* **Primary Reaction:** Heating excess concentrated sulphuric acid with ethanol in a $3:1$ volume ratio at **$160\text{--}170^\circ\text{C}$**:
  $$\mathrm{CH_3CH_2OH + conc.\ H_2SO_4 \\xrightarrow{160-170^\circ C} CH_2=CH_2\\uparrow + H_2O}$$
* **Critical Temperature Control:**
  * If the temperature is maintained at **$140^\circ\text{C}$** with excess ethanol, the reaction undergoes bimolecular substitution yielding **diethyl ether** instead of ethene:
    $$2\mathrm{CH_3CH_2OH} \\xrightarrow[140^\circ C]{conc.\ H_2SO_4} \mathrm{CH_3CH_2-O-CH_2CH_3} + \mathrm{H_2O}$$
  * Anhydrous aluminium sulphate and sand are added to the distillation flask to prevent frothing and bumping.`
  },
  {
    sourceId: 'NEB Board High-Yield Question 3',
    important: true,
    question: 'Explain the acidic nature of acetylene (ethyne). Describe two characteristic chemical reactions that differentiate ethyne from ethene.',
    answer: `**Origin of Terminal Alkyne Acidity & Diagnostic Tests:**

1. **Why Ethyne is Acidic:**
   * The carbon atoms in ethyne are **$sp$ hybridized** ($50\%\text{ s-character}$).
   * Because $s$-electrons are located closer to the carbon nucleus, $sp$ carbon has high electronegativity ($2.75$ on Pauling scale), pulling the $\mathrm{C-H}$ bonding electron pair inward.
   * This polarization allows terminal hydrogen to be displaced as a proton ($H^+$) by electropositive metals or heavy metal ions.
2. **Two Diagnostic Reactions Differentiating Ethyne from Ethene:**
   * **Reaction 1: Ammoniacal Silver Nitrate (Tollens' Reagent):**
     $$\mathrm{C_2H_2 + 2[Ag(NH_3)_2]OH \longrightarrow AgC\equiv CAg\downarrow \text{ (White ppt)} + 4NH_3 + 2H_2O}$$
     *(Ethene does NOT form any precipitate).*
   * **Reaction 2: Ammoniacal Cuprous Chloride:**
     $$\mathrm{C_2H_2 + 2[Cu(NH_3)_2]Cl \longrightarrow CuC\equiv CCu\downarrow \text{ (Chocolate-red ppt)} + 2NH_4Cl + 2NH_3}$$
     *(Ethene does NOT react).*`
  },
  {
    sourceId: 'NEB Board High-Yield Question 4',
    important: true,
    question: 'What is ozonolysis? How is ozonolysis utilized to determine the position of double bonds in an unknown alkene? Explain with an illustrative example.',
    answer: `**Ozonolysis as a Diagnostic Structural Tool:**

* **Definition:** Ozonolysis is the addition of ozone ($\mathrm{O_3}$) across a $\mathrm{C=C}$ double bond to form an ozonide, followed by reductive cleavage with $\mathrm{Zn / H_2O}$ into carbonyl fragments.
* **Structural Determination Principle:**
  * Every carbon atom of the original double bond is converted directly into a carbonyl carbon ($>\mathrm{C=O}$).
  * By isolating and identifying the resulting aldehydes and ketones, the original carbon skeleton is reconstructed by joining the two carbonyl carbons with a double bond.
* **Illustrative Deduction:**
  * An unknown alkene gives **propanone** [$\mathrm{(CH_3)_2C=O}$] and **ethanal** [$\mathrm{CH_3CHO}$].
  * Placing carbonyl oxygens face-to-face: $\mathrm{(CH_3)_2C=O + O=CH-CH_3}$.
  * Eliminating oxygen atoms yields: $\mathrm{(CH_3)_2C=CH-CH_3}$ (**2-methylbut-2-ene**).`
  },
  {
    sourceId: 'NEB Board High-Yield Question 5',
    important: true,
    question: 'Explain the mechanism of Kolbe\'s electrolytic synthesis for the preparation of ethane. What products are obtained at the anode and cathode?',
    answer: `**Detailed Electrochemical Mechanism of Kolbe\'s Synthesis:**

1. **Ionization in Aqueous Solution:**
   $$2\mathrm{CH_3COOK} \rightleftharpoons 2\mathrm{CH_3COO^-} + 2\mathrm{K^+}$$
   $$2\mathrm{H_2O} \rightleftharpoons 2\mathrm{H^+} + 2\mathrm{OH^-}$$
2. **Anodic Oxidation (At Positive Electrode):**
   * Acetate ions lose electrons to form transient acetate free radicals:
     $$2\mathrm{CH_3COO^-} - 2e^- \longrightarrow 2\mathrm{CH_3COO^\bullet}$$
   * Spontaneous decarboxylation yields methyl free radicals and carbon dioxide gas:
     $$2\mathrm{CH_3COO^\bullet} \longrightarrow 2^\bullet\mathrm{CH_3} + 2\mathrm{CO_2\\uparrow}$$
   * Symmetrical coupling of methyl radicals generates **ethane**:
     $$^\bullet\mathrm{CH_3} + ^\bullet\mathrm{CH_3} \longrightarrow \mathbf{CH_3-CH_3\\uparrow}$$
   * **Anode Products:** Ethane gas and Carbon dioxide gas.
3. **Cathodic Reduction (At Negative Electrode):**
   $$2\mathrm{H_2O} + 2e^- \longrightarrow 2\mathrm{OH^-} + \mathbf{H_2\\uparrow}$$
   * **Cathode Products:** Hydrogen gas; residual solution turns alkaline due to $\mathrm{KOH}$.`
  },
  {
    sourceId: 'NEB Board High-Yield Question 6',
    important: true,
    question: 'How do you chemically distinguish between 1-butyne (terminal alkyne) and 2-butyne (internal alkyne)? Write balanced chemical equations.',
    answer: `**Distinguishing Terminal Alkyne (But-1-yne) from Internal Alkyne (But-2-yne):**

* **Structural Difference:**
  * But-1-yne: $\mathrm{CH_3-CH_2-C\equiv C-H}$ (contains an acidic terminal acetylenic proton).
  * But-2-yne: $\mathrm{CH_3-C\equiv C-CH_3}$ (internal triple bond, no terminal hydrogen).

* **Diagnostic Tests:**
  1. **Tollens' Reagent (Ammoniacal $\mathrm{AgNO_3}$):**
     * **But-1-yne:** Readily forms a **white precipitate** of silver butynide:
       $$\mathrm{CH_3CH_2C\equiv CH + [Ag(NH_3)_2]OH \longrightarrow CH_3CH_2C\equiv CAg\downarrow \text{ (White ppt)} + 2NH_3 + H_2O}$$
     * **But-2-yne:** **No reaction**; solution remains clear.
  2. **Ammoniacal Cuprous Chloride:**
     * **But-1-yne:** Forms a **chocolate-red precipitate** of copper butynide:
       $$\mathrm{CH_3CH_2C\equiv CH + [Cu(NH_3)_2]Cl \longrightarrow CH_3CH_2C\equiv CCu\downarrow \text{ (Red ppt)} + NH_4Cl + NH_3}$$
     * **But-2-yne:** **No reaction**; solution remains clear.`
  }
];
