import { ImportantQuestion } from '../types';

/**
 * Basic (Grades 6–8) and Grade 9 High-Yield Examination Questions
 * Conforming strictly to ImportantQuestion in shared/types.ts
 */
export const BASIC_SECONDARY_IMPORTANT_QUESTIONS: ImportantQuestion[] = [
  // ==========================================
  // GRADE 8 BLE SCIENCE: THREE CLASSES OF LEVERS
  // ==========================================
  {
    id: 'imp-g8-sci-01',
    subjectId: 'g8-sci',
    chapterId: 'g8-sci-c02',
    grade: '8',
    category: 'exam_style',
    frequencyLabel: 'Compulsory 6-Mark Question in BLE Municipality Board Examination',
    importanceRating: 5,
    defensibleBasis: 'Grade 8 BLE Specification Grid: Classification of Levers, Mechanical Advantage, and Efficiency.',
    questionText:
      'What is a simple machine? Differentiate between First Class, Second Class, and Third Class Levers on the basis of the relative positions of Fulcrum (F), Load (L), and Effort (E). Give two common everyday examples of each class and explain which class of lever always has a Mechanical Advantage (MA) greater than 1.',
    marks: 6,
    solutionSummary:
      'Define simple machine. Explain position of F, L, E in 1st, 2nd, and 3rd class levers with examples. State why 2nd class levers always have MA > 1.',
    fullVerifiedAnswer:
      '**1. Definition of Simple Machine:**\n' +
      'A simple machine is a mechanical device that makes work easier, faster, and more convenient by multiplying applied effort or changing the direction of force.\n\n' +
      '**2. Three Classes of Levers:**\n' +
      '- **First Class Lever:** The Fulcrum (F) is located between the Load (L) and the Effort (E). Examples: Scissors, See-saw, Crowbar. MA can be greater than, equal to, or less than 1.\n' +
      '- **Second Class Lever:** The Load (L) is located between the Fulcrum (F) and the Effort (E). Examples: Wheelbarrow, Nutcracker, Lemon squeezer. The effort arm is always longer than the load arm, so its Mechanical Advantage is ALWAYS GREATER THAN 1 (MA > 1).\n' +
      '- **Third Class Lever:** The Effort (E) is located between the Fulcrum (F) and the Load (L). Examples: Fire tongs, Tweezers, Human forearm. The effort arm is shorter than the load arm, so its Mechanical Advantage is ALWAYS LESS THAN 1 (MA < 1), serving as a speed multiplier.\n\n' +
      '**3. Reason why Second Class Lever always has MA > 1:**\n' +
      'By the principle of moments, $\\text{MA} = \\frac{\\text{Effort Arm}}{\\text{Load Arm}}$. Since the load lies between the fulcrum and effort, the effort arm ($d_E$) is the full length and is always greater than the load arm ($d_L$). Therefore, $\\text{MA} = \\frac{d_E}{d_L} > 1$.',
    keyPointsNeededForFullMarks: [
      'Definition of simple machine',
      'Positions of F, L, E for all three classes',
      'Two valid everyday examples for each class',
      'Mathematical proof that Second Class levers have MA > 1',
    ],
    sourceReferences: [
      {
        name: 'BLE Grade 8 Curriculum Specification Grid Ref 11102',
        url: 'http://lib.moecdc.gov.np/elibrary/pages/download.php?direct=1&noattach=true&ref=11102&ext=pdf&k=',
        retrievedAt: '2026-10-23',
        license: 'public_curriculum',
      },
    ],
    status: 'verified',
  },

  // ==========================================
  // GRADE 9 MATHEMATICS: COMPOUND DEPRECIATION & VAT
  // ==========================================
  {
    id: 'imp-g9-cmath-01',
    subjectId: 'g9-cmath',
    chapterId: 'g9-cmath-c01',
    grade: '9',
    category: 'exam_style',
    frequencyLabel: 'High-Frequency 5-Mark Question in Grade 9 Annual Examination',
    importanceRating: 5,
    defensibleBasis: 'Grade 9 Mathematics Specification Table: Compound Depreciation and Taxation.',
    questionText:
      'A delivery van was purchased for Rs. 2,500,000 in Kathmandu. Its value depreciates at a compound rate of 10% per annum for the first 2 years and 15% per annum for the third year. Calculate the depreciated book value of the van at the end of 3 years. If the owner then sells it with 13% VAT, find the total selling price including VAT.',
    marks: 5,
    solutionSummary:
      'Compute diminishing value after 2 years at 10% (Rs. 2,025,000) and third year at 15% (Rs. 1,721,250). Add 13% VAT to find final price Rs. 1,945,012.50.',
    fullVerifiedAnswer:
      '**1. Depreciation Calculation:**\n' +
      'Initial cost $V_0 = \\text{Rs. } 2,500,000$.\n' +
      'Rate for first 2 years $R_1 = 10\\%$.\n' +
      'Rate for third year $R_2 = 15\\%$.\n' +
      'Value after 2 years:\n' +
      '$$V_2 = V_0 \\left(1 - \\frac{R_1}{100}\\right)^2 = 2,500,000 \\times (0.90)^2 = 2,500,000 \\times 0.81 = \\text{Rs. } 2,025,000$$\n' +
      'Value after 3 years:\n' +
      '$$V_3 = V_2 \\left(1 - \\frac{R_2}{100}\\right) = 2,025,000 \\times (0.85) = \\text{Rs. } 1,721,250$$\n\n' +
      '**2. VAT Calculation:**\n' +
      '$$\\text{VAT Amount} = 13\\% \\text{ of } 1,721,250 = 0.13 \\times 1,721,250 = \\text{Rs. } 223,762.50$$\n' +
      '$$\\text{Total Selling Price with VAT} = 1,721,250 + 223,762.50 = \\text{Rs. } 1,945,012.50$$.',
    keyPointsNeededForFullMarks: [
      'Compound depreciation formula with variable rates',
      'Value at end of 2 years (Rs. 2,025,000)',
      'Value at end of 3 years (Rs. 1,721,250)',
      '13% VAT calculation and total price',
    ],
    sourceReferences: [
      {
        name: 'CDC Grade 9 Compulsory Mathematics Textbook',
        url: 'https://www.hupen.com.np/files/Class-9-Book-Compulsory-Math_1754408454.pdf',
        retrievedAt: '2026-10-23',
        license: 'public_curriculum',
      },
    ],
    status: 'verified',
  },

  // ==========================================
  // GRADE 9 CONSTRUCTION TECHNOLOGY (REF 3804): BRICK MANUFACTURING & TESTING
  // ==========================================
  {
    id: 'imp-g9-construct-01',
    subjectId: 'g9-construct',
    chapterId: 'g9-construct-c01',
    grade: '9',
    category: 'exam_style',
    frequencyLabel: 'Compulsory 7-Mark Long Question in Technical Stream Annual Examination',
    importanceRating: 5,
    defensibleBasis: 'CDC Ref 3804 Specification Chart: Unit 1 Building Materials (Bricks and Cement).',
    questionText:
      'Describe the four major stages involved in the manufacture of clay bricks: (a) Preparation of clay, (b) Moulding, (c) Drying, and (d) Burning in kilns (Clamp vs Hoffman/Bull trench kiln). What are the five distinctive characteristics of a first-class brick according to Nepal Standard specifications?',
    marks: 7,
    solutionSummary:
      'Explain preparation of clay, hand/machine moulding, natural drying, and kiln burning. List 5 characteristics of first-class bricks including compressive strength >= 10.5 N/mm2 and water absorption <= 20%.',
    fullVerifiedAnswer:
      '**1. Four Major Stages of Brick Manufacturing (CDC Ref 3804):**\n\n' +
      '**(a) Preparation of Clay (Earth):**\n' +
      '- *Unsoiling:* Top layer of 200 mm soil containing vegetation is removed.\n' +
      '- *Digging and Weathering:* Clay is dug out, heaped, and exposed to weather for softening.\n' +
      '- *Blending and Tempering:* Ingredients (silica, alumina, lime) are mixed with water in a pug mill to create a homogeneous, plastic dough.\n\n' +
      '**(b) Moulding:**\n' +
      '- *Hand Moulding:* Conducted on ground or moulding table using wooden/steel moulds dusted with fine sand.\n' +
      '- *Machine Moulding:* Used for mass production using plastic clay or dry press processes.\n\n' +
      '**(c) Drying:**\n' +
      '- Green bricks are air-dried in hacks for 3 to 8 days to remove free moisture, preventing cracking during burning.\n\n' +
      '**(d) Burning:**\n' +
      '- Bricks are burned at 900°C–1100°C in continuous kilns (Bull\'s Trench Kiln or Hoffman\'s Kiln) to fuse silica and alumina into strong ceramic bonds.\n\n' +
      '**2. Five Characteristics of First-Class Bricks (Nepal Standard):**\n' +
      '1. **Uniform Shape & Color:** Sharp, straight edges, parallel faces, uniform deep red or copper color.\n' +
      '2. **Soundness:** Emits a clear metallic ringing sound when two bricks are struck against each other.\n' +
      '3. **Water Absorption:** Cold water absorption after 24 hours must not exceed 20% of its dry mass.\n' +
      '4. **Compressive Strength:** Minimum crushing strength must not be less than $10.5\\text{ N/mm}^2$ ($105\\text{ kg/cm}^2$).\n' +
      '5. **Hardness:** Leaves no scratch marks when fingernail is drawn across the surface.',
    keyPointsNeededForFullMarks: [
      'Four stages explained: Preparation (pug mill), Moulding, Drying, Burning (900-1100°C)',
      'Difference between clamp and continuous kilns',
      'Five first-class brick characteristics',
      'Crushing strength ≥ 10.5 N/mm² and water absorption ≤ 20%',
    ],
    sourceReferences: [
      {
        name: 'CDC Grade 9 Construction Technology (Ref 3804)',
        url: 'http://lib.moecdc.gov.np/elibrary/pages/download.php?direct=1&noattach=true&ref=3804&ext=pdf&k=',
        retrievedAt: '2026-10-23',
        license: 'public_curriculum',
      },
    ],
    status: 'verified',
  },

  // ==========================================
  // GRADE 8 BLE ENGLISH: HEALTH POSTER & CONDITIONAL TYPE II
  // ==========================================
  {
    id: 'imp-g8-eng-01',
    subjectId: 'g8-eng',
    chapterId: 'g8-eng-c05',
    grade: '8',
    category: 'exam_style',
    frequencyLabel: 'High-Yield 6-Mark Creative Writing Question in Municipality BLE Exam',
    importanceRating: 5,
    defensibleBasis: 'BLE CDC Ref 10501 Specification Grid: Unit 5 Posters & Advisory Writing.',
    questionText:
      'Design an attractive informative poster on "Say No to Junk Food: Embrace Healthy Eating Habits" for your school noticeboard. Include an eye-catching slogan, 3 do\'s, 3 don\'ts, and at least two Conditional Type II advisory statements. Mention the issuing authority at the bottom.',
    marks: 6,
    solutionSummary:
      'Design structured health poster with slogan, do\'s, don\'ts, Conditional Type II sentences ("If we ate healthy food, we would fall sick less often"), and issuer credit.',
    fullVerifiedAnswer:
      '```text\n' +
      '========================================================================\n' +
      '       CHOOSE HEALTH, CHOOSE LIFE: SAY NO TO JUNK FOOD!\n' +
      '========================================================================\n' +
      '  "Your body is a temple; fuel it with good health, not toxic junk!"\n\n' +
      '  DO\'S (EMBRACE HEALTHY HABITS):\n' +
      '  [✓] Eat fresh green vegetables, seasonal fruits, and lentils (dal-bhat-tarkari).\n' +
      '  [✓] Drink 2 to 3 liters of boiled or filtered clean water daily.\n' +
      '  [✓] Choose homemade wholesome snacks like roasted corn, soybeans, and nuts.\n\n' +
      '  DON\'TS (AVOID JUNK HAZARDS):\n' +
      '  [✗] Do NOT consume packaged potato chips, instant noodles, and sugary carbonated drinks.\n' +
      '  [✗] Do NOT skip breakfast before walking to school.\n' +
      '  [✗] Do NOT buy uncovered roadside street food exposed to dust and flies.\n\n' +
      '  HEALTH ADVISORY (CONDITIONAL TYPE II):\n' +
      '  * If we ate wholesome natural food, our bodies would develop stronger immunity.\n' +
      '  * If students avoided high-sugar snacks, they could concentrate much better in class.\n\n' +
      '  Issued in Public Interest by:\n' +
      '  Junior Red Cross Circle & Health Sanitation Club, School BLE Board\n' +
      '========================================================================\n' +
      '```',
    keyPointsNeededForFullMarks: [
      'Catchy headline and slogan',
      'Three actionable Do\'s (whole foods, clean water, traditional snacks)',
      'Three actionable Don\'ts (processed chips, carbonated sodas, unhygienic street food)',
      'Two correct Conditional Type II sentences using "If + V2 ..., would/could + V1"',
      'Issuing authority/club signature at bottom',
    ],
    sourceReferences: [
      {
        name: 'CDC Grade 8 English Curriculum (Ref 10501)',
        url: 'http://lib.moecdc.gov.np/elibrary/pages/download.php?direct=1&noattach=true&ref=10501&ext=pdf&k=',
        retrievedAt: '2026-10-23',
        license: 'public_curriculum',
      },
    ],
    status: 'verified',
  },
];
