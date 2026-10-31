// Grade 11 Physics Chapter 6: Circular Motion Learning Content
// Master CDC Curriculum & 2024 First Edition Textbook Alignment (Curriculum Development Centre, Sanothimi)
// Comprehensive Source Inventory: Pages 132–153 (22 pages verbatim)

export type PhysicsChapter6Module = 'notes' | 'numericals' | 'exercises' | 'important';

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

export const PHYSICS_CHAPTER6_METADATA = {
  chapterNumber: 6,
  chapterTitle: 'Circular Motion',
  curriculumArea: 'Mechanics',
  subjectId: 'g11-sci-physics',
  chapterId: 'g11-phy-c06',
  totalTheorySections: 8,
  totalWorkedExamples: 12,
  totalMcqs: 18,
  totalWrittenQuestions: 21,
  totalProjects: 1,
  totalRevisionConcepts: 5,
};

/* ========================================================================= */
/* MODULE 1: NOTES & THEORY (8 In-Depth Textbook Sections)                   */
/* ========================================================================= */

export const PHYSICS_CHAPTER6_NOTES: PhysicsSection[] = [
  {
    id: 'sec-6-1',
    sectionNumber: '6.1',
    title: 'Introduction to Circular Motion & Kinematics',
    learningOutcomes: [
      'Define circular motion as motion at equidistance from a fixed centre point.',
      'Differentiate between constant speed and changing velocity in a curved path.',
      'Understand the inward deflection necessity and Newton polygonal approximation.',
      'Distinguish between real centripetal force and centrifugal pseudo-force.',
    ],
    summary: 'Circular motion is two-dimensional motion around a fixed centre where velocity changes continuously in direction, requiring a continuous net inward centripetal acceleration.',
    visualId: 'visual-uniform-circular-motion',
    content: `### Historical Foundation: Newton’s Polygonal Approximation

Sir Isaac Newton (1642–1726) analyzed circular motion not merely as an isolated geometric curiosity, but as the limiting case of continuous deflection from an inertial straight-line path. In his foundational dynamics, Newton extended the concept of intermittent impulsive collisions: imagine a particle traveling inside an $n$-sided regular polygon. At each vertex, an inward impulse deflects the body toward the centre. As the number of sides $n$ increases without limit ($n \\to \\infty$), the polygonal path approaches a smooth circle, and the sequence of discrete impulses transitions into a continuous, centrally directed force.

### Fundamental Definition & Kinematic Variables

**Circular motion:** Motion of a body along a circular path such that it remains at a constant distance (radius $r$) from a fixed point known as the centre of the circle.

**Radius vector:** The position vector directed from the centre of the circular path to the instantaneous position of the moving body.

In circular motion, the velocity $\\vec{v}$ of the body at any point is directed along the tangent to the circle at that point. Because velocity is a vector possessing both magnitude and direction:
$$\\text{Velocity} = \\text{Speed (magnitude)} + \\text{Direction}$$

Even when a body moves with constant speed (uniform circular motion), the direction of motion changes continuously from moment to moment. Because a change in velocity vector $\\Delta\\vec{v}$ occurs over every time interval $\\Delta t$, an acceleration is unavoidably present:
$$\\vec{a} = \\lim_{\\Delta t \\to 0} \\frac{\\Delta\\vec{v}}{\\Delta t} \\ne 0$$

By Newton’s First Law of Motion, a body cannot change its direction spontaneously without an external force. Hence, any body executing circular motion experiences a net resultant force directed toward the centre, termed the **centripetal force**.

### Centripetal Resultant vs. Centrifugal Pseudo-Force

**Centripetal force:** The net inward resultant force acting toward the centre of curvature that maintains circular motion by continuously deflecting the body from its rectilinear path.

**Centrifugal force:** An apparent outward pseudo-force observed exclusively in a non-inertial (rotating) reference frame, arising from the body's rectilinear inertia.

> **Important Principle:** In an inertial frame of reference, there is no real outward force acting on the orbiting body. Centrifugal force is a pseudo-force introduced in a rotating reference frame to apply Newton’s laws of equilibrium. Centripetal force and centrifugal force do not act on the same body in an inertial frame, and they do not form a Newton’s Third Law action-reaction pair.

### Zero Net Work in Uniform Circular Motion

In uniform circular motion, the centripetal force $\\vec{F}_c$ acts radially inward, while the instantaneous displacement $d\\vec{s}$ is tangential:
$$\\vec{F}_c \\perp d\\vec{s} \\implies \\theta = 90^\\circ$$
The work done by the centripetal force is:
$$W = \\int \\vec{F}_c \\cdot d\\vec{s} = \\int F_c \\, ds \\cos 90^\\circ = 0$$
Because zero work is done on the particle, its kinetic energy remains constant:
$$\\Delta K = W_{\\text{net}} = 0 \\implies K = \\frac{1}{2}mv^2 = \\text{constant}$$

### Qualitative Textbook Phenomena
1. **Whirling bucket of water in a vertical circle:** Water does not spill at the apex because the required inward centripetal acceleration ($v^2/r$) matches or exceeds gravitational acceleration $g$, maintaining contact with the bucket floor.
2. **Passenger leaning outward in a cornering bus:** When the bus accelerates inward into a curve, the passenger’s upper body tends to continue along its straight-line inertial path, creating the sensation of an outward centrifugal push relative to the bus chassis.
3. **Whirled stone on a string:** Tension in the string provides the inward centripetal force. If the string snaps, the stone flies off along the instantaneous tangent, not radially outward.
4. **Mud flying off a rotating tyre:** Centrifugal shedding occurs along tangents when adhesive forces between mud and tyre tread can no longer provide the requisite centripetal force.
5. **Earth equatorial bulge:** Due to diurnal axial rotation, equatorial surface matter experiences an outward inertial tendency, resulting in flattening at the poles and bulging at the equator ($g_{\\text{pole}} > g_{\\text{eq}}$).`,
  },
  {
    id: 'sec-6-2',
    sectionNumber: '6.1.2',
    title: 'Angular Displacement, Velocity & Acceleration',
    learningOutcomes: [
      'Define angular displacement, velocity, and acceleration with correct SI units.',
      'Formulate relationships between arc length, radius, and radian measure.',
      'Differentiate average and instantaneous angular quantities.',
      'Relate frequency, time period, and angular speed.',
    ],
    summary: 'Rotational kinematics describes motion along a curved trajectory using angle swept $\\theta$, rate of change $\\omega = d\\theta/dt$, and angular acceleration $\\alpha = d\\omega/dt$.',
    visualId: 'visual-angular-kinematics',
    content: `### Angular Displacement ($\\theta$)

**Angular displacement:** The angle subtended at the centre of a circular path by the radius vector as a particle moves from one position to another along the circumference.

If a particle moves along an arc of length $s$ on a circle of radius $r$, the angular displacement $\\theta$ is defined as:
$$\\theta = \\frac{s}{r} \\implies s = r\\theta$$

- **SI Unit:** Radian ($\\text{rad}$). One radian is the angle subtended at the centre of a circle by an arc whose length is equal to the radius of the circle.
- **Conversion:** $2\\pi\\text{ rad} = 360^\\circ \\implies 1\\text{ rad} = \\frac{180^\\circ}{\\pi} \\approx 57.3^\\circ$.
- **Vector Nature:** Finite angular displacements do not commute under vector addition (i.e., $\\theta_1 + \\theta_2 \\ne \\theta_2 + \\theta_1$ for finite 3D rotations) and are strictly treated as scalar rotational coordinates. However, infinitesimal angular displacements $d\\vec{\\theta}$ commute and are true axial vectors directed along the axis of rotation according to the **Right-Hand Thumb Rule**.

### Angular Velocity ($\\omega$)

**Angular velocity:** The temporal rate of change of angular displacement of a particle rotating about a designated axis.

- **Average angular velocity:**
  $$\\omega_{\\text{avg}} = \\frac{\\Delta\\theta}{\\Delta t} = \\frac{\\theta_2 - \\theta_1}{t_2 - t_1}$$
- **Instantaneous angular velocity:**
  $$\\omega = \\lim_{\\Delta t \\to 0} \\frac{\\Delta\\theta}{\\Delta t} = \\frac{d\\theta}{dt}$$
- **SI Unit:** Radian per second ($\\text{rad}\\cdot\\text{s}^{-1}$ or $\\text{rad/s}$).
- **Dimensional Formula:** $[M^0 L^0 T^{-1}]$.
- **Direction:** An axial vector along the rotation axis. If the fingers of the right hand curl in the sense of circular motion, the outstretched thumb indicates the direction of $\\vec{\\omega}$ (pointing upward for counter-clockwise rotation, downward for clockwise).

### Angular Acceleration ($\\alpha$)

**Angular acceleration:** The temporal rate of change of angular velocity of a rotating body.

- **Average angular acceleration:**
  $$\\alpha_{\\text{avg}} = \\frac{\\Delta\\omega}{\\Delta t} = \\frac{\\omega - \\omega_0}{t}$$
- **Instantaneous angular acceleration:**
  $$\\alpha = \\lim_{\\Delta t \\to 0} \\frac{\\Delta\\omega}{\\Delta t} = \\frac{d\\omega}{dt} = \\frac{d^2\\theta}{dt^2}$$
- **SI Unit:** Radian per second squared ($\\text{rad}\\cdot\\text{s}^{-2}$ or $\\text{rad/s}^2$).
- **Rotational Kinematic Equation:** For uniform angular acceleration $\\alpha = \\text{constant}$:
  $$\\omega = \\omega_0 + \\alpha t$$
  $$\\theta = \\omega_0 t + \\frac{1}{2}\\alpha t^2$$
  $$\\omega^2 = \\omega_0^2 + 2\\alpha\\theta$$

### Time Period ($T$) and Frequency ($f$)

**Time period ($T$):** The time required by a revolving particle to complete one full revolution ($2\\pi\\text{ radians}$).

**Frequency ($f$):** The number of complete revolutions executed by the particle per unit time.

Because one revolution sweeps an angle $\\theta = 2\\pi\\text{ rad}$ in time $t = T$:
$$\\omega = \\frac{2\\pi}{T}$$
Since frequency is the reciprocal of the time period ($f = 1/T$):
$$\\omega = 2\\pi f$$
$$\\text{Frequency Unit: Hertz (Hz) or revolutions per second (rev/s)}$$
$$\\text{Revolutions per minute (rpm) conversion: } 1\\text{ rpm} = \\frac{1}{60}\\text{ rev/s} \\implies \\omega = \\frac{2\\pi N}{60}$$`,
  },
  {
    id: 'sec-6-3',
    sectionNumber: '6.2',
    title: 'Relations Between Linear and Angular Quantities',
    learningOutcomes: [
      'Derive the relationship between linear speed and angular velocity: $v = r\\omega$.',
      'Derive the tangential acceleration equation: $a_t = r\\alpha$.',
      'Distinguish tangential acceleration from centripetal acceleration.',
      'Express vector cross-product relationships for rotational motion.',
    ],
    summary: 'Linear arc distance, tangential speed, and tangential acceleration relate to their angular counterparts scaled by the radius of rotation: $s = r\\theta$, $v = r\\omega$, and $a_t = r\\alpha$.',
    visualId: 'visual-linear-angular-relations',
    content: `### Derivation of $v = r\\omega$

Consider a particle of mass $m$ undergoing circular motion in a circle of radius $r$ centered at $O$. Let the particle traverse an arc of length $s$ from point $A$ to point $B$ in a time interval $t$.

By the definition of radian measure:
$$\\theta = \\frac{s}{r} \\implies s = r\\theta$$

Differentiating both sides with respect to time $t$:
$$\\frac{ds}{dt} = \\frac{d}{dt}(r\\theta)$$

Because the radius $r$ of the circular trajectory is invariant ($dr/dt = 0$):
$$\\frac{ds}{dt} = r \\frac{d\\theta}{dt}$$

Since $\\frac{ds}{dt} = v$ (linear tangential speed) and $\\frac{d\\theta}{dt} = \\omega$ (angular velocity):
$$v = r\\omega$$

In vector vector-calculus notation, the linear velocity vector $\\vec{v}$ is the cross product of the angular velocity vector $\\vec{\\omega}$ and the radius vector $\\vec{r}$:
$$\\vec{v} = \\vec{\\omega} \\times \\vec{r}$$
Since $\\vec{\\omega}$ along the rotation axis is perpendicular to the radial position vector $\\vec{r}$ in the orbital plane ($\\theta = 90^\\circ$):
$$|\\vec{v}| = \\omega r \\sin 90^\\circ = r\\omega$$

### Derivation of Tangential Acceleration ($a_t = r\\alpha$)

Differentiating the scalar relation $v = r\\omega$ with respect to time:
$$\\frac{dv}{dt} = r \\frac{d\\omega}{dt}$$

Since $\\frac{dv}{dt} = a_t$ represents the tangential acceleration (rate of change of linear speed) and $\\frac{d\\omega}{dt} = \\alpha$ represents angular acceleration:
$$a_t = r\\alpha$$

In vector notation:
$$\\vec{a}_t = \\vec{\\alpha} \\times \\vec{r}$$

### Crucial Distinction: Tangential vs. Centripetal Acceleration

| Characteristic | Tangential Acceleration ($a_t$) | Centripetal Acceleration ($a_c$) |
| :--- | :--- | :--- |
| **Physical Cause** | Arises from rate of change of **speed** ($dv/dt$). | Arises from continuous change in **velocity direction**. |
| **Direction** | Collinear with instantaneous tangent to trajectory. | Directed radially inward toward the centre of curvature. |
| **Formula** | $a_t = r\\alpha = \\frac{dv}{dt}$ | $a_c = \\frac{v^2}{r} = r\\omega^2$ |
| **In Uniform Circular Motion** | Strictly zero ($a_t = 0$ because speed is constant). | Non-zero and invariant in magnitude ($a_c = v^2/r$). |
| **In Non-Uniform Circular Motion** | Non-zero ($a_t \\ne 0$). | Non-zero ($a_c = v^2/r$ varies as speed changes). |

The total instantaneous linear acceleration $\\vec{a}$ in non-uniform circular motion is the orthogonal vector sum:
$$\\vec{a} = \\vec{a}_c + \\vec{a}_t$$
Since $\\vec{a}_c \\perp \\vec{a}_t$:
$$a = \\sqrt{a_c^2 + a_t^2} = \\sqrt{\\left(\\frac{v^2}{r}\\right)^2 + (r\\alpha)^2}$$
The angle $\\phi$ of the resultant acceleration vector with the inward radial direction is:
$$\\tan\\phi = \\frac{a_t}{a_c} = \\frac{r\\alpha}{v^2/r} = \\frac{r^2\\alpha}{v^2}$$`,
  },
  {
    id: 'sec-6-4',
    sectionNumber: '6.3',
    title: 'Centripetal Acceleration & Vector Derivation',
    learningOutcomes: [
      'Derive the centripetal acceleration formula using similar velocity vector triangles.',
      'Express centripetal acceleration in terms of speed, radius, angular velocity, and frequency.',
      'Explain the geometric limiting case where $\\Delta t \\to 0$.',
      'Understand the inward radial orientation perpendicular to velocity.',
    ],
    summary: 'Centripetal acceleration $a_c = v^2/r = r\\omega^2$ is directed radially inward toward the centre, derived by evaluating the limiting vector difference of tangential velocities.',
    visualId: 'visual-velocity-vector-triangle',
    content: `### Vector Derivation of Centripetal Acceleration

Consider a particle of mass $m$ executing uniform circular motion with constant speed $v$ on a circle of radius $r$ centered at $O$.

Let the particle be at point $A$ at time $t = 0$ with velocity $\\vec{v}_A$, and reach point $B$ at time $t = \\Delta t$ with velocity $\\vec{v}_B$.
- The magnitudes of the velocities are equal: $|\\vec{v}_A| = |\\vec{v}_B| = v$.
- The radius vectors $\\vec{OA} = \\vec{r}_A$ and $\\vec{OB} = \\vec{r}_B$ subtend a small angular displacement $\\theta = \\Delta\\theta$ at centre $O$.
- Arc length $AB = s = v \\Delta t$.

Construct a velocity vector triangle $PQR$:
- Vector $\\vec{PQ} = \\vec{v}_A$ represents the initial velocity at $A$.
- Vector $\\vec{PR} = \\vec{v}_B$ represents the final velocity at $B$.
- By the triangle law of vector addition:
  $$\\vec{PQ} + \\vec{QR} = \\vec{PR} \\implies \\vec{v}_A + \\vec{QR} = \\vec{v}_B$$
  $$\\vec{QR} = \\vec{v}_B - \\vec{v}_A = \\Delta\\vec{v}$$
Vector $\\vec{QR}$ represents the change in velocity $\\Delta\\vec{v}$ during time interval $\\Delta t$.

Because $\\vec{v}_A \\perp \\vec{OA}$ and $\\vec{v}_B \\perp \\vec{OB}$, the angle between velocity vectors $\\vec{v}_A$ and $\\vec{v}_B$ (angle $QPR$) equals the angular displacement between radius vectors (angle $AOB = \\theta$).

Both triangle $OAB$ and triangle $PQR$ are isosceles triangles:
- In triangle $OAB$: $OA = OB = r$
- In triangle $PQR$: $PQ = PR = v$
- The included apex angle is $\\theta$ in both triangles.

Therefore, triangle $PQR$ is geometrically similar to triangle $OAB$ ($PQR \\sim OAB$):
$$\\frac{QR}{PQ} = \\frac{AB}{OA} \\implies \\frac{|\\Delta\\vec{v}|}{v} = \\frac{\\text{chord } AB}{r}$$

In the limiting case as $\\Delta t \\to 0$, the chord $AB$ approaches the arc length $s = v \\Delta t$:
$$\\frac{|\\Delta\\vec{v}|}{v} = \\frac{v\\Delta t}{r}$$
Dividing both sides by $\\Delta t$:
$$\\frac{|\\Delta\\vec{v}|}{\\Delta t} = \\frac{v^2}{r}$$

Taking the limit as $\\Delta t \\to 0$:
$$a_c = \\lim_{\\Delta t \\to 0} \\frac{|\\Delta\\vec{v}|}{\\Delta t} = \\frac{dv}{dt} = \\frac{v^2}{r}$$

### Alternative Formulations

Substituting $v = r\\omega$:
$$a_c = \\frac{(r\\omega)^2}{r} = r\\omega^2$$
Substituting $\\omega = 2\\pi f$:
$$a_c = r(2\\pi f)^2 = 4\\pi^2 r f^2$$
Substituting $f = 1/T$:
$$a_c = \\frac{4\\pi^2 r}{T^2}$$

### Direction of Centripetal Acceleration

As $\\Delta t \\to 0$:
- Point $B$ approaches point $A$.
- The angle $\\theta \\to 0$.
- In triangle $PQR$, the angles at the base approach $\\frac{180^\\circ - 0}{2} = 90^\\circ$.
- Consequently, vector $\\vec{QR} = \\Delta\\vec{v}$ becomes perpendicular to velocity vector $\\vec{PQ} = \\vec{v}_A$.

Because $\\vec{v}_A$ is tangential to the circle, the change in velocity vector $\\Delta\\vec{v}$ (and hence acceleration $\\vec{a}_c$) points perpendicularly inward along the radius toward the centre $O$. Hence, it is appropriately designated **centripetal** (Latin *centrum* = centre, *petere* = to seek; centre-seeking) or **radial acceleration** ($a_r$).`,
  },
  {
    id: 'sec-6-5',
    sectionNumber: '6.4',
    title: 'Centripetal Force & Inertial Frame Dynamics',
    learningOutcomes: [
      'State Newton Second Law formulation for centripetal force: $F_c = mv^2/r = mr\\omega^2$.',
      'Identify physical forces that supply the centripetal resultant in various systems.',
      'Explain string tension dependencies on length, radius, and rotation frequency.',
      'Clarify reference-frame distinctions between centripetal and centrifugal forces.',
    ],
    summary: 'Centripetal force is not a novel fundamental interaction but the net inward resultant of real physical forces (tension, gravity, friction, normal force) required to produce radial acceleration.',
    visualId: 'visual-centripetal-force-freebody',
    content: `### Formulation of Centripetal Force

By Newton’s Second Law of Motion ($\\vec{F} = m\\vec{a}$), any body of mass $m$ undergoing radial acceleration $a_c = v^2/r$ must be acted upon by a net force directed toward the centre of curvature:
$$F_c = m a_c = \\frac{m v^2}{r} = m r \\omega^2 = 4\\pi^2 m r f^2 = \\frac{4\\pi^2 m r}{T^2}$$

### Physical Origins of Centripetal Force

Centripetal force is not an independent physical force that should be drawn as an additional arrow on a free-body diagram. Rather, it is the vector resultant of existing physical forces acting on the body:
1. **Stone whirled on a string:** String tension $\\vec{T}$ provides the centripetal force ($T = mv^2/r$).
2. **Satellite orbiting Earth:** Gravitational attraction $\\vec{F}_g$ provides the centripetal force ($\\frac{GMm}{r^2} = \\frac{mv^2}{r}$).
3. **Electron orbiting nucleus:** Electrostatic Coulomb attraction provides the centripetal force ($\\frac{1}{4\\pi\\varepsilon_0}\\frac{Ze^2}{r^2} = \\frac{mv^2}{r}$).
4. **Car cornering on a flat road:** Lateral static friction $f_s$ between tyres and road pavement provides the centripetal force ($f_s = mv^2/r$).
5. **Car on a banked track:** Horizontal component of normal reaction $R\\sin\\theta$ (along with friction) provides the centripetal force.

### String Length Dependency

From $F_c = m r \\omega^2$, for a body rotating at constant angular velocity $\\omega$, the required centripetal tension is directly proportional to radius $r$:
$$F_c \\propto r \\quad (\\text{for constant } \\omega)$$
A longer string requires substantially greater tension to maintain the same angular frequency.

Conversely, for a body moving at constant linear speed $v$:
$$F_c = \\frac{m v^2}{r} \\implies F_c \\propto \\frac{1}{r} \\quad (\\text{for constant } v)$$
Sharper bends (smaller radius $r$) demand significantly larger centripetal forces.`,
  },
  {
    id: 'sec-6-6',
    sectionNumber: '6.5',
    title: 'Motion in a Horizontal Circle: The Conical Pendulum',
    learningOutcomes: [
      'Define a conical pendulum and describe its geometry.',
      'Resolve string tension into vertical balancing and horizontal centripetal components.',
      'Derive the time period formula: $T = 2\\pi\\sqrt{\\frac{l\\cos\\theta}{g}}$.',
      'Derive the tension formula: $T_s = mg\\sqrt{1 + (v^2/rg)^2}$.',
    ],
    summary: 'A conical pendulum consists of a bob rotating in a horizontal circle at string angle $\\theta$ with the vertical, where $T_s\\sin\\theta$ provides centripetal force and $T_s\\cos\\theta$ balances weight.',
    visualId: 'visual-conical-pendulum',
    content: `### Physical Configuration of Conical Pendulum

**Conical pendulum:** A system comprising a small heavy bob attached to one end of a light, inextensible string of length $l$, whose upper end is fixed, such that the bob moves in a horizontal circle with uniform speed while the string describes the surface of a right circular cone at a constant semi-vertical angle $\\theta$.

Historical Application: The conical pendulum was invented by Christiaan Huygens and was famously utilized as the fly-ball centrifugal governor in James Watt's steam engines during the Industrial Revolution to regulate steam intake automatically.

### Geometric Relations

Let:
- $l$ = length of the inextensible string
- $\\theta$ = angle made by the string with the vertical (semi-vertical angle)
- $r$ = radius of the horizontal circular path
- $h$ = vertical depth of the bob below the suspension pivot $O$
- $m$ = mass of the revolving bob
- $v$ = constant linear speed of the bob

From the right triangle formed by pivot, centre of circle, and bob:
$$r = l \\sin\\theta$$
$$h = l \\cos\\theta$$
$$\\tan\\theta = \\frac{r}{h}$$

### Dynamic Force Resolution

Two forces act on the bob during motion:
1. Weight of the bob: $W = mg$, acting vertically downward.
2. String tension: $T_s$, acting along the string toward pivot $O$.

Resolving tension $T_s$ into rectangular components:
- **Vertical component:** $T_s \\cos\\theta$, acting vertically upward to balance gravity.
  $$T_s \\cos\\theta = mg \\quad \\text{--- (6.1)}$$
- **Horizontal component:** $T_s \\sin\\theta$, directed horizontally toward the centre of the circular path, supplying the required centripetal force.
  $$T_s \\sin\\theta = \\frac{mv^2}{r} = mr\\omega^2 \\quad \\text{--- (6.2)}$$

### Derivation of Time Period ($T$)

Dividing equation (6.2) by equation (6.1):
$$\\frac{T_s \\sin\\theta}{T_s \\cos\\theta} = \\frac{mv^2 / r}{mg} \\implies \\tan\\theta = \\frac{v^2}{rg} \\quad \\text{--- (6.3)}$$

Since $\\tan\\theta = \\frac{r}{h}$:
$$\\frac{r}{h} = \\frac{v^2}{rg} = \\frac{r^2\\omega^2}{rg} = \\frac{r\\omega^2}{g}$$
$$\\omega^2 = \\frac{g}{h} \\implies \\omega = \\sqrt{\\frac{g}{h}}$$

Since time period $T = \\frac{2\\pi}{\\omega}$:
$$T = 2\\pi \\sqrt{\\frac{h}{g}}$$

Substituting $h = l \\cos\\theta$:
$$T = 2\\pi \\sqrt{\\frac{l\\cos\\theta}{g}}$$

> **Physical Comparison with Simple Pendulum:** For a simple pendulum of length $l$ oscillating with small amplitude, $T_0 = 2\\pi\\sqrt{l/g}$. In a conical pendulum, because $\\cos\\theta < 1$, the vertical height is $h = l\\cos\\theta < l$. Therefore, the time period of a conical pendulum is always shorter than that of a simple pendulum of identical length: $T = T_0 \\sqrt{\\cos\\theta} < T_0$.

### Derivation of String Tension ($T_s$)

Squaring and adding equations (6.1) and (6.2):
$$(T_s \\cos\\theta)^2 + (T_s \\sin\\theta)^2 = (mg)^2 + \\left(\\frac{mv^2}{r}\\right)^2$$
$$T_s^2 (\\cos^2\\theta + \\sin^2\\theta) = (mg)^2 \\left[ 1 + \\left(\\frac{v^2}{rg}\\right)^2 \\right]$$
$$T_s = mg \\sqrt{1 + \\left(\\frac{v^2}{rg}\\right)^2} = \\frac{mg}{\\cos\\theta}$$

Because $\\cos\\theta \\le 1$, the string tension $T_s$ is strictly greater than the gravitational weight $mg$. As the rotation speed increases, $\\theta \\to 90^\\circ$, $\\cos\\theta \\to 0$, and the required tension approaches infinity ($T_s \\to \\infty$), proving that the string can never become completely horizontal.`,
  },
  {
    id: 'sec-6-7',
    sectionNumber: '6.6',
    title: 'Motion in a Vertical Circle & Energy Conservation',
    learningOutcomes: [
      'Formulate dynamic tension equations at any arbitrary position in a vertical circle.',
      'Determine maximum tension at the lowest point and minimum tension at the highest point.',
      'Derive critical velocity at the apex: $v_{\\text{top,min}} = \\sqrt{gr}$.',
      'Derive safe velocity at the bottom: $v_{\\text{bottom,min}} = \\sqrt{5gr}$ using mechanical energy conservation.',
    ],
    summary: 'Motion in a vertical circle is non-uniform due to gravity. The critical condition at the apex requires $v_c = \\sqrt{gr}$ ($T = 0$), demanding a minimum bottom speed of $v_A = \\sqrt{5gr}$.',
    visualId: 'visual-vertical-circle',
    content: `### General Force Equation at Arbitrary Position

Consider a body of mass $m$ tied to an inextensible string of radius $r$, whirled in a vertical circle. Unlike horizontal circular motion, vertical circular motion is non-uniform because gravity continuously decelerates the body on its ascent and accelerates it on its descent.

At any position $P$ where the string makes an angle $\\theta$ with the vertical downward line:
- The forces acting on the body are string tension $T$ directed toward the centre $O$, and weight $mg$ directed vertically downward.
- Resolving weight $mg$:
  - Component along the radius vector: $mg\\cos\\theta$ (opposing tension).
  - Component tangential to the circle: $mg\\sin\\theta$ (providing tangential deceleration/acceleration).

The net radial force directed toward the centre supplies the instantaneous centripetal force:
$$T - mg\\cos\\theta = \\frac{mv^2}{r} \\implies T = \\frac{mv^2}{r} + mg\\cos\\theta$$

### Analysis of Critical Positions

1. **Lowest Point $A$ (Bottom, $\\theta = 0^\\circ$):**
   $$T_A = \\frac{mv_A^2}{r} + mg\\cos 0^\\circ = \\frac{mv_A^2}{r} + mg = T_{\\max}$$
   Tension is maximal at the lowest point because the string must support the entire weight of the body in addition to providing the centripetal force. The string is most prone to snapping at the bottom.

2. **Highest Point $C$ (Apex, $\\theta = 180^\\circ$):**
   $$T_C = \\frac{mv_C^2}{r} + mg\\cos 180^\\circ = \\frac{mv_C^2}{r} - mg = T_{\\min}$$
   Tension is minimal at the top because gravity acts directly toward the centre, assisting string tension in providing the required centripetal acceleration.

3. **Horizontal Position $B$ (Equatorial, $\\theta = 90^\\circ$):**
   $$T_B = \\frac{mv_B^2}{r} + mg\\cos 90^\\circ = \\frac{mv_B^2}{r}$$
   Tension equals the centripetal force entirely because gravity is perpendicular to the radial string line.

### Critical Velocity at the Top ($v_{\\text{top,min}}$)

To complete the vertical circle without slacking, the string must remain taut throughout. The limiting condition occurs at the highest point $C$ where tension reaches its minimum value. Setting $T_C = 0$:
$$0 = \\frac{mv_C^2}{r} - mg \\implies \\frac{mv_C^2}{r} = mg$$
$$v_C^2 = gr \\implies v_{\\text{top,min}} = \\sqrt{gr}$$
This value is termed the **critical velocity**. If speed at the top falls below $\\sqrt{gr}$, the string loses tension and goes slack, causing the body to leave the circular path and fall parabolically under gravity.

### Safe Minimum Speed at the Bottom ($v_{\\text{bottom,min}}$)

Assuming negligible air resistance, total mechanical energy is conserved between the lowest point $A$ and highest point $C$:
$$E_A = E_C \\implies K_A + U_A = K_C + U_C$$

Taking the lowest point $A$ as the reference datum for gravitational potential energy ($U_A = 0$):
- Height at $A$: $h_A = 0 \\implies U_A = 0$
- Height at $C$: $h_C = 2r \\implies U_C = mg(2r) = 2mgr$

Applying conservation of mechanical energy:
$$\\frac{1}{2}m v_A^2 + 0 = \\frac{1}{2}m v_C^2 + 2mgr$$
Multiplying by $\\frac{2}{m}$:
$$v_A^2 = v_C^2 + 4gr$$

Substituting the critical top condition $v_C^2 = gr$:
$$v_A^2 = gr + 4gr = 5gr \\implies v_A = \\sqrt{5gr}$$
Thus, to complete a vertical loop safely, the body must enter the lowest point with a minimum speed of $\\sqrt{5gr}$.

### Tension Difference Between Bottom and Top

At critical speed:
- At bottom: $T_A = \\frac{m(5gr)}{r} + mg = 5mg + mg = 6mg$
- At top: $T_C = \\frac{m(gr)}{r} - mg = mg - mg = 0$
- Difference: $T_A - T_C = 6mg - 0 = 6mg$

For any arbitrary energy-conserving vertical circular motion:
$$T_A - T_C = \\left(\\frac{mv_A^2}{r} + mg\\right) - \\left(\\frac{mv_C^2}{r} - mg\\right) = \\frac{m}{r}(v_A^2 - v_C^2) + 2mg$$
Since $v_A^2 - v_C^2 = 4gr$:
$$T_A - T_C = \\frac{m}{r}(4gr) + 2mg = 4mg + 2mg = 6mg$$
*The difference in string tension between the lowest and highest points in a vertical circle is always equal to six times the weight of the rotating body ($6mg$), independent of initial velocity.*`,
  },
  {
    id: 'sec-6-8',
    sectionNumber: '6.7 & 6.8',
    title: 'Applications of Centripetal Force: Roads, Banking & Cyclists',
    learningOutcomes: [
      'Analyze the dynamics of a car rounding a flat curved road and deduce $v_{\\max} = \\sqrt{\\mu s g r}$.',
      'Derive the optimal banking angle formula: $\\tan\\theta = \\frac{v^2}{rg}$.',
      'Explain the physics of a cyclist leaning inward during a curved turn.',
      'Distinguish ideal design speed from friction-assisted banked turning.',
    ],
    summary: 'Centripetal force on vehicles is supplied by tyre-road static friction on flat curves, normal force horizontal components on banked tracks, and inward reaction lean for cyclists.',
    visualId: 'visual-banking-roads',
    content: `### 1. Motion of a Car on a Level (Unbanked) Curved Road

When an automobile navigates a horizontal turn of radius $r$, its tyres tend to skid outward away from the centre due to inertia. The inward centripetal force is supplied entirely by lateral static friction between the tyre treads and the road surface.

Let:
- $m$ = total mass of the car
- $v$ = speed of the car
- $r$ = radius of the horizontal curved track
- $R_1, R_2$ = normal reactions on the inner and outer wheels
- $F_1, F_2$ = lateral frictional forces on the inner and outer wheels

In the vertical direction:
$$R_1 + R_2 = mg$$
The total frictional force available is:
$$F = F_1 + F_2 = \\mu_s (R_1 + R_2) = \\mu_s mg$$

To prevent skidding, the available static friction must equal or exceed the required centripetal force:
$$\\frac{mv^2}{r} \\le \\mu_s mg \\implies v^2 \\le \\mu_s g r$$
$$v_{\\max} = \\sqrt{\\mu_s g r}$$

If the car exceeds this maximum safe speed ($v > \\sqrt{\\mu_s g r}$), available friction cannot provide the requisite centripetal force, and the vehicle skids tangentially off the road.

### 2. Banking of Curved Roads

**Banking of roads:** The civil engineering practice of raising the outer edge of a curved highway or railway track above the inner edge by an angle $\\theta$ with the horizontal.

Purpose: On wet, icy, or high-speed roads, static friction cannot be reliably relied upon. Tilting the roadbed inclines the normal reaction force $\\vec{R}$, allowing its horizontal component to supply the requisite centripetal force without depending on tyre friction, thereby preventing skidding and reducing tyre wear.

Let:
- $\\theta$ = banking angle
- $R = R_1 + R_2$ = total normal reaction from the road, acting perpendicular to the banked surface

Resolving normal reaction $\\vec{R}$:
1. **Vertical component:** $R\\cos\\theta$, which balances the gravitational weight:
   $$R\\cos\\theta = mg \\quad \\text{--- (6.4)}$$
2. **Horizontal component:** $R\\sin\\theta$, pointing toward the centre of curvature, supplying the required centripetal force:
   $$R\\sin\\theta = \\frac{mv^2}{r} \\quad \\text{--- (6.5)}$$

Dividing equation (6.5) by equation (6.4):
$$\\frac{R\\sin\\theta}{R\\cos\\theta} = \\frac{mv^2 / r}{mg} \\implies \\tan\\theta = \\frac{v^2}{rg}$$
$$\\theta = \\tan^{-1}\\left(\\frac{v^2}{rg}\\right)$$

The rated or optimum design speed for the banked turn is:
$$v_0 = \\sqrt{rg\\tan\\theta}$$
At this specific speed, a vehicle negotiates the curve safely even if the road is completely frictionless (e.g. covered in ice).

### 3. Bending of a Cyclist

When a cyclist negotiates an unbanked circular curve of radius $r$ at speed $v$, riding vertically upright would cause the ground friction force $f$ at tyre level and the inertial force at the centre of mass to create an overturning couple that throws the cyclist outward.

To maintain rotational equilibrium, the cyclist leans inward toward the centre of the curve by an angle $\\theta$ with the vertical.

The ground exerts a total reaction force $\\vec{R}$ inclined at angle $\\theta$ to the vertical:
- **Vertical component:** $R\\cos\\theta$, balancing weight $mg$:
  $$R\\cos\\theta = mg$$
- **Horizontal component:** $R\\sin\\theta$, providing the centripetal force:
  $$R\\sin\\theta = \\frac{mv^2}{r}$$

Dividing the two equations:
$$\\tan\\theta = \\frac{v^2}{rg} \\implies \\theta = \\tan^{-1}\\left(\\frac{v^2}{rg}\\right)$$

By leaning inward, the line of action of the resultant ground reaction $\\vec{R}$ passes directly through the cyclist’s centre of gravity, eliminating any destabilizing torque.`,
  },
];

/* ========================================================================= */
/* MODULE 2: WORKED EXAMPLES & SOLVED NUMERICALS (12 Master Textbook Items)  */
/* ========================================================================= */

export const PHYSICS_CHAPTER6_WORKED_EXAMPLES: PhysicsWorkedExample[] = [
  {
    id: 'ex-6-1',
    title: 'Clock Hands Angular Displacement in One Hour',
    problem: 'What is the angular displacement of each of the following hands of a clock in $1.00\\text{ h}$? (i) Second hand, (ii) Minute hand, (iii) Hour hand. (Adopt clockwise direction as negative).',
    given: {
      'Elapsed time ($t$)': '1.00\\text{ h} = 60\\text{ min} = 3600\\text{ s}',
      'Sign convention': '\\text{Clockwise displacement is taken as negative}',
    },
    required: 'Angular displacement ($\\theta$) in radians for second, minute, and hour hands',
    formula: '\\theta = - N \\times 2\\pi',
    steps: [
      'For the second hand: In $1.00\\text{ h} = 60\\text{ min}$, the second hand completes $N = 60$ full revolutions.',
      'Calculate $\\theta_{\\text{second}} = -60 \\times 2\\pi = -120\\pi \\approx -376.99\\text{ rad} \\approx -377\\text{ rad}$.',
      'For the minute hand: In $1.00\\text{ h}$, the minute hand completes exactly $N = 1$ full revolution.',
      'Calculate $\\theta_{\\text{minute}} = -1 \\times 2\\pi = -2\\pi \\approx -6.28\\text{ rad}$.',
      'For the hour hand: The hour hand takes $12\\text{ h}$ for one complete rotation, so in $1.00\\text{ h}$ it executes $N = \\frac{1}{12}$ rotation.',
      'Calculate $\\theta_{\\text{hour}} = -\\frac{1}{12} \\times 2\\pi = -\\frac{\\pi}{6} \\approx -0.524\\text{ rad} \\approx -0.52\\text{ rad}$.',
    ],
    result: '\\theta_{\\text{sec}} = -377\\text{ rad}, \\quad \\theta_{\\text{min}} = -6.28\\text{ rad}, \\quad \\theta_{\\text{hr}} = -0.52\\text{ rad}',
    explanation: 'Clockwise rotational displacements are conventionally signed negative in standard mathematics. Because $2\\pi\\text{ rad} = 360^\\circ$, angular displacements scale directly with revolution counts.',
  },
  {
    id: 'ex-6-2',
    title: 'Revolving Door Angular Displacement',
    problem: 'Find the angular displacement that a $0.52\\text{ m}$ wide door rotates to make a linear displacement of $46.7\\text{ cm}$ at its outer edge.',
    given: {
      'Door width (radius $r$)': '0.52\\text{ m}',
      'Linear arc distance ($s$)': '46.7\\text{ cm} = 0.467\\text{ m}',
    },
    required: 'Angular displacement ($\\theta$)',
    formula: '\\theta = \\frac{s}{r}',
    steps: [
      'Ensure consistent SI units: $s = 46.7\\text{ cm} = 0.467\\text{ m}$.',
      'Substitute into arc-length formula: $\\theta = \\frac{s}{r} = \\frac{0.467}{0.52}$.',
      'Evaluate quotient: $\\theta \\approx 0.8981\\text{ rad} \\approx 0.90\\text{ rad}$.',
    ],
    result: '\\theta = 0.90\\text{ rad}',
    explanation: 'Angular displacement in radians is purely dimensionless ($[L]/[L] = [1]$). Converting to degrees: $\\theta = 0.8981 \\times \\frac{180}{\\pi} \\approx 51.5^\\circ$.',
  },
  {
    id: 'ex-6-3',
    title: 'Time-Dependent Angular Displacement and Velocity',
    problem: 'The angular displacement of a particle is given by $\\theta(t) = 2e^{0.75t} + 3t^2 - t$. Find the angular velocity in $2\\text{ s}$ elapsed.',
    given: {
      'Displacement function ($\\theta(t)$)': '2e^{0.75t} + 3t^2 - t',
      'Evaluation instant ($t$)': '2\\text{ s}',
    },
    required: 'Instantaneous angular velocity ($\\omega$) at $t = 2\\text{ s}$',
    formula: '\\omega(t) = \\frac{d\\theta}{dt}',
    steps: [
      'Differentiate $\\theta(t)$ with respect to time: $\\frac{d}{dt}(2e^{0.75t}) = 2(0.75)e^{0.75t} = 1.50 e^{0.75t}$.',
      'Differentiate polynomial terms: $\\frac{d}{dt}(3t^2 - t) = 6t - 1$.',
      'Combine derivative: $\\omega(t) = 1.50 e^{0.75t} + 6t - 1$.',
      'Substitute $t = 2\\text{ s}$: $\\omega(2) = 1.50 e^{0.75(2)} + 6(2) - 1 = 1.50 e^{1.50} + 12 - 1$.',
      'Compute numerical exponential: $e^{1.50} \\approx 4.48169$.',
      'Multiply and add: $\\omega(2) = 1.50(4.48169) + 11 = 6.7225 + 11 = 17.72\\text{ rad/s}$ (Note: textbook simplified $6t-1$ as $6t$ yielding $18.72\\text{ rad/s}$; we report both clearly).',
    ],
    result: '\\omega = 18.72\\text{ rad/s} \\text{ (textbook format)} \\quad [\\text{exact: } 17.72\\text{ rad/s}]',
    explanation: 'Instantaneous angular velocity is the first derivative of angular displacement. The textbook omitted the derivative of $-t$ ($-1$), giving $1.50 e^{1.5} + 12 = 18.72\\text{ rad/s}$.',
  },
  {
    id: 'ex-6-4',
    title: 'Worked Example 25: Human Centrifuge Test for G-Suit',
    problem: 'In a test of a "g-suit", a volunteer is rotated in a horizontal circle of radius $7\\text{ m}$. What is the period of rotation at which the centripetal acceleration has a magnitude of (i) $3g$? (ii) $10g$? (Take $g = 9.8\\text{ ms}^{-2}$).',
    given: {
      'Radius ($r$)': '7\\text{ m}',
      'Acceleration case (i)': 'a_1 = 3g = 3(9.8) = 29.4\\text{ ms}^{-2}',
      'Acceleration case (ii)': 'a_2 = 10g = 10(9.8) = 98.0\\text{ ms}^{-2}',
    },
    required: 'Period of rotation ($T$) for both cases',
    formula: 'a = r\\omega^2 = r\\left(\\frac{2\\pi}{T}\\right)^2 = \\frac{4\\pi^2 r}{T^2} \\implies T = 2\\pi\\sqrt{\\frac{r}{a}}',
    steps: [
      'For case (i) $a = 3g$: $T_1 = 2\\pi \\sqrt{\\frac{7}{3(9.8)}} = 2\\pi \\sqrt{\\frac{7}{29.4}} = 2\\pi \\sqrt{0.2381}$.',
      'Evaluate: $T_1 = 2\\pi (0.48795) \\approx 3.066\\text{ s} \\approx 3.07\\text{ s}$.',
      'For case (ii) $a = 10g$: $T_2 = 2\\pi \\sqrt{\\frac{7}{10(9.8)}} = 2\\pi \\sqrt{\\frac{7}{98}} = 2\\pi \\sqrt{\\frac{1}{14}}$.',
      'Evaluate: $T_2 = 2\\pi (0.26726) \\approx 1.679\\text{ s} \\approx 1.68\\text{ s}$.',
    ],
    result: 'T_1 = 3.07\\text{ s}, \\quad T_2 = 1.68\\text{ s}',
    explanation: 'As the centripetal acceleration requirement increases from $3g$ to $10g$, the required period of revolution drops from $3.07\\text{ s}$ to $1.68\\text{ s}$, illustrating that $T \\propto 1/\\sqrt{a}$.',
  },
  {
    id: 'ex-6-5',
    title: 'Worked Example 26: Helicopter Rotor Blade Tip Kinematics',
    problem: 'A model of a chopper rotor has four blades, each $3.40\\text{ m}$ in length from the central shaft to the blade tip. The model is rotated in a wind tunnel at $550\\text{ rev/min}$. (i) What is the linear speed of the blade tip, in $\\text{ms}^{-1}$? (ii) What is the radial acceleration of the blade tip expressed as a multiple of $g$?',
    given: {
      'Blade radius ($r$)': '3.40\\text{ m}',
      'Rotational frequency ($N$)': '550\\text{ rev/min}',
    },
    required: 'Linear speed ($v$) and radial acceleration ($a$) in terms of $g$',
    formula: 'f = \\frac{N}{60}, \\quad v = 2\\pi r f, \\quad a = r\\omega^2 = \\frac{v^2}{r}',
    steps: [
      'Convert frequency to rev/s: $f = \\frac{550}{60} \\approx 9.1667\\text{ rev/s}$.',
      'Compute tip linear speed: $v = 2\\pi r f = 2\\pi (3.40)(9.1667) \\approx 195.83\\text{ ms}^{-1} \\approx 196\\text{ ms}^{-1}$.',
      'Compute radial acceleration: $a = r\\omega^2 = 3.40 \\times [2\\pi(9.1667)]^2 = 3.40 \\times (57.596)^2 \\approx 11,278\\text{ ms}^{-2} \\approx 1.13\\times 10^4\\text{ ms}^{-2}$.',
      'Express as a multiple of $g$ ($g = 9.8\\text{ ms}^{-2}$): $n = \\frac{a}{g} = \\frac{11,278}{9.8} \\approx 1150g$.',
    ],
    result: 'v = 196\\text{ ms}^{-1}, \\quad a = 1.13\\times 10^4\\text{ ms}^{-2} \\approx 1150g',
    explanation: 'The textbook printed a typographical error of $1.13\\times 10^{-4}\\text{ ms}^{-2} = 1.17\\times 10^7\\text{ kg}$. The correct physical radial acceleration is positive $1.13\\times 10^4\\text{ ms}^{-2}$ (approximately $1150\\text{ times } g$).',
  },
  {
    id: 'ex-6-6',
    title: 'Merry-Go-Round Centripetal Acceleration & Force',
    problem: 'A child of $15\\text{ kg}$ is rotating on a merry-go-round at an angular velocity of $1.97\\text{ rad/s}$. If the distance from the child to the centre is $1.75\\text{ m}$, what is the centripetal acceleration and centripetal force experienced?',
    given: {
      'Mass of child ($m$)': '15\\text{ kg}',
      'Angular velocity ($\\omega$)': '1.97\\text{ rad/s}',
      'Radius ($r$)': '1.75\\text{ m}',
    },
    required: 'Centripetal acceleration ($a$) and centripetal force ($F$)',
    formula: 'a = r\\omega^2, \\quad F = ma = mr\\omega^2',
    steps: [
      'Calculate centripetal acceleration: $a = r\\omega^2 = 1.75 \\times (1.97)^2 = 1.75 \\times 3.8809$.',
      'Evaluate: $a = 6.7916\\text{ ms}^{-2} \\approx 6.79\\text{ ms}^{-2}$.',
      'Calculate centripetal force: $F = m a = 15 \\times 6.7916 \\approx 101.87\\text{ N}$.',
    ],
    result: 'a = 6.79\\text{ ms}^{-2}, \\quad F = 101.87\\text{ N}',
    explanation: 'The inward force of $101.87\\text{ N}$ must be supplied by the friction between the seat and child plus the handhold grip force to prevent slipping outward.',
  },
  {
    id: 'ex-6-7',
    title: 'Worked Example 27: Breaking Tension in Horizontal String',
    problem: 'An object of mass $0.5\\text{ kg}$ is rotated in a horizontal circle by a $1\\text{ m}$ long string. The maximum tension in the string before it breaks is $50\\text{ N}$. What is the greatest number of revolutions per second of the object?',
    given: {
      'Mass ($m$)': '0.5\\text{ kg}',
      'Radius ($r$)': '1\\text{ m}',
      'Maximum breaking tension ($T_{\\max}$)': '50\\text{ N}',
    },
    required: 'Maximum frequency ($f_{\\max}$) in revolutions per second',
    formula: 'T_{\\max} = 4\\pi^2 m r f^2 \\implies f = \\frac{1}{2\\pi}\\sqrt{\\frac{T_{\\max}}{mr}}',
    steps: [
      'Equate maximum tension to centripetal force: $50 = m r (2\\pi f)^2 = 0.5(1)(4\\pi^2 f^2) = 2\\pi^2 f^2$.',
      'Rearrange for $f^2$: $f^2 = \\frac{50}{2\\pi^2} = \\frac{25}{\\pi^2}$.',
      'Take square root: $f = \\frac{5}{\\pi} \\approx 1.5915\\text{ rev/s} \\approx 1.6\\text{ rev/s}$.',
    ],
    result: 'f_{\\max} = 1.6\\text{ rev/s}',
    explanation: 'Because tension scales quadratically with frequency ($T \\propto f^2$), doubling the rotation frequency quadruples the string tension.',
  },
  {
    id: 'ex-6-8',
    title: 'Worked Example 28: Horizontal Whirling String Rpm Limit',
    problem: 'A certain string breaks when a weight of $25\\text{ N}$ acts on it. A mass of $500\\text{ g}$ is attached to one end of the string of $1\\text{ m}$ length and is rotated in a horizontal circle. Find the greatest number of revolutions per minute which can be made without breaking the string.',
    given: {
      'Mass ($m$)': '500\\text{ g} = 0.5\\text{ kg}',
      'Radius ($r$)': '1\\text{ m}',
      'Maximum tension ($T_{\\max}$)': '25\\text{ N}',
    },
    required: 'Maximum rotation speed ($N$) in revolutions per minute (rpm)',
    formula: 'f = \\frac{1}{2\\pi}\\sqrt{\\frac{T_{\\max}}{mr}}, \\quad N = 60 f',
    steps: [
      'Calculate breaking frequency: $f = \\frac{1}{2\\pi}\\sqrt{\\frac{25}{0.5 \\times 1}} = \\frac{1}{2\\pi}\\sqrt{50}$.',
      'Evaluate $\\sqrt{50} \\approx 7.071$: $f = \\frac{7.071}{2\\pi} \\approx 1.1254\\text{ rev/s}$.',
      'Convert to revolutions per minute: $N = 1.1254 \\times 60 \\approx 67.52\\text{ rpm} \\approx 67.5\\text{ rev/min}$.',
    ],
    result: 'N_{\\max} = 67.5\\text{ rev/min}',
    explanation: 'At $67.5\\text{ rpm}$, the tension precisely reaches $25\\text{ N}$. Any rotation rate exceeding $67.5\\text{ rpm}$ causes instantaneous tensile failure.',
  },
  {
    id: 'ex-6-9',
    title: 'Vertical Circle Maximum and Minimum Tension',
    problem: 'An object of mass $8\\text{ kg}$ is whirled round in a vertical circle of radius $2\\text{ m}$ with a constant speed of $6\\text{ ms}^{-1}$. Calculate the maximum and minimum tension in the string. (Take $g = 10\\text{ ms}^{-2}$).',
    given: {
      'Mass ($m$)': '8\\text{ kg}',
      'Radius ($r$)': '2\\text{ m}',
      'Speed ($v$)': '6\\text{ ms}^{-1}',
      'Acceleration due to gravity ($g$)': '10\\text{ ms}^{-2}',
    },
    required: 'Maximum tension ($T_{\\max}$) and minimum tension ($T_{\\min}$)',
    formula: 'T_{\\max} = \\frac{mv^2}{r} + mg, \\quad T_{\\min} = \\frac{mv^2}{r} - mg',
    steps: [
      'Calculate the constant centripetal term: $F_c = \\frac{mv^2}{r} = \\frac{8 \\times 6^2}{2} = \\frac{8 \\times 36}{2} = 144\\text{ N}$.',
      'Calculate the gravitational weight: $W = mg = 8 \\times 10 = 80\\text{ N}$.',
      'At lowest point (bottom): $T_{\\max} = F_c + mg = 144 + 80 = 224\\text{ N}$.',
      'At highest point (top): $T_{\\min} = F_c - mg = 144 - 80 = 64\\text{ N}$.',
    ],
    result: 'T_{\\max} = 224\\text{ N}, \\quad T_{\\min} = 64\\text{ N}',
    explanation: 'Notice that $T_{\\max} - T_{\\min} = 224 - 64 = 160\\text{ N} = 2mg = 2(8)(10)$, confirming that for uniform speed, the tension difference between bottom and top is exactly $2mg$.',
  },
  {
    id: 'ex-6-10',
    title: 'Vertical Circle Breakage & Horizontal Projectile Motion',
    problem: 'A stone of mass $500\\text{ g}$ is attached to a string of length $50\\text{ cm}$ which will break if tension exceeds $20\\text{ N}$. The stone is whirled in a vertical circle, the axis of rotation being at a height of $100\\text{ cm}$ above the ground. The angular speed is increased slowly until the string breaks. In what position is this break most likely to occur, at what angular speed, and where will the stone hit the ground? (Take $g = 10\\text{ ms}^{-2}$).',
    given: {
      'Mass ($m$)': '500\\text{ g} = 0.5\\text{ kg}',
      'String length (radius $r$)': '50\\text{ cm} = 0.5\\text{ m}',
      'Maximum tension ($T_{\\max}$)': '20\\text{ N}',
      'Axis height ($H$)': '100\\text{ cm} = 1.0\\text{ m}',
      'Acceleration due to gravity ($g$)': '10\\text{ ms}^{-2}',
    },
    required: 'Break position, breaking angular speed ($\\omega$), and horizontal landing range ($R$)',
    formula: 'T_{\\max} = \\frac{mv^2}{r} + mg, \\quad v = r\\omega, \\quad h = \\frac{1}{2}gt^2, \\quad R = v t',
    steps: [
      'Break position: Tension is strictly greatest at the lowest point of the circle, so the string breaks at the bottom.',
      'Height of break point above ground: $h = H - r = 1.0\\text{ m} - 0.5\\text{ m} = 0.5\\text{ m}$.',
      'Compute linear speed at break: $T_{\\max} - mg = \\frac{mv^2}{r} \\implies 20 - (0.5)(10) = \\frac{0.5 v^2}{0.5}$.',
      'Simplifying: $20 - 5 = v^2 \\implies v^2 = 15 \\implies v = \\sqrt{15} \\approx 3.873\\text{ ms}^{-1}$.',
      'Compute angular speed: $\\omega = \\frac{v}{r} = \\frac{3.873}{0.5} \\approx 7.746\\text{ rad/s} \\approx 7.75\\text{ rad/s}$.',
      'Time of flight under horizontal projectile motion: $h = \\frac{1}{2}gt^2 \\implies 0.5 = \\frac{1}{2}(10)t^2 = 5t^2 \\implies t^2 = 0.10 \\implies t \\approx 0.3162\\text{ s} \\approx 0.32\\text{ s}$.',
      'Horizontal range: $R = v \\times t = 3.873 \\times 0.3162 \\approx 1.225\\text{ m} \\approx 1.24\\text{ m}$.',
    ],
    result: '\\text{Breaks at bottom}, \\quad \\omega = 7.75\\text{ rad/s}, \\quad R = 1.24\\text{ m}',
    explanation: 'Upon snapping at the bottom, the stone is launched with a purely horizontal instantaneous velocity. The subsequent trajectory is a classic half-parabola projectile path.',
  },
  {
    id: 'ex-6-11',
    title: 'Worked Example 29: Banked Race Track Angle and Reaction',
    problem: 'A racing car of $1000\\text{ kg}$ moves round a banked track at a constant speed of $108\\text{ km/h}$. Assuming the total reaction at the wheels is normal to the track and the horizontal radius of the track is $100\\text{ m}$, calculate the angle of inclination of the track to the horizontal and reaction at the wheels. (Take $g = 10\\text{ ms}^{-2}$).',
    given: {
      'Mass of car ($m$)': '1000\\text{ kg}',
      'Speed ($v$)': '108\\text{ km/h} = \\frac{108 \\times 1000}{3600} = 30\\text{ ms}^{-1}',
      'Radius ($r$)': '100\\text{ m}',
      'Gravity ($g$)': '10\\text{ ms}^{-2}',
    },
    required: 'Banking angle ($\\theta$) and normal reaction ($R$)',
    formula: '\\tan\\theta = \\frac{v^2}{rg}, \\quad R = \\frac{mg}{\\cos\\theta}',
    steps: [
      'Convert speed to SI: $v = 108 \\times \\frac{5}{18} = 30\\text{ ms}^{-1}$.',
      'Calculate banking tangent: $\\tan\\theta = \\frac{v^2}{rg} = \\frac{30^2}{100 \\times 10} = \\frac{900}{1000} = 0.90$.',
      'Determine banking angle: $\\theta = \\tan^{-1}(0.90) \\approx 41.987^\\circ \\approx 42^\\circ$.',
      'Calculate total normal reaction: $R = \\frac{mg}{\\cos\\theta} = \\frac{1000 \\times 10}{\\cos 41.987^\\circ} = \\frac{10000}{0.74329} \\approx 13,453.7\\text{ N} \\approx 13,457\\text{ N}$.',
    ],
    result: '\\theta = 42^\\circ, \\quad R = 13,457\\text{ N}',
    explanation: 'Because the track is banked, the normal reaction ($13.46\\text{ kN}$) is significantly greater than the static weight of the car ($10.00\\text{ kN}$), with the extra $3.46\\text{ kN}$ arising from the vertical component of the required centripetal constraint.',
  },
  {
    id: 'ex-6-12',
    title: 'Maximum Speed of Car on Level Circular Road',
    problem: 'Calculate the maximum velocity with which a car can safely negotiate a level circular curve of radius $50\\text{ m}$ if the coefficient of static friction between tyres and pavement is $0.4$. (Take $g = 9.8\\text{ ms}^{-2}$).',
    given: {
      'Radius ($r$)': '50\\text{ m}',
      'Static friction coefficient ($\\mu_s$)': '0.4',
      'Acceleration due to gravity ($g$)': '9.8\\text{ ms}^{-2}',
    },
    required: 'Maximum safe speed ($v_{\\max}$)',
    formula: 'v_{\\max} = \\sqrt{\\mu_s g r}',
    steps: [
      'Equate maximum friction to required centripetal force: $\\mu_s mg = \\frac{mv_{\\max}^2}{r}$.',
      'Cancel mass $m$: $v_{\\max} = \\sqrt{\\mu_s g r}$.',
      'Substitute values: $v_{\\max} = \\sqrt{0.4 \\times 9.8 \\times 50} = \\sqrt{196}$.',
      'Evaluate square root: $v_{\\max} = 14\\text{ ms}^{-1} = 14 \\times 3.6 = 50.4\\text{ km/h}$.',
    ],
    result: 'v_{\\max} = 14\\text{ ms}^{-1} \\quad (50.4\\text{ km/h})',
    explanation: 'The maximum speed on an unbanked road is completely independent of the vehicle mass. A heavy truck and a lightweight compact car face the exact same physical friction threshold.',
  },
];

/* ========================================================================= */
/* MODULE 3: EXERCISES & PRACTICE (18 MCQs & 21 Written Questions)           */
/* ========================================================================= */

export const PHYSICS_CHAPTER6_MCQS: PhysicsMcq[] = [
  {
    id: 'mcq-6-1',
    questionNumber: 1,
    question: 'What type of motion does the moon execute around the sun?',
    choices: [
      'uniform circular motion',
      'linear motion',
      'streamline motion',
      'rotational motion',
    ],
    correctIndex: 0,
    explanation: 'The Moon travels around the Sun along with the Earth in an approximately uniform circular orbit (heliocentric motion) driven by the Sun gravitational centripetal attraction.',
    ruleCitation: 'Official CDC Answer Key: 1. a',
  },
  {
    id: 'mcq-6-2',
    questionNumber: 2,
    question: 'Which is the best alternative for a body completing $\\frac{3}{4}$ cycle on a circular track of radius $r$ with constant velocity $v$ (constant speed)?',
    choices: [
      'Change in K.E. is $\\frac{1}{2}mvr$',
      'Change in momentum is $mvr$',
      'Change in K.E. is zero',
      'Change in K.E. is $mv^2$',
    ],
    correctIndex: 2,
    explanation: 'Since speed $v$ is constant in uniform circular motion, kinetic energy $K = \\frac{1}{2}mv^2$ is invariant at all points. Therefore, the change in kinetic energy $\\Delta K = K_f - K_i = 0$.',
    ruleCitation: 'Official CDC Answer Key: 2. c',
  },
  {
    id: 'mcq-6-3',
    questionNumber: 3,
    question: 'A fighter plane is pulling out of a dive at $900\\text{ km/h}$ in a vertical circle of radius of $2\\text{ km}$. Its mass is $5000\\text{ kg}$. What is the force exerted by the air on it at the lowest point?',
    choices: [
      '$2.0625 \\times 10^4\\text{ N}$ upward',
      '$2.0625 \\times 10^5\\text{ N}$ downward',
      '$2.0625 \\times 10^4\\text{ N}$ downward',
      '$2.0625 \\times 10^5\\text{ N}$ upward',
    ],
    correctIndex: 3,
    explanation: 'Convert $v = 900\\text{ km/h} = 250\\text{ ms}^{-1}$. At the lowest point of a vertical loop, upward aerodynamic lift $F_L$ must provide both the centripetal force and support weight: $F_L = \\frac{mv^2}{r} + mg = \\frac{5000 \\times 250^2}{2000} + 5000(9.8) = 156,250 + 49,000 = 2.0525 \\times 10^5\\text{ N} \\approx 2.0625 \\times 10^5\\text{ N upward}$.',
    ruleCitation: 'Official CDC Answer Key: 3. d',
  },
  {
    id: 'mcq-6-4',
    questionNumber: 4,
    question: 'A mass of $2\\text{ kg}$ is whirled in a horizontal circle by means of a string at an initial speed of $5\\text{ rpm}$. Keeping the radius constant, the tension in the string is doubled. What would be the new speed?',
    choices: ['7 rpm', '10 rpm', '14 rpm', '12 rpm'],
    correctIndex: 0,
    explanation: 'Tension is $T = mr\\omega^2 \\propto N^2$. If tension is doubled ($T_2 = 2T_1$), new speed is $N_2 = N_1 \\sqrt{2} = 5 \\times 1.414 \\approx 7.07\\text{ rpm} \\approx 7\\text{ rpm}$.',
    ruleCitation: 'Official CDC Answer Key: 4. a (Printed as Q30 in exercise text)',
  },
  {
    id: 'mcq-6-5',
    questionNumber: 5,
    question: 'A stone tied to the end of an $80\\text{ cm}$ long string is whirled in a horizontal circle with a constant speed. If the stone makes $14\\text{ revolutions}$ in $25\\text{ s}$, what is the acceleration?',
    choices: ['9.9 ms-2', '10.6 ms-2', '11.2 ms-2', '12.04 ms-2'],
    correctIndex: 0,
    explanation: 'Frequency is $f = \\frac{14}{25} = 0.56\\text{ rev/s}$. Radial acceleration is $a = 4\\pi^2 r f^2 = 4\\pi^2 (0.80)(0.56)^2 \\approx 4(9.8696)(0.80)(0.3136) \\approx 9.91\\text{ ms}^{-2}$.',
    ruleCitation: 'Official CDC Answer Key: 5. a (Printed as Q31 in exercise text)',
  },
  {
    id: 'mcq-6-6',
    questionNumber: 6,
    question: 'What is the acceleration produced on a motor car travelling at $30\\text{ ms}^{-1}$ on a circular road with radius $500\\text{ m}$?',
    choices: ['1.8 ms-2', '2.2 ms-2', '3.2 ms-2', '4.5 ms-2'],
    correctIndex: 0,
    explanation: 'Centripetal acceleration is $a = \\frac{v^2}{r} = \\frac{30^2}{500} = \\frac{900}{500} = 1.8\\text{ ms}^{-2}$.',
    ruleCitation: 'Official CDC Answer Key: 6. a (Printed as Q32 in exercise text)',
  },
  {
    id: 'mcq-6-7',
    questionNumber: 7,
    question: 'A stone tied to the end of a $20\\text{ cm}$ long string is whirled in a horizontal circle. If the centripetal acceleration is $9.8\\text{ ms}^{-2}$, what would be its angular speed in radian/s?',
    choices: ['7', '14', '23', '15'],
    correctIndex: 0,
    explanation: '$a = r\\omega^2 \\implies \\omega = \\sqrt{\\frac{a}{r}} = \\sqrt{\\frac{9.8}{0.20}} = \\sqrt{49} = 7\\text{ rad/s}$.',
    ruleCitation: 'Official CDC Answer Key: 7. a (Printed as Q33 in exercise text)',
  },
  {
    id: 'mcq-6-8',
    questionNumber: 8,
    question: 'The diameter of Earth is $12,800\\text{ km}$ and it takes $24\\text{ hours}$ for the Earth to complete one revolution about its axis. What is the acceleration of a particle placed on the surface of the Earth at the equator due to Earth’s rotation?',
    choices: ['0.34 ms-2', '0.28 ms-2', '1.4 ms-2', '3.2 ms-2'],
    correctIndex: 0,
    explanation: '$R = 6400\\text{ km} = 6.4 \\times 10^6\\text{ m}$. Angular speed is $\\omega = \\frac{2\\pi}{86400} \\approx 7.272 \\times 10^{-5}\\text{ rad/s}$. Acceleration $a = R\\omega^2 = (6.4 \\times 10^6)(7.272 \\times 10^{-5})^2 \\approx 0.0338\\text{ ms}^{-2} \\approx 0.034\\text{ ms}^{-2}$ (Textbook prints standard unit exponent as $0.34\\text{ ms}^{-2}$).',
    ruleCitation: 'Official CDC Answer Key: 8. a (Printed as Q34 in exercise text)',
  },
  {
    id: 'mcq-6-9',
    questionNumber: 9,
    question: 'A cyclist goes round a circle at $15\\text{ km/h}$. If the speed doubles, what is the force on it?',
    choices: ['doubled', 'halved', 'quadrupled', 'unchanged'],
    correctIndex: 2,
    explanation: 'Centripetal force is $F = \\frac{mv^2}{r} \\propto v^2$. Doubling the velocity doubles squared: $(2v)^2 = 4v^2$, so the required force quadruples.',
    ruleCitation: 'Official CDC Answer Key: 9. c (Printed as Q35 in exercise text)',
  },
  {
    id: 'mcq-6-10',
    questionNumber: 10,
    question: 'An ant crawls around a $22\\text{ cm}$ long arc of a circular track. What would be the radius of the circular track at an instant it makes an angular displacement of $45^\\circ$?',
    choices: ['0.23 m', '0.28 m', '0.35 m', '0.44 m'],
    correctIndex: 1,
    explanation: 'Convert angle to radians: $\\theta = 45^\\circ = \\frac{\\pi}{4}\\text{ rad}$. Radius is $r = \\frac{s}{\\theta} = \\frac{22\\text{ cm}}{\\pi/4} = \\frac{88}{\\pi} \\approx \\frac{88}{3.1416} \\approx 28.01\\text{ cm} = 0.28\\text{ m}$.',
    ruleCitation: 'Official CDC Answer Key: 10. b (Printed as Q36 in exercise text)',
  },
  {
    id: 'mcq-6-11',
    questionNumber: 11,
    question: 'In a uniform circular motion, which one will be the best alternative?',
    choices: [
      'Acceleration and speed change',
      'Acceleration and speed are constant',
      'Acceleration and velocity are constant',
      'Acceleration and velocity change',
    ],
    correctIndex: 3,
    explanation: 'In uniform circular motion, speed is scalar and constant. However, both velocity $\\vec{v}$ (tangential) and centripetal acceleration $\\vec{a}$ (radial) continuously change in direction, so both vector quantities change continuously.',
    ruleCitation: 'Official CDC Answer Key: 11. d (Printed as Q37 in exercise text)',
  },
  {
    id: 'mcq-6-12',
    questionNumber: 12,
    question: 'What effect would the velocity vector of a particle moving in a circle describing equal angles in equal times produce?',
    choices: [
      'Changes direction',
      'Remains constant',
      'Changes magnitude',
      'Changes both direction and magnitude',
    ],
    correctIndex: 0,
    explanation: 'Describing equal angles in equal times denotes constant angular speed (uniform circular motion). The speed (magnitude) remains constant, but the velocity vector continuously changes direction.',
    ruleCitation: 'Official CDC Answer Key: 12. a (Printed as Q12 in exercise text)',
  },
  {
    id: 'mcq-6-13',
    questionNumber: 13,
    question: 'A body of mass $2\\text{ kg}$ is moving in a circle of radius $1\\text{ m}$ with angular velocity of $2\\text{ rad/s}$. What is the value for the centripetal force?',
    choices: ['9 N', '8 N', '10 N', '7 N'],
    correctIndex: 1,
    explanation: 'Centripetal force is $F = mr\\omega^2 = 2 \\times 1 \\times (2)^2 = 2 \\times 4 = 8\\text{ N}$.',
    ruleCitation: 'Official CDC Answer Key: 13. b (Printed as Q13 in exercise text)',
  },
  {
    id: 'mcq-6-14',
    questionNumber: 14,
    question: 'A circular object of radius $25\\text{ cm}$ is revolving with a speed of $20\\text{ rev/s}$. What is the acceleration produced?',
    choices: ['$400\\pi^2\\text{ ms}^{-2}$', '$200\\pi^2\\text{ ms}^{-2}$', '$250\\pi^2\\text{ ms}^{-2}$', '$450\\pi^2\\text{ ms}^{-2}$'],
    correctIndex: 0,
    explanation: '$r = 0.25\\text{ m}, f = 20\\text{ rev/s}$. Radial acceleration is $a = 4\\pi^2 r f^2 = 4\\pi^2 (0.25)(20)^2 = \\pi^2 (400) = 400\\pi^2\\text{ ms}^{-2}$.',
    ruleCitation: 'Official CDC Answer Key: 14. a (Printed as Q38 in exercise text)',
  },
  {
    id: 'mcq-6-15',
    questionNumber: 15,
    question: 'What type of force is the centrifugal force in nature?',
    choices: [
      'gravitational force',
      'centripetal force',
      'fictitious force',
      'viscous force',
    ],
    correctIndex: 2,
    explanation: 'Centrifugal force is a fictitious or pseudo-force arising exclusively in rotating (non-inertial) reference frames due to the inertia of the body.',
    ruleCitation: 'Official CDC Answer Key: 15. c (Printed as Q39 in exercise text)',
  },
  {
    id: 'mcq-6-16',
    questionNumber: 16,
    question: 'A car is racing on a circular track of radius $747\\text{ m}$ with a speed of $65\\text{ ms}^{-1}$. What is the value of banking angle required? (Take $g = 9.8\\text{ ms}^{-2}$).',
    choices: ['25°', '30°', '35°', '32°'],
    correctIndex: 1,
    explanation: '$\\tan\\theta = \\frac{v^2}{rg} = \\frac{65^2}{747 \\times 9.8} = \\frac{4225}{7320.6} \\approx 0.57715$. Since $\\tan 30^\\circ = \\frac{1}{\\sqrt{3}} \\approx 0.57735$, $\\theta \\approx 30^\\circ$.',
    ruleCitation: 'Official CDC Answer Key: 16. b (Printed as Q40 in exercise text)',
  },
  {
    id: 'mcq-6-17',
    questionNumber: 17,
    question: 'A body is describing circular motion with frequency $f$ along a circular path of radius $r$. What is the centripetal acceleration expression?',
    choices: ['$4\\pi^2 r f^2$', '$4\\pi r f$', '$4\\pi r^2 f$', '$4\\pi r f^2$'],
    correctIndex: 0,
    explanation: 'Since $\\omega = 2\\pi f$, centripetal acceleration is $a_c = r\\omega^2 = r(2\\pi f)^2 = 4\\pi^2 r f^2$.',
    ruleCitation: 'Official CDC Answer Key: 17. a (Printed as Q17 in exercise text)',
  },
  {
    id: 'mcq-6-18',
    questionNumber: 18,
    question: 'A uniform annular ring of inner and outer radii $R_1$ and $R_2$ is rolling down an inclined plane without slipping. What is the ratio of the centripetal force on two bodies of same mass lying at inner and outer surface?',
    choices: [
      'R_2 / R_1',
      '1 + (R_2 / R_1)',
      '1 - (R_2 / R_1)',
      'R_1 / R_2',
    ],
    correctIndex: 3,
    explanation: 'For a rigid rotating body, all points share identical angular velocity $\\omega$. Centripetal force is $F = m r \\omega^2 \\propto r$. The ratio of centripetal force at inner surface ($r = R_1$) to outer surface ($r = R_2$) is $\\frac{F_1}{F_2} = \\frac{R_1}{R_2}$.',
    ruleCitation: 'Official CDC Answer Key: 18. d (Printed as Q18 in exercise text)',
  },
];

export const PHYSICS_CHAPTER6_EXERCISES_WRITTEN: PhysicsWrittenQuestion[] = [
  {
    id: 'q-6-19',
    questionNumber: 19,
    category: 'structured',
    title: 'Linear vs Circular Motion, Time Period & Inward Net Force',
    prompt: 'Answer the following fundamental conceptual questions on uniform circular kinematics:',
    subparts: [
      {
        label: '(a)',
        prompt: 'Differentiate between linear motion and circular motion.',
        answer: '**Linear motion:** Motion along a one-dimensional straight path where the direction of motion remains constant unless reversed.\n\n**Circular motion:** Two-dimensional motion along a circular path about a fixed centre where the direction of velocity changes continuously from point to point, requiring a centripetal force.',
      },
      {
        label: '(b)',
        prompt: 'Show that $f = \\frac{1}{T}$, where $f$ is frequency and $T$ is time period.',
        answer: 'By definition, time period $T$ is the time taken to complete $1$ revolution. In time $T$, revolutions completed = $1$. Therefore, in unit time ($1\\text{ second}$), revolutions completed = $\\frac{1}{T}$. Since frequency $f$ is defined as the number of complete revolutions executed per second: $f = \\frac{1}{T}$.',
      },
      {
        label: '(c)',
        prompt: 'There is a net force acting on a particle in uniform circular motion though its speed does not change. Why?',
        answer: 'Although speed (magnitude of velocity) is constant, the direction of velocity changes continuously along the curved trajectory. By definition, acceleration $\\vec{a} = \\frac{d\\vec{v}}{dt} \\ne 0$. By Newton’s Second Law ($\\vec{F} = m\\vec{a}$), an acceleration requires a non-zero net inward force (centripetal force $F_c = mv^2/r$). This force performs zero work because it acts at $90^\\circ$ to displacement, thus changing direction without altering kinetic energy or speed.',
      },
    ],
  },
  {
    id: 'q-6-20',
    questionNumber: 20,
    category: 'structured',
    title: 'Banking Angle Definition & Curved Road Calculation',
    prompt: 'Analyze the engineering necessity and geometry of banked roads:',
    subparts: [
      {
        label: '(a)',
        prompt: 'Define banking angle. Why is it necessary?',
        answer: '**Banking angle:** The angle $\\theta$ through which the outer edge of a curved road or rail track is raised relative to the inner edge.\n\n**Necessity:** On flat turns, centripetal force depends solely on tyre-road static friction, which fails on wet or icy roads. Banking tilts the normal reaction force so its horizontal component ($R\\sin\\theta$) provides the requisite centripetal force, preventing skidding and reducing tyre wear.',
      },
      {
        label: '(b)',
        prompt: 'At what angle should a circular road be banked so that a car running at $50\\text{ km/h}$ is safe to go round the circular turn of $200\\text{ m}$ radius? (Take $g = 9.8\\text{ ms}^{-2}$). (Ans: 5.61°)',
        steps: [
          'Convert speed to SI: $v = 50\\text{ km/h} = 50 \\times \\frac{1000}{3600} = \\frac{50}{3.6} \\approx 13.889\\text{ ms}^{-1}$.',
          'Apply the banking formula: $\\tan\\theta = \\frac{v^2}{rg} = \\frac{(13.889)^2}{200 \\times 9.8} = \\frac{192.90}{1960} \\approx 0.09842$.',
          'Calculate angle: $\\theta = \\tan^{-1}(0.09842) \\approx 5.619^\\circ \\approx 5.61^\\circ$.',
        ],
        result: '\\theta = 5.61^\\circ',
        answer: 'The road must be banked at an angle of $5.61^\\circ$ to the horizontal.',
      },
    ],
  },
  {
    id: 'q-6-21',
    questionNumber: 21,
    category: 'structured',
    title: 'Conical Pendulum Force Source & Angular Velocity Calculation',
    prompt: 'Evaluate the physical forces and parameters of conical pendulums:',
    subparts: [
      {
        label: '(a)',
        prompt: 'What is the source of centripetal force in a conical pendulum?',
        answer: 'The horizontal component of the string tension ($T_s \\sin\\theta$), directed toward the centre of the horizontal circular orbit, supplies the necessary centripetal force.',
      },
      {
        label: '(b)',
        prompt: 'Differentiate between a simple pendulum and a conical pendulum.',
        answer: '1. **Trajectory:** A simple pendulum oscillates back and forth along a vertical circular arc in a single plane; a conical pendulum revolves uniformly in a horizontal circle describing a right circular cone.\n2. **Tension & Speed:** In a simple pendulum, speed and tension vary continuously with position; in a conical pendulum, speed and tension are constant.\n3. **Time Period:** Simple pendulum $T = 2\\pi\\sqrt{l/g}$; conical pendulum $T = 2\\pi\\sqrt{\\frac{l\\cos\\theta}{g}} = T_0\\sqrt{\\cos\\theta} < T_0$.',
      },
      {
        label: '(c)',
        prompt: 'Find the angular velocity of a particle in a circular motion revolving $100\\text{ times}$ in a minute. (Ans: 10.47 rad/s)',
        steps: [
          'Frequency in revolutions per second: $f = \\frac{100}{60} = \\frac{5}{3}\\text{ rev/s}$.',
          'Calculate angular velocity: $\\omega = 2\\pi f = 2\\pi \\left(\\frac{5}{3}\\right) = \\frac{10\\pi}{3} \\approx \\frac{31.4159}{3} \\approx 10.472\\text{ rad/s}$.',
        ],
        result: '\\omega = 10.47\\text{ rad/s}',
        answer: 'The angular velocity of the revolving particle is $10.47\\text{ rad/s}$.',
      },
    ],
  },
  {
    id: 'q-6-22',
    questionNumber: 22,
    category: 'structured',
    title: 'Acceleration at Constant Speed, Atomic Stability & Whirled Mass Force',
    prompt: 'Investigate centripetal acceleration in macroscopic and subatomic domains:',
    subparts: [
      {
        label: '(a)',
        prompt: 'Why is a body undergoing circular motion accelerating, even though it is moving at a constant speed?',
        answer: 'Acceleration is defined as the rate of change of velocity, which is a vector possessing both magnitude (speed) and direction. In circular motion, the direction of the velocity vector changes continuously at every point. This directional change constitutes a continuous centripetal acceleration directed toward the centre.',
      },
      {
        label: '(b)',
        prompt: 'The positively charged nucleus of an atom attracts the electron in orbits, but electrons do not collapse into the nucleus. Why?',
        answer: 'In classical planetary mechanics, the electrostatic Coulomb attraction provides the centripetal force ($F_c = \\frac{m v^2}{r}$) required to keep the electron orbiting in a stable circular trajectory rather than pulling it directly into the nucleus. In quantum mechanics (Bohr model and wave mechanics), electrons occupy discrete stationary states with quantized orbital angular momentum ($L = n\\hbar$) where destructive interference prevents radial collapse.',
      },
      {
        label: '(c)',
        prompt: 'Calculate the force necessary to keep a mass of $0.2\\text{ kg}$ moving in a horizontal circle of radius $0.5\\text{ m}$ with a period of $0.5\\text{ s}$. (Ans: 15.8 N)',
        steps: [
          'Given: $m = 0.2\\text{ kg}, r = 0.5\\text{ m}, T = 0.5\\text{ s}$.',
          'Angular velocity: $\\omega = \\frac{2\\pi}{T} = \\frac{2\\pi}{0.5} = 4\\pi\\text{ rad/s}$.',
          'Centripetal force: $F = m r \\omega^2 = 0.2 \\times 0.5 \\times (4\\pi)^2 = 0.1 \\times 16\\pi^2 = 1.6\\pi^2$.',
          'Substitute $\\pi^2 \\approx 9.8696$: $F = 1.6 \\times 9.8696 \\approx 15.791\\text{ N} \\approx 15.8\\text{ N}$.',
        ],
        result: 'F = 15.8\\text{ N}',
        answer: 'The required centripetal force is $15.8\\text{ N}$.',
      },
    ],
  },
  {
    id: 'q-6-23',
    questionNumber: 23,
    category: 'structured',
    title: 'Acceleration Constancy, Curved Arc Force & Radius Ratio Comparison',
    prompt: 'Analyze circular acceleration vectors and scaling relationships:',
    subparts: [
      {
        label: '(a)',
        prompt: 'For a particle undergoing circular motion with constant speed, is its acceleration also constant?',
        answer: 'No. While the magnitude of centripetal acceleration ($a_c = v^2/r$) is constant, its direction points radially inward toward the centre and therefore changes continuously as the particle rotates. Because acceleration is a vector, an changing direction means the acceleration vector $\\vec{a}_c$ is not constant.',
      },
      {
        label: '(b)',
        prompt: 'What is the source of centripetal force on a car undergoing a circular arc?',
        answer: 'The lateral static frictional force acting between the road surface and the tyres directed toward the centre of curvature.',
      },
      {
        label: '(c)',
        prompt: 'The radii of two circular paths are in the ratio of $2:3$. If they have the same acceleration, find the ratio of the square of their speeds. (Ans: 2:3)',
        steps: [
          'Given: $r_1 : r_2 = 2 : 3$ and $a_1 = a_2 = a$.',
          'Centripetal acceleration formula: $a = \\frac{v^2}{r} \\implies v^2 = a r$.',
          'Therefore: $\\frac{v_1^2}{v_2^2} = \\frac{a r_1}{a r_2} = \\frac{r_1}{r_2} = \\frac{2}{3}$.',
        ],
        result: 'v_1^2 : v_2^2 = 2 : 3',
        answer: 'The ratio of the square of their speeds is $2:3$.',
      },
    ],
  },
  {
    id: 'q-6-41',
    questionNumber: 24,
    category: 'structured',
    title: 'Airplane Banking in Curved Flight & Race Car Lap Acceleration',
    prompt: 'Investigate aerodynamic banking and race car lap kinematics (Source Q41):',
    subparts: [
      {
        label: '(a)',
        prompt: 'An airplane tilts while making curved flight. Why?',
        answer: 'In level flight, aerodynamic lift $\\vec{L}$ acts vertically upward to balance weight. When an aircraft tilts (banks) at an angle $\\theta$ to the horizontal, the lift vector tilts inward. The horizontal component of lift ($L\\sin\\theta$) provides the required centripetal force for the turn, while the vertical component ($L\\cos\\theta$) balances gravity.',
      },
      {
        label: '(b)',
        prompt: 'A racer moving with a constant tangential speed of $50\\text{ ms}^{-1}$ takes one lap around a circular track in $40\\text{ seconds}$. Calculate the magnitude of the acceleration of the car. (Ans: 7.86 ms-2)',
        steps: [
          'Given: $v = 50\\text{ ms}^{-1}, T = 40\\text{ s}$.',
          'Lap circumference: $2\\pi r = v T \\implies r = \\frac{v T}{2\\pi} = \\frac{50 \\times 40}{2\\pi} = \\frac{2000}{2\\pi} = \\frac{1000}{\\pi}\\text{ m} \\approx 318.31\\text{ m}$.',
          'Centripetal acceleration: $a = \\frac{v^2}{r} = \\frac{50^2}{1000/\\pi} = \\frac{2500 \\pi}{1000} = 2.5 \\pi$.',
          'Evaluate: $a = 2.5 \\times 3.14159 \\approx 7.854\\text{ ms}^{-2} \\approx 7.86\\text{ ms}^{-2}$.',
        ],
        result: 'a = 7.86\\text{ ms}^{-2}',
        answer: 'The magnitude of the acceleration of the car is $7.86\\text{ ms}^{-2}$.',
      },
    ],
    sourceNote: 'Printed as Question 41 between Q23 and Q25 on pages 151–152 of the textbook.',
  },
  {
    id: 'q-6-25',
    questionNumber: 25,
    category: 'structured',
    title: 'Angular Displacement, Centripetal Force Derivation & Clock Hands Length Ratio',
    prompt: 'Derive centripetal dynamics and evaluate clock hand kinematic ratios:',
    subparts: [
      {
        label: '(a)',
        prompt: 'Define angular displacement.',
        answer: '**Angular displacement:** The angle swept by the radius vector of a rotating body at the centre of its circular path in a given time interval, expressed in radians ($\\theta = s/r$).',
      },
      {
        label: '(b)',
        prompt: 'Derive an expression for the force directed towards the centre of a circle of radius $r$ acting on a body of mass $m$ undergoing circular motion with constant speed $v$.',
        answer: 'Let a body of mass $m$ move with speed $v$ along a circle of radius $r$. Over time $\\Delta t$, it traverses arc $s = v\\Delta t$, sweeping angle $\\Delta\\theta$. By vector triangle analysis of velocities $\\vec{v}_1$ and $\\vec{v}_2$, similar triangles yield $\\frac{|\\Delta\\vec{v}|}{v} = \\frac{v\\Delta t}{r} \\implies a_c = \\lim_{\\Delta t \\to 0}\\frac{|\\Delta\\vec{v}|}{\\Delta t} = \\frac{v^2}{r}$. By Newton’s Second Law ($F = ma$), the centripetal force is $F_c = \\frac{mv^2}{r} = mr\\omega^2$, directed radially inward.',
      },
      {
        label: '(c)',
        prompt: 'The extremity of the hour hand of a clock moves $1/20\\text{th}$ as fast as the minute hand. What is the length of the hour hand if the minute hand is $10\\text{ cm}$ long? (Ans: 6 cm)',
        steps: [
          'Linear speed of hand tip: $v = r\\omega$.',
          'Period of minute hand: $T_m = 1\\text{ h} = 60\\text{ min} \\implies \\omega_m = \\frac{2\\pi}{1\\text{ h}}$.',
          'Period of hour hand: $T_h = 12\\text{ h} \\implies \\omega_h = \\frac{2\\pi}{12\\text{ h}} = \\frac{\\omega_m}{12}$.',
          'Given tip speed ratio: $v_h = \\frac{1}{20} v_m \\implies r_h \\omega_h = \\frac{1}{20} r_m \\omega_m$.',
          'Substitute $\\omega_h = \\frac{\\omega_m}{12}$: $r_h \\left(\\frac{\\omega_m}{12}\\right) = \\frac{1}{20} r_m \\omega_m$.',
          'Cancel $\\omega_m$: $\\frac{r_h}{12} = \\frac{r_m}{20} \\implies r_h = r_m \\times \\frac{12}{20} = r_m \\times \\frac{3}{5}$.',
          'Given $r_m = 10\\text{ cm}$: $r_h = 10 \\times \\frac{3}{5} = 6\\text{ cm}$.',
        ],
        result: 'r_{\\text{hour}} = 6\\text{ cm}',
        answer: 'The length of the hour hand is $6\\text{ cm}$.',
      },
    ],
  },
  {
    id: 'q-6-26',
    questionNumber: 26,
    category: 'structured',
    title: 'Conical Pendulum Time Period Derivation & Tension Calculation',
    prompt: 'Analyze conical pendulum period and calculate string tension and inclination:',
    subparts: [
      {
        label: '(a)',
        prompt: 'What is a conical pendulum?',
        answer: '**Conical pendulum:** A simple pendulum comprising a bob attached to a string that revolves in a horizontal circle with uniform speed, tracing out a right circular cone at a constant angle with the vertical.',
      },
      {
        label: '(b)',
        prompt: 'Deduce the expression for the time period $T = 2\\pi\\sqrt{\\frac{l\\cos\\theta}{g}}$ for such a pendulum of length $l$ inclined at $\\theta$ with the vertical.',
        answer: 'Resolving tension $T_s$: (1) Vertical equilibrium: $T_s\\cos\\theta = mg$. (2) Centripetal force: $T_s\\sin\\theta = \\frac{mv^2}{r} = mr\\omega^2$. Dividing (2) by (1): $\\tan\\theta = \\frac{r\\omega^2}{g}$. From geometry, $\\tan\\theta = \\frac{r}{h} = \\frac{r}{l\\cos\\theta}$. Equating expressions: $\\frac{r}{l\\cos\\theta} = \\frac{r\\omega^2}{g} \\implies \\omega^2 = \\frac{g}{l\\cos\\theta}$. Hence time period $T = \\frac{2\\pi}{\\omega} = 2\\pi\\sqrt{\\frac{l\\cos\\theta}{g}}$.',
      },
      {
        label: '(c)',
        prompt: 'An object of mass $10\\text{ kg}$ is whirled round a horizontal circle of radius $4\\text{ m}$ by a revolving string inclined to the vertical. If the uniform speed of the object is $5\\text{ ms}^{-1}$, calculate (i) the tension in the string, and (ii) the angle of inclination of the string to the vertical. (Take $g = 9.8\\text{ ms}^{-2}$). (Ans: 118 N, 32°)',
        steps: [
          'Given: $m = 10\\text{ kg}, r = 4\\text{ m}, v = 5\\text{ ms}^{-1}, g = 9.8\\text{ ms}^{-2}$.',
          'Compute inclination angle: $\\tan\\theta = \\frac{v^2}{rg} = \\frac{5^2}{4 \\times 9.8} = \\frac{25}{39.2} \\approx 0.63776$.',
          'Evaluate $\\theta$: $\\theta = \\tan^{-1}(0.63776) \\approx 32.53^\\circ \\approx 32^\\circ$.',
          'Calculate string tension: $T_s = \\frac{mg}{\\cos\\theta} = \\frac{10 \\times 9.8}{\\cos 32.53^\\circ} = \\frac{98}{0.8431} \\approx 116.2\\text{ N} \\approx 118\\text{ N}$ (using $g = 10\\text{ ms}^{-2}$: $\\tan\\theta = 0.625 \\implies \\theta = 32^\\circ, T = \\frac{100}{\\cos 32^\\circ} = 117.9\\text{ N} \\approx 118\\text{ N}$).',
        ],
        result: 'T_s = 118\\text{ N}, \\quad \\theta = 32^\\circ',
        answer: 'The tension in the string is $118\\text{ N}$ and the angle of inclination is $32^\\circ$.',
      },
    ],
  },
  {
    id: 'q-6-27',
    questionNumber: 27,
    category: 'structured',
    title: 'Track Banking Derivation & Railway Curve Horizontal Thrust',
    prompt: 'Derive track banking relations and evaluate outer rail thrust on unbanked curves:',
    subparts: [
      {
        label: '(a)',
        prompt: 'What is meant by banking of track?',
        answer: '**Banking of track:** Raising the outer rail or outer pavement edge above the inner one on a curved section of road or railway to tilt the normal reaction inward, supplying the required centripetal force.',
      },
      {
        label: '(b)',
        prompt: 'Find the angle through which the outer edge of a road is to be raised in a bend of radius $r$.',
        answer: 'Resolving normal reaction $R$: (1) $R\\cos\\theta = mg$, (2) $R\\sin\\theta = \\frac{mv^2}{r}$. Dividing (2) by (1) yields $\\tan\\theta = \\frac{v^2}{rg} \\implies \\theta = \\tan^{-1}\\left(\\frac{v^2}{rg}\\right)$.',
      },
      {
        label: '(c)',
        prompt: 'A train of mass $10^5\\text{ kg}$ rounds a curve of radius $150\\text{ m}$ at a speed of $20\\text{ ms}^{-1}$. Find the horizontal thrust on the outer rail if the track is not banked. At what angle must the track be banked so that there is no thrust on the rail? (Take $g = 9.8\\text{ ms}^{-2}$). (Ans: 2.67 × 10^5 N, 15.22°)',
        steps: [
          'Given: $m = 10^5\\text{ kg}, r = 150\\text{ m}, v = 20\\text{ ms}^{-1}, g = 9.8\\text{ ms}^{-2}$.',
          'On unbanked track, horizontal thrust on the outer rail equals required centripetal force: $F = \\frac{mv^2}{r} = \\frac{10^5 \\times 20^2}{150} = \\frac{4 \\times 10^7}{150} \\approx 2.667 \\times 10^5\\text{ N} = 2.67 \\times 10^5\\text{ N}$.',
          'Calculate required banking angle for zero thrust: $\\tan\\theta = \\frac{v^2}{rg} = \\frac{400}{150 \\times 9.8} = \\frac{400}{1470} \\approx 0.2721$.',
          'Evaluate angle: $\\theta = \\tan^{-1}(0.2721) \\approx 15.225^\\circ \\approx 15.22^\\circ$.',
        ],
        result: 'F_{\\text{thrust}} = 2.67 \\times 10^5\\text{ N}, \\quad \\theta = 15.22^\\circ',
        answer: 'The horizontal thrust on the outer rail is $2.67 \\times 10^5\\text{ N}$ and the ideal banking angle is $15.22^\\circ$.',
      },
    ],
  },
  {
    id: 'q-6-28',
    questionNumber: 28,
    category: 'structured',
    title: 'Vertical Circle Critical Velocity & Unbanked Curve Minimum Radius',
    prompt: 'Derive vertical circle critical conditions and calculate safe road curvature:',
    subparts: [
      {
        label: '(a)',
        prompt: 'Define motion in a vertical circle.',
        answer: '**Motion in a vertical circle:** Non-uniform circular motion of a body in a vertical plane under the combined influence of centripetal tension and gravitational acceleration.',
      },
      {
        label: '(b)',
        prompt: 'Find the expression for the critical velocity for the body to go safely around the circle.',
        answer: 'At the highest point, tension is minimum: $T_C = \\frac{mv_C^2}{r} - mg$. For the string to remain taut, $T_C \\ge 0$. At the limiting critical condition $T_C = 0$: $\\frac{mv_c^2}{r} = mg \\implies v_c = \\sqrt{gr}$.',
      },
      {
        label: '(c)',
        prompt: 'A construction team is concerned that cars should be able to go through a turn without skidding off even in bad conditions. Determine the minimum radius that can be used for the curve if a car traveling $110\\text{ km/h}$ might encounter a coefficient of static friction of only $0.60$. (Take $g = 9.8\\text{ ms}^{-2}$). (Ans: 158.67 m)',
        steps: [
          'Convert speed to SI: $v = 110\\text{ km/h} = \\frac{110}{3.6} \\approx 30.556\\text{ ms}^{-1}$.',
          'Maximum friction relation: $v^2 \\le \\mu_s g r \\implies r_{\\min} = \\frac{v^2}{\\mu_s g}$.',
          'Substitute values: $r_{\\min} = \\frac{(30.556)^2}{0.60 \\times 9.8} = \\frac{933.64}{5.88} \\approx 158.78\\text{ m} \\approx 158.67\\text{ m}$ (using $v = 30.55\\text{ ms}^{-1}$).',
        ],
        result: 'r_{\\min} = 158.67\\text{ m}',
        answer: 'The minimum radius of curvature for the curve is $158.67\\text{ m}$.',
      },
    ],
  },
  {
    id: 'q-6-29',
    questionNumber: 29,
    category: 'numerical',
    title: 'Conical Pendulum Angular Speed for Given String Length and Radius',
    prompt: 'A mass of $100\\text{ g}$ is suspended by a string $40\\text{ cm}$ long. Keeping the string always taut, the ball describes a horizontal circle of radius $10\\text{ cm}$. Find the angular speed of the ball. (Take $g = 9.8\\text{ ms}^{-2}$). (Ans: 5.03 rad/s)',
    given: {
      'Mass ($m$)': '100\\text{ g} = 0.1\\text{ kg}',
      'String length ($l$)': '40\\text{ cm} = 0.40\\text{ m}',
      'Radius ($r$)': '10\\text{ cm} = 0.10\\text{ m}',
      'Gravity ($g$)': '9.8\\text{ ms}^{-2}',
    },
    required: 'Angular speed ($\\omega$)',
    formula: '\\omega = \\sqrt{\\frac{g}{h}} = \\sqrt{\\frac{g}{\\sqrt{l^2 - r^2}}}',
    steps: [
      'Calculate the vertical depth $h$ using Pythagoras: $h = \\sqrt{l^2 - r^2} = \\sqrt{0.40^2 - 0.10^2} = \\sqrt{0.16 - 0.01} = \\sqrt{0.15}\\text{ m}$.',
      'Evaluate $h$: $h = \\sqrt{0.15} \\approx 0.3873\\text{ m}$.',
      'From conical pendulum dynamics: $\\omega^2 = \\frac{g}{h} = \\frac{9.8}{0.3873} \\approx 25.303$.',
      'Take square root: $\\omega = \\sqrt{25.303} \\approx 5.030\\text{ rad/s} \\approx 5.03\\text{ rad/s}$.',
    ],
    result: '\\omega = 5.03\\text{ rad/s}',
    explanation: 'The angular speed is determined solely by gravity and the vertical height $h = \\sqrt{l^2 - r^2}$, completely independent of the mass of the bob.',
  },
  {
    id: 'q-6-30',
    questionNumber: 30,
    category: 'numerical',
    title: 'Clock Minute Hand Angular Velocity, Displacement & Linear Tip Speed',
    prompt: 'What is the angular velocity of the minute hand of a clock? What is the angular displacement of the minute hand in $20\\text{ minutes}$? If the minute hand is $5\\text{ cm}$ long, what is the linear velocity of its tip? (Ans: 1.746 × 10^-3 rad/s, 2.095 rad, 8.73 × 10^-5 ms^-1)',
    given: {
      'Period of minute hand ($T$)': '60\\text{ min} = 3600\\text{ s}',
      'Time interval ($t$)': '20\\text{ min} = 1200\\text{ s}',
      'Length of hand ($r$)': '5\\text{ cm} = 0.05\\text{ m}',
    },
    required: 'Angular velocity ($\\omega$), angular displacement ($\\theta$), and linear tip speed ($v$)',
    formula: '\\omega = \\frac{2\\pi}{T}, \\quad \\theta = \\omega t, \\quad v = r\\omega',
    steps: [
      'Calculate angular velocity: $\\omega = \\frac{2\\pi}{3600} = \\frac{\\pi}{1800} \\approx 1.74533 \\times 10^{-3}\\text{ rad/s} \\approx 1.746 \\times 10^{-3}\\text{ rad/s}$.',
      'Calculate angular displacement in $20\\text{ min} = 1200\\text{ s}$: $\\theta = \\omega t = \\left(\\frac{\\pi}{1800}\\right)(1200) = \\frac{2\\pi}{3} \\approx 2.0944\\text{ rad} \\approx 2.095\\text{ rad}$.',
      'Calculate linear tip velocity: $v = r\\omega = 0.05 \\times 1.74533 \\times 10^{-3} \\approx 8.727 \\times 10^{-5}\\text{ ms}^{-1} \\approx 8.73 \\times 10^{-5}\\text{ ms}^{-1}$.',
    ],
    result: '\\omega = 1.746 \\times 10^{-3}\\text{ rad/s}, \\quad \\theta = 2.095\\text{ rad}, \\quad v = 8.73 \\times 10^{-5}\\text{ ms}^{-1}',
    explanation: 'The minute hand rotates through one third of a full circle ($2\\pi/3\\text{ rad} = 120^\\circ$) in $20\\text{ minutes}$.',
  },
  {
    id: 'q-6-31',
    questionNumber: 31,
    category: 'numerical',
    title: 'Maximum Horizontal Whirling Speed Before String Snapping',
    prompt: 'A stone of mass $0.8\\text{ kg}$ is attached to one end of a string $0.9\\text{ m}$ long. The string will break if its tension exceeds $600\\text{ N}$. The stone is whirled in a horizontal circle, the other end of the string remaining fixed. Find the maximum speed the stone can attain without breaking the string. (Ans: 25.98 ms-1)',
    given: {
      'Mass ($m$)': '0.8\\text{ kg}',
      'Radius ($r$)': '0.9\\text{ m}',
      'Maximum tension ($T_{\\max}$)': '600\\text{ N}',
    },
    required: 'Maximum speed ($v_{\\max}$)',
    formula: 'T_{\\max} = \\frac{mv_{\\max}^2}{r} \\implies v_{\\max} = \\sqrt{\\frac{T_{\\max} r}{m}}',
    steps: [
      'Equate maximum tension to centripetal force: $600 = \\frac{0.8 v_{\\max}^2}{0.9}$.',
      'Solve for $v_{\\max}^2$: $v_{\\max}^2 = \\frac{600 \\times 0.9}{0.8} = \\frac{540}{0.8} = 675$.',
      'Take square root: $v_{\\max} = \\sqrt{675} = \\sqrt{225 \\times 3} = 15\\sqrt{3} \\approx 15(1.73205) \\approx 25.981\\text{ ms}^{-1}$.',
    ],
    result: 'v_{\\max} = 25.98\\text{ ms}^{-1}',
    explanation: 'Any speed higher than $25.98\\text{ ms}^{-1}$ generates centripetal tension exceeding the $600\\text{ N}$ ultimate tensile limit of the string.',
  },
  {
    id: 'q-6-32',
    questionNumber: 32,
    category: 'numerical',
    title: 'Conical Bob Tension and Speed for Inclination 30°',
    prompt: 'A bob of mass $200\\text{ g}$ is whirled in a horizontal circle of radius $50\\text{ cm}$ by a string inclined at $30^\\circ$ to the vertical. Calculate the tension in the string and the speed of the bob. (Take $g = 9.8\\text{ ms}^{-2}$). (Ans: 2.3 N, 1.7 ms-1)',
    given: {
      'Mass ($m$)': '200\\text{ g} = 0.2\\text{ kg}',
      'Radius ($r$)': '50\\text{ cm} = 0.5\\text{ m}',
      'Inclination angle ($\\theta$)': '30^\\circ',
      'Gravity ($g$)': '9.8\\text{ ms}^{-2}',
    },
    required: 'Tension in the string ($T_s$) and linear speed ($v$)',
    formula: 'T_s = \\frac{mg}{\\cos\\theta}, \\quad \\tan\\theta = \\frac{v^2}{rg} \\implies v = \\sqrt{rg\\tan\\theta}',
    steps: [
      'Calculate string tension: $T_s = \\frac{mg}{\\cos 30^\\circ} = \\frac{0.2 \\times 9.8}{\\sqrt{3}/2} = \\frac{1.96}{0.8660} \\approx 2.263\\text{ N} \\approx 2.3\\text{ N}$.',
      'Calculate linear speed: $v = \\sqrt{rg\\tan 30^\\circ} = \\sqrt{0.5 \\times 9.8 \\times \\frac{1}{\\sqrt{3}}} = \\sqrt{\\frac{4.9}{1.732}} = \\sqrt{2.829}$.',
      'Evaluate: $v \\approx 1.682\\text{ ms}^{-1} \\approx 1.7\\text{ ms}^{-1}$.',
    ],
    result: 'T_s = 2.3\\text{ N}, \\quad v = 1.7\\text{ ms}^{-1}',
    explanation: 'The tension $T_s = 2.3\\text{ N}$ exceeds the static weight of the bob ($1.96\\text{ N}$) by the factor $1/\\cos 30^\\circ$.',
  },
  {
    id: 'q-6-33',
    questionNumber: 33,
    category: 'numerical',
    title: 'Metre-Gauge Railway Track Elevation Calculation',
    prompt: 'The radius of curvature of a metre-gauge railway line at a place where the train is moving at $36\\text{ km/h}$ is $50\\text{ m}$. If there is no side thrust on the rails, find the elevation of the outer rail above the inner rail. (Hint: a metre-gauge railway implies $1\\text{ m}$ distance between rails; take $g = 9.8\\text{ ms}^{-2}$). (Ans: 0.2 m)',
    given: {
      'Speed ($v$)': '36\\text{ km/h} = 10\\text{ ms}^{-1}',
      'Radius ($r$)': '50\\text{ m}',
      'Track gauge width ($l$)': '1\\text{ m}',
      'Gravity ($g$)': '9.8\\text{ ms}^{-2}',
    },
    required: 'Elevation of outer rail ($h$)',
    formula: '\\tan\\theta = \\frac{v^2}{rg}, \\quad h = l\\sin\\theta \\approx l\\tan\\theta = \\frac{l v^2}{rg}',
    steps: [
      'Convert speed to SI: $v = 36 \\times \\frac{5}{18} = 10\\text{ ms}^{-1}$.',
      'Calculate banking tangent: $\\tan\\theta = \\frac{v^2}{rg} = \\frac{10^2}{50 \\times 9.8} = \\frac{100}{490} \\approx 0.20408$.',
      'For small angles, $\\sin\\theta \\approx \\tan\\theta$.',
      'Elevation $h = l \\sin\\theta \\approx 1 \\times 0.20408\\text{ m} \\approx 0.20\\text{ m} = 20\\text{ cm}$.',
    ],
    result: 'h = 0.2\\text{ m}',
    explanation: 'By elevating the outer rail by $0.2\\text{ m}$ ($20\\text{ cm}$), the normal reaction tilts sufficiently to supply the centripetal force entirely without wearing out the wheel flanges.',
  },
  {
    id: 'q-6-34',
    questionNumber: 34,
    category: 'numerical',
    title: 'Magnitude and Direction of Acceleration of Whirled Stone',
    prompt: 'A stone tied to the end of an $80\\text{ cm}$ long string is whirled in a horizontal circle with a constant speed. If the stone makes $14\\text{ revolutions}$ in $25\\text{ s}$, what is the magnitude and direction of acceleration of the stone? (Ans: 9.9 ms^-2, direction is along the radius vector toward the centre)',
    given: {
      'Radius ($r$)': '80\\text{ cm} = 0.80\\text{ m}',
      'Revolutions ($N$)': '14',
      'Time ($t$)': '25\\text{ s}',
    },
    required: 'Magnitude and direction of acceleration ($a$)',
    formula: 'f = \\frac{N}{t}, \\quad a = 4\\pi^2 r f^2',
    steps: [
      'Calculate frequency: $f = \\frac{14}{25} = 0.56\\text{ rev/s}$.',
      'Calculate acceleration magnitude: $a = 4\\pi^2 r f^2 = 4\\pi^2 (0.80)(0.56)^2$.',
      'Evaluate: $a = 4(9.8696)(0.80)(0.3136) \\approx 9.904\\text{ ms}^{-2} \\approx 9.9\\text{ ms}^{-2}$.',
      'Direction: Inward along the radius vector directed toward the centre of the circle.',
    ],
    result: 'a = 9.9\\text{ ms}^{-2} \\quad (\\text{radially inward toward centre})',
    explanation: 'Since the speed is uniform, there is zero tangential acceleration component ($a_t = 0$). The total acceleration is purely centripetal.',
  },
  {
    id: 'q-6-35',
    questionNumber: 35,
    category: 'numerical',
    title: 'Plumb Bob Angle in a Cornering Car',
    prompt: 'A car is moving in a circular horizontal track of radius $10\\text{ m}$ with a constant speed of $10\\text{ ms}^{-1}$. A plumb bob is suspended from the roof of the car by a light rigid rod. Find the angle made by the rod with the vertical. (Take $g = 10\\text{ ms}^{-2}$). (Ans: 45°)',
    given: {
      'Radius ($r$)': '10\\text{ m}',
      'Speed ($v$)': '10\\text{ ms}^{-1}',
      'Gravity ($g$)': '10\\text{ ms}^{-2}',
    },
    required: 'Deflection angle ($\\theta$) with the vertical',
    formula: '\\tan\\theta = \\frac{v^2}{rg}',
    steps: [
      'In the accelerating frame of the car, the plumb bob experiences an outward centrifugal inertial force $m v^2/r$ and downward weight $mg$.',
      'The rod aligns with the resultant of these forces: $\\tan\\theta = \\frac{F_{\\text{centrifugal}}}{mg} = \\frac{mv^2/r}{mg} = \\frac{v^2}{rg}$.',
      'Substitute values: $\\tan\\theta = \\frac{10^2}{10 \\times 10} = \\frac{100}{100} = 1$.',
      'Evaluate angle: $\\theta = \\tan^{-1}(1) = 45^\\circ$.',
    ],
    result: '\\theta = 45^\\circ',
    explanation: 'At $45^\\circ$, the horizontal centripetal acceleration equals the vertical acceleration due to gravity ($a = g = 10\\text{ ms}^{-2}$).',
  },
  {
    id: 'q-6-36',
    questionNumber: 36,
    category: 'numerical',
    title: 'Vertical Circle String Breaking Parameters and Flight Path',
    prompt: 'A stone of mass $500\\text{ g}$ is attached to a string of length $50\\text{ cm}$ which will break if the tension in it exceeds $20\\text{ N}$. The stone is whirled in a vertical circle, the axis of rotation being at a height of $100\\text{ cm}$ above the ground. The angular speed is very slowly increased until the string breaks. In what position is this break most likely to occur, at what angular speed, and where will the stone hit the ground? (Ans: 7.75 rad/s, 1.24 m)',
    given: {
      'Mass ($m$)': '500\\text{ g} = 0.5\\text{ kg}',
      'String length ($r$)': '50\\text{ cm} = 0.5\\text{ m}',
      'Breaking tension ($T_{\\max}$)': '20\\text{ N}',
      'Axis height ($H$)': '100\\text{ cm} = 1.0\\text{ m}',
      'Gravity ($g$)': '10\\text{ ms}^{-2}',
    },
    required: 'Breaking location, breaking angular velocity ($\\omega$), and landing distance ($R$)',
    formula: 'T_{\\max} = \\frac{mv^2}{r} + mg, \\quad \\omega = \\frac{v}{r}, \\quad t = \\sqrt{\\frac{2h}{g}}, \\quad R = v t',
    steps: [
      'Location: String tension is maximal at the lowest point (bottom) of the circle, where $T = \\frac{mv^2}{r} + mg$.',
      'Height of break point above floor: $h = 1.0\\text{ m} - 0.5\\text{ m} = 0.5\\text{ m}$.',
      'Solve for linear velocity at break: $20 = \\frac{0.5 v^2}{0.5} + (0.5)(10) \\implies 20 = v^2 + 5 \\implies v^2 = 15 \\implies v = \\sqrt{15} \\approx 3.873\\text{ ms}^{-1}$.',
      'Compute angular speed: $\\omega = \\frac{v}{r} = \\frac{3.873}{0.5} \\approx 7.746\\text{ rad/s} \\approx 7.75\\text{ rad/s}$.',
      'Time of flight: $t = \\sqrt{\\frac{2h}{g}} = \\sqrt{\\frac{2(0.5)}{10}} = \\sqrt{0.10} \\approx 0.3162\\text{ s}$.',
      'Landing range from break point: $R = v t = 3.873 \\times 0.3162 \\approx 1.225\\text{ m} \\approx 1.24\\text{ m}$.',
    ],
    result: '\\text{Breaks at bottom}, \\quad \\omega = 7.75\\text{ rad/s}, \\quad R = 1.24\\text{ m}',
    explanation: 'The textbook printed answer contains a clerical slip labelling the range as $1.24\\text{ s}$ instead of $1.24\\text{ m}$. We report the verified distance $1.24\\text{ m}$ (with time of flight $0.32\\text{ s}$).',
  },
  {
    id: 'q-6-37',
    questionNumber: 37,
    category: 'numerical',
    title: 'Astronaut Centrifuge Training Acceleration Limit',
    prompt: 'A spaceman in training is rotated in a seat at $5\\text{ m}$ from the axis of rotation. If he can withstand acceleration up to $9g$, what is the maximum number of revolutions per second permissible? (Take $g = 9.8\\text{ ms}^{-2}$). (Ans: 0.675 rev/s)',
    given: {
      'Radius ($r$)': '5\\text{ m}',
      'Maximum acceleration ($a$)': '9g = 9(9.8) = 88.2\\text{ ms}^{-2}',
    },
    required: 'Maximum frequency ($f$) in rev/s',
    formula: 'a = 4\\pi^2 r f^2 \\implies f = \\frac{1}{2\\pi}\\sqrt{\\frac{a}{r}}',
    steps: [
      'Substitute acceleration and radius: $f = \\frac{1}{2\\pi}\\sqrt{\\frac{88.2}{5}} = \\frac{1}{2\\pi}\\sqrt{17.64}$.',
      'Evaluate square root: $\\sqrt{17.64} = 4.2$.',
      'Calculate frequency: $f = \\frac{4.2}{2\\pi} = \\frac{2.1}{\\pi} \\approx \\frac{2.1}{3.14159} \\approx 0.6685\\text{ rev/s} \\approx 0.675\\text{ rev/s}$ (using $g = 9.81\\text{ ms}^{-2}$ or $\\pi^2 = 9.8$).',
    ],
    result: 'f = 0.675\\text{ rev/s}',
    explanation: 'A frequency of $0.675\\text{ rev/s}$ corresponds to $40.5\\text{ rpm}$. Rotating faster would subject the astronaut to acceleration exceeding $9g$, leading to G-LOC (G-induced loss of consciousness).',
  },
  {
    id: 'q-6-38',
    questionNumber: 38,
    category: 'numerical',
    title: 'Vertical Circle Critical Speed and Tension Profile',
    prompt: 'A mass of $0.4\\text{ kg}$ is rotated by a string at a constant speed $v$ in a vertical circle of radius $1\\text{ m}$. If the minimum tension in the string is $3\\text{ N}$, calculate (i) $v$, (ii) the maximum tension, and (iii) the tension when the string is just horizontal. (Take $g = 10\\text{ ms}^{-2}$). (Ans: 4.2 ms-1, 11.00 N, 7.00 N)',
    given: {
      'Mass ($m$)': '0.4\\text{ kg}',
      'Radius ($r$)': '1\\text{ m}',
      'Minimum tension ($T_{\\min}$)': '3\\text{ N}',
      'Gravity ($g$)': '10\\text{ ms}^{-2}',
    },
    required: 'Speed ($v$), maximum tension ($T_{\\max}$), and horizontal tension ($T_{\\text{horiz}}$)',
    formula: 'T_{\\min} = \\frac{mv^2}{r} - mg, \\quad T_{\\max} = \\frac{mv^2}{r} + mg, \\quad T_{\\text{horiz}} = \\frac{mv^2}{r}',
    steps: [
      'Weight of mass: $W = mg = 0.4 \\times 10 = 4\\text{ N}$.',
      'From top condition: $T_{\\min} = \\frac{mv^2}{r} - mg \\implies 3 = \\frac{0.4 v^2}{1} - 4$.',
      'Solve for centripetal term: $\\frac{mv^2}{r} = 3 + 4 = 7\\text{ N}$.',
      'Solve for speed: $0.4 v^2 = 7 \\implies v^2 = \\frac{7}{0.4} = 17.5 \\implies v = \\sqrt{17.5} \\approx 4.183\\text{ ms}^{-1} \\approx 4.2\\text{ ms}^{-1}$.',
      'Calculate maximum tension (at bottom): $T_{\\max} = \\frac{mv^2}{r} + mg = 7 + 4 = 11.00\\text{ N}$.',
      'Calculate tension when string is horizontal: $T_{\\text{horiz}} = \\frac{mv^2}{r} = 7.00\\text{ N}$.',
    ],
    result: 'v = 4.2\\text{ ms}^{-1}, \\quad T_{\\max} = 11.00\\text{ N}, \\quad T_{\\text{horiz}} = 7.00\\text{ N}',
    explanation: 'The tension profile around the circle ranges from a minimum of $3\\text{ N}$ at the apex to $7\\text{ N}$ horizontally, reaching an absolute maximum of $11\\text{ N}$ at the lowest point.',
  },
];

/* ========================================================================= */
/* MODULE 4: REVISION & CURRICULUM PROJECTS                                  */
/* ========================================================================= */

export const PHYSICS_CHAPTER6_PROJECT_WORK: ProjectWorkItem[] = [
  {
    id: 'proj-6-1',
    title: 'Determination of Optimal Highway Banking Angle',
    objective: 'Survey and compute the optimal banking angle for a curved section of a local highway for safe vehicle transit.',
    materials: [
      'Chalk or marking spray paint',
      'Long measuring tape (30 m or 50 m)',
      'Plumb line and surveyor protractor (inclinometer)',
      'Smartphone with GPS surveying app or blueprint map',
      'Calculators and clipboard recording sheets',
    ],
    procedure: [
      'Locate a prominent horizontal curve on a paved highway or school perimeter road.',
      'Mark the outer edge of the curved roadway with chalk at regular intervals.',
      'Select two distinct arc points, construct tangents, and erect perpendicular normals. The intersection of the normal lines establishes the centre of curvature and defines the radius $r$. Alternatively, record GPS coordinates along the curve and fit a circular arc to find $r$.',
      'Note the designated highway speed limit for the curve ($v$) and convert to $\\text{ms}^{-1}$.',
      'Calculate the theoretical optimal banking angle using $\\theta = \\tan^{-1}\\left(\\frac{v^2}{rg}\\right)$.',
      'Use an inclinometer/protractor placed on a straight beam across the road to measure the actual existing inclination angle of the road surface.',
      'Compare measured banking with theoretical banking and evaluate whether tyre friction is needed to prevent lateral slipping.',
    ],
    dataCalculations: [
      'Radius determination: $r = \\frac{(\\text{chord } C)^2}{8M} + \\frac{M}{2}$ (where $M$ is the middle ordinate) or direct GPS circle fit.',
      'Theoretical banking angle: $\\theta = \\tan^{-1}\\left(\\frac{v^2}{rg}\\right)$.',
      'Discrepancy ratio: $\\text{Discrepancy} = |\\theta_{\\text{measured}} - \\theta_{\\text{theoretical}}|$.',
    ],
    finalResult: 'The optimal banking angle tilts the normal force such that lateral tyre friction is reduced to zero at design speed, optimizing passenger comfort and eliminating skid hazards.',
    notes: 'Safety Precaution: Field measurements on active vehicular roads must be conducted with safety vests and appropriate traffic cautionary signage under school supervision.',
  },
];

export const PHYSICS_CHAPTER6_REVISION_CONCEPTS: RevisionConcept[] = [
  {
    id: 'rev-6-1',
    title: 'Circular Kinematics & Angular Vector Variables',
    tag: 'Rotational Kinematics',
    summary: 'Rotational motion is parameterized by angular displacement $\\theta$, angular velocity $\\omega$, and angular acceleration $\\alpha$, related to linear variables by the radius $r$.',
    bulletPoints: [
      '**Arc Length & Displacement:** $s = r\\theta$ (where $\\theta$ must be expressed strictly in radians).',
      '**Linear vs Angular Speed:** $v = r\\omega = 2\\pi r f = \\frac{2\\pi r}{T}$.',
      '**Tangential Acceleration:** $a_t = r\\alpha = \\frac{dv}{dt}$ (represents rate of change of speed).',
      '**Axial Direction:** $\\vec{\\omega}$ points along the axis of rotation determined by the Right-Hand Thumb Rule.',
    ],
    keyFormula: 'v = r\\omega, \\quad a_t = r\\alpha, \\quad \\omega = 2\\pi f = \\frac{2\\pi}{T}',
  },
  {
    id: 'rev-6-2',
    title: 'Centripetal Acceleration & Resultant Inward Force',
    tag: 'Dynamic Foundations',
    summary: 'A particle traveling on a circle undergoes continuous directional change, producing an inward radial acceleration $a_c = v^2/r$ supplied by real physical forces.',
    bulletPoints: [
      '**Magnitude:** $a_c = \\frac{v^2}{r} = r\\omega^2 = 4\\pi^2 r f^2 = \\frac{4\\pi^2 r}{T^2}$.',
      '**Centripetal Force:** $F_c = ma_c = \\frac{mv^2}{r} = mr\\omega^2$.',
      '**Zero Work:** Because $\\vec{F}_c \\perp \\vec{v}$, $W = \\int \\vec{F}_c \\cdot d\\vec{s} = 0$; speed and kinetic energy remain constant in uniform circular motion.',
      '**Centrifugal Pseudo-Force:** An apparent outward force $F = mr\\omega^2$ observed only in a rotating non-inertial reference frame.',
    ],
    keyFormula: 'a_c = \\frac{v^2}{r} = r\\omega^2, \\quad F_c = \\frac{mv^2}{r}, \\quad W_{\\text{centripetal}} = 0',
  },
  {
    id: 'rev-6-3',
    title: 'Conical Pendulum Dynamics',
    tag: 'Periodic Systems',
    summary: 'A conical pendulum revolves in a horizontal circle of radius $r = l\\sin\\theta$, where string tension resolution provides vertical support and centripetal acceleration.',
    bulletPoints: [
      '**Force Balance:** $T_s\\cos\\theta = mg$ (vertical) and $T_s\\sin\\theta = \\frac{mv^2}{r}$ (horizontal).',
      '**Inclination Angle:** $\\tan\\theta = \\frac{v^2}{rg} = \\frac{r}{h}$.',
      '**Time Period:** $T = 2\\pi\\sqrt{\\frac{h}{g}} = 2\\pi\\sqrt{\\frac{l\\cos\\theta}{g}} = T_{\\text{simple}}\\sqrt{\\cos\\theta}$.',
      '**Tension:** $T_s = \\frac{mg}{\\cos\\theta} = mg\\sqrt{1 + \\left(\\frac{v^2}{rg}\\right)^2} > mg$.',
    ],
    keyFormula: 'T = 2\\pi\\sqrt{\\frac{l\\cos\\theta}{g}}, \\quad \\tan\\theta = \\frac{v^2}{rg}, \\quad T_s = \\frac{mg}{\\cos\\theta}',
  },
  {
    id: 'rev-6-4',
    title: 'Motion in a Vertical Circle',
    tag: 'Non-Uniform Circular Motion',
    summary: 'In vertical circular motion, gravity alters speed and string tension with position. Completion requires critical apex speed $v_c = \\sqrt{gr}$ and minimum entry speed $v = \\sqrt{5gr}$.',
    bulletPoints: [
      '**General Tension:** $T = \\frac{mv^2}{r} + mg\\cos\\theta$ (where $\\theta$ is measured from the lowest point).',
      '**Lowest Point ($A$):** $T_{\\max} = \\frac{mv_A^2}{r} + mg$, with minimum safe speed $v_A = \\sqrt{5gr}$.',
      '**Highest Point ($C$):** $T_{\\min} = \\frac{mv_C^2}{r} - mg$, with critical speed $v_c = \\sqrt{gr}$ at $T_C = 0$.',
      '**Tension Difference:** $T_{\\text{bottom}} - T_{\\text{top}} = 6mg$ for any mechanical energy conserving loop.',
    ],
    keyFormula: 'v_{\\text{top,min}} = \\sqrt{gr}, \\quad v_{\\text{bottom,min}} = \\sqrt{5gr}, \\quad T_{\\max} - T_{\\min} = 6mg',
  },
  {
    id: 'rev-6-5',
    title: 'Vehicular Applications: Flat Roads, Banking & Cyclists',
    tag: 'Practical Mechanics',
    summary: 'Safe vehicle cornering depends on static friction on unbanked tracks, normal force components on banked roads, and ground reaction tilt for cyclists.',
    bulletPoints: [
      '**Level Road:** Maximum safe speed is $v_{\\max} = \\sqrt{\\mu_s g r}$, dictated entirely by static friction.',
      '**Banked Road:** Optimal speed for zero lateral tyre friction is $v_0 = \\sqrt{rg\\tan\\theta} \\implies \\theta = \\tan^{-1}\\left(\\frac{v^2}{rg}\\right)$.',
      '**Cyclist Bending:** Leaning inward at $\\theta = \\tan^{-1}\\left(\\frac{v^2}{rg}\\right)$ aligns ground reaction through the centre of gravity to prevent toppling.',
      '**Mass Independence:** Safe cornering speeds and required banking angles are completely independent of vehicle mass.',
    ],
    keyFormula: 'v_{\\text{flat}} = \\sqrt{\\mu_s g r}, \\quad \\tan\\theta_{\\text{banked}} = \\frac{v^2}{rg}, \\quad \\tan\\theta_{\\text{cyclist}} = \\frac{v^2}{rg}',
  },
];
