import { SolvedQuestion } from '../types';

/**
 * Grade 10 (SEE) Comprehensive Solved Questions Library
 * All solutions are 100% original, pedagogically structured, and NEB/CDC aligned.
 */
export const SEE_GRADE10_QUESTIONS: SolvedQuestion[] = [
  // -------------------------------------------------------------------------
  // 1. Compulsory Mathematics - Sets (3-Set Survey Problem)
  // -------------------------------------------------------------------------
  {
    id: 'q-g10-cmath-sets-01',
    chapterId: 'g10-cmath-c01',
    subjectId: 'g10-cmath',
    grade: '10',
    type: 'la',
    questionText:
      'In a survey of 120 students of Grade 10 in a school of Bhaktapur, 60 like tea, 50 like coffee, and 50 like milk. If 25 like tea and coffee, 20 like coffee and milk, 15 like tea and milk, and 10 like all three drinks:\n(a) Illustrate the above information in a Venn diagram.\n(b) How many students like at least one of the three drinks?\n(c) How many students do not like any of the three drinks?\n(d) How many students like milk only?',
    marks: 5,
    difficulty: 'medium',
    curriculumRef: 'CDC SEE Specification Grid Compulsory Math Unit 1 (Sets - 5 Marks)',
    isModelQuestion: true,
    pastExamYear: 2080,
    givenData: [
      'Total surveyed students: n(U) = 120',
      'Like Tea: n(T) = 60',
      'Like Coffee: n(C) = 50',
      'Like Milk: n(M) = 50',
      'Like Tea & Coffee: n(T ∩ C) = 25',
      'Like Coffee & Milk: n(C ∩ M) = 20',
      'Like Tea & Milk: n(T ∩ M) = 15',
      'Like all three: n(T ∩ C ∩ M) = 10',
    ],
    toCalculateOrProve: '(a) Venn diagram, (b) n(T ∪ C ∪ M), (c) n(T ∪ C ∪ M)\', (d) n_o(M)',
    relevantFormula:
      'n(T \\cup C \\cup M) = n(T) + n(C) + n(M) - n(T \\cap C) - n(C \\cap M) - n(T \\cap M) + n(T \\cap C \\cap M)',
    intermediateSteps: [
      'Step 1: Calculate the total union n(T ∪ C ∪ M) using the three-set inclusion-exclusion formula:',
      'n(T ∪ C ∪ M) = 60 + 50 + 50 - 25 - 20 - 15 + 10',
      'n(T ∪ C ∪ M) = 160 - 60 + 10 = 110',
      'Step 2: Find the number of students who do not like any drink (complement of union):',
      'n(T ∪ C ∪ M)\' = n(U) - n(T ∪ C ∪ M) = 120 - 110 = 10',
      'Step 3: Calculate the exclusive cardinality for milk only, n_o(M):',
      'n_o(M) = n(M) - n(T ∩ M) - n(C ∩ M) + n(T ∩ C ∩ M)',
      'n_o(M) = 50 - 15 - 20 + 10 = 25',
      'Step 4: Check Venn diagram regions: n_o(T) = 60 - 25 - 15 + 10 = 30; n_o(C) = 50 - 25 - 20 + 10 = 15; n_o(M) = 25.',
      'Intersection pairs: n_o(T ∩ C) = 25 - 10 = 15; n_o(C ∩ M) = 20 - 10 = 10; n_o(T ∩ M) = 15 - 10 = 5.',
      'Sum: 30 + 15 + 25 + 15 + 10 + 5 + 10 + 10 = 120 = n(U).',
    ],
    finalAnswer:
      '(b) 110 students like at least one drink; (c) 10 students like none; (d) 25 students like milk only.',
    conclusionOrNote:
      'In a 3-set Venn diagram, always place the innermost triple intersection 10 first, then subtract 10 from each pair intersection to get 15, 10, and 5.',
    diagramDescription:
      'Three intersecting circles labeled T, C, M within a bounding rectangle U=120. Central triple overlap = 10. Inner two-set regions = 15, 10, 5. Outer exclusive sectors = 30, 15, 25. Outside complement = 10.',
    status: 'verified',
    sourceReferences: [
      {
        name: 'CDC Grade 10 Compulsory Mathematics Textbook & SEE Model Sets',
        url: 'https://hupen.com.np/files/Class-10-Book-Compulsory-Math_1754404535.pdf',
        retrievedAt: '2026-10-23',
        license: 'public_curriculum',
      },
    ],
  },

  // -------------------------------------------------------------------------
  // 2. Compulsory Mathematics - Combined Solid Mensuration (Cone + Cylinder)
  // -------------------------------------------------------------------------
  {
    id: 'q-g10-cmath-mensuration-01',
    chapterId: 'g10-cmath-c05',
    subjectId: 'g10-cmath',
    grade: '10',
    type: 'numerical',
    questionText:
      'A tent is in the form of a cylinder of diameter 24 m and height 11 m, surmounted by a right circular cone of the same diameter and slant height 13 m.\n(a) Find the total surface area of the canvas required to make the tent.\n(b) If canvas costs Rs. 70 per square meter, find the total cost of canvas required.\n(c) Find the total volume of air contained inside the tent.',
    marks: 5,
    difficulty: 'hard',
    curriculumRef: 'CDC Compulsory Mathematics Unit 5 (Area and Volume Combined Solids)',
    isModelQuestion: true,
    pastExamYear: 2079,
    givenData: [
      'Diameter of cylinder and cone base: d = 24 m => Radius r = 12 m',
      'Height of cylinder: h_cyl = 11 m',
      'Slant height of cone: l = 13 m',
      'Cost per square meter: Rate = Rs. 70 / m²',
    ],
    toCalculateOrProve: '(a) Canvas TSA, (b) Total cost, (c) Enclosed volume V_total',
    relevantFormula:
      '\\text{TSA}_{canvas} = 2\\pi r h_{cyl} + \\pi r l, \\quad V = \\pi r^2 h_{cyl} + \\frac{1}{3}\\pi r^2 h_{cone}, \\quad h_{cone} = \\sqrt{l^2 - r^2}',
    intermediateSteps: [
      'Step 1: Calculate the vertical height of the conical roof:',
      'h_cone = √(l² - r²) = √(13² - 12²) = √(169 - 144) = √25 = 5 m',
      'Step 2: Calculate the surface area of canvas required (since the tent floor is not canvassed):',
      'Area of canvas = CSA of cylinder + CSA of cone',
      'Area = 2π·r·h_cyl + π·r·l = π·r (2·h_cyl + l)',
      'Area = (22/7) × 12 × [2(11) + 13] = (22/7) × 12 × [22 + 13] = (22/7) × 12 × 35',
      'Area = 22 × 12 × 5 = 1320 m²',
      'Step 3: Calculate the total cost of canvas:',
      'Total Cost = Area × Rate = 1320 m² × Rs. 70/m² = Rs. 92,400',
      'Step 4: Calculate the total volume of air inside the tent:',
      'V_total = Volume of cylinder + Volume of cone',
      'V_total = π·r²·h_cyl + (1/3)·π·r²·h_cone = π·r² [h_cyl + (1/3)h_cone]',
      'V_total = (22/7) × (12)² × [11 + (1/3)(5)] = (22/7) × 144 × [11 + 1.667] = (22/7) × 144 × (38/3)',
      'V_total = (22/7) × 48 × 38 = 40,128 / 7 ≈ 5,732.57 m³',
    ],
    finalAnswer:
      '(a) Canvas Area = 1,320 m²; (b) Total Cost = Rs. 92,400; (c) Total Volume = 5,732.57 m³',
    unit: 'm² and Rs. and m³',
    conclusionOrNote:
      'Remember that for a tent, the base area is never included in the canvas calculation because the ground is covered with floor mats or left as earth.',
    status: 'verified',
    sourceReferences: [
      {
        name: 'CDC Class 10 Compulsory Mathematics Book & Specification Grid',
        url: 'https://hupen.com.np/files/Class-10-Book-Compulsory-Math_1754404535.pdf',
        retrievedAt: '2026-10-23',
        license: 'public_curriculum',
      },
    ],
  },

  // -------------------------------------------------------------------------
  // 3. Compulsory Mathematics - Circle Geometry Theoretical Proof
  // -------------------------------------------------------------------------
  {
    id: 'q-g10-cmath-circle-01',
    chapterId: 'g10-cmath-c12',
    subjectId: 'g10-cmath',
    grade: '10',
    type: 'derivation',
    questionText:
      'Prove theoretically that the angle at the center of a circle is double the inscribed angle (circumference angle) subtended by the same arc.',
    marks: 4,
    difficulty: 'medium',
    curriculumRef: 'CDC Compulsory Mathematics Unit 12 (Circle Theorems - Compulsory 4 Marks)',
    isModelQuestion: true,
    pastExamYear: 2078,
    givenData: [
      'A circle with center O.',
      'Arc AB subtends central angle ∠AOB at the center and inscribed angle ∠ACB at the circumference.',
    ],
    toCalculateOrProve: 'To prove: ∠AOB = 2 ∠ACB',
    relevantFormula:
      'Exterior angle of a triangle equals the sum of two opposite interior angles; Base angles of an isosceles triangle are equal.',
    intermediateSteps: [
      'Construction: Join CO and produce it to point D outside the circle.',
      'Proof Step 1: In triangle AOC:',
      'OA = OC (radii of the same circle).',
      'Therefore, ∠OAC = ∠OCA (base angles of isosceles triangle AOC are equal).',
      'Proof Step 2: In triangle AOC, side CO is produced to D. Exterior angle ∠AOD equals the sum of two opposite interior angles:',
      '∠AOD = ∠OAC + ∠OCA = ∠OCA + ∠OCA = 2 ∠OCA  ... (Equation 1)',
      'Proof Step 3: Similarly, in triangle BOC:',
      'OB = OC (radii of the same circle).',
      'Therefore, ∠OBC = ∠OCB (base angles of isosceles triangle BOC).',
      'Exterior angle ∠BOD = ∠OBC + ∠OCB = 2 ∠OCB  ... (Equation 2)',
      'Proof Step 4: Adding Equation 1 and Equation 2:',
      '∠AOD + ∠BOD = 2 ∠OCA + 2 ∠OCB',
      '∠AOB = 2 (∠OCA + ∠OCB)',
      '∠AOB = 2 ∠ACB.',
    ],
    finalAnswer: 'Hence proved theoretically that ∠AOB = 2 ∠ACB.',
    conclusionOrNote:
      'This theorem forms the fundamental foundation for all other circle theorems, including the theorem that inscribed angles on the same arc are equal and the angle in a semicircle is 90°.',
    diagramDescription:
      'Circle with center O, arc AB at bottom. Point C on upper circumference. Line COD passes through O. Radii OA, OB, OC drawn forming two isosceles triangles AOC and BOC.',
    status: 'verified',
    sourceReferences: [
      {
        name: 'CDC Class 10 Compulsory Mathematics Book Theorem 1',
        url: 'https://hupen.com.np/files/Class-10-Book-Compulsory-Math_1754404535.pdf',
        retrievedAt: '2026-10-23',
        license: 'public_curriculum',
      },
    ],
  },

  // -------------------------------------------------------------------------
  // 4. Science and Technology - Physics Gravitation Numerical
  // -------------------------------------------------------------------------
  {
    id: 'q-g10-sci-gravitation-01',
    chapterId: 'g10-sci-c07',
    subjectId: 'g10-sci',
    grade: '10',
    type: 'numerical',
    questionText:
      'The mass of the Earth is 6 × 10²⁴ kg and its radius is 6.4 × 10⁶ m. (a) Calculate the acceleration due to gravity on the Earth’s surface. (b) A satellite of mass 500 kg orbits at a height of 3600 km above the surface of the Earth. Find the acceleration due to gravity at that altitude and the weight of the satellite in orbit. (Take G = 6.67 × 10⁻¹¹ N·m²/kg²).',
    marks: 4,
    difficulty: 'medium',
    curriculumRef: 'CDC Class 10 Science Unit 7 (Motion and Force - Gravitation Numericals)',
    isModelQuestion: true,
    pastExamYear: 2080,
    givenData: [
      'Mass of Earth: M = 6 × 10²⁴ kg',
      'Radius of Earth: R = 6.4 × 10⁶ m',
      'Height of satellite: h = 3600 km = 3.6 × 10⁶ m',
      'Mass of satellite: m = 500 kg',
      'Gravitational constant: G = 6.67 × 10⁻¹¹ N·m²/kg²',
    ],
    toCalculateOrProve: '(a) Gravity on surface g, (b) Gravity at height g\', and satellite weight W\'',
    relevantFormula:
      'g = \\frac{GM}{R^2}, \\quad g\' = \\frac{GM}{(R + h)^2}, \\quad W\' = m \\cdot g\'',
    intermediateSteps: [
      'Step 1: Calculate acceleration due to gravity on the Earth\'s surface:',
      'g = (G × M) / R²',
      'g = (6.67 × 10⁻¹¹ × 6 × 10²⁴) / (6.4 × 10⁶)²',
      'g = (4.002 × 10¹⁴) / (4.096 × 10¹³) ≈ 9.77 m/s² (or standard 9.8 m/s²)',
      'Step 2: Calculate orbital distance from Earth center: R + h = 6.4 × 10⁶ m + 3.6 × 10⁶ m = 10.0 × 10⁶ m = 1 × 10⁷ m.',
      'Step 3: Calculate gravity at height h:',
      'g\' = (G × M) / (R + h)²',
      'g\' = (6.67 × 10⁻¹¹ × 6 × 10²⁴) / (1 × 10⁷)²',
      'g\' = (4.002 × 10¹⁴) / (1 × 10¹⁴) = 4.002 m/s²',
      'Step 4: Calculate the true gravitational weight of the satellite at that altitude:',
      'W\' = m × g\' = 500 kg × 4.002 m/s² = 2001 N',
    ],
    finalAnswer:
      '(a) Surface gravity g = 9.77 m/s²; (b) Gravity at 3600 km altitude g\' = 4.002 m/s²; Weight in orbit = 2001 N.',
    unit: 'm/s² and N',
    conclusionOrNote:
      'Notice that even though the satellite experiences apparent weightlessness inside the cabin due to free fall in orbital trajectory, the gravitational attraction force (true weight) remains 2001 N.',
    status: 'verified',
    sourceReferences: [
      {
        name: 'CDC Class 10 Science Textbook (Force & Gravitation)',
        url: 'https://hupen.com.np/files/Book%20-%20Class%2010%20Compulsory%20Science_1754397695.pdf',
        retrievedAt: '2026-10-23',
        license: 'public_curriculum',
      },
    ],
  },

  // -------------------------------------------------------------------------
  // 5. Science and Technology - Chemistry Gases & Balanced Equations
  // -------------------------------------------------------------------------
  {
    id: 'q-g10-sci-gases-01',
    chapterId: 'g10-sci-c16',
    subjectId: 'g10-sci',
    grade: '10',
    type: 'sa',
    questionText:
      'Answer the following concerning the laboratory preparation of ammonia gas:\n(a) Write the balanced chemical equation with reaction conditions.\n(b) Why is the delivery tube passed through a lime tower before collection?\n(c) How is ammonia gas collected in the gas jar and why?\n(d) How do you confirm that the gas jar is completely filled with ammonia gas?',
    marks: 4,
    difficulty: 'medium',
    curriculumRef: 'CDC Class 10 Science Unit 16 (Gases - Ammonia Lab Preparation)',
    isModelQuestion: true,
    pastExamYear: 2080,
    intermediateSteps: [
      'Part (a): Balanced Chemical Equation:',
      '2NH₄Cl(s) + Ca(OH)₂(s) —(Heat)—> CaCl₂(s) + 2H₂O(l) + 2NH₃(g)↑',
      'Solid ammonium chloride reacts with dry slaked lime in a 2:1 ratio by mass upon heating.',
      'Part (b): Purpose of the Lime Tower:',
      'The generated ammonia gas contains moisture (water vapor). It is passed through a lime tower containing unslaked lime (CaO) which absorbs moisture.',
      'Acidic drying agents like concentrated H₂SO₄ cannot be used because alkaline ammonia would react with it: 2NH₃ + H₂SO₄ -> (NH₄)₂SO₄.',
      'Part (c): Collection Method:',
      'Ammonia is collected by the downward displacement of air (upward delivery) because it is lighter than air (vapor density = 8.5 vs air 14.4).',
      'It cannot be collected over water because ammonia is highly soluble in water.',
      'Part (d): Confirmatory Test for Full Gas Jar:',
      'Bring a glass rod dipped in concentrated hydrochloric acid (HCl) near the mouth of the inverted gas jar. The immediate formation of dense white fumes of ammonium chloride (NH₄Cl) confirms the jar is full: NH₃ + HCl -> NH₄Cl↑.',
    ],
    finalAnswer:
      '(a) 2NH₄Cl + Ca(OH)₂ -> CaCl₂ + 2H₂O + 2NH₃; (b) Dried by CaO without chemical reaction; (c) Collected by downward displacement of air; (d) Dense white fumes of NH₄Cl confirm fullness.',
    status: 'verified',
    sourceReferences: [
      {
        name: 'CDC Class 10 Compulsory Science Book (Gases)',
        url: 'https://hupen.com.np/files/Book%20-%20Class%2010%20Compulsory%20Science_1754397695.pdf',
        retrievedAt: '2026-10-23',
        license: 'public_curriculum',
      },
    ],
  },

  // -------------------------------------------------------------------------
  // 6. Optional Mathematics - Matrix & Cramer's Rule
  // -------------------------------------------------------------------------
  {
    id: 'q-g10-optmath-matrix-01',
    chapterId: 'g10-optmath-c03',
    subjectId: 'g10-optmath',
    grade: '10',
    type: 'numerical',
    questionText:
      'Solve the following system of linear equations by using Cramer’s Rule:\n3x + 2y = 12\n5x - 3y = 1',
    marks: 4,
    difficulty: 'medium',
    curriculumRef: 'CDC Optional Mathematics Class 10 Unit 3 (Matrices - Cramer Rule 4 Marks)',
    isModelQuestion: true,
    pastExamYear: 2080,
    givenData: ['Equation 1: 3x + 2y = 12', 'Equation 2: 5x - 3y = 1'],
    toCalculateOrProve: 'Solve for x and y using Cramer Rule',
    relevantFormula: 'x = \\frac{D_1}{D}, \\quad y = \\frac{D_2}{D}, \\quad D \\neq 0',
    intermediateSteps: [
      'Step 1: Write the given equations in standard linear matrix form:',
      'a₁x + b₁y = c₁ => 3x + 2y = 12 (where a₁=3, b₁=2, c₁=12)',
      'a₂x + b₂y = c₂ => 5x - 3y = 1  (where a₂=5, b₂=-3, c₂=1)',
      'Step 2: Evaluate the coefficient determinant D:',
      'D = | 3   2 |',
      '    | 5  -3 | = (3)(-3) - (2)(5) = -9 - 10 = -19',
      'Since D = -19 ≠ 0, a unique solution exists.',
      'Step 3: Evaluate D₁ by replacing the x-column with constant terms (c₁, c₂):',
      'D₁ = | 12   2 |',
      '     |  1  -3 | = (12)(-3) - (2)(1) = -36 - 2 = -38',
      'Step 4: Evaluate D₂ by replacing the y-column with constant terms (c₁, c₂):',
      'D₂ = | 3  12 |',
      '     | 5   1 | = (3)(1) - (12)(5) = 3 - 60 = -57',
      'Step 5: Compute the unknowns x and y by Cramer\'s quotients:',
      'x = D₁ / D = -38 / -19 = 2',
      'y = D₂ / D = -57 / -19 = 3',
      'Step 6: Verification: 3(2) + 2(3) = 6 + 6 = 12 (True); 5(2) - 3(3) = 10 - 9 = 1 (True).',
    ],
    finalAnswer: 'x = 2 and y = 3',
    status: 'verified',
    sourceReferences: [
      {
        name: 'CDC Optional Mathematics Class 10 Textbook (2082 Ed.)',
        url: 'https://hupen.com.np/files/Class-10-Book-OPT-Math-2082_1776001552.pdf',
        retrievedAt: '2026-10-23',
        license: 'public_curriculum',
      },
    ],
  },

  // -------------------------------------------------------------------------
  // 7. Optional Computer Science - Modular QBASIC Programming
  // -------------------------------------------------------------------------
  {
    id: 'q-g10-optcs-qbasic-01',
    chapterId: 'g10-optcs-c09',
    subjectId: 'g10-opt-cs',
    grade: '10',
    type: 'sa',
    questionText:
      'Write a program in QBASIC using a SUB procedure to input a string and check whether the word is a Palindrome (reads the same forward and backward) or not.',
    marks: 4,
    difficulty: 'medium',
    curriculumRef: 'CDC Optional Computer Science Grade 10 Unit 9 (Modular Programming in QBASIC)',
    isModelQuestion: true,
    pastExamYear: 2080,
    intermediateSteps: [
      'Analysis: A string is a palindrome if it equals its reverse (e.g. "MADAM", "RADAR", "NEPALEN").',
      'In modular QBASIC, we declare the SUB procedure in the main module, read the user input, call the procedure, and implement the loop in the SUB block using MID$ or string reversal.',
      'Code implementation:',
      'DECLARE SUB Palindrome (W$)',
      'CLS',
      'INPUT "Enter any word: ", S$',
      'CALL Palindrome(S$)',
      'END',
      '',
      'SUB Palindrome (W$)',
      '    L = LEN(W$)',
      '    Rev$ = ""',
      '    FOR I = L TO 1 STEP -1',
      '        Rev$ = Rev$ + MID$(W$, I, 1)',
      '    NEXT I',
      '    IF UCASE$(W$) = UCASE$(Rev$) THEN',
      '        PRINT W$; " is a Palindrome word."',
      '    ELSE',
      '        PRINT W$; " is NOT a Palindrome word."',
      '    END IF',
      'END SUB',
    ],
    finalAnswer:
      'Complete, error-free QBASIC program adhering to strict SEE modular syntax standards.',
    conclusionOrNote:
      'Note that UCASE$ ensures case-insensitive comparison so that "Madam" is recognized as a palindrome.',
    status: 'verified',
    sourceReferences: [
      {
        name: 'CDC Grade 10 Optional Computer Science Specification & Guide',
        url: 'https://prasiddhaacharya.com.np/neb/class-10-computer',
        retrievedAt: '2026-10-23',
        license: 'public_curriculum',
      },
    ],
  },

  // -------------------------------------------------------------------------
  // 8. Optional Accountancy - Government Journal Voucher
  // -------------------------------------------------------------------------
  {
    id: 'q-g10-optacc-voucher-01',
    chapterId: 'g10-optacc-c08',
    subjectId: 'g10-opt-acc',
    grade: '10',
    type: 'sa',
    questionText:
      'Prepare a Journal Voucher (Goswara Bhouchar - AGF No. 10 / 203) for District Administration Office, Kaski for the following transactions of Magh 2080:\n1. Magh 5: Issued cheque No. 10452 for Rs. 45,000 for purchasing office furniture (Budget Head: Furniture and Fixture).\n2. Magh 12: Section Officer Mr. Sharma was given a traveling advance of Rs. 15,000 for monitoring duty via cheque No. 10453.\n3. Magh 25: Mr. Sharma cleared his advance by submitting bills of Rs. 13,500 and deposited the remaining Rs. 1,500 into the bank account.',
    marks: 5,
    difficulty: 'medium',
    curriculumRef: 'CDC Optional Accountancy Unit 8 (Journal Voucher - 5 Marks)',
    isModelQuestion: true,
    pastExamYear: 2080,
    intermediateSteps: [
      'Transaction 1 (Magh 5): Direct budget expenditure on furniture purchase:',
      'Dr. B.E. Furniture and Fixtures .................... Rs. 45,000',
      '    To Nepal Rastra Bank (Cheque No. 10452) .................... Rs. 45,000',
      '(Being cheque issued for office furniture purchase)',
      '',
      'Transaction 2 (Magh 12): Traveling advance issued to Section Officer Mr. Sharma:',
      'Dr. Advance for Traveling B.E. (Mr. Sharma) ......... Rs. 15,000',
      '    To Nepal Rastra Bank (Cheque No. 10453) .................... Rs. 15,000',
      '(Being travel advance issued to Mr. Sharma for official duty)',
      '',
      'Transaction 3 (Magh 25): Advance clearance with actual expenditure and refund of remaining balance:',
      'Dr. B.E. Traveling Expenses ........................ Rs. 13,500',
      'Dr. Nepal Rastra Bank (Bank Deposit Slip) .......... Rs. 1,500',
      '    To Advance for Traveling B.E. (Mr. Sharma) ................. Rs. 15,000',
      '(Being travel advance cleared by actual bills of Rs. 13,500 and refund of Rs. 1,500)',
    ],
    finalAnswer:
      'All three transactions recorded in proper double-entry government Journal Voucher format with accurate Dr./Cr. allocations and clear narrations.',
    status: 'verified',
    sourceReferences: [
      {
        name: 'CDC Optional Accountancy Grade 10 Practical Model Sets',
        url: 'https://gurubaa.com/class-10-see-account-model-question-neb/',
        retrievedAt: '2026-10-23',
        license: 'public_curriculum',
      },
    ],
  },
];
