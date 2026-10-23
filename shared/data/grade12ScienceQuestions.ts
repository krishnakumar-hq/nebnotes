import { SolvedQuestion } from '../types';

/**
 * Grade 12 Science Stream Solved Questions Library
 * Complete worked solutions conforming to NCF 2076 & NEB Specification Grids.
 * Covers Physics, Mathematics, Chemistry, Biology, and Computer Science.
 */
export const GRADE12_SCIENCE_QUESTIONS: SolvedQuestion[] = [
  // =========================================================================
  // 1. PHYSICS - Periodic Motion & SHM (g12-phy-c02)
  // =========================================================================
  {
    id: 'q-g12-phy-shm-01',
    chapterId: 'g12-phy-c02',
    subjectId: 'g12-sci-physics',
    grade: '12',
    stream: 'science',
    type: 'numerical',
    questionText:
      'A particle of mass $0.2\\text{ kg}$ executes simple harmonic motion with an amplitude of $0.05\\text{ m}$ and a time period of $0.4\\text{ s}$. Calculate: (i) the maximum kinetic energy of the particle, and (ii) its kinetic and potential energies when it is at a displacement of $0.03\\text{ m}$ from the equilibrium mean position.',
    marks: 4,
    difficulty: 'medium',
    curriculumRef: 'Mechanics: Periodic Motion (NEB Model 2079 / 2080)',
    pastExamYear: 2080,
    givenData: [
      'Mass of particle $m = 0.2\\text{ kg}$',
      'Amplitude $A = 0.05\\text{ m}$',
      'Time period $T = 0.4\\text{ s}$',
      'Target displacement $y = 0.03\\text{ m}$',
    ],
    toCalculateOrProve: 'Maximum kinetic energy K_max, kinetic energy K at y=0.03m, and potential energy U at y=0.03m',
    relevantFormula:
      '\\omega = \\frac{2\\pi}{T}, \\quad K_{\\max} = \\frac{1}{2} m \\omega^2 A^2, \\quad U = \\frac{1}{2} m \\omega^2 y^2, \\quad K = \\frac{1}{2} m \\omega^2 (A^2 - y^2)',
    intermediateSteps: [
      '**Step 1: Calculate angular frequency ($\\omega$):**\n$$\\omega = \\frac{2\\pi}{T} = \\frac{2 \\times 3.1416}{0.4} = 5\\pi \\approx 15.708 \\text{ rad/s}$$',
      '**Step 2: Calculate maximum kinetic energy ($K_{\\max}$):**\n$$K_{\\max} = \\frac{1}{2} m \\omega^2 A^2 = \\frac{1}{2} \\times 0.2 \\times (15.708)^2 \\times (0.05)^2$$\n$$K_{\\max} = 0.1 \\times 246.74 \\times 0.0025 = 0.0617 \\text{ J}$$',
      '**Step 3: Calculate Potential Energy ($U$) at $y = 0.03\\text{ m}$:**\n$$U = \\frac{1}{2} m \\omega^2 y^2 = 0.1 \\times 246.74 \\times (0.03)^2 = 24.674 \\times 0.0009 = 0.0222 \\text{ J}$$',
      '**Step 4: Calculate Kinetic Energy ($K$) at $y = 0.03\\text{ m}$:**\n$$K = K_{\\max} - U = 0.0617 - 0.0222 = 0.0395 \\text{ J}$$\n*(Verification: $K = \\frac{1}{2} m \\omega^2 (A^2 - y^2) = 24.674 \\times (0.0025 - 0.0009) = 24.674 \\times 0.0016 = 0.0395\\text{ J}$. Perfect match!)*',
    ],
    finalAnswer:
      'Maximum Kinetic Energy K_max = 0.0617 J; At displacement y = 0.03 m: Potential Energy U = 0.0222 J and Kinetic Energy K = 0.0395 J.',
    unit: 'Joules (J)',
    status: 'verified',
    sourceReferences: [
      {
        name: 'NEB Grade 12 Physics Model Paper 2080',
        url: 'https://neb.gov.np/',
        retrievedAt: '2026-10-23',
        license: 'public_curriculum',
      },
    ],
  },

  // =========================================================================
  // 2. PHYSICS - Thermodynamics (g12-phy-c04)
  // =========================================================================
  {
    id: 'q-g12-phy-thermo-01',
    chapterId: 'g12-phy-c04',
    subjectId: 'g12-sci-physics',
    grade: '12',
    stream: 'science',
    type: 'numerical',
    questionText:
      'A quantity of an ideal diatomic gas ($\\gamma = 1.40$) at an initial temperature of $27^\\circ\\text{C}$ and pressure $1.0 \\times 10^5\\text{ Pa}$ is compressed adiabatically to one-fourth of its original volume. Find: (i) the final pressure of the compressed gas, and (ii) the final temperature of the gas in $^\\circ\\text{C}$.',
    marks: 4,
    difficulty: 'medium',
    curriculumRef: 'Heat & Thermodynamics: Adiabatic Compression',
    pastExamYear: 2079,
    givenData: [
      'Adiabatic index $\\gamma = 1.40$',
      'Initial absolute temperature $T_1 = 27 + 273 = 300\\text{ K}$',
      'Initial pressure $P_1 = 1.0 \\times 10^5\\text{ Pa}$',
      'Volume ratio $\\frac{V_1}{V_2} = 4$ (so $V_2 = \\frac{1}{4}V_1$)',
    ],
    toCalculateOrProve: 'Final pressure P_2 and final temperature T_2',
    relevantFormula: 'P_1 V_1^\\gamma = P_2 V_2^\\gamma, \\quad T_1 V_1^{\\gamma - 1} = T_2 V_2^{\\gamma - 1}',
    intermediateSteps: [
      '**Step 1: Calculate Final Pressure ($P_2$):**\nFrom adiabatic relation $P_1 V_1^\\gamma = P_2 V_2^\\gamma$:\n$$P_2 = P_1 \\left( \\frac{V_1}{V_2} \\right)^\\gamma = (1.0 \\times 10^5) \\times (4)^{1.40}$$\nSince $4^{1.40} = 4^{7/5} = (4^7)^{1/5} = (16384)^{0.2} \\approx 6.964$:\n$$P_2 = 1.0 \\times 10^5 \\times 6.964 = 6.964 \\times 10^5 \\text{ Pa}$$',
      '**Step 2: Calculate Final Temperature ($T_2$):**\nFrom adiabatic temperature-volume relation $T_1 V_1^{\\gamma - 1} = T_2 V_2^{\\gamma - 1}$:\n$$T_2 = T_1 \\left( \\frac{V_1}{V_2} \\right)^{\\gamma - 1} = 300 \\times (4)^{1.40 - 1.0} = 300 \\times (4)^{0.40}$$\nSince $4^{0.40} = 4^{2/5} \\approx 1.7411$:\n$$T_2 = 300 \\times 1.7411 = 522.33 \\text{ K}$$',
      '**Step 3: Convert to Celsius:**\n$$t_2 = 522.33 - 273 = 249.33^\\circ\\text{C}$$',
    ],
    finalAnswer: 'Final Pressure P_2 = 6.96 × 10⁵ Pa; Final Temperature T_2 = 522.3 K (249.3 °C).',
    unit: 'Pa and °C',
    status: 'verified',
    sourceReferences: [
      {
        name: 'NEB Grade 12 Physics Examination 2079',
        url: 'https://neb.gov.np/',
        retrievedAt: '2026-10-23',
        license: 'public_curriculum',
      },
    ],
  },

  // =========================================================================
  // 3. PHYSICS - Wave Optics (g12-phy-c10)
  // =========================================================================
  {
    id: 'q-g12-phy-opt-01',
    chapterId: 'g12-phy-c10',
    subjectId: 'g12-sci-physics',
    grade: '12',
    stream: 'science',
    type: 'derivation',
    questionText:
      'State the conditions for sustained interference of light. In Young’s double-slit experiment, derive an expression for the fringe width $\\beta = \\frac{\\lambda D}{d}$. Prove that bright and dark fringes are of equal width.',
    marks: 4,
    difficulty: 'medium',
    curriculumRef: 'Wave Optics: Interference of Light (NEB Group B Derivation)',
    isModelQuestion: true,
    intermediateSteps: [
      '**Conditions for Sustained Interference:**\n1. The two light sources must be coherent (constant phase difference).\n2. The light waves must be monochromatic (single identical wavelength $\\lambda$).\n3. The two interfering waves must travel in the same direction with nearly equal amplitudes.\n4. The slit separation $d$ must be extremely small, and distance to screen $D$ must be large.',
      '**Derivation Setup:** Let $S_1$ and $S_2$ be two narrow coherent slits separated by distance $d$. Let a screen be placed at perpendicular distance $D$ parallel to the slits. Let $O$ be the central point on the screen equidistant from $S_1$ and $S_2$. Consider an arbitrary point $P$ on the screen at distance $y$ from $O$.',
      '**Path Difference Calculation:**\nFrom geometry, $(S_2P)^2 - (S_1P)^2 = [D^2 + (y + d/2)^2] - [D^2 + (y - d/2)^2] = 2yd$.\n$$(S_2P - S_1P)(S_2P + S_1P) = 2yd$$\nSince $d \\ll D$, $S_2P + S_1P \\approx 2D$:\n$$\\text{Path Difference } \\Delta x = S_2P - S_1P = \\frac{2yd}{2D} = \\frac{yd}{D}$$',
      '**Position of Bright Fringes:** For constructive interference, $\\Delta x = n\\lambda$ ($n = 0, 1, 2, \\dots$):\n$$\\frac{y_n d}{D} = n\\lambda \\implies y_n = \\frac{n\\lambda D}{d}$$',
      '**Fringe Width ($\\beta$):** The distance between any two consecutive bright fringes:\n$$\\beta = y_n - y_{n-1} = \\frac{n\\lambda D}{d} - \\frac{(n-1)\\lambda D}{d} = \\frac{\\lambda D}{d}$$',
      '**Position of Dark Fringes:** For destructive interference, $\\Delta x = (2n - 1)\\frac{\\lambda}{2}$:\n$$y\'_n = \\frac{(2n - 1)\\lambda D}{2d}$$\nSeparation between consecutive dark fringes: $\\beta\' = y\'_n - y\'_{n-1} = \\frac{\\lambda D}{d} = \\beta$.\nHence, bright and dark fringes are equally spaced with fringe width $\\beta = \\frac{\\lambda D}{d}$.',
    ],
    finalAnswer: 'Fringe Width: β = (λ * D) / d. Both bright and dark fringes possess identical widths.',
    status: 'verified',
    sourceReferences: [
      {
        name: 'CDC Physics Grade 12 Specification Grid',
        url: 'http://lib.moecdc.gov.np/',
        retrievedAt: '2026-10-23',
        license: 'public_curriculum',
      },
    ],
  },

  // =========================================================================
  // 4. PHYSICS - Alternating Currents (g12-phy-c16)
  // =========================================================================
  {
    id: 'q-g12-phy-ac-01',
    chapterId: 'g12-phy-c16',
    subjectId: 'g12-sci-physics',
    grade: '12',
    stream: 'science',
    type: 'numerical',
    questionText:
      'A series LCR circuit consists of a resistor of resistance $R = 40\\,\\Omega$, an inductor of inductance $L = 0.2\\text{ H}$, and a capacitor of capacitance $C = 50\\,\\mu\\text{F}$ connected across an AC voltage source of $V_{\\text{rms}} = 220\\text{ V}, 50\\text{ Hz}$. Calculate: (i) inductive reactance $X_L$ and capacitive reactance $X_C$, (ii) the total impedance $Z$ of the circuit, (iii) the RMS current flowing, and (iv) the resonant frequency $f_0$ of the circuit.',
    marks: 4,
    difficulty: 'medium',
    curriculumRef: 'Electricity: Series LCR Circuit Analysis',
    pastExamYear: 2080,
    givenData: [
      'Resistance $R = 40\\,\\Omega$',
      'Inductance $L = 0.2\\text{ H}$',
      'Capacitance $C = 50\\,\\mu\\text{F} = 50 \\times 10^{-6}\\text{ F}$',
      'AC Source Voltage $V_{\\text{rms}} = 220\\text{ V}$',
      'Source Frequency $f = 50\\text{ Hz}$',
    ],
    toCalculateOrProve: 'X_L, X_C, Impedance Z, RMS Current I_rms, and Resonant frequency f_0',
    relevantFormula:
      'X_L = 2\\pi f L, \\quad X_C = \\frac{1}{2\\pi f C}, \\quad Z = \\sqrt{R^2 + (X_L - X_C)^2}, \\quad I_{\\text{rms}} = \\frac{V_{\\text{rms}}}{Z}, \\quad f_0 = \\frac{1}{2\\pi\\sqrt{LC}}',
    intermediateSteps: [
      '**Step 1: Calculate Inductive Reactance ($X_L$):**\n$$X_L = 2\\pi f L = 2 \\times 3.1416 \\times 50 \\times 0.2 = 62.83\\,\\Omega$$',
      '**Step 2: Calculate Capacitive Reactance ($X_C$):**\n$$X_C = \\frac{1}{2\\pi f C} = \\frac{1}{2 \\times 3.1416 \\times 50 \\times (50 \\times 10^{-6})} = \\frac{1}{0.015708} = 63.66\\,\\Omega$$',
      '**Step 3: Calculate Total Impedance ($Z$):**\n$$Z = \\sqrt{R^2 + (X_L - X_C)^2} = \\sqrt{40^2 + (62.83 - 63.66)^2} = \\sqrt{1600 + (-0.83)^2} = \\sqrt{1600 + 0.69} \\approx 40.01\\,\\Omega$$',
      '**Step 4: Calculate RMS Current ($I_{\\text{rms}}$):**\n$$I_{\\text{rms}} = \\frac{V_{\\text{rms}}}{Z} = \\frac{220}{40.01} \\approx 5.50\\text{ A}$$',
      '**Step 5: Calculate Resonant Frequency ($f_0$):**\n$$f_0 = \\frac{1}{2\\pi \\sqrt{LC}} = \\frac{1}{2 \\times 3.1416 \\times \\sqrt{0.2 \\times 50 \\times 10^{-6}}} = \\frac{1}{6.2832 \\times \\sqrt{10^{-5}}} = \\frac{1}{6.2832 \\times 0.003162} = \\frac{1}{0.01987} \\approx 50.33\\text{ Hz}$$',
    ],
    finalAnswer:
      'X_L = 62.83 Ω; X_C = 63.66 Ω; Impedance Z = 40.01 Ω; RMS Current = 5.50 A; Resonant Frequency f₀ = 50.33 Hz.',
    unit: 'Ω, A, and Hz',
    status: 'verified',
    sourceReferences: [
      {
        name: 'NEB Model Paper Grade 12 Physics 2080',
        url: 'https://neb.gov.np/',
        retrievedAt: '2026-10-23',
        license: 'public_curriculum',
      },
    ],
  },

  // =========================================================================
  // 5. MATHEMATICS - Complex Numbers (g12-mat-c03)
  // =========================================================================
  {
    id: 'q-g12-mat-complex-01',
    chapterId: 'g12-mat-c03',
    subjectId: 'g12-sci-math',
    grade: '12',
    stream: 'science',
    type: 'sa',
    questionText:
      'If $1, \\omega, \\omega^2$ are the cube roots of unity, prove that:\n$$(1 - \\omega + \\omega^2)^5 + (1 + \\omega - \\omega^2)^5 = 32$$',
    marks: 4,
    difficulty: 'medium',
    curriculumRef: 'Algebra: Properties of Cube Roots of Unity',
    isModelQuestion: true,
    intermediateSteps: [
      '**Step 1: Recall Fundamental Properties:**\nFor the cube roots of unity, $1 + \\omega + \\omega^2 = 0$ and $\\omega^3 = 1$.\nThis gives:\n- $1 + \\omega^2 = -\\omega$\n- $1 + \\omega = -\\omega^2$',
      '**Step 2: Simplify the first term $(1 - \\omega + \\omega^2)^5$:**\nSubstitute $1 + \\omega^2 = -\\omega$:\n$$(1 - \\omega + \\omega^2)^5 = [ (1 + \\omega^2) - \\omega ]^5 = [ -\\omega - \\omega ]^5 = (-2\\omega)^5 = -32\\omega^5$$',
      'Since $\\omega^5 = \\omega^3 \\cdot \\omega^2 = 1 \\cdot \\omega^2 = \\omega^2$:\n$$(-2\\omega)^5 = -32\\omega^2$$',
      '**Step 3: Simplify the second term $(1 + \\omega - \\omega^2)^5$:**\nSubstitute $1 + \\omega = -\\omega^2$:\n$$(1 + \\omega - \\omega^2)^5 = [ (1 + \\omega) - \\omega^2 ]^5 = [ -\\omega^2 - \\omega^2 ]^5 = (-2\\omega^2)^5 = -32\\omega^{10}$$',
      'Since $\\omega^{10} = (\\omega^3)^3 \\cdot \\omega = 1^3 \\cdot \\omega = \\omega$:\n$$(-2\\omega^2)^5 = -32\\omega$$',
      '**Step 4: Sum the two simplified terms:**\n$$\\text{LHS} = -32\\omega^2 + (-32\\omega) = -32(\\omega^2 + \\omega)$$',
      'From $1 + \\omega + \\omega^2 = 0 \\implies \\omega + \\omega^2 = -1$:\n$$\\text{LHS} = -32(-1) = 32 = \\text{RHS}$$',
    ],
    finalAnswer: 'Proved: (1 - ω + ω²)⁵ + (1 + ω - ω²)⁵ = -32(ω² + ω) = -32(-1) = 32.',
    status: 'verified',
    sourceReferences: [
      {
        name: 'CDC Class 12 Mathematics Curriculum Grid Ref 10062',
        url: 'http://lib.moecdc.gov.np/',
        retrievedAt: '2026-10-23',
        license: 'public_curriculum',
      },
    ],
  },

  // =========================================================================
  // 6. MATHEMATICS - Differential Equations (g12-mat-c13)
  // =========================================================================
  {
    id: 'q-g12-mat-de-01',
    chapterId: 'g12-mat-c13',
    subjectId: 'g12-sci-math',
    grade: '12',
    stream: 'science',
    type: 'la',
    questionText:
      'Find the general solution of the first-order linear differential equation:\n$$x \\frac{dy}{dx} + 2y = x^3 \\quad (x > 0)$$',
    marks: 4,
    difficulty: 'medium',
    curriculumRef: 'Calculus: First Order Linear Differential Equations',
    isModelQuestion: true,
    intermediateSteps: [
      '**Step 1: Convert to Standard Linear Form:**\nThe standard linear form is $\\frac{dy}{dx} + P(x) y = Q(x)$.\nDividing both sides of the given equation by $x$ ($x > 0$):\n$$\\frac{dy}{dx} + \\left(\\frac{2}{x}\\right) y = x^2$$',
      'Comparing with standard form: $P(x) = \\frac{2}{x}$ and $Q(x) = x^2$.',
      '**Step 2: Find the Integrating Factor (IF):**\n$$\\text{IF} = e^{\\int P(x)\\,dx} = e^{\\int \\frac{2}{x}\\,dx} = e^{2\\ln x} = e^{\\ln(x^2)} = x^2$$',
      '**Step 3: Apply the General Solution Formula:**\n$$y \\cdot (\\text{IF}) = \\int Q(x) \\cdot (\\text{IF})\\,dx + C$$\n$$y \\cdot x^2 = \\int x^2 \\cdot x^2\\,dx + C = \\int x^4\\,dx + C$$\n$$y x^2 = \\frac{x^5}{5} + C$$',
      '**Step 4: Solve for y:**\nDividing throughout by $x^2$:\n$$y = \\frac{x^3}{5} + \\frac{C}{x^2}$$',
    ],
    finalAnswer: 'General Solution: y = (1/5) * x³ + C / x² (or y * x² = (1/5) * x⁵ + C).',
    status: 'verified',
    sourceReferences: [
      {
        name: 'NEB Grade 12 Board Exam Sample Mathematics',
        url: 'https://neb.gov.np/',
        retrievedAt: '2026-10-23',
        license: 'public_curriculum',
      },
    ],
  },

  // =========================================================================
  // 7. MATHEMATICS - Simplex Method (g12-mat-c14)
  // =========================================================================
  {
    id: 'q-g12-mat-simplex-01',
    chapterId: 'g12-mat-c14',
    subjectId: 'g12-sci-math',
    grade: '12',
    stream: 'science',
    type: 'la',
    questionText:
      'Solve the following Linear Programming Problem (LPP) using the Simplex Method:\nMaximize $Z = 3x_1 + 2x_2$\nSubject to:\n$$x_1 + x_2 \\le 4$$\n$$2x_1 + x_2 \\le 6$$\n$$x_1, x_2 \\ge 0$$',
    marks: 6,
    difficulty: 'hard',
    curriculumRef: 'Computational Methods: Simplex Method (NEB Group C Question)',
    isModelQuestion: true,
    intermediateSteps: [
      '**Step 1: Introduce Slack Variables:**\nIntroduce slack variables $s_1 \\ge 0$ and $s_2 \\ge 0$ to convert inequalities into standard equality equations:\n$$x_1 + x_2 + s_1 = 4$$\n$$2x_1 + x_2 + s_2 = 6$$\nObjective function row: $Z - 3x_1 - 2x_2 = 0$',
      '**Step 2: Construct Initial Simplex Tableau:**\n```\nBasic |  x1  |  x2  |  s1  |  s2  |  RHS  |  Ratio (RHS / x1)\n------------------------------------------------------------\ns1    |   1  |   1  |   1  |   0  |   4   |  4 / 1 = 4\ns2    |  [2] |   1  |   0  |   1  |   6   |  6 / 2 = 3 (Minimum!)\n------------------------------------------------------------\nZ     |  -3  |  -2  |   0  |   0  |   0   |\n```\n- Pivot Column: Most negative value in Z row is $-3$ ($x_1$ enters).\n- Pivot Row: Minimum positive ratio is $3$ ($s_2$ leaves).\n- Pivot Element: $2$ at $(s_2, x_1)$.',
      '**Step 3: Pivot Operations (Iteration 1):**\nDivide row 2 by $2$ to make pivot element $1$:\n- New $R_2$ ($x_1$): $[1, 0.5, 0, 0.5, 3]$\n- New $R_1$: $R_1 - 1 \\times (\\text{New } R_2) = [0, 0.5, 1, -0.5, 1]$\n- New $Z$: $Z + 3 \\times (\\text{New } R_2) = [0, -0.5, 0, 1.5, 9]$\n\nUpdated Tableau:\n```\nBasic |  x1  |  x2   |  s1  |  s2   |  RHS  |  Ratio (RHS / x2)\n-------------------------------------------------------------\ns1    |   0  | [0.5] |   1  | -0.5  |   1   |  1 / 0.5 = 2 (Min!)\nx1    |   1  |  0.5  |   0  |  0.5  |   3   |  3 / 0.5 = 6\n-------------------------------------------------------------\nZ     |   0  | -0.5  |   0  |  1.5  |   9   |\n```',
      '**Step 4: Pivot Operations (Iteration 2):**\n- Pivot Column: $x_2$ column (contains $-0.5$ in Z row).\n- Pivot Row: $s_1$ row (ratio $2 < 6$, so $s_1$ leaves, $x_2$ enters).\n- Pivot Element: $0.5$.\n\nMultiply $R_1$ by $2$:\n- New $R_1$ ($x_2$): $[0, 1, 2, -1, 2]$\n- New $R_2$ ($x_1$): $R_2 - 0.5 \\times (\\text{New } R_1) = [1, 0, -1, 1, 2]$\n- New $Z$: $Z + 0.5 \\times (\\text{New } R_1) = [0, 0, 1, 1, 10]$\n\nFinal Tableau:\n```\nBasic |  x1  |  x2  |  s1  |  s2  |  RHS\n---------------------------------------\nx2    |   0  |   1  |   2  |  -1  |   2\nx1    |   1  |   0  |  -1  |   1  |   2\n---------------------------------------\nZ     |   0  |   0  |   1  |   1  |  10\n```\nAll indicators in the bottom $Z$ row are non-negative ($0, 0, 1, 1 \\ge 0$). Optimal solution reached!',
    ],
    finalAnswer: 'Optimal Solution: x_1 = 2, x_2 = 2, and Maximum Z = 3(2) + 2(2) = 10.',
    status: 'verified',
    sourceReferences: [
      {
        name: 'CDC Class 12 Mathematics Specification Grid (Computational Methods)',
        url: 'http://lib.moecdc.gov.np/',
        retrievedAt: '2026-10-23',
        license: 'public_curriculum',
      },
    ],
  },

  // =========================================================================
  // 8. CHEMISTRY - Organic Reactions (g12-chem-c11)
  // =========================================================================
  {
    id: 'q-g12-chem-aldol-01',
    chapterId: 'g12-chem-c11',
    subjectId: 'g12-sci-chem',
    grade: '12',
    stream: 'science',
    type: 'derivation',
    questionText:
      'What is Aldol condensation? Write the stepwise chemical mechanism for the self-condensation of acetaldehyde (ethanal) in the presence of dilute sodium hydroxide solution. Explain why formaldehyde does not undergo Aldol condensation.',
    marks: 4,
    difficulty: 'medium',
    curriculumRef: 'Organic Chemistry: Aldehydes and Ketones (NEB Group B Question)',
    isModelQuestion: true,
    intermediateSteps: [
      '**1. Definition of Aldol Condensation:** Aldehydes and ketones possessing at least one $\\alpha$-hydrogen atom react in the presence of dilute alkaline catalyst (such as $\\text{dil. NaOH}$ or $\\text{Ba(OH)}_2$) to form $\\beta$-hydroxy aldehydes (aldols) or $\\beta$-hydroxy ketones (ketols), which upon gentle heating dehydrate to produce $\\alpha,\\beta$-unsaturated carbonyl compounds.',
      '**2. Stepwise Reaction Mechanism:**\n- **Step 1 (Deprotonation & Enolate Formation):** The hydroxide ion ($\\text{OH}^-$) abstracts an acidic $\\alpha$-proton from acetaldehyde, generating a resonance-stabilized enolate carbanion:\n$$\\text{CH}_3\\text{CHO} + \\text{OH}^- \\rightleftharpoons [:^-\\text{CH}_2-\\text{CH}=\\text{O} \\leftrightarrow \\text{CH}_2=\\text{CH}-\\text{O}^-] + \\text{H}_2\\text{O}$$',
      '- **Step 2 (Nucleophilic Addition):** The nucleophilic enolate ion attacks the electrophilic carbonyl carbon of a second un-ionized acetaldehyde molecule, forming an alkoxide intermediate:\n$$\\text{CH}_3-\\text{C}(=\\text{O})\\text{H} + ^-\\text{CH}_2-\\text{CHO} \\to \\text{CH}_3-\\text{CH}(\\text{O}^-)-\\text{CH}_2-\\text{CHO}$$',
      '- **Step 3 (Protonation to form Aldol):** The alkoxide intermediate abstracts a proton from water to regenerate the base catalyst and yield 3-hydroxybutanal (aldol):\n$$\\text{CH}_3-\\text{CH}(\\text{O}^-)-\\text{CH}_2-\\text{CHO} + \\text{H}_2\\text{O} \\to \\text{CH}_3-\\text{CH(OH)}-\\text{CH}_2-\\text{CHO} + \\text{OH}^-$$',
      '- **Step 4 (Dehydration on Heating):** Upon heating, water is eliminated across the $\\alpha$ and $\\beta$ carbons to form the stable conjugated $\\alpha,\\beta$-unsaturated aldehyde, but-2-enal (crotonaldehyde):\n$$\\text{CH}_3-\\text{CH(OH)}-\\text{CH}_2-\\text{CHO} \\xrightarrow{\\Delta} \\text{CH}_3-\\text{CH}=\\text{CH}-\\text{CHO} + \\text{H}_2\\text{O}$$',
      '**3. Formaldehyde Behavior:** Formaldehyde ($\\text{H-CHO}$) does not contain any $\\alpha$-carbon atom, and consequently lacks $\\alpha$-hydrogen atoms. Therefore, it cannot form an enolate ion and cannot undergo self-aldol condensation; instead, in concentrated alkali, it undergoes Cannizzaro disproportionation.',
    ],
    finalAnswer:
      'Ethanal undergoes base-catalyzed aldol condensation via enolate addition yielding 3-hydroxybutanal, which dehydrates upon heating to form but-2-enal (crotonaldehyde). Formaldehyde cannot undergo Aldol condensation because it lacks α-hydrogens.',
    status: 'verified',
    sourceReferences: [
      {
        name: 'CDC Grade 12 Chemistry Curriculum Specification 9701',
        url: 'http://lib.moecdc.gov.np/',
        retrievedAt: '2026-10-23',
        license: 'public_curriculum',
      },
    ],
  },

  // =========================================================================
  // 9. BIOLOGY - Photosynthesis (g12-bio-c03)
  // =========================================================================
  {
    id: 'q-g12-bio-c3c4-01',
    chapterId: 'g12-bio-c03',
    subjectId: 'g12-sci-bio',
    grade: '12',
    stream: 'science',
    type: 'sa',
    questionText:
      'Compare C3 and C4 photosynthetic pathways with respect to: (i) leaf anatomy, (ii) primary CO2 acceptor, (iii) first stable carboxylation product, and (iv) photorespiration rate.',
    marks: 4,
    difficulty: 'medium',
    curriculumRef: 'Botany: Photosynthesis (C3 vs C4 Pathways)',
    isModelQuestion: true,
    intermediateSteps: [
      '**1. Leaf Anatomy:**\n- *C3 Plants:* Lack Kranz anatomy; mesophyll cells are differentiated into palisade and spongy parenchyma; bundle sheath cells lack chloroplasts.\n- *C4 Plants:* Distinct Kranz anatomy present; bundle sheath cells form a prominent ring around vascular bundles and contain large agranal chloroplasts; mesophyll contains granal chloroplasts.',
      '**2. Primary CO2 Acceptor:**\n- *C3 Plants:* Ribulose-1,5-bisphosphate (RuBP), a 5-carbon ketose sugar catalyzed by RuBisCO.\n- *C4 Plants:* Phosphoenolpyruvate (PEP), a 3-carbon compound catalyzed by PEP carboxylase in mesophyll cells.',
      '**3. First Stable Product:**\n- *C3 Plants:* 3-Phosphoglyceric acid (3-PGA), a 3-carbon organic acid.\n- *C4 Plants:* Oxaloacetic acid (OAA), a 4-carbon dicarboxylic organic acid.',
      '**4. Photorespiration (C2 Cycle):**\n- *C3 Plants:* High photorespiration rate under high oxygen, high temperature, and intense light, causing up to 25-30% loss of fixed carbon.\n- *C4 Plants:* Negligible or absent photorespiration because PEP carboxylase has zero affinity for oxygen, and the C4 pump concentrates CO2 around RuBisCO in bundle sheath cells.',
    ],
    finalAnswer:
      'C3 plants have normal anatomy, RuBP acceptor, 3-PGA first product, and high wasteful photorespiration; C4 plants have Kranz anatomy, PEP acceptor, OAA first product, and negligible photorespiration with higher photosynthetic efficiency.',
    status: 'verified',
    sourceReferences: [
      {
        name: 'CDC Grade 12 Biology Specification Grid',
        url: 'http://lib.moecdc.gov.np/',
        retrievedAt: '2026-10-23',
        license: 'public_curriculum',
      },
    ],
  },

  // =========================================================================
  // 10. COMPUTER SCIENCE - Database Normalization (g12-cs-c01)
  // =========================================================================
  {
    id: 'q-g12-cs-dbms-01',
    chapterId: 'g12-cs-c01',
    subjectId: 'g12-sci-cs',
    grade: '12',
    stream: 'science',
    type: 'la',
    questionText:
      'What is normalization in relational database systems? Differentiate between First Normal Form (1NF), Second Normal Form (2NF), and Third Normal Form (3NF) with a clear practical example showing the resolution of insertion, deletion, and update anomalies.',
    marks: 6,
    difficulty: 'medium',
    curriculumRef: 'Unit 1: Database Management Systems (DBMS Normalization)',
    isModelQuestion: true,
    intermediateSteps: [
      '**1. Definition of Normalization:** Normalization is the systematic database design technique of organizing attributes and relations to minimize data redundancy and prevent modification anomalies (Insertion, Deletion, and Update anomalies).',
      '**2. First Normal Form (1NF):**\n- *Rule:* A relation is in 1NF if every attribute contains only atomic (indivisible) values, and there are no repeating groups or multi-valued attributes.\n- *Example:* If an employee table has `Skills: "C++, Java, SQL"`, it violates 1NF. Decomposing so each row has a single skill achieves 1NF.',
      '**3. Second Normal Form (2NF):**\n- *Rule:* The relation must be in 1NF, AND all non-key attributes must be fully functionally dependent on the entire primary key (no partial functional dependencies on a subset of a composite primary key).\n- *Anomaly Resolution:* In table `Enrollment(StudentID, CourseID, StudentName, Fee)` with composite key `(StudentID, CourseID)`, `StudentName` depends only on `StudentID` (partial dependency). Decompose into `Student(StudentID, StudentName)` and `Enrollment(StudentID, CourseID, Fee)`.',
      '**4. Third Normal Form (3NF):**\n- *Rule:* The relation must be in 2NF, AND no non-key attribute is transitively dependent on the primary key (no $X \\to Y \\to Z$ where $Z$ is non-key).\n- *Anomaly Resolution:* In table `Employee(EmpID, EmpName, DeptID, DeptName)` with primary key `EmpID`: `EmpID → DeptID` and `DeptID → DeptName`. Thus `DeptName` is transitively dependent on `EmpID`. Decompose into `Employee(EmpID, EmpName, DeptID)` and `Department(DeptID, DeptName)`.',
    ],
    finalAnswer:
      'Normalization minimizes redundancy and anomalies: 1NF eliminates repeating groups (atomic values); 2NF eliminates partial functional dependencies on composite keys; 3NF eliminates transitive dependencies among non-key attributes.',
    status: 'verified',
    sourceReferences: [
      {
        name: 'CDC Grade 12 Computer Science Specification Grid Ref 4281',
        url: 'http://lib.moecdc.gov.np/',
        retrievedAt: '2026-10-23',
        license: 'public_curriculum',
      },
    ],
  },
];
