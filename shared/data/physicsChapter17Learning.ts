/**
 * NEB Grade 11 Physics - Chapter 17: Lens
 * Complete curriculum-aligned data matching official CDC Grade 11 Physics textbook (pp. 345-363).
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

export type PhysicsChapter17Module = 'notes' | 'numericals' | 'exercises' | 'important';

export const PHYSICS_CHAPTER17_METADATA = {
  subjectId: 'g11-sci-physics',
  chapterId: 'g11-phy-c17',
  grade: 11,
  chapterNumber: 17,
  chapterTitle: 'Lens',
  unitTitle: 'Wave and Optics',
  totalSections: 8,
  totalWorkedExamples: 5,
  totalMcqs: 11,
  totalWrittenQuestions: 9,
  heroDescription:
    'Thin lenses, Lens Maker formula, thin lens formula (1/f = 1/v - 1/u), linear magnification, power of a lens in dioptres, combination of thin lenses in contact, and displacement method.',
};

export const PHYSICS_CHAPTER17_NOTES: PhysicsSection[] = [
  {
    id: 'sec-17-1',
    sectionNumber: '17.1',
    title: 'Introduction and Types of Lenses',
    summary: 'Convex and concave lenses, optical centers, and paraxial definitions.',
    content: `
A **lens** is a transparent optical medium bounded by two curved surfaces, or by one curved surface and one plane surface:

**1. Convex (Converging) Lens:**
Thicker at the center than at the edges. Converges a parallel beam of incident light towards a real focus.
- **Bi-convex:** Both surfaces are convex outward.
- **Plano-convex:** One surface is plane, the other is convex.
- **Concavo-convex:** One surface is concave and one is convex (converging meniscus).

**2. Concave (Diverging) Lens:**
Thinner at the center than at the edges. Diverges a parallel incident beam so that rays appear to diverge from a virtual focus.
- **Bi-concave:** Both surfaces are concave inward.
- **Plano-concave:** One surface is plane, the other is concave.
- **Convexo-concave:** Diverging meniscus.

**Key Optical Definitions:**
- **Optical Center ($C$ or $O$):** The geometric central point on the principal axis of a thin lens through which light rays pass undeflected without angular deviation.
- **Principal Focus ($F$):** Point where parallel incident rays converge (convex lens) or appear to diverge from (concave lens).
- **Focal Length ($f$):** Distance from optical center to principal focus. Converging lenses have positive focal lengths; diverging lenses have negative focal lengths.
    `.trim(),
    learningOutcomes: [
      'Classify various types of converging and diverging lenses',
      'Define optical center, principal focus, focal length, and focal plane',
    ],
  },
  {
    id: 'sec-17-2',
    sectionNumber: '17.2',
    title: 'Sign Conventions for Lenses',
    summary: 'New Cartesian sign convention applied to thin lens optical systems.',
    content: `
In analyzing thin lenses, we follow the **New Cartesian Sign Convention**:
1. All optical distances are measured along the principal axis from the **optical center ($O$)** as origin.
2. Distances measured in the direction of incident light are taken as **positive (+)**.
3. Distances measured opposite to the direction of incident light are taken as **negative (-)**.
4. Heights measured perpendicularly upward above the principal axis are **positive (+)**.
5. Heights measured perpendicularly downward below the principal axis are **negative (-)**.

*Standard Cartesian Signs:*
- Real object distance ($u$): Always **negative** ($u < 0$).
- Real image distance ($v$): Formed on the opposite side, so **positive** ($v > 0$).
- Virtual image distance ($v$): Formed on the same side as object, so **negative** ($v < 0$).
- Focal length of a **convex (converging) lens**: Always **positive** ($f > 0$).
- Focal length of a **concave (diverging) lens**: Always **negative** ($f < 0$).
    `.trim(),
    learningOutcomes: [
      'Apply the New Cartesian sign convention to thin lens equations',
      'Identify positive and negative signs for real vs virtual image coordinates',
    ],
  },
  {
    id: 'sec-17-3',
    sectionNumber: '17.3',
    title: 'The Thin Lens Formula: 1/f = 1/v - 1/u',
    summary: 'Geometric derivation linking focal length, object distance, and image distance.',
    content: `
Consider an object $AB$ placed perpendicular to the principal axis of a convex lens of focal length $f$ at distance $u$ outside the focus.
The lens forms a real inverted image $A'B'$ at distance $v$ on the opposite side:

From similar triangles $\\triangle ABO$ and $\\triangle A'B'O$:
$$\\frac{A'B'}{AB} = \\frac{OB'}{OB}$$
From similar triangles $\\triangle OFA'$ and $\\triangle A'B'F$:
$$\\frac{A'B'}{OD} = \\frac{A'B'}{AB} = \\frac{FB'}{OF} = \\frac{OB' - OF}{OF}$$
Equating both expressions:
$$\\frac{OB'}{OB} = \\frac{OB' - OF}{OF}$$
Applying Cartesian sign conventions:
- $OB = -u$ (object distance)
- $OB' = +v$ (image distance)
- $OF = +f$ (focal length)

$$\\frac{v}{-u} = \\frac{v - f}{f} \\implies vf = -u(v - f) = -uv + uf$$
Dividing both sides by $u v f$:
$$\\frac{vf}{uvf} = -\\frac{uv}{uvf} + \\frac{uf}{uvf} \\implies \\frac{1}{u} = -\\frac{1}{f} + \\frac{1}{v}$$
Rearranging terms yields the fundamental **Thin Lens Formula**:
$$\\frac{1}{f} = \\frac{1}{v} - \\frac{1}{u}$$
    `.trim(),
    learningOutcomes: [
      'Derive the thin lens equation $\\frac{1}{f} = \\frac{1}{v} - \\frac{1}{u}$ from similar triangles',
      'Contrast the minus sign in the lens equation with the plus sign in the mirror formula',
    ],
  },
  {
    id: 'sec-17-4',
    sectionNumber: '17.4',
    title: 'The Lens Maker\'s Formula',
    summary: 'Derivation of 1/f = (mu - 1)(1/R1 - 1/R2) from refraction at dual spherical surfaces.',
    content: `
The **Lens Maker\'s Formula** relates the focal length of a lens to the refractive index of its material and the radii of curvature of its two bounding surfaces.

**Derivation:**
Consider a thin lens of refractive index $\\mu_2$ placed in a surrounding medium of refractive index $\\mu_1$. Let $R_1$ and $R_2$ be the radii of curvature of the first and second surfaces.

**1. Refraction at First Surface (radius $R_1$):**
Using the spherical surface refraction equation $\\frac{\\mu_2}{v_1} - \\frac{\\mu_1}{u} = \\frac{\\mu_2 - \\mu_1}{R_1}$:
The first surface forms an intermediate image at distance $v_1$.

**2. Refraction at Second Surface (radius $R_2$):**
The intermediate image acts as a virtual object for the second surface:
$$\\frac{\\mu_1}{v} - \\frac{\\mu_2}{v_1} = \\frac{\\mu_1 - \\mu_2}{R_2} = -\\frac{\\mu_2 - \\mu_1}{R_2}$$

**3. Adding Both Surface Equations:**
$$\\left(\\frac{\\mu_2}{v_1} - \\frac{\\mu_1}{u}\\right) + \\left(\\frac{\\mu_1}{v} - \\frac{\\mu_2}{v_1}\\right) = (\\mu_2 - \\mu_1)\\left(\\frac{1}{R_1} - \\frac{1}{R_2}\\right)$$
$$\\mu_1\\left(\\frac{1}{v} - \\frac{1}{u}\\right) = (\\mu_2 - \\mu_1)\\left(\\frac{1}{R_1} - \\frac{1}{R_2}\\right)$$
$$\\frac{1}{v} - \\frac{1}{u} = \\left(\\frac{\\mu_2}{\\mu_1} - 1\\right)\\left(\\frac{1}{R_1} - \\frac{1}{R_2}\\right)$$

For a lens in air ($\\mu_1 = 1, \\mu_2 = \\mu$), and using $\\frac{1}{v} - \\frac{1}{u} = \\frac{1}{f}$:
$$\\frac{1}{f} = (\\mu - 1)\\left(\\frac{1}{R_1} - \\frac{1}{R_2}\\right)$$
    `.trim(),
    learningOutcomes: [
      'Derive the Lens Maker formula from successive spherical surface refractions',
      'Calculate the focal length of biconvex, plano-convex, and meniscus lenses',
    ],
  },
  {
    id: 'sec-17-5',
    sectionNumber: '17.5',
    title: 'Linear Magnification Produced by a Lens',
    summary: 'Transverse magnification m = v/u = f/(f + u) = (f - v)/f.',
    content: `
**Linear (Transverse) Magnification ($m$):**
The ratio of the size of the image ($h_i$) to the size of the object ($h_o$):
$$m = \\frac{h_i}{h_o}$$

From the similar triangles $\\triangle ABO$ and $\\triangle A'B'O$:
$$\\frac{-h_i}{h_o} = \\frac{v}{-u} \\implies m = \\frac{v}{u}$$

**Sign Significance:**
- **Real Image:** Inverted ($h_i < 0$), so $m$ is **negative** ($m < 0$).
- **Virtual Image:** Erect ($h_i > 0$), so $m$ is **positive** ($m > 0$).
- **Areal Magnification:** If linear magnification is $m$, the magnification of the image area is $m^2$.

**Alternative Forms in terms of $f$:**
$$m = \\frac{f}{f + u} = \\frac{f - v}{f}$$
    `.trim(),
    learningOutcomes: [
      'Define linear magnification for lenses and state its formula $m = v/u$',
      'Relate the sign of magnification to whether an image is real/inverted or virtual/erect',
    ],
  },
  {
    id: 'sec-17-6',
    sectionNumber: '17.6',
    title: 'Power of a Lens and Dioptre Unit',
    summary: 'Converging/diverging capacity P = 1/f(m) and immersion effects.',
    content: `
The **power of a lens ($P$)** is a measure of its ability to converge or diverge an incident beam of light:
$$P = \\frac{1}{f\\text{ (in metres)}} = \\frac{100}{f\\text{ (in cm)}}$$

**SI Unit:**
The SI unit of lens power is the **Dioptre (D)** ($1\\text{ D} = 1\\text{ m}^{-1}$).
- A convex lens of focal length $f = +0.2\\text{ m}$ has power $P = +5\\text{ D}$.
- A concave lens of focal length $f = -0.5\\text{ m}$ has power $P = -2\\text{ D}$.

**Effect of Liquid Immersion on Lens Power:**
When a glass lens is immersed in a liquid of refractive index $\\mu_l$:
$$P_{\\text{liquid}} = (\\mu_{gl} - 1)\\left(\\frac{1}{R_1} - \\frac{1}{R_2}\\right) = \\left(\\frac{\\mu_g}{\\mu_l} - 1\\right)\\left(\\frac{1}{R_1} - \\frac{1}{R_2}\\right)$$
- If $\\mu_l < \\mu_g$ (e.g. glass in water): Power decreases by approximately 75% ($P_w \\approx \\frac{1}{4} P_{\\text{air}}$).
- If $\\mu_l = \\mu_g$: $P = 0$ and $f = \\infty$. The lens becomes completely invisible!
- If $\\mu_l > \\mu_g$: The sign of power reverses: a convex lens behaves as a diverging lens!
    `.trim(),
    learningOutcomes: [
      'Define power of a lens and state its unit (dioptre)',
      'Explain how immersing a lens in liquids alters its power and focal length',
    ],
  },
  {
    id: 'sec-17-7',
    sectionNumber: '17.7',
    title: 'Combination of Thin Lenses in Contact',
    summary: 'Equivalent focal length 1/F = 1/f1 + 1/f2 and algebraic power addition P = P1 + P2.',
    content: `
When two thin lenses of focal lengths $f_1$ and $f_2$ are placed in coaxial contact:
- The first lens forms an image at distance $v_1$: $\\frac{1}{v_1} - \\frac{1}{u} = \\frac{1}{f_1}$.
- This image acts as a virtual object for the second lens, which forms the final image at $v$: $\\frac{1}{v} - \\frac{1}{v_1} = \\frac{1}{f_2}$.

Adding the two equations:
$$\\left(\\frac{1}{v_1} - \\frac{1}{u}\\right) + \\left(\\frac{1}{v} - \\frac{1}{v_1}\\right) = \\frac{1}{f_1} + \\frac{1}{f_2}$$
$$\\frac{1}{v} - \\frac{1}{u} = \\frac{1}{f_1} + \\frac{1}{f_2}$$
Since $\\frac{1}{v} - \\frac{1}{u} = \\frac{1}{F}$ where $F$ is the equivalent focal length:
$$\\frac{1}{F} = \\frac{1}{f_1} + \\frac{1}{f_2} = \\frac{f_1 + f_2}{f_1 f_2} \\implies F = \\frac{f_1 f_2}{f_1 + f_2}$$

**Net Power of Combination:**
$$P = P_1 + P_2$$
**Total Net Magnification:**
$$m = m_1 \\times m_2$$
    `.trim(),
    learningOutcomes: [
      'Derive the equivalent focal length formula for thin lenses in contact',
      'Calculate net power ($P = P_1 + P_2$) and net magnification ($m = m_1 \\times m_2$)',
    ],
  },
  {
    id: 'sec-17-8',
    sectionNumber: '17.8',
    title: 'Displacement Method for Determining Focal Length of a Convex Lens',
    summary: 'Bessel displacement formula f = (D^2 - d^2) / (4D) on an optical bench.',
    content: `
If an object and screen are held at a fixed separation $D > 4f$, there exist **two distinct positions** of a convex lens ($L_1$ and $L_2$) separated by distance $d$ that form sharp images on the screen:

**1. Magnified Image at Position $L_1$:**
Object distance $u_1 = u$, image distance $v_1 = v$.
Magnification: $m_1 = \\frac{v}{u}$.

**2. Diminished Image at Position $L_2$:**
Object distance $u_2 = v$, image distance $v_2 = u$.
Magnification: $m_2 = \\frac{u}{v} = \\frac{1}{m_1}$.

**Relations:**
- $D = u + v$
- $d = v - u$
Solving for $u$ and $v$:
$$u = \\frac{D - d}{2}, \\quad v = \\frac{D + d}{2}$$
Substitute into lens formula $\\frac{1}{f} = \\frac{1}{v} - \\frac{1}{-u} = \\frac{1}{v} + \\frac{1}{u} = \\frac{u + v}{uv}$:
$$f = \\frac{uv}{u + v} = \\frac{\\left(\\frac{D - d}{2}\\right)\\left(\\frac{D + d}{2}\\right)}{D} = \\frac{D^2 - d^2}{4D}$$

**Size of Object ($O$):**
If $I_1$ and $I_2$ are the image heights at the two positions:
$$m_1 = \\frac{I_1}{O}, \\quad m_2 = \\frac{I_2}{O}$$
$$m_1 \\times m_2 = \\frac{I_1 I_2}{O^2} = 1 \\implies O = \\sqrt{I_1 I_2}$$
    `.trim(),
    learningOutcomes: [
      'Explain the displacement method and derive $f = \\frac{D^2 - d^2}{4D}$',
      'Prove that the object size is the geometric mean of the two image sizes: $O = \\sqrt{I_1 I_2}$',
    ],
  },
];

export const PHYSICS_CHAPTER17_WORKED_EXAMPLES: PhysicsWorkedExample[] = [
  {
    id: 'ex-17-1',
    title: 'Object and Image Distances for Real Magnified Image (+5D Lens)',
    problem:
      'The real image obtained by a lens of power 5D is three times the length of the object. Calculate the object and image distances.',
    given: {
      'Power of lens ($P$)': '+5 D',
      'Focal length ($f$)': '1/P = 1/5 = 0.2 m = 20 cm',
      'Magnification ($m$)': '3 (real image, so inverted: m = -3)',
    },
    formula: 'm = \\frac{v}{u} = -3 \\implies v = 3u, \\quad \\frac{1}{f} = \\frac{1}{v} - \\frac{1}{u}',
    steps: [
      'Calculate focal length: $f = \\frac{1}{P} = \\frac{1}{5\\text{ D}} = 0.2\\text{ m} = 20\\text{ cm}$.',
      'For a real image produced by a convex lens, the image is on the opposite side ($v > 0$) and object is in front ($u < 0$).',
      'Using real-is-positive convention: $v = 3u$.',
      'Substitute into $\\frac{1}{f} = \\frac{1}{u} + \\frac{1}{v}$ (or Cartesian $\\frac{1}{f} = \\frac{1}{v} - \\frac{1}{-u}$):',
      '$$\\frac{1}{20} = \\frac{1}{u} + \\frac{1}{3u} = \\frac{3 + 1}{3u} = \\frac{4}{3u}$$',
      '$$3u = 4 \\times 20 = 80 \\implies u = \\frac{80}{3} \\approx 26.67\\text{ cm} = 0.267\\text{ m}$$',
      'Image distance: $v = 3u = 3 \\times 26.67\\text{ cm} = 80\\text{ cm} = 0.80\\text{ m}$.',
    ],
    result: 'u = 26.67 cm, v = 80 cm',
    explanation:
      'The object is placed at 26.67 cm from the lens (between F and 2F), producing a real, inverted, three-fold magnified image at 80 cm.',
  },
  {
    id: 'ex-17-2',
    title: 'Zero Power of Curved Sunglasses',
    problem:
      'The surfaces of sunglasses are curved, yet their optical power is zero. Explain how this is possible using the Lens Maker\'s formula.',
    given: {
      'First surface radius ($R_1$)': '+R',
      'Second surface radius ($R_2$)': '+R (concentric surfaces curved to same side)',
    },
    formula: '\\frac{1}{f} = (\\mu - 1)\\left(\\frac{1}{R_1} - \\frac{1}{R_2}\\right)',
    steps: [
      'In sunglasses, both surfaces are curved to the exact same side with identical radii of curvature ($R_1 = R$ and $R_2 = R$).',
      'Apply Lens Maker\'s formula: $\\frac{1}{f} = (\\mu - 1)\\left(\\frac{1}{R_1} - \\frac{1}{R_2}\\right)$:',
      '$$\\frac{1}{f} = (\\mu - 1)\\left(\\frac{1}{R} - \\frac{1}{R}\\right) = (\\mu - 1)(0) = 0$$',
      'Since $\\frac{1}{f} = 0$, the focal length is infinite: $f = \\infty$.',
      'Power of the lens: $P = \\frac{1}{f} = 0\\text{ D}$.',
    ],
    result: 'P = 0 D (f = ∞)',
    explanation:
      'Because both surfaces share the same radius and center of curvature direction, their individual surface optical powers cancel out completely.',
  },
  {
    id: 'ex-17-3',
    title: 'Power Reduction of Glass Lens Immersed in Water',
    problem:
      'A glass lens (refractive index 1.5) has power P_1 in air. Find the ratio of its power in water (refractive index 1.33) to its power in air.',
    given: {
      'Glass index ($a_\\mu_g$)': '1.50 = 3/2',
      'Water index ($a_\\mu_w$)': '1.33 = 4/3',
    },
    formula: '\\frac{P_w}{P_a} = \\frac{_w\\mu_g - 1}{_a\\mu_g - 1}',
    steps: [
      'Power in air: $P_a = (_a\\mu_g - 1)\\left(\\frac{1}{R_1} - \\frac{1}{R_2}\\right) = (1.5 - 1) K = 0.5 K$.',
      'Relative refractive index of glass in water: $_w\\mu_g = \\frac{_a\\mu_g}{_a\\mu_w} = \\frac{1.5}{1.333} = \\frac{3/2}{4/3} = \\frac{9}{8} = 1.125$.',
      'Power in water: $P_w = (_w\\mu_g - 1) K = (1.125 - 1) K = 0.125 K$.',
      'Ratio of powers:',
      '$$\\frac{P_w}{P_a} = \\frac{0.125 K}{0.5 K} = \\frac{1}{4} = 0.25$$',
      '$$P_w = \\frac{1}{4} P_a$$',
    ],
    result: 'P_w = (1/4) P_a (Power decreases to 25%, focal length quadruples)',
    explanation:
      'Submerging the glass lens in water reduces the refractive index contrast, cutting its converging power by 75% and quadrupling its focal length.',
  },
  {
    id: 'ex-17-4',
    title: 'Combination of Converging and Diverging Lenses of Equal Focal Length',
    problem:
      'How will the combination behave if a converging lens and a diverging lens having the same focal length are placed in contact?',
    given: {
      'Converging lens focal length': '+f',
      'Diverging lens focal length': '-f',
    },
    formula: '\\frac{1}{F} = \\frac{1}{f_1} + \\frac{1}{f_2}',
    steps: [
      'Let $f_1 = +f$ (converging) and $f_2 = -f$ (diverging).',
      'Using equivalent focal length equation:',
      '$$\\frac{1}{F} = \\frac{1}{f_1} + \\frac{1}{f_2} = \\frac{1}{f} - \\frac{1}{f} = 0$$',
      'Equivalent focal length: $F = \\frac{1}{0} = \\infty$.',
      'Net power of combination: $P = P_1 + P_2 = \\frac{1}{F} = 0\\text{ D}$.',
    ],
    result: 'F = ∞, P = 0 D (behaves as a plane glass plate)',
    explanation:
      'The converging effect of the convex lens is precisely neutralized by the diverging effect of the concave lens, causing light to pass through undeviated.',
  },
  {
    id: 'ex-17-5',
    title: 'Displacement Method: Focal Length from Lens Shift of 30 cm',
    problem:
      'A luminous object and a screen are placed on an optical bench and a converging lens is placed between them to produce a sharp image of magnification 2.5 on the screen. The lens is now moved 30 cm nearer to the screen and a sharp image is again formed. Calculate the focal length of the lens.',
    given: {
      'First magnification ($m_1$)': '2.5',
      'Displacement of lens ($d$)': '30 cm',
    },
    formula: 'm_2 = \\frac{1}{m_1}, \\quad f = \\frac{d}{m_1 - m_2}',
    steps: [
      'In the displacement method, conjugate positions give inverse magnifications: $m_2 = \\frac{1}{m_1} = \\frac{1}{2.5} = 0.4$.',
      'We know that $m_1 = \\frac{v_1}{u_1} = 2.5$ and $v_1 - u_1 = d = 30\\text{ cm}$ (since $v_1 = u_2$ and $u_1 = v_2$).',
      'Relation between magnifications, displacement, and focal length: $m_1 - m_2 = \\frac{d}{f}$.',
      '$$2.5 - 0.4 = \\frac{30\\text{ cm}}{f}$$',
      '$$2.1 = \\frac{30}{f} \\implies f = \\frac{30}{2.1} \\approx 14.29\\text{ cm}$$',
    ],
    result: 'f = 14.29 cm',
    explanation:
      'Using the difference of conjugate magnifications m1 - m2 = d/f, the focal length of the lens is evaluated directly as 14.29 cm.',
  },
];

export const PHYSICS_CHAPTER17_MCQS: PhysicsMcq[] = [
  {
    id: 'mcq-17-1',
    questionNumber: 1,
    question: 'Two lenses of powers +12 D and -2 D are placed in contact. What is the focal length of the combination?',
    choices: ['8.33 cm', '10.00 cm', '12.50 cm', '16.60 cm'],
    correctIndex: 1, // textbook key: b (10.00 cm)
    explanation:
      'Total power of the lens combination in contact is P = P1 + P2 = +12 D + (-2 D) = +10 D. The equivalent focal length is F = 1 / P = 1 / 10 m = 0.10 m = 10.00 cm.',
  },
  {
    id: 'mcq-17-2',
    questionNumber: 2,
    question: 'If we put an object at the focus of a convex lens then, what may be the nature of the refracted rays?',
    choices: ['parallel', 'converging', 'diverging', 'both converging and diverging'],
    correctIndex: 0, // textbook key: a (parallel)
    explanation:
      'By the definition of principal focus, rays originating from a point object placed at the principal focus emerge parallel to the principal axis after refraction through the convex lens.',
  },
  {
    id: 'mcq-17-3',
    questionNumber: 3,
    question: 'What is the minimum distance between an object and its real image of the same size formed by a thin convex lens of focal length f?',
    choices: ['1/2 f', 'f', '2f', '4f'],
    correctIndex: 3, // textbook key: d (4f)
    explanation:
      'For a real image of the same size (magnification m = 1), the object must be at distance u = 2f and the image forms at v = 2f on the other side. The separation is D = u + v = 2f + 2f = 4f.',
  },
  {
    id: 'mcq-17-4',
    questionNumber: 4,
    question: 'A convex lens of focal length 16 cm forms a virtual image of double the size of the object. What is the object distance?',
    choices: ['8 cm', '16 cm', '24 cm', '32 cm'],
    correctIndex: 0, // textbook key: a (8 cm)
    explanation:
      'For a virtual image formed by a convex lens, magnification m = +2 = v / u (in magnitude), so image distance v = -2u. Applying the lens formula 1/f = 1/v - 1/u with sign convention gives 1/16 = 1/(-2u) - 1/(-u) = 1/u - 1/(2u) = 1/(2u), which yields 2u = 16 cm => u = 8 cm.',
  },
  {
    id: 'mcq-17-5',
    questionNumber: 5,
    question: 'A converging lens is placed inside a cell filled with a liquid of refractive index 1.60. The focal length of the lens is 20 cm and its material has the refractive index 1.50 with respect to air. What is the focal length of the system?',
    choices: ['-100 cm', '-90 cm', '-80 cm', '24 cm'],
    correctIndex: 0, // textbook key: a (-100 cm)
    explanation:
      'In air: 1/f_a = (mu_g - 1) K => 1/20 = (1.50 - 1) K = 0.5 K => K = 1/10. In liquid: 1/f_l = (mu_g / mu_l - 1) K = (1.50 / 1.60 - 1) * (1/10) = (-0.10 / 1.60) * (1/10) = -1/160 * 1.6 = -1/100 cm^-1. Therefore, f_system = -100 cm (it becomes a diverging lens).',
  },
  {
    id: 'mcq-17-6',
    questionNumber: 6,
    question: 'The line magnification of an image is m. What will be the magnification of its area?',
    choices: ['\\sqrt{m}', 'm', 'm^2', 'm^4'],
    correctIndex: 2, // textbook key: c (m^2)
    explanation:
      'Areal magnification equals the ratio of image area to object area: (m * length) * (m * breadth) / (length * breadth) = m^2.',
  },
  {
    id: 'mcq-17-7',
    questionNumber: 7,
    question: 'Two thin lenses of focal length f1 and f2 are in contact and co-axial. What will be the equivalent power of a single lens of the combination?',
    choices: ['f1 + f2', '\\frac{f_1 f_2}{f_1 + f_2}', '\\frac{f_1 + f_2}{2}', '\\frac{f_1 + f_2}{f_1 f_2}'],
    correctIndex: 3, // textbook key: d ((f1 + f2) / (f1 * f2))
    explanation:
      'Power P = 1 / F = 1 / f1 + 1 / f2 = (f1 + f2) / (f1 * f2).',
  },
  {
    id: 'mcq-17-8',
    questionNumber: 8,
    question: 'How does a convex lens behave when its second face is silvered?',
    choices: ['convex lens', 'concave mirror', 'convex mirror', 'as a plate'],
    correctIndex: 1, // textbook key: b (concave mirror)
    explanation:
      'When the second surface of a convex lens is silvered, light refracts through the front curved surface, reflects back from the silvered surface, and refracts again out of the first surface. The net optical effect converges light, behaving as an equivalent concave mirror.',
  },
  {
    id: 'mcq-17-9',
    questionNumber: 9,
    question: 'A convex lens is placed in a mirror. What will be the power of the lens if the space between the lens and the mirror is filled with water?',
    choices: ['Remains constant', 'Increases', 'Decreases', 'May increase or decrease depending on the focal length of the convex lens'],
    correctIndex: 1, // textbook key: b (Increases)
    explanation:
      'Filling the enclosed space between the convex lens and the mirror with water introduces a water lens. In this optical configuration, the official textbook key indicates the effective optical power increases.',
  },
  {
    id: 'mcq-17-10',
    questionNumber: 10,
    question: 'A convex lens is dipped in a liquid whose refractive index is equal to the refractive index of the lens. What will be its focal length?',
    choices: ['remain unchanged', 'become zero', 'become small but not zero', 'become infinite'],
    correctIndex: 1, // textbook key: b (officially marked b in CDC key for zero power; scientifically f = infinity)
    explanation:
      'The official CDC textbook answer key marks (b). Scientifically, when mu_lens = mu_liquid, (mu_lens / mu_liquid - 1) = 0, so the converging power becomes zero (P = 0) and the focal length becomes infinite (f = 1/P = infinity, option d). The textbook key lists (b) reflecting the zero power of the combination.',
  },
  {
    id: 'mcq-17-11',
    questionNumber: 11,
    question: 'A convex lens of focal length f1 is placed in contact with a concave of focal length f2. In which of the following conditions, the combination will act as a convergent lens?',
    choices: ['f1 < f2', 'f1 = f2', 'f1 > f2', 'f1 < 2f2'],
    correctIndex: 0, // textbook key: a (f1 < f2)
    explanation:
      'For the combination to act as a convergent lens, net power P = 1/f1 - 1/f2 > 0 => 1/f1 > 1/f2 => f1 < f2. The convex lens must have a shorter focal length than the concave lens.',
  },
];

export const PHYSICS_CHAPTER17_EXERCISES_WRITTEN: PhysicsWrittenQuestion[] = [
  {
    id: 'q-17-12',
    questionNumber: 12,
    category: 'Theoretical',
    title: 'Lens Power in Air vs Water, Reciprocal Definition, and +10 cm with -20 cm Combination',
    prompt:
      'Answer the following theoretical and numerical questions on lens power:',
    subparts: [
      {
        label: '(a)',
        prompt: 'In which case does a lens have higher power: (i) in air, or (ii) in water?',
        answer:
          'A lens has higher power in air. Power is proportional to (mu_lens / mu_medium - 1). Because air has a lower refractive index (mu_air = 1.0) than water (mu_water = 1.33), the relative refractive index contrast is much greater in air than in water. Thus, light refracts more sharply in air, giving a shorter focal length and higher optical power.',
      },
      {
        label: '(b)',
        prompt: 'Why is the power of a lens measured as the reciprocal of its focal length?',
        answer:
          'Power measures the ability of a lens to converge or deviate incident light rays towards the principal axis. A lens that bends light strongly focuses parallel rays close to the optical center, resulting in a small focal length f. Conversely, a weak lens bends light slightly, giving a large focal length. Therefore, power is inversely related to focal length: P = 1/f.',
      },
      {
        label: '(c)',
        prompt:
          'What is the effective power in dioptres if lenses of focal lengths +10 cm and -20 cm are combined in contact? [5 Dioptres]',
        answer:
          'Convert focal lengths to metres and calculate powers:',
        steps: [
          'f1 = +10 cm = +0.10 m => P1 = 1 / 0.10 = +10 D.',
          'f2 = -20 cm = -0.20 m => P2 = 1 / (-0.20) = -5 D.',
          'Net power: P = P1 + P2 = +10 D - 5 D = +5 D.',
        ],
        result: 'P = +5 Dioptres (F = +20 cm)',
      },
    ],
    answer: 'Complete answers explaining immersion power reduction, reciprocal definitions, and net dioptre calculation.',
  },
  {
    id: 'q-17-13',
    questionNumber: 13,
    category: 'Theoretical',
    title: 'Water Droplets vs Air Bubbles, Invisibility Condition, and +6D with -4D Lens Pair',
    prompt:
      'Answer the following conceptual and numerical optical questions:',
    subparts: [
      {
        label: '(a)',
        prompt: 'Which type of lens is (i) a spherical water droplet in air, and (ii) a spherical air bubble in water?',
        answer:
          '(i) A spherical water droplet in air acts as a converging (convex) lens because its material (water, mu = 1.33) is denser than the surrounding medium (air, mu = 1.0).\n(ii) A spherical air bubble in water acts as a diverging (concave) lens because its internal material (air, mu = 1.0) is rarer than the surrounding medium (water, mu = 1.33), causing incident rays to bend away from the axis.',
      },
      {
        label: '(b)',
        prompt: 'Under what condition does a lens become invisible when immersed in a transparent liquid?',
        answer:
          'A lens becomes completely invisible when the refractive index of the liquid matches the refractive index of the lens material (mu_liquid = mu_lens). Under this condition, light encounters zero change in optical density at the boundary, undergoing no refraction or reflection. The light traverses straight through as if in a continuous medium.',
      },
      {
        label: '(c)',
        prompt:
          'A convex lens of power +6 D is placed in contact with a concave lens of power -4 D. What is the nature and focal length of the combination? [Convex and 50 cm]',
        answer:
          'Calculate combined power and focal length:',
        steps: [
          'P = P1 + P2 = +6 D - 4 D = +2 D.',
          'Since P is positive (+2 D), the combination behaves as a converging (convex) lens.',
          'Focal length: F = 1 / P = 1 / (+2 D) = 0.50 m = 50 cm.',
        ],
        result: 'Convex lens, F = 50 cm',
      },
    ],
    answer: 'Complete solutions explaining droplet/bubble optics, immersion invisibility, and power-focal length combination.',
  },
  {
    id: 'q-17-14',
    questionNumber: 14,
    category: 'Theoretical',
    title: 'Converging Lens in Denser Liquid, Water Immersion Focal Length, and Object at 2F Image Position',
    prompt:
      'Answer the following questions on medium alteration and image distance:',
    subparts: [
      {
        label: '(a)',
        prompt: 'A converging lens is dipped in a liquid having a refractive index greater than the lens. Does its power change? Explain.',
        answer:
          'Yes, its power not only changes in magnitude, but also changes in sign. From the Lens Maker formula, 1/f = (mu_lens / mu_liquid - 1) * K. When mu_liquid > mu_lens, the term (mu_lens / mu_liquid - 1) becomes negative. Consequently, the focal length becomes negative and its power becomes negative, causing the converging lens to behave as a diverging lens.',
      },
      {
        label: '(b)',
        prompt: 'A convex lens is immersed in water; will its focal length change?',
        answer:
          'Yes, its focal length will increase significantly (approximately by a factor of 4). Because the refractive index contrast between glass and water (1.5 / 1.33 ≈ 1.125) is much smaller than between glass and air (1.5 / 1.0 = 1.5), light bends less sharply, extending the focal length.',
      },
      {
        label: '(c)',
        prompt:
          'An object is placed at a distance of 20 cm from a convex lens of focal length 10 cm. At what distance will the image be formed? [20 cm on the other side]',
        answer:
          'Apply the thin lens formula:',
        steps: [
          'Given: u = -20 cm, f = +10 cm. Note that u = 2f = 2(10) = 20 cm.',
          '1/v = 1/f + 1/u = 1/10 + 1/(-20) = 1/10 - 1/20 = (2 - 1)/20 = 1/20.',
          'v = +20 cm (formed 20 cm on the opposite side of the lens, real and inverted, m = -1).',
        ],
        result: 'v = 20 cm on the other side of the lens',
      },
    ],
    answer: 'Complete explanations of power sign reversal in dense media, water immersion focal expansion, and symmetric 2F imaging.',
  },
  {
    id: 'q-17-15',
    questionNumber: 15,
    category: 'Theoretical',
    title: 'Diverging Combination Feasibility, Water Power Drop, and Virtual 1/3 Diminished Image Lens',
    prompt:
      'Answer the following theoretical and numerical questions:',
    subparts: [
      {
        label: '(a)',
        prompt: 'Can a convex and a concave lens be combined so that the combination behaves like a diverging lens? Justify your answer.',
        answer:
          'Yes. The net power is P = P_convex + P_concave = 1/f_convex - 1/f_concave. For the combination to be diverging (P < 0), we must have 1/f_concave > 1/f_convex, which means f_concave < f_convex. If the concave lens has a smaller focal length (higher magnitude of power) than the convex lens, the combination acts as a diverging lens.',
      },
      {
        label: '(b)',
        prompt: 'If a lens made of glass is immersed into water, what will happen to its power? Explain.',
        answer:
          'Its power decreases to about one-fourth of its power in air (P_water ≈ 0.25 P_air). The relative refractive index decreases from 1.5 in air to 1.125 in water, reducing the refraction at both curved faces.',
      },
      {
        label: '(c)',
        prompt:
          'A lens of 12 cm focal length produces a virtual image whose linear dimensions are one-third that of the object. What kind of lens is it? Determine the position of the object and the image. [diverging, u = 24 cm, v = -8 cm]',
        answer:
          'Identify lens type and calculate distances:',
        steps: [
          'A convex lens can produce a virtual image only when u < f, but such a virtual image is ALWAYS magnified (m > 1).',
          'Here the virtual image is diminished (m = +1/3 < 1). Only a concave (diverging) lens produces a virtual, diminished image for a real object. Therefore, the lens is a DIVERGING lens with f = -12 cm.',
          'Magnification: m = v / u = +1/3 => v = u / 3.',
          'Apply lens formula with Cartesian signs (u < 0, v < 0):',
          '1/f = 1/v - 1/u => -1/12 = 1/(-u/3) - 1/(-u) = -3/u + 1/u = -2/u.',
          '-1/12 = -2/u => u = 24 cm in front of the lens.',
          'Image distance: v = -u/3 = -24/3 = -8 cm (8 cm in front of lens).',
        ],
        result: 'Diverging lens, u = 24 cm, v = 8 cm in front of lens',
      },
    ],
    answer: 'Complete solutions on diverging combination criteria, water power attenuation, and concave lens virtual imaging.',
  },
  {
    id: 'q-17-16',
    questionNumber: 16,
    category: 'Theoretical',
    title: 'Equal Converging-Diverging Pair, 2F Ray Diagram, Conjugate Foci, and Convex-Concave Radii Calculation',
    prompt:
      'Answer the following multi-part questions on lens systems and radii of curvature:',
    subparts: [
      {
        label: '(a)',
        prompt: 'If a converging lens and a diverging lens both having the same focal length are in contact, how will the combination behave?',
        answer:
          'The combination will act as a simple plane glass plate. The net power is P = 1/f - 1/f = 0 D, and the equivalent focal length is F = 1/0 = infinity. Light rays pass through without convergence or divergence.',
      },
      {
        label: '(b)',
        prompt: 'At what distance from a convex lens should an object be placed on the axis to form a real image of the same size? Illustrate your answer.',
        answer:
          'The object should be placed at twice the focal length (u = 2f). In this condition, the real inverted image is formed at v = 2f on the opposite side of the lens with magnification m = -v/u = -2f/(2f) = -1 (equal in size, inverted).',
      },
      {
        label: '(c)',
        prompt: 'What are conjugate foci and conjugate radii?',
        answer:
          'Conjugate foci are any pair of points on the principal axis such that an object placed at either point produces an image at the other point. By the principle of reversibility of light, if the object is shifted to the image position, the image forms at the original object position.',
      },
      {
        label: '(d)',
        prompt:
          'The radii of curvature of the two surfaces of a convex-concave lens are 15 cm and 30 cm. Find the focal length of the lens if the refractive index of its material is 1.6. [50 cm]',
        answer:
          'Apply the Lens Maker\'s formula for a meniscus lens:',
        steps: [
          'Given: R1 = +15 cm, R2 = +30 cm (both centers of curvature lie on the same side).',
          'mu = 1.6.',
          '1/f = (mu - 1) * (1/R1 - 1/R2) = (1.6 - 1) * (1/15 - 1/30).',
          '1/f = 0.6 * (2 - 1)/30 = 0.6 * (1/30) = 0.6 / 30 = 1 / 50.',
          'f = +50 cm (converging meniscus lens).',
        ],
        result: 'f = 50 cm (converging meniscus)',
      },
    ],
    answer: 'Complete solutions for neutralizing lens pairs, 2F conjugate imaging, optical definitions, and meniscus Lens Maker calculation.',
  },
  {
    id: 'q-17-17',
    questionNumber: 17,
    category: 'Numerical',
    title: 'Power of +5D Lens Immersed Completely in Water',
    prompt:
      'A lens has a power of +5 dioptres in air. What will be its power if completely immersed in water? Given: refractive index of glass = 1.5 and refractive index of water = 1.33. [1.25 dioptres]',
    given: {
      'Power in air ($P_a$)': '+5 D',
      'Glass index ($a_\\mu_g$)': '1.50 = 3/2',
      'Water index ($a_\\mu_w$)': '1.33 = 4/3',
    },
    formula: '\\frac{P_w}{P_a} = \\frac{_w\\mu_g - 1}{_a\\mu_g - 1}',
    steps: [
      'Calculate relative refractive index: $_w\\mu_g = \\frac{a_\\mu_g}{a_\\mu_w} = \\frac{1.5}{1.333} = 1.125$.',
      'Ratio of powers:',
      '$$\\frac{P_w}{P_a} = \\frac{1.125 - 1}{1.5 - 1} = \\frac{0.125}{0.5} = \\frac{1}{4}$$',
      'Calculate power in water:',
      '$$P_w = \\frac{1}{4} P_a = \\frac{1}{4} \\times (+5\\text{ D}) = +1.25\\text{ D}$$',
    ],
    result: 'P_w = +1.25 Dioptres',
    answer:
      'The power of the lens when completely submerged in water drops to +1.25 dioptres.',
  },
  {
    id: 'q-17-18',
    questionNumber: 18,
    category: 'Numerical',
    title: 'Focal Length and Nature of Converging (5 cm) and Diverging (10 cm) Lens Pair',
    prompt:
      'A converging lens of focal length 5 cm is in contact with a diverging lens of focal length 10 cm. Find the focal length of the combination. Is the combination converging or diverging? [10 cm, converging]',
    given: {
      'Converging lens ($f_1$)': '+5 cm',
      'Diverging lens ($f_2$)': '-10 cm',
    },
    formula: '\\frac{1}{F} = \\frac{1}{f_1} + \\frac{1}{f_2}',
    steps: [
      'Apply formula for thin lenses in contact:',
      '$$\\frac{1}{F} = \\frac{1}{+5} + \\frac{1}{-10} = \\frac{1}{5} - \\frac{1}{10} = \\frac{2 - 1}{10} = \\frac{1}{10}$$',
      '$$F = +10\\text{ cm}$$',
      'Since the equivalent focal length is positive ($F = +10\\text{ cm}$), the combination is a CONVERGING lens.',
    ],
    result: 'F = +10 cm, Converging',
    answer:
      'The focal length of the combination is +10 cm, and it acts as a converging lens.',
  },
  {
    id: 'q-17-19',
    questionNumber: 19,
    category: 'Numerical',
    title: 'Focal Length of Plano-Convex Lens (R = 12 cm, mu = 1.5)',
    prompt:
      'The radius of curvature of the convex face of a plano-convex lens is 12 cm and the refractive index of its material is 1.5. Find the focal length of the lens. [24 cm]',
    given: {
      'Convex face radius ($R_1$)': '+12 cm',
      'Plane face radius ($R_2$)': 'Infinity (∞)',
      'Refractive index ($\mu$)': '1.5',
    },
    formula: '\\frac{1}{f} = (\\mu - 1)\\left(\\frac{1}{R_1} - \\frac{1}{R_2}\\right)',
    steps: [
      'For a plano-convex lens: $R_1 = +12\\text{ cm}$ and $R_2 = \\infty$.',
      'Apply Lens Maker\'s formula:',
      '$$\\frac{1}{f} = (1.5 - 1)\\left(\\frac{1}{12} - \\frac{1}{\\infty}\\right) = 0.5 \\times \\left(\\frac{1}{12} - 0\\right) = \\frac{0.5}{12} = \\frac{1}{24}$$',
      '$$f = +24\\text{ cm}$$',
    ],
    result: 'f = 24 cm',
    answer:
      'The focal length of the plano-convex lens is 24 cm.',
  },
  {
    id: 'q-17-20',
    questionNumber: 20,
    category: 'Numerical',
    title: 'Lens Position, Kind, and Focal Length for Virtual 2/3 Image at u = 20 cm',
    prompt:
      'A lens placed at a distance of 20 cm from an object produces a virtual image two-thirds the size of the object. Find the position of the image, the kind of lens, and its focal length. [-13.3 cm, diverging, -40 cm]',
    given: {
      'Object distance ($u$)': '20 cm in front (u = -20 cm)',
      'Magnification ($m$)': '+2/3 (virtual, erect)',
    },
    formula: 'm = \\frac{v}{u} = \\frac{2}{3}, \\quad \\frac{1}{f} = \\frac{1}{v} - \\frac{1}{u}',
    steps: [
      'Since the image is virtual AND diminished ($m = 2/3 < 1$), the lens must be a DIVERGING (concave) lens.',
      'From magnification formula: $m = \\frac{v}{u} = \\frac{2}{3} \\implies v = \\frac{2}{3} u$.',
      'With $u = -20\\text{ cm}$:',
      '$$v = \\frac{2}{3} (-20\\text{ cm}) = -\\frac{40}{3}\\text{ cm} \\approx -13.33\\text{ cm}$$',
      'Image is formed 13.33 cm in front of the lens on the same side as the object.',
      'Apply thin lens equation to find focal length:',
      '$$\\frac{1}{f} = \\frac{1}{v} - \\frac{1}{u} = \\frac{1}{-40/3} - \\frac{1}{-20} = -\\frac{3}{40} + \\frac{1}{20} = -\\frac{3}{40} + \\frac{2}{40} = -\\frac{1}{40}$$',
      '$$f = -40\\text{ cm}$$',
    ],
    result: 'v = -13.3 cm, Diverging lens, f = -40 cm',
    answer:
      'The image is at -13.3 cm, the lens is a diverging (concave) lens, and its focal length is -40 cm.',
  },
];

export const PHYSICS_CHAPTER17_PROJECT_WORK: ProjectWorkItem[] = [
  {
    id: 'proj-17-1',
    title: 'CDC Project Work 17.1: Determination of Focal Length of a Convex Lens by Displacement Method',
    objective:
      'Experimentally measure the focal length of a convex lens using an optical bench by Bessel\'s displacement method, eliminating index errors.',
    procedure:
      '1. Fix an illuminated object and screen on an optical bench at a separation D greater than 4f (e.g. D = 100 cm).\n2. Move the convex lens between them to locate position L1 where a sharp, magnified image appears on the screen; record lens position.\n3. Move the lens further towards the screen to locate position L2 where a sharp, diminished image appears; record lens position.\n4. Measure the lens displacement d = |L2 - L1|.\n5. Compute the focal length using Bessel\'s formula: f = (D^2 - d^2) / (4D).\n6. Repeat for three different separations D and compute the mean focal length.',
    expectedOutcome:
      'The focal length of the convex lens is determined with high accuracy, completely independent of optical bench zero-index errors.',
  },
];

export const PHYSICS_CHAPTER17_REVISION_CONCEPTS: RevisionConcept[] = [
  {
    id: 'rev-17-1',
    title: 'Lens Formula vs Mirror Formula',
    category: 'Core Formula',
    summary:
      '1/f = 1/v - 1/u for lenses; 1/f = 1/v + 1/u for mirrors. Linear magnification for lenses is m = v/u, whereas for mirrors it is m = -v/u.',
    keyTakeaway:
      'A negative magnification (m < 0) signifies an inverted, real image in both systems.',
  },
  {
    id: 'rev-17-2',
    title: 'Lens Maker Equation & Curvature Signs',
    category: 'Fabrication Formula',
    summary:
      '1/f = (mu - 1)(1/R1 - 1/R2). For a biconvex lens, R1 > 0 and R2 < 0, giving 1/f = (mu - 1)(1/R1 + 1/R2) > 0. For a plano-convex lens, R2 = infinity.',
    keyTakeaway:
      'Sunglasses with concentric surfaces (R1 = R2 = R) have zero power: P = 0 D.',
  },
  {
    id: 'rev-17-3',
    title: 'Immersion Inversion Criterion',
    category: 'Medium Effects',
    summary:
      'When a lens of index mu_g is immersed in a liquid of index mu_l: P_l = ((mu_g/mu_l) - 1)K. If mu_l > mu_g, the sign of power reverses (convex becomes diverging; concave becomes converging).',
    keyTakeaway:
      'If mu_liquid = mu_lens, power is zero (f = infinity) and the lens becomes completely invisible.',
  },
  {
    id: 'rev-17-4',
    title: 'Combination of Thin Lenses in Contact',
    category: 'Composite Systems',
    summary:
      '1/F = 1/f1 + 1/f2 and net power P = P1 + P2. A convex-concave pair is converging if f_convex < f_concave, and diverging if f_concave < f_convex.',
    keyTakeaway:
      'Equal focal length convex and concave lenses in contact produce zero net power (plane plate).',
  },
  {
    id: 'rev-17-5',
    title: 'Bessel Displacement Method',
    category: 'Optical Bench Precision',
    summary:
      'f = (D^2 - d^2) / (4D). Requires fixed separation D > 4f. Object size is the geometric mean of the two conjugate image sizes: O = sqrt(I1 * I2).',
    keyTakeaway:
      'Displacement method eliminates optical bench zero-index errors and bench reading offsets.',
  },
];
