import { ModelPaper } from '../types';

/**
 * Grade 12 Management Stream Complete Model Examination Papers
 * Conforming strictly to ModelPaper in shared/types.ts
 */
export const GRADE12_MANAGEMENT_MODEL_PAPERS: ModelPaper[] = [
  // ==========================================
  // BUSINESS MATHEMATICS II (4061) MODEL PAPER
  // ==========================================
  {
    id: 'mp-g12-bmath-2081',
    coverageStatus: 'partial',
    subjectId: 'g12-mgmt-bmath',
    grade: '12',
    stream: 'management',
    title: 'NEB Class 12 Business Mathematics Model Examination 2081 (Bmt. 406)',
    examinationType: 'neb_official_sample',
    academicYear: '2081',
    fullMarks: 75,
    passMarks: 27,
    timeAllowedHours: 3,
    specificationGridNotes:
      'Conforms to NEB Class 12 Business Mathematics Specification Grid: Group A (11 × 1 = 11 MCQs), Group B (8 × 5 = 40 Marks), Group C (3 × 8 = 24 Marks).',
    officialSourceUrl: 'https://www.collegenp.com/uploads/pdf/2023/04/neb-publishes-model-question-paper-for-class-12.pdf',
    sections: [
      {
        sectionName: 'Group A [Multiple Choice Questions — 11 × 1 = 11 Marks]',
        instructions: 'Choose and write the correct option for each question.',
        totalMarks: 11,
        questions: [
          {
            qNumber: 1,
            marks: 1,
            question: 'If a square matrix A satisfies |A| = 0, then the matrix is:',
            answerHint: 'Singular matrix.',
            fullSolution: 'A matrix with zero determinant is singular and has no multiplicative inverse.',
          },
          {
            qNumber: 2,
            marks: 1,
            question: 'In Leontief input-output analysis, the Hawkins-Simon condition requires that:',
            answerHint: '|I - A| > 0 and 1 - a_ii > 0.',
            fullSolution: 'Both principal diagonal positivity and positive determinant are required.',
          },
          {
            qNumber: 3,
            marks: 1,
            question: 'When the price elasticity of demand |η_d| = 1, Marginal Revenue (MR) is equal to:',
            answerHint: 'Zero.',
            fullSolution: 'MR = AR(1 - 1/|η|) = AR(1 - 1) = 0.',
          },
          {
            qNumber: 4,
            marks: 1,
            question: 'The present value of a perpetuity of Rs. 6,000 per year at 12% discount rate is:',
            answerHint: 'PV = A / i = Rs. 50,000.',
            fullSolution: 'PV = 6,000 / 0.12 = Rs. 50,000.',
          },
        ],
      },
      {
        sectionName: 'Group B [Short Answer Questions — 8 × 5 = 40 Marks]',
        instructions: 'Answer all eight questions showing full computational steps.',
        totalMarks: 40,
        questions: [
          {
            qNumber: 5,
            marks: 5,
            question: 'Solve the system using Cramer\'s Rule:\n$$3x - 2y + z = 2$$\n$$x + 3y - 2z = 9$$\n$$2x + y + 3z = 7$$',
            answerHint: 'D = 42, Dx = 84, Dy = 42, Dz = 84.',
            fullSolution: 'D = 42. x = 84/42 = 2, y = 42/42 = 1, z = 84/42 = 2. Solution: (2, 1, 2).',
          },
          {
            qNumber: 6,
            marks: 5,
            question: 'The total cost is $TC = 50 + 10Q + 2Q^2$ and demand is $P = 130 - Q$. Find profit-maximizing output, price, and maximum profit.',
            answerHint: 'Q* = 20, P* = Rs. 110.',
            fullSolution: 'MR = 130 - 2Q, MC = 10 + 4Q. Setting MR = MC: 6Q = 120 => Q* = 20. Price P* = Rs. 110. Profit = (110×20) - (50 + 200 + 800) = Rs. 1,150.',
          },
          {
            qNumber: 7,
            marks: 5,
            question: 'Calculate Consumer Surplus and Producer Surplus for demand $P_d = 50 - 2q$ and supply $P_s = 20 + q$.',
            answerHint: 'q₀ = 10, p₀ = 30.',
            fullSolution: '50 - 2q = 20 + q => q₀ = 10, p₀ = Rs. 30. CS = ∫_0^{10} (50 - 2q) dq - 300 = Rs. 100. PS = 300 - ∫_0^{10} (20 + q) dq = Rs. 50.',
          },
        ],
      },
      {
        sectionName: 'Group C [Long Answer Questions — 3 × 8 = 24 Marks]',
        instructions: 'Answer all three comprehensive analytical questions.',
        totalMarks: 24,
        questions: [
          {
            qNumber: 8,
            marks: 8,
            question: 'In a 2-sector economy of Energy (E) and Manufacturing (M), $A = \\begin{pmatrix} 0.2 & 0.3 \\\\ 0.4 & 0.1 \\end{pmatrix}$ and $D = \\begin{pmatrix} 150 \\\\ 200 \\end{pmatrix}$. Test for viability and determine gross outputs using matrix inversion.',
            answerHint: '|I - A| = 0.60 > 0.',
            fullSolution: '(I - A) = [[0.8, -0.3], [-0.4, 0.9]]. Det = 0.60 > 0. Gross output vector X = (I - A)⁻¹ D = [325, 366.67]^T.',
          },
          {
            qNumber: 9,
            marks: 8,
            question: 'Solve using the Simplex Method:\nMaximize $Z = 5x_1 + 4x_2$ subject to $2x_1 + x_2 \\leq 20$, $x_1 + 2x_2 \\leq 20$, $x_1, x_2 \\geq 0$.',
            answerHint: 'Optimal at x₁ = 20/3, x₂ = 20/3.',
            fullSolution: 'Introduce slack variables s₁, s₂. Iterating tableaus yields optimal solution at x₁ = 20/3, x₂ = 20/3 with Maximum Z = 60.',
          },
        ],
      },
    ],
  },

  // ==========================================
  // PRINCIPLES OF ACCOUNTING II (1041) MODEL PAPER
  // ==========================================
  {
    id: 'mp-g12-acc-2081',
    coverageStatus: 'partial',
    subjectId: 'g12-mgmt-acc',
    grade: '12',
    stream: 'management',
    title: 'NEB Class 12 Principles of Accounting Model Examination 2081 (Acc. 104)',
    examinationType: 'neb_official_sample',
    academicYear: '2081',
    fullMarks: 75,
    passMarks: 27,
    timeAllowedHours: 3,
    specificationGridNotes:
      'Conforms to NEB Class 12 Accounting Specification Grid: Group A (11 × 1 = 11 MCQs), Group B (8 × 5 = 40 Marks), Group C (3 × 8 = 24 Marks).',
    officialSourceUrl: 'https://prasiddhaacharya.com.np/neb/class-12-account',
    sections: [
      {
        sectionName: 'Group A [Multiple Choice Questions — 11 × 1 = 11 Marks]',
        instructions: 'Choose and write the correct option for each question.',
        totalMarks: 11,
        questions: [
          {
            qNumber: 1,
            marks: 1,
            question: 'When forfeited shares are re-issued at a discount, the discount is debited to:',
            answerHint: 'Share Forfeiture Account.',
            fullSolution: 'Discount on re-issue is absorbed by debiting Share Forfeiture Account.',
          },
          {
            qNumber: 2,
            marks: 1,
            question: 'Under NAS 07, cash dividend paid to shareholders is classified under:',
            answerHint: 'Financing Activities.',
            fullSolution: 'Dividends paid represent servicing equity financing.',
          },
          {
            qNumber: 3,
            marks: 1,
            question: 'The formula for Economic Order Quantity (EOQ) is:',
            answerHint: '√(2AO/C).',
            fullSolution: 'EOQ = √(2AO/C) where A is annual usage, O is order cost, C is carrying cost.',
          },
        ],
      },
      {
        sectionName: 'Group B [Short Answer Questions — 8 × 5 = 40 Marks]',
        instructions: 'Attempt all questions showing necessary ledger and working notes.',
        totalMarks: 40,
        questions: [
          {
            qNumber: 4,
            marks: 5,
            question: 'Pass journal entries for issue of 1,000, 10% Debentures of Rs. 1,000 each: (a) Issued at 5% discount redeemable at par; (b) Issued at par redeemable at 5% premium.',
            answerHint: 'Include Loss on Issue of Debentures.',
            fullSolution: '(a) Dr. Bank 950,000; Dr. Discount 50,000; Cr. Debentures 1,000,000. (b) Dr. Bank 1,000,000; Dr. Loss on Issue 50,000; Cr. Debentures 1,000,000; Cr. Premium on Redemption 50,000.',
          },
          {
            qNumber: 5,
            marks: 5,
            question: 'Prepare a Store Ledger Account under the FIFO method from: Opening 500 units @ Rs. 20; Purchased 400 @ Rs. 22; Issued 600; Purchased 300 @ Rs. 25; Issued 400.',
            answerHint: 'Closing inventory 200 units @ Rs. 25.',
            fullSolution: 'Issue 1: 500 @ 20 + 100 @ 22 = Rs. 12,200. Issue 2: 300 @ 22 + 100 @ 25 = Rs. 9,100. Closing Stock = 200 units @ Rs. 25 = Rs. 5,000.',
          },
        ],
      },
      {
        sectionName: 'Group C [Long Answer Comprehensive Problems — 3 × 8 = 24 Marks]',
        instructions: 'Answer all three comprehensive practical problems.',
        totalMarks: 24,
        questions: [
          {
            qNumber: 6,
            marks: 8,
            question: 'A company issued 30,000 shares of Rs. 100 each at 10% premium. Applications received for 45,000 shares. Allotment pro-rata to applicants of 40,000 shares; 5,000 rejected. Pradeep holding 300 shares failed to pay allotment and call; shares forfeited. 200 re-issued at Rs. 80. Pass journal entries.',
            answerHint: 'Capital Reserve = Rs. 4,000.',
            fullSolution: 'Pro-rata 4:3. Pradeep applied 400 shares; paid Rs. 12,000. Net unpaid allotment = Rs. 9,000. Unpaid call = Rs. 12,000. Forfeiture debits Capital Rs. 30,000 and Premium Rs. 3,000; credits Forfeiture Rs. 12,000. Re-issue of 200 shares @ 80 gives Capital Reserve = Rs. 4,000.',
          },
        ],
      },
    ],
  },
];
