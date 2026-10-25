import { SolvedQuestion } from '../types';

/**
 * Grade 12 Compulsory English (CDC Code: Eng. 004)
 * Unit 2: Family — Lesson 1: Family
 *
 * Conforming strictly to the Curriculum Development Centre (CDC)
 * Textbook and Specification Grid.
 */
export const GRADE12_ENGLISH_QUESTIONS_UNIT2: SolvedQuestion[] = [
  // --- SECTION 1: WORKING WITH WORDS ---
  {
    id: 'q-g12-eng-u02-l01-voc-01',
    chapterId: 'g12-eng-u02-l01',
    subjectId: 'g12-eng',
    grade: '12',
    unitNumber: 2,
    unitTitle: 'Family',
    lessonNumber: 1,
    lessonTitle: 'Family',
    sectionName: 'Ways with words',
    exerciseNumber: '1',
    exerciseId: 'ex_g12_u02_voc_1',
    topicTitle: 'Kinship & Sociological Vocabulary',
    questionNumber: '1',
    type: 'vocabulary',
    questionText:
      'Match the family and relationship terms with their correct definitions:\n' +
      'a. Nuclear family, b. Extended family, c. Matriarchy, d. Kinship, e. Intergenerational, f. Filial piety.\n' +
      'Definitions:\n' +
      'i. A family group consisting of a pair of adults and their socially recognized children\n' +
      'ii. A social system in which women hold the primary power positions in roles of authority\n' +
      'iii. A family that extends beyond the nuclear family, consisting of parents, aunts, uncles, and cousins\n' +
      'iv. The attitude of obedience, devotion, and care toward one\'s parents and elders\n' +
      'v. A web of social relationships that form an important part of the lives of all humans in all societies\n' +
      'vi. Relating to, involving, or affecting several generations of people',
    marks: 6,
    difficulty: 'easy',
    curriculumRef: 'Grade 12 Compulsory English, Unit 2: Family, Working with words',
    givenData: ['6 sociological terms relating to domestic structures and kinship'],
    toCalculateOrProve: 'Match terms with sociological definitions',
    intermediateSteps: [
      'a. Nuclear family $\\to$ i. Two parents and children.',
      'b. Extended family $\\to$ iii. Multiple generations including aunts, uncles, cousins.',
      'c. Matriarchy $\\to$ ii. Social system where women hold primary authority.',
      'd. Kinship $\\to$ v. Web of social family relationships.',
      'e. Intergenerational $\\to$ vi. Involving several generations.',
      'f. Filial piety $\\to$ iv. Devotion and care toward parents.',
    ],
    finalAnswer:
      'a. **Nuclear family** $\\to$ **i.** A family group consisting of a pair of adults and their socially recognized children.\n' +
      'b. **Extended family** $\\to$ **iii.** A family that extends beyond the nuclear family, consisting of parents, aunts, uncles, and cousins.\n' +
      'c. **Matriarchy** $\\to$ **ii.** A social system in which women hold the primary power positions in roles of authority.\n' +
      'd. **Kinship** $\\to$ **v.** A web of social relationships that form an important part of the lives of all humans in all societies.\n' +
      'e. **Intergenerational** $\\to$ **vi.** Relating to, involving, or affecting several generations of people.\n' +
      'f. **Filial piety** $\\to$ **iv.** The attitude of obedience, devotion, and care toward one\'s parents and elders.',
    status: 'verified',
    sourceReferences: [
      {
        name: 'CDC Grade 12 Compulsory English Curriculum',
        url: 'https://moecdc.gov.np/',
        license: 'public_curriculum',
        retrievedAt: '2026-10-24',
      },
    ],
  },

  // --- SECTION 2: COMPREHENSION ---
  {
    id: 'q-g12-eng-u02-l01-comp-01',
    chapterId: 'g12-eng-u02-l01',
    subjectId: 'g12-eng',
    grade: '12',
    unitNumber: 2,
    unitTitle: 'Family',
    lessonNumber: 1,
    lessonTitle: 'Family',
    sectionName: 'Comprehension',
    exerciseNumber: '1',
    exerciseId: 'ex_g12_u02_comp_1',
    topicTitle: 'Evolving Family Dynamics and Intergenerational Relations',
    questionNumber: '1',
    type: 'comprehension',
    questionText:
      'Answer the following questions based on the lesson "Family":\n' +
      'a. How has modernization altered traditional extended family structures in Nepal?\n' +
      'b. What are the key benefits and psychological challenges associated with nuclear families?\n' +
      'c. Why is mutual communication vital in bridging the "generation gap" between parents and teenagers?',
    marks: 6,
    difficulty: 'medium',
    curriculumRef: 'Grade 12 Compulsory English, Unit 2: Family, Comprehension',
    givenData: ['3 analytical questions examining changing domestic patterns'],
    toCalculateOrProve: 'Provide structured textual answers analyzing societal transformations',
    intermediateSteps: [],
    finalAnswer:
      '**a.** Modernization, urban migration, and foreign employment have substantially accelerated the transition from traditional agrarian joint families to urban nuclear households in Nepal. While extended families historically provided shared agricultural labor and collective childcare, modern socio-economic pressures encourage independent, smaller family units.\n\n' +
      '**b.** Nuclear families offer greater personal autonomy, reduced domestic conflict, and focused financial investment in children’s schooling. However, they frequently suffer from lack of immediate familial support during emergencies, heightened loneliness for working parents, and emotional isolation for elderly grandparents who live separately.\n\n' +
      '**c.** Mutual communication bridges the generation gap by establishing reciprocal empathy. Teenagers often feel misunderstood due to rapid exposure to global digital culture, while parents worry about the erosion of cultural values. Open, respectful dialogue allows both generations to negotiate boundaries without alienation.',
    status: 'verified',
    sourceReferences: [
      {
        name: 'CDC Grade 12 Compulsory English Curriculum',
        url: 'https://moecdc.gov.np/',
        license: 'public_curriculum',
        retrievedAt: '2026-10-24',
      },
    ],
  },

  // --- SECTION 3: GRAMMAR ---
  {
    id: 'q-g12-eng-u02-l01-gram-01',
    chapterId: 'g12-eng-u02-l01',
    subjectId: 'g12-eng',
    grade: '12',
    unitNumber: 2,
    unitTitle: 'Family',
    lessonNumber: 1,
    lessonTitle: 'Family',
    sectionName: 'Grammar',
    exerciseNumber: '1',
    exerciseId: 'ex_g12_u02_gram_1',
    topicTitle: 'Fronting and Emphatic Structures (Inversion after Negative / Restrictive Adverbs)',
    questionNumber: '1',
    type: 'grammar',
    questionText:
      'Rewrite the following sentences by fronting the negative or restrictive adverbial expression to create emphatic inverted sentences:\n' +
      'a. I have rarely seen such devotion in a family. (Rarely...)\n' +
      'b. He had no sooner entered the home than the celebration began. (No sooner...)\n' +
      'c. They little realized the sacrifices their parents had made. (Little...)\n' +
      'd. She seldom complains about her household responsibilities. (Seldom...)\n' +
      'e. You should not disobey your elders under any circumstances. (Under no circumstances...)\n' +
      'f. We only then understood the value of domestic unity. (Only then...)',
    marks: 6,
    difficulty: 'hard',
    curriculumRef: 'Grade 12 Compulsory English, Unit 2: Family, Grammar: Negative Inversion',
    givenData: ['6 standard declarative sentences containing negative/restrictive adverbs'],
    toCalculateOrProve: 'Apply subject-auxiliary inversion after fronted negative adverbs',
    intermediateSteps: [
      'a. Rarely + auxiliary (have) + subject (I) + V3 (seen) $\\to$ Rarely have I seen.',
      'b. No sooner + had + he + entered $\\to$ No sooner had he entered.',
      'c. Little + did + they + realize $\\to$ Little did they realize.',
      'd. Seldom + does + she + complain $\\to$ Seldom does she complain.',
      'e. Under no circumstances + should + you + disobey $\\to$ Under no circumstances should you disobey.',
      'f. Only then + did + we + understand $\\to$ Only then did we understand.',
    ],
    finalAnswer:
      'a. **Rarely have I seen** such devotion in a family.\n' +
      'b. **No sooner had he entered** the home than the celebration began.\n' +
      'c. **Little did they realize** the sacrifices their parents had made.\n' +
      'd. **Seldom does she complain** about her household responsibilities.\n' +
      'e. **Under no circumstances should you disobey** your elders.\n' +
      'f. **Only then did we understand** the value of domestic unity.',
    status: 'verified',
    sourceReferences: [
      {
        name: 'CDC Grade 12 Compulsory English Curriculum',
        url: 'https://moecdc.gov.np/',
        license: 'public_curriculum',
        retrievedAt: '2026-10-24',
      },
    ],
  },
  {
    id: 'q-g12-eng-u02-l01-gram-02',
    chapterId: 'g12-eng-u02-l01',
    subjectId: 'g12-eng',
    grade: '12',
    unitNumber: 2,
    unitTitle: 'Family',
    lessonNumber: 1,
    lessonTitle: 'Family',
    sectionName: 'Grammar',
    exerciseNumber: '2',
    exerciseId: 'ex_g12_u02_gram_2',
    topicTitle: 'Fronting for Stylistic Emphasis (Adverbial & Prepositional Fronting)',
    questionNumber: '2',
    type: 'grammar',
    questionText:
      'Rewrite the following sentences by fronting the prepositional phrase or directional adverb for literary focus:\n' +
      'a. The elderly grandparents sat on the sunny veranda. (On the sunny veranda...)\n' +
      'b. The frightened children ran into the kitchen. (Into the kitchen...)\n' +
      'c. The ancient family heirloom stood in the corner of the room. (In the corner of the room...)\n' +
      'd. The cheerful family members came down the hill. (Down the hill...)',
    marks: 4,
    difficulty: 'medium',
    curriculumRef: 'Grade 12 Compulsory English, Unit 2: Family, Grammar: Stylistic Inversion',
    givenData: ['4 sentences with locative/directional prepositional phrases'],
    toCalculateOrProve: 'Invert subject and main verb when fronting locative expressions with verbs of position/motion',
    intermediateSteps: [],
    finalAnswer:
      'a. **On the sunny veranda sat** the elderly grandparents.\n' +
      'b. **Into the kitchen ran** the frightened children.\n' +
      'c. **In the corner of the room stood** the ancient family heirloom.\n' +
      'd. **Down the hill came** the cheerful family members.',
    status: 'verified',
    sourceReferences: [
      {
        name: 'CDC Grade 12 Compulsory English Curriculum',
        url: 'https://moecdc.gov.np/',
        license: 'public_curriculum',
        retrievedAt: '2026-10-24',
      },
    ],
  },
];
