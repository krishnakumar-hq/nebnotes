// Grade 11 Chemistry Unit 10: Chemistry of Metals
// Fully source-verified against CDC Grade 11 Chemistry Textbook (2024), pages 463–523

export type ChemistryUnit10Module = 'notes' | 'numericals' | 'exercises' | 'important';

export const CHEMISTRY_UNIT10_SOURCE_AUDIT = {
  source: 'Chemistry, Grade 11, Curriculum Development Centre (CDC), first edition (2024)',
  printedPages: '463–523',
  pdfPages: '1–61',
  scope: [
    '10.1 Metals and Metallurgical Process: Types of metallurgy (pyro-, electro-, hydrometallurgy), Minerals & Ores, Matrix/Gangue, Flux & Slag, Dressing & Concentration (Gravity separation, Froth floatation, Magnetic separation, Leaching), Preliminary heat treatments (Roasting vs Calcination), Smelting & Reduction, Refining methods (Liquation, Distillation, Poling, Electrolytic refining)',
    '10.2 Alkali Metals: Group 1 characteristics, occurrence, flame test colors, reactions with air, water, hydrogen, halogens, ammonia; Extraction of sodium by Down\'s process, reactions & uses; Compounds: Sodium hydroxide (Caustic soda) and Sodium carbonate (Washing soda / Soda ash)',
    '10.3 Alkaline Earth Metals: Group 2 characteristics, diagonal relationship, flame tests; Important compounds: Quicklime (CaO), Bleaching powder (CaOCl2), Magnesia (MgO), Plaster of Paris (CaSO4·½H2O), Epsom salt (MgSO4·7H2O); Trends: Solubility of hydroxides, carbonates, sulphates based on lattice vs hydration enthalpy; Thermal stability of carbonates and nitrates based on cation polarizing power (Fajan\'s rule)'
  ],
  totalMcqs: 41,
  totalShortQuestions: 31,
  totalLongQuestions: 10,
  totalActivities: 10,
  totalWorkedExamples: 6
};

export interface ChemistryUnit10Section {
  id: string;
  number: string;
  title: string;
  learningOutcomes: string[];
  content: string;
}

export const CHEMISTRY_UNIT10_NOTES: ChemistryUnit10Section[] = [
  {
    id: 'metals-and-metallurgy',
    number: '10.1',
    title: 'Metals and Metallurgical Process',
    learningOutcomes: [
      'Define metallurgy and classify into pyrometallurgy, electrometallurgy, and hydrometallurgy',
      'Distinguish between minerals and ores with standard examples and justify why all ores are minerals but not all minerals are ores',
      'Explain matrix/gangue, acidic flux, basic flux, and neutral slag formation with balanced equations',
      'Describe the crushing and pulverization of ores using jaw crushers and ball mills',
      'Explain concentration methods: gravity separation, froth floatation (collectors and frothers), magnetic separation, and chemical leaching',
      'Compare calcination and roasting in a reverberatory furnace with specific chemical equations',
      'Describe reduction methods: carbon smelting in blast furnace, alumino-thermic process (Goldschmidt), self-reduction, and electrochemical reduction',
      'Detail metal refining methods: liquation, distillation, poling (for copper), and electrolytic refining'
    ],
    content: `### 10.1.1 Metallurgy and Its Branches

**Metallurgy** is the branch of science and technology concerned with the economical, large-scale extraction of metals from their naturally occurring ores and their subsequent purification and tailoring for practical use.

Based on the principle and driving energy utilized for reduction, metallurgy is classified into three primary types:

1. **Pyrometallurgy:**
   * Extraction of metals by the application of intense thermal energy (high temperature) using chemical reducing agents such as carbon (coke, charcoal) or carbon monoxide ($\\mathrm{CO}$).
   * Commonly employed for moderately electropositive metals in the middle of the electrochemical activity series: Iron ($\\mathrm{Fe}$), Copper ($\\mathrm{Cu}$), Zinc ($\\mathrm{Zn}$), Lead ($\\mathrm{Pb}$), and Tin ($\\mathrm{Sn}$).
   * Key thermal operations include calcination, roasting, and smelting carried out in furnaces like blast furnaces and reverberatory furnaces.

2. **Hydrometallurgy:**
   * Extraction of metals involving wet chemical processes in aqueous solution. The crushed ore is dissolved using a suitable chemical lixiviant (selective solvent such as aqueous $\\mathrm{NaCN}$, $\\mathrm{H_2SO_4}$, or $\\mathrm{NH_3}$) to form a soluble metal complex, leaving insoluble gangue impurities behind. The dissolved metal is subsequently precipitated/recovered by adding a more electropositive, less expensive displacement metal.
   * Prominently used for noble and low-reactivity metals like Gold ($\\mathrm{Au}$) and Silver ($\\mathrm{Ag}$) via the MacArthur-Forrest cyanide process:
     $$4\\mathrm{Ag} + 8\\mathrm{NaCN} + 2\\mathrm{H_2O} + \\mathrm{O_2} \\rightarrow 4\\mathrm{Na[Ag(CN)_2]} + 4\\mathrm{NaOH}$$
     $$2\\mathrm{Na[Ag(CN)_2]} + \\mathrm{Zn} \\rightarrow \\mathrm{Na_2[Zn(CN)_4]} + 2\\mathrm{Ag}\\downarrow$$

3. **Electrometallurgy:**
   * Extraction and reduction of highly electropositive metals through the electrolysis of their molten (fused) anhydrous salts or oxides.
   * Essential for highly active metals situated at the top of the electrochemical series (Group 1 and Group 2 metals, plus Aluminium) whose oxides/halides cannot be reduced by carbon because they form stable carbides at high temperatures and have higher affinity for oxygen/halogens than carbon:
     * Sodium ($\\mathrm{Na}$) extracted by electrolysis of fused $\\mathrm{NaCl}$ in Down's cell.
     * Potassium ($\\mathrm{K}$), Magnesium ($\\mathrm{Mg}$), Calcium ($\\mathrm{Ca}$), and Aluminium ($\\mathrm{Al}$ via the Hall-Héroult process).

---

### 10.1.2 Minerals, Ores, and Metalloids

* **Minerals:**
  Naturally occurring inorganic chemical substances having definite crystalline compositions found in the earth's crust, in which metals exist either in the native (free) elemental state or combined as oxides, sulphides, carbonates, halides, or silicates.
* **Ores:**
  Those specific minerals from which one or more valuable metals can be extracted **conveniently, safely, and economically on a commercial scale**.
  * **Axiom:** *"All ores are minerals, but all minerals are not ores."*
    * For example, both clay ($\\mathrm{Al_2O_3 \\cdot 2SiO_2 \\cdot 2H_2O}$) and bauxite ($\\mathrm{Al_2O_3 \\cdot 2H_2O}$) are minerals of aluminium. However, aluminium can only be profitably extracted on an industrial scale from bauxite. Hence, bauxite is an ore of aluminium, whereas clay remains merely a mineral.
    * Haematite ($\\mathrm{Fe_2O_3}$) is an ore of iron; iron pyrites ($\\mathrm{FeS_2}$), despite containing high iron content, is not an ore of iron because high sulphur contamination makes the extracted iron brittle and unworkable.

* **Important Ores of Commercial Metals:**

| Metal | Ore Name | Chemical Formula | Type |
| :--- | :--- | :--- | :--- |
| Iron (Fe) | Haematite (Red) | $\\mathrm{Fe_2O_3}$ | Oxide |
| Iron (Fe) | Magnetite (Magnetic) | $\\mathrm{Fe_3O_4}$ | Mixed Oxide |
| Iron (Fe) | Limonite (Brown) | $\\mathrm{Fe_2O_3 \\cdot 3H_2O}$ | Hydrated Oxide |
| Iron (Fe) | Siderite | $\\mathrm{FeCO_3}$ | Carbonate |
| Copper (Cu) | Copper Pyrites (Chalcopyrite) | $\\mathrm{CuFeS_2}$ | Double Sulphide |
| Copper (Cu) | Chalcocite (Copper glance) | $\\mathrm{Cu_2S}$ | Sulphide |
| Copper (Cu) | Cuprite (Ruby copper) | $\\mathrm{Cu_2O}$ | Oxide |
| Copper (Cu) | Malachite (Green) | $\\mathrm{CuCO_3 \\cdot Cu(OH)_2}$ | Basic Carbonate |
| Zinc (Zn) | Zinc Blende (Sphalerite) | $\\mathrm{ZnS}$ | Sulphide |
| Zinc (Zn) | Calamine | $\\mathrm{ZnCO_3}$ | Carbonate |
| Zinc (Zn) | Zincite | $\\mathrm{ZnO}$ | Oxide |
| Lead (Pb) | Galena | $\\mathrm{PbS}$ | Sulphide |
| Lead (Pb) | Cerussite | $\\mathrm{PbCO_3}$ | Carbonate |
| Silver (Ag) | Argentite (Silver glance) | $\\mathrm{Ag_2S}$ | Sulphide |
| Silver (Ag) | Horn Silver | $\\mathrm{AgCl}$ | Halide |

* **Metalloids:**
  Elements that exhibit intermediate chemical and physical characteristics between typical electropositive metals and electronegative non-metals. They behave as semi-conductors with amphoteric oxides.
  * Prominent examples: Silicon ($\\mathrm{Si}$), Germanium ($\\mathrm{Ge}$), Arsenic ($\\mathrm{As}$), Antimony ($\\mathrm{Sb}$), Tellurium ($\\mathrm{Te}$), and Polonium ($\\mathrm{Po}$).

* **Alloys and Amalgams:**
  * **Alloy:** A homogeneous solid solution or intermetallic mixture consisting of two or more metals (or a metal and a non-metal like carbon) prepared by melting the constituents together. Alloys are manufactured to improve mechanical tensile strength, prevent atmospheric corrosion, increase hardness, alter melting points, and lower electrical conductivity.
    * *Brass:* $\\mathrm{Cu}$ ($60\\text{--}80\\%$) + $\\mathrm{Zn}$ ($20\\text{--}40\\%$) [corrosion resistant, musical instruments].
    * *Bronze:* $\\mathrm{Cu}$ ($80\\text{--}90\\%$) + $\\mathrm{Sn}$ ($10\\text{--}20\\%$) [statues, medals, coins].
    * *Stainless Steel:* $\\mathrm{Fe}$ ($74\\%$) + $\\mathrm{Cr}$ ($18\\%$) + $\\mathrm{Ni}$ ($8\\%$) + $\\mathrm{C}$ ($0.1\\text{--}0.2\\%$).
  * **Amalgam:** An alloy of mercury ($\\mathrm{Hg}$) with one or more other metals (e.g., sodium amalgam $\\mathrm{Na/Hg}$ used as a mild reducing agent; dental amalgam of $\\mathrm{Ag-Sn-Hg}$ used for tooth fillings). Note that iron ($\\mathrm{Fe}$), platinum ($\\mathrm{Pt}$), and tungsten ($\\mathrm{W}$) do not form amalgams and can be stored in mercury containers.

---

### 10.1.3 Gangue, Matrix, Flux, and Slag

* **Gangue (Matrix):**
  The unwanted, commercially non-valuable rocky, earthy, siliceous, or clayey impurities associated with the mined mineral in the ore deposit (e.g., $\\mathrm{SiO_2}$, $\\mathrm{Al_2O_3}$, $\\mathrm{Fe_2O_3}$).
* **Flux:**
  A chemical substance intentionally added to the furnace charge during smelting to chemically react with the infusible gangue impurities present in the roasted or calcinated ore, converting them into an easily fusible, low-density molten liquid known as **slag**.
  * **Acidic Flux:** Used when the gangue is basic in nature (e.g., $\\mathrm{CaO}$, $\\mathrm{FeO}$). Typical acidic fluxes are silica ($\\mathrm{SiO_2}$) and borax ($\\mathrm{Na_2B_4O_7 \\cdot 10H_2O}$):
    $$\\mathrm{FeO(s)} + \\mathrm{SiO_2(s)} \\rightarrow \\mathrm{FeSiO_3(l)}\\quad \\text{(fusible ferrous silicate slag)}$$
  * **Basic Flux:** Used when the gangue is acidic (e.g., excess $\\mathrm{SiO_2}$, $\\mathrm{P_2O_5}$). Typical basic fluxes are limestone ($\\mathrm{CaCO_3}$), quicklime ($\\mathrm{CaO}$), and magnesite/dolomite ($\\mathrm{MgCO_3}$):
    $$\\mathrm{CaCO_3} \\xrightarrow{\\Delta} \\mathrm{CaO} + \\mathrm{CO_2\\uparrow}$$
    $$\\mathrm{CaO(s)} + \\mathrm{SiO_2(s)} \\rightarrow \\mathrm{CaSiO_3(l)}\\quad \\text{(fusible calcium silicate slag)}$$
* **Slag:**
  The easily fusible, light, molten glassy chemical product formed by the union of flux with the gangue during smelting:
  $$\\boxed{\\text{Gangue (Matrix)} + \\text{Flux} \\xrightarrow{\\Delta} \\text{Slag}}$$
  * Because slag is substantially lighter (lower density) than molten metal and completely immiscible with it, it floats as a separate top layer on the molten metal in the furnace hearth. This serves two vital roles:
    1. It enables convenient separate tapping through the upper slag hole.
    2. It covers the surface of the molten metal, protecting it from re-oxidation by the blast of incoming hot air.

---

### 10.1.4 Major Metallurgical Operations (Steps in Metal Extraction)

The sequential stages involved in the extraction of a pure metal from its crude mined ore are:

$$\\text{Crude Ore} \\xrightarrow{\\text{Crushing}} \\text{Pulverized Ore} \\xrightarrow{\\text{Concentration}} \\text{Enriched Ore} \\xrightarrow{\\text{Calcination/Roasting}} \\text{Metal Oxide} \\xrightarrow{\\text{Smelting/Reduction}} \\text{Crude Metal} \\xrightarrow{\\text{Refining}} \\text{Pure Metal}$$

#### 1. Crushing and Pulverization (Ore Dressing):
* Mined ores occur in gigantic, compact boulders. They are broken into small gravel chunks in mechanical **jaw crushers**.
* The gravel is then reduced to a fine powder (pulverized) in rotating cylindrical **ball mills** or stamp mills containing steel or iron balls.

#### 2. Concentration of Ore (Beneficiation):
Removal of stony and earthy gangue to enrich the percentage of metal in the ore.
* **Gravity Separation (Hydraulic Washing):**
  * *Principle:* Based on the difference in specific gravities (densities) of the heavy metallic ore particles and lighter gangue particles.
  * The pulverized ore is spread onto vibrating corrugated tables (Wilfley tables) or passed through an upward stream of running water in hydraulic classifiers. The heavier ore settles down, while light gangue particles are washed away.
  * Applied to heavy oxide and carbonate ores (e.g., haematite $\\mathrm{Fe_2O_3}$, tinstone $\\mathrm{SnO_2}$, native gold).
* **Froth Floatation Process:**
  * *Principle:* Based on the differential wetting characteristics of ore and gangue particles. Sulphide ore particles are preferentially wetted by non-polar oil, whereas gangue particles are preferentially wetted by polar water.
  * Developed specifically for **sulphide ores** (e.g., zinc blende $\\mathrm{ZnS}$, copper pyrites $\\mathrm{CuFeS_2}$, galena $\\mathrm{PbS}$).
  * *Reagents Used:*
    * *Frother:* Pine oil, camphor oil, eucalyptus oil (produces stable, durable froth).
    * *Collector:* Sodium ethyl xanthate ($\\mathrm{C_2H_5OCS_2Na}$) or potassium amyl xanthate (chemisorbs onto sulphide grains to render their surface strongly hydrophobic/water-repellent).
    * *Froth Stabilizer:* Aniline, cresol (prolongs froth existence so it does not collapse before skimming).
    * *Depressants:* Added to separate two sulphide ores present in the same mix (e.g., $\\mathrm{NaCN}$ acts as a depressant for $\\mathrm{ZnS}$ by forming soluble complex $\\mathrm{Na_2[Zn(CN)_4]}$, allowing galena $\\mathrm{PbS}$ to float alone).
  * Compressed air is bubbled through the agitated pulp; the oil-coated sulphide particles adhere to rising air bubbles, forming a frothy surface layer that is skimmed off, filtered, and dried.
* **Magnetic Separation:**
  * *Principle:* Differences in magnetic susceptibility between the ore and gangue.
  * Pulverized material travels along a conveyor belt moving over two pulleys, one of which houses a powerful electromagnet. Magnetic particles are attracted and fall into a bin directly under the roller, while non-magnetic gangue drops tangential into a further bin.
  * Used to separate magnetic tinstone ($\\mathrm{SnO_2}$) from wolframite ($\\mathrm{FeWO_4 \\cdot MnWO_4}$), or haematite from silica.
* **Chemical Leaching (Hydrometallurgical Beneficiation):**
  * *Principle:* Selective chemical dissolution of the ore mineral in an acid, base, or complexing lixiviant, leaving gangue unaffected.
  * Bauxite leaching via Baeyer's process:
    $$\\mathrm{Al_2O_3 \\cdot 2H_2O} + 2\\mathrm{NaOH} \\xrightarrow{150\\text{--}200^\\circ\\mathrm{C}} 2\\mathrm{NaAlO_2} + 3\\mathrm{H_2O}$$
  * MacArthur-Forrest cyanide leaching of native gold and silver.

#### 3. Preliminary Thermal Treatment: Calcination vs. Roasting
The concentrated ore is converted into anhydrous, porous metal oxide for convenient reduction:

| Property / Feature | **Calcination** | **Roasting** |
| :--- | :--- | :--- |
| **Atmospheric Condition** | Heated in the **absence** or highly restricted supply of air. | Heated in the **regular, excess presence** of atmospheric air/oxygen. |
| **Applicable Ore Types** | Hydrated oxides, hydroxides, and **carbonate ores**. | Primarily **sulphide ores** ($\\mathrm{ZnS}$, $\\mathrm{Cu_2S}$, $\\mathrm{PbS}$). |
| **Temperature Target** | Below the fusion (melting) point of the ore. | Below the melting point, but sufficient to cause exothermic oxidation. |
| **Primary Reactions** | Thermal decomposition; expulsion of $\\mathrm{CO_2}$ and chemically bound $\\mathrm{H_2O}$:\n$$\\mathrm{ZnCO_3} \\xrightarrow{\\Delta} \\mathrm{ZnO} + \\mathrm{CO_2\\uparrow}$$\n$$\\mathrm{CaCO_3} \\xrightarrow{\\Delta} \\mathrm{CaO} + \\mathrm{CO_2\\uparrow}$$\n$$\\mathrm{Fe_2O_3 \\cdot 3H_2O} \\xrightarrow{\\Delta} \\mathrm{Fe_2O_3} + 3\\mathrm{H_2O\\uparrow}$$ | Oxidation of metal sulphides to oxides; conversion of volatile impurities:\n$$2\\mathrm{ZnS} + 3\\mathrm{O_2} \\xrightarrow{\\Delta} 2\\mathrm{ZnO} + 2\\mathrm{SO_2\\uparrow}$$\n$$2\\mathrm{Cu_2S} + 3\\mathrm{O_2} \\xrightarrow{\\Delta} 2\\mathrm{Cu_2O} + 2\\mathrm{SO_2\\uparrow}$$\n$$2\\mathrm{PbS} + 3\\mathrm{O_2} \\xrightarrow{\\Delta} 2\\mathrm{PbO} + 2\\mathrm{SO_2\\uparrow}$$ |
| **Elimination of Impurities** | Volatilization of organic matter and moisture. | Volatile oxides of $\\mathrm{S}$ ($\\mathrm{SO_2}$), $\\mathrm{As}$ ($\\mathrm{As_2O_3}$), $\\mathrm{Sb}$ ($\\mathrm{Sb_2O_3}$) are expelled. |
| **Furnace Used** | Reverberatory furnace, vertical shaft kiln. | Reverberatory furnace, multiple-hearth roaster. |

#### 4. Reduction of Metal Oxides to Crude Free Metal:
* **Carbon Smelting (Carbon Reduction):**
  * The calcinated/roasted oxide is mixed with coke (carbon) and flux, and melted at temperatures exceeding the metal's melting point in a **blast furnace** or reverberatory furnace:
    $$\\mathrm{Fe_2O_3} + 3\\mathrm{CO} \\xrightarrow{600\\text{--}900^\\circ\\mathrm{C}} 2\\mathrm{Fe} + 3\\mathrm{CO_2\\uparrow}$$
    $$\\mathrm{ZnO} + \\mathrm{C} \\xrightarrow{1100^\\circ\\mathrm{C}} \\mathrm{Zn} + \\mathrm{CO\\uparrow}$$
* **Alumino-Thermic Process (Goldschmidt Thermite):**
  * Highly refractory metal oxides with high heats of formation ($\\mathrm{Cr_2O_3}$, $\\mathrm{Mn_3O_4}$) cannot be reduced by carbon because carbon forms stable metal carbides ($\\mathrm{Cr_3C_2}$). They are mixed with aluminium powder (thermite mixture, ratio $3:1$) in a fireclay crucible with a barium peroxide ignition fuse:
    $$\\mathrm{Cr_2O_3} + 2\\mathrm{Al} \\rightarrow 2\\mathrm{Cr(l)} + \\mathrm{Al_2O_3(s)} + \\Delta H\\quad (\\text{temperature reaches } 3000^\\circ\\mathrm{C})$$
* **Self-Reduction (Auto-Reduction):**
  * Occurs in copper and lead extraction without external reducing agents. Partial roasting converts a portion of sulphide to oxide, which subsequently reacts at higher temperatures with unroasted sulphide to yield metal:
    $$2\\mathrm{Cu_2O} + \\mathrm{Cu_2S} \\xrightarrow{\\Delta} 6\\mathrm{Cu} + \\mathrm{SO_2\\uparrow}$$
    $$2\\mathrm{PbO} + \\mathrm{PbS} \\xrightarrow{\\Delta} 3\\mathrm{Pb} + \\mathrm{SO_2\\uparrow}$$
* **Electrochemical Reduction:**
  * For active metals (Group 1, Group 2, $\\mathrm{Al}$) using molten salt electrolysis.

---

### 10.1.5 Metal Refining Techniques

Crude metals extracted from furnaces contain dissolved gases, slag particles, unreduced oxides, and foreign metals. They are refined by:

1. **Liquation:**
   * *Principle:* Exploits a marked difference between the low melting point of the metal and the substantially higher melting point of its impurities.
   * Applied to metals with low melting points such as Tin ($\\mathrm{Sn}$, m.p. $232^\\circ\\mathrm{C}$), Lead ($\\mathrm{Pb}$, m.p. $327^\\circ\\mathrm{C}$), and Bismuth ($\\mathrm{Bi}$). The crude metal is placed on the sloping hearth of a reverberatory furnace heated gently above its melting point. The molten pure metal flows down into a receiving pot, leaving infusible dross/impurities behind on the hearth.

2. **Distillation:**
   * *Principle:* Difference in boiling points between volatile metals and non-volatile impurities.
   * Applied to low boiling point volatile metals: Zinc ($\\mathrm{Zn}$, b.p. $907^\\circ\\mathrm{C}$), Cadmium ($\\mathrm{Cd}$, b.p. $767^\\circ\\mathrm{C}$), and Mercury ($\\mathrm{Hg}$, b.p. $357^\\circ\\mathrm{C}$). The crude metal is vaporized in an airtight retort and the vapors are condensed into pure metal.

3. **Poling:**
   * *Principle:* Reduction of dissolved metal oxide impurities back to free metal by volatile reducing hydrocarbons evolved from freshly cut green wood.
   * Extensively applied in refining crude blister copper containing cuprous oxide ($\\mathrm{Cu_2O}$), and tin containing stannic oxide ($\\mathrm{SnO_2}$).
   * The molten copper in a reverberatory furnace is vigorously stirred with poles of green, unseasoned wood. The heat pyrolyzes organic matter in the wood, liberating methane ($\\mathrm{CH_4}$) and other reducing gases that reduce cuprous oxide:
     $$3\\mathrm{Cu_2O} + \\mathrm{CH_4} \\rightarrow 6\\mathrm{Cu} + \\mathrm{CO} + 2\\mathrm{H_2O\\uparrow}$$

4. **Electrolytic Refining:**
   * *Principle:* Electrochemical migration where the impure metal forms the dissolving **anode**, a thin sheet of pure metal forms the **cathode**, and an acidified aqueous salt solution of the metal serves as the electrolyte.
   * Outstandingly high purity ($>99.99\\%$) obtained for Copper ($\\mathrm{Cu}$), Silver ($\\mathrm{Ag}$), Gold ($\\mathrm{Au}$), and Nickel ($\\mathrm{Ni}$).
   * *Refining of Blister Copper:*
     * *Anode:* Thick slabs of impure blister copper ($98\\%$ pure).
     * *Cathode:* Thin sheets of pure electrolytic copper coated with graphite.
     * *Electrolyte:* $15\\%\\ \\mathrm{CuSO_4}$ acidified with $5\\%\\ \\mathrm{H_2SO_4}$.
     * *Electrode Reactions:*
       $$\\text{Anode (Oxidation): } \\mathrm{Cu(s) \\rightarrow Cu^{2+}(aq) + 2e^-}$$
       $$\\text{Cathode (Reduction): } \\mathrm{Cu^{2+}(aq) + 2e^- \\rightarrow Cu(s)}$$
     * Highly electropositive impurities ($\\mathrm{Fe, Zn, Ni}$) dissolve into the electrolyte as cations without depositing at the cathode, while noble impurities ($\\mathrm{Ag, Au, Pt}$) do not oxidize and collect below the anode as valuable **anode mud (anode sludge)**.`
  },
  {
    id: 'alkali-metals',
    number: '10.2',
    title: 'Alkali Metals (Group 1 / IA)',
    learningOutcomes: [
      'Detail general periodic characteristics: electronic configuration (ns1), low ionization enthalpy, large atomic radii, soft nature, and high electropositivity',
      'Explain flame test coloration mechanisms (Li crimson, Na persistent yellow, K lilac/violet, Rb red-violet, Cs sky blue)',
      'Explain reactions with atmospheric oxygen to form normal oxides, peroxides, and superoxides',
      'Describe reactions with water, hydrogen, halogens, and the deep blue conducting solutions in liquid ammonia',
      'Detail the commercial extraction of metallic sodium by Down\'s process with full cell construction, reactions, and the role of CaCl2',
      'Describe the manufacture, properties, and reactions of caustic soda (NaOH) and soda ash / washing soda (Na2CO3)'
    ],
    content: `### 10.2.1 General Characteristics of Alkali Metals

Alkali metals occupy **Group 1 (IA)** of the periodic table: Lithium ($\\mathrm{_3Li}$), Sodium ($\\mathrm{_{11}Na}$), Potassium ($\\mathrm{_{19}K}$), Rubidium ($\\mathrm{_{37}Rb}$), Caesium ($\\mathrm{_{55}Cs}$), and radioactive Francium ($\\mathrm{_{87}Fr}$).

* **Valence Electronic Configuration:**
  All alkali metals possess one single valence electron in their outermost s-subshell: $[\\text{Noble Gas}]\\ ns^1$.
  * Lithium: $[\\mathrm{He}]\\ 2s^1$
  * Sodium: $[\\mathrm{Ne}]\\ 3s^1$
  * Potassium: $[\\mathrm{Ar}]\\ 4s^1$
  * Rubidium: $[\\mathrm{Kr}]\\ 5s^1$
  * Caesium: $[\\mathrm{Xe}]\\ 6s^1$

* **Physical Characteristics & Trends:**
  1. **Low Ionization Enthalpy:**
     Due to large atomic radii and effective nuclear shielding by inner core electrons, alkali metals possess the lowest first ionization enthalpies in their respective periods. Ionization enthalpy decreases smoothly down the group:
     $$\\mathrm{Li > Na > K > Rb > Cs}$$
     Consequently, they readily lose their single valence electron to form stable unipositive cations ($\\mathrm{M^+}$), behaving as the most electropositive elements.
  2. **Softness and Low Melting/Boiling Points:**
     Alkali metals are exceptionally soft (can be sliced easily with a laboratory butter knife). This softness and low melting points arise because their large atomic volumes result in an extremely weak, diffuse **metallic bond** (only 1 valence electron per atom shared across a large bcc lattice). Melting points decrease down the group ($\\mathrm{Li = 180.5^\\circ C}$ down to $\\mathrm{Cs = 28.5^\\circ C}$).
  3. **Low Density:**
     Due to large atomic volumes, alkali metals have very low densities ($\\mathrm{Li = 0.534\\text{ g cm}^{-3}}$, $\\mathrm{Na = 0.971\\text{ g cm}^{-3}}$, $\\mathrm{K = 0.862\\text{ g cm}^{-3}}$). $\\mathrm{Li, Na,}$ and $\\mathrm{K}$ are lighter than water ($1.0\\text{ g cm}^{-3}$). Note the anomalous density inversion: **Potassium is lighter than sodium** due to abnormal volume expansion caused by vacant 3d orbitals in potassium.
  4. **Flame Coloration:**
     When alkali metal salts are heated in a non-luminous Bunsen burner flame on a clean platinum wire, the thermal energy excites the loosely held valence electron to higher energy levels. When the excited electron returns to its ground state, it emits electromagnetic radiation in the visible region:
     * **Lithium ($\\mathrm{Li}$):** Crimson red ($670.8\\text{ nm}$)
     * **Sodium ($\\mathrm{Na}$):** Intense, persistent golden yellow ($589.0\\text{ nm}$)
     * **Potassium ($\\mathrm{K}$):** Pale lilac / violet ($766.5\\text{ nm}$)
     * **Rubidium ($\\mathrm{Rb}$):** Red-violet ($780.0\\text{ nm}$)
     * **Caesium ($\\mathrm{Cs}$):** Sky blue ($455.5\\text{ nm}$)

---

### 10.2.2 Chemical Reactivity and Equations

Alkali metals are the most chemically active metals. They tarnish instantly upon atmospheric exposure and are stored under inert liquid hydrocarbons (kerosene or paraffin oil) to isolate them from moisture, oxygen, and carbon dioxide.

1. **Reaction with Atmospheric Air and Oxygen:**
   Freshly cut surfaces tarnish rapidly due to the sequential formation of oxide, hydroxide, and carbonate coatings:
   $$4\\mathrm{Na} + \\mathrm{O_2} \\rightarrow 2\\mathrm{Na_2O}$$
   $$\\mathrm{Na_2O} + \\mathrm{H_2O} \\rightarrow 2\\mathrm{NaOH}$$
   $$2\\mathrm{NaOH} + \\mathrm{CO_2} \\rightarrow \\mathrm{Na_2CO_3} + \\mathrm{H_2O}$$
   * **Oxide Types Formed on Burning in Excess Oxygen:**
     * **Lithium:** Forms normal monoxide $\\mathrm{Li_2O}$ (contains $\\mathrm{O^{2-}}$) because small $\\mathrm{Li^+}$ strongly stabilizes small $\\mathrm{O^{2-}}$ through high lattice energy.
     * **Sodium:** Forms predominantly sodium peroxide $\\mathrm{Na_2O_2}$ (contains peroxide ion $\\mathrm{O_2^{2-}}$):
       $$2\\mathrm{Na} + \\mathrm{O_2} \\xrightarrow{\\Delta} \\mathrm{Na_2O_2}$$
     * **Potassium, Rubidium, Caesium:** Form paramagentic superoxides ($\\mathrm{KO_2}$, $\\mathrm{RbO_2}$, $\\mathrm{CsO_2}$ containing the superoxide ion $\\mathrm{O_2^-}$):
       $$\\mathrm{K} + \\mathrm{O_2} \\rightarrow \\mathrm{KO_2}$$

2. **Reaction with Water:**
   Alkali metals react violently and exothermically with liquid water, displacing dihydrogen gas and generating strongly basic hydroxide solutions:
   $$2\\mathrm{M} + 2\\mathrm{H_2O} \\rightarrow 2\\mathrm{M^+} + 2\\mathrm{OH^-} + \\mathrm{H_2\\uparrow}$$
   * Sodium darts around the water surface as a molten silvery ball, melting due to the reaction's heat ($\\Delta H < 0$), frequently catching fire with a golden-yellow flame. Potassium reacts so violently that the evolved hydrogen ignites instantaneously with a lilac flame.

3. **Reaction with Dihydrogen:**
   Alkali metals combine with hydrogen gas at $300\\text{--}400^\\circ\\mathrm{C}$ to form crystalline, ionic (saline) metal hydrides containing the hydride ion ($\\mathrm{H^-}$):
   $$2\\mathrm{Na} + \\mathrm{H_2} \\xrightarrow{350^\\circ\\mathrm{C}} 2\\mathrm{Na^+H^-}$$
   Electrolysis of molten hydrides discharges dihydrogen at the **anode**, proving the presence of $\\mathrm{H^-}$.

4. **Reaction with Liquid Ammonia (Deep Blue Solutions):**
   Alkali metals dissolve smoothly in anhydrous liquid ammonia without hydrogen evolution, yielding deep blue, highly conducting solutions:
   $$\\mathrm{M} + (x+y)\\mathrm{NH_3} \\rightarrow [\\mathrm{M(NH_3)}_x]^+ + [\\mathrm{e(NH_3)}_y]^-$$
   * The deep blue color is caused by light absorption by **ammoniated electrons** ($[\\mathrm{e(NH_3)}_y]^-$).
   * The dilute blue solution is paramagnetic due to unpaired solvated electrons and acts as a powerful reducing agent.
   * At higher concentrations ($>3\\text{ M}$), the solution turns copper-bronze, becomes diamagnetic due to electron pairing, and exhibits metallic electrical conductivity.

---

### 10.2.3 Industrial Extraction of Sodium: Down's Process

Because of sodium's high electrode potential ($E^\\circ = -2.71\\text{ V}$), it cannot be extracted by carbon smelting or the electrolysis of aqueous $\\mathrm{NaCl}$ (which discharges $\\mathrm{H_2}$ instead of $\\mathrm{Na}$ at the cathode). Sodium is extracted on a massive scale by the **electrolysis of fused (molten) anhydrous sodium chloride in Down's cell**.

* **Cell Construction:**
  * **Cell Container:** Cylindrical steel vessel lined internally with fireproof refractory bricks.
  * **Anode:** A central, massive vertical graphite (carbon) cylinder.
  * **Cathode:** A circular ring-shaped steel or iron cathode surrounding the central graphite anode.
  * **Wire Gauze Diaphragm:** A concentric cylindrical wire gauze screen placed between the anode and cathode. It allows the passage of molten ions but prevents droplets of liberated molten sodium from diffusing across to the anode and recombining with chlorine gas.
  * **Dome and Sodium Collector:** An inverted iron dome above the anode collects dry chlorine gas ($\\mathrm{Cl_2}$), while an inclined iron pipe above the cathode collects rising molten sodium (which is less dense than the molten salt bath) into an external receiver vessel.

* **Composition of Electrolyte Salt Bath:**
  * Pure anhydrous $\\mathrm{NaCl}$ has a high melting point of **$801^\\circ\\mathrm{C}$**.
  * Directly electrolyzing pure $\\mathrm{NaCl}$ causes serious industrial problems:
    1. At $801^\\circ\\mathrm{C}$, sodium metal boils and vaporizes ($\\text{b.p. } 883^\\circ\\mathrm{C}$), forming an explosive metallic fog that disperses throughout the electrolyte and shorts the cell.
    2. Molten sodium and chlorine rapidly corrode cell electrodes at this temperature.
  * **Role of Added $\\mathrm{CaCl_2}$ ($60\\%$) and $\\mathrm{KF}$ ($2\\%$):**
    By mixing $\\mathrm{NaCl}$ ($40\\%$) with $\\mathrm{CaCl_2}$ ($60\\%$), the melting point of the eutectic mixture is dramatically lowered from **$801^\\circ\\mathrm{C}$ down to $580\\text{--}600^\\circ\\mathrm{C}$**, safely below the boiling point of sodium, preserving energy and cell life.

* **Cell Reactions during Electrolysis:**
  * In the molten electrolyte:
    $$\\mathrm{NaCl(l)} \\rightleftharpoons \\mathrm{Na^+} + \\mathrm{Cl^-}$$
    $$\\mathrm{CaCl_2(l)} \\rightleftharpoons \\mathrm{Ca^{2+}} + 2\\mathrm{Cl^-}$$
  * **At the Central Graphite Anode (Oxidation):**
    $$2\\mathrm{Cl^-} \\rightarrow \\mathrm{Cl_2(g)\\uparrow} + 2\\mathrm{e^-}$$
    Chlorine gas rises up through the inverted steel dome and is collected as a valuable commercial by-product.
  * **At the Circular Iron Cathode (Reduction):**
    $$\\mathrm{Na^+} + \\mathrm{e^-} \\rightarrow \\mathrm{Na(l)}$$
    Even though $\\mathrm{Ca^{2+}}$ is present, $\\mathrm{Na^+}$ is preferentially discharged because its reduction potential in molten eutectic is more favorable under operating conditions. Any trace calcium formed precipitates out because calcium is denser than the melt and settles down, leaving pure liquid sodium to float to the surface.
  * **Overall Cell Reaction:**
    $$2\\mathrm{NaCl(l)} \\xrightarrow{\\text{electrolysis}} 2\\mathrm{Na(l)} + \\mathrm{Cl_2(g)\\uparrow}$$

---

### 10.2.4 Important Compounds of Sodium

#### 1. Sodium Hydroxide (Caustic Soda, $\\mathrm{NaOH}$):
* Prepared commercially by the electrolysis of brine (concentrated aqueous $\\mathrm{NaCl}$) in the **Castner-Kellner cell** (mercury cathode) or **Nelson diaphragm cell**.
* **Chemical Properties:**
  * White, deliquescent, crystalline solid ($\\text{m.p. } 318^\\circ\\mathrm{C}$) that absorbs atmospheric moisture and $\\mathrm{CO_2}$:
    $$2\\mathrm{NaOH} + \\mathrm{CO_2} \\rightarrow \\mathrm{Na_2CO_3} + \\mathrm{H_2O}$$
  * Precipitation of heavy metal hydroxides:
    $$\\mathrm{CuSO_4} + 2\\mathrm{NaOH} \\rightarrow \\mathrm{Cu(OH)_2\\downarrow}\\text{ (pale blue)} + \\mathrm{Na_2SO_4}$$
    $$\\mathrm{FeCl_3} + 3\\mathrm{NaOH} \\rightarrow \\mathrm{Fe(OH)_3\\downarrow}\\text{ (reddish brown)} + 3\\mathrm{NaCl}$$
  * Amphoteric reactions with amphoteric metals and oxides ($\\mathrm{Zn, Al, Pb}$):
    $$\\mathrm{Zn} + 2\\mathrm{NaOH} \\rightarrow \\mathrm{Na_2ZnO_2}\\text{ (sodium zincate)} + \\mathrm{H_2\\uparrow}$$
    $$2\\mathrm{Al} + 2\\mathrm{NaOH} + 2\\mathrm{H_2O} \\rightarrow 2\\mathrm{NaAlO_2}\\text{ (sodium meta-aluminate)} + 3\\mathrm{H_2\\uparrow}$$
  * Reaction with Carbon Monoxide under heat and pressure:
    $$\\mathrm{NaOH} + \\mathrm{CO} \\xrightarrow{150\\text{--}200^\\circ\\mathrm{C},\\ 5\\text{--}10\\text{ atm}} \\mathrm{HCOONa}\\quad \\text{(sodium formate)}$$

#### 2. Sodium Carbonate (Washing Soda $\\mathrm{Na_2CO_3 \\cdot 10H_2O}$ / Soda Ash $\\mathrm{Na_2CO_3}$):
* Prepared industrially by the **Solvay (Ammonia-Soda) Process**:
  $$\\mathrm{NH_3} + \\mathrm{H_2O} + \\mathrm{CO_2} \\rightarrow \\mathrm{NH_4HCO_3}$$
  $$\\mathrm{NaCl} + \\mathrm{NH_4HCO_3} \\rightarrow \\mathrm{NaHCO_3\\downarrow} + \\mathrm{NH_4Cl}$$
  $$2\\mathrm{NaHCO_3} \\xrightarrow{\\Delta} \\mathrm{Na_2CO_3} + \\mathrm{H_2O} + \\mathrm{CO_2\\uparrow}$$
* **Efflorescence:**
  When washing soda decahydrate crystals ($\\mathrm{Na_2CO_3 \\cdot 10H_2O}$) are exposed to dry dry air, they spontaneously lose 9 molecules of water of crystallization to crumble into a white monohydrate powder:
  $$\\mathrm{Na_2CO_3 \\cdot 10H_2O} \\xrightarrow{\\text{dry air}} \\mathrm{Na_2CO_3 \\cdot H_2O} + 9\\mathrm{H_2O\\uparrow}$$
  Heating above $373\\text{ K}$ ($100^\\circ\\mathrm{C}$) yields completely anhydrous sodium carbonate, commercially termed **soda ash** ($\\mathrm{Na_2CO_3}$).`
  },
  {
    id: 'alkaline-earth-metals',
    number: '10.3',
    title: 'Alkaline Earth Metals (Group 2 / IIA)',
    learningOutcomes: [
      'Detail general periodic trends: electronic configuration (ns2), +2 oxidation state, metallic bonding, hardness, and diagonal relationship of Be with Al',
      'Explain flame test characteristics (Ca brick red, Sr crimson red, Ba apple green; Be and Mg give no flame color)',
      'Detail industrial manufacture and properties of Quicklime (CaO), Bleaching powder (CaOCl2), Magnesia (MgO), Plaster of Paris, and Epsom salt',
      'Explain solubility trends of hydroxides (increases down group), carbonates, and sulphates (decrease down group) using lattice enthalpy vs hydration enthalpy',
      'Explain thermal stability trends of carbonates and nitrates using cation polarizing power (charge density and Fajan\'s rule)'
    ],
    content: `### 10.3.1 General Periodic Characteristics of Alkaline Earth Metals

Group 2 (IIA) comprises **Beryllium ($\\mathrm{_4Be}$)**, **Magnesium ($\\mathrm{_{12}Mg}$)**, **Calcium ($\\mathrm{_{20}Ca}$)**, **Strontium ($\\mathrm{_{38}Sr}$)**, **Barium ($\\mathrm{_{56}Ba}$)**, and radioactive **Radium ($\\mathrm{_{88}Ra}$)**.

* **Valence Electronic Configuration:**
  All alkaline earth metals possess two valence s-electrons: $[\\text{Noble Gas}]\\ ns^2$.
* **Comparative Hardness and Density:**
  Compared to alkali metals, alkaline earth metals have smaller atomic radii and contribute **two valence electrons per atom** to metallic bonding. Consequently, their metallic crystal lattices are significantly stronger, making them harder, denser, with substantially higher melting points ($\\mathrm{Be = 1287^\\circ C}$) than Group 1 metals.
* **Oxidation State:**
  Exclusively exhibit the **+2 oxidation state** in all stable compounds. Although their second ionization enthalpy ($\\mathrm{IE_2}$) is roughly double the first ($\\mathrm{IE_1}$), the divalent $\\mathrm{M^{2+}}$ cations possess much higher charge density than univalent $\\mathrm{M^+}$, releasing immense **hydration enthalpy** in solution and **lattice enthalpy** in solids that vastly exceeds the ionization energy penalty.
* **Flame Coloration:**
  * **Beryllium ($\\mathrm{Be}$) and Magnesium ($\\mathrm{Mg}$):** Impart **no color** to the Bunsen flame. Their valence electrons are held very tightly by small, high-charge nuclei, requiring far higher excitation energy than is available in a laboratory Bunsen flame.
  * **Calcium ($\\mathrm{Ca}$):** Brick red flame ($622\\text{ nm}$).
  * **Strontium ($\\mathrm{Sr}$):** Crimson red flame ($674\\text{ nm}$).
  * **Barium ($\\mathrm{Ba}$):** Apple green flame ($554\\text{ nm}$).

---

### 10.3.2 Important Industrial Compounds

1. **Quicklime (Calcium Oxide, $\\mathrm{CaO}$):**
   * *Manufacture:* Produced by the thermal decomposition of limestone ($\\mathrm{CaCO_3}$) in a vertical rotary lime kiln at $800\\text{--}1000^\\circ\\mathrm{C}$:
     $$\\mathrm{CaCO_3(s)} \\xrightleftharpoons[1000^\\circ\\mathrm{C}]{\\Delta} \\mathrm{CaO(s)} + \\mathrm{CO_2(g)\\uparrow}\\quad (\\Delta H = +178\\text{ kJ mol}^{-1})$$
     To drive the endothermic equilibrium forward according to Le Chatelier's principle, $\\mathrm{CO_2}$ gas is continuously expelled by an upward draft of air.
   * *Slaking of Lime:* Addition of water to quicklime is vigorously exothermic, producing **slaked lime** ($\\mathrm{Ca(OH)_2}$) while hissing and generating steam:
     $$\\mathrm{CaO(s)} + \\mathrm{H_2O(l)} \\rightarrow \\mathrm{Ca(OH)_2(s)} + \\text{Heat}\\quad (\\Delta H = -65\\text{ kJ mol}^{-1})$$
   * *Uses:* In metallurgy as a basic flux to remove silica/phosphorus slag; in glass and cement manufacture; for water softening; as mortar in building construction.

2. **Bleaching Powder (Calcium Oxychloride, $\\mathrm{CaOCl_2}$):**
   * *Manufacture (Hasenclever or Bachmann plant):* Passing dry chlorine gas over dry slaked lime at $30\\text{--}35^\\circ\\mathrm{C}$:
     $$\\mathrm{Ca(OH)_2} + \\mathrm{Cl_2} \\xrightarrow{30\\text{--}35^\\circ\\mathrm{C}} \\mathrm{CaOCl_2} + \\mathrm{H_2O}$$
   * *Bleaching Action:* On exposure to atmospheric air or dilute mineral acid, it slowly releases hypochlorous acid ($\\mathrm{HClO}$), which liberates nascent oxygen that bleaches colored vegetable dyes:
     $$\\mathrm{CaOCl_2} + 2\\mathrm{HCl} \\rightarrow \\mathrm{CaCl_2} + \\mathrm{H_2O} + \\mathrm{Cl_2\\uparrow}$$
     $$\\mathrm{Cl_2} + \\mathrm{H_2O} \\rightarrow \\mathrm{HCl} + \\mathrm{HClO} \\rightarrow 2\\mathrm{HCl} + [\\mathrm{O}]$$
     $$\\text{Colored matter} + [\\mathrm{O}] \\rightarrow \\text{Colorless oxidized product}$$

3. **Magnesia (Magnesium Oxide, $\\mathrm{MgO}$):**
   * *Preparation:* Calcination of magnesite ($\\mathrm{MgCO_3}$) or dolomite ($\\mathrm{MgCO_3 \\cdot CaCO_3}$):
     $$\\mathrm{MgCO_3} \\xrightarrow{800^\\circ\\mathrm{C}} \\mathrm{MgO} + \\mathrm{CO_2\\uparrow}$$
   * *Properties & Uses:* Magnesia has an exceptionally high melting point of **$2852^\\circ\\mathrm{C}$** and is chemically inert towards basic slags. Hence, it is heavily used as a basic **refractory lining material** for blast furnaces, converters, and steel furnaces.

4. **Plaster of Paris (Hemihydrate, $\\mathrm{CaSO_4 \\cdot \\frac{1}{2}H_2O}$):**
   * *Manufacture:* Heating gypsum ($\\mathrm{CaSO_4 \\cdot 2H_2O}$) strictly at **$120\\text{--}130^\\circ\\mathrm{C}$** ($393\\text{ K}$) in a rotary kiln:
     $$2(\\mathrm{CaSO_4 \\cdot 2H_2O}) \\xrightarrow{120^\\circ\\mathrm{C}} (\\mathrm{CaSO_4})_2 \\cdot \\mathrm{H_2O} + 3\\mathrm{H_2O}\\quad \\text{or } \\mathrm{CaSO_4 \\cdot \\frac{1}{2}H_2O}$$
   * *Caution:* If heated above $200^\\circ\\mathrm{C}$, all water of crystallization is lost, forming anhydrous calcium sulphate ($\\mathrm{CaSO_4}$), known as **dead burnt plaster**, which completely loses the property of setting with water.
   * *Setting Mechanism:* Mixed with water ($1:3$), it forms a plastic paste that sets within 10–15 minutes into an interlocking mass of gypsum needle crystals, expanding slightly ($1\\%$) in volume, ensuring sharp mold reproductions.
   * *Uses:* Orthopedic casts for setting fractured bones, making statues, blackboard chalk, and fireproof ceiling plaster.

5. **Epsom Salt (Magnesium Sulphate Heptahydrate, $\\mathrm{MgSO_4 \\cdot 7H_2O}$):**
   * *Manufacture:* Dissolving magnesite ($\\mathrm{MgCO_3}$) or dolomite in warm dilute sulphuric acid:
     $$\\mathrm{MgCO_3} + \\mathrm{H_2SO_4} \\rightarrow \\mathrm{MgSO_4} + \\mathrm{H_2O} + \\mathrm{CO_2\\uparrow}$$
   * *Uses:* In medicine as a saline purgative/laxative; as a mordant in dyeing; in tanning and fireproofing fabrics.

---

### 10.3.3 Thermodynamic Solubility Trends in Group 2 Compounds

Solubility of an ionic solid in water is governed by the competition between two thermodynamic quantities:
* **Lattice Enthalpy ($\\Delta H_{\\text{lattice}}$):** The energy required to break 1 mole of solid crystal lattice into gaseous ions (endothermic, opposes dissolution).
* **Hydration Enthalpy ($\\Delta H_{\\text{hydration}}$):** The energy released when gaseous ions are surrounded and stabilized by water molecules (exothermic, promotes dissolution).
* **Condition for Dissolution:** An ionic compound is soluble only if:
  $$\\Delta H_{\\text{solution}} = \\Delta H_{\\text{lattice}} - \\Delta H_{\\text{hydration}} < 0\\quad (\\text{or sufficiently low})$$

1. **Solubility Trend of Hydroxides ($\\mathrm{Be(OH)_2 < Mg(OH)_2 < Ca(OH)_2 < Sr(OH)_2 < Ba(OH)_2}$):**
   * **Trend: Increases markedly down the group.**
   * *Reasoning:* The hydroxide ion ($\\mathrm{OH^-}$) is relatively small in size. For a small anion, the lattice enthalpy is dominated by the decreasing size of the cation ($\\Delta H_{\\text{lattice}} \\propto \\frac{1}{r_+ + r_-}$). As cation radius ($r_+$) increases from $\\mathrm{Be^{2+}}$ to $\\mathrm{Ba^{2+}}$, the lattice enthalpy **decreases rapidly**. In contrast, the hydration enthalpy of the small anion changes very little. Because lattice enthalpy falls much more rapidly down the group than hydration enthalpy, $\\Delta H_{\\text{solution}}$ becomes progressively more negative (exothermic). Consequently, $\\mathrm{Be(OH)_2}$ and $\\mathrm{Mg(OH)_2}$ are practically insoluble, whereas $\\mathrm{Ba(OH)_2}$ is freely soluble in water.
   * *pH Trend:* Because $\\mathrm{Ba(OH)_2}$ dissolves and ionizes completely into aqueous solution, $\\mathrm{Ba(OH)_2}$ solutions possess the **highest $\\mathrm{OH^-}$ concentration and highest pH** among Group 2 hydroxides.

2. **Solubility Trend of Sulphates and Carbonates ($\\mathrm{BeSO_4 > MgSO_4 > CaSO_4 > SrSO_4 > BaSO_4}$):**
   * **Trend: Decreases sharply down the group.**
   * *Reasoning:* The sulphate ion ($\\mathrm{SO_4^{2-}}$) and carbonate ion ($\\mathrm{CO_3^{2-}}$) are large, bulky divalent polyatomic anions ($r_- \\gg r_+$). Because $r_-$ is very large, changing the small cation size from $\\mathrm{Be^{2+}}$ to $\\mathrm{Ba^{2+}}$ has only a minimal percentage effect on the total internuclear distance $(r_+ + r_-)$. Therefore, **lattice enthalpy remains almost constant down the group**. However, the hydration enthalpy ($\\Delta H_{\\text{hydration}}$) of the cation decreases dramatically down the group ($\\Delta H_{\\text{hyd}} \\propto \\frac{z^2}{r_+}$) as cation radius expands from $\\mathrm{Be^{2+}}$ ($31\\text{ pm}$) to $\\mathrm{Ba^{2+}}$ ($135\\text{ pm}$). Because hydration enthalpy decreases much faster than lattice enthalpy, the net enthalpy of solution becomes highly endothermic. Hence, $\\mathrm{BeSO_4}$ and $\\mathrm{MgSO_4}$ are highly soluble, whereas $\\mathrm{BaSO_4}$ is completely insoluble (precipitates quantitatively, used in analytical gravimetry).

---

### 10.3.4 Thermal Stability Trends of Carbonates and Nitrates (Fajan's Rule)

* **General Rule:**
  The thermal stability of Group 2 carbonates and nitrates **increases steadily down the group**:
  $$\\mathrm{BeCO_3 < MgCO_3 < CaCO_3 < SrCO_3 < BaCO_3}$$
  $$\\mathrm{Be(NO_3)_2 < Mg(NO_3)_2 < Ca(NO_3)_2 < Sr(NO_3)_2 < Ba(NO_3)_2}$$

* **Scientific Mechanism (Cation Polarizing Power & Fajan's Rules):**
  1. The carbonate anion ($\\mathrm{CO_3^{2-}}$) is a large, polarizable polyatomic anion.
  2. The polarizing power of a metal cation is defined as its **ionic potential / charge density**:
     $$\\phi = \\frac{\\text{Ionic Charge } (z)}{\\text{Ionic Radius } (r_+)}$$
  3. Down the group, the ionic charge remains $+2$, but ionic radius increases ($\\mathrm{Be^{2+} < Mg^{2+} < Ca^{2+} < Sr^{2+} < Ba^{2+}}$). Therefore, **polarizing power decreases down the group**:
     $$\\mathrm{Be^{2+}} \\gg \\mathrm{Mg^{2+}} > \\mathrm{Ca^{2+}} > \\mathrm{Sr^{2+}} > \\mathrm{Ba^{2+}}$$
  4. Small $\\mathrm{Be^{2+}}$ has an immense charge density. It pulls electron density away from the oxygen atoms in adjacent $\\mathrm{CO_3^{2-}}$ towards itself, severely weakening the $\\mathrm{C-O}$ covalent bonds within the carbonate ion. Consequently, very little heat is needed to split the $\\mathrm{C-O}$ bond to release $\\mathrm{CO_2}$ and form the stable oxide:
     $$\\mathrm{BeCO_3} \\xrightarrow{25^\\circ\\mathrm{C} \\text{ (room temp, unstable)}} \\mathrm{BeO} + \\mathrm{CO_2\\uparrow}$$
     $$\\mathrm{CaCO_3} \\xrightarrow{900^\\circ\\mathrm{C}} \\mathrm{CaO} + \\mathrm{CO_2\\uparrow}$$
     $$\\mathrm{BaCO_3} \\xrightarrow{1360^\\circ\\mathrm{C}} \\mathrm{BaO} + \\mathrm{CO_2\\uparrow}$$
  5. In contrast, large $\\mathrm{Ba^{2+}}$ has a low charge density and exerts minimal polarization on the carbonate electron cloud. Hence, $\\mathrm{BaCO_3}$ remains thermally stable up to $1360^\\circ\\mathrm{C}$.
  6. The identical polarizing polarization mechanism explains the thermal stability of nitrates:
     $$2\\mathrm{M(NO_3)_2} \\xrightarrow{\\Delta} 2\\mathrm{MO} + 4\\mathrm{NO_2\\uparrow} + \\mathrm{O_2\\uparrow}$$`
  }
];



export interface ChemistryUnit10WorkedExample {
  number: number;
  title: string;
  question: string;
  solution: string;
}

export const CHEMISTRY_UNIT10_WORKED: ChemistryUnit10WorkedExample[] = [
  {
    number: 1,
    title: "Down's Cell Electrochemistry & Faraday's Law Calculation",
    question: "A commercial Down's cell operating at $580^\\circ\\mathrm{C}$ electrolyzes molten $\\mathrm{NaCl}$ with a constant electric current of $25{,}000\\text{ A}$ for $8\\text{ hours}$. Assuming a cell cathodic current efficiency of $92\\%$, calculate:\n(a) The mass of pure metallic sodium produced in kilograms.\n(b) The volume of dry chlorine gas ($\\mathrm{Cl_2}$) liberated at STP in cubic meters ($\\mathrm{m^3}$).\n(Given: Atomic mass of $\\mathrm{Na} = 23.0\\text{ g mol}^{-1}$, Molar volume of ideal gas at $\\mathrm{STP} = 22.4\\text{ L mol}^{-1}$, Faraday constant $F = 96{,}500\\text{ C mol}^{-1}$)",
    solution: `**Given:**
* Constant cell current, $I = 25{,}000\\text{ A}$
* Duration of electrolysis, $t = 8\\text{ hours} = 8 \\times 3600\\text{ s} = 28{,}800\\text{ s}$
* Current efficiency, $\\eta = 92\\% = 0.92$
* Molar mass of sodium, $M_{\\mathrm{Na}} = 23.0\\text{ g mol}^{-1}$
* Faraday constant, $F = 96{,}500\\text{ C mol}^{-1}$

**Scientific Principles & Formulas:**
1. Total quantity of electric charge passing through the cell:
   $$Q_{\\text{total}} = I \\times t$$
   Effective charge utilized for sodium deposition:
   $$Q_{\\text{eff}} = Q_{\\text{total}} \\times \\eta = I \\times t \\times \\eta$$
2. Cathode half-reaction for sodium reduction:
   $$\\mathrm{Na^+} + \\mathrm{e^-} \\rightarrow \\mathrm{Na(l)}$$
   $1\\text{ mole of electrons}$ ($1\\text{ Faraday} = 96{,}500\\text{ C}$) discharges $1\\text{ mole of } \\mathrm{Na}$ ($23.0\\text{ g}$).
   $$\\text{Mass of sodium, } m_{\\mathrm{Na}} = \\frac{M_{\\mathrm{Na}} \\times I \\times t \\times \\eta}{z \\times F}$$
   where valence factor $z = 1$.
3. Anode half-reaction for chlorine oxidation:
   $$2\\mathrm{Cl^-} \\rightarrow \\mathrm{Cl_2(g)} + 2\\mathrm{e^-}$$
   $2\\text{ Faradays}$ ($2 \\times 96{,}500\\text{ C}$) liberate $1\\text{ mole of } \\mathrm{Cl_2}$ gas ($22.4\\text{ L}$ at STP).
   $$\\text{Moles of } \\mathrm{Cl_2} = \\frac{Q_{\\text{eff}}}{2 \\times F}$$

**Step-by-Step Mathematical Calculation:**

**(a) Mass of Sodium Produced:**
1. Calculate effective electric charge:
   $$Q_{\\text{eff}} = 25{,}000\\text{ A} \\times 28{,}800\\text{ s} \\times 0.92 = 6.624 \\times 10^8\\text{ C}$$
2. Calculate mass of metallic sodium:
   $$m_{\\mathrm{Na}} = \\frac{23.0\\text{ g mol}^{-1} \\times 6.624 \\times 10^8\\text{ C}}{1 \\times 96{,}500\\text{ C mol}^{-1}} = 157{,}877.7\\text{ g} \\approx 157.88\\text{ kg}$$

**(b) Volume of Chlorine Gas Liberated at STP:**
1. Calculate moles of chlorine gas evolved:
   $$n_{\\mathrm{Cl_2}} = \\frac{Q_{\\text{eff}}}{2 \\times 96{,}500} = \\frac{6.624 \\times 10^8}{193{,}000} = 3432.12\\text{ mol}$$
2. Calculate volume at STP in litres:
   $$V_{\\mathrm{Cl_2}} = 3432.12\\text{ mol} \\times 22.4\\text{ L mol}^{-1} = 76{,}879.6\\text{ L}$$
3. Convert to cubic meters ($1\\text{ m}^3 = 1000\\text{ L}$):
   $$V_{\\mathrm{Cl_2}} = \\frac{76{,}879.6}{1000} \\approx 76.88\\text{ m}^3$$

**Final Result & Verification:**
$$\\boxed{m_{\\mathrm{Na}} = 157.88\\text{ kg},\\quad V_{\\mathrm{Cl_2}} = 76.88\\text{ m}^3\\text{ at STP}}$$
*Reasonableness Check:* By stoichiometry, $2\\text{ moles of } \\mathrm{Na}$ ($46.0\\text{ g}$) form per $1\\text{ mole of } \\mathrm{Cl_2}$ ($22.4\\text{ L}$). Ratio: $157.88\\text{ kg} / 23.0\\text{ kg kmol}^{-1} = 6.864\\text{ kmol } \\mathrm{Na}$, corresponding to $3.432\\text{ kmol } \\mathrm{Cl_2}$, which occupies $3.432 \\times 22.4 = 76.88\\text{ m}^3$. Exact match.`
  },
  {
    number: 2,
    title: "Hydrometallurgical Cyanide Leaching & Zinc Displacement Stoichiometry",
    question: "In the MacArthur-Forrest hydrometallurgical extraction of silver from argentite ore ($\\mathrm{Ag_2S}$), a mining plant treats $5.0\\text{ metric tons}$ of an ore containing $4.96\\%\\ \\mathrm{Ag_2S}$ by weight with excess aqueous $\\mathrm{NaCN}$ in the presence of air.\n(a) Write the balanced ionic equations for leaching and zinc precipitation.\n(b) Calculate the theoretical mass of pure silver produced in kilograms.\n(c) Calculate the minimum mass of metallic zinc required to precipitate all dissolved silver from the cyanide complex.\n(Given: Atomic masses: $\\mathrm{Ag} = 107.87\\text{ g mol}^{-1}$, $\\mathrm{S} = 32.06\\text{ g mol}^{-1}$, $\\mathrm{Zn} = 65.38\\text{ g mol}^{-1}$)",
    solution: `**Given:**
* Mass of crude argentite ore treated = $5.0\\text{ metric tons} = 5000\\text{ kg} = 5.0 \\times 10^6\\text{ g}$
* Purity of $\\mathrm{Ag_2S}$ in ore = $4.96\\%$
* Molar mass of $\\mathrm{Ag_2S} = (2 \\times 107.87) + 32.06 = 247.80\\text{ g mol}^{-1}$
* Atomic mass of $\\mathrm{Ag} = 107.87\\text{ g mol}^{-1}$
* Atomic mass of $\\mathrm{Zn} = 65.38\\text{ g mol}^{-1}$

**Reactions and Stoichiometry:**
1. **Cyanide Leaching Step (Oxidative Dissolution):**
   $$\\mathrm{Ag_2S(s)} + 4\\mathrm{NaCN(aq)} + \\mathrm{H_2O} + \\frac{1}{2}\\mathrm{O_2} \\rightarrow 2\\mathrm{Na[Ag(CN)_2](aq)} + \\mathrm{Na_2SO_4} \\text{ (or } \\mathrm{S} + 2\\mathrm{NaOH})$$
   $1\\text{ mole of } \\mathrm{Ag_2S}$ ($247.80\\text{ g}$) produces $2\\text{ moles of dissolved } \\mathrm{Ag^+}$ ($2 \\times 107.87 = 215.74\\text{ g}$).
2. **Zinc Displacement Step (Reductive Precipitation):**
   $$2\\mathrm{Na[Ag(CN)_2](aq)} + \\mathrm{Zn(s)} \\rightarrow \\mathrm{Na_2[Zn(CN)_4](aq)} + 2\\mathrm{Ag(s)\\downarrow}$$
   $1\\text{ mole of } \\mathrm{Zn}$ ($65.38\\text{ g}$) displaces $2\\text{ moles of } \\mathrm{Ag}$ ($215.74\\text{ g}$).

**Step-by-Step Mathematical Calculation:**

**(a) Mass of Pure Argentite in Ore:**
$$m_{\\mathrm{Ag_2S}} = 5000\\text{ kg} \\times 0.0496 = 248.0\\text{ kg}$$
$$\\text{Moles of } \\mathrm{Ag_2S} = \\frac{248{,}000\\text{ g}}{247.80\\text{ g mol}^{-1}} = 1000.8\\text{ mol}$$

**(b) Theoretical Mass of Silver Produced:**
* Each mole of $\\mathrm{Ag_2S}$ yields 2 moles of $\\mathrm{Ag}$:
  $$n_{\\mathrm{Ag}} = 2 \\times 1000.8\\text{ mol} = 2001.6\\text{ mol}$$
* Mass of silver metal:
  $$m_{\\mathrm{Ag}} = 2001.6\\text{ mol} \\times 107.87\\text{ g mol}^{-1} = 215{,}912\\text{ g} \\approx 215.91\\text{ kg}$$

**(c) Mass of Zinc Required for Displacement:**
* According to the balanced redox equation, mole ratio $\\mathrm{Zn : Ag} = 1 : 2$:
  $$n_{\\mathrm{Zn}} = \\frac{n_{\\mathrm{Ag}}}{2} = \\frac{2001.6}{2} = 1000.8\\text{ mol}$$
* Mass of zinc dust:
  $$m_{\\mathrm{Zn}} = 1000.8\\text{ mol} \\times 65.38\\text{ g mol}^{-1} = 65{,}432\\text{ g} \\approx 65.43\\text{ kg}$$

**Final Result:**
$$\\boxed{m_{\\mathrm{Ag}} = 215.91\\text{ kg},\\quad m_{\\mathrm{Zn}} = 65.43\\text{ kg}}`
  },
  {
    number: 3,
    title: "Blast Furnace Smelting Stoichiometry & Slag Formation",
    question: "A blast furnace charges $10\\text{ metric tons}$ of a red haematite ore ($\\mathrm{Fe_2O_3}$) that contains $12.0\\%\\ \\mathrm{SiO_2}$ as acidic gangue. Limestone ($\\mathrm{CaCO_3}$, $95\\%\\ \\text{pure}$) is added as basic flux to eliminate all silica as calcium silicate slag ($\\mathrm{CaSiO_3}$).\n(a) Write the balanced equations for thermal decomposition of flux and slag formation.\n(b) Calculate the mass of quicklime ($\\mathrm{CaO}$) needed to neutralize the silica gangue.\n(c) Calculate the mass of limestone required in kilograms.\n(d) Calculate the mass of molten slag produced.\n(Given: Atomic masses: $\\mathrm{Ca} = 40.08\\text{ g mol}^{-1}$, $\\mathrm{Si} = 28.09\\text{ g mol}^{-1}$, $\\mathrm{O} = 16.00\\text{ g mol}^{-1}$, $\\mathrm{C} = 12.01\\text{ g mol}^{-1}$)",
    solution: `**Given:**
* Total mass of haematite ore charged = $10\\text{ metric tons} = 10{,}000\\text{ kg}$
* Acidic gangue ($\\mathrm{SiO_2}$) content = $12.0\\%$
* Mass of silica gangue, $m_{\\mathrm{SiO_2}} = 10{,}000 \\times 0.12 = 1200\\text{ kg} = 1.20 \\times 10^6\\text{ g}$
* Purity of limestone flux = $95.0\\%$
* Molar masses:
  * $\\mathrm{SiO_2} = 28.09 + (2 \\times 16.00) = 60.09\\text{ g mol}^{-1}$
  * $\\mathrm{CaO} = 40.08 + 16.00 = 56.08\\text{ g mol}^{-1}$
  * $\\mathrm{CaCO_3} = 40.08 + 12.01 + (3 \\times 16.00) = 100.09\\text{ g mol}^{-1}$
  * $\\mathrm{CaSiO_3} = 40.08 + 28.09 + (3 \\times 16.00) = 116.17\\text{ g mol}^{-1}$

**Chemical Equations:**
1. Thermal decomposition of limestone flux in the central zone ($800\\text{--}900^\\circ\\mathrm{C}$):
   $$\\mathrm{CaCO_3(s)} \\xrightarrow{\\Delta} \\mathrm{CaO(s)} + \\mathrm{CO_2(g)\\uparrow}$$
2. Slag formation in the slagging zone ($1000\\text{--}1200^\\circ\\mathrm{C}$):
   $$\\mathrm{CaO(s)} + \\mathrm{SiO_2(s)} \\rightarrow \\mathrm{CaSiO_3(l)}\\quad \\text{(fusible calcium silicate slag)}$$

**Step-by-Step Working:**

**(a) Moles of Silica Gangue:**
$$n_{\\mathrm{SiO_2}} = \\frac{1{,}200{,}000\\text{ g}}{60.09\\text{ g mol}^{-1}} = 19{,}970\\text{ mol}$$

**(b) Mass of Quicklime ($\\mathrm{CaO}$) Required:**
* From the $1:1$ stoichiometric ratio in slag formation:
  $$n_{\\mathrm{CaO}} = n_{\\mathrm{SiO_2}} = 19{,}970\\text{ mol}$$
  $$m_{\\mathrm{CaO}} = 19{,}970\\text{ mol} \\times 56.08\\text{ g mol}^{-1} = 1{,}119{,}918\\text{ g} \\approx 1119.92\\text{ kg}$$

**(c) Mass of Limestone Required:**
* Theoretical pure $\\mathrm{CaCO_3}$ needed:
  $$m_{\\mathrm{CaCO_3, pure}} = 19{,}970\\text{ mol} \\times 100.09\\text{ g mol}^{-1} = 1{,}998{,}797\\text{ g} \\approx 1998.80\\text{ kg}$$
* Adjusting for $95\\%$ purity:
  $$m_{\\text{limestone}} = \\frac{1998.80\\text{ kg}}{0.95} = 2104.0\\text{ kg} \\approx 2.104\\text{ metric tons}$$

**(d) Mass of Slag Formed:**
* Moles of $\\mathrm{CaSiO_3} = 19{,}970\\text{ mol}$:
  $$m_{\\mathrm{CaSiO_3}} = 19{,}970\\text{ mol} \\times 116.17\\text{ g mol}^{-1} = 2{,}319{,}915\\text{ g} \\approx 2319.92\\text{ kg}$$
*Conservation of mass check:* $m_{\\mathrm{CaO}} + m_{\\mathrm{SiO_2}} = 1119.92 + 1200.0 = 2319.92\\text{ kg}$. Verified.

**Final Result:**
$$\\boxed{m_{\\mathrm{CaO}} = 1119.92\\text{ kg},\\quad m_{\\text{limestone}} = 2104.0\\text{ kg},\\quad m_{\\text{slag}} = 2319.92\\text{ kg}}`
  },
  {
    number: 4,
    title: "Thermal Decomposition Stoichiometry of Limestone to Quicklime and Slaked Lime",
    question: "A lime kiln calcines $250\\text{ kg}$ of mineral limestone containing $92.0\\%\\ \\mathrm{CaCO_3}$ and $8.0\\%$ inert non-volatile impurities at $1000^\\circ\\mathrm{C}$. The resulting quicklime is slaked with the exact stoichiometric quantity of liquid water to manufacture slaked lime.\n(a) Calculate the mass of quicklime ($\\mathrm{CaO}$) produced after calcination.\n(b) Calculate the volume of dry carbon dioxide released at STP.\n(c) Calculate the mass of slaked lime ($\\mathrm{Ca(OH)_2}$) obtained after hydration.\n(Given: Molar masses: $\\mathrm{CaCO_3} = 100.09\\text{ g mol}^{-1}$, $\\mathrm{CaO} = 56.08\\text{ g mol}^{-1}$, $\\mathrm{H_2O} = 18.02\\text{ g mol}^{-1}$, $\\mathrm{Ca(OH)_2} = 74.10\\text{ g mol}^{-1}$)",
    solution: `**Given:**
* Mass of crude limestone = $250\\text{ kg}$
* Purity of $\\mathrm{CaCO_3} = 92.0\\%$
* Mass of pure $\\mathrm{CaCO_3} = 250\\text{ kg} \\times 0.92 = 230.0\\text{ kg} = 230{,}000\\text{ g}$
* Mass of inert impurities = $250 - 230 = 20.0\\text{ kg}$

**Reactions:**
1. Calcination:
   $$\\mathrm{CaCO_3(s)} \\xrightarrow{1000^\\circ\\mathrm{C}} \\mathrm{CaO(s)} + \\mathrm{CO_2(g)\\uparrow}$$
2. Slaking:
   $$\\mathrm{CaO(s)} + \\mathrm{H_2O(l)} \\rightarrow \\mathrm{Ca(OH)_2(s)}$$

**Calculations:**
1. **Moles of $\\mathrm{CaCO_3}$ reacted:**
   $$n_{\\mathrm{CaCO_3}} = \\frac{230{,}000\\text{ g}}{100.09\\text{ g mol}^{-1}} = 2297.93\\text{ mol}$$
2. **Mass of Quicklime Produced:**
   $$m_{\\mathrm{CaO, pure}} = 2297.93\\text{ mol} \\times 56.08\\text{ g mol}^{-1} = 128{,}867.9\\text{ g} \\approx 128.87\\text{ kg}$$
   Including inert impurities ($20.0\\text{ kg}$), total commercial quicklime = $148.87\\text{ kg}$. Pure $\\mathrm{CaO} = 128.87\\text{ kg}$.
3. **Volume of Carbon Dioxide at STP:**
   $$V_{\\mathrm{CO_2}} = 2297.93\\text{ mol} \\times 22.4\\text{ L mol}^{-1} = 51{,}473.6\\text{ L} \\approx 51.47\\text{ m}^3$$
4. **Mass of Slaked Lime ($\\mathrm{Ca(OH)_2}$):**
   $$m_{\\mathrm{Ca(OH)_2}} = 2297.93\\text{ mol} \\times 74.10\\text{ g mol}^{-1} = 170{,}276.6\\text{ g} \\approx 170.28\\text{ kg}$$

**Final Result:**
$$\\boxed{m_{\\mathrm{CaO}} = 128.87\\text{ kg},\\quad V_{\\mathrm{CO_2}} = 51.47\\text{ m}^3,\\quad m_{\\mathrm{Ca(OH)_2}} = 170.28\\text{ kg}}`
  },
  {
    number: 5,
    title: "Roasting Stoichiometry of Zinc Blende (Sphalerite)",
    question: "In the pyrometallurgy of zinc, concentrated zinc blende ore ($\\mathrm{ZnS}$) is roasted in excess air in a reverberatory furnace at $900^\\circ\\mathrm{C}$.\n(a) Write the balanced chemical equation for the roasting of zinc blende.\n(b) Calculate the mass of pure zinc oxide ($\\mathrm{ZnO}$) produced from $1.0\\text{ metric ton}$ ($1000\\text{ kg}$) of an ore containing $85.0\\%\\ \\mathrm{ZnS}$.\n(c) Calculate the volume of sulphur dioxide ($\\mathrm{SO_2}$) released at STP in cubic meters.\n(Given: Atomic masses: $\\mathrm{Zn} = 65.38\\text{ g mol}^{-1}$, $\\mathrm{S} = 32.06\\text{ g mol}^{-1}$, $\\mathrm{O} = 16.00\\text{ g mol}^{-1}$)",
    solution: `**Given:**
* Mass of zinc blende ore = $1000\\text{ kg}$
* Purity of $\\mathrm{ZnS} = 85.0\\%$
* Mass of pure $\\mathrm{ZnS} = 850.0\\text{ kg} = 850{,}000\\text{ g}$
* Molar masses:
  * $\\mathrm{ZnS} = 65.38 + 32.06 = 97.44\\text{ g mol}^{-1}$
  * $\\mathrm{ZnO} = 65.38 + 16.00 = 81.38\\text{ g mol}^{-1}$
  * $\\mathrm{SO_2} = 32.06 + (2 \\times 16.00) = 64.06\\text{ g mol}^{-1}$

**Balanced Roasting Equation:**
$$2\\mathrm{ZnS(s)} + 3\\mathrm{O_2(g)} \\xrightarrow{900^\\circ\\mathrm{C}} 2\\mathrm{ZnO(s)} + 2\\mathrm{SO_2(g)\\uparrow}$$

**Step-by-Step Calculation:**
1. **Moles of $\\mathrm{ZnS}$ roasted:**
   $$n_{\\mathrm{ZnS}} = \\frac{850{,}000\\text{ g}}{97.44\\text{ g mol}^{-1}} = 8723.32\\text{ mol}$$
2. **Mass of Zinc Oxide Produced:**
   From the $2:2$ ($1:1$) molar ratio:
   $$n_{\\mathrm{ZnO}} = n_{\\mathrm{ZnS}} = 8723.32\\text{ mol}$$
   $$m_{\\mathrm{ZnO}} = 8723.32\\text{ mol} \\times 81.38\\text{ g mol}^{-1} = 709{,}903.8\\text{ g} \\approx 709.90\\text{ kg}$$
3. **Volume of Sulphur Dioxide Liberated at STP:**
   From stoichiometry, $n_{\\mathrm{SO_2}} = n_{\\mathrm{ZnS}} = 8723.32\\text{ mol}$:
   $$V_{\\mathrm{SO_2}} = 8723.32\\text{ mol} \\times 22.4\\text{ L mol}^{-1} = 195{,}402.4\\text{ L} \\approx 195.40\\text{ m}^3$$

**Final Result:**
$$\\boxed{m_{\\mathrm{ZnO}} = 709.90\\text{ kg},\\quad V_{\\mathrm{SO_2}} = 195.40\\text{ m}^3\\text{ at STP}}`
  },
  {
    number: 6,
    title: "Thermodynamics of Alkaline Earth Metal Sulphate Solubility",
    question: "The thermodynamic parameters for the dissolution of magnesium sulphate ($\\mathrm{MgSO_4}$) and barium sulphate ($\\mathrm{BaSO_4}$) in water at $298\\text{ K}$ are given below:\n* $\\mathrm{MgSO_4}$: Lattice enthalpy $\\Delta H_{\\text{lattice}} = +2920\\text{ kJ mol}^{-1}$, Hydration enthalpy $\\Delta H_{\\text{hydration}} = -3011\\text{ kJ mol}^{-1}$\n* $\\mathrm{BaSO_4}$: Lattice enthalpy $\\Delta H_{\\text{lattice}} = +2469\\text{ kJ mol}^{-1}$, Hydration enthalpy $\\Delta H_{\\text{hydration}} = -2443\\text{ kJ mol}^{-1}$\n(a) Calculate the standard enthalpy of solution ($\\Delta H_{\\text{solution}}$) for both compounds.\n(b) Using thermodynamic principles, justify why magnesium sulphate is freely soluble while barium sulphate precipitates quantitatively in aqueous medium.",
    solution: `**Given Thermodynamic Data:**
* For $\\mathrm{MgSO_4}$:
  $$\\Delta H_{\\text{lattice}} = +2920\\text{ kJ mol}^{-1},\\quad \\Delta H_{\\text{hydration}} = -3011\\text{ kJ mol}^{-1}$$
* For $\\mathrm{BaSO_4}$:
  $$\\Delta H_{\\text{lattice}} = +2469\\text{ kJ mol}^{-1},\\quad \\Delta H_{\\text{hydration}} = -2443\\text{ kJ mol}^{-1}$$

**Thermodynamic Formula:**
The standard enthalpy of solution is given by:
$$\\Delta H_{\\text{solution}} = \\Delta H_{\\text{lattice}} + \\Delta H_{\\text{hydration}}$$

**Step-by-Step Calculation:**

**(a) Enthalpy of Solution:**
* **For $\\mathrm{MgSO_4}$:**
  $$\\Delta H_{\\text{solution}}(\\mathrm{MgSO_4}) = (+2920) + (-3011) = -91\\text{ kJ mol}^{-1}$$
* **For $\\mathrm{BaSO_4}$:**
  $$\\Delta H_{\\text{solution}}(\\mathrm{BaSO_4}) = (+2469) + (-2443) = +26\\text{ kJ mol}^{-1}$$

**(b) Thermodynamic Justification of Solubility:**
1. **For Magnesium Sulphate ($\\mathrm{MgSO_4}$):**
   * $\\Delta H_{\\text{solution}} = -91\\text{ kJ mol}^{-1}$ is strongly **exothermic**.
   * Small $\\mathrm{Mg^{2+}}$ cation ($r = 72\\text{ pm}$) possesses an exceptionally high charge density ($z/r$), which attracts and orientates water dipoles forcefully, releasing enormous hydration enthalpy ($-3011\\text{ kJ mol}^{-1}$) that vastly outweighs its crystal lattice energy.
   * With $\\Delta H_{\\text{solution}} < 0$ and $\\Delta S_{\\text{solution}} > 0$, the Gibbs free energy of solution $\\Delta G = \\Delta H - T\\Delta S$ is strongly negative ($\\Delta G < 0$), rendering $\\mathrm{MgSO_4}$ highly soluble.
2. **For Barium Sulphate ($\\mathrm{BaSO_4}$):**
   * $\\Delta H_{\\text{solution}} = +26\\text{ kJ mol}^{-1}$ is **endothermic**.
   * Barium cation is significantly larger ($r = 135\\text{ pm}$), so its hydration enthalpy drops dramatically to only $-2443\\text{ kJ mol}^{-1}$.
   * Because sulphate ($r_{\\mathrm{SO_4^{2-}}} = 230\\text{ pm}$) is already very large, expanding the cation size from $\\mathrm{Mg^{2+}}$ to $\\mathrm{Ba^{2+}}$ causes only a minor percentage reduction in lattice energy ($15\\%$ decrease), whereas hydration energy collapses by $19\\%$.
   * As a result, the hydration energy cannot overcome the rigid lattice energy, causing $\\Delta G > 0$. Barium sulphate is insoluble and precipitates immediately ($K_{\\text{sp}} = 1.1 \\times 10^{-10}$).

**Final Answer:**
$$\\boxed{\\Delta H_{\\text{solution}}(\\mathrm{MgSO_4}) = -91\\text{ kJ mol}^{-1}\\text{ (exothermic, soluble)},\\quad \\Delta H_{\\text{solution}}(\\mathrm{BaSO_4}) = +26\\text{ kJ mol}^{-1}\\text{ (endothermic, insoluble)}}`
  }
];



export interface ChemistryUnit10Mcq {
  question: string;
  choices: string[];
  correct: number;
  explanation: string;
  sourceItem: string;
}

export const CHEMISTRY_UNIT10_MCQS: ChemistryUnit10Mcq[] = [
  // Section 10.1 MCQs (Textbook p. 483, Q1–13)
  {
    sourceItem: '10.1-MCQ-1',
    question: 'What do you call the impurities associated with minerals?',
    choices: ['Slag', 'Gangue', 'Flux', 'Ore'],
    correct: 1,
    explanation: 'The earthy, rocky, or siliceous non-metallic impurities naturally associated with minerals in deposits are called gangue or matrix.'
  },
  {
    sourceItem: '10.1-MCQ-2',
    question: 'Point out the metal for which the aluminothermic process is carried out:',
    choices: ['Cr', 'Ni', 'Al', 'Fe'],
    correct: 0,
    explanation: 'The Goldschmidt aluminothermic process is used to reduce highly refractory metal oxides like chromium (Cr2O3) and manganese (Mn3O4), which have higher affinity for oxygen and cannot be cleanly reduced by carbon without forming brittle carbides.'
  },
  {
    sourceItem: '10.1-MCQ-3',
    question: 'Which of the following compositions makes brass?',
    choices: ['Zn + Sn', 'Cu + Sn', 'Zn + Pb', 'Cu + Zn'],
    correct: 3,
    explanation: 'Brass is an alloy composed primarily of Copper (Cu, 60–80%) and Zinc (Zn, 20–40%). (Cu + Sn forms bronze).'
  },
  {
    sourceItem: '10.1-MCQ-4',
    question: 'Which of the following is an acidic flux?',
    choices: ['Borax', 'CaO', 'MgO', 'Dolomite'],
    correct: 0,
    explanation: 'Borax (Na2B4O7·10H2O) and silica (SiO2) are acidic fluxes used to remove basic impurities like FeO and CaO. CaO, MgO, and dolomite are basic fluxes.'
  },
  {
    sourceItem: '10.1-MCQ-5',
    question: 'Which of the following is the chemical formula of haematite?',
    choices: ['$\\mathrm{Fe_2O_3}$', '$\\mathrm{Fe_3O_4}$', '$\\mathrm{FeCO_3}$', '$\\mathrm{FeO}$'],
    correct: 0,
    explanation: 'Haematite is red iron oxide (Fe2O3). Fe3O4 is magnetite, FeCO3 is siderite, and FeO is ferrous oxide.'
  },
  {
    sourceItem: '10.1-MCQ-6',
    question: 'Name the metallurgy by which silver and gold are extracted:',
    choices: ['Pyrometallurgy', 'Electrometallurgy', 'Hydrometallurgy', 'All'],
    correct: 2,
    explanation: 'Silver and gold are extracted by hydrometallurgy using the MacArthur-Forrest cyanide process, where the ore is leached with aqueous NaCN and precipitated by zinc.'
  },
  {
    sourceItem: '10.1-MCQ-7',
    question: 'Which of the following metal extractions is suited best for the pyrometallurgy principle?',
    choices: ['Au', 'Na', 'Ag', 'Cu'],
    correct: 3,
    explanation: 'Copper (Cu) is extracted pyrometallurgically by smelting sulphide ores in blast and reverberatory furnaces. Na is extracted electrometallurgically, while Au and Ag are extracted hydrometallurgically.'
  },
  {
    sourceItem: '10.1-MCQ-8',
    question: 'Which of the following methods is not applied for the dressing (concentration) of ore?',
    choices: ['Froth floatation', 'Calcination', 'Gravity separation', 'Hand picking'],
    correct: 1,
    explanation: 'Calcination is a preliminary thermal conversion process (heating in the absence of air), not a physical ore dressing/concentration process.'
  },
  {
    sourceItem: '10.1-MCQ-9',
    question: 'Pick out the concentration process in which collectors and activators are used:',
    choices: ['Hand picking', 'Leaching', 'Magnetic separation', 'Froth floatation'],
    correct: 3,
    explanation: 'Froth floatation uses collectors (such as sodium ethyl xanthate) to impart hydrophobicity to sulphide ores, and activators/depressants to selectively control floatability.'
  },
  {
    sourceItem: '10.1-MCQ-10',
    question: 'Which of the following ores is subjected to roasting?',
    choices: ['$\\mathrm{CaCO_3}$', '$\\mathrm{ZnS}$', '$\\mathrm{CuCO_3 \\cdot Cu(OH)_2}$', '$\\mathrm{ZnCO_3}$'],
    correct: 1,
    explanation: 'Zinc blende (ZnS) is a sulphide ore, which is roasted in the presence of excess air: 2ZnS + 3O2 -> 2ZnO + 2SO2. Carbonate ores (CaCO3, ZnCO3, malachite) undergo calcination.'
  },
  {
    sourceItem: '10.1-MCQ-11',
    question: 'For which of the following ores is calcination carried out?',
    choices: ['$\\mathrm{ZnCO_3}$', '$\\mathrm{Ag_2S}$', '$\\mathrm{CuS}$', '$\\mathrm{ZnS}$'],
    correct: 0,
    explanation: 'Calamine (ZnCO3) is a carbonate ore and is calcinated in the absence of air to expel CO2: ZnCO3 -> ZnO + CO2. Sulphide ores undergo roasting.'
  },
  {
    sourceItem: '10.1-MCQ-12',
    question: 'During electrochemical refining, at which electrode is pure metal collected?',
    choices: ['Cathode', 'Anode', 'Both poles', 'Neither of them'],
    correct: 0,
    explanation: 'During electrolytic refining, impure metal dissolves from the anode, and pure metal cations migrate to and deposit onto the cathode.'
  },
  {
    sourceItem: '10.1-MCQ-13',
    question: 'Which of the following is applied for metal refining?',
    choices: ['Poling', 'Liquation', 'Oxidation', 'All'],
    correct: 3,
    explanation: 'Poling (for copper), liquation (for tin/lead), and selective oxidation (cupellation) are all established metal refining techniques.'
  },

  // Section 10.2 & 10.3 MCQs (Textbook p. 518–520, Q1–28)
  {
    sourceItem: '10.2-MCQ-1',
    question: 'Which of the following is the valence shell electronic configuration of alkali metals?',
    choices: ['$ns^2$', '$ns^{1-2}$', '$ns^2 np^1$', '$ns^1$'],
    correct: 3,
    explanation: 'Alkali metals (Group 1) have a single s-electron in their outermost principal energy level: ns¹.'
  },
  {
    sourceItem: '10.2-MCQ-2',
    question: 'Pick out the false statement for alkali metals:',
    choices: ['Alkali metals can be easily cut with a knife.', 'Alkali metals show +1 oxidation state.', 'Alkali metals are stored under water.', 'The I.P. values of alkali metals decrease down the group.'],
    correct: 2,
    explanation: 'Alkali metals react violently with water to liberate hydrogen and catch fire. Therefore, they are never stored under water, but under inert hydrocarbons like kerosene or paraffin oil.'
  },
  {
    sourceItem: '10.2-MCQ-3',
    question: 'Which of the following properties is shown by alkali metals?',
    choices: ['Electropositive', 'Electronegative', 'Neutral', 'Non-metallic'],
    correct: 0,
    explanation: 'Alkali metals possess very low ionization enthalpies and readily lose their single valence electron to form M⁺ cations, behaving as strongly electropositive elements.'
  },
  {
    sourceItem: '10.2-MCQ-4',
    question: 'What is the color of the flame produced by caesium metal?',
    choices: ['Red violet', 'Blue', 'Yellow', 'White'],
    correct: 1,
    explanation: 'Caesium produces a sky blue flame (455.5 nm) in a Bunsen burner flame due to electron excitation and de-excitation.'
  },
  {
    sourceItem: '10.2-MCQ-5',
    question: 'Alkali metals dissolving in liquid ammonia give a blue colored solution. This is due to the formation of:',
    choices: ['Ammoniated ions', 'Ammoniated metal cations & ammoniated electrons', 'Ammoniated metal cations only', 'Ammoniated electrons only'],
    correct: 3,
    explanation: 'The characteristic deep blue color of dilute alkali metal solutions in liquid ammonia is caused specifically by the absorption of red wavelengths by ammoniated (solvated) electrons [e(NH3)y]⁻.'
  },
  {
    sourceItem: '10.2-MCQ-6',
    question: 'Which of the following alkali metals cannot form a superoxide?',
    choices: ['Potassium', 'Sodium', 'Lithium', 'Caesium'],
    correct: 2,
    explanation: 'Lithium has a very small cation (Li⁺) with a strong positive field that polarizes and decomposes the large superoxide ion (O2⁻). Hence, lithium forms only normal monoxide (Li2O), not superoxide.'
  },
  {
    sourceItem: '10.2-MCQ-7',
    question: 'Which pair of atomic numbers represents s-block elements?',
    choices: ['19, 56', '18, 56', '12, 15', '7, 9'],
    correct: 0,
    explanation: 'Z = 19 is Potassium [Ar] 4s¹ (Group 1) and Z = 56 is Barium [Xe] 6s² (Group 2), both of which are s-block elements.'
  },
  {
    sourceItem: '10.2-MCQ-8',
    question: 'Which of the following possesses the lowest melting point?',
    choices: ['K', 'Li', 'Na', 'Cs'],
    correct: 3,
    explanation: 'Metallic bond strength weakens as atomic size increases. Caesium (Cs) has the largest atomic radius in Group 1, giving it the weakest metallic lattice and lowest melting point (28.5 °C).'
  },
  {
    sourceItem: '10.2-MCQ-9',
    question: 'Name the principle used for the extraction of sodium from halide ores like NaCl:',
    choices: ['Pyrometallurgy', 'Hydrometallurgy', 'Electrometallurgy', 'Magnetic separation'],
    correct: 2,
    explanation: 'Sodium is extracted electrometallurgically by the electrolysis of molten anhydrous NaCl in Down\'s cell.'
  },
  {
    sourceItem: '10.2-MCQ-10',
    question: 'Which of the following processes is used to prepare sodium metal commercially by electrolysis of fused NaCl?',
    choices: ["Down's process", 'Solvay process', "Castner & Kellner's cell", 'Nelson cell'],
    correct: 0,
    explanation: 'Down\'s process electrolyzes molten NaCl + CaCl2 to produce sodium metal and chlorine gas. (Solvay makes Na2CO3, Castner-Kellner and Nelson cells make NaOH).'
  },
  {
    sourceItem: '10.2-MCQ-11',
    question: 'What happens at the anode during the electrolysis of fused NaCl?',
    choices: ['$\\mathrm{Na^-}$ ions are oxidized', '$\\mathrm{Cl^-}$ ions are oxidized', '$\\mathrm{Cl^-}$ ions are reduced', '$\\mathrm{Na^+}$ ions are reduced'],
    correct: 1,
    explanation: 'At the graphite anode, chloride anions lose electrons (oxidation) to form chlorine gas: 2Cl⁻ -> Cl2(g) + 2e⁻.'
  },
  {
    sourceItem: '10.2-MCQ-12',
    question: 'By which of the following is sodium metal extracted?',
    choices: ['Heating sodium oxide with hydrogen', 'Heating sodium oxide with carbon', 'Electrolysis of fused sodium chloride', 'Electrolysis of aqueous sodium chloride'],
    correct: 2,
    explanation: 'Sodium is extracted by the electrolysis of fused (molten) sodium chloride. Electrolysis of aqueous NaCl discharges H2 at the cathode, not Na.'
  },
  {
    sourceItem: '10.2-MCQ-13',
    question: 'Which of the following is the most abundant alkali metal in nature?',
    choices: ['Sodium', 'Lithium', 'Caesium', 'Rubidium'],
    correct: 0,
    explanation: 'Sodium is the most abundant alkali metal (and 6th most abundant element in the Earth\'s crust, ~2.6% by mass).'
  },
  {
    sourceItem: '10.2-MCQ-14',
    question: 'Which metal is present in the mineral Chile saltpeter?',
    choices: ['Potassium', 'Calcium', 'Lithium', 'Sodium'],
    correct: 3,
    explanation: 'Chile saltpeter is sodium nitrate (NaNO3). (Indian saltpeter is potassium nitrate, KNO3).'
  },
  {
    sourceItem: '10.2-MCQ-15',
    question: 'What is the molecular formula of Borax?',
    choices: ['$\\mathrm{NaNO_3}$', '$\\mathrm{Na_2B_4O_7 \\cdot 10H_2O}$', '$\\mathrm{NaCl}$', '$\\mathrm{NaAlSiO_3}$'],
    correct: 1,
    explanation: 'Borax is sodium tetraborate decahydrate: Na2B4O7·10H2O.'
  },
  {
    sourceItem: '10.2-MCQ-16',
    question: "What is the purpose of adding CaCl2 during the extraction of sodium metal in Down's process?",
    choices: ['To increase the melting point of NaCl', 'To increase the reactivity of chlorine', 'To decrease the melting point of NaCl', 'To stop the formation of Cl2 gas'],
    correct: 2,
    explanation: 'Adding CaCl2 (~60%) lowers the melting point of NaCl from 801 °C to approximately 580–600 °C, preventing sodium vaporization and reducing fuel costs.'
  },
  {
    sourceItem: '10.2-MCQ-17',
    question: 'During electrolysis of a concentrated aqueous solution of NaCl, what is the product at the cathode?',
    choices: ['Sodium', 'Hydrogen', 'Oxygen', 'Chlorine'],
    correct: 1,
    explanation: 'In aqueous solution, H⁺ (from water) has a much higher reduction potential (-0.83 V in alkaline medium) than Na⁺ (-2.71 V). Therefore, H⁺ discharges preferentially, evolving hydrogen gas (H2).'
  },
  {
    sourceItem: '10.2-MCQ-18',
    question: 'Pick out the alkaline earth metal:',
    choices: ['Sr', 'Sn', 'Pb', 'Cs'],
    correct: 0,
    explanation: 'Strontium (Sr, Z = 38) is an alkaline earth metal (Group 2). Sn and Pb are Group 14 metals; Cs is Group 1.'
  },
  {
    sourceItem: '10.2-MCQ-19',
    question: 'Pick out the false statement for alkaline earth metals:',
    choices: ['They are softer than alkali metals.', 'They show +2 oxidation states.', 'They are highly reactive.', 'They produce alkali when dissolved in water.'],
    correct: 0,
    explanation: 'Alkaline earth metals are harder, denser, and have higher melting points than alkali metals because they contribute two valence electrons to metallic bonding.'
  },
  {
    sourceItem: '10.2-MCQ-20',
    question: 'Which of the following imparts an apple green color to a Bunsen flame?',
    choices: ['Mg', 'Ba', 'Sr', 'Ca'],
    correct: 1,
    explanation: 'Barium (Ba) imparts a characteristic apple green flame (554 nm). Ca gives brick red; Sr gives crimson red; Mg gives no color.'
  },
  {
    sourceItem: '10.2-MCQ-21',
    question: 'What is the molecular formula of bleaching powder?',
    choices: ['$\\mathrm{CaOCl_2 \\cdot H_2O}$', '$\\mathrm{CaOCl \\cdot Ca(OH)_2}$', '$\\mathrm{CaOCl_2}$', '$\\mathrm{CaCl_2}$'],
    correct: 2,
    explanation: 'Bleaching powder is calcium oxychloride, represented by the formula CaOCl2 (or Ca(OCl)Cl).'
  },
  {
    sourceItem: '10.2-MCQ-22',
    question: 'Which of the following oxidation states is exhibited by alkaline earth metals in their stable compounds?',
    choices: ['0', '+1', '-1', '+2'],
    correct: 3,
    explanation: 'All alkaline earth metals strictly exhibit the +2 oxidation state due to the loss of both ns² valence electrons.'
  },
  {
    sourceItem: '10.2-MCQ-23',
    question: 'Which of the following compounds is produced when calcium is exposed to air?',
    choices: ['Calcium oxalate', 'Calcium hydride', 'Calcium oxide', 'Calcium hydroxide'],
    correct: 2,
    explanation: 'When calcium metal is exposed to air, it burns/reacts with atmospheric oxygen and nitrogen to form calcium oxide (CaO) and calcium nitride (Ca3N2).'
  },
  {
    sourceItem: '10.2-MCQ-24',
    question: 'What is the chemical formula of quicklime?',
    choices: ['$\\mathrm{CaO}$', '$\\mathrm{MgO}$', '$\\mathrm{CaOCl_2}$', '$\\mathrm{Ag_2O}$'],
    correct: 0,
    explanation: 'Quicklime is anhydrous calcium oxide (CaO), produced by calcining limestone (CaCO3).'
  },
  {
    sourceItem: '10.2-MCQ-25',
    question: 'Which one of the following carbonates is the least soluble in water?',
    choices: ['$\\mathrm{CaCO_3}$', '$\\mathrm{MgCO_3}$', '$\\mathrm{SrCO_3}$', '$\\mathrm{BaCO_3}$'],
    correct: 3,
    explanation: 'The solubility of alkaline earth metal carbonates decreases down the group. Barium carbonate (BaCO3) has the lowest hydration enthalpy relative to lattice energy and is the least soluble.'
  },
  {
    sourceItem: '10.2-MCQ-26',
    question: 'Which of the following is the most soluble sulphate?',
    choices: ['$\\mathrm{BeSO_4}$', '$\\mathrm{MgSO_4}$', '$\\mathrm{CaSO_4}$', '$\\mathrm{SrSO_4}$'],
    correct: 0,
    explanation: 'The solubility of Group 2 sulphates decreases down the group. BeSO4 has the smallest cation (Be²⁺) with the highest hydration enthalpy, making it the most soluble.'
  },
  {
    sourceItem: '10.2-MCQ-27',
    question: 'What is the general trend of thermal stability of nitrates of Group IIA metals?',
    choices: [
      'Be(NO3)2 < Ca(NO3)2 < Mg(NO3)2 < Ba(NO3)2',
      'Ba(NO3)2 < Ca(NO3)2 < Mg(NO3)2 < Be(NO3)2',
      'Be(NO3)2 < Mg(NO3)2 < Ca(NO3)2 < Ba(NO3)2',
      'Ca(NO3)2 < Be(NO3)2 < Mg(NO3)2 < Ba(NO3)2'
    ],
    correct: 2,
    explanation: 'Thermal stability increases down Group 2 as cation size increases and polarizing power decreases: Be(NO3)2 < Mg(NO3)2 < Ca(NO3)2 < Ba(NO3)2.'
  },
  {
    sourceItem: '10.2-MCQ-28',
    question: 'Which of the following has the highest thermal stability?',
    choices: ['$\\mathrm{BeSO_4}$', '$\\mathrm{CaSO_4}$', '$\\mathrm{MgSO_4}$', '$\\mathrm{BaSO_4}$'],
    correct: 3,
    explanation: 'Thermal stability of sulphates increases down the group because Ba²⁺ has the largest ionic radius and lowest polarizing power, creating minimal distortion of the sulphate anion.'
  }
];



export interface ChemistryUnit10QuestionPart {
  label: string;
  prompt: string;
  answer: string;
}

export interface ChemistryUnit10Question {
  sourceId: string;
  question: string;
  subparts?: ChemistryUnit10QuestionPart[];
  answer?: string;
  visual?: 'downs-cell' | 'blast-furnace' | 'reverberatory-furnace' | 'froth-floatation' | 'poling-process' | 'cation-polarization' | 'metallurgy-flowchart';
  important?: boolean;
}

export const CHEMISTRY_UNIT10_SHORT: ChemistryUnit10Question[] = [
  // Section 10.1 Short Answer Questions (Textbook p. 484–485, Q1–Q18)
  {
    sourceId: '10.1-SA-1',
    question: 'Define minerals and ores, explain alloys, flux and matrix, and metalloids.',
    subparts: [
      {
        label: 'a',
        prompt: 'Define minerals and ores with examples.',
        answer: '**Minerals:** Naturally occurring inorganic substances found in the Earth\'s crust having a definite chemical composition and crystalline structure, in which metals exist in free or combined states (e.g., bauxite $\\mathrm{Al_2O_3 \\cdot 2H_2O}$, clay $\\mathrm{Al_2O_3 \\cdot 2SiO_2 \\cdot 2H_2O}$, haematite $\\mathrm{Fe_2O_3}$, iron pyrites $\\mathrm{FeS_2}$).\n\n**Ores:** Those minerals from which metals can be extracted conveniently, safely, and economically on a commercial scale. For example, bauxite is an ore of aluminium (clay is not), and haematite is an ore of iron (iron pyrites is not).'
      },
      {
        label: 'b',
        prompt: 'What are alloys? Why are they made?',
        answer: '**Alloys:** Homogeneous metallic mixtures of two or more metals, or a metal with a non-metal (like carbon in steel), prepared by fusing the components together.\n\n**Reasons for Making Alloys:**\n1. **To enhance mechanical strength and hardness:** Pure copper and gold are soft; alloying with zinc (brass) or copper/silver hardens them.\n2. **To prevent atmospheric corrosion:** Iron rusts easily, but stainless steel (iron + chromium + nickel) forms a passive, non-reactive oxide film that resists corrosion.\n3. **To modify melting points:** Solder (lead + tin) has a lower melting point than either constituent.\n4. **To improve casting properties and luster:** Bronze expands slightly upon solidification, ensuring sharp mold reproduction.'
      },
      {
        label: 'c',
        prompt: 'Show your acquaintances with the terms: flux and matrix.',
        answer: '**Matrix (Gangue):** The unwanted, non-metallic, earthy, rocky, or siliceous impurities (e.g., sand $\\mathrm{SiO_2}$, limestone $\\mathrm{CaCO_3}$, clay) associated with minerals in mined deposits.\n\n**Flux:** A chemical substance intentionally added during smelting that chemically reacts with the infusible gangue to form an easily fusible, low-density molten product called **slag**:\n* **Acidic flux** (e.g., $\\mathrm{SiO_2}$, borax) removes basic gangue ($\\mathrm{FeO + SiO_2 \\rightarrow FeSiO_3}$).\n* **Basic flux** (e.g., $\\mathrm{CaO}$, $\\mathrm{CaCO_3}$) removes acidic gangue ($\\mathrm{CaO + SiO_2 \\rightarrow CaSiO_3}$).'
      },
      {
        label: 'd',
        prompt: 'What are metalloids? Give some examples.',
        answer: '**Metalloids:** Chemical elements whose physical and chemical properties are intermediate between typical metals and non-metals. They are semiconductors whose electrical conductivity increases with temperature, and they typically form amphoteric or weakly acidic oxides.\n\n**Examples:** Silicon ($\\mathrm{Si}$), Germanium ($\\mathrm{Ge}$), Arsenic ($\\mathrm{As}$), Antimony ($\\mathrm{Sb}$), Tellurium ($\\mathrm{Te}$), and Polonium ($\\mathrm{Po}$).'
      }
    ]
  },
  {
    sourceId: '10.1-SA-2',
    question: 'What is metallurgy? Briefly explain pyrometallurgy and electrometallurgy.',
    answer: '**Metallurgy:** The branch of materials science and technology concerned with the commercial extraction of metals from their ores and their subsequent purification and refinement.\n\n* **Pyrometallurgy:** Extraction of metals using high temperatures and chemical reducing agents (carbon, coke, carbon monoxide). It is applied to moderately reactive metals like iron, copper, zinc, and lead, utilizing operations such as calcination, roasting, and smelting in blast or reverberatory furnaces.\n* **Electrometallurgy:** Extraction of highly electropositive metals (such as sodium, potassium, calcium, magnesium, and aluminium) by the electrolytic reduction of their fused (molten) anhydrous salts or oxides in an electrolytic cell.'
  },
  {
    sourceId: '10.1-SA-3',
    question: 'What types of metals are extracted by hydrometallurgy?',
    answer: 'Hydrometallurgy is used for the extraction of **low reactivity, noble, or electrochemically less electropositive metals**, primarily **Gold ($\\mathrm{Au}$)**, **Silver ($\\mathrm{Ag}$)**, and sometimes low-grade copper ores.\n\nIn this method, the pulverized ore is selectively leached using a chemical complexing solvent (such as dilute aqueous sodium cyanide, $\\mathrm{NaCN}$) in the presence of atmospheric oxygen, forming a soluble coordination complex. The metal is then recovered by reductive displacement with a more electropositive, inexpensive metal like zinc dust:\n$$4\\mathrm{Ag} + 8\\mathrm{NaCN} + 2\\mathrm{H_2O} + \\mathrm{O_2} \\rightarrow 4\\mathrm{Na[Ag(CN)_2]} + 4\\mathrm{NaOH}$$\n$$2\\mathrm{Na[Ag(CN)_2]} + \\mathrm{Zn} \\rightarrow \\mathrm{Na_2[Zn(CN)_4]} + 2\\mathrm{Ag}\\downarrow$$'
  },
  {
    sourceId: '10.1-SA-4',
    question: 'Give scientific reasons for metallurgical observations.',
    subparts: [
      {
        label: 'a',
        prompt: "''All ores are minerals but all minerals are not ores''. Justify this statement.",
        answer: 'Minerals are naturally occurring inorganic substances containing metals found in the Earth\'s crust. However, a mineral is classified as an **ore** only when the metal can be extracted from it **conveniently, safely, and economically on a commercial scale**.\n\nFor example, both bauxite ($\\mathrm{Al_2O_3 \\cdot 2H_2O}$) and clay ($\\mathrm{Al_2O_3 \\cdot 2SiO_2 \\cdot 2H_2O}$) are minerals of aluminium. However, aluminium can be extracted profitably on an industrial scale only from bauxite; extraction from clay is commercially unfeasible. Hence, bauxite is an ore, whereas clay is merely a mineral.'
      },
      {
        label: 'b',
        prompt: 'Why are alkali metals not extracted by carbon reduction process?',
        answer: 'Alkali metals cannot be extracted by carbon reduction for two fundamental reasons:\n1. **Extremely high electropositivity and chemical affinity:** Alkali metals have a much higher affinity for oxygen and halogens than carbon does. Thermodynamically, the free energy change ($\\Delta G^\\circ$) for carbon reducing alkali metal oxides is positive even at extremely high temperatures.\n2. **Formation of carbides:** At the high temperatures required for reduction, alkali metals react directly with carbon to form brittle, highly stable metal carbides (e.g., $\\mathrm{Na_2C_2}$) rather than free metals.'
      },
      {
        label: 'c',
        prompt: 'Why are sulphide ores roasted rather than calcinated?',
        answer: 'Calcination involves heating in the absence of air, which thermal decomposes carbonates and drives out moisture. Sulphide ores (like $\\mathrm{ZnS, CuFeS_2, PbS}$) cannot undergo thermal decomposition in the absence of air because they do not contain volatile oxygenated species.\n\nIn contrast, **roasting** provides excess atmospheric oxygen, which exothermically oxidizes metal sulphides into porous metal oxides while converting sulphur into gaseous sulphur dioxide ($\\mathrm{SO_2\\uparrow}$):\n$$2\\mathrm{ZnS} + 3\\mathrm{O_2} \\xrightarrow{\\Delta} 2\\mathrm{ZnO} + 2\\mathrm{SO_2\\uparrow}$$\nMetal oxides are far easier to reduce with carbon or carbon monoxide during subsequent smelting than sulphides.'
      }
    ]
  },
  {
    sourceId: '10.1-SA-5',
    question: 'Differentiate between key metallurgical processes.',
    subparts: [
      {
        label: 'a',
        prompt: 'Calcination and Roasting',
        answer: '* **Calcination:** Heating the concentrated ore strongly below its melting point in the **absence or limited supply of air**. Applied to hydrated oxides and carbonate ores ($\\mathrm{ZnCO_3 \\rightarrow ZnO + CO_2\\uparrow}$).\n* **Roasting:** Heating the concentrated ore strongly below its melting point in the **regular presence of excess air**. Applied to sulphide ores ($2\\mathrm{ZnS} + 3\\mathrm{O_2} \\rightarrow 2\\mathrm{ZnO} + 2\\mathrm{SO_2\\uparrow}$).'
      },
      {
        label: 'b',
        prompt: 'Electrometallurgy and Hydrometallurgy',
        answer: '* **Electrometallurgy:** Extraction of highly electropositive metals (Group 1, Group 2, aluminium) by the electrolysis of their molten (fused) anhydrous halides or oxides.\n* **Hydrometallurgy:** Extraction of noble or low-reactivity metals (gold, silver) by dissolving the ore in an aqueous complexing solvent (leaching) followed by chemical displacement with a more electropositive metal.'
      },
      {
        label: 'c',
        prompt: 'Pyrometallurgy and Hydrometallurgy',
        answer: '* **Pyrometallurgy:** Involves high-temperature thermal operations (calcination, roasting, smelting in furnaces) using thermal carbon reduction for moderate-reactivity metals ($\\mathrm{Fe, Cu, Zn, Pb}$).\n* **Hydrometallurgy:** Operates at low/ambient temperatures in aqueous solution using selective chemical dissolution and precipitation for noble metals ($\\mathrm{Ag, Au}$).'
      },
      {
        label: 'd',
        prompt: 'Gangue and Flux',
        answer: '* **Gangue (Matrix):** Unwanted, earthy, siliceous, or rocky impurities associated with minerals in ore deposits.\n* **Flux:** A chemical reagent added intentionally during smelting to convert infusible gangue into fusible slag ($\\mathrm{Gangue + Flux \\rightarrow Slag}$).'
      },
      {
        label: 'e',
        prompt: 'Poling and Liquation',
        answer: '* **Poling:** Refining crude molten metal (like copper containing $\\mathrm{Cu_2O}$) by stirring with green wooden poles; hydrocarbon gases released reduce oxide impurities back to metal.\n* **Liquation:** Refining metals with low melting points (like tin and lead) by heating them on a sloping hearth; the pure molten metal flows down, leaving higher-melting impurities behind.'
      },
      {
        label: 'f',
        prompt: 'Metalloids and Amalgam',
        answer: '* **Metalloids:** Pure chemical elements displaying intermediate properties between metals and non-metals (e.g., $\\mathrm{Si, Ge, As}$).\n* **Amalgam:** An alloy of mercury ($\\mathrm{Hg}$) with one or more other metals (e.g., sodium amalgam $\\mathrm{Na/Hg}$, dental amalgam).'
      },
      {
        label: 'g',
        prompt: 'Self-reduction and Electrochemical reduction',
        answer: '* **Self-reduction:** Thermal reduction occurring in copper and lead extraction without external reducing agents; partially roasted oxide reacts with unroasted sulphide ($2\\mathrm{Cu_2O} + \\mathrm{Cu_2S} \\rightarrow 6\\mathrm{Cu} + \\mathrm{SO_2}$).\n* **Electrochemical reduction:** Reduction of metal cations at a cathode driven by an external electric current during molten salt electrolysis.'
      },
      {
        label: 'h',
        prompt: 'Carbon reduction process and Alumino-thermic process',
        answer: '* **Carbon reduction:** Reduction of metal oxides using coke/carbon monoxide in a blast furnace at moderate to high temperatures ($\\mathrm{Fe_2O_3 + 3CO \\rightarrow 2Fe + 3CO_2}$).\n* **Alumino-thermic process:** Reduction of highly refractory metal oxides ($\\mathrm{Cr_2O_3, Mn_3O_4}$) using aluminium powder as a powerful reducing agent, reaching temperatures of $3000^\\circ\\mathrm{C}$.'
      }
    ]
  },
  {
    sourceId: '10.1-SA-6',
    question: 'Write a comprehensive note on: Gangue, flux, and slag.',
    answer: '1. **Gangue (Matrix):** Non-metallic, earthy impurities naturally mixed with the ore (e.g., quartz $\\mathrm{SiO_2}$, limestone $\\mathrm{CaCO_3}$, clay). Gangue raises the melting point and impairs metal recovery.\n2. **Flux:** A chemical substance added to the furnace charge to chemically react with gangue:\n   * *Acidic flux* (silica $\\mathrm{SiO_2}$) removes basic impurities ($\\mathrm{FeO + SiO_2 \\rightarrow FeSiO_3}$).\n   * *Basic flux* (limestone $\\mathrm{CaCO_3}$, quicklime $\\mathrm{CaO}$) removes acidic impurities ($\\mathrm{CaO + SiO_2 \\rightarrow CaSiO_3}$).\n3. **Slag:** The easily fusible, low-density glassy melt formed by the reaction between flux and gangue. Because slag floats on top of molten metal, it protects the metal from re-oxidation and is tapped off separately.'
  },
  {
    sourceId: '10.1-SA-7',
    question: 'Describe the steps involved in metallurgy.',
    answer: 'The major steps involved in extracting a pure metal from its crude mined ore are:\n1. **Crushing and Pulverization:** Large boulders are reduced to gravel in jaw crushers and then pulverized to fine powder in ball mills.\n2. **Concentration (Dressing):** Removal of gangue via gravity separation, froth floatation (for sulphides), magnetic separation, or chemical leaching.\n3. **Preliminary Thermal Treatment:** Converting the concentrated ore to anhydrous oxide by calcination (in absence of air) or roasting (in presence of air).\n4. **Reduction (Smelting):** Reducing metal oxide to crude free metal using carbon reduction, thermite reduction, auto-reduction, or electrolysis.\n5. **Refining:** Purifying crude metal by liquation, distillation, poling, or electrolytic refining.'
  },
  {
    sourceId: '10.1-SA-8',
    visual: 'metallurgy-flowchart',
    important: true,
    question: 'Draw a flow sheet diagram showing different steps involved in the extraction of metal from its ore.',
    answer: `**Comprehensive Metallurgical Extraction Flow Sheet & Stepwise Operations:**

| Extraction Stage | Technical Operation | Principle & Industrial Methods | Example Chemical Transformation |
| :--- | :--- | :--- | :--- |
| **1. Crushing & Pulverization** | Mechanical comminution | Jaw crushers break giant mined boulders into pebble sizes; ball/stamp mills pulverize into fine powder to expose mineral particles. | $\\mathrm{Solid\\ Ore\\ Boulders \\xrightarrow{Crush/Grind} Fine\\ Powder}$ |
| **2. Concentration (Beneficiation)** | Removal of rocky/earthy gangue ($\\mathrm{SiO_2}$, silicates) | • **Gravity Separation:** Heavy oxide ores sink in running water stream ($Fe_2O_3, SnO_2$).<br/>• **Froth Floatation:** Sulphides preferentially wetted by pine oil float in froth ($ZnS, CuFeS_2$).<br/>• **Magnetic Separation:** Separates magnetic tinstone from non-magnetic wolframite.<br/>• **Leaching:** Chemical dissolution (Bayer's NaOH for bauxite; NaCN for gold/silver). | $\\mathrm{Ore + Gangue \\xrightarrow{Beneficiation} Enriched\\ Ore + Tailings}$ |
| **3. Conversion to Oxide** | Thermal treatment below melting point | • **Calcination:** Heating in absence/restricted air to decompose carbonates and expel hydrates in reverberatory furnace.<br/>• **Roasting:** Heating in excess air below melting point to oxidize sulphides and expel volatile oxides ($SO_2, As_2O_3$). | $\\mathrm{CaCO_3 \\xrightarrow{\\Delta} CaO + CO_2\\uparrow}$<br/>$\\mathrm{2ZnS + 3O_2 \\xrightarrow{\\Delta} 2ZnO + 2SO_2\\uparrow}$ |
| **4. Reduction (Smelting)** | Chemical/electrochemical conversion of oxide to free metal | • **Carbon Reduction (Smelting):** Roasted ore + coke + flux heated in Blast Furnace.<br/>• **Auto-reduction:** Unroasted sulphide reduces roasted oxide without external reducer.<br/>• **Thermite (Goldschmidt):** Al powder reduces refractory oxides ($Cr_2O_3, Mn_3O_4$).<br/>• **Electrolytic Reduction:** Molten salt electrolysis for highly electropositive metals ($Na, Mg, Al$). | $\\mathrm{Fe_2O_3 + 3CO \\xrightarrow{\\Delta} 2Fe + 3CO_2}$<br/>$\\mathrm{2Cu_2O + Cu_2S \\xrightarrow{\\Delta} 6Cu + SO_2\\uparrow}$ |
| **5. Refining (Purification)** | Elimination of residual trace impurities | • **Liquation:** Sloping hearth for low-melting metals ($Bi, Sn, Pb$).<br/>• **Distillation:** Volatile metals distilled off ($Zn, Cd, Hg$).<br/>• **Poling:** Green wood poles liberate reducing gases to reduce dissolved $Cu_2O$.<br/>• **Electrolytic Refining:** Impure anode dissolves; ultra-pure metal ($>99.99\\%$) deposits on cathode. | $\\mathrm{Cu_{(impure\\ anode)} \\longrightarrow Cu^{2+} + 2e^- \\longrightarrow Cu_{(pure\\ cathode)}}$ |`
  },
  {
    sourceId: '10.1-SA-9',
    question: 'What are metalloids? Give some examples. Write the general characteristics of metalloids.',
    answer: '**Metalloids:** Chemical elements exhibiting borderline electrical, chemical, and physical characteristics between electropositive metals and electronegative non-metals.\n\n* **Examples:** Silicon ($\\mathrm{Si}$), Germanium ($\\mathrm{Ge}$), Arsenic ($\\mathrm{As}$), Antimony ($\\mathrm{Sb}$), Tellurium ($\\mathrm{Te}$).\n* **General Characteristics:**\n  1. Physically appear metallic with a lustrous sheen, but are mechanically brittle like non-metals.\n  2. Possess intermediate electrical conductivity that increases with temperature (semiconductors), making them foundational in microelectronics.\n  3. Form covalent bonds in most chemical compounds.\n  4. Their oxides (such as $\\mathrm{As_2O_3}$ and $\\mathrm{Sb_2O_3}$) are amphoteric or weakly acidic.'
  },
  {
    sourceId: '10.1-SA-10',
    question: 'What do you mean by alloys? Why are they prepared? Give some examples of alloys.',
    answer: '**Alloys:** Homogeneous mixtures or solid solutions of two or more metals, or a metal with a non-metal, prepared by melting the constituents together.\n\n* **Purposes of Preparation:**\n  1. **Improve Tensile Strength:** Pure iron is soft and ductile; alloying with $0.1\\text{--}1.5\\%$ carbon produces high-tensile steel.\n  2. **Prevent Corrosion:** Stainless steel (iron + chromium + nickel) does not rust in moist air.\n  3. **Modify Melting Point:** Solder ($\\mathrm{Pb + Sn}$) has a lower melting point than either lead or tin.\n  4. **Increase Hardness:** Brass ($\\mathrm{Cu + Zn}$) is substantially harder than pure copper.\n* **Examples:** Brass ($\\mathrm{Cu + Zn}$), Bronze ($\\mathrm{Cu + Sn}$), Stainless Steel ($\\mathrm{Fe + Cr + Ni + C}$), Duralumin ($\\mathrm{Al + Cu + Mg + Mn}$).'
  },
  {
    sourceId: '10.1-SA-11',
    question: 'What is an amalgam? Write its importance.',
    answer: '**Amalgam:** An alloy of mercury ($\\mathrm{Hg}$) with one or more other metals (which can be solid or liquid depending on mercury content).\n\n* **Importance and Applications:**\n  1. **Sodium Amalgam ($\\mathrm{Na/Hg}$):** Used as a convenient, controlled reducing agent in organic chemistry; the presence of mercury moderates the vigorous reactivity of sodium with water.\n  2. **Dental Amalgam:** An alloy of silver, tin, copper, and mercury used extensively for filling dental cavities because it sets into a hard, wear-resistant, long-lasting restoration.\n  3. **Gold and Silver Extraction:** Historic patio amalgamation process where mercury dissolves native gold and silver to form amalgams, which are then heated to distill off mercury.\n  4. **Zinc Amalgam ($\\mathrm{Zn/Hg}$):** Used in the Clemmensen reduction of aldehydes and ketones.'
  },
  {
    sourceId: '10.1-SA-12',
    question: 'Write a brief note on crushing and concentration techniques.',
    subparts: [
      {
        label: 'a',
        prompt: 'Pyrometallurgy',
        answer: 'The extraction and refining of metals through high-temperature thermal chemical processes. It involves preliminary roasting or calcination followed by smelting in blast or reverberatory furnaces using carbon, coke, or carbon monoxide as reducing agents.'
      },
      {
        label: 'b',
        prompt: 'Crushing and Pulverization',
        answer: 'The mechanical reduction of massive mined ore boulders into gravel-sized lumps using mechanical jaw crushers, followed by grinding into a fine, flour-like powder using rotating cylindrical ball mills containing hard steel balls.'
      },
      {
        label: 'c',
        prompt: 'Gravity Separation Technique',
        answer: 'A physical concentration method based on the difference in specific gravity between heavy ore particles and lighter gangue particles. Finely powdered ore is washed with an upward stream of water or washed over vibrating corrugated Wilfley tables; lighter gangue is carried away while heavy ore settles.'
      },
      {
        label: 'd',
        prompt: 'Froth Floatation',
        answer: 'A beneficiation technique specifically for sulphide ores based on differential wetting: sulphide particles are preferentially wetted by pine oil and float with air bubbles, whereas earthy gangue is wetted by water and sinks.'
      }
    ]
  },
  {
    sourceId: '10.1-SA-13',
    question: 'Show your familiarity with metal reduction and refining methods.',
    subparts: [
      {
        label: 'a',
        prompt: 'Distillation',
        answer: 'Refining technique based on the difference in boiling points between volatile metals and non-volatile impurities. Applied to low-boiling metals: Zinc (b.p. $907^\\circ\\mathrm{C}$), Cadmium (b.p. $767^\\circ\\mathrm{C}$), and Mercury (b.p. $357^\\circ\\mathrm{C}$).'
      },
      {
        label: 'b',
        prompt: 'Poling',
        answer: 'Refining crude molten metal (such as blister copper containing cuprous oxide) by stirring with poles of fresh green wood. Thermal decomposition of wood releases reducing methane ($\\mathrm{CH_4}$) and other hydrocarbon gases that reduce $\\mathrm{Cu_2O}$ back to copper.'
      },
      {
        label: 'c',
        prompt: 'Electrolytic Refining',
        answer: 'Purification where impure metal forms the anode and a thin sheet of pure metal forms the cathode in an acidified electrolyte. Pure metal deposits at the cathode, while noble impurities collect as anode mud.'
      },
      {
        label: 'd',
        prompt: 'Self-reduction',
        answer: 'Reduction process in which a portion of a sulphide ore is roasted to oxide, which then reacts at elevated temperatures with unroasted sulphide to yield free metal without external reducing agents ($2\\mathrm{Cu_2O} + \\mathrm{Cu_2S} \\rightarrow 6\\mathrm{Cu} + \\mathrm{SO_2}$).'
      },
      {
        label: 'e',
        prompt: 'Thermite Process',
        answer: 'Goldschmidt reduction of refractory metal oxides ($\\mathrm{Cr_2O_3, Mn_3O_4}$) using aluminium powder as reducing agent, initiated by a barium peroxide fuse and reaching temperatures of $3000^\\circ\\mathrm{C}$.'
      }
    ]
  },
  {
    sourceId: '10.1-SA-14',
    question: 'What do you mean by refractory material? Give some examples. How would you remove them during extraction of metal?',
    answer: '**Refractory Material:** Inorganic chemical substances capable of withstanding extremely high furnace temperatures ($>1500^\\circ\\mathrm{C}$) without melting, softening, or undergoing chemical deformation.\n\n* **Examples:** Magnesia ($\\mathrm{MgO}$, m.p. $2852^\\circ\\mathrm{C}$), Quicklime ($\\mathrm{CaO}$, m.p. $2572^\\circ\\mathrm{C}$), Silica ($\\mathrm{SiO_2}$), Alumina ($\\mathrm{Al_2O_3}$), and Fireclay.\n* **Removal during Extraction:** If refractory materials are present as gangue in the furnace charge, they are removed by adding an appropriate **flux** (acidic flux for basic refractory gangue; basic flux for acidic refractory gangue) to convert them into a low-melting, easily fusible **slag** that floats and is tapped off.'
  },
  {
    sourceId: '10.1-SA-15',
    question: 'What is smelting? Write its significance in metallurgy.',
    answer: '**Smelting:** The high-temperature pyrometallurgical reduction process in which roasted or calcinated ore is mixed with coke (carbon) and flux, and heated above the melting point of the metal in a furnace (blast furnace or reverberatory furnace), causing the ore to reduce into molten free metal while gangue combines with flux to form molten slag.\n\n**Significance:**\n1. Reduces metal oxides to molten crude metal on a massive, continuous scale.\n2. Converts infusible solid gangue into a light, fluid slag that floats and is easily separated.\n3. Forms the core extractive step for industrial iron, copper, lead, and tin.'
  },
  {
    sourceId: '10.1-SA-16',
    question: 'Give any two chemical formulas of ores for which specific metallurgical operations are carried out.',
    subparts: [
      {
        label: 'a',
        prompt: 'Leaching',
        answer: '1. Bauxite ($\\mathrm{Al_2O_3 \\cdot 2H_2O}$) leached with aqueous $\\mathrm{NaOH}$.\n2. Argentite ($\\mathrm{Ag_2S}$) leached with aqueous $\\mathrm{NaCN}$.'
      },
      {
        label: 'b',
        prompt: 'Smelting',
        answer: '1. Haematite ($\\mathrm{Fe_2O_3}$) smelted with coke and limestone in blast furnace.\n2. Roasted copper pyrites ($\\mathrm{Cu_2S + FeO}$) smelted in blast/reverberatory furnace.'
      },
      {
        label: 'c',
        prompt: 'Froth floatation',
        answer: '1. Zinc blende ($\\mathrm{ZnS}$).\n2. Galena ($\\mathrm{PbS}$).'
      },
      {
        label: 'd',
        prompt: 'Poling',
        answer: '1. Blister copper containing cuprous oxide ($\\mathrm{Cu_2O}$).\n2. Crude tin containing stannic oxide ($\\mathrm{SnO_2}$).'
      },
      {
        label: 'e',
        prompt: 'Self-reduction',
        answer: '1. Chalcocite ($\\mathrm{Cu_2S}$).\n2. Galena ($\\mathrm{PbS}$).'
      },
      {
        label: 'f',
        prompt: 'Liquation',
        answer: '1. Tinstone / Cassiterite ($\\mathrm{SnO_2}$ producing crude $\\mathrm{Sn}$).\n2. Stibnite ($\\mathrm{Sb_2S_3}$).'
      },
      {
        label: 'g',
        prompt: 'Roasting',
        answer: '1. Zinc blende ($\\mathrm{ZnS}$).\n2. Copper pyrites ($\\mathrm{CuFeS_2}$).'
      }
    ]
  },
  {
    sourceId: '10.1-SA-17',
    question: 'What types of metals use the following metallurgical operations?',
    subparts: [
      {
        label: 'a',
        prompt: 'Gravity separation',
        answer: 'Heavy oxide and native ores with high specific gravities, such as Iron (haematite $\\mathrm{Fe_2O_3}$), Tin (cassiterite $\\mathrm{SnO_2}$), and native Gold ($\\mathrm{Au}$).'
      },
      {
        label: 'b',
        prompt: 'Calcination',
        answer: 'Carbonate ores and hydrated oxide ores, such as Zinc (calamine $\\mathrm{ZnCO_3}$), Calcium (limestone $\\mathrm{CaCO_3}$), and Iron (siderite $\\mathrm{FeCO_3}$ and limonite $\\mathrm{Fe_2O_3 \\cdot 3H_2O}$).'
      },
      {
        label: 'c',
        prompt: 'Froth floatation',
        answer: 'Sulphide ores of moderately reactive metals, such as Zinc ($\\mathrm{ZnS}$), Copper ($\\mathrm{CuFeS_2}$), and Lead ($\\mathrm{PbS}$).'
      },
      {
        label: 'd',
        prompt: 'Electrochemical reduction',
        answer: 'Highly electropositive metals near the top of the activity series, such as Sodium ($\\mathrm{Na}$), Potassium ($\\mathrm{K}$), Magnesium ($\\mathrm{Mg}$), Calcium ($\\mathrm{Ca}$), and Aluminium ($\\mathrm{Al}$).'
      }
    ]
  },
  {
    sourceId: '10.1-SA-18',
    question: 'What principles are involved during metallurgy in gravity separation and magnetic separation techniques? How are metals generally extracted and purified from sulphide ore?',
    subparts: [
      {
        label: 'a',
        prompt: 'Principles of gravity and magnetic separation',
        answer: '* **Gravity Separation:** Based on differences in specific gravity (density) between heavy ore particles and lighter gangue particles. Powdered ore is washed with water over Wilfley tables or hydraulic classifiers; lighter gangue is carried away while heavy ore settles.\n* **Magnetic Separation:** Based on differences in magnetic properties. Ore passes over a magnetic roller; magnetic components are attracted and drop into a separate container from non-magnetic gangue.'
      },
      {
        label: 'b',
        prompt: 'Extraction and purification of metals from sulphide ores',
        answer: 'Sulphide ores (like $\\mathrm{ZnS, Cu_2S, PbS}$) are processed in four sequential stages:\n1. **Concentration:** Froth floatation using pine oil and sodium ethyl xanthate.\n2. **Roasting:** Heating in excess air below melting point to convert sulphides into oxides ($2\\mathrm{MS + 3O_2 \\rightarrow 2MO + 2SO_2\\uparrow}$).\n3. **Reduction:** Smelting with carbon/coke in a blast furnace, or self-reduction ($2\\mathrm{MO + MS \\rightarrow 3M + SO_2}$).\n4. **Purification:** Electrolytic refining or poling to obtain pure metal.'
      }
    ]
  },

  // Section 10.2 & 10.3 Short Answer Questions (Textbook p. 520–521, Q1–Q13)
  {
    sourceId: '10.2-SA-1',
    question: 'What are alkali metals? List them. Why are they called so? How does sodium metal react with ammonia?',
    subparts: [
      {
        label: 'a',
        prompt: 'What are alkali metals? List them. Why are they called so?',
        answer: '**Alkali Metals:** The elements of Group 1 (IA) of the periodic table: Lithium ($\\mathrm{_3Li}$), Sodium ($\\mathrm{_{11}Na}$), Potassium ($\\mathrm{_{19}K}$), Rubidium ($\\mathrm{_{37}Rb}$), Caesium ($\\mathrm{_{55}Cs}$), and Francium ($\\mathrm{_{87}Fr}$).\n\nThey are called alkali metals because their oxides and hydroxides dissolve readily in water to form strongly basic (alkaline) caustic solutions that turn red litmus blue.'
      },
      {
        label: 'b',
        prompt: 'How does sodium metal react with ammonia?',
        answer: '* **With Liquid Ammonia:** Dissolves smoothly to form a deep blue, paramagnetic, highly conducting solution containing ammoniated electrons:$$\\mathrm{Na + (x+y)NH_3 \\rightarrow [Na(NH_3)_x]^+ + [e(NH_3)_y]^-}$$* **With Heated Gaseous Ammonia ($300^\\circ\\mathrm{C}$):** Reacts chemically to form sodamide ($\\mathrm{NaNH_2}$) with the evolution of dihydrogen gas:$$2\\mathrm{Na} + 2\\mathrm{NH_3(g)} \\xrightarrow{300^\\circ\\mathrm{C}} 2\\mathrm{NaNH_2} + \\mathrm{H_2\\uparrow}$$'
      }
    ]
  },
  {
    sourceId: '10.2-SA-2',
    question: 'Give reasons for specific behaviors of alkali metals.',
    subparts: [
      {
        label: 'a',
        prompt: 'Alkali metals become dull when exposed to the atmosphere.',
        answer: 'Freshly cut alkali metals have a lustrous silvery surface that tarnishes rapidly upon exposure to moist air due to the rapid formation of a superficial layer of oxide, which absorbs moisture to form hydroxide, and then absorbs atmospheric $\\mathrm{CO_2}$ to form carbonate:$$\\mathrm{4Na + O_2 \\rightarrow 2Na_2O \\quad \\rightarrow \\quad 2NaOH \\quad \\rightarrow \\quad Na_2CO_3}$$'
      },
      {
        label: 'b',
        prompt: 'Alkali metals are good reducing agents.',
        answer: 'Alkali metals possess very large atomic radii and low ionization enthalpies. They have a strong thermodynamic tendency to lose their single valence s-electron ($ns^1$) to achieve stable noble-gas electron configurations, liberating large hydration enthalpies in aqueous solution. Hence, they have highly negative standard reduction potentials and act as powerful reducing agents.'
      },
      {
        label: 'c',
        prompt: 'Potassium is more reactive than sodium.',
        answer: 'Potassium ($Z = 19$, $[\\mathrm{Ar}]\\ 4s^1$) has a larger atomic radius than sodium ($Z = 11$, $[\\mathrm{Ne}]\\ 3s^1$). The valence $4s$ electron in potassium is more distant from the nucleus and experiences greater shielding by inner electrons, resulting in a lower ionization enthalpy ($419\\text{ kJ mol}^{-1}$ vs $496\\text{ kJ mol}^{-1}$). Hence, potassium loses its valence electron much more readily.'
      },
      {
        label: 'd',
        prompt: 'Sodium metal is stored in paraffin oil or kerosene.',
        answer: 'Sodium is highly reactive; it oxidizes vigorously in air and reacts explosively with water to release flammable hydrogen. Paraffin oil and kerosene are non-polar hydrocarbons that do not contain oxygen or water and are unreactive towards sodium, shielding it from atmospheric exposure.'
      },
      {
        label: 'e',
        prompt: 'Sodium metal cannot be extracted by pyrometallurgical process.',
        answer: 'Sodium has a higher chemical affinity for oxygen and chlorine than carbon does. Reducing sodium compounds with carbon is thermodynamically unfeasible ($ \\Delta G^\\circ > 0 $). Moreover, at the temperatures required, sodium vaporizes (b.p. $883^\\circ\\mathrm{C}$) and reacts with carbon to form carbides.'
      }
    ]
  },
  {
    sourceId: '10.2-SA-3',
    question: 'Define the terms: a) Soda ash  b) Caustic soda. Also write their molecular formulas.',
    answer: '* **Soda Ash:** Anhydrous sodium carbonate ($\\mathrm{Na_2CO_3}$), obtained by heating washing soda or sodium bicarbonate above $100^\\circ\\mathrm{C}$. Molecular formula: $\\mathrm{Na_2CO_3}$.\n* **Caustic Soda:** Sodium hydroxide ($\\mathrm{NaOH}$), a white, deliquescent, strongly alkaline solid that causes corrosive burns on organic tissue. Molecular formula: $\\mathrm{NaOH}$.'
  },
  {
    sourceId: '10.2-SA-4',
    question: 'Differentiate between the following chemical pairs.',
    subparts: [
      {
        label: 'a',
        prompt: 'Sodium and Potassium',
        answer: '* **Sodium ($\\mathrm{Na}$):** Imparts golden yellow flame (589 nm); forms peroxide ($\\mathrm{Na_2O_2}$) on burning; higher density ($0.971\\text{ g cm}^{-3}$).\n* **Potassium ($\\mathrm{K}$):** Imparts lilac/violet flame (766 nm); forms superoxide ($\\mathrm{KO_2}$) on burning; lower density ($0.862\\text{ g cm}^{-3}$).'
      },
      {
        label: 'b',
        prompt: 'Baking soda and Washing soda',
        answer: '* **Baking Soda:** Sodium hydrogen carbonate / bicarbonate ($\\mathrm{NaHCO_3}$); mildly alkaline, releases $\\mathrm{CO_2}$ on heating, used in baking and antacids.\n* **Washing Soda:** Sodium carbonate decahydrate ($\\mathrm{Na_2CO_3 \\cdot 10H_2O}$); strongly alkaline, efflorescent, used for water softening and laundry.'
      },
      {
        label: 'c',
        prompt: 'Caustic soda and Soda ash',
        answer: '* **Caustic Soda:** Sodium hydroxide ($\\mathrm{NaOH}$); strong monoacidic base, highly soluble and deliquescent.\n* **Soda Ash:** Anhydrous sodium carbonate ($\\mathrm{Na_2CO_3}$); salt of weak carbonic acid and strong base, used in glass manufacturing.'
      },
      {
        label: 'd',
        prompt: 'Magnesium and Barium',
        answer: '* **Magnesium ($\\mathrm{Mg}$):** Imparts no flame color; sulphate ($\\mathrm{MgSO_4}$) is freely soluble; hydroxide is sparingly soluble.\n* **Barium ($\\mathrm{Ba}$):** Imparts apple green flame (554 nm); sulphate ($\\mathrm{BaSO_4}$) is completely insoluble; hydroxide is freely soluble.'
      },
      {
        label: 'e',
        prompt: 'Alkali metals and Alkaline earth metals',
        answer: '* **Alkali Metals (Group 1):** Configuration $ns^1$; exhibit +1 oxidation state; softer with lower melting points; monovalent cations have lower charge density.\n* **Alkaline Earth Metals (Group 2):** Configuration $ns^2$; exhibit +2 oxidation state; harder with higher melting points; divalent cations have higher charge density.'
      }
    ]
  },
  {
    sourceId: '10.2-SA-5',
    question: "An element 'X' has valence shell electronic configuration 3s1.",
    subparts: [
      {
        label: 'a',
        prompt: 'Identify X.',
        answer: "The element with valence configuration $3s^1$ is **Sodium ($\\mathrm{_{11}Na}$)** ($[\\mathrm{Ne}]\\ 3s^1$)."
      },
      {
        label: 'b',
        prompt: 'How does X react with sulphur?',
        answer: 'Sodium combines vigorously with molten sulphur upon gentle heating to form sodium sulphide ($\\mathrm{Na_2S}$):$$2\\mathrm{Na} + \\mathrm{S} \\xrightarrow{\\Delta} \\mathrm{Na_2S}$$'
      },
      {
        label: 'c',
        prompt: 'Why is X stored in kerosene?',
        answer: 'Sodium reacts vigorously with atmospheric oxygen and moisture, releasing hydrogen which catches fire. Kerosene is an inert hydrocarbon liquid that isolates sodium from air and water.'
      },
      {
        label: 'd',
        prompt: 'What happens when a piece of X is added to water?',
        answer: 'Sodium reacts vigorously and exothermically with water, melting into a silvery ball that skitters across the surface with a hissing sound, evolving hydrogen gas and forming an alkaline solution of $\\mathrm{NaOH}$:$$2\\mathrm{Na} + 2\\mathrm{H_2O} \\rightarrow 2\\mathrm{NaOH} + \\mathrm{H_2\\uparrow}$$The heat frequently ignites the hydrogen with a golden-yellow flame.'
      }
    ]
  },
  {
    sourceId: '10.2-SA-6',
    question: "Sodium is extracted by electrolysis of a mixture of molten NaCl and CaCl2 in the ratio 2:3 in Down's process.",
    subparts: [
      {
        label: 'a',
        prompt: 'Write any two advantages of using CaCl2.',
        answer: '1. **Lowers the Melting Point:** Reduces the melting point of the salt bath from $801^\\circ\\mathrm{C}$ down to $580\\text{--}600^\\circ\\mathrm{C}$, well below sodium\'s boiling point ($883^\\circ\\mathrm{C}$).\n2. **Suppresses Sodium Vapor Fog & Reduces Fuel Consumption:** Prevents the formation of explosive metallic fog and minimizes thermal corrosion of the electrodes.'
      },
      {
        label: 'b',
        prompt: 'What happens if NaCl is directly subjected to electrolysis?',
        answer: 'Electrolyzing pure $\\mathrm{NaCl}$ requires operating at $801^\\circ\\mathrm{C}$. At this temperature, liberated sodium metal vaporizes, forming a dispersed metallic fog in the melt that causes electrical short-circuits and recombines explosively with chlorine. Electrodes and cell walls also undergo rapid corrosion.'
      },
      {
        label: 'c',
        prompt: "Write the electrode reactions occurring in Down's cell.",
        answer: '* **Anode (Graphite, Oxidation):**$$2\\mathrm{Cl^-} \\rightarrow \\mathrm{Cl_2(g)\\uparrow} + 2\\mathrm{e^-}$$* **Cathode (Iron, Reduction):**$$\\mathrm{Na^+} + \\mathrm{e^-} \\rightarrow \\mathrm{Na(l)}$$'
      },
      {
        label: 'd',
        prompt: 'Give any three uses of sodium metal.',
        answer: '1. As a liquid coolant in fast breeder nuclear reactors due to its high thermal conductivity and low melting point.\n2. In sodium vapor lamps for yellow street lighting.\n3. As a powerful reducing agent in the manufacture of titanium, silicon, and sodamide ($\\mathrm{NaNH_2}$).'
      }
    ]
  },
  {
    sourceId: '10.2-SA-7',
    visual: 'downs-cell',
    important: true,
    question: "The given figure is Down's cell used for extraction of sodium.",
    subparts: [
      {
        label: 'a',
        prompt: "Write the importance of Down's cell.",
        answer: "Down's cell is the primary industrial method for the commercial production of high-purity metallic sodium ($>99.8\\%$) along with dry chlorine gas as a valuable byproduct through molten salt electrolysis."
      },
      {
        label: 'b',
        prompt: 'What is the purpose of mixing CaCl2 with NaCl?',
        answer: 'It forms a eutectic mixture that lowers the working operating temperature from $801^\\circ\\mathrm{C}$ to $580\\text{--}600^\\circ\\mathrm{C}$, keeping sodium in the liquid state and preventing cell shorting by sodium vapors.'
      },
      {
        label: 'c',
        prompt: 'Identify A and B with electrode reactions.',
        answer: '* **A (Central Graphite Anode):**$$2\\mathrm{Cl^-} \\rightarrow \\mathrm{Cl_2(g)\\uparrow} + 2\\mathrm{e^-}$$* **B (Circular Iron Cathode):**$$\\mathrm{Na^+} + \\mathrm{e^-} \\rightarrow \\mathrm{Na(l)}$$'
      }
    ]
  },
  {
    sourceId: '10.2-SA-8',
    question: 'What happens when chemical reagents are treated with sodium compounds?',
    subparts: [
      {
        label: 'a',
        prompt: 'A pellet of sodium hydroxide is added to CuSO4 solution?',
        answer: 'A pale blue precipitate of copper(II) hydroxide is formed:$$\\mathrm{CuSO_4(aq)} + 2\\mathrm{NaOH(aq)} \\rightarrow \\mathrm{Cu(OH)_2\\downarrow}\\text{ (pale blue)} + \\mathrm{Na_2SO_4(aq)}$$'
      },
      {
        label: 'b',
        prompt: 'Sodium carbonate is added to an aqueous solution of MgCl2?',
        answer: 'A white precipitate of basic magnesium carbonate is formed:$$\\mathrm{MgCl_2} + \\mathrm{Na_2CO_3} \\rightarrow \\mathrm{MgCO_3\\downarrow} + 2\\mathrm{NaCl}$$'
      },
      {
        label: 'c',
        prompt: 'Caustic soda is heated with CO under high pressure?',
        answer: 'Sodium formate is synthesized at $150\\text{--}200^\\circ\\mathrm{C}$ and $5\\text{--}10\\text{ atm}$:$$\\mathrm{NaOH} + \\mathrm{CO} \\xrightarrow{150\\text{--}200^\\circ\\mathrm{C},\\ P} \\mathrm{HCOONa}\\quad \\text{(sodium formate)}$$'
      }
    ]
  },
  {
    sourceId: '10.2-SA-9',
    question: 'List the uses of: a) Caustic soda  b) Sodium carbonate  c) Sodium metal',
    subparts: [
      {
        label: 'a',
        prompt: 'Caustic soda (NaOH)',
        answer: 'Manufacture of soaps, detergents, paper pulp, rayon, petroleum refining, and bauxite purification.'
      },
      {
        label: 'b',
        prompt: 'Sodium carbonate (Na2CO3)',
        answer: 'Glass manufacturing, softening hard water, paper and textile processing, and chemical analytical standardization.'
      },
      {
        label: 'c',
        prompt: 'Sodium metal',
        answer: 'Nuclear reactor coolant, sodium vapor lamps, reducing agent for titanium extraction, and preparation of sodium amalgam.'
      }
    ]
  },
  {
    sourceId: '10.2-SA-10',
    question: 'What are alkaline earth metals? Why are they called so? List their general characteristics.',
    answer: '**Alkaline Earth Metals:** Elements of Group 2 (IIA): Beryllium ($\\mathrm{Be}$), Magnesium ($\\mathrm{Mg}$), Calcium ($\\mathrm{Ca}$), Strontium ($\\mathrm{Sr}$), Barium ($\\mathrm{Ba}$), and Radium ($\\mathrm{Ra}$).\n\n* **Why called so?** Their oxides are alkaline (turn red litmus blue) and are found naturally in the Earth\'s crust in mineral rocks (historically termed \'earths\').\n* **General Characteristics:**\n  1. Valence configuration $ns^2$; exclusively form divalent cations ($\\mathrm{M^{2+}}$).\n  2. Harder, denser, and have higher melting points than alkali metals due to two valence electrons per atom in metallic bonding.\n  3. Strongly electropositive and active reducing agents, though less reactive than Group 1.\n  4. Flame colors: $\\mathrm{Ca}$ (brick red), $\\mathrm{Sr}$ (crimson), $\\mathrm{Ba}$ (apple green); $\\mathrm{Be}$ and $\\mathrm{Mg}$ give no flame color.'
  },
  {
    sourceId: '10.2-SA-11',
    question: 'Give scientific reasons for alkaline earth metal behavior.',
    subparts: [
      {
        label: 'a',
        prompt: 'Mg becomes dull when exposed to the atmosphere.',
        answer: 'Magnesium reacts slowly with atmospheric oxygen to form a thin, tenacious, invisible protective surface layer of magnesium oxide ($\\mathrm{MgO}$) that dims its metallic luster and shields underlying metal from further oxidation.'
      },
      {
        label: 'b',
        prompt: 'Alkaline earth metals exhibit +2 oxidation states.',
        answer: 'Although the second ionization enthalpy ($\\mathrm{IE_2}$) is roughly double $\\mathrm{IE_1}$, the divalent $\\mathrm{M^{2+}}$ cation has a smaller ionic radius and double the nuclear charge density, releasing massive lattice enthalpy in ionic solids and hydration enthalpy in solution ($-z^2/r$) that far outweighs the ionization energy required.'
      },
      {
        label: 'c',
        prompt: 'Alkaline earth metals do not occur in native (free) state.',
        answer: 'They have low ionization enthalpies and high chemical electropositivity, reacting readily with oxygen, water, carbon dioxide, sulphur, and halogens. Hence, they occur in nature combined as carbonates, sulphates, oxides, and silicates.'
      }
    ]
  },
  {
    sourceId: '10.2-SA-12',
    question: 'Reactions and compounds of alkaline earth metals.',
    subparts: [
      {
        label: 'a',
        prompt: 'How does magnesium react with boiling water?',
        answer: 'Magnesium does not react with cold water, but reacts slowly with boiling water to displace hydrogen and precipitate magnesium hydroxide:$$\\mathrm{Mg(s)} + 2\\mathrm{H_2O(l, boiling)} \\rightarrow \\mathrm{Mg(OH)_2(s)} + \\mathrm{H_2(g)\\uparrow}$$With steam, it burns with a dazzling white light forming white magnesium oxide powder:$$\\mathrm{Mg(s)} + \\mathrm{H_2O(g, steam)} \\rightarrow \\mathrm{MgO(s)} + \\mathrm{H_2(g)\\uparrow}$$'
      },
      {
        label: 'b',
        prompt: 'What is the use of quicklime in metallurgy?',
        answer: 'Quicklime ($\\mathrm{CaO}$) is used as a basic flux to react with acidic siliceous ($\\mathrm{SiO_2}$) and phosphorus impurities in iron and copper smelting, converting them into molten calcium silicate slag:$$\\mathrm{CaO(s)} + \\mathrm{SiO_2(s)} \\rightarrow \\mathrm{CaSiO_3(l)}$$'
      },
      {
        label: 'c',
        prompt: 'Write the formulas of Magnesia and Epsom salt.',
        answer: '* **Magnesia:** Magnesium oxide ($\\mathrm{MgO}$).\n* **Epsom Salt:** Magnesium sulphate heptahydrate ($\\mathrm{MgSO_4 \\cdot 7H_2O}$).'
      }
    ]
  },
  {
    sourceId: '10.2-SA-13',
    question: "An element 'Y' has valence shell electronic configuration 3s2.",
    subparts: [
      {
        label: 'a',
        prompt: 'Identify Y.',
        answer: "The element with valence configuration $3s^2$ is **Magnesium ($\\mathrm{_{12}Mg}$)** ($[\\mathrm{Ne}]\\ 3s^2$)."
      },
      {
        label: 'b',
        prompt: 'How does Y react with sulphur?',
        answer: 'Magnesium reacts with heated molten sulphur to form magnesium sulphide ($\\mathrm{MgS}$):$$\\mathrm{Mg} + \\mathrm{S} \\xrightarrow{\\Delta} \\mathrm{MgS}$$'
      },
      {
        label: 'c',
        prompt: 'What happens when a piece of Y is added to boiling water?',
        answer: 'Magnesium reacts with boiling water to liberate bubbles of hydrogen gas and form sparingly soluble magnesium hydroxide:$$\\mathrm{Mg} + 2\\mathrm{H_2O(boiling)} \\rightarrow \\mathrm{Mg(OH)_2} + \\mathrm{H_2\\uparrow}$$'
      }
    ]
  }
];



export const CHEMISTRY_UNIT10_LONG: ChemistryUnit10Question[] = [
  {
    sourceId: '10.3-LA-14',
    visual: 'reverberatory-furnace',
    important: true,
    question: 'Calcination is one of the processes to convert an ore into its oxides, usually performed in the reverberatory furnace.',
    subparts: [
      {
        label: 'a',
        prompt: 'Name the furnace given in the figure.',
        answer: 'The furnace is a **Reverberatory Furnace**, in which the fuel is burned in a separate firebox and the flames and hot combustion gases are reflected (reverberated) downwards by a curved, concave roof onto the hearth containing the ore charge, isolating the ore from direct contact with solid fuel.'
      },
      {
        label: 'b',
        prompt: 'Define the term calcination and write any two examples of ores that can be calcinated.',
        answer: '**Calcination:** The metallurgical process of heating a concentrated ore strongly below its melting point in the **absence or strictly limited supply of air** to expel moisture, decompose carbonates into oxides, and burn out volatile organic matter.\n\n* **Examples of Ores Calcinated:**\n  1. Calamine (Zinc carbonate, $\\mathrm{ZnCO_3}$)\n  2. Limestone / Siderite (Calcium carbonate $\\mathrm{CaCO_3}$ or Iron carbonate $\\mathrm{FeCO_3}$)\n  3. Limonite (Hydrated ferric oxide, $\\mathrm{Fe_2O_3 \\cdot 3H_2O}$)'
      },
      {
        label: 'c',
        prompt: 'Write any two chemical reactions that occur in the vessel given.',
        answer: '1. Decomposition of zinc carbonate:$$\\mathrm{ZnCO_3(s)} \\xrightarrow{\\Delta} \\mathrm{ZnO(s)} + \\mathrm{CO_2(g)\\uparrow}$$2. Dehydration of hydrated ferric oxide:$$\\mathrm{Fe_2O_3 \\cdot 3H_2O(s)} \\xrightarrow{\\Delta} \\mathrm{Fe_2O_3(s)} + 3\\mathrm{H_2O(g)\\uparrow}$$'
      },
      {
        label: 'd',
        prompt: 'Name any two waste gases that are released.',
        answer: '1. Carbon dioxide gas ($\\mathrm{CO_2}$)\n2. Water vapor ($\\mathrm{H_2O}$ gas)'
      }
    ]
  },
  {
    sourceId: '10.3-LA-15',
    question: 'Describe the solubility trend of alkaline earth metal hydroxides.',
    answer: '**Solubility Trend of Group 2 Hydroxides:**\n$$\\mathrm{Be(OH)_2 < Mg(OH)_2 < Ca(OH)_2 < Sr(OH)_2 < Ba(OH)_2}$$\nThe solubility of alkaline earth metal hydroxides **increases markedly down the group** from practically insoluble $\\mathrm{Be(OH)_2}$ and $\\mathrm{Mg(OH)_2}$ to sparingly soluble $\\mathrm{Ca(OH)_2}$ and freely soluble $\\mathrm{Ba(OH)_2}$.\n\n**Thermodynamic Mechanism:**\n* Dissolution depends on the balance between lattice enthalpy ($\\Delta H_{\\text{lattice}}$) and hydration enthalpy ($\\Delta H_{\\text{hydration}}$).\n* The hydroxide ion ($\\mathrm{OH^-}$) is a relatively small anion. When an anion is small, the lattice enthalpy is dominated by the increasing radius of the cation down the group ($r_+$) and decreases rapidly ($\\Delta H_{\\text{lattice}} \\propto 1/(r_+ + r_-)$).\n* Although the hydration enthalpy of the cation also decreases down the group, the lattice enthalpy decreases at a significantly faster rate.\n* Consequently, the enthalpy of solution ($\\Delta H_{\\text{solution}} = \\Delta H_{\\text{lattice}} - \\Delta H_{\\text{hydration}}$) becomes progressively more negative (exothermic) down the group, rendering barium hydroxide the most soluble and yielding the highest aqueous $\\mathrm{pH}$.'
  },
  {
    sourceId: '10.3-LA-16',
    question: 'Describe the solubility trend of alkaline earth metal carbonates.',
    answer: '**Solubility Trend of Group 2 Carbonates:**\n$$\\mathrm{BeCO_3 > MgCO_3 > CaCO_3 > SrCO_3 > BaCO_3}$$\nThe solubility of alkaline earth metal carbonates **decreases sharply down the group**; magnesium carbonate is slightly soluble, calcium carbonate (limestone) is insoluble, and barium carbonate is completely insoluble.\n\n**Thermodynamic Mechanism:**\n* The carbonate ion ($\\mathrm{CO_3^{2-}}$) is a large, bulky divalent polyatomic anion ($r_- \\gg r_+$).\n* Because the anion is already very large, increasing the cation radius from $\\mathrm{Be^{2+}}$ to $\\mathrm{Ba^{2+}}$ causes only a minor percentage increase in the total internuclear distance $(r_+ + r_-)$. As a result, the **lattice enthalpy remains almost constant down the group**.\n* In contrast, the hydration enthalpy of the divalent cation depends inversely on its radius ($\\Delta H_{\\text{hyd}} \\propto z^2/r_+$) and falls dramatically from small $\\mathrm{Be^{2+}}$ to large $\\mathrm{Ba^{2+}}$.\n* Because hydration enthalpy decreases much faster than lattice enthalpy, $\\Delta H_{\\text{solution}}$ becomes increasingly endothermic and unfavorable down the group.'
  },
  {
    sourceId: '10.3-LA-17',
    question: 'Describe the solubility trend of alkaline earth metal sulphates.',
    answer: '**Solubility Trend of Group 2 Sulphates:**\n$$\\mathrm{BeSO_4 > MgSO_4 > CaSO_4 > SrSO_4 > BaSO_4}$$\n$\\mathrm{BeSO_4}$ and $\\mathrm{MgSO_4}$ (Epsom salt) are freely soluble in water, $\\mathrm{CaSO_4}$ (gypsum) is sparingly soluble, while $\\mathrm{SrSO_4}$ and $\\mathrm{BaSO_4}$ are virtually insoluble.\n\n**Thermodynamic Mechanism:**\n* The sulphate ion ($\\mathrm{SO_4^{2-}}$) is a large polyatomic anion ($r = 230\\text{ pm}$).\n* The lattice enthalpy of the crystalline sulphate changes very little down the group because the large anion radius dominates the crystal spacing.\n* However, the hydration enthalpy of the small $\\mathrm{Be^{2+}}$ and $\\mathrm{Mg^{2+}}$ cations is exceptionally large and exothermic ($-3011\\text{ kJ mol}^{-1}$ for $\\mathrm{Mg^{2+}}$), which easily overcomes the lattice enthalpy to make dissolution energetically favorable.\n* For $\\mathrm{Ba^{2+}}$, the hydration enthalpy decreases to only $-2443\\text{ kJ mol}^{-1}$, which is insufficient to overcome the lattice enthalpy ($+2469\\text{ kJ mol}^{-1}$), causing $\\mathrm{BaSO_4}$ to precipitate instantaneously.'
  },
  {
    sourceId: '10.3-LA-18',
    question: 'Describe the thermal stability trend of alkaline earth metal sulphates.',
    answer: '**Thermal Stability Trend of Group 2 Sulphates:**\n$$\\mathrm{BeSO_4 < MgSO_4 < CaSO_4 < SrSO_4 < BaSO_4}$$\nThe thermal stability of alkaline earth metal sulphates **increases progressively down the group**.\n\n**Mechanism Based on Polarizing Power (Fajan\'s Rule):**\n* Sulphate ($\\mathrm{SO_4^{2-}}$) is a large polyatomic anion with an polarizable electron cloud.\n* The polarizing power of a metal cation is proportional to its charge density ($z/r_+$).\n* Down Group 2, ionic charge is fixed at $+2$, but ionic radius increases ($\\mathrm{Be^{2+} < Mg^{2+} < Ca^{2+} < Sr^{2+} < Ba^{2+}}$). Hence, polarizing power decreases down the group.\n* Small $\\mathrm{Be^{2+}}$ and $\\mathrm{Mg^{2+}}$ exert powerful polarizing distortion on the electron cloud of the sulphate oxygen atoms, weakening the internal $\\mathrm{S-O}$ bond and causing thermal decomposition into oxide and $\\mathrm{SO_3}$ at relatively low temperatures ($500\\text{--}800^\\circ\\mathrm{C}$):$$\\mathrm{MgSO_4} \\xrightarrow{895^\\circ\\mathrm{C}} \\mathrm{MgO} + \\mathrm{SO_3\\uparrow}$$\n* Large $\\mathrm{Ba^{2+}}$ has minimal polarizing power, leaving the sulphate anion undistorted. Hence, $\\mathrm{BaSO_4}$ is thermally stable up to $1580^\\circ\\mathrm{C}$.'
  },
  {
    sourceId: '10.3-LA-19',
    question: 'Describe the thermal stability trend of alkaline earth metal nitrates.',
    answer: '**Thermal Stability Trend of Group 2 Nitrates:**\n$$\\mathrm{Be(NO_3)_2 < Mg(NO_3)_2 < Ca(NO_3)_2 < Sr(NO_3)_2 < Ba(NO_3)_2}$$\nAll Group 2 nitrates decompose on heating to yield metal oxide, nitrogen dioxide gas, and oxygen gas:$$2\\mathrm{M(NO_3)_2} \\xrightarrow{\\Delta} 2\\mathrm{MO} + 4\\mathrm{NO_2\\uparrow}\\text{ (brown fumes)} + \\mathrm{O_2\\uparrow}$$\n\n**Scientific Reason:**\n* Cation radius increases down the group from $\\mathrm{Be^{2+}}$ to $\\mathrm{Ba^{2+}}$, which decreases the ionic charge density ($z/r_+$).\n* Smaller cations have higher polarizing power; $\\mathrm{Be^{2+}}$ and $\\mathrm{Mg^{2+}}$ strongly polarize the nitrate ($\\mathrm{NO_3^-}$) ion, weakening the $\\mathrm{N-O}$ bond and facilitating decomposition at much lower temperatures.\n* As cation radius increases, polarizing power diminishes, the nitrate lattice remains undistorted, and the decomposition temperature rises significantly towards barium nitrate.'
  },
  {
    sourceId: '10.3-LA-20',
    question: 'List the industrial and medical uses of: a) Quicklime  b) Plaster of Paris  c) Epsom salt  d) Bleaching powder',
    subparts: [
      {
        label: 'a',
        prompt: 'Quicklime (CaO)',
        answer: '1. Used as a basic metallurgical flux to eliminate silica and phosphorus as slag in steel manufacture.\n2. Primary raw material in the manufacture of cement, glass, and calcium carbide ($\\mathrm{CaC_2}$).\n3. For softening municipal hard water and treating acidic industrial effluents.'
      },
      {
        label: 'b',
        prompt: 'Plaster of Paris (CaSO4·½H2O)',
        answer: '1. In orthopedics for making rigid surgical casts to immobilize bone fractures.\n2. For making architectural ornamental plasterwork, cornices, statues, and blackboard chalk.\n3. In dentistry for making precise impressions of teeth and gums.'
      },
      {
        label: 'c',
        prompt: 'Epsom salt (MgSO4·7H2O)',
        answer: '1. In pharmacology as a saline laxative and purgative to relieve constipation.\n2. In bath salts to soothe muscle soreness and reduce localized inflammation.\n3. As a mordant in textile dyeing, leather tanning, and fireproofing cotton fabrics.'
      },
      {
        label: 'd',
        prompt: 'Bleaching powder (CaOCl2)',
        answer: '1. For bleaching cotton, linen, wood pulp, and textile fibers.\n2. Disinfectant and sterilizing agent for municipal drinking water reservoirs.\n3. In the manufacture of chloroform ($\\mathrm{CHCl_3}$) and as an oxidizing agent in chemical synthesis.'
      }
    ]
  },
  {
    sourceId: '10.3-LA-21',
    question: 'The trend of solubility of sulphates and hydroxides of Group 2 is given.',
    subparts: [
      {
        label: 'a',
        prompt: 'What is the cause of such opposite trends in solubility?',
        answer: 'The opposite trends stem from the difference in anion sizes:\n* **For Hydroxides (small $\\mathrm{OH^-}$):** Lattice enthalpy decreases down the group much faster than hydration enthalpy. Hence, $\\Delta H_{\\text{solution}}$ becomes increasingly negative, and **solubility increases down the group** ($\\mathrm{Be(OH)_2 < Ba(OH)_2}$).\n* **For Sulphates (large $\\mathrm{SO_4^{2-}}$):** Lattice enthalpy remains nearly constant because the large anion dominates the crystal spacing. However, cation hydration enthalpy drops dramatically down the group. Hence, $\\Delta H_{\\text{solution}}$ becomes endothermic, and **solubility decreases down the group** ($\\mathrm{BeSO_4 > BaSO_4}$).'
      },
      {
        label: 'b',
        prompt: 'Which of the sulphates is precipitated most easily and why?',
        answer: '**Barium sulphate ($\\mathrm{BaSO_4}$)** is precipitated most easily. Barium has the largest cation radius ($135\\text{ pm}$) and lowest hydration enthalpy ($-2443\\text{ kJ mol}^{-1}$), which cannot overcome its rigid lattice enthalpy ($+2469\\text{ kJ mol}^{-1}$), giving it an extremely low solubility product ($K_{\\text{sp}} = 1.1 \\times 10^{-10}$).'
      },
      {
        label: 'c',
        prompt: 'Which of the hydroxide solutions has the highest pH and why?',
        answer: '**Barium hydroxide ($\\mathrm{Ba(OH)_2}$)** solution has the highest pH. Because $\\mathrm{Ba(OH)_2}$ has the highest solubility among Group 2 hydroxides, it dissolves and ionizes completely into water to liberate the maximum concentration of free hydroxide ions ($\\mathrm{OH^-}$), resulting in the highest alkalinity and pH.'
      }
    ]
  },
  {
    sourceId: '10.3-LA-22',
    question: 'Use the calcium compound reaction flow sheet to answer the questions:\n\n$$\\mathrm{\\underset{(X)}{CaCO_3} \\xrightarrow{\\Delta} \\underset{(Z)}{CaO} + CO_2\\uparrow}$$\n$$\\mathrm{\\underset{(Z)}{CaO} + H_2O \\longrightarrow \\underset{(Y)}{Ca(OH)_2}}$$\n$$\\mathrm{\\underset{(Z)}{CaO} + 2HCl \\longrightarrow CaCl_2 + H_2O}$$\n$$\\mathrm{Ca + 2H_2O \\longrightarrow \\underset{(Y)}{Ca(OH)_2} + H_2\\uparrow}$$',
    subparts: [
      {
        label: 'a',
        prompt: 'Identify X and Y.',
        answer: '* **X:** Calcium carbonate ($\\mathrm{CaCO_3}$, limestone)\n* **Y:** Calcium hydroxide ($\\mathrm{Ca(OH)_2}$, slaked lime)'
      },
      {
        label: 'b',
        prompt: 'Write the balanced chemical equations for the conversion of Ca to Y and CaO to CaCl2.',
        answer: '1. **Conversion of $\\mathrm{Ca}$ to $\\mathrm{Y}$ ($\\mathrm{Ca(OH)_2}$):**$$\\mathrm{Ca(s)} + 2\\mathrm{H_2O(l)} \\rightarrow \\mathrm{Ca(OH)_2(s)} + \\mathrm{H_2(g)\\uparrow}$$2. **Conversion of $\\mathrm{CaO}$ to $\\mathrm{CaCl_2}$:**$$\\mathrm{CaO(s)} + 2\\mathrm{HCl(aq)} \\rightarrow \\mathrm{CaCl_2(aq)} + \\mathrm{H_2O(l)}$$'
      },
      {
        label: 'c',
        prompt: 'Write the balanced chemical equation for the action of heat and HCl on X.',
        answer: '1. **Action of Heat on X ($\\mathrm{CaCO_3}$):**$$\\mathrm{CaCO_3(s)} \\xrightarrow{1000^\\circ\\mathrm{C}} \\mathrm{CaO(s)} + \\mathrm{CO_2(g)\\uparrow}$$2. **Action of $\\mathrm{HCl}$ on X ($\\mathrm{CaCO_3}$):**$$\\mathrm{CaCO_3(s)} + 2\\mathrm{HCl(aq)} \\rightarrow \\mathrm{CaCl_2(aq)} + \\mathrm{H_2O(l)} + \\mathrm{CO_2(g)\\uparrow}$$'
      },
      {
        label: 'd',
        prompt: 'What is the common name of X, Y, and CaO?',
        answer: '* **X ($\\mathrm{CaCO_3}$):** Limestone / Chalk / Marble\n* **Y ($\\mathrm{Ca(OH)_2}$):** Slaked lime (limewater in aqueous solution)\n* **CaO:** Quicklime (burnt lime)'
      }
    ]
  },
  {
    sourceId: '10.3-LA-23',
    visual: 'blast-furnace',
    important: true,
    question: 'A blast furnace for the smelting of iron ore is given.',
    subparts: [
      {
        label: 'a',
        prompt: 'Define the term smelting.',
        answer: '**Smelting:** The high-temperature pyrometallurgical reduction of roasted/calcinated ore mixed with coke and flux above the melting point of the metal, causing the metal oxide to be reduced into molten free metal while gangue is converted into molten slag.'
      },
      {
        label: 'b',
        prompt: 'Write the chemical reactions that occur in the furnace during the process.',
        answer: '1. **Zone of Combustion ($1500\\text{--}1900^\\circ\\mathrm{C}$):**$$\\mathrm{C} + \\mathrm{O_2} \\rightarrow \\mathrm{CO_2} + \\text{Heat}\\quad (\\Delta H = -393.5\\text{ kJ})$$$$\\mathrm{CO_2} + \\mathrm{C} \\rightarrow 2\\mathrm{CO}\\quad (\\text{endothermic})$$2. **Zone of Reduction ($400\\text{--}900^\\circ\\mathrm{C}$):**$$3\\mathrm{Fe_2O_3} + \\mathrm{CO} \\xrightarrow{400^\\circ\\mathrm{C}} 2\\mathrm{Fe_3O_4} + \\mathrm{CO_2}$$$$\\mathrm{Fe_3O_4} + \\mathrm{CO} \\xrightarrow{600^\\circ\\mathrm{C}} 3\\mathrm{FeO} + \\mathrm{CO_2}$$$$\\mathrm{FeO} + \\mathrm{CO} \\xrightarrow{800^\\circ\\mathrm{C}} \\mathrm{Fe} + \\mathrm{CO_2}$$3. **Zone of Slag Formation ($900\\text{--}1200^\\circ\\mathrm{C}$):**$$\\mathrm{CaCO_3} \\xrightarrow{\\Delta} \\mathrm{CaO} + \\mathrm{CO_2}$$$$\\mathrm{CaO} + \\mathrm{SiO_2} \\rightarrow \\mathrm{CaSiO_3}\\text{ (molten slag)}$$'
      },
      {
        label: 'c',
        prompt: 'What is the function of flux in the process?',
        answer: 'Limestone ($\\mathrm{CaCO_3}$) acts as a basic flux. It decomposes into $\\mathrm{CaO}$, which combines with infusible acidic silica gangue ($\\mathrm{SiO_2}$) to form easily fusible calcium silicate slag ($\\mathrm{CaSiO_3}$), preventing silica from contaminating the iron.'
      },
      {
        label: 'd',
        prompt: 'What is the environmental impact of this process?',
        answer: '1. Emission of greenhouse gases ($\\mathrm{CO_2}$ and $\\mathrm{CO}$) contributing to global warming and atmospheric toxicity.\n2. Emission of sulphur dioxide ($\\mathrm{SO_2}$) leading to acid rain.\n3. Generation of solid blast-furnace slag and particulate flue dust requiring specialized disposal or cement recycling.'
      },
      {
        label: 'e',
        prompt: 'In which region of the furnace is slag formed and why?',
        answer: 'Slag is formed in the **Zone of Slag Formation ($900\\text{--}1200^\\circ\\mathrm{C}$)** located in the middle-lower region (bosh) of the blast furnace. In this thermal zone, limestone has completely decomposed to reactive $\\mathrm{CaO}$, which reacts with $\\mathrm{SiO_2}$ to form liquid $\\mathrm{CaSiO_3}$. Being lighter than molten pig iron, the molten slag floats on top and is tapped through the upper slag hole.'
      }
    ]
  }
];

export interface ChemistryUnit10Activity {
  number: number;
  title: string;
  question: string;
  answer: string;
  sourceRef: string;
}

export const CHEMISTRY_UNIT10_ACTIVITIES: ChemistryUnit10Activity[] = [
  {
    number: 1,
    title: 'Pyrometallurgy vs Electrometallurgy Classification',
    question: 'Observe the figures related to pyrometallurgy and electrometallurgy. Which process is related to pyrometallurgy and which to electrometallurgy, and why?',
    answer: 'A blast furnace or reverberatory furnace smelting iron/copper represents pyrometallurgy because it uses thermal heat and chemical carbon reduction. Down\'s cell or Hall-Héroult cell represents electrometallurgy because it uses electrical current to reduce fused salts of highly active metals (Na, Al).',
    sourceRef: 'Textbook p. 463, Activity-1'
  },
  {
    number: 2,
    title: 'Identification of Ores of Iron, Zinc, and Copper',
    question: 'Observe the ores of iron, zinc, and copper given in the textbook figures. Identify one ore of each metal and write its chemical formula.',
    answer: '1. Iron: Haematite ($\\mathrm{Fe_2O_3}$)\n2. Zinc: Zinc blende ($\\mathrm{ZnS}$)\n3. Copper: Copper pyrites (Chalcopyrite, $\\mathrm{CuFeS_2}$)',
    sourceRef: 'Textbook p. 465, Activity-2'
  },
  {
    number: 3,
    title: 'Demonstration of Flux, Gangue, and Slag Formation',
    question: 'Explain how heating basic calcium oxide with acidic silica simulates slag formation.',
    answer: 'When solid quicklime ($\\mathrm{CaO}$) is heated with sand ($\\mathrm{SiO_2}$) at $1000^\\circ\\mathrm{C}$, they fuse into molten calcium silicate:$$\\mathrm{CaO(s)} + \\mathrm{SiO_2(s)} \\rightarrow \\mathrm{CaSiO_3(l)}$$Upon cooling, it solidifies into a glassy, brittle slag.',
    sourceRef: 'Textbook p. 469, Activity-3'
  },
  {
    number: 4,
    title: 'Froth Floatation Separation of Sulphides',
    question: 'Explain how pine oil and compressed air separate sulphide minerals from rocky gangue in a froth floatation cell.',
    answer: 'Pine oil acts as a frother and collector, preferentially wetting hydrophobic sulphide particles ($\\mathrm{ZnS, CuFeS_2}$) while polar water wets hydrophilic gangue ($\\mathrm{SiO_2}$). Compressed air forms buoyant bubbles that carry oil-coated sulphide particles to the surface froth, which is skimmed off.',
    sourceRef: 'Textbook p. 472, Activity-4'
  },
  {
    number: 5,
    title: 'Flame Test for Alkali Metals',
    question: 'Describe the experimental procedure and characteristic flame colors of alkali metals.',
    answer: 'A clean platinum wire is dipped in concentrated $\\mathrm{HCl}$, touched to the alkali metal salt, and introduced into the non-luminous zone of a Bunsen flame:\n* Lithium: Crimson red\n* Sodium: Intense golden yellow\n* Potassium: Lilac / violet\n* Caesium: Sky blue',
    sourceRef: 'Textbook p. 486 & 499, Activity-5'
  },
  {
    number: 6,
    title: 'Reaction of Sodium with Air and Water',
    question: 'Describe the observations and safety precautions when a small piece of sodium is added to water.',
    answer: 'A rice-grain sized piece of sodium is placed on water in a trough. Observations: sodium darts across the surface, melts into a shiny sphere, hisses, liberates hydrogen, and turns phenolphthalein-treated water pink ($\\mathrm{NaOH}$ formed). Caution: Never touch sodium with bare hands; use tweezers and a safety shield.',
    sourceRef: 'Textbook p. 494 & 501, Activity-6'
  },
  {
    number: 7,
    title: "Down's Cell Operation and Sodium Collection",
    question: "Explain the safety role of the wire gauze diaphragm in Down's cell.",
    answer: "The wire gauze diaphragm between the central graphite anode and cylindrical steel cathode permits molten ionic transport while preventing droplets of liquid sodium from migrating across to the anode and recombining explosively with chlorine gas.",
    sourceRef: 'Textbook p. 499 & 504, Activity-7'
  },
  {
    number: 8,
    title: 'Reaction of Caustic Soda with Heavy Metal Salts',
    question: 'What is observed when aqueous NaOH is added dropwise to copper sulphate and ferric chloride solutions?',
    answer: '1. With $\\mathrm{CuSO_4}$: A pale blue gelatinous precipitate of $\\mathrm{Cu(OH)_2}$ forms.\n2. With $\\mathrm{FeCl_3}$: A reddish-brown precipitate of $\\mathrm{Fe(OH)_3}$ forms.',
    sourceRef: 'Textbook p. 504 & 509, Activity-8'
  },
  {
    number: 9,
    title: 'Flame Test for Alkaline Earth Metals',
    question: 'What flame colors are imparted by calcium, strontium, and barium, and why do beryllium and magnesium give no color?',
    answer: '* Calcium: Brick red\n* Strontium: Crimson red\n* Barium: Apple green\nBeryllium and magnesium atoms are very small with tightly bound valence electrons that require far higher excitation energy than is available in a laboratory Bunsen flame; hence, no visible color is emitted.',
    sourceRef: 'Textbook p. 509 & 512, Activity-9'
  },
  {
    number: 10,
    title: 'Reaction of Magnesium with Steam and Formation of Magnesia',
    question: 'Describe what occurs when burning magnesium ribbon is lowered into a gas jar of steam.',
    answer: 'Magnesium continues to burn vigorously in steam with a blinding white flame, forming white solid magnesium oxide ($\\mathrm{MgO}$, magnesia) and liberating hydrogen gas:$$\\mathrm{Mg(s)} + \\mathrm{H_2O(g)} \\rightarrow \\mathrm{MgO(s)} + \\mathrm{H_2(g)\\uparrow}$$',
    sourceRef: 'Textbook p. 513 & 515, Activity-10'
  }
];

export const CHEMISTRY_UNIT10_IMPORTANT: ChemistryUnit10Question[] = [
  {
    sourceId: '10-IMP-1',
    question: "Give a comprehensive comparative account of the solubility and thermal stability trends of Group 2 carbonates, sulphates, and hydroxides based on thermodynamic and Fajan's rules.",
    answer: '1. **Solubility Trends:**\n   * **Hydroxides ($\\mathrm{Be(OH)_2 < Mg(OH)_2 < Ca(OH)_2 < Sr(OH)_2 < Ba(OH)_2}$):** Solubility increases down the group because the lattice enthalpy of small $\\mathrm{OH^-}$ falls much faster than cation hydration enthalpy.\n   * **Sulphates & Carbonates ($\\mathrm{BeSO_4 > MgSO_4 > CaSO_4 > SrSO_4 > BaSO_4}$):** Solubility decreases down the group because large $\\mathrm{SO_4^{2-}}$ and $\\mathrm{CO_3^{2-}}$ keep lattice enthalpy nearly constant while cation hydration enthalpy collapses.\n2. **Thermal Stability Trends:**\n   * **Carbonates & Nitrates ($\\mathrm{BeCO_3 < MgCO_3 < CaCO_3 < SrCO_3 < BaCO_3}$):** Stability increases down the group. Smaller cations ($\\mathrm{Be^{2+}, Mg^{2+}}$) have high charge density ($z/r_+$) and strongly polarize the large carbonate/nitrate electron cloud, weakening internal covalent bonds and enabling low-temperature decomposition.'
  },
  {
    sourceId: '10-IMP-2',
    question: "Explain the extraction of metallic sodium by Down's process with a labeled diagram, cell reactions, and the role of added CaCl2.",
    answer: '1. **Principle:** Electrolysis of molten $\\mathrm{NaCl}$ ($40\\%$) mixed with $\\mathrm{CaCl_2}$ ($60\\%$) at $580\\text{--}600^\\circ\\mathrm{C}$.\n2. **Role of $\\mathrm{CaCl_2}$:** Lowers the melting point from $801^\\circ\\mathrm{C}$ to $580\\text{--}600^\\circ\\mathrm{C}$, safely below sodium\'s boiling point, preventing sodium vaporization and cell shorting.\n3. **Reactions:**\n   * Anode (Graphite): $2\\mathrm{Cl^-} \\rightarrow \\mathrm{Cl_2(g)\\uparrow} + 2\\mathrm{e^-}$\n   * Cathode (Iron): $\\mathrm{Na^+} + \\mathrm{e^-} \\rightarrow \\mathrm{Na(l)}$\n4. **Products:** Pure liquid sodium floats up the cathode collector; dry chlorine gas exits via the nickel-plated iron dome.'
  },
  {
    sourceId: '10-IMP-3',
    visual: 'poling-process',
    important: true,
    question: 'How is blister copper refined by poling and electrolytic refining?',
    answer: '1. **Poling:** Molten blister copper containing cuprous oxide ($\\mathrm{Cu_2O}$) is stirred with poles of green, unseasoned wood in a reverberatory furnace. Pyrolysis of wood releases methane ($\\mathrm{CH_4}$) and reducing hydrocarbon gases that reduce cuprous oxide:$$3\\mathrm{Cu_2O} + \\mathrm{CH_4} \\rightarrow 6\\mathrm{Cu} + \\mathrm{CO} + 2\\mathrm{H_2O\\uparrow}$$\n2. **Electrolytic Refining:** Thick impure copper slabs serve as anodes, thin sheets of pure copper serve as cathodes, and acidified aqueous $\\mathrm{CuSO_4}$ serves as electrolyte. Copper dissolves from the anode and deposits at the cathode with $>99.99\\%$ purity, while noble metals ($\\mathrm{Ag, Au}$) settle as valuable anode mud.'
  },
  {
    sourceId: '10-IMP-4',
    question: 'Distinguish clearly between Calcination and Roasting with balanced chemical equations.',
    answer: '* **Calcination:** Heating concentrated ore below its melting point in the **absence of air**. It decomposes carbonates and drives out moisture:$$\\mathrm{ZnCO_3} \\xrightarrow{\\Delta} \\mathrm{ZnO} + \\mathrm{CO_2\\uparrow}$$$$\\mathrm{CaCO_3} \\xrightarrow{\\Delta} \\mathrm{CaO} + \\mathrm{CO_2\\uparrow}$$\n* **Roasting:** Heating concentrated ore below its melting point in the **regular presence of excess air**. It oxidizes sulphides into oxides and drives out volatile sulphur as $\\mathrm{SO_2}$:$$2\\mathrm{ZnS} + 3\\mathrm{O_2} \\xrightarrow{\\Delta} 2\\mathrm{ZnO} + 2\\mathrm{SO_2\\uparrow}$$$$2\\mathrm{CuFeS_2} + \\mathrm{O_2} \\xrightarrow{\\Delta} \\mathrm{Cu_2S} + 2\\mathrm{FeO} + \\mathrm{SO_2\\uparrow}$$'
  }
];
