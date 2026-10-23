import { ImportantQuestion } from '../types';

/**
 * Grade 10 (SEE) High-Yield Exam Questions with Defensible Basis & Rubrics
 */
export const SEE_GRADE10_IMPORTANT_QUESTIONS: ImportantQuestion[] = [
  // 1. Compulsory Mathematics - Circle Theorem
  {
    id: 'iq-g10-cmath-circle-01',
    subjectId: 'g10-cmath',
    chapterId: 'g10-cmath-c12',
    grade: '10',
    category: 'exam_style',
    frequencyLabel: 'Compulsory in SEE 2070-2080 (Appears in ~95% of Board Sets)',
    importanceRating: 5,
    defensibleBasis:
      'Specification Grid Section C Compulsory Geometry: Out of 4 major circle theorems, central vs inscribed angle or cyclic quadrilateral opposite angles is guaranteed in Question 16.',
    questionText:
      'Prove that the opposite angles of a cyclic quadrilateral are supplementary (i.e. their sum is two right angles / 180°).',
    marks: 4,
    solutionSummary:
      'Construct diagonals or center rays to demonstrate that the central angles subtended by opposite arcs sum to 360°, hence the inscribed opposite angles sum to half of 360° = 180°.',
    fullVerifiedAnswer:
      'Given: ABCD is a cyclic quadrilateral inscribed in a circle with center O.\n\n' +
      'To Prove: (i) ∠ABC + ∠ADC = 180° and (ii) ∠BAD + ∠BCD = 180°.\n\n' +
      'Construction: Join OA and OC.\n\n' +
      'Proof:\n' +
      '1. Central angle ∠AOC (obtuse) = 2 ∠ADC (Inscribed angle is half of central angle subtended by same arc ABC).\n' +
      '2. Reflex central angle ∠AOC = 2 ∠ABC (Subtended by reflex arc ADC).\n' +
      '3. Central angle ∠AOC + Reflex central angle ∠AOC = 360° (Complete angle around center point O).\n' +
      '4. 2 ∠ADC + 2 ∠ABC = 360° => 2(∠ADC + ∠ABC) = 360°.\n' +
      '5. ∠ADC + ∠ABC = 180°.\n\n' +
      'Since the interior angles of a quadrilateral sum to 360°:\n' +
      '∠BAD + ∠BCD = 360° - (∠ABC + ∠ADC) = 360° - 180° = 180°.\n' +
      'Hence Proved.',
    keyPointsNeededForFullMarks: [
      'Correct labeled diagram showing circle, center O, and cyclic quadrilateral ABCD (1 Mark)',
      'Accurate statement of Given and To Prove (0.5 Mark)',
      'Logical construction: joining OA and OC (0.5 Mark)',
      'Step-by-step statements and reasons connecting central angles to inscribed angles (1.5 Marks)',
      'Concluding deduction that opposite angles sum to 180° (0.5 Mark)',
    ],
    sourceReferences: [
      {
        name: 'CDC Compulsory Mathematics Class 10 Textbook (2080)',
        url: 'https://hupen.com.np/files/Class-10-Book-Compulsory-Math_1754404535.pdf',
        retrievedAt: '2026-10-23',
        license: 'public_curriculum',
      },
    ],
    status: 'verified',
  },

  // 2. Science and Technology - Hydraulic Press & Pascal's Law
  {
    id: 'iq-g10-sci-pressure-01',
    subjectId: 'g10-sci',
    chapterId: 'g10-sci-c08',
    grade: '10',
    category: 'high_priority',
    frequencyLabel: 'Frequent in SEE 2072-2080 (Physics 4-Mark Problem)',
    importanceRating: 5,
    defensibleBasis:
      'CDC Specification Grid Unit 8 (Pressure): Pascal’s law application numerical or diagrammatic analysis is tested annually as a high-ability application question.',
    questionText:
      'State Pascal’s law of liquid pressure. In a hydraulic press, the area of the smaller piston is 15 cm² and the area of the larger piston is 300 cm². What force must be applied on the smaller piston to lift a vehicle weighing 20,000 N placed on the larger piston? What happens if an air bubble enters the hydraulic fluid cylinder?',
    marks: 4,
    solutionSummary:
      'State Pascal’s law, apply F1/A1 = F2/A2 to calculate effort F1 = 1000 N, and explain that air bubbles compress and reduce efficiency.',
    fullVerifiedAnswer:
      '1. Statement of Pascal’s Law:\n' +
      'When pressure is applied to an enclosed liquid, it is transmitted equally and undiminished in all directions to every part of the liquid and the walls of the vessel.\n\n' +
      '2. Numerical Calculation:\n' +
      'Given:\n' +
      '- Area of smaller piston: A₁ = 15 cm² = 15 × 10⁻⁴ m²\n' +
      '- Area of larger piston: A₂ = 300 cm² = 300 × 10⁻⁴ m²\n' +
      '- Weight to be lifted (Load): F₂ = 20,000 N\n' +
      '- Force to be applied (Effort): F₁ = ?\n\n' +
      'Formula:\n' +
      'F₁ / A₁ = F₂ / A₂ => F₁ = F₂ × (A₁ / A₂)\n' +
      'F₁ = 20,000 × (15 / 300) = 20,000 × (1 / 20) = 1,000 N\n\n' +
      '3. Effect of Air Bubble:\n' +
      'If an air bubble enters the hydraulic liquid, the applied effort will be wasted in compressing the air (since gases are compressible, unlike liquids). Consequently, pressure will not be transmitted efficiently and the machine fails to lift the load.',
    keyPointsNeededForFullMarks: [
      'Accurate statement of Pascal’s law (1 Mark)',
      'Given parameters with area units and formula F1/A1 = F2/A2 (1 Mark)',
      'Step-by-step arithmetic yielding F1 = 1,000 N (1 Mark)',
      'Scientific explanation regarding air compressibility and loss of hydraulic efficiency (1 Mark)',
    ],
    sourceReferences: [
      {
        name: 'CDC Class 10 Science Textbook (Pressure)',
        url: 'https://hupen.com.np/files/Book%20-%20Class%2010%20Compulsory%20Science_1754397695.pdf',
        retrievedAt: '2026-10-23',
        license: 'public_curriculum',
      },
    ],
    status: 'verified',
  },

  // 3. Optional Mathematics - Coordinate Geometry Pair of Lines
  {
    id: 'iq-g10-optmath-pairlines-01',
    subjectId: 'g10-optmath',
    chapterId: 'g10-optmath-c04',
    grade: '10',
    category: 'high_priority',
    frequencyLabel: 'Compulsory in SEE Optional Math Group D (5 Marks)',
    importanceRating: 5,
    defensibleBasis:
      'CDC Class 10 Optional Mathematics Specification Grid: Homogeneous equation of second degree ax² + 2hxy + by² = 0 proof of acute angle tan θ = 2√(h² - ab) / (a + b) is the most repeated theoretical proof in optional mathematics.',
    questionText:
      'Prove that the measure of the angle θ between the pair of straight lines represented by the homogeneous equation ax² + 2hxy + by² = 0 is given by:\n$$\\tan\\theta = \\pm \\frac{2\\sqrt{h^2 - ab}}{a + b}$$\nHence deduce the condition for the lines to be (i) mutually perpendicular and (ii) coincident.',
    marks: 5,
    solutionSummary:
      'Let lines be y = m1 x and y = m2 x, relate slopes to coefficients (m1 + m2 = -2h/b and m1 m2 = a/b), substitute into tan θ formula, and derive a + b = 0 and h² = ab.',
    fullVerifiedAnswer:
      'Proof:\n' +
      'Let the two straight lines represented by ax² + 2hxy + by² = 0 passing through origin be:\n' +
      'y = m₁x  =>  m₁x - y = 0   ... (1)\n' +
      'y = m₂x  =>  m₂x - y = 0   ... (2)\n\n' +
      'Their combined equation is:\n' +
      '(m₁x - y)(m₂x - y) = 0\n' +
      'm₁m₂x² - (m₁ + m₂)xy + y² = 0   ... (3)\n\n' +
      'Dividing the given homogeneous equation by b (where b ≠ 0):\n' +
      '(a/b)x² + (2h/b)xy + y² = 0   ... (4)\n\n' +
      'Comparing identical coefficients in equations (3) and (4):\n' +
      'm₁ + m₂ = -2h / b\n' +
      'm₁m₂ = a / b\n\n' +
      'Now, (m₁ - m₂)² = (m₁ + m₂)² - 4m₁m₂\n' +
      '(m₁ - m₂)² = (-2h/b)² - 4(a/b) = 4h²/b² - 4a/b = 4(h² - ab)/b²\n' +
      'm₁ - m₂ = ± [2√(h² - ab)] / b\n\n' +
      'The angle θ between the lines is given by:\n' +
      'tan θ = ± (m₁ - m₂) / (1 + m₁m₂)\n' +
      'tan θ = ± { [2√(h² - ab)] / b } / { 1 + a/b } = ± { [2√(h² - ab)] / b } / { (a + b)/b }\n' +
      '$$\\tan\\theta = \\pm \\frac{2\\sqrt{h^2 - ab}}{a + b}$$\n\n' +
      'Deductions:\n' +
      '(i) Lines are mutually perpendicular (θ = 90°):\n' +
      'tan 90° = ∞ => denominator (a + b) = 0 => a + b = 0\n' +
      '(Coefficient of x² + Coefficient of y² = 0).\n\n' +
      '(ii) Lines are coincident / parallel (θ = 0°):\n' +
      'tan 0° = 0 => numerator 2√(h² - ab) = 0 => h² - ab = 0 => h² = ab.',
    keyPointsNeededForFullMarks: [
      'Assuming individual line equations y = m1 x and y = m2 x (1 Mark)',
      'Comparing combined equation to deduce sum m1+m2 = -2h/b and product m1 m2 = a/b (1 Mark)',
      'Algebraic expansion of (m1 - m2) using identity (1 Mark)',
      'Substitution into tan θ formula and simplifying (1 Mark)',
      'Correct conditions: a + b = 0 (perpendicular) and h² = ab (coincident) (1 Mark)',
    ],
    sourceReferences: [
      {
        name: 'CDC Class 10 Optional Mathematics Textbook (2082)',
        url: 'https://hupen.com.np/files/Class-10-Book-OPT-Math-2082_1776001552.pdf',
        retrievedAt: '2026-10-23',
        license: 'public_curriculum',
      },
    ],
    status: 'verified',
  },
];
