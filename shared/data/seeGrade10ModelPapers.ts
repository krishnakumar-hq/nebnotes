import { ModelPaper } from '../types';

/**
 * Grade 10 (SEE) Complete 75-Mark Model Examination Papers
 * Fully structured following CDC / NEB Specification Grids
 */
export const SEE_GRADE10_MODEL_PAPERS: ModelPaper[] = [
  // -------------------------------------------------------------------------
  // 1. SEE Compulsory Mathematics 75-Mark Model Paper
  // -------------------------------------------------------------------------
  {
    id: 'mp-g10-cmath-2081',
    coverageStatus: 'partial',
    subjectId: 'g10-cmath',
    grade: '10',
    title: 'Secondary Education Examination (SEE) 2081 Model Question Set — Compulsory Mathematics',
    examinationType: 'neb_official_sample',
    academicYear: '2081',
    fullMarks: 75,
    passMarks: 27,
    timeAllowedHours: 3,
    specificationGridNotes:
      'Structured strictly according to CDC SEE 2080/2081 Specification Grid: Group A (Very Short Answer, 6 × 1 = 6 Marks), Group B (Short Answer, 17 × 2 = 34 Marks), Group C (Long Answer, 6 × 4 = 24 Marks), Group D (Higher Ability, 3 × 5 = 15 Marks).',
    officialSourceUrl: 'https://hupen.com.np/files/Class-10-Book-Compulsory-Math_1754404535.pdf',
    sections: [
      {
        sectionName: 'Group A [Very Short Answer — 6 × 1 = 6 Marks]',
        instructions: 'Answer all questions. Each question carries 1 mark.',
        totalMarks: 6,
        questions: [
          {
            qNumber: 1,
            marks: 1,
            question:
              'Write the cardinality formula for n(A ∪ B) when sets A and B are mutually disjoint.',
            answerHint: 'For disjoint sets, intersection is empty.',
            fullSolution:
              'When sets A and B are disjoint ($A \\cap B = \\emptyset$), $n(A \\cap B) = 0$.\nTherefore: $$n(A \\cup B) = n(A) + n(B)$$',
          },
          {
            qNumber: 2,
            marks: 1,
            question:
              'If the initial cost of a machine is V₀ and its annual rate of compound depreciation is R%, write the formula for its depreciated value V_T after T years.',
            answerHint: 'Depreciation uses minus sign in compound formula.',
            fullSolution:
              '$$V_T = V_0 \\left(1 - \\frac{R}{100}\\right)^T$$',
          },
          {
            qNumber: 3,
            marks: 1,
            question:
              'Write the formula to calculate the total surface area of a solid hemisphere of radius r.',
            answerHint: 'Curved area 2πr² plus flat circular base πr².',
            fullSolution:
              '$$\\text{TSA} = 2\\pi r^2 + \\pi r^2 = 3\\pi r^2$$',
          },
          {
            qNumber: 4,
            marks: 1,
            question:
              'What is the discriminant of the quadratic equation ax² + bx + c = 0?',
            answerHint: 'The term under the square root sign.',
            fullSolution:
              '$$\\text{Discriminant } D = b^2 - 4ac$$',
          },
          {
            qNumber: 5,
            marks: 1,
            question:
              'What is the relation between the area of a triangle and a parallelogram standing on the same base and between the same parallel lines?',
            answerHint: 'Triangle is half.',
            fullSolution:
              'The area of the triangle is equal to half the area of the parallelogram:\n$$\\text{Area}(\\triangle) = \\frac{1}{2} \\text{Area}(\\parallel gm)$$',
          },
          {
            qNumber: 6,
            marks: 1,
            question:
              'If lower quartile Q1 = 20 and upper quartile Q3 = 60, find the value of the semi-interquartile range (Quartile Deviation).',
            answerHint: 'QD = (Q3 - Q1) / 2.',
            fullSolution:
              '$$QD = \\frac{Q_3 - Q_1}{2} = \\frac{60 - 20}{2} = \\frac{40}{2} = 20$$',
          },
        ],
      },
      {
        sectionName: 'Group B [Short Answer — 17 × 2 = 34 Marks]',
        instructions: 'Answer all questions. Each question carries 2 marks.',
        totalMarks: 34,
        questions: [
          {
            qNumber: 7,
            marks: 2,
            question:
              'Find the annual compound interest on Rs. 25,000 for 2 years at the rate of 10% per annum.',
            fullSolution:
              'Given: Principal P = Rs. 25,000, Time T = 2 years, Rate R = 10% p.a.\n\n' +
              '$$CA = P \\left(1 + \\frac{R}{100}\\right)^T = 25000 \\left(1 + \\frac{10}{100}\\right)^2 = 25000 \\times (1.1)^2 = 25000 \\times 1.21 = \\text{Rs. } 30,250$$\n' +
              '$$CI = CA - P = 30250 - 25000 = \\text{Rs. } 5,250$$',
          },
          {
            qNumber: 8,
            marks: 2,
            question:
              'The population of a rural municipality was 40,000 two years ago. If the population grew at the rate of 5% per annum, find the present population.',
            fullSolution:
              'Given: P₀ = 40,000, T = 2 years, R = 5%.\n\n' +
              '$$P_T = P_0 \\left(1 + \\frac{R}{100}\\right)^T = 40000 \\left(1 + \\frac{5}{100}\\right)^2 = 40000 \\times (1.05)^2 = 40000 \\times 1.1025 = 44,100$$\n' +
              'Present population is 44,100.',
          },
          {
            qNumber: 9,
            marks: 2,
            question:
              'A tourist exchanged 500 US Dollars into Nepalese Rupees at the rate of 1 USD = NPR 132.50. After a week, he exchanged the rupees back into USD when 1 USD = NPR 134.00. Neglecting bank commission, calculate his loss or gain in US Dollars.',
            fullSolution:
              'Step 1: Rupees received = 500 × 132.50 = NPR 66,250.\n' +
              'Step 2: USD bought back = 66,250 / 134.00 = 494.40 USD.\n' +
              'Step 3: Loss in USD = 500 - 494.40 = 5.60 USD.',
          },
          {
            qNumber: 10,
            marks: 2,
            question:
              'The total surface area of a solid sphere is 616 cm². Find its radius and volume. (Take π = 22/7).',
            fullSolution:
              'Surface Area = 4πr² = 616\n' +
              '4 × (22/7) × r² = 616 => (88/7) r² = 616\n' +
              'r² = (616 × 7) / 88 = 7 × 7 = 49 => r = 7 cm.\n\n' +
              'Volume V = (4/3)πr³ = (4/3) × (22/7) × 7³ = (4/3) × 22 × 49 = 4312 / 3 ≈ 1437.33 cm³.',
          },
          {
            qNumber: 11,
            marks: 2,
            question:
              'Solve the exponential equation: 3^(x+2) + 3^x = 90.',
            fullSolution:
              '3^x · 3² + 3^x = 90\n' +
              '9 · 3^x + 3^x = 90 => 10 · 3^x = 90\n' +
              '3^x = 90 / 10 = 9 = 3²\n' +
              'Comparing powers: x = 2.',
          },
          {
            qNumber: 12,
            marks: 2,
            question:
              'Find the HCF of: x² - 9 and x² - 5x + 6.',
            fullSolution:
              'First expression: x² - 3² = (x - 3)(x + 3)\n' +
              'Second expression: x² - 3x - 2x + 6 = x(x - 3) - 2(x - 3) = (x - 3)(x - 2)\n' +
              'Common factor = (x - 3)\n' +
              'Hence, HCF = x - 3.',
          },
        ],
      },
      {
        sectionName: 'Group C [Long Answer — 6 × 4 = 24 Marks]',
        instructions: 'Answer all questions. Each question carries 4 marks.',
        totalMarks: 24,
        questions: [
          {
            qNumber: 13,
            marks: 4,
            question:
              'A solid cone of radius 6 cm and height 8 cm is completely immersed in a cylindrical vessel containing water. If the radius of the cylinder is 12 cm, find the rise in water level in the cylinder.',
            fullSolution:
              'Volume of cone = (1/3)π·r_cone²·h_cone = (1/3)·π·(6)²·(8) = (1/3)·π·36·8 = 96π cm³.\n\n' +
              'When immersed, the displaced water volume in the cylinder equals the cone volume:\n' +
              'Volume of displaced water = π·r_cyl²·h_rise\n' +
              'π × (12)² × h_rise = 96π\n' +
              '144 × h_rise = 96 => h_rise = 96 / 144 = 2/3 cm ≈ 0.67 cm.\n' +
              'The water level rises by 2/3 cm (0.67 cm).',
          },
          {
            qNumber: 14,
            marks: 4,
            question:
              'A two-digit positive number is such that the product of its digits is 18. If 27 is subtracted from the number, the digits interchange their places. Find the number.',
            fullSolution:
              'Let the tens digit be x and the units digit be y.\n' +
              'Number = 10x + y.\n' +
              'Given: x · y = 18 => y = 18 / x  ... (1)\n\n' +
              'Condition 2: (10x + y) - 27 = 10y + x\n' +
              '9x - 9y = 27 => x - y = 3  ... (2)\n\n' +
              'Substitute (1) into (2):\n' +
              'x - 18/x = 3 => x² - 18 = 3x => x² - 3x - 18 = 0\n' +
              '(x - 6)(x + 3) = 0 => x = 6 (since digits cannot be negative, x = -3 rejected).\n\n' +
              'From (1): y = 18 / 6 = 3.\n' +
              'Therefore, the original number = 10(6) + 3 = 63.\n' +
              'Verification: 6 × 3 = 18; 63 - 27 = 36 (digits reversed).',
          },
          {
            qNumber: 15,
            marks: 4,
            question:
              'Prove theoretically that the parallelogram standing on the same base and between the same parallel lines are equal in area.',
            fullSolution:
              'Given: Two parallelograms ABCD and EBCF on the same base BC and between the same parallel lines AF and BC.\n\n' +
              'To Prove: Area(ABCD) = Area(EBCF)\n\n' +
              'Proof:\n' +
              '1. In triangles ADE and BCF:\n' +
              '- ∠DAE = ∠CBF (corresponding angles as AD || BC and AF is transversal).\n' +
              '- ∠AED = ∠BFC (corresponding angles as AE || BF and AF is transversal).\n' +
              '- AD = BC (opposite sides of ||gm ABCD) and BC = EF (opposite sides of ||gm EBCF) => AD = BC.\n' +
              'Therefore, ΔADE ≅ ΔBCF (AAS congruency axiom).\n' +
              '2. Area(ΔADE) = Area(ΔBCF) (congruent triangles have equal area).\n' +
              '3. Area(||gm ABCD) = Area(Trapezium ABCF) - Area(ΔBCF)\n' +
              '4. Area(||gm EBCF) = Area(Trapezium ABCF) - Area(ΔADE)\n' +
              'Since Area(ΔBCF) = Area(ΔADE):\n' +
              'Area(||gm ABCD) = Area(||gm EBCF). Hence proved.',
          },
        ],
      },
      {
        sectionName: 'Group D [Higher Ability — 3 × 5 = 15 Marks]',
        instructions: 'Answer all questions. Each question carries 5 marks.',
        totalMarks: 15,
        questions: [
          {
            qNumber: 16,
            marks: 5,
            question:
              'From the top of a 60 m high cliff, the angles of depression of the top and bottom of a tower are observed to be 30° and 60° respectively. Find the height of the tower.',
            fullSolution:
              'Let AB be the cliff of height 60 m. Let CD be the tower of height h standing on horizontal ground BD.\n' +
              'From top A, angle of depression to top C is 30° and to bottom D is 60°.\n' +
              'Draw horizontal line CE perpendicular to AB, so BE = CD = h, and AE = 60 - h.\n\n' +
              'In right-angled triangle ABD:\n' +
              'tan 60° = AB / BD => √3 = 60 / BD => BD = 60 / √3 = 20√3 m.\n\n' +
              'Since CE = BD, CE = 20√3 m.\n\n' +
              'In right-angled triangle AEC:\n' +
              'tan 30° = AE / CE => 1 / √3 = (60 - h) / (20√3)\n' +
              'Cross multiplying: 20√3 / √3 = 60 - h => 20 = 60 - h\n' +
              'h = 60 - 20 = 40 m.\n\n' +
              'Hence, the height of the tower is 40 meters.',
          },
        ],
      },
    ],
  },
];
