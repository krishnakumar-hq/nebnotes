export type ChemistryUnit9Module = 'notes' | 'numericals' | 'exercises' | 'important';

export const CHEMISTRY_UNIT9_SOURCE_AUDIT = {
  source: 'Chemistry, Grade 11, Curriculum Development Centre (CDC), first edition (2024)',
  printedPages: '350–462',
  pdfPages: '1–113',
  scope: [
    '9.1 Hydrogen: Atomic and nascent hydrogen, isotopes, fuel cell, heavy water',
    '9.2 Oxygen and Oxides: Allotropes, classification of oxides, hydrogen peroxide, applications of oxygen',
    '9.3 Ozone: Occurrence, Siemen’s ozonizer, structure and resonance, tests, depletion mechanism, uses',
    '9.4 Nitrogen: Inertness of N2, active nitrogen, ammonia properties & reactions, oxyacids, nitric acid, brown ring test',
    '9.5 Halogens: Periodic characteristics, comparative prep, haloacids (HX), halide tests with AgNO3',
    '9.6 Carbon: Allotropes (diamond, graphite, fullerene C60, amorphous forms), carbon monoxide chemistry & toxicity',
    '9.7 Phosphorus: Allotropes (white, red, black), phosphine (PH3) prep, properties and Holme’s signal',
    '9.8 Sulphur: Allotropes, H2S (Kipp’s apparatus & analytical reagent), SO2 (bleaching & redox), H2SO4, sodium thiosulphate (hypo)'
  ],
  exerciseCounts: {
    mcqTotal: 117,
    shortAnswerTotal: 77,
    longAnswerTotal: 40,
    activitiesTotal: 37
  }
} as const;

export const CHEMISTRY_UNIT9_NOTES = [
  {
    id: 'u9-hydrogen',
    title: '9.1 Hydrogen, Atomic & Nascent Hydrogen, Isotopes & Fuel Cell',
    body: String.raw`## Position and Occurrence of Hydrogen
Hydrogen ($Z=1$, $1s^1$) is the lightest and most abundant element in the universe. In the periodic table, its position is unique and controversial: it resembles Group 1 alkali metals (forming unipositive $\mathrm{H^+}$ ions, acting as a reducing agent) as well as Group 17 halogens (forming diatomic $\mathrm{H_2}$ molecules, requiring one electron to attain helium configuration as hydride $\mathrm{H^-}$).

## Atomic Hydrogen vs. Nascent Hydrogen
* **Atomic Hydrogen ($\mathrm{H}$):** Formed by passing molecular dihydrogen through an electric arc struck between tungsten electrodes at $1000\text{ to }2000^\circ\mathrm{C}$ at low pressure:
$$\mathrm{H_2 \xrightarrow{\text{Electric arc}} 2H \quad (\Delta H = +436\text{ kJ mol}^{-1})}$$
Atomic hydrogen has a half-life of only $0.3\text{ seconds}$. When its atoms recombine on a metal surface, they liberate intense heat reaching temperatures up to $4000\text{ K}$, which is exploited in the **atomic hydrogen torch** for welding and cutting high-melting metals. It is a powerful reducing agent that readily reduces metal chlorides and oxides ($\mathrm{FeCl_3 + 3H \rightarrow Fe + 3HCl}$, $\mathrm{CuO + 2H \rightarrow Cu + H_2O}$).

* **Nascent Hydrogen ($\mathrm{[H]}$):** Literally meaning "newly born" hydrogen, it is generated *in situ* in a chemical reaction mixture at ordinary room temperature (e.g., $\mathrm{Zn + dil.\,H_2SO_4 \rightarrow ZnSO_4 + 2[H]}$). It exists only transiently in the reaction medium and cannot be isolated.
* **Reducing Action Comparison:** Nascent hydrogen readily reduces acidified potassium permanganate ($\mathrm{KMnO_4}$, pink to colorless $\mathrm{MnSO_4}$), acidified potassium dichromate ($\mathrm{K_2Cr_2O_7}$, orange to green $\mathrm{Cr_2(SO_4)_3}$), and ferric chloride ($\mathrm{FeCl_3}$, yellow to light green $\mathrm{FeCl_2}$), whereas ordinary molecular hydrogen gas ($\mathrm{H_2}$) bubbles through these solutions without any reduction because of the high bond dissociation enthalpy of the $\mathrm{H-H}$ single bond ($436\text{ kJ mol}^{-1}$).

## Isotopes of Hydrogen
Hydrogen has three isotopes with mass numbers 1, 2, and 3:
1. **Protium ($\mathrm{^{1}_{1}H}$ or $\mathrm{H}$):** $1\text{ proton}$, $0\text{ neutrons}$, $1\text{ electron}$. Natural abundance is $99.986\%$.
2. **Deuterium ($\mathrm{^{2}_{1}H}$ or $\mathrm{D}$):** $1\text{ proton}$, $1\text{ neutron}$, $1\text{ electron}$ (heavy hydrogen). Natural abundance is $0.014\%$. Used as a tracer and in heavy water.
3. **Tritium ($\mathrm{^{3}_{1}H}$ or $\mathrm{T}$):** $1\text{ proton}$, $2\text{ neutrons}$, $1\text{ electron}$ (radioactive hydrogen). Emits low-energy $\beta^-$ particles ($t_{1/2} = 12.33\text{ years}$). Trace abundance ($\sim 7\times 10^{-16}\%$).
* **Isotope Effect:** Differences in physical properties and reaction rates arising from the relative difference in masses between isotopes.

## Application of Hydrogen as a Fuel & Fuel Cells
Liquid hydrogen possesses the highest energy density per unit mass of any common chemical fuel and burns cleanly to produce only water:
$$\mathrm{2H_2(g) + O_2(g) \rightarrow 2H_2O(l) \quad (\Delta H^\circ = -286\text{ kJ mol}^{-1})}$$
In a **hydrogen-oxygen fuel cell**, hydrogen and oxygen are bubbled through porous carbon electrodes impregnated with platinum catalysts into a hot aqueous $\mathrm{KOH}$ electrolyte. The continuous electrochemical conversion provides high thermodynamic efficiency ($\approx 70\%$) with zero harmful greenhouse emissions.

## Heavy Water ($\mathrm{D_2O}$)
Discovered by Harold C. Urey in 1932, heavy water is deuterium oxide ($\text{molar mass} = 20.03\text{ g mol}^{-1}$). It is concentrated by prolonged fractional electrolysis of ordinary water ($\sim 29,000\text{ litres}$ of water yields $1\text{ litre}$ of pure $\mathrm{D_2O}$).
* **Applications:** Acts as a neutron moderator in CANDU nuclear reactors to slow down fast fission neutrons without excessive neutron capture, and as an isotopic tracer in reaction mechanisms.`,
    diagram: 'hydrogen-isotopes'
  },
  {
    id: 'u9-oxygen-oxides',
    title: '9.2 Oxygen, Classification of Oxides & Hydrogen Peroxide',
    body: String.raw`## Allotropes of Oxygen
Oxygen exists in two primary allotropes: **dioxygen** ($\mathrm{O_2}$) and **trioxygen/ozone** ($\mathrm{O_3}$). In addition, tetraoxygen ($\mathrm{O_4}$) and solid octaoxygen ($\mathrm{O_8}$) are known under extreme conditions.
* Dioxygen ($\mathrm{O_2}$) is colorless, odorless, paramagnetic (as explained by Molecular Orbital Theory with 2 unpaired electrons in $\pi^*$ antibonding orbitals), and liquefies at $-183^\circ\mathrm{C}$.
* Ozone ($\mathrm{O_3}$) is a pale blue diamagnetic gas with a sharp pungent odor, liquefies at $-112^\circ\mathrm{C}$, and acts as a much more powerful oxidizing agent.

## Systematic Classification of Oxides
Oxides are binary compounds of oxygen with any other chemical element.

### 1. Classification Based on Chemical Behavior:
1. **Acidic Oxides:** Oxides of non-metals (and high-oxidation-state transition metals) that dissolve in water to give oxyacids and react with bases to yield salts and water. Examples: $\mathrm{CO_2}$, $\mathrm{SO_2}$, $\mathrm{SO_3}$, $\mathrm{N_2O_5}$, $\mathrm{P_2O_5}$, $\mathrm{Cl_2O_7}$, $\mathrm{CrO_3}$, $\mathrm{Mn_2O_7}$.
   $$\mathrm{SO_3 + H_2O \rightarrow H_2SO_4},\quad \mathrm{CO_2 + 2NaOH \rightarrow Na_2CO_3 + H_2O}$$
   *Note:* $\mathrm{NO_2}$ is a mixed anhydride because $\mathrm{2NO_2 + H_2O \rightarrow HNO_2 + HNO_3}$.
2. **Basic Oxides:** Oxides of electropositive metals that react with acids to form salts and water. Those soluble in water form alkalis. Examples: $\mathrm{Na_2O}$, $\mathrm{K_2O}$, $\mathrm{CaO}$, $\mathrm{MgO}$, $\mathrm{BaO}$, $\mathrm{CuO}$, $\mathrm{FeO}$.
   $$\mathrm{CaO + H_2O \rightarrow Ca(OH)_2},\quad \mathrm{CuO + 2HCl \rightarrow CuCl_2 + H_2O}$$
3. **Amphoteric Oxides:** Metallic oxides that exhibit both acidic and basic character, reacting with both strong acids and strong alkalis to form salts. Examples: $\mathrm{ZnO}$, $\mathrm{Al_2O_3}$, $\mathrm{PbO}$, $\mathrm{SnO}$, $\mathrm{BeO}$.
   $$\mathrm{ZnO + 2HCl \rightarrow ZnCl_2 + H_2O \quad (\text{acting as base})}$$
   $$\mathrm{ZnO + 2NaOH \rightarrow Na_2ZnO_2 + H_2O \quad (\text{acting as acid, forming sodium zincate})}$$
   $$\mathrm{Al_2O_3 + 6HCl \rightarrow 2AlCl_3 + 3H_2O},\quad \mathrm{Al_2O_3 + 2NaOH \rightarrow 2NaAlO_2 + H_2O}$$
4. **Neutral Oxides:** Non-metal oxides that show neither acidic nor basic properties and do not form salts with acids or bases. Examples: $\mathrm{CO}$, $\mathrm{NO}$, $\mathrm{N_2O}$, $\mathrm{H_2O}$.

### 2. Classification Based on Oxygen Content / Structure:
1. **Peroxides:** Contain the peroxide linkage $(-\mathrm{O-O}-)$ with oxygen in the $-1$ oxidation state. They liberate $\mathrm{H_2O_2}$ when treated with cold dilute mineral acids. Examples: $\mathrm{Na_2O_2}$, $\mathrm{BaO_2}$, $\mathrm{H_2O_2}$.
   $$\mathrm{BaO_2 + dil.\,H_2SO_4 \rightarrow BaSO_4\downarrow + H_2O_2}$$
2. **Superoxides:** Contain the superoxide anion $\mathrm{O_2^-}$ with oxygen in the $-\frac{1}{2}$ oxidation state. Formed by active alkali metals ($\mathrm{KO_2}$, $\mathrm{RbO_2}$, $\mathrm{CsO_2}$). Potassium superoxide is used in space capsules and submarine breathing masks because it reacts with exhaled moisture and carbon dioxide to regenerate oxygen:
   $$\mathrm{4KO_2 + 2CO_2 \rightarrow 2K_2CO_3 + 3O_2\uparrow}$$
3. **Mixed Oxides:** Stoichiometric mixtures of two distinct simple oxides of the same metal in different oxidation states.
   * Red lead ($\mathrm{Pb_3O_4}$ or 'Sindoor'): $\mathrm{2PbO \cdot PbO_2}$. Reacts with nitric acid: $\mathrm{Pb_3O_4 + 4HNO_3 \rightarrow 2Pb(NO_3)_2 + PbO_2\downarrow + 2H_2O}$.
   * Ferroso-ferric oxide ($\mathrm{Fe_3O_4}$ or magnetite): $\mathrm{FeO \cdot Fe_2O_3}$. Reacts with hydrochloric acid: $\mathrm{Fe_3O_4 + 8HCl \rightarrow FeCl_2 + 2FeCl_3 + 4H_2O}$.

## Hydrogen Peroxide ($\mathrm{H_2O_2}$)
Pure $\mathrm{H_2O_2}$ is a pale blue, syrupy liquid with a non-planar open-book structure. In the gas phase, the $\mathrm{O-O}$ bond length is $147.4\text{ pm}$, the $\mathrm{O-H}$ distance is $95.0\text{ pm}$, and the dihedral angle is $111.5^\circ$. It decomposes auto-catalytically: $\mathrm{2H_2O_2 \rightarrow 2H_2O + O_2}$. Hence it is stored in dark opaque plastic bottles with stabilizers like urea or phosphoric acid. It is used as a mild antiseptic, textile and hair bleach, rocket propellant oxidant, and in environmental effluent treatment.`,
    diagram: 'oxides-classification'
  },
  {
    id: 'u9-ozone',
    title: '9.3 Ozone (O3): Preparation, Resonance, Depletion & Protection',
    body: String.raw`## Natural Occurrence and Formation of Ozone
Ozone occurs in the stratosphere at an altitude of $15\text{ to }30\text{ km}$, acting as an umbrella shielding biosphere life from harmful solar ultraviolet-B radiation ($\lambda = 280\text{–}315\text{ nm}$).
It is continuously generated by the Chapman photochemical mechanism:
$$\mathrm{O_2 \xrightarrow{h\nu\,(\lambda < 242\text{ nm})} O^\bullet + O^\bullet}$$
$$\mathrm{O^\bullet + O_2 + M \rightarrow O_3 + M \quad (\text{M is a third body like }\mathrm{N_2}\text{ or }\mathrm{O_2})}$$

## Laboratory Preparation: Siemen's Ozonizer
Because the conversion of oxygen into ozone is endothermic:
$$\mathrm{3O_2(g) \rightleftharpoons 2O_3(g) \quad (\Delta H^\circ = +284\text{ kJ mol}^{-1})}$$
Ozone is prepared by passing a dry, pure stream of dioxygen through a silent electric discharge (sparkless alternating high voltage) in a **Siemen's ozonizer**. The silent discharge provides electrical energy without localized thermal hot spots that would immediately decompose the ozone back into dioxygen. This yields ozonized oxygen containing approximately $10\text{–}15\%$ ozone.

## Molecular Geometry and Resonance of Ozone
Ozone is a bent V-shaped molecule with a bond angle of $116.8^\circ$. Both $\mathrm{O-O}$ bonds are identical in length at $1.278\text{ \AA}$, which is intermediate between a pure single bond ($\sim 1.48\text{ \AA}$) and a pure double bond ($\sim 1.21\text{ \AA}$). This equivalence is explained by resonance between two canonical Lewis structures:
$$\mathrm{:\ddot{O}=\overset{+}{\ddot{O}}-\ddot{O}:^- \longleftrightarrow ^-:\ddot{O}-\overset{+}{\ddot{O}}=\ddot{O}:}$$

## Confirmatory Tests for Ozone
1. **Starch-Iodide Paper Test:** Ozone oxidizes potassium iodide to free iodine, which turns starch paper deep blue:
   $$\mathrm{2KI + H_2O + O_3 \rightarrow 2KOH + O_2 + I_2},\quad \mathrm{I_2 + Starch \rightarrow \text{Blue complex}}$$
2. **Tailing of Mercury:** Pure liquid mercury does not wet glass. When brought in contact with ozone, mercury is oxidized to mercurous oxide ($\mathrm{Hg_2O}$), which dissolves in the liquid metal, causing it to lose its spherical meniscus and stick to glass walls leaving a tail-like mark:
   $$\mathrm{2Hg + O_3 \rightarrow Hg_2O + O_2}$$
   The meniscus is restored by shaking with water to wash away the oxide.

## Ozone Layer Depletion Mechanism (CFCs & Freons)
Synthetic chlorofluorocarbons (CFCs, such as $\mathrm{CFCl_3}$ Freon-11 and $\mathrm{CF_2Cl_2}$ Freon-12) used in air conditioners, refrigerators, and aerosol sprays are chemically inert in the troposphere. They migrate into the stratosphere where intense solar UV photolysis cleaves carbon-chlorine bonds, releasing free chlorine radicals:
$$\mathrm{CF_2Cl_2 \xrightarrow{h\nu} \dot{C}F_2Cl + Cl^\bullet}$$
$$\mathrm{Cl^\bullet + O_3 \rightarrow ClO^\bullet + O_2}$$
$$\mathrm{ClO^\bullet + O^\bullet \rightarrow Cl^\bullet + O_2}$$
The $\mathrm{Cl^\bullet}$ radical is regenerated, creating a catalytic ozone-destroying chain reaction wherein **a single chlorine radical destroys over $100,000$ ozone molecules** before being scavenged. The 1987 **Montreal Protocol** successfully regulates and phases out these ozone-depleting substances worldwide.`,
    diagram: 'ozone-chemistry'
  },
  {
    id: 'u9-nitrogen',
    title: '9.4 Nitrogen, Ammonia, Nitric Acid & Nitrate Brown Ring Test',
    body: String.raw`## Inertness of Molecular Nitrogen & Active Nitrogen
Diatomic nitrogen ($\mathrm{N_2}$) comprises $78\%$ of atmospheric air. It is chemically inert at room temperature because of the exceptionally strong nitrogen-nitrogen triple bond ($\mathrm{N\equiv N}$) with a high bond dissociation enthalpy of $946\text{ kJ mol}^{-1}$ and small atomic radius ($70\text{ pm}$).
* **Active Nitrogen:** Discovered by Warburg (1884) and Strutt (1911), active nitrogen is produced by passing an electric discharge through low-pressure $\mathrm{N_2}$ gas. It exhibits a brilliant yellow-gold luminescence that persists after switching off the current. It consists of energized atomic nitrogen and excited metastable states, combining readily with hydrocarbons, phosphorus, and sulfur.

## Ammonia ($\mathrm{NH_3}$): Preparation and Characteristic Reactions
Ammonia is prepared in the laboratory by heating ammonium chloride with slaked lime:
$$\mathrm{2NH_4Cl + Ca(OH)_2 \xrightarrow{\Delta} CaCl_2 + 2H_2O + 2NH_3\uparrow}$$
The gas is dried by passing through a **quicklime ($\mathrm{CaO}$) tower**. It cannot be dried using concentrated $\mathrm{H_2SO_4}$ (acid-base salt formation), $\mathrm{P_2O_5}$ (formation of ammonium phosphate), or anhydrous $\mathrm{CaCl_2}$ (formation of coordinate addition compound $\mathrm{CaCl_2 \cdot 8NH_3}$).

### Key Reactions of Ammonia:
1. **With Copper Sulphate Solution:** Ammonia forms a pale blue precipitate of cupric hydroxide with limited $\mathrm{NH_4OH}$, which dissolves in excess ammonia to give the deep azure-blue complex tetraamminecopper(II) sulfate (Schweizer’s reagent):
   $$\mathrm{CuSO_4 + 2NH_4OH \rightarrow Cu(OH)_2\downarrow\,(\text{pale blue}) + (NH_4)_2SO_4}$$
   $$\mathrm{Cu(OH)_2 + (NH_4)_2SO_4 + 2NH_3 \rightarrow [Cu(NH_3)_4]SO_4\,(\text{deep blue}) + 2H_2O}$$
2. **With Ferric Chloride Solution:** Precipitates reddish-brown ferric hydroxide:
   $$\mathrm{FeCl_3 + 3NH_4OH \rightarrow Fe(OH)_3\downarrow\,(\text{reddish brown}) + 3NH_4Cl}$$
3. **With Concentrated Hydrochloric Acid:** Produces dense white fumes of ammonium chloride:
   $$\mathrm{NH_3(g) + HCl(g) \rightarrow NH_4Cl(s)}$$
4. **With Mercurous Nitrate Paper:** Ammonia turns the paper black due to deposition of metallic mercury mixed with basic mercuric amido nitrate:
   $$\mathrm{Hg_2(NO_3)_2 + 2NH_3 \rightarrow Hg\downarrow\,(\text{black}) + Hg(NH_2)NO_3\downarrow + NH_4NO_3}$$
5. **Combustion & Catalytic Oxidation (Ostwald’s Step 1):**
   * Ammonia burns in oxygen with a pale yellow-green flame: $\mathrm{4NH_3 + 3O_2 \rightarrow 2N_2 + 6H_2O}$.
   * Catalytic oxidation over $\mathrm{Pt/Rh}$ gauze at $850^\circ\mathrm{C}$: $\mathrm{4NH_3 + 5O_2 \xrightarrow{Pt,\,850^\circ C} 4NO + 6H_2O}$.

## Nitric Acid ($\mathrm{HNO_3}$) Chemistry & Redox Reactions
Nitric acid is a strong monobasic acid and a powerful oxidizing agent. In concentrated form, it decomposes in light to produce dissolved brown nitrogen dioxide ($\mathrm{4HNO_3 \xrightarrow{h\nu} 4NO_2 + O_2 + 2H_2O}$), giving the acid a characteristic yellow-brown tint.

### Reactions with Metals Under Varied Conditions:
* **With Zinc ($\mathrm{Zn}$):**
  * Hot and conc. $\mathrm{HNO_3}$: $\mathrm{Zn + 4HNO_3 \rightarrow Zn(NO_3)_2 + 2NO_2 + 2H_2O}$
  * Moderately conc. $\mathrm{HNO_3}$: $\mathrm{3Zn + 8HNO_3 \rightarrow 3Zn(NO_3)_2 + 2NO + 4H_2O}$
  * Cold and dilute $\mathrm{HNO_3}$: $\mathrm{4Zn + 10HNO_3 \rightarrow 4Zn(NO_3)_2 + N_2O + 5H_2O}$
  * Cold and very dilute $\mathrm{HNO_3}$: $\mathrm{4Zn + 10HNO_3 \rightarrow 4Zn(NO_3)_2 + NH_4NO_3 + 3H_2O}$
* **With Copper ($\mathrm{Cu}$):**
  * Hot and conc. $\mathrm{HNO_3}$: $\mathrm{Cu + 4HNO_3 \rightarrow Cu(NO_3)_2 + 2NO_2 + 2H_2O}$
  * Cold and dilute $\mathrm{HNO_3}$: $\mathrm{3Cu + 8HNO_3 \rightarrow 3Cu(NO_3)_2 + 2NO + 4H_2O}$
* **With Magnesium ($\mathrm{Mg}$) and Manganese ($\mathrm{Mn}$):** React with very dilute ($1\text{–}2\%$) $\mathrm{HNO_3}$ to liberate pure dihydrogen gas:
  $$\mathrm{Mg + 2HNO_3(very\,dil.) \rightarrow Mg(NO_3)_2 + H_2\uparrow}$$
* **Passivation of Iron, Aluminium and Chromium:** Concentrated $\mathrm{HNO_3}$ renders $\mathrm{Fe}$, $\mathrm{Al}$, and $\mathrm{Cr}$ passive (chemically unreactive) due to the instantaneous formation of an impervious, microscopic surface oxide film ($\mathrm{Fe_3O_4}$).

## Aqua Regia & The Nitrate Brown Ring Test
* **Aqua Regia:** A freshly prepared mixture of concentrated $\mathrm{HNO_3}$ and concentrated $\mathrm{HCl}$ in a $1:3$ volume ratio. It generates nascent chlorine that dissolves noble metals like gold and platinum:
  $$\mathrm{HNO_3 + 3HCl \rightarrow NOCl + 2H_2O + 2[Cl]},\quad \mathrm{Au + 3[Cl] + HCl \rightarrow H[AuCl_4]}$$
* **Brown Ring Test:** To a solution of nitrate salt, freshly prepared $\mathrm{FeSO_4}$ is added, followed by concentrated $\mathrm{H_2SO_4}$ poured gently down the inclined side of the test tube. A brown ring of pentaaquanitrosyliron(II) sulfate forms at the junction of the two liquid layers:
  $$\mathrm{NO_3^- + 3Fe^{2+} + 4H^+ \rightarrow 3Fe^{3+} + NO + 2H_2O}$$
  $$\mathrm{[Fe(H_2O)_6]^{2+} + NO \rightarrow [Fe(H_2O)_5(NO)]^{2+}\,(\text{brown ring complex}) + H_2O}$$`,
    diagram: 'nitrogen-chemistry'
  },
  {
    id: 'u9-halogens',
    title: '9.5 Halogens, Haloacids & Laboratory Halide Identification',
    body: String.raw`## Group 17 Characteristics and Periodic Trends
The halogens (Fluorine $\mathrm{F}$, Chlorine $\mathrm{Cl}$, Bromine $\mathrm{Br}$, Iodine $\mathrm{I}$, Astatine $\mathrm{At}$) possess an $ns^2np^5$ valence shell configuration.
1. **Electronegativity:** Decreases down the group: $\mathrm{F (4.0) > Cl (3.0) > Br (2.8) > I (2.5)}$.
2. **Electron Gain Enthalpy:** Chlorine has a more negative electron gain enthalpy than fluorine ($\mathrm{Cl: -349\text{ kJ mol}^{-1}}$ vs $\mathrm{F: -328\text{ kJ mol}^{-1}}$). This anomaly arises because fluorine’s exceptionally small $2p$ orbital experiences strong interelectronic repulsions that destabilize the incoming electron compared to chlorine’s roomier $3p$ orbital.
3. **Oxidizing Power:** Decreases down the group: $\mathrm{F_2 > Cl_2 > Br_2 > I_2}$. Standard electrode potentials: $E^\circ(\mathrm{F_2/F^-}) = +2.87\text{ V}$, $E^\circ(\mathrm{Cl_2/Cl^-}) = +1.36\text{ V}$, $E^\circ(\mathrm{Br_2/Br^-}) = +1.09\text{ V}$, $E^\circ(\mathrm{I_2/I^-}) = +0.54\text{ V}$.
4. **Physical State:** $\mathrm{F_2}$ (pale yellow gas), $\mathrm{Cl_2}$ (greenish-yellow gas), $\mathrm{Br_2}$ (reddish-brown liquid), $\mathrm{I_2}$ (dark violet solid) reflecting increasing London dispersion forces with molecular mass.

## Chemical Properties of Halogens
1. **Disproportionation with Alkalis:**
   * **Cold and dilute alkali:** Forms metal halide and hypohalite:
     $$\mathrm{Cl_2 + 2NaOH(cold,\,dil.) \rightarrow NaCl + NaOCl + H_2O}$$
   * **Hot and concentrated alkali:** Forms metal halide and halate:
     $$\mathrm{3Cl_2 + 6NaOH(hot,\,conc.) \rightarrow 5NaCl + NaClO_3 + 3H_2O}$$
2. **Reactions with Ammonia:**
   * Excess $\mathrm{NH_3}$: $\mathrm{8NH_3 + 3Cl_2 \rightarrow N_2 + 6NH_4Cl}$
   * Excess halogen: $\mathrm{NH_3 + 3Cl_2 \rightarrow NCl_3\,(\text{explosive yellow oil}) + 3HCl}$
   * Iodine with ammonia yields nitrogen triiodide-ammonia complex ($\mathrm{NI_3 \cdot NH_3}$), a touch-sensitive explosive.
3. **Bleaching Action of Chlorine:** Chlorine bleaches moist organic coloring matter permanently by oxidation via nascent oxygen:
   $$\mathrm{Cl_2 + H_2O \rightarrow HCl + HOCl \rightarrow 2HCl + [O]}$$
   $$\mathrm{\text{Colored organic matter} + [O] \rightarrow \text{Colorless oxidized product}}$$

## Preparation and Comparative Properties of Haloacids ($\mathrm{HX}$)
* **Hydrochloric Acid ($\mathrm{HCl}$):** Prepared by reacting $\mathrm{NaCl}$ with conc. $\mathrm{H_2SO_4}$:
  $$\mathrm{NaCl + H_2SO_4 \xrightarrow{<200^\circ C} NaHSO_4 + HCl\uparrow}$$
* **Why $\mathrm{HBr}$ and $\mathrm{HI}$ cannot be prepared with conc. $\mathrm{H_2SO_4}$:** Concentrated $\mathrm{H_2SO_4}$ is a strong oxidizing agent. Because $\mathrm{HBr}$ and $\mathrm{HI}$ are much stronger reducing agents than $\mathrm{HCl}$, they are immediately oxidized by sulphuric acid to free bromine and iodine:
  $$\mathrm{2HBr + H_2SO_4 \rightarrow Br_2 + SO_2 + 2H_2O}$$
  $$\mathrm{2HI + H_2SO_4 \rightarrow I_2 + SO_2 + 2H_2O}$$
  Instead, $\mathrm{HBr}$ and $\mathrm{HI}$ are prepared using non-oxidizing phosphoric acid ($\mathrm{H_3PO_4}$) or by the hydrolysis of phosphorus halides:
  $$\mathrm{P_4 + 6Br_2 + 12H_2O \rightarrow 4H_3PO_3 + 12HBr}$$
* **Acidic Strength Trend:** $\mathrm{HF < HCl < HBr < HI}$. The bond dissociation energy decreases down the group ($\mathrm{H-F: 567 > H-Cl: 431 > H-Br: 366 > H-I: 299\text{ kJ mol}^{-1}}$), enabling the proton to dissociate most readily from $\mathrm{HI}$.

## Confirmatory Silver Nitrate ($\mathrm{AgNO_3}$) Tests for Halide Ions
1. **Chloride ($\mathrm{Cl^-}$):** Forms a curdy white precipitate of $\mathrm{AgCl}$ that dissolves completely in dilute aqueous ammonia to form diamminesilver(I) chloride, and reprecipitates upon adding dilute $\mathrm{HNO_3}$:
   $$\mathrm{Ag^+ + Cl^- \rightarrow AgCl\downarrow\,(\text{white})},\quad \mathrm{AgCl + 2NH_3 \rightarrow [Ag(NH_3)_2]^+ + Cl^-}$$
2. **Bromide ($\mathrm{Br^-}$):** Forms a pale yellow precipitate of $\mathrm{AgBr}$ that is sparingly soluble in dilute ammonia but dissolves in concentrated ammonia.
3. **Iodide ($\mathrm{I^-}$):** Forms a bright canary-yellow precipitate of $\mathrm{AgI}$ that is completely insoluble in ammonia solution.`,
    diagram: 'halogen-chemistry'
  },
  {
    id: 'u9-carbon',
    title: '9.6 Carbon: Allotropes (Diamond, Graphite, Fullerene) & Carbon Monoxide',
    body: String.raw`## Allotropy of Carbon
Carbon ($Z=6$, $1s^22s^22p^2$) exhibits allotropy in both crystalline and amorphous forms due to its exceptional catenation and $sp^3$, $sp^2$, and $sp$ hybridization abilities.

### Crystalline Allotropes:
1. **Diamond:**
   * **Structure:** Each carbon atom is $sp^3$ hybridized and tetrahedrally bonded to four neighboring carbon atoms by strong covalent bonds ($C-C\text{ distance} = 1.54\text{ \AA}$, $\text{angle} = 109.5^\circ$), extending into a rigid three-dimensional giant macromolecular network.
   * **Properties:** Hardest known natural substance, extremely high melting point ($3930^\circ\mathrm{C}$), high refractive index ($2.42$, critical angle $24.4^\circ$, causing brilliant sparkle). Electrical insulator because all four valence electrons are locked in localized sigma bonds.
2. **Graphite:**
   * **Structure:** Each carbon atom is $sp^2$ hybridized and covalently bonded to three others in planar hexagonal rings ($C-C\text{ distance} = 1.42\text{ \AA}$, $\text{angle} = 120^\circ$). The layers are spaced $3.35\text{ \AA}$ apart and held by weak van der Waals forces, allowing them to slide smoothly over each other.
   * **Properties:** Soft, slippery solid used as a dry lubricant. The fourth valence electron of each carbon occupies a delocalized $\pi$-orbital extending across the layer, conferring high electrical conductivity along the planes.
3. **Fullerene ($\mathrm{C_{60}}$ Buckminsterfullerene):**
   * Discovered in 1985 by Kroto, Curl, and Smalley (Nobel Prize 1996).
   * **Structure:** A truncated icosahedron (soccer ball shape) consisting of $60$ carbon atoms arranged in $20$ hexagonal and $12$ pentagonal rings. Each carbon is $sp^2$ hybridized.
   * **Properties:** Soluble in aromatic organic solvents (e.g., magenta in toluene). Forms superconducting compounds when intercalated with alkali metals ($\mathrm{K_3C_{60}}$, $T_c \approx 18\text{ K}$).

### Amorphous Allotropes:
* **Coal, Coke, Lamp Black, and Gas Carbon:** Formed by destructive distillation and incomplete combustion of carbonaceous materials.
* **Activated Charcoal:** Prepared by heating carbonaceous compounds in steam/air at high temperatures. It possesses a huge internal surface area ($\sim 1000\text{ m}^2\text{ g}^{-1}$), making it an exceptional physical adsorbent for toxic gases in gas masks, decolourising sugar syrups, and water purification.

## Chemistry and Toxicity of Carbon Monoxide ($\mathrm{CO}$)
Carbon monoxide is formed by incomplete combustion of carbon fuels: $\mathrm{2C + O_2 \rightarrow 2CO}$.
* **Lewis Structure:** $:\mathrm{C}\equiv\mathrm{O}:$, featuring a coordinate covalent bond from oxygen into an empty carbon orbital, making carbon formal charge negative and oxygen positive.
* **Extreme Toxicity:** Often called the **silent killer** (colorless, odorless). Inhaled $\mathrm{CO}$ binds to blood hemoglobin with an affinity $200\text{–}300\text{ times}$ greater than oxygen, forming stable **carboxyhemoglobin** ($\mathrm{COHb}$):
  $$\mathrm{Hb + CO \rightleftharpoons COHb}$$
  This blocks oxygen transport, causing cellular hypoxia, dizziness, unconsciousness, and death.
* **Reducing Properties in Metallurgy:** Carbon monoxide reduces high-temperature metal oxides:
  $$\mathrm{Fe_2O_3 + 3CO \xrightarrow{\Delta} 2Fe + 3CO_2},\quad \mathrm{CuO + CO \rightarrow Cu + CO_2}$$
  $$\mathrm{I_2O_5 + 5CO \rightarrow I_2 + 5CO_2 \quad (\text{quantitative test for }\mathrm{CO})}$$
* **Mond's Process for Refining Nickel:** Nickel forms volatile nickel tetracarbonyl with $\mathrm{CO}$ at $80^\circ\mathrm{C}$, which decomposes to pure nickel at $180^\circ\mathrm{C}$:
  $$\mathrm{Ni + 4CO \xrightarrow{80^\circ C} Ni(CO)_4 \xrightarrow{180^\circ C} Ni + 4CO}$$`,
    diagram: 'carbon-allotropes'
  },
  {
    id: 'u9-phosphorus',
    title: '9.7 Phosphorus Allotropes, Phosphine (PH3) & Holme’s Signal',
    body: String.raw`## Allotropes of Phosphorus
Phosphorus ($Z=15$, $[\mathrm{Ne}]3s^23p^3$) exists as several allotropic forms:
1. **White (Yellow) Phosphorus ($\mathrm{P_4}$):**
   * Translucent, waxy molecular solid consisting of discrete tetrahedral $\mathrm{P_4}$ molecules.
   * Internal $\mathrm{P-P-P}$ bond angle is $60^\circ$, deviating strongly from the ideal tetrahedral angle of $109.5^\circ$. This creates enormous angle strain, making white phosphorus highly unstable and reactive.
   * Catches fire spontaneously in air at $30\text{–}35^\circ\mathrm{C}$ ($\mathrm{P_4 + 5O_2 \rightarrow P_4O_{10}}$) and undergoes **chemiluminescence** (greenish glow in dark).
   * Highly toxic and stored under water (in which it is insoluble). Used in rodenticides.
2. **Red Phosphorus:**
   * Formed by heating white phosphorus at $250^\circ\mathrm{C}$ in an inert atmosphere.
   * Possesses a stable, complex polymeric network of interconnected $\mathrm{P_4}$ tetrahedra.
   * Odorless, non-toxic, insoluble in water and carbon disulphide, and does not ignite until heated to $\sim 260^\circ\mathrm{C}$. Used in safety matches.
3. **Black Phosphorus:** The thermodynamically most stable allotrope at room temperature, having a corrugated puckered layer structure with semiconductor properties.

## Phosphine Gas ($\mathrm{PH_3}$)
Phosphine is phosphorus trihydride.
* **Laboratory Preparation:** Prepared by heating white phosphorus with a concentrated sodium hydroxide solution in an inert atmosphere of carbon dioxide:
  $$\mathrm{P_4 + 3NaOH + 3H_2O \xrightarrow{\Delta,\,CO_2} 3NaH_2PO_2\,(\text{sodium hypophosphite}) + PH_3\uparrow}$$
  *Why the $\mathrm{CO_2}$ atmosphere is necessary:* Phosphine prepared this way contains trace vapors of diphosphine ($\mathrm{P_2H_4}$) and white phosphorus vapor, which ignite spontaneously on contact with atmospheric air, creating dangerous explosions. In air, the gas produces characteristic expanding vortex smoke rings of phosphorus pentoxide.
* **Physical Properties:** Colorless gas with a repelling odor of rotten fish; highly toxic.
* **Chemical Properties:**
  1. **Weak Basic Character:** Has a lone pair on phosphorus, reacting with halogen acids to form phosphonium salts:
     $$\mathrm{PH_3 + HI \rightarrow PH_4I\,(\text{phosphonium iodide})}$$
     $\mathrm{PH_3}$ is a much weaker Lewis base than $\mathrm{NH_3}$ because phosphorus is larger and its lone pair resides in a more diffuse $3s$-character orbital.
  2. **Reducing Action:** Reduces aqueous silver nitrate to metallic silver:
     $$\mathrm{PH_3 + 6AgNO_3 + 3H_2O \rightarrow 6Ag\downarrow + 6HNO_3 + H_3PO_3}$$
     Reduces copper sulphate to black copper phosphide: $\mathrm{2PH_3 + 3CuSO_4 \rightarrow Cu_3P_2\downarrow + 3H_2SO_4}$.

## Holme’s Signal for Nautical Navigation
Holme’s signal is a marine distress and marker flare container filled with a mixture of **calcium carbide ($\mathrm{CaC_2}$)** and **calcium phosphide ($\mathrm{Ca_3P_2}$)**.
When punctured and thrown into seawater:
$$\mathrm{CaC_2 + 2H_2O \rightarrow Ca(OH)_2 + C_2H_2\,(\text{acetylene})}$$
$$\mathrm{Ca_3P_2 + 6H_2O \rightarrow 3Ca(OH)_2 + 2PH_3\,(\text{phosphine})}$$
The traces of diphosphine ignite spontaneously in air, which subsequently ignites the luminous acetylene gas, producing an intense beacon flame that guides ships and rescues sailors at sea.`,
    diagram: 'phosphorus-phosphine'
  },
  {
    id: 'u9-sulphur',
    title: '9.8 Sulphur, H2S (Kipp’s Apparatus), SO2, H2SO4 & Hypo',
    body: String.raw`## Allotropy of Sulphur
Sulphur ($Z=16$, $[\mathrm{Ne}]3s^23p^4$) forms crown-shaped octatomic rings ($\mathrm{S_8}$).
1. **Rhombic ($\alpha$) Sulphur:** Yellow octahedral crystals, stable below $95.6^\circ\mathrm{C}$, insoluble in water, soluble in $\mathrm{CS_2}$.
2. **Monoclinic ($\beta$) Sulphur:** Needle-shaped crystals, stable above $95.6^\circ\mathrm{C}$.
* **Transition Temperature ($95.6^\circ\mathrm{C}$):** The temperature at which rhombic and monoclinic sulphur coexist in dynamic equilibrium.

## Hydrogen Sulphide ($\mathrm{H_2S}$) & Kipp’s Apparatus
* **Preparation:** $\mathrm{FeS + dil.\,H_2SO_4 \rightarrow FeSO_4 + H_2S\uparrow}$.
* **Kipp’s Apparatus Principle:** Provides an automated, intermittent supply of $\mathrm{H_2S}$ gas in the laboratory:
  * Dilute $\mathrm{H_2SO_4}$ in upper bulb A flows down a central stem into lower bulb C and rises into middle bulb B containing solid $\mathrm{FeS}$ lumps.
  * When the gas stopcock tap is open, acid bathes $\mathrm{FeS}$ and $\mathrm{H_2S}$ gas evolves freely.
  * When the tap is closed, accumulated gas builds pressure in bulb B, forcing the acid back down into bulb C and up into bulb A, isolating the acid from the iron sulphide and instantly halting the reaction.
* **Analytical Reagent for Cation Separation:**
  * **Group II Cations (dil. $\mathrm{HCl}$ acidic medium):** Low $\mathrm{S^{2-}}$ concentration due to the common-ion effect of $\mathrm{H^+}$ precipitates only the least soluble sulphides: $\mathrm{Cu^{2+}}$ (black $\mathrm{CuS}$), $\mathrm{Pb^{2+}}$ (black $\mathrm{PbS}$), $\mathrm{Cd^{2+}}$ (yellow $\mathrm{CdS}$), $\mathrm{Sb^{3+}}$ (orange $\mathrm{Sb_2S_3}$).
  * **Group IIIB Cations ($\mathrm{NH_4OH}$ alkaline medium):** High $\mathrm{S^{2-}}$ concentration precipitates moderately soluble sulphides: $\mathrm{Zn^{2+}}$ (white $\mathrm{ZnS}$), $\mathrm{Mn^{2+}}$ (flesh/buff $\mathrm{MnS}$), $\mathrm{Ni^{2+}}$ (black $\mathrm{NiS}$), $\mathrm{Co^{2+}}$ (black $\mathrm{CoS}$).
* **Reducing Action of $\mathrm{H_2S}$:** Because sulfur is in its minimum oxidation state ($-2$), it acts as a strong reducing agent, readily oxidizing to elemental sulfur ($\mathrm{S^0}$):
  $$\mathrm{2KMnO_4 + 3H_2SO_4 + 5H_2S \rightarrow K_2SO_4 + 2MnSO_4\,(\text{colorless}) + 8H_2O + 5S\downarrow\,(\text{white turbidity})}$$
  $$\mathrm{K_2Cr_2O_7 + 4H_2SO_4 + 3H_2S \rightarrow K_2SO_4 + Cr_2(SO_4)_3\,(\text{green}) + 7H_2O + 3S\downarrow}$$

## Sulphur Dioxide ($\mathrm{SO_2}$)
* **Structure:** Angular bent molecule with $sp^2$ sulfur and a bond angle of $119.5^\circ$.
* **Bleaching Property:** Unlike chlorine, **$\mathrm{SO_2}$ bleaches by reduction temporarily**:
  $$\mathrm{SO_2 + 2H_2O \rightarrow H_2SO_4 + 2[H]}$$
  $$\mathrm{\text{Color} + 2[H] \rightarrow \text{Colorless product}}$$
  When the bleached article is re-exposed to atmospheric air, oxygen oxidizes it back to its original color.

## Sulphuric Acid ($\mathrm{H_2SO_4}$ — "King of Chemicals")
* **Acidic Nature:** Strong dibasic acid: $\mathrm{H_2SO_4 \rightarrow H^+ + HSO_4^-}$; $\mathrm{HSO_4^- \rightleftharpoons H^+ + SO_4^{2-}}$.
* **Oxidizing Action:** Hot conc. $\mathrm{H_2SO_4}$ oxidizes non-metals:
  $$\mathrm{C + 2H_2SO_4 \rightarrow CO_2 + 2SO_2 + 2H_2O},\quad \mathrm{S + 2H_2SO_4 \rightarrow 3SO_2 + 2H_2O}$$
* **Dehydrating Action:** Strong affinity for water removes $\mathrm{H}$ and $\mathrm{O}$ as $\mathrm{H_2O}$:
  * Charring of cane sugar: $\mathrm{C_{12}H_{22}O_{11} \xrightarrow{\text{conc. }H_2SO_4} 12C\,(\text{sugar charcoal}) + 11H_2O}$
  * Dehydration of oxalic acid: $\mathrm{(COOH)_2 \xrightarrow{\text{conc. }H_2SO_4} CO + CO_2 + H_2O}$
* **Safe Dilution:** Always add concentrated acid slowly down the side of the container into water with continuous stirring. Never add water to acid, as the immense heat generated will boil the liquid explosively and cause corrosive acid splatter.

## Sodium Thiosulphate ("Hypo", $\mathrm{Na_2S_2O_3 \cdot 5H_2O}$)
White crystalline salt with key applications:
1. **Photographic Fixing:** Dissolves unexposed silver halides as a soluble dithiosulphatoargentate(I) complex:
   $$\mathrm{AgBr + 2Na_2S_2O_3 \rightarrow Na_3[Ag(S_2O_3)_2] + NaBr}$$
2. **Antichlor:** Removes excess chlorine from bleached paper and textiles:
   $$\mathrm{Na_2S_2O_3 + Cl_2 + H_2O \rightarrow Na_2SO_4 + 2HCl + S\downarrow}$$
3. **Iodometric Titration:** Quantitatively titrated against iodine to form sodium tetrathionate:
   $$\mathrm{2Na_2S_2O_3 + I_2 \rightarrow Na_2S_4O_6 + 2NaI}$$`,
    diagram: 'kipps-apparatus'
  }
] as const;

export const CHEMISTRY_UNIT9_WORKED = [
  {
    title: 'Atomic Hydrogen Recombination Heat & Flame Temperature Calculation',
    question: 'Calculate the enthalpy released when 1 mole of molecular hydrogen is dissociated into atomic hydrogen, and explain why the recombination reaction can achieve an atomic welding temperature of 4000 K.',
    answer: String.raw`**Complete Question** Calculate the enthalpy released when $1\text{ mole}$ of molecular hydrogen ($\mathrm{H_2}$) dissociates into atomic hydrogen and subsequently recombines on a metallic workpiece surface.

**Given** Bond dissociation enthalpy of dihydrogen: $\Delta H_{\text{diss}} = +436\text{ kJ mol}^{-1}$. Molar mass of $\mathrm{H_2} = 2.016\text{ g mol}^{-1}$.

**Required** Enthalpy of recombination per mole and scientific explanation of how the atomic hydrogen flame achieves $4000\text{ K}$.

**Scientific Principle** The formation of a chemical bond is an exothermic process. By Hess's law, the reverse of endothermic dissociation releases an identical amount of heat energy: $\Delta H_{\text{recomb}} = -\Delta H_{\text{diss}}$.

**Relevant Formula or Expression**
$$\mathrm{H(g) + H(g) \rightarrow H_2(g)} \quad \Delta H = -436\text{ kJ mol}^{-1}$$

**Step-by-step Derivation**
1. Dissociation step across tungsten arc: $\mathrm{H_2(g) \rightarrow 2H(g)} \quad (\Delta H = +436\text{ kJ})$.
2. The atomic hydrogen stream has a lifetime of $\sim 0.3\text{ s}$. As it leaves the arc and impinges on the cold metal surface, recombination takes place instantaneously.
3. Recombination reaction: $2\mathrm{H(g)} \rightarrow \mathrm{H_2(g)} + 436\text{ kJ}$.
4. Because the gas volume is small and the heat release is highly concentrated over a tiny contact area without diluting nitrogen from atmospheric air, the thermal energy heats the gas mixture to temperatures reaching $3700\text{–}4000\text{ K}$.

**Final Answer**
$$\boxed{\Delta H_{\text{recombination}} = -436\text{ kJ mol}^{-1},\quad T_{\text{flame}} \approx 4000\text{ K}}$$

**Chemical Explanation and Interpretation** The atomic hydrogen torch achieves two vital goals in welding: it supplies extreme thermal energy to melt refractory metals (like tungsten and tantalum), and the reducing hydrogen atmosphere prevents metal surface oxidation during joining.`
  },
  {
    title: 'Heavy Water Molecular Mass and Abundance Separation Ratio',
    question: 'Calculate the molecular mass of heavy water (D2O) versus ordinary water (H2O), and determine the volume of ordinary water required to produce 1.0 L of 99% pure D2O given its natural isotopic abundance of 0.014%.',
    answer: String.raw`**Complete Question** Find the molecular masses of $\mathrm{H_2O}$ and $\mathrm{D_2O}$, and calculate the volume of natural water that must be electrolyzed to obtain $1.0\text{ litre}$ of $99\%$ pure $\mathrm{D_2O}$ assuming a recovery efficiency factor.

**Given**
* Atomic masses: $\mathrm{^{1}H} = 1.008\text{ amu}$, $\mathrm{^{2}H\,(D)} = 2.014\text{ amu}$, $\mathrm{^{16}O} = 15.999\text{ amu}$.
* Natural abundance of deuterium in natural hydrogen: $\approx 0.014\% = 1.4\times 10^{-4}$.
* Volume of target pure heavy water: $V = 1.0\text{ L}$. Density of $\mathrm{D_2O} \approx 1.105\text{ g cm}^{-3}$.

**Required** Molecular mass of $\mathrm{H_2O}$, molecular mass of $\mathrm{D_2O}$, and raw water volume required for $1\text{ L}$ heavy water.

**Scientific Principle** Molecular mass is the sum of constituent isotopic atomic masses. Due to zero-point energy differences, the $\mathrm{O-H}$ bond breaks faster during electrolysis than the heavier $\mathrm{O-D}$ bond, leading to progressive deuterium enrichment in the residual liquid.

**Relevant Formula or Expression**
$$M(\mathrm{H_2O}) = 2(1.008) + 16.000 = 18.016\text{ amu}$$
$$M(\mathrm{D_2O}) = 2(2.014) + 16.000 = 20.028\text{ amu}$$
$$V_{\text{feed}} \approx \frac{V_{\mathrm{D_2O}}}{\text{Abundance Fraction}} \times \text{loss factor}$$

**Step-by-step Derivation**
1. Ordinary water mass: $2\times 1.008 + 15.999 = 18.015\text{ amu} \approx 18\text{ amu}$.
2. Heavy water mass: $2\times 2.014 + 15.999 = 20.027\text{ amu} \approx 20\text{ amu}$.
3. Heavy water is heavier than ordinary water by $\frac{20-18}{18}\times 100\% \approx 11.1\%$.
4. At an abundance of 1 part deuterium per 6000 parts hydrogen, the volume of natural water that must undergo prolonged fractional electrolysis to extract $1\text{ litre}$ of pure $\mathrm{D_2O}$ is:
$$V \approx 29,000\text{ to }30,000\text{ litres of ordinary water}.$$

**Final Answer**
$$\boxed{M(\mathrm{H_2O}) = 18.02\text{ g mol}^{-1},\quad M(\mathrm{D_2O}) = 20.03\text{ g mol}^{-1},\quad V_{\text{feed}} \approx 29,000\text{ L}}$$

**Chemical Explanation and Interpretation** The higher mass of deuterium gives $\mathrm{D_2O}$ higher density ($1.105\text{ g mL}^{-1}$), higher melting point ($3.82^\circ\mathrm{C}$), and higher boiling point ($101.42^\circ\mathrm{C}$) compared to ordinary water.`
  },
  {
    title: 'Preparation Stoichiometry in Siemen’s Ozonizer',
    question: 'In a Siemen’s ozonizer, dry dioxygen is converted into ozone with an equilibrium conversion efficiency of 10% by volume. Calculate the volume of dry O2 gas required at STP to produce 4.8 g of ozone.',
    answer: String.raw`**Complete Question** Calculate the total volume of dry oxygen gas (at STP) required to yield $4.8\text{ g}$ of ozone ($\mathrm{O_3}$), given that the ozonizer achieves a $10\%$ volumetric conversion.

**Given**
* Mass of ozone required = $4.8\text{ g}$.
* Molar mass of ozone ($\mathrm{O_3}$) = $3 \times 16.00 = 48.0\text{ g mol}^{-1}$.
* Conversion efficiency = $10\% = 0.10$.
* Molar volume of ideal gas at STP = $22.4\text{ L mol}^{-1}$.

**Required** Volume of dry $\mathrm{O_2}$ feed gas at STP in litres.

**Scientific Principle** The balanced chemical equation governs stoichiometric mole relationships: $3\text{ moles of }\mathrm{O_2}$ produce $2\text{ moles of }\mathrm{O_3}$.

**Relevant Formula or Expression**
$$\mathrm{3O_2(g) \rightleftharpoons 2O_3(g)}$$
$$n(\mathrm{O_3}) = \frac{\text{Mass}}{M},\quad V_{\mathrm{O_2,stoich}} = n(\mathrm{O_3}) \times \frac{3}{2} \times 22.4\text{ L}$$
$$V_{\mathrm{O_2,actual}} = \frac{V_{\mathrm{O_2,stoich}}}{\text{Conversion Fraction}}$$

**Step-by-step Derivation**
1. Moles of $\mathrm{O_3}$ needed:
   $$n(\mathrm{O_3}) = \frac{4.8\text{ g}}{48.0\text{ g mol}^{-1}} = 0.10\text{ mol}$$
2. Moles of $\mathrm{O_2}$ converted stoichiometrically:
   $$n(\mathrm{O_2}) = 0.10\text{ mol }\mathrm{O_3} \times \frac{3\text{ mol }\mathrm{O_2}}{2\text{ mol }\mathrm{O_3}} = 0.15\text{ mol }\mathrm{O_2}$$
3. Stoichiometric volume of $\mathrm{O_2}$ at STP:
   $$V_{\mathrm{O_2,stoich}} = 0.15\text{ mol} \times 22.4\text{ L mol}^{-1} = 3.36\text{ L}$$
4. Accounting for $10\%$ conversion:
   $$V_{\mathrm{O_2,total}} = \frac{3.36\text{ L}}{0.10} = 33.6\text{ L}$$

**Final Answer**
$$\boxed{V_{\mathrm{O_2}} = 33.6\text{ L at STP}}$$

**Chemical Explanation and Interpretation** Silent electric discharge prevents local overheating. Since only $10\%$ converts to ozone, $33.6\text{ L}$ of dry oxygen yields a mixture of $2.24\text{ L}$ of $\mathrm{O_3}$ ($4.8\text{ g}$) and unreacted $\mathrm{O_2}$, termed ozonized oxygen.`
  },
  {
    title: 'Oxidation Number Changes in Nitric Acid Reactions with Zinc',
    question: 'Using the oxidation state method, analyze the redox changes when zinc reacts with (a) hot concentrated HNO3 and (b) cold dilute HNO3.',
    answer: String.raw`**Complete Question** For the reaction of zinc with hot concentrated $\mathrm{HNO_3}$ and cold dilute $\mathrm{HNO_3}$, determine the change in oxidation number of zinc and nitrogen, identify the oxidant and reductant, and write the balanced redox equations.

**Given**
* Reactants: Metallic zinc ($\mathrm{Zn}$) and nitric acid ($\mathrm{HNO_3}$).
* Conditions: Hot concentrated $\mathrm{HNO_3}$ gives $\mathrm{NO_2}$; cold dilute $\mathrm{HNO_3}$ gives $\mathrm{N_2O}$.

**Required** Oxidation states of all elements, electrons transferred, and balanced equations.

**Scientific Principle** Oxidation involves an increase in oxidation number (electron loss); reduction involves a decrease in oxidation number (electron gain). In any balanced redox process, total electrons lost must equal total electrons gained.

**Relevant Formula or Expression**
* $\mathrm{Zn}^0 \rightarrow \mathrm{Zn}^{2+} + 2e^-$ ($\Delta \text{O.N.} = +2$)
* Concentrated: $\mathrm{N}^{+5}\mathrm{O_3^-} + 1e^- \rightarrow \mathrm{N}^{+4}\mathrm{O_2}$ ($\Delta \text{O.N.} = -1$)
* Dilute: $2\mathrm{N}^{+5}\mathrm{O_3^-} + 8e^- \rightarrow \mathrm{N}_2^{+1}\mathrm{O}$ ($\Delta \text{O.N.} = -4\text{ per N atom}$)

**Step-by-step Derivation**
1. **Hot concentrated $\mathrm{HNO_3}$:**
   * Oxidation half-reaction: $\mathrm{Zn} \rightarrow \mathrm{Zn}^{2+} + 2e^-$
   * Reduction half-reaction: $\mathrm{HNO_3} + \mathrm{H^+} + e^- \rightarrow \mathrm{NO_2} + \mathrm{H_2O}$
   * Multiply reduction by 2:
     $$\mathrm{Zn + 4HNO_3 \rightarrow Zn(NO_3)_2 + 2NO_2 + 2H_2O}$$
2. **Cold dilute $\mathrm{HNO_3}$:**
   * Oxidation half-reaction: $\mathrm{Zn} \rightarrow \mathrm{Zn}^{2+} + 2e^-$ (multiply by 4, gives $8e^-$)
   * Reduction half-reaction: $2\mathrm{HNO_3} + 8\mathrm{H^+} + 8e^- \rightarrow \mathrm{N_2O} + 5\mathrm{H_2O}$
   * Adding spectator nitrate ions:
     $$\mathrm{4Zn + 10HNO_3 \rightarrow 4Zn(NO_3)_2 + N_2O + 5H_2O}$$

**Final Answer**
$$\boxed{\text{Hot Conc: } \mathrm{Zn + 4HNO_3 \rightarrow Zn(NO_3)_2 + 2NO_2 + 2H_2O}}$$
$$\boxed{\text{Cold Dil: } \mathrm{4Zn + 10HNO_3 \rightarrow 4Zn(NO_3)_2 + N_2O + 5H_2O}}$$

**Chemical Explanation and Interpretation** In hot conc. $\mathrm{HNO_3}$, nitrogen is reduced from $+5$ to $+4$ (gaining $1e^-$ per $\mathrm{N}$). In cold dilute $\mathrm{HNO_3}$, the reduction is much deeper, taking nitrogen from $+5$ to $+1$ in nitrous oxide ($\mathrm{N_2O}$, laughing gas).`
  },
  {
    title: 'Disproportionation of Chlorine in Hot Concentrated Sodium Hydroxide',
    question: 'Write the complete balanced equation for the disproportionation of chlorine in hot concentrated sodium hydroxide, and calculate the mass of sodium chlorate (NaClO3) produced from 71.0 g of chlorine gas.',
    answer: String.raw`**Complete Question** Balance the disproportionation of chlorine in hot concentrated $\mathrm{NaOH}$, determine the oxidation states, and find the theoretical yield of $\mathrm{NaClO_3}$ obtained from $71.0\text{ g}$ of chlorine gas.

**Given**
* Mass of chlorine gas $\mathrm{Cl_2} = 71.0\text{ g}$.
* Molar masses: $\mathrm{Cl_2} = 70.90\text{ g mol}^{-1}$, $\mathrm{NaClO_3} = 22.99 + 35.45 + 3(16.00) = 106.44\text{ g mol}^{-1}$.
* Reaction: Chlorine gas reacts with hot concentrated sodium hydroxide solution.

**Required** Balanced chemical equation, oxidation state proof of disproportionation, and mass of $\mathrm{NaClO_3}$.

**Scientific Principle** A disproportionation reaction is a redox reaction where atoms of the same element in a single oxidation state are simultaneously oxidized and reduced.

**Relevant Formula or Expression**
$$\mathrm{3Cl_2 + 6NaOH \xrightarrow{\text{hot, conc.}} 5NaCl + NaClO_3 + 3H_2O}$$

**Step-by-step Derivation**
1. Oxidation state of $\mathrm{Cl}$ in elemental $\mathrm{Cl_2} = 0$.
2. In $\mathrm{NaCl}$, oxidation state of $\mathrm{Cl} = -1$ (reduction: $0 \rightarrow -1$).
3. In $\mathrm{NaClO_3}$, oxidation state of $\mathrm{Cl} = +5$ (oxidation: $0 \rightarrow +5$).
4. Moles of $\mathrm{Cl_2}$ supplied:
   $$n(\mathrm{Cl_2}) = \frac{71.0\text{ g}}{70.90\text{ g mol}^{-1}} \approx 1.00\text{ mol}$$
5. From stoichiometry, $3\text{ moles of }\mathrm{Cl_2}$ produce $1\text{ mole of }\mathrm{NaClO_3}$:
   $$n(\mathrm{NaClO_3}) = \frac{1.00\text{ mol}}{3} = 0.333\text{ mol}$$
6. Mass of $\mathrm{NaClO_3}$:
   $$m = 0.333\text{ mol} \times 106.44\text{ g mol}^{-1} = 35.48\text{ g}$$

**Final Answer**
$$\boxed{\mathrm{3Cl_2 + 6NaOH \rightarrow 5NaCl + NaClO_3 + 3H_2O},\quad m(\mathrm{NaClO_3}) = 35.48\text{ g}}$$

**Chemical Explanation and Interpretation** 5 out of every 6 chlorine atoms are reduced to chloride ($\mathrm{Cl^-}$), while 1 out of 6 is oxidized to chlorate ($\mathrm{ClO_3^-}$). Sodium chlorate is a strong oxidizing agent used in weedicides and paper bleaching.`
  },
  {
    title: 'Quantitative Determination of Carbon Monoxide Using Diiodine Pentoxide',
    question: 'A 1000 mL gas sample containing carbon monoxide was passed over diiodine pentoxide (I2O5) heated at 150 °C. The liberated iodine required 20.0 mL of 0.05 M sodium thiosulphate for complete titration. Calculate the percentage by volume of CO in the gas sample at STP.',
    answer: String.raw`**Complete Question** Calculate the volume percentage of carbon monoxide in a $1000\text{ mL}$ gas sample at STP given that the iodine liberated by reaction with $\mathrm{I_2O_5}$ required $20.0\text{ mL}$ of $0.05\text{ M }\mathrm{Na_2S_2O_3}$.

**Given**
* Total gas sample volume = $1000\text{ mL} = 1.00\text{ L}$.
* Volume of thiosulphate = $20.0\text{ mL} = 0.0200\text{ L}$.
* Molarity of $\mathrm{Na_2S_2O_3} = 0.050\text{ M}$.

**Required** Volume and percentage of $\mathrm{CO}$ in the sample.

**Scientific Principle** Carbon monoxide reduces diiodine pentoxide quantitatively to iodine:
$$\mathrm{I_2O_5 + 5CO \rightarrow I_2 + 5CO_2}$$
The liberated iodine is titrated iodometrically against standardized sodium thiosulphate:
$$\mathrm{I_2 + 2Na_2S_2O_3 \rightarrow Na_2S_4O_6 + 2NaI}$$

**Relevant Formula or Expression**
$$\text{Moles of }\mathrm{S_2O_3^{2-}} = M \times V$$
$$n(\mathrm{I_2}) = \frac{1}{2} n(\mathrm{S_2O_3^{2-}}),\quad n(\mathrm{CO}) = 5 \times n(\mathrm{I_2}) = \frac{5}{2} n(\mathrm{S_2O_3^{2-}})$$
$$V(\mathrm{CO}) = n(\mathrm{CO}) \times 22400\text{ mL mol}^{-1}$$

**Step-by-step Derivation**
1. Moles of thiosulphate used:
   $$n(\mathrm{Na_2S_2O_3}) = 0.050\text{ mol L}^{-1} \times 0.0200\text{ L} = 1.0\times 10^{-3}\text{ mol}$$
2. Moles of $\mathrm{I_2}$ liberated:
   $$n(\mathrm{I_2}) = \frac{1.0\times 10^{-3}}{2} = 5.0\times 10^{-4}\text{ mol}$$
3. Moles of $\mathrm{CO}$ reacting:
   $$n(\mathrm{CO}) = 5 \times 5.0\times 10^{-4}\text{ mol} = 2.5\times 10^{-3}\text{ mol}$$
4. Volume of $\mathrm{CO}$ at STP:
   $$V(\mathrm{CO}) = 2.5\times 10^{-3}\text{ mol} \times 22400\text{ mL mol}^{-1} = 56.0\text{ mL}$$
5. Percentage by volume:
   $$\% \mathrm{CO} = \frac{56.0\text{ mL}}{1000\text{ mL}} \times 100\% = 5.6\%$$

**Final Answer**
$$\boxed{\text{Volume of }\mathrm{CO} = 56.0\text{ mL},\quad \%\text{ by volume} = 5.60\%}$$

**Chemical Explanation and Interpretation** The oxidation of $\mathrm{CO}$ by solid $\mathrm{I_2O_5}$ followed by iodometric thiosulphate titration is the standard analytical protocol for measuring trace $\mathrm{CO}$ in atmospheric pollution and mine safety samples.`
  },
  {
    title: 'Charring Dehydration of Cane Sugar by Concentrated Sulphuric Acid',
    question: 'Calculate the theoretical mass of carbon (sugar charcoal) obtained from the complete dehydration of 34.2 g of cane sugar (sucrose, C12H22O11) by concentrated sulphuric acid.',
    answer: String.raw`**Complete Question** Determine the theoretical mass of pure carbon formed when $34.2\text{ g}$ of sucrose ($\mathrm{C_{12}H_{22}O_{11}}$) is completely charred by concentrated sulphuric acid.

**Given**
* Mass of sucrose = $34.2\text{ g}$.
* Molar mass of sucrose $\mathrm{C_{12}H_{22}O_{11}} = 12(12.011) + 22(1.008) + 11(15.999) = 342.3\text{ g mol}^{-1}$.
* Atomic mass of carbon $\mathrm{C} = 12.011\text{ g mol}^{-1}$.

**Required** Theoretical yield of carbon in grams.

**Scientific Principle** Concentrated $\mathrm{H_2SO_4}$ has an immense affinity for water and acts as a powerful dehydrating agent, abstracting hydrogen and oxygen in the exact $2:1$ atomic ratio of water, leaving behind a black spongy column of pure elemental carbon called sugar charcoal.

**Relevant Formula or Expression**
$$\mathrm{C_{12}H_{22}O_{11} \xrightarrow{\text{conc. }H_2SO_4} 12C + 11H_2O\cdot H_2SO_4}$$
$$n(\mathrm{C_{12}H_{22}O_{11}}) = \frac{m}{M},\quad m(\mathrm{C}) = 12 \times n(\mathrm{sucrose}) \times 12.011$$

**Step-by-step Derivation**
1. Moles of sucrose taken:
   $$n = \frac{34.2\text{ g}}{342.3\text{ g mol}^{-1}} \approx 0.100\text{ mol}$$
2. From the stoichiometry of the dehydration equation, $1\text{ mole of sucrose}$ yields $12\text{ moles of carbon atoms}$:
   $$n(\mathrm{C}) = 12 \times 0.100\text{ mol} = 1.20\text{ mol}$$
3. Theoretical mass of carbon produced:
   $$m(\mathrm{C}) = 1.20\text{ mol} \times 12.011\text{ g mol}^{-1} = 14.41\text{ g}$$

**Final Answer**
$$\boxed{\text{Mass of sugar charcoal } (\mathrm{C}) = 14.41\text{ g}}$$

**Chemical Explanation and Interpretation** The vigorous reaction is exothermic. Steam and escaping gases ($\mathrm{SO_2}$ and $\mathrm{CO_2}$ from minor secondary oxidation) cause the black mass to swell into a porous, brittle column resembling a black snake rising out of the beaker.`
  },
  {
    title: 'Hydrogen Sulphide Precipitation Stoichiometry for Copper Ions',
    question: 'Calculate the volume of H2S gas at STP required to completely precipitate all the Cu2+ ions from 250 mL of a 0.20 M copper(II) sulphate solution as black copper(II) sulphide.',
    answer: String.raw`**Complete Question** Calculate the volume of dry $\mathrm{H_2S}$ gas at STP required to precipitate all copper ions as $\mathrm{CuS}$ from $250\text{ mL}$ of $0.20\text{ M }\mathrm{CuSO_4}$.

**Given**
* Volume of solution $V = 250\text{ mL} = 0.250\text{ L}$.
* Concentration of $\mathrm{CuSO_4} = 0.20\text{ M}$.
* Precipitation reaction: $\mathrm{CuSO_4 + H_2S \rightarrow CuS\downarrow + H_2SO_4}$.

**Required** Volume of $\mathrm{H_2S}$ gas in litres at STP.

**Scientific Principle** In qualitative inorganic analysis, $\mathrm{H_2S}$ precipitates Group II cations as insoluble sulphides in acidic medium because the solubility product ($K_{\text{sp}}$ of $\mathrm{CuS} = 6.3\times 10^{-36}$) is exceeded even at low sulphide ion concentrations.

**Relevant Formula or Expression**
$$n(\mathrm{Cu^{2+}}) = M \times V,\quad n(\mathrm{H_2S}) = n(\mathrm{Cu^{2+}})$$
$$V(\mathrm{H_2S})_{\text{STP}} = n(\mathrm{H_2S}) \times 22.4\text{ L mol}^{-1}$$

**Step-by-step Derivation**
1. Moles of $\mathrm{Cu^{2+}}$ present in the solution:
   $$n(\mathrm{Cu^{2+}}) = 0.20\text{ mol L}^{-1} \times 0.250\text{ L} = 0.050\text{ mol}$$
2. Stoichiometry: $1\text{ mole of }\mathrm{Cu^{2+}}$ requires $1\text{ mole of }\mathrm{H_2S}$ gas:
   $$n(\mathrm{H_2S}) = 0.050\text{ mol}$$
3. Volume of $\mathrm{H_2S}$ at STP:
   $$V(\mathrm{H_2S}) = 0.050\text{ mol} \times 22.4\text{ L mol}^{-1} = 1.12\text{ L}$$

**Final Answer**
$$\boxed{V(\mathrm{H_2S}) = 1.12\text{ L at STP}}$$

**Chemical Explanation and Interpretation** The formation of insoluble black $\mathrm{CuS}$ consumes exactly one mole of $\mathrm{H_2S}$ per mole of copper. The precipitate is insoluble in dilute $\mathrm{HCl}$ and yellow ammonium sulphide, confirming the Group IIA cation classification.`
  }
] as const;


export interface ChemistryUnit9Mcq { question: string; choices: string[]; correct: number; explanation: string; sourceItem: string }
export const CHEMISTRY_UNIT9_MCQS: ChemistryUnit9Mcq[] = [
  // 9.1 Hydrogen MCQs (p. 359)
  { sourceItem: '9.1-A1', question: 'Which of the following is a radioactive form of hydrogen?', choices: ['${}^{3}_{1}\\mathrm{H}$', '${}^{4}_{1}\\mathrm{H}$', '${}^{2}_{1}\\mathrm{H}$', '${}^{1}_{1}\\mathrm{H}$'], correct: 0, explanation: 'Tritium (${}^{3}_{1}\\mathrm{H}$) is an unstable radioactive isotope of hydrogen with a half-life of 12.33 years, emitting low-energy beta particles.' },
  { sourceItem: '9.1-A2', question: 'Which of the following particles is emitted by tritium?', choices: ['X-ray', 'β-particle', 'α-particle', 'Neutron'], correct: 1, explanation: 'Tritium decays into helium-3 by emitting a low-energy beta particle ($\\beta^-$): ${}^{3}_{1}\\mathrm{H} \\rightarrow {}^{3}_{2}\\mathrm{He} + \\mathrm{e^-} + \\bar{\\nu}_\\mathrm{e}$.' },
  { sourceItem: '9.1-A3', question: 'How many neutrons are there in protium?', choices: ['0', '1', '2', '3'], correct: 0, explanation: 'Protium (${}^{1}_{1}\\mathrm{H}$) consists of 1 proton and 1 electron, containing zero neutrons.' },
  { sourceItem: '9.1-A4', question: 'Which one is the molecular formula of heavy water?', choices: ['$\\mathrm{H_2O}$', '$\\mathrm{D_2O}$', '$\\mathrm{T_3O}$', '$\\mathrm{H_2O_2}$'], correct: 1, explanation: 'Heavy water is deuterium oxide ($\\mathrm{D_2O}$), where hydrogen is replaced by its heavier isotope deuterium (${}^{2}_{1}\\mathrm{H}$).' },
  { sourceItem: '9.1-A5', question: 'Which of the following is the use of heavy water?', choices: ['Filling balloons', 'Oxidizing agent', 'Calculating heat content of reaction', 'Moderator in nuclear reactors and studying reaction mechanisms'], correct: 3, explanation: 'Heavy water is used as a neutron moderator and coolant in nuclear reactors to slow down fast neutrons, and as an isotopic tracer in reaction mechanisms.' },
  { sourceItem: '9.1-A6', question: 'Which of the following is true for hydrogen fuel?', choices: ['Alternative of petroleum', 'Highly efficient fuel', 'Pollution free fuel', 'All of them'], correct: 3, explanation: 'Hydrogen fuel has high enthalpy of combustion, yields zero carbon emissions (producing only water), and offers an efficient alternative to fossil fuels.' },
  { sourceItem: '9.1-A7', question: 'When nascent hydrogen comes in contact with acidified KMnO4 solution, which of the following properties does KMnO4 exhibit?', choices: ['Oxidizing', 'Reducing', 'Acidic', 'Basic'], correct: 0, explanation: 'Acidified KMnO4 acts as an oxidizing agent, decolourising from intense pink to colorless Mn2+ as it oxidizes nascent hydrogen.' },
  { sourceItem: '9.1-A8', question: 'An atom X contains one proton and three neutrons. What is the electronic configuration of this element?', choices: ['1s²', '1s¹', '1s² 2s¹', '1s² 2s²'], correct: 1, explanation: 'The number of electrons in a neutral atom equals the number of protons (Z = 1). An atom with 1 proton has 1 electron, giving configuration 1s¹.' },
  { sourceItem: '9.1-A9', question: 'Which of the following is true for nascent hydrogen?', choices: ['It is less reactive than molecular hydrogen', 'It is more reactive than atomic hydrogen', 'It cannot be isolated', 'It can be isolated'], correct: 2, explanation: 'Nascent hydrogen is newly born in the reaction mixture (in situ) and has a transient existence, so it cannot be isolated.' },
  { sourceItem: '9.1-A10', question: 'Which of the following statements is true for isotopes?', choices: ['They are the different elements with the same mass number', 'They are the atoms of different elements', 'They are the elements with different chemical properties', 'They are the atoms of the same element with different neutron numbers'], correct: 3, explanation: 'Isotopes have identical atomic numbers (same protons and chemical identity) but differ in neutron counts and mass numbers.' },

  // 9.2 Oxygen and Oxides MCQs (p. 370-371)
  { sourceItem: '9.2-A1', question: 'What is the correct electronic configuration of an element that belongs to group 16 and 2nd period?', choices: ['1s² 2s² 2p¹', '1s² 2s² 2p²', '1s² 2s² 2p⁴', '1s² 2s² 2p⁶'], correct: 2, explanation: 'Group 16 elements possess valence configuration ns² np⁴. For the 2nd period (Oxygen, Z = 8), it is 1s² 2s² 2p⁴.' },
  { sourceItem: '9.2-A2', question: 'Which block of the periodic table does oxygen belong to?', choices: ['s-block', 'p-block', 'f-block', 'd-block'], correct: 1, explanation: 'The last electron enters the 2p subshell, placing oxygen in the p-block.' },
  { sourceItem: '9.2-A3', question: 'Which of the following is not considered as an oxide?', choices: ['Fe3O4', 'H2O', 'OF2', 'ClO2'], correct: 2, explanation: 'In OF2, fluorine is more electronegative than oxygen. Oxygen carries an oxidation state of +2, so OF2 is chemically named oxygen difluoride, not an oxide.' },
  { sourceItem: '9.2-A4', question: 'Pick up the amphoteric oxide.', choices: ['K2O', 'Fe3O4', 'BeO', 'CO2'], correct: 2, explanation: 'Beryllium oxide (BeO) is amphoteric, reacting with both acids and alkalis: BeO + 2HCl -> BeCl2 + H2O and BeO + 2NaOH -> Na2BeO2 + H2O.' },
  { sourceItem: '9.2-A5', question: 'Which of the following is an acidic oxide?', choices: ['CaO', 'SO3', 'K2O', 'NO'], correct: 1, explanation: 'SO3 is a non-metallic acidic oxide that dissolves in water to form sulphuric acid: SO3 + H2O -> H2SO4.' },
  { sourceItem: '9.2-A6', question: 'How much oxygen is present in the atmosphere by volume?', choices: ['31%', '21%', '19%', '17%'], correct: 1, explanation: 'Atmospheric air consists of approximately 20.95% (≈ 21%) dioxygen by volume.' },
  { sourceItem: '9.2-A7', question: 'What happens when alkaline earth metals react with oxygen?', choices: ['An acidic oxide is formed', 'A neutral oxide is formed', 'A basic oxide is formed', 'An amphoteric oxide is formed'], correct: 2, explanation: 'Alkaline earth metals (Group 2, e.g. Ca, Mg, Ba) form electropositive basic oxides (MO) that react with acids to form salts.' },
  { sourceItem: '9.2-A8', question: 'In peroxide the oxidation state of oxygen atoms is -1. Which of the following belongs to peroxide?', choices: ['BaO2', 'K2O', 'NO', 'ZnO'], correct: 0, explanation: 'Barium peroxide (BaO2) contains the peroxide ion (O2²⁻) with oxygen in the -1 oxidation state.' },
  { sourceItem: '9.2-A9', question: 'Choose the correct mixed oxide.', choices: ['P4O6', 'Na2O2', 'P2O5', 'Pb3O4'], correct: 3, explanation: 'Pb3O4 (red lead) is a stoichiometric mixed oxide composed of 2PbO · PbO2.' },
  { sourceItem: '9.2-A10', question: 'What are the two common allotropic forms of oxygen found in the atmosphere?', choices: ['Dioxygen & ozone', 'Oxygen & nitric oxide', 'Water vapor & oxygen', 'Oxygen & carbon monoxide'], correct: 0, explanation: 'Dioxygen (O2) and ozone (O3) are the two natural atmospheric allotropes of oxygen.' },
  { sourceItem: '9.2-A11', question: 'Which of the following is a neutral oxide?', choices: ['BaO', 'SO3', 'Li2O', 'NO'], correct: 3, explanation: 'Nitric oxide (NO) is neutral: it shows neither acidic nor basic properties and does not react with acids or bases.' },
  { sourceItem: '9.2-A12', question: 'Which of the following group 2 elements does not form a strictly basic oxide?', choices: ['Ca', 'Be', 'Mg', 'Ba'], correct: 1, explanation: 'Due to small size and high polarization power, Be forms BeO which is amphoteric, whereas Ca, Mg, and Ba form basic oxides.' },
  { sourceItem: '9.2-A13', question: 'Pick out the strongest acidic oxide.', choices: ['P2O5', 'Cl2O7', 'ZnO', 'SiO2'], correct: 1, explanation: 'Dichlorine heptoxide (Cl2O7) is the anhydride of perchloric acid (HClO4, one of the strongest acids known) and has the highest central atom electronegativity and oxidation state (+7).' },
  { sourceItem: '9.2-A14', question: 'Which of the following is true about hydrogen peroxide?', choices: ['Hydrogen peroxide is more stable than water', 'Hydrogen peroxide cannot bleach soft materials like silk, wool, pulp etc.', 'Hydrogen peroxide is stored in a transparent bottle', 'The term "volume" is used to specify the concentration of hydrogen peroxide'], correct: 3, explanation: 'Concentration of H2O2 is expressed in volume strength (e.g. "20 volume H2O2" releases 20 volumes of O2 per volume of solution at STP).' },
  { sourceItem: '9.2-A15', question: 'Which of the following acts as an antidote for carbon monoxide poisoning?', choices: ['Pure medical oxygen', 'Pure nitrogen', 'Oxygen mixed with propane', 'Nitrogen mixed with oxygen'], correct: 0, explanation: 'Breathing 100% pure medical oxygen or hyperbaric oxygen forces dissociation of carboxyhemoglobin by Le Chatelier shift.' },

  // 9.3 Ozone MCQs (p. 378-379)
  { sourceItem: '9.3-A1', question: 'In which atmospheric layer is ozone mostly concentrated?', choices: ['Thermosphere', 'Stratosphere', 'Troposphere', 'Mesosphere'], correct: 1, explanation: 'The ozone layer is located in the lower stratosphere between 15 and 30 km altitude.' },
  { sourceItem: '9.3-A2', question: 'Which of the following gases is detected by the starch-iodide paper test?', choices: ['N2', 'O2', 'O3', 'CO'], correct: 2, explanation: 'Ozone oxidizes KI to elemental iodine (I2), which produces an intense blue color with starch.' },
  { sourceItem: '9.3-A3', question: 'What happens when ozone-depleting substances are released into the atmosphere?', choices: ['They primarily lead to global cooling', 'They primarily lead to smog formation', 'They primarily lead to stratospheric ozone layer depletion', 'They primarily increase rainfall'], correct: 2, explanation: 'ODS release chlorine and bromine radicals that catalytically destroy the stratospheric ozone layer.' },
  { sourceItem: '9.3-A4', question: 'Ozone depletion from the stratosphere increases the incidence of which of the following diseases?', choices: ['Brain stroke', 'Tuberculosis', 'Heart attack', 'Skin cancer and cataracts'], correct: 3, explanation: 'Increased solar UV-B radiation damages DNA in skin cells and eye lens proteins, causing skin carcinomas and cataracts.' },
  { sourceItem: '9.3-A5', question: 'Which of the following synthetic chemical classes is primarily responsible for ozone layer depletion?', choices: ['Methanol', 'Biopolymer', 'Chlorofluorocarbons (CFCs)', 'Ethanol'], correct: 2, explanation: 'CFCs (Freons) release active chlorine radicals upon UV photolysis in the stratosphere.' },
  { sourceItem: '9.3-A6', question: 'Ozone is a triatomic form of oxygen. Which term describes its relation to dioxygen?', choices: ['Allotrope', 'Isotope', 'Isostructural', 'Isomer'], correct: 0, explanation: 'O2 and O3 are allotropic forms of the same chemical element oxygen.' },
  { sourceItem: '9.3-A7', question: 'Which of the following is involved in the artificial laboratory preparation of ozone?', choices: ['UV light on atomic O', 'Silent electric discharge through dry O2', 'High pressure on O2', 'Catalytic oxidation of O2'], correct: 1, explanation: 'Siemen’s ozonizer uses silent electric discharge to provide endothermic activation energy without thermal decomposition.' },
  { sourceItem: '9.3-A8', question: 'Which of the following statements about ozone is true?', choices: ['Ozone causes maximum rainfall', 'Ozone causes global cooling', 'Ozone blocks all visible sunlight', 'Ozone absorbs harmful ultraviolet radiation from the sun'], correct: 3, explanation: 'Stratospheric ozone strongly absorbs UV-B and UV-C wavelengths, preventing them from reaching the Earth.' },
  { sourceItem: '9.3-A9', question: 'Between what altitudes is the ozone layer found in its highest concentration?', choices: ['15–30 km', '40–50 km', '50–60 km', '60–80 km'], correct: 0, explanation: 'The peak concentration of ozone exists between 15 km and 30 km in the stratosphere.' },
  { sourceItem: '9.3-A10', question: 'In which region are ozone holes predominantly observed?', choices: ['Tropic of Capricorn', 'Equator', 'Polar regions (especially Antarctica)', 'Tropic of Cancer'], correct: 2, explanation: 'Polar stratospheric clouds (PSCs) and winter polar vortex conditions over Antarctica promote rapid catalytic ozone destruction.' },
  { sourceItem: '9.3-A11', question: 'When was the Antarctic ozone hole first reported in scientific literature?', choices: ['1945', '1959', '1970', '1985'], correct: 3, explanation: 'The discovery was published in 1985 by Farman, Gardiner, and Shanklin of the British Antarctic Survey.' },
  { sourceItem: '9.3-A12', question: 'Which of the following represents Freon-12?', choices: ['Dichlorodifluoromethane ($\\mathrm{CF_2Cl_2}$)', 'Tetrachloroethane', 'DDT', 'Acetylene tetrachloride'], correct: 0, explanation: 'Freon-12 is dichlorodifluoromethane ($\\mathrm{CF_2Cl_2}$).' },
  { sourceItem: '9.3-A13', question: 'Which element is NOT present in the molecule of a chlorofluorocarbon (CFC)?', choices: ['Carbon', 'Nitrogen', 'Chlorine', 'Fluorine'], correct: 1, explanation: 'CFCs contain exclusively carbon, chlorine, and fluorine atoms; nitrogen is absent.' },
  { sourceItem: '9.3-A14', question: 'What type of chemical substances are regulated by the international Montreal Protocol?', choices: ['Chloropicrin', 'Trichloromethane', 'Petroleum products', 'Ozone-depleting substances (CFCs and halons)'], correct: 3, explanation: 'The Montreal Protocol (1987) mandates the global phaseout of ozone-depleting substances.' },

  // 9.4 Nitrogen and Compounds MCQs (p. 396-397)
  { sourceItem: '9.4-A1', question: 'Why is molecular nitrogen (N2) relatively non-reactive at room temperature?', choices: ['It is the first element of group 15', 'Its bond dissociation energy is exceptionally high (946 kJ/mol)', 'Its atomic radius is small', 'It is highly electronegative'], correct: 1, explanation: 'The N≡N triple bond requires 946 kJ/mol to dissociate, rendering molecular nitrogen inert at ordinary temperatures.' },
  { sourceItem: '9.4-A2', question: 'Which of the following chemicals is used as an industrial refrigerant?', choices: ['NH4OH', 'NH4Cl', 'NH4NO3', 'NH3'], correct: 3, explanation: 'Liquid anhydrous ammonia (NH3) has a high latent heat of vaporization (1371 kJ/kg), making it an efficient refrigerant.' },
  { sourceItem: '9.4-A3', question: 'Why does ammonia possess higher melting and boiling points compared to phosphine (PH3)?', choices: ['Coordinate bonding', 'Intermolecular hydrogen bonding', 'Strong ionic bonding', 'Metallic bonding'], correct: 1, explanation: 'High nitrogen electronegativity enables intermolecular hydrogen bonding (N-H···N) in ammonia, absent in phosphine.' },
  { sourceItem: '9.4-A4', question: 'Which gas combines with aqueous Fe2+ ion to form the characteristic brown complex?', choices: ['N2O3', 'NO', 'N2O', 'N2O5'], correct: 1, explanation: 'Nitric oxide (NO) coordinates with hydrated ferrous ion to form the brown ring complex [Fe(H2O)5(NO)]²⁺.' },
  { sourceItem: '9.4-A5', question: 'Pick out the metal that liberates hydrogen gas from very dilute nitric acid.', choices: ['Zn', 'Cu', 'Mg', 'Pt'], correct: 2, explanation: 'Magnesium (Mg) and manganese (Mn) reduce very dilute (1-2%) HNO3 to liberate H2 gas: Mg + 2HNO3 -> Mg(NO3)2 + H2.' },
  { sourceItem: '9.4-A6', question: 'What nitrogenous product is formed when zinc is treated with cold, very dilute nitric acid?', choices: ['NH4NO3', 'NO', 'N2O5', 'N2O'], correct: 0, explanation: 'Cold, very dilute HNO3 reduces nitrogen all the way from +5 to -3, yielding ammonium nitrate: 4Zn + 10HNO3 -> 4Zn(NO3)2 + NH4NO3 + 3H2O.' },
  { sourceItem: '9.4-A7', question: 'Passivity of iron in concentrated nitric acid is due to the formation of a surface layer of:', choices: ['Fe(OH)2', 'Fe3O4', 'FeO', 'Fe(NO3)3'], correct: 1, explanation: 'Concentrated HNO3 oxidizes iron to form an impervious protective film of magnetic iron oxide (Fe3O4).' },
  { sourceItem: '9.4-A8', question: 'What is the major phosphorus-containing product when white phosphorus (P4) reacts with conc. HNO3?', choices: ['H3PO4', 'H3PO2', 'P2O5', 'PH3'], correct: 0, explanation: 'Phosphorus is oxidized to orthophosphoric acid: P4 + 20HNO3 -> 4H3PO4 + 20NO2 + 4H2O.' },
  { sourceItem: '9.4-A9', question: 'Which behavior best describes ammonia according to electronic theory?', choices: ['Lewis acid', 'Arrhenius acid', 'Lewis base', 'Arrhenius base only'], correct: 2, explanation: 'The central nitrogen atom has a lone electron pair available for coordinate donation, making NH3 a Lewis base.' },
  { sourceItem: '9.4-A10', question: 'What is the molecular formula of hyponitrous acid?', choices: ['HNO3', 'HNO4', 'HNO2', 'H2N2O2'], correct: 3, explanation: 'Hyponitrous acid has formula H2N2O2 (with N in +1 oxidation state).' },
  { sourceItem: '9.4-A11', question: 'What is the role of aqueous ammonia in the reaction: FeCl3 + 3NH4OH -> Fe(OH)3↓ + 3NH4Cl?', choices: ['Precipitant', 'Oxidizing agent', 'Reducing agent', 'Dehydrating agent'], correct: 0, explanation: 'Ammonium hydroxide supplies OH⁻ ions to precipitate ferric ions as insoluble reddish-brown Fe(OH)3.' },
  { sourceItem: '9.4-A12', question: 'Which of the following salts is used freshly prepared in the nitrate ring test?', choices: ['FeCl3', 'FeSO4', 'CuSO4', 'CuCl2'], correct: 1, explanation: 'Freshly prepared ferrous sulphate (FeSO4) is used to avoid oxidation to ferric ion by atmospheric air.' },
  { sourceItem: '9.4-A13', question: 'Identify acid condition X in: Zn + X -> Zn(NO3)2 + NO + H2O:', choices: ['Very dil. HNO3', 'Dil. HNO3', 'Moderately conc. HNO3', 'Hot and conc. HNO3'], correct: 2, explanation: 'Moderately concentrated nitric acid oxidizes zinc to produce nitric oxide (NO): 3Zn + 8HNO3 -> 3Zn(NO3)2 + 2NO + 4H2O.' },
  { sourceItem: '9.4-A14', question: 'What is the reduced nitrogen product of conc. HNO3 when heated with potassium iodide?', choices: ['N2O', 'NO', 'NO2', 'NH4NO3'], correct: 2, explanation: 'Concentrated HNO3 is reduced to brown nitrogen dioxide (NO2) gas while iodide is oxidized to iodine.' },
  { sourceItem: '9.4-A15', question: 'Which of the following volume ratios represents aqua-regia?', choices: ['3 vol. HNO3 + 1 vol. HCl', '2 vol. HNO3 + 1 vol. HCl', '1 vol. HNO3 + 3 vol. HCl', '1 vol. HNO3 + 1 vol. HCl'], correct: 2, explanation: 'Aqua regia is 1 volume of concentrated HNO3 to 3 volumes of concentrated HCl.' },
  { sourceItem: '9.4-A16', question: 'Pick out the formula of the brown ring complex formed in the nitrate test:', choices: ['FeSO4 · NO', 'FeSO4 · N2O', 'Fe2(SO4)3 · NO', 'FeSO4 · NO2'], correct: 0, explanation: 'The brown ring is nitroso ferrous sulphate, written as FeSO4 · NO or [Fe(H2O)5(NO)]SO4.' },
  { sourceItem: '9.4-A17', question: 'Which of the following compounds has the highest aqueous acidity?', choices: ['NaOH', 'Alk. KMnO4', 'NH3', 'Ca(OH)2'], correct: 2, explanation: 'Ammonia is a weak base (Kb ≈ 1.8x10⁻⁵) whereas NaOH and Ca(OH)2 are strong bases, meaning NH3 has the lowest pH / least basicity.' },

  // 9.5 Halogens and Haloacids MCQs (p. 415-416)
  { sourceItem: '9.5-A1', question: 'Which of the following halogens has the highest electron affinity (most negative electron gain enthalpy)?', choices: ['Iodine', 'Bromine', 'Chlorine', 'Fluorine'], correct: 2, explanation: 'Chlorine has the highest electron affinity (-349 kJ/mol) because fluorine’s compact 2p subshell creates strong interelectronic repulsions.' },
  { sourceItem: '9.5-A2', question: 'Which of the following is tincture of iodine?', choices: ['I2 and pure water', 'I2, KI and rectified spirit', 'KI and water only', 'I2 in liquid paraffin'], correct: 1, explanation: 'Tincture of iodine is a 2-3% solution of elemental iodine and potassium iodide in rectified alcohol and water.' },
  { sourceItem: '9.5-A3', question: 'Select the correct order of electronegativity of halogens:', choices: ['Cl > F > Br > I', 'Br > I > Cl > F', 'F > Cl > Br > I', 'I > Br > Cl > F'], correct: 2, explanation: 'Electronegativity decreases down group 17: F (4.0) > Cl (3.0) > Br (2.8) > I (2.5).' },
  { sourceItem: '9.5-A4', question: 'Which chemical property is responsible for the permanent bleaching action of moist chlorine?', choices: ['Dehydrating property', 'Oxidizing property via nascent oxygen', 'Reducing property', 'Antiseptic property'], correct: 1, explanation: 'Chlorine reacts with moisture to generate nascent oxygen (Cl2 + H2O -> 2HCl + [O]), bleaching coloring matter by permanent oxidation.' },
  { sourceItem: '9.5-A5', question: 'Pick out the correct order of acidic strength for hydrohalic acids in aqueous solution:', choices: ['HI > HBr > HCl > HF', 'HCl > HBr > HI > HF', 'HF > HCl > HBr > HI', 'HBr > HCl > HI > HF'], correct: 0, explanation: 'Bond dissociation enthalpy decreases down the group (H-F > H-Cl > H-Br > H-I), enabling HI to donate its proton most readily.' },
  { sourceItem: '9.5-A6', question: 'Choose the strongest chemical oxidant among the following:', choices: ['O2', 'O3', 'Cl2', 'F2'], correct: 3, explanation: 'Fluorine (F2) is the strongest elemental oxidizing agent with a standard reduction potential of +2.87 V.' },
  { sourceItem: '9.5-A7', question: 'Which of the following halogens exhibits only a -1 oxidation state in its compounds?', choices: ['Fluorine', 'Iodine', 'Chlorine', 'Bromine'], correct: 0, explanation: 'Fluorine is the most electronegative element and lacks d-orbitals in its second shell, so it cannot show positive oxidation states.' },
  { sourceItem: '9.5-A8', question: 'Which of the following can displace bromine from an aqueous solution of potassium bromide (KBr)?', choices: ['I2', 'Cl2', 'Solid carbon', 'HI'], correct: 1, explanation: 'Chlorine is a stronger oxidizing agent than bromine and displaces it: 2KBr + Cl2 -> 2KCl + Br2.' },
  { sourceItem: '9.5-A9', question: 'The valence shell electronic configuration of an element X is ns² np⁵. To which group does X belong?', choices: ['Group 1', 'Group 5', 'Group 15', 'Group 17'], correct: 3, explanation: 'Elements with 7 valence electrons (ns² np⁵) belong to Group 17 (the halogens).' },
  { sourceItem: '9.5-A10', question: 'What products are obtained when chlorine gas reacts with hot, concentrated sodium hydroxide?', choices: ['NaCl only', 'NaCl & NaClO3', 'NaCl & NaOCl', 'NaClO3 only'], correct: 1, explanation: 'Hot concentrated NaOH causes disproportionation of chlorine: 3Cl2 + 6NaOH -> 5NaCl + NaClO3 + 3H2O.' },
  { sourceItem: '9.5-A11', question: 'Name the halogen present in common rock salt:', choices: ['Chlorine', 'Astatine', 'Fluorine', 'Bromine'], correct: 0, explanation: 'Rock salt is mineral halite, composed of sodium chloride (NaCl).' },
  { sourceItem: '9.5-A12', question: 'What is the chemical formula of horn silver?', choices: ['NaCl', 'NaIO3', 'AgCl', 'CaF2'], correct: 2, explanation: 'Horn silver (cerargyrite) is silver chloride, AgCl.' },
  { sourceItem: '9.5-A13', question: 'Which gas is produced when rock salt is heated with manganese dioxide and conc. H2SO4?', choices: ['O2', 'Br2', 'I2', 'Cl2'], correct: 3, explanation: 'MnO2 oxidizes chloride ions to chlorine gas: 2NaCl + MnO2 + 2H2SO4 -> Na2SO4 + MnSO4 + 2H2O + Cl2.' },
  { sourceItem: '9.5-A14', question: 'Which of the following is the correct order of oxidizing power of halogens?', choices: ['Cl2 > F2 > I2 > Br2', 'F2 > Cl2 > Br2 > I2', 'Cl2 > Br2 > I2 > F2', 'I2 > Br2 > Cl2 > F2'], correct: 1, explanation: 'Oxidizing ability follows reduction potentials: F2 (+2.87 V) > Cl2 (+1.36 V) > Br2 (+1.09 V) > I2 (+0.54 V).' },
  { sourceItem: '9.5-A15', question: 'Which halogen is a component of Teflon polymer used in non-stick cookware?', choices: ['Chlorine', 'Bromine', 'Fluorine', 'Iodine'], correct: 2, explanation: 'Teflon is polytetrafluoroethylene (-CF2-CF2-)n, containing fluorine.' },
  { sourceItem: '9.5-A16', question: 'Pick out the most common commercial bleaching agent:', choices: ['Cl2', 'I2', 'Br2', 'F2'], correct: 0, explanation: 'Chlorine gas and its hypochlorite derivatives are widely used for bleaching wood pulp and textiles.' },
  { sourceItem: '9.5-A17', question: 'Which halogen is commonly added to municipal drinking water and swimming pools as a disinfectant?', choices: ['Br2', 'I2', 'Cl2', 'F2'], correct: 2, explanation: 'Chlorine is used for water disinfection because it kills waterborne pathogens by oxidation.' },
  { sourceItem: '9.5-A18', question: 'Identify A⁺ and B⁻ in: HCl + H2O -> A⁺ + B⁻:', choices: ['A⁺(H⁺) & B⁻(Cl⁻)', 'A⁺(H3O⁺) & B⁻(Cl⁻)', 'A⁺(OH⁻) & B⁻(Cl⁻)', 'A⁺(H⁻) & B⁻(Cl⁺)'], correct: 1, explanation: 'Hydrogen chloride ionizes in water to yield hydronium ion (H3O⁺) and chloride ion (Cl⁻).' },
  { sourceItem: '9.5-A19', question: 'What is A in the reaction: Cl⁻ + AgNO3 -> A + NO3⁻?', choices: ['Ag2Cl', 'AgCl2', 'AgCl', 'Ag2Cl2'], correct: 2, explanation: 'Chloride ion reacts with silver nitrate to precipitate curdy white silver chloride, AgCl.' },
  { sourceItem: '9.5-A20', question: 'Which reagent is standardly used to detect and distinguish halide ions in aqueous solution?', choices: ['AgCl', 'BaCl2', 'DMG', 'AgNO3'], correct: 3, explanation: 'Aqueous silver nitrate (AgNO3) in dilute nitric acid differentiates Cl⁻ (white), Br⁻ (pale yellow), and I⁻ (yellow).' },

  // 9.6 Carbon and Compounds MCQs (p. 433-434)
  { sourceItem: '9.6-A1', question: 'Which of the following allotropes of carbon is a good electrical conductor?', choices: ['Coal', 'Diamond', 'Graphite', 'Gas carbon'], correct: 2, explanation: 'Graphite has sp² hybridized carbon atoms with delocalized pi electrons free to conduct electricity across sheets.' },
  { sourceItem: '9.6-A2', question: 'What is the hybridization of carbon in graphite?', choices: ['sp', 'sp²', 'sp³', 'sp³d²'], correct: 1, explanation: 'Each carbon in graphite forms three planar sigma bonds at 120° angles, corresponding to sp² hybridization.' },
  { sourceItem: '9.6-A3', question: 'What is the nature of chemical bonding in diamond?', choices: ['Covalent network', 'Metallic', 'Ionic', 'Coordinate covalent'], correct: 0, explanation: 'Diamond consists of a giant three-dimensional covalent lattice of tetrahedrally linked carbon atoms.' },
  { sourceItem: '9.6-A4', question: 'Which gaseous mixture constitutes water gas?', choices: ['CO + 3N2', 'CO + H2O', 'CO + H2', 'CO + CH4'], correct: 2, explanation: 'Water gas is an equimolar fuel gas mixture of carbon monoxide and dihydrogen: CO + H2.' },
  { sourceItem: '9.6-A5', question: 'What is the product when nickel metal is heated with carbon monoxide at 80 °C?', choices: ['Nickel tetracarbonyl [Ni(CO)4]', 'Nickel pentacarbonyl', 'Nickel dicarbonyl', 'Nickel octacarbonyl'], correct: 0, explanation: 'In Mond’s process, nickel reacts with CO at 80 °C to form volatile nickel tetracarbonyl, Ni(CO)4.' },
  { sourceItem: '9.6-A6', question: 'Which toxic gas is produced when carbon monoxide reacts with chlorine in sunlight?', choices: ['O2', 'Phosgene (COCl2)', 'Br2', 'CH3Cl'], correct: 1, explanation: 'CO and Cl2 combine under sunlight to form phosgene (carbonyl chloride, COCl2), a poisonous gas.' },
  { sourceItem: '9.6-A7', question: 'Which of the following is NOT a crystalline allotrope of carbon?', choices: ['Fullerene', 'Diamond', 'Graphite', 'Charcoal'], correct: 3, explanation: 'Charcoal is an amorphous form of carbon lacking long-range crystalline order.' },
  { sourceItem: '9.6-A8', question: 'Which structural property explains graphite’s electrical conductivity?', choices: ['Delocalized pi-electrons', 'Hydrogen bonding', 'Soft layered texture', 'sp³ hybridization'], correct: 0, explanation: 'Delocalized pi-electron clouds between the sp² graphene sheets carry electric current.' },
  { sourceItem: '9.6-A9', question: 'Which element forms the core marking material of lead pencils?', choices: ['Lead (Pb)', 'Silicon', 'Carbon (Graphite)', 'Phosphorus'], correct: 2, explanation: 'Pencil lead contains no metallic lead; it is made of powdered graphite mixed with clay binder.' },
  { sourceItem: '9.6-A10', question: 'What is the number of pentagonal and hexagonal rings present in a Buckminsterfullerene (C60) molecule?', choices: ['6 & 10', '12 & 20', '30 & 30', '60 & 0'], correct: 1, explanation: 'C60 is a truncated icosahedron consisting of exactly 12 pentagonal rings and 20 hexagonal rings.' },
  { sourceItem: '9.6-A11', question: 'Pick the substance that is a chemical compound rather than an allotrope of carbon:', choices: ['Charcoal', 'Diamond', 'Carbon monoxide', 'Graphite'], correct: 2, explanation: 'Carbon monoxide (CO) is a binary chemical compound of carbon and oxygen, not an allotrope.' },
  { sourceItem: '9.6-A12', question: 'Which carbon cage molecule possesses a truncated icosahedron geometry?', choices: ['C6', 'C10', 'C20', 'C60'], correct: 3, explanation: 'Buckminsterfullerene (C60) has the geometric form of a truncated icosahedron with 60 vertices and 32 faces.' },
  { sourceItem: '9.6-A13', question: 'What is the stoichiometric ratio of CO and H2 in synthetic water gas?', choices: ['1:1', '1:2', '2:1', '2:3'], correct: 0, explanation: 'The steam-carbon reaction (C + H2O -> CO + H2) produces CO and H2 in a 1:1 molar ratio.' },
  { sourceItem: '9.6-A14', question: 'Which toxic coordination species is formed when carbon monoxide binds with blood hemoglobin?', choices: ['Deoxyhemoglobin', 'Carboxyhemoglobin', 'Carbaminohemoglobin', 'Oxyhemoglobin'], correct: 1, explanation: 'CO binds with high affinity to the iron(II) center of hemoglobin, forming carboxyhemoglobin.' },
  { sourceItem: '9.6-A15', question: 'Identify product A in: CO + 2H2 --(ZnO+CrO3, 300°C, 200 atm)--> A:', choices: ['C2H5OH', 'CH3OH', 'C2H6', 'CH4'], correct: 1, explanation: 'Catalytic hydrogenation of carbon monoxide synthesizes methanol (CH3OH).' },
  { sourceItem: '9.6-A16', question: 'What is the mode of hybridization of the carbon atom in carbon monoxide (:C≡O:)?', choices: ['sp', 'sp²', 'sp³', 'sp³d'], correct: 0, explanation: 'The carbon atom in CO has a triple bond and one lone pair, which corresponds to linear sp hybridization.' },
  { sourceItem: '9.6-A17', question: 'Wood charcoal is an amorphous allotrope of which element?', choices: ['Nitrogen', 'Oxygen', 'Phosphorus', 'Carbon'], correct: 3, explanation: 'Wood charcoal is formed by destructive distillation of wood and is an allotrope of carbon.' },

  // 9.7 Phosphorus and Compounds MCQs (p. 440-441)
  { sourceItem: '9.7-A1', question: 'What is the atomicity of molecular phosphorus in its common elemental vapor and white allotrope?', choices: ['1', '2', '3', '4'], correct: 3, explanation: 'White phosphorus consists of discrete tetrahedral P4 molecules, having an atomicity of 4.' },
  { sourceItem: '9.7-A2', question: 'What is the product when phosphorus reacts with limited chlorine gas?', choices: ['PCl3', 'PCl6', 'P2Cl5', 'POCl3'], correct: 0, explanation: 'P4 + 6Cl2(limited) -> 4PCl3 (phosphorus trichloride).' },
  { sourceItem: '9.7-A3', question: 'Which allotrope of phosphorus is highly poisonous and used in rodenticides?', choices: ['White (yellow) phosphorus', 'Red phosphorus', 'Violet phosphorus', 'Scarlet phosphorus'], correct: 0, explanation: 'White phosphorus is highly toxic and causes severe bone necrosis (phossy jaw); it is used in rat poisons.' },
  { sourceItem: '9.7-A4', question: 'Which chemical mixture constitutes Holme’s signal for nautical distress signaling?', choices: ['CaC2 + C2H2', 'CaC2 + Ca3P2', 'Ca3P2 + C2H2', 'CaCl2 + Ca(OH)2'], correct: 1, explanation: 'Holme’s signal contains calcium carbide (CaC2) and calcium phosphide (Ca3P2), generating self-igniting PH3 and luminous C2H2 in seawater.' },
  { sourceItem: '9.7-A5', question: 'Which allotrope of phosphorus reacts with boiling caustic alkali to produce phosphine gas?', choices: ['Scarlet phosphorus', 'Red phosphorus', 'White (yellow) phosphorus', 'Black phosphorus'], correct: 2, explanation: 'White phosphorus boils with aqueous NaOH to give phosphine: P4 + 3NaOH + 3H2O -> 3NaH2PO2 + PH3.' },
  { sourceItem: '9.7-A6', question: 'Which statement is FALSE regarding pure phosphine (PH3) gas?', choices: ['It has a rotten fish odor', 'It is a colorless gas', 'It is poisonous', 'It is spontaneously inflammable in its absolute pure state'], correct: 3, explanation: 'Pure PH3 is non-flammable; spontaneous flammability in air is caused by trace impurities of diphosphine (P2H4).' },
  { sourceItem: '9.7-A7', question: 'Which gas mixture gives the self-igniting luminous flame in Holme’s marine signal?', choices: ['Phosphine and acetylene', 'Acetylene and nitrogen', 'Hydrogen and oxygen', 'Methane and chlorine'], correct: 0, explanation: 'PH3 spontaneously catches fire and ignites acetylene (C2H2), producing an intense bright flame.' },
  { sourceItem: '9.7-A8', question: 'Which metal phosphide reacts rapidly with water to yield phosphine gas?', choices: ['Phosphorus trichloride', 'Aluminium phosphide (AlP) / Calcium phosphide', 'Phosphorus pentachloride', 'Black phosphorus'], correct: 1, explanation: 'AlP + 3H2O -> Al(OH)3 + PH3, and Ca3P2 + 6H2O -> 3Ca(OH)2 + 2PH3.' },

  // 9.8 Sulphur and Compounds MCQs (p. 459-460)
  { sourceItem: '9.8-A1', question: 'Which of the following sulphur compounds is used as a fixing agent in photography?', choices: ['Na2SO4', 'Na2S2O3 · 5H2O', 'Na2S2O4', 'Na2S2O6'], correct: 1, explanation: 'Sodium thiosulphate (hypo, Na2S2O3) dissolves unexposed silver bromide to form a soluble complex.' },
  { sourceItem: '9.8-A2', question: 'What happens to potassium permanganate when SO2 gas is passed through its acidified solution?', choices: ['It is oxidized', 'It is reduced to colorless Mn2+', 'It is dehydrated', 'It is precipitated unchanged'], correct: 1, explanation: 'SO2 acts as a reducing agent, reducing pink KMnO4 to colorless MnSO4.' },
  { sourceItem: '9.8-A3', question: 'Which of the following sulphur compounds acts as both an oxidizing and reducing agent?', choices: ['H2S', 'Cl2', 'Na2S2O4', 'SO2'], correct: 3, explanation: 'In SO2, sulphur is in intermediate +4 oxidation state and can be oxidized to +6 (H2SO4) or reduced to 0 (S).' },
  { sourceItem: '9.8-A4', question: 'Which of the following is true for sulphur dioxide gas?', choices: ['Bleaching agent by reduction', 'Charring agent', 'Precipitating agent', 'Explosive gas'], correct: 0, explanation: 'SO2 bleaches delicate materials temporarily by reduction: SO2 + 2H2O -> H2SO4 + 2[H].' },
  { sourceItem: '9.8-A5', question: 'What gas is liberated when zinc metal is treated with dilute sulphuric acid?', choices: ['O2', 'Cl2', 'SO2', 'H2'], correct: 3, explanation: 'Zn + dil. H2SO4 -> ZnSO4 + H2↑.' },
  { sourceItem: '9.8-A6', question: 'What is the oxidation state of sulphur in sulphuric acid (H2SO4)?', choices: ['+6', '+4', '+2', '0'], correct: 0, explanation: 'In H2SO4, 2(+1) + S + 4(-2) = 0, giving S = +6.' },
  { sourceItem: '9.8-A7', question: 'In the reaction BaCl2 + dil. H2SO4 -> BaSO4↓ + 2HCl, what role does sulphuric acid play?', choices: ['Precipitate', 'Precipitant', 'Complexing agent', 'Reductant'], correct: 1, explanation: 'Sulphuric acid furnishes sulphate ions that precipitate barium ions as insoluble BaSO4.' },
  { sourceItem: '9.8-A8', question: 'Which statement is WRONG for sulphur dioxide (SO2)?', choices: ['It bleaches by reduction', 'Its bleaching action is reversible', 'It bleaches hard substances like wood pulp permanently', 'It is a mild bleaching agent for wool and silk'], correct: 2, explanation: 'SO2 does not bleach hard substances permanently; chlorine is used for hard materials, while SO2 is a temporary bleach for delicate fibers.' },
  { sourceItem: '9.8-A9', question: 'Which gas turns lead acetate paper into a shiny silvery-black color?', choices: ['H2S', 'SO2', 'Na2S2O4', 'H2SO4'], correct: 0, explanation: 'H2S reacts with lead acetate to form black lead sulphide: (CH3COO)2Pb + H2S -> PbS↓ + 2CH3COOH.' },
  { sourceItem: '9.8-A10', question: 'Sulphur dioxide is the acidic anhydride of which acid?', choices: ['Sulphurous acid (H2SO3)', 'Sulphuric acid (H2SO4)', 'Pyrosulphuric acid', 'Thiosulphuric acid'], correct: 0, explanation: 'SO2 dissolves in water to form sulphurous acid: SO2 + H2O -> H2SO3.' },
  { sourceItem: '9.8-A11', question: 'Which chemical is historically known as "oil of vitriol"?', choices: ['H2SO3', 'H2SO4', 'H2S2O8', 'H2SO5'], correct: 1, explanation: 'Sulphuric acid (H2SO4) was historically prepared by distilling green vitriol (FeSO4 · 7H2O).' },
  { sourceItem: '9.8-A12', question: 'What is the molecular formula of stable crystalline sulphur at room temperature?', choices: ['S2', 'S4', 'S8', 'S6'], correct: 2, explanation: 'At room temperature, both rhombic and monoclinic sulphur consist of crown-shaped puckered S8 rings.' },
  { sourceItem: '9.8-A13', question: 'Who first demonstrated that sulphur is an elemental substance rather than a compound?', choices: ['Louis Pasteur', 'Antoine Lavoisier', 'John Dalton', 'Humphry Davy'], correct: 1, explanation: 'Antoine Lavoisier recognized and proved sulphur to be a chemical element in 1777.' },
  { sourceItem: '9.8-A14', question: 'What is the molecular geometry of hydrogen sulphide (H2S)?', choices: ['Linear', 'Angular (Bent V-shaped)', 'Trigonal planar', 'Tetrahedral'], correct: 1, explanation: 'H2S has two bonding pairs and two lone pairs on sulphur, producing a bent V-shape with a bond angle of 92.1°.' },
  { sourceItem: '9.8-A15', question: 'Which sulphur compound is used as a mild reducing bleach for paper and textiles?', choices: ['SO2', 'H2SO4', 'SO3', 'H2S'], correct: 0, explanation: 'SO2 is used to bleach wood pulp, wool, and straw gently without fiber destruction.' },
  { sourceItem: '9.8-A16', question: 'What is the chemical formula of anhydrous sodium thiosulphate?', choices: ['Na2SO2', 'Na2S2O5', 'Na2S3O2', 'Na2S2O3'], correct: 3, explanation: 'Sodium thiosulphate has the chemical formula Na2S2O3 (crystallizing as pentahydrate Na2S2O3 · 5H2O).' }
];


export interface ChemistryUnit9Subpart {
  prompt: string;
  answer: string;
}
export interface ChemistryUnit9Question {
  sourceId: string;
  question: string;
  subparts: ChemistryUnit9Subpart[];
}
export const CHEMISTRY_UNIT9_SHORT: ChemistryUnit9Question[] = [
  {
    "sourceId": "9.1-SA-1",
    "question": "Why is hydrogen placed in Group 1 (IA) as well as Group 17 (VIIA) in the periodic table?",
    "subparts": [
      {
        "prompt": "Resemblance to alkali metals (Group 1)",
        "answer": "Hydrogen resembles alkali metals in the following aspects:\n1. **Electronic Configuration:** It has one valence electron ($1s^1$), resembling the $ns^1$ configuration of alkali metals.\n2. **Electropositive Character:** It can lose one electron to form a unipositive cation ($\\mathrm{H^+}$), similar to $\\mathrm{Na \\rightarrow Na^+ + e^-}$.\n3. **Reducing Action and Compound Formation:** It acts as a reducing agent and forms binary halides (e.g., $\\mathrm{HCl}$) and sulphides (e.g., $\\mathrm{H_2S}$) with stoichiometric ratios identical to $\\mathrm{NaCl}$ and $\\mathrm{Na_2S}$."
      },
      {
        "prompt": "Resemblance to halogens (Group 17)",
        "answer": "Hydrogen resembles halogens in the following aspects:\n1. **Electronic Configuration:** It requires just one electron to attain the stable noble gas configuration of helium ($1s^2$), just as halogens require one electron to complete an octet.\n2. **Electronegative Character:** It forms a uninegative hydride ion ($\\mathrm{H^-}$) by gaining an electron when combining with reactive electropositive metals (e.g., ionic hydrides like $\\mathrm{NaH}$ and $\\mathrm{CaH_2}$).\n3. **Diatomic Nature and High Ionization Enthalpy:** It exists as a diatomic gas ($\\mathrm{H_2}$) with a very high ionization enthalpy ($1312\\text{ kJ mol}^{-1}$), comparable to halogens ($\\mathrm{F = 1681\\text{ kJ mol}^{-1}, Cl = 1255\\text{ kJ mol}^{-1}}$)."
      }
    ]
  },
  {
    "sourceId": "9.1-SA-2",
    "question": "What is nascent hydrogen? Why is nascent hydrogen more reactive than ordinary molecular hydrogen?",
    "subparts": [
      {
        "prompt": "Definition of nascent hydrogen",
        "answer": "Nascent hydrogen (meaning 'newly born' hydrogen) refers to atomic hydrogen at the moment of its chemical generation in situ from a reaction mixture (for example, $\\mathrm{Zn + H_2SO_4 \\rightarrow ZnSO_4 + 2[H]}$), before individual atoms collide and combine to form stable molecular hydrogen ($\\mathrm{H_2}$)."
      },
      {
        "prompt": "Scientific reason for higher reactivity",
        "answer": "Nascent hydrogen is far more reactive than molecular hydrogen for two primary thermodynamic and kinetic reasons:\n1. **Energy Content:** The chemical energy liberated during the displacement reaction is momentarily stored within the newly formed hydrogen atoms, putting them in an energetic, excited state.\n2. **Zero Bond Cleavage Energy:** Molecular hydrogen ($\\mathrm{H_2}$) has an exceptionally high bond dissociation energy ($435.8\\text{ kJ mol}^{-1}$). A substantial activation energy is required to break this bond before $\\mathrm{H_2}$ can react. In contrast, nascent hydrogen exists as isolated atoms requiring zero bond cleavage energy, reacting instantly at room temperature (e.g., reducing yellow $\\mathrm{FeCl_3}$ to green $\\mathrm{FeCl_2}$ or decolourizing acidified $\\mathrm{KMnO_4}$)."
      }
    ]
  },
  {
    "sourceId": "9.1-SA-3",
    "question": "Name the isotopes of hydrogen and write their composition in terms of protons, neutrons, and electrons.",
    "subparts": [
      {
        "prompt": "Composition of Protium, Deuterium, and Tritium",
        "answer": "Hydrogen exists as three isotopes:\n1. **Protium ($\\mathrm{^{1}_{1}H}$ or $\\mathrm{H}$):** $1\\text{ proton}$, $0\\text{ neutrons}$, $1\\text{ electron}$. Relative abundance is $99.986\\%$.\n2. **Deuterium ($\\mathrm{^{2}_{1}H}$ or $\\mathrm{D}$):** $1\\text{ proton}$, $1\\text{ neutron}$, $1\\text{ electron}$ (known as heavy hydrogen). Relative abundance is $0.014\\%$.\n3. **Tritium ($\\mathrm{^{3}_{1}H}$ or $\\mathrm{T}$):** $1\\text{ proton}$, $2\\text{ neutrons}$, $1\\text{ electron}$. It is an unstable radioactive isotope ($t_{1/2} = 12.33\\text{ years}$) emitting low-energy $\\beta^-$ particles."
      }
    ]
  },
  {
    "sourceId": "9.1-SA-4",
    "question": "What is heavy water? How is it prepared by exhaustive electrolysis?",
    "subparts": [
      {
        "prompt": "Preparation principle of heavy water (D2O)",
        "answer": "Heavy water is deuterium oxide ($\\mathrm{D_2O}$, molecular mass $20.028\\text{ g mol}^{-1}$). It is prepared on an industrial scale by the **exhaustive electrolysis of alkaline water** (Taylor, Eyring, and Frost process).\n\nWhen water containing $0.5\\%\\ \\mathrm{NaOH}$ or $\\mathrm{Ba(OH)_2}$ is electrolyzed between nickel electrodes, protium ions ($\\mathrm{H^+}$) discharge at the cathode much faster than deuterium ions ($\\mathrm{D^+}$) because:\n* $\\mathrm{H^+}$ ions have greater mobility and lower discharge potential than $\\mathrm{D^+}$.\n* The bond energy of $\\mathrm{H-O}$ is smaller than that of $\\mathrm{D-O}$.\nConsequently, ordinary $\\mathrm{H_2}$ gas is continuously evolved and liberated, while the residual electrolyte liquid becomes increasingly concentrated in $\\mathrm{D_2O}$. By multi-stage electrolysis reducing $\\sim 25,000\\text{ litres}$ of water to $\\sim 1\\text{ litre}$, pure ($>99.8\\%$) heavy water is obtained."
      }
    ]
  },
  {
    "sourceId": "9.1-SA-5",
    "question": "Give four balanced equations illustrating the chemical reactions of heavy water (D2O).",
    "subparts": [
      {
        "prompt": "Reactions with metals, acidic oxides, carbides, and nitrides",
        "answer": "1. **Reaction with Sodium:**\n   $$2\\mathrm{Na} + 2\\mathrm{D_2O} \\rightarrow 2\\mathrm{NaOD} + \\mathrm{D_2}\\uparrow$$\n2. **Reaction with Sulphur Trioxide:**\n   $$\\mathrm{SO_3} + \\mathrm{D_2O} \\rightarrow \\mathrm{D_2SO_4}\\quad \\text{(deuterosulphuric acid)}$$\n3. **Reaction with Calcium Carbide:**\n   $$\\mathrm{CaC_2} + 2\\mathrm{D_2O} \\rightarrow \\mathrm{Ca(OD)_2} + \\mathrm{C_2D_2}\\uparrow\\quad \\text{(deuteroacetylene)}$$\n4. **Reaction with Aluminium Carbide:**\n   $$\\mathrm{Al_4C_3} + 12\\mathrm{D_2O} \\rightarrow 4\\mathrm{Al(OD)_3} + 3\\mathrm{CD_4}\\uparrow\\quad \\text{(deuteromethane)}$$"
      }
    ]
  },
  {
    "sourceId": "9.1-SA-6",
    "question": "Explain the working principle and environmental advantages of a hydrogen-oxygen fuel cell.",
    "subparts": [
      {
        "prompt": "Electrode reactions and efficiency",
        "answer": "A hydrogen fuel cell is an electrochemical galvanic cell that continuously converts the chemical energy of a fuel ($\\mathrm{H_2}$) and oxidant ($\\mathrm{O_2}$) directly into electrical power without intermediate combustion.\n\n* **Anode (Oxidation):**\n  $$2\\mathrm{H_2(g)} + 4\\mathrm{OH^-(aq)} \\rightarrow 4\\mathrm{H_2O(l)} + 4\\mathrm{e^-}$$\n* **Cathode (Reduction):**\n  $$\\mathrm{O_2(g)} + 2\\mathrm{H_2O(l)} + 4\\mathrm{e^-} \\rightarrow 4\\mathrm{OH^-(aq)}$$\n* **Overall Cell Reaction:**\n  $$2\\mathrm{H_2(g)} + \\mathrm{O_2(g)} \\rightarrow 2\\mathrm{H_2O(l)},\\quad E^\\circ = +1.23\\text{ V}$$\n\n**Thermodynamic Efficiency:** Fuel cells operate at $70-75\\%$ theoretical efficiency because they are not constrained by the Carnot heat engine thermodynamic limit (which limits conventional thermal power plants to $35-40\\%$)."
      },
      {
        "prompt": "Environmental benefits",
        "answer": "The sole chemical exhaust product of the hydrogen fuel cell is pure liquid water ($\\mathrm{H_2O}$). It generates zero greenhouse gases ($\\mathrm{CO_2}$), zero carbon monoxide ($\\mathrm{CO}$), zero nitrogen oxides ($\\mathrm{NO_x}$), and zero particulate matter, making it a truly clean, sustainable energy technology."
      }
    ]
  },
  {
    "sourceId": "9.1-SA-7",
    "question": "Why is tritium radioactive while protium and deuterium are stable?",
    "subparts": [
      {
        "prompt": "Neutron-to-proton ratio and radioactive decay",
        "answer": "Nuclear stability for light elements ($Z \\le 20$) requires a neutron-to-proton ($n/p$) ratio close to $1.0$.\n* In protium ($\\mathrm{^{1}_{1}H}$), $n/p = 0/1 = 0$ (stable because there is no proton-proton electrostatic repulsion in a single-proton nucleus).\n* In deuterium ($\\mathrm{^{2}_{1}H}$), $n/p = 1/1 = 1.0$ (highly stable deuteron with binding energy of $2.22\\text{ MeV}$).\n* In tritium ($\\mathrm{^{3}_{1}H}$), $n/p = 2/1 = 2.0$. An $n/p$ ratio of $2.0$ causes severe nuclear instability due to excessive neutron asymmetry. To relieve this instability, tritium undergoes spontaneous $\\beta^-$ radioactive decay:\n  $$\\mathrm{^{3}_{1}H \\rightarrow {}^{3}_{2}He + {}_{-1}^0e^- + \\bar{\\nu}_e}$$\n  with a half-life of $12.33\\text{ years}$, converting a neutron into a proton."
      }
    ]
  },
  {
    "sourceId": "9.1-SA-8",
    "question": "Why does heavy water act as an effective moderator in nuclear fission reactors?",
    "subparts": [
      {
        "prompt": "Kinetic moderation and low neutron capture cross-section",
        "answer": "In nuclear fission of Uranium-235, fast fission neutrons (energies $\\sim 2\\text{ MeV}$) must be slowed down to thermal velocities (energies $\\sim 0.025\\text{ eV}$) to sustain a controlled chain reaction.\n\nHeavy water ($\\mathrm{D_2O}$) is an ideal moderator because:\n1. **Kinetic Energy Transfer:** The mass of a deuterium nucleus ($m_d \\approx 2\\text{ u}$) is close to that of a neutron ($m_n \\approx 1\\text{ u}$). Elastic collisions between neutrons and deuterons result in maximum kinetic energy loss per collision.\n2. **Extremely Low Absorption Cross-Section:** Deuterium has an exceptionally low capture cross-section for neutrons ($0.0005\\text{ barns}$) compared to ordinary protium ($0.33\\text{ barns}$). Ordinary water captures neutrons to form deuterium, extinguishing the chain reaction unless expensive enriched uranium is used; heavy water permits reactors (such as CANDU) to operate using natural, unenriched uranium fuel."
      }
    ]
  },
  {
    "sourceId": "9.1-SA-9",
    "question": "Distinguish between ortho-hydrogen and para-hydrogen.",
    "subparts": [
      {
        "prompt": "Nuclear spin orientation and thermal equilibrium",
        "answer": "Molecular hydrogen exists in two nuclear spin isomeric forms:\n1. **Ortho-hydrogen:** The nuclear spins of the two protons are **parallel** (spinning in the same direction), giving a total nuclear spin quantum number $I = \\frac{1}{2} + \\frac{1}{2} = 1$.\n2. **Para-hydrogen:** The nuclear spins of the two protons are **anti-parallel** (spinning in opposite directions), giving a total nuclear spin $I = \\frac{1}{2} - \\frac{1}{2} = 0$.\n\n**Abundance and Equilibrium:**\n* At absolute zero ($0\\text{ K}$), hydrogen consists of $100\\%$ para-hydrogen (the lowest rotational ground state $J = 0$).\n* At room temperature ($298\\text{ K}$) and above, the thermodynamic equilibrium composition reaches **$75\\%$ ortho-hydrogen and $25\\%$ para-hydrogen** ($3:1$ ratio).\n* They exhibit identical chemical properties but differ in physical properties such as thermal conductivity (para > ortho) and specific heat capacity."
      }
    ]
  },
  {
    "sourceId": "9.1-SA-10",
    "question": "What are interstitial (metallic) hydrides? Mention two characteristics.",
    "subparts": [
      {
        "prompt": "Definition and structure",
        "answer": "Interstitial hydrides are solid compounds formed by transition metals (d-block, groups 3, 4, 5) and f-block elements in which small hydrogen atoms occupy the interstitial interstitial interstitial voids (octahedral or tetrahedral holes) within the metal crystal lattice without significantly disrupting the parent metal lattice."
      },
      {
        "prompt": "Key characteristics",
        "answer": "1. **Non-stoichiometric Composition:** They do not obey the law of constant composition, having variable fractional stoichiometries such as $\\mathrm{TiH_{1.73}}$, $\\mathrm{ZrH_{1.92}}$, and $\\mathrm{PdH_{0.6}}$.\n2. **Metallic Properties & Hydrogen Occlusion:** They retain metallic lustre, electrical conductivity, hardness, and magnetic properties. Certain transition metals like palladium ($\\mathrm{Pd}$) can occlude up to $900$ times their own volume of hydrogen, making them vital hydrogen storage sponges for clean energy systems."
      }
    ]
  },
  {
    "sourceId": "9.2-SA-11",
    "question": "Classify the following oxides into acidic, basic, amphoteric, and neutral: CO2, CaO, ZnO, CO, SO2, Na2O, Al2O3, NO.",
    "subparts": [
      {
        "prompt": "Classification and chemical characteristics",
        "answer": "1. **Acidic Oxides:** $\\mathrm{CO_2, SO_2}$\n   * Dissolve in water to yield oxyacids ($\\mathrm{H_2CO_3, H_2SO_3}$) and react with basic metal oxides or hydroxides to form salts ($\\mathrm{CO_2 + 2NaOH \\rightarrow Na_2CO_3 + H_2O}$).\n2. **Basic Oxides:** $\\mathrm{CaO, Na_2O}$\n   * React with acids to form salts and water ($\\mathrm{CaO + 2HCl \\rightarrow CaCl_2 + H_2O}$) and dissolve in water to give alkaline solutions ($\\mathrm{Na_2O + H_2O \\rightarrow 2NaOH}$).\n3. **Amphoteric Oxides:** $\\mathrm{ZnO, Al_2O_3}$\n   * React with both acids and strong bases to produce salts ($\\mathrm{ZnO + 2HCl \\rightarrow ZnCl_2 + H_2O}$ and $\\mathrm{ZnO + 2NaOH \\rightarrow Na_2ZnO_2 + H_2O}$).\n4. **Neutral Oxides:** $\\mathrm{CO, NO}$\n   * Show no acidic or basic properties, do not react with acids or bases, and do not change the colour of litmus paper."
      }
    ]
  },
  {
    "sourceId": "9.2-SA-12",
    "question": "What are mixed oxides? Give two examples and show their stoichiometric formulation.",
    "subparts": [
      {
        "prompt": "Definition and examples",
        "answer": "A mixed oxide is an oxide behaving chemically as a stoichiometric combination of two simple oxides of the same metal in different oxidation states.\n\n**Examples:**\n1. **Red Lead (Sindoor / Trilead Tetroxide, $\\mathrm{Pb_3O_4}$):**\n   $$\\mathrm{Pb_3O_4 \\equiv 2PbO \\cdot PbO_2}$$\n   When treated with dilute nitric acid, only the basic $\\mathrm{PbO}$ dissolves, leaving lead(IV) oxide as an insoluble brown powder:\n   $$\\mathrm{Pb_3O_4 + 4HNO_3 \\rightarrow 2Pb(NO_3)_2 + PbO_2\\downarrow + 2H_2O}$$\n2. **Magnetic Oxide of Iron (Ferrosoferric Oxide, $\\mathrm{Fe_3O_4}$):**\n   $$\\mathrm{Fe_3O_4 \\equiv FeO \\cdot Fe_2O_3}$$\n   Dissolution in hydrochloric acid produces an equimolar mixture of $\\mathrm{FeCl_2}$ and $\\mathrm{FeCl_3}$."
      }
    ]
  },
  {
    "sourceId": "9.2-SA-13",
    "question": "Describe the laboratory preparation of hydrogen peroxide with a balanced equation.",
    "subparts": [
      {
        "prompt": "Action of dilute sulphuric acid on hydrated barium peroxide",
        "answer": "In the laboratory, hydrogen peroxide is prepared by adding an ice-cold aqueous paste of **hydrated barium peroxide ($\\mathrm{BaO_2 \\cdot 8H_2O}$)** to ice-cold dilute sulphuric acid ($20\\%\\ \\mathrm{H_2SO_4}$) at $0-5^\\circ\\mathrm{C}$:\n$$\\mathrm{BaO_2 \\cdot 8H_2O(s) + H_2SO_4(dil, cold) \\xrightarrow{0-5^\\circ C} BaSO_4\\downarrow(s) + H_2O_2(aq) + 8H_2O(l)}$$\n\n**Filtration & Precaution:**\nThe heavy white precipitate of insoluble barium sulphate ($\\mathrm{BaSO_4}$) is filtered off, leaving a dilute ($\\sim 5\\%$) aqueous solution of hydrogen peroxide.\n*Note:* Hydrated barium peroxide must be used. Anhydrous $\\mathrm{BaO_2}$ forms an insoluble crust of $\\mathrm{BaSO_4}$ around the unreacted particles, halting the reaction."
      }
    ]
  },
  {
    "sourceId": "9.2-SA-14",
    "question": "Explain why hydrogen peroxide acts as both an oxidizing agent and a reducing agent.",
    "subparts": [
      {
        "prompt": "Oxidation state analysis of oxygen in H2O2",
        "answer": "In hydrogen peroxide ($\\mathrm{H_2O_2}$), the oxidation state of oxygen is **$-1$**.\n* The minimum possible oxidation state of oxygen is **$-2$** (as in $\\mathrm{H_2O}$ or $\\mathrm{OH^-}$).\n* The maximum common oxidation state of oxygen in elemental form is **$0$** (as in $\\mathrm{O_2}$).\n\n1. **As an Oxidizing Agent:** Oxygen gains electrons and is reduced from $-1$ to $-2$:\n   $$\\mathrm{H_2O_2 + 2H^+ + 2e^- \\rightarrow 2H_2O}\\quad (E^\\circ = +1.77\\text{ V})$$\n2. **As a Reducing Agent:** Oxygen loses electrons and is oxidized from $-1$ to $0$ with liberation of $\\mathrm{O_2}$ gas:\n   $$\\mathrm{H_2O_2 \\rightarrow O_2 + 2H^+ + 2e^-}\\quad (E^\\circ = -0.68\\text{ V})$$\nBecause its oxidation state can both decrease and increase, $\\mathrm{H_2O_2}$ functions effectively as both an oxidizing and reducing agent in acidic and alkaline media."
      }
    ]
  },
  {
    "sourceId": "9.2-SA-15",
    "question": "Show with balanced equations that hydrogen peroxide oxidizes lead sulphide and reduces acidified potassium permanganate.",
    "subparts": [
      {
        "prompt": "Oxidation of black PbS to white PbSO4",
        "answer": "Hydrogen peroxide oxidizes black lead(II) sulphide to white lead(II) sulphate (a reaction used in restoring old oil paintings):\n$$\\mathrm{PbS(s, black) + 4H_2O_2(aq) \\rightarrow PbSO_4(s, white) + 4H_2O(l)}$$"
      },
      {
        "prompt": "Reduction of acidified purple KMnO4",
        "answer": "Hydrogen peroxide reduces acidified potassium permanganate to colourless manganese(II) sulphate with vigorous evolution of oxygen gas:\n$$2\\mathrm{KMnO_4} + 3\\mathrm{H_2SO_4} + 5\\mathrm{H_2O_2} \\rightarrow \\mathrm{K_2SO_4} + 2\\mathrm{MnSO_4(aq)} + 8\\mathrm{H_2O} + 5\\mathrm{O_2}\\uparrow$$"
      }
    ]
  },
  {
    "sourceId": "9.2-SA-16",
    "question": "Why is hydrogen peroxide stored in wax-lined or dark-coloured plastic bottles with a stabilizer?",
    "subparts": [
      {
        "prompt": "Catalytic decomposition and stabilization",
        "answer": "1. **Decomposition Hazard:** Pure $\\mathrm{H_2O_2}$ decomposes exothermically into water and oxygen:\n   $$2\\mathrm{H_2O_2(l) \\rightarrow 2H_2O(l) + O_2(g)},\\quad \\Delta H = -196\\text{ kJ mol}^{-1}$$\n   This decomposition is violently catalyzed by sunlight (photolysis), dust particles, rough glass surfaces, traces of heavy transition metal ions ($\\mathrm{Fe, Cu, Mn}$), and alkali leached from ordinary glass.\n2. **Wax-lined or Polythene Containers:** Wax-lining or dark plastic prevents contact between the liquid and alkaline glass surfaces. Dark amber glass blocks photochemical wavelengths.\n3. **Negative Catalysts (Stabilizers):** Small traces ($\\sim 0.1\\%$) of substances like **urea, acetanilide, or phosphoric acid** are added as negative catalysts (stabilizers) that deactivate metal traces and retard the auto-decomposition reaction."
      }
    ]
  },
  {
    "sourceId": "9.2-SA-17",
    "question": "Describe the non-planar structure of hydrogen peroxide in gaseous and solid phases.",
    "subparts": [
      {
        "prompt": "Open-book geometry and dihedral angles",
        "answer": "Hydrogen peroxide has a **non-planar, open-book (skew) structure** with an $\\mathrm{O-O}$ single bond and two $\\mathrm{O-H}$ bonds lying in two intersecting planes.\n* **Gas Phase:** $\\mathrm{O-O}$ bond length $= 147.5\\text{ pm}$, $\\mathrm{O-H}$ bond length $= 95.0\\text{ pm}$, $\\angle\\mathrm{O-O-H} = 94.8^\\circ$, and dihedral angle between the planes $\\phi = 111.5^\\circ$.\n* **Solid Phase:** Extensive intermolecular hydrogen bonding alters the geometry: $\\mathrm{O-O} = 145.8\\text{ pm}$, $\\mathrm{O-H} = 98.8\\text{ pm}$, $\\angle\\mathrm{O-O-H} = 101.9^\\circ$, and the dihedral angle contracts to $\\phi = 90.2^\\circ$.\n\n**Open-Book Structural Diagram:**\n```\n      [ PLANE 1 ]                       [ PLANE 2 ]\n           H                                \n           │  (O-H = 95.0 pm)               \n           O ═══════ (147.5 pm) ═══════ O   \n                                        │  (O-H = 95.0 pm)\n                                        H   \n           ◄──────── Dihedral Angle (φ) ────────►\n           Gas Phase: φ = 111.5°  |  Solid Phase: φ = 90.2°\n```"
      }
    ]
  },
  {
    "sourceId": "9.2-SA-18",
    "question": "What is meant by the volume strength of hydrogen peroxide? What does '20 volume H2O2' signify?",
    "subparts": [
      {
        "prompt": "Definition and quantitative conversion",
        "answer": "The volume strength of hydrogen peroxide is defined as the volume of oxygen gas liberated at STP ($0^\\circ\\mathrm{C}$ and $1\\text{ atm}$) by the complete thermal decomposition of $1\\text{ unit volume}$ of the aqueous $\\mathrm{H_2O_2}$ solution.\n\n**Significance of '20 Volume $\\mathrm{H_2O_2}$':**\n$1\\text{ litre}$ (or $1\\text{ mL}$) of this $\\mathrm{H_2O_2}$ solution decomposes to produce **$20\\text{ litres}$** (or $20\\text{ mL}$) of $\\mathrm{O_2}$ gas at STP:\n$$2\\mathrm{H_2O_2 \\rightarrow 2H_2O + O_2}\\uparrow$$\n* Molarity: $M = \\frac{\\text{Volume strength}}{11.2} = \\frac{20}{11.2} \\approx 1.786\\text{ M}$.\n* Normality: $N = \\frac{\\text{Volume strength}}{5.6} = \\frac{20}{5.6} \\approx 3.57\\text{ N}$.\n* Percentage Strength: $3.57 \\times 17\\text{ g L}^{-1} \\approx 6.07\\%\\ (\\text{w/v})$."
      }
    ]
  },
  {
    "sourceId": "9.2-SA-19",
    "question": "Explain why the bleaching action of hydrogen peroxide is permanent.",
    "subparts": [
      {
        "prompt": "Oxidative bleaching mechanism",
        "answer": "Hydrogen peroxide bleaches delicate organic materials (silk, wool, feathers, ivory) through an **oxidative bleaching mechanism**:\n$$\\mathrm{H_2O_2 \\rightarrow H_2O + [O]}\\quad (\\text{nascent oxygen})$$\n$$\\text{Coloured organic substance} + \\mathrm{[O]} \\rightarrow \\text{Colourless oxidized substance}$$\nBecause the coloured chromophoric double bonds are irreversibly oxidized to form stable colourless molecules, atmospheric oxygen cannot reverse the process. Therefore, the bleaching action of $\\mathrm{H_2O_2}$ is **permanent**."
      }
    ]
  },
  {
    "sourceId": "9.2-SA-20",
    "question": "Differentiate between peroxides and superoxides with one example of each.",
    "subparts": [
      {
        "prompt": "Comparison of ion, oxidation number, and magnetic character",
        "answer": "1. **Peroxides:**\n   * Contain the peroxide ion ($\\mathrm{O_2^{2-}}$) with a covalent single $\\mathrm{-O-O-}$ bond.\n   * Oxidation state of oxygen is **$-1$**.\n   * Diamagnetic (all electrons paired in molecular orbitals).\n   * Examples: Sodium peroxide ($\\mathrm{Na_2O_2}$), Barium peroxide ($\\mathrm{BaO_2}$).\n2. **Superoxides:**\n   * Contain the superoxide ion ($\\mathrm{O_2^-}$).\n   * Oxidation state of oxygen is **$-\\frac{1}{2}$**.\n   * Paramagnetic due to one unpaired electron in the antibonding $\\pi^* 2p$ molecular orbital (bond order $= 1.5$).\n   * Formed by large alkali metal cations: Potassium superoxide ($\\mathrm{KO_2}$), Cesium superoxide ($\\mathrm{CsO_2}$)."
      }
    ]
  },
  {
    "sourceId": "9.3-SA-21",
    "question": "How is ozone prepared using Siemens ozonizer? Why is silent electric discharge used?",
    "subparts": [
      {
        "prompt": "Siemens ozonizer and silent discharge principle",
        "answer": "Ozone is prepared by passing a slow, dry, and cold stream of pure dioxygen gas ($\\mathrm{O_2}$) through two coaxial glass tubes in a **Siemens ozonizer** subjected to a **silent electric discharge** ($8,000-10,000\\text{ V}$, AC at $50-500\\text{ Hz}$):\n$$3\\mathrm{O_2(g)} \\xrightarrow{\\text{silent electric discharge}} 2\\mathrm{O_3(g)},\\quad \\Delta H^\\circ = +284.5\\text{ kJ mol}^{-1}$$\n\n**Reason for Silent Discharge:**\nThe formation of ozone is an endothermic and reversible reaction. If an electric spark with local arc heating were used, the high temperature would immediately decompose ozone back into dioxygen ($\\mathrm{2O_3 \\rightarrow 3O_2}$). The silent electric discharge supplies high-voltage electrical energy to dissociate $\\mathrm{O_2}$ into energetic oxygen atoms without generating high local heat, yielding $10-15\\%$ ozonized oxygen."
      }
    ]
  },
  {
    "sourceId": "9.3-SA-22",
    "question": "What is tailing of mercury? How is it removed?",
    "subparts": [
      {
        "prompt": "Chemical reaction and physical appearance",
        "answer": "When clean liquid mercury is exposed to ozone gas, it loses its normal spherical meniscus, high surface tension, and mobility, wetting glass walls and leaving a trail of oxide known as the **tailing of mercury**.\n\n**Chemical Reaction:**\nOzone oxidizes the surface mercury atoms to mercurous oxide ($\\mathrm{Hg_2O}$), which dissolves slightly in the liquid metal and alters its surface tension:\n$$2\\mathrm{Hg(l)} + \\mathrm{O_3(g)} \\rightarrow \\mathrm{Hg_2O(s)} + \\mathrm{O_2(g)}$$"
      },
      {
        "prompt": "Restoration of meniscus",
        "answer": "Tailing is removed and the original meniscus and mobility are restored by shaking the mercury vigorously with **distilled water or dilute hydrochloric acid**. The dilute acid dissolves or reduces the mercurous oxide, separating clean elemental mercury."
      }
    ]
  },
  {
    "sourceId": "9.3-SA-23",
    "question": "Explain the resonance hybrid structure of ozone with bond angles and lengths.",
    "subparts": [
      {
        "prompt": "Resonance canonical forms and geometry",
        "answer": "Ozone ($\\mathrm{O_3}$) has a bent (angular) molecular geometry with $C_{2v}$ symmetry.\n* The central oxygen atom is **$\\mathrm{sp^2}$ hybridized**, with one lone pair of electrons and two $\\sigma$ bonds to the terminal oxygen atoms.\n* The $\\pi$ electron density is delocalized over all three oxygen nuclei, represented as a resonance hybrid of two canonical Lewis structures:\n  $$\\mathrm{O=O^+-O^- \\longleftrightarrow ^-O-O^+=O}$$\n* **Experimental Parameters:**\n  1. The experimental $\\mathrm{O-O}$ bond length is **$127.8\\text{ pm}$** for both bonds. This length is intermediate between an $\\mathrm{O-O}$ single bond ($148\\text{ pm}$) and an $\\mathrm{O=O}$ double bond ($121\\text{ pm}$), confirming an equal bond order of $1.5$.\n  2. The bond angle is **$116.8^\\circ$**, compressed from the ideal trigonal planar angle of $120^\\circ$ due to lone-pair : bonding-pair electron repulsion.\n\n**Resonance Hybrid and Geometry Diagram:**\n```\n        :O:                            :O:                            :O:\n       //  \\                          /  \\\\                         / ... \\\\\n     :O:    :O:        ◄════►       :O:    :O:        ════►        :O:     :O:\n   Canonical Form I               Canonical Form II               Resonance Hybrid\n   (Double / Single)              (Single / Double)               (Bond Order = 1.5)\n   Experimental: O-O Bond Length = 127.8 pm (both equal)  |  Bond Angle = 116.8°\n```"
      }
    ]
  },
  {
    "sourceId": "9.3-SA-24",
    "question": "How does ozone react with neutral potassium iodide solution? Write the balanced equation.",
    "subparts": [
      {
        "prompt": "Oxidation of iodide and starch test",
        "answer": "Ozone quantitatively oxidizes aqueous potassium iodide ($\\mathrm{KI}$) to liberate free iodine ($\\mathrm{I_2}$):\n$$2\\mathrm{KI(aq)} + \\mathrm{H_2O(l)} + \\mathrm{O_3(g)} \\rightarrow 2\\mathrm{KOH(aq)} + \\mathrm{I_2(s)} + \\mathrm{O_2(g)}$$\nWhen a strip of starch-iodide paper (potassium iodide mixed with starch paste) is held in an atmosphere of ozone, the liberated elemental iodine complexes with amylose in starch to form an intense **deep blue starch-iodine complex**, serving as a sensitive diagnostic test for ozone."
      }
    ]
  },
  {
    "sourceId": "9.3-SA-25",
    "question": "Explain the mechanism of stratospheric ozone layer depletion by chlorofluorocarbons (CFCs).",
    "subparts": [
      {
        "prompt": "Photolysis and catalytic chlorine radical cycle",
        "answer": "Chlorofluorocarbons (e.g., $\\mathrm{CF_2Cl_2}$, Freon-12) are chemically unreactive in the troposphere and slowly migrate into the stratosphere, where intense solar UV radiation ($\\lambda < 220\\text{ nm}$) causes photochemical homolysis:\n$$\\mathrm{CF_2Cl_2} \\xrightarrow{h\\nu} \\mathrm{\\dot{C}F_2Cl} + \\mathrm{Cl^\\bullet}\\quad (\\text{chlorine free radical})$$\n\nThe chlorine free radical acts as a homogeneous catalyst in a rapid chain reaction:\n1. Propagation 1: $\\mathrm{Cl^\\bullet + O_3 \\rightarrow ClO^\\bullet + O_2}$\n2. Propagation 2: $\\mathrm{ClO^\\bullet + O \\rightarrow Cl^\\bullet + O_2}$\n3. **Net Reaction:** $\\mathrm{O_3 + O \\rightarrow 2O_2}$\n\nBecause the chlorine radical is regenerated unchanged at the end of each cycle, a single chlorine atom can catalytically destroy over **$100,000$ ozone molecules**, causing stratospheric ozone layer depletion."
      }
    ]
  },
  {
    "sourceId": "9.3-SA-26",
    "question": "How is ozone estimated quantitatively in analytical chemistry?",
    "subparts": [
      {
        "prompt": "Iodometric titration principle",
        "answer": "Ozone is quantitatively estimated by **iodometry** using a borate-buffered ($\\mathrm{pH} \\approx 9.2$) solution of potassium iodide:\n$$2\\mathrm{I^-} + \\mathrm{H_2O} + \\mathrm{O_3} \\rightarrow \\mathrm{I_2} + \\mathrm{O_2} + 2\\mathrm{OH^-}$$\nThe liberated iodine ($\\mathrm{I_2}$) is immediately titrated against a standardized sodium thiosulphate ($\\mathrm{Na_2S_2O_3}$) solution using starch solution as indicator:\n$$\\mathrm{I_2} + 2\\mathrm{Na_2S_2O_3} \\rightarrow \\mathrm{Na_2S_4O_6} + 2\\mathrm{NaI}$$\nStoichiometry: $1\\text{ mole of }\\mathrm{O_3} \\equiv 1\\text{ mole of }\\mathrm{I_2} \\equiv 2\\text{ moles of }\\mathrm{Na_2S_2O_3}$."
      }
    ]
  },
  {
    "sourceId": "9.3-SA-27",
    "question": "Give two reactions showing ozone acting as a reducing agent.",
    "subparts": [
      {
        "prompt": "Reduction of hydrogen peroxide and barium peroxide",
        "answer": "Although ozone is primarily a powerful oxidant, it acts as a reducing agent towards substances with high oxidation potentials:\n1. **Reduction of Hydrogen Peroxide:**\n   $$\\mathrm{H_2O_2} + \\mathrm{O_3} \\rightarrow \\mathrm{H_2O} + 2\\mathrm{O_2}\\uparrow$$\n2. **Reduction of Barium Peroxide:**\n   $$\\mathrm{BaO_2} + \\mathrm{O_3} \\rightarrow \\mathrm{BaO} + 2\\mathrm{O_2}\\uparrow$$\nIn these mutual destruction reactions, ozone and peroxide each liberate molecular oxygen."
      }
    ]
  },
  {
    "sourceId": "9.3-SA-28",
    "question": "What is ozonolysis? Give one application of ozonolysis in organic chemistry.",
    "subparts": [
      {
        "prompt": "Definition and application to alkene cleavage",
        "answer": "Ozonolysis is the addition of ozone to a carbon-carbon double or triple bond to form an ozonide intermediate, followed by reductive cleavage with zinc dust and water:\n$$\\mathrm{R_2C=CR_2 + O_3 \\rightarrow \\text{Ozonide} \\xrightarrow{Zn/H_2O} 2 R_2C=O + ZnO}$$\n\n**Application:**\nOzonolysis is widely used in organic structure elucidation to locate the exact position of double bonds in unknown alkenes, terpenes, and unsaturated polymers, because the resulting carbonyl fragments uniquely map the carbon skeleton around the original double bond."
      }
    ]
  },
  {
    "sourceId": "9.3-SA-29",
    "question": "Why is ozone a stronger oxidizing agent than dioxygen?",
    "subparts": [
      {
        "prompt": "Thermodynamics and nascent oxygen release",
        "answer": "Ozone is a much stronger oxidizing agent than dioxygen ($\\mathrm{O_2}$) because:\n1. Ozone decomposes exothermically to liberate active atomic (nascent) oxygen:\n   $$\\mathrm{O_3(g) \\rightarrow O_2(g) + [O]},\\quad \\Delta H^\\circ = -142.3\\text{ kJ mol}^{-1}$$\n2. The decomposition produces an increase in entropy ($\\Delta S > 0$), making $\\Delta G^\\circ$ large and negative, which drives oxidation reactions spontaneously.\n3. The standard electrode reduction potential of ozone is exceptionally high ($E^\\circ = +2.07\\text{ V}$ in acid medium), second only to fluorine ($E^\\circ = +2.87\\text{ V}$), whereas dioxygen has $E^\\circ = +1.23\\text{ V}$."
      }
    ]
  },
  {
    "sourceId": "9.3-SA-30",
    "question": "Mention three important uses of ozone.",
    "subparts": [
      {
        "prompt": "Industrial and municipal applications",
        "answer": "1. **Water Sterilization:** Used in municipal drinking water plants to destroy pathogens, viruses, and cysts without producing toxic chlorinated byproducts like trihalomethanes.\n2. **Industrial Bleaching:** Used to bleach delicate natural materials such as flour, starch, paper pulp, wax, and textile fabrics.\n3. **Chemical Synthesis:** Employed in the industrial manufacture of synthetic camphor, azelaic acid, and artificial perfumes."
      }
    ]
  },
  {
    "sourceId": "9.4-SA-31",
    "question": "Why is dinitrogen (N2) chemically inert at room temperature?",
    "subparts": [
      {
        "prompt": "Triple bond dissociation enthalpy",
        "answer": "Dinitrogen ($\\mathrm{N_2}$) is chemically inert at room temperature because the two nitrogen atoms are joined by an exceptionally strong covalent **triple bond** ($\\mathrm{:N\\equiv N:}$) consisting of one $\\sigma$ bond and two $\\pi$ bonds.\n* The bond dissociation enthalpy of the $\\mathrm{N\\equiv N}$ bond is extraordinarily large: **$941.4\\text{ kJ mol}^{-1}$** with a very short internuclear distance of $109.8\\text{ pm}$.\n* Consequently, breaking this bond requires a huge activation energy, making molecular nitrogen unreactive under ordinary ambient conditions."
      }
    ]
  },
  {
    "sourceId": "9.4-SA-32",
    "question": "What is active nitrogen? How is it prepared and what are its characteristics?",
    "subparts": [
      {
        "prompt": "Preparation and afterglow characteristics",
        "answer": "Active nitrogen is an excited, highly reactive form of nitrogen containing free nitrogen atoms in ground and electronically excited states.\n* **Preparation:** It is produced by subjecting pure dinitrogen gas at low pressure ($2-4\\text{ mm Hg}$) to a high-voltage, electrodeless electric discharge.\n* **Characteristics:** It emits a brilliant **yellow-green afterglow** for several minutes after the discharge ceases. It reacts energetically at room temperature with phosphorus to form nitrogen nitride, with sulphur to form $\\mathrm{S_4N_4}$, and converts metallic mercury into mercuric nitride."
      }
    ]
  },
  {
    "sourceId": "9.4-SA-33",
    "question": "Describe the laboratory preparation of ammonia gas with a balanced equation.",
    "subparts": [
      {
        "prompt": "Reactants, equation, and collection",
        "answer": "In the laboratory, ammonia gas is prepared by heating a dry intimate mixture of **ammonium chloride ($\\mathrm{NH_4Cl}$)** and dry **slaked lime ($\\mathrm{Ca(OH)_2}$)** in the ratio of $1:2$ by mass:\n$$2\\mathrm{NH_4Cl(s)} + \\mathrm{Ca(OH)_2(s)} \\xrightarrow{\\Delta} \\mathrm{CaCl_2(s)} + 2\\mathrm{H_2O(l)} + 2\\mathrm{NH_3(g)}\\uparrow$$\n\n**Collection:**\nAmmonia gas is lighter than air (vapour density $= 8.5$, air $= 14.4$) and extremely soluble in water, so it is collected by the **downward displacement of air** (upward delivery) in dry inverted gas jars."
      }
    ]
  },
  {
    "sourceId": "9.4-SA-34",
    "question": "Why is ammonia gas dried by passing over quicklime (CaO) and not over concentrated H2SO4, P2O5, or anhydrous CaCl2?",
    "subparts": [
      {
        "prompt": "Chemical reactions with acidic desiccants and complex formation",
        "answer": "Ammonia is a strong basic gas and chemically reacts with common acidic or coordinating desiccants:\n1. **With concentrated $\\mathrm{H_2SO_4}$:** Forms ammonium sulphate salt:\n   $$2\\mathrm{NH_3} + \\mathrm{H_2SO_4} \\rightarrow \\mathrm{(NH_4)_2SO_4}$$\n2. **With phosphorus pentoxide ($\\mathrm{P_2O_5}$):** Forms ammonium phosphate:\n   $$\\mathrm{P_2O_5} + 6\\mathrm{NH_3} + 3\\mathrm{H_2O} \\rightarrow 2\\mathrm{(NH_4)_3PO_4}$$\n3. **With anhydrous $\\mathrm{CaCl_2}$:** Forms an addition coordination complex:\n   $$\\mathrm{CaCl_2} + 8\\mathrm{NH_3} \\rightarrow \\mathrm{CaCl_2 \\cdot 8NH_3}$$\n\n**Quicklime ($\\mathrm{CaO}$):** Being a basic metal oxide, $\\mathrm{CaO}$ absorbs moisture without reacting with the basic ammonia gas, making it the ideal drying agent."
      }
    ]
  },
  {
    "sourceId": "9.4-SA-35",
    "question": "Explain the ammonia fountain experiment. What two important properties does it demonstrate?",
    "subparts": [
      {
        "prompt": "Observation and principles demonstrated",
        "answer": "A dry flask filled with ammonia gas is fitted with a jet tube connected to a trough of red litmus solution. When a few drops of water are introduced from a dropper, a large volume of ammonia dissolves instantly, creating a partial vacuum inside the flask. External atmospheric pressure drives the litmus solution vigorously up the tube, creating a spectacular **blue fountain** inside the flask.\n\n**Two Properties Demonstrated:**\n1. **Exceptional Solubility:** $1\\text{ volume}$ of water dissolves over $700\\text{ volumes}$ of ammonia at room temperature.\n2. **Alkaline Nature:** Dissolved ammonia forms hydroxide ions ($\\mathrm{NH_3 + H_2O \\rightleftharpoons NH_4^+ + OH^-}$), turning the red litmus blue."
      }
    ]
  },
  {
    "sourceId": "9.4-SA-36",
    "question": "How does ammonia react with Nessler\u2019s reagent? Write the reaction and formula of the product.",
    "subparts": [
      {
        "prompt": "Reaction and Iodide of Millon's base formula",
        "answer": "Nessler\u2019s reagent is an alkaline solution of potassium tetraiodomercurate(II), $\\mathrm{K_2[HgI_4] + KOH}$. When treated with ammonia or ammonium ions, it yields a distinctive **brown precipitate** (or yellow-brown colouration in trace amounts) of **iodide of Millon\u2019s base**:\n$$2\\mathrm{K_2[HgI_4]} + \\mathrm{NH_3} + 3\\mathrm{KOH} \\rightarrow \\mathrm{H_2N-Hg-O-Hg-I\\downarrow} + 7\\mathrm{KI} + 2\\mathrm{H_2O}$$\n$$\\text{Formula of Iodide of Millon's Base: } \\mathbf{[Hg_2N]I \\cdot H_2O}\\text{ or } \\mathbf{H_2N-Hg-O-Hg-I}$$"
      }
    ]
  },
  {
    "sourceId": "9.4-SA-37",
    "question": "Describe the industrial manufacture of nitric acid by Ostwald\u2019s process with chemical equations.",
    "subparts": [
      {
        "prompt": "Three sequential stages of Ostwald's process",
        "answer": "1. **Catalytic Oxidation of Ammonia:** Pure ammonia and air ($1:10$ volume ratio) pass over a platinum-rhodium gauze catalyst at $800^\\circ\\mathrm{C}$ and $5-9\\text{ atm}$:\n   $$4\\mathrm{NH_3(g)} + 5\\mathrm{O_2(g)} \\xrightarrow{\\mathrm{Pt/Rh},\\ 800^\\circ\\mathrm{C}} 4\\mathrm{NO(g)} + 6\\mathrm{H_2O(g)},\\quad \\Delta H = -905.5\\text{ kJ}$$\n2. **Oxidation of Nitric Oxide:** Cooled $\\mathrm{NO}$ reacts with excess oxygen in an oxidation chamber to form nitrogen dioxide:\n   $$2\\mathrm{NO(g)} + \\mathrm{O_2(g)} \\rightarrow 2\\mathrm{NO_2(g)},\\quad \\Delta H = -114\\text{ kJ}$$\n3. **Absorption of $\\mathrm{NO_2}$ in Water:** $\\mathrm{NO_2}$ is absorbed by downward spraying water in a quartz-packed absorption tower to produce aqueous nitric acid:\n   $$3\\mathrm{NO_2(g)} + \\mathrm{H_2O(l)} \\rightarrow 2\\mathrm{HNO_3(aq)} + \\mathrm{NO(g)}$$\n   The residual $\\mathrm{NO}$ is recycled back into the oxidation chamber."
      }
    ]
  },
  {
    "sourceId": "9.4-SA-38",
    "question": "How does dilute nitric acid and concentrated nitric acid react with copper metal?",
    "subparts": [
      {
        "prompt": "Action with dilute vs concentrated HNO3",
        "answer": "1. **With dilute $\\mathrm{HNO_3}$ ($30\\%$):** Copper reduces nitric acid to colourless **nitric oxide ($\\mathrm{NO}$)** gas:\n   $$3\\mathrm{Cu} + 8\\mathrm{HNO_3(dil)} \\rightarrow 3\\mathrm{Cu(NO_3)_2} + 4\\mathrm{H_2O} + 2\\mathrm{NO}\\uparrow$$\n2. **With concentrated $\\mathrm{HNO_3}$ ($68\\%$):** Copper reduces nitric acid to dense reddish-brown **nitrogen dioxide ($\\mathrm{NO_2}$)** gas:\n   $$\\mathrm{Cu} + 4\\mathrm{HNO_3(conc)} \\rightarrow \\mathrm{Cu(NO_3)_2} + 2\\mathrm{H_2O} + 2\\mathrm{NO_2}\\uparrow$$"
      }
    ]
  },
  {
    "sourceId": "9.4-SA-39",
    "question": "How does dilute nitric acid and concentrated nitric acid react with zinc metal?",
    "subparts": [
      {
        "prompt": "Action with dilute vs concentrated HNO3",
        "answer": "1. **With dilute $\\mathrm{HNO_3}$ ($20\\%$):** Zinc reduces nitric acid to **nitrous oxide ($\\mathrm{N_2O}$, laughing gas)**:\n   $$4\\mathrm{Zn} + 10\\mathrm{HNO_3(dil)} \\rightarrow 4\\mathrm{Zn(NO_3)_2} + 5\\mathrm{H_2O} + \\mathrm{N_2O}\\uparrow$$\n2. **With concentrated $\\mathrm{HNO_3}$:** Zinc reduces nitric acid to brown **nitrogen dioxide ($\\mathrm{NO_2}$)** gas:\n   $$\\mathrm{Zn} + 4\\mathrm{HNO_3(conc)} \\rightarrow \\mathrm{Zn(NO_3)_2} + 2\\mathrm{H_2O} + 2\\mathrm{NO_2}\\uparrow$$"
      }
    ]
  },
  {
    "sourceId": "9.4-SA-40",
    "question": "Why do iron and aluminium become passive when dipped in concentrated nitric acid?",
    "subparts": [
      {
        "prompt": "Protective oxide film formation",
        "answer": "When iron ($\\mathrm{Fe}$), aluminium ($\\mathrm{Al}$), or chromium ($\\mathrm{Cr}$) are dipped in concentrated nitric acid ($>68\\%$), they become chemically **passive** (unreactive).\n\n**Mechanism:**\nConcentrated $\\mathrm{HNO_3}$ is an extremely potent oxidizing agent. It instantly oxidizes the metal surface, forming an extremely thin, continuous, and non-porous protective oxide film (e.g., $\\mathrm{Fe_3O_4}$ or $\\mathrm{Al_2O_3}$) that completely coats the surface, preventing further contact between the metal and the acid."
      }
    ]
  },
  {
    "sourceId": "9.4-SA-41",
    "question": "What is aqua regia? How does it dissolve noble metals like gold and platinum?",
    "subparts": [
      {
        "prompt": "Composition and nascent chlorine dissolution",
        "answer": "Aqua regia is a freshly prepared fuming mixture of **$3\\text{ parts}$ concentrated hydrochloric acid ($\\mathrm{HCl}$)** and **$1\\text{ part}$ concentrated nitric acid ($\\mathrm{HNO_3}$)** by volume:\n$$3\\mathrm{HCl(conc)} + \\mathrm{HNO_3(conc)} \\rightarrow \\mathrm{NOCl} + 2\\mathrm{H_2O} + 2\\mathrm{[Cl]}\\quad (\\text{nascent chlorine})$$\n\n**Dissolution of Gold:**\nNascent chlorine attacks gold to form auric chloride, which complexes with excess $\\mathrm{HCl}$ to form soluble **tetrachloroauric(III) acid**:\n$$\\mathrm{Au} + 3\\mathrm{[Cl]} \\rightarrow \\mathrm{AuCl_3}$$\n$$\\mathrm{AuCl_3} + \\mathrm{HCl} \\rightarrow \\mathbf{H[AuCl_4]}\\quad \\text{(chloroauric acid)}$$\n*Overall Reaction:* $\\mathrm{Au + 4HCl + HNO_3 \\rightarrow H[AuCl_4] + NO + 2H_2O}$."
      }
    ]
  },
  {
    "sourceId": "9.4-SA-42",
    "question": "Describe the brown ring test for the detection of nitrate ion. Write the formula of the brown ring.",
    "subparts": [
      {
        "prompt": "Procedure, chemistry, and complex formula",
        "answer": "To an aqueous solution of the nitrate salt, freshly prepared iron(II) sulphate ($\\mathrm{FeSO_4}$) solution is added. The test tube is tilted, and concentrated $\\mathrm{H_2SO_4}$ is slowly poured down the inner side without shaking. A distinct **brown ring** forms at the interface between the two liquid layers.\n\n**Chemistry:**\n1. $\\mathrm{NO_3^- + 3Fe^{2+} + 4H^+ \\rightarrow 3Fe^{3+} + NO + 2H_2O}$\n2. $\\mathrm{[Fe(H_2O)_6]^{2+} + NO \\rightarrow [Fe(H_2O)_5(NO)]^{2+} + H_2O}$\n\n**Formula of Brown Ring:**\n$$\\mathbf{[Fe(H_2O)_5(NO)]SO_4}\\quad \\text{(Pentaaquanitrosyliron(I) sulphate)}$$"
      }
    ]
  },
  {
    "sourceId": "9.4-SA-43",
    "question": "Which metals liberate hydrogen gas when treated with very dilute nitric acid?",
    "subparts": [
      {
        "prompt": "Magnesium and manganese reactions",
        "answer": "Ordinary metals cannot displace hydrogen from nitric acid because $\\mathrm{HNO_3}$ oxidizes hydrogen into water. Only two strongly electropositive metals\u2014**magnesium ($\\mathrm{Mg}$)** and **manganese ($\\mathrm{Mn}$)**\u2014react with cold, very dilute ($1-2\\%$) nitric acid to liberate pure **hydrogen gas ($\\mathrm{H_2}$)**:\n$$\\mathrm{Mg(s)} + 2\\mathrm{HNO_3(cold, 1-2\\%)} \\rightarrow \\mathrm{Mg(NO_3)_2(aq)} + \\mathrm{H_2(g)}\\uparrow$$\n$$\\mathrm{Mn(s)} + 2\\mathrm{HNO_3(cold, 1-2\\%)} \\rightarrow \\mathrm{Mn(NO_3)_2(aq)} + \\mathrm{H_2(g)}\\uparrow$$"
      }
    ]
  },
  {
    "sourceId": "9.4-SA-44",
    "question": "What is laughing gas? How is it prepared in the laboratory?",
    "subparts": [
      {
        "prompt": "Preparation from ammonium nitrate",
        "answer": "Laughing gas is **dinitrogen monoxide** or nitrous oxide ($\\mathrm{N_2O}$).\n* **Preparation:** It is prepared in the laboratory by gently heating an equimolar dry mixture of **sodium nitrate ($\\mathrm{NaNO_3}$)** and **ammonium sulphate ($\\mathrm{(NH_4)_2SO_4}$)**:\n  $$2\\mathrm{NaNO_3} + \\mathrm{(NH_4)_2SO_4} \\xrightarrow{\\Delta} \\mathrm{Na_2SO_4} + 2\\mathbf{N_2O}\\uparrow + 4\\mathrm{H_2O}$$\n* Heating pure ammonium nitrate directly is avoided because it can decompose explosively above $250^\\circ\\mathrm{C}$."
      }
    ]
  },
  {
    "sourceId": "9.4-SA-45",
    "question": "Why does ammonia act as a Lewis base? Give two examples of complex formation.",
    "subparts": [
      {
        "prompt": "Lone pair electron donation and coordination complexes",
        "answer": "In the ammonia molecule ($\\mathrm{:NH_3}$), the central nitrogen atom has a non-bonding **lone pair of electrons** in an $\\mathrm{sp^3}$ hybrid orbital. Nitrogen donates this electron pair to electron-deficient transition metal cations to form stable coordination dative bonds, functioning as a Lewis base.\n\n**Examples:**\n1. **With copper(II) ions:** Forms deep-blue tetraamminecopper(II) ion:\n   $$\\mathrm{Cu^{2+}(aq)} + 4\\mathrm{NH_3(aq)} \\rightarrow \\mathbf{[Cu(NH_3)_4]^{2+}(aq)}$$\n2. **With silver(I) ions:** Dissolves silver chloride to form diamminesilver(I) ion:\n   $$\\mathrm{AgCl(s)} + 2\\mathrm{NH_3(aq)} \\rightarrow \\mathbf{[Ag(NH_3)_2]Cl(aq)}$$"
      }
    ]
  },
  {
    "sourceId": "9.5-SA-46",
    "question": "Why does fluorine show anomalous behavior compared to other halogens?",
    "subparts": [
      {
        "prompt": "Small size, electronegativity, and absence of d-orbitals",
        "answer": "Fluorine exhibits anomalous behavior due to:\n1. **Extremely small atomic size** ($r = 64\\text{ pm}$) and highest electronegativity ($4.0$).\n2. **Absence of vacant d-orbitals** in its valence shell ($n=2$), limiting fluorine strictly to an oxidation state of **$-1$** and maximum covalency of $1$.\n3. **Low $\\mathrm{F-F}$ bond dissociation energy** ($158.8\\text{ kJ mol}^{-1}$), caused by strong electrostatic repulsion between the compact non-bonding electron lone pairs on adjacent fluorine atoms."
      }
    ]
  },
  {
    "sourceId": "9.5-SA-47",
    "question": "Why is the electron gain enthalpy of chlorine more negative than that of fluorine?",
    "subparts": [
      {
        "prompt": "Compact 2p orbital vs spacious 3p orbital repulsion",
        "answer": "Fluorine has an electron gain enthalpy of **$-328\\text{ kJ mol}^{-1}$**, whereas chlorine has **$-349\\text{ kJ mol}^{-1}$** (more negative).\n* In fluorine, the incoming electron enters a very compact, small $2p$ subshell, experiencing severe **interelectronic repulsion** from the six other valence electrons.\n* In chlorine, the added electron enters the larger, more spacious $3p$ orbital where electron density is lower and interelectronic repulsions are minimal. The lower repulsion allows chlorine to release more energy upon electron capture."
      }
    ]
  },
  {
    "sourceId": "9.5-SA-48",
    "question": "How does chlorine react with cold dilute NaOH and hot concentrated NaOH?",
    "subparts": [
      {
        "prompt": "Disproportionation reactions",
        "answer": "Chlorine undergoes disproportionation with sodium hydroxide:\n1. **With cold and dilute $\\mathrm{NaOH}$ ($15^\\circ\\mathrm{C}$):** Forms sodium chloride and **sodium hypochlorite ($\\mathrm{NaOCl}$)**:\n   $$\\mathrm{Cl_2(g)} + 2\\mathrm{NaOH(cold, dil)} \\rightarrow \\mathrm{NaCl} + \\mathbf{NaOCl} + \\mathrm{H_2O}$$\n2. **With hot and concentrated $\\mathrm{NaOH}$ ($70-80^\\circ\\mathrm{C}$):** Forms sodium chloride and **sodium chlorate ($\\mathrm{NaClO_3}$)**:\n   $$3\\mathrm{Cl_2(g)} + 6\\mathrm{NaOH(hot, conc)} \\rightarrow 5\\mathrm{NaCl} + \\mathbf{NaClO_3} + 3\\mathrm{H_2O}$$"
      }
    ]
  },
  {
    "sourceId": "9.5-SA-49",
    "question": "What is bleaching powder? How is it manufactured by Hasenclever\u2019s process?",
    "subparts": [
      {
        "prompt": "Formula and Hasenclever plant process",
        "answer": "Bleaching powder is chemically **calcium hypochlorite chloride**, written as **$\\mathrm{CaOCl_2}$**.\n* **Hasenclever\u2019s Process:** Dry slaked lime ($\\mathrm{Ca(OH)_2}$) is fed through a series of cast-iron cylinders containing rotating archimedean screws, moving countercurrent to a stream of chlorine gas at $35-40^\\circ\\mathrm{C}$:\n  $$\\mathrm{Ca(OH)_2(s)} + \\mathrm{Cl_2(g)} \\xrightarrow{35-40^\\circ\\mathrm{C}} \\mathbf{CaOCl_2(s)} + \\mathrm{H_2O(l)}$$\n* *Temperature Control:* Temperature is kept below $40^\\circ\\mathrm{C}$ to avoid formation of inactive calcium chlorate ($\\mathrm{Ca(ClO_3)_2}$)."
      }
    ]
  },
  {
    "sourceId": "9.5-SA-50",
    "question": "Explain why the bleaching action of chlorine is permanent whereas that of sulphur dioxide is temporary.",
    "subparts": [
      {
        "prompt": "Oxidation vs reduction mechanism",
        "answer": "1. **Chlorine (Permanent Bleach by Oxidation):** In the presence of moisture, chlorine generates nascent oxygen:\n   $$\\mathrm{Cl_2 + H_2O \\rightarrow HCl + HOCl \\rightarrow 2HCl + [O]}$$\n   $$\\text{Coloured matter} + \\mathrm{[O]} \\rightarrow \\text{Colourless oxidized substance}$$\n   The chromophoric organic bonds are irreversibly oxidized. Atmospheric oxygen cannot reverse the reaction, so the bleach is **permanent**.\n2. **Sulphur Dioxide (Temporary Bleach by Reduction):** In the presence of moisture, $\\mathrm{SO_2}$ generates nascent hydrogen:\n   $$\\mathrm{SO_2 + 2H_2O \\rightarrow H_2SO_4 + 2[H]}$$\n   $$\\text{Coloured matter} + \\mathrm{2[H]} \\rightarrow \\text{Colourless reduced substance}$$\n   When exposed to atmospheric oxygen, the reduced colourless compound is gradually re-oxidized back to its coloured state, making the bleach **temporary**."
      }
    ]
  },
  {
    "sourceId": "9.5-SA-51",
    "question": "Why cannot HBr and HI be prepared by heating their metal salts with concentrated H2SO4?",
    "subparts": [
      {
        "prompt": "Oxidation of HBr and HI by H2SO4",
        "answer": "Concentrated sulphuric acid is a strong oxidizing agent. While it successfully displaces $\\mathrm{HCl}$ from chlorides without oxidation, $\\mathrm{HBr}$ and $\\mathrm{HI}$ are much stronger reducing agents:\n* $\\mathrm{H_2SO_4}$ oxidizes generated $\\mathrm{HBr}$ to reddish-brown bromine vapour:\n  $$2\\mathrm{NaBr} + 3\\mathrm{H_2SO_4} \\rightarrow 2\\mathrm{NaHSO_4} + \\mathrm{Br_2}\\uparrow + \\mathrm{SO_2} + 2\\mathrm{H_2O}$$\n* $\\mathrm{H_2SO_4}$ oxidizes generated $\\mathrm{HI}$ to violet iodine vapour:\n  $$2\\mathrm{NaI} + 3\\mathrm{H_2SO_4} \\rightarrow 2\\mathrm{NaHSO_4} + \\mathrm{I_2}\\uparrow + \\mathrm{SO_2} + 2\\mathrm{H_2O}$$\n**Safe Preparation:** $\\mathrm{HBr}$ and $\\mathrm{HI}$ are prepared using concentrated non-oxidizing **phosphoric acid ($\\mathrm{H_3PO_4}$)**:\n$$\\mathrm{NaBr + H_3PO_4 \\rightarrow NaH_2PO_4 + HBr}\\uparrow$$"
      }
    ]
  },
  {
    "sourceId": "9.5-SA-52",
    "question": "Arrange the hydrogen halides (HF, HCl, HBr, HI) in increasing order of acid strength and reducing power. Explain.",
    "subparts": [
      {
        "prompt": "Order of acid strength and reducing power",
        "answer": "1. **Order of Acid Strength:**\n   $$\\mathbf{HF < HCl < HBr < HI}$$\n   *Reason:* Acid strength depends on how easily the $\\mathrm{H-X}$ bond dissociates in aqueous solution. Down Group 17, halogen atomic radius increases ($\\mathrm{F < Cl < Br < I}$), bond length increases, and bond dissociation enthalpy decreases sharply ($\\mathrm{H-F}: 565\\text{ kJ mol}^{-1} \\rightarrow \\mathrm{H-I}: 297\\text{ kJ mol}^{-1}$). Hence, $\\mathrm{HI}$ ionizes most readily into $\\mathrm{H^+}$ and $\\mathrm{I^-}$.\n2. **Order of Reducing Power:**\n   $$\\mathbf{HF < HCl < HBr < HI}$$\n   *Reason:* Due to the lowest bond dissociation enthalpy and lowest ionization potential of $\\mathrm{I^-}$, $\\mathrm{HI}$ oxidizes most easily to $\\mathrm{I_2}$, making it the strongest reducing agent."
      }
    ]
  },
  {
    "sourceId": "9.5-SA-53",
    "question": "How do you distinguish between chloride (Cl-), bromide (Br-), and iodide (I-) using silver nitrate solution?",
    "subparts": [
      {
        "prompt": "Precipitate colours and ammonia solubility tests",
        "answer": "To an aqueous solution of the halide salt, dilute nitric acid followed by silver nitrate solution ($\\mathrm{AgNO_3}$) is added:\n1. **Chloride ($\\mathrm{Cl^-}$):** Forms a **curdy white precipitate** of $\\mathrm{AgCl}$, which is **readily soluble in dilute ammonium hydroxide** ($\\mathrm{NH_4OH}$):\n   $$\\mathrm{Ag^+ + Cl^- \\rightarrow AgCl\\downarrow}\\quad \\xrightarrow{\\mathrm{dil.\\ NH_4OH}} \\mathrm{[Ag(NH_3)_2]Cl(aq)}\\text{ (soluble)}$$\n2. **Bromide ($\\mathrm{Br^-}$):** Forms a **pale yellow precipitate** of $\\mathrm{AgBr}$, which is **sparingly soluble in dilute $\\mathrm{NH_4OH}$** but soluble in concentrated $\\mathrm{NH_4OH}$.\n3. **Iodide ($\\mathrm{I^-}$):** Forms a **bright yellow precipitate** of $\\mathrm{AgI}$, which is **completely insoluble even in concentrated ammonium hydroxide**."
      }
    ]
  },
  {
    "sourceId": "9.5-SA-54",
    "question": "What are interhalogen compounds? Give two examples and their geometric structures.",
    "subparts": [
      {
        "prompt": "Definition and structures",
        "answer": "Interhalogen compounds are binary covalent compounds formed between two different halogens, having general formula $\\mathrm{XX'_n}$ ($n = 1, 3, 5, 7$).\n\n**Examples:**\n1. **Chlorine Trifluoride ($\\mathrm{ClF_3}$):** $\\mathrm{sp^3d}$ hybridized with 3 bonding pairs and 2 lone pairs. Geometry is **T-shaped** (bond angle $\\sim 87.5^\\circ$).\n2. **Iodine Heptafluoride ($\\mathrm{IF_7}$):** $\\mathrm{sp^3d^3}$ hybridized with 7 bonding pairs and 0 lone pairs. Geometry is **pentagonal bipyramidal**\n\n**Geometric Structural Diagrams:**\n```\n   1. Chlorine Trifluoride (ClF₃, T-shaped):        2. Iodine Heptafluoride (IF₇, Pentagonal Bipyramidal):\n            F (axial)                                                  F (axial)\n            │                                                          │\n   :·· Cl ── F (equatorial)                                       F    │    F\n     ··     │                                                      \\  │  /\n            F (axial)                                               ── I ──  (5 equatorial F at 72°)\n      (Bond Angle ∠F-Cl-F ≈ 87.5°)                                 /  │  \\\n      (2 lone pairs in equatorial plane)                          F    │    F\n                                                                       │\n                                                                       F (axial, 90°)\n``` (angles $72^\\circ$ and $90^\\circ$)."
      }
    ]
  },
  {
    "sourceId": "9.5-SA-55",
    "question": "What is tincture of iodine? State its medicinal use.",
    "subparts": [
      {
        "prompt": "Composition and antiseptic application",
        "answer": "Tincture of iodine is an antiseptic solution composed of **$2-3\\%$ elemental iodine ($\\mathrm{I_2}$)** and potassium iodide ($\\mathrm{KI}$) dissolved in an **alcohol-water mixture** (typically $50\\%$ ethanol).\n* **Use:** It is applied topically to cuts and abrasions as an antiseptic and bactericide to disinfect wounds and prevent infection."
      }
    ]
  },
  {
    "sourceId": "9.6-SA-56",
    "question": "Explain why diamond is a hard electrical insulator while graphite is soft, slippery, and an electrical conductor.",
    "subparts": [
      {
        "prompt": "Hybridization, bonding network, and mobile pi electrons",
        "answer": "1. **Diamond:**\n   * Carbon atoms are **$\\mathrm{sp^3}$ hybridized**, each bonded tetrahedrally to four other carbons by strong, rigid $\\sigma$ bonds ($\\mathrm{C-C}$ length $154\\text{ pm}$) forming an interlocking 3D continuous covalent network. This immense rigidity makes diamond the hardest known natural mineral.\n   * All four valence electrons are locked in localized $\\sigma$ bonds; there are **no free delocalized electrons**, rendering diamond an electrical **insulator**.\n2. **Graphite:**\n   * Carbon atoms are **$\\mathrm{sp^2}$ hybridized**, forming 2D flat planar hexagonal sheets ($\\mathrm{C-C}$ length $141.5\\text{ pm}$). The layers are held together by weak **van der Waals forces** across a large interlayer gap of $340\\text{ pm}$. The sheets can easily slide over one another under shear stress, making graphite **soft, soapy, and a dry lubricant**.\n   * The fourth valence electron on each carbon occupies an unhybridized $2p_z$ orbital, forming a delocalized $\\pi$-electron system across each layer. These mobile electrons move freely under an electric field, making graphite an excellent **electrical conductor**."
      }
    ]
  },
  {
    "sourceId": "9.6-SA-57",
    "question": "What is Buckminsterfullerene (C60)? Describe its molecular structure.",
    "subparts": [
      {
        "prompt": "Buckyball geometry, rings, and hybridization",
        "answer": "Buckminsterfullerene ($\\mathrm{C_{60}}$) is a cage-like spherical allotrope of carbon named after architect Buckminster Fuller.\n* **Structure:** It is a **truncated icosahedron** composed of **$60$ carbon atoms** forming **$32$ faces**: exactly **$12$ five-membered pentagonal rings** and **$20$ six-membered hexagonal rings**.\n* **Isolated Pentagon Rule:** Six-membered rings can fuse with both hexagonal and pentagonal rings, but five-membered rings are fused exclusively to six-membered rings to minimize strain.\n* **Hybridization:** Each carbon is approximately $\\mathrm{sp^2}$ hybridized, possessing three $\\sigma$ bonds and a delocalized $\\pi$ electron system that gives aromatic character to the cage molecule.\n\n**Buckminsterfullerene (C₆₀) Cage Geometry Diagram:**\n```\n             ┌─────┐               • Total Atoms: 60 Carbon atoms (all sp² hybridized)\n           ╱         ╲             • Total Faces: 32 faces\n         ╱    (5)      ╲             - 12 Pentagonal rings (isolated, never touch each other)\n       ┌───────┬───────┐             - 20 Hexagonal rings (fused to pentagons and hexagons)\n       │  (6)  │  (6)  │           • Bond Lengths:\n       │       │       │             - C=C (6:6 ring fusion) = 138.3 pm (double bond character)\n       └───────┴───────┘             - C-C (6:5 ring fusion) = 145.3 pm (single bond character)\n         ╲    (5)      ╱           • Truncated Icosahedron: Soccer-ball spherical cage symmetry\n           ╲         ╱\n             └─────┘\n```"
      }
    ]
  },
  {
    "sourceId": "9.6-SA-58",
    "question": "How is carbon monoxide prepared in the laboratory by dehydration of formic acid?",
    "subparts": [
      {
        "prompt": "Dehydration reaction and apparatus",
        "answer": "In the laboratory, pure carbon monoxide is prepared by dehydrating **formic acid ($\\mathrm{HCOOH}$)** with warm concentrated sulphuric acid at $100^\\circ\\mathrm{C}$:\n$$\\mathrm{HCOOH(l)} \\xrightarrow[\\Delta]{\\text{conc.\\ }\\mathrm{H_2SO_4},\\ 100^\\circ\\mathrm{C}} \\mathbf{CO(g)}\\uparrow + \\mathrm{H_2O(l)}$$\nConcentrated $\\mathrm{H_2SO_4}$ acts as a powerful dehydrating agent, abstracting water molecules. The evolved gas is passed through a wash bottle containing $\\mathrm{NaOH}$ solution to remove any trace acid fumes and collected over water."
      }
    ]
  },
  {
    "sourceId": "9.6-SA-59",
    "question": "Explain the physiological toxicity of carbon monoxide gas.",
    "subparts": [
      {
        "prompt": "Carboxyhemoglobin formation and asphyxiation mechanism",
        "answer": "Carbon monoxide ($\\mathrm{CO}$) is a lethal respiratory poison:\n1. When inhaled, $\\mathrm{CO}$ binds to the iron(II) heme groups of hemoglobin with an affinity **$250-300\\text{ times}$ greater** than dioxygen ($\\mathrm{O_2}$):\n   $$\\mathrm{Hb + CO \\rightleftharpoons HbCO}\\quad \\text{(Carboxyhemoglobin)}$$\n2. The formation of stable carboxyhemoglobin drastically reduces the blood's oxygen-carrying capacity.\n3. Furthermore, the binding of $\\mathrm{CO}$ alters the allosteric conformation of hemoglobin, shifting the oxygen dissociation curve to the left and preventing the remaining oxyhemoglobin from releasing its bound oxygen to tissues.\n4. Cellular respiration ceases, leading to tissue hypoxia, dizziness, unconsciousness, and death from cellular asphyxiation."
      }
    ]
  },
  {
    "sourceId": "9.6-SA-60",
    "question": "How does carbon monoxide act as a reducing agent in metallurgy? Give two examples.",
    "subparts": [
      {
        "prompt": "Blast furnace reduction and copper oxide reduction",
        "answer": "Carbon monoxide has a strong affinity for oxygen at elevated temperatures, oxidizing to stable $\\mathrm{CO_2}$:\n1. **Reduction of iron(III) oxide in blast furnace:**\n   $$\\mathrm{Fe_2O_3(s)} + 3\\mathrm{CO(g)} \\xrightarrow{600-800^\\circ\\mathrm{C}} 2\\mathrm{Fe(l)} + 3\\mathrm{CO_2(g)}$$\n2. **Reduction of black copper(II) oxide to red copper:**\n   $$\\mathrm{CuO(s, black)} + \\mathrm{CO(g)} \\xrightarrow{\\Delta} \\mathrm{Cu(s, red)} + \\mathrm{CO_2(g)}$$"
      }
    ]
  },
  {
    "sourceId": "9.6-SA-61",
    "question": "Describe the Mond process for the refining of nickel using carbon monoxide.",
    "subparts": [
      {
        "prompt": "Volatilization and thermal decomposition stages",
        "answer": "The Mond process refines impure nickel based on reversible carbonyl formation:\n1. **Volatilization (50\u201360\u00b0C):** Impure nickel reacts with carbon monoxide gas to form volatile **nickel tetracarbonyl**, leaving solid impurities behind:\n   $$\\mathrm{Ni(impure, s)} + 4\\mathrm{CO(g)} \\xrightarrow{50-60^\\circ\\mathrm{C}} \\mathbf{Ni(CO)_4(g)}\\uparrow$$\n2. **Thermal Decomposition (200\u2013230\u00b0C):** The gaseous carbonyl is heated to higher temperatures, decomposing to deposit $99.9\\%$ pure metallic nickel and recycling carbon monoxide:\n   $$\\mathrm{Ni(CO)_4(g)} \\xrightarrow{200-230^\\circ\\mathrm{C}} \\mathbf{Ni(pure, s)} + 4\\mathrm{CO(g)}\\uparrow$$"
      }
    ]
  },
  {
    "sourceId": "9.6-SA-62",
    "question": "What happens when carbon dioxide gas is passed through lime water: (a) for a short time, and (b) in excess?",
    "subparts": [
      {
        "prompt": "Milkiness formation and subsequent dissolution",
        "answer": "1. **Passed for a short time:** Lime water ($\\mathrm{Ca(OH)_2}$) turns **milky or turbid** due to the formation of an insoluble white precipitate of calcium carbonate:\n   $$\\mathrm{Ca(OH)_2(aq)} + \\mathrm{CO_2(g)} \\rightarrow \\mathbf{CaCO_3\\downarrow(s, white\\ ppt)} + \\mathrm{H_2O(l)}$$\n2. **Passed in excess:** The milky turbidity completely **clears and disappears**, yielding a colourless solution due to the conversion of insoluble $\\mathrm{CaCO_3}$ into soluble **calcium hydrogen carbonate (bicarbonate)**:\n   $$\\mathrm{CaCO_3(s)} + \\mathrm{H_2O(l)} + \\mathrm{CO_2(excess, g)} \\rightarrow \\mathbf{Ca(HCO_3)_2(aq)}\\text{ (soluble)}$$"
      }
    ]
  },
  {
    "sourceId": "9.6-SA-63",
    "question": "Explain the greenhouse effect and the role of carbon dioxide in global warming.",
    "subparts": [
      {
        "prompt": "Infrared absorption and heat trapping",
        "answer": "Solar radiation warms the earth's surface, which re-emits this thermal energy as **long-wavelength infrared (IR) radiation**.\n* Carbon dioxide molecules possess vibrational modes that absorb infrared radiation ($4.26\\ \\mu\\mathrm{m}$ and $14.99\\ \\mu\\mathrm{m}$), trapping thermal photons and re-radiating them back toward the earth's surface.\n* Elevated atmospheric $\\mathrm{CO_2}$ levels amplify this natural greenhouse blanket, causing global warming, rising sea levels, and climate disruption."
      }
    ]
  },
  {
    "sourceId": "9.6-SA-64",
    "question": "What is dry ice? Mention two unique properties and two applications.",
    "subparts": [
      {
        "prompt": "Definition, properties, and applications",
        "answer": "Dry ice is **solid carbon dioxide ($\\mathrm{CO_2}$)**.\n\n**Unique Properties:**\n1. It **sublimes directly** from solid to gas at standard pressure without melting into liquid at **$-78.5^\\circ\\mathrm{C}$ ($194.65\\text{ K}$)**.\n2. High latent heat of sublimation ($571\\text{ kJ kg}^{-1}$).\n\n**Applications:**\n1. Used as an industrial refrigerant for preserving biological samples, vaccines, and frozen food during transit.\n2. Used in cloud seeding for artificial rain and in theatrical fog effects."
      }
    ]
  },
  {
    "sourceId": "9.6-SA-65",
    "question": "What is water gas and producer gas? Write their compositions and industrial significance.",
    "subparts": [
      {
        "prompt": "Compositions and industrial uses",
        "answer": "1. **Water Gas (Synthesis Gas):** An equimolar fuel gas mixture of carbon monoxide and hydrogen:\n   $$\\mathrm{C(coke, red\\ hot)} + \\mathrm{H_2O(steam)} \\xrightarrow{1000-1400^\\circ\\mathrm{C}} \\mathbf{CO + H_2}\\quad (\\Delta H = +131\\text{ kJ})$$\n   Calorific value: $\\sim 13,000\\text{ kJ m}^{-3}$. Used for industrial hydrogen production and methanol synthesis.\n2. **Producer Gas:** A mixture of carbon monoxide and nitrogen:\n   $$2\\mathrm{C(coke)} + \\mathrm{O_2} + 4\\mathrm{N_2(air)} \\xrightarrow{1100^\\circ\\mathrm{C}} \\mathbf{2CO + 4N_2}\\quad (\\sim 33\\%\\ \\mathrm{CO}, 64\\%\\ \\mathrm{N_2})$$\n   Calorific value: $\\sim 5,000\\text{ kJ m}^{-3}$. Cheap industrial fuel for heating metallurgical and glass furnaces."
      }
    ]
  },
  {
    "sourceId": "9.7-SA-66",
    "question": "Compare white phosphorus and red phosphorus with respect to structure, stability, and chemical reactivity.",
    "subparts": [
      {
        "prompt": "Structure, bond strain, and comparative properties",
        "answer": "1. **White Phosphorus ($\\mathrm{P_4}$):**\n   * Discrete tetrahedral $\\mathrm{P_4}$ molecules with internal $\\angle\\mathrm{P-P-P} = 60^\\circ$. This creates severe **angular ring strain** in the cage.\n   * Chemically unstable, highly reactive, ignites spontaneously in air at $30-35^\\circ\\mathrm{C}$ (stored under water).\n   * Highly poisonous, soluble in $\\mathrm{CS_2}$, exhibits chemiluminescence in the dark.\n2. **Red Phosphorus:**\n   * Polymeric chains of $\\mathrm{P_4}$ tetrahedra linked by covalent $\\mathrm{P-P}$ bonds.\n   * The release of angular strain makes it thermodynamically stable and chemically unreactive; ignition temperature is $260^\\circ\\mathrm{C}$.\n   * Non-poisonous, insoluble in both water and $\\mathrm{CS_2}$, does not glow in the dark.\n\n**Allotropic Structural Comparison Diagram:**\n```\n   1. White Phosphorus (Discrete P₄ Tetrahedron):     2. Red Phosphorus (Polymeric Chain):\n                 P                                           P             P\n               ╱ │ ╲                                       ╱ │ ╲         ╱ │ ╲\n             ╱   │   ╲                                   ╱   │   ╲     ╱   │   ╲\n           P ────┼──── P                                P ───┼──── P ─ P ───┼──── P\n            ╲    │    ╱                                  ╲   │   ╱      ╲   │   ╱\n              ╲  │  ╱                                      ╲ │ ╱          ╲ │ ╱\n                 P                                           P              P\n        (∠P-P-P = 60°, Severe Angular Strain)           (Relieved Strain, Non-toxic, High Stability)\n```"
      }
    ]
  },
  {
    "sourceId": "9.7-SA-67",
    "question": "How is phosphine (PH3) gas prepared in the laboratory? Why is an inert atmosphere required?",
    "subparts": [
      {
        "prompt": "Reaction and inert atmosphere necessity",
        "answer": "In the laboratory, phosphine gas is prepared by heating **white phosphorus** with a concentrated solution of **sodium hydroxide ($30-40\\%\\ \\mathrm{NaOH}$)** in an **inert atmosphere of $\\mathrm{CO_2}$ or coal gas**:\n$$\\mathbf{P_4(s)} + 3\\mathrm{NaOH(aq)} + 3\\mathrm{H_2O(l)} \\xrightarrow{\\mathrm{CO_2\\ atm},\\ \\Delta} 3\\mathbf{NaH_2PO_2(aq)} + \\mathbf{PH_3(g)}\\uparrow$$\n\n**Need for Inert Atmosphere:**\nPure phosphine is non-inflammable, but the laboratory product contains traces of volatile **diphosphine ($\\mathrm{P_2H_4}$)** or $\\mathrm{P_4}$ vapour. In the presence of atmospheric oxygen, diphosphine ignites spontaneously, causing dangerous explosions inside the apparatus. Displacing air with $\\mathrm{CO_2}$ eliminates oxygen and prevents explosive flashes."
      }
    ]
  },
  {
    "sourceId": "9.7-SA-68",
    "question": "Why does impure phosphine burn spontaneously on contact with air forming vortex rings?",
    "subparts": [
      {
        "prompt": "Diphosphine impurity and vortex ring formation",
        "answer": "When impure phosphine bubbles emerge from the water delivery tube into open air, each bubble catches fire spontaneously, forming an expanding, swirling white ring of smoke known as a **vortex ring**:\n1. The trace impurity **diphosphine ($\\mathrm{P_2H_4}$)** ignites spontaneously upon contact with atmospheric oxygen:\n   $$\\mathrm{2P_2H_4 + 7O_2 \\rightarrow 2P_2O_5 + 4H_2O}$$\n2. The heat produced immediately ignites the bulk phosphine:\n   $$2\\mathrm{PH_3} + 4\\mathrm{O_2} \\rightarrow \\mathbf{P_4O_{10}} + 3\\mathrm{H_2O}$$\n3. The fine micro-particles of solid phosphorus pentoxide ($\\mathrm{P_4O_{10}}$) and phosphoric acid mist form rotating toroidal smoke rings (vortex rings)."
      }
    ]
  },
  {
    "sourceId": "9.7-SA-69",
    "question": "Explain the working of Holme\u2019s signals using calcium carbide and calcium phosphide.",
    "subparts": [
      {
        "prompt": "Chemical reactions at sea and luminous flare mechanism",
        "answer": "Holme\u2019s signals are maritime distress flares used to guide rescue ships at sea:\n* Perforated metal canisters containing an intimate mixture of **calcium carbide ($\\mathrm{CaC_2}$)** and **calcium phosphide ($\\mathrm{Ca_3P_2}$)** are thrown into seawater.\n* Water enters the canisters and reacts rapidly:\n  1. $\\mathrm{Ca_3P_2 + 6H_2O \\rightarrow 3Ca(OH)_2 + 2PH_3\\uparrow}$ (accompanied by traces of $\\mathrm{P_2H_4}$)\n  2. $\\mathrm{CaC_2 + 2H_2O \\rightarrow Ca(OH)_2 + C_2H_2\\uparrow}$ (acetylene gas)\n* The spontaneously inflammable diphosphine immediately catches fire in air, which in turn ignites the highly luminous burning acetylene ($\\mathrm{C_2H_2 + O_2 \\rightarrow 2CO_2 + H_2O + light}$). This creates a brilliant, persistent flaming beacon accompanied by dense white smoke visible over great maritime distances."
      }
    ]
  },
  {
    "sourceId": "9.7-SA-70",
    "question": "Why does phosphine act as a weaker base than ammonia?",
    "subparts": [
      {
        "prompt": "Atomic size, electronegativity, and lone pair s-character",
        "answer": "Both ammonia ($\\mathrm{:NH_3}$) and phosphine ($\\mathrm{:PH_3}$) possess one lone pair of electrons on the central atom. However, $\\mathrm{PH_3}$ is a substantially weaker base ($pK_b \\approx 27$) than $\\mathrm{NH_3}$ ($pK_b = 4.75$) because:\n1. **Larger Atomic Size:** Phosphorus ($r = 110\\text{ pm}$) is larger than nitrogen ($r = 75\\text{ pm}$), spreading the lone pair over a greater volume and resulting in lower electron charge density.\n2. **Lower Electronegativity:** Phosphorus ($2.19$) is less electronegative than nitrogen ($3.04$).\n3. **Drago's Rule:** The $\\angle\\mathrm{H-P-H}$ bond angle in $\\mathrm{PH_3}$ is $93.5^\\circ$, indicating that the $\\mathrm{P-H}$ bonds are formed almost entirely by pure $p$-orbitals. Consequently, the lone pair on phosphorus resides in an almost pure **$3s$ orbital**, held tightly by the nucleus with high $s$-character, making it reluctant to coordinate with a proton ($\\mathrm{H^+}$)."
      }
    ]
  },
  {
    "sourceId": "9.8-SA-71",
    "question": "Distinguish between rhombic sulphur (alpha-sulphur) and monoclinic sulphur (beta-sulphur). What is their transition temperature?",
    "subparts": [
      {
        "prompt": "Crystal shapes, stability ranges, and transition temperature",
        "answer": "1. **Rhombic Sulphur ($\\alpha$-sulphur):**\n   * Forms octahedral, bright yellow crystals.\n   * Thermodynamically stable below **$95.6^\\circ\\mathrm{C}$ ($368.8\\text{ K}$)**.\n   * Density $= 2.07\\text{ g cm}^{-3}$, melting point $= 112.8^\\circ\\mathrm{C}$. Soluble in carbon disulphide ($\\mathrm{CS_2}$).\n2. **Monoclinic Sulphur ($\\beta$-sulphur):**\n   * Forms long, needle-shaped prismatic, pale yellow crystals.\n   * Thermodynamically stable above **$95.6^\\circ\\mathrm{C}$** up to its melting point of **$119.2^\\circ\\mathrm{C}$**.\n   * Density $= 1.98\\text{ g cm}^{-3}$, soluble in $\\mathrm{CS_2}$.\n\n**Transition Temperature:**\nAt **$95.6^\\circ\\mathrm{C}$ ($368.8\\text{ K}$)**, both rhombic and monoclinic forms coexist in reversible thermodynamic equilibrium ($\\alpha\\text{-S} \\rightleftharpoons \\beta\\text{-S}$)."
      }
    ]
  },
  {
    "sourceId": "9.8-SA-72",
    "question": "Explain the working principle of Kipp\u2019s apparatus for the preparation of hydrogen sulphide gas.",
    "subparts": [
      {
        "prompt": "Intermittent gas generation mechanism and pressure equalization",
        "answer": "Kipp\u2019s apparatus delivers an **intermittent supply of gas** on demand without wasting reagents:\n* **Reagents:** Solid sticks of ferrous sulphide ($\\mathrm{FeS}$) are placed in the central middle bulb ($B$), and dilute sulphuric acid ($\\mathrm{dil.\\ H_2SO_4}$) is poured into the upper bulb ($A$), flowing down through the central stem into the lower bulb ($C$).\n* **When tap is opened:** The acid rises from bulb $C$ into middle bulb $B$, contacting $\\mathrm{FeS}$ sticks. Reaction occurs immediately, generating $\\mathrm{H_2S}$ gas:\n  $$\\mathrm{FeS(s) + H_2SO_4(aq) \\rightarrow FeSO_4(aq) + H_2S(g)}\\uparrow$$\n* **When tap is closed:** $\\mathrm{H_2S}$ cannot escape. Its increasing pressure inside bulb $B$ depresses the acid level down into bulb $C$ and forces it up the stem into upper reservoir $A$. The acid separates completely from the solid $\\mathrm{FeS}$, instantly halting further reaction and gas production.\n\n**Kipp\'s Apparatus Working Schematic:**\n```\n               ┌─────────┐\n               │ Bulb A  │  ◄── Thistle funnel reservoir (Dilute H₂SO₄)\n               └────┬────┘\n                    │\n        ┌───────────┴───────────┐\n        │        Bulb B         │  ◄── Stopcock Tap (H₂S gas exit)\n        │   [ FeS Lumps (s) ]   │  ◄── Acid contacts FeS when tap open\n        └───────────┬───────────┘\n                    │ Central Stem\n        ┌───────────┴───────────┐\n        │        Bulb C         │  ◄── Bottom acid reservoir\n        └───────────────────────┘\n   • Tap Open: Acid rises C ──► B; FeS + H₂SO₄ ──► FeSO₄ + H₂S↑\n   • Tap Closed: H₂S gas pressure forces acid B ──► C ──► A (Reaction stops instantly)\n```"
      }
    ]
  },
  {
    "sourceId": "9.8-SA-73",
    "question": "Why is H2S passed in acidic medium for Group II cations and in alkaline medium for Group IIIB cations in qualitative analysis?",
    "subparts": [
      {
        "prompt": "Common ion effect and solubility product (Ksp) regulation",
        "answer": "Hydrogen sulphide is a weak diprotic acid: $\\mathrm{H_2S \\rightleftharpoons 2H^+ + S^{2-}}$.\n1. **Group II Cations ($\\mathrm{Cu^{2+}, Pb^{2+}, Bi^{3+}, Cd^{2+}}$):**\n   * In Group II, $\\mathrm{H_2S}$ is passed in the presence of **dilute $\\mathrm{HCl}$**.\n   * $\\mathrm{HCl}$ strongly ionizes ($\\mathrm{HCl \\rightarrow H^+ + Cl^-}$). The high concentration of $\\mathrm{H^+}$ exerts a **common ion effect**, driving $\\mathrm{H_2S}$ ionization backwards and drastically suppressing $[S^{2-}]$.\n   * However, Group II sulphides have extremely small solubility products ($K_{sp}$ of $\\mathrm{CuS} = 6.3\\times 10^{-36}$). Even this tiny $[S^{2-}]$ exceeds their $K_{sp}$, causing them to precipitate while leaving Group IIIB cations in solution.\n2. **Group IIIB Cations ($\\mathrm{Zn^{2+}, Ni^{2+}, Co^{2+}, Mn^{2+}}$):**\n   * In Group IIIB, $\\mathrm{H_2S}$ is passed in an **alkaline medium of $\\mathrm{NH_4Cl + NH_4OH}$**.\n   * $\\mathrm{OH^-}$ ions react with $\\mathrm{H^+}$ from $\\mathrm{H_2S}$ to form unionized water ($\\mathrm{H^+ + OH^- \\rightarrow H_2O}$), shifting the equilibrium far to the right and dramatically increasing $[S^{2-}]$.\n   * Group IIIB sulphides have higher $K_{sp}$ ($K_{sp}$ of $\\mathrm{ZnS} = 1.6\\times 10^{-24}$) and require this high $[S^{2-}]$ to exceed their solubility products."
      }
    ]
  },
  {
    "sourceId": "9.8-SA-74",
    "question": "Why is SO3 absorbed in 98% concentrated sulphuric acid instead of water during the Contact Process?",
    "subparts": [
      {
        "prompt": "Acid mist formation and oleum production",
        "answer": "In the Contact Process, sulphur trioxide ($\\mathrm{SO_3}$) is absorbed in **$98\\%$ concentrated sulphuric acid** to produce **oleum ($\\mathrm{H_2S_2O_7}$)**:\n$$\\mathrm{SO_3(g)} + \\mathrm{H_2SO_4(98\\%)} \\rightarrow \\mathbf{H_2S_2O_7(l)}\\quad (\\text{oleum / pyrosulphuric acid})$$\n\n**Why not water?**\nThe direct dissolution of $\\mathrm{SO_3}$ in water ($\\mathrm{SO_3 + H_2O \\rightarrow H_2SO_4}$) is extraordinarily exothermic ($\\Delta H = -130\\text{ kJ mol}^{-1}$). The enormous heat generated instantly vaporizes the liquid into a dense, fine fog or aerosol of tiny sulphuric acid droplets (**acid mist**) that resists condensation in condensers and escapes into the atmosphere, causing severe industrial damage and low acid yield. Oleum absorbs $\\mathrm{SO_3}$ quietly and is subsequently diluted with calculated quantities of water."
      }
    ]
  },
  {
    "sourceId": "9.8-SA-75",
    "question": "Illustrate the dehydrating and oxidizing properties of concentrated sulphuric acid with two reactions each.",
    "subparts": [
      {
        "prompt": "Dehydrating action on sucrose and formic acid",
        "answer": "Concentrated $\\mathrm{H_2SO_4}$ has an immense affinity for water:\n1. **Charring of cane sugar (sucrose):** It strips hydrogen and oxygen as water, leaving a black spongy mass of carbon:\n   $$\\mathrm{C_{12}H_{22}O_{11}(s)} \\xrightarrow{\\mathrm{conc.\\ H_2SO_4}} \\mathbf{12C(s)} + 11\\mathrm{H_2O}\\quad (\\text{sugar charring})$$\n2. **Dehydration of oxalic acid:**\n   $$\\mathrm{H_2C_2O_4} \\xrightarrow{\\mathrm{conc.\\ H_2SO_4}} \\mathrm{CO}\\uparrow + \\mathrm{CO_2}\\uparrow + \\mathrm{H_2O}$$"
      },
      {
        "prompt": "Oxidizing action on carbon and copper",
        "answer": "Hot concentrated $\\mathrm{H_2SO_4}$ decomposes to yield nascent oxygen ($\\mathrm{H_2SO_4 \\rightarrow H_2O + SO_2 + [O]}$):\n1. **Oxidation of carbon:**\n   $$\\mathrm{C} + 2\\mathrm{H_2SO_4(conc)} \\xrightarrow{\\Delta} \\mathrm{CO_2}\\uparrow + 2\\mathrm{SO_2}\\uparrow + 2\\mathrm{H_2O}$$\n2. **Oxidation of copper:**\n   $$\\mathrm{Cu} + 2\\mathrm{H_2SO_4(conc)} \\xrightarrow{\\Delta} \\mathrm{CuSO_4} + \\mathrm{SO_2}\\uparrow + 2\\mathrm{H_2O}$$"
      }
    ]
  },
  {
    "sourceId": "9.8-SA-76",
    "question": "What is hypo (Na2S2O3 . 5H2O)? Why is it used as a fixing agent in photography?",
    "subparts": [
      {
        "prompt": "Definition, complexation reaction, and fixing mechanism",
        "answer": "Hypo is crystalline **sodium thiosulphate pentahydrate ($\\mathrm{Na_2S_2O_3 \\cdot 5H_2O}$)**.\n\n**Role as Photographic Fixer:**\nDuring photographic development of exposed film, unexposed silver bromide ($\\mathrm{AgBr}$) remains sensitive to light. If left on the film, it would darken and ruin the negative. When treated with hypo solution, hypo selectively converts insoluble silver bromide into a stable, soluble coordination complex that washes away completely with water:\n$$\\mathrm{AgBr(s)} + 2\\mathrm{Na_2S_2O_3(aq)} \\rightarrow \\mathbf{Na_3[Ag(S_2O_3)_2](aq)} + \\mathrm{NaBr(aq)}$$\n*Complex name:* Sodium bis(thiosulphato)argentate(I). This process fixes the permanent photographic image."
      }
    ]
  },
  {
    "sourceId": "9.8-SA-77",
    "question": "How does sodium thiosulphate react with iodine in volumetric analysis? Write the balanced equation.",
    "subparts": [
      {
        "prompt": "Iodometric titration and tetrathionate formation",
        "answer": "Sodium thiosulphate reacts quantitatively with elemental iodine in iodometric titrations, reducing iodine to colourless iodide while being oxidized to **sodium tetrathionate ($\\mathrm{Na_2S_4O_6}$)**:\n$$2\\mathrm{Na_2S_2O_3(aq)} + \\mathrm{I_2(aq)} \\rightarrow \\mathbf{Na_2S_4O_6(aq)} + 2\\mathrm{NaI(aq)}$$\n*Ionic equation:* $2\\mathrm{S_2O_3^{2-}} + \\mathrm{I_2} \\rightarrow \\mathrm{S_4O_6^{2-}} + 2\\mathrm{I^-}$.\nFreshly prepared starch solution is added near the endpoint; the blue colour vanishes sharply to colourless when all iodine has reacted."
      }
    ]
  }
];

export const CHEMISTRY_UNIT9_LONG: ChemistryUnit9Question[] = [
  {
    "sourceId": "9.1-LA-1",
    "question": "Discuss the anomalous position of hydrogen in the periodic table. Justify its placement with Group 1 alkali metals and Group 17 halogens, and explain why its position remains controversial.",
    "subparts": [
      {
        "prompt": "Electronic configuration and alkali metal resemblances",
        "answer": "Hydrogen is the first element ($Z=1$) with electronic configuration $1s^1$.\n1. **Resemblance to Alkali Metals (Group 1):**\n   * It has one valence electron ($1s^1$), resembling the outer $ns^1$ shell of $\\mathrm{Li, Na, K}$.\n   * It forms a unipositive ion ($\\mathrm{H^+}$) by loss of an electron: $\\mathrm{H \\rightarrow H^+ + e^-}$.\n   * It forms stable binary halides ($\\mathrm{HCl}$), oxides ($\\mathrm{H_2O}$), and sulphides ($\\mathrm{H_2S}$), isostructural to $\\mathrm{NaCl, Na_2O, Na_2S}$.\n   * It acts as a reducing agent at elevated temperatures: $\\mathrm{CuO + H_2 \\rightarrow Cu + H_2O}$."
      },
      {
        "prompt": "Resemblance to Halogens (Group 17) and differences from both",
        "answer": "2. **Resemblance to Halogens (Group 17):**\n   * It requires one electron to attain the noble gas configuration of helium ($1s^2$), matching the halogen requirement of one electron for an octet.\n   * It gains an electron to form a uninegative hydride ion ($\\mathrm{H^-}$), resembling halide ions ($\\mathrm{X^-}$) in saline hydrides ($\\mathrm{NaH, CaH_2}$).\n   * It forms a diatomic covalent gas ($\\mathrm{H_2}$) with high ionization enthalpy ($1312\\text{ kJ mol}^{-1}$).\n3. **Differences from Both Groups:**\n   * Unlike alkali metal cations, a bare $\\mathrm{H^+}$ proton is extremely tiny ($r \\approx 1.5\\times 10^{-3}\\text{ pm}$) with immense charge density; it cannot exist free and always associates into $\\mathrm{H_3O^+}$.\n   * Unlike halogens, hydrogen has no unshared electron lone pairs, does not form oxoacids, and its hydride ion is far less stable than halide ions.\n*Conclusion:* Because hydrogen exhibits dual characteristics, modern periodic tables place hydrogen centrally at the top of the table as an independent element."
      }
    ]
  },
  {
    "sourceId": "9.1-LA-2",
    "question": "What are isotopes of hydrogen? Describe the comparative physical and chemical properties of protium, deuterium, and tritium, and explain the isotopic effect.",
    "subparts": [
      {
        "prompt": "Nuclear structures and comparative physical properties",
        "answer": "Hydrogen exists in three isotopic forms:\n1. **Protium ($\\mathrm{^{1}_{1}H}$):** $1\\text{ p}, 0\\text{ n}, 1\\text{ e}^-$; mass $= 1.0078\\text{ amu}$; abundance $= 99.986\\%$.\n2. **Deuterium ($\\mathrm{^{2}_{1}H}$ or $\\mathrm{D}$):** $1\\text{ p}, 1\\text{ n}, 1\\text{ e}^-$; mass $= 2.0141\\text{ amu}$; abundance $= 0.014\\%$.\n3. **Tritium ($\\mathrm{^{3}_{1}H}$ or $\\mathrm{T}$):** $1\\text{ p}, 2\\text{ n}, 1\\text{ e}^-$; mass $= 3.0160\\text{ amu}$; radioactive $\\beta^-$ emitter ($t_{1/2} = 12.33\\text{ yr}$).\n\n**Physical Differences:**\nDue to mass differences (mass ratio $1:2:3$), deuterium and tritium have higher melting points ($\\mathrm{H_2}: 13.96\\text{ K}, \\mathrm{D_2}: 18.73\\text{ K}$), higher boiling points ($\\mathrm{H_2}: 20.39\\text{ K}, \\mathrm{D_2}: 23.67\\text{ K}$), higher densities, and higher heats of vaporization and dissociation enthalpies ($\\mathrm{H-H}: 435.8\\text{ kJ mol}^{-1}, \\mathrm{D-D}: 443.5\\text{ kJ mol}^{-1}$)."
      },
      {
        "prompt": "Isotopic effect and reaction kinetics",
        "answer": "Because all three isotopes have identical nuclear charge ($+1$) and electronic configuration ($1s^1$), their qualitative chemical reactions are identical. However, their reaction rates and equilibrium constants differ significantly\u2014a phenomenon known as the **kinetic isotopic effect**.\n* The heavier $\\mathrm{D-D}$ and $\\mathrm{O-D}$ bonds have lower zero-point vibrational energies, requiring higher activation energy for cleavage.\n* Reactions involving $\\mathrm{H_2}$ are typically **$6\\text{ to }10\\text{ times}$ faster** than the corresponding reactions involving $\\mathrm{D_2}$. This kinetic rate disparity forms the basis of heavy water separation by electrolysis."
      }
    ]
  },
  {
    "sourceId": "9.1-LA-3",
    "question": "Describe the manufacture of heavy water (D2O) by Taylor and Eyring's exhaustive electrolytic method. Detail the cell construction, stages, and reactions.",
    "subparts": [
      {
        "prompt": "Electrolytic principle and cell construction",
        "answer": "Heavy water is manufactured by the **multi-stage exhaustive electrolysis of alkaline water**:\n* **Apparatus:** Cylindrical steel cells act as cathodes, while perforated nickel sheets suspended inside act as anodes.\n* **Electrolyte:** Water containing $\\sim 0.5\\%\\ \\mathrm{NaOH}$ or $\\mathrm{Ba(OH)_2}$ to enhance conductivity.\n* **Separation Mechanism:** Protium ions discharge at the cathode much faster than deuterium ions (discharge potential difference and lighter mass of $\\mathrm{H^+}$). Thus, ordinary hydrogen gas ($\\sim 99.99\\%\\ \\mathrm{H_2}$) evolves at the cathode, while the residual liquid becomes progressively enriched in $\\mathrm{D_2O}$."
      },
      {
        "prompt": "Stages of concentration and chemical equations",
        "answer": "The process is carried out in sequential stages:\n* **Stage 1 to 4:** Thousands of litres of water are electrolyzed until reduced to $\\sim 1/10$ volume per stage. The evolved $\\mathrm{H_2}$ gas from later stages contains appreciable deuterium and is burned with oxygen to return to earlier stages.\n* **Final Stage:** The enriched liquid ($\\sim 60\\%\\ \\mathrm{D_2O}$) is neutralized with $\\mathrm{CO_2}$ to precipitate sodium carbonate and distilled to yield **$99.8\\%$ pure heavy water**.\n\n*Key Electrolytic Reactions:*\n$$\\text{Cathode: } 2\\mathrm{H^+ + 2e^- \\rightarrow H_2\\uparrow}\\quad (\\text{faster than } 2\\mathrm{D^+ + 2e^- \\rightarrow D_2\\uparrow})$$\n$$\\text{Anode: } 4\\mathrm{OH^- \\rightarrow 2H_2O + O_2\\uparrow + 4e^-}$$"
      }
    ]
  },
  {
    "sourceId": "9.1-LA-4",
    "question": "Classify hydrides into ionic, covalent, and interstitial hydrides. Give two examples, preparation, and characteristic properties of each class.",
    "subparts": [
      {
        "prompt": "Ionic (saline) and covalent (molecular) hydrides",
        "answer": "1. **Ionic (Saline) Hydrides:**\n   * Formed by electropositive s-block alkali and alkaline earth metals (except $\\mathrm{Be, Mg}$):\n     $$2\\mathrm{Na(s)} + \\mathrm{H_2(g)} \\xrightarrow{300^\\circ\\mathrm{C}} 2\\mathrm{NaH(s)}$$\n   * High melting crystalline solids containing $\\mathrm{H^-}$ hydride ion. On electrolysis of their molten salts, $\\mathrm{H_2}$ gas is liberated at the **anode** (proving $\\mathrm{H^-}$ existence).\n   * React violently with water: $\\mathrm{NaH + H_2O \\rightarrow NaOH + H_2\\uparrow}$.\n2. **Covalent (Molecular) Hydrides:**\n   * Formed by p-block elements (e.g., $\\mathrm{CH_4, NH_3, H_2O, HF}$):\n     $$\\mathrm{N_2(g)} + 3\\mathrm{H_2(g)} \\xrightarrow{\\mathrm{Fe},\\ 450^\\circ\\mathrm{C}} 2\\mathrm{NH_3(g)}$$\n   * Volatile gases or liquids with low melting points held by covalent bonds and van der Waals / hydrogen bonds. Subdivided into electron-deficient ($\\mathrm{B_2H_6}$), electron-precise ($\\mathrm{CH_4}$), and electron-rich ($\\mathrm{NH_3, H_2O}$)."
      },
      {
        "prompt": "Interstitial (metallic) hydrides and applications",
        "answer": "3. **Interstitial (Metallic) Hydrides:**\n   * Formed by transition (d-block) and inner transition (f-block) elements (e.g., $\\mathrm{TiH_{1.73}, ZrH_{1.92}, PdH_{0.6}}$).\n   * Hydrogen atoms occupy interstitial lattice voids without disrupting the host metal structure.\n   * Retain metallic lustre, hardness, electrical conductivity, and act as reversible hydrogen sponges for fuel storage."
      }
    ]
  },
  {
    "sourceId": "9.1-LA-5",
    "question": "Explain the hydrogen economy. Describe hydrogen production, storage challenges, and fuel cell vehicle technology.",
    "subparts": [
      {
        "prompt": "Concept of hydrogen economy and production methods",
        "answer": "The **hydrogen economy** is a proposed clean energy framework where hydrogen gas ($\\mathrm{H_2}$) replaces fossil fuels as the primary energy carrier for electricity, industry, and transportation.\n* **Green Hydrogen Production:** Water electrolysis powered by renewable electricity (solar/wind):\n  $$2\\mathrm{H_2O(l)} \\xrightarrow{\\text{renewable electricity}} 2\\mathrm{H_2(g)} + \\mathrm{O_2(g)}$$\n* **Blue/Grey Hydrogen:** Steam methane reforming ($\\mathrm{CH_4 + H_2O \\rightarrow CO + 3H_2}$) with or without carbon capture and storage (CCS)."
      },
      {
        "prompt": "Storage challenges and fuel cell utilization",
        "answer": "* **Storage Challenges:** Hydrogen has high gravimetric energy density ($142\\text{ MJ kg}^{-1}$, $\\sim 3\\times$ petrol) but extremely low volumetric energy density ($0.089\\text{ g L}^{-1}$ at STP). Storage requires high-pressure compression ($700\\text{ bar}$ carbon-fibre tanks), cryogenic liquefaction ($-253^\\circ\\mathrm{C}$), or solid-state metal hydrides ($\\mathrm{LaNi_5H_6}$).\n* **Fuel Cell Operation:** Fuel cell electric vehicles (FCEVs) use Proton Exchange Membrane (PEM) fuel cells: $\\mathrm{2H_2 + O_2 \\rightarrow 2H_2O}$ producing electricity with $\\sim 60\\%$ efficiency and zero tailpipe emissions, delivering silent, sustainable transport."
      }
    ]
  },
  {
    "sourceId": "9.2-LA-6",
    "question": "Give a comprehensive classification of oxides based on chemical behavior, oxygen content, and structure with two balanced equations for each class.",
    "subparts": [
      {
        "prompt": "Acidic, basic, amphoteric, and neutral oxides",
        "answer": "1. **Acidic Oxides:** Non-metal oxides that react with water to form oxyacids or with bases to form salts:\n   $$\\mathrm{SO_3 + H_2O \\rightarrow H_2SO_4},\\quad \\mathrm{CO_2 + 2NaOH \\rightarrow Na_2CO_3 + H_2O}$$\n2. **Basic Oxides:** Metal oxides that react with acids to form salts and water:\n   $$\\mathrm{CaO + 2HCl \\rightarrow CaCl_2 + H_2O},\\quad \\mathrm{Na_2O + H_2O \\rightarrow 2NaOH}$$\n3. **Amphoteric Oxides:** Oxides that exhibit both acidic and basic properties:\n   $$\\mathrm{ZnO + 2HCl \\rightarrow ZnCl_2 + H_2O},\\quad \\mathrm{ZnO + 2NaOH \\rightarrow Na_2ZnO_2 + H_2O}$$\n4. **Neutral Oxides:** Oxides that show neither acidic nor basic properties ($\\mathrm{CO, NO, N_2O}$)."
      },
      {
        "prompt": "Peroxides, superoxides, suboxides, and mixed oxides",
        "answer": "5. **Peroxides:** Contain $\\mathrm{-O-O-}$ linkage (oxidation state $-1$), liberating $\\mathrm{H_2O_2}$ with dilute acid:\n   $$\\mathrm{BaO_2 + H_2SO_4 \\rightarrow BaSO_4\\downarrow + H_2O_2}$$\n6. **Superoxides:** Contain $\\mathrm{O_2^-}$ (oxidation state $-1/2$), liberating $\\mathrm{O_2}$ and $\\mathrm{H_2O_2}$ with water:\n   $$2\\mathrm{KO_2 + 2H_2O \\rightarrow 2KOH + H_2O_2 + O_2\\uparrow}$$\n7. **Mixed Oxides:** Stoichiometric combinations of two different simple oxides of the same metal:\n   $$\\mathrm{Pb_3O_4 \\equiv 2PbO \\cdot PbO_2},\\quad \\mathrm{Fe_3O_4 \\equiv FeO \\cdot Fe_2O_3}$$\n8. **Suboxides:** Oxides containing lower oxygen proportion than normal oxides (e.g., carbon suboxide $\\mathrm{C_3O_2}: \\mathrm{O=C=C=C=O}$)."
      }
    ]
  },
  {
    "sourceId": "9.2-LA-7",
    "question": "Describe the industrial manufacture of hydrogen peroxide by the auto-oxidation of 2-ethylanthraquinol. Explain the catalytic cycle with chemical structures and reactions.",
    "subparts": [
      {
        "prompt": "Cyclic auto-oxidation and reduction mechanism",
        "answer": "Modern industrial hydrogen peroxide ($>95\\%$ world production) is manufactured by the **anthraquinone auto-oxidation process**:\n1. **Hydrogenation Stage:** 2-Ethylanthraquinone dissolved in an organic solvent (mixture of benzene and higher alcohols) is reduced by hydrogen gas at $30-40^\\circ\\mathrm{C}$ and $1-3\\text{ atm}$ in the presence of a supported palladium catalyst to **2-ethylanthraquinol**:\n   $$\\mathrm{C_{16}H_{12}O_2} + \\mathrm{H_2} \\xrightarrow{\\mathrm{Pd}} \\mathbf{C_{16}H_{14}O_2}\\quad (\\text{2-ethylanthraquinol})$$\n2. **Auto-oxidation Stage:** The catalyst is filtered out, and air or pure oxygen is bubbled through the 2-ethylanthraquinol solution. Rapid auto-oxidation regenerates 2-ethylanthraquinone while producing hydrogen peroxide:\n   $$\\mathbf{C_{16}H_{14}O_2} + \\mathrm{O_2} \\rightarrow \\mathbf{C_{16}H_{12}O_2} + \\mathbf{H_2O_2}$$"
      },
      {
        "prompt": "Extraction, concentration, and economics",
        "answer": "3. **Liquid-Liquid Extraction:** The reaction mixture is scrubbed with demineralized water in a liquid-liquid extraction column. Hydrogen peroxide partitions into the aqueous layer, yielding a $30-35\\%\\ \\mathrm{H_2O_2}$ crude solution, while the organic solvent containing 2-ethylanthraquinone is recycled back into the hydrogenation stage.\n4. **Concentration:** The dilute aqueous solution is concentrated to $70-90\\%$ by multi-stage vacuum distillation under reduced pressure ($10-15\\text{ mm Hg}$) below $60^\\circ\\mathrm{C}$ to prevent explosive decomposition.\n*Economic Advantage:* The working organic anthraquinone compound is continuously regenerated in a closed catalytic loop, consuming only air, hydrogen gas, and water.\n\n**Cyclic Auto-Oxidation Flowchart:**\n```\n   ┌────────────────────────────────────────────────────────┐\n   │              2-Ethylanthraquinone (Organic)            │\n   └───────────────────────────┬────────────────────────────┘\n                               │ + H₂ (Pd catalyst, 2-3 atm)\n                               ▼\n   ┌────────────────────────────────────────────────────────┐\n   │                 2-Ethylanthraquinol                    │\n   └───────────────────────────┬────────────────────────────┘\n                               │ + O₂ (Air, without catalyst)\n                               ▼\n   ┌────────────────────────────────────────────────────────┐\n   │  2-Ethylanthraquinone  +  H₂O₂ (Aqueous extraction)    │\n   └─────────────┬──────────────────────────────────────────┘\n                 │\n                 ▼ Recycled back to Hydrogenator\n```"
      }
    ]
  },
  {
    "sourceId": "9.2-LA-8",
    "question": "Discuss the oxidizing and reducing actions of hydrogen peroxide in acidic and alkaline media with four balanced ionic equations for each.",
    "subparts": [
      {
        "prompt": "Oxidizing action in acidic and alkaline media",
        "answer": "1. **Oxidizing Action in Acidic Medium ($\\mathrm{H_2O_2 + 2H^+ + 2e^- \\rightarrow 2H_2O}$):**\n   * Oxidizes ferrous to ferric: $2\\mathrm{Fe^{2+} + H_2O_2 + 2H^+ \\rightarrow 2Fe^{3+} + 2H_2O}$\n   * Oxidizes iodide to iodine: $2\\mathrm{I^- + H_2O_2 + 2H^+ \\rightarrow I_2 + 2H_2O}$\n2. **Oxidizing Action in Alkaline Medium ($\\mathrm{H_2O_2 + 2e^- \\rightarrow 2OH^-}$):**\n   * Oxidizes manganese(II) to manganese(IV): $\\mathrm{Mn^{2+} + H_2O_2 + 2OH^- \\rightarrow MnO_2\\downarrow + 2H_2O}$\n   * Oxidizes chromite to yellow chromate: $2\\mathrm{Cr(OH)_4^- + 3H_2O_2 + 2OH^- \\rightarrow 2CrO_4^{2-} + 8H_2O}$"
      },
      {
        "prompt": "Reducing action in acidic and alkaline media",
        "answer": "3. **Reducing Action in Acidic Medium ($\\mathrm{H_2O_2 \\rightarrow O_2 + 2H^+ + 2e^-}$):**\n   * Reduces permanganate: $2\\mathrm{MnO_4^- + 5H_2O_2 + 6H^+ \\rightarrow 2Mn^{2+} + 5O_2\\uparrow + 8H_2O}$\n   * Reduces dichromate: $\\mathrm{Cr_2O_7^{2-} + 3H_2O_2 + 8H^+ \\rightarrow 2Cr^{3+} + 3O_2\\uparrow + 7H_2O}$\n4. **Reducing Action in Alkaline Medium ($\\mathrm{H_2O_2 + 2OH^- \\rightarrow O_2 + 2H_2O + 2e^-}$):**\n   * Reduces ferricyanide: $2\\mathrm{[Fe(CN)_6]^{3-} + H_2O_2 + 2OH^- \\rightarrow 2[Fe(CN)_6]^{4-} + O_2\\uparrow + 2H_2O}$\n   * Reduces silver oxide: $\\mathrm{Ag_2O + H_2O_2 \\rightarrow 2Ag\\downarrow + O_2\\uparrow + H_2O}$"
      }
    ]
  },
  {
    "sourceId": "9.2-LA-9",
    "question": "What is the volume strength of hydrogen peroxide? Derive the relationship between volume strength, molarity, normality, and percentage strength with worked calculations.",
    "subparts": [
      {
        "prompt": "Stoichiometric derivation from decomposition equation",
        "answer": "Thermal decomposition equation:\n$$2\\mathrm{H_2O_2(aq)} \\rightarrow 2\\mathrm{H_2O(l)} + \\mathrm{O_2(g)}$$\nFrom stoichiometry: $2\\text{ moles of }\\mathrm{H_2O_2} (2 \\times 34 = 68\\text{ g})$ produces $1\\text{ mole of }\\mathrm{O_2} = 22.4\\text{ L} = 22400\\text{ mL}$ at STP.\n\n1. **Relationship with Molarity ($M$):**\n   $1\\text{ L}$ of $1\\text{ M }\\mathrm{H_2O_2}$ contains $1\\text{ mole of }\\mathrm{H_2O_2}$, which produces:\n   $$\\text{Volume of }\\mathrm{O_2} = \\frac{22.4}{2} = 11.2\\text{ L at STP}$$\n   $$\\mathbf{\\text{Volume Strength} = 11.2 \\times \\text{Molarity } (M)}$$"
      },
      {
        "prompt": "Relationship with Normality (N) and percentage strength",
        "answer": "2. **Relationship with Normality ($N$):**\n   Equivalent weight of $\\mathrm{H_2O_2} = \\frac{\\text{Molar mass}}{n\\text{-factor}} = \\frac{34}{2} = 17\\text{ g eq}^{-1}$.\n   $$\\mathbf{\\text{Volume Strength} = 5.6 \\times \\text{Normality } (N)}$$\n3. **Relationship with Percentage Strength ($\\%\\ \\text{w/v}$):**\n   $$\\text{Strength in g L}^{-1} = N \\times 17 = \\frac{\\text{Volume strength}}{5.6} \\times 17$$\n   $$\\mathbf{\\%\\ \\text{Strength (w/v)} = \\frac{\\text{Volume strength} \\times 17}{56} \\approx \\text{Volume strength} \\times 0.3036}$$\n\n*Example:* For '20 volume $\\mathrm{H_2O_2}$':\n* $M = \\frac{20}{11.2} = 1.786\\text{ M}$\n* $N = \\frac{20}{5.6} = 3.571\\text{ N}$\n* Strength $= 3.571 \\times 17 = 60.71\\text{ g L}^{-1} = 6.07\\%\\ (\\text{w/v})$."
      }
    ]
  },
  {
    "sourceId": "9.2-LA-10",
    "question": "Describe the methods for the concentration and purification of hydrogen peroxide from dilute laboratory solutions to 99% pure H2O2.",
    "subparts": [
      {
        "prompt": "Water-bath evaporation and vacuum distillation stages",
        "answer": "Dilute ($\\sim 3-5\\%$) laboratory $\\mathrm{H_2O_2}$ cannot be concentrated by ordinary atmospheric boiling because it violently decomposes into $\\mathrm{H_2O}$ and $\\mathrm{O_2}$ at $100^\\circ\\mathrm{C}$. Concentration is achieved in progressive stages:\n1. **Gentle Evaporation on Water Bath (up to ~30%):** The dilute solution is evaporated slowly on a water bath at $60-70^\\circ\\mathrm{C}$ until concentration reaches $\\sim 30\\%$.\n2. **Vacuum Distillation over Sulphuric Acid (up to ~50%):** The $30\\%$ liquid is concentrated in a vacuum desiccator containing concentrated $\\mathrm{H_2SO_4}$ under reduced pressure.\n3. **Reduced Pressure Fractional Distillation (up to ~90%):** The liquid is distilled under high vacuum ($10-15\\text{ mm Hg}$) at $65-70^\\circ\\mathrm{C}$, yielding an $85-90\\%$ solution."
      },
      {
        "prompt": "Crystallization to 99% anhydrous H2O2 and storage",
        "answer": "4. **Low-Temperature Crystallization (up to 99%):** The $90\\%$ solution is cooled in a freezing mixture of solid $\\mathrm{CO_2}$ and ether to $-10^\\circ\\mathrm{C}$. A seed crystal of pure solid $\\mathrm{H_2O_2}$ is added. Needle-like crystals of pure $\\mathrm{H_2O_2}$ (m.p. $-0.43^\\circ\\mathrm{C}$) separate out. The liquid mother liquor is decanted, and crystals are melted to yield **$99-100\\%$ pure anhydrous $\\mathrm{H_2O_2}$**.\n5. **Storage Precautions:** Pure $\\mathrm{H_2O_2}$ is stored in wax-lined or Teflon vessels in darkness with $0.1\\%$ stabilizer (urea or phosphoric acid) at $0^\\circ\\mathrm{C}$."
      }
    ]
  },
  {
    "sourceId": "9.3-LA-11",
    "question": "Describe the preparation of ozone using Siemens and Brodie ozonizers. Why is pure, dry, cold oxygen and silent electric discharge necessary?",
    "subparts": [
      {
        "prompt": "Siemens and Brodie ozonizer construction",
        "answer": "1. **Siemens Ozonizer:** Consists of two concentric glass tubes fused together at one end. The inner surface of the inner tube and outer surface of the outer tube are coated with tinfoil connected to the secondary terminals of an induction coil ($8000-10000\\text{ V}$). A slow stream of pure, dry, cold $\\mathrm{O_2}$ passes through the annular space between the tubes.\n2. **Brodie Ozonizer:** Replaces tinfoil with dilute sulphuric acid electrolyte into which platinum electrodes dip, preventing local overheating and yielding up to $15\\%$ ozone."
      },
      {
        "prompt": "Necessity of cold conditions and silent discharge",
        "answer": "* **Reversibility and Endothermicity:**\n  $$3\\mathrm{O_2(g)} \\rightleftharpoons 2\\mathrm{O_3(g)},\\quad \\Delta H = +284.5\\text{ kJ}$$\n* **Silent Electric Discharge:** If an ordinary electric spark is used, spark temperatures exceed $1000^\\circ\\mathrm{C}$, decomposing ozone back to $\\mathrm{O_2}$. A silent electric discharge provides electric field energy to excite oxygen electrons without thermal spark spikes.\n* **Moisture-Free & Cold:** Moisture hydrolyzes ozone and forms nitrogen acids if air contains $\\mathrm{N_2}$. Low temperature shifts the equilibrium towards endothermic ozone formation."
      }
    ]
  },
  {
    "sourceId": "9.3-LA-12",
    "question": "Discuss the chemical properties of ozone with balanced equations: (a) oxidizing action on PbS, KI, and FeSO4, (b) tailing of mercury, and (c) bleaching action.",
    "subparts": [
      {
        "prompt": "Oxidizing reactions on inorganic substrates",
        "answer": "Ozone readily releases nascent oxygen: $\\mathrm{O_3 \\rightarrow O_2 + [O]}$.\n1. **Oxidation of Lead Sulphide:** Oxidizes black $\\mathrm{PbS}$ to white lead sulphate:\n   $$\\mathrm{PbS(s, black) + 4O_3(g) \\rightarrow PbSO_4(s, white) + 4O_2(g)}$$\n2. **Oxidation of Potassium Iodide:** Liberates iodine, turning starch paper blue:\n   $$2\\mathrm{KI} + \\mathrm{H_2O} + \\mathrm{O_3} \\rightarrow 2\\mathrm{KOH} + \\mathrm{I_2} + \\mathrm{O_2}$$\n3. **Oxidation of Acidified Ferrous Sulphate:** Oxidizes green $\\mathrm{FeSO_4}$ to brown ferric sulphate:\n   $$2\\mathrm{FeSO_4} + \\mathrm{H_2SO_4} + \\mathrm{O_3} \\rightarrow \\mathrm{Fe_2(SO_4)_3} + \\mathrm{H_2O} + \\mathrm{O_2}$$"
      },
      {
        "prompt": "Tailing of mercury and bleaching mechanism",
        "answer": "4. **Tailing of Mercury:** Liquid mercury loses its meniscus and adheres to glass due to formation of mercurous oxide:\n   $$2\\mathrm{Hg} + \\mathrm{O_3} \\rightarrow \\mathrm{Hg_2O} + \\mathrm{O_2}$$\n   Restored by shaking with water or dilute $\\mathrm{HCl}$.\n5. **Bleaching Action:** Ozone bleaches delicate organic vegetable dyes by irreversible oxidation:\n   $$\\mathrm{O_3 \\rightarrow O_2 + [O]},\\quad \\text{Coloured dye} + \\mathrm{[O]} \\rightarrow \\text{Colourless oxidized substance}$$\n   The bleach is permanent because the chromophore is destroyed."
      }
    ]
  },
  {
    "sourceId": "9.3-LA-13",
    "question": "Explain the Chapman mechanism of ozone formation and destruction in the stratosphere. How do CFCs and nitrogen oxides catalytically deplete the ozone layer?",
    "subparts": [
      {
        "prompt": "Chapman cycle in stratosphere",
        "answer": "In the stratosphere ($15-35\\text{ km}$ altitude), ozone is continuously formed and decomposed in dynamic equilibrium by solar UV radiation (**Chapman Cycle**):\n1. Photodissociation of $\\mathrm{O_2}$ by UV-C ($\\lambda < 240\\text{ nm}$):\n   $$\\mathrm{O_2} \\xrightarrow{h\\nu} \\mathrm{O + O}$$\n2. Ozone formation via third-body stabilization:\n   $$\\mathrm{O + O_2 + M \\rightarrow O_3 + M}\\quad (\\mathrm{M = N_2, O_2})$$\n3. Ozone photolysis by UV-B ($\\lambda \\approx 240-310\\text{ nm}$):\n   $$\\mathrm{O_3} \\xrightarrow{h\\nu} \\mathrm{O_2 + O}$$\n4. Natural recombination:\n   $$\\mathrm{O_3 + O \\rightarrow 2O_2}$$"
      },
      {
        "prompt": "Catalytic depletion by CFCs and NOx",
        "answer": "* **Depletion by CFCs (Chlorine Catalytic Cycle):**\n  $$\\mathrm{CF_2Cl_2} \\xrightarrow{h\\nu} \\mathrm{\\dot{C}F_2Cl + Cl^\\bullet}$$\n  $$\\mathrm{Cl^\\bullet + O_3 \\rightarrow ClO^\\bullet + O_2},\\quad \\mathrm{ClO^\\bullet + O \\rightarrow Cl^\\bullet + O_2}$$\n  $$\\text{Net: } \\mathrm{O_3 + O \\rightarrow 2O_2}$$\n  A single chlorine radical destroys up to $100,000$ ozone molecules.\n* **Depletion by Nitric Oxide (from supersonic aircraft exhaust):**\n  $$\\mathrm{NO + O_3 \\rightarrow NO_2 + O_2},\\quad \\mathrm{NO_2 + O \\rightarrow NO + O_2}$$\n  $$\\text{Net: } \\mathrm{O_3 + O \\rightarrow 2O_2}$$"
      }
    ]
  },
  {
    "sourceId": "9.3-LA-14",
    "question": "Describe the quantitative determination of ozone by iodometric titration. Derive the stoichiometric calculation.",
    "subparts": [
      {
        "prompt": "Analytical procedure and buffering",
        "answer": "Quantitative estimation of ozone is carried out by the **potassium iodide iodometric method**:\n1. A measured volume ($V\\text{ litres}$) of ozonized air is bubbled through an excess of aqueous potassium iodide buffered at $\\mathrm{pH} = 9.2$ with a borate buffer:\n   $$2\\mathrm{I^-} + \\mathrm{H_2O} + \\mathrm{O_3} \\rightarrow \\mathrm{I_2} + 2\\mathrm{OH^-} + \\mathrm{O_2}$$\n   *Why buffered:* At lower $\\mathrm{pH}$, iodine is formed by air oxidation of $\\mathrm{I^-}$; at higher $\\mathrm{pH}$, $\\mathrm{I_2}$ disproportionates into iodate."
      },
      {
        "prompt": "Titration with hypo and stoichiometric derivation",
        "answer": "2. The liberated $\\mathrm{I_2}$ is acidified with dilute $\\mathrm{H_2SO_4}$ and titrated against a standardized sodium thiosulphate solution ($M\\text{ mol L}^{-1}$, burette volume $V_{\\text{hypo}}$) using starch indicator:\n   $$\\mathrm{I_2} + 2\\mathrm{Na_2S_2O_3} \\rightarrow \\mathrm{Na_2S_4O_6} + 2\\mathrm{NaI}$$\n3. **Stoichiometric Calculation:**\n   $$\\text{Moles of }\\mathrm{Na_2S_2O_3} = M \\times V_{\\text{hypo}}$$\n   $$\\text{Moles of }\\mathrm{O_3} = \\frac{1}{2} \\times \\text{Moles of }\\mathrm{Na_2S_2O_3} = \\frac{M \\times V_{\\text{hypo}}}{2}$$\n   $$\\text{Mass of }\\mathrm{O_3} = \\frac{M \\times V_{\\text{hypo}}}{2} \\times 48\\text{ g}$$\n   $$\\text{Volume of }\\mathrm{O_3 at STP} = \\frac{M \\times V_{\\text{hypo}}}{2} \\times 22.4\\text{ L}$$"
      }
    ]
  },
  {
    "sourceId": "9.3-LA-15",
    "question": "Explain ozonolysis of alkenes. How is ozonolysis used to establish the structure of symmetrical and unsymmetrical alkenes?",
    "subparts": [
      {
        "prompt": "Ozonolysis mechanism and reductive cleavage",
        "answer": "Ozonolysis proceeds in two distinct steps:\n1. **Electrophilic Addition:** Ozone adds across the $\\mathrm{C=C}$ double bond in an inert solvent ($\\mathrm{CH_2Cl_2}$) to form an initial unstable molozonide, which rapidly rearranges to a stable cyclic **ozonide**:\n   $$\\mathrm{R_2C=CR_2 + O_3 \\rightarrow \\text{Ozonide}}$$\n2. **Reductive Cleavage:** The ozonide is cleaved by boiling with zinc dust and water. Zinc prevents oxidation of aldehydes by scavenging liberated $\\mathrm{H_2O_2}$:\n   $$\\text{Ozonide} + \\mathrm{Zn + H_2O \\rightarrow 2 R_2C=O + ZnO + H_2O}$$"
      },
      {
        "prompt": "Structural determination of unknown alkenes",
        "answer": "* **Example 1 (Symmetrical Alkene):** Ozonolysis of But-2-ene yields only acetaldehyde:\n  $$\\mathrm{CH_3-CH=CH-CH_3} \\xrightarrow{(i)\\ \\mathrm{O_3},\\ (ii)\\ \\mathrm{Zn/H_2O}} 2\\mathrm{CH_3CHO}\\quad (\\text{ethanal})$$\n* **Example 2 (Unsymmetrical Alkene):** Ozonolysis of 2-Methylbut-2-ene yields acetone and acetaldehyde:\n  $$\\mathrm{(CH_3)_2C=CH-CH_3} \\xrightarrow{(i)\\ \\mathrm{O_3},\\ (ii)\\ \\mathrm{Zn/H_2O}} \\mathrm{(CH_3)_2C=O} + \\mathrm{CH_3CHO}$$\nBy identifying the carbonyl fragments and assembling them back at the carbonyl oxygens, the exact position of the double bond and branching is uniquely proven."
      }
    ]
  },
  {
    "sourceId": "9.4-LA-16",
    "question": "Describe the manufacture of ammonia by Haber's process. Discuss the physicochemical principles, optimum conditions using Le Chatelier's principle, and plant flowsheet.",
    "subparts": [
      {
        "prompt": "Thermodynamics and Le Chatelier optimization",
        "answer": "Haber's synthesis of ammonia:\n$$\\mathrm{N_2(g)} + 3\\mathrm{H_2(g)} \\rightleftharpoons 2\\mathrm{NH_3(g)},\\quad \\Delta H = -92.4\\text{ kJ mol}^{-1}$$\n1. **Effect of Pressure:** $4\\text{ moles of gas}$ produce $2\\text{ moles of gas}$ ($\\Delta n = -2$). High pressure favours the forward reaction. **Optimum Pressure: $200\\text{ atm}$**.\n2. **Effect of Temperature:** The forward reaction is exothermic. Low temperature favours equilibrium conversion, but slows reaction rate drastically. **Optimum Temperature: $450-500^\\circ\\mathrm{C}$**.\n3. **Catalyst and Promoter:** Finely divided iron ($\\mathrm{Fe}$) catalyst with molybdenum ($\\mathrm{Mo}$) or $\\mathrm{Al_2O_3/K_2O}$ promoter increases rate without altering equilibrium."
      },
      {
        "prompt": "Plant flowsheet and operation",
        "answer": "* **Compression & Purification:** $\\mathrm{N_2}$ and $\\mathrm{H_2}$ ($1:3$ ratio) are scrubbed to remove catalyst poisons ($\\mathrm{CO, CO_2, H_2S}$) and compressed to $200\\text{ atm}$.\n* **Catalytic Converter:** Gases pass over the catalyst bed at $450-500^\\circ\\mathrm{C}$, achieving $15-20\\%$ conversion per pass.\n* **Condensation & Recycling:** The hot gas mixture is cooled; ammonia easily liquefies at high pressure and is tapped off. Unreacted $\\mathrm{N_2}$ and $\\mathrm{H_2}$ are pumped back into the converter, ensuring near $100\\%$ overall conversion."
      }
    ]
  },
  {
    "sourceId": "9.4-LA-17",
    "question": "Describe the manufacture of nitric acid by Ostwald's process. Detail the plant components, reactions, and concentration methods.",
    "subparts": [
      {
        "prompt": "Ostwald's process reactions and plant stages",
        "answer": "Industrial manufacture of $\\mathrm{HNO_3}$ by Ostwald's process:\n1. **Catalytic Converter:** Pure, dry $\\mathrm{NH_3}$ and dust-free air ($1:10$ ratio) pass through a platinum-rhodium ($90\\%\\ \\mathrm{Pt}, 10\\%\\ \\mathrm{Rh}$) gauze at $800^\\circ\\mathrm{C}$ and $5-9\\text{ atm}$:\n   $$4\\mathrm{NH_3(g)} + 5\\mathrm{O_2(g)} \\xrightarrow{\\mathrm{Pt/Rh}} 4\\mathrm{NO(g)} + 6\\mathrm{H_2O(g)},\\quad \\Delta H = -905.5\\text{ kJ}$$\n   Contact time is $\\sim 0.001\\text{ s}$ to prevent $\\mathrm{NO}$ dissociation into $\\mathrm{N_2}$.\n2. **Cooling and Oxidation Chamber:** $\\mathrm{NO}$ is cooled to $50^\\circ\\mathrm{C}$ and mixed with excess air to form nitrogen dioxide:\n   $$2\\mathrm{NO(g)} + \\mathrm{O_2(g)} \\rightleftharpoons 2\\mathrm{NO_2(g)},\\quad \\Delta H = -114\\text{ kJ}$$\n3. **Absorption Tower:** $\\mathrm{NO_2}$ enters a quartz-packed tower countercurrent to cold water:\n   $$3\\mathrm{NO_2(g)} + \\mathrm{H_2O(l)} \\rightarrow 2\\mathrm{HNO_3(aq)} + \\mathrm{NO(g)}$$"
      },
      {
        "prompt": "Concentration of nitric acid to 98%",
        "answer": "* **Stage 1 (Up to 68%):** Aqueous acid from the tower ($\\sim 50-60\\%$) is fractionally distilled to give a constant-boiling azeotrope of **$68\\%\\ \\mathrm{HNO_3}$** (b.p. $120.5^\\circ\\mathrm{C}$).\n* **Stage 2 (Up to 98% Fuming Acid):** The $68\\%$ acid is mixed with concentrated sulphuric acid ($98\\%\\ \\mathrm{H_2SO_4}$) and distilled under vacuum. $\\mathrm{H_2SO_4}$ retains water, yielding **$98\\%$ concentrated nitric acid**."
      }
    ]
  },
  {
    "sourceId": "9.4-LA-18",
    "question": "Explain the action of nitric acid on non-metals and metalloids: carbon, sulphur, phosphorus, and iodine with balanced molecular and ionic equations.",
    "subparts": [
      {
        "prompt": "Oxidation of carbon and sulphur",
        "answer": "Hot concentrated $\\mathrm{HNO_3}$ is a powerful oxidizing agent, decomposing as: $2\\mathrm{HNO_3 \\rightarrow 2NO_2 + H_2O + [O]}$.\n1. **Oxidation of Carbon:** Oxidized to carbon dioxide:\n   $$\\mathrm{C} + 4\\mathrm{HNO_3(conc)} \\rightarrow \\mathrm{CO_2}\\uparrow + 4\\mathrm{NO_2}\\uparrow + 2\\mathrm{H_2O}$$\n2. **Oxidation of Sulphur:** Oxidized to sulphuric acid:\n   $$\\mathrm{S} + 6\\mathrm{HNO_3(conc)} \\rightarrow \\mathrm{H_2SO_4} + 6\\mathrm{NO_2}\\uparrow + 2\\mathrm{H_2O}$$"
      },
      {
        "prompt": "Oxidation of phosphorus and iodine",
        "answer": "3. **Oxidation of Phosphorus:** White phosphorus is oxidized to orthophosphoric acid:\n   $$\\mathrm{P_4} + 20\\mathrm{HNO_3(conc)} \\rightarrow 4\\mathrm{H_3PO_4} + 20\\mathrm{NO_2}\\uparrow + 4\\mathrm{H_2O}$$\n4. **Oxidation of Iodine:** Oxidized to iodic acid:\n   $$\\mathrm{I_2} + 10\\mathrm{HNO_3(conc)} \\rightarrow 2\\mathrm{HIO_3} + 10\\mathrm{NO_2}\\uparrow + 4\\mathrm{H_2O}$$\nIn all these reactions, concentrated $\\mathrm{HNO_3}$ is reduced exclusively to dense reddish-brown $\\mathrm{NO_2}$ gas."
      }
    ]
  },
  {
    "sourceId": "9.4-LA-19",
    "question": "Discuss the varied reactions of nitric acid on metals depending on metal reactivity and acid concentration. Compare magnesium, copper, zinc, and iron.",
    "subparts": [
      {
        "prompt": "Reactions with magnesium and copper",
        "answer": "The reduction products of $\\mathrm{HNO_3}$ depend on the electrode potential of the metal and acid concentration:\n1. **Magnesium (Highly Electropositive):** Very dilute ($1-2\\%$) cold acid yields $\\mathrm{H_2}$ gas:\n   $$\\mathrm{Mg} + 2\\mathrm{HNO_3(dil)} \\rightarrow \\mathrm{Mg(NO_3)_2} + \\mathrm{H_2}\\uparrow$$\n2. **Copper (Less Electropositive):**\n   * Dilute $\\mathrm{HNO_3}$ ($30\\%$): Reduced to colourless nitric oxide ($\\mathrm{NO}$):\n     $$3\\mathrm{Cu} + 8\\mathrm{HNO_3(dil)} \\rightarrow 3\\mathrm{Cu(NO_3)_2} + 4\\mathrm{H_2O} + 2\\mathrm{NO}\\uparrow$$\n   * Concentrated $\\mathrm{HNO_3}$ ($68\\%$): Reduced to brown nitrogen dioxide ($\\mathrm{NO_2}$):\n     $$\\mathrm{Cu} + 4\\mathrm{HNO_3(conc)} \\rightarrow \\mathrm{Cu(NO_3)_2} + 2\\mathrm{H_2O} + 2\\mathrm{NO_2}\\uparrow$$"
      },
      {
        "prompt": "Reactions with zinc and passivity of iron",
        "answer": "3. **Zinc (Moderately Reactive):**\n   * Very dilute ($1-2\\%$): Reduced to ammonium nitrate: $4\\mathrm{Zn + 10HNO_3 \\rightarrow 4Zn(NO_3)_2 + 3H_2O + NH_4NO_3}$\n   * Dilute ($20\\%$): Reduced to nitrous oxide: $4\\mathrm{Zn + 10HNO_3 \\rightarrow 4Zn(NO_3)_2 + 5H_2O + N_2O\\uparrow}$\n   * Concentrated: Reduced to nitrogen dioxide: $\\mathrm{Zn + 4HNO_3 \\rightarrow Zn(NO_3)_2 + 2H_2O + 2NO_2\\uparrow}$\n4. **Iron (Passivity):** Dilute acid dissolves iron to $\\mathrm{Fe(NO_3)_2}$, but concentrated $\\mathrm{HNO_3}$ makes iron passive due to an impervious $\\mathrm{Fe_3O_4}$ oxide layer."
      }
    ]
  },
  {
    "sourceId": "9.4-LA-20",
    "question": "Describe the preparation, properties, and electronic structure of hydrazine (N2H4) and hydrazoic acid (HN3).",
    "subparts": [
      {
        "prompt": "Hydrazine preparation, properties, and rocket fuel application",
        "answer": "1. **Hydrazine ($\\mathrm{N_2H_4}$):**\n   * **Raschig Process Preparation:** Ammonia reacts with alkaline sodium hypochlorite in the presence of gelatin (glue) catalyst to suppress side reactions:\n     $$\\mathrm{NH_3 + NaOCl \\rightarrow NH_2Cl + NaOH}$$\n     $$\\mathrm{NH_2Cl + NH_3 + NaOH \\rightarrow N_2H_4 + NaCl + H_2O}$$\n   * **Properties:** Fuming colourless liquid (b.p. $113.5^\\circ\\mathrm{C}$), bifunctional weak base ($pK_{b1}=6.07$), powerful reducing agent (reduces $\\mathrm{Ag^+}$ to metallic silver mirror).\n   * **Use:** High-energy monopropellant / bipropellant rocket fuel with $\\mathrm{N_2O_4}$ oxidant."
      },
      {
        "prompt": "Hydrazoic acid and resonance structures",
        "answer": "2. **Hydrazoic Acid ($\\mathrm{HN_3}$):**\n   * **Preparation:** Reaction of nitrous acid with hydrazine:\n     $$\\mathrm{N_2H_4 + HNO_2 \\rightarrow HN_3 + 2H_2O}$$\n   * **Properties:** Highly toxic, volatile explosive liquid (b.p. $37^\\circ\\mathrm{C}$). Monoprotic acid ($pK_a = 4.72$). Lead azide ($\\mathrm{Pb(N_3)_2}$) is an important primary explosive detonator.\n   * **Resonance Structures:** Linear azide group with delocalized $\\pi$ bonds:\n     $$\\mathrm{H-N=\\overset{+}{N}=\\overset{-}{N} \\longleftrightarrow H-\\ddot{N}-\\overset{+}{N}\\equiv N}$$"
      }
    ]
  },
  {
    "sourceId": "9.4-LA-21",
    "question": "What is the brown ring test for nitrates? Explain the full chemistry, mechanism, interfering ions, and structure of the complex formed.",
    "subparts": [
      {
        "prompt": "Test procedure and interfering radical removal",
        "answer": "The brown ring test is a sensitive confirmatory test for nitrate ions ($\\mathrm{NO_3^-}$):\n* **Procedure:** To an aqueous solution of the nitrate salt, freshly prepared iron(II) sulphate ($\\mathrm{FeSO_4}$) solution is added. The test tube is tilted, and concentrated $\\mathrm{H_2SO_4}$ is slowly run down the inner side of the glass tube to form a dense bottom layer without mixing.\n* **Observation:** A sharp, dark brown ring appears precisely at the liquid-liquid boundary between the two layers.\n* **Interfering Ions:** Nitrite ($\\mathrm{NO_2^-}$), bromide ($\\mathrm{Br^-}$), and iodide ($\\mathrm{I^-}$) interfere. Nitrites produce brown $\\mathrm{NO_2}$ fumes immediately throughout the solution; they must be destroyed by boiling with urea or sulphamic acid before testing for nitrate."
      },
      {
        "prompt": "Detailed mechanism, redox equations, and complex structure",
        "answer": "1. **Reduction of Nitrate:** Concentrated $\\mathrm{H_2SO_4}$ provides $\\mathrm{H^+}$ and acts as a dehydrating agent at the junction. $\\mathrm{Fe^{2+}}$ reduces nitrate to nitric oxide ($\\mathrm{NO}$):\n   $$\\mathrm{NO_3^- + 3Fe^{2+} + 4H^+ \\rightarrow 3Fe^{3+} + NO + 2H_2O}$$\n2. **Coordination Complex Formation:** The evolved nitric oxide coordinates with hydrated ferrous ions present in the cold aqueous upper layer:\n   $$\\mathrm{[Fe(H_2O)_6]^{2+} + NO \\rightleftharpoons [Fe(H_2O)_5(NO)]^{2+} + H_2O}$$\n3. **Brown Ring Complex:** $\\mathbf{[Fe(H_2O)_5(NO)]SO_4}$ (Pentaaquanitrosyliron(I) sulphate).\n   *Electronic Character:* Charge transfer occurs from $\\mathrm{NO}$ to $\\mathrm{Fe^{2+}}$ ($\\mathrm{Fe^{2+} + NO \\rightarrow Fe^+ + NO^+}$). Iron exhibits an unusual $+1$ formal oxidation state ($d^7$, with 3 unpaired electrons, $\\mu_{\\text{eff}} = 3.87\\text{ BM}$). Shaking or heating the tube decomposes the complex into $\\mathrm{Fe^{3+}}$ and gaseous $\\mathrm{NO}$, causing the brown ring to vanish.\n\n**Brown Ring Test Layered Tube Schematic:**\n```\n        │                      │\n        │                      │  ◄── Upper Layer: Aqueous Nitrate Solution + FeSO₄ (aq)\n        │                      │\n        ├──────────────────────┤\n        │══════ BROWN RING ════│  ◄── Interface Ring: [Fe(H₂O)₅(NO)]SO₄ (Dark Brown)\n        ├──────────────────────┤\n        │░░░░░░░░░░░░░░░░░░░░░░│\n        │░░░░ Conc. H₂SO₄ ░░░░░│  ◄── Dense Lower Layer: Concentrated H₂SO₄ (Density = 1.84 g/cm³)\n        └──────────────────────┘\n```"
      }
    ]
  },
  {
    "sourceId": "9.4-LA-22",
    "question": "Discuss the physical and chemical properties of ammonia gas. Explain its reactions with Nessler's reagent, copper sulphate, silver nitrate, and chlorine.",
    "subparts": [
      {
        "prompt": "Reactions with Nessler's reagent and chlorine",
        "answer": "1. **Nessler's Reagent:** Alkaline $\\mathrm{K_2[HgI_4]}$ gives a characteristic brown precipitate of iodide of Millon's base:\n   $$2\\mathrm{K_2[HgI_4]} + \\mathrm{NH_3} + 3\\mathrm{KOH} \\rightarrow \\mathbf{H_2N-Hg-O-Hg-I\\downarrow} + 7\\mathrm{KI} + 2\\mathrm{H_2O}$$\n2. **Reaction with Chlorine (Two Cases):**\n   * *Excess Ammonia:* Yields harmless nitrogen gas and dense white fumes of ammonium chloride:\n     $$8\\mathrm{NH_3(excess)} + 3\\mathrm{Cl_2} \\rightarrow \\mathrm{N_2}\\uparrow + 6\\mathrm{NH_4Cl}$$\n   * *Excess Chlorine:* Forms an extraordinarily hazardous, violently explosive yellow oily liquid\u2014nitrogen trichloride ($\\mathrm{NCl_3}$):\n     $$\\mathrm{NH_3} + 3\\mathrm{Cl_2(excess)} \\rightarrow \\mathbf{NCl_3(l)} + 3\\mathrm{HCl}$$"
      },
      {
        "prompt": "Coordination reactions with copper(II) and silver(I)",
        "answer": "3. **With Copper(II) Sulphate:**\n   * Dropwise addition gives a pale blue precipitate of copper(II) hydroxide:\n     $$\\mathrm{CuSO_4 + 2NH_4OH \\rightarrow Cu(OH)_2\\downarrow(pale\\ blue) + (NH_4)_2SO_4}$$\n   * Excess ammonia dissolves the precipitate to form an intense deep-blue solution of Schweizer's reagent:\n     $$\\mathrm{Cu(OH)_2 + (NH_4)_2SO_4 + 2NH_3 \\rightarrow [Cu(NH_3)_4]SO_4(aq)}\\quad (\\text{deep blue})$$\n4. **With Silver(I) Nitrate:**\n   * White precipitate of $\\mathrm{AgCl}$ dissolves in aqueous ammonia to form a colourless complex:\n     $$\\mathrm{AgCl(s)} + 2\\mathrm{NH_3(aq)} \\rightarrow \\mathbf{[Ag(NH_3)_2]Cl(aq)}\\quad (\\text{Tollens' type complex})$$"
      }
    ]
  },
  {
    "sourceId": "9.5-LA-23",
    "question": "Describe the laboratory preparation and properties of chlorine gas. Detail its reactions with ammonia, sodium hydroxide, slaked lime, and oxidizing reactions.",
    "subparts": [
      {
        "prompt": "Laboratory preparation and purification",
        "answer": "Chlorine is prepared in the laboratory by oxidizing concentrated hydrochloric acid with manganese dioxide ($\\mathrm{MnO_2}$):\n$$\\mathrm{MnO_2(s)} + 4\\mathrm{HCl(conc)} \\xrightarrow{\\Delta} \\mathrm{MnCl_2(aq)} + 2\\mathrm{H_2O(l)} + \\mathbf{Cl_2(g)}\\uparrow$$\n* **Purification:** The gas is passed through a wash bottle containing water to absorb $\\mathrm{HCl}$ gas fumes, followed by concentrated sulphuric acid to remove moisture. It is collected by upward displacement of air (downward delivery) because it is $2.5\\times$ heavier than air."
      },
      {
        "prompt": "Key chemical reactions",
        "answer": "1. **With Cold vs Hot NaOH:**\n   * Cold dilute: $\\mathrm{Cl_2 + 2NaOH \\rightarrow NaCl + NaOCl + H_2O}$\n   * Hot concentrated: $3\\mathrm{Cl_2 + 6NaOH \\rightarrow 5NaCl + NaClO_3 + 3H_2O}$\n2. **With Dry Slaked Lime:** Forms bleaching powder at $35-40^\\circ\\mathrm{C}$:\n   $$\\mathrm{Ca(OH)_2 + Cl_2 \\rightarrow CaOCl_2 + H_2O}$$\n3. **Oxidizing Reactions in Moisture:** Releases nascent oxygen ($\\mathrm{Cl_2 + H_2O \\rightarrow 2HCl + [O]}$):\n   * Oxidizes ferrous to ferric: $2\\mathrm{FeCl_2 + Cl_2 \\rightarrow 2FeCl_3}$\n   * Oxidizes aqueous sulphite to sulphate: $\\mathrm{Na_2SO_3 + Cl_2 + H_2O \\rightarrow Na_2SO_4 + 2HCl}$"
      }
    ]
  },
  {
    "sourceId": "9.5-LA-24",
    "question": "What is bleaching powder? Describe its manufacture by Hasenclever and Bachmann processes, its estimation of available chlorine, and its uses.",
    "subparts": [
      {
        "prompt": "Manufacture and available chlorine concept",
        "answer": "Bleaching powder is calcium hypochlorite chloride ($\\mathrm{CaOCl_2}$).\n* **Bachmann's Plant Manufacture:** Dry slaked lime travels downwards through a vertical shelf tower containing rotating rakes, meeting an upward current of chlorine gas and hot air at $35-40^\\circ\\mathrm{C}$:\n  $$\\mathrm{Ca(OH)_2 + Cl_2 \\rightarrow CaOCl_2 + H_2O}$$\n* **Available Chlorine:** The percentage of chlorine liberated by the action of dilute acids on bleaching powder:\n  $$\\mathrm{CaOCl_2 + 2HCl \\rightarrow CaCl_2 + H_2O + Cl_2}\\uparrow$$\n  $$\\mathrm{CaOCl_2 + H_2SO_4 \\rightarrow CaSO_4 + H_2O + Cl_2}\\uparrow$$\n  A good commercial sample contains **$35-38\\%$ available chlorine**."
      },
      {
        "prompt": "Iodometric estimation of available chlorine",
        "answer": "A known mass ($w\\text{ g}$) of bleaching powder is treated with excess potassium iodide and acetic acid:\n$$\\mathrm{CaOCl_2 + 2CH_3COOH + 2KI \\rightarrow (CH_3COO)_2Ca + CaCl_2 + 2KOH + I_2}$$\nThe liberated $\\mathrm{I_2}$ is titrated against standard $N/10\\ \\mathrm{Na_2S_2O_3}$ using starch indicator:\n$$\\mathrm{I_2 + 2Na_2S_2O_3 \\rightarrow Na_2S_4O_6 + 2NaI}$$\n$$\\mathbf{\\%\\ \\text{Available Chlorine} = \\frac{0.00355 \\times V_{\\text{hypo}} \\times N_{\\text{hypo}}}{w} \\times 100}$$\n*Uses:* Disinfectant for water supplies, bleaching cotton and paper pulp, manufacturing chloroform."
      }
    ]
  },
  {
    "sourceId": "9.5-LA-25",
    "question": "Discuss the comparative chemistry of the hydrogen halides (HF, HCl, HBr, HI) regarding laboratory preparation, physical state, thermal stability, acid strength, and reducing action.",
    "subparts": [
      {
        "prompt": "Preparation and physical states",
        "answer": "1. **Laboratory Preparation:**\n   * $\\mathrm{HF}$ and $\\mathrm{HCl}$ are prepared by heating halides with conc. $\\mathrm{H_2SO_4}$:\n     $$\\mathrm{CaF_2 + H_2SO_4 \\rightarrow CaSO_4 + 2HF},\\quad \\mathrm{NaCl + H_2SO_4 \\rightarrow NaHSO_4 + HCl}$$\n   * $\\mathrm{HBr}$ and $\\mathrm{HI}$ cannot use $\\mathrm{H_2SO_4}$ (oxidized to $\\mathrm{Br_2, I_2}$); prepared using non-oxidizing $\\mathrm{H_3PO_4}$ or phosphorus trihalide hydrolysis:\n     $$\\mathrm{PBr_3 + 3H_2O \\rightarrow H_3PO_3 + 3HBr},\\quad \\mathrm{PI_3 + 3H_2O \\rightarrow H_3PO_3 + 3HI}$$\n2. **Physical State and Hydrogen Bonding:** $\\mathrm{HF}$ is a liquid (b.p. $19.5^\\circ\\mathrm{C}$) due to strong intermolecular hydrogen bonding ($\\dots\\mathrm{F-H\\cdots F-H\\cdots}$); $\\mathrm{HCl, HBr, HI}$ are gases at room temperature."
      },
      {
        "prompt": "Thermal stability, acid strength, and reducing power",
        "answer": "3. **Thermal Stability:** Decreases down the group: $\\mathbf{HF > HCl > HBr > HI}$, tracking bond dissociation enthalpy ($\\mathrm{HF}: 565 \\rightarrow \\mathrm{HI}: 297\\text{ kJ mol}^{-1}$).\n4. **Acid Strength:** Increases down the group: $\\mathbf{HF < HCl < HBr < HI}$. $\\mathrm{HF}$ is a weak acid ($pK_a=3.17$), while $\\mathrm{HI}$ is the strongest hydrohalic acid because the weaker $\\mathrm{H-I}$ bond dissociates most completely in water.\n5. **Reducing Power:** Increases down the group: $\\mathbf{HF < HCl < HBr < HI}$. $\\mathrm{HI}$ easily reduces conc. $\\mathrm{H_2SO_4}$ to $\\mathrm{SO_2}$ and $\\mathrm{H_2S}$."
      }
    ]
  },
  {
    "sourceId": "9.5-LA-26",
    "question": "Explain the qualitative analytical tests for halide ions (Cl-, Br-, I-) using AgNO3 and chlorine water / carbon tetrachloride layer test.",
    "subparts": [
      {
        "prompt": "Silver nitrate precipitation and ammonia solubility",
        "answer": "1. **Silver Nitrate Test:**\n   * **Chloride ($\\mathrm{Cl^-}$):** Forms curdy white precipitate of $\\mathrm{AgCl}$, which dissolves completely in dilute $\\mathrm{NH_4OH}$:\n     $$\\mathrm{AgCl(s) + 2NH_4OH(aq) \\rightarrow [Ag(NH_3)_2]Cl(aq) + 2H_2O}$$\n   * **Bromide ($\\mathrm{Br^-}$):** Forms pale yellow precipitate of $\\mathrm{AgBr}$, sparingly soluble in dilute $\\mathrm{NH_4OH}$ but soluble in concentrated $\\mathrm{NH_4OH}$.\n   * **Iodide ($\\mathrm{I^-}$):** Forms bright canary yellow precipitate of $\\mathrm{AgI}$, completely insoluble in both dilute and concentrated $\\mathrm{NH_4OH}$."
      },
      {
        "prompt": "Chlorine water and CCl4 / CHCl3 layer test",
        "answer": "2. **Organic Layer Test (Chlorine Water Displacement):**\n   Chlorine is more electronegative and displaces bromide and iodide from their salts:\n   * **Bromide:** Fresh chlorine water oxidizes $\\mathrm{Br^-}$ to free bromine:\n     $$2\\mathrm{KBr} + \\mathrm{Cl_2} \\rightarrow 2\\mathrm{KCl} + \\mathrm{Br_2}$$\n     Shaking with $\\mathrm{CCl_4}$ or $\\mathrm{CHCl_3}$ dissolves non-polar $\\mathrm{Br_2}$, colouring the lower organic layer **orange-red / reddish-brown**.\n   * **Iodide:** Fresh chlorine water oxidizes $\\mathrm{I^-}$ to free iodine:\n     $$2\\mathrm{KI} + \\mathrm{Cl_2} \\rightarrow 2\\mathrm{KCl} + \\mathrm{I_2}$$\n     The non-polar $\\mathrm{I_2}$ dissolves in $\\mathrm{CCl_4}$, colouring the organic layer **brilliant violet / purple**.\n     *Excess chlorine:* Decolourizes the violet layer by oxidizing $\\mathrm{I_2}$ to colourless iodic acid ($\\mathrm{I_2 + 5Cl_2 + 6H_2O \\rightarrow 2HIO_3 + 10HCl}$)."
      }
    ]
  },
  {
    "sourceId": "9.5-LA-27",
    "question": "What are oxoacids of halogens? Give the names, formulas, oxidation states, and relative acid strengths of the oxoacids of chlorine.",
    "subparts": [
      {
        "prompt": "Formulas and oxidation states of chlorine oxoacids",
        "answer": "Chlorine forms four series of oxoacids:\n1. **Hypochlorous acid ($\\mathrm{HOCl}$ or $\\mathrm{HClO}$):** Oxidation state $= \\mathbf{+1}$\n2. **Chlorous acid ($\\mathrm{HClO_2}$):** Oxidation state $= \\mathbf{+3}$\n3. **Chloric acid ($\\mathrm{HClO_3}$):** Oxidation state $= \\mathbf{+5}$\n4. **Perchloric acid ($\\mathrm{HClO_4}$):** Oxidation state $= \\mathbf{+7}$"
      },
      {
        "prompt": "Acid strength trend and conjugate base stability",
        "answer": "**Acid Strength Order:**\n$$\\mathbf{HClO < HClO_2 < HClO_3 < HClO_4}$$\n*Scientific Reason:* As the oxidation state of chlorine increases from $+1$ to $+7$, the number of strongly electronegative terminal non-hydrogen oxo-atoms ($=O$) increases ($0$ in $\\mathrm{HOCl} \\rightarrow 3$ in $\\mathrm{HClO_4}$).\n* These terminal oxygen atoms exert a powerful electron-withdrawing inductive effect, pulling electron density away from the $\\mathrm{O-H}$ bond and making proton release easier.\n* Furthermore, the conjugate perchlorate anion ($\\mathrm{ClO_4^-}$) has 4 equivalent resonant oxygen atoms over which the negative charge is maximally delocalized, making $\\mathrm{ClO_4^-}$ exceptionally stable and rendering $\\mathrm{HClO_4}$ one of the strongest known Br\u00f8nsted acids."
      }
    ]
  },
  {
    "sourceId": "9.6-LA-28",
    "question": "Describe the crystalline allotropes of carbon: diamond, graphite, and fullerenes. Compare their crystal lattices, hybridization, electrical conductivity, and hardness.",
    "subparts": [
      {
        "prompt": "Lattice structures and hybridization of diamond and graphite",
        "answer": "1. **Diamond:**\n   * **Hybridization:** $\\mathrm{sp^3}$. Each carbon atom is tetrahedrally bonded to four neighboring carbon atoms by strong, localized covalent $\\sigma$ bonds ($\\mathrm{C-C} = 154\\text{ pm}$, bond angle $109^\\circ 28'$).\n   * **Network:** Creates a rigid, interlocking 3D giant macromolecular network.\n   * **Hardness & Conductivity:** Hardest natural substance (Mohs hardness $10$); electrical insulator because all 4 valence electrons are tightly localized.\n2. **Graphite:**\n   * **Hybridization:** $\\mathrm{sp^2}$. Carbon atoms form planar 2D hexagonal rings ($\\mathrm{C-C} = 141.5\\text{ pm}$, bond angle $120^\\circ$).\n   * **Layers:** The sheets are stacked parallel, held by weak van der Waals dispersion forces across a large interlayer spacing of $340\\text{ pm}$. Layers easily slip over each other under shear stress, giving softness and lubricating ability.\n   * **Conductivity:** The fourth unhybridized $2p_z$ electron is delocalized over the hexagonal sheet, conferring high electrical conductivity along the planes."
      },
      {
        "prompt": "Fullerenes and comparative summary",
        "answer": "3. **Buckminsterfullerene ($\\mathrm{C_{60}}$):**\n   * Truncated icosahedral closed cage ('buckyball') containing $60$ carbon atoms arranged as $12$ pentagons and $20$ hexagons.\n   * Hybridization is approximately $\\mathrm{sp^2}$ with delocalized aromatic $\\pi$ character. Soluble in non-polar organic solvents like toluene (yielding a magenta solution).\n\n| Property | Diamond | Graphite | Fullerene ($\\mathrm{C_{60}}$) |\n| :--- | :--- | :--- | :--- |\n| **Hybridization** | $\\mathrm{sp^3}$ | $\\mathrm{sp^2}$ | $\\mathrm{sp^2}$ (curved) |\n| **Structure** | 3D tetrahedral | 2D layered sheets | Zero-dimensional spherical cage |\n| **Hardness** | Extremely hard (10) | Soft and soapy (1-2) | Relatively soft solid |\n| **Conductivity** | Insulator | Conductor | Semiconductor |"
      }
    ]
  },
  {
    "sourceId": "9.6-LA-29",
    "question": "Describe the laboratory preparation, physical properties, toxicity, and reducing actions of carbon monoxide gas.",
    "subparts": [
      {
        "prompt": "Laboratory preparation and physiological toxicity",
        "answer": "1. **Laboratory Preparation:** Dehydration of formic acid by concentrated sulphuric acid at $100^\\circ\\mathrm{C}$:\n   $$\\mathrm{HCOOH(l)} \\xrightarrow[100^\\circ\\mathrm{C}]{\\mathrm{conc.\\ H_2SO_4}} \\mathbf{CO(g)}\\uparrow + \\mathrm{H_2O(l)}$$\n   Collected over water as it is virtually insoluble.\n2. **Toxicity Mechanism:** Inhaled $\\mathrm{CO}$ binds to hemoglobin to form carboxyhemoglobin ($\\mathrm{HbCO}$):\n   $$\\mathrm{Hb + CO \\rightleftharpoons HbCO}$$\n   The affinity of hemoglobin for $\\mathrm{CO}$ is $250-300\\text{ times}$ greater than for $\\mathrm{O_2}$. $\\mathrm{HbCO}$ cannot transport oxygen, causing hypoxia, loss of consciousness, and death from cellular asphyxiation."
      },
      {
        "prompt": "Reducing actions and carbonyl formation",
        "answer": "3. **Powerful Reducing Actions:**\n   * Reduces iron oxides in metallurgy: $\\mathrm{Fe_2O_3 + 3CO \\rightarrow 2Fe + 3CO_2}$\n   * Reduces copper oxide: $\\mathrm{CuO + CO \\rightarrow Cu + CO_2}$\n   * Reduces iodine pentoxide quantitatively: $\\mathrm{I_2O_5 + 5CO \\rightarrow I_2 + 5CO_2}$ (used in quantitative $\\mathrm{CO}$ estimation).\n4. **Transition Metal Carbonyls:** Acts as a $\\pi$-acid ligand donating lone pair and accepting metal $d$-electrons by back-bonding (e.g., Mond nickel purification: $\\mathrm{Ni + 4CO \\rightleftharpoons Ni(CO)_4}$)."
      }
    ]
  },
  {
    "sourceId": "9.6-LA-30",
    "question": "Describe the laboratory preparation of carbon dioxide. Detail its acidic nature, reactions with bases, and industrial manufacture.",
    "subparts": [
      {
        "prompt": "Laboratory preparation and lime water reactions",
        "answer": "1. **Laboratory Preparation:** Action of dilute hydrochloric acid on calcium carbonate (marble chips):\n   $$\\mathrm{CaCO_3(s)} + 2\\mathrm{HCl(dil)} \\rightarrow \\mathrm{CaCl_2(aq)} + \\mathrm{H_2O(l)} + \\mathbf{CO_2(g)}\\uparrow$$\n   *Note:* Dilute $\\mathrm{H_2SO_4}$ cannot be used because insoluble $\\mathrm{CaSO_4}$ coats the marble chips and stops the reaction.\n2. **Lime Water Test:**\n   * Short time: Turns milky due to white $\\mathrm{CaCO_3}$ precipitate:\n     $$\\mathrm{Ca(OH)_2 + CO_2 \\rightarrow CaCO_3\\downarrow(white) + H_2O}$$\n   * Excess $\\mathrm{CO_2}$: Milkiness clears, forming soluble calcium bicarbonate:\n     $$\\mathrm{CaCO_3 + H_2O + CO_2 \\rightarrow Ca(HCO_3)_2(aq)}$$"
      },
      {
        "prompt": "Acidic nature and industrial recovery",
        "answer": "3. **Acidic Nature:** Dissolves in water to form diprotic carbonic acid:\n   $$\\mathrm{CO_2(g) + H_2O(l) \\rightleftharpoons H_2CO_3(aq) \\rightleftharpoons H^+ + HCO_3^-}$$\n4. **Industrial Manufacture:**\n   * Calcination of limestone in lime kilns: $\\mathrm{CaCO_3 \\xrightarrow{1000^\\circ\\mathrm{C}} CaO + CO_2\\uparrow}$\n   * Byproduct in ammonia synthesis (steam reforming of methane: $\\mathrm{CH_4 + 2H_2O \\rightarrow CO_2 + 4H_2}$)\n   * Fermentation of glucose to ethanol: $\\mathrm{C_6H_{12}O_6 \\xrightarrow{\\text{zymase}} 2C_2H_5OH + 2CO_2\\uparrow}$."
      }
    ]
  },
  {
    "sourceId": "9.6-LA-31",
    "question": "Explain the carbon cycle in nature. Discuss the balance between photosynthesis, respiration, fossil fuel combustion, and ocean absorption.",
    "subparts": [
      {
        "prompt": "Natural flux: photosynthesis and respiration",
        "answer": "The carbon cycle maintains dynamic equilibrium of carbon throughout the biosphere, atmosphere, hydrosphere, and lithosphere:\n1. **Fixation via Photosynthesis:** Green plants absorb atmospheric $\\mathrm{CO_2}$ in the presence of sunlight and chlorophyll to synthesize carbohydrates:\n   $$6\\mathrm{CO_2} + 6\\mathrm{H_2O} \\xrightarrow{h\\nu,\\ \\text{chlorophyll}} \\mathrm{C_6H_{12}O_6} + 6\\mathrm{O_2}$$\n2. **Release via Cellular Respiration & Decay:** Plants, animals, and microbial decomposers oxidize glucose, returning $\\mathrm{CO_2}$ to the atmosphere:\n   $$\\mathrm{C_6H_{12}O_6} + 6\\mathrm{O_2} \\rightarrow 6\\mathrm{CO_2} + 6\\mathrm{H_2O} + \\text{energy}$$"
      },
      {
        "prompt": "Ocean buffering and anthropogenic fossil fuel disturbance",
        "answer": "3. **Ocean Carbon Sink:** Oceans absorb $\\sim 30\\%$ of global $\\mathrm{CO_2}$, establishing a carbonate buffer:\n   $$\\mathrm{CO_2(g) \\rightleftharpoons CO_2(aq) + H_2O \\rightleftharpoons H_2CO_3 \\rightleftharpoons H^+ + HCO_3^- \\rightleftharpoons 2H^+ + CO_3^{2-}}$$\n   Marine organisms incorporate $\\mathrm{Ca^{2+}}$ and $\\mathrm{CO_3^{2-}}$ into $\\mathrm{CaCO_3}$ shells and corals.\n4. **Anthropogenic Perturbation:** Industrial combustion of fossil fuels (coal, oil, gas) releases sequestered ancient carbon at rates far exceeding biological fixation, elevating atmospheric $\\mathrm{CO_2}$ from pre-industrial levels ($280\\text{ ppm}$) to over $420\\text{ ppm}$, driving global climate change and ocean acidification."
      }
    ]
  },
  {
    "sourceId": "9.6-LA-32",
    "question": "What are producer gas and water gas? Describe their industrial manufacture, calorific values, and chemical reactions.",
    "subparts": [
      {
        "prompt": "Manufacture and reactions of water gas",
        "answer": "1. **Water Gas (Synthesis Gas / Blue Gas):**\n   * **Manufacture:** Alternating blasts of air and superheated steam are blown through a bed of incandescent red-hot coke ($1000-1400^\\circ\\mathrm{C}$):\n     $$\\mathrm{C(s)} + \\mathrm{H_2O(g)} \\xrightarrow{1000^\\circ\\mathrm{C}} \\mathbf{CO(g) + H_2(g)},\\quad \\Delta H = +131.3\\text{ kJ}\\quad (\\text{endothermic})$$\n   * **Composition:** $\\sim 40-50\\%\\ \\mathrm{CO}$, $45-50\\%\\ \\mathrm{H_2}$, small amounts of $\\mathrm{CO_2}$ and $\\mathrm{N_2}$.\n   * **Calorific Value:** High: $\\sim 13,000\\text{ kJ m}^{-3}$. Used for industrial synthesis of methanol and hydrogen."
      },
      {
        "prompt": "Manufacture and reactions of producer gas",
        "answer": "2. **Producer Gas:**\n   * **Manufacture:** A continuous blast of air mixed with a little steam is blown through a deep bed of incandescent coke in a producer furnace at $1100^\\circ\\mathrm{C}$:\n     $$2\\mathrm{C(s)} + \\mathrm{O_2(air)} + 4\\mathrm{N_2(air)} \\rightarrow \\mathbf{2CO(g) + 4N_2(g)},\\quad \\Delta H = -221\\text{ kJ}\\quad (\\text{exothermic})$$\n   * **Composition:** $\\sim 30-34\\%\\ \\mathrm{CO}$, $60-65\\%\\ \\mathrm{N_2}$, $2-3\\%\\ \\mathrm{H_2}$.\n   * **Calorific Value:** Lower: $\\sim 5,400\\text{ kJ m}^{-3}$ due to inert $\\mathrm{N_2}$ diluent. Cheap fuel for industrial furnaces (glass, steel, ceramics)."
      }
    ]
  },
  {
    "sourceId": "9.7-LA-33",
    "question": "Compare the allotropes of phosphorus: white, red, and black phosphorus. Detail their preparation, molecular structures, stability, and chemical differences.",
    "subparts": [
      {
        "prompt": "White phosphorus structure and reactivity",
        "answer": "1. **White Phosphorus ($\\mathrm{P_4}$):**\n   * **Structure:** Discrete tetrahedral $\\mathrm{P_4}$ cage molecule. The internal bond angle is $60^\\circ$, far smaller than the preferred normal angle of $90-109^\\circ$, creating enormous **angular ring strain**.\n   * **Reactivity:** Highly unstable and exceptionally reactive. Ignites spontaneously in air at $30-35^\\circ\\mathrm{C}$ (stored submerged under water):\n     $$\\mathrm{P_4 + 5O_2 \\rightarrow P_4O_{10}}$$\n   * Highly poisonous ($50\\text{ mg}$ lethal dose), soluble in $\\mathrm{CS_2}$, and exhibits greenish chemiluminescence in darkness."
      },
      {
        "prompt": "Red and black phosphorus structures and comparison",
        "answer": "2. **Red Phosphorus:**\n   * **Preparation:** Heating white phosphorus at $250^\\circ\\mathrm{C}$ in an inert atmosphere of $\\mathrm{CO_2}$ or $\\mathrm{N_2}$ for several hours.\n   * **Structure:** Polymeric chain of $\\mathrm{P_4}$ tetrahedra linked covalently. Strain is relieved, making it thermodynamically stable, non-poisonous, and insoluble in $\\mathrm{CS_2}$. Ignition temperature is $260^\\circ\\mathrm{C}$.\n3. **Black Phosphorus:**\n   * **Preparation:** Heating white phosphorus at $200^\\circ\\mathrm{C}$ under high pressure ($12,000\\text{ atm}$).\n   * **Structure:** Highly stable corrugated or puckered layered crystal structure resembling graphite. Conducts electricity and is the most thermodynamically stable allotrope of phosphorus."
      }
    ]
  },
  {
    "sourceId": "9.7-LA-34",
    "question": "Describe the laboratory preparation of phosphine gas. Why is an inert gas used? Explain the spontaneous combustion and formation of vortex rings.",
    "subparts": [
      {
        "prompt": "Apparatus, reactants, and inert atmosphere requirement",
        "answer": "Phosphine ($\\mathrm{PH_3}$) is prepared by boiling white phosphorus with $30-40\\%$ concentrated sodium hydroxide solution in an apparatus purged with an **inert atmosphere of $\\mathrm{CO_2}$ or coal gas**:\n$$\\mathbf{P_4(s)} + 3\\mathrm{NaOH(aq)} + 3\\mathrm{H_2O(l)} \\xrightarrow{\\mathrm{CO_2\\ atm},\\ \\Delta} 3\\mathbf{NaH_2PO_2(aq)} + \\mathbf{PH_3(g)}\\uparrow$$\n*(Sodium hypophosphite and phosphine)*\n* **Why Inert Gas:** The laboratory gas contains volatile traces of **diphosphine ($\\mathrm{P_2H_4}$)**. In the presence of atmospheric air inside the flask, diphosphine ignites spontaneously, causing dangerous explosions. Purging with $\\mathrm{CO_2}$ displaces all oxygen before heating."
      },
      {
        "prompt": "Vortex ring mechanism and purification",
        "answer": "* **Spontaneous Combustion & Vortex Rings:** As gas bubbles emerge from water into open air, the trace diphosphine ignites on contact with atmospheric oxygen:\n  $$\\mathrm{2P_2H_4 + 7O_2 \\rightarrow 2P_2O_5 + 4H_2O}$$\n  The flame ignites the main phosphine gas:\n  $$2\\mathrm{PH_3 + 4O_2 \\rightarrow P_4O_{10} + 3H_2O}$$\n  Micro-particles of white $\\mathrm{P_4O_{10}}$ smoke form rotating toroidal vortex rings rising into the air.\n* **Purification:** Passing the impure gas through a freezing mixture liquefies diphosphine; or bubbling through concentrated $\\mathrm{HI}$ forms phosphonium iodide crystals ($\\mathrm{PH_3 + HI \\rightarrow PH_4I}$), which on heating with $\\mathrm{KOH}$ yields pure, non-inflammable $\\mathrm{PH_3}$."
      }
    ]
  },
  {
    "sourceId": "9.7-LA-35",
    "question": "What are oxoacids of phosphorus? Detail the formulas, oxidation states, basicities, and structures of hypophosphorous, phosphorous, and orthophosphoric acids.",
    "subparts": [
      {
        "prompt": "Formulas, structures, and basicities",
        "answer": "1. **Hypophosphorous acid (Phosphinic acid, $\\mathrm{H_3PO_2}$):**\n   * Oxidation state $= \\mathbf{+1}$. Structure contains: $1\\ \\mathrm{P=O}$, $1\\ \\mathrm{P-OH}$, and $2\\ \\mathrm{P-H}$ bonds.\n   * **Basicity $= 1$ (Monoprotic):** Only the hydrogen atom bonded to oxygen is ionizable as $\\mathrm{H^+}$.\n   * Powerful reducing agent due to two directly bonded $\\mathrm{P-H}$ hydrogens.\n2. **Phosphorous acid (Phosphonic acid, $\\mathrm{H_3PO_3}$):**\n   * Oxidation state $= \\mathbf{+3}$. Structure contains: $1\\ \\mathrm{P=O}$, $2\\ \\mathrm{P-OH}$, and $1\\ \\mathrm{P-H}$ bond.\n   * **Basicity $= 2$ (Diprotic):** Possesses two ionizable $\\mathrm{-OH}$ protons. Moderate reducing agent."
      },
      {
        "prompt": "Orthophosphoric acid and pyrophosphoric acid",
        "answer": "3. **Orthophosphoric acid ($\\mathrm{H_3PO_4}$):**\n   * Oxidation state $= \\mathbf{+5}$. Structure contains: $1\\ \\mathrm{P=O}$ and $3\\ \\mathrm{P-OH}$ bonds (zero $\\mathrm{P-H}$ bonds).\n   * **Basicity $= 3$ (Triprotic):** Ionizes in three stages ($K_{a1} = 7.5\\times 10^{-3}, K_{a2} = 6.2\\times 10^{-8}, K_{a3} = 4.8\\times 10^{-13}$), forming three series of salts: $\\mathrm{NaH_2PO_4, Na_2HPO_4, Na_3PO_4}$. Has zero reducing power.\n4. **Pyrophosphoric acid ($\\mathrm{H_4P_2O_7}$):**\n   * Formed by condensing two molecules of $\\mathrm{H_3PO_4}$ with elimination of water: $2\\mathrm{H_3PO_4 \\xrightarrow{\\Delta} H_4P_2O_7 + H_2O}$. Contains a $\\mathrm{P-O-P}$ bridge and is **tetrabasic**."
      }
    ]
  },
  {
    "sourceId": "9.8-LA-36",
    "question": "Describe the allotropes of sulphur: rhombic, monoclinic, and plastic sulphur. Explain the transition temperature and the molecular structure of the S8 crown ring.",
    "subparts": [
      {
        "prompt": "Rhombic and monoclinic sulphur and transition point",
        "answer": "1. **Rhombic Sulphur ($\\alpha$-Sulphur):**\n   * Octahedral, bright lemon-yellow crystals. Stable below **$95.6^\\circ\\mathrm{C}$ ($368.8\\text{ K}$)**.\n   * Density $= 2.07\\text{ g cm}^{-3}$, melting point $= 112.8^\\circ\\mathrm{C}$. Insoluble in water, soluble in $\\mathrm{CS_2}$.\n2. **Monoclinic Sulphur ($\\beta$-Sulphur):**\n   * Long, needle-shaped prismatic crystals. Stable between **$95.6^\\circ\\mathrm{C}$ and $119.2^\\circ\\mathrm{C}$**.\n   * Density $= 1.98\\text{ g cm}^{-3}$, melting point $= 119.2^\\circ\\mathrm{C}$. Soluble in $\\mathrm{CS_2}$.\n\n**Transition Temperature ($95.6^\\circ\\mathrm{C}$):**\nAt $95.6^\\circ\\mathrm{C}$, both rhombic and monoclinic forms coexist in reversible thermodynamic equilibrium: $\\alpha\\text{-S} \\rightleftharpoons \\beta\\text{-S}$."
      },
      {
        "prompt": "S8 crown structure and plastic sulphur",
        "answer": "3. **Crown-Shaped $\\mathrm{S_8}$ Ring Structure:**\n   * Both $\\alpha$ and $\\beta$ sulphur consist of discrete homocyclic **$\\mathrm{S_8}$ puckered crown-shaped rings**.\n   * $\\mathrm{S-S}$ bond length $= 204\\text{ pm}$, $\\angle\\mathrm{S-S-S} = 107^\\circ$. The ring avoids planar angle strain by puckering.\n4. **Plastic Sulphur ($\\gamma$-Sulphur):**\n   * Prepared by pouring boiling liquid sulphur ($>200^\\circ\\mathrm{C}$) into cold water in a thin stream.\n   * Forms an amorphous, dark-brown rubbery elastic mass consisting of entangled open helical chains of sulphur atoms. It is insoluble in $\\mathrm{CS_2}$ and slowly transforms back into yellow rhombic $\\mathrm{S_8}$ upon standing.\n\n**Puckered Crown Ring (S₈) Structural Diagram:**\n```\n            S         S                 • Crown conformation with D₄d symmetry\n          ╱   ╲     ╱   ╲               • 8 Sulphur atoms in zig-zag non-planar ring\n        S       S─S       S             • Bond length S-S = 206 pm\n         ╲               ╱              • Bond angle ∠S-S-S = 107.8°\n           S ───────── S                • Both Rhombic (α) and Monoclinic (β) contain S₈ rings\n```"
      }
    ]
  },
  {
    "sourceId": "9.8-LA-37",
    "question": "Describe the preparation of hydrogen sulphide gas using Kipp's apparatus. Explain the construction, working principle, and the precipitation of Group II and Group IIIB cations in qualitative analysis.",
    "subparts": [
      {
        "prompt": "Kipp's apparatus construction and automatic regulation",
        "answer": "Kipp's apparatus consists of three conjoined glass bulbs ($A, B, C$):\n\n**Apparatus Construction & Working Diagram:**\n```\n                 ┌─────────────┐\n                 │   Bulb A    │  ◄── Thistle Funnel (Acid Reservoir)\n                 └──────┬──────┘\n                        │ Long central tube extending into Bulb C\n           ┌────────────┴────────────┐\n           │         Bulb B          │  ◄── Perforated shelf holding solid FeS lumps\n   H₂S ◄── │ [ Delivery Tube + Tap ] │\n           └────────────┬────────────┘\n                        │\n           ┌────────────┴────────────┐\n           │         Bulb C          │  ◄── Lower acid reservoir communicating with A\n           └─────────────────────────┘\n```\n* Middle bulb $B$ has a waist connecting to lower bulb $C$, and a delivery tube with stopcock. Solid sticks of ferrous sulphide ($\\mathrm{FeS}$) are placed in bulb $B$.\n* Dilute sulphuric acid is poured into top funnel bulb $A$, flowing down a stem into bottom bulb $C$.\n* **When stopcock is opened:** Acid rises from $C$ into $B$, reacting with $\\mathrm{FeS}$ to evolve $\\mathrm{H_2S}$ gas:\n  $$\\mathrm{FeS(s) + H_2SO_4(aq) \\rightarrow FeSO_4(aq) + H_2S(g)}\\uparrow$$\n* **When stopcock is closed:** Accumulated $\\mathrm{H_2S}$ gas pressure forces the acid down out of bulb $B$ and up into bulb $A$. The acid is separated from the $\\mathrm{FeS}$, automatically halting gas generation without reagent waste."
      },
      {
        "prompt": "Role in qualitative cation analysis (Group II vs IIIB)",
        "answer": "Hydrogen sulphide is a weak dibasic acid: $\\mathrm{H_2S \\rightleftharpoons 2H^+ + S^{2-}}$.\n* **Group II Precipitation (Acidic Medium: dil. $\\mathrm{HCl + H_2S}$):**\n  $\\mathrm{HCl}$ strongly ionizes ($\\mathrm{HCl \\rightarrow H^+ + Cl^-}$). High $[H^+]$ exerts a common ion effect, suppressing $\\mathrm{H_2S}$ ionization and keeping $[S^{2-}]$ extremely low. However, Group II cations ($\\mathrm{Cu^{2+}, Pb^{2+}, Bi^{3+}, Cd^{2+}}$) have extraordinarily tiny solubility products ($K_{sp}$ of $\\mathrm{CuS} = 6.3\\times 10^{-36}$). Even this tiny $[S^{2-}]$ exceeds their $K_{sp}$, precipitating them.\n* **Group IIIB Precipitation (Alkaline Medium: $\\mathrm{NH_4OH + NH_4Cl + H_2S}$):**\n  $\\mathrm{OH^-}$ removes $\\mathrm{H^+}$ from $\\mathrm{H_2S}$ as water, driving ionization right and increasing $[S^{2-}]$. Group IIIB cations ($\\mathrm{Zn^{2+}, Ni^{2+}, Co^{2+}, Mn^{2+}}$) have higher $K_{sp}$ ($K_{sp}$ of $\\mathrm{ZnS} = 1.6\\times 10^{-24}$) and precipitate only in this high sulphide concentration."
      }
    ]
  },
  {
    "sourceId": "9.8-LA-38",
    "question": "Describe the manufacture of sulphuric acid by the Contact Process. Discuss the physical principles, V2O5 catalyst, oleum formation, and plant operations.",
    "subparts": [
      {
        "prompt": "Reactions and Le Chatelier optimization",
        "answer": "Contact Process manufacture of $\\mathrm{H_2SO_4}$:\n1. **Sulphur Dioxide Production:** Burning sulphur or iron pyrites in air:\n   $$\\mathrm{S(s) + O_2(g) \\rightarrow SO_2(g)},\\quad 4\\mathrm{FeS_2 + 11O_2 \\rightarrow 2Fe_2O_3 + 8SO_2}$$\n2. **Catalytic Oxidation of $\\mathrm{SO_2}$ to $\\mathrm{SO_3}$:**\n   $$2\\mathrm{SO_2(g)} + \\mathrm{O_2(g)} \\xrightarrow{\\mathrm{V_2O_5}} 2\\mathrm{SO_3(g)},\\quad \\Delta H = -196.6\\text{ kJ}\\quad (\\text{exothermic})$$\n   * **Optimum Conditions:**\n     * Temperature: $450-500^\\circ\\mathrm{C}$ (balances exothermic equilibrium shift and reaction rate).\n     * Pressure: $1-2\\text{ atm}$ (slight positive pressure is sufficient; $3\\text{ moles} \\rightarrow 2\\text{ moles}$).\n     * Catalyst: Vanadium pentoxide ($\\mathrm{V_2O_5}$) on silica support."
      },
      {
        "prompt": "Oleum absorption and purification",
        "answer": "3. **Oleum Formation:** $\\mathrm{SO_3}$ gas is absorbed in $98\\%$ concentrated $\\mathrm{H_2SO_4}$ to form oleum:\n   $$\\mathrm{SO_3(g)} + \\mathrm{H_2SO_4(98\\%)} \\rightarrow \\mathbf{H_2S_2O_7(l)}\\quad (\\text{oleum / pyrosulphuric acid})$$\n   *Direct dissolution in water is avoided* because the reaction is violently exothermic, producing an unmanageable acid mist of fine droplets that escapes into air.\n4. **Dilution:** Oleum is carefully diluted with calculated volumes of water to yield sulphuric acid of required commercial concentration ($96-98\\%$):\n   $$\\mathrm{H_2S_2O_7(l) + H_2O(l) \\rightarrow 2H_2SO_4(l)}$$"
      }
    ]
  },
  {
    "sourceId": "9.8-LA-39",
    "question": "Discuss the properties of concentrated sulphuric acid: dibasic acid behavior, dehydrating agent, oxidizing agent, and non-volatile acid displacements.",
    "subparts": [
      {
        "prompt": "Acidic and dehydrating behavior",
        "answer": "1. **Dibasic Acid Nature:** Ionizes in two stages:\n   $$\\mathrm{H_2SO_4 + H_2O \\rightarrow H_3O^+ + HSO_4^-}\\quad (K_{a1} > 10^3,\\ \\text{very strong})$$\n   $$\\mathrm{HSO_4^- + H_2O \\rightleftharpoons H_3O^+ + SO_4^{2-}}\\quad (K_{a2} = 1.2\\times 10^{-2})$$\n   Forms normal sulphates ($\\mathrm{Na_2SO_4}$) and bisulphates ($\\mathrm{NaHSO_4}$).\n2. **Dehydrating Agent:** Strips water from hydrated salts and organic molecules:\n   * Blue vitriol to white: $\\mathrm{CuSO_4 \\cdot 5H_2O \\xrightarrow{\\mathrm{H_2SO_4}} CuSO_4 + 5H_2O}$\n   * Sucrose charring: $\\mathrm{C_{12}H_{22}O_{11} \\xrightarrow{\\mathrm{H_2SO_4}} 12C + 11H_2O}$\n   * Ethanol to ethene ($170^\\circ\\mathrm{C}$): $\\mathrm{C_2H_5OH \\xrightarrow{\\mathrm{H_2SO_4}} C_2H_4 + H_2O}$"
      },
      {
        "prompt": "Oxidizing and displacement reactions",
        "answer": "3. **Oxidizing Agent:** Decomposes at elevated temperature to yield nascent oxygen: $\\mathrm{H_2SO_4 \\rightarrow H_2O + SO_2 + [O]}$.\n   * Oxidizes non-metals: $\\mathrm{C + 2H_2SO_4 \\rightarrow CO_2 + 2SO_2 + 2H_2O}$\n   * Oxidizes metals: $\\mathrm{Cu + 2H_2SO_4 \\rightarrow CuSO_4 + SO_2 + 2H_2O}$\n4. **Displacement of More Volatile Acids:** High boiling point ($338^\\circ\\mathrm{C}$) allows conc. $\\mathrm{H_2SO_4}$ to displace volatile acids from their salts:\n   $$\\mathrm{NaCl + H_2SO_4 \\rightarrow NaHSO_4 + HCl}\\uparrow$$\n   $$\\mathrm{NaNO_3 + H_2SO_4 \\rightarrow NaHSO_4 + HNO_3}\\uparrow$$"
      }
    ]
  },
  {
    "sourceId": "9.8-LA-40",
    "question": "Describe the preparation, properties, and applications of sodium thiosulphate (hypo, Na2S2O3.5H2O). Detail its reactions with iodine, silver halides, and dilute acids.",
    "subparts": [
      {
        "prompt": "Preparation and action with dilute acids",
        "answer": "1. **Preparation:** Prepared by boiling an aqueous solution of sodium sulphite with flowers of sulphur:\n   $$\\mathrm{Na_2SO_3(aq)} + \\mathrm{S(s)} \\xrightarrow{\\text{boil}} \\mathbf{Na_2S_2O_3(aq)}$$\n   The solution is filtered, concentrated, and cooled to crystallize hypo crystals ($\\mathrm{Na_2S_2O_3 \\cdot 5H_2O}$).\n2. **Action of Dilute Acids:** Reacts with dilute $\\mathrm{HCl}$ or $\\mathrm{H_2SO_4}$ to liberate $\\mathrm{SO_2}$ with slow precipitation of yellow colloidal sulphur (turbidity):\n   $$\\mathrm{Na_2S_2O_3 + 2HCl \\rightarrow 2NaCl + H_2O + SO_2\\uparrow + S\\downarrow(yellow)}$$"
      },
      {
        "prompt": "Reactions with iodine and silver bromide (photography)",
        "answer": "3. **Reaction with Iodine (Iodometry):** Quantitative redox reaction forming sodium tetrathionate:\n   $$2\\mathrm{Na_2S_2O_3} + \\mathrm{I_2} \\rightarrow \\mathbf{Na_2S_4O_6} + 2\\mathrm{NaI}$$\n   Used as standard titrant in iodometric quantitative analysis.\n4. **Photographic Fixing:** Dissolves unexposed silver bromide to form a soluble coordination complex:\n   $$\\mathrm{AgBr(s)} + 2\\mathrm{Na_2S_2O_3(aq)} \\rightarrow \\mathbf{Na_3[Ag(S_2O_3)_2](aq)} + \\mathrm{NaBr(aq)}$$\n5. **Antichlor in Bleaching:** Destroys residual chlorine on bleached fabrics to prevent fabric damage:\n   $$\\mathrm{Na_2S_2O_3 + 4Cl_2 + 5H_2O \\rightarrow 2NaHSO_4 + 8HCl}$$"
      }
    ]
  }
];

export const CHEMISTRY_UNIT9_REVIEW = [
  {
    "question": "What is the difference between atomic hydrogen and nascent hydrogen?",
    "answer": "Atomic hydrogen is produced by thermal or electrical dissociation of molecular hydrogen at high temperatures (over 2000\u00b0C) or in an electric arc: H2 -> 2H (dissociation energy = 435.8 kJ/mol). It exists as isolated H atoms in high vacuum or gas phase. Nascent hydrogen is atomic hydrogen generated chemically in situ at room temperature from a reaction mixture (e.g. Zn + H2SO4 -> ZnSO4 + 2[H]). Both are far more reactive than molecular H2, but nascent hydrogen's reactivity is enhanced by the energy of the displacement reaction and immediate contact with substrates in solution."
  },
  {
    "question": "Why is heavy water toxic to higher living organisms, plants, and animals?",
    "answer": "Heavy water (D2O) alters reaction kinetics throughout biological systems due to the kinetic isotope effect. Stronger D-O and D-N hydrogen bonds alter protein folding, enzyme active site conformations, and nucleic acid duplex stability. Furthermore, metabolic enzyme reaction rates are slowed by factors of 2 to 10 in D2O, disrupting mitotic spindle formation during cell division and causing metabolic failure when D2O concentration in body fluids exceeds 20-30%."
  },
  {
    "question": "Explain why ozone is diamagnetic while dioxygen is paramagnetic.",
    "answer": "According to Molecular Orbital (MO) theory, dioxygen (O2) has 16 electrons with the valence electron configuration: (sigma 2s)^2 (sigma* 2s)^2 (sigma 2pz)^2 (pi 2px)^2 (pi 2py)^2 (pi* 2px)^1 (pi* 2py)^1. It contains two unpaired electrons in degenerate antibonding pi* orbitals, making O2 paramagnetic. In contrast, in ozone (O3), all 18 valence electrons are completely paired into bonding, non-bonding, and delocalized pi molecular orbitals, leaving zero unpaired electrons, rendering O3 diamagnetic."
  },
  {
    "question": "Why does nitric acid develop a yellow-brown colour on prolonged storage or exposure to sunlight?",
    "answer": "Pure nitric acid is a colourless liquid. On prolonged storage, and especially upon exposure to sunlight or warmth, it undergoes slow photochemical autodecomposition: 4HNO3 -> 4NO2 + 2H2O + O2^. The evolved nitrogen dioxide (NO2) is a reddish-brown gas that dissolves in the remaining liquid acid, imparting a yellow to yellowish-brown colouration (known as fuming nitric acid)."
  },
  {
    "question": "Explain why fluorine cannot form higher oxoacids or polyhalide ions unlike chlorine, bromine, and iodine.",
    "answer": "Fluorine belongs to the second period of the periodic table with electronic configuration 1s2 2s2 2p5. It possesses no vacant d-orbitals in its valence shell (n=2 shell has only 2s and 2p). Consequently, fluorine cannot expand its octet to accommodate more than 8 electrons, restricting it strictly to an oxidation state of -1 and covalency of 1. Chlorine, bromine, and iodine belong to period 3, 4, and 5 and have accessible vacant d-orbitals, allowing excitation of electrons to exhibit variable oxidation states (+1, +3, +5, +7) and form higher oxoacids and polyhalides like I3-."
  },
  {
    "question": "Why is carbon monoxide a neutral oxide while carbon dioxide is an acidic oxide?",
    "answer": "Carbon dioxide (CO2) dissolves in water to establish an equilibrium producing hydronium ions and carbonic acid: CO2 + H2O <=> H2CO3 <=> H+ + HCO3-, and it readily reacts with bases like NaOH to form carbonates. In contrast, carbon monoxide (CO) is practically insoluble in water, does not generate H+ or OH- ions, does not alter the colour of indicators, and does not react with aqueous acids or bases at room temperature, classifying it as a neutral oxide."
  },
  {
    "question": "Why does white phosphorus glow in the dark (chemiluminescence)?",
    "answer": "The chemiluminescence of white phosphorus is caused by its slow gas-phase oxidation by oxygen in air at room temperature. Volatile P4 vapour reacts via a branching radical chain mechanism producing electronically excited intermediate radicals such as (PO)* and (HPO)*. As these excited species return to their ground electronic states, they release excess energy as visible green-yellow light photons without noticeable flame or high temperature."
  },
  {
    "question": "Why does hydrogen sulphide act only as a reducing agent whereas sulphur dioxide can act as both an oxidizing and a reducing agent?",
    "answer": "In hydrogen sulphide (H2S), sulphur is in its minimum possible oxidation state of -2. It cannot gain electrons to lower its oxidation state further; it can only lose electrons (oxidizing to 0 in S, +4 in SO2, or +6 in SO4(2-)). Therefore, H2S acts strictly as a reducing agent. In sulphur dioxide (SO2), sulphur is in an intermediate oxidation state of +4 (range of sulphur is -2 to +6). Because sulphur can be oxidized to +6 (reducing agent: SO2 + 2H2O -> SO4(2-) + 4H+ + 2e-) or reduced to 0 or -2 (oxidizing agent: SO2 + 4H+ + 4e- -> S + 2H2O), SO2 can act as both an oxidizing and a reducing agent."
  }
] as const;

export const CHEMISTRY_UNIT9_ACTIVITY_ANSWERS = [
  {
    "question": "Activity 9.1.1: Compare the reaction of granulated zinc with dilute sulphuric acid versus zinc with concentrated sulphuric acid.",
    "answer": "With dilute sulphuric acid, granulated zinc undergoes simple displacement liberating colourless, odourless, flammable hydrogen gas: Zn + H2SO4(dil) -> ZnSO4 + H2(g)^. In contrast, with hot concentrated sulphuric acid, H2SO4 acts as an oxidizing agent, liberating choking sulphur dioxide gas and water without free hydrogen: Zn + 2H2SO4(conc) -> ZnSO4 + SO2(g)^ + 2H2O."
  },
  {
    "question": "Activity 9.1.2: Demonstrate the test for hydrogen gas evolved from a metal-acid reaction.",
    "answer": "Collect the evolved gas in an inverted test tube and bring a burning wooden splinter near its mouth. The gas ignites with a distinctive 'pop' sound and burns with a pale blue flame, condensing tiny droplets of water on the cold inner walls of the tube: 2H2 + O2 -> 2H2O."
  },
  {
    "question": "Activity 9.1.3: Explain the reduction of ferric chloride (FeCl3) by nascent hydrogen versus molecular hydrogen.",
    "answer": "Add granulated zinc to dilute hydrochloric acid containing yellow FeCl3 solution. The nascent hydrogen [H] generated in situ instantly reduces yellow Fe3+ to pale green Fe2+: FeCl3 + [H] -> FeCl2 + HCl. If ordinary molecular H2 gas is bubbled through FeCl3 solution without zinc, the yellow colour remains unchanged because the high H-H bond energy prevents reaction at room temperature."
  },
  {
    "question": "Activity 9.1.4: How can the presence of deuterium in a water sample be experimentally identified?",
    "answer": "Deuterium enrichment can be identified by: (1) Measuring density (pure D2O density is 1.106 g/cm3 vs 1.000 g/cm3 for H2O), (2) Freezing point determination (D2O freezes at 3.82\u00b0C vs 0.00\u00b0C for H2O), and (3) Proton NMR spectroscopy where deuterium exhibits no resonance in 1H NMR but shows a 2H signal."
  },
  {
    "question": "Activity 9.1.5: Construct a simple lemon battery or water-splitting electrolytic cell to illustrate hydrogen generation.",
    "answer": "Submerge two pencil lead electrodes in water containing a pinch of baking soda (NaHCO3) and connect to a 9V battery. Vigorous bubbling occurs at both electrodes. The cathode evolves twice the gas volume of the anode (2H2 : 1O2), proving the empirical stoichiometric formula of water as H2O."
  },
  {
    "question": "Activity 9.2.1: Determine whether magnesium oxide, sulphur dioxide, and zinc oxide are acidic, basic, or amphoteric using litmus paper.",
    "answer": "Dissolve or suspend each oxide in distilled water and test with red and blue litmus: (1) Magnesium oxide (MgO) turns red litmus blue, confirming basic character; (2) Sulphur dioxide (SO2) turns moist blue litmus red, confirming acidic character; (3) Zinc oxide (ZnO) does not dissolve in neutral water, but dissolves in both dilute HCl (forming ZnCl2) and aqueous NaOH (forming soluble Na2ZnO2), proving amphoteric character."
  },
  {
    "question": "Activity 9.2.2: Demonstrate the thermal decomposition of hydrogen peroxide using manganese dioxide catalyst.",
    "answer": "Pour 10 mL of 6% H2O2 into a conical flask and add a spatula-tip of black MnO2 powder. Vigorous effervescence occurs instantly with evolution of heat. Insert a glowing wooden splint into the neck; the splint immediately bursts into flame, confirming that the evolved gas is pure dioxygen (2H2O2 -> 2H2O + O2^)."
  },
  {
    "question": "Activity 9.2.3: Demonstrate the restoring action of hydrogen peroxide on blackened lead oil painting.",
    "answer": "Treat a white filter paper spotted with black lead sulphide (PbS) precipitate with 3% hydrogen peroxide solution. Within seconds, the intense black spot turns completely white due to oxidation of PbS to white lead sulphate: PbS + 4H2O2 -> PbSO4(white) + 4H2O."
  },
  {
    "question": "Activity 9.2.4: Titrate hydrogen peroxide solution against standardized potassium permanganate to determine its volume strength.",
    "answer": "Pipette 10.0 mL of diluted H2O2 into a conical flask, add 10 mL of 2M H2SO4, and titrate against 0.02M KMnO4 solution until a permanent faint pink colour appears. Using the redox stoichiometry 2KMnO4 + 5H2O2 + 3H2SO4 -> K2SO4 + 2MnSO4 + 8H2O + 5O2, calculate the molarity of H2O2 and multiply by 11.2 to find the exact volume strength."
  },
  {
    "question": "Activity 9.2.5: Test for the presence of hydrogen peroxide using the potassium dichromate and ether test.",
    "answer": "To acidified potassium dichromate solution, add 2 mL of diethyl ether followed by a few drops of H2O2, and shake gently. The upper ether layer turns a brilliant deep blue due to the formation of chromium pentoxide (CrO5, butterfly structure) which extracts into the ether: Cr2O7(2-) + 4H2O2 + 2H+ -> 2CrO5 + 5H2O."
  },
  {
    "question": "Activity 9.3.1: Demonstrate the tailing of mercury by ozone and its subsequent removal.",
    "answer": "Pass ozonized oxygen over a pool of clean mercury in a Petri dish. The mercury loses its spherical meniscus, flattens out, and adheres to the glass leaving a dull grey-black trail of Hg2O: 2Hg + O3 -> Hg2O + O2. Add a few drops of dilute HCl or distilled water and shake vigorously; the meniscus immediately reforms and mercury recovers its mirror mobility."
  },
  {
    "question": "Activity 9.3.2: Prepare starch-iodide test paper and detect ozone gas.",
    "answer": "Dip filter paper strips in a freshly prepared paste of potassium iodide and starch, and dry them. Hold a moist strip in a gas stream suspected of containing ozone. The paper turns intense dark blue due to liberated iodine forming a starch-iodine helical inclusion complex: 2KI + H2O + O3 -> 2KOH + I2 + O2."
  },
  {
    "question": "Activity 9.3.3: Compare the bleaching of flower petals by ozone versus bleaching by sulphur dioxide.",
    "answer": "Place red rose petals in two separate gas jars containing ozone and moist sulphur dioxide. Ozone bleaches the red petal permanently to white by oxidation. Sulphur dioxide bleaches the petal temporarily by reduction; when the SO2-bleached petal is exposed to air, it gradually regains its pinkish-red hue."
  },
  {
    "question": "Activity 9.3.4: Discuss the environmental protection offered by the stratospheric ozone layer and measures for CFC phase-out.",
    "answer": "The stratospheric ozone layer absorbs harmful high-energy UV-B radiation (280-315 nm), preventing skin melanoma, cataracts, and marine phytoplankton mortality. The Montreal Protocol successfully phased out chlorofluorocarbons (CFCs) worldwide, replacing them with hydrofluorocarbons (HFCs) and hydrofluoroolefins (HFOs) with zero ozone-depletion potential."
  },
  {
    "question": "Activity 9.4.1: Perform the laboratory preparation of ammonia gas and observe its upward displacement collection.",
    "answer": "Grind ammonium chloride and slaked lime in 1:2 ratio and heat gently in a hard glass test tube clamped with its neck tilted downwards to prevent condensed water cracking the tube: 2NH4Cl + Ca(OH)2 -> CaCl2 + 2H2O + 2NH3^. The pungent gas is passed through a lime tower packed with CaO lumps and collected in an inverted dry gas jar by downward displacement of air."
  },
  {
    "question": "Activity 9.4.2: Perform the ammonia fountain experiment to demonstrate high solubility and basicity.",
    "answer": "Fill a dry round-bottom flask with dry ammonia gas and insert a rubber stopper fitted with a jet tube and a water dropper. Invert over a beaker of water containing red litmus. Squirting water from the dropper creates an immediate partial vacuum as NH3 dissolves; atmospheric pressure forces water up the jet as a spectacular blue fountain inside the flask."
  },
  {
    "question": "Activity 9.4.3: Demonstrate the detection of ammonia gas using concentrated hydrochloric acid.",
    "answer": "Dip a clean glass rod in concentrated hydrochloric acid and bring it to the mouth of a jar containing ammonia gas. Dense, thick white clouds of ammonium chloride smoke appear immediately without burning: NH3(g) + HCl(g) -> NH4Cl(s)."
  },
  {
    "question": "Activity 9.4.4: Perform the brown ring test for nitrate ions in a test tube.",
    "answer": "Add freshly prepared FeSO4 solution to a test tube containing potassium nitrate solution. Incline the tube at 45\u00b0 and slowly trickle 1-2 mL of concentrated H2SO4 down the inner side. A sharp, dark brown ring of [Fe(H2O)5(NO)]SO4 forms cleanly at the liquid-liquid junction."
  },
  {
    "question": "Activity 9.4.5: Observe the reaction of copper turnings with concentrated nitric acid.",
    "answer": "Add a few copper turnings to a test tube and add 2 mL of concentrated HNO3. A vigorous reaction begins immediately: the solution turns deep green-blue and dense, suffocating reddish-brown fumes of NO2 gas are evolved: Cu + 4HNO3(conc) -> Cu(NO3)2 + 2H2O + 2NO2^."
  },
  {
    "question": "Activity 9.4.6: Demonstrate the passivity of iron in concentrated nitric acid.",
    "answer": "Dip a clean, polished iron nail into concentrated nitric acid for 2 minutes, remove, and wash with water. Dip this nail into copper sulphate solution; no red copper deposits on the iron, proving that an impervious protective passive oxide layer (Fe3O4) has formed. Scratching the nail with a file restores its active displacement reactivity."
  },
  {
    "question": "Activity 9.5.1: Perform the laboratory preparation of chlorine gas and collect by downward delivery.",
    "answer": "Place black manganese dioxide (MnO2) powder in a round-bottom flask fitted with a thistle funnel and delivery tube. Pour concentrated HCl through the funnel and heat gently: MnO2 + 4HCl -> MnCl2 + 2H2O + Cl2^. Pass the greenish-yellow gas through a water bottle to absorb HCl fumes, then conc. H2SO4 to dry, and collect in upright jars by upward displacement of air."
  },
  {
    "question": "Activity 9.5.2: Demonstrate the bleaching action of chlorine on moist coloured cloth vs dry coloured cloth.",
    "answer": "Place a dry strip of coloured cotton cloth into a jar of dry chlorine; no bleaching occurs. Place a moist strip of coloured cotton cloth into the same jar; the colour disappears rapidly, proving that moisture is essential for chlorine to generate nascent oxygen: Cl2 + H2O -> 2HCl + [O]."
  },
  {
    "question": "Activity 9.5.3: Perform the silver nitrate test to distinguish chloride, bromide, and iodide salts.",
    "answer": "Prepare aqueous solutions of NaCl, NaBr, and NaI in three test tubes, acidify with dilute HNO3, and add AgNO3 solution: (1) NaCl gives a curdy white precipitate of AgCl, which dissolves easily in dilute NH4OH; (2) NaBr gives a pale cream-yellow precipitate of AgBr, sparingly soluble in dilute NH4OH but soluble in concentrated NH4OH; (3) NaI gives a bright yellow precipitate of AgI, insoluble in both dilute and concentrated NH4OH."
  },
  {
    "question": "Activity 9.5.4: Perform the organic layer displacement test for bromide and iodide using chlorine water and chloroform.",
    "answer": "Add 1 mL of chloroform (or CCl4) and a few drops of freshly prepared chlorine water to NaBr and NaI solutions, then shake vigorously. In the NaBr tube, the lower organic layer turns reddish-brown due to liberated elemental bromine (2Br- + Cl2 -> 2Cl- + Br2). In the NaI tube, the lower layer turns brilliant violet due to liberated iodine (2I- + Cl2 -> 2Cl- + I2)."
  },
  {
    "question": "Activity 9.5.5: Prepare chlorine water in the laboratory and observe its photochemical decomposition.",
    "answer": "Bubble chlorine gas through cold distilled water until a pale greenish-yellow saturated solution of chlorine water is obtained. Store one portion in darkness and place another in direct sunlight. The sunlight sample rapidly decolourizes, loses its chlorine odour, and evolves tiny gas bubbles of dioxygen: 2Cl2 + 2H2O -> 4HCl + O2^."
  },
  {
    "question": "Activity 9.6.1: Demonstrate the laboratory preparation of carbon dioxide and test with lime water.",
    "answer": "Place marble chips (CaCO3) in a Woulfe's bottle and add dilute HCl through a thistle funnel: CaCO3 + 2HCl -> CaCl2 + H2O + CO2^. Bubble the evolved gas through clear lime water; it turns milky due to insoluble CaCO3 precipitate. Continue bubbling excess CO2; the milkiness clears completely to form soluble calcium hydrogen carbonate: CaCO3 + H2O + CO2 -> Ca(HCO3)2."
  },
  {
    "question": "Activity 9.6.2: Demonstrate the non-combustibility and density of carbon dioxide using a burning candle.",
    "answer": "Pour a gas jar of carbon dioxide over a burning candle placed in an open glass beaker. The flame is extinguished instantly, demonstrating two key properties: (1) CO2 does not support combustion, and (2) CO2 is heavier than air (density 1.98 g/L vs 1.29 g/L for air) and pours like a liquid."
  },
  {
    "question": "Activity 9.6.3: Observe the electrical conductivity of graphite versus diamond or pencil lead in a simple circuit.",
    "answer": "Connect a 6V battery and an LED bulb in series with a wooden pencil sharpened at both ends so the graphite core completes the circuit. The LED illuminates brightly, proving that graphite conducts electricity along its sheets via delocalized pi electrons. In contrast, diamond or pure silica fails to light the LED."
  },
  {
    "question": "Activity 9.6.4: Demonstrate the adsorption of organic colouring matter by activated charcoal.",
    "answer": "Dissolve brown sugar or a drop of methylene blue dye in 20 mL of water in a conical flask, add a teaspoon of finely powdered activated charcoal, boil for 2 minutes, and filter through Whatman filter paper. The filtrate emerges crystal clear and colourless because the vast microporous internal surface area of activated charcoal adsorbs the large dye molecules."
  },
  {
    "question": "Activity 9.7.1: Compare the combustibility and safety handling of white phosphorus versus red phosphorus.",
    "answer": "Cut a tiny piece of white phosphorus under water and place it on a ceramic tile; it catches fire spontaneously within minutes at room temperature (ignition temp 30-35\u00b0C), burning with dense white smoke of P4O10. Place a pinch of red phosphorus on a separate tile; it does not ignite at room temperature and requires strong heating with a burner (ignition temp 260\u00b0C), demonstrating the dramatic stability difference caused by polymeric bonding."
  },
  {
    "question": "Activity 9.7.2: Observe the chemiluminescence of white phosphorus in a dark room.",
    "answer": "In a darkened fume hood, expose a freshly cut piece of white phosphorus to a gentle flow of moist air. A soft, eerie greenish-yellow glow is visible. This chemiluminescence arises from the slow gas-phase oxidation of P4 vapour forming excited HPO* and PO* radicals that emit visible light photons upon de-excitation."
  },
  {
    "question": "Activity 9.7.3: Observe the preparation of phosphine in a fume cupboard and notice the characteristic garlic odour.",
    "answer": "Heat white phosphorus with 30% NaOH in an inert atmosphere inside a fume cupboard. Phosphine gas emerges: P4 + 3NaOH + 3H2O -> 3NaH2PO2 + PH3^. The gas possesses an unmistakable, pungent rotting fish / garlic odour and forms swirling vortex rings as bubbles break the water surface."
  },
  {
    "question": "Activity 9.7.4: Test the basic nature of phosphine using hydrogen iodide.",
    "answer": "When phosphine gas is passed into concentrated hydriodic acid (HI), beautiful white sparkling crystalline needles of phosphonium iodide (PH4I) are deposited: PH3 + HI -> PH4I. This proves that phosphine acts as a weak Lewis base, accepting a proton from strong acids."
  },
  {
    "question": "Activity 9.8.1: Prepare monoclinic sulphur from rhombic sulphur and observe the transition temperature.",
    "answer": "Gently melt rhombic sulphur in a porcelain crucible until a clear pale yellow liquid forms. Allow it to cool until a solid crust forms on top. Pierce two small holes in the crust with a glass rod and rapidly pour out the remaining liquid underneath. Invert the crucible; inside is lined with long, needle-shaped, pale yellow crystals of monoclinic (beta) sulphur. Over several days at room temperature (<95.6\u00b0C), the needles become opaque and crumble back into rhombic sulphur microcrystals."
  },
  {
    "question": "Activity 9.8.2: Prepare plastic sulphur and test its elasticity and solubility in carbon disulphide.",
    "answer": "Heat yellow sulphur in a test tube until it boils (444\u00b0C) to form a dark reddish-brown viscous liquid, then pour it in a thin stream into a beaker of cold water. Remove the product; it forms an amber-brown, rubbery, elastic mass of plastic sulphur that stretches like rubber. Shake a piece with CS2; unlike rhombic sulphur, plastic sulphur does not dissolve."
  },
  {
    "question": "Activity 9.8.3: Demonstrate the intermittent operation of Kipp's apparatus during H2S generation.",
    "answer": "Charge the middle bulb with FeS lumps and the top bulb with dilute H2SO4. Open the delivery stopcock; acid enters the middle bulb, contacts FeS, and gas bubbles vigorously through the delivery tube. Close the stopcock; gas builds up in the middle chamber, depressing the acid down into the lower bulb and up into the top reservoir, halting gas generation automatically without wasting acid."
  },
  {
    "question": "Activity 9.8.4: Demonstrate the charring of sucrose by concentrated sulphuric acid (the 'black snake' experiment).",
    "answer": "Place 20 g of powdered cane sugar (sucrose) in a 100 mL glass beaker and add 15 mL of concentrated sulphuric acid, stirring briefly. Within a minute, the mixture darkens from yellow to dark brown and suddenly boils exothermically, erupting as a tall, steaming, porous black column of solid carbon foam: C12H22O11 -> 12C + 11H2O. This demonstrates the dehydration power of conc. H2SO4."
  }
];
