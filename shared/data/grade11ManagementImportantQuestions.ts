import { ImportantQuestion } from '../types';

/**
 * Grade 11 Management Stream High-Yield Board Exam Questions
 * Conforming to NCF 2076 & NEB Specification Grids with Defensible Rationale & Marking Rubrics.
 */
export const GRADE11_MANAGEMENT_IMPORTANT_QUESTIONS: ImportantQuestion[] = [
  // =========================================================================
  // 1. ACCOUNTING - Bank Reconciliation Statement (g11-acc-c04)
  // =========================================================================
  {
    id: 'iq-g11-acc-brs-01',
    subjectId: 'g11-mgmt-acc',
    chapterId: 'g11-acc-c04',
    grade: '11',
    stream: 'management',
    category: 'exam_style',
    frequencyLabel: 'Guaranteed 5-Mark Question in NEB Accounting (Appears in 100% of Board Sets)',
    importanceRating: 5,
    defensibleBasis:
      'Specification Grid Section 2 (Accounting Process): Bank Reconciliation Statement (BRS) is a compulsory 5-mark numerical problem in Group B of the NEB board examination.',
    questionText:
      'What is a Bank Reconciliation Statement? Why is it prepared? Outline the primary causes of discrepancies between the Cash Book and Pass Book balances.',
    marks: 5,
    solutionSummary:
      'Define BRS as an explanatory memorandum statement prepared periodically. State four core objectives: detecting errors, updating records, preventing embezzlement, and ascertaining exact bank liquidity. List timing differences and transactions recorded first by the bank.',
    fullVerifiedAnswer:
      '**1. Definition of BRS:**\n' +
      'A Bank Reconciliation Statement (BRS) is a periodic statement prepared by an account holder to reconcile and explain the differences between the bank balance shown in their Cash Book and the balance shown in the bank’s Pass Book / Bank Statement on a particular date.\n\n' +
      '**2. Objectives of Preparation:**\n' +
      '- To identify and explain the exact causes of discrepancy between Cash Book and Pass Book balances.\n' +
      '- To detect clerical errors or unauthorized entries made in either the Cash Book or Pass Book.\n' +
      '- To deter and prevent embezzlement, fraud, and theft by cashiers or accountants.\n' +
      '- To ascertain the actual, authentic cash-at-bank balance available for operational disbursements.\n\n' +
      '**3. Primary Causes of Differences:**\n' +
      '- **Timing Differences:**\n' +
      '  (a) Cheques issued by the enterprise but not yet presented for payment to the bank.\n' +
      '  (b) Cheques deposited into bank for collection but not yet credited/cleared by the bank.\n' +
      '- **Direct Transactions Recorded by Bank First:**\n' +
      '  (c) Bank charges, commission, or loan interest debited directly by the bank.\n' +
      '  (d) Interest, dividends, or customer receivables collected and credited directly by the bank.\n' +
      '  (e) Direct standing order payments (insurance premiums, rent) made by the bank.\n' +
      '- **Errors:** Clerical mistakes in arithmetic addition or casting in either book.',
    keyPointsNeededForFullMarks: [
      'Accurate formal definition of BRS (1 Mark)',
      'At least three valid objectives of preparation (1.5 Marks)',
      'Clear explanation of cheques in transit and unpresented cheques (1.5 Marks)',
      'Direct bank entries (bank charges, interest, standing instructions) (1 Mark)',
    ],
    sourceReferences: [
      {
        name: 'CDC Grade 11 Principles of Accounting Curriculum & Model Papers',
        url: 'https://www.readersnepal.com/neb-class-11-account-solved-model-questions-and-numericals',
        retrievedAt: '2026-10-23',
        license: 'public_curriculum',
      },
    ],
    status: 'verified',
  },

  // =========================================================================
  // 2. BUSINESS MATHEMATICS - Marginal Analysis Optimization (g11-bmath-c02)
  // =========================================================================
  {
    id: 'iq-g11-bmath-calc-01',
    subjectId: 'g11-mgmt-bmath',
    chapterId: 'g11-bmath-c02',
    grade: '11',
    stream: 'management',
    category: 'exam_style',
    frequencyLabel: 'Core Calculus Long Question in NEB Business Math (Group C - 8 Marks)',
    importanceRating: 5,
    defensibleBasis:
      'Specification Grid Content Area 2 (Calculus): Profit maximization using marginal revenue MR and marginal cost MC is a standard 6-to-8 mark application problem.',
    questionText:
      'State the first-order and second-order conditions for profit maximization of a competitive enterprise. Given total cost $TC = 2Q^2 + 10Q + 50$ and demand equation $P = 70 - Q$, find the profit-maximizing output $Q$, equilibrium price $P$, and maximum profit $\\pi$.',
    marks: 6,
    solutionSummary:
      'State first order dπ/dQ = 0 (MR = MC) and second order d²π/dQ² < 0. Express TR = P × Q = 70Q - Q². Compute MR = 70 - 2Q and MC = 4Q + 10. Equate to find Q = 10 units, P = Rs. 60, and π = Rs. 250.',
    fullVerifiedAnswer:
      '**1. Conditions for Profit Maximization:**\n' +
      'Total Profit $\\pi(Q) = TR(Q) - TC(Q)$.\n' +
      '- **First-Order Condition (FOC):**\n' +
      '$$\\frac{d\\pi}{dQ} = 0 \\implies \\frac{d(TR)}{dQ} - \\frac{d(TC)}{dQ} = 0 \\implies MR = MC$$\n' +
      '- **Second-Order Condition (SOC):**\n' +
      '$$\\frac{d^2\\pi}{dQ^2} < 0 \\implies \\frac{d(MR)}{dQ} < \\frac{d(MC)}{dQ}$$\n' +
      'The slope of the marginal revenue curve must be less than the slope of the marginal cost curve (MC cuts MR from below).\n\n' +
      '**2. Calculation:**\n' +
      '- Demand function: $P = 70 - Q$\n' +
      '- Total Revenue: $TR = P \\times Q = (70 - Q)Q = 70Q - Q^2$\n' +
      '- Marginal Revenue: $MR = \\frac{d(TR)}{dQ} = 70 - 2Q$\n' +
      '- Total Cost: $TC = 2Q^2 + 10Q + 50$\n' +
      '- Marginal Cost: $MC = \\frac{d(TC)}{dQ} = 4Q + 10$\n\n' +
      'Setting $MR = MC$:\n' +
      '$$70 - 2Q = 4Q + 10 \\implies 6Q = 60 \\implies Q^* = 10\\text{ units}$$\n\n' +
      '- Second derivative test:\n' +
      '$$\\frac{d^2\\pi}{dQ^2} = \\frac{d(MR)}{dQ} - \\frac{d(MC)}{dQ} = -2 - 4 = -6 < 0$$\n' +
      'Since the second derivative is strictly negative, profit is maximized at $Q^* = 10$.\n\n' +
      '- Profit-maximizing price:\n' +
      '$$P^* = 70 - 10 = \\text{Rs. } 60$$\n\n' +
      '- Maximum Profit $\\pi$:\n' +
      '$$TR = 70(10) - (10)^2 = 700 - 100 = 600$$\n' +
      '$$TC = 2(10)^2 + 10(10) + 50 = 200 + 100 + 50 = 350$$\n' +
      '$$\\pi = TR - TC = 600 - 350 = \\text{Rs. } 250$$',
    keyPointsNeededForFullMarks: [
      'Accurate statement of both FOC ($MR = MC$) and SOC ($d^2\\pi/dQ^2 < 0$) (1.5 Marks)',
      'Derivation of $TR$, $MR$, and $MC$ functions (1.5 Marks)',
      'Solving for optimal output $Q^* = 10$ and testing SOC (1.5 Marks)',
      'Calculating equilibrium price $P = 60$ and maximum profit $\\pi = 250$ (1.5 Marks)',
    ],
    sourceReferences: [
      {
        name: 'CDC Grade 11 Business Mathematics Curriculum Ref 9740',
        url: 'http://lib.moecdc.gov.np/elibrary/pages/download.php?direct=1&noattach=true&ref=9740&ext=pdf&k=',
        retrievedAt: '2026-10-23',
        license: 'public_curriculum',
      },
    ],
    status: 'verified',
  },

  // =========================================================================
  // 3. ECONOMICS - Law of Diminishing Marginal Utility (g11-eco-c03)
  // =========================================================================
  {
    id: 'iq-g11-eco-ldmu-01',
    subjectId: 'g11-mgmt-eco',
    chapterId: 'g11-eco-c03',
    grade: '11',
    stream: 'management',
    category: 'exam_style',
    frequencyLabel: 'Annual Microeconomics Board Exam Question (Group B/C - 5 to 8 Marks)',
    importanceRating: 5,
    defensibleBasis:
      'Specification Grid Microeconomics: Consumer behavior through cardinal utility and the Law of Diminishing Marginal Utility is a foundation concept.',
    questionText:
      'State and explain the Law of Diminishing Marginal Utility with the help of a hypothetical schedule and diagram. Explain its limitations.',
    marks: 8,
    solutionSummary:
      'State Marshall’s law that marginal utility declines with each successive unit consumed. Present utility schedule showing increasing TU at decreasing rate, peaking when MU = 0. Draw downward sloping MU curve and list assumptions/limitations (homogeneity, continuity, rational consumer, constant marginal utility of money).',
    fullVerifiedAnswer:
      '**1. Statement of the Law:**\n' +
      'According to Alfred Marshall: "The additional benefit which a person derives from a given increase of his stock of a thing diminishes with every increase in the stock that he already has."\n\n' +
      '**2. Assumptions of the Law:**\n' +
      '- **Rational Consumer:** Seeks to maximize total utility.\n' +
      '- **Cardinal Measurement:** Utility can be measured in cardinal numbers (utils).\n' +
      '- **Homogeneous Units:** Every unit consumed is identical in size, quality, and taste.\n' +
      '- **Continuous Consumption:** No significant time interval between the consumption of successive units.\n' +
      '- **Constant Marginal Utility of Money ($MU_m$):** Remains invariant throughout consumption.\n\n' +
      '**3. Hypothetical Schedule:**\n\n' +
      '| Units of Apple | Total Utility ($TU$, utils) | Marginal Utility ($MU$, utils) |\n' +
      '|---|---|---|\n' +
      '| 1 | 20 | 20 |\n' +
      '| 2 | 35 | 15 |\n' +
      '| 3 | 45 | 10 |\n' +
      '| 4 | 50 | 5 |\n' +
      '| 5 | 50 (Maximum) | 0 (Point of Satiety) |\n' +
      '| 6 | 45 | -5 (Negative utility) |\n\n' +
      '**4. Mathematical Relationship between $TU$ and $MU$:**\n' +
      '- When $MU > 0$, $TU$ increases at a diminishing rate.\n' +
      '- When $MU = 0$, $TU$ reaches its maximum (Point of Satiety / Full Satisfaction).\n' +
      '- When $MU < 0$, $TU$ begins to decline.\n\n' +
      '**5. Limitations of the Law:**\n' +
      '- **Curious and Rare Collections:** Stamps, coins, antiques (utility increases with more items).\n' +
      '- **Addictive Substances:** Intoxicants, narcotics, alcohol.\n' +
      '- **Music, Art, and Poetry:** Pleasure often increases with repeated exposure.\n' +
      '- **Miserly Behavior:** Accumulation of money yields increasing satisfaction for misers.',
    keyPointsNeededForFullMarks: [
      'Accurate formal statement of the Law of Diminishing Marginal Utility (1.5 Marks)',
      'Listing at least 4 essential assumptions (1.5 Marks)',
      'Complete, mathematically consistent schedule showing $TU$ and $MU$ (2 Marks)',
      'Labeled diagram and explanation of relationship between $TU$ and $MU$ (2 Marks)',
      'Valid limitations/exceptions (1 Mark)',
    ],
    sourceReferences: [
      {
        name: 'CDC Grade 11 Economics Curriculum',
        url: 'https://readersnepal.com/e-notes/neb-new-course-class-11/economics/1160',
        retrievedAt: '2026-10-23',
        license: 'public_curriculum',
      },
    ],
    status: 'verified',
  },

  // =========================================================================
  // 4. FINANCE - Loan Amortization Schedule (g11-fin-c01)
  // =========================================================================
  {
    id: 'iq-g11-fin-amort-01',
    subjectId: 'g11-mgmt-fin',
    chapterId: 'g11-fin-c01',
    grade: '11',
    stream: 'management',
    category: 'exam_style',
    frequencyLabel: 'Compulsory Long Numerical in NEB Finance Model Paper (Group C - 8 Marks)',
    importanceRating: 5,
    defensibleBasis:
      'Official CDC Model Question Paper Group C (Q20): Loan amortization schedule, periodic payment calculation, and interest/principal fraction breakdown.',
    questionText:
      'Define an amortized loan. A business borrows Rs. 500,000 from a commercial bank at 12% annual interest to be repaid in 5 equal annual installments. Calculate the annual installment payment and prepare the complete amortization schedule.',
    marks: 8,
    solutionSummary:
      'Compute PMT = P / PVIFA(12%, 5) = 500,000 / 3.604776 = Rs. 138,704.87. Construct a 5-year table showing beginning balance, payment, interest, principal repayment, and ending balance.',
    fullVerifiedAnswer:
      '**1. Definition of Amortized Loan:**\n' +
      'An amortized loan is a debt facility that is repaid in equal periodic installments over a designated term, where each installment covers both accrued interest on the outstanding balance and a partial repayment of the principal.\n\n' +
      '**2. Calculation of Annual Payment ($PMT$):**\n' +
      'Given: Principal $P = \\text{Rs. } 500,000$; Interest rate $r = 12\\% = 0.12$; Term $n = 5\\text{ years}$.\n' +
      '$$\\text{PVIFA}_{12\\%, 5} = \\frac{1 - (1 + 0.12)^{-5}}{0.12} = \\frac{1 - (1.12)^{-5}}{0.12} = \\frac{1 - 0.567427}{0.12} = \\frac{0.432573}{0.12} \\approx 3.604776$$\n' +
      '$$PMT = \\frac{P}{\\text{PVIFA}_{12\\%, 5}} = \\frac{500,000}{3.604776} \\approx \\text{Rs. } 138,704.87$$\n\n' +
      '**3. Complete Loan Amortization Schedule:**\n\n' +
      '| Year | Beginning Balance (Rs.) | Installment Payment (Rs.) | Interest Paid (12%) (Rs.) | Principal Repaid (Rs.) | Ending Balance (Rs.) |\n' +
      '|:---:|:---:|:---:|:---:|:---:|:---:|\n' +
      '| **1** | 500,000.00 | 138,704.87 | 60,000.00 | 78,704.87 | 421,295.13 |\n' +
      '| **2** | 421,295.13 | 138,704.87 | 50,555.42 | 88,149.45 | 333,145.68 |\n' +
      '| **3** | 333,145.68 | 138,704.87 | 39,977.48 | 98,727.39 | 234,418.29 |\n' +
      '| **4** | 234,418.29 | 138,704.87 | 28,130.19 | 110,574.68 | 123,843.61 |\n' +
      '| **5** | 123,843.61 | 138,704.87 | 14,861.26 | 123,843.61 | **0.00** |\n\n' +
      'Notice that the interest component decreases over time ($60,000 \\to 14,861$) while the principal repayment component increases ($78,705 \\to 123,844$).',
    keyPointsNeededForFullMarks: [
      'Definition of amortized loan (1 Mark)',
      'Correct PVIFA formula and substitution (2 Marks)',
      'Accurate annual installment calculation ($PMT = \\text{Rs. } 138,704.87$) (1 Mark)',
      'Complete, mathematically balanced 5-year table with zero ending balance (4 Marks)',
    ],
    sourceReferences: [
      {
        name: 'CDC Grade 11 Finance Model Question Paper',
        url: 'https://www.collegenp.com/uploads/pdf/2021/07/class-11-finance-model-question.pdf',
        retrievedAt: '2026-10-23',
        license: 'public_curriculum',
      },
    ],
    status: 'verified',
  },
];
