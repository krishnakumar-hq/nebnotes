import { ChapterNote } from '../types';

/**
 * Grade 11 Management Stream Comprehensive Chapter Notes
 * Conforming to NCF 2076 & NEB Specification Grids
 */
export const GRADE11_MANAGEMENT_NOTES: ChapterNote[] = [
  // =========================================================================
  // 1. ACCOUNTING - Bank Reconciliation Statement (g11-acc-c04)
  // =========================================================================
  {
    id: 'note-g11-acc-c04',
    chapterId: 'g11-acc-c04',
    subjectId: 'g11-mgmt-acc',
    grade: '11',
    stream: 'management',
    title: 'Bank Reconciliation Statement (BRS): Causes of Differences & Formats',
    summary:
      'Master the preparation of Bank Reconciliation Statement (BRS) to reconcile differences between Cash Book bank balance and Pass Book (Bank Statement) balance, handling cheques in transit, unpresented cheques, direct collections/payments, and overdraft scenarios.',
    introduction:
      'A Bank Reconciliation Statement (BRS) is a periodic statement prepared by an account holder to reconcile the cash at bank balance shown in their Cash Book with the balance shown in the bank’s Pass Book or Bank Statement on a particular date. Discrepancies arise due to timing differences in recording transactions or clerical errors made by either party.',
    sections: [
      {
        heading: 'Causes of Differences Between Cash Book and Pass Book',
        content:
          '1. **Timing Differences:**\n' +
          '- **Cheques Issued but Not Yet Presented for Payment:** The business credits (decreases) its Cash Book immediately upon issuing a cheque, but the bank debits (decreases) the account only when the payee presents the cheque for clearing. (Result: Cash Book balance < Pass Book balance).\n' +
          '- **Cheques Deposited/Paid into Bank but Not Yet Cleared/Credited:** The business debits (increases) its Cash Book upon depositing cheques, but the bank credits the account only after clearance. (Result: Cash Book balance > Pass Book balance).\n\n' +
          '2. **Transactions Recorded First by the Bank:**\n' +
          '- **Interest Credited by Bank:** Increases Pass Book balance without prior knowledge of the customer.\n' +
          '- **Bank Charges and Commission Debited by Bank:** Decreases Pass Book balance directly.\n' +
          '- **Direct Collections by Bank on Customer Behalf:** Dividends, interest on securities, or customer direct remittances credited directly into bank account.\n' +
          '- **Direct Payments Made by Bank under Standing Instructions:** Insurance premiums, loan installments, or rent debited by bank automatically.\n' +
          '- **Dishonour of Bills Discounted or Cheques Deposited:** Debited in Pass Book upon dishonour.\n\n' +
          '3. **Errors and Omissions:**\n' +
          'Arithmetic or recording errors committed either by the enterprise in the Cash Book or by bank staff in the ledger/statement.',
      },
      {
        heading: 'Rules for Preparing BRS (Starting with Favourable Cash Book Balance)',
        content:
          'When starting with a **Debit (Favourable) Balance as per Cash Book**:\n\n' +
          '**Add to Cash Book Balance:**\n' +
          '- Cheques issued but not yet presented for payment (+)\n' +
          '- Direct deposits into bank by customers (+)\n' +
          '- Interest on investments or dividends collected directly by bank (+)\n' +
          '- Interest allowed/credited by bank (+)\n' +
          '- Any undercasting of Cash Book receipts or overcasting of payments (+)\n\n' +
          '**Deduct from Cash Book Balance:**\n' +
          '- Cheques paid into bank for collection but not yet credited by bank (-)\n' +
          '- Bank charges and commission debited by bank (-)\n' +
          '- Direct payments made by bank as per standing instructions (-)\n' +
          '- Dishonoured cheques or discounted bills dishonoured (-)\n' +
          '- Any overcasting of Cash Book receipts or undercasting of payments (-)\n\n' +
          '**Result:** Produces the **Credit (Favourable) Balance as per Pass Book**.',
        callout: {
          type: 'tip',
          title: 'NEB Board Exam Memory Rule',
          text: 'If starting with Cash Book: Imagine your hand is on the Cash Book. Whatever the Bank did that you didn’t do, adjust the Cash Book to match the Bank. If the bank balance is higher, ADD; if lower, DEDUCT.',
        },
      },
    ],
    definitions: [
      {
        term: 'Bank Reconciliation Statement',
        nepaliTerm: 'बैंक हिसाब मिलान विवरण',
        definition:
          'A statement prepared periodically by an account holder to explain and reconcile discrepancies between the bank column of the Cash Book and the Bank Statement balance.',
      },
      {
        term: 'Overdraft',
        nepaliTerm: 'बैंक ओभरड्राफ्ट (ऋणात्मक मौज्दात)',
        definition:
          'A financial accommodation permitting a current account holder to withdraw funds in excess of their available deposit balance, represented as a credit balance in the Cash Book and a debit balance in the Pass Book.',
      },
    ],
    formulas: [
      {
        name: 'Reconciliation Core Rule',
        latex: '\\text{Pass Book Balance} = \\text{Cash Book Balance} + \\sum \\text{Unpresented Cheques} - \\sum \\text{Uncleared Deposits}',
        explanation: 'Basic timing adjustment relationship',
      },
    ],
    stepByStepExamples: [
      {
        problemStatement:
          'On 31st Ashad 2080, the Cash Book of Pokhara Traders showed a debit balance of Rs. 40,000. On comparing with the Bank Pass Book:\n(a) Cheques issued amounting to Rs. 15,000 were presented for payment on 5th Shrawan.\n(b) Cheques deposited into bank for Rs. 12,000 were credited by bank on 8th Shrawan.\n(c) Bank credited Rs. 800 for interest and debited Rs. 200 for bank charges not yet entered in Cash Book.\nPrepare Bank Reconciliation Statement.',
        given: [
          'Cash Book balance (Debit) = Rs. 40,000',
          'Cheques issued but not presented = Rs. 15,000',
          'Cheques deposited but not credited = Rs. 12,000',
          'Interest credited by bank = Rs. 800',
          'Bank charges debited by bank = Rs. 200',
        ],
        toFind: 'Pass Book Balance as of 31st Ashad 2080',
        formulaUsed: 'Start with Cash Book Debit balance, Add items increasing bank, Deduct items decreasing bank',
        solutionSteps: [
          'Starting Balance: Balance as per Cash Book (Dr.) = Rs. 40,000',
          'Add: (1) Cheques issued but not presented for payment = Rs. 15,000',
          'Add: (2) Interest credited by bank = Rs. 800',
          'Total additions = Rs. 15,800 => Subtotal = 40,000 + 15,800 = Rs. 55,800',
          'Less: (1) Cheques deposited but not credited by bank = Rs. 12,000',
          'Less: (2) Bank charges debited by bank = Rs. 200',
          'Total deductions = Rs. 12,200',
          'Final Balance = 55,800 - 12,200 = Rs. 43,600',
        ],
        finalAnswer: 'Balance as per Bank Pass Book (Credit) = Rs. 43,600.',
      },
    ],
    quickRevisionPoints: [
      'BRS is not an account; it is a separate memorandum statement.',
      'Cash Book debit balance is favourable (asset); credit balance is overdraft (liability).',
      'Pass Book credit balance is favourable (asset for customer); debit balance is overdraft.',
      'Unpresented cheques are always added when starting from a favourable Cash Book balance.',
    ],
    commonMistakesToAvoid: [
      {
        mistake: 'Reversing add/less rules for overdrafts without adjusting signs.',
        correction: 'Treat overdraft as a negative starting balance, or reverse the add/less operations.',
        why: 'Overdraft is an unfavorable balance where withdrawals exceed deposits.',
      },
    ],
    keyGlossary: [
      { term: 'Pass Book', definition: 'A copy of the customer account ledger maintained and issued by the bank.' },
    ],
    sourceReferences: [
      {
        name: 'CDC Grade 11 Principles of Accounting Curriculum',
        url: 'https://prasiddhaacharya.com.np/neb/class-11-account',
        retrievedAt: '2026-10-23',
        license: 'public_curriculum',
      },
    ],
    status: 'verified',
    version: 1,
    author: 'NEB Accounting Specialist',
    lastUpdated: '2026-10-23',
    readTimeMinutes: 22,
  },

  // =========================================================================
  // 2. ACCOUNTING - Government Accounting in Nepal (g11-acc-c12)
  // =========================================================================
  {
    id: 'note-g11-acc-c12',
    chapterId: 'g11-acc-c12',
    subjectId: 'g11-mgmt-acc',
    grade: '11',
    stream: 'management',
    title: 'Government Accounting in Nepal: Forms, Goswara Voucher & Bank Cash Book',
    summary:
      'Detailed study of the New Government Accounting System of Nepal, Chart of Accounts, Goswara Voucher (AGF No. 203), Bank Cash Book (AGF No. 209), Budget Sheet (AGF No. 208), and Statement of Expenditure (AGF No. 210).',
    introduction:
      'Government Accounting in Nepal is the specialized accounting system implemented by the Government of Nepal (GoN) across constitutional bodies, ministries, departments, and operating level offices to record, classify, summarize, and report public revenues and budgetary expenditures in accordance with the Financial Procedures and Fiscal Accountability Act.',
    sections: [
      {
        heading: 'Features of New Accounting System of Nepal',
        content:
          '1. **Strictly Budgetary Accounting:** Operates on the basis of the annual budget approved by Federal Parliament.\n' +
          '2. **Double Entry Principles:** Every public financial transaction affects at least two accounts (debit and credit).\n' +
          '3. **Cash-Basis of Accounting:** Transactions are recorded primarily when cash is paid or received, though advances are systematically tracked.\n' +
          '4. **Decentralized Operating & Central Levels:** Operating offices maintain primary records; District Treasury Controller Offices (DTCO / कोष तथा लेखा नियन्त्रक कार्यालय - KOSH LEKHA) control budget releases and central consolidation via TSA (Treasury Single Account).\n' +
          '5. **Standardized Accounting Form Numbers (AGF Numbers):** Designed by the Financial Comptroller General Office (FCGO / महालेखा नियन्त्रक कार्यालय).',
      },
      {
        heading: 'Core Accounting Formats in Nepal Government Offices',
        content:
          '| Form Number | Form Name (English & Nepali) | Purpose & Usage |\n' +
          '|---|---|---|\n' +
          '| **AGF No. 203** | **Goswara Voucher (गोश्वारा भौचर)** | Primary journal book of original entry for recording all government receipts, expenditures, and advance adjustments. Divided into 5 distinct parts. |\n' +
          '| **AGF No. 208** | **Budget Sheet (बजेट खर्चको खाता)** | Tracks approved budget appropriations, budget releases, monthly head-wise expenditures, and unspent budget balance. |\n' +
          '| **AGF No. 209** | **Bank Cash Book (बैंक नगद किताब)** | Multi-column cash book comprising Cash, Bank, Budget Expenditure, Advance, and Miscellaneous columns. |\n' +
          '| **AGF No. 210** | **Statement of Expenditure (फाँटवारी)** | Monthly summary report sent to DTCO and higher departments detailing budget expenditures and advances. |',
      },
      {
        heading: 'Rules of Debit and Credit in Government Goswara Voucher',
        content:
          'In GoN Goswara Voucher:\n' +
          '1. **For Budgetary Expenditures:**\n' +
          '   - Debit: `Dr. B.E. [Budget Head No. & Name]` (e.g., `Dr. B.E. 21111 Employee Remuneration`)\n' +
          '   - Credit: `Cr. Nepal Rastra Bank / Commercial Bank` or `Cr. TSA (Treasury Single Account)`\n\n' +
          '2. **For Advance Given to Employees:**\n' +
          '   - Debit: `Dr. [Employee Name] Advance for [Purpose]`\n' +
          '   - Credit: `Cr. Nepal Rastra Bank`\n\n' +
          '3. **For Advance Clearance with Bill:**\n' +
          '   - Debit: `Dr. B.E. [Budget Head]`\n' +
          '   - Credit: `Cr. [Employee Name] Advance Clearance`\n\n' +
          '4. **Deductions at Source (TDS, PF, CIT):**\n' +
          '   - Credited individually under specific deduction heads, with net amount credited to Bank.',
      },
    ],
    definitions: [
      {
        term: 'Goswara Voucher',
        nepaliTerm: 'गोश्वारा भौचर (AGF नं. २०३)',
        definition:
          'The primary journal book in Nepal government accounting used to record all financial transactions before posting into the Bank Cash Book and Budget Sheet.',
      },
      {
        term: 'Treasury Single Account (TSA)',
        nepaliTerm: 'एकल खाता कोष प्रणाली (TSA)',
        definition:
          'A centralized government banking arrangement where all government bank accounts are consolidated under the Financial Comptroller General Office to ensure real-time fiscal control.',
      },
    ],
    formulas: [
      {
        name: 'Budget Balance Formula',
        latex: '\\text{Budget Balance} = \\text{Annual Budget Appropriation} - \\text{Total Expenditure to Date}',
        explanation: 'Available uncommitted budget balance in AGF No. 208',
      },
    ],
    stepByStepExamples: [
      {
        problemStatement:
          'Prepare a Goswara Voucher (AGF No. 203) for the following transaction: On 2080/04/25, District Administration Office, Kaski paid monthly staff salary of Rs. 400,000 after deducting Provident Fund (PF) Rs. 40,000, Citizen Investment Trust (CIT) Rs. 30,000, and Income Tax (TDS) Rs. 15,000 via Treasury Single Account cheque.',
        given: [
          'Gross Salary (B.E. 21111) = Rs. 400,000',
          'Deductions: PF = Rs. 40,000, CIT = Rs. 30,000, TDS = Rs. 15,000',
          'Net Cash/Bank Payable = 400,000 - (40,000 + 30,000 + 15,000) = Rs. 315,000',
        ],
        toFind: 'Journal Voucher entries with Narration',
        formulaUsed: 'Dr. Budget Head for Gross Amount; Cr. Respective Deductions; Cr. Bank for Net Payment',
        solutionSteps: [
          'Debit: Dr. B.E. 21111 Employee Remuneration = Rs. 400,000',
          'Credit: Cr. Employees Provident Fund = Rs. 40,000',
          'Credit: Cr. Citizen Investment Trust = Rs. 30,000',
          'Credit: Cr. Tax Deduction at Source (TDS) = Rs. 15,000',
          'Credit: Cr. TSA / Nepal Rastra Bank = Rs. 315,000',
          'Narration: (Being salary for the month of Shrawan distributed after deducting PF, CIT, and TDS).',
        ],
        finalAnswer: 'Dr. B.E. 21111 Rs. 400,000 | Cr. PF Rs. 40,000, Cr. CIT Rs. 30,000, Cr. TDS Rs. 15,000, Cr. TSA Rs. 315,000.',
      },
    ],
    quickRevisionPoints: [
      'AGF No. 203 has 5 sections: Office code/date, Journal entries, Narration, Cheque particulars, and Signatures.',
      'Bank Cash Book (AGF No. 209) has 5 main analytical columns: Cash, Bank, Budget, Advance, and Misc.',
      'Budget heads follow GoN 5-digit classification: 21111 (Salary), 22111 (Water & Electricity), 22212 (Repairs), 22711 (Consultancy), 31112 (Machinery).',
    ],
    commonMistakesToAvoid: [
      {
        mistake: 'Debiting only the net salary amount instead of the gross budgetary expenditure.',
        correction: 'Always debit B.E. for the full gross expenditure and credit the deductions individually.',
        why: 'Government accounts must track the full budgetary authorization utilization regardless of withheld deductions.',
      },
    ],
    keyGlossary: [
      { term: 'FCGO', definition: 'Financial Comptroller General Office (महालेखा नियन्त्रक कार्यालय) responsible for accounting administration in Nepal.' },
      { term: 'OAG', definition: 'Office of the Auditor General (महालेखा परीक्षकको कार्यालय) constitutional supreme audit institution.' },
    ],
    sourceReferences: [
      {
        name: 'FCGO Nepal Government Accounting Manual & AGF Format Guidelines',
        url: 'https://prasiddhaacharya.com.np/neb/class-11-account',
        retrievedAt: '2026-10-23',
        license: 'public_curriculum',
      },
    ],
    status: 'verified',
    version: 1,
    author: 'NEB Government Accounting Specialist',
    lastUpdated: '2026-10-23',
    readTimeMinutes: 24,
  },

  // =========================================================================
  // 3. BUSINESS MATHEMATICS - Functions & Optimization (g11-bmath-c01)
  // =========================================================================
  {
    id: 'note-g11-bmath-c01',
    chapterId: 'g11-bmath-c01',
    subjectId: 'g11-mgmt-bmath',
    grade: '11',
    stream: 'management',
    title: 'Business Mathematics: Market Equilibrium, Break-Even & Excel Modeling',
    summary:
      'Rigorous mathematical formulation of linear and quadratic economic functions: Demand, Supply, Market Equilibrium, Consumer & Producer Surplus, Cost-Volume-Profit (Break-Even) analysis, and MS Excel formula implementations.',
    introduction:
      'In NEB Grade 11 Business Mathematics, mathematical models describe economic behavior and decision making. Demand and supply relationships determine market clearing prices, cost-volume-profit equations dictate operational solvency, and calculus models optimize enterprise profits.',
    sections: [
      {
        heading: 'Market Equilibrium Model',
        content:
          'In a competitive market:\n' +
          '- **Demand Function:** Relates price $P$ and quantity demanded $Q_d$, obeying the Law of Demand with negative slope:\n' +
          '$$Q_d = a - bP \\quad (a, b > 0) \\quad \\text{or} \\quad P = \\alpha - \\beta Q_d$$\n' +
          '- **Supply Function:** Relates price $P$ and quantity supplied $Q_s$, obeying the Law of Supply with positive slope:\n' +
          '$$Q_s = -c + dP \\quad (c, d > 0) \\quad \\text{or} \\quad P = \\gamma + \\delta Q_s$$\n\n' +
          '**Equilibrium Condition:**\n' +
          'Market clears when quantity demanded equals quantity supplied:\n' +
          '$$Q_d(P^*) = Q_s(P^*)$$\n' +
          'Solving for equilibrium price $P^*$:\n' +
          '$$a - bP^* = -c + dP^* \\implies P^* = \\frac{a + c}{b + d}$$\n' +
          'Substitute $P^*$ into either equation to calculate equilibrium quantity $Q^*$.',
      },
      {
        heading: 'Break-Even Analysis (Cost-Volume-Profit)',
        content:
          '1. **Total Cost ($TC$):** Sum of Total Fixed Cost ($TFC$) and Total Variable Cost ($TVC$):\n' +
          '$$TC(Q) = TFC + V \\cdot Q$$\n' +
          'where $V$ is variable cost per unit.\n\n' +
          '2. **Total Revenue ($TR$):** Product of selling price per unit $P$ and output $Q$:\n' +
          '$$TR(Q) = P \\cdot Q$$\n\n' +
          '3. **Break-Even Quantity ($Q_{BEP}$):** Level of production where total revenue equals total cost ($\\pi = 0$):\n' +
          '$$P \\cdot Q = TFC + V \\cdot Q \\implies Q(P - V) = TFC$$\n' +
          '$$Q_{BEP} = \\frac{TFC}{P - V} = \\frac{TFC}{\\text{Contribution Margin per Unit}}$$\n\n' +
          '4. **Break-Even Revenue ($TR_{BEP}$):**\n' +
          '$$TR_{BEP} = P \\times Q_{BEP} = \\frac{TFC}{1 - \\frac{V}{P}} = \\frac{TFC}{\\text{P/V Ratio}}$$',
      },
      {
        heading: 'MS Excel Financial & Mathematical Functions Reference',
        content:
          'For the 40-hour practical computer component in Business Mathematics:\n\n' +
          '- `=SLOPE(known_y\'s, known_x\'s)`: Calculates slope $m$ of linear demand/supply function.\n' +
          '- `=INTERCEPT(known_y\'s, known_x\'s)`: Calculates y-intercept $c$ in $y = mx + c$.\n' +
          '- `=AVERAGE(range)`: Calculates arithmetic mean of business observations.\n' +
          '- `=STDEV.S(range)`: Computes sample standard deviation $\\sigma$.\n' +
          '- `=PERMUT(n, r)`: Computes permutations $P(n, r) = \\frac{n!}{(n - r)!}$.\n' +
          '- `=COMBIN(n, r)`: Computes combinations $C(n, r) = \\frac{n!}{r!(n - r)!}$.',
      },
    ],
    definitions: [
      {
        term: 'Contribution Margin',
        nepaliTerm: 'योगदान नाफा (Contribution Margin)',
        definition: 'The excess of sales price over variable cost per unit (P - V) available to cover fixed costs and generate net profit.',
      },
    ],
    formulas: [
      { name: 'Equilibrium Price', latex: 'P^* = \\frac{a + c}{b + d}', explanation: 'For Qd = a - bP and Qs = -c + dP' },
      { name: 'Break-Even Units', latex: 'Q_{BEP} = \\frac{TFC}{P - V}', explanation: 'Output at zero profit' },
    ],
    stepByStepExamples: [
      {
        problemStatement:
          'A factory in Biratnagar incurs fixed overhead costs of Rs. 180,000. The variable cost per unit of production is Rs. 40, and the product sells at Rs. 100 per unit. (a) Determine the break-even volume in units and sales revenue. (b) Find the profit or loss if 4,000 units are sold.',
        given: ['TFC = Rs. 180,000', 'V = Rs. 40 per unit', 'P = Rs. 100 per unit', 'Q for part (b) = 4,000 units'],
        toFind: '(a) Q_BEP and TR_BEP, (b) Profit π at Q = 4,000',
        formulaUsed: 'Q_BEP = TFC / (P - V), TR_BEP = P × Q_BEP, π = TR - TC',
        solutionSteps: [
          'Contribution margin per unit = P - V = 100 - 40 = Rs. 60',
          'Break-even output Q_BEP = 180,000 / 60 = 3,000 units',
          'Break-even revenue TR_BEP = 3,000 × 100 = Rs. 300,000',
          'For Q = 4,000 units: TR = 4,000 × 100 = Rs. 400,000',
          'TC = TFC + V × Q = 180,000 + (40 × 4,000) = 180,000 + 160,000 = Rs. 340,000',
          'Profit π = TR - TC = 400,000 - 340,000 = Rs. 60,000 (or margin of safety 1,000 units × Rs. 60 = Rs. 60,000)',
        ],
        finalAnswer: '(a) Break-even output = 3,000 units (Rs. 300,000 sales); (b) Profit at 4,000 units = Rs. 60,000.',
      },
    ],
    quickRevisionPoints: [
      'At market equilibrium, there is neither shortage nor surplus.',
      'Margin of Safety = Actual Output - Break-even Output.',
      'Slope of demand curve is negative; slope of supply curve is positive.',
    ],
    commonMistakesToAvoid: [
      {
        mistake: 'Dividing TFC by P instead of (P - V) when calculating break-even units.',
        correction: 'Always divide TFC by the contribution margin (P - V).',
        why: 'Revenue from each unit sold must first cover its own variable manufacturing cost before contributing to fixed overheads.',
      },
    ],
    keyGlossary: [{ term: 'Margin of Safety', definition: 'The difference between actual sales and break-even sales volume.' }],
    sourceReferences: [
      {
        name: 'CDC Grade 11 Business Mathematics Curriculum',
        url: 'http://lib.moecdc.gov.np/elibrary/pages/download.php?direct=1&noattach=true&ref=9740&ext=pdf&k=',
        retrievedAt: '2026-10-23',
        license: 'public_curriculum',
      },
    ],
    status: 'verified',
    version: 1,
    author: 'NEB Business Mathematics Specialist',
    lastUpdated: '2026-10-23',
    readTimeMinutes: 22,
  },

  // =========================================================================
  // 4. ECONOMICS - National Income Accounting (g11-eco-c05)
  // =========================================================================
  {
    id: 'note-g11-eco-c05',
    chapterId: 'g11-eco-c05',
    subjectId: 'g11-mgmt-eco',
    grade: '11',
    stream: 'management',
    title: 'Macroeconomics: National Income Aggregates & Measurement Methods',
    summary:
      'Comprehensive study of circular flow of income, definitions and mathematical identities of GDP, GNP, NNP, National Income (NI), Personal Income (PI), Disposable Income (DI), Nominal vs Real GDP, and measurement methods.',
    introduction:
      'National Income is the total monetary value of all final goods and services produced within the economic boundary of a nation during an accounting year plus net factor income from abroad. Under NEB Grade 11 Economics, macroeconomic analysis tracks production, income distribution, and aggregate expenditure.',
    sections: [
      {
        heading: 'Hierarchy of National Income Aggregates',
        content:
          '1. **Gross Domestic Product at Market Price ($GDP_{MP}$):**\n' +
          'Market value of all final goods and services produced within the domestic territory of a country during one year:\n' +
          '$$GDP_{MP} = C + I + G + (X - M)$$\n\n' +
          '2. **Gross National Product at Market Price ($GNP_{MP}$):**\n' +
          '$$GNP_{MP} = GDP_{MP} + \\text{NFIA}$$\n' +
          'where $\\text{NFIA}$ is Net Factor Income from Abroad (Factor income earned abroad by residents minus factor income earned by non-residents domestically).\n\n' +
          '3. **Net National Product at Market Price ($NNP_{MP}$):**\n' +
          '$$NNP_{MP} = GNP_{MP} - \\text{Depreciation (Consumption of Fixed Capital)}$$\n\n' +
          '4. **National Income ($NI$ or $NNP_{FC}$):**\n' +
          'Net National Product at Factor Cost represents the actual factor payments to land, labour, capital, and enterprise:\n' +
          '$$NI = NNP_{FC} = NNP_{MP} - \\text{Net Indirect Taxes (NIT)}$$\n' +
          'where $\\text{NIT} = \\text{Indirect Taxes} - \\text{Subsidies}$.\n\n' +
          '5. **Personal Income ($PI$) & Personal Disposable Income ($PDI$):**\n' +
          '$$PI = NI - \\text{Undistributed Corporate Profits} - \\text{Corporate Taxes} - \\text{Social Security Contributions} + \\text{Transfer Payments}$$\n' +
          '$$PDI = PI - \\text{Personal Direct Taxes (Income Tax)} - \\text{Fines/Fees}$$',
      },
      {
        heading: 'Nominal GDP vs Real GDP and GDP Deflator',
        content:
          '- **Nominal GDP:** Value of output evaluated at current year market prices ($GDP = \\sum P_t Q_t$). Reflects changes in both physical output and price inflation.\n' +
          '- **Real GDP:** Value of output evaluated at constant base year prices ($GDP = \\sum P_0 Q_t$). Reflects pure changes in physical output.\n' +
          '- **GDP Deflator:** Price index measuring the aggregate price level of all domestically produced final goods:\n' +
          '$$\\text{GDP Deflator} = \\frac{\\text{Nominal GDP}}{\\text{Real GDP}} \\times 100$$',
      },
    ],
    definitions: [
      {
        term: 'Gross Domestic Product (GDP)',
        nepaliTerm: 'कुल गार्हस्थ्य उत्पादन',
        definition:
          'The total monetary value of all final goods and services produced within the geographic boundaries of a country during a financial year.',
      },
    ],
    formulas: [
      { name: 'Expenditure Method GDP', latex: 'GDP = C + I + G + (X - M)', explanation: 'Private consumption, investment, government spending, net exports' },
      { name: 'GDP Deflator', latex: '\\text{GDP Deflator} = \\frac{\\text{Nominal GDP}}{\\text{Real GDP}} \\times 100', explanation: 'Broadest measure of price inflation' },
    ],
    stepByStepExamples: [
      {
        problemStatement:
          'Suppose in an economy: GDP at market price = Rs. 850 billion; Depreciation = Rs. 60 billion; Net Factor Income from Abroad (NFIA) = Rs. +15 billion; Indirect Taxes = Rs. 80 billion; Government Subsidies = Rs. 20 billion. Calculate: (a) GNP_MP, (b) NNP_MP, and (c) National Income (NNP_FC).',
        given: [
          'GDP_MP = Rs. 850B',
          'Depreciation = Rs. 60B',
          'NFIA = Rs. +15B',
          'Indirect Taxes = Rs. 80B',
          'Subsidies = Rs. 20B',
        ],
        toFind: 'GNP_MP, NNP_MP, NNP_FC',
        formulaUsed: 'GNP_MP = GDP_MP + NFIA; NNP_MP = GNP_MP - Dep; NNP_FC = NNP_MP - (Indirect Taxes - Subsidies)',
        solutionSteps: [
          'GNP_MP = 850 + 15 = Rs. 865 billion',
          'NNP_MP = GNP_MP - Depreciation = 865 - 60 = Rs. 805 billion',
          'Net Indirect Taxes (NIT) = Indirect Taxes - Subsidies = 80 - 20 = Rs. 60 billion',
          'NNP_FC (National Income) = NNP_MP - NIT = 805 - 60 = Rs. 745 billion',
        ],
        finalAnswer: '(a) GNP_MP = Rs. 865B; (b) NNP_MP = Rs. 805B; (c) National Income (NNP_FC) = Rs. 745 billion.',
      },
    ],
    quickRevisionPoints: [
      'Domestic concept includes all output within borders regardless of who produces it.',
      'National concept includes output produced by permanent residents anywhere in the world.',
      'Market price includes Net Indirect Taxes; Factor Cost excludes them.',
    ],
    commonMistakesToAvoid: [
      {
        mistake: 'Adding transfer payments (like old age pensions) directly into National Income.',
        correction: 'Transfer payments are excluded from National Income because no corresponding production occurs.',
        why: 'Transfer payments are only added when deriving Personal Income from National Income.',
      },
    ],
    keyGlossary: [{ term: 'Transfer Payment', definition: 'One-way payment of money for which no goods or services are received in exchange (e.g. social security, student grants).' }],
    sourceReferences: [
      {
        name: 'CDC Grade 11 Economics Curriculum',
        url: 'https://readersnepal.com/e-notes/neb-new-course-class-11/economics/1160',
        retrievedAt: '2026-10-23',
        license: 'public_curriculum',
      },
    ],
    status: 'verified',
    version: 1,
    author: 'NEB Economics Subject Specialist',
    lastUpdated: '2026-10-23',
    readTimeMinutes: 22,
  },
];
