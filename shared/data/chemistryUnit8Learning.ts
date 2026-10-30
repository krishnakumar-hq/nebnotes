export type ChemistryUnit8Module = 'notes' | 'numericals' | 'exercises' | 'important';

export const CHEMISTRY_UNIT8_SOURCE_AUDIT = {
  source: 'Chemistry, Grade 11, Curriculum Development Centre, first edition (2024)',
  printedPages: '325–349',
  pdfPages: '74–98',
  scope: ['8.1 Physical and chemical equilibrium', '8.2 Dynamic chemical equilibrium', '8.3 Law of mass action', '8.4 Equilibrium constant and importance', '8.5 Relationship between Kp and Kc', '8.6 Le Chatelier’s principle'],
  exercise: { mcqComplete: 13, shortParents: 14, shortSubparts: 28, longParents: 8, longSubparts: 30 },
  limitations: [
    'Exercise MCQ 7 contains only the reaction context; the actual prompt is printed as MCQ 8. They are presented together as one complete question, and the remaining exercise questions are renumbered sequentially by category.',
    'The printed long-answer question 2 has a rate–time graph. The curve intersection is at about 15 minutes; after the intersection, the two rates remain equal and non-zero. The plot is schematic and the time is read from the source graph.'
  ],
} as const;

export const CHEMISTRY_UNIT8_NOTES = [
  { id: 'u8-physical-chemical', title: 'Physical and chemical equilibrium', body: String.raw`## Reversible and irreversible changes
A reversible reaction can proceed in both directions under the same conditions. The forward and reverse processes are shown with the equilibrium arrow, for example $\mathrm{H_2(g)+I_2(g)\rightleftharpoons 2HI(g)}$. An irreversible reaction proceeds effectively in one direction under the stated conditions, such as neutralisation of a strong acid and base or burning petrol. The distinction depends on conditions: a process may be reversible in a closed system even if its reverse is negligible in an open everyday setting.

## Physical equilibrium
In a physical equilibrium, the chemical identity of the substance is unchanged; only its physical state or distribution changes. Examples are ice and water at the melting point, liquid water and its vapour in a closed container, iodine(s) and iodine vapour, solid sugar and its saturated solution, and carbon dioxide gas dissolved in a sealed fizzy drink. At equilibrium, the opposing physical processes continue at equal rates.

For liquid–vapour equilibrium, molecules evaporate from the liquid and vapour molecules condense back. In a closed vessel at fixed temperature, the rates become equal. Molecules still exchange between phases, but the total amounts in each phase show no net change. The equilibrium vapour pressure is the pressure of the vapour at this state. Boiling occurs when vapour pressure reaches the external pressure.

At the melting point, $\mathrm{H_2O(s)\rightleftharpoons H_2O(l)}$: melting and freezing balance. At ordinary pressure, increasing pressure favours liquid water because liquid water occupies less volume than ice. Sublimation and deposition balance for $\mathrm{I_2(s)\rightleftharpoons I_2(g)}$. In a saturated sugar solution, dissolution and crystallisation balance. In a sealed soda, $\mathrm{CO_2(g)\rightleftharpoons CO_2(aq)}$; opening the bottle lowers the CO₂ pressure above the drink, so dissolved gas escapes and bubbles form.

**Source correction:** the textbook’s liquid–vapour paragraph calls the equilibrium “solid-liquid” in its concluding sentence. The phases and explanation in that paragraph are liquid and vapour, so the correct term is liquid–vapour equilibrium.`, diagram: 'phase-equilibria' },
  { id: 'u8-dynamic', title: 'Dynamic chemical equilibrium', body: String.raw`Consider $\mathrm{H_2(g)+I_2(g)\rightleftharpoons 2HI(g)}$. At first, reactants are abundant and the forward rate is high; as HI forms, the reverse rate rises. In a closed system at constant temperature, equilibrium is reached when $r_\mathrm{forward}=r_\mathrm{reverse}$. The reaction continues microscopically in both directions, while concentrations remain constant macroscopically. Equal rates do **not** mean equal concentrations.

Equilibrium requires a reversible system under conditions that prevent matter from escaping. A catalyst speeds both directions and helps equilibrium be reached sooner; it does not change the equilibrium composition. A concentration-versus-time curve becomes horizontal at equilibrium, while a rate-versus-time graph shows the forward and reverse rates meeting at a non-zero value.`, diagram: 'dynamic-equilibrium' },
  { id: 'u8-mass-action', title: 'Law of mass action and equilibrium expressions', body: String.raw`For an elementary reversible reaction $\mathrm{aA+bB\rightleftharpoons cC+dD}$ at a fixed temperature, the forward and reverse rates are represented as $r_f=k_f[A]^a[B]^b$ and $r_b=k_b[C]^c[D]^d$. At equilibrium, $r_f=r_b$. Rearrangement gives
$$K_c=\frac{[C]^c[D]^d}{[A]^a[B]^b}=\frac{k_f}{k_b}.$$
The bracketed quantities are equilibrium molar concentrations. In a heterogeneous equilibrium, pure solids and pure liquids are omitted because their activity is effectively constant; they are not written as concentration terms. For example, $\mathrm{CaCO_3(s)\rightleftharpoons CaO(s)+CO_2(g)}$ has $K_c=[\mathrm{CO_2}]$ and $K_p=P_{\mathrm{CO_2}}$.

For gases, partial pressures give $K_p=\frac{P_C^cP_D^d}{P_A^aP_B^b}$. The powers come from balanced stoichiometric coefficients. The equilibrium expression is written for the reaction as balanced; reversing the reaction takes the reciprocal of its equilibrium constant.`, diagram: 'mass-action' },
  { id: 'u8-constant', title: 'Equilibrium constant: meaning and importance', body: String.raw`At a fixed temperature, an equilibrium constant is a quantitative measure of the equilibrium composition for a specified balanced reaction. A large $K$ means product terms dominate the equilibrium ratio; a small $K$ means reactants dominate. It does not tell how quickly equilibrium is reached: reaction rates require kinetic information.

For a given reaction, $K$ changes when temperature changes. It is not changed by starting concentrations or by adding a catalyst; those can change the path or time to equilibrium, not the equilibrium constant at fixed temperature. For the reverse reaction, $K_\mathrm{reverse}=1/K_\mathrm{forward}$. If the equation is multiplied by $n$, the new equilibrium constant is $K^n$.

The textbook incorrectly describes a larger equilibrium constant as indicating a faster reaction. That is a kinetic statement and is not supported by $K$ alone. Here, “extent” refers to product-favoured versus reactant-favoured equilibrium composition.`, diagram: 'equilibrium-constant' },
  { id: 'u8-kp-kc', title: 'Relationship between Kp and Kc', body: String.raw`For an ideal gas, $P_i=[i]RT$. Substitute this into the partial-pressure expression for $\mathrm{aA(g)+bB(g)\rightleftharpoons cC(g)+dD(g)}$:
$$K_p=K_c(RT)^{(c+d)-(a+b)}=K_c(RT)^{\Delta n_g}.$$
Here $\Delta n_g$ is the sum of gaseous product coefficients minus gaseous reactant coefficients. Ignore pure solids and liquids when counting gas moles. Use absolute temperature in kelvin and a value of $R$ consistent with the pressure and concentration units. If $\Delta n_g=0$, then $K_p=K_c$ under the concentration/pressure conventions used in the school derivation. If it is positive, the factor is $(RT)^{\Delta n_g}$; if negative, it is an inverse power. The thermodynamic equilibrium constant is dimensionless; school-level dimensional units sometimes arise from concentration-based conventions.`, diagram: 'kp-kc' },
  { id: 'u8-le-chatelier', title: 'Le Chatelier’s principle', body: String.raw`When an equilibrium system is disturbed by changing concentration, temperature or pressure, its composition shifts in the direction that reduces the disturbance. The system then establishes a new equilibrium. A catalyst changes neither the position nor the value of $K$; it only changes the rates of both directions.

**Concentration:** adding a reactant or removing a product favours the forward direction; adding product or removing reactant favours the reverse direction. A change in concentration does not change $K$ at constant temperature.

**Temperature:** treat heat as a product for an exothermic forward reaction and as a reactant for an endothermic forward reaction. Heating favours the endothermic direction; cooling favours the exothermic direction. Temperature changes $K$.

**Pressure and volume:** for gas equilibria, increasing pressure by decreasing volume favours the side with fewer moles of gas; lowering pressure favours the side with more gas moles. If the gaseous mole totals are equal, there is no shift from this pressure change. Adding an inert gas at constant volume does not change the reacting gases’ partial pressures, so there is no shift.

For Haber synthesis, $\mathrm{N_2+3H_2\rightleftharpoons2NH_3+heat}$, high pressure and lower temperature favour ammonia (industrial operation balances yield, rate and safety). For endothermic $\mathrm{N_2+O_2+heat\rightleftharpoons2NO}$, higher temperature favours NO and pressure has no ideal-gas shift because $\Delta n_g=0$. A source exercise writes $\mathrm{SO_2+O_2\rightleftharpoons2SO_3}$; its balanced equation is $\mathrm{2SO_2+O_2\rightleftharpoons2SO_3}$.`, diagram: 'le-chatelier' },
] as const;

export const CHEMISTRY_UNIT8_WORKED = [
 {title:'Constructing equilibrium expressions when gaseous coefficients are equal',question:'For N₂(g) + O₂(g) ⇌ 2NO(g), write Kc and Kp, calculate Δng and derive their relationship.',answer:String.raw`**Complete Question** For $\mathrm{N_2(g)+O_2(g)\rightleftharpoons2NO(g)}$, construct both equilibrium expressions and relate the constants.

**Given** The balanced reaction contains only gases and is at equilibrium at a fixed temperature.

**Required** Find Kc, Kp, the product and reactant gaseous coefficient totals, Δng, and the relation between the constants.

**Scientific Principle** Each species term is raised to its balanced coefficient. For ideal gases, $P_i=[i]RT$.

**Relevant Formula or Expression**
$$K_c=\frac{[NO]^2}{[N_2][O_2]},\quad K_p=\frac{P_{NO}^2}{P_{N_2}P_{O_2}},\quad K_p=K_c(RT)^{\Delta n_g}.$$

**Step-by-step Derivation**
1. Product gas total = 2.
2. Reactant gas total = 1+1 = 2.
3. $\Delta n_g=2-2=0$.
4. $K_p=K_c(RT)^0=K_c\times1$.

**Final Answer**
$$K_c=\frac{[NO]^2}{[N_2][O_2]},\quad K_p=\frac{P_{NO}^2}{P_{N_2}P_{O_2}},\quad \boxed{K_p=K_c}.$$

**Chemical Explanation and Interpretation** The equality follows from equal gaseous coefficient totals, not equal concentrations; equilibrium concentrations may differ.$`},
 {title:'Finding the Kp–Kc relationship for ammonia synthesis',question:'For N₂(g) + 3H₂(g) ⇌ 2NH₃(g), determine Δng and express Kp in terms of Kc.',answer:String.raw`**Complete Question** For $\mathrm{N_2(g)+3H_2(g)\rightleftharpoons2NH_3(g)}$, determine Δng and derive the Kp–Kc relationship.

**Given** Reactant gaseous coefficients are 1 and 3; the product coefficient is 2.

**Required** Determine Δng and express Kp in terms of Kc.

**Scientific Principle** For ideal gases, $K_p=K_c(RT)^{\Delta n_g}$.

**Relevant Formula or Expression**
$$\Delta n_g=\sum\nu_{g,products}-\sum\nu_{g,reactants},\quad K_p=K_c(RT)^{\Delta n_g}.$$

**Step-by-step Derivation**
1. Product gas total = 2.
2. Reactant gas total = 1+3 = 4.
3. $\Delta n_g=2-4=-2$.
4. $K_p=K_c(RT)^{-2}=\frac{K_c}{(RT)^2}$.

**Final Answer**
$$\boxed{\Delta n_g=-2,\quad K_p=\frac{K_c}{(RT)^2}}.$$

**Chemical Explanation and Interpretation** Two fewer gaseous stoichiometric moles on the product side give the negative exponent. Use kelvin and an R consistent with the selected units.$`},
 {title:'Writing equilibrium constants for a heterogeneous reaction',question:'For FeO(s) + CO(g) ⇌ Fe(s) + CO₂(g), write Kc and Kp and relate them.',answer:String.raw`**Complete Question** For $\mathrm{FeO(s)+CO(g)\rightleftharpoons Fe(s)+CO_2(g)}$, write the equilibrium expressions and relate them.

**Given** FeO and Fe are pure solids; CO and CO₂ are gases.

**Required** Find Kc, Kp, and Δng.

**Scientific Principle** Pure-solid activities are constant and omitted; only gaseous species count in Δng.

**Relevant Formula or Expression**
$$K_c=\frac{[CO_2]}{[CO]},\quad K_p=\frac{P_{CO_2}}{P_{CO}},\quad K_p=K_c(RT)^{\Delta n_g}.$$

**Step-by-step Derivation**
1. Omit FeO(s) and Fe(s) from both quotients.
2. Product gas total = 1; reactant gas total = 1.
3. $\Delta n_g=1-1=0$.
4. $K_p=K_c(RT)^0=K_c$.

**Final Answer**
$$\boxed{K_c=\frac{[CO_2]}{[CO]},\quad K_p=\frac{P_{CO_2}}{P_{CO}},\quad \Delta n_g=0,\quad K_p=K_c}.$$

**Chemical Explanation and Interpretation** Constant solid activities are absorbed into K. The equal gas totals make the RT factor one; the gas concentrations need not be equal.$`},
 {title:'Relating forward and reverse equilibrium constants',question:'For N₂(g) + O₂(g) ⇌ 2NO(g), write forward and reverse Kc and Kp and compare the constants.',answer:String.raw`**Complete Question** Write the concentration and partial-pressure expressions for $\mathrm{N_2(g)+O_2(g)\rightleftharpoons2NO(g)}$ and its reverse.

**Given** The reverse equation is $\mathrm{2NO(g)\rightleftharpoons N_2(g)+O_2(g)}$.

**Required** Construct each quotient and relate the constants.

**Scientific Principle** Reversing a reaction swaps the numerator and denominator of its equilibrium quotient.

**Relevant Formula or Expression**
$$K_c=\frac{[products]^\nu}{[reactants]^\nu},\quad K_p=\frac{(P_{products})^\nu}{(P_{reactants})^\nu}.$$

**Step-by-step Derivation**
1. Forward: $K_{c,f}=\frac{[NO]^2}{[N_2][O_2]}$ and $K_{p,f}=\frac{P_{NO}^2}{P_{N_2}P_{O_2}}$.
2. Reverse: $K_{c,r}=\frac{[N_2][O_2]}{[NO]^2}$ and $K_{p,r}=\frac{P_{N_2}P_{O_2}}{P_{NO}^2}$.
3. Each reverse expression is the reciprocal of its forward counterpart.

**Final Answer**
$$\boxed{K_{c,r}=\frac{1}{K_{c,f}},\quad K_{p,r}=\frac{1}{K_{p,f}}}.$$

**Chemical Explanation and Interpretation** The constant belongs to a stated reaction direction. Reversal changes the constant to its reciprocal without changing the equilibrium state.$`},
] as const;

export interface ChemistryUnit8Mcq { question: string; choices: string[]; correct: number; explanation: string; sourceItem: string }
export const CHEMISTRY_UNIT8_MCQS: ChemistryUnit8Mcq[] = [
  { sourceItem:'A1', question:'To which of the following systems is the law of mass action applicable?', choices:['Irreversible reaction','Homogeneous reaction','Homogeneous reversible reaction','Open system'], correct:2, explanation:'The equilibrium rate treatment requires a reversible system; among these options, a homogeneous reversible reaction is the intended choice.' },
  { sourceItem:'A2', question:'Which statement about an equilibrium constant is false?', choices:['At a fixed temperature it is characteristic of the reaction as written.','It depends on temperature.','Changing reactant concentration changes the value of K at the same temperature.','A catalyst does not change K.'], correct:2, explanation:'Changing concentration may shift the equilibrium composition, but K remains fixed at the same temperature.' },
  { sourceItem:'A3', question:'Which of the following reactions proceeds only in the forward direction?', choices:['Reversible reaction','Rearrangement reaction','Irreversible reaction','Exothermic reaction'], correct:2, explanation:'An irreversible reaction proceeds effectively in one direction under the stated conditions.' },
  { sourceItem:'A4', question:'What happens when a system attains equilibrium?', choices:['The forward rate is faster than the backward rate.','The backward rate is faster than the forward rate.','The concentrations of reactants and products continue to change.','There is no net change in the concentrations of reactants and products.'], correct:3, explanation:'At equilibrium the forward and reverse rates are equal, so reactant and product concentrations remain constant macroscopically.' },
  { sourceItem:'A5', question:'For N₂(g) + 3H₂(g) ⇌ 2NH₃(g) + heat, which conditions yield maximum ammonia?', choices:['Low pressure and high temperature','High pressure and low temperature','Low concentrations of N₂ and H₂','High pressure and high temperature'], correct:1, explanation:'The forward reaction is exothermic and reduces gaseous moles from four to two, so lower temperature and higher pressure favour products.' },
  { sourceItem:'A6', question:'Which expression is correct for the equilibrium CaCO₃(s) ⇌ CaO(s) + CO₂(g)?', choices:['Kc = [CO₂]','Kp = [CO₂]²','Kc = [CaCO₃]/([CaO][CO₂])','Kc = [CaO]/[CaCO₃]'], correct:0, explanation:'Pure solids are omitted. Only gaseous CO₂ appears in Kc. The source’s squared Kp option is not correct for this reaction.' },
  { sourceItem:'A7–A8', question:'For X₂(g) + 4Y₂(g) ⇌ 2XY₄(g), ΔH < 0, which condition favours product formation?', choices:['Low temperature and low pressure','High temperature and high pressure','Add more XY₄','Low temperature and high pressure'], correct:3, explanation:'Cooling favours the exothermic forward direction. High pressure favours the side with two gas moles rather than five.' },
  { sourceItem:'A9', question:'When pressure is applied to the equilibrium ice ⇌ water, which direction is favoured near the melting point?', choices:['More water forms.','More ice forms.','There is no effect.','Water evaporates.'], correct:0, explanation:'Liquid water is denser and occupies less volume than ice, so pressure favours the liquid phase.' },
  { sourceItem:'A10', question:'What is the state called when forward and reverse reaction rates are equal?', choices:['Chemical reaction','Physical process','Chemical constant','Chemical equilibrium'], correct:3, explanation:'Equal opposing rates define dynamic chemical equilibrium.' },
  { sourceItem:'A11', question:'Choose the correct relation between Kp and Kc.', choices:['KpKc = (RT)^Δng','Kp = (KcRT)^Δng','Kp = Kc(RT)^−Δng','Kp = Kc(RT)^Δng'], correct:3, explanation:'Substituting Pi = [i]RT into the partial-pressure expression gives Kp = Kc(RT)^Δng.' },
  { sourceItem:'A12', question:'Which value indicates an equilibrium that strongly favours products?', choices:['K ≪ 1','K ≫ 1','K = 1','K = 0'], correct:1, explanation:'A large K means the product-to-reactant equilibrium ratio is large for the reaction as written.' },
  { sourceItem:'A13', question:'The source prints N₂(g) + H₂(g) ⇌ 2NH₃(g) and asks for the unit of Kc. Correct the missing coefficient before answering.', choices:['atm⁻²','L mol⁻¹','L² mol⁻²','L atm mol⁻¹'], correct:2, explanation:'Balance the source equation as N₂ + 3H₂ ⇌ 2NH₃. Then concentration powers give (mol L⁻¹)²/(mol L⁻¹)⁴ = (mol L⁻¹)⁻² = L² mol⁻².' },
  { sourceItem:'A14', question:'For 2SO₂(g) + O₂(g) ⇌ 2SO₃(g), what follows when pressure is decreased at constant temperature?', choices:['Shift right and Kc increases','Shift left and Kc decreases','No shift and Kc is unchanged','Shift left and Kc is unchanged'], correct:3, explanation:'Lower pressure favours the side with more gas moles (three on the left). Kc does not change because temperature is unchanged.' },
];

export interface ChemistryUnit8Subpart { prompt: string; answer: string }
export interface ChemistryUnit8Question { sourceId: string; question: string; subparts: ChemistryUnit8Subpart[] }
const sp = (prompt: string, answer: string): ChemistryUnit8Subpart => ({prompt,answer});
export const CHEMISTRY_UNIT8_SHORT: ChemistryUnit8Question[] = [
 {sourceId:'B1',question:'Define each term and give a suitable example.',subparts:[sp('Reversible reaction','A reaction that can proceed in both forward and reverse directions under the same conditions; e.g. H₂(g) + I₂(g) ⇌ 2HI(g).'),sp('Irreversible reaction','A reaction that proceeds effectively in one direction under the stated conditions; e.g. HCl(aq) + NaOH(aq) → NaCl(aq) + H₂O(l).'),sp('Liquid–vapour equilibrium','A dynamic balance between evaporation and condensation in a closed vessel at fixed temperature; e.g. liquid water ⇌ water vapour.'),sp('Solid–liquid equilibrium and gas–solution equilibrium','Solid–liquid: melting balances freezing, e.g. ice ⇌ water at the melting point. Gas–solution: dissolution balances escape, e.g. CO₂(g) ⇌ CO₂(aq) in a sealed drink.') ]},
 {sourceId:'B2',question:'Give a reason for each statement.',subparts:[sp('Soda water fizzes when the bottle is opened.','Opening lowers the CO₂ pressure above the liquid. The equilibrium shifts toward gaseous CO₂, which leaves solution as bubbles.'),sp('The active mass of a pure solid is taken as unity.','A pure solid’s density and composition are constant; its activity is effectively constant and is absorbed into K. Therefore it is omitted from the equilibrium expression.'),sp('Chemical equilibrium is dynamic.','Forward and reverse reactions continue at equal, non-zero rates even though macroscopic concentrations are constant.'),sp('Increasing temperature shifts an exothermic forward reaction backward.','Heat is a product of the exothermic forward direction. Adding heat favours the reverse, heat-consuming direction.'),sp('Increasing temperature shifts an endothermic forward reaction forward.','Heat is a reactant for the endothermic forward direction. Adding heat favours that direction.') ]},
 {sourceId:'B3',question:'The source gives the equilibrium-constant expression $K_p=\\frac{P_{CO}^2P_{O_2}}{P_{CO_2}^2}$ for a gaseous reaction.',subparts:[sp('Define equilibrium constant and state three characteristics.','For a specified balanced reaction at equilibrium, K is the ratio of product activities to reactant activities, each raised to its stoichiometric coefficient. At fixed temperature it is independent of initial concentrations, is unchanged by a catalyst, and the reverse-reaction value is its reciprocal. K describes equilibrium composition, not reaction speed.'),sp('Write the related equation and find the relationship between Kp and Kc.',String.raw`The pressure expression identifies $\mathrm{2CO_2(g)\rightleftharpoons2CO(g)+O_2(g)}$. For this reaction, $$K_c=\frac{[CO]^2[O_2]}{[CO_2]^2},\quad K_p=\frac{P_{CO}^2P_{O_2}}{P_{CO_2}^2}.$$ Product gas total = $2+1=3$; reactant gas total = $2$, so $\Delta n_g=+1$. Thus $K_p=K_c(RT)^{+1}=K_cRT$.`) ]},
 {sourceId:'B4',question:'Distinguish between each pair.',subparts:[sp('Reversible and irreversible reaction','A reversible reaction proceeds both ways under the stated conditions and can establish equilibrium in a closed system. An irreversible reaction proceeds effectively one way under those conditions; an equilibrium composition is not established.'),sp('Static and dynamic equilibrium','Static equilibrium has no ongoing opposing change. Dynamic equilibrium has continuous forward and reverse processes at equal rates and no net macroscopic change.'),sp('Physical and chemical equilibrium','Physical equilibrium changes state or distribution without changing chemical identity (ice ⇌ water). Chemical equilibrium involves interconversion of chemical species (H₂ + I₂ ⇌ 2HI).'),sp('Solid–vapour and liquid–vapour equilibrium','Solid–vapour equilibrium balances sublimation and deposition (I₂(s) ⇌ I₂(g)); liquid–vapour equilibrium balances evaporation and condensation (H₂O(l) ⇌ H₂O(g)).') ]},
 {sourceId:'B5',question:'What is a reversible reaction? Give an example of a gaseous equilibrium for which Kp > Kc and another for which Kp = Kc.',subparts:[sp('Definition and examples',[
'**Reversible reaction:** a reaction that can proceed in both directions under the same conditions; for example, $\\mathrm{PCl_5(g)\\rightleftharpoons PCl_3(g)+Cl_2(g)}$.',
'',
'Product gas total = 1+1 = 2; reactant gas total = 1. Therefore $\\Delta n_g=+1$ and $K_p=K_c(RT)^{\\Delta n_g}=K_cRT$.',
'',
'For $\\mathrm{N_2(g)+O_2(g)\\rightleftharpoons2NO(g)}$, product gas total = 2; reactant gas total = 1+1 = 2. Thus $\\Delta n_g=0$ and $K_p=K_c$.',
'',
'**Convention note:** the general relation is $K_p=K_c(RT)^{\\Delta n_g}$ with consistent standard-state and unit conventions. A bare numerical comparison between pressure-based and concentration-based constants is convention-dependent; the positive-Δng reaction is the intended school example when the selected convention makes RT greater than one.'
].join('\\n'))]},

 {sourceId:'B6',question:'Derive the relation between Kp and Kc for a gaseous equilibrium.',subparts:[sp('Derivation',String.raw`For $\mathrm{aA(g)+bB(g)\rightleftharpoons cC(g)+dD(g)}$, $$K_p=\frac{P_C^cP_D^d}{P_A^aP_B^b}.$$ For an ideal gas, $P_i=[i]RT$. Substitution gives $$K_p=\frac{([C]RT)^c([D]RT)^d}{([A]RT)^a([B]RT)^b}=K_c(RT)^{(c+d)-(a+b)}=K_c(RT)^{\Delta n_g},$$ where $\Delta n_g$ is the sum of gaseous product coefficients minus gaseous reactant coefficients.`) ]},
 {sourceId:'B7',question:'Give one example of each type of physical equilibrium.',subparts:[sp('Liquid–vapour; solid–solution; gas–solution; solid–liquid; solid–vapour','Examples respectively: water(l) ⇌ water(g) in a closed vessel; sugar(s) ⇌ dissolved sugar in a saturated solution; CO₂(g) ⇌ CO₂(aq) in a sealed drink; ice(s) ⇌ water(l) at the melting point; iodine(s) ⇌ iodine vapour in a closed jar.') ]},
 {sourceId:'B8',question:'What is an equilibrium state? Justify the statement that equilibrium is dynamic rather than static.',subparts:[sp('Equilibrium state','It is the state of a reversible system in which opposing processes have equal rates, so measurable macroscopic properties remain constant.'),sp('Why it is dynamic','At the molecular level, reactants continue forming products while products reform reactants. The two rates are equal, not zero. A tracer molecule could still change sides; the balanced exchange keeps bulk composition steady.') ]},
 {sourceId:'B9',question:'State the law of mass action and derive the equilibrium-constant expression in terms of molar concentration.',subparts:[sp('Statement and derivation',String.raw`For the school-level rate model of $\mathrm{aA+bB\rightleftharpoons cC+dD}$, $r_f=k_f[A]^a[B]^b$ and $r_b=k_b[C]^c[D]^d$. At equilibrium, $r_f=r_b$, so $$k_f[A]^a[B]^b=k_b[C]^c[D]^d.$$ Rearranging, $$K_c=\frac{k_f}{k_b}=\frac{[C]^c[D]^d}{[A]^a[B]^b}.$$ Pure solid and liquid terms are omitted. This rate-law derivation is exact for elementary steps; for an overall reaction the equilibrium expression follows from stoichiometry, while the kinetic rate law must be determined experimentally.`) ]},
 {sourceId:'B10',question:'State the law of mass action and derive an expression for an equilibrium constant in terms of partial pressures.',subparts:[sp('Derivation',String.raw`For $\mathrm{aA(g)+bB(g)\rightleftharpoons cC(g)+dD(g)}$, $$K_p=\frac{P_C^cP_D^d}{P_A^aP_B^b}.$$ For an ideal-gas mixture, $P_i=n_iRT/V=[i]RT$. Substitution gives $K_p=K_c(RT)^{\Delta n_g}$. The expression uses equilibrium partial pressures, not total pressure, and all gases must be included with their balanced coefficients.`) ]},
 {sourceId:'B11',question:'State and explain Le Chatelier’s principle, giving one example.',subparts:[sp('Principle and example','If a system at equilibrium is disturbed by a change in concentration, temperature or pressure, it shifts in the direction that reduces that disturbance. For N₂+3H₂⇌2NH₃+heat, increasing pressure favours the side with fewer gas moles, so the equilibrium shifts toward NH₃. The new state still has equal forward and reverse rates.') ]},
 {sourceId:'B12',question:'What is the effect of pressure on melting ice? Justify using Le Chatelier’s principle.',subparts:[sp('Effect and justification','Increasing pressure favours liquid water because liquid water has smaller volume (higher density) than ice near the melting point. Thus the melting equilibrium shifts toward water and the melting point decreases slightly as pressure rises. The effect is explained by the phase-volume difference, not by gas-mole counting.') ]},
 {sourceId:'B13',question:'Define the equilibrium constant. What does Kc ≫ 1 and Kc ≪ 1 indicate?',subparts:[sp('Meaning of Kc','Kc is the equilibrium concentration ratio for a specified balanced reaction, with each species concentration raised to its stoichiometric coefficient and pure solids/liquids omitted.'),sp('Kc ≫ 1','Products are strongly favoured at equilibrium for the reaction as written.'),sp('Kc ≪ 1','Reactants are strongly favoured at equilibrium. Neither conclusion describes reaction speed.') ]},
 {sourceId:'B14',question:'State Le Chatelier’s principle and predict conditions favouring the forward reaction. The source prints 4NH₃(g) + 5O₂(g) ⇌ 4NO₂(g) + 6H₂O(g) + heat.',subparts:[sp('Principle and prediction','A system shifts to oppose an imposed change. The printed equation is not atom-balanced (10 O atoms on the left, 14 on the right), so its gas-mole comparison is invalid as written. If the intended product is NO₂ and water vapour, balance it as 4NH₃(g)+7O₂(g)⇌4NO₂(g)+6H₂O(g)+heat. Under that explicit correction, the forward reaction is exothermic and has 11 gas moles on the left versus 10 on the right: lower temperature and higher pressure favour forward reaction. Increasing NH₃/O₂ or removing products also favours forward reaction. A catalyst changes rates, not equilibrium position.') ]},
];

export const CHEMISTRY_UNIT8_LONG: ChemistryUnit8Question[] = [
 {sourceId:'C1',question:'A solid–liquid equilibrium between ice and water is shown: H₂O(s) ⇌ H₂O(l).',subparts:[sp('Why is this called physical equilibrium?','Both phases are the same chemical substance, H₂O; only the physical state changes.'),sp('Write the equilibrium-constant expression.','For pure phases use activities: K = a(H₂O,l)/a(H₂O,s) = 1/1 = 1 under the pure-phase standard-state convention. A concentration quotient is not appropriate because pure solid and liquid activities are constant.'),sp('Name the forward and reverse processes.','Forward, as written: melting (fusion), ice → water. Reverse: freezing, water → ice.'),sp('What happens to the forward process when temperature is decreased? Why?','Lower temperature favours the exothermic direction, freezing, so the forward melting direction is disfavoured and the reverse rate/direction is favoured. At equilibrium the rates re-equalise.'),sp('Give an application of this process.','Latent heat of fusion helps stabilize temperature: melting ice absorbs heat while freezing water releases it. The equilibrium also underlies the use of ice–water mixtures as a fixed-temperature reference near 273.15 K at standard pressure.') ]},
 {sourceId:'C2',question:'A source graph plots forward and backward reaction rates against time for a hypothetical reversible reaction.',subparts:[sp('At time zero, compare the rates and explain.','Initially the forward rate is greater than the backward rate (which is zero or negligible if no product is initially present), because reactants are present while little product is available for the reverse reaction.'),sp('At about what time do the rates become equal?','The two curves meet at about 15 minutes on the printed graph. This is an approximate value read from a schematic plot, not a stated measured constant.'),sp('What happens to the rates at 25 minutes, and why?','They remain equal and non-zero after equilibrium is reached. The reaction is dynamic: both directions continue at matching rates, so concentrations stay steady.') ]},
 {sourceId:'C3',question:'For N₂(g) + O₂(g) ⇌ 2NO(g) − heat, answer the following.',subparts:[sp('Is the forward reaction exothermic or endothermic? Explain.','It is endothermic in the forward direction because heat is written on the reactant side (the “− heat” notation in the printed equation has that meaning).'),sp('Write Kc, Kp and their relationship.',String.raw`$$K_c=\frac{[NO]^2}{[N_2][O_2]},\quad K_p=\frac{P_{NO}^2}{P_{N_2}P_{O_2}}.$$ $\Delta n_g=2-(1+1)=0$, so $K_p=K_c(RT)^0=K_c$.`),sp('What is the effect of increasing temperature?','Heating adds energy and favours the endothermic forward direction, increasing the equilibrium amount of NO.'),sp('How can pressure be changed to increase NO? Explain.','Changing pressure alone has no ideal-gas equilibrium shift because there are two gaseous moles on each side (Δng=0). To increase NO by pressure, there is no favourable pressure change; increasing a reactant concentration or temperature is appropriate.') ]},
 {sourceId:'C4',question:'For 2SO₂(g) + O₂(g) ⇌ 2SO₃(g) + heat, explain the following changes and write forward and reverse Kc expressions.',subparts:[sp('Add an inert gas at constant volume.','No equilibrium shift: the reacting gases’ amounts, volume and temperature are unchanged, so their partial pressures and concentrations remain the same.'),sp('Add a catalyst.','No equilibrium shift and no change in Kc. Both forward and reverse rates increase; equilibrium is reached sooner.'),sp('Increase pressure by reducing volume.','The equilibrium shifts right toward SO₃ because the product side has two gas moles versus three on the reactant side.'),sp('Write Kc for forward and reverse and relate them.',String.raw`Forward: $K_{c,f}=\frac{[SO_3]^2}{[SO_2]^2[O_2]}$. Reverse: $K_{c,r}=\frac{[SO_2]^2[O_2]}{[SO_3]^2}$. Therefore $K_{c,r}=\frac{1}{K_{c,f}}$.`) ]},
 {sourceId:'C5',question:'a. Express the equilibrium constant for each following reversible reaction both in terms of concentration and in terms of partial pressure. Write their relationship. b. Which of the given reactions produces more product at high pressure? Why?',subparts:[sp('a. For each of the three reactions, write Kc and Kp, determine Δng and relate the constants.',String.raw`#### (i) $\mathrm{PCl_5(g)\rightleftharpoons PCl_3(g)+Cl_2(g)}$
All species are gases. $K_c=\frac{[PCl_3][Cl_2]}{[PCl_5]}$ and $K_p=\frac{P_{PCl_3}P_{Cl_2}}{P_{PCl_5}}$. Product gas total = 2; reactant total = 1; $\Delta n_g=+1$ and $K_p=K_cRT$.

#### (ii) $\mathrm{CaCO_3(s)\rightleftharpoons CaO(s)+CO_2(g)}$
CaCO₃ and CaO are pure solids; CO₂ is a gas. Omit the constant solid activities: $K_c=[CO_2]$ and $K_p=P_{CO_2}$. Product gas total = 1; reactant total = 0; $\Delta n_g=+1$ and $K_p=K_cRT$ under the school convention.

#### (iii) $\mathrm{4NO(g)+6H_2O(g)\rightleftharpoons4NH_3(g)+5O_2(g)}$
All species are gases. $K_c=\frac{[NH_3]^4[O_2]^5}{[NO]^4[H_2O]^6}$ and $K_p=\frac{P_{NH_3}^4P_{O_2}^5}{P_{NO}^4P_{H_2O}^6}$. Product gas total = 9; reactant total = 10; $\Delta n_g=-1$ and $K_p=\frac{K_c}{RT}.$`),sp('b. Which reaction produces more product at high pressure? Explain using gaseous mole totals.',String.raw`Increasing pressure by reducing volume favours the side with fewer gaseous stoichiometric moles. In (i) and (ii), fewer gas moles are on the reactant side, so high pressure favours reactants. In (iii), there are 10 gaseous moles on the left and 9 on the right, so high pressure favours products. **Reaction (iii)** produces more product at high pressure.$`)]},
 {sourceId:'C6',question:'For the source’s combustion equation C₃H₈(g) + 5O₂(g) ⇌ 3CO₂(g) + 4H₂O(g), answer the following as a formal equilibrium exercise.',subparts:[sp('Write Kp, Kc and their relation.',String.raw`$$K_c=\frac{[CO_2]^3[H_2O]^4}{[C_3H_8][O_2]^5},\quad K_p=\frac{P_{CO_2}^3P_{H_2O}^4}{P_{C_3H_8}P_{O_2}^5}.$$ $\Delta n_g=(3+4)-(1+5)=+1$, so $K_p=K_cRT$. The printed equation is balanced as written.`),sp('Explain increased reactant concentration and increased pressure.','Adding C₃H₈ or O₂ shifts the formal equilibrium toward products as reactant is consumed. Increasing pressure by decreasing volume favours the side with fewer gas moles; here reactants have six and products seven, so it shifts left. This is an idealised equilibrium treatment of a combustion equation.'),sp('Give an application.','Propane combustion releases heat and is used as a fuel for cooking and heating.'),sp('What happens to Kc when pressure is decreased at constant temperature?','Kc does not change: only temperature changes the equilibrium constant. Lower pressure shifts the composition toward the side with more gas moles, but Kc remains the same.') ]},
 {sourceId:'C7',question:'Nitrogen dioxide establishes a gaseous equilibrium with dinitrogen tetroxide.',subparts:[sp('Write the balanced equation.','2NO₂(g) ⇌ N₂O₄(g).'),sp('Write Kc and Kp.',String.raw`$$K_c=\frac{[N_2O_4]}{[NO_2]^2},\quad K_p=\frac{P_{N_2O_4}}{P_{NO_2}^2}.$$`),sp('Relate Kp and Kc.',String.raw`$\Delta n_g=1-2=-1$, hence $$K_p=K_c(RT)^{-1}=\frac{K_c}{RT}.$$`),sp('What does increasing pressure do to the equilibrium concentration of NO₂?','Increasing pressure by decreasing volume favours the side with fewer gas moles, N₂O₄. The equilibrium shifts right and the product-favoured amount/fraction of NO₂ falls. Compression itself can raise all concentrations; the absolute new [NO₂] cannot be determined without the volume change and equilibrium data. The robust conclusion is that conversion toward N₂O₄ is favoured.') ]},
 {sourceId:'C8',question:'At high temperature, N₂(g) + 2H₂O(g) + heat ⇌ 2NO(g) + 2H₂(g). How does the equilibrium concentration of NO respond to each change?',subparts:[sp('Increase [N₂].','Adding a reactant shifts the system right, consuming some added N₂ and forming more NO.'),sp('Decrease [H₂].','Removing a product shifts equilibrium right to replace some H₂; more NO is formed.'),sp('Compress the reaction mixture.','The left side has 3 gaseous moles; the right side has 4. Compression favours the left, so formation of NO is disfavoured. Compression also raises concentrations directly; without the size of compression and a new equilibrium calculation, absolute [NO] is not known.'),sp('Decrease the container volume.','At fixed temperature and amount, reducing volume increases pressure. As above, the equilibrium shifts left toward three gas moles, so the relative product-favoured amount of NO falls, although the absolute concentration change requires quantitative data.') ]},
];

export const CHEMISTRY_UNIT8_REVIEW = [
 { question:'Why can equilibrium concentrations be unequal even though forward and reverse reaction rates are equal?', answer:'Rates describe change per unit time; concentrations describe amounts. At equilibrium, opposing changes cancel. The equilibrium ratio depends on K and the reaction stoichiometry, not on the condition that concentrations match.' },
 { question:'What three changes can alter equilibrium composition, and which one changes K?', answer:'Concentration, temperature and pressure/volume can shift a gaseous equilibrium. Only a temperature change changes K for a specified reaction.' },
 { question:'Why is a catalyst useful if it does not change the equilibrium position?', answer:'It lowers the activation barrier for both directions and lets the system reach the same equilibrium state more quickly.' },
] as const;

export const CHEMISTRY_UNIT8_ACTIVITY_ANSWERS = [
 {question:'In the two-tap water model, what happens to the water amount if both taps are opened?',answer:'If equal amounts flow in and out per unit time, the water level remains steady although water continues moving. This models dynamic equilibrium.'},
 {question:'Classify evaporation of water, ammonia formation, salt dissolution and petrol burning as reversible or effectively irreversible in the textbook context.',answer:'Evaporation can be reversed by condensation in a closed vessel; ammonia formation is reversible; salt dissolving is reversible in a saturated solution where crystallisation occurs; petrol burning is effectively irreversible under ordinary conditions.'},
 {question:'In the physical-equilibrium figure, name processes A, B, C and D, and identify the opposing processes that have equal rates at equilibrium.',answer:'A is melting (ice to liquid water); B is evaporation (liquid water to vapour); C is freezing (water to ice); D is condensation (vapour to liquid water). At equilibrium the rates of melting and freezing are equal, and the rates of evaporation and condensation are equal.'},
 {question:'In the source’s reaction-progress illustration, why does ammonia concentration begin at zero?',answer:'The diagram assumes the reaction begins with no ammonia product present; ammonia concentration then rises as it forms.'},
 {question:'Which two species have equal concentrations at a point in the source concentration–time graph?',answer:'The NH₃ and N₂ curves cross during the reaction, so those two have equal concentrations at that instant. This crossing is not the criterion for equilibrium; equilibrium is shown later when all plotted concentrations become constant.'},
 {question:'Write the equilibrium reaction represented in the source concentration–time graph.',answer:'The plotted species are N₂, H₂ and NH₃, which represent the Haber equilibrium: N₂(g)+3H₂(g)⇌2NH₃(g). A separate nearby rate diagram illustrates H₂+I₂⇌2HI; the two textbook figures show different reactions.'},
 {question:'For the Le Chatelier see-saw analogy, what happens when one side is pressed and how can the original position be restored?',answer:'Pressing one side unbalances the see-saw and tips it. Releasing the added force and restoring the original balance point restores the initial position. This is an analogy for a shift opposing a disturbance, not a quantitative chemical model.'},
 {question:'When a fan blows over a liquid, which process increases to counter evaporation?',answer:'Evaporation increases as moving air removes vapour near the surface. In an open setup the liquid–vapour equilibrium is disrupted; condensation does not automatically speed enough to restore the same state.'},
 {question:'Why does a leaking boat have water removed, as in the concentration-change analogy?',answer:'Removing incoming water counters the disturbance that would otherwise increase water inside. In the chemical analogy, removing an added species can reduce its concentration and shift equilibrium accordingly.'},
 {question:'For the mass-action activity, how does raising hydrogen and sulphur concentrations affect forward reaction rate in the stated rate model?',answer:'For the indicated elementary model, higher reactant concentrations increase collision frequency and the forward rate. The exact rate-law powers for an overall reaction are not inferred unless specified or established experimentally.'},
 {question:'For the Birkeland–Eyde nitric oxide reaction N₂ + O₂ + heat ⇌ 2NO, what do higher temperature and pressure do?',answer:'Higher temperature favours the endothermic forward direction and increases NO at equilibrium. Pressure causes no ideal-gas shift because the gas-mole totals are two on both sides.'},
 {question:'Which physical process is favoured by increasing temperature, and which by decreasing temperature among ice melting/freezing and water vaporisation/condensation?',answer:'Melting and vaporisation are endothermic and are favoured by heating; freezing and condensation are exothermic and are favoured by cooling.'},
 {question:'For 4NH₃(g) + 5O₂(g) ⇌ 4NO(g) + 6H₂O(g), write Kc and Kp for the forward and reverse reactions.',answer:String.raw`Forward: $$K_c=\frac{[NO]^4[H_2O]^6}{[NH_3]^4[O_2]^5},\quad K_p=\frac{P_{NO}^4P_{H_2O}^6}{P_{NH_3}^4P_{O_2}^5}.$$ For the reverse reaction each quotient is inverted: $K_{reverse}=1/K_{forward}$. The source’s equation is balanced here (unlike its separate NO₂ question).`},
 {question:'For FeO(s)+CO(g)⇌Fe(s)+CO₂(g), 4NO(g)+6H₂O(g)⇌4NH₃(g)+5O₂(g), and N₂(g)+O₂(g)⇌2NO(g), find Δng and state whether Kp equals Kc, exceeds it, or is related by an RT factor.',answer:String.raw`$\mathrm{FeO(s)+CO(g)\rightleftharpoons Fe(s)+CO_2(g)}$: $\Delta n_g=1-1=0$, so $K_p=K_c$. For $\mathrm{4NO(g)+6H_2O(g)\rightleftharpoons4NH_3(g)+5O_2(g)}$: $\Delta n_g=9-10=-1$, so $K_p=\frac{K_c}{RT}$. For $\mathrm{N_2(g)+O_2(g)\rightleftharpoons2NO(g)}$: $\Delta n_g=2-2=0$, so $K_p=K_c$.`},
 {question:'A see-saw models equilibrium. What happens if one side is pressed, and how can the starting position be restored?',answer:'Pressing one side creates an imbalance and tips the see-saw. Removing the extra force restores the original balance. The analogy illustrates an opposing response to a disturbance but does not predict quantitative chemical composition.'},
 {question:'What does “disturbing” a chemical equilibrium mean, and which changes in the unit can cause a shift?',answer:'A disturbance changes conditions so forward and reverse rates are temporarily unequal. Changing concentration, temperature or (for gases) pressure/volume can shift composition. A catalyst changes the rates in both directions but does not shift equilibrium.'},
 {question:'For the Haber process, what happens to ammonia formation at too low a temperature and too high a pressure?',answer:'High pressure favours ammonia because four gaseous reactant moles form two product moles. Very low temperature thermodynamically favours the exothermic forward reaction but slows reaction rates; industrial conditions balance equilibrium yield with a useful rate rather than using the lowest possible temperature.'},
 {question:'How do increased temperature and pressure affect 2SO₂(g)+O₂(g)⇌2SO₃(g), ΔH = −46.0 kcal as printed?',answer:'The balanced forward reaction is exothermic with Δng=2−3=−1. Higher temperature shifts left, away from heat. Higher pressure shifts right, toward fewer gas moles. The quoted enthalpy is retained as the textbook’s value and depends on its stated reaction basis.'},
 {question:'How do increased temperature and pressure affect PCl₅(g)⇌PCl₃(g)+Cl₂(g), ΔH = +29.52 kcal as printed?',answer:'The forward reaction is endothermic and increases gaseous moles from one to two. Higher temperature shifts right; higher pressure shifts left. The quoted enthalpy is retained as printed.'},
 {question:'For the ice–water equilibrium, what happens when pressure is increased, and why does water boil at a higher temperature in a pressure cooker?',answer:'Increasing pressure favours liquid water because it has smaller volume than ice near the melting point. In a pressure cooker, higher external pressure means water’s vapour pressure must rise further to match it, so boiling occurs at a higher temperature.'},
] as const;
