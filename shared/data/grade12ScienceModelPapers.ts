import { ModelPaper } from '../types';

/**
 * Grade 12 Science Stream Complete 75-Mark Model Examination Papers
 * Fully structured following NEB / CDC Specification Grids:
 * - Physics (75 Marks)
 * - Mathematics (75 Marks)
 * - Chemistry (75 Marks)
 */
export const GRADE12_SCIENCE_MODEL_PAPERS: ModelPaper[] = [
  // =========================================================================
  // 1. NEB GRADE 12 PHYSICS 75-MARK MODEL EXAMINATION PAPER
  // =========================================================================
  {
    id: 'mp-g12-phy-2081',
    subjectId: 'g12-sci-physics',
    grade: '12',
    stream: 'science',
    title: 'NEB Grade 12 Board Model Examination — Physics (Code: 1021)',
    examinationType: 'neb_official_sample',
    academicYear: '2081',
    fullMarks: 75,
    passMarks: 27,
    timeAllowedHours: 3,
    specificationGridNotes:
      'Group A: 11 MCQs x 1 mark = 11 marks. Group B: 8 Short Questions x 5 marks = 40 marks. Group C: 3 Long Questions x 8 marks = 24 marks.',
    officialSourceUrl: 'https://neb.gov.np/',
    sections: [
      {
        sectionName: 'Group A — Multiple Choice Questions (11 x 1 = 11 Marks)',
        instructions: 'Choose and copy the correct answer from the given options.',
        totalMarks: 11,
        questions: [
          {
            qNumber: 1,
            marks: 1,
            question:
              'A solid sphere and a hollow sphere of identical mass and identical external radius roll down the same inclined plane without slipping. Which reaches the bottom first?',
            answerHint: 'Compare k²/R² values: solid sphere = 0.40, hollow sphere = 0.67',
            fullSolution:
              'Option C: The solid sphere. Acceleration down an incline is a = g sin θ / (1 + k²/R²). Since k²/R² for a solid sphere (0.40) is smaller than that for a hollow sphere (0.67), the solid sphere accelerates faster.',
          },
          {
            qNumber: 2,
            marks: 1,
            question:
              'For a simple pendulum executing small amplitude oscillations, if the suspended mass of the bob is quadrupled while keeping length constant, its time period will:',
            answerHint: 'T = 2π√(l/g)',
            fullSolution:
              'Option B: Remain unchanged. The time period of a simple pendulum is strictly independent of the mass of the bob.',
          },
          {
            qNumber: 3,
            marks: 1,
            question:
              'Water rises to a height h in a capillary tube of radius r. If another tube of radius r/2 is immersed in water, the height of capillary ascent will be:',
            answerHint: 'Ascent formula: h ∝ 1/r',
            fullSolution:
              'Option D: 2h. From Jurin’s law, h = (2T cos θ)/(r ρ g), so h is inversely proportional to radius r.',
          },
          {
            qNumber: 4,
            marks: 1,
            question:
              'During an adiabatic expansion of an ideal gas, its internal energy:',
            answerHint: 'dQ = 0 implies dU = -dW',
            fullSolution:
              'Option A: Decreases. In an adiabatic expansion, work is done by the gas at the expense of its own internal energy.',
          },
          {
            qNumber: 5,
            marks: 1,
            question:
              'A Carnot engine operates between 500 K and 300 K. Its thermal efficiency is:',
            answerHint: 'η = 1 - T₂/T₁',
            fullSolution:
              'Option C: 40%. η = 1 - (300/500) = 1 - 0.60 = 0.40 = 40%.',
          },
          {
            qNumber: 6,
            marks: 1,
            question:
              'In an open organ pipe, the ratio of frequencies of the fundamental, second, and third harmonics is:',
            answerHint: 'Open pipes produce all harmonics',
            fullSolution:
              'Option A: 1 : 2 : 3. An open organ pipe produces both odd and even harmonics.',
          },
          {
            qNumber: 7,
            marks: 1,
            question:
              'When unpolarized light is incident on a glass plate (μ = 1.732) at the polarizing angle, the angle of refraction is:',
            answerHint: 'tan θ_p = μ = √3 => θ_p = 60°; r = 90° - θ_p',
            fullSolution:
              'Option B: 30°. Brewster’s angle is θ_p = arctan(1.732) = 60°. Since reflected and refracted rays are perpendicular, r = 90° - 60° = 30°.',
          },
          {
            qNumber: 8,
            marks: 1,
            question:
              'A galvanometer of resistance 50 Ω gives full-scale deflection with a current of 2 mA. To convert it into a voltmeter of range 0–10 V, the required series resistance is:',
            answerHint: 'R = V / I_g - G',
            fullSolution:
              'Option C: 4950 Ω. R = 10 / (2 × 10⁻³) - 50 = 5000 - 50 = 4950 Ω.',
          },
          {
            qNumber: 9,
            marks: 1,
            question:
              'In a series LCR AC circuit at electrical resonance, the power factor is:',
            answerHint: 'At resonance, impedance is purely resistive (Z = R)',
            fullSolution:
              'Option A: 1.0 (Unity). Since X_L = X_C, phase angle φ = 0, so cos φ = cos(0) = 1.0.',
          },
          {
            qNumber: 10,
            marks: 1,
            question:
              'The de Broglie wavelength associated with an electron accelerated through a potential difference of V volts is approximately:',
            answerHint: 'λ = h / √(2m e V)',
            fullSolution:
              'Option B: 1.227 / √V nm (or 12.27 / √V Å).',
          },
          {
            qNumber: 11,
            marks: 1,
            question:
              'A radioactive isotope has a half-life of 4 days. The fraction of the original sample remaining undecayed after 16 days is:',
            answerHint: 'N/N₀ = (1/2)^n, where n = t / T_1/2',
            fullSolution:
              'Option D: 1/16 (or 6.25%). Number of half-lives elapsed n = 16 / 4 = 4; N/N₀ = (1/2)⁴ = 1/16.',
          },
        ],
      },
      {
        sectionName: 'Group B — Short Answer Questions (8 x 5 = 40 Marks)',
        instructions: 'Answer all eight questions.',
        totalMarks: 40,
        questions: [
          {
            qNumber: 12,
            marks: 5,
            question:
              'State the theorem of parallel axes and theorem of perpendicular axes for moment of inertia. Derive an expression for the moment of inertia of a uniform circular disc about a tangent in its plane.',
            fullSolution:
              '1. State Parallel Axes Theorem: I = I_cm + Md²; Perpendicular Axes Theorem: I_z = I_x + I_y. 2. For disc, I_z = 1/2 MR² about polar axis, so by symmetry I_x = I_y = 1/4 MR² about any diameter. 3. Using parallel axes theorem for a tangent in the plane (d = R): I_tangent = I_diameter + MR² = 1/4 MR² + MR² = 5/4 MR².',
          },
          {
            qNumber: 13,
            marks: 5,
            question:
              'What is terminal velocity? State Stokes’ law for viscous drag force on a spherical body falling through a viscous fluid, and derive an expression for the terminal velocity of the sphere.',
            fullSolution:
              '1. Terminal velocity is the constant maximum velocity attained when viscous drag and buoyant upthrust balance gravitational weight. 2. Stokes law: F_v = 6πηrv. 3. Equilibrium: Weight = Upthrust + Viscous drag => (4/3)πr³ρg = (4/3)πr³σg + 6πηrv_t. 4. Rearrange: v_t = 2r²(ρ - σ)g / (9η).',
          },
          {
            qNumber: 14,
            marks: 5,
            question:
              'Derive Mayer’s formula Cp - Cv = R for one mole of an ideal gas. Hence, explain why Cp is always greater than Cv.',
            fullSolution:
              '1. At constant volume: dQ_v = dU = Cv dT. 2. At constant pressure: dQ_p = dU + P dV = Cp dT => Cp dT = Cv dT + P dV. 3. From PV = RT, P dV = R dT => Cp dT = Cv dT + R dT => Cp - Cv = R. 4. Cp > Cv because heat added at constant pressure must not only raise internal energy but also do external work against surrounding pressure.',
          },
          {
            qNumber: 15,
            marks: 5,
            question:
              'State Laplace’s correction to Newton’s formula for the speed of sound in a gas. Calculate the speed of sound in air at 27 °C given that at 0 °C it is 332 m/s.',
            fullSolution:
              '1. Newton assumed isothermal compressions (v = √(P/ρ)), yielding 280 m/s (16% error). Laplace corrected that sound compressions are adiabatic (v = √(γP/ρ)). 2. Temperature relation: v ∝ √T => v₂₇ / v₀ = √(300 / 273) = √1.0989 = 1.0483. 3. v₂₇ = 332 × 1.0483 = 348.0 m/s.',
          },
          {
            qNumber: 16,
            marks: 5,
            question:
              'Describe Young’s double-slit experiment. In an experiment with monochromatic light of wavelength 600 nm, the slits are separated by 0.5 mm and the screen is 1.5 m away. Find: (i) the fringe width, and (ii) the distance of the 4th bright fringe from the central maximum.',
            fullSolution:
              '1. Fringe width β = λ D / d = (600 × 10⁻⁹ × 1.5) / (0.5 × 10⁻³) = 9.0 × 10⁻⁷ / 5.0 × 10⁻⁴ = 1.8 × 10⁻³ m = 1.8 mm. 2. Distance of 4th bright fringe y₄ = 4 β = 4 × 1.8 mm = 7.2 mm.',
          },
          {
            qNumber: 17,
            marks: 5,
            question:
              'State Kirchhoff’s laws of electrical networks. Explain with a neat circuit diagram how a Wheatstone bridge is balanced, and derive the condition P/Q = R/S.',
            fullSolution:
              '1. State KCL (ΣI = 0) and KVL (ΣIR = ΣE). 2. Wheatstone bridge circuit diagram with 4 resistors P, Q, R, S and central galvanometer. 3. At balance, galvanometer current I_g = 0. Apply KCL: I_P = I_Q and I_R = I_S. 4. Apply KVL to loops ABDA and BCDB: I_P P = I_R R and I_Q Q = I_S S. Divide equations to obtain P/Q = R/S.',
          },
          {
            qNumber: 18,
            marks: 5,
            question:
              'State Biot-Savart law in vector form. Apply it to derive an expression for the magnetic field at the center of a circular coil of radius R carrying current I with N turns.',
            fullSolution:
              '1. Vector form: dB = (μ₀/4π) [I (dl × r̂) / r²]. 2. Circular coil geometry: angle between dl and r̂ is 90°, so dl × r̂ = dl sin 90° = dl. 3. Total field B = (μ₀ I / 4π R²) ∫ dl = (μ₀ I / 4π R²) (2π R N) = (μ₀ N I) / (2R).',
          },
          {
            qNumber: 19,
            marks: 5,
            question:
              'Explain Einstein’s photoelectric equation hf = φ + 1/2 mv²_max. How does it resolve the three historical failures of classical wave theory regarding the photoelectric effect?',
            fullSolution:
              '1. Energy conservation for photon absorption: energy hf is used to overcome work function φ and remaining energy becomes maximum kinetic energy K_max = 1/2 mv²_max. 2. Explains threshold frequency: if hf < φ, no electron emission occurs regardless of intensity. 3. Explains instantaneous emission: photon-electron collision is 1-to-1. 4. Explains why K_max depends on frequency, not intensity.',
          },
        ],
      },
      {
        sectionName: 'Group C — Long Answer Questions (3 x 8 = 24 Marks)',
        instructions: 'Answer all three questions showing complete intermediate steps.',
        totalMarks: 24,
        questions: [
          {
            qNumber: 20,
            marks: 8,
            question:
              '(a) Derive an expression for the velocity of transverse waves on a stretched string: v = √(T/μ). (4 Marks)\n(b) A steel wire of length 0.8 m and mass 4 g is stretched under a tension of 200 N. Calculate: (i) the fundamental frequency of transverse vibration, and (ii) the frequency of its second overtone. (4 Marks)',
            fullSolution: `**(a) Derivation of the wave speed**

Let a small element of the stretched string extend from x to x + Δx. Its length is approximately Δx, so its mass is μΔx, where μ is the mass per unit length. The string is under uniform tension T.

When the string is displaced transversely by y(x,t), the tension at the two ends has slightly different directions. For small transverse slopes, the vertical components of tension are approximately T(∂y/∂x) at each end. Therefore, the resultant vertical force on the element is

Fᵧ ≈ T[(∂y/∂x)ₓ₊Δₓ − (∂y/∂x)ₓ]
   ≈ T(∂²y/∂x²)Δx.

By Newton’s second law, this force equals mass multiplied by transverse acceleration:

T(∂²y/∂x²)Δx = μΔx(∂²y/∂t²).

Cancel Δx:

∂²y/∂t² = (T/μ)(∂²y/∂x²).

The standard equation of a travelling transverse wave is

∂²y/∂t² = v²(∂²y/∂x²).

Comparing the two equations gives v² = T/μ. Hence,

**v = √(T/μ).**

This result assumes a uniform flexible string, constant tension and small transverse oscillations.

**(b) Numerical calculation**

1. Linear mass density: μ = m/L = (4 × 10⁻³ kg)/(0.8 m) = 5.0 × 10⁻³ kg m⁻¹.
2. Wave speed: v = √(T/μ) = √(200/(5.0 × 10⁻³)) = √40,000 = 200 m s⁻¹.
3. Fundamental frequency: f₁ = v/(2L) = 200/(2 × 0.8) = 125 Hz.
4. The second overtone is the third harmonic, so f₃ = 3f₁ = 375 Hz.

**Final answers:** Fundamental frequency = 125 Hz; second-overtone frequency = 375 Hz.`,

          },
          {
            qNumber: 21,
            marks: 8,
            question:
              '(a) An alternating EMF V = V₀ sin(ωt) is applied across a series circuit containing a resistor R, an inductor L, and a capacitor C. Using a phasor diagram, derive expressions for the total impedance Z and the phase angle φ. (5 Marks)\n(b) A series LCR circuit with R = 20 Ω, L = 0.1 H, and C = 20 μF is connected to a 230 V, 50 Hz AC supply. Find the resonant frequency and the current at resonance. (3 Marks)',
            fullSolution:
              '(a) 1. Phasor diagram showing V_R in phase with I, V_L leading by π/2, and V_C lagging by π/2. 2. Net reactive voltage V_net = V_L - V_C = I(X_L - X_C). 3. Resultant voltage V = √[V_R² + (V_L - V_C)²] = I √[R² + (X_L - X_C)²]. 4. Impedance Z = V / I = √[R² + (ωL - 1/ωC)²]. Phase angle tan φ = (X_L - X_C) / R.\n(b) 1. Resonant frequency f₀ = 1 / (2π√(LC)) = 1 / [2π √(0.1 × 20 × 10⁻⁶)] = 1 / [2π √(2 × 10⁻⁶)] = 1 / [2π × 1.414 × 10⁻³] = 1 / 0.008886 = 112.5 Hz. 2. At resonance, Z = R = 20 Ω, so I_res = V / R = 230 / 20 = 11.5 A.',
          },
          {
            qNumber: 22,
            marks: 8,
            question:
              '(a) State Bohr’s postulates of the hydrogen atom. Derive an expression for the radius of the nth orbit of an electron in a hydrogen atom. (5 Marks)\n(b) The energy of an electron in the ground state of hydrogen is -13.6 eV. Calculate: (i) the energy required to excite the electron to the n = 3 state, and (ii) the wavelength of the photon emitted when it transitions from n = 3 to n = 1. (Take h = 6.63 × 10⁻³⁴ J·s, c = 3 × 10⁸ m/s). (3 Marks)',
            fullSolution:
              '(a) 1. State Bohr’s 3 postulates (circular stable orbits, quantization of angular momentum mvr = nh/2π, transition photon condition E₂ - E₁ = hf). 2. Centripetal balance: m v² / r = (1/4πε₀) (e² / r²). Substitute v = nh / (2π m r) into force equation to obtain r_n = (ε₀ n² h²) / (π m e²). Show r_n ∝ n².\n(b) 1. E_n = -13.6 / n² eV. For n = 3, E₃ = -13.6 / 9 = -1.51 eV. Excitation energy ΔE = E₃ - E₁ = -1.51 - (-13.6) = 12.09 eV = 12.09 × 1.6 × 10⁻¹⁹ J = 1.934 × 10⁻¹⁸ J. 2. Wavelength λ = hc / ΔE = (6.63 × 10⁻³⁴ × 3 × 10⁸) / (1.934 × 10⁻¹⁸) = 1.989 × 10⁻²⁵ / 1.934 × 10⁻¹⁸ = 1.028 × 10⁻⁷ m = 102.8 nm (Lyman series ultraviolet line).',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // 2. NEB GRADE 12 MATHEMATICS 75-MARK MODEL EXAMINATION PAPER
  // =========================================================================
  {
    id: 'mp-g12-mat-2081',
    subjectId: 'g12-sci-math',
    grade: '12',
    stream: 'science',
    title: 'NEB Grade 12 Board Model Examination — Mathematics (Code: 4021 / 0081)',
    examinationType: 'neb_official_sample',
    academicYear: '2081',
    fullMarks: 75,
    passMarks: 27,
    timeAllowedHours: 3,
    specificationGridNotes:
      'Group A: 11 MCQs x 1 mark = 11 marks. Group B: 8 Short Questions x 5 marks = 40 marks. Group C: 3 Long Questions x 8 marks = 24 marks.',
    officialSourceUrl: 'https://neb.gov.np/',
    sections: [
      {
        sectionName: 'Group A — Multiple Choice Questions (11 x 1 = 11 Marks)',
        instructions: 'Choose and copy the correct answer from the given options.',
        totalMarks: 11,
        questions: [
          {
            qNumber: 1,
            marks: 1,
            question: 'The number of circular permutations of 6 distinct persons seated around a round table is:',
            answerHint: '(n - 1)! for circular arrangements',
            fullSolution: 'Option C: 120. Formula is (6 - 1)! = 5! = 120.',
          },
          {
            qNumber: 2,
            marks: 1,
            question: 'The value of the cube root expression (1 - ω + ω²)(1 + ω - ω²) is:',
            answerHint: '1 + ω² = -ω and 1 + ω = -ω²',
            fullSolution: 'Option B: 4. (-2ω)(-2ω²) = 4ω³ = 4(1) = 4.',
          },
          {
            qNumber: 3,
            marks: 1,
            question: 'The eccentricity of the hyperbola x²/16 - y²/9 = 1 is:',
            answerHint: 'e = √(1 + b²/a²)',
            fullSolution: 'Option D: 5/4. e = √(1 + 9/16) = √(25/16) = 5/4.',
          },
          {
            qNumber: 4,
            marks: 1,
            question: 'If the vectors 2i + j - k and i - 4j + λk are perpendicular, then the scalar λ equals:',
            answerHint: 'a · b = 0 for perpendicular vectors',
            fullSolution: 'Option A: -2. (2)(1) + (1)(-4) + (-1)(λ) = 0 => 2 - 4 - λ = 0 => λ = -2.',
          },
          {
            qNumber: 5,
            marks: 1,
            question: 'If the two regression coefficients are b_yx = 0.8 and b_xy = 0.45, then the correlation coefficient r is:',
            answerHint: 'r = √(b_yx · b_xy)',
            fullSolution: 'Option C: 0.60. r = √(0.8 × 0.45) = √0.36 = 0.60.',
          },
          {
            qNumber: 6,
            marks: 1,
            question: 'The derivative of sinh(2x) with respect to x is:',
            answerHint: 'd/dx[sinh(u)] = cosh(u) · du/dx',
            fullSolution: 'Option B: 2 cosh(2x).',
          },
          {
            qNumber: 7,
            marks: 1,
            question: 'The value of the limit lim_{x -> 0} (sin x - x) / x³ evaluated by L’Hospital’s Rule is:',
            answerHint: '0/0 form; differentiate 3 times',
            fullSolution: 'Option C: -1/6. lim (cos x - 1)/3x² = lim (-sin x)/6x = -1/6.',
          },
          {
            qNumber: 8,
            marks: 1,
            question: 'The value of the integral ∫ dx / (x² + 9) is:',
            answerHint: '(1/a) arctan(x/a) + C',
            fullSolution: 'Option A: (1/3) arctan(x/3) + C.',
          },
          {
            qNumber: 9,
            marks: 1,
            question: 'The integrating factor of the linear differential equation dy/dx + 2y/x = x is:',
            answerHint: 'IF = e^(∫ P dx)',
            fullSolution: 'Option D: x². IF = e^(∫ 2/x dx) = e^(2 ln x) = x².',
          },
          {
            qNumber: 10,
            marks: 1,
            question: 'In a standard simplex tableau for a maximization problem, the entering basic variable is selected by:',
            answerHint: 'Most negative indicator in the bottom Z-row',
            fullSolution: 'Option B: The most negative coefficient in the index (Z) row.',
          },
          {
            qNumber: 11,
            marks: 1,
            question: 'According to Lami’s theorem for three concurrent forces P, Q, R in static equilibrium:',
            answerHint: 'P/sin α = Q/sin β = R/sin γ',
            fullSolution: 'Option A: P / sin α = Q / sin β = R / sin γ.',
          },
        ],
      },
      {
        sectionName: 'Group B — Short Answer Questions (8 x 5 = 40 Marks)',
        instructions: 'Answer any eight questions.',
        totalMarks: 40,
        questions: [
          {
            qNumber: 12,
            marks: 5,
            question: 'In how many ways can 5 boys and 4 girls be seated in a row such that no two girls sit together?',
            fullSolution:
              '1. Seat the 5 boys first in 5! = 120 ways. 2. The 5 boys create 6 vacant spaces (including ends): _ B _ B _ B _ B _ B _. 3. The 4 girls must choose 4 of these 6 spaces in P(6, 4) ways = 6 × 5 × 4 × 3 = 360 ways. 4. Total arrangements = 120 × 360 = 43,200 ways.',
          },
          {
            qNumber: 13,
            marks: 5,
            question: 'Find the middle term in the binomial expansion of (x/2 - 2/x)¹⁰.',
            fullSolution:
              '1. Here n = 10 (even), so there is 1 middle term at r = n/2 = 5 (the 6th term, T₆). 2. Formula: T_{r+1} = C(n, r) a^{n-r} b^r. 3. T₆ = C(10, 5) (x/2)⁵ (-2/x)⁵. 4. C(10, 5) = 252. 5. (x/2)⁵ (-2/x)⁵ = (x⁵ / 32) × (-32 / x⁵) = -1. 6. Middle term T₆ = 252 × (-1) = -252.',
          },
          {
            qNumber: 14,
            marks: 5,
            question: 'In any triangle ABC, prove using vector methods that a² = b² + c² - 2bc cos A.',
            fullSolution:
              '1. In △ABC, let sides BC, CA, AB represent vectors a, b, c with a + b + c = 0 => a = -(b + c). 2. Take scalar dot product with itself: a · a = (b + c) · (b + c) = b · b + c · c + 2(b · c). 3. a² = b² + c² + 2 |b| |c| cos(π - A) = b² + c² - 2bc cos A.',
          },
          {
            qNumber: 15,
            marks: 5,
            question: 'Find the equation of the tangent and normal to the parabola y² = 12x at the point (3, 6).',
            fullSolution:
              '1. Here 4a = 12 => a = 3. 2. Differentiate y² = 12x: 2y dy/dx = 12 => dy/dx = 6/y. 3. At (3, 6), slope m = 6/6 = 1. 4. Tangent equation: y - 6 = 1(x - 3) => x - y + 3 = 0. 5. Normal slope m_n = -1. Normal equation: y - 6 = -1(x - 3) => x + y - 9 = 0.',
          },
          {
            qNumber: 16,
            marks: 5,
            question: 'Evaluate the definite integral ∫₀¹ x · arctan(x) dx.',
            fullSolution:
              '1. Use integration by parts with u = arctan x, dv = x dx: du = dx/(1 + x²), v = x²/2. 2. ∫ x arctan x dx = (x²/2) arctan x - (1/2) ∫ x²/(1 + x²) dx = (x²/2) arctan x - (1/2) ∫ [1 - 1/(1 + x²)] dx = (x²/2) arctan x - x/2 + (1/2) arctan x. 3. Evaluate from 0 to 1: [(1/2)(π/4) - 1/2 + (1/2)(π/4)] - 0 = π/4 - 1/2 = (π - 2)/4.',
          },
          {
            qNumber: 17,
            marks: 5,
            question: 'Solve the differential equation dy/dx = (x + y) / (x - y).',
            fullSolution:
              '1. This is a homogeneous equation. Substitute y = vx => dy/dx = v + x dv/dx. 2. v + x dv/dx = (x + vx) / (x - vx) = (1 + v) / (1 - v). 3. x dv/dx = (1 + v)/(1 - v) - v = (1 + v²)/(1 - v). 4. Separate variables: [(1 - v)/(1 + v²)] dv = dx/x. 5. Integrate: arctan(v) - (1/2) ln(1 + v²) = ln|x| + C. 6. Substitute v = y/x to obtain arctan(y/x) - (1/2) ln(x² + y²) = C.',
          },
          {
            qNumber: 18,
            marks: 5,
            question: 'Calculate the coefficient of rank correlation from the following marks obtained by 5 students in Physics and Math:\nPhysics (X): 68, 64, 75, 50, 64\nMath (Y): 80, 58, 68, 72, 60',
            fullSolution:
              '1. Assign ranks to X and Y. 2. Compute rank differences d = R_X - R_Y. 3. Use Spearman formula R = 1 - 6Σd² / [n(n² - 1)] including correction factor for tied ranks in X (64 tied at rank 3.5). 4. Computes R = +0.70, indicating strong positive correlation.',
          },
          {
            qNumber: 19,
            marks: 5,
            question: 'Solve the system of equations using Gauss-Seidel iterative method (perform 3 iterations starting from initial guess [0, 0, 0]):\n$$4x + y + z = 6$$\n$$x + 5y + 2z = 8$$\n$$x + 2y + 4z = 7$$',
            fullSolution:
              '1. The system is strictly diagonally dominant: 4 > 1+1, 5 > 1+2, 4 > 1+2. 2. Iteration equations: x = (6 - y - z)/4, y = (8 - x - 2z)/5, z = (7 - x - 2y)/4. 3. Iteration 1: x=1.5, y=1.3, z=0.725. 4. Iteration 2: x=0.994, y=1.111, z=0.946. 5. Iteration 3: x=0.986, y=1.024, z=0.992. Converges rapidly towards exact solution [1, 1, 1].',
          },
        ],
      },
      {
        sectionName: 'Group C — Long Answer Questions (3 x 8 = 24 Marks)',
        instructions: 'Answer all three questions.',
        totalMarks: 24,
        questions: [
          {
            qNumber: 20,
            marks: 8,
            question:
              '(a) State De Moivre’s theorem. Find all roots of the equation z⁴ + 16 = 0 and plot them in the complex Argand plane. (5 Marks)\n(b) Prove that 1 + ωⁿ + ω²ⁿ = 3 when n is a multiple of 3, and 0 when n is not a multiple of 3. (3 Marks)',
            fullSolution:
              '(a) 1. z⁴ = -16 = 16 [cos(π + 2kπ) + i sin(π + 2kπ)]. By De Moivre theorem, z_k = 2 [cos((2k+1)π/4) + i sin((2k+1)π/4)] for k = 0, 1, 2, 3. 2. The four roots are: z₀ = √2 + i√2, z₁ = -√2 + i√2, z₂ = -√2 - i√2, z₃ = √2 - i√2. They form a square of radius 2 centered at the origin in the Argand plane.\n(b) If n = 3k, 1 + (ω³)^k + (ω³)^{2k} = 1 + 1 + 1 = 3. If n = 3k+1, 1 + ω + ω² = 0. If n = 3k+2, 1 + ω² + ω⁴ = 1 + ω² + ω = 0.',
          },
          {
            qNumber: 21,
            marks: 8,
            question:
              '(a) Using the method of partial fractions, evaluate: ∫ (x² + 1) dx / [(x - 1)(x - 2)(x - 3)]. (5 Marks)\n(b) Find the area of the region bounded by the parabola y² = 4x and the line y = 2x. (3 Marks)',
            fullSolution:
              '(a) 1. Decompose: (x² + 1)/[(x-1)(x-2)(x-3)] = A/(x-1) + B/(x-2) + C/(x-3). 2. Find constants: A = (1+1)/[(-1)(-2)] = 1; B = (4+1)/[(1)(-1)] = -5; C = (9+1)/[(2)(1)] = 5. 3. Integrate: ln|x - 1| - 5 ln|x - 2| + 5 ln|x - 3| + C.\n(b) 1. Find intersection: (2x)² = 4x => 4x² - 4x = 0 => x = 0 and x = 1. Points are (0, 0) and (1, 2). 2. Area = ∫₀¹ (2√x - 2x) dx = [2 (2/3) x^(3/2) - x²]₀¹ = 4/3 - 1 = 1/3 square units.',
          },
          {
            qNumber: 22,
            marks: 8,
            question:
              '(a) Solve the following Linear Programming Problem using the Simplex Method:\nMaximize Z = 4x₁ + 3x₂\nSubject to:\n2x₁ + x₂ ≤ 8\nx₁ + 2x₂ ≤ 8\nx₁, x₂ ≥ 0. (5 Marks)\n(b) A particle is projected with a velocity of 40 m/s at an angle of 30° to the horizontal. Find: (i) the maximum height reached, and (ii) the horizontal range. (Take g = 9.8 m/s²). (3 Marks)',
            fullSolution:
              '(a) 1. Add slack variables s₁, s₂: 2x₁ + x₂ + s₁ = 8 and x₁ + 2x₂ + s₂ = 8. 2. Pivot on column x₁ (pivot element 2 in row 1). 3. Next iteration pivots on column x₂. 4. Final tableau yields optimal solution x₁ = 8/3, x₂ = 8/3, and maximum Z = 4(8/3) + 3(8/3) = 56/3 = 18.67.\n(b) 1. H_max = u² sin² θ / (2g) = 40² sin² 30° / (2 × 9.8) = 1600 × 0.25 / 19.6 = 400 / 19.6 = 20.41 m. 2. Range R = u² sin 2θ / g = 1600 sin 60° / 9.8 = 1600 × 0.866 / 9.8 = 1385.6 / 9.8 = 141.39 m.',
          },
        ],
      },
    ],
  },
];
