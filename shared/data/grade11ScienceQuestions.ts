import { SolvedQuestion } from '../types';
import { GRADE11_MATH_SOLUTIONS_UNIT1 } from './grade11MathematicsSolutionsUnit1';
import { GRADE11_MATH_SOLUTIONS_UNIT2TO4 } from './grade11MathematicsSolutionsUnit2to4';
import { GRADE11_MATH_SOLUTIONS_CALCULUS } from './grade11MathematicsSolutionsCalculus';
import { GRADE11_MATH_SOLUTIONS_APPLIED } from './grade11MathematicsSolutionsApplied';

export { GRADE11_MATH_SOLUTIONS_UNIT1 } from './grade11MathematicsSolutionsUnit1';
export { GRADE11_MATH_SOLUTIONS_UNIT2TO4 } from './grade11MathematicsSolutionsUnit2to4';
export { GRADE11_MATH_SOLUTIONS_CALCULUS } from './grade11MathematicsSolutionsCalculus';
export { GRADE11_MATH_SOLUTIONS_APPLIED } from './grade11MathematicsSolutionsApplied';

/**
 * Grade 11 Science Stream Solved Questions Library
 * Complete worked solutions conforming to NCF 2076 & NEB Specification Grids.
 * Includes all 22 official Environment Science Model Questions with full pedagogical answers,
 * and the complete Grade 11 Mathematics Solution Manual across all 22 chapters / 8 units.
 */
export const GRADE11_SCIENCE_QUESTIONS: SolvedQuestion[] = [
  ...GRADE11_MATH_SOLUTIONS_UNIT1,
  ...GRADE11_MATH_SOLUTIONS_UNIT2TO4,
  ...GRADE11_MATH_SOLUTIONS_CALCULUS,
  ...GRADE11_MATH_SOLUTIONS_APPLIED,
  // =========================================================================
  // 1. PHYSICS - Mechanics (Kinematics & Projectile Motion)
  // =========================================================================
  {
    id: 'q-g11-phy-proj-01',
    chapterId: 'g11-phy-c03',
    subjectId: 'g11-sci-physics',
    grade: '11',
    stream: 'science',
    type: 'numerical',
    questionText:
      'A projectile is fired from the ground with an initial velocity of $40\\text{ m/s}$ at an angle of $60^\\circ$ above the horizontal. Taking $g = 9.8\\text{ m/s}^2$, calculate:\n(a) The time taken to reach the maximum height.\n(b) The maximum vertical height reached above ground.\n(c) The total horizontal range.\n(d) The velocity (magnitude and direction) of the projectile $2.0\\text{ seconds}$ after launch.',
    marks: 5,
    difficulty: 'medium',
    curriculumRef: 'NEB Grade 11 Physics Model Paper 2080 (Mechanics - 5 Marks)',
    isModelQuestion: true,
    pastExamYear: 2080,
    givenData: [
      'Initial velocity u = 40 m/s',
      'Projection angle θ = 60° (cos 60° = 0.5, sin 60° = √3/2 ≈ 0.8660)',
      'Acceleration due to gravity g = 9.8 m/s²',
      'Time elapsed for part (d): t = 2.0 s',
    ],
    toCalculateOrProve: '(a) t_up, (b) H_max, (c) R, (d) v and α at t = 2.0 s',
    relevantFormula:
      't_{up} = \\frac{u\\sin\\theta}{g}, \\quad H = \\frac{u^2\\sin^2\\theta}{2g}, \\quad R = \\frac{u^2\\sin 2\\theta}{g}, \\quad v_x = u\\cos\\theta, \\quad v_y = u\\sin\\theta - gt',
    intermediateSteps: [
      'Step 1: Calculate components of initial velocity:',
      'u_x = u cos 60° = 40 × 0.5 = 20 m/s',
      'u_y = u sin 60° = 40 × 0.8660 = 34.64 m/s',
      'Step 2: Time to reach maximum height (t_up):',
      't_up = u_y / g = 34.64 / 9.8 ≈ 3.535 s',
      'Step 3: Maximum vertical height H:',
      'H = (u_y)² / (2g) = (34.64)² / (2 × 9.8) = 1199.93 / 19.6 ≈ 61.22 m',
      'Step 4: Horizontal Range R:',
      'R = u² sin(120°) / g = (1600 × 0.8660) / 9.8 = 1385.64 / 9.8 ≈ 141.39 m',
      'Step 5: Velocity at t = 2.0 s:',
      'v_x = 20 m/s (remains constant)',
      'v_y = u_y - gt = 34.64 - (9.8 × 2.0) = 34.64 - 19.6 = 15.04 m/s',
      'Resultant speed v = √(v_x² + v_y²) = √(20² + 15.04²) = √(400 + 226.20) = √626.20 ≈ 25.02 m/s',
      'Direction angle with horizontal: tan α = v_y / v_x = 15.04 / 20 = 0.752 => α = arctan(0.752) ≈ 36.95° above horizontal.',
    ],
    finalAnswer:
      '(a) Time to maximum height = 3.53 s; (b) Maximum height H = 61.22 m; (c) Horizontal range R = 141.39 m; (d) Velocity at t = 2 s is 25.02 m/s directed at 36.95° above the horizontal.',
    conclusionOrNote:
      'Since t = 2.0 s < t_up (3.53 s), the projectile is still ascending at this instant.',
    status: 'verified',
    sourceReferences: [
      {
        name: 'NEB Grade 11 Physics Model Paper 2080',
        url: 'https://www.collegenp.com/uploads/pdf/2026/06/neb-class-11-physics-book.pdf',
        retrievedAt: '2026-10-23',
        license: 'public_curriculum',
      },
    ],
  },

  // =========================================================================
  // 2. PHYSICS - Circular Motion (Banking of Roads)
  // =========================================================================
  {
    id: 'q-g11-phy-circ-01',
    chapterId: 'g11-phy-c06',
    subjectId: 'g11-sci-physics',
    grade: '11',
    stream: 'science',
    type: 'derivation',
    questionText:
      'Why are curved roads banked? Derive the mathematical expression for the optimum angle of banking of a curved road of radius $r$ designed for vehicles travelling at speed $v$, neglecting friction. What happens if the speed of the vehicle exceeds this designed optimum value?',
    marks: 5,
    difficulty: 'medium',
    curriculumRef: 'CDC Physics Syllabus (Mechanics - Circular Motion)',
    isModelQuestion: true,
    givenData: ['Radius of curved track = r', 'Designed safe velocity = v', 'Acceleration due to gravity = g'],
    toCalculateOrProve: 'tan θ = v² / (rg) and behavior at higher speeds',
    relevantFormula: '\\tan\\theta = \\frac{v^2}{rg}',
    intermediateSteps: [
      'Step 1: Explain necessity of banking:',
      'When a vehicle negotiates a curved level road, the necessary centripetal force is provided solely by the static friction between tyres and road. Friction is unreliable in wet or icy conditions and causes severe tyre wear. To eliminate dependence on friction, the outer edge of the curved road is raised relative to the inner edge, a technique called banking.',
      'Step 2: Resolve normal reaction forces:',
      'Let the road be banked at angle θ with horizontal. The normal reaction R exerted by the road on the vehicle of mass m is inclined at angle θ to the vertical.',
      'Resolving R into rectangular components:',
      '- Vertical component R cos θ balances the weight mg of the vehicle: R cos θ = mg ... (1)',
      '- Horizontal component R sin θ acts towards the centre of the circular curve, supplying the centripetal force: R sin θ = m v² / r ... (2)',
      'Step 3: Derive banking angle:',
      'Dividing equation (2) by equation (1):',
      '(R sin θ) / (R cos θ) = (m v² / r) / (mg)',
      'tan θ = v² / (rg) => θ = arctan(v² / rg)',
      'Step 4: Analyze speed exceeding optimum designed velocity:',
      'If vehicle speed v\' > v, the inward component R sin θ is insufficient to provide the required centripetal force m(v\')²/r. The vehicle tends to skid outward up the incline. Static friction directed down the incline comes into play to prevent skidding. If speed exceeds the maximum frictional threshold, the vehicle skids off the track.',
    ],
    finalAnswer:
      'The optimum banking angle is \\theta = \\tan^{-1}\\left(\\frac{v^2}{rg}\\right). If speed exceeds this value, inward static friction prevents skidding up to a maximum safe limit v_{max} = \\sqrt{rg\\left(\\frac{\\tan\\theta + \\mu}{1 - \\mu\\tan\\theta}\\right)}.',
    conclusionOrNote:
      'Notice that the banking angle θ is independent of the mass of the vehicle; cars and heavy trucks share the exact same optimum banking angle.',
    status: 'verified',
    sourceReferences: [
      {
        name: 'CDC Grade 11 Physics Curriculum & Model Papers',
        url: 'http://lib.moecdc.gov.np/elibrary/pages/download.php?direct=1&noattach=true&ref=9701&ext=pdf&k=',
        retrievedAt: '2026-10-23',
        license: 'public_curriculum',
      },
    ],
  },

  // =========================================================================
  // 3. MATHEMATICS - Pair of Straight Lines Proof
  // =========================================================================
  {
    id: 'q-g11-mat-pair-01',
    chapterId: 'g11-mat-c09',
    subjectId: 'g11-sci-math',
    grade: '11',
    stream: 'science',
    type: 'derivation',
    questionText:
      'Prove that the homogeneous equation of second degree $ax^2 + 2hxy + by^2 = 0$ represents two straight lines passing through the origin. Hence, prove that the angle $\\theta$ between the two lines is given by $\\tan\\theta = \\pm \\frac{2\\sqrt{h^2 - ab}}{a + b}$, and state the conditions for perpendicularity and coincidence.',
    marks: 6,
    difficulty: 'hard',
    curriculumRef: 'NEB Grade 11 Mathematics Specification Grid (Coordinate Geometry - 6 Marks)',
    isModelQuestion: true,
    pastExamYear: 2079,
    givenData: ['Homogeneous quadratic equation: ax² + 2hxy + by² = 0, with b ≠ 0'],
    toCalculateOrProve: 'tan θ = ± 2√(h² - ab) / (a + b); condition for θ = 90° and θ = 0°',
    relevantFormula: '\\tan\\theta = \\pm \\frac{m_1 - m_2}{1 + m_1 m_2}',
    intermediateSteps: [
      'Step 1: Divide ax² + 2hxy + by² = 0 by x²:',
      'b(y/x)² + 2h(y/x) + a = 0',
      'Let m = y/x be the slope of lines passing through the origin (y = mx):',
      'bm² + 2hm + a = 0',
      'Since this is a quadratic equation in m, it has two roots m₁ and m₂ representing slopes of two distinct lines y = m₁x and y = m₂x.',
      'By Vieta relations for quadratic roots:',
      'm₁ + m₂ = -2h / b',
      'm₁ m₂ = a / b',
      'Step 2: Difference between roots (m₁ - m₂):',
      '(m₁ - m₂)² = (m₁ + m₂)² - 4m₁m₂ = (-2h/b)² - 4(a/b) = 4(h² - ab) / b²',
      'm₁ - m₂ = ± 2√(h² - ab) / b',
      'Step 3: Formula for angle θ between two straight lines with slopes m₁ and m₂:',
      'tan θ = ± (m₁ - m₂) / (1 + m₁ m₂)',
      'tan θ = ± [2√(h² - ab) / b] / [1 + a/b] = ± [2√(h² - ab) / b] / [(a + b) / b]',
      'tan θ = ± 2√(h² - ab) / (a + b)',
      'Step 4: Conditions:',
      '(a) Lines are Perpendicular (θ = 90°): cot 90° = 0 => (a + b) / [2√(h² - ab)] = 0 => a + b = 0.',
      'Therefore, coefficient of x² + coefficient of y² = 0.',
      '(b) Lines are Coincident (θ = 0°): tan 0° = 0 => 2√(h² - ab) = 0 => h² - ab = 0 => h² = ab.',
    ],
    finalAnswer:
      'Proved that \\tan\\theta = \\pm \\frac{2\\sqrt{h^2 - ab}}{a + b}. Condition for perpendicularity is a + b = 0; condition for coincidence is h^2 = ab.',
    status: 'verified',
    sourceReferences: [
      {
        name: 'CDC Grade 11 Mathematics Curriculum',
        url: 'http://lib.moecdc.gov.np/elibrary/pages/download.php?direct=1&noattach=true&ref=10062&ext=pdf&k=',
        retrievedAt: '2026-10-23',
        license: 'public_curriculum',
      },
    ],
  },

  // =========================================================================
  // 4. MATHEMATICS - Calculus (Integration by Parts)
  // =========================================================================
  {
    id: 'q-g11-mat-int-01',
    chapterId: 'g11-mat-c15',
    subjectId: 'g11-sci-math',
    grade: '11',
    stream: 'science',
    type: 'numerical',
    questionText: 'Evaluate the indefinite integral $\\int x^2 e^{3x} \\, dx$ using the method of integration by parts.',
    marks: 4,
    difficulty: 'medium',
    curriculumRef: 'NEB Grade 11 Mathematics Calculus Unit (Anti-Derivatives)',
    isModelQuestion: true,
    givenData: ['Integrand: I = ∫ x² e^(3x) dx'],
    toCalculateOrProve: 'Evaluate integral using ILATE rule',
    relevantFormula: '\\int u v \\, dx = u \\int v \\, dx - \\int \\left( \\frac{du}{dx} \\int v \\, dx \\right) dx',
    intermediateSteps: [
      'Step 1: Choose u and v by ILATE rule (Algebraic x² comes before Exponential e^(3x)):',
      'u = x² => du/dx = 2x',
      'v = e^(3x) => ∫ v dx = (1/3) e^(3x)',
      'Step 2: Apply first integration by parts:',
      'I = x² [ (1/3) e^(3x) ] - ∫ [ 2x · (1/3) e^(3x) ] dx',
      'I = (1/3) x² e^(3x) - (2/3) ∫ x e^(3x) dx',
      'Step 3: Integrate I₁ = ∫ x e^(3x) dx by parts again:',
      'u₁ = x => du₁/dx = 1',
      'v₁ = e^(3x) => ∫ v₁ dx = (1/3) e^(3x)',
      'I₁ = x [ (1/3) e^(3x) ] - ∫ [ 1 · (1/3) e^(3x) ] dx',
      'I₁ = (1/3) x e^(3x) - (1/3) [ (1/3) e^(3x) ] = (1/3) x e^(3x) - (1/9) e^(3x)',
      'Step 4: Substitute I₁ back into main integral I:',
      'I = (1/3) x² e^(3x) - (2/3) [ (1/3) x e^(3x) - (1/9) e^(3x) ] + C',
      'I = (1/3) x² e^(3x) - (2/9) x e^(3x) + (2/27) e^(3x) + C',
      'Factor out (1/27) e^(3x):',
      'I = \\frac{e^{3x}}{27}\\left(9x^2 - 6x + 2\\right) + C',
    ],
    finalAnswer: '\\int x^2 e^{3x} \\, dx = \\frac{e^{3x}}{27}\\left(9x^2 - 6x + 2\\right) + C',
    conclusionOrNote: 'Differentiating the result with product rule yields x² e^(3x), confirming accuracy.',
    status: 'verified',
    sourceReferences: [
      {
        name: 'CDC Grade 11 Mathematics Textbook',
        url: 'http://lib.moecdc.gov.np/elibrary/pages/download.php?direct=1&noattach=true&ref=10062&ext=pdf&k=',
        retrievedAt: '2026-10-23',
        license: 'public_curriculum',
      },
    ],
  },

  // =========================================================================
  // 5. CHEMISTRY - Stoichiometry & Limiting Reactant
  // =========================================================================
  {
    id: 'q-g11-chem-stoich-01',
    chapterId: 'g11-chem-c01',
    subjectId: 'g11-sci-chem',
    grade: '11',
    stream: 'science',
    type: 'numerical',
    questionText:
      '$50.0\\text{ g}$ of Nitrogen gas ($\\text{N}_2$) and $10.0\\text{ g}$ of Hydrogen gas ($\\text{H}_2$) are mixed and reacted to produce Ammonia ($\\text{NH}_3$) under Haber process conditions:\n$$\\text{N}_2(g) + 3\\text{H}_2(g) \\rightarrow 2\\text{NH}_3(g)$$\n(a) Identify the limiting reactant.\n(b) Calculate the maximum mass of ammonia formed in grams.\n(c) Calculate the mass of the excess reactant remaining unreacted.',
    marks: 5,
    difficulty: 'medium',
    curriculumRef: 'NEB Grade 11 Chemistry Specification Grid (Stoichiometry - 5 Marks)',
    isModelQuestion: true,
    givenData: [
      'Mass of N₂ = 50.0 g, Molar mass of N₂ = 28.02 g/mol',
      'Mass of H₂ = 10.0 g, Molar mass of H₂ = 2.016 g/mol',
      'Molar mass of NH₃ = 17.03 g/mol',
    ],
    toCalculateOrProve: '(a) Limiting reactant, (b) Mass of NH₃ produced, (c) Mass of excess reactant unreacted',
    relevantFormula: 'n = m / M, \\quad \\text{Stoichiometric ratio: } 1 \\text{ mol N}_2 : 3 \\text{ mol H}_2 \\rightarrow 2 \\text{ mol NH}_3',
    intermediateSteps: [
      'Step 1: Calculate moles of initial reactants:',
      'Moles of N₂ = 50.0 / 28.02 ≈ 1.7844 mol',
      'Moles of H₂ = 10.0 / 2.016 ≈ 4.9603 mol',
      'Step 2: Determine limiting reactant using stoichiometric ratio:',
      'Required H₂ for 1.7844 mol N₂ = 1.7844 × 3 = 5.3532 mol H₂.',
      'Since only 4.9603 mol H₂ is available (< 5.3532 mol required), Hydrogen gas (H₂) is the limiting reactant.',
      'Step 3: Calculate moles and mass of NH₃ produced based on H₂:',
      'Moles of NH₃ produced = 4.9603 × (2/3) = 3.3069 mol',
      'Mass of NH₃ = 3.3069 mol × 17.03 g/mol ≈ 56.32 g',
      'Step 4: Calculate unreacted mass of excess reactant (N₂):',
      'Moles of N₂ consumed = 4.9603 / 3 = 1.6534 mol',
      'Moles of N₂ remaining = 1.7844 - 1.6534 = 0.1310 mol',
      'Mass of N₂ remaining = 0.1310 mol × 28.02 g/mol ≈ 3.67 g',
      'Verification check: Total initial mass = 50.0 + 10.0 = 60.0 g; Total final mass = 56.32 g (NH₃) + 3.67 g (N₂) = 59.99 g ≈ 60.0 g (Mass is conserved).',
    ],
    finalAnswer:
      '(a) Hydrogen gas (H₂) is the limiting reactant; (b) Maximum mass of NH₃ formed = 56.32 g; (c) Unreacted Nitrogen gas remaining = 3.67 g.',
    status: 'verified',
    sourceReferences: [
      {
        name: 'CDC Grade 11 Chemistry Curriculum',
        url: 'http://lib.moecdc.gov.np/elibrary/pages/download.php?direct=1&noattach=true&ref=9701&ext=pdf&k=',
        retrievedAt: '2026-10-23',
        license: 'public_curriculum',
      },
    ],
  },

  // =========================================================================
  // 6. COMPUTER SCIENCE - C Programming (Fibonacci Function)
  // =========================================================================
  {
    id: 'q-g11-cs-prog-01',
    chapterId: 'g11-cs-c05',
    subjectId: 'g11-sci-cs',
    grade: '11',
    stream: 'science',
    type: 'sa',
    questionText:
      'Write an efficient C program to display the first $n$ terms of the Fibonacci sequence using a recursive user-defined function. Trace the recursive execution for $n = 5$.',
    marks: 5,
    difficulty: 'medium',
    curriculumRef: 'NEB Grade 11 Computer Science Specification Grid (Programming in C - 5 Marks)',
    isModelQuestion: true,
    givenData: ['Fibonacci recurrence: F(0) = 0, F(1) = 1, F(n) = F(n-1) + F(n-2) for n ≥ 2'],
    toCalculateOrProve: 'Complete C code with headers, recursive function, and execution trace',
    relevantFormula: 'F_n = F_{n-1} + F_{n-2}',
    intermediateSteps: [
      'Step 1: Write C program source code:',
      '#include <stdio.h>\n\n// Recursive function to return nth Fibonacci number\nint fibonacci(int n) {\n    if (n == 0) return 0;\n    if (n == 1) return 1;\n    return fibonacci(n - 1) + fibonacci(n - 2);\n}\n\nint main() {\n    int n, i;\n    printf("Enter number of terms: ");\n    scanf("%d", &n);\n    printf("Fibonacci Sequence: ");\n    for (i = 0; i < n; i++) {\n        printf("%d ", fibonacci(i));\n    }\n    printf("\\n");\n    return 0;\n}',
      'Step 2: Trace for n = 5 (indices 0, 1, 2, 3, 4):',
      '- i = 0: fibonacci(0) returns 0.',
      '- i = 1: fibonacci(1) returns 1.',
      '- i = 2: fibonacci(2) = fibonacci(1) + fibonacci(0) = 1 + 0 = 1.',
      '- i = 3: fibonacci(3) = fibonacci(2) + fibonacci(1) = 1 + 1 = 2.',
      '- i = 4: fibonacci(4) = fibonacci(3) + fibonacci(2) = 2 + 1 = 3.',
    ],
    finalAnswer: 'Output for n = 5: 0 1 1 2 3. Complete C recursive program written and verified.',
    status: 'verified',
    sourceReferences: [
      {
        name: 'CDC Grade 11 Computer Science Technical Curriculum',
        url: 'http://lib.moecdc.gov.np/elibrary/pages/download.php?direct=1&noattach=true&ref=10512&ext=pdf&k=',
        retrievedAt: '2026-10-23',
        license: 'public_curriculum',
      },
    ],
  },

  // =========================================================================
  // ENVIRONMENT SCIENCE — ALL 22 OFFICIAL MODEL QUESTIONS
  // Based on official CDC Document: class-11-environment-science-model-question.pdf
  // =========================================================================

  // --- GROUP A: VERY SHORT ANSWER QUESTIONS (11 x 1 Mark) ---

  {
    id: 'q-g11-env-mq-01',
    chapterId: 'g11-env-c01',
    subjectId: 'g11-sci-env',
    grade: '11',
    stream: 'science',
    type: 'vsa',
    questionText: 'Define K-selected species and give one example of such a population.',
    marks: 1,
    difficulty: 'easy',
    curriculumRef: 'CDC Grade 11 Environment Science Model Question 2078 (Group A, Q1)',
    isModelQuestion: true,
    givenData: ['Group A Q1 (1 Mark)'],
    toCalculateOrProve: 'Definition and example of K-selected species',
    intermediateSteps: [
      'Define K-selected species: Species whose population size remains near the carrying capacity (K) of their environment, characterized by large body size, long lifespans, producing few offspring, and providing extensive parental care.',
      'Provide example: Asian Elephant (*Elephas maximus*), Tiger (*Panthera tigris*), or Humans.',
    ],
    finalAnswer:
      'K-selected species are organisms adapted to stable environments near carrying capacity (K) that produce few, large offspring with high parental investment (e.g. Asian Elephant, *Elephas maximus*).',
    status: 'verified',
    sourceReferences: [
      {
        name: 'CDC Grade 11 Environment Science Model Question Paper',
        url: 'https://www.collegenp.com/uploads/pdf/2021/07/class-11-environment-science-model-question.pdf',
        retrievedAt: '2026-10-23',
        license: 'public_curriculum',
      },
    ],
  },

  {
    id: 'q-g11-env-mq-02',
    chapterId: 'g11-env-c01',
    subjectId: 'g11-sci-env',
    grade: '11',
    stream: 'science',
    type: 'vsa',
    questionText: 'Name two predominant tree species found in the subtropical forests of Nepal.',
    marks: 1,
    difficulty: 'easy',
    curriculumRef: 'CDC Grade 11 Environment Science Model Question 2078 (Group A, Q2)',
    isModelQuestion: true,
    givenData: ['Group A Q2 (1 Mark)'],
    toCalculateOrProve: 'Two tree species of subtropical forests (altitude 1000m - 2000m) of Nepal',
    intermediateSteps: [
      'Identify subtropical forest zone in Nepal: Situated between 1,000 m and 2,000 m altitude.',
      'Key representative tree species: *Schima wallichii* (Chilaune/चिलाउने) and *Castanopsis indica* (Katus/कटुस), or *Pinus roxburghii* (Khote Salla/खोटे सल्ला).',
    ],
    finalAnswer:
      'Two predominant tree species of subtropical forests in Nepal are *Schima wallichii* (Chilaune) and *Castanopsis indica* (Katus).',
    status: 'verified',
    sourceReferences: [
      {
        name: 'CDC Grade 11 Environment Science Model Question Paper',
        url: 'https://www.collegenp.com/uploads/pdf/2021/07/class-11-environment-science-model-question.pdf',
        retrievedAt: '2026-10-23',
        license: 'public_curriculum',
      },
    ],
  },

  {
    id: 'q-g11-env-mq-03',
    chapterId: 'g11-env-c04',
    subjectId: 'g11-sci-env',
    grade: '11',
    stream: 'science',
    type: 'vsa',
    questionText:
      'What is the WHO guideline threshold value for Arsenic in drinking water, and what is the permissible standard in Nepal?',
    marks: 1,
    difficulty: 'easy',
    curriculumRef: 'CDC Grade 11 Environment Science Model Question 2078 (Group A, Q3)',
    isModelQuestion: true,
    givenData: ['Group A Q3 (1 Mark)'],
    toCalculateOrProve: 'WHO Arsenic standard vs Nepal National Drinking Water Quality Standard (NDWQS)',
    intermediateSteps: [
      'WHO provisional guideline value for Arsenic: 0.01 mg/L (10 ppb or 10 micrograms/L).',
      'Nepal National Drinking Water Quality Standard (NDWQS): 0.05 mg/L (50 ppb).',
    ],
    finalAnswer:
      'The WHO guideline limit for Arsenic in drinking water is $0.01\\text{ mg/L}$ ($10\\text{ \\mu g/L}$), while the Nepal National Standard allows up to $0.05\\text{ mg/L}$ ($50\\text{ \\mu g/L}$).',
    status: 'verified',
    sourceReferences: [
      {
        name: 'CDC Grade 11 Environment Science Model Question Paper',
        url: 'https://www.collegenp.com/uploads/pdf/2021/07/class-11-environment-science-model-question.pdf',
        retrievedAt: '2026-10-23',
        license: 'public_curriculum',
      },
    ],
  },

  {
    id: 'q-g11-env-mq-04',
    chapterId: 'g11-env-c04',
    subjectId: 'g11-sci-env',
    grade: '11',
    stream: 'science',
    type: 'vsa',
    questionText: 'State two agricultural crops that grow favourably in acidic soils with pH below 7.',
    marks: 1,
    difficulty: 'easy',
    curriculumRef: 'CDC Grade 11 Environment Science Model Question 2078 (Group A, Q4)',
    isModelQuestion: true,
    givenData: ['Group A Q4 (1 Mark)'],
    toCalculateOrProve: 'Two acid-tolerant agricultural crops (pH 4.5 - 6.0)',
    intermediateSteps: [
      'Acid soil crops require or tolerate soil pH < 6.5.',
      'Key commercial crops of eastern hills of Nepal: Tea (*Camellia sinensis*, ideal pH 4.5–5.5) and Potato (*Solanum tuberosum*, ideal pH 5.0–6.0).',
    ],
    finalAnswer:
      'Two agricultural crops that grow well in acidic soils (pH < 7) are Tea (*Camellia sinensis*) and Potato (*Solanum tuberosum*).',
    status: 'verified',
    sourceReferences: [
      {
        name: 'CDC Grade 11 Environment Science Model Question Paper',
        url: 'https://www.collegenp.com/uploads/pdf/2021/07/class-11-environment-science-model-question.pdf',
        retrievedAt: '2026-10-23',
        license: 'public_curriculum',
      },
    ],
  },

  {
    id: 'q-g11-env-mq-05',
    chapterId: 'g11-env-c01',
    subjectId: 'g11-sci-env',
    grade: '11',
    stream: 'science',
    type: 'vsa',
    questionText: 'What is meant by the carrying capacity of an ecosystem?',
    marks: 1,
    difficulty: 'easy',
    curriculumRef: 'CDC Grade 11 Environment Science Model Question 2078 (Group A, Q5)',
    isModelQuestion: true,
    givenData: ['Group A Q5 (1 Mark)'],
    toCalculateOrProve: 'Definition of ecological carrying capacity (K)',
    intermediateSteps: [
      'Define carrying capacity: The maximum population size of a biological species that a specific ecosystem can sustainably support over time without habitat degradation.',
    ],
    finalAnswer:
      'Carrying capacity ($K$) is the maximum number of individuals of a given species that a specific habitat can sustain indefinitely under available food, water, and shelter constraints.',
    status: 'verified',
    sourceReferences: [
      {
        name: 'CDC Grade 11 Environment Science Model Question Paper',
        url: 'https://www.collegenp.com/uploads/pdf/2021/07/class-11-environment-science-model-question.pdf',
        retrievedAt: '2026-10-23',
        license: 'public_curriculum',
      },
    ],
  },

  {
    id: 'q-g11-env-mq-06',
    chapterId: 'g11-env-c01',
    subjectId: 'g11-sci-env',
    grade: '11',
    stream: 'science',
    type: 'vsa',
    questionText: 'State Lindeman’s 10% law of trophic energy transfer.',
    marks: 1,
    difficulty: 'easy',
    curriculumRef: 'CDC Grade 11 Environment Science Model Question 2078 (Group A, Q6)',
    isModelQuestion: true,
    givenData: ['Group A Q6 (1 Mark)'],
    toCalculateOrProve: 'Raymond Lindeman 10% ecological efficiency law',
    intermediateSteps: [
      'Formulated by Raymond Lindeman in 1942.',
      'States that during the transfer of organic food energy from one trophic level to the next higher level, only about 10% of the energy is stored as flesh/biomass, while 90% is lost as metabolic heat and respiration.',
    ],
    finalAnswer:
      'Lindeman’s 10% Law states that only approximately 10% of the energy entering a trophic level is transferred to and assimilated into the next higher trophic level; the remaining 90% is dissipated as metabolic respiration and waste.',
    status: 'verified',
    sourceReferences: [
      {
        name: 'CDC Grade 11 Environment Science Model Question Paper',
        url: 'https://www.collegenp.com/uploads/pdf/2021/07/class-11-environment-science-model-question.pdf',
        retrievedAt: '2026-10-23',
        license: 'public_curriculum',
      },
    ],
  },

  {
    id: 'q-g11-env-mq-07',
    chapterId: 'g11-env-c01',
    subjectId: 'g11-sci-env',
    grade: '11',
    stream: 'science',
    type: 'vsa',
    questionText: 'Mention the administrative district and prominent lake feature of Rara National Park.',
    marks: 1,
    difficulty: 'easy',
    curriculumRef: 'CDC Grade 11 Environment Science Model Question 2078 (Group A, Q7)',
    isModelQuestion: true,
    givenData: ['Group A Q7 (1 Mark)'],
    toCalculateOrProve: 'District and lake feature of Rara National Park',
    intermediateSteps: [
      'Location: Mugu and Jumla districts of Karnali Province.',
      'Lake: Rara Lake (Mahendra Lake), the largest and deepest freshwater lake of Nepal (area ~10.8 km², depth 167 m, altitude 2,990 m).',
    ],
    finalAnswer:
      'Rara National Park is situated in Mugu District (Karnali Province) and features Rara Lake, the largest freshwater lake in Nepal located at an altitude of $2,990\\text{ m}$.',
    status: 'verified',
    sourceReferences: [
      {
        name: 'CDC Grade 11 Environment Science Model Question Paper',
        url: 'https://www.collegenp.com/uploads/pdf/2021/07/class-11-environment-science-model-question.pdf',
        retrievedAt: '2026-10-23',
        license: 'public_curriculum',
      },
    ],
  },

  {
    id: 'q-g11-env-mq-08',
    chapterId: 'g11-env-c01',
    subjectId: 'g11-sci-env',
    grade: '11',
    stream: 'science',
    type: 'vsa',
    questionText:
      'What is the primary conservation objective of the Annapurna Conservation Area Project (ACAP)?',
    marks: 1,
    difficulty: 'easy',
    curriculumRef: 'CDC Grade 11 Environment Science Model Question 2078 (Group A, Q8)',
    isModelQuestion: true,
    givenData: ['Group A Q8 (1 Mark)'],
    toCalculateOrProve: 'Primary objective of ACAP',
    intermediateSteps: [
      'ACAP launched in 1986 under National Trust for Nature Conservation (NTNC).',
      'Primary objective: To achieve sustainable nature conservation through active local community participation integrated with eco-tourism and poverty alleviation.',
    ],
    finalAnswer:
      'The primary objective of ACAP is participatory integrated conservation and development, empowering local communities to protect biodiversity while benefiting directly from sustainable eco-tourism revenue.',
    status: 'verified',
    sourceReferences: [
      {
        name: 'CDC Grade 11 Environment Science Model Question Paper',
        url: 'https://www.collegenp.com/uploads/pdf/2021/07/class-11-environment-science-model-question.pdf',
        retrievedAt: '2026-10-23',
        license: 'public_curriculum',
      },
    ],
  },

  {
    id: 'q-g11-env-mq-09',
    chapterId: 'g11-env-c04',
    subjectId: 'g11-sci-env',
    grade: '11',
    stream: 'science',
    type: 'vsa',
    questionText: 'Distinguish between point and non-point sources of water pollution with examples.',
    marks: 1,
    difficulty: 'easy',
    curriculumRef: 'CDC Grade 11 Environment Science Model Question 2078 (Group A, Q9)',
    isModelQuestion: true,
    givenData: ['Group A Q9 (1 Mark)'],
    toCalculateOrProve: 'Distinction between point and non-point source pollution',
    intermediateSteps: [
      'Point source: A single, identifiable, localized discharge pipe (e.g. factory industrial effluent discharge pipe into the Bagmati River).',
      'Non-point source: Diffuse, widely dispersed runoff that cannot be traced to a single outlet (e.g. agricultural fertilizer and pesticide runoff across the Terai).',
    ],
    finalAnswer:
      'A point source discharges pollutants from a single, identifiable conduit (e.g., a factory effluent pipe), whereas a non-point source originates from diffuse, widespread areas (e.g., agricultural chemical runoff from fields).',
    status: 'verified',
    sourceReferences: [
      {
        name: 'CDC Grade 11 Environment Science Model Question Paper',
        url: 'https://www.collegenp.com/uploads/pdf/2021/07/class-11-environment-science-model-question.pdf',
        retrievedAt: '2026-10-23',
        license: 'public_curriculum',
      },
    ],
  },

  {
    id: 'q-g11-env-mq-10',
    chapterId: 'g11-env-c04',
    subjectId: 'g11-sci-env',
    grade: '11',
    stream: 'science',
    type: 'vsa',
    questionText: 'What is PM2.5, and why does it pose a more severe health threat than PM10?',
    marks: 1,
    difficulty: 'easy',
    curriculumRef: 'CDC Grade 11 Environment Science Model Question 2078 (Group A, Q10)',
    isModelQuestion: true,
    givenData: ['Group A Q10 (1 Mark)'],
    toCalculateOrProve: 'Definition of PM2.5 and clinical hazard relative to PM10',
    intermediateSteps: [
      'PM2.5 denotes fine particulate matter with aerodynamic diameter of 2.5 micrometers or smaller.',
      'Health hazard: Unlike PM10 which is largely trapped in the nasal passages and bronchi, PM2.5 penetrates deep into the alveoli of the lungs and directly enters the bloodstream, causing cardiovascular disease, systemic inflammation, and lung cancer.',
    ],
    finalAnswer:
      'PM2.5 consists of fine airborne particles $\\le 2.5\\text{ \\mu m}$ in diameter; it poses a greater health threat because it bypasses upper respiratory filtration to penetrate deep into pulmonary alveoli and enter the bloodstream directly.',
    status: 'verified',
    sourceReferences: [
      {
        name: 'CDC Grade 11 Environment Science Model Question Paper',
        url: 'https://www.collegenp.com/uploads/pdf/2021/07/class-11-environment-science-model-question.pdf',
        retrievedAt: '2026-10-23',
        license: 'public_curriculum',
      },
    ],
  },

  {
    id: 'q-g11-env-mq-11',
    chapterId: 'g11-env-c04',
    subjectId: 'g11-sci-env',
    grade: '11',
    stream: 'science',
    type: 'vsa',
    questionText: 'List the five consecutive stages of the Disaster Risk Management (DRM) cycle.',
    marks: 1,
    difficulty: 'easy',
    curriculumRef: 'CDC Grade 11 Environment Science Model Question 2078 (Group A, Q11)',
    isModelQuestion: true,
    givenData: ['Group A Q11 (1 Mark)'],
    toCalculateOrProve: 'Enumerate the five phases of DRM cycle',
    intermediateSteps: [
      'The 5 recognized phases of the Disaster Risk Management Cycle are:',
      '1. Prevention (avoiding hazards)',
      '2. Mitigation (reducing impact/vulnerability)',
      '3. Preparedness (readiness and early warning)',
      '4. Response (immediate emergency rescue and relief)',
      '5. Recovery (Rehabilitation and Reconstruction / Build Back Better)',
    ],
    finalAnswer:
      'The five stages of the Disaster Risk Management cycle are: (1) Prevention, (2) Mitigation, (3) Preparedness, (4) Response, and (5) Recovery (Reconstruction).',
    status: 'verified',
    sourceReferences: [
      {
        name: 'CDC Grade 11 Environment Science Model Question Paper',
        url: 'https://www.collegenp.com/uploads/pdf/2021/07/class-11-environment-science-model-question.pdf',
        retrievedAt: '2026-10-23',
        license: 'public_curriculum',
      },
    ],
  },

  // --- GROUP B: SHORT ANSWER QUESTIONS (8 x 5 Marks) ---

  {
    id: 'q-g11-env-mq-12',
    chapterId: 'g11-env-c01',
    subjectId: 'g11-sci-env',
    grade: '11',
    stream: 'science',
    type: 'sa',
    questionText:
      'Explain Earth as a thermodynamically closed system with respect to energy influx and matter conservation. Discuss the environmental implications of this concept.',
    marks: 5,
    difficulty: 'medium',
    curriculumRef: 'CDC Grade 11 Environment Science Model Question 2078 (Group B, Q12)',
    isModelQuestion: true,
    givenData: ['Group B Q12 (5 Marks)'],
    toCalculateOrProve: 'Thermodynamic classification, energy flux, matter recycling, environmental implications',
    intermediateSteps: [
      'Step 1: Thermodynamic classification of Earth:',
      'A system is defined by its boundaries. In thermodynamics, an open system exchanges both matter and energy; a closed system exchanges energy but not matter; an isolated system exchanges neither. Planet Earth is classified as a closed thermodynamic system.',
      'Step 2: Energy exchange:',
      'Energy flows freely across Earth’s outer atmospheric boundary. Shortwave high-energy solar radiation (solar constant ≈ 1361 W/m²) continuously enters the biosphere, powers photosynthesis, atmospheric circulation, and the water cycle. Earth simultaneously radiates longwave infrared heat back into space, maintaining planetary thermal equilibrium.',
      'Step 3: Matter conservation:',
      'Except for miniscule meteoritic debris and negligible hydrogen escape, the mass of matter on Earth remains strictly constant. Every atom of carbon, nitrogen, phosphorus, water, and mineral has been present since the formation of the planet.',
      'Step 4: Environmental implications:',
      '- Biogeochemical Cycling: Because matter is finite and cannot be renewed from outside, all essential life elements must circulate continuously through biogeochemical cycles.',
      '- Non-degradable Pollution Accumulation: Plastic, heavy metals (mercury, lead, arsenic), and persistent organic pollutants cannot leave Earth. They persist within the lithosphere, hydrosphere, and biosphere, leading to toxic bioaccumulation.',
      '- Planetary Boundaries: Natural resources are finite, establishing strict ecological carrying capacities that human economic systems cannot exceed without systemic ecological collapse.',
    ],
    finalAnswer:
      'Earth is a closed thermodynamic system because it exchanges energy (solar input and infrared radiation) with space but does not exchange matter. Consequently, all matter must be recycled through biogeochemical cycles, and non-biodegradable wastes accumulate indefinitely within planetary boundaries.',
    status: 'verified',
    sourceReferences: [
      {
        name: 'CDC Grade 11 Environment Science Model Question Paper',
        url: 'https://www.collegenp.com/uploads/pdf/2021/07/class-11-environment-science-model-question.pdf',
        retrievedAt: '2026-10-23',
        license: 'public_curriculum',
      },
    ],
  },

  {
    id: 'q-g11-env-mq-13',
    chapterId: 'g11-env-c01',
    subjectId: 'g11-sci-env',
    grade: '11',
    stream: 'science',
    type: 'sa',
    questionText:
      'Differentiate between mutualism, commensalism, and parasitism. Provide one concrete biological example found in Nepal for each type of interspecific interaction.',
    marks: 5,
    difficulty: 'medium',
    curriculumRef: 'CDC Grade 11 Environment Science Model Question 2078 (Group B, Q13)',
    isModelQuestion: true,
    givenData: ['Group B Q13 (5 Marks)'],
    toCalculateOrProve: 'Definitions, effect matrix (+/+, +/0, +/-), and authentic Nepalese examples',
    intermediateSteps: [
      'Step 1: Systematic comparative analysis:',
      '1. Mutualism (+/+ interaction): Both interacting species derive positive survival, energetic, or reproductive benefits.',
      '   - Nepalese Example: Lichens (*Parmelia* spp.) in the Himalayan temperate forests—an obligatory mutualism between an alga/cyanobacterium (provides photosynthetic carbohydrates) and a fungus (provides physical anchorage, moisture, and minerals). Another example is *Rhizobium* in legume root nodules in agricultural valleys.',
      '2. Commensalism (+/0 interaction): One species benefits while the other species is neither helped nor harmed.',
      '   - Nepalese Example: Epiphytic orchids (*Dendrobium* and *Coelogyne* spp.) growing on Sal (*Shorea robusta*) tree branches in Chitwan. The orchid obtains structural support and sunlight exposure without extracting sap or harming the host tree.',
      '3. Parasitism (+/- interaction): One organism (the parasite) benefits at the nutritional or physiological expense of the host organism, typically living on or inside the host.',
      '   - Nepalese Example: Cuscuta (*Cuscuta reflexa* / आकाशबेली), a non-green parasitic angiosperm that coils around garden hedges in Kathmandu, inserting haustoria into the host vascular bundles to absorb nutrients.',
      'Step 2: Summary Matrix Table:',
      '| Interaction | Species A | Species B | Example in Nepal |\n| Mutualism | Benefited (+) | Benefited (+) | Lichen (*Parmelia*) / Alga-Fungus |\n| Commensalism | Benefited (+) | Neutral (0) | Epiphytic Orchids on Sal trees |\n| Parasitism | Benefited (+) | Harmed (-) | *Cuscuta reflexa* (Akashbeli) on host plants |',
    ],
    finalAnswer:
      'Mutualism (+/+) benefits both partners (e.g. Himalayan Lichens); Commensalism (+/0) benefits one without affecting the other (e.g. Epiphytic Orchids on Sal trees); Parasitism (+/-) benefits the parasite while harming the host (e.g. *Cuscuta reflexa* on host trees).',
    status: 'verified',
    sourceReferences: [
      {
        name: 'CDC Grade 11 Environment Science Model Question Paper',
        url: 'https://www.collegenp.com/uploads/pdf/2021/07/class-11-environment-science-model-question.pdf',
        retrievedAt: '2026-10-23',
        license: 'public_curriculum',
      },
    ],
  },

  {
    id: 'q-g11-env-mq-14',
    chapterId: 'g11-env-c01',
    subjectId: 'g11-sci-env',
    grade: '11',
    stream: 'science',
    type: 'sa',
    questionText:
      'Compare eco-centric and anthropocentric philosophies in natural resource management. Which approach is more sustainable for biodiversity conservation in Nepal and why?',
    marks: 5,
    difficulty: 'medium',
    curriculumRef: 'CDC Grade 11 Environment Science Model Question 2078 (Group B, Q14)',
    isModelQuestion: true,
    givenData: ['Group B Q14 (5 Marks)'],
    toCalculateOrProve: 'Philosophical comparison and critical evaluation in Nepal context',
    intermediateSteps: [
      'Step 1: Define Anthropocentrism:',
      'Human-centred worldview asserting that nature and non-human species possess only instrumental value. Natural resources exist purely to serve human economic utility, industrial progress, and consumer needs. Conservation is justified only when it directly benefits human health, economy, or recreation.',
      'Step 2: Define Eco-centrism:',
      'Nature-centred/ecosystem-centred worldview asserting that ecosystems, biological species, and abiotic elements possess inherent, intrinsic value regardless of human utility. Humans are viewed as equal members of the ecological community rather than masters of nature.',
      'Step 3: Comparative Dimensions:',
      '- Value Basis: Anthropocentrism uses market/instrumental valuation; Ecocentrism recognizes intrinsic ecological integrity.',
      '- Goal: Anthropocentrism seeks maximum sustainable yield for humans; Ecocentrism seeks evolutionary continuity and ecosystem health.',
      'Step 4: Synthesis for Nepal:',
      'Nepal’s successful community forestry and protected area management (such as the Buffer Zone management in Chitwan and ACAP in Annapurna) demonstrates that pure anthropocentrism leads to overexploitation (deforestation, poaching), while rigid preservation without human livelihood considerations leads to human-wildlife conflict. An enlightened eco-centric model that respects indigenous community rights and integrates local livelihoods is the most sustainable approach.',
    ],
    finalAnswer:
      'Anthropocentrism values nature solely for human economic utility, whereas Ecocentrism recognizes the intrinsic right of all species to exist. For Nepal, an integrated eco-centric approach that harmonizes community livelihoods with ecological preservation represents the only viable long-term strategy for biodiversity sustainability.',
    status: 'verified',
    sourceReferences: [
      {
        name: 'CDC Grade 11 Environment Science Model Question Paper',
        url: 'https://www.collegenp.com/uploads/pdf/2021/07/class-11-environment-science-model-question.pdf',
        retrievedAt: '2026-10-23',
        license: 'public_curriculum',
      },
    ],
  },

  {
    id: 'q-g11-env-mq-15',
    chapterId: 'g11-env-c01',
    subjectId: 'g11-sci-env',
    grade: '11',
    stream: 'science',
    type: 'sa',
    questionText:
      'Highlight the key ecological characteristics, biodiversity values, and conservation challenges of Rara National Park and Annapurna Conservation Area (ACAP).',
    marks: 5,
    difficulty: 'medium',
    curriculumRef: 'CDC Grade 11 Environment Science Model Question 2078 (Group B, Q15)',
    isModelQuestion: true,
    givenData: ['Group B Q15 (5 Marks)'],
    toCalculateOrProve: 'Comparison of Rara National Park vs Annapurna Conservation Area',
    intermediateSteps: [
      'Step 1: Rara National Park (Established 1976, area 106 km²):',
      '- Ecological Characteristics: Smallest National Park of Nepal, located in Mugu and Jumla at altitude 2,800 m – 4,039 m (Chuchemara peak). Protects Rara Lake, a Ramsar wetland site.',
      '- Biodiversity: Coniferous forests of Blue Pine (*Pinus wallichiana*), Rhododendron, and West Himalayan Spruce. Fauna includes Snow Leopard (*Panthera uncia*), Red Panda (*Ailurus fulgens*), Musk Deer (*Moschus chrysogaster*), and endemic snow trout (*Schizothorax* spp.).',
      '- Conservation Challenges: Extreme geographic remoteness, unmanaged road construction around the lake periphery, tourism waste, and forest fires during dry spring months.',
      'Step 2: Annapurna Conservation Area (ACAP, Established 1986, area 7,629 km²):',
      '- Ecological Characteristics: Largest protected area in Nepal spanning 5 districts (Kaski, Lamjung, Myagdi, Mustang, Manang), covering subtropical forests to trans-Himalayan cold alpine desert.',
      '- Biodiversity: Over 1,200 species of vascular plants, 105 mammal species including Snow Leopard, Himalayan Tahr, Blue Sheep, and Tibetan Argali.',
      '- Conservation Challenges: High trekking tourism pressure, solid waste accumulation (plastic bottles), unregulated vehicular road expansion disrupting trekking circuits, and human-wildlife conflict.',
    ],
    finalAnswer:
      'Rara National Park preserves pristine subalpine coniferous forests and Nepal’s largest lake facing remoteness and infrastructure pressure; ACAP protects Nepal’s largest trans-Himalayan ecosystem through community co-management, grappling with tourism waste and road construction.',
    status: 'verified',
    sourceReferences: [
      {
        name: 'CDC Grade 11 Environment Science Model Question Paper',
        url: 'https://www.collegenp.com/uploads/pdf/2021/07/class-11-environment-science-model-question.pdf',
        retrievedAt: '2026-10-23',
        license: 'public_curriculum',
      },
    ],
  },

  {
    id: 'q-g11-env-mq-16',
    chapterId: 'g11-env-c04',
    subjectId: 'g11-sci-env',
    grade: '11',
    stream: 'science',
    type: 'sa',
    questionText:
      'Analyze the major sources, meteorological factors, and environmental impacts of severe winter air pollution in Kathmandu Valley. Suggest three actionable mitigation measures.',
    marks: 5,
    difficulty: 'medium',
    curriculumRef: 'CDC Grade 11 Environment Science Model Question 2078 (Group B, Q16)',
    isModelQuestion: true,
    givenData: ['Group B Q16 (5 Marks)'],
    toCalculateOrProve: 'Sources, winter thermal inversion, health/environmental impacts, 3 actionable solutions',
    intermediateSteps: [
      'Step 1: Major emission sources in Kathmandu Valley:',
      '- Vehicular emissions: Old diesel buses, trucks, and high-density two-stroke/four-stroke motorcycles emitting NOx, PM2.5, PM10, and unburnt hydrocarbons.',
      '- Brick Kilns: Concentrated burning of low-grade coal in valley peripheries (Bhaktapur, Lalitpur).',
      '- Open Waste and Biomass Burning: Burning of municipal waste and dry leaf litter in streets.',
      '- Road dust and construction activities without dust suppression.',
      'Step 2: Meteorological bowl topography and Thermal Inversion:',
      'Kathmandu is a bowl-shaped intermontane valley at ~1,350 m surrounded by hills reaching up to 2,800 m. During winter nights, rapid radiational cooling cools the valley ground faster than the air above. This creates a thermal inversion layer—a warm air lid that traps cold, dense air and pollutants below 200–300 meters, preventing vertical atmospheric dispersion.',
      'Step 3: Impacts:',
      'Air Quality Index (AQI) frequently exceeds 250–350 (hazardous). Causes chronic obstructive pulmonary disease (COPD), pediatric asthma, cardiovascular events, reduced visibility, and acidifying deposition.',
      'Step 4: Three actionable mitigation measures:',
      '1. Transition to electric mobility (EVs) for public transport and two-wheelers through preferential subsidies and fast-charging grids.',
      '2. Modernize brick kilns to zig-zag forced draught technology and transition to autoclaved aerated concrete (AAC) blocks.',
      '3. Enforce strict legal bans with spot fines on open municipal and garden waste incineration.',
    ],
    finalAnswer:
      'Winter pollution in Kathmandu Valley is driven by vehicular exhaust, brick kilns, and road dust trapped under meteorological thermal inversion in a bowl-shaped basin. Key solutions include electrifying public transit, modernizing brick manufacturing, and enforcing a strict ban on open waste burning.',
    status: 'verified',
    sourceReferences: [
      {
        name: 'CDC Grade 11 Environment Science Model Question Paper',
        url: 'https://www.collegenp.com/uploads/pdf/2021/07/class-11-environment-science-model-question.pdf',
        retrievedAt: '2026-10-23',
        license: 'public_curriculum',
      },
    ],
  },

  {
    id: 'q-g11-env-mq-17',
    chapterId: 'g11-env-c04',
    subjectId: 'g11-sci-env',
    grade: '11',
    stream: 'science',
    type: 'sa',
    questionText:
      'Explain the five phases of the Disaster Risk Management Cycle with concrete applications in managing landslide and earthquake disasters in Nepal.',
    marks: 5,
    difficulty: 'medium',
    curriculumRef: 'CDC Grade 11 Environment Science Model Question 2078 (Group B, Q17)',
    isModelQuestion: true,
    givenData: ['Group B Q17 (5 Marks)'],
    toCalculateOrProve: 'Detailed breakdown of the 5 phases with Nepal disaster case studies',
    intermediateSteps: [
      'Step 1: Disaster Risk Management (DRM) Cycle Overview:',
      'The DRM cycle comprises pre-disaster risk reduction (Prevention, Mitigation, Preparedness) and post-disaster response and recovery.',
      'Step 2: Detailed Explanation of Phases:',
      '1. Prevention: Actions taken to completely avoid or avert the adverse impacts of hazards. Example: Prohibiting residential construction along active fault zones or steep landslide scarps using geological hazard zonation maps.',
      '2. Mitigation: Structural and non-structural measures undertaken to limit the severity and vulnerability of hazards. Example: Enforcing the Nepal National Building Code (NBC 105:2020) for earthquake-resistant RC structures; bio-engineering slopes using vetiver grass and retaining walls along highways.',
      '3. Preparedness: Developing knowledge, early warning systems, and operational readiness before disaster strikes. Example: Conducting community mock earthquake drills, stocking emergency medical reserves, installing river basin flood siren telemetry (Department of Hydrology and Meteorology).',
      '4. Response: Immediate life-saving emergency actions during or right after disaster impact. Example: Search and rescue operations by Nepal Police and Armed Police Force, emergency trauma healthcare, temporary emergency shelters and food distribution.',
      '5. Recovery (Rehabilitation & Reconstruction): Restoring and improving livelihoods, facilities, and living conditions under the "Build Back Better" principle. Example: Rebuilding over 800,000 seismic-resistant private houses after the 2015 Gorkha earthquake under the National Reconstruction Authority (NRA).',
    ],
    finalAnswer:
      'The DRM cycle consists of Prevention (hazard avoidance), Mitigation (vulnerability reduction via building codes and bio-engineering), Preparedness (early warnings and drills), Response (emergency search/rescue), and Recovery (reconstruction under "Build Back Better").',
    status: 'verified',
    sourceReferences: [
      {
        name: 'CDC Grade 11 Environment Science Model Question Paper',
        url: 'https://www.collegenp.com/uploads/pdf/2021/07/class-11-environment-science-model-question.pdf',
        retrievedAt: '2026-10-23',
        license: 'public_curriculum',
      },
    ],
  },

  {
    id: 'q-g11-env-mq-18',
    chapterId: 'g11-env-c04',
    subjectId: 'g11-sci-env',
    grade: '11',
    stream: 'science',
    type: 'sa',
    questionText:
      'Explain the 3R principle of municipal solid waste management. How can aerobic composting and vermicomposting be applied to solve the urban organic waste crisis in Nepal?',
    marks: 5,
    difficulty: 'medium',
    curriculumRef: 'CDC Grade 11 Environment Science Model Question 2078 (Group B, Q18)',
    isModelQuestion: true,
    givenData: ['Group B Q18 (5 Marks)'],
    toCalculateOrProve: '3R hierarchy and biological composting techniques for organic waste (~65% in Nepal)',
    intermediateSteps: [
      'Step 1: The 3R Hierarchy:',
      '- Reduce: Minimizing waste generation at source (e.g. banning single-use plastic bags, minimizing packaging).',
      '- Reuse: Utilizing materials repeatedly in their original form without reprocessing (e.g. refillable glass bottles, durable shopping bags).',
      '- Recycle: Reprocessing discard materials into new industrial commodities (e.g. melting scrap aluminum, paper repulping, PET bottle shredding).',
      'Step 2: Nepal urban organic waste profile:',
      'Over 60–65% of municipal solid waste generated in Kathmandu and other Nepalese cities consists of biodegradable organic kitchen waste. Transporting this organic mass to distant landfills (like Bancharedanda) causes leachate toxicity, foul odor, and landfill disputes.',
      'Step 3: Biological composting solutions:',
      '1. Aerobic Composting: Kitchen and market waste is piled into windrows or bins with adequate moisture (50–60%) and carbon-to-nitrogen ratio (C:N 25–30:1). Aerobic thermophilic microorganisms decompose organic matter into nutrient-rich humus within 6–8 weeks, generating natural heat (>55°C) that destroys pathogens and weed seeds.',
      '2. Vermicomposting: Utilizes earthworm species (such as *Eisenia foetida*) to digest pre-decomposed organic matter. The resulting worm castings (vermicompost) contain high microbial diversity, plant growth hormones, and available N-P-K, serving as organic fertilizer for urban rooftop farming.',
    ],
    finalAnswer:
      'The 3R principles prioritize Source Reduction, Reuse, and Recycling. Since 65% of Nepal’s municipal waste is organic, widespread implementation of household and municipal aerobic composting and vermicomposting drastically reduces landfill haulage, producing valuable organic bio-fertilizer.',
    status: 'verified',
    sourceReferences: [
      {
        name: 'CDC Grade 11 Environment Science Model Question Paper',
        url: 'https://www.collegenp.com/uploads/pdf/2021/07/class-11-environment-science-model-question.pdf',
        retrievedAt: '2026-10-23',
        license: 'public_curriculum',
      },
    ],
  },

  {
    id: 'q-g11-env-mq-19',
    chapterId: 'g11-env-c01',
    subjectId: 'g11-sci-env',
    grade: '11',
    stream: 'science',
    type: 'sa',
    questionText:
      'Discuss the ecological, hydrological, and socio-economic significance of Ramsar wetland sites in Nepal, citing Koshi Tappu and Jagdishpur Reservoir.',
    marks: 5,
    difficulty: 'medium',
    curriculumRef: 'CDC Grade 11 Environment Science Model Question 2078 (Group B, Q19)',
    isModelQuestion: true,
    givenData: ['Group B Q19 (5 Marks)'],
    toCalculateOrProve: 'Ramsar convention, ecological services, Koshi Tappu, Jagdishpur Reservoir',
    intermediateSteps: [
      'Step 1: Context of Ramsar Convention in Nepal:',
      'Nepal ratified the Ramsar Convention on Wetlands of International Importance in 1987. Nepal currently has 10 designated Ramsar sites covering diverse ecological zones from lowlands to high Himalayas.',
      'Step 2: Ecological and Hydrological Functions:',
      '- Flood Attenuation: Wetlands act as natural sponges, absorbing monsoon storm runoff and moderating downstream flood surges along the Saptakoshi and other rivers.',
      '- Groundwater Recharge: Infiltrate surface water into regional aquifers.',
      '- Water Purification: Aquatic macrophytes absorb excess nitrates, phosphates, and heavy metals via biological filtration.',
      'Step 3: Specific Nepalese Case Studies:',
      '1. Koshi Tappu Wildlife Reserve (Ramsar site since 1987): Largest floodplain wetland in the Terai. It harbors the last surviving population of Wild Water Buffalo (*Bubalus arnee* / अर्ना) in Nepal and serves as a vital staging post along the Central Asian Flyway for over 485 migratory bird species.',
      '2. Jagdishpur Reservoir (Ramsar site since 2003, Kapilvastu): Largest man-made irrigation reservoir in Nepal (225 ha). It supports globally threatened waterbirds including Sarus Crane (*Antigone antigone*), Lesser Adjutant, and Ferruginous Duck.',
      'Step 4: Socio-economic Significance:',
      'Provides freshwater fisheries, grazing, thatch reed (*Typha* and *Phragmites*) harvesting for local indigenous communities (e.g. Tharu, Malaha), and eco-tourism revenue.',
    ],
    finalAnswer:
      'Nepal’s Ramsar wetlands provide critical flood control, groundwater recharge, and biodiversity habitats—exemplified by Koshi Tappu’s Wild Water Buffaloes and migratory flyways, and Jagdishpur Reservoir’s waterbird sanctuary—while supporting indigenous fisheries and tourism livelihoods.',
    status: 'verified',
    sourceReferences: [
      {
        name: 'CDC Grade 11 Environment Science Model Question Paper',
        url: 'https://www.collegenp.com/uploads/pdf/2021/07/class-11-environment-science-model-question.pdf',
        retrievedAt: '2026-10-23',
        license: 'public_curriculum',
      },
    ],
  },

  // --- GROUP C: LONG ANSWER QUESTIONS (3 x 8 Marks) ---

  {
    id: 'q-g11-env-mq-20',
    chapterId: 'g11-env-c01',
    subjectId: 'g11-sci-env',
    grade: '11',
    stream: 'science',
    type: 'la',
    questionText:
      'Describe in detail the structural components (biotic and abiotic) and functional processes (energy flow and ecological pyramids) of a freshwater pond ecosystem. Illustrate the food chain and describe how energy diminishes across trophic levels.',
    marks: 8,
    difficulty: 'hard',
    curriculumRef: 'CDC Grade 11 Environment Science Model Question 2078 (Group C, Q20)',
    isModelQuestion: true,
    givenData: ['Group C Q20 (8 Marks)'],
    toCalculateOrProve: 'Biotic components, abiotic parameters, trophic food web, Lindeman 10% law, ecological pyramids',
    relevantFormula: 'E_{n+1} = E_n \\times 0.10',
    intermediateSteps: [
      'Step 1: Introduction to Freshwater Pond Ecosystem:',
      'A pond is a shallow, lentic (standing) freshwater aquatic ecosystem that exhibits self-sustaining biotic and abiotic interactions governed by sunlight penetration and nutrient cycling.',
      'Step 2: Abiotic Components:',
      '- Physical factors: Solar insolation, water temperature, dissolved oxygen (DO), turbidity, and depth zonation (littoral, limnetic, and profundal zones).',
      '- Chemical nutrients: Dissolved inorganic ions (CO₂, O₂, nitrates, phosphates, calcium, magnesium) and organic humic substances on the pond sediment floor.',
      'Step 3: Biotic Components:',
      '1. Producers (Autotrophs):',
      '   - Phytoplankton: Microscopic algae such as *Chlamydomonas*, *Volvox*, *Spirogyra*, diatoms, and cyanobacteria.',
      '   - Macrophytes: Rooted submerged plants (*Hydrilla*, *Vallisneria*), floating plants (*Eichhornia*, *Pistia*, *Lemna*), and emergent marsh plants (*Typha*, *Nelumbo*).',
      '2. Consumers (Heterotrophs):',
      '   - Primary Consumers (Herbivores): Zooplankton (*Daphnia*, *Cyclops*), protozoans, aquatic insects, mosquito larvae, and molluscs feeding on algae.',
      '   - Secondary Consumers (Primary Carnivores): Small carnivorous fish, water beetles, dragonfly nymphs, and tadpoles/frogs feeding on zooplankton.',
      '   - Tertiary / Top Consumers (Secondary Carnivores): Large predatory fish (*Channa*, *Clarias*), aquatic snakes, and water birds (kingfishers, herons).',
      '3. Decomposers (Saprotrophs):',
      '   - Fungi and bacteria (*Aspergillus*, *Pseudomonas*) flourishing in pond bottom sediment, breaking down dead organic detritus and releasing mineral nutrients back to the water column.',
      'Step 4: Energy Flow & Lindeman 10% Law:',
      'Energy flow through the pond food chain is strictly unidirectional:',
      'Sunlight -> Phytoplankton (T₁) -> Zooplankton (T₂) -> Small Fish (T₃) -> Large Predatory Fish/Herons (T₄).',
      'According to Lindeman 10% law, only ~10% of the energy stored at one trophic level is passed to the next level.',
      'Example: If Phytoplankton capture 10,000 kJ of solar chemical energy:',
      '- Herbivores (Zooplankton) assimilate: 10,000 × 0.10 = 1,000 kJ.',
      '- Primary Carnivores (Small Fish) assimilate: 1,000 × 0.10 = 100 kJ.',
      '- Top Carnivores (Large Fish) assimilate: 100 × 0.10 = 10 kJ.',
      'Step 5: Ecological Pyramids in a Pond:',
      '- Pyramid of Energy: Always upright because energy diminishes irreversibly at each successive trophic step.',
      '- Pyramid of Biomass: Inverted in a pond ecosystem. The instantaneous standing biomass of phytoplankton is small due to rapid turnover, yet it supports a larger standing biomass of long-lived zooplankton and fish.',
      '- Pyramid of Numbers: Upright, with thousands of microscopic phytoplankters supporting fewer small fishes and very few apex predators.',
    ],
    finalAnswer:
      'A pond ecosystem consists of abiotic nutrients and three biotic tiers (autotrophic algae/macrophytes, heterotrophic zooplankton/fish, and benthic decomposers). Energy flows unidirectionally following Lindeman’s 10% law, generating an upright energy pyramid and an inverted standing biomass pyramid.',
    conclusionOrNote:
      'Highlighting the inverted biomass pyramid in pond ecosystems is an essential scoring criterion in the NEB marking rubric.',
    diagramDescription:
      'Vertical pond cross-section showing littoral zone with rooted plants, open limnetic zone with phytoplankton and zooplankton, profundal bottom with detritus and decomposers, alongside an upright energy pyramid (10,000 kJ -> 1,000 kJ -> 100 kJ -> 10 kJ).',
    status: 'verified',
    sourceReferences: [
      {
        name: 'CDC Grade 11 Environment Science Model Question Paper',
        url: 'https://www.collegenp.com/uploads/pdf/2021/07/class-11-environment-science-model-question.pdf',
        retrievedAt: '2026-10-23',
        license: 'public_curriculum',
      },
    ],
  },

  {
    id: 'q-g11-env-mq-21',
    chapterId: 'g11-env-c04',
    subjectId: 'g11-sci-env',
    grade: '11',
    stream: 'science',
    type: 'la',
    questionText:
      'Critically analyze the primary drivers of environmental degradation in Nepal (deforestation, soil erosion, climate change in the Himalayas, and unplanned urbanization). Propose comprehensive sustainable policy frameworks aligned with Nepal’s National Climate Change Policy.',
    marks: 8,
    difficulty: 'hard',
    curriculumRef: 'CDC Grade 11 Environment Science Model Question 2078 (Group C, Q21)',
    isModelQuestion: true,
    givenData: ['Group C Q21 (8 Marks)'],
    toCalculateOrProve: 'Causes and impacts of 4 major degradation drivers; sustainable policy recommendations',
    intermediateSteps: [
      'Step 1: Driver 1 — Deforestation and Forest Fragmentation:',
      '- Causes: Infrastructure construction (unplanned rural roads), transmission line clearances, illegal timber extraction in Chure/Terai, and forest fires during dry spring months.',
      '- Ecological Consequences: Loss of biodiversity corridors, accelerated topsoil wash-off, flash floods, and degradation of Chure water recharge belts affecting Terai agriculture.',
      'Step 2: Driver 2 — Steep Slope Soil Erosion & Landslides:',
      '- Causes: Young, fragile geological formations of the Siwalik and Mahabharat ranges, intense monsoon cloudbursts, and unengineered bulldozer excavation of rural hillside tracks.',
      '- Ecological Consequences: Siltation of hydropower reservoirs (e.g. Kulekhani), loss of arable mountain topsoil, disruption of arterial highways, and loss of life/settlements.',
      'Step 3: Driver 3 — Climate Change in the Himalayas:',
      '- Causes: Global anthropogenic GHG emissions causing amplified warming in the Tibetan Plateau and Hindu Kush Himalaya (0.06°C/year warming rate).',
      '- Consequences: Rapid glacial retreat, formation and expansion of potentially dangerous glacial lakes (e.g. Imja, Tsho Rolpa), increasing Glacial Lake Outburst Flood (GLOF) risks, erratic precipitation patterns, and drying up of perennial mountain springs (mulpani).',
      'Step 4: Driver 4 — Rapid Unplanned Urbanization:',
      '- Causes: High internal migration from hills to Kathmandu and Terai municipalities without municipal sewerage or zoning master plans.',
      '- Consequences: Direct discharge of raw sewage turning sacred rivers (Bagmati, Bishnumati, Sirsiya) into open drains; encroachment on floodplains; severe air pollution; and conversion of fertile prime agricultural land into concrete sprawl.',
      'Step 5: Sustainable Policy Recommendations (National Climate Change Policy 2076 / 2019):',
      '1. Watershed-Scale Bio-engineering: Mandatory integration of vegetative and structural slope stabilization in all infrastructure projects.',
      '2. Chure-Tarai Conservation Master Plan: Strict prohibition on unscientific riverbed boulder/gravel extraction and regeneration of the Chure belt.',
      '3. Climate Adaptation & GLOF Early Warning: Real-time telemetry monitoring and controlled siphoning of vulnerable glacial lakes; promotion of climate-resilient mountain agriculture.',
      '4. Green Urban Planning & Clean Energy: Expansion of bus-rapid electric transit, mandatory decentralized rainwater harvesting, and municipal wastewater treatment plants.',
    ],
    finalAnswer:
      'Environmental degradation in Nepal is driven by deforestation, unengineered rural road excavation, Himalayan glacial retreat, and unplanned urban discharge. Sustainable mitigation requires watershed-scale bio-engineering, Chure conservation, early warning systems for GLOFs, and municipal zoning aligned with Nepal’s Climate Change Policy 2076.',
    status: 'verified',
    sourceReferences: [
      {
        name: 'CDC Grade 11 Environment Science Model Question Paper',
        url: 'https://www.collegenp.com/uploads/pdf/2021/07/class-11-environment-science-model-question.pdf',
        retrievedAt: '2026-10-23',
        license: 'public_curriculum',
      },
    ],
  },

  {
    id: 'q-g11-env-mq-22',
    chapterId: 'g11-env-c04',
    subjectId: 'g11-sci-env',
    grade: '11',
    stream: 'science',
    type: 'la',
    questionText:
      'Explain the key physicochemical parameters of water quality testing: Dissolved Oxygen (DO), Biochemical Oxygen Demand (BOD), Chemical Oxygen Demand (COD), pH, Turbidity, and Arsenic. Describe the analytical principles, standard thresholds, and their ecological significance.',
    marks: 8,
    difficulty: 'hard',
    curriculumRef: 'CDC Grade 11 Environment Science Model Question 2078 (Group C, Q22)',
    isModelQuestion: true,
    givenData: ['Group C Q22 (8 Marks)'],
    toCalculateOrProve: 'Analytical principles, ecological implications, and national standards for 6 parameters',
    intermediateSteps: [
      'Step 1: Dissolved Oxygen (DO):',
      '- Principle: The amount of free, non-compound oxygen dissolved in water, measured by Winkler iodometric titration or electrochemical DO probe.',
      '- Threshold: Pristine aquatic life requires DO ≥ 5–6 mg/L. Values below 2–3 mg/L indicate hypoxia, leading to massive fish mortality.',
      'Step 2: Biochemical Oxygen Demand (BOD₅):',
      '- Principle: The amount of dissolved oxygen required by aerobic microorganisms to decompose biodegradable organic matter present in water sample over 5 days at 20°C in the dark.',
      '- Ecological significance: Clean drinking water has BOD < 1–2 mg/L; untreated urban domestic sewage typically has BOD 200–400 mg/L. High BOD depletes aquatic DO.',
      'Step 3: Chemical Oxygen Demand (COD):',
      '- Principle: The total amount of oxygen required to chemically oxidize all organic compounds (both biodegradable and non-biodegradable) using a strong chemical oxidizing agent (potassium dichromate K₂Cr₂O₇ in acidic medium at 150°C).',
      '- Relation to BOD: COD is always greater than BOD. A high COD/BOD ratio indicates the presence of toxic or biologically non-degradable industrial pollutants.',
      'Step 4: Hydrogen Ion Concentration (pH):',
      '- Principle: Negative logarithm of hydrogen ion activity, measured potentiometrically with a glass electrode pH meter.',
      '- Threshold: Nepal NDWQS permissible range is 6.5–8.5. Water with pH < 6.5 is corrosive to plumbing and mobilizes toxic heavy metals; pH > 8.5 causes bitter taste and mineral scaling.',
      'Step 5: Turbidity:',
      '- Principle: Measure of water cloudiness or light scattering caused by suspended sediments, colloidal clays, and microorganisms, measured in Nephelometric Turbidity Units (NTU).',
      '- Threshold: Drinking water standard ≤ 5 NTU. High turbidity shields pathogenic bacteria from UV disinfection and smothers benthic fish spawning beds.',
      'Step 6: Arsenic Contamination:',
      '- Principle: Carcinogenic heavy metalloid naturally mobilized from Himalayan sediments into shallow anaerobic aquifers of the Terai. Analyzed via Atomic Absorption Spectrophotometry (AAS) or field colorimetric test kits.',
      '- Standard: WHO limit is 0.01 mg/L (10 ppb); Nepal standard is 0.05 mg/L (50 ppb). Chronic ingestion causes arsenicosis, skin keratosis, and bladder/kidney malignancies.',
    ],
    finalAnswer:
      'Water quality assessment relies on DO (oxygen availability, $\\ge 5\\text{ mg/L}$), BOD₅ (biodegradable organic load), COD (total chemical oxidizable load), pH (neutral range 6.5–8.5), Turbidity ($< 5\\text{ NTU}$), and Arsenic contamination ($< 0.05\\text{ mg/L}$ in Nepal), reflecting both ecological vitality and human health suitability.',
    status: 'verified',
    sourceReferences: [
      {
        name: 'CDC Grade 11 Environment Science Model Question Paper',
        url: 'https://www.collegenp.com/uploads/pdf/2021/07/class-11-environment-science-model-question.pdf',
        retrievedAt: '2026-10-23',
        license: 'public_curriculum',
      },
    ],
  },
];
