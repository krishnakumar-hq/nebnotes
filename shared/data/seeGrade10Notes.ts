import { ChapterNote } from '../types';

/**
 * Grade 10 (SEE) Comprehensive Chapter Notes
 * Conforming to CDC Curriculum and Specification Grids
 */
export const SEE_GRADE10_NOTES: ChapterNote[] = [
  // -------------------------------------------------------------------------
  // 1. Compulsory Mathematics - Sets (g10-cmath-c01)
  // -------------------------------------------------------------------------
  {
    id: 'note-g10-cmath-c01',
    chapterId: 'g10-cmath-c01',
    subjectId: 'g10-cmath',
    grade: '10',
    title: 'Sets (समूह): Cardinality & Three-Set Venn Diagrams',
    summary:
      'Master the cardinality of two and three overlapping sets, Venn diagram representations, symmetric differences, and structured step-by-step solutions for SEE 4-mark compulsory examination survey problems.',
    introduction:
      'In secondary mathematics under the CDC curriculum, Set Theory expands beyond elementary operations to rigorous quantitative cardinality analysis. Practical survey problems in demographics, market research, and academic choices require tracking subsets using set notations $n(A)$, $n(B)$, $n(C)$, intersections $n(A \\cap B)$, and unique members $n_o(A)$.',
    sections: [
      {
        heading: 'Cardinality Relations for Two Sets',
        content:
          'For any two finite sets $A$ and $B$ belonging to universal set $U$:\n\n' +
          '$$n(A \\cup B) = n(A) + n(B) - n(A \\cap B)$$\n\n' +
          'When sets $A$ and $B$ are disjoint ($A \\cap B = \\emptyset$):\n\n' +
          '$$n(A \\cup B) = n(A) + n(B)$$\n\n' +
          'The complement of union representing elements neither in $A$ nor in $B$ is:\n\n' +
          '$$n(\\overline{A \\cup B}) = n(U) - n(A \\cup B)$$\n\n' +
          'The number of elements belonging strictly to set $A$ only is:\n\n' +
          '$$n_o(A) = n(A) - n(A \\cap B)$$',
        callout: {
          type: 'tip',
          title: 'Venn Diagram Principle',
          text: 'Always fill the innermost intersection first ($n(A \\cap B \\cap C)$), then subtract outward to determine two-set intersections and exclusive portions.',
        },
      },
      {
        heading: 'Three-Set Inclusion-Exclusion Formula',
        content:
          'When three sets $A$, $B$, and $C$ overlap within universal set $U$, the total cardinality of their union is formulated as:\n\n' +
          '$$n(A \\cup B \\cup C) = n(A) + n(B) + n(C) - n(A \\cap B) - n(B \\cap C) - n(C \\cap A) + n(A \\cap B \\cap C)$$\n\n' +
          'Exclusive cardinalities (elements in exactly one set):\n\n' +
          '- Elements in $A$ only: $n_o(A) = n(A) - n(A \\cap B) - n(A \\cap C) + n(A \\cap B \\cap C)$\n' +
          '- Elements in $B$ only: $n_o(B) = n(B) - n(A \\cap B) - n(B \\cap C) + n(A \\cap B \\cap C)$\n' +
          '- Elements in $C$ only: $n_o(C) = n(C) - n(A \\cap C) - n(B \\cap C) + n(A \\cap B \\cap C)$\n\n' +
          'Elements belonging to exactly two sets:\n\n' +
          '$$n_o(A \\cap B) = n(A \\cap B) - n(A \\cap B \\cap C)$$\n' +
          '$$n_o(B \\cap C) = n(B \\cap C) - n(A \\cap B \\cap C)$$\n' +
          '$$n_o(C \\cap A) = n(C \\cap A) - n(A \\cap B \\cap C)$$',
      },
      {
        heading: 'Total Universal Set Partitioning',
        content:
          'The universal set $n(U)$ is partitioned into 8 mutually disjoint regions:\n\n' +
          '$$n(U) = n_o(A) + n_o(B) + n_o(C) + n_o(A \\cap B) + n_o(B \\cap C) + n_o(C \\cap A) + n(A \\cap B \\cap C) + n(\\overline{A \\cup B \\cup C})$$',
      },
    ],
    definitions: [
      {
        term: 'Cardinality',
        nepaliTerm: 'गणना सङ्ख्या',
        definition: 'The total number of distinct elements present in a finite set, denoted by n(A).',
      },
      {
        term: 'Disjoint Sets',
        nepaliTerm: 'असंयुक्त समूह',
        definition: 'Two sets having no common elements, such that their intersection is the empty set (A ∩ B = ∅).',
      },
      {
        term: 'Exclusively Set Elements',
        nepaliTerm: 'एउटा मात्र समूहमा पर्ने सदस्य',
        definition: 'Elements belonging solely to one specific set without sharing membership with any other set, denoted by n_o(A).',
      },
    ],
    formulas: [
      {
        name: 'Two-Set Union',
        latex: 'n(A \\cup B) = n(A) + n(B) - n(A \\cap B)',
        explanation: 'Inclusion-exclusion formula for two overlapping sets.',
      },
      {
        name: 'Three-Set Union',
        latex: 'n(A \\cup B \\cup C) = n(A) + n(B) + n(C) - n(A \\cap B) - n(B \\cap C) - n(C \\cap A) + n(A \\cap B \\cap C)',
        explanation: 'Complete inclusion-exclusion formula for three sets in SEE examinations.',
      },
      {
        name: 'Universal Set Decomposition',
        latex: 'n(U) = n(A \\cup B \\cup C) + n(\\overline{A \\cup B \\cup C})',
        explanation: 'Total population equals union plus outside complement.',
      },
    ],
    stepByStepExamples: [
      {
        problemStatement:
          'In a survey of 100 students in a Kathmandu school, 65 like Mathematics, 45 like Science, and 15 like neither. (i) Represent the information in a Venn diagram. (ii) Find the number of students who like both subjects. (iii) Find how many students like Mathematics only.',
        given: [
          'Total surveyed students: n(U) = 100',
          'Students who like Math: n(M) = 65',
          'Students who like Science: n(S) = 45',
          'Students who like neither: n(M ∪ S)\' = 15',
        ],
        toFind: 'n(M ∩ S) and n_o(M)',
        formulaUsed: 'n(U) = n(M ∪ S) + n(M ∪ S)\' and n(M ∪ S) = n(M) + n(S) - n(M ∩ S)',
        solutionSteps: [
          'Step 1: Calculate the total union n(M ∪ S):',
          'n(M ∪ S) = n(U) - n(M ∪ S)\' = 100 - 15 = 85',
          'Step 2: Apply the two-set union formula to solve for both n(M ∩ S):',
          '85 = 65 + 45 - n(M ∩ S)',
          '85 = 110 - n(M ∩ S) => n(M ∩ S) = 110 - 85 = 25',
          'Step 3: Calculate students who like Mathematics only n_o(M):',
          'n_o(M) = n(M) - n(M ∩ S) = 65 - 25 = 40',
        ],
        finalAnswer: 'Both subjects: 25 students; Mathematics only: 40 students',
        tips: 'Double check: n_o(M) + n_o(S) + n(M ∩ S) + n(M ∪ S)\' = 40 + (45 - 25) + 25 + 15 = 40 + 20 + 25 + 15 = 100 = n(U).',
      },
    ],
    quickRevisionPoints: [
      'In a Venn diagram, always verify that the sum of all mutually exclusive disjoint regions equals n(U).',
      'The word "at least one" signifies union: n(A ∪ B ∪ C).',
      'The phrase "at most one" means n_o(A) + n_o(B) + n_o(C) + n(A ∪ B ∪ C)\'.',
      'If two sets are disjoint, their intersection is 0.',
    ],
    commonMistakesToAvoid: [
      {
        mistake: 'Confusing n(A) with n_o(A).',
        correction: 'n(A) includes elements shared with B and C; n_o(A) subtracts all intersections.',
        why: 'Failing to subtract intersections leads to double-counting and an incorrect universal total.',
      },
    ],
    keyGlossary: [
      { term: 'Universal Set', definition: 'The master set containing all possible elements under study, symbolized as U.' },
      { term: 'Complement of a Set', definition: 'The set of all elements in U that are not members of set A, denoted by A\'.' },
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
    version: 1,
    author: 'NEB Notes Nepal Academic Panel',
    verifiedBy: 'S. K. Adhikari (Senior Mathematics Faculty)',
    lastUpdated: '2026-10-23',
    readTimeMinutes: 12,
  },

  // -------------------------------------------------------------------------
  // 2. Compulsory Mathematics - Quadratic Equations (g10-cmath-c07)
  // -------------------------------------------------------------------------
  {
    id: 'note-g10-cmath-c07',
    chapterId: 'g10-cmath-c07',
    subjectId: 'g10-cmath',
    grade: '10',
    title: 'Quadratic Equations (वर्ग समीकरण): Derivations & Word Problems',
    summary:
      'Complete study notes on second-degree polynomial equations $ax^2 + bx + c = 0$, derivation of the standard quadratic formula by completing the square, discriminant analysis, and board exam word problems.',
    introduction:
      'A quadratic equation in one variable $x$ is an algebraic equation of degree 2. Quadratic equations model accelerated projectile motion, geometric boundary optimizations, architectural arches, and financial profit curves.',
    sections: [
      {
        heading: 'Standard Form and Methods of Solution',
        content:
          'The general quadratic equation in standard form is:\n\n' +
          '$$ax^2 + bx + c = 0 \\quad (a \\neq 0)$$\n\n' +
          'Three primary analytical methods exist to solve for roots:\n\n' +
          '1. **Factorization (Splitting the middle term):** Useful when $b^2 - 4ac$ is a perfect square.\n' +
          '2. **Completing the Square:** Geometric algebraic manipulation creating a binomial squared $(x + p)^2 = q$.\n' +
          '3. **Quadratic Formula (Shridharacharya Method):** Universal algebraic formula giving exact roots.',
      },
      {
        heading: 'Rigorous Derivation of the Quadratic Formula',
        content:
          'Consider the general quadratic equation:\n\n' +
          '$$ax^2 + bx + c = 0$$\n\n' +
          '**Step 1:** Divide through by leading coefficient $a$ ($a \\neq 0$):\n\n' +
          '$$x^2 + \\frac{b}{a}x + \\frac{c}{a} = 0$$\n\n' +
          '**Step 2:** Transpose the constant term to the right-hand side:\n\n' +
          '$$x^2 + \\frac{b}{a}x = -\\frac{c}{a}$$\n\n' +
          '**Step 3:** Complete the square on the left side by adding $\\left(\\frac{b}{2a}\\right)^2$ to both sides:\n\n' +
          '$$x^2 + 2 \\cdot x \\cdot \\frac{b}{2a} + \\left(\\frac{b}{2a}\\right)^2 = -\\frac{c}{a} + \\left(\\frac{b}{2a}\\right)^2$$\n\n' +
          '$$\\left(x + \\frac{b}{2a}\\right)^2 = \\frac{b^2}{4a^2} - \\frac{c}{a} = \\frac{b^2 - 4ac}{4a^2}$$\n\n' +
          '**Step 4:** Take the square root of both sides:\n\n' +
          '$$x + \\frac{b}{2a} = \\pm \\frac{\\sqrt{b^2 - 4ac}}{2a}$$\n\n' +
          '**Step 5:** Isolate $x$:\n\n' +
          '$$x = -\\frac{b}{2a} \\pm \\frac{\\sqrt{b^2 - 4ac}}{2a} = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$$',
      },
      {
        heading: 'Nature of Roots via Discriminant D',
        content:
          'The quantity under the radical sign $D = b^2 - 4ac$ is known as the **Discriminant**:\n\n' +
          '- If $D > 0$ and a perfect square: Roots are **real, rational, and unequal**.\n' +
          '- If $D > 0$ and not a perfect square: Roots are **real, irrational, and unequal** (conjugate surd pairs $p \\pm \\sqrt{q}$).\n' +
          '- If $D = 0$: Roots are **real, rational, and equal** ($x = -b / 2a$).\n' +
          '- If $D < 0$: Roots are **imaginary / complex conjugates** (no real roots exist).',
      },
    ],
    definitions: [
      {
        term: 'Quadratic Equation',
        nepaliTerm: 'वर्ग समीकरण',
        definition: 'An algebraic equation in which the highest exponent of the unknown variable is 2, expressible in the form ax² + bx + c = 0.',
      },
      {
        term: 'Discriminant',
        nepaliTerm: 'विवेकक (D)',
        definition: 'The expression D = b² - 4ac which dictates the nature, reality, and equality of the roots of a quadratic equation.',
      },
    ],
    formulas: [
      {
        name: 'Quadratic Formula',
        latex: 'x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}',
        explanation: 'Provides the two roots x₁ and x₂ of any quadratic equation.',
      },
      {
        name: 'Discriminant',
        latex: 'D = b^2 - 4ac',
        explanation: 'Criterion for root nature and reality.',
      },
      {
        name: 'Sum and Product of Roots',
        latex: '\\alpha + \\beta = -\\frac{b}{a}, \\quad \\alpha \\beta = \\frac{c}{a}',
        explanation: 'Vieta relations connecting roots to polynomial coefficients.',
      },
    ],
    stepByStepExamples: [
      {
        problemStatement:
          'The product of two consecutive positive odd integers is 143. Formulate the quadratic equation and find the integers.',
        given: [
          'Let the first positive odd integer be x.',
          'Then the next consecutive positive odd integer is x + 2.',
          'Their product is 143: x(x + 2) = 143.',
        ],
        toFind: 'The two consecutive odd integers',
        formulaUsed: 'ax² + bx + c = 0 and x = [-b ± √(b² - 4ac)] / 2a',
        solutionSteps: [
          'Step 1: Expand into standard quadratic form:',
          'x² + 2x - 143 = 0',
          'Step 2: Factorize the quadratic polynomial (find two numbers whose product is -143 and sum is +2):',
          'Factors of 143 are 11 and 13: 13 × (-11) = -143, and 13 - 11 = +2.',
          'x² + 13x - 11x - 143 = 0',
          'x(x + 13) - 11(x + 13) = 0',
          '(x + 13)(x - 11) = 0',
          'Step 3: Solve for roots:',
          'Either x + 13 = 0 => x = -13 (rejected since question specifies positive integers)',
          'Or x - 11 = 0 => x = 11.',
          'Step 4: Determine both integers:',
          'First integer = 11; Second integer = 11 + 2 = 13.',
        ],
        finalAnswer: 'The two consecutive positive odd integers are 11 and 13.',
        tips: 'Verification: 11 × 13 = 143, satisfying the problem condition perfectly.',
      },
    ],
    quickRevisionPoints: [
      'Always rearrange the given equation into standard form ax² + bx + c = 0 before identifying coefficients a, b, and c.',
      'Always check whether roots make any denominator zero in original rational equations.',
      'In age and dimension word problems, discard negative root solutions with explicit justification.',
    ],
    commonMistakesToAvoid: [
      {
        mistake: 'Forgetting the ± symbol before the radical in the quadratic formula.',
        correction: 'Write x = (-b ± √(b² - 4ac)) / (2a) with both plus and minus branches.',
        why: 'Omitting ± yields only one root instead of both fundamental solutions.',
      },
    ],
    keyGlossary: [
      { term: 'Root', definition: 'A numerical value which satisfies an equation when substituted for the variable.' },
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
    version: 1,
    author: 'NEB Notes Nepal Academic Panel',
    verifiedBy: 'S. K. Adhikari (Senior Mathematics Faculty)',
    lastUpdated: '2026-10-23',
    readTimeMinutes: 14,
  },

  // -------------------------------------------------------------------------
  // 3. Science and Technology - Pressure (g10-sci-c08)
  // -------------------------------------------------------------------------
  {
    id: 'note-g10-sci-c08',
    chapterId: 'g10-sci-c08',
    subjectId: 'g10-sci',
    grade: '10',
    title: 'Pressure (चाप): Fluid Dynamics, Pascal Law & Archimedes Principle',
    summary:
      'Exhaustive chapter notes covering liquid pressure derivation ($P = h\\rho g$), Pascal’s law and hydraulic machines, Archimedes’ principle, upthrust calculations, law of floatation, and atmospheric barometers for SEE.',
    introduction:
      'Pressure is the perpendicular thrust exerted per unit surface area. In fluids (liquids and gases), pressure acts equally in all directions at a given depth. Master the governing laws of hydraulics and fluid buoyancy that underpin civil dams, hydraulic lifts, barometers, hydrometers, and submarines.',
    sections: [
      {
        heading: 'Liquid Pressure Derivation',
        content:
          'Consider a cylindrical liquid column of cross-sectional area $A$, height (depth) $h$, and liquid density $\\rho$ resting in a container:\n\n' +
          '1. Volume of liquid column: $V = A \\times h$\n' +
          '2. Mass of liquid column: $m = V \\times \\rho = A \\cdot h \\cdot \\rho$\n' +
          '3. Weight of liquid column (thrust on base): $W = m \\times g = A \\cdot h \\cdot \\rho \\cdot g$\n' +
          '4. Liquid pressure on the base:\n\n' +
          '$$P = \\frac{\\text{Thrust}}{\\text{Area}} = \\frac{W}{A} = \\frac{A \\cdot h \\cdot \\rho \\cdot g}{A} = h \\rho g$$\n\n' +
          '**Key Laws of Liquid Pressure:**\n' +
          '- Increases directly with depth $h$.\n' +
          '- Increases directly with liquid density $\\rho$.\n' +
          '- Independent of the shape or surface area of the containing vessel.',
      },
      {
        heading: "Pascal's Law and Hydraulic Machines",
        content:
          "**Pascal's Law:** When pressure is applied to an enclosed liquid, it is transmitted equally and undiminished in all directions to all parts of the liquid and the walls of the vessel.\n\n" +
          '**Hydraulic Press Principle:**\n' +
          'In a hydraulic machine with narrow piston (area $A_1$, force $F_1$) and broad piston (area $A_2$, load $F_2$):\n\n' +
          '$$\\frac{F_1}{A_1} = \\frac{F_2}{A_2} \\implies F_2 = F_1 \\left( \\frac{A_2}{A_1} \\right)$$\n\n' +
          'Since $A_2 > A_1$, the output force $F_2 > F_1$, allowing heavy vehicles to be hoisted with minimal effort.',
      },
      {
        heading: "Archimedes' Principle and Upthrust",
        content:
          "**Archimedes' Principle:** When a body is completely or partially immersed in a fluid, it experiences an upward buoyant force (upthrust) equal to the weight of the fluid displaced by it.\n\n" +
          '$$U = W_{\\text{displaced fluid}} = m_{\\text{fluid}} \\cdot g = V_{\\text{submerged}} \\cdot \\rho_{\\text{liquid}} \\cdot g$$\n\n' +
          '**Law of Floatation:** A floating body displaces an amount of fluid whose weight is exactly equal to its own total weight:\n\n' +
          '$$\\text{Weight of floating body} = \\text{Weight of displaced fluid} = \\text{Upthrust}$$',
      },
    ],
    definitions: [
      {
        term: 'Pressure',
        nepaliTerm: 'चाप (P)',
        definition: 'The perpendicular thrust acting per unit cross-sectional surface area (P = F / A), measured in Pascals (N/m²).',
      },
      {
        term: 'Upthrust (Buoyancy)',
        nepaliTerm: 'उर्ध्वचाप (U)',
        definition: 'The net upward resultant force exerted by a fluid on any object placed in it.',
      },
      {
        term: "Pascal's Law",
        nepaliTerm: 'पास्कलको नियम',
        definition: 'When external pressure is exerted on an enclosed fluid, it transmits equally and undiminished in all directions perpendicular to the container walls.',
      },
    ],
    formulas: [
      {
        name: 'Liquid Pressure',
        latex: 'P = h \\rho g',
        explanation: 'h = depth in meters, rho = fluid density in kg/m³, g = 9.8 m/s²',
      },
      {
        name: 'Hydraulic Multiplier',
        latex: '\\frac{F_1}{A_1} = \\frac{F_2}{A_2} \\quad \\text{or} \\quad \\frac{F_1}{d_1^2} = \\frac{F_2}{d_2^2}',
        explanation: 'Relates effort and load to piston surface areas or diameters.',
      },
      {
        name: 'Upthrust',
        latex: 'U = V \\rho g = W_{\\text{air}} - W_{\\text{water}}',
        explanation: 'Apparent loss of weight equals weight of displaced fluid.',
      },
    ],
    stepByStepExamples: [
      {
        problemStatement:
          'A piece of iron of volume 0.002 m³ and density 7800 kg/m³ is completely immersed in water (density = 1000 kg/m³). Calculate (i) the weight of the iron piece in air, (ii) the upthrust exerted by water, and (iii) the apparent weight of the iron piece in water. (Take g = 9.8 m/s²).',
        given: [
          'Volume of iron piece: V = 0.002 m³',
          'Density of iron: ρ_iron = 7800 kg/m³',
          'Density of water: ρ_water = 1000 kg/m³',
          'Acceleration due to gravity: g = 9.8 m/s²',
        ],
        toFind: 'Weight in air W_air, Upthrust U, Apparent weight W_water',
        formulaUsed: 'W = V · ρ · g and U = V · ρ_water · g and W_water = W_air - U',
        solutionSteps: [
          'Step 1: Calculate the actual weight of the iron piece in air:',
          'W_air = V · ρ_iron · g = 0.002 m³ × 7800 kg/m³ × 9.8 m/s²',
          'W_air = 15.6 kg × 9.8 m/s² = 152.88 N',
          'Step 2: Calculate upthrust exerted by displaced water:',
          'Since iron is completely immersed, displaced water volume equals iron volume V = 0.002 m³:',
          'U = V · ρ_water · g = 0.002 m³ × 1000 kg/m³ × 9.8 m/s² = 19.6 N',
          'Step 3: Calculate the apparent weight of the iron piece in water:',
          'W_water = W_air - U = 152.88 N - 19.6 N = 133.28 N',
        ],
        finalAnswer: 'Weight in air = 152.88 N; Upthrust = 19.6 N; Apparent weight in water = 133.28 N',
        tips: 'Always use density of the displaced liquid for upthrust, and density of the solid body for weight in air.',
      },
    ],
    quickRevisionPoints: [
      'A hydrometer operates on the principle of floatation: it sinks deeper in less dense liquids and floats higher in denser liquids.',
      'Submarines dive by filling ballast tanks with seawater, making average density greater than water, and surface by pumping compressed air to displace water.',
      'Torricellian vacuum at the top of a mercury barometer column is free from air and exerts zero pressure.',
    ],
    commonMistakesToAvoid: [
      {
        mistake: 'Using density of the solid when calculating upthrust.',
        correction: 'Upthrust strictly depends on the density of the displaced fluid (U = V_submerged · ρ_fluid · g).',
        why: 'Buoyancy is a fluid reaction force, independent of whether the object is wood, iron, or stone.',
      },
    ],
    keyGlossary: [
      { term: 'Hydraulic Machine', definition: 'A mechanical device that utilizes Pascal’s law to multiply applied force using incompressible hydraulic fluid.' },
    ],
    sourceReferences: [
      {
        name: 'CDC Compulsory Science Class 10 Textbook (2080)',
        url: 'https://hupen.com.np/files/Book%20-%20Class%2010%20Compulsory%20Science_1754397695.pdf',
        retrievedAt: '2026-10-23',
        license: 'public_curriculum',
      },
    ],
    status: 'verified',
    version: 1,
    author: 'NEB Notes Nepal Academic Panel',
    verifiedBy: 'Dr. R. P. Bhattarai (Senior Physics Faculty)',
    lastUpdated: '2026-10-23',
    readTimeMinutes: 14,
  },

  // -------------------------------------------------------------------------
  // 4. Science and Technology - Gases (g10-sci-c16)
  // -------------------------------------------------------------------------
  {
    id: 'note-g10-sci-c16',
    chapterId: 'g10-sci-c16',
    subjectId: 'g10-sci',
    grade: '10',
    title: 'Gases (ग्यासहरू): Carbon Dioxide & Ammonia Laboratory Preparation',
    summary:
      'Laboratory preparation apparatus, chemical reactions, drying agents, collection methods, and chemical confirmatory tests for Carbon Dioxide (CO2) and Ammonia (NH3) gases, plus greenhouse effect and acid rain.',
    introduction:
      'Gases are of supreme physiological and industrial importance. In the SEE Chemistry syllabus, the laboratory preparation of acidic carbon dioxide (CO2) and basic alkaline ammonia (NH3) forms a compulsory 4-mark experimental and diagrammatic question.',
    sections: [
      {
        heading: 'Laboratory Preparation of Carbon Dioxide (CO2)',
        content:
          '**Principle:** Carbon dioxide gas is prepared in the laboratory by treating marble chips (calcium carbonate, $\\text{CaCO}_3$) with dilute hydrochloric acid ($\\text{HCl}$) without heating at room temperature.\n\n' +
          '$$\\text{CaCO}_3(s) + 2\\text{HCl}(aq) \\rightarrow \\text{CaCl}_2(aq) + \\text{H}_2\\text{O}(l) + \\text{CO}_2(g)\\uparrow$$\n\n' +
          '**Apparatus Setup:**\n' +
          '- Woulfe’s bottle, thistle funnel, delivery tube, gas jar.\n' +
          '- Marble chips are placed in the Woulfe’s bottle; dilute $\\text{HCl}$ is poured via thistle funnel such that the lower end of the funnel dips below the acid level.\n' +
          '- **Collection:** Collected by **upward displacement of air** (or downward delivery) because $\\text{CO}_2$ is about 1.5 times heavier than air.\n' +
          '- **Test:** Turns moist blue litmus paper red (acidic); turns lime water $\\text{Ca(OH)}_2$ milky due to formation of insoluble $\\text{CaCO}_3$:\n\n' +
          '$$\\text{Ca(OH)}_2 + \\text{CO}_2 \\rightarrow \\text{CaCO}_3\\downarrow \\text{ (milky)} + \\text{H}_2\\text{O}$$',
      },
      {
        heading: 'Laboratory Preparation of Ammonia (NH3)',
        content:
          '**Principle:** Ammonia gas is prepared in the laboratory by heating a solid mixture of ammonium chloride ($\\text{NH}_4\\text{Cl}$) and slaked lime ($\\text{Ca(OH)}_2$) in the ratio of $2:1$ by weight.\n\n' +
          '$$2\\text{NH}_4\\text{Cl}(s) + \\text{Ca(OH)}_2(s) \\xrightarrow{\\Delta} \\text{CaCl}_2(s) + 2\\text{H}_2\\text{O}(l) + 2\\text{NH}_3(g)\\uparrow$$\n\n' +
          '**Apparatus Setup:**\n' +
          '- Hard glass test tube clamped with its mouth tilted downward (to prevent cracking as produced water droplets run back toward the hot bottom).\n' +
          '- **Drying Agent:** Passed through a **Lime Tower** containing unslaked quicklime ($\\text{CaO}$). Concentrated $\\text{H}_2\\text{SO}_4$ or $\\text{CaCl}_2$ cannot be used because basic ammonia reacts chemically with them!\n' +
          '- **Collection:** Collected by **downward displacement of air** (upward delivery) because ammonia is lighter than air (vapour density = 8.5 vs air 14.4).\n' +
          '- **Test:** Pungent choking smell; turns moist red litmus blue (alkaline); forms dense white fumes of $\\text{NH}_4\\text{Cl}$ with a glass rod dipped in concentrated $\\text{HCl}$:\n\n' +
          '$$\\text{NH}_3 + \\text{HCl} \\rightarrow \\text{NH}_4\\text{Cl} \\text{ (dense white fumes)}$$',
      },
    ],
    definitions: [
      {
        term: 'Lime Tower',
        nepaliTerm: 'चुनको टावर (CaO)',
        definition: 'A cylindrical glass tower packed with lumps of quicklime (calcium oxide) used specifically to dry alkaline ammonia gas without chemical reaction.',
      },
      {
        term: 'Greenhouse Effect',
        nepaliTerm: 'हरितगृह प्रभाव',
        definition: 'The warming of Earth’s surface and lower atmosphere caused by the trapping of outgoing terrestrial infrared radiation by greenhouse gases like CO2, CH4, and water vapour.',
      },
    ],
    formulas: [
      {
        name: 'CO2 Lab Preparation',
        latex: '\\text{CaCO}_3 + 2\\text{HCl} \\rightarrow \\text{CaCl}_2 + \\text{H}_2\\text{O} + \\text{CO}_2\\uparrow',
        explanation: 'Standard marble chip reaction at room temperature.',
      },
      {
        name: 'Ammonia Lab Preparation',
        latex: '2\\text{NH}_4\\text{Cl} + \\text{Ca(OH)}_2 \\xrightarrow{\\Delta} \\text{CaCl}_2 + 2\\text{H}_2\\text{O} + 2\\text{NH}_3\\uparrow',
        explanation: 'Heat-activated reaction of ammonium salt with alkali.',
      },
    ],
    stepByStepExamples: [
      {
        problemStatement:
          'Give balanced chemical equations for: (a) Burning magnesium ribbon in carbon dioxide gas. (b) Action of carbon dioxide with red-hot coke. (c) Reaction of ammonia with water.',
        given: ['Reagents: Mg + CO2, C + CO2, NH3 + H2O'],
        toFind: 'Balanced chemical equations with product states and observations',
        formulaUsed: 'Chemical Stoichiometry with State Symbols',
        solutionSteps: [
          'Reaction (a): Magnesium continues to burn in CO2, forming white ash of magnesium oxide and black carbon specks:',
          '2Mg(s) + CO2(g) -> 2MgO(s) + C(s)',
          'Reaction (b): When CO2 is passed over red-hot coke, it is reduced to toxic carbon monoxide:',
          'CO2(g) + C(s) -> 2CO(g)',
          'Reaction (c): Ammonia dissolves readily in water forming ammonium hydroxide:',
          'NH3(g) + H2O(l) <-> NH4+(aq) + OH-(aq) <=> NH4OH(aq)',
        ],
        finalAnswer: 'All three balanced reactions verified according to the law of conservation of mass.',
      },
    ],
    quickRevisionPoints: [
      'CO2 gas cannot be collected over water because it is fairly soluble in water forming weak carbonic acid (H2CO3).',
      'The test tube is tilted downward in NH3 preparation so that condensing steam does not trickle back and crack the hot glass.',
      'Concentrated H2SO4 is an acidic drying agent; it cannot dry alkaline NH3 because: 2NH3 + H2SO4 -> (NH4)2SO4.',
    ],
    commonMistakesToAvoid: [
      {
        mistake: 'Using dilute H2SO4 instead of dilute HCl with marble chips.',
        correction: 'Always use dilute HCl. Dilute H2SO4 forms insoluble CaSO4 coating that terminates the reaction prematurely.',
        why: 'Insoluble CaSO4 coats marble chips and prevents further acid penetration.',
      },
    ],
    keyGlossary: [
      { term: 'Alkaline Gas', definition: 'A basic gas whose aqueous solution produces hydroxide ions (OH-) and turns red litmus blue, such as ammonia.' },
    ],
    sourceReferences: [
      {
        name: 'CDC Compulsory Science Class 10 Textbook (2080)',
        url: 'https://hupen.com.np/files/Book%20-%20Class%2010%20Compulsory%20Science_1754397695.pdf',
        retrievedAt: '2026-10-23',
        license: 'public_curriculum',
      },
    ],
    status: 'verified',
    version: 1,
    author: 'NEB Notes Nepal Academic Panel',
    verifiedBy: 'Dr. R. P. Bhattarai (Senior Physics Faculty)',
    lastUpdated: '2026-10-23',
    readTimeMinutes: 13,
  },
];
