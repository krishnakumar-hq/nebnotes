import { ImportantQuestion } from '../types';
import { GRADE12_SCIENCE_IMPORTANT_QUESTIONS } from './grade12ScienceImportantQuestions';
import { GRADE12_MANAGEMENT_IMPORTANT_QUESTIONS } from './grade12ManagementImportantQuestions';
import { SEE_GRADE10_IMPORTANT_QUESTIONS } from './seeGrade10ImportantQuestions';
import { GRADE11_SCIENCE_IMPORTANT_QUESTIONS } from './grade11ScienceImportantQuestions';
import { GRADE11_ENGLISH_IMPORTANT_QUESTIONS } from './grade11EnglishImportantQuestions';
import { GRADE12_ENGLISH_IMPORTANT_QUESTIONS } from './grade12EnglishImportantQuestions';
import { GRADE11_MANAGEMENT_IMPORTANT_QUESTIONS } from './grade11ManagementImportantQuestions';
import { BASIC_SECONDARY_IMPORTANT_QUESTIONS } from './basicSecondaryImportantQuestions';
import { GRADE11_NEPALI_IMPORTANT_QUESTIONS } from './grade11NepaliImportantQuestions';
import { GRADE12_NEPALI_IMPORTANT_QUESTIONS } from './grade12NepaliImportantQuestions';
import { EDITOR_STUDIO_SCHOOL_IMPORTANT_QUESTIONS } from './editorGeneratedStudioSchoolImportantQuestions';
import { EDITOR_STUDIO_SCHOOL_IMPORTANT_QUESTIONS } from './editorGeneratedStudioSchoolImportantQuestions';

export { GRADE12_SCIENCE_IMPORTANT_QUESTIONS } from './grade12ScienceImportantQuestions';
export { GRADE12_MANAGEMENT_IMPORTANT_QUESTIONS } from './grade12ManagementImportantQuestions';
export { SEE_GRADE10_IMPORTANT_QUESTIONS } from './seeGrade10ImportantQuestions';
export { GRADE11_SCIENCE_IMPORTANT_QUESTIONS } from './grade11ScienceImportantQuestions';
export { GRADE11_ENGLISH_IMPORTANT_QUESTIONS } from './grade11EnglishImportantQuestions';
export { GRADE12_ENGLISH_IMPORTANT_QUESTIONS } from './grade12EnglishImportantQuestions';
export { GRADE11_MANAGEMENT_IMPORTANT_QUESTIONS } from './grade11ManagementImportantQuestions';
export { BASIC_SECONDARY_IMPORTANT_QUESTIONS } from './basicSecondaryImportantQuestions';
export { GRADE11_NEPALI_IMPORTANT_QUESTIONS } from './grade11NepaliImportantQuestions';
export { GRADE12_NEPALI_IMPORTANT_QUESTIONS } from './grade12NepaliImportantQuestions';

export const IMPORTANT_QUESTIONS: ImportantQuestion[] = [
  ...GRADE12_SCIENCE_IMPORTANT_QUESTIONS,
  ...GRADE12_MANAGEMENT_IMPORTANT_QUESTIONS,
  ...SEE_GRADE10_IMPORTANT_QUESTIONS,
  ...GRADE11_SCIENCE_IMPORTANT_QUESTIONS,
  ...GRADE11_ENGLISH_IMPORTANT_QUESTIONS,
  ...GRADE12_ENGLISH_IMPORTANT_QUESTIONS,
  ...GRADE11_NEPALI_IMPORTANT_QUESTIONS,
  ...GRADE12_NEPALI_IMPORTANT_QUESTIONS,
  ...EDITOR_STUDIO_SCHOOL_IMPORTANT_QUESTIONS,
  ...EDITOR_STUDIO_SCHOOL_IMPORTANT_QUESTIONS,
  ...GRADE11_MANAGEMENT_IMPORTANT_QUESTIONS,
  ...BASIC_SECONDARY_IMPORTANT_QUESTIONS,
  {
    id: 'iq-g12-phy-01',
    subjectId: 'g12-sci-physics',
    chapterId: 'g12-phy-c01',
    grade: '12',
    stream: 'science',
    category: 'high_priority',
    frequencyLabel: 'Asked in NEB 2075, 2077, 2079, 2080',
    importanceRating: 5,
    defensibleBasis: 'Directly maps to CDC Specification Grid LO 1.3: Acceleration of rolling bodies on an inclined plane. Frequently tested as a 4-mark theoretical derivation or numerical.',
    questionText: 'Derive an expression for the acceleration of a cylindrical or spherical body rolling down an inclined plane of angle $\\theta$ without slipping. Hence, prove that a solid sphere reaches the bottom earlier than a solid cylinder.',
    marks: 4,
    solutionSummary: 'Apply energy conservation or torque balance: a = (g sin θ) / (1 + k²/R²). Compare k²/R² values: 0.40 (solid sphere) vs 0.50 (solid cylinder).',
    fullVerifiedAnswer: `**Derivation:**
1. Consider a circular body of mass $M$ and radius $R$ rolling down an incline of angle $\\theta$ from rest over a height $h$.
2. By conservation of mechanical energy:
   $$Mgh = K_{trans} + K_{rot} = \\frac{1}{2} M v^2 + \\frac{1}{2} I \\omega^2$$
3. Substitute $I = M k^2$ and $\\omega = v/R$:
   $$Mgh = \\frac{1}{2} M v^2 \\left(1 + \\frac{k^2}{R^2}\\right) \\implies v = \\sqrt{\\frac{2gh}{1 + k^2/R^2}}$$
4. Using kinematic relation $v^2 = u^2 + 2as$ with $u=0$ and length along incline $s = h / \\sin\\theta$:
   $$\\frac{2gh}{1 + k^2/R^2} = 2 a \\left(\\frac{h}{\\sin\\theta}\\right) \\implies a = \\frac{g \\sin\\theta}{1 + \\frac{k^2}{R^2}}$$

**Comparison between Solid Sphere and Solid Cylinder:**
- For Solid Sphere: $I = \\frac{2}{5} M R^2 \\implies \\frac{k^2}{R^2} = \\frac{2}{5} = 0.40$.
  $$a_{sphere} = \\frac{g \\sin\\theta}{1 + 0.40} = \\frac{g \\sin\\theta}{1.40} = 0.714 g \\sin\\theta$$
- For Solid Cylinder: $I = \\frac{1}{2} M R^2 \\implies \\frac{k^2}{R^2} = \\frac{1}{2} = 0.50$.
  $$a_{cylinder} = \\frac{g \\sin\\theta}{1 + 0.50} = \\frac{g \\sin\\theta}{1.50} = 0.667 g \\sin\\theta$$
- Since $a_{sphere} > a_{cylinder}$, and the distance $s$ is identical, from $s = \\frac{1}{2}at^2 \\implies t = \\sqrt{2s/a}$, the solid sphere takes less time and reaches the bottom earlier.`,
    keyPointsNeededForFullMarks: [
      'Correct energy equation with both translational and rotational terms (1 mark)',
      'Algebraic substitution of radius of gyration k and ω = v/R (1 mark)',
      'Clear final derivation a = (g sin θ) / (1 + k²/R²) (1 mark)',
      'Accurate numerical comparison of k²/R² showing a_sphere > a_cylinder (1 mark)'
    ],
    sourceReferences: [
      {
        name: 'CDC Physics Specification Grid 2080',
        url: 'https://moecdc.gov.np/',
        retrievedAt: '2026-10-23',
        license: 'public_curriculum'
      }
    ],
    status: 'verified'
  },
  {
    id: 'iq-g12-phy-02',
    subjectId: 'g12-sci-physics',
    chapterId: 'g12-phy-c01',
    grade: '12',
    stream: 'science',
    category: 'high_priority',
    frequencyLabel: 'Repeated in NEB 2074, 2076, 2078, 2080',
    importanceRating: 5,
    defensibleBasis: 'Directly addresses CDC Specification Grid LO 1.2: Relation between torque and angular momentum, conditions of equilibrium, and conservation principles. Core 4-mark theoretical board question.',
    questionText: 'State the conditions of equilibrium for a rigid body. Derive the relationship between torque and angular momentum ($\\tau = \\frac{dL}{dt}$) for a body rotating about a fixed axis, and explain how a cat can land on its feet when dropped upside down using the principle of conservation of angular momentum.',
    marks: 4,
    solutionSummary: 'State ΣF = 0 and Στ = 0. Differentiate L = Iω to yield dL/dt = Iα = τ. Explain that in free fall τ_ext = 0, so the cat rotates front and rear body segments in opposite directions with different moments of inertia to achieve 180° rotation with net zero angular momentum.',
    fullVerifiedAnswer: `**Part 1: Conditions of Equilibrium for a Rigid Body:**
For a rigid body to remain in complete mechanical equilibrium, two independent conditions must be satisfied:
1. **Translational Equilibrium (First Condition):** The vector sum of all external forces acting on the body must be zero:
   $$\\sum \\vec{F}_{ext} = 0 \\implies \\sum F_x = 0, \\quad \\sum F_y = 0, \\quad \\sum F_z = 0$$
   This ensures linear acceleration is zero ($a_{cm} = 0$).
2. **Rotational Equilibrium (Second Condition):** The vector sum of all external torques acting on the body about any reference axis must be zero:
   $$\\sum \\vec{\\tau}_{ext} = 0$$
   This ensures angular acceleration is zero ($\\alpha = 0$).

**Part 2: Derivation of $\\tau = \\frac{dL}{dt}$:**
1. Consider a rigid body rotating about a fixed axis with angular velocity $\\omega$.
2. Its angular momentum about the axis is defined as:
   $$L = I \\omega$$
   where $I$ is the moment of inertia about the axis of rotation.
3. Differentiating both sides with respect to time $t$:
   $$\\frac{dL}{dt} = \\frac{d}{dt}(I \\omega)$$
4. For a rigid body rotating about a fixed axis, its mass and geometry remain constant, so $I$ is time-invariant:
   $$\\frac{dL}{dt} = I \\left(\\frac{d\\omega}{dt}\\right)$$
5. Since angular acceleration is defined as $\\alpha = \\frac{d\\omega}{dt}$, we obtain:
   $$\\frac{dL}{dt} = I \\alpha$$
6. According to Newton\'s second law for rotational dynamics, applied torque is $\\tau = I \\alpha$. Therefore:
   $$\\tau = \\frac{dL}{dt}$$
   *(The rate of change of angular momentum of a rotating body equals the net external torque acting upon it).*

**Part 3: Physics of Cat Landing on Its Feet (Righting Reflex):**
1. While falling in mid-air upside down, no external torque acts on the cat about its center of mass ($\\tau_{ext} = 0$, neglecting minor air drag).
2. Consequently, its total angular momentum remains strictly conserved at zero:
   $$L_{total} = L_{front} + L_{rear} = 0$$
3. The cat arches and twists its flexible spine into two independently turning halves:
   - It pulls its front legs tightly inwards, drastically reducing the moment of inertia of its front half ($I_{front}$).
   - Simultaneously, it stretches its rear legs outward, increasing the moment of inertia of its rear half ($I_{rear}$).
4. When the cat twists its front body through a large angle in one direction, its rear body rotates in the opposite direction through a much smaller angle because $I_{front} \\omega_{front} = - I_{rear} \\omega_{rear}$.
5. The cat then reverses leg positions (extends front legs, tucks rear legs) and counter-twists. Through this coordinated sequence, the cat rotates its entire body by $180^\\circ$ while keeping total angular momentum exactly zero, landing safely on all four paws.`,
    keyPointsNeededForFullMarks: [
      'Two equilibrium conditions: ΣF = 0 and Στ = 0 stated clearly (1 mark)',
      'Step-by-step differentiation of L = Iω leading to dL/dt = Iα = τ (1.5 marks)',
      'Statement of conservation of angular momentum during free fall (τ_ext = 0) (0.5 marks)',
      'Physical explanation of changing moment of inertia of front vs rear body segments (1 mark)'
    ],
    sourceReferences: [
      {
        name: 'CDC Grade 12 Physics Curriculum & Specification Grid',
        url: 'https://moecdc.gov.np/',
        retrievedAt: '2026-10-23',
        license: 'public_curriculum'
      }
    ],
    status: 'verified'
  },
  {
    id: 'iq-g12-phy-03',
    subjectId: 'g12-sci-physics',
    chapterId: 'g12-phy-c01',
    grade: '12',
    stream: 'science',
    category: 'conceptual',
    frequencyLabel: 'Featured in NEB 2075, 2079 & CDC Model Questions',
    importanceRating: 5,
    defensibleBasis: 'Assesses deep conceptual understanding of the role of static friction in rolling without slipping, derivation of limiting friction coefficient, and mechanical energy conservation.',
    questionText: 'A body of mass $M$ and radius $R$ rolls down an inclined plane of inclination $\\theta$ without slipping. Derive an expression for the minimum coefficient of static friction ($\\mu_s$) required between the body and the plane to prevent slipping. Explain why static friction does not dissipate mechanical energy during pure rolling.',
    marks: 4,
    solutionSummary: 'Set up translational equation Mg sin θ - f = Ma and rotational equation f·R = Iα. Solve for f = (Mg sin θ) / (1 + R²/k²). Use f ≤ μ_s N = μ_s Mg cos θ to yield μ_s ≥ tan θ / (1 + R²/k²). Static friction does zero work because the contact point is instantaneously at rest.',
    fullVerifiedAnswer: `**Part 1: Derivation of Minimum Coefficient of Static Friction:**
1. Consider a circular body of mass $M$ and radius $R$ rolling down an incline of angle $\\theta$ without slipping.
2. The forces acting on the body are:
   - Weight $Mg$ acting vertically downwards.
   - Normal reaction $N = Mg \\cos\\theta$ perpendicular to the incline.
   - Component of gravity along the incline: $Mg \\sin\\theta$ downwards.
   - Force of static friction $f_s$ acting upwards along the inclined plane at the contact point.
3. **Translational Equation of Motion:**
   $$Mg \\sin\\theta - f_s = Ma \\implies f_s = Mg \\sin\\theta - Ma$$
4. **Rotational Equation of Motion:**
   The torque about the center of mass is provided solely by friction:
   $$\\tau = f_s \\cdot R = I \\alpha$$
   For pure rolling without slipping, $a = R \\alpha \\implies \\alpha = a/R$.
   Substituting $I = M k^2$:
   $$f_s \\cdot R = M k^2 \\left(\\frac{a}{R}\\right) \\implies f_s = M a \\left(\\frac{k^2}{R^2}\\right)$$
5. **Determine Acceleration ($a$):**
   Equating the two expressions for $f_s$:
   $$Mg \\sin\\theta - Ma = Ma \\left(\\frac{k^2}{R^2}\\right) \\implies Ma \\left(1 + \\frac{k^2}{R^2}\\right) = Mg \\sin\\theta \\implies a = \\frac{g \\sin\\theta}{1 + \\frac{k^2}{R^2}}$$
6. **Determine Friction Force ($f_s$):**
   $$f_s = M \\left(\\frac{g \\sin\\theta}{1 + \\frac{k^2}{R^2}}\\right) \\left(\\frac{k^2}{R^2}\\right) = \\frac{Mg \\sin\\theta}{1 + \\frac{R^2}{k^2}}$$
7. **Condition for Pure Rolling (No Slipping):**
   The frictional force cannot exceed the maximum available static friction:
   $$f_s \\le \\mu_s N$$
   Substituting $f_s$ and $N = Mg \\cos\\theta$:
   $$\\frac{Mg \\sin\\theta}{1 + \\frac{R^2}{k^2}} \\le \\mu_s Mg \\cos\\theta$$
   Dividing both sides by $Mg \\cos\\theta$:
   $$\\mu_s \\ge \\frac{\\tan\\theta}{1 + \\frac{R^2}{k^2}}$$

**Part 2: Why Static Friction Does Not Dissipate Mechanical Energy:**
- In pure rolling motion, the instantaneous point of contact between the wheel/sphere and the inclined surface is momentarily stationary relative to the surface ($v_{contact} = 0$).
- Work done by a force is defined by the line integral $W = \\int \\vec{f}_s \\cdot d\\vec{s}$.
- Because the instantaneous displacement of the point of application during contact is identically zero ($d\\vec{s} = 0$), the instantaneous work done by static friction is zero:
  $$dW = f_s \\cdot (0) = 0$$
- Static friction merely acts as a kinematic constraint that converts translational kinetic energy into rotational kinetic energy without converting mechanical energy into heat or sound.`,
    keyPointsNeededForFullMarks: [
      'Equations of motion for translation and rotation set up correctly (1 mark)',
      'Accurate expression for frictional force f_s = (Mg sin θ)/(1 + R²/k²) (1 mark)',
      'Application of f_s ≤ μ_s N yielding μ_s ≥ tan θ / (1 + R²/k²) (1 mark)',
      'Clear physical rationale that contact point has zero instantaneous velocity, so work done is zero (1 mark)'
    ],
    sourceReferences: [
      {
        name: 'NEB Board Physics Question Bank 2079',
        url: 'https://neb.gov.np/',
        retrievedAt: '2026-10-23',
        license: 'public_curriculum'
      }
    ],
    status: 'verified'
  },
  {
    id: 'iq-g12-phy-04',
    subjectId: 'g12-sci-physics',
    chapterId: 'g12-phy-c01',
    grade: '12',
    stream: 'science',
    category: 'exam_style',
    frequencyLabel: 'High-yield regular derivation in NEB Physics Section B',
    importanceRating: 4,
    defensibleBasis: 'Theorem of Parallel Axes and Theorem of Perpendicular Axes are core syllabus items in CDC Unit 1. Frequently asked to determine moment of inertia for standard symmetric shapes.',
    questionText: 'State the Theorem of Perpendicular Axes and the Theorem of Parallel Axes. Using the theorem of parallel axes, derive the moment of inertia of a uniform circular disc of mass $M$ and radius $R$ about a tangent lying in its plane, given that its moment of inertia about a diameter is $\\frac{1}{4} M R^2$.',
    marks: 4,
    solutionSummary: 'State both theorems precisely. Apply I_tangent = I_d + M d² with d = R and I_d = (1/4) M R² to obtain I_tangent = (5/4) M R².',
    fullVerifiedAnswer: `**Part 1: Statement of Theorems:**
1. **Theorem of Perpendicular Axes:**
   For any flat planar lamina lying in the $xy$-plane, the moment of inertia about an axis perpendicular to the plane (the $z$-axis) is equal to the sum of its moments of inertia about any two mutually perpendicular axes lying in its plane and intersecting at the point where the perpendicular axis passes through:
   $$I_z = I_x + I_y$$
   *(Note: This theorem applies strictly to two-dimensional planar bodies of negligible thickness).*

2. **Theorem of Parallel Axes:**
   The moment of inertia of any rigid body about any arbitrary axis ($I$) is equal to its moment of inertia about a parallel axis passing through its center of mass ($I_{cm}$) plus the product of the total mass of the body ($M$) and the square of the perpendicular distance ($d$) between the two parallel axes:
   $$I = I_{cm} + M d^2$$
   *(Note: This theorem applies universally to bodies of any shape or dimension).*

**Part 2: Moment of Inertia of a Disc about a Coplanar Tangent:**
1. Consider a uniform circular disc of mass $M$ and radius $R$.
2. The axis about a diameter lies in the plane of the disc and passes through its center of mass ($CM$).
   Given:
   $$I_{cm} = I_{diameter} = \\frac{1}{4} M R^2$$
3. A tangent lying in the plane of the disc is parallel to the diameter and is at a perpendicular distance equal to the radius of the disc:
   $$d = R$$
4. Applying the **Theorem of Parallel Axes**:
   $$I_{tangent} = I_{cm} + M d^2$$
5. Substituting $I_{cm} = \\frac{1}{4} M R^2$ and $d = R$:
   $$I_{tangent} = \\frac{1}{4} M R^2 + M R^2 = \\left(\\frac{1}{4} + 1\\right) M R^2 = \\frac{5}{4} M R^2$$
6. **Conclusion:** The moment of inertia of a circular disc about a tangent in its plane is $\\frac{5}{4} M R^2$.`,
    keyPointsNeededForFullMarks: [
      'Accurate statement of Theorem of Perpendicular Axes with 2D lamina condition (1 mark)',
      'Accurate statement and formula of Theorem of Parallel Axes I = I_cm + Md² (1 mark)',
      'Identification of distance d = R between diameter and parallel tangent (0.5 marks)',
      'Step-by-step substitution and final simplified result (5/4) M R² (1.5 marks)'
    ],
    sourceReferences: [
      {
        name: 'CDC Physics Grade 12 Textbook Chapter 1',
        url: 'https://moecdc.gov.np/',
        retrievedAt: '2026-10-23',
        license: 'public_curriculum'
      }
    ],
    status: 'verified'
  },
  {
    id: 'iq-g12-acc-01',
    subjectId: 'g12-mgmt-acc',
    chapterId: 'g12-acc-c01',
    grade: '12',
    stream: 'management',
    category: 'past_paper_trend',
    frequencyLabel: 'Recurring every year in NEB Accountancy Board Exam',
    importanceRating: 5,
    defensibleBasis: 'Accounting for Share Capital is assigned 10 marks in the NEB Class 12 specification grid, invariably featuring Pro-rata Allotment or Forfeiture/Re-issue.',
    questionText: 'Explain the legal provisions regarding the re-issue of forfeited shares under Nepal Company Act 2063. What is the maximum discount that can be allowed upon re-issue?',
    marks: 4,
    solutionSummary: 'The Board of Directors has the discretion to re-issue forfeited shares. Maximum allowable discount cannot exceed the amount originally forfeited on those specific shares.',
    fullVerifiedAnswer: `**Legal Provisions & Accounting Rules for Re-issue:**
1. **Discretion of the Board:** Under the Nepal Company Act 2063, once shares are legally forfeited, the company becomes the rightful owner of those shares. The Board of Directors may either cancel them or re-issue them to any eligible new investor at par, premium, or discount.
2. **Maximum Allowable Discount:** The discount allowed on the re-issue of forfeited shares cannot exceed the amount that was already paid by the defaulting original shareholder and credited to the **Share Forfeiture Account** on those specific shares.
3. **Prevention of Capital Reduction:** If a discount exceeding the forfeited amount were permitted, the company's paid-up capital would effectively be reduced below its nominal face value, which is strictly prohibited without High Court sanction.
4. **Accounting Disposition of Surplus:** Any positive difference between the forfeited amount available on re-issued shares and the actual discount allowed represents a pure capital gain and must be transferred immediately to the **Capital Reserve Account**.`,
    keyPointsNeededForFullMarks: [
      'Legal ownership authority of the Board to re-issue (1 mark)',
      'Specific maximum discount ceiling rule tied to Share Forfeiture balance (1.5 marks)',
      'Reasoning against unauthorized capital reduction (0.5 marks)',
      'Transfer of net balance to Capital Reserve (1 mark)'
    ],
    sourceReferences: [
      {
        name: 'Nepal Company Act 2063 & NEB Accountancy Syllabus',
        url: 'https://moecdc.gov.np/',
        retrievedAt: '2026-10-23',
        license: 'public_curriculum'
      }
    ],
    status: 'verified'
  },
  {
    id: 'iq-g12-acc-02',
    subjectId: 'g12-mgmt-acc',
    chapterId: 'g12-acc-c01',
    grade: '12',
    stream: 'management',
    category: 'exam_style',
    frequencyLabel: 'Standard NEB Board 8-Mark Compulsory Question pattern (Acc.104)',
    importanceRating: 5,
    defensibleBasis: 'In the NEB Class 12 Principles of Accounting examination, a comprehensive 8-mark numerical involving 3:2 Pro-rata allotment, forfeiture of shares before first call, and partial re-issue is the benchmark examination question.',
    questionText: 'Gorkha Agro-Industrial Ltd. invited applications for 30,000 equity shares of NPR 100 each payable: NPR 30 on Application, NPR 40 on Allotment, and NPR 30 on First & Final Call. Total applications were received for 45,000 shares. Directors allotted 30,000 shares on a pro-rata basis to applicants of 45,000 shares (ratio 3:2). Excess application money was adjusted toward allotment. Mr. Pradeep, who was allotted 300 shares, failed to pay the allotment money and his shares were immediately forfeited after allotment. Subsequently, the first and final call of NPR 30 per share was made on the remaining shares and was duly received. Later, 200 of Pradeep\'s forfeited shares were re-issued to Ms. Manisha as fully paid-up for NPR 80 per share. Pass necessary journal entries in the books of the company and calculate the amount transferred to Capital Reserve.',
    marks: 8,
    solutionSummary: 'Calculate excess application money (NPR 450,000) and Pradeep\'s net arrears on allotment (NPR 7,500). Debit Share Capital with NPR 70 (called-up amount before first call). Call made on remaining 29,700 shares. Re-issue 200 shares @ NPR 80; transfer NPR 5,000 to Capital Reserve.',
    fullVerifiedAnswer: `**Working Notes:**
1. **Application & Pro-rata Summary:**
   - Shares offered & allotted = 30,000 shares.
   - Applications received = 45,000 shares.
   - Pro-rata allotment ratio = 45,000 applied : 30,000 allotted = **3:2**.
   - Total application money received = $45,000 \\times \\text{NPR } 30 = \\text{NPR } 1,350,000$.
   - Application money transferred to Share Capital = $30,000 \\times \\text{NPR } 30 = \\text{NPR } 900,000$.
   - Excess application money to adjust towards Allotment = $\\text{NPR } 1,350,000 - \\text{NPR } 900,000 = \\mathbf{NPR\\ 450,000}$.

2. **Calculation of Pradeep\'s Net Arrears on Allotment:**
   - Shares allotted to Pradeep = 300 shares.
   - Shares applied by Pradeep = $300 \\times \\frac{45,000}{30,000} = 450 \\text{ shares}$.
   - Application money paid by Pradeep = $450 \\times \\text{NPR } 30 = \\text{NPR } 13,500$.
   - Application money required on 300 allotted shares = $300 \\times \\text{NPR } 30 = \\text{NPR } 9,000$.
   - Excess application money of Pradeep adjusted to allotment = $\\text{NPR } 13,500 - \\text{NPR } 9,000 = \\text{NPR } 4,500$.
   - Total allotment money due on 300 shares = $300 \\times \\text{NPR } 40 = \\text{NPR } 12,000$.
   - **Net Unpaid Allotment (Arrears of Pradeep)** = $\\text{NPR } 12,000 - \\text{NPR } 4,500 = \\mathbf{NPR\\ 7,500}$.
   - Net cash received on allotment from other shareholders = $(30,000 \\times 40) - \\text{NPR } 450,000 - \\text{NPR } 7,500 = \\mathbf{NPR\\ 742,500}$.

---

**Journal Entries in the Books of Gorkha Agro-Industrial Ltd.:**

1. **On Application Receipt:**
> **Bank A/C** (45,000 * NPR 30) ................. Dr. NPR 1,350,000  
> &nbsp;&nbsp;&nbsp;&nbsp;**To Share Application A/C**                          NPR 1,350,000  
*(Being application money received on 45,000 shares @ NPR 30)*

2. **On Application Transfer:**
> **Share Application A/C** .................... Dr. NPR 1,350,000  
> &nbsp;&nbsp;&nbsp;&nbsp;**To Share Capital A/C** (30,000 * NPR 30)          NPR   900,000  
> &nbsp;&nbsp;&nbsp;&nbsp;**To Share Allotment A/C** (Excess adjusted)        NPR   450,000  
*(Being application money transferred to share capital and excess adjusted to allotment)*

3. **On Allotment Due:**
> **Share Allotment A/C** (30,000 * NPR 40) ..... Dr. NPR 1,200,000  
> &nbsp;&nbsp;&nbsp;&nbsp;**To Share Capital A/C**                             NPR 1,200,000  
*(Being allotment money due on 30,000 shares @ NPR 40)*

4. **On Allotment Receipt:**
> **Bank A/C** ................................. Dr. NPR   742,500  
> **Calls-in-Arrears A/C** (Pradeep) ........... Dr. NPR     7,500  
> &nbsp;&nbsp;&nbsp;&nbsp;**To Share Allotment A/C** (1,200,000 - 450,000)     NPR   750,000  
*(Being allotment money received less advance and arrears)*

5. **On Forfeiture of Pradeep\'s 300 Shares (Called-up: 30 + 40 = NPR 70):**
> **Share Capital A/C** (300 * NPR 70) ......... Dr. NPR    21,000  
> &nbsp;&nbsp;&nbsp;&nbsp;**To Share Forfeiture A/C** (Total paid: 450 * 30)   NPR    13,500  
> &nbsp;&nbsp;&nbsp;&nbsp;**To Calls-in-Arrears A/C** (Unpaid allotment)       NPR     7,500  
*(Being 300 shares forfeited for non-payment of allotment, called-up value NPR 70)*

6. **On First & Final Call Due (on remaining 29,700 shares @ NPR 30):**
> **Share First & Final Call A/C** (29,700 * 30)  Dr. NPR   891,000  
> &nbsp;&nbsp;&nbsp;&nbsp;**To Share Capital A/C**                             NPR   891,000  
*(Being first and final call due on 29,700 remaining shares @ NPR 30)*

7. **On First & Final Call Receipt:**
> **Bank A/C** ................................. Dr. NPR   891,000  
> &nbsp;&nbsp;&nbsp;&nbsp;**To Share First & Final Call A/C**                 NPR   891,000  
*(Being first and final call money received in full)*

8. **On Re-issue of 200 Forfeited Shares @ NPR 80 as Fully Paid:**
> **Bank A/C** (200 * NPR 80) .................. Dr. NPR    16,000  
> **Share Forfeiture A/C** (200 * NPR 20) ....... Dr. NPR     4,000  
> &nbsp;&nbsp;&nbsp;&nbsp;**To Share Capital A/C** (200 * NPR 100)            NPR    20,000  
*(Being 200 forfeited shares re-issued @ NPR 80 as fully paid)*

9. **On Transfer to Capital Reserve:**
- Forfeiture money on 200 re-issued shares = $\\frac{\\text{NPR } 13,500}{300} \\times 200 = \\text{NPR } 9,000$.
- Less discount allowed on re-issue = NPR 4,000.
- Net gain = $\\text{NPR } 9,000 - \\text{NPR } 4,000 = \\mathbf{NPR\\ 5,000}$.
> **Share Forfeiture A/C** ..................... Dr. NPR     5,000  
> &nbsp;&nbsp;&nbsp;&nbsp;**To Capital Reserve A/C**                          NPR     5,000  
*(Being net gain on re-issue of 200 shares transferred to capital reserve)*`,
    keyPointsNeededForFullMarks: [
      'Accurate working note showing Pradeep\'s net arrears as NPR 7,500 (2 marks)',
      'Application & Allotment journal entries with correct netting (2 marks)',
      'Forfeiture entry with Share Capital debited by called-up NPR 70 (not NPR 100) (1.5 marks)',
      'First & Final call made strictly on remaining 29,700 shares (1 mark)',
      'Re-issue entry and Capital Reserve transfer of NPR 5,000 (1.5 marks)'
    ],
    sourceReferences: [
      {
        name: 'NEB Model Question 2080 Principles of Accounting',
        url: 'https://neb.gov.np/',
        retrievedAt: '2026-10-23',
        license: 'public_curriculum'
      }
    ],
    status: 'verified'
  },
  {
    id: 'iq-g12-acc-03',
    subjectId: 'g12-mgmt-acc',
    chapterId: 'g12-acc-c01',
    grade: '12',
    stream: 'management',
    category: 'past_paper_trend',
    frequencyLabel: 'Tested in NEB 2078, 2079, 2080 Board Exams',
    importanceRating: 5,
    defensibleBasis: 'Examines the crucial distinction between forfeiture when securities premium is received vs when it remains unpaid, together with complete presentation on the Statement of Financial Position.',
    questionText: 'Kailash Infrastructure Ltd. issued 20,000 equity shares of NPR 100 each at a premium of NPR 20 per share, payable: NPR 30 on Application, NPR 50 on Allotment (including NPR 20 premium), and NPR 40 on First & Final Call. All shares were subscribed and allotted. Two shareholders defaulted: (a) Mr. A, holding 200 shares, failed to pay the allotment money and his shares were forfeited immediately after allotment; (b) Mr. B, holding 300 shares, paid application and allotment money but failed to pay the first & final call money; his shares were forfeited after the call. Subsequently, all 200 shares of Mr. A and 100 shares of Mr. B were re-issued to Mr. C as fully paid-up for NPR 85 per share. Pass journal entries for Forfeiture, Re-issue, and Transfer to Capital Reserve, and present the Share Capital extract in the Balance Sheet.',
    marks: 8,
    solutionSummary: 'Debited Securities Premium on Mr. A\'s forfeiture because premium was unpaid; do not touch Securities Premium on Mr. B\'s forfeiture because premium was already collected. Transfer NPR 7,500 to Capital Reserve. Balance Sheet reflects 19,800 fully paid shares plus NPR 12,000 forfeiture balance for Mr. B\'s 200 unreissued shares.',
    fullVerifiedAnswer: `**Key Accounting Principles Applied:**
1. **Mr. A Defaulted on Allotment:** Since Mr. A defaulted on allotment, he did NOT pay the premium of NPR 20. Therefore, the credit booked in Securities Premium Account when allotment was due must be cancelled by debiting **Securities Premium A/C**. The called-up face value is NPR 60 (Application NPR 30 + Allotment capital NPR 30).
2. **Mr. B Defaulted on Call:** Mr. B paid application and allotment, which means he already paid the securities premium. Under corporate law, once premium is received, it cannot be reversed. Therefore, **Securities Premium A/C is NOT debited** in Mr. B\'s forfeiture. Called-up face value is the full nominal value of NPR 100.

---

**Journal Entries in the Books of Kailash Infrastructure Ltd.:**

1. **Forfeiture of Mr. A\'s 200 Shares (Called-up: NPR 60, Unpaid Premium: NPR 20):**
> **Share Capital A/C** (200 * NPR 60) ......... Dr. NPR    12,000  
> **Securities Premium A/C** (200 * NPR 20) .... Dr. NPR     4,000  
> &nbsp;&nbsp;&nbsp;&nbsp;**To Share Forfeiture A/C** (200 * NPR 30)          NPR     6,000  
> &nbsp;&nbsp;&nbsp;&nbsp;**To Calls-in-Arrears A/C** (200 * NPR 50)          NPR    10,000  
*(Being 200 shares forfeited for non-payment of allotment, unpaid premium cancelled)*

2. **Forfeiture of Mr. B\'s 300 Shares (Called-up: NPR 100, Premium already collected):**
> **Share Capital A/C** (300 * NPR 100) ........ Dr. NPR    30,000  
> &nbsp;&nbsp;&nbsp;&nbsp;**To Share Forfeiture A/C** (300 * NPR 60 face val) NPR    18,000  
> &nbsp;&nbsp;&nbsp;&nbsp;**To Calls-in-Arrears A/C** (300 * NPR 40 call)     NPR    12,000  
*(Being 300 shares forfeited for non-payment of final call, premium untouched)*

3. **Re-issue of 300 Shares (200 of A + 100 of B) @ NPR 85 as Fully Paid:**
- Cash received = $300 \\times \\text{NPR } 85 = \\text{NPR } 25,500$.
- Re-issue discount = $300 \\times (100 - 85) = 300 \\times \\text{NPR } 15 = \\text{NPR } 4,500$.
- Share Capital credited = $300 \\times \\text{NPR } 100 = \\text{NPR } 30,000$.
> **Bank A/C** (300 * NPR 85) .................. Dr. NPR    25,500  
> **Share Forfeiture A/C** (300 * NPR 15) ....... Dr. NPR     4,500  
> &nbsp;&nbsp;&nbsp;&nbsp;**To Share Capital A/C** (300 * NPR 100)            NPR    30,000  
*(Being 300 forfeited shares re-issued @ NPR 85 as fully paid)*

4. **Transfer to Capital Reserve:**
- *Gain on Mr. A\'s 200 shares:*
  Forfeited amount = NPR 6,000. Less discount ($200 \\times 15 = \\text{NPR } 3,000$) = **NPR 3,000**.
- *Gain on Mr. B\'s 100 shares:*
  Forfeited amount on 100 shares = $\\frac{\\text{NPR } 18,000}{300} \\times 100 = \\text{NPR } 6,000$. Less discount ($100 \\times 15 = \\text{NPR } 1,500$) = **NPR 4,500**.
- *Total Capital Reserve* = $\\text{NPR } 3,000 + \\text{NPR } 4,500 = \\mathbf{NPR\\ 7,500}$.
> **Share Forfeiture A/C** ..................... Dr. NPR     7,500  
> &nbsp;&nbsp;&nbsp;&nbsp;**To Capital Reserve A/C**                          NPR     7,500  
*(Being net gain on re-issued shares transferred to capital reserve)*

---

**Balance Sheet Extract (Statement of Financial Position):**

> **KAILASH INFRASTRUCTURE LTD.**  
> **Extract of Statement of Financial Position**  
> 
> **EQUITY AND LIABILITIES:**  
> **1. Shareholders\' Equity:**  
> &nbsp;&nbsp;&nbsp;&nbsp;**(a) Share Capital:**  
> &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Issued Capital: 20,000 Equity Shares of NPR 100 each: **NPR 2,000,000**  
> &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Subscribed & Fully Paid Capital:  
> &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;19,800 Equity Shares of NPR 100 each fully paid: NPR 1,980,000  
> &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;*Add:* Share Forfeiture A/C (Balance on 200 unreissued shares of B: 200 * 60): NPR 12,000  
> &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;**Total Paid-up Share Capital: NPR 1,992,000**  
> 
> &nbsp;&nbsp;&nbsp;&nbsp;**(b) Reserves and Surplus:**  
> &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Securities Premium Account (19,800 shares * NPR 20): NPR 396,000  
> &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Capital Reserve Account: NPR 7,500  
> &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;**Total Reserves & Surplus: NPR 403,500**`,
    keyPointsNeededForFullMarks: [
      'Correct treatment of unpaid premium for Mr. A (debit Securities Premium A/C NPR 4,000) (2 marks)',
      'Correct treatment of paid premium for Mr. B (do NOT debit Securities Premium A/C) (2 marks)',
      'Re-issue entry with accurate discount calculation NPR 4,500 (1 mark)',
      'Combined Capital Reserve computation of NPR 7,500 (1.5 marks)',
      'Accurate Balance Sheet presentation showing Share Capital and Reserves & Surplus (1.5 marks)'
    ],
    sourceReferences: [
      {
        name: 'NEB Board Examination 2080 Principles of Accounting',
        url: 'https://neb.gov.np/',
        retrievedAt: '2026-10-23',
        license: 'public_curriculum'
      }
    ],
    status: 'verified'
  },
  {
    id: 'iq-g10-sci-01',
    subjectId: 'g10-sci',
    chapterId: 'g10-sci-c01',
    grade: '10',
    stream: 'general',
    category: 'conceptual',
    frequencyLabel: 'SEE 2076, 2078, 2079, 2080',
    importanceRating: 5,
    defensibleBasis: 'Core learning competency on Earth gravitation: explains why the acceleration due to gravity differs between poles and equator, and during spaceflight.',
    questionText: 'Why is the acceleration due to gravity ($g$) greater at the poles than at the equator of the Earth? If the Earth were suddenly compressed to half its radius without any loss of mass, how would the weight of an object on its surface change?',
    marks: 4,
    solutionSummary: 'Earth is an oblate spheroid; polar radius Rp < equator radius Re. Since g = GM/R², g at poles is larger. Halving radius quadruples surface g, making weight 4 times heavier.',
    fullVerifiedAnswer: `**Part 1: Why $g$ is greater at the poles than equator:**
1. The acceleration due to gravity on the Earth’s surface is given by the relation:
   $$g = \\frac{GM}{R^2}$$
   where $G$ is universal constant, $M$ is mass of Earth, and $R$ is the Earth\'s radius.
2. The Earth is not a perfect sphere; it is an oblate spheroid flattened at the poles and bulging at the equator.
3. Consequently, the polar radius ($R_p \\approx 6,357\\text{ km}$) is shorter than the equatorial radius ($R_e \\approx 6,378\\text{ km}$) by approximately $21\\text{ km}$.
4. Since $g \\propto \\frac{1}{R^2}$, the smaller the radius, the greater the value of $g$. Thus:
   $$g_{\\text{pole}} (9.83\\text{ m/s}^2) > g_{\\text{equator}} (9.78\\text{ m/s}^2)$$

**Part 2: Earth compressed to half its radius:**
1. Initial surface gravity: $g_1 = \\frac{GM}{R^2}$.
2. New radius: $R' = \\frac{R}{2}$, with mass $M$ unchanged.
3. New surface gravity:
   $$g_2 = \\frac{GM}{(R/2)^2} = \\frac{GM}{R^2 / 4} = 4 \\left(\\frac{GM}{R^2}\\right) = 4 g_1$$
4. Weight is given by $W = mg$. Therefore:
   $$W_2 = m g_2 = m (4 g_1) = 4 W_1$$
Hence, the weight of the object would increase to **4 times** its initial weight.`,
    keyPointsNeededForFullMarks: [
      'Mention oblate spheroid shape with Rp < Re (1 mark)',
      'Inverse-square dependence g ∝ 1/R² (1 mark)',
      'Mathematical steps showing g_2 = 4 g_1 (1.5 marks)',
      'Conclusion that weight becomes 4 times greater (0.5 marks)'
    ],
    sourceReferences: [
      {
        name: 'SEE Compulsory Science Curriculum Guidelines',
        url: 'https://moecdc.gov.np/',
        retrievedAt: '2026-10-23',
        license: 'public_curriculum'
      }
    ],
    status: 'verified'
  },
  {
    id: 'iq-g11-phy-01',
    subjectId: 'g11-sci-physics',
    chapterId: 'g11-phy-c01',
    grade: '11',
    stream: 'science',
    category: 'high_priority',
    frequencyLabel: 'Repeated in NEB 2075, 2077, 2079, 2080',
    importanceRating: 5,
    defensibleBasis: 'Directly addresses CDC Specification Grid LO 1.1: Vector addition laws and conditions for maximum, minimum, and orthogonal resultants.',
    questionText: 'State the triangle law and parallelogram law of vector addition. Under what conditions is the magnitude of the resultant of two equal vectors of magnitude $F$ equal to: (a) $2F$, (b) zero, and (c) $F$?',
    marks: 4,
    solutionSummary: 'State both laws. Use R = √(P² + Q² + 2PQ cos θ) with P = Q = F. (a) θ = 0° (parallel, R = 2F), (b) θ = 180° (antiparallel, R = 0), and (c) θ = 120° (R = F).',
    fullVerifiedAnswer: `**Part 1: Statements of Vector Addition Laws:**
1. **Triangle Law of Vector Addition:**
   If two vectors are represented both in magnitude and direction by the two sides of a triangle taken in the same order, then their resultant vector is completely represented both in magnitude and direction by the third side of the triangle taken in the opposite order.
2. **Parallelogram Law of Vector Addition:**
   If two vectors acting at a point are represented in magnitude and direction by the adjacent sides of a parallelogram drawn from a common vertex, their resultant is represented by the diagonal passing through that vertex.

**Part 2: Resultant of Two Equal Vectors ($P = Q = F$):**
The magnitude of the resultant is given by:
$$R = \\sqrt{F^2 + F^2 + 2(F)(F)\\cos\\theta} = \\sqrt{2F^2 + 2F^2\\cos\\theta} = \\sqrt{2F^2(1 + \\cos\\theta)}$$
Using $1 + \\cos\\theta = 2\\cos^2(\\theta/2)$:
$$R = \\sqrt{4F^2\\cos^2(\\theta/2)} = 2F \\cos(\\theta/2)$$

1. **Condition for Resultant $R = 2F$:**
   $$2F \\cos(\\theta/2) = 2F \\implies \\cos(\\theta/2) = 1 \\implies \\theta/2 = 0^\\circ \\implies \\theta = 0^\\circ$$
   *Condition:* The two vectors must be **parallel** and act in the same direction.

2. **Condition for Resultant $R = 0$:**
   $$2F \\cos(\\theta/2) = 0 \\implies \\cos(\\theta/2) = 0 \\implies \\theta/2 = 90^\\circ \\implies \\theta = 180^\\circ$$
   *Condition:* The two vectors must be **antiparallel** and act in diametrically opposite directions.

3. **Condition for Resultant $R = F$:**
   $$2F \\cos(\\theta/2) = F \\implies \\cos(\\theta/2) = \\frac{1}{2} \\implies \\theta/2 = 60^\\circ \\implies \\theta = 120^\\circ$$
   *Condition:* The two equal vectors must act at an angle of **$120^\\circ$** to each other.`,
    keyPointsNeededForFullMarks: [
      'Accurate statements of Triangle and Parallelogram laws (1.5 marks)',
      'Mathematical setup R = 2F cos(θ/2) or formula substitution (1 mark)',
      'Proof for θ = 0° (0.5 marks)',
      'Proof for θ = 180° (0.5 marks)',
      'Proof for θ = 120° (0.5 marks)'
    ],
    sourceReferences: [
      {
        name: 'CDC Physics Grade 11 Curriculum Grid',
        url: 'https://moecdc.gov.np/',
        retrievedAt: '2026-10-23',
        license: 'public_curriculum'
      }
    ],
    status: 'verified'
  },
  {
    id: 'iq-g11-acc-01',
    subjectId: 'g11-mgmt-acc',
    chapterId: 'g11-acc-c01',
    grade: '11',
    stream: 'management',
    category: 'exam_style',
    frequencyLabel: 'Mandatory 5-Mark Question in NEB Class 11 Board Exams',
    importanceRating: 5,
    defensibleBasis: 'Assesses foundational competency in double-entry bookkeeping, GAAP dual aspect concept, and transaction impact on Assets = Liabilities + Capital.',
    questionText: 'Explain the Dual Aspect Concept in accounting. Illustrate how every business transaction impacts the fundamental Accounting Equation (Assets = Liabilities + Capital) with four distinct practical examples.',
    marks: 5,
    solutionSummary: 'Define Dual Aspect Concept (every debit has an equal credit). Show that Assets = Liabilities + Capital remains perpetually in equilibrium across asset-asset, asset-liability, asset-capital, and expense/revenue transactions.',
    fullVerifiedAnswer: `**1. The Dual Aspect Concept:**
- The dual aspect concept is the fundamental core of double-entry bookkeeping.
- It states that every business transaction has a two-fold aspect impacting at least two accounts in equal and opposite directions.
- For every debit, there is an equal and corresponding credit:
  $$\\text{Total Debits} = \\text{Total Credits}$$
- Consequently, the total resources of the firm (Assets) always equal the total claims of owners and outside creditors (Equity + Liabilities):
  $$\\text{Assets} = \\text{Liabilities} + \\text{Capital}$$

**2. Four Practical Demonstrations:**
1. **Transaction affecting both Assets and Capital (Capital Introduction):**
   - *Event:* Owner introduces NPR 100,000 cash into the business.
   - *Impact:* Cash (Asset) increases by NPR 100,000; Capital (Equity) increases by NPR 100,000.
   - *Equation Status:* Both sides increase by NPR 100,000. Equation balances.
2. **Transaction affecting one Asset and another Asset (Asset Conversion):**
   - *Event:* Purchased office machinery for NPR 40,000 in cash.
   - *Impact:* Machinery (Asset) increases by NPR 40,000; Cash (Asset) decreases by NPR 40,000.
   - *Equation Status:* Net change in Assets is zero. Liabilities and Capital remain unchanged. Equation balances.
3. **Transaction affecting Assets and Liabilities (Credit Purchase):**
   - *Event:* Purchased goods on credit from ABC Suppliers for NPR 25,000.
   - *Impact:* Inventory/Goods (Asset) increases by NPR 25,000; Creditors (Liability) increases by NPR 25,000.
   - *Equation Status:* Both Assets and Liabilities increase by NPR 25,000. Equation balances.
4. **Transaction affecting Assets and Capital via Expense:**
   - *Event:* Paid monthly office electricity bill NPR 5,000 in cash.
   - *Impact:* Cash (Asset) decreases by NPR 5,000; Capital decreases by NPR 5,000 (because expenses reduce owner equity).
   - *Equation Status:* Both sides decrease by NPR 5,000. Equation balances.`,
    keyPointsNeededForFullMarks: [
      'Formal definition of Dual Aspect Concept with Debit = Credit (1.5 marks)',
      'Statement of fundamental equation Assets = Liabilities + Capital (0.5 marks)',
      'Four diverse examples demonstrating balanced equilibrium across assets, liabilities, and capital (3 marks)'
    ],
    sourceReferences: [
      {
        name: 'NEB Grade 11 Principles of Accounting Curriculum (Acc.103)',
        url: 'https://moecdc.gov.np/',
        retrievedAt: '2026-10-23',
        license: 'public_curriculum'
      }
    ],
    status: 'verified'
  },
  {
    id: 'iq-g10-cmath-01',
    subjectId: 'g10-cmath',
    chapterId: 'g10-cmath-c01',
    grade: '10',
    stream: 'general',
    category: 'high_priority',
    frequencyLabel: 'Tested in SEE 2076, 2078, 2079, 2080',
    importanceRating: 5,
    defensibleBasis: 'Directly maps to CDC SEE Specification Grid: 4-mark compulsory question on comparing annual vs semi-annual compounding options.',
    questionText: 'A commercial bank offers two schemes for depositing NPR 100,000 for 2 years at an annual interest rate of 10%: Scheme A compounds interest annually, while Scheme B compounds interest semi-annually. By calculating compound interest under both schemes, find which scheme is more profitable for a depositor and by how much.',
    marks: 4,
    solutionSummary: 'Calculate CI_A = NPR 21,000 and CI_B = NPR 21,550.63. Scheme B is more profitable by NPR 550.63 due to higher compounding frequency.',
    fullVerifiedAnswer: `**Scheme A: Compounded Annually**
- Principal $P = \\text{NPR } 100,000$, Rate $R = 10\\%$, Time $T = 2\\text{ years}$.
- Formula:
  $$CA_A = P \\left(1 + \\frac{R}{100}\\right)^T = 100,000 \\left(1 + \\frac{10}{100}\\right)^2 = 100,000 \\times (1.1)^2 = 100,000 \\times 1.21 = \\text{NPR } 121,000$$
- Compound Interest:
  $$CI_A = CA_A - P = 121,000 - 100,000 = \\mathbf{NPR\\ 21,000}$$

**Scheme B: Compounded Semi-Annually**
- Principal $P = \\text{NPR } 100,000$, Rate $R = 10\\%$, Time $T = 2\\text{ years}$.
- Formula:
  $$CA_B = P \\left(1 + \\frac{R}{200}\\right)^{2T} = 100,000 \\left(1 + \\frac{10}{200}\\right)^4 = 100,000 \\times (1.05)^4$$
  $$(1.05)^2 = 1.1025 \\implies (1.05)^4 = 1.21550625$$
  $$CA_B = 100,000 \\times 1.21550625 = \\text{NPR } 121,550.63$$
- Compound Interest:
  $$CI_B = CA_B - P = 121,550.63 - 100,000 = \\mathbf{NPR\\ 21,550.63}$$

**Comparison:**
- Difference in Interest = $CI_B - CI_A = \\text{NPR } 21,550.63 - \\text{NPR } 21,000 = \\mathbf{NPR\\ 550.63}$.
- **Conclusion:** Scheme B (semi-annual compounding) is more profitable for the depositor by **NPR 550.63** because the accrued interest is reinvested every 6 months to earn additional interest.`,
    keyPointsNeededForFullMarks: [
      'Correct annual compounding steps and CI_A = NPR 21,000 (1.5 marks)',
      'Correct semi-annual compounding steps and CI_B = NPR 21,550.63 (1.5 marks)',
      'Accurate difference of NPR 550.63 and clear recommendation of Scheme B (1 mark)'
    ],
    sourceReferences: [
      {
        name: 'CDC Class 10 Compulsory Mathematics Specification Grid',
        url: 'https://moecdc.gov.np/',
        retrievedAt: '2026-10-23',
        license: 'public_curriculum'
      }
    ],
    status: 'verified'
  },
  {
    id: 'iq-g8-sci-01',
    subjectId: 'g8-sci',
    chapterId: 'g8-sci-c02',
    grade: '8',
    stream: 'general',
    category: 'high_priority',
    frequencyLabel: 'Mandatory in BLE Municipality Board Exams 2078, 2079, 2080',
    importanceRating: 5,
    defensibleBasis: 'BLE core competency on mechanics: Definitions, proof of efficiency formula, and real-world application of simple machines.',
    questionText: 'Define Mechanical Advantage (MA), Velocity Ratio (VR), and Efficiency ($\\eta$) of a simple machine. Prove that Efficiency $\\eta = \\frac{\\text{MA}}{\\text{VR}} \\times 100\\%$. Explain why the efficiency of any practical machine is always strictly less than $100\\%$.',
    marks: 4,
    solutionSummary: 'Define MA = Load/Effort, VR = Effort dist/Load dist, Efficiency = Output Work/Input Work * 100%. Substitute definitions to prove η = (MA/VR) * 100%. Friction and machine self-weight ensure Output Work < Input Work.',
    fullVerifiedAnswer: `**1. Definitions:**
- **Mechanical Advantage (MA):** The ratio of the load lifted by a machine to the effort applied to it:
  $$\\text{MA} = \\frac{\\text{Load (L)}}{\\text{Effort (E)}}$$
  *(Since it is a ratio of two forces, it has no unit).*
- **Velocity Ratio (VR):** The ratio of the distance moved by the effort ($d_E$) to the distance moved by the load ($d_L$) in the same time interval:
  $$\\text{VR} = \\frac{d_E}{d_L}$$
  *(Since it is a ratio of two distances, it has no unit).*
- **Efficiency ($\\eta$):** The percentage ratio of useful work done by the machine (Output Work) to the total work done on the machine (Input Work):
  $$\\eta = \\frac{\\text{Output Work}}{\\text{Input Work}} \\times 100\\%$$

**2. Proof of Relation $\\eta = \\frac{\\text{MA}}{\\text{VR}} \\times 100\\%$:**
- Output Work = $\\text{Load (L)} \\times \\text{Distance moved by load (d}_L)$.
- Input Work = $\\text{Effort (E)} \\times \\text{Distance moved by effort (d}_E)$.
- Efficiency:
  $$\\eta = \\frac{L \\times d_L}{E \\times d_E} \\times 100\\% = \\left( \\frac{L}{E} \\right) \\times \\left( \\frac{d_L}{d_E} \\right) \\times 100\\%$$
- Since $\\frac{L}{E} = \\text{MA}$ and $\\frac{d_L}{d_E} = \\frac{1}{\\text{VR}}$:
  $$\\eta = \\text{MA} \\times \\frac{1}{\\text{VR}} \\times 100\\% = \\frac{\\text{MA}}{\\text{VR}} \\times 100\\%$$
  *(Hence proved).*

**3. Why Efficiency is Always Less Than 100%:**
In any practical machine:
1. Some input energy is always wasted in overcoming friction between the moving parts (e.g. bearings, pulleys, fulcrum).
2. Some input energy is consumed in lifting the machine’s own structural parts and ropes.
Consequently, Output Work is always strictly less than Input Work ($\\text{Output Work} < \\text{Input Work}$), so efficiency never reaches $100\\%$.`,
    keyPointsNeededForFullMarks: [
      'Accurate definitions of MA, VR, and Efficiency (1.5 marks)',
      'Step-by-step mathematical proof starting from Output/Input work (1.5 marks)',
      'Two valid physical reasons for efficiency being less than 100% (friction, machine weight) (1 mark)'
    ],
    sourceReferences: [
      {
        name: 'BLE Class 8 Science & Technology Examination Guidelines',
        url: 'https://moecdc.gov.np/',
        retrievedAt: '2026-10-23',
        license: 'public_curriculum'
      }
    ],
    status: 'verified'
  }
];
