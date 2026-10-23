import { ChapterNote } from '../types';

export const CHAPTER_NOTES: ChapterNote[] = [
  {
    id: 'note-g12-phy-c01',
    chapterId: 'g12-phy-c01',
    subjectId: 'g12-sci-physics',
    grade: '12',
    stream: 'science',
    title: 'Rotational Dynamics: Complete Theory, Derivations & Solved Numericals',
    summary: 'Comprehensive notes covering angular kinematic variables, moment of inertia of rigid bodies, torque and angular acceleration, rotational kinetic energy, and the law of conservation of angular momentum.',
    introduction: `Rotational dynamics is the branch of classical mechanics that analyzes the motion of rigid bodies revolving about fixed or instantaneous axes. Just as linear motion is governed by force, mass, and linear momentum ($F = ma$, $p = mv$), rotational motion is analogously governed by torque ($\\tau$), moment of inertia ($I$), and angular momentum ($L$). Understanding this duality is the key to mastering this chapter for NEB examinations.`,
    sections: [
      {
        heading: '1. Angular Kinematics and Duality with Linear Motion',
        content: `When a rigid body rotates about an axis, every constituent particle travels in a circular path with an identical angular velocity $\\omega$ and angular acceleration $\\alpha$, though their linear speeds ($v = \\omega r$) differ depending on their perpendicular distance from the axis of rotation.

### Rotational Kinematic Equations (Constant $\\alpha$):
1. $\\omega_f = \\omega_i + \\alpha t$
2. $\\theta = \\omega_i t + \\frac{1}{2} \\alpha t^2$
3. $\\omega_f^2 = \\omega_i^2 + 2 \\alpha \\theta$
4. $\\theta = \\left(\\frac{\\omega_i + \\omega_f}{2}\\right) t$

Here $\\theta$ is angular displacement in radians, $\\omega$ is angular velocity in $\\text{rad/s}$, and $\\alpha$ is angular acceleration in $\\text{rad/s}^2$.`,
        callout: {
          type: 'info',
          title: 'NEB Board Exam Tip',
          text: 'Always convert revolutions per minute (rpm) to radians per second before calculating: $\\omega = \\frac{2\\pi N}{60}$ rad/s.'
        }
      },
      {
        heading: '2. Moment of Inertia (I) & Radius of Gyration (k)',
        content: `Moment of inertia is the quantitative measure of the rotational inertia of a body about a designated axis. For a system of discrete particles of masses $m_1, m_2, \\dots, m_n$ located at perpendicular distances $r_1, r_2, \\dots, r_n$ from the axis:

$$I = \\sum_{i=1}^n m_i r_i^2 = \\int r^2 dm$$

SI unit: $\\text{kg}\\cdot\\text{m}^2$. Dimensional formula: $[M^1 L^2 T^0]$.

### Factors Affecting Moment of Inertia:
- Total mass of the rotating body.
- Distribution and distance of mass relative to the axis of rotation.
- Orientation and position of the axis of rotation.

### Radius of Gyration ($k$):
The radius of gyration of a body about a given axis is the effective distance from the axis at which the whole mass of the body could be concentrated without altering its moment of inertia:

$$I = M k^2 \\implies k = \\sqrt{\\frac{I}{M}}$$

The value of $k$ depends entirely on the geometrical mass distribution and the axis chosen, and is independent of the total mass $M$.`,
        callout: {
          type: 'formula',
          title: 'Theorems of Moment of Inertia',
          text: '**Theorem of Parallel Axes:** $I = I_{cm} + M d^2$, where $d$ is the perpendicular distance between the centroidal axis and the parallel axis.\n\n**Theorem of Perpendicular Axes (Planar Lamina):** $I_z = I_x + I_y$.'
        }
      },
      {
        heading: '3. Rotational Kinetic Energy and Rolling Without Slipping',
        content: `A rotating rigid body possesses rotational kinetic energy due to the circular orbital motion of all its constituent particles:

$$K_{rot} = \\frac{1}{2} I \\omega^2$$

When a body rolls without slipping along a horizontal surface, it undergoes combined translational and rotational motion simultaneously. Its total mechanical kinetic energy is:

$$K_{total} = K_{trans} + K_{rot} = \\frac{1}{2} M v_{cm}^2 + \\frac{1}{2} I \\omega^2$$

Substituting $I = M k^2$ and $v_{cm} = \\omega R$:

$$K_{total} = \\frac{1}{2} M v_{cm}^2 \\left(1 + \\frac{k^2}{R^2}\\right)$$

### Acceleration of a Body Rolling Down an Inclined Plane:
Consider an incline of angle $\\theta$ and length $s$. By applying conservation of energy:

$$a = \\frac{g \\sin\\theta}{1 + \\frac{k^2}{R^2}}$$

$$v = \\sqrt{\\frac{2gh}{1 + \\frac{k^2}{R^2}}}$$

Hence, the object with the lowest value of $\\frac{k^2}{R^2}$ reaches the bottom first with the highest linear velocity. (Solid sphere: $k^2/R^2 = 2/5 = 0.40$; Solid cylinder/disc: $k^2/R^2 = 1/2 = 0.50$; Hollow sphere: $k^2/R^2 = 2/3 = 0.67$; Ring/Hollow cylinder: $k^2/R^2 = 1.0$).`
      },
      {
        heading: '4. Law of Conservation of Angular Momentum',
        content: `The angular momentum $\\vec{L}$ of a particle relative to an origin is defined as the cross product of its position vector and linear momentum: $\\vec{L} = \\vec{r} \\times \\vec{p}$. For a rigid body rotating about a fixed principal axis:

$$L = I \\omega$$

Differentiating with respect to time:

$$\\frac{dL}{dt} = I \\frac{d\\omega}{dt} = I \\alpha = \\tau_{ext}$$

### Principle Statement:
*If the net external torque acting on a rotating system is zero ($\\tau_{ext} = 0$), the total angular momentum of the system remains strictly constant in magnitude and direction:*

$$\\tau_{ext} = 0 \\implies L = I\\omega = \\text{constant} \\implies I_1 \\omega_1 = I_2 \\omega_2$$

### Authentic Real-World Applications:
1. **Figure Skater / Ballet Dancer:** When the skater pulls her outstretched arms and legs inward towards her rotational axis, her mass distribution shifts closer, reducing $I$. To keep $I\\omega$ constant, her spin velocity $\\omega$ surges dramatically.
2. **Springboard Diver:** A diver tucks their knees and arms tightly into a somersault pose to minimize moment of inertia and achieve rapid multiple rotations before uncurling just prior to water entry.
3. **Planetary Motion (Kepler's Second Law):** A planet moves faster near perihelion ($r$ is smaller, so $\\omega$ increases) because gravitational force acts along the radius vector and exerts zero net torque.`
      }
    ],
    definitions: [
      {
        term: 'Torque (Couple / Moment of Force)',
        nepaliTerm: 'टोर्क (बलको आघूर्ण)',
        definition: 'The rotational turning effect produced by a force about a pivot point, quantified as the vector product of the position vector and the force vector: $\\tau = r F \\sin\\theta$.'
      },
      {
        term: 'Moment of Inertia',
        nepaliTerm: 'जडत्व आघूर्ण',
        definition: 'The property of a rotating body by virtue of which it opposes any change in its state of rotational rest or uniform angular motion, equal to $\\sum m_i r_i^2$.'
      },
      {
        term: 'Radius of Gyration',
        nepaliTerm: 'परिक्रमण अर्धव्यास',
        definition: 'The perpendicular distance from the axis of rotation to a point where the entire mass of the body can be assumed to be concentrated so that its moment of inertia remains unchanged.'
      },
      {
        term: 'Angular Momentum',
        nepaliTerm: 'कोणीय संवेग',
        definition: 'The moment of linear momentum of a revolving particle or rigid body about a specified axis, expressed as $L = I \\omega$.'
      }
    ],
    formulas: [
      { name: 'Rotational Work & Power', latex: 'W = \\tau \\theta, \\quad P = \\tau \\omega', explanation: 'Work done by torque through an angular displacement, and instantaneous rotational power in Watts.', units: 'Joules (J), Watts (W)' },
      { name: 'Conservation of Angular Momentum', latex: 'I_1 \\omega_1 = I_2 \\omega_2', explanation: 'Holds true whenever net external torque on the system is zero.', units: '\\text{kg}\\cdot\\text{m}^2/\\text{s}' },
      { name: 'Rolling Acceleration on Incline', latex: 'a = \\frac{g \\sin\\theta}{1 + k^2/R^2}', explanation: 'Linear acceleration of a circular body rolling without slipping down an angle $\\theta$.', units: '\\text{m/s}^2' }
    ],
    stepByStepExamples: [
      {
        problemStatement: 'A flywheel of mass $50\\text{ kg}$ and radius of gyration $0.5\\text{ m}$ is rotating at $600\\text{ rpm}$. A frictional braking torque brings it uniformly to rest in $20\\text{ seconds}$. Calculate: (a) the moment of inertia, (b) the initial angular velocity, (c) the angular deceleration, (d) the braking torque, and (e) the total work done by the brake.',
        given: [
          'Mass of flywheel $M = 50\\text{ kg}$',
          'Radius of gyration $k = 0.5\\text{ m}$',
          'Initial speed $N_1 = 600\\text{ rpm}$',
          'Final speed $N_2 = 0\\text{ rpm}$',
          'Time taken $t = 20\\text{ s}$'
        ],
        toFind: 'Moment of inertia (I), initial angular velocity (\\omega_i), angular deceleration (\\alpha), torque (\\tau), and work done (W)',
        formulaUsed: 'I = M k^2, \\quad \\omega = \\frac{2\\pi N}{60}, \\quad \\omega_f = \\omega_i - \\alpha t, \\quad \\tau = I \\alpha, \\quad W = \\Delta K',
        solutionSteps: [
          '**Step 1:** Calculate Moment of Inertia:\n$$I = M k^2 = 50 \\times (0.5)^2 = 50 \\times 0.25 = 12.5 \\text{ kg}\\cdot\\text{m}^2$$',
          '**Step 2:** Convert initial speed to radians per second:\n$$\\omega_i = \\frac{2 \\pi N_1}{60} = \\frac{2 \\times \\pi \\times 600}{60} = 20\\pi \\approx 62.83 \\text{ rad/s}$$',
          '**Step 3:** Compute angular deceleration $\\alpha$:\n$$\\omega_f = \\omega_i - \\alpha t \\implies 0 = 20\\pi - \\alpha (20) \\implies \\alpha = \\frac{20\\pi}{20} = \\pi \\approx 3.142 \\text{ rad/s}^2$$',
          '**Step 4:** Calculate the required braking torque $\\tau$:\n$$\\tau = I \\alpha = 12.5 \\times \\pi = 12.5 \\times 3.1416 = 39.27 \\text{ N}\\cdot\\text{m}$$',
          '**Step 5:** Determine total work done by the braking force (using Work-Energy Theorem):\n$$W = \\Delta K = \\frac{1}{2} I \\omega_f^2 - \\frac{1}{2} I \\omega_i^2 = 0 - \\frac{1}{2} (12.5) (20\\pi)^2 = -0.5 \\times 12.5 \\times 3947.84 = -24674 \\text{ J} \\approx -24.67 \\text{ kJ}$$'
        ],
        finalAnswer: 'I = 12.5 kg·m², ω_i = 62.83 rad/s, α = 3.14 rad/s², τ = 39.27 N·m, Work done = -24.67 kJ',
        tips: 'Remember work done by a resistive or braking torque is negative because energy is dissipated as heat in the brake pads.'
      }
    ],
    quickRevisionPoints: [
      'Torque is the rotational counterpart of linear force: $\\tau = I\\alpha = r F \\sin\\theta$.',
      'Moment of inertia depends on mass, mass distribution relative to axis, and axis position, but NOT on angular velocity.',
      'Theorem of Parallel Axes applies to any rigid 3D body: $I = I_{cm} + M d^2$.',
      'Theorem of Perpendicular Axes applies ONLY to flat planar two-dimensional laminas: $I_z = I_x + I_y$.',
      'For bodies rolling down an incline without slipping, solid spheres accelerate faster than solid cylinders, which accelerate faster than hollow spheres, which accelerate faster than thin rings.',
      'Whenever no external torque acts on a system ($\\tau_{ext} = 0$), angular momentum $L = I\\omega$ is conserved.'
    ],
    commonMistakesToAvoid: [
      {
        mistake: 'Using revolutions per minute (rpm) directly in kinematic or kinetic energy formulas.',
        correction: 'Always convert rpm to rad/s using $\\omega = \\frac{2\\pi N}{60}$ before calculations.',
        why: 'Equations of motion and kinetic energy derived in SI units require angular velocity in radians per second.'
      },
      {
        mistake: 'Applying the perpendicular axis theorem ($I_z = I_x + I_y$) to solid spheres or cylinders.',
        correction: 'Use the perpendicular axis theorem strictly for thin planar lamina bodies (e.g. flat circular discs, rectangular sheets).',
        why: 'In 3D solid objects, the $z$-coordinate of constituent mass particles is non-zero, violating the mathematical assumption $z_i = 0$.'
      },
      {
        mistake: 'Forgetting rotational kinetic energy when an object rolls down an incline without slipping.',
        correction: 'Use $mgh = \\frac{1}{2} m v^2 + \\frac{1}{2} I \\omega^2$, NOT simply $mgh = \\frac{1}{2} mv^2$.',
        why: 'Gravitational potential energy converts into both linear translational motion of the center of mass and spin rotation about the center of mass.'
      }
    ],
    keyGlossary: [
      { term: 'Flywheel', definition: 'A heavy revolving wheel in a machine that is used to increase the machine’s momentum and thereby provide greater stability or a reserve of available power during interruptions in the delivery of power.' },
      { term: 'Centroidal Axis', definition: 'An axis of rotation that passes precisely through the center of mass of the body.' },
      { term: 'Couple', definition: 'A pair of equal and opposite parallel forces whose lines of action do not coincide, producing pure rotation without translational translation.' }
    ],
    sourceReferences: [
      {
        name: 'Curriculum Development Centre (CDC) Nepal — Physics Curriculum Grade 11-12',
        url: 'https://moecdc.gov.np/',
        publisher: 'Ministry of Education, Science and Technology, Government of Nepal',
        retrievedAt: '2026-10-23',
        license: 'public_curriculum',
        notes: 'Aligned with NEB Class 12 Physics syllabus code Phy.102 Unit 1 (Rotational Dynamics).'
      },
      {
        name: 'NEB Specification Grid and Model Question Framework',
        url: 'https://neb.gov.np/',
        publisher: 'National Examinations Board, Sanothimi, Bhaktapur',
        retrievedAt: '2026-10-23',
        license: 'public_curriculum',
        notes: 'Unit weightage: 6 marks (1 MCQ + 1 Short Answer or Numerical).'
      }
    ],
    status: 'verified',
    version: 1,
    author: 'NEB Notes Academic Review Committee',
    verifiedBy: 'Er. R. Sharma, MSc Physics (TU), Senior Curriculum Reviewer',
    lastUpdated: '2026-10-23',
    readTimeMinutes: 18,
  },
  {
    id: 'note-g12-acc-c01',
    chapterId: 'g12-acc-c01',
    subjectId: 'g12-mgmt-acc',
    grade: '12',
    stream: 'management',
    title: 'Accounting for Share Capital: Issue, Allotment, Forfeiture & Re-issue',
    summary: 'A complete handbook on corporate financing, types of share capital, journal entries for issue of shares at par and premium, calls in arrears/advance, pro-rata allotment, and accounting for forfeiture and re-issue under Nepal Company Act.',
    introduction: `A Joint Stock Company is an artificial person created by law with a perpetual succession and a common seal. To undertake large commercial ventures, it divides its capital into small equal units called 'shares'. Under the Nepal Company Act 2063 and Nepal Accounting Standards (NAS), proper accounting for share capital is essential for regulatory compliance, transparency, and shareholder accountability. In the NEB Grade 12 examination, this chapter consistently contributes a major 8 to 10 marks question.`,
    sections: [
      {
        heading: '1. Classification of Share Capital',
        content: `A company's share capital is systematically categorized on the Balance Sheet:
- **Authorized (Nominal) Capital:** The maximum amount of capital a company is legally authorized to raise as declared in its Memorandum of Association (MOA).
- **Issued Capital:** That part of authorized capital offered to the general public and promoters for subscription.
- **Subscribed Capital:** The portion of issued capital actually subscribed to by investors.
- **Called-up Capital:** The portion of subscribed capital that the board of directors has called for payment.
- **Paid-up Capital:** The actual amount collected from shareholders (Called-up Capital minus Calls-in-Arrears).`,
        callout: {
          type: 'info',
          title: 'Nepal Company Act 2063 Clause',
          text: 'Under Nepal Company Act 2063, shares of a public limited company are typically issued with a standard face value of NPR 100 per share unless specified otherwise in its Articles.'
        }
      },
      {
        heading: '2. Issue of Shares: Standard Journal Entries',
        content: `When shares are issued payable in installments (Application, Allotment, and First & Final Call):

### Stage 1: On Application
1. **Receipt of Application Money:**
   *Bank A/C ... Dr.*
     *To Share Application A/C*
   *(Being share application money received on X shares @ Rs. Y per share)*

2. **Transfer of Application to Capital:**
   *Share Application A/C ... Dr.*
     *To Share Capital A/C*
     *To Share Allotment A/C (Excess adjusted if any)*
     *To Bank A/C (Rejected applications refunded)*
   *(Being application money transferred to share capital and excess dealt with)*

### Stage 2: On Allotment
1. **Allotment Due (Issued at Par):**
   *Share Allotment A/C ... Dr.*
     *To Share Capital A/C*

2. **Allotment Due (Issued at Premium):**
   *Share Allotment A/C ... Dr.*
     *To Share Capital A/C*
     *To Share Premium (Securities Premium) A/C*

3. **Receipt of Allotment Money:**
   *Bank A/C ... Dr.*
   *Calls-in-Arrears A/C ... Dr. (if unpaid)*
     *To Share Allotment A/C*

### Stage 3: On First & Final Call
1. **Call Due:**
   *Share First & Final Call A/C ... Dr.*
     *To Share Capital A/C*

2. **Call Received:**
   *Bank A/C ... Dr.*
   *Calls-in-Arrears A/C ... Dr. (if unpaid)*
     *To Share First & Final Call A/C*`
      },
      {
        heading: '3. Forfeiture of Shares & Re-issue',
        content: `If a shareholder defaults on paying allotment or call money after legal notice, the company directors may cancel their membership and seize all installments previously paid. This is known as **Forfeiture of Shares**.

### Journal Entry for Forfeiture (Shares originally issued at Par):
*Share Capital A/C (Called-up amount on forfeited shares) ... Dr.*
  *To Share Forfeiture A/C (Amount actually received toward face value)*
  *To Calls-in-Arrears A/C (or unpaid call accounts)*

### Journal Entry for Forfeiture (Shares issued at Premium):
- **Case A: Premium was already collected:** Do not touch Share Premium A/C.
- **Case B: Premium was NOT collected (unpaid):** Debit Securities Premium A/C along with Share Capital A/C.

### Re-issue of Forfeited Shares:
Forfeited shares can be re-issued to new investors at par, at a premium, or at a discount. However, the maximum allowable discount on re-issue cannot exceed the amount already credited in the Share Forfeiture Account on those specific shares.

**On Re-issue at Discount:**
*Bank A/C (Re-issue price) ... Dr.*
*Share Forfeiture A/C (Discount allowed) ... Dr.*
  *To Share Capital A/C (Paid-up value)*

**Transfer of Net Profit to Capital Reserve:**
*Share Forfeiture A/C ... Dr.*
  *To Capital Reserve A/C*
*(Being net gain on re-issue of forfeited shares transferred to capital reserve)*`
      }
    ],
    definitions: [
      {
        term: 'Calls in Arrears',
        nepaliTerm: 'माग बक्यौता',
        definition: 'The portion of called-up capital that a shareholder fails or neglects to pay by the prescribed due date.'
      },
      {
        term: 'Pro-rata Allotment',
        nepaliTerm: 'समानुपातिक बाँडफाँड',
        definition: 'Allotment of shares in proportion to the number of shares applied for when an issue is oversubscribed, avoiding outright rejection of applications.'
      },
      {
        term: 'Capital Reserve',
        nepaliTerm: 'पुँजीगत जगेडा कोष',
        definition: 'A reserve created out of capital profits (such as the balance remaining in Share Forfeiture Account upon re-issue), which cannot be distributed as ordinary dividends.'
      }
    ],
    formulas: [
      {
        name: 'Transfer to Capital Reserve',
        latex: '\\text{Capital Reserve} = \\left(\\frac{\\text{Total Forfeiture Amount}}{\\text{Total Forfeited Shares}} \\times \\text{Reissued Shares}\\right) - \\text{Discount on Re-issue}',
        explanation: 'Applies strictly to the number of forfeited shares that have actually been re-issued.',
        units: 'NPR'
      }
    ],
    stepByStepExamples: [
      {
        problemStatement: 'Sagarmatha Hydropower Ltd. invited applications for 10,000 equity shares of NPR 100 each payable: NPR 30 on Application, NPR 40 on Allotment, and NPR 30 on First & Final Call. Applications were received for 15,000 shares. 3,000 applications were rejected and refunded, and excess on 2,000 shares was adjusted toward allotment. Mr. Binod, holding 200 shares, failed to pay the allotment and call money. His shares were forfeited. Subsequently, 150 of these forfeited shares were re-issued to Ms. Shrijana as fully paid for NPR 80 per share. Pass journal entries for Forfeiture, Re-issue, and Transfer to Capital Reserve.',
        given: [
          'Total forfeited shares = 200 shares',
          'Called-up value per share = NPR 100',
          'Amount paid by Binod = Application only = NPR 30 per share',
          'Unpaid by Binod = Allotment (NPR 40) + Call (NPR 30) = NPR 70 per share',
          'Re-issued shares = 150 shares @ NPR 80 (Discount = NPR 20 per share)'
        ],
        toFind: 'Journal entries for forfeiture, re-issue, and transfer to capital reserve',
        formulaUsed: 'Share Capital Dr = 200 * 100; Share Forfeiture Cr = 200 * 30; Calls in Arrears Cr = 200 * 70',
        solutionSteps: [
          '**Entry 1: Forfeiture of 200 Shares:**\n```\nShare Capital A/C (200 * NPR 100) ... Dr. NPR 20,000\n  To Share Forfeiture A/C (200 * NPR 30)       NPR 6,000\n  To Calls-in-Arrears A/C (200 * NPR 70)       NPR 14,000\n(Being 200 shares forfeited for non-payment of allotment and call)\n```',
          '**Entry 2: Re-issue of 150 Forfeited Shares @ NPR 80:**\n```\nBank A/C (150 * NPR 80) ............ Dr. NPR 12,000\nShare Forfeiture A/C (150 * NPR 20) .. Dr. NPR  3,000\n  To Share Capital A/C (150 * NPR 100)        NPR 15,000\n(Being 150 forfeited shares re-issued @ NPR 80 as fully paid)\n```',
          '**Entry 3: Transfer to Capital Reserve:**\n- Forfeited money on 150 reissued shares = $150 \\times \\text{NPR } 30 = \\text{NPR } 4,500$\n- Discount utilized on re-issue = $150 \\times \\text{NPR } 20 = \\text{NPR } 3,000$\n- Net Gain = $\\text{NPR } 4,500 - \\text{NPR } 3,000 = \\text{NPR } 1,500$\n```\nShare Forfeiture A/C ................ Dr. NPR  1,500\n  To Capital Reserve A/C                      NPR  1,500\n(Being net gain on 150 re-issued shares transferred to capital reserve)\n```'
        ],
        finalAnswer: 'Capital reserve transferred = NPR 1,500. Remaining balance in Share Forfeiture A/C (for 50 unreissued shares) = NPR 1,500.',
        tips: 'Do not transfer the entire NPR 6,000 forfeiture balance! Only transfer the gain on the 150 shares actually re-issued.'
      }
    ],
    quickRevisionPoints: [
      'Share Capital is always credited with Called-up Nominal (Face) Value, never with premium or discount.',
      'Securities Premium is a capital gain and cannot be credited to Share Capital; it belongs to the equity reserves.',
      'Maximum discount allowable on re-issue equals the amount originally forfeited on those re-issued shares.',
      'The balance of Share Forfeiture Account for unreissued shares appears under Share Capital in the Balance Sheet.'
    ],
    commonMistakesToAvoid: [
      {
        mistake: 'Transferring the entire Share Forfeiture balance to Capital Reserve when only partial shares were reissued.',
        correction: 'Calculate the proportional forfeiture gain only for the specific number of shares re-issued.',
        why: 'The un-reissued forfeited shares still carry a liability to be re-issued in the future.'
      }
    ],
    keyGlossary: [
      { term: 'Minimum Subscription', definition: 'The minimum percentage of issued capital (usually 50% or 60% under Nepal SEBON regulations) that must be subscribed by the public before a company can proceed to allot shares.' },
      { term: 'Calls in Advance', definition: 'Money received by a company from an applicant in excess of the amount actually called up; interest is payable according to company articles.' }
    ],
    sourceReferences: [
      {
        name: 'NEB Grade 12 Principles of Accounting Curriculum (Acc.104)',
        url: 'https://moecdc.gov.np/',
        publisher: 'Curriculum Development Centre, Ministry of Education, Nepal',
        retrievedAt: '2026-10-23',
        license: 'public_curriculum',
        notes: 'Company Accounts Unit: 10 marks compulsory weightage.'
      }
    ],
    status: 'verified',
    version: 1,
    author: 'NEB Commerce Editorial Faculty',
    verifiedBy: 'Prof. K. P. Adhikari, Chartered Accountant & Former NEB Moderator',
    lastUpdated: '2026-10-23',
    readTimeMinutes: 20,
  },
  {
    id: 'note-g10-sci-c01',
    chapterId: 'g10-sci-c01',
    subjectId: 'g10-sci',
    grade: '10',
    stream: 'general',
    title: 'Force and Gravitation (SEE Class 10)',
    summary: 'Master Newton’s Law of Gravitation, the difference between gravity and gravitation, variation of acceleration due to gravity (g), free fall, and weightlessness with complete step-by-step SEE numericals.',
    introduction: `Everything in the universe from raindrops falling in Pokhara to the Earth revolving around the Sun is governed by gravitational interaction. For the Secondary Education Examination (SEE), Force and Gravitation is the foundational opening chapter in Physics, carrying 5 marks of conceptual, theoretical, and numerical questions.`,
    sections: [
      {
        heading: "1. Newton's Universal Law of Gravitation",
        content: `Sir Isaac Newton formulated that every body in the universe attracts every other body with a mutual force that is directly proportional to the product of their masses and inversely proportional to the square of the distance between their centers.

$$F \\propto m_1 m_2 \\quad \\text{and} \\quad F \\propto \\frac{1}{d^2} \\implies F = G \\frac{m_1 m_2}{d^2}$$

### Universal Gravitational Constant ($G$):
- Value: $G = 6.67 \\times 10^{-11} \\text{ N}\\cdot\\text{m}^2/\\text{kg}^2$
- Definition: $G$ is numerically equal to the gravitational force of attraction between two unit masses ($1\\text{ kg}$ each) placed at a distance of $1\\text{ meter}$ apart in vacuum.
- Why is $G$ called a **universal constant**? Because its value remains strictly invariant regardless of temperature, pressure, medium, chemical composition, or position in the cosmos.`
      },
      {
        heading: '2. Acceleration due to Gravity (g) and its Variations',
        content: `Acceleration due to gravity ($g$) is the acceleration produced in a freely falling body under the sole influence of the gravitational pull of a celestial body (like Earth or Moon).

$$g = \\frac{GM}{R^2}$$

Average value on Earth's surface: $g \\approx 9.8 \\text{ m/s}^2$ ($9.83 \\text{ m/s}^2$ at the poles and $9.78 \\text{ m/s}^2$ at the equator because Earth is an oblate spheroid where polar radius $R_p < R_e$).

### Factors on Which $g$ Depends:
1. **Mass of the heavenly body ($M$):** $g \\propto M$.
2. **Radius of the heavenly body ($R$):** $g \\propto \\frac{1}{R^2}$.
3. **Altitude ($h$) above the surface:** $g' = \\frac{GM}{(R + h)^2}$. As height increases, $g$ decreases.
4. **Depth ($x$) below the surface:** $g$ decreases with depth and becomes zero at the Earth's geometric center.`
      },
      {
        heading: '3. Free Fall and Weightlessness',
        content: `### Free Fall:
When an object falls freely from a height towards the surface of a planet under the attraction of gravity alone, with air resistance neglected, its downward acceleration equals $g$. It is said to be in **free fall**.

### Weightlessness:
Weightlessness is the state in which the apparent weight (normal reaction force $R$) of a body becomes zero:

$$W_{app} = m(g - a)$$

During true free fall, downward acceleration $a = g$:

$$W_{app} = m(g - g) = 0$$

### Conditions for Weightlessness:
- During uninterrupted free fall in vacuum.
- Inside an artificial satellite orbiting Earth (since the satellite and astronaut fall continuously around Earth at the same rate $g$).
- At the null gravitational point in deep space where opposing gravitational pulls cancel out.
- At the center of the Earth where $g = 0$.`
      }
    ],
    definitions: [
      {
        term: 'Gravitation',
        nepaliTerm: 'गुरुत्वाकर्षण',
        definition: 'The universal mutual attractive force acting between any two mass-bearing bodies in the universe.'
      },
      {
        term: 'Gravity',
        nepaliTerm: 'गुरुत्व बल',
        definition: 'The specific gravitational pull exerted by a planet or satellite (e.g. Earth) towards its center on any body located near or on its surface.'
      },
      {
        term: 'Weightlessness',
        nepaliTerm: 'तौलविहीनता',
        definition: 'A condition where the apparent weight of a body is zero because no supporting normal reaction force is exerted upon it.'
      }
    ],
    formulas: [
      { name: "Newton's Gravitation Formula", latex: 'F = G \\frac{m_1 m_2}{d^2}', explanation: 'Force between two masses $m_1, m_2$ separated by distance $d$.', units: 'Newtons (N)' },
      { name: 'Acceleration due to Gravity', latex: 'g = \\frac{GM}{R^2}', explanation: 'Calculates surface gravity of any spherical planet of mass M and radius R.', units: '\\text{m/s}^2' }
    ],
    stepByStepExamples: [
      {
        problemStatement: 'The mass of Jupiter is $1.9 \\times 10^{27} \\text{ kg}$ and its radius is $7.1 \\times 10^7 \\text{ m}$. Calculate: (a) the acceleration due to gravity on Jupiter’s surface, and (b) the weight of an astronaut on Jupiter if their mass on Earth is $75 \\text{ kg}$. ($G = 6.67 \\times 10^{-11} \\text{ N}\\cdot\\text{m}^2/\\text{kg}^2$)',
        given: [
          'Mass of Jupiter $M_J = 1.9 \\times 10^{27} \\text{ kg}$',
          'Radius of Jupiter $R_J = 7.1 \\times 10^7 \\text{ m}$',
          'Mass of astronaut $m = 75 \\text{ kg}$ (invariant)',
          'Gravitational constant $G = 6.67 \\times 10^{-11} \\text{ N}\\cdot\\text{m}^2/\\text{kg}^2$'
        ],
        toFind: 'Acceleration due to gravity on Jupiter ($g_J$) and weight of the astronaut ($W_J$)',
        formulaUsed: 'g_J = \\frac{G M_J}{R_J^2}, \\quad W_J = m \\times g_J',
        solutionSteps: [
          '**Step 1:** Calculate $g_J$:\n$$g_J = \\frac{6.67 \\times 10^{-11} \\times 1.9 \\times 10^{27}}{(7.1 \\times 10^7)^2}$$',
          '**Step 2:** Simplify numerator and denominator:\n$$\\text{Numerator} = 6.67 \\times 1.9 \\times 10^{16} = 1.2673 \\times 10^{17}$$\n$$\\text{Denominator} = (7.1)^2 \\times 10^{14} = 50.41 \\times 10^{14}$$',
          '**Step 3:** Divide to get $g_J$:\n$$g_J = \\frac{1.2673 \\times 10^{17}}{5.041 \\times 10^{15}} = 25.14 \\text{ m/s}^2$$',
          '**Step 4:** Calculate astronaut’s weight on Jupiter:\n$$W_J = m \\times g_J = 75 \\times 25.14 = 1885.5 \\text{ N}$$'
        ],
        finalAnswer: 'g on Jupiter = 25.14 m/s², Astronaut weight on Jupiter = 1,885.5 N (compared to 735 N on Earth).',
        tips: 'Mass of the astronaut ($75\\text{ kg}$) remains identical on Earth, Moon, and Jupiter; only weight changes because local $g$ changes!'
      }
    ],
    quickRevisionPoints: [
      'Gravitational force is always attractive, never repulsive.',
      '$G$ is a scalar constant with value $6.67 \\times 10^{-11} \\text{ N}\\cdot\\text{m}^2/\\text{kg}^2$; $g$ is a vector variable with average value $9.8 \\text{ m/s}^2$.',
      'Value of $g$ is maximum at the poles ($9.83 \\text{ m/s}^2$) and minimum at the equator ($9.78 \\text{ m/s}^2$).',
      'If Earth were compressed to half its radius without losing mass, $g$ would become $4$ times higher ($2^2 = 4$).',
      'A feather and a coin dropped in a vacuum tube fall with the exact same speed and reach the bottom together.'
    ],
    commonMistakesToAvoid: [
      {
        mistake: 'Confusing capital G (Universal Constant) with small g (Acceleration due to gravity).',
        correction: '$G$ is constant everywhere ($6.67 \\times 10^{-11}$), whereas $g$ changes from place to place ($9.8 \\text{ m/s}^2$ on Earth, $1.63 \\text{ m/s}^2$ on Moon).',
        why: '$G$ is the constant of proportionality in Newton’s law, while $g$ is local acceleration.'
      }
    ],
    keyGlossary: [
      { term: 'Free Fall', definition: 'The motion of a falling object where the only force acting upon it is gravity, with no opposing friction or drag.' },
      { term: 'Weight', definition: 'The downward force exerted on an object by the gravity of a planet, measured in Newtons ($W = mg$).' }
    ],
    sourceReferences: [
      {
        name: 'CDC Nepal Secondary Science & Technology Grade 10 Textbook (2079/2080)',
        url: 'https://moecdc.gov.np/',
        publisher: 'Government of Nepal, Ministry of Education, Science and Technology',
        retrievedAt: '2026-10-23',
        license: 'public_curriculum',
        notes: 'Chapter 1: Force and Motion curriculum reference.'
      }
    ],
    status: 'verified',
    version: 1,
    author: 'NEB Notes Science Faculty',
    verifiedBy: 'S. K. Poudel, SEE Science Specialist',
    lastUpdated: '2026-10-23',
    readTimeMinutes: 15,
  }
];
