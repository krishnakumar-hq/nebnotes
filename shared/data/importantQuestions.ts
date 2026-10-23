import { ImportantQuestion } from '../types';

export const IMPORTANT_QUESTIONS: ImportantQuestion[] = [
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
  }
];
