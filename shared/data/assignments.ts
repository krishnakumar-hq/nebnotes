import { AssignmentItem } from '../types';

export const ASSIGNMENTS: AssignmentItem[] = [
  {
    id: 'asg-g12-phy-01',
    subjectId: 'g12-sci-physics',
    chapterId: 'g12-phy-c01',
    grade: '12',
    stream: 'science',
    assignmentNumber: 1,
    title: 'Rotational Mechanics Problem Set: Torque, Kinetic Energy & Angular Momentum',
    instructions: 'Answer all parts showing complete algebraic derivations, intermediate mathematical steps, diagrams descriptions, and final numerical values with proper SI units.',
    totalMarks: 20,
    suggestedDurationMinutes: 50,
    subQuestions: [
      {
        number: '1.a',
        marks: 5,
        question: 'Derive an expression for the moment of inertia of a uniform thin rod of mass $M$ and length $L$ about an axis passing through its center and perpendicular to its length. Hence, apply the parallel axes theorem to find its moment of inertia about an axis passing through one of its ends.',
        fullSolution: `**Part 1: About Centroidal Axis ($I_{cm}$):**
Let the rod of mass $M$ and length $L$ lie along the $x$-axis from $x = -L/2$ to $x = +L/2$, with the axis of rotation passing perpendicularly through the origin $O$ ($x=0$).
- Mass per unit length: $\\lambda = \\frac{M}{L}$.
- Consider an infinitesimal element of length $dx$ at distance $x$ from $O$.
- Mass of the element: $dm = \\lambda dx = \\frac{M}{L} dx$.
- Moment of inertia of element: $dI = x^2 dm = x^2 \\left(\\frac{M}{L}\\right) dx$.

Integrating across the entire rod from $-L/2$ to $+L/2$:
$$I_{cm} = \\int_{-L/2}^{+L/2} \\frac{M}{L} x^2 dx = \\frac{M}{L} \\left[ \\frac{x^3}{3} \\right]_{-L/2}^{+L/2} = \\frac{M}{3L} \\left( \\frac{L^3}{8} - \\left(-\\frac{L^3}{8}\\right) \\right) = \\frac{M}{3L} \\left( \\frac{2L^3}{8} \\right) = \\frac{1}{12} M L^2$$

**Part 2: About One End ($I_{end}$) using Parallel Axes Theorem:**
By Theorem of Parallel Axes:
$$I = I_{cm} + M d^2$$
Here, distance from center to end is $d = \\frac{L}{2}$.
$$I_{end} = \\frac{1}{12} M L^2 + M \\left(\\frac{L}{2}\\right)^2 = \\frac{1}{12} M L^2 + \\frac{1}{4} M L^2 = \\frac{1 + 3}{12} M L^2 = \\frac{4}{12} M L^2 = \\frac{1}{3} M L^2$$`,
        workingNotes: ['Linear mass density is uniform: dm = (M/L)dx', 'Limits of integration are symmetric: [-L/2, +L/2]'],
        finalResult: 'I_center = (1/12)ML², I_end = (1/3)ML²'
      },
      {
        number: '1.b',
        marks: 5,
        question: 'A cord is wound around the circumference of a solid disc of mass $2\\text{ kg}$ and radius $20\\text{ cm}$. A steady pull of $25\\text{ N}$ is applied to the cord. If the disc can rotate freely about its central axis: (i) calculate the torque applied, (ii) calculate the angular acceleration produced, and (iii) find the angular velocity of the disc after $4\\text{ seconds}$ from rest.',
        fullSolution: `**Given:**
- Mass of disc $M = 2\\text{ kg}$
- Radius $R = 20\\text{ cm} = 0.20\\text{ m}$
- Applied tangential force $F = 25\\text{ N}$
- Time $t = 4\\text{ s}$, initial angular velocity $\\omega_0 = 0$

**Calculations:**
1. **Torque applied:**
   $$\\tau = F \\times R = 25\\text{ N} \\times 0.20\\text{ m} = 5.0\\text{ N}\\cdot\\text{m}$$
2. **Moment of Inertia of Disc:**
   $$I = \\frac{1}{2} M R^2 = \\frac{1}{2} \\times 2 \\times (0.20)^2 = 0.04\\text{ kg}\\cdot\\text{m}^2$$
3. **Angular Acceleration:**
   $$\\alpha = \\frac{\\tau}{I} = \\frac{5.0}{0.04} = 125\\text{ rad/s}^2$$
4. **Angular Velocity after 4 seconds:**
   $$\\omega = \\omega_0 + \\alpha t = 0 + 125 \\times 4 = 500\\text{ rad/s}$$`,
        finalResult: 'Torque = 5.0 N·m, Angular acceleration = 125 rad/s², Final angular velocity = 500 rad/s'
      },
      {
        number: '1.c',
        marks: 5,
        question: 'State two conditions required for a body to roll down an incline without slipping. Show that for rolling without slipping, static friction does not dissipate mechanical energy into heat.',
        fullSolution: `**Conditions for Pure Rolling without Slipping:**
1. The point of contact of the rolling body with the surface must remain instantaneously at rest ($v_{contact} = v_{cm} - \\omega R = 0 \\implies v_{cm} = \\omega R$).
2. The available coefficient of static friction must be sufficient to supply the required rolling torque: $\\mu_s \\ge \\frac{\\tan\\theta}{1 + R^2/k^2}$.

**Why Static Friction Dissipates Zero Energy:**
- Work done by friction is equal to the integral of frictional force multiplied by the displacement of the point of application: $W_f = \\int \\vec{f}_s \\cdot d\\vec{r}$.
- In pure rolling, the instantaneous velocity of the contact point is zero ($d\\vec{r}/dt = 0$).
- Because the contact point does not slide or scrub along the surface, the instantaneous displacement over which static friction acts is zero.
- Consequently, no mechanical energy is converted into thermal dissipation; total mechanical energy ($K + U$) is preserved.`,
        finalResult: 'Static friction provides necessary torque for pure rolling but performs zero work because the contact point is instantaneously stationary.'
      },
      {
        number: '1.d',
        marks: 5,
        question: 'Explain why helicopters must be equipped with a smaller tail rotor oriented perpendicularly to the main rotor. What catastrophic event occurs if this tail rotor fails in mid-flight?',
        fullSolution: `**Physical Explanation via Newton\'s Third Law / Conservation of Angular Momentum:**
- The engine applies a massive torque to spin the main rotor overhead in one direction (say clockwise).
- By Newton’s Third Law of Rotational Motion, the rotor exerts an equal and opposite reaction torque on the helicopter’s fuselage (counter-clockwise).
- Without any counteracting force, the entire helicopter cabin would violently spin uncontrollably in the reverse direction to conserve angular momentum.
- The tail rotor is positioned horizontally on a long lever arm (the tail boom). It pushes air laterally, generating a sideways thrust that produces a counter-torque exactly balancing the main engine torque.

**Consequences of Tail Rotor Failure:**
If the tail rotor fails, the balancing counter-torque vanishes immediately. The cabin begins spinning rapidly in the direction opposite to the main rotor, rendering flight controls ineffective and resulting in an aerodynamic stall and crash.`,
        finalResult: 'The tail rotor creates a counteracting horizontal thrust to balance the engine torque reaction and prevent the fuselage from spinning uncontrollably.'
      }
    ],
    sourceReferences: [
      {
        name: 'CDC Physics Unit Assessment Guidelines',
        url: 'https://moecdc.gov.np/',
        retrievedAt: '2026-10-23',
        license: 'public_curriculum'
      }
    ],
    status: 'verified',
    createdAt: '2026-10-23'
  },
  {
    id: 'asg-g12-acc-01',
    subjectId: 'g12-mgmt-acc',
    chapterId: 'g12-acc-c01',
    grade: '12',
    stream: 'management',
    assignmentNumber: 1,
    title: 'Comprehensive Corporate Share Capital Practice: Pro-Rata & Forfeiture',
    instructions: 'Prepare complete Journal Entries in the books of the company following Nepal Accounting Standards format with proper narrations and working notes.',
    totalMarks: 20,
    suggestedDurationMinutes: 45,
    subQuestions: [
      {
        number: '1.a',
        marks: 10,
        question: 'Himchuli Cement Limited issued 20,000 equity shares of NPR 100 each at a premium of 10% payable as follows: NPR 25 on Application, NPR 45 on Allotment (including premium NPR 10), and NPR 40 on First and Final Call. Applications were received for 30,000 shares. Directors resolved: (i) To reject applications for 5,000 shares and refund their money, (ii) To allot remaining shares on a pro-rata basis to applicants of 25,000 shares, and (iii) To adjust excess application money toward allotment. All allotment and call dues were duly received except for Mr. Sitaram, who held 400 shares and failed to pay allotment and call money. His shares were forfeited. Pass entries up to forfeiture.',
        fullSolution: `**Working Notes:**
1. **Ratio of Allotment:** Applicants of 25,000 shares receive 20,000 shares (Ratio 5:4).
2. **Excess Application Money:**
   - Applied = 25,000, Allotted = 20,000 $\\implies$ Excess = 5,000 shares.
   - Excess application received = $5,000 \\times \\text{NPR } 25 = \\text{NPR } 125,000$.
   - This NPR 125,000 is credited to Share Allotment A/C.
3. **Refund on Rejected Applications:**
   - $5,000 \\times \\text{NPR } 25 = \\text{NPR } 125,000$ refunded.
4. **Sitaram’s Default Calculation:**
   - Sitaram holds 400 shares allotted to him.
   - Shares applied by him = $400 \\times \\frac{5}{4} = 500$ shares.
   - Application money paid by him = $500 \\times 25 = \\text{NPR } 12,500$.
   - Application money required for 400 shares = $400 \\times 25 = \\text{NPR } 10,000$.
   - Excess advance paid on allotment = $\\text{NPR } 2,500$.
   - Allotment amount due from him = $400 \\times \\text{NPR } 45 = \\text{NPR } 18,000$.
   - Unpaid Allotment Arrears = $\\text{NPR } 18,000 - \\text{NPR } 2,500 = \\text{NPR } 15,500$.
   - Unpaid Call Arrears = $400 \\times \\text{NPR } 40 = \\text{NPR } 16,000$.
   - Total Arrears = $\\text{NPR } 15,500 + 16,000 = \\text{NPR } 31,500$.

**Journal Entries:**
1. **Bank A/C (30,000 * 25) ... Dr. NPR 750,000**
     *To Share Application A/C          NPR 750,000*
2. **Share Application A/C ... Dr. NPR 750,000**
     *To Share Capital A/C (20,000 * 25)   NPR 500,000*
     *To Share Allotment A/C (Excess)      NPR 125,000*
     *To Bank A/C (Refunds)               NPR 125,000*
3. **Share Allotment A/C (20,000 * 45) ... Dr. NPR 900,000**
     *To Share Capital A/C (20,000 * 35)    NPR 700,000*
     *To Securities Premium A/C (20,000*10) NPR 200,000*
4. **Bank A/C ... Dr. NPR 759,500**
   **Calls in Arrears A/C ... Dr. NPR 15,500**
     *To Share Allotment A/C               NPR 775,000*
   *(Total due NPR 900,000 less advance NPR 125,000 = NPR 775,000 due)*
5. **Share First & Final Call A/C (20,000 * 40) ... Dr. NPR 800,000**
     *To Share Capital A/C                NPR 800,000*
6. **Bank A/C (19,600 * 40) ... Dr. NPR 784,000**
   **Calls in Arrears A/C (400 * 40) ... Dr. NPR 16,000**
     *To Share First & Final Call A/C     NPR 800,000*
7. **Share Capital A/C (400 * 100) ... Dr. NPR 40,000**
   **Securities Premium A/C (400 * 10) ... Dr. NPR 4,000**
     *To Share Forfeiture A/C             NPR 12,500*
     *To Calls in Arrears A/C             NPR 31,500*
   *(Being 400 shares forfeited for non-payment of allotment and call)*`,
        workingNotes: ['Securities Premium must be debited on forfeiture because it was never collected from Sitaram.'],
        finalResult: 'Share Forfeiture credited with NPR 12,500; Calls-in-Arrears credited with NPR 31,500.'
      },
      {
        number: '1.b',
        marks: 10,
        question: 'Continuing from part 1.a, the company re-issued 300 of these forfeited shares to Ms. Anupama at NPR 90 per share as fully paid-up. Pass journal entries for the Re-issue and the transfer of profit to Capital Reserve. Clearly show the remaining balance in the Share Forfeiture account on the Balance Sheet.',
        fullSolution: `**Calculations for Re-issue:**
- Number of shares re-issued = 300 shares.
- Re-issue price = NPR 90 (Discount allowed = NPR 100 - 90 = NPR 10 per share).
- Discount utilized = $300 \\times \\text{NPR } 10 = \\text{NPR } 3,000$.

**Capital Reserve Transfer Calculation:**
- Total forfeited money for 400 shares = NPR 12,500.
- Forfeited money attributable to 300 re-issued shares:
  $$\\text{Forfeiture Share} = \\frac{\\text{NPR } 12,500}{400} \\times 300 = \\text{NPR } 9,375$$
- Less discount on re-issue = NPR 3,000.
- Net profit transferred to Capital Reserve = $\\text{NPR } 9,375 - \\text{NPR } 3,000 = \\text{NPR } 6,375$.

**Journal Entries:**
1. **Bank A/C (300 * 90) ............. Dr. NPR 27,000**
   **Share Forfeiture A/C (300 * 10) .. Dr. NPR  3,000**
     *To Share Capital A/C (300 * 100)         NPR 30,000*
   *(Being 300 forfeited shares re-issued @ NPR 90 as fully paid)*

2. **Share Forfeiture A/C ................ Dr. NPR  6,375**
     *To Capital Reserve A/C                      NPR  6,375*
   *(Being net profit on re-issue of 300 shares transferred to Capital Reserve)*

**Balance Sheet Presentation:**
- Remaining un-reissued forfeited shares = $400 - 300 = 100$ shares.
- Balance in Share Forfeiture A/C = $\\frac{\\text{NPR } 12,500}{400} \\times 100 = \\text{NPR } 3,125$.
- This NPR 3,125 will be shown under **Share Capital** added to Paid-up Capital on the liability side of the Balance Sheet until these 100 shares are subsequently re-issued or cancelled.`,
        finalResult: 'Transfer to Capital Reserve = NPR 6,375. Un-reissued forfeiture balance = NPR 3,125.'
      }
    ],
    sourceReferences: [
      {
        name: 'NEB Model Practical Question Bank (Accountancy 104)',
        url: 'https://neb.gov.np/',
        retrievedAt: '2026-10-23',
        license: 'public_curriculum'
      }
    ],
    status: 'verified',
    createdAt: '2026-10-23'
  }
];
