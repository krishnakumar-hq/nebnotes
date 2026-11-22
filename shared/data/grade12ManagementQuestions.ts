import { SolvedQuestion } from '../types';

/**
 * Grade 12 Management Stream Solved Examination Questions
 * Conforming strictly to SolvedQuestion in shared/types.ts
 */
export const GRADE12_MANAGEMENT_QUESTIONS: SolvedQuestion[] = [
  // ==========================================
  // BUSINESS MATHEMATICS: LEONTIEF INPUT-OUTPUT
  // ==========================================
  {
    id: 'q-g12-bmath-01',
    subjectId: 'g12-mgmt-bmath',
    chapterId: 'g12-bmath-c01',
    grade: '12',
    stream: 'management',
    type: 'numerical',
    questionText:
      'In a two-sector economy of Energy (E) and Manufacturing (M), technical matrix $A$ and final consumer demand vector $D$ are:\n$$A = \\begin{pmatrix} 0.10 & 0.20 \\\\ 0.30 & 0.40 \\end{pmatrix}, \\quad D = \\begin{pmatrix} 140 \\\\ 210 \\end{pmatrix}$$\n(a) Verify the Hawkins-Simon conditions for economic viability.\n(b) Using the matrix inverse method, determine the gross output required from both sectors.',
    marks: 5,
    difficulty: 'medium',
    curriculumRef: 'Unit 1: Matrices & Leontief Input-Output Analysis (CDC Ref 9740)',
    isModelQuestion: true,
    pastExamYear: 2080,
    givenData: ['A = [[0.10, 0.20], [0.30, 0.40]]', 'D = [140, 210]^T'],
    toCalculateOrProve: 'Gross output vector X = (I - A)⁻¹ D',
    relevantFormula: 'X = (I - A)^{-1} D, \\quad |I - A| > 0',
    intermediateSteps: [
      'Form (I - A) = [[0.90, -0.20], [-0.30, 0.60]].',
      'Hawkins-Simon check: 1 - 0.10 = 0.90 > 0, 1 - 0.40 = 0.60 > 0, and |I - A| = (0.90)(0.60) - (-0.20)(-0.30) = 0.54 - 0.06 = 0.48 > 0. Satisfied.',
      'Compute adjoint adj(I - A) = [[0.60, 0.20], [0.30, 0.90]].',
      'Compute inverse (I - A)⁻¹ = (1 / 0.48) * [[0.60, 0.20], [0.30, 0.90]].',
      'Multiply by demand D: X_E = [0.60(140) + 0.20(210)] / 0.48 = (84 + 42) / 0.48 = 126 / 0.48 = 262.50 units.',
      'X_M = [0.30(140) + 0.90(210)] / 0.48 = (42 + 189) / 0.48 = 231 / 0.48 = 481.25 units.',
    ],
    finalAnswer: 'Gross outputs: Energy X_E = 262.50 units, Manufacturing X_M = 481.25 units.',
    unit: 'units',
    conclusionOrNote: 'Both sectors produce strictly positive outputs exceeding final demand, confirming system viability.',
    status: 'verified',
    sourceReferences: [
      {
        name: 'CDC Grade 12 Business Mathematics Specification Grid',
        url: 'http://lib.moecdc.gov.np/elibrary/pages/download.php?direct=1&noattach=true&ref=9740&ext=pdf&k=',
        retrievedAt: '2026-10-23',
        license: 'public_curriculum',
      },
    ],
  },

  // ==========================================
  // BUSINESS MATHEMATICS: CONSUMER & PRODUCER SURPLUS
  // ==========================================
  {
    id: 'q-g12-bmath-02',
    subjectId: 'g12-mgmt-bmath',
    chapterId: 'g12-bmath-c03',
    grade: '12',
    stream: 'management',
    type: 'numerical',
    questionText:
      'The demand and supply functions for a product under competition are $P_d = 80 - Q^2$ and $P_s = 20 + 7Q$. Find the market equilibrium and calculate Consumer Surplus (CS) and Producer Surplus (PS).',
    marks: 5,
    difficulty: 'medium',
    curriculumRef: 'Unit 2: Definite Integrals & Surplus Analysis',
    isModelQuestion: true,
    pastExamYear: 2079,
    givenData: ['P_d = 80 - Q^2', 'P_s = 20 + 7Q'],
    toCalculateOrProve: 'Equilibrium (p₀, q₀), CS, and PS',
    relevantFormula: 'CS = \\int_0^{q_0} P_d dQ - p_0 q_0, \\quad PS = p_0 q_0 - \\int_0^{q_0} P_s dQ',
    intermediateSteps: [
      'Set P_d = P_s: 80 - Q² = 20 + 7Q => Q² + 7Q - 60 = 0 => (Q + 12)(Q - 5) = 0. Since Q > 0, q₀ = 5 units.',
      'Equilibrium price: p₀ = 20 + 7(5) = Rs. 55. Total revenue p₀·q₀ = 55 × 5 = Rs. 275.',
      'Compute CS: ∫_0^5 (80 - Q²) dQ - 275 = [80Q - Q³/3]_0^5 - 275 = (400 - 41.67) - 275 = Rs. 83.33.',
      'Compute PS: 275 - ∫_0^5 (20 + 7Q) dQ = 275 - [20Q + 3.5Q²]_0^5 = 275 - (100 + 87.5) = Rs. 87.50.',
    ],
    finalAnswer: 'Equilibrium: q₀ = 5, p₀ = Rs. 55; Consumer Surplus = Rs. 83.33, Producer Surplus = Rs. 87.50.',
    unit: 'Rs.',
    status: 'verified',
    sourceReferences: [
      {
        name: 'NEB Model Question Paper 2079 / 2023 Class 12 Business Math',
        url: 'https://www.collegenp.com/uploads/pdf/2023/04/neb-publishes-model-question-paper-for-class-12.pdf',
        retrievedAt: '2026-10-23',
        license: 'public_curriculum',
      },
    ],
  },

  // ==========================================
  // BUSINESS MATHEMATICS: BAYES' THEOREM
  // ==========================================
  {
    id: 'q-g12-bmath-03',
    subjectId: 'g12-mgmt-bmath',
    chapterId: 'g12-bmath-c06',
    grade: '12',
    stream: 'management',
    type: 'numerical',
    questionText:
      'Machines A, B, and C produce 50%, 30%, and 20% of an enterprise total output. The defect rates are 3%, 4%, and 5% respectively. An item selected at random is found defective. Find the probability that it was produced by Machine B.',
    marks: 5,
    difficulty: 'medium',
    curriculumRef: 'Unit 6: Advanced Probability & Bayes Theorem',
    isModelQuestion: true,
    givenData: ['P(A) = 0.50, P(B) = 0.30, P(C) = 0.20', 'P(D|A) = 0.03, P(D|B) = 0.04, P(D|C) = 0.05'],
    toCalculateOrProve: 'Posterior probability P(B|D)',
    relevantFormula: 'P(B|D) = \\frac{P(B)P(D|B)}{\\sum P(E_i)P(D|E_i)}',
    intermediateSteps: [
      'Total probability of defective item: P(D) = 0.50(0.03) + 0.30(0.04) + 0.20(0.05) = 0.015 + 0.012 + 0.010 = 0.037.',
      'Joint probability of B and defective: P(B ∩ D) = P(B) · P(D|B) = 0.30 × 0.04 = 0.012.',
      'Apply Bayes Theorem: P(B|D) = 0.012 / 0.037 = 12 / 37 ≈ 0.3243.',
    ],
    finalAnswer: 'P(B|D) = 12/37 ≈ 0.3243 (32.43%).',
    status: 'verified',
    sourceReferences: [
      {
        name: 'CDC Grade 12 Business Mathematics Curriculum Ref 9740',
        url: 'http://lib.moecdc.gov.np/elibrary/pages/download.php?direct=1&noattach=true&ref=9740&ext=pdf&k=',
        retrievedAt: '2026-10-23',
        license: 'public_curriculum',
      },
    ],
  },

  // ==========================================
  // ACCOUNTING: FORFEITURE & RE-ISSUE OF SHARES
  // ==========================================
  {
    id: 'q-g12-acc-c02-01',
    subjectId: 'g12-mgmt-acc',
    chapterId: 'g12-acc-c02',
    grade: '12',
    stream: 'management',
    type: 'numerical',
    questionText:
      'Himalayan Agro Industries Ltd. forfeited 400 shares of Rs. 100 each issued at 20% premium (payable on allotment) for non-payment of allotment of Rs. 50 (including premium) and call of Rs. 40. Application was Rs. 30. Later, 300 of these shares were re-issued as fully paid-up at Rs. 85 per share. Pass journal entries for forfeiture, re-issue, and transfer to Capital Reserve.',
    marks: 6,
    difficulty: 'hard',
    curriculumRef: 'Unit 2: Accounting for Share Capital (Company Act 2063)',
    isModelQuestion: true,
    pastExamYear: 2079,
    givenData: ['400 shares forfeited', 'Par Rs. 100, Premium Rs. 20 (on allotment)', 'Paid: Application Rs. 30', 'Re-issue: 300 shares @ Rs. 85'],
    toCalculateOrProve: 'Forfeiture, re-issue, and capital reserve journal entries',
    relevantFormula: 'Capital Reserve = (Paid per share - Discount on reissue) * Reissued shares',
    intermediateSteps: [
      'Forfeiture entry: Premium was unpaid, so Securities Premium is debited. Dr. Share Capital (400 × 100) Rs. 40,000; Dr. Securities Premium (400 × 20) Rs. 8,000; Cr. Share Allotment (400 × 50) Rs. 20,000; Cr. Share Call (400 × 40) Rs. 16,000; Cr. Share Forfeiture (400 × 30 paid) Rs. 12,000.',
      'Re-issue entry for 300 shares @ 85: Dr. Bank (300 × 85) Rs. 25,500; Dr. Share Forfeiture (300 × 15 discount) Rs. 4,500; Cr. Share Capital (300 × 100) Rs. 30,000.',
      'Capital Reserve calculation: Forfeited per share = Rs. 30. Discount on re-issue = Rs. 15. Net profit per share = Rs. 15. Total for 300 shares = 300 × 15 = Rs. 4,500. Dr. Share Forfeiture Rs. 4,500; Cr. Capital Reserve Rs. 4,500.',
    ],
    finalAnswer: 'Journal entries passed. Capital Reserve Transfer = Rs. 4,500.',
    unit: 'Rs.',
    status: 'verified',
    sourceReferences: [
      {
        name: 'NEB Model Question Paper 2079 Principles of Accounting',
        url: 'https://prasiddhaacharya.com.np/neb/class-12-account',
        retrievedAt: '2026-10-23',
        license: 'public_curriculum',
      },
    ],
  },

  // ==========================================
  // ACCOUNTING: STORE LEDGER FIFO & EOQ
  // ==========================================
  {
    id: 'q-g12-acc-c09-01',
    subjectId: 'g12-mgmt-acc',
    chapterId: 'g12-acc-c09',
    grade: '12',
    stream: 'management',
    type: 'numerical',
    questionText:
      'Given Annual Requirement A = 10,000 units, Ordering Cost O = Rs. 200, and Carrying Cost C = Rs. 4 per unit, compute Economic Order Quantity (EOQ). Also, record the issue of 500 units under FIFO from an opening inventory of 400 units @ Rs. 10 and purchase of 600 units @ Rs. 12.',
    marks: 5,
    difficulty: 'medium',
    curriculumRef: 'Unit 9: Accounting for Materials & Inventory Control',
    isModelQuestion: true,
    givenData: ['A = 10,000 units', 'O = Rs. 200', 'C = Rs. 4', 'Opening = 400 @ 10', 'Purchase = 600 @ 12', 'Issue = 500 units'],
    toCalculateOrProve: 'EOQ and FIFO issue cost',
    relevantFormula: 'EOQ = \\sqrt{\\frac{2AO}{C}}',
    intermediateSteps: [
      'EOQ = √[(2 × 10,000 × 200) / 4] = √[4,000,000 / 4] = √1,000,000 = 1,000 units.',
      'Number of orders = 10,000 / 1,000 = 10 orders per year.',
      'Under FIFO, issue 500 units: 400 units from opening stock @ Rs. 10 = Rs. 4,000, plus 100 units from purchase @ Rs. 12 = Rs. 1,200. Total Issue Cost = Rs. 5,200.',
      'Remaining inventory balance: 500 units @ Rs. 12 = Rs. 6,000.',
    ],
    finalAnswer: 'EOQ = 1,000 units (10 orders); FIFO Issue Value = Rs. 5,200; Closing Inventory = Rs. 6,000.',
    unit: 'Rs.',
    status: 'verified',
    sourceReferences: [
      {
        name: 'Prasiddha Acharya Class 12 Account Portal',
        url: 'https://prasiddhaacharya.com.np/neb/class-12-account',
        retrievedAt: '2026-10-23',
        license: 'public_curriculum',
      },
    ],
  },

  // ==========================================
  // ECONOMICS: LASPEYRES & PAASCHE INDEX NUMBERS
  // ==========================================
  {
    id: 'q-g12-eco-01',
    subjectId: 'g12-mgmt-eco',
    chapterId: 'g12-eco-c06',
    grade: '12',
    stream: 'management',
    type: 'numerical',
    questionText:
      'From the following consumer price data, compute (a) Laspeyres Price Index and (b) Paasche Price Index for year 2080 taking 2075 as base year:\n∑ p₀q₀ = 7,400, ∑ p₁q₀ = 10,700, ∑ p₀q₁ = 9,070, ∑ p₁q₁ = 13,130.',
    marks: 5,
    difficulty: 'medium',
    curriculumRef: 'Unit 6: Quantitative Analysis in Economics',
    isModelQuestion: true,
    pastExamYear: 2079,
    givenData: ['∑ p₀q₀ = 7,400', '∑ p₁q₀ = 10,700', '∑ p₀q₁ = 9,070', '∑ p₁q₁ = 13,130'],
    toCalculateOrProve: 'Laspeyres Index P_01^L and Paasche Index P_01^P',
    relevantFormula: 'P_{01}^L = \\frac{\\sum p_1 q_0}{\\sum p_0 q_0} \\times 100, \\quad P_{01}^P = \\frac{\\sum p_1 q_1}{\\sum p_0 q_1} \\times 100',
    intermediateSteps: [
      'Laspeyres Price Index P_01^L = (10,700 / 7,400) × 100 = 144.59.',
      'Paasche Price Index P_01^P = (13,130 / 9,070) × 100 = 144.76.',
      'Both indices demonstrate an inflation rate of approximately 44.6% to 44.8% between 2075 and 2080.',
    ],
    finalAnswer: 'Laspeyres Index = 144.59, Paasche Index = 144.76.',
    status: 'verified',
    sourceReferences: [
      {
        name: 'Gurubaa Class 12 Economics Reference',
        url: 'https://gurubaa.com/notes/class-12-notes/',
        retrievedAt: '2026-10-23',
        license: 'public_curriculum',
      },
    ],
  },

  // ==========================================
  // SOCIAL STUDIES: EXTRAORDINARY WRIT JURISDICTION
  // ==========================================
  {
    id: 'q-g12-soc-01',
    subjectId: 'g12-comp-social',
    chapterId: 'g12-soc-c08',
    grade: '12',
    stream: 'general',
    type: 'sa',
    questionText:
      'Explain the extraordinary writ jurisdiction of the Supreme Court of Nepal under Article 133 of the Constitution of Nepal 2072 and define the five types of constitutional writs.',
    marks: 5,
    difficulty: 'medium',
    curriculumRef: 'Unit 8: Constitution and Civic Awareness (0061)',
    isModelQuestion: true,
    givenData: ['Constitution of Nepal 2072, Article 133'],
    toCalculateOrProve: 'Explanation of five constitutional writs',
    relevantFormula: 'Article 133 extraordinary jurisdiction',
    intermediateSteps: [
      'Article 133(2) empowers the Supreme Court to issue appropriate orders and writs for enforcement of fundamental rights.',
      '1. Habeas Corpus (बन्दीप्रत्यक्षीकरण): Issued to free an illegally detained person.',
      '2. Mandamus (परमादेश): Commands a public authority to perform its mandatory statutory duty.',
      '3. Prohibition (प्रतिषेध): Restrains an inferior court or tribunal from exceeding its lawful jurisdiction.',
      '4. Certiorari (उत्प्रेषण): Quashes an unlawful order passed without or in excess of jurisdiction.',
      '5. Quo Warranto (अधिकारपृच्छा): Inquires into the legal authority of a person holding a public office.',
    ],
    finalAnswer: 'Comprehensive analysis of Article 133 and five writs provided.',
    status: 'verified',
    sourceReferences: [
      {
        name: 'Prasiddha Acharya Class 12 Social Studies Reference',
        url: 'https://prasiddhaacharya.com.np/neb/class-12-social',
        retrievedAt: '2026-10-23',
        license: 'public_curriculum',
      },
    ],
  },
];
