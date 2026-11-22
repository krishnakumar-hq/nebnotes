import { AssignmentItem } from '../types';

/**
 * Grade 12 Management Stream Comprehensive Practice Assignments
 * Conforming strictly to AssignmentItem in shared/types.ts
 */
export const GRADE12_MANAGEMENT_ASSIGNMENTS: AssignmentItem[] = [
  {
    id: 'asg-g12-bmath-01',
    subjectId: 'g12-mgmt-bmath',
    chapterId: 'g12-bmath-c01',
    grade: '12',
    stream: 'management',
    assignmentNumber: 1,
    title: 'Business Mathematics Practice Set: Matrix Inversion & Optimization',
    instructions: 'Solve all multi-part mathematical problems showing full matrix calculations and second-order derivative checks.',
    totalMarks: 20,
    suggestedDurationMinutes: 60,
    subQuestions: [
      {
        number: '1.a',
        marks: 10,
        question:
          'Solve the system using Matrix Inversion Method:\n$$2x + 3y - z = 9$$\n$$x - y + 2z = -1$$\n$$3x + y + z = 8$$',
        fullSolution:
          '1. In matrix form $AX = B$:\n$$A = \\begin{pmatrix} 2 & 3 & -1 \\\\ 1 & -1 & 2 \\\\ 3 & 1 & 1 \\end{pmatrix}, \\quad X = \\begin{pmatrix} x \\\\ y \\\\ z \\end{pmatrix}, \\quad B = \\begin{pmatrix} 9 \\\\ -1 \\\\ 8 \\end{pmatrix}$$\n2. Determinant $|A| = 2(-1 - 2) - 3(1 - 6) - 1(1 + 3) = -6 + 15 - 4 = 5 \\neq 0$.\n3. Cofactor matrix: $C_{11}=-3, C_{12}=5, C_{13}=4; C_{21}=-4, C_{22}=5, C_{23}=7; C_{31}=5, C_{32}=-5, C_{33}=-5$.\n4. Adjoint $\\text{adj}(A) = C^T = \\begin{pmatrix} -3 & -4 & 5 \\\\ 5 & 5 & -5 \\\\ 4 & 7 & -5 \\end{pmatrix}$.\n5. $X = A^{-1} B = \\frac{1}{5} \\begin{pmatrix} -3(9) - 4(-1) + 5(8) \\\\ 5(9) + 5(-1) - 5(8) \\\\ 4(9) + 7(-1) - 5(8) \\end{pmatrix} = \\frac{1}{5} \\begin{pmatrix} 17 \\\\ 0 \\\\ -11 \\end{pmatrix}$.',
        workingNotes: ['Check back-substitution into eq 3: 3(17/5) + 0 - 11/5 = 40/5 = 8. Satisfied.'],
        finalResult: 'x = 17/5 = 3.4, y = 0, z = -11/5 = -2.2',
      },
      {
        number: '1.b',
        marks: 10,
        question:
          'A competitive market has demand $P_d = 100 - 4Q$ and supply $P_s = 20 + 4Q$. Calculate equilibrium price and consumer surplus.',
        fullSolution:
          '1. Set $P_d = P_s: 100 - 4Q = 20 + 4Q \\implies 8Q = 80 \\implies q_0 = 10$ units.\n2. Equilibrium price: $p_0 = 100 - 4(10) = Rs. 60$.\n3. Consumer Surplus:\n$$CS = \\int_0^{10} (100 - 4Q)\\,dQ - (60)(10) = [100Q - 2Q^2]_0^{10} - 600 = (1000 - 200) - 600 = Rs. 200$$.',
        workingNotes: ['Total customer expenditure is Rs. 600.'],
        finalResult: 'q₀ = 10, p₀ = Rs. 60, Consumer Surplus = Rs. 200',
      },
    ],
    sourceReferences: [
      {
        name: 'NEB Business Mathematics Specification Grid',
        url: 'http://lib.moecdc.gov.np/elibrary/pages/download.php?direct=1&noattach=true&ref=9740&ext=pdf&k=',
        retrievedAt: '2026-10-23',
        license: 'public_curriculum',
      },
    ],
    status: 'verified',
    createdAt: '2026-10-23',
  },
  {
    id: 'asg-g12-acc-c02-01',
    subjectId: 'g12-mgmt-acc',
    chapterId: 'g12-acc-c02',
    grade: '12',
    stream: 'management',
    assignmentNumber: 1,
    title: 'Principles of Accounting Practice Set: Share Allotment & Cost Sheet',
    instructions: 'Prepare complete journal entries with proper narrations and standard cost sheet formats.',
    totalMarks: 20,
    suggestedDurationMinutes: 60,
    subQuestions: [
      {
        number: '1.a',
        marks: 10,
        question:
          'Lumbini Beverages Ltd. issued 10,000 shares of Rs. 100 each at par payable: Rs. 20 on Application, Rs. 50 on Allotment, and Rs. 30 on Call. Applications were received for 15,000 shares. 3,000 applications were rejected and refunded; remaining were allotted pro-rata. Pass journal entries up to allotment.',
        fullSolution:
          '1. Application received: Dr. Bank (15,000 × 20) Rs. 300,000; Cr. Share Application Rs. 300,000.\n2. Application transfer: Dr. Share Application Rs. 300,000; Cr. Share Capital (10,000 × 20) Rs. 200,000; Cr. Bank (Refund 3,000 × 20) Rs. 60,000; Cr. Share Allotment (Excess 2,000 × 20) Rs. 40,000.\n3. Allotment due: Dr. Share Allotment (10,000 × 50) Rs. 500,000; Cr. Share Capital Rs. 500,000.\n4. Allotment received: Dr. Bank (500,000 - 40,000) Rs. 460,000; Cr. Share Allotment Rs. 460,000.',
        workingNotes: ['Excess application money from 2,000 shares is Rs. 40,000.'],
        finalResult: 'Net cash collected on allotment = Rs. 460,000',
      },
      {
        number: '1.b',
        marks: 10,
        question:
          'Prepare a Cost Sheet for 2,000 units: Direct Materials Rs. 80,000; Direct Wages Rs. 50,000; Direct Expenses Rs. 10,000; Factory Overhead 40% of Direct Wages; Admin Overhead 20% of Works Cost; Selling Overhead Rs. 5/unit; Profit 20% on Selling Price.',
        fullSolution:
          '1. Prime Cost = 80k + 50k + 10k = Rs. 140,000.\n2. Add Factory Overhead = 40% of 50k = Rs. 20,000. Works Cost = Rs. 160,000.\n3. Add Admin Overhead = 20% of 160k = Rs. 32,000. Cost of Production = Rs. 192,000.\n4. Add Selling Overhead = 2,000 × 5 = Rs. 10,000. Total Cost = Rs. 202,000.\n5. Profit (20% on Sales = 25% on Cost) = 202,000 × 0.25 = Rs. 50,500.\nTotal Sales Value = Rs. 252,500. Selling Price per unit = Rs. 126.25.',
        workingNotes: ['Profit on cost rate = 20 / (100 - 20) = 25%.'],
        finalResult: 'Total Sales = Rs. 252,500 (Selling Price per unit = Rs. 126.25)',
      },
    ],
    sourceReferences: [
      {
        name: 'Prasiddha Acharya Class 12 Account Reference',
        url: 'https://prasiddhaacharya.com.np/neb/class-12-account',
        retrievedAt: '2026-10-23',
        license: 'public_curriculum',
      },
    ],
    status: 'verified',
    createdAt: '2026-10-23',
  },
];
