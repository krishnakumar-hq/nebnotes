import { AssignmentItem } from '../types';
import { GRADE12_SCIENCE_ASSIGNMENTS } from './grade12ScienceAssignments';
import { GRADE12_MANAGEMENT_ASSIGNMENTS } from './grade12ManagementAssignments';
import { SEE_GRADE10_ASSIGNMENTS } from './seeGrade10Assignments';
import { GRADE11_SCIENCE_ASSIGNMENTS } from './grade11ScienceAssignments';
import { GRADE11_MANAGEMENT_ASSIGNMENTS } from './grade11ManagementAssignments';
import { BASIC_SECONDARY_ASSIGNMENTS } from './basicSecondaryAssignments';
import { EDITOR_STUDIO_SCHOOL_ASSIGNMENTS } from './editorGeneratedStudioSchoolAssignments';
import { EDITOR_STUDIO_SCHOOL_ASSIGNMENTS } from './editorGeneratedStudioSchoolAssignments';

export { GRADE12_SCIENCE_ASSIGNMENTS } from './grade12ScienceAssignments';
export { GRADE12_MANAGEMENT_ASSIGNMENTS } from './grade12ManagementAssignments';
export { SEE_GRADE10_ASSIGNMENTS } from './seeGrade10Assignments';
export { GRADE11_SCIENCE_ASSIGNMENTS } from './grade11ScienceAssignments';
export { GRADE11_MANAGEMENT_ASSIGNMENTS } from './grade11ManagementAssignments';
export { BASIC_SECONDARY_ASSIGNMENTS } from './basicSecondaryAssignments';

export const ASSIGNMENTS: AssignmentItem[] = [
  ...GRADE12_SCIENCE_ASSIGNMENTS,
  ...GRADE12_MANAGEMENT_ASSIGNMENTS,
  ...SEE_GRADE10_ASSIGNMENTS,
  ...GRADE11_SCIENCE_ASSIGNMENTS,
  ...GRADE11_MANAGEMENT_ASSIGNMENTS,
  ...BASIC_SECONDARY_ASSIGNMENTS,
  ...EDITOR_STUDIO_SCHOOL_ASSIGNMENTS,
  ...EDITOR_STUDIO_SCHOOL_ASSIGNMENTS,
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
  },
  {
    id: 'asg-g10-cmath-01',
    subjectId: 'g10-cmath',
    chapterId: 'g10-cmath-c01',
    grade: '10',
    stream: 'general',
    assignmentNumber: 1,
    title: 'SEE Model Problem Set: Compound Interest & Applied Mensuration',
    instructions: 'Solve all multi-part questions showing detailed formulas, arithmetic substitutions, and final answers with units.',
    totalMarks: 20,
    suggestedDurationMinutes: 50,
    subQuestions: [
      {
        number: '1.a',
        marks: 5,
        question: 'Shyam deposited NPR 150,000 in a commercial bank for 2 years at 8% per annum compounded semi-annually. The bank deducts 5% Tax Deducted at Source (TDS) on the interest earned. Calculate: (i) the compound interest before tax, (ii) the net interest after tax deduction, and (iii) the final net amount received by Shyam.',
        fullSolution: `**Given:**
- Principal $P = \\text{NPR } 150,000$
- Rate $R = 8\\%$ per annum
- Time $T = 2\\text{ years}$
- Compounding: Semi-annually
- Tax rate on interest = $5\\%$

**Calculations:**
1. **Semi-annual Compound Amount before Tax:**
   $$CA = P \\left(1 + \\frac{R}{200}\\right)^{2T} = 150,000 \\left(1 + \\frac{8}{200}\\right)^{2 \\times 2} = 150,000 \\times (1.04)^4$$
   $$(1.04)^2 = 1.0816, \\quad (1.04)^4 = 1.16985856$$
   $$CA = 150,000 \\times 1.16985856 = \\text{NPR } 175,478.78$$
2. **Gross Compound Interest:**
   $$CI_{gross} = 175,478.78 - 150,000 = \\text{NPR } 25,478.78$$
3. **Tax Deducted at Source (5%):**
   $$\\text{Tax} = 5\\% \\times 25,478.78 = 0.05 \\times 25,478.78 = \\text{NPR } 1,273.94$$
4. **Net Interest after Tax:**
   $$CI_{net} = 25,478.78 - 1,273.94 = \\text{NPR } 24,204.84$$
5. **Final Net Amount Received:**
   $$\\text{Net Amount} = P + CI_{net} = 150,000 + 24,204.84 = \\text{NPR } 174,204.84$$`,
        workingNotes: ['TDS is deducted solely on the interest component, never on principal.'],
        finalResult: 'Gross CI = NPR 25,478.78; Net CI = NPR 24,204.84; Net Final Amount = NPR 174,204.84'
      },
      {
        number: '1.b',
        marks: 5,
        question: 'A transport entrepreneur purchased a bus for NPR 4,000,000. If the value of the bus depreciates at a compound rate of 10% per annum for the first 2 years and 15% per annum for the third year, calculate: (i) the depreciated value of the bus at the end of 3 years, and (ii) the total depreciation amount incurred.',
        fullSolution: `**Given:**
- Initial Cost $V_0 = \\text{NPR } 4,000,000$
- Depreciation Rate for Years 1 & 2: $R_1 = 10\\%$
- Depreciation Rate for Year 3: $R_2 = 15\\%$

**Calculations:**
1. **Value at the end of 2 years ($V_2$):**
   $$V_2 = V_0 \\left(1 - \\frac{10}{100}\\right)^2 = 4,000,000 \\times (0.90)^2 = 4,000,000 \\times 0.81 = \\text{NPR } 3,240,000$$
2. **Value at the end of 3 years ($V_3$):**
   $$V_3 = V_2 \\left(1 - \\frac{15}{100}\\right) = 3,240,000 \\times 0.85 = \\text{NPR } 2,754,000$$
3. **Total Depreciation Incurred:**
   $$\\text{Total Depreciation} = V_0 - V_3 = 4,000,000 - 2,754,000 = \\text{NPR } 1,246,000$$`,
        finalResult: 'Depreciated value after 3 years = NPR 2,754,000; Total depreciation loss = NPR 1,246,000'
      },
      {
        number: '1.c',
        marks: 5,
        question: 'A solid wooden toy is composed of a cone mounted symmetrically on a hemisphere with a common base of radius $7\\text{ cm}$. If the vertical height of the conical portion is $24\\text{ cm}$, calculate: (i) the slant height of the cone, (ii) the total surface area of the toy, and (iii) the volume of the toy. (Take $\\pi = \\frac{22}{7}$)',
        fullSolution: `**Given:**
- Common radius $r = 7\\text{ cm}$
- Conical height $h = 24\\text{ cm}$

**Calculations:**
1. **Slant Height of Cone ($l$):**
   $$l = \\sqrt{r^2 + h^2} = \\sqrt{7^2 + 24^2} = \\sqrt{49 + 576} = \\sqrt{625} = 25\\text{ cm}$$
2. **Total Surface Area (TSA of Toy):**
   The circular flat base is internally joined, so TSA consists only of the curved surface of the cone plus curved surface of the hemisphere:
   $$TSA = \\pi r l + 2\\pi r^2 = \\pi r (l + 2r)$$
   $$TSA = \\frac{22}{7} \\times 7 \\times (25 + 2 \\times 7) = 22 \\times (25 + 14) = 22 \\times 39 = 858\\text{ cm}^2$$
3. **Volume of the Toy:**
   $$V = V_{cone} + V_{hemisphere} = \\frac{1}{3}\\pi r^2 h + \\frac{2}{3}\\pi r^3 = \\frac{1}{3}\\pi r^2 (h + 2r)$$
   $$V = \\frac{1}{3} \\times \\frac{22}{7} \\times 49 \\times (24 + 14) = \\frac{1}{3} \\times 22 \\times 7 \\times 38 = \\frac{154 \\times 38}{3} = \\frac{5852}{3} \\approx 1,950.67\\text{ cm}^3$$`,
        finalResult: 'Slant height = 25 cm; Total surface area = 858 cm²; Volume = 1,950.67 cm³'
      },
      {
        number: '1.d',
        marks: 5,
        question: 'The population of a municipality in Nepal increased from 80,000 to 92,610 in 3 years at a constant compound annual growth rate. Find the annual percentage growth rate of the municipality.',
        fullSolution: `**Given:**
- Initial population $P_0 = 80,000$
- Population after 3 years $P_3 = 92,610$
- Time $T = 3\\text{ years}$

**Calculation:**
$$P_T = P_0 \\left(1 + \\frac{R}{100}\\right)^T$$
$$92,610 = 80,000 \\left(1 + \\frac{R}{100}\\right)^3$$
$$\\frac{92,610}{80,000} = \\left(1 + \\frac{R}{100}\\right)^3$$
$$\\frac{9,261}{8,000} = \\left(1 + \\frac{R}{100}\\right)^3$$
Notice that $9,261 = 21^3$ and $8,000 = 20^3$:
$$\\left(\\frac{21}{20}\\right)^3 = \\left(1 + \\frac{R}{100}\\right)^3$$
Taking cube root on both sides:
$$\\frac{21}{20} = 1 + \\frac{R}{100}$$
$$1.05 = 1 + \\frac{R}{100} \\implies \\frac{R}{100} = 0.05 \\implies R = 5\\%$$`,
        finalResult: 'Annual compound growth rate of the municipality is 5% per annum.'
      }
    ],
    sourceReferences: [
      {
        name: 'CDC Nepal Secondary Mathematics Curriculum Model Practice',
        url: 'https://moecdc.gov.np/',
        retrievedAt: '2026-10-23',
        license: 'public_curriculum'
      }
    ],
    status: 'verified',
    createdAt: '2026-10-23'
  },
  {
    id: 'asg-g8-sci-01',
    subjectId: 'g8-sci',
    chapterId: 'g8-sci-c02',
    grade: '8',
    stream: 'general',
    assignmentNumber: 1,
    title: 'BLE Science Practice Set: Simple Machines & Density Measurements',
    instructions: 'Answer all parts with neat formulas, step-by-step arithmetic working, and clear physical explanations.',
    totalMarks: 15,
    suggestedDurationMinutes: 40,
    subQuestions: [
      {
        number: '1.a',
        marks: 5,
        question: 'An irregular solid stone of mass $180\\text{ g}$ is completely immersed into a measuring cylinder having water at initial level $50\\text{ mL}$. The water level rises to $110\\text{ mL}$. Find: (i) the volume of the stone, (ii) the density of the stone in g/cm³ and kg/m³, and (iii) state whether the stone will sink or float in a liquid of density $1.5\\text{ g/cm}^3$ with justification.',
        fullSolution: `**Given:**
- Mass of stone $M = 180\\text{ g}$
- Initial volume $V_1 = 50\\text{ mL}$
- Final volume $V_2 = 110\\text{ mL}$

**Calculations:**
1. **Volume of Stone:**
   $$V = V_2 - V_1 = 110 - 50 = 60\\text{ mL} = 60\\text{ cm}^3$$
2. **Density of Stone:**
   $$D = \\frac{M}{V} = \\frac{180\\text{ g}}{60\\text{ cm}^3} = 3.0\\text{ g/cm}^3$$
   In SI units:
   $$D_{SI} = 3.0 \\times 1000 = 3,000\\text{ kg/m}^3$$
3. **Floating / Sinking Behavior:**
   - Density of the stone ($3.0\\text{ g/cm}^3$) is greater than the density of the liquid ($1.5\\text{ g/cm}^3$).
   - According to the principle of floatation, an object whose average density exceeds the surrounding liquid will **sink**. Therefore, the stone will sink to the bottom.`,
        finalResult: 'Volume = 60 cm³; Density = 3.0 g/cm³ (3,000 kg/m³); The stone will sink because its density exceeds that of the liquid.'
      },
      {
        number: '1.b',
        marks: 5,
        question: 'A wheel and axle has a wheel radius of $40\\text{ cm}$ and an axle radius of $8\\text{ cm}$. An effort of $60\\text{ N}$ is applied to the wheel to raise a load of $240\\text{ N}$ attached to the axle. Calculate: (i) Velocity Ratio (VR), (ii) Mechanical Advantage (MA), and (iii) Efficiency of the wheel and axle.',
        fullSolution: `**Given:**
- Radius of wheel $R = 40\\text{ cm}$
- Radius of axle $r = 8\\text{ cm}$
- Effort applied $E = 60\\text{ N}$
- Load lifted $L = 240\\text{ N}$

**Calculations:**
1. **Velocity Ratio (VR):**
   $$\\text{VR} = \\frac{\\text{Radius of Wheel (R)}}{\\text{Radius of Axle (r)}} = \\frac{40\\text{ cm}}{8\\text{ cm}} = 5.0$$
2. **Mechanical Advantage (MA):**
   $$\\text{MA} = \\frac{\\text{Load (L)}}{\\text{Effort (E)}} = \\frac{240\\text{ N}}{60\\text{ N}} = 4.0$$
3. **Efficiency ($\\eta$):**
   $$\\eta = \\frac{\\text{MA}}{\\text{VR}} \\times 100\\% = \\frac{4.0}{5.0} \\times 100\\% = 80\\%$$`,
        finalResult: 'VR = 5.0; MA = 4.0; Efficiency = 80%'
      },
      {
        number: '1.c',
        marks: 5,
        question: 'What is a third-class lever? In a third-class lever, why is the Mechanical Advantage always less than 1? Give two examples of third-class levers used in daily life in Nepal.',
        fullSolution: `**1. Definition of Third-Class Lever:**
A third-class lever is a lever in which the **effort (E) is located between the fulcrum (F) and the load (L)**: (F - E - L).

**2. Why Mechanical Advantage is Always Less Than 1 ($MA < 1$):**
- In any third-class lever, because the effort is applied between the fulcrum and the load, the effort arm is always shorter than the load arm:
  $$\\text{Effort Arm} < \\text{Load Arm}$$
- Consequently, Velocity Ratio:
  $$\\text{VR} = \\frac{\\text{Effort Arm}}{\\text{Load Arm}} < 1$$
- Since $\\text{MA} = \\eta \\times \\text{VR}$, and efficiency $\\eta < 100\\%$, Mechanical Advantage is always strictly less than 1 ($\\text{MA} < 1$).
- *Purpose:* While third-class levers do not multiply force, they multiply **speed and displacement**, allowing precise handling over a larger distance.

**3. Two Daily Life Examples:**
1. **Fire tongs / Chimta (चिम्टा):** Used in kitchens and blacksmith shops to grip hot coals.
2. **Human Forearm holding an object:** The elbow acts as the fulcrum, the bicep muscle exerts effort in the middle, and the hand holds the load.`,
        finalResult: 'Third-class lever has effort between fulcrum and load; MA < 1 because effort arm is shorter than load arm; Examples: fire tongs (chimta) and human forearm.'
      }
    ],
    sourceReferences: [
      {
        name: 'BLE Class 8 Science Assessment Framework',
        url: 'https://moecdc.gov.np/',
        retrievedAt: '2026-10-23',
        license: 'public_curriculum'
      }
    ],
    status: 'verified',
    createdAt: '2026-10-23'
  }
];
