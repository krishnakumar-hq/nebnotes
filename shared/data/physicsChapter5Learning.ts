// Grade 11 Physics Chapter 5: Work, Energy & Power Learning Content
// Master CDC Curriculum & 2024 First Edition Textbook Alignment (Curriculum Development Centre, Sanothimi)
// Comprehensive Source Inventory: Pages 103–131 (29 pages verbatim)

export type PhysicsChapter5Module = 'notes' | 'numericals' | 'exercises' | 'important';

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

export const PHYSICS_CHAPTER5_METADATA = {
  chapterNumber: 5,
  chapterTitle: 'Work, Energy & Power',
  curriculumArea: 'Mechanics',
  subjectId: 'g11-sci-physics',
  chapterId: 'g11-phy-c05',
  totalTheorySections: 8,
  totalWorkedExamples: 10,
  totalMcqs: 12,
  totalWrittenQuestions: 26,
  totalProjects: 2,
  totalRevisionConcepts: 5,
};

/* ========================================================================= */
/* MODULE 1: THEORETICAL NOTES & CONCEPT FOUNDATIONS (8 Comprehensive Units)  */
/* ========================================================================= */

export const PHYSICS_CHAPTER5_NOTES: PhysicsSection[] = [
  {
    id: 'sec-5-1',
    sectionNumber: '5.1',
    title: 'Introduction & Physical Concept of Work',
    learningOutcomes: [
      'Distinguish between everyday colloquial work and the rigorous physical definition of work.',
      'Formulate work mathematically as the scalar dot product of force and displacement vectors: $W = \\vec{F} \\cdot \\vec{d} = Fd\\cos\\theta$.',
      'Analyze the physical conditions that yield zero work, positive work, and negative work.',
      'State the SI unit, gravitational units, and dimensional formula of work.',
    ],
    summary: 'Work in physics requires an applied force acting over a displacement with a non-zero component along the direction of the force.',
    visualId: 'visual-work-concept',
    content: `### Historical Background & Development

The concept of work was introduced into mechanics in 1826 by the French mathematician and engineer **Gaspard-Gustave Coriolis (1792–1843)**, who described it in terms of "weight lifted through a height" in connection with early steam engines pumping water from flooded mines. Coriolis coined the statement "work is force times path" and established the fundamental relationship between mechanical work and kinetic energy change.

The term **energy** is derived from the ancient Greek word *\\text{energeia}* (activity), first appearing in Aristotle's philosophical writings in the 4th century BCE. Gottfried Wilhelm Leibniz introduced the concept of *vis viva* (living force, $mv^2$). In 1802 and 1807, the British polymath **Thomas Young (1773–1829)** modernized the concept by adopting the word "energy" in its current physical sense. Coriolis later defined the modern factor $\\frac{1}{2}mv^2$ for kinetic energy in 1829, while William Rankine introduced the term potential energy in 1853.

### Observational Tasks & Everyday vs. Physical Work

Consider the following common observations from daily life:
- A security guard standing still at an entrance gate for an eight-hour shift.
- A farmer digging or ploughing a field with a tractor or oxen.
- Porters carrying heavy luggage on their backs along a level platform.
- A person holding a bucket of water stationary or walking forward horizontally with it.

In common parlance, all these tasks are described as "hard work" because they cause muscular fatigue and expend biological metabolic energy. However, in Newtonian mechanics, **work** has a strict mathematical definition.

**Work:** Work is defined as the product of the component of the force acting upon a system in the direction of displacement and the magnitude of that displacement.

Mathematically, for a constant force $\\vec{F}$ producing a linear displacement $\\vec{d}$:
$$W = \\vec{F} \\cdot \\vec{d} = F d \\cos\\theta$$

where:
- $F$ is the magnitude of the applied force ($N$).
- $d$ is the magnitude of the displacement ($m$).
- $\\theta$ is the angle between the applied force vector $\\vec{F}$ and the displacement vector $\\vec{d}$.

### Conditions for Zero Physical Work ($W = 0$)

According to $W = Fd\\cos\\theta$, mechanical work is identically zero under three distinct physical conditions:

1. **Zero Displacement ($d = 0$):** If an applied force produces no displacement of its point of application, no mechanical work is done ($W = 0$).
   - A security guard standing at a gate all day does zero mechanical work on the ground ($d = 0$).
   - A person pushing against a rigid concrete wall does zero physical work on the wall, no matter how exhausted they become.
   - The force of static friction exerted by a surface on a stationary object does zero work because the relative displacement is zero.

2. **Perpendicular Force and Displacement ($\\theta = 90^\\circ$, $\\cos 90^\\circ = 0$):** If the force acts at right angles to the direction of motion, work done is zero.
   - **Coolie carrying a load horizontally:** A person carrying a load on their head while walking horizontally along a level railway platform exerts an upward supporting contact force $\\vec{F}_N$ against gravity. The displacement $\\vec{d}$ is horizontal, so $\\theta = 90^\\circ$ and $W = Fd\\cos 90^\\circ = 0$.
   - **Centripetal force in circular motion:** When a satellite orbits Earth in a circular path or a stone is whirled in a horizontal circle, the centripetal force is directed radially inward toward the centre, while instantaneous displacement is tangential. Thus $\\theta = 90^\\circ$ and $W = 0$. Centripetal forces change the direction of velocity but do no work and never alter the kinetic energy.
   - **Tension in a simple pendulum string:** The tension $\\vec{T}$ acts along the suspension string toward the pivot, perpendicular to the circular arc trajectory of the bob at every instant, doing zero work.

3. **Zero Applied Force ($F = 0$):** A body coasting at constant velocity on a frictionless horizontal plane under Newton's first law undergoes displacement with zero net force, performing zero work.

### Positive and Negative Work

- **Positive Work ($0^\\circ \\le \\theta < 90^\\circ$):** When the force has a component in the direction of motion, $\\cos\\theta > 0$, so work done is positive. For instance, when a porter carries a suitcase vertically up a flight of stairs, the upward muscular force and upward displacement are parallel ($\\theta = 0^\\circ$), so positive work $W = +mgh$ is done against gravity.
- **Negative Work ($90^\\circ < \\theta \\le 180^\\circ$):** When the force opposes the direction of displacement, $\\cos\\theta < 0$, so work done is negative. Kinetic friction acting on a skidding box acts opposite to displacement ($\\theta = 180^\\circ$), performing negative work $W_f = -f_k d$, dissipating mechanical energy into thermal energy.

### Units and Dimensions of Work

**Joule:** The SI unit of work is the **joule (J)**, named in honour of English physicist James Prescott Joule. One joule is defined as the work done when a constant force of one newton displaces its point of application through a distance of one metre in the direction of the force:
$$1\\text{ J} = 1\\text{ N} \\times 1\\text{ m} = 1\\text{ kg}\\cdot\\text{m}^2\\cdot\\text{s}^{-2}$$

**Gravitational Units:** In the gravitational system, the unit of work is the **kilogram-force metre (kgf\\cdot m)** or kilogram-weight metre (kg wt m):
$$1\\text{ kgf}\\cdot\\text{m} = 9.8\\text{ N} \\times 1\\text{ m} = 9.8\\text{ J}$$

**Dimensions:** The dimensional formula of work is obtained from $[W] = [F] \\times [d] = [MLT^{-2}] \\times [L] = [ML^2T^{-2}]$. Work is a scalar quantity.`,
  },
  {
    id: 'sec-5-2',
    sectionNumber: '5.2',
    title: 'Work Done by a Constant Force',
    learningOutcomes: [
      'Derive the mathematical expression for work done when a constant force acts at an arbitrary angle to displacement.',
      'Resolve the applied force into rectangular components along and perpendicular to the direction of motion.',
      'Demonstrate how the normal contact force and perpendicular components affect horizontal traction.',
    ],
    summary: 'A constant force pulling an object at an angle $\\theta$ performs work solely through its parallel component $F\\cos\\theta$, while the perpendicular component $F\\sin\\theta$ adjusts the normal reaction.',
    visualId: 'visual-constant-force-angle',
    content: `### Mathematical Derivation of Constant-Force Work

Consider an object of mass $m$ situated on a flat horizontal floor. Suppose a constant pulling force $\\vec{F}$ is applied to the object by means of an inclined rope making an angle $\\theta$ with the horizontal floor, causing the object to move through a horizontal displacement $\\vec{d}$.

Resolve the applied force vector $\\vec{F}$ into two mutually perpendicular components:
1. **Parallel component ($F_x = F\\cos\\theta$):** Directed along the horizontal displacement. This is the effective driving component that produces motion along the surface.
2. **Perpendicular component ($F_y = F\\sin\\theta$):** Directed vertically upwards, perpendicular to the displacement.

Because the object undergoes no vertical displacement ($d_y = 0$), the perpendicular component $F_y = F\\sin\\theta$ does zero work:
$$W_y = F\\sin\\theta \\times d \\times \\cos 90^\\circ = 0$$

The total mechanical work is performed solely by the parallel component:
$$W = (F\\cos\\theta) \\cdot d = F d \\cos\\theta$$

### Everyday Engineering Examples
- **Pushing a stalled vehicle:** When people push a stalled car straight from behind, the applied force $\\vec{F}$ is parallel to displacement ($\\theta = 0^\\circ$, $\\cos 0^\\circ = 1$), yielding maximal mechanical work $W = Fd$.
- **Rearranging classroom desks:** When dragging or pushing desks across a floor, the force is typically applied at an angle $\\theta$ to the horizontal. Only $F\\cos\\theta$ moves the desk forward; the upward vertical component $F\\sin\\theta$ reduces the effective normal reaction ($R = mg - F\\sin\\theta$), thereby decreasing kinetic friction.`,
  },
  {
    id: 'sec-5-3',
    sectionNumber: '5.3',
    title: 'Work Done by a Variable Force',
    learningOutcomes: [
      'Define a variable force and differentiate between analytical line-integral evaluation and graphical integration.',
      'Calculate the work done by variable spring forces using Hooke\'s Law: $F(x) = -kx$.',
      'Interpret the physical area beneath a force-displacement graph as mechanical work.',
      'Distinguish conceptually between work done on a body and work done by a body.',
    ],
    summary: 'When a force varies in magnitude or direction along a path, total work is evaluated by integrating elementary work increments $dW = \\vec{F} \\cdot d\\vec{s}$ or computing the area beneath the force-displacement curve.',
    visualId: 'visual-variable-force-spring',
    content: `### The Nature of Variable Forces

In real physical systems, forces rarely remain constant in magnitude and direction throughout motion. Common examples of variable forces include:
- **Spring forces:** The restoring force exerted by an extended or compressed helical spring varies linearly with displacement from equilibrium according to Hooke's Law: $F(x) = -kx$.
- **Gravitational forces:** The gravitational attraction between celestial bodies varies inversely with the square of distance: $F(r) = -G\\frac{Mm}{r^2}$.
- **Electrostatic forces:** Coulombic attraction or repulsion between charges varies as $F(r) = \\frac{1}{4\\pi\\varepsilon_0}\\frac{q_1 q_2}{r^2}$.
- **Traction on curved paths:** Pushing a wheelbarrow along a winding hilly path involves continuously varying magnitudes and angles of applied force.

### Analytical Method: Line Integral of Force

Consider a particle moving along an arbitrary curved path from initial point $A$ to final point $B$ under the action of a variable force $\\vec{F}$. Let $d\\vec{s}$ be an infinitesimal displacement vector along the trajectory.

Over this infinitesimal displacement, the force $\\vec{F}$ may be treated as effectively constant. The infinitesimal work increment $dW$ done by the force is:
$$dW = \\vec{F} \\cdot d\\vec{s} = F \\cos\\theta \\, ds$$

where $\\theta$ is the instantaneous angle between $\\vec{F}$ and $d\\vec{s}$. The total work done in moving from $A$ to $B$ is the definite line integral:
$$W = \\int_{A}^{B} \\vec{F} \\cdot d\\vec{s} = \\int_{A}^{B} (F\\cos\\theta) \\, ds$$

For one-dimensional motion along the x-axis, where $\\vec{F} = F(x)\\hat{i}$ and $d\\vec{s} = dx\\hat{i}$:
$$W = \\int_{x_i}^{x_f} F(x) \\, dx$$

### Graphical Method: Area Under the Force-Displacement Curve

When the force $F(x)$ is plotted against position $x$ on a Cartesian coordinate plane:
1. Divide the total displacement interval from initial position $x_i$ to final position $x_f$ into a large number of very small increments $\\Delta x_1, \\Delta x_2, \\dots, \\Delta x_n$.
2. For each narrow vertical strip, the force is approximately constant. The elementary work done over the $i$-th strip is the area of that rectangle:
   $$\\Delta W_i = F_i \\Delta x_i = \\Delta A_i$$
3. The total work is the sum of all elementary rectangular areas:
   $$W \\approx \\sum_{i=1}^{n} F_i \\Delta x_i$$
4. In the continuum limit as $\\Delta x \\to 0$ ($n \\to \\infty$):
   $$W = \\lim_{\\Delta x \\to 0} \\sum_{x_i}^{x_f} F(x) \\Delta x = \\int_{x_i}^{x_f} F(x) \\, dx$$

**Key Principle:** The total work done by any force (constant or variable) between two positions equals the area under the force-displacement curve bounded by the x-axis and the ordinate lines at $x_i$ and $x_f$. Area lying above the displacement axis represents positive work; area lying below represents negative work.

### Work Done On a Body vs. Work Done By a Body

- **Work done on a body:** Represents mechanical energy transferred into the body by an external agent. It results in an increase in the body's internal, kinetic, or potential energy and is defined with a positive sign ($W > 0$).
- **Work done by a body:** Represents mechanical energy transferred out of the body to its surroundings. It results in a decrease in the body's stored energy and corresponds to negative work on the system ($W < 0$).`,
  },
  {
    id: 'sec-5-4',
    sectionNumber: '5.4',
    title: 'Power and Rate of Energy Transfer',
    learningOutcomes: [
      'Define power as the time rate of doing work or transferring energy.',
      'Derive the instantaneous relationship between power, applied force, and instantaneous velocity: $P = \\vec{F} \\cdot \\vec{v}$.',
      'Distinguish between average power and instantaneous power.',
      'Convert flexibly between the SI unit (watt), kilowatt, and imperial horsepower (HP).',
    ],
    summary: 'Power measures how rapidly work is done or energy is transformed. Instantaneous power is given by the scalar product of force and velocity vectors.',
    visualId: 'visual-power-vehicle',
    content: `### Physical Meaning of Power

Two machines or athletes may perform the exact same total amount of mechanical work (such as lifting a $100\\text{ kg}$ weight through $2\\text{ m}$), but the machine that accomplishes the task in 2 seconds is far more powerful than the machine that takes 20 seconds. Work measures the cumulative energy transferred, while **power** measures the temporal rate of that transfer.

**Power:** Power is defined as the rate at which work is done or energy is transferred over time.

### Average Power vs. Instantaneous Power

- **Average Power ($P_{\\text{avg}}$):** If an amount of work $\\Delta W$ is performed over a finite time interval $\\Delta t$, the average power delivered is:
  $$P_{\\text{avg}} = \\frac{\\Delta W}{\\Delta t}$$
- **Instantaneous Power ($P$):** The limiting value of average power as the time interval approaches zero:
  $$P = \\lim_{\\Delta t \\to 0} \\frac{\\Delta W}{\\Delta t} = \\frac{dW}{dt}$$

### Power in Terms of Force and Velocity

Substituting the infinitesimal work definition $dW = \\vec{F} \\cdot d\\vec{s}$ into the instantaneous power formula:
$$P = \\frac{\\vec{F} \\cdot d\\vec{s}}{dt} = \\vec{F} \\cdot \\left(\\frac{d\\vec{s}}{dt}\\right) = \\vec{F} \\cdot \\vec{v}$$

Expanding the scalar dot product:
$$P = F v \\cos\\theta$$

where:
- $F$ is the magnitude of the applied driving force ($N$).
- $v$ is the instantaneous speed ($ms^{-1}$).
- $\\theta$ is the angle between force vector $\\vec{F}$ and velocity vector $\\vec{v}$.

When the driving force is parallel to velocity ($\\theta = 0^\\circ$), $P = Fv$. This equation demonstrates that to maintain a constant forward speed against resistive drag and rolling friction ($F_{\\text{res}}$), an engine must supply continuous power $P = F_{\\text{res}} v$.

### Units and Conversions

**Watt:** The SI unit of power is the **watt (W)**, named after Scottish engineer James Watt (1736–1819). One watt represents one joule of work performed per second:
$$1\\text{ W} = 1\\text{ J}\\cdot\\text{s}^{-1} = 1\\text{ kg}\\cdot\\text{m}^2\\cdot\\text{s}^{-3}$$

- Multiples: $1\\text{ kilowatt (kW)} = 10^3\\text{ W}$, $1\\text{ megawatt (MW)} = 10^6\\text{ W}$.
- **Horsepower (HP):** An imperial engineering unit originally established by James Watt to compare steam engines to draft horses:
  $$1\\text{ HP} = 746\\text{ W} \\approx 0.746\\text{ kW}$$
- **Electrical Power:** In electrical circuits, power is the product of potential difference $V$ and current $I$: $P = V I = I^2 R = \\frac{V^2}{R}$.`,
  },
  {
    id: 'sec-5-5',
    sectionNumber: '5.5',
    title: 'Energy, Kinetic Energy & Work-Energy Theorem',
    learningOutcomes: [
      'Define energy as the capacity to perform mechanical work and categorize mechanical vs. non-mechanical forms.',
      'Derive the kinetic energy equation $K = \\frac{1}{2}mv^2$ from the third equation of kinematics.',
      'Prove the Work-Energy Theorem rigorously: $W_{\\text{net}} = \\Delta K = K_f - K_i$.',
      'Derive the exact relationship between kinetic energy and linear momentum: $E = \\frac{p^2}{2m}$.',
    ],
    summary: 'Kinetic energy represents energy possessed by virtue of motion. The net work done by all forces on a particle equals the net change in its kinetic energy.',
    visualId: 'visual-kinetic-energy-derivation',
    content: `### Physical Definition and Forms of Energy

**Energy:** Energy is defined as the capacity or capability of an object or physical system to do work.

When a system does work on its surroundings, its energy decreases by an amount equal to the work done. Conversely, when external forces do work on a system, the system gains an equivalent amount of energy. Energy is a scalar quantity with the same SI unit (joule) and dimensions ($[ML^2T^{-2}]$) as work.

Broadly, energy is categorized into:
- **Mechanical Energy:** Associated directly with position, configuration, or macroscopic motion (Kinetic Energy and Potential Energy).
- **Non-Mechanical Energy:** Thermal energy (microscopic molecular vibration), chemical energy (molecular bonds), electrical energy, nuclear energy, and electromagnetic radiant energy.

### Kinetic Energy and Classical Derivation

**Kinetic energy:** Kinetic energy is the energy possessed by a body due to its state of motion.

Consider a rigid body of mass $m$ initially at rest ($u = 0$) on a frictionless horizontal plane. Suppose a constant horizontal net force $F$ acts on the body over a displacement $s$, accelerating it uniformly to a final speed $v$.

From the third equation of kinematics under constant acceleration $a$:
$$v^2 = u^2 + 2as$$

Since the body starts from rest ($u = 0$):
$$v^2 = 2as \\implies as = \\frac{v^2}{2}$$

From Newton's second law, the force is $F = ma$. The mechanical work done on the body by the force is:
$$W = F \\cdot s = (ma) s = m (as) = m \\left(\\frac{v^2}{2}\\right) = \\frac{1}{2}mv^2$$

This work done goes entirely into increasing the motion energy of the body, termed its kinetic energy:
$$K.E = \\frac{1}{2}mv^2$$

Because mass $m > 0$ and $v^2 \\ge 0$, kinetic energy in classical mechanics is **strictly positive** and can never be negative.

### The Work-Energy Theorem

**Work-Energy theorem:** The net work done by the resultant force acting on a particle is equal to the change in the kinetic energy of the particle.

**Rigorous Proof:**
Consider a body of mass $m$ moving with an initial velocity $u$. A net constant force $F$ acts on it along its line of motion over a displacement $s$, changing its velocity to $v$.

From kinematics:
$$v^2 = u^2 + 2as \\implies v^2 - u^2 = 2as \\implies as = \\frac{v^2 - u^2}{2}$$

The net work done by the resultant force is:
$$W_{\\text{net}} = F \\cdot s = (ma)s = m(as) = m \\left(\\frac{v^2 - u^2}{2}\\right)$$
$$W_{\\text{net}} = \\frac{1}{2}mv^2 - \\frac{1}{2}mu^2 = K_f - K_i = \\Delta K$$

Rearranging:
$$K_f = K_i + W_{\\text{net}}$$

This theorem is universally valid:
- If $W_{\\text{net}} > 0$, the body's kinetic energy increases ($K_f > K_i$).
- If $W_{\\text{net}} < 0$ (e.g. friction or braking), kinetic energy decreases ($K_f < K_i$).
- If $W_{\\text{net}} = 0$, kinetic energy remains constant ($K_f = K_i$).

### Relationship Between Kinetic Energy and Linear Momentum

Linear momentum has magnitude $p = mv \\implies v = \\frac{p}{m}$. Substituting into kinetic energy:
$$E = \\frac{1}{2}mv^2 = \\frac{1}{2}m\\left(\\frac{p}{m}\\right)^2 = \\frac{p^2}{2m}$$

Inverting for momentum:
$$p = \\sqrt{2mE}$$

**Physical Insights:**
1. **Equal Momentum ($p_1 = p_2$):** $\\frac{E_1}{E_2} = \\frac{m_2}{m_1} \\implies E \\propto \\frac{1}{m}$. For two bodies having identical momentum, the lighter body possesses greater kinetic energy. For example, when a rifle fires a bullet, the rifle and bullet experience equal and opposite momentum recoil, but the light bullet carries almost all the kinetic energy.
2. **Equal Kinetic Energy ($E_1 = E_2$):** $\\frac{p_1}{p_2} = \\sqrt{\\frac{m_1}{m_2}} \\implies p \\propto \\sqrt{m}$. For two bodies possessing equal kinetic energy, the heavier body possesses greater linear momentum.`,
  },
  {
    id: 'sec-5-6',
    sectionNumber: '5.6',
    title: 'Potential Energy & Energy Transformations',
    learningOutcomes: [
      'Define potential energy as stored energy arising from spatial position or internal configuration.',
      'Derive the gravitational potential energy equation $U = mgh$ relative to an arbitrary reference datum.',
      'Explain elastic potential energy stored in deformed springs and bows.',
      'Analyze the continuous transformation between kinetic and potential energy in a harmonic oscillator.',
    ],
    summary: 'Potential energy represents configuration energy stored against conservative forces. Total mechanical energy is the sum of kinetic and potential energies: $E = K + U$.',
    visualId: 'visual-potential-energy-oscillator',
    content: `### Physical Concept of Potential Energy

**Potential energy:** Potential energy (P.E.) is defined as the energy stored in an object or system due to its position relative to other objects or due to its internal configuration.

Unlike kinetic energy, which is a property of a single moving body, potential energy is fundamentally a property of an interacting system (such as the Earth-mass gravitational system, or a stretched molecular lattice).

### Gravitational Potential Energy ($U = mgh$)

Consider a body of mass $m$ lying at ground level (chosen as reference datum $h = 0$, where $U_0 = 0$). To lift the body slowly at constant speed through a vertical height $h$ without acceleration, an external lifting force equal and opposite to gravity must be applied:
$$F_{\\text{ext}} = mg$$

The work done by this external force against gravity is:
$$W_{\\text{ext}} = F_{\\text{ext}} \\cdot h = mgh$$

By the work-energy principle for conservative fields, this work is stored as gravitational potential energy:
$$U = mgh$$

**Important Principle:** Gravitational potential energy is always defined relative to a reference level. While the potential energy $U$ at a single point depends on the arbitrary choice of reference height ($h = 0$), the difference in potential energy $\\Delta U = mg(h_2 - h_1)$ between two points is physically absolute and independent of the reference origin.

### Forms of Potential Energy
1. **Elastic Potential Energy:** Energy stored in a deformed elastic medium (such as a compressed spring, stretched rubber band, or bent archer's bow). When a spring of stiffness $k$ is displaced by distance $x$, the stored elastic potential energy is $U_s = \\frac{1}{2}kx^2$.
2. **Chemical Potential Energy:** Energy stored in chemical bonds, such as in hydrocarbon fuels or electrochemical battery cells.
3. **Electrostatic Potential Energy:** Energy stored in a configuration of stationary charges separated in an electric field.

### Mechanical Energy Sum & The Harmonic Oscillator Curves

The total mechanical energy $E$ of a conservative system is:
$$E = K + U = \\text{constant}$$

When an object oscillates (such as a mass on a spring between displacement limits $-A$ and $+A$):
- At maximum displacement ($x = \\pm A$): The body instantaneously comes to rest ($v = 0$), so kinetic energy is zero ($K = 0$) and potential energy is maximal: $U_{\\max} = \\frac{1}{2}kA^2 = E$.
- At the equilibrium position ($x = 0$): Potential energy is zero ($U = 0$), and kinetic energy reaches its maximum value: $K_{\\max} = \\frac{1}{2}mv_{\\max}^2 = E$.
- At any intermediate position: Energy is partitioned between kinetic and potential forms such that their instantaneous sum remains constant:
  $$\\frac{1}{2}mv^2 + \\frac{1}{2}kx^2 = \\frac{1}{2}kA^2 = E$$`,
  },
  {
    id: 'sec-5-7',
    sectionNumber: '5.7',
    title: 'Principle of Conservation of Energy & Free Fall Proof',
    learningOutcomes: [
      'State the universal Principle of Conservation of Energy and explain its empirical foundations.',
      'Prove mathematically that the total mechanical energy of an isolated freely falling body is identical at all points.',
      'Analyze energy interchanges in a simple pendulum between extreme and equilibrium positions.',
      'Formulate real-world energy accounting when non-conservative friction dissipates mechanical energy.',
    ],
    summary: 'Energy can neither be created nor destroyed, only transformed. Under conservative gravity, the sum $K + U$ of a freely falling body is constant throughout its descent.',
    visualId: 'visual-conservation-freefall',
    content: `### The Universal Principle of Conservation of Energy

**Principle of conservation of energy:** Energy can neither be created nor destroyed; it can only be transformed from one form into another. The total energy of an isolated system remains constant.

This law is an empirical principle of universal validity that has withstood every experimental test across classical mechanics, electromagnetism, thermodynamics, quantum physics, and nuclear physics.

### Step-by-Step Proof of Mechanical Energy Conservation in Free Fall

Consider a body of mass $m$ released from rest ($u_A = 0$) at an initial height $h$ above the ground at Point $A$. Let it fall freely under gravity (neglecting air resistance). We evaluate total mechanical energy $E = K + U$ at three distinct points:

` + `
1. **At initial release Point $A$ (height $h$, velocity $u_A = 0$):**
   - Kinetic energy: $K_A = \\frac{1}{2}m u_A^2 = \\frac{1}{2}m(0)^2 = 0$
   - Potential energy: $U_A = mgh$
   - Total mechanical energy at $A$:
     $$E_A = K_A + U_A = 0 + mgh = mgh \\quad \\text{--- (1)}$$

2. **At intermediate Point $B$ (after falling a distance $x$, at height $h - x$ above ground):**
   - Let $v_B$ be the velocity at $B$. From $v^2 = u^2 + 2gx$ with $u = 0$:
     $$v_B^2 = 2gx$$
   - Kinetic energy: $K_B = \\frac{1}{2}m v_B^2 = \\frac{1}{2}m(2gx) = mgx$
   - Potential energy (at height $h - x$ above ground): $U_B = mg(h - x) = mgh - mgx$
   - Total mechanical energy at $B$:
     $$E_B = K_B + U_B = mgx + (mgh - mgx) = mgh \\quad \\text{--- (2)}$$

3. **At ground impact Point $C$ (at height $h = 0$, having fallen the full distance $h$):**
   - Let $v_C$ be the velocity just before striking the ground. From $v^2 = u^2 + 2gh$ with $u = 0$:
     $$v_C^2 = 2gh$$
   - Kinetic energy: $K_C = \\frac{1}{2}m v_C^2 = \\frac{1}{2}m(2gh) = mgh$
   - Potential energy (at ground level): $U_C = mg(0) = 0$
   - Total mechanical energy at $C$:
     $$E_C = K_C + U_C = mgh + 0 = mgh \\quad \\text{--- (3)}$$

Comparing equations (1), (2), and (3):
$$E_A = E_B = E_C = mgh = \\text{constant}$$

As the body descends, potential energy continuously transforms into kinetic energy, while their sum remains invariant.

### Energy Transformation in a Simple Pendulum

In an ideal simple pendulum (neglecting air damping and hinge friction):
- At extreme points $A$ and $B$: The bob momentarily stops ($v = 0$), so kinetic energy is zero ($K = 0$). Its height is maximum ($h$), so all energy is gravitational potential energy ($E = mgh$).
- At lowest equilibrium point $O$: The bob reaches minimum height ($h = 0$, $U = 0$) and maximum speed ($v = \\sqrt{2gh}$), so all energy is kinetic ($E = \\frac{1}{2}mv^2$).
- At intermediate points $C$: The total mechanical energy is partially kinetic and partially potential ($E = \\frac{1}{2}mv_C^2 + mgh_C = mgh$).`,
  },
  {
    id: 'sec-5-8',
    sectionNumber: '5.8',
    title: 'Conservative Forces, Friction & Collisions',
    learningOutcomes: [
      'Differentiate systematically between conservative and non-conservative forces.',
      'Formulate the modified work-energy relationship incorporating friction work: $E_f = E_i + W_f$.',
      'Classify physical collisions as elastic, inelastic, or perfectly inelastic using the coefficient of restitution.',
      'Derive the 1D elastic collision velocity equations and analyze special mass-ratio cases.',
    ],
    summary: 'Conservative forces conserve mechanical energy over closed paths, whereas non-conservative forces dissipate energy into heat. Collisions conserve linear momentum, with kinetic energy conserved exclusively in elastic collisions.',
    visualId: 'visual-collisions-1d',
    content: `### Conservative vs. Non-Conservative Forces

**Conservative force:** A force under whose action total mechanical energy is conserved, and whose work done between any two points is strictly independent of the path taken.

**Non-conservative force:** A force under whose action mechanical energy is not conserved, with work done depending on the specific path traversed.

#### Comparative Properties:
| Property | Conservative Forces | Non-Conservative Forces |
| :--- | :--- | :--- |
| **Path Dependence** | Independent of path taken; depends only on initial and final positions. | Strictly dependent on path taken; work is greater along longer paths. |
| **Closed Path Work** | $\\oint \\vec{F} \\cdot d\\vec{s} = 0$ | $\\oint \\vec{F} \\cdot d\\vec{s} \\ne 0$ (typically negative). |
| **Energy Nature** | Completely recoverable; potential energy can be defined. | Dissipative and retarding; energy is converted into heat, sound, or light. |
| **Examples** | Gravity, electrostatic force, ideal spring restoring force. | Kinetic friction, air resistance, viscous drag, tension. |

### Real-World Energy Accounting with Friction

In real-world mechanical systems where non-conservative friction acts, mechanical energy is dissipated into thermal energy:
$$E_f = E_i + W_f \\implies K_f + U_f = K_i + U_i + W_f$$

Because friction opposes motion ($\\theta = 180^\\circ$), the work done by friction is negative ($W_f < 0$). Thus $E_f < E_i$, reflecting a loss in mechanical energy.

### Physics of Collisions & Coefficient of Restitution

**Collision:** An isolated physical interaction between two or more bodies where relatively large internal impulsive forces act over a brief time interval, altering their velocities.

Collisions do not require actual physical contact: for instance, alpha particles deflected by the electrostatic Coulomb repulsion of a heavy atomic nucleus undergo a collision without touching.

**Coefficient of restitution:** The ratio of the relative speed of separation after collision to the relative speed of approach before collision:
$$e = \\frac{v_2 - v_1}{u_1 - u_2}$$

- **Perfectly Elastic Collision ($e = 1$):** Both linear momentum and kinetic energy are conserved. Examples: collisions between subatomic particles, atomic gas molecules.
- **Inelastic Collision ($0 < e < 1$):** Linear momentum is conserved, but kinetic energy is not conserved. Some kinetic energy is converted into heat, sound, and structural deformation.
- **Perfectly Inelastic Collision ($e = 0$):** The colliding bodies stick together after impact and move with a common velocity ($v_1 = v_2 = V$). The loss in kinetic energy is maximal.

### Derivation of One-Dimensional Elastic Collision

Consider two smooth spheres of masses $m_1$ and $m_2$ moving along a straight line with initial velocities $u_1$ and $u_2$ ($u_1 > u_2$). After a head-on elastic collision, they move with final velocities $v_1$ and $v_2$.

` + `
1. **Conservation of Linear Momentum:**
   $$m_1 u_1 + m_2 u_2 = m_1 v_1 + m_2 v_2$$
   $$m_1 (u_1 - v_1) = m_2 (v_2 - u_2) \\quad \\text{--- (5.21)}$$

2. **Conservation of Kinetic Energy:**
   $$\\frac{1}{2}m_1 u_1^2 + \\frac{1}{2}m_2 u_2^2 = \\frac{1}{2}m_1 v_1^2 + \\frac{1}{2}m_2 v_2^2$$
   $$m_1 (u_1^2 - v_1^2) = m_2 (v_2^2 - u_2^2)$$
   $$m_1 (u_1 - v_1)(u_1 + v_1) = m_2 (v_2 - u_2)(v_2 + u_2) \\quad \\text{--- (5.22)}$$

3. **Relative Velocity Relationship:**
   Dividing equation (5.22) by equation (5.21):
   $$u_1 + v_1 = v_2 + u_2 \\implies u_1 - u_2 = v_2 - v_1 \\quad \\text{--- (5.23)}$$
   *In any one-dimensional elastic collision, the relative speed of approach before collision equals the relative speed of separation after collision ($e = 1$).*

4. **Solving for Final Velocities:**
   From equation (5.23), $v_2 = v_1 + u_1 - u_2$. Substituting into (5.21) and rearranging:
   $$v_1 = \\left(\\frac{m_1 - m_2}{m_1 + m_2}\\right)u_1 + \\left(\\frac{2m_2}{m_1 + m_2}\\right)u_2 \\quad \\text{--- (5.24)}$$

   Similarly, substituting $v_1 = v_2 - (u_1 - u_2)$ yields:
   $$v_2 = \\left(\\frac{2m_1}{m_1 + m_2}\\right)u_1 + \\left(\\frac{m_2 - m_1}{m_1 + m_2}\\right)u_2 \\quad \\text{--- (5.25)}$$

### Special Mass-Ratio Cases
- **Case (i): Equal Masses ($m_1 = m_2 = m$):**
  $$v_1 = u_2, \\quad v_2 = u_1$$
  The bodies simply **interchange their velocities**. If mass 2 was initially stationary ($u_2 = 0$), mass 1 stops dead ($v_1 = 0$) and mass 2 moves off with the full initial velocity of mass 1 ($v_2 = u_1$). This occurs in billiard ball collisions and neutron moderation in nuclear reactors.
- **Case (ii): Light body colliding with massive stationary target ($m_1 \\ll m_2$, $u_2 = 0$):**
  $$v_1 \\approx -u_1, \\quad v_2 \\approx 0$$
  The light body rebounds with its original speed in the opposite direction, while the massive body remains virtually at rest (e.g. a tennis ball bouncing off a brick wall).
- **Case (iii): Massive body colliding with light stationary target ($m_1 \\gg m_2$, $u_2 = 0$):**
  $$v_1 \\approx u_1, \\quad v_2 \\approx 2u_1$$
  The massive body continues forward almost unaffected at $u_1$, while the light target is ejected forward at twice the speed of the impactor ($v_2 = 2u_1$).`,
  },
];

/* ========================================================================= */
/* MODULE 2: SOLVED EXAMPLES & NUMERICALS (10 Comprehensive Solutions)       */
/* ========================================================================= */

export const PHYSICS_CHAPTER5_WORKED_EXAMPLES: PhysicsWorkedExample[] = [
  {
    id: 'ex-5-1',
    title: 'Work Done by an Extended Spring',
    problem: 'A block of mass $3\\text{ kg}$ is attached to a spring with a spring constant of $5\\text{ N/m}$. If it is stretched to a distance of $2\\text{ m}$ from equilibrium, what is the work done by the spring force to return to the equilibrium position for the first time?',
    given: {
      'Mass ($m$)': '3\\text{ kg}',
      'Spring constant ($k$)': '5\\text{ N/m}',
      'Initial position ($x_i$)': '2\\text{ m}',
      'Final position ($x_f$)': '0\\text{ m}',
    },
    required: 'Work done by the spring restoring force ($W$)',
    formula: 'W = \\int_{x_i}^{x_f} F(x)\\,dx = \\int_{x_i}^{x_f} (-kx)\\,dx',
    steps: [
      'The restoring force exerted by the spring at displacement $x$ is $F(x) = -kx$.',
      'Set up the work integral from $x_i = 2\\text{ m}$ to $x_f = 0\\text{ m}$:',
      '$$W = \\int_{2}^{0} (-5x)\\,dx = \\left[ -\\frac{5x^2}{2} \\right]_{2}^{0}$$',
      'Evaluate at the limits:',
      '$$W = -\\frac{5}{2}(0^2 - 2^2) = -\\frac{5}{2}(-4) = +10\\text{ J}$$',
    ],
    result: 'W = 10\\text{ J}',
    explanation: 'As the spring contracts toward equilibrium, the restoring force and the displacement vector act in the same direction, performing positive work (+10 J) and releasing stored elastic potential energy.',
  },
  {
    id: 'ex-5-2',
    title: 'Minimum Horsepower of an Elevator Motor',
    problem: 'An elevator of total mass $500\\text{ kg}$ is to be lifted vertically upwards at a constant velocity of $0.4\\text{ ms}^{-1}$. What should be the minimum horsepower of the motor to be used? (Take $g = 10\\text{ ms}^{-2}$)',
    given: {
      'Elevator mass ($m$)': '500\\text{ kg}',
      'Uniform velocity ($v$)': '0.4\\text{ ms}^{-1}',
      'Gravitational acceleration ($g$)': '10\\text{ ms}^{-2}',
    },
    required: 'Minimum motor power in horsepower ($P$)',
    formula: 'P = F \\cdot v = (mg)v, \\quad P_{\\text{HP}} = \\frac{P_{\\text{watt}}}{746}',
    steps: [
      'Because velocity is constant, acceleration $a = 0$. By Newton\'s first law, upward cable tension equals elevator weight: $F = mg = 500 \\times 10 = 5000\\text{ N}$.',
      'Compute instantaneous power delivered: $P = F v = 5000 \\times 0.4 = 2000\\text{ W}$.',
      'Convert power from watts to horsepower using $1\\text{ HP} = 746\\text{ W}$:',
      '$$P = \\frac{2000}{746} \\approx 2.68\\text{ HP}$$',
    ],
    result: 'P = 2000\\text{ W} = 2.68\\text{ HP}',
    explanation: 'The motor must continuously supply 2000 watts of mechanical power to raise the mass at steady speed, corresponding to 2.68 horsepower.',
  },
  {
    id: 'ex-5-3',
    title: 'Average Stopping Force on a Bullet in Wood',
    problem: 'A bullet has a mass of $2.60\\text{ g}$ and a muzzle velocity of $335\\text{ ms}^{-1}$. It penetrates eight pine boards, each with thickness $0.019\\text{ m}$, before coming to rest. What is the average stopping force exerted by the wood?',
    given: {
      'Bullet mass ($m$)': '2.60\\text{ g} = 2.60 \\times 10^{-3}\\text{ kg}',
      'Initial velocity ($u$)': '335\\text{ ms}^{-1}',
      'Final velocity ($v$)': '0\\text{ ms}^{-1}',
      'Total stopping distance ($s$)': '8 \\times 0.019\\text{ m} = 0.152\\text{ m} = 15.2\\text{ cm}',
    },
    required: 'Average stopping retarding force ($F_{\\text{av}}$)',
    formula: 'W_{\\text{net}} = \\Delta K \\implies -F_{\\text{av}} \\cdot s = 0 - \\frac{1}{2}mu^2',
    steps: [
      'Calculate initial kinetic energy of the bullet: $K_i = \\frac{1}{2}mu^2 = \\frac{1}{2}(2.60 \\times 10^{-3})(335)^2 = 1.30 \\times 10^{-3} \\times 112225 = 145.89\\text{ J}$.',
      'Total penetration depth across 8 pine boards: $s = 8 \\times 0.019 = 0.152\\text{ m}$.',
      'By the Work-Energy Theorem, the work done by the opposing wood resistance equals the loss in kinetic energy: $-F_{\\text{av}} \\cdot s = -K_i$.',
      '$$F_{\\text{av}} = \\frac{K_i}{s} = \\frac{145.8925}{0.152} \\approx 959.8\\text{ N}$$',
    ],
    result: 'F_{\\text{av}} = 959.8\\text{ N}',
    explanation: 'The dense wood fibers exert an average retarding force of nearly 960 newtons over 15.2 cm to absorb the 146 J of ballistic kinetic energy.',
  },
  {
    id: 'ex-5-4',
    title: 'Work and Stopping Distance Under Opposing Force',
    problem: 'An object A moving horizontally with kinetic energy of $800\\text{ J}$ experiences a constant horizontal opposing force of $100\\text{ N}$ while moving from a place X to another place Y, where $XY = 2\\text{ m}$. What is the energy of A at Y? In what further distance will A come to rest if this opposing force continues to act on it?',
    given: {
      'Initial kinetic energy ($K_X$)': '800\\text{ J}',
      'Opposing force ($F$)': '100\\text{ N}',
      'Distance $XY$ ($s_1$)': '2\\text{ m}',
    },
    required: 'Kinetic energy at Y ($K_Y$) and further stopping distance ($s_2$)',
    formula: 'W = F \\cdot s, \\quad K_Y = K_X - W_1, \\quad s_2 = \\frac{K_Y}{F}',
    steps: [
      'Calculate work done by opposing force over distance $XY$: $W_1 = F \\cdot s_1 = 100 \\times 2 = 200\\text{ J}$.',
      'Kinetic energy remaining at position Y: $K_Y = K_X - W_1 = 800 - 200 = 600\\text{ J}$.',
      'To bring the object to rest, the opposing force must perform work equal to the remaining $600\\text{ J}$:',
      '$$W_2 = F \\cdot s_2 \\implies 600 = 100 \\times s_2 \\implies s_2 = \\frac{600}{100} = 6\\text{ m}$$',
    ],
    result: 'K_Y = 600\\text{ J}, \\quad s_2 = 6\\text{ m}',
    explanation: 'Over the first 2 m, 200 J of energy is dissipated. The remaining 600 J carries the body an additional 6 m before coming to a complete stop.',
  },
  {
    id: 'ex-5-5',
    title: 'Work Done on a Particle with Time-Dependent Position',
    problem: 'The position $x$ of a particle of mass $1\\text{ kg}$ moving along the X-axis at time $t$ is given by $x = \\frac{1}{2}t^2\\text{ m}$. Find the work done by the force acting on it in the time interval from $t = 0$ to $t = 3\\text{ s}$.',
    given: {
      'Mass ($m$)': '1\\text{ kg}',
      'Position equation ($x(t)$)': '\\frac{1}{2}t^2\\text{ m}',
      'Time interval': 't = 0\\text{ s to } t = 3\\text{ s}',
    },
    required: 'Total work done ($W$)',
    formula: 'v(t) = \\frac{dx}{dt}, \\quad W = \\Delta K = \\frac{1}{2}m(v_2^2 - v_1^2)',
    steps: [
      'Differentiate position with respect to time to obtain velocity: $v(t) = \\frac{dx}{dt} = \\frac{d}{dt}\\left(\\frac{1}{2}t^2\\right) = t\\text{ ms}^{-1}$.',
      'At initial time $t_1 = 0\\text{ s}$: $v_1 = 0\\text{ ms}^{-1}$.',
      'At final time $t_2 = 3\\text{ s}$: $v_2 = 3\\text{ ms}^{-1}$.',
      'By the Work-Energy Theorem, work done equals the change in kinetic energy:',
      '$$W = \\frac{1}{2}m(v_2^2 - v_1^2) = \\frac{1}{2}(1)(3^2 - 0^2) = \\frac{1}{2} \\times 9 = 4.5\\text{ J}$$',
    ],
    result: 'W = 4.5\\text{ J}',
    explanation: 'The uniform acceleration $a = d^2x/dt^2 = 1\\text{ ms}^{-2}$ delivers a continuous force of $1\\text{ N}$, producing 4.5 J of kinetic energy over 3 seconds.',
  },
  {
    id: 'ex-5-6',
    title: 'Exploding Mass and Kinetic Energy Partition',
    problem: 'A stationary body of 20 units of mass explodes into two parts of 4 units and 16 units. If the kinetic energy of the larger mass is $100\\text{ J}$, find the kinetic energy of the smaller mass.',
    given: {
      'Total mass ($M$)': '20\\text{ units}',
      'Mass 1 ($m_1$, smaller)': '4\\text{ units}',
      'Mass 2 ($m_2$, larger)': '16\\text{ units}',
      'Kinetic energy of larger mass ($E_2$)': '100\\text{ J}',
    },
    required: 'Kinetic energy of smaller mass ($E_1$)',
    formula: 'E = \\frac{p^2}{2m}, \\quad p_1 = p_2 \\implies \\frac{E_1}{E_2} = \\frac{m_2}{m_1}',
    steps: [
      'By conservation of linear momentum for an explosion from rest, $0 = \\vec{p}_1 + \\vec{p}_2 \\implies |\\vec{p}_1| = |\\vec{p}_2| = p$.',
      'Express kinetic energy in terms of momentum: $E_1 = \\frac{p^2}{2m_1}$ and $E_2 = \\frac{p^2}{2m_2}$.',
      'Take the ratio of kinetic energies: $\\frac{E_1}{E_2} = \\frac{m_2}{m_1}$.',
      'Substitute the given masses and larger mass energy:',
      '$$E_1 = \\left(\\frac{m_2}{m_1}\\right) E_2 = \\left(\\frac{16}{4}\\right) \\times 100 = 4 \\times 100 = 400\\text{ J}$$',
    ],
    result: 'E_1 = 400\\text{ J}',
    explanation: 'Because linear momentum is conserved equally, kinetic energy is inversely proportional to mass. The 4-times lighter fragment receives 4-times greater kinetic energy.',
  },
  {
    id: 'ex-5-7',
    title: 'Potential Energy on an Inclined Wedge',
    problem: 'A mass of $10\\text{ kg}$ is taken from the ground for $10\\text{ m}$ uphill on a wedge. The wedge makes an angle of $30^\\circ$ with the ground. Find the potential energy gained by the block. (Take $g = 10\\text{ ms}^{-2}$)',
    given: {
      'Mass ($m$)': '10\\text{ kg}',
      'Incline distance ($L$)': '10\\text{ m}',
      'Incline angle ($\\theta$)': '30^\\circ',
      'Gravitational acceleration ($g$)': '10\\text{ ms}^{-2}',
    },
    required: 'Gravitational potential energy ($U$)',
    formula: 'h = L\\sin\\theta, \\quad U = mgh',
    steps: [
      'Calculate vertical height $h$ attained: $h = L\\sin 30^\\circ = 10 \\times 0.5 = 5\\text{ m}$.',
      'Compute gravitational potential energy relative to ground level:',
      '$$U = mgh = 10 \\times 10 \\times 5 = 500\\text{ J}$$',
      '(Note: Using standard $g = 9.8\\text{ ms}^{-2}$ gives $U = 10 \\times 9.8 \\times 5 = 490\\text{ J}$).',
    ],
    result: 'U = 500\\text{ J} \\text{ (or } 490\\text{ J using } g=9.8\\text{ ms}^{-2})',
    explanation: 'Gravitational potential energy depends strictly on the vertical elevation ($5\\text{ m}$) attained, independent of the inclined path length.',
  },
  {
    id: 'ex-5-8',
    title: 'Maximum Height of a Rolling Ball on an Incline',
    problem: 'A $0.125\\text{ kg}$ steel ball with a kinetic energy of $0.25\\text{ J}$ rolls along a horizontal track. How high up an inclined track will the ball roll if friction is neglected? (Take $g = 9.8\\text{ ms}^{-2}$)',
    given: {
      'Mass ($m$)': '0.125\\text{ kg}',
      'Initial kinetic energy ($K$)': '0.25\\text{ J}',
      'Gravitational acceleration ($g$)': '9.8\\text{ ms}^{-2}',
    },
    required: 'Vertical height reached ($h$)',
    formula: 'E_{\\text{total}} = K + U = \\text{constant} \\implies K_{\\text{bottom}} = U_{\\text{top}} = mgh',
    steps: [
      'At the bottom horizontal track, potential energy is zero, so total energy is $E = 0.25\\text{ J}$.',
      'At the highest point on the incline, the ball momentarily comes to rest ($v = 0$), so all initial kinetic energy is converted into gravitational potential energy:',
      '$$mgh = 0.25$$',
      'Solve for vertical height $h$:',
      '$$h = \\frac{0.25}{m g} = \\frac{0.25}{0.125 \\times 9.8} = \\frac{0.25}{1.225} \\approx 0.204\\text{ m} \\approx 0.20\\text{ m}$$',
    ],
    result: 'h = 0.20\\text{ m} \\text{ (20 cm)}',
    explanation: 'Under conservative gravitational motion without frictional losses, kinetic energy transforms completely into potential energy at the peak height.',
  },
  {
    id: 'ex-5-9',
    title: 'Friction Work on a Roller Coaster Between Hills',
    problem: 'A roller coaster with a mass of $2500\\text{ kg}$ has a speed of $10\\text{ ms}^{-1}$ as it goes over a $13\\text{ m}$ hill. When it reaches the crest of an $8\\text{ m}$ hill, it is moving at $13\\text{ ms}^{-1}$. How much work did friction do on the coaster? (Take $g = 9.8\\text{ ms}^{-2}$)',
    given: {
      'Mass ($m$)': '2500\\text{ kg}',
      'Initial height ($h_i$)': '13\\text{ m}',
      'Initial speed ($v_i$)': '10\\text{ ms}^{-1}',
      'Final height ($h_f$)': '8\\text{ m}',
      'Final speed ($v_f$)': '13\\text{ ms}^{-1}',
    },
    required: 'Work done by friction ($W_f$)',
    formula: 'K_f + U_f = K_i + U_i + W_f \\implies W_f = (K_f + U_f) - (K_i + U_i)',
    steps: [
      'Calculate initial mechanical energy at the crest of the first hill ($13\\text{ m}$):',
      '$$E_i = \\frac{1}{2}m v_i^2 + mgh_i = \\frac{1}{2}(2500)(10)^2 + 2500(9.8)(13) = 125,000 + 318,500 = 443,500\\text{ J}$$',
      'Calculate final mechanical energy at the crest of the second hill ($8\\text{ m}$):',
      '$$E_f = \\frac{1}{2}m v_f^2 + mgh_f = \\frac{1}{2}(2500)(13)^2 + 2500(9.8)(8) = 211,250 + 196,000 = 407,250\\text{ J}$$',
      'Work done by friction is the change in total mechanical energy:',
      '$$W_f = E_f - E_i = 407,250 - 443,500 = -36,250\\text{ J}$$',
    ],
    result: 'W_f = -36,250\\text{ J}',
    explanation: 'The negative sign indicates that friction performed negative work on the roller coaster, converting 36.25 kJ of mechanical energy into heat and sound.',
  },
  {
    id: 'ex-5-10',
    title: 'Work and Kinetic Energy Under Applied Force and Table Friction',
    problem: 'A body of mass $2\\text{ kg}$ initially at rest moves under the action of an applied horizontal force of $7\\text{ N}$ on a table with coefficient of kinetic friction $\\mu_k = 0.1$. Compute: (a) Work done by applied force in $10\\text{ s}$, (b) Work done by friction in $10\\text{ s}$, (c) Work done by net force in $10\\text{ s}$, and (d) Change in kinetic energy in $10\\text{ s}$. (Take $g = 9.8\\text{ ms}^{-2}$)',
    given: {
      'Mass ($m$)': '2\\text{ kg}',
      'Applied force ($F$)': '7\\text{ N}',
      'Coefficient of kinetic friction ($\\mu_k$)': '0.1',
      'Time interval ($t$)': '10\\text{ s}',
      'Initial velocity ($u$)': '0\\text{ ms}^{-1}',
    },
    required: '(a) $W_F$, (b) $W_f$, (c) $W_{\\text{net}}$, and (d) $\\Delta K$',
    formula: 'f_k = \\mu_k mg, \\quad a = \\frac{F - f_k}{m}, \\quad s = \\frac{1}{2}at^2, \\quad W = F s',
    steps: [
      'Calculate kinetic friction force: $f_k = \\mu_k mg = 0.1 \\times 2 \\times 9.8 = 1.96\\text{ N}$.',
      'Net accelerating force: $F_{\\text{net}} = F - f_k = 7 - 1.96 = 5.04\\text{ N}$.',
      'Acceleration of the body: $a = \\frac{F_{\\text{net}}}{m} = \\frac{5.04}{2} = 2.52\\text{ ms}^{-2}$.',
      'Distance traversed in $10\\text{ s}$: $s = ut + \\frac{1}{2}at^2 = 0 + \\frac{1}{2}(2.52)(10)^2 = 126\\text{ m}$.',
      'Part (a) Work done by applied force: $W_F = F \\times s = 7 \\times 126 = 882\\text{ J}$.',
      'Part (b) Work done by friction: $W_f = -f_k \\times s = -1.96 \\times 126 = -246.96\\text{ J} \\approx -247\\text{ J}$.',
      'Part (c) Work done by net force: $W_{\\text{net}} = F_{\\text{net}} \\times s = 5.04 \\times 126 = 635.04\\text{ J} \\approx 635\\text{ J}$.',
      'Part (d) Final speed: $v = u + at = 0 + (2.52 \\times 10) = 25.2\\text{ ms}^{-1}$.',
      'Change in kinetic energy: $\\Delta K = \\frac{1}{2}mv^2 - 0 = \\frac{1}{2}(2)(25.2)^2 = 635.04\\text{ J} \\approx 635\\text{ J}$.',
    ],
    result: '(a) 882 J, \\quad (b) -247 J, \\quad (c) 635 J, \\quad (d) 635 J',
    explanation: 'The work done by the net force ($635\\text{ J}$) exactly equals the gain in kinetic energy ($635\\text{ J}$), rigorously confirming the Work-Energy Theorem in the presence of friction ($882 - 247 = 635\\text{ J}$).',
  },
];

/* ========================================================================= */
/* MODULE 3: SECTION A — 12 INTERACTIVE MCQS (Exact CDC 2024 Inventory)      */
/* ========================================================================= */

export const PHYSICS_CHAPTER5_MCQS: PhysicsMcq[] = [
  {
    id: 'mcq-5-1',
    questionNumber: 1,
    question: 'A ball of mass $m$ collides normally with a wall at speed $u$ and rebounds with the same speed. What is the change in the momentum of the ball?',
    choices: [
      '$2mu$',
      'zero',
      '$mv^2$',
      '$\\frac{1}{2}mv^2$',
    ],
    correctIndex: 0,
    explanation: 'Taking the rebound direction away from the wall as positive, initial momentum is $p_i = -mu$ and final momentum is $p_f = +mu$. The change in momentum is $\\Delta p = p_f - p_i = mu - (-mu) = 2mu$. (Note: Option b in the textbook has a minor typo printed as "ero" for "zero").',
    ruleCitation: 'Impulse-Momentum Principle: Change in linear momentum during a 1D elastic rebound equals final minus initial signed vector momentum.',
  },
  {
    id: 'mcq-5-2',
    questionNumber: 2,
    question: 'A man hanging a water-full bucket of $5\\text{ kg}$ mass on his hand follows a $50\\text{ m}$ level road. What is the work done by him?',
    choices: [
      '250 joule',
      '10 joule',
      '0 joule',
      '5 joule',
    ],
    correctIndex: 2,
    explanation: 'The upward supporting force exerted by the hand is vertical, while the displacement is along the horizontal level road. Because $\\theta = 90^\\circ$, the work done is $W = Fd\\cos 90^\\circ = 0\\text{ joule}$.',
    ruleCitation: 'Zero Work Condition: When applied force is perpendicular to displacement ($\\theta = 90^\\circ$), $\\cos 90^\\circ = 0$, yielding zero mechanical work.',
  },
  {
    id: 'mcq-5-3',
    questionNumber: 3,
    question: 'The power of a water pump is $2\\text{ kW}$. How much amount of water can it raise to a height of $10\\text{ m}$ in $1\\text{ minute}$? (Take $g = 10\\text{ ms}^{-2}$)',
    choices: [
      '1000 liters',
      '100 liters',
      '1200 liters',
      '2000 liters',
    ],
    correctIndex: 2,
    explanation: 'Total work done in $1\\text{ minute}$ ($60\\text{ s}$) is $W = P \\times t = 2000\\text{ W} \\times 60\\text{ s} = 120,000\\text{ J}$. Setting $W = mgh \\implies m = \\frac{120,000}{10 \\times 10} = 1200\\text{ kg}$. Since $1\\text{ kg}$ of water has a volume of $1\\text{ liter}$, the volume raised is $1200\\text{ liters}$.',
    ruleCitation: 'Power-Energy Output Relation: Work done $W = P \\cdot t = mgh \\implies m = Pt/(gh)$.',
  },
  {
    id: 'mcq-5-4',
    questionNumber: 4,
    question: 'A body is initially at rest. It undergoes one-dimensional motion with constant acceleration. Which is the best alternative so that the power delivered to the body at time $t$ is proportional to it?',
    choices: [
      '$t$',
      '$t^2$',
      '$\\sqrt{t}$',
      '$\\sqrt[3]{t}$',
    ],
    correctIndex: 0,
    explanation: 'Under constant acceleration $a$, the force is $F = ma = \\text{constant}$, and instantaneous velocity is $v = at$. Instantaneous power is $P = F \\cdot v = (ma)(at) = ma^2 t$. Thus, power delivered at time $t$ is directly proportional to $t$.',
    ruleCitation: 'Instantaneous Power Under Uniform Acceleration: $P = Fv = ma(at) \\propto t$.',
  },
  {
    id: 'mcq-5-5',
    questionNumber: 5,
    question: 'A body is acted upon by a force which is proportional to the distance covered, $s$. Which is the best alternative so that the work done by the force is proportional to it?',
    choices: [
      '$s$',
      '$s^2$',
      '$\\sqrt{s}$',
      '$s^3$',
    ],
    correctIndex: 1,
    explanation: 'Given $F(s) = ks$ where $k$ is a constant of proportionality. The work done over distance $s$ is $W = \\int_{0}^{s} F(s)\\,ds = \\int_{0}^{s} ks\\,ds = \\frac{1}{2}ks^2$. Therefore, the work done is proportional to $s^2$.',
    ruleCitation: 'Work by Linear Variable Force: Integrating $F = ks$ yields quadratic dependence $W = \\frac{1}{2}ks^2 \\propto s^2$.',
  },
  {
    id: 'mcq-5-6',
    questionNumber: 6,
    question: 'The water in a dam at an altitude is distributed to an urban area. Which of the following best represents the transformation of energy?',
    choices: [
      'PE to KE',
      'KE to PE',
      'chemical to light',
      'none of the above',
    ],
    correctIndex: 0,
    explanation: 'Water stored at an elevated altitude in a reservoir dam possesses gravitational potential energy (PE). When released to flow downward through pipes or penstocks toward urban areas and turbines, it accelerates and transforms this potential energy into kinetic energy (KE).',
    ruleCitation: 'Conservation of Energy: Elevated fluid drops down a gravitational gradient, transforming gravitational potential energy into kinetic energy.',
  },
  {
    id: 'mcq-5-7',
    questionNumber: 7,
    question: 'A meter rod of mass $800\\text{ g}$ pivoted at one end is displaced through an angle of $60^\\circ$. What is the increase in potential energy? (Take $g = 10\\text{ ms}^{-2}$)',
    choices: [
      '2 J',
      '4 J',
      '20 J',
      '0.20 J',
    ],
    correctIndex: 0,
    explanation: 'For a uniform meter rod of length $L = 1\\text{ m}$, its centre of gravity is at the midpoint $L/2 = 0.5\\text{ m}$ from the pivot. When displaced by angle $\\theta = 60^\\circ$, the vertical elevation gain of the centre of gravity is $\\Delta h = \\frac{L}{2}(1 - \\cos 60^\\circ) = 0.5(1 - 0.5) = 0.25\\text{ m}$. The gain in potential energy is $\\Delta U = mg\\Delta h = 0.8\\text{ kg} \\times 10\\text{ ms}^{-2} \\times 0.25\\text{ m} = 2\\text{ J}$. (Using $g=9.8$ yields $1.96\\text{ J} \\approx 2\\text{ J}$).',
    ruleCitation: 'Potential Energy of Extended Bodies: $\\Delta U = mg\\Delta h_{\\text{cg}}$ where $\\Delta h_{\\text{cg}} = \\frac{L}{2}(1 - \\cos\\theta)$.',
  },
  {
    id: 'mcq-5-8',
    questionNumber: 8,
    question: 'If two balls, each with a mass of $0.06\\text{ kg}$, are moving in opposite directions at a speed of $4\\text{ ms}^{-1}$, collide, and rebound with the same speed of $4\\text{ ms}^{-1}$, what is the impulse imparted to each ball due to the collision?',
    choices: [
      '$0.48\\text{ N}\\cdot\\text{s}$',
      '$0.53\\text{ N}\\cdot\\text{s}$',
      '$0.81\\text{ kg}\\cdot\\text{ms}^{-1}$',
      '$0.92\\text{ kg}\\cdot\\text{ms}^{-1}$',
    ],
    correctIndex: 0,
    explanation: 'For either ball, the velocity changes from $-4\\text{ ms}^{-1}$ to $+4\\text{ ms}^{-1}$ upon rebounding. Impulse is the change in momentum: $J = \\Delta p = m(v - u) = 0.06\\text{ kg} \\times [4 - (-4)] = 0.06 \\times 8 = 0.48\\text{ N}\\cdot\\text{s} = 0.48\\text{ kg}\\cdot\\text{ms}^{-1}$. (Note: The printed textbook options misprinted the unit as $ms^{-1}$ for options a and b).',
    ruleCitation: 'Impulse-Momentum Theorem: $J = \\Delta p = m\\Delta v = 0.06 \\times 8 = 0.48\\text{ N}\\cdot\\text{s}$.',
  },
  {
    id: 'mcq-5-9',
    questionNumber: 9,
    question: 'Which is the best alternative so that the work done by the external forces on a system changes?',
    choices: [
      'total energy',
      'kinetic energy',
      'potential energy',
      'chemical energy',
    ],
    correctIndex: 1,
    explanation: 'By the Work-Energy Theorem ($W_{\\text{net}} = \\Delta K$), the net work done by all external forces acting on a system directly produces a change in the system\'s kinetic energy.',
    ruleCitation: 'Work-Energy Theorem: $W_{\\text{net}} = \\Delta K = K_f - K_i$.',
  },
  {
    id: 'mcq-5-10',
    questionNumber: 10,
    question: 'Which of the following represents the best suited relation between kinetic energy ($E_k$) and velocity ($v$)?',
    choices: [
      'Parabolic curve opening upwards passing through the origin ($E_k \\propto v^2$)',
      'Linear straight line with positive slope ($E_k \\propto v$)',
      'Linear straight line with negative slope',
      'Hyperbolic curve asymptotically decreasing with velocity',
    ],
    correctIndex: 0,
    explanation: 'The kinetic energy is related to velocity by $E_k = \\frac{1}{2}mv^2$. Since $E_k$ is directly proportional to the square of velocity ($E_k \\propto v^2$), the plot of $E_k$ versus $v$ is a parabola with its vertex at the origin opening upwards.',
    ruleCitation: 'Quadratic Velocity Dependence of Kinetic Energy: Graph of $y = c x^2$ is an upward-opening parabola.',
  },
  {
    id: 'mcq-5-11',
    questionNumber: 11,
    question: 'A body of weight $W_1$ is suspended from the ceiling of a room through a chain of weight $W_2$. What is the force exerted by the ceiling on the chain?',
    choices: [
      '$W_1$',
      '$W_2$',
      '$W_1 + W_2$',
      '$W_1 - W_2$',
    ],
    correctIndex: 2,
    explanation: 'For static equilibrium of the chain-body system, the upward supporting tension exerted by the ceiling must balance the total downward gravitational force of the suspended assembly, which is the sum of the weight of the body ($W_1$) and the weight of the chain ($W_2$): $T_{\\text{ceiling}} = W_1 + W_2$.',
    ruleCitation: 'Static Equilibrium of Suspended Systems: \\sum F_y = 0 \\implies T = W_1 + W_2.',
  },
  {
    id: 'mcq-5-12',
    questionNumber: 12,
    question: 'Two bodies of masses $3\\text{ kg}$ and $4\\text{ kg}$ are acted upon by the same forces. If the acceleration of the lighter body is $2\\text{ ms}^{-2}$, what will be the acceleration of the heavier body?',
    choices: [
      '$1\\text{ ms}^{-2}$',
      '$1.5\\text{ ms}^{-2}$',
      '$2\\text{ ms}^{-2}$',
      '$2.5\\text{ ms}^{-2}$',
    ],
    correctIndex: 1,
    explanation: 'From the lighter body ($m_1 = 3\\text{ kg}$, $a_1 = 2\\text{ ms}^{-2}$), the common applied force is $F = m_1 a_1 = 3 \\times 2 = 6\\text{ N}$. Acting on the heavier body ($m_2 = 4\\text{ kg}$), the resulting acceleration is $a_2 = \\frac{F}{m_2} = \\frac{6}{4} = 1.5\\text{ ms}^{-2}$.',
    ruleCitation: 'Newton\'s Second Law: $F = m_1 a_1 = m_2 a_2 \\implies a_2 = \\frac{m_1 a_1}{m_2} = \\frac{3 \\times 2}{4} = 1.5\\text{ ms}^{-2}$.',
  },
];

/* ========================================================================= */
/* MODULE 3: SECTION B — 26 WRITTEN QUESTIONS (Q13 to Q38, CDC Verbatim)      */
/* ========================================================================= */

export const PHYSICS_CHAPTER5_EXERCISES_WRITTEN: PhysicsWrittenQuestion[] = [
  {
    id: 'q-13',
    questionNumber: 13,
    category: 'structured',
    title: 'Work Definition, Constant Force Expression & Hill Climbing',
    prompt: '(a) Explain what is meant by work. (b) Obtain an expression for the work done by a constant force. (c) A man carrying a load of 200N on his head climbs up a hill through a height of 500 m. Do you agree he is doing a work? Justify it.',
    subparts: [
      {
        label: '(a)',
        prompt: 'Explain what is meant by work.',
        answer: '**Work:** Work is said to be done in physics when a force acts on an object and causes a displacement of its point of application having a non-zero component along the direction of the force.',
        steps: [
          'In physics, work requires both an applied force $\\vec{F}$ and a displacement $\\vec{d}$.',
          'Mathematically: $W = \\vec{F} \\cdot \\vec{d} = F d \\cos\\theta$, where $\\theta$ is the angle between force and displacement vectors.',
          'Work is a scalar quantity measured in joules ($1\\text{ J} = 1\\text{ N}\\cdot\\text{m}$) with dimensions $[ML^2T^{-2}]$.',
        ],
        result: 'W = \\vec{F} \\cdot \\vec{d} = Fd\\cos\\theta',
      },
      {
        label: '(b)',
        prompt: 'Obtain an expression for the work done by a constant force.',
        answer: 'The expression for work done by a constant force inclined at angle $\\theta$ to displacement is $W = Fd\\cos\\theta$.',
        steps: [
          'Consider a constant force $\\vec{F}$ acting on a body causing displacement $\\vec{d}$ along the horizontal.',
          'Let $\\theta$ be the angle between $\\vec{F}$ and $\\vec{d}$.',
          'Resolve $\\vec{F}$ into components: parallel component $F_x = F\\cos\\theta$ along $\\vec{d}$, and perpendicular component $F_y = F\\sin\\theta$.',
          'Since vertical displacement is zero, the perpendicular component does zero work ($W_y = 0$).',
          'The work done is performed entirely by the parallel component: $W = F_x \\cdot d = (F\\cos\\theta)d = Fd\\cos\\theta$.',
        ],
        result: 'W = Fd\\cos\\theta',
      },
      {
        label: '(c)',
        prompt: 'A man carrying a load of 200N on his head climbs up a hill through a height of 500 m. Do you agree he is doing a work? Justify it.',
        answer: 'Yes, I agree he is doing mechanical work. The upward force exerted on the load acts in the same direction as the vertical component of displacement, performing positive work of $100\\text{ kJ}$ against gravity.',
        steps: [
          'The man exerts an upward supporting force equal to the load\'s weight: $F = 200\\text{ N}$ directed vertically upwards.',
          'As he climbs the hill, the vertical displacement is $h = 500\\text{ m}$ upwards.',
          'Because the force and vertical displacement are parallel ($\\theta = 0^\\circ$):',
          '$$W = F \\cdot h = 200\\text{ N} \\times 500\\text{ m} = 100,000\\text{ J} = 100\\text{ kJ}$$',
          'Unlike walking on a horizontal platform where vertical work is zero, climbing uphill increases the gravitational potential energy of the load, so physical work is performed.',
        ],
        result: 'W = 100,000\\text{ J} = 100\\text{ kJ}',
      },
    ],
  },
  {
    id: 'q-14',
    questionNumber: 14,
    category: 'structured',
    title: 'Work-Energy Theorem & Sliding Down a Vertical Pole',
    prompt: '(a) Explain what you mean by the term work-energy theorem. (b) Explain how the principle of conservation of energy applies to a man sliding from rest down a vertical pole if there is a constant force of friction acting on him.',
    subparts: [
      {
        label: '(a)',
        prompt: 'Explain what you mean by the term work-energy theorem.',
        answer: '**Work-Energy theorem:** The net work done by the resultant force acting on a particle is equal to the change in the kinetic energy of the particle ($W_{\\text{net}} = \\Delta K = K_f - K_i$).',
        steps: [
          'For a mass $m$ accelerating uniformly from $u$ to $v$ over distance $s$: $v^2 - u^2 = 2as \\implies as = \\frac{v^2 - u^2}{2}$.',
          'The net work done is $W_{\\text{net}} = F s = (ma)s = m(as) = \\frac{1}{2}mv^2 - \\frac{1}{2}mu^2$.',
          'Hence, $W_{\\text{net}} = K_f - K_i = \\Delta K$.',
        ],
        result: 'W_{\\text{net}} = \\Delta K = \\frac{1}{2}mv^2 - \\frac{1}{2}mu^2',
      },
      {
        label: '(b)',
        prompt: 'Explain how the principle of conservation of energy applies to a man sliding from rest down a vertical pole if there is a constant force of friction acting on him.',
        answer: 'The initial gravitational potential energy lost during the descent is converted partly into kinetic energy of motion and partly into thermal heat energy generated by friction against the pole: $mgh = \\frac{1}{2}mv^2 + f_k h$. Total energy is strictly conserved.',
        steps: [
          'Let the man of mass $m$ slide down a height $h$ from rest ($u = 0$). Initial mechanical energy is $E_i = mgh$.',
          'A constant friction force $f_k$ acts vertically upwards, opposing the downward motion.',
          'The work done by friction over descent $h$ is $W_f = -f_k h$.',
          'Applying the modified conservation of energy: $E_f = E_i + W_f \\implies \\frac{1}{2}mv^2 = mgh - f_k h$.',
          'Rearranging gives: $mgh = \\frac{1}{2}mv^2 + f_k h$. The lost potential energy equals the final kinetic energy plus heat dissipated by friction.',
        ],
        result: 'mgh = \\frac{1}{2}mv^2 + f_k h',
      },
    ],
  },
  {
    id: 'q-15',
    questionNumber: 15,
    category: 'diagram',
    title: 'Real-World Friction Accounting & Roller Coaster Speed',
    prompt: '(a) How would you employ the law of conservation of mechanical energy to work in real-world situations by accounting for friction? (b) An 850 kg roller-coaster is released from rest at Point A of the track shown in the figure. Assume there is no friction or air resistance between Points A and C. How fast is the roller-coaster moving at Point B? (Ans: 30 ms^{-1})',
    diagramId: 'fig-5-19-roller-coaster',
    subparts: [
      {
        label: '(a)',
        prompt: 'How would you employ the law of conservation of mechanical energy to work in real-world situations by accounting for friction?',
        answer: 'In real-world situations, mechanical energy is not conserved because non-conservative frictional forces dissipate mechanical energy into heat and sound. We account for friction using $E_f = E_i + W_f$ or $K_f + U_f = K_i + U_i - f_k s$, where $f_k s$ is the thermal energy generated.',
        steps: [
          'In conservative systems, $E_f = E_i$.',
          'When non-conservative forces act, total work done by all forces equals $\\Delta K$: $W_{\\text{cons}} + W_{\\text{nc}} = \\Delta K$.',
          'Since $W_{\\text{cons}} = -\\Delta U$, we get $-\\Delta U + W_{\\text{nc}} = \\Delta K \\implies \\Delta K + \\Delta U = W_{\\text{nc}}$.',
          'Letting $W_{\\text{nc}} = W_f = -f_k s$, we obtain: $(K_f + U_f) = (K_i + U_i) + W_f$.',
        ],
        result: 'E_f = E_i + W_f \\quad \\text{where } W_f < 0',
      },
      {
        label: '(b)',
        prompt: 'An 850 kg roller-coaster is released from rest at Point A (height 140 m) of the track shown in Fig 5.19. Assume no friction or air resistance between Points A and C. How fast is the roller-coaster moving at Point B (height 95 m)?',
        answer: 'The speed of the roller coaster at Point B is $29.7\\text{ ms}^{-1} \\approx 30\\text{ ms}^{-1}$ (or exactly $30\\text{ ms}^{-1}$ taking $g = 10\\text{ ms}^{-2}$).',
        steps: [
          'From Fig 5.19, height at Point A is $h_A = 140\\text{ m}$, and height at Point B is $h_B = 95\\text{ m}$.',
          'The car is released from rest at A: $v_A = 0 \\implies K_A = 0$.',
          'By conservation of mechanical energy between A and B: $K_A + U_A = K_B + U_B$.',
          '$$0 + mgh_A = \\frac{1}{2}m v_B^2 + mgh_B \\implies \\frac{1}{2}m v_B^2 = mg(h_A - h_B)$$',
          'Cancel mass $m$: $v_B = \\sqrt{2g(h_A - h_B)} = \\sqrt{2g(140 - 95)} = \\sqrt{2g(45)} = \\sqrt{90g}$.',
          'Taking $g = 10\\text{ ms}^{-2}$: $v_B = \\sqrt{90 \\times 10} = \\sqrt{900} = 30\\text{ ms}^{-1}$.',
          '(Taking $g = 9.8\\text{ ms}^{-2}$: $v_B = \\sqrt{90 \\times 9.8} = \\sqrt{882} \\approx 29.7\\text{ ms}^{-1}$).',
        ],
        result: 'v_B = 30\\text{ ms}^{-1}',
      },
    ],
  },
  {
    id: 'q-16',
    questionNumber: 16,
    category: 'structured',
    title: 'Sign of Kinetic Energy & Percentage Increase from Momentum',
    prompt: '(a) Can the KE of a body ever be negative? (b) The momentum of a body is increased by 100%. What is the percentage increase in KE?',
    subparts: [
      {
        label: '(a)',
        prompt: 'Can the KE of a body ever be negative?',
        answer: 'No, in classical physics the kinetic energy of a body can never be negative. It is always positive or zero.',
        steps: [
          'Kinetic energy is given by $K = \\frac{1}{2}mv^2$.',
          'Mass $m$ is a scalar quantity and is always positive ($m > 0$).',
          'The square of any real velocity component $v^2$ is always non-negative ($v^2 \\ge 0$) regardless of the direction of motion.',
          'Therefore, their product $\\frac{1}{2}mv^2 \\ge 0$ is strictly positive for a moving body and zero only when the body is at rest.',
        ],
        result: 'K \\ge 0 \\text{ (strictly non-negative)}',
      },
      {
        label: '(b)',
        prompt: 'The momentum of a body is increased by 100%. What is the percentage increase in KE?',
        answer: 'The kinetic energy increases by 300%.',
        steps: [
          'Let initial momentum be $p_1$ and initial kinetic energy be $E_1 = \\frac{p_1^2}{2m}$.',
          'A 100% increase in momentum means final momentum is $p_2 = p_1 + 1.00 p_1 = 2p_1$.',
          'Compute final kinetic energy: $E_2 = \\frac{p_2^2}{2m} = \\frac{(2p_1)^2}{2m} = 4\\left(\\frac{p_1^2}{2m}\\right) = 4E_1$.',
          'Calculate fractional increase: $\\Delta E = E_2 - E_1 = 4E_1 - E_1 = 3E_1$.',
          'Percentage increase in KE: $\\frac{\\Delta E}{E_1} \\times 100\\% = \\frac{3E_1}{E_1} \\times 100\\% = 300\\%$.',
        ],
        result: '\\text{Percentage increase in KE} = 300\\%',
      },
    ],
  },
  {
    id: 'q-17',
    questionNumber: 17,
    category: 'structured',
    title: 'Freely Falling Body Energy Conservation & Constant Power Force Law',
    prompt: '(a) Explain how the mechanical energy of a freely falling body remains conserved before reaching the ground. (b) When a constant force is applied to a body moving with constant acceleration, is the power of the force constant? If not, how would the force have to vary with speed for power to be constant?',
    subparts: [
      {
        label: '(a)',
        prompt: 'Explain how the mechanical energy of a freely falling body remains conserved before reaching the ground.',
        answer: 'As a body falls freely from height $h$, gravitational force does positive work, converting gravitational potential energy continuously into kinetic energy such that their sum $K + U = mgh$ is invariant at every point.',
        steps: [
          'At height $h$ (initial release, $u=0$): $K = 0$, $U = mgh \\implies E = mgh$.',
          'After falling distance $x$ (height $h-x$): velocity is $v = \\sqrt{2gx}$, so $K = \\frac{1}{2}m(2gx) = mgx$, and $U = mg(h-x)$. Total energy $E = mgx + mg(h-x) = mgh$.',
          'Just before ground ($h=0$): velocity is $v = \\sqrt{2gh}$, so $K = \\frac{1}{2}m(2gh) = mgh$, and $U = 0$. Total energy $E = mgh$.',
          'Since $E$ is identical at all positions, mechanical energy is conserved.',
        ],
        result: 'E = mgh = \\text{constant}',
      },
      {
        label: '(b)',
        prompt: 'When a constant force is applied to a body moving with constant acceleration, is the power of the force constant? If not, how would the force have to vary with speed for power to be constant?',
        answer: 'No, the power is not constant; it increases linearly with time ($P = ma^2 t$). For power to remain constant as speed increases, the force must vary inversely with speed: $F \\propto \\frac{1}{v}$.',
        steps: [
          'Instantaneous power is $P = F \\cdot v$.',
          'When a constant force $F$ produces constant acceleration $a$, velocity increases with time ($v = at$), so $P = F(at) = ma^2 t$, which increases linearly with time.',
          'For power $P$ to be constant ($P = P_0$): $P_0 = F v \\implies F = \\frac{P_0}{v}$.',
          'Thus, the force must decrease inversely proportional to the speed: $F \\propto \\frac{1}{v}$.',
        ],
        result: 'F = \\frac{P}{v} \\propto \\frac{1}{v}',
      },
    ],
  },
  {
    id: 'q-18',
    questionNumber: 18,
    category: 'numerical',
    title: 'Friction Coefficient Definition & Retarding Force on a Skater',
    prompt: '(a) Define the coefficient of friction. (b) A 68.5-kg skater moving initially at 2.40 ms^{-1} on rough horizontal ice comes to rest uniformly in 3.52 s due to friction from the ice. What force does friction exert on the skater? (Ans: -46.7 N)',
    subparts: [
      {
        label: '(a)',
        prompt: 'Define the coefficient of friction.',
        answer: '**Coefficient of friction:** The coefficient of friction ($\\mu$) is defined as the dimensionless ratio of the limiting friction force ($f$) to the normal reaction force ($R$) between two contact surfaces: $\\mu = \\frac{f}{R}$.',
        steps: [
          'For static friction at the threshold of motion: $\\mu_s = \\frac{f_{\\text{lim}}}{R}$.',
          'For kinetic friction during active sliding: $\\mu_k = \\frac{f_k}{R}$.',
          'It is a pure number with no units or dimensions, dependent on the material and roughness of the surfaces.',
        ],
        result: '\\mu = \\frac{f}{R}',
      },
      {
        label: '(b)',
        prompt: 'A 68.5-kg skater moving initially at 2.40 ms^{-1} on rough horizontal ice comes to rest uniformly in 3.52 s due to friction from the ice. What force does friction exert on the skater?',
        answer: 'The friction force exerted by the ice on the skater is $-46.7\\text{ N}$ (opposing the direction of motion).',
        steps: [
          'Given: mass $m = 68.5\\text{ kg}$, initial velocity $u = 2.40\\text{ ms}^{-1}$, final velocity $v = 0\\text{ ms}^{-1}$, time $t = 3.52\\text{ s}$.',
          'From kinematics: $v = u + at \\implies 0 = 2.40 + a(3.52) \\implies a = -\\frac{2.40}{3.52} \\approx -0.6818\\text{ ms}^{-2}$.',
          'By Newton\'s second law, the frictional retarding force is:',
          '$$f = ma = 68.5 \\times (-0.6818) = -46.70\\text{ N} \\approx -46.7\\text{ N}$$',
        ],
        result: 'f = -46.7\\text{ N}',
      },
    ],
  },
  {
    id: 'q-19',
    questionNumber: 19,
    category: 'numerical',
    title: 'Conservation of Mechanical Energy & Angled Pull Work',
    prompt: '(a) Show that mechanical energy is conserved in a given system. (b) Show the principle of conservation of mechanical energy. (c) A block of weight 150N is pulled 20 m along a horizontal surface at constant velocity. Calculate the work done by the pulling force if the coefficient of the kinetic friction is 0.20 and the pulling force makes an angle of 60° with the vertical. (Ans: 537.89J, Hint: The vertical component of the pulling force reduces the normal reaction.)',
    subparts: [
      {
        label: '(a)',
        prompt: 'Show that mechanical energy is conserved in a given system.',
        answer: 'Under conservative internal forces, total work done equals $-\\Delta U$. By the work-energy theorem $W = \\Delta K$. Therefore $\\Delta K = -\\Delta U \\implies \\Delta(K + U) = 0 \\implies K + U = \\text{constant}$.',
        steps: [
          'For an isolated conservative system, work done by internal conservative forces is $W_c = -\\Delta U = -(U_f - U_i)$.',
          'By the Work-Energy Theorem, net work done on the system is $W_{\\text{net}} = \\Delta K = K_f - K_i$.',
          'Equating the two expressions: $K_f - K_i = -(U_f - U_i) \\implies K_f + U_f = K_i + U_i$.',
          'Thus, total mechanical energy $E = K + U$ remains invariant.',
        ],
        result: 'K_i + U_i = K_f + U_f',
      },
      {
        label: '(b)',
        prompt: 'Show the principle of conservation of mechanical energy.',
        answer: 'The principle states that if only conservative forces do work on an isolated system, the total mechanical energy (kinetic plus potential) of the system remains strictly constant.',
        steps: [
          'State: $E = K + U = \\text{constant}$.',
          'If kinetic friction or other non-conservative forces act: $E_f - E_i = W_{\\text{nc}}$.',
          'When $W_{\\text{nc}} = 0$, $E_f = E_i$.',
        ],
        result: 'E = K + U = \\text{constant}',
      },
      {
        label: '(c)',
        prompt: 'A block of weight 150N is pulled 20 m along a horizontal surface at constant velocity. Calculate the work done by the pulling force if the coefficient of kinetic friction is 0.20 and the pulling force makes an angle of 60° with the vertical.',
        answer: 'The pulling force is $31.055\\text{ N}$, and the work done over $20\\text{ m}$ is $537.89\\text{ J}$.',
        steps: [
          'The pulling force $P$ makes an angle of $60^\\circ$ with the vertical. Its angle with the horizontal floor is $\\theta = 90^\\circ - 60^\\circ = 30^\\circ$.',
          'Components of $P$: horizontal driving component $P_x = P\\cos 30^\\circ = P\\sin 60^\\circ$; vertical upward component $P_y = P\\sin 30^\\circ = P\\cos 60^\\circ$.',
          'Vertical equilibrium on block of weight $W = 150\\text{ N}$:',
          '$$R + P\\cos 60^\\circ = W \\implies R = 150 - P\\cos 60^\\circ = 150 - 0.5 P$$',
          'Kinetic friction force: $f_k = \\mu_k R = 0.20(150 - 0.5 P) = 30 - 0.10 P$.',
          'Because the block moves at constant velocity, horizontal acceleration is zero ($a_x = 0$):',
          '$$P\\sin 60^\\circ = f_k \\implies P(0.8660) = 30 - 0.10 P$$',
          '$$P(0.8660 + 0.10) = 30 \\implies 0.9660 P = 30 \\implies P = \\frac{30}{0.966025} \\approx 31.055\\text{ N}$$',
          'Calculate work done by pulling force over $d = 20\\text{ m}$:',
          '$$W = P_x \\cdot d = (P\\sin 60^\\circ) d = (31.055 \\times 0.866025) \\times 20 = 26.8945 \\times 20 = 537.89\\text{ J}$$',
        ],
        result: 'W = 537.89\\text{ J}',
      },
    ],
  },
  {
    id: 'q-20',
    questionNumber: 20,
    category: 'structured',
    title: 'Collision Types, 1D Derivation & Vehicle Engine Power on Incline',
    prompt: '(a) Differentiate between elastic and inelastic collision. (b) Explain the elastic collision in one dimension. (c) A 650 Kw power engine of a vehicle of mass 1.5 × 10^5 kg is rising on an inclined plane of inclination 1 in 100 with a constant speed of 60 km/hr. Find the frictional force between the wheels of the vehicle and the plane. (Ans: 2.4 × 10^4 N)',
    subparts: [
      {
        label: '(a)',
        prompt: 'Differentiate between elastic and inelastic collision.',
        answer: 'In an elastic collision, both total linear momentum and total kinetic energy are conserved ($e = 1$). In an inelastic collision, total linear momentum is conserved, but kinetic energy is not conserved ($0 \\le e < 1$), with some energy transformed into heat, sound, or structural deformation.',
        steps: [
          'Elastic: $\\Delta p = 0$ and $\\Delta K = 0$. Forces involved are conservative.',
          'Inelastic: $\\Delta p = 0$ but $\\Delta K < 0$. Forces involved are non-conservative.',
        ],
        result: '\\text{Elastic: } \\Delta K = 0, \\quad \\text{Inelastic: } \\Delta K \\ne 0',
      },
      {
        label: '(b)',
        prompt: 'Explain the elastic collision in one dimension.',
        answer: 'In a 1D head-on elastic collision between masses $m_1$ and $m_2$, the relative velocity of approach equals the relative velocity of separation ($u_1 - u_2 = v_2 - v_1$). Final velocities are $v_1 = \\frac{m_1-m_2}{m_1+m_2}u_1 + \\frac{2m_2}{m_1+m_2}u_2$ and $v_2 = \\frac{2m_1}{m_1+m_2}u_1 + \\frac{m_2-m_1}{m_1+m_2}u_2$.',
        steps: [
          'Momentum equation: $m_1(u_1 - v_1) = m_2(v_2 - u_2)$.',
          'Kinetic energy equation: $m_1(u_1^2 - v_1^2) = m_2(v_2^2 - u_2^2)$.',
          'Dividing gives $u_1 + v_1 = v_2 + u_2 \\implies u_1 - u_2 = v_2 - v_1$.',
          'Solving simultaneously yields the velocity formulas.',
        ],
        result: 'u_1 - u_2 = v_2 - v_1',
      },
      {
        label: '(c)',
        prompt: 'A 650 Kw power engine of a vehicle of mass 1.5 × 10^5 kg is rising on an inclined plane of inclination 1 in 100 with a constant speed of 60 km/hr. Find the frictional force between the wheels of the vehicle and the plane. (Ans: 2.4 × 10^4 N)',
        answer: 'The frictional force between the wheels and the plane is $2.4 \\times 10^4\\text{ N}$ ($24\\text{ kN}$).',
        steps: [
          'Given: power $P = 650\\text{ kW} = 650,000\\text{ W}$, mass $m = 1.5 \\times 10^5\\text{ kg}$, speed $v = 60\\text{ km/h} = 60 \\times \\frac{5}{18} = \\frac{50}{3}\\text{ ms}^{-1} \\approx 16.67\\text{ ms}^{-1}$.',
          'Incline gradient: $\\sin\\theta = \\frac{1}{100} = 0.01$.',
          'Compute total driving tractive force developed by the engine from $P = F_{\\text{engine}} \\cdot v$:',
          '$$F_{\\text{engine}} = \\frac{P}{v} = \\frac{650,000}{50/3} = 650,000 \\times \\frac{3}{50} = 39,000\\text{ N}$$',
          'Component of vehicle weight acting down the incline (taking $g = 10\\text{ ms}^{-2}$):',
          '$$W_{\\parallel} = mg\\sin\\theta = (1.5 \\times 10^5) \\times 10 \\times 0.01 = 15,000\\text{ N}$$',
          'Because the vehicle moves at constant speed, net force along the incline is zero: $F_{\\text{engine}} = W_{\\parallel} + f_{\\text{friction}}$.',
          'Solve for frictional force:',
          '$$f_{\\text{friction}} = F_{\\text{engine}} - W_{\\parallel} = 39,000 - 15,000 = 24,000\\text{ N} = 2.4 \\times 10^4\\text{ N}$$',
          '(Note: Using $g = 9.8\\text{ ms}^{-2}$ gives $W_{\\parallel} = 14,700\\text{ N} \\implies f = 2.43 \\times 10^4\\text{ N}$).',
        ],
        result: 'f = 2.4 \\times 10^4\\text{ N}',
      },
    ],
  },
  {
    id: 'q-21',
    questionNumber: 21,
    category: 'structured',
    title: 'Work-Energy Theorem & Exploding Fragment Energies',
    prompt: '(a) State work–energy theorem. (b) A stationary mass explodes into two parts of mass 4 units and 40 units respectively. If the larger mass has an initial KE of 100J, find the initial KE of the smaller mass. (Ans: 1000J) (c) Comment on the increase in energy for the smaller mass in the above problem.',
    subparts: [
      {
        label: '(a)',
        prompt: 'State work–energy theorem.',
        answer: '**Work-Energy theorem:** The net work done by the resultant force on a particle is equal to the change in its kinetic energy ($W_{\\text{net}} = \\Delta K = K_f - K_i$).',
        steps: [
          'Mathematical statement: $W_{\\text{net}} = \\int \\vec{F} \\cdot d\\vec{s} = \\Delta K$.',
          'Applies to both constant and variable forces.',
        ],
        result: 'W_{\\text{net}} = \\Delta K',
      },
      {
        label: '(b)',
        prompt: 'A stationary mass explodes into two parts of mass 4 units and 40 units respectively. If the larger mass has an initial KE of 100J, find the initial KE of the smaller mass. (Ans: 1000J)',
        answer: 'The initial kinetic energy of the smaller mass is $1000\\text{ J}$.',
        steps: [
          'Initial momentum is zero: $\\vec{p}_1 + \\vec{p}_2 = 0 \\implies |\\vec{p}_1| = |\\vec{p}_2| = p$.',
          'Kinetic energy of mass $m$ with momentum $p$ is $E = \\frac{p^2}{2m}$.',
          'Ratio of kinetic energies: $\\frac{E_1}{E_2} = \\frac{m_2}{m_1} = \\frac{40}{4} = 10$.',
          'Given $E_2 = 100\\text{ J}$ (larger mass):',
          '$$E_1 = 10 \\times E_2 = 10 \\times 100 = 1000\\text{ J}$$',
        ],
        result: 'E_1 = 1000\\text{ J}',
      },
      {
        label: '(c)',
        prompt: 'Comment on the increase in energy for the smaller mass in the above problem.',
        answer: 'Because the explosion imparts equal and opposite linear momenta to both fragments, kinetic energy partitions in inverse proportion to mass ($E \\propto 1/m$). The lighter fragment ($4\\text{ units}$) must move 10 times faster than the heavier fragment ($40\\text{ units}$), and since kinetic energy depends quadratically on velocity ($v^2$), the smaller mass carries 10 times more kinetic energy ($1000\\text{ J}$ vs. $100\\text{ J}$).',
        steps: [
          'Since $p_1 = p_2$, $m_1 v_1 = m_2 v_2 \\implies v_1 = \\left(\\frac{m_2}{m_1}\\right) v_2 = 10 v_2$.',
          'Kinetic energy is $\\frac{1}{2}m_1 v_1^2 = \\frac{1}{2}(4)(10 v_2)^2 = 200 v_2^2$.',
          'This is 10 times greater than $\\frac{1}{2}m_2 v_2^2 = \\frac{1}{2}(40)v_2^2 = 20 v_2^2$.',
        ],
        result: 'E_1 / E_2 = m_2 / m_1 = 10',
      },
    ],
  },
  {
    id: 'q-22',
    questionNumber: 22,
    category: 'numerical',
    title: 'Ball Thrown Vertically Upwards Potential Energies',
    prompt: 'A ball with a mass of 0.1 kg is thrown vertically upwards with a velocity of 20 ms^{-1}. What is the potential energy at the maximum height? What is the potential energy of the ball when it reaches three-quarters of the maximum height while moving upwards? (Take g = 10 ms^{-2}) (Ans: 20J, 15J)',
    given: {
      'Mass ($m$)': '0.1\\text{ kg}',
      'Initial velocity ($u$)': '20\\text{ ms}^{-1}',
      'Gravitational acceleration ($g$)': '10\\text{ ms}^{-2}',
    },
    required: 'Potential energy at maximum height ($U_{\\max}$) and at $3/4 H_{\\max}$ ($U_{3/4}$)',
    formula: 'H_{\\max} = \\frac{u^2}{2g}, \\quad U = mgh',
    steps: [
      'Initial kinetic energy imparted to the ball: $K_i = \\frac{1}{2}mu^2 = \\frac{1}{2}(0.1)(20)^2 = 0.05 \\times 400 = 20\\text{ J}$.',
      'By conservation of mechanical energy, at maximum height the velocity is zero, so all initial kinetic energy converts to potential energy: $U_{\\max} = K_i = 20\\text{ J}$.',
      'Alternatively: $H_{\\max} = \\frac{u^2}{2g} = \\frac{400}{2(10)} = 20\\text{ m} \\implies U_{\\max} = mgh = 0.1 \\times 10 \\times 20 = 20\\text{ J}$.',
      'At three-quarters of maximum height: $h = \\frac{3}{4} H_{\\max} = \\frac{3}{4} \\times 20 = 15\\text{ m}$.',
      'Potential energy at this height: $U = mgh = 0.1 \\times 10 \\times 15 = 15\\text{ J}$ (or $\\frac{3}{4} \\times 20\\text{ J} = 15\\text{ J}$).',
      '(Note: Using $g=9.8\\text{ ms}^{-2}$ gives identical results $20\\text{ J}$ and $15\\text{ J}$ because $U = \\frac{3}{4}K_i$ is independent of $g$).',
    ],
    result: 'U_{\\max} = 20\\text{ J}, \\quad U_{3/4} = 15\\text{ J}',
    explanation: 'Potential energy scales linearly with height; at 75% of maximum height, potential energy is exactly 75% of total mechanical energy.',
  },
  {
    id: 'q-23',
    questionNumber: 23,
    category: 'numerical',
    title: 'Block Sliding Down a Spherical Bowl',
    prompt: 'A block with a mass of 20 kg slides down the surface of a bowl with a diameter of 0.5 meters, moving from the top to the bottom. Calculate the speed of the ball as it reaches the bottom. (Take g = 10 ms^{-2}) (Ans: 2.24 ms^{-1})',
    given: {
      'Mass ($m$)': '20\\text{ kg}',
      'Bowl diameter ($D$)': '0.5\\text{ m}',
      'Bowl radius ($R$)': 'D / 2 = 0.25\\text{ m}',
      'Gravitational acceleration ($g$)': '10\\text{ ms}^{-2}',
    },
    required: 'Speed at the bottom ($v$)',
    formula: 'mgh = \\frac{1}{2}mv^2 \\implies v = \\sqrt{2gR}',
    steps: [
      'The block starts from the rim of the hemispherical bowl and descends to the bottom.',
      'The vertical height of descent is equal to the radius of the bowl: $h = R = \\frac{D}{2} = \\frac{0.5}{2} = 0.25\\text{ m}$.',
      'By conservation of mechanical energy (neglecting friction): loss in potential energy equals gain in kinetic energy:',
      '$$mgh = \\frac{1}{2}mv^2 \\implies v = \\sqrt{2gh} = \\sqrt{2gR}$$',
      'Substitute values with $g = 10\\text{ ms}^{-2}$:',
      '$$v = \\sqrt{2 \\times 10 \\times 0.25} = \\sqrt{5.0} \\approx 2.236\\text{ ms}^{-1} \\approx 2.24\\text{ ms}^{-1}$$',
      '(Note: Using $g = 9.8\\text{ ms}^{-2}$ yields $v = \\sqrt{2 \\times 9.8 \\times 0.25} = \\sqrt{4.9} \\approx 2.21\\text{ ms}^{-1}$).',
    ],
    result: 'v = 2.24\\text{ ms}^{-1}',
    explanation: 'The descent converts gravitational potential energy ($mgR$) into translational kinetic energy, independent of the mass of the block.',
  },
  {
    id: 'q-24',
    questionNumber: 24,
    category: 'numerical',
    title: 'Work Done by Force Between Two 2D Position Vectors',
    prompt: 'An object moves along a certain path from point A with position vector $\\vec{r}_1 = 3\\hat{i} + 2\\hat{j}$ to point B with position vector $\\vec{r}_2 = 2\\hat{i} + 3\\hat{j}$ under the force $\\vec{F} = \\hat{i} + \\hat{j}$. Find out the work done by the force. (Ans: 0 J)',
    given: {
      'Initial position vector ($\\vec{r}_1$)': '3\\hat{i} + 2\\hat{j}',
      'Final position vector ($\\vec{r}_2$)': '2\\hat{i} + 3\\hat{j}',
      'Applied force vector ($\\vec{F}$)': '\\hat{i} + \\hat{j}',
    },
    required: 'Work done by the force ($W$)',
    formula: '\\vec{d} = \\vec{r}_2 - \\vec{r}_1, \\quad W = \\vec{F} \\cdot \\vec{d}',
    steps: [
      'Calculate the displacement vector $\\vec{d}$ from A to B:',
      '$$\\vec{d} = \\vec{r}_2 - \\vec{r}_1 = (2\\hat{i} + 3\\hat{j}) - (3\\hat{i} + 2\\hat{j}) = (2 - 3)\\hat{i} + (3 - 2)\\hat{j} = -\\hat{i} + \\hat{j}\\text{ m}$$',
      'Compute the scalar dot product of force and displacement:',
      '$$W = \\vec{F} \\cdot \\vec{d} = (1\\hat{i} + 1\\hat{j}) \\cdot (-1\\hat{i} + 1\\hat{j})$$',
      '$$W = (1)(-1) + (1)(1) = -1 + 1 = 0\\text{ J}$$',
    ],
    result: 'W = 0\\text{ J}',
    explanation: 'The applied force vector $\\vec{F} = \\hat{i} + \\hat{j}$ is perpendicular to the displacement vector $\\vec{d} = -\\hat{i} + \\hat{j}$ ($\\vec{F} \\cdot \\vec{d} = 0$), so the mechanical work done is identically zero.',
  },
  {
    id: 'q-25',
    questionNumber: 25,
    category: 'numerical',
    title: 'Work Done by Polynomial Variable Force',
    prompt: 'A particle moves along the x-axis from x=0 to x=5 m under the influence of a force given by F = 3x^2 - 2x + 7. Find the work done in this force. (Ans: 135J)',
    given: {
      'Force function ($F(x)$)': '3x^2 - 2x + 7\\text{ N}',
      'Initial position ($x_i$)': '0\\text{ m}',
      'Final position ($x_f$)': '5\\text{ m}',
    },
    required: 'Work done by the variable force ($W$)',
    formula: 'W = \\int_{x_i}^{x_f} F(x)\\,dx',
    steps: [
      'Set up the definite integral along the displacement path:',
      '$$W = \\int_{0}^{5} (3x^2 - 2x + 7)\\,dx$$',
      'Determine the antiderivative:',
      '$$\\int (3x^2 - 2x + 7)\\,dx = 3\\left(\\frac{x^3}{3}\\right) - 2\\left(\\frac{x^2}{2}\\right) + 7x = x^3 - x^2 + 7x$$',
      'Evaluate at the integration limits $x = 0$ to $x = 5$:',
      '$$W = \\left[ x^3 - x^2 + 7x \\right]_{0}^{5} = (5^3 - 5^2 + 7(5)) - (0) = (125 - 25 + 35) = 135\\text{ J}$$',
    ],
    result: 'W = 135\\text{ J}',
    explanation: 'The analytical integral of the polynomial force evaluates the exact area under the force-position curve, yielding 135 joules of work.',
  },
  {
    id: 'q-26',
    questionNumber: 26,
    category: 'numerical',
    title: 'Car Engine Power on Horizontal Road vs. Incline',
    prompt: 'A car of mass 1000 kg moves at a constant speed of 20 ms^{-1} along a horizontal road where the frictional force is 200N. Calculate the power developed by the engine. If the car, now, moves up an incline at the same constant speed, calculate the new power developed by the engine. Assume that the frictional force is still 200N and that sin θ = 1/20, where θ is the angle of inclination to the horizontal. (Take g = 10 ms^{-2}) (Ans: 4 kW, 14Kw)',
    given: {
      'Car mass ($m$)': '1000\\text{ kg}',
      'Constant speed ($v$)': '20\\text{ ms}^{-1}',
      'Frictional force ($f$)': '200\\text{ N}',
      'Incline slope ($\\sin\\theta$)': '1/20 = 0.05',
    },
    required: 'Horizontal power ($P_1$) and incline power ($P_2$)',
    formula: 'P = F_{\\text{engine}} \\cdot v, \\quad F_{\\text{incline}} = f + mg\\sin\\theta',
    steps: [
      'Case 1: On horizontal road at constant speed $v = 20\\text{ ms}^{-1}$:',
      'Acceleration is zero, so engine tractive force equals friction: $F_1 = f = 200\\text{ N}$.',
      'Horizontal power: $P_1 = F_1 v = 200 \\times 20 = 4000\\text{ W} = 4\\text{ kW}$.',
      'Case 2: Climbing incline with $\\sin\\theta = 1/20$ at the same speed $v = 20\\text{ ms}^{-1}$:',
      'Component of vehicle weight down the incline (taking $g = 10\\text{ ms}^{-2}$):',
      '$$W_{\\parallel} = mg\\sin\\theta = 1000 \\times 10 \\times \\frac{1}{20} = 500\\text{ N}$$',
      'Total tractive driving force required: $F_2 = f + mg\\sin\\theta = 200 + 500 = 700\\text{ N}$.',
      'New power developed: $P_2 = F_2 v = 700 \\times 20 = 14,000\\text{ W} = 14\\text{ kW}$.',
      '(Note: Using standard $g = 9.8\\text{ ms}^{-2}$ gives $W_{\\parallel} = 490\\text{ N} \\implies F_2 = 690\\text{ N} \\implies P_2 = 13.8\\text{ kW}$).',
    ],
    result: 'P_1 = 4\\text{ kW}, \\quad P_2 = 14\\text{ kW}',
    explanation: 'Climbing the 1 in 20 incline requires additional power ($10\\text{ kW}$) to raise the vehicle gravitational potential energy while maintaining 20 m/s.',
  },
  {
    id: 'q-27',
    questionNumber: 27,
    category: 'numerical',
    title: 'Inelastic Collision of Entangled Football Players',
    prompt: 'While playing a football match, player A collided and got entangled with player B who was playing for the opposite team and running from the opposite side. The mass of player A was 40 kg and the mass of player B was 60 kg. If player A was running with a velocity of 3 ms^{-1} and player B was running with a velocity of 4 ms^{-1}, find the velocity and direction of both players after collision assuming other forces were negligible. (Ans: -0.2 ms^{-1} [verified -1.2 ms^{-1}])',
    given: {
      'Mass of player A ($m_A$)': '40\\text{ kg}',
      'Velocity of player A ($u_A$)': '+3\\text{ ms}^{-1}',
      'Mass of player B ($m_B$)': '60\\text{ kg}',
      'Velocity of player B ($u_B$)': '-4\\text{ ms}^{-1}\\text{ (running from opposite side)}',
    },
    required: 'Common velocity after entangled collision ($V$)',
    formula: 'm_A u_A + m_B u_B = (m_A + m_B)V \\implies V = \\frac{m_A u_A + m_B u_B}{m_A + m_B}',
    steps: [
      'Choose the forward direction of player A as the positive coordinate axis.',
      'Compute initial momentum of player A: $p_A = m_A u_A = 40 \\times (+3) = +120\\text{ kg}\\cdot\\text{ms}^{-1}$.',
      'Compute initial momentum of player B (running in opposite direction): $p_B = m_B u_B = 60 \\times (-4) = -240\\text{ kg}\\cdot\\text{ms}^{-1}$.',
      'Total initial momentum: $p_{\\text{total}} = 120 + (-240) = -120\\text{ kg}\\cdot\\text{ms}^{-1}$.',
      'Since the players become entangled, they move together as a single mass ($M = m_A + m_B = 40 + 60 = 100\\text{ kg}$).',
      'Apply conservation of linear momentum: $p_{\\text{total}} = M V \\implies -120 = 100 V$.',
      '$$V = \\frac{-120}{100} = -1.2\\text{ ms}^{-1}$$',
    ],
    result: 'V = -1.2\\text{ ms}^{-1} \\text{ (in the initial direction of player B)}',
    explanation: 'The entangled players move with a velocity of $1.2\\text{ ms}^{-1}$ in the direction player B was running. (Source reconciliation note: The printed textbook answer key shows "-0.2 ms^{-1}", which represents an arithmetic division slip where -120/100 was mistakenly transcribed as -0.2 instead of -1.2).',
  },
  {
    id: 'q-28',
    questionNumber: 28,
    category: 'numerical',
    title: 'Train Climbing Incline Rate of PE Increase & Engine Power',
    prompt: 'A train of mass 2.0 × 10^5 kg moves at a constant speed of 72 km h^{-1} up a straight incline against a frictional force of 1.28 × 10^4 N. The incline is such that the train rises vertically 1.0 m for every 100 m traveled along the incline. Calculate (i) the rate of increase per second of the train and (ii) the necessary power developed by the train. (Take g = 10 ms^{-2}) (Ans: (i) 400kW, (ii) 656kW)',
    given: {
      'Mass ($m$)': '2.0 \\times 10^5\\text{ kg}',
      'Speed ($v$)': '72\\text{ km/h} = 72 \\times \\frac{5}{18} = 20\\text{ ms}^{-1}',
      'Frictional force ($f$)': '1.28 \\times 10^4\\text{ N}',
      'Incline vertical rise ($\\sin\\theta$)': '1.0 / 100 = 0.01',
    },
    required: '(i) Rate of increase of potential energy ($P_{\\text{PE}}$), (ii) Total power developed ($P_{\\text{total}}$)',
    formula: 'P_{\\text{PE}} = mg v \\sin\\theta, \\quad P_{\\text{friction}} = f v, \\quad P_{\\text{total}} = P_{\\text{PE}} + P_{\\text{friction}}',
    steps: [
      'Part (i): Vertical height climbed per second is $v_y = v\\sin\\theta = 20 \\times 0.01 = 0.20\\text{ m/s}$.',
      'Rate of increase of potential energy per second (using $g = 10\\text{ ms}^{-2}$):',
      '$$P_{\\text{PE}} = \\frac{\\Delta U}{\\Delta t} = mg v_y = (2.0 \\times 10^5) \\times 10 \\times 0.20 = 400,000\\text{ W} = 400\\text{ kW}$$',
      '(Using $g = 9.8\\text{ ms}^{-2}$ yields $392\\text{ kW}$).',
      'Part (ii): Power expended to overcome friction:',
      '$$P_{\\text{friction}} = f \\cdot v = (1.28 \\times 10^4\\text{ N}) \\times 20\\text{ ms}^{-1} = 256,000\\text{ W} = 256\\text{ kW}$$',
      'Total necessary power developed by the train engine:',
      '$$P_{\\text{total}} = P_{\\text{PE}} + P_{\\text{friction}} = 400\\text{ kW} + 256\\text{ kW} = 656\\text{ kW}$$',
      '(Using $g = 9.8\\text{ ms}^{-2}$ yields $392 + 256 = 648\\text{ kW}$).',
    ],
    result: '(i) 400\\text{ kW}, \\quad (ii) 656\\text{ kW}',
    explanation: 'The train requires 400 kW solely to elevate its mass against gravity plus 256 kW to overcome rolling friction at 72 km/h.',
  },
  {
    id: 'q-29',
    questionNumber: 29,
    category: 'numerical',
    title: 'Kinetic Energy of Radioactive Disintegration Residual Nucleus',
    prompt: 'A stationary radioactive nucleus of mass 210 units disintegrates into an alpha particle of mass 4 units and a residual nucleus of mass 206 units. If the kinetic energy of the alpha particle is E, calculate the kinetic energy of the residual nucleus. (Ans: 2/103 E)',
    given: {
      'Parent nucleus mass ($M$)': '210\\text{ units (at rest)}',
      'Alpha particle mass ($m_\\alpha$)': '4\\text{ units}',
      'Residual nucleus mass ($m_r$)': '206\\text{ units}',
      'Alpha particle kinetic energy ($E_\\alpha$)': 'E',
    },
    required: 'Kinetic energy of residual nucleus ($E_r$)',
    formula: 'E = \\frac{p^2}{2m}, \\quad p_\\alpha = p_r \\implies \\frac{E_r}{E_\\alpha} = \\frac{m_\\alpha}{m_r}',
    steps: [
      'Since the parent nucleus is initially stationary, by conservation of linear momentum: $\\vec{p}_\\alpha + \\vec{p}_r = 0 \\implies |\\vec{p}_r| = |\\vec{p}_\\alpha| = p$.',
      'Express the kinetic energy of each fragment in terms of common momentum magnitude $p$:',
      '$$E_\\alpha = \\frac{p^2}{2m_\\alpha} = E, \\quad E_r = \\frac{p^2}{2m_r}$$',
      'Take the ratio of the residual nucleus energy to the alpha particle energy:',
      '$$\\frac{E_r}{E_\\alpha} = \\frac{m_\\alpha}{m_r} = \\frac{4}{206} = \\frac{2}{103}$$',
      'Substitute $E_\\alpha = E$:',
      '$$E_r = \\frac{2}{103}E$$',
    ],
    result: 'E_r = \\frac{2}{103}E',
    explanation: 'Because momenta are equal and opposite, the lighter alpha particle takes $103/105$ ($\\approx 98.1\\%$) of the total disintegration energy, while the massive recoil nucleus receives only $2/103 E$ ($\\approx 1.9\\%$).',
  },
  {
    id: 'q-30',
    questionNumber: 30,
    category: 'numerical',
    title: 'Fraction of Kinetic Energy Retained in Railway Truck Coupling',
    prompt: 'A railway truck of mass 4 × 10^4 kg moving with a velocity of 3 ms^{-1} collides with another truck of mass 2 × 10^4 kg which is at rest. The coupling joins and the trucks move off together. What fraction of the first truck\'s initial kinetic energy remains as kinetic energy of the two trucks after the collision? (Ans: 2/3)',
    given: {
      'Mass 1 ($m_1$)': '4 \\times 10^4\\text{ kg}',
      'Initial velocity 1 ($u_1$)': '3\\text{ ms}^{-1}',
      'Mass 2 ($m_2$)': '2 \\times 10^4\\text{ kg}',
      'Initial velocity 2 ($u_2$)': '0\\text{ ms}^{-1}',
    },
    required: 'Fraction of initial kinetic energy remaining ($K_f / K_i$)',
    formula: 'V = \\frac{m_1 u_1}{m_1 + m_2}, \\quad \\frac{K_f}{K_i} = \\frac{m_1}{m_1 + m_2}',
    steps: [
      'Initial kinetic energy of the system: $K_i = \\frac{1}{2}m_1 u_1^2 = \\frac{1}{2}(4 \\times 10^4)(3)^2 = 1.8 \\times 10^5\\text{ J} = 180\\text{ kJ}$.',
      'Apply conservation of linear momentum to find common velocity $V$ after inelastic coupling:',
      '$$m_1 u_1 = (m_1 + m_2)V \\implies (4 \\times 10^4)(3) = (4 \\times 10^4 + 2 \\times 10^4)V$$',
      '$$12 \\times 10^4 = 6 \\times 10^4 V \\implies V = \\frac{12}{6} = 2\\text{ ms}^{-1}$$',
      'Calculate final kinetic energy of the coupled combination:',
      '$$K_f = \\frac{1}{2}(m_1 + m_2)V^2 = \\frac{1}{2}(6 \\times 10^4)(2)^2 = \\frac{1}{2}(6 \\times 10^4)(4) = 1.2 \\times 10^5\\text{ J} = 120\\text{ kJ}$$',
      'Compute the fraction of initial kinetic energy remaining:',
      '$$\\frac{K_f}{K_i} = \\frac{120\\text{ kJ}}{180\\text{ kJ}} = \\frac{12}{18} = \\frac{2}{3}$$',
    ],
    result: '\\frac{K_f}{K_i} = \\frac{2}{3}',
    explanation: 'In this completely inelastic collision, exactly two-thirds (66.7%) of the initial kinetic energy is retained as translational motion, while one-third (33.3%, 60 kJ) is converted into heat and deformation of the couplers.',
  },
  {
    id: 'q-31',
    questionNumber: 31,
    category: 'numerical',
    title: 'Ballistic Pendulum Vertical Rise Height',
    prompt: 'A bullet of mass 0.010 kg is fired vertically with a velocity of 100 ms^{-1} into a wooden block of mass 0.190 kg suspended by a long string above the gun. If the bullet is embedded in the block, through what height does the block move? (Take g = 10 ms^{-2}) (Ans: 1.25 m)',
    given: {
      'Bullet mass ($m$)': '0.010\\text{ kg}',
      'Bullet velocity ($u$)': '100\\text{ ms}^{-1}',
      'Block mass ($M$)': '0.190\\text{ kg}',
      'Combined mass': 'm + M = 0.010 + 0.190 = 0.200\\text{ kg}',
    },
    required: 'Height reached ($h$)',
    formula: 'V = \\frac{mu}{m + M}, \\quad h = \\frac{V^2}{2g}',
    steps: [
      'Stage 1: Inelastic impact. Linear momentum is conserved during bullet embedding:',
      '$$mu = (m + M)V \\implies 0.010 \\times 100 = 0.200 \\times V$$',
      '$$1.0 = 0.200 V \\implies V = \\frac{1.0}{0.200} = 5.0\\text{ ms}^{-1}$$',
      'Stage 2: Gravitational swing. After embedding, the system swings upward under conservative gravity:',
      '$$\\frac{1}{2}(m + M)V^2 = (m + M)gh \\implies h = \\frac{V^2}{2g}$$',
      'Substitute $V = 5.0\\text{ ms}^{-1}$ and $g = 10\\text{ ms}^{-2}$:',
      '$$h = \\frac{5.0^2}{2 \\times 10} = \\frac{25}{20} = 1.25\\text{ m}$$',
      '(Note: Using standard $g = 9.8\\text{ ms}^{-2}$ yields $h = \\frac{25}{19.6} \\approx 1.275\\text{ m}$).',
    ],
    result: 'h = 1.25\\text{ m}',
    explanation: 'The initial collision reduces speed to 5 m/s, which then converts into 1.25 m of gravitational potential elevation rise.',
  },
  {
    id: 'q-32',
    questionNumber: 32,
    category: 'numerical',
    title: 'Vehicle Braking Force & Incline Engine Power',
    prompt: 'A vehicle of mass 2000 kg travelling at 10 ms^{-1} on a horizontal surface is brought to rest at a distance of 12.5 m by the action of its brakes. Calculate the average retarding force. What power must the engine develop in order to take the vehicle up an incline of 1 in 10 at a constant speed of 10 ms^{-1}, if the frictional resistance is equal to 200N? (Take g = 10 ms^{-2}) (Ans: 8000N, 22kW)',
    given: {
      'Vehicle mass ($m$)': '2000\\text{ kg}',
      'Initial speed ($u$)': '10\\text{ ms}^{-1}',
      'Stopping distance ($s$)': '12.5\\text{ m}',
      'Incline slope ($\\sin\\theta$)': '1 / 10 = 0.1',
      'Frictional resistance ($f$)': '200\\text{ N}',
    },
    required: 'Average retarding force ($F_{\\text{retard}}$) and incline power ($P$)',
    formula: 'F_{\\text{retard}} = \\frac{mu^2}{2s}, \\quad P = (f + mg\\sin\\theta)v',
    steps: [
      'Part 1: Average retarding force from brakes using Work-Energy Theorem:',
      '$$W = \\Delta K \\implies F_{\\text{retard}} \\cdot s = \\frac{1}{2}mu^2$$',
      '$$F_{\\text{retard}} = \\frac{m u^2}{2s} = \\frac{2000 \\times 10^2}{2 \\times 12.5} = \\frac{200,000}{25} = 8000\\text{ N}$$',
      'Part 2: Power to climb incline of 1 in 10 at $10\\text{ ms}^{-1}$ (with $g = 10\\text{ ms}^{-2}$):',
      'Component of weight down the incline: $W_{\\parallel} = mg\\sin\\theta = 2000 \\times 10 \\times 0.1 = 2000\\text{ N}$.',
      'Total driving force needed: $F_{\\text{engine}} = f + W_{\\parallel} = 200 + 2000 = 2200\\text{ N}$.',
      'Engine power required: $P = F_{\\text{engine}} \\cdot v = 2200 \\times 10 = 22,000\\text{ W} = 22\\text{ kW}$.',
      '(Note: Using standard $g = 9.8\\text{ ms}^{-2}$ gives $W_{\\parallel} = 1960\\text{ N} \\implies F = 2160\\text{ N} \\implies P = 21.6\\text{ kW}$).',
    ],
    result: 'F_{\\text{retard}} = 8000\\text{ N}, \\quad P = 22\\text{ kW}',
    explanation: 'Braking dissipates the 100 kJ of kinetic energy with an 8 kN force; climbing the steep incline requires 22 kW of steady engine output.',
  },
  {
    id: 'q-33',
    questionNumber: 33,
    category: 'structured',
    title: 'Work on a Physics Book Across a Tabletop',
    prompt: 'You push your physics book 1.50 m along a horizontal tabletop with a horizontal force of 2.40 N. The opposing force of friction is 0.600 N. (a) How much work does your 2.40 N force do on the book? (b) What is the work done on the book by the friction force? (c) What is the total work done on the book? (Ans: (a) 3.6J, (b) -0.9J, (c) 2.7J)',
    subparts: [
      {
        label: '(a)',
        prompt: 'How much work does your 2.40 N force do on the book?',
        answer: 'The pushing force does $+3.60\\text{ J}$ of work on the book.',
        steps: [
          'Given: applied horizontal force $F = 2.40\\text{ N}$, displacement $d = 1.50\\text{ m}$.',
          'Because force is in the direction of displacement ($\\theta = 0^\\circ$):',
          '$$W_F = F \\cdot d = 2.40\\text{ N} \\times 1.50\\text{ m} = 3.60\\text{ J}$$',
        ],
        result: 'W_F = 3.6\\text{ J}',
      },
      {
        label: '(b)',
        prompt: 'What is the work done on the book by the friction force?',
        answer: 'The friction force does $-0.90\\text{ J}$ of work on the book.',
        steps: [
          'Given: opposing friction force $f = 0.600\\text{ N}$, displacement $d = 1.50\\text{ m}$.',
          'Because friction acts opposite to displacement ($\\theta = 180^\\circ$, $\\cos 180^\\circ = -1$):',
          '$$W_f = -f \\cdot d = -0.600\\text{ N} \\times 1.50\\text{ m} = -0.90\\text{ J}$$',
        ],
        result: 'W_f = -0.9\\text{ J}',
      },
      {
        label: '(c)',
        prompt: 'What is the total work done on the book?',
        answer: 'The total net work done on the book is $+2.70\\text{ J}$.',
        steps: [
          'Total work is the algebraic sum of work done by all acting forces:',
          '$$W_{\\text{total}} = W_F + W_f = 3.60\\text{ J} + (-0.90\\text{ J}) = 2.70\\text{ J}$$',
          'Alternatively, using net force: $F_{\\text{net}} = F - f = 2.40 - 0.600 = 1.80\\text{ N}$, so $W_{\\text{net}} = 1.80 \\times 1.50 = 2.70\\text{ J}$.',
        ],
        result: 'W_{\\text{total}} = 2.7\\text{ J}',
      },
    ],
  },
  {
    id: 'q-34',
    questionNumber: 34,
    category: 'numerical',
    title: 'Light Bulb Hourly Energy & Equivalent Human Running Speed',
    prompt: 'How many joules of energy does a 100-watt light bulb use per hour? How fast would a 70 kg person have to run to have that amount of energy? (Ans: 3.6 × 10^5 J, 100 ms^{-1})',
    given: {
      'Bulb power ($P$)': '100\\text{ W}',
      'Time interval ($t$)': '1\\text{ hour} = 3600\\text{ s}',
      'Person mass ($m$)': '70\\text{ kg}',
    },
    required: 'Electrical energy ($E$) and equivalent running speed ($v$)',
    formula: 'E = P \\times t, \\quad E = \\frac{1}{2}mv^2 \\implies v = \\sqrt{\\frac{2E}{m}}',
    steps: [
      'Calculate energy consumed by the 100-watt bulb in one hour:',
      '$$E = P \\times t = 100\\text{ W} \\times 3600\\text{ s} = 360,000\\text{ J} = 3.6 \\times 10^5\\text{ J}$$',
      'Equate this energy to the kinetic energy of a $70\\text{ kg}$ person:',
      '$$\\frac{1}{2}mv^2 = E \\implies \\frac{1}{2}(70) v^2 = 3.6 \\times 10^5$$',
      '$$35 v^2 = 360,000 \\implies v^2 = \\frac{360,000}{35} \\approx 10285.7\\text{ m}^2\\text{s}^{-2}$$',
      '$$v = \\sqrt{10285.7} \\approx 101.42\\text{ ms}^{-1} \\approx 100\\text{ ms}^{-1}$$',
    ],
    result: 'E = 3.6 \\times 10^5\\text{ J}, \\quad v \\approx 100\\text{ ms}^{-1} \\text{ (365 km/h)}',
    explanation: 'One hour of 100 W bulb operation consumes 360 kJ, which corresponds to a person sprinting at an extraordinary 101 m/s (roughly one-third the speed of sound).',
  },
  {
    id: 'q-35',
    questionNumber: 35,
    category: 'numerical',
    title: 'Football Kick Contact Distance for Speed Acceleration',
    prompt: 'A ball with a mass 0.420 kg is initially moving with a speed of 2.00 ms^{-1}. A player kicks the ball, exerting a constant force of magnitude 40.0N in the same direction as the ball\'s motion. Over what distance must her foot be in contact with the ball to increase the ball\'s speed to 6.00 ms^{-1}? (Ans: 0.168 m)',
    given: {
      'Ball mass ($m$)': '0.420\\text{ kg}',
      'Initial speed ($u$)': '2.00\\text{ ms}^{-1}',
      'Final speed ($v$)': '6.00\\text{ ms}^{-1}',
      'Applied force ($F$)': '40.0\\text{ N}',
    },
    required: 'Contact distance ($d$)',
    formula: 'W = \\Delta K \\implies F \\cdot d = \\frac{1}{2}m(v^2 - u^2)',
    steps: [
      'Calculate the change in kinetic energy of the ball:',
      '$$\\Delta K = \\frac{1}{2}m(v^2 - u^2) = \\frac{1}{2}(0.420)(6.00^2 - 2.00^2) = 0.210 \\times (36.0 - 4.0) = 0.210 \\times 32.0 = 6.72\\text{ J}$$',
      'By the Work-Energy Theorem, the work done by the kicking force equals this kinetic energy change:',
      '$$W = F \\cdot d = \\Delta K \\implies 40.0 \\times d = 6.72$$',
      'Solve for the contact distance $d$:',
      '$$d = \\frac{6.72}{40.0} = 0.168\\text{ m} = 16.8\\text{ cm}$$',
    ],
    result: 'd = 0.168\\text{ m} \\text{ (16.8 cm)}',
    explanation: 'Exerting 40 N over a distance of 16.8 cm delivers the 6.72 J required to triple the ball speed from 2 m/s to 6 m/s.',
  },
  {
    id: 'q-36',
    questionNumber: 36,
    category: 'structured',
    title: 'Block of Ice Acceleration & Coasting Motion',
    prompt: 'A worker applies a constant horizontal force of 80N to a block of ice on a smooth horizontal floor. The frictional force is negligible. The block starts from rest and moves 11 m in 5 s. (i) What is the mass of the block of ice? (ii) If the worker stops pushing at the end of 5 s, how far does the block move in the next 5 s? (Ans: 90.9 kg, 22m)',
    subparts: [
      {
        label: '(i)',
        prompt: 'What is the mass of the block of ice?',
        answer: 'The mass of the block of ice is $90.91\\text{ kg} \\approx 90.9\\text{ kg}$.',
        steps: [
          'Given: initial velocity $u = 0$, displacement $s_1 = 11\\text{ m}$, time $t_1 = 5\\text{ s}$, force $F = 80\\text{ N}$.',
          'From kinematics: $s_1 = ut_1 + \\frac{1}{2}at_1^2 \\implies 11 = 0 + \\frac{1}{2}a(5)^2 = 12.5 a$.',
          'Calculate acceleration: $a = \\frac{11}{12.5} = 0.88\\text{ ms}^{-2}$.',
          'By Newton\'s second law, mass is $m = \\frac{F}{a} = \\frac{80}{0.88} \\approx 90.91\\text{ kg} \\approx 90.9\\text{ kg}$.',
        ],
        result: 'm = 90.9\\text{ kg}',
      },
      {
        label: '(ii)',
        prompt: 'If the worker stops pushing at the end of 5 s, how far does the block move in the next 5 s?',
        answer: 'The block moves an additional $22\\text{ m}$ during the next $5\\text{ s}$.',
        steps: [
          'Calculate velocity attained at the end of the first $5\\text{ s}$:',
          '$$v = u + at = 0 + (0.88 \\times 5) = 4.40\\text{ ms}^{-1}$$',
          'When the worker stops pushing, net horizontal force becomes zero on the frictionless floor ($F_{\\text{net}} = 0$).',
          'By Newton\'s first law, the block coasts with constant velocity $v = 4.40\\text{ ms}^{-1}$ for the next $t_2 = 5\\text{ s}$:',
          '$$s_2 = v \\times t_2 = 4.40\\text{ ms}^{-1} \\times 5\\text{ s} = 22.0\\text{ m}$$',
        ],
        result: 's_2 = 22\\text{ m}',
      },
    ],
  },
  {
    id: 'q-37',
    questionNumber: 37,
    category: 'numerical',
    title: 'Maximum Compression of a Spring by Moving Box',
    prompt: 'A 6.0 kg box moving at 3.0 ms^{-1} on a horizontal, frictionless surface runs into a light spring of force constant 75 N/cm. Use the work-energy theorem to find the maximum compression of the spring. (Ans: 0.085m)',
    given: {
      'Box mass ($m$)': '6.0\\text{ kg}',
      'Speed ($v$)': '3.0\\text{ ms}^{-1}',
      'Spring constant ($k$)': '75\\text{ N/cm} = 75 \\times 100\\text{ N/m} = 7500\\text{ N/m}',
    },
    required: 'Maximum spring compression ($x_{\\max}$)',
    formula: '\\frac{1}{2}mv^2 = \\frac{1}{2}kx_{\\max}^2 \\implies x_{\\max} = v\\sqrt{\\frac{m}{k}}',
    steps: [
      'Convert the spring constant to SI units: $k = 75\\text{ N/cm} = 7500\\text{ N/m}$.',
      'Initial kinetic energy of the box: $K_i = \\frac{1}{2}mv^2 = \\frac{1}{2}(6.0)(3.0)^2 = 3.0 \\times 9.0 = 27.0\\text{ J}$.',
      'At maximum compression $x_{\\max}$, the box momentarily comes to rest ($v = 0$). By the Work-Energy Theorem, the work done by the opposing spring force ($- \\frac{1}{2}kx_{\\max}^2$) absorbs all initial kinetic energy:',
      '$$\\frac{1}{2}kx_{\\max}^2 = \\frac{1}{2}mv^2 \\implies 7500 x_{\\max}^2 = 54.0 \\implies x_{\\max}^2 = \\frac{54.0}{7500} = 0.0072\\text{ m}^2$$',
      'Solve for $x_{\\max}$:',
      '$$x_{\\max} = \\sqrt{0.0072} \\approx 0.08485\\text{ m} \\approx 0.085\\text{ m} = 8.5\\text{ cm}$$',
    ],
    result: 'x_{\\max} = 0.085\\text{ m} \\text{ (8.5 cm)}',
    explanation: 'The stiff spring absorbs the entire 27 J of kinetic energy within an 8.5 cm compression stroke before bouncing the box backwards.',
  },
  {
    id: 'q-38',
    questionNumber: 38,
    category: 'numerical',
    title: 'Power Per Rider on a Tandem Bicycle',
    prompt: 'A tandem (two-person) bicycle team must overcome a force of 165N to maintain a speed of 9.00 ms^{-1}. Find the power required per rider, assuming that each contributes equally. Express your answer in watts and in horsepower. (Ans: 742.5 watt)',
    given: {
      'Total resistive drag force ($F_{\\text{total}}$)': '165\\text{ N}',
      'Constant speed ($v$)': '9.00\\text{ ms}^{-1}',
      'Number of riders': '2 (equal contribution)',
    },
    required: 'Power required per rider in watts and horsepower ($P_{\\text{rider}}$)',
    formula: 'P_{\\text{total}} = F_{\\text{total}} \\cdot v, \\quad P_{\\text{rider}} = \\frac{P_{\\text{total}}}{2}, \\quad P_{\\text{HP}} = \\frac{P_{\\text{watt}}}{746}',
    steps: [
      'Calculate the total mechanical power output required to propel the tandem bicycle at steady speed:',
      '$$P_{\\text{total}} = F_{\\text{total}} \\times v = 165\\text{ N} \\times 9.00\\text{ ms}^{-1} = 1485.0\\text{ W}$$',
      'Assuming equal effort by both team riders, power per rider is:',
      '$$P_{\\text{rider}} = \\frac{P_{\\text{total}}}{2} = \\frac{1485.0}{2} = 742.5\\text{ W}$$',
      'Express the power in horsepower using $1\\text{ HP} = 746\\text{ W}$:',
      '$$P_{\\text{rider (HP)}} = \\frac{742.5}{746} \\approx 0.995\\text{ HP} \\approx 1.0\\text{ HP}$$',
    ],
    result: 'P_{\\text{rider}} = 742.5\\text{ W} \\approx 1.0\\text{ HP}',
    explanation: 'Each cyclist produces 742.5 W (practically 1 horsepower) of sustained aerodynamic output to maintain 32.4 km/h.',
  },
];

/* ========================================================================= */
/* MODULE 3: SECTION C — PRESCRIBED PROJECT WORK (Projects 5.1 & 5.2)        */
/* ========================================================================= */

export const PHYSICS_CHAPTER5_PROJECT_WORK: ProjectWorkItem[] = [
  {
    id: 'project-5-1',
    title: 'Project 5.1: Study the Nature of Collision Between a Ball and a Floor with Coefficient of Restitution',
    objective: 'Measure the coefficient of restitution (COR) for diverse balls (rubber, tennis, steel) rebounding from a hard floor by measuring release height and rebound height ($e = \\sqrt{h_2 / h_1}$).',
    materials: [
      'Spherical test balls (tennis ball, rubber bouncy ball, solid cricket ball)',
      'Vertical metric measuring tape or metre scale calibrated in millimetres',
      'Rigid horizontal surface (marble, tile, or concrete floor)',
      'High-speed digital camera or smartphone slow-motion sensor (120/240 fps) for precision apex detection',
    ],
    procedure: [
      'Affix the measuring tape vertically against a flat wall, ensuring zero mark aligns precisely with the floor surface.',
      'Hold the test ball gently at initial drop height $h_1$ (e.g. $1.00\\text{ m}$) without imparting initial velocity ($u = 0$).',
      'Release the ball cleanly and record the trajectory with the slow-motion camera.',
      'Record the highest rebound apex height $h_2$ reached after the first bounce.',
      'Calculate impact velocity $u_1 = \\sqrt{2gh_1}$ and rebound velocity $v_1 = \\sqrt{2gh_2}$.',
      'Determine the coefficient of restitution: $e = \\frac{v_1}{u_1} = \\sqrt{\\frac{h_2}{h_1}}$.',
      'Repeat the experiment across multiple drop heights ($0.50\\text{ m}, 0.80\\text{ m}, 1.20\\text{ m}, 1.50\\text{ m}$) and compute the mean $e$.',
    ],
    dataCalculations: [
      'Theoretical formula derivation: For falling from rest, $u^2 = 2gh_1 \\implies u = \\sqrt{2gh_1}$. For vertical rebound to apex, $v^2 = 2gh_2 \\implies v = \\sqrt{2gh_2}$.',
      'Ratio definition: $e = \\frac{v}{u} = \\frac{\\sqrt{2gh_2}}{\\sqrt{2gh_1}} = \\sqrt{\\frac{h_2}{h_1}}$.',
      'Sample data: A rubber ball dropped from $h_1 = 100\\text{ cm}$ rebounding to $h_2 = 64\\text{ cm}$ yields $e = \\sqrt{64/100} = \\sqrt{0.64} = 0.80$.',
    ],
    finalResult: 'e = \\sqrt{h_2 / h_1}. The collision is confirmed inelastic ($0 < e < 1$) because rebound height is strictly less than release height ($h_2 < h_1$), demonstrating that mechanical energy is converted into sound, heat, and internal rubber deformation.',
    notes: 'If $h_2 = h_1$, $e = 1$ (perfectly elastic). If $h_2 = 0$, $e = 0$ (perfectly inelastic). All common macro collisions exhibit $0 < e < 1$.',
  },
  {
    id: 'project-5-2',
    title: 'Project 5.2: Study the Validity of the Work-Energy Theorem for a Heavy Solid Under Free Fall Motion',
    objective: 'Experimentally validate the Work-Energy Theorem ($W = \\Delta K = \\frac{1}{2}mv^2$) by measuring the work done by gravity ($mgh$) on a falling sphere and comparing it with the acquired kinetic energy.',
    materials: [
      'Heavy solid steel sphere (mass measured on digital balance)',
      'Digital electronic balance ($\\pm 0.1\\text{ g}$ accuracy)',
      'Vertical plumb line and metric tape',
      'Photogate timers or high-speed video tracker to determine terminal speed $v$',
      'Padded sand catch cushion to arrest the fall safely',
    ],
    procedure: [
      'Accurately determine the mass $m$ of the steel sphere using the balance.',
      'Position the sphere at a measured vertical height $h$ directly above the photogate sensor.',
      'Release the sphere from rest ($u = 0$) and record the transit time through the photogate beam to compute final speed $v$.',
      'Calculate work done by gravity: $W_{\\text{grav}} = mgh$.',
      'Calculate acquired kinetic energy: $K_f = \\frac{1}{2}mv^2$.',
      'Compare $W_{\\text{grav}}$ and $K_f$ to verify $W = \\Delta K$ within experimental uncertainty limits.',
    ],
    dataCalculations: [
      'Kinematic velocity check: $v^2 = 2gh \\implies v = \\sqrt{2gh}$.',
      'Work evaluation: $W = F \\cdot h = (mg)h = mgh$.',
      'Kinetic energy evaluation: $K_f = \\frac{1}{2}m(\\sqrt{2gh})^2 = \\frac{1}{2}m(2gh) = mgh$.',
      'Experimental percentage agreement: $\\text{Discrepancy} = \\frac{|W - K_f|}{W} \\times 100\\% < 1\\%$.',
    ],
    finalResult: 'The work done by gravity $mgh$ matches the measured kinetic energy $\\frac{1}{2}mv^2$ within experimental error margins, conclusively demonstrating the validity of the Work-Energy Theorem for conservative free fall.',
    notes: 'A dense steel sphere minimizes atmospheric aerodynamic drag, ensuring that non-conservative work by air resistance is negligible over standard laboratory drop heights ($1\\text{--}2\\text{ m}$).',
  },
];

/* ========================================================================= */
/* MODULE 4: IMPORTANT QUESTIONS & CURRICULUM REVISION CARDS (5 Core Cards)  */
/* ========================================================================= */

export const PHYSICS_CHAPTER5_REVISION_CONCEPTS: RevisionConcept[] = [
  {
    id: 'rev-5-1',
    title: 'Work & Zero Work Physical Conditions',
    tag: 'Fundamental Definition',
    summary: 'Mechanical work requires an applied force producing displacement with a component along the force line. Zero work occurs when displacement is zero, force is zero, or force is perpendicular to displacement.',
    bulletPoints: [
      '**General formula:** $W = \\vec{F} \\cdot \\vec{d} = Fd\\cos\\theta$. Only the parallel component $F\\cos\\theta$ performs work.',
      '**Zero displacement ($d = 0$):** Pushing a stationary wall or a guard standing all day produces $W = 0$.',
      '**Perpendicular force ($\\theta = 90^\\circ$):** Carrying a load horizontally along a level platform gives $W = Fd\\cos 90^\\circ = 0$.',
      '**Circular motion:** Centripetal force acts radially inward at $90^\\circ$ to tangential displacement, performing zero work.',
    ],
    keyFormula: 'W = Fd\\cos\\theta, \\quad [W] = [ML^2T^{-2}], \\quad 1\\text{ J} = 1\\text{ N}\\cdot\\text{m} = 1\\text{ kg}\\cdot\\text{m}^2\\cdot\\text{s}^{-2}',
  },
  {
    id: 'rev-5-2',
    title: 'Work-Energy Theorem & Variable Force Integration',
    tag: 'Core Principle',
    summary: 'The net work done by all acting forces on a particle equals the change in its kinetic energy. For variable forces, work equals the area beneath the force-displacement graph.',
    bulletPoints: [
      '**Theorem statement:** $W_{\\text{net}} = K_f - K_i = \\Delta K = \\frac{1}{2}mv^2 - \\frac{1}{2}mu^2$.',
      '**Variable force line integral:** $W = \\int_{x_i}^{x_f} F(x)\\,dx$.',
      '**Spring restoring force:** $F(x) = -kx \\implies W_{\\text{spring}} = -\\frac{1}{2}k(x_f^2 - x_i^2)$.',
      '**Graphical interpretation:** The bounded area between the $F(x)$ curve and the x-axis represents the mechanical work performed.',
    ],
    keyFormula: 'W_{\\text{net}} = \\Delta K, \\quad W = \\int_{x_i}^{x_f} F(x)\\,dx = \\text{Area under } F\\text{--}x \\text{ graph}',
  },
  {
    id: 'rev-5-3',
    title: 'Power & Velocity Relationship',
    tag: 'Energy Transfer Rate',
    summary: 'Power quantifies the temporal rate of energy conversion. Instantaneous power equals the scalar dot product of driving force and instantaneous velocity.',
    bulletPoints: [
      '**Definition:** $P = \\frac{dW}{dt} = \\vec{F} \\cdot \\vec{v} = Fv\\cos\\theta$.',
      '**Watt & Horsepower:** $1\\text{ W} = 1\\text{ J/s}$, $1\\text{ kW} = 1000\\text{ W}$, $1\\text{ HP} = 746\\text{ W}$.',
      '**Uniform acceleration from rest:** Since $v = at$, instantaneous power delivered by constant force $F = ma$ is $P = ma^2 t \\propto t$.',
      '**Constant power cruising:** To maintain constant power at varying speeds, driving force must scale inversely: $F \\propto 1/v$.',
    ],
    keyFormula: 'P = \\vec{F} \\cdot \\vec{v} = Fv\\cos\\theta, \\quad 1\\text{ HP} = 746\\text{ W}',
  },
  {
    id: 'rev-5-4',
    title: 'Conservation of Mechanical Energy & Friction Dissipation',
    tag: 'Conservation Law',
    summary: 'In an isolated system governed by conservative forces, total mechanical energy $E = K + U$ is invariant. Friction performs negative work, dissipating mechanical energy into heat.',
    bulletPoints: [
      '**Conservative free fall:** At all heights during descent, $E_A = E_B = E_C = mgh = \\text{constant}$.',
      '**Simple pendulum:** Continuous interchange between extreme potential energy ($mgh$) and lowest kinetic energy ($\\frac{1}{2}mv^2$).',
      '**Real-world accounting with friction:** $K_f + U_f = K_i + U_i + W_f$, where $W_f = -f_k s < 0$.',
      '**Path independence:** Work done by a conservative force depends strictly on endpoints ($W_1 = W_2 = W_3$), and closed-path work is zero ($\\oint \\vec{F} \\cdot d\\vec{s} = 0$).',
    ],
    keyFormula: 'K_i + U_i = K_f + U_f, \\quad E_f = E_i + W_f',
  },
  {
    id: 'rev-5-5',
    title: 'Collisions & Coefficient of Restitution',
    tag: 'Mechanics & Impulse',
    summary: 'All collisions conserve linear momentum. Elastic collisions conserve kinetic energy ($e = 1$), while inelastic collisions dissipate kinetic energy into non-mechanical forms ($0 \\le e < 1$).',
    bulletPoints: [
      '**Coefficient of Restitution (COR):** $e = \\frac{v_2 - v_1}{u_1 - u_2} = \\frac{\\text{relative separation speed}}{\\text{relative approach speed}}$.',
      '**1D Elastic collision velocities:** $v_1 = \\frac{m_1-m_2}{m_1+m_2}u_1 + \\frac{2m_2}{m_1+m_2}u_2$ and $v_2 = \\frac{2m_1}{m_1+m_2}u_1 + \\frac{m_2-m_1}{m_1+m_2}u_2$.',
      '**Equal masses ($m_1 = m_2$):** Colliding bodies exchange velocities ($v_1 = u_2, v_2 = u_1$).',
      '**Ball rebound height:** For a ball dropped from $h_1$ rebounding to $h_2$ on a hard floor, $e = \\sqrt{h_2 / h_1}$.',
    ],
    keyFormula: 'e = \\frac{v_2 - v_1}{u_1 - u_2}, \\quad e = \\sqrt{\\frac{h_2}{h_1}}',
  },
];
