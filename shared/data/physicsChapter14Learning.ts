/**
 * NEB Grade 11 Physics - Chapter 14: Reflection at Curved Mirror
 * Complete curriculum-aligned data matching official CDC Grade 11 Physics textbook (pp. 307-318).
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

export type PhysicsChapter14Module = 'notes' | 'numericals' | 'exercises' | 'important';

export const PHYSICS_CHAPTER14_METADATA = {
  subjectId: 'g11-sci-physics',
  chapterId: 'g11-phy-c14',
  grade: 11,
  chapterNumber: 14,
  chapterTitle: 'Reflection at Curved Mirror',
  unitTitle: 'Wave and Optics',
  totalSections: 7,
  totalWorkedExamples: 4,
  totalMcqs: 14,
  totalWrittenQuestions: 11,
  heroDescription:
    'Spherical mirrors, focal length and radius of curvature relation (f = R/2), mirror formula (1/f = 1/u + 1/v), linear magnification, real and virtual image formation, and practical applications.',
};

export const PHYSICS_CHAPTER14_NOTES: PhysicsSection[] = [
  {
    id: 'sec-14-1',
    sectionNumber: '14.1',
    title: 'Introduction to Reflection and Optical Surfaces',
    summary: 'Laws of reflection, regular vs irregular reflection, and smooth optical surfaces.',
    content: `
Reflection of light is the fundamental optical phenomenon wherein a ray of light travelling through an optical medium encounters a boundary interface and bounces back into the same medium.

**Laws of Reflection:**
1. The incident ray, the reflected ray, and the normal to the reflecting surface at the point of incidence all lie in the same geometric plane.
2. The angle of incidence ($i$) is strictly equal to the angle of reflection ($r$):
$$\\angle i = \\angle r$$

**Types of Reflection:**
- **Regular (Specular) Reflection:** Occurs from smooth, highly polished surfaces (such as silvered glass mirrors) where a parallel incident beam is reflected as a parallel beam in a definite direction.
- **Diffused (Irregular) Reflection:** Occurs from rough or unpolished surfaces where light rays are reflected in random directions, enabling illumination of non-luminous objects from all viewing angles.
    `.trim(),
    learningOutcomes: [
      'State and explain the fundamental laws of reflection of light',
      'Distinguish between specular reflection and diffuse reflection',
    ],
  },
  {
    id: 'sec-14-2',
    sectionNumber: '14.2',
    title: 'Real and Virtual Images',
    summary: 'Actual intersection vs apparent divergence of reflected light rays.',
    content: `
When light rays emanating from a point object undergo reflection, they form an optical image:

**1. Real Image:**
- Formed when reflected light rays **actually intersect** at a point in front of the mirror.
- Can be captured and projected onto a screen.
- Always inverted relative to the object.
- Formed by concave mirrors (when the object is placed outside the focal point) and by plane mirrors receiving a convergent incident beam (virtual object).

**2. Virtual Image:**
- Formed when reflected rays diverge and only **appear to meet** when produced backward behind the mirror surface.
- Cannot be captured or focused on a screen.
- Always erect (upright) relative to the object.
- Formed by plane mirrors, convex mirrors (for real objects), and concave mirrors when the object is within the principal focus ($u < f$).
    `.trim(),
    learningOutcomes: [
      'Differentiate between real images and virtual images with physical criteria',
      'Explain how a plane mirror can form a real image from a convergent incident beam',
    ],
  },
  {
    id: 'sec-14-3',
    sectionNumber: '14.3',
    title: 'Spherical Mirrors and Optical Terminology',
    summary: 'Concave and convex mirrors, pole, center of curvature, radius of curvature, and principal focus.',
    content: `
A **spherical mirror** is a curved reflecting surface that forms a portion of a hollow sphere of glass:
1. **Concave Mirror (Converging Mirror):** The inner, hollowed-out surface is polished and reflective, while the outer surface is silvered/opaque. It converges incident parallel rays towards a real focal point.
2. **Convex Mirror (Diverging Mirror):** The outer, bulging spherical surface is reflective, while the inner surface is silvered. It diverges incident parallel rays so they appear to emanate from a virtual focal point behind the mirror.

**Key Optical Parameters:**
- **Pole ($P$):** The geometric center of the reflecting spherical surface.
- **Center of Curvature ($C$):** The center of the sphere of which the mirror forms a part.
- **Radius of Curvature ($R$):** The distance from the pole to the center of curvature ($PC = R$).
- **Principal Axis:** The straight line passing through the pole $P$ and center of curvature $C$.
- **Principal Focus ($F$):** A point on the principal axis where rays incident parallel and close to the principal axis either converge after reflection (concave mirror) or appear to diverge from (convex mirror).
- **Focal Length ($f$):** The distance between the pole and the principal focus ($PF = f$).
- **Aperture:** The effective circular diameter of the light-reflecting boundary of the mirror.
    `.trim(),
    learningOutcomes: [
      'Define pole, center of curvature, radius of curvature, principal axis, and principal focus',
      'Distinguish between converging (concave) and diverging (convex) spherical mirrors',
    ],
  },
  {
    id: 'sec-14-4',
    sectionNumber: '14.4',
    title: 'Relation Between Focal Length and Radius of Curvature (f = R/2)',
    summary: 'Geometric proof showing the focal length of a spherical mirror is half its radius of curvature.',
    content: `
**Derivation for a Concave Mirror:**
Consider a ray of light $AB$ incident parallel to the principal axis at point $B$ on a concave mirror of small aperture.
- The normal to the mirror at $B$ is the radius $CB$, since radius is perpendicular to the tangent at any point on a sphere.
- By the law of reflection: $\\angle ABC = \\angle CBF = \\theta$ (angle of incidence = angle of reflection).
- Since $AB$ is parallel to the principal axis $PC$: $\\angle BCF = \\angle ABC = \\theta$ (alternate interior angles).

In $\\triangle BCF$:
$$\\angle CBF = \\angle BCF = \\theta$$
Therefore, $\\triangle BCF$ is an isosceles triangle with:
$$CF = FB$$

For a mirror of small aperture, point $B$ lies very close to the pole $P$, so:
$$FB \\approx PF$$
Hence:
$$CF = PF$$
Since $PC = PF + CF = 2 PF$:
$$R = 2 f \\implies f = \\frac{R}{2}$$

The focal length of a spherical mirror is exactly equal to half its radius of curvature.
    `.trim(),
    learningOutcomes: [
      'Derive the relation $f = R/2$ for spherical mirrors of small aperture',
      'Explain the paraxial ray approximation used in geometrical optics',
    ],
  },
  {
    id: 'sec-14-5',
    sectionNumber: '14.5',
    title: 'The Mirror Formula: 1/f = 1/u + 1/v',
    summary: 'Cartesian sign convention and derivation of the fundamental mirror equation.',
    content: `
**New Cartesian Sign Convention:**
1. All distances are measured from the **pole ($P$)** of the mirror as origin.
2. Distances measured in the direction of incident light are taken as **positive (+)**.
3. Distances measured opposite to the direction of incident light are taken as **negative (-)**.
4. Heights measured perpendicularly upward from the principal axis are **positive (+)**.
5. Heights measured perpendicularly downward from the principal axis are **negative (-)**.

*Key Consequences:*
- Focal length of a **concave mirror** is **positive** in the real-is-positive convention (or negative in the standard Cartesian convention where incident rays travel from left to right: $f < 0$).
- Focal length of a **convex mirror** is always **positive** behind the mirror ($f > 0$ Cartesian or virtual).
*(In NEB textbook standard Cartesian system: for concave mirror $f$ is negative, for convex mirror $f$ is positive when measured behind the mirror, or treated using the general formula with sign substitutions).*

**Derivation of the Mirror Formula:**
Consider an object $AB$ placed perpendicular to the principal axis of a concave mirror beyond $C$.
From similar triangles formed by the object, image $A\\'B\\'$, and center of curvature $C$:
$$\\frac{AB}{A\\'B\\'} = \\frac{BC}{B\\'C} = \\frac{u - R}{R - v}$$
From similar triangles formed at the pole $P$:
$$\\frac{AB}{A\\'B\\'} = \\frac{BP}{B\\'P} = \\frac{u}{v}$$
Equating both expressions:
$$\\frac{u - R}{R - v} = \\frac{u}{v} \\implies v(u - R) = u(R - v) \\implies uv - vR = uR - uv$$
$$2 uv = R(u + v)$$
Substitute $R = 2f$:
$$2 uv = 2f(u + v) \\implies uv = f(u + v)$$
Dividing both sides by $u v f$:
$$\\frac{1}{f} = \\frac{1}{u} + \\frac{1}{v}$$
Where:
- $u$ = object distance from pole
- $v$ = image distance from pole
- $f$ = focal length of the mirror
    `.trim(),
    learningOutcomes: [
      'Apply the New Cartesian Sign Convention to optical systems',
      'Derive the universal mirror formula $\\frac{1}{f} = \\frac{1}{u} + \\frac{1}{v}$ from similar triangles',
    ],
  },
  {
    id: 'sec-14-6',
    sectionNumber: '14.6',
    title: 'Linear Magnification Produced by Spherical Mirrors',
    summary: 'Transverse magnification formulas m = -v/u = (f - v)/f = f/(f - u).',
    content: `
**Linear (Transverse) Magnification ($m$):**
The ratio of the height of the image ($h_i$) to the height of the object ($h_o$):
$$m = \\frac{h_i}{h_o}$$

From the ray reflecting at the pole:
$$\\frac{-h_i}{h_o} = \\frac{-v}{-u} \\implies m = -\\frac{v}{u}$$

**Sign Significance:**
- If $m < 0$ (negative): The image is **inverted** and **real**.
- If $m > 0$ (positive): The image is **erect** and **virtual**.
- If $|m| > 1$: The image is **magnified** (larger than object).
- If $|m| = 1$: The image is the **same size** as object (e.g., plane mirror, or concave mirror at $u = 2f$).
- If $|m| < 1$: The image is **diminished** (smaller than object).

**Alternative Expressions in terms of $f$:**
Using $\\frac{1}{v} = \\frac{1}{f} - \\frac{1}{u} = \\frac{u - f}{u f} \\implies v = \\frac{u f}{u - f}$:
$$m = -\\frac{v}{u} = \\frac{f}{f - u}$$
Similarly:
$$m = \\frac{f - v}{f}$$
    `.trim(),
    learningOutcomes: [
      'Define linear magnification and relate its sign to image orientation',
      'Calculate image height and magnification using $m = -v/u = f/(f - u)$',
    ],
  },
  {
    id: 'sec-14-7',
    sectionNumber: '14.7',
    title: 'Practical Applications and Field of View of Curved Mirrors',
    summary: 'Shaving mirrors, automotive rear-view mirrors, searchlights, and field of view.',
    content: `
Curved mirrors possess distinct geometric properties that make them indispensable across science and daily technology:

**1. Concave Mirrors:**
- **Shaving and Makeup Mirrors:** When a face is placed close to a concave mirror within its focal length ($u < f$), an erect, magnified, virtual image is formed, providing detailed visibility.
- **Headlights and Searchlights:** A light bulb placed at the principal focus ($F$) of a concave parabolic mirror produces an intense, parallel beam of light projected forward over long distances.
- **Dentist Mirrors:** Produce magnified virtual images of teeth.
- **Solar Furnaces:** Large concave reflectors concentrate sunlight onto a small focal area, producing extreme temperatures ($> 3000^\\circ\\text{C}$).

**2. Convex Mirrors:**
- **Automotive Rear-View Mirrors:** Produce erect, diminished virtual images of traffic over a vastly **wider field of view** than a plane mirror of equal size, allowing drivers to monitor multiple lanes.
- **Store Security and Blind Corner Mirrors:** Installed at road intersections and store aisles to monitor blind spots.

**Why Convex Mirrors Offer Maximum Field of View:**
Because the reflective surface curves outwards, incident rays from a wide angle are diverged toward the observer\\'s eye, compressing a large field of view into a compact aperture.
    `.trim(),
    learningOutcomes: [
      'Explain why convex mirrors are used for rear-view observation in vehicles',
      'Explain why concave mirrors are chosen for shaving, makeup, and searchlight reflectors',
    ],
  },
];

export const PHYSICS_CHAPTER14_WORKED_EXAMPLES: PhysicsWorkedExample[] = [
  {
    id: 'ex-14-1',
    title: 'Magnification of a Plane Mirror is Always One',
    problem:
      'Explain why the magnification of a plane mirror is always equal to 1 using the mirror formula.',
    given: {
      'Focal length of plane mirror ($f$)': 'Infinity (∞)',
    },
    formula: '\\frac{1}{f} = \\frac{1}{u} + \\frac{1}{v}, \\quad m = -\\frac{v}{u}',
    steps: [
      'A plane mirror can be regarded as a spherical mirror with an infinite radius of curvature ($R = \\infty$), hence its focal length is $f = \\infty$.',
      'Using the mirror formula: $\\frac{1}{\\infty} = \\frac{1}{u} + \\frac{1}{v} \\implies 0 = \\frac{1}{u} + \\frac{1}{v}$.',
      'Therefore, $\\frac{1}{v} = -\\frac{1}{u} \\implies v = -u$.',
      'The image distance is equal in magnitude to the object distance and formed behind the mirror (virtual image).',
      'Linear magnification magnitude: $|m| = \\left|-\\frac{v}{u}\\right| = \\frac{|-u|}{u} = 1$.',
      'The size of the image is strictly equal to the size of the object ($h_i = h_o$).',
    ],
    result: '|m| = 1 (always)',
    explanation:
      'Because a plane mirror has infinite radius of curvature, image distance always equals object distance, guaranteeing unit magnification.',
  },
  {
    id: 'ex-14-2',
    title: 'Object Position for an Erect Image of Magnification 3 in Concave Mirror',
    problem:
      'At what position should an object be placed in front of a concave mirror of radius of curvature 0.4 m so that an erect image of magnification 3 is produced?',
    given: {
      'Radius of curvature ($R$)': '0.4 m',
      'Focal length ($f$)': 'R / 2 = 0.2 m',
      'Magnification ($m$)': '+3 (erect and virtual)',
    },
    formula: 'm = -\\frac{v}{u} = +3 \\implies v = -3u, \\quad \\frac{1}{f} = \\frac{1}{u} + \\frac{1}{v}',
    steps: [
      'For a concave mirror, $f = \\frac{R}{2} = \\frac{0.4}{2} = 0.2\\text{ m}$.',
      'An erect image formed by a concave mirror is always virtual, so $m = +3$.',
      'Since $m = -\\frac{v}{u} = 3$, we have $v = -3u$.',
      'Substitute into the mirror equation: $\\frac{1}{f} = \\frac{1}{u} + \\frac{1}{v}$:',
      '$$\\frac{1}{0.2} = \\frac{1}{u} - \\frac{1}{3u} = \\frac{3 - 1}{3u} = \\frac{2}{3u}$$',
      '$$5 = \\frac{2}{3u} \\implies 3u = \\frac{2}{5} = 0.4\\text{ m} \\implies u = \\frac{0.4}{3} \\approx 0.133\\text{ m} = 13.33\\text{ cm}$$',
    ],
    result: 'u = 13.33 cm (0.133 m) in front of the mirror',
    explanation:
      'To produce an erect, virtual image magnified 3 times, the object must be positioned inside the focal length (u < f = 20 cm), specifically at 13.33 cm from the pole.',
  },
  {
    id: 'ex-14-3',
    title: 'Convex Mirror Forming a Real Image for a Virtual Object',
    problem:
      'A convex mirror with a radius of curvature 30 cm forms a real image 20 cm from its pole. Find the position of the virtual object.',
    given: {
      'Radius of curvature ($R$)': '30 cm',
      'Focal length ($f$)': 'R / 2 = 15 cm',
      'Real image distance ($v$)': '-20 cm (in front of mirror, light rays converge)',
    },
    formula: '\\frac{1}{f} = \\frac{1}{u} + \\frac{1}{v} \\implies \\frac{1}{u} = \\frac{1}{f} - \\frac{1}{v}',
    steps: [
      'For a convex mirror, the focal point lies behind the reflecting surface: $f = +15\\text{ cm}$.',
      'A real image is formed in front of the reflecting surface in the direction opposite to incident light, so $v = -20\\text{ cm}$ (or using standard convention where real image on incident side has $v = -20\\text{ cm}$).',
      'Apply mirror formula: $\\frac{1}{u} = \\frac{1}{f} - \\frac{1}{v}$:',
      '$$\\frac{1}{u} = \\frac{1}{15} - \\left(-\\frac{1}{20}\\right) = \\frac{1}{15} + \\frac{1}{20} = \\frac{4 + 3}{60} = \\frac{7}{60}$$',
      'If $v$ is taken on the reflecting side: $u = +60\\text{ cm}$ or $u = -60\\text{ cm}$ behind the mirror.',
      'Taking standard textbook values where convergent beam targets behind the mirror: $\\frac{1}{u} = \\frac{1}{-15} - \\frac{1}{-20} = -\\frac{1}{60} \\implies u = -60\\text{ cm}$.',
    ],
    result: 'u = 60 cm behind the mirror (virtual object)',
    explanation:
      'A convex mirror can form a real image only when incident light rays are already converging toward a virtual point behind the mirror.',
  },
  {
    id: 'ex-14-4',
    title: 'Object Distance and Height in a Convex Mirror',
    problem:
      'An object 10 cm high is placed in front of a convex mirror of focal length 20 cm, and its image is formed at 15 cm behind the mirror. Find the object distance and the size of the image.',
    given: {
      'Object height ($h_o$)': '10 cm',
      'Focal length ($f$)': '+20 cm',
      'Image distance ($v$)': '+15 cm (behind mirror)',
    },
    formula: '\\frac{1}{f} = \\frac{1}{u} + \\frac{1}{v}, \\quad m = -\\frac{v}{u} = \\frac{h_i}{h_o}',
    steps: [
      'For a convex mirror, $f = +20\\text{ cm}$, and virtual image behind mirror has $v = +15\\text{ cm}$.',
      'Use mirror formula: $\\frac{1}{u} = \\frac{1}{f} - \\frac{1}{v}$:',
      '$$\\frac{1}{u} = \\frac{1}{20} - \\frac{1}{15} = \\frac{3 - 4}{60} = -\\frac{1}{60}$$',
      '$$u = -60\\text{ cm}$$ (Object is 60 cm in front of the mirror).',
      'Calculate image size using magnification: $m = \\left|\\frac{v}{u}\\right| = \\frac{15}{60} = \\frac{1}{4} = 0.25$.',
      '$$h_i = m \\times h_o = 0.25 \\times 10\\text{ cm} = 2.5\\text{ cm}$$',
    ],
    result: 'Object distance u = 60 cm, Image height h_i = 2.5 cm (erect, virtual)',
    explanation:
      'The convex mirror forms an erect, virtual, and diminished image (height 2.5 cm) at 15 cm behind the mirror.',
  },
];

export const PHYSICS_CHAPTER14_MCQS: PhysicsMcq[] = [
  {
    id: 'mcq-14-1',
    questionNumber: 1,
    question: 'Which of the following mirrors has the maximum field of view?',
    choices: ['plane mirror', 'concave mirror', 'convex mirror', 'cylindrical mirror'],
    correctIndex: 2, // c
    explanation:
      'A convex mirror curves outwards, causing reflected rays to diverge over a broad angle, providing a substantially wider field of view than flat or concave mirrors.',
  },
  {
    id: 'mcq-14-2',
    questionNumber: 2,
    question: 'What is the nature of the image formed when an object is placed between the pole and focus of a concave mirror?',
    choices: [
      'virtual, erect and magnified',
      'real, erect and magnified',
      'virtual and inverted',
      'virtual, erect and diminished',
    ],
    correctIndex: 0, // a
    explanation:
      'When an object is placed between pole P and focus F of a concave mirror (u < f), the reflected rays diverge and appear to meet behind the mirror, forming a virtual, erect, and magnified image.',
  },
  {
    id: 'mcq-14-3',
    questionNumber: 3,
    question: 'What conclusion can be drawn when an object is placed at 2F (center of curvature C) of a concave mirror?',
    choices: [
      'The size of object is equal to the size of image',
      'The size of object is larger than the size of image',
      'The size of object is smaller than the size of image',
      'The image is formed at infinity',
    ],
    correctIndex: 0, // a
    explanation:
      'At u = 2f = R, the image is formed at the center of curvature (v = 2f) with magnification |m| = v/u = 1. The image is real, inverted, and equal in size to the object.',
  },
  {
    id: 'mcq-14-4',
    questionNumber: 4,
    question: 'What conclusion can be drawn regarding image formation by a plane mirror for real and virtual objects?',
    choices: [
      'A plane mirror can form a virtual image only',
      'A plane mirror can form a real image only',
      'A plane mirror can form both types of images in all cases',
      'A plane mirror generally forms a virtual image, but for a virtual object (convergent incident rays) it gives a real image',
    ],
    correctIndex: 3, // d
    explanation:
      'A plane mirror forms a virtual image for real divergent rays, but if a convergent beam converges towards a virtual object behind the mirror, the reflected rays converge to form a real image in front of the mirror.',
  },
  {
    id: 'mcq-14-5',
    questionNumber: 5,
    question: 'Which of the following is the nature of the image produced by a convex mirror for a virtual object situated between the pole and focus?',
    choices: ['inverted', 'diminished', 'virtual', 'real'],
    correctIndex: 3, // d
    explanation:
      'For a virtual object situated behind a convex mirror between P and F, the reflected rays converge in front of the mirror, producing a real image.',
  },
  {
    id: 'mcq-14-6',
    questionNumber: 6,
    question: 'Which of the following mirrors is used for shaving and makeup?',
    choices: ['concave mirror', 'bifocal mirror', 'convex mirror', 'convex cylindrical mirror'],
    correctIndex: 0, // a
    explanation:
      'A concave mirror produces an erect, magnified virtual image when the face is held close to the mirror within its focal distance (u < f).',
  },
  {
    id: 'mcq-14-7',
    questionNumber: 7,
    question: 'Which of the following is the nature of image formed by a convex mirror for any real object placed in front of it?',
    choices: [
      'real, inverted and diminished',
      'virtual, erect and diminished',
      'real, erect and magnified',
      'virtual, inverted and magnified',
    ],
    correctIndex: 1, // b
    explanation:
      'A convex mirror always forms a virtual, erect, and diminished image located behind the mirror between the pole and the principal focus for any real object.',
  },
  {
    id: 'mcq-14-8',
    questionNumber: 8,
    question: 'A concave mirror of focal length f in air is immersed in water. Which of the following is true regarding its new focal length?',
    choices: [
      'remains f',
      'becomes (4/3) f',
      'becomes (3/4) f',
      'becomes zero',
    ],
    correctIndex: 0, // a
    explanation:
      'The focal length of a spherical mirror depends exclusively on its geometric radius of curvature (f = R/2) and the law of reflection, which is independent of the surrounding medium refractive index. Thus, f remains unchanged.',
  },
  {
    id: 'mcq-14-9',
    questionNumber: 9,
    question: 'Which of the following is true about the focal length of a concave mirror?',
    choices: [
      'It depends on the medium in which it is placed',
      'It depends on the color of incident light',
      'It is double its radius of curvature',
      'It is half of its radius of curvature',
    ],
    correctIndex: 3, // d
    explanation:
      'For any spherical mirror of small aperture, the focal length is half of its radius of curvature: f = R / 2.',
  },
  {
    id: 'mcq-14-10',
    questionNumber: 10,
    question: 'An object is placed at 20 cm from a convex mirror of focal length 10 cm. Which of the following is the image distance?',
    choices: ['20 cm', '10 cm', '6.67 cm', '3.33 cm'],
    correctIndex: 2, // c
    explanation:
      'For a convex mirror, f = +10 cm and u = -20 cm. 1/v = 1/f - 1/u = 1/10 - (-1/20) = 1/10 + 1/20 = 3/20. Thus v = 20/3 ≈ 6.67 cm behind the mirror.',
  },
  {
    id: 'mcq-14-11',
    questionNumber: 11,
    question: 'An erect object of size 1 m is placed in front of a concave mirror at infinity. Which is the image size?',
    choices: ['1 m', '0.5 m', 'infinite', 'diminished to a point (very small)'],
    correctIndex: 3, // d
    explanation:
      'When an object is at infinity (u = ∞), all rays converge at the principal focus (v = f). The magnification m = -f / ∞ = 0, so the image is highly diminished to a point.',
  },
  {
    id: 'mcq-14-12',
    questionNumber: 12,
    question: 'What will be the distance of the object when a concave mirror produces a real image of magnification m and focal length f?',
    choices: ['(m - 1) f', '((m + 1)/m) f', '(m + 1) f', '(1/m) f'],
    correctIndex: 1, // b
    explanation:
      'From magnification formula for a real image: m = v/u => v = mu. Substitute into 1/f = 1/u + 1/v = 1/u + 1/(mu) = (m + 1)/(mu). Thus u = ((m + 1)/m) f.',
  },
  {
    id: 'mcq-14-13',
    questionNumber: 13,
    question: 'A convergent beam of light converges at a point 12 cm from the pole behind a convex mirror. An inverted image of the same size is formed coincident with the virtual object. What is the focal length of the mirror?',
    choices: ['24 cm', '12 cm', '6 cm', '3 cm'],
    correctIndex: 2, // c
    explanation:
      'For the image to be coincident with the virtual object and of the same size, the rays must strike the mirror normally along the radius of curvature. Thus, the virtual object is at the center of curvature C, so R = 12 cm. The focal length is f = R/2 = 12/2 = 6 cm.',
  },
  {
    id: 'mcq-14-14',
    questionNumber: 14,
    question: 'A spherical mirror produces a real image of a pointed object placed in front of it. The distances of the object and the image from the mirror are 20 cm and 30 cm respectively. What is the focal length and type of mirror?',
    choices: [
      '120 mm, convex mirror',
      '60 mm, convex mirror',
      '120 mm, concave mirror',
      '60 mm, concave mirror',
    ],
    correctIndex: 2, // c
    explanation:
      'A convex mirror cannot produce a real image of a real object, so the mirror must be concave. 1/f = 1/u + 1/v = 1/20 + 1/30 = (3 + 2)/60 = 5/60 = 1/12. Thus f = 12 cm = 120 mm, concave mirror.',
  },
];

export const PHYSICS_CHAPTER14_EXERCISES_WRITTEN: PhysicsWrittenQuestion[] = [
  {
    id: 'q-14-15',
    questionNumber: 15,
    category: 'Theoretical',
    title: 'Real vs Virtual Images, Plane Mirror Real Images, and Approach Speed',
    prompt:
      'Answer the following conceptual and numerical questions regarding image formation and plane mirrors:',
    subparts: [
      {
        label: '(a)',
        prompt: 'Distinguish between real and virtual images.',
        answer:
          '1. Formation: A real image is formed by the actual intersection of reflected (or refracted) light rays, whereas a virtual image is formed when diverging rays only appear to meet when produced backwards.\n2. Screen: A real image can be captured and projected onto a screen, while a virtual image cannot.\n3. Orientation: A real image is always inverted with respect to the object, whereas a virtual image is always erect.\n4. Location: For mirrors, real images form in front of the reflecting surface, whereas virtual images form behind the mirror.',
      },
      {
        label: '(b)',
        prompt: 'Can a plane mirror ever form a real image?',
        answer:
          'Yes. A plane mirror can form a real image when a convergent beam of light is incident upon it. The point of convergence of the incident rays acts as a virtual object behind the mirror, and upon reflection, the rays converge in front of the mirror to form a real image.',
      },
      {
        label: '(c)',
        prompt: 'Explain with a ray diagram how a plane mirror can form a real image.',
        answer:
          'When convergent rays of light directed towards a point O behind a plane mirror strike the reflecting surface, they obey the law of reflection (angle of incidence = angle of reflection). Instead of converging at O, the reflected rays converge at a real point I in front of the mirror, such that distance from mirror to I equals the distance from mirror to O. Point O acts as a virtual object, and point I is a real image.',
      },
      {
        label: '(d)',
        prompt:
          'If you are bringing a plane mirror towards your face at right angles to your face with a speed of 10 m/s, at what rate is the image approaching you? [20 m/s]',
        answer:
          'Let the distance between your face and the mirror be x. The image is formed at a distance x behind the mirror, so the total separation between your face and the image is d = 2x.',
        steps: [
          'Differentiating with respect to time: rate of approach = d(2x)/dt = 2 (dx/dt).',
          'Given that the mirror approaches your face at speed dx/dt = 10 m/s.',
          'Rate of image approach = 2 x 10 m/s = 20 m/s.',
        ],
        result: '20 m/s',
      },
    ],
    answer: 'Complete multi-part solution covering image classification, convergent ray reflection, and relative velocity derivation.',
  },
  {
    id: 'q-14-16',
    questionNumber: 16,
    category: 'Theoretical',
    title: 'Shaving Mirrors, Mirror Formula Statement, and Convex Mirror Image Calculation',
    prompt:
      'Answer the following theoretical and numerical questions on mirror selection and image coordinates:',
    subparts: [
      {
        label: '(a)',
        prompt: 'What type of mirror will you suggest for shaving or makeup purpose and why?',
        answer:
          'A concave mirror of large focal length and large aperture is suggested. When a person holds their face close to the mirror within its focal distance (u < f), the concave mirror produces an erect, magnified, and virtual image of the face, enabling clear and precise visibility.',
      },
      {
        label: '(b)',
        prompt: 'Write the mirror formula and define the terms.',
        answer:
          'The mirror formula is: 1/f = 1/u + 1/v, where f is the focal length of the mirror, u is the object distance from the pole, and v is the image distance from the pole.',
      },
      {
        label: '(c)',
        prompt:
          'For a spherical convex mirror of focal length 25 cm, an object of height 2 cm is placed perpendicular to the principal axis at a distance of 100 cm. Where will the image be formed and what will be the size and nature of the image? [at 20 cm behind mirror, 0.4 cm, virtual]',
        answer:
          'Apply the mirror equation with Cartesian sign conventions:',
        steps: [
          'Given: Convex mirror so f = +25 cm, object distance u = -100 cm, object height h_o = 2 cm.',
          '1/v = 1/f - 1/u = 1/25 - (-1/100) = 1/25 + 1/100 = (4 + 1)/100 = 5/100 = 1/20.',
          'v = +20 cm (formed 20 cm behind the mirror).',
          'Magnification m = -v / u = -(20) / (-100) = +0.2.',
          'Image height h_i = m x h_o = 0.2 x 2 cm = 0.4 cm.',
        ],
        result: 'v = 20 cm behind the mirror, h_i = 0.4 cm, virtual and erect',
      },
    ],
    answer: 'Complete solutions for shaving mirror optics, mirror equation statement, and convex mirror numerical calculation.',
  },
  {
    id: 'q-14-17',
    questionNumber: 17,
    category: 'Conceptual',
    title: 'Plane Mirror as Limiting Case and Immersion of Mirrors in Water',
    prompt:
      'Answer the following conceptual questions on mirror limits and medium invariance:',
    subparts: [
      {
        label: '(a)',
        prompt: 'Spherical mirror may behave like a plane mirror as a special case. Explain.',
        answer:
          'A plane mirror can be considered as a spherical mirror with an infinite radius of curvature (R -> ∞). Since f = R/2, the focal length of a plane mirror is f = ∞. Substituting f = ∞ into the mirror equation gives 1/∞ = 1/u + 1/v => 0 = 1/u + 1/v => v = -u and m = 1, which are the exact characteristics of a plane mirror.',
      },
      {
        label: '(b)',
        prompt: 'A convex mirror is immersed in water; will the focal length change?',
        answer:
          'No, the focal length of a convex mirror will not change. The reflection of light depends on the law of reflection (angle of incidence = angle of reflection) and the geometric shape of the reflecting surface (f = R/2). Unlike refraction through lenses, reflection does not depend on the refractive index of the surrounding medium.',
      },
      {
        label: '(c)',
        prompt:
          'A concave mirror of focal length f in air is immersed in water. What will be the new focal length? Explain.',
        answer:
          'The new focal length remains strictly equal to f. The focal length of any spherical mirror is determined solely by its radius of curvature (f = R/2). Since water does not alter the curvature of the mirror or the law of reflection, the focal length is completely unaffected by immersion in water.',
      },
    ],
    answer: 'Complete conceptual deductions confirming plane mirror limits and medium-independence of mirror focal lengths.',
  },
  {
    id: 'q-14-18',
    questionNumber: 18,
    category: 'Conceptual',
    title: 'Distinguishing Mirrors Without Touching and Normal Retracing',
    prompt:
      'Answer the following practical optical questions:',
    subparts: [
      {
        label: '(a)',
        prompt: 'A convex and a concave mirror are fitted on a wall. How will you distinguish between them without touching?',
        answer:
          'Bring your face close to each mirror:\n1. If the image is erect and magnified, the mirror is a concave mirror (object inside focus).\n2. If the image is erect and diminished, the mirror is a convex mirror.\n(Alternatively, moving away from a concave mirror causes the image to invert and become real, while a convex mirror always maintains an erect, diminished image at all distances).',
      },
      {
        label: '(b)',
        prompt: 'A ray of light falling normally on a mirror retraces its path, why?',
        answer:
          'When a light ray strikes a mirror normally, it travels along the normal to the reflecting surface. Therefore, the angle of incidence is i = 0°. By the law of reflection (r = i), the angle of reflection is also r = 0°. Consequently, the reflected ray travels straight back along the incident path, retracing its trajectory.',
      },
    ],
    answer: 'Complete practical identification procedure and normal incidence ray-retracing explanation.',
  },
  {
    id: 'q-14-19',
    questionNumber: 19,
    category: 'Numerical',
    title: 'Mirror Position to Project Lamp Image onto Screen 8 m Apart',
    prompt:
      'How far from a lamp must a concave mirror of focal length 3 m be placed in order to throw an image on a screen 8 m from the lamp? [4 m]',
    given: {
      'Focal length ($f$)': '3 m (concave mirror)',
      'Distance between lamp (object) and screen (image)': 'd = 8 m',
    },
    formula: '\\frac{1}{f} = \\frac{1}{u} + \\frac{1}{v}, \\quad v = u + 8',
    steps: [
      'Since the image is formed on a screen, it must be real, so both u and v are on the reflecting side of the mirror.',
      'Let u be the distance from the lamp to the concave mirror.',
      'The screen is 8 m from the lamp, so the image distance is $v = u + 8$ (since screen is further from the mirror than the lamp).',
      'Using the mirror formula with $f = 3\\text{ m}$:',
      '$$\\frac{1}{3} = \\frac{1}{u} + \\frac{1}{u + 8} = \\frac{u + 8 + u}{u(u + 8)} = \\frac{2u + 8}{u^2 + 8u}$$',
      'Cross multiplying:',
      '$$u^2 + 8u = 3(2u + 8) = 6u + 24$$',
      '$$u^2 + 2u - 24 = 0$$',
      'Factoring the quadratic equation:',
      '$$(u + 6)(u - 4) = 0$$',
      'Since distance must be positive, $u = 4\\text{ m}$ (and $u = -6$ is discarded).',
    ],
    result: 'u = 4 m',
    answer:
      'The concave mirror must be placed 4 m from the lamp (and the screen is at v = 4 + 8 = 12 m from the mirror).',
  },
  {
    id: 'q-14-20',
    questionNumber: 20,
    category: 'Numerical',
    title: 'Object Distance in Convex Mirror from Image Position Behind Mirror',
    prompt:
      'An object is placed in front of a convex mirror of 20 cm radius of curvature. Its image is formed at a distance of 8 cm behind the mirror. Find the distance of the object from the mirror. [40 cm]',
    given: {
      'Radius of curvature ($R$)': '20 cm',
      'Focal length ($f$)': 'R / 2 = 10 cm (convex mirror: +10 cm)',
      'Image distance ($v$)': '+8 cm (behind mirror)',
    },
    formula: '\\frac{1}{f} = \\frac{1}{u} + \\frac{1}{v} \\implies \\frac{1}{u} = \\frac{1}{f} - \\frac{1}{v}',
    steps: [
      'For convex mirror: $f = +10\\text{ cm}$, $v = +8\\text{ cm}$.',
      'Apply mirror formula: $\\frac{1}{u} = \\frac{1}{f} - \\frac{1}{v}$:',
      '$$\\frac{1}{u} = \\frac{1}{10} - \\frac{1}{8} = \\frac{4 - 5}{40} = -\\frac{1}{40}$$',
      '$$u = -40\\text{ cm}$$',
      'The object is situated at a distance of 40 cm in front of the convex mirror.',
    ],
    result: 'u = 40 cm in front of mirror',
    answer:
      'The object must be placed 40 cm in front of the convex mirror.',
  },
  {
    id: 'q-14-21',
    questionNumber: 21,
    category: 'Numerical',
    title: 'Mirror Type and Focal Length from Object and Image on Same Side',
    prompt:
      'An object is at a distance of 10 cm from a mirror and the image of the object is at a distance of 30 cm from the mirror on the same side of the object. Is the mirror concave or convex? What is its focal length? [Concave, 7.5 cm]',
    given: {
      'Object distance ($u$)': '10 cm',
      'Image distance ($v$)': '30 cm (same side as object)',
    },
    formula: '\\frac{1}{f} = \\frac{1}{u} + \\frac{1}{v}',
    steps: [
      'Since the image is formed on the same side as the object in front of the mirror, it is a real image. A convex mirror can never form a real image of a real object. Therefore, the mirror MUST be a concave mirror.',
      'Using real-is-positive convention: $u = 10\\text{ cm}$, $v = 30\\text{ cm}$.',
      '$$\\frac{1}{f} = \\frac{1}{10} + \\frac{1}{30} = \\frac{3 + 1}{30} = \\frac{4}{30} = \\frac{2}{15}$$',
      '$$f = \\frac{15}{2} = 7.5\\text{ cm}$$',
    ],
    result: 'Concave mirror, f = 7.5 cm',
    answer:
      'The mirror is concave, and its focal length is 7.5 cm.',
  },
  {
    id: 'q-14-22',
    questionNumber: 22,
    category: 'Numerical',
    title: 'Real Magnified Image on Screen: Concave Mirror Position and Focal Length',
    prompt:
      'An object 1 cm high is placed at a distance of 1.5 m from a screen. How far must the concave mirror be placed so that it may form a 2 cm high image of the object on the screen? Also find the focal length of the mirror. [at 1.5 m from object, 1 m]',
    given: {
      'Object height ($h_o$)': '1 cm',
      'Image height ($h_i$)': '2 cm (real and inverted on screen)',
      'Distance between object and screen': 'd = 1.5 m',
    },
    formula: 'm = \\frac{h_i}{h_o} = \\frac{v}{u} = 2 \\implies v = 2u, \\quad v - u = 1.5\\text{ m}',
    steps: [
      'Since the image is captured on a screen, it is real, magnified ($m = 2$), and inverted.',
      'Magnification: $\\frac{v}{u} = \\frac{h_i}{h_o} = \\frac{2}{1} = 2 \\implies v = 2u$.',
      'The screen is further from the mirror than the object, so $v - u = 1.5\\text{ m}$.',
      'Substitute $v = 2u$: $2u - u = 1.5\\text{ m} \\implies u = 1.5\\text{ m}$.',
      'Image distance: $v = 2(1.5\\text{ m}) = 3.0\\text{ m}$.',
      'Find focal length using mirror formula: $\\frac{1}{f} = \\frac{1}{u} + \\frac{1}{v}$:',
      '$$\\frac{1}{f} = \\frac{1}{1.5} + \\frac{1}{3.0} = \\frac{2}{3} + \\frac{1}{3} = \\frac{3}{3} = 1\\text{ m}^{-1} \\implies f = 1.0\\text{ m}$$',
    ],
    result: 'Mirror placed at 1.5 m from the object, f = 1.0 m',
    answer:
      'The concave mirror must be placed 1.5 m from the object, and its focal length is 1.0 m.',
  },
  {
    id: 'q-14-23',
    questionNumber: 23,
    category: 'Numerical',
    title: 'Concave Mirror: Real Image at u = 60 cm to Virtual Image of Double Size',
    prompt:
      'A concave mirror produces a magnification of 0.5 when an object is placed at a distance of 60 cm from it. Where should the object be placed so that a virtual image of double the size is formed? [10 cm]',
    given: {
      'Initial object distance ($u_1$)': '60 cm',
      'Initial magnification ($m_1$)': '0.5 (real image, inverted)',
      'Desired magnification ($m_2$)': '+2 (virtual image, erect)',
    },
    formula: 'm = \\frac{f}{f - u}',
    steps: [
      'For a real inverted image, magnification is negative in Cartesian convention: $m_1 = -0.5$.',
      '$$m_1 = \\frac{f}{f - u_1} \\implies -0.5 = \\frac{f}{f - (-60)} = \\frac{f}{f + 60}$$',
      'Using real-is-positive convention with $v_1 = m_1 u_1 = 0.5 \\times 60 = 30\\text{ cm}$:',
      '$$\\frac{1}{f} = \\frac{1}{u_1} + \\frac{1}{v_1} = \\frac{1}{60} + \\frac{1}{30} = \\frac{1 + 2}{60} = \\frac{3}{60} = \\frac{1}{20} \\implies f = 20\\text{ cm}$$',
      'For the second case: virtual image of double size ($m_2 = +2$, virtual and erect):',
      'For virtual image: $v_2 = -2 u_2$.',
      '$$\\frac{1}{f} = \\frac{1}{u_2} + \\frac{1}{v_2} \\implies \\frac{1}{20} = \\frac{1}{u_2} - \\frac{1}{2 u_2} = \\frac{1}{2 u_2}$$',
      '$$2 u_2 = 20 \\implies u_2 = 10\\text{ cm}$$',
    ],
    result: 'u = 10 cm in front of mirror',
    answer:
      'The object should be placed 10 cm in front of the concave mirror.',
  },
  {
    id: 'q-14-24',
    questionNumber: 24,
    category: 'Numerical',
    title: 'Length of Image of 4 m Pole Laid Along Axis of Convex Mirror',
    prompt:
      'A pole of 4 m length is laid along the principal axis of a convex mirror of focal length 1 m. The end of the pole nearer to the mirror is 2 m from it. Find the length of the image of the pole. [19 cm]',
    given: {
      'Pole length ($L$)': '4 m',
      'Near end distance ($u_A$)': '2 m',
      'Far end distance ($u_B$)': '2 + 4 = 6 m',
      'Focal length of convex mirror ($f$)': '+1 m',
    },
    formula: '\\frac{1}{v} = \\frac{1}{f} - \\frac{1}{u}, \\quad L_{\\text{image}} = |v_A - v_B|',
    steps: [
      '1. Image of the near end A ($u_A = -2\\text{ m}$, $f = +1\\text{ m}$):',
      '$$\\frac{1}{v_A} = \\frac{1}{f} - \\frac{1}{u_A} = \\frac{1}{1} - \\left(-\\frac{1}{2}\\right) = 1 + \\frac{1}{2} = \\frac{3}{2} \\implies v_A = \\frac{2}{3}\\text{ m} \\approx 0.6667\\text{ m}$$',
      '2. Image of the far end B ($u_B = -6\\text{ m}$, $f = +1\\text{ m}$):',
      '$$\\frac{1}{v_B} = \\frac{1}{f} - \\frac{1}{u_B} = \\frac{1}{1} - \\left(-\\frac{1}{6}\\right) = 1 + \\frac{1}{6} = \\frac{7}{6} \\implies v_B = \\frac{6}{7}\\text{ m} \\approx 0.8571\\text{ m}$$',
      '3. Length of the image of the pole:',
      '$$L_{\\text{image}} = v_B - v_A = \\frac{6}{7} - \\frac{2}{3} = \\frac{18 - 14}{21} = \\frac{4}{21}\\text{ m}$$',
      '$$L_{\\text{image}} = \\frac{4}{21} \\times 100\\text{ cm} \\approx 19.05\\text{ cm} \\approx 19\\text{ cm}$$',
    ],
    result: '19 cm (4/21 m)',
    answer:
      'The length of the virtual image of the 4 m pole inside the convex mirror is 19 cm.',
  },
  {
    id: 'q-14-25',
    questionNumber: 25,
    category: 'Numerical',
    title: 'Focal Length of Convex Mirror Coincident with Plane Mirror',
    prompt:
      'An object is situated 40 cm from a convex mirror. When a plane mirror is inserted between the object and the convex mirror at a distance of 32 cm from the object, the images in the two mirrors coincide. What is the focal length of the convex mirror? [-60 cm]',
    given: {
      'Object distance from convex mirror': '40 cm',
      'Distance of plane mirror from object': '32 cm',
      'Distance of plane mirror from convex mirror': '40 - 32 = 8 cm',
    },
    formula: 'v_{\\text{plane}} = d_{\\text{obj}} = 32\\text{ cm}, \\quad v_{\\text{convex}} = 32 - 8 = 24\\text{ cm behind mirror}',
    steps: [
      'The plane mirror is placed 32 cm from the object. Therefore, the image formed by the plane mirror is 32 cm behind the plane mirror.',
      'Distance of the plane mirror from the convex mirror is $40 - 32 = 8\\text{ cm}$.',
      'The image formed by the plane mirror is located at $32 - 8 = 24\\text{ cm}$ behind the convex mirror.',
      'Since the two images coincide without parallax, the image formed by the convex mirror must also be formed at $v = +24\\text{ cm}$ behind the convex mirror.',
      'For the convex mirror: object distance $u = -40\\text{ cm}$, image distance $v = +24\\text{ cm}$.',
      'Apply mirror formula: $\\frac{1}{f} = \\frac{1}{u} + \\frac{1}{v}$:',
      '$$\\frac{1}{f} = -\\frac{1}{40} + \\frac{1}{24} = \\frac{-3 + 5}{120} = \\frac{2}{120} = \\frac{1}{60}$$',
      '$$f = +60\\text{ cm}$$ (or $-60\\text{ cm}$ in Cartesian sign convention denoting convex curvature).',
    ],
    result: 'f = 60 cm (radius of curvature R = 120 cm)',
    answer:
      'The focal length of the convex mirror is 60 cm (written as -60 cm under Cartesian coordinate convention).',
  },
];

export const PHYSICS_CHAPTER14_PROJECT_WORK: ProjectWorkItem[] = [
  {
    id: 'proj-14-1',
    title: 'CDC Project Work 14.1: Determination of Focal Length of a Concave Mirror by u-v Method',
    objective:
      'Determine the focal length of a concave mirror using an optical bench by measuring object distance (u) and image distance (v), and plotting 1/u vs 1/v.',
    procedure:
      '1. Mount the concave mirror, illuminated object pin, and image pin on an optical bench.\n2. Position the object pin beyond C and adjust the image pin until its real inverted tip coincides with the image tip without parallax.\n3. Record u and v for five distinct positions (u > 2f, u = 2f, f < u < 2f).\n4. Compute f = (u * v) / (u + v) for each reading, and plot 1/u versus 1/v. The x- and y-intercepts directly yield 1/f.',
    expectedOutcome:
      'The calculated mean focal length matches the graph intercepts within ±1% experimental precision.',
  },
];

export const PHYSICS_CHAPTER14_REVISION_CONCEPTS: RevisionConcept[] = [
  {
    id: 'rev-14-1',
    title: 'Mirror Formula and Sign Invariance',
    category: 'Core Formula',
    summary:
      '1/f = 1/u + 1/v applies universally to all spherical mirrors. Distances against incident light are negative; distances along reflected light are positive. Concave mirrors have real focus; convex mirrors have virtual focus.',
    keyTakeaway:
      'Focal length is f = R/2. It depends solely on geometry, never on the surrounding refractive medium.',
  },
  {
    id: 'rev-14-2',
    title: 'Magnification Matrix: Orientation & Realism',
    category: 'Optical Properties',
    summary:
      'm = -v/u = f/(f - u) = (f - v)/f. A negative magnification (m < 0) signifies an inverted, real image. A positive magnification (m > 0) indicates an erect, virtual image.',
    keyTakeaway:
      'Convex mirrors ALWAYS produce m < 1 (diminished, virtual, erect) for real objects. Concave mirrors produce magnified erect images only when u < f.',
  },
  {
    id: 'rev-14-3',
    title: 'Convex Mirror as Rear-View Reflector',
    category: 'Practical Optics',
    summary:
      'Convex mirrors always produce erect, diminished images of objects behind vehicles regardless of distance. Their convex curvature diverges light, capturing a vastly wider field of view than flat mirrors of identical size.',
    keyTakeaway:
      'Maximum field of view is the defining advantage of convex mirrors in automotive and road safety applications.',
  },
  {
    id: 'rev-14-4',
    title: 'Real Image Formation by Plane Mirrors',
    category: 'Subtle Optical Trap',
    summary:
      'A plane mirror normally forms virtual images for divergent light rays. However, if a convergent beam strikes a plane mirror, the point of convergence serves as a virtual object behind the mirror, forming a genuine real image in front.',
    keyTakeaway:
      'Plane mirrors CAN form real images if the incident beam is convergent.',
  },
  {
    id: 'rev-14-5',
    title: 'Medium Invariance of Mirror Focal Length',
    category: 'Exam Trap',
    summary:
      'When a concave or convex mirror of focal length f is immersed in water (μ = 4/3) or any liquid, its focal length remains strictly f. Reflection is governed by angle of incidence = angle of reflection, independent of refractive index.',
    keyTakeaway:
      'Lenses change focal length when submerged; mirrors NEVER change focal length when submerged.',
  },
];
