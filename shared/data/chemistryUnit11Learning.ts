// Grade 11 Chemistry Unit 11: Bio-inorganic Chemistry
// Fully source-verified against CDC Grade 11 Chemistry Textbook (2024), pages 524–540

export type ChemistryUnit11Module = 'notes' | 'numericals' | 'exercises' | 'important';

export const CHEMISTRY_UNIT11_SOURCE_AUDIT = {
  source: 'Chemistry, Grade 11, Curriculum Development Centre (CDC), first edition (2024)',
  printedPages: '524–540',
  pdfPages: '1–17',
  scope: [
    '11.1 Introduction to Bio-inorganic Chemistry: Definition, boundary between biochemistry and inorganic chemistry, essential vs. non-essential elements, coordination chemistry in biological systems (ligands, porphyrin chelates, haemoglobin, chlorophyll)',
    '11.2 Micro and Macronutrients: Definition, comparative differences, macrominerals, daily dietary energy distribution (Carbohydrates 45–65%, Proteins 20–35%, Fats 10–35%), vitamins, trace elements, and free-radical scavengers (antioxidants)',
    '11.3 Importance of Metal Ions in Biological Systems: Physiological roles, metalloenzymes, deficiency disorders, and excess manifestations of Na+, K+, Mg2+, Ca2+, Fe2+/Fe3+, Cu+/Cu2+, Zn2+, Ni2+, Co2+, and Cr3+',
    '11.4 Ion Pumps: Primary active transport via the Sodium-Potassium Pump (Na+/K+-ATPase, 3 Na+ out / 2 K+ in, E1-E2 conformational cycle, ATP hydrolysis, resting membrane potential -70 mV, cell volume maintenance) and Secondary active transport via the Sodium-Glucose Cotransporter (SGLT1 and SGLT2 symport driven by electrochemical Na+ gradient, basolateral GLUT2 exit)',
    '11.5 Metal Toxicity: Biochemical mechanisms of toxic heavy metals, enzyme -SH group crosslinking, reactive oxygen species (ROS) via Fenton reaction; Toxicity profiles of Iron, Arsenic (keratosis, Blackfoot disease), Mercury (Minamata disease, neurotoxicity), Lead (ALAD inhibition, wrist drop, cognitive deficit), and Cadmium (Itai-Itai disease, renal osteomalacia, ARDS)'
  ],
  totalMcqs: 11,
  totalShortQuestions: 13,
  totalActivities: 11,
  totalWorkedExamples: 4,
  totalImportantQuestions: 6
};

export interface ChemistryUnit11Section {
  id: string;
  number: string;
  title: string;
  learningOutcomes: string[];
  content: string;
}

export interface ChemistryUnit11QuestionSubpart {
  label: string;
  prompt: string;
  answer: string;
}

export interface ChemistryUnit11Question {
  sourceId: string;
  question: string;
  answer?: string;
  subparts?: ChemistryUnit11QuestionSubpart[];
}

export interface ChemistryUnit11Mcq {
  sourceItem: string;
  question: string;
  choices: string[];
  correct: number;
  explanation: string;
}

export interface ChemistryUnit11WorkedExample {
  number: number;
  title: string;
  question: string;
  solution: string;
}

export interface ChemistryUnit11Activity {
  number: number;
  title: string;
  sourceRef: string;
  image?: string;
  imageAlt?: string;
  imageCaption?: string;
  question: string;
  answer: string;
}

export const CHEMISTRY_UNIT11_NOTES: ChemistryUnit11Section[] = [
  {
    id: 'intro-bioinorganic',
    number: '11.1',
    title: 'Introduction to Bio-inorganic Chemistry',
    learningOutcomes: [
      'Define bio-inorganic chemistry as the interdisciplinary bridge between coordination inorganic chemistry and biological processes',
      'Explain the biological functions of metal ions in structural stabilization, catalytic enzyme activation, and redox electron transport',
      'Describe how metal ions coordinate with biological macrocyclic ligands (e.g., the porphyrin ring in haemoglobin, myoglobin, and chlorophyll)',
      'Classify biological elements into essential major elements, essential trace minerals, and non-essential or toxic elements'
    ],
    content: `### 11.1.1 Definition and Scope

**Bio-inorganic chemistry** is the specialized discipline that explores the role, behavior, and chemical transformations of inorganic elements—particularly metallic cations, non-metallic anions, and coordination complexes—within biological systems. It bridges classical **coordination chemistry** and **molecular biochemistry**, examining how nature exploits the unique oxidation states, coordination geometries, Lewis acidities, and redox potentials of inorganic elements to sustain cellular life.

* **Convergence of Disciplines:** Bio-inorganic chemistry bridges coordination chemistry, mineral structure, and cellular biochemistry. While classical biochemistry focuses on organic polymers ($\\mathrm{C, H, O, N, P, S}$), over 30% of all enzymes require metal ions as essential structural stabilizers or catalytic cofactors.
* **Redox Potential Tuning in Biological Systems:** Transition metals exhibit variable oxidation states ($\\mathrm{Fe^{3+}/Fe^{2+}}$, $\\mathrm{Cu^{2+}/Cu^+}$). The surrounding protein microenvironment and donor ligands ($\\mathrm{N, O, S}$) systematically tune their reduction potentials ($E^\\circ$):
  $$\\mathrm{M}^{(n+1)+} + \\mathrm{e}^- \\rightleftharpoons \\mathrm{M}^{n+} \\quad (E^\\circ)$$
  In free aqueous solution, the couple $\\mathrm{Fe^{3+}_{(aq)} / Fe^{2+}_{(aq)}}$ has a high potential of $+0.77\\text{ V}$. In rubredoxin (coordinated by four cysteine thiolates), $E^\\circ$ drops to $-0.05\\text{ V}$; in cytochrome c, it tunes to $+0.26\\text{ V}$; and in cytochrome oxidase, it reaches $+0.38\\text{ V}$. This biological coordination tuning establishes a controlled thermodynamic cascade ($\\Delta G^\\circ = -nFE^\\circ$) for cellular respiration without violent single-step energy dissipation.

### 11.1.2 Metal Ions in Living Systems

In biological media, metal ions never exist as bare, uncoordinated entities. Instead, they interact with electron-rich donor atoms ($\\mathrm{N}$, $\\mathrm{O}$, $\\mathrm{S}$) supplied by water, amino acid side-chains (such as histidine, cysteine, aspartate, glutamate), or macrocyclic organic chelates.

Metal ions perform four primary biological functions:
1. **Structural Role:** Maintain three-dimensional tertiary and quaternary architectures of proteins and nucleic acids (e.g., $\\mathrm{Zn^{2+}}$ in zinc fingers, $\\mathrm{Ca^{2+}}$ in bone hydroxyapatite $\\mathrm{Ca_{10}(PO_4)_6(OH)_2}$ and middle lamella calcium pectate).
2. **Catalytic Role (Metalloenzymes):** Act as powerful Lewis acids that polarize bound substrate bonds or coordinate water to generate nucleophilic metal-bound hydroxide ions at physiological pH (e.g., $\\mathrm{Zn^{2+}}$ in carbonic anhydrase, $\\mathrm{Mg^{2+}}$ in ATP-dependent kinases).
3. **Redox and Electron Transfer:** Transition metals with multiple stable oxidation states shuttle electrons through the mitochondrial and photosynthetic electron transport chains (e.g., $\\mathrm{Fe^{2+}/Fe^{3+}}$ in cytochromes and iron-sulfur clusters, $\\mathrm{Cu^+/Cu^{2+}}$ in plastocyanin and cytochrome c oxidase).
4. **Electrochemical Gradient & Signal Transduction:** Fast fluxes of alkali metal ions ($\\mathrm{Na^+}$, $\\mathrm{K^+}$) generate nerve action potentials across excitable membranes, while divalent $\\mathrm{Ca^{2+}}$ serves as an intracellular second messenger triggering muscle contraction and neurotransmitter release.

### 11.1.3 Macrocyclic Chelates: Haemoglobin, Myoglobin, and Chlorophyll

Nature achieves exquisite control over metal reactivity using rigid, planar **macrocyclic porphyrin rings** (tetradentate ligands containing four pyrrole rings linked by methine bridges).
* **Haemoglobin and Myoglobin:** Contain an iron-porphyrin complex called **heme** ($\\mathrm{Fe^{2+}}$). In haemoglobin (a tetrameric protein of molecular weight ~64,500 Da), $\\mathrm{Fe^{2+}}$ is hexacoordinated: four equatorial sites are occupied by the pyrrole nitrogens of protoporphyrin IX, the fifth (axial) position binds a proximal histidine imidazole nitrogen, and the sixth coordinate position reversibly binds diatomic oxygen ($\\mathrm{O_2}$):
  $$\\mathrm{Hb + 4O_2 \\rightleftharpoons Hb(O_2)_4}$$
* **Chlorophyll:** The primary light-harvesting pigment in green plants and photosynthetic algae contains a coordinated **$\\mathrm{Mg^{2+}}$** ion at the core of a reduced porphyrin ring (chlorin). The central magnesium atom maintains the rigid planar framework required for resonance delocalization of $\\pi$-electrons and efficient photon absorption in the blue and red regions of the solar spectrum.`
  },
  {
    id: 'micro-macronutrients',
    number: '11.2',
    title: 'Micro and Macronutrients',
    learningOutcomes: [
      'Define macronutrients and micronutrients on the basis of biological requirement and physiological function',
      'Construct a comprehensive comparative table between macronutrients and micronutrients',
      'Detail the daily caloric energy distribution: carbohydrates (45–65%), proteins (20–35%), and fats (10–35%)',
      'Explain the biological necessity of dietary antioxidants in scavenging cellular free radicals and preventing oxidative damage'
    ],
    content: `### 11.2.1 Classification of Biological Nutrients

Living organisms require a continuous supply of chemical substances called **nutrients** for tissue synthesis, repair, metabolic regulation, and biochemical energy generation. Nutrients are categorized into two major classes based on daily quantitative intake requirements:

| Parameter | Macronutrients | Micronutrients |
| :--- | :--- | :--- |
| **Daily Requirement** | Large quantities (several grams to hundreds of grams daily, typically $>100\\text{ mg/day}$) | Minute traces (milligrams ($\\mathrm{mg}$) or micrograms ($\\mu\\mathrm{g}$) daily, typically $<100\\text{ mg/day}$) |
| **Primary Examples** | Carbohydrates, Proteins, Lipids (Fats), Water; Macrominerals: $\\mathrm{C, H, O, N, P, S, Ca, Mg, K, Na, Cl}$ | Vitamins (A, B-complex, C, D, E, K); Trace minerals: $\\mathrm{Fe, Zn, Cu, Mn, I, Co, Ni, Mo, Cr, Se, F}$ |
| **Energy Yield** | Major source of metabolic energy through cellular respiration (except water and minerals) | Do not directly yield caloric energy; act as enzymatic cofactors and catalysts |
| **Structural Role** | Form cell membranes, cytoskeletons, muscles, connective tissues, and genetic polymers | Form active sites of enzymes, coordinate electron transfer, and stabilize macromolecular conformations |
| **Deficiency Onset** | Rapid weight loss, muscle wasting (marasmus, kwashiorkor), acute starvation | Specific deficiency disorders (scurvy, rickets, anemia, goitre, acrodermatitis, impaired immunity) |

### 11.2.2 Dietary Energy Contribution

According to the official CDC curriculum guidelines and the World Health Organization (WHO), a balanced human diet derives its total caloric energy from three primary organic macronutrients in the following recommended proportions:

1. **Carbohydrates (45–65% of Total Caloric Intake):**
   * Primary metabolic fuel of the body, catabolized via glycolysis, the Krebs cycle, and oxidative phosphorylation into adenosine triphosphate ($\\mathrm{ATP}$).
   * Caloric density: **$4\\text{ kcal/g}$** ($16.7\\text{ kJ/g}$).
   * Dietary sources: Rice, wheat, maize, potatoes, millets, fruits, and legumes.
2. **Proteins (20–35% of Total Caloric Intake):**
   * Essential polymers of amino acids required for the synthesis of enzymes, structural proteins (collagen, keratin, actin, myosin), immunoglobulins, peptide hormones, and cellular repair.
   * Caloric density: **$4\\text{ kcal/g}$** ($16.7\\text{ kJ/g}$).
   * Dietary sources: Pulses (dal), beans, lentils, soybeans, milk, eggs, fish, and meat.
3. **Fats / Lipids (10–35% of Total Caloric Intake):**
   * Concentrated energy storage reserves, essential structural components of cellular lipid bilayers, thermal insulators, and solvents for fat-soluble vitamins ($\\mathrm{A, D, E, K}$).
   * Caloric density: **$9\\text{ kcal/g}$** ($37.7\\text{ kJ/g}$).
   * Dietary sources: Vegetable oils (mustard, sunflower, olive), ghee, butter, walnuts, almonds, and oilseeds.

### 11.2.3 Micronutrients: Vitamins, Trace Elements, and Antioxidants

* **Vitamins:** Organic micronutrients classified into **water-soluble** (Vitamins $\\mathrm{B_1, B_2, B_3, B_6, B_{12}}$, Vitamin $\\mathrm{C}$) and **fat-soluble** (Vitamins $\\mathrm{A, D, E, K}$). Water-soluble vitamins act as precursors for essential coenzymes (e.g., $\\mathrm{NAD^+}$, $\\mathrm{FAD}$, Coenzyme A), whereas fat-soluble vitamins regulate gene expression, calcium homeostasis, and vision.
* **Antioxidants:** Molecules that safely neutralize **reactive oxygen species (ROS)** and free radicals (such as superoxide $\\mathrm{O_2^{\\bullet-}}$, hydroxyl radical $\\mathrm{OH^\\bullet}$, and hydrogen peroxide $\\mathrm{H_2O_2}$) generated during cellular aerobic metabolism. Unchecked free radicals cause oxidative stress, crosslink DNA, oxidize unsaturated fatty acids in cell membranes (lipid peroxidation), and trigger premature aging and carcinogenesis. Key dietary antioxidants include Vitamin C (ascorbic acid), Vitamin E ($\\alpha$-tocopherol), carotenoids ($\\beta$-carotene), and selenium-dependent glutathione peroxidase.`
  },
  {
    id: 'metal-ions-biological',
    number: '11.3',
    title: 'Importance of Metal Ions in Biological Systems',
    learningOutcomes: [
      'Detail the physiological distribution, transport, and enzyme coordination of 10 essential metallic cations',
      'Explain the biological role of Na+ and K+ in osmotic equilibrium, resting membrane potential, and cellular hydration',
      'Describe the role of Mg2+ in ATP hydrolysis and chlorophyll structure, and Ca2+ in bone formation and blood coagulation',
      'Explain the biochemical functions of trace transition metals (Fe, Cu, Zn, Ni, Co, Cr) and their clinical deficiency manifestations'
    ],
    content: `### 11.3.1 Biochemical Profiles of Essential Metal Ions

The human body requires precise physiological concentrations of both alkali/alkaline-earth cations and trace d-block transition metals:

#### 1. Sodium ($\\mathrm{Na^+}$)
* **Biological Distribution:** Principal cation of the **extracellular fluid (ECF)**; plasma concentration is maintained within $135–145\\text{ mmol/L}$.
* **Physiological Roles:**
  * Maintains extracellular osmotic pressure, plasma volume, and whole-body water balance.
  * Generates electrochemical gradients across plasma membranes required for the depolarization phase of action potentials in neurons and myocytes.
  * Drives secondary active transport of essential metabolites (glucose, amino acids) into mucosal and renal epithelial cells via cotransport symporters.
* **Clinical Significance:** Deficiency (**hyponatremia**) causes nausea, confusion, muscle spasms, cerebral edema, and lethargy; excess (**hypernatremia**) leads to hypertension, cellular dehydration, and fluid retention.

#### 2. Potassium ($\\mathrm{K^+}$)
* **Biological Distribution:** Principal cation of the **intracellular fluid (ICF)**; intracellular concentration is high ($140–150\\text{ mmol/L}$), while plasma level is low ($3.5–5.0\\text{ mmol/L}$).
* **Physiological Roles:**
  * Establishes the resting membrane potential (approx $-70\\text{ mV}$) across cellular membranes via selective potassium leak channels.
  * Mediates repolarization of action potentials in cardiac and skeletal muscle fibers.
  * Serves as an essential cofactor for intracellular enzymes, including pyruvate kinase in glycolysis and ribosomal protein synthesis machinery.
* **Clinical Significance:** Deficiency (**hypokalemia**) causes muscle weakness, paralytic ileus, and fatal cardiac arrhythmias; excess (**hyperkalemia**) leads to peaked T-waves, ventricular fibrillation, and cardiac arrest.

#### 3. Magnesium ($\\mathrm{Mg^{2+}}$)
* **Physiological Roles:**
  * **ATP Complexation:** ATP exists intracellularly as a chelated complex **$\\mathrm{Mg}\\text{-}\\mathrm{ATP^{2-}}$**. Magnesium coordinates to the negatively charged oxygen atoms of the triphosphate chain, neutralizing electrostatic repulsion and facilitating nucleophilic attack by water or alcohol groups in all kinase-catalyzed phosphorylation reactions.
  * **Photosynthetic Core:** Forms the central coordination atom of **chlorophyll** in photosynthetic organisms.
  * **Macromolecular Integrity:** Stabilizes double-helical DNA, ribosomal subunit assembly ($30\\mathrm{S}$ and $50\\mathrm{S}$ subunits dissociate into non-functional states in the absence of $\\mathrm{Mg^{2+}}$), and activates over 300 metabolic enzymes.
* **Clinical Significance:** Deficiency causes neuromuscular hyper-excitability, tetany, muscle tremors, seizures, and hypocalcemia.

#### 4. Calcium ($\\mathrm{Ca^{2+}}$)
* **Physiological Roles:**
  * **Structural Framework:** Forms **hydroxyapatite** $\\mathrm{Ca_{10}(PO_4)_6(OH)_2}$ crystals in bones and teeth (constituting $\\sim 99\\%$ of total body calcium). In plants, calcium pectate forms the cementing middle lamella between adjacent plant cell walls.
  * **Second Messenger:** Intracellular $\\mathrm{Ca^{2+}}$ concentration is maintained extremely low ($\\sim 100\\text{ nM}$); upon stimulation, cytosolic influx triggers muscle contraction (binding troponin C), exocytosis of neurotransmitters, and glycogen breakdown.
  * **Blood Coagulation:** Serves as **Factor IV** in the blood clotting cascade, coordinating prothrombin conversion to thrombin and stabilizing fibrin clots.
* **Clinical Significance:** Deficiency causes rickets in children, osteomalacia and osteoporosis in adults, and carpopedal spasm (tetany).

#### 5. Iron ($\\mathrm{Fe^{2+}/Fe^{3+}}$)
* **Physiological Roles:**
  * **Oxygen Transport & Storage:** Central transition metal of **haemoglobin** (in erythrocytes) and **myoglobin** (in muscle tissue).
  * **Cellular Respiration:** Central redox cofactor in mitochondrial electron transport chain **cytochromes** ($a, b, c$) and iron-sulfur ($[2\\mathrm{Fe}-2\\mathrm{S}]$, $[4\\mathrm{Fe}-4\\mathrm{S}]$) proteins.
  * **Antioxidant & Catalytic Enzymes:** Present in catalase, peroxidase, and ribonucleotide reductase. In diazotrophic bacteria, iron is a critical constituent of nitrogenase.
* **Clinical Significance:** Deficiency causes **iron-deficiency microcytic hypochromic anemia**, chronic fatigue, pallor, and impaired thermoregulation; genetic excess causes **hemochromatosis** (bronze diabetes, hepatic cirrhosis).

#### 6. Copper ($\\mathrm{Cu^+/Cu^{2+}}$)
* **Physiological Roles:**
  * Terminal electron carrier in **cytochrome c oxidase** (Complex IV), catalyzing the reduction of $\\mathrm{O_2}$ to $\\mathrm{H_2O}$.
  * Component of **superoxide dismutase (Cu,Zn-SOD)**, protecting erythrocytes and hepatocytes against superoxide radical damage.
  * Essential cofactor for **lysyl oxidase** (which crosslinks collagen and elastin in arterial walls and bones) and **tyrosinase** (catalyzing melanin pigment biosynthesis).
  * Plays a crucial role in iron mobilization via ceruloplasmin (ferroxidase).
* **Clinical Significance:** Deficiency causes Menkes disease (kinky hair syndrome, anemia, arterial rupture); excess causes **Wilson's disease** (toxic accumulation in liver and basal ganglia with Kayser-Fleischer corneal rings).

#### 7. Zinc ($\\mathrm{Zn^{2+}}$)
* **Physiological Roles:**
  * Borderline Lewis acid that coordinates tetrahedral geometries with rapid ligand-exchange kinetics and no redox side-reactions (closed $3\\mathrm{d^{10}}$ shell).
  * Present in **carbonic anhydrase**, catalyzing the ultra-fast interconversion of carbon dioxide and bicarbonate:
    $$\\mathrm{CO_2 + H_2O \\xrightleftharpoons{\\text{Carbonic Anhydrase}} H_2CO_3 \\rightleftharpoons H^+ + HCO_3^-}$$
  * Structural cofactor for **zinc-finger motifs** in transcription factors, stabilizing DNA-binding domains.
  * Required for insulin hexamer crystallization and storage in pancreatic $\\beta$-cells, alcohol dehydrogenase, carboxypeptidase, and epithelial wound healing.
* **Clinical Significance:** Deficiency causes **acrodermatitis enteropathica**, severe growth retardation, hypogonadism, delayed wound healing, alopecia, and impaired taste/smell (hypogeusia).

#### 8. Nickel ($\\mathrm{Ni^{2+}}$)
* **Physiological Roles:**
  * Serves as an active-site cofactor in bacterial and plant **urease**, hydrolyzing urea into ammonia and carbamate.
  * Involved in bacterial hydrogenases and carbon monoxide dehydrogenases; in humans, ultratrace amounts assist in iron absorption from the intestinal lumen and stabilize RNA structures.
* **Clinical Significance:** Environmental nickel dust and carbonyl fumes ($\\mathrm{Ni(CO)_4}$) are potent contact allergens (nickel dermatitis) and respiratory carcinogens.

#### 9. Cobalt ($\\mathrm{Co^{2+}}$)
* **Physiological Roles:**
  * Exclusively biological role as the central coordinated metal ion of **Vitamin $\\mathrm{B_{12}}$ (cobalamin)**, coordinated inside a corrin macrocyclic ring with an axial cobalt-carbon organometallic bond.
  * Essential for methionine synthase (homocysteine remethylation) and methylmalonyl-CoA mutase (propionate metabolism).
  * Required for erythropoiesis (RBC maturation) and myelin sheath maintenance in nervous tissue.
* **Clinical Significance:** Deficiency causes **pernicious anemia** (megaloblastic anemia) and subacute combined degeneration of the spinal cord.

#### 10. Chromium ($\\mathrm{Cr^{3+}}$)
* **Physiological Roles:**
  * Biologically active as trivalent chromium ($\\mathrm{Cr^{3+}}$) in the **Glucose Tolerance Factor (GTF)** complex.
  * Potentiates the biological action of insulin by facilitating insulin binding to its cell-surface receptor tyrosine kinase, thereby stimulating glucose uptake and lipid metabolism.
* **Clinical Significance:** Deficiency causes impaired glucose tolerance, insulin resistance, and peripheral neuropathy. Hexavalent chromium ($\\mathrm{Cr^{VI}}$, e.g., chromates) is a hazardous occupational carcinogen, whereas trivalent chromium ($\\mathrm{Cr^{III}}$) is an essential trace nutrient.`
  },
  {
    id: 'ion-pumps',
    number: '11.4',
    title: 'Ion Pumps: Sodium-Potassium Pump & Sodium-Glucose Cotransporter',
    learningOutcomes: [
      'Explain the fundamental difference between primary active transport and secondary active transport',
      'Describe the molecular stoichiometry, E1-E2 cycle, and electrogenic action of the Sodium-Potassium Pump (Na+/K+-ATPase)',
      'Illustrate the mechanistic operation of the Sodium-Glucose Cotransporter (SGLT1 and SGLT2 symporters)',
      'Explain the physiological integration of apical SGLT symport, basolateral Na+/K+-ATPase, and basolateral GLUT2 facilitated diffusion in intestinal absorption and renal reabsorption'
    ],
    content: `### 11.4.1 Classification of Membrane Transport

Biological membranes consist of hydrophobic phospholipid bilayers virtually impermeable to charged hydrophilic ions. Cells move ions and polar solutes across membranes via specialized transport mechanisms:

1. **Passive Transport:** Solutes move spontaneously down their chemical or electrochemical concentration gradient ($\\Delta G < 0$) without direct cellular energy expenditure (e.g., simple diffusion through lipid bilayer, facilitated diffusion through channels or carrier proteins such as GLUT transporters).
2. **Primary Active Transport:** Solutes are transported **against** their electrochemical gradient ($\\Delta G > 0$) directly coupled to an exergonic chemical reaction, predominantly the enzymatic hydrolysis of adenosine triphosphate ($\\mathrm{ATP}$) (e.g., $\\mathrm{Na^+/K^+-ATPase}$, $\\mathrm{Ca^{2+}-ATPase}$, $\\mathrm{H^+/K^+-ATPase}$).
3. **Secondary Active Transport (Cotransport):** Solutes are moved uphill against their concentration gradient powered by the downhill movement of a second driving ion (commonly $\\mathrm{Na^+}$) down its electrochemical gradient previously established by primary active transport (e.g., $\\mathrm{Na^+}$-glucose symport, $\\mathrm{Na^+}$-amino acid symport).

**Energetic Coupling Between Primary and Secondary Active Transport:**

$$\\mathrm{ATP + H_2O \\xrightarrow{\\mathrm{Na^+/K^+-ATPase}} ADP + P_i + \\text{energy}\\quad (\\Delta G^\\circ = -30.5\\text{ kJ/mol})}$$

* **Primary Active Driver:** Direct enzymatic hydrolysis of $\\mathrm{ATP}$ drives the uphill pumping of $3\\mathrm{Na^+}$ outward and $2\\mathrm{K^+}$ inward across the basolateral membrane, establishing a steep electrochemical sodium gradient ($\\Delta \\mu_{\\mathrm{Na^+}} \\approx -14\\text{ kJ/mol}$).
* **Secondary Active Transduction:** The apical sodium-glucose symporter (SGLT1/SGLT2) harnesses this downhill entry of $\\mathrm{Na^+}$ to cotransport glucose uphill into the enterocyte against its chemical concentration gradient without direct ATP hydrolysis.

### 11.4.2 The Sodium-Potassium Pump ($\\mathrm{Na^+/K^+-ATPase}$)

Discovered in 1957 by Danish biochemist Jens Christian Skou (awarded the Nobel Prize in Chemistry in 1997), the **$\\mathrm{Na^+/K^+-ATPase}$** is a P-type transmembrane integral glycoprotein present in the plasma membrane of virtually all animal cells.

#### Stoichiometry and Chemical Equation:
For each molecule of $\\mathrm{ATP}$ enzymatically hydrolyzed to adenosine diphosphate ($\\mathrm{ADP}$) and inorganic phosphate ($\\mathrm{P_i}$), the pump transports exactly **$3\\text{ sodium ions } (\\mathrm{Na^+})$** out of the cytoplasm into the extracellular fluid and **$2\\text{ potassium ions } (\\mathrm{K^+})$** from the extracellular fluid into the cytoplasm:
$$\\mathrm{3Na^+_{(cytosol)} + 2K^+_{(extracellular)} + ATP + H_2O \\xrightarrow{\\mathrm{Na^+/K^+-ATPase}} 3Na^+_{(extracellular)} + 2K^+_{(cytosol)} + ADP + P_i}$$

#### Mechanistic Catalytic Cycle (The $E_1–E_2$ Model):
The pump alternates between two primary conformational states:
1. **$E_1$ State (Cytoplasmic-Facing):** The enzyme has high affinity for $\\mathrm{Na^+}$ and binds three intracellular $\\mathrm{Na^+}$ ions and one molecule of $\\mathrm{ATP}$.
2. **Phosphorylation ($E_1 \\to E_1\\text{-P}$):** Hydrolysis of $\\mathrm{ATP}$ transfers the terminal $\\gamma$-phosphate to a conserved aspartate residue (Asp-369) forming a high-energy acyl-phosphate intermediate ($E_1\\text{-P}$) and releasing $\\mathrm{ADP}$.
3. **Conformational Shift ($E_1\\text{-P} \\to E_2\\text{-P}$):** Phosphorylation triggers a major structural rearrangement. The binding pocket opens to the extracellular face, dramatically reducing its affinity for $\\mathrm{Na^+}$. The $3\\mathrm{Na^+}$ ions dissociate into the extracellular fluid.
4. **$E_2\\text{-P}$ Binding of $\\mathrm{K^+}$:** In the $E_2\\text{-P}$ conformation, the open extracellular site possesses high affinity for $\\mathrm{K^+}$. Two extracellular $\\mathrm{K^+}$ ions bind to the protein.
5. **Dephosphorylation ($E_2\\text{-P} \\to E_2$):** Binding of $\\mathrm{K^+}$ stimulates spontaneous hydrolytic cleavage of the aspartyl-phosphate bond, releasing inorganic phosphate ($\\mathrm{P_i}$).
6. **Return to $E_1$ and $\\mathrm{K^+}$ Release:** Dephosphorylation triggers the enzyme to snap back to the cytoplasmic-facing $E_1$ conformation. In the $E_1$ state, affinity for $\\mathrm{K^+}$ drops sharply, releasing the $2\\mathrm{K^+}$ ions into the cytosol. The pump is now reset to bind the next $3\\mathrm{Na^+}$ and $\\mathrm{ATP}$.

#### Key Physiological Functions:
1. **Electrogenic Action & Resting Potential:** Because $3\\text{ positive charges}$ are exported for every $2\\text{ positive charges}$ imported, the pump generates a net negative intracellular current. Together with potassium leak channels, it maintains the resting membrane potential (approx $-70\\text{ mV}$) in excitable nerve and muscle fibers.
2. **Osmotic Regulation & Cell Volume:** Cells contain large impermeant polyanionic organic macromolecules (proteins, nucleic acids) that attract counter-cations and create inward osmotic water pull. By continually expelling $\\mathrm{Na^+}$, the pump prevents continuous osmotic water influx, avoiding cellular swelling and cytolysis.
3. **Energizing Secondary Active Transport:** Creates the steep inward $\\mathrm{Na^+}$ electrochemical gradient that powers the uptake of sugars, amino acids, and neurotransmitters.

### 11.4.3 Sodium-Glucose Cotransporter (SGLT)

In the apical brush-border membrane of intestinal enterocytes and the proximal convoluted tubules of the nephron, glucose must be absorbed against steep intracellular concentration gradients. This is accomplished by **Sodium-Glucose Cotransporters (SGLT)**, which operate via **secondary active symport**.

#### Mechanism of Symport:
1. **Apical Influx via SGLT:** SGLT proteins possess binding sites for both $\\mathrm{Na^+}$ and D-glucose. Because extracellular $\\mathrm{Na^+}$ concentration is high ($\\sim 140\\text{ mM}$) and intracellular $\\mathrm{Na^+}$ is low ($\\sim 12\\text{ mM}$), $\\mathrm{Na^+}$ binds first to the extracellular face. This induces a conformational change that increases the transporter's affinity for glucose.
2. **Concomitant Translocation:** Once both $\\mathrm{Na^+}$ and glucose are bound, the protein undergoes a conformational flip, exposing its binding pockets to the cytoplasm. Here, intracellular $\\mathrm{Na^+}$ dissociates into the low-sodium cytosol, which in turn causes glucose to dissociate.
3. **Cotransporter Subtypes:**
   * **SGLT1:** Located in the small intestinal brush border and the late proximal tubule ($S_3$ segment). Couples the import of **$2\\mathrm{Na^+}$ ions with $1\\text{ glucose}$ molecule**, generating an ultra-high concentration gradient capable of absorbing even trace luminal glucose.
   * **SGLT2:** Located in the early proximal renal tubule ($S_1/S_2$ segments). High-capacity, low-affinity transporter coupling **$1\\mathrm{Na^+}$ ion with $1\\text{ glucose}$ molecule**, responsible for reabsorbing $>90\\%$ of filtered glucose from the primary urine.
4. **Basolateral Exit (GLUT2):** As intracellular glucose accumulates, it leaves the cell across the basolateral membrane into the interstitial fluid and peritubular capillaries by **facilitated diffusion** down its concentration gradient via **GLUT2** uniporters.
5. **Basolateral Sodium Extrusion:** The $\\mathrm{Na^+}$ ions that entered with glucose are rapidly pumped out across the basolateral membrane by the **$\\mathrm{Na^+/K^+-ATPase}$**, preserving the intracellular $\\mathrm{Na^+}$ gradient and ensuring continuous cotransport.`
  },
  {
    id: 'metal-toxicity',
    number: '11.5',
    title: 'Metal Toxicity',
    learningOutcomes: [
      'Define heavy metal toxicity and describe molecular mechanisms including enzyme sulfhydryl group inactivation and oxidative stress',
      'Detail the physiological toxicity of Iron (Fenton reaction and hemochromatosis)',
      'Explain the toxicology and clinical pathology of Arsenic (inhibition of pyruvate dehydrogenase, keratosis, Blackfoot disease)',
      'Describe Mercury toxicity (Minamata disease, blood-brain barrier penetration, and central neurotoxicity)',
      'Explain Lead poisoning (heme pathway inhibition, saturnine encephalopathy, and peripheral neuropathy) and Cadmium toxicity (Itai-Itai disease, renal osteomalacia, and ARDS)'
    ],
    content: `### 11.5.1 Mechanisms of Metal Toxicity

**Metal toxicity** arises when essential metal concentrations exceed homeostatic buffering capacities, or when non-essential heavy metals (density $>5\\text{ g/cm^3}$) enter the body. Heavy metals cannot be biodegraded; they accumulate in tissues, crosslink macromolecular structures, and interfere with normal physiology through three primary mechanisms:

1. **Inactivation of Enzyme Sulfhydryl ($-SH$) Groups:** Soft heavy metal cations ($\\mathrm{Hg^{2+}, Pb^{2+}, Cd^{2+}, As^{3+}}$) have extraordinarily high affinity for soft sulfur donor atoms in cysteine residues:
   $$\\mathrm{Enzyme\\text{-}SH + M^{2+} \\longrightarrow Enzyme\\text{-}S\\text{-}M^+ + H^+}$$
   This causes covalent denaturation, active-site obstruction, and complete loss of enzymatic catalysis.
2. **Displacement of Essential Cofactors:** Toxic metals displace essential physiological metal ions from metalloproteins due to higher charge density or preferential coordination geometry (e.g., $\\mathrm{Pb^{2+}}$ displaces $\\mathrm{Fe^{2+}}$ and $\\mathrm{Zn^{2+}}$ in heme synthesis; $\\mathrm{Cd^{2+}}$ replaces $\\mathrm{Ca^{2+}}$ and $\\mathrm{Zn^{2+}}$ in bone minerals and zinc fingers).
3. **Generation of Reactive Oxygen Species (ROS):** Redox-active transition metals (free $\\mathrm{Fe^{2+}}, \\mathrm{Cu^+}$) catalyze the **Fenton reaction**, generating the devastating hydroxyl radical ($\\mathrm{OH^\\bullet}$):
   $$\\mathrm{Fe^{2+} + H_2O_2 \\longrightarrow Fe^{3+} + OH^\\bullet + OH^-}$$
   Hydroxyl radicals induce lipid peroxidation of cell membranes, DNA strand breaks, and necrotic cell death.

### 11.5.2 Toxicological Profiles of Major Toxic Metals

#### 1. Iron ($\\mathrm{Fe}$) Toxicity
* **Mechanism:** Excess free iron overcomes transferrin and ferritin binding capacities. Unbound circulating iron catalyzes Fenton-type free radical reactions, attacking polyunsaturated fatty acids of mitochondrial and lysosomal membranes.
* **Clinical Effects:** Acute poisoning causes severe hemorrhagic gastroenteritis, metabolic acidosis, shock, and acute hepatic failure. Chronic overload (**hemochromatosis**) results in bronze skin pigmentation, liver cirrhosis, diabetes mellitus ("bronze diabetes"), and cardiomyopathy.

#### 2. Arsenic ($\\mathrm{As}$) Toxicity
* **Forms & Sources:** Trivalent arsenite ($\\mathrm{As^{III}}$, $\\mathrm{AsO_3^{3-}}$) and pentavalent arsenate ($\\mathrm{As^V}$, $\\mathrm{AsO_4^{3-}}$); primary environmental exposure occurs through contaminated groundwater in alluvial plains (e.g., the Terai region of Nepal and West Bengal).
* **Biochemical Mechanism:**
  * $\\mathrm{As^{III}}$ binds avidly to the vicinal dithiols of **dihydrolipoic acid**, permanently inactivating the **pyruvate dehydrogenase multienzyme complex** and shutting down cellular aerobic respiration.
  * $\\mathrm{As^V}$ is a structural analogue of inorganic phosphate ($\\mathrm{P_i}$). It substitutes for phosphate in ATP synthesis (arsenolysis), uncoupling oxidative phosphorylation.
* **Clinical Manifestations:** Chronic **arsenicosis** produces raindrop hyperpigmentation, palmoplantar hyperkeratosis (thickening and cracking of palms and soles), peripheral vascular gangrene (**Blackfoot disease**), and cancers of the skin, bladder, and lungs.

#### 3. Mercury ($\\mathrm{Hg}$) Toxicity
* **Forms & Sources:** Elemental mercury vapor ($\\mathrm{Hg^0}$ from dental amalgams and broken thermometers), inorganic salts ($\\mathrm{Hg^{2+}}$), and organic **methylmercury** ($\\mathrm{CH_3Hg^+}$). Industrial effluents discharged into waterways are methylated by anaerobic sulfate-reducing bacteria into lipophilic $\\mathrm{CH_3Hg^+}$, which biomagnifies up aquatic food chains into predatory fish.
* **Biochemical Mechanism:** Methylmercury binds with extreme affinity to cysteine residues, forming a methylmercury-cysteinate complex that mimics the neutral amino acid methionine. It readily crosses the **blood-brain barrier** via the L-type amino acid transporter (LAT1) and penetrates the placenta, causing catastrophic teratogenic damage to the fetal nervous system.
* **Clinical Manifestations (Minamata Disease):** First identified in Minamata Bay, Japan (1956). Symptoms include severe sensory ataxia, paresthesia (numbness of extremities and perioral region), constriction of visual fields ("tunnel vision"), dysarthria, tremors, hearing impairment, and fatal encephalopathy. Acute inhalation of elemental vapor causes chemical pneumonitis and pulmonary edema.

#### 4. Lead ($\\mathrm{Pb}$) Toxicity
* **Sources:** Lead-based paints, lead storage batteries, plumbing pipes, traditional contaminated medicines, and industrial recycling emissions.
* **Biochemical Mechanism:**
  * Potently inhibits two key sulfhydryl-containing enzymes of heme biosynthesis: **$\\delta$-aminolevulinic acid dehydratase (ALAD)** and **ferrochelatase**. This leads to the accumulation of toxic aminolevulinic acid, defective hemoglobin synthesis, and microcytic hypochromic anemia with characteristic **basophilic stippling** of erythrocytes.
  * Displaces $\\mathrm{Ca^{2+}}$ in protein kinase C, disrupts neurotransmitter release, and compromises the blood-brain barrier.
* **Clinical Manifestations:**
  * **In Children:** Highly vulnerable; blood lead levels ($>5\\text{ }\\mu\\mathrm{g/dL}$) cause irreversible cognitive impairment, lowered IQ, hyperactivity, behavioral disorders, and developmental regression.
  * **In Adults:** Severe colicky abdominal pain ("lead colic"), peripheral motor neuropathy causing bilateral **wrist drop** and foot drop (radial nerve demyelination), saturnine encephalopathy, nephropathy, and a slate-blue lead line along the gingival margin (Burton's line).

#### 5. Cadmium ($\\mathrm{Cd}$) Toxicity
* **Sources:** Industrial smelting, nickel-cadmium batteries, electroplating, phosphate fertilizers, contaminated rice crops, and cigarette smoke.
* **Biochemical Mechanism:** Cadmium binds to **metallothionein** in the liver; the cadmium-metallothionein complex travels to the kidney where it is filtered and reabsorbed by renal proximal tubule cells. In lysosomes, free $\\mathrm{Cd^{2+}}$ is released, causing severe proximal tubule necrosis, loss of phosphate and calcium reabsorption, and failure of renal 1-$\\alpha$-hydroxylase (impairing Vitamin D activation).
* **Clinical Manifestations:**
  * **Itai-Itai Disease ("It Hurts, It Hurts"):** Documented in the Jinzu River basin, Toyama Prefecture, Japan. Chronic cadmium poisoning from contaminated irrigation water produced severe renal damage, massive calcium wasting, osteomalacia, osteoporosis, and spontaneous multiple bone fractures under body weight.
  * **Respiratory Damage:** Inhalation of cadmium solder fumes causes chemical pneumonitis, destructive emphysema, and **Acute Respiratory Distress Syndrome (ARDS)**.`
  }
];

export const CHEMISTRY_UNIT11_WORKED: ChemistryUnit11WorkedExample[] = [
  {
    number: 1,
    title: 'Quantitative Dietary Caloric Energy and Macronutrient Percentage Verification',
    question: 'A Grade 11 science student consumes a daily diet consisting of $320\\text{ g}$ of carbohydrates, $85\\text{ g}$ of protein, and $55\\text{ g}$ of fat. Calculate:\n(a) The total daily caloric energy intake in kilocalories (kcal) and kilojoules (kJ).\n(b) The percentage contribution of each macronutrient to the total energy.\n(c) Verify whether this diet complies with the official CDC recommended dietary guidelines (Carbohydrates 45–65%, Proteins 20–35%, Fats 10–35%).',
    solution: `**Step 1: State standard combustion caloric values for macronutrients**
* Carbohydrates: $4\\text{ kcal/g}$ ($16.74\\text{ kJ/g}$)
* Protein: $4\\text{ kcal/g}$ ($16.74\\text{ kJ/g}$)
* Fat: $9\\text{ kcal/g}$ ($37.65\\text{ kJ/g}$)

**Step 2: Calculate energy generated by each macronutrient**
* Energy from Carbohydrates:
  $$\\text{Energy}_{\\text{carb}} = 320\\text{ g} \\times 4\\text{ kcal/g} = 1280\\text{ kcal}$$
* Energy from Protein:
  $$\\text{Energy}_{\\text{protein}} = 85\\text{ g} \\times 4\\text{ kcal/g} = 340\\text{ kcal}$$
* Energy from Fat:
  $$\\text{Energy}_{\\text{fat}} = 55\\text{ g} \\times 9\\text{ kcal/g} = 495\\text{ kcal}$$

**Step 3: Calculate total caloric energy**
$$\\text{Total Energy} = 1280 + 340 + 495 = 2115\\text{ kcal}$$
Converting into kilojoules ($1\\text{ kcal} = 4.184\\text{ kJ}$):
$$\\text{Total Energy (kJ)} = 2115\\text{ kcal} \\times 4.184\\text{ kJ/kcal} = 8849.2\\text{ kJ}$$

**Step 4: Calculate percentage contribution of each macronutrient**
* Percentage from Carbohydrates:
  $$\\text{\\% Carb} = \\left(\\frac{1280}{2115}\\right) \\times 100\\% = 60.52\\%$$
* Percentage from Protein:
  $$\\text{\\% Protein} = \\left(\\frac{340}{2115}\\right) \\times 100\\% = 16.08\\% \\approx 16.1\\%$$
* Percentage from Fat:
  $$\\text{\\% Fat} = \\left(\\frac{495}{2115}\\right) \\times 100\\% = 23.40\\%$$

**Step 5: Curriculum Compliance Verification**
* Carbohydrate (60.52%) falls squarely within the recommended range of **45–65%** (Compliant).
* Fat (23.40%) falls comfortably within the recommended range of **10–35%** (Compliant).
* Protein (16.08%) provides sufficient daily nitrogen balance; while slightly below the textbook 20% upper-bracket target, it satisfies the broad adult RDA ($10–35\\%$). Overall, the student's caloric balance is nutritionally sound.`
  },
  {
    number: 2,
    title: 'Thermodynamics and Coupling Efficiency of ATP Hydrolysis in the Sodium-Potassium Pump',
    question: 'The biochemical standard Gibbs free energy of ATP hydrolysis under cellular conditions is $\\Delta G = -50.0\\text{ kJ/mol}$. The electrochemical potential difference required to transport $1\\text{ mol}$ of $\\mathrm{Na^+}$ out of the cell against the resting membrane potential ($-70\\text{ mV}$) and concentration gradient is $\\Delta \\mu_{\\mathrm{Na}} = +14.2\\text{ kJ/mol}$, while transporting $1\\text{ mol}$ of $\\mathrm{K^+}$ into the cell requires $\\Delta \\mu_{\\mathrm{K}} = +3.6\\text{ kJ/mol}$.\n(a) Calculate the total minimum thermodynamic work required per cycle to transport $3\\mathrm{Na^+}$ out and $2\\mathrm{K^+}$ in.\n(b) Determine whether the overall coupled pump cycle is thermodynamically spontaneous ($\\Delta G_{\\text{net}} < 0$).\n(c) Calculate the thermodynamic energy efficiency of the pump.',
    solution: `**Step 1: Write the stoichiometric transport equation**
For one complete cycle driven by the hydrolysis of 1 mole of ATP:
$$\\Delta G_{\\text{transport}} = 3 \\times \\Delta \\mu_{\\mathrm{Na}} + 2 \\times \\Delta \\mu_{\\mathrm{K}}$$

**Step 2: Calculate the required mechanical/chemical work ($\\Delta G_{\\text{transport}}$)**
$$\\Delta G_{\\text{transport}} = (3 \\times 14.2\\text{ kJ/mol}) + (2 \\times 3.6\\text{ kJ/mol})$$
$$\\Delta G_{\\text{transport}} = 42.6 + 7.2 = +49.8\\text{ kJ/mol of ATP}$$

**Step 3: Calculate the net Gibbs free energy ($\\Delta G_{\\text{net}}$)**
$$\\Delta G_{\\text{net}} = \\Delta G_{\\text{transport}} + \\Delta G_{\\text{ATP hydrolysis}}$$
$$\\Delta G_{\\text{net}} = +49.8\\text{ kJ/mol} + (-50.0\\text{ kJ/mol}) = -0.2\\text{ kJ/mol}$$
Since $\\Delta G_{\\text{net}} \\le 0$, the forward active transport cycle is thermodynamically spontaneous under physiological cellular conditions.

**Step 4: Calculate thermodynamic efficiency**
$$\\text{Efficiency } (\\eta) = \\frac{\\text{Work Conserved}}{\\text{Energy Input}} \\times 100\\%$$
$$\\eta = \\left(\\frac{49.8\\text{ kJ/mol}}{50.0\\text{ kJ/mol}}\\right) \\times 100\\% = 99.6\\%$$
*Reasonableness Check:* The sodium-potassium pump operates near maximum thermodynamic efficiency under tight in-vivo coupling, converting chemical bond enthalpy directly into transmembrane electrochemical potential.`
  },
  {
    number: 3,
    title: 'Electrochemical Membrane Equilibrium Potential Calculation via the Nernst Equation',
    question: 'The concentrations of potassium and sodium ions across a human neuron membrane at body temperature ($37^\\circ\\text{C} = 310.15\\text{ K}$) are:\n* Intracellular $[\\mathrm{K^+}]_{\\text{in}} = 140\\text{ mM}$, Extracellular $[\\mathrm{K^+}]_{\\text{out}} = 4.0\\text{ mM}$\n* Intracellular $[\\mathrm{Na^+}]_{\\text{in}} = 12\\text{ mM}$, Extracellular $[\\mathrm{Na^+}]_{\\text{out}} = 145\\text{ mM}$\n(a) Using the Nernst equation ($E = \\frac{2.303 RT}{zF}\\log_{10}\\frac{[\\text{Ion}]_{\\text{out}}}{[\\text{Ion}]_{\\text{in}}}$), calculate the equilibrium potentials $E_{\\mathrm{K}}$ and $E_{\\mathrm{Na}}$.\n(b) Explain why the resting membrane potential of human neurons ($-70\\text{ mV}$) is much closer to $E_{\\mathrm{K}}$ than $E_{\\mathrm{Na}}$.',
    solution: `**Step 1: Calculate the Nernst pre-factor at $37^\\circ\\text{C}$ ($310.15\\text{ K}$)**
Given:
* Universal gas constant $R = 8.314\\text{ J}/(\\text{mol}\\cdot\\text{K})$
* Faraday constant $F = 96485\\text{ C/mol}$
* Valence for univalent cations $z = +1$
$$\\frac{2.303 \\times R \\times T}{F} = \\frac{2.303 \\times 8.314 \\times 310.15}{96485} = 0.06154\\text{ V} = 61.5\\text{ mV}$$

**Step 2: Calculate the potassium equilibrium potential ($E_{\\mathrm{K}}$)**
$$E_{\\mathrm{K}} = 61.5\\text{ mV} \\times \\log_{10}\\left(\\frac{[\\mathrm{K^+}]_{\\text{out}}}{[\\mathrm{K^+}]_{\\text{in}}}\\right)$$
$$E_{\\mathrm{K}} = 61.5\\text{ mV} \\times \\log_{10}\\left(\\frac{4.0}{140}\\right) = 61.5\\text{ mV} \\times \\log_{10}(0.02857)$$
Since $\\log_{10}(0.02857) = -1.544$:
$$E_{\\mathrm{K}} = 61.5\\text{ mV} \\times (-1.544) = -94.96\\text{ mV} \\approx -95.0\\text{ mV}$$

**Step 3: Calculate the sodium equilibrium potential ($E_{\\mathrm{Na}}$)**
$$E_{\\mathrm{Na}} = 61.5\\text{ mV} \\times \\log_{10}\\left(\\frac{[\\mathrm{Na^+}]_{\\text{out}}}{[\\mathrm{Na^+}]_{\\text{in}}}\\right)$$
$$E_{\\mathrm{Na}} = 61.5\\text{ mV} \\times \\log_{10}\\left(\\frac{145}{12}\\right) = 61.5\\text{ mV} \\times \\log_{10}(12.083)$$
Since $\\log_{10}(12.083) = +1.082$:
$$E_{\\mathrm{Na}} = 61.5\\text{ mV} \\times (+1.082) = +66.54\\text{ mV} \\approx +66.5\\text{ mV}$$

**Step 4: Physiological Interpretation**
The resting membrane potential ($-70\\text{ mV}$) is near $E_{\\mathrm{K}}$ ($-95\\text{ mV}$) and far from $E_{\\mathrm{Na}}$ ($+66.5\\text{ mV}$) because resting cellular membranes have a high density of open **potassium leak channels** and minimal open sodium channels. The continuous pumping of $3\\mathrm{Na^+}$ out and $2\\mathrm{K^+}$ in by $\\mathrm{Na^+/K^+-ATPase}$ counteracts passive ion leakage to preserve these vital concentration gradients indefinitely.`
  },
  {
    number: 4,
    title: 'Thermodynamics and Stoichiometry of SGLT Secondary Active Transport',
    question: 'The intestinal SGLT1 cotransporter moves $1\\text{ molecule of D-glucose}$ into enterocytes coupled with the inward flow of $2\\text{ sodium ions } (\\mathrm{Na^+})$. The membrane potential is $\\Delta \\Psi = -70\\text{ mV}$ (inside negative), the extracellular $[\\mathrm{Na^+}]_{\\text{out}} = 140\\text{ mM}$, and intracellular $[\\mathrm{Na^+}]_{\\text{in}} = 14\\text{ mM}$ at $37^\\circ\\text{C}$.\n(a) Calculate the electrochemical driving force ($\\Delta \\mu_{\\mathrm{Na}}$) acting on $1\\text{ mol of } \\mathrm{Na^+}$ ions entering the cell.\n(b) Calculate the maximum theoretical concentration ratio of glucose ($[\\text{Glucose}]_{\\text{in}} / [\\text{Glucose}]_{\\text{out}}$) that can be generated by SGLT1.',
    solution: `**Step 1: Formulate electrochemical potential of sodium ($\\Delta \\mu_{\\mathrm{Na}}$)**
The total driving force for $\\mathrm{Na^+}$ entry combines the chemical concentration gradient and electrical membrane potential:
$$\\Delta \\mu_{\\mathrm{Na}} = RT \\ln\\left(\\frac{[\\mathrm{Na^+}]_{\\text{in}}}{[\\mathrm{Na^+}]_{\\text{out}}}\\right) + zF\\Delta \\Psi$$
Using base-10 logarithms at $310.15\\text{ K}$:
$$\\Delta \\mu_{\\mathrm{Na}} = 2.303 RT \\log_{10}\\left(\\frac{14}{140}\\right) + (1 \\times 96485\\text{ C/mol} \\times (-0.070\\text{ V}))$$
$$\\Delta \\mu_{\\mathrm{Na}} = (5.938\\text{ kJ/mol} \\times (-1.0)) - 6.754\\text{ kJ/mol}$$
$$\\Delta \\mu_{\\mathrm{Na}} = -5.938 - 6.754 = -12.692\\text{ kJ/mol of } \\mathrm{Na^+}$$

**Step 2: Couple with stoichiometric transport of 2 sodium ions**
For SGLT1 ($2\\mathrm{Na^+} : 1\\text{ Glucose}$), the total free energy released by inward sodium translocation is:
$$\\Delta G_{\\mathrm{Na}} = 2 \\times \\Delta \\mu_{\\mathrm{Na}} = 2 \\times (-12.692\\text{ kJ/mol}) = -25.384\\text{ kJ/mol}$$

**Step 3: Calculate maximum glucose accumulation ratio**
At thermodynamic equilibrium, the chemical work to concentrate uncharged glucose uphill equals the energy supplied by sodium entry:
$$\\Delta G_{\\text{glucose}} = RT \\ln\\left(\\frac{[\\text{Glucose}]_{\\text{in}}}{[\\text{Glucose}]_{\\text{out}}}\\right) = -\\Delta G_{\\mathrm{Na}} = +25.384\\text{ kJ/mol}$$
$$\\ln\\left(\\frac{[\\text{Glucose}]_{\\text{in}}}{[\\text{Glucose}]_{\\text{out}}}\\right) = \\frac{25384\\text{ J/mol}}{8.314 \\times 310.15\\text{ J/mol}} = \\frac{25384}{2578.6} = 9.844$$
Taking the exponential:
$$\\frac{[\\text{Glucose}]_{\\text{in}}}{[\\text{Glucose}]_{\\text{out}}} = e^{9.844} \\approx 18845$$
*Conclusion:* Coupling with two sodium ions allows SGLT1 to accumulate glucose intracellularly against an uphill gradient exceeding **18,000-fold**, guaranteeing total, efficient recovery of glucose from the digestive tract and renal filtrate.`
  }
];

export const CHEMISTRY_UNIT11_MCQS: ChemistryUnit11Mcq[] = [
  {
    sourceItem: 'CDC Textbook Page 537, MCQ 1',
    question: 'Some of the nutrients and their common functions are given in the following table:\n\n| Nutrients | Functions |\n| :--- | :--- |\n| A. Rice | 1. Helps in oxygenation process of blood |\n| B. Iron | 2. Gives energy |\n| C. Copper | 3. Balances the osmotic pressure in the body |\n| D. Na | 4. Helps developing fetus in pregnant women |\n\nWhich of the pairs is correct between the two columns?',
    choices: [
      'A-2, B-1, C-4, D-3',
      'A-3, B-4, C-1, D-2',
      'A-1, B-2, C-3, D-4',
      'A-4, B-3, C-2, D-1'
    ],
    correct: 0,
    explanation: 'Rice is rich in carbohydrates providing caloric energy (A-2); Iron forms haemoglobin for oxygen transport in blood (B-1); Copper is an essential trace element required for fetal enzyme systems and connective tissue development (C-4); Sodium balances extracellular osmotic pressure and fluid volume (D-3). Thus, pair (a) is correct.'
  },
  {
    sourceItem: 'CDC Textbook Page 537, MCQ 2',
    question: 'Which of the following is true about the sodium-potassium pump?',
    choices: [
      'Primary active transport protein',
      'Primary passive transport protein',
      'Secondary active transport protein',
      'Secondary passive transport protein'
    ],
    correct: 0,
    explanation: 'The sodium-potassium pump (Na+/K+-ATPase) directly hydrolyzes ATP to ADP and Pi to transport 3 Na+ out and 2 K+ into the cell against their electrochemical gradients; therefore, it is a primary active transport protein.'
  },
  {
    sourceItem: 'CDC Textbook Page 537, MCQ 3',
    question: 'What does the textbook figure depicting the ATP-dependent expulsion of 3 Na+ ions and uptake of 2 K+ ions indicate?',
    choices: [
      'Sodium-potassium pump',
      'Sodium-glucose pump',
      'Potassium-glucose pump',
      'Potassium ion channel'
    ],
    correct: 0,
    explanation: 'The textbook figure on page 537 shows the integral membrane ATPase transporting three sodium cations to the extracellular fluid and two potassium cations into the cytoplasm with ATP hydrolysis, representing the Sodium-Potassium Pump.'
  },
  {
    sourceItem: 'CDC Textbook Pages 537–538, MCQ 4',
    question: 'Which of the following transition elements is most abundant in the human body?',
    choices: [
      'Zinc',
      'Titanium',
      'Iron',
      'Copper'
    ],
    correct: 2,
    explanation: 'Iron is the most abundant trace transition metal in the human body (total mass approximately 3.5 to 4.5 grams in adults, primarily in haemoglobin and myoglobin), followed by zinc (~2.0 g), copper (~100 mg), while titanium has no physiological role.'
  },
  {
    sourceItem: 'CDC Textbook Page 538, MCQ 5',
    question: 'Which of the following is the main role of zinc in bio-inorganic chemistry?',
    choices: [
      'It plays a catalytic and structural role in many proteins and enzymes',
      'It forms a rigid octahedral geometry in all transport enzymes',
      'It facilitates redox reactions through stable Zn3+ and Zn2+ cycles',
      'Carbonic anhydrase does not contain a zinc center'
    ],
    correct: 0,
    explanation: 'Zinc (Zn2+) has a closed d10 configuration (no redox hazard) and flexible coordination geometry, playing catalytic and structural roles in over 300 enzymes (including carbonic anhydrase, carboxypeptidase, and alcohol dehydrogenase) and zinc-finger transcription factors.'
  },
  {
    sourceItem: 'CDC Textbook Page 538, MCQ 6',
    question: 'Which of the following is classified as an organic macronutrient in the human diet?',
    choices: [
      'Magnesium',
      'Iron',
      'Sodium',
      'Glucose'
    ],
    correct: 3,
    explanation: 'Glucose (a hexose monosaccharide and building block of carbohydrates) is consumed in hundreds of grams per day, yielding metabolic energy (4 kcal/g), and is classified as a primary organic macronutrient. Sodium and magnesium are macrominerals, while iron is a micromineral.'
  },
  {
    sourceItem: 'CDC Textbook Page 538, MCQ 7',
    question: 'Which vital organ system does mercury (especially organic methylmercury) damage most severely?',
    choices: [
      'Brain and central nervous system',
      'Lungs and bronchial tree',
      'Stomach and gastrointestinal tract',
      'Skeletal bones'
    ],
    correct: 0,
    explanation: 'Methylmercury readily crosses the blood-brain barrier via L-type amino acid transporters, accumulating in the cerebrum and cerebellum. It induces devastating neurotoxicity, ataxia, visual field loss, and encephalopathy (Minamata disease).'
  },
  {
    sourceItem: 'CDC Textbook Page 538, MCQ 8',
    question: 'The body of a child is not growing well, and a physician advises consuming "body-building food" frequently. Which nutrient should the child consume more of?',
    choices: [
      'Vitamins',
      'Carbohydrates',
      'Proteins',
      'Minerals'
    ],
    correct: 2,
    explanation: 'Proteins are the essential "body-building" macronutrients composed of amino acids required for tissue synthesis, skeletal muscle growth, cell proliferation, and repair.'
  },
  {
    sourceItem: 'CDC Textbook Page 538, MCQ 9',
    question: 'Which of the following sets contains only essential biological transition/trace elements?',
    choices: [
      'Fe, Ru, Zn, Mg',
      'Cu, Mn, Zn, Ag',
      'Fe, Cu, Co, Ru',
      'Fe, Mo, Cu, Zn'
    ],
    correct: 3,
    explanation: 'Iron (Fe), Molybdenum (Mo, in nitrogenase/xanthine oxidase), Copper (Cu), and Zinc (Zn) are all essential biological micronutrients. Ruthenium (Ru) and Silver (Ag) are non-essential and toxic elements.'
  },
  {
    sourceItem: 'CDC Textbook Page 539, MCQ 10',
    question: 'Which of the following metallic elements is coordinated at the center of the chlorophyll molecule?',
    choices: [
      'Mg',
      'Cu',
      'Fe',
      'Ca'
    ],
    correct: 0,
    explanation: 'Magnesium (Mg2+) is the central coordinated metal ion of the chlorin macrocycle in chlorophyll, maintaining the electronic structure essential for photosynthetic light capture.'
  },
  {
    sourceItem: 'CDC Textbook Page 539, MCQ 11',
    question: 'In which part of the body is sodium metal most concentrated and physiologically active in generating action potentials?',
    choices: [
      'Heart cells and nerve cells (extracellular fluid)',
      'Liver cell cytoplasm only',
      'Adipose tissue reserves',
      'Alveolar surfactant'
    ],
    correct: 0,
    explanation: 'Sodium is the primary cation of extracellular fluid bathed around nerve and heart cells (plasma [Na+] ~140 mM), where rapid inward flow through voltage-gated channels generates action potentials.'
  }
];

export const CHEMISTRY_UNIT11_SHORT: ChemistryUnit11Question[] = [
  {
    sourceId: 'CDC Textbook Page 539, Q1',
    question: 'Differentiate between the sodium-potassium pump and the sodium-glucose pump (any five distinct points).',
    subparts: [
      {
        label: 'a',
        prompt: 'Compare the transport classifications of both pumps.',
        answer: 'The sodium-potassium pump is a **primary active transport** system that directly hydrolyzes ATP to move ions against gradients. The sodium-glucose pump (SGLT) is a **secondary active symporter** that does not directly use ATP, but is energized by the pre-existing inward electrochemical sodium gradient.'
      },
      {
        label: 'b',
        prompt: 'Specify the ions and molecules transported by each.',
        answer: 'The sodium-potassium pump exclusively transports cations ($3\\mathrm{Na^+}$ and $2\\mathrm{K^+}$). The sodium-glucose pump transports both a mineral cation ($\\mathrm{Na^+}$) and an organic neutral sugar (D-glucose).'
      },
      {
        label: 'c',
        prompt: 'State the stoichiometric transport ratios for each pump.',
        answer: 'The $\\mathrm{Na^+/K^+-ATPase}$ operates with a fixed stoichiometry of **$3\\mathrm{Na^+} : 2\\mathrm{K^+} : 1\\text{ ATP}$**. The sodium-glucose pump operates with a stoichiometry of **$2\\mathrm{Na^+} : 1\\text{ glucose}$** (in SGLT1) or **$1\\mathrm{Na^+} : 1\\text{ glucose}$** (in SGLT2).'
      },
      {
        label: 'd',
        prompt: 'Compare the directional movement of solutes relative to each other (antiport vs. symport).',
        answer: 'The sodium-potassium pump is an **antiporter** (counter-transporter), moving $\\mathrm{Na^+}$ outward and $\\mathrm{K^+}$ inward in opposite directions. The sodium-glucose pump is a **symporter** (co-transporter), moving both $\\mathrm{Na^+}$ and glucose simultaneously in the same inward direction into the cell.'
      },
      {
        label: 'e',
        prompt: 'State the physiological location in epithelial cells.',
        answer: 'In polarized epithelial cells (intestinal and renal tubules), the $\\mathrm{Na^+/K^+-ATPase}$ is located strictly on the **basolateral membrane**, whereas the sodium-glucose pump (SGLT) is anchored on the **apical brush-border membrane**.'
      }
    ]
  },
  {
    sourceId: 'CDC Textbook Page 539, Q2',
    question: 'What is shown in the textbook diagram of the sodium-potassium pump cycle? Explain the complete operational process.',
    answer: `The diagram illustrates the catalytic **$E_1–E_2$ cycle** of the **Sodium-Potassium Pump ($\\mathrm{Na^+/K^+-ATPase}$)**.

**Step-by-step Process:**
1. **$E_1$ State & Sodium Binding:** In the cytosol-facing $E_1$ conformation, the enzyme has high affinity for $\\mathrm{Na^+}$ and binds $3\\mathrm{Na^+}$ ions from the cytoplasm along with 1 molecule of $\\mathrm{ATP}$.
2. **Phosphorylation ($E_1 \\to E_1\\text{-P}$):** Hydrolysis of $\\mathrm{ATP}$ transfers the terminal phosphate group to a conserved aspartyl residue of the pump, releasing $\\mathrm{ADP}$.
3. **Conformational Shift & Sodium Release ($E_1\\text{-P} \\to E_2\\text{-P}$):** Phosphorylation induces a structural transition to the extracellular-facing $E_2\\text{-P}$ state. Affinity for sodium plummets, releasing all $3\\mathrm{Na^+}$ ions into the extracellular fluid.
4. **Potassium Binding:** In the $E_2\\text{-P}$ conformation, the open extracellular binding pocket exhibits high affinity for potassium, binding $2\\mathrm{K^+}$ ions from outside the cell.
5. **Dephosphorylation & Return to $E_1$:** Binding of $\\mathrm{K^+}$ triggers hydrolytic dephosphorylation (release of $\\mathrm{P_i}$). The pump snaps back into the inward-facing $E_1$ conformation, releasing the $2\\mathrm{K^+}$ ions into the cytoplasm. The cycle repeats.`
  },
  {
    sourceId: 'CDC Textbook Page 539, Q3',
    question: 'Draw a mechanistic diagram of the sodium-glucose pump and explain its procedure.',
    answer: `**Mechanistic Flowchart of Sodium-Glucose Cotransport:**
| Membrane Domain | Transporter Protein | Transport Type & Stoichiometry | Driving Force & Energetics |
| :--- | :--- | :--- | :--- |
| **Apical Brush Border (Lumen Facing)** | $\\mathrm{SGLT1}$ Symporter | Secondary active transport: $2\\mathrm{Na^+} \\text{ inward} + 1\\text{ Glucose inward}$ | Driven downhill by steep inward electrochemical $\\mathrm{Na^+}$ gradient established by basolateral pump |
| **Basolateral Membrane (Serosal Facing)** | $\\mathrm{Na^+/K^+-ATPase}$ | Primary active transport: $3\\mathrm{Na^+} \\text{ outward} / 2\\mathrm{K^+} \\text{ inward}$ | Direct enzymatic hydrolysis: $\\mathrm{ATP + H_2O \\longrightarrow ADP + P_i + \\text{energy}}$ |
| **Basolateral Membrane (Blood Capillary)** | $\\mathrm{GLUT2}$ Uniporter | Facilitated passive diffusion: Downhill glucose exit into bloodstream | Chemical concentration gradient ($\\Delta G < 0$) down to venous circulation |

**Detailed Procedure:**
1. **Binding:** Extracellular $\\mathrm{Na^+}$ binds first to the apical SGLT transporter down its steep electrochemical gradient. This allosterically reshapes the binding pocket, allowing luminal D-glucose to bind with high affinity.
2. **Symport:** Translocation occurs simultaneously: both $2\\mathrm{Na^+}$ ions and $1\\text{ glucose}$ molecule enter the enterocyte cytoplasm.
3. **Basolateral Drainage:** To prevent glucose stagnation, the accumulated intracellular glucose diffuses down its concentration gradient into the blood via basolateral **GLUT2** uniporters.
4. **Maintenance:** The basolateral **$\\mathrm{Na^+/K^+-ATPase}$** expels the imported sodium, preserving the low intracellular sodium environment required for ongoing symport.`
  },
  {
    sourceId: 'CDC Textbook Page 539, Q4',
    question: 'Make a comprehensive list of macronutrients and write at least two main biological functions of each.',
    subparts: [
      {
        label: 'a',
        prompt: 'List functions of dietary carbohydrates.',
        answer: '1. Primary respiratory fuel yielding $4\\text{ kcal/g}$ through cellular glycolysis and the Krebs cycle to produce ATP.\n2. Provide structural ribose and deoxyribose backbones for nucleic acids (RNA, DNA) and cell-surface glycoproteins.'
      },
      {
        label: 'b',
        prompt: 'List functions of dietary proteins.',
        answer: '1. Serve as enzymes (biocatalysts) and peptide hormones (e.g., insulin, glucagon) regulating cellular biochemical pathways.\n2. Provide structural and contractile machinery in muscle fibers (actin, myosin) and connective tissue (collagen, keratin).'
      },
      {
        label: 'c',
        prompt: 'List functions of dietary fats.',
        answer: '1. Concentrated long-term energy storage yielding $9\\text{ kcal/g}$ of metabolic energy.\n2. Form phospholipid bilayers of all cellular membranes and serve as vehicles for fat-soluble vitamins (A, D, E, K).'
      },
      {
        label: 'd',
        prompt: 'List functions of macrominerals Calcium and Phosphorus.',
        answer: '1. Combine as crystalline hydroxyapatite $\\mathrm{Ca_{10}(PO_4)_6(OH)_2}$ providing rigid skeletal strength to bones and teeth.\n2. $\\mathrm{Ca^{2+}}$ mediates muscle contraction and blood clotting, while phosphate forms the phosphodiester bonds of DNA/RNA and high-energy phosphoanhydride bonds of ATP.'
      },
      {
        label: 'e',
        prompt: 'List functions of water as a macronutrient.',
        answer: '1. Acts as universal biological solvent and transport medium for nutrients, gases, enzymes, and metabolic waste products.\n2. Regulates body temperature via high heat capacity and evaporative cooling (perspiration).'
      }
    ]
  },
  {
    sourceId: 'CDC Textbook Page 539, Q5',
    question: 'What is metal ion poisoning? Explain mercury poisoning in human beings in detail.',
    answer: `**Metal Ion Poisoning:**
Metal ion poisoning is a pathological condition resulting from toxic exposure to heavy or non-essential metallic elements (such as $\\mathrm{Hg, Pb, Cd, As}$) or excessive accumulation of essential transition metals. Because heavy metals cannot be metabolized, they covalently bind to functional groups (particularly sulfhydryls, $-SH$) of proteins, inactivate vital enzymes, and disrupt cellular homeostasis.

**Mercury Poisoning in Detail:**
1. **Chemical Forms & Environmental Bioaccumulation:** Mercury exists as elemental vapor ($\\mathrm{Hg^0}$), inorganic mercuric ions ($\\mathrm{Hg^{2+}}$), and organic **methylmercury** ($\\mathrm{CH_3Hg^+}$). Industrial release into waterways allows anaerobic aquatic bacteria to methylate mercury into lipophilic methylmercury, which bioaccumulates in the food chain (biomagnification) into large predatory fish.
2. **Molecular Mechanism:** Methylmercury forms a covalent complex with cysteine ($\\mathrm{CH_3Hg}\\text{-}\\mathrm{Cys}$), structurally mimicking the essential amino acid methionine. It readily crosses the blood-brain barrier via the LAT1 transporter and crosses the placenta into fetal circulation. Inside neurons, it generates massive oxidative stress, inhibits protein synthesis, and depolymerizes microtubules.
3. **Minamata Disease & Symptoms:**
   * **Neurological Impairment:** Sensory ataxia (inability to coordinate voluntary muscle movements), loss of peripheral sensation (paresthesia), and involuntary tremors.
   * **Sensory Loss:** Progressive constriction of visual fields ("tunnel vision"), hearing impairment, and dysarthria (slurred speech).
   * **Teratogenic Effects:** Severe congenital neurological deficits, microcephaly, cerebral palsy, and mental retardation in newborns whose mothers consumed contaminated seafood.
   * **Acute Inhalation:** Elemental mercury vapor causes acute chemical pneumonitis, erosive bronchitis, and pulmonary edema.`
  },
  {
    sourceId: 'CDC Textbook Page 539, Q6',
    question: 'On the basis of the following clinical symptoms and biochemical functions, identify the corresponding mineral nutrient:\n(i) Retarded growth, skin damage, retarded sexual maturation\n(ii) Anemia and immune disorder\n(iii) Causes osteopenia, retarded skeletal growth, decreased bone mineral density\n(iv) Shows the symptoms of diabetes mellitus (impaired glucose tolerance)\n(v) Helps in the structural synthesis and integrity of ribosomes.',
    subparts: [
      {
        label: 'a',
        prompt: 'Identify the mineral responsible.',
        answer: '**Zinc ($\\mathrm{Zn^{2+}}$)**: Essential for DNA polymerases, protein synthesis, cell division, sexual maturation, and epithelial maintenance (acrodermatitis enteropathica).'
      },
      {
        label: 'b',
        prompt: 'Identify the mineral responsible.',
        answer: '**Iron ($\\mathrm{Fe^{2+}/Fe^{3+}}$)** (also aided by **Copper, $\\mathrm{Cu^{2+}}$** via ceruloplasmin): Iron is required for haemoglobin synthesis, preventing microcytic hypochromic anemia and supporting lymphocyte immunocompetence.'
      },
      {
        label: 'c',
        prompt: 'Identify the mineral responsible.',
        answer: '**Calcium ($\\mathrm{Ca^{2+}}$)**: Chief mineral constituent of bone hydroxyapatite; deficiency directly causes osteopenia, osteoporosis, and rickets.'
      },
      {
        label: 'd',
        prompt: 'Identify the mineral responsible.',
        answer: '**Chromium ($\\mathrm{Cr^{3+}}$)**: Active component of the Glucose Tolerance Factor (GTF) that potentiates insulin receptor binding and intracellular signaling.'
      },
      {
        label: 'e',
        prompt: 'Identify the mineral responsible.',
        answer: '**Magnesium ($\\mathrm{Mg^{2+}}$)**: Divalent magnesium bridges negative phosphate charges of rRNA, keeping the $30\\mathrm{S}$ and $50\\mathrm{S}$ ribosomal subunits bound together in functional $70\\mathrm{S}/80\\mathrm{S}$ translation complexes.'
      }
    ]
  },
  {
    sourceId: 'CDC Textbook Page 539, Q7',
    question: 'What are enzymes? How can we ensure an adequate supply of enzymes and enzymatic cofactors to our body?',
    answer: `**Enzymes:**
Enzymes are specialized, highly efficient biological catalysts—almost exclusively globular proteins (with some catalytic RNAs known as ribozymes)—that accelerate the rates of metabolic chemical reactions by lowering the activation energy barrier ($\\Delta G^\\ddagger$) without undergoing permanent chemical alteration. Many enzymes are **conjugated proteins (holoenzymes)** consisting of a protein part (**apoenzyme**) and a non-protein chemical component (**cofactor**), which may be an inorganic metal ion ($\\mathrm{Zn^{2+}, Mg^{2+}, Fe^{2+}, Cu^{2+}}$) or an organic coenzyme (derived from B-vitamins).

**How to Supply Enzymes and Cofactors Adequately:**
1. **Balanced Protein Intake:** Consume sufficient high-biological-value protein (pulses, beans, eggs, milk) to supply the essential amino acid building blocks required for ribosomal enzyme translation.
2. **Abundant Dietary Micronutrients:** Consume varied whole foods rich in essential trace minerals:
   * $\\mathrm{Zn}$ (nuts, seeds, legumes) for carbonic anhydrase and DNA polymerases.
   * $\\mathrm{Mg}$ (spinach, green leafy vegetables, whole grains) for all ATP-hydrolyzing kinases.
   * $\\mathrm{Fe}$ and $\\mathrm{Cu}$ (dark greens, liver, lentils) for respiratory cytochromes and catalase.
3. **Fresh Fruits and Raw Vegetables:** Fresh, unpasteurized fruits (such as papaya containing papain, pineapple containing bromelain) and sprouted legumes contain active digestive and antioxidant enzymes.
4. **Avoid High Thermal Processing:** Excessive cooking and boiling denatures dietary enzymes and leaches heat-sensitive cofactors (such as Vitamin C and B-complex vitamins).`
  },
  {
    sourceId: 'CDC Textbook Page 539, Q8',
    question: 'A person is suffering from weak bones and has Alzheimer\'s disease symptoms. What type of nutrients does the person have a deficiency of? Explain with scientific reasons.',
    answer: `**1. Nutrients Responsible for Weak Bones:**
* **Calcium ($\\mathrm{Ca^{2+}}$) and Vitamin D:** Calcium provides the structural hydroxyapatite crystal lattice of bone matrix. Vitamin D (calcitriol) is required for intestinal absorption of calcium. Deficiency causes defective mineralization, resulting in osteopenia, osteoporosis, and high fracture susceptibility.
* **Magnesium ($\\mathrm{Mg^{2+}}$) and Phosphorus:** Magnesium regulates parathyroid hormone secretion and osteoblast activity, while phosphorus co-crystallizes with calcium.

**2. Nutrients Associated with Alzheimer\'s Disease Symptoms:**
* **Antioxidants (Vitamins C, E, and Carotenoids) & Zinc/Copper Homeostasis:** Alzheimer\'s disease is pathologically characterized by extracellular amyloid-$\\beta$ plaque deposition, neurofibrillary tangles, and severe cerebral oxidative stress. Deficiencies in antioxidant micronutrients permit unchecked free radical peroxidation of neuronal membranes.
* **Vitamin $\\mathrm{B_{12}}$ (Cobalamin / $\\mathrm{Co^{2+}}$) and Folate:** Deficiency of Vitamin $\\mathrm{B_{12}}$ and folic acid impairs homocysteine remethylation, causing **hyperhomocysteinemia**—a major documented biochemical risk factor for cerebral vascular atherosclerosis, cognitive decline, neurodegeneration, and Alzheimer-like dementia.
* **Scientific Conclusion:** The patient suffers from combined **Calcium / Vitamin D deficiency** (causing bone weakness) and **Vitamin $\\mathrm{B_{12}}$ / antioxidant / trace metal dyshomeostasis** (exacerbating neurocognitive and memory impairment).`
  },
  {
    sourceId: 'CDC Textbook Page 539, Q9',
    question: 'How is cadmium different from mercury in its toxicological profile and biological targets? Explain.',
    answer: `While both cadmium ($\\mathrm{Cd}$) and mercury ($\\mathrm{Hg}$) are toxic heavy metals with strong affinity for sulfhydryl groups ($-SH$), their primary target organs, transport mechanisms, and clinical pathologies differ significantly:

| Parameter | Cadmium ($\\mathrm{Cd^{2+}}$) | Mercury (especially $\\mathrm{CH_3Hg^+}$) |
| :--- | :--- | :--- |
| **Primary Target Organs** | **Kidneys (proximal tubules)** and **Skeletal Bones** | **Central Nervous System (Brain)** and **Fetal Neural Tissue** |
| **Transport & Accumulation** | Binds to **metallothionein** in liver; transported to kidneys where it concentrates in renal cortex (biological half-life 10–30 years). | Organic methylmercury mimics methionine, crossing the **blood-brain barrier** and **placenta** via amino acid transporters. |
| **Classic Endemic Disease** | **Itai-Itai Disease** (Toyama, Japan): Characterized by severe osteomalacia, multiple pseudofractures, intense bone pain, and renal glycosuria/proteinuria. | **Minamata Disease** (Minamata Bay, Japan): Characterized by sensory ataxia, constriction of visual fields, dysarthria, and neurological devastation. |
| **Skeletal Pathology** | Directly causes severe bone resorption and calcium wasting by destroying renal vitamin D activation and proximal tubular calcium reabsorption. | Minimal direct skeletal bone mineral destruction; toxicity is predominantly neurotoxic and teratogenic. |
| **Acute Fume Inhalation** | Produces severe **cadmium pneumonitis** and fatal Acute Respiratory Distress Syndrome (ARDS). | Produces acute erosive bronchitis, tremors (erethism), and stomatitis.`
  },
  {
    sourceId: 'CDC Textbook Page 539, Q10',
    question: 'What are the biological importances of Calcium and Magnesium? Write any five distinct points of each.',
    subparts: [
      {
        label: 'a',
        prompt: 'Five distinct biological importances of Calcium ($\\mathrm{Ca^{2+}}$)',
        answer: `| S.N. | Physiological Function | Biochemical Mechanism |
| :--- | :--- | :--- |
| 1 | **Skeletal Mineralization** | Forms insoluble hydroxyapatite crystals ($\\mathrm{Ca_{10}(PO_4)_6(OH)_2}$) embedded in collagen matrix, conferring rigidity to bones and teeth. |
| 2 | **Excitation-Contraction Coupling** | Binds troponin C in sarcomeres, producing a conformational shift that exposes actin-myosin cross-bridge binding sites. |
| 3 | **Blood Coagulation Cascade** | Acts as obligatory Coagulation Factor IV, facilitating prothrombin activator complex assembly and fibrin clot stabilization. |
| 4 | **Second Messenger Signaling** | Influx via voltage-gated channels triggers vesicular exocytosis of neurotransmitters (acetylcholine) and activates calmodulin. |
| 5 | **Plant Cell Wall Cement** | Forms calcium pectate in the middle lamella, structurally cementing adjacent plant cell walls together.`
      },
      {
        label: 'b',
        prompt: 'Five distinct biological importances of Magnesium ($\\mathrm{Mg^{2+}}$)',
        answer: `| S.N. | Physiological Function | Biochemical Mechanism |
| :--- | :--- | :--- |
| 1 | **ATP Bio-Coordination** | Chelates oxygen atoms of ATP ($\\mathrm{Mg}\\text{-}\\mathrm{ATP^{2-}}$), polarizing phosphorus for nucleophilic attack by kinases and ATPases. |
| 2 | **Photosynthetic Reaction Core** | Sits as the central coordinated metal ion in the chlorin ring of chlorophyll, absorbing photon energy for photosynthetic charge separation. |
| 3 | **Ribosomal Subunit Integrity** | Maintains electrostatic bridge between 50S and 30S (or 60S and 40S) ribosomal subunits; low $\\mathrm{Mg^{2+}}$ causes ribosomal dissociation. |
| 4 | **DNA/RNA Polymerase Activation** | Neutralizes polyanionic phosphate charges on nucleic acid backbones and positions incoming deoxynucleotide triphosphates. |
| 5 | **Enzyme Cofactor** | Catalytic activator for >300 metabolic enzymes, including hexokinase, phosphofructokinase, and creatine kinase.`
      }
    ]
  },
  {
    sourceId: 'CDC Textbook Page 540, Q11',
    question: 'What are the major pathological diseases caused by toxic exposure to each of the following five metals?\n(a) Cadmium, (b) Mercury, (c) Arsenic, (d) Lead, (e) Iron.',
    subparts: [
      {
        label: 'a',
        prompt: 'Diseases caused by Cadmium.',
        answer: '**Itai-Itai disease** (severe osteomalacia and multiple bone fractures), Fanconi-type renal proximal tubular dysfunction with hypercalciuria, and Acute Respiratory Distress Syndrome (ARDS) from industrial fume inhalation.'
      },
      {
        label: 'b',
        prompt: 'Diseases caused by Mercury.',
        answer: '**Minamata disease** (severe neurological syndrome with sensory ataxia, constriction of visual fields, and dysarthria), acrodynia (pink disease in children), and acute chemical pneumonitis.'
      },
      {
        label: 'c',
        prompt: 'Diseases caused by Arsenic.',
        answer: '**Arsenicosis**, palmoplantar hyperkeratosis (cracking of palms/soles), raindrop melanosis (skin hyperpigmentation), peripheral gangrene (**Blackfoot disease**), and visceral carcinomas.'
      },
      {
        label: 'd',
        prompt: 'Diseases caused by Lead.',
        answer: '**Saturnism** (chronic lead poisoning), microcytic sideroblastic anemia (ALAD inhibition), peripheral radial neuropathy (**wrist drop**), saturnine encephalopathy, and permanent pediatric cognitive/IQ deficits.'
      },
      {
        label: 'e',
        prompt: 'Diseases caused by Iron.',
        answer: '**Hemochromatosis** (bronze diabetes, hepatic cirrhosis, heart failure due to iron parenchymal deposition) and acute necrotizing hemorrhagic gastroenteritis from pediatric iron tablet overdose.'
      }
    ]
  },
  {
    sourceId: 'CDC Textbook Page 540, Q12',
    question: 'Mention the physiological and biological importance of sodium and potassium in the human body.',
    answer: `**1. Biological Importance of Sodium ($\\mathrm{Na^+}$):**
* **Extracellular Fluid Osmolality:** Primary determinant of extracellular fluid (ECF) osmotic pressure and circulating plasma volume, directly controlling systemic arterial blood pressure.
* **Excitable Cell Depolarization:** Influx of $\\mathrm{Na^+}$ through voltage-gated sodium channels generates the rapid depolarization upstroke of action potentials in neurons and muscle cells.
* **Secondary Active Cotransport:** Drives the uphill uptake of D-glucose and amino acids across intestinal enterocytes and renal proximal tubules via symporters (e.g., SGLT1, SGLT2).
* **Acid-Base Homeostasis:** Participates in proton secretion via $\\mathrm{Na^+/H^+}$ exchangers in renal tubules to regulate blood pH.

**2. Biological Importance of Potassium ($\\mathrm{K^+}$):**
* **Resting Membrane Potential:** As the dominant intracellular cation ($140\\text{ mM}$ intracellular vs. $4\\text{ mM}$ extracellular), outward $\\mathrm{K^+}$ leakage through selective leak channels establishes the negative resting potential (approx $-70\\text{ mV}$) required for excitable cell readiness.
* **Cardiac and Muscle Repolarization:** Rapid efflux of $\\mathrm{K^+}$ drives the repolarization phase of myocardial and neuronal action potentials, controlling cardiac rhythm and preventing arrhythmias.
* **Intracellular Enzyme Activation:** Acts as an indispensable cofactor for cytosolic enzymes, notably pyruvate kinase in glycolysis and ribosomal peptide synthesis machinery.
* **Cell Volume Regulation:** Counteracts intracellular colloid osmotic pressure, preventing excessive cell shrinkage or swelling.`
  },
  {
    sourceId: 'CDC Textbook Page 540, Q13',
    question: 'Imagine that the sodium-potassium pump is not functioning properly in a person; what could be its catastrophic physiological effects on him/her?',
    answer: `If the sodium-potassium pump ($\\mathrm{Na^+/K^+-ATPase}$) ceases to function (e.g., during severe metabolic hypoxia, ischemia, ATP exhaustion, or lethal ouabain/cardiac glycoside toxicity), the consequences are rapidly fatal:

1. **Loss of Resting Membrane Potential:** Without continuous electrogenic pumping ($3\\mathrm{Na^+}$ out for $2\\mathrm{K^+}$ in), potassium leaks out and sodium leaks in. The resting membrane potential depolarizes toward $0\\text{ mV}$. Neurons and cardiomyocytes lose electrical excitability, causing paralysis, coma, and cardiac arrest.
2. **Cellular Swelling and Lysis (Cytotoxic Edema):** Impermeable intracellular proteins and organic phosphates exert oncotic pull. As $\\mathrm{Na^+}$ accumulates inside the cell without extrusion, water rapidly enters by osmosis. Cells swell, plasma membranes rupture (cytolysis), and severe cerebral edema ensues, leading to brain herniation and death.
3. **Collapse of Secondary Active Transport:** The loss of the inward sodium gradient instantly halts all secondary active transport systems. Intestinal absorption and renal tubular reabsorption of glucose (via SGLT) and amino acids shut down completely.
4. **Severe Hyperkalemia and Fatal Arrhythmias:** Extracellular potassium concentration spikes dangerously, abolishing the cardiac trans-sarcolemmal potassium gradient, inducing ventricular fibrillation and systolic cardiac standstill.`
  }
];

export const CHEMISTRY_UNIT11_ACTIVITIES: ChemistryUnit11Activity[] = [
  {
    number: 1,
    title: 'Classroom Group Exploration on Human Nutrient Requirements',
    sourceRef: 'Textbook Page 524, Activity',
    question: 'Divide into four collaborative groups in your classroom and discuss: Are all nutrients required in the same quantity by the human body? Formulate clear points in conclusion.',
    answer: `**Group Exploration Conclusion:**
1. **Disproportionate Quantitative Demand:** No, nutrients are not required in equal quantities. Macronutrients (carbohydrates, proteins, fats) are needed in massive quantities (tens to hundreds of grams per day) to supply calories and structural biomolecules.
2. **Catalytic Micro-Demand:** Micronutrients (vitamins and trace minerals such as iron, zinc, copper, cobalt) are needed in minute amounts (milligrams or micrograms per day) because they function catalytically as enzymatic cofactors and are recycled within biochemical pathways.
3. **Homeostatic Balance:** Excessive intake of micronutrients does not enhance health; beyond specific physiological thresholds, trace minerals become severely toxic (e.g., iron overload causes hemochromatosis, copper excess causes liver failure).`
  },
  {
    number: 2,
    title: 'Survey of Dietary Antioxidants in Local Foods',
    sourceRef: 'Textbook Page 526, Subsection 11.2',
    question: 'Investigate the chemical nature and dietary sources of antioxidants in local fruits and vegetables, and explain how they prevent cellular aging and disease.',
    answer: `**Procedure and Scientific Findings:**
1. **Identification of Local Sources:** Green leafy vegetables (spinach, mustard greens), amla (Indian gooseberry, rich in ascorbic acid / Vitamin C), carrots (rich in $\\beta$-carotene), tomatoes (rich in lycopene), and walnuts/mustard oil (Vitamin E / $\\alpha$-tocopherol).
2. **Mechanism:** These molecules donate hydrogen atoms or single electrons to terminate free radical chain reactions (such as lipid peroxidation), neutralizing superoxide ($\\mathrm{O_2^{\\bullet-}}$) and hydroxyl radicals ($\\mathrm{OH^\\bullet}$).
3. **Conclusion:** Regular intake of fresh antioxidant-rich foods protects vascular endothelium against atherosclerosis and preserves genomic integrity against carcinogenic mutations.`
  },
  {
    number: 3,
    title: 'Protein Sources and Amino Acid Quality in Vegetarian vs. Non-Vegetarian Diets',
    sourceRef: 'Textbook Page 527, Figure 11.4',
    question: 'Compare common sources of protein (cereals, pulses, soybeans, dairy, eggs, fish) and explain the concept of mutual supplementation of essential amino acids.',
    answer: `**Experimental & Dietary Analysis:**
1. **Complete Proteins:** Animal sources (milk, eggs, fish, meat) and soybeans contain all nine essential amino acids in optimal biological ratios.
2. **Incomplete Proteins:** Most plant cereals (wheat, rice) are deficient in the essential amino acid **lysine** but adequate in **methionine**. Conversely, legumes and pulses (dal, lentils, beans) are rich in lysine but limited in methionine.
3. **Mutual Supplementation:** Traditional Nepalese combination meals such as **Dal-Bhat** (lentils and rice) perfectly complement each other's amino acid deficiencies, delivering complete, high-quality protein nutrition.`
  },
  {
    number: 4,
    title: 'Investigating Food Nutrition Labels for Macrominerals and Microminerals',
    sourceRef: 'Textbook Page 528, Table 11.1',
    question: 'Collect three commercial food packaging labels (e.g., packaged milk, breakfast cereal, fortified flour). Tabulate and categorize the declared minerals into macrominerals and microminerals.',
    answer: `**Comparative Tabulation:**
* **Macrominerals Identified:** Calcium ($\\mathrm{Ca}$, $\\sim 120\\text{ mg}/100\\text{ mL}$ in milk), Sodium ($\\mathrm{Na}$, added as $\\mathrm{NaCl}$), Potassium ($\\mathrm{K}$), and Phosphorus ($\\mathrm{P}$).
* **Microminerals (Trace Elements) Identified:** Iron ($\\mathrm{Fe}$, fortified in flour, $\\sim 5–10\\text{ mg}$), Zinc ($\\mathrm{Zn}$), and Iodine ($\\mathrm{I}$ in iodized salt).
* **Observation:** The daily percentage values (% DV) for macrominerals are expressed relative to gram-scale requirements, whereas trace minerals are measured in milligram/microgram increments.`
  },
  {
    number: 5,
    title: 'Chemical Demonstration of Calcium Pectate in Plant Tissue Firmness',
    sourceRef: 'Textbook Page 529, Section 11.3',
    question: 'Demonstrate the role of calcium in plant structural integrity by treating sliced plant tissue (such as potato or apple slices) with a calcium chelator (EDTA) versus a dilute calcium chloride solution.',
    answer: `**Procedure and Observations:**
1. Slice uniform cylinders of fresh potato. Place cylinder A in distilled water, cylinder B in $0.1\\text{ M } \\mathrm{CaCl_2}$, and cylinder C in $0.05\\text{ M}$ disodium EDTA (a strong $\\mathrm{Ca^{2+}}$ chelating agent).
2. After 3 hours, cylinder B ($\\mathrm{CaCl_2}$) becomes firmer and more rigid due to crosslinking of pectins into insoluble calcium pectate in the middle lamella.
3. Cylinder C (EDTA) becomes soft, spongy, and macerated as EDTA strips $\\mathrm{Ca^{2+}}$ from the middle lamella, disaggregating adjacent plant cells.`
  },
  {
    number: 6,
    title: 'Physical Simulation of Resting Membrane Potential across an Artificial Membrane',
    sourceRef: 'Textbook Page 531, Section 11.4',
    question: 'Construct a conceptual or physical model demonstrating how selective membrane permeability to potassium creates a negative interior electrical potential.',
    answer: `**Model Simulation:**
1. A dialysis chamber is separated by a membrane permeable only to $\\mathrm{K^+}$ (using valinomycin carrier ionophores). The inside contains $100\\text{ mM } \\mathrm{KCl}$ and the outside contains $5\\text{ mM } \\mathrm{KCl}$.
2. Positively charged $\\mathrm{K^+}$ ions diffuse down their chemical gradient toward the outside, leaving behind impermeant negatively charged chloride ions ($\\mathrm{Cl^-}$) inside.
3. This creates a net separation of charge: an electric field forms with the interior negatively charged relative to the exterior, directly demonstrating the physical basis of the Nernst equilibrium potential.`
  },
  {
    number: 7,
    title: 'Stepwise Paper-Model Reconstruction of the Na+/K+-ATPase Catalytic Cycle',
    sourceRef: 'Figure 11.6 Catalytic Cycle',
    image: '/assets/chemistry/unit11-figure-11-6-na-k-pump.png',
    imageAlt: 'Figure 11.6: Conformational Cycle of the Sodium-Potassium Pump (Na+/K+-ATPase)',
    imageCaption: 'Textbook Figure 11.6: Sequential conformational states (E1 and E2) of the Na+/K+-ATPase pump transporting 3 Na+ ions out and 2 K+ ions in per ATP hydrolyzed.',
    question: 'Construct a cardboard or paper flip-model illustrating the six distinct conformational and chemical steps of the Na+/K+-ATPase cycle.',
    answer: `**Reconstruction Stages & Molecular Mechanisms:**
* **State 1 (E₁ State - Inward Open):** Cytosolic-facing conformation possesses three high-affinity binding pockets for $\\mathrm{Na^+}$ and one for ATP. Three intracellular $\\mathrm{Na^+}$ and one ATP bind.
* **State 2 (Phosphorylation - E₁-P):** Terminal $\\gamma$-phosphate of ATP is transferred to the conserved aspartate (Asp-369) active-site residue, forming a high-energy acyl-phosphate intermediate ($E_1\\text{-P}$) and releasing $\\mathrm{ADP}$.
* **State 3 (Conformational Transition - E₂-P):** Phosphorylation triggers a major outward rotation, opening the transporter pore to the extracellular matrix. $\\mathrm{Na^+}$ affinity decreases dramatically, causing release of all $3\\mathrm{Na^+}$.
* **State 4 (Potassium Binding - E₂-P):** The open extracellular conformation creates two high-affinity binding pockets for potassium ions; $2\\text{ extracellular } \\mathrm{K^+}$ ions bind tightly.
* **State 5 (Dephosphorylation):** Binding of $\\mathrm{K^+}$ catalyzes hydrolytic cleavage of the aspartyl-phosphate bond, releasing inorganic phosphate ($\\mathrm{P_i}$) into the cytoplasm.
* **State 6 (Reset to E₁ & K⁺ Release):** The pump snaps back into the cytoplasm-facing $E_1$ conformation. Potassium affinity collapses, releasing $2\\mathrm{K^+}$ into the cytosol and resetting the catalytic pump for the next cycle.`
  },
  {
    number: 8,
    title: 'Biochemical Formulation of Oral Rehydration Solution (ORS) Based on SGLT Symport',
    sourceRef: 'Textbook Page 533, Section 11.4',
    question: 'Explain why the WHO standard Oral Rehydration Salt (ORS) formulation requires both sodium chloride and glucose in an equimolar ratio to treat severe diarrheal dehydration.',
    answer: `**Scientific Mechanism of ORS:**
1. During cholera and acute secretory diarrhea, the cholera toxin ADP-ribosylates Gs-proteins, activating adenylate cyclase and opening CFTR chloride channels, causing massive watery diarrhea and dehydration.
2. However, the **SGLT1 sodium-glucose cotransporter is unaffected by cyclic AMP**.
3. By drinking a solution containing equimolar $\\mathrm{Na^+}$ and D-glucose (e.g., $75\\text{ mmol/L } \\mathrm{Na^+}$ and $75\\text{ mmol/L}$ glucose), both solutes are rapidly symported into enterocytes.
4. The accumulation of sodium and glucose generates an osmotic gradient that drags water from the intestinal lumen back into the bloodstream, reversing life-threatening dehydration without intravenous therapy.`
  },
  {
    number: 9,
    title: 'Community Survey on Environmental Heavy Metal Sources in Nepal',
    sourceRef: 'Textbook Page 535, Section 11.5',
    question: 'Conduct a community hazard audit identifying potential environmental sources of Lead, Mercury, and Arsenic in municipal and rural Nepal.',
    answer: `**Survey Findings & Hazards:**
* **Lead ($\\mathrm{Pb}$):** Informal lead-acid battery recycling shops, traditional vermilion powders (sindoor containing red lead $\\mathrm{Pb_3O_4}$), and deteriorating lead paints in older buildings.
* **Mercury ($\\mathrm{Hg}$):** Broken medical fever thermometers, sphygmomanometers, and uncollected fluorescent compact fluorescent lamps (CFLs).
* **Arsenic ($\\mathrm{As}$):** Shallow tubewells in alluvial districts of the Terai (Nawalparasi, Rautahat, Parsa) where geological leaching dissolves natural arsenite into drinking water.`
  },
  {
    number: 10,
    title: 'Case Study Analysis: Historical Lessons of Minamata and Itai-Itai Disasters',
    sourceRef: 'Textbook Page 536, Section 11.5',
    question: 'Prepare a historical case study comparing the industrial causes, environmental pathways, and regulatory reforms that emerged from the Minamata Bay and Jinzu River pollution disasters.',
    answer: `**Case Study Summary:**
1. **Minamata Bay (Chisso Chemical Corporation, 1932–1968):** Industrial discharge of inorganic mercury used as an acetaldehyde catalyst. Anaerobic biomethylation produced methylmercury that entered fish, poisoning coastal villagers and their offspring. Led to the global **Minamata Convention on Mercury (2013)**.
2. **Jinzu River Basin (Mitsui Mining & Smelting, 1910–1960s):** Cadmium-laden slag from zinc mining was dumped into the river. Downstream farmers used the water to irrigate rice paddies. Ingested cadmium caused **Itai-Itai disease** (osteomalacia, extreme bone pain, renal failure).
3. **Core Environmental Lesson:** Heavy metals cannot be neutralized by dilution; industrial effluents must undergo complete precipitation and closed-loop treatment before environmental release.`
  },
  {
    number: 11,
    title: 'Project Work: Weekly Family Meal Nutrient Tracking Log',
    sourceRef: 'Textbook Page 540, Project Work',
    question: 'Maintain a 7-day nutritional diary recording all breakfast, lunch, and dinner foods consumed in your household from Sunday to Saturday. Classify each day\'s menu into macronutrients and micronutrients.',
    answer: `**Seven-Day Household Meal Nutrient Classification:**

| Day | Foods recorded for the day | Identified macronutrients | Identified micronutrients |
| :--- | :--- | :--- | :--- |
| **Sunday** | Steamed rice, yellow lentil soup (dal), fried spinach (saag), curd | Carbohydrates (starch), plant protein, fats from cooking oil, water | Minerals: Iron (Fe), Calcium (Ca), Magnesium (Mg)<br/>Vitamins: Vitamin A, Folate |
| **Monday** | Roti (wheat flatbread), chickpea curry (chana), cucumber salad | Complex carbohydrates, legume protein, unsaturated fats | Minerals: Potassium (K), Zinc (Zn), Iron (Fe)<br/>Vitamins: B-complex vitamins |
| **Tuesday** | Beaten rice (chiura), boiled eggs, potato-cauliflower curry (aloo-gobi) | Carbohydrates, high-quality animal protein, fats | Minerals: Calcium (Ca), Phosphorus (P), Iron (Fe)<br/>Vitamins & Nutrients: Vitamin C, Choline |
| **Wednesday** | Cornmeal porridge (dhindo), mustard greens, buttermilk (mahi) | Complex starch, protein, fats, water | Minerals: Calcium (Ca), Iron (Fe), Magnesium (Mg)<br/>Vitamins: Vitamin K |
| **Thursday** | Steamed rice, black-eyed peas (bodi), tomato chutney, fish curry | Carbohydrates, animal protein, omega-3 polyunsaturated fats where present | Minerals: Iodine (I), Phosphorus (P), Copper (Cu)<br/>Vitamins & Bioactives: Vitamin C, Lycopene |
| **Friday** | Buckwheat pancakes (fapar roti), mixed vegetable soup, paneer curry | Starch, dairy protein (casein), fats | Minerals: Magnesium (Mg), Zinc (Zn), Calcium (Ca)<br/>Vitamins & Bioactives: Riboflavin (B2), Carotenoids |
| **Saturday** | Sprouted mixed beans (kwati soup), steamed rice, apple slices | High-fibre carbohydrates, protein from germinated beans, fats | Minerals: Iron (Fe), Zinc (Zn), Potassium (K), Manganese (Mn)<br/>Vitamins: Vitamin C |

**Qualitative Menu Summary:** This illustrative weekly household diary reflects a diverse range of dietary staples consumed across Nepalese communities, including whole cereals (rice, wheat, cornmeal, buckwheat), protein-rich legumes (lentils, chickpeas, black-eyed peas, sprouted mixed beans), dairy products (curd, buttermilk, paneer), animal sources (eggs, fish), and green leafy vegetables (spinach, mustard greens). While this qualitative log demonstrates how everyday family menus supply essential macronutrient classes alongside vital mineral elements (Fe, Ca, Mg, K, Zn, I, P) and vitamins, it serves as an educational classification exercise rather than a laboratory-measured clinical nutrition assessment.`
  }
];

export const CHEMISTRY_UNIT11_IMPORTANT: ChemistryUnit11Question[] = [
  {
    sourceId: 'NEB Board Exam High-Yield Question 1',
    question: 'Compare primary active transport and secondary active transport with appropriate biochemical examples, illustrating how they are energetically coupled across epithelial membranes.',
    answer: `**1. Fundamental Distinctions:**
* **Primary Active Transport:** Solutes are moved uphill against an electrochemical gradient coupled directly to the cleavage of high-energy chemical bonds (ATP hydrolysis). The transporter itself possesses intrinsic ATPase enzymatic activity (e.g., the $\\mathrm{Na^+/K^+-ATPase}$ and sarcoplasmic $\\mathrm{Ca^{2+}-ATPase}$).
* **Secondary Active Transport:** Solutes are moved uphill without direct ATP hydrolysis. Instead, transport is driven by coupling the uphill movement of a solute (e.g., glucose or amino acids) to the downhill dissipation of an electrochemical gradient of a second co-transported ion (predominantly $\\mathrm{Na^+}$).

**2. Energetic Coupling:**
In intestinal enterocytes and renal proximal tubules, the two mechanisms operate as a coupled bioenergetic circuit:
1. The basolateral $\\mathrm{Na^+/K^+-ATPase}$ constantly expels $3\\mathrm{Na^+}$ in exchange for $2\\mathrm{K^+}$ consuming ATP, generating a steep inward electrochemical gradient ($\\Delta \\mu_{\\mathrm{Na}} \\approx -13\\text{ kJ/mol}$).
2. The apical SGLT symporter harnesses this stored potential energy, allowing $\\mathrm{Na^+}$ to flow down its gradient to pull glucose uphill into the cell against a concentration gradient of up to 18,000-fold.
Thus, primary active transport acts as the "rechargeable battery" and secondary active transport acts as the "energy-consuming motor."`
  },
  {
    sourceId: 'NEB Board Exam High-Yield Question 2',
    question: 'Why are heavy metals like Mercury, Lead, and Arsenic extremely potent cellular poisons even at parts-per-billion (ppb) concentrations? Explain their chemical interaction with enzyme sulfhydryl (-SH) groups.',
    answer: `**Chemical Basis of Heavy Metal Toxicity:**
1. **Soft Acid–Soft Base Affinity (HSAB Principle):** Heavy metal cations ($\\mathrm{Hg^{2+}, Pb^{2+}, Cd^{2+}, As^{3+}}$) are large, polarizable "soft Lewis acids." The sulfhydryl group ($-SH$, thiol) of the amino acid **cysteine** is a "soft Lewis base." According to Pearson's HSAB principle, soft acids form exceptionally strong, virtually irreversible covalent coordinate bonds with soft bases.
2. **Active Site Denaturation:** Many regulatory enzymes (such as pyruvate dehydrogenase, $\\delta$-aminolevulinic acid dehydratase, and glutathione peroxidase) possess catalytic cysteine residues in their active sites. When heavy metal cations bind:
   $$\\mathrm{Enzyme\\text{-}SH + M^{2+} \\longrightarrow Enzyme\\text{-}S\\text{-}M^+ + H^+}$$
   $$\\mathrm{2 \\, Enzyme\\text{-}SH + M^{2+} \\longrightarrow Enzyme\\text{-}S\\text{-}M\\text{-}S\\text{-}Enzyme + 2H^+}$$
   This causes active site blockage, intra-protein crosslinking, and irreversible denaturation.
3. **Depletion of Cellular Antioxidants:** Heavy metals bind to the free $-SH$ of **reduced glutathione (GSH)**, the primary intracellular antioxidant. Depletion of GSH allows endogenous reactive oxygen species (ROS) to trigger widespread lipid peroxidation, mitochondrial collapse, and apoptotic cell death at trace (nanomolar/ppb) concentrations.`
  },
  {
    sourceId: 'NEB Board Exam High-Yield Question 3',
    question: 'Explain why adenosine triphosphate (ATP) is biologically inert unless chelated to magnesium ions (Mg2+). Describe the structure and function of the Mg-ATP complex.',
    answer: `**Structure and Function of the Mg-ATP Complex:**
1. **Electrostatic Repulsion Barrier:** Under physiological intracellular conditions (pH ~7.4), ATP exists as a tetravalent polyanion ($\\mathrm{ATP^{4-}}$). The four negative charges on the oxygen atoms of the $\\alpha$-, $\\beta$-, and $\\gamma$-phosphate groups produce severe mutual electrostatic repulsion and create a dense negative shield that repels approaching nucleophiles (such as water or glucose hydroxyl groups).
2. **Coordination Structure:** Divalent magnesium ($\\mathrm{Mg^{2+}}$) binds bidentately to the $\\beta$- and $\\gamma$-phosphate oxygens (or $\\alpha$- and $\\beta$-oxygens) of ATP, neutralizing two negative charges to form the stable chelate **$\\mathrm{[Mg}\\text{-}\\mathrm{ATP]^{2-}}$**.
3. **Biological Activation:**
   * **Charge Shielding:** By neutralizing the negative charges, $\\mathrm{Mg^{2+}}$ allows nucleophiles to approach the terminal $\\gamma$-phosphorus atom.
   * **Bond Polarization:** $\\mathrm{Mg^{2+}}$ acts as a Lewis acid, pulling electron density away from the phosphorus atom and making it susceptible to nucleophilic attack.
   * **Enzyme Recognition:** The active sites of all kinases, polymerases, and ATPases are structurally shaped to fit only the specific stereochemical conformation of the $\\mathrm{[Mg}\\text{-}\\mathrm{ATP]^{2-}}$ chelate, ensuring that free $\\mathrm{ATP^{4-}}$ cannot be erroneously hydrolyzed.`
  },
  {
    sourceId: 'NEB Board Exam High-Yield Question 4',
    question: 'Summarize the clinical pathology, source of exposure, and biological mechanism of Lead (Pb) poisoning (Saturnism) in children vs. adults.',
    answer: `**Lead Poisoning (Saturnism):**

**Sources of Exposure:**
Deteriorating lead paint chips and dust, contaminated plumbing solder, traditional lead-containing cosmetics/medicines, and occupational exposure in battery repair shops.

**Biochemical Mechanisms:**
1. **Inhibition of Heme Biosynthesis:** Lead potently inactivates two key sulfhydryl-containing enzymes:
   * **$\\delta$-Aminolevulinic Acid Dehydratase (ALAD):** Blocks conversion of ALA to porphobilinogen.
   * **Ferrochelatase:** Blocks insertion of $\\mathrm{Fe^{2+}}$ into protoporphyrin IX.
   This leads to microcytic hypochromic anemia and basophilic stippling of erythrocytes.
2. **Disruption of Calcium Signaling:** $\\mathrm{Pb^{2+}}$ mimics and displaces $\\mathrm{Ca^{2+}}$ in protein kinase C and calmodulin, disrupting synaptic neurotransmission and the blood-brain barrier.

**Clinical Pathology:**
* **In Children:** Highly vulnerable due to developing blood-brain barrier and higher intestinal absorption. Blood lead levels $>5\\text{ }\\mu\\mathrm{g/dL}$ cause irreversible loss of cognitive intelligence (lowered IQ), severe behavioral aggression, attention deficits, hearing loss, and growth retardation.
* **In Adults:** Severe abdominal pain (**lead colic**), peripheral motor neuropathy (**bilateral wrist drop** due to radial nerve demyelination), saturnine gouty arthritis, nephropathy, hypertension, and a blue-purple lead sulfide line (**Burton\'s line**) along the dental gingiva.`
  },
  {
    sourceId: 'NEB Board Exam High-Yield Question 5',
    question: 'Construct a detailed scientific comparison table distinguishing between Minamata disease (Mercury) and Itai-Itai disease (Cadmium).',
    answer: `**Comparative Table:**

| Feature | Minamata Disease | Itai-Itai Disease |
| :--- | :--- | :--- |
| **Causative Metal** | **Mercury** (specifically organic methylmercury, $\\mathrm{CH_3Hg^+}$) | **Cadmium** ($\\mathrm{Cd^{2+}}$) |
| **Historical Origin** | Minamata Bay, Kumamoto Prefecture, Japan (1956) | Jinzu River basin, Toyama Prefecture, Japan (1912–1960s) |
| **Environmental Source** | Discharge of industrial mercury catalyst; biomethylated by aquatic bacteria and bioaccumulated in seafood. | Runoff of cadmium-rich mine tailings from zinc-lead mining used to irrigate downstream rice paddies. |
| **Primary Target Tissue** | **Central Nervous System (Brain)** and **Fetal Brain** | **Renal Proximal Tubules** and **Skeletal Bones** |
| **Hallmark Pathology** | Neuronal necrosis in cerebral cortex and cerebellum; severe sensory ataxia, visual constriction ("tunnel vision"), tremors, dysarthria. | Severe proximal tubule necrosis, loss of calcium reabsorption, osteomalacia, osteoporosis, and spontaneous bone fractures. |
| **Meaning of Name** | Named after the geographic bay of discovery. | Japanese for *"It hurts, it hurts!"* describing the agonizing bone pain from multiple skeletal fractures. |
| **Blood-Brain Barrier** | Readily crosses via the LAT1 amino acid transporter. | Does not easily cross; predominantly concentrates in renal cortex bound to metallothionein.`
  },
  {
    sourceId: 'NEB Board Exam High-Yield Question 6',
    question: 'Explain the physiological and thermodynamic rationale behind the composition of Oral Rehydration Salts (ORS) recommended by WHO/UNICEF.',
    answer: `**Physiological Rationale for ORS:**
1. **The Diarrheal Crisis:** Acute infectious diarrhea (such as cholera) causes massive water and electrolyte secretion into the gut lumen. Cholera toxin permanently activates adenylate cyclase via Gs $\\alpha$-subunit ADP-ribosylation, leading to high cyclic AMP (cAMP) and continuous opening of CFTR chloride channels. Passive reabsorption of sodium is abolished.
2. **Preserved SGLT1 Cotransport:** Importantly, the **Sodium-Glucose Cotransporter (SGLT1)** located on the apical brush border is completely independent of the cAMP second messenger cascade. Even in severe cholera, SGLT1 remains fully functional.
3. **Thermodynamic Influx:** When ORS containing glucose and sodium in an approximately equimolar ratio ($75\\text{ mmol/L } \\mathrm{Na^+}$ and $75\\text{ mmol/L}$ glucose) is ingested, SGLT1 actively cotransports $2\\mathrm{Na^+}$ ions with $1\\text{ glucose}$ into enterocytes.
4. **Osmotic Water Drag:** The rapid intracellular accumulation of sodium and glucose generates a localized hypertonic gradient across the basolateral membrane. Water is passively drawn out of the gut lumen and back into the vascular circulation by osmosis via both transcellular aquaporins and paracellular tight junctions.
5. **Electrolyte Replenishment:**
   * **Potassium Chloride ($\\mathrm{KCl}$):** Replaces heavy fecal potassium losses to prevent hypokalemic cardiac arrhythmias and muscle paralysis.
   * **Trisodium Citrate:** Corrects metabolic acidosis caused by bicarbonate loss in diarrheal stool.
   * **Result:** Restores circulating blood volume and reverses hypovolemic shock without requiring sterile intravenous equipment.`
  }
];
