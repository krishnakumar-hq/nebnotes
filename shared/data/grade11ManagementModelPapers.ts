import { ModelPaper } from '../types';

/**
 * Grade 11 Management Stream Complete 75-Mark Model Examination Papers
 * Fully structured following NEB / CDC Specification Grids:
 * - Principles of Accounting (75 Marks)
 * - Business Mathematics (75 Marks)
 * - Finance (75 Marks — 22 Official Questions)
 */
export const GRADE11_MANAGEMENT_MODEL_PAPERS: ModelPaper[] = [
  // =========================================================================
  // 1. NEB GRADE 11 PRINCIPLES OF ACCOUNTING 75-MARK MODEL PAPER
  // =========================================================================
  {
    id: 'mp-g11-acc-2081',
    subjectId: 'g11-mgmt-acc',
    grade: '11',
    stream: 'management',
    title: 'NEB Grade 11 Board Model Examination — Principles of Accounting I (Code: 1031)',
    examinationType: 'neb_official_sample',
    academicYear: '2081',
    fullMarks: 75,
    passMarks: 27,
    timeAllowedHours: 3,
    specificationGridNotes:
      'Conforms to NEB Grade 11 Accounting Specification Grid: Group A (11 × 1 = 11 MCQs), Group B (8 × 5 = 40 Marks Short Questions with BRS, Ledger, Depreciation, Government Voucher), Group C (3 × 8 = 24 Marks Final Accounts of Sole Proprietorship & Trial Balance adjustments).',
    officialSourceUrl: 'https://www.readersnepal.com/neb-class-11-account-solved-model-questions-and-numericals',
    sections: [
      {
        sectionName: 'Group A [Multiple Choice Questions — 11 × 1 = 11 Marks]',
        instructions: 'Choose and copy the correct option for each question.',
        totalMarks: 11,
        questions: [
          {
            qNumber: 1,
            marks: 1,
            question: 'According to which accounting convention are contingent liabilities shown as a footnote in the balance sheet?',
            answerHint: 'Full disclosure.',
            fullSolution: 'Convention of Full Disclosure requires all material facts to be disclosed.',
          },
          {
            qNumber: 2,
            marks: 1,
            question: 'If Total Assets of a business are Rs. 800,000 and Outside Liabilities are Rs. 350,000, what is Owner’s Capital?',
            answerHint: 'Capital = Assets - Liabilities.',
            fullSolution: '$$\\text{Capital} = \\text{Assets} - \\text{Liabilities} = 800,000 - 350,000 = \\text{Rs. } 450,000$$',
          },
          {
            qNumber: 3,
            marks: 1,
            question: 'Cash withdrawn from bank for personal domestic use by the proprietor is debited to:',
            answerHint: 'Drawings account.',
            fullSolution: 'Debit Drawings Account, Credit Bank Account.',
          },
          {
            qNumber: 4,
            marks: 1,
            question: 'A transaction involving simultaneous cash and bank accounts on opposite sides of a cash book is called:',
            answerHint: 'Contra entry.',
            fullSolution: 'Contra Entry (marked with "C" in the L.F. column).',
          },
          {
            qNumber: 5,
            marks: 1,
            question: 'Which of the following errors is NOT disclosed by a Trial Balance?',
            answerHint: 'Error of principle.',
            fullSolution: 'Errors of Principle (e.g. treating capital expenditure as revenue) do not affect arithmetic debit-credit equality.',
          },
          {
            qNumber: 6,
            marks: 1,
            question: 'When preparing a BRS starting from a Cash Book debit balance, cheques issued but not yet presented are:',
            answerHint: 'Added.',
            fullSolution: 'Added, because the bank balance has not yet been reduced.',
          },
          {
            qNumber: 7,
            marks: 1,
            question: 'Under which depreciation method does the annual depreciation charge decrease every year?',
            answerHint: 'Diminishing Balance Method.',
            fullSolution: 'Diminishing Balance Method (Written Down Value Method).',
          },
          {
            qNumber: 8,
            marks: 1,
            question: 'In government accounting of Nepal, what is the Form Number of the Goswara Voucher?',
            answerHint: 'AGF No. 203.',
            fullSolution: 'AGF No. 203 is the official Goswara Voucher form.',
          },
          {
            qNumber: 9,
            marks: 1,
            question: 'Cost of Goods Sold (COGS) is calculated as:',
            answerHint: 'Opening stock + Purchases + Direct Expenses - Closing Stock.',
            fullSolution: '$$\\text{COGS} = \\text{Opening Stock} + \\text{Net Purchases} + \\text{Direct Wages} - \\text{Closing Stock}$$',
          },
          {
            qNumber: 10,
            marks: 1,
            question: 'Petty cash fund in Nepal government accounting is operated under which system?',
            answerHint: 'Imprest system.',
            fullSolution: 'Imprest system of petty cash where spent amounts are reimbursed periodically.',
          },
          {
            qNumber: 11,
            marks: 1,
            question: 'In a Non-Profit Organization, the excess of income over expenditure is added to:',
            answerHint: 'Capital fund.',
            fullSolution: 'Capital Fund (Accumulated Fund) on the liabilities side of the Balance Sheet.',
          },
        ],
      },
      {
        sectionName: 'Group B [Short Answer Questions — 8 × 5 = 40 Marks]',
        instructions: 'Answer any eight questions. Show all ledger accounts and steps.',
        totalMarks: 40,
        questions: [
          {
            qNumber: 12,
            marks: 5,
            question: 'Explain the qualitative characteristics of financial accounting information.',
            fullSolution: 'Qualitative characteristics under NFRS/NAS: (1) Relevance, (2) Faithful Representation, (3) Comparability, (4) Verifiability, (5) Timeliness, and (6) Understandability.',
          },
          {
            qNumber: 13,
            marks: 5,
            question: 'Prepare a Bank Reconciliation Statement from the given data: Cash book balance (Dr.) Rs. 50,000; Cheques issued but not presented Rs. 15,000; Cheques deposited but not cleared Rs. 12,000; Bank charges debited by bank Rs. 300.',
            fullSolution: 'Pass Book Balance = 50,000 + 15,000 - 12,000 - 300 = Rs. 52,700 (Credit / Favourable).',
          },
          {
            qNumber: 14,
            marks: 5,
            question: 'Differentiate between the Straight Line Method (SLM) and the Diminishing Balance Method (DBM) of depreciation.',
            fullSolution: 'SLM charges equal depreciation annually on original cost; DBM charges declining depreciation on written down book value. SLM total charge (depreciation + repairs) increases over time, while DBM provides an even total annual burden.',
          },
          {
            qNumber: 15,
            marks: 5,
            question: 'Record the following transactions in GoN Goswara Voucher (AGF No. 203): (a) Paid employee salary Rs. 150,000 after deducting PF Rs. 15,000 and TDS Rs. 5,000 via TSA cheque. (b) Cleared tour advance of Rs. 20,000 given to Account Officer Mr. Thapa upon submission of travel bill of Rs. 20,000.',
            fullSolution: '(a) Dr. B.E. 21111 Rs. 150,000 | Cr. PF Rs. 15,000, Cr. TDS Rs. 5,000, Cr. TSA Rs. 130,000.\n(b) Dr. B.E. 22612 Travel Expense Rs. 20,000 | Cr. Account Officer Mr. Thapa Advance Clearance Rs. 20,000.',
          },
          {
            qNumber: 16,
            marks: 5,
            question: 'What is a Trial Balance? Explain four types of errors that do not affect the agreement of a Trial Balance.',
            fullSolution: 'Trial balance is a statement of ledger balances. Undetected errors: (1) Errors of complete omission, (2) Errors of principle, (3) Compensating errors, (4) Errors of original entry.',
          },
          {
            qNumber: 17,
            marks: 5,
            question: 'Explain the functions of the Bank Cash Book (AGF No. 209) in government accounting of Nepal.',
            fullSolution: 'AGF No. 209 contains 5 analytical columns: Cash, Bank, Budget Expenditure, Advance, and Miscellaneous, tracking cash liquidity and ensuring no budget head is overdrawn.',
          },
          {
            qNumber: 18,
            marks: 5,
            question: 'From the following details, ascertain the profit or loss of a sole trader who keeps incomplete records: Capital on 1st Shrawan 2079 = Rs. 120,000; Capital on 31st Ashad 2080 = Rs. 180,000; Drawings during the year = Rs. 30,000; Fresh capital introduced = Rs. 20,000.',
            fullSolution: '$$\\text{Adjusted Closing Capital} = \\text{Closing Capital} + \\text{Drawings} - \\text{Fresh Capital} = 180,000 + 30,000 - 20,000 = 190,000$$\n$$\\text{Net Profit} = \\text{Adjusted Closing Capital} - \\text{Opening Capital} = 190,000 - 120,000 = \\text{Rs. } 70,000$$',
          },
          {
            qNumber: 19,
            marks: 5,
            question: 'Explain the difference between Capital Expenditure and Revenue Expenditure with suitable examples.',
            fullSolution: 'Capital expenditure provides enduring economic benefit exceeding one year and increases asset capacity (e.g. buying machinery); Revenue expenditure is consumed within the current financial year to maintain operations (e.g. machinery fuel, repairs).',
          },
        ],
      },
      {
        sectionName: 'Group C [Long Answer Questions — 3 × 8 = 24 Marks]',
        instructions: 'Answer all three questions with complete financial statement formats.',
        totalMarks: 24,
        questions: [
          {
            qNumber: 20,
            marks: 8,
            question:
              'From the following Trial Balance of Lumbini Traders as of 31st Ashad 2080, prepare: (a) Trading Account, (b) Profit and Loss Account, and (c) Balance Sheet.\nTrial Balance: Opening Stock Rs. 40,000; Purchases Rs. 180,000; Sales Rs. 320,000; Wages Rs. 20,000; Salaries Rs. 30,000; Rent Rs. 10,000; Plant & Machinery Rs. 100,000; Debtors Rs. 60,000; Creditors Rs. 40,000; Capital Rs. 120,000; Cash at Bank Rs. 40,000.\nAdjustments: (1) Closing Stock valued at Rs. 50,000. (2) Outstanding Wages Rs. 2,000. (3) Depreciate Plant & Machinery at 10%.',
            fullSolution:
              '(a) Trading A/c: COGS = 40,000 + 180,000 + (20,000 + 2,000) - 50,000 = 192,000. Gross Profit = 320,000 - 192,000 = Rs. 128,000.\n(b) P&L A/c: Gross Profit 128,000 - Salaries 30,000 - Rent 10,000 - Depreciation (10% of 100,000 = 10,000) = Net Profit Rs. 78,000.\n(c) Balance Sheet: Total Assets = Plant (90,000) + Debtors (60,000) + Closing Stock (50,000) + Bank (40,000) = Rs. 240,000. Total Liabilities = Capital (120,000 + 78,000 = 198,000) + Creditors (40,000) + Outstanding Wages (2,000) = Rs. 240,000 (Balanced).',
          },
          {
            qNumber: 21,
            marks: 8,
            question:
              'Explain the New Government Accounting System of Nepal. Describe the structure, columns, and operational mechanism of the Budget Sheet (AGF No. 208).',
            fullSolution:
              'Detail the 3-part layout of AGF No. 208: (1) Annual budget appropriation, (2) Budget release tracking, and (3) Head-wise monthly progressive expenditures and unspent balance computation.',
          },
          {
            qNumber: 22,
            marks: 8,
            question:
              'From the following Receipts and Payments Account of Pokhara Youth Club for 2080, prepare an Income and Expenditure Account and Balance Sheet: Subscriptions received Rs. 85,000; Tournament expenses Rs. 25,000; Salaries paid Rs. 20,000; Sports equipment purchased Rs. 30,000. Adjustments: Subscriptions outstanding Rs. 5,000; Depreciation on sports equipment 10%.',
            fullSolution:
              'Income = Subscriptions (85,000 + 5,000 = 90,000). Expenditure = Tournament (25,000) + Salaries (20,000) + Depreciation (3,000) = 48,000. Surplus = 90,000 - 48,000 = Rs. 42,000 added to Capital Fund.',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // 2. NEB GRADE 11 BUSINESS MATHEMATICS 75-MARK MODEL PAPER
  // =========================================================================
  {
    id: 'mp-g11-bmath-2081',
    subjectId: 'g11-mgmt-bmath',
    grade: '11',
    stream: 'management',
    title: 'NEB Grade 11 Board Model Examination — Business Mathematics (Code: 4051)',
    examinationType: 'neb_official_sample',
    academicYear: '2081',
    fullMarks: 75,
    passMarks: 27,
    timeAllowedHours: 3,
    specificationGridNotes:
      'Conforms to NEB Grade 11 Business Mathematics Specification Grid: Group A (11 × 1 = 11 MCQs), Group B (8 × 5 = 40 Marks Short Questions across Algebra, Calculus, LPP, Statistics), Group C (3 × 8 = 24 Marks Long Questions).',
    officialSourceUrl: 'http://lib.moecdc.gov.np/elibrary/pages/download.php?direct=1&noattach=true&ref=9740&ext=pdf&k=',
    sections: [
      {
        sectionName: 'Group A [Multiple Choice Questions — 11 × 1 = 11 Marks]',
        instructions: 'Choose and copy the correct option.',
        totalMarks: 11,
        questions: [
          {
            qNumber: 1,
            marks: 1,
            question: 'If the demand function is Qd = 100 - 4P and supply function is Qs = -20 + 2P, the equilibrium price P* is:',
            answerHint: '100 - 4P = -20 + 2P => 6P = 120.',
            fullSolution: '$$100 - 4P = -20 + 2P \\implies 6P = 120 \\implies P^* = \\text{Rs. } 20$$',
          },
          {
            qNumber: 2,
            marks: 1,
            question: 'The marginal revenue function for total revenue TR = 50Q - 2Q² is:',
            answerHint: 'Derivative of TR.',
            fullSolution: '$$MR = \\frac{d(TR)}{dQ} = 50 - 4Q$$',
          },
          {
            qNumber: 3,
            marks: 1,
            question: 'At the break-even point, which condition is satisfied?',
            answerHint: 'Total Revenue = Total Cost.',
            fullSolution: '$$TR = TC \\implies \\text{Profit } \\pi = 0$$',
          },
          {
            qNumber: 4,
            marks: 1,
            question: 'If banker discount is BD = Rs. 120 and true discount is TD = Rs. 100, the banker gain BG is:',
            answerHint: 'BG = BD - TD.',
            fullSolution: '$$BG = BD - TD = 120 - 100 = \\text{Rs. } 20$$',
          },
          {
            qNumber: 5,
            marks: 1,
            question: 'The value of P(5, 2) is:',
            answerHint: '5! / 3! = 5 × 4.',
            fullSolution: '$$P(5, 2) = 5 \\times 4 = 20$$',
          },
          {
            qNumber: 6,
            marks: 1,
            question: 'The value of C(6, 4) is:',
            answerHint: '6! / (4! 2!) = 15.',
            fullSolution: '$$C(6, 4) = \\frac{6 \\times 5}{2 \\times 1} = 15$$',
          },
          {
            qNumber: 7,
            marks: 1,
            question: 'If the mean of a data series is 40 and standard deviation is 8, the Coefficient of Variation (CV) is:',
            answerHint: 'CV = (σ / Mean) × 100.',
            fullSolution: '$$CV = \\frac{8}{40} \\times 100\\% = 20\\%$$',
          },
          {
            qNumber: 8,
            marks: 1,
            question: 'In MS Excel, which formula returns the sample standard deviation?',
            answerHint: '=STDEV.S()',
            fullSolution: '`=STDEV.S()` is the official Excel function for sample standard deviation.',
          },
          {
            qNumber: 9,
            marks: 1,
            question: 'The derivative of y = ln(5x) with respect to x is:',
            answerHint: 'd/dx [ln(5x)] = 1/x.',
            fullSolution: '$$\\frac{d}{dx}[\\ln(5x)] = \\frac{1}{5x} \\times 5 = \\frac{1}{x}$$',
          },
          {
            qNumber: 10,
            marks: 1,
            question: 'In an LPP, the set of all points satisfying all structural constraints and non-negativity conditions is called the:',
            answerHint: 'Feasible region.',
            fullSolution: 'Feasible Region (or solution space).',
          },
          {
            qNumber: 11,
            marks: 1,
            question: 'If two events A and B are mutually exclusive, then P(A ∩ B) is equal to:',
            answerHint: 'Zero.',
            fullSolution: '$$P(A \\cap B) = 0$$',
          },
        ],
      },
      {
        sectionName: 'Group B [Short Answer Questions — 8 × 5 = 40 Marks]',
        instructions: 'Answer any eight questions.',
        totalMarks: 40,
        questions: [
          {
            qNumber: 12,
            marks: 5,
            question: 'A manufacturer has fixed costs of Rs. 60,000. Variable cost per unit is Rs. 15 and the selling price is Rs. 35. Find: (a) Break-even output in units, (b) Sales revenue at break-even, and (c) Output required to earn a target profit of Rs. 20,000.',
            fullSolution: '(a) Contribution Margin = 35 - 15 = Rs. 20. Q_BEP = 60,000 / 20 = 3,000 units.\n(b) TR_BEP = 3,000 × 35 = Rs. 105,000.\n(c) Target Output = (60,000 + 20,000) / 20 = 80,000 / 20 = 4,000 units.',
          },
          {
            qNumber: 13,
            marks: 5,
            question: 'Solve graphically: Maximize Z = 3x + 4y subject to x + 2y ≤ 8, 3x + 2y ≤ 12, x ≥ 0, y ≥ 0.',
            fullSolution: 'Corner points: (0, 0) => 0; (4, 0) => 12; (2, 3) => 18; (0, 4) => 16. Maximum Z = 18 at x = 2, y = 3.',
          },
          {
            qNumber: 14,
            marks: 5,
            question: 'Find the derivative of f(x) = (3x² + 5) / (2x - 1) using the quotient rule.',
            fullSolution: '$$f\'(x) = \\frac{(2x - 1)(6x) - (3x^2 + 5)(2)}{(2x - 1)^2} = \\frac{12x^2 - 6x - 6x^2 - 10}{(2x - 1)^2} = \\frac{6x^2 - 6x - 10}{(2x - 1)^2}$$',
          },
          {
            qNumber: 15,
            marks: 5,
            question: 'Find the true discount, banker discount, and banker gain on a bill of Rs. 10,400 due in 8 months at 5% per annum.',
            fullSolution: 'T = 8/12 = 2/3 year. True Discount TD = (10,400 × 5 × 2/3) / [100 + (5 × 2/3)] = 34,666.67 / 103.33 = Rs. 335.48. BD = (10,400 × 5 × 2/3) / 100 = Rs. 346.67. BG = BD - TD = Rs. 11.19.',
          },
          {
            qNumber: 16,
            marks: 5,
            question: 'Calculate the standard deviation and coefficient of variation for the following sales data (in Rs. lakhs): 10, 12, 15, 18, 20.',
            fullSolution: 'Mean X̄ = 75 / 5 = 15. Dev from mean (d): -5, -3, 0, 3, 5. d²: 25, 9, 0, 9, 25 => ∑d² = 68. σ = √(68/5) = √13.6 ≈ 3.69. CV = (3.69 / 15) × 100% ≈ 24.6%.',
          },
          {
            qNumber: 17,
            marks: 5,
            question: 'How many different 4-letter words can be formed from the letters of the word "EQUATION" if: (a) Repetition is not allowed? (b) The word must begin with an E?',
            fullSolution: 'Word has 8 distinct letters. (a) P(8, 4) = 8 × 7 × 6 × 5 = 1,680 words. (b) Fix E in first spot, remaining 3 spots filled from 7 letters: P(7, 3) = 7 × 6 × 5 = 210 words.',
          },
          {
            qNumber: 18,
            marks: 5,
            question: 'Evaluate the indefinite integral: ∫ (4x³ - 6x² + 2x - 5) dx.',
            fullSolution: '$$I = 4\\left(\\frac{x^4}{4}\\right) - 6\\left(\\frac{x^3}{3}\\right) + 2\\left(\\frac{x^2}{2}\\right) - 5x + C = x^4 - 2x^3 + x^2 - 5x + C$$',
          },
          {
            qNumber: 19,
            marks: 5,
            question: 'Explain the business applications of quadratic functions in cost minimization and revenue maximization.',
            fullSolution: 'Quadratic functions P(Q) = aQ² + bQ + c have a parabolic vertex at Q = -b / (2a), allowing immediate determination of minimum production cost (when a > 0) or maximum revenue (when a < 0).',
          },
        ],
      },
      {
        sectionName: 'Group C [Long Answer Questions — 3 × 8 = 24 Marks]',
        instructions: 'Answer all three questions with complete step-by-step calculus and statistical derivations.',
        totalMarks: 24,
        questions: [
          {
            qNumber: 20,
            marks: 8,
            question: 'The demand function for a monopoly product is P = 100 - 0.5Q and the cost function is TC = 10Q + 200. (a) Determine the profit-maximizing output Q* and price P*. (b) Calculate the maximum profit. (c) What output maximizes total revenue TR?',
            fullSolution: '(a) TR = 100Q - 0.5Q² => MR = 100 - Q. MC = 10. MR = MC => 100 - Q = 10 => Q* = 90. Price P* = 100 - 0.5(90) = Rs. 55.\n(b) Maximum Profit: TR = 55 × 90 = 4,950; TC = 10(90) + 200 = 1,100; π = 4,950 - 1,100 = Rs. 3,850.\n(c) Max TR occurs when MR = 0 => 100 - Q = 0 => Q = 100 units.',
          },
          {
            qNumber: 21,
            marks: 8,
            question: 'From the following continuous distribution, calculate: (a) Median, (b) Quartile Deviation, and (c) Coefficient of Variation: Classes (0-10, 10-20, 20-30, 30-40, 40-50); Frequencies (5, 8, 15, 12, 10).',
            fullSolution: 'N = 50. cf: 5, 13, 28, 40, 50. Median class (N/2 = 25) is 20-30. Median = 20 + [(25 - 13)/15] × 10 = 20 + 8 = 28. Complete calculation of Q1, Q3, Quartile Deviation QD = (Q3 - Q1)/2, Mean X̄ = 27.8, σ = 11.97, and CV = 43.06%.',
          },
          {
            qNumber: 22,
            marks: 8,
            question: 'A company manufactures two types of products A and B. Product A requires 2 hours of machining and 1 hour of finishing; Product B requires 1 hour of machining and 2 hours of finishing. The factory has 80 hours of machining and 100 hours of finishing available per week. Profit per unit is Rs. 30 on A and Rs. 40 on B. Formulate the LPP, solve graphically, and state the maximum weekly profit.',
            fullSolution: 'Maximize Z = 30x + 40y subject to 2x + y ≤ 80, x + 2y ≤ 100, x, y ≥ 0. Feasible corner points: (0, 0), (40, 0), (20, 40), (0, 50). Values of Z: Z(0,0)=0; Z(40,0)=1,200; Z(20,40)=30(20)+40(40)=600+1600=2,200; Z(0,50)=2,000. Maximum profit is Rs. 2,200 by manufacturing 20 units of Product A and 40 units of Product B.',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // 3. NEB GRADE 11 FINANCE 75-MARK MODEL PAPER
  // =========================================================================
  {
    id: 'mp-g11-fin-2081',
    subjectId: 'g11-mgmt-fin',
    grade: '11',
    stream: 'management',
    title: 'NEB Grade 11 Board Model Examination — Finance (Code: 4171)',
    examinationType: 'neb_official_sample',
    academicYear: '2081',
    fullMarks: 75,
    passMarks: 27,
    timeAllowedHours: 3,
    specificationGridNotes:
      'Exact replication of the official CDC Grade 11 Finance Model Question Paper: Group A (11 × 1 = 11 VSAQs), Group B (8 × 5 = 40 Marks SAQs), Group C (3 × 8 = 24 Marks LAQs).',
    officialSourceUrl: 'https://www.collegenp.com/uploads/pdf/2021/07/class-11-finance-model-question.pdf',
    sections: [
      {
        sectionName: 'Group A [Very Short Answer Questions — 11 × 1 = 11 Marks]',
        instructions: 'Answer all eleven questions in brief.',
        totalMarks: 11,
        questions: [
          { qNumber: 1, marks: 1, question: 'Define financial management.', fullSolution: 'Refer to full solution in `q-g11-fin-mq-01`.' },
          { qNumber: 2, marks: 1, question: 'Calculate simple interest on Rs. 2,000 at 18% p.a. for 1 year.', fullSolution: 'SI = (2000 × 1 × 18)/100 = Rs. 360.' },
          { qNumber: 3, marks: 1, question: 'Distinguish between life insurance and non-life insurance.', fullSolution: 'Refer to full solution in `q-g11-fin-mq-03`.' },
          { qNumber: 4, marks: 1, question: 'What is a mutual fund?', fullSolution: 'Refer to full solution in `q-g11-fin-mq-04`.' },
          { qNumber: 5, marks: 1, question: 'Explain compounding with an example.', fullSolution: 'Refer to full solution in `q-g11-fin-mq-05`.' },
          { qNumber: 6, marks: 1, question: 'What is an ordinary annuity?', fullSolution: 'Refer to full solution in `q-g11-fin-mq-06`.' },
          { qNumber: 7, marks: 1, question: 'Define primary market in Nepal.', fullSolution: 'Refer to full solution in `q-g11-fin-mq-07`.' },
          { qNumber: 8, marks: 1, question: 'What does C-ASBA stand for in Nepal?', fullSolution: 'Refer to full solution in `q-g11-fin-mq-08`.' },
          { qNumber: 9, marks: 1, question: 'State the difference between money market and capital market instruments.', fullSolution: 'Refer to full solution in `q-g11-fin-mq-09`.' },
          { qNumber: 10, marks: 1, question: 'What is meant by the Net Asset Value (NAV) of a mutual fund?', fullSolution: 'Refer to full solution in `q-g11-fin-mq-10`.' },
          { qNumber: 11, marks: 1, question: 'Why is wealth maximization considered superior to profit maximization?', fullSolution: 'Refer to full solution in `q-g11-fin-mq-11`.' },
        ],
      },
      {
        sectionName: 'Group B [Short Answer Questions — 8 × 5 = 40 Marks]',
        instructions: 'Answer all eight questions.',
        totalMarks: 40,
        questions: [
          { qNumber: 12, marks: 5, question: 'Explain the three major managerial decision-making functions of a financial manager.', fullSolution: 'Refer to full solution in `q-g11-fin-mq-12`.' },
          { qNumber: 13, marks: 5, question: 'Calculate Total Shareholders’ Equity, Book Value per Share, and Market-to-Book Ratio.', fullSolution: 'Refer to full solution in `q-g11-fin-mq-13`.' },
          { qNumber: 14, marks: 5, question: 'Calculate expected total death claims, pure premium, and gross premium for life insurance.', fullSolution: 'Refer to full solution in `q-g11-fin-mq-14`.' },
          { qNumber: 15, marks: 5, question: 'Calculate the initial and year-end Net Asset Value (NAV) of the mutual fund scheme.', fullSolution: 'Refer to full solution in `q-g11-fin-mq-15`.' },
          { qNumber: 16, marks: 5, question: 'Calculate the Future Value (FV) at Year 3 for uneven cash flows at 10%.', fullSolution: 'Refer to full solution in `q-g11-fin-mq-16`.' },
          { qNumber: 17, marks: 5, question: 'Explain how a stock market quote on the Nepal Stock Exchange (NEPSE) is interpreted.', fullSolution: 'Refer to full solution in `q-g11-fin-mq-17`.' },
          { qNumber: 18, marks: 5, question: 'Explain the online C-ASBA system in Nepal and list its benefits for retail investors.', fullSolution: 'Refer to full solution in `q-g11-fin-mq-18`.' },
          { qNumber: 19, marks: 5, question: 'Compare debt financing and equity financing from the viewpoint of a startup in Nepal.', fullSolution: 'Refer to full solution in `q-g11-fin-mq-19`.' },
        ],
      },
      {
        sectionName: 'Group C [Long Answer Questions — 3 × 8 = 24 Marks]',
        instructions: 'Answer all three questions with complete schedule calculations and regulatory descriptions.',
        totalMarks: 24,
        questions: [
          { qNumber: 20, marks: 8, question: 'Calculate loan installment PMT, prepare 4-year amortization schedule, and determine interest/principal fractions in Years 2 and 3.', fullSolution: 'Refer to full solution in `q-g11-fin-mq-20`.' },
          { qNumber: 21, marks: 8, question: 'Explain the structure of the financial system in Nepal and the 4 tiers of commercial banking institutions (Classes A, B, C, D).', fullSolution: 'Refer to full solution in `q-g11-fin-mq-21`.' },
          { qNumber: 22, marks: 8, question: 'Compare Ordinary Equity Shares, Preference Shares, and Corporate Debentures from both issuer and investor perspectives.', fullSolution: 'Refer to full solution in `q-g11-fin-mq-22`.' },
        ],
      },
    ],
  },
];
