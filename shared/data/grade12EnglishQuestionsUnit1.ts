import { SolvedQuestion } from '../types';

/**
 * Grade 12 Compulsory English (CDC Code: Eng. 004)
 * Unit 1: Critical Thinking — Lesson 1: Know Thyself
 *
 * Conforming strictly to the Curriculum Development Centre (CDC)
 * Textbook and Specification Grid.
 */
export const GRADE12_ENGLISH_QUESTIONS_UNIT1: SolvedQuestion[] = [
  // --- SECTION 1: WORKING WITH WORDS ---
  {
    id: 'q-g12-eng-u01-l01-voc-01',
    chapterId: 'g12-eng-u01-l01',
    subjectId: 'g12-eng',
    grade: '12',
    unitNumber: 1,
    unitTitle: 'Critical Thinking',
    lessonNumber: 1,
    lessonTitle: 'Know Thyself',
    sectionName: 'Ways with words',
    exerciseNumber: '1',
    exerciseId: 'ex_g12_u01_voc_1',
    topicTitle: 'Critical Thinking Vocabulary & Fallacy Terminology',
    questionNumber: '1',
    type: 'vocabulary',
    questionText:
      'Match the critical thinking terms in Column A with their appropriate definitions in Column B:\n' +
      'Column A: a. Fallacy, b. Deductive reasoning, c. Bias, d. Premise, e. Skepticism, f. Heuristic.\n' +
      'Column B:\n' +
      'i. A proposition supporting or helping to support a conclusion\n' +
      'ii. A mistaken belief, especially one based on unsound argument\n' +
      'iii. A mental shortcut that allows people to solve problems and make judgments quickly\n' +
      'iv. An attitude of doubting the truth of something until proven by evidence\n' +
      'v. Reasoning from one or more general statements to reach a logically certain conclusion\n' +
      'vi. An inclination of temperament or outlook, especially a personal and sometimes unreasoned judgment',
    marks: 6,
    difficulty: 'medium',
    curriculumRef: 'Grade 12 Compulsory English, Unit 1: Critical Thinking, Working with words',
    givenData: ['6 foundational critical reasoning vocabulary terms'],
    toCalculateOrProve: 'Match critical reasoning terms with accurate definitions',
    intermediateSteps: [
      'a. Fallacy $\\to$ ii. A mistaken belief based on unsound argument.',
      'b. Deductive reasoning $\\to$ v. Reasoning from general statements to a certain conclusion.',
      'c. Bias $\\to$ vi. An inclination of temperament or personal unreasoned judgment.',
      'd. Premise $\\to$ i. A proposition supporting a conclusion.',
      'e. Skepticism $\\to$ iv. An attitude of doubting truth until proven by evidence.',
      'f. Heuristic $\\to$ iii. A mental shortcut for fast problem-solving.',
    ],
    finalAnswer:
      'a. **Fallacy** $\\to$ **ii.** A mistaken belief, especially one based on unsound argument.\n' +
      'b. **Deductive reasoning** $\\to$ **v.** Reasoning from one or more general statements to reach a logically certain conclusion.\n' +
      'c. **Bias** $\\to$ **vi.** An inclination of temperament or outlook, especially a personal and sometimes unreasoned judgment.\n' +
      'd. **Premise** $\\to$ **i.** A proposition supporting or helping to support a conclusion.\n' +
      'e. **Skepticism** $\\to$ **iv.** An attitude of doubting the truth of something until proven by evidence.\n' +
      'f. **Heuristic** $\\to$ **iii.** A mental shortcut that allows people to solve problems and make judgments quickly.',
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
    id: 'q-g12-eng-u01-l01-comp-01',
    chapterId: 'g12-eng-u01-l01',
    subjectId: 'g12-eng',
    grade: '12',
    unitNumber: 1,
    unitTitle: 'Critical Thinking',
    lessonNumber: 1,
    lessonTitle: 'Know Thyself',
    sectionName: 'Comprehension',
    exerciseNumber: '1',
    exerciseId: 'ex_g12_u01_comp_1',
    topicTitle: 'Textual Analysis: Know Thyself',
    questionNumber: '1',
    type: 'comprehension',
    questionText:
      'Answer the following questions based on the lesson "Know Thyself":\n' +
      'a. What does the Delphic maxim "Know Thyself" signify in philosophical inquiry?\n' +
      'b. Why is self-reflection considered the foundation of critical thinking?\n' +
      'c. How does distinguishing between assumptions and verified facts protect people against manipulation?',
    marks: 6,
    difficulty: 'medium',
    curriculumRef: 'Grade 12 Compulsory English, Unit 1: Critical Thinking, Comprehension',
    givenData: ['3 analytical questions exploring metacognition and critical analysis'],
    toCalculateOrProve: 'Provide structured, evidence-based answers',
    intermediateSteps: [],
    finalAnswer:
      '**a.** The Delphic maxim *"Know Thyself"* (ancient Greek: *gnothi seauton*) signifies that true wisdom begins with understanding one\'s own cognitive limitations, emotional biases, strengths, and moral boundaries before seeking to comprehend or judge the external world.\n\n' +
      '**b.** Self-reflection is the foundation of critical thinking because it enables metacognition—the ability to examine one’s own thought patterns. Without introspection, individuals fall prey to confirmation bias and unexamined cultural dogma, mistaking personal feelings for objective truths.\n\n' +
      '**c.** Distinguishing assumptions from verified facts protects people against manipulation by forcing them to ask for evidence before accepting claims. In modern media environments, sensational propaganda often masquerades as factual certainty; identifying implicit assumptions allows individuals to detect logical fallacies and deliberate distortion.',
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

  // --- SECTION 3: CRITICAL THINKING ---
  {
    id: 'q-g12-eng-u01-l01-crit-01',
    chapterId: 'g12-eng-u01-l01',
    subjectId: 'g12-eng',
    grade: '12',
    unitNumber: 1,
    unitTitle: 'Critical Thinking',
    lessonNumber: 1,
    lessonTitle: 'Know Thyself',
    sectionName: 'Critical thinking',
    exerciseNumber: '1',
    exerciseId: 'ex_g12_u01_crit_1',
    topicTitle: 'Critical Thinking in the Digital Information Age',
    questionNumber: '1',
    type: 'critical_thinking',
    questionText:
      '"In an era of information overload, the greatest danger is not ignorance, but the illusion of knowledge." Discuss this statement in relation to social media algorithms, confirmation bias, and the necessity of critical thinking in Nepal today.',
    marks: 5,
    difficulty: 'hard',
    curriculumRef: 'Grade 12 Compulsory English, Unit 1: Critical Thinking, Critical Thinking',
    givenData: ['Epistemological challenge in modern digital media'],
    toCalculateOrProve: 'Synthesize the impact of algorithm echo-chambers and confirmation bias',
    intermediateSteps: [],
    finalAnswer:
      'The assertion that **the greatest danger is the illusion of knowledge** highlights the fundamental intellectual challenge of the 21st-century digital landscape:\n\n' +
      '1. **Social Media Echo Chambers:** Modern algorithms prioritize engagement over accuracy. Users are continuously fed content confirming their pre-existing beliefs, creating an echo-chamber that reinforces prejudices while giving the deceptive illusion of being well-informed.\n' +
      '2. **Confirmation Bias:** Human beings naturally gravitate toward information that validates their convictions and dismiss contradictory evidence. When combined with viral online headlines, people develop superficial confidence in falsehoods.\n' +
      '3. **Relevance to Nepal:** In Nepal’s rapidly expanding digital sphere, misinformation regarding public health, politics, and social issues spreads swiftly through messaging apps and social media. Developing rigorous critical thinking—evaluating primary sources, verifying authorship, and suspending judgment until evidence is tested—is indispensable for responsible civic participation.',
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

  // --- SECTION 4: GRAMMAR ---
  {
    id: 'q-g12-eng-u01-l01-gram-01',
    chapterId: 'g12-eng-u01-l01',
    subjectId: 'g12-eng',
    grade: '12',
    unitNumber: 1,
    unitTitle: 'Critical Thinking',
    lessonNumber: 1,
    lessonTitle: 'Know Thyself',
    sectionName: 'Grammar',
    exerciseNumber: '1',
    exerciseId: 'ex_g12_u01_gram_1',
    topicTitle: 'Modal Verbs: Deduction, Certainty, and Probability',
    questionNumber: '1',
    type: 'grammar',
    questionText:
      'Complete the following sentences using must, can’t, may, might, or could:\n' +
      'a. Look at those dark clouds gathering over the valley. It …… rain before evening.\n' +
      'b. He has lived in London for twenty-five years. He …… speak English fluently.\n' +
      'c. That woman …… be his grandmother; she looks barely thirty years old!\n' +
      'd. I can’t find my keys anywhere. I …… have left them in the library.\n' +
      'e. Ramesh has won three gold medals in athletics. He …… train very hard every day.\n' +
      'f. The laboratory door is locked and the lights are out. The researchers …… have gone home.',
    marks: 6,
    difficulty: 'medium',
    curriculumRef: 'Grade 12 Compulsory English, Unit 1: Critical Thinking, Grammar: Modals of Deduction',
    givenData: ['6 contextual sentences testing degrees of logical certainty'],
    toCalculateOrProve: 'Select the appropriate modal verb based on epistemic probability and logical certainty',
    intermediateSteps: [
      'a. Strong future possibility based on evidence $\\to$ may / might / could.',
      'b. Logical deduction of certainty $\\to$ must.',
      'c. Logical deduction of impossibility $\\to$ can’t.',
      'd. Past possibility $\\to$ might / could / may.',
      'e. Positive logical deduction $\\to$ must.',
      'f. Logical deduction from physical evidence $\\to$ must.',
    ],
    finalAnswer:
      'a. Look at those dark clouds gathering over the valley. It **may** (or *might / could*) rain before evening.\n' +
      'b. He has lived in London for twenty-five years. He **must** speak English fluently.\n' +
      'c. That woman **can’t** be his grandmother; she looks barely thirty years old!\n' +
      'd. I can’t find my keys anywhere. I **might** (or *could / may*) have left them in the library.\n' +
      'e. Ramesh has won three gold medals in athletics. He **must** train very hard every day.\n' +
      'f. The laboratory door is locked and the lights are out. The researchers **must** have gone home.',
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
    id: 'q-g12-eng-u01-l01-gram-02',
    chapterId: 'g12-eng-u01-l01',
    subjectId: 'g12-eng',
    grade: '12',
    unitNumber: 1,
    unitTitle: 'Critical Thinking',
    lessonNumber: 1,
    lessonTitle: 'Know Thyself',
    sectionName: 'Grammar',
    exerciseNumber: '2',
    exerciseId: 'ex_g12_u01_gram_2',
    topicTitle: 'Modal Auxiliaries: Past Speculation (Modal + have + V3)',
    questionNumber: '2',
    type: 'grammar',
    questionText:
      'Rewrite the following situations using modal perfect structures (must have / can’t have / might have + past participle):\n' +
      'a. I am sure she didn’t see me because she walked right past without waving. (can’t have)\n' +
      'b. It is almost certain that the ancient temple collapsed due to the earthquake. (must have)\n' +
      'c. Perhaps the courier delivered the package to the wrong address. (might have)\n' +
      'd. I am certain that he was joking when he said that. (must have)\n' +
      'e. It is impossible that she forgot her own graduation day. (can’t have)',
    marks: 5,
    difficulty: 'medium',
    curriculumRef: 'Grade 12 Compulsory English, Unit 1: Critical Thinking, Grammar: Modals of Past Speculation',
    givenData: ['5 sentence prompts requiring transformation into modal perfects'],
    toCalculateOrProve: 'Transform sentences into modal + have + past participle forms',
    intermediateSteps: [],
    finalAnswer:
      'a. She **can’t have seen** me because she walked right past without waving.\n' +
      'b. The ancient temple **must have collapsed** due to the earthquake.\n' +
      'c. The courier **might have delivered** the package to the wrong address.\n' +
      'd. He **must have been joking** when he said that.\n' +
      'e. She **can’t have forgotten** her own graduation day.',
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
