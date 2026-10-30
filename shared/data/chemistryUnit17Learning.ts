// Grade 11 Chemistry Unit 17: Modern Chemical Manufactures Learning Content
// Master CDC Curriculum & 2024 Textbook Alignment (Printed pp. 685–708)

export type ChemistryUnit17Module = 'notes' | 'numericals' | 'exercises' | 'important';

export interface ChemistryUnit17Section {
  id: string;
  title: string;
  lectureNumber: number;
  learningOutcomes: string[];
  visual?: string;
  content: string;
}

export interface ChemistryUnit17WorkedExample {
  id: string;
  title: string;
  problem: string;
  steps: string[];
  result: string;
  explanation: string;
  note?: string;
}

export interface ChemistryUnit17Mcq {
  id: string;
  sourceId: string;
  question: string;
  choices: string[];
  correct: number;
  explanation: string;
  imageHint?: string;
}

export interface ChemistryUnit17QuestionSubpart {
  label: string;
  prompt: string;
  answer: string;
}

export interface ChemistryUnit17Question {
  id?: string;
  sourceId: string;
  question: string;
  answer?: string;
  subparts?: ChemistryUnit17QuestionSubpart[];
  important?: boolean;
}

export interface ChemistryUnit17Activity {
  id: string;
  title: string;
  type: string;
  aim: string;
  procedure: string[];
  observations: string;
  chemicalReaction?: string;
  safetyNote?: string;
}

export const CHEMISTRY_UNIT17_METADATA = {
  unitNumber: 17,
  chapterId: 'g11-chem-c15',
  title: 'Modern Chemical Manufactures',
  nepaliTitle: 'आधुनिक रासायनिक उत्पादनहरू',
  curriculumArea: 'applied' as const,
  totalSections: 7,
  textbookPages: 'pp. 685–708',
  summary:
    'Industrial manufacturing processes for bulk chemicals: Haber ammonia synthesis, Ostwald nitric acid process, Contact sulphuric acid process, Chlor-Alkali diaphragm cell for caustic soda, Solvay sodium carbonate process, and comprehensive chemical fertilizers (NPK classifications, soil chemistry, and commercial urea manufacture).'
};

export const CHEMISTRY_UNIT17_NOTES: ChemistryUnit17Section[] = [
  {
    id: 'u17-sec-1',
    title: 'Manufacture of Ammonia by Haber’s Process (Section 17.1.1)',
    lectureNumber: 1,
    learningOutcomes: [
      'State the principle and reversible thermochemical equation for Haber ammonia synthesis.',
      'Apply Le Chatelier’s principle to deduce optimum industrial temperature, pressure, and catalyst conditions.',
      'Detail the 6 interconnected units of the Haber manufacturing flowsheet and explain the unreacted gas recycle loop.'
    ],
    visual: 'haber_flowsheet',
    content: `
### 1. Principle and Chemical Equation

Ammonia is manufactured on a massive industrial scale by the direct catalytic combination of dry atmospheric nitrogen gas and hydrogen gas (obtained by steam methane reforming or water gas) in a $1:3$ stoichiometric volume ratio:

$$\\mathrm{N_2(g) + 3H_2(g) \\rightleftharpoons 2NH_3(g)} \\quad \\Delta H = -92.4\\ \\text{kJ/mol} \\quad (-22.0\\ \\text{kcal})$$

This reaction is:
- **Reversible:** Reactants and products establish dynamic chemical equilibrium.
- **Exothermic:** Forward reaction releases $92.4\\ \\text{kJ}$ of heat energy per mole of $\\mathrm{N_2}$ consumed.
- **Volume Contraction:** 4 volumes of gaseous reactants (1 vol $\\mathrm{N_2}$ + 3 vol $\\mathrm{H_2}$) yield 2 volumes of gaseous ammonia ($\\Delta n_g = 2 - 4 = -2$).

### 2. Le Chatelier’s Optimum Operating Conditions

According to Le Chatelier’s principle, the equilibrium yield and rate of ammonia formation are governed by:

1. **High Pressure (200 – 900 atm / 20 – 90 MPa):**
   - Because the forward reaction occurs with a reduction in gaseous moles ($4\\ \\text{vol} \\rightarrow 2\\ \\text{vol}$), high pressure shifts equilibrium toward the product side, significantly increasing the equilibrium percentage of ammonia.
2. **Optimum Temperature (450 – 500 °C):**
   - Because the forward reaction is exothermic, low temperature thermodynamically favors higher equilibrium yield. However, at low temperatures, the reaction rate is sluggish. Hence, an optimum compromise temperature of $450 - 500\\ ^\\circ\\text{C}$ is maintained to achieve an acceptable reaction rate without overly penalizing equilibrium yield.
3. **Catalyst and Promoter:**
   - **Catalyst:** Finely divided Iron ($\\mathrm{Fe}$).
   - **Promoter:** Alumina ($\\mathrm{Al_2O_3}$), potassium oxide ($\\mathrm{K_2O}$), or molybdenum/silica ($\\mathrm{MoO_3/SiO_2}$) is added to increase the surface porosity and prevent sintering of iron particles.
4. **Purity of Reactant Feed:**
   - Feed gases must be thoroughly scrubbed to remove catalyst poisons: carbon monoxide ($\\mathrm{CO}$), carbon dioxide ($\\mathrm{CO_2}$), and sulphur compounds ($\\mathrm{H_2S}$), which permanently poison the iron catalyst.

### 3. Industrial Flowsheet Units

The commercial Haber-Bosch ammonia synthesis loop operates across six integrated unit operations:

1. **Feed Compression (Compressor):**
   - Compresses the stoichiometric $1:3$ mixture of dry nitrogen and hydrogen gases to high operating pressures of $200 - 900\ \text{atm}$ ($20 - 90\ \text{MPa}$).

2. **Purification and Catalyst Guard Chamber:**
   - Traps residual traces of moisture, compressor oil mists, and catalyst poisons (especially $\mathrm{CO}$ and $\mathrm{CO_2}$, which react with iron catalyst to form iron carbonyls and carbonates).

3. **Catalytic Converter (Reactor):**
   - Heavy-walled forged steel pressure vessel packed with porous promoted iron catalyst ($\\mathrm{Fe/Al_2O_3/K_2O}$) maintained at $450 - 500\ ^\circ\text{C}$.
   - Incoming cold gas mixture passes through annular jackets surrounding the catalyst tubes, pre-heating the feed while moderating reactor temperatures. Single-pass conversion reaches approximately $15 - 20\%$.

4. **Cooling Condenser and Ammonia Refrigeration Coil:**
   - Rapidly cools the effluent gas mixture to $-33.3\ ^\circ\text{C}$.
   - Ammonia gas condenses into a clear liquid due to its relatively high boiling point ($-33.34\ ^\circ\text{C}$), while unreacted nitrogen (b.p. $-195.8\ ^\circ\text{C}$) and hydrogen (b.p. $-252.9\ ^\circ\text{C}$) remain completely in the gas phase.

5. **High-Pressure Ammonia Receiver:**
   - Pressure vessel collecting anhydrous liquid ammonia from the bottom of the condenser for storage and direct transfer to fertilizer or nitric acid units.

6. **Gas Recirculation Pump and Recycle Loop:**
   - Continuously draws the unreacted $80 - 85\%$ gaseous $\mathrm{N_2}$ and $\mathrm{H_2}$ from the upper vapor space of the condenser/separator.
   - Re-compresses and blends the recycled stream with fresh incoming feedstock, achieving a cumulative plant conversion efficiency exceeding $98\%$.
`
  },
  {
    id: 'u17-sec-2',
    title: 'Manufacture of Nitric Acid by Ostwald’s Process (Section 17.1.2)',
    lectureNumber: 2,
    learningOutcomes: [
      'Detail the 3 sequential chemical stages of Ostwald’s nitric acid synthesis.',
      'Explain the role of Platinum-Rhodium gauze catalyst and short contact time.',
      'Describe the absorption tower operation and quartz-packing function.'
    ],
    visual: 'ostwald_flowsheet',
    content: `
### 1. Principle and 3 Sequential Chemical Stages

Nitric acid ($\\mathrm{HNO_3}$) is manufactured industrially by the catalytic oxidation of synthetic ammonia with excess atmospheric air:

#### Stage 1: Catalytic Oxidation of Ammonia to Nitric Oxide (NO)
A dry, dust-free mixture of ammonia and filtered air (ratio $1:9$ by volume) is passed over a Platinum-Rhodium (90% Pt, 10% Rh) wire gauze catalyst heated to $800 - 900\\ ^\\circ\\text{C}$:

$$4\\mathrm{NH_3(g)} + 5\\mathrm{O_2(g)} \\xrightarrow[800-900^\\circ\\text{C}]{\\mathrm{Pt/Rh\\ gauze}} 4\\mathrm{NO(g)} + 6\\mathrm{H_2O(g)} \\quad \\Delta H = -905.6\\ \\text{kJ} \\quad (-216.4\\ \\text{kcal})$$

- *Crucial Engineering Parameter:* Contact time over the catalyst gauze is kept extremely short (approx. $0.001\\ \\text{seconds}$) to prevent nitric oxide from decomposing into nitrogen and oxygen ($2\\mathrm{NO} \\rightarrow \\mathrm{N_2 + O_2}$). Conversion efficiency exceeds $95\\%$.

#### Stage 2: Oxidation of Nitric Oxide to Nitrogen Dioxide ($\mathrm{NO_2}$)
The hot effluent nitric oxide gas passes through heat exchangers and cooling pipes to drop temperature below $50\\ ^\\circ\\text{C}$, entering an oxidation tower where it combines with excess atmospheric oxygen:

$$2\\mathrm{NO(g)} + \\mathrm{O_2(g)} \\rightleftharpoons 2\\mathrm{NO_2(g)} \\quad \\Delta H = -113.8\\ \\text{kJ} \\quad (-27.2\\ \\text{kcal})$$

- Because this reaction is exothermic, cooling below $50\\ ^\\circ\\text{C}$ shifts the equilibrium toward dense reddish-brown nitrogen dioxide gas.

#### Stage 3: Absorption of $\mathrm{NO_2}$ in Water
The nitrogen dioxide gas enters the base of a tall absorption tower packed with acid-proof quartz or flint pebbles, moving counter-current to trickling water:

$$3\\mathrm{NO_2(g)} + \\mathrm{H_2O(l)} \\rightarrow 2\\mathrm{HNO_3(aq)} + \\mathrm{NO(g)} \\uparrow$$

In the presence of excess air, the liberated $\\mathrm{NO}$ gas is continuously re-oxidized:

$$4\\mathrm{NO_2(g)} + 2\\mathrm{H_2O(l)} + \\mathrm{O_2(g)} \\rightarrow 4\\mathrm{HNO_3(aq)}$$

### 2. Concentration of Nitric Acid

- The aqueous nitric acid collected from the base of the absorption tower has a concentration of approximately $50 - 68\\%$.
- **Azeotropic Limit:** Fractional distillation yields a constant boiling azeotrope of $68.4\\%\\ \\mathrm{HNO_3}$ (b.p. $120.5\\ ^\\circ\\text{C}$).
- **Fuming Nitric Acid (98%):** Concentrated to $98\\%$ by vacuum distillation with concentrated sulphuric acid ($\\mathrm{H_2SO_4}$) as a strong dehydrating agent.
`
  },
  {
    id: 'u17-sec-3',
    title: 'Manufacture of Sulphuric Acid by Contact Process (Section 17.1.3)',
    lectureNumber: 3,
    learningOutcomes: [
      'Master the 5 operational stages of the Contact Process for sulphuric acid.',
      'Explain the purpose of each unit in the gas purification train (dust, scrubber, dryer, arsenic purifier, testing box).',
      'Detail the catalytic oxidation of SO2 over V2O5 and explain why direct hydration of SO3 in water is avoided.'
    ],
    visual: 'contact_flowsheet',
    content: `
### 1. Principle and Chemical Reactions

Sulphuric acid ($\\mathrm{H_2SO_4}$), known as the "King of Chemicals," is manufactured by the **Contact Process**:

#### Step 1: Production of Sulphur Dioxide ($\mathrm{SO_2}$)
Burning molten sulphur or roasting iron pyrites ($\\mathrm{FeS_2}$) in excess dry air:

$$\\mathrm{S(s) + O_2(g) \\rightarrow SO_2(g)} \\quad \\text{or} \\quad 4\\mathrm{FeS_2(s)} + 11\\mathrm{O_2(g)} \\rightarrow 2\\mathrm{Fe_2O_3(s)} + 8\\mathrm{SO_2(g)}$$

#### Step 2: Purification of Sulphur Dioxide (The Purification Train)
Crude $\\mathrm{SO_2}$ gas contains dust particles, arsenic oxide ($\\mathrm{As_2O_3}$), and acid mist that poison the vanadium pentoxide catalyst. It must pass through:
1. **Dust Precipitator:** High-voltage electrostatic precipitator or steam sprays settle dust.
2. **Washing / Scrubbing Tower:** Water spray dissolves soluble impurities and cools the gas.
3. **Drying Tower:** Sprayed counter-currently with concentrated $\\mathrm{H_2SO_4}$ to remove all water vapor.
4. **Arsenic Purifier:** Freshly precipitated ferric hydroxide [$\\mathrm{Fe(OH)_3}$] gelatinous mass absorbs toxic $\\mathrm{As_2O_3}$ vapors.
5. **Testing Box:** A strong beam of light illuminates the gas. If no Tyndall scattering is observed, the gas is confirmed dust-free.

#### Step 3: Catalytic Oxidation of $\mathrm{SO_2}$ to $\mathrm{SO_3}$ in Contact Chamber
Clean $\\mathrm{SO_2}$ and $\\mathrm{O_2}$ enter the contact chamber containing vanadium pentoxide ($\\mathrm{V_2O_5}$) deposited on porous silica at $450\\ ^\\circ\\text{C}$ and $1.5 - 2\\ \\text{atm}$:

$$2\\mathrm{SO_2(g)} + \\mathrm{O_2(g)} \\xrightleftharpoons[450^\\circ\\text{C},\\ 1.5-2\\text{ atm}]{\\mathrm{V_2O_5}} 2\\mathrm{SO_3(g)} \\quad \\Delta H = -196.6\\ \\text{kJ} \\quad (-46.98\\ \\text{kcal})$$

- *Why $\\mathrm{V_2O_5}$ is preferred over Platinum:* Platinum is more expensive, easily poisoned by arsenic traces, and degrades faster. $\\mathrm{V_2O_5}$ is economical and highly poison-resistant.

#### Step 4: Absorption of $\mathrm{SO_3}$ in 98% Concentrated $\mathrm{H_2SO_4}$ (Oleum Formation)
Gaseous $\\mathrm{SO_3}$ is absorbed in $98\\%\\ \\mathrm{H_2SO_4}$ in an absorption tower to form **Oleum** (Pyrosulphuric acid):

$$\\mathrm{SO_3(g) + H_2SO_4(l) \\rightarrow H_2S_2O_7(l)} \\quad (\\text{Oleum})$$

> **Critical Scientific Question: Why is $\\mathrm{SO_3}$ NOT dissolved directly in water?**
> If $\\mathrm{SO_3}$ is dissolved directly in water, the reaction is violently exothermic. The intense heat of reaction instantly vaporizes water into steam, producing a dense fog of micro-fine sulphuric acid droplets that cannot be condensed or absorbed by ordinary condensers, resulting in acid loss and severe air pollution.

#### Step 5: Dilution of Oleum
Oleum is diluted with calculated quantities of water to produce pure sulphuric acid of desired commercial concentration ($98\\%$):

$$\\mathrm{H_2S_2O_7(l) + H_2O(l) \\rightarrow 2H_2SO_4(l)}$$
`
  },
  {
    id: 'u17-sec-4',
    title: 'Manufacture of Sodium Hydroxide by Diaphragm Cell (Section 17.1.4)',
    lectureNumber: 4,
    learningOutcomes: [
      'Detail the electrochemical cell construction of the Chlor-Alkali Diaphragm Cell.',
      'Write balanced half-cell anode, cathode, and overall redox equations.',
      'Explain the vital role of the porous diaphragm and evaluate cell advantages/disadvantages.'
    ],
    visual: 'diaphragm_cell',
    content: `
### 1. Principle of Brine Electrolysis

Caustic soda ($\\mathrm{NaOH}$), chlorine gas ($\\mathrm{Cl_2}$), and hydrogen gas ($\\mathrm{H_2}$) are co-produced industrially by the electrolysis of saturated aqueous sodium chloride (brine, $\\sim 26\\%\\ \\mathrm{NaCl}$ by weight).

In aqueous solution, sodium chloride and water ionize:
$$\\mathrm{NaCl(aq) \\rightarrow Na^+(aq) + Cl^-(aq)}$$
$$\\mathrm{H_2O(l) \\rightleftharpoons H^+(aq) + OH^-(aq)}$$

### 2. Cell Construction and Electrode Reactions

The modern diaphragm cell (e.g., Nelson or modern polymer diaphragm cell) consists of:
- **Anode (+):** Titanium metal coated with an electrocatalytic layer of ruthenium and titanium oxides ($\\mathrm{RuO_2/TiO_2}$), known as Dimensionally Stable Anodes (DSA).
- **Cathode (-):** Perforated steel mesh U-tube.
- **Porous Diaphragm:** Porous asbestos or synthetic fluoro-polymer diaphragm vacuum-deposited onto the inner surface of the perforated steel cathode.

#### Electrode Reactions:
- **At the Anode (+ Oxidation):**
  Chloride ions are selectively discharged over hydroxide ions due to overpotential:
  $$2\\mathrm{Cl^-(aq)} \\rightarrow \\mathrm{Cl_2(g)} \\uparrow + 2e^-$$
  *(Chlorine gas escapes from the top of the anode compartment).*

- **At the Cathode (- Reduction):**
  Hydrogen ions (from water) have a higher reduction potential than sodium ions ($\\mathrm{Na^+}$) and are preferentially reduced:
  $$2\\mathrm{H_2O(l)} + 2e^- \\rightarrow \\mathrm{H_2(g)} \\uparrow + 2\\mathrm{OH^-(aq)}$$
  *(Hydrogen gas is vented from the cathode chamber).*

- **In the Cathode Solution:**
  The residual $\\mathrm{Na^+}$ ions migrate through the porous diaphragm toward the cathode to pair with newly generated $\\mathrm{OH^-}$ ions:
  $$\\mathrm{Na^+(aq) + OH^-(aq) \\rightarrow NaOH(aq)}$$

- **Overall Cell Reaction:**
  $$2\\mathrm{NaCl(aq)} + 2\\mathrm{H_2O(l)} \\xrightarrow{\\text{electrolysis}} 2\\mathrm{NaOH(aq)} + \\mathrm{Cl_2(g)} \\uparrow + \\mathrm{H_2(g)} \\uparrow$$

### 3. Vital Function of the Porous Diaphragm

The porous diaphragm serves two critical safety and chemical roles:
1. **Prevents Explosive Gas Mixing:** It keeps $\\mathrm{Cl_2}$ gas produced at the anode completely isolated from $\\mathrm{H_2}$ gas produced at the cathode, eliminating violent photochemical explosions.
2. **Prevents Undesired Side Reactions:** It creates a hydraulic head that allows brine to flow unidirectionally from anode to cathode, preventing newly formed $\\mathrm{OH^-}$ ions from diffusing back to the anode where they would react with chlorine to form hypochlorite ($\\mathrm{ClO^-}$) and chlorate ($\\mathrm{ClO_3^-}$):
   $$\\mathrm{Cl_2 + 2OH^- \\rightarrow Cl^- + ClO^- + H_2O}$$

### 4. Advantages and Disadvantages

- **Advantages:** Lower electrical energy consumption than mercury cells; completely avoids toxic neurotoxic mercury discharge.
- **Disadvantages:** The discharged cell liquor contains only $10 - 12\\%\\ \\mathrm{NaOH}$ contaminated with $14 - 16\\%\\ \\mathrm{NaCl}$, requiring extensive multi-effect vacuum evaporation to crystallize out salt and concentrate $\\mathrm{NaOH}$ to $50\\%$.
`
  },
  {
    id: 'u17-sec-5',
    title: 'Manufacture of Sodium Carbonate by Solvay Process (Section 17.1.5)',
    lectureNumber: 5,
    learningOutcomes: [
      'Detail the raw materials and 5 sequential chemical steps of the Solvay Ammonia-Soda process.',
      'Identify equipment components: Carbonation Tower, Lime Kiln, Slaker, and Ammonia Recovery Tower.',
      'Explain why potassium carbonate cannot be manufactured by the Solvay process.'
    ],
    visual: 'solvay_flowsheet',
    content: `
### 1. Raw Materials

The Solvay (Ammonia-Soda) process manufactures anhydrous sodium carbonate (Soda Ash, $\\mathrm{Na_2CO_3}$) and washing soda ($\\mathrm{Na_2CO_3 \\cdot 10H_2O}$) using three inexpensive and abundant raw materials:
1. **Brine ($\\mathrm{NaCl}$):** Saturated aqueous salt solution.
2. **Limestone ($\\mathrm{CaCO_3}$):** Source of $\\mathrm{CO_2}$ and calcium oxide ($\\mathrm{CaO}$).
3. **Ammonia ($\\mathrm{NH_3}$):** Recycled internally with minimal continuous makeup.

### 2. Five Sequential Chemical Steps

#### Step 1: Ammoniation of Brine
Purified saturated brine ($28\\%\\ \\mathrm{NaCl}$) trickles down an **Ammonia Absorber Tower**, absorbing gaseous ammonia in a slightly exothermic process.

#### Step 2: Carbonation in Solvay Carbonation Tower
Ammoniated brine enters the top of a tall carbonation tower fitted with baffle plates, flowing counter-currently to ascending $\\mathrm{CO_2}$ gas under $2 - 3\\ \\text{atm}$ at $30 - 35\\ ^\\circ\\text{C}$:
$$\\mathrm{NH_3 + CO_2 + H_2O \\rightarrow NH_4HCO_3}$$
$$\\mathrm{NaCl + NH_4HCO_3 \\rightleftharpoons NaHCO_3(s)} \\downarrow + \\mathrm{NH_4Cl(aq)}$$

Due to the common-ion effect of high $\\mathrm{Na^+}$ concentration and moderate solubility at $30\\ ^\\circ\\text{C}$, **sodium bicarbonate ($\\mathrm{NaHCO_3}$) precipitates out** as white crystalline solid, while ammonium chloride ($\\mathrm{NH_4Cl}$) remains in solution.

#### Step 3: Filtration
The thick slurry from the carbonation tower discharges onto a rotary vacuum filter to separate solid $\\mathrm{NaHCO_3}$ cake from the $\\mathrm{NH_4Cl}$ filtrate.

#### Step 4: Calcination
The filtered $\\mathrm{NaHCO_3}$ is heated to $180 - 200\\ ^\\circ\\text{C}$ in a calciner:
$$2\\mathrm{NaHCO_3(s)} \\xrightarrow{180-200^\\circ\\text{C}} \\mathrm{Na_2CO_3(s)} + \\mathrm{CO_2(g)} \\uparrow + \\mathrm{H_2O(g)} \\uparrow$$
The liberated hot $\\mathrm{CO_2}$ gas is cooled and recycled back to the carbonation tower.

#### Step 5: Lime Kiln, Slaker, and Ammonia Recovery Tower
1. **Lime Kiln:** Limestone is calcined at $900 - 1000\\ ^\\circ\\text{C}$:
   $$\\mathrm{CaCO_3(s) \\xrightarrow{\\Delta} CaO(s) + CO_2(g)} \\uparrow$$
   (The released $\\mathrm{CO_2}$ provides the primary carbonation gas).
2. **Slaker:** Calcium oxide is slaked with water to produce milk of lime:
   $$\\mathrm{CaO(s) + H_2O(l) \\rightarrow Ca(OH)_2(aq)}$$
3. **Ammonia Recovery Tower:** The $\\mathrm{NH_4Cl}$ filtrate from Step 3 is treated with hot milk of lime and blown with steam:
   $$2\\mathrm{NH_4Cl(aq)} + \\mathrm{Ca(OH)_2(aq)} \\xrightarrow{\\text{steam}} \\mathrm{CaCl_2(aq)} + 2\\mathrm{NH_3(g)} \\uparrow + 2\\mathrm{H_2O(l)}$$
   The regenerated $\\mathrm{NH_3}$ is returned to the ammonia absorber tower. The only net waste byproduct of the entire Solvay process is calcium chloride ($\\mathrm{CaCl_2}$).

### 3. Critical Technical Inquiry: Preparation of Potassium Carbonate ($\\mathrm{K_2CO_3}$)

**Question: Can potassium carbonate ($\\mathrm{K_2CO_3}$) be manufactured by the Solvay process? Explain with scientific reasons and chemical reactions.**

**Answer:**
**No**, potassium carbonate ($\\mathrm{K_2CO_3}$) **cannot** be manufactured by the Solvay (ammonia-soda) process.

**Scientific Reason:**
1. **High Aqueous Solubility of Potassium Bicarbonate:** In the Solvay process for sodium carbonate, sodium bicarbonate ($\\mathrm{NaHCO_3}$) is only moderately soluble and precipitates out of solution in the presence of excess $\\mathrm{Na^+}$ and $\\mathrm{NH_4^+}$ ions (common-ion effect):
   $$\\mathrm{NaCl + NH_4HCO_3 \\rightleftharpoons NaHCO_3(s) \\downarrow + NH_4Cl(aq)}$$
2. **Failure of Precipitation with $\\mathrm{KCl}$:** If potassium chloride ($\\mathrm{KCl}$) is substituted for sodium chloride:
   $$\\mathrm{KCl + NH_4HCO_3 \\rightleftharpoons KHCO_3(aq) + NH_4Cl(aq)}$$
   Unlike $\\mathrm{NaHCO_3}$, **potassium bicarbonate ($\\mathrm{KHCO_3}$) is extremely soluble in water** (solubility of $\\mathrm{KHCO_3} \\approx 22.4\\ \\text{g}/100\\ \\text{g}\\ \\mathrm{H_2O}$ at $0\\ ^\\circ\\text{C}$ compared to only $\\approx 6.9\\ \\text{g}$ for $\\mathrm{NaHCO_3}$).
3. **Impossibility of Separation by Filtration:** Because $\\mathrm{KHCO_3}$ remains completely dissolved alongside ammonium chloride ($\\mathrm{NH_4Cl}$), it cannot be filtered out as a solid precipitate from the carbonated brine liquor.
4. **Thermal Calcination Impasse:** Because solid $\\mathrm{KHCO_3}$ cannot be isolated, it cannot be calcined into anhydrous potassium carbonate ($\\mathrm{K_2CO_3}$).

**Alternative Industrial Method:**
Potassium carbonate is instead manufactured industrially by:
1. Electrolysis of aqueous potassium chloride to produce potassium hydroxide:
   $$2\\mathrm{KCl + 2H_2O \\xrightarrow{\\text{electrolysis}} 2KOH + Cl_2 \\uparrow + H_2 \\uparrow}$$
2. Carbonation of aqueous $\\mathrm{KOH}$ with carbon dioxide:
   $$2\\mathrm{KOH + CO_2 \\rightarrow K_2CO_3 + H_2O}$$
`
  },
  {
    id: 'u17-sec-6',
    title: 'Chemical Fertilizers: Classification, Nutrients, and Soil Impact (Section 17.2)',
    lectureNumber: 6,
    learningOutcomes: [
      'Classify plant nutrients into primary, secondary, and micronutrients.',
      'Differentiate nitrogenous, phosphatic, and potassic chemical fertilizers.',
      'Explain the chemical nature of SSP, DSP, TSP, and evaluate environmental hazards of fertilizers.'
    ],
    visual: 'fertilizer_classification',
    content: `
### 1. Classification of Plant Nutrients

Plants require 17 essential chemical elements for normal growth and reproduction:

| Nutrient Category | Essential Elements | Key Physiological Functions |
| :--- | :--- | :--- |
| **Primary Macronutrients** | **Nitrogen (N), Phosphorus (P), Potassium (K)** | Constitute building blocks of amino acids, proteins, ATP energy molecules, and osmotic regulation. |
| **Secondary Macronutrients** | **Calcium (Ca), Magnesium (Mg), Sulphur (S)** | Cell wall pectate synthesis, central atom of chlorophyll ($\\mathrm{Mg^{2+}}$), disulfide bridges in proteins. |
| **Micronutrients (Trace Elements)** | **Iron (Fe), Zinc (Zn), Manganese (Mn), Copper (Cu), Boron (B), Molybdenum (Mo), Chlorine (Cl), Nickel (Ni)** | Enzyme cofactors, electron transport chains, and hormone synthesis. |

### 2. Major Classes of Chemical Fertilizers

#### A. Nitrogenous Fertilizers
1. **Nitrate Fertilizers:** Sodium nitrate (Chile saltpeter, $\\mathrm{NaNO_3}$), Calcium nitrate [$\\mathrm{Ca(NO_3)_2}$]. Rapidly absorbed by plants.
2. **Ammoniacal Fertilizers:** Ammonium sulphate [$(\\mathrm{NH_4})_2\\mathrm{SO_4}$, $21\\%\\ \\text{N}$], Ammonium chloride ($\\mathrm{NH_4Cl}$, $26\\%\\ \\text{N}$).
3. **Nitrate-Ammoniacal Fertilizers:** Ammonium nitrate ($\\mathrm{NH_4NO_3}$, $35\\%\\ \\text{N}$), Calcium Ammonium Nitrate (CAN, "Kisan Khad", $25\\%\\ \\text{N}$).
4. **Amide Fertilizers:** Urea [$\\mathrm{NH_2CONH_2}$, $46.67\\%\\ \\text{N}$]. Highest nitrogen concentration among solid fertilizers.

#### B. Phosphatic Fertilizers
1. **Single Superphosphate (SSP):**
   $$\\mathrm{Ca_3(PO_4)_2 + 2H_2SO_4 + 4H_2O \\rightarrow \\underbrace{Ca(H_2PO_4)_2 \\cdot H_2O + 2CaSO_4 \\cdot 2H_2O}_{\\text{Single Superphosphate (16-18\\% } P_2O_5)}}$$
2. **Triple Superphosphate (TSP):** Rock phosphate treated with phosphoric acid:
   $$\\mathrm{Ca_3(PO_4)_2 + 4H_3PO_4 + 3H_2O \\rightarrow 3Ca(H_2PO_4)_2 \\cdot H_2O} \\quad (46-48\\%\\ P_2O_5)$$
   Contains no calcium sulphate diluent, offering three times the phosphate strength of SSP.

#### C. Potassic Fertilizers
1. **Muriate of Potash (MOP):** Potassium chloride ($\\mathrm{KCl}$, $60\\%\\ \\mathrm{K_2O}$).
2. **Sulphate of Potash (SOP):** Potassium sulphate ($\\mathrm{K_2SO_4}$, $50\\%\\ \\mathrm{K_2O}$).

### 3. Qualities of a Good Chemical Fertilizer

1. **High Nutrient Content:** Supplies maximum percentage of assimilable $\\mathrm{N, P,}$ or $\\mathrm{K}$.
2. **Moderate Water Solubility:** Soluble enough for root uptake, but not so soluble that it leaches away with first rainfall.
3. **Non-Toxic and Non-Corrosive:** Does not alter soil pH catastrophically or scorch crop foliage.
4. **Stable and Non-Hygroscopic:** Resists atmospheric moisture absorption to prevent caking during storage.

### 4. Environmental Hazards of Fertilizer Overuse

- **Eutrophication:** Nitrogen and phosphorus runoff induces explosive algal blooms in rivers and lakes, exhausting dissolved oxygen and suffocating fish.
- **Soil Acidity:** Continuous application of ammonium sulphate or urea acidifies soil due to microbiological nitrification ($NH_4^+ + 2O_2 \\rightarrow NO_3^- + 2H^+ + H_2O$).
- **Groundwater Nitrate Toxicity:** Leached nitrates contaminate drinking wells, causing **Methemoglobinemia ("Blue Baby Syndrome")** in infants.
`
  },
  {
    id: 'u17-sec-7',
    title: 'Manufacture of Urea (Carbamide) (Section 17.3)',
    lectureNumber: 7,
    learningOutcomes: [
      'Detail the 2-step thermochemical reaction for urea manufacture.',
      'Explain plant operations: high-pressure autoclave, stripper, vacuum evaporator, and prilling tower.',
      'Analyze the chemical mechanism of biuret formation and state its maximum agricultural limit.'
    ],
    visual: 'urea_plant',
    content: `
### 1. Raw Materials and Nitrogen Percentage

Urea (Carbamide, $\\mathrm{NH_2CONH_2}$) contains the highest nitrogen content ($46.67\\%$) of any solid nitrogenous fertilizer:

$$\\text{Molar Mass of } \\mathrm{NH_2CONH_2} = 14.01 \\times 2 + 1.01 \\times 4 + 12.01 + 16.00 = 60.06\\ \\text{g/mol}$$
$$\\%\\ \\text{Nitrogen} = \\frac{28.02}{60.06} \\times 100\\% = 46.67\\%$$

**Raw Materials:**
1. Liquid anhydrous ammonia ($\\mathrm{NH_3}$) from Haber plant.
2. Carbon dioxide gas ($\\mathrm{CO_2}$) recovered from natural gas reforming or ammonia synthesis.

### 2. Two-Step Chemical Synthesis

#### Step 1: Ammonium Carbamate Formation (Fast & Exothermic)
Liquid $\\mathrm{NH_3}$ and $\\mathrm{CO_2}$ are injected under high pressure ($150 - 200\\ \\text{atm}$) and temperature ($180 - 200\\ ^\\circ\\text{C}$) into an autoclave reactor:

$$2\\mathrm{NH_3(l)} + \\mathrm{CO_2(g)} \\rightleftharpoons \\mathrm{NH_2COONH_4(l)} \\quad \\Delta H = -156.5\\ \\text{kJ} \\quad (-37.4\\ \\text{kcal})$$

#### Step 2: Dehydration of Carbamate to Urea (Slow & Endothermic)
The liquid carbamate decomposes endothermically into urea and water:

$$\\mathrm{NH_2COONH_4(l)} \\rightleftharpoons \\mathrm{NH_2CONH_2(l)} + \\mathrm{H_2O(l)} \\quad \\Delta H = +26.4\\ \\text{kJ} \\quad (+6.3\\ \\text{kcal})$$

Overall conversion is approximately $60 - 70\\%$ per pass. The reaction mixture is depressurized and stripped to vaporize unreacted $\\mathrm{NH_3}$ and $\\mathrm{CO_2}$ for total recycling.

### 3. Concentration and Prilling Operations (5-Step Sequential Process)

The dilute urea aqueous solution ($\\sim 70-75\\%$) emerging from the decomposition and stripping stage is converted into dry, free-flowing spherical beads through five sequential steps:

1. **Step 1: Vacuum Evaporation and Concentration:**
   - The aqueous urea solution is routed through a series of vacuum evaporators at $130-135\ ^\circ\text{C}$ under reduced pressure.
   - Water vapor is drawn off under vacuum, concentrating the urea stream from $75\%$ to a molten liquid urea melt of **$99.7\%$ concentration**.
   - Operating under vacuum keeps the boiling point low and exposure time minimal, strictly avoiding biuret formation.

2. **Step 2: Molten Urea Transport and Header Handling:**
   - The molten urea melt ($99.7\%$ at $138-140\ ^\circ\text{C}$) is pumped through steam-jacketed insulated pipes to the top of the prilling tower.
   - Steam-traced lines ensure temperature stability above urea's melting point ($132.7\ ^\circ\text{C}$) to prevent premature line solidification.

3. **Step 3: Prilling Tower Feeding and Spray Distribution:**
   - At the summit of the tall prilling tower ($50-80\ \text{meters}$ high), the molten urea enters rotating acoustic showerheads (prilling buckets) or high-pressure spray atomizers.
   - The rotating nozzles disperse the liquid melt uniformly into millions of microscopic liquid droplets across the tower cross-section.

4. **Step 4: Droplet Freefall, Counter-Current Cooling, and Solidification:**
   - As the molten droplets freefall down the height of the tower, large suction blowers force a continuous draft of cool, dry ambient air upward counter-currently from the base.
   - The upward air stream removes latent heat of fusion from the falling droplets.
   - The liquid droplets freeze and crystallize into hard, uniform spherical beads (**prills**) of $1-2\ \text{mm}$ diameter before reaching the tower floor.

5. **Step 5: Bottom Prill Collection, Screening, and Packaging:**
   - Solidified urea prills collect on the conical bottom scraper or hopper conveyor.
   - Prills pass through rotary screening drums to separate fines and oversized agglomerates (which are remelted), and are lightly coated with anti-caking conditioners before automated bagging into airtight $50\ \text{kg}$ bags.

### 4. The Biuret Hazard

When molten urea is overheated above $130\\ ^\\circ\\text{C}$ during evaporation or prolonged storage, two urea molecules condense with the elimination of ammonia to form **Biuret**:

$$2\\mathrm{NH_2CONH_2} \\xrightarrow{>130^\\circ\\text{C}} \\mathrm{NH_2-CO-NH-CO-NH_2} \\ (\\text{Biuret}) + \\mathrm{NH_3} \\uparrow$$

- **Agricultural Hazard:** Biuret is a potent plant phytotoxin. It inhibits seed germination, stunts root development, and bleaches citrus foliage.
- **Strict Quality Control:** International fertilizer standards mandate that agricultural-grade urea must contain **less than 1.0% biuret** ($<1.0\\%$) (and $<0.25\\%$ for foliar sprays).
`
  }
];

export const CHEMISTRY_UNIT17_WORKED: ChemistryUnit17WorkedExample[] = [
  {
    id: 'u17-work-1',
    title: 'Worked Example 1: Haber Process Stoichiometry & Gas Volume Conversions',
    problem:
      'In a commercial Haber ammonia plant, 1,000 m³ of pure nitrogen gas at STP is reacted with stoichiometric hydrogen gas. Assuming a 15% conversion efficiency per pass through the catalytic converter, calculate: (a) The volume of hydrogen gas required at STP. (b) The volume of gaseous ammonia formed in one single pass. (c) The mass of liquid ammonia produced per pass in kilograms.',
    steps: [
      '**Step 1: Write the balanced stoichiometric chemical equation:**',
      '$$\\mathrm{N_2(g) + 3H_2(g) \\rightarrow 2NH_3(g)}$$',
      'Volume ratio of gases at STP = $1\\ \\text{vol}\\ \\mathrm{N_2} : 3\\ \\text{vol}\\ \\mathrm{H_2} : 2\\ \\text{vol}\\ \\mathrm{NH_3}$.',
      '**Step 2: Calculate hydrogen volume required:**',
      '$$\\text{Volume of } \\mathrm{H_2} = 3 \\times 1{,}000\\ \\text{m}^3 = 3{,}000\\ \\text{m}^3\\ \\text{at STP}$$',
      '**Step 3: Calculate theoretical and actual ammonia volume at 15% single-pass conversion:**',
      '$$\\text{Theoretical } \\mathrm{NH_3} = 2 \\times 1{,}000\\ \\text{m}^3 = 2{,}000\\ \\text{m}^3$$',
      '$$\\text{Actual single-pass volume of } \\mathrm{NH_3} = 2{,}000\\ \\text{m}^3 \\times 0.15 = 300\\ \\text{m}^3\\ \\text{at STP}$$',
      '**Step 4: Convert volume to moles and mass of ammonia:**',
      'At STP, $1\\ \\text{mole} = 22.4\\ \\text{L} = 0.0224\\ \\text{m}^3$.',
      '$$\\text{Moles of } \\mathrm{NH_3} = \\frac{300\\ \\text{m}^3}{0.0224\\ \\text{m}^3/\\text{mol}} = 13{,}392.86\\ \\text{mol}$$',
      '$$\\text{Mass of } \\mathrm{NH_3} = 13{,}392.86\\ \\text{mol} \\times 17.03\\ \\text{g/mol} = 228{,}080\\ \\text{g} = 228.08\\ \\text{kg}$$'
    ],
    result:
      'Volume of hydrogen required is 3,000 m³; Ammonia gas formed in one pass is 300 m³; Mass of liquid ammonia produced per pass is 228.08 kg.',
    explanation:
      'Because unreacted gases are recycled continuously, the overall plant recovery reaches $>98\\%$, even though single-pass conversion is only 15%.'
  },
  {
    id: 'u17-work-2',
    title: 'Worked Example 2: Ostwald Process Stoichiometric Acid Yield Calculation',
    problem:
      'Calculate the theoretical mass of anhydrous nitric acid that can be manufactured from 340 kg of pure ammonia gas via Ostwald’s process. If the overall industrial plant conversion efficiency across all three stages is 92%, calculate the mass of commercial 68% concentrated nitric acid produced.',
    steps: [
      '**Step 1: Determine the overall stoichiometric relationship:**',
      'Overall combined reaction: $\\mathrm{NH_3 + 2O_2 \\rightarrow HNO_3 + H_2O}$.',
      '$1\\ \\text{mole of } \\mathrm{NH_3}\\ (17.03\\ \\text{g}) \\rightarrow 1\\ \\text{mole of } \\mathrm{HNO_3}\\ (63.01\\ \\text{g})$.',
      '**Step 2: Calculate moles of starting ammonia:**',
      '$$\\text{Moles of } \\mathrm{NH_3} = \\frac{340{,}000\\ \\text{g}}{17.03\\ \\text{g/mol}} = 19{,}964.77\\ \\text{mol}$$',
      '**Step 3: Calculate theoretical mass of pure 100% nitric acid:**',
      '$$\\text{Theoretical Mass} = 19{,}964.77\\ \\text{mol} \\times 63.01\\ \\text{g/mol} = 1{,}257{,}980\\ \\text{g} = 1{,}257.98\\ \\text{kg}$$',
      '**Step 4: Factor in 92% plant efficiency:**',
      '$$\\text{Actual Mass of pure } \\mathrm{HNO_3} = 1{,}257.98\\ \\text{kg} \\times 0.92 = 1{,}157.34\\ \\text{kg}$$',
      '**Step 5: Calculate mass of commercial 68% nitric acid solution:**',
      '$$\\text{Commercial 68% Acid Mass} = \\frac{1{,}157.34\\ \\text{kg}}{0.68} = 1{,}701.97\\ \\text{kg}$$'
    ],
    result:
      'Theoretical pure nitric acid is 1,257.98 kg; At 92% efficiency, the plant produces 1,701.97 kg of commercial 68% concentrated nitric acid.',
    explanation:
      '1 ton of ammonia generates approximately 5 tons of commercial 68% nitric acid under industrial operating conditions.'
  },
  {
    id: 'u17-work-3',
    title: 'Worked Example 3: Contact Process Sulphur Consumption & Oleum Dilution',
    problem:
      'A Contact Process sulphuric acid plant burns 3.2 metric tons of pure elemental sulphur per day. If the conversion of SO2 to SO3 is 98% and absorption into oleum is 100%, calculate: (a) The mass of SO3 produced per day in metric tons. (b) The mass of 98% commercial sulphuric acid obtained after diluting the produced oleum with water.',
    steps: [
      '**Step 1: Calculate moles of sulphur burned:**',
      '$$\\text{Moles of } \\mathrm{S} = \\frac{3{,}200{,}000\\ \\text{g}}{32.06\\ \\text{g/mol}} = 99{,}812.85\\ \\text{mol}$$',
      '**Step 2: Calculate moles of SO3 formed at 98% catalytic conversion:**',
      '$$\\mathrm{S \\rightarrow SO_2 \\xrightarrow{98\\%} SO_3}$$',
      '$$\\text{Moles of } \\mathrm{SO_3} = 99{,}812.85\\ \\text{mol} \\times 0.98 = 97{,}816.59\\ \\text{mol}$$',
      '$$\\text{Mass of } \\mathrm{SO_3} = 97{,}816.59\\ \\text{mol} \\times 80.06\\ \\text{g/mol} = 7{,}831{,}200\\ \\text{g} = 7.831\\ \\text{metric tons}$$',
      '**Step 3: Calculate theoretical pure H2SO4 formed upon hydration:**',
      '$$\\mathrm{SO_3 + H_2O \\rightarrow H_2SO_4}$$',
      '$$\\text{Moles of } \\mathrm{H_2SO_4} = 97{,}816.59\\ \\text{mol}$$',
      '$$\\text{Mass of 100% } \\mathrm{H_2SO_4} = 97{,}816.59\\ \\text{mol} \\times 98.08\\ \\text{g/mol} = 9{,}593{,}850\\ \\text{g} = 9.594\\ \\text{metric tons}$$',
      '**Step 4: Calculate mass of commercial 98% sulphuric acid:**',
      '$$\\text{Mass of 98% Commercial Acid} = \\frac{9.594\\ \\text{tons}}{0.98} = 9.79\\ \\text{metric tons}$$'
    ],
    result:
      'Daily SO3 production is 7.831 metric tons; Commercial 98% sulphuric acid yield is 9.79 metric tons per day.',
    explanation:
      'Burning 1 ton of sulphur yields approximately 3 tons of commercial concentrated 98% sulphuric acid.'
  },
  {
    id: 'u17-work-4',
    title: 'Worked Example 4: Chlor-Alkali Diaphragm Cell Electrochemical Production',
    problem:
      'A commercial diaphragm cell battery operates at a steady continuous electric current of 50,000 Amperes for 24 hours. Given Faraday’s constant F = 96,500 C/mol, calculate: (a) The mass of sodium hydroxide (NaOH) produced in metric tons. (b) The volume of dry chlorine gas (Cl2) evolved at STP in cubic meters.',
    steps: [
      '**Step 1: Calculate total electric charge passed (Q):**',
      '$$\\text{Time } t = 24 \\times 3{,}600 = 86{,}400\\ \\text{seconds}$$',
      '$$Q = I \\times t = 50{,}000\\ \\text{A} \\times 86{,}400\\ \\text{s} = 4{,}320{,}000{,}000\\ \\text{Coulombs} = 4.32 \\times 10^9\\ \\text{C}$$',
      '**Step 2: Calculate Faradays of electricity (moles of electrons):**',
      '$$n_e = \\frac{Q}{F} = \\frac{4.32 \\times 10^9}{96{,}500} = 44{,}766.84\\ \\text{Faradays (mol } e^-)$$',
      '**Step 3: Calculate mass of NaOH formed:**',
      'Cathode reaction produces $1\\ \\text{mol } \\mathrm{OH^-}$ per mole of $e^-$ ($z = 1$):',
      '$$\\text{Moles of } \\mathrm{NaOH} = 44{,}766.84\\ \\text{mol}$$',
      '$$\\text{Mass of } \\mathrm{NaOH} = 44{,}766.84\\ \\text{mol} \\times 40.00\\ \\text{g/mol} = 1{,}790{,}674\\ \\text{g} = 1.791\\ \\text{metric tons}$$',
      '**Step 4: Calculate volume of chlorine gas at STP:**',
      'Anode reaction: $2\\mathrm{Cl^-} \\rightarrow \\mathrm{Cl_2} + 2e^-$ ($2\\ \\text{mol } e^-$ produces $1\\ \\text{mol } \\mathrm{Cl_2}$):',
      '$$\\text{Moles of } \\mathrm{Cl_2} = \\frac{44{,}766.84}{2} = 22{,}383.42\\ \\text{mol}$$',
      '$$\\text{Volume of } \\mathrm{Cl_2 at STP} = 22{,}383.42\\ \\text{mol} \\times 0.0224\\ \\text{m}^3/\\text{mol} = 501.39\\ \\text{m}^3$$'
    ],
    result:
      'Mass of NaOH produced is 1.791 metric tons; Volume of chlorine gas evolved is 501.39 m³ at STP.',
    explanation:
      'Electrolysis links electrical energy directly to mass yields via Faraday’s first and second laws.'
  },
  {
    id: 'u17-work-5',
    title: 'Worked Example 5: Solvay Process Mass Balance and Ammonia Recovery',
    problem:
      'A Solvay plant produces 10 metric tons of pure anhydrous sodium carbonate (Na2CO3) per day. (a) Calculate the theoretical mass of pure sodium chloride (NaCl) and pure calcium carbonate (CaCO3) consumed. (b) If 3.2 metric tons of ammonium chloride (NH4Cl) in the filtrate are treated with milk of lime in the recovery tower, calculate the volume of ammonia gas regenerated at STP.',
    steps: [
      '**Step 1: Write overall stoichiometry for Solvay process:**',
      '$$2\\mathrm{NaCl} + \\mathrm{CaCO_3} \\rightarrow \\mathrm{Na_2CO_3} + \\mathrm{CaCl_2}$$',
      '$1\\ \\text{mol } \\mathrm{Na_2CO_3}\\ (105.99\\ \\text{g})$ requires $2\\ \\text{mol } \\mathrm{NaCl}\\ (2 \\times 58.44 = 116.88\\ \\text{g})$ and $1\\ \\text{mol } \\mathrm{CaCO_3}\\ (100.09\\ \\text{g})$.',
      '**Step 2: Calculate theoretical raw materials for 10 metric tons of Na2CO3:**',
      '$$\\text{Moles of } \\mathrm{Na_2CO_3} = \\frac{10{,}000{,}000\\ \\text{g}}{105.99\\ \\text{g/mol}} = 94{,}348.52\\ \\text{mol}$$',
      '$$\\text{Mass of } \\mathrm{NaCl} = 94{,}348.52 \\times 116.88\\ \\text{g} = 11{,}027{,}455\\ \\text{g} = 11.03\\ \\text{metric tons}$$',
      '$$\\text{Mass of } \\mathrm{CaCO_3} = 94{,}348.52 \\times 100.09\\ \\text{g} = 9{,}443{,}343\\ \\text{g} = 9.44\\ \\text{metric tons}$$',
      '**Step 3: Calculate ammonia volume recovered from 3.2 tons of NH4Cl:**',
      'Reaction: $2\\mathrm{NH_4Cl} + \\mathrm{Ca(OH)_2} \\rightarrow \\mathrm{CaCl_2} + 2\\mathrm{NH_3} + 2\\mathrm{H_2O}$.',
      '$1\\ \\text{mol } \\mathrm{NH_4Cl}\\ (53.49\\ \\text{g}) \\rightarrow 1\\ \\text{mol } \\mathrm{NH_3}$.',
      '$$\\text{Moles of } \\mathrm{NH_4Cl} = \\frac{3{,}200{,}000\\ \\text{g}}{53.49\\ \\text{g/mol}} = 59{,}824.27\\ \\text{mol}$$',
      '$$\\text{Volume of } \\mathrm{NH_3 at STP} = 59{,}824.27\\ \\text{mol} \\times 0.0224\\ \\text{m}^3/\\text{mol} = 1{,}340.06\\ \\text{m}^3$$'
    ],
    result:
      'Consumes 11.03 metric tons of NaCl and 9.44 metric tons of CaCO3; Ammonia recovery tower regenerates 1,340.06 m³ of NH3 gas at STP.',
    explanation:
      'High recovery of ammonia in Step 5 is the economic cornerstone of the Solvay process, keeping ammonia consumption to mere makeup levels.'
  },
  {
    id: 'u17-work-6',
    title: 'Worked Example 6: Urea Nitrogen Percentage and Biuret Calculation',
    problem:
      'A chemical quality assurance laboratory tests a 50 kg bag of agricultural urea fertilizer. Chemical analysis shows that the bag contains 97.5% pure urea, 1.2% biuret, and 1.3% residual moisture by mass. (a) Calculate the exact total mass of elemental nitrogen present in the 50 kg bag. (b) Verify whether the biuret content complies with the international standard limit for agricultural-grade urea.',
    steps: [
      '**Step 1: Calculate mass of pure urea in the bag:**',
      '$$\\text{Mass of Urea} = 50\\ \\text{kg} \\times 0.975 = 48.75\\ \\text{kg}$$',
      'Percentage of nitrogen in pure urea ($\\mathrm{NH_2CONH_2}$):',
      '$$\\%\\ \\text{N (Urea)} = \\frac{2 \\times 14.01}{60.06} \\times 100\\% = 46.67\\%$$',
      '$$\\text{Mass of N from Urea} = 48.75\\ \\text{kg} \\times 0.4667 = 22.752\\ \\text{kg}$$',
      '**Step 2: Calculate nitrogen contribution from biuret:**',
      '$$\\text{Mass of Biuret} = 50\\ \\text{kg} \\times 0.012 = 0.60\\ \\text{kg}$$',
      'Molecular formula of biuret: $\\mathrm{C_2H_5N_3O_2}$ (Molar mass = $103.08\\ \\text{g/mol}$):',
      '$$\\%\\ \\text{N (Biuret)} = \\frac{3 \\times 14.01}{103.08} \\times 100\\% = 40.77\\%$$',
      '$$\\text{Mass of N from Biuret} = 0.60\\ \\text{kg} \\times 0.4077 = 0.245\\ \\text{kg}$$',
      '**Step 3: Total nitrogen content:**',
      '$$\\text{Total Elemental Nitrogen} = 22.752 + 0.245 = 22.997\\ \\text{kg} \\approx 23.0\\ \\text{kg}$$',
      '$$\\text{Overall N percentage in the bag} = \\frac{22.997}{50} \\times 100\\% = 46.0\\%$$',
      '**Step 4: Check international biuret compliance:**',
      'The international maximum limit for agricultural-grade urea is **1.0% biuret** ($<1.0\\%$). The tested batch contains **1.2% biuret**, which **exceeds the statutory safety threshold** and cannot be certified for standard field or foliar application without risk of phytotoxicity.'
    ],
    result:
      'Total mass of elemental nitrogen is 23.0 kg (46.0% overall); The fertilizer fails compliance because its 1.2% biuret content exceeds the 1.0% maximum statutory limit.',
    explanation:
      'Biuret concentrations greater than 1% cause severe leaf tip burn and stunt seedling germination.'
  }
];

export const CHEMISTRY_UNIT17_MCQS: ChemistryUnit17Mcq[] = [
  {
    id: 'u17-mcq-1',
    sourceId: 'chem-u17-mcq-1',
    question:
      'What is the catalyst used in Haber’s process?',
    choices: [
      'Cobalt (Co)',
      'Iron (Fe)',
      'Iron (Fe) with promoter',
      'Cobalt (Co) with promoter'
    ],
    correct: 2,
    explanation:
      'Haber’s process employs finely divided iron (Fe) as catalyst along with promoters like alumina (Al2O3) or potassium oxide (K2O) to enhance catalytic activity and thermal stability.'
  },
  {
    id: 'u17-mcq-2',
    sourceId: 'chem-u17-mcq-2',
    question:
      'Which of the following is correct about the Haber process diagram given below (showing gas inlet X, condenser Y, and collected liquid Z)?',
    choices: [
      'X-NH3, Y- catalyst chamber, Z-Catalyst chamber',
      'Y-NH3, Z- catalyst chamber, X-Catalyst chamber',
      'Z-NH3, Y- catalyst chamber, X-Nitrogen',
      'Z-NH3, Y- condenser, X-nitrogen'
    ],
    correct: 3,
    explanation:
      'In the Haber process flowsheet diagram: X represents nitrogen gas entering with hydrogen into the compressor; Y represents the cooling condenser; and Z represents the condensed liquid ammonia collected in the receiver.',
    imageHint: 'X is Nitrogen feed, Y is Condenser chamber, Z is liquid Ammonia receiver.'
  },
  {
    id: 'u17-mcq-3',
    sourceId: 'chem-u17-mcq-3',
    question:
      'By Ostwald’s process nitric acid is prepared by which of the following methods?',
    choices: [
      'By catalytic reduction of ammonia',
      'By catalytic oxidation of ammonia',
      'By liquefaction of ammonia',
      'By condensation of ammonia'
    ],
    correct: 1,
    explanation:
      'Ostwald’s process prepares nitric acid by the high-temperature catalytic oxidation of ammonia gas with atmospheric air over a Pt-Rh gauze catalyst: 4NH3 + 5O2 -> 4NO + 6H2O.'
  },
  {
    id: 'u17-mcq-4',
    sourceId: 'chem-u17-mcq-4',
    question:
      'Which of the following is the suitable criteria to manufacture high yielding of ammonia by Haber’s process?',
    choices: [
      'High temperature and high pressure',
      'High temperature and low pressure',
      'Low temperature and high pressure',
      'Low temperature and low pressure'
    ],
    correct: 2,
    explanation:
      'According to Le Chatelier’s principle, because the synthesis is exothermic and proceeds with a reduction in volume (4 vol -> 2 vol), low temperature and high pressure thermodynamically favor maximum equilibrium yield.'
  },
  {
    id: 'u17-mcq-5',
    sourceId: 'chem-u17-mcq-5',
    question:
      'What are the required conditions for high yielding of sulphuric acid in the Contact Process?',
    choices: [
      'Purity of oleum, catalyst V2O5, high temperature, low pressure',
      'Purity of gases, catalyst V2O5, high temperature, low pressure',
      'Purity of gases, catalyst Fe, low temperature, high pressure',
      'Purity of SO2 and O2, catalyst V2O5, low temperature, high pressure'
    ],
    correct: 3,
    explanation:
      'Maximum conversion of SO2 to SO3 requires high gas purity (free of catalyst poisons like As2O3), V2O5 catalyst, low/optimum temperature (450 °C), and excess oxygen/elevated pressure.'
  },
  {
    id: 'u17-mcq-6',
    sourceId: 'chem-u17-mcq-6',
    question:
      'Which reaction occurs in the contact chamber of the contact process?',
    choices: [
      'S + O2 --(Heat)--> SO2',
      '2SO2 + O2 --(V2O5 + Heat)--> 2SO3',
      'H2S2O7 + H2O ----> 2H2SO4',
      'SO3 + H2SO4 ----> H2S2O7'
    ],
    correct: 1,
    explanation:
      'The contact chamber specifically carries out the catalytic oxidation of sulphur dioxide to sulphur trioxide over vanadium pentoxide: 2SO2 + O2 <==[V2O5]==> 2SO3.'
  },
  {
    id: 'u17-mcq-7',
    sourceId: 'chem-u17-mcq-7',
    question:
      'Which of the following is the molecular formula of oleum (pyrosulphuric acid)?',
    choices: [
      'H2SO7',
      'HS2O7',
      'H2S2O7',
      'H2S3O7'
    ],
    correct: 2,
    explanation:
      'Oleum is formed by dissolving sulphur trioxide in 98% concentrated sulphuric acid: SO3 + H2SO4 -> H2S2O7.'
  },
  {
    id: 'u17-mcq-8',
    sourceId: 'chem-u17-mcq-8',
    question:
      'In which vessel does the following reaction occur during the Solvay process? NH3 + CO2 + H2O -> NH4HCO3; NH4HCO3 + NaCl -> NaHCO3 + NH4Cl',
    choices: [
      'Ammonia absorber tower',
      'Lime kiln',
      'Ammonia recovery chamber',
      'Carbonation tower'
    ],
    correct: 3,
    explanation:
      'These precipitation reactions occur inside the Solvay Carbonation Tower where ascending CO2 reacts with descending ammoniated brine to precipitate sodium bicarbonate.'
  },
  {
    id: 'u17-mcq-9',
    sourceId: 'chem-u17-mcq-9',
    question:
      'Which of the following by-products are reused/recycled in the Solvay ammonia process?',
    choices: [
      'Sodium chloride and carbon dioxide',
      'Sodium chloride and calcium chloride',
      'Carbon dioxide and ammonia',
      'Calcium oxide and ammonium chloride'
    ],
    correct: 2,
    explanation:
      'Both Carbon Dioxide (from calcining NaHCO3 and limestone) and Ammonia (regenerated from NH4Cl in the recovery tower) are recycled back into the process.'
  },
  {
    id: 'u17-mcq-10',
    sourceId: 'chem-u17-mcq-10',
    question:
      'Which of the following is the modern industrial method for the manufacture of sulphuric acid?',
    choices: [
      'Haber’s process',
      'Ostwald’s process',
      'Nelson’s process',
      'Contact process'
    ],
    correct: 3,
    explanation:
      'The modern global industrial manufacturing method for sulphuric acid is the Contact Process using a V2O5 catalyst.'
  },
  {
    id: 'u17-mcq-11',
    sourceId: 'chem-u17-mcq-11',
    question:
      'What would be the products when ammonium chloride is treated with slaked lime in the Solvay ammonia recovery tower?',
    choices: [
      'Calcium chloride, ammonia and water is obtained',
      'Potassium chloride, ammonia and water is obtained',
      'Calcium carbonate, ammonia and water is obtained',
      'Potassium carbonate, ammonia and water is obtained'
    ],
    correct: 0,
    explanation:
      'The reaction is: 2NH4Cl + Ca(OH)2 -> CaCl2 + 2NH3 + 2H2O, yielding calcium chloride, ammonia, and water.'
  },
  {
    id: 'u17-mcq-12',
    sourceId: 'chem-u17-mcq-12',
    question:
      'Plants are being wilted and leaves are turning yellow due to which farmers are sad. What could be your best suggestion to minimize this issue of the farmer?',
    choices: [
      'To use fertilizers in the farm',
      'To use nitrogenous fertilizer in the farm',
      'To use phosphatic fertilizer in the farm',
      'To use green fertilizer in the farm'
    ],
    correct: 1,
    explanation:
      'Yellowing of leaves (chlorosis) and stunted vegetative growth indicate nitrogen deficiency because nitrogen is the essential constituent of chlorophyll and amino acids. Applying nitrogenous fertilizer (such as urea) rectifies chlorosis.'
  },
  {
    id: 'u17-mcq-13',
    sourceId: 'chem-u17-mcq-13',
    question:
      'For what industrial purpose is ammonium carbamate (NH2COONH4) primarily synthesized?',
    choices: [
      'For manufacture of sodium carbonate',
      'For the manufacture of nitric acid',
      'For the manufacture of urea',
      'For the manufacture of sulphuric acid'
    ],
    correct: 2,
    explanation:
      'Ammonium carbamate is the critical reaction intermediate in the industrial manufacture of urea, formed by reacting ammonia and carbon dioxide under high pressure: 2NH3 + CO2 -> NH2COONH4 -> NH2CONH2 + H2O.'
  },
  {
    id: 'u17-mcq-14',
    sourceId: 'chem-u17-mcq-14',
    question:
      'A urea manufacturing company has the labelling "46.67%" on the sack. What is the meaning of this labelling?',
    choices: [
      'It consists of 46.67% hydrogen',
      'It consists of 46.67% carbon',
      'It consists of 46.67% oxygen',
      'It consists of 46.67% nitrogen'
    ],
    correct: 3,
    explanation:
      'The "46.67%" label indicates that the fertilizer contains 46.67% total elemental nitrogen by mass, which is derived from the chemical formula NH2CONH2 (28.02 / 60.06 * 100% = 46.67%).'
  }
];

export const CHEMISTRY_UNIT17_SHORT: ChemistryUnit17Question[] = [
  {
    id: 'u17-short-1',
    sourceId: 'chem-u17-saq-1',
    question:
      'What are the conditions for high yielding of ammonia? Explain all the conditions with suitable examples.',
    answer:
      'Ammonia synthesis ($\\mathrm{N_2 + 3H_2 \\rightleftharpoons 2NH_3} \\quad \\Delta H = -92.4\\ \\text{kJ}$) is reversible, exothermic, and accompanied by volume contraction ($4\\ \\text{vol} \\rightarrow 2\\ \\text{vol}$):\n\n1. **High Pressure (200 – 900 atm):** High pressure shifts the equilibrium toward the side with fewer gaseous moles (forward direction), increasing ammonia equilibrium concentration from $<10\\%$ to $>20\\%$.\n2. **Optimum Temperature (450 – 500 °C):** Although lower temperatures favor higher yield thermodynamically, the reaction rate is too slow at low temperatures. A compromise temperature of $450 - 500\\ ^\\circ\\text{C}$ ensures rapid conversion without severely shifting equilibrium backward.\n3. **Catalyst and Promoter:** Finely divided iron ($\\mathrm{Fe}$) increases reaction velocity, while promoter alumina ($\\mathrm{Al_2O_3}$) or potassium oxide ($\\mathrm{K_2O}$) prevents catalyst poisoning and enhances active surface area.\n4. **Continuous Product Removal:** Liquefying and removing ammonia at $-33\\ ^\\circ\\text{C}$ shifts equilibrium continuously forward according to Le Chatelier’s principle.'
  },
  {
    id: 'u17-short-2',
    sourceId: 'chem-u17-saq-2',
    question:
      'A chemist wants to produce a gas on a high scale that is basic in nature and obtained from hydrogen and nitrogen. What process should he/she follow? Explain the process with a suitable flow sheet diagram.',
    answer:
      'The basic gas is **Ammonia ($\\mathrm{NH_3}$)**, and the chemist must use **Haber’s Process**.\n\n**Process:**\nPure $\\mathrm{N_2}$ and $\\mathrm{H_2}$ in a $1:3$ ratio are compressed to $200 - 900\\ \\text{atm}$ in a compressor, passed through a purification guard to remove moisture and $\\mathrm{CO}$, and sent into the catalytic converter at $450 - 500\\ ^\\circ\\text{C}$ over an iron catalyst. The exiting gas containing $\\sim 15 - 20\\%\\ \\mathrm{NH_3}$ is cooled in a condenser where ammonia liquefies, while unreacted $\\mathrm{N_2}$ and $\\mathrm{H_2}$ are recycled back to the compressor.\n\n$$\\mathrm{N_2(g) + 3H_2(g) \\xrightleftharpoons[450-500^\\circ\\text{C},\\ 200\\text{ atm}]{\\mathrm{Fe/Al_2O_3}} 2NH_3(g)} \\quad \\Delta H = -92.4\\ \\text{kJ/mol}$$'
  },
  {
    id: 'u17-short-3',
    sourceId: 'chem-u17-saq-3',
    question:
      'Draw a well labelled diagram of the manufacture of nitric acid by Ostwald’s dilution process.',
    answer:
      '**Ostwald’s Process Diagram Flow:**\n- **1. Catalytic Converter:** Ammonia and dust-free air ($1:9$ ratio) pass over a $\\mathrm{Pt-Rh}$ wire gauze at $800\\ ^\\circ\\text{C}$ to form $\\mathrm{NO}$:\n  $$4\\mathrm{NH_3} + 5\\mathrm{O_2} \\xrightarrow{\\mathrm{Pt/Rh}} 4\\mathrm{NO} + 6\\mathrm{H_2O}$$\n- **2. Heat Exchanger & Cooler:** Cools hot $\\mathrm{NO}$ gases below $50\\ ^\\circ\\text{C}$.\n- **3. Oxidation Chamber:** Nitric oxide reacts with excess oxygen to form dense reddish-brown $\\mathrm{NO_2}$:\n  $$2\\mathrm{NO} + \\mathrm{O_2} \\rightarrow 2\\mathrm{NO_2}$$\n- **4. Absorption Tower:** Packed with acid-proof quartz pebbles with water trickling from top:\n  $$3\\mathrm{NO_2} + \\mathrm{H_2O} \\rightarrow 2\\mathrm{HNO_3} + \\mathrm{NO} \\uparrow$$\n  The unreacted $\\mathrm{NO}$ is returned to the oxidation chamber, and $68\\%\\ \\mathrm{HNO_3}$ collects at the base.'
  },
  {
    id: 'u17-short-4',
    sourceId: 'chem-u17-saq-4',
    question:
      'Draw a well labelled diagram of the contact process for the manufacture of sulphuric acid.',
    answer:
      '**Contact Process Plant Units:**\n1. **Sulphur Burner:** $\\mathrm{S + O_2 \\rightarrow SO_2}$.\n2. **Dust Precipitator:** Settles heavy dust particles with steam jets.\n3. **Scrubber (Washing Tower):** Sprays water to remove soluble impurities.\n4. **Drying Tower:** Sprays concentrated $\\mathrm{H_2SO_4}$ to remove water moisture.\n5. **Arsenic Purifier:** Gelatinous $\\mathrm{Fe(OH)_3}$ absorbs $\\mathrm{As_2O_3}$ catalyst poisons.\n6. **Testing Box:** Tyndall beam ensures absence of dust particles.\n7. **Contact Chamber:** Tubular converter with $\\mathrm{V_2O_5}$ catalyst at $450\\ ^\\circ\\text{C}$ converting $\\mathrm{SO_2}$ to $\\mathrm{SO_3}$.\n8. **Absorption Tower:** Packed with acid-resistant quartz where $\\mathrm{SO_3}$ dissolves in $98\\%\\ \\mathrm{H_2SO_4}$ to form Oleum ($\\mathrm{H_2S_2O_7}$), followed by controlled dilution with water.'
  },
  {
    id: 'u17-short-5',
    sourceId: 'chem-u17-saq-5',
    question:
      'How do you manufacture a basic hydroxide of sodium? Explain.',
    answer:
      'Basic hydroxide of sodium (**Caustic Soda, $\\mathrm{NaOH}$**) is manufactured by the electrolysis of saturated aqueous sodium chloride (brine) in a **Diaphragm Cell** (Nelson Cell):\n\n- **Anode (+ DSA Titanium):** Oxidation of chloride ions:\n  $$2\\mathrm{Cl^-} \\rightarrow \\mathrm{Cl_2} \\uparrow + 2e^-$$\n- **Cathode (- Perforated Steel U-tube):** Reduction of water protons:\n  $$2\\mathrm{H_2O} + 2e^- \\rightarrow \\mathrm{H_2} \\uparrow + 2\\mathrm{OH^-}$$\n- Residual $\\mathrm{Na^+}$ pairs with $\\mathrm{OH^-}$ to form $\\mathrm{NaOH}$ in the cathode liquor:\n  $$2\\mathrm{NaCl} + 2\\mathrm{H_2O} \\xrightarrow{\\text{electrolysis}} 2\\mathrm{NaOH} + \\mathrm{Cl_2} \\uparrow + \\mathrm{H_2} \\uparrow$$\n- The porous asbestos/polymer diaphragm prevents $\\mathrm{Cl_2}$ and $\\mathrm{H_2}$ from mixing and stops $\\mathrm{OH^-}$ migrating back to the anode.'
  },
  {
    id: 'u17-short-6',
    sourceId: 'chem-u17-saq-6',
    question:
      'Explain the process of manufacture of sodium carbonate by Solvay process. (No figure is required)',
    answer:
      '**Steps of Solvay Process:**\n1. **Ammoniation of Brine:** Saturated brine dissolves ammonia gas in an absorber tower.\n2. **Carbonation:** Ammoniated brine flows down a carbonation tower against ascending $\\mathrm{CO_2}$ under pressure at $30 - 35\\ ^\\circ\\text{C}$:\n   $$\\mathrm{NH_3 + CO_2 + H_2O \\rightarrow NH_4HCO_3}$$\n   $$\\mathrm{NaCl + NH_4HCO_3 \\rightarrow NaHCO_3 \\downarrow + NH_4Cl}$$\n   Sodium bicarbonate precipitates due to low solubility and common ion effect.\n3. **Filtration:** Solid $\\mathrm{NaHCO_3}$ is filtered out on a rotary vacuum filter.\n4. **Calcination:** Dried $\\mathrm{NaHCO_3}$ is heated to $180 - 200\\ ^\\circ\\text{C}$ to produce anhydrous sodium carbonate (soda ash):\n   $$2\\mathrm{NaHCO_3 \\xrightarrow{\\Delta} Na_2CO_3 + CO_2 \\uparrow + H_2O}$$\n5. **Ammonia Recovery:** $\\mathrm{NH_4Cl}$ filtrate is heated with slaked lime [$\\mathrm{Ca(OH)_2}$] in the recovery tower to regenerate $\\mathrm{NH_3}$ and $\\mathrm{CaCl_2}$ byproduct.'
  },
  {
    id: 'u17-short-7',
    sourceId: 'chem-u17-saq-7',
    question:
      'Identify P, Q, R, S and T from the information about compounds and their reaction at the same rows as given in the following table:',
    subparts: [
      {
        label: '(a)',
        prompt: 'Reaction Q: Sodium carbonate at Carbonation tower',
        answer:
          '$$\\mathbf{Q:} \\quad \\mathrm{NH_4HCO_3 + NaCl \\rightarrow NaHCO_3 \\downarrow + NH_4Cl} \\quad (\\text{or } \\mathrm{NH_3 + CO_2 + H_2O + NaCl \\rightarrow NaHCO_3 \\downarrow + NH_4Cl})$$'
      },
      {
        label: '(b)',
        prompt: 'Reaction R: HNO3 at Oxidation chamber',
        answer:
          '$$\\mathbf{R:} \\quad 2\\mathrm{NO + O_2 \\rightleftharpoons 2NO_2} \\quad (\\text{oxidation of nitric oxide to nitrogen dioxide})$$'
      },
      {
        label: '(c)',
        prompt: 'Compound P and Reaction S: at Contact chamber',
        answer:
          '$$\\mathbf{P:} \\quad \\text{Sulphuric Acid } (\\mathrm{H_2SO_4})$$\n$$\\mathbf{S:} \\quad 2\\mathrm{SO_2 + O_2 \\xrightleftharpoons[450^\\circ\\text{C}]{\\mathrm{V_2O_5}} 2SO_3}$$'
      },
      {
        label: '(d)',
        prompt: 'Reaction T: NaOH at cathode',
        answer:
          '$$\\mathbf{T:} \\quad 2\\mathrm{H_2O + 2e^- \\rightarrow H_2 \\uparrow + 2OH^-} \\quad (\\text{yielding } \\mathrm{Na^+ + OH^- \\rightarrow NaOH})$$'
      }
    ]
  },
  {
    id: 'u17-short-8',
    sourceId: 'chem-u17-saq-8',
    question:
      'What are fertilizers? What are any four qualities of a good fertilizer?',
    answer:
      '**Fertilizers** are natural or synthetic chemical substances supplied to the soil or plant tissues to provide one or more essential chemical elements (N, P, K) necessary for optimal plant growth and soil fertility.\n\n**Four Qualities of a Good Fertilizer:**\n1. **High Nutrient Content:** Must contain a high percentage of assimilable primary macronutrients (N, P, or K).\n2. **Appropriate Water Solubility:** Easily dissolves in soil moisture for root absorption without immediately leaching away during rain.\n3. **Stable and Non-Hygroscopic:** Should not absorb excess atmospheric moisture or cake into hard lumps during storage.\n4. **Soil & Plant Safety:** Must not alter soil pH deleteriously or scorch crop tissues when applied in recommended doses.'
  },
  {
    id: 'u17-short-9',
    sourceId: 'chem-u17-saq-9',
    question:
      'What would happen when the washing tower and drying towers are not kept in contact with the process of manufacture of sulphuric acid? Explain. How are oleum and sulphuric acid formed? Explain with suitable reactions.',
    answer:
      '1. **Absence of Washing and Drying Towers:**\n   - Without the **washing tower**, dust and water-soluble impurities remain in the $\\mathrm{SO_2}$ gas stream, clogging piping.\n   - Without the **drying tower** (concentrated $\\mathrm{H_2SO_4}$ spray), moist gas enters the contact chamber. Water vapor reacts with $\\mathrm{SO_3}$ prematurely, forming a corrosive acid fog that severely corrodes the steel converter and degrades/poisons the $\\mathrm{V_2O_5}$ catalyst, bringing oxidation to a halt.\n\n2. **Formation of Oleum and Sulphuric Acid:**\n   - **Oleum Formation:** $\\mathrm{SO_3}$ gas from the contact chamber is absorbed in $98\\%\\ \\mathrm{H_2SO_4}$:\n     $$\\mathrm{SO_3(g) + H_2SO_4(l) \\rightarrow H_2S_2O_7(l)} \\quad (\\text{Oleum / Pyrosulphuric acid})$$\n   - **Sulphuric Acid Formation:** Oleum is carefully diluted with calculated water:\n     $$\\mathrm{H_2S_2O_7(l) + H_2O(l) \\rightarrow 2H_2SO_4(l)}$$'
  },
  {
    id: 'u17-short-10',
    sourceId: 'chem-u17-saq-10',
    question:
      'What are A, B, C, D and E in the following figure of the Solvay Process?',
    subparts: [
      {
        label: '(A)',
        prompt: 'Identify component A entering the Ammonia absorber tower',
        answer:
          '**A: Saturated Brine Inlet ($\\mathrm{NaCl}$ solution)** — Saturated brine solution fed into the top of the ammonia absorber tower to dissolve ammonia.'
      },
      {
        label: '(B)',
        prompt: 'Identify component B between absorber and carbonation tower',
        answer:
          '**B: Brine Pump** — Mechanical pump that forces ammoniated brine upward to the top of the tall Solvay carbonation tower.'
      },
      {
        label: '(C)',
        prompt: 'Identify vessel C supplying CO2 and CaO',
        answer:
          '**C: Lime Kiln** — Vertical furnace where limestone is calcined ($CaCO_3 \\xrightarrow{\\Delta} CaO + CO_2 \\uparrow$). The released $\\mathrm{CO_2}$ goes to the carbonation tower and $\\mathrm{CaO}$ goes to the slaker.'
      },
      {
        label: '(D)',
        prompt: 'Identify tall tower D receiving filtrate and steam',
        answer:
          '**D: Ammonia Recovery Tower (Ammonia Still)** — Tower where $\\mathrm{NH_4Cl}$ filtrate reacts with hot milk of lime [$\\mathrm{Ca(OH)_2}$] under steam injection to regenerate $\\mathrm{NH_3}$ gas and produce $\\mathrm{CaCl_2}$ byproduct.'
      },
      {
        label: '(E)',
        prompt: 'Identify unit E at the base of the carbonation tower',
        answer:
          '**E: Rotary Vacuum Filter** — Continuous filter that separates precipitated solid sodium bicarbonate ($\\mathrm{NaHCO_3}$) crystals from the mother liquor containing dissolved $\\mathrm{NH_4Cl}$.'
      }
    ]
  },
  {
    id: 'u17-short-11',
    sourceId: 'chem-u17-saq-11',
    question:
      'Write M, N, O, P, Q from the following fertilizer and plant nutrient table:',
    subparts: [
      {
        label: '(M & N)',
        prompt: 'Identify Fertilizer M and Function N for Nitrogen',
        answer:
          '**M:** **Urea [$\\mathrm{NH_2CONH_2}$]** (or Ammonium Nitrate / Ammonium Sulphate)\n**N:** **Promotes vegetative leaf and stem growth, lush green foliage, and synthesis of chlorophyll, amino acids, and proteins.**'
      },
      {
        label: '(Q & P)',
        prompt: 'Identify Element Q and Fertilizer P that helps root and fruit growth',
        answer:
          '**Q:** **Phosphorus (P)**\n**P:** **Single Superphosphate (SSP)** / **Triple Superphosphate (TSP)** / **Diammonium Phosphate (DAP)**'
      },
      {
        label: '(O)',
        prompt: 'Identify Function O for Potassium (Potassium nitrate)',
        answer:
          '**O:** **Regulates stomatal opening and closing, maintains plant osmotic and water balance, strengthens disease resistance, and aids carbohydrate translocation.**'
      }
    ]
  }
];

export const CHEMISTRY_UNIT17_LONG: ChemistryUnit17Question[] = [
  {
    id: 'u17-long-1',
    sourceId: 'chem-u17-laq-1',
    question:
      'Explain the principle, and detailed process of manufacture of urea by ammonium carbamate with the help of a flow sheet diagram.',
    subparts: [
      {
        label: '(a)',
        prompt: 'State the chemical principles and thermochemical equations for urea synthesis.',
        answer:
          'Urea ($\\mathrm{NH_2CONH_2}$) is manufactured by reacting liquid anhydrous ammonia with carbon dioxide under high pressure in two distinct steps:\n\n1. **Formation of Ammonium Carbamate (Fast, Exothermic):**\n   $$2\\mathrm{NH_3(l)} + \\mathrm{CO_2(g)} \\rightleftharpoons \\mathrm{NH_2COONH_4(l)} \\quad \\Delta H = -156.5\\ \\text{kJ} \\quad (-37.4\\ \\text{kcal})$$\n2. **Dehydration of Carbamate to Urea (Slow, Endothermic):**\n   $$\\mathrm{NH_2COONH_4(l)} \\rightleftharpoons \\mathrm{NH_2CONH_2(l)} + \\mathrm{H_2O(l)} \\quad \\Delta H = +26.4\\ \\text{kJ} \\quad (+6.3\\ \\text{kcal})$$\n\nOperating conditions: Temperature = $180 - 200\\ ^\\circ\\text{C}$, Pressure = $150 - 200\\ \\text{atm}$, molar ratio $\\mathrm{NH_3 : CO_2} = 3:1$ to $4:1$ (excess ammonia drives conversion).'
      },
      {
        label: '(b)',
        prompt: 'Describe the plant unit operations from synthesis to prilling.',
        answer:
          '**1. High-Pressure Autoclave Reactor:** Liquid $\\mathrm{NH_3}$ and $\\mathrm{CO_2}$ are injected at 200 atm and 190 °C, achieving $60 - 70\\%$ conversion to urea.\n**2. Distillation Stripper & Flash Drum:** The effluent is depressurized, vaporizing unreacted $\\mathrm{NH_3}$ and $\\mathrm{CO_2}$, which are condensed and recycled.\n**3. Vacuum Evaporator:** The $75\\%$ urea solution is concentrated under vacuum at $135\\ ^\\circ\\text{C}$ to produce a $99.7\\%$ molten urea melt.\n**4. Prilling Tower:** The molten melt is sprayed through rotating acoustic shower nozzles from the top of an 80-meter concrete tower. Falling droplets solidify against rising cool air currents into uniform spherical prills.\n**5. Biuret Control:** Heating is strictly controlled below $130\\ ^\\circ\\text{C}$ to maintain biuret below $1.0\\%$.'
      }
    ]
  },
  {
    id: 'u17-long-2',
    sourceId: 'chem-u17-laq-2',
    question:
      'How is sulphuric acid manufactured by the contact process? Explain all procedures with the help of a diagram. What are the conditions for high yielding of sulphuric acid?',
    subparts: [
      {
        label: '(a)',
        prompt: 'Detail all operational procedures of the Contact Process.',
        answer:
          '**1. Sulphur Burner:** Sulphur is burned in dry air: $\\mathrm{S + O_2 \\rightarrow SO_2}$.\n**2. Purification Train:**\n- *Dust Precipitator:* Uses electrostatic fields to precipitate dust.\n- *Scrubber:* Washes with water spray to remove soluble impurities.\n- *Drying Tower:* Sprays concentrated $\\mathrm{H_2SO_4}$ to absorb all moisture.\n- *Arsenic Purifier:* Gelatinous $\\mathrm{Fe(OH)_3}$ absorbs $\\mathrm{As_2O_3}$ catalyst poison.\n- *Testing Box:* Tyndall beam verifies dust-free gas.\n**3. Contact Chamber:** $\\mathrm{SO_2}$ and $\\mathrm{O_2}$ pass over $\\mathrm{V_2O_5}$ catalyst tubes at $450\\ ^\\circ\\text{C}$ and $1.5 - 2\\ \\text{atm}$ to form $\\mathrm{SO_3}$ ($>98\\%$ conversion):\n$$2\\mathrm{SO_2 + O_2 \\rightleftharpoons 2SO_3} \\quad \\Delta H = -196.6\\ \\text{kJ}$$\n**4. Absorption Tower & Dilution:** $\\mathrm{SO_3}$ is absorbed in $98\\%\\ \\mathrm{H_2SO_4}$ to form Oleum ($\\mathrm{H_2S_2O_7}$), which is diluted with water to $98\\%\\ \\mathrm{H_2SO_4}$.'
      },
      {
        label: '(b)',
        prompt: 'State the optimum conditions for maximum sulphuric acid yield.',
        answer:
          'According to Le Chatelier’s principle for $2\\mathrm{SO_2 + O_2 \\rightleftharpoons 2SO_3}$:\n1. **Purity of Reactant Gases:** Complete removal of arsenic, moisture, and dust to prevent catalyst deactivation.\n2. **Optimum Temperature (400 – 450 °C):** Exothermic reaction favors low temperature, but $450\\ ^\\circ\\text{C}$ is required for optimum catalytic velocity.\n3. **Excess Oxygen:** Using $2 - 3$ times excess air shifts equilibrium forward.\n4. **Pressure (1.5 – 2 atm):** Reaction undergoes volume contraction ($3\\ \\text{vol} \\rightarrow 2\\ \\text{vol}$); slight positive pressure suffices.\n5. **Catalyst:** Vanadium pentoxide ($\\mathrm{V_2O_5}$) on silica support.'
      }
    ]
  },
  {
    id: 'u17-long-3',
    sourceId: 'chem-u17-laq-3',
    question:
      'What is NPK fertilizer? Write any two functions of each nutrient in plants. Why do we use fertilizer in the soil? Explain.',
    subparts: [
      {
        label: '(a)',
        prompt: 'Define NPK fertilizer and state two functions for N, P, and K.',
        answer:
          '**NPK Fertilizer** is a complete multi-nutrient chemical fertilizer containing all three primary plant macronutrients: Nitrogen (N), Phosphorus (P), and Potassium (K).\n\n- **Nitrogen (N) Functions:**\n  1. Stimulates rapid vegetative stem elongation and leaf growth.\n  2. Constitutes an essential building block of chlorophyll, enzymes, and plant proteins.\n- **Phosphorus (P) Functions:**\n  1. Promotes healthy early root architecture and seed/fruit formation.\n  2. Forms the central component of adenosine triphosphate (ATP) for cellular energy transfer.\n- **Potassium (K) Functions:**\n  1. Regulates stomatal opening and transpiration, preventing crop wilting.\n  2. Imparts structural disease resistance, thickens stalk walls, and activates $>60$ enzymatic systems.'
      },
      {
        label: '(b)',
        prompt: 'Why do we use chemical fertilizers in soil?',
        answer:
          'Continuous agricultural harvesting repeatedly removes tons of mineral nutrients from arable land with every crop cycle. Natural weathering of rocks and organic decomposition cannot replenish these lost elements fast enough. Chemical fertilizers are added to:\n1. Replenish exhausted soil nutrient pools ($N, P, K$).\n2. Sustain rapid crop growth to meet modern global food security demands.\n3. Correct specific regional soil mineral deficiencies and maximize crop yield per hectare.'
      }
    ]
  },
  {
    id: 'u17-long-4',
    sourceId: 'chem-u17-laq-4',
    question:
      'Write the principles of manufacture of sulphuric acid by contact process and nitric acid by Ostwald’s dilution method. Explain the manufacture of sodium hydroxide by the diaphragm cell method.',
    subparts: [
      {
        label: '(a)',
        prompt: 'Compare the principles of the Contact Process and Ostwald’s Process.',
        answer:
          '| Comparison Parameter | Contact Process (Sulphuric Acid) | Ostwald Process (Nitric Acid) |\n' +
          '| :--- | :--- | :--- |\n' +
          '| **Target Product** | Sulphuric Acid ($\\mathrm{H_2SO_4}$) | Nitric Acid ($\\mathrm{HNO_3}$) |\n' +
          '| **Primary Raw Materials** | Sulphur or Iron Pyrites ($\\mathrm{FeS_2}$), Air, Water, and $98\\%\\ \\mathrm{H_2SO_4}$ | Synthetic Ammonia ($\\mathrm{NH_3}$), Atmospheric Air, and Water |\n' +
          '| **Key Catalytic Reaction** | $2\\mathrm{SO_2(g) + O_2(g) \\xrightleftharpoons{\\mathrm{V_2O_5}} 2SO_3(g)} \\quad (\\Delta H = -196\\ \\text{kJ})$ | $4\\mathrm{NH_3(g) + 5O_2(g) \\xrightarrow{\\mathrm{Pt-Rh}} 4NO(g) + 6H_2O(g)} \\quad (\\Delta H = -906\\ \\text{kJ})$ |\n' +
          '| **Catalyst & Temperature** | Vanadium Pentoxide ($\\mathrm{V_2O_5}$) at $450\\ ^\\circ\\text{C}$ | Platinum-Rhodium gauze ($90\\%\\ \\mathrm{Pt}, 10\\%\\ \\mathrm{Rh}$) at $800 - 850\\ ^\\circ\\text{C}$ |\n' +
          '| **Intermediate Species** | Sulphur Trioxide ($\\mathrm{SO_3}$) and Oleum ($\\mathrm{H_2S_2O_7}$) | Nitric Oxide ($\\mathrm{NO}$) and Nitrogen Dioxide ($\\mathrm{NO_2}$) |\n' +
          '| **Absorption Mechanism** | $\\mathrm{SO_3}$ is absorbed in $98\\%\\ \\mathrm{H_2SO_4}$ to form Oleum; never directly in water to prevent acid mist | $\\mathrm{NO_2}$ gas is absorbed directly in water in the presence of air: $4\\mathrm{NO_2 + 2H_2O + O_2 \\rightarrow 4HNO_3}$ |\n' +
          '| **Reversibility of Catalytic Step** | Reversible equilibrium reaction governed by Le Chatelier\'s principle | Irreversible fast oxidation reaction ($<0.001\\ \\text{second}$ contact time) |'
      },
      {
        label: '(b)',
        prompt: 'Explain the diaphragm cell method for sodium hydroxide manufacture.',
        answer:
          'Saturated brine is continuously fed into the anode compartment of a diaphragm cell containing a ruthenium-coated titanium anode and a perforated steel cathode lined with a porous diaphragm:\n- **Anode:** $2\\mathrm{Cl^-} \\rightarrow \\mathrm{Cl_2} \\uparrow + 2e^-$.\n- **Cathode:** $2\\mathrm{H_2O} + 2e^- \\rightarrow \\mathrm{H_2} \\uparrow + 2\\mathrm{OH^-}$.\n- Residual $\\mathrm{Na^+}$ migrates through the porous diaphragm to form $\\mathrm{NaOH}$ in the cathode compartment: $2\\mathrm{NaCl + 2H_2O \\xrightarrow{\\text{electrolysis}} 2NaOH + Cl_2 \\uparrow + H_2 \\uparrow}$.\n- The diaphragm keeps $\\mathrm{Cl_2}$ and $\\mathrm{H_2}$ separate and prevents $\\mathrm{OH^-}$ from back-migrating to the anode.'
      }
    ]
  },
  {
    id: 'u17-long-5',
    sourceId: 'chem-u17-laq-5',
    question:
      'Show a flow sheet diagram of the manufacture of sulphuric acid by the contact process. Write any three advantages of diaphragm cells for the manufacture of sodium hydroxide.',
    subparts: [
      {
        label: '(a)',
        prompt: 'Flowsheet sequence of the Contact Process for sulphuric acid.',
        answer:
          'The Contact Process flowsheet sequence consists of the following operational stages:\n\n' +
          '| Stage Number | Unit Operation | Chemical / Physical Function | Operating Conditions |\n' +
          '| :--- | :--- | :--- | :--- |\n' +
          '| **1. Burner** | Sulphur / Pyrite Burner | Combustion of sulphur or iron pyrite to generate $\\mathrm{SO_2}$ gas | $\\mathrm{S + O_2 \\rightarrow SO_2}$ |\n' +
          '| **2. Dust Catcher** | Steam Dust Precipitator | Removes fly ash and coarse dust particles using steam jets | Gravity settling & steam |\n' +
          '| **3. Scrubber** | Water Washing Tower | Cools the gases and dissolves soluble gaseous impurities | Counter-current water spray |\n' +
          '| **4. Drying Tower** | Acid Dehydrator | Absorbs residual moisture from the gas stream using concentrated $\\mathrm{H_2SO_4}$ | Counter-current $98\\%\\ \\mathrm{H_2SO_4}$ |\n' +
          '| **5. Purifier** | Arsenic Purifier | Traps traces of arsenic oxide ($\\mathrm{As_2O_3}$) over ferric hydroxide to prevent catalyst poisoning | Freshly prepared $\\mathrm{Fe(OH)_3}$ |\n' +
          '| **6. Testing Box** | Optical Testing Chamber | Verifies optical clarity of gas using a focused light beam; absence of Tyndall scatter confirms purity | Focused beam of light |\n' +
          '| **7. Contact Chamber** | Catalytic Converter | Catalytic oxidation of $\\mathrm{SO_2}$ to $\\mathrm{SO_3}$ over vanadium pentoxide | $\\mathrm{V_2O_5}$ catalyst, $450\\ ^\\circ\\text{C}$, $1-2\\ \\text{atm}$ |\n' +
          '| **8. Absorption Tower** | Oleum Tower | Absorbs $\\mathrm{SO_3}$ gas into $98\\%\\ \\mathrm{H_2SO_4}$ to synthesize Oleum ($\\mathrm{H_2S_2O_7}$) | Counter-current $98\\%\\ \\mathrm{H_2SO_4}$ |\n' +
          '| **9. Dilution Tank** | Acid Dilution Vessel | Dilutes Oleum with stoichiometric water to produce commercial $98\\%\\ \\mathrm{H_2SO_4}$ | $\\mathrm{H_2S_2O_7 + H_2O \\rightarrow 2H_2SO_4}$ |'
      },
      {
        label: '(b)',
        prompt: 'Three advantages of diaphragm cells for sodium hydroxide manufacture.',
        answer:
          '1. **Lower Electrical Operating Cost:** Operates at lower voltage per cell ($3.0 - 3.5\\ \\text{V}$) compared to mercury cathode cells, consuming significantly less electrical energy per ton of caustic soda.\n2. **Zero Toxic Mercury Environmental Pollution:** Eliminates dangerous neurotoxic mercury emissions, making the plant compliant with modern environmental regulations (Minamata Convention).\n3. **Co-production of High-Purity Hydrogen and Chlorine:** Yields valuable pure $\\mathrm{H_2}$ and $\\mathrm{Cl_2}$ gases as co-products without cross-contamination.'
      }
    ]
  }
];

export const CHEMISTRY_UNIT17_ACTIVITIES: ChemistryUnit17Activity[] = [
  {
    id: 'u17-act-1',
    title: 'Industrial Investigation: Sulphuric Acid Industry Societal Impact',
    type: 'Industrial Investigation & Classroom Presentation',
    aim: 'Investigate a sulphuric acid manufacturing plant (physical or virtual case study) and prepare an analytical chart of societal, economic, health, and environmental impacts.',
    procedure: [
      'Conduct a virtual video walkthrough of a modern Double Contact Double Absorption (DCDA) sulphuric acid plant.',
      'Document industrial uses supporting national GDP (fertilizers, steel pickling, battery manufacture, petroleum refining).',
      'Analyze catastrophic occupational hazards (concentrated acid burns, corrosive fumes, blindness).',
      'Examine environmental damage from fugitive SO2 emissions and demonstrate how gas scrubbers mitigate acid rain.'
    ],
    observations:
      'Sulphuric acid is the primary indicator of a nation’s industrial strength, but plant design requires rigorous fail-safe scrubbers, demisters, and personal protective gear.'
  },
  {
    id: 'u17-act-2',
    title: 'Technical Observation and Comparison: Haber Ammonia & Diaphragm Cell',
    type: 'Comparative Technical Chart',
    aim: 'Construct a side-by-side technical chart comparing Haber ammonia synthesis and Chlor-Alkali diaphragm cell electrolysis.',
    procedure: [
      'Summarize raw materials, catalysts/electrodes, operating temperatures, and pressures for both processes.',
      'Highlight product handling: anhydrous liquid ammonia under refrigeration vs. caustic soda solution with chlorine/hydrogen gas handling.',
      'Present the chart for classroom technical review.'
    ],
    observations:
      '| Feature / Parameter | Haber Ammonia Process | Chlor-Alkali Diaphragm Cell |\n' +
      '| :--- | :--- | :--- |\n' +
      '| **Target Chemical Product** | Pure anhydrous liquid ammonia ($\\mathrm{NH_3}$) | Caustic soda ($\\mathrm{NaOH}$), Chlorine gas ($\\mathrm{Cl_2}$), Hydrogen gas ($\\mathrm{H_2}$) |\n' +
      '| **Primary Feedstocks** | Atmospheric nitrogen ($\\mathrm{N_2}$) and reformed hydrogen ($\\mathrm{H_2}$) ($1:3$ volume ratio) | Purified saturated brine solution ($25 - 28\\%\\ \\mathrm{NaCl}$) and softened water |\n' +
      '| **Process Classification** | High-pressure heterogeneous catalytic gas synthesis | Aqueous electrochemical electrolysis |\n' +
      '| **Key Operating Conditions** | $200 - 900\\ \\text{atm}$ pressure, $450 - 500\\ ^\\circ\\text{C}$ temperature | $3.0 - 3.5\\ \\text{V}$ cell voltage, $80 - 90\\ ^\\circ\\text{C}$ operating temperature |\n' +
      '| **Catalyst / Electrodes** | Granular porous iron promoted with $\\mathrm{Al_2O_3}$ and $\\mathrm{K_2O}$ | Dimensionally stable $\\mathrm{RuO_2/TiO_2}$ titanium anode and perforated steel mesh cathode |\n' +
      '| **Separation Mechanism** | Refrigerated condensation (liquefaction at $-33.3\\ ^\\circ\\text{C}$) and gas recycle loop | Porous asbestos/fluoropolymer diaphragm separating anode and cathode compartments |\n' +
      '| **Product Handling & State** | Liquefied under pressure in insulated cryogenic tanks | $10 - 12\\%\\ \\mathrm{NaOH}$ cell liquor concentrated via multi-effect evaporators to $50\\%$ |\n' +
      '| **Energy Source** | High-pressure gas compression electricity and thermochemical reaction heat | High-amperage direct electrical current (electrochemical driving force) |\n' +
      '| **Safety & Environmental Hazards** | Toxic, suffocating ammonia vapor; risk of high-pressure explosion; aquatic eutrophication | Highly toxic $\\mathrm{Cl_2}$ gas inhalation; explosive $\\mathrm{H_2/Cl_2}$ mixtures; corrosive chemical burns |'
  },
  {
    id: 'u17-act-3',
    title: 'Industrial Chemical Manufacture — Comparative Synthesis Matrix',
    type: 'Comprehensive Classroom Discussion Table',
    aim: 'Create a comprehensive reference matrix comparing the 5 major commercial chemicals across principles, procedures, and health/environmental hazards.',
    procedure: [
      'Compile balanced chemical equations, optimal reaction conditions, and catalytic mechanisms for Ammonia, Nitric acid, Sulphuric acid, Sodium carbonate, and Sodium hydroxide.',
      'Detail key unit procedures for each process.',
      'Summarize occupational toxicity and ecological hazards.'
    ],
    observations:
      '| Product | Process Name | Raw Materials | Principle & Balanced Equation | Operating Conditions & Catalyst | By-products & Waste Management |\n' +
      '| :--- | :--- | :--- | :--- | :--- | :--- |\n' +
      '| **Ammonia ($\\mathrm{NH_3}$)** | Haber-Bosch Process | Atmospheric $\\mathrm{N_2}$, Steam-reformed $\\mathrm{H_2}$ | $\\mathrm{N_2(g) + 3H_2(g) \\rightleftharpoons 2NH_3(g)} \\quad (\\Delta H = -92.4\\ \\text{kJ/mol})$ | $450 - 500\\ ^\\circ\\text{C}$, $200 - 900\\ \\text{atm}$, porous $\\mathrm{Fe}$ catalyst promoted with $\\mathrm{Al_2O_3/K_2O}$ | Zero net chemical byproduct; unreacted $\\mathrm{N_2/H_2}$ recycled (>98% yield) |\n' +
      '| **Nitric Acid ($\\mathrm{HNO_3}$)** | Ostwald\'s Dilution Process | Anhydrous $\\mathrm{NH_3}$, Compressed atmospheric air, Water | $4\\mathrm{NH_3 + 5O_2 \\rightarrow 4NO + 6H_2O}$; $2\\mathrm{NO + O_2 \\rightarrow 2NO_2}$; $4\\mathrm{NO_2 + 2H_2O + O_2 \\rightarrow 4HNO_3}$ | $800 - 850\\ ^\\circ\\text{C}$, $5 - 10\\ \\text{atm}$, $\\mathrm{Pt-Rh}$ wire gauze catalyst | Toxic $\\mathrm{NO_x}$ tail gases neutralized via selective catalytic reduction (SCR) |\n' +
      '| **Sulphuric Acid ($\\mathrm{H_2SO_4}$)** | Contact Process (DCDA) | Elemental $\\mathrm{S}$ or Iron pyrites ($\\mathrm{FeS_2}$), Air, $98\\%\\ \\mathrm{H_2SO_4}$ | $2\\mathrm{SO_2 + O_2 \\rightleftharpoons 2SO_3}$; $\\mathrm{SO_3 + H_2SO_4 \\rightarrow H_2S_2O_7}$; $\\mathrm{H_2S_2O_7 + H_2O \\rightarrow 2H_2SO_4}$ | $450\\ ^\\circ\\text{C}$, $1 - 2\\ \\text{atm}$, Vanadium pentoxide ($\\mathrm{V_2O_5}$) catalyst | Fugitive $\\mathrm{SO_2}$ scrubbed with lime slurry to produce gypsum ($\\mathrm{CaSO_4}$) |\n' +
      '| **Sodium Carbonate ($\\mathrm{Na_2CO_3}$)** | Solvay (Ammonia-Soda) Process | Saturated brine ($\\mathrm{NaCl}$), Limestone ($\\mathrm{CaCO_3}$), Ammonia ($\\mathrm{NH_3}$) | $\\mathrm{NaCl + NH_3 + CO_2 + H_2O \\rightarrow NaHCO_3 \\downarrow + NH_4Cl}$; $2\\mathrm{NaHCO_3 \\xrightarrow{\\Delta} Na_2CO_3 + CO_2 + H_2O}$ | $30 - 35\\ ^\\circ\\text{C}$ carbonation, $180 - 200\\ ^\\circ\\text{C}$ calcination, lime kiln $900 - 1000\\ ^\\circ\\text{C}$ | Waste calcium chloride ($\\mathrm{CaCl_2}$) solution purified for road de-icing/dust suppression |\n' +
      '| **Sodium Hydroxide ($\\mathrm{NaOH}$)** | Chlor-Alkali Diaphragm Cell | Saturated sodium chloride brine ($\\mathrm{NaCl}$), Softened water | $2\\mathrm{NaCl + 2H_2O \\xrightarrow{\\text{electrolysis}} 2NaOH + Cl_2 \\uparrow + H_2 \\uparrow}$ | $3.0 - 3.5\\ \\text{V}$ DC voltage, $80 - 90\\ ^\\circ\\text{C}$, DSA $\\mathrm{RuO_2/TiO_2}$ anode | Valuable co-products: pure $\\mathrm{Cl_2}$ and $\\mathrm{H_2}$ compressed for market sales |'
  }
];

export const CHEMISTRY_UNIT17_IMPORTANT: ChemistryUnit17Question[] = [
  {
    id: 'u17-imp-1',
    sourceId: 'chem-u17-imp-1',
    question:
      'Explain Le Chatelier’s principle as applied to the Haber process for ammonia synthesis. Why is an optimum temperature of 450–500 °C used instead of a very low temperature?',
    answer:
      'The Haber reaction is: $\\mathrm{N_2(g) + 3H_2(g) \\rightleftharpoons 2NH_3(g)} \\quad \\Delta H = -92.4\\ \\text{kJ}$.\n- **Pressure:** Because $4\\ \\text{volumes}$ of reactants produce $2\\ \\text{volumes}$ of ammonia, increasing pressure shifts equilibrium toward product formation. Pressures of $200 - 900\\ \\text{atm}$ are maintained.\n- **Temperature:** Because the reaction is exothermic, low temperature thermodynamically favors higher equilibrium ammonia concentrations. However, at low temperatures, molecules have insufficient kinetic energy to overcome activation energy, making the reaction rate too sluggish for commercial operation.\n- **Optimum Temperature:** $450 - 500\\ ^\\circ\\text{C}$ is chosen as an optimum compromise that yields a sufficiently rapid rate of reaction in the presence of an iron catalyst while still preserving an acceptable $15 - 20\\%$ single-pass equilibrium yield.',
    important: true
  },
  {
    id: 'u17-imp-2',
    sourceId: 'chem-u17-imp-2',
    question:
      'Why is sulphur trioxide dissolved in 98% concentrated sulphuric acid instead of water in the Contact Process?',
    answer:
      'When sulphur trioxide gas is dissolved directly in water ($\\mathrm{SO_3 + H_2O \\rightarrow H_2SO_4}$), the reaction is violently exothermic. The enormous heat of reaction instantly vaporizes the water into steam, which disperses the newly formed sulphuric acid into a dense, fine aerosol mist of micro-droplets. This acid fog cannot be condensed or absorbed by ordinary scrubbers and escapes directly into the air, creating severe toxic air pollution and wasting product.\n\nIn contrast, absorbing $\\mathrm{SO_3}$ in $98\\%\\ \\mathrm{H_2SO_4}$ forms **Oleum** ($\\mathrm{H_2S_2O_7}$) smoothly and non-violently without steam or mist formation. Oleum can then be safely and quantitatively diluted with calculated water to yield commercial $98\\%\\ \\mathrm{H_2SO_4}$.',
    important: true
  },
  {
    id: 'u17-imp-3',
    sourceId: 'chem-u17-imp-3',
    question:
      'Why cannot potassium carbonate (K2CO3) be manufactured by the Solvay process?',
    answer:
      'In the Solvay process, the separation of sodium depends on the low solubility and precipitation of sodium bicarbonate when carbon dioxide is bubbled through ammoniated brine:\n$$\\mathrm{NaCl + NH_4HCO_3 \\rightleftharpoons NaHCO_3 \\downarrow + NH_4Cl}$$\n\nIf potassium chloride ($\\mathrm{KCl}$) is substituted to make potassium carbonate:\n$$\\mathrm{KCl + NH_4HCO_3 \\rightleftharpoons KHCO_3 + NH_4Cl}$$\n\nPotassium bicarbonate ($\\mathrm{KHCO_3}$) is **highly soluble in water** even at low temperatures and does not precipitate out. Because $\\mathrm{KHCO_3}$ cannot be separated from dissolved $\\mathrm{NH_4Cl}$ by filtration, calcination to $\\mathrm{K_2CO_3}$ is impossible. Potassium carbonate must instead be manufactured via the Leblanc process or by reacting electrolytic potassium hydroxide with carbon dioxide ($2\\mathrm{KOH + CO_2 \\rightarrow K_2CO_3 + H_2O}$).',
    important: true
  },
  {
    id: 'u17-imp-4',
    sourceId: 'chem-u17-imp-4',
    question:
      'What is Biuret? How is it formed during urea manufacture and what is its maximum permissible limit in agricultural fertilizer?',
    answer:
      '**Biuret** (Carbamylurea, $\\mathrm{NH_2-CO-NH-CO-NH_2}$) is an organic byproduct formed during urea manufacturing when molten urea is exposed to temperatures exceeding $130\\ ^\\circ\\text{C}$ in the evaporator or concentrator:\n$$2\\mathrm{NH_2CONH_2} \\xrightarrow{>130^\\circ\\text{C}} \\mathrm{NH_2-CO-NH-CO-NH_2} + \\mathrm{NH_3} \\uparrow$$\n\n- **Agricultural Toxicity:** Biuret acts as a severe phytotoxin. It disrupts protein synthesis in seeds, inhibits seedling root establishment, and causes chlorotic yellowing on the leaf margins of citrus and grain crops.\n- **Permissible Limit:** International fertilizer regulations mandate that agricultural-grade urea must have a **biuret concentration of less than 1.0%** ($<1.0\\%$), and foliar spray fertilizers must keep it strictly below $0.25\\%$.',
    important: true
  },
  {
    id: 'u17-imp-5',
    sourceId: 'chem-u17-imp-5',
    question:
      'What are the roles of the titanium anode, perforated steel cathode, and porous diaphragm in the Chlor-Alkali diaphragm cell?',
    answer:
      '1. **Dimensionally Stable Titanium Anode (DSA):** Coated with ruthenium-titanium oxide ($\\mathrm{RuO_2/TiO_2}$), it provides a durable, corrosion-resistant electrocatalyst that selectively oxidizes chloride ions to chlorine gas ($2\\mathrm{Cl^- \\rightarrow Cl_2 \\uparrow + 2e^-}$) while resisting corrosive nascent chlorine.\n2. **Perforated Steel Cathode:** Provides a large surface area for the reduction of water protons to hydrogen gas ($2\\mathrm{H_2O + 2e^- \\rightarrow H_2 \\uparrow + 2OH^-}$) and collects descending caustic soda liquor.\n3. **Porous Diaphragm:** Made of asbestos or fluoropolymer fibers, it prevents dangerous explosive mixing of $\\mathrm{Cl_2}$ and $\\mathrm{H_2}$ gases and maintains unidirectional brine flow from anode to cathode, stopping $\\mathrm{OH^-}$ ions from diffusing back to the anode where they would react to form hypochlorite impurities.',
    important: true
  },
  {
    id: 'u17-imp-6',
    sourceId: 'chem-u17-imp-6',
    question:
      'Differentiate between Single Superphosphate (SSP) and Triple Superphosphate (TSP) based on starting materials, chemical composition, and phosphate content.',
    answer:
      '| Feature | Single Superphosphate (SSP) | Triple Superphosphate (TSP) |\n| :--- | :--- | :--- |\n| **Starting Acid** | Rock phosphate treated with concentrated Sulphuric acid ($\\mathrm{H_2SO_4}$) | Rock phosphate treated with concentrated Phosphoric acid ($\\mathrm{H_3PO_4}$) |\n| **Chemical Formula** | $\\mathrm{Ca(H_2PO_4)_2 \\cdot H_2O + 2CaSO_4 \\cdot 2H_2O}$ | $3\\mathrm{Ca(H_2PO_4)_2 \\cdot H_2O}$ |\n| **Calcium Sulphate (Gypsum)** | Contains $\\sim 50\\%$ insoluble gypsum as an inert diluent | Completely free of calcium sulphate |\n| **Available Phosphate (P2O5)** | $16 - 18\\%\\ \\mathrm{P_2O_5}$ | $46 - 48\\%\\ \\mathrm{P_2O_5}$ (nearly triple the strength of SSP) |',
    important: true
  }
];
