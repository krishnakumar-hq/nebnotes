import { ModelPaper } from '../types';

/**
 * Grade 11 Science Stream Complete 75-Mark Model Examination Papers
 * Fully structured following NEB / CDC Specification Grids:
 * - Group A: 11 × 1 = 11 Marks
 * - Group B: 8 × 5 = 40 Marks
 * - Group C: 3 × 8 = 24 Marks
 * Total: 75 Marks
 */
export const GRADE11_SCIENCE_MODEL_PAPERS: ModelPaper[] = [
  // =========================================================================
  // 1. NEB GRADE 11 PHYSICS 75-MARK MODEL PAPER
  // =========================================================================
  {
    id: 'mp-g11-phy-2081',
    subjectId: 'g11-sci-physics',
    grade: '11',
    stream: 'science',
    title: 'NEB Grade 11 Board Model Examination — Physics (Code: 1011)',
    examinationType: 'neb_official_sample',
    academicYear: '2081',
    fullMarks: 75,
    passMarks: 27,
    timeAllowedHours: 3,
    specificationGridNotes:
      'Conforms to NEB Grade 11 Physics Specification Grid: Group A (11 × 1 = 11 MCQs), Group B (8 × 5 = 40 Marks Short Answer Questions with derivations/numericals), Group C (3 × 8 = 24 Marks Comprehensive Long Answer Questions).',
    officialSourceUrl: 'https://www.collegenp.com/uploads/pdf/2026/06/neb-class-11-physics-book.pdf',
    sections: [
      {
        sectionName: 'Group A [Multiple Choice Questions — 11 × 1 = 11 Marks]',
        instructions: 'Choose the correct option for each question.',
        totalMarks: 11,
        questions: [
          {
            qNumber: 1,
            marks: 1,
            question:
              'Which of the following pairs of physical quantities have the exact same dimensional formula?',
            answerHint: 'Compare [ML²T⁻²] quantities.',
            fullSolution:
              'Torque ($\\tau = r \\times F$) and Work ($W = F \\cdot s$) both have dimensions $[M L^2 T^{-2}]$.',
          },
          {
            qNumber: 2,
            marks: 1,
            question:
              'If the dot product and cross product of two non-zero vectors $\\vec{A}$ and $\\vec{B}$ have equal magnitude ($|\\vec{A} \\cdot \\vec{B}| = |\\vec{A} \\times \\vec{B}|$), the angle $\\theta$ between them is:',
            answerHint: 'AB cos θ = AB sin θ => tan θ = 1.',
            fullSolution:
              '$$AB\\cos\\theta = AB\\sin\\theta \\implies \\tan\\theta = 1 \\implies \\theta = 45^\\circ$$',
          },
          {
            qNumber: 3,
            marks: 1,
            question:
              'A ball is thrown at an angle $\\theta = 45^\\circ$ with kinetic energy $E$. What is its kinetic energy at the highest point of its trajectory?',
            answerHint: 'At peak, speed is u cos θ = u / √2.',
            fullSolution:
              '$$K_{\\text{peak}} = \\frac{1}{2}m(u\\cos 45^\\circ)^2 = \\frac{1}{2}m\\left(\\frac{u}{\\sqrt{2}}\\right)^2 = \\frac{1}{2}\\left(\\frac{1}{2}mu^2\\right) = \\frac{E}{2}$$',
          },
          {
            qNumber: 4,
            marks: 1,
            question:
              'The angle of banking for a curved road of radius $r$ designed for speed $v$ is given by:',
            answerHint: 'Centripetal balance.',
            fullSolution:
              '$$\\tan\\theta = \\frac{v^2}{rg}$$',
          },
          {
            qNumber: 5,
            marks: 1,
            question:
              'If the radius of the Earth were to shrink by $1\\%$ with mass remaining unchanged, the acceleration due to gravity on its surface would:',
            answerHint: 'g = GM / R² => Δg/g ≈ -2 ΔR/R.',
            fullSolution:
              '$$\\frac{\\Delta g}{g} \\approx -2\\frac{\\Delta R}{R} = -2(-1\\%) = +2\\% \\quad (\\text{Increases by approximately } 2\\%)$$',
          },
          {
            qNumber: 6,
            marks: 1,
            question:
              'The ratio of coefficients of cubical expansion ($\\gamma$) to linear expansion ($\\alpha$) for an isotropic solid is:',
            answerHint: 'γ = 3α.',
            fullSolution:
              '$$\\frac{\\gamma}{\\alpha} = 3 : 1$$',
          },
          {
            qNumber: 7,
            marks: 1,
            question:
              'If the absolute temperature of an ideal gas is quadrupled ($T \\rightarrow 4T$), its root-mean-square speed $c_{\\text{rms}}$ increases by a factor of:',
            answerHint: 'c_rms proportional to √T.',
            fullSolution:
              '$$c_{\\text{rms}} \\propto \\sqrt{T} \\implies c_{\\text{new}} = \\sqrt{4} c_{\\text{old}} = 2 c_{\\text{old}} \\quad (\\text{Doubles})$$',
          },
          {
            qNumber: 8,
            marks: 1,
            question:
              'A ray of light passes through an equilateral triangular glass prism ($A = 60^\\circ$) at minimum deviation. If the refractive index of the glass is $\\sqrt{3}$, the angle of minimum deviation $\\delta_m$ is:',
            answerHint: 'Use μ = sin((A+δm)/2) / sin(A/2).',
            fullSolution:
              '$$\\sqrt{3} = \\frac{\\sin((60^\\circ + \\delta_m)/2)}{\\sin 30^\\circ} = \\frac{\\sin((60^\\circ + \\delta_m)/2)}{0.5}$$\n$$\\sin\\left(\\frac{60^\\circ + \\delta_m}{2}\\right) = \\frac{\\sqrt{3}}{2} = \\sin 60^\\circ \\implies \\frac{60^\\circ + \\delta_m}{2} = 60^\\circ \\implies \\delta_m = 60^\\circ$$',
          },
          {
            qNumber: 9,
            marks: 1,
            question:
              'Two thin convex lenses of focal lengths $20\\text{ cm}$ and $30\\text{ cm}$ are placed in direct contact. The power of the lens combination is:',
            answerHint: 'P = P₁ + P₂.',
            fullSolution:
              '$$P_1 = \\frac{100}{20} = +5\\text{ D}, \\quad P_2 = \\frac{100}{30} = +3.33\\text{ D}$$\n$$P_{\\text{eq}} = 5 + 3.33 = +8.33\\text{ D}$$',
          },
          {
            qNumber: 10,
            marks: 1,
            question:
              'The capacitance of a parallel plate capacitor does NOT depend on:',
            answerHint: 'C = ε₀ A / d.',
            fullSolution:
              'Capacitance depends on plate area $A$, plate separation $d$, and permittivity of the dielectric medium $\\epsilon$. It does NOT depend on the applied potential difference $V$ across the plates.',
          },
          {
            qNumber: 11,
            marks: 1,
            question:
              'Kirchhoff’s First Law (Current Law, $\\sum I = 0$) at an electrical junction is a direct consequence of the conservation of:',
            answerHint: 'Conservation of charge.',
            fullSolution:
              'Kirchhoff’s Junction Rule is a direct consequence of the conservation of electrical charge.',
          },
        ],
      },
      {
        sectionName: 'Group B [Short Answer Questions — 8 × 5 = 40 Marks]',
        instructions: 'Answer all eight questions. Show all derivations and steps.',
        totalMarks: 40,
        questions: [
          {
            qNumber: 12,
            marks: 5,
            question:
              'Derive the expression for the horizontal range and maximum height of an oblique projectile. Show that the horizontal range is maximum when projected at 45°.',
            fullSolution:
              'Oblique projectile derivations: $H = \\frac{u^2\\sin^2\\theta}{2g}$, $R = \\frac{u^2\\sin 2\\theta}{g}$. Range is maximum when $\\sin 2\\theta = 1 \\implies \\theta = 45^\\circ$, with $R_{\\max} = \\frac{u^2}{g}$.',
          },
          {
            qNumber: 13,
            marks: 5,
            question:
              'State Newton’s second law of motion and deduce $\\vec{F} = m\\vec{a}$. Define impulse of a force and state the impulse-momentum theorem.',
            fullSolution:
              'Newton’s 2nd law: $\\vec{F} = \\frac{d\\vec{p}}{dt} = \\frac{d(m\\vec{v})}{dt} = m\\frac{d\\vec{v}}{dt} = m\\vec{a}$. Impulse $J = \\int \\vec{F} dt = \\Delta \\vec{p} = m(\\vec{v} - \\vec{u})$.',
          },
          {
            qNumber: 14,
            marks: 5,
            question:
              'Define escape velocity. Derive the formula for the escape velocity of a body from the surface of Earth: $v_e = \\sqrt{2gR} \\approx 11.2\\text{ km/s}$.',
            fullSolution:
              'Work done to move mass $m$ from surface $R$ to infinity: $W = \\int_R^\\infty \\frac{GMm}{r^2} dr = \\frac{GMm}{R}$. Equating to kinetic energy $\\frac{1}{2}m v_e^2 = \\frac{GMm}{R} \\implies v_e = \\sqrt{\\frac{2GM}{R}} = \\sqrt{2gR} \\approx 11.2\\text{ km/s}$.',
          },
          {
            qNumber: 15,
            marks: 5,
            question:
              'Define the coefficients of linear ($\\alpha$), superficial ($\\beta$), and cubical ($\\gamma$) expansion of a solid. Prove geometrically that $\\beta = 2\\alpha$ and $\\gamma = 3\\alpha$.',
            fullSolution:
              'Consider a cube of side $L_0$. At temperature $\\Delta \\theta$, $L = L_0(1+\\alpha\\Delta\\theta)$. Volume $V = L^3 = L_0^3(1+\\alpha\\Delta\\theta)^3 \\approx V_0(1+3\\alpha\\Delta\\theta)$. By definition $V = V_0(1+\\gamma\\Delta\\theta) \\implies \\gamma = 3\\alpha$. Similarly $A = L^2 \\approx A_0(1+2\\alpha\\Delta\\theta) \\implies \\beta = 2\\alpha$.',
          },
          {
            qNumber: 16,
            marks: 5,
            question:
              'Derive the formula for the pressure exerted by an ideal gas $P = \\frac{1}{3}\\rho \\overline{c^2}$ based on the kinetic molecular theory.',
            fullSolution: `**Derivation from kinetic theory**

Consider N molecules, each of mass m, in a cubical container of side l and volume V = l³. For one molecule with x-component of velocity cₓ, the momentum change when it strikes a wall perpendicular to the x-axis and rebounds elastically is 2mcₓ.

The time between successive collisions with the same wall is 2l/cₓ. Therefore, the average force exerted by this molecule on that wall is

F₁ = (2mcₓ)/(2l/cₓ) = mcₓ²/l.

For all molecules, the total force on the wall is F = (m/l)Σcₓ². Since the wall area is l², pressure is

P = F/l² = (m/l³)Σcₓ² = (Nm/V) overline(cₓ²).

Molecular motion is random, so the mean-square velocity is equally distributed among the three perpendicular directions:

overline(cₓ²) = overline(c²)/3.

Hence,

P = (Nm/3V) overline(c²).

The gas density is ρ = Nm/V and the mean-square speed is overline(c²) = c_rms². Therefore,

**P = (1/3)ρ overline(c²) = (1/3)ρ c_rms².**

This is the required kinetic-theory expression.`,
          },
          {
            qNumber: 17,
            marks: 5,
            question:
              'Derive the minimum deviation formula for a triangular glass prism: $\\mu = \\frac{\\sin\\left(\\frac{A+\\delta_m}{2}\\right)}{\\sin(A/2)}$.',
            fullSolution:
              'At minimum deviation: $i_1 = i_2 = i$ and $r_1 = r_2 = r$. Since $r_1 + r_2 = A \\implies 2r = A \\implies r = A/2$. Deviation $\\delta_m = 2i - A \\implies i = (A+\\delta_m)/2$. By Snell’s Law: $\\mu = \\frac{\\sin i}{\\sin r} = \\frac{\\sin((A+\\delta_m)/2)}{\\sin(A/2)}$.',
          },
          {
            qNumber: 18,
            marks: 5,
            question:
              'Derive the Lens Maker’s Formula for a thin convex lens: $\\frac{1}{f} = (\\mu - 1)\\left(\\frac{1}{R_1} - \\frac{1}{R_2}\\right)$.',
            fullSolution: `**Derivation of the lens maker’s formula**

Consider a thin lens of refractive index μ in air. Let R₁ and R₂ be the signed radii of curvature of the first and second spherical surfaces. Let u be the object distance and v₁ be the image distance produced by refraction at the first surface. The image from the first surface acts as the object for the second surface; let the final image distance be v.

For refraction at the first spherical surface (air to glass),

μ/v₁ − 1/u = (μ − 1)/R₁.  ...(1)

For refraction at the second spherical surface (glass to air),

1/v − μ/u₂ = (1 − μ)/R₂.  ...(2)

For a thin lens, the separation of the two surfaces is negligible, so the intermediate image distance and the object distance for the second surface have equal magnitude in the Cartesian sign convention (u₂ ≈ v₁). Adding (1) and (2) eliminates the intermediate image term:

1/v − 1/u = (μ − 1)(1/R₁ − 1/R₂).

For an object at infinity, 1/u = 0 and the image is formed at the focal point, so 1/v = 1/f. Therefore,

**1/f = (μ − 1)(1/R₁ − 1/R₂).**

This is the lens maker’s formula for a thin lens in air. The radii must be assigned signs consistently with the Cartesian sign convention.`,
          },
          {
            qNumber: 19,
            marks: 5,
            question:
              'Derive an expression for the capacitance of a parallel plate capacitor with plate area $A$ and separation $d$. What is the effect of inserting a dielectric slab of constant $K$?',
            fullSolution:
              'Electric field $E = \\frac{\\sigma}{\\epsilon_0} = \\frac{Q}{\\epsilon_0 A}$. Potential difference $V = Ed = \\frac{Q d}{\\epsilon_0 A}$. Capacitance $C_0 = \\frac{Q}{V} = \\frac{\\epsilon_0 A}{d}$. With dielectric slab: $C = \\frac{K \\epsilon_0 A}{d} = K C_0$ (Capacitance increases by factor $K$).',
          },
        ],
      },
      {
        sectionName: 'Group C [Long Answer Questions — 3 × 8 = 24 Marks]',
        instructions: 'Answer all three questions with complete derivations, labeled diagrams, and numerical calculations.',
        totalMarks: 24,
        questions: [
          {
            qNumber: 20,
            marks: 8,
            question:
              '(a) State the Work-Energy Theorem. Prove it for a one-dimensional variable force $F(x)$. [5 Marks]\n(b) A bullet of mass $20\\text{ g}$ moving with velocity $300\\text{ m/s}$ penetrates $10\\text{ cm}$ into a wooden block before coming to rest. Find the average resisting force exerted by the block. [3 Marks]',
            fullSolution:
              '(a) Work-Energy Theorem states that the net work done on a body by all forces equals the change in its kinetic energy: $W_{\\text{net}} = \\Delta K$.\nProof: $W = \\int_{x_1}^{x_2} F \\, dx = \\int_{x_1}^{x_2} m\\frac{dv}{dt} dx = \\int_{x_1}^{x_2} m v \\frac{dv}{dx} dx = \\int_{v_1}^{v_2} m v \\, dv = \\left[ \\frac{1}{2}mv^2 \\right]_{v_1}^{v_2} = \\frac{1}{2}mv_2^2 - \\frac{1}{2}mv_1^2 = \\Delta K$.\n\n(b) Given: $m = 20\\text{ g} = 0.02\\text{ kg}$, $u = 300\\text{ m/s}$, $v = 0$, $s = 10\\text{ cm} = 0.1\\text{ m}$.\nWork done by resisting force: $W = -F_{\\text{avg}} s = \\Delta K = 0 - \\frac{1}{2}mu^2$.\n$F_{\\text{avg}} = \\frac{mu^2}{2s} = \\frac{0.02 \\times (300)^2}{2 \\times 0.1} = \\frac{0.02 \\times 90,000}{0.2} = \\frac{1800}{0.2} = 9,000\\text{ N}$.',
          },
          {
            qNumber: 21,
            marks: 8,
            question:
              '(a) Derive the expression for the energy stored in a charged capacitor: $U = \\frac{1}{2}CV^2 = \\frac{Q^2}{2C}$. [5 Marks]\n(b) A $12\\text{ \\mu F}$ capacitor is charged to a potential of $50\\text{ V}$ and then connected in parallel with an uncharged $6\\text{ \\mu F}$ capacitor. Calculate the common potential and the loss of electrostatic energy. [3 Marks]',
            fullSolution:
              '(a) Work done in adding small charge $dq$ at potential $V = q/C$:\n$dW = V dq = \\frac{q}{C} dq$.\nTotal work done to charge from $0$ to $Q$:\n$W = \\int_0^Q \\frac{q}{C} dq = \\frac{Q^2}{2C} = \\frac{1}{2}CV^2 = \\frac{1}{2}QV$.\nThis work is stored as electrostatic potential energy $U$.\n\n(b) Given: $C_1 = 12\\text{ \\mu F}$, $V_1 = 50\\text{ V}$, $C_2 = 6\\text{ \\mu F}$, $V_2 = 0$.\nCommon potential $V_c = \\frac{C_1 V_1 + C_2 V_2}{C_1 + C_2} = \\frac{12 \\times 50 + 0}{12 + 6} = \\frac{600}{18} \\approx 33.33\\text{ V}$.\nInitial energy $U_i = \\frac{1}{2} C_1 V_1^2 = \\frac{1}{2} (12 \\times 10^{-6}) (50)^2 = 6 \\times 10^{-6} \\times 2500 = 0.015\\text{ J}$.\nFinal energy $U_f = \\frac{1}{2}(C_1 + C_2)V_c^2 = \\frac{1}{2} (18 \\times 10^{-6}) (33.33)^2 = 9 \\times 10^{-6} \\times 1111.1 = 0.010\\text{ J}$.\nEnergy lost in spark/heat: $\\Delta U = U_i - U_f = 0.015 - 0.010 = 0.005\\text{ J} = 5.0\\text{ mJ}$.',
          },
          {
            qNumber: 22,
            marks: 8,
            question:
              '(a) State Kirchhoff’s laws of electrical networks. Explain their physical foundation. [4 Marks]\n(b) Using Kirchhoff’s laws, deduce the condition for balance in a Wheatstone Bridge circuit: $\\frac{P}{Q} = \\frac{R}{S}$. [4 Marks]',
            fullSolution:
              '(a) Kirchhoff’s First Law (Current Rule): $\\sum I = 0$ at any node. Basis: Conservation of charge.\nKirchhoff’s Second Law (Voltage Rule): $\\sum \\Delta V = \\sum E - \\sum IR = 0$ around any closed mesh. Basis: Conservation of energy.\n\n(b) In a Wheatstone bridge consisting of resistors $P, Q, R, S$:\nWhen galvanometer current $I_g = 0$ (balanced bridge), potential at $B$ equals potential at $D$ ($V_B = V_D$).\nIn loop ABDA: $I_1 P - I_2 R = 0 \\implies I_1 P = I_2 R \\dots (1)$.\nIn loop BCDB: $I_1 Q - I_2 S = 0 \\implies I_1 Q = I_2 S \\dots (2)$.\nDividing equation (1) by equation (2):\n$$\\frac{I_1 P}{I_1 Q} = \\frac{I_2 R}{I_2 S} \\implies \\frac{P}{Q} = \\frac{R}{S}$$',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // 2. NEB GRADE 11 ENVIRONMENT SCIENCE 75-MARK MODEL PAPER
  // =========================================================================
  {
    id: 'mp-g11-env-2081',
    subjectId: 'g11-sci-env',
    grade: '11',
    stream: 'science',
    title: 'NEB Grade 11 Board Model Examination — Environment Science (Code: 4131)',
    examinationType: 'neb_official_sample',
    academicYear: '2081',
    fullMarks: 75,
    passMarks: 27,
    timeAllowedHours: 3,
    specificationGridNotes:
      'Exact replication of the official CDC Grade 11 Environment Science Model Question Paper: Group A (11 × 1 = 11 VSAQs), Group B (8 × 5 = 40 Marks SAQs), Group C (3 × 8 = 24 Marks LAQs).',
    officialSourceUrl: 'https://www.collegenp.com/uploads/pdf/2021/07/class-11-environment-science-model-question.pdf',
    sections: [
      {
        sectionName: 'Group A [Very Short Answer Questions — 11 × 1 = 11 Marks]',
        instructions: 'Answer all eleven questions in one or two sentences.',
        totalMarks: 11,
        questions: [
          {
            qNumber: 1,
            marks: 1,
            question: 'Define K-selected species and give one example of such a population.',
            fullSolution: 'K-selected species are organisms adapted to stable environments near carrying capacity (K) that produce few, large offspring with high parental investment (e.g. Asian Elephant, *Elephas maximus*).',
          },
          {
            qNumber: 2,
            marks: 1,
            question: 'Name two predominant tree species found in the subtropical forests of Nepal.',
            fullSolution: 'Two predominant tree species of subtropical forests in Nepal are *Schima wallichii* (Chilaune) and *Castanopsis indica* (Katus).',
          },
          {
            qNumber: 3,
            marks: 1,
            question: 'What is the WHO guideline threshold value for Arsenic in drinking water, and what is the permissible standard in Nepal?',
            fullSolution: 'The WHO guideline limit for Arsenic in drinking water is 0.01 mg/L (10 ppb), while the Nepal National Standard allows up to 0.05 mg/L (50 ppb).',
          },
          {
            qNumber: 4,
            marks: 1,
            question: 'State two agricultural crops that grow favourably in acidic soils with pH below 7.',
            fullSolution: 'Two agricultural crops that grow well in acidic soils (pH < 7) are Tea (*Camellia sinensis*) and Potato (*Solanum tuberosum*).',
          },
          {
            qNumber: 5,
            marks: 1,
            question: 'What is meant by the carrying capacity of an ecosystem?',
            fullSolution: 'Carrying capacity (K) is the maximum population size of a species that an environment can sustain indefinitely under available food, water, and shelter constraints.',
          },
          {
            qNumber: 6,
            marks: 1,
            question: 'State Lindeman’s 10% law of trophic energy transfer.',
            fullSolution: 'Lindeman’s 10% Law states that only approximately 10% of the energy entering a trophic level is transferred to and assimilated into the next higher trophic level; 90% is dissipated as metabolic respiration.',
          },
          {
            qNumber: 7,
            marks: 1,
            question: 'Mention the administrative district and prominent lake feature of Rara National Park.',
            fullSolution: 'Rara National Park is situated in Mugu District (Karnali Province) and features Rara Lake, the largest freshwater lake in Nepal located at an altitude of 2,990 m.',
          },
          {
            qNumber: 8,
            marks: 1,
            question: 'What is the primary conservation objective of the Annapurna Conservation Area Project (ACAP)?',
            fullSolution: 'The primary objective of ACAP is participatory integrated conservation and development, empowering local communities to protect biodiversity while benefiting directly from sustainable eco-tourism revenue.',
          },
          {
            qNumber: 9,
            marks: 1,
            question: 'Distinguish between point and non-point sources of water pollution with examples.',
            fullSolution: 'A point source discharges pollutants from a single, identifiable conduit (e.g. factory effluent pipe), whereas a non-point source originates from diffuse, widespread areas (e.g. agricultural runoff).',
          },
          {
            qNumber: 10,
            marks: 1,
            question: 'What is PM2.5, and why does it pose a more severe health threat than PM10?',
            fullSolution: 'PM2.5 consists of fine airborne particles ≤ 2.5 µm in diameter; it poses a greater health threat because it bypasses upper respiratory filtration to penetrate deep into pulmonary alveoli and enter the bloodstream directly.',
          },
          {
            qNumber: 11,
            marks: 1,
            question: 'List the five consecutive stages of the Disaster Risk Management (DRM) cycle.',
            fullSolution: 'The five stages of the Disaster Risk Management cycle are: (1) Prevention, (2) Mitigation, (3) Preparedness, (4) Response, and (5) Recovery (Reconstruction).',
          },
        ],
      },
      {
        sectionName: 'Group B [Short Answer Questions — 8 × 5 = 40 Marks]',
        instructions: 'Answer all eight questions.',
        totalMarks: 40,
        questions: [
          {
            qNumber: 12,
            marks: 5,
            question: 'Explain Earth as a thermodynamically closed system with respect to energy influx and matter conservation. Discuss the environmental implications of this concept.',
            fullSolution: 'Refer to full solution in `q-g11-env-mq-12`.',
          },
          {
            qNumber: 13,
            marks: 5,
            question: 'Differentiate between mutualism, commensalism, and parasitism. Provide one concrete biological example found in Nepal for each type of interspecific interaction.',
            fullSolution: 'Refer to full solution in `q-g11-env-mq-13`.',
          },
          {
            qNumber: 14,
            marks: 5,
            question: 'Compare eco-centric and anthropocentric philosophies in natural resource management. Which approach is more sustainable for biodiversity conservation in Nepal and why?',
            fullSolution: 'Refer to full solution in `q-g11-env-mq-14`.',
          },
          {
            qNumber: 15,
            marks: 5,
            question: 'Highlight the key ecological characteristics, biodiversity values, and conservation challenges of Rara National Park and Annapurna Conservation Area (ACAP).',
            fullSolution: 'Refer to full solution in `q-g11-env-mq-15`.',
          },
          {
            qNumber: 16,
            marks: 5,
            question: 'Analyze the major sources, meteorological factors, and environmental impacts of severe winter air pollution in Kathmandu Valley. Suggest three actionable mitigation measures.',
            fullSolution: 'Refer to full solution in `q-g11-env-mq-16`.',
          },
          {
            qNumber: 17,
            marks: 5,
            question: 'Explain the five phases of the Disaster Risk Management Cycle with concrete applications in managing landslide and earthquake disasters in Nepal.',
            fullSolution: 'Refer to full solution in `q-g11-env-mq-17`.',
          },
          {
            qNumber: 18,
            marks: 5,
            question: 'Explain the 3R principle of municipal solid waste management. How can aerobic composting and vermicomposting be applied to solve the urban organic waste crisis in Nepal?',
            fullSolution: 'Refer to full solution in `q-g11-env-mq-18`.',
          },
          {
            qNumber: 19,
            marks: 5,
            question: 'Discuss the ecological, hydrological, and socio-economic significance of Ramsar wetland sites in Nepal, citing Koshi Tappu and Jagdishpur Reservoir.',
            fullSolution: 'Refer to full solution in `q-g11-env-mq-19`.',
          },
        ],
      },
      {
        sectionName: 'Group C [Long Answer Questions — 3 × 8 = 24 Marks]',
        instructions: 'Answer all three long questions with diagrams and frameworks.',
        totalMarks: 24,
        questions: [
          {
            qNumber: 20,
            marks: 8,
            question: 'Describe in detail the structural components (biotic and abiotic) and functional processes (energy flow and ecological pyramids) of a freshwater pond ecosystem. Illustrate the food chain and describe how energy diminishes across trophic levels.',
            fullSolution: 'Refer to full solution in `q-g11-env-mq-20`.',
          },
          {
            qNumber: 21,
            marks: 8,
            question: 'Critically analyze the primary drivers of environmental degradation in Nepal (deforestation, soil erosion, climate change in the Himalayas, and unplanned urbanization). Propose comprehensive sustainable policy frameworks aligned with Nepal’s National Climate Change Policy.',
            fullSolution: 'Refer to full solution in `q-g11-env-mq-21`.',
          },
          {
            qNumber: 22,
            marks: 8,
            question: 'Explain the key physicochemical parameters of water quality testing: Dissolved Oxygen (DO), Biochemical Oxygen Demand (BOD), Chemical Oxygen Demand (COD), pH, Turbidity, and Arsenic. Describe the analytical principles, standard thresholds, and their ecological significance.',
            fullSolution: 'Refer to full solution in `q-g11-env-mq-22`.',
          },
        ],
      },
    ],
  },
];
