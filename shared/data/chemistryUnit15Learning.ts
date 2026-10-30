// Grade 11 Chemistry Unit 15: Aromatic Hydrocarbons Learning Content
// Master CDC Curriculum & 2024 Textbook Alignment (Printed pp. 643–663)

export type ChemistryUnit15Module = 'notes' | 'numericals' | 'exercises' | 'important';

export interface ChemistryUnit15Section {
  id: string;
  title: string;
  lectureNumber: number;
  learningOutcomes: string[];
  visual?: string;
  content: string;
}

export interface ChemistryUnit15WorkedExample {
  id: string;
  title: string;
  problem: string;
  steps: string[];
  result: string;
  explanation: string;
  note?: string;
}

export interface ChemistryUnit15Mcq {
  id: string;
  sourceId: string;
  question: string;
  choices: string[];
  correct: number;
  explanation: string;
}

export interface ChemistryUnit15QuestionSubpart {
  label: string;
  prompt: string;
  answer: string;
}

export interface ChemistryUnit15Question {
  id?: string;
  sourceId: string;
  question: string;
  answer?: string;
  subparts?: ChemistryUnit15QuestionSubpart[];
  important?: boolean;
}

export interface ChemistryUnit15Activity {
  id: string;
  title: string;
  type: string;
  aim: string;
  procedure: string[];
  observations: string;
  chemicalReaction?: string;
  safetyNote?: string;
}

export const CHEMISTRY_UNIT15_METADATA = {
  id: 'g11-chem-u15',
  unitNumber: 15,
  title: 'Aromatic Hydrocarbons (Arenes)',
  nepaliTitle: 'सुगन्धित हाइड्रोकार्बनहरू (एरोमेटिक यौगिकहरू)',
  curriculumBoard: 'CDC Nepal / NEB Grade 11 Chemistry',
  textbookEdition: 'CDC Secondary Education Curriculum 2024',
  totalLectures: 10,
  area: 'organic',
  status: 'complete',
  statusLabel: 'Four learning modules',
  description:
    'Comprehensive study of aromatic hydrocarbons: benzene, aromaticity criteria, Hückel’s (4n+2)π rule, Kekulé and resonance structures, isomerism, laboratory and industrial preparations, electrophilic aromatic substitution (SEAr) mechanism, directive influence of functional groups, addition and oxidation reactions, and uses/toxicity of arenes.'
};

export const CHEMISTRY_UNIT15_NOTES: ChemistryUnit15Section[] = [
  {
    id: 'u15-sec-1',
    lectureNumber: 1,
    title: 'Introduction to Arenes & Concept of Aromaticity',
    learningOutcomes: [
      'Define aromatic hydrocarbons (arenes) and distinguish them from aliphatic hydrocarbons',
      'Understand the historical origin of the term "aromatic" and its modern electronic meaning',
      'Classify benzenoid and non-benzenoid aromatic systems with representative examples'
    ],
    visual: 'resonance',
    content: `### 15.1 Historical Origin and Modern Meaning of Aromaticity

The word **aromatic** was originally derived from the Greek word *aroma* (meaning sweet-smelling or pleasant fragrance), because the earliest known members (such as oil of wintergreen, vanillin, and benzaldehyde) possessed pleasant odours.

However, in modern organic chemistry, **aromaticity** is not related to fragrance. Instead, it describes a unique state of extraordinary thermodynamic stability and chemical inertness resulting from a completely delocalized cyclic $\\pi$-electron cloud.

#### Distinctive Characteristics of Aromatic Compounds:
1. **High Carbon-to-Hydrogen Ratio:** Aromatic compounds have a high percentage of carbon (e.g. benzene $\\mathrm{C_6H_6}$ is $92.3\\%$ carbon by mass) and consequently burn with a characteristically smoky, sooty flame.
2. **Reluctance to Undergo Addition Reactions:** Despite possessing high formal unsaturation, they resist typical alkene addition reactions (such as decolourizing bromine water or Baeyer's reagent $\\mathrm{KMnO_4}$ under mild conditions).
3. **Predominance of Electrophilic Substitution:** They preferentially undergo **Electrophilic Aromatic Substitution ($\\mathrm{S_EAr}$)** reactions (such as nitration, sulphonation, halogenation, and Friedel–Crafts acylation/alkylation) in which ring aromaticity is retained.
4. **Extraordinary Thermodynamic Stability:** They possess significant **resonance energy** (stabilization energy) compared to hypothetical localized polyenes.

#### Classification of Aromatic Compounds:
1. **Benzenoid Aromatic Compounds:** Contain one or more benzene rings fused or isolated together.
   - *Monocyclic:* Benzene ($\\mathrm{C_6H_6}$), Toluene ($\\mathrm{C_6H_5CH_3}$), Phenol ($\\mathrm{C_6H_5OH}$).
   - *Polycyclic Fused:* Naphthalene ($\\mathrm{C_{10}H_8}$, two fused rings), Anthracene ($\\mathrm{C_{14}H_{10}}$, three linearly fused rings), Phenanthrene ($\\mathrm{C_{14}H_{10}}$, angularly fused).
   - *Isolated Polycyclic:* Biphenyl ($\\mathrm{C_6H_5-C_6H_5}$), Diphenylmethane.
2. **Non-Benzenoid Aromatic Compounds:** Highly conjugated cyclic molecules that do not possess a six-membered benzene ring yet exhibit aromatic stability according to Hückel's rule.
   - *Examples:* Cyclopentadienyl anion ($\\mathrm{C_5H_5^-}$), Tropylium cation ($\\mathrm{C_7H_7^+}$), Azulene ($\\mathrm{C_{10}H_8}$, fused 7- and 5-membered rings), Furan ($\\mathrm{C_4H_4O}$), Pyrrole ($\\mathrm{C_4H_5N}$), Pyridine ($\\mathrm{C_5H_5N}$).`
  },
  {
    id: 'u15-sec-2',
    lectureNumber: 2,
    title: "Hückel's (4n+2)π Electron Rule of Aromaticity",
    learningOutcomes: [
      "State and apply Hückel's Rule for determining aromatic character",
      "Differentiate between aromatic, anti-aromatic, and non-aromatic molecules",
      "Evaluate ring planarity, cyclic conjugation, and π-electron counts for monocyclic and polycyclic systems"
    ],
    visual: 'huckel-rule',
    content: `### 15.2 The Four Criteria of Aromaticity & Hückel's Rule

In 1931, the German physicist **Erich Hückel** formulated quantum-mechanical criteria governing aromatic stability. For a compound to be classified as **aromatic**, it must simultaneously fulfill four strict structural conditions:

1. **Cyclic Structure:** The molecule must be closed in a continuous ring.
2. **Planar (or Nearly Planar) Geometry:** All ring atoms must lie essentially in the same flat plane so that their unhybridized $p$-orbitals can overlap sideways continuously.
3. **Complete Conjugation:** Every ring atom must possess an unhybridized $p$-orbital (usually $sp^2$ or $sp$ hybridized), forming an unbroken cyclic $\\pi$-electron system with no intervening tetrahedral $sp^3$ saturated carbons.
4. **Hückel's Number of $\\pi$-Electrons:** The continuous cyclic conjugated system must contain exactly:
   $$\\mathbf{(4n + 2)\\pi\\ \\text{electrons}}$$
   where $n = 0, 1, 2, 3, \\dots$ is any non-negative integer.

#### Permitted Hückel $\\pi$-Electron Numbers:
- $n = 0$: $2\\pi$ electrons (e.g. cyclopropenyl cation $\\mathrm{C_3H_3^+}$)
- $n = 1$: $6\\pi$ electrons (e.g. benzene $\\mathrm{C_6H_6}$, pyridine $\\mathrm{C_5H_5N}$, cyclopentadienyl anion $\\mathrm{C_5H_5^-}$, tropylium cation $\\mathrm{C_7H_7^+}$)
- $n = 2$: $10\\pi$ electrons (e.g. naphthalene $\\mathrm{C_{10}H_8}$, azulene $\\mathrm{C_{10}H_8}$)
- $n = 3$: $14\\pi$ electrons (e.g. anthracene $\\mathrm{C_{14}H_{10}}$, phenanthrene $\\mathrm{C_{14}H_{10}}$)
- $n = 4$: $18\\pi$ electrons (e.g. [18]annulene)

#### Comparison Table: Aromatic vs. Anti-Aromatic vs. Non-Aromatic Systems:

| Property | Aromatic | Anti-Aromatic | Non-Aromatic |
| :--- | :--- | :--- | :--- |
| **Ring Geometry** | Cyclic and strictly planar | Cyclic and planar | Non-cyclic OR non-planar |
| **Conjugation** | Unbroken cyclic conjugation | Unbroken cyclic conjugation | Interrupted by $sp^3$ carbons |
| **$\\pi$-Electron Count** | $(4n + 2)\\pi$ electrons ($2, 6, 10, 14, \\dots$) | $4n\\pi$ electrons ($4, 8, 12, 16, \\dots$) | Any count |
| **Thermodynamic Stability**| Exceptionally stable (high resonance energy) | Highly unstable (destabilized vs open chain) | Normal stability similar to open-chain polyenes |
| **Representative Example** | Benzene ($6\\pi, n=1$) | Cyclobutadiene ($4\\pi, n=1$) | Cyclooctatetraene (non-planar tub, $8\\pi$) |

#### Why is Cyclooctatetraene (COT, $\\mathrm{C_8H_8}$) Non-Aromatic?
Cyclooctatetraene has 8 $\\pi$-electrons ($4n$ with $n=2$). If it were planar, it would be forced into anti-aromatic destabilization. To avoid this energetic penalty, COT flexes into a non-planar **tub-shaped conformation**, destroying the parallel overlap between adjacent $p$-orbitals. Thus, it acts simply as an ordinary conjugated polyene and is **non-aromatic**.`
  },
  {
    id: 'u15-sec-3',
    lectureNumber: 3,
    title: 'Structure, Resonance & Orbital Architecture of Benzene',
    learningOutcomes: [
      'Analyze the historical Kekulé proposal and its structural limitations',
      'Explain the resonance hybrid model, resonance energy, and bond length equivalence in benzene',
      'Describe the sp² orbital hybridization and continuous delocalized π-electron cloud'
    ],
    visual: 'resonance',
    content: `### 15.3 Molecular Formula and Structural Challenges of Benzene

Benzene was first isolated by **Michael Faraday** in 1825 from illuminating gas and synthesized by **Eilhard Mitscherlich** in 1834. Its elemental analysis established the molecular formula:
$$\\mathrm{C_6H_6} \\quad (M_r = 78.11\\ \\text{g/mol})$$

This formula implies a high degree of unsaturation (degree of unsaturation index = 4), equivalent to four rings/double bonds. Yet benzene did not undergo typical addition reactions of alkenes.

#### 15.3.1 Kekulé's Dynamic Equilibrium Hypothesis (1865)
August Kekulé proposed that benzene consists of a regular planar hexagonal ring of six carbon atoms with alternating single and double bonds:
$$\\mathrm{C_1=C_2-C_3=C_4-C_5=C_6-C_1 \\rightleftharpoons C_1-C_2=C_3-C_4=C_5-C_6=C_1}$$

#### Defects of Kekulé's Formula:
1. **Failure to Explain Chemical Inertness:** Alkenes rapidly decolourize cold alkaline $\\mathrm{KMnO_4}$ and bromine water, whereas benzene is inert to these reagents under ordinary conditions.
2. **Failure to Explain Single o-Disubstituted Derivative:** If alternating bonds were static, 1,2-dimethylbenzene (o-xylene) should exist as two distinct isomers (one with a $\\mathrm{C=C}$ double bond between substituted carbons, and one with a $\\mathrm{C-C}$ single bond). However, only **one single** ortho-xylene isomer exists in nature. Kekulé attempted to explain this by assuming an extraordinarily rapid oscillation between the two structures.
3. **Failure to Explain Equal Bond Lengths:** X-ray diffraction shows all six carbon–carbon bonds in benzene are strictly identical at:
   $$\\mathbf{1.39\\ \\text{\\AA}\\ (139\\ \\text{pm})}$$
   This value is exactly intermediate between an isolated single $\\mathrm{C-C}$ bond ($1.54\\ \\text{\\AA}$) and an isolated double $\\mathrm{C=C}$ bond ($1.34\\ \\text{\\AA}$).

#### 15.3.2 Modern Resonance Theory
Benzene is a **resonance hybrid** of two principal Kekulé contributing structures (I and II) and three minor Dewar structures (III, IV, V with long cross-ring bonds):
- The actual molecule cannot be represented by any single classical Lewis structure.
- The hybrid is depicted by a regular hexagon containing an inscribed circle representing six fully delocalized $\\pi$-electrons.

#### Resonance Stabilization Energy of Benzene:
The heat of hydrogenation of cyclohexene (one $\\mathrm{C=C}$ double bond) to cyclohexane is:
$$\\mathrm{C_6H_{10} + H_2 \\rightarrow C_6H_{12}} \\quad \\Delta H^\\circ = -119.5\\ \\text{kJ/mol}$$

If benzene were a localized cyclohexatriene with three independent double bonds, its expected heat of hydrogenation would be:
$$\\Delta H^\\circ_{\\text{calculated}} = 3 \\times (-119.5) = -358.5\\ \\text{kJ/mol}$$

However, the experimental heat of hydrogenation of benzene is only $-207.9\\ \\text{kJ/mol}$:
$$\\mathrm{C_6H_6 + 3\\,H_2 \\xrightarrow{Ni} C_6H_{12}} \\quad \\Delta H^\\circ_{\\text{experimental}} = -207.9\\ \\text{kJ/mol}$$

The difference represents the **Resonance Energy (Stabilization Energy)**:
$$\\text{Resonance Energy} = |-358.5 - (-207.9)| = \\mathbf{150.6\\ \\text{kJ/mol}\\ (36.0\\ \\text{kcal/mol})}$$
This massive thermodynamic stabilization accounts for benzene's chemical reluctance to undergo addition reactions that would destroy this aromatic stabilization.

#### 15.3.3 Orbital Hybridization Architecture
- Each of the six carbon atoms is in an **$sp^2$ hybridized state**.
- The three $sp^2$ hybrid orbitals lie in a horizontal plane at $120^\\circ$ angles to each other.
- Two $sp^2$ orbitals overlap axially ($sp^2-sp^2$) with adjacent carbons forming a hexagonal carbon framework ($\\,6\\,\\mathrm{C-C}\\ \\sigma\\text{-bonds}$).
- The third $sp^2$ orbital overlaps axially ($sp^2-1s$) with a hydrogen atom forming $6\\,\\mathrm{C-H}\\ \\sigma\\text{-bonds}$.
- Each carbon possesses one unhybridized $2p_z$ orbital oriented perpendicularly to the molecular plane.
- These six parallel $2p_z$ orbitals overlap laterally continuously around the ring, forming two continuous doughnut-shaped **delocalized $\\pi$-electron clouds**—one above and one below the plane of the hexagonal ring.`
  },
  {
    id: 'u15-sec-4',
    lectureNumber: 4,
    title: 'Nomenclature & Isomerism of Benzene Derivatives',
    learningOutcomes: [
      'Name monosubstituted, disubstituted, and polysubstituted benzene derivatives by IUPAC rules',
      'Distinguish ortho, meta, and para positional isomerism in disubstituted arenes',
      'Identify vicinal, unsymmetrical, and symmetrical configurations in trisubstituted benzenes'
    ],
    visual: 'orientation',
    content: `### 15.4 IUPAC Nomenclature and Positional Isomerism

In the IUPAC system, benzene is regarded as the parent hydrocarbon.

#### 1. Monosubstituted Benzenes:
- All six ring hydrogen positions are chemically equivalent; therefore, monosubstitution produces **only one single isomer**.
- Simple substituents are prefixed to *benzene*:
  - Chlorobenzene ($\\mathrm{C_6H_5Cl}$)
  - Nitrobenzene ($\\mathrm{C_6H_5NO_2}$)
  - Ethylbenzene ($\\mathrm{C_6H_5CH_2CH_3}$)
- Many derivatives retain traditional IUPAC-accepted common names:
  - Methylbenzene $\\rightarrow$ **Toluene** ($\\mathrm{C_6H_5CH_3}$)
  - Hydroxybenzene $\\rightarrow$ **Phenol** ($\\mathrm{C_6H_5OH}$)
  - Aminobenzene $\\rightarrow$ **Aniline** ($\\mathrm{C_6H_5NH_2}$)
  - Methoxybenzene $\\rightarrow$ **Anisole** ($\\mathrm{C_6H_5OCH_3}$)
  - Benzenecarboxylic acid $\\rightarrow$ **Benzoic acid** ($\\mathrm{C_6H_5COOH}$)
  - Benzenecarbaldehyde $\\rightarrow$ **Benzaldehyde** ($\\mathrm{C_6H_5CHO}$)

#### 2. Disubstituted Benzenes:
When two substituents are attached to the ring, **three positional isomers** are possible:
1. **Ortho ($o$-) or 1,2-Disubstituted:** Substituents on adjacent carbons (carbons 1 and 2).
   - E.g. $1,2$-dichlorobenzene ($o$-dichlorobenzene)
2. **Meta ($m$-) or 1,3-Disubstituted:** Substituents separated by one intervening carbon (carbons 1 and 3).
   - E.g. $1,3$-dichlorobenzene ($m$-dichlorobenzene)
3. **Para ($p$-) or 1,4-Disubstituted:** Substituents directly opposite each other across the ring (carbons 1 and 4).
   - E.g. $1,4$-dichlorobenzene ($p$-dichlorobenzene)

#### 3. Trisubstituted Benzenes:
When three identical substituents are attached, three positional isomers exist:
1. **Vicinal (vic-) or 1,2,3-Trisubstituted:** e.g. $1,2,3$-trimethylbenzene (hemimellitene)
2. **Unsymmetrical (unsym-) or 1,2,4-Trisubstituted:** e.g. $1,2,4$-trimethylbenzene (pseudocumene)
3. **Symmetrical (sym-) or 1,3,5-Trisubstituted:** e.g. $1,3,5$-trimethylbenzene (mesitylene)`
  },
  {
    id: 'u15-sec-5',
    lectureNumber: 5,
    title: 'Laboratory & Industrial Preparation of Benzene',
    learningOutcomes: [
      'Write balanced chemical equations for decarboxylation of sodium benzoate with soda lime',
      'Explain the reduction of phenol using zinc dust',
      'Detail cyclic polymerization (trimerization) of ethyne at elevated temperatures',
      'Describe industrial production via catalytic reforming (platforming) of petroleum fractions'
    ],
    visual: 'mechanism',
    content: `### 15.5 Synthetic Methods for Benzene

Benzene is prepared in the laboratory and industrial scale using well-established chemical pathways:

#### 1. Decarboxylation of Sodium Benzoate (Laboratory Method)
When anhydrous sodium benzoate is intimately mixed with **soda lime** (a solid mixture of $\\mathrm{NaOH}$ and $\\mathrm{CaO}$ in a $3:1$ ratio) and heated strongly in a hard glass test tube, it undergoes decarboxylation to yield benzene:
$$\\mathrm{C_6H_5COONa + NaOH \\xrightarrow{CaO,\\ \\Delta} C_6H_6 + Na_2CO_3}$$

*Function of $\\mathrm{CaO}$:* Calcium oxide does not participate directly in the reaction but prevents $\\mathrm{NaOH}$ from deliquescing (absorbing atmospheric moisture) and reduces the melting point of the mixture, preventing the glass tube from fusing or cracking.

#### 2. Reduction of Phenol by Zinc Dust
When phenol vapour is passed over heated **zinc dust** (or distilled in an iron retort with zinc powder), the phenolic oxygen is extracted by zinc, reducing phenol to benzene:
$$\\mathrm{C_6H_5OH + Zn \\xrightarrow{\\Delta} C_6H_6 + ZnO}$$

#### 3. Cyclic Polymerization (Trimerization) of Ethyne
When ethyne (acetylene) gas is passed through a **red-hot iron or copper tube** maintained at $873\\ \\text{K}\\ (600^\\circ\\text{C})$, three molecules of ethyne undergo cyclic trimerization to form benzene:
$$\\mathrm{3\\,HC\\equiv CH \\xrightarrow{Fe\\ tube,\\ 873\\ K} C_6H_6}$$

#### 4. Hydrolysis (Desulphonation) of Benzenesulphonic Acid
Benzenesulphonic acid is refluxed with dilute hydrochloric acid or treated with superheated steam at $150-200^\\circ\\text{C}$ to regenerate benzene:
$$\\mathrm{C_6H_5SO_3H + H_2O \\xrightarrow{dil.\\ HCl,\\ 150-200^\\circ C} C_6H_6 + H_2SO_4}$$

#### 5. Reduction of Benzenediazonium Chloride
Benzenediazonium chloride is reduced to benzene by aqueous **hypophosphorous acid** (phosphinic acid, $\\mathrm{H_3PO_2}$) in the presence of copper(I) salts as catalyst:
$$\\mathrm{C_6H_5N_2^+Cl^- + H_3PO_2 + H_2O \\xrightarrow{Cu^+} C_6H_6 + N_2 + H_3PO_3 + HCl}$$

#### 6. Industrial Preparation by Catalytic Reforming (Platforming)
In petroleum refineries, $n$-hexane obtained from fractional distillation of crude oil is passed over a **platinum supported on alumina catalyst** (or $\\mathrm{Cr_2O_3-Al_2O_3}$) at $500^\\circ\\text{C}$ and $10-20\\ \\text{atm}$ pressure:
$$\\mathrm{CH_3(CH_2)_4CH_3 \\xrightarrow{Pt/Al_2O_3,\\ 500^\\circ C} C_6H_6 + 4\\,H_2}$$
The alkane undergoes dehydrogenation followed by ring cyclization (dehydrocyclization).`
  },
  {
    id: 'u15-sec-6',
    lectureNumber: 6,
    title: 'Physical Properties & General SEAr Mechanism',
    learningOutcomes: [
      'Summarize the physical properties, density, boiling point, and solubility of benzene',
      'Detail the 3-step general mechanism of Electrophilic Aromatic Substitution (SEAr)',
      'Explain the nature of the arenium ion (sigma complex) and its resonance stabilization'
    ],
    visual: 'mechanism',
    content: `### 15.6 Physical Properties of Benzene

1. **State and Appearance:** Colorless, highly refractive, volatile liquid with a characteristic pleasant aromatic odour.
2. **Boiling and Freezing Points:** 
   - Normal boiling point: $80.1^\\circ\\text{C}\\ (353.3\\ \\text{K})$
   - Freezing (melting) point: $5.5^\\circ\\text{C}\\ (278.7\\ \\text{K})$, solidifying into a white crystalline mass on cooling in ice.
3. **Density:** Lighter than water, with a relative density of $0.879\\ \\text{g/cm}^3$ at $20^\\circ\\text{C}$.
4. **Solubility:** Benzene is essentially insoluble (immiscible) in polar water due to lack of hydrogen bonding, but completely miscible with non-polar organic solvents like diethyl ether, ethanol, chloroform, and carbon tetrachloride.
5. **Flammability:** Highly inflammable; burns with a **smoky, luminous flame** because its high carbon percentage ($92.3\\%$) leads to incomplete combustion and incandescent unburnt carbon particles.
6. **Toxicity:** Benzene vapours are toxic. Prolonged inhalation causes bone-marrow depression, aplastic anaemia, and leukemia (classified as a **Group 1 Human Carcinogen**).

---

### 15.7 General Mechanism of Electrophilic Aromatic Substitution ($\\mathrm{S_EAr}$)

The electron-rich delocalized $\\pi$-electron cloud above and below the benzene ring acts as a nucleophile, attracting electrophiles (electron-deficient species, $\\mathrm{E^+}$).

The substitution reaction proceeds via a universal **three-step mechanism**:

#### Step 1: Generation of the Electrophile ($\\mathrm{E^+}$)
The attacking electrophile is generated using a suitable catalyst (often a Lewis acid like $\\mathrm{FeCl_3}, \\mathrm{AlCl_3}$ or a strong Brønsted acid like conc. $\\mathrm{H_2SO_4}$):
$$\\mathrm{E-Nu + Lewis\\ Acid \\rightarrow E^+ + [Nu-Lewis\\ Acid]^-}$$

#### Step 2: Formation of the Arenium Ion ($\\sigma$-Complex / Wheland Intermediate)
The electrophile $\\mathrm{E^+}$ attacks the nucleophilic $\\pi$-cloud of the benzene ring. Two $\\pi$-electrons are extracted to form a new covalent $\\mathrm{C-E}$ $\\sigma$-bond. This disrupts the aromatic ring sextet, creating a positively charged **arenium ion** (or $\\sigma$-complex):
- The carbon atom bonded to the electrophile shifts from planar $sp^2$ to tetrahedral $sp^3$ hybridization.
- The remaining four $\\pi$-electrons are delocalized over the five remaining $sp^2$ carbons.
- The positive charge is distributed by resonance over the two *ortho* and one *para* positions relative to the $sp^3$ carbon.
- This step is **slow and rate-determining (RDS)** because it requires overcoming the high resonance stabilization energy of the aromatic ring.

#### Step 3: Deprotonation (Loss of Proton) to Restore Aromaticity
The base ($[Nu-\\text{Lewis Acid}]^-$) abstracts a proton ($\\,\\mathrm{H^+}\\,)$ from the $sp^3$ tetrahedral carbon.
- The electron pair from the departing $\\mathrm{C-H}$ $\\sigma$-bond enters the ring, regenerating the continuous aromatic cyclic sextet of six delocalized $\\pi$-electrons.
- The product is an aromatic substituted benzene.
- This step is **rapid and highly exothermic** because the large resonance stabilization energy of the aromatic ring ($150.6\\ \\text{kJ/mol}$) is fully restored.`
  },
  {
    id: 'u15-sec-7',
    lectureNumber: 7,
    title: 'Characteristic Chemical Reactions & Directive Influence',
    learningOutcomes: [
      'Write balanced equations for nitration, sulphonation, halogenation, and Friedel–Crafts reactions of benzene',
      'Explain addition reactions (hydrogenation and UV-induced chlorination to BHC)',
      'Detail catalytic vapor oxidation to maleic anhydride',
      'Analyze activating ortho-para directing and deactivating meta directing functional group effects'
    ],
    visual: 'orientation',
    content: `### 15.8 Characteristic Electrophilic Substitutions of Benzene

#### 1. Nitration
Benzene reacts with a **nitrating mixture** (concentrated $\\mathrm{HNO_3}$ and concentrated $\\mathrm{H_2SO_4}$ in $1:1$ volume ratio) at $50-60^\\circ\\text{C}$ to yield **nitrobenzene**:
$$\\mathrm{C_6H_6 + HNO_3 \\xrightarrow{conc.\\ H_2SO_4,\\ 50-60^\\circ C} C_6H_5NO_2 + H_2O}$$

- *Electrophile:* Nitronium ion ($\\mathrm{NO_2^+}$).
- *Role of $\\mathrm{H_2SO_4}$:* Acts as a Brønsted acid to protonate nitric acid, generating the active nitronium electrophile:
  $$\\mathrm{HNO_3 + 2\\,H_2SO_4 \\rightleftharpoons NO_2^+ + H_3O^+ + 2\\,HSO_4^-}$$
- *Temperature Control:* If heated above $100^\\circ\\text{C}$, further nitration occurs yielding $1,3$-dinitrobenzene and eventually $1,3,5$-trinitrobenzene.

#### 2. Sulphonation
Benzene is heated under reflux with fuming sulphuric acid (**oleum**, $\\mathrm{H_2SO_4 + SO_3}$) at $80^\\circ\\text{C}$ to yield **benzenesulphonic acid**:
$$\\mathrm{C_6H_6 + SO_3 \\xrightarrow{H_2SO_4,\\ 80^\\circ C} C_6H_5SO_3H}$$
- *Electrophile:* Neutral sulphur trioxide molecule ($\\mathrm{SO_3}$), where the strongly electronegative oxygen atoms render the central sulphur atom powerfully electrophilic.

#### 3. Halogenation (Chlorination & Bromination)
Benzene reacts with chlorine or bromine in the **dark and at room temperature** in the presence of a **halogen carrier** (anhydrous Lewis acid: $\\mathrm{FeCl_3, FeBr_3, AlCl_3}$):
$$\\mathrm{C_6H_6 + Cl_2 \\xrightarrow{anhyd.\\ FeCl_3} C_6H_5Cl + HCl}$$
- *Electrophile:* Chloronium ion ($\\mathrm{Cl^+}$) generated by:
  $$\\mathrm{Cl_2 + FeCl_3 \\rightleftharpoons Cl^+ + [FeCl_4]^-}$$

#### 4. Friedel–Crafts Alkylation
Benzene reacts with an alkyl halide (e.g. chloromethane) in the presence of anhydrous aluminium chloride to yield an alkylbenzene (**toluene**):
$$\\mathrm{C_6H_6 + CH_3Cl \\xrightarrow{anhyd.\\ AlCl_3} C_6H_5CH_3 + HCl}$$
- *Electrophile:* Methyl carbocation ($\\mathrm{CH_3^+}$).
- *Limitation:* The introduced alkyl group activates the ring toward further substitution, leading to polyalkylation (formation of xylenes). Furthermore, longer alkyl chains (like $n$-propyl chloride) undergo carbocation rearrangement to yield isopropylbenzene (cumene).

#### 5. Friedel–Crafts Acylation
Benzene reacts with an acid chloride (e.g. acetyl chloride) in the presence of anhydrous $\\mathrm{AlCl_3}$ to form an aromatic ketone (**acetophenone**):
$$\\mathrm{C_6H_6 + CH_3COCl \\xrightarrow{anhyd.\\ AlCl_3} C_6H_5COCH_3 + HCl}$$
- *Advantage:* Acylium ion ($\\mathrm{CH_3-C^+\\!=O}$) is resonance-stabilized and does not rearrange. The acyl group deactivates the ring, preventing polyacylation.

---

### 15.9 Addition and Oxidation Reactions of Benzene

#### 1. Catalytic Hydrogenation (Addition of $\\mathrm{H_2}$)
When benzene vapour is mixed with hydrogen and passed over finely divided nickel catalyst at $200^\\circ\\text{C}$ ($473\\ \\text{K}$), three molecules of hydrogen add across the ring to form **cyclohexane**:
$$\\mathrm{C_6H_6 + 3\\,H_2 \\xrightarrow{Ni,\\ 200^\\circ C} C_6H_{12} \\quad (\\text{Cyclohexane})}$$

#### 2. Photochemical Chlorination (Addition of $\\mathrm{Cl_2}$)
Under bright **ultraviolet light** or sunlight in the absence of a Lewis acid catalyst, benzene adds three molecules of chlorine by a free radical mechanism to yield **benzene hexachloride (BHC)**:
$$\\mathrm{C_6H_6 + 3\\,Cl_2 \\xrightarrow{h\\nu} C_6H_6Cl_6 \\quad (\\text{1,2,3,4,5,6-hexachlorocyclohexane})}$$
- *Commercial names:* **Gammexane**, **Lindane**, or **666**. The $\\gamma$-isomer is a potent insecticide.

#### 3. Catalytic Oxidation to Maleic Anhydride
When benzene vapour mixed with air is passed over **vanadium pentoxide ($\\mathrm{V_2O_5}$)** at $450-500^\\circ\\text{C}$, the ring ruptures oxidatively to form **maleic anhydride**:
$$\\mathrm{2\\,C_6H_6 + 9\\,O_2 \\xrightarrow{V_2O_5,\\ 450-500^\\circ C} 2\\,\\begin{pmatrix} \\text{CH}-\\text{CO} \\\\ || \\quad \\ \\text{O} \\\\ \\text{CH}-\\text{CO} \\end{pmatrix} + 4\\,CO_2 + 4\\,H_2O}$$

---

### 15.10 Directive Influence of Substituents in Monosubstituted Benzene

When a substituent group $-G$ is already attached to the benzene ring, it exerts two distinct effects on incoming electrophilic substitution:
1. **Reactivity Effect (Activation or Deactivation):** Whether it makes the ring react faster (activating) or slower (deactivating) than unsubstituted benzene.
2. **Orientation Effect (Directing Influence):** Which position (*ortho/para* or *meta*) the incoming electrophile attacks.

#### 1. Ortho/Para Directing and Activating Groups (+M / +R Effect):
Groups possessing non-bonding lone pairs on the atom directly attached to the ring donate electron density into the ring through resonance ($+M$ effect):
- Examples: $-\\mathrm{OH}, -\\mathrm{OCH_3}, -\\mathrm{NH_2}, -\\mathrm{NHR}, -\\mathrm{NHCOCH_3}$ and alkyl groups ($-\\mathrm{CH_3}$ via hyperconjugation).
- *Mechanism:* Resonance delocalization produces partial negative charges ($\\,\\delta^-\\,)$ specifically at the **ortho** and **para** positions. The electrophile therefore attacks selectively at these electron-rich sites.

#### 2. Ortho/Para Directing but Deactivating Groups (Halogens: $-\\mathrm{F, -Cl, -Br, -I}$):
- Halogens possess a strong electron-withdrawing inductive effect ($-I$) because of high electronegativity, which drains electron density from the whole ring and deactivates it relative to benzene.
- However, their lone pairs donate electrons by resonance ($+M$), which stabilizes the arenium ion specifically when the attack occurs at the *ortho* and *para* positions.
- Because **$-I > +M$ for overall reactivity**, halogens deactivate the ring; but because **$+M$ governs positional stability**, they direct substitution to the **ortho and para positions**.

#### 3. Meta Directing and Deactivating Groups (-M / -R and -I Effect):
Groups where the atom directly bonded to the ring is connected to a more electronegative atom by a multiple bond (or carries a positive formal charge):
- Examples: $-\\mathrm{NO_2}, -\\mathrm{CHO}, -\\mathrm{COOH}, -\\mathrm{COOR}, -\\mathrm{CN}, -\\mathrm{SO_3H}, -\\mathrm{CCl_3}, -\\mathrm{NH_3^+}$.
- *Mechanism:* Electron withdrawal by resonance ($-M$) depletes electron density preferentially from the **ortho** and **para** positions, placing partial positive charges ($\\,\\delta^+\\,)$ on these carbons.
- The **meta** position is left relatively less electron-deficient than ortho/para; thus, the incoming electrophile attacks the **meta** position.`
  }
];

export const CHEMISTRY_UNIT15_WORKED: ChemistryUnit15WorkedExample[] = [
  {
    id: 'u15-w1',
    title: 'Hückel Rule Evaluation for Monocyclic and Fused Systems',
    problem:
      'Using the criteria of aromaticity and Hückel’s (4n+2)π rule, determine whether the following species are aromatic, anti-aromatic, or non-aromatic: (a) Benzene, (b) Cyclooctatetraene (COT), (c) Cyclopentadienyl anion, (d) Cyclobutadiene.',
    steps: [
      '**Step 1: Evaluate Benzene (C₆H₆)**\nBenzene is cyclic, planar, completely conjugated across all 6 carbon atoms, and contains three alternating double bonds = $6\\pi$ electrons. Setting $4n + 2 = 6 \\Rightarrow 4n = 4 \\Rightarrow n = 1$ (integer). All criteria satisfied $\\Rightarrow$ **Aromatic**.',
      '**Step 2: Evaluate Cyclooctatetraene (C₈H₈)**\nCOT contains an 8-membered ring with four conjugated double bonds = $8\\pi$ electrons. If planar, it would have $4n\\pi$ ($n=2$) electrons and be anti-aromatic. To avoid destabilization, COT adopts a non-planar **tub conformation**. Because it is non-planar, cyclic overlap is broken $\\Rightarrow$ **Non-aromatic**.',
      '**Step 3: Evaluate Cyclopentadienyl anion (C₅H₅⁻)**\nConsists of a 5-membered planar ring with two double bonds ($4\\pi$ electrons) and one carbanionic carbon with a localized lone pair in a p-orbital ($2\\pi$ electrons). Total $\\pi$-electrons = $4 + 2 = 6\\pi$. Setting $4n + 2 = 6 \\Rightarrow n = 1$. The system is cyclic, planar, fully conjugated, and contains $6\\pi$ electrons $\\Rightarrow$ **Aromatic**.',
      '**Step 4: Evaluate Cyclobutadiene (C₄H₄)**\nConsists of a 4-membered cyclic planar conjugated ring with two double bonds ($4\\pi$ electrons). Setting $4n = 4 \\Rightarrow n = 1$. It contains $4n\\pi$ electrons in a planar conjugated ring $\\Rightarrow$ **Anti-aromatic** (extremely unstable).'
    ],
    result:
      '(a) Benzene: Aromatic ($6\\pi, n=1$); (b) Cyclooctatetraene: Non-aromatic (non-planar tub geometry); (c) Cyclopentadienyl anion: Aromatic ($6\\pi, n=1$); (d) Cyclobutadiene: Anti-aromatic ($4\\pi, n=1$).',
    explanation:
      'Aromaticity requires simultaneous satisfaction of planarity, uninterrupted cyclic conjugation, and a Hückel electron count of $(4n+2)\\pi$. Anti-aromatic species possess $4n\\pi$ electrons in a planar conjugated ring, while non-aromatic species lack planarity or cyclic conjugation.'
  },
  {
    id: 'u15-w2',
    title: 'Mechanism & Intermediate Energy of Benzene Nitration',
    problem:
      'Formulate the complete mechanism for the nitration of benzene using concentrated nitric and sulphuric acids at 55 °C. Identify the electrophile, rate-determining step, and resonance structures of the arenium intermediate.',
    steps: [
      '**Step 1: Generation of Nitronium Ion Electrophile**\nSulphuric acid is a stronger acid than nitric acid and protonates the hydroxyl group of nitric acid:\n$$\\mathrm{HNO_3 + 2\\,H_2SO_4 \\rightleftharpoons H_2O^+-NO_2 + 2\\,HSO_4^- \\rightleftharpoons NO_2^+ + H_3O^+ + 2\\,HSO_4^-}$$\nThe linear nitronium ion ($\\mathrm{NO_2^+}$) is the active electrophile.',
      '**Step 2: Attack of Electrophile & Formation of Arenium Ion (Slow, RDS)**\nThe electrophile $\\mathrm{NO_2^+}$ attacks the benzene ring. One pair of $\\pi$-electrons forms a $\\mathrm{C-NO_2}$ $\\sigma$-bond, generating a carbocation (arenium ion / $\\sigma$-complex). The positive charge is delocalized over the ortho and para positions:\n$$\\mathrm{[C_6H_6-NO_2]^+ \\leftrightarrow \\text{Resonance Hybrid of 3 structures}}$$',
      '**Step 3: Loss of Proton (Fast, Exothermic)**\nThe conjugate base $\\mathrm{HSO_4^-}$ abstracts the proton from the $sp^3$ ring carbon, restoring the aromatic $\\pi$-sextet:\n$$\\mathrm{[C_6H_6-NO_2]^+ + HSO_4^- \\rightarrow C_6H_5NO_2 + H_2SO_4}$$'
    ],
    result:
      'Electrophile is $\\mathrm{NO_2^+}$. Rate-determining step is the formation of the resonance-stabilized arenium ion $\\sigma$-complex. Complete regeneration of the $\\mathrm{H_2SO_4}$ catalyst occurs in the final fast step.',
    explanation:
      'Nitric acid acts as a Brønsted base while sulphuric acid acts as a Brønsted acid in the nitrating mixture. Loss of aromaticity in Step 2 makes it endothermic and rate-limiting.'
  },
  {
    id: 'u15-w3',
    title: 'Friedel–Crafts Alkylation vs. Acylation Comparison',
    problem:
      'Explain why the synthesis of n-propylbenzene cannot be carried out efficiently by direct Friedel–Crafts alkylation of benzene with 1-chloropropane. Show how Friedel–Crafts acylation followed by Clemmensen reduction circumvents this limitation.',
    steps: [
      '**Step 1: Limitation of Alkylation (Carbocation Rearrangement)**\nWhen 1-chloropropane reacts with anhydrous $\\mathrm{AlCl_3}$, an initial primary carbocation forms which rapidly undergoes a 1,2-hydride shift to the more stable secondary carbocation:\n$$\\mathrm{CH_3-CH_2-CH_2^+ \\xrightarrow{1,2-H^-\\ shift} CH_3-CH^+-CH_3}$$\nAttack of this secondary carbocation on benzene gives **isopropylbenzene (cumene)** as the major product ($70\\%$) and only a minor yield ($30\\%$) of $n$-propylbenzene.',
      '**Step 2: Solution via Friedel–Crafts Acylation**\nBenzene is reacted with propanoyl chloride ($\\mathrm{CH_3CH_2COCl}$) in the presence of anhydrous $\\mathrm{AlCl_3}$. The intermediate acylium ion ($\\mathrm{CH_3CH_2-C^+\\!=O}$) is resonance stabilized and does not rearrange:\n$$\\mathrm{C_6H_6 + CH_3CH_2COCl \\xrightarrow{anhyd.\\ AlCl_3} C_6H_5-CO-CH_2CH_3 + HCl} \\quad (\\text{Propiophenone})',
      '**Step 3: Clemmensen Reduction to Alkane**\nPropiophenone is reduced with zinc amalgam ($\\mathrm{Zn-Hg}$) and concentrated $\\mathrm{HCl}$ to cleanly yield pure $n$-propylbenzene:\n$$\\mathrm{C_6H_5-CO-CH_2CH_3 + 4[H] \\xrightarrow{Zn-Hg,\\ conc.\\ HCl} C_6H_5-CH_2CH_2CH_3 + H_2O}$$'
    ],
    result:
      'Direct alkylation yields rearranged isopropylbenzene (cumene) as major product. Pure $n$-propylbenzene is synthesized in high yield by Friedel–Crafts acylation to propiophenone followed by Clemmensen reduction.',
    explanation:
      'Friedel–Crafts acylation avoids both carbocation rearrangement and polyalkylation because the introduced acyl group is electron-withdrawing and deactivates the ring against further electrophilic attack.'
  },
  {
    id: 'u15-w4',
    title: 'Oxidative Degradation of Alkylbenzenes',
    problem:
      'Predict the organic products formed when the following hydrocarbons are refluxed with hot alkaline KMnO₄ followed by acidification with dilute H₂SO₄: (a) Toluene, (b) Ethylbenzene, (c) Isopropylbenzene (cumene), (d) tert-Butylbenzene.',
    steps: [
      '**Step 1: Governing Rule (Benzylic Hydrogen Requirement)**\nAlkaline $\\mathrm{KMnO_4}$ oxidizes any alkyl side-chain directly attached to an aromatic ring completely down to a carboxyl group ($-\\mathrm{COOH}$), provided the benzylic carbon possesses at least one benzylic hydrogen atom ($\\mathrm{C-H}$ bond).',
      '**Step 2: Oxidation of Toluene (C₆H₅CH₃)**\nBenzylic carbon has 3 hydrogens $\\Rightarrow$ Oxidizes to **benzoic acid** ($\\mathrm{C_6H_5COOH}$).',
      '**Step 3: Oxidation of Ethylbenzene (C₆H₅CH₂CH₃)**\nBenzylic carbon has 2 hydrogens $\\Rightarrow$ The terminal methyl is cleaved as $\\mathrm{CO_2}$ and the side chain converts to **benzoic acid** ($\\mathrm{C_6H_5COOH}$).',
      '**Step 4: Oxidation of Isopropylbenzene (C₆H₅CH(CH₃)₂)**\nBenzylic carbon has 1 hydrogen $\\Rightarrow$ Oxidizes to **benzoic acid** ($\\mathrm{C_6H_5COOH}$) with cleavage of two methyl groups.',
      '**Step 5: Resistance of tert-Butylbenzene (C₆H₅C(CH₃)₃)**\nThe benzylic carbon is quaternary and has **zero benzylic hydrogens**. It cannot form an intermediate benzylic radical or hydroperoxide $\\Rightarrow$ **No reaction** (resists oxidation).'
    ],
    result:
      '(a) Toluene $\\rightarrow$ Benzoic acid; (b) Ethylbenzene $\\rightarrow$ Benzoic acid; (c) Isopropylbenzene $\\rightarrow$ Benzoic acid; (d) tert-Butylbenzene $\\rightarrow$ No reaction (inert).',
    explanation:
      'All alkyl side chains with at least one benzylic C–H bond oxidize to benzoic acid regardless of length. Tertiary alkyl groups lacking a benzylic C–H bond are completely inert to vigorous permanganate oxidation.'
  },
  {
    id: 'u15-w5',
    title: 'Orienting Sequence in Synthesis of Disubstituted Arenes',
    problem:
      'Using benzene as starting material, devise unambiguous synthetic sequences for: (a) m-bromonitrobenzene, (b) p-bromonitrobenzene. Explain why the order of reactions is critical.',
    steps: [
      '**Step 1: Synthesis of m-bromonitrobenzene**\nBecause the desired product is meta-disubstituted, the meta-directing group must be introduced first:\n1. Nitration of benzene with $\\mathrm{HNO_3/H_2SO_4}$ at $50-60^\\circ\\text{C}$ introduces the strong meta-directing nitro group ($-\\mathrm{NO_2}$).\n2. Bromination of nitrobenzene with $\\mathrm{Br_2}$ in the presence of $\\mathrm{FeBr_3}$ directs the incoming bromine atom selectively to the meta position, yielding **m-bromonitrobenzene**.',
      '**Step 2: Synthesis of p-bromonitrobenzene**\nBecause the desired product is para-disubstituted, the ortho/para-directing halogen must be introduced first:\n1. Bromination of benzene with $\\mathrm{Br_2/FeBr_3}$ introduces the bromine atom ($-\\mathrm{Br}$), which is ortho/para-directing.\n2. Nitration of bromobenzene with $\\mathrm{HNO_3/H_2SO_4}$ at $50-60^\\circ\\text{C}$ introduces the nitro group predominantly at the **para position** (due to steric hindrance at ortho), yielding **p-bromonitrobenzene** (separated from o-bromonitrobenzene by fractional distillation).'
    ],
    result:
      '(a) For meta: Benzene $\\xrightarrow{HNO_3/H_2SO_4}$ Nitrobenzene $\\xrightarrow{Br_2/FeBr_3}$ m-Bromonitrobenzene.\n(b) For para: Benzene $\\xrightarrow{Br_2/FeBr_3}$ Bromobenzene $\\xrightarrow{HNO_3/H_2SO_4}$ p-Bromonitrobenzene.',
    explanation:
      'Reversing the order inverts the orientation: introducing $-NO_2$ first gives meta product, while introducing $-Br$ first gives ortho and para products.'
  },
  {
    id: 'u15-w6',
    title: 'Chlorination of Toluene: Free Radical vs. Electrophilic',
    problem:
      'Compare the reaction conditions, mechanisms, and products formed when toluene reacts with chlorine under: (a) Anhydrous FeCl₃ in the dark, (b) Boiling conditions under ultraviolet light (sunlight) without catalyst.',
    steps: [
      '**Step 1: Condition (a) — Anhydrous FeCl₃ in Dark (Electrophilic Substitution)**\nIn the presence of the Lewis acid $\\mathrm{FeCl_3}$, chlorine is polarized to generate the electrophile $\\mathrm{Cl^+}$. The methyl group ($-\\mathrm{CH_3}$) on toluene is an activating, ortho/para-director. Attack occurs on the aromatic ring, producing a mixture of **o-chlorotoluene** and **p-chlorotoluene** with evolution of $\\mathrm{HCl}$ gas.',
      '**Step 2: Condition (b) — Boiling Toluene in UV Light (Free Radical Substitution)**\nIn the absence of a Lewis acid and under UV radiation ($h\\nu$), chlorine undergoes homolytic fission to produce chlorine free radicals ($\\mathrm{Cl^\\bullet}$). Free radicals attack the weaker benzylic $\\mathrm{C-H}$ bonds of the methyl group, leading to side-chain substitution:\n1. $\\mathrm{C_6H_5CH_3 + Cl_2 \\xrightarrow{h\\nu,\\ \\Delta} C_6H_5CH_2Cl + HCl}$ (Benzyl chloride)\n2. Excess $\\mathrm{Cl_2} \\rightarrow \\mathrm{C_6H_5CHCl_2}$ (Benzal chloride)\n3. Further $\\mathrm{Cl_2} \\rightarrow \\mathrm{C_6H_5CCl_3}$ (Benzo trichloride)'
    ],
    result:
      '(a) Anhydrous $\\mathrm{FeCl_3}$ / dark $\\rightarrow$ Ring substitution yielding *o*-chlorotoluene and *p*-chlorotoluene.\n(b) UV light / boiling $\\rightarrow$ Side-chain free radical substitution yielding benzyl chloride ($\\mathrm{C_6H_5CH_2Cl}$).',
    explanation:
      'A Lewis acid promotes heterolytic cleavage and nuclear electrophilic aromatic substitution, whereas photochemical UV radiation promotes homolytic cleavage and side-chain free radical substitution.'
  }
];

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

export const CHEMISTRY_UNIT15_SHORT: ChemistryUnit15Question[] = [
  {
    sourceId: 'Textbook p. 661 Short Q1',
    question: 'Why does benzene easily undergo electrophilic substitution reactions, but undergoes addition reactions only under vigorous conditions?',
    answer:
      'Benzene contains a completely delocalized cyclic $\\pi$-electron cloud possessing an extraordinary resonance stabilization energy of $150.6\\ \\text{kJ/mol}$ ($36\\ \\text{kcal/mol}$). In an **electrophilic substitution reaction**, an incoming electrophile displaces a proton, allowing the resonance-stabilized aromatic sextet to regenerate completely in the final step, thereby preserving aromaticity.\n\nIn contrast, an **addition reaction** requires adding two atoms across a double bond, which converts $sp^2$ ring carbons into $sp^3$ tetrahedral carbons. This irreversibly breaks the continuous cyclic conjugation and permanently destroys the $150.6\\ \\text{kJ/mol}$ resonance stabilization. Consequently, benzene resists addition and undergoes it only under vigorous conditions (such as high temperatures, pressures, or energetic UV radiation).'
  },
  {
    sourceId: 'Textbook p. 661 Short Q2',
    question: "State Hückel's rule of aromaticity and explain whether the cyclopentadienyl anion (C₅H₅⁻) is aromatic or not.",
    answer:
      '**Hückel’s Rule of Aromaticity:**\nA planar, cyclic, completely conjugated molecule or ion is aromatic if its continuous cyclic $\\pi$-electron system contains exactly $(4n + 2)\\pi$ electrons, where $n = 0, 1, 2, 3, \\dots$ is any non-negative integer.\n\n**Evaluation of Cyclopentadienyl Anion ($\\mathrm{C_5H_5^-}$):**\n1. It is a five-membered cyclic and planar ring.\n2. All five ring carbon atoms are $sp^2$ hybridized: four carbons participate in two conjugated double bonds ($4\\pi$ electrons), and the fifth carbon carries a negative charge whose lone pair resides in an unhybridized $2p$ orbital ($2\\pi$ electrons).\n3. Total number of delocalized $\\pi$-electrons = $4 + 2 = 6\\pi$ electrons.\n4. Applying Hückel’s formula: $4n + 2 = 6 \\Rightarrow 4n = 4 \\Rightarrow n = 1$ (an integer).\n\nSince it is cyclic, planar, fully conjugated, and contains $6\\pi$ electrons ($n=1$), the cyclopentadienyl anion is **aromatic** and exceptionally stable.'
  },
  {
    sourceId: 'Textbook p. 661 Short Q3',
    question: 'Explain why the -OH group in phenol is ortho- and para-directing, while the -NO₂ group in nitrobenzene is meta-directing towards electrophilic aromatic substitution.',
    answer:
      '**1. Directive Influence of -OH in Phenol (+M Effect):**\nThe oxygen atom of the $-\\mathrm{OH}$ group possesses two non-bonding lone pairs of electrons. It donates electron density into the benzene ring through resonance ($+M$ or $+R$ effect). Resonance structures of phenol show that negative formal charges develop specifically at the **ortho** and **para** positions (carbons 2, 4, and 6). Consequently, an attacking electrophile ($\\mathrm{E^+}$) is directed selectively to these electron-rich ortho and para positions.\n\n**2. Directive Influence of -NO₂ in Nitrobenzene (-M Effect):**\nThe nitrogen atom of the $-\\mathrm{NO_2}$ group carries a formal positive charge and is bonded to strongly electronegative oxygen atoms by double and coordinate bonds. It withdraws electron density from the aromatic ring through resonance ($-M$ effect). Resonance structures of nitrobenzene show that positive formal charges ($\\,\\delta^+\\,)$ develop specifically at the **ortho** and **para** positions, rendering them severely electron-deficient. The **meta** positions (carbons 3 and 5) do not acquire a positive charge and remain comparatively richer in electron density; hence, the incoming electrophile attacks the meta position.'
  },
  {
    sourceId: 'Textbook p. 661 Short Q4',
    question: 'How will you convert: (a) Ethyne into benzene, (b) Benzene into hexachlorocyclohexane (BHC / Lindane)?',
    subparts: [
      {
        label: '(a)',
        prompt: 'Conversion of ethyne into benzene:',
        answer:
          'When ethyne gas is passed through a red-hot iron (or copper) tube at $873\\ \\text{K}\\ (600^\\circ\\text{C})$, three molecules of ethyne undergo cyclic trimerization to form benzene:\n$$\\mathrm{3\\,HC\\equiv CH \\xrightarrow{Fe\\ tube,\\ 873\\ K} C_6H_6}$$'
      },
      {
        label: '(b)',
        prompt: 'Conversion of benzene into hexachlorocyclohexane (BHC):',
        answer:
          'When benzene is treated with excess chlorine gas in the presence of bright ultraviolet light (sunlight) and in the absence of a halogen carrier/catalyst, three molecules of chlorine add across the ring:\n$$\\mathrm{C_6H_6 + 3\\,Cl_2 \\xrightarrow{h\\nu} C_6H_6Cl_6}$$\nThe product is $1,2,3,4,5,6$-hexachlorocyclohexane, commercially known as **Benzene Hexachloride (BHC)**, **Lindane**, or **Gammexane**.'
      }
    ]
  },
  {
    sourceId: 'Textbook p. 661 Short Q5',
    question: 'What chemical reactions take place under the following conditions? Write balanced chemical equations:',
    subparts: [
      {
        label: '(a)',
        prompt: 'Sodium benzoate is heated strongly with soda lime:',
        answer:
          'Decarboxylation occurs to yield benzene and sodium carbonate:\n$$\\mathrm{C_6H_5COONa + NaOH \\xrightarrow{CaO,\\ \\Delta} C_6H_6 + Na_2CO_3}$$'
      },
      {
        label: '(b)',
        prompt: 'Phenol vapour is distilled with zinc dust:',
        answer:
          'Phenol is reduced to benzene while zinc is oxidized to zinc oxide:\n$$\\mathrm{C_6H_5OH + Zn \\xrightarrow{\\Delta} C_6H_6 + ZnO}$$'
      },
      {
        label: '(c)',
        prompt: 'Benzene is treated with chloromethane in the presence of anhydrous AlCl₃:',
        answer:
          'Friedel–Crafts alkylation takes place to produce toluene (methylbenzene):\n$$\\mathrm{C_6H_6 + CH_3Cl \\xrightarrow{anhyd.\\ AlCl_3} C_6H_5CH_3 + HCl}$$'
      },
      {
        label: '(d)',
        prompt: 'Benzene is treated with chlorine in the presence of anhydrous FeCl₃ in dark:',
        answer:
          'Electrophilic aromatic substitution occurs to produce chlorobenzene and hydrogen chloride:\n$$\\mathrm{C_6H_6 + Cl_2 \\xrightarrow{anhyd.\\ FeCl_3,\\ dark} C_6H_5Cl + HCl}$$'
      }
    ]
  }
];

export const CHEMISTRY_UNIT15_LONG: ChemistryUnit15Question[] = [
  {
    sourceId: 'Textbook pp. 661–662 Long Q1',
    question:
      'The molecular masses of four alkylbenzene homologues A, B, C, and D are plotted in the histogram below (Compound A = 78 g/mol, Compound B = 92 g/mol, Compound C = 106 g/mol, Compound D = 120 g/mol). Answer the following comprehensive questions:',
    subparts: [
      {
        label: '(a)',
        prompt: 'Identify compounds A, B, C, and D by their IUPAC names and molecular formulas.',
        answer:
          'The homologous series of alkylbenzenes follows the general formula $\\mathrm{C_nH_{2n-6}}$:\n- **Compound A ($M_r = 78\\ \\text{g/mol}$):** $\\mathrm{C_6H_6}$ $\\rightarrow$ **Benzene** ($6 \\times 12 + 6 \\times 1 = 78$).\n- **Compound B ($M_r = 92\\ \\text{g/mol}$):** $\\mathrm{C_7H_8}$ $\\rightarrow$ **Methylbenzene (Toluene)** ($78 + 14 = 92$).\n- **Compound C ($M_r = 106\\ \\text{g/mol}$):** $\\mathrm{C_8H_{10}}$ $\\rightarrow$ **Ethylbenzene / Xylenes** ($92 + 14 = 106$).\n- **Compound D ($M_r = 120\\ \\text{g/mol}$):** $\\mathrm{C_9H_{12}}$ $\\rightarrow$ **Propylbenzenes / Trimethylbenzenes** ($106 + 14 = 120$).'
      },
      {
        label: '(b)',
        prompt: 'Draw and name all constitutional (structural) isomers possible for compound C (C₈H₁₀) and compound D (C₉H₁₂).',
        answer:
          '**Constitutional Isomers of Compound C ($\\mathrm{C_8H_{10}}$, 4 isomers):**\n1. Ethylbenzene ($\\mathrm{C_6H_5CH_2CH_3}$)\n2. $1,2$-Dimethylbenzene ($o$-xylene)\n3. $1,3$-Dimethylbenzene ($m$-xylene)\n4. $1,4$-Dimethylbenzene ($p$-xylene)\n\n**Constitutional Isomers of Compound D ($\\mathrm{C_9H_{12}}$, 8 isomers):**\n1. $n$-Propylbenzene ($\\mathrm{C_6H_5CH_2CH_2CH_3}$)\n2. Isopropylbenzene / Cumene ($\\mathrm{C_6H_5CH(CH_3)_2}$)\n3. $1$-Ethyl-$2$-methylbenzene ($o$-ethyltoluene)\n4. $1$-Ethyl-$3$-methylbenzene ($m$-ethyltoluene)\n5. $1$-Ethyl-$4$-methylbenzene ($p$-ethyltoluene)\n6. $1,2,3$-Trimethylbenzene (hemimellitene, vicinal)\n7. $1,2,4$-Trimethylbenzene (pseudocumene, unsymmetrical)\n8. $1,3,5$-Trimethylbenzene (mesitylene, symmetrical)'
      },
      {
        label: '(c)',
        prompt: 'Write balanced chemical equations for the mononitration of Compound A and Compound B at 50–60 °C.',
        answer:
          '**Mononitration of Compound A (Benzene):**\n$$\\mathrm{C_6H_6 + HNO_3 \\xrightarrow{conc.\\ H_2SO_4,\\ 50-60^\\circ C} C_6H_5NO_2 + H_2O} \\quad (\\text{Nitrobenzene})$$\n\n**Mononitration of Compound B (Toluene):**\nThe methyl group is ortho/para-directing and activating, yielding a mixture of $o$-nitrotoluene ($58\\%$) and $p$-nitrotoluene ($38\\%$):\n$$\\mathrm{C_6H_5CH_3 + HNO_3 \\xrightarrow{conc.\\ H_2SO_4,\\ 30-40^\\circ C} CH_3-C_6H_4-NO_2\\ (ortho + para) + H_2O}$$'
      },
      {
        label: '(d)',
        prompt: 'Explain what happens when Compound B and the structural isomers of Compound C are refluxed with alkaline KMnO₄ followed by acidification.',
        answer:
          'Hot alkaline $\\mathrm{KMnO_4}$ oxidizes any alkyl side chain with benzylic hydrogens completely to a carboxyl group ($-\\mathrm{COOH}$):\n1. **Compound B (Toluene):** Single methyl group oxidizes to **benzoic acid** ($\\mathrm{C_6H_5COOH}$).\n2. **Ethylbenzene:** Side chain oxidizes with loss of terminal carbon as $\\mathrm{CO_2}$ to **benzoic acid** ($\\mathrm{C_6H_5COOH}$).\n3. **o-Xylene (1,2-dimethylbenzene):** Both adjacent methyl groups oxidize to **phthalic acid** (benzene-1,2-dicarboxylic acid).\n4. **m-Xylene (1,3-dimethylbenzene):** Both alternate methyl groups oxidize to **isophthalic acid** (benzene-1,3-dicarboxylic acid).\n5. **p-Xylene (1,4-dimethylbenzene):** Both opposite methyl groups oxidize to **terephthalic acid** (benzene-1,4-dicarboxylic acid).'
      }
    ]
  },
  {
    sourceId: 'Textbook p. 662 Long Q2',
    question:
      'Discuss the complete general mechanism of electrophilic aromatic substitution (SEAr) in benzene. Detail the three stages, provide the resonance structures of the arenium intermediate, and illustrate with an energy profile diagram.',
    subparts: [
      {
        label: '(a)',
        prompt: 'Step 1: Generation of the electrophile with chemical equations.',
        answer:
          'The attacking electrophile is generated using a Lewis acid catalyst (e.g. $\\mathrm{FeCl_3, AlCl_3}$) or a strong mineral acid ($\\mathrm{H_2SO_4}$):\n- Chlorination: $\\mathrm{Cl_2 + FeCl_3 \\rightleftharpoons Cl^+ + [FeCl_4]^-}$\n- Nitration: $\\mathrm{HNO_3 + 2\\,H_2SO_4 \\rightleftharpoons NO_2^+ + H_3O^+ + 2\\,HSO_4^-}$\n- Friedel–Crafts Alkylation: $\\mathrm{CH_3Cl + AlCl_3 \\rightleftharpoons CH_3^+ + [AlCl_4]^-}$'
      },
      {
        label: '(b)',
        prompt: 'Step 2: Attack of the electrophile and resonance structures of the arenium ion (sigma complex).',
        answer:
          'The electrophile $\\mathrm{E^+}$ attacks the electron-rich $\\pi$-cloud. One pair of $\\pi$-electrons is used to form a new $\\mathrm{C-E}$ $\\sigma$-bond, converting one ring carbon to $sp^3$ hybridization.\nThis breaks the continuous aromatic sextet and creates a carbocation intermediate (arenium ion / Wheland complex). The positive charge is delocalized over five ring carbons through three resonance contributors:\n1. Positive charge at ortho carbon-2.\n2. Positive charge at para carbon-4.\n3. Positive charge at ortho carbon-6.\nBecause aromaticity is temporarily disrupted, this step has a high activation energy and is the **slow, rate-determining step (RDS)**.'
      },
      {
        label: '(c)',
        prompt: 'Step 3: Loss of proton and restoration of aromaticity.',
        answer:
          'A base present in the reaction medium (such as $[\\mathrm{FeCl_4}]^-$ or $\\mathrm{HSO_4^-}$) abstracts the proton ($\\,\\mathrm{H^+}\\,)$ from the $sp^3$ hybridized carbon.\nThe two electrons of the departing $\\mathrm{C-H}$ $\\sigma$-bond fall back into the ring, regenerating the planar $sp^2$ framework and restoring the stable aromatic $6\\pi$ sextet. This step is rapid and strongly exothermic.'
      },
      {
        label: '(d)',
        prompt: 'Energy profile diagram characteristics.',
        answer:
          'The reaction coordinate exhibits two transition states separated by an intermediate valley:\n- **First Transition State (TS₁):** High energy barrier corresponding to electrophile approach and partial $\\pi$-bond rupture (Activation energy $E_{a1}$ is large).\n- **Intermediate Valley:** Represents the resonance-stabilized arenium ion ($\\sigma$-complex).\n- **Second Transition State (TS₂):** Lower energy barrier corresponding to $\\mathrm{C-H}$ bond cleavage and proton transfer (Activation energy $E_{a2} \\ll E_{a1}$).\n- **Final State:** The substituted aromatic product lies at a significantly lower potential energy than the starting reactants, confirming the overall exothermicity of electrophilic substitution.'
      }
    ]
  },
  {
    sourceId: 'Textbook p. 662 Long Q3',
    question:
      'Explain the directive influence and activating/deactivating effects of substituents in monosubstituted benzene derivatives.',
    subparts: [
      {
        label: '(a)',
        prompt: 'Resonance explanation of why -OH and -NH₂ are strongly activating ortho/para-directors.',
        answer:
          'In phenol and aniline, the unshared lone pair of electrons on the oxygen or nitrogen atom is conjugated with the aromatic $\\pi$-system. Through the $+M$ (positive mesomeric) effect, electron density is pushed into the ring.\nDelocalization gives resonance structures in which the ortho and para positions carry negative formal charges. This increases electron density over the whole ring (activating it towards electrophiles compared to benzene) and concentrates the excess electron density specifically at the ortho and para positions, directing the electrophile exclusively to those sites.'
      },
      {
        label: '(b)',
        prompt: 'Resonance explanation of why -NO₂ and -COOH are strongly deactivating meta-directors.',
        answer:
          'In nitrobenzene and benzoic acid, the atom attached to the ring is bonded to more electronegative atoms by multiple bonds. Through the $-M$ (negative mesomeric) effect, electron density is withdrawn from the aromatic ring into the substituent.\nResonance structures show that positive formal charges develop specifically at the ortho and para positions. The entire ring is deactivated (reacts slower than benzene), but because the meta positions escape direct positive charge accumulation, they remain relatively less deactivated. Therefore, electrophilic attack occurs preferentially at the meta position.'
      },
      {
        label: '(c)',
        prompt: 'Why are halogens (-Cl, -Br) deactivating yet ortho/para-directing?',
        answer:
          'Halogens exhibit two opposing electronic effects:\n1. **Inductive Effect ($-I$):** High electronegativity causes strong $\\sigma$-electron withdrawal from the ring, which deactivates the ring and makes it less reactive than benzene.\n2. **Mesomeric Effect ($+M$):** Unshared $p$-orbital lone pairs on the halogen can donate electrons by resonance into the ring.\n\nBecause the inductive effect is stronger than the resonance effect ($-I > +M$), halogens **deactivate** the ring overall. However, when an electrophile attacks at the ortho or para position, the halogen can donate its lone pair to form an exceptionally stable fourth resonance structure where all atoms have complete octets. This stabilization is impossible for meta attack. Hence, halogens are **ortho/para-directing despite being deactivating**.'
      }
    ]
  },
  {
    sourceId: 'Textbook p. 662 Long Q4',
    question:
      'Describe four modern laboratory and industrial preparation methods of benzene with balanced chemical equations, reaction conditions, and purification steps.',
    subparts: [
      {
        label: '(a)',
        prompt: 'Decarboxylation of sodium benzoate:',
        answer:
          'Anhydrous sodium benzoate is mixed with soda lime ($\\mathrm{NaOH + CaO}$ in $3:1$ ratio) and heated strongly in a hard glass test tube. Benzene distils over and is collected in an ice-cooled receiver:\n$$\\mathrm{C_6H_5COONa + NaOH \\xrightarrow{CaO,\\ \\Delta} C_6H_6 + Na_2CO_3}$$'
      },
      {
        label: '(b)',
        prompt: 'Reduction of phenol:',
        answer:
          'Phenol is mixed with zinc dust and distilled in an iron retort. Zinc abstracts the oxygen atom, liberating benzene vapour which condenses as a colorless liquid:\n$$\\mathrm{C_6H_5OH + Zn \\xrightarrow{\\Delta} C_6H_6 + ZnO}$$'
      },
      {
        label: '(c)',
        prompt: 'Cyclic trimerization of ethyne:',
        answer:
          'Pure, dry acetylene gas is passed through a red-hot iron or quartz tube at $873\\ \\text{K}\\ (600^\\circ\\text{C})$. Three molecules of ethyne cyclize into one benzene ring:\n$$\\mathrm{3\\,C_2H_2 \\xrightarrow{Fe\\ tube,\\ 873\\ K} C_6H_6}$$'
      },
      {
        label: '(d)',
        prompt: 'Catalytic reforming of petroleum n-hexane (Platforming):',
        answer:
          'In industrial refineries, $n$-hexane from petroleum fractions is passed over platinum on alumina ($\\mathrm{Pt/Al_2O_3}$) or $\\mathrm{Cr_2O_3-Al_2O_3}$ catalyst at $500^\\circ\\text{C}$ and $15\\ \\text{atm}$:\n$$\\mathrm{CH_3(CH_2)_4CH_3 \\xrightarrow{Pt/Al_2O_3,\\ 500^\\circ C} C_6H_6 + 4\\,H_2}$$\nThe straight chain cyclizes and dehydrogenates in a single continuous process.'
      }
    ]
  },
  {
    sourceId: 'Textbook pp. 662–663 Long Q5',
    question:
      'Compare the addition and oxidation reactions of benzene with those of open-chain alkenes (ethene). Write complete equations for hydrogenation, chlorination, combustion, and catalytic vapor-phase oxidation.',
    subparts: [
      {
        label: '(a)',
        prompt: 'Addition of hydrogen (catalytic hydrogenation):',
        answer:
          'While ethene hydrogenates at room temperature over nickel, benzene requires vigorous conditions ($200^\\circ\\text{C}$, high pressure) due to resonance stabilization:\n$$\\mathrm{C_6H_6 + 3\\,H_2 \\xrightarrow{Ni,\\ 200^\\circ C} C_6H_{12} \\quad (\\text{Cyclohexane})}$$'
      },
      {
        label: '(b)',
        prompt: 'Addition of chlorine in sunlight (photochemical addition):',
        answer:
          'In ultraviolet light without a Lewis acid, benzene undergoes free-radical addition of three chlorine molecules:\n$$\\mathrm{C_6H_6 + 3\\,Cl_2 \\xrightarrow{h\\nu} C_6H_6Cl_6 \\quad (\\text{BHC / Lindane / Gammexane})}$$'
      },
      {
        label: '(c)',
        prompt: 'Combustion reaction and luminous flame nature:',
        answer:
          'Benzene burns in air with a smoky, sooty flame because of its exceptionally high carbon percentage ($92.3\\%$). Complete combustion in excess oxygen yields carbon dioxide and water:\n$$\\mathrm{2\\,C_6H_6 + 15\\,O_2 \\rightarrow 12\\,CO_2 + 6\\,H_2O \\quad \\Delta H^\\circ = -6535\\ \\text{kJ/mol}}$$'
      },
      {
        label: '(d)',
        prompt: 'Catalytic oxidation with vanadium pentoxide (V₂O₅):',
        answer:
          'When benzene vapour mixed with air is passed over $\\mathrm{V_2O_5}$ catalyst at $450-500^\\circ\\text{C}$, the ring ruptures to yield maleic anhydride:\n$$\\mathrm{2\\,C_6H_6 + 9\\,O_2 \\xrightarrow{V_2O_5,\\ 450-500^\\circ C} 2\\,C_4H_2O_3\\ (\\text{Maleic anhydride}) + 4\\,CO_2 + 4\\,H_2O}$$'
      }
    ]
  },
  {
    sourceId: 'Textbook p. 663 Long Q6',
    question:
      'Construct a comprehensive comparative analysis distinguishing aliphatic hydrocarbons (alkanes, alkenes) from aromatic hydrocarbons (benzene). Include chemical tests to distinguish cyclohexane, cyclohexene, and benzene.',
    subparts: [
      {
        label: '(a)',
        prompt: 'Systematic comparison table of aliphatic vs aromatic hydrocarbons:',
        answer:
          '| Parameter | Aliphatic (Alkanes / Alkenes) | Aromatic (Benzene / Arenes) |\n| :--- | :--- | :--- |\n| **Carbon Content** | Low to moderate ($75-85\\%$ C) | Very high ($92.3\\%$ C in benzene) |\n| **Flame Test** | Burn with clean, non-sooty or faintly luminous flame | Burns with heavy, sooty, black smoky flame |\n| **Action of Bromine Water** | Decolourize rapidly without catalyst (alkenes) | No reaction under ordinary conditions |\n| **Action of Cold Alkaline KMnO₄** | Rapidly decolourized by alkenes (Baeyer test) | Inert; no decolourization |\n| **Characteristic Reaction** | Electrophilic addition (alkenes) or free-radical substitution (alkanes) | Electrophilic aromatic substitution ($\\mathrm{S_EAr}$) retaining ring |\n| **Stability / Resonance** | Localized bonds; negligible resonance energy | Highly delocalized; high resonance energy ($150.6\\ \\text{kJ/mol}$) |'
      },
      {
        label: '(b)',
        prompt: 'Chemical test scheme to distinguish Cyclohexane, Cyclohexene, and Benzene in separate unlabelled bottles:',
        answer:
          '1. **Bromine in CCl₄ Test (in the dark):**\n   - **Cyclohexene** rapidly decolourizes the reddish-brown bromine solution without evolution of $\\mathrm{HBr}$ gas (electrophilic addition forming 1,2-dibromocyclohexane).\n   - **Cyclohexane** and **Benzene** show no decolourization in the dark.\n\n2. **Cold Alkaline KMnO₄ (Baeyer’s Reagent) Test:**\n   - **Cyclohexene** decolourizes purple $\\mathrm{KMnO_4}$ with formation of brown $\\mathrm{MnO_2}$ precipitate (oxidation to cyclohexane-1,2-diol).\n   - Confirms Cyclohexene.\n\n3. **Nitration Test (Conc. HNO₃ + Conc. H₂SO₄ at 55 °C):**\n   - Add nitrating mixture to the remaining two liquids and warm gently at $55^\\circ\\text{C}$, then pour into cold water.\n   - **Benzene** undergoes nitration to form nitrobenzene, which separates as a yellow oily layer with a characteristic bitter-almond odour.\n   - **Cyclohexane** does not react under these conditions and floats on water unchanged.'
      }
    ]
  }
];

export const CHEMISTRY_UNIT15_ACTIVITIES: ChemistryUnit15Activity[] = [
  {
    id: 'u15-act-1',
    title: 'Textbook Project Work 1: Environmental & Health Impact of Polycyclic Aromatic Hydrocarbons (PAHs) in Nepal',
    type: 'Project Work & Community Environmental Survey (Textbook p. 663)',
    aim:
      'Investigate the sources, atmospheric concentrations, and health hazards of Polycyclic Aromatic Hydrocarbons (PAHs) and benzene emissions in urban environments (e.g. Kathmandu Valley traffic corridors).',
    procedure: [
      'Collect secondary air quality data from Nepal Department of Environment monitoring stations regarding particulate matter (PM2.5 / PM10) and volatile organic compounds (VOCs).',
      'Identify the predominant urban sources of aromatic emissions: incomplete combustion of petrol and diesel in vehicular engines, open biomass and municipal waste burning, and brick kiln emissions.',
      'Document the physical and biological mechanisms through which airborne benzene and PAHs (such as benzo[a]pyrene) penetrate respiratory tissues.',
      'Compile health risk data: bone marrow suppression, aplastic anaemia, DNA adduct formation, and long-term carcinogenic risks (leukemia).'
    ],
    observations:
      'Vehicular exhaust from high-traffic urban corridors contributes over $65\\%$ of airborne aromatic hydrocarbon pollution. Benzo[a]pyrene and benzene concentrations frequently exceed WHO safety thresholds during winter thermal inversion episodes in the Kathmandu Valley bowl, creating elevated risks of chronic respiratory and haematological diseases.',
    safetyNote:
      'Direct laboratory handling of benzene or polycyclic aromatic compounds should be avoided due to Class 1 human carcinogenicity. In school laboratories, toluene or xylene should be substituted under an active fume hood with nitrile gloves.'
  },
  {
    id: 'u15-act-2',
    title: 'Textbook Project Work 2: Commercial Petrochemical Arenes & Safe Handling Protocols',
    type: 'Industrial Chemistry & Green Synthesis Portfolio (Textbook p. 663)',
    aim:
      'Construct a comprehensive industrial portfolio mapping the conversion of basic arenes (benzene, toluene, xylene — BTX) into everyday commercial polymers, pharmaceuticals, dyes, and detergents, while evaluating green chemistry substitutes.',
    procedure: [
      'Map the downstream industrial derivatives of Benzene: Ethylbenzene $\\rightarrow$ Styrene $\\rightarrow$ Polystyrene plastics; Cumene $\\rightarrow$ Phenol and Acetone $\\rightarrow$ Bisphenol A and Polycarbonates; Cyclohexane $\\rightarrow$ Adipic acid $\\rightarrow$ Nylon 6,6; Dodecylbenzene $\\rightarrow$ Sodium dodecylbenzenesulphonate detergents.',
      'Map the derivatives of Toluene: Oxidation to Benzoic acid (food preservative) and Benzaldehyde (flavouring agent); Nitration to 2,4,6-trinitrotoluene (TNT explosive); Diisocyanate production for Polyurethane foams.',
      'Evaluate Green Chemistry Principle #4 (Designing Safer Chemicals): replacing volatile benzene with less toxic solvents like toluene, heptane, or supercritical carbon dioxide in industrial extraction.'
    ],
    observations:
      'Over $80\\%$ of modern synthetic materials (polymers, synthetic fibers, detergents, and pharmaceuticals) depend directly on the BTX (benzene-toluene-xylene) petrochemical platform. Implementing closed-loop recycling and catalytic reforming minimizes fugitive emissions and workplace exposure.',
    safetyNote:
      'Always store volatile aromatic solvents in explosion-proof, grounded cabinets away from heat, sparks, and oxidizing agents.'
  }
];

export const CHEMISTRY_UNIT15_IMPORTANT: ChemistryUnit15Question[] = [
  {
    sourceId: 'NEB Board Exam High-Yield 1',
    important: true,
    question: 'How is benzene prepared in the laboratory from sodium benzoate? Give the balanced equation and explain the function of CaO in soda lime.',
    answer:
      '**Preparation:**\nAnhydrous sodium benzoate is mixed with soda lime ($\\mathrm{NaOH + CaO}$ in $3:1$ mass ratio) and heated strongly in a hard glass test tube:\n$$\\mathrm{C_6H_5COONa + NaOH \\xrightarrow{CaO,\\ \\Delta} C_6H_6 + Na_2CO_3}$$\nBenzene vapours distil over and are condensed in an ice-cooled receiver.\n\n**Function of CaO:**\n1. Calcium oxide keeps the reaction mixture porous and prevents sodium hydroxide from absorbing atmospheric moisture (deliquescence).\n2. It prevents the sodium hydroxide from attacking and fusing to the glass tube at elevated temperatures.'
  },
  {
    sourceId: 'NEB Board Exam High-Yield 2',
    important: true,
    question: 'What is the nitrating mixture? Write the chemical equations demonstrating the generation of the active electrophile in the nitration of benzene.',
    answer:
      'The **nitrating mixture** is an equimolar mixture of concentrated nitric acid ($\\mathrm{HNO_3}$) and concentrated sulphuric acid ($\\mathrm{H_2SO_4}$).\n\n**Generation of Electrophile ($\\mathrm{NO_2^+}$):**\nSulphuric acid acts as a strong Brønsted acid and protonates the nitric acid molecule (which acts as a Brønsted base):\n$$\\mathrm{HNO_3 + H_2SO_4 \\rightleftharpoons H_2O^+-NO_2 + HSO_4^-}$$\nThe protonated nitric acid loses a molecule of water to produce the linear **nitronium ion ($\\mathrm{NO_2^+}$)**, which is immediately stabilized by a second molecule of sulphuric acid:\n$$\\mathrm{H_2O^+-NO_2 + H_2SO_4 \\rightleftharpoons NO_2^+ + H_3O^+ + HSO_4^-}$$\nOverall balanced equation:\n$$\\mathrm{HNO_3 + 2\\,H_2SO_4 \\rightleftharpoons NO_2^+ + H_3O^+ + 2\\,HSO_4^-}$$'
  },
  {
    sourceId: 'NEB Board Exam High-Yield 3',
    important: true,
    question: 'State two limitations of Friedel–Crafts alkylation reaction and explain how Friedel–Crafts acylation overcomes them.',
    answer:
      '**Two Limitations of Friedel–Crafts Alkylation:**\n1. **Polyalkylation:** Alkyl groups are activating (+I effect). Once an alkyl group is introduced onto the benzene ring (forming e.g. toluene), the product ring is more reactive than unsubstituted benzene, leading to polysubstitution (formation of xylenes and trimethylbenzenes).\n2. **Carbocation Rearrangement:** With primary alkyl halides containing three or more carbons (e.g. 1-chloropropane), the intermediate primary carbocation rearranges via 1,2-hydride shift to a more stable secondary carbocation, yielding rearranged products (e.g. isopropylbenzene instead of $n$-propylbenzene).\n\n**How Acylation Overcomes Them:**\n- In **Friedel–Crafts acylation**, the acyl group ($-\\mathrm{COR}$) is strongly electron-withdrawing ($-M$ and $-I$ effect), which drastically deactivates the ring against further electrophilic attack, completely stopping the reaction at monoacylation.\n- The intermediate **acylium ion ($\\mathrm{R-C^+\\!=O \\leftrightarrow R-C\\equiv O^+}$)** is resonance-stabilized and does not undergo carbocation rearrangement.'
  },
  {
    sourceId: 'NEB Board Exam High-Yield 4',
    important: true,
    question: 'Why are haloarenes (chlorobenzene) less reactive than benzene towards electrophilic substitution, yet direct incoming electrophiles to ortho and para positions?',
    answer:
      'In haloarenes (chlorobenzene), the chlorine atom exerts two opposing electronic influences:\n1. **Inductive Effect ($-I$):** Chlorine is highly electronegative and withdraws electron density from the ring carbons through the $\\sigma$-bond. This strongly depletes the electron density of the ring, making chlorobenzene less reactive (deactivated) than benzene towards electrophiles.\n2. **Resonance Effect ($+M$):** Chlorine possesses unshared lone pairs that donate electron density into the ring through $p-\\pi$ conjugation. Although $-I > +M$ for overall reactivity, resonance selectively stabilizes the positive charge of the arenium intermediate when the electrophile attacks at the **ortho** and **para** positions (allowing chlorine to share its lone pair in a fourth resonance contributor where all atoms have complete octets).\n\nBecause no such extra resonance contributor is possible for meta attack, the activation energy for ortho and para attack is lower than for meta attack. Hence, chlorobenzene is **deactivating yet ortho- and para-directing**.'
  },
  {
    sourceId: 'NEB Board Exam High-Yield 5',
    important: true,
    question: 'Give the chemical equations for the conversion of benzene into: (a) Toluene, (b) Gammaxene (BHC), (c) Maleic anhydride, (d) Benzoic acid.',
    subparts: [
      {
        label: '(a)',
        prompt: 'Benzene to Toluene:',
        answer:
          'Friedel–Crafts alkylation with chloromethane and anhydrous $\\mathrm{AlCl_3}$:\n$$\\mathrm{C_6H_6 + CH_3Cl \\xrightarrow{anhyd.\\ AlCl_3} C_6H_5CH_3 + HCl}$$'
      },
      {
        label: '(b)',
        prompt: 'Benzene to Gammaxene (BHC):',
        answer:
          'Photochemical chlorination under ultraviolet light:\n$$\\mathrm{C_6H_6 + 3\\,Cl_2 \\xrightarrow{h\\nu} C_6H_6Cl_6}$$'
      },
      {
        label: '(c)',
        prompt: 'Benzene to Maleic anhydride:',
        answer:
          'Catalytic vapor-phase oxidation over $\\mathrm{V_2O_5}$ at $450-500^\\circ\\text{C}$:\n$$\\mathrm{2\\,C_6H_6 + 9\\,O_2 \\xrightarrow{V_2O_5,\\ 450-500^\\circ C} 2\\,C_4H_2O_3 + 4\\,CO_2 + 4\\,H_2O}$$'
      },
      {
        label: '(d)',
        prompt: 'Benzene to Benzoic acid:',
        answer:
          'Step 1: Friedel–Crafts alkylation to toluene:\n$$\\mathrm{C_6H_6 + CH_3Cl \\xrightarrow{anhyd.\\ AlCl_3} C_6H_5CH_3 + HCl}$$\nStep 2: Vigorous oxidation with alkaline $\\mathrm{KMnO_4}$ followed by acidification:\n$$\\mathrm{C_6H_5CH_3 + 3[O] \\xrightarrow{alk.\\ KMnO_4,\\ \\Delta} C_6H_5COOH + H_2O}$$'
      }
    ]
  },
  {
    sourceId: 'NEB Board Exam High-Yield 6',
    important: true,
    question: 'How do you distinguish between benzene and hex-1-ene using simple laboratory chemical tests?',
    answer:
      '**1. Bromine in Carbon Tetrachloride (Br₂/CCl₄) Test:**\n- **Hex-1-ene (alkene):** Decolourizes the reddish-brown bromine solution immediately at room temperature in the dark without evolution of any gas (electrophilic addition to form $1,2$-dibromohexane).\n- **Benzene:** Does not decolourize bromine solution in the dark under ordinary conditions (no reaction without a Lewis acid catalyst).\n\n**2. Baeyer’s Reagent (Cold Alkaline KMnO₄) Test:**\n- **Hex-1-ene:** Rapidly decolourizes purple $\\mathrm{KMnO_4}$ solution, producing a brown precipitate of $\\mathrm{MnO_2}$ (hydroxylation to hexane-1,2-diol).\n- **Benzene:** Fails to react with Baeyer’s reagent; purple colour persists indefinitely.'
  }
];
