import { ImportantQuestion } from '../types';

/**
 * Grade 12 Management Stream High-Yield Examination Questions
 * Conforming strictly to ImportantQuestion in shared/types.ts
 */
export const GRADE12_MANAGEMENT_IMPORTANT_QUESTIONS: ImportantQuestion[] = [
  // ==========================================
  // BUSINESS MATHEMATICS: LEONTIEF INPUT-OUTPUT & HAWKINS-SIMON
  // ==========================================
  {
    id: 'imp-g12-bmath-01',
    subjectId: 'g12-mgmt-bmath',
    chapterId: 'g12-bmath-c01',
    grade: '12',
    stream: 'management',
    category: 'exam_style',
    frequencyLabel: 'Compulsory 8-Mark Question in Group C of NEB Final Examinations',
    importanceRating: 5,
    defensibleBasis: 'Specification Grid LO 1.1: Leontief open input-output matrix inversion and Hawkins-Simon conditions.',
    questionText:
      'What is an Input-Output Technical Coefficient Matrix? Explain the two Hawkins-Simon conditions for the economic viability of an open Leontief system. Given $A = \\begin{pmatrix} 0.2 & 0.3 \\\\ 0.4 & 0.1 \\end{pmatrix}$ and final consumer demand vector $D = \\begin{pmatrix} 150 \\\\ 200 \\end{pmatrix}$, test for economic viability and determine the required gross output from both industries using the matrix inverse method.',
    marks: 8,
    solutionSummary:
      'State technical coefficients definition and both Hawkins-Simon conditions. Compute (I-A), check determinant |I-A| = 0.60 > 0, invert matrix, and multiply by D.',
    fullVerifiedAnswer:
      '**1. Definition of Technical Coefficient Matrix A:**\n' +
      'In an input-output model, element $a_{ij} = \\frac{x_{ij}}{X_j}$ represents the value of intermediate input from industry $i$ required to produce one unit of gross output of industry $j$.\n\n' +
      '**2. Hawkins-Simon Conditions:**\n' +
      'For positive net output in an economy:\n' +
      '(a) All diagonal elements must satisfy $1 - a_{ii} > 0$ (an industry cannot consume more than one unit of its own output to produce one unit).\n' +
      '(b) The determinant $|I - A| > 0$.\n\n' +
      '**3. Verification:**\n' +
      '$$I - A = \\begin{pmatrix} 0.8 & -0.3 \\\\ -0.4 & 0.9 \\end{pmatrix}$$\n' +
      '- Diagonal elements: $1 - a_{11} = 0.8 > 0$ and $1 - a_{22} = 0.9 > 0$.\n' +
      '- Determinant: $|I - A| = (0.8)(0.9) - (-0.3)(-0.4) = 0.72 - 0.12 = 0.60 > 0$.\n' +
      'Both conditions are satisfied; the system is viable.\n\n' +
      '**4. Matrix Inversion & Output:**\n' +
      '$$(I - A)^{-1} = \\frac{1}{0.60} \\begin{pmatrix} 0.9 & 0.3 \\\\ 0.4 & 0.8 \\end{pmatrix}$$\n' +
      '$$X = (I - A)^{-1} D = \\frac{1}{0.60} \\begin{pmatrix} 0.9(150) + 0.3(200) \\\\ 0.4(150) + 0.8(200) \\end{pmatrix} = \\frac{1}{0.60} \\begin{pmatrix} 135 + 60 \\\\ 60 + 160 \\end{pmatrix} = \\frac{1}{0.60} \\begin{pmatrix} 195 \\\\ 220 \\end{pmatrix} = \\begin{pmatrix} 325.00 \\\\ 366.67 \\end{pmatrix}$$\n' +
      'Gross output of Sector 1 is 325 units and Sector 2 is 366.67 units.',
    keyPointsNeededForFullMarks: [
      'Definition of technical coefficient a_ij',
      'Both Hawkins-Simon conditions stated explicitly',
      'Calculation of (I - A) and determinant 0.60 > 0',
      'Adjoint matrix and inverse',
      'Final gross output vector X = [325, 366.67]^T with units',
    ],
    sourceReferences: [
      {
        name: 'CDC Class 12 Business Mathematics Curriculum Ref 9740',
        url: 'http://lib.moecdc.gov.np/elibrary/pages/download.php?direct=1&noattach=true&ref=9740&ext=pdf&k=',
        retrievedAt: '2026-10-23',
        license: 'public_curriculum',
      },
    ],
    status: 'verified',
  },

  // ==========================================
  // ACCOUNTING: COMPREHENSIVE PRO-RATA SHARE FORFEITURE
  // ==========================================
  {
    id: 'imp-g12-acc-01',
    subjectId: 'g12-mgmt-acc',
    chapterId: 'g12-acc-c02',
    grade: '12',
    stream: 'management',
    category: 'exam_style',
    frequencyLabel: 'Highest Weightage 8-Mark Compulsory Practical Question in Accounting',
    importanceRating: 5,
    defensibleBasis: 'Company Act 2063 & NEB Specification Grid Unit 2: Issue, Pro-rata allotment, Forfeiture & Re-issue of Shares.',
    questionText:
      'A company issued 40,000 shares of Rs. 100 each at 10% premium, payable: Rs. 25 on Application, Rs. 45 on Allotment (including premium), and Rs. 40 on Call. Applications were received for 60,000 shares. Allotment was made pro-rata to applicants of 50,000 shares, and 10,000 applications were rejected and refunded. Excess application money was adjusted on allotment.\nRamesh, holding 500 allotted shares, failed to pay allotment and call money, and his shares were forfeited. 400 of these shares were re-issued at Rs. 85 as fully paid up. Pass journal entries for Forfeiture, Re-issue, and Capital Reserve transfer.',
    marks: 8,
    solutionSummary:
      'Calculate pro-rata ratio (5:4), Ramesh applied 625 shares, excess application money Rs. 3,125. Allotment unpaid = Rs. 19,375. Pass forfeiture, re-issue, and transfer Rs. 6,500 to Capital Reserve.',
    fullVerifiedAnswer:
      '**Working Notes:**\n' +
      '1. Pro-rata ratio = 50,000 : 40,000 = 5 : 4.\n' +
      '2. Shares applied by Ramesh = 500 × (5/4) = 625 shares.\n' +
      '3. Application money paid = 625 × 25 = Rs. 15,625.\n' +
      '4. Application money due on 500 shares = 500 × 25 = Rs. 12,500.\n' +
      '5. Excess application money adjusted on allotment = Rs. 3,125.\n' +
      '6. Allotment due on 500 shares = 500 × 45 = Rs. 22,500.\n' +
      '7. Net unpaid allotment = 22,500 - 3,125 = Rs. 19,375.\n' +
      '8. Call unpaid = 500 × 40 = Rs. 20,000.\n\n' +
      '**Journal Entries:**\n' +
      '1. **Forfeiture Entry:**\n' +
      '- Share Capital A/c Dr. (500 × 100) = Rs. 50,000\n' +
      '- Securities Premium A/c Dr. (500 × 10) = Rs. 5,000\n' +
      '- To Share Allotment A/c = Rs. 19,375\n' +
      '- To Share First & Final Call A/c = Rs. 20,000\n' +
      '- To Share Forfeiture A/c = Rs. 15,625\n\n' +
      '2. **Re-issue Entry (400 shares @ 85):**\n' +
      '- Bank A/c Dr. (400 × 85) = Rs. 34,000\n' +
      '- Share Forfeiture A/c Dr. (400 × 15 discount) = Rs. 6,000\n' +
      '- To Share Capital A/c (400 × 100) = Rs. 40,000\n\n' +
      '3. **Capital Reserve Transfer:**\n' +
      'Forfeited per share = 15,625 / 500 = Rs. 31.25. Discount = Rs. 15.00. Net gain = Rs. 16.25 per share.\n' +
      'Total for 400 shares = 400 × 16.25 = Rs. 6,500.\n' +
      '- Share Forfeiture A/c Dr. = Rs. 6,500\n' +
      '- To Capital Reserve A/c = Rs. 6,500.',
    keyPointsNeededForFullMarks: [
      'Pro-rata calculation of Ramesh applied shares (625 shares)',
      'Adjustment of excess application money against allotment',
      'Debit to Securities Premium since allotment premium was not received',
      'Forfeiture journal entry with correct account splits',
      'Re-issue discount absorbing entry',
      'Capital Reserve calculation on 400 re-issued shares (Rs. 6,500)',
    ],
    sourceReferences: [
      {
        name: 'NEB Model Question Paper Principles of Accounting 2079/2080',
        url: 'https://prasiddhaacharya.com.np/neb/class-12-account',
        retrievedAt: '2026-10-23',
        license: 'public_curriculum',
      },
    ],
    status: 'verified',
  },
];
