import { AssignmentItem } from '../types';

/**
 * Grade 12 Science Stream Comprehensive Curriculum Assignments
 * All multi-part subquestions contain 100% complete step-by-step verified solutions and working notes.
 */
export const GRADE12_SCIENCE_ASSIGNMENTS: AssignmentItem[] = [
  // =========================================================================
  // 1. PHYSICS - Periodic Motion & Thermodynamics Problem Set
  // =========================================================================
  {
    id: 'asg-g12-phy-shm-thermo-01',
    subjectId: 'g12-sci-physics',
    chapterId: 'g12-phy-c02',
    grade: '12',
    stream: 'science',
    assignmentNumber: 2,
    title: 'Assignment Set 2: Periodic Motion, Oscillations & Thermodynamic Engines',
    instructions:
      'Attempt all four multi-part questions showing full algebraic derivations, intermediate mathematical steps, indicator diagrams, and final numerical values with proper SI units.',
    totalMarks: 20,
    suggestedDurationMinutes: 60,
    subQuestions: [
      {
        number: '1.a',
        marks: 5,
        question:
          'Derive the differential equation of Simple Harmonic Motion (SHM). Hence, show that the acceleration of a simple pendulum is directly proportional to its displacement for small angular amplitudes, and calculate the length of a seconds pendulum on the surface of the Earth where $g = 9.8\\text{ m/s}^2$.',
        fullSolution: `**Part 1: Differential Equation of SHM:**
Let a particle of mass $m$ experience a linear restoring force proportional to displacement: $F = -k y$.
From Newton's second law ($F = m \\frac{d^2y}{dt^2}$):
$$m \\frac{d^2y}{dt^2} + k y = 0 \\implies \\frac{d^2y}{dt^2} + \\left(\\frac{k}{m}\\right) y = 0$$
Setting $\\omega^2 = \\frac{k}{m}$:
$$\\frac{d^2y}{dt^2} + \\omega^2 y = 0$$

**Part 2: Simple Pendulum Acceleration:**
For a simple pendulum of mass $m$ and length $l$ at small displacement $\\theta$:
The tangential restoring force is $F = -mg \\sin\\theta \\approx -mg \\left(\\frac{y}{l}\\right)$.
$$m a = -mg \\left(\\frac{y}{l}\\right) \\implies a = -\\left(\\frac{g}{l}\\right) y$$
Since $g$ and $l$ are constants, $a \\propto -y$. The acceleration is directly proportional to displacement and directed towards the mean position.

**Part 3: Length of a Seconds Pendulum:**
A seconds pendulum has a time period of exactly $T = 2\\text{ s}$.
$$T = 2\\pi \\sqrt{\\frac{l}{g}} \\implies 2 = 2\\pi \\sqrt{\\frac{l}{9.8}} \\implies 1 = \\pi \\sqrt{\\frac{l}{9.8}}$$
$$\\sqrt{\\frac{l}{9.8}} = \\frac{1}{\\pi} \\implies \\frac{l}{9.8} = \\frac{1}{\\pi^2} \\implies l = \\frac{9.8}{(3.1416)^2} = \\frac{9.8}{9.8696} \\approx 0.993\\text{ m} = 99.3\\text{ cm}$$`,
        workingNotes: [
          'Accurate SHM differential equation derivation (2 marks)',
          'Proof that simple pendulum acceleration a ∝ -y (1.5 marks)',
          'Accurate calculation of seconds pendulum length l = 0.993 m (1.5 marks)',
        ],
      },
      {
        number: '1.b',
        marks: 5,
        question:
          'State the First Law of Thermodynamics. Differentiate between isothermal and adiabatic processes, and derive the relation between pressure and volume ($PV^\\gamma = \\text{constant}$) for an ideal gas undergoing a reversible adiabatic transformation.',
        fullSolution: `**Part 1: Statement:**
The First Law states that heat supplied to a system ($dQ$) is equal to the increase in its internal energy ($dU$) plus the external work done by the system ($dW$): $dQ = dU + P\\,dV$.

**Part 2: Isothermal vs Adiabatic:**
- *Isothermal:* Temperature remains strictly constant ($dT = 0 \\implies dU = 0$). The container walls must be perfectly conducting, and the process must occur extremely slowly. Governed by $PV = \\text{constant}$.
- *Adiabatic:* No heat exchange occurs ($dQ = 0$). The container walls must be perfectly insulating, and the process occurs rapidly. Governed by $PV^\\gamma = \\text{constant}$.

**Part 3: Derivation of $PV^\\gamma = \\text{constant}$:**
For an adiabatic process, $dQ = 0 \\implies dU = -P\\,dV$.
For 1 mole of an ideal gas, $dU = C_v dT$:
$$C_v dT + P\\,dV = 0 \\quad \\text{--- (1)}$$
From the ideal gas equation $PV = RT$, differentiating both sides gives:
$$P\\,dV + V\\,dP = R\\,dT = (C_p - C_v) dT \\implies dT = \\frac{P\\,dV + V\\,dP}{C_p - C_v}$$
Substituting $dT$ into equation (1):
$$C_v \\left( \\frac{P\\,dV + V\\,dP}{C_p - C_v} \\right) + P\\,dV = 0 \\implies C_v (P\\,dV + V\\,dP) + (C_p - C_v) P\\,dV = 0$$
$$C_p P\\,dV + C_v V\\,dP = 0$$
Dividing throughout by $C_v P V$ and using $\\gamma = C_p / C_v$:
$$\\gamma \\frac{dV}{V} + \\frac{dP}{P} = 0$$
Integrating both sides:
$$\\ln P + \\gamma \\ln V = \\text{constant} \\implies P V^\\gamma = \\text{constant}$$`,
        workingNotes: [
          'Statement of First Law and physical definitions (1 mark)',
          'Comparison of isothermal vs adiabatic processes (1 mark)',
          'Complete algebraic steps leading to γ (dV/V) + dP/P = 0 (2 marks)',
          'Integration yielding PV^γ = constant (1 mark)',
        ],
      },
      {
        number: '1.c',
        marks: 5,
        question:
          'A heat engine operates on a reversible Carnot cycle between temperatures $400\\text{ K}$ and $300\\text{ K}$. It absorbs $2000\\text{ J}$ of heat energy from the high-temperature reservoir per cycle. Calculate: (i) the thermal efficiency of the engine, (ii) the mechanical work output delivered per cycle, and (iii) the heat energy rejected to the low-temperature sink per cycle.',
        fullSolution: `**Given Data:**
- Source temperature $T_1 = 400\\text{ K}$
- Sink temperature $T_2 = 300\\text{ K}$
- Heat absorbed $Q_1 = 2000\\text{ J}$

**Step 1: Calculate Thermal Efficiency ($\\eta$):**
$$\\eta = 1 - \\frac{T_2}{T_1} = 1 - \\frac{300}{400} = 1 - 0.75 = 0.25 = 25\\%$$

**Step 2: Calculate Work Output ($W$):**
By definition of efficiency, $\\eta = \\frac{W}{Q_1}$:
$$W = \\eta \\times Q_1 = 0.25 \\times 2000\\text{ J} = 500\\text{ J}$$

**Step 3: Calculate Heat Rejected ($Q_2$):**
From conservation of energy, $W = Q_1 - Q_2$:
$$Q_2 = Q_1 - W = 2000 - 500 = 1500\\text{ J}$$
*(Verification: $\\frac{Q_2}{Q_1} = \\frac{1500}{2000} = 0.75$, which equals $\\frac{T_2}{T_1} = \\frac{300}{400} = 0.75$. Perfectly verified!)*`,
        workingNotes: [
          'Efficiency formula and calculation (η = 25%) (2 marks)',
          'Mechanical work calculation (W = 500 J) (1.5 marks)',
          'Heat rejection calculation (Q2 = 1500 J) (1.5 marks)',
        ],
      },
      {
        number: '1.d',
        marks: 5,
        question:
          'A mass of $1.5\\text{ kg}$ is suspended from a vertical helical spring, causing it to stretch by $0.06\\text{ m}$ under static equilibrium. If the mass is pulled down an additional $0.04\\text{ m}$ and released, calculate: (i) the spring constant $k$, (ii) the period of vertical oscillation, and (iii) the maximum velocity of the mass. (Take $g = 9.8\\text{ m/s}^2$)',
        fullSolution: `**Given Data:**
- Suspended mass $m = 1.5\\text{ kg}$
- Static elongation $e = 0.06\\text{ m}$
- Amplitude $A = 0.04\\text{ m}$
- $g = 9.8\\text{ m/s}^2$

**Step 1: Calculate Spring Constant ($k$):**
In static equilibrium, restoring spring force equals gravitational weight:
$$k e = m g \\implies k = \\frac{m g}{e} = \\frac{1.5 \\times 9.8}{0.06} = \\frac{14.7}{0.06} = 245\\text{ N/m}$$

**Step 2: Calculate Time Period ($T$):**
$$T = 2\\pi \\sqrt{\\frac{m}{k}} = 2\\pi \\sqrt{\\frac{1.5}{245}} = 2 \\times 3.1416 \\times \\sqrt{0.006122} = 6.2832 \\times 0.07824 \\approx 0.492\\text{ s}$$
*(Alternative using static stretch: $T = 2\\pi\\sqrt{e/g} = 2\\pi\\sqrt{0.06/9.8} = 2\\pi\\sqrt{0.006122} \\approx 0.492\\text{ s}$. Identical!)*

**Step 3: Calculate Maximum Velocity ($v_{\\max}$):**
Angular frequency $\\omega = \\frac{2\\pi}{T} = \\sqrt{\\frac{k}{m}} = \\sqrt{\\frac{245}{1.5}} = \\sqrt{163.33} \\approx 12.78\\text{ rad/s}$.
$$v_{\\max} = A \\omega = 0.04 \\times 12.78 = 0.511\\text{ m/s}$$`,
        workingNotes: [
          'Spring constant calculation (k = 245 N/m) (1.5 marks)',
          'Time period calculation (T = 0.492 s) (2 marks)',
          'Maximum velocity calculation (v_max = 0.511 m/s) (1.5 marks)',
        ],
      },
    ],
    sourceReferences: [
      {
        name: 'CDC Grade 12 Physics Spec Grid',
        url: 'http://lib.moecdc.gov.np/',
        retrievedAt: '2026-10-23',
        license: 'public_curriculum',
      },
    ],
    status: 'verified',
    createdAt: '2026-10-23',
  },

  // =========================================================================
  // 2. MATHEMATICS - Calculus & Computational Methods Set
  // =========================================================================
  {
    id: 'asg-g12-mat-calc-comp-01',
    subjectId: 'g12-sci-math',
    chapterId: 'g12-mat-c12',
    grade: '12',
    stream: 'science',
    assignmentNumber: 1,
    title: 'Assignment Set 1: Advanced Integration Techniques, Differential Equations & Computational Methods',
    instructions:
      'Solve all four comprehensive problems showing complete mathematical steps, standard substitution forms, integrating factors, and simplex tableaus.',
    totalMarks: 20,
    suggestedDurationMinutes: 60,
    subQuestions: [
      {
        number: '1.a',
        marks: 5,
        question: 'Evaluate the algebraic integral:\n$$\\int \\frac{3x + 2}{x^2 + 4x + 13}\\,dx$$',
        fullSolution: `**Step 1: Express Numerator in terms of Derivative of Denominator:**
Let denominator be $D(x) = x^2 + 4x + 13$. Its derivative is $D'(x) = 2x + 4$.
Express numerator as:
$$3x + 2 = A(2x + 4) + B = 2Ax + (4A + B)$$
Comparing coefficients of $x$ and constants:
- $2A = 3 \\implies A = \\frac{3}{2}$
- $4A + B = 2 \\implies 4\\left(\\frac{3}{2}\\right) + B = 2 \\implies 6 + B = 2 \\implies B = -4$

**Step 2: Split the Integral into Two Parts:**
$$\\int \\frac{3x + 2}{x^2 + 4x + 13}\\,dx = \\frac{3}{2} \\int \\frac{2x + 4}{x^2 + 4x + 13}\\,dx - 4 \\int \\frac{dx}{x^2 + 4x + 13}$$

**Step 3: Evaluate First Integral ($I_1$):**
$$I_1 = \\frac{3}{2} \\int \\frac{D'(x)}{D(x)}\\,dx = \\frac{3}{2} \\ln|x^2 + 4x + 13|$$

**Step 4: Evaluate Second Integral ($I_2$):**
Complete the square of denominator:
$$x^2 + 4x + 13 = (x + 2)^2 - 4 + 13 = (x + 2)^2 + 9 = (x + 2)^2 + 3^2$$
$$I_2 = 4 \\int \\frac{dx}{(x + 2)^2 + 3^2} = 4 \\times \\frac{1}{3} \\arctan\\left(\\frac{x + 2}{3}\\right) = \\frac{4}{3} \\arctan\\left(\\frac{x + 2}{3}\\right)$$

**Step 5: Combine Results:**
$$I = \\frac{3}{2} \\ln(x^2 + 4x + 13) - \\frac{4}{3} \\arctan\\left(\\frac{x + 2}{3}\\right) + C$$`,
        workingNotes: [
          'Splitting numerator into A(2x+4) + B with A=3/2, B=-4 (2 marks)',
          'Evaluating logarithmic integral I1 (1 mark)',
          'Completing square and arctan evaluation I2 (1.5 marks)',
          'Correct final combined solution with constant of integration C (0.5 marks)',
        ],
      },
      {
        number: '1.b',
        marks: 5,
        question: 'Solve the first-order linear differential equation:\n$$\\frac{dy}{dx} + y \\cot x = 2 \\cos x$$',
        fullSolution: `**Step 1: Identify Standard Form:**
The equation is already in standard form $\\frac{dy}{dx} + P(x) y = Q(x)$, where:
$$P(x) = \\cot x, \\quad Q(x) = 2 \\cos x$$

**Step 2: Determine Integrating Factor (IF):**
$$\\text{IF} = e^{\\int P(x)\\,dx} = e^{\\int \\cot x\\,dx} = e^{\\ln|\\sin x|} = \\sin x$$

**Step 3: Apply the General Solution Formula:**
$$y \\cdot (\\text{IF}) = \\int Q(x) \\cdot (\\text{IF})\\,dx + C$$
$$y \\sin x = \\int (2 \\cos x) (\\sin x)\\,dx + C$$
Using trigonometric identity $2 \\sin x \\cos x = \\sin 2x$:
$$y \\sin x = \\int \\sin 2x\\,dx + C = -\\frac{\\cos 2x}{2} + C$$

**Step 4: Explicit Expression for y:**
Dividing both sides by $\\sin x$:
$$y = -\\frac{\\cos 2x}{2 \\sin x} + C \\csc x$$
*(Alternative form using $\\int 2\\sin x\\cos x\\,dx = \\sin^2 x + C_1$: $y \\sin x = \\sin^2 x + C_1 \\implies y = \\sin x + C_1 \\csc x$. Both are mathematically equivalent!)*`,
        workingNotes: [
          'Correct identification of P(x) and Q(x) (1 mark)',
          'Accurate derivation of integrating factor IF = sin x (1.5 marks)',
          'Integration of 2 sin x cos x (1.5 marks)',
          'Final general solution with arbitrary constant C (1 mark)',
        ],
      },
      {
        number: '1.c',
        marks: 5,
        question:
          'Solve the following system of linear equations using Gauss Elimination with partial pivoting:\n$$2x + y + z = 10$$\n$$x + 4y + 9z = 16$$\n$$3x + 2y + 3z = 18$$',
        fullSolution: `**Step 1: Form the Augmented Matrix [A | B]:**
$$\\begin{bmatrix} 2 & 1 & 1 & | & 10 \\\\ 1 & 4 & 9 & | & 16 \\\\ 3 & 2 & 3 & | & 18 \\end{bmatrix}$$

**Step 2: Partial Pivoting for Column 1:**
The largest absolute entry in column 1 is $3$ in row 3. Swap Row 1 and Row 3 ($R_1 \\leftrightarrow R_3$):
$$\\begin{bmatrix} 3 & 2 & 3 & | & 18 \\\\ 1 & 4 & 9 & | & 16 \\\\ 2 & 1 & 1 & | & 10 \\end{bmatrix}$$

**Step 3: Eliminate x from Rows 2 and 3:**
- $R_2 \\to R_2 - \\frac{1}{3} R_1$: $[1 - 1, 4 - 2/3, 9 - 1, | , 16 - 6] = [0, 10/3, 8, | , 10]$
- $R_3 \\to R_3 - \\frac{2}{3} R_1$: $[2 - 2, 1 - 4/3, 1 - 2, | , 10 - 12] = [0, -1/3, -1, | , -2]$

Matrix:
$$\\begin{bmatrix} 3 & 2 & 3 & | & 18 \\\\ 0 & 10/3 & 8 & | & 10 \\\\ 0 & -1/3 & -1 & | & -2 \\end{bmatrix}$$

**Step 4: Eliminate y from Row 3:**
Multiply Row 2 by $3/10$: $[0, 1, 2.4, | , 3]$.
- $R_3 \\to R_3 + \\frac{1}{3} [0, 1, 2.4, | , 3] = [0, 0, -1 + 0.8, | , -2 + 1] = [0, 0, -0.2, | , -1]$
$$-0.2 z = -1 \\implies z = \\frac{-1}{-0.2} = 5$$

**Step 5: Back-Substitution:**
From Row 2: $\\frac{10}{3} y + 8(5) = 10 \\implies \\frac{10}{3} y = 10 - 40 = -30 \\implies y = -9$.
From Row 1: $3x + 2(-9) + 3(5) = 18 \\implies 3x - 18 + 15 = 18 \\implies 3x - 3 = 18 \\implies 3x = 21 \\implies x = 7$.

*(Check: $2(7) + (-9) + 5 = 14 - 9 + 5 = 10$. Consistent!)*`,
        workingNotes: [
          'Initial augmented matrix and partial pivoting swap R1 ↔ R3 (1.5 marks)',
          'Upper triangular row operations (1.5 marks)',
          'Back-substitution yielding z = 5, y = -9, x = 7 (2 marks)',
        ],
      },
      {
        number: '1.d',
        marks: 5,
        question:
          'A factory manufactures two products, $A$ and $B$. Each unit of product $A$ requires $2\\text{ hours}$ of machining and $1\\text{ hour}$ of finishing, yielding a profit of NPR 50. Each unit of product $B$ requires $1\\text{ hour}$ of machining and $2\\text{ hours}$ of finishing, yielding a profit of NPR 40. Available capacity per week is $100\\text{ hours}$ of machining and $80\\text{ hours}$ of finishing. Formulate the standard Linear Programming problem and solve it graphically to maximize total weekly profit.',
        fullSolution: `**Step 1: Formulation:**
Let $x_1$ = units of product A and $x_2$ = units of product B.
Objective: Maximize $Z = 50 x_1 + 40 x_2$
Subject to:
$$2x_1 + x_2 \\le 100 \\quad \\text{(Machining constraint)}$$
$$x_1 + 2x_2 \\le 80 \\quad \\text{(Finishing constraint)}$$
$$x_1, x_2 \\ge 0 \\quad \\text{(Non-negativity)}$$

**Step 2: Determine Corner Points of Feasible Region:**
1. Boundary line 1: $2x_1 + x_2 = 100$: Points $(0, 100)$ and $(50, 0)$.
2. Boundary line 2: $x_1 + 2x_2 = 80$: Points $(0, 40)$ and $(80, 0)$.
3. Intersection of lines:
   Multiply line 2 by 2: $2x_1 + 4x_2 = 160$.
   Subtract line 1: $3x_2 = 60 \\implies x_2 = 20$.
   Substitute into line 1: $2x_1 + 20 = 100 \\implies 2x_1 = 80 \\implies x_1 = 40$.
   Intersection point: $C(40, 20)$.

**Step 3: Evaluate Profit at Corner Points:**
- Point $O(0, 0)$: $Z = 50(0) + 40(0) = 0$
- Point $A(50, 0)$: $Z = 50(50) + 40(0) = \\text{NPR } 2,500$
- Point $B(0, 40)$: $Z = 50(0) + 40(40) = \\text{NPR } 1,600$
- Point $C(40, 20)$: $Z = 50(40) + 40(20) = 2000 + 800 = \\text{NPR } 2,800$ (Maximum!)

**Conclusion:** The factory should produce 40 units of product A and 20 units of product B per week to achieve maximum profit of NPR 2,800.`,
        workingNotes: [
          'Accurate LPP algebraic mathematical formulation (1.5 marks)',
          'Boundary lines and corner points calculation including intersection C(40, 20) (1.5 marks)',
          'Corner point evaluation and maximum profit determination (NPR 2,800) (2 marks)',
        ],
      },
    ],
    sourceReferences: [
      {
        name: 'CDC Grade 12 Math Spec Grid',
        url: 'http://lib.moecdc.gov.np/',
        retrievedAt: '2026-10-23',
        license: 'public_curriculum',
      },
    ],
    status: 'verified',
    createdAt: '2026-10-23',
  },
];
