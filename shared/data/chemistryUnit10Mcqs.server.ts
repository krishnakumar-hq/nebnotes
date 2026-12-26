import type { ChemistryUnit10Mcq } from './chemistryUnit10Learning';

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
export type ChemistryUnit10Bank = typeof CHEMISTRY_UNIT10_MCQS;
