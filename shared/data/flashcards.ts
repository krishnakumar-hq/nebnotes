import { Flashcard } from '../types';

export const FLASHCARDS: Flashcard[] = [
  // Rotational Dynamics (Grade 12 Physics)
  {
    id: 'fc-phy-01',
    subjectId: 'g12-sci-physics',
    chapterId: 'g12-phy-c01',
    grade: '12',
    front: 'What is the formula for the moment of inertia of a uniform solid sphere about its diameter?',
    back: '$$I = \\frac{2}{5} M R^2$$\n(Notice that for a hollow thin spherical shell, $I = \\frac{2}{3} M R^2$)',
    category: 'formula',
    hint: 'Contains the fraction 2/5'
  },
  {
    id: 'fc-phy-02',
    subjectId: 'g12-sci-physics',
    chapterId: 'g12-phy-c01',
    grade: '12',
    front: 'State the Theorem of Parallel Axes in rotational dynamics.',
    back: '$$I = I_{cm} + M d^2$$\nThe moment of inertia about any arbitrary axis equals the moment of inertia about a parallel axis passing through its center of mass ($I_{cm}$) plus the product of total mass ($M$) and square of the perpendicular distance ($d^2$) between the two axes.',
    category: 'rule',
    hint: 'Involves I_cm and Md²'
  },
  {
    id: 'fc-phy-03',
    subjectId: 'g12-sci-physics',
    chapterId: 'g12-phy-c01',
    grade: '12',
    front: 'What is the fundamental condition required for Angular Momentum to be conserved?',
    back: 'The net external torque acting on the system must be zero ($\\tau_{ext} = 0$). Internal torques cannot change total angular momentum.',
    category: 'concept',
    hint: 'Think about external torque'
  },
  {
    id: 'fc-phy-04',
    subjectId: 'g12-sci-physics',
    chapterId: 'g12-phy-c01',
    grade: '12',
    front: 'When a body rolls without slipping down an incline, what is the formula for its linear acceleration?',
    back: '$$a = \\frac{g \\sin\\theta}{1 + \\frac{k^2}{R^2}}$$\nwhere $k$ is the radius of gyration and $R$ is body radius.',
    category: 'formula',
    hint: 'Involves g sin θ and radius of gyration ratio'
  },

  // Accountancy (Grade 12 Management)
  {
    id: 'fc-acc-01',
    subjectId: 'g12-mgmt-acc',
    chapterId: 'g12-acc-c01',
    grade: '12',
    front: 'What is the maximum discount permitted by law when re-issuing forfeited shares?',
    back: 'The maximum allowable discount cannot exceed the amount already collected and credited in the **Share Forfeiture Account** on those specific re-issued shares.',
    category: 'rule',
    hint: 'Tied to the amount previously forfeited'
  },
  {
    id: 'fc-acc-02',
    subjectId: 'g12-mgmt-acc',
    chapterId: 'g12-acc-c01',
    grade: '12',
    front: 'To which account is the net surplus or profit on re-issue of forfeited shares transferred?',
    back: '**Capital Reserve Account** (It is a capital gain, not an operating revenue, so it cannot be used for regular cash dividends).',
    category: 'concept',
    hint: 'A special reserve for capital gains'
  },
  {
    id: 'fc-acc-03',
    subjectId: 'g12-mgmt-acc',
    chapterId: 'g12-acc-c01',
    grade: '12',
    front: 'What is the difference between Calls-in-Arrears and Calls-in-Advance?',
    back: '- **Calls-in-Arrears:** Amount called up by the company but NOT paid by the shareholder by the due date.\n- **Calls-in-Advance:** Money received from a shareholder prior to the formal call being made.',
    category: 'definition',
    hint: 'Arrears = unpaid debt; Advance = early payment'
  },

  // Grade 10 Science (SEE)
  {
    id: 'fc-sci10-01',
    subjectId: 'g10-sci',
    chapterId: 'g10-sci-c01',
    grade: '10',
    front: 'What is the value and SI unit of the Universal Gravitational Constant (G)?',
    back: '$$G = 6.67 \\times 10^{-11} \\text{ N}\\cdot\\text{m}^2/\\text{kg}^2$$\nIts value remains invariant everywhere in the cosmos.',
    category: 'formula',
    hint: '6.67 x 10^-11'
  },
  {
    id: 'fc-sci10-02',
    subjectId: 'g10-sci',
    chapterId: 'g10-sci-c01',
    grade: '10',
    front: 'Why is the acceleration due to gravity (g) higher at the Earth’s poles than at the equator?',
    back: 'Because Earth is an oblate spheroid. The polar radius ($R_p$) is shorter than equatorial radius ($R_e$) by ~21 km. Since $g \\propto \\frac{1}{R^2}$, smaller radius yields higher gravity.',
    category: 'concept',
    hint: 'Earth is not a sphere; inverse square law'
  },

  // Grade 11 Physics
  {
    id: 'fc-phy11-01',
    subjectId: 'g11-sci-physics',
    chapterId: 'g11-phy-c01',
    grade: '11',
    front: 'What is the condition for two vectors to be orthogonal (mutually perpendicular)?',
    back: 'Their scalar (dot) product must be zero:\n$$\\vec{A} \\cdot \\vec{B} = AB\\cos(90^\\circ) = 0$$\nIn rectangular coordinates: $A_x B_x + A_y B_y + A_z B_z = 0$.',
    category: 'rule',
    hint: 'Dot product equals zero'
  },
  {
    id: 'fc-phy11-02',
    subjectId: 'g11-sci-physics',
    chapterId: 'g11-phy-c01',
    grade: '11',
    front: 'At what launch angle is the horizontal range of a projectile maximum on a flat plane?',
    back: '$$\\theta = 45^\\circ$$\nFrom $R = \\frac{u^2 \\sin(2\\theta)}{g}$, range is maximum when $\\sin(2\\theta) = 1 \\implies 2\\theta = 90^\\circ \\implies \\theta = 45^\\circ$. Maximum range: $R_{max} = \\frac{u^2}{g}$.',
    category: 'concept',
    hint: 'Half of 90 degrees'
  },

  // Grade 11 Accounting
  {
    id: 'fc-acc11-01',
    subjectId: 'g11-mgmt-acc',
    chapterId: 'g11-acc-c01',
    grade: '11',
    front: 'State the fundamental accounting equation and its expanded form.',
    back: '$$\\text{Assets} = \\text{Liabilities} + \\text{Capital}$$\nExpanded: $\\text{Assets} = \\text{Liabilities} + \\text{Capital} + \\text{Revenues} - \\text{Expenses} - \\text{Drawings}$.',
    category: 'formula',
    hint: 'Assets equals the sum of two claims'
  },

  // Grade 10 Math (SEE)
  {
    id: 'fc-mat10-01',
    subjectId: 'g10-cmath',
    chapterId: 'g10-cmath-c01',
    grade: '10',
    front: 'What is the formula for Compound Amount when interest is compounded semi-annually (half-yearly)?',
    back: '$$CA = P \\left(1 + \\frac{R}{200}\\right)^{2T}$$\nwhere $P$ is principal, $R$ is annual rate %, and $T$ is time in years.',
    category: 'formula',
    hint: 'Rate divided by 200, time multiplied by 2'
  },

  // Grade 8 Science (BLE)
  {
    id: 'fc-sci8-01',
    subjectId: 'g8-sci',
    chapterId: 'g8-sci-c02',
    grade: '8',
    front: 'What is the relationship between Mechanical Advantage (MA), Velocity Ratio (VR), and Efficiency (η)?',
    back: '$$\\eta = \\frac{\\text{MA}}{\\text{VR}} \\times 100\\% \\implies \\text{MA} = \\eta \\times \\text{VR}$$\nSince $\\eta < 100\\%$, MA is always strictly less than VR in real machines.',
    category: 'formula',
    hint: 'Efficiency = (MA / VR) x 100%'
  },

  // Grade 6 Science
  {
    id: 'fc-sci6-01',
    subjectId: 'g6-sci',
    chapterId: 'g6-sci-c01',
    grade: '6',
    front: 'What are the SI base units of Length, Mass, and Time?',
    back: '- Length: **Metre (m)**\n- Mass: **Kilogram (kg)**\n- Time: **Second (s)**',
    category: 'definition',
    hint: 'Meter, Kilogram, Second'
  }
];
