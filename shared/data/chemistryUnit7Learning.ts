export type ChemistryUnit7Module = 'notes' | 'numericals' | 'exercises' | 'important';
export interface Unit7Section { id: string; title: string; body: string }
export interface Unit7Question { question: string; answer: string; category: string; sourceId?: string; sourceType?: 'textbook' | 'supplementary'; sourceSubparts?: string[]; sourceFigureId?: string }
export interface Unit7Mcq extends Unit7Question { number: number; choices: string[]; correct: number | null; figureId?: string }
/** Editorial coverage diagnostics; this object is intentionally not rendered in the student lesson. */
export const CHEMISTRY_UNIT7_SOURCE_AUDIT = {
 source: 'Chemistry Grade 11, Curriculum Development Centre, first edition (2024), Unit 7, printed pages 252–324; cross-checked against CDC Secondary Level Curriculum 2078 and CDC Chemistry feedback-edition page (2081)',
 exerciseInventory: { gases: { mcq: 14, short: 17, long: 10 }, liquids: { mcq: 10, short: 6, long: 2 }, solids: { mcq: 9, short: 9, long: 0 }, totals: { mcq: 33, textbookWrittenParents: 44, sourceSubparts: 113, supplementaryCards: 13 } },
 unresolved: ['The CDC 2081 feedback-edition page was verified, but its complete Unit 7 textbook file was not accessible for page-by-page comparison; the lesson content and source-question inventory follow the official CDC first edition (2024).'],
} as const;
export const CHEMISTRY_UNIT7_NOTES: Unit7Section[] = [
 {id:'u7-gases',title:'7.1 Gaseous state and gas laws',body:String.raw`Gas particles are far apart, move continuously and randomly, and collide elastically with one another and the container walls. Wall collisions create pressure. The ideal model neglects particle volume and attractions; real gases approach it at low pressure and high temperature. Diffusion is net mixing; effusion is escape through a tiny hole. Graham’s law: $r_1/r_2=\sqrt{M_2/M_1}$, so lighter gases move faster at the same conditions.

Boyle’s law at fixed amount and temperature: $P_1V_1=P_2V_2$. A $P$–$V$ plot is a hyperbola; a $P$–$1/V$ plot is linear. Charles’s law at fixed amount and pressure: $V_1/T_1=V_2/T_2$. Use kelvin, $T=t+273.15$. The line extrapolates to zero volume at 0 K, an idealized limit. At fixed volume, $P/T$ is constant. Avogadro’s law states $V\propto n$ at fixed $T,P$. Together, $PV=nRT$, where $R=8.314\,J\,mol^{-1}K^{-1}$ or $0.082057\,L\,atm\,mol^{-1}K^{-1}$. For one mole, van der Waals' correction is $(P+a/V_m^2)(V_m-b)=RT$: $a$ adjusts for attractions and $b$ for finite molecular volume. Use the ideal equation when those effects are negligible.

Dalton’s law: $P_T=\sum_iP_i$ and $P_i=x_iP_T$. For gas collected over water, $P_{dry}=P_T-P_{H2O}$. Use the stated temperature’s water-vapour pressure. At fixed final volume and temperature, calculate each partial pressure from its mole amount.`},
 {id:'u7-liquids',title:'7.2 Liquid state and physical properties',body:String.raw`Liquid particles remain close but move past one another: liquids flow, take a container’s shape, and retain nearly fixed volume. Evaporation is escape from the surface below boiling; it occurs at all temperatures and cools the remaining liquid. Higher temperature and larger surface area increase evaporation; stronger intermolecular attractions reduce it. Condensation converts vapour to liquid and releases heat. In a closed container, equilibrium vapour pressure is reached when evaporation and condensation rates match. Vapour pressure rises with temperature and is lower for liquids with stronger attractions. The molar enthalpy of vaporisation, $\Delta H_{vap}$, is the energy needed to convert one mole of liquid into vapour at the stated conditions.

Boiling occurs throughout the liquid when vapour pressure equals external pressure. Lower external pressure lowers boiling temperature; a pressure cooker raises it. Surface tension is energy per area (or force per length), SI N m⁻¹ = J m⁻². Cohesion minimises surface area, making small drops nearly spherical. Viscosity is resistance to flow; it usually decreases with temperature. Capillary action reflects surface tension plus adhesion/cohesion and gravity; water wets clean glass and forms a concave meniscus.

Liquid crystals flow but retain some molecular order. Nematic molecules align directionally; smectic molecules also form layers; cholesteric orientation twists between layers. Temperature or an electric field changes their optical properties, which enables LCDs.`},
 {id:'u7-solids',title:'7.3 Solid state, crystals and moisture',body:String.raw`Crystalline solids have long-range periodic order, sharp melting points, and may be anisotropic. Amorphous solids lack long-range order, soften over a range, and are often isotropic. A crystal lattice is periodic; a unit cell is its repeating building block described by edge lengths and angles. Simple cubic points occupy corners; BCC adds a body-centre point; FCC adds face-centre points. Solids can also be grouped by bonding: ionic solids contain ions; molecular solids contain molecules; covalent-network solids have extended covalent bonds; and metallic solids contain metal atoms/ions with delocalised electrons. These bonding types help explain melting points, hardness and conductivity. The seven crystal systems are classified by edge lengths and interaxial angles: triclinic (none equal or 90 degrees); monoclinic (two 90 degrees); orthorhombic (all 90 degrees, unequal edges); tetragonal (a=b, all 90 degrees); trigonal/rhombohedral (equal edges, equal non-90-degree angles); hexagonal (a=b, gamma=120 degrees, alpha=beta=90 degrees); and cubic (equal edges, all 90 degrees).

Crystallisation forms ordered crystals, commonly by nucleation then growth, and can purify a soluble solid. Hydrates contain water in a definite ratio. Heating blue copper sulfate pentahydrate gives white anhydrous copper sulfate: $\mathrm{CuSO_4\cdot5H_2O(s)\rightleftharpoons CuSO_4(s)+5H_2O(g)}$; water restores the blue hydrate. Hygroscopic solids absorb moisture without necessarily dissolving; deliquescent solids absorb enough to dissolve; efflorescent hydrates lose crystallisation water to air. These behaviours affect mass, purity, flow, storage, and weighing. Calcium chloride absorbs moisture as a desiccant; sodium hydroxide pellets are deliquescent.`},
];
export const CHEMISTRY_UNIT7_MCQS: Unit7Mcq[] = [
 {number:1,category:'Gases',question:'At constant temperature, if pressure doubles, what happens to gas volume?',choices:['It halves','It doubles','It stays fixed','It quadruples'],correct:0,answer:'Boyle’s law $PV=k$: doubling pressure halves volume.'},
 {number:2,category:'Gases',question:'Dry gas pressure when collected over water is:',choices:['total pressure plus water vapour pressure','water vapour pressure only','total pressure minus water vapour pressure','atmospheric pressure always'],correct:2,answer:'Dalton’s law gives $P_{dry}=P_T-P_{H2O}$.'},
 {number:3,category:'Gases',question:'Which figure shows the least intermolecular force of attraction and greatest intermolecular distance among the particles?',choices:['A','B','C','Both A and C'],correct:2,answer:'Figure C shows widely separated gas particles. Gases have the greatest intermolecular spacing and weakest attractions among the three states.',figureId:'gas-mcq-particle-states'},
 {number:4,category:'Gases',question:'12.0 g N₂ and 12.0 g O₂ occupy 2.5 L at 25 °C. Find pressure; which listed sample has greatest STP volume?',choices:['1 mol He','14 g N₂','5.0×10²³ Cl₂ molecules','0.2 mol CO₂'],correct:0,answer:'Using $M(N_2)=28.02$ and $M(O_2)=32.00$ g mol⁻¹, $n=12.0/28.02+12.0/32.00=0.8033$ mol. At $T=298.15$ K, $P=nRT/V=(0.8033)(0.082057)(298.15)/2.5=7.86$ atm. At STP the listed amounts are 1.00 mol He, 0.500 mol N₂, $5.0\\times10^{23}/N_A=0.830$ mol Cl₂, and 0.200 mol CO₂. Since equal-condition gas volume is proportional to moles, 1 mol He occupies the greatest STP volume.'},
 {number:5,category:'Gases',question:'Which of the given graphs shows Boyle’s law?',choices:['X only','Y only','Z only','All are related to Boyle’s law'],correct:3,answer:'All three show Boyle’s law: X is the inverse V–P curve, Y shows V proportional to 1/P, and Z shows the constant PV product.',figureId:'gas-mcq-boyle-graphs'},
 {number:6,category:'Gases',question:'Which gas law is expressed in the figure?',choices:['Boyle’s law','Charles’s law','Dalton’s law','Graham’s law'],correct:1,answer:'The figure heats a gas while a movable piston keeps pressure approximately constant; the volume increases with temperature, illustrating Charles’s law.',figureId:'gas-mcq-charles-heated-piston'},
 {number:7,category:'Gases',question:'Which gas diffuses fastest at the same temperature?',choices:['He','O₃','O₂','N₂'],correct:0,answer:'Graham’s law: rate is inversely proportional to square root of molar mass; helium is lightest.'},
 {number:8,category:'Gases',question:'Near 0 °C, volume increase per degree at constant pressure is approximately:',choices:['273 times original volume','1/273 of its 0 °C volume','1 L','100 L'],correct:1,answer:'Charles’s law gives a fractional increase of about 1/273 per °C near 0 °C.'},
 {number:9,category:'Gases',question:'Which released vapour diffuses fastest: H₂S, C₈H₈O₃, or C₇H₆O?',choices:['H₂S','C₈H₈O₃','C₇H₆O','All same'],correct:0,answer:'H₂S has the smallest molar mass and diffuses fastest, assuming equal conditions.'},
 {number:10,category:'Gases',question:'CO₂ takes 1.25 times as long to effuse as an unknown gas. Which choice is closest?',choices:['Cl₂','CO','HCl','H₂'],correct:1,answer:String.raw`For equal amounts, effusion time is proportional to the square root of molar mass: $t_{\mathrm{CO_2}}/t_X=\sqrt{M_{\mathrm{CO_2}}/M_X}=1.25$. Using $M_{\mathrm{CO_2}}=44.01\ \mathrm{g\,mol^{-1}}$, rearrange to $M_X=44.01/(1.25)^2=28.2\ \mathrm{g\,mol^{-1}}$. Carbon monoxide ($M\approx28.01\ \mathrm{g\,mol^{-1}}$) is the closest choice.`},
 {number:11,category:'Gases',question:'At total pressure 928 mmHg, a mixture has 0.838 mol CH₄, 0.184 mol C₂H₆ and 0.755 mol Ne. Neon partial pressure?',choices:['234','394','400','294 mmHg'],correct:1,answer:'$P_{Ne}=928[0.755/(0.838+0.184+0.755)]=395$ mmHg; nearest option is 394 mmHg.'},
 {number:12,category:'Gases',question:'A real gas is closest to ideal at:',choices:['high T, high P','high T, low P','low T, high P','low T, low P'],correct:1,answer:'High temperature reduces relative attraction effects; low pressure keeps particles far apart.'},
 {number:13,category:'Gases',question:'Ideal-gas volume extrapolates to zero at:',choices:['−45 °F','−273 K','−363 K','−273 °C'],correct:3,answer:'Absolute zero is 0 K = −273.15 °C; the option is rounded.'},
 {number:14,category:'Gases',question:'At fixed volume, doubling absolute temperature doubles:',choices:['density','average molecular speed','pressure','potential energy'],correct:2,answer:'Pressure is proportional to kelvin temperature at fixed volume and amount.'},
 {number:15,category:'Liquids',question:'Evaporation increases with:',choices:['higher pressure','larger surface area','higher viscosity','lower temperature'],correct:1,answer:'A larger surface exposes more molecules that can escape.'},
 {number:16,category:'Liquids',question:'Where is water’s boiling point lowest?',choices:['pressure cooker on Everest','open vessel on Everest','pressure cooker at sea level','open vessel at sea level'],correct:1,answer:'At altitude external pressure is lowest; a pressure cooker raises it.'},
 {number:17,category:'Liquids',question:'Most viscous among water, ethyl alcohol, diethyl ether and methyl alcohol at room temperature?',choices:['water','ethyl alcohol','diethyl ether','methyl alcohol'],correct:1,answer:'Ethyl alcohol is the most viscous among these choices near room temperature: its dynamic viscosity is about 1.1 mPa·s near 20–25 °C, compared with water at about 0.9–1.0 mPa·s; ether and methanol are lower. This corrects the distractor-sensitive ranking using reference property data.'},
 {number:18,category:'Liquids',question:'Which property is primarily involved in capillary action?',choices:['viscosity','evaporation','surface tension','gravity alone'],correct:2,answer:'Surface tension with adhesion and cohesion produces capillary action; gravity opposes rise.'},
 {number:19,category:'Liquids',question:'Liquid crystals are an intermediate phase between:',choices:['liquid and gas','solid and gas','liquid and solid','liquid and plasma'],correct:2,answer:'They flow like liquids but retain partial molecular order like crystals.'},
 {number:20,category:'Liquids',question:'Adding common salt to water generally:',choices:['does not change boiling point','raises boiling point','lowers boiling point','first lowers then raises'],correct:1,answer:'A nonvolatile solute lowers vapour pressure, so the boiling temperature increases.'},
 {number:21,category:'Liquids',question:'Water cooks food at a higher temperature in a pressure cooker because it has:',choices:['lower boiling point','higher boiling point','lower heat capacity','higher evaporation rate'],correct:1,answer:'Higher pressure raises the boiling point.'},
 {number:22,category:'Liquids',question:'Which liquid forms the most spherical drop among water, ether, ethanol and methanol?',choices:['water','ether','ethanol','methanol'],correct:0,answer:'Water has the highest surface tension among these choices and minimises area most strongly.'},
 {number:23,category:'Liquids',question:'A primary characteristic of liquid crystals is:',choices:['rigidity','fluidity','opacity','complete 3D order'],correct:1,answer:'They can flow while retaining some orientational or layered order.'},
 {number:24,category:'Liquids',question:'Lubricating grease is useful because it has:',choices:['high evaporation, low viscosity','high viscosity, low boiling point','high viscosity, low evaporation','low viscosity, low boiling point'],correct:2,answer:'High viscosity helps it stay between surfaces and low volatility helps it persist.'},
 {number:25,category:'Solids',question:'Which is a molecular solid?',choices:['NaCl','diamond','iodine','copper'],correct:2,answer:'Solid iodine is made of discrete I₂ molecules.'},
 {number:26,category:'Solids',question:'Efflorescent substances:',choices:['absorb moisture','lose water of crystallisation to air','dissolve readily','always form a lattice'],correct:1,answer:'Efflorescence is loss of hydration water on exposure to air.'},
 {number:27,category:'Solids',question:'During crystal growth, what is the addition of new particles to a crystal surface called?',choices:['nucleation','sublimation','lattice formation','deposition'],correct:3,answer:'Nucleation forms initial stable nuclei; addition of particles onto an existing surface is deposition during crystal growth.'},
 {number:28,category:'Solids',question:'Which solid conducts when molten and in aqueous solution?',choices:['molecular','ionic','metallic','covalent network'],correct:1,answer:'Mobile ions conduct in molten ionic compounds and their solutions.'},
 {number:29,category:'Solids',question:'The repeating building block of a crystal lattice is the:',choices:['lattice structure','lattice point','Bravais crystal','unit cell'],correct:3,answer:'Translating unit cells generates a periodic lattice.'},
 {number:30,category:'Solids',question:'Diamond is a:',choices:['hydrogen-bonded solid','ionic solid','covalent network solid','glass'],correct:2,answer:'Carbon atoms form a continuous covalent network.'},
 {number:31,category:'Solids',question:'A hydrate that loses crystallisation water in air is:',choices:['hygroscopic','anhydrous','deliquescent','efflorescent'],correct:3,answer:'Efflorescent hydrates lose water to air.'},
 {number:32,category:'Solids',question:'Waters of crystallisation in CuSO₄·5H₂O, gypsum and Na₂CO₃·10H₂O are:',choices:['5,10,2','2,5,10','10,2,5','5,2,10'],correct:3,answer:'Their formulas contain 5, 2 and 10 waters, respectively.'},
 {number:33,category:'Solids',question:'Which listed factor is not usually a control variable for crystal size and quality during growth?',choices:['pressure','solution concentration','temperature','nature of crystal'],correct:0,answer:'Pressure is not the usual control named here; supersaturation/concentration, temperature and the material’s structure affect nucleation and growth.'},
];
export const CHEMISTRY_UNIT7_NUMERICALS: Unit7Question[] = [
 {category:'Boyle’s law',question:'A 4.0 L gas at 2.0 atm is compressed to 2.0 L at constant temperature. Find its pressure.',answer:String.raw`
**Given**
$$P_1=2.0\ \mathrm{atm},\qquad V_1=4.0\ \mathrm{L},\qquad V_2=2.0\ \mathrm{L}$$
The temperature and amount of gas are constant.

**Required**
Final pressure, $P_2$.

**Principle and why it applies**
Boyle’s law states that pressure varies inversely with volume for a fixed amount of gas at constant temperature. This is the stated condition, so $P_1V_1=P_2V_2$.

**Rearrangement and substitution**
$$P_2=\frac{P_1V_1}{V_2}=\frac{(2.0\ \mathrm{atm})(4.0\ \mathrm{L})}{2.0\ \mathrm{L}}$$

**Calculation**
$$P_2=\frac{8.0\ \mathrm{L\,atm}}{2.0\ \mathrm{L}}=4.0\ \mathrm{atm}$$

**Final answer and check**
$$\boxed{P_2=4.0\ \mathrm{atm}}$$
The pressure doubles when the volume is halved. The units reduce to atm, as required.`},
 {category:'Charles’s law',question:'A gas occupies 2.0 L at STP. Find its volume at 100 °C and constant pressure.',answer:String.raw`
**Given**
$$V_1=2.0\ \mathrm{L},\qquad T_1=273.15\ \mathrm{K},\qquad T_2=100+273.15=373.15\ \mathrm{K}$$
Pressure and amount of gas remain constant.

**Required**
Final volume, $V_2$.

**Principle and why it applies**
Charles’s law states that gas volume is directly proportional to absolute temperature at constant pressure and fixed amount. Temperatures must therefore be in kelvin.

**Formula and substitution**
$$\frac{V_1}{T_1}=\frac{V_2}{T_2}\qquad\Longrightarrow\qquad V_2=\frac{V_1T_2}{T_1}=\frac{(2.0\ \mathrm{L})(373.15\ \mathrm{K})}{273.15\ \mathrm{K}}$$

**Calculation**
$$V_2=2.0\ \mathrm{L}\times\frac{373.15}{273.15}=2.73\ \mathrm{L}$$

**Final answer and check**
$$\boxed{V_2\approx2.73\ \mathrm{L}}$$
Because the absolute temperature increases, the volume increases by the same ratio (about 1.37), consistent with Charles’s law.`},
 {category:'Ideal gas equation',question:'A 3.20 g gas occupies 2.00 L at 17 °C and 380 mmHg. Calculate its molar mass.',answer:String.raw`
**Given**
$$m=3.20\ \mathrm{g},\quad V=2.00\ \mathrm{L},\quad t=17\ ^\circ\mathrm{C},\quad P=380\ \mathrm{mmHg}$$

**Required**
Molar mass, $M$.

**Step 1: Convert pressure and temperature**
There are 760 mmHg in 1 atm, and gas-law temperatures are absolute:
$$P=\frac{380\ \mathrm{mmHg}}{760\ \mathrm{mmHg\,atm^{-1}}}=0.500\ \mathrm{atm},\qquad T=17+273.15=290.15\ \mathrm{K}$$

**Step 2: Find the amount using the ideal-gas equation**
The pressure, volume and temperature determine the gas amount. Use $R=0.082057\ \mathrm{L\,atm\,mol^{-1}\,K^{-1}}$ so its units match L, atm and K:
$$PV=nRT\qquad\Longrightarrow\qquad n=\frac{PV}{RT}$$

**Step 3: Substitute and calculate**
$$n=\frac{(0.500\ \mathrm{atm})(2.00\ \mathrm{L})}{(0.082057\ \mathrm{L\,atm\,mol^{-1}\,K^{-1}})(290.15\ \mathrm{K})}$$
$$n=\frac{1.000}{23.81}=0.0420\ \mathrm{mol}$$

**Step 4: Calculate molar mass**
Molar mass is sample mass per amount:
$$M=\frac{m}{n}=\frac{3.20\ \mathrm{g}}{0.0420\ \mathrm{mol}}=76.2\ \mathrm{g\,mol^{-1}}$$

**Final answer and check**
$$\boxed{M\approx76.2\ \mathrm{g\,mol^{-1}}}$$
The given state gives about 0.0420 mol in 2.00 L; dividing the 3.20 g sample by this amount yields the stated mass per mole.`},
 {category:'Dalton’s law',question:'A mixture contains 11.0 g CO₂ and 48.0 g O₂ in 222.4 L at 273 °C. Find total and partial pressures.',answer:String.raw`
**Given**
$$m_{\mathrm{CO_2}}=11.0\ \mathrm{g},\quad m_{\mathrm{O_2}}=48.0\ \mathrm{g},\quad V=222.4\ \mathrm{L},\quad T=273+273.15=546.15\ \mathrm{K}$$
The stated temperature is 273 °C, not 273 K. Use $M(\mathrm{CO_2})=44.01\ \mathrm{g\,mol^{-1}}$, $M(\mathrm{O_2})=32.00\ \mathrm{g\,mol^{-1}}$, and $R=0.082057\ \mathrm{L\,atm\,mol^{-1}\,K^{-1}}$.

**Required**
Total pressure $P_T$ and each partial pressure.

**Step 1: Find the amount of each gas**
$$n_{\mathrm{CO_2}}=\frac{11.0\ \mathrm{g}}{44.01\ \mathrm{g\,mol^{-1}}}=0.250\ \mathrm{mol},\qquad n_{\mathrm{O_2}}=\frac{48.0\ \mathrm{g}}{32.00\ \mathrm{g\,mol^{-1}}}=1.50\ \mathrm{mol}$$
$$n_T=0.250+1.50=1.75\ \mathrm{mol}$$

**Step 2: Calculate total pressure**
The ideal-gas equation applies to the mixture at its common $V$ and $T$:
$$P_T=\frac{n_TRT}{V}=\frac{(1.75\ \mathrm{mol})(0.082057\ \mathrm{L\,atm\,mol^{-1}\,K^{-1}})(546.15\ \mathrm{K})}{222.4\ \mathrm{L}}=0.3527\ \mathrm{atm}$$

**Step 3: Find mole fractions**
A mole fraction is the fraction of total gas amount contributed by one species:
$$x_{\mathrm{CO_2}}=\frac{0.250}{1.75}=0.1429,\qquad x_{\mathrm{O_2}}=\frac{1.50}{1.75}=0.8571$$

**Step 4: Calculate partial pressures**
Dalton’s law gives $P_i=x_iP_T$:
$$P_{\mathrm{CO_2}}=(0.1429)(0.3527\ \mathrm{atm})=0.0504\ \mathrm{atm}$$
$$P_{\mathrm{O_2}}=(0.8571)(0.3527\ \mathrm{atm})=0.3023\ \mathrm{atm}$$

**Final answer and check**
$$\boxed{P_T\approx0.353\ \mathrm{atm},\quad P_{\mathrm{CO_2}}\approx0.0504\ \mathrm{atm},\quad P_{\mathrm{O_2}}\approx0.302\ \mathrm{atm}}$$
The partial pressures add to $0.3527\ \mathrm{atm}$, matching the total within rounding. Each gas contributes pressure in proportion to its mole fraction.`},
 {category:'Gas collected over water',question:'Wet oxygen is 15.0 mL at 25 °C and 645 mmHg. At 25 °C water vapour pressure is 23.76 mmHg. Find dry pressure and STP volume.',answer:String.raw`
**Given**
$$V_1=15.0\ \mathrm{mL},\quad P_T=645\ \mathrm{mmHg},\quad P_{\mathrm{H_2O}}=23.76\ \mathrm{mmHg},\quad T_1=298.15\ \mathrm{K}$$
At STP, $P_2=760\ \mathrm{mmHg}$ and $T_2=273.15\ \mathrm{K}$.

**Required**
Dry oxygen pressure and its volume at STP.

**Step 1: Remove the water-vapour contribution**
The collected gas contains oxygen and water vapour, so the measured pressure is their sum. By Dalton’s law:
$$P_{\mathrm{O_2}}=P_T-P_{\mathrm{H_2O}}=645-23.76=621.24\ \mathrm{mmHg}$$

**Step 2: Apply the combined gas law to dry oxygen**
The same oxygen sample is taken from state 1 to STP; its amount is fixed. Rearranging $P_1V_1/T_1=P_2V_2/T_2$ gives:
$$V_2=\frac{P_1V_1T_2}{P_2T_1}$$

**Step 3: Substitute and calculate**
$$V_2=\frac{(621.24\ \mathrm{mmHg})(15.0\ \mathrm{mL})(273.15\ \mathrm{K})}{(760\ \mathrm{mmHg})(298.15\ \mathrm{K})}=11.25\ \mathrm{mL}$$

**Final answer and check**
$$\boxed{P_{\mathrm{O_2}}=621.24\ \mathrm{mmHg},\quad V_{\mathrm{STP}}\approx11.2\ \mathrm{mL}}$$
At lower pressure and temperature, the sample contracts from 15.0 mL. Subtracting water vapour first ensures the gas law is applied to dry oxygen alone.`},
 {category:'Graham’s law',question:'Gas A (16 g mol⁻¹) diffuses at 2.0 m s⁻¹. Find the rate of gas B (64 g mol⁻¹).',answer:String.raw`
**Given**
$$M_A=16\ \mathrm{g\,mol^{-1}},\qquad M_B=64\ \mathrm{g\,mol^{-1}},\qquad r_A=2.0\ \mathrm{m\,s^{-1}}$$

**Required**
Rate of diffusion $r_B$.

**Principle and formula**
At the same temperature and comparable conditions, Graham’s law states that diffusion rate is inversely proportional to the square root of molar mass. Thus the heavier gas is slower, and the masses appear in the order $M_B/M_A$ when comparing $r_A/r_B$:
$$\frac{r_A}{r_B}=\sqrt{\frac{M_B}{M_A}}$$

**Step 1: Substitute and simplify the mass ratio**
$$\frac{r_A}{r_B}=\sqrt{\frac{64}{16}}=\sqrt{4}=2$$

**Step 2: Substitute the known rate and solve**
$$\frac{2.0\ \mathrm{m\,s^{-1}}}{r_B}=2\qquad\Longrightarrow\qquad r_B=\frac{2.0\ \mathrm{m\,s^{-1}}}{2}=1.0\ \mathrm{m\,s^{-1}}$$

**Final answer and check**
$$\boxed{r_B=1.0\ \mathrm{m\,s^{-1}}}$$
Gas B has four times the molar mass of A, so it diffuses at half A’s rate under the stated conditions.`},
];
export const CHEMISTRY_UNIT7_QUESTIONS: Unit7Question[] = [
  {
    "category": "Gases · short answer",
    "sourceId": "gas-short-05",
    "sourceType": "textbook",
    "sourceSubparts": [
      "a",
      "b",
      "c"
    ],
    "sourceFigureId": "gas-isotherm-pressure-volume",
    "question": "A pressure–volume graph is supplied. **(a)** Name the law. **(b)** Identify the curve for the highest temperature and explain. **(c)** A 4.0 L gas at 2.0 atm is compressed to 2.0 L at constant temperature; find its final pressure.",
    "answer": "**(a)** Boyle’s law: at fixed temperature, $P\\propto 1/V$. **(b)** The red $T_3$ line has the greatest slope, so it represents the highest temperature; at fixed volume, $P\\propto T$. **(c)** $P_1V_1=P_2V_2$, so $P_2=(2.0)(4.0)/2.0=4.0$ atm. Halving volume doubles pressure."
  },
  {
    "category": "Gases · short answer",
    "sourceId": "gas-short-07",
    "sourceType": "textbook",
    "sourceSubparts": [
      "a",
      "b",
      "c",
      "d",
      "e"
    ],
    "question": "Give reasons: **(a)** a hot-air balloon rises; **(b)** gas is released from LPG cylinders when the regulator is turned on; **(c)** ammonia diffuses faster than oxygen; **(d)** gas escapes from an LPG regulator when opened; **(e)** bicycle tyres may puncture more often in summer.",
    "answer": "**(a)** Heated air becomes less dense than surrounding air at similar pressure, so buoyancy lifts the balloon. **(b)** LPG is stored at high pressure; opening the regulator lets gas flow toward the lower-pressure outlet. **(c)** NH₃ (17 g mol⁻¹) is lighter than O₂ (32 g mol⁻¹), so it diffuses faster. **(d)** This repeats the regulator situation in the printed question: the pressure gradient drives gas out. **(e)** At nearly fixed tyre volume, higher summer temperature raises pressure and stress."
  },
  {
    "category": "Gases · short answer",
    "sourceId": "gas-short-08",
    "sourceType": "textbook",
    "sourceSubparts": [
      "a",
      "b",
      "c"
    ],
    "question": "A gas is compressed at constant temperature. **(a)** Explain why its volume decreases as pressure rises. **(b)** If pressure changes from 4.0 atm to 12 atm, find the volume change. **(c)** Does volume reach zero at infinite pressure?",
    "answer": "**(a)** Greater external pressure compresses the sample into less space. **(b)** The initial volume is not specified, so a numerical change cannot be determined. Boyle’s law gives $V_2=V_1(4.0/12)=V_1/3$; the decrease is $2V_1/3$. **(c)** No. A real gas has finite molecular volume and generally condenses before that limit; the ideal model fails."
  },
  {
    "category": "Gases · short answer",
    "sourceId": "gas-short-09",
    "sourceType": "textbook",
    "sourceSubparts": [
      "a",
      "b",
      "c"
    ],
    "sourceFigureId": "gas-pressure-reciprocal-volume",
    "question": "Plot of pressure against reciprocal volume at constant temperature is given. **(a)** Describe the pressure–volume relationship shown. **(b)** Identify the gas law. **(c)** Give one application.",
    "answer": "**(a)** The straight line shows $P$ directly proportional to $1/V$; therefore pressure and volume are inversely proportional and $PV$ is constant. **(b)** This is Boyle’s law for a fixed amount of gas at constant temperature. **(c)** It explains compression in a syringe or the pressure–volume change of air in breathing."
  },
  {
    "category": "Gases · short answer",
    "sourceId": "gas-short-10",
    "sourceType": "textbook",
    "sourceSubparts": [
      "a",
      "b",
      "c"
    ],
    "question": "For $PV=nRT$: **(a)** define an ideal gas and every symbol; **(b)** state the SI value and units of $R$ and its significance; **(c)** a 3.20 g gas occupies 2.00 L at 17 °C and 380 mmHg; calculate its molar mass.",
    "answer": String.raw`**(a)** An ideal gas is a model whose particles have negligible volume and negligible intermolecular attraction. In $PV=nRT$, $P$ is pressure, $V$ volume, $n$ amount in moles, $R$ the gas constant and $T$ absolute temperature.

**(b)** In SI units, $R=8.314\ \mathrm{J\,mol^{-1}\,K^{-1}}$. It is the proportionality constant that connects a gas’s macroscopic state variables and amount. For the calculation below, use the compatible value $R=0.082057\ \mathrm{L\,atm\,mol^{-1}\,K^{-1}}$.

**(c) Given and required:** $m=3.20\ \mathrm{g}$, $V=2.00\ \mathrm{L}$, $t=17\ ^\circ\mathrm{C}$, $P=380\ \mathrm{mmHg}$; find molar mass $M$.

Convert to compatible units: $P=380/760=0.500\ \mathrm{atm}$ and $T=17+273.15=290.15\ \mathrm{K}$. First determine moles from the gas state:
$$n=\frac{PV}{RT}=\frac{(0.500\ \mathrm{atm})(2.00\ \mathrm{L})}{(0.082057\ \mathrm{L\,atm\,mol^{-1}\,K^{-1}})(290.15\ \mathrm{K})}=0.0420\ \mathrm{mol}$$
Then calculate mass per mole:
$$M=\frac{m}{n}=\frac{3.20\ \mathrm{g}}{0.0420\ \mathrm{mol}}=76.2\ \mathrm{g\,mol^{-1}}$$
The positive molar mass and matching units are consistent with a gas sample of this mass and state.`
  },
  {
    "category": "Gases · short answer",
    "sourceId": "gas-short-11",
    "sourceType": "textbook",
    "sourceSubparts": [
      "a",
      "b",
      "c"
    ],
    "sourceFigureId": "gas-pv-pressure-real-deviation",
    "question": "A $PV$-versus-pressure graph is supplied. **(a)** Explain why an ideal gas gives constant $PV$. **(b)** Why do real gases deviate at high pressure? **(c)** Identify the plotted gas with the greatest deviation.",
    "answer": "**(a)** From $PV=nRT$, fixed $n$ and $T$ give constant $PV$. **(b)** At high pressure, finite particle volume and attractions matter. **(c)** Methane (CH₄) shows the greatest deviation in the supplied graph: its curve has the deepest downward departure from the ideal-gas line before rising at high pressure."
  },
  {
    "category": "Gases · short answer",
    "sourceId": "gas-short-13",
    "sourceType": "textbook",
    "sourceSubparts": [
      "a",
      "b",
      "c"
    ],
    "question": "Two gas cylinders contain hydrogen and helium, respectively. The gases are mixed in a third container. **(a)** Which cylinder contains more molecules if the two gases have the same volume at the same conditions? **(b)** Which empties first if both are released through equal-sized pores at the same time, and why? **(c)** What happens to total molecule number and pressure when they are mixed at constant volume, and why?",
    "answer": "**(a)** They contain equal numbers of molecules: at equal volume, temperature, and pressure, equal gas volumes contain equal amounts (Avogadro’s law). **(b)** Hydrogen effuses faster and the cylinder empties first because H₂ has a lower molar mass than He. Graham’s law predicts $r_{H2}/r_{He}=\\sqrt{4.00/2.016}\\approx1.41$. **(c)** The total number of molecules is conserved and the total amount is the sum of both samples. At fixed volume and temperature, Dalton’s law gives total pressure as the sum of partial pressures."
  },
  {
    "category": "Gases · short answer",
    "sourceId": "gas-short-15",
    "sourceType": "textbook",
    "sourceSubparts": [],
    "question": "State Graham’s law and relate diffusion rate to molar mass. How are distance travelled in a tube and volume effused related to time?",
    "answer": "At equal temperature and pressure, $r_1/r_2=\\sqrt{M_2/M_1}$. For diffusion along the same tube over the same time, travelled distance is proportional to rate, so $d_1/d_2=\\sqrt{M_2/M_1}$. For equal openings and time, effused volume is proportional to rate under the same conditions. State matching conditions when applying the law."
  },
  {
    "category": "Gases · short answer",
    "sourceId": "gas-short-17",
    "sourceType": "textbook",
    "sourceSubparts": [
      "a",
      "b"
    ],
    "question": "Charles’s law relates gas volume and temperature at constant pressure. **(a)** Define absolute zero and explain why it is called theoretical. **(b)** Show absolute zero on a graph of volume against temperature in °C.",
    "answer": "**(a)** Absolute zero is $0$ K ($-273.15$ °C), the lower limit of thermodynamic temperature. On an ideal-gas volume–temperature line, extrapolation reaches zero volume there; actual gases liquefy or solidify before reaching this limit, so the zero-volume gas state is theoretical. **(b)** Draw a straight rising $V$–$t$ line and extend it to meet the Celsius temperature axis at approximately $-273.15$ °C."
  },
  {
    "category": "Gases · long answer",
    "sourceId": "gas-long-18",
    "sourceType": "textbook",
    "sourceSubparts": [
      "a",
      "b",
      "c"
    ],
    "sourceFigureId": "gas-partial-pressure-gauge",
    "question": "0.5 mol of A and 1.5 mol of B are mixed in the container shown; the pressure gauge reads 1.0 atm. **(a)** Explain the cause of gas pressure. **(b)** Define partial pressure. **(c)** Calculate the partial pressure of A and B.",
    "answer": String.raw`**(a)** Gas pressure results from random particles colliding with the container walls and transferring momentum. Pressure is force per unit area.

**(b)** The partial pressure of one gas is the pressure it would exert if it alone occupied the mixture’s volume at the same temperature. For an ideal mixture, $P_i=x_iP_T$.

**(c) Given:** $n_A=0.5\ \mathrm{mol}$, $n_B=1.5\ \mathrm{mol}$, and $P_T=1.0\ \mathrm{atm}$. **Required:** $P_A$ and $P_B$.
$$n_T=0.5+1.5=2.0\ \mathrm{mol}$$
$$x_A=\frac{0.5}{2.0}=0.25,\qquad x_B=\frac{1.5}{2.0}=0.75$$
$$P_A=x_AP_T=(0.25)(1.0\ \mathrm{atm})=0.25\ \mathrm{atm}$$
$$P_B=x_BP_T=(0.75)(1.0\ \mathrm{atm})=0.75\ \mathrm{atm}$$
**Check:** $P_A+P_B=0.25+0.75=1.00\ \mathrm{atm}$, equal to the gauge reading.`
  },
  {
    "category": "Gases · long answer",
    "sourceId": "gas-long-19",
    "sourceType": "textbook",
    "sourceSubparts": [
      "a",
      "b",
      "c",
      "d"
    ],
    "sourceFigureId": "gas-temperature-isotherms",
    "question": "A graph compares pressure–volume curves at different temperatures. **(a)** Name and state the gas law shown. **(b)** Describe a real-gas graph. **(c)** Explain why the plotted curve rises with temperature. **(d)** A 0.2 L He balloon at 1.0 atm rises to 0.40 atm at constant temperature; find final volume.",
    "answer": String.raw`**(a)** The horizontal axis is volume $V$ and the vertical axis is pressure $P$. Each curve is an isotherm for a fixed amount of gas: as volume increases, pressure decreases, illustrating Boyle’s law, $PV=\text{constant}$ at fixed temperature. At a given volume, the higher-temperature isotherm has the higher pressure.

**(b)** An ideal gas follows a smooth inverse $P$–$V$ hyperbola. A real gas departs from that curve where intermolecular attractions and finite molecular volume matter, especially at high pressure and low temperature.

**(c)** At the same volume, a higher temperature means greater average kinetic energy and more forceful wall collisions, so pressure is greater. The graph’s higher-temperature curve therefore lies above the lower-temperature curves at equal volume.

**(d) Given:** $P_1=1.0\ \mathrm{atm}$, $V_1=0.20\ \mathrm{L}$, and $P_2=0.40\ \mathrm{atm}$; temperature and amount remain constant. Use Boyle’s law and rearrange for $V_2$:
$$P_1V_1=P_2V_2\qquad\Longrightarrow\qquad V_2=\frac{P_1V_1}{P_2}=\frac{(1.0\ \mathrm{atm})(0.20\ \mathrm{L})}{0.40\ \mathrm{atm}}=0.50\ \mathrm{L}$$
The volume increases as pressure falls, as expected for Boyle’s law.`
  },
  {
    "category": "Gases · long answer",
    "sourceId": "gas-long-20",
    "sourceType": "textbook",
    "sourceSubparts": [
      "a",
      "b",
      "c",
      "d"
    ],
    "sourceFigureId": "gas-volume-temperature-graph",
    "question": "**(a)** State how gas volume depends on temperature at constant pressure. **(b)** Explain the cause. **(c)** Name 0 K and explain why it is theoretical. **(d)** Find the volume at 100 °C of 2.0 L at STP, at constant pressure.",
    "answer": String.raw`**(a)** At fixed pressure and amount, volume is directly proportional to absolute temperature: $V\propto T$ (Charles’s law).

**(b)** Heating increases average molecular kinetic energy. At constant external pressure, the gas expands until its wall-collision pressure again balances the surroundings.

**(c)** Absolute zero is $0\ \mathrm{K}$, or $-273.15\ ^\circ\mathrm{C}$. It is a theoretical intercept for an extrapolated ideal-gas line because real gases condense before reaching zero volume.

**(d) Given:** $V_1=2.0\ \mathrm{L}$ at STP, $T_1=273.15\ \mathrm{K}$, and $T_2=100+273.15=373.15\ \mathrm{K}$. Pressure and amount are constant. **Required:** $V_2$.
$$\frac{V_1}{T_1}=\frac{V_2}{T_2}\quad\Longrightarrow\quad V_2=\frac{V_1T_2}{T_1}$$
$$V_2=\frac{(2.0\ \mathrm{L})(373.15\ \mathrm{K})}{273.15\ \mathrm{K}}=2.73\ \mathrm{L}$$
**Check:** The kelvin temperature rises by a factor of $373.15/273.15\approx1.37$, so the volume also rises by that factor.`
  },
  {
    "category": "Gases · long answer",
    "sourceId": "gas-long-21",
    "sourceType": "textbook",
    "sourceSubparts": [
      "a",
      "b"
    ],
    "sourceFigureId": "gas-stopcock-vessels",
    "question": "Neon (2.0 L, 1.5 atm) and helium (1.5 L, 0.5 atm) are connected by a tube and stopcock. **(a)** Explain why each pressure changes when the stopcock opens. **(b)** Calculate the final partial pressure of each gas and their total pressure at constant temperature.",
    "answer": String.raw`**(a)** When the stopcock opens, each gas expands into the combined vessel volume. At constant temperature, each gas’s amount is fixed and its pressure falls as its accessible volume increases.

**(b) Given:** Neon: $P_i=1.5\ \mathrm{atm}$, $V_i=2.0\ \mathrm{L}$. Helium: $P_i=0.5\ \mathrm{atm}$, $V_i=1.5\ \mathrm{L}$. **Required:** final partial pressures and total pressure.
$$V_T=2.0+1.5=3.5\ \mathrm{L}$$
For each gas, use Boyle’s law between its initial state and the final shared volume:
$$P_{\mathrm{Ne}}=\frac{P_iV_i}{V_T}=\frac{(1.5\ \mathrm{atm})(2.0\ \mathrm{L})}{3.5\ \mathrm{L}}=0.857\ \mathrm{atm}$$
$$P_{\mathrm{He}}=\frac{(0.5\ \mathrm{atm})(1.5\ \mathrm{L})}{3.5\ \mathrm{L}}=0.214\ \mathrm{atm}$$
$$P_T=P_{\mathrm{Ne}}+P_{\mathrm{He}}=0.857+0.214=1.071\ \mathrm{atm}\approx1.07\ \mathrm{atm}$$
**Check:** The total is below neon’s initial 1.5 atm because neon expands into 3.5 L; the partial pressures add according to Dalton’s law.`
  },
  {
    "category": "Gases · long answer",
    "sourceId": "gas-long-22",
    "sourceType": "textbook",
    "sourceSubparts": [
      "a",
      "b"
    ],
    "question": "Nitrogen is collected over water at 25 °C, total pressure 645 mmHg and volume 100 mL. Water vapour pressure is 23.8 mmHg. **(a)** Find dry nitrogen pressure. **(b)** Calculate its mass.",
    "answer": String.raw`**(a) Dry pressure**
The measured pressure includes nitrogen and water vapour. By Dalton’s law:
$$P_{\mathrm{N_2}}=P_T-P_{\mathrm{H_2O}}=645-23.8=621.2\ \mathrm{mmHg}$$
Convert pressure for use with $R=0.082057\ \mathrm{L\,atm\,mol^{-1}\,K^{-1}}$:
$$P_{\mathrm{N_2}}=\frac{621.2}{760}=0.8174\ \mathrm{atm}$$

**(b) Mass of nitrogen**
Given $T=25+273.15=298.15\ \mathrm{K}$ and $V=100\ \mathrm{mL}=0.100\ \mathrm{L}$. Use the ideal-gas equation to find the amount, then multiply by $M(\mathrm{N_2})=28.02\ \mathrm{g\,mol^{-1}}$:
$$n=\frac{PV}{RT}=\frac{(0.8174\ \mathrm{atm})(0.100\ \mathrm{L})}{(0.082057\ \mathrm{L\,atm\,mol^{-1}\,K^{-1}})(298.15\ \mathrm{K})}=0.00334\ \mathrm{mol}$$
$$m=nM=(0.00334\ \mathrm{mol})(28.02\ \mathrm{g\,mol^{-1}})=0.0936\ \mathrm{g\ N_2}$$
The small mass is reasonable for only 100 mL of gas.`
  },
  {
    "category": "Gases · long answer",
    "sourceId": "gas-long-23",
    "sourceType": "textbook",
    "sourceSubparts": [],
    "question": "Gas A (16 g mol⁻¹) diffuses at 2 m s⁻¹ while gas B has molar mass 64 g mol⁻¹. State Graham’s law and find B’s rate.",
    "answer": String.raw`**Graham’s law:** At the same temperature and pressure, diffusion rate varies inversely with the square root of molar mass: $r\propto1/\sqrt M$.

**Given:** $r_A=2.0\ \mathrm{m\,s^{-1}}$, $M_A=16\ \mathrm{g\,mol^{-1}}$, and $M_B=64\ \mathrm{g\,mol^{-1}}$. **Required:** $r_B$.
$$\frac{r_A}{r_B}=\sqrt{\frac{M_B}{M_A}}=\sqrt{\frac{64}{16}}=2$$
$$r_B=\frac{r_A}{2}=\frac{2.0\ \mathrm{m\,s^{-1}}}{2}=1.0\ \mathrm{m\,s^{-1}}$$
**Check:** B has four times A’s molar mass and therefore half its rate, as the inverse-square-root relation predicts.`
  },
  {
    "category": "Gases · long answer",
    "sourceId": "gas-long-24",
    "sourceType": "textbook",
    "sourceSubparts": [
      "a",
      "b"
    ],
    "question": "You have three gases X, Y, and Z with molar masses 20, 30, and 40 g mol⁻¹. The initial diffusion rate of X is 3 m s⁻¹. **(a)** Identify which gas travels fastest and explain why their rates differ. **(b)** Calculate the diffusion rates of Y and Z relative to X.",
    "answer": String.raw`**(a)** X travels fastest. At the same temperature and pressure, Graham’s law gives $r\propto1/\sqrt M$, so the smallest molar mass corresponds to the greatest rate.

**(b) Given:** $r_X=3.0\ \mathrm{m\,s^{-1}}$, $M_X=20$, $M_Y=30$, and $M_Z=40\ \mathrm{g\,mol^{-1}}$. **Required:** $r_Y$ and $r_Z$ relative to X.
$$\frac{r_Y}{r_X}=\sqrt{\frac{M_X}{M_Y}}\quad\Longrightarrow\quad r_Y=(3.0)\sqrt{\frac{20}{30}}=2.45\ \mathrm{m\,s^{-1}}$$
$$\frac{r_Z}{r_X}=\sqrt{\frac{M_X}{M_Z}}\quad\Longrightarrow\quad r_Z=(3.0)\sqrt{\frac{20}{40}}=2.12\ \mathrm{m\,s^{-1}}$$
**Check:** Both rates are below X’s 3.0 m s⁻¹ because Y and Z are heavier.`
  },
  {
    "category": "Gases · long answer",
    "sourceId": "gas-long-25",
    "sourceType": "textbook",
    "sourceSubparts": [
      "a",
      "b",
      "c"
    ],
    "sourceFigureId": "gas-ammonia-hcl-diffusion-tube",
    "question": "NH₃ and HCl are released simultaneously from opposite ends A and B of a 24 cm glass tube. **(a)** Which gas travels faster and why? **(b)** Find the distance from A where the gases meet. **(c)** Give the formula of the compound formed.",
    "answer": String.raw`**(a)** NH₃ diffuses faster because its molar mass ($17.03\ \mathrm{g\,mol^{-1}}$) is less than HCl’s ($36.46\ \mathrm{g\,mol^{-1}}$).

**(b) Given:** Tube length $=24\ \mathrm{cm}$; $M_{\mathrm{NH_3}}=17.03$ and $M_{\mathrm{HCl}}=36.46\ \mathrm{g\,mol^{-1}}$. **Required:** distance from A where they meet.
Graham’s law gives the distance ratio for equal diffusion times:
$$\frac{d_{\mathrm{NH_3}}}{d_{\mathrm{HCl}}}=\sqrt{\frac{M_{\mathrm{HCl}}}{M_{\mathrm{NH_3}}}}=\sqrt{\frac{36.46}{17.03}}=1.463$$
Let $d_{\mathrm{HCl}}=x$; then $d_{\mathrm{NH_3}}=1.463x$ and $x+1.463x=24\ \mathrm{cm}$. Thus $x=9.7\ \mathrm{cm}$ and $d_{\mathrm{NH_3}}=14.3\ \mathrm{cm}$ from A.

**(c)** They react as $\mathrm{NH_3+HCl\rightarrow NH_4Cl}$. The white ammonium chloride ring forms closer to B, the HCl end, consistent with NH₃ travelling farther.`
  },
  {
    "category": "Gases · long answer",
    "sourceId": "gas-long-26",
    "sourceType": "textbook",
    "sourceSubparts": [
      "a",
      "b",
      "c",
      "d"
    ],
    "sourceFigureId": "gas-nitrogen-carbon-dioxide-masses",
    "question": "Certain amounts of nitrogen and carbon dioxide are kept separately in the figure; the labelled masses are 28.02 g N₂ and 44.01 g CO₂. **(a)** Calculate moles of each. **(b)** Calculate molecules of each. **(c)** Find each volume at STP. **(d)** Find total pressure after mixing in a 1.5 L vessel at 15 °C.",
    "answer": String.raw`**Given:** $m_{\mathrm{N_2}}=28.02\ \mathrm{g}$ and $M_{\mathrm{N_2}}=28.02\ \mathrm{g\,mol^{-1}}$; $m_{\mathrm{CO_2}}=44.01\ \mathrm{g}$ and $M_{\mathrm{CO_2}}=44.01\ \mathrm{g\,mol^{-1}}$.

**(a) Moles**
$$n_{\mathrm{N_2}}=\frac{28.02\ \mathrm{g}}{28.02\ \mathrm{g\,mol^{-1}}}=1.00\ \mathrm{mol},\quad n_{\mathrm{CO_2}}=\frac{44.01\ \mathrm{g}}{44.01\ \mathrm{g\,mol^{-1}}}=1.00\ \mathrm{mol}$$

**(b) Molecules** Using $N_A=6.022\times10^{23}\ \mathrm{mol^{-1}}$:
$$N=nN_A=(1.00\ \mathrm{mol})(6.022\times10^{23}\ \mathrm{mol^{-1}})=6.022\times10^{23}\ \mathrm{molecules\ of\ each\ gas}$$

**(c) Volume at STP** At textbook STP (273.15 K and 1 atm), the molar volume is approximately $22.4\ \mathrm{L\,mol^{-1}}$. Each 1.00 mol sample therefore occupies about $22.4\ \mathrm{L}$.

**(d) Pressure after mixing** $n_T=2.00\ \mathrm{mol}$, $T=15+273.15=288.15\ \mathrm{K}$, and $V=1.50\ \mathrm{L}$. Use $R=0.082057\ \mathrm{L\,atm\,mol^{-1}\,K^{-1}}$:
$$P=\frac{nRT}{V}=\frac{(2.00\ \mathrm{mol})(0.082057\ \mathrm{L\,atm\,mol^{-1}\,K^{-1}})(288.15\ \mathrm{K})}{1.50\ \mathrm{L}}=31.5\ \mathrm{atm}$$
**Check:** Two moles confined to only 1.50 L produce a high pressure; dimensions reduce to atm.`
  },
  {
    "category": "Gases · long answer",
    "sourceId": "gas-long-27",
    "sourceType": "textbook",
    "sourceSubparts": [
      "a",
      "b",
      "c"
    ],
    "sourceFigureId": "gas-compressibility-vessels",
    "question": "The source figure compares a gas at low pressure in vessel X and high pressure in vessel Y. **(a)** Explain gas compressibility. **(b)** How does volume change when pressure is increased fourfold at constant temperature? **(c)** Which vessel shows more ideal behaviour and why?",
    "answer": "**(a)** Gas particles have large spaces between them, so pressure can force them closer together. **(b) Given:** $P_2=4P_1$. Boyle’s law gives $P_1V_1=P_2V_2$, so $V_2=V_1/4$: volume falls by 75%. **(c)** Vessel X at low pressure is more ideal because particles are farther apart, making their own volume and intermolecular attractions less significant."
  },
  {
    "category": "Liquids · long answer",
    "sourceType": "supplementary",
    "question": "Water, ether and ethyl alcohol drops labelled A, B and C are shown from one capillary. **(a)** Define surface tension and give its unit. **(b)** Explain spherical drops. **(c)** Identify the labelled liquids. **(d)** Why does rubbing alcohol feel cool?",
    "answer": "**(a)** Surface tension is energy per surface area or force per length; SI unit N m⁻¹ (equivalent J m⁻²). **(b)** Cohesion makes a drop minimise surface area. **(c)** Water has highest surface tension and generally makes the largest drop; ether has lowest and makes the smallest; ethanol is intermediate. Exact A/B/C mapping requires the labelled source figure. **(d)** Alcohol evaporates rapidly, taking energy from the skin and causing cooling."
  },
  {
    "category": "Liquids · long answer",
    "sourceType": "supplementary",
    "question": "Use the hydrogen-halide boiling-point/vapour-pressure plot. **(a)** Define boiling point and compare boiling with evaporation. **(b)** State factors affecting boiling point. **(c)** Explain why HF has the highest boiling point; why is HBr lower than HI? **(d)** Which has the lowest vapour pressure at a common temperature?",
    "answer": "**(a)** Boiling occurs throughout a liquid when vapour pressure equals external pressure; evaporation is a surface process below that temperature. **(b)** Intermolecular forces and external pressure are key factors. **(c)** HF forms strong hydrogen bonds, giving it an anomalously high boiling point. Among HBr and HI, HI has stronger dispersion forces and higher boiling point; hence HBr boils lower. **(d)** At a common temperature, HF has the lowest vapour pressure because its intermolecular attractions are strongest."
  },
  {
    "category": "Solids · short answer",
    "sourceId": "solid-short-08",
    "sourceType": "textbook",
    "sourceSubparts": [
      "a",
      "b"
    ],
    "sourceFigureId": "solid-crystal-lattice",
    "question": "The figure shows a crystal lattice. **(a)** Define crystal lattice, identify the pictured lattice, and give two properties. **(b)** Name the other types of crystal lattice.",
    "answer": "**(a)** A crystal lattice is a periodic three-dimensional arrangement of particles or lattice points. The connected network shown is a giant covalent lattice; such solids are generally hard and have high melting points. **(b)** Other broad solid-state lattice types include ionic, metallic, and molecular lattices. The figure does not identify a specific substance, so the classification is based on its connected network structure."
  },
  {
    "category": "Solids · short answer",
    "sourceId": "solid-short-09",
    "sourceType": "textbook",
    "sourceSubparts": [
      "a",
      "b",
      "c"
    ],
    "sourceFigureId": "solid-unit-cells",
    "question": "The figure shows unit cells of crystals. **(a)** Define a unit cell. **(b)** Name each shown cell and explain the names. **(c)** Explain how knowledge of crystal structures and unit cells contributes to developing new materials.",
    "answer": "**(a)** A unit cell is the repeating building block which, translated in three dimensions, generates a crystal lattice. **(b)** In the source figure, the left cell is simple cubic (lattice points at the corners); the right cell is face-centred cubic (corner points and a point at each face centre). **(c)** Crystal structure helps relate atomic packing and symmetry to properties such as strength, conductivity, and optical behaviour, guiding material design."
  },
  {
    "category": "Gases · short answer",
    "sourceId": "gas-short-01",
    "sourceType": "textbook",
    "sourceSubparts": [],
    "question": "State the postulates of the kinetic theory of gases and identify the cause of gas pressure.",
    "answer": "Gas particles move continuously and randomly; their volume and attractions are negligible in the ideal model; collisions are elastic; mean kinetic energy is proportional to kelvin temperature. Pressure comes from impacts on container walls."
  },
  {
    "category": "Gases · short answer",
    "sourceId": "gas-short-02",
    "sourceType": "textbook",
    "sourceSubparts": [],
    "question": "State Boyle’s law and describe its graphs.",
    "answer": "For fixed amount and temperature, $PV=k$ or $P_1V_1=P_2V_2$. $P$ against $V$ is a hyperbola; $P$ against $1/V$ is a straight line through the origin."
  },
  {
    "category": "Gases · short answer",
    "sourceId": "gas-short-03",
    "sourceType": "textbook",
    "sourceSubparts": [],
    "question": "State Charles’s law and describe the volume–temperature graph.",
    "answer": "At fixed amount and pressure, $V/T=k$ using kelvin. The $V$–$T(K)$ graph is linear through the origin; extrapolating Celsius temperature gives about −273.15 °C."
  },
  {
    "category": "Gases · short answer",
    "sourceId": "gas-short-04",
    "sourceType": "textbook",
    "sourceSubparts": [],
    "question": "State Dalton’s law and give two applications.",
    "answer": "For non-reacting gases, $P_T=\\sum_i P_i$ and $P_i=x_iP_T$. Applications: calculate dry-gas pressure for gas collected over water; find one gas’s partial pressure in a mixture."
  },
  {
    "category": "Gases · short answer",
    "sourceId": "gas-short-06",
    "sourceType": "textbook",
    "sourceSubparts": [
      "a",
      "b"
    ],
    "question": "Differentiate between: **(a)** diffusion and effusion; **(b)** a real gas and an ideal gas.",
    "answer": "**(a)** Diffusion is the spontaneous spreading and mixing of particles; effusion is the escape of gas through a tiny opening. Both rates depend on molar mass under comparable conditions. **(b)** An ideal gas is a model with negligible molecular volume and no intermolecular attraction, obeying $PV=nRT$ at all conditions. Real gas molecules have finite volume and attractions, so real gases depart from the model, especially at high pressure and low temperature."
  },
  {
    "category": "Gases · short answer",
    "sourceType": "supplementary",
    "question": "Explain why a hot-air balloon rises and why ammonia diffuses faster than oxygen.",
    "answer": "Heating balloon air makes it less dense than surrounding air at similar pressure, so buoyancy lifts it. NH₃ has lower molar mass than O₂; Graham’s law predicts faster diffusion."
  },
  {
    "category": "Gases · short answer",
    "sourceType": "supplementary",
    "question": "Why does gas volume decrease with pressure? Does it reach zero at infinite pressure?",
    "answer": "Compression places particles in less space and increases wall collision frequency. Real gases liquefy or solidify and have finite particle volume; zero volume is not physically reached."
  },
  {
    "category": "Gases · short answer",
    "sourceType": "supplementary",
    "question": "Why can bicycle tyres be more likely to fail in summer?",
    "answer": "At nearly fixed volume, heating raises gas temperature and pressure approximately in proportion to kelvin temperature. Higher pressure increases stress on a damaged tyre."
  },
  {
    "category": "Gases · short answer",
    "sourceType": "supplementary",
    "question": "Using Boyle’s law, Charles’s law, and Avogadro’s law, derive the ideal gas equation and state its significance.",
    "answer": "At fixed amount and temperature, Boyle’s law gives $V\\propto1/P$. At fixed amount and pressure, Charles’s law gives $V\\propto T$. Avogadro’s law gives $V\\propto n$ at fixed temperature and pressure. Combining them, $V\\propto nT/P$, so $PV=nRT$, where $R$ is the universal gas constant. This equation relates pressure, volume, amount and temperature for an ideal gas and is used to calculate any one when the other state variables are known."
  },
  {
    "category": "Gases · short answer",
    "sourceId": "gas-short-16",
    "sourceType": "textbook",
    "sourceSubparts": [],
    "question": "Derive the ideal gas equation from Boyle’s, Charles’s and Avogadro’s laws.",
    "answer": "At fixed $n,T$, Boyle gives $V\\propto1/P$; at fixed $n,P$, Charles gives $V\\propto T$; Avogadro gives $V\\propto n$. Thus $V\\propto nT/P$, so $PV=nRT$. $R$ is the universal gas constant."
  },
  {
    "category": "Liquids · short answer",
    "sourceId": "liquid-short-11",
    "sourceType": "textbook",
    "sourceSubparts": [],
    "question": "Define evaporation and vapour pressure. How do temperature and intermolecular attraction affect evaporation?",
    "answer": "Evaporation is escape of molecules from a liquid surface below boiling. Vapour pressure is equilibrium pressure of vapour above its liquid. Higher temperature increases the energetic surface fraction; stronger attractions reduce evaporation."
  },
  {
    "category": "Liquids · short answer",
    "sourceId": "liquid-short-12",
    "sourceType": "textbook",
    "sourceSubparts": [
      "a",
      "b"
    ],
    "question": "Boiling point depends on the nature of a liquid and atmospheric pressure. **(a)** Define the boiling point of a liquid. **(b)** Explain how intermolecular attraction and atmospheric pressure affect it.",
    "answer": "**(a)** The boiling point is the temperature at which a liquid’s vapour pressure equals the external pressure. **(b)** Stronger intermolecular attractions generally raise the boiling point because more energy is needed for molecules to escape. Increasing external pressure raises the boiling temperature; lowering pressure lowers it."
  },
  {
    "category": "Liquids · short answer",
    "sourceId": "liquid-short-13",
    "sourceType": "textbook",
    "sourceSubparts": [
      "a",
      "b",
      "c"
    ],
    "question": "**(a)** Define surface tension. **(b)** Explain how intermolecular attraction affects it. **(c)** Give two applications of surface tension.",
    "answer": "**(a)** Surface tension is surface energy per unit area or force per unit length; its SI unit is N m⁻¹ (equivalently J m⁻²). **(b)** Stronger cohesion generally produces greater surface tension. **(c)** Examples include formation of drops and capillary action; soaps lower surface tension to improve wetting."
  },
  {
    "category": "Liquids · short answer",
    "sourceType": "supplementary",
    "question": "Explain why water drops from the same capillary are larger than alcohol drops, and why ether is difficult to transfer through glass tubing.",
    "answer": "Water has greater surface tension than alcohol, so a larger drop can remain attached before detaching. Ether has weak attraction to glass and evaporates readily, making controlled transfer through glass tubing difficult."
  },
  {
    "category": "Liquids · short answer",
    "sourceType": "supplementary",
    "question": "Why may glycerine be used in skin-care products, and why can a liquid-crystalline phase be more viscous than its isotropic liquid?",
    "answer": "Glycerine is viscous and hygroscopic, helping retain moisture. Partial orientational or layered order in a liquid crystal can resist flow more than the disordered isotropic liquid."
  },
  {
    "category": "Liquids · short answer",
    "sourceId": "liquid-short-14",
    "sourceType": "textbook",
    "sourceSubparts": [
      "a",
      "b",
      "c"
    ],
    "question": "Differentiate: **(a)** evaporation and boiling; **(b)** surface tension and viscosity; **(c)** vapour pressure and atmospheric pressure.",
    "answer": "**(a)** Evaporation occurs at the surface below boiling and can occur at many temperatures; boiling occurs throughout a liquid when vapour pressure equals external pressure. **(b)** Surface tension resists increasing surface area; viscosity resists flow. **(c)** Vapour pressure is the pressure of a liquid’s vapour at equilibrium; atmospheric pressure is exerted by the surrounding air."
  },
  {
    "category": "Liquids · short answer",
    "sourceId": "liquid-short-15",
    "sourceType": "textbook",
    "sourceSubparts": [
      "a",
      "b",
      "c",
      "d",
      "e",
      "f",
      "g"
    ],
    "question": "Give reasons: **(a)** water boils at a lower temperature in Archaizer than Bharatpur; **(b)** liquid drops are spherical; **(c)** water forms a concave meniscus on glass; **(d)** water drops are larger than alcohol drops from the same tube; **(e)** ether is difficult to transfer using a glass tube; **(f)** glycerine is used in skin care; **(g)** a liquid-crystal phase may be more viscous than the isotropic liquid.",
    "answer": "**(a)** Archaizer’s higher altitude means lower atmospheric pressure, so water reaches vapour-pressure equality at a lower temperature. **(b)** Cohesion minimises drop surface area. **(c)** Water adheres to clean glass more strongly than water molecules cohere, making a concave meniscus. **(d)** Water’s surface tension is greater, so a larger drop remains attached before detaching. **(e)** Ether wets glass poorly and is volatile, so it does not transfer as steadily. **(f)** Glycerine is viscous and hygroscopic, helping retain moisture. **(g)** Partial molecular alignment/order can resist flow more than the isotropic liquid."
  },
  {
    "category": "Liquids · short answer",
    "sourceId": "liquid-short-16",
    "sourceType": "textbook",
    "sourceSubparts": [
      "a",
      "b",
      "c"
    ],
    "sourceFigureId": "liquid-crystal-phases",
    "question": "A figure shows molecular alignment A, B and C at different temperatures in liquid-crystal samples. **(a)** Which is not a liquid-crystal phase? **(b)** Identify the lowest-temperature phase. **(c)** Which is most viscous and why?",
    "answer": "The figure identifies A as smectic, B as nematic, and C as the isotropic liquid. **(a)** C is not a liquid-crystal phase because it lacks the partial molecular order of the nematic and smectic phases. **(b)** A (smectic) is the lowest-temperature phase shown; its layered order is greatest. **(c)** A is expected to be most viscous because its ordered layers restrict molecular flow."
  },
  {
    "category": "Liquids · short answer",
    "sourceType": "supplementary",
    "question": "Why is water’s boiling point lower at Archaizer than Bharatpur? Why are drops spherical and water meniscus concave?",
    "answer": "Archaizer is higher in altitude, so external pressure is lower and boiling occurs at lower temperature. Cohesion minimises drop surface area. Water adheres to clean glass, producing a concave meniscus."
  },
  {
    "category": "Liquids · long answer",
    "sourceId": "liquid-long-17",
    "sourceType": "textbook",
    "sourceSubparts": [
      "a",
      "b",
      "c",
      "d",
      "e"
    ],
    "question": "LCDs are used in electronic devices because of liquid crystals. **(a)** Define a liquid crystal. **(b)** Compare liquid crystals with ordinary solids and liquids. **(c)** State properties useful in technology. **(d)** Explain an LCD’s advantages over a CRT. **(e)** Name liquid-crystal phases and explain their response to external stimuli.",
    "answer": "**(a)** A liquid crystal is a mesophase that flows while retaining partial molecular order. **(b)** Unlike an ordinary liquid it has orientational or layered order; unlike a crystal it can flow. **(c)** Its optical anisotropy can be changed by temperature or an electric field, allowing controlled light transmission. **(d)** Compared with CRTs, LCDs are thin, light, and use less power. **(e)** Nematic, smectic, and cholesteric phases have different degrees and patterns of order; external fields reorient molecules and change optical response."
  },
  {
    "category": "Liquids · long answer",
    "sourceId": "liquid-long-18",
    "sourceType": "textbook",
    "sourceSubparts": [
      "a",
      "b",
      "c"
    ],
    "sourceFigureId": "liquid-vapour-pressure-graph",
    "question": "The source gives a vapour-pressure versus temperature graph for liquids A, B, and C. **(a)** Define vapour pressure and explain how bonding affects it. **(b)** Identify from the graph the liquid with the fastest evaporation and the highest boiling point. **(c)** At an external pressure of 300 mmHg, identify which liquid boils first and explain why.",
    "answer": "**(a)** Vapour pressure is the pressure exerted by vapour in equilibrium with its liquid at a given temperature. Stronger intermolecular bonding generally lowers vapour pressure. **(b)** At the same temperature, A has the highest vapour pressure and fastest evaporation. C reaches 760 mmHg at the highest temperature, so it has the highest normal boiling point. **(c)** At 300 mmHg, A reaches the required vapour pressure at the lowest temperature and boils first."
  },
  {
    "category": "Liquids · long answer",
    "sourceType": "supplementary",
    "question": "Compare the boiling points and surface tensions of water (100 °C, 7.3×10⁻² J m⁻²), ethanol (78 °C, 2.3×10⁻² J m⁻²), and propanol (97 °C, 2.4×10⁻² J m⁻²).",
    "answer": "Water has the highest boiling point because hydrogen bonding creates strong cohesion. Its surface tension is also highest, so it forms the largest drop from the same capillary. Ethanol has the lowest boiling point and boils first in a pressure cooker at the same pressure. The given J m⁻² values equal N m⁻¹."
  },
  {
    "category": "Liquids · long answer",
    "sourceType": "supplementary",
    "question": "Describe the viscosity experiment in which a marble falls through water, ether and glycerol; state the expected order and uses of viscosity.",
    "answer": "For equal conditions, the marble falls fastest through the least viscous liquid and slowest through the most viscous one; glycerol is most viscous and ether least viscous, with water between them. Viscosity is resistance to flow and usually decreases as liquid temperature rises. It is useful in selecting lubricants and controlling flow in paints, syrups or hydraulic fluids."
  },
  {
    "category": "Solids · short answer",
    "sourceId": "solid-short-01",
    "sourceType": "textbook",
    "sourceSubparts": [
      "a",
      "b",
      "c"
    ],
    "question": "Give reasons: **(a)** anhydrous copper sulfate changes colour after exposure to moisture; **(b)** calcium chloride is used as a desiccant; **(c)** caustic-soda pellets change shape after exposure to air.",
    "answer": "**(a)** White anhydrous CuSO₄ absorbs water and forms blue CuSO₄·5H₂O. **(b)** CaCl₂ absorbs moisture from air, so it acts as a desiccant. **(c)** NaOH pellets are deliquescent: they absorb enough water to form a solution, causing the pellets to change shape."
  },
  {
    "category": "Solids · short answer",
    "sourceId": "solid-short-02",
    "sourceType": "textbook",
    "sourceSubparts": [
      "a",
      "b",
      "c",
      "d"
    ],
    "question": "Differentiate: **(a)** a crystal and crystallisation; **(b)** a hygroscopic substance and a hydrated salt; **(c)** deliquescent and hygroscopic substances; **(d)** a crystal lattice and a unit cell.",
    "answer": "**(a)** A crystal is a solid with an ordered structure; crystallisation is the process of forming crystals. **(b)** A hygroscopic substance absorbs moisture from air; a hydrated salt contains water in a definite formula ratio. **(c)** A hygroscopic material absorbs moisture; a deliquescent solid absorbs enough to dissolve in it. **(d)** A crystal lattice is the repeating three-dimensional arrangement; a unit cell is the smallest repeating building block used to generate it."
  },
  {
    "category": "Solids · short answer",
    "sourceId": "solid-short-03",
    "sourceType": "textbook",
    "sourceSubparts": [
      "a",
      "b",
      "c"
    ],
    "question": "On the basis of particle arrangement, solids are classified as crystalline and amorphous. **(a)** Define and distinguish them. **(b)** Give examples of each. **(c)** For an electronic device, which type would you choose and why?",
    "answer": "**(a)** Crystalline solids have long-range order and a definite melting point; amorphous solids lack long-range order and soften over a range. **(b)** Examples: crystalline NaCl or quartz; amorphous glass or rubber. **(c)** The choice depends on the electronic device: crystalline silicon is preferred for many semiconductor components because its ordered lattice supports controlled electronic properties, while amorphous silicon is useful for some large-area thin-film devices."
  },
  {
    "category": "Solids · short answer",
    "sourceId": "solid-short-07",
    "sourceType": "textbook",
    "sourceSubparts": [
      "a",
      "b",
      "c",
      "d"
    ],
    "question": "A 250 g sample of copper sulfate pentahydrate, CuSO₄·5H₂O, leaves 160 g of salt after heating. **(a)** Why is CuSO₄·5H₂O efflorescent? **(b)** Explain the mass loss. **(c)** State and explain the colour change. **(d)** Calculate the percentage of water of crystallisation in the original sample.",
    "answer": "**(a)** A hydrate that loses water of crystallisation to air is efflorescent; CuSO₄·5H₂O exhibits this behaviour under suitable conditions. **(b)** Heating drives off water of crystallisation, leaving anhydrous salt. **(c)** Blue CuSO₄·5H₂O becomes white CuSO₄ because the copper(II) ion’s hydration environment changes. **(d) Given:** initial hydrate mass $=250$ g; residue $=160$ g. Water lost $=250-160=90$ g. Percentage water $=(90/250)\\times100=36.0\\%$. Check: 160 g salt + 90 g water = 250 g initial sample."
  },
  {
    "category": "Solids · short answer",
    "sourceId": "solid-short-06",
    "sourceType": "textbook",
    "sourceSubparts": [
      "a",
      "b",
      "c"
    ],
    "question": "**(a)** Define crystal and crystallisation. **(b)** Name the two main stages of crystallisation. **(c)** Explain how crystallisation purifies a soluble solid and the type of mixture it can separate.",
    "answer": "**(a)** A crystal is an ordered solid; crystallisation is formation of crystals from a solution or melt. **(b)** The two main stages are nucleation and crystal growth. **(c)** During controlled crystallisation, the desired soluble substance forms crystals while many impurities remain in solution; filtration separates the crystals. It is useful for separating a dissolved solid from a solution or soluble mixture when solubilities differ."
  },
  {
    "category": "Solids · short answer",
    "sourceType": "supplementary",
    "question": "Crystal lattices are made up of unit cells. The figure shows two unit cells. **(a)** Define a unit cell. **(b)** Name each shown unit cell and explain the name. **(c)** Explain how crystal-structure knowledge helps develop new materials.",
    "answer": "A crystal lattice is a periodic 3D arrangement of lattice points. A unit cell is its repeating building block. Simple cubic has lattice points at corners; BCC adds a point at the body centre; FCC adds a point at the centre of each face. A cubic cell has equal edges and all angles 90°."
  },
  {
    "category": "Solids · long answer",
    "sourceType": "supplementary",
    "question": "Why is crystal-structure knowledge useful when developing materials?",
    "answer": "Unit-cell geometry and lattice arrangement help relate composition and atomic packing to density, mechanical strength, cleavage, conductivity, optical response and defects. Researchers can select or engineer structures for the target use; actual performance also depends on bonding, defects, processing and composition."
  },
  {
    "category": "Gases · short answer",
    "sourceId": "gas-short-12",
    "sourceType": "textbook",
    "sourceSubparts": [
      "a",
      "b",
      "c",
      "d",
      "e"
    ],
    "question": "A gaseous mixture contains 11.0 g of carbon dioxide and 48.0 g of oxygen in a 222.4 L container at 273 °C. **(a)** Calculate the moles of each gas. **(b)** Find the total moles. **(c)** Find each mole fraction. **(d)** Calculate each partial pressure. **(e)** Find the total pressure.",
    "answer": String.raw`**Given:** $m_{\mathrm{CO_2}}=11.0\ \mathrm{g}$, $m_{\mathrm{O_2}}=48.0\ \mathrm{g}$, $V=222.4\ \mathrm{L}$, and the stated temperature is $273\ ^\circ\mathrm{C}$, so $T=546.15\ \mathrm{K}$. Use $M(\mathrm{CO_2})=44.01\ \mathrm{g\,mol^{-1}}$, $M(\mathrm{O_2})=32.00\ \mathrm{g\,mol^{-1}}$, and $R=0.082057\ \mathrm{L\,atm\,mol^{-1}\,K^{-1}}$.

**(a) Moles of each gas**
$$n_{\mathrm{CO_2}}=\frac{11.0\ \mathrm{g}}{44.01\ \mathrm{g\,mol^{-1}}}=0.250\ \mathrm{mol},\qquad n_{\mathrm{O_2}}=\frac{48.0\ \mathrm{g}}{32.00\ \mathrm{g\,mol^{-1}}}=1.50\ \mathrm{mol}$$

**(b) Total moles**
$$n_T=0.250+1.50=1.75\ \mathrm{mol}$$

**(c) Mole fractions**
$$x_{\mathrm{CO_2}}=\frac{0.250}{1.75}=0.1429,\qquad x_{\mathrm{O_2}}=\frac{1.50}{1.75}=0.8571$$

**(d) Partial pressures**
First find the total pressure from the ideal-gas equation:
$$P_T=\frac{n_TRT}{V}=\frac{(1.75\ \mathrm{mol})(0.082057\ \mathrm{L\,atm\,mol^{-1}\,K^{-1}})(546.15\ \mathrm{K})}{222.4\ \mathrm{L}}=0.3526\ \mathrm{atm}$$
Then apply Dalton’s law, $P_i=x_iP_T$:
$$P_{\mathrm{CO_2}}=(0.1429)(0.3526\ \mathrm{atm})=0.0504\ \mathrm{atm},\qquad P_{\mathrm{O_2}}=(0.8571)(0.3526\ \mathrm{atm})=0.3022\ \mathrm{atm}$$

**(e) Total pressure and check**
$$P_T=P_{\mathrm{CO_2}}+P_{\mathrm{O_2}}\approx0.0504+0.3022=0.3526\ \mathrm{atm}\approx0.353\ \mathrm{atm}$$
This agrees with the ideal-gas result within rounding.`
  },
  {
    "category": "Gases · short answer",
    "sourceId": "gas-short-14",
    "sourceType": "textbook",
    "sourceSubparts": [
      "a",
      "b"
    ],
    "sourceFigureId": "gas-wet-oxygen-collection",
    "question": "Moist oxygen has a volume of 15 mL at 25 °C and total pressure 645 mmHg. The water-vapour pressure at 25 °C is 23.76 mmHg. **(a)** Find the oxygen volume at STP (0 °C and 760 mmHg). **(b)** Calculate the dry oxygen pressure.",
    "answer": String.raw`**Given:** $V_1=15.0\ \mathrm{mL}$, $P_T=645\ \mathrm{mmHg}$, $P_{\mathrm{H_2O}}=23.76\ \mathrm{mmHg}$, and $T_1=25+273.15=298.15\ \mathrm{K}$. At STP, $T_2=273.15\ \mathrm{K}$ and $P_2=760\ \mathrm{mmHg}$.

**(a) Volume at STP**
The collected sample is wet, so first remove the water-vapour contribution using Dalton’s law:
$$P_{\mathrm{O_2}}=P_T-P_{\mathrm{H_2O}}=645-23.76=621.24\ \mathrm{mmHg}$$
The amount of dry oxygen is fixed during the change of state. Rearranging the combined gas law gives:
$$V_2=\frac{P_1V_1T_2}{P_2T_1}=\frac{(621.24\ \mathrm{mmHg})(15.0\ \mathrm{mL})(273.15\ \mathrm{K})}{(760\ \mathrm{mmHg})(298.15\ \mathrm{K})}=11.23\ \mathrm{mL}\approx11.2\ \mathrm{mL}$$

**(b) Dry pressure and check**
$$P_{\mathrm{O_2}}=621.24\ \mathrm{mmHg}$$
It is less than the measured total because water vapour also contributes pressure. The lower STP temperature and pressure-adjusted sample state give a smaller volume than 15.0 mL.`
  },
  {
    "category": "Solids · short answer",
    "sourceId": "solid-short-04",
    "sourceType": "textbook",
    "sourceSubparts": [
      "a",
      "b",
      "c",
      "d"
    ],
    "sourceFigureId": "solid-copper-sulfate-hydration",
    "question": "A figure shows two forms of copper sulfate, A and B, that transform through processes x and y. **(a)** Define hygroscopic and efflorescent, and identify A and B. **(b)** Name x and y and write the equations. **(c)** Explain the different colours. **(d)** Explain why laboratories must distinguish efflorescent, deliquescent, and hygroscopic materials.",
    "answer": "**(a)** A is blue CuSO₄·5H₂O; B is white anhydrous CuSO₄. A hygroscopic substance absorbs water vapour from air; an efflorescent hydrate loses water of crystallisation to air. **(b)** Arrow x (A→B) represents dehydration, $CuSO_4·5H_2O(s)→CuSO_4(s)+5H_2O(g)$. Arrow y (B→A) represents hydration, $CuSO_4(s)+5H_2O(l)→CuSO_4·5H_2O(s)$. **(c)** Hydrated and anhydrous copper(II) ions have different coordination environments, producing different colours. **(d)** These moisture behaviours can change sample mass, composition, concentration, and physical state, so storage and weighing conditions must be chosen accordingly. Heating-induced water loss alone is dehydration; efflorescence specifically refers to water loss to air."
  },
  {
    "category": "Solids · short answer",
    "sourceId": "solid-short-05",
    "sourceType": "textbook",
    "sourceSubparts": [],
    "question": "Discuss environmental implications of efflorescent, deliquescent, and hygroscopic solids. How can these behaviours affect their storage, transportation, or use in different climates?",
    "answer": "Efflorescent hydrates lose water in dry air, changing mass and composition. Hygroscopic solids absorb water, which can alter concentration or make a reagent clump. Deliquescent solids absorb enough atmospheric moisture to form a solution, so they may liquefy or leak. Humid climates increase moisture uptake; dry climates can promote water loss. Use moisture-barrier packaging, desiccants where appropriate, sealed containers, and suitable labels; choose storage based on the material’s behaviour."
  }
];
