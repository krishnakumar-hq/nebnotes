/**
 * NEB Grade 11 Physics - Chapter 15: Refraction at Plane Surfaces
 * Complete curriculum-aligned data matching official CDC Grade 11 Physics textbook (pp. 319-335).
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

export type PhysicsChapter15Module = 'notes' | 'numericals' | 'exercises' | 'important';

export const PHYSICS_CHAPTER15_METADATA = {
  subjectId: 'g11-sci-physics',
  chapterId: 'g11-phy-c15',
  grade: 11,
  chapterNumber: 15,
  chapterTitle: 'Refraction at Plane Surfaces',
  unitTitle: 'Wave and Optics',
  totalSections: 10,
  totalWorkedExamples: 4,
  totalMcqs: 10,
  totalWrittenQuestions: 10,
  heroDescription:
    'Snell law of refraction, absolute and relative refractive indices, lateral shift in glass slabs, real and apparent depth, critical angle, total internal reflection, optical fibers, and atmospheric mirages.',
};

export const PHYSICS_CHAPTER15_NOTES: PhysicsSection[] = [
  {
    id: 'sec-15-1',
    sectionNumber: '15.1',
    title: 'Introduction and the Phenomenon of Refraction',
    summary: 'Bending of light across optical boundaries due to variation in phase speed.',
    content: `
When a beam of light travels obliquely from one transparent optical medium into another, it bends at the boundary interface. This bending of light when transitioning between different optical media is called **refraction of light**.

**Cause of Refraction:**
Refraction occurs because light travels at **different velocities** in different media. In vacuum, light moves at $c \\approx 3 \\times 10^8\\text{ m/s}$. In water, it slows to $\\approx 2.26 \\times 10^8\\text{ m/s}$, and in crown glass to $\\approx 2.0 \\times 10^8\\text{ m/s}$.

**Invariance of Frequency:**
During refraction across any boundary, the **frequency ($f$)** of the light wave remains strictly constant because frequency is determined solely by the source of light.
Since $v = f \\lambda$:
- When light enters an optically denser medium ($v$ decreases), its wavelength decreases proportionally: $\\lambda = \\frac{v}{f}$.
- Light bends **towards the normal** when going from rarer to denser medium.
- Light bends **away from the normal** when going from denser to rarer medium.
    `.trim(),
    learningOutcomes: [
      'Explain the microscopic cause of optical refraction',
      'State which wave parameter remains unchanged during refraction (frequency)',
    ],
  },
  {
    id: 'sec-15-2',
    sectionNumber: '15.2',
    title: "Laws of Refraction of Light and Snell's Law",
    summary: 'Coplanar ray geometry and the constant ratio of sines: n1 sin i = n2 sin r.',
    content: `
Refraction obeys two fundamental empirical and theoretical laws:

**First Law:**
The incident ray, the refracted ray, and the normal to the refracting interface at the point of incidence all lie in the same geometric plane.

**Second Law (Snell\\'s Law):**
For any two given transparent optical media and for light of a given color (wavelength), the ratio of the sine of the angle of incidence ($i$) to the sine of the angle of refraction ($r$) is a constant:
$$\\frac{\\sin i}{\\sin r} = \\text{constant} = {_1\\mu_2}$$
Where $ {^1\mu_2} $ is the **relative refractive index** of medium 2 with respect to medium 1.

**Symmetric Form of Snell\\'s Law:**
If $n_1$ and $n_2$ are the absolute refractive indices of media 1 and 2:
$$n_1 \\sin i = n_2 \\sin r$$

*Normal Incidence ($i = 0^\\circ$):*
When light strikes normally, $\\sin i = 0 \\implies \\sin r = 0 \\implies r = 0^\\circ$. The light ray passes undeflected without bending, though its speed and wavelength change.
    `.trim(),
    learningOutcomes: [
      'State Snell law of refraction mathematically and conceptually',
      'Explain why a normally incident light ray undergoes no angular deviation',
    ],
  },
  {
    id: 'sec-15-3',
    sectionNumber: '15.3',
    title: 'Absolute and Relative Refractive Index',
    summary: 'Speed of light ratios, optical density, and Cauchy relation.',
    content: `
**1. Absolute Refractive Index ($\\mu$ or $n$):**
The ratio of the speed of light in vacuum ($c$) to the speed of light in the given medium ($v$):
$$\\mu = \\frac{c}{v} = \\frac{f \\lambda_0}{f \\lambda_m} = \\frac{\\lambda_0}{\\lambda_m}$$
Since $c > v$ in all physical materials, the absolute refractive index of any optical medium is always greater than 1 ($\\mu > 1$).
- Vacuum: $\\mu = 1.0000$
- Air at STP: $\\mu \\approx 1.0003 \\approx 1$
- Water: $\\mu \\approx 1.33$
- Crown Glass: $\\mu \\approx 1.50$
- Diamond: $\\mu \\approx 2.42$

**2. Relative Refractive Index ($ {^1\mu_2} $):**
The refractive index of medium 2 with respect to medium 1:
$$ {^1\mu_2} = \frac{v_1}{v_2} = \frac{c / v_2}{c / v_1} = \frac{\mu_2}{\mu_1}$$

**Principle of Reversibility of Light:**
If the path of a light ray is reversed, it retraces its trajectory exactly:
$$ {^1\mu_2} \times {^2\mu_1} = 1 \implies {^1\mu_2} = \frac{1}{{^2\mu_1}}$$
For three media (e.g., air, water, glass):
$$ {^a\mu_w} \times {^w\mu_g} \times {^g\mu_a} = 1 \implies {^w\mu_g} = \frac{{^a\mu_g}}{{^a\mu_w}}$$
    `.trim(),
    learningOutcomes: [
      'Define absolute and relative refractive indices in terms of wave velocities',
      'Apply the principle of reversibility and link multiple media interfaces',
    ],
  },
  {
    id: 'sec-15-4',
    sectionNumber: '15.4',
    title: 'Lateral Shift Through a Parallel-Sided Glass Slab',
    summary: 'Perpendicular displacement between incident and emergent parallel rays.',
    content: `
When a ray of light passes through a transparent parallel-sided slab of thickness $t$ and refractive index $\\mu$:
1. At the first face (air to glass): Ray bends toward normal (incident angle $i$, refracted angle $r$).
2. At the second face (glass to air): Ray bends away from normal by the exact same angle, emerging at angle $e = i$.

Because the two opposite faces are parallel, the **emergent ray is strictly parallel to the incident ray** ($e = i$). However, the ray undergoes a perpendicular sideways displacement known as **lateral shift ($d$)**.

**Derivation of Lateral Shift ($d$):**
In the right triangle formed between the refracted path $AB$ and the perpendicular displacement $d$:
$$d = AB \\sin(i - r)$$
In the right triangle involving the slab thickness $t$:
$$\\cos r = \\frac{t}{AB} \\implies AB = \\frac{t}{\\cos r}$$
Substituting $AB$:
$$d = \\frac{t \\sin(i - r)}{\\cos r} = t \\left( \\sin i - \\frac{\\cos i \\sin r}{\\cos r} \\right) = t \\sin i \\left( 1 - \\frac{\\cos i}{\\mu \\cos r} \\right)$$

**Factors Governing Lateral Shift:**
1. **Thickness of the slab ($t$):** Directly proportional ($d \\propto t$).
2. **Angle of incidence ($i$):** Lateral shift increases as $i$ increases from 0 to $90^\\circ$.
3. **Refractive index ($\mu$):** Higher refractive index causes greater bending, increasing $d$.
4. **Wavelength of light ($\\lambda$):** Since $\\mu_{\\text{violet}} > \\mu_{\\text{red}}$, violet light experiences greater lateral shift than red light.
    `.trim(),
    learningOutcomes: [
      'Derive the lateral shift formula $d = \\frac{t \\sin(i - r)}{\\cos r}$',
      'List the physical factors determining the magnitude of lateral shift',
    ],
  },
  {
    id: 'sec-15-5',
    sectionNumber: '15.5',
    title: 'Real Depth and Apparent Depth',
    summary: 'Apparent elevation of submerged objects and apparent shift s = t(1 - 1/mu).',
    content: `
When an object submerged in an optically denser medium (like water or glass) is viewed from a rarer medium (like air), it appears to be raised closer to the surface due to refraction.

**Derivation:**
Consider a point object $O$ at the bottom of a liquid of refractive index $\\mu$ and real depth $h = AO$.
- A ray $OA$ incident normally passes out undeflected along $AY$.
- An oblique ray $OB$ incident at angle $i$ refracts away from normal into air at angle $r$.
- When produced backward, the refracted ray intersects the normal line at $I$, the apparent virtual image.
- Angle of incidence: $\\angle AOB = i$. Angle of refraction: $\\angle AIB = r$.

From Snell's law ($ {^w\mu_a} = \frac{\sin i}{\sin r} $):
$$ {^a\mu_w} = \frac{1}{{^w\mu_a}} = \frac{\sin r}{\sin i}$$
In $\triangle AOB$: $\sin i = \frac{AB}{OB}$. In $\triangle AIB$: $\sin r = \frac{AB}{IB}$.
$$ {^a\mu_w} = \frac{AB / IB}{AB / OB} = \frac{OB}{IB}$$
For paraxial rays viewed nearly vertically from above, point $B$ is very close to $A$:
$$OB \\approx OA = \\text{Real Depth ($h$)}$$
$$IB \\approx IA = \\text{Apparent Depth ($h\\'$) }$$
Therefore:
$$\\mu = \\frac{\\text{Real Depth}}{\\text{Apparent Depth}} = \\frac{h}{h\\'} \\implies h\\' = \\frac{h}{\\mu}$$

**Apparent Shift (Elevation $s$):**
$$s = h - h\\' = h - \\frac{h}{\\mu} = h\\left(1 - \\frac{1}{\\mu}\\right)$$
For multiple liquid layers of thicknesses $t_1, t_2, \\dots$ and refractive indices $\\mu_1, \\mu_2, \\dots$:
$$h\\' = \\sum \\frac{t_i}{\\mu_i} = \\frac{t_1}{\\mu_1} + \\frac{t_2}{\\mu_2} + \\dots$$
    `.trim(),
    learningOutcomes: [
      'Derive $\\mu = \\text{Real Depth} / \\text{Apparent Depth}$ for paraxial observation',
      'Calculate the apparent upward shift $s = t(1 - 1/\\mu)$ for single and composite layers',
    ],
  },
  {
    id: 'sec-15-6',
    sectionNumber: '15.6',
    title: 'Critical Angle and Total Internal Reflection (TIR)',
    summary: 'Conditions for complete internal reflection and sin C = 1/mu relation.',
    content: `
When light travels from an **optically denser medium to an optically rarer medium**, it bends away from the normal ($r > i$):
1. As the angle of incidence $i$ is gradually increased, the angle of refraction $r$ increases correspondingly.
2. At a certain characteristic angle of incidence, the refracted ray grazes along the boundary interface ($r = 90^\\circ$). This critical value of incidence is called the **Critical Angle ($C$)**.

**Definition of Critical Angle ($C$):**
The angle of incidence in the denser medium for which the angle of refraction in the rarer medium is exactly $90^\\circ$.

**Derivation of Critical Angle Formula:**
Applying Snell\\'s law from denser medium (refractive index $\\mu$) to rarer medium (air, $\\mu_0 = 1$):
$$\\mu \\sin C = 1 \\times \\sin 90^\\circ = 1 \\times 1 = 1$$
$$\\sin C = \\frac{1}{\\mu} \\implies C = \\sin^{-1}\\left(\\frac{1}{\\mu}\\right)$$
For an interface between two media of indices $\\mu_1$ (denser) and $\\mu_2$ (rarer):
$$\\sin C = \\frac{\\mu_2}{\\mu_1}$$

**Definition of Total Internal Reflection (TIR):**
When light travelling in an optically denser medium strikes the interface of a rarer medium at an angle of incidence **greater than the critical angle ($i > C$)**, no light is refracted; the entire incident beam is reflected back into the denser medium according to the laws of reflection.

**Two Mandatory Conditions for Total Internal Reflection:**
1. Light must travel from an **optically denser medium to an optically rarer medium**.
2. The angle of incidence in the denser medium must be **strictly greater than the critical angle ($i > C$)**.
    `.trim(),
    learningOutcomes: [
      'Define critical angle and state the two essential conditions for total internal reflection',
      'Derive the formula $\\sin C = 1/\\mu$ connecting critical angle to refractive index',
    ],
  },
  {
    id: 'sec-15-7',
    sectionNumber: '15.7',
    title: 'Applications of Total Internal Reflection',
    summary: 'Totally reflecting prisms, brilliance of diamond, optical fibers, and mirages.',
    content: `
Total internal reflection is 100% efficient, losing zero energy to absorption or refraction, making it far superior to silvered metallic mirrors:

**1. Totally Reflecting Prisms:**
Right-angled isosceles glass prisms (angles $45^\\circ - 90^\\circ - 45^\\circ$, with critical angle $C \\approx 42^\\circ$):
- **Deviation by $90^\\circ$:** Used in periscopes. Light strikes the hypotenuse face at $45^\\circ > 42^\\circ$ and undergoes complete TIR.
- **Deviation by $180^\\circ$ (Porro Prism):** Used in binoculars to invert inverted images erect without light loss.
- **Inversion without deviation (Dove Prism):** Inverts images while maintaining original beam axis.

**2. Brilliance and Sparkling of Cut Diamonds:**
Diamond has an exceptionally high refractive index ($\\mu \\approx 2.42$), resulting in an exceptionally small critical angle ($C \\approx 24.4^\\circ$). Expert gem cutters shape diamond facets so that light entering the stone undergoes multiple total internal reflections before exiting through specific top facets, generating dazzling brilliance.

**3. Shining of Air Bubbles in Water & Glass Cracks:**
An air bubble inside water represents a rarer medium inside a denser medium. Light striking the bubble boundary at angles $> 48.8^\\circ$ undergoes TIR, causing the bubble surface to reflect light like polished silver.

**4. Mirage (Atmospheric Total Internal Reflection):**
On hot summer days, intense solar heating creates a hot, low-density layer of air near the ground. As light rays from the sky or distant trees travel downward into progressively hotter, rarer air, they bend continuously away from the vertical normal until $i > C$, undergoing total upward reflection. Observers perceive a shimmering inverted image, creating the illusion of a water pool on black-topped highways or desert sands.
    `.trim(),
    learningOutcomes: [
      'Explain how $45^\\circ-90^\\circ-45^\\circ$ prisms utilize TIR to deviate light by $90^\\circ$ and $180^\\circ$',
      'Explain diamond brilliance, shining air bubbles, and atmospheric desert/highway mirages',
    ],
  },
  {
    id: 'sec-15-8',
    sectionNumber: '15.8',
    title: 'Optical Fibers and Telecommunication Mechanism',
    summary: 'Core-cladding waveguide structure, numerical aperture, and high-speed data transmission.',
    content: `
An **optical fiber** is a hair-thin cylindrical dielectric waveguide constructed from ultra-pure silica glass or plastic that transmits light signals over vast distances via continuous total internal reflection.

**Structural Design:**
1. **Core:** The central cylindrical strand with a high refractive index ($n_1 \\approx 1.50$ to $1.72$).
2. **Cladding:** An outer concentric protective layer with a slightly lower refractive index ($n_2 < n_1$, typically $n_2 \\approx 1.48$ to $1.50$).
3. **Protective Buffer Coating:** An exterior polymer jacket providing mechanical tensile strength and moisture isolation.

**Propagation Principle:**
When a light signal is injected into the core at one end within the acceptance angle, it strikes the core-cladding boundary at an angle of incidence $i$ greater than the critical angle:
$$C = \\sin^{-1}\\left(\\frac{n_2}{n_1}\\right)$$
The light undergoes continuous, lossless total internal reflections along the entire zigzag path, emerging from the far end with minimal attenuation.

**Advantages of Optical Fibers:**
- Enormous data transmission bandwidth (terabits per second).
- Zero electromagnetic interference (immune to lightning and radio noise).
- Extremely low signal attenuation over transoceanic undersea cables.
- Used in medical endoscopes to view internal organs without surgery.
    `.trim(),
    learningOutcomes: [
      'Describe the core and cladding construction of an optical fiber',
      'Explain the mechanism of signal transmission via total internal reflection',
    ],
  },
  {
    id: 'sec-15-9',
    sectionNumber: '15.9',
    title: 'Measurement of Refractive Index by Traveling Microscope',
    summary: 'Direct determination of mu using real depth and apparent depth readings.',
    content: `
A **traveling microscope** provides high-precision measurement of the refractive index of liquids and transparent solids using the real/apparent depth principle:

**Experimental Procedure:**
1. **Reading $R_1$:** Place a glass beaker with a fine scratch or lycopodium powder on its bottom under the microscope. Focus the microscope on the scratch and record the vertical vernier scale reading ($R_1$).
2. **Reading $R_2$:** Pour liquid (e.g., water or turpentine) into the beaker to a depth of several centimeters. The scratch appears elevated due to refraction. Raise the microscope until the scratch is again sharply focused, recording vernier reading ($R_2$).
3. **Reading $R_3$:** Sprinkle a few grains of lycopodium powder on the liquid surface. Focus the microscope on the liquid surface and record reading ($R_3$).

**Calculations:**
- Real Depth of liquid: $h = R_3 - R_1$
- Apparent Depth of liquid: $h\\' = R_3 - R_2$
- Apparent Upward Shift: $s = R_2 - R_1$
- Refractive Index:
$$\\mu = \\frac{\\text{Real Depth}}{\\text{Apparent Depth}} = \\frac{R_3 - R_1}{R_3 - R_2}$$
    `.trim(),
    learningOutcomes: [
      'Explain how a traveling microscope determines the refractive index of liquids',
      'Compute $\\mu$ from vernier readings $R_1, R_2,$ and $R_3$',
    ],
  },
  {
    id: 'sec-15-10',
    sectionNumber: '15.10',
    title: 'Refraction Phenomena in Nature',
    summary: 'Atmospheric refraction, twinkling of stars, oval sun at horizon, and extended day length.',
    content: `
Atmospheric refraction produces multiple captivating astronomical phenomena:

**1. Twinkling of Stars:**
Starlight travels through turbulent atmospheric layers of continuously fluctuating temperatures, densities, and refractive indices. The refracted starlight undergoes random spatial shifts and intensity fluctuations, causing stars to appear to twinkle. Planets do not twinkle because they are extended disks of multiple point sources that average out fluctuations.

**2. Oval Shape of the Sun at Sunrise and Sunset:**
At the horizon, rays from the lower limb of the solar disk travel through denser atmospheric layers than rays from the upper limb, undergoing greater upward refraction. Consequently, the vertical diameter appears compressed by $\\approx 0.5^\\circ$, making the sun appear elliptical/oval.

**3. Advanced Sunrise and Delayed Sunset (Extended Day):**
Atmospheric refraction bends sunlight around the curvature of the Earth, allowing the sun to be visible when it is actually $\\approx 0.5^\\circ$ below the true astronomical horizon. This advances sunrise by $\\approx 2\\text{ minutes}$ and delays sunset by $\\approx 2\\text{ minutes}$, lengthening the daytime by approximately $4\\text{ minutes}$ each day.
    `.trim(),
    learningOutcomes: [
      'Explain the twinkling of stars and why planets do not twinkle',
      'Account for the oval shape of the sun at the horizon and advanced sunrise/delayed sunset',
    ],
  },
];

export const PHYSICS_CHAPTER15_WORKED_EXAMPLES: PhysicsWorkedExample[] = [
  {
    id: 'ex-15-1',
    title: 'Time Taken by Light to Travel 500 m in Water',
    problem:
      'How long will light take to travel a distance of 500 m in water? The refractive index of water is 1.33, and the velocity of light in a vacuum is 3 x 10^8 m/s.',
    given: {
      'Distance ($d$)': '500 m',
      'Refractive index of water ($\\mu_w$)': '1.33 = 4/3',
      'Speed of light in vacuum ($c$)': '3 x 10^8 m/s',
    },
    formula: 'v = \\frac{c}{\\mu}, \\quad t = \\frac{d}{v} = \\frac{d \\mu}{c}',
    steps: [
      'Calculate the speed of light in water:',
      '$$v = \\frac{c}{\\mu_w} = \\frac{3 \\times 10^8\\text{ m/s}}{1.33} \\approx 2.256 \\times 10^8\\text{ m/s}$$',
      'Calculate time taken to traverse distance $d = 500\\text{ m}$:',
      '$$t = \\frac{d}{v} = \\frac{500\\text{ m}}{2.256 \\times 10^8\\text{ m/s}} = \\frac{500 \\times 1.33}{3 \\times 10^8} = \\frac{665}{3 \\times 10^8} \\approx 2.217 \\times 10^{-6}\\text{ s}$$',
      '$$t \\approx 2.2 \\times 10^{-6}\\text{ s} = 2.2\\text{ }\\mu\\text{s}$$',
    ],
    result: 't = 2.2 x 10^-6 s (2.2 microseconds)',
    explanation:
      'Light slows down by a factor of 1.33 in water, requiring 2.2 microseconds to travel half a kilometer.',
  },
  {
    id: 'ex-15-2',
    title: 'Lateral Shift Through a 2 cm Thick Plate (mu = 2.0)',
    problem:
      'A light ray is incident at an angle of 45° with the normal to a 2 cm thick plate (μ = 2.0). Find the lateral shift in the path of light as it emerges from the plate.',
    given: {
      'Angle of incidence ($i$)': '45°',
      'Thickness ($t$)': '2 cm = 0.02 m',
      'Refractive index ($\mu$)': '2.0',
    },
    formula: '\\sin r = \\frac{\\sin i}{\\mu}, \\quad d = \\frac{t \\sin(i - r)}{\\cos r}',
    steps: [
      'Find angle of refraction $r$ using Snell\'s law:',
      '$$\\sin r = \\frac{\\sin 45^\\circ}{\\mu} = \\frac{1 / \\sqrt{2}}{2.0} = \\frac{1}{2\\sqrt{2}} = \\frac{0.7071}{2} = 0.3536$$',
      '$$r = \\sin^{-1}(0.3536) \\approx 20.7^\\circ$$',
      'Calculate $(i - r)$:',
      '$$i - r = 45^\\circ - 20.7^\\circ = 24.3^\\circ$$',
      'Calculate trigonometric components:',
      '$$\\sin(24.3^\\circ) \\approx 0.4115, \\quad \\cos(20.7^\\circ) \\approx 0.9354$$',
      'Compute lateral shift $d$:',
      '$$d = \\frac{t \\sin(i - r)}{\\cos r} = \\frac{2\\text{ cm} \\times 0.4115}{0.9354} = \\frac{0.823}{0.9354} \\approx 0.88\\text{ cm}$$',
    ],
    result: 'd = 0.88 cm (8.8 mm)',
    explanation:
      'The light ray emerges parallel to its incident trajectory but displaced laterally sideways by 0.88 cm.',
  },
  {
    id: 'ex-15-3',
    title: 'Traveling Microscope Measurement of Turpentine Refractive Index',
    problem:
      'A microscope is focused on a scratch on the bottom of a beaker. Turpentine is poured into the beaker to a depth of 4 cm, and it is found necessary to raise the microscope through a vertical distance of 1.25 cm to bring the scratch again into focus. Find the refractive index of the turpentine.',
    given: {
      'Real depth ($h$)': '4 cm',
      'Apparent upward shift ($s$)': '1.25 cm',
    },
    formula: "h' = h - s, \\quad \\mu = \\frac{\\text{Real Depth}}{\\text{Apparent Depth}} = \\frac{h}{h'}",
    steps: [
      'Calculate apparent depth $h\'$:',
      "$$h' = \\text{Real Depth} - \\text{Apparent Shift} = 4\\text{ cm} - 1.25\\text{ cm} = 2.75\\text{ cm}$$",
      'Apply refractive index equation:',
      "$$\\mu = \\frac{h}{h'} = \\frac{4\\text{ cm}}{2.75\\text{ cm}} = \\frac{4}{11/4} = \\frac{16}{11} \\approx 1.4545 \\approx 1.45$$",
    ],
    result: 'μ = 1.45',
    explanation:
      'The ratio of real depth to apparent depth directly provides the refractive index of turpentine as 1.45.',
  },
  {
    id: 'ex-15-4',
    title: 'Critical Angles for Air-Glass, Air-Water, and Water-Glass Interfaces',
    problem:
      'Calculate the critical angle for (i) an air-glass surface, (ii) an air-water surface, and (iii) a water-glass surface. (Given: μ_g = 1.50, μ_w = 1.33)',
    given: {
      'Glass refractive index ($\\mu_g$)': '1.50',
      'Water refractive index ($\\mu_w$)': '1.33',
    },
    formula: '\\sin C = \\frac{\\mu_{\\text{rarer}}}{\\mu_{\\text{denser}}}',
    steps: [
      '1. Air-Glass interface (denser = glass, rarer = air):',
      '$$\\sin C_1 = \\frac{1}{\\mu_g} = \\frac{1}{1.50} = 0.6667 \\implies C_1 = \\sin^{-1}(0.6667) \\approx 41.8^\\circ$$',
      '2. Air-Water interface (denser = water, rarer = air):',
      '$$\\sin C_2 = \\frac{1}{\\mu_w} = \\frac{1}{1.33} = 0.7519 \\implies C_2 = \\sin^{-1}(0.7519) \\approx 48.75^\\circ$$',
      '3. Water-Glass interface (denser = glass, rarer = water):',
      '$$\\sin C_3 = \\frac{\\mu_w}{\\mu_g} = \\frac{1.33}{1.50} = 0.8867 \\implies C_3 = \\sin^{-1}(0.8867) \\approx 62.46^\\circ$$',
    ],
    result: 'C(air-glass) = 41.8°, C(air-water) = 48.75°, C(water-glass) = 62.46°',
    explanation:
      'As the refractive index contrast between two media decreases, the critical angle increases toward 90°.',
  },
];

export const PHYSICS_CHAPTER15_MCQS: PhysicsMcq[] = [
  {
    id: 'mcq-15-1',
    questionNumber: 1,
    question: 'What remains unchanged for light during its refraction from one medium to another?',
    choices: ['velocity', 'wavelength', 'frequency', 'amplitude'],
    correctIndex: 2, // c
    explanation:
      'Frequency is an intrinsic property determined by the oscillating atomic source, so it remains strictly constant during refraction. Velocity and wavelength change proportionally (v = f * lambda).',
  },
  {
    id: 'mcq-15-2',
    questionNumber: 2,
    question: 'What happens when monochromatic light travels from air into glass?',
    choices: [
      'its velocity and wavelength increase',
      'its velocity increases while wavelength decreases',
      'its velocity and wavelength decrease while frequency remains constant',
      'all properties remain unchanged',
    ],
    correctIndex: 2, // c
    explanation:
      'Glass is optically denser than air (mu = 1.5 > 1). Thus, light slows down (v = c/mu) and its wavelength decreases (lambda = lambda_0/mu), while its frequency remains unchanged.',
  },
  {
    id: 'mcq-15-3',
    questionNumber: 3,
    question: 'The refractive index of glass with respect to air is 1.5. What is the velocity of light in glass?',
    choices: ['3 x 10^8 m/s', '2 x 10^8 m/s', '1.5 x 10^8 m/s', '2.25 x 10^8 m/s'],
    correctIndex: 1, // b
    explanation:
      'v = c / mu = (3 x 10^8 m/s) / 1.5 = 2.0 x 10^8 m/s.',
  },
  {
    id: 'mcq-15-4',
    questionNumber: 4,
    question: 'A glass slab has a thickness of 6 mm and mu = 1.5. What is the time in nanoseconds required for light to pass normally through the slab?',
    choices: ['0.02 ns', '0.03 ns', '0.04 ns', '0.05 ns'],
    correctIndex: 1, // b
    explanation:
      'Speed in glass v = c/mu = 2 x 10^8 m/s. Thickness d = 6 x 10^-3 m. Time t = d / v = (6 x 10^-3) / (2 x 10^8) = 3 x 10^-11 s = 0.03 ns.',
  },
  {
    id: 'mcq-15-5',
    questionNumber: 5,
    question: 'An air bubble inside a glass slab of refractive index mu = 1.5 appears at 6 cm when viewed normally from one side. What is the actual distance of the bubble from that surface?',
    choices: ['4 cm', '6 cm', '9 cm', '12 cm'],
    correctIndex: 2, // c
    explanation:
      'Real depth = Apparent depth * mu = 6 cm * 1.5 = 9 cm.',
  },
  {
    id: 'mcq-15-6',
    questionNumber: 6,
    question: 'The refractive index of water is 4/3 and that of glass is 3/2. What is the refractive index of glass with respect to water?',
    choices: ['1/2', '2', '9/8', '8/9'],
    correctIndex: 2, // c
    explanation:
      'w_mu_g = a_mu_g / a_mu_w = (3/2) / (4/3) = 9/8 = 1.125.',
  },
  {
    id: 'mcq-15-7',
    questionNumber: 7,
    question: 'Critical angle for total internal reflection from a medium to a vacuum is 30°. What is the velocity of light in that medium?',
    choices: ['1.5 x 10^8 m/s', '2.0 x 10^8 m/s', '3.0 x 10^8 m/s', '0.75 x 10^8 m/s'],
    correctIndex: 0, // a
    explanation:
      'mu = 1 / sin C = 1 / sin 30° = 1 / 0.5 = 2. Velocity in medium v = c / mu = (3 x 10^8 m/s) / 2 = 1.5 x 10^8 m/s.',
  },
  {
    id: 'mcq-15-8',
    questionNumber: 8,
    question: 'On what physical principle are optical fibers based?',
    choices: ['refraction', 'dispersion', 'interference', 'total internal reflection'],
    correctIndex: 3, // d
    explanation:
      'Optical fibers transmit light along their core via repeated lossless total internal reflections at the core-cladding boundary.',
  },
  {
    id: 'mcq-15-9',
    questionNumber: 9,
    question: 'For which of the following colors of light is the critical angle minimum for a given pair of media?',
    choices: ['red', 'yellow', 'green', 'violet'],
    correctIndex: 3, // d
    explanation:
      'By Cauchy formula, refractive index is maximum for violet light (mu_v > mu_r). Since sin C = 1/mu, a larger refractive index produces a smaller critical angle. Thus, C is minimum for violet light.',
  },
  {
    id: 'mcq-15-10',
    questionNumber: 10,
    question: 'When a ray of light enters from one medium to another, then its velocity in the second medium is doubled. What is the angle of incidence so that total internal reflection may not take place?',
    choices: ['30°', '60°', '90°', '180°'],
    correctIndex: 0, // a
    explanation:
      'v2 = 2 * v1 means light enters a rarer medium with relative index 1/mu = v1/v2 = 1/2. The critical angle is C = arcsin(1/2) = 30°. For total internal reflection NOT to take place, the angle of incidence must be less than or equal to the critical angle (i <= 30°).',
  },
];

export const PHYSICS_CHAPTER15_EXERCISES_WRITTEN: PhysicsWrittenQuestion[] = [
  {
    id: 'q-15-11',
    questionNumber: 11,
    category: 'Theoretical',
    title: 'Cause of Refraction, Lateral Shift Definition & Factors, and Color Speed in Media',
    prompt:
      'Answer the following fundamental conceptual and theoretical questions on refraction:',
    subparts: [
      {
        label: '(a)',
        prompt: 'Why does refraction of light occur when light passes from one medium to another?',
        answer:
          'Refraction occurs because light travels with different phase velocities in different physical media. When a wavefront strikes an optical boundary obliquely, one edge of the wavefront enters the new medium and alters its speed before the opposite edge does. This differential change in speed across the wavefront causes the direction of propagation to bend.',
      },
      {
        label: '(b)',
        prompt: 'What is lateral shift? How does the lateral shift change with the increase in the angle of incidence?',
        answer:
          'Lateral shift is the perpendicular distance between the original incident ray path and the emergent ray when light passes through a parallel-sided transparent slab. From the formula d = t * sin(i - r) / cos r, lateral shift increases continuously as the angle of incidence i increases from 0° (where d = 0) up to 90° (where d approaches slab thickness t).',
      },
      {
        label: '(c)',
        prompt: 'Which color of light travels faster in an optical medium like glass?',
        answer:
          'Red light travels faster. According to Cauchy\'s dispersion formula, refractive index decreases with increasing wavelength (mu_red < mu_violet). Since velocity is v = c / mu, red light (having the longest visible wavelength) experiences the lowest refractive index and therefore travels with the highest speed in any material medium.',
      },
    ],
    answer: 'Complete multi-part theoretical explanations covering refraction cause, lateral shift dynamics, and chromatic dispersion speeds.',
  },
  {
    id: 'q-15-12',
    questionNumber: 12,
    category: 'Theoretical',
    title: 'Snell Law at Normal Incidence, Shallow Pool Illusion, Letter Elevation, and Water Travel Time',
    prompt:
      'Answer the following questions on Snell\'s law limits, apparent depth, and light transit time:',
    subparts: [
      {
        label: '(a)',
        prompt: 'Can the refractive index be defined using Snell\'s law for the case of normal incidence? Explain.',
        answer:
          'For normal incidence, i = 0° and r = 0°, giving sin i / sin r = 0 / 0, which is an indeterminate mathematical form. Therefore, Snell\'s law in its ratio form cannot directly define the refractive index at normal incidence. However, refractive index remains defined physically as the ratio of light speeds (mu = c / v) or paraxial depths (mu = Real Depth / Apparent Depth).',
      },
      {
        label: '(b)',
        prompt: 'Why does a clear pool of water always appear shallower than it actually is?',
        answer:
          'Light rays emanating from the bed of the pool travel from water (optically denser) into air (optically rarer), bending away from the normal at the water surface. When an observer looks down, the backward extensions of these diverging refracted rays intersect at a virtual image point higher than the actual bed. Consequently, the apparent depth is reduced by a factor of 1/mu: h\' = h / 1.33 ≈ 0.75 h.',
      },
      {
        label: '(c)',
        prompt: 'If a plane glass slab is placed on letters of different colors, then the violet-colored letters appear more and more raised up, why?',
        answer:
          'The apparent elevation (shift) of an object viewed through a slab of thickness t is s = t(1 - 1/mu). By Cauchy\'s formula, violet light has a shorter wavelength and experiences a higher refractive index than red light (mu_violet > mu_red). A larger value of mu yields a smaller 1/mu, making (1 - 1/mu) larger. Consequently, the violet letters undergo the greatest upward shift and appear most elevated.',
      },
      {
        label: '(d)',
        prompt:
          'How long will light take to travel a distance of 500 m in water? Refractive index of water is 1.33, and velocity of light in vacuum is 3 x 10^8 m/s. [2.2 x 10^-6 s]',
        answer:
          'Calculate transit time using v = c / mu:',
        steps: [
          'v = (3 x 10^8) / 1.33 = 2.256 x 10^8 m/s.',
          't = d / v = 500 / (2.256 x 10^8) = 2.217 x 10^-6 s ≈ 2.2 x 10^-6 s.',
        ],
        result: '2.2 x 10^-6 s',
      },
    ],
    answer: 'Complete solutions for indeterminate normal incidence, paraxial pool depth, chromatic letter shift, and water transit time calculation.',
  },
  {
    id: 'q-15-13',
    questionNumber: 13,
    category: 'Theoretical',
    title: 'Factors Affecting Refractive Index, Critical Angle Formula, Natural TIR, and Turpentine Index',
    prompt:
      'Answer the following questions on refractive parameters, critical angles, and traveling microscope measurement:',
    subparts: [
      {
        label: '(a)',
        prompt: 'On what factors does the value of the refractive index depend?',
        answer:
          '1. Nature of the pair of media (atomic/molecular structure and polarizability).\n2. Wavelength (color) of light (mu decreases with increasing wavelength: Cauchy formula).\n3. Temperature of the medium (higher temperature decreases density, lowering mu).\n4. Optical density / concentration of the medium.',
      },
      {
        label: '(b)',
        prompt: 'What is the value of the critical angle for the medium in terms of its refractive index?',
        answer:
          'The critical angle C for a medium of refractive index mu surrounded by air is given by: sin C = 1 / mu => C = arcsin(1 / mu). For two media of indices mu1 (denser) and mu2 (rarer): sin C = mu2 / mu1.',
      },
      {
        label: '(c)',
        prompt: 'Describe any natural phenomenon in which total internal reflection plays a part.',
        answer:
          'Atmospheric Mirage: On hot summer days, air near the ground becomes intensely heated and less dense than the cooler air above. Light rays from the sky or tree tops traveling obliquely downward enter progressively rarer layers, bending away from the normal until the angle of incidence exceeds the critical angle. The rays undergo total internal reflection upward to the observer\'s eyes, creating shimmering inverted images that mimic a pool of water on highways or desert sands.',
      },
      {
        label: '(d)',
        prompt:
          'A microscope is focused on a scratch on the bottom of a beaker. Turpentine is poured into the beaker to a depth of 4 cm, and it is found necessary to raise the microscope through a vertical distance of 1.25 cm to bring the scratch again into focus. Find the refractive index of the turpentine. [1.45]',
        answer:
          'Use real depth and apparent shift:',
        steps: [
          'Real depth h = 4 cm, apparent shift s = 1.25 cm.',
          'Apparent depth h\' = h - s = 4 - 1.25 = 2.75 cm.',
          'mu = h / h\' = 4 / 2.75 = 16 / 11 ≈ 1.4545 ≈ 1.45.',
        ],
        result: 'μ = 1.45',
      },
    ],
    answer: 'Complete answers covering refractive index dependencies, critical angle relation, mirage physics, and traveling microscope calculations.',
  },
  {
    id: 'q-15-14',
    questionNumber: 14,
    category: 'Theoretical',
    title: 'Midday Object Shaking, Oval Sun at Horizon, and Optical Fiber Critical Angle',
    prompt:
      'Answer the following atmospheric and waveguide optics questions:',
    subparts: [
      {
        label: '(a)',
        prompt: 'During midday objects appear to be shaking in summer, why?',
        answer:
          'During hot summer middays, terrestrial heat creates turbulent, rising convection currents of hot air interspersed with cooler air pockets. Because the refractive index of air varies with temperature, light rays passing through these turbulent air layers undergo rapid, random, and continuously shifting refractions, causing distant objects viewed through the air to appear to waver and shake.',
      },
      {
        label: '(b)',
        prompt: 'Why does the sun look a little oval when it is at the horizon?',
        answer:
          'At the horizon, atmospheric density decreases rapidly with altitude. Light rays from the lower edge of the sun travel through thicker and denser air than rays from the upper edge, undergoing greater upward atmospheric refraction. This differential refraction compresses the vertical diameter of the solar disk by approximately 0.5°, while the horizontal diameter remains unaffected, causing the sun to appear distinctly oval/elliptical.',
      },
      {
        label: '(c)',
        prompt:
          'An optical fiber (μ = 1.72) is surrounded by a glass coating (μ = 1.50). Find the critical angle for total internal reflection at the fiber-glass interface. [60.7°]',
        answer:
          'Apply the critical angle formula between core (denser) and cladding (rarer):',
        steps: [
          'Core index mu1 = 1.72, cladding index mu2 = 1.50.',
          'sin C = mu2 / mu1 = 1.50 / 1.72 ≈ 0.8721.',
          'C = arcsin(0.8721) ≈ 60.7°.',
        ],
        result: 'C = 60.7°',
      },
    ],
    answer: 'Complete theoretical explanations for convective air wavering, horizon solar compression, and optical fiber critical angle derivation.',
  },
  {
    id: 'q-15-15',
    questionNumber: 15,
    category: 'Theoretical',
    title: 'Air-Glass TIR Feasibility, Totally Reflecting Prisms, and Shining Glass Cracks',
    prompt:
      'Answer the following questions on total internal reflection constraints and applications:',
    subparts: [
      {
        label: '(a)',
        prompt: 'A ray of light through air strikes a glass surface. Is there a range of angles for which total internal reflection takes place?',
        answer:
          'No. Total internal reflection can ONLY occur when light travels from an optically denser medium into an optically rarer medium. When light travels from air into glass, it enters a denser medium (mu_glass > mu_air), bending towards the normal for all angles of incidence (0° to 90°). Hence, TIR can never occur for light incident from air onto glass.',
      },
      {
        label: '(b)',
        prompt: 'What is a totally reflecting prism?',
        answer:
          'A totally reflecting prism is a right-angled isosceles prism (angles 45°-90°-45°) made of crown glass (critical angle C ≈ 42°). When light strikes an internal face at 45°, the angle of incidence exceeds the critical angle (45° > 42°), causing 100% total internal reflection to deviate light by 90° or 180° without reflection loss.',
      },
      {
        label: '(c)',
        prompt: 'Why does a crack in glass appear shining when viewed from a suitable direction?',
        answer:
          'A crack in glass contains a microscopic thin film of air between the two severed glass surfaces. Light travelling through the glass strikes this glass-air interface (denser to rarer). When viewed from directions where the angle of incidence exceeds the critical angle of glass (i > 42°), total internal reflection occurs, reflecting almost 100% of the light back to the viewer\'s eyes and making the crack glisten like a bright silver mirror.',
      },
    ],
    answer: 'Complete conceptual and physical explanations on TIR medium constraints, prism geometry, and shining glass fractures.',
  },
  {
    id: 'q-15-16',
    questionNumber: 16,
    category: 'Theoretical',
    title: 'Black-Topped Road Mirage, Diamond Sparkle, Rarer Medium TIR Constraint, and Interface Refraction',
    prompt:
      'Answer the following questions on mirages, diamond brilliance, medium requirements, and refraction angles:',
    subparts: [
      {
        label: '(a)',
        prompt: 'A black-topped road often appears to be covered with water when seen from a distance in summer. Explain.',
        answer:
          'Black asphalt strongly absorbs solar radiation, creating a superheated layer of low-density air immediately above the road surface. Light rays from the sky traveling downward into progressively rarer air layers bend away from the normal until the angle of incidence exceeds the critical angle. Total internal reflection directs the sky\'s light upward into the driver\'s eyes, creating a shimmering virtual reflection of the sky that closely resembles a puddle of water.',
      },
      {
        label: '(b)',
        prompt: 'Why does a piece of diamond sparkle with great brilliance?',
        answer:
          'Diamond has an exceptionally large refractive index (mu ≈ 2.42), which makes its critical angle extraordinarily small (C ≈ 24.4°). Skilled diamond cutters fashion the facets so that light entering the diamond from almost any direction strikes internal faces at angles greater than 24.4°, undergoing multiple total internal reflections before exiting through specific top facets, producing vivid flashes of light and brilliance.',
      },
      {
        label: '(c)',
        prompt: 'Can total internal reflection be achieved if the object is originated in the rarer medium? Explain with a diagram to justify your answer.',
        answer:
          'No. If light originates in a rarer medium and enters a denser medium, it always refracts towards the normal (r < i). Even at grazing incidence (i -> 90°), the angle of refraction reaches a maximum limit equal to the critical angle (r = C < 90°). Refraction always occurs into the denser medium; hence, total internal reflection is physically impossible when light originates in the rarer medium.',
      },
      {
        label: '(d)',
        prompt:
          'A ray of light from water is incident at an angle of 70° on the water-glass interface. Calculate the angle of refraction in the glass. (a_μ_g = 1.5, a_μ_w = 1.33) [56.4°]',
        answer:
          'Apply Snell\'s law across the water-glass interface: n_w * sin i = n_g * sin r:',
        steps: [
          'Given: i = 70°, n_w = 1.33, n_g = 1.5.',
          'sin r = (n_w / n_g) * sin i = (1.33 / 1.5) * sin 70° = 0.8867 * 0.9397 = 0.8332.',
          'r = arcsin(0.8332) ≈ 56.4°.',
        ],
        result: 'r = 56.4°',
      },
    ],
    answer: 'Complete multi-part solutions on highway mirage optics, diamond facets, rarity constraints, and water-glass Snell calculation.',
  },
  {
    id: 'q-15-17',
    questionNumber: 17,
    category: 'Numerical',
    title: 'Angle of Refraction into Glass for Light Incident at 30° from Water',
    prompt:
      'The refractive index for water is 1.33, and for glass it is 1.5. A ray of light travelling in water is incident at an angle of 30° upon a water-glass interface. Calculate the angle of refraction into the glass. [26.4°]',
    given: {
      'Water refractive index ($n_w$)': '1.33',
      'Glass refractive index ($n_g$)': '1.50',
      'Angle of incidence in water ($i$)': '30°',
    },
    formula: 'n_w \\sin i = n_g \\sin r \\implies \\sin r = \\left(\\frac{n_w}{n_g}\\right) \\sin i',
    steps: [
      'Apply Snell\'s law across water-glass boundary: $n_w \\sin i = n_g \\sin r$.',
      'Substitute values: $1.33 \\times \\sin 30^\\circ = 1.50 \\times \\sin r$.',
      '$$\\sin r = \\frac{1.33 \\times 0.5}{1.50} = \\frac{0.665}{1.50} \\approx 0.4433$$',
      'Calculate $r$:',
      '$$r = \\sin^{-1}(0.4433) \\approx 26.31^\\circ \\approx 26.4^\\circ$$',
    ],
    result: 'r = 26.4°',
    answer:
      'The angle of refraction of the light ray into the glass is 26.4°.',
  },
  {
    id: 'q-15-18',
    questionNumber: 18,
    category: 'Numerical',
    title: 'Critical Angle for Glass-Water Interface',
    prompt:
      'What is the critical angle for a ray going from glass into water? The refractive indices of glass and water are 1.62 and 1.32 respectively. [54.6°]',
    given: {
      'Glass index ($n_g$)': '1.62 (denser medium)',
      'Water index ($n_w$)': '1.32 (rarer medium)',
    },
    formula: '\\sin C = \\frac{n_w}{n_g} \\implies C = \\sin^{-1}\\left(\\frac{n_w}{n_g}\\right)',
    steps: [
      'Light travels from glass into water (denser to rarer).',
      'Apply critical angle formula: $\\sin C = \\frac{n_{\\text{rarer}}}{n_{\\text{denser}}} = \\frac{n_w}{n_g}$.',
      '$$\\sin C = \\frac{1.32}{1.62} = \\frac{132}{162} = \\frac{22}{27} \\approx 0.8148$$',
      '$$C = \\sin^{-1}(0.8148) \\approx 54.57^\\circ \\approx 54.6^\\circ$$',
    ],
    result: 'C = 54.6°',
    answer:
      'The critical angle for light travelling from glass into water is 54.6°.',
  },
  {
    id: 'q-15-19',
    questionNumber: 19,
    category: 'Numerical',
    title: 'Apparent Position of Object Below 6 cm Glass Slab and 4 cm Water Layer',
    prompt:
      'What is the apparent position of an object below a rectangular block of glass 6 cm thick, if a layer of water 4 cm thick is on top of the glass? (Given: a_μ_g = 1.5 and a_μ_w = 1.33) [7 cm]',
    given: {
      'Glass thickness ($t_g$)': '6 cm',
      'Glass refractive index ($\mu_g$)': '1.5 = 3/2',
      'Water thickness ($t_w$)': '4 cm',
      'Water refractive index ($\mu_w$)': '1.33 = 4/3',
    },
    formula: "h' = \\frac{t_g}{\\mu_g} + \\frac{t_w}{\\mu_w}",
    steps: [
      'Total real depth of the object below top surface: $h = t_g + t_w = 6\\text{ cm} + 4\\text{ cm} = 10\\text{ cm}$.',
      "Apparent depth due to glass: $h_g' = \\frac{t_g}{\\mu_g} = \\frac{6}{1.5} = 4.0\\text{ cm}$.",
      "Apparent depth due to water: $h_w' = \\frac{t_w}{\\mu_w} = \\frac{4}{1.333} = 4 \\times \\frac{3}{4} = 3.0\\text{ cm}$.",
      'Total apparent depth from top water surface:',
      "$$h' = h_g' + h_w' = 4.0\\text{ cm} + 3.0\\text{ cm} = 7.0\\text{ cm}$$",
      '(The object appears elevated by $s = 10 - 7 = 3\\text{ cm}$ toward the surface).',
    ],
    result: 'Apparent depth = 7 cm below surface',
    answer:
      'The apparent position of the object is 7 cm below the top surface of the water layer.',
  },
  {
    id: 'q-15-20',
    questionNumber: 20,
    category: 'Numerical',
    title: 'Critical Angle for Glass Slab Immersed in Water',
    prompt:
      'A glass slab is immersed in water. Find the critical angle at the glass-water interface. (Given: a_μ_g = 1.5 and a_μ_w = 1.33) [62.46°]',
    given: {
      'Glass refractive index ($\mu_g$)': '1.50',
      'Water refractive index ($\mu_w$)': '1.33',
    },
    formula: '\\sin C = \\frac{\\mu_w}{\\mu_g} \\implies C = \\sin^{-1}\\left(\\frac{\\mu_w}{\\mu_g}\\right)',
    steps: [
      'For total internal reflection at the glass-water boundary, light must originate in the denser medium (glass) towards water.',
      '$$\\sin C = \\frac{\\mu_w}{\\mu_g} = \\frac{1.33}{1.50} = \\frac{4/3}{3/2} = \\frac{8}{9} \\approx 0.8889$$',
      '$$C = \\sin^{-1}(0.8867\\text{ or }0.8889) \\approx 62.46^\\circ$$',
    ],
    result: 'C = 62.46°',
    answer:
      'The critical angle at the glass-water interface is 62.46°.',
  },
];

export const PHYSICS_CHAPTER15_PROJECT_WORK: ProjectWorkItem[] = [
  {
    id: 'proj-15-1',
    title: 'CDC Project Work 15.1: Determination of Refractive Index of Glass Slab by Traveling Microscope',
    objective:
      'Determine the refractive index of a rectangular glass block using a traveling microscope and lycopodium powder.',
    procedure:
      '1. Make a fine ink dot on a sheet of white paper and focus the traveling microscope on it; record vertical vernier reading R1.\n2. Place the glass slab over the ink dot. Refraction elevates the dot. Refocus the microscope on the image of the dot; record reading R2.\n3. Sprinkle fine lycopodium powder on the top surface of the glass slab. Refocus the microscope on the powder grains; record reading R3.\n4. Calculate Real Depth = R3 - R1, Apparent Depth = R3 - R2, and compute mu = (R3 - R1) / (R3 - R2).',
    expectedOutcome:
      'The measured refractive index of the crown glass slab is found to be approximately 1.50 ± 0.02.',
  },
];

export const PHYSICS_CHAPTER15_REVISION_CONCEPTS: RevisionConcept[] = [
  {
    id: 'rev-15-1',
    title: 'Snell Law and Speed Inversion',
    category: 'Core Principle',
    summary:
      'n1 * sin i = n2 * sin r. When light enters a denser medium (n2 > n1), speed and wavelength decrease while frequency remains strictly invariant (v = f * lambda).',
    keyTakeaway:
      'Frequency is an invariant marker of the light source, untouched by any refracting boundary.',
  },
  {
    id: 'rev-15-2',
    title: 'Lateral Shift Equation',
    category: 'Slab Optics',
    summary:
      'd = t * sin(i - r) / cos r. Emergent rays are parallel to incident rays (e = i) but laterally displaced. Shift increases with slab thickness t, angle of incidence i, and refractive index mu.',
    keyTakeaway:
      'Parallel slab creates zero angular deviation, only a parallel lateral shift.',
  },
  {
    id: 'rev-15-3',
    title: 'Real Depth vs Apparent Depth',
    category: 'Paraxial Observation',
    summary:
      'mu = Real Depth / Apparent Depth = h / h\'. Apparent upward elevation is s = h(1 - 1/mu). For multiple strata, total apparent depth is the sum of individual reduced depths: h\' = sum(t_i / mu_i).',
    keyTakeaway:
      'Submerged objects appear elevated by h(1 - 1/mu). Violet light experiences greater shift than red light.',
  },
  {
    id: 'rev-15-4',
    title: 'Total Internal Reflection Criteria',
    category: 'Waveguide Physics',
    summary:
      'TIR requires: (1) Light traveling from denser to rarer medium (n1 > n2), and (2) Angle of incidence exceeding critical angle (i > C), where sin C = n2 / n1.',
    keyTakeaway:
      'TIR cannot occur when light travels from rarer to denser media under any angle.',
  },
  {
    id: 'rev-15-5',
    title: 'Atmospheric Refraction Manifestations',
    category: 'Atmospheric Optics',
    summary:
      'Desert/road mirages result from hot, low-density ground air reflecting sky light via TIR. Twinkling stars stem from turbulent air density fluctuations. Oval sun at horizon results from differential vertical refraction.',
    keyTakeaway:
      'Day length is extended by ~4 minutes daily due to atmospheric light bending around the curved horizon.',
  },
];
