import { ChapterNote } from '../types';

/**
 * Grade 12 Science Stream Comprehensive Chapter Notes
 * Conforming to NCF 2076 & NEB Specification Grids
 */
export const GRADE12_SCIENCE_NOTES: ChapterNote[] = [
  // =========================================================================
  // 1. PHYSICS - Periodic Motion & SHM (g12-phy-c02)
  // =========================================================================
  {
    id: 'note-g12-phy-c02',
    chapterId: 'g12-phy-c02',
    subjectId: 'g12-sci-physics',
    grade: '12',
    stream: 'science',
    title: 'Periodic Motion & Simple Harmonic Motion (SHM): Complete Analytical Theory & Derivations',
    summary:
      'Master the differential equation of simple harmonic motion (SHM), kinematics (displacement, velocity, acceleration), mechanical energy conservation, time period of simple pendulum and mass-spring systems, and resonance.',
    introduction: `Simple Harmonic Motion (SHM) is a fundamental oscillatory motion where the restoring force acting on an oscillating particle is directly proportional to its displacement from the mean equilibrium position and is always directed towards that mean position: $F = -k y$. Understanding SHM is essential not only for mechanics and acoustics but also forms the foundation of electromagnetic wave theory and quantum mechanics.`,
    sections: [
      {
        heading: '1. Differential Equation of SHM & Kinematic Variables',
        content: `Consider a particle of mass $m$ executing linear vibrations about an equilibrium origin $y = 0$.
By definition of simple harmonic motion:
$$F = -k y$$
where $k$ is the restoring force constant (spring stiffness constant).

Applying Newton's second law ($F = m a = m \\frac{d^2y}{dt^2}$):
$$m \\frac{d^2y}{dt^2} = -k y \\implies \\frac{d^2y}{dt^2} + \\left(\\frac{k}{m}\\right) y = 0$$

Defining the angular frequency $\\omega = \\sqrt{\\frac{k}{m}}$ (so $\\omega^2 = \\frac{k}{m}$), we obtain the **Standard Differential Equation of SHM**:
$$\\frac{d^2y}{dt^2} + \\omega^2 y = 0$$

### General Displacement Solution:
The general harmonic solution to this second-order differential equation is:
$$y(t) = A \\sin(\\omega t + \\phi)$$
where:
- $A$ is the **amplitude** (maximum linear displacement from mean position).
- $\\omega = 2\\pi f = \\frac{2\\pi}{T}$ is the **angular frequency** in $\\text{rad/s}$.
- $\\phi$ is the **initial phase angle (epoch)** determined by initial conditions at $t = 0$.

### Velocity in SHM:
Differentiating displacement with respect to time:
$$v = \\frac{dy}{dt} = \\frac{d}{dt}[A \\sin(\\omega t + \\phi)] = A \\omega \\cos(\\omega t + \\phi)$$
Using identity $\\cos\\theta = \\sqrt{1 - \\sin^2\\theta}$:
$$v = A \\omega \\sqrt{1 - \\sin^2(\\omega t + \\phi)} = \\omega \\sqrt{A^2 - y^2}$$
- At the mean position ($y = 0$): $v_{\\max} = A \\omega$.
- At the extreme positions ($y = \\pm A$): $v = 0$.

### Acceleration in SHM:
Differentiating velocity with respect to time:
$$a = \\frac{dv}{dt} = \\frac{d^2y}{dt^2} = -A \\omega^2 \\sin(\\omega t + \\phi) = -\\omega^2 y$$
- At the mean position ($y = 0$): $a = 0$.
- At the extreme positions ($y = \\pm A$): $a_{\\max} = \\omega^2 A$ directed towards the mean position.`,
        callout: {
          type: 'formula',
          title: 'NEB Board Key Equations',
          text: 'Displacement: $y = A\\sin(\\omega t)$, Velocity: $v = \\omega\\sqrt{A^2 - y^2}$, Acceleration: $a = -\\omega^2 y$. Notice velocity leads displacement by $\\pi/2$, and acceleration leads displacement by $\\pi$.',
        },
      },
      {
        heading: '2. Mechanical Energy in Simple Harmonic Motion',
        content: `During SHM, mechanical energy continuously transforms between potential energy ($U$) and kinetic energy ($K$), while their sum remains constant in the absence of dissipative friction.

### Potential Energy ($U$):
The work done in displacing the particle by an infinitesimal distance $dy$ against restoring force $F = -ky$:
$$dW = -F\\,dy = ky\\,dy$$
Total potential energy at displacement $y$:
$$U = \\int_0^y k y\\,dy = \\frac{1}{2} k y^2 = \\frac{1}{2} m \\omega^2 y^2$$

### Kinetic Energy ($K$):
$$K = \\frac{1}{2} m v^2 = \\frac{1}{2} m [\\omega \\sqrt{A^2 - y^2}]^2 = \\frac{1}{2} m \\omega^2 (A^2 - y^2)$$

### Total Mechanical Energy ($E$):
$$E = U + K = \\frac{1}{2} m \\omega^2 y^2 + \\frac{1}{2} m \\omega^2 (A^2 - y^2) = \\frac{1}{2} m \\omega^2 A^2 = \\frac{1}{2} k A^2$$

**Conclusion:** Total energy is strictly constant and directly proportional to the square of the amplitude ($E \\propto A^2$) and the square of the frequency ($E \\propto \\omega^2$).`,
      },
      {
        heading: '3. Derivation of Time Period of a Simple Pendulum',
        content: `Consider a heavy point-mass bob of mass $m$ suspended from a rigid, frictionless support by an inextensible, massless string of effective length $l$.

When displaced by a small angular displacement $\\theta$ from the vertical:
1. The weight $mg$ acts vertically downward.
2. Resolving $mg$ into orthogonal components:
   - $mg \\cos\\theta$ balances string tension $T$.
   - $mg \\sin\\theta$ acts tangentially towards the equilibrium mean position as the restoring force.

$$F = -mg \\sin\\theta$$
For small angular oscillations ($\\theta \\le 4^\\circ$), $\\sin\\theta \\approx \\theta = \\frac{y}{l}$, where $y$ is arc displacement:
$$F = -mg \\left(\\frac{y}{l}\\right) = -\\left(\\frac{mg}{l}\\right) y$$

Since $m, g, l$ are constants, $F \\propto -y$, proving the motion is strictly simple harmonic!
Comparing with standard restoring force $F = -k y$:
$$k = \\frac{mg}{l}$$

The time period of oscillation is:
$$T = 2\\pi \\sqrt{\\frac{m}{k}} = 2\\pi \\sqrt{\\frac{m}{mg / l}} = 2\\pi \\sqrt{\\frac{l}{g}}$$`,
      },
    ],
    definitions: [
      {
        term: 'Simple Harmonic Motion (SHM)',
        nepaliTerm: 'सरल आवर्त गति',
        definition:
          'A periodic motion in which the acceleration of the vibrating particle is directly proportional to its displacement from the mean position and is always directed towards that mean position.',
      },
      {
        term: 'Seconds Pendulum',
        nepaliTerm: 'सेकेन्ड लोलक',
        definition: 'A simple pendulum whose time period of complete to-and-fro vibration is exactly two seconds ($T = 2\\text{ s}$).',
      },
    ],
    formulas: [
      {
        name: 'SHM Acceleration',
        latex: 'a = -\\omega^2 y',
        explanation: 'Acceleration at displacement y from mean equilibrium position',
        units: 'm/s²',
      },
      {
        name: 'Simple Pendulum Time Period',
        latex: 'T = 2\\pi \\sqrt{\\frac{l}{g}}',
        explanation: 'Time period of pendulum of effective length l in gravitational field g',
        units: 's',
      },
      {
        name: 'Total SHM Energy',
        latex: 'E = \\frac{1}{2} m \\omega^2 A^2',
        explanation: 'Constant total mechanical energy of harmonic oscillator',
        units: 'J',
      },
    ],
    stepByStepExamples: [
      {
        problemStatement:
          'A simple pendulum has a time period of $2.0\\text{ s}$ on Earth where $g = 9.8\\text{ m/s}^2$. What would be its time period on the Moon where gravitational acceleration is $1.63\\text{ m/s}^2$?',
        given: ['T_e = 2.0 s', 'g_e = 9.8 m/s²', 'g_m = 1.63 m/s²'],
        toFind: 'Time period on the Moon T_m',
        formulaUsed: 'T ∝ 1 / √g => T_m / T_e = √(g_e / g_m)',
        solutionSteps: [
          'T_m / T_e = √(9.8 / 1.63) = √6.0123 ≈ 2.452',
          'T_m = 2.0 × 2.452 = 4.904 s',
        ],
        finalAnswer: 'The time period on the Moon is approximately 4.90 seconds (oscillates much slower).',
      },
    ],
    quickRevisionPoints: [
      'In SHM, velocity is maximum at mean position (y = 0) and zero at extremes (y = ±A).',
      'Acceleration is zero at mean position and maximum at extreme positions.',
      'Potential energy is maximum at extremes, while kinetic energy is maximum at the center.',
      'Time period of simple pendulum is independent of mass, density, and amplitude for small angles.',
    ],
    commonMistakesToAvoid: [
      {
        mistake: 'Assuming time period depends on the mass of the bob.',
        correction: 'Formula T = 2π√(l/g) contains no mass term m.',
        why: 'In a gravitational pendulum, gravitational mass cancels inertial mass exactly.',
      },
    ],
    keyGlossary: [
      { term: 'Epoch', definition: 'The initial phase angle φ of the particle at time t = 0.' },
      { term: 'Resonance', definition: 'Condition where driving frequency matches natural frequency, causing maximum amplitude.' },
    ],
    sourceReferences: [
      {
        name: 'CDC Grade 12 Physics Curriculum Reference 9701',
        url: 'http://lib.moecdc.gov.np/',
        retrievedAt: '2026-10-23',
        license: 'public_curriculum',
      },
    ],
    status: 'verified',
    version: 1,
    author: 'NEB Notes Nepal Academic Team',
    lastUpdated: '2026-10-23',
    readTimeMinutes: 20,
  },

  // =========================================================================
  // 2. PHYSICS - First Law of Thermodynamics (g12-phy-c04)
  // =========================================================================
  {
    id: 'note-g12-phy-c04',
    chapterId: 'g12-phy-c04',
    subjectId: 'g12-sci-physics',
    grade: '12',
    stream: 'science',
    title: 'First Law of Thermodynamics, Molar Heat Capacities & Adiabatic Processes',
    summary:
      'Comprehensive thermodynamic formulation: work done during expansion, First Law dQ = dU + PdV, Mayer relation Cp - Cv = R, adiabatic equation derivation PV^γ = C, and reversible work calculations.',
    introduction: `Thermodynamics deals with energy transformations involving heat, mechanical work, and internal energy. The First Law of Thermodynamics is the universal statement of conservation of energy applied to thermodynamic systems. In NEB Class 12, mathematical derivations of Mayer's formula and adiabatic relations form core long-answer examination questions.`,
    sections: [
      {
        heading: '1. Thermodynamic Work & The First Law',
        content: `When a gas confined in a cylinder of cross-sectional area $A$ with a frictionless piston expands by an infinitesimal displacement $dx$ under pressure $P$:
The mechanical force exerted on the piston is $F = P A$.
The infinitesimal work done by the gas is:
$$dW = F\\,dx = (P A)\\,dx = P\\,dV$$
For a finite expansion from volume $V_1$ to $V_2$:
$$W = \\int_{V_1}^{V_2} P\\,dV$$
Geometrically, work done equals the **area under the curve on an indicator $P-V$ diagram**.

### The First Law Statement:
If an infinitesimal amount of heat $dQ$ is supplied to a thermodynamic system:
1. A portion is used to raise the internal molecular energy of the system by $dU$.
2. The remaining portion is expended as external mechanical work $dW = P\\,dV$ done by the system on its surroundings.

$$dQ = dU + dW = dU + P\\,dV$$
- For an isolated system ($dQ = 0, dW = 0$): $dU = 0 \\implies U = \\text{constant}$.
- Internal energy $U$ is a **state function** independent of path ($dU = n C_v dT$).`,
      },
      {
        heading: '2. Mayer\'s Formula Derivation: Cp - Cv = R',
        content: `Consider 1 mole of an ideal gas at temperature $T$, pressure $P$, and volume $V$.

**Case 1: Heated at Constant Volume ($dV = 0$):**
When heat $dQ_v$ is added at constant volume to raise temperature by $dT$:
$$dQ_v = C_v dT$$
From First Law: $dQ_v = dU + P(0) = dU$.
Therefore:
$$dU = C_v dT$$

**Case 2: Heated at Constant Pressure:**
When heat $dQ_p$ is added at constant pressure to raise temperature by $dT$:
$$dQ_p = C_p dT$$
From First Law:
$$dQ_p = dU + P\\,dV \\implies C_p dT = C_v dT + P\\,dV$$

From the ideal gas equation for 1 mole ($P V = R T$):
Differentiating at constant pressure $P$:
$$P\\,dV = R\\,dT$$

Substituting $P\\,dV = R\\,dT$ into the heat equation:
$$C_p dT = C_v dT + R\\,dT \\implies C_p - C_v = R$$
This is **Mayer's Formula**.`,
      },
      {
        heading: '3. Derivation of Adiabatic Equation: PV^γ = Constant',
        content: `In an adiabatic process, no heat enters or leaves the system ($dQ = 0$).
From the First Law of Thermodynamics:
$$dQ = dU + P\\,dV = 0 \\implies C_v dT + P\\,dV = 0 \\quad \\text{--- (1)}$$

From $P V = R T$, differentiating:
$$P\\,dV + V\\,dP = R\\,dT = (C_p - C_v) dT \\implies dT = \\frac{P\\,dV + V\\,dP}{C_p - C_v}$$

Substituting $dT$ into equation (1):
$$C_v \\left( \\frac{P\\,dV + V\\,dP}{C_p - C_v} \\right) + P\\,dV = 0 \\implies C_p P\\,dV + C_v V\\,dP = 0$$
Dividing by $C_v P V$ with $\\gamma = C_p / C_v$:
$$\\gamma \\frac{dV}{V} + \\frac{dP}{P} = 0 \\implies \\ln P + \\gamma \\ln V = \\text{constant} \\implies P V^\\gamma = \\text{constant}$$`,
      },
    ],
    definitions: [
      {
        term: 'First Law of Thermodynamics',
        nepaliTerm: 'ऊष्मागतिकीको पहिलो नियम',
        definition:
          'Energy cannot be created or destroyed in a thermodynamic system; heat supplied dQ equals internal energy change dU plus work done dW.',
      },
      {
        term: 'Adiabatic Process',
        nepaliTerm: 'रुद्धोष्म प्रक्रिया',
        definition: 'A thermodynamic process in which no heat enters or leaves the system across its boundaries (dQ = 0).',
      },
    ],
    formulas: [
      {
        name: "First Law of Thermodynamics",
        latex: 'dQ = dU + P\\,dV',
        explanation: 'Energy conservation for closed thermodynamic system',
        units: 'J',
      },
      {
        name: "Mayer's Relation",
        latex: 'C_p - C_v = R',
        explanation: 'Difference between molar heat capacities of an ideal gas',
        units: 'J/(mol·K)',
      },
      {
        name: 'Adiabatic Gas Law',
        latex: 'P V^\\gamma = \\text{constant}',
        explanation: 'Pressure-volume relation for reversible adiabatic process',
      },
    ],
    stepByStepExamples: [
      {
        problemStatement:
          'Calculate the change in internal energy when 2 moles of an ideal gas are heated from 300 K to 350 K at constant volume (given Cv = 12.5 J/mol·K).',
        given: ['n = 2 moles', 'T1 = 300 K', 'T2 = 350 K (ΔT = 50 K)', 'Cv = 12.5 J/mol·K'],
        toFind: 'Change in internal energy ΔU',
        formulaUsed: 'ΔU = n Cv ΔT',
        solutionSteps: [
          'ΔU = 2 × 12.5 × 50',
          'ΔU = 25 × 50 = 1250 J',
        ],
        finalAnswer: 'The increase in internal energy is 1,250 Joules (1.25 kJ).',
      },
    ],
    quickRevisionPoints: [
      'In an isothermal process: ΔT = 0, ΔU = 0, so Q = W = nRT ln(V2/V1).',
      'In an adiabatic process: Q = 0, so W = -ΔU = (P1 V1 - P2 V2) / (γ - 1).',
      'In an isochoric process: dV = 0, W = 0, so dQ = dU.',
      'In an isobaric process: P is constant, W = P(V2 - V1), dQ = n Cp dT.',
    ],
    commonMistakesToAvoid: [
      {
        mistake: 'Using PV = nRT to say P and V are inversely proportional in an adiabatic process.',
        correction: 'In an adiabatic process, PV^γ = constant, NOT PV = constant.',
        why: 'Temperature changes during adiabatic expansion; it is only constant in isothermal processes.',
      },
    ],
    keyGlossary: [
      { term: 'State Function', definition: 'A property whose value depends only on the current thermodynamic state (e.g., U, P, V, T), not on the path.' },
      { term: 'Adiabatic Index', definition: 'The ratio of specific heat capacities γ = Cp / Cv.' },
    ],
    sourceReferences: [
      {
        name: 'CDC Physics Grade 12 Textbook Reference',
        url: 'http://lib.moecdc.gov.np/',
        retrievedAt: '2026-10-23',
        license: 'public_curriculum',
      },
    ],
    status: 'verified',
    version: 1,
    author: 'NEB Notes Nepal Academic Team',
    lastUpdated: '2026-10-23',
    readTimeMinutes: 20,
  },

  // =========================================================================
  // 3. CHEMISTRY - Volumetric Analysis (g12-chem-c01)
  // =========================================================================
  {
    id: 'note-g12-chem-c01',
    chapterId: 'g12-chem-c01',
    subjectId: 'g12-sci-chem',
    grade: '12',
    stream: 'science',
    title: 'Volumetric Analysis: Equivalent Concepts, Titrations & Numerical Methods',
    summary:
      'Quantitative chemical analysis through acid-base and redox titrimetry: primary/secondary standards, normality, molarity, gram equivalent weight calculations, and KMnO4 redox stoichiometry.',
    introduction: `Volumetric analysis (titrimetric analysis) is a fundamental quantitative technique in analytical chemistry where the concentration of an analyte is determined by reacting it stoichiometrically with a solution of precisely known concentration (standard solution). Mastering gram equivalent weight derivations and the Law of Equivalence ($N_1 V_1 = N_2 V_2$) is essential for NEB numericals.`,
    sections: [
      {
        heading: '1. Primary Standards & Concentration Expressions',
        content: `### Primary Standard Substance Requirements:
1. Must be obtainable in high purity (> 99.9%) and known chemical composition.
2. Must be stable in air: non-hygroscopic, non-efflorescent, and resistant to atmospheric oxidation or CO₂ absorption.
3. Must possess a reasonably high equivalent weight to minimize weighing errors on balance.
4. Examples: Anhydrous Sodium Carbonate ($\\text{Na}_2\\text{CO}_3$), Oxalic Acid dihydrate ($(\\text{COOH})_2\\cdot 2\\text{H}_2\\text{O}$, Eq. wt = 63), Mohr's Salt ($\\text{FeSO}_4\\cdot(\\text{NH}_4)_2\\text{SO}_4\\cdot 6\\text{H}_2\\text{O}$, Eq. wt = 392).

### Concentration Terms:
1. **Molarity ($M$):** Moles of solute dissolved in 1 liter of solution:
   $$M = \\frac{\\text{Mass (g)}}{\\text{Molar Mass}} \\times \\frac{1000}{V\\text{ (mL)}}$$
2. **Normality ($N$):** Gram equivalent of solute dissolved in 1 liter of solution:
   $$N = \\frac{\\text{Mass (g)}}{\\text{Equivalent Weight (E)}} \\times \\frac{1000}{V\\text{ (mL)}}$$
3. **Fundamental Relationship:**
   $$\\text{Normality} = \\text{Molarity} \\times n$$`,
      },
      {
        heading: '2. Determination of Equivalent Weights',
        content: `1. **Acids:** $E = \\frac{\\text{Molar Mass}}{\\text{Basicity}}$ (e.g., $\\text{H}_2\\text{SO}_4: 98/2 = 49$).
2. **Bases:** $E = \\frac{\\text{Molar Mass}}{\\text{Acidity}}$ (e.g., $\\text{NaOH}: 40/1 = 40$).
3. **Potassium Permanganate ($\\text{KMnO}_4$) in Acidic Medium:**
   $$\\text{MnO}_4^- + 8\\text{H}^+ + 5e^- \\to \\text{Mn}^{2+} + 4\\text{H}_2\\text{O}$$
   $$E = \\frac{\\text{Molar Mass}}{5} = \\frac{158.04}{5} = 31.6\\text{ g/equiv}$$`,
      },
    ],
    definitions: [
      {
        term: 'Primary Standard',
        nepaliTerm: 'प्राथमिक स्तर पदार्थ',
        definition: 'A substance of known high purity used to prepare standard solutions directly by accurate weighing.',
      },
      {
        term: 'Law of Equivalence',
        nepaliTerm: 'तुल्यताको नियम',
        definition: 'Substances react in the ratio of their gram equivalent weights: N₁ V₁ = N₂ V₂.',
      },
    ],
    formulas: [
      {
        name: 'Normality Equation',
        latex: 'N = \\frac{w}{E} \\times \\frac{1000}{V\\text{ (mL)}}',
        explanation: 'Normality in terms of solute weight w, equivalent weight E, and volume V',
        units: 'N (g·equiv/L)',
      },
      {
        name: 'Law of Chemical Equivalence',
        latex: 'N_1 V_1 = N_2 V_2',
        explanation: 'Neutralization condition between reactants 1 and 2',
      },
    ],
    stepByStepExamples: [
      {
        problemStatement:
          'Calculate the mass of anhydrous sodium carbonate (Na2CO3) required to prepare 250 mL of 0.1 N solution (Molar mass of Na2CO3 = 106 g/mol).',
        given: ['V = 250 mL', 'N = 0.1 N', 'Molar mass = 106 g/mol', 'Basicity factor n = 2 => E = 106/2 = 53 g/equiv'],
        toFind: 'Weight of Na2CO3 w in grams',
        formulaUsed: 'w = (N × E × V) / 1000',
        solutionSteps: [
          'w = (0.1 × 53 × 250) / 1000',
          'w = 1325 / 1000 = 1.325 g',
        ],
        finalAnswer: 'Accurately 1.325 grams of Na2CO3 is required.',
      },
    ],
    quickRevisionPoints: [
      'Equivalent weight of KMnO4 is M/5 in acidic medium, M/3 in neutral/weakly alkaline medium, and M/1 in strongly alkaline medium.',
      'Normality = Molarity × n-factor.',
      'Phenolphthalein is suitable for strong acid vs strong base and weak acid vs strong base.',
      'Methyl orange is suitable for strong acid vs weak base.',
    ],
    commonMistakesToAvoid: [
      {
        mistake: 'Using molar mass instead of equivalent mass when calculating normality.',
        correction: 'Divide molar mass by n-factor to get equivalent weight E before using N = w/(E·V).',
        why: 'Normality is based on equivalent weights, while molarity is based on molar weights.',
      },
    ],
    keyGlossary: [
      { term: 'Titrant', definition: 'The standard reagent solution placed in the burette.' },
      { term: 'Equivalence Point', definition: 'The theoretical point where stoichiometrically equivalent quantities have reacted.' },
    ],
    sourceReferences: [
      {
        name: 'CDC Grade 12 Chemistry Specification Grid 9701',
        url: 'http://lib.moecdc.gov.np/',
        retrievedAt: '2026-10-23',
        license: 'public_curriculum',
      },
    ],
    status: 'verified',
    version: 1,
    author: 'NEB Notes Nepal Academic Team',
    lastUpdated: '2026-10-23',
    readTimeMinutes: 20,
  },

  // =========================================================================
  // 4. MATHEMATICS - Complex Numbers & De Moivre's Theorem (g12-mat-c03)
  // =========================================================================
  {
    id: 'note-g12-mat-c03',
    chapterId: 'g12-mat-c03',
    subjectId: 'g12-sci-math',
    grade: '12',
    stream: 'science',
    title: "Complex Numbers: De Moivre's Theorem, Roots of Complex Numbers & Cube Roots of Unity",
    summary:
      "Polar representation of complex numbers, proof and application of De Moivre's Theorem for integral and rational indices, extraction of roots, and properties of cube roots of unity (1, ω, ω²).",
    introduction: `Complex numbers extend the real number system by introducing the imaginary unit $i = \\sqrt{-1}$. Transforming Cartesian forms $z = x + iy$ into trigonometric polar forms $z = r(\\cos\\theta + i\\sin\\theta)$ enables the elegant multiplication, division, and root extraction provided by De Moivre's Theorem.`,
    sections: [
      {
        heading: "1. Polar Coordinates & Statement of De Moivre's Theorem",
        content: `Any non-zero complex number $z = x + iy$ can be uniquely expressed in polar form:
$$z = r(\\cos\\theta + i\\sin\\theta) = r e^{i\\theta}$$
where:
- Modulus: $r = |z| = \\sqrt{x^2 + y^2} \\ge 0$.
- Principal Argument: $\\theta = \\text{Arg}(z) = \\arctan\\left(\\frac{y}{x}\\right) \\in (-\\pi, \\pi]$.

### Statement of De Moivre's Theorem:
1. **For any integer $n$:**
   $$(\\cos\\theta + i\\sin\\theta)^n = \\cos(n\\theta) + i\\sin(n\\theta)$$
2. **For any rational number $p/q$ ($q \\ne 0$):**
   $$z_k = \\cos\\left(\\frac{2k\\pi + \\theta}{q}\\right) + i\\sin\\left(\\frac{2k\\pi + \\theta}{q}\\right), \\quad k = 0, 1, 2, \\dots, q - 1$$`,
      },
      {
        heading: '2. Cube Roots of Unity & Fundamental Algebraic Identities',
        content: `To solve $z^3 = 1$:
$$z_k = \\cos\\left(\\frac{2k\\pi}{3}\\right) + i\\sin\\left(\\frac{2k\\pi}{3}\\right), \\quad k = 0, 1, 2$$

- For $k = 0$: $z_0 = 1$.
- For $k = 1$: $z_1 = -\\frac{1}{2} + i\\frac{\\sqrt{3}}{2} = \\omega$.
- For $k = 2$: $z_2 = -\\frac{1}{2} - i\\frac{\\sqrt{3}}{2} = \\omega^2$.

### Core Properties:
1. $1 + \\omega + \\omega^2 = 0$
2. $\\omega^3 = 1, \\quad \\omega^{3n} = 1, \\quad \\omega^{3n+1} = \\omega, \\quad \\omega^{3n+2} = \\omega^2$
3. $\\overline{\\omega} = \\omega^2$ and $\\overline{\\omega^2} = \\omega$.`,
        callout: {
          type: 'tip',
          title: 'NEB Problem Solving Tip',
          text: 'Whenever you encounter expressions like $(1 - \\omega + \\omega^2)^n$, substitute $1 + \\omega^2 = -\\omega$ using $1 + \\omega + \\omega^2 = 0$. This immediately reduces the expression to $(-2\\omega)^n$!',
        },
      },
    ],
    definitions: [
      {
        term: "De Moivre's Theorem",
        nepaliTerm: 'डि मोइभरको प्रमेय',
        definition:
          'For any real number θ and integer n, (cos θ + i sin θ)ⁿ = cos(nθ) + i sin(nθ).',
      },
      {
        term: 'Cube Roots of Unity',
        nepaliTerm: 'एकका घनमूलहरू',
        definition: 'The three roots of the equation z³ = 1, namely 1, ω = (-1 + i√3)/2, and ω² = (-1 - i√3)/2.',
      },
    ],
    formulas: [
      {
        name: "De Moivre's Identity",
        latex: '(\\cos\\theta + i\\sin\\theta)^n = \\cos(n\\theta) + i\\sin(n\\theta)',
        explanation: 'Expands powers of trigonometric complex numbers',
      },
      {
        name: 'Cube Roots Sum Identity',
        latex: '1 + \\omega + \\omega^2 = 0',
        explanation: 'Sum of all three cube roots of unity is identically zero',
      },
    ],
    stepByStepExamples: [
      {
        problemStatement: 'Evaluate the value of (1 + ω - ω²)(1 - ω + ω²).',
        given: ['1 + ω + ω² = 0', '1 + ω = -ω²', '1 + ω² = -ω'],
        toFind: 'Numerical value of the product',
        formulaUsed: 'Substitute 1 + ω = -ω² and 1 + ω² = -ω',
        solutionSteps: [
          '(1 + ω - ω²) = (-ω² - ω²) = -2ω²',
          '(1 - ω + ω²) = (-ω - ω) = -2ω',
          'Product = (-2ω²) × (-2ω) = 4ω³ = 4(1) = 4',
        ],
        finalAnswer: 'The value is 4.',
      },
    ],
    quickRevisionPoints: [
      'Modulus |z| = √(x² + y²) represents distance from origin.',
      'Argument θ = arctan(y/x) must be adjusted for the correct quadrant.',
      'ω³ = 1, ω⁴ = ω, ω⁵ = ω².',
      'Cube roots of unity form an equilateral triangle inscribed in unit circle in Argand plane.',
    ],
    commonMistakesToAvoid: [
      {
        mistake: 'Forgetting that (cos θ - i sin θ)ⁿ = cos(nθ) - i sin(nθ).',
        correction: 'Write cos θ - i sin θ as cos(-θ) + i sin(-θ) before applying De Moivre.',
        why: 'Standard De Moivre requires a plus sign between real and imaginary parts.',
      },
    ],
    keyGlossary: [
      { term: 'Argand Plane', definition: 'A geometric plane where the horizontal axis represents real values and vertical axis represents imaginary values.' },
    ],
    sourceReferences: [
      {
        name: 'CDC Grade 12 Mathematics Ref 10062',
        url: 'http://lib.moecdc.gov.np/',
        retrievedAt: '2026-10-23',
        license: 'public_curriculum',
      },
    ],
    status: 'verified',
    version: 1,
    author: 'NEB Notes Nepal Academic Team',
    lastUpdated: '2026-10-23',
    readTimeMinutes: 20,
  },
];
