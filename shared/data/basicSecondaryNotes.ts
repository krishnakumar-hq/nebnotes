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

  // ==========================================
  // GRADE 9 CONSTRUCTION TECHNOLOGY (REF 3804)
  // ==========================================
  {
    id: 'note-g9-construct-c01',
    chapterId: 'g9-construct-c01',
    subjectId: 'g9-construct',
    grade: '9',
    title: 'Unit 1: Building Construction Materials (Ref: 3804)',
    summary:
      'Verified CDC curriculum Ref 3804: Clay Bricks, Sand, Stone, Cement (OPC and PPC), Lime/Clay/Cement Mortars, Glass, Plastics, Bitumen, and Timber.',
    introduction:
      'Construction technology provides the technical foundation for civil engineering works. Selecting suitable quality building materials ensures safety, structural longevity, and cost efficiency in building construction.',
    sections: [
      {
        heading: '1. Clay Bricks & Field Quality Tests',
        content:
          'Good brick earth contains silica (50–60%), alumina (20–30%), lime (5%), iron oxide (5–6%), and magnesia (<1%).\n\n**Field Quality Tests of Bricks:**\n1. **Hardness Test:** A fingernail scratch on the brick surface should leave no impression.\n2. **Soundness Test:** Two bricks struck together should produce a clear metallic ringing sound.\n3. **Water Absorption Test:** A first-class brick immersed in clean water for 24 hours should not absorb water more than 20% of its dry weight.\n4. **Crushing Strength:** Minimum compressive strength of first-class brick is $10.5\\text{ N/mm}^2$ ($105\\text{ kg/cm}^2$).',
        callout: {
          type: 'info',
          title: 'Standard Brick Dimensions in Nepal',
          text: 'Standard traditional brick size in Nepal is 230 mm × 110 mm × 55 mm (approx. 9" × 4.25" × 2.25").',
        },
      },
      {
        heading: '2. Cement: OPC vs PPC',
        content:
          '- **Ordinary Portland Cement (OPC):** Fast setting, high early strength, ideal for multi-storey RCC columns, beams, and pre-stressed structures. Available in 33, 43, and 53 grades.\n- **Portland Pozzolana Cement (PPC):** Contains 15–35% pozzolanic materials (fly ash, calcined clay). Slower initial strength gain, higher ultimate strength, lower heat of hydration, and superior resistance to chemical attacks and dampness. Ideal for masonry plastering, foundations, and mass concrete.',
      },
      {
        heading: '3. Mortars: Classification & Mixing Ratios',
        content:
          'Mortar is an intimate binding paste of cementing material (matrix) and fine aggregate (inert material) mixed with water:\n- **Cement Mortar:** Ratios vary from 1:3 for plastering to 1:6 for general brick masonry.\n- **Lime Mortar:** Slaked lime and sand (1:2 or 1:3), providing excellent workability and crack resistance.\n- **Mud Mortar:** Puddled clay with cow dung or straw, widely used in traditional rural Nepalese dwellings.',
      },
      {
        heading: '4. Timber, Bitumen, Glass & Plastics',
        content:
          '- **Timber:** Seasoning of timber removes sap and reduces moisture content below 12% to prevent warping and termite decay.\n- **Bitumen:** Viscous petroleum residue used as binder in road asphalt surfacing and damp-proof course (DPC) in buildings.\n- **Structural Glass:** Soda-lime glass and toughened safety glass for windows and facades.\n- **Plastics:** PVC pipes for plumbing drainage and electrical conduit casing.',
      },
    ],
    definitions: [
      {
        term: 'Ordinary Portland Cement (OPC)',
        definition: 'Hydraulic cement manufactured by pulverizing clinker composed primarily of hydraulic calcium silicates.',
        nepaliTerm: 'साधारण पोर्टल्यान्ड सिमेन्ट',
      },
      {
        term: 'Portland Pozzolana Cement (PPC)',
        definition: 'Blended hydraulic cement produced by intergrinding OPC clinker with pozzolanic materials such as fly ash.',
        nepaliTerm: 'पोर्टल्यान्ड पोजोलाना सिमेन्ट',
      },
      {
        term: 'Mortar',
        definition: 'A workable paste used to bind building blocks together and fill gaps between them.',
        nepaliTerm: 'मसला (मोर्टार)',
      },
    ],
    formulas: [
      {
        name: 'Water Absorption Percentage of Brick',
        latex: '\\text{Water Absorption (\\%)} = \\frac{W_2 - W_1}{W_1} \\times 100\\%',
        explanation: 'W1 = dry weight, W2 = wet weight after 24-hour water immersion (must be ≤ 20% for 1st class).',
        units: '%',
      },
      {
        name: 'Compressive Strength of Brick',
        latex: '\\sigma_c = \\frac{P_{\\text{max}}}{A}',
        explanation: 'P_max = crushing load at failure (N), A = cross-sectional area (mm²).',
        units: 'N/mm²',
      },
    ],
    stepByStepExamples: [
      {
        problemStatement:
          'A dry first-class clay brick weighs 3.20 kg. After immersion in clean water for 24 hours, its wet weight is recorded as 3.68 kg. Determine its percentage water absorption and verify if it satisfies CDC standard specifications.',
        given: ['Dry weight W1 = 3.20 kg', 'Wet weight W2 = 3.68 kg', 'First-class specification limit: ≤ 20%'],
        toFind: 'Percentage water absorption and quality verdict',
        formulaUsed: '\\text{Absorption (\\%)} = \\frac{W_2 - W_1}{W_1} \\times 100\\%',
        solutionSteps: [
          'Calculate weight of water absorbed: W2 - W1 = 3.68 - 3.20 = 0.48 kg.',
          'Divide by dry weight: 0.48 / 3.20 = 0.15.',
          'Multiply by 100: 0.15 × 100% = 15.0%.',
          'Evaluate specification: Since 15.0% is well within the 20% limit, the brick complies fully with first-class building standards.',
        ],
        finalAnswer: 'Water absorption is 15.0%, which satisfies first-class brick standards (≤ 20%).',
      },
    ],
    quickRevisionPoints: [
      '1st class brick water absorption must not exceed 20% of dry weight.',
      'Minimum crushing strength of 1st class brick is 10.5 N/mm².',
      'PPC has lower heat of hydration and greater sulfate resistance than OPC.',
      'Standard cement mortar ratio for brick masonry is 1:4 to 1:6.',
    ],
    commonMistakesToAvoid: [
      {
        mistake: 'Using wet weight in the denominator when calculating water absorption.',
        correction: 'Always divide by the original dry weight W1.',
        why: 'Absorption is defined relative to the dry mass of solid brick matter.',
      },
    ],
    keyGlossary: [
      {
        term: 'Pozzolana',
        definition: 'A siliceous and aluminous material which possesses little cementitious value alone but reacts with calcium hydroxide in the presence of water to form cementitious compounds.',
      },
    ],
    sourceReferences: [
      {
        name: 'CDC Grade 9 Construction Technology (Ref 3804)',
        url: 'http://lib.moecdc.gov.np/elibrary/pages/download.php?direct=1&noattach=true&ref=3804&ext=pdf&k=',
        retrievedAt: '2026-10-23',
        license: 'public_curriculum',
      },
    ],
    status: 'verified',
    version: 1,
    author: 'CDC Technical & Vocational Education Division',
    lastUpdated: '2026-10-23',
    readTimeMinutes: 20,
  },

  // ==========================================
  // GRADE 8 BLE ENGLISH (REF 10501)
  // ==========================================
  {
    id: 'note-g8-eng-c05',
    chapterId: 'g8-eng-c05',
    subjectId: 'g8-eng',
    grade: '8',
    title: 'Unit 5: Conditional Sentences Type II, Healthy Habits & Syllable Stress',
    summary:
      'CDC Ref 10501: Hypothetical conditionals (If + past simple, would + V1), health poster drafting, balanced diet paragraph writing, and syllable division and word stress rules.',
    introduction:
      'Language enables us to express imagined possibilities, advise others on healthy lifestyles, and articulate words with correct pronunciation and rhythm. In Grade 8 BLE English, mastering Conditional Type II and phonetics is key to examination success.',
    sections: [
      {
        heading: '1. Conditional Sentences Type II (Unreal Present/Future)',
        content:
          'Conditional Type II expresses imaginary or hypothetical situations that are untrue or improbable in the present:\n\n**Structure:**\n$$\\text{If} + \\text{Subject} + V_2 + \\text{Object}, \\quad \\text{Subject} + \\text{would/could/might} + V_1 + \\text{Object}$$\n\n**Key Rule for the Verb "to be":** In formal English, "were" is used for all persons (including I, he, she, it):\n- *If I were the prime minister, I would build more schools in rural Nepal.*\n- *If she had wings, she would fly over Mount Everest.*',
      },
      {
        heading: '2. Writing a Health Poster & Balanced Diet Guide',
        content:
          'A health advisory poster requires:\n1. **Catchy Slogan:** e.g., "Eat Smart, Stay Sharp: Choose Fresh Over Fast Food!"\n2. **Visual Layout:** Distinct bulleted points with actionable tips.\n3. **Do\'s:** Eat colorful vegetables, whole grains (dal-bhat-tarkari), fresh fruits, and drink 2–3 liters of boiled/filtered water daily.\n4. **Don\'ts:** Avoid deep-fried street snacks, excessive refined sugar, and carbonated fizzy drinks.\n5. **Issued by:** School Health & Sanitation Club.',
      },
      {
        heading: '3. Phonetics: Syllable Division & Word Stress (Ref 10501)',
        content:
          'A syllable is a single unbroken sound of a spoken word containing one vowel sound.\n- **Monosyllabic (1 syllable):** book, bread, school.\n- **Disyllabic (2 syllables):** doc-tor, wa-ter, moun-tain (stress usually on 1st syllable for nouns).\n- **Trisyllabic (3 syllables):** com-pu-ter, po-ta-to, won-der-ful.\n- **Polysyllabic (4+ syllables):** e-du-ca-tion, pho-to-gra-phic.',
      },
    ],
    definitions: [
      {
        term: 'Conditional Type II',
        definition: 'A sentence structure used to talk about unreal, hypothetical, or contrary-to-fact situations in the present or future.',
      },
      {
        term: 'Syllable',
        definition: 'A unit of pronunciation having one vowel sound, with or without surrounding consonants.',
      },
    ],
    formulas: [
      {
        name: 'Type II Conditional Formula',
        latex: '\\text{If} + S + V_2 + O, \\; S + (\\text{would} / \\text{could} / \\text{might}) + V_1 + O',
        explanation: 'Subordinate clause uses simple past; main clause uses modal would + base verb.',
      },
    ],
    stepByStepExamples: [
      {
        problemStatement:
          'Complete the conditional sentences using correct forms of the verbs in parentheses:\n(a) If I ______ (win) a lottery, I ______ (travel) around Nepal.\n(b) If he ______ (be) honest, everyone ______ (respect) him.',
        given: ['Verb prompts: (a) win, travel; (b) be, respect'],
        toFind: 'Grammatically accurate Type II sentences',
        formulaUsed: 'If + V2, would + V1',
        solutionSteps: [
          'In (a), past simple of "win" is "won". Main clause takes "would travel": "If I won a lottery, I would travel around Nepal."',
          'In (b), formal hypothetical past of "be" is "were". Main clause takes "would respect": "If he were honest, everyone would respect him."',
        ],
        finalAnswer: '(a) won ... would travel; (b) were ... would respect.',
      },
    ],
    quickRevisionPoints: [
      'In Type II conditionals, always prefer "were" over "was" for formal exams.',
      'Count syllables by the number of vowel sounds, not vowel letters.',
      'Health posters should have a clear headline, bullet points, and issuing authority.',
    ],
    commonMistakesToAvoid: [
      {
        mistake: 'Using "would" in both clauses (e.g. *If I would study, I would pass*).',
        correction: 'Use simple past in the If-clause: *If I studied, I would pass*.',
        why: 'The condition itself takes the indicative past form, while the consequence takes the modal would.',
      },
    ],
    keyGlossary: [
      {
        term: 'Word Stress',
        definition: 'The extra emphasis given to a particular syllable in a word when speaking.',
      },
    ],
    sourceReferences: [
      {
        name: 'CDC Grade 8 English Curriculum & Syllable Guide (Ref 10501)',
        url: 'http://lib.moecdc.gov.np/elibrary/pages/download.php?direct=1&noattach=true&ref=10501&ext=pdf&k=',
        retrievedAt: '2026-10-23',
        license: 'public_curriculum',
      },
    ],
    status: 'verified',
    version: 1,
    author: 'CDC Basic Level English Panel',
    lastUpdated: '2026-10-23',
    readTimeMinutes: 16,
  },

  // ==========================================
  // GRADE 9 COMPULSORY MATHEMATICS: SETS & VAT
  // ==========================================
  {
    id: 'note-g9-cmath-c01',
    chapterId: 'g9-cmath-c01',
    subjectId: 'g9-cmath',
    grade: '9',
    title: 'Sets, Venn Diagrams & Commercial Arithmetic with 13% VAT',
    summary:
      'Set cardinality relationships with 2-set Venn diagrams, commercial arithmetic (marked price, discount, profit/loss), and calculation of 13% Nepal Value Added Tax (VAT).',
    introduction:
      'Set theory and commercial arithmetic are practical mathematical competencies tested extensively in Grade 9 and SEE examinations. Understanding 2-circle Venn diagrams and sequential taxation enables students to solve authentic financial and analytical problems.',
    sections: [
      {
        heading: '1. Cardinality of Two Overlapping Sets',
        content:
          'For any two overlapping subsets $A$ and $B$ in a finite universal set $U$:\n$$n(A \\cup B) = n(A) + n(B) - n(A \\cap B)$$\n\n**Disjoint Subsets Breakdown:**\n- Elements in only $A$: $n_o(A) = n(A) - n(A \\cap B)$\n- Elements in only $B$: $n_o(B) = n(B) - n(A \\cap B)$\n- Union: $n(A \\cup B) = n_o(A) + n_o(B) + n(A \\cap B)$\n- Complement (neither): $n(A \\cup B)\' = n(U) - n(A \\cup B)$',
      },
      {
        heading: '2. Commercial Arithmetic: Discount, Profit & 13% VAT',
        content:
          '1. **Marked Price (MP):** The advertised or list price of a product.\n2. **Discount Amount:** $\\text{Discount} = \\frac{D\\%}{100} \\times MP$.\n3. **Selling Price (SP):** $SP = MP - \\text{Discount} = MP \\left(1 - \\frac{D}{100}\\right)$.\n4. **Value Added Tax (VAT):** In Nepal, VAT is charged by registered businesses at a flat rate of 13% on the discounted selling price:\n$$\\text{VAT Amount} = 13\\% \\text{ of } SP = 0.13 \\times SP$$\n$$\\text{Final Price to Customer} = SP + \\text{VAT} = 1.13 \\times SP$$',
      },
    ],
    definitions: [
      {
        term: 'Value Added Tax (VAT)',
        definition: 'An indirect tax levied on the value added to goods and services at each stage of production and distribution, set at 13% in Nepal.',
        nepaliTerm: 'मूल्य अभिवृद्धि कर (भ्याट)',
      },
    ],
    formulas: [
      {
        name: 'Union of Sets Cardinality',
        latex: 'n(A \\cup B) = n(A) + n(B) - n(A \\cap B)',
        explanation: 'Relates cardinalities of union, individual sets, and intersection.',
      },
      {
        name: 'Total Price with 13% VAT',
        latex: 'SP_{\\text{VAT}} = SP \\times 1.13',
        explanation: 'Adds 13% VAT to selling price after discount.',
        units: 'Rs.',
      },
    ],
    stepByStepExamples: [
      {
        problemStatement:
          'In a class of 45 students, 28 students play football, 22 play basketball, and 5 play neither sport. Find the number of students who play both sports and represent the information in a Venn diagram.',
        given: ['Total students n(U) = 45', 'Football n(F) = 28', 'Basketball n(B) = 22', 'Neither n(F ∪ B)\' = 5'],
        toFind: 'Number of students playing both sports n(F ∩ B)',
        formulaUsed: "n(A \\cup B) = n(U) - n(A \\cup B)', \\quad n(A \\cap B) = n(A) + n(B) - n(A \\cup B)",
        solutionSteps: [
          'Find total playing at least one sport: n(F ∪ B) = 45 - 5 = 40 students.',
          'Apply union formula: 40 = 28 + 22 - n(F ∩ B).',
          'Solve for intersection: n(F ∩ B) = 50 - 40 = 10 students.',
          'Verify only football: n_o(F) = 28 - 10 = 18; only basketball: n_o(B) = 22 - 10 = 12.',
          'Sum: 18 + 10 + 12 + 5 = 45 (matches universal set).',
        ],
        finalAnswer: '10 students play both sports.',
      },
    ],
    quickRevisionPoints: [
      'VAT is always computed on the selling price after discount, never on the marked price.',
      'Universal set total is the sum of disjoint regions: only A + only B + both + neither.',
    ],
    commonMistakesToAvoid: [
      {
        mistake: 'Calculating 13% VAT directly on the Marked Price before deducting trade discount.',
        correction: 'First subtract discount to get net Selling Price (SP), then apply 13% VAT.',
        why: 'VAT is a tax on actual realized transaction value.',
      },
    ],
    keyGlossary: [
      {
        term: 'Disjoint Sets',
        definition: 'Two sets having no elements in common, such that their intersection is an empty set.',
      },
    ],
    sourceReferences: [
      {
        name: 'CDC Grade 9 Compulsory Mathematics Textbook',
        url: 'https://www.hupen.com.np/files/Class-9-Book-Compulsory-Math_1754408454.pdf',
        retrievedAt: '2026-10-23',
        license: 'public_curriculum',
      },
    ],
    status: 'verified',
    version: 1,
    author: 'CDC Mathematics Education Panel',
    lastUpdated: '2026-10-23',
    readTimeMinutes: 18,
  },

  // ==========================================
  // GRADE 8 BLE SCIENCE: SIMPLE MACHINES
  // ==========================================
  {
    id: 'note-g8-sci-u02',
    chapterId: 'g8-sci-u02',
    subjectId: 'g8-sci',
    grade: '8',
    title: 'Unit 2: Force, Levers and Simple Machines',
    summary:
      'Mechanics of simple machines: Mechanical Advantage, Velocity Ratio, Efficiency, classification of levers, and inclined planes per Grade 8 BLE specification.',
    introduction:
      'Simple machines do not create energy; instead, they make tasks easier by multiplying effort force or altering direction. The principle of conservation of energy dictates that useful work output can never exceed total work input.',
    sections: [
      {
        heading: '1. Three Key Parameters: MA, VR & Efficiency',
        content:
          '- **Mechanical Advantage (MA):** $\\text{MA} = \\frac{\\text{Load } (L)}{\\text{Effort } (E)}$. Unitless ratio indicating force multiplication.\n- **Velocity Ratio (VR):** $\\text{VR} = \\frac{\\text{Distance moved by Effort } (d_E)}{\\text{Distance moved by Load } (d_L)}$. Determined purely by machine geometry.\n- **Mechanical Efficiency ($\\eta$):** $\\eta = \\frac{\\text{Work Output}}{\\text{Work Input}} \\times 100\\% = \\frac{\\text{MA}}{\\text{VR}} \\times 100\\%$.\n\nIn real machines, $\\eta < 100\\%$ because some input work is overcome by friction between moving parts and spent lifting parts of the machine.',
      },
      {
        heading: '2. Classification of Levers (FLE Rule)',
        content:
          'Remember the acronym **FLE** for what is positioned in the middle:\n- **Class 1 (F in middle):** Fulcrum between Load and Effort (e.g. Crowbar, Scissors, See-saw). MA can be $> 1$, $= 1$, or $< 1$.\n- **Class 2 (L in middle):** Load between Fulcrum and Effort (e.g. Wheelbarrow, Nutcracker). Effort arm is always longer than load arm, so **MA is always greater than 1** (force multiplier).\n- **Class 3 (E in middle):** Effort between Fulcrum and Load (e.g. Tweezers, Fire tongs, Shovel). Effort arm is shorter than load arm, so **MA is always less than 1** (speed/distance multiplier).',
      },
    ],
    definitions: [
      {
        term: 'Mechanical Advantage',
        definition: 'The ratio of resistance overcome (load) to the force applied (effort).',
        nepaliTerm: 'यान्त्रिक फाइदा',
      },
      {
        term: 'Velocity Ratio',
        definition: 'The ratio of distance traversed by the effort to that traversed by the load in the same time interval.',
        nepaliTerm: 'वेग अनुपात',
      },
    ],
    formulas: [
      {
        name: 'Mechanical Advantage',
        latex: '\\text{MA} = \\frac{L}{E}',
        explanation: 'Ratio of Load to Effort.',
      },
      {
        name: 'Velocity Ratio',
        latex: '\\text{VR} = \\frac{d_E}{d_L}',
        explanation: 'Ratio of Effort Distance to Load Distance.',
      },
      {
        name: 'Efficiency Relation',
        latex: '\\eta = \\frac{\\text{MA}}{\\text{VR}} \\times 100\\%',
        explanation: 'Efficiency equals MA divided by VR expressed as percentage.',
        units: '%',
      },
    ],
    stepByStepExamples: [
      {
        problemStatement:
          'A crowbar of length 150 cm is used to lift a stone of weight 600 N. The fulcrum is situated 30 cm from the stone. If an effort of 150 N is applied at the other end, calculate: (a) MA, (b) VR, and (c) Efficiency of the crowbar.',
        given: ['Total length = 150 cm', 'Load arm dL = 30 cm', 'Effort arm dE = 150 - 30 = 120 cm', 'Load L = 600 N', 'Effort E = 150 N'],
        toFind: 'MA, VR, and Efficiency η',
        formulaUsed: '\\text{MA} = \\frac{L}{E}, \\quad \\text{VR} = \\frac{d_E}{d_L}, \\quad \\eta = \\frac{\\text{MA}}{\\text{VR}} \\times 100\\%',
        solutionSteps: [
          'Calculate Mechanical Advantage: MA = 600 N / 150 N = 4.0.',
          'Calculate Velocity Ratio: VR = Effort Arm / Load Arm = 120 cm / 30 cm = 4.0.',
          'Calculate Efficiency: η = (4.0 / 4.0) × 100% = 100% (ideal case assumption with zero friction).',
        ],
        finalAnswer: 'MA = 4.0, VR = 4.0, Efficiency = 100%.',
      },
    ],
    quickRevisionPoints: [
      'Second class levers always have MA > 1 because effort arm > load arm.',
      'Third class levers have MA < 1 but gain speed and distance.',
      'VR remains constant for a machine; MA decreases as friction increases.',
    ],
    commonMistakesToAvoid: [
      {
        mistake: 'Assuming Velocity Ratio changes when machine parts become rusty or worn.',
        correction: 'VR depends solely on dimensions/geometry and never changes due to friction; only MA and efficiency decrease.',
        why: 'Friction affects forces, not geometric displacements.',
      },
    ],
    keyGlossary: [
      {
        term: 'Fulcrum',
        definition: 'The fixed pivot point around which a lever turns.',
      },
    ],
    sourceReferences: [
      {
        name: 'National Curriculum Framework Basic Education (Ref 11102)',
        url: 'http://lib.moecdc.gov.np/elibrary/pages/download.php?direct=1&noattach=true&ref=11102&ext=pdf&k=',
        retrievedAt: '2026-10-23',
        license: 'public_curriculum',
      },
    ],
    status: 'verified',
    version: 1,
    author: 'BLE Science Specialist Committee',
    lastUpdated: '2026-10-23',
    readTimeMinutes: 16,
  },
];
