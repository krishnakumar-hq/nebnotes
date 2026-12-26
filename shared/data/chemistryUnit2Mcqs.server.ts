import type { Unit2Mcq } from './chemistryUnit2Learning';

export const CHEMISTRY_UNIT2_MCQS: Unit2Mcq[] = [
 {number:1,question:'Two oxides contain 27.6% and 30.0% oxygen. If the first is M₃O₄, the second is:',choices:['M₂O₃','MO','M₃O₂','M₂O'],answer:0,explanation:'For the first oxide M mass:O mass=72.4:27.6. For the second 70:30. Combining oxygen masses for fixed M gives a ratio consistent with M₂O₃.'},
 {number:2,question:'One mole contains:',choices:['Exactly 6.02214076×10²³ specified entities','12 g of every substance','6.022×10²³ grams','One gram-molecule only'],answer:0,explanation:'Modern SI fixes the Avogadro constant exactly; the entity must be specified.'},
 {number:3,question:'0.5 mol O₂ contains how many moles of O atoms?',choices:['0.25','0.5','1.0','2.0'],answer:2,explanation:'Each O₂ molecule has two O atoms: 0.5×2=1.0 mol O atoms.'},
 {number:4,question:'88 g CO₂ contains approximately:',choices:['1.204×10²⁴ molecules','6.022×10²³ molecules','2.00×10²³ molecules','44 molecules'],answer:0,explanation:'n=88/44=2 mol; N=2Nₐ=1.2044×10²⁴.'},
 {number:5,question:'Approximately how many moles are in 1.8 mL water (density 1.0 g mL⁻¹)?',choices:['0.01','0.10','1.0','18'],answer:1,explanation:'Mass≈1.8g; n=1.8/18=0.10 mol.'},
 {number:6,question:'The limiting reactant is the one that:',choices:['Has the greatest initial mass','Is consumed first and limits maximum product','Has the largest coefficient','Always has the smallest molar mass','None of these'],answer:1,explanation:'It is consumed first and sets the theoretical product amount. (The supplied source choices omit this correct statement; “none” is retained as a diagnostic option.)'},
 {number:7,question:'x g of A (Ar=20) contains y atoms. How many atoms are in 2x g of B (Ar=40)?',choices:['y/2','y','2y','x'],answer:1,explanation:'For A, n=x/20. For B, n=2x/40=x/20, so both contain the same number y of atoms.'},
 {number:8,question:'At the same temperature and pressure, equal moles of O₂ and O₃ occupy volumes in the ratio:',choices:['2:3','3:2','1:1','1:3'],answer:2,explanation:'Avogadro’s law: equal moles of gas occupy equal volumes at the same T,P.'},
 {number:9,question:'Complete combustion of 0.5 mol CH₄ requires how much O₂?',choices:['0.25 mol','1.0 mol','0.5 mol','2.0 mol'],answer:1,explanation:'CH₄+2O₂→CO₂+2H₂O; 0.5×2=1.0 mol.'},
 {number:10,question:'4.8 g Mg reacts with excess acid. What volume H₂ forms at school STP?',choices:['2.24 L','8.96 L','4.48 L','22.4 L'],answer:2,explanation:'n(Mg)=4.8/24=0.20 mol; Mg:H₂=1:1; V=0.20×22.4=4.48 L.'},
 {number:11,question:'Theoretical yield is 12 g and actual yield is 9 g. Percentage yield is:',choices:['25%','60%','70%','75%'],answer:3,explanation:'9/12×100=75%.'},
 {number:12,question:'For 4A+6B→2C+3D, 16 mol A reacts with 18 mol B. How much D forms?',choices:['54 mol','48 mol','16 mol','9.5 mol','None of the listed options: 9 mol'],answer:4,explanation:'B limits: 18/6=3 reaction portions; D=3×3=9 mol. The supplied choices omit the correct answer; option (d), 9.5 mol, is not exact.'},
];
export type ChemistryUnit2Bank = typeof CHEMISTRY_UNIT2_MCQS;
