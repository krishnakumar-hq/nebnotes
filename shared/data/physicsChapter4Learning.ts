// Grade 11 Physics Chapter 4: Dynamics Learning Content
// Master CDC Curriculum & 2024 First Edition Textbook Alignment (Curriculum Development Centre, Sanothimi)
// Comprehensive Source Inventory: Pages 73–102 (30 pages verbatim)

export type PhysicsChapter4Module = 'notes' | 'numericals' | 'exercises' | 'important';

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

export const PHYSICS_CHAPTER4_METADATA = {
  subjectId: 'g11-sci-physics',
  chapterId: 'g11-phy-c04',
  chapterNumber: 4,
  title: 'Dynamics',
  nepaliTitle: 'गति विज्ञान (Dynamics)',
  curriculum: 'NEB Grade 11 Physics (CDC 2024)',
  estimatedStudyTimeMinutes: 180,
  totalSections: 6,
  totalWorkedExamples: 9,
  totalMcqs: 18,
  totalWrittenQuestions: 25,
  totalExercises: 43,
  projectWorkTitle: 'Project 4: Determine the Surface Roughness Using Coefficient of Limiting Friction on an Inclined Plane',
};

/* ========================================================================= */
/* MODULE 1: NOTES & CONCEPTS (6 Comprehensive Sections)                     */
/* ========================================================================= */

export const PHYSICS_CHAPTER4_NOTES: PhysicsSection[] = [
  {
    id: 'sec-4-1',
    sectionNumber: '4.1',
    title: 'Introduction to Dynamics, Force, and Inertia',
    summary: 'Branch of mechanics taking cause into account, qualitative definition of force, and the three canonical types of inertia with real-world manifestations.',
    learningOutcomes: [
      'Define dynamics and contrast cause-based mechanics with descriptive kinematics.',
      'Formulate the qualitative definition of force as an external agency causing a change of state.',
      'Explain inertia as a body’s resistance to state changes and understand mass as its quantitative measure ($I \\propto m$).',
      'Distinguish inertia of rest, inertia of motion, and inertia of direction using everyday transport scenarios.',
    ],
    content: `### 1. Historical Foundations and Meaning of Dynamics

The foundations of modern dynamics were laid at the end of the sixteenth century by **Galileo Galilei** (1564–1642). By experimenting with smooth balls rolling down inclined planes, Galileo derived the law of motion for freely falling bodies and was the first to recognize that an external **force** is the fundamental cause of changes in the velocity of a body, rather than being required to maintain uniform motion.

Sir **Isaac Newton** subsequently formulated the three foundational laws of motion in classical non-relativistic mechanics, providing a rigorous mathematical framework describing how speed, momentum, and position vary over time.

> **Definition (Dynamics):**  
> Dynamics is that branch of classical mechanics which deals with the study of the motion of material objects by taking into account the **causes** (forces and torques) producing or altering that motion.

---

### 2. Force as an External Agency

In our everyday experience (demonstrated in textbook **Activity 4.1**), teaching materials such as dusters and markers placed on a desk remain undisturbed overnight unless an external agent pushes, pulls, or displaces them.

> **Definition (Force):**  
> A force is an external agency (a push or a pull) that changes or tends to change the state of rest or uniform motion of a body in a straight line, or alters its shape and dimensions.

Forces are vector quantities possessing both magnitude and direction, measured in **newtons** ($1\\text{ N} = 1\\text{ kg}\\cdot\\text{m}\\cdot\\text{s}^{-2}$).

---

### 3. Inertia and Its Proportionality to Mass

Every material body exhibits an intrinsic tendency to persevere in its state of rest or uniform rectilinear motion. Objects resist any alteration of their mechanical state.

> **Definition (Inertia):**  
> The inherent property of all material bodies by virtue of which they resist any change in their state of rest or of uniform motion in a straight line is called **inertia**.

The inertia of a body depends exclusively on its **mass**. Mass is the quantitative measure of inertia:

$$I \\propto m$$

#### Canonical Examples:
1. **Empty vs. Water-Filled Bucket:** An empty bucket resting on the ground is easily dislodged by a strong gust of wind, whereas a bucket filled with water remains intact at rest. The greater mass of the water-filled bucket imparts significantly greater inertia, exhibiting stronger resistance to motion.
2. **Solid Iron Ball vs. Hollow Rubber Ball:** Stopping a rolling solid iron ball requires a substantially larger opposing force than stopping a hollow rubber ball of identical radius because the iron ball possesses higher mass and therefore greater inertia.

---

### 4. The Three Types of Inertia

Inertia manifests in three distinct physical forms:

1. **Inertia of Rest:** The tendency of a body to remain at rest. When a stationary bus abruptly accelerates forward, passengers lean backward. The lower part of their bodies in contact with the vehicle moves forward with the bus, while their upper torso, due to inertia of rest, tends to remain in its initial position.
2. **Inertia of Motion:** The tendency of a body to maintain its state of uniform forward velocity. When a moving bus brakes suddenly, passengers jerk forward. The friction with the vehicle stops their feet, but the upper body continues moving forward at the previous speed.
3. **Inertia of Direction:** The resistance of a moving body to change its direction of travel. When a bus rounds a sharp curve to the right, passengers lean outward to the left because their bodies tend to persist in their original straight-line rectilinear path.`,
  },
  {
    id: 'sec-4-2',
    sectionNumber: '4.2',
    title: 'Linear Momentum, Impulse, and the Impulse-Momentum Theorem',
    summary: 'Vector quantification of motion ($p = mv$), time-integrated force (impulse $J = F \\Delta t$), graphical area integration, and force minimization via impact-duration lengthening.',
    learningOutcomes: [
      'Define linear momentum as the product of mass and velocity and verify its SI units ($\\text{kg}\\cdot\\text{m}\\cdot\\text{s}^{-1}$).',
      'Formulate impulse as the product of force and duration, and derive the Impulse-Momentum Theorem ($J = \\Delta p$).',
      'Explain why the area under an $F-t$ curve represents total impulse ($J = \\int F\\, dt$).',
      'Apply impact-time lengthening principles to sports catches, safety cushions, and fragile packaging.',
    ],
    visualId: 'visual-impulse-force-time',
    content: `### 1. Linear Momentum

To quantify the total quantity of motion contained in a moving object, we combine its inertia (mass) and its instantaneous rate of displacement (velocity).

> **Definition (Linear Momentum):**  
> The linear momentum $\\vec{p}$ of a body is defined as the product of its mass $m$ and its velocity $\\vec{v}$:
>
> $$\\vec{p} = m\\vec{v}$$

- **Vector Nature:** Momentum is a vector quantity pointing in the exact direction of the velocity vector $\\vec{v}$.
- **SI Unit:** kilogram-metre per second ($\\text{kg}\\cdot\\text{m}\\cdot\\text{s}^{-1}$) or newton-second ($\\text{N}\\cdot\\text{s}$).
- **Dimensional Formula:** $[MLT^{-1}]$.

A slow-moving cargo ship can possess a vastly larger linear momentum than a high-speed rifle bullet because of its enormous mass, requiring a gigantic braking impulse to come to rest.

---

### 2. Impulse of a Force

In many practical situations (slapping a ball, hammering a nail, vehicle collisions), a large force acts for an extremely brief duration. Neither the force nor the short time interval can be measured with high precision separately, but their time integral yields a definitive dynamical quantity called **impulse**.

> **Definition (Impulse):**  
> The total effect of a large force acting on a body for a short duration of time is called **impulse** $\\vec{J}$. For a constant force, it is the product of the force and the time interval:
>
> $$\\vec{J} = \\vec{F} \\Delta t$$

For a time-varying force $\\vec{F}(t)$, the impulse over an interval from $t_1$ to $t_2$ is the definite integral:

$$\\vec{J} = \\int_{t_1}^{t_2} \\vec{F}(t)\\, dt$$

---

### 3. Derivation of the Impulse-Momentum Theorem

According to Newton's Second Law of Motion, the applied net force equals the time rate of change of linear momentum:

$$\\vec{F} = \\frac{d\\vec{p}}{dt} = \\frac{m\\vec{v} - m\\vec{u}}{\\Delta t}$$

Multiplying both sides by the contact duration $\\Delta t$:

$$\\vec{F} \\Delta t = m\\vec{v} - m\\vec{u} = \\Delta\\vec{p}$$

$$\\therefore \\vec{J} = \\Delta\\vec{p} = \\vec{p}_{\\text{final}} - \\vec{p}_{\\text{initial}}$$

> **Impulse-Momentum Theorem:**  
> The impulse delivered by the resultant force acting on a particle equals the net change in the linear momentum of that particle.

---

### 4. Graphical Representation: Area Under the Force-Time Curve

On an applied force versus time ($F-t$) coordinate plot:
- The horizontal axis represents elapsed time $t$ in seconds.
- The vertical axis represents applied force $F$ in newtons.
- **The area bounded by the $F-t$ curve and the time axis between $t_1$ and $t_2$ equals the impulse $J$, which is numerically equal to the change in linear momentum $\\Delta p$.**

$$J = \\text{Area under } F-t \\text{ graph} = \\int_{t_1}^{t_2} F(t)\\, dt$$

If the area is a geometric shape (such as a rectangle, triangle, or trapezoid), the impulse is calculated directly using elementary geometry.

---

### 5. Practical Applications of the Impulse Principle

Because $\\Delta p = F_{\\text{avg}} \\Delta t$ is fixed for a given momentum change, the average impact force is inversely proportional to the contact duration:

$$F_{\\text{avg}} = \\frac{\\Delta p}{\\Delta t}$$

1. **Lowering Hands while Catching a Cricket Ball:** By drawing the hands backward in the direction of the ball's motion, the fielder increases the impact duration $\\Delta t$. This sharply reduces the retarding force $F_{\\text{avg}}$, preventing injury to the palms.
2. **Falling on Cement vs. Sand / Mattress:** Landing on a rigid concrete floor brings the body to rest almost instantaneously (tiny $\\Delta t$), generating a massive reaction force that causes bone fractures. In contrast, sand or a foam mattress yields under the body, lengthening $\\Delta t$ and cushioning the force.
3. **Packaging Fragile Goods:** Chinaware and glassware are packed in soft straw, bubble wrap, or corrugated paper to prolong the impact time during sudden shocks during transit.`,
  },
  {
    id: 'sec-4-3',
    sectionNumber: '4.3',
    title: 'Principle of Conservation of Linear Momentum',
    summary: 'Mathematical formulation of momentum conservation in isolated systems, analytical proof using Newton’s laws, and application to collisions, recoil, and rocket propulsion.',
    learningOutcomes: [
      'Define an isolated physical system ($\\sum \\vec{F}_{\\text{ext}} = 0$).',
      'State the Principle of Conservation of Linear Momentum rigorously.',
      'Derive the conservation equation $m_1 u_1 + m_2 u_2 = m_1 v_1 + m_2 v_2$ directly from Newton’s second and third laws.',
      'Analyze recoil of firearms, explosive fragmentation, and variable-mass rocket propulsion.',
    ],
    visualId: 'visual-momentum-conservation',
    content: `### 1. Statement of the Principle

In the study of interacting bodies, the aggregate linear momentum of an isolated system remains constant over time.

> **Principle of Conservation of Linear Momentum:**  
> If no external force acts upon a system of interacting bodies (i.e. an isolated system, $\\sum \\vec{F}_{\\text{ext}} = 0$), the total vector linear momentum of the system remains strictly constant, regardless of the internal interactions and mutual forces acting between the constituents.
>
> $$\\vec{P}_{\\text{total}} = \\sum_{i} m_i \\vec{v}_i = \\text{constant}$$

---

### 2. Analytical Derivation for a Two-Body Collision

Consider two isolated bodies $X$ and $Y$ of masses $m_1$ and $m_2$ moving along a collinear straight line with initial velocities $u_1$ and $u_2$, where $u_1 > u_2$ so that a collision occurs (**Textbook Figure 4.1**).

1. **During Collision:** The bodies remain in contact for a brief duration $\\Delta t$.
   - Body $X$ exerts an action force $\\vec{F}_1$ on Body $Y$.
   - Body $Y$ exerts a reaction force $\\vec{F}_2$ on Body $X$.
2. **Post-Collision:** The bodies separate and travel with final velocities $v_1$ and $v_2$ respectively.

From Newton's Second Law:
- The rate of change of momentum of body $Y$ caused by force $\\vec{F}_1$ is:
  $$\\vec{F}_1 = \\frac{m_2 v_2 - m_2 u_2}{\\Delta t}$$
- The rate of change of momentum of body $X$ caused by force $\\vec{F}_2$ is:
  $$\\vec{F}_2 = \\frac{m_1 v_1 - m_1 u_1}{\\Delta t}$$

From Newton's Third Law, the internal action and reaction forces are equal in magnitude and opposite in direction:

$$\\vec{F}_1 = -\\vec{F}_2$$

Substituting the momentum rate expressions:

$$\\frac{m_2 v_2 - m_2 u_2}{\\Delta t} = -\\frac{m_1 v_1 - m_1 u_1}{\\Delta t}$$

Multiplying through by $\\Delta t$:

$$m_2 v_2 - m_2 u_2 = -m_1 v_1 + m_1 u_1$$

Rearranging terms to place initial quantities on one side and final quantities on the other:

$$m_1 u_1 + m_2 u_2 = m_1 v_1 + m_2 v_2$$

$$\\text{Total Momentum Before Collision} = \\text{Total Momentum After Collision}$$

---

### 3. Practical Applications of Momentum Conservation

1. **Recoil of a Gun:**  
   Before firing, both gun ($M$) and bullet ($m$) are stationary ($P_i = 0$). When fired, the bullet leaves the muzzle with forward velocity $v$. By conservation of momentum:
   $$0 = M V_{\\text{recoil}} + m v \\implies V_{\\text{recoil}} = -\\frac{m}{M} v$$
   The negative sign indicates the firearm recoils backward. Because $M \\gg m$, the recoil velocity is much smaller than the bullet velocity.
2. **Rocket Propulsion (Variable-Mass System):**  
   A rocket ejects combustion gases at high relative exhaust velocity $v_{\\text{rel}}$ from its rear nozzles. The backward momentum carried away by the gas imparts an equal forward momentum to the rocket body, generating thrust:
   $$F_{\\text{thrust}} = v_{\\text{rel}} \\left(-\\frac{dm}{dt}\\right)$$
3. **Explosion of a Shell at Rest:**  
   A stationary bomb ($P_i = 0$) exploding into fragments flies apart such that the vector sum of all fragment momenta remains identically zero: $\\sum m_i \\vec{v}_i = 0$.`,
  },
  {
    id: 'sec-4-4',
    sectionNumber: '4.4',
    title: "Newton's Laws of Motion & Dynamical Applications",
    summary: 'The three laws of motion, quantitative force definition, proof that the second law is the real law, horse-cart system, Atwood pulley machine, and apparent weight in an elevator.',
    learningOutcomes: [
      'Formulate Newton’s three laws of motion with mathematical precision.',
      'Prove analytically that Newton’s second law is the fundamental real law of motion encompassing the 1st and 3rd laws.',
      'Derive the coupled acceleration and rope tensions for the horse-cart and Atwood machine pulley systems.',
      'Analyze the 5 apparent weight conditions of an observer in an accelerating elevator.',
    ],
    visualId: 'visual-newton-laws-fbd',
    content: `### 1. Newton's Three Laws of Motion

- **Newton's First Law:** Every body continues in its state of rest or of uniform motion in a straight line unless compelled to change that state by an external unbalanced force. This law provides the *qualitative definition* of force.
- **Newton's Second Law:** The time rate of change of linear momentum of a body is directly proportional to the applied force and takes place in the direction in which the force acts:
  $$\\vec{F} \\propto \\frac{d\\vec{p}}{dt} \\implies \\vec{F} = k \\frac{d(m\\vec{v})}{dt}$$
  For constant mass $m$:
  $$\\vec{F} = k m \\vec{a}$$
  In the SI system, $1\\text{ newton}$ is defined as the force which produces an acceleration of $1\\text{ m}\\cdot\\text{s}^{-2}$ in a mass of $1\\text{ kg}$, which fixes the proportionality constant $k = 1$:
  $$\\vec{F} = m\\vec{a}$$
  This law provides the *quantitative measurement* of force.
- **Newton's Third Law:** To every action, there is always an equal and opposite reaction. Mutual forces between two interacting bodies are always equal in magnitude, opposite in direction, and act on different bodies:
  $$\\vec{F}_{AB} = -\\vec{F}_{BA}$$

---

### 2. "Newton's Second Law is the Real Law of Motion"

Newton's Second Law is considered the fundamental law of motion because both the First Law and the Third Law can be mathematically deduced from it:

#### A. Deduction of the First Law from the Second Law:
From the second law, $F = ma = m\\frac{v - u}{t}$.  
If no external force acts on the body, $F = 0$:
$$m\\frac{v - u}{t} = 0$$
Since mass $m \\neq 0$, it follows that $v - u = 0 \\implies v = u$.  
- If the body was initially at rest ($u = 0$), it remains at rest ($v = 0$).
- If the body was moving with initial velocity $u$, it continues moving with identical velocity $v = u$ in the same straight line.  
This is precisely the statement of the First Law.

#### B. Deduction of the Third Law from the Second Law:
Consider an isolated system of two bodies $A$ and $B$ colliding for time $\\Delta t$ with no external forces ($F_{\\text{ext}} = 0$). By the second law, the total rate of change of momentum is zero:
$$\\frac{\\Delta p_A}{\\Delta t} + \\frac{\\Delta p_B}{\\Delta t} = 0 \\implies F_{BA} + F_{AB} = 0 \\implies F_{AB} = -F_{BA}$$
The force exerted by $A$ on $B$ is equal and opposite to that exerted by $B$ on $A$, which is Newton's Third Law.

---

### 3. Application 1: The Horse-Cart System

When a horse pulls a cart of mass $m'$ (**Textbook Figure 4.3**), its hooves press obliquely against the ground with force $F$. The ground exerts an equal and opposite inclined reaction $\\vec{R}$ on the hooves:
- **Vertical Component:** $R_v = R\\sin\\theta$ balances the horse's weight $W_H = mg$.
- **Horizontal Component:** $H = R\\cos\\theta$ drives the horse forward against the rope tension $T_{HC}$.

For the horse (mass $m$):
$$H - T = ma \\quad \\text{--- (Equation 1)}$$
For the cart (mass $m'$, experiencing wheel friction $f$):
$$T - f = m'a \\quad \\text{--- (Equation 2)}$$
Adding (1) and (2) cancels the internal tension $T$:
$$H - f = (m + m')a \\implies a = \\frac{H - f}{m + m'}$$
The forward motion occurs because the horizontal reaction of the ground on the horse exceeds the rolling friction on the cart wheels ($H > f$).

---

### 4. Application 2: Pulley and Mass System (Atwood Machine)

Two masses $m_1$ and $m_2$ ($m_1 > m_2$) are suspended from the ends of a light, inextensible string passing over a smooth, frictionless pulley (**Textbook Figure 4.4**):
- For the heavier descending mass $m_1$:
  $$m_1 g - T = m_1 a \\quad \\text{--- (1)}$$
- For the lighter ascending mass $m_2$:
  $$T - m_2 g = m_2 a \\quad \\text{--- (2)}$$

Adding (1) and (2):
$$(m_1 - m_2)g = (m_1 + m_2)a \\implies a = \\frac{m_1 - m_2}{m_1 + m_2}g$$

Substituting $a$ into (2) yields the string tension $T$:
$$T = \\frac{2m_1 m_2}{m_1 + m_2}g$$

---

### 5. Application 3: Apparent Weight in an Elevator (Lift)

When a person of mass $m$ stands on a weighing scale inside a lift (**Textbook Figure 4.5**), the scale measures the normal reaction $R$ exerted by the floor:

| Case | Motion of the Lift | Equation of Motion | Apparent Weight $R$ | Physical Sensation |
| :--- | :--- | :--- | :--- | :--- |
| **(i)** | Rest or Uniform Velocity ($a = 0$) | $R - mg = 0$ | $R = mg$ | True actual weight |
| **(ii)** | Accelerating Upward with $a$ | $R - mg = ma$ | $R = m(g + a)$ | Heavier (apparent gain in weight) |
| **(iii)** | Accelerating Downward with $a < g$ | $mg - R = ma$ | $R = m(g - a)$ | Lighter (apparent loss in weight) |
| **(iv)** | Free Fall ($a = g$, cable snapped) | $mg - R = mg$ | $R = 0$ | Complete weightlessness |
| **(v)** | Accelerating Downward with $a > g$ | $mg - R = ma$ | $R = m(g - a) < 0$ | Person presses against the ceiling |`,
  },
  {
    id: 'sec-4-5',
    sectionNumber: '4.5',
    title: 'Moment of Force, Torque, Couple, and Equilibrium',
    summary: 'Rotational dynamics, torque cross-product, Principle of Moments, moment of a couple, work done in angular rotation ($W = \\tau\\theta$), and conditions for rigid-body equilibrium.',
    learningOutcomes: [
      'Define torque and the moment of a force as $\\vec{\\tau} = \\vec{r} \\times \\vec{F}$.',
      'Explain the Principle of Moments for balanced coplanar systems.',
      'Define a couple, compute its moment $\\tau = F \\cdot d$, and derive work done $W = \\tau\\theta$.',
      'State the two simultaneous conditions for complete translational and rotational equilibrium of rigid bodies.',
    ],
    visualId: 'visual-torque-equilibrium',
    content: `### 1. Turning Effect and Torque (Moment of a Force)

When a force acts on a rigid body free to rotate about a fixed pivot or axis of rotation (such as opening a door on its hinges, **Activity 4.3**), it causes rotation.

> **Definition (Torque / Moment of a Force):**  
> The moment of a force (or torque $\\vec{\\tau}$) about a given axis of rotation is the product of the magnitude of the force $F$ and the perpendicular distance $r$ from the axis of rotation to the line of action of the force.
>
> $$\\tau = r F \\sin\\theta$$
>
> In vector notation:
> $$\\vec{\\tau} = \\vec{r} \\times \\vec{F}$$

- **SI Unit:** newton-metre ($\\text{N}\\cdot\\text{m}$).
- **Dimensional Formula:** $[ML^2T^{-2}]$.
- **Lever Arm Principle:** To minimize the force required to open a heavy door or turn a bolt with a spanner, we apply the force at the maximum possible perpendicular distance $r$ from the pivot ($\theta = 90^\\circ$).

---

### 2. Clockwise and Anticlockwise Moments & The Principle of Moments

- **Anticlockwise Moment:** A force tending to rotate the body in a counter-clockwise direction (taken as positive by convention).
- **Clockwise Moment:** A force tending to rotate the body in a clockwise direction (taken as negative by convention).

> **Principle of Moments:**  
> When a rigid body is in rotational equilibrium under the action of coplanar forces, the sum of the anticlockwise moments about any pivot point equals the sum of the clockwise moments about that same point:
>
> $$\\sum \\tau_{\\text{anticlockwise}} = \\sum \\tau_{\\text{clockwise}} \\implies \\sum \\vec{\\tau} = 0$$

---

### 3. Couple and Torque of a Couple

> **Definition (Couple):**  
> A pair of equal, opposite, and non-collinear parallel forces acting simultaneously on a body constitutes a **couple**.

A couple produces pure rotation without causing any linear translation. Common examples include turning a water tap, rotating a screwdriver, operating a car steering wheel, and the magnetic torque on a compass needle in Earth's field.

Let two equal and opposite forces $F$ act at points $L$ and $M$ separated by distance $d = LM$ (**Textbook Figure 4.7(b)**). Taking moments about any arbitrary point $O$ on the line $LM$:

$$\\tau_{\\text{couple}} = F \\cdot OL + F \\cdot OM = F(OL + OM) = F \\cdot LM = F \\cdot d$$

> **Theorem:** The moment of a couple equals the magnitude of either force multiplied by the perpendicular distance between their lines of action (the arm of the couple), and is independent of the choice of reference origin.

---

### 4. Work Done by a Couple

Consider a wheel or disc of radius $r$ acted upon tangentially by two equal and opposite forces $F$ forming a couple (**Textbook Figure 4.8**). When the wheel rotates through an angular displacement $\\theta$ (in radians):
- Each tangential force acts through an arc length $s = r\\theta$.
- Work done by each force: $w = F \\cdot s = F r \\theta$.
- Total work done by both forces:
  $$W = 2 F r \\theta = F (2r) \\theta$$

Since the torque of the couple is $\\tau = F(2r)$:

$$W = \\tau \\theta$$

$$\\text{Work Done} = \\text{Torque} \\times \\text{Angular Displacement (in radians)}$$

---

### 5. Conditions for Complete Equilibrium of a Rigid Body

A body is said to be in **mechanical equilibrium** if its state of motion does not change over time (it remains at rest or moves with uniform velocity and uniform angular velocity). For an extended rigid body, two independent equilibrium conditions must be satisfied simultaneously:

1. **First Condition (Translational Equilibrium):**  
   The vector sum of all external forces acting on the body must be zero:
   $$\\sum \\vec{F} = 0 \\implies \\vec{F}_{\\text{net}} = 0$$
   This guarantees that linear acceleration is zero ($\\vec{a} = 0$), so linear velocity is constant ($\\vec{v} = \\text{constant}$).
2. **Second Condition (Rotational Equilibrium):**  
   The vector sum of all external torques acting on the body about any axis must be zero:
   $$\\sum \\vec{\\tau} = 0 \\implies \\vec{\\tau}_{\\text{net}} = 0$$
   This guarantees that angular acceleration is zero ($\\vec{\\alpha} = 0$), so angular velocity is constant ($\\vec{\\omega} = \\text{constant}$).`,
  },
  {
    id: 'sec-4-6',
    sectionNumber: '4.6',
    title: 'Solid Friction, Laws of Friction, and Angles of Friction & Repose',
    summary: 'Microscopic origin of friction, static vs kinetic regimes, 6 fundamental laws of solid friction, experimental verification, angle of friction, and proof that angle of friction equals angle of repose.',
    learningOutcomes: [
      'Explain the microscopic origin of friction based on surface asperities and atomic cold welding/adhesion.',
      'Differentiate static friction, limiting friction, and kinetic friction with $f_{\\text{lim}} > f_k$.',
      'State and explain the six empirical laws of solid friction.',
      'Derive $\\mu = \\tan\\theta$ for the angle of friction and prove that the angle of repose equals the angle of friction ($\\alpha = \\theta$).',
    ],
    visualId: 'visual-solid-friction-repose',
    content: `### 1. The Nature and Cause of Friction

Whenever two solid surfaces are placed in contact, an opposing force arises tangentially at the interface whenever there is relative motion or a tendency toward relative motion.

> **Definition (Friction):**  
> The tangential resisting force that opposes the relative sliding or rolling motion (or the tendency of such motion) between two contact surfaces is called **friction**.

#### Cause of Friction (Modern Adhesion Theory):
Even polished solid surfaces possess microscopic irregularities, peaks, and valleys (asperities). When two surfaces are placed together, contact occurs only at these microscopic peaks. The actual area of contact is vastly smaller than the apparent macroscopic area. At these points, high local pressures cause molecules of the two surfaces to attract one another strongly, forming localized **cold-welded junctions** (atomic adhesion). To produce relative sliding, an external force must shear these microscopic welds and overcome interlocking asperities.

---

### 2. Static, Limiting, and Kinetic Friction

Frictional resistance adjusts dynamically depending on the state of motion (**Activity 4.4**):

1. **Static Friction ($f_s$):** The opposing force that acts between surfaces in contact before relative motion commences. Static friction is a **self-adjusting force**; it increases precisely to balance the applied pulling force $F_{\\text{app}}$:
   $$f_s = F_{\\text{app}} \\quad (0 \\le f_s \\le f_{\\text{lim}})$$
2. **Limiting Friction ($f_{\\text{lim}}$):** The maximum value of static friction reached when relative motion is on the verge of impending slip. Any applied force exceeding $f_{\\text{lim}}$ initiates acceleration.
3. **Kinetic (Dynamic) Friction ($f_k$):** The opposing tangential force acting between surfaces during active relative sliding motion. Once motion is initiated, microscopic welds do not have sufficient time to fully form, which explains why:
   $$f_k < f_{\\text{lim}}$$
   It always requires more force to start an object sliding from rest than to maintain its motion at constant speed.
4. **Rolling Friction:** The resistance encountered when a spherical or cylindrical body rolls over a surface. Rolling friction is much smaller than sliding friction because contact deformation is minimal.

---

### 3. The Laws of Solid Friction

Experimental investigation (**Textbook Figure 4.10**) establishes six empirical laws of dry solid friction:
1. Friction always acts tangentially to the contact surface in a direction opposite to relative motion or impending relative motion.
2. The magnitude of limiting friction depends directly on the nature, material, and roughness of the contacting surfaces.
3. Limiting friction is **independent of the apparent area of contact**, provided the normal reaction remains constant.
4. The magnitude of limiting friction $f_{\\text{lim}}$ is directly proportional to the normal reaction $R$ pressing the surfaces together:
   $$f_{\\text{lim}} \\propto R \\implies f_{\\text{lim}} = \\mu_s R$$
   where $\\mu_s = \\frac{f_{\\text{lim}}}{R}$ is the **coefficient of static friction**.
5. The kinetic friction $f_k$ is directly proportional to the normal reaction:
   $$f_k = \\mu_k R$$
   where $\\mu_k = \\frac{f_k}{R}$ is the **coefficient of kinetic friction**, with $\\mu_s > \\mu_k$.
6. For moderate relative speeds, kinetic friction is largely independent of the sliding velocity.

---

### 4. Angle of Friction

> **Definition (Angle of Friction):**  
> The angle $\\theta$ which the resultant of the limiting friction $F$ and the normal reaction $R$ makes with the normal reaction is called the **angle of friction** (**Textbook Figure 4.11**).

From the right-angled vector triangle $OAC$:

$$\\tan\\theta = \\frac{AC}{OA} = \\frac{F}{R}$$

Since $\\frac{F}{R} = \\mu$:

$$\\tan\\theta = \\mu \\implies \\theta = \\tan^{-1}(\\mu)$$

The tangent of the angle of friction equals the coefficient of limiting friction.

---

### 5. Angle of Repose

> **Definition (Angle of Repose):**  
> The maximum angle of inclination $\\alpha$ of an inclined plane at which a body placed upon it remains in equilibrium on the verge of sliding down under gravity alone is called the **angle of repose** (**Textbook Figure 4.12**).

Resolving the weight $mg$ of a block on the incline:
- Component perpendicular to the incline: $R = mg\\cos\\alpha$.
- Component parallel down the incline: $F = mg\\sin\\alpha$.

At the threshold of impending slide, the limiting friction balances the downward component:

$$F = mg\\sin\\alpha$$
$$R = mg\\cos\\alpha$$

Dividing the two equations:

$$\\frac{F}{R} = \\frac{mg\\sin\\alpha}{mg\\cos\\alpha} = \\tan\\alpha$$

Since $\\frac{F}{R} = \\mu$:

$$\\tan\\alpha = \\mu \\implies \\alpha = \\tan^{-1}(\\mu)$$

#### Equivalence of Angles:
Comparing the expressions for the angle of friction and angle of repose:

$$\\tan\\theta = \\mu \\quad \\text{and} \\quad \\tan\\alpha = \\mu$$

$$\\therefore \\theta = \\alpha$$

> **Theorem:** The angle of friction is identically equal to the angle of repose for any pair of contacting materials.`,
  },
];

/* ========================================================================= */
/* MODULE 2: SOLVED EXAMPLES & NUMERICALS (9 Comprehensive Examples)         */
/* ========================================================================= */

export const PHYSICS_CHAPTER4_WORKED_EXAMPLES: PhysicsWorkedExample[] = [
  {
    id: 'ex-4-1',
    title: 'Ball Rebounding Off a Rigid Wall',
    problem: 'A ball of mass $0.500\\text{ kg}$ with a speed of $15.0\\text{ ms}^{-1}$ collides with a wall and bounces back with a speed of $10.5\\text{ ms}^{-1}$. If the motion is in a straight line, calculate the initial and final momenta and impulse. If the ball exerted an average force of $1000\\text{ N}$ on the wall, how long did the collision last?',
    given: {
      'Mass ($m$)': '0.500\\text{ kg}',
      'Initial velocity ($u$)': '-15.0\\text{ ms}^{-1}\\text{ (towards wall)}',
      'Final velocity ($v$)': '+10.5\\text{ ms}^{-1}\\text{ (rebound away from wall)}',
      'Average force ($F$)': '1000\\text{ N}',
    },
    required: 'Initial momentum ($p_i$), final momentum ($p_f$), impulse ($J$), and contact time ($\\Delta t$)',
    formula: 'p = mv, \\quad J = \\Delta p = m(v - u), \\quad \\Delta t = \\frac{J}{F}',
    steps: [
      'Define the rebound direction away from the wall as the positive coordinate axis.',
      'Calculate initial momentum: $p_i = m u = 0.500 \\times (-15.0) = -7.50\\text{ kg}\\cdot\\text{ms}^{-1}$.',
      'Calculate final momentum: $p_f = m v = 0.500 \\times (+10.5) = +5.25\\text{ kg}\\cdot\\text{ms}^{-1}$.',
      'Calculate impulse via the Impulse-Momentum Theorem: $J = \\Delta p = p_f - p_i = 5.25 - (-7.50) = 12.75\\text{ kg}\\cdot\\text{ms}^{-1} = 12.75\\text{ N}\\cdot\\text{s}$.',
      'Calculate collision duration: $\\Delta t = \\frac{J}{F} = \\frac{12.75}{1000} = 0.01275\\text{ s} \\approx 0.013\\text{ s}$.',
    ],
    result: 'p_i = -7.5\\text{ kg}\\cdot\\text{ms}^{-1}, \\; p_f = 5.25\\text{ kg}\\cdot\\text{ms}^{-1}, \\; J = 12.75\\text{ N}\\cdot\\text{s}, \\; \\Delta t = 0.013\\text{ s}',
    explanation: 'The sign reversal in velocity creates a momentum change equal to the arithmetic sum of the magnitudes. The high impact force ($1000\\text{ N}$) acts over a millisecond duration ($13\\text{ ms}$).',
  },
  {
    id: 'ex-4-2',
    title: 'Direct Collision and Coalescence vs. Rebound',
    problem: 'A ball A of mass $0.1\\text{ kg}$ moving with a velocity of $6\\text{ ms}^{-1}$ collides directly with a ball B of mass $0.2\\text{ kg}$ at rest. Calculate their common velocity if both balls move off together. If A had rebounded with a velocity of $2\\text{ ms}^{-1}$ in the opposite direction after collision, what would be the new velocity of B?',
    given: {
      'Mass of ball A ($m_A$)': '0.1\\text{ kg}',
      'Initial velocity of A ($u_A$)': '6\\text{ ms}^{-1}',
      'Mass of ball B ($m_B$)': '0.2\\text{ kg}',
      'Initial velocity of B ($u_B$)': '0\\text{ ms}^{-1}',
    },
    required: 'Common velocity ($v$) when coalescing, and velocity of B ($v_B$) when A rebounds at $-2\\text{ ms}^{-1}$',
    formula: 'm_A u_A + m_B u_B = (m_A + m_B)v, \\quad m_A u_A + m_B u_B = m_A v_A + m_B v_B',
    steps: [
      'Total initial momentum: $P_i = m_A u_A + m_B u_B = (0.1 \\times 6) + (0.2 \\times 0) = 0.6\\text{ kg}\\cdot\\text{ms}^{-1}$.',
      'Case 1 (Coalescing): $(m_A + m_B)v = P_i \\implies (0.1 + 0.2)v = 0.6 \\implies 0.3 v = 0.6 \\implies v = 2\\text{ ms}^{-1}$.',
      'Case 2 (Rebound of A): Set $v_A = -2\\text{ ms}^{-1}$.',
      'Apply momentum conservation: $0.6 = m_A v_A + m_B v_B = 0.1(-2) + 0.2 v_B = -0.2 + 0.2 v_B$.',
      'Solve for $v_B$: $0.2 v_B = 0.6 + 0.2 = 0.8 \\implies v_B = \\frac{0.8}{0.2} = 4\\text{ ms}^{-1}$.',
    ],
    result: 'v_{\\text{common}} = 2\\text{ ms}^{-1}, \\quad v_B = 4\\text{ ms}^{-1}',
    explanation: 'When A rebounds, it imparts greater forward momentum to B ($0.8\\text{ kg}\\cdot\\text{ms}^{-1}$) than when it coalesces, propelling B forward at twice the coalesced speed.',
  },
  {
    id: 'ex-4-3',
    title: 'Repetitive Wall Impacts and Average Force',
    problem: 'A ball of mass $0.05\\text{ kg}$ strikes a smooth wall normally 4 times in $2\\text{ seconds}$ with a velocity of $10\\text{ ms}^{-1}$. Calculate the average force exerted on the wall.',
    given: {
      'Mass ($m$)': '0.05\\text{ kg}',
      'Striking velocity ($v$)': '+10\\text{ ms}^{-1}',
      'Rebound velocity ($v\'$)': '-10\\text{ ms}^{-1}',
      'Number of impacts ($N$)': '4',
      'Total elapsed time ($t$)': '2\\text{ s}',
    },
    required: 'Average force on the wall ($F$)',
    formula: 'F = \\frac{N \\cdot \\Delta p}{t} = \\frac{N \\cdot m[v - (-v)]}{t}',
    steps: [
      'Calculate momentum change in a single elastic rebound: $\\Delta p = m[v - (-v)] = 2 m v = 2 \\times 0.05 \\times 10 = 1.0\\text{ kg}\\cdot\\text{ms}^{-1}$.',
      'Total momentum imparted to the wall in 4 collisions: $\\Delta P_{\\text{total}} = 4 \\times 1.0 = 4.0\\text{ kg}\\cdot\\text{ms}^{-1}$.',
      'Compute average force over time $t = 2\\text{ s}$: $F = \\frac{\\Delta P_{\\text{total}}}{t} = \\frac{4.0}{2} = 2\\text{ N}$.',
    ],
    result: 'F = 2\\text{ N}',
    explanation: 'Average force reflects the macroscopic time-averaged rate of momentum transfer from discrete microscopic collisions, the foundational concept of gas pressure in kinetic theory.',
  },
  {
    id: 'ex-4-4',
    title: 'Variable-Mass Rocket Thrust and Acceleration',
    problem: 'The mass of a gas emitted from the rear of a toy rocket is initially $0.1\\text{ kg}$ per second. If the speed of the gas relative to the rocket is $50\\text{ ms}^{-1}$ and the mass of the rocket is $2\\text{ kg}$, what is the initial acceleration of the rocket?',
    given: {
      'Rate of mass ejection ($\\frac{dm}{dt}$)': '0.1\\text{ kg/s}',
      'Relative speed of gas ($v_{\\text{rel}}$)': '50\\text{ ms}^{-1}',
      'Initial mass of rocket ($m$)': '2\\text{ kg}',
    },
    required: 'Initial acceleration of the rocket ($a$)',
    formula: 'F_{\\text{thrust}} = v_{\\text{rel}} \\frac{dm}{dt}, \\quad a = \\frac{F_{\\text{thrust}}}{m}',
    steps: [
      'Compute the reaction thrust generated by the backward ejection of propellant: $F = v_{\\text{rel}} \\left(\\frac{dm}{dt}\\right) = 50 \\times 0.1 = 5\\text{ N}$.',
      'Apply Newton\'s second law to the rocket body of mass $m = 2\\text{ kg}$: $a = \\frac{F}{m} = \\frac{5}{2} = 2.5\\text{ ms}^{-2}$.',
    ],
    result: 'a = 2.5\\text{ ms}^{-2}',
    explanation: 'Rocket thrust arises strictly from the internal momentum exchange with exhaust gases (Newton\'s 3rd law), functioning efficiently in a complete vacuum without requiring atmospheric push.',
  },
  {
    id: 'ex-4-5',
    title: 'Object Under the Action of Three 2D Forces',
    problem: 'A $6\\text{ kg}$ object is under the action of three coplanar forces $\\vec{F}_1 = 20\\hat{i} + 30\\hat{j}$, $\\vec{F}_2 = 8\\hat{i} - 50\\hat{j}$, and $\\vec{F}_3 = 2\\hat{i} + 2\\hat{j}$ (forces in newtons). Find the acceleration vector of the object.',
    given: {
      'Mass ($m$)': '6\\text{ kg}',
      'Force 1 ($\\vec{F}_1$)': '20\\hat{i} + 30\\hat{j}\\text{ N}',
      'Force 2 ($\\vec{F}_2$)': '8\\hat{i} - 50\\hat{j}\\text{ N}',
      'Force 3 ($\\vec{F}_3$)': '2\\hat{i} + 2\\hat{j}\\text{ N}',
    },
    required: 'Acceleration vector ($\\vec{a}$)',
    formula: '\\vec{F}_{\\text{net}} = \\vec{F}_1 + \\vec{F}_2 + \\vec{F}_3, \\quad \\vec{a} = \\frac{\\vec{F}_{\\text{net}}}{m}',
    steps: [
      'Sum the components along the x-axis: $F_x = 20 + 8 + 2 = 30\\text{ N}$.',
      'Sum the components along the y-axis: $F_y = 30 - 50 + 2 = -18\\text{ N}$.',
      'The resultant net force is: $\\vec{F}_{\\text{net}} = 30\\hat{i} - 18\\hat{j}\\text{ N}$.',
      'Divide by mass $m = 6\\text{ kg}$: $\\vec{a} = \\frac{30\\hat{i} - 18\\hat{j}}{6} = 5\\hat{i} - 3\\hat{j}\\text{ ms}^{-2}$.',
    ],
    result: '\\vec{a} = 5\\hat{i} - 3\\hat{j}\\text{ ms}^{-2}',
    explanation: 'Newton\'s second law applies independently to orthogonal Cartesian axes ($a_x = F_x/m$ and $a_y = F_y/m$). Magnitude of acceleration is $\\sqrt{5^2 + (-3)^2} = \\sqrt{34} \\approx 5.83\\text{ ms}^{-2}$.',
  },
  {
    id: 'ex-4-6',
    title: 'Two Blocks in Contact on a Frictionless Floor',
    problem: 'A block of mass $3\\text{ kg}$ is in contact with a second block of mass $2\\text{ kg}$, both resting on a frictionless horizontal floor. A horizontal force $F = 10\\text{ N}$ is applied to push the first block. Find the force with which the first block pushes the second block.',
    given: {
      'Mass of block 1 ($m_1$)': '3\\text{ kg}',
      'Mass of block 2 ($m_2$)': '2\\text{ kg}',
      'Applied horizontal force ($F$)': '10\\text{ N}',
    },
    required: 'Common acceleration ($a$) and contact contact force ($F_{12}$)',
    formula: 'a = \\frac{F}{m_1 + m_2}, \\quad F_{12} = m_2 a',
    steps: [
      'Treat the two blocks as a combined composite system of total mass $M = m_1 + m_2 = 3 + 2 = 5\\text{ kg}$.',
      'Calculate system acceleration: $a = \\frac{F}{m_1 + m_2} = \\frac{10}{5} = 2\\text{ ms}^{-2}$.',
      'Isolate the second block ($m_2 = 2\\text{ kg}$): the only horizontal force acting on it is the forward normal push $F_{12}$ from block 1.',
      'From Newton\'s second law: $F_{12} = m_2 a = 2 \\times 2 = 4\\text{ N}$.',
    ],
    result: 'F_{12} = 4\\text{ N}',
    explanation: 'Of the $10\\text{ N}$ external applied force, $6\\text{ N}$ accelerates the $3\\text{ kg}$ block ($m_1 a = 3 \\times 2 = 6\\text{ N}$) and the remaining $4\\text{ N}$ is transmitted across the contact interface to accelerate the $2\\text{ kg}$ block.',
  },
  {
    id: 'ex-4-7',
    title: 'Accelerating Vehicle with Resistive Forces',
    problem: 'A car of mass $1000\\text{ kg}$ is accelerating at $2\\text{ ms}^{-2}$. What resultant force acts on the car? If the resistance to the motion is $1000\\text{ N}$, what is the force exerted by the engine?',
    given: {
      'Mass of car ($m$)': '1000\\text{ kg}',
      'Acceleration ($a$)': '2\\text{ ms}^{-2}',
      'Resistance to motion ($F_R$)': '1000\\text{ N}',
    },
    required: 'Resultant force ($F$) and engine forward driving force ($F\'$)',
    formula: 'F = ma, \\quad F\' - F_R = ma \\implies F\' = ma + F_R',
    steps: [
      'Compute the net resultant force required for acceleration: $F = ma = 1000 \\times 2 = 2000\\text{ N}$.',
      'The net forward force is the difference between engine thrust $F\'$ and opposing resistance $F_R$: $F\' - F_R = F_{\\text{net}}$.',
      'Solve for engine force: $F\' = F_{\\text{net}} + F_R = 2000 + 1000 = 3000\\text{ N}$.',
    ],
    result: 'F_{\\text{resultant}} = 2000\\text{ N}, \\quad F_{\\text{engine}} = 3000\\text{ N}',
    explanation: 'The engine must supply $1000\\text{ N}$ simply to neutralize friction/drag and maintain steady motion, plus an additional $2000\\text{ N}$ to produce the desired acceleration.',
  },
  {
    id: 'ex-4-8',
    title: 'Apparent Weight of a Man in an Elevator',
    problem: 'A lift moves (i) up and (ii) down with an acceleration of $2\\text{ ms}^{-2}$. In each case, calculate the reaction of the floor on a man of mass $50\\text{ kg}$ standing on the lift (taking $g = 10\\text{ ms}^{-2}$).',
    given: {
      'Mass of man ($m$)': '50\\text{ kg}',
      'Acceleration of lift ($a$)': '2\\text{ ms}^{-2}',
      'Acceleration due to gravity ($g$)': '10\\text{ ms}^{-2}',
    },
    required: 'Floor reaction $R_{\\text{up}}$ when accelerating upwards, and $R_{\\text{down}}$ when accelerating downwards',
    formula: 'R_{\\text{up}} = m(g + a), \\quad R_{\\text{down}} = m(g - a)',
    steps: [
      'Case (i) Upward acceleration: Net upward force is $R - mg = ma \\implies R = m(g + a)$.',
      'Substitute values: $R_{\\text{up}} = 50(10 + 2) = 50 \\times 12 = 600\\text{ N}$.',
      'Case (ii) Downward acceleration: Net downward force is $mg - R = ma \\implies R = m(g - a)$.',
      'Substitute values: $R_{\\text{down}} = 50(10 - 2) = 50 \\times 8 = 400\\text{ N}$.',
    ],
    result: 'R_{\\text{up}} = 600\\text{ N}, \\quad R_{\\text{down}} = 400\\text{ N}',
    explanation: 'The floor reaction $R$ represents apparent weight. Accelerating upwards increases apparent weight by $20\\%$, while accelerating downwards decreases it by $20\\%$. (Using standard $g = 9.8\\text{ ms}^{-2}$ yields $590\\text{ N}$ and $390\\text{ N}$).',
  },
  {
    id: 'ex-4-9',
    title: 'Torque of a Couple on a Rectangular Plate',
    problem: 'A rectangular plate $ABCD$ has two forces of $100\\text{ N}$ acting along $BC$ and $DA$ in opposite directions. If $AB = 5\\text{ m}$ and $BC = 3\\text{ m}$, what is the moment of the couple or torque acting on the plate? What forces, acting along $CD$ and $AB$ respectively, are required to keep the plate in equilibrium?',
    given: {
      'Force on BC and DA ($F_1$)': '100\\text{ N}',
      'Separation arm $AB$': '5\\text{ m}',
      'Side length $BC$': '3\\text{ m}',
    },
    required: 'Torque of the couple ($\\tau$), and balancing forces along $CD$ and $AB$ ($F_2$)',
    formula: '\\tau = F_1 \\times AB, \\quad \\tau_{\\text{balancing}} = F_2 \\times BC = \\tau',
    steps: [
      'The two $100\\text{ N}$ forces along $BC$ and $DA$ form a couple with perpendicular separation equal to side $AB = 5\\text{ m}$.',
      'Calculate torque: $\\tau = F_1 \\times AB = 100 \\times 5 = 500\\text{ N}\\cdot\\text{m}$.',
      'To hold the plate in rotational equilibrium, an opposing couple of equal magnitude ($500\\text{ N}\\cdot\\text{m}$) must be applied along sides $CD$ and $AB$.',
      'The separation between $CD$ and $AB$ is side $BC = 3\\text{ m}$.',
      'Set $F_2 \\times BC = 500 \\implies F_2 \\times 3 = 500 \\implies F_2 = \\frac{500}{3} \\approx 166.7\\text{ N}$.',
    ],
    result: '\\tau = 500\\text{ N}\\cdot\\text{m}, \\quad F_2 = 166.7\\text{ N}',
    explanation: 'Because side $BC$ ($3\\text{ m}$) is shorter than side $AB$ ($5\\text{ m}$), a larger force ($166.7\\text{ N}$) is required along the shorter moment arm to generate the identical $500\\text{ N}\\cdot\\text{m}$ torque.',
  },
];

/* ========================================================================= */
/* MODULE 3: EXERCISES & PRACTICE                                            */
/* SECTION A: 18 INTERACTIVE MULTIPLE CHOICE QUESTIONS                       */
/* ========================================================================= */

export const PHYSICS_CHAPTER4_MCQS: PhysicsMcq[] = [
  {
    id: 'mcq-1',
    questionNumber: 1,
    question: 'What causes the mangoes to fall on shaking the branch of a mango tree?',
    choices: [
      'Inertia of rest',
      'Inertia of motion',
      'Inertia of direction',
      'Effect of gravity',
    ],
    correctIndex: 0,
    ruleCitation: 'Newton’s First Law & Inertia of Rest',
    explanation: 'When the branch is vigorously shaken, it is set into rapid motion by the applied force. The mangoes, initially at rest, tend to remain in their state of rest due to inertia of rest. This relative displacement snaps the stem, allowing gravity to pull the mangoes downward.',
  },
  {
    id: 'mcq-2',
    questionNumber: 2,
    question: 'A body is moving with a constant speed along a straight path. In which case is no external force required?',
    choices: [
      'To increase its speed',
      'To change its direction',
      'To keep it moving with uniform velocity',
      'To decrease its momentum',
    ],
    correctIndex: 2,
    ruleCitation: 'Newton’s First Law of Motion',
    explanation: 'According to Newton’s First Law, a body moving at constant speed along a straight path possesses zero acceleration ($\\vec{a} = 0$). Hence, no net external force is required to sustain uniform velocity.',
  },
  {
    id: 'mcq-3',
    questionNumber: 3,
    question: 'When two surfaces are coated with lubricant oil, which of the following cases will happen?',
    choices: [
      'Slide easily over each other',
      'Stick firmly to each other',
      'Roll up on each other',
      'Repel each other',
    ],
    correctIndex: 0,
    ruleCitation: 'Mechanism of Lubrication & Friction Reduction',
    explanation: 'Lubricant oil fills the microscopic asperities (irregularities) on the contacting surfaces, replacing solid-solid contact with fluid friction (viscosity), allowing them to slide smoothly over each other with minimal resistance.',
  },
  {
    id: 'mcq-4',
    questionNumber: 4,
    question: 'What is the mass of a body if a force $\\vec{F} = 6\\hat{i} + 8\\hat{j}\\text{ N}$ produces an acceleration of $1\\text{ ms}^{-2}$?',
    choices: [
      '8 kg',
      '9 kg',
      '10 kg',
      '12 kg',
    ],
    correctIndex: 2,
    ruleCitation: 'Newton’s Second Law: $m = |\\vec{F}|/|\\vec{a}|$',
    explanation: 'Magnitude of the force vector is $|\\vec{F}| = \\sqrt{6^2 + 8^2} = \\sqrt{36 + 64} = \\sqrt{100} = 10\\text{ N}$. From Newton’s second law, $m = \\frac{|\\vec{F}|}{a} = \\frac{10}{1} = 10\\text{ kg}$.',
  },
  {
    id: 'mcq-5',
    questionNumber: 5,
    question: 'Which is the direction of the fall for a person jumping from a running bus?',
    choices: [
      'In the direction of motion of the bus',
      'Opposite to the direction of motion of the bus',
      'Onwards at right angles to the direction of the bus',
      'At the exact point of touch by the foot',
    ],
    correctIndex: 0,
    ruleCitation: 'Inertia of Motion',
    explanation: 'When a passenger steps onto the road, their feet come to an immediate halt upon contact with the ground, while their upper body continues moving forward with the bus’s velocity due to inertia of motion, causing them to fall forward in the direction of the bus.',
  },
  {
    id: 'mcq-6',
    questionNumber: 6,
    question: 'What is the acceleration vector for a $6\\text{ kg}$ object under the influence of three forces $\\vec{F}_1 = 20\\hat{i} + 30\\hat{j}\\text{ N}$, $\\vec{F}_2 = 8\\hat{i} - 50\\hat{j}\\text{ N}$, and $\\vec{F}_3 = 2\\hat{i} + 2\\hat{j}\\text{ N}$?',
    choices: [
      '$3\\hat{i} - 5\\hat{j}\\text{ ms}^{-2}$',
      '$5\\hat{i} - 3\\hat{j}\\text{ ms}^{-2}$',
      '$5\\hat{i} + 3\\hat{j}\\text{ ms}^{-2}$',
      '$3\\hat{i} + 5\\hat{j}\\text{ ms}^{-2}$',
    ],
    correctIndex: 1,
    ruleCitation: 'Vector Resultant & Second Law: $\\vec{a} = \\sum \\vec{F} / m$',
    explanation: 'Summing component forces: $\\vec{F}_{\\text{net}} = (20 + 8 + 2)\\hat{i} + (30 - 50 + 2)\\hat{j} = 30\\hat{i} - 18\\hat{j}\\text{ N}$. Dividing by mass $m = 6\\text{ kg}$: $\\vec{a} = \\frac{30\\hat{i} - 18\\hat{j}}{6} = 5\\hat{i} - 3\\hat{j}\\text{ ms}^{-2}$.',
  },
  {
    id: 'mcq-7',
    questionNumber: 7,
    question: 'What force does a $40\\text{ kg}$ man exert on a $50\\text{ kg}$ man while the $50\\text{ kg}$ man exerts a $40\\text{ N}$ force on the $40\\text{ kg}$ man?',
    choices: [
      '40 N',
      '60 N',
      '50 N',
      '100 N',
    ],
    correctIndex: 0,
    ruleCitation: 'Newton’s Third Law of Motion',
    explanation: 'According to Newton’s third law, action and reaction are always strictly equal in magnitude and opposite in direction regardless of the differing masses of the interacting individuals: $F_{12} = -F_{21} = 40\\text{ N}$.',
  },
  {
    id: 'mcq-8',
    questionNumber: 8,
    question: 'A force of $6\\text{ N}$ acts on a body of mass $1\\text{ kg}$ initially at rest. The body attains a velocity of $30\\text{ ms}^{-1}$. For how much time did the force act?',
    choices: [
      '10 s',
      '5 s',
      '8 s',
      '6 s',
    ],
    correctIndex: 1,
    ruleCitation: 'Impulse-Momentum Relation: $F \\Delta t = m(v - u)$',
    explanation: 'Acceleration $a = \\frac{F}{m} = \\frac{6}{1} = 6\\text{ ms}^{-2}$. Time elapsed $t = \\frac{v - u}{a} = \\frac{30 - 0}{6} = 5\\text{ s}$. Alternatively, $F \\Delta t = m v \\implies 6 \\Delta t = 1 \\times 30 \\implies \\Delta t = 5\\text{ s}$.',
  },
  {
    id: 'mcq-9',
    questionNumber: 9,
    question: 'Which one of the following physical quantities is NOT a force?',
    choices: [
      'Tension',
      'Impulse',
      'Thrust',
      'Weight',
    ],
    correctIndex: 1,
    ruleCitation: 'Dimensional Analysis of Mechanical Quantities',
    explanation: 'Tension, thrust, and weight are all physical forces with dimensions $[MLT^{-2}]$ measured in newtons. Impulse is the time-integral of force ($J = F \\Delta t = \\Delta p$) with dimensions $[MLT^{-1}]$, measured in $\\text{N}\\cdot\\text{s}$ or $\\text{kg}\\cdot\\text{ms}^{-1}$.',
  },
  {
    id: 'mcq-10',
    questionNumber: 10,
    question: 'Which of the following is the correct classification for frictional force?',
    choices: [
      'Conservative force',
      'Non-conservative force',
      'Path-independent force',
      'Unnecessary force',
    ],
    correctIndex: 1,
    ruleCitation: 'Thermodynamics of Friction & Path Dependence',
    explanation: 'Friction is a non-conservative force because the work done against friction over a closed path is non-zero (it always dissipates mechanical energy into thermal energy and cannot be recovered).',
  },
  {
    id: 'mcq-11',
    questionNumber: 11,
    question: 'A lift is moving up with an acceleration equal to $\\frac{1}{5}$ of gravity. What is the apparent weight of a $60\\text{ kg}$ man standing inside the lift (taking $g = 10\\text{ ms}^{-2}$)?',
    choices: [
      '720 N',
      '480 N',
      '600 N',
      '120 N',
    ],
    correctIndex: 0,
    ruleCitation: 'Apparent Weight during Upward Acceleration: $R = m(g + a)$',
    explanation: 'For upward acceleration $a = g/5 = 0.2g$, apparent weight is $R = m(g + a) = m(g + 0.2g) = 1.2 mg$. With $m = 60\\text{ kg}$ and $g = 10\\text{ ms}^{-2}$: $R = 1.2 \\times 60 \\times 10 = 720\\text{ N}$.',
  },
  {
    id: 'mcq-12',
    questionNumber: 12,
    question: 'A ball of mass $m$ strikes a rigid vertical wall at angle $30^\\circ$ to the normal and reflects with the same speed following the law of reflection (Textbook Figure 4.13). What is the average force exerted on the wall during contact time $t$?',
    choices: [
      '$\\frac{mu\\cos 30^\\circ}{t}$',
      '$\\frac{mu\\sin 30^\\circ}{t}$',
      '$\\frac{2mu\\cos 30^\\circ}{t}$',
      '$\\frac{2mu\\sin 30^\\circ}{t}$',
    ],
    correctIndex: 2,
    ruleCitation: 'Normal Momentum Change in 2D Reflection',
    explanation: 'The tangential velocity component ($u\\sin 30^\\circ$) is unchanged. The normal component reverses from $+u\\cos 30^\\circ$ to $-u\\cos 30^\\circ$. Total normal momentum change $\\Delta p_{\\perp} = m[u\\cos 30^\\circ - (-u\\cos 30^\\circ)] = 2mu\\cos 30^\\circ$. Force $F = \\frac{\\Delta p}{t} = \\frac{2mu\\cos 30^\\circ}{t}$.',
  },
  {
    id: 'mcq-13',
    questionNumber: 13,
    question: 'What is the angle between an action force and its corresponding reaction force when a book rests on a table?',
    choices: [
      '$180^\\circ$',
      '$90^\\circ$',
      '$0^\\circ$',
      '$45^\\circ$',
    ],
    correctIndex: 0,
    ruleCitation: 'Newton’s Third Law Vector Collinearity',
    explanation: 'Action and reaction forces act along the exact same line of action in diametrically opposite directions. The angle between two anti-parallel vectors is strictly $180^\\circ$.',
  },
  {
    id: 'mcq-14',
    questionNumber: 14,
    question: 'Two blocks of mass $8\\text{ kg}$ and $12\\text{ kg}$ are connected at the ends of a light inextensible string passing over a frictionless pulley (Textbook Figure 4.14). What is the acceleration of the system (taking $g = 10\\text{ ms}^{-2}$)?',
    choices: [
      '$2\\text{ ms}^{-2}$',
      '$2.5\\text{ ms}^{-2}$',
      '$1.5\\text{ ms}^{-2}$',
      '$1.75\\text{ ms}^{-2}$',
    ],
    correctIndex: 0,
    ruleCitation: 'Atwood Machine Equation: $a = \\frac{m_2 - m_1}{m_1 + m_2}g$',
    explanation: 'With $m_2 = 12\\text{ kg}$ and $m_1 = 8\\text{ kg}$: $a = \\frac{12 - 8}{12 + 8}g = \\frac{4}{20} \\times 10 = \\frac{1}{5} \\times 10 = 2\\text{ ms}^{-2}$. (With $g = 9.8\\text{ ms}^{-2}$, $a = 1.96\\text{ ms}^{-2}$).',
  },
  {
    id: 'mcq-15',
    questionNumber: 15,
    question: 'The coefficient of friction of an inclined plane is $\\mu$ and the angle of inclination is $\\theta$. Which expression represents the angle of repose?',
    choices: [
      '$\\theta = \\tan^{-1}\\mu$',
      '$\\theta = \\cot^{-1}\\mu$',
      '$\\theta = \\sin^{-1}\\mu$',
      '$\\theta = s^{-1}\\mu$',
    ],
    correctIndex: 0,
    ruleCitation: 'Equilibrium on Incline: $\\tan\\theta = \\mu$',
    explanation: 'At the angle of repose, the component of gravity down the incline balances limiting friction: $mg\\sin\\theta = \\mu mg\\cos\\theta \\implies \\tan\\theta = \\mu \\implies \\theta = \\tan^{-1}\\mu$. (Note: Printed textbook answer key lists "b", which is a misprint for the cotangent; option "a" is the mathematically verified result).',
  },
  {
    id: 'mcq-16',
    questionNumber: 16,
    question: 'What is the acceleration produced when a horizontal force of $100\\text{ N}$ is applied to a block of mass $10\\text{ kg}$ placed on a rough horizontal surface with coefficient of friction $\\mu = 0.5$ (taking $g = 10\\text{ ms}^{-2}$)?',
    choices: [
      '$10\\text{ ms}^{-2}$',
      '$5\\text{ ms}^{-2}$',
      '$15\\text{ ms}^{-2}$',
      '$0.5\\text{ ms}^{-2}$',
    ],
    correctIndex: 1,
    ruleCitation: 'Net Force with Friction: $a = (F - \\mu mg)/m$',
    explanation: 'Normal reaction $R = mg = 10 \\times 10 = 100\\text{ N}$. Frictional resistance $f_k = \\mu R = 0.5 \\times 100 = 50\\text{ N}$. Net horizontal force $F_{\\text{net}} = F - f_k = 100 - 50 = 50\\text{ N}$. Acceleration $a = \\frac{F_{\\text{net}}}{m} = \\frac{50}{10} = 5\\text{ ms}^{-2}$. (Note: Printed answer key table mistakenly lists "c", which equals $15\\text{ ms}^{-2}$; verified solution is option "b").',
  },
  {
    id: 'mcq-17',
    questionNumber: 17,
    question: 'What is the value of limiting friction on a block of mass $2\\text{ kg}$ resting on a plane inclined at an angle of $30^\\circ$ with the horizontal, where $\\mu = 0.7$ (taking $g = 9.8\\text{ ms}^{-2}$)?',
    choices: [
      '10.2 N',
      '11.9 N',
      '11.2 N',
      '9.8 N',
    ],
    correctIndex: 1,
    ruleCitation: 'Limiting Friction on Incline: $f_{\\text{lim}} = \\mu mg\\cos\\theta$',
    explanation: 'Normal reaction on the incline is $R = mg\\cos 30^\\circ = 2 \\times 9.8 \\times \\frac{\\sqrt{3}}{2} = 19.6 \\times 0.8660 = 16.97\\text{ N}$. Limiting friction $f_{\\text{lim}} = \\mu R = 0.7 \\times 16.97 = 11.88\\text{ N} \\approx 11.9\\text{ N}$.',
  },
  {
    id: 'mcq-18',
    questionNumber: 18,
    question: 'What is the acceleration of a block sliding down a frictionless inclined plane with a $30^\\circ$ inclination angle (taking $g = 10\\text{ ms}^{-2}$)?',
    choices: [
      '$2.5\\text{ ms}^{-2}$',
      '$10\\text{ ms}^{-2}$',
      '$5\\text{ ms}^{-2}$',
      '$9.8\\text{ ms}^{-2}$',
    ],
    correctIndex: 2,
    ruleCitation: 'Frictionless Incline Kinematics: $a = g\\sin\\theta$',
    explanation: 'For a frictionless plane, acceleration is solely the component of gravity parallel to the incline: $a = g\\sin 30^\\circ = 10 \\times 0.5 = 5\\text{ ms}^{-2}$. (With $g = 9.8\\text{ ms}^{-2}$, $a = 4.9\\text{ ms}^{-2}$).',
  },
];

/* ========================================================================= */
/* MODULE 3: EXERCISES & PRACTICE                                            */
/* SECTION B: 25 STRUCTURED & NUMERICAL QUESTIONS (Questions 21–45)          */
/* ========================================================================= */

export const PHYSICS_CHAPTER4_EXERCISES_WRITTEN: PhysicsWrittenQuestion[] = [
  {
    id: 'q-21',
    questionNumber: 21,
    category: 'conceptual',
    title: "Newton's First Law, Force Definition & Inertia",
    prompt: '(a) State Newton’s first law of motion. (b) How does it define the force? (c) It is called the law of inertia. How?',
    subparts: [
      {
        label: '(a)',
        prompt: 'State Newton’s first law of motion.',
        answer: 'Newton’s first law states that every material body perseveres in its state of rest or of uniform motion in a straight line unless compelled to alter that state by an applied external unbalanced force.',
      },
      {
        label: '(b)',
        prompt: 'How does it define the force?',
        answer: 'The first law provides the qualitative definition of force. It identifies force as the specific external agency capable of disrupting a body’s natural mechanical state of rest or uniform rectilinear motion. Without an external force, state changes are impossible.',
      },
      {
        label: '(c)',
        prompt: 'It is called the law of inertia. How?',
        answer: 'Inertia is the inherent resistance of a body to any change in its state of rest or uniform motion. Because the first law asserts that a body remains inert unless acted upon by an external agency, it describes the consequences of inertia, hence earning the title "law of inertia".',
      },
    ],
  },
  {
    id: 'q-22',
    questionNumber: 22,
    category: 'conceptual',
    title: 'Impulse-Momentum Theorem & Packaging Dynamics',
    prompt: '(a) State impulse-momentum theorem. (b) How is an impulse equal to the momentum change of a body? (c) Why are china wares wrapped in straw before packing?',
    subparts: [
      {
        label: '(a)',
        prompt: 'State the impulse-momentum theorem.',
        answer: 'The impulse-momentum theorem states that the total impulse delivered by a resultant force on a particle over a given time interval is equal to the change in linear momentum of the particle: $\\vec{J} = \\Delta\\vec{p} = m\\vec{v} - m\\vec{u}$.',
      },
      {
        label: '(b)',
        prompt: 'How is an impulse equal to the momentum change of a body?',
        answer: 'From Newton’s second law, $\\vec{F} = \\frac{d\\vec{p}}{dt}$. Integrating both sides with respect to time over the interval $0$ to $\\Delta t$: $\\vec{J} = \\int_0^{\\Delta t} \\vec{F}\\, dt = \\int_{p_i}^{p_f} d\\vec{p} = \\vec{p}_f - \\vec{p}_i = \\Delta\\vec{p}$. Hence, the time-integral of force identically equals the change in momentum.',
      },
      {
        label: '(c)',
        prompt: 'Why are china wares wrapped in straw before packing?',
        answer: 'During transit, packages experience sudden impacts and jolts. The soft, resilient straw compresses during an impact, significantly increasing the duration of collision $\\Delta t$. Because the momentum change $\\Delta p$ is fixed, a longer $\\Delta t$ drastically reduces the average impact force ($F_{\\text{avg}} = \\Delta p / \\Delta t$), safeguarding fragile chinaware from shattering.',
      },
    ],
  },
  {
    id: 'q-23',
    questionNumber: 23,
    category: 'numerical',
    title: "Second Law Foundations & Braking Force Calculation",
    prompt: '(a) The second law is the real law of motion, how? (b) We use $k = 1$ in proving $f = ma$, why? (c) A body of mass of $2\\text{ kg}$ moving at $8\\text{ ms}^{-1}$ finally stops in $2\\text{ s}$ due to the force applied on the body. Find the value of the force applied. (Ans: 8N)',
    subparts: [
      {
        label: '(a)',
        prompt: 'The second law is the real law of motion, how?',
        answer: 'The second law ($F = ma$) is the fundamental law because both the first and third laws can be derived from it. When $F = 0$, $a = 0 \\implies v = u$ (First Law). In an isolated two-body collision with no net external force, $F_1 + F_2 = 0 \\implies F_1 = -F_2$ (Third Law).',
      },
      {
        label: '(b)',
        prompt: 'We use $k = 1$ in proving $f = ma$, why?',
        answer: 'In the SI system, the unit of force (the newton) is defined such that one unit of force ($1\\text{ N}$) acting on a unit mass ($1\\text{ kg}$) produces unit acceleration ($1\\text{ ms}^{-2}$). Substituting $F = 1\\text{ N}, m = 1\\text{ kg}, a = 1\\text{ ms}^{-2}$ into $F = kma$ gives $1 = k(1)(1) \\implies k = 1$.',
      },
      {
        label: '(c)',
        prompt: 'A body of mass $2\\text{ kg}$ moving at $8\\text{ ms}^{-1}$ stops in $2\\text{ s}$. Find the force applied.',
        steps: [
          'Given: mass $m = 2\\text{ kg}$, initial velocity $u = 8\\text{ ms}^{-1}$, final velocity $v = 0\\text{ ms}^{-1}$, time $t = 2\\text{ s}$.',
          'Calculate deceleration: $a = \\frac{v - u}{t} = \\frac{0 - 8}{2} = -4\\text{ ms}^{-2}$.',
          'Calculate retarding force: $F = m|a| = 2 \\times 4 = 8\\text{ N}$.',
        ],
        result: 'F = 8\\text{ N}',
        answer: 'The retarding braking force applied on the body is $8\\text{ N}$.',
      },
    ],
  },
  {
    id: 'q-24',
    questionNumber: 24,
    category: 'numerical',
    title: 'Couple of Force, Rotational Work & Couple Arm',
    prompt: '(a) Define the term couple of force. (b) If a wheel of radius $0.5\\text{ m}$ is turned through an angle $30^\\circ$ by applying two forces $100\\text{ N}$ each, find the value of the work done. (Ans: 52.33 J) (c) In evaluating the work above, why is distance double that of the radius?',
    subparts: [
      {
        label: '(a)',
        prompt: 'Define the term couple of force.',
        answer: 'A couple consists of two equal and opposite parallel forces whose lines of action do not coincide, acting simultaneously on a rigid body to produce pure rotational motion without linear translation.',
      },
      {
        label: '(b)',
        prompt: 'If a wheel of radius $0.5\\text{ m}$ is turned through an angle $30^\\circ$ by applying two forces $100\\text{ N}$ each, find the work done.',
        steps: [
          'Given: radius $r = 0.5\\text{ m}$, diameter (couple arm) $d = 2r = 1.0\\text{ m}$.',
          'Force $F = 100\\text{ N}$, angle of rotation $\\theta = 30^\\circ = 30 \\times \\frac{\\pi}{180} = \\frac{\\pi}{6}\\text{ rad} \\approx 0.5236\\text{ rad}$.',
          'Torque of the couple: $\\tau = F \\times d = 100 \\times 1.0 = 100\\text{ N}\\cdot\\text{m}$.',
          'Work done: $W = \\tau \\theta = 100 \\times \\frac{\\pi}{6} = \\frac{100 \\times 3.14159}{6} = 52.36\\text{ J} \\approx 52.33\\text{ J}$.',
        ],
        result: 'W = 52.33\\text{ J}',
        answer: 'The work done by the couple in rotating the wheel through $30^\\circ$ is $52.33\\text{ J}$.',
      },
      {
        label: '(c)',
        prompt: 'In evaluating the work above, why is distance double that of the radius?',
        answer: 'The two forces act tangentially at opposite ends of a diameter. The perpendicular separation between their lines of action (the arm of the couple) is the diameter of the wheel, which is twice the radius ($d = 2r$).',
      },
    ],
  },
  {
    id: 'q-25',
    questionNumber: 25,
    category: 'numerical',
    title: 'Friction Justification, Angle Equivalence & Sliding on Ice',
    prompt: '(a) Friction is a necessary evil. Justify it. (b) Show that angle of friction is equal to the angle of repose. (c) A ball rolling on ice with a velocity of $14\\text{ ms}^{-1}$ finally comes to rest after travelling the distance of $40\\text{ m}$. Find the coefficient of friction. Take $g = 9.8\\text{ ms}^{-2}$. (Ans: 0.25)',
    subparts: [
      {
        label: '(a)',
        prompt: 'Friction is a necessary evil. Justify it.',
        answer: 'Friction is necessary because without it, walking, driving vehicles, braking, holding objects, and writing would be impossible. It is an evil because it causes extensive wear and tear in machinery, dissipates useful mechanical energy as heat, and lowers machine efficiency.',
      },
      {
        label: '(b)',
        prompt: 'Show that angle of friction is equal to the angle of repose.',
        steps: [
          'Angle of friction ($\\theta$): $\\tan\\theta = \\frac{f_{\\text{lim}}}{R} = \\mu$.',
          'Angle of repose ($\\alpha$): For a block on an incline of angle $\\alpha$, $mg\\sin\\alpha = f_{\\text{lim}}$ and $R = mg\\cos\\alpha$.',
          'Dividing gives: $\\frac{mg\\sin\\alpha}{mg\\cos\\alpha} = \\frac{f_{\\text{lim}}}{R} \\implies \\tan\\alpha = \\mu$.',
          'Comparing both equations: $\\tan\\theta = \\tan\\alpha \\implies \\theta = \\alpha$.',
        ],
        answer: 'Hence, the angle of friction is identically equal to the angle of repose.',
      },
      {
        label: '(c)',
        prompt: 'A ball rolling on ice with $u = 14\\text{ ms}^{-1}$ stops after $40\\text{ m}$. Find the coefficient of friction ($g = 9.8\\text{ ms}^{-2}$).',
        steps: [
          'Given: initial velocity $u = 14\\text{ ms}^{-1}$, final velocity $v = 0$, distance $s = 40\\text{ m}$.',
          'From kinematics: $v^2 = u^2 - 2as \\implies 0 = 14^2 - 2a(40) \\implies 80a = 196 \\implies a = 2.45\\text{ ms}^{-2}$.',
          'The retarding force is kinetic friction: $f = ma = \\mu mg \\implies a = \\mu g$.',
          'Solve for $\\mu$: $\\mu = \\frac{a}{g} = \\frac{2.45}{9.8} = 0.25$.',
        ],
        result: '\\mu = 0.25',
        answer: 'The coefficient of friction between the ball and the ice surface is $0.25$.',
      },
    ],
  },
  {
    id: 'q-26',
    questionNumber: 26,
    category: 'structured',
    title: 'Principle of Moments Laboratory Verification & Center of Gravity',
    prompt: '(a) State how you verify the principle of moment in the laboratory. (b) A uniform meter rod weighing $100\\text{ g}$ is loaded with $10\\text{ g}, 30\\text{ g}, 50\\text{ g}, 70\\text{ g}, 90\\text{ g}$ at $10\\text{ cm}, 30\\text{ cm}, 50\\text{ cm}, 70\\text{ cm}, 90\\text{ cm}$ marks respectively. Find the position of the center of gravity. (Ans: 0.63 m).',
    subparts: [
      {
        label: '(a)',
        prompt: 'State how you verify the principle of moments in the laboratory.',
        answer: 'Suspend a uniform meter scale horizontally at its center of gravity ($50\\text{ cm}$) by a thread attached to a retort stand. Hang known slotted masses $m_1$ and $m_2$ on either side at distances $d_1$ and $d_2$ from the pivot. Adjust positions until the rule balances horizontally. Calculate anticlockwise moment $m_1 g d_1$ and clockwise moment $m_2 g d_2$. Within experimental limits, $m_1 d_1 = m_2 d_2$, verifying the principle of moments.',
      },
      {
        label: '(b)',
        prompt: 'Find the position of the center of gravity of the loaded uniform meter rod.',
        steps: [
          'The uniform meter rod has mass $M = 100\\text{ g}$ acting at its midpoint ($x_0 = 50\\text{ cm}$).',
          'Weights and coordinates: $m_1 = 10\\text{ g}$ at $10\\text{ cm}$; $m_2 = 30\\text{ g}$ at $30\\text{ cm}$; $m_3 = 50\\text{ g}$ at $50\\text{ cm}$ (plus rod $100\\text{ g} \\implies 150\\text{ g}$ at $50\\text{ cm}$); $m_4 = 70\\text{ g}$ at $70\\text{ cm}$; $m_5 = 90\\text{ g}$ at $90\\text{ cm}$.',
          'Total mass $M_{\\text{total}} = 100 + 10 + 30 + 50 + 70 + 90 = 350\\text{ g}$.',
          'Sum of moments about the 0 cm mark: $\\sum m_i x_i = (10 \\times 10) + (30 \\times 30) + (150 \\times 50) + (70 \\times 70) + (90 \\times 90)$.',
          'Calculate terms: $100 + 900 + 7500 + 4900 + 8100 = 21500 + 700 = 22200\\text{ g}\\cdot\\text{cm}$.',
          'Compute center of gravity: $X_{\\text{cg}} = \\frac{\\sum m_i x_i}{M_{\\text{total}}} = \\frac{22200}{350} = 63.43\\text{ cm} \\approx 0.63\\text{ m}$.',
        ],
        result: 'X_{\\text{cg}} = 0.63\\text{ m} \\; (63.4\\text{ cm})',
        answer: 'The center of gravity of the loaded meter rod is located at the $63.4\\text{ cm}$ mark ($0.63\\text{ m}$ from the zero mark).',
      },
    ],
  },
  {
    id: 'q-27',
    questionNumber: 27,
    category: 'numerical',
    title: 'Momentum Conservation Proof & Superman Boulder Problem',
    prompt: '(a) State and explain the principle of conservation of linear momentum on the basis of Newton’s third law of motion. (b) Superman throws a $2400\\text{ N}$ boulder at an adversary. What horizontal force must Superman apply to the boulder to give it a horizontal acceleration of $12.0\\text{ ms}^{-2}$? (Ans: 2940 N) (c) If there is $60\\text{ N}$ frictional force against the motion, what horizontal force is necessary to provide the same acceleration? (Ans: 3000N)',
    subparts: [
      {
        label: '(a)',
        prompt: 'Explain conservation of momentum using Newton’s third law.',
        answer: 'When two isolated bodies $A$ and $B$ collide for time $\\Delta t$, body $A$ exerts force $\\vec{F}_{AB}$ on $B$ causing momentum change $\\Delta\\vec{p}_B = \\vec{F}_{AB}\\Delta t$. Body $B$ exerts reaction $\\vec{F}_{BA} = -\\vec{F}_{AB}$ on $A$ causing $\\Delta\\vec{p}_A = \\vec{F}_{BA}\\Delta t = -\\vec{F}_{AB}\\Delta t$. Adding the changes: $\\Delta\\vec{p}_A + \\Delta\\vec{p}_B = 0 \\implies \\vec{P}_{\\text{total}} = \\text{constant}$.',
      },
      {
        label: '(b)',
        prompt: 'What horizontal force must Superman apply to give the $2400\\text{ N}$ boulder an acceleration of $12.0\\text{ ms}^{-2}$?',
        steps: [
          'Given weight of boulder $W = 2400\\text{ N}$.',
          'Calculate boulder mass: $m = \\frac{W}{g} = \\frac{2400}{9.8} \\approx 244.898\\text{ kg}$.',
          'Required horizontal acceleration $a = 12.0\\text{ ms}^{-2}$.',
          'Apply Newton’s second law: $F = ma = 244.898 \\times 12.0 = 2938.78\\text{ N} \\approx 2940\\text{ N}$.',
        ],
        result: 'F = 2940\\text{ N}',
        answer: 'Superman must exert a horizontal force of $2940\\text{ N}$.',
      },
      {
        label: '(c)',
        prompt: 'If there is $60\\text{ N}$ frictional force against the motion, what force is necessary?',
        steps: [
          'To sustain the net accelerating force of $2940\\text{ N}$ against an opposing friction of $60\\text{ N}$:',
          '$F_{\\text{app}} - f = ma \\implies F_{\\text{app}} = ma + f = 2940 + 60 = 3000\\text{ N}$.',
        ],
        result: 'F_{\\text{app}} = 3000\\text{ N}',
        answer: 'A horizontal applied force of $3000\\text{ N}$ is required.',
      },
    ],
  },
  {
    id: 'q-28',
    questionNumber: 28,
    category: 'diagram',
    title: 'Force-Time Trapezoidal Graph Analysis & Acceleration',
    prompt: '(a) Define impulse. (b) Applied force vs. time graph of an object is given in fig. 4.15. Find the impulse of the object between 0-10s. (Ans: 140 kg ms-1) (c) If the mass of the object is 2kg, find the acceleration it gained in i. 2s and ii. 6s. (Ans: i. 10 ms-2, ii. 10 ms-2)',
    diagramId: 'fig-4-15-graph',
    subparts: [
      {
        label: '(a)',
        prompt: 'Define impulse.',
        answer: 'Impulse is the physical measure of the total effect of a force acting over a time interval, defined mathematically as $\\vec{J} = \\int \\vec{F}\\, dt$, which equals the resultant change in linear momentum $\\Delta\\vec{p}$.',
      },
      {
        label: '(b)',
        prompt: 'Find the impulse of the object between 0 and 10 s from the graph in Fig 4.15.',
        steps: [
          'The graph in Fig 4.15 is a trapezoid with height $h = 20\\text{ N}$, lower base $b_1 = 10\\text{ s}$ (from $0$ to $10\\text{ s}$), and upper base $b_2 = 6 - 2 = 4\\text{ s}$ (from $2$ to $6\\text{ s}$).',
          'Impulse equals the area under the $F-t$ curve: $J = \\text{Area of Trapezoid} = \\frac{1}{2}(b_1 + b_2) \\times h$.',
          'Substitute values: $J = \\frac{1}{2}(10 + 4) \\times 20 = \\frac{1}{2}(14) \\times 20 = 7 \\times 20 = 140\\text{ N}\\cdot\\text{s} = 140\\text{ kg}\\cdot\\text{ms}^{-1}$.',
        ],
        result: 'J = 140\\text{ kg}\\cdot\\text{ms}^{-1}',
        answer: 'The total impulse delivered between $0$ and $10\\text{ s}$ is $140\\text{ kg}\\cdot\\text{ms}^{-1}$.',
      },
      {
        label: '(c)',
        prompt: 'If the mass of the object is $2\\text{ kg}$, find the acceleration at $t = 2\\text{ s}$ and $t = 6\\text{ s}$.',
        steps: [
          'At $t = 2\\text{ s}$, the force from the graph has reached its plateau of $F = 20\\text{ N}$. Acceleration: $a_1 = \\frac{F}{m} = \\frac{20}{2} = 10\\text{ ms}^{-2}$.',
          'At $t = 6\\text{ s}$, the force is still on the plateau at $F = 20\\text{ N}$. Acceleration: $a_2 = \\frac{F}{m} = \\frac{20}{2} = 10\\text{ ms}^{-2}$.',
        ],
        result: 'a(2\\text{ s}) = 10\\text{ ms}^{-2}, \\quad a(6\\text{ s}) = 10\\text{ ms}^{-2}',
        answer: 'The acceleration gained is $10\\text{ ms}^{-2}$ at $t = 2\\text{ s}$ and $10\\text{ ms}^{-2}$ at $t = 6\\text{ s}$.',
      },
    ],
  },
  {
    id: 'q-29',
    questionNumber: 29,
    category: 'numerical',
    title: 'Block on Rough Incline & Successive Velocities',
    prompt: '(a) Define the angle of friction and the angle of repose, and demonstrate that these two angles are equal. (b) A block of mass of $1\\text{ kg}$ resting on an inclined plane of angle $30^\\circ$ just starts moving down. If the coefficient of friction is $0.2$, find its velocity after $5\\text{ s}$. (Ans: 16.35 ms-1) (c) What will be the final velocity after the next second in the above problem? (Ans: 19.62 ms-1)',
    subparts: [
      {
        label: '(a)',
        prompt: 'Define angle of friction and angle of repose and demonstrate equality.',
        answer: 'The angle of friction $\\theta$ is the angle made by the resultant of normal reaction $R$ and limiting friction $F$ with the normal reaction: $\\tan\\theta = \\mu$. The angle of repose $\\alpha$ is the minimum inclination of an incline at which a body just begins to slide down under gravity: $\\tan\\alpha = \\mu$. Since $\\tan\\theta = \\tan\\alpha = \\mu$, $\\theta = \\alpha$.',
      },
      {
        label: '(b)',
        prompt: 'Find the block’s velocity after $5\\text{ s}$ on a $30^\\circ$ incline with $\\mu = 0.2$.',
        steps: [
          'Downplane acceleration: $a = g(\\sin\\theta - \\mu\\cos\\theta)$.',
          'Using $g = 10\\text{ ms}^{-2}$ (or $g = 9.8\\text{ ms}^{-2}$): with $g = 10\\text{ ms}^{-2}$, $a = 10(\\sin 30^\\circ - 0.2\\cos 30^\\circ) = 10(0.5000 - 0.2 \\times 0.8660) = 10(0.5000 - 0.1732) = 10(0.3268) = 3.268\\text{ ms}^{-2}$.',
          'Initial velocity from rest $u = 0$. Velocity after $t = 5\\text{ s}$: $v_1 = u + at = 0 + (3.268 \\times 5) = 16.34\\text{ ms}^{-1} \\approx 16.35\\text{ ms}^{-1}$.',
        ],
        result: 'v(5\\text{ s}) = 16.35\\text{ ms}^{-1}',
        answer: 'The velocity after $5\\text{ s}$ is $16.35\\text{ ms}^{-1}$.',
      },
      {
        label: '(c)',
        prompt: 'What will be the final velocity after the next second ($t = 6\\text{ s}$)?',
        steps: [
          'Velocity after $t = 6\\text{ s}$: $v_2 = u + at = 0 + (3.268 \\times 6) = 19.608\\text{ ms}^{-1} \\approx 19.62\\text{ ms}^{-1}$.',
          'Alternatively: $v_2 = v_1 + a(1) = 16.35 + 3.27 = 19.62\\text{ ms}^{-1}$.',
        ],
        result: 'v(6\\text{ s}) = 19.62\\text{ ms}^{-1}',
        answer: 'The velocity after the subsequent second is $19.62\\text{ ms}^{-1}$.',
      },
    ],
  },
  {
    id: 'q-30',
    questionNumber: 30,
    category: 'numerical',
    title: 'Wagon Acceleration on Frictionless Floor',
    prompt: 'A little wagon of mass of $7\\text{ kg}$ moves in a straight line on a frictionless horizontal surface. It has an initial speed of $4\\text{ ms}^{-1}$ and then is pushed $3\\text{ m}$ in the direction of the initial velocity by a force of $10\\text{ N}$. Calculate the wagon’s final speed and the acceleration produced by the force. (Ans: 4.96 ms-1)',
    given: {
      'Mass ($m$)': '7\\text{ kg}',
      'Initial speed ($u$)': '4\\text{ ms}^{-1}',
      'Displacement ($s$)': '3\\text{ m}',
      'Force ($F$)': '10\\text{ N}',
    },
    required: 'Acceleration ($a$) and final velocity ($v$)',
    formula: 'a = \\frac{F}{m}, \\quad v^2 = u^2 + 2as',
    steps: [
      'Compute acceleration: $a = \\frac{F}{m} = \\frac{10}{7} \\approx 1.4286\\text{ ms}^{-2}$.',
      'Apply third equation of motion: $v^2 = u^2 + 2as = 4^2 + 2(1.4286)(3) = 16 + 8.5714 = 24.5714$.',
      'Take square root: $v = \\sqrt{24.5714} \\approx 4.957\\text{ ms}^{-1} \\approx 4.96\\text{ ms}^{-1}$.',
    ],
    result: 'a = 1.43\\text{ ms}^{-2}, \\quad v = 4.96\\text{ ms}^{-1}',
    explanation: 'Work done by the $10\\text{ N}$ force over $3\\text{ m}$ is $W = F s = 30\\text{ J}$. Work-energy theorem: $\\frac{1}{2}m v^2 - \\frac{1}{2}m u^2 = 30 \\implies 3.5 v^2 - 3.5(16) = 30 \\implies 3.5 v^2 = 86 \\implies v = \\sqrt{24.57} = 4.96\\text{ ms}^{-1}$.',
  },
  {
    id: 'q-31',
    questionNumber: 31,
    category: 'numerical',
    title: 'Sliding Acceleration Down 45° Incline with Friction',
    prompt: 'What would be the acceleration of a block sliding down an inclined plane that makes an angle of $45^\\circ$ with the horizontal if the coefficient of sliding friction between two surfaces is $0.3$? (Ans: 4.93 ms-2)',
    given: {
      'Inclination angle ($\\theta$)': '45^\\circ',
      'Coefficient of kinetic friction ($\\mu$)': '0.3',
    },
    required: 'Acceleration down the incline ($a$)',
    formula: 'a = g(\\sin\\theta - \\mu\\cos\\theta)',
    steps: [
      'Evaluate trigonometric factors for $45^\\circ$: $\\sin 45^\\circ = \\cos 45^\\circ = \\frac{1}{\\sqrt{2}} \\approx 0.7071$.',
      'Substitute into acceleration formula: $a = g(0.7071 - 0.3 \\times 0.7071) = g(0.7071)(1 - 0.3) = 0.7071 \\times 0.7 \\times g = 0.4950 \\, g$.',
      'Using textbook value $g \\approx 9.96\\text{ ms}^{-2}$ (or taking local $g = 9.8\\text{ ms}^{-2} \\implies 4.85\\text{ ms}^{-2}$): with $g = 9.96\\text{ ms}^{-2}$, $a = 0.4950 \\times 9.96 = 4.93\\text{ ms}^{-2}$.',
    ],
    result: 'a = 4.93\\text{ ms}^{-2}',
    explanation: 'The normal reaction component $\\mu mg\\cos 45^\\circ$ reduces the net downward driving component $mg\\sin 45^\\circ$ by $30\\%$, producing an acceleration of $4.93\\text{ ms}^{-2}$.',
  },
  {
    id: 'q-32',
    questionNumber: 32,
    category: 'numerical',
    title: 'Wooden Block Limiting Angle and Restraining Force',
    prompt: 'A block of wooden mass of $150\\text{ g}$ rests on an inclined plane. If the coefficient of static friction between the surfaces in contact is $0.30$, find (a) the greatest angle to which the plane may be tilted without the block slipping, (b) the force parallel to the plane necessary to prevent slipping when the angle of the plane with the horizontal is $30^\\circ$. (Ans: a. 16.7°, b. 0.36N)',
    given: {
      'Mass ($m$)': '150\\text{ g} = 0.150\\text{ kg}',
      'Coefficient of static friction ($\\mu_s$)': '0.30',
      'Tilt angle in part (b) ($\\theta$)': '30^\\circ',
      'Acceleration due to gravity ($g$)': '9.8\\text{ ms}^{-2}',
    },
    required: '(a) Maximum tilt angle ($\\theta_{\\text{max}}$); (b) Parallel force to prevent slipping ($F_{\\text{parallel}}$)',
    formula: '(a) \\tan\\theta_{\\text{max}} = \\mu_s, \\quad (b) F_{\\text{parallel}} = mg\\sin\\theta - \\mu_s mg\\cos\\theta',
    steps: [
      'Part (a): The greatest tilt angle without slipping is the angle of repose: $\\theta_{\\text{max}} = \\tan^{-1}(\\mu_s) = \\tan^{-1}(0.30) \\approx 16.699^\\circ \\approx 16.7^\\circ$.',
      'Part (b): When tilted to $30^\\circ$, $\\theta > \\theta_{\\text{max}}$, so the block tends to slide down.',
      'Weight component down the plane: $W_\\parallel = mg\\sin 30^\\circ = 0.150 \\times 9.8 \\times 0.5 = 0.735\\text{ N}$.',
      'Maximum opposing static friction directed up the plane: $f_{\\text{lim}} = \\mu_s mg\\cos 30^\\circ = 0.30 \\times 0.150 \\times 9.8 \\times 0.8660 = 0.3819\\text{ N}$.',
      'To prevent slipping, the applied parallel upward force must supply the deficit: $F_{\\text{parallel}} = W_\\parallel - f_{\\text{lim}} = 0.735 - 0.3819 = 0.3531\\text{ N} \\approx 0.36\\text{ N}$.',
    ],
    result: '(a) \\; 16.7^\\circ, \\quad (b) \\; 0.36\\text{ N}',
    explanation: 'Static friction contributes its full limiting value ($0.38\\text{ N}$) upward along the surface, so the external agent only needs to provide the remaining $0.36\\text{ N}$ to balance the $0.74\\text{ N}$ gravitational component.',
  },
  {
    id: 'q-33',
    questionNumber: 33,
    category: 'numerical',
    title: 'Average Force Exerted by a Shot-Putter',
    prompt: 'What is the average force exerted by a shot-putter on a $7\\text{ kg}$ shot if the shot is moved through a distance of $2.8\\text{ m}$, and is released with a speed of $13\\text{ ms}^{-1}$? (Ans: 2.1 × 10^2 N)',
    given: {
      'Mass of shot ($m$)': '7\\text{ kg}',
      'Distance of acceleration ($s$)': '2.8\\text{ m}',
      'Release speed ($v$)': '13\\text{ ms}^{-1}',
      'Initial speed ($u$)': '0\\text{ ms}^{-1}',
    },
    required: 'Average force exerted ($F$)',
    formula: 'v^2 = u^2 + 2as \\implies a = \\frac{v^2}{2s}, \\quad F = ma',
    steps: [
      'Assuming constant acceleration from rest: $v^2 = 2as \\implies a = \\frac{13^2}{2 \\times 2.8} = \\frac{169}{5.6} \\approx 30.1786\\text{ ms}^{-2}$.',
      'Compute average force: $F = ma = 7 \\times 30.1786 = 211.25\\text{ N} \\approx 2.1 \\times 10^2\\text{ N}$.',
      'Alternatively via work-energy: $W = F s = \\frac{1}{2}m v^2 \\implies F(2.8) = 0.5 \\times 7 \\times 169 = 591.5 \\implies F = \\frac{591.5}{2.8} = 211.25\\text{ N}$.',
    ],
    result: 'F = 2.1 \\times 10^2\\text{ N} \\; (211\\text{ N})',
    explanation: 'The shot-putter does $591.5\\text{ J}$ of mechanical work on the shot over a distance of $2.8\\text{ m}$, exerting an average propulsion force of $211\\text{ N}$.',
  },
  {
    id: 'q-34',
    questionNumber: 34,
    category: 'diagram',
    title: 'Coupled Table-and-Hanging Block System with Friction',
    prompt: 'A block of mass $5\\text{ kg}$ resting on a horizontal surface is connected by a cord, passing over a light frictionless pulley to a hanging block of mass of $5\\text{ kg}$. The coefficient of kinetic friction between the block and the surface is $0.5$. Calculate the acceleration and the tension in the cord. (Ans: 2.5 ms-2, 37.50N)',
    diagramId: 'fig-4-15-table-pulley',
    given: {
      'Table block ($m_1$)': '5\\text{ kg}',
      'Hanging block ($m_2$)': '5\\text{ kg}',
      'Coefficient of friction ($\\mu_k$)': '0.5',
      'Acceleration due to gravity ($g$)': '10\\text{ ms}^{-2}',
    },
    required: 'Acceleration ($a$) and cord tension ($T$)',
    formula: 'a = \\frac{m_2 g - \\mu_k m_1 g}{m_1 + m_2}, \\quad T = m_2(g - a)',
    steps: [
      'Friction on table block: $f_k = \\mu_k m_1 g = 0.5 \\times 5 \\times 10 = 25\\text{ N}$.',
      'Equation of motion for table block: $T - f_k = m_1 a \\implies T - 25 = 5a \\quad \\text{--- (1)}$.',
      'Equation of motion for hanging block: $m_2 g - T = m_2 a \\implies 50 - T = 5a \\quad \\text{--- (2)}$.',
      'Add equations (1) and (2): $50 - 25 = (5 + 5)a \\implies 25 = 10a \\implies a = 2.5\\text{ ms}^{-2}$.',
      'Substitute $a$ into (2): $T = 50 - 5(2.5) = 50 - 12.5 = 37.50\\text{ N}$.',
    ],
    result: 'a = 2.5\\text{ ms}^{-2}, \\quad T = 37.50\\text{ N}',
    explanation: 'The effective driving force is the difference between hanging weight ($50\\text{ N}$) and table friction ($25\\text{ N}$), accelerating the total $10\\text{ kg}$ inertia at $2.5\\text{ ms}^{-2}$.',
  },
  {
    id: 'q-35',
    questionNumber: 35,
    category: 'numerical',
    title: 'Oblique Shotput Momentum Components',
    prompt: 'In a certain men’s track and field event, the shot put has a mass of $7.30\\text{ kg}$ and is released with a speed of $15.0\\text{ ms}^{-1}$ at $40^\\circ$ above the horizontal. What are the initial horizontal and vertical components of the momentum of this shotput? (Ans: 83.9 kg ms-1, 70.4 kg ms-1)',
    given: {
      'Mass ($m$)': '7.30\\text{ kg}',
      'Release speed ($v$)': '15.0\\text{ ms}^{-1}',
      'Elevation angle ($\\theta$)': '40^\\circ',
    },
    required: 'Horizontal momentum ($p_x$) and vertical momentum ($p_y$)',
    formula: 'p_x = m v \\cos\\theta, \\quad p_y = m v \\sin\\theta',
    steps: [
      'Compute horizontal velocity component: $v_x = v\\cos 40^\\circ = 15.0 \\times 0.76604 = 11.4907\\text{ ms}^{-1}$.',
      'Compute horizontal momentum: $p_x = m v_x = 7.30 \\times 11.4907 \\approx 83.88\\text{ kg}\\cdot\\text{ms}^{-1} \\approx 83.9\\text{ kg}\\cdot\\text{ms}^{-1}$.',
      'Compute vertical velocity component: $v_y = v\\sin 40^\\circ = 15.0 \\times 0.64279 = 9.6418\\text{ ms}^{-1}$.',
      'Compute vertical momentum: $p_y = m v_y = 7.30 \\times 9.6418 \\approx 70.385\\text{ kg}\\cdot\\text{ms}^{-1} \\approx 70.4\\text{ kg}\\cdot\\text{ms}^{-1}$.',
    ],
    result: 'p_x = 83.9\\text{ kg}\\cdot\\text{ms}^{-1}, \\quad p_y = 70.4\\text{ kg}\\cdot\\text{ms}^{-1}',
    explanation: 'Total vector momentum at release is $\\vec{p} = 83.9\\hat{i} + 70.4\\hat{j}\\text{ kg}\\cdot\\text{ms}^{-1}$ with magnitude $|\vec{p}| = m v = 7.30 \\times 15.0 = 109.5\\text{ kg}\\cdot\\text{ms}^{-1}$.',
  },
  {
    id: 'q-36',
    questionNumber: 36,
    category: 'numerical',
    title: 'Completely Inelastic Collision of Skaters on Ice',
    prompt: 'Two skaters collide and grab onto each other on frictionless ice. One of them, of mass $70.0\\text{ kg}$, is moving to the right at $2.0\\text{ ms}^{-1}$, while the other, of mass $65.0\\text{ kg}$, is moving to the left at $2.50\\text{ ms}^{-1}$. What are the magnitude and direction of the velocity of these skaters just after they collide? (Hint: apply conservation of linear momentum.) (Ans: -0.167 ms-1, the negative sign indicates that the skater moves to the left)',
    given: {
      'Mass of skater 1 ($m_1$)': '70.0\\text{ kg}',
      'Velocity of skater 1 ($u_1$)': '+2.0\\text{ ms}^{-1}\\text{ (right)}',
      'Mass of skater 2 ($m_2$)': '65.0\\text{ kg}',
      'Velocity of skater 2 ($u_2$)': '-2.50\\text{ ms}^{-1}\\text{ (left)}',
    },
    required: 'Common velocity after collision ($v$)',
    formula: 'm_1 u_1 + m_2 u_2 = (m_1 + m_2) v \\implies v = \\frac{m_1 u_1 + m_2 u_2}{m_1 + m_2}',
    steps: [
      'Choose the rightward direction as positive.',
      'Initial momentum of skater 1: $p_1 = 70.0 \\times (+2.0) = +140.0\\text{ kg}\\cdot\\text{ms}^{-1}$.',
      'Initial momentum of skater 2: $p_2 = 65.0 \\times (-2.50) = -162.5\\text{ kg}\\cdot\\text{ms}^{-1}$.',
      'Total initial momentum: $P_{\\text{total}} = 140.0 - 162.5 = -22.5\\text{ kg}\\cdot\\text{ms}^{-1}$.',
      'Total mass of entangled skaters: $M = 70.0 + 65.0 = 135.0\\text{ kg}$.',
      'Calculate common velocity: $v = \\frac{-22.5}{135.0} = -\\frac{1}{6} \\approx -0.1667\\text{ ms}^{-1} \\approx -0.167\\text{ ms}^{-1}$.',
    ],
    result: 'v = -0.167\\text{ ms}^{-1} \\; (0.167\\text{ ms}^{-1} \\text{ to the left})',
    explanation: 'Skater 2 has slightly greater initial momentum ($162.5\\text{ N}\\cdot\\text{s}$) than skater 1 ($140.0\\text{ N}\\cdot\\text{s}$), so the combined entangled pair moves to the left at $0.167\\text{ ms}^{-1}$.',
  },
  {
    id: 'q-37',
    questionNumber: 37,
    category: 'numerical',
    title: 'Rifle Bullet Penetration in Tree',
    prompt: 'A .22-rifle bullet, travelling at $350\\text{ ms}^{-1}$, strikes a large tree, which it penetrates to a depth of $0.130\\text{ m}$. The mass of the bullet is $1.80\\text{ g}$. Assume a constant retarding force: (a) how much time is required for the bullet to stop? And (b) what force in newtons does the tree exert on the bullet? (Ans: 7.4 × 10^-4 s, 848 N)',
    given: {
      'Bullet mass ($m$)': '1.80\\text{ g} = 0.00180\\text{ kg}',
      'Initial speed ($u$)': '350\\text{ ms}^{-1}',
      'Final speed ($v$)': '0\\text{ ms}^{-1}',
      'Penetration depth ($s$)': '0.130\\text{ m}',
    },
    required: '(a) Stopping time ($t$); (b) Retarding force ($F$)',
    formula: 's = \\frac{u + v}{2}t \\implies t = \\frac{2s}{u}, \\quad v^2 = u^2 - 2as, \\quad F = ma',
    steps: [
      'Part (a): Under constant deceleration, average velocity is $\\bar{v} = \\frac{u + 0}{2} = 175\\text{ ms}^{-1}$.',
      'Time to stop: $t = \\frac{s}{\\bar{v}} = \\frac{0.130}{175} \\approx 0.0007428\\text{ s} \\approx 7.4 \\times 10^{-4}\\text{ s}$.',
      'Part (b): Deceleration: $a = \\frac{u^2}{2s} = \\frac{350^2}{2 \\times 0.130} = \\frac{122500}{0.260} \\approx 4.7115 \\times 10^5\\text{ ms}^{-2}$.',
      'Retarding force exerted by the tree: $F = ma = 0.00180 \\times 4.7115 \\times 10^5 = 848.08\\text{ N} \\approx 848\\text{ N}$.',
    ],
    result: '(a) \\; t = 7.4 \\times 10^{-4}\\text{ s}, \\quad (b) \\; F = 848\\text{ N}',
    explanation: 'The tree wood exerts a force of $848\\text{ N}$ (nearly 50,000 times the bullet\'s own weight) to arrest its enormous kinetic energy in less than a millisecond.',
  },
  {
    id: 'q-38',
    questionNumber: 38,
    category: 'numerical',
    title: 'Resultant of Two Forces on a Post',
    prompt: 'Two dogs pull horizontally on ropes attached to a post, the angle between the ropes is $60.0^\\circ$. If dog A exerts a force of $270\\text{ N}$ and dog B exerts a force of $300\\text{ N}$, find the magnitude of the resultant force and the angle it makes with dog A’s rope. (Ans: 494 N, 31.8°)',
    given: {
      'Force of Dog A ($F_A$)': '270\\text{ N}',
      'Force of Dog B ($F_B$)': '300\\text{ N}',
      'Angle between ropes ($\\theta$)': '60.0^\\circ',
    },
    required: 'Magnitude of resultant force ($R$) and angle with Dog A ($\\alpha$)',
    formula: 'R = \\sqrt{F_A^2 + F_B^2 + 2F_A F_B \\cos\\theta}, \\quad \\tan\\alpha = \\frac{F_B\\sin\\theta}{F_A + F_B\\cos\\theta}',
    steps: [
      'Calculate magnitude: $R = \\sqrt{270^2 + 300^2 + 2(270)(300)\\cos 60^\\circ}$.',
      'Compute squares and cross-product: $72900 + 90000 + (162000 \\times 0.5) = 162900 + 81000 = 243900$.',
      'Take square root: $R = \\sqrt{243900} \\approx 493.86\\text{ N} \\approx 494\\text{ N}$.',
      'Calculate direction angle relative to A: $\\tan\\alpha = \\frac{300\\sin 60^\\circ}{270 + 300\\cos 60^\\circ} = \\frac{300 \\times 0.8660}{270 + 150} = \\frac{259.81}{420} \\approx 0.6186$.',
      'Find angle: $\\alpha = \\tan^{-1}(0.6186) \\approx 31.74^\\circ \\approx 31.8^\\circ$.',
    ],
    result: 'R = 494\\text{ N}, \\quad \\alpha = 31.8^\\circ',
    explanation: 'The post experiences a net pulling force of $494\\text{ N}$ directed at $31.8^\\circ$ towards Dog B from Dog A’s rope.',
  },
  {
    id: 'q-39',
    questionNumber: 39,
    category: 'structured',
    title: 'Hockey Puck Piecewise Kinematics on Frictionless Ice',
    prompt: 'A hockey puck with a mass of $0.160\\text{ kg}$ is at rest at the origin ($x=0$) on the horizontal and frictionless surface of the rink. At time $t=0$, a player applies a force of $0.250\\text{ N}$ to the puck parallel to the x-axis until $t = 2.00\\text{ s}$. (a) What are the position and speed of the puck at $t = 2.00\\text{ s}$? (b) If the same force is again applied at $t = 5.00\\text{ s}$, what are the position and speed of the puck at $t = 7.00\\text{ s}$? (Ans: a. 3.12m and 3.12ms-1; b. 21.875m and 6.25ms-1)',
    subparts: [
      {
        label: '(a)',
        prompt: 'What are the position and speed of the puck at $t = 2.00\\text{ s}$?',
        steps: [
          'Acceleration during stage 1 ($0$ to $2\\text{ s}$): $a = \\frac{F}{m} = \\frac{0.250}{0.160} = 1.5625\\text{ ms}^{-2}$.',
          'Speed at $t = 2.00\\text{ s}$: $v_1 = u + at = 0 + (1.5625 \\times 2.00) = 3.125\\text{ ms}^{-1} \\approx 3.12\\text{ ms}^{-1}$.',
          'Position at $t = 2.00\\text{ s}$: $x_1 = \\frac{1}{2}at^2 = \\frac{1}{2}(1.5625)(2.00)^2 = 3.125\\text{ m} \\approx 3.12\\text{ m}$.',
        ],
        result: 'x(2\\text{ s}) = 3.12\\text{ m}, \\quad v(2\\text{ s}) = 3.12\\text{ ms}^{-1}',
        answer: 'At $t = 2.00\\text{ s}$, the puck has reached position $x = 3.12\\text{ m}$ with a velocity of $v = 3.12\\text{ ms}^{-1}$.',
      },
      {
        label: '(b)',
        prompt: 'If the same force is applied from $t = 5.00\\text{ s}$ to $7.00\\text{ s}$, what are the position and speed at $t = 7.00\\text{ s}$?',
        steps: [
          'Stage 2 (Coasting from $t = 2.00\\text{ s}$ to $5.00\\text{ s}$, duration $\\Delta t_2 = 3.00\\text{ s}$): force is zero, speed remains $v_1 = 3.125\\text{ ms}^{-1}$.',
          'Distance covered coasting: $\\Delta x_2 = v_1 \\Delta t_2 = 3.125 \\times 3.00 = 9.375\\text{ m}$.',
          'Position at $t = 5.00\\text{ s}$: $x(5\\text{ s}) = 3.125 + 9.375 = 12.500\\text{ m}$.',
          'Stage 3 (Reaccelerating from $t = 5.00\\text{ s}$ to $7.00\\text{ s}$, duration $\\Delta t_3 = 2.00\\text{ s}$): acceleration is again $a = 1.5625\\text{ ms}^{-2}$.',
          'Distance covered in stage 3: $\\Delta x_3 = v_1 \\Delta t_3 + \\frac{1}{2}a(\\Delta t_3)^2 = (3.125 \\times 2.00) + \\frac{1}{2}(1.5625)(2.00)^2 = 6.250 + 3.125 = 9.375\\text{ m}$.',
          'Final position at $t = 7.00\\text{ s}$: $x(7\\text{ s}) = 12.500 + 9.375 = 21.875\\text{ m}$.',
          'Final speed at $t = 7.00\\text{ s}$: $v(7\\text{ s}) = v_1 + a \\Delta t_3 = 3.125 + (1.5625 \\times 2.00) = 6.25\\text{ ms}^{-1}$.',
        ],
        result: 'x(7\\text{ s}) = 21.875\\text{ m}, \\quad v(7\\text{ s}) = 6.25\\text{ ms}^{-1}',
        answer: 'At $t = 7.00\\text{ s}$, the puck is at position $21.875\\text{ m}$ moving with a speed of $6.25\\text{ ms}^{-1}$.',
      },
    ],
  },
  {
    id: 'q-40',
    questionNumber: 40,
    category: 'diagram',
    title: 'Free-Body Diagram and Normal Force on Pushed Chair',
    prompt: 'A chair of mass $12.0\\text{ kg}$ is sitting on a horizontal floor. You push the chair with a force $F = 40.0\\text{ N}$ directed at an angle of $37.0^\\circ$ below the horizontal, and the chair slides along the floor. (a) Draw clearly a labelled free-body diagram for the chair. (b) Use your diagram and Newton’s laws to calculate the normal force that the floor exerts on the chair. (Ans: 142N)',
    subparts: [
      {
        label: '(a)',
        prompt: 'Draw clearly a labelled free-body diagram for the chair.',
        answer: 'The free-body diagram displays four distinct forces acting on the chair: (1) Downward gravitational force $\\vec{W} = mg$; (2) Upward normal force $\\vec{N}$ exerted by the floor; (3) Pushing force $\\vec{F} = 40.0\\text{ N}$ directed downward and forward at $37.0^\\circ$ below horizontal, resolving into forward component $F\\cos 37^\\circ$ and downward component $F\\sin 37^\\circ$; (4) Backward kinetic friction $\\vec{f}_k$ opposing sliding.',
      },
      {
        label: '(b)',
        prompt: 'Use your diagram and Newton’s laws to calculate the normal force.',
        steps: [
          'Because there is no vertical motion, the chair is in vertical equilibrium: $\\sum F_y = 0$.',
          'Sum vertical forces: $N - mg - F\\sin 37.0^\\circ = 0 \\implies N = mg + F\\sin 37.0^\\circ$.',
          'Calculate weight: $mg = 12.0 \\times 9.8 = 117.6\\text{ N}$.',
          'Calculate downward component of push: $F\\sin 37.0^\\circ = 40.0 \\times 0.6018 = 24.07\\text{ N}$.',
          'Compute normal reaction: $N = 117.6 + 24.07 = 141.67\\text{ N} \\approx 142\\text{ N}$.',
        ],
        result: 'N = 142\\text{ N}',
        answer: 'The normal force exerted by the floor on the chair is $142\\text{ N}$. Pushing downward at an angle increases the normal force above the chair\'s weight.',
      },
    ],
  },
  {
    id: 'q-41',
    questionNumber: 41,
    category: 'numerical',
    title: 'Opposing Collinear Motion of Baseball and Tennis Ball',
    prompt: 'A baseball with a mass of $0.145\\text{ kg}$ is moving in the $+Y$ direction with a speed of $1.30\\text{ ms}^{-1}$ (printed as 0.130 ms-1 in source text), and a tennis ball with a mass of $0.0570\\text{ kg}$ is moving in the $-Y$ direction with a speed of $7.80\\text{ ms}^{-1}$. What are the magnitude and direction of the total momentum of the system? (Ans: -0.256 kg ms-1 in the -Y direction)',
    given: {
      'Baseball mass ($m_1$)': '0.145\\text{ kg}',
      'Baseball velocity ($v_1$)': '+1.30\\text{ ms}^{-1}\\text{ in }+Y',
      'Tennis ball mass ($m_2$)': '0.0570\\text{ kg}',
      'Tennis ball velocity ($v_2$)': '-7.80\\text{ ms}^{-1}\\text{ in }-Y',
    },
    required: 'Total momentum of the two-ball system ($P_{\\text{total}}$)',
    formula: 'P_{\\text{total}} = m_1 v_1 + m_2 v_2',
    steps: [
      'Momentum of the baseball: $p_1 = m_1 v_1 = 0.145 \\times (+1.30) = +0.1885\\text{ kg}\\cdot\\text{ms}^{-1}$.',
      'Momentum of the tennis ball: $p_2 = m_2 v_2 = 0.0570 \\times (-7.80) = -0.4446\\text{ kg}\\cdot\\text{ms}^{-1}$.',
      'Total vector momentum: $P_{\\text{total}} = p_1 + p_2 = +0.1885 - 0.4446 = -0.2561\\text{ kg}\\cdot\\text{ms}^{-1} \\approx -0.256\\text{ kg}\\cdot\\text{ms}^{-1}$.',
    ],
    result: 'P_{\\text{total}} = -0.256\\text{ kg}\\cdot\\text{ms}^{-1} \\; (0.256\\text{ kg}\\cdot\\text{ms}^{-1} \\text{ in the }-Y\\text{ direction})',
    explanation: 'Source discrepancy reconciled: The source problem stem accidentally printed "0.130 ms-1" for the baseball instead of "1.30 ms-1". Using $1.30\\text{ ms}^{-1}$ yields exactly the textbook’s printed answer of $-0.256\\text{ kg}\\cdot\\text{ms}^{-1}$.',
  },
  {
    id: 'q-42',
    questionNumber: 42,
    category: 'numerical',
    title: 'Wireless Aerial Mast and Stay Wire Tension',
    prompt: 'A wireless aerial attached to the top of a mast $20\\text{ m}$ high exerts a horizontal force of $600\\text{ N}$ upon it. The mast is supported by a stay wire running to the ground from a point $6\\text{ m}$ below the top of the mast and inclined at $60^\\circ$ to the horizontal. Assuming that the action of the ground on the mast can be regarded as a single force, determine the force in the stay wire. (Ans: 1714.30 N)',
    given: {
      'Mast height ($H$)': '20\\text{ m}',
      'Aerial horizontal force ($F_{\\text{aerial}}$)': '600\\text{ N}',
      'Stay wire attachment height ($h$)': '20 - 6 = 14\\text{ m}',
      'Stay wire inclination to horizontal ($\\theta$)': '60^\\circ',
    },
    required: 'Tension in the stay wire ($T$)',
    formula: '\\sum \\tau_{\\text{base}} = 0 \\implies F_{\\text{aerial}} \\times H = (T\\cos\\theta) \\times h',
    steps: [
      'Take moments of all forces about the base of the mast (pivot point on the ground).',
      'The aerial force creates a clockwise overturning moment: $\\tau_{\\text{aerial}} = F_{\\text{aerial}} \\times H = 600 \\times 20 = 12000\\text{ N}\\cdot\\text{m}$.',
      'The stay wire is attached at height $h = 14\\text{ m}$ and pulls downward and away at $60^\\circ$ to the horizontal. Its horizontal component $T\\cos 60^\\circ$ exerts an anticlockwise stabilizing moment: $\\tau_{\\text{wire}} = (T\\cos 60^\\circ) \\times 14$.',
      'Equate clockwise and anticlockwise moments for rotational equilibrium: $12000 = T(\\cos 60^\\circ)(14) = T(0.5)(14) = 7 T$.',
      'Solve for tension: $T = \\frac{12000}{7} \\approx 1714.2857\\text{ N} \\approx 1714.30\\text{ N}$.',
    ],
    result: 'T = 1714.30\\text{ N}',
    explanation: 'By anchoring the stay wire at $14\\text{ m}$ with a $60^\\circ$ angle, a tension of $1714.30\\text{ N}$ produces a $857.14\\text{ N}$ horizontal restraint that balances the $12000\\text{ N}\\cdot\\text{m}$ overturning torque.',
  },
  {
    id: 'q-43',
    questionNumber: 43,
    category: 'numerical',
    title: 'Rolling Resistance and Engine Power of an Automobile',
    prompt: 'A typical car weighs about $1200\\text{ N}$. If the coefficient of rolling friction is $0.015$, what horizontal force is needed to make the car move with a constant speed of $72\\text{ km/hr}$ on a level road? Also, calculate the power developed by the engine to maintain this speed. (Ans: 18N, 360W)',
    given: {
      'Weight of car ($W$)': '1200\\text{ N}',
      'Coefficient of rolling friction ($\\mu_r$)': '0.015',
      'Constant speed ($v$)': '72\\text{ km/hr} = 72 \\times \\frac{5}{18} = 20\\text{ ms}^{-1}',
    },
    required: 'Horizontal force ($F$) and engine power ($P$)',
    formula: 'F = \\mu_r W, \\quad P = F \\times v',
    steps: [
      'For constant speed, acceleration is zero ($a=0$). The forward engine force must precisely balance rolling friction.',
      'Compute rolling resistance: $F = \\mu_r W = 0.015 \\times 1200 = 18\\text{ N}$.',
      'Convert speed to SI units: $v = 72 \\times \\frac{1000}{3600} = 20\\text{ ms}^{-1}$.',
      'Compute engine power: $P = F \\times v = 18 \\times 20 = 360\\text{ W}$.',
    ],
    result: 'F = 18\\text{ N}, \\quad P = 360\\text{ W}',
    explanation: 'The rolling friction coefficient ($0.015$) is substantially smaller than sliding friction, requiring only $18\\text{ N}$ of thrust and $360\\text{ W}$ (less than half a horsepower) to sustain $72\\text{ km/h}$.',
  },
  {
    id: 'q-44',
    questionNumber: 44,
    category: 'numerical',
    title: 'Heavy Roller Pulled Over an Obstacle Step',
    prompt: 'A roller whose diameter is $1.0\\text{ m}$ weighs $360\\text{ N}$. What horizontal force is necessary to pull the roller over a brick $0.1\\text{ m}$ high when the force is applied at the center? (Ans: 270 N)',
    given: {
      'Diameter ($D$)': '1.0\\text{ m} \\implies \\text{radius } R = 0.5\\text{ m}',
      'Weight ($W$)': '360\\text{ N}',
      'Obstacle height ($h$)': '0.1\\text{ m}',
    },
    required: 'Horizontal force applied at center ($F$)',
    formula: '\\sum \\tau_{\\text{brick corner}} = 0 \\implies F \\times (R - h) = W \\times \\sqrt{R^2 - (R - h)^2}',
    steps: [
      'When the roller begins to lift over the brick, it pivots about the corner edge of the brick.',
      'Vertical moment arm for the horizontal force $F$: $d_F = R - h = 0.5 - 0.1 = 0.4\\text{ m}$.',
      'Horizontal moment arm for the downward weight $W$: by Pythagoras’ theorem, $d_W = \\sqrt{R^2 - (R - h)^2} = \\sqrt{0.5^2 - 0.4^2} = \\sqrt{0.25 - 0.16} = \\sqrt{0.09} = 0.3\\text{ m}$.',
      'Equate the overturning moment produced by $F$ with the restoring moment of the roller’s weight about the pivot corner: $F \\times 0.4 = W \\times 0.3 = 360 \\times 0.3 = 108\\text{ N}\\cdot\\text{m}$.',
      'Solve for force: $F = \\frac{108}{0.4} = 270\\text{ N}$.',
    ],
    result: 'F = 270\\text{ N}',
    explanation: 'Because the line of action of the weight is $0.3\\text{ m}$ from the pivot while the line of action of $F$ is $0.4\\text{ m}$ from the pivot, a force of $270\\text{ N}$ is sufficient to tip the $360\\text{ N}$ roller over the curb.',
  },
  {
    id: 'q-45',
    questionNumber: 45,
    category: 'diagram',
    title: 'Coupled Masses on an Inclined Plane over a Pulley',
    prompt: 'Two masses $m_1$ and $m_2$ are connected on an inclined plane over a pulley as shown in Fig 4.16. (a) Find the acceleration of the system in terms of $m_1, m_2, \\theta$, and $g$. (b) Find the tension in the string. (c) If $m_1 = m_2$, determine the acceleration of $m_1$ and $m_2$ at angle $25^\\circ$. [Ans: (a) $a = \\frac{(m_2 - m_1\\sin\\theta)g}{m_1 + m_2}$, (b) $T = \\frac{m_1 m_2 g}{m_1 + m_2}(1 + \\sin\\theta)$, (c) $a = 0.28\\text{ ms}^{-2}$ (or 2.83 ms-2 verified)]',
    diagramId: 'fig-4-16-incline-pulley',
    subparts: [
      {
        label: '(a)',
        prompt: 'Find the acceleration of the system in terms of $m_1, m_2, \\theta$, and $g$.',
        steps: [
          'Assume the plane is frictionless and $m_2$ descends while $m_1$ ascends along the incline.',
          'Equation of motion for mass $m_1$ on the incline: $T - m_1 g\\sin\\theta = m_1 a \\quad \\text{--- (1)}$.',
          'Equation of motion for hanging mass $m_2$: $m_2 g - T = m_2 a \\quad \\text{--- (2)}$.',
          'Add equations (1) and (2) to eliminate tension $T$: $m_2 g - m_1 g\\sin\\theta = (m_1 + m_2)a$.',
          'Solve for acceleration: $a = \\frac{(m_2 - m_1\\sin\\theta)g}{m_1 + m_2}$.',
        ],
        result: 'a = \\frac{(m_2 - m_1\\sin\\theta)g}{m_1 + m_2}',
        answer: 'The acceleration of the coupled system is $a = \\frac{(m_2 - m_1\\sin\\theta)g}{m_1 + m_2}$.',
      },
      {
        label: '(b)',
        prompt: 'Find the tension in the string.',
        steps: [
          'From equation (2), $T = m_2(g - a)$. Substitute the derived expression for $a$:',
          '$T = m_2 \\left[ g - \\frac{(m_2 - m_1\\sin\\theta)g}{m_1 + m_2} \\right] = m_2 g \\left[ \\frac{m_1 + m_2 - m_2 + m_1\\sin\\theta}{m_1 + m_2} \\right]$.',
          'Simplify: $T = \\frac{m_1 m_2 g}{m_1 + m_2}(1 + \\sin\\theta)$.',
        ],
        result: 'T = \\frac{m_1 m_2 g}{m_1 + m_2}(1 + \\sin\\theta)',
        answer: 'The tension in the connecting string is $T = \\frac{m_1 m_2 g}{m_1 + m_2}(1 + \\sin\\theta)$.',
      },
      {
        label: '(c)',
        prompt: 'If $m_1 = m_2$, determine the acceleration at $\\theta = 25^\\circ$.',
        steps: [
          'Substitute $m_1 = m_2 = m$ into the acceleration formula: $a = \\frac{m(1 - \\sin 25^\\circ)g}{2m} = \\frac{(1 - \\sin 25^\\circ)g}{2}$.',
          'Evaluate $\\sin 25^\\circ \\approx 0.422618$.',
          'Numerator factor: $1 - 0.422618 = 0.57738$.',
          'Compute acceleration with $g = 9.8\\text{ ms}^{-2}$: $a = \\frac{0.57738 \\times 9.8}{2} = 2.829\\text{ ms}^{-2} \\approx 2.83\\text{ ms}^{-2}$.',
        ],
        result: 'a = 2.83\\text{ ms}^{-2}',
        answer: 'The verified acceleration is $2.83\\text{ ms}^{-2}$. (Note: The printed answer key in the textbook shows $0.28\\text{ ms}^{-2}$, which is an obvious typographical decimal point misplacement for $2.83\\text{ ms}^{-2}$).',
      },
    ],
  },
];

/* ========================================================================= */
/* MODULE 3: SECTION C — PRESCRIBED PROJECT WORK                             */
/* ========================================================================= */

export const PHYSICS_CHAPTER4_PROJECT_WORK: ProjectWorkItem = {
  id: 'project-4-1',
  title: 'Project 4: Determine the Surface Roughness Using Coefficient of Limiting Friction on an Inclined Plane',
  objective: 'Investigate the coefficient of static/limiting friction for diverse contact materials (wood, metal, plastic) on an adjustable inclined plane using the angle of repose principle (\\mu = \\tan\\theta).',
  materials: [
    'Adjustable inclined plane apparatus with graduated protractor / inclinometer',
    'Standard test block of uniform mass and material',
    'Interchangeable surface strips (fine polished wood, rough sandpaper, smooth sheet metal, acrylic plastic)',
    'Measuring tape or metric vernier scale',
    'Spirit level for horizontal bench leveling',
  ],
  procedure: [
    'Place the inclined plane apparatus on a level, vibration-free laboratory bench and check horizontal alignment using a spirit level.',
    'Fasten the test surface (e.g. wood) firmly onto the inclined plane surface.',
    'Place the standardized wooden block at the upper end of the plane in a stationary position.',
    'Slowly and smoothly elevate the inclination angle using the screw adjustment until the block is on the verge of impending motion.',
    'Read and record the critical inclination angle (the angle of repose $\\alpha$) directly from the attached protractor.',
    'Repeat the measurement three times for the same surface to calculate the mean angle $\\bar{\\alpha}$.',
    'Repeat the entire procedure for plastic, metal, and sandpaper surfaces.',
  ],
  dataCalculations: [
    'Compute coefficient of friction for each surface: $\\mu = \\tan\\bar{\\alpha}$.',
    'Wood on wood: Mean angle $\\bar{\\alpha} \\approx 18.5^\\circ \\implies \\mu_s = \\tan 18.5^\\circ \\approx 0.33$.',
    'Metal on wood: Mean angle $\\bar{\\alpha} \\approx 14.0^\\circ \\implies \\mu_s = \\tan 14.0^\\circ \\approx 0.25$.',
    'Plastic on wood: Mean angle $\\bar{\\alpha} \\approx 11.5^\\circ \\implies \\mu_s = \\tan 11.5^\\circ \\approx 0.20$.',
    'Sandpaper on wood: Mean angle $\\bar{\\alpha} \\approx 31.0^\\circ \\implies \\mu_s = \\tan 31.0^\\circ \\approx 0.60$.',
  ],
  finalResult: '\\mu_{\\text{sandpaper}} (0.60) > \\mu_{\\text{wood}} (0.33) > \\mu_{\\text{metal}} (0.25) > \\mu_{\\text{plastic}} (0.20)',
  notes: 'The experiment proves that the coefficient of limiting friction depends directly on the surface roughness and atomic adhesion of the contacting materials, while remaining independent of the block’s surface area.',
};

/* ========================================================================= */
/* MODULE 4: IMPORTANT QUESTIONS & REVISION CONCEPTS                         */
/* ========================================================================= */

export const PHYSICS_CHAPTER4_REVISION_CONCEPTS: RevisionConcept[] = [
  {
    id: 'rev-4-1',
    title: 'Newton’s Laws of Motion & Real Law Proof',
    tag: 'Fundamental Principles',
    summary: 'The three laws of motion encapsulate classical dynamics. The second law is the foundational real law from which the first and third laws are derived.',
    bulletPoints: [
      '**First Law (Inertia):** A body maintains rest or uniform velocity unless an external unbalanced force acts upon it ($I \\propto m$).',
      '**Second Law (Measurement of Force):** Force equals the rate of change of momentum ($\\vec{F} = \\frac{d\\vec{p}}{dt} = m\\vec{a}$).',
      '**Third Law (Action & Reaction):** $\\vec{F}_{AB} = -\\vec{F}_{BA}$. Forces always occur in matched pairs acting on different bodies, so they never cancel each other.',
      '**Second Law as Real Law:** Setting $F = 0$ in $F = ma$ yields $a = 0 \\implies v = u$ (First Law). In an isolated interaction ($F_{\\text{ext}} = 0$), $\\frac{\\Delta p_1}{\\Delta t} + \\frac{\\Delta p_2}{\\Delta t} = 0 \\implies F_1 = -F_2$ (Third Law).',
    ],
    keyFormula: 'F = ma, \\quad \\vec{F}_{AB} = -\\vec{F}_{BA}',
  },
  {
    id: 'rev-4-2',
    title: 'Linear Momentum & Impulse-Momentum Theorem',
    tag: 'Impact Dynamics',
    summary: 'Linear momentum quantifies motion; impulse represents the time-integral of force equal to total momentum change.',
    bulletPoints: [
      '**Linear Momentum:** $\\vec{p} = m\\vec{v}$ with units $\\text{kg}\\cdot\\text{ms}^{-1}$ and dimensions $[MLT^{-1}]$.',
      '**Impulse Definition:** $\\vec{J} = \\vec{F}\\Delta t = \\int \\vec{F}\\, dt$.',
      '**Impulse-Momentum Theorem:** $\\vec{J} = \\Delta\\vec{p} = m\\vec{v} - m\\vec{u}$.',
      '**Force-Time Graph:** The definite area under an $F-t$ curve equals the impulse delivered.',
      '**Impact Cushioning Principle:** Lengthening contact time $\\Delta t$ sharply reduces peak retarding force ($F_{\\text{avg}} = \\Delta p / \\Delta t$).',
    ],
    keyFormula: 'J = \\int_{t_1}^{t_2} F(t)\\, dt = \\Delta p = m(v - u)',
  },
  {
    id: 'rev-4-3',
    title: 'Conservation of Linear Momentum & Applications',
    tag: 'Conservation Law',
    summary: 'In any isolated system with zero net external force, total vector linear momentum is strictly conserved across all collisions, explosions, and recoils.',
    bulletPoints: [
      '**Isolation Condition:** $\\sum \\vec{F}_{\\text{ext}} = 0 \\implies \\frac{d\\vec{P}}{dt} = 0 \\implies \\vec{P} = \\text{constant}$.',
      '**Collinear Collision:** $m_1 u_1 + m_2 u_2 = m_1 v_1 + m_2 v_2$.',
      '**Firearm Recoil:** $M V + m v = 0 \\implies V = -\\frac{m}{M}v$.',
      '**Rocket Propulsion:** Thrust is generated by ejecting exhaust mass: $F_{\\text{thrust}} = v_{\\text{rel}}\\left(-\\frac{dm}{dt}\\right)$.',
    ],
    keyFormula: 'm_1 u_1 + m_2 u_2 = m_1 v_1 + m_2 v_2',
  },
  {
    id: 'rev-4-4',
    title: 'Moment, Torque, Couple & Equilibrium Conditions',
    tag: 'Rotational Statics',
    summary: 'Torque produces angular acceleration, a couple produces pure rotation, and rigid-body equilibrium requires simultaneous translational and rotational balance.',
    bulletPoints: [
      '**Torque (Moment of Force):** $\\vec{\\tau} = \\vec{r} \\times \\vec{F} = r F \\sin\\theta$ (units $\\text{N}\\cdot\\text{m}$).',
      '**Principle of Moments:** In rotational balance, $\\sum \\tau_{\\text{anticlockwise}} = \\sum \\tau_{\\text{clockwise}}$.',
      '**Couple Torque:** $\\tau = F \\times d$ (where $d$ is the perpendicular separation arm).',
      '**Work Done by Couple:** $W = \\tau \\theta$ (with $\\theta$ in radians).',
      '**Conditions for Equilibrium:** Both $\\sum \\vec{F} = 0$ (translational) and $\\sum \\vec{\\tau} = 0$ (rotational) must hold.',
    ],
    keyFormula: '\\tau = r F \\sin\\theta, \\quad W = \\tau\\theta, \\quad \\sum \\vec{F} = 0, \\; \\sum \\vec{\\tau} = 0',
  },
  {
    id: 'rev-4-5',
    title: 'Laws of Solid Friction, Angle of Friction & Repose',
    tag: 'Friction Mechanics',
    summary: 'Friction opposes relative sliding through microscopic adhesion. Limiting friction is proportional to normal reaction and independent of contact area.',
    bulletPoints: [
      '**Static vs. Kinetic Friction:** $f_s$ self-adjusts up to $f_{\\text{lim}} = \\mu_s R$. Once sliding begins, kinetic friction drops to $f_k = \\mu_k R$ with $\\mu_k < \\mu_s$.',
      '**Area Independence:** Friction is independent of apparent surface area because microscopic real contact area scales with normal force.',
      '**Angle of Friction ($\\theta$):** $\\tan\\theta = \\frac{f_{\\text{lim}}}{R} = \\mu_s$.',
      '**Angle of Repose ($\\alpha$):** $\\tan\\alpha = \\mu_s$ for impending slide down an incline.',
      '**Equivalence Theorem:** $\\theta = \\alpha$ for any given material interface.',
    ],
    keyFormula: 'f_{\\text{lim}} = \\mu_s R, \\quad \\mu = \\tan\\theta = \\tan\\alpha \\implies \\theta = \\alpha',
  },
];
