import { AssignmentItem } from '../types';

/**
 * Grade 10 (SEE) Comprehensive Curriculum Assignments
 * All multi-part subquestions contain 100% complete step-by-step verified solutions and rubrics.
 */
export const SEE_GRADE10_ASSIGNMENTS: AssignmentItem[] = [
  // 1. Compulsory Mathematics Assignment
  {
    id: 'asg-g10-cmath-quadratic-01',
    subjectId: 'g10-cmath',
    chapterId: 'g10-cmath-c07',
    grade: '10',
    assignmentNumber: 1,
    title: 'Assignment Set 1: Quadratic Equations & Real-World Modeling',
    instructions:
      'Attempt all questions with complete algebraic working, formula substitutions, and units. Verify answers against problem constraints.',
    totalMarks: 20,
    suggestedDurationMinutes: 60,
    subQuestions: [
      {
        number: '1.a',
        marks: 4,
        question:
          'Derive the standard quadratic formula x = [-b ± √(b² - 4ac)] / 2a from ax² + bx + c = 0 by completing the square.',
        fullSolution:
          'Given ax² + bx + c = 0 with a ≠ 0:\n' +
          '1. Divide by a: x² + (b/a)x + c/a = 0\n' +
          '2. Transpose c/a: x² + (b/a)x = -c/a\n' +
          '3. Add (b/2a)² to both sides: x² + 2(x)(b/2a) + (b/2a)² = (b²/4a²) - (c/a)\n' +
          '4. Factor left side: (x + b/2a)² = (b² - 4ac) / 4a²\n' +
          '5. Square root: x + b/2a = ±√(b² - 4ac) / 2a\n' +
          '6. Isolate x: x = [-b ± √(b² - 4ac)] / 2a.',
        finalResult: 'x = [-b ± √(b² - 4ac)] / 2a',
      },
      {
        number: '1.b',
        marks: 5,
        question:
          'The length of a rectangular sports ground in Pokhara is 10 m more than its breadth. If the area of the ground is 600 m², find the perimeter of the ground.',
        fullSolution:
          'Let breadth = x meters. Then length = (x + 10) meters.\n' +
          'Area = length × breadth = x(x + 10) = 600\n' +
          'x² + 10x - 600 = 0\n' +
          'Factorizing: x² + 30x - 20x - 600 = 0 => (x + 30)(x - 20) = 0\n' +
          'Since physical dimensions cannot be negative: x = 20 m (breadth).\n' +
          'Length = 20 + 10 = 30 m.\n' +
          'Perimeter = 2(length + breadth) = 2(30 + 20) = 2(50) = 100 meters.',
        finalResult: 'Perimeter = 100 meters',
      },
      {
        number: '1.c',
        marks: 5,
        question:
          'A plane travels 1200 km at a uniform speed. If the speed had been 100 km/h more, the journey would have taken 1 hour less. Find the original speed of the plane.',
        fullSolution:
          'Let the original speed be v km/h.\n' +
          'Time taken at original speed: t₁ = 1200 / v hours.\n' +
          'New speed = (v + 100) km/h; New time: t₂ = 1200 / (v + 100) hours.\n' +
          'Given: t₁ - t₂ = 1\n' +
          '1200/v - 1200/(v + 100) = 1\n' +
          '1200 [(v + 100 - v) / (v(v + 100))] = 1\n' +
          '1200 [100 / (v² + 100v)] = 1 => 120,000 = v² + 100v\n' +
          'v² + 100v - 120,000 = 0\n' +
          '(v + 400)(v - 300) = 0 => v = 300 km/h (speed cannot be negative).\n' +
          'Hence, the original speed of the plane is 300 km/h.',
        finalResult: 'Original speed = 300 km/h',
      },
      {
        number: '1.d',
        marks: 6,
        question:
          'Solve for x: (x - 1)/(x + 1) + (x - 2)/(x + 2) = 3 (where x ≠ -1, x ≠ -2).',
        fullSolution:
          'Take LCM of denominators: [(x - 1)(x + 2) + (x - 2)(x + 1)] / [(x + 1)(x + 2)] = 3\n' +
          '[(x² + x - 2) + (x² - x - 2)] / (x² + 3x + 2) = 3\n' +
          '(2x² - 4) / (x² + 3x + 2) = 3\n' +
          '2x² - 4 = 3(x² + 3x + 2) = 3x² + 9x + 6\n' +
          '3x² - 2x² + 9x + 6 + 4 = 0 => x² + 9x + 10 = 0\n' +
          'Using quadratic formula x = [-b ± √(b² - 4ac)] / 2a with a=1, b=9, c=10:\n' +
          'x = [-9 ± √(81 - 4(1)(10))] / 2 = [-9 ± √(81 - 40)] / 2 = [-9 ± √41] / 2\n' +
          'x₁ = (-9 + √41)/2 ≈ -1.30, and x₂ = (-9 - √41)/2 ≈ -7.70.',
        finalResult: 'x = (-9 ± √41) / 2',
      },
    ],
    sourceReferences: [
      {
        name: 'CDC Class 10 Mathematics Textbook Unit 7',
        url: 'https://hupen.com.np/files/Class-10-Book-Compulsory-Math_1754404535.pdf',
        retrievedAt: '2026-10-23',
        license: 'public_curriculum',
      },
    ],
    status: 'verified',
    createdAt: '2026-10-23',
  },

  // 2. Science and Technology Assignment
  {
    id: 'asg-g10-sci-fluids-01',
    subjectId: 'g10-sci',
    chapterId: 'g10-sci-c08',
    grade: '10',
    assignmentNumber: 1,
    title: 'Assignment Set 1: Fluid Mechanics, Hydraulics & Buoyancy',
    instructions:
      'Solve all numerical and theoretical subquestions with SI units and clear physical principles.',
    totalMarks: 20,
    suggestedDurationMinutes: 50,
    subQuestions: [
      {
        number: '1.a',
        marks: 5,
        question:
          'Prove that the pressure exerted by a static liquid column at depth h is given by P = hρg, and state two factors on which liquid pressure does not depend.',
        fullSolution:
          'Consider a liquid cylinder of cross-sectional area A, depth h, and liquid density ρ:\n' +
          '1. Volume V = A × h\n' +
          '2. Mass m = V × ρ = A · h · ρ\n' +
          '3. Weight / Downward Thrust W = m · g = A · h · ρ · g\n' +
          '4. Pressure P = Thrust / Area = (A · h · ρ · g) / A = hρg. Hence proved.\n\n' +
          'Two factors it does NOT depend on:\n' +
          '(i) The shape of the containing vessel.\n' +
          '(ii) The surface area or total volume of the liquid.',
        finalResult: 'P = hρg',
      },
      {
        number: '1.b',
        marks: 5,
        question:
          'A rectangular wooden block of dimensions 20 cm × 10 cm × 5 cm has a mass of 600 g. (i) Calculate the density of the wood. (ii) When placed in water (density = 1 g/cm³), calculate the volume of wood submerged and the fraction of the block that remains above water.',
        fullSolution:
          '(i) Volume of block V = 20 × 10 × 5 = 1000 cm³.\n' +
          'Density of wood ρ_wood = mass / volume = 600 g / 1000 cm³ = 0.6 g/cm³ (or 600 kg/m³).\n\n' +
          '(ii) By the Law of Floatation:\n' +
          'Weight of floating block = Weight of displaced water\n' +
          'V_total × ρ_wood × g = V_submerged × ρ_water × g\n' +
          'V_submerged = V_total × (ρ_wood / ρ_water) = 1000 cm³ × (0.6 / 1.0) = 600 cm³.\n\n' +
          'Volume above water = 1000 - 600 = 400 cm³.\n' +
          'Fraction above water = 400 / 1000 = 4/10 = 2/5 (or 40%).',
        finalResult: 'Density = 0.6 g/cm³; Submerged volume = 600 cm³; Fraction above water = 40%',
      },
      {
        number: '1.c',
        marks: 5,
        question:
          'Explain why: (a) An iron nail sinks in water but a giant ship made of iron floats on water. (b) It is easier to swim in sea water than in river water. (c) A hydraulic brake multiplies force.',
        fullSolution:
          '(a) An iron nail is solid with compact density (7.8 g/cm³) greater than water, displacing water of weight less than its own weight (sinks). A ship is hollowed with large air chambers, making its overall average density much less than water, thus displacing water equal to its huge weight (floats).\n\n' +
          '(b) Sea water contains dissolved mineral salts, making its density (approx 1025 kg/m³) higher than fresh river water (1000 kg/m³). Higher liquid density exerts greater upthrust (U = Vρg), supporting the swimmer with less effort.\n\n' +
          '(c) In a hydraulic brake system, pressure applied on a small master cylinder piston is transmitted equally (by Pascal’s law) to broad slave brake cylinders. Because F₂ = F₁ · (A₂ / A₁), the force on the brake pads is magnified many times.',
        finalResult: 'Scientific reasoning verified according to Archimedes and Pascal principles.',
      },
      {
        number: '1.d',
        marks: 5,
        question:
          'A hydraulic car lift has a small piston of diameter 4 cm and a large piston of diameter 20 cm. If an effort of 200 N is applied to the small piston, what is the maximum weight the lift can hoist? (Take π = 3.14).',
        fullSolution:
          'Given:\n' +
          '- Diameter of small piston d₁ = 4 cm => Radius r₁ = 2 cm => Area A₁ = π(2)² = 4π cm²\n' +
          '- Diameter of large piston d₂ = 20 cm => Radius r₂ = 10 cm => Area A₂ = π(10)² = 100π cm²\n' +
          '- Applied effort F₁ = 200 N\n\n' +
          'By Pascal’s Law in hydraulics:\n' +
          'F₂ / A₂ = F₁ / A₁ => F₂ = F₁ × (A₂ / A₁)\n' +
          'F₂ = 200 N × (100π / 4π) = 200 × 25 = 5,000 N.\n' +
          'Maximum mass hoisted = F₂ / g = 5000 / 9.8 ≈ 510.2 kg.',
        finalResult: 'Maximum weight hoisted = 5,000 N (approx 510 kg mass)',
      },
    ],
    sourceReferences: [
      {
        name: 'CDC Class 10 Science Textbook Unit 8',
        url: 'https://hupen.com.np/files/Book%20-%20Class%2010%20Compulsory%20Science_1754397695.pdf',
        retrievedAt: '2026-10-23',
        license: 'public_curriculum',
      },
    ],
    status: 'verified',
    createdAt: '2026-10-23',
  },
];
