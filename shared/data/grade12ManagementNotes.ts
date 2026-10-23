import { ChapterNote } from '../types';

/**
 * Grade 12 Management Stream Comprehensive Chapter Notes
 * Conforming strictly to ChapterNote interface in shared/types.ts
 */
export const GRADE12_MANAGEMENT_NOTES: ChapterNote[] = [
  // ==========================================
  // BUSINESS MATHEMATICS: LEONTIEF INPUT-OUTPUT
  // ==========================================
  {
    id: 'note-g12-bmath-c01',
    chapterId: 'g12-bmath-c01',
    subjectId: 'g12-mgmt-bmath',
    grade: '12',
    stream: 'management',
    title: 'Algebra: Matrices, Determinants & Leontief Input-Output Analysis',
    summary:
      'Rigorous study of matrix inversion, solving 3-variable linear systems via Cramer\'s Rule and Matrix Inversion, and Leontief Input-Output production modeling with the Hawkins-Simon conditions.',
    introduction:
      'Matrix algebra provides the foundational quantitative language for multi-sector economic modeling and enterprise resource planning. Developed by Nobel laureate Wassily Leontief, input-output analysis models inter-industry dependencies and evaluates the gross outputs needed to fulfill final consumer and governmental demands.',
    sections: [
      {
        heading: '1. Matrix Inversion & Linear Systems',
        content:
          'A system of linear equations $AX = B$ possesses a unique solution if and only if the coefficient matrix $A$ is non-singular ($|A| \\neq 0$). The solution is given by $X = A^{-1} B$, where $A^{-1} = \\frac{1}{|A|} \\text{adj}(A)$. In Cramer\'s Rule, each variable is evaluated independently as $x_i = \\frac{D_i}{D}$.',
        callout: {
          type: 'info',
          title: 'NEB Board Rule',
          text: 'If |A| = 0, the matrix is singular and the system either possesses infinitely many solutions or no solution.',
        },
      },
      {
        heading: '2. Leontief Open Model & Hawkins-Simon Conditions',
        content:
          'In an n-sector economy, let $A$ be the technical coefficient matrix where $a_{ij} = \\frac{x_{ij}}{X_j}$ represents the input requirement from sector $i$ per unit output of sector $j$. The gross output vector $X$ required to meet final demand $D$ is $X = (I - A)^{-1} D$. For this system to be economically viable and produce positive outputs, the Hawkins-Simon conditions must hold:\n1. All diagonal elements satisfy $(1 - a_{ii}) > 0$.\n2. The determinant $|I - A| > 0$.',
      },
    ],
    definitions: [
      {
        term: 'Technical Coefficient Matrix (A)',
        definition: 'A matrix where element a_ij represents the fraction of industry j output required from industry i.',
        nepaliTerm: 'प्राविधिक गुणांक म्याट्रिक्स',
      },
      {
        term: 'Hawkins-Simon Conditions',
        definition: 'Economic criteria guaranteeing strictly positive gross production outputs for positive final demands.',
        nepaliTerm: 'हकिन्स-साइमन शर्तहरू',
      },
    ],
    formulas: [
      {
        name: 'Matrix Inversion',
        latex: 'A^{-1} = \\frac{1}{|A|} \\text{adj}(A), \\quad (|A| \\neq 0)',
        explanation: 'Multiplicative inverse using the transposed cofactor matrix.',
      },
      {
        name: 'Leontief Gross Output Equation',
        latex: 'X = (I - A)^{-1} D',
        explanation: 'Gross production vector satisfying intermediate and final consumer demand.',
      },
      {
        name: 'Hawkins-Simon Determinant Condition',
        latex: '|I - A| > 0',
        explanation: 'Ensures net production is positive and multiplier effects are finite.',
      },
    ],
    stepByStepExamples: [
      {
        problemStatement:
          'In a 2-sector economy with technical matrix $A = \\begin{pmatrix} 0.2 & 0.3 \\\\ 0.4 & 0.1 \\end{pmatrix}$ and final demand $D = \\begin{pmatrix} 120 \\\\ 180 \\end{pmatrix}$, verify the Hawkins-Simon conditions and determine gross output vector $X$.',
        given: ['A = [[0.2, 0.3], [0.4, 0.1]]', 'D = [120, 180]^T'],
        toFind: 'Hawkins-Simon verification and gross output vector X',
        formulaUsed: 'X = (I - A)^{-1} D',
        solutionSteps: [
          'Form (I - A) = [[0.8, -0.3], [-0.4, 0.9]].',
          'Check diagonal: 1 - a11 = 0.8 > 0, 1 - a22 = 0.9 > 0.',
          'Evaluate determinant: |I - A| = (0.8)(0.9) - (-0.3)(-0.4) = 0.72 - 0.12 = 0.60 > 0. Both conditions hold.',
          'Find inverse (I - A)⁻¹ = (1 / 0.60) * [[0.9, 0.3], [0.4, 0.8]].',
          'Multiply by D: X1 = [0.9(120) + 0.3(180)] / 0.60 = 162 / 0.60 = 270. X2 = [0.4(120) + 0.8(180)] / 0.60 = 192 / 0.60 = 320.',
        ],
        finalAnswer: 'Gross output X_1 = 270 units, X_2 = 320 units.',
        tips: 'Always confirm outputs exceed their respective final demands.',
      },
    ],
    quickRevisionPoints: [
      'A system has a unique solution if and only if |A| ≠ 0.',
      'Hawkins-Simon condition requires both diagonal positivity and positive determinant.',
      'Leontief multiplier matrix is (I - A)⁻¹.',
    ],
    commonMistakesToAvoid: [
      {
        mistake: 'Subtracting I from A instead of A from I.',
        correction: 'Compute I - A, where I is identity matrix.',
        why: 'Subtracting inversely reverses signs of all diagonal and off-diagonal elements.',
      },
      {
        mistake: 'Forgetting to check the Hawkins-Simon conditions before solving.',
        correction: 'State 1 - a_ii > 0 and |I - A| > 0 explicitly.',
        why: 'NEB marking scheme allocates 1.5 marks solely to this verification.',
      },
    ],
    keyGlossary: [
      {
        term: 'Cofactor Matrix',
        definition: 'Matrix formed by signed minors C_ij = (-1)^(i+j) M_ij.',
      },
      {
        term: 'Gross Output',
        definition: 'Total sectoral production including intermediate usage plus final demand.',
      },
    ],
    sourceReferences: [
      {
        name: 'CDC Grade 12 Business Mathematics Curriculum (Ref 9740)',
        url: 'http://lib.moecdc.gov.np/elibrary/pages/download.php?direct=1&noattach=true&ref=9740&ext=pdf&k=',
        retrievedAt: '2026-10-23',
        license: 'public_curriculum',
      },
    ],
    status: 'verified',
    version: 1,
    author: 'NEB Business Mathematics Faculty Panel',
    lastUpdated: '2026-10-23',
    readTimeMinutes: 20,
  },

  // ==========================================
  // BUSINESS MATHEMATICS: CONSUMER & PRODUCER SURPLUS
  // ==========================================
  {
    id: 'note-g12-bmath-c03',
    chapterId: 'g12-bmath-c03',
    subjectId: 'g12-mgmt-bmath',
    grade: '12',
    stream: 'management',
    title: 'Calculus: Definite Integrals, Consumer Surplus & Market Price Dynamics',
    summary:
      'Mathematical integration applied to competitive markets, computing consumer surplus, producer surplus, and the solution of continuous market price dynamic differential equations dy/dt + ay = b.',
    introduction:
      'Definite integration allows economists to measure the aggregate welfare generated in competitive markets. By integrating demand and supply curves up to market equilibrium, we determine the net monetary surplus accruing to consumers and producers.',
    sections: [
      {
        heading: '1. Economic Surplus Integrals',
        content:
          'Let $P_d(q)$ be the inverse demand function and $P_s(q)$ be the inverse supply function. Equilibrium $(p_0, q_0)$ occurs where $P_d(q_0) = P_s(q_0)$.\n- Consumer Surplus: $CS = \\int_0^{q_0} P_d(q)\\,dq - p_0 q_0$.\n- Producer Surplus: $PS = p_0 q_0 - \\int_0^{q_0} P_s(q)\\,dq$.\nTotal Social Surplus = $CS + PS$.',
      },
      {
        heading: '2. Market Price Dynamics Differential Equation',
        content:
          'When market price adjusts continuously in response to excess demand $\\frac{dP}{dt} = k(Q_d - Q_s)$, the price path satisfies a first-order linear differential equation $\\frac{dP}{dt} + aP = b$. The solution is $P(t) = (P(0) - \\frac{b}{a})e^{-at} + \\frac{b}{a}$. As $t \\to \\infty$, $P(t)$ converges to the intertemporal equilibrium price $\\frac{b}{a}$ provided $a > 0$.',
      },
    ],
    definitions: [
      {
        term: 'Consumer Surplus (CS)',
        definition: 'Excess of what buyers are willing to pay over the total amount they actually pay.',
        nepaliTerm: 'उपभोक्ता बचत',
      },
      {
        term: 'Producer Surplus (PS)',
        definition: 'Total revenue received by producers minus the minimum cost required to supply.',
        nepaliTerm: 'उत्पादक बचत',
      },
    ],
    formulas: [
      {
        name: 'Consumer Surplus Integral',
        latex: 'CS = \\int_{0}^{q_0} P_d(q)\\,dq - p_0 q_0',
        explanation: 'Area under demand curve minus total expenditure.',
      },
      {
        name: 'Producer Surplus Integral',
        latex: 'PS = p_0 q_0 - \\int_{0}^{q_0} P_s(q)\\,dq',
        explanation: 'Total revenue minus area under supply curve.',
      },
    ],
    stepByStepExamples: [
      {
        problemStatement:
          'Determine the equilibrium price, quantity, CS, and PS for demand $P_d = 50 - 2q$ and supply $P_s = 20 + q$.',
        given: ['P_d = 50 - 2q', 'P_s = 20 + q'],
        toFind: 'Equilibrium (p₀, q₀), CS, and PS',
        formulaUsed: 'P_d = P_s, \\quad CS = \\int_0^{q_0} P_d dq - p_0 q_0, \\quad PS = p_0 q_0 - \\int_0^{q_0} P_s dq',
        solutionSteps: [
          'Set 50 - 2q = 20 + q => 3q = 30 => q₀ = 10 units.',
          'Price p₀ = 50 - 2(10) = Rs. 30. Expenditure = 30 × 10 = 300.',
          'CS = ∫_0^{10} (50 - 2q) dq - 300 = [50q - q²]_0^{10} - 300 = (500 - 100) - 300 = 100.',
          'PS = 300 - ∫_0^{10} (20 + q) dq = 300 - [20q + 0.5q²]_0^{10} = 300 - (200 + 50) = 50.',
        ],
        finalAnswer: 'Equilibrium: q₀ = 10, p₀ = Rs. 30; CS = Rs. 100, PS = Rs. 50.',
      },
    ],
    quickRevisionPoints: [
      'CS is area above price line and below demand curve.',
      'PS is area below price line and above supply curve.',
      'Stable price path requires damping factor a > 0 in dy/dt + ay = b.',
    ],
    commonMistakesToAvoid: [
      {
        mistake: 'Using supply function instead of demand function when calculating CS.',
        correction: 'CS always integrates inverse demand P_d(q).',
        why: 'Consumer willingness to pay is traced solely by the demand curve.',
      },
    ],
    keyGlossary: [
      {
        term: 'Equilibrium Price',
        definition: 'Market price where quantity demanded equals quantity supplied.',
      },
    ],
    sourceReferences: [
      {
        name: 'NEB Specification Chart & Sample Questions',
        url: 'https://www.collegenp.com/uploads/pdf/2026/06/neb-class-12-optional-subjects-specification-chart-and-sample-questions.pdf',
        retrievedAt: '2026-10-23',
        license: 'public_curriculum',
      },
    ],
    status: 'verified',
    version: 1,
    author: 'NEB Business Mathematics Faculty Panel',
    lastUpdated: '2026-10-23',
    readTimeMinutes: 18,
  },

  // ==========================================
  // ACCOUNTING: SHARE CAPITAL FORFEITURE
  // ==========================================
  {
    id: 'note-g12-acc-c02',
    chapterId: 'g12-acc-c02',
    subjectId: 'g12-mgmt-acc',
    grade: '12',
    stream: 'management',
    title: 'Accounting for Share Capital: Pro-rata Allotment, Forfeiture & Re-issue',
    summary:
      'Master the full accounting cycle for share capital under the Nepal Company Act 2063, including pro-rata allotment schedules, calls-in-arrears, forfeiture of shares, re-issue, and transfer to Capital Reserve.',
    introduction:
      'Share capital is the primary source of long-term finance for a joint stock company. Under the Nepal Company Act 2063, when an issue is over-subscribed, shares are allotted pro-rata. Defaulting shareholders face statutory forfeiture, and any net capital profit realized upon re-issue is transferred to Capital Reserve.',
    sections: [
      {
        heading: '1. Pro-rata Allotment & Excess Application Money',
        content:
          'When shares applied exceed shares offered, pro-rata allotment distributes available shares proportionally. The excess application money paid by applicants is adjusted towards allotment and call dues rather than being refunded.',
      },
      {
        heading: '2. Legal Rules for Forfeiture & Re-issue',
        content:
          'Upon non-payment of calls after a mandatory 14-day statutory notice:\n- **Share Capital A/c** is DEBITED with the called-up face value.\n- **Securities Premium A/c** is DEBITED only if premium was NOT received.\n- **Unpaid Call / Allotment A/c** is CREDITED with unpaid dues.\n- **Share Forfeiture A/c** is CREDITED with the actual cash received towards capital.\nUpon re-issue, discount allowed cannot exceed the credit in Share Forfeiture for those re-issued shares.',
      },
    ],
    definitions: [
      {
        term: 'Forfeiture of Shares',
        definition: 'Cancellation of share membership and seizure of money paid due to default in payment of calls.',
        nepaliTerm: 'शेयर जफत',
      },
      {
        term: 'Capital Reserve',
        definition: 'Reserve created out of capital profits (such as re-issue gain) not distributable as cash dividends.',
        nepaliTerm: 'पूँजीगत जगेडा कोष',
      },
    ],
    formulas: [
      {
        name: 'Capital Reserve Transfer',
        latex: '\\text{Capital Reserve} = (\\text{Forfeited Amount per Share} - \\text{Discount per Share}) \\times \\text{Re-issued Shares}',
        explanation: 'Realized net capital profit transferred to reserve fund.',
      },
    ],
    stepByStepExamples: [
      {
        problemStatement:
          'A company forfeits 200 shares of Rs. 100 each (Rs. 80 called-up) held by Mohan for non-payment of first call of Rs. 30 per share. He had paid Rs. 50 per share. Later, 150 of these shares were re-issued as Rs. 80 paid-up for Rs. 70 per share. Pass journal entries.',
        given: ['Forfeited: 200 shares', 'Called-up: Rs. 80', 'Paid: Rs. 50', 'Re-issue: 150 shares @ Rs. 70 as Rs. 80 paid'],
        toFind: 'Journal entries for forfeiture, re-issue, and capital reserve transfer',
        formulaUsed: 'Capital Reserve = (Paid per share - Discount per share) * Reissued shares',
        solutionSteps: [
          'Forfeiture entry: Debit Share Capital (200 × 80) Rs. 16,000; Credit Share First Call (200 × 30) Rs. 6,000; Credit Share Forfeiture (200 × 50) Rs. 10,000.',
          'Re-issue entry: Debit Bank (150 × 70) Rs. 10,500; Debit Share Forfeiture (150 × 10 discount) Rs. 1,500; Credit Share Capital (150 × 80) Rs. 12,000.',
          'Capital Reserve: Forfeited per share = Rs. 50. Discount per share = Rs. 10. Net gain = Rs. 40 per share. Total transfer for 150 shares = 150 × 40 = Rs. 6,000. Debit Share Forfeiture Rs. 6,000; Credit Capital Reserve Rs. 6,000.',
        ],
        finalAnswer: 'Capital Reserve Transfer = Rs. 6,000. Remaining balance in Share Forfeiture = 50 × Rs. 50 = Rs. 2,500.',
      },
    ],
    quickRevisionPoints: [
      'Share Capital is debited with the CALLED-UP amount, never the nominal face value unless fully called.',
      'Securities Premium is debited only if it was NOT collected.',
      'Discount on re-issue is debited to Share Forfeiture Account.',
    ],
    commonMistakesToAvoid: [
      {
        mistake: 'Debiting Share Capital with full Rs. 100 when only Rs. 80 was called up.',
        correction: 'Always multiply forfeited shares by called-up amount.',
        why: 'Uncalled capital was never credited to Share Capital in the first place.',
      },
      {
        mistake: 'Transferring the full Share Forfeiture balance to Capital Reserve upon partial re-issue.',
        correction: 'Transfer capital profit only for the actual number of shares re-issued.',
        why: 'Surplus on un-reissued shares must stay in Share Forfeiture on the Balance Sheet.',
      },
    ],
    keyGlossary: [
      {
        term: 'Pro-rata Allotment',
        definition: 'Allotment in proportion to applied shares when an issue is over-subscribed.',
      },
    ],
    sourceReferences: [
      {
        name: 'Nepal Company Act 2063 Provisions on Shares',
        url: 'https://prasiddhaacharya.com.np/neb/class-12-account',
        retrievedAt: '2026-10-23',
        license: 'public_curriculum',
      },
    ],
    status: 'verified',
    version: 1,
    author: 'NEB Accounting Faculty Panel',
    lastUpdated: '2026-10-23',
    readTimeMinutes: 22,
  },

  // ==========================================
  // ECONOMICS: MARKET STRUCTURES & MONOPOLY
  // ==========================================
  {
    id: 'note-g12-eco-c01',
    chapterId: 'g12-eco-c01',
    subjectId: 'g12-mgmt-eco',
    grade: '12',
    stream: 'management',
    title: 'Market Structures: Price & Output Determination under Competition and Monopoly',
    summary:
      'Comparative economic theory of market structures, examining short-run and long-run equilibrium under Perfect Competition and Monopoly using TR-TC and MR-MC approaches.',
    introduction:
      'Market structure describes the competitive environment in which firms operate. Under Perfect Competition, firms are price takers facing a horizontal demand curve ($P = AR = MR$). Under Monopoly, a single seller faces a downward sloping demand curve and maximizes profits where Marginal Revenue equals Marginal Cost ($MR = MC$).',
    sections: [
      {
        heading: '1. Profit Maximization Conditions',
        content:
          'Across all market structures, profit maximization requires two conditions:\n1. **First-Order (Necessary):** $MR = MC$.\n2. **Second-Order (Sufficient):** The slope of $MC$ must be greater than the slope of $MR$ ($MC$ cuts $MR$ from below).',
      },
      {
        heading: '2. Monopoly Short-Run vs Long-Run Equilibrium',
        content:
          'In the short run, a monopolist can earn supernormal profit ($AR > SAC$), normal profit ($AR = SAC$), or incur minimum loss ($SAC > AR \\geq AVC$). In the long run, protected by high barriers to entry, a monopolist consistently earns supernormal profits ($AR > LAC$) at the output where $MR = LMC$.',
      },
    ],
    definitions: [
      {
        term: 'Perfect Competition',
        definition: 'Market with numerous buyers and sellers of identical products with free entry and exit.',
        nepaliTerm: 'पूर्ण प्रतिस्पर्धा',
      },
      {
        term: 'Monopoly',
        definition: 'Market with a single seller of a product with no close substitutes, shielded by entry barriers.',
        nepaliTerm: 'एकाधिकार',
      },
    ],
    formulas: [
      {
        name: 'Equilibrium Condition',
        latex: 'MR = MC, \\quad \\frac{d(MC)}{dQ} > \\frac{d(MR)}{dQ}',
        explanation: 'Necessary and sufficient conditions for profit maximization.',
      },
    ],
    stepByStepExamples: [
      {
        problemStatement:
          'A monopolist has inverse demand $P = 100 - 2Q$ and cost $TC = 20 + 10Q + Q^2$. Find profit-maximizing output $Q^*$ and price $P^*$.',
        given: ['P = 100 - 2Q', 'TC = 20 + 10Q + Q^2'],
        toFind: 'Optimal Q*, P*, and profit π',
        formulaUsed: 'MR = MC',
        solutionSteps: [
          'TR = (100 - 2Q)Q = 100Q - 2Q² => MR = 100 - 4Q.',
          'MC = d(TC)/dQ = 10 + 2Q.',
          'Set MR = MC: 100 - 4Q = 10 + 2Q => 6Q = 90 => Q* = 15 units.',
          'Price P* = 100 - 2(15) = Rs. 70.',
          'Profit π = TR - TC = (70 × 15) - (20 + 150 + 225) = 1,050 - 395 = Rs. 655.',
        ],
        finalAnswer: 'Q* = 15 units, P* = Rs. 70, Supernormal profit = Rs. 655.',
      },
    ],
    quickRevisionPoints: [
      'In pure competition, P = AR = MR.',
      'In monopoly, AR is downward sloping and MR lies strictly below AR with twice the slope.',
      'Monopolist operates only on the elastic segment of demand (|η| > 1).',
    ],
    commonMistakesToAvoid: [
      {
        mistake: 'Setting price equal to MC for a monopolist.',
        correction: 'Determine Q* where MR = MC, then project vertically up to the demand curve (AR) to find price.',
        why: 'Monopolists possess price-setting power and charge above marginal cost.',
      },
    ],
    keyGlossary: [
      {
        term: 'Deadweight Loss',
        definition: 'Net loss in social surplus resulting from monopoly output restriction.',
      },
    ],
    sourceReferences: [
      {
        name: 'CDC Class 12 Economics Curriculum Guide Eco. 304',
        url: 'https://gurubaa.com/notes/class-12-notes/',
        retrievedAt: '2026-10-23',
        license: 'public_curriculum',
      },
    ],
    status: 'verified',
    version: 1,
    author: 'NEB Economics Faculty Panel',
    lastUpdated: '2026-10-23',
    readTimeMinutes: 19,
  },
];
