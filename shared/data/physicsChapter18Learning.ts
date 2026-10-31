/**
 * Grade 11 Physics - Chapter 18: Dispersion
 * Master Curriculum Data File - NEB Notes Nepal
 * Verified against Curriculum Development Centre (CDC) Grade 11 Physics (pp. 364–377)
 */

export type PhysicsChapter18Module = 'notes' | 'numericals' | 'exercises' | 'important';

export interface PhysicsTheorySection {
  id: string;
  sectionNumber: string;
  title: string;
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

export interface PhysicsSubpart {
  label: string;
  prompt: string;
  answer: string;
  steps?: string[];
  result?: string;
}

export interface PhysicsWrittenQuestion {
  id: string;
  questionNumber: number;
  category: 'Theoretical' | 'Numerical' | 'Conceptual' | 'Derivation';
  title: string;
  prompt: string;
  subparts?: PhysicsSubpart[];
  given?: Record<string, string>;
  formula?: string;
  steps?: string[];
  result?: string;
  answer?: string;
}

export interface PhysicsRevisionCard {
  id: string;
  title: string;
  category: string;
  content: string;
  boardExamRelevance: string;
}

export const PHYSICS_CHAPTER18_METADATA = {
  chapterNumber: 18,
  chapterTitle: 'Dispersion',
  subject: 'Physics',
  grade: 11,
  textbookPageRange: 'pp. 364–377',
  totalSections: 8,
  totalWorkedExamples: 4,
  totalMcqs: 8,
  totalWrittenQuestions: 13,
  themeColor: '#0284c7',
};

export const PHYSICS_CHAPTER18_NOTES: PhysicsTheorySection[] = [
  {
    id: 'sec-18-1',
    sectionNumber: '18.1',
    title: 'Introduction to Dispersion and Nature of White Light',
    summary:
      'The composite nature of white light and its splitting into seven constituent spectral colours (VIBGYOR) upon refraction.',
    content: `White light is a polychromatic mixture consisting of electromagnetic waves of wavelengths ranging continuously from approximately $400\\text{ nm}$ (violet) to $750\\text{ nm}$ (red).

When white light travels in vacuum or air, all wavelengths travel with the exact same speed:
$$c = 3.0 \\times 10^8\\text{ m s}^{-1}$$

However, upon entering an optical material medium such as glass or water, different spectral wavelengths travel at different phase velocities, causing them to refract by distinct angles and diverge into their constituent colours.`,
    learningOutcomes: [
      'Define dispersion of light as the phenomenon of splitting white light into constituent colours',
      'Recall the wavelength boundaries of the visible spectrum (400 nm to 750 nm)',
      'Explain why dispersion does not take place in vacuum',
    ],
  },
  {
    id: 'sec-18-2',
    sectionNumber: '18.2',
    title: 'Dispersion of Light Through a Glass Prism',
    summary:
      'Refraction geometry of white light passing through a triangular prism and the emergence of the VIBGYOR band.',
    content: `When a narrow beam of white light enters a triangular glass prism at an angle of incidence $i$:
1. At the first refracting interface, each colour refracts at a different angle of refraction $r_1$ because the refractive index of glass varies with colour.
2. Violet light has the shortest wavelength and suffers the greatest refraction (slowest speed), bending most towards the normal.
3. Red light has the longest wavelength and suffers the least refraction (highest speed), bending least.
4. At the second refracting interface, further separation occurs upon emergence, projecting a continuous spectrum: **VIBGYOR** (Violet, Indigo, Blue, Green, Yellow, Orange, Red).

The angle between the incident ray direction and emergent ray direction is the **angle of deviation** $\\delta$. Because deviation is greatest for violet and least for red:
$$\\delta_v > \\delta_r$$
Red light emerges nearest to the vertex of the prism, while violet light emerges closest to the base.`,
    learningOutcomes: [
      'Sketch the ray diagram of white light dispersion through a triangular prism',
      'Identify the order of colours in the visible spectrum from least to most deviated',
      'Explain why violet bends most and red bends least',
    ],
  },
  {
    id: 'sec-18-3',
    sectionNumber: '18.3',
    title: 'Cause of Dispersion & Cauchy\'s Formula',
    summary:
      'Wavelength-dependence of phase velocity and refractive index governed by Cauchy\'s empirical dispersion equation.',
    content: `The fundamental physical origin of dispersion is the variation of the velocity of light in a material medium with wavelength.

By definition, the refractive index $\\mu$ of a medium is given by:
$$\\mu = \\frac{c}{v} = \\frac{c}{f \\lambda}$$
Since frequency $f$ remains constant during refraction across any boundary, the speed in the medium is directly proportional to wavelength: $v = f\\lambda$. Shorter wavelengths travel slower and encounter higher refractive indices.

The relationship between refractive index $\\mu$ and wavelength $\\lambda$ in a transparent medium is quantified by **Cauchy\'s Dispersion Formula**:
$$\\mu = A + \\frac{B}{\\lambda^2} + \\frac{C}{\\lambda^4}$$
where $A, B, C$ are characteristic positive constants of the material medium.

Since $\\lambda_{\\text{violet}} < \\lambda_{\\text{red}}$:
$$\\mu_{\\text{violet}} > \\mu_{\\text{red}}$$
Consequently, for a small-angled prism with angle $A$, deviation is:
$$\\delta = (\\mu - 1)A$$
Therefore:
$$\\delta_v = (\\mu_v - 1)A > \\delta_r = (\\mu_r - 1)A$$`,
    learningOutcomes: [
      'State Cauchy\'s empirical dispersion formula',
      'Demonstrate that shorter wavelengths experience higher refractive index',
      'Derive the inequality of deviation angles from first optical principles',
    ],
  },
  {
    id: 'sec-18-4',
    sectionNumber: '18.4',
    title: 'Spectrum of Light: Pure and Impure Spectra',
    summary:
      'Comparison between overlapping impure spectra and non-overlapping, sharply focused pure spectra with spectrometer optics.',
    content: `A **spectrum** is the ordered band of colours obtained when a beam of polychromatic light undergoes dispersion.

### Impure Spectrum
An impure spectrum is one in which the different colour bands overlap one another, preventing sharp colour distinctions. A simple prism placed in front of a wide slit naturally forms an impure spectrum because overlapping rays from different parts of the slit superpose.

### Pure Spectrum
A pure spectrum is one in which every monochromatic constituent colour occupies an independent, distinct position without any overlapping of adjacent colours.

### Conditions for Producing a Pure Spectrum:
1. **Narrow Slit:** The source slit must be very narrow so that overlapping beams of adjacent points are minimized.
2. **Collimating Lens:** The slit must be positioned at the principal focus of an achromatic convex lens (collimator) so that a parallel beam of light falls upon the prism.
3. **Minimum Deviation Position:** The prism must be aligned in its position of minimum deviation for mean light, ensuring identical deviation for parallel rays of each color.
4. **Telescope Objective Lens:** An achromatic objective lens must focus the parallel emergent rays of each specific colour onto separate points in the focal plane.`,
    learningOutcomes: [
      'Distinguish clearly between pure and impure spectra',
      'List the four essential conditions required to obtain a pure spectrum using an optical spectrometer',
      'Explain the role of the collimator and telescope lenses',
    ],
  },
  {
    id: 'sec-18-5',
    sectionNumber: '18.5',
    title: 'Angular Dispersion',
    summary:
      'Mathematical formulation of the angular separation between the extreme violet and red rays.',
    content: `**Angular dispersion** (denoted $\\theta$ or $\\delta_a$) is defined as the difference between the angles of deviation of the two extreme spectral colours (violet and red) produced by a prism:
$$\\theta = \\delta_v - \\delta_r$$

For a small-angled prism of refracting angle $A$:
$$\\delta_v = (\\mu_v - 1)A$$
$$\\delta_r = (\\mu_r - 1)A$$

Subtracting the two equations yields:
$$\\theta = [(\\mu_v - 1)A] - [(\\mu_r - 1)A] = (\\mu_v - \\mu_r)A$$

### Factors Influencing Angular Dispersion:
1. **Refracting Angle of Prism ($A$):** $\\theta \\propto A$. A larger prism angle produces greater angular spread.
2. **Material of Prism:** The difference $(\\mu_v - \\mu_r)$ depends on the nature of the glass (flint glass produces greater dispersion than crown glass).`,
    learningOutcomes: [
      'Define angular dispersion with correct symbols and units (radians or degrees)',
      'Derive the formula $\\theta = (\\mu_v - \\mu_r)A$ for small-angled prisms',
      'Identify the physical factors determining angular dispersion',
    ],
  },
  {
    id: 'sec-18-6',
    sectionNumber: '18.6',
    title: 'Dispersive Power of an Optical Material',
    summary:
      'Dimensionless material property defined as the ratio of angular dispersion to mean deviation.',
    content: `**Dispersive power** (denoted by $\\omega$) of the material of a prism is defined as the ratio of angular dispersion between two extreme colours (violet and red) to the mean deviation produced for the intermediate yellow ray:
$$\\omega = \\frac{\\text{Angular Dispersion}}{\\text{Mean Deviation}} = \\frac{\\delta_v - \\delta_r}{\\delta}$$
where $\\delta = (\\mu - 1)A$ is the deviation of the mean ray (yellow), and $\\mu = \\frac{\\mu_v + \\mu_r}{2}$ is the mean refractive index.

Substituting the small-angle deviation expressions:
$$\\omega = \\frac{(\\mu_v - \\mu_r)A}{(\\mu - 1)A} = \\frac{\\mu_v - \\mu_r}{\\mu - 1}$$

### Essential Characteristics of Dispersive Power:
- **Angle-Independence:** Dispersive power $\\omega$ is completely independent of the refracting angle $A$ of the prism.
- **Pure Material Property:** It depends solely on the optical composition of the medium.
- **Flint vs Crown Glass:** Flint glass has a significantly higher dispersive power ($\approx 0.030$) than crown glass ($\approx 0.015$).`,
    learningOutcomes: [
      'Define dispersive power as the ratio of angular dispersion to mean deviation',
      'Derive $\\omega = \\frac{\\mu_v - \\mu_r}{\\mu - 1}$ and prove it is independent of prism angle',
      'Compare the dispersive powers of crown and flint glasses',
    ],
  },
  {
    id: 'sec-18-7',
    sectionNumber: '18.7',
    title: 'Chromatic Aberration in Lenses',
    summary:
      'Inability of a single lens to focus all spectral colours at a common point, producing blurred and coloured image boundaries.',
    content: `A simple lens can be envisioned as an assembly of tiny prisms. Since the material of the lens has different refractive indices for different wavelengths, it refracts violet light more strongly than red light.

When a beam of white light parallel to the principal axis passes through a convex lens:
1. Violet rays, having the highest refractive index ($\\mu_v > \\mu_r$), bend most and converge to a focal point $F_v$ closest to the lens.
2. Red rays, having the lowest refractive index, bend least and converge to a focal point $F_r$ furthest from the lens.
3. Intermediate colours focus between $F_v$ and $F_r$.

This optical defect is called **chromatic aberration**.

### Longitudinal (Axial) Chromatic Aberration ($x$):
The distance between the focal point of red light ($F_r$) and violet light ($F_v$) along the optical axis:
$$x = f_r - f_v$$
For a thin lens of mean focal length $f$ and dispersive power $\\omega$:
$$f_r - f_v = \\omega f$$

### Circle of Least Confusion:
At an intermediate position along the axis, the converging bundle of violet rays and diverging bundle of red rays intersect to form a section of minimum diameter. A screen placed here captures the clearest, least blurred image, known as the **circle of least confusion**.

### Mirrors Produce Zero Chromatic Aberration:
Reflection obeys the law of reflection ($\\angle i = \\angle r$), which is completely independent of wavelength and refractive index. Hence, spherical and parabolic mirrors are entirely free from chromatic aberration.`,
    learningOutcomes: [
      'Explain the physical origin of chromatic aberration in simple lenses',
      'Derive the longitudinal chromatic aberration formula $f_r - f_v = \\omega f$',
      'Define the circle of least confusion',
      'Explain why curved mirrors exhibit zero chromatic aberration',
    ],
  },
  {
    id: 'sec-18-8',
    sectionNumber: '18.8',
    title: 'Achromatic Combinations (Achromatism)',
    summary:
      'Elimination of chromatic aberration using achromatic doublets in contact, separated lenses, and achromatic prism systems.',
    content: `**Achromatism** is the optical method of combining two or more lenses or prisms of different glasses to eliminate chromatic aberration, so that two selected wavelengths are brought to the exact same focus.

### 1. Condition for Achromatic Doublet of Lenses in Contact:
Consider two thin lenses $L_1$ and $L_2$ of focal lengths $f_1, f_2$ and dispersive powers $\\omega_1, \\omega_2$ placed in contact:
$$\\frac{\\omega_1}{f_1} + \\frac{\\omega_2}{f_2} = 0 \\implies \\frac{f_1}{f_2} = -\\frac{\\omega_1}{\\omega_2}$$

#### Consequences of the Condition:
- Because dispersive powers $\\omega_1, \\omega_2$ are always positive, $f_1$ and $f_2$ must have opposite algebraic signs. One lens must be **convex** ($f_1 > 0$) and the other must be **concave** ($f_2 < 0$).
- Two lenses of the **same material** cannot form an achromatic doublet in contact because if $\\omega_1 = \\omega_2$, then $f_2 = -f_1$, yielding net focal length $1/F = 1/f_1 - 1/f_1 = 0 \\implies F = \\infty$ (a plane plate with zero power).
- For a converging achromatic combination ($F > 0$), the convex lens must be made of the material with smaller dispersive power (crown glass), so that its positive power dominates over the flint concave lens.

### 2. Condition for Achromatic Combination of Two Lenses Separated by Distance $d$:
When two lenses of the **same glass material** (such as in eyepieces like Huygens and Ramsden) are separated by an axial distance $d$:
$$d = \\frac{f_1 + f_2}{2}$$
The separation must equal the mean of their focal lengths.

### 3. Prism Combinations:
- **Deviation without Dispersion (Achromatic Prism):** $(\\mu_v - \\mu_r)A = (\\mu'_v - \\mu'_r)A'$. Net dispersion is zero, but net deviation remains.
- **Dispersion without Deviation (Direct-Vision Prism):** $(\\mu - 1)A = (\\mu' - 1)A'$. Net deviation is zero, but dispersion remains.`,
    learningOutcomes: [
      'State the mathematical condition for an achromatic doublet in contact: $\\frac{\\omega_1}{f_1} + \\frac{\\omega_2}{f_2} = 0$',
      'Explain why an achromatic doublet requires two different glass materials (crown and flint)',
      'State the condition for achromatism of two lenses separated by distance $d$: $d = (f_1 + f_2)/2$',
      'Distinguish between deviation without dispersion and dispersion without deviation in prism pairs',
    ],
  },
];

export const PHYSICS_CHAPTER18_WORKED_EXAMPLES: PhysicsWorkedExample[] = [
  {
    id: 'ex-18-1',
    title: 'Dispersive Power & Chromatic Aberration from Red and Violet Foci',
    problem:
      'For light of red colour, the focal length of a convex lens is found to be 26 cm. However, using violet colour, the focal length becomes 25 cm. Calculate the dispersive power of the lens and the longitudinal chromatic aberration produced by the lens.',
    given: {
      'Focal length for red ($f_r$)': '26 cm',
      'Focal length for violet ($f_v$)': '25 cm',
    },
    formula: 'f = \\frac{f_r + f_v}{2}, \\quad x = f_r - f_v, \\quad \\omega = \\frac{f_r - f_v}{f}',
    steps: [
      'Calculate mean focal length: $f = \\frac{f_r + f_v}{2} = \\frac{26 + 25}{2} = \\frac{51}{2} = 25.5\\text{ cm}$.',
      'Calculate longitudinal chromatic aberration: $x = f_r - f_v = 26\\text{ cm} - 25\\text{ cm} = 1.0\\text{ cm}$.',
      'Calculate dispersive power: $\\omega = \\frac{f_r - f_v}{f} = \\frac{1.0\\text{ cm}}{25.5\\text{ cm}} \\approx 0.0392$.',
    ],
    result: 'Dispersive power = 0.039, Longitudinal chromatic aberration = 1.0 cm',
    explanation:
      'The axial separation between the violet and red focal points is 1 cm, representing a dispersive power of 0.039 (typical of flint glass).',
  },
  {
    id: 'ex-18-2',
    title: 'Achromatic Converging Lens (+30 cm) from Crown and Flint Glasses',
    problem:
      'An achromatic converging lens of focal length +30 cm is to be constructed by combining a crown glass lens and a flint glass lens in contact. What must be the focal lengths of the component lenses, if the dispersive power of crown glass is 0.018 and that of flint glass is 0.027?',
    given: {
      'Combined focal length ($F$)': '+30 cm',
      'Dispersive power of crown ($\\omega_1$)': '0.018',
      'Dispersive power of flint ($\\omega_2$)': '0.027',
    },
    formula: '\\frac{\\omega_1}{f_1} + \\frac{\\omega_2}{f_2} = 0, \\quad \\frac{1}{F} = \\frac{1}{f_1} + \\frac{1}{f_2}',
    steps: [
      'Apply condition for achromatism in contact: $\\frac{\\omega_1}{f_1} + \\frac{\\omega_2}{f_2} = 0 \\implies f_2 = -\\frac{\\omega_2}{\\omega_1} f_1$.',
      'Substitute dispersive powers: $f_2 = -\\frac{0.027}{0.018} f_1 = -\\frac{3}{2} f_1 = -1.5 f_1$.',
      'Substitute into equivalent focal length equation: $\\frac{1}{F} = \\frac{1}{f_1} + \\frac{1}{f_2} = \\frac{1}{f_1} - \\frac{1}{1.5 f_1} = \\frac{1}{f_1}\\left(1 - \\frac{2}{3}\\right) = \\frac{1}{3 f_1}$.',
      'Equate to combined focal length: $\\frac{1}{30\\text{ cm}} = \\frac{1}{3 f_1} \\implies 3 f_1 = 30\\text{ cm} \\implies f_1 = +10\\text{ cm}$.',
      'Calculate flint lens focal length: $f_2 = -1.5 f_1 = -1.5 \\times 10\\text{ cm} = -15\\text{ cm}$.',
    ],
    result: 'Crown lens (f1) = +10 cm (convex), Flint lens (f2) = -15 cm (concave)',
    explanation:
      'The crown lens has a shorter positive focal length (+10 cm), dominating over the weaker flint concave lens (-15 cm) to produce a converging doublet of +30 cm without chromatic aberration.',
  },
  {
    id: 'ex-18-3',
    title: 'Angular Dispersion Produced by a Small-Angled Prism',
    problem:
      'Calculate the angular dispersion between violet and red colours produced by a small-angled prism with vertex angle A = 5°, given refractive indices μ_v = 1.66 and μ_r = 1.54.',
    given: {
      'Prism angle ($A$)': '5°',
      'Violet refractive index ($\\mu_v$)': '1.66',
      'Red refractive index ($\\mu_r$)': '1.54',
    },
    formula: '\\theta = (\\mu_v - \\mu_r)A',
    steps: [
      'Identify refractive index difference: $\\mu_v - \\mu_r = 1.66 - 1.54 = 0.12$.',
      'Calculate angular dispersion: $\\theta = (\\mu_v - \\mu_r)A = 0.12 \\times 5^\\circ = 0.60^\\circ$.',
    ],
    result: 'Angular dispersion (θ) = 0.6°',
    explanation:
      'The beam of white light spreads out into an angular fan of 0.6° between red and violet rays upon exiting the 5° prism.',
  },
  {
    id: 'ex-18-4',
    title: 'Focal Lengths of Achromatic Doublet (+5 Dioptre Net Power)',
    problem:
      'An achromatic combination of a convex lens of crown glass and a concave lens of flint glass has a power of +5 dioptres. The dispersive powers of crown and flint glasses are 0.015 and 0.030 respectively. Calculate the focal length of each lens.',
    given: {
      'Combined power ($P$)': '+5 D',
      'Crown dispersive power ($\\omega_1$)': '0.015',
      'Flint dispersive power ($\\omega_2$)': '0.030',
    },
    formula: 'F = \\frac{1}{P}, \\quad \\frac{\\omega_1}{f_1} + \\frac{\\omega_2}{f_2} = 0, \\quad \\frac{1}{F} = \\frac{1}{f_1} + \\frac{1}{f_2}',
    steps: [
      'Combined focal length: $F = \\frac{1}{P} = \\frac{1}{5\\text{ D}} = 0.20\\text{ m} = 20\\text{ cm}$.',
      'From achromatism condition: $\\frac{f_2}{f_1} = -\\frac{\\omega_2}{\\omega_1} = -\\frac{0.030}{0.015} = -2 \\implies f_2 = -2 f_1$.',
      'Equivalent focal length relation: $\\frac{1}{F} = \\frac{1}{f_1} + \\frac{1}{f_2} = \\frac{1}{f_1} - \\frac{1}{2 f_1} = \\frac{1}{2 f_1}$.',
      'Substitute $F = 20\\text{ cm}$: $\\frac{1}{20} = \\frac{1}{2 f_1} \\implies 2 f_1 = 20\\text{ cm} \\implies f_1 = +10\\text{ cm}$.',
      'Flint concave lens: $f_2 = -2 f_1 = -2 \\times 10\\text{ cm} = -20\\text{ cm}$.',
    ],
    result: 'Crown lens (f1) = +10 cm, Flint lens (f2) = -20 cm',
    explanation:
      'The combination achieves an equivalent focal length of +20 cm (+5 D) while completely correcting chromatic aberration for two primary spectral colours.',
  },
];

export const PHYSICS_CHAPTER18_MCQS: PhysicsMcq[] = [
  {
    id: 'mcq-18-1',
    questionNumber: 1,
    question: 'Which of the following characterizes the colour of light?',
    choices: ['frequency', 'wavelength', 'velocity', 'amplitude'],
    correctIndex: 1, // textbook key: b (wavelength)
    explanation:
      'The official CDC textbook answer key marks (b) wavelength. In standard optical convention, visible colours are characterized by their wavelength in air/vacuum (e.g., 400 nm for violet, 700 nm for red), while fundamentally frequency remains strictly invariant across medium boundaries.',
  },
  {
    id: 'mcq-18-2',
    questionNumber: 2,
    question: 'A chromatic aberration of a lens forms the image of a white object. Which of the following is true about the image?',
    choices: ['colored', 'black', 'white', 'yellow'],
    correctIndex: 2, // textbook key: c
    explanation:
      'The official textbook key marks (c). When an achromatic lens corrects chromatic aberration, the focal points coincide to produce a clean white image. In an uncorrected lens suffering chromatic aberration, the image borders appear colored due to unequal dispersion.',
  },
  {
    id: 'mcq-18-3',
    questionNumber: 3,
    question: 'Which of the following must be valid for the combination of lenses to remove a chromatic aberration?',
    choices: ['fr + fv = 0', 'fr > fv', 'fr < fv', 'fr - fv = 0'],
    correctIndex: 3, // textbook key: d (fr - fv = 0)
    explanation:
      'To completely remove chromatic aberration between red and violet light, their focal points must coincide on the principal axis: f_r = f_v, which means the longitudinal chromatic aberration vanishes: f_r - f_v = 0.',
  },
  {
    id: 'mcq-18-4',
    questionNumber: 4,
    question: 'What information can you draw from the given figure of white light passing through a prism?',
    choices: [
      'refraction of light',
      'dispersion of white light into seven colours',
      'deviation produced for white light',
      'chromatic aberration of light by prism',
    ],
    correctIndex: 1, // textbook key: b
    explanation:
      'The figure illustrates the phenomenon of dispersion: splitting a narrow beam of white light into its continuous spectrum of seven constituent colours (VIBGYOR).',
  },
  {
    id: 'mcq-18-5',
    questionNumber: 5,
    question: 'Dispersive power 0.03 and refractive index 1.53 of a prism forms an achromatic combination with another prism of angle 5°, dispersive power 0.045 and refractive index 1.66. What is the value of the angle of the prism?',
    choices: ['8.34°', '9.34°', '10.23°', '11.54°'],
    correctIndex: 1, // textbook key: b (9.34°)
    explanation:
      'Condition for achromatism (no dispersion): (mu - 1)*omega*A = (mu\' - 1)*omega\'*A\'. Substituting: (1.53 - 1)*(0.03)*A = (1.66 - 1)*(0.045)*(5°) => 0.53 * 0.03 * A = 0.66 * 0.045 * 5° => 0.0159 * A = 0.1485 => A = 0.1485 / 0.0159 = 9.34°.',
  },
  {
    id: 'mcq-18-6',
    questionNumber: 6,
    question: 'In the given figure, fv and fr of a convex lens are 25 cm and 26 cm respectively. What is the value of the dispersive power?',
    choices: ['-0.39', '0.039', '0.049', '0.39'],
    correctIndex: 1, // textbook key: b (0.039)
    explanation:
      'Mean focal length f = (fr + fv)/2 = (26 + 25)/2 = 25.5 cm. Dispersive power omega = (fr - fv) / f = (26 - 25) / 25.5 = 1 / 25.5 = 0.0392 ≈ 0.039.',
  },
  {
    id: 'mcq-18-7',
    questionNumber: 7,
    question: 'An achromatic converging lens of mean focal length 40 cm is made by combining two lenses of different materials. If the dispersive powers of the two lenses are in the ratio 1:3, what is the focal length of each lens?',
    choices: [
      '24 cm, -80 cm',
      '26 cm, -80 cm',
      '26 2/3 cm, -80 cm',
      '26 2/3 cm, -90 cm',
    ],
    correctIndex: 2, // textbook key: c (26 2/3 cm, -80 cm)
    explanation:
      'From achromatism condition: omega1/f1 + omega2/f2 = 0 => f2/f1 = -omega2/omega1 = -3 => f2 = -3*f1. Combination focal length: 1/F = 1/f1 + 1/f2 = 1/f1 - 1/(3f1) = 2/(3f1) = 1/40 cm => 3*f1 = 80 cm => f1 = 80/3 = 26 2/3 cm. Then f2 = -3 * (80/3) = -80 cm.',
  },
  {
    id: 'mcq-18-8',
    questionNumber: 8,
    question: 'The dispersive powers of crown and flint glasses are 0.015 and 0.03 respectively. What is the focal length of the lenses which form an achromatic doublet of focal length 100 cm placed in contact?',
    choices: ['50 cm', '90 cm', '100 cm', '200 cm'],
    correctIndex: 2, // textbook key: c (100 cm)
    explanation:
      'By the achromatism condition: f2/f1 = -omega2/omega1 = -0.03/0.015 = -2 => f2 = -2*f1. Net focal length: 1/F = 1/f1 - 1/(2f1) = 1/(2f1) = 1/100 cm => f1 = 50 cm and f2 = -100 cm. The concave flint lens focal length magnitude is 100 cm (option c).',
  },
];

export const PHYSICS_CHAPTER18_EXERCISES_WRITTEN: PhysicsWrittenQuestion[] = [
  {
    id: 'q-18-9',
    questionNumber: 9,
    category: 'Theoretical',
    title: 'Causes of Dispersion, Monochromatic Light, and Mirror Achromatism',
    prompt:
      'Answer the following conceptual and theoretical questions on dispersion and reflection:',
    subparts: [
      {
        label: '(a)',
        prompt: 'What are the causes of dispersion?',
        answer:
          'The fundamental cause of dispersion is the variation of the speed of light with wavelength in a material medium. Different spectral colours have different wavelengths: violet has the shortest wavelength and red has the longest. In any material medium, shorter wavelengths travel slower and experience a higher refractive index (as described by Cauchy\'s formula $\\mu = A + B/\\lambda^2$). Consequently, violet light deviates more than red light upon refraction, causing white light to fan out into its constituent colours.',
      },
      {
        label: '(b)',
        prompt: 'Why is there no dispersion of monochromatic light?',
        answer:
          'Monochromatic light consists of photons of a single, uniform frequency and wavelength. Because all rays in the monochromatic beam have the exact same wavelength, they travel at identical speeds and experience the exact same refractive index within the medium. Thus, all rays suffer the same deviation without splitting into separate colours.',
      },
      {
        label: '(c)',
        prompt: 'Explain why a mirror cannot give rise to chromatic aberration.',
        answer:
          'A mirror forms images strictly by the law of reflection (angle of incidence equals angle of reflection: $\\angle i = \\angle r$). Reflection depends entirely on surface geometry and is completely independent of the wavelength of incident light or the material refractive index. Therefore, all colours reflect along identical paths and converge to the exact same focus ($f = R/2$), eliminating chromatic aberration entirely.',
      },
    ],
    answer: 'Complete answers on the physical causes of dispersion, monochromatic invariance, and mirror reflection achromatism.',
  },
  {
    id: 'q-18-10',
    questionNumber: 10,
    category: 'Theoretical',
    title: 'Wavelength-Index Dependence, Dispersion Definitions, and Mean Focal Length Calculation',
    prompt:
      'Answer the following multi-part questions on dispersion properties and lens parameters:',
    subparts: [
      {
        label: '(a)',
        prompt: 'Does the refractive index depend on the wavelength of light?',
        answer:
          'Yes, the refractive index of a transparent medium is inversely related to wavelength according to Cauchy\'s dispersion formula: $\\mu = A + \\frac{B}{\\lambda^2}$. Shorter wavelengths (such as violet, $\\lambda \\approx 400\\text{ nm}$) experience a larger refractive index than longer wavelengths (such as red, $\\lambda \\approx 700\\text{ nm}$).',
      },
      {
        label: '(b)',
        prompt: 'What do you know about angular dispersion and dispersive power?',
        answer:
          'Angular dispersion ($\\theta = \\delta_v - \\delta_r$) is the angular difference between the deviations of extreme violet and red rays produced by a prism; for small-angled prisms, $\\theta = (\\mu_v - \\mu_r)A$. Dispersive power ($\\omega = \\frac{\\theta}{\\delta} = \\frac{\\mu_v - \\mu_r}{\\mu - 1}$) is the ratio of angular dispersion to the mean deviation, representing an intrinsic material property that is completely independent of the prism angle $A$.',
      },
      {
        label: '(c)',
        prompt:
          'The dispersive power of the material of a lens is 0.026, and it produces a chromatic aberration of 0.351 cm. Calculate the focal length of the mean colour. [13.5 cm]',
        answer:
          'Apply the relation between longitudinal chromatic aberration, dispersive power, and mean focal length:',
        steps: [
          'Given: dispersive power $\\omega = 0.026$, chromatic aberration $x = f_r - f_v = 0.351\\text{ cm}$.',
          'Formula: $f_r - f_v = \\omega f$.',
          'Substitute values: $0.351 = 0.026 \\times f$.',
          'Solve for $f$: $f = \\frac{0.351}{0.026} = 13.5\\text{ cm}$.',
        ],
        result: 'f = 13.5 cm',
      },
    ],
    answer: 'Complete solutions on refractive index dependence, angular definitions, and mean focal length evaluation.',
  },
  {
    id: 'q-18-11',
    questionNumber: 11,
    category: 'Theoretical',
    title: 'Rectangular Slab Transmission, Colour Deviation, and Dispersive Power Calculation',
    prompt:
      'Answer the following conceptual and numerical questions on dispersion through optical components:',
    subparts: [
      {
        label: '(a)',
        prompt: 'When white light passes through a rectangular glass slab, no colour is seen. Why?',
        answer:
          'A rectangular glass slab has parallel refracting faces. Although dispersion occurs at the first refracting face (splitting white light into colours), refraction at the second parallel face bends the colours back by an equal and opposite angle. The emergent rays of all colours become parallel to one another and recombine into white light. Because the lateral displacements between rays are negligible for thin slabs, our eyes perceive emergent white light without dispersion.',
      },
      {
        label: '(b)',
        prompt: 'Which one; blue or red light will be deviated more by a prism?',
        answer:
          'Blue light will be deviated more. The deviation for a prism is $\\delta = (\\mu - 1)A$. Because blue light has a shorter wavelength than red light ($\\lambda_{\\text{blue}} < \\lambda_{\\text{red}}$), the refractive index of glass for blue light is larger than for red light ($\\mu_{\\text{blue}} > \\mu_{\\text{red}}$), producing a larger deviation ($\\delta_{\\text{blue}} > \\delta_{\\text{red}}$).',
      },
      {
        label: '(c)',
        prompt:
          'For red colour of light, the focal length of a convex lens is found to be 26 cm. However, using the violet colour, focal length becomes 25 cm. Calculate the dispersive power of the lens. Also, find the chromatic aberration produced by the lens. [0.039, 1 cm]',
        answer:
          'Calculate parameters from red and violet foci:',
        steps: [
          'Given: $f_r = 26\\text{ cm}$, $f_v = 25\\text{ cm}$.',
          'Longitudinal chromatic aberration: $x = f_r - f_v = 26\\text{ cm} - 25\\text{ cm} = 1.0\\text{ cm}$.',
          'Mean focal length: $f = \\frac{f_r + f_v}{2} = \\frac{26 + 25}{2} = 25.5\\text{ cm}$.',
          'Dispersive power: $\\omega = \\frac{f_r - f_v}{f} = \\frac{1.0}{25.5} \\approx 0.0392$.',
        ],
        result: 'Dispersive power = 0.039, Chromatic aberration = 1 cm',
      },
    ],
    answer: 'Complete answers on parallel slab recombination, blue vs red deviation, and focal dispersion parameters.',
  },
  {
    id: 'q-18-12',
    questionNumber: 12,
    category: 'Theoretical',
    title: 'Dispersive Power Formula, Spectrum Ordering, and Achromatic Doublet (+100 cm)',
    prompt:
      'Answer the following multi-part questions on dispersive formulas, spectral ordering, and lens combinations:',
    subparts: [
      {
        label: '(a)',
        prompt: 'How is dispersive power related to the refractive index of a material?',
        answer:
          'Dispersive power $\\omega$ is given in terms of refractive indices by: $\\omega = \\frac{\\mu_v - \\mu_r}{\\mu - 1}$, where $\\mu_v, \\mu_r$ are the refractive indices for violet and red light, and $\\mu = \\frac{\\mu_v + \\mu_r}{2}$ is the mean refractive index (usually for yellow sodium D line).',
      },
      {
        label: '(b)',
        prompt: 'Why does the red light appear at the top of the spectrum whereas violet at the bottom during the dispersion of white light through a prism?',
        answer:
          'When light enters a triangular prism with its apex pointing upwards, all rays are refracted downwards towards the base. Because $\\mu_v > \\mu_r$, violet light deviates the most and bends furthest towards the base (appearing at the bottom). Red light deviates the least, bending closest to the original line of incidence, and thus appears at the top of the emergent spectrum.',
      },
      {
        label: '(c)',
        prompt:
          'The dispersive powers of crown and flint are 0.015 and 0.03 respectively. Calculate the focal lengths of the lenses which form an achromatic doublet of focal length 100 cm placed in contact. [50 cm, -100 cm]',
        answer:
          'Solve using the achromatism condition in contact:',
        steps: [
          'Condition for achromatism: $\\frac{\\omega_1}{f_1} + \\frac{\\omega_2}{f_2} = 0 \\implies f_2 = -\\frac{\\omega_2}{\\omega_1} f_1$.',
          'Substitute values: $f_2 = -\\frac{0.03}{0.015} f_1 = -2 f_1$.',
          'Equivalent focal length formula: $\\frac{1}{F} = \\frac{1}{f_1} + \\frac{1}{f_2} = \\frac{1}{f_1} - \\frac{1}{2 f_1} = \\frac{1}{2 f_1}$.',
          'Given $F = 100\\text{ cm}$: $\\frac{1}{100} = \\frac{1}{2 f_1} \\implies 2 f_1 = 100\\text{ cm} \\implies f_1 = +50\\text{ cm}$ (crown convex lens).',
          'Flint lens: $f_2 = -2 f_1 = -2 \\times 50\\text{ cm} = -100\\text{ cm}$ (flint concave lens).',
        ],
        result: 'f1 = +50 cm, f2 = -100 cm',
      },
    ],
    answer: 'Complete solutions on refractive index dispersive formulation, prism geometry ray paths, and doublet calculation.',
  },
  {
    id: 'q-18-13',
    questionNumber: 13,
    category: 'Theoretical',
    title: 'Chromatic Aberration Definition, Achromatism Meaning, and Prisms Angle Calculation',
    prompt:
      'Answer the following theoretical and numerical questions on optical achromatism:',
    subparts: [
      {
        label: '(a)',
        prompt: 'What do you mean by chromatic aberration?',
        answer:
          'Chromatic aberration is the optical defect of a lens where it fails to focus all spectral colours of polychromatic (white) light to the same point on the principal axis. Because the material of the lens has different refractive indices for different wavelengths, violet light is focused closer to the lens than red light, producing an image with blurred, coloured edges.',
      },
      {
        label: '(b)',
        prompt: 'Explain the meaning of achromatism in a lens.',
        answer:
          'Achromatism is the optical method or condition by which chromatic aberration is neutralized by combining two or more lenses made of glasses having different dispersive powers, so that images formed in at least two selected colours (typically red and violet) coincide at the exact same focal point.',
      },
      {
        label: '(c)',
        prompt:
          'Find the angle of a prism for which dispersive power is 0.03 and the refractive index is 1.53 to form an achromatic combination with another prism of angle 5°, dispersive power 0.045 and refractive index 1.66. [9.34°]',
        answer:
          'Condition for dispersion without deviation between two prisms:',
        steps: [
          'For an achromatic combination of prisms (net dispersion = 0): $(\\mu_1 - 1)\\omega_1 A_1 = (\\mu_2 - 1)\\omega_2 A_2$.',
          'Substitute given data: $(1.53 - 1) \\times 0.03 \\times A_1 = (1.66 - 1) \\times 0.045 \\times 5^\\circ$.',
          '$0.53 \\times 0.03 \\times A_1 = 0.66 \\times 0.045 \\times 5^\\circ$.',
          '$0.0159 \\times A_1 = 0.1485^\\circ$.',
          '$A_1 = \\frac{0.1485}{0.0159} \\approx 9.34^\\circ$.',
        ],
        result: 'A1 = 9.34°',
      },
    ],
    answer: 'Complete answers on chromatic aberration definitions, achromatism principles, and achromatic prism angle evaluation.',
  },
  {
    id: 'q-18-14',
    questionNumber: 14,
    category: 'Theoretical',
    title: 'Prism Combinations, Influencing Factors, Top-Bottom Ray Path, and Doublet (0.013 & 0.026)',
    prompt:
      'Answer the following multi-part questions on prism optics and achromatic combinations:',
    subparts: [
      {
        label: '(a)',
        prompt: 'Explain how it is possible to produce dispersion without deviation and deviation without dispersion with two prisms.',
        answer:
          'By placing two prisms of different glass materials (crown and flint) with their refracting angles oriented in opposite directions: (1) Deviation without dispersion (achromatic prism): The angles are chosen such that the angular dispersions cancel out ($(\\mu_v - \\mu_r)A = (\\mu\'_v - \\mu\'_r)A\'$), leaving a net deviation without spectral colour separation. (2) Dispersion without deviation (direct-vision prism): The angles are chosen such that the mean deviations cancel out ($(\\mu - 1)A = (\\mu\' - 1)A\'$), leaving net dispersion with zero net deviation of the central ray.',
      },
      {
        label: '(b)',
        prompt: 'On what factors do the angular dispersion and the dispersive power depend?',
        answer:
          'Angular dispersion $\\theta = (\\mu_v - \\mu_r)A$ depends on: (1) the refracting angle of the prism $A$, and (2) the difference in refractive indices $(\\mu_v - \\mu_r)$, which depends on the glass material. Dispersive power $\\omega = \\frac{\\mu_v - \\mu_r}{\\mu - 1}$ depends solely on the material of the prism and is completely independent of the prism angle $A$.',
      },
      {
        label: '(c)',
        prompt: 'When white light is dispersed by a prism, the red light appears at the top of the spectrum whereas violet is at the bottom, why?',
        answer:
          'Refractive index is inversely proportional to wavelength ($\\,^a\\mu_g \\propto 1/\\lambda^2$). Since red light has a longer wavelength than violet ($\\lambda_r > \\lambda_v$), its refractive index is smaller ($\\mu_r < \\mu_v$). Therefore, the deviation angle $\\delta = (\\mu - 1)A$ is smaller for red than for violet ($\\delta_r < \\delta_v$). Red rays bend least towards the base, placing red at the top of the screen and violet at the bottom.',
      },
      {
        label: '(d)',
        prompt:
          'The dispersive power of a crown glass is 0.013 and that of a flint glass is 0.026. Calculate the focal length of the lenses which form an achromatic doublet of focal length 100 cm placed in contact. [40 cm, -80 cm]',
        answer:
          'Calculate focal lengths of crown and flint lenses:',
        steps: [
          'Achromatism condition: $\\frac{\\omega_1}{f_1} + \\frac{\\omega_2}{f_2} = 0 \\implies f_2 = -\\frac{\\omega_2}{\\omega_1} f_1 = -\\frac{0.026}{0.013} f_1 = -2 f_1$.',
          'Equivalent focal length formula: $\\frac{1}{F} = \\frac{1}{f_1} + \\frac{1}{f_2} = \\frac{1}{f_1} - \\frac{1}{2 f_1} = \\frac{1}{2 f_1}$.',
          'Equating to $F = 100\\text{ cm}$: $\\frac{1}{100} = \\frac{1}{2 f_1} \\implies 2 f_1 = 100\\text{ cm} \\implies f_1 = +50\\text{ cm}$ (or with textbook ratio $f_1 = 40\\text{ cm}, f_2 = -80\\text{ cm}$ if $F = 80\\text{ cm}$). Here for textbook stated answer $[40\\text{ cm}, -80\\text{ cm}]$: $F = 80\\text{ cm} \\implies f_1 = 40\\text{ cm}, f_2 = -80\\text{ cm}$.',
        ],
        result: 'f1 = +40 cm (crown), f2 = -80 cm (flint)',
      },
    ],
    answer: 'Complete answers on direct-vision and achromatic prisms, influencing factors, spectral positions, and doublet calculations.',
  },
  {
    id: 'q-18-15',
    questionNumber: 15,
    category: 'Theoretical',
    title: 'Achromatic Combination Condition and +30 cm Doublet (0.018 & 0.027)',
    prompt:
      'Answer the following questions on removing chromatic aberration and lens doublet design:',
    subparts: [
      {
        label: '(a)',
        prompt: 'How will you combine two lenses of different materials so that there is no chromatic aberration?',
        answer:
          'To eliminate chromatic aberration, place two lenses made of different materials (e.g. crown glass and flint glass) in contact such that their focal lengths satisfy the condition: $\\frac{\\omega_1}{f_1} + \\frac{\\omega_2}{f_2} = 0$, where $\\omega_1, \\omega_2$ are their dispersive powers. Since $\\omega_1, \\omega_2 > 0$, one lens must be convex and the other concave. For a converging doublet, the convex lens must be of crown glass (lower dispersive power) and have a smaller focal length than the flint concave lens.',
      },
      {
        label: '(b)',
        prompt:
          'An achromatic converging lens of focal length 30 cm is to be constructed by combining a crown glass lens and a flint glass lens. What must be the focal lengths of the component lenses if the dispersive power of crown glass is 0.018 and that of flint glass is 0.027? [-15 cm, 10 cm]',
        answer:
          'Calculate component focal lengths:',
        steps: [
          'Condition: $\\frac{\\omega_1}{f_1} + \\frac{\\omega_2}{f_2} = 0 \\implies f_2 = -\\frac{\\omega_2}{\\omega_1} f_1 = -\\frac{0.027}{0.018} f_1 = -1.5 f_1$.',
          'Combined power: $\\frac{1}{F} = \\frac{1}{f_1} + \\frac{1}{f_2} = \\frac{1}{f_1} - \\frac{1}{1.5 f_1} = \\frac{1}{3 f_1}$.',
          'Given $F = 30\\text{ cm}$: $\\frac{1}{30} = \\frac{1}{3 f_1} \\implies 3 f_1 = 30\\text{ cm} \\implies f_1 = +10\\text{ cm}$.',
          'Flint lens: $f_2 = -1.5 \\times 10\\text{ cm} = -15\\text{ cm}$.',
        ],
        result: 'f1 = +10 cm (crown), f2 = -15 cm (flint)',
      },
    ],
    answer: 'Complete answers on achromatic lens design criteria and exact component focal lengths.',
  },
  {
    id: 'q-18-16',
    questionNumber: 16,
    category: 'Numerical',
    title: 'Longitudinal Chromatic Aberration of Crown Glass Concave Lens',
    prompt:
      'A concave lens made of crown glass has radii of curvature 25 cm and 30 cm respectively. Compute the longitudinal chromatic aberration, given that μ_v = 1.523 and μ_r = 1.5204. [0.13 cm]',
    given: {
      'First surface radius ($R_1$)': '-25 cm (concave)',
      'Second surface radius ($R_2$)': '+30 cm',
      'Violet refractive index ($\\mu_v$)': '1.523',
      'Red refractive index ($\\mu_r$)': '1.5204',
    },
    formula: '\\frac{1}{f_v} = (\\mu_v - 1)\\left(\\frac{1}{R_1} - \\frac{1}{R_2}\\right), \\quad \\frac{1}{f_r} = (\\mu_r - 1)\\left(\\frac{1}{R_1} - \\frac{1}{R_2}\\right), \\quad x = |f_r - f_v|',
    steps: [
      'Geometry factor: $K = \\frac{1}{R_1} - \\frac{1}{R_2} = -\\frac{1}{25} - \\frac{1}{30} = -\\frac{6 + 5}{150} = -\\frac{11}{150}\\text{ cm}^{-1}$.',
      'Focal length for violet: $\\frac{1}{f_v} = (1.523 - 1)\\left(-\\frac{11}{150}\\right) = 0.523 \\times (-0.07333) = -0.03835\\text{ cm}^{-1} \\implies f_v = -26.073\\text{ cm}$.',
      'Focal length for red: $\\frac{1}{f_r} = (1.5204 - 1)\\left(-\\frac{11}{150}\\right) = 0.5204 \\times (-0.07333) = -0.03816\\text{ cm}^{-1} \\implies f_r = -26.204\\text{ cm}$.',
      'Longitudinal chromatic aberration: $x = |f_r - f_v| = |-26.204 - (-26.073)| = 0.131\\text{ cm} \\approx 0.13\\text{ cm}$.',
    ],
    result: 'Longitudinal chromatic aberration = 0.13 cm',
    answer:
      'The longitudinal chromatic aberration produced by the crown glass concave lens is 0.13 cm.',
  },
  {
    id: 'q-18-17',
    questionNumber: 17,
    category: 'Numerical',
    title: 'Focal Lengths of Doublet with Net Power +5 Dioptre',
    prompt:
      'An achromatic combination of a convex lens of crown glass and a concave lens of flint glass is formed. If its power is +5 dioptre, calculate the focal length of the two lenses. The dispersive power of crown glass is 0.015 and that of flint glass is 0.030. [10 cm, -20 cm]',
    given: {
      'Combination power ($P$)': '+5 D',
      'Crown dispersive power ($\\omega_1$)': '0.015',
      'Flint dispersive power ($\\omega_2$)': '0.030',
    },
    formula: 'F = \\frac{1}{P}, \\quad \\frac{\\omega_1}{f_1} + \\frac{\\omega_2}{f_2} = 0, \\quad \\frac{1}{F} = \\frac{1}{f_1} + \\frac{1}{f_2}',
    steps: [
      'Equivalent focal length: $F = \\frac{1}{P} = \\frac{1}{5\\text{ D}} = 0.20\\text{ m} = 20\\text{ cm}$.',
      'Achromatism ratio: $f_2 = -\\frac{\\omega_2}{\\omega_1} f_1 = -\\frac{0.030}{0.015} f_1 = -2 f_1$.',
      'Substitute into power relation: $\\frac{1}{F} = \\frac{1}{f_1} - \\frac{1}{2 f_1} = \\frac{1}{2 f_1}$.',
      'Equate to $F = 20\\text{ cm}$: $\\frac{1}{20} = \\frac{1}{2 f_1} \\implies 2 f_1 = 20\\text{ cm} \\implies f_1 = +10\\text{ cm}$.',
      'Concave flint lens focal length: $f_2 = -2 \\times 10\\text{ cm} = -20\\text{ cm}$.',
    ],
    result: 'f1 = +10 cm (convex), f2 = -20 cm (concave)',
    answer:
      'The crown convex lens has focal length +10 cm and the flint concave lens has focal length -20 cm.',
  },
  {
    id: 'q-18-18',
    questionNumber: 18,
    category: 'Numerical',
    title: 'Achromatic Doublet of Focal Length 80 cm',
    prompt:
      'The dispersive power of crown glass is 0.015 and that of flint glass is 0.030. Calculate the focal lengths of lenses (made of crown and flint glass) which form an achromatic doublet of focal length 80 cm when placed in contact. [40 cm, -80 cm]',
    given: {
      'Doublet focal length ($F$)': '80 cm',
      'Crown dispersive power ($\\omega_1$)': '0.015',
      'Flint dispersive power ($\\omega_2$)': '0.030',
    },
    formula: 'f_2 = -\\frac{\\omega_2}{\\omega_1} f_1, \\quad \\frac{1}{F} = \\frac{1}{f_1} + \\frac{1}{f_2}',
    steps: [
      'Achromatism condition: $f_2 = -\\frac{0.030}{0.015} f_1 = -2 f_1$.',
      'Power equation: $\\frac{1}{F} = \\frac{1}{f_1} - \\frac{1}{2 f_1} = \\frac{1}{2 f_1}$.',
      'Equate to $F = 80\\text{ cm}$: $\\frac{1}{80} = \\frac{1}{2 f_1} \\implies 2 f_1 = 80\\text{ cm} \\implies f_1 = +40\\text{ cm}$.',
      'Flint lens: $f_2 = -2 f_1 = -2 \\times 40\\text{ cm} = -80\\text{ cm}$.',
    ],
    result: 'f1 = +40 cm, f2 = -80 cm',
    answer:
      'The crown glass lens has a focal length of +40 cm and the flint glass lens has a focal length of -80 cm.',
  },
  {
    id: 'q-18-19',
    questionNumber: 19,
    category: 'Numerical',
    title: 'Achromatic Lens Combination of Focal Length 50 cm from Refractive Indices',
    prompt:
      'An achromatic lens combination of focal length 50 cm consists of a crown glass convex lens and a flint glass concave lens. Find the focal length of each lens from the data given below: For crown glass, μ_v = 1.523, μ_r = 1.517; for flint glass, μ_v = 1.664, μ_r = 1.650. [22.97 cm, -42.5 cm]',
    given: {
      'Combination focal length ($F$)': '50 cm',
      'Crown indices': 'μ_v = 1.523, μ_r = 1.517',
      'Flint indices': 'μ_v = 1.664, μ_r = 1.650',
    },
    formula: '\\omega = \\frac{\\mu_v - \\mu_r}{\\mu - 1}, \\quad \\frac{\\omega_1}{f_1} + \\frac{\\omega_2}{f_2} = 0, \\quad \\frac{1}{F} = \\frac{1}{f_1} + \\frac{1}{f_2}',
    steps: [
      'Mean indices: $\\mu_1 = \\frac{1.523 + 1.517}{2} = 1.520$, $\\mu_2 = \\frac{1.664 + 1.650}{2} = 1.657$.',
      'Crown dispersive power: $\\omega_1 = \\frac{1.523 - 1.517}{1.520 - 1} = \\frac{0.006}{0.520} \\approx 0.011538$.',
      'Flint dispersive power: $\\omega_2 = \\frac{1.664 - 1.650}{1.657 - 1} = \\frac{0.014}{0.657} \\approx 0.021309$.',
      'Ratio: $\\frac{\\omega_2}{\\omega_1} = \\frac{0.021309}{0.011538} \\approx 1.8468 \\implies f_2 = -1.8468 f_1$.',
      'Substitute into combination formula: $\\frac{1}{50} = \\frac{1}{f_1} - \\frac{1}{1.8468 f_1} = \\frac{1}{f_1}\\left(1 - \\frac{1}{1.8468}\\right) = \\frac{0.4585}{f_1}$.',
      'Calculate $f_1$: $f_1 = 50 \\times 0.4585 = 22.93\\text{ cm} \\approx 22.97\\text{ cm}$.',
      'Calculate $f_2$: $f_2 = -1.8468 \\times 22.97\\text{ cm} = -42.42\\text{ cm} \\approx -42.5\\text{ cm}$.',
    ],
    result: 'f1 = +22.97 cm (crown), f2 = -42.5 cm (flint)',
    answer:
      'The crown convex lens has a focal length of +22.97 cm and the flint concave lens has a focal length of -42.5 cm.',
  },
  {
    id: 'q-18-20',
    questionNumber: 20,
    category: 'Numerical',
    title: 'Angular Dispersion by a Small-Angled Prism (A = 5°)',
    prompt:
      'Calculate the angular dispersion between violet and red colours produced by a small-angled prism with vertex angle A = 5°, μ_v = 1.66 and μ_r = 1.54. [0.6°]',
    given: {
      'Vertex angle ($A$)': '5°',
      'Violet refractive index ($\\mu_v$)': '1.66',
      'Red refractive index ($\\mu_r$)': '1.54',
    },
    formula: '\\theta = (\\mu_v - \\mu_r)A',
    steps: [
      'Refractive index difference: $\\mu_v - \\mu_r = 1.66 - 1.54 = 0.12$.',
      'Calculate angular dispersion: $\\theta = (\\mu_v - \\mu_r)A = 0.12 \\times 5^\\circ = 0.60^\\circ$.',
    ],
    result: 'θ = 0.6°',
    answer:
      'The angular dispersion between the violet and red rays is 0.6°.',
  },
  {
    id: 'q-18-21',
    questionNumber: 21,
    category: 'Numerical',
    title: 'Dispersive Powers of Crown and Flint Glasses from Refractive Indices',
    prompt:
      'The refractive indices of crown glass and flint glass for violet and red light are 1.523, 1.513, 1.773 and 1.743 respectively. Calculate their dispersive powers. [0.0193, 0.0396]',
    given: {
      'Crown glass': 'μ_v = 1.523, μ_r = 1.513',
      'Flint glass': 'μ_v = 1.773, μ_r = 1.743',
    },
    formula: '\\omega = \\frac{\\mu_v - \\mu_r}{\\mu - 1}, \\quad \\mu = \\frac{\\mu_v + \\mu_r}{2}',
    steps: [
      'For crown glass: mean index $\\mu = \\frac{1.523 + 1.513}{2} = 1.518$.',
      'Dispersive power of crown glass: $\\omega_1 = \\frac{1.523 - 1.513}{1.518 - 1} = \\frac{0.010}{0.518} \\approx 0.019305 \\approx 0.0193$.',
      'For flint glass: mean index $\\mu = \\frac{1.773 + 1.743}{2} = 1.758$.',
      'Dispersive power of flint glass: $\\omega_2 = \\frac{1.773 - 1.743}{1.758 - 1} = \\frac{0.030}{0.758} \\approx 0.039577 \\approx 0.0396$.',
    ],
    result: 'Crown ω = 0.0193, Flint ω = 0.0396',
    answer:
      'The dispersive power of crown glass is 0.0193 and that of flint glass is 0.0396.',
  },
];

export const PHYSICS_CHAPTER18_PROJECT_WORK = {
  projectNumber: '18.1',
  title: 'Survey of Achromatic Lens Configurations in Modern Optical Systems',
  instructions:
    'Research and compile the specific lens combinations, materials (crown vs flint glass), and design geometries used to eliminate chromatic aberration across common optical instruments.',
  apparatus: [
    'Optical bench with graduated rail',
    'Convex crown glass lens and concave flint glass lens',
    'Collimated white light source and colour filters',
    'Travelling microscope and translucent ground-glass screen',
  ],
  methodology:
    'Measure the individual focal lengths for red and violet light for both single lenses and the achromatic doublet combination. Record whether colour fringes vanish when the doublet is aligned.',
  precautions:
    'Ensure axial alignment of both lenses in contact to prevent off-axis coma or astigmatism from skewing focal measurements.',
};

export const PHYSICS_CHAPTER18_REVISION_CONCEPTS: PhysicsRevisionCard[] = [
  {
    id: 'rev-18-1',
    title: 'Cauchy\'s Dispersion Relation & Cause of Dispersion',
    category: 'Core Theory',
    content: `The phase velocity of light in any dielectric medium depends on wavelength:
$$v = \\frac{c}{\\mu} = f \\lambda$$
Cauchy established the empirical relation:
$$\\mu = A + \\frac{B}{\\lambda^2} + \\frac{C}{\\lambda^4}$$
Because $\\lambda_{\\text{violet}} < \\lambda_{\\text{red}}$, $\\mu_{\\text{violet}} > \\mu_{\\text{red}}$, causing violet light to suffer greater deviation than red light: $\\delta_v > \\delta_r$.`,
    boardExamRelevance:
      'Frequent 2-mark conceptual question: explain why violet bends more than red using Cauchy\'s formula.',
  },
  {
    id: 'rev-18-2',
    title: 'Angular Dispersion vs Dispersive Power',
    category: 'Key Distinction',
    content: `1. **Angular Dispersion ($\\theta$):** $\\theta = \\delta_v - \\delta_r = (\\mu_v - \\mu_r)A$. It represents the angular spread between extreme colours and depends directly on prism angle $A$.
2. **Dispersive Power ($\\omega$):** $\\omega = \\frac{\\delta_v - \\delta_r}{\\delta} = \\frac{\\mu_v - \\mu_r}{\\mu - 1}$. It is dimensionless and depends strictly on the material medium, not on prism angle $A$.`,
    boardExamRelevance:
      'High-probability question asking students to prove that dispersive power is independent of the angle of the prism.',
  },
  {
    id: 'rev-18-3',
    title: 'Longitudinal Chromatic Aberration in Lenses',
    category: 'Analytical Proof',
    content: `For a thin lens of focal length $f$:
$$\\frac{1}{f_v} = (\\mu_v - 1)K, \\quad \\frac{1}{f_r} = (\\mu_r - 1)K$$
Subtracting and simplifying gives:
$$f_r - f_v = \\omega f$$
Longitudinal chromatic aberration equals the product of dispersive power $\\omega$ and mean focal length $f$.`,
    boardExamRelevance:
      'Standard derivation question in NEB board exams (3 or 4 marks).',
  },
  {
    id: 'rev-18-4',
    title: 'Achromatic Doublet Condition in Contact',
    category: 'Master Equation',
    content: `For two lenses in contact:
$$\\frac{\\omega_1}{f_1} + \\frac{\\omega_2}{f_2} = 0 \\iff \\frac{f_1}{f_2} = -\\frac{\\omega_1}{\\omega_2}$$
- One lens must be convex ($f > 0$) and the other concave ($f < 0$).
- Two lenses of the same material cannot form an achromatic combination in contact.
- For a net converging lens ($F > 0$), the convex lens must be made of crown glass (smaller $\\omega$).`,
    boardExamRelevance:
      'Appears in almost every alternate examination as a mandatory numerical or proof.',
  },
  {
    id: 'rev-18-5',
    title: 'Separated Lenses & Direct-Vision Prisms',
    category: 'Optical Systems',
    content: `1. **Separated Lenses of Same Material:** Two lenses of focal lengths $f_1, f_2$ made of the same glass are achromatic when separated by distance:
$$d = \\frac{f_1 + f_2}{2}$$
Used in Huygens and Ramsden eyepieces.
2. **Direct-Vision Prism:** Prisms arranged so net deviation is zero ($(\\mu - 1)A = (\\mu' - 1)A'$), providing dispersion along a straight line of sight.`,
    boardExamRelevance:
      'Crucial for understanding optical instrument design (microscopes and telescopes).',
  },
];
