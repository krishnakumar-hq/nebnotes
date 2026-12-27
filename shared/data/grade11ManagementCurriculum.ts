import { CANONICAL_GRADE11_COMPUTER_SUBJECT } from './grade11ComputerChapters';
import { Subject, Chapter } from '../types';

/**
 * Grade 11 Management Stream Verified Subjects
 * Conforming to NCF 2076 & NEB Specification Grids
 */
export const GRADE11_MANAGEMENT_SUBJECTS: Subject[] = [
  {
    id: 'g11-mgmt-acc',
    code: 'Acc.103',
    nebSubjectCode: '1031',
    cdcCurriculumCode: 'Acc. 103',
    name: 'Principles of Accounting I',
    nepaliName: 'लेखाविधि सिद्धान्त १ (कक्षा ११)',
    grade: '11',
    stream: 'management',
    category: 'stream_core',
    description:
      'Bookkeeping concepts, Accounting Equation, Journal, Subsidiary Books, Triple Column Cash Book, Ledger, Trial Balance, Bank Reconciliation Statement (BRS), Depreciation (SLM/DBM), Reserve & Provisions, Final Accounts of Sole Proprietorship, Non-Profit Accounting, Incomplete Records, and Government Accounting in Nepal (AGF 203, 208, 209, 210).',
    creditHours: 5,
    workingHours: 160,
    theoryMarks: 75,
    practicalMarks: 25,
    iconName: 'Coins',
    colorScheme: 'teal',
    totalChapters: 12,
    availableResourcesCount: 36,
  },
  {
    id: 'g11-mgmt-eco',
    code: 'Eco.303',
    nebSubjectCode: '3031',
    cdcCurriculumCode: 'Eco. 303',
    name: 'Economics I',
    nepaliName: 'अर्थशास्त्र १ (कक्षा ११)',
    grade: '11',
    stream: 'management',
    category: 'stream_core',
    description:
      'Basic Concepts (Wealth, Welfare, Scarcity, PPC), Microeconomics (Demand, Supply, Market Equilibrium, Price/Income/Cross Elasticity), Consumer Behavior (Cardinal Utility, Law of Diminishing Marginal Utility), Production Theory (Law of Variable Proportions, Returns to Scale), Macroeconomics (National Income GDP, GNP, NNP, NI, PI, DI, Real vs Nominal GDP), Development Economics, and Nepalese Economy.',
    creditHours: 5,
    workingHours: 160,
    theoryMarks: 75,
    practicalMarks: 25,
    iconName: 'TrendingUp',
    colorScheme: 'emerald',
    totalChapters: 10,
    availableResourcesCount: 32,
  },
  {
    id: 'g11-mgmt-bus',
    code: 'Bus.215',
    nebSubjectCode: '2151',
    cdcCurriculumCode: 'Bst. 215',
    name: 'Business Studies I',
    nepaliName: 'व्यावसायिक अध्ययन १ (कक्षा ११)',
    grade: '11',
    stream: 'management',
    category: 'stream_core',
    description:
      'Introduction to Business, Evolution & Social Responsibility, Entrepreneurship & Business Startup Registration in Nepal, Forms of Business Ownership (Sole Proprietorship, Partnership, Company, Co-operatives, Public Enterprises), Business Support Agencies (FNCCI, CNI, NCC), Office Management, Filing & Indexing, Record Management, and Business Communication.',
    creditHours: 5,
    workingHours: 160,
    theoryMarks: 75,
    practicalMarks: 25,
    iconName: 'Briefcase',
    colorScheme: 'slate',
    totalChapters: 10,
    availableResourcesCount: 26,
  },
  {
    id: 'g11-mgmt-bmath',
    code: 'B.Mat.405',
    nebSubjectCode: '4051',
    cdcCurriculumCode: 'Bmt. 405',
    name: 'Business Mathematics',
    nepaliName: 'व्यावसायिक गणित (कक्षा ११)',
    grade: '11',
    stream: 'management',
    category: 'optional_2',
    description:
      'Algebra (Linear functions, demand/supply curves, break-even, quadratic optimization, exponential & log models), Calculus (Limits, derivatives, marginal cost/revenue/profit, indefinite integrals), Financial Mathematics (Present worth, discount, annuities), Linear Programming (Graphical optimization), Statistics (Central tendency, dispersion, CV), Probability, and MS Excel formula implementations.',
    creditHours: 5,
    workingHours: 160,
    theoryMarks: 75,
    practicalMarks: 25,
    iconName: 'Calculator',
    colorScheme: 'coral',
    totalChapters: 6,
    availableResourcesCount: 30,
  },
  {
    id: 'g11-mgmt-fin',
    code: 'Fin.417',
    nebSubjectCode: '4171',
    cdcCurriculumCode: 'Fin. 417',
    name: 'Finance',
    nepaliName: 'वित्तशास्त्र (कक्षा ११)',
    grade: '11',
    stream: 'management',
    category: 'optional_1',
    description:
      'Financial Management Goals, Financial Institutions & Markets in Nepal, Life vs Non-Life Insurance, Mutual Funds (NAV), Time Value of Money (Compounding, Discounting, Annuities), Shareholder Equity & Book Value per Share, Stock Market Quote Interpretation (NEPSE, C-ASBA), and Loan Amortization Schedules.',
    creditHours: 5,
    workingHours: 160,
    theoryMarks: 75,
    practicalMarks: 25,
    iconName: 'Coins',
    colorScheme: 'teal',
    totalChapters: 7,
    availableResourcesCount: 24,
  },
  {
    id: 'g11-mgmt-mkt',
    code: 'Mkt.307',
    nebSubjectCode: '3071',
    cdcCurriculumCode: 'Mkt. 307',
    name: 'Marketing',
    nepaliName: 'बजारशास्त्र (कक्षा ११)',
    grade: '11',
    stream: 'management',
    category: 'optional_1',
    description:
      'Nature & Concepts of Marketing, Marketing Mix (4Ps), Marketing Environment (Micro & Macro), Consumer Buyer Behavior, Market Segmentation & Target Marketing, Wholesalers & Retailers in Nepal distribution channels, and Marketing Information Systems (MIS).',
    creditHours: 5,
    workingHours: 160,
    theoryMarks: 75,
    practicalMarks: 25,
    iconName: 'TrendingUp',
    colorScheme: 'coral',
    totalChapters: 6,
    availableResourcesCount: 24,
  },
  {
    id: 'g11-mgmt-hotel',
    code: 'Hot.439',
    nebSubjectCode: '4391',
    cdcCurriculumCode: 'Hot. 439',
    name: 'Hotel Management',
    nepaliName: 'होटेल व्यवस्थापन (कक्षा ११)',
    grade: '11',
    stream: 'management',
    category: 'optional_2',
    description:
      'Hospitality Industry Overview, Hotel Classifications (Downtown vs Resort, Chain Hotels), Front Office Operations (Telephone etiquette, Key controls, GRE, FIT), Housekeeping Responsibilities (Room Attendant duties), Food & Beverage Service (F&B Outlets, Restaurant cover layouts, Maître d\'hôtel), Food Production (Garde Manger), and Large Hotel Organization Hierarchy.',
    creditHours: 5,
    workingHours: 160,
    theoryMarks: 50,
    practicalMarks: 50,
    iconName: 'Sparkles',
    colorScheme: 'amber',
    totalChapters: 6,
    availableResourcesCount: 20,
  },
  {
    id: 'g11-mgmt-tourism',
    code: 'Tou.305',
    nebSubjectCode: '3051',
    cdcCurriculumCode: 'Tou. 305',
    name: 'Tourism and Mountaineering Studies',
    nepaliName: 'पर्यटन तथा पर्वतारोहण अध्ययन (कक्षा ११)',
    grade: '11',
    stream: 'management',
    category: 'optional_2',
    description:
      'Concepts of Tourism, Tourist Motivation (Allocentric vs Psychocentric), Tourism Products of Nepal (Terai National Parks, Cultural Heritage, Homestays), Adventure Tourism, Mountain Geography of Nepal (8000m peaks), Health Hazards in Mountaineering (AMS, Frostbite), and Mountaineering Expedition Rules, Royalties & Permits under Nepal Tourism Board (NTB) & Department of Tourism.',
    creditHours: 5,
    workingHours: 160,
    theoryMarks: 50,
    practicalMarks: 50,
    iconName: 'Globe',
    colorScheme: 'emerald',
    totalChapters: 6,
    availableResourcesCount: 20,
  },
  {
    id: 'g11-soc',
    code: 'Soc.005',
    nebSubjectCode: '0051',
    cdcCurriculumCode: 'Soc. 005',
    name: 'Social Studies & Life Skills',
    nepaliName: 'सामाजिक अध्ययन तथा जीवनोपयोगी शिक्षा (कक्षा ११)',
    grade: '11',
    applicableStreams: ['science', 'management', 'humanities', 'education', 'law'],
        category: 'compulsory',
    description:
      'Contemporary Nepali Society, Constitution & Democratic Governance, Federal Structure of Nepal, Cultural Heritage, Sustainable Economic Development, Environment and Disaster Management, and Critical Life Skills (Communication, Empathy, Problem Solving).',
    creditHours: 4,
    workingHours: 128,
    theoryMarks: 75,
    practicalMarks: 25,
    iconName: 'Globe',
    colorScheme: 'amber',
    totalChapters: 10,
    availableResourcesCount: 22,
  },
  CANONICAL_GRADE11_COMPUTER_SUBJECT,
];

/**
 * Grade 11 Management Stream Verified Chapters
 */
export const GRADE11_MANAGEMENT_CHAPTERS: Chapter[] = [
  // ==========================================
  // BUSINESS MATHEMATICS (All 6 Domains)
  // ==========================================
  {
    id: 'g11-bmath-c01',
    subjectId: 'g11-mgmt-bmath',
    number: 1,
    title: 'Algebra & Functions in Business',
    nepaliTitle: 'बीजगणित तथा व्यावसायिक फलनहरू',
    description:
      'Linear functions, demand, supply, cost, revenue, profit functions, market equilibrium, break-even analysis, quadratic functions, exponential and logarithmic models, and Excel formulas.',
    topics: [
      'Linear Equations and Slope-Intercept Form (y = mx + c)',
      'Demand Function: Qd = a - bP and Supply Function: Qs = -c + dP',
      'Market Equilibrium Price and Quantity: Qd = Qs',
      'Total Cost (TC = TFC + TVC), Total Revenue (TR = P × Q), and Profit (π = TR - TC)',
      'Break-even Analysis: TR = TC',
      'Quadratic Functions: Vertex, Axis of Symmetry, and Profit Optimization',
      'Exponential Growth/Decay and Compound Amount Formulas: A = P(1 + r)^t',
      'MS Excel Functions: =SLOPE(), =INTERCEPT(), =LINEST()',
    ],
    keyFormulas: [
      { name: 'Market Equilibrium', latex: 'Q_d(P) = Q_s(P)', note: 'Equilibrium price P* and quantity Q*' },
      { name: 'Break-Even Point', latex: 'TR = TC \\implies P \\cdot Q = TFC + V \\cdot Q \\implies Q_{BEP} = \\frac{TFC}{P - V}', note: 'P - V is contribution margin per unit' },
    ],
    estimatedStudyTimeMinutes: 70,
    examWeightageMarks: 15,
  },
  {
    id: 'g11-bmath-c02',
    subjectId: 'g11-mgmt-bmath',
    number: 2,
    title: 'Calculus: Marginal Analysis & Optimization',
    nepaliTitle: 'कैलकुलस: सीमान्त विश्लेषण तथा इष्टतमीकरण',
    description:
      'Limits, differentiation rules, marginal cost MC = d(TC)/dq, marginal revenue MR = d(TR)/dq, profit maximization (MR = MC), and indefinite integration for cost/revenue functions.',
    topics: [
      'Limits and Continuity of Business Functions',
      'Rules of Differentiation: Power, Product, Quotient, and Chain Rules',
      'Marginal Cost: MC = d(TC)/dq and Marginal Revenue: MR = d(TR)/dq',
      'Profit Maximization Conditions: First order dπ/dq = 0 => MR = MC; Second order d²π/dq² < 0',
      'Price Elasticity of Demand using Derivatives: Ed = - (P / Q) × (dQ / dP)',
      'Indefinite Integration: Recovering Total Cost TC = ∫ MC dq + TFC and Total Revenue TR = ∫ MR dq',
    ],
    keyFormulas: [
      { name: 'Marginal Cost', latex: 'MC = \\frac{d(TC)}{dq}', note: 'Instantaneous rate of change of total cost' },
      { name: 'Profit Maximization', latex: 'MR = MC \\quad \\text{and} \\quad \\frac{d(MR)}{dq} < \\frac{d(MC)}{dq}', note: 'First and second order conditions' },
      { name: 'Price Elasticity', latex: 'E_d = -\\frac{P}{Q}\\cdot\\frac{dQ}{dP}', note: 'Point elasticity of demand' },
    ],
    estimatedStudyTimeMinutes: 85,
    examWeightageMarks: 18,
  },
  {
    id: 'g11-bmath-c03',
    subjectId: 'g11-mgmt-bmath',
    number: 3,
    title: 'Financial Mathematics',
    nepaliTitle: 'वित्तीय गणित',
    description:
      'Partnership profit sharing, Present Worth, True Discount, Banker Discount, Banker Gain, and arithmetic sequences applied to business investments.',
    topics: [
      'Partnership: Profit and Loss Sharing Ratios according to Capital and Time',
      'Present Worth (PW) and True Discount (TD): Amount = PW + TD',
      'Banker Discount (BD) and Banker Gain (BG = BD - TD)',
      'Relations between TD, BD, and PW: TD = √(BG × PW) and PW = (TD × Amount) / BD',
      'Arithmetic and Geometric Progressions in Depreciation and Installment Loans',
      'MS Excel Financial Formulas: =PV(), =FV(), =PMT()',
    ],
    keyFormulas: [
      { name: 'True Discount', latex: 'TD = \\frac{PW \\times R \\times T}{100} = \\frac{A \\times R \\times T}{100 + R \\times T}', note: 'A is amount due' },
      { name: 'Banker Discount', latex: 'BD = \\frac{A \\times R \\times T}{100}', note: 'Discount calculated on nominal face value' },
      { name: 'Banker Gain', latex: 'BG = BD - TD = \\frac{TD \\times R \\times T}{100}', note: 'Interest on true discount' },
    ],
    estimatedStudyTimeMinutes: 65,
    examWeightageMarks: 10,
  },
  {
    id: 'g11-bmath-c04',
    subjectId: 'g11-mgmt-bmath',
    number: 4,
    title: 'Linear Programming Problem (LPP)',
    nepaliTitle: 'रैखिक योजना समस्या (LPP)',
    description:
      'Formulation of two-variable LPP, graphing linear inequalities, feasible region identification, corner point method, profit maximization and cost minimization.',
    topics: [
      'Formulation of Objective Function: Maximize Z = ax + by or Minimize Z = ax + by',
      'Structural Constraints and Non-negativity Conditions (x ≥ 0, y ≥ 0)',
      'Graphing Boundary Lines and Determining Half-Planes',
      'Bounded and Unbounded Feasible Regions',
      'Corner-Point (Extreme-Point) Theorem for Optimal Solutions',
      'MS Excel Solver Tool for Optimization',
    ],
    keyFormulas: [
      { name: 'Objective Function', latex: 'Z = c_1 x_1 + c_2 x_2', note: 'Linear objective to maximize or minimize' },
    ],
    estimatedStudyTimeMinutes: 65,
    examWeightageMarks: 8,
  },
  {
    id: 'g11-bmath-c05',
    subjectId: 'g11-mgmt-bmath',
    number: 5,
    title: 'Statistics in Business',
    nepaliTitle: 'व्यावसायिक तथ्याङ्कशास्त्र',
    description:
      'Measures of central tendency (Mean, Median, Mode, Quartiles, Percentiles), measures of dispersion (Quartile deviation, Standard Deviation, Variance, Coefficient of Variation CV), and Excel functions.',
    topics: [
      'Arithmetic Mean, Weighted Mean, Combined Mean, and Corrected Mean',
      'Median, Quartiles (Q1, Q3), Deciles, and Percentiles for Continuous Frequency Distributions',
      'Mode Calculation using Empirical and Grouping Methods',
      'Standard Deviation (σ) and Variance (σ²) using Short-cut and Step-Deviation Methods',
      'Coefficient of Variation: CV = (σ / X̄) × 100% for comparing consistency of business data',
      'MS Excel Statistical Formulas: =AVERAGE(), =MEDIAN(), =MODE(), =STDEV.S()',
    ],
    keyFormulas: [
      { name: 'Coefficient of Variation', latex: 'CV = \\frac{\\sigma}{\\bar{X}} \\times 100\\%', note: 'Lower CV indicates higher consistency/stability' },
      { name: 'Continuous Standard Deviation', latex: '\\sigma = \\sqrt{\\frac{\\sum f d\'^2}{N} - \\left(\\frac{\\sum f d\'}{N}\\right)^2} \\times h', note: 'Step-deviation method' },
    ],
    estimatedStudyTimeMinutes: 70,
    examWeightageMarks: 14,
  },
  {
    id: 'g11-bmath-c06',
    subjectId: 'g11-mgmt-bmath',
    number: 6,
    title: 'Permutations, Combinations & Probability',
    nepaliTitle: 'क्रमचय, सञ्चय तथा सम्भाव्यता',
    description:
      'Fundamental counting principle, permutations P(n, r), combinations C(n, r), mathematical and empirical probability, addition and multiplication theorems, and conditional probability.',
    topics: [
      'Fundamental Counting Principle (Multiplication and Addition Rules)',
      'Permutations of Distinct and Repeated Objects: P(n, r) = n! / (n - r)!',
      'Combinations: C(n, r) = n! / [r! (n - r)!]',
      'Classical and Empirical Probability Axioms: 0 ≤ P(A) ≤ 1',
      'Addition Theorem: P(A ∪ B) = P(A) + P(B) - P(A ∩ B)',
      'Independent Events and Multiplication Theorem: P(A ∩ B) = P(A) × P(B)',
      'MS Excel Formulas: =PERMUT(), =COMBIN()',
    ],
    keyFormulas: [
      { name: 'Permutation Formula', latex: 'P(n, r) = \\frac{n!}{(n - r)!}', note: 'Ordered arrangement' },
      { name: 'Combination Formula', latex: 'C(n, r) = \\frac{n!}{r!(n - r)!}', note: 'Unordered selection' },
      { name: 'Addition Rule', latex: 'P(A \\cup B) = P(A) + P(B) - P(A \\cap B)', note: 'For any two events A and B' },
    ],
    estimatedStudyTimeMinutes: 65,
    examWeightageMarks: 10,
  },

  // ==========================================
  // PRINCIPLES OF ACCOUNTING I (Major Chapters)
  // ==========================================
  {
    id: 'g11-acc-c01',
    subjectId: 'g11-mgmt-acc',
    number: 1,
    title: 'Accounting Concepts & Accounting Equation',
    nepaliTitle: 'लेखा सिद्धान्त तथा लेखा समीकरण',
    description:
      'Bookkeeping vs Accounting, qualitative characteristics, GAAP, NFRS/NAS overview, dual aspect concept, and tabular Accounting Equation (Assets = Liabilities + Owner Equity).',
    topics: [
      'Meaning, Objectives, and Scope of Accounting',
      'Accounting Concepts and Conventions: Entity, Money Measurement, Going Concern, Dual Aspect, Accrual',
      'Nepal Financial Reporting Standards (NFRS) & NAS Overview',
      'Fundamental Accounting Equation: Assets = Capital + Liabilities',
      'Effect of Transactions on Accounting Equation (Tabular Analysis)',
    ],
    keyFormulas: [
      { name: 'Accounting Equation', latex: '\\text{Assets} = \\text{Liabilities} + \\text{Owner\'s Equity}', note: 'Balance sheet identity' },
    ],
    estimatedStudyTimeMinutes: 60,
    examWeightageMarks: 6,
  },
  {
    id: 'g11-acc-c02',
    subjectId: 'g11-mgmt-acc',
    number: 2,
    title: 'Journal Entries & Subsidiary Books',
    nepaliTitle: 'गोश्वारा भौचर (जर्नल) तथा सहायक पुस्तिकाहरू',
    description:
      'Rules of debit and credit (Golden Rules & Modern American Approach), journalizing transactions, Purchase Book, Sales Book, Return Books, and Triple Column Cash Book with contra entries.',
    topics: [
      'Rules of Debit and Credit: Traditional (Personal, Real, Nominal) vs Modern (Assets, Liabilities, Capital, Revenue, Expenses)',
      'Journalizing Business Transactions with Compound Entries and Trade/Cash Discounts',
      'Subsidiary Books: Purchase Day Book, Sales Day Book, Returns Inward/Outward Books',
      'Cash Book: Simple, Double Column, and Triple Column (Cash, Bank, Discount)',
      'Contra Entries (Cash deposited into bank or withdrawn for office use)',
    ],
    estimatedStudyTimeMinutes: 75,
    examWeightageMarks: 8,
  },
  {
    id: 'g11-acc-c03',
    subjectId: 'g11-mgmt-acc',
    number: 3,
    title: 'Ledger & Trial Balance',
    nepaliTitle: 'खाता (लेजर) तथा सन्तुलन परीक्षण (ट्रायल ब्यालेन्स)',
    description:
      'Posting from journal to ledger accounts, T-format ledger, balancing of accounts, preparation of Trial Balance, suspense account, and rectification of errors.',
    topics: [
      'Posting Journal Entries into Ledger Accounts',
      'Balancing of Personal, Real, and Nominal Accounts',
      'Objectives and Methods of Preparing Trial Balance (Total and Balance Methods)',
      'Types of Accounting Errors: Errors of Omission, Commission, Principle, Compensating Errors',
      'Suspense Account and Rectification Entries before and after Trial Balance',
    ],
    estimatedStudyTimeMinutes: 65,
    examWeightageMarks: 6,
  },
  {
    id: 'g11-acc-c04',
    subjectId: 'g11-mgmt-acc',
    number: 4,
    title: 'Bank Reconciliation Statement (BRS)',
    nepaliTitle: 'बैंक हिसाब मिलान विवरण',
    description:
      'Meaning and causes of difference between Cash Book bank balance and Pass Book (Bank Statement) balance, preparation of BRS starting from debit/credit balances and overdrafts.',
    topics: [
      'Causes of Discrepancies: Cheques issued but not presented, Cheques deposited but not credited, Bank charges, Direct debits/credits',
      'Format and Structure of Bank Reconciliation Statement',
      'Preparation of BRS starting from Cash Book Favourable/Overdraft Balance',
      'Preparation of BRS starting from Pass Book Favourable/Overdraft Balance',
      'Adjusted (Amended) Cash Book Method',
    ],
    estimatedStudyTimeMinutes: 70,
    examWeightageMarks: 8,
  },
  {
    id: 'g11-acc-c05',
    subjectId: 'g11-mgmt-acc',
    number: 5,
    title: 'Depreciation Accounting',
    nepaliTitle: 'मूल्यह्रास लेखाविधि',
    description:
      'Causes of depreciation, Straight Line Method (SLM), Diminishing Balance Method (DBM / WDV), preparation of Machinery/Asset Account with additions, sales, and profit/loss on disposal.',
    topics: [
      'Meaning and Causes of Depreciation (Wear and tear, Obsolescence, Effluxion of time)',
      'Straight Line Method (SLM / Fixed Installment Method): Annual Depreciation = (Cost - Scrap) / Useful Life',
      'Diminishing Balance Method (DBM / Written Down Value WDV)',
      'Preparation of Asset Ledger Account under SLM and DBM',
      'Accounting for Sale/Disposal of Asset and Determining Profit or Loss on Sale',
    ],
    keyFormulas: [
      { name: 'SLM Annual Depreciation', latex: '\\text{Depreciation} = \\frac{\\text{Cost} - \\text{Scrap Value}}{\\text{Useful Life in Years}}', note: 'Constant annual charge' },
      { name: 'Depreciation Rate', latex: '\\text{Rate} = \\frac{\\text{Annual Depreciation}}{\\text{Total Cost}} \\times 100\\%', note: 'Percentage on original cost' },
    ],
    estimatedStudyTimeMinutes: 75,
    examWeightageMarks: 8,
  },
  {
    id: 'g11-acc-c08',
    subjectId: 'g11-mgmt-acc',
    number: 8,
    title: 'Final Accounts of Sole Trading Concern',
    nepaliTitle: 'एकल स्वामित्वको अन्तिम हिसाब',
    description:
      'Trading Account, Profit and Loss Account, Balance Sheet, adjustments for outstanding expenses, prepaid expenses, accrued income, unearned income, closing stock, bad debt provision, and multi-step income statement.',
    topics: [
      'Objectives of Final Accounts: Financial Performance and Financial Position',
      'Trading Account: Cost of Goods Sold (COGS) and Gross Profit/Loss',
      'Profit and Loss Account: Operating and Non-Operating Expenses and Net Profit/Loss',
      'Balance Sheet: Marshalling of Assets and Liabilities (Order of Permanence vs Order of Liquidity)',
      'Common Year-End Adjustments: Closing Stock, Outstanding/Prepaid, Bad Debts Provision, Depreciation',
      'Multi-Step Income Statement format according to modern accounting standards',
    ],
    keyFormulas: [
      { name: 'Cost of Goods Sold', latex: '\\text{COGS} = \\text{Opening Stock} + \\text{Net Purchases} + \\text{Direct Wages/Freight} - \\text{Closing Stock}', note: 'Direct production cost' },
      { name: 'Gross Profit', latex: '\\text{Gross Profit} = \\text{Net Sales} - \\text{COGS}', note: 'Trading account surplus' },
    ],
    estimatedStudyTimeMinutes: 90,
    examWeightageMarks: 12,
  },
  {
    id: 'g11-acc-c12',
    subjectId: 'g11-mgmt-acc',
    number: 12,
    title: 'Government Accounting System of Nepal',
    nepaliTitle: 'नेपालको सरकारी लेखा प्रणाली',
    description:
      'Historical background, features of New Government Accounting System (2019/2020 BS), Chart of Accounts, Goswara Voucher (AGF No. 203), Bank Cash Book (AGF No. 209), Budget Sheet (AGF No. 208), Statement of Expenditure (AGF No. 210), and Petty Cash Fund.',
    topics: [
      'Concept, Objectives, and Features of Government Accounting System in Nepal',
      'Comparison between Commercial Accounting and Government Accounting',
      'Audit System: Internal Audit (FCGO) and Final Audit (Office of the Auditor General - OAG)',
      'Journal Voucher / Goswara Voucher (AGF No. 203) with 5 parts',
      'Bank Cash Book (AGF No. 209): Cash, Bank, Budget, Advance, and Miscellaneous columns',
      'Budget Sheet (AGF No. 208): Annual appropriation, budget release, monthly expenditure, and budget balance',
      'Statement of Expenditure (AGF No. 210): Monthly reporting to District Treasury Controller Office (DTCO / KOSH)',
      'Petty Cash Fund Establishment and Reimbursement',
    ],
    estimatedStudyTimeMinutes: 80,
    examWeightageMarks: 12,
  },

  // ==========================================
  // ECONOMICS I (Major Chapters)
  // ==========================================
  {
    id: 'g11-eco-c01',
    subjectId: 'g11-mgmt-eco',
    number: 1,
    title: 'Basic Concepts of Economics & Resource Allocation',
    nepaliTitle: 'अर्थशास्त्रको आधारभूत अवधारणा तथा स्रोत बाँडफाँड',
    description:
      'Definitions of Economics (Adam Smith, Alfred Marshall, Lionel Robbins), Micro vs Macroeconomics, Production Possibility Curve (PPC), opportunity cost, and economic systems (Capitalist, Socialist, Mixed).',
    topics: [
      'Adam Smith Wealth Definition, Alfred Marshall Welfare Definition, Lionel Robbins Scarcity Definition',
      'Microeconomics vs Macroeconomics Scope and Differences',
      'Central Problems of an Economy: What, How, and For Whom to Produce',
      'Production Possibility Curve (PPC): Marginal Opportunity Cost (MOC) and Shifts in PPC',
      'Economic Systems: Free Market Economy, Command Economy, and Mixed Economy in Nepal',
    ],
    estimatedStudyTimeMinutes: 65,
    examWeightageMarks: 8,
  },
  {
    id: 'g11-eco-c02',
    subjectId: 'g11-mgmt-eco',
    number: 2,
    title: 'Demand, Supply & Market Equilibrium',
    nepaliTitle: 'माग, आपूर्ति तथा बजार सन्तुलन',
    description:
      'Law of Demand and Supply, determinants, shift vs movement, market equilibrium numericals, Price Elasticity of Demand (Point, Total Outlay, Arc methods), Income Elasticity, and Cross Elasticity.',
    topics: [
      'Law of Demand: Demand Schedule, Demand Curve, and Reasons for Downward Sloping Curve',
      'Movement along Demand Curve (Contraction/Expansion) vs Shift in Demand Curve (Increase/Decrease)',
      'Law of Supply: Supply Schedule, Curve, and Determinants of Supply',
      'Market Equilibrium Price and Quantity Determination',
      'Price Elasticity of Demand (Ep): Perfectly elastic, elastic, unitary, inelastic, perfectly inelastic',
      'Measurement of Price Elasticity: Percentage Method, Total Expenditure Method, Point Method',
      'Income Elasticity of Demand and Cross Elasticity of Demand (Substitutes vs Complements)',
    ],
    keyFormulas: [
      { name: 'Price Elasticity of Demand', latex: 'E_p = \\frac{\\Delta Q}{\\Delta P} \\times \\frac{P}{Q}', note: 'Percentage method' },
      { name: 'Cross Elasticity', latex: 'E_{xy} = \\frac{\\Delta Q_x}{\\Delta P_y} \\times \\frac{P_y}{Q_x}', note: 'Positive for substitutes, negative for complements' },
    ],
    estimatedStudyTimeMinutes: 80,
    examWeightageMarks: 12,
  },
  {
    id: 'g11-eco-c03',
    subjectId: 'g11-mgmt-eco',
    number: 3,
    title: 'Theory of Consumer Behavior',
    nepaliTitle: 'उपभोक्ताको व्यवहारको सिद्धान्त',
    description:
      'Cardinal Utility Theory, Total Utility (TU), Marginal Utility (MU), Law of Diminishing Marginal Utility (LDMU), consumer equilibrium, and Law of Substitution (Equi-marginal utility).',
    topics: [
      'Concept of Utility: Cardinal vs Ordinal Utility Approaches',
      'Relationship between Total Utility (TU) and Marginal Utility (MU)',
      'Law of Diminishing Marginal Utility: Statement, Assumptions, Table, Graph, and Limitations',
      'Consumer Equilibrium under Single Commodity Case: MUx = Px',
      'Law of Equi-Marginal Utility (Law of Substitution): MUx / Px = MUy / Py = MUm',
    ],
    keyFormulas: [
      { name: 'Equi-Marginal Condition', latex: '\\frac{MU_x}{P_x} = \\frac{MU_y}{P_y} = MU_m', note: 'Consumer optimization across multiple goods' },
    ],
    estimatedStudyTimeMinutes: 65,
    examWeightageMarks: 8,
  },
  {
    id: 'g11-eco-c05',
    subjectId: 'g11-mgmt-eco',
    number: 5,
    title: 'Macroeconomics & National Income Accounting',
    nepaliTitle: 'समष्टिगत अर्थशास्त्र तथा राष्ट्रिय आय',
    description:
      'Circular flow of income, National Income aggregates (GDP, GNP, NNP at factor cost and market price, Personal Income, Disposable Income, Per Capita Income), nominal vs real GDP, and measurement methods.',
    topics: [
      'Meaning and Scope of Macroeconomics; Circular Flow of Income in Two, Three, and Four Sector Economies',
      'National Income Aggregates: GDP, GNP, NNP at Factor Cost and Market Price',
      'Personal Income (PI) and Personal Disposable Income (PDI)',
      'Nominal GDP vs Real GDP and GDP Deflator: GDP Deflator = (Nominal GDP / Real GDP) × 100',
      'Measurement Methods: Product (Value Added) Method, Income Method, and Expenditure Method',
      'Difficulties in Measuring National Income in Developing Countries like Nepal',
    ],
    keyFormulas: [
      { name: 'Expenditure GDP', latex: 'GDP = C + I + G + (X - M)', note: 'Consumption, Investment, Government, Net Exports' },
      { name: 'GNP to NNP', latex: 'NNP = GNP - \\text{Depreciation}', note: 'Net National Product' },
    ],
    estimatedStudyTimeMinutes: 80,
    examWeightageMarks: 12,
  },

  // ==========================================
  // BUSINESS STUDIES I (Selected Units)
  // ==========================================
  {
    id: 'g11-bus-c01',
    subjectId: 'g11-mgmt-bus',
    number: 1,
    title: 'Introduction to Business & Environment',
    nepaliTitle: 'व्यवसायको परिचय तथा वातावरण',
    description:
      'Concept, characteristics, objectives of business, components (Industry, Commerce, Trade, Auxiliaries to trade), business environment, and social responsibility.',
    topics: [
      'Meaning, Characteristics, and Economic/Social Objectives of Business',
      'Components of Business: Industry (Primary, Secondary, Tertiary) and Commerce (Trade & Auxiliaries)',
      'Internal vs External Business Environment in Nepal',
      'Corporate Social Responsibility (CSR) and Business Ethics',
    ],
    estimatedStudyTimeMinutes: 55,
    examWeightageMarks: 8,
  },
  {
    id: 'g11-bus-c04',
    subjectId: 'g11-mgmt-bus',
    number: 4,
    title: 'Forms of Business Ownership in Nepal',
    nepaliTitle: 'नेपालमा व्यावसायिक स्वामित्वका प्रकारहरू',
    description:
      'Sole proprietorship, partnership, joint stock company (private vs public), co-operatives, public enterprises, and registration procedures under Nepalese legal acts.',
    topics: [
      'Sole Proprietorship: Features, Merits, Demerits, and Registration in Nepal',
      'Partnership Firm: Partnership Deed, Rights/Duties, Dissolution, and Registration under Partnership Act 2020',
      'Joint Stock Company: Private vs Public Limited Company, Memorandum of Association (MOA), Articles of Association (AOA), Prospectus, Incorporation under Companies Act 2063',
      'Co-operative Societies: Principles, Types, and Role in Rural Finance under Co-operative Act 2074',
      'Public Enterprises in Nepal: Objectives, Forms (Departmental, Statutory, Government Company), and Privatization',
    ],
    estimatedStudyTimeMinutes: 75,
    examWeightageMarks: 12,
  },

  // ==========================================
  // FINANCE (Major Units)
  // ==========================================
  {
    id: 'g11-fin-c01',
    subjectId: 'g11-mgmt-fin',
    number: 1,
    title: 'Financial Management, Markets & Time Value of Money',
    nepaliTitle: 'वित्तीय व्यवस्थापन, बजार तथा मुद्राको समय मूल्य',
    description:
      'Functions of financial manager, financial markets in Nepal, simple loan interest, compounding, future/present value of annuities, loan amortization, shareholder equity, and mutual fund NAV.',
    topics: [
      'Meaning, Goal of Financial Management (Profit vs Wealth Maximization), Functions of Financial Manager',
      'Financial System of Nepal: Financial Markets (Money vs Capital Market), Financial Institutions, Regulatory Bodies (NRB, SEBON, Beema Samiti)',
      'Time Value of Money: Simple Interest, Compound Amount, Present Value, Future Value of Ordinary Annuity and Annuity Due',
      'Loan Amortization Schedule: Equal Annual Payments, Interest and Principal Component Breakdown',
      'Shareholder Equity and Book Value per Share: BVPS = Total Equity / Number of Shares',
      'Mutual Fund Principles: Portfolio Diversification and Net Asset Value (NAV) Calculation',
      'Insurance Principles: Mortality Risk, Premium Rate Estimation in Nepal',
      'Stock Market Quote Interpretation (NEPSE, 52-Week Range, Closing Price) and C-ASBA IPO System',
    ],
    keyFormulas: [
      { name: 'Loan Payment Formula', latex: 'PMT = \\frac{P \\cdot r}{1 - (1 + r)^{-n}}', note: 'Equal annual installment' },
      { name: 'Net Asset Value', latex: 'NAV = \\frac{\\text{Total Assets} - \\text{Total Liabilities}}{\\text{Number of Outstanding Fund Shares}}', note: 'Per unit value of mutual fund' },
      { name: 'Book Value per Share', latex: 'BVPS = \\frac{\\text{Common Equity}}{\\text{Number of Common Shares}}', note: 'Accounting net worth per share' },
    ],
    estimatedStudyTimeMinutes: 80,
    examWeightageMarks: 25,
  },

  // ==========================================
  // MARKETING (Major Units)
  // ==========================================
  {
    id: 'g11-mkt-c01',
    subjectId: 'g11-mgmt-mkt',
    number: 1,
    title: 'Marketing Concepts, Environment & Buying Behavior',
    nepaliTitle: 'बजारशास्त्रको अवधारणा, वातावरण तथा ग्राहक व्यवहार',
    description:
      'Marketing concepts (Production, Product, Selling, Marketing, Societal), Marketing Mix 4Ps, micro and macro environment, consumer buying decision process, middlemen (wholesaler, retailer, agent), and MIS.',
    topics: [
      'Meaning and Importance of Marketing towards Customers, Business, and Society',
      'Evolution of Marketing Concepts: Production -> Product -> Selling -> Marketing -> Holistic/Societal Marketing',
      'Marketing Mix: The 4Ps (Product, Price, Place, Promotion)',
      'Marketing Environment: Internal Environment and Macro Uncontrollable Environment (PESTLE)',
      'Consumer Buying Decision Process: Need Recognition, Information Search, Evaluation, Purchase, Post-Purchase Behavior',
      'Distribution Channels: Functions of Wholesalers, Retailers, and Commission Agents in Nepal',
      'Marketing Information System (MIS) and Marketing Research Steps',
    ],
    estimatedStudyTimeMinutes: 75,
    examWeightageMarks: 25,
  },

  // ==========================================
  // HOTEL MANAGEMENT & TOURISM
  // ==========================================
  {
    id: 'g11-hotel-c01',
    subjectId: 'g11-mgmt-hotel',
    number: 1,
    title: 'Hospitality Industry & Hotel Departments',
    nepaliTitle: 'आतिथ्य उद्योग तथा होटेल विभागहरू',
    description:
      'Hotel classifications (Downtown vs Resort, Chain hotels), Front Office (GRE, FIT, telephone etiquette, key control), Housekeeping responsibilities, Food & Beverage outlets, Garde Manger, Maître d\'hôtel, and organization charts.',
    topics: [
      'Introduction to Hospitality Industry and Hotel Classification Systems in Nepal',
      'Front Office Department: Reception, Concierge, Telephone Etiquette, Emergency Key Procedure, GRE, FIT',
      'Housekeeping Department: Duties and Cleaning Routines of Room Attendants',
      'Food & Beverage Service: Outlets (Coffee shop, Fine dining, Banquet, Bar), Restaurant Cover Layout for 4 Covers',
      'Food Production: Kitchen Hierarchy, Garde Manger (Larder Chef), Kitchen Coordination with F&B Service',
      'Organizational Hierarchy Chart of a Large 5-Star Hotel',
    ],
    estimatedStudyTimeMinutes: 70,
    examWeightageMarks: 20,
  },
  {
    id: 'g11-tourism-c01',
    subjectId: 'g11-mgmt-tourism',
    number: 1,
    title: 'Tourism Geography & Mountaineering Regulations',
    nepaliTitle: 'पर्यटन भूगोल तथा पर्वतारोहण नियमावली',
    description:
      'Tourism definitions, mass tourism, eco-tourism, allocentric vs psychocentric tourist motivations, tourism resources in Nepal (Terai parks, homestays), 8000m peaks, high-altitude health hazards (AMS, frostbite), and mountaineering expedition process under NTB.',
    topics: [
      'Concept, Types, and Components of Tourism (Attraction, Accessibility, Accommodation, Amenities)',
      'Tourist Motivation Theories: Stanley Plog Model (Allocentric, Midcentric, Psychocentric Tourists)',
      'Tourism in Nepal: Terai National Parks (Chitwan, Bardia, Suklaphanta), Cultural Heritage, Community Homestays',
      'Nepal Mountain Peaks over 8000m: Everest, Kanchenjunga, Lhotse, Makalu, Cho Oyu, Dhaulagiri, Manaslu, Annapurna I',
      'High Altitude Mountaineering Hazards: Acute Mountain Sickness (AMS), HAPE, HACE, Frostbite, Hypothermia, Avalanches',
      'Requirements and Legal Process for Mountaineering Expeditions in Nepal (NTB, Department of Tourism, Liaison Officer, Royalties, Insurance)',
    ],
    estimatedStudyTimeMinutes: 70,
    examWeightageMarks: 20,
  },

  // ==========================================
  // SOCIAL STUDIES & LIFE SKILLS
  // ==========================================
  {
    id: 'g11-soc-c01',
    subjectId: 'g11-soc',
    number: 1,
    title: 'Society, Constitution & Life Skill Education',
    nepaliTitle: 'समाज, संविधान तथा जीवनोपयोगी शिक्षा',
    description:
      'Nepali society, constitution of Nepal (2072), federal structure (federal, provincial, local government), fundamental rights, rule of law, sustainable development, and life skills (critical thinking, communication, empathy).',
    topics: [
      'Structure and Dynamics of Contemporary Nepali Society',
      'Salient Features of the Constitution of Nepal (2072)',
      'Three Tiers of Federal Government: Division of Powers and Inter-governmental Relations',
      'Fundamental Rights and Duties of Citizens',
      'Sustainable Development Goals (SDGs) and Nepal’s Progress',
      'Life Skills: Self-awareness, Critical Thinking, Decision Making, Effective Communication, and Empathy',
    ],
    estimatedStudyTimeMinutes: 60,
    examWeightageMarks: 15,
  },
];
