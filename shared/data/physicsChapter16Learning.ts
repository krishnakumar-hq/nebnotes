/**
 * NEB Grade 11 Physics - Chapter 16: Refraction Through Prisms
 * Complete curriculum-aligned data matching official CDC Grade 11 Physics textbook (pp. 336-344).
 */

export interface PhysicsSection {
  id: string;
  title: string;
  sectionNumber: string;
  summary: string;
  content: string;
  learningOutcomes: string[];
}

export interface PhysicsWorkedExample {
  id: string;
  title: string;
  problem: string;
  given?: Record<string, string>;
  formula?: string;
  steps: string[];
  result: string;
  explanation: string;
}

export interface PhysicsMcq {
  id: string;
  questionNumber: number;
  question: string;
  choices: string[];
  correctIndex: number;
  explanation: string;
}

export interface QuestionSubpart {
  label: string;
  prompt: string;
  answer: string;
  steps?: string[];
  result?: string;
}

export interface PhysicsWrittenQuestion {
  id: string;
  questionNumber: number;
  category: 'Conceptual' | 'Theoretical' | 'Numerical' | 'Derivation';
  title: string;
  prompt: string;
  subparts?: QuestionSubpart[];
  given?: Record<string, string>;
  formula?: string;
  steps?: string[];
  result?: string;
  answer: string;
}

export interface ProjectWorkItem {
  id: string;
  title: string;
  objective: string;
  procedure: string;
  expectedOutcome: string;
}

export interface RevisionConcept {
  id: string;
  title: string;
  category: string;
  summary: string;
  keyTakeaway: string;
}

export type PhysicsChapter16Module = 'notes' | 'numericals' | 'exercises' | 'important';

export const PHYSICS_CHAPTER16_METADATA = {
  subjectId: 'g11-sci-physics',
  chapterId: 'g11-phy-c16',
  grade: 11,
  chapterNumber: 16,
  chapterTitle: 'Refraction Through Prisms',
  unitTitle: 'Wave and Optics',
  totalSections: 5,
  totalWorkedExamples: 4,
  totalMcqs: 7,
  totalWrittenQuestions: 11,
  heroDescription:
    'Prism geometry, relation between angle of prism and internal refraction angles (A = r1 + r2), deviation formula (delta = i + e - A), minimum deviation conditions, prism formula for refractive index, and deviation by small-angled thin prisms (delta = (mu - 1)A).',
};

export const PHYSICS_CHAPTER16_NOTES: PhysicsSection[] = [
  {
    id: 'sec-16-1',
    sectionNumber: '16.1',
    title: 'Introduction and Optical Geometry of Prisms',
    summary: 'Refracting faces, refracting edge, angle of prism, and principal section.',
    content: `
An **optical prism** is a transparent, homogeneous optical medium bounded by two non-parallel plane refracting surfaces inclined at a definite angle to each other.

**Key Structural Definitions:**
1. **Refracting Faces:** The two inclined polished plane surfaces through which light enters and emerges from the prism.
2. **Refracting Edge:** The line of intersection of the two inclined refracting faces.
3. **Angle of the Prism ($A$):** The angle between the two refracting faces (also called the refracting angle).
4. **Base:** The surface opposite to the refracting edge.
5. **Principal Section:** Any section of the prism cut by a plane perpendicular to the refracting edge (usually represented as an equilateral or isosceles triangle $ABC$).

Unlike parallel-sided glass slabs where emergent rays are parallel to incident rays, a prism causes light rays to bend towards its base, producing a net angular deviation.
    `.trim(),
    learningOutcomes: [
      'Define prism, refracting faces, refracting edge, and angle of prism',
      'Explain why a prism produces net angular deviation rather than lateral shift',
    ],
  },
  {
    id: 'sec-16-2',
    sectionNumber: '16.2',
    title: 'Refraction Through a Prism: Derivation of Deviation Formula',
    summary: 'Geometric derivation proving A = r1 + r2 and total deviation delta = i + e - A.',
    content: `
Consider a monochromatic ray of light $PQ$ incident at angle $i$ on the first refracting face $AB$ of a triangular prism of angle $A$.
- At face $AB$, the ray refracts along $QR$ at angle of refraction $r_1$, bending towards the normal $N_1 Q$.
- At face $AC$, the ray strikes at angle of incidence $r_2$ and emerges into air along $RS$ at angle of emergence $e$, bending away from normal $N_2 R$.

**1. Relation for Angle of Prism ($A$):**
In quadrilateral $AQNR$:
$$\\angle A + \\angle QNR = 180^\\circ$$ (since normals are perpendicular to faces).
In $\\triangle QNR$:
$$r_1 + r_2 + \\angle QNR = 180^\\circ$$
Comparing the two equations:
$$A = r_1 + r_2$$

**2. Relation for Total Angle of Deviation ($\\delta$):**
The incident ray $PQ$ is produced forward, and the emergent ray $RS$ is produced backward to intersect at point $T$. The angle between them is the **angle of deviation ($\\delta$)**.
In $\\triangle TQR$, the exterior angle is the sum of interior opposite angles:
$$\\delta = \\angle TQR + \\angle TRQ$$
$$\\angle TQR = i - r_1$$
$$\\angle TRQ = e - r_2$$
Therefore:
$$\\delta = (i - r_1) + (e - r_2) = (i + e) - (r_1 + r_2)$$
Substitute $A = r_1 + r_2$:
$$\\delta = i + e - A \\implies i + e = A + \\delta$$

**Physical Meaning:**
The sum of the angle of incidence and the angle of emergence is strictly equal to the sum of the angle of the prism and the angle of deviation.
    `.trim(),
    learningOutcomes: [
      'Derive the relation $A = r_1 + r_2$ from the geometry of the prism',
      'Prove that the total angle of deviation is $\\delta = i + e - A$',
    ],
  },
  {
    id: 'sec-16-3',
    sectionNumber: '16.3',
    title: 'Angle of Minimum Deviation and Conditions',
    summary: 'Symmetric refraction at minimum deviation, i = e, and r1 = r2 = A/2.',
    content: `
When the angle of incidence $i$ is varied from a small value to large values, the angle of deviation $\\delta$ initially decreases, reaches a definite minimum value $\\delta_m$ (or $D_m$), and then increases continuously for higher angles of incidence.

**The Position of Minimum Deviation:**
The minimum value of angular deviation produced by a prism is called the **Angle of Minimum Deviation ($\\delta_m$ or $D_m$)**.

**Three Essential Conditions at Minimum Deviation:**
1. **Symmetric Ray Path:** The light ray passes symmetrically through the prism such that the refracted ray inside the prism is strictly parallel to the base (for an isosceles or equilateral prism).
2. **Equality of External Angles:**
$$i = e$$
   The angle of incidence is exactly equal to the angle of emergence.
3. **Equality of Internal Angles:**
$$r_1 = r_2 = r$$
   Since $A = r_1 + r_2 = 2r$:
$$r = \\frac{A}{2}$$
    `.trim(),
    learningOutcomes: [
      'Describe the $\\delta$ versus $i$ curve for optical prisms',
      'State and explain the three necessary physical conditions for minimum deviation',
    ],
  },
  {
    id: 'sec-16-4',
    sectionNumber: '16.4',
    title: 'The Prism Formula for Refractive Index',
    summary: 'Derivation of mu = sin((A + D_m)/2) / sin(A/2) from Snell law.',
    content: `
At the position of minimum deviation:
1. $i = e \\implies \\delta_m = i + i - A = 2i - A \\implies i = \\frac{A + \\delta_m}{2}$
2. $r_1 = r_2 = r \\implies A = 2r \\implies r = \\frac{A}{2}$

Applying Snell\\'s law at the first refracting face ($AB$):
$$\\mu = \\frac{\\sin i}{\\sin r}$$
Substituting the expressions for $i$ and $r$:
$$\\mu = \\frac{\\sin\\left(\\frac{A + \\delta_m}{2}\\right)}{\\sin\\left(\\frac{A}{2}\\right)}$$

**Significance of the Prism Formula:**
This is the celebrated **Prism Formula**. It provides an extraordinarily precise experimental method for measuring the refractive index ($\\mu$) of solid transparent materials using a spectrometer, requiring only the measurement of two angles: the prism angle $A$ and the minimum deviation angle $\\delta_m$.
    `.trim(),
    learningOutcomes: [
      'Derive the universal prism formula $\\mu = \\frac{\\sin((A + \\delta_m)/2)}{\\sin(A/2)}$',
      'Explain how spectrometer experiments determine $\\mu$ using this formula',
    ],
  },
  {
    id: 'sec-16-5',
    sectionNumber: '16.5',
    title: 'Deviation Produced by a Small-Angled (Thin) Prism',
    summary: 'Approximation delta = (mu - 1)A for thin prisms where sin theta approx theta.',
    content: `
A **thin prism** (or small-angled prism) is a prism whose refracting angle $A$ is very small, typically less than $10^\\circ$ ($A < 10^\\circ$).

For a thin prism, if the angle of incidence $i$ is small, the internal angles $r_1$ and $r_2$, as well as the emergent angle $e$, are all small angles.
Using the small-angle radian approximation $\\sin \\theta \\approx \\theta$:
- At face $AB$: $\\mu = \\frac{\\sin i}{\\sin r_1} \\approx \\frac{i}{r_1} \\implies i \\approx \\mu r_1$
- At face $AC$: $\\mu = \\frac{\\sin e}{\\sin r_2} \\approx \\frac{e}{r_2} \\implies e \\approx \\mu r_2$

Substitute into the general deviation equation $\\delta = i + e - A$:
$$\\delta = \\mu r_1 + \\mu r_2 - A = \\mu(r_1 + r_2) - A$$
Since $A = r_1 + r_2$:
$$\\delta = \\mu A - A$$
$$\\delta = (\\mu - 1) A$$

**Key Physical Deductions:**
1. The deviation produced by a thin prism is **independent of the angle of incidence** (for small $i$).
2. The deviation is directly proportional to the angle of the prism ($A$) and to $(\\mu - 1)$.
3. Because $\\mu_{\\text{violet}} > \\mu_{\\text{red}}$, violet light undergoes greater deviation than red light: $\\delta_v > \\delta_r$, forming the basis of chromatic dispersion.
    `.trim(),
    learningOutcomes: [
      'Derive the thin prism deviation formula $\\delta = (\\mu - 1)A$',
      'Explain why thin prism deviation is independent of angle of incidence for small angles',
    ],
  },
];

export const PHYSICS_CHAPTER16_WORKED_EXAMPLES: PhysicsWorkedExample[] = [
  {
    id: 'ex-16-1',
    title: 'Grazing Incidence on Face of a 60° Prism of Refractive Index 1.5',
    problem:
      'Calculate the angle of emergence e and angle of deviation delta when light is incident at grazing incidence (i = 90°) on the face of a 60° prism of refractive index 1.5.',
    given: {
      'Angle of prism ($A$)': '60°',
      'Refractive index ($\mu$)': '1.5',
      'Angle of incidence ($i$)': '90° (grazing incidence)',
    },
    formula: '\\sin r_1 = \\frac{\\sin i}{\\mu} = \\frac{1}{\\mu} = \\sin C, \\quad A = r_1 + r_2, \\quad \\sin e = \\mu \\sin r_2, \\quad \\delta = i + e - A',
    steps: [
      'At grazing incidence ($i = 90^\\circ$), the ray refracts at the critical angle $C$:',
      '$$\\sin r_1 = \\frac{\\sin 90^\\circ}{\\mu} = \\frac{1}{1.5} = 0.6667 \\implies r_1 = C = \\sin^{-1}(0.6667) \\approx 41.8^\\circ$$',
      'Find the second internal angle $r_2$ using $A = r_1 + r_2$:',
      '$$r_2 = A - r_1 = 60^\\circ - 41.8^\\circ = 18.2^\\circ$$',
      'Find angle of emergence $e$ using Snell\'s law at the second face:',
      '$$\\sin e = \\mu \\sin r_2 = 1.5 \\times \\sin(18.2^\\circ) = 1.5 \\times 0.3123 = 0.4685$$',
      '$$e = \\sin^{-1}(0.4685) \\approx 27.9^\\circ$$',
      'Calculate the total angle of deviation:',
      '$$\\delta = i + e - A = 90^\\circ + 27.9^\\circ - 60^\\circ = 57.9^\\circ$$',
    ],
    result: 'e = 27.9°, delta = 57.9°',
    explanation:
      'Grazing incidence produces internal refraction at the critical angle, leading to an emergent ray at 27.9° and total deviation of 57.9°.',
  },
  {
    id: 'ex-16-2',
    title: 'Proof that at Minimum Deviation i = e and r1 = r2',
    problem:
      'Prove geometrically and analytically that at the position of minimum deviation, the angle of incidence is equal to the angle of emergence (i = e) and r1 = r2 = A/2.',
    given: {
      'Deviation formula': '\\delta = i + e - A',
      'Prism angle relation': 'A = r_1 + r_2',
    },
    formula: '\\frac{d\\delta}{di} = 0 \\implies 1 + \\frac{de}{di} = 0',
    steps: [
      'From $\\delta = i + e - A$, differentiating with respect to $i$ for minimum deviation ($d\\delta / di = 0$):',
      '$$0 = 1 + \\frac{de}{di} \\implies \\frac{de}{di} = -1$$',
      'From Snell\'s law at both faces: $\\sin i = \\mu \\sin r_1$ and $\\sin e = \\mu \\sin r_2$.',
      'Differentiating both: $\\cos i \\, di = \\mu \\cos r_1 \\, dr_1$ and $\\cos e \\, de = \\mu \\cos r_2 \\, dr_2$.',
      'Since $A = r_1 + r_2 = \\text{constant}$, $dr_1 + dr_2 = 0 \\implies dr_2 = -dr_1$.',
      'Dividing the differential relations: $\\frac{\\cos i \\, di}{\\cos e \\, de} = \\frac{\\cos r_1 \\, dr_1}{-\\cos r_2 \\, dr_1} = -\\frac{\\cos r_1}{\\cos r_2}$.',
      'Since $\\frac{de}{di} = -1$: $\\frac{\\cos i}{\\cos e} = \\frac{\\cos r_1}{\\cos r_2}$.',
      'Using Snell\'s law, this condition is satisfied uniquely when $i = e$ and $r_1 = r_2$.',
      'Since $A = r_1 + r_2 = 2r$, we get $r = \\frac{A}{2}$.',
    ],
    result: 'i = e and r1 = r2 = A/2 (proven)',
    explanation:
      'Symmetry in the differential equation demonstrates that the ray traverses symmetrically through the prism at minimum deviation.',
  },
  {
    id: 'ex-16-3',
    title: 'Prism Angle A for Minimum Deviation Equal to Angle of Prism',
    problem:
      'A glass prism of angle A and refractive index 1.5 produces an angle of minimum deviation equal to the angle of the prism (D_m = A). Find the value of angle A.',
    given: {
      'Refractive index ($\mu$)': '1.5',
      'Condition': 'D_m = A',
    },
    formula: '\\mu = \\frac{\\sin\\left(\\frac{A + D_m}{2}\\right)}{\\sin\\left(\\frac{A}{2}\\right)} = \\frac{\\sin A}{\\sin\\left(\\frac{A}{2}\\right)}',
    steps: [
      'Substitute $D_m = A$ into the prism formula:',
      '$$\\mu = \\frac{\\sin\\left(\\frac{A + A}{2}\\right)}{\\sin\\left(\\frac{A}{2}\\right)} = \\frac{\\sin A}{\\sin(A/2)}$$',
      'Using the half-angle trigonometric identity $\\sin A = 2 \\sin(A/2) \\cos(A/2)$:',
      '$$\\mu = \\frac{2 \\sin(A/2) \\cos(A/2)}{\\sin(A/2)} = 2 \\cos(A/2)$$',
      'Substitute $\\mu = 1.5$:',
      '$$1.5 = 2 \\cos(A/2) \\implies \\cos(A/2) = \\frac{1.5}{2} = 0.75$$',
      'Find $A/2$:',
      '$$\\frac{A}{2} = \\cos^{-1}(0.75) \\approx 41.41^\\circ$$',
      '$$A = 2 \\times 41.41^\\circ = 82.82^\\circ \\approx 82.8^\\circ$$',
    ],
    result: 'A = 82.8°',
    explanation:
      'When minimum deviation equals the prism angle, the half-angle identity reveals that the refractive index is simply 2 * cos(A/2).',
  },
  {
    id: 'ex-16-4',
    title: 'Refracting Angle of Prism for 50° Incidence at Minimum Deviation',
    problem:
      'What should be the refracting angle of a prism of refractive index 1.5 in order that a ray incident on the face at an angle of 50° is at minimum deviation?',
    given: {
      'Refractive index ($\mu$)': '1.5',
      'Angle of incidence ($i$)': '50°',
      'Condition': 'Minimum deviation',
    },
    formula: '\\sin r = \\frac{\\sin i}{\\mu}, \\quad A = 2r',
    steps: [
      'At minimum deviation, $r_1 = r_2 = r = \\frac{A}{2}$.',
      'Apply Snell\'s law at the first face: $\\sin i = \\mu \\sin r$:',
      '$$\\sin 50^\\circ = 1.5 \\times \\sin r \\implies \\sin r = \\frac{\\sin 50^\\circ}{1.5} = \\frac{0.7660}{1.5} \\approx 0.5107$$',
      '$$r = \\sin^{-1}(0.5107) \\approx 30.71^\\circ$$',
      'Since $A = 2r$ at minimum deviation:',
      '$$A = 2 \\times 30.71^\\circ = 61.42^\\circ \\approx 61.4^\\circ$$',
    ],
    result: 'A = 61.4°',
    explanation:
      'With i = 50° at minimum deviation, internal refraction occurs at 30.71°, requiring a prism angle of 61.4°.',
  },
];

export const PHYSICS_CHAPTER16_MCQS: PhysicsMcq[] = [
  {
    id: 'mcq-16-1',
    questionNumber: 1,
    question: 'Which of the following must be equal to the angle of emergence for minimum deviation of light in a prism?',
    choices: [
      'angle of incidence',
      'angle of refraction at first surface',
      'angle of prism',
      'angle of deviation',
    ],
    correctIndex: 0, // a
    explanation:
      'At the position of minimum deviation, ray propagation through the prism is completely symmetrical, which requires the angle of incidence to equal the angle of emergence (i = e).',
  },
  {
    id: 'mcq-16-2',
    questionNumber: 2,
    question: 'Which of the following statements is FALSE for a prism placed in the position of minimum deviation?',
    choices: [
      'The angle of incidence is equal to the angle of emergence (i = e)',
      'The internal refraction angles are equal (r1 = r2)',
      'The refracted ray inside the prism is perpendicular to the base',
      'The refracted ray inside the prism is parallel to the base',
    ],
    correctIndex: 2, // c
    explanation:
      'For an isosceles or equilateral prism at minimum deviation, the refracted ray inside the prism is parallel to the base, NOT perpendicular to the base. Thus statement (c) is false.',
  },
  {
    id: 'mcq-16-3',
    questionNumber: 3,
    question: 'The critical angle for the material of a prism is C, and the angle of the prism is A. Under which of the following conditions will a light ray NOT emerge from the second face (total internal reflection occurs)?',
    choices: ['A < C', 'A = C', 'A > 2C', 'A < 2C'],
    correctIndex: 2, // c
    explanation:
      'For a ray to emerge, r2 must be less than C. Since r1 <= C, the maximum value of r1 + r2 is 2C. If the prism angle A > 2C, then r2 > C for all possible incident angles, and total internal reflection occurs at the second face with no light emerging.',
  },
  {
    id: 'mcq-16-4',
    questionNumber: 4,
    question: 'What should be the refracting angle of a prism of refractive index 1.5 so that a ray of light falling normally on one face just grazes along the second face?',
    choices: ['60°', '30°', '41.8°', '45°'],
    correctIndex: 2, // c
    explanation:
      'At normal incidence, i1 = 0°, so r1 = 0°. For grazing emergence, r2 = C (critical angle). Thus A = r1 + r2 = 0 + C = C. Since sin C = 1/1.5 = 0.6667, C = arcsin(0.6667) = 41.8°.',
  },
  {
    id: 'mcq-16-5',
    questionNumber: 5,
    question: 'An equilateral prism has a refractive index of sqrt(2). What is the angle of incidence for minimum deviation?',
    choices: ['30°', '45°', '60°', '90°'],
    correctIndex: 1, // b
    explanation:
      'For an equilateral prism, A = 60°. At minimum deviation, r = A/2 = 30°. By Snell\'s law: sin i = mu * sin r = sqrt(2) * sin 30° = sqrt(2) * 0.5 = 1/sqrt(2). Therefore, i = 45°.',
  },
  {
    id: 'mcq-16-6',
    questionNumber: 6,
    question: 'The angle of a prism is A and the angle of minimum deviation is (180° - 2A). What must be the refractive index of the prism?',
    choices: ['sin(A/2)', 'cos(A/2)', 'tan(A/2)', 'cot(A/2)'],
    correctIndex: 3, // d
    explanation:
      'i = (A + D_m)/2 = (A + 180° - 2A)/2 = (180° - A)/2 = 90° - A/2. r = A/2. mu = sin i / sin r = sin(90° - A/2) / sin(A/2) = cos(A/2) / sin(A/2) = cot(A/2).',
  },
  {
    id: 'mcq-16-7',
    questionNumber: 7,
    question: 'The refracting angle of a prism is A and the refractive index of its material is cot(A/2). What is the angle of minimum deviation?',
    choices: ['180° - 3A', '180° - 2A', '90° - A', '180° + 2A'],
    correctIndex: 1, // b
    explanation:
      'From the relation mu = cos(A/2) / sin(A/2) = sin(90° - A/2) / sin(A/2), equating to sin((A + D_m)/2) gives (A + D_m)/2 = 90° - A/2 => A + D_m = 180° - A => D_m = 180° - 2A.',
  },
];

export const PHYSICS_CHAPTER16_EXERCISES_WRITTEN: PhysicsWrittenQuestion[] = [
  {
    id: 'q-16-8',
    questionNumber: 8,
    category: 'Theoretical',
    title: 'Undeviated Ray Feasibility and Silvered Prism Reflection',
    prompt:
      'Answer the following conceptual and numerical questions on prism refraction:',
    subparts: [
      {
        label: '(a)',
        prompt: 'Can you ever have a situation in which a light ray goes undeviated through a prism? Explain.',
        answer:
          'Yes, in two situations:\n1. If the prism is immersed in a liquid having the exact same refractive index as the prism material (mu_liquid = mu_prism), the optical boundary vanishes and light passes straight through with zero deviation (delta = 0).\n2. If the angle of the prism is zero (A = 0), representing a plane parallel glass plate where emergent light is parallel to incident light (zero angular deviation).',
      },
      {
        label: '(b)',
        prompt:
          'One face of a prism (μ = sqrt(2)) is silvered, and the refracting angle of the prism is 30°. At what angle should the ray be incident on the unsilvered face so that it retraces its path after refraction and reflection from the silvered face? [45°]',
        answer:
          'For the ray to retrace its path after reflection from the silvered second face, it must strike the silvered face normally (r2 = 0°).',
        steps: [
          'From the prism relation A = r1 + r2: since r2 = 0°, we have r1 = A = 30°.',
          'Apply Snell\'s law at the first unsilvered face: sin i = mu * sin r1.',
          'sin i = sqrt(2) * sin 30° = sqrt(2) * (1/2) = 1 / sqrt(2).',
          'i = arcsin(1 / sqrt(2)) = 45°.',
        ],
        result: 'i = 45°',
      },
    ],
    answer: 'Complete theoretical conditions for zero deviation and numerical solution for retraced silvered prism ray.',
  },
  {
    id: 'q-16-9',
    questionNumber: 9,
    category: 'Theoretical',
    title: 'Factors Influencing Prism Deviation and 45° Incidence on Equilateral Prism',
    prompt:
      'Answer the following theoretical and numerical questions:',
    subparts: [
      {
        label: '(a)',
        prompt: 'What are the factors on which the deviation produced by a prism depends?',
        answer:
          '1. Angle of incidence (i): Deviation first decreases to minimum deviation D_m, then increases.\n2. Refracting angle of the prism (A): Deviation increases with larger prism angles (delta = (mu - 1)A for thin prisms).\n3. Refractive index of the prism material (mu): Denser optical materials produce greater deviation.\n4. Wavelength of light (lambda): By Cauchy\'s formula, shorter wavelengths (violet) experience higher refractive index and suffer greater deviation than longer wavelengths (red).',
      },
      {
        label: '(b)',
        prompt:
          'In an equilateral glass prism (μ = 1.5), light is incident at an angle of 45° on one face. What are the angle of emergence and the angle of deviation? [e = 52.4°, delta = 37.4°]',
        answer:
          'Calculate internal refraction angles and emergence:',
        steps: [
          'Prism is equilateral: A = 60°. Given: i = 45°, mu = 1.5.',
          'At first face: sin r1 = sin 45° / 1.5 = (0.7071) / 1.5 = 0.4714 => r1 = arcsin(0.4714) = 28.1°.',
          'At second face: r2 = A - r1 = 60° - 28.1° = 31.9°.',
          'Apply Snell\'s law for emergence: sin e = mu * sin r2 = 1.5 * sin(31.9°) = 1.5 * 0.5284 = 0.7927.',
          'e = arcsin(0.7927) ≈ 52.4°.',
          'Total deviation: delta = i + e - A = 45° + 52.4° - 60° = 37.4°.',
        ],
        result: 'e = 52.4°, delta = 37.4°',
      },
    ],
    answer: 'Complete multi-part solutions for deviation dependencies and 45° equilateral prism ray tracing.',
  },
  {
    id: 'q-16-10',
    questionNumber: 10,
    category: 'Theoretical',
    title: 'Lateral Shift Omission in Prisms, Critical Angle Constraints, and 50° Inclined Ray',
    prompt:
      'Answer the following optical questions on prism kinematics and angles:',
    subparts: [
      {
        label: '(a)',
        prompt: 'Why do we not consider lateral shift in a prism?',
        answer:
          'Lateral shift is defined as the parallel perpendicular displacement between two parallel rays of light. In a prism, the refracting faces are inclined at an angle A (non-parallel). Consequently, the emergent ray is never parallel to the incident ray; instead, it undergoes a permanent angular deviation delta. Because there is angular deviation, lateral shift between parallel rays is not applicable.',
      },
      {
        label: '(b)',
        prompt: 'What is the relation between the angle of the prism and the critical angle for normal incidence and 90° angle of emergence?',
        answer:
          'For normal incidence, i1 = 0° => r1 = 0°. For grazing emergence, e = 90° => r2 = C (critical angle). Since A = r1 + r2 = 0 + C, we have: A = C. The angle of the prism must equal the critical angle.',
      },
      {
        label: '(c)',
        prompt:
          'A ray of light is inclined to one face of a prism at an angle of 50°. If the angle of the prism is 60° and the ray is deviated through an angle of 42°, find the angle which the emergent ray makes with the second face of the prism. [28°]',
        answer:
          'Relate glance angles to normal incidence and emergence angles:',
        steps: [
          'Given: glancing angle at first face = 50° => angle of incidence i = 90° - 50° = 40°.',
          'Prism angle A = 60°, deviation delta = 42°.',
          'From delta = i + e - A: 42° = 40° + e - 60° => e = 42° - 40° + 60° = 62°.',
          'Angle that emergent ray makes with the second face (glancing emergent angle) = 90° - e = 90° - 62° = 28°.',
        ],
        result: '28°',
      },
    ],
    answer: 'Complete solutions explaining angular deviation primacy, normal-grazing prism limits, and surface angle calculations.',
  },
  {
    id: 'q-16-11',
    questionNumber: 11,
    category: 'Theoretical',
    title: 'Deviation Factors and Emergent Ray Grazing Prism Face',
    prompt:
      'Answer the following theoretical and numerical questions:',
    subparts: [
      {
        label: '(a)',
        prompt: 'State the factors on which the deviation produced by a prism depends.',
        answer:
          'The deviation depends on: (1) Angle of incidence i, (2) Angle of prism A, (3) Refractive index of prism material mu, and (4) Wavelength of light lambda (dispersion).',
      },
      {
        label: '(b)',
        prompt:
          'A ray of light strikes at an angle of 60° on one face of a prism which has a refracting angle of 30°. The angle between the emergent ray and the incident ray is 30°. What is the angle between the emergent ray and the face from which the ray emerges? [0°]',
        answer:
          'Calculate angle of emergence and glancing angle:',
        steps: [
          'Given: i = 60°, A = 30°, delta = 30°.',
          'Using delta = i + e - A: 30° = 60° + e - 30° => 30° = 30° + e => e = 0° (or e = 90°).',
          'If e = 90°, the ray grazes the second face, making an angle of 90° - 90° = 0° with the emergent face.',
        ],
        result: '0° (grazing the face)',
      },
    ],
    answer: 'Complete answers detailing deviation parameters and grazing emergent angle derivation.',
  },
  {
    id: 'q-16-12',
    questionNumber: 12,
    category: 'Theoretical',
    title: 'Prism Submerged in Water and Isosceles Right-Angled TIR Prism Index',
    prompt:
      'Answer the following questions on medium immersion and totally reflecting prisms:',
    subparts: [
      {
        label: '(a)',
        prompt: 'A glass prism is immersed in water. What happens to the value of the angle of minimum deviation?',
        answer:
          'The angle of minimum deviation decreases. The refractive index of glass with respect to water (w_mu_g = 1.5 / 1.33 ≈ 1.125) is significantly lower than that with respect to air (a_mu_g = 1.5). Because optical deviation depends directly on (mu - 1), a lower relative refractive index reduces the bending of light, decreasing the angle of minimum deviation.',
      },
      {
        label: '(b)',
        prompt:
          'In an isosceles right-angled prism, light falls normally on one flat face and undergoes total internal reflection on the second face. What is the minimum value of the refractive index of the prism? [sqrt(2)]',
        answer:
          'In an isosceles right-angled prism (45°-90°-45°), light entering normally strikes the inclined face at an angle of incidence i = 45°.',
        steps: [
          'For total internal reflection to occur, the angle of incidence must satisfy i >= C.',
          '45° >= C => sin 45° >= sin C.',
          'Since sin C = 1 / mu: 1 / sqrt(2) >= 1 / mu => mu >= sqrt(2) ≈ 1.414.',
        ],
        result: 'μ >= sqrt(2) ≈ 1.414',
      },
    ],
    answer: 'Complete solutions explaining immersion deviation reduction and critical index derivation for 45° TIR prisms.',
  },
  {
    id: 'q-16-13',
    questionNumber: 13,
    category: 'Theoretical',
    title: 'Deviation Dependence on Prism Angle and Equilateral Symmetric Deviation',
    prompt:
      'Answer the following questions on prism angles and symmetric refraction:',
    subparts: [
      {
        label: '(a)',
        prompt: 'Does the angle of deviation depend on the angle of the prism? Explain.',
        answer:
          'Yes, directly. For thin prisms, delta = (mu - 1)A, showing that deviation is directly proportional to the angle of the prism A. For larger prisms, A = r1 + r2; a larger prism angle forces light to travel longer internal paths and undergo sharper directional changes, producing larger overall deviation.',
      },
      {
        label: '(b)',
        prompt:
          'In an equilateral prism, the angle of incidence is equal to the angle of emergence. Also, the angle of incidence is three-fourths of the angle of the prism. What is the angle of deviation produced? [30°]',
        answer:
          'Apply the minimum deviation condition:',
        steps: [
          'Equilateral prism: A = 60°.',
          'Given: i = e and i = (3/4) A.',
          'i = (3/4) * 60° = 45°, so e = 45°.',
          'Total deviation: delta = i + e - A = 45° + 45° - 60° = 90° - 60° = 30°.',
        ],
        result: 'delta = 30°',
      },
    ],
    answer: 'Complete theoretical explanation of prism angle dependence and symmetric 30° deviation calculation.',
  },
  {
    id: 'q-16-14',
    questionNumber: 14,
    category: 'Theoretical',
    title: 'Prism Angle Effects, Minimum Deviation Conditions, and 60° Grazing Deviation',
    prompt:
      'Answer the following comprehensive theoretical and numerical questions:',
    subparts: [
      {
        label: '(a)',
        prompt: 'Does the angle of deviation depend on the angle of the prism?',
        answer:
          'Yes, the angle of deviation increases as the angle of the prism increases because larger prism angles increase the total change in direction (A = r1 + r2).',
      },
      {
        label: '(b)',
        prompt: 'List the conditions of minimum deviation through a prism.',
        answer:
          '1. The angle of incidence equals the angle of emergence (i = e).\n2. The internal angles of refraction are equal (r1 = r2 = A/2).\n3. The refracted ray inside an equilateral or isosceles prism travels parallel to the base.',
      },
      {
        label: '(c)',
        prompt:
          'What must be the values of angle of emergence e and angle of deviation from a 60° prism (μ = 1.5) when light is incident at 90° (grazing incidence)? [e = 27.9°, delta = 57.9°]',
        answer:
          'Apply critical angle and Snell\'s law:',
        steps: [
          'sin r1 = sin 90° / 1.5 = 1 / 1.5 = 0.6667 => r1 = 41.8°.',
          'r2 = A - r1 = 60° - 41.8° = 18.2°.',
          'sin e = 1.5 * sin(18.2°) = 1.5 * 0.3123 = 0.4685 => e = 27.9°.',
          'delta = i + e - A = 90° + 27.9° - 60° = 57.9°.',
        ],
        result: 'e = 27.9°, delta = 57.9°',
      },
    ],
    answer: 'Complete multi-part solution covering prism angle effects, minimum deviation criteria, and grazing incidence derivation.',
  },
  {
    id: 'q-16-15',
    questionNumber: 15,
    category: 'Numerical',
    title: 'Minimum Deviation and Incidence for 60° Prism with Index 1.5',
    prompt:
      'Calculate the value of the angle of minimum deviation for a ray of light passing through a prism of angle 60° and refractive index 1.5. What is the corresponding angle of incidence? [37.2°, 48.6°]',
    given: {
      'Angle of prism ($A$)': '60°',
      'Refractive index ($\mu$)': '1.5',
    },
    formula: 'r = \\frac{A}{2}, \\quad \\sin i = \\mu \\sin r, \\quad D_m = 2i - A',
    steps: [
      'At minimum deviation, internal angle $r = \\frac{A}{2} = \\frac{60^\\circ}{2} = 30^\\circ$.',
      'Find angle of incidence using Snell\'s law: $\\sin i = \\mu \\sin r$:',
      '$$\\sin i = 1.5 \\times \\sin 30^\\circ = 1.5 \\times 0.5 = 0.75$$',
      '$$i = \\sin^{-1}(0.75) \\approx 48.59^\\circ \\approx 48.6^\\circ$$',
      'Calculate angle of minimum deviation:',
      '$$D_m = 2i - A = 2(48.59^\\circ) - 60^\\circ = 97.18^\\circ - 60^\\circ = 37.18^\\circ \\approx 37.2^\\circ$$',
    ],
    result: 'D_m = 37.2°, i = 48.6°',
    answer:
      'The angle of minimum deviation is 37.2° and the corresponding angle of incidence is 48.6°.',
  },
  {
    id: 'q-16-16',
    questionNumber: 16,
    category: 'Numerical',
    title: 'Angle of Incidence and Refractive Index from D_m = 34° in 60° Prism',
    prompt:
      'A ray of light refracts through a prism placed in a minimum deviation position. If the angle of the prism is 60° and the deviation produced is 34°, find the angle of incidence and the refractive index of the prism. [47°, 1.46]',
    given: {
      'Prism angle ($A$)': '60°',
      'Minimum deviation ($D_m$)': '34°',
    },
    formula: 'i = \\frac{A + D_m}{2}, \\quad r = \\frac{A}{2}, \\quad \\mu = \\frac{\\sin i}{\\sin r}',
    steps: [
      'Calculate angle of incidence: $i = \\frac{A + D_m}{2} = \\frac{60^\\circ + 34^\\circ}{2} = \\frac{94^\\circ}{2} = 47^\\circ$.',
      'Calculate internal refraction angle: $r = \\frac{A}{2} = \\frac{60^\\circ}{2} = 30^\\circ$.',
      'Calculate refractive index using prism formula:',
      '$$\\mu = \\frac{\\sin 47^\\circ}{\\sin 30^\\circ} = \\frac{0.7314}{0.5000} \\approx 1.4627 \\approx 1.46$$',
    ],
    result: 'i = 47°, μ = 1.46',
    answer:
      'The angle of incidence is 47° and the refractive index of the prism is 1.46.',
  },
  {
    id: 'q-16-17',
    questionNumber: 17,
    category: 'Numerical',
    title: 'Prism Angle for Ray Failing to Emerge at Normal Incidence',
    prompt:
      'A ray of light falls normally on the face of a glass prism having a refractive index of 1.5. Find the angle of the prism if the ray just fails to emerge from the second face. [41.8°]',
    given: {
      'Angle of incidence at face 1 ($i_1$)': '0° (normal incidence)',
      'Refractive index ($\mu$)': '1.5',
      'Condition at face 2': 'Just fails to emerge (grazing, r2 = C)',
    },
    formula: 'r_1 = 0^\\circ, \\quad r_2 = C = \\sin^{-1}(1/\\mu), \\quad A = r_1 + r_2',
    steps: [
      'Since light strikes face 1 normally ($i_1 = 0^\\circ$), it passes undeviated: $r_1 = 0^\\circ$.',
      'For the ray to just fail to emerge from the second face, the angle of incidence on face 2 must equal the critical angle: $r_2 = C$.',
      '$$\\sin C = \\frac{1}{\\mu} = \\frac{1}{1.5} = 0.6667 \\implies C = \\sin^{-1}(0.6667) \\approx 41.8^\\circ$$',
      'Using the prism relation: $A = r_1 + r_2 = 0^\\circ + 41.8^\\circ = 41.8^\\circ$.',
    ],
    result: 'A = 41.8°',
    answer:
      'The angle of the prism is 41.8°.',
  },
  {
    id: 'q-16-18',
    questionNumber: 18,
    category: 'Numerical',
    title: 'Refracting Angle of Prism for 50° Incidence at Minimum Deviation',
    prompt:
      'What should be the refracting angle of a prism of refractive index 1.5 so that a ray incident on the face at an angle of 50° may suit minimum deviation? [61.4°]',
    given: {
      'Refractive index ($\mu$)': '1.5',
      'Angle of incidence ($i$)': '50°',
      'Condition': 'Minimum deviation',
    },
    formula: '\\sin r = \\frac{\\sin i}{\\mu}, \\quad A = 2r',
    steps: [
      'At minimum deviation, $r_1 = r_2 = r = \\frac{A}{2}$.',
      'Apply Snell\'s law: $\\sin r = \\frac{\\sin 50^\\circ}{1.5} = \\frac{0.7660}{1.5} \\approx 0.5107$.',
      '$$r = \\sin^{-1}(0.5107) \\approx 30.71^\\circ$$',
      'Angle of the prism: $A = 2r = 2 \\times 30.71^\\circ = 61.42^\\circ \\approx 61.4^\\circ$.',
    ],
    result: 'A = 61.4°',
    answer:
      'The refracting angle of the prism must be 61.4°.',
  },
];

export const PHYSICS_CHAPTER16_PROJECT_WORK: ProjectWorkItem[] = [
  {
    id: 'proj-16-1',
    title: 'CDC Project Work 16.1: Determination of Angle of Minimum Deviation Using Pins and Drawing Board',
    objective:
      'Trace the path of rays through an equilateral glass prism on a drawing board for varying angles of incidence, plot the i-delta curve, and determine the minimum deviation angle D_m and refractive index mu.',
    procedure:
      '1. Fix a sheet of white paper on a drawing board and trace the outline ABC of an equilateral glass prism.\n2. Draw normals and incident rays at varying angles of incidence (i = 35°, 40°, 45°, 50°, 55°, 60°).\n3. Fix two pins on the incident ray and place two more pins on the other face such that all four pins appear in a single straight line through the prism.\n4. Measure the emergent angle e and angle of deviation delta for each incident angle.\n5. Plot a graph of angle of deviation delta (y-axis) against angle of incidence i (x-axis).\n6. Locate the lowest point of the U-shaped curve to find D_m, and calculate mu = sin((A + D_m)/2) / sin(A/2).',
    expectedOutcome:
      'The i-delta curve exhibits a distinct minimum D_m around 37°–38°, yielding a refractive index mu ≈ 1.50 ± 0.02 for the crown glass prism.',
  },
];

export const PHYSICS_CHAPTER16_REVISION_CONCEPTS: RevisionConcept[] = [
  {
    id: 'rev-16-1',
    title: 'Fundamental Prism Relations',
    category: 'Core Geometry',
    summary:
      'A = r1 + r2 and delta = i + e - A (or i + e = A + delta). These two geometric equations govern all monochromatic light refractions through any triangular prism.',
    keyTakeaway:
      'Sum of incident and emergent angles equals sum of prism angle and deviation angle.',
  },
  {
    id: 'rev-16-2',
    title: 'Minimum Deviation Symmetry',
    category: 'Symmetric Optics',
    summary:
      'At minimum deviation D_m: i = e, r1 = r2 = A/2, and the internal refracted ray travels parallel to the base. The U-shaped i-delta curve has a unique lowest inflection point.',
    keyTakeaway:
      'Minimum deviation represents the unique state of bilateral optical symmetry.',
  },
  {
    id: 'rev-16-3',
    title: 'Prism Formula for Refractive Index',
    category: 'Experimental Principle',
    summary:
      'mu = sin((A + D_m)/2) / sin(A/2). Used with optical spectrometers to determine the refractive index of solid transparent media with five-figure precision.',
    keyTakeaway:
      'Spectrometer measurement of A and D_m directly yields absolute refractive index mu.',
  },
  {
    id: 'rev-16-4',
    title: 'Thin Prism Deviation: delta = (mu - 1)A',
    category: 'Small Angle Limit',
    summary:
      'For prisms with A < 10°, deviation delta = (mu - 1)A is constant and independent of the angle of incidence for paraxial rays. Violet light undergoes greater deviation than red light (delta_v > delta_r).',
    keyTakeaway:
      'Thin prisms produce constant angular deviation directly proportional to (mu - 1) and A.',
  },
  {
    id: 'rev-16-5',
    title: 'Condition for No Emergence (TIR at Second Face)',
    category: 'Optical Boundary Limit',
    summary:
      'If the prism angle A > 2C (where C is the critical angle), light cannot emerge from the second face regardless of incident angle; it undergoes total internal reflection internally.',
    keyTakeaway:
      'When A > 2C, total internal reflection is mandatory at the second face.',
  },
];
