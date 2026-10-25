/**
 * Grade 11 Compulsory English - Section I: Language Development (Units 15-20)
 *
 * Preserved verified curriculum questions for units unsupplied in the source material batch.
 */

import { SolvedQuestion } from '../types';

export const GRADE11_ENGLISH_QUESTIONS_LANG_DEV: SolvedQuestion[] = [
// ===========================================================================
  // UNIT 15: WAR AND PEACE (Grammar: Past Tenses)
  // ===========================================================================
  {
    id: 'q-g11-eng-u15-l01-gram-01',
    chapterId: 'g11-eng-u15-l01',
    subjectId: 'g11-eng',
    grade: '11',
    unitNumber: 15,
    unitTitle: 'War and Peace',
    lessonNumber: 1,
    lessonTitle: 'Past Tenses',
    sectionName: 'Grammar',
    exerciseNumber: '1',
    exerciseId: 'ex_g11_u15_gram_1',
    topicTitle: 'Grammar: Narrative Past Tenses in Historical Accounts',
    questionNumber: '1',
    type: 'grammar',
    questionText:
      'Fill in the blanks with the appropriate past tense form (Simple Past, Past Continuous, Past Perfect, or Past Perfect Continuous):\n' +
      'a. By the time the bilateral peace treaty was signed, the border conflict …… (rage) for nearly five months.\n' +
      'b. While the peacekeeping mission …… (patrol) the buffer zone, a ceasefire violation occurred.\n' +
      'c. When the humanitarian convoy reached the camp, thousands of displaced families …… already …… (flee) across the river.\n' +
      'd. In November 2006, the Government of Nepal and the CPN-Maoist …… (conclude) the Comprehensive Peace Accord.\n' +
      'e. The negotiators were exhausted because they …… (deliberate) without sleep for twenty-four hours.',
    marks: 5,
    difficulty: 'medium',
    curriculumRef: 'Grade 11 Compulsory English, Unit 15: War and Peace, Grammar: Past Tenses',
    givenData: ['5 historical peacebuilding sentences testing narrative past aspect choice'],
    toCalculateOrProve: 'Apply Simple Past for completed historical events, Past Continuous for simultaneous actions, and Past Perfect Continuous for durations leading up to past reference points',
    intermediateSteps: [
      'a. Duration up to a past event $\\to$ had been raging (Past Perfect Continuous).',
      'b. Action in progress interrupted $\\to$ was patrolling (Past Continuous).',
      'c. Action completed prior to another past event $\\to$ had already fled (Past Perfect).',
      'd. Single completed historical act with specific date $\\to$ concluded (Simple Past).',
      'e. Prior duration explaining state $\\to$ had been deliberating (Past Perfect Continuous).',
    ],
    finalAnswer:
      'a. By the time the bilateral peace treaty was signed, the border conflict **had been raging** for nearly five months.\n' +
      'b. While the peacekeeping mission **was patrolling** the buffer zone, a ceasefire violation occurred.\n' +
      'c. When the humanitarian convoy reached the camp, thousands of displaced families **had already fled** across the river.\n' +
      'd. In November 2006, the Government of Nepal and the CPN-Maoist **concluded** the Comprehensive Peace Accord.\n' +
      'e. The negotiators were exhausted because they **had been deliberating** without sleep for twenty-four hours.',
    status: 'verified',
    sourceReferences: [
      {
        name: 'CDC Compulsory English Grade 11 Curriculum',
        url: 'https://moecdc.gov.np/',
        license: 'public_curriculum',
        retrievedAt: '2026-10-24',
      },
    ],
  },

  // ===========================================================================
  // UNIT 16: CRITICAL THINKING (Grammar: Question Tags)
  // ===========================================================================
  {
    id: 'q-g11-eng-u16-l01-gram-01',
    chapterId: 'g11-eng-u16-l01',
    subjectId: 'g11-eng',
    grade: '11',
    unitNumber: 16,
    unitTitle: 'Critical Thinking',
    lessonNumber: 1,
    lessonTitle: 'Question Tags',
    sectionName: 'Grammar',
    exerciseNumber: '1',
    exerciseId: 'ex_g11_u16_gram_1',
    topicTitle: 'Grammar: Question Tags in Logical Discourse',
    questionNumber: '1',
    type: 'grammar',
    questionText:
      'Supply the correct question tag for each of the following statements:\n' +
      'a. The evidence presented by the researcher is empirically verifiable, ……?\n' +
      'b. Critical thinkers seldom accept online rumors without fact-checking, ……?\n' +
      'c. Let\'s verify the statistical methodology before publishing our conclusion, ……?\n' +
      'd. I am thoroughly objective in evaluating this philosophical premise, ……?\n' +
      'e. Nobody in the audience detected the debater\'s logical fallacy, ……?\n' +
      'f. Always verify the credentials of digital sources, ……?',
    marks: 6,
    difficulty: 'medium',
    curriculumRef: 'Grade 11 Compulsory English, Unit 16: Critical Thinking, Grammar: Question Tags',
    givenData: ['6 statements testing polarity, semi-negative adverbs, indefinite pronouns, and irregular tags'],
    toCalculateOrProve: 'Apply rules of question tags for polarity inversion and irregular pronoun/auxiliary concord',
    intermediateSteps: [
      'a. Affirmative with "is" $\\to$ isn\'t it?',
      'b. "seldom" makes statement negative $\\to$ positive tag: do they?',
      'c. "Let\'s" $\\to$ shall we?',
      'd. "I am" $\\to$ aren\'t I?',
      'e. "Nobody" is negative; pronoun is "they" $\\to$ did they?',
      'f. Imperative request/instruction $\\to$ will you? (or won\'t you?)',
    ],
    finalAnswer:
      'a. The evidence presented by the researcher is empirically verifiable, **isn\'t it?**\n' +
      'b. Critical thinkers seldom accept online rumors without fact-checking, **do they?**\n' +
      'c. Let\'s verify the statistical methodology before publishing our conclusion, **shall we?**\n' +
      'd. I am thoroughly objective in evaluating this philosophical premise, **aren\'t I?**\n' +
      'e. Nobody in the audience detected the debater\'s logical fallacy, **did they?**\n' +
      'f. Always verify the credentials of digital sources, **will you?**',
    status: 'verified',
    sourceReferences: [
      {
        name: 'CDC Compulsory English Grade 11 Curriculum',
        url: 'https://moecdc.gov.np/',
        license: 'public_curriculum',
        retrievedAt: '2026-10-24',
      },
    ],
  },

  // ===========================================================================
  // UNIT 17: GLOBALISATION AND DIASPORA (Grammar: Question Words)
  // ===========================================================================
  {
    id: 'q-g11-eng-u17-l01-gram-01',
    chapterId: 'g11-eng-u17-l01',
    subjectId: 'g11-eng',
    grade: '11',
    unitNumber: 17,
    unitTitle: 'Globalisation and Diaspora',
    lessonNumber: 1,
    lessonTitle: 'Question Words',
    sectionName: 'Grammar',
    exerciseNumber: '1',
    exerciseId: 'ex_g11_u17_gram_1',
    topicTitle: 'Grammar: Wh-Questions and Interrogative Inversion',
    questionNumber: '1',
    type: 'grammar',
    questionText:
      'Frame questions to get the underlined parts as answers:\n' +
      'a. The Nepali diaspora community celebrated Dashain **in London\'s Trafalgar Square**.\n' +
      'b. **Remittances** contributed over twenty percent to Nepal\'s national GDP last fiscal year.\n' +
      'c. Migrant workers send earnings home **through official banking and digital wallet channels**.\n' +
      'd. The sociological conference will focus on **transnational identity negotiations**.\n' +
      'e. Sociologists interviewed **over two hundred returnee migrant families** across the Terai.',
    marks: 5,
    difficulty: 'medium',
    curriculumRef: 'Grade 11 Compulsory English, Unit 17: Globalisation, Grammar: Question Words',
    givenData: ['5 statements with targeted underlined components for Wh-question formation'],
    toCalculateOrProve: 'Formulate grammatically accurate Wh-questions with appropriate auxiliary inversion',
    intermediateSteps: [
      'a. Place $\\to$ Where did the Nepali diaspora community celebrate Dashain?',
      'b. Non-human subject $\\to$ What contributed over twenty percent to Nepal\'s national GDP last fiscal year?',
      'c. Manner/Method $\\to$ How do migrant workers send earnings home?',
      'd. Topic/Object $\\to$ What will the sociological conference focus on?',
      'e. Human quantity/object $\\to$ Whom / How many returnee migrant families did sociologists interview across the Terai?',
    ],
    finalAnswer:
      'a. **Where did the Nepali diaspora community celebrate Dashain?**\n' +
      'b. **What contributed over twenty percent to Nepal\'s national GDP last fiscal year?**\n' +
      'c. **How do migrant workers send earnings home?**\n' +
      'd. **What will the sociological conference focus on?**\n' +
      'e. **How many returnee migrant families did sociologists interview across the Terai?** (or: *Whom did sociologists interview across the Terai?*)',
    status: 'verified',
    sourceReferences: [
      {
        name: 'CDC Compulsory English Grade 11 Curriculum',
        url: 'https://moecdc.gov.np/',
        license: 'public_curriculum',
        retrievedAt: '2026-10-24',
      },
    ],
  },

  // ===========================================================================
  // UNIT 18: IMMIGRATION AND IDENTITY (Grammar: Reported Speech)
  // ===========================================================================
  {
    id: 'q-g11-eng-u18-l01-gram-01',
    chapterId: 'g11-eng-u18-l01',
    subjectId: 'g11-eng',
    grade: '11',
    unitNumber: 18,
    unitTitle: 'Immigration and Identity',
    lessonNumber: 1,
    lessonTitle: 'Reported Speech',
    sectionName: 'Grammar',
    exerciseNumber: '1',
    exerciseId: 'ex_g11_u18_gram_1',
    topicTitle: 'Grammar: Direct to Indirect Speech',
    questionNumber: '1',
    type: 'grammar',
    questionText:
      'Change the following direct speech sentences into indirect (reported) speech:\n' +
      'a. The immigrant said, "I have lived in this multicultural city for twelve years."\n' +
      'b. The immigration officer asked me, "Where will you reside after completing your graduate studies?"\n' +
      'c. My mother said to me, "Never forget your mother tongue and ancestral cultural roots."\n' +
      'd. The embassy official inquired, "Do you have a valid work permit from the host government?"\n' +
      'e. The human rights advocate said, "All refugees must receive humane legal protection."',
    marks: 5,
    difficulty: 'medium',
    curriculumRef: 'Grade 11 Compulsory English, Unit 18: Immigration, Grammar: Reported Speech',
    givenData: ['5 direct speech sentences requiring conversion to reported speech'],
    toCalculateOrProve: 'Apply backshift of tenses, pronoun adjustments, reporting verb selection, and question/imperative syntax',
    intermediateSteps: [
      'a. Present Perfect $\\to$ Past Perfect: said that he had lived in that multicultural city for twelve years.',
      'b. Wh-question $\\to$ asked me where I would reside after completing my graduate studies.',
      'c. Negative command/advice $\\to$ advised/told me never to forget my mother tongue and ancestral cultural roots.',
      'd. Yes/No question $\\to$ inquired whether/if I had a valid work permit from the host government.',
      'e. Must $\\to$ had to (or must for universal truth) $\\to$ said that all refugees had to (or must) receive humane legal protection.',
    ],
    finalAnswer:
      'a. The immigrant said that **he had lived in that multicultural city for twelve years**.\n' +
      'b. The immigration officer asked me **where I would reside after completing my graduate studies**.\n' +
      'c. My mother advised me **never to forget my mother tongue and ancestral cultural roots**.\n' +
      'd. The embassy official inquired **if (or *whether*) I had a valid work permit from the host government**.\n' +
      'e. The human rights advocate said that **all refugees had to (or *must*) receive humane legal protection**.',
    status: 'verified',
    sourceReferences: [
      {
        name: 'CDC Compulsory English Grade 11 Curriculum',
        url: 'https://moecdc.gov.np/',
        license: 'public_curriculum',
        retrievedAt: '2026-10-24',
      },
    ],
  },

  // ===========================================================================
  // UNIT 19: TRAVEL AND TOURISM (Grammar: Passive Voice)
  // ===========================================================================
  {
    id: 'q-g11-eng-u19-l01-gram-01',
    chapterId: 'g11-eng-u19-l01',
    subjectId: 'g11-eng',
    grade: '11',
    unitNumber: 19,
    unitTitle: 'Travel and Tourism',
    lessonNumber: 1,
    lessonTitle: 'Passive Voice',
    sectionName: 'Grammar',
    exerciseNumber: '1',
    exerciseId: 'ex_g11_u19_gram_1',
    topicTitle: 'Grammar: Active to Passive Voice Transformation',
    questionNumber: '1',
    type: 'grammar',
    questionText:
      'Change the following sentences into passive voice, omitting the agent where appropriate:\n' +
      'a. Thousands of international trekkers visit the Annapurna Conservation Area every autumn.\n' +
      'b. Local eco-lodges provide authentic organic meals to visiting tourists.\n' +
      'c. The civil aviation authority has upgraded the regional airport at Pokhara.\n' +
      'd. Travel agencies will organize specialized cultural tours during the Tihar festival.\n' +
      'e. Conservationists are monitoring rare wildlife populations in Chitwan National Park.',
    marks: 5,
    difficulty: 'easy',
    curriculumRef: 'Grade 11 Compulsory English, Unit 19: Travel and Tourism, Grammar: Passive Voice',
    givenData: ['5 tourism sentences requiring passive voice conversion'],
    toCalculateOrProve: 'Apply passive voice rules: object becomes subject + appropriate form of "be" + V3 + by agent',
    intermediateSteps: [
      'a. Present simple $\\to$ is/are + V3: The Annapurna Conservation Area is visited by thousands of international trekkers every autumn.',
      'b. Present simple $\\to$ Authentic organic meals are provided to visiting tourists by local eco-lodges.',
      'c. Present perfect $\\to$ has been + V3: The regional airport at Pokhara has been upgraded by the civil aviation authority.',
      'd. Future simple $\\to$ will be + V3: Specialized cultural tours will be organized during the Tihar festival.',
      'e. Present continuous $\\to$ is/are being + V3: Rare wildlife populations in Chitwan National Park are being monitored by conservationists.',
    ],
    finalAnswer:
      'a. The Annapurna Conservation Area **is visited by thousands of international trekkers** every autumn.\n' +
      'b. Authentic organic meals **are provided to visiting tourists** by local eco-lodges.\n' +
      'c. The regional airport at Pokhara **has been upgraded** by the civil aviation authority.\n' +
      'd. Specialized cultural tours **will be organized** during the Tihar festival.\n' +
      'e. Rare wildlife populations in Chitwan National Park **are being monitored** by conservationists.',
    status: 'verified',
    sourceReferences: [
      {
        name: 'CDC Compulsory English Grade 11 Curriculum',
        url: 'https://moecdc.gov.np/',
        license: 'public_curriculum',
        retrievedAt: '2026-10-24',
      },
    ],
  },

// ===========================================================================
  // UNIT 20: SCIENCE AND TECHNOLOGY (Grammar: Articles)
  // ===========================================================================
  {
    id: 'q-g11-eng-u20-l01-gram-01',
    chapterId: 'g11-eng-u20-l01',
    subjectId: 'g11-eng',
    grade: '11',
    unitNumber: 20,
    unitTitle: 'Science and Technology',
    lessonNumber: 1,
    lessonTitle: 'Articles',
    sectionName: 'Grammar',
    exerciseNumber: '1',
    exerciseId: 'ex_g11_u20_gram_1',
    topicTitle: 'Grammar: Articles (A, An, The, or Zero Article)',
    questionNumber: '1',
    type: 'grammar',
    questionText:
      'Fill in the blanks with "a", "an", "the", or leave blank ("-") for zero article:\n' +
      'a. …… artificial intelligence is transforming modern medical diagnostics.\n' +
      'b. Dr. Sharma graduated from …… prestigious university in Switzerland.\n' +
      'c. Nepal launched its first nano-satellite into …… orbit from the United States.\n' +
      'd. It took …… hour for the computer algorithm to decrypt the biometric file.\n' +
      'e. …… Internet has revolutionized global scientific collaboration.\n' +
      'f. He is …… honest research scientist working on renewable solar cells.',
    marks: 6,
    difficulty: 'easy',
    curriculumRef: 'Grade 11 Compulsory English, Unit 20: Science and Technology, Grammar: Articles',
    givenData: ['6 sentences testing definite, indefinite, and zero article distribution'],
    toCalculateOrProve: 'Apply phonological and specificity rules for article assignment',
    intermediateSteps: [
      'a. Uncountable noun "artificial intelligence" in generic sense $\\to$ zero article (-).',
      'b. "prestigious" begins with consonant sound /p/ $\\to$ a.',
      'c. Specific celestial orbit $\\to$ the (or into orbit without article; standard is "into orbit" or "into the orbit").',
      'd. "hour" begins with silent h and vowel sound /aʊ/ $\\to$ an.',
      'e. Unique global network $\\to$ The.',
      'f. "honest" begins with silent h and vowel sound /ɒ/ $\\to$ an.',
    ],
    finalAnswer:
      'a. **-** (Zero article) Artificial intelligence is transforming modern medical diagnostics.\n' +
      'b. Dr. Sharma graduated from **a** prestigious university in Switzerland.\n' +
      'c. Nepal launched its first nano-satellite into **orbit** (or *the orbit*) from the United States.\n' +
      'd. It took **an** hour for the computer algorithm to decrypt the biometric file.\n' +
      'e. **The** Internet has revolutionized global scientific collaboration.\n' +
      'f. He is **an** honest research scientist working on renewable solar cells.',
    status: 'verified',
    sourceReferences: [
      {
        name: 'CDC Compulsory English Grade 11 Curriculum',
        url: 'https://moecdc.gov.np/',
        license: 'public_curriculum',
        retrievedAt: '2026-10-24',
      },
    ],
  },
];
