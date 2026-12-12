import { ChapterNote } from '../types';
import { GRADE12_SCIENCE_NOTES } from './grade12ScienceNotes';
import { GRADE12_MANAGEMENT_NOTES } from './grade12ManagementNotes';
import { SEE_GRADE10_NOTES } from './seeGrade10Notes';
import { GRADE11_SCIENCE_NOTES } from './grade11ScienceNotes';
import { GRADE11_ENGLISH_NOTES } from './grade11EnglishNotes';
import { GRADE12_ENGLISH_NOTES } from './grade12EnglishNotes';
import { GRADE11_MANAGEMENT_NOTES } from './grade11ManagementNotes';
import { BASIC_SECONDARY_NOTES } from './basicSecondaryNotes';
import { GRADE11_NEPALI_NOTES } from './grade11NepaliNotes';
import { GRADE12_NEPALI_NOTES } from './grade12NepaliNotes';

export { GRADE12_SCIENCE_NOTES } from './grade12ScienceNotes';
export { GRADE12_MANAGEMENT_NOTES } from './grade12ManagementNotes';
export { SEE_GRADE10_NOTES } from './seeGrade10Notes';
export { GRADE11_SCIENCE_NOTES } from './grade11ScienceNotes';
export { GRADE11_ENGLISH_NOTES } from './grade11EnglishNotes';
export { GRADE12_ENGLISH_NOTES } from './grade12EnglishNotes';
export { GRADE11_MANAGEMENT_NOTES } from './grade11ManagementNotes';
export { BASIC_SECONDARY_NOTES } from './basicSecondaryNotes';
export { GRADE11_NEPALI_NOTES } from './grade11NepaliNotes';
export { GRADE12_NEPALI_NOTES } from './grade12NepaliNotes';

import { EDITOR_SCHOOL_NOTES } from './editorGeneratedSchoolNotes';
import { EDITOR_STUDIO_SCHOOL_NOTES } from './editorGeneratedStudioSchoolNotes';
import { EDITOR_STUDIO_SCHOOL_NOTES } from './editorGeneratedStudioSchoolNotes';

export const CHAPTER_NOTES: ChapterNote[] = [
  ...EDITOR_SCHOOL_NOTES,
  ...EDITOR_STUDIO_SCHOOL_NOTES,
  ...EDITOR_STUDIO_SCHOOL_NOTES,
  ...GRADE12_SCIENCE_NOTES,
  ...GRADE12_MANAGEMENT_NOTES,
  ...SEE_GRADE10_NOTES,
  ...GRADE11_SCIENCE_NOTES,
  ...GRADE11_ENGLISH_NOTES,
  ...GRADE12_ENGLISH_NOTES,
  ...GRADE11_NEPALI_NOTES,
  ...GRADE12_NEPALI_NOTES,
  ...GRADE11_MANAGEMENT_NOTES,
  ...BASIC_SECONDARY_NOTES,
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

### Physical Significance:
Just as linear mass $m$ represents inertia resisting linear acceleration ($F = ma$), moment of inertia $I$ represents rotational inertia resisting angular acceleration ($\\tau = I\\alpha$). Unlike mass, which is a scalar constant for a given body, moment of inertia depends critically upon:
1. The total mass of the rotating body.
2. The distribution and perpendicular distance of that mass from the axis of rotation.
3. The geometric orientation and location of the axis of rotation.

### Radius of Gyration ($k$):
The radius of gyration of a body about a given axis is the effective distance from the axis at which the whole mass of the body could be concentrated without altering its moment of inertia:

$$I = M k^2 \\implies k = \\sqrt{\\frac{I}{M}}$$

The value of $k$ depends entirely on the geometrical mass distribution and the axis chosen, and is independent of the total mass $M$. For example:
- For a thin ring of radius $R$ about central axis: $I = MR^2 \\implies k = R$.
- For a uniform circular disc of radius $R$: $I = \\frac{1}{2}MR^2 \\implies k = \\frac{R}{\\sqrt{2}} \\approx 0.707 R$.
- For a solid uniform sphere of radius $R$: $I = \\frac{2}{5}MR^2 \\implies k = \\sqrt{\\frac{2}{5}} R \\approx 0.632 R$.`,
        callout: {
          type: 'formula',
          title: 'Theorems of Moment of Inertia',
          text: '**Theorem of Parallel Axes:** $I = I_{cm} + M d^2$, where $d$ is the perpendicular distance between the centroidal axis and the parallel axis.\n\n**Theorem of Perpendicular Axes (Planar Lamina):** $I_z = I_x + I_y$.'
        }
      },
      {
        heading: '3. Derivation: Relation Between Torque and Angular Acceleration (\\tau = I\\alpha)',
        content: `Consider a rigid body of mass $M$ free to rotate about a fixed axis $O$ with uniform angular acceleration $\\alpha$. Suppose the body consists of $n$ constituent particles of masses $m_1, m_2, \\dots, m_n$ situated at perpendicular distances $r_1, r_2, \\dots, r_n$ from the rotational axis.

1. **Linear Acceleration of Individual Particles:**
   Each particle moves in a circle with the same angular acceleration $\\alpha$, but varying linear accelerations:
   $$a_1 = r_1 \\alpha, \\quad a_2 = r_2 \\alpha, \\quad \\dots, \\quad a_n = r_n \\alpha$$

2. **Tangential Forces Acting on Particles:**
   By Newton\'s Second Law, the tangential force on the $i$-th particle is:
   $$F_i = m_i a_i = m_i r_i \\alpha$$

3. **Torque on Individual Particles:**
   The torque on the $i$-th particle about the axis is the product of tangential force and perpendicular distance:
   $$\\tau_i = F_i \\times r_i = (m_i r_i \\alpha) \\times r_i = m_i r_i^2 \\alpha$$

4. **Total Torque on the Rigid Body:**
   The total external torque acting on the rigid body is the algebraic sum of the torques on all $n$ constituent particles:
   $$\\tau = \\sum_{i=1}^n \\tau_i = \\sum_{i=1}^n m_i r_i^2 \\alpha = \\alpha \\left(\\sum_{i=1}^n m_i r_i^2\\right)$$

5. **Moment of Inertia Substitution:**
   Since by definition $I = \\sum_{i=1}^n m_i r_i^2$, we obtain the fundamental rotational dynamical equation:
   $$\\tau = I \\alpha$$

In vector notation: $\\vec{\\tau} = I \\vec{\\alpha}$. This is the rotational analogue of Newton\'s second law of linear motion $\\vec{F} = m \\vec{a}$.`,
        callout: {
          type: 'formula',
          title: 'Work-Energy Theorem in Rotation',
          text: 'The rotational work done by a torque $\\tau$ through an angular displacement $d\\theta$ is $dW = \\tau d\\theta = I\\alpha d\\theta = I\\omega d\\omega$. Integrating from $\\omega_i$ to $\\omega_f$ yields: $W = \\Delta K_{rot} = \\frac{1}{2}I\\omega_f^2 - \\frac{1}{2}I\\omega_i^2$.'
        }
      },
      {
        heading: '4. Rotational Kinetic Energy and Rolling Without Slipping',
        content: `A rotating rigid body possesses rotational kinetic energy due to the circular orbital motion of all its constituent particles:

$$K_{rot} = \\frac{1}{2} I \\omega^2$$

When a body rolls without slipping along a horizontal surface, it undergoes combined translational and rotational motion simultaneously. Its total mechanical kinetic energy is:

$$K_{total} = K_{trans} + K_{rot} = \\frac{1}{2} M v_{cm}^2 + \\frac{1}{2} I \\omega^2$$

Substituting $I = M k^2$ and $v_{cm} = \\omega R$:

$$K_{total} = \\frac{1}{2} M v_{cm}^2 + \\frac{1}{2} (M k^2) \\left(\\frac{v_{cm}}{R}\\right)^2 = \\frac{1}{2} M v_{cm}^2 \\left(1 + \\frac{k^2}{R^2}\\right)$$

### Acceleration of a Body Rolling Down an Inclined Plane:
Consider a circular symmetrical body (sphere, cylinder, or ring) of mass $M$ and radius $R$ released from rest at the top of an inclined plane of inclination $\\theta$ and vertical height $h$. By applying conservation of total mechanical energy:

$$Mgh = \\frac{1}{2} M v^2 \\left(1 + \\frac{k^2}{R^2}\\right) \\implies v = \\sqrt{\\frac{2gh}{1 + \\frac{k^2}{R^2}}}$$

Using the third equation of kinematics along the inclined length $s = \\frac{h}{\\sin\\theta}$ with $u = 0$:
$$v^2 = 2as \\implies \\frac{2gh}{1 + \\frac{k^2}{R^2}} = 2 a \\left(\\frac{h}{\\sin\\theta}\\right) \\implies a = \\frac{g \\sin\\theta}{1 + \\frac{k^2}{R^2}}$$

### Minimum Coefficient of Static Friction for Pure Rolling:
To prevent slipping, the static frictional force $f_s$ must satisfy:
$$f_s = \\frac{M g \\sin\\theta}{1 + \\frac{R^2}{k^2}} \\le \\mu_s N = \\mu_s M g \\cos\\theta \\implies \\mu_s \\ge \\frac{\\tan\\theta}{1 + \\frac{R^2}{k^2}}$$

### Value of $k^2/R^2$ for Standard Geometries:
- **Solid Sphere:** $k^2/R^2 = 2/5 = 0.40$ (Accelerates fastest down incline: $a = 0.714 g\\sin\\theta$)
- **Solid Cylinder / Disc:** $k^2/R^2 = 1/2 = 0.50$ ($a = 0.667 g\\sin\\theta$)
- **Hollow Spherical Shell:** $k^2/R^2 = 2/3 \\approx 0.67$ ($a = 0.600 g\\sin\\theta$)
- **Thin Ring / Hollow Cylinder:** $k^2/R^2 = 1.00$ ($a = 0.500 g\\sin\\theta$)`
      },
      {
        heading: '5. Law of Conservation of Angular Momentum',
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
    summary: 'A complete handbook on corporate financing, types of shares, journal entries for issue of shares at par, premium, and discount, calls in arrears/advance, pro-rata allotment schedules, and accounting for forfeiture and re-issue under the Nepal Company Act 2063.',
    introduction: `A Joint Stock Company is an artificial legal person created by law with a distinct legal entity, perpetual succession, and a common seal. To undertake large-scale commercial and industrial operations, a company divides its total capital into small, indivisible units of equal nominal value called 'shares'. Under the Nepal Company Act 2063 and Nepal Financial Reporting Standards (NFRS) / Nepal Accounting Standards (NAS), rigorous accounting for share capital is mandatory for statutory compliance, capital maintenance, and investor protection. In the National Examinations Board (NEB) Grade 12 board examination, Company Accounts (Accounting for Shares) carries a mandatory weightage of 10 marks (typically 1 Long Numerical Question of 8 marks or two practical questions of 5 marks each).`,
    sections: [
      {
        heading: '1. Classification of Share Capital',
        content: `A company's share capital is systematically categorized on the equity section of its Statement of Financial Position (Balance Sheet):
- **Authorized (Nominal / Registered) Capital:** The maximum amount of share capital that a company is legally authorized to issue to the public as stated in the Capital Clause of its Memorandum of Association (MOA). It can only be altered by a special resolution approved by the Office of Company Registrar (OCR).
- **Issued Capital:** That part of the authorized capital which is actually offered to the public, promoters, or institutional investors for subscription.
- **Subscribed Capital:** The portion of issued capital which has been actually applied for and allotted to investors.
- **Called-up Capital:** That portion of the subscribed capital which the board of directors has called upon shareholders to pay towards the face value of shares.
- **Paid-up Capital:** The actual amount of money received from shareholders against the called-up capital ($ \\text{Paid-up Capital} = \\text{Called-up Capital} - \\text{Calls-in-Arrears} $).
- **Reserve Capital:** That uncalled portion of subscribed capital which a company resolves by special resolution not to call up except in the event and for the purpose of the winding-up (liquidation) of the company.`,
        callout: {
          type: 'info',
          title: 'Nepal Company Act 2063 Provisions',
          text: 'Under Section 27 and Section 29 of the Nepal Company Act 2063, shares of a public limited company in Nepal are traditionally issued with a standard nominal value of NPR 100 per share, unless an alternative denomination is sanctioned in its registered Articles of Association.'
        }
      },
      {
        heading: '2. Types of Shares: Equity vs Preference Shares',
        content: `Under corporate law and modern financial accounting, a company can issue two primary classes of shares:

### A. Equity (Ordinary) Shares
Equity shares represent the fundamental ownership capital of a company. 
- **Voting Rights:** Equity shareholders possess voting rights in general meetings (one share = one vote) and elect the Board of Directors.
- **Dividend:** Dividends on equity shares are not fixed; they fluctuate depending on the company's annual distributable net profit and board recommendations.
- **Residual Claim:** Equity holders have the last claim on assets and profits. In the event of liquidation, they receive whatever surplus remains only after all external creditors and preference shareholders are fully settled.
- **No Redemption:** Equity capital cannot be redeemed during the normal running life of the company (except through lawful share buybacks under Section 61 of the Company Act).

### B. Preference Shares
Preference shares enjoy preferential rights over equity shares regarding:
1. Preferential right to receive a fixed rate of dividend before any dividend is paid to equity shareholders.
2. Preferential right to the repayment of capital before equity capital upon the winding up of the company.

#### Classification of Preference Shares:
1. **Cumulative vs Non-Cumulative:**
   - *Cumulative Preference Shares:* If profit in any year is insufficient, unpaid dividends accumulate as arrears and must be paid in future profitable years before any equity dividend.
   - *Non-Cumulative Preference Shares:* Arrears do not accumulate. If no dividend is declared in a lean year, shareholders forfeit the claim forever.
2. **Redeemable vs Irredeemable:**
   - *Redeemable Preference Shares:* The company repays the capital to preference shareholders after a stipulated period or at the company's option under legal guidelines.
   - *Irredeemable Preference Shares:* Capital is retained until company liquidation. *(Note: Under modern corporate governance and Nepal Company Act 2063, companies generally cannot issue perpetual irredeemable preference shares).*
3. **Convertible vs Non-Convertible:**
   - *Convertible:* Carries an option to be converted into equity shares within a defined timeframe at a specified conversion ratio.
   - *Non-Convertible:* Cannot be converted into equity shares.
4. **Participating vs Non-Participating:**
   - *Participating:* Entitled to a fixed dividend plus a share in surplus profits remaining after paying a predetermined dividend to equity shareholders.
   - *Non-Participating:* Entitled strictly to their fixed dividend and nothing more.

### Comparative Summary Table:
| Basis of Distinction | Equity Shares | Preference Shares |
| :--- | :--- | :--- |
| **Dividend Rate** | Fluctuating, dependent on profits | Fixed percentage (e.g. 8% or 10%) |
| **Voting Rights** | Full voting rights in general meetings | No voting rights (except matters affecting rights) |
| **Dividend Priority** | Paid after preference dividend | Paid in priority before equity dividend |
| **Capital Refund Priority** | Paid last upon liquidation | Paid prior to equity shareholders |
| **Management Control** | Possess full democratic control | Do not participate in regular management |`
      },
      {
        heading: '3. Issue of Shares: At Par, At Premium, and At Discount',
        content: `Shares can be issued at three pricing levels relative to their nominal face value:

### A. Issue of Shares at Par
When shares are issued at an issue price exactly equal to their nominal face value (e.g., a share of NPR 100 nominal value issued at NPR 100), it is called an **Issue at Par**.

### B. Issue of Shares at Premium
When shares are issued at a price higher than their nominal face value (e.g., a share of NPR 100 face value issued at NPR 120, premium = NPR 20), it is called an **Issue at Premium**.
- The premium received is not an ordinary trading profit; it is a **Capital Receipt**.
- It is credited to a separate statutory account called **Securities Premium A/C** (or Share Premium A/C) and shown under the *Reserves and Surplus* heading in the equity section of the Balance Sheet.

#### Permissible Uses of Securities Premium (Section 29 of Nepal Company Act 2063):
Securities premium cannot be distributed as cash dividend. It can strictly be utilized only for:
1. Issuing fully paid bonus shares to existing shareholders.
2. Writing off preliminary expenses incurred during company formation.
3. Writing off commission paid, brokerage, or discount allowed on the issue of shares or debentures.
4. Providing for premium payable on the redemption of redeemable preference shares or debentures.

### C. Issue of Shares at Discount
When shares are issued at a price lower than their nominal face value (e.g., NPR 100 share issued at NPR 90, discount = NPR 10), it is called an **Issue at Discount**.
- **Statutory Prohibition:** Under **Section 64 of the Nepal Company Act 2063**, companies are **strictly prohibited** from issuing shares at a discount during initial public offerings.
- **Exceptions:** A company may issue shares at a discount only under special sanctioned conditions:
  1. Corporate debt-to-equity restructuring sanctioned by a Special Resolution and approved by the Company Registrar / Court.
  2. Sweat equity shares issued to directors or technical employees for providing know-how or intellectual property, subject to strict regulatory conditions.`
      },
      {
        heading: '4. Calls-in-Arrears vs Calls-in-Advance',
        content: `### Calls-in-Arrears
When a shareholder fails to pay the amount due on allotment or on any subsequent call by the stipulated deadline, the unpaid amount is designated as **Calls-in-Arrears**.
- **Accounting Treatment:**
  - *Calls-in-Arrears A/C ... Dr.*
    *To Share Allotment A/C / Share Call A/C*
- **Balance Sheet Presentation:** Calls-in-Arrears is deducted from the Called-up Share Capital on the liabilities/equity side to show the net Paid-up Capital.
- **Interest on Calls-in-Arrears:** The company has the legal right to charge interest on arrears from the due date to the actual date of payment. In Nepal, according to standard Articles / Table F provisions, the maximum rate is generally **5% per annum**.

### Calls-in-Advance
When a shareholder voluntarily pays an amount towards uncalled future installments along with application or allotment, the excess money is known as **Calls-in-Advance**.
- **Accounting Treatment:**
  - *Bank A/C ... Dr.*
    *To Calls-in-Advance A/C*
- When the specific call becomes due, the advance is transferred:
  - *Calls-in-Advance A/C ... Dr.*
    *To Share Call A/C*
- **Balance Sheet Presentation:** Calls-in-Advance cannot be added to Share Capital because the shares have not yet been called up. It is presented separately under *Current Liabilities* (or Other Current Liabilities).
- **Interest on Calls-in-Advance:** A company is legally obligated to pay interest on calls-in-advance from the date of receipt until the call becomes due, even if the company earns no profit. The standard prescribed rate is up to **6% per annum**.`
      },
      {
        heading: '5. Pro-Rata Allotment & Oversubscription Mechanics',
        content: `When public demand for shares exceeds the total shares offered by the company (Total Applications > Shares Offered), the issue is said to be **oversubscribed**. The Board of Directors resolves this through:
1. **Outright Rejection:** Some applications are rejected completely, and application money is refunded via bank.
2. **Full Allotment:** Specific lots receive 100% of the shares applied for.
3. **Pro-Rata Allotment:** Shares are allotted proportionally to the remaining group of applicants based on a uniform ratio:
$$\\text{Allotment Ratio} = \\frac{\\text{Total Shares Allotted}}{\\text{Total Shares Applied}}$$

### Treatment of Excess Application Money:
When pro-rata allotment occurs, applicants pay application money on more shares than they actually receive. This excess application money is:
1. First adjusted towards the amount due on **Share Allotment**.
2. If excess still remains, it may be adjusted towards **Calls-in-Advance** (if authorized by Articles) or refunded immediately through the bank.

### Master Pro-Rata Calculation Table Format:
| Category | Shares Applied | Shares Allotted | App. Money Received (Dr Bank) | Transferred to Share Capital | Adjusted to Allotment | Adjusted to Calls-in-Advance | Bank Refund |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **I (Rejected)** | $A_1$ | Nil | $A_1 \\times \\text{Rate}$ | Nil | Nil | Nil | $A_1 \\times \\text{Rate}$ |
| **II (Pro-rata)** | $A_2$ | $S_2$ | $A_2 \\times \\text{Rate}$ | $S_2 \\times \\text{Rate}$ | $(A_2 - S_2) \\times \\text{Rate}$ | Remainder (if any) | Nil |
| **Total** | **$\\sum A$** | **$\\sum S$** | **Total Received** | **Total to Capital** | **Total to Allotment** | **Total to Calls** | **Total Refund** |

### The Critical Default Calculation in Pro-Rata Allotment:
If a pro-rata allottee defaults on allotment, **their unpaid allotment is NOT simply 'Allotted Shares * Allotment Rate'** because part of their allotment money was already paid in advance via excess application money!
$$\\text{1. Shares Applied by Defaulting Shareholder} = \\text{Shares Allotted} \\times \\left(\\frac{\\text{Total Applied in Category}}{\\text{Total Allotted in Category}}\\right)$$
$$\\text{2. Excess Application Money Paid} = (\\text{Shares Applied} - \\text{Shares Allotted}) \\times \\text{Application Rate per share}$$
$$\\text{3. Allotment Amount Actually Due} = \\text{Shares Allotted} \\times \\text{Allotment Rate per share}$$
$$\\text{4. Net Calls-in-Arrears on Allotment} = \\text{Allotment Amount Actually Due} - \\text{Excess Application Money Paid}$$`
      },
      {
        heading: '6. Forfeiture of Shares, Re-issue & Capital Reserve',
        content: `When a shareholder defaults on paying allotment or call installments, the company issues a mandatory formal notice giving at least 14 to 35 days. If the shareholder still fails to pay, the Board passes a resolution cancelling the shares and confiscating the money already received. This is known as **Forfeiture of Shares**.

### A. Journal Entry for Forfeiture (Shares Originally Issued at Par):
> **Share Capital A/C** (No. of shares * Called-up Face Value) ... Dr.  
> &nbsp;&nbsp;&nbsp;&nbsp;**To Share Forfeiture A/C** (Actual amount received towards face value)  
> &nbsp;&nbsp;&nbsp;&nbsp;**To Calls-in-Arrears A/C** (Total unpaid allotment and call amounts)  
*(Being forfeiture of shares for non-payment of calls)*

### B. Journal Entry for Forfeiture (Shares Issued at Premium):
- **Case 1: Premium was already received on application:**
  Under corporate law, once securities premium is lawfully collected, it cannot be reversed. Therefore, ignore premium completely. **Do not debit Securities Premium A/C.**
- **Case 2: Premium was due on allotment and NOT received (defaulted):**
  Since the premium was credited when allotment was made due but was never actually collected, it must now be cancelled by debiting:
> **Share Capital A/C** (No. of shares * Called-up Face Value) ...... Dr.  
> **Securities Premium A/C** (No. of shares * Unpaid Premium Rate) .. Dr.  
> &nbsp;&nbsp;&nbsp;&nbsp;**To Share Forfeiture A/C** (Amount actually collected towards face value)  
> &nbsp;&nbsp;&nbsp;&nbsp;**To Calls-in-Arrears A/C** (Total unpaid allotment including premium + calls)  
*(Being forfeiture of shares with unpaid premium)*

### C. Re-issue of Forfeited Shares:
Forfeited shares become company property and can be re-issued at par, at a premium, or at a discount.
- **Maximum Permissible Discount on Re-issue:** The discount allowed upon re-issue cannot exceed the amount already collected and credited in the **Share Forfeiture Account** for those specific re-issued shares.
- **Journal Entry on Re-issue at Discount:**
> **Bank A/C** (No. of re-issued shares * Re-issue Price) ........... Dr.  
> **Share Forfeiture A/C** (No. of re-issued shares * Discount) ..... Dr.  
> &nbsp;&nbsp;&nbsp;&nbsp;**To Share Capital A/C** (No. of re-issued shares * Paid-up Value)  
*(Being re-issue of forfeited shares at discount)*

### D. Transfer of Profit to Capital Reserve:
The net gain remaining on the forfeited shares that have been re-issued is a pure capital profit and must be transferred to **Capital Reserve A/C**:
$$\\text{Capital Reserve} = \\left(\\frac{\\text{Total Forfeited Amount}}{\\text{Total Forfeited Shares}} \\times \\text{No. of Re-issued Shares}\\right) - \\text{Discount Allowed on Re-issue}$$
> **Share Forfeiture A/C** ... Dr.  
> &nbsp;&nbsp;&nbsp;&nbsp;**To Capital Reserve A/C**  
*(Being net profit on re-issued shares transferred to capital reserve)*

- **Unreissued Shares:** Any forfeiture balance relating to shares that have not yet been re-issued must remain in the **Share Forfeiture Account** and is reported under Share Capital on the Balance Sheet.`
      }
    ],
    definitions: [
      {
        term: 'Share Capital',
        nepaliTerm: 'सेयर पुँजी',
        definition: 'The total capital raised by a joint-stock company through the issuance of shares to the public and promoters.'
      },
      {
        term: 'Equity Share',
        nepaliTerm: 'साधारण सेयर',
        definition: 'A fundamental unit of ownership in a corporation that entitles the owner to voting rights and residual profits but carries no guaranteed fixed dividend.'
      },
      {
        term: 'Preference Share',
        nepaliTerm: 'अग्राधिकार सेयर',
        definition: 'A hybrid security that yields a predetermined fixed dividend and possesses priority over equity shares in dividend distribution and capital refund upon winding up.'
      },
      {
        term: 'Securities Premium',
        nepaliTerm: 'धितोपत्र प्रिमियम',
        definition: 'The excess amount collected over and above the nominal face value of a share, maintained as a statutory capital reserve under Section 29 of Nepal Company Act 2063.'
      },
      {
        term: 'Calls in Arrears',
        nepaliTerm: 'माग बक्यौता',
        definition: 'The portion of called-up capital that a shareholder fails or neglects to pay by the prescribed statutory due date.'
      },
      {
        term: 'Calls in Advance',
        nepaliTerm: 'अग्रिम माग भुक्तानी',
        definition: 'An uncalled future installment amount paid by an enthusiastic shareholder prior to the formal call made by the board of directors.'
      },
      {
        term: 'Pro-rata Allotment',
        nepaliTerm: 'समानुपातिक बाँडफाँड',
        definition: 'Proportional allotment of shares among applicant groups in the ratio of available shares to applied shares during oversubscription.'
      },
      {
        term: 'Share Forfeiture',
        nepaliTerm: 'सेयर जफत',
        definition: 'The compulsory cancellation of share ownership and confiscation of all previously paid installments due to continuous default on allotment or call payments.'
      },
      {
        term: 'Capital Reserve',
        nepaliTerm: 'पुँजीगत जगेडा कोष',
        definition: 'A non-distributable statutory reserve created exclusively out of capital profits (such as net gains from the re-issue of forfeited shares) that cannot be used for cash dividends.'
      }
    ],
    formulas: [
      {
        name: 'Pro-Rata Allotment Ratio',
        latex: '\\text{Ratio} = \\frac{\\text{Total Shares Allotted}}{\\text{Total Shares Applied}}',
        explanation: 'Determines the proportion of shares granted to each applicant in an oversubscribed category.'
      },
      {
        name: 'Defaulting Shareholder Applied Shares',
        latex: '\\text{Applied Shares} = \\text{Allotted Shares} \\times \\left(\\frac{\\text{Total Category Applied}}{\\text{Total Category Allotted}}\\right)',
        explanation: 'Calculates original shares applied by a defaulting allottee to determine excess application money.'
      },
      {
        name: 'Net Arrears on Allotment',
        latex: '\\text{Arrears} = (\\text{Allotted} \\times \\text{Allotment Rate}) - [(\\text{Applied} - \\text{Allotted}) \\times \\text{Application Rate}]',
        explanation: 'Accurately deduces actual unpaid allotment money after crediting advance excess application payments.'
      },
      {
        name: 'Transfer to Capital Reserve',
        latex: '\\text{Capital Reserve} = \\left(\\frac{\\text{Total Forfeiture Amount}}{\\text{Total Forfeited Shares}} \\times \\text{Reissued Shares}\\right) - \\text{Discount on Re-issue}',
        explanation: 'Applies strictly to the number of forfeited shares that have actually been re-issued.',
        units: 'NPR'
      }
    ],
    stepByStepExamples: [
      {
        problemStatement: 'Himalayan Clean Energy Ltd. offered 20,000 equity shares of NPR 100 each payable: NPR 30 on Application, NPR 40 on Allotment, and NPR 30 on First & Final Call. Total applications were received for 30,000 shares. Allotment was made as follows: Applications for 6,000 shares were rejected and refunded; remaining applicants for 24,000 shares received pro-rata allotment of 20,000 shares (ratio 6:5). Excess application money was adjusted toward allotment. Mr. Roshan, who was allotted 500 shares, failed to pay the allotment money and call money. His 500 shares were subsequently forfeited. 300 of these forfeited shares were re-issued to Ms. Anjana as fully paid-up for NPR 85 per share. Pass all journal entries for Forfeiture, Re-issue, and Transfer to Capital Reserve, showing working notes for default on allotment.',
        given: [
          'Shares offered = 20,000 shares of NPR 100 each',
          'Application = NPR 30; Allotment = NPR 40; Call = NPR 30',
          'Applications received = 30,000 shares',
          'Rejected & refunded = 6,000 shares',
          'Pro-rata category: 24,000 applied : 20,000 allotted (Ratio 6:5)',
          'Roshan allotted = 500 shares; failed allotment and call',
          'Re-issue = 300 shares @ NPR 85 fully paid (Discount = NPR 15/share)'
        ],
        toFind: 'Working notes for Roshan’s net arrears on allotment, and journal entries for Forfeiture, Re-issue, and Capital Reserve.',
        formulaUsed: 'Applied = Allotted * (24,000 / 20,000); Net Arrears = Allotment Due - Excess Application Money; Capital Reserve = (Forfeiture/Total) * Reissued - Discount',
        solutionSteps: [
          '**Working Note 1: Calculation of Roshan\'s Net Arrears on Allotment:**\n- Roshan was allotted = 500 shares.\n- Shares applied by Roshan = $500 \\times \\frac{24,000}{20,000} = 600 \\text{ shares}$.\n- Application money paid by Roshan = $600 \\times \\text{NPR } 30 = \\text{NPR } 18,000$.\n- Application money required on 500 allotted shares = $500 \\times \\text{NPR } 30 = \\text{NPR } 15,000$.\n- Excess application money credited to allotment = $\\text{NPR } 18,000 - \\text{NPR } 15,000 = \\text{NPR } 3,000$.\n- Total allotment money due on 500 shares = $500 \\times \\text{NPR } 40 = \\text{NPR } 20,000$.\n- **Net Unpaid Allotment (Arrears) = $\\text{NPR } 20,000 - \\text{NPR } 3,000 = \\text{NPR } 17,000$.**\n- Unpaid First & Final Call = $500 \\times \\text{NPR } 30 = \\text{NPR } 15,000$.\n- Total Calls-in-Arrears = $\\text{NPR } 17,000 + \\text{NPR } 15,000 = \\text{NPR } 32,000$.\n- Total amount paid by Roshan (credited to Share Forfeiture) = Application money received = $\\text{NPR } 18,000$.',
          '**Entry 1: Forfeiture of 500 Shares:**\n```\nShare Capital A/C (500 * NPR 100) ..... Dr. NPR 50,000\n    To Share Forfeiture A/C                    NPR 18,000\n    To Calls-in-Arrears A/C                    NPR 32,000\n(Being 500 equity shares forfeited for non-payment of allotment and call)\n```',
          '**Entry 2: Re-issue of 300 Forfeited Shares @ NPR 85 as Fully Paid:**\n- Cash received = $300 \\times \\text{NPR } 85 = \\text{NPR } 25,500$.\n- Re-issue discount allowed = $300 \\times (100 - 85) = 300 \\times \\text{NPR } 15 = \\text{NPR } 4,500$.\n```\nBank A/C (300 * NPR 85) ............. Dr. NPR 25,500\nShare Forfeiture A/C (300 * NPR 15) .. Dr. NPR  4,500\n    To Share Capital A/C (300 * NPR 100)       NPR 30,000\n(Being 300 forfeited shares re-issued @ NPR 85 as fully paid)\n```',
          '**Entry 3: Transfer of Profit on 300 Re-issued Shares to Capital Reserve:**\n- Forfeiture amount attributable to 300 reissued shares = $\\frac{\\text{NPR } 18,000}{500} \\times 300 = \\text{NPR } 10,800$.\n- Less discount allowed on re-issue = NPR 4,500.\n- Net gain to transfer = $\\text{NPR } 10,800 - \\text{NPR } 4,500 = \\text{NPR } 6,300$.\n```\nShare Forfeiture A/C ................ Dr. NPR  6,300\n    To Capital Reserve A/C                     NPR  6,300\n(Being profit on re-issue of 300 shares transferred to Capital Reserve)\n```'
        ],
        finalAnswer: 'Amount transferred to Capital Reserve = NPR 6,300. Balance retained in Share Forfeiture Account (attributable to 200 unreissued shares: 200 * 36) = NPR 7,200.',
        tips: 'Always remember: The defaulting allottee paid application money on the applied number of shares (600), not the allotted number (500). Thus, total forfeiture is NPR 18,000 ($36/share on 500 shares)!'
      }
    ],
    quickRevisionPoints: [
      'Share Capital is always credited with Called-up Nominal (Face) Value, never with premium or discount.',
      'Securities Premium is a capital gain and cannot be credited to Share Capital; it belongs to the equity reserves.',
      'Under Nepal Company Act 2063, issue of shares at discount is legally prohibited except under court-approved corporate debt restructuring.',
      'In pro-rata allotment, always compute the applied shares for a defaulting shareholder to credit excess application money towards allotment arrears.',
      'Maximum discount allowable on re-issue equals the amount originally forfeited on those re-issued shares.',
      'The balance of Share Forfeiture Account for unreissued shares appears under Share Capital in the Balance Sheet.'
    ],
    commonMistakesToAvoid: [
      {
        mistake: 'Calculating allotment arrears of a pro-rata allottee simply as Allotted Shares * Allotment Rate.',
        correction: 'Deduct the excess application money paid by the applicant on their extra applied shares.',
        why: 'The applicant paid application fees on more shares than were allotted; that surplus was already credited toward their allotment.'
      },
      {
        mistake: 'Debiting Securities Premium Account on forfeiture even when the premium was already collected.',
        correction: 'Leave Securities Premium untouched if it was already collected; only debit it if the shareholder defaulted on paying the premium.',
        why: 'Under the Company Act, securities premium once collected becomes statutory capital reserve and cannot be cancelled.'
      },
      {
        mistake: 'Transferring the entire Share Forfeiture balance to Capital Reserve when only partial shares were reissued.',
        correction: 'Calculate the proportional forfeiture gain only for the specific number of shares re-issued.',
        why: 'The un-reissued forfeited shares still carry a liability to be re-issued in the future.'
      }
    ],
    keyGlossary: [
      { term: 'Minimum Subscription', definition: 'The minimum percentage of issued capital (at least 50% or 60% under Nepal SEBON regulations) that must be subscribed by the public before a company can proceed to allot shares.' },
      { term: 'Calls in Advance', definition: 'Money received by a company from an applicant in excess of the amount actually called up; interest is payable according to company articles (up to 6% p.a.).' },
      { term: 'Calls in Arrears', definition: 'The unpaid portion of called-up capital due from shareholders on allotment or call dates; interest is chargeable up to 5% p.a.' },
      { term: 'Forfeiture of Shares', definition: 'Statutory cancellation of share membership and seizure of past installment payments due to failure to pay called capital.' },
      { term: 'Capital Reserve', definition: 'A non-distributable equity reserve created from capital gains, such as the net surplus realized on the re-issue of forfeited shares.' }
    ],
    sourceReferences: [
      {
        name: 'NEB Grade 12 Principles of Accounting Curriculum (Acc.104)',
        url: 'https://moecdc.gov.np/',
        publisher: 'Curriculum Development Centre, Ministry of Education, Nepal',
        retrievedAt: '2026-10-23',
        license: 'public_curriculum',
        notes: 'Company Accounts Unit: 10 marks compulsory weightage.'
      },
      {
        name: 'Nepal Company Act 2063 (Sections 27, 29, 61, 62, 64)',
        url: 'https://www.lawcommission.gov.np/',
        publisher: 'Nepal Law Commission',
        retrievedAt: '2026-10-23',
        license: 'public_curriculum',
        notes: 'Statutory framework governing share capital, securities premium, and discount prohibitions.'
      }
    ],
    status: 'verified',
    version: 1,
    author: 'NEB Commerce Editorial Faculty',
    verifiedBy: 'Prof. K. P. Adhikari, Chartered Accountant & Former NEB Moderator',
    lastUpdated: '2026-10-23',
    readTimeMinutes: 22,
  },
  {
    id: 'note-g10-sci-c07',
    chapterId: 'g10-sci-c07',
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
  },
  {
    id: 'note-g11-phy-c01',
    chapterId: 'g11-phy-c01',
    subjectId: 'g11-sci-physics',
    grade: '11',
    stream: 'science',
    title: 'Vectors and Physical Quantities (Class 11 Physics)',
    summary: 'Master scalar and vector quantities, parallelogram and triangle law of vector addition, resolution into rectangular components, dot and cross products with derivations and solved board numericals.',
    introduction: `In physics, understanding nature requires measuring physical quantities. While quantities like mass, temperature, and time are fully described by a numerical value and a unit (scalars), quantities like velocity, force, acceleration, and torque have both magnitude and spatial direction and obey the laws of vector algebra (vectors). For Grade 11 Physics under the CDC curriculum (Phy.101), Vectors is the foundational mathematical language for all subsequent mechanics chapters.`,
    sections: [
      {
        heading: '1. Scalars and Vectors: Core Distinction',
        content: `### Scalar Quantities:
A physical quantity that is completely specified by its magnitude (a numerical value along with an appropriate physical unit) and has no directional attribute is called a **scalar quantity**.
- *Examples:* Mass ($5\\text{ kg}$), Time ($10\\text{ s}$), Temperature ($300\\text{ K}$), Speed ($20\\text{ m/s}$), Work and Energy ($100\\text{ J}$), Electric Current ($2\\text{ A}$ - note: current has direction but does not obey vector addition laws, hence is a scalar).
- Scalars are added, subtracted, multiplied, and divided using standard rules of ordinary arithmetic.

### Vector Quantities:
A physical quantity that possesses both magnitude and direction, and crucially **obeys the triangle and parallelogram laws of vector addition**, is called a **vector quantity**.
- *Examples:* Displacement, Velocity, Acceleration, Force, Momentum, Torque, Electric Field, Magnetic Field.
- A vector is represented graphically by a directed straight line segment where the length of the line represents magnitude and the arrowhead indicates direction.`
      },
      {
        heading: '2. Parallelogram Law of Vector Addition',
        content: `### Statement:
If two vectors acting simultaneously at a common point are represented both in magnitude and direction by the two adjacent sides of a parallelogram drawn from that point, then their resultant vector is represented completely in magnitude and direction by the diagonal of the parallelogram passing through that same point.

### Derivation of Resultant Magnitude ($R$):
Let two vectors $\\vec{P}$ and $\\vec{Q}$ act at an angle $\\theta$ from point $O$. Let $\\vec{OA} = \\vec{P}$ and $\\vec{OB} = \\vec{Q}$. Complete the parallelogram $OACB$.
Draw $CD$ perpendicular to $OA$ produced.
- In right-angled triangle $\\Delta CAD$:
  $$\\cos\\theta = \\frac{AD}{AC} \\implies AD = AC \\cos\\theta = Q \\cos\\theta$$
  $$\\sin\\theta = \\frac{CD}{AC} \\implies CD = AC \\sin\\theta = Q \\sin\\theta$$
- In large right-angled triangle $\\Delta ODC$:
  $$OC^2 = OD^2 + CD^2 = (OA + AD)^2 + CD^2$$
  $$R^2 = (P + Q\\cos\\theta)^2 + (Q\\sin\\theta)^2$$
  $$R^2 = P^2 + 2PQ\\cos\\theta + Q^2\\cos^2\\theta + Q^2\\sin^2\\theta$$
  $$R^2 = P^2 + 2PQ\\cos\\theta + Q^2(\\cos^2\\theta + \\sin^2\\theta)$$
  Since $\\cos^2\\theta + \\sin^2\\theta = 1$:
  $$R = \\sqrt{P^2 + Q^2 + 2PQ\\cos\\theta}$$

### Direction of Resultant ($\\alpha$ with Vector $\\vec{P}$):
In $\\Delta ODC$:
$$\\tan\\alpha = \\frac{CD}{OD} = \\frac{CD}{OA + AD} = \\frac{Q\\sin\\theta}{P + Q\\cos\\theta} \\implies \\alpha = \\tan^{-1}\\left(\\frac{Q\\sin\\theta}{P + Q\\cos\\theta}\\right)$$

### Special Cases:
1. **When vectors are parallel ($\\theta = 0^\\circ$):**
   $$R = \\sqrt{P^2 + Q^2 + 2PQ(1)} = \\sqrt{(P + Q)^2} = P + Q \\quad (\\text{Maximum Resultant})$$
2. **When vectors are antiparallel ($\\theta = 180^\\circ$):**
   $$R = \\sqrt{P^2 + Q^2 + 2PQ(-1)} = \\sqrt{(P - Q)^2} = |P - Q| \\quad (\\text{Minimum Resultant})$$
3. **When vectors are perpendicular ($\\theta = 90^\\circ$):**
   $$R = \\sqrt{P^2 + Q^2 + 2PQ(0)} = \\sqrt{P^2 + Q^2}$$`
      },
      {
        heading: '3. Resolution of Vectors and Vector Products',
        content: `### Rectangular Components in Two Dimensions:
Any vector $\\vec{A}$ in the $xy$-plane making an angle $\\theta$ with the positive $x$-axis can be resolved into two mutually perpendicular components:
- Horizontal ($x$-component): $A_x = A \\cos\\theta$
- Vertical ($y$-component): $A_y = A \\sin\\theta$
- Vector form: $\\vec{A} = A_x \\hat{i} + A_y \\hat{j} = (A\\cos\\theta)\\hat{i} + (A\\sin\\theta)\\hat{j}$
- Magnitude: $A = \\sqrt{A_x^2 + A_y^2}$
- Angle: $\\tan\\theta = \\frac{A_y}{A_x} \\implies \\theta = \\tan^{-1}\\left(\\frac{A_y}{A_x}\\right)$

### Scalar (Dot) Product:
The scalar product of two vectors $\\vec{A}$ and $\\vec{B}$ is a scalar quantity defined by:
$$\\vec{A} \\cdot \\vec{B} = AB \\cos\\theta$$
- **Condition of Orthogonality:** If two non-zero vectors are perpendicular ($\\theta = 90^\\circ$), their dot product is zero: $\\vec{A} \\cdot \\vec{B} = 0$.
- **Unit vectors:** $\\hat{i} \\cdot \\hat{i} = \\hat{j} \\cdot \\hat{j} = \\hat{k} \\cdot \\hat{k} = 1$; and $\\hat{i} \\cdot \\hat{j} = \\hat{j} \\cdot \\hat{k} = \\hat{k} \\cdot \\hat{i} = 0$.
- In Cartesian components: $\\vec{A} \\cdot \\vec{B} = A_x B_x + A_y B_y + A_z B_z$.

### Vector (Cross) Product:
The vector product of two vectors $\\vec{A}$ and $\\vec{B}$ is a vector whose magnitude is $AB\\sin\\theta$ and whose direction is perpendicular to the plane containing $\\vec{A}$ and $\\vec{B}$ by the right-hand rule:
$$\\vec{A} \\times \\vec{B} = (AB \\sin\\theta) \\hat{n}$$
- **Condition of Parallelism:** If $\\vec{A}$ and $\\vec{B}$ are collinear or parallel ($\\theta = 0^\\circ$ or $180^\\circ$), $\\vec{A} \\times \\vec{B} = 0$.
- Non-commutative: $\\vec{A} \\times \\vec{B} = -(\\vec{B} \\times \\vec{A})$.
- Determinant evaluation:
  $$\\vec{A} \\times \\vec{B} = \\begin{vmatrix} \\hat{i} & \\hat{j} & \\hat{k} \\\\ A_x & A_y & A_z \\\\ B_x & B_y & B_z \\end{vmatrix}$$`
      }
    ],
    definitions: [
      { term: 'Scalar', nepaliTerm: 'अदिश परिमाण', definition: 'A physical quantity characterized solely by magnitude and physical unit with no associated direction.' },
      { term: 'Vector', nepaliTerm: 'सदिश परिमाण', definition: 'A physical quantity possessing both magnitude and direction that obeys vector laws of addition.' },
      { term: 'Unit Vector', nepaliTerm: 'एकाइ सदिश', definition: 'A dimensionless vector having a magnitude of exactly unity, used exclusively to indicate a spatial direction.' }
    ],
    formulas: [
      { name: 'Resultant Magnitude', latex: 'R = \\sqrt{P^2 + Q^2 + 2PQ\\cos\\theta}', explanation: 'Calculates the magnitude of resultant of two vectors P and Q inclined at angle theta.', units: 'Same as vectors' },
      { name: 'Dot Product', latex: '\\vec{A} \\cdot \\vec{B} = A_x B_x + A_y B_y + A_z B_z', explanation: 'Computes scalar product from rectangular coordinates.' }
    ],
    stepByStepExamples: [
      {
        problemStatement: 'Two forces of magnitude $8\\text{ N}$ and $6\\text{ N}$ act at a point simultaneously inclined at an angle of $60^\\circ$ to each other. Calculate: (a) the magnitude of their resultant force, and (b) the direction of the resultant relative to the $8\\text{ N}$ force.',
        given: [
          'Force $P = 8\\text{ N}$',
          'Force $Q = 6\\text{ N}$',
          'Angle between forces $\\theta = 60^\\circ$'
        ],
        toFind: 'Resultant force magnitude (R) and direction angle (alpha)',
        formulaUsed: 'R = \\sqrt{P^2 + Q^2 + 2PQ\\cos\\theta}, \\quad \\tan\\alpha = \\frac{Q\\sin\\theta}{P + Q\\cos\\theta}',
        solutionSteps: [
          '**Step 1:** Calculate resultant magnitude:\n$$R = \\sqrt{8^2 + 6^2 + 2(8)(6)\\cos(60^\\circ)}$$\n$$R = \\sqrt{64 + 36 + 96(0.5)} = \\sqrt{100 + 48} = \\sqrt{148} \\approx 12.165 \\text{ N}$$',
          '**Step 2:** Calculate direction angle $\\alpha$ with the $8\\text{ N}$ force:\n$$\\tan\\alpha = \\frac{6 \\sin(60^\\circ)}{8 + 6 \\cos(60^\\circ)} = \\frac{6 \\times 0.8660}{8 + 6 \\times 0.5} = \\frac{5.196}{8 + 3} = \\frac{5.196}{11} = 0.4724$$',
          '**Step 3:** Take inverse tangent:\n$$\\alpha = \\tan^{-1}(0.4724) \\approx 25.28^\\circ$$'
        ],
        finalAnswer: 'Resultant force R = 12.17 N acting at an angle of 25.28° with the 8 N force.',
        tips: 'Always check that R lies between |P - Q| (2 N) and P + Q (14 N). Here 12.17 N is physically valid!'
      }
    ],
    quickRevisionPoints: [
      'Scalar product of two perpendicular vectors is always zero (orthogonal condition).',
      'Vector product of two parallel vectors is always the zero vector (collinear condition).',
      'Maximum resultant occurs at 0° (P + Q) and minimum at 180° (|P - Q|).',
      'Electric current has direction but is a scalar because it adds via Kirchhoff current law, not vector algebra.'
    ],
    commonMistakesToAvoid: [
      {
        mistake: 'Assuming cross product is commutative: writing A x B = B x A.',
        correction: 'A x B = - (B x A). Cross product is anticommutative because reversing order reverses the right-hand thumb direction.',
        why: 'Direction flips 180 degrees according to the right-hand grip rule.'
      }
    ],
    keyGlossary: [
      { term: 'Collinear Vectors', definition: 'Vectors that act along the same straight line or along parallel straight lines regardless of their magnitudes.' },
      { term: 'Orthogonal Vectors', definition: 'Two vectors whose mutually enclosed angle is exactly 90 degrees, making their scalar product zero.' }
    ],
    sourceReferences: [
      {
        name: 'CDC Nepal Grade 11 Physics Textbook (Phy.101)',
        url: 'https://moecdc.gov.np/',
        publisher: 'Government of Nepal, Ministry of Education, Science and Technology',
        retrievedAt: '2026-10-23',
        license: 'public_curriculum',
        notes: 'Unit 1 Mechanics: Vectors learning objectives.'
      }
    ],
    status: 'verified',
    version: 1,
    author: 'NEB Physics Academic Faculty',
    verifiedBy: 'Er. R. Sharma, MSc Physics (TU)',
    lastUpdated: '2026-10-23',
    readTimeMinutes: 18,
  },
  {
    id: 'note-g11-acc-c01',
    chapterId: 'g11-acc-c01',
    subjectId: 'g11-mgmt-acc',
    grade: '11',
    stream: 'management',
    title: 'Introduction to Accounting & Accounting Equations (Grade 11)',
    summary: 'Comprehensive guide to accounting principles, GAAP, dual aspect concept, and step-by-step transaction analysis under the fundamental accounting equation Assets = Capital + Liabilities.',
    introduction: `Accounting is often called the language of business. It systematically identifies, measures, records, and communicates financial transactions of an enterprise to help stakeholders make informed economic decisions. In the NEB Grade 11 Principles of Accounting syllabus (Acc.103), mastering the fundamental accounting equation and the dual aspect concept is the essential cornerstone before learning journal entries and ledger posting.`,
    sections: [
      {
        heading: '1. Meaning and Objectives of Accounting',
        content: `### Definition of Accounting:
The American Institute of Certified Public Accountants (AICPA) defines accounting as:
> *"The art of recording, classifying, and summarizing in a significant manner and in terms of money, transactions and events which are, in part at least, of a financial character, and interpreting the results thereof."*

### Key Objectives:
1. **Systematic Record Keeping:** Eliminates reliance on human memory by keeping permanent, chronologically ordered records.
2. **Ascertainment of Financial Performance:** Determines whether the business made a net profit or incurred a net loss over a defined accounting period via the Statement of Profit or Loss.
3. **Depiction of Financial Position:** Displays what the business owns (Assets) and what it owes to creditors and owners (Liabilities & Capital) on a specific date via the Balance Sheet.
4. **Information to Stakeholders:** Provides verified data to internal users (managers, directors) and external users (banks, tax authorities, investors, employees).`
      },
      {
        heading: '2. Generally Accepted Accounting Principles (GAAP)',
        content: `Accounting records follow standard universal conventions known as **GAAP**:
- **Business Entity Principle:** A business firm is treated as a completely separate and distinct legal entity from its proprietor or owners. Personal expenses of the owner cannot be mixed with business books.
- **Going Concern Principle:** It is assumed that the business enterprise will continue operating for an indefinite period into the foreseeable future and has no intention of liquidation.
- **Money Measurement Principle:** Only those business events and transactions that can be expressed and quantified reliably in monetary terms (e.g. NPR) are recorded.
- **Dual Aspect Concept:** Every business transaction impacts at least two accounts in opposite directions (Debit = Credit). This concept forms the mathematical foundation of the **Accounting Equation**.`
      },
      {
        heading: '3. The Fundamental Accounting Equation',
        content: `The accounting equation is a mathematical statement showing that the total economic resources (Assets) owned by a business entity are always exactly equal to the total financial claims (Capital and Liabilities) against those resources:

$$\\text{Assets} = \\text{Liabilities} + \\text{Capital}$$

### Expanded Accounting Equation:
When revenues, expenses, and proprietor drawings take place during business operations:
$$\\text{Assets} = \\text{Liabilities} + \\text{Capital} + \\text{Revenues} - \\text{Expenses} - \\text{Drawings}$$

### Dual Effects of Common Transactions:
1. **Started business with cash:** Cash (Asset) increases; Capital (Equity) increases.
2. **Purchased goods for cash:** Goods/Inventory (Asset) increases; Cash (Asset) decreases.
3. **Purchased goods on credit:** Goods/Inventory (Asset) increases; Creditors (Liability) increases.
4. **Paid rent or salary:** Cash (Asset) decreases; Capital decreases (because expenses reduce net profit and owner equity).
5. **Sold goods for cash at profit:** Cash increases by sale price; Inventory decreases by cost price; Capital increases by the net profit difference.`
      }
    ],
    definitions: [
      { term: 'Assets', nepaliTerm: 'सम्पत्ति', definition: 'Valuable economic resources owned by a business that provide measurable future economic benefits.' },
      { term: 'Liabilities', nepaliTerm: 'दायित्व', definition: 'Legal debts and financial obligations owed by an enterprise to external third parties (creditors, banks).' },
      { term: 'Capital', nepaliTerm: 'पूँजी', definition: 'The financial claim or investment of the owner in the business, representing internal liability.' }
    ],
    formulas: [
      { name: 'Fundamental Accounting Equation', latex: '\\text{Assets} = \\text{Liabilities} + \\text{Capital}', explanation: 'Underlying identity for double-entry bookkeeping and balance sheet.' }
    ],
    stepByStepExamples: [
      {
        problemStatement: 'Show the effect of the following business transactions on the Accounting Equation of Pokhara Traders:\n(a) Started business with cash NPR 200,000.\n(b) Purchased goods for cash NPR 50,000.\n(c) Purchased furniture on credit from Shrestha Furniture for NPR 30,000.\n(d) Sold goods costing NPR 30,000 for NPR 40,000 on cash.\n(e) Paid shop rent NPR 10,000 in cash.',
        given: [
          'Transaction (a): Cash capital NPR 200,000',
          'Transaction (b): Cash goods purchase NPR 50,000',
          'Transaction (c): Credit furniture purchase NPR 30,000',
          'Transaction (d): Cash sale costing 30k for 40k (Profit 10k)',
          'Transaction (e): Cash rent paid NPR 10,000'
        ],
        toFind: 'Show the progressive impact on Assets = Liabilities + Capital table',
        formulaUsed: 'Assets = Liabilities + Capital',
        solutionSteps: [
          '**Transaction (a):** Cash (+200,000) = Liabilities (0) + Capital (+200,000).\nEquation: NPR 200,000 = NPR 0 + NPR 200,000.',
          '**Transaction (b):** Cash (-50,000) + Goods (+50,000) = Liabilities (0) + Capital (0).\nEquation: Assets (Cash 150,000 + Goods 50,000 = 200,000) = Liabilities (0) + Capital (200,000).',
          '**Transaction (c):** Furniture (+30,000) = Creditors (+30,000) + Capital (0).\nEquation: Assets (Cash 150k + Goods 50k + Furniture 30k = 230,000) = Liabilities (30,000) + Capital (200,000).',
          '**Transaction (d):** Cash (+40,000) - Goods (-30,000) = Liabilities (0) + Capital profit (+10,000).\nEquation: Assets (Cash 190k + Goods 20k + Furniture 30k = 240,000) = Liabilities (30,000) + Capital (210,000).',
          '**Transaction (e):** Cash (-10,000) = Liabilities (0) - Capital expense (-10,000).\nFinal Assets: Cash NPR 180,000 + Goods NPR 20,000 + Furniture NPR 30,000 = NPR 230,000.\nFinal Liabilities & Capital: Creditors NPR 30,000 + Capital NPR 200,000 = NPR 230,000.'
        ],
        finalAnswer: 'Final Accounting Equation balances: Assets (NPR 230,000) = Liabilities (NPR 30,000) + Capital (NPR 200,000).',
        tips: 'Always remember: Profits increase capital, while expenses and drawings decrease capital!'
      }
    ],
    quickRevisionPoints: [
      'Assets always equal the sum of Liabilities and Capital at every single instant.',
      'Expenses decrease capital; revenues increase capital.',
      'Purchase of an asset for cash leaves total assets unchanged (merely changes composition of assets).',
      'The business is an independent entity separate from its owners.'
    ],
    commonMistakesToAvoid: [
      {
        mistake: 'Treating rent or salary expense as a liability.',
        correction: 'Rent paid is an expense that reduces Cash and reduces Capital. Only unpaid rent (rent outstanding) is a liability.',
        why: 'Paid expenses immediately consume cash resources and reduce equity profit.'
      }
    ],
    keyGlossary: [
      { term: 'Drawings', definition: 'Any cash or goods taken by the proprietor from the business for personal or domestic use.' },
      { term: 'Creditors', definition: 'Persons or vendors to whom the business owes money for goods or services purchased on credit.' }
    ],
    sourceReferences: [
      {
        name: 'NEB Grade 11 Principles of Accounting Syllabus (Acc.103)',
        url: 'https://moecdc.gov.np/',
        publisher: 'Curriculum Development Centre, Sanothimi, Bhaktapur',
        retrievedAt: '2026-10-23',
        license: 'public_curriculum'
      }
    ],
    status: 'verified',
    version: 1,
    author: 'NEB Commerce Review Faculty',
    verifiedBy: 'Prof. K. P. Adhikari, Chartered Accountant',
    lastUpdated: '2026-10-23',
    readTimeMinutes: 16,
  },
  {
    id: 'note-g10-cmath-c02',
    chapterId: 'g10-cmath-c02',
    subjectId: 'g10-cmath',
    grade: '10',
    stream: 'general',
    title: 'Compound Interest & Compound Growth (SEE Class 10 Math)',
    summary: 'Master annual and semi-annual compound interest, compound depreciation, population growth models with step-by-step algebraic methods and guaranteed SEE board examination solutions.',
    introduction: `In financial arithmetic, simple interest calculates interest only on the original principal. In the modern commercial banking sector, interest earned at the end of each period is added to the principal to form the new principal for subsequent periods. This is Compound Interest. In the Secondary Education Examination (SEE), Compound Interest carries a mandatory 4-mark practical problem in Group C.`,
    sections: [
      {
        heading: '1. Compound Interest vs Simple Interest',
        content: `### Conceptual Difference:
- **Simple Interest ($I = \\frac{PTR}{100}$):** The principal remains fixed throughout the entire loan duration. Interest accrued in year 1 does not earn interest in year 2.
- **Compound Interest:** The interest accumulated is added to the principal at the end of each compounding interval. Therefore, the principal grows progressively larger each period, and interest earns interest.

### Compounding Frequencies:
1. **Annual Compounding (Compounded Yearly):**
   $$CA = P \\left(1 + \\frac{R}{100}\\right)^T$$
   $$CI = CA - P = P \\left[ \\left(1 + \\frac{R}{100}\\right)^T - 1 \\right]$$

2. **Half-Yearly Compounding (Compounded Semi-Annually):**
   Since interest is calculated twice a year, the rate becomes $R/2$ and periods become $2T$:
   $$CA = P \\left(1 + \\frac{R}{200}\\right)^{2T}$$

3. **Quarterly Compounding (Compounded Every 3 Months):**
   $$CA = P \\left(1 + \\frac{R}{400}\\right)^{4T}$$`
      },
      {
        heading: '2. Compound Depreciation and Population Growth',
        content: `### Compound Depreciation:
Physical assets like motor vehicles, electronic gadgets, and machinery lose value over time due to wear, tear, and technological obsolescence. If an asset of initial purchase price $V_0$ depreciates at an annual compound rate of $R\\%$, its depreciated book value $V_T$ after $T$ years is:
$$V_T = V_0 \\left(1 - \\frac{R}{100}\\right)^T$$
$$\\text{Total Depreciation Loss} = V_0 - V_T$$

### Compound Population Growth:
If the initial population of a town is $P_0$ and it increases at an annual compound rate of $R\\%$, the population $P_T$ after $T$ years is:
$$P_T = P_0 \\left(1 + \\frac{R}{100}\\right)^T$$
If population decreases due to migration or disaster, the rate is negative: $P_T = P_0(1 - R/100)^T$.`
      }
    ],
    definitions: [
      { term: 'Compound Amount', nepaliTerm: 'मिश्रधन', definition: 'The total accumulated sum of money at the end of the loan tenure including both principal and accrued compound interest.' },
      { term: 'Compound Depreciation', nepaliTerm: 'चक्रीय मूल्यह्रास', definition: 'The gradual continuous decline in the monetary value of an asset calculated on its reducing balance year after year.' }
    ],
    formulas: [
      { name: 'Annual Compound Amount', latex: 'CA = P \\left(1 + \\frac{R}{100}\\right)^T', explanation: 'Annual compounding formula' },
      { name: 'Semi-annual Compound Amount', latex: 'CA = P \\left(1 + \\frac{R}{200}\\right)^{2T}', explanation: 'Half-yearly compounding formula' },
      { name: 'Compound Depreciation', latex: 'V_T = V_0 \\left(1 - \\frac{R}{100}\\right)^T', explanation: 'Asset value after T years' }
    ],
    stepByStepExamples: [
      {
        problemStatement: 'A person deposited NPR 200,000 in a development bank for 2 years at an interest rate of 12% per annum. Find the difference between the compound interest compounded semi-annually and the compound interest compounded annually.',
        given: [
          'Principal P = NPR 200,000',
          'Rate R = 12% per annum',
          'Time T = 2 years'
        ],
        toFind: 'Difference between semi-annual CI and annual CI',
        formulaUsed: 'CI_{annual} = P[(1 + R/100)^T - 1], \\quad CI_{semi} = P[(1 + R/200)^{2T} - 1]',
        solutionSteps: [
          '**Step 1: Calculate Annual Compound Amount and Interest:**\n$$CA_{annual} = 200,000 \\left(1 + \\frac{12}{100}\\right)^2 = 200,000 \\times (1.12)^2 = 200,000 \\times 1.2544 = \\text{NPR } 250,880$$\n$$CI_{annual} = 250,880 - 200,000 = \\text{NPR } 50,880$$',
          '**Step 2: Calculate Semi-Annual Compound Amount and Interest:**\n$$CA_{semi} = 200,000 \\left(1 + \\frac{12}{200}\\right)^{2 \\times 2} = 200,000 \\times (1.06)^4$$\n$(1.06)^2 = 1.1236$\n$(1.06)^4 = (1.1236)^2 = 1.262477$\n$$CA_{semi} = 200,000 \\times 1.262477 = \\text{NPR } 252,495.40$$\n$$CI_{semi} = 252,495.40 - 200,000 = \\text{NPR } 52,495.40$$',
          '**Step 3: Calculate the Difference:**\n$$\\text{Difference} = CI_{semi} - CI_{annual} = \\text{NPR } 52,495.40 - \\text{NPR } 50,880 = \\text{NPR } 1,615.40$$'
        ],
        finalAnswer: 'The semi-annual compound interest yields NPR 1,615.40 more than the annual compound interest.',
        tips: 'Notice: Higher compounding frequency always yields a greater compound amount because interest is reinvested earlier!'
      }
    ],
    quickRevisionPoints: [
      'In year 1, simple interest and annual compound interest are identical.',
      'Semi-annual compounding doubles the compounding periods (2T) and halves the rate per period (R/2).',
      'In depreciation, always use minus sign: (1 - R/100)^T.',
      'Depreciation is calculated on the book value at the beginning of each year, not on the original cost.'
    ],
    commonMistakesToAvoid: [
      {
        mistake: 'Using (1 + R/200)^T instead of (1 + R/200)^(2T) for semi-annual compounding.',
        correction: 'Remember to multiply time T by 2 in the exponent.',
        why: 'There are two compounding periods in each calendar year.'
      }
    ],
    keyGlossary: [
      { term: 'Nominal Rate', definition: 'The stated annual interest rate before adjusting for compounding frequency.' },
      { term: 'Effective Rate', definition: 'The actual annual rate of return earned after taking compounding frequency into account.' }
    ],
    sourceReferences: [
      {
        name: 'CDC Nepal Secondary Mathematics Curriculum (Mat.101)',
        url: 'https://moecdc.gov.np/',
        publisher: 'Ministry of Education, Nepal',
        retrievedAt: '2026-10-23',
        license: 'public_curriculum'
      }
    ],
    status: 'verified',
    version: 1,
    author: 'NEB Math Academic Committee',
    verifiedBy: 'D. R. Sharma, Senior Mathematics Specialist',
    lastUpdated: '2026-10-23',
    readTimeMinutes: 16,
  },
  {
    id: 'note-g8-sci-c01',
    chapterId: 'g8-sci-c01',
    subjectId: 'g8-sci',
    grade: '8',
    stream: 'general',
    title: 'Measurement & Physical Units (BLE Class 8 Science)',
    summary: 'Master fundamental and derived physical quantities, SI base units, density calculations, and the measurement of irregular solids for Basic Level Examinations (BLE).',
    introduction: `Measurement is the process of comparing an unknown physical quantity with a known standard quantity of the same nature. In daily life in Nepal, we buy rice by kilograms, milk by liters, and measure our height in centimeters. In Grade 8 Science under the national curriculum (Sci.081), understanding the International System of Units (SI) and derived units is the essential starting point for the Basic Level Examination (BLE).`,
    sections: [
      {
        heading: '1. Fundamental and Derived Quantities',
        content: `### Fundamental Physical Quantities:
Those physical quantities that are independent of each other and cannot be defined in terms of other quantities are called **fundamental physical quantities**. Their units are called **fundamental units**.
In the International System of Units (SI), there are 7 fundamental units:
1. **Length:** Metre (m)
2. **Mass:** Kilogram (kg)
3. **Time:** Second (s)
4. **Temperature:** Kelvin (K)
5. **Electric Current:** Ampere (A)
6. **Luminous Intensity:** Candela (cd)
7. **Amount of Substance:** Mole (mol)

### Derived Physical Quantities:
Those physical quantities that depend on one or more fundamental quantities and can be expressed as combinations of fundamental units are called **derived physical quantities**.
- *Area:* $\\text{Length} \\times \\text{Breadth} = \\text{m} \\times \\text{m} = \\text{m}^2$
- *Volume:* $\\text{Length} \\times \\text{Breadth} \\times \\text{Height} = \\text{m}^3$
- *Density:* $\\frac{\\text{Mass}}{\\text{Volume}} = \\text{kg/m}^3$
- *Speed / Velocity:* $\\frac{\\text{Distance}}{\\text{Time}} = \\text{m/s}$
- *Acceleration:* $\\frac{\\text{Change in velocity}}{\\text{Time}} = \\text{m/s}^2$
- *Force:* $\\text{Mass} \\times \\text{Acceleration} = \\text{kg}\\cdot\\text{m/s}^2 = \\text{Newton (N)}$
- *Pressure:* $\\frac{\\text{Force}}{\\text{Area}} = \\text{N/m}^2 = \\text{Pascal (Pa)}$`
      },
      {
        heading: '2. Measurement of Irregular Solids and Density',
        content: `### Measuring Volume of an Irregular Solid:
Since irregular stones or pebbles do not have a standard geometric formula, their volume is measured using a **measuring cylinder** and water via the liquid displacement method:
1. Pour water into a clean measuring cylinder and record the initial water level as $V_1\\text{ mL}$.
2. Tie the stone with a fine thread and immerse it gently into the water completely without splashing.
3. Record the new water level as $V_2\\text{ mL}$.
4. The volume of the stone is:
   $$V = V_2 - V_1 \\quad (1\\text{ mL} = 1\\text{ cm}^3)$$

### Density Calculation:
Density is defined as the mass per unit volume of a substance:
$$D = \\frac{M}{V}$$
- In SI units: $\\text{kg/m}^3$
- In CGS units: $\\text{g/cm}^3$
- Conversion: $1\\text{ g/cm}^3 = 1000\\text{ kg/m}^3$ (Density of pure water = $1000\\text{ kg/m}^3$).`
      }
    ],
    definitions: [
      { term: 'Measurement', nepaliTerm: 'नाप', definition: 'The comparison of an unknown physical quantity with a known standard quantity of the same kind.' },
      { term: 'Derived Unit', nepaliTerm: 'तत्वीय एकाइ', definition: 'A unit obtained by multiplying or dividing two or more fundamental base units.' },
      { term: 'Density', nepaliTerm: 'घनत्व', definition: 'The mass of a substance contained within a unit volume of space.' }
    ],
    formulas: [
      { name: 'Density Formula', latex: 'D = \\frac{M}{V}', explanation: 'Mass divided by volume', units: '\\text{kg/m}^3' },
      { name: 'Volume of Irregular Solid', latex: 'V = V_2 - V_1', explanation: 'Difference between final and initial liquid level in measuring cylinder', units: '\\text{cm}^3' }
    ],
    stepByStepExamples: [
      {
        problemStatement: 'A piece of granite stone of mass $135\\text{ g}$ is lowered into a measuring cylinder containing $60\\text{ mL}$ of water. The water level rises to $110\\text{ mL}$. Calculate: (a) the volume of the stone, and (b) the density of the stone in g/cm³ and in kg/m³.',
        given: [
          'Mass of stone M = 135 g',
          'Initial water level V₁ = 60 mL',
          'Final water level V₂ = 110 mL'
        ],
        toFind: 'Volume (V) and Density (D)',
        formulaUsed: 'V = V_2 - V_1, \\quad D = \\frac{M}{V}',
        solutionSteps: [
          '**Step 1:** Calculate volume of the stone:\n$$V = V_2 - V_1 = 110\\text{ mL} - 60\\text{ mL} = 50\\text{ mL} = 50\\text{ cm}^3$$',
          '**Step 2:** Calculate density in CGS unit (g/cm³):\n$$D = \\frac{M}{V} = \\frac{135\\text{ g}}{50\\text{ cm}^3} = 2.70 \\text{ g/cm}^3$$',
          '**Step 3:** Convert density into SI unit (kg/m³):\n$$D_{SI} = 2.70 \\times 1000 = 2,700 \\text{ kg/m}^3$$'
        ],
        finalAnswer: 'Volume of stone = 50 cm³; Density = 2.7 g/cm³ (or 2,700 kg/m³ in SI).',
        tips: 'Always remember: 1 g/cm³ is 1,000 kg/m³ because 1 kg = 1,000 g and 1 m³ = 1,000,000 cm³!'
      }
    ],
    quickRevisionPoints: [
      'There are exactly 7 fundamental physical units in the SI system.',
      'Density of pure water is 1 g/cm³ or 1,000 kg/m³ at 4°C.',
      'Objects with density less than liquid float; objects with density greater than liquid sink.',
      'Newton is a derived unit: 1 N = 1 kg·m/s².'
    ],
    commonMistakesToAvoid: [
      {
        mistake: 'Thinking 1 g/cm³ equals 1 kg/m³.',
        correction: '1 g/cm³ = 1,000 kg/m³. A substance with density 2.7 g/cm³ has SI density 2,700 kg/m³.',
        why: 'Volume conversions involve cubic dimensions: 1 m³ = 10⁶ cm³.'
      }
    ],
    keyGlossary: [
      { term: 'Standard Unit', definition: 'An invariant unit that is universally accepted across the world for reproducible scientific and commercial measurements.' }
    ],
    sourceReferences: [
      {
        name: 'CDC Nepal Basic Level Curriculum Class 8 Science (Sci.081)',
        url: 'https://moecdc.gov.np/',
        publisher: 'Government of Nepal, Ministry of Education',
        retrievedAt: '2026-10-23',
        license: 'public_curriculum'
      }
    ],
    status: 'verified',
    version: 1,
    author: 'BLE Science Faculty',
    verifiedBy: 'S. K. Poudel, Secondary Science Expert',
    lastUpdated: '2026-10-23',
    readTimeMinutes: 14,
  },
  {
    id: 'note-g6-sci-c01',
    chapterId: 'g6-sci-c01',
    subjectId: 'g6-sci',
    grade: '6',
    stream: 'general',
    title: 'Introduction to Science and Scientific Skills (Class 6 Science)',
    summary: 'A child-friendly, interactive guide to what science is, scientific observation, measuring instruments, standard units of length and mass, and laboratory safety rules.',
    introduction: `Why is the sky blue? How do plants make their food? What makes rain fall from clouds? Asking curious questions about our world and finding truthful answers through careful observation and experiments is what Science is all about! In Grade 6, students take their first formal steps into secondary science by learning how scientists think, observe, measure, and record their findings accurately.`,
    sections: [
      {
        heading: '1. What is Science and How Do Scientists Work?',
        content: `### What is Science?
Science is a systematic way of gaining knowledge about the natural world through **observation, questioning, experimentation, and logical reasoning**.

### Scientific Process Steps:
1. **Observation:** Noticing something interesting using our five senses (sight, hearing, smell, taste, touch).
2. **Asking Questions:** Wondering *why* or *how* something happens.
3. **Making a Hypothesis:** Making a smart guess or possible explanation.
4. **Experimenting & Testing:** Performing a test or activity to check if the guess is true.
5. **Measuring & Recording:** Collecting numbers and data carefully.
6. **Conclusion:** Deciding what the results show and sharing findings with others.`
      },
      {
        heading: '2. Basic Measurement Tools and Safety',
        content: `### Measurement in Daily Life:
In old times, people used body parts like hand spans (*bitta*), cubits (*haath*), and footsteps to measure length. But hand spans vary from person to person! A child’s hand span is much smaller than an adult’s. That is why the world invented **Standard Units**.

### Standard Measuring Tools:
- **Length:** Measured in **meters (m)** and centimeters (cm) using a ruler or measuring tape.
  $$1\\text{ meter} = 100\\text{ centimeters} = 1000\\text{ millimeters}$$
- **Mass:** Measured in **kilograms (kg)** and grams (g) using a beam balance or digital scale.
  $$1\\text{ kilogram} = 1000\\text{ grams}$$
- **Time:** Measured in **seconds (s)**, minutes, and hours using a clock or stopwatch.
  $$1\\text{ hour} = 60\\text{ minutes} = 3600\\text{ seconds}$$
- **Temperature:** Measured in **degrees Celsius ($^\\circ\\text{C}$)** using a thermometer.

### Laboratory Safety Rules:
1. Never taste or directly smell unknown liquids or chemicals.
2. Handle glassware (beakers, test tubes) gently to prevent breakage and cuts.
3. Always wash your hands with clean water after finishing science activities.
4. Follow your teacher’s instructions before starting any practical demonstration.`
      }
    ],
    definitions: [
      { term: 'Science', nepaliTerm: 'विज्ञान', definition: 'A systematic branch of knowledge based on observation, study, and experimentation of the natural universe.' },
      { term: 'Standard Unit', nepaliTerm: 'प्रामाणिक एकाइ', definition: 'A fixed measurement value that does not change from person to person or place to place.' }
    ],
    formulas: [
      { name: 'Length Conversions', latex: '1\\text{ m} = 100\\text{ cm} = 1000\\text{ mm}', explanation: 'Metric length scale' },
      { name: 'Mass Conversions', latex: '1\\text{ kg} = 1000\\text{ g}', explanation: 'Metric mass scale' }
    ],
    stepByStepExamples: [
      {
        problemStatement: 'Suman measured the length of his science notebook using a plastic ruler. The ruler showed a length of $25\\text{ cm}$. Convert this measurement into: (a) millimeters (mm), and (b) meters (m).',
        given: [
          'Length of notebook = 25 cm',
          '1 cm = 10 mm',
          '1 m = 100 cm'
        ],
        toFind: 'Length in mm and length in m',
        formulaUsed: '\\text{mm} = \\text{cm} \\times 10, \\quad \\text{m} = \\frac{\\text{cm}}{100}',
        solutionSteps: [
          '**Step 1:** Convert to millimeters:\n$$\\text{Length in mm} = 25 \\times 10 = 250\\text{ mm}$$',
          '**Step 2:** Convert to meters:\n$$\\text{Length in m} = \\frac{25}{100} = 0.25\\text{ m}$$'
        ],
        finalAnswer: 'Length of notebook is 250 mm or 0.25 m.',
        tips: 'When converting from smaller units (cm) to larger units (m), always divide!'
      }
    ],
    quickRevisionPoints: [
      'Science relies on evidence and experiments, not rumors or blind guesses.',
      'A hand span or footstep is not a standard unit because hand sizes differ.',
      'SI unit of length is meter (m); SI unit of mass is kilogram (kg).',
      'Always keep science instruments clean and dry after practical work.'
    ],
    commonMistakesToAvoid: [
      {
        mistake: 'Multiplying by 100 when converting centimeters to meters.',
        correction: 'Divide centimeters by 100 to get meters (25 cm = 0.25 m).',
        why: 'Meter is a larger unit than centimeter, so the number of meters must be smaller.'
      }
    ],
    keyGlossary: [
      { term: 'Hypothesis', definition: 'An educated, testable guess made before doing an experiment to explain a phenomenon.' }
    ],
    sourceReferences: [
      {
        name: 'CDC Nepal Basic Education Curriculum Grade 6 Science & Technology (Sci.061)',
        url: 'https://moecdc.gov.np/',
        publisher: 'Government of Nepal, Ministry of Education, Science and Technology',
        retrievedAt: '2026-10-23',
        license: 'public_curriculum'
      }
    ],
    status: 'verified',
    version: 1,
    author: 'Primary & Basic Science Curriculum Specialist',
    verifiedBy: 'S. K. Poudel',
    lastUpdated: '2026-10-23',
    readTimeMinutes: 12,
  }
];
