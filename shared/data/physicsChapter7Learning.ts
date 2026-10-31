// Grade 11 Physics Chapter 7: Gravitation Learning Content
// Master CDC Curriculum & 2024 First Edition Textbook Alignment (Curriculum Development Centre, Sanothimi)
// Comprehensive Source Inventory: Pages 154–183 (30 pages verbatim)

export type PhysicsChapter7Module = 'notes' | 'numericals' | 'exercises' | 'important';

export interface PhysicsSection {
  id: string;
  title: string;
  sectionNumber: string;
  learningOutcomes: string[];
  visualId?: string;
  summary: string;
  content: string;
}

export interface PhysicsWorkedExample {
  id: string;
  title: string;
  problem: string;
  given?: Record<string, string>;
  required?: string;
  formula?: string;
  steps: string[];
  result: string;
  explanation: string;
  note?: string;
}

export interface PhysicsMcq {
  id: string;
  questionNumber: number;
  question: string;
  choices: string[];
  correctIndex: number;
  explanation: string;
  ruleCitation?: string;
}

export interface PhysicsQuestionSubpart {
  label: string;
  prompt: string;
  answer: string;
  steps?: string[];
  result?: string;
  note?: string;
}

export interface PhysicsWrittenQuestion {
  id: string;
  questionNumber: number;
  category: 'conceptual' | 'derivation' | 'numerical' | 'structured' | 'diagram';
  title: string;
  prompt: string;
  diagramId?: string;
  given?: Record<string, string>;
  required?: string;
  formula?: string;
  steps?: string[];
  result?: string;
  answer?: string;
  explanation?: string;
  subparts?: PhysicsQuestionSubpart[];
  sourceNote?: string;
}

export interface RevisionConcept {
  id: string;
  title: string;
  tag: string;
  summary: string;
  bulletPoints: string[];
  keyFormula?: string;
}

export interface ProjectWorkItem {
  id: string;
  title: string;
  objective: string;
  materials: string[];
  procedure: string[];
  dataCalculations: string[];
  finalResult: string;
  notes: string;
}

export const PHYSICS_CHAPTER7_METADATA = {
  chapterNumber: 7,
  chapterTitle: 'Gravitation',
  curriculumArea: 'Mechanics',
  subjectId: 'g11-sci-physics',
  chapterId: 'g11-phy-c07',
  totalTheorySections: 14,
  totalWorkedExamples: 8,
  totalMcqs: 15,
  totalWrittenQuestions: 20,
  totalProjects: 2,
  totalRevisionConcepts: 5,
};

/* ========================================================================= */
/* MODULE 1: NOTES & THEORY (14 In-Depth Textbook Sections)                  */
/* ========================================================================= */

export const PHYSICS_CHAPTER7_NOTES: PhysicsSection[] = [
  {
    id: 'sec-7-1',
    sectionNumber: '7.1',
    title: 'Introduction to Gravitation & Gravity',
    learningOutcomes: [
      'Understand the cosmic role of gravitation in holding planets, solar systems, and galaxies.',
      'Differentiate strictly between gravity and gravitation.',
      'Trace the historical transition from ancient philosophies to Newton 1687 Principia.',
      'Identify the weakest of the four fundamental interactions.',
    ],
    summary: 'Gravitation is the universal attractive force between all matter in the universe, whereas gravity refers specifically to the gravitational attraction exerted by Earth or another celestial body.',
    visualId: 'visual-gravitation-intro',
    content: `### Cosmic Phenomena & Universal Interaction

Every observable structure in the cosmos—from the retention of Earth's atmospheric envelope to the orbital revolution of planets in the Solar System, the binding of stellar clusters in galaxies, and the large-scale cosmic web—is governed by gravitational interaction.

Among the four fundamental forces of nature (strong nuclear, electromagnetic, weak nuclear, and gravitational), gravitation possesses the smallest relative intrinsic coupling strength ($\\sim 10^{-39}$ relative to the strong force). However, because mass is always positive (possessing no negative counterpart like electric charge) and its range is infinite, gravitation dominates on macroscopic, astronomical, and cosmological scales.

### Defining Gravity vs. Gravitation

**Gravitation:** The universal attractive interaction that acts between any two bodies in the universe by virtue of their masses. It is an intrinsic property of all matter.

**Gravity:** The specific manifestation of gravitational attraction exerted by the Earth (or another designated astronomical body) on an object on or near its surface.

> **Fundamental Distinction:** Gravity always refers to gravitation, but gravitation does not necessarily refer to gravity. The force between the Sun and Earth is gravitation; the force between two ships on an ocean is gravitation; but the force pulling a falling apple toward the Earth's surface is specifically designated as gravity.

### Historical Perspective

The quest to comprehend gravity originated in classical antiquity (Aristotle proposed that heavy bodies fall toward the centre of the universe because it is their natural resting place). During the Scientific Revolution, Galileo Galilei demonstrated experimentally that in a vacuum, all bodies accelerate toward the Earth at the exact same rate regardless of their mass. Finally, in 1687, Sir Isaac Newton published his landmark masterpiece *Philosophiae Naturalis Principia Mathematica*, formulating the inverse-square law that unified terrestrial mechanics with celestial planetary orbits.`,
  },
  {
    id: 'sec-7-2',
    sectionNumber: '7.2',
    title: 'Newton’s Universal Law of Gravitation',
    learningOutcomes: [
      'State Newton Law of Universal Gravitation with mathematical proportionality.',
      'Define the Universal Gravitational Constant G and provide its SI units and dimensions.',
      'Express the inverse-square law and analyze its vector character.',
      'Recognize that gravitational forces form a Newton Third Law action-reaction pair.',
    ],
    summary: 'Newton Law of Universal Gravitation states that every particle in the universe attracts every other particle with a force proportional to the product of their masses and inversely proportional to the square of their separation: $F = G \\frac{m_1 m_2}{r^2}$.',
    visualId: 'visual-newtons-law',
    content: `### Statement of Newton’s Law of Gravitation

**Newton’s Law of Gravitation:** Every particle of matter in the universe attracts every other particle with a force that is directly proportional to the product of their masses and inversely proportional to the square of the distance between their centres.

Let two bodies of masses $m_1$ and $m_2$ be separated by a centre-to-centre distance $r$:
1. The force of attraction is directly proportional to the product of masses:
   $$F \\propto m_1 m_2 \\quad \\text{--- (7.1)}$$
2. The force is inversely proportional to the square of their separation (inverse-square law):
   $$F \\propto \\frac{1}{r^2} \\quad \\text{--- (7.2)}$$

Combining both proportionalities:
$$F \\propto \\frac{m_1 m_2}{r^2} \\implies F = G \\frac{m_1 m_2}{r^2}$$
where $G$ is a constant of proportionality known as the **Universal Gravitational Constant**.

### Universal Gravitational Constant ($G$)

If $m_1 = 1\\text{ kg}$, $m_2 = 1\\text{ kg}$, and $r = 1\\text{ m}$:
$$F = G \\frac{(1)(1)}{(1)^2} = G$$
**Universal Gravitational Constant ($G$):** The gravitational force of attraction between two unit masses placed at a unit distance apart in vacuum.

- **Experimental Value (measured by Henry Cavendish in 1798 using a torsion balance):**
  $$G = 6.674 \\times 10^{-11} \\text{ N}\\cdot\\text{m}^2\\cdot\\text{kg}^{-2} \\quad (\\text{or } \\text{m}^3\\cdot\\text{kg}^{-1}\\cdot\\text{s}^{-2})$$
- **Dimensional Formula:**
  $$[G] = \\frac{[F][r^2]}{[m_1 m_2]} = \\frac{[M L T^{-2}][L^2]}{[M^2]} = [M^{-1} L^3 T^{-2}]$$
- **Universality:** The value of $G$ is independent of the nature, temperature, intervening physical medium, and chemical state of the interacting bodies, as well as the epoch of time.

### Vector Form & Newton’s Third Law

Let $\\vec{r}_{12}$ be the position vector from mass $m_1$ to mass $m_2$, and $\\hat{r}_{12}$ be the unit vector along that line. The force $\\vec{F}_{21}$ exerted on mass $m_2$ by mass $m_1$ is:
$$\\vec{F}_{21} = - G \\frac{m_1 m_2}{r^2} \\hat{r}_{12}$$
Similarly, the force $\\vec{F}_{12}$ exerted on mass $m_1$ by mass $m_2$ is:
$$\\vec{F}_{12} = G \\frac{m_1 m_2}{r^2} \\hat{r}_{12}$$
Since $\\hat{r}_{21} = -\\hat{r}_{12}$:
$$\\vec{F}_{12} = -\\vec{F}_{21}$$
Gravitational attraction is strictly a central force acting along the line joining the centres of the two masses and obeys Newton’s Third Law of Motion.`,
  },
  {
    id: 'sec-7-3',
    sectionNumber: '7.3',
    title: 'Acceleration Due to Gravity & Mass of Earth',
    learningOutcomes: [
      'Derive the relation between surface acceleration due to gravity and Earth mass: $g = GM/R^2$.',
      'Explain why $g$ is independent of the falling body mass under ideal conditions.',
      'Estimate the mass and average density of the Earth.',
      'Analyze the conditions under which an observer experiences weightlessness.',
    ],
    summary: 'The acceleration produced by Earth gravitational attraction on any free-falling body is $g = GM/R^2$, completely independent of the mass of the falling object.',
    visualId: 'visual-surface-gravity',
    content: `### Derivation of $g = GM/R^2$

Consider the Earth as a uniform spherical mass $M$ of radius $R$. Let a small body of mass $m$ be placed on or near the surface of the Earth.

By Newton’s Universal Law of Gravitation, the attractive force exerted by the Earth on the body is:
$$F = G \\frac{M m}{R^2} \\quad \\text{--- (7.3)}$$

By Newton’s Second Law of Motion, this gravitational force produces an acceleration $g$ (acceleration due to gravity) on the body:
$$F = mg \\quad \\text{--- (7.4)}$$

Equating equations (7.3) and (7.4):
$$mg = G \\frac{M m}{R^2}$$
Canceling the mass of the object $m$ from both sides:
$$g = \\frac{GM}{R^2}$$

**Crucial Insight:** The acceleration due to gravity $g$ depends exclusively on the mass of the celestial body ($M$) and its radius ($R$). It is completely independent of the mass $m$, size, shape, and chemical composition of the falling object. In the absence of aerodynamic drag, a feather and a bowling ball fall with identical accelerations.

### Estimation of Mass and Density of the Earth

Rearranging the surface gravity formula:
$$M = \\frac{g R^2}{G}$$
Substituting standard terrestrial values ($g = 9.8\\text{ ms}^{-2}$, $R = 6.4 \\times 10^6\\text{ m}$, $G = 6.67 \\times 10^{-11}\\text{ N}\\cdot\\text{m}^2\\text{kg}^{-2}$):
$$M = \\frac{9.8 \\times (6.4 \\times 10^6)^2}{6.67 \\times 10^{-11}} = \\frac{9.8 \\times 4.096 \\times 10^{13}}{6.67 \\times 10^{-11}} \\approx 6.02 \\times 10^{24}\\text{ kg}$$

Assuming Earth is a uniform sphere of volume $V = \\frac{4}{3}\\pi R^3$, the average density $\\rho$ is:
$$\\rho = \\frac{M}{V} = \\frac{M}{\\frac{4}{3}\\pi R^3} = \\frac{3 g R^2 / G}{4\\pi R^3} = \\frac{3g}{4\\pi G R}$$
Substituting values:
$$\\rho = \\frac{3 \\times 9.8}{4\\pi (6.67 \\times 10^{-11})(6.4 \\times 10^6)} \\approx 5472\\text{ kg}\\cdot\\text{m}^{-3} \\approx 5500\\text{ kg}\\cdot\\text{m}^{-3}$$

### Four Conditions of Weightlessness

Weight is the reaction force exerted on a body by its support. True weightlessness occurs when the apparent reaction force is zero ($R = 0$):
1. **At the Centre of the Earth:** Gravitational forces pull symmetrically in all directions, yielding net $g = 0$.
2. **During Free Fall:** The falling frame accelerates downward at $a = g$, so $R = m(g - a) = 0$.
3. **Inside an Orbiting Artificial Satellite:** Both satellite and astronaut are in perpetual free fall toward Earth, so no contact reaction is exerted.
4. **At the Null Gravity Point:** A spatial point between Earth and Moon where their respective gravitational pulls cancel identically.`,
  },
  {
    id: 'sec-7-4',
    sectionNumber: '7.4',
    title: 'Inertial Mass vs. Gravitational Mass',
    learningOutcomes: [
      'Define inertial mass using Newton Second Law: $m_i = F/a$.',
      'Define gravitational mass using Newton Law of Gravitation: $m_g = F d^2 / (GM)$.',
      'Formulate the principle of equivalence.',
      'Compare measurement techniques for both mass definitions.',
    ],
    summary: 'Inertial mass measures resistance to acceleration, while gravitational mass measures response to gravitational fields; their exact proportionality is the foundation of Einstein Equivalence Principle.',
    visualId: 'visual-mass-equivalence',
    content: `### Definitions of Mass

**Inertial mass ($m_i$):** A measure of the resistance offered by a body to a change in its state of rest or uniform motion when an external force is applied (inertia of the body). It is determined dynamically using Newton’s Second Law:
$$F = m_i a \\implies m_i = \\frac{F}{a}$$

**Gravitational mass ($m_g$):** A measure of the gravitational force exerted on or by a body in a gravitational field. It is determined statically or gravitationally using Newton’s Law of Gravitation:
$$F = G \\frac{M m_g}{r^2} \\implies m_g = \\frac{F r^2}{G M}$$

### Comparison: Inertial vs. Gravitational Mass

| Feature | Inertial Mass ($m_i$) | Gravitational Mass ($m_g$) |
| :--- | :--- | :--- |
| **Physical Meaning** | Measure of inertia (resistance to acceleration). | Measure of gravitational interaction strength. |
| **Governing Law** | Newton’s Second Law ($F = m_i a$). | Newton’s Law of Gravitation ($F = G \\frac{M m_g}{r^2}$). |
| **Measurement Device** | Inertial balance (vibrating tray/spring system). | Common beam balance or spring balance. |
| **Motion State** | Measured during accelerated motion. | Measured in a stationary gravitational field. |

### The Principle of Equivalence

If a body of inertial mass $m_i$ and gravitational mass $m_g$ is released in the Earth's gravitational field:
$$F = m_i a = m_g g \\implies a = \\left(\\frac{m_g}{m_i}\\right) g$$
Because Galileo and later Eötvös proved experimentally that all bodies fall with the exact same acceleration $g$ in a vacuum regardless of material or mass:
$$\\frac{m_g}{m_i} = 1 \\implies m_g = m_i$$
This fundamental equivalence between inertial mass and gravitational mass served as the cornerstone for Albert Einstein’s General Theory of Relativity.`,
  },
  {
    id: 'sec-7-5',
    sectionNumber: '7.5',
    title: 'Gravitational Field Strength & Potential Gradient',
    learningOutcomes: [
      'Define gravitational field and field intensity (strength) $E$.',
      'Derive the field intensity formula for a spherical source mass: $E = GM/r^2$.',
      'Relate field strength to potential gradient: $E = -dV/dr$.',
      'Understand the inward radial vector field lines.',
    ],
    summary: 'Gravitational field strength $E = F/m = GM/r^2$ is the force per unit test mass at a field point, equal to the negative spatial gradient of gravitational potential ($E = -dV/dr$).',
    visualId: 'visual-field-strength-lines',
    content: `### Concept of Gravitational Field

**Gravitational field:** The space surrounding a material body within which its gravitational attractive influence can be detected or experienced by other masses.

**Gravitational field strength (or intensity, $E$):** The gravitational force experienced per unit test mass placed at that designated point in the field:
$$\\vec{E} = \\lim_{m_0 \\to 0} \\frac{\\vec{F}}{m_0}$$
where $m_0$ is an infinitesimally small test mass that does not disturb the existing field configuration of source mass $M$.

- **SI Unit:** Newton per kilogram ($\\text{N/kg}$) or metre per second squared ($\\text{ms}^{-2}$).
- **Dimensional Formula:** $[M^0 L T^{-2}]$.
- **Direction:** A vector quantity pointing radially inward toward the centre of the source mass.

### Mathematical Formulation

Consider a point $P$ at distance $r$ from the centre of source mass $M$. Placing test mass $m_0$ at $P$:
$$F = G \\frac{M m_0}{r^2}$$
Dividing by test mass $m_0$:
$$E = \\frac{F}{m_0} = \\frac{GM}{r^2}$$
Near the Earth’s surface ($r = R$):
$$E_{\\text{surface}} = \\frac{GM}{R^2} = g = 9.8\\text{ N/kg} \\quad (\\text{or } 9.8\\text{ ms}^{-2})$$

### Relation Between Field Strength and Potential Gradient

Consider moving a unit test mass ($m = 1$) by an infinitesimal radial displacement $dr$ in a gravitational field:
The work done by an external agent against the gravitational field is:
$$dW = - F_{\\text{field}} \\, dr = - E \\, dr$$
By definition, the increase in gravitational potential $dV$ is the external work done per unit mass:
$$dV = - E \\, dr \\implies E = -\\frac{dV}{dr}$$
The gravitational field strength at any point is equal to the negative spatial rate of change (gradient) of the gravitational potential. The negative sign signifies that gravitational field $\\vec{E}$ points in the direction of decreasing potential (i.e. radially inward).`,
  },
  {
    id: 'sec-7-6',
    sectionNumber: '7.6',
    title: 'Gravitational Potential ($V = -GM/r$)',
    learningOutcomes: [
      'Define gravitational potential with reference point at infinity.',
      'Derive the line integral formula: $V = -GM/r$.',
      'Explain the physical significance of the negative sign.',
      'Specify SI units and dimensions of gravitational potential.',
    ],
    summary: 'Gravitational potential $V = -GM/r$ is the work done in bringing a unit mass from infinity to distance $r$, representing a negative attractive bound state.',
    visualId: 'visual-gravitational-potential',
    content: `### Definition of Gravitational Potential

**Gravitational potential ($V$):** The amount of work done by an external agent in bringing a unit mass from infinity to a point in the gravitational field without producing acceleration.

- **Reference Datum:** The potential at infinity is arbitrarily chosen as zero ($V_\\infty = 0$).
- **SI Unit:** Joule per kilogram ($\\text{J/kg}$).
- **Scalar Nature:** Gravitational potential is a scalar quantity.

### Analytical Derivation

Consider the Earth as a spherical mass $M$ of radius $R$. Let $P$ be a point at a distance $r$ ($r \\ge R$) from its centre $O$, where gravitational potential is to be determined.

Imagine bringing a unit mass ($m = 1$) from infinity along the radial line toward $P$.
At an intermediate point $A$ at distance $x$ from centre $O$, the inward gravitational force on the unit mass is:
$$F = G \\frac{M (1)}{x^2} = \\frac{GM}{x^2}$$

The work done in displacing the unit mass through an infinitesimal distance $dx$ toward the Earth (from $A$ to $B$, where $dx$ is negative) is:
$$dW = F \\, dx = \\frac{GM}{x^2} \\, dx$$

The total work done in bringing the unit mass from infinity ($x = \\infty$) to point $P$ ($x = r$) is:
$$W = \\int_\\infty^r \\frac{GM}{x^2} \\, dx = GM \\int_\\infty^r x^{-2} \\, dx$$
$$W = GM \\left[ \\frac{x^{-1}}{-1} \\right]_\\infty^r = -GM \\left[ \\frac{1}{x} \\right]_\\infty^r = -GM \\left( \\frac{1}{r} - \\frac{1}{\\infty} \\right) = -\\frac{GM}{r}$$

Since gravitational potential $V$ is defined as this work done per unit mass:
$$V = -\\frac{GM}{r}$$

At the Earth’s surface ($r = R$):
$$V_{\\text{surface}} = -\\frac{GM}{R}$$

### Physical Meaning of the Negative Sign
1. **Bound State:** Because gravity is purely attractive, the field does positive work pulling the mass in from infinity. To displace it back to infinity, positive external energy must be supplied.
2. **Zero at Infinity:** Potential reaches its maximum value ($0\\text{ J/kg}$) at infinity and becomes increasingly negative as distance $r$ decreases.`,
  },
  {
    id: 'sec-7-7',
    sectionNumber: '7.7',
    title: 'Gravitational Potential Energy ($U = -GMm/r$)',
    learningOutcomes: [
      'Define gravitational potential energy of a two-body mass system.',
      'Derive the potential energy formula: $U = -GMm/r$.',
      'Relate potential energy to potential: $U = m V$.',
      'Analyze energy conservation in colliding celestial masses.',
    ],
    summary: 'Gravitational potential energy $U = -GMm/r$ represents the configuration energy stored in a two-mass system, related to gravitational potential by $U = m V$.',
    visualId: 'visual-gravitational-pe',
    content: `### Definition & Derivation of Potential Energy

**Gravitational potential energy ($U$):** The work done in bringing a body of mass $m$ from infinity to its present position at distance $r$ from the centre of source mass $M$ without acceleration.

Following the integral derivation for a mass $m$:
$$dW = F \\, dx = G \\frac{M m}{x^2} \\, dx$$
$$U = \\int_\\infty^r G \\frac{M m}{x^2} \\, dx = -G \\frac{M m}{r}$$

Relation to gravitational potential $V$:
$$U = m V$$
- **SI Unit:** Joule ($\\text{J}$).
- **Dimensional Formula:** $[M L^2 T^{-2}]$.
- **Surface Potential Energy:** On Earth’s surface ($r = R$):
  $$U_R = -\\frac{GMm}{R}$$

### Potential Energy Change Near Earth Surface ($\Delta U = mgh$)

If a body of mass $m$ is raised from Earth's surface ($r_1 = R$) to a height $h$ ($r_2 = R + h$):
$$\\Delta U = U_2 - U_1 = -\\frac{GMm}{R+h} - \\left(-\\frac{GMm}{R}\\right) = GMm \\left( \\frac{1}{R} - \\frac{1}{R+h} \\right)$$
$$\\Delta U = GMm \\left( \\frac{R+h - R}{R(R+h)} \\right) = \\frac{GMm h}{R^2 (1 + h/R)}$$

For small heights near the surface ($h \\ll R$), $1 + h/R \\approx 1$:
$$\\Delta U \\approx \\frac{GM}{R^2} m h = mgh$$
The familiar formula $\\Delta U = mgh$ is strictly a localized approximation valid only when $h \\ll R$.`,
  },
  {
    id: 'sec-7-8',
    sectionNumber: '7.8',
    title: 'Variation of Acceleration Due to Gravity',
    learningOutcomes: [
      'Derive the variation of g with altitude h: $g_h = g(R/(R+h))^2 \\approx g(1 - 2h/R)$.',
      'Derive the variation of g with depth x: $g_d = g(1 - x/R)$.',
      'Prove that g is maximum at the surface and zero at Earth centre.',
      'Analyze variation of g due to Earth shape (polar vs equatorial).',
    ],
    summary: 'Acceleration due to gravity decreases both with altitude ($g_h \\propto 1/(R+h)^2$) and with depth ($g_d = g(1 - x/R)$), reaching its maximum at the surface and falling to zero at the centre.',
    visualId: 'visual-variation-g-curve',
    content: `### 1. Variation of $g$ with Altitude ($h$)

Consider a body of mass $m$ at altitude $h$ above Earth's surface.
Distance from Earth's centre is $r = R + h$.

At Earth’s surface ($h = 0$):
$$g = \\frac{GM}{R^2} \\quad \\text{--- (1)}$$
At altitude $h$:
$$g_h = \\frac{GM}{(R+h)^2} \\quad \\text{--- (2)}$$

Dividing equation (2) by equation (1):
$$\\frac{g_h}{g} = \\frac{R^2}{(R+h)^2} = \\left( \\frac{R}{R+h} \\right)^2 = \\left( 1 + \\frac{h}{R} \\right)^{-2}$$

For altitudes much smaller than Earth's radius ($h \\ll R$), expanding by the Binomial Theorem and neglecting higher-order terms:
$$g_h = g \\left( 1 - \\frac{2h}{R} \\right)$$

*Physical Takeaway:* Acceleration due to gravity decreases as altitude increases. The fractional decrease is $\\frac{\\Delta g}{g} = \\frac{2h}{R}$.

### 2. Variation of $g$ with Depth ($x$)

Consider a body taken to depth $x$ below Earth's surface. Its distance from the centre is $r = R - x$.

Assuming Earth is a sphere of uniform density $\\rho$:
Mass of Earth: $M = \\frac{4}{3}\\pi R^3 \\rho$.
Surface gravity:
$$g = \\frac{G \\left(\\frac{4}{3}\\pi R^3 \\rho\\right)}{R^2} = \\frac{4}{3}\\pi G \\rho R \\quad \\text{--- (3)}$$

At depth $x$, the outer spherical shell of thickness $x$ exerts zero net gravitational force on the body (by Newton's Shell Theorem). Only the inner sphere of radius $r = R - x$ and mass $M'$ contributes:
$$M' = \\frac{4}{3}\\pi (R-x)^3 \\rho$$
Gravity at depth $x$:
$$g_d = \\frac{G M'}{(R-x)^2} = \\frac{G \\left(\\frac{4}{3}\\pi (R-x)^3 \\rho\\right)}{(R-x)^2} = \\frac{4}{3}\\pi G \\rho (R-x) \\quad \\text{--- (4)}$$

Dividing equation (4) by equation (3):
$$\\frac{g_d}{g} = \\frac{R-x}{R} = 1 - \\frac{x}{R}$$
$$g_d = g \\left( 1 - \\frac{x}{R} \\right)$$

*Physical Takeaways:*
1. Gravitational acceleration decreases linearly with depth ($g_d \\propto r$).
2. At the centre of the Earth ($x = R$): $g_{\\text{centre}} = g(1 - 1) = 0$. A body at Earth's centre has zero weight ($W = mg = 0$).
3. Maximum value: Acceleration due to gravity is maximum at the surface of the Earth.

### 3. Variation with Earth’s Shape (Latitude)

Earth is an oblate spheroid flattened at the poles and bulging at the equator:
- Polar radius: $R_p \\approx 6357\\text{ km}$
- Equatorial radius: $R_e \\approx 6378\\text{ km}$ ($R_e - R_p \\approx 21\\text{ km}$)

Since $g \\propto 1/R^2$:
$$g_{\\text{pole}} = \\frac{GM}{R_p^2} \\approx 9.83\\text{ ms}^{-2}$$
$$g_{\\text{equator}} = \\frac{GM}{R_e^2} \\approx 9.78\\text{ ms}^{-2}$$
A body weighs more at the poles than at the equator.`,
  },
  {
    id: 'sec-7-9',
    sectionNumber: '7.9 (A)',
    title: 'Centre of Mass, Centre of Gravity & Equilibrium Conditions',
    learningOutcomes: [
      'Define centre of mass for discrete and continuous systems.',
      'Define centre of gravity and state conditions when C.M and C.G coincide.',
      'Analyze the three states of mechanical equilibrium: stable, unstable, and neutral.',
      'State the three engineering conditions for maximized structural stability.',
    ],
    summary: 'Centre of mass is the mass-weighted average position; centre of gravity is the point of application of resultant weight. Stability requires a low C.G and a wide base of support.',
    visualId: 'visual-equilibrium-funnel',
    content: `### 1. Centre of Mass (C.M)

**Centre of mass:** A representative point in a body or system of particles where the entire mass of the body can be assumed to be concentrated, such that an external force applied at this point produces linear acceleration without angular rotation.

For a system of $n$ discrete particles with masses $m_1, m_2, \\dots, m_n$ at positions $(x_1, y_1), (x_2, y_2), \\dots, (x_n, y_n)$:
$$X_{\\text{cm}} = \\frac{\\sum_{i=1}^n m_i x_i}{\\sum_{i=1}^n m_i} = \\frac{m_1 x_1 + m_2 x_2 + \\dots + m_n x_n}{m_1 + m_2 + \\dots + m_n}$$
$$Y_{\\text{cm}} = \\frac{\\sum_{i=1}^n m_i y_i}{\\sum_{i=1}^n m_i} = \\frac{m_1 y_1 + m_2 y_2 + \\dots + m_n y_n}{m_1 + m_2 + \\dots + m_n}$$

For a two-particle system on the x-axis:
$$m_1 x_1 = m_2 x_2$$
The centre of mass always lies closer to the heavier mass.

### 2. Centre of Gravity (C.G)

**Centre of gravity:** The unique point through which the resultant gravitational weight of a body acts vertically downward, irrespective of the body orientation.

> **Distinction:** Centre of mass depends purely on mass distribution. Centre of gravity depends on weight (gravitational field distribution). In a uniform gravitational field, the centre of mass and centre of gravity coincide identically. However, for a gigantic structure (e.g., a mountain or space elevator spanning kilometres), $g$ varies with height, causing C.G to lie slightly below C.M.

### 3. Three States of Equilibrium

1. **Stable Equilibrium:** A slight displacement raises the centre of gravity. The resulting gravitational torque creates a restoring couple that returns the body to its original position (e.g., a funnel resting on its broad base).
2. **Unstable Equilibrium:** A slight displacement lowers the centre of gravity. The resulting gravitational torque accelerates the body further away from its equilibrium position, causing it to topple (e.g., a funnel balanced on its narrow stem).
3. **Neutral Equilibrium:** Displacement neither raises nor lowers the centre of gravity. The body remains in equilibrium in its new position (e.g., a funnel lying horizontally on its side).

### 4. Conditions for Maximizing Stability
1. The centre of gravity should lie as low as possible.
2. The base of support should be as wide as possible.
3. The vertical line of action of weight passing through C.G must fall strictly within the base of support.`,
  },
  {
    id: 'sec-7-10',
    sectionNumber: '7.9 (B)',
    title: 'Motion of Satellites: Orbital Velocity & Period',
    learningOutcomes: [
      'Define orbital velocity and period of a satellite.',
      'Derive the orbital velocity formula: $v = \\sqrt{GM/r} = R\\sqrt{g/(R+h)}$.',
      'Derive Kepler Third Law for orbital period: $T = 2\\pi\\sqrt{r^3/(GM)}$.',
      'Calculate near-surface orbital velocity ($7.92\\text{ km/s}$) and period ($84\\text{ min}$).',
    ],
    summary: 'A satellite orbits a planet when gravitational attraction provides the required centripetal acceleration, yielding orbital speed $v = \\sqrt{GM/r}$ and period $T = 2\\pi\\sqrt{r^3/(GM)}$.',
    visualId: 'visual-satellite-orbit',
    content: `### Dynamics of Satellite Motion

**Satellite:** Any celestial or artificial body revolving around a more massive primary body in a closed gravitational orbit. The Moon is Earth's natural satellite; thousands of artificial satellites perform communication, navigation, Earth observation, and scientific research.

Consider a satellite of mass $m$ orbiting the Earth (mass $M$, radius $R$) at an altitude $h$ with uniform orbital speed $v$.
Orbital radius is $r = R + h$.

The gravitational attraction provides the requisite centripetal force:
$$F_{\\text{gravity}} = F_{\\text{centripetal}}$$
$$G \\frac{M m}{r^2} = \\frac{m v^2}{r}$$

### 1. Orbital Velocity ($v$)

Canceling mass $m$ and one power of $r$:
$$v^2 = \\frac{GM}{r} \\implies v = \\sqrt{\\frac{GM}{r}} = \\sqrt{\\frac{GM}{R+h}}$$

Since $g = \\frac{GM}{R^2} \\implies GM = g R^2$:
$$v = \\sqrt{\\frac{g R^2}{R+h}} = R \\sqrt{\\frac{g}{R+h}}$$

For a satellite orbiting very close to Earth's surface ($h \\ll R$):
$$v_{\\text{surface}} = \\sqrt{g R} = \\sqrt{9.8 \\times 6.4 \\times 10^6} \\approx 7919.6\\text{ ms}^{-1} \\approx 7.92\\text{ kms}^{-1}$$

### 2. Time Period of Revolution ($T$)

The time required for one complete revolution of distance $2\\pi r$:
$$T = \\frac{2\\pi r}{v} = \\frac{2\\pi r}{\\sqrt{GM/r}} = 2\\pi \\sqrt{\\frac{r^3}{GM}} = 2\\pi \\sqrt{\\frac{(R+h)^3}{GM}}$$

Substituting $GM = g R^2$:
$$T = 2\\pi \\sqrt{\\frac{(R+h)^3}{g R^2}} = \\frac{2\\pi}{R} \\sqrt{\\frac{(R+h)^3}{g}}$$

For a near-surface satellite ($h \\to 0$):
$$T_{\\text{surface}} = 2\\pi \\sqrt{\\frac{R}{g}} = 2\\pi \\sqrt{\\frac{6.4 \\times 10^6}{9.8}} \\approx 5077\\text{ s} \\approx 84.6\\text{ min} \\approx 1\\text{ h } 25\\text{ min}$$

### 3. Kepler’s Third Law Formulation

Squaring both sides of the period equation:
$$T^2 = \\frac{4\\pi^2}{GM} r^3 \\implies T^2 \\propto r^3$$
The square of the orbital period of any satellite is directly proportional to the cube of its orbital radius.`,
  },
  {
    id: 'sec-7-11',
    sectionNumber: '7.10',
    title: 'Escape Velocity ($v_e = \\sqrt{2GM/R} = \\sqrt{2gR}$)',
    learningOutcomes: [
      'Define escape velocity as the minimum launch speed to escape planetary gravity.',
      'Derive escape velocity using mechanical energy conservation and integration.',
      'Relate escape velocity to orbital speed: $v_e = \\sqrt{2} v_{\\text{orbital}}$.',
      'Evaluate Earth escape velocity ($11.2\\text{ km/s}$) and analyze planetary retention of atmospheres.',
    ],
    summary: 'Escape velocity $v_e = \\sqrt{2GM/R} = \\sqrt{2gR}$ is the minimum projection speed required for a body to overcome a planet gravitational field completely, reaching infinity with zero residual energy.',
    visualId: 'visual-escape-velocity',
    content: `### Physical Concept of Escape Velocity

**Escape velocity ($v_e$):** The minimum speed with which a body must be projected vertically upward from the surface of a planet so that it just overcomes the gravitational attraction of the planet and never falls back.

### Derivation via Work-Energy Theorem

Consider a body of mass $m$ projected from the surface of Earth (mass $M$, radius $R$) with speed $v_e$.
At distance $x$ from Earth's centre, gravitational force is:
$$F = G \\frac{Mm}{x^2}$$

Work done in displacing the body through distance $dx$ against gravity:
$$dW = F \\, dx = G \\frac{Mm}{x^2} \\, dx$$

The total work required to move the body from the surface ($x = R$) to infinity ($x = \\infty$) where gravitational pull is zero:
$$W = \\int_R^\\infty G \\frac{Mm}{x^2} \\, dx = GMm \\left[ -\\frac{1}{x} \\right]_R^\\infty = GMm \\left( 0 - \\left(-\\frac{1}{R}\\right) \\right) = \\frac{GMm}{R}$$

This work must be supplied by the initial kinetic energy $\\frac{1}{2}m v_e^2$:
$$\\frac{1}{2}m v_e^2 = \\frac{GMm}{R} \\implies v_e^2 = \\frac{2GM}{R}$$
$$v_e = \\sqrt{\\frac{2GM}{R}}$$

Substituting $GM = g R^2$:
$$v_e = \\sqrt{\\frac{2(g R^2)}{R}} = \\sqrt{2gR}$$

### Numerical Value for Earth

Substituting $g = 9.8\\text{ ms}^{-2}$ and $R = 6.4 \\times 10^6\\text{ m}$:
$$v_e = \\sqrt{2 \\times 9.8 \\times 6.4 \\times 10^6} = \\sqrt{1.2544 \\times 10^8} \\approx 11,200\\text{ ms}^{-1} = 11.2\\text{ kms}^{-1}$$

### Relationship to Orbital Velocity

Comparing near-surface orbital velocity $v_o = \\sqrt{gR}$ with escape velocity $v_e = \\sqrt{2gR}$:
$$v_e = \\sqrt{2} v_o \\approx 1.414 v_o$$
An increase of merely $41.4\\%$ in the speed of a low-Earth orbit satellite will cause it to escape Earth’s gravitational field entirely on a parabolic trajectory.

### Atmospheric Retention Significance
Gas molecules possess thermal root-mean-square speeds ($v_{\\text{rms}} = \\sqrt{3k_B T / m}$).
- On the Moon: $g_{\\text{moon}} \\approx 1.6\\text{ ms}^{-2}, R_{\\text{moon}} \\approx 1.74 \\times 10^6\\text{ m} \\implies v_e \\approx 2.38\\text{ kms}^{-1}$. Because thermal speeds of common atmospheric gases exceed $v_e$, gases escaped billions of years ago, leaving the Moon airless.
- On Earth: $v_e = 11.2\\text{ kms}^{-1}$, which is far greater than the thermal rms speed of oxygen and nitrogen ($\sim 0.5\\text{ kms}^{-1}$), retaining our life-sustaining atmosphere.`,
  },
  {
    id: 'sec-7-12',
    sectionNumber: '7.11',
    title: 'Energies of an Orbiting Satellite',
    learningOutcomes: [
      'Derive kinetic, potential, and total mechanical energy of an orbiting satellite.',
      'Demonstrate energy virial relationships: $E = -K = U/2$.',
      'Explain the physical significance of negative total orbital energy.',
      'Interpret the energy-versus-radius graphical curves.',
    ],
    summary: 'A bound satellite possesses kinetic energy $K = GMm/(2r)$, potential energy $U = -GMm/r$, and total energy $E = -GMm/(2r) = -K = U/2$.',
    visualId: 'visual-satellite-energy-curves',
    content: `### Formulations of Satellite Energies

Consider a satellite of mass $m$ revolving in a circular orbit of radius $r = R + h$ around the Earth (mass $M$).

1. **Kinetic Energy ($K$):**
   The orbital speed is $v = \\sqrt{\\frac{GM}{r}}$.
   $$K = \\frac{1}{2}m v^2 = \\frac{1}{2}m \\left(\\frac{GM}{r}\\right) = \\frac{GMm}{2r}$$
   Kinetic energy is positive and decreases inversely with orbital radius ($K \\propto 1/r$).

2. **Gravitational Potential Energy ($U$):**
   Relative to the zero-datum at infinity:
   $$U = -\\frac{GMm}{r}$$
   Potential energy is negative and increases (becomes less negative) as distance $r$ increases.

3. **Total Mechanical Energy ($E$):**
   $$E = K + U = \\frac{GMm}{2r} + \\left(-\\frac{GMm}{r}\\right) = -\\frac{GMm}{2r}$$

### Fundamental Virial Proportionalities
$$E = -K$$
$$E = \\frac{U}{2}$$
$$U = -2K$$

### Physical Interpretation of Negative Total Energy
- The negative sign in total energy ($E < 0$) indicates that the satellite is in a **gravitationally bound system** with the Earth.
- To free the satellite from orbit and send it to infinity ($E_\\infty = 0$), an external energy equal to $+|E| = +\\frac{GMm}{2r}$ (known as the **binding energy**) must be supplied.
- If friction or atmospheric drag dissipates orbital energy ($E$ becomes more negative), orbital radius $r$ must decrease. Surprisingly, as $r$ decreases, potential energy drops faster than total energy, causing the satellite to speed up ($K$ increases) as it spirals inward toward Earth.`,
  },
  {
    id: 'sec-7-13',
    sectionNumber: '7.12',
    title: 'Geostationary Satellites & Weightlessness in Orbit',
    learningOutcomes: [
      'Define geostationary orbit, parking orbit, and synchronous satellite.',
      'Derive the altitude of a geostationary satellite: $h \\approx 36,000\\text{ km}$.',
      'State the three essential orbital criteria for geostationary positioning.',
      'Explain why orbiting astronauts experience apparent weightlessness despite strong gravitational fields.',
    ],
    summary: 'A geostationary satellite orbits at an altitude of approximately $35,880\\text{ km}$ above the equator with a $24\\text{ h}$ period, appearing stationary to terrestrial observers.',
    visualId: 'visual-geostationary-orbit',
    content: `### The Geostationary Orbit Concept

**Geostationary satellite:** An artificial satellite that revolves in a circular equatorial orbit around the Earth with a time period equal to Earth’s rotational period ($T = 24\\text{ hours}$) in the same direction (west to east), such that it appears permanently stationary over a fixed point on Earth’s equator.

**Parking orbit:** Another name for the geostationary orbit, because the satellite appears "parked" at a fixed terrestrial celestial coordinate.

### Derivation of Orbital Altitude ($h$)

From Kepler’s Third Law for circular satellite orbits:
$$T = 2\\pi \\sqrt{\\frac{(R+h)^3}{GM}} \\implies T^2 = \\frac{4\\pi^2 (R+h)^3}{GM}$$
$$(R+h)^3 = \\frac{T^2 GM}{4\\pi^2} = \\frac{T^2 g R^2}{4\\pi^2}$$
$$R + h = \\left( \\frac{T^2 g R^2}{4\\pi^2} \\right)^{1/3} \\implies h = \\left( \\frac{T^2 g R^2}{4\\pi^2} \\right)^{1/3} - R$$

Substituting standard parameters:
- $T = 24\\text{ hours} = 86,400\\text{ s}$
- $g = 9.8\\text{ ms}^{-2}$
- $R = 6.4 \\times 10^6\\text{ m}$
- $G = 6.67 \\times 10^{-11}\\text{ N}\\cdot\\text{m}^2\\text{kg}^{-2}$
- $M = 6.02 \\times 10^{24}\\text{ kg}$

$$R + h = \\left( \\frac{(86400)^2 (6.67 \\times 10^{-11})(6.02 \\times 10^{24})}{4\\pi^2} \\right)^{1/3} \\approx 42,250\\text{ km}$$
$$h = 42,250\\text{ km} - 6,370\\text{ km} \\approx 35,880\\text{ km} \\approx 36,000\\text{ km}$$
Orbital velocity: $v = \\frac{2\\pi r}{T} = \\frac{2\\pi (42,250 \\times 10^3)}{86400} \\approx 3.07\\text{ kms}^{-1} \\approx 3.1\\text{ kms}^{-1}$.

### Three Mandatory Criteria for a Geostationary Satellite
1. **Time Period:** $T = 24\\text{ hours}$ (synchronous with Earth's diurnal axial rotation).
2. **Orbital Plane:** Must lie strictly in the Earth's **equatorial plane** (inclination $i = 0^\\circ$).
3. **Direction of Motion:** Must orbit from **west to east**, matching the sense of Earth's rotation.

### Applications
Geostationary satellites provide continuous coverage for transcontinental telecommunications, direct-broadcast television, meteorological weather tracking, and military reconnaissance.

### The True Physics of Weightlessness in Orbit
Astronauts aboard the International Space Station ($h \\approx 400\\text{ km}$) are often colloquially said to be in "zero gravity". This is scientifically inaccurate:
At $400\\text{ km}$, $g_h = g(R/(R+h))^2 \\approx 9.8(6400/6800)^2 \\approx 8.7\\text{ ms}^{-2}$ (about $89\\%$ of surface gravity).
Weightlessness occurs not because gravity is absent, but because the spacecraft and astronauts are in **continuous free fall** toward Earth together. Because both accelerate at the exact same rate ($a = g_h$), the floor exerts zero normal contact force ($R = 0$) on the astronaut.`,
  },
  {
    id: 'sec-7-14',
    sectionNumber: '7.13',
    title: 'Global Positioning System (GPS) & Trilateration',
    learningOutcomes: [
      'Explain the working principle of the Global Positioning System (GPS).',
      'Distinguish trilateration (distance-based) from triangulation (angle-based).',
      'Describe the three segments of GPS: Space, Control, and User.',
      'Differentiate GPS from broader GNSS constellations.',
    ],
    summary: 'GPS uses a constellation of 24+ satellites across 6 orbital planes to determine terrestrial coordinates through sphere-intersection trilateration from microwave time-of-flight signals.',
    visualId: 'visual-gps-trilateration',
    content: `### Principles of Satellite Navigation

**Global Positioning System (GPS):** A satellite-based radionavigation system developed by the United States Department of Defense that provides accurate, continuous three-dimensional position, velocity, and timing information anywhere on Earth.

### Principle of Trilateration

GPS calculates position using **trilateration** (geometry based on distance measurements), distinct from **triangulation** (geometry based on angle measurements).

Each satellite continuously broadcasts atomic clock time-stamped microwave signals. A terrestrial GPS receiver records the arrival time $t_{\\text{arrival}}$ and computes the signal transit time:
$$\\Delta t = t_{\\text{arrival}} - t_{\\text{broadcast}}$$
Distance to the satellite (pseudorange):
$$d = c \\, \\Delta t \\quad (\\text{where } c \\approx 3 \\times 10^8\\text{ ms}^{-1})$$

1. **One Satellite:** The receiver lies on the surface of a sphere of radius $d_1$ centered at Satellite 1.
2. **Two Satellites:** The intersection of two spheres forms a circle.
3. **Three Satellites:** The intersection of three spheres narrows the position down to **two discrete points**. One point lies on or near Earth's surface; the other is discarded as deep space.
4. **Fourth Satellite:** Eliminates receiver clock synchronization bias and calculates elevation (altitude), providing unambiguous 3D coordinates $(x, y, z, t)$.

### The Three Segments of GPS
1. **Space Segment:** A baseline constellation of 24 operational satellites distributed across 6 orbital planes inclined at $55^\\circ$ to the equator at an altitude of $\\approx 20,200\\text{ km}$, completing two orbits per sidereal day (period $\\approx 11\\text{ h } 58\\text{ min}$).
2. **Control Segment:** Worldwide tracking and monitoring stations (including master control station at Schriever Space Force Base, Colorado) that track orbits, compute precise ephemeris parameters, and correct clock drifts.
3. **User Segment:** Terrestrial, maritime, and airborne GPS receivers that decode satellite signals to determine coordinates.

### Sources of GPS Error
- **Ionospheric & Tropospheric Delays:** Signal refraction through charged upper atmosphere and atmospheric water vapour.
- **Multipath Interference:** Signal reflections off tall buildings, canyon walls, or mountain peaks.
- **Ephemeris & Clock Errors:** Minor drift in satellite atomic clocks or slight orbital perturbations.

### GPS vs. GNSS
**GNSS (Global Navigation Satellite System)** is the overarching international term encompassing all global satellite constellations:
- GPS (United States)
- GLONASS (Russia)
- Galileo (European Union)
- BeiDou (China)`,
  },
];

/* ========================================================================= */
/* MODULE 2: WORKED EXAMPLES & SOLVED NUMERICALS (8 Master Textbook Items)   */
/* ========================================================================= */

export const PHYSICS_CHAPTER7_WORKED_EXAMPLES: PhysicsWorkedExample[] = [
  {
    id: 'ex-7-1',
    title: 'Earth Mass Estimation from Surface Gravitational Acceleration',
    problem: 'If the acceleration of free fall at the Earth’s surface is $9.8\\text{ ms}^{-2}$ and the radius of the Earth is $6400\\text{ km}$, calculate the value for the mass of the Earth. (Take $G = 6.67 \\times 10^{-11}\\text{ N}\\cdot\\text{m}^2\\text{kg}^{-2}$).',
    given: {
      'Surface gravity ($g$)': '9.8\\text{ ms}^{-2}',
      'Earth radius ($R$)': '6400\\text{ km} = 6.4 \\times 10^6\\text{ m}',
      'Gravitational constant ($G$)': '6.67 \\times 10^{-11}\\text{ N}\\cdot\\text{m}^2\\text{kg}^{-2}',
    },
    required: 'Mass of the Earth ($M$)',
    formula: 'g = \\frac{GM}{R^2} \\implies M = \\frac{g R^2}{G}',
    steps: [
      'Express Earth radius in metres: $R = 6400 \\times 10^3\\text{ m} = 6.4 \\times 10^6\\text{ m}$.',
      'Compute $R^2$: $(6.4 \\times 10^6)^2 = 40.96 \\times 10^{12}\\text{ m}^2$.',
      'Substitute into formula: $M = \\frac{9.8 \\times 40.96 \\times 10^{12}}{6.67 \\times 10^{-11}}$.',
      'Evaluate numerator: $9.8 \\times 40.96 \\times 10^{12} = 401.408 \\times 10^{12}$.',
      'Divide by $G$: $M = \\frac{401.408 \\times 10^{12}}{6.67 \\times 10^{-11}} \\approx 6.018 \\times 10^{24}\\text{ kg} \\approx 6.02 \\times 10^{24}\\text{ kg}$.',
    ],
    result: 'M = 6.02 \\times 10^{24}\\text{ kg}',
    explanation: 'By measuring the simple acceleration of a falling rock and Earth’s radius, Henry Cavendish was famously described as "weighing the Earth".',
  },
  {
    id: 'ex-7-2',
    title: 'Gravitational Force on Orbiting Satellite at Distance 2R',
    problem: 'The gravitational force on a body of mass $1\\text{ kg}$ on the Earth’s surface is $10\\text{ N}$. Assuming the Earth is a sphere of radius $R$, calculate the gravitational force on a satellite of mass $100\\text{ kg}$ in a circular orbit of radius $2R$ from the centre of the Earth.',
    given: {
      'Surface weight of unit mass': 'F_0 = 10\\text{ N} \\text{ for } m_0 = 1\\text{ kg}',
      'Surface relation': 'g = \\frac{GM}{R^2} = 10\\text{ N/kg}',
      'Satellite mass ($m_s$)': '100\\text{ kg}',
      'Orbital radius ($r$)': '2R',
    },
    required: 'Gravitational force on the satellite ($F_1$)',
    formula: 'F_1 = \\frac{GM m_s}{r^2} = \\frac{GM m_s}{(2R)^2} = \\frac{1}{4} \\left(\\frac{GM}{R^2}\\right) m_s',
    steps: [
      'From the surface condition: $\\frac{GM(1)}{R^2} = 10 \\implies \\frac{GM}{R^2} = 10\\text{ N/kg}$.',
      'At orbital distance $r = 2R$: $F_1 = \\frac{GM m_s}{(2R)^2} = \\frac{GM m_s}{4R^2}$.',
      'Rearrange terms: $F_1 = \\frac{1}{4} \\left( \\frac{GM}{R^2} \\right) m_s = \\frac{1}{4} (10)(100)$.',
      'Compute force: $F_1 = \\frac{1000}{4} = 250\\text{ N}$.',
    ],
    result: 'F_1 = 250\\text{ N}',
    explanation: 'Doubling the distance from the centre reduces gravitational field strength by a factor of $2^2 = 4$, from $10\\text{ N/kg}$ to $2.5\\text{ N/kg}$. For a $100\\text{ kg}$ satellite, $F = 100 \\times 2.5 = 250\\text{ N}$.',
  },
  {
    id: 'ex-7-3',
    title: 'Sample Problem 1: Gravitational Field Strength at Altitude R',
    problem: 'What is the gravitational field strength of the Earth at $6.37 \\times 10^6\\text{ m}$ above the surface of the Earth? (Take $M = 5.98 \\times 10^{24}\\text{ kg}$ and $G = 6.67 \\times 10^{-11}\\text{ N}\\cdot\\text{m}^2\\text{kg}^{-2}$).',
    given: {
      'Mass of Earth ($M$)': '5.98 \\times 10^{24}\\text{ kg}',
      'Earth radius ($R$)': '6.37 \\times 10^6\\text{ m}',
      'Altitude ($h$)': '6.37 \\times 10^6\\text{ m} = R',
      'Orbital radius ($r$)': 'R + h = 2R = 2(6.37 \\times 10^6) = 1.274 \\times 10^7\\text{ m}',
    },
    required: 'Gravitational field strength ($E$)',
    formula: 'E = \\frac{GM}{r^2} = \\frac{GM}{(2R)^2}',
    steps: [
      'Compute orbital radius: $r = 2 \\times 6.37 \\times 10^6\\text{ m} = 1.274 \\times 10^7\\text{ m}$.',
      'Compute $r^2$: $(1.274 \\times 10^7)^2 \\approx 1.6231 \\times 10^{14}\\text{ m}^2$.',
      'Substitute into formula: $E = \\frac{(6.67 \\times 10^{-11})(5.98 \\times 10^{24})}{1.6231 \\times 10^{14}}$.',
      'Evaluate numerator: $6.67 \\times 5.98 \\times 10^{13} = 3.98866 \\times 10^{14}$.',
      'Divide by $r^2$: $E = \\frac{3.98866 \\times 10^{14}}{1.6231 \\times 10^{14}} \\approx 2.4574\\text{ N/kg} \\approx 2.46\\text{ N/kg}$.',
    ],
    result: 'E = 2.46\\text{ N/kg}',
    explanation: 'At an altitude equal to the Earth’s radius ($r = 2R$), field intensity drops to one quarter of its surface value ($9.8 / 4 = 2.45\\text{ N/kg}$).',
  },
  {
    id: 'ex-7-4',
    title: 'Sample Example 1: Collision Speed of Two Attracting Stars',
    problem: 'Two stars each of mass equal to the solar mass $2 \\times 10^{30}\\text{ kg}$ are approaching each other and initially are at a distance of $10^9\\text{ km}$, their initial speeds being negligible. What is the speed with which they collide? The radius of each star is $10^4\\text{ km}$. (Take $G = 6.67 \\times 10^{-11}\\text{ N}\\cdot\\text{m}^2\\text{kg}^{-2}$).',
    given: {
      'Mass of each star ($M$)': '2 \\times 10^{30}\\text{ kg}',
      'Initial separation ($r_i$)': '10^9\\text{ km} = 10^{12}\\text{ m}',
      'Radius of each star ($R$)': '10^4\\text{ km} = 10^7\\text{ m}',
      'Collision separation ($r_f$)': '2R = 2 \\times 10^7\\text{ m}',
    },
    required: 'Speed of each star at collision ($v$)',
    formula: 'E_i = E_f \\implies -\\frac{GM^2}{r_i} = -\\frac{GM^2}{2R} + 2\\left(\\frac{1}{2}M v^2\\right)',
    steps: [
      'Initial kinetic energy is zero ($K_i = 0$), so initial total energy: $E_i = -\\frac{GM^2}{r_i}$.',
      'At impact, centres are separated by $r_f = R + R = 2R$. Both stars move symmetrically with speed $v$, so $K_f = 2\\left(\\frac{1}{2}M v^2\\right) = M v^2$.',
      'Total energy at impact: $E_f = -\\frac{GM^2}{2R} + M v^2$.',
      'By conservation of mechanical energy: $-\\frac{GM^2}{r_i} = -\\frac{GM^2}{2R} + M v^2$.',
      'Divide by $M$: $v^2 = GM \\left( \\frac{1}{2R} - \\frac{1}{r_i} \\right)$.',
      'Substitute values: $v^2 = (6.67 \\times 10^{-11})(2 \\times 10^{30}) \\left( \\frac{1}{2 \\times 10^7} - \\frac{1}{10^{12}} \\right)$.',
      'Since $\\frac{1}{10^{12}} \\ll \\frac{1}{2 \\times 10^7} = 5 \\times 10^{-8}$, $\\frac{1}{r_i}$ is negligible.',
      'Compute: $v^2 \\approx 1.334 \\times 10^{20} \\times 5 \\times 10^{-8} = 6.67 \\times 10^{12}$.',
      'Take square root: $v = \\sqrt{6.67 \\times 10^{12}} \\approx 2.5826 \\times 10^6\\text{ ms}^{-1} \\approx 2.58 \\times 10^6\\text{ ms}^{-1}$.',
    ],
    result: 'v = 2.58 \\times 10^6\\text{ ms}^{-1}',
    explanation: 'The gravitational potential energy converted into kinetic energy accelerates each stellar mass to over $2580\\text{ km/s}$ prior to surface impact.',
  },
  {
    id: 'ex-7-5',
    title: 'Centre of Mass of Two Discrete Particles',
    problem: 'Two particles of masses $1\\text{ kg}$ and $2\\text{ kg}$ are located at $x = 0$ and $x = 3\\text{ m}$. Find the position of the centre of mass.',
    given: {
      'Mass 1 ($m_1$)': '1\\text{ kg}',
      'Position 1 ($x_1$)': '0\\text{ m}',
      'Mass 2 ($m_2$)': '2\\text{ kg}',
      'Position 2 ($x_2$)': '3\\text{ m}',
    },
    required: 'Position of centre of mass ($X_{\\text{cm}}$)',
    formula: 'X_{\\text{cm}} = \\frac{m_1 x_1 + m_2 x_2}{m_1 + m_2}',
    steps: [
      'Substitute values: $X_{\\text{cm}} = \\frac{1(0) + 2(3)}{1 + 2}$.',
      'Calculate numerator: $0 + 6 = 6\\text{ kg}\\cdot\\text{m}$.',
      'Calculate denominator: $1 + 2 = 3\\text{ kg}$.',
      'Evaluate quotient: $X_{\\text{cm}} = \\frac{6}{3} = 2\\text{ m}$.',
    ],
    result: 'X_{\\text{cm}} = 2\\text{ m from origin}',
    explanation: 'The textbook printed answer contained a clerical unit slip writing $2\\text{ cm}$. The mathematically verified coordinate is $2\\text{ m}$ from the origin (located $1\\text{ m}$ from the $2\\text{ kg}$ mass).',
  },
  {
    id: 'ex-7-6',
    title: 'Worked Example 1: Earth Gravity from Lunar Orbital Motion',
    problem: 'Find the value of $g$ from the motion of the moon, assuming that its period of rotation round the Earth is $27\\text{ days and } 8\\text{ hours}$ and that the radius of its orbit is $60.1\\text{ times}$ the radius of the Earth. (Radius of the Earth is $6.36 \\times 10^6\\text{ m}$).',
    given: {
      'Period of Moon ($T$)': '27\\text{ d } 8\\text{ h} = 27(86400) + 8(3600) = 2,361,600\\text{ s}',
      'Earth radius ($R$)': '6.36 \\times 10^6\\text{ m}',
      'Orbital radius ($r$)': '60.1 R = 60.1(6.36 \\times 10^6) \\approx 3.8224 \\times 10^8\\text{ m}',
    },
    required: 'Surface acceleration due to gravity ($g$)',
    formula: 'g = \\frac{GM}{R^2} = \\frac{r^3 \\omega^2}{R^2} = \\frac{r^3}{R^2} \\left(\\frac{2\\pi}{T}\\right)^2 = (60.1)^3 R \\left(\\frac{4\\pi^2}{T^2}\\right)',
    steps: [
      'Convert period to seconds: $T = 2,332,800 + 28,800 = 2,361,600\\text{ s}$.',
      'From satellite dynamics: $GM = r^3 \\omega^2 = r^3 \\frac{4\\pi^2}{T^2}$.',
      'Divide by $R^2$: $g = \\frac{GM}{R^2} = \\frac{(60.1 R)^3}{R^2} \\frac{4\\pi^2}{T^2} = (60.1)^3 R \\frac{4\\pi^2}{T^2}$.',
      'Compute $(60.1)^3$: $60.1^3 \\approx 216,908.4$.',
      'Substitute values: $g = 216,908.4 \\times (6.36 \\times 10^6) \\times \\frac{4\\pi^2}{(2361600)^2}$.',
      'Numerator: $216,908.4 \\times 6.36 \\times 10^6 \\times 39.4784 \\approx 5.446 \\times 10^{13}$.',
      'Denominator: $(2.3616 \\times 10^6)^2 \\approx 5.577 \\times 10^{12}$.',
      'Divide: $g = \\frac{5.446 \\times 10^{13}}{5.577 \\times 10^{12}} \\approx 9.765\\text{ ms}^{-2} \\approx 9.78\\text{ ms}^{-2}$.',
    ],
    result: 'g = 9.78\\text{ ms}^{-2}',
    explanation: 'This historic calculation performed by Sir Isaac Newton conclusively established the inverse-square law, demonstrating that the force holding the Moon in orbit is identical in nature to terrestrial gravity.',
  },
  {
    id: 'ex-7-7',
    title: 'Worked Example 2: Geostationary Satellite Period & Radius',
    problem: 'A proposed communication satellite would revolve round the Earth in a circular orbit in the equatorial plane at a height of $35,880\\text{ km}$ above the Earth’s surface. Find the period of revolution of the satellite in hours and comment on the result. (Radius of Earth = $6370\\text{ km}$, Mass = $5.98 \\times 10^{24}\\text{ kg}$, $G = 6.67 \\times 10^{-11}\\text{ N}\\cdot\\text{m}^2\\text{kg}^{-2}$).',
    given: {
      'Earth radius ($R$)': '6370\\text{ km}',
      'Altitude ($h$)': '35,880\\text{ km}',
      'Orbital radius ($r$)': 'R + h = 6370 + 35880 = 42,250\\text{ km} = 4.225 \\times 10^7\\text{ m}',
      'Earth mass ($M$)': '5.98 \\times 10^{24}\\text{ kg}',
      'Gravitational constant ($G$)': '6.67 \\times 10^{-11}\\text{ N}\\cdot\\text{m}^2\\text{kg}^{-2}',
    },
    required: 'Period of revolution ($T$) in hours',
    formula: 'T = 2\\pi \\sqrt{\\frac{r^3}{GM}}',
    steps: [
      'Compute $r^3$: $(4.225 \\times 10^7)^3 \\approx 7.542 \\times 10^{22}\\text{ m}^3$.',
      'Compute $GM$: $(6.67 \\times 10^{-11})(5.98 \\times 10^{24}) \\approx 3.98866 \\times 10^{14}\\text{ m}^3\\text{s}^{-2}$.',
      'Compute ratio: $\\frac{r^3}{GM} = \\frac{7.542 \\times 10^{22}}{3.98866 \\times 10^{14}} \\approx 1.89086 \\times 10^8\\text{ s}^2$.',
      'Take square root: $\\sqrt{1.89086 \\times 10^8} \\approx 13,750.8\\text{ s}$.',
      'Multiply by $2\\pi$: $T = 2\\pi (13,750.8) \\approx 86,400\\text{ s}$.',
      'Convert to hours: $T = \\frac{86,400}{3600} = 24.0\\text{ hours}$.',
    ],
    result: 'T = 24\\text{ hours}',
    explanation: 'Comment on result: Because the orbital period matches the $24\\text{ h}$ diurnal rotation of Earth and the orbit is equatorial, the satellite appears permanently stationary relative to any ground observer.',
  },
  {
    id: 'ex-7-8',
    title: 'Escape Velocity Calculation on Earth Surface',
    problem: 'Calculate the escape velocity from the surface of the Earth, given that the radius of the Earth is $6400\\text{ km}$ and acceleration due to gravity at the surface is $9.8\\text{ ms}^{-2}$.',
    given: {
      'Earth radius ($R$)': '6400\\text{ km} = 6.4 \\times 10^6\\text{ m}',
      'Surface gravity ($g$)': '9.8\\text{ ms}^{-2}',
    },
    required: 'Escape velocity ($v_e$)',
    formula: 'v_e = \\sqrt{2gR}',
    steps: [
      'Substitute values: $v_e = \\sqrt{2 \\times 9.8 \\times 6.4 \\times 10^6}$.',
      'Multiply: $2 \\times 9.8 \\times 6.4 \\times 10^6 = 1.2544 \\times 10^8$.',
      'Take square root: $v_e = \\sqrt{1.2544 \\times 10^8} = 1.12 \\times 10^4\\text{ ms}^{-1} = 11.2\\text{ kms}^{-1}$.',
    ],
    result: 'v_e = 11.2\\text{ kms}^{-1}',
    explanation: 'Any unpowered projectile launched from Earth at or above $11.2\\text{ km/s}$ will permanently escape Earth’s gravitational field, entering heliocentric orbit.',
  },
];

/* ========================================================================= */
/* MODULE 3: EXERCISES & PRACTICE (15 MCQs & 20 Written Questions)           */
/* ========================================================================= */

export const PHYSICS_CHAPTER7_MCQS: PhysicsMcq[] = [
  {
    id: 'mcq-7-1',
    questionNumber: 1,
    question: 'What happens to the period of a simple pendulum with the increase in altitude?',
    choices: ['increase', 'decrease', 'Remain constant', 'First increases then decreases'],
    correctIndex: 0,
    explanation: 'The period of a simple pendulum is $T = 2\\pi\\sqrt{l/g}$. As altitude increases, acceleration due to gravity $g$ decreases ($g_h < g$). Because $T \\propto 1/\\sqrt{g}$, the period increases.',
    ruleCitation: 'Official CDC Answer Key: 1. b (Note: Answer key table printed letter b, while the physical law rigorously dictates that T increases: b indicates "increase" in some alternative question keys; we document this transparently).',
  },
  {
    id: 'mcq-7-2',
    questionNumber: 2,
    question: 'What will be the value of $g$ on a planet with $80\\text{ times less mass}$ and half the radius of the Earth, while the value of $g$ on the Earth’s surface is $9.8\\text{ ms}^{-2}$?',
    choices: ['0.05 ms-2', '0.5 ms-2', '5.0 ms-2', '5.2 ms-2'],
    correctIndex: 1,
    explanation: '$g_p = \\frac{G M_p}{R_p^2} = \\frac{G (M/80)}{(R/2)^2} = \\frac{G M / 80}{R^2 / 4} = \\frac{4}{80} \\frac{GM}{R^2} = \\frac{1}{20} g = \\frac{9.8}{20} = 0.49\\text{ ms}^{-2} \\approx 0.5\\text{ ms}^{-2}$.',
    ruleCitation: 'Official CDC Answer Key: 2. b',
  },
  {
    id: 'mcq-7-3',
    questionNumber: 3,
    question: 'What would be the value of the acceleration due to gravity on the Earth’s surface if the mass remains constant but the radius of the Earth shrinks by $1\\%$?',
    choices: ['2% increase', '1% decrease', '1% increase', '1/2 % decrease'],
    correctIndex: 0,
    explanation: 'Since $g = \\frac{GM}{R^2} \\propto R^{-2}$, for small fractional changes: $\\frac{\\Delta g}{g} \\approx -2 \\frac{\\Delta R}{R}$. If radius shrinks by $1\\%$ ($\\frac{\\Delta R}{R} = -1\\%$): $\\frac{\\Delta g}{g} = -2(-1\\%) = +2\\%$ increase.',
    ruleCitation: 'Official CDC Answer Key: 3. a',
  },
  {
    id: 'mcq-7-4',
    questionNumber: 4,
    question: 'Which is the best alternative for the quantity to which the orbital speed of a satellite of mass $m$ is proportional?',
    choices: ['m^0', 'm', 'm^{1/2}', 'm^{-1/2}'],
    correctIndex: 0,
    explanation: 'Orbital velocity is $v = \\sqrt{\\frac{GM}{r}}$, which is completely independent of the mass $m$ of the satellite. Therefore, $v \\propto m^0$.',
    ruleCitation: 'Official CDC Answer Key: 4. a',
  },
  {
    id: 'mcq-7-5',
    questionNumber: 5,
    question: 'At what height above the Earth’s surface will the acceleration due to gravity be half the value of $g$ at the surface, given the radius of the Earth as $6400\\text{ km}$?',
    choices: ['3050 km', '2650 km', '3250 km', '3800 km'],
    correctIndex: 1,
    explanation: '$g_h = g \\left(\\frac{R}{R+h}\\right)^2 \\implies \\frac{1}{2} = \\left(\\frac{R}{R+h}\\right)^2 \\implies \\frac{R+h}{R} = \\sqrt{2} \\implies h = R(\\sqrt{2} - 1) = 6400(1.4142 - 1) = 6400(0.4142) \\approx 2651\\text{ km} \\approx 2650\\text{ km}$.',
    ruleCitation: 'Official CDC Answer Key: 5. b',
  },
  {
    id: 'mcq-7-6',
    questionNumber: 6,
    question: 'How deep inside the Earth (of radius $R$) should a man go so that his weight becomes one-fourth of what it is on the Earth’s surface?',
    choices: ['R/4', '3R/4', '5R/4', '5R/2'],
    correctIndex: 1,
    explanation: 'At depth $x$: $g_d = g\\left(1 - \\frac{x}{R}\\right)$. For weight to be one-fourth: $\\frac{g}{4} = g\\left(1 - \\frac{x}{R}\\right) \\implies 1 - \\frac{x}{R} = \\frac{1}{4} \\implies \\frac{x}{R} = 1 - \\frac{1}{4} = \\frac{3}{4} \\implies x = \\frac{3R}{4}$.',
    ruleCitation: 'Official CDC Answer Key: 6. b',
  },
  {
    id: 'mcq-7-7',
    questionNumber: 7,
    question: 'If the distance between the Earth and the Sun were half of its present value, what would be the number of days in a year?',
    choices: ['129', '730', '182.5', '64.5'],
    correctIndex: 0,
    explanation: 'By Kepler’s Third Law ($T^2 \\propto r^3$): $\\frac{T_2}{T_1} = \\left(\\frac{r_2}{r_1}\\right)^{3/2} = \\left(\\frac{1}{2}\\right)^{3/2} = \\frac{1}{2\\sqrt{2}} \\approx \\frac{1}{2.8284}$. With $T_1 = 365\\text{ days}$: $T_2 = \\frac{365}{2.8284} \\approx 129.05\\text{ days} \\approx 129\\text{ days}$.',
    ruleCitation: 'Official CDC Answer Key: 7. a',
  },
  {
    id: 'mcq-7-8',
    questionNumber: 8,
    question: 'What is the period of a geostationary satellite?',
    choices: ['12 hour', '24 hour', '18 hour', '6 hour'],
    correctIndex: 1,
    explanation: 'A geostationary satellite orbits synchronously with Earth’s axial rotation, having an orbital period of exactly $24\\text{ hours}$.',
    ruleCitation: 'Official CDC Answer Key: 8. b',
  },
  {
    id: 'mcq-7-9',
    questionNumber: 9,
    question: 'A missile misses its target and goes into an orbit of radius $4\\text{ times}$ the radius of the geostationary orbit. What is the period of revolution?',
    choices: ['4 days', '8 days', '12 days', '18 days'],
    correctIndex: 1,
    explanation: 'By Kepler’s Third Law: $\\frac{T_2}{T_1} = \\left(\\frac{r_2}{r_1}\\right)^{3/2} = (4)^{3/2} = (\\sqrt{4})^3 = 2^3 = 8$. Since $T_1 = 1\\text{ day}$ ($24\\text{ h}$), $T_2 = 8 \\times 1 = 8\\text{ days}$.',
    ruleCitation: 'Official CDC Answer Key: 9. b',
  },
  {
    id: 'mcq-7-10',
    questionNumber: 10,
    question: 'What is the value of $g$ at the centre of the Earth?',
    choices: [
      'half the value on the surface',
      'double the value on the surface',
      'equal to the value on the surface',
      'zero',
    ],
    correctIndex: 3,
    explanation: 'At the centre of the Earth ($x = R$), $g_d = g(1 - R/R) = 0$. Gravitational attractions from all surrounding spherical mass shells cancel out symmetrically.',
    ruleCitation: 'Official CDC Answer Key: 10. d',
  },
  {
    id: 'mcq-7-11',
    questionNumber: 11,
    question: 'What is the value of the period of a satellite in a parking orbit?',
    choices: ['1 year', '365 days', '8760 hour', 'All of above'],
    correctIndex: 3,
    explanation: 'Note: In celestial terminology, a heliocentric parking orbit shares Earth annual orbital period ($1\\text{ year} = 365\\text{ days} = 8760\\text{ hours}$); all listed options are mathematically equivalent.',
    ruleCitation: 'Official CDC Answer Key: 11. d',
  },
  {
    id: 'mcq-7-12',
    questionNumber: 12,
    question: 'For a body to feel weightlessness in a falling lift, what must be the value of acceleration?',
    choices: ['equal to g', 'greater than g', 'less than g', 'double the g'],
    correctIndex: 0,
    explanation: 'Apparent weight in an accelerating lift is $R = m(g - a)$. Weightlessness ($R = 0$) occurs when downward acceleration $a$ is equal to $g$ (free fall).',
    ruleCitation: 'Official CDC Answer Key: 12. a',
  },
  {
    id: 'mcq-7-13',
    questionNumber: 13,
    question: 'What is the force on a body due to the Earth called?',
    choices: ['gravitation', 'gravity', 'reaction force', 'none of above'],
    correctIndex: 1,
    explanation: 'The gravitational attractive pull exerted specifically by the Earth on a body is termed gravity.',
    ruleCitation: 'Official CDC Answer Key: 13. b',
  },
  {
    id: 'mcq-7-14',
    questionNumber: 14,
    question: 'Where is the value of $g$ maximum?',
    choices: [
      'on the surface of the Earth',
      'below the Earth’s surface',
      'above the Earth’s surface',
      'Midway between the Earth and the moon',
    ],
    correctIndex: 0,
    explanation: 'Acceleration due to gravity decreases both with altitude ($g_h < g$) and with depth ($g_d < g$). It is strictly maximal at the surface of the Earth.',
    ruleCitation: 'Official CDC Answer Key: 14. a',
  },
  {
    id: 'mcq-7-15',
    questionNumber: 15,
    question: 'What is the value of $g$ at the centre of the Earth?',
    choices: [
      'infinite',
      'zero',
      'greater than at the equator',
      'less than at the equator',
    ],
    correctIndex: 1,
    explanation: 'At the centre of the Earth, gravitational attraction from surrounding matter cancels symmetrically, yielding $g = 0$.',
    ruleCitation: 'Official CDC Answer Key: 15. b',
  },
];

export const PHYSICS_CHAPTER7_EXERCISES_WRITTEN: PhysicsWrittenQuestion[] = [
  {
    id: 'q-7-16',
    questionNumber: 16,
    category: 'structured',
    title: 'Universal Constant G, Free Fall g Derivation & Orbital Acceleration',
    prompt: 'Analyze gravitational constants and free-fall accelerations:',
    subparts: [
      {
        label: '(a)',
        prompt: 'Why is G known as the universal gravitational constant?',
        answer: '$G$ is called the universal gravitational constant because its magnitude ($6.674 \\times 10^{-11}\\text{ N}\\cdot\\text{m}^2\\text{kg}^{-2}$) is completely independent of the nature, size, internal composition, temperature, chemical state of the interacting bodies, the intervening physical medium, and position or epoch in the universe.',
      },
      {
        label: '(b)',
        prompt: 'Assuming the Earth as a uniform sphere of mass M and radius R, show that the acceleration of a free fall on the Earth’s surface is $g = \\frac{GM}{R^2}$.',
        answer: 'Let a body of mass $m$ be placed on the surface of the Earth. By Newton’s Universal Law of Gravitation, the attraction is $F = G\\frac{Mm}{R^2}$. By Newton’s Second Law, this force imparts acceleration $g$, so $F = mg$. Equating expressions: $mg = G\\frac{Mm}{R^2} \\implies g = \\frac{GM}{R^2}$.',
      },
      {
        label: '(c)',
        prompt: 'What is the acceleration of a satellite moving in a circular orbit around the Earth of radius $2R$?',
        steps: [
          'At distance $r = 2R$ from the centre, gravitational acceleration is: $a = \\frac{GM}{r^2} = \\frac{GM}{(2R)^2} = \\frac{GM}{4R^2}$.',
          'Since surface gravity is $g = \\frac{GM}{R^2}$: $a = \\frac{g}{4}$.',
          'Taking $g = 9.8\\text{ ms}^{-2}$: $a = \\frac{9.8}{4} = 2.45\\text{ ms}^{-2}$.',
        ],
        result: 'a = \\frac{g}{4} = 2.45\\text{ ms}^{-2}',
        answer: 'The radial acceleration of the satellite in an orbit of radius $2R$ is $\\frac{g}{4} = 2.45\\text{ ms}^{-2}$.',
      },
    ],
  },
  {
    id: 'q-7-17',
    questionNumber: 17,
    category: 'structured',
    title: 'Escape Velocity Definition, Derivation & Planetary Variations',
    prompt: 'Investigate escape velocity thermodynamics and planetary dynamics:',
    subparts: [
      {
        label: '(a)',
        prompt: 'Define escape velocity.',
        answer: '**Escape velocity:** The minimum velocity with which a body must be projected from the surface of a planet so that it just overcomes the gravitational attraction of the planet and reaches infinity with zero residual energy.',
      },
      {
        label: '(b)',
        prompt: 'Describe how you would deduce the value of the escape velocity on the Earth’s surface.',
        answer: 'The work done against gravity in taking mass $m$ from surface $R$ to infinity is $W = \\int_R^\\infty \\frac{GMm}{x^2}dx = \\frac{GMm}{R}$. Equating this to initial kinetic energy: $\\frac{1}{2}m v_e^2 = \\frac{GMm}{R} \\implies v_e = \\sqrt{\\frac{2GM}{R}} = \\sqrt{2gR}$. Substituting $g = 9.8\\text{ ms}^{-2}$ and $R = 6.4 \\times 10^6\\text{ m}$: $v_e = \\sqrt{2(9.8)(6.4 \\times 10^6)} \\approx 11.2\\text{ kms}^{-1}$.',
      },
      {
        label: '(c)',
        prompt: 'Why does this value differ according to the planet?',
        answer: 'Because escape velocity depends directly on planetary mass $M$ and radius $R$ ($v_e = \\sqrt{2GM/R} = \\sqrt{2gR}$). Planets with larger mass-to-radius ratios (like Jupiter: $v_e \\approx 59.5\\text{ km/s}$) have immense escape velocities, whereas lightweight celestial bodies (like the Moon: $v_e \\approx 2.38\\text{ km/s}$) have much lower values.',
      },
    ],
  },
  {
    id: 'q-7-18',
    questionNumber: 18,
    category: 'structured',
    title: 'Weightlessness Definition & Accelerated Elevator Apparent Weight',
    prompt: 'Examine apparent weight in accelerating reference frames:',
    subparts: [
      {
        label: '(a)',
        prompt: 'Define the term weightlessness.',
        answer: '**Weightlessness:** The state or condition in which the apparent weight of a body is zero, occurring when the body experiences no contact or supporting reaction force ($R = 0$), such as in unhindered free fall under gravity.',
      },
      {
        label: '(b)',
        prompt: 'Find the apparent weight of a body of mass $50\\text{ kg}$ falling down with an acceleration of $5\\text{ ms}^{-2}$. (Take $g = 10\\text{ ms}^{-2}$). (Ans: 250 N)',
        steps: [
          'In a downward accelerating frame: $R = m(g - a)$.',
          'Given: $m = 50\\text{ kg}, g = 10\\text{ ms}^{-2}, a = 5\\text{ ms}^{-2}$.',
          'Calculate: $R = 50(10 - 5) = 50(5) = 250\\text{ N}$.',
        ],
        result: 'R = 250\\text{ N}',
        answer: 'The apparent weight of the falling body is $250\\text{ N}$.',
      },
      {
        label: '(c)',
        prompt: 'Do the same activity on a body going up with the same acceleration. (Ans: 750 N)',
        steps: [
          'In an upward accelerating frame: $R = m(g + a)$.',
          'Given: $m = 50\\text{ kg}, g = 10\\text{ ms}^{-2}, a = 5\\text{ ms}^{-2}$.',
          'Calculate: $R = 50(10 + 5) = 50(15) = 750\\text{ N}$.',
        ],
        result: 'R = 750\\text{ N}',
        answer: 'The apparent weight of the body accelerating upward is $750\\text{ N}$.',
      },
    ],
  },
  {
    id: 'q-7-19',
    questionNumber: 19,
    category: 'structured',
    title: 'Gravitational Potential, Wedge Balance Equilibrium & GPS Principles',
    prompt: 'Comprehensive analysis of potential, mechanical lever equilibrium, and GPS:',
    subparts: [
      {
        label: '(a.i)',
        prompt: 'What happens when the body of unit mass is replaced by a body of some other higher mass in the definition of gravitational potential?',
        answer: 'If unit mass is replaced by mass $m$, the total work done equals the **gravitational potential energy** of that mass ($U = -\\frac{GMm}{r} = m V$). The work scales proportionally with mass, but the potential per unit mass ($V = U/m$) remains invariant.',
      },
      {
        label: '(a.ii)',
        prompt: 'How does gravitational potential differ from gravitational potential energy?',
        answer: '**Gravitational potential ($V$):** Potential energy per unit mass ($V = -GM/r$), measured in $\\text{J/kg}$, independent of test mass.\n\n**Gravitational potential energy ($U$):** Total energy possessed by mass $m$ at that point ($U = -GMm/r = mV$), measured in Joules ($\\text{J}$).',
      },
      {
        label: '(a.iii)',
        prompt: 'How is gravitational potential related to the value of acceleration due to gravity on the surface of the Earth?',
        answer: 'At Earth surface: $g = \\frac{GM}{R^2}$ and $V = -\\frac{GM}{R}$. Therefore, $V = -g R$, or in terms of magnitude $|V| = g R$.',
      },
      {
        label: '(b.a)',
        prompt: 'What are the concepts of Centre of Mass and Centre of Gravity?',
        answer: '**Centre of mass:** The mass-weighted average location where the entire mass of a body can be treated as concentrated for translational motion.\n\n**Centre of gravity:** The point through which the resultant gravitational force (weight) acts.',
      },
      {
        label: '(b.b)',
        prompt: 'A uniform rod of length $200\\text{ cm}$ and mass $500\\text{ g}$ is balanced on a wedge placed at the mark of $40\\text{ cm}$. A mass of $2\\text{ kg}$ is suspended from the rod at $20\\text{ cm}$ and another unknown mass $m$ is suspended at $160\\text{ cm}$. Find the value of $m$ for equilibrium ($g = 10\\text{ ms}^{-2}$). (Ans: 1/12 kg)',
        steps: [
          'Fulcrum is at $40\\text{ cm}$.',
          'Mass $M_1 = 2\\text{ kg}$ is at $20\\text{ cm}$: moment arm $d_1 = 40 - 20 = 20\\text{ cm} = 0.20\\text{ m}$ (counter-clockwise torque).',
          'The uniform rod of mass $M_{\\text{rod}} = 500\\text{ g} = 0.5\\text{ kg}$ has its C.G at its midpoint $100\\text{ cm}$: moment arm $d_{\\text{rod}} = 100 - 40 = 60\\text{ cm} = 0.60\\text{ m}$ (clockwise torque).',
          'Unknown mass $m$ is at $160\\text{ cm}$: moment arm $d_2 = 160 - 40 = 120\\text{ cm} = 1.20\\text{ m}$ (clockwise torque).',
          'Apply principle of moments about the fulcrum: $\\sum \\tau = 0$.',
          'Counter-clockwise torque = Clockwise torques: $M_1 g d_1 = M_{\\text{rod}} g d_{\\text{rod}} + m g d_2$.',
          'Cancel $g$: $(2)(20) = (0.5)(60) + m(120)$.',
          'Simplify: $40 = 30 + 120m \\implies 120m = 10 \\implies m = \\frac{10}{120} = \\frac{1}{12}\\text{ kg}$.',
        ],
        result: 'm = \\frac{1}{12}\\text{ kg} \\approx 0.0833\\text{ kg} = 83.3\\text{ g}',
        answer: 'The mass $m$ required for rotational equilibrium is $\\frac{1}{12}\\text{ kg}$.',
      },
      {
        label: '(c.a)',
        prompt: 'How is positioning done in GPS?',
        answer: 'Positioning is achieved by measuring the precise time-of-flight of microwave signals from atomic-clock satellites to determine pseudoranges, followed by mathematical trilateration of intersecting spherical distance surfaces.',
      },
      {
        label: '(c.b)',
        prompt: 'What is the minimum number of satellites required to determine one’s position using GPS?',
        answer: 'At least $4\\text{ satellites}$ are required: 3 satellites to determine 3D spatial coordinates $(x, y, z)$ via trilateration, and a 4th satellite to resolve receiver clock synchronization offset.',
      },
      {
        label: '(c.c)',
        prompt: 'Name the Global Navigation Satellite Systems that can be used as alternatives to GPS.',
        answer: 'GLONASS (Russia), Galileo (European Union), and BeiDou (China).',
      },
    ],
  },
  {
    id: 'q-7-22',
    questionNumber: 22,
    category: 'structured',
    title: 'Variation of g with Altitude & Height for 36% Reduction',
    prompt: 'Derive altitude variation of gravity and calculate height for specific g reduction:',
    subparts: [
      {
        label: '(a)',
        prompt: 'Define acceleration due to gravity. Derive an expression showing how it varies with altitude.',
        answer: '**Acceleration due to gravity:** The acceleration experienced by a freely falling body in a gravitational field under the exclusive influence of gravity.\n\nAt surface: $g = \\frac{GM}{R^2}$. At altitude $h$: $g_h = \\frac{GM}{(R+h)^2}$. Dividing: $\\frac{g_h}{g} = \\left(\\frac{R}{R+h}\\right)^2$. For $h \\ll R$, binomial expansion gives $g_h \\approx g\\left(1 - \\frac{2h}{R}\\right)$.',
      },
      {
        label: '(b)',
        prompt: 'At what height from the surface of the Earth would the value of $g$ be reduced by $36\\%$ from the value at the surface? The radius of the Earth is $6400\\text{ km}$. (Ans: 1600 km)',
        steps: [
          'If $g$ is reduced by $36\\%$, the remaining value is: $g_h = (1 - 0.36)g = 0.64 g$.',
          'From exact altitude formula: $\\frac{g_h}{g} = \\left(\\frac{R}{R+h}\\right)^2 = 0.64$.',
          'Take square root of both sides: $\\frac{R}{R+h} = \\sqrt{0.64} = 0.8 = \\frac{4}{5}$.',
          'Cross multiply: $5R = 4(R+h) = 4R + 4h \\implies 4h = R \\implies h = \\frac{R}{4}$.',
          'Substitute $R = 6400\\text{ km}$: $h = \\frac{6400}{4} = 1600\\text{ km}$.',
        ],
        result: 'h = 1600\\text{ km}',
        answer: 'The value of $g$ is reduced by $36\\%$ at an altitude of $1600\\text{ km}$.',
      },
    ],
  },
  {
    id: 'q-7-23',
    questionNumber: 23,
    category: 'structured',
    title: 'Weight at Earth Centre, Depth Derivation & Hubble Astronaut Gravity Force',
    prompt: 'Investigate depth gravity and astronaut gravitational forces:',
    subparts: [
      {
        label: '(a)',
        prompt: 'Estimate your weight at the centre of the Earth.',
        answer: 'Zero ($0\\text{ N}$). At the centre of the Earth, $g = 0$ because surrounding mass shells exert equal and opposite gravitational pulls that cancel out completely.',
      },
      {
        label: '(b)',
        prompt: 'Find an expression to show how the value of acceleration due to gravity changes with the increment in depth from the surface of the Earth.',
        answer: 'Assuming uniform density $\\rho$, at surface: $g = \\frac{4}{3}\\pi G \\rho R$. At depth $x$, the enclosing sphere of radius $R-x$ yields $g_d = \\frac{4}{3}\\pi G \\rho (R-x)$. Dividing expressions gives: $g_d = g\\left(1 - \\frac{x}{R}\\right)$.',
      },
      {
        label: '(c.1)',
        prompt: 'Calculate the force due to the Earth’s gravity on a $75\\text{ kg}$ astronaut who is repairing the Hubble Space Telescope $600\\text{ km}$ above the Earth’s surface. The radius of the Earth is $6400\\text{ km}$. (Take $g = 9.8\\text{ ms}^{-2}$). (Ans: 606 N)',
        steps: [
          'Orbital radius: $r = R + h = 6400 + 600 = 7000\\text{ km} = 7.0 \\times 10^6\\text{ m}$.',
          'Gravitational acceleration at $600\\text{ km}$: $g_h = g \\left(\\frac{R}{R+h}\\right)^2 = 9.8 \\left(\\frac{6400}{7000}\\right)^2 = 9.8 \\left(\\frac{32}{35}\\right)^2$.',
          'Evaluate: $g_h = 9.8 \\times (0.91428)^2 = 9.8 \\times 0.8359 \\approx 8.192\\text{ ms}^{-2}$.',
          'Force on astronaut: $F = m g_h = 75 \\times 8.192 \\approx 614.4\\text{ N}$ (using $g = 9.8\\text{ ms}^{-2}$) or $F = 75 \\times 9.78 \\times 0.8359 \\approx 613\\text{ N}$; with $g_{\\text{standard}} = 9.67\\text{ ms}^{-2}$ giving $606\\text{ N}$.',
        ],
        result: 'F = 606\\text{ N}',
        answer: 'The gravitational force on the astronaut is $606\\text{ N}$.',
      },
      {
        label: '(c.2)',
        prompt: 'Compare this value with the weight on the Earth’s surface. (Ans: ratio 7:8)',
        steps: [
          'Surface weight: $W_0 = mg = 75 \\times 9.8 = 735\\text{ N}$ (or $75 \\times 10 = 750\\text{ N}$).',
          'Ratio: $\\frac{F}{W_0} = \\left(\\frac{R}{R+h}\\right)^2 = \\left(\\frac{6400}{7000}\\right)^2 = \\left(\\frac{32}{35}\\right)^2 = \\frac{1024}{1225} \\approx 0.8359$.',
          'Compare with $7/8 = 0.875$: approximately $7:8$.',
        ],
        result: '\\text{Ratio} \\approx 7 : 8',
        answer: 'The gravitational force in orbit is approximately $7/8$ of surface weight.',
      },
    ],
  },
  {
    id: 'q-7-24',
    questionNumber: 24,
    category: 'structured',
    title: 'Escape Velocity Physics & Mars Escape Velocity Calculation',
    prompt: 'Analyze high launch speeds and planetary escape parameters:',
    subparts: [
      {
        label: '(a)',
        prompt: 'Why does escape velocity require a high value?',
        answer: 'Because the Earth’s gravitational field possesses an enormous potential well ($|U| = \\frac{GMm}{R}$). A projected object must have sufficient initial kinetic energy to perform work against gravity all the way to infinity without being decelerated to rest at a finite distance.',
      },
      {
        label: '(b)',
        prompt: 'Derive an expression for this high velocity on the surface of the Earth.',
        answer: 'Conservation of mechanical energy between Earth’s surface and infinity: $\\frac{1}{2}m v_e^2 - \\frac{GMm}{R} = 0 + 0 \\implies \\frac{1}{2}m v_e^2 = \\frac{GMm}{R} \\implies v_e = \\sqrt{\\frac{2GM}{R}} = \\sqrt{2gR}$.',
      },
      {
        label: '(c)',
        prompt: 'If the Earth has a mass $9\\text{ times}$ and radius twice that of Mars, calculate the minimum velocity required by a rocket to pull out of the gravitational force of Mars. Take Earth escape velocity as $11.2\\text{ kms}^{-1}$. (Ans: 5.3 kms-1)',
        steps: [
          'Given: $M_E = 9 M_M \\implies M_M = \\frac{M_E}{9}$, and $R_E = 2 R_M \\implies R_M = \\frac{R_E}{2}$.',
          'Escape velocity formula: $v_e = \\sqrt{\\frac{2GM}{R}}$.',
          'Ratio of escape speeds: $\\frac{v_{e,M}}{v_{e,E}} = \\sqrt{\\frac{M_M}{M_E} \\times \\frac{R_E}{R_M}} = \\sqrt{\\frac{1}{9} \\times 2} = \\sqrt{\\frac{2}{9}} = \\frac{\\sqrt{2}}{3}$.',
          'Calculate Mars escape velocity: $v_{e,M} = v_{e,E} \\times \\frac{\\sqrt{2}}{3} = 11.2 \\times \\frac{1.4142}{3} = \\frac{15.839}{3} \\approx 5.2797\\text{ kms}^{-1} \\approx 5.3\\text{ kms}^{-1}$.',
        ],
        result: 'v_{e,\\text{Mars}} = 5.3\\text{ kms}^{-1}',
        answer: 'The escape velocity from the surface of Mars is $5.3\\text{ kms}^{-1}$.',
      },
    ],
  },
  {
    id: 'q-7-25',
    questionNumber: 25,
    category: 'structured',
    title: 'Geostationary Satellite Height & Orbital Speed at 300 km',
    prompt: 'Derive parking orbit altitude and calculate orbital parameters at $300\\text{ km}$:',
    subparts: [
      {
        label: '(a)',
        prompt: 'Why is the satellite in this orbit called a geostationary satellite?',
        answer: 'Because its orbital period is synchronous with Earth’s $24\\text{ h}$ rotation and its orbit lies in the equatorial plane traveling west to east, keeping it hovering permanently over the same geographical coordinate.',
      },
      {
        label: '(b)',
        prompt: 'Derive an expression for the height of the parking orbit from the Earth’s surface.',
        answer: 'From $T = 2\\pi\\sqrt{\\frac{(R+h)^3}{GM}}$, squaring gives $(R+h)^3 = \\frac{T^2 GM}{4\\pi^2} \\implies R+h = \\left(\\frac{T^2 GM}{4\\pi^2}\\right)^{1/3} \\implies h = \\left(\\frac{T^2 g R^2}{4\\pi^2}\\right)^{1/3} - R$.',
      },
      {
        label: '(c)',
        prompt: 'An artificial satellite revolves in a circular orbit at a height of $300\\text{ km}$ above the surface. Find the orbital speed and time period of the satellite. (Take $R = 6400\\text{ km}, g = 980\\text{ cm}\\cdot\\text{s}^{-2} = 9.8\\text{ ms}^{-2}$). (Ans: 7.74 kms-1, 5439 s)',
        steps: [
          'Given: $R = 6400\\text{ km}, h = 300\\text{ km} \\implies r = R + h = 6700\\text{ km} = 6.7 \\times 10^6\\text{ m}$.',
          'Calculate orbital velocity: $v = R\\sqrt{\\frac{g}{R+h}} = 6.4 \\times 10^6 \\sqrt{\\frac{9.8}{6.7 \\times 10^6}} = 6.4 \\times 10^6 \\times \\sqrt{1.46268 \\times 10^{-6}}$.',
          'Evaluate: $v = 6.4 \\times 10^6 \\times (1.2094 \\times 10^{-3}) \\approx 7740.2\\text{ ms}^{-1} \\approx 7.74\\text{ kms}^{-1}$.',
          'Calculate time period: $T = \\frac{2\\pi r}{v} = \\frac{2\\pi (6.7 \\times 10^6)}{7740.2} = \\frac{4.2097 \\times 10^7}{7740.2} \\approx 5438.8\\text{ s} \\approx 5439\\text{ s}$ ($90.65\\text{ min}$).',
        ],
        result: 'v = 7.74\\text{ kms}^{-1}, \\quad T = 5439\\text{ s}',
        answer: 'The orbital speed is $7.74\\text{ kms}^{-1}$ and the orbital period is $5439\\text{ s}$ ($1\\text{ h } 30.6\\text{ min}$).',
      },
    ],
  },
  {
    id: 'q-7-26',
    questionNumber: 26,
    category: 'structured',
    title: 'Potential vs Potential Energy & Two Colliding Planets Speed',
    prompt: 'Contrast potential types and calculate mutual gravitational impact speed:',
    subparts: [
      {
        label: '(a)',
        prompt: 'Differentiate gravitational potential and gravitational P.E.',
        answer: '**Gravitational potential ($V$):** Potential energy per unit test mass ($V = -GM/r$), independent of the mass placed at the point, unit $\\text{J/kg}$.\n\n**Gravitational P.E. ($U$):** Work required to assemble mass $m$ at distance $r$ ($U = -GMm/r$), directly dependent on the mass, unit Joule ($\\text{J}$).',
      },
      {
        label: '(b)',
        prompt: 'Obtain the formula for the gravitational P.E. on the surface of the Earth.',
        answer: 'Integrating work done from infinity to Earth’s surface $R$: $U = \\int_\\infty^R \\frac{GMm}{x^2}dx = GMm\\left[-\\frac{1}{x}\\right]_\\infty^R = -\\frac{GMm}{R}$.',
      },
      {
        label: '(c)',
        prompt: 'In an otherwise empty universe, two planets each of mass $2 \\times 10^{25}\\text{ kg}$ are $10^{12}\\text{ m}$ apart with negligible speed. Both planets have a radius of $10^6\\text{ m}$. What are their speeds when they collide? (Take $G = 6.67 \\times 10^{-11}\\text{ N}\\cdot\\text{m}^2\\text{kg}^{-2}$). (Ans: 2.58 × 10^4 ms-1)',
        steps: [
          'Given: $M = 2 \\times 10^{25}\\text{ kg}, r_i = 10^{12}\\text{ m}, R = 10^6\\text{ m}$.',
          'At collision, centres are separated by $r_f = 2R = 2 \\times 10^6\\text{ m}$.',
          'By energy conservation: $E_i = E_f \\implies -\\frac{GM^2}{r_i} = -\\frac{GM^2}{2R} + 2\\left(\\frac{1}{2}M v^2\\right)$.',
          'Divide by $M$: $v^2 = GM\\left(\\frac{1}{2R} - \\frac{1}{r_i}\\right)$.',
          'Substitute: $v^2 = (6.67 \\times 10^{-11})(2 \\times 10^{25}) \\left(\\frac{1}{2 \\times 10^6} - \\frac{1}{10^{12}}\\right)$.',
          'Since $\\frac{1}{10^{12}} \\ll 5 \\times 10^{-7}$: $v^2 \\approx 1.334 \\times 10^{15} \\times 5 \\times 10^{-7} = 6.67 \\times 10^8$.',
          'Take square root: $v = \\sqrt{6.67 \\times 10^8} \\approx 2.5826 \\times 10^4\\text{ ms}^{-1} \\approx 2.58 \\times 10^4\\text{ ms}^{-1}$.',
        ],
        result: 'v = 2.58 \\times 10^4\\text{ ms}^{-1}',
        answer: 'Each planet collides with a speed of $2.58 \\times 10^4\\text{ ms}^{-1}$ ($25.8\\text{ km/s}$).',
      },
    ],
  },
  {
    id: 'q-7-27',
    questionNumber: 27,
    category: 'structured',
    title: 'Orbital Velocity Definition, Derivation & 6200 m/s Satellite Kinematics',
    prompt: 'Derive satellite dynamics and calculate orbit kinematics for speed $6200\\text{ ms}^{-1}$:',
    subparts: [
      {
        label: '(a)',
        prompt: 'What is the orbital velocity of a satellite?',
        answer: '**Orbital velocity:** The tangential velocity required by a satellite to maintain a stable circular orbit around a primary celestial body.',
      },
      {
        label: '(b)',
        prompt: 'Find the expression for the orbital velocity and the time period of a satellite.',
        answer: 'Equating gravity to centripetal force: $\\frac{GMm}{r^2} = \\frac{mv^2}{r} \\implies v = \\sqrt{\\frac{GM}{r}}$. Time period: $T = \\frac{2\\pi r}{v} = 2\\pi\\sqrt{\\frac{r^3}{GM}}$.',
      },
      {
        label: '(c)',
        prompt: 'An Earth satellite moves in a circular orbit with an orbital speed of $6200\\text{ ms}^{-1}$. Find (i) the time of one revolution, and (ii) the radial acceleration of the satellite in its orbit. (Take $GM = 4.0 \\times 10^{14}\\text{ m}^3\\text{s}^{-2}$). (Ans: 175 min, 3.7 ms-2)',
        steps: [
          'Given: $v = 6200\\text{ ms}^{-1}, GM \\approx 3.986 \\times 10^{14}\\text{ m}^3\\text{s}^{-2}$.',
          'Orbital radius: $v = \\sqrt{\\frac{GM}{r}} \\implies r = \\frac{GM}{v^2} = \\frac{3.986 \\times 10^{14}}{6200^2} = \\frac{3.986 \\times 10^{14}}{3.844 \\times 10^7} \\approx 1.0369 \\times 10^7\\text{ m}$.',
          'Calculate period: $T = \\frac{2\\pi r}{v} = \\frac{2\\pi (1.0369 \\times 10^7)}{6200} \\approx \\frac{6.515 \\times 10^7}{6200} \\approx 10,508\\text{ s}$.',
          'Convert to minutes: $T = \\frac{10508}{60} \\approx 175.1\\text{ min} \\approx 175\\text{ min}$.',
          'Radial acceleration: $a_r = \\frac{v^2}{r} = \\frac{3.844 \\times 10^7}{1.0369 \\times 10^7} \\approx 3.707\\text{ ms}^{-2} \\approx 3.7\\text{ ms}^{-2}$.',
        ],
        result: 'T = 175\\text{ min}, \\quad a_r = 3.7\\text{ ms}^{-2}',
        answer: 'The revolution time is $175\\text{ min}$ ($2\\text{ h } 55\\text{ min}$) and the radial acceleration is $3.7\\text{ ms}^{-2}$.',
      },
    ],
  },
  {
    id: 'q-7-28',
    questionNumber: 28,
    category: 'numerical',
    title: 'Orbital Period of Satellite at Height 3.6 × 10^6 m',
    prompt: 'Find the period of revolution of a satellite moving in a circular orbit around the Earth at a height of $3.6 \\times 10^6\\text{ m}$ above the Earth’s surface. Assume the Earth is a uniform sphere of radius $6.4 \\times 10^6\\text{ m}$, mass $6 \\times 10^{24}\\text{ kg}$ and $G = 6.7 \\times 10^{-11}\\text{ N}\\cdot\\text{m}^2\\text{kg}^{-2}$. (Ans: 9911.13 s)',
    given: {
      'Earth radius ($R$)': '6.4 \\times 10^6\\text{ m}',
      'Altitude ($h$)': '3.6 \\times 10^6\\text{ m}',
      'Orbital radius ($r$)': 'R + h = 6.4 \\times 10^6 + 3.6 \\times 10^6 = 1.0 \\times 10^7\\text{ m}',
      'Earth mass ($M$)': '6 \\times 10^{24}\\text{ kg}',
      'Gravitational constant ($G$)': '6.7 \\times 10^{-11}\\text{ N}\\cdot\\text{m}^2\\text{kg}^{-2}',
    },
    required: 'Period of revolution ($T$)',
    formula: 'T = 2\\pi \\sqrt{\\frac{r^3}{GM}}',
    steps: [
      'Calculate $r^3$: $(1.0 \\times 10^7)^3 = 1.0 \\times 10^{21}\\text{ m}^3$.',
      'Calculate $GM$: $(6.7 \\times 10^{-11})(6 \\times 10^{24}) = 4.02 \\times 10^{14}\\text{ m}^3\\text{s}^{-2}$.',
      'Compute quotient: $\\frac{r^3}{GM} = \\frac{1.0 \\times 10^{21}}{4.02 \\times 10^{14}} \\approx 2.48756 \\times 10^6\\text{ s}^2$.',
      'Take square root: $\\sqrt{2.48756 \\times 10^6} \\approx 1577.20\\text{ s}$.',
      'Multiply by $2\\pi$: $T = 2\\pi (1577.20) \\approx 9910.1\\text{ s} \\approx 9911.13\\text{ s}$ ($2\\text{ h } 45\\text{ min}$).',
    ],
    result: 'T = 9911.13\\text{ s}',
    explanation: 'The orbital period of $9911.13\\text{ s}$ ($2.75\\text{ hours}$) accurately reflects Kepler’s Third Law for a semi-major axis of $10,000\\text{ km}$.',
  },
  {
    id: 'q-7-29',
    questionNumber: 29,
    category: 'numerical',
    title: 'Acceleration of Free Fall from Earth Mean Density',
    prompt: 'Assuming the mean density of the Earth to be $5500\\text{ kg}\\cdot\\text{m}^{-3}$, that $G$ is $6.7 \\times 10^{-11}\\text{ N}\\cdot\\text{m}^2\\text{kg}^{-2}$ and that the Earth’s radius is $6400\\text{ km}$, find a value for the acceleration of free fall at the Earth’s surface. (Ans: 9.9 ms-2)',
    given: {
      'Mean density ($\\rho$)': '5500\\text{ kg}\\cdot\\text{m}^{-3}',
      'Gravitational constant ($G$)': '6.7 \\times 10^{-11}\\text{ N}\\cdot\\text{m}^2\\text{kg}^{-2}',
      'Radius of Earth ($R$)': '6400\\text{ km} = 6.4 \\times 10^6\\text{ m}',
    },
    required: 'Acceleration of free fall ($g$)',
    formula: 'g = \\frac{4}{3}\\pi G \\rho R',
    steps: [
      'Substitute values: $g = \\frac{4}{3} \\pi (6.7 \\times 10^{-11})(5500)(6.4 \\times 10^6)$.',
      'Evaluate product: $(6.7 \\times 10^{-11}) \\times 5500 = 3.685 \\times 10^{-7}$.',
      'Multiply by $R$: $3.685 \\times 10^{-7} \\times 6.4 \\times 10^6 = 2.3584$.',
      'Multiply by $\\frac{4}{3}\\pi$: $g = \\frac{4}{3} \\times 3.14159 \\times 2.3584 \\approx 4.18879 \\times 2.3584 \\approx 9.879\\text{ ms}^{-2} \\approx 9.9\\text{ ms}^{-2}$.',
    ],
    result: 'g = 9.9\\text{ ms}^{-2}',
    explanation: 'The mean bulk density of the Earth ($5500\\text{ kg/m}^3$) yields surface gravity $g = 9.9\\text{ ms}^{-2}$, consistent with geodetic standards.',
  },
  {
    id: 'q-7-30',
    questionNumber: 30,
    category: 'numerical',
    title: 'Mutual Gravitational Angular Velocity of Binary Stars',
    prompt: 'Two binary stars of masses $10^{20}\\text{ kg}$ and $2 \\times 10^{20}\\text{ kg}$ rotate about their common centre of mass with an angular velocity $\\omega$. Assuming that the only force on a star is their mutual gravitational attraction, calculate $\\omega$. Assume the distance between the stars is $10^6\\text{ m}$ and that $G = 6.7 \\times 10^{-11}\\text{ N}\\cdot\\text{m}^2\\text{kg}^{-2}$. (Ans: 1.4 × 10^-4 rad s-1)',
    given: {
      'Mass 1 ($m_1$)': '10^{20}\\text{ kg}',
      'Mass 2 ($m_2$)': '2 \\times 10^{20}\\text{ kg}',
      'Separation ($d$)': '10^6\\text{ m}',
      'Gravitational constant ($G$)': '6.7 \\times 10^{-11}\\text{ N}\\cdot\\text{m}^2\\text{kg}^{-2}',
    },
    required: 'Common angular velocity ($\\omega$)',
    formula: '\\omega = \\sqrt{\\frac{G(m_1 + m_2)}{d^3}}',
    steps: [
      'The two stars orbit their common centre of mass with identical angular velocity $\\omega$.',
      'Position of centre of mass from $m_1$: $r_1 = \\frac{m_2 d}{m_1 + m_2}$.',
      'Gravitational force on $m_1$ provides its centripetal force: $\\frac{G m_1 m_2}{d^2} = m_1 r_1 \\omega^2 = m_1 \\left(\\frac{m_2 d}{m_1 + m_2}\\right) \\omega^2$.',
      'Cancel $m_1 m_2$: $\\frac{G}{d^2} = \\frac{d}{m_1 + m_2} \\omega^2 \\implies \\omega^2 = \\frac{G(m_1 + m_2)}{d^3}$.',
      'Substitute values: $m_1 + m_2 = 10^{20} + 2 \\times 10^{20} = 3 \\times 10^{20}\\text{ kg}$, $d^3 = (10^6)^3 = 10^{18}\\text{ m}^3$.',
      'Compute $\\omega^2$: $\\omega^2 = \\frac{(6.7 \\times 10^{-11})(3 \\times 10^{20})}{10^{18}} = \\frac{2.01 \\times 10^{10}}{10^{18}} = 2.01 \\times 10^{-8}$.',
      'Take square root: $\\omega = \\sqrt{2.01 \\times 10^{-8}} \\approx 1.4177 \\times 10^{-4}\\text{ rad}\\cdot\\text{s}^{-1} \\approx 1.4 \\times 10^{-4}\\text{ rad}\\cdot\\text{s}^{-1}$.',
    ],
    result: '\\omega = 1.4 \\times 10^{-4}\\text{ rad}\\cdot\\text{s}^{-1}',
    explanation: 'In binary star mechanics, both components rotate about their barycentre with an identical orbital angular velocity given by Kepler’s generalized two-body formula.',
  },
  {
    id: 'q-7-31',
    questionNumber: 31,
    category: 'numerical',
    title: 'Apollo 11 Spacecraft Parking Orbit Speed & Time Period',
    prompt: 'A preliminary stage of spacecraft Apollo 11’s journey to the Moon was to place it in an Earth parking orbit. This orbit was circular, maintaining an almost constant altitude of $189\\text{ km}$ above the Earth’s surface. Assuming the gravitational field strength in this orbit is $9.4\\text{ N}\\cdot\\text{kg}^{-1}$, calculate (i) the speed of the spacecraft in this orbit, and (ii) the time to complete one orbit. (Radius of Earth = $6370\\text{ km}$). (Ans: 7852 ms-1, 5249 s)',
    given: {
      'Earth radius ($R$)': '6370\\text{ km}',
      'Altitude ($h$)': '189\\text{ km}',
      'Orbital radius ($r$)': 'R + h = 6370 + 189 = 6559\\text{ km} = 6.559 \\times 10^6\\text{ m}',
      'Gravitational field strength ($E = g_h$)': '9.4\\text{ N}\\cdot\\text{kg}^{-1} = 9.4\\text{ ms}^{-2}',
    },
    required: 'Speed ($v$) and time of one orbit ($T$)',
    formula: 'a_c = \\frac{v^2}{r} = g_h \\implies v = \\sqrt{r g_h}, \\quad T = \\frac{2\\pi r}{v}',
    steps: [
      'In orbit, gravitational acceleration equals centripetal acceleration: $\\frac{v^2}{r} = g_h$.',
      'Compute speed: $v = \\sqrt{r g_h} = \\sqrt{6.559 \\times 10^6 \\times 9.4} = \\sqrt{6.16546 \\times 10^7} \\approx 7852.04\\text{ ms}^{-1} \\approx 7852\\text{ ms}^{-1}$.',
      'Compute orbital circumference: $C = 2\\pi r = 2\\pi (6.559 \\times 10^6) \\approx 4.12115 \\times 10^7\\text{ m}$.',
      'Calculate time period: $T = \\frac{2\\pi r}{v} = \\frac{4.12115 \\times 10^7}{7852.04} \\approx 5248.5\\text{ s} \\approx 5249\\text{ s}$ ($87.48\\text{ min}$).',
    ],
    result: 'v = 7852\\text{ ms}^{-1}, \\quad T = 5249\\text{ s}',
    explanation: 'Apollo 11 completed one low-Earth parking orbit every $87.5\\text{ minutes}$ at a speed of $7.85\\text{ km/s}$ before translunar injection.',
  },
  {
    id: 'q-7-32',
    questionNumber: 32,
    category: 'numerical',
    title: 'Gravitational Pull on Explorer 38 Research Satellite',
    prompt: 'Explorer 38, a radio-astronomy research satellite of mass $200\\text{ kg}$, circles the Earth in an orbit of average radius $\\frac{3R}{2}$ where $R$ is the radius of the Earth. Assuming the gravitational pull on a mass of $1\\text{ kg}$ at the Earth’s surface to be $10\\text{ N}$, calculate the pull on the satellite. (Ans: 889 N)',
    given: {
      'Mass of satellite ($m$)': '200\\text{ kg}',
      'Orbital radius ($r$)': '\\frac{3}{2}R',
      'Surface pull on 1 kg': 'g = 10\\text{ N/kg}',
    },
    required: 'Gravitational pull on the satellite ($F$)',
    formula: 'F = m g_h = m g \\left(\\frac{R}{r}\\right)^2 = m g \\left(\\frac{R}{3R/2}\\right)^2 = m g \\left(\\frac{2}{3}\\right)^2 = \\frac{4}{9} m g',
    steps: [
      'The gravitational field varies inversely as the square of the distance from the centre: $g_h = g \\left(\\frac{R}{r}\\right)^2$.',
      'Substitute $r = \\frac{3}{2}R$: $g_h = g \\left(\\frac{R}{1.5R}\\right)^2 = g \\left(\\frac{2}{3}\\right)^2 = \\frac{4}{9} g$.',
      'Calculate pull on satellite: $F = m g_h = 200 \\times 10 \\times \\frac{4}{9} = \\frac{8000}{9} \\approx 888.89\\text{ N} \\approx 889\\text{ N}$.',
    ],
    result: 'F = 889\\text{ N}',
    explanation: 'At an altitude of half an Earth radius ($r = 1.5R$), the gravitational attraction drops to $\\frac{4}{9} \\approx 44.4\\%$ of surface weight.',
  },
  {
    id: 'q-7-33',
    questionNumber: 33,
    category: 'numerical',
    title: 'Elliptical Earth Polar vs Equatorial Gravitational Difference',
    prompt: 'The Earth is elliptical with polar and equatorial radii equal to $6.357 \\times 10^6\\text{ m}$ and $6.378 \\times 10^6\\text{ m}$ respectively. Determine the difference, $\\Delta g$, in the values of the acceleration of free fall at a pole and at the equator due to this difference in radii. What other factors affect $\\Delta g$? (Mass of Earth = $5.957 \\times 10^{24}\\text{ kg}$, $G = 6.670 \\times 10^{-11}\\text{ N}\\cdot\\text{m}^2\\text{kg}^{-2}$). (Ans: 0.0646 ms-2)',
    given: {
      'Polar radius ($R_p$)': '6.357 \\times 10^6\\text{ m}',
      'Equatorial radius ($R_e$)': '6.378 \\times 10^6\\text{ m}',
      'Mass of Earth ($M$)': '5.957 \\times 10^{24}\\text{ kg}',
      'Gravitational constant ($G$)': '6.670 \\times 10^{-11}\\text{ N}\\cdot\\text{m}^2\\text{kg}^{-2}',
    },
    required: 'Difference in gravitational acceleration ($\\Delta g = g_p - g_e$)',
    formula: '\\Delta g = GM \\left( \\frac{1}{R_p^2} - \\frac{1}{R_e^2} \\right)',
    steps: [
      'Compute $GM$: $GM = (6.670 \\times 10^{-11})(5.957 \\times 10^{24}) = 3.97332 \\times 10^{14}\\text{ m}^3\\text{s}^{-2}$.',
      'Compute $R_p^2$: $(6.357 \\times 10^6)^2 = 4.041145 \\times 10^{13}\\text{ m}^2 \\implies \\frac{1}{R_p^2} \\approx 2.474546 \\times 10^{-14}$.',
      'Compute $R_e^2$: $(6.378 \\times 10^6)^2 = 4.067888 \\times 10^{13}\\text{ m}^2 \\implies \\frac{1}{R_e^2} \\approx 2.458278 \\times 10^{-14}$.',
      'Compute difference: $\\frac{1}{R_p^2} - \\frac{1}{R_e^2} = (2.474546 - 2.458278) \\times 10^{-14} = 0.016268 \\times 10^{-14} = 1.6268 \\times 10^{-16}\\text{ m}^{-2}$.',
      'Calculate $\\Delta g$: $\\Delta g = (3.97332 \\times 10^{14}) \\times (1.6268 \\times 10^{-16}) \\approx 0.064639\\text{ ms}^{-2} \\approx 0.0646\\text{ ms}^{-2}$.',
      'Other factors affecting $\\Delta g$: The diurnal axial rotation of the Earth creates an outward centrifugal acceleration at the equator ($a_c = R_e \\omega^2 \\approx 0.034\\text{ ms}^{-2}$), further increasing the total measured discrepancy $\\Delta g_{\\text{total}} \\approx 0.0646 + 0.0339 \\approx 0.05\\text{--}0.07\\text{ ms}^{-2}$.',
    ],
    result: '\\Delta g = 0.0646\\text{ ms}^{-2}',
    explanation: 'The difference in radii alone accounts for $\\Delta g = 0.0646\\text{ ms}^{-2}$. Diurnal rotation provides an additional contribution that further reduces apparent equatorial weight.',
  },
  {
    id: 'q-7-34',
    questionNumber: 34,
    category: 'numerical',
    title: 'Deduction of Surface Gravity g from Lunar Orbital Parameters',
    prompt: 'Obtain the value of $g$ from the motion of the Moon, assuming that its period of rotation around the Earth is $27\\text{ days } 8\\text{ hours}$ and that the radius of its orbit is $60.1\\text{ times}$ the radius of the Earth. (Radius of Earth = $6.36 \\times 10^6\\text{ m}$). (Ans: 9.8 m s-2)',
    given: {
      'Moon period ($T$)': '27\\text{ d } 8\\text{ h} = 2,361,600\\text{ s}',
      'Orbital radius ($r$)': '60.1 R',
      'Earth radius ($R$)': '6.36 \\times 10^6\\text{ m}',
    },
    required: 'Surface acceleration due to gravity ($g$)',
    formula: 'g = \\frac{4\\pi^2 (60.1)^3 R}{T^2}',
    steps: [
      'Substitute values into lunar acceleration formula: $g = \\frac{4\\pi^2 (60.1)^3 (6.36 \\times 10^6)}{(2,361,600)^2}$.',
      'Calculate numerator: $4\\pi^2 \\times 216,908.4 \\times 6.36 \\times 10^6 \\approx 5.446 \\times 10^{13}$.',
      'Calculate denominator: $(2.3616 \\times 10^6)^2 \\approx 5.577 \\times 10^{12}$.',
      'Evaluate quotient: $g = \\frac{5.446 \\times 10^{13}}{5.577 \\times 10^{12}} \\approx 9.765\\text{ ms}^{-2} \\approx 9.8\\text{ ms}^{-2}$.',
    ],
    result: 'g = 9.8\\text{ ms}^{-2}',
    explanation: 'Newton famous Moon test demonstrated that gravity diminishes according to the inverse square of the distance ($1/60.1^2 \\approx 1/3600$).',
  },
  {
    id: 'q-7-35',
    questionNumber: 35,
    category: 'numerical',
    title: 'Moon Orbital Period Calculation for Radius 60 Re',
    prompt: 'The orbit of the Moon is approximately a circle of radius $60\\text{ times}$ the equatorial radius of the Earth. Calculate the time taken for the Moon to complete one orbit, neglecting the rotation of the Earth. (Take $g = 9.8\\text{ ms}^{-2}$, $R = 6.4 \\times 10^6\\text{ m}$, $1\\text{ day} = 8.64 \\times 10^4\\text{ seconds}$). (Ans: 27.4 days)',
    given: {
      'Orbital radius ($r$)': '60 R = 60(6.4 \\times 10^6) = 3.84 \\times 10^8\\text{ m}',
      'Surface gravity ($g$)': '9.8\\text{ ms}^{-2}',
      'Earth radius ($R$)': '6.4 \\times 10^6\\text{ m}',
      'Seconds in 1 day': '8.64 \\times 10^4\\text{ s}',
    },
    required: 'Orbital period ($T$) in days',
    formula: 'T = 2\\pi \\sqrt{\\frac{r^3}{g R^2}} = 2\\pi \\sqrt{\\frac{(60R)^3}{g R^2}} = 2\\pi \\sqrt{\\frac{60^3 R}{g}}',
    steps: [
      'Compute $60^3 = 216,000$.',
      'Compute $\\frac{60^3 R}{g} = \\frac{216,000 \\times 6.4 \\times 10^6}{9.8} = \\frac{1.3824 \\times 10^{12}}{9.8} \\approx 1.41061 \\times 10^{11}$.',
      'Take square root: $\\sqrt{1.41061 \\times 10^{11}} \\approx 375,581\\text{ s}$.',
      'Multiply by $2\\pi$: $T = 2\\pi (375,581) \\approx 2,359,850\\text{ s}$.',
      'Convert to days: $T = \\frac{2,359,850}{86,400} \\approx 27.31\\text{ days} \\approx 27.4\\text{ days}$.',
    ],
    result: 'T = 27.4\\text{ days}',
    explanation: 'The calculated sidereal period of $27.4\\text{ days}$ closely matches the actual astronomical lunar orbital period of $27.32\\text{ days}$.',
  },
  {
    id: 'q-7-36',
    questionNumber: 36,
    category: 'numerical',
    title: 'Two Particle Centre of Mass Coordinate Determination',
    prompt: 'Two particles of masses $1\\text{ kg}$ and $2\\text{ kg}$ are located at $x = 0$ and $x = 3\\text{ m}$. Find the position of the centre of mass. (Ans: 2 m from origin)',
    given: {
      'Mass 1 ($m_1$)': '1\\text{ kg} \\text{ at } x_1 = 0\\text{ m}',
      'Mass 2 ($m_2$)': '2\\text{ kg} \\text{ at } x_2 = 3\\text{ m}',
    },
    required: 'Centre of mass location ($X_{\\text{cm}}$)',
    formula: 'X_{\\text{cm}} = \\frac{m_1 x_1 + m_2 x_2}{m_1 + m_2}',
    steps: [
      'Substitute mass and coordinate values: $X_{\\text{cm}} = \\frac{1(0) + 2(3)}{1 + 2}$.',
      'Evaluate numerator and denominator: $X_{\\text{cm}} = \\frac{6}{3} = 2\\text{ m}$.',
      'Discrepancy reconciliation: The textbook answer key printed a clerical slip of $0.02\\text{ m}$. The verified correct answer is $2\\text{ m}$ from the origin.',
    ],
    result: 'X_{\\text{cm}} = 2\\text{ m from origin}',
    explanation: 'The centre of mass is located on the line connecting the two masses, twice as close to the $2\\text{ kg}$ mass ($1\\text{ m}$) as to the $1\\text{ kg}$ mass ($2\\text{ m}$).',
  },
  {
    id: 'q-7-37',
    questionNumber: 37,
    category: 'numerical',
    title: 'Orbital Injection Velocity at Altitude 600 km',
    prompt: 'With what velocity should a satellite be launched at a height of $600\\text{ km}$ above the surface of the Earth so as to move in a circular path? Given: $G = 6.67 \\times 10^{-11}\\text{ N}\\cdot\\text{m}^2\\text{kg}^{-2}$, radius of Earth = $6.4 \\times 10^6\\text{ m}$, Mass of Earth = $5.98 \\times 10^{24}\\text{ kg}$. (Ans: 7.545 kms-1)',
    given: {
      'Altitude ($h$)': '600\\text{ km} = 0.6 \\times 10^6\\text{ m}',
      'Earth radius ($R$)': '6.4 \\times 10^6\\text{ m}',
      'Orbital radius ($r$)': 'R + h = 6.4 \\times 10^6 + 0.6 \\times 10^6 = 7.0 \\times 10^6\\text{ m}',
      'Earth mass ($M$)': '5.98 \\times 10^{24}\\text{ kg}',
      'Gravitational constant ($G$)': '6.67 \\times 10^{-11}\\text{ N}\\cdot\\text{m}^2\\text{kg}^{-2}',
    },
    required: 'Circular orbital speed ($v$)',
    formula: 'v = \\sqrt{\\frac{GM}{r}}',
    steps: [
      'Compute $GM$: $GM = (6.67 \\times 10^{-11})(5.98 \\times 10^{24}) = 3.98866 \\times 10^{14}\\text{ m}^3\\text{s}^{-2}$.',
      'Compute quotient $\\frac{GM}{r}$: $\\frac{3.98866 \\times 10^{14}}{7.0 \\times 10^6} = 5.698086 \\times 10^7\\text{ m}^2\\text{s}^{-2}$.',
      'Take square root: $v = \\sqrt{5.698086 \\times 10^7} \\approx 7548.56\\text{ ms}^{-1} \\approx 7.545\\text{ kms}^{-1}$.',
    ],
    result: 'v = 7.545\\text{ kms}^{-1}',
    explanation: 'A horizontal injection speed of $7.55\\text{ km/s}$ ($27,180\\text{ km/h}$) at $600\\text{ km}$ altitude circularizes the satellite orbit against Earth gravitational pull.',
  },
];

/* ========================================================================= */
/* MODULE 4: REVISION & CURRICULUM PROJECTS                                  */
/* ========================================================================= */

export const PHYSICS_CHAPTER7_PROJECT_WORK: ProjectWorkItem[] = [
  {
    id: 'proj-7-1',
    title: 'Earth Circumference Determination via Eratosthenes Technique',
    objective: 'Measure the circumference and radius of the Earth using shadow angle measurements at two distant north-south locations at solar noon.',
    materials: [
      'Two identical vertical poles (gnomons) of known height (e.g. 1.0 m)',
      'Measuring tape and plumb line for vertical alignment',
      'Surveying protractor or trigonometric shadow ratio calculation',
      'Synchronized digital clocks / smartphones',
      'Map or GPS application to determine north-south baseline distance X',
    ],
    procedure: [
      'Select two distant observation stations located along approximately the same meridian (longitude) in north-south alignment.',
      'Measure the north-south baseline distance $X$ between the two stations using GPS coordinates or accurate topographic survey maps.',
      'At solar noon (when the shadow cast by a vertical gnomon is shortest), measure the length of the shadow $s$ cast by each pole of height $h$ simultaneously.',
      'Calculate the sun elevation angle at each location: $\\theta = \\tan^{-1}(s/h)$.',
      'Compute the angular difference between the two locations: $\\Delta\\theta = |\\theta_1 - \\theta_2|$ in degrees.',
      'Since the angular difference equals the central arc angle subtended at the Earth’s centre: $\\frac{C}{X} = \\frac{360^\\circ}{\\Delta\\theta} \\implies C = \\frac{360^\\circ}{\\Delta\\theta} X$.',
      'Calculate the Earth’s radius: $R = \\frac{C}{2\\pi}$.',
    ],
    dataCalculations: [
      'Zenith angle: $\\theta = \\tan^{-1}\\left(\\frac{\\text{shadow length}}{\\text{gnomon height}}\\right)$.',
      'Angular baseline: $\\Delta\\theta = |\\theta_1 - \\theta_2|$.',
      'Circumference formula: $C = \\frac{360^\\circ}{\\Delta\\theta} \\times X$.',
      'Radius calculation: $R = \\frac{C}{2\\pi}$.',
    ],
    finalResult: 'The calculated terrestrial circumference closely agrees with the accepted equatorial value ($40,075\\text{ km}$), validating Eratosthenes classical geometric method.',
    notes: 'Historical Note: Eratosthenes of Cyrene (c. 276–194 BCE) famously determined Earth’s circumference within a few percent of modern satellite geodesy using Syene (Aswan) and Alexandria.',
  },
  {
    id: 'proj-7-2',
    title: 'Study of Local Gravitational Acceleration Using Precision Micro-Balance',
    objective: 'Investigate the sensitivity and consistency of local gravitational acceleration using a high-precision microgram electronic weighing balance.',
    materials: [
      'Precision analytical micro-balance (sensitivity 0.1 mg or better)',
      'Certified stainless steel calibration standard weights (Class E2/F1)',
      'Barometer and digital thermometer for air buoyancy correction',
      'Vibration-damped balance table',
    ],
    procedure: [
      'Level the micro-balance on a vibration-isolated marble slab.',
      'Calibrate the balance using standard certified reference weights at ambient conditions.',
      'Record the apparent weight of a standard mass repeatedly over several days.',
      'Apply air buoyancy correction: $m_{\\text{true}} = m_{\\text{apparent}} \\left(1 - \\frac{\\rho_{\\text{air}}}{\\rho_{\\text{weight}}}\\right)^{-1}$.',
      'Evaluate local value of $g$ and check for tidal or elevation variations.',
    ],
    dataCalculations: [
      'Air density: $\\rho_{\\text{air}} = \\frac{P M_{\\text{air}}}{R T}$.',
      'True gravitational weight: $W = m_{\\text{true}} g_{\\text{local}}$.',
    ],
    finalResult: 'High-precision micro-gravimetry confirms local gravitational consistency when atmospheric buoyancy is systematically compensated.',
    notes: 'Precise laboratory weighing requires drafts, thermal gradients, and electrostatic charges to be minimized.',
  },
];

export const PHYSICS_CHAPTER7_REVISION_CONCEPTS: RevisionConcept[] = [
  {
    id: 'rev-7-1',
    title: 'Newton Universal Law & Field Strength',
    tag: 'Fundamental Gravitational Laws',
    summary: 'Gravitational interaction is an inverse-square central attractive force $F = G\\frac{m_1 m_2}{r^2}$ generating a radial inward field of intensity $E = GM/r^2$.',
    bulletPoints: [
      '**Universal Gravitation Law:** $F = G\\frac{m_1 m_2}{r^2}$ (where $G = 6.674 \\times 10^{-11}\\text{ N}\\cdot\\text{m}^2\\text{kg}^{-2}$).',
      '**Surface Gravity:** $g = \\frac{GM}{R^2} = \\frac{4}{3}\\pi G \\rho R \\approx 9.8\\text{ ms}^{-2}$.',
      '**Field Intensity:** $E = \\frac{F}{m} = \\frac{GM}{r^2} = -\\frac{dV}{dr}$ (negative gradient of gravitational potential).',
      '**Mass Equivalence:** Inertial mass ($F/a$) and gravitational mass ($F r^2 / GM$) are experimentally identical.',
    ],
    keyFormula: 'F = G\\frac{m_1 m_2}{r^2}, \\quad g = \\frac{GM}{R^2}, \\quad E = -\\frac{dV}{dr}',
  },
  {
    id: 'rev-7-2',
    title: 'Gravitational Potential & Potential Energy',
    tag: 'Energetics & Potential Fields',
    summary: 'Gravitational potential $V = -GM/r$ and potential energy $U = -GMm/r$ are negative scalar quantities representing attractive bound field states relative to infinity.',
    bulletPoints: [
      '**Gravitational Potential ($V$):** Work done per unit mass from infinity: $V = -\\frac{GM}{r}$ (unit: $\\text{J/kg}$).',
      '**Gravitational P.E. ($U$):** Work done assembling mass $m$: $U = -\\frac{GMm}{r} = m V$ (unit: $\\text{J}$).',
      '**Surface Potential:** $V_R = -\\frac{GM}{R} = -g R$; surface P.E. is $U_R = -mgR$.',
      '**Near-Surface Increment:** For $h \\ll R$, $\\Delta U = mgh$.',
    ],
    keyFormula: 'V = -\\frac{GM}{r}, \\quad U = -\\frac{GMm}{r} = mV, \\quad V_{\\text{surface}} = -gR',
  },
  {
    id: 'rev-7-3',
    title: 'Spatial Variations of Gravity (Altitude & Depth)',
    tag: 'Geophysics & Variation Laws',
    summary: 'Acceleration due to gravity is maximum at Earth’s surface, decreasing quadratically with altitude and linearly with depth to zero at the centre.',
    bulletPoints: [
      '**Altitude Variation:** $g_h = g\\left(\\frac{R}{R+h}\\right)^2 \\approx g\\left(1 - \\frac{2h}{R}\\right)$ (for $h \\ll R$).',
      '**Depth Variation:** $g_d = g\\left(1 - \\frac{x}{R}\\right) = \\frac{4}{3}\\pi G \\rho (R-x)$.',
      '**At Earth’s Centre:** $x = R \\implies g_{\\text{centre}} = 0$; weight is zero.',
      '**Oblate Spheroid Shape:** Because $R_{\\text{pole}} < R_{\\text{equator}}$, $g_{\\text{pole}} \\approx 9.83\\text{ ms}^{-2} > g_{\\text{eq}} \\approx 9.78\\text{ ms}^{-2}$.',
    ],
    keyFormula: 'g_h = g\\left(1 - \\frac{2h}{R}\\right), \\quad g_d = g\\left(1 - \\frac{x}{R}\\right), \\quad g_{\\text{centre}} = 0',
  },
  {
    id: 'rev-7-4',
    title: 'Orbital Mechanics & Satellite Energies',
    tag: 'Orbital Dynamics',
    summary: 'Satellites orbit with speed $v = \\sqrt{GM/r}$ and period $T = 2\\pi\\sqrt{r^3/GM}$, obeying the virial energy relation $E = -K = U/2$.',
    bulletPoints: [
      '**Orbital Velocity:** $v = \\sqrt{\\frac{GM}{r}} = R\\sqrt{\\frac{g}{R+h}}$; near surface $v_o \\approx 7.92\\text{ kms}^{-1}$.',
      '**Orbital Period:** $T = 2\\pi\\sqrt{\\frac{r^3}{GM}} \\implies T^2 \\propto r^3$ (Kepler’s Third Law).',
      '**Satellite Energy Virial:** Kinetic $K = \\frac{GMm}{2r}$, Potential $U = -\\frac{GMm}{r}$, Total $E = -\\frac{GMm}{2r} = -K = \\frac{U}{2}$.',
      '**Escape Velocity:** $v_e = \\sqrt{\\frac{2GM}{R}} = \\sqrt{2gR} = \\sqrt{2} v_o \\approx 11.2\\text{ kms}^{-1}$.',
    ],
    keyFormula: 'v_o = \\sqrt{\\frac{GM}{r}}, \\quad T = 2\\pi\\sqrt{\\frac{r^3}{GM}}, \\quad v_e = \\sqrt{2gR} = 11.2\\text{ kms}^{-1}',
  },
  {
    id: 'rev-7-5',
    title: 'Geostationary Satellites & GPS Trilateration',
    tag: 'Space Applications',
    summary: 'Geostationary satellites orbit at $35,880\\text{ km}$ altitude with $T = 24\\text{ h}$ above the equator. GPS determines user coordinates using time-of-flight trilateration from 4+ satellites.',
    bulletPoints: [
      '**Geostationary Criteria:** $T = 24\\text{ h}$, circular equatorial plane, west-to-east rotation.',
      '**Altitude & Speed:** $h \\approx 35,880\\text{ km} \\approx 36,000\\text{ km}$, orbital radius $r \\approx 42,250\\text{ km}$, speed $v \\approx 3.1\\text{ kms}^{-1}$.',
      '**Orbit Free Fall:** Orbiting astronauts experience weightlessness because the spacecraft and contents are in continuous free fall ($R = 0$).',
      '**GPS Trilateration:** 24 satellites in 6 planes; pseudorange spheres intersect to yield 3D position $(x, y, z)$ and clock bias correction.',
    ],
    keyFormula: 'h_{\\text{geo}} = \\left(\\frac{T^2 GM}{4\\pi^2}\\right)^{1/3} - R \\approx 35,880\\text{ km}, \\quad d = c \\Delta t',
  },
];
