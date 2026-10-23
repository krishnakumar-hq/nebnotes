import { ChapterNote } from '../types';

/**
 * Basic and Secondary Level Chapter Notes
 * Conforming strictly to ChapterNote interface in shared/types.ts
 */
export const BASIC_SECONDARY_NOTES: ChapterNote[] = [
  // ==========================================
  // GRADE 7 SCIENCE: UNIT 1 SCIENTIFIC LEARNING
  // ==========================================
  {
    id: 'note-g7-sci-u01',
    chapterId: 'g7-sci-u01',
    subjectId: 'g7-sci',
    grade: '7',
    title: 'Unit 1: Scientific Learning, Laboratory Practical Works & Report Writing',
    summary:
      'Investigation skills from the verified 368-page CDC textbook (p. 7-25): scientific attitude, measuring instruments, determining volume of irregular solids by liquid displacement, and structured scientific report drafting.',
    introduction:
      'Science begins with keen observation and curious questioning. In Grade 7, students learn to measure length, mass, and volume using standard instruments, and systematically document their practical experiments in formal scientific reports.',
    sections: [
      {
        heading: '1. Laboratory Measurement of Volume',
        content:
          'Regular geometric solids can have their volume calculated using mathematical formulas ($V = l \\times b \\times h$ for cuboids; $V = \\frac{4}{3}\\pi r^3$ for spheres). However, irregular solids such as stones or pebbles must be measured by liquid displacement in a graduated measuring cylinder:\n$$V = V_2 - V_1$$\nwhere $V_1$ is the initial volume of water and $V_2$ is the total volume with the solid completely submerged.',
        callout: {
          type: 'info',
          title: 'Laboratory Tip',
          text: 'Read the volume by placing your eye at the same horizontal level as the bottom of the curved water meniscus to avoid parallax error.',
        },
      },
      {
        heading: '2. Scientific Report Writing Format',
        content:
          'A formal scientific investigation report must include:\n1. Title\n2. Objective\n3. Materials Required\n4. Theory / Formula\n5. Procedure\n6. Observation Table\n7. Calculation\n8. Result / Conclusion\n9. Precautions Taken.',
      },
    ],
    definitions: [
      {
        term: 'Irregular Solid',
        definition: 'A solid object having an indefinite geometric shape whose volume is measured by liquid displacement.',
        nepaliTerm: 'अनियमित ठोस वस्तु',
      },
      {
        term: 'Meniscus',
        definition: 'The curved upper surface of a liquid column in a narrow tube.',
        nepaliTerm: 'मेनिस्कस',
      },
    ],
    formulas: [
      {
        name: 'Volume of Irregular Solid',
        latex: 'V = V_2 - V_1',
        explanation: 'Displaced liquid volume equals the volume of the immersed solid.',
        units: 'cm³ or mL',
      },
      {
        name: 'Density Formula',
        latex: 'D = \\frac{M}{V}',
        explanation: 'Mass per unit volume of a substance.',
        units: 'g/cm³ or kg/m³',
      },
    ],
    stepByStepExamples: [
      {
        problemStatement:
          'An irregular stone of mass 78 grams is gently lowered into a measuring cylinder containing 50 mL of water. The water level rises to 80 mL. Calculate the volume and density of the stone.',
        given: ['Mass M = 78 g', 'Initial water volume V1 = 50 mL', 'Final water volume V2 = 80 mL'],
        toFind: 'Volume V and Density D of the stone',
        formulaUsed: 'V = V_2 - V_1, \\quad D = \\frac{M}{V}',
        solutionSteps: [
          'Calculate volume by liquid displacement: V = 80 mL - 50 mL = 30 mL = 30 cm³.',
          'Calculate density: D = 78 g / 30 cm³ = 2.60 g/cm³.',
          'Convert to SI units: 2.60 × 1,000 = 2,600 kg/m³.',
        ],
        finalAnswer: 'Volume = 30 cm³, Density = 2.60 g/cm³ (2,600 kg/m³).',
      },
    ],
    quickRevisionPoints: [
      '1 mL of water occupies exactly 1 cm³ of volume.',
      'Parallax error is prevented by reading at horizontal eye level.',
      'Density of water is 1 g/cm³ or 1,000 kg/m³.',
    ],
    commonMistakesToAvoid: [
      {
        mistake: 'Reading the upper edges of the water curve instead of the bottom meniscus.',
        correction: 'Always align sight with the lowest point of the concave meniscus.',
        why: 'Surface tension causes edges to cling higher up the glass wall.',
      },
    ],
    keyGlossary: [
      {
        term: 'Parallax Error',
        definition: 'Apparent shift in the position of an object viewed along different lines of sight.',
      },
    ],
    sourceReferences: [
      {
        name: 'Grade 7 Science and Technology Textbook (p. 7-25)',
        url: 'https://s3-np1.datahub.com.np/veda-app/assets/806203/downloads/2023-04-27/H7b5tAFrXUVqfro7-1682585903.pdf',
        retrievedAt: '2026-10-23',
        license: 'public_curriculum',
      },
    ],
    status: 'verified',
    version: 1,
    author: 'CDC Basic Level Science Panel',
    lastUpdated: '2026-10-23',
    readTimeMinutes: 15,
  },

  // ==========================================
  // GRADE 7 SCIENCE: UNIT 6 FORCE AND MOTION
  // ==========================================
  {
    id: 'note-g7-sci-u06',
    chapterId: 'g7-sci-u06',
    subjectId: 'g7-sci',
    grade: '7',
    title: 'Unit 6: Force, Motion, Acceleration & Newton\'s Laws',
    summary:
      'Core physics concepts from the verified 368-page textbook (p. 165-191): speed, velocity, uniform acceleration, Newton\'s laws of motion, mass vs weight, and friction.',
    introduction:
      'Motion describes how an object changes its position over time. Newton\'s three laws of motion govern how forces cause acceleration, why objects have inertia, and how action and reaction pairs interact.',
    sections: [
      {
        heading: '1. Speed, Velocity and Acceleration',
        content:
          'Speed is the scalar rate of distance covered per unit time ($s = d/t$). Velocity is speed in a specified direction. Acceleration is the rate of change of velocity:\n$$a = \\frac{v - u}{t}$$\nwhere $u$ is initial velocity, $v$ is final velocity, and $t$ is time taken.',
      },
      {
        heading: '2. Newton\'s Laws of Motion',
        content:
          '- **First Law:** Every body continues in its state of rest or uniform motion unless acted upon by an external unbalanced force.\n- **Second Law:** The rate of change of momentum is proportional to the applied force: $F = ma$.\n- **Third Law:** To every action, there is an equal and opposite reaction.',
      },
    ],
    definitions: [
      {
        term: 'Velocity',
        definition: 'Rate of displacement in a specified direction (vector quantity).',
        nepaliTerm: 'वेग',
      },
      {
        term: 'Acceleration',
        definition: 'Rate of change of velocity with time (m/s²).',
        nepaliTerm: 'प्रवेग',
      },
    ],
    formulas: [
      {
        name: 'Uniform Acceleration',
        latex: 'a = \\frac{v - u}{t}',
        explanation: 'Change in velocity divided by elapsed time.',
        units: 'm/s²',
      },
      {
        name: 'Newton\'s Second Law',
        latex: 'F = ma',
        explanation: 'Force equals mass multiplied by acceleration.',
        units: 'Newton (N)',
      },
    ],
    stepByStepExamples: [
      {
        problemStatement:
          'A car starts from rest and reaches a velocity of 20 m/s in 10 seconds. Find its acceleration and the force required if mass is 800 kg.',
        given: ['u = 0 (starts from rest)', 'v = 20 m/s', 't = 10 s', 'm = 800 kg'],
        toFind: 'Acceleration a and Force F',
        formulaUsed: 'a = \\frac{v - u}{t}, \\quad F = ma',
        solutionSteps: [
          'Calculate acceleration: a = (20 - 0) / 10 = 2 m/s².',
          'Calculate accelerating force: F = 800 kg × 2 m/s² = 1,600 N.',
        ],
        finalAnswer: 'Acceleration = 2 m/s², Force = 1,600 Newtons.',
      },
    ],
    quickRevisionPoints: [
      'Inertia depends directly on the mass of a body.',
      'Mass is constant; weight W = mg varies with gravity.',
      'Friction opposes relative motion between two contact surfaces.',
    ],
    commonMistakesToAvoid: [
      {
        mistake: 'Using velocity units (m/s) for acceleration instead of m/s².',
        correction: 'Always write m/s² for acceleration.',
        why: 'Acceleration represents velocity change per second: (m/s)/s = m/s².',
      },
    ],
    keyGlossary: [
      {
        term: 'Inertia',
        definition: 'Inherent resistance of a physical object to any change in its velocity.',
      },
    ],
    sourceReferences: [
      {
        name: 'Grade 7 Science and Technology Textbook (p. 165-191)',
        url: 'https://s3-np1.datahub.com.np/veda-app/assets/806203/downloads/2023-04-27/H7b5tAFrXUVqfro7-1682585903.pdf',
        retrievedAt: '2026-10-23',
        license: 'public_curriculum',
      },
    ],
    status: 'verified',
    version: 1,
    author: 'CDC Basic Level Science Panel',
    lastUpdated: '2026-10-23',
    readTimeMinutes: 16,
  },

  // ==========================================
  // GRADE 9 COMPUTER SCIENCE: NUMBER SYSTEMS
  // ==========================================
  {
    id: 'note-g9-cs-c01',
    chapterId: 'g9-cs-c01',
    subjectId: 'g9-cs',
    grade: '9',
    title: 'Number Systems, Conversion Charts (0–15) & Base Arithmetic',
    summary:
      'Digital computer number systems from the revised 2081 CDC Computer Science textbook: Decimal, Binary, Octal, Hexadecimal, standard 0–15 conversion table, and base arithmetic.',
    introduction:
      'Digital electronic computers operate on binary logic, where switches are either open (0) or closed (1). To simplify human interaction with long binary strings, computer architects developed octal (base 8) and hexadecimal (base 16) shorthand representations.',
    sections: [
      {
        heading: '1. Standard Conversion Table (0–15)',
        content:
          'In computer science, integers from 0 to 15 represent the fundamental building blocks of 4-bit nibbles:\n- 0: Dec 0, Bin 0000, Oct 0, Hex 0\n- 1: Dec 1, Bin 0001, Oct 1, Hex 1\n- 2: Dec 2, Bin 0010, Oct 2, Hex 2\n- 3: Dec 3, Bin 0011, Oct 3, Hex 3\n- 4: Dec 4, Bin 0100, Oct 4, Hex 4\n- 5: Dec 5, Bin 0101, Oct 5, Hex 5\n- 6: Dec 6, Bin 0110, Oct 6, Hex 6\n- 7: Dec 7, Bin 0111, Oct 7, Hex 7\n- 8: Dec 8, Bin 1000, Oct 10, Hex 8\n- 9: Dec 9, Bin 1001, Oct 11, Hex 9\n- 10: Dec 10, Bin 1010, Oct 12, Hex A\n- 11: Dec 11, Bin 1011, Oct 13, Hex B\n- 12: Dec 12, Bin 1100, Oct 14, Hex C\n- 13: Dec 13, Bin 1101, Oct 15, Hex D\n- 14: Dec 14, Bin 1110, Oct 16, Hex E\n- 15: Dec 15, Bin 1111, Oct 17, Hex F',
      },
      {
        heading: '2. Inter-System Conversion Algorithms',
        content:
          '1. **Decimal to Any Base:** Divide decimal number successively by the target radix and record remainders from bottom to top.\n2. **Any Base to Decimal:** Expand digits multiplied by powers of the radix.\n3. **Binary to Hexadecimal:** Group bits into nibbles (4 bits) from right to left.\n4. **Binary to Octal:** Group bits into triplets (3 bits) from right to left.',
      },
    ],
    definitions: [
      {
        term: 'Radix',
        definition: 'The base of a number system, equal to the number of distinct digits used.',
        nepaliTerm: 'आधार (रेडिक्स)',
      },
      {
        term: 'Nibble',
        definition: 'A group of 4 binary bits representing exactly one hexadecimal character.',
        nepaliTerm: 'निबल',
      },
    ],
    formulas: [
      {
        name: 'Radix Positional Value',
        latex: 'N_{10} = \\sum_{i=0}^{n-1} d_i \\cdot r^i',
        explanation: 'Expands positional digits multiplied by powers of the base r.',
      },
    ],
    stepByStepExamples: [
      {
        problemStatement: 'Convert decimal (25)₁₀ into binary and hexadecimal.',
        given: ['Decimal integer 25'],
        toFind: 'Binary and Hexadecimal representations',
        formulaUsed: 'Successive division method',
        solutionSteps: [
          'Divide by 2: 25/2=12 (rem 1); 12/2=6 (rem 0); 6/2=3 (rem 0); 3/2=1 (rem 1); 1/2=0 (rem 1). Result: (11001)₂.',
          'Group (0001 1001)₂ into nibbles: 0001 = 1, 1001 = 9 => (19)₁₆.',
        ],
        finalAnswer: '(25)₁₀ = (11001)₂ = (19)₁₆.',
      },
    ],
    quickRevisionPoints: [
      'Hex digits 10 through 15 are denoted by letters A through F.',
      'Binary grouping: 3 bits for octal, 4 bits for hexadecimal.',
      'Successive remainders are read in reverse order from bottom to top.',
    ],
    commonMistakesToAvoid: [
      {
        mistake: 'Writing (10)₁₆ instead of A for decimal 10.',
        correction: 'Use letters A, B, C, D, E, F for values 10 to 15.',
        why: 'In hexadecimal, (10)₁₆ represents 1×16¹ + 0 = 16, not 10.',
      },
    ],
    keyGlossary: [
      {
        term: 'Bit',
        definition: 'Binary digit (0 or 1), the smallest unit of digital data.',
      },
    ],
    sourceReferences: [
      {
        name: 'CDC Grade 9 Computer Science Textbook (2081 Ed.)',
        url: 'https://hupen.com.np/files/Class-9-Book-Computer-Science-2081_1758105741.pdf',
        retrievedAt: '2026-10-23',
        license: 'public_curriculum',
      },
    ],
    status: 'verified',
    version: 1,
    author: 'CDC Computer Science Technical Panel',
    lastUpdated: '2026-10-23',
    readTimeMinutes: 18,
  },
];
