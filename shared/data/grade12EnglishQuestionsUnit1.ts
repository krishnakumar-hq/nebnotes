import { SolvedQuestion } from '../types';

/**
 * Grade 12 Compulsory English (CDC Code: Eng. 004)
 * Unit 1: Critical Thinking — Lesson 1: Know Thyself
 *
 * Fully verified textbook solutions conforming strictly to the Curriculum Development Centre (CDC)
 * Textbook and Specification Grid.
 */
export const GRADE12_ENGLISH_QUESTIONS_UNIT1: SolvedQuestion[] = [
  // --- SECTION 1: WORKING WITH WORDS (WAYS WITH WORDS) ---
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
    topicTitle: 'Contextual Word Meanings from the Prescribed Text',
    questionNumber: '1',
    type: 'vocabulary',
    questionText:
      'Find the words from the text "Know Thyself" that match with the following meanings:\n' +
      'a. walking by dragging one\'s feet along or without lifting them fully from the ground\n' +
      'b. drawing pictures or patterns while thinking about something else\n' +
      'c. a piece of flat metal with writing on it\n' +
      'd. a general rule intended to regulate behaviour or thought\n' +
      'e. move or go in a furtive or stealthy way',
    marks: 5,
    difficulty: 'easy',
    curriculumRef: 'Grade 12 Compulsory English Textbook, Unit 1: Critical Thinking, Working with words, Exercise 1',
    givenData: ['5 definitions of key lexical items from the prescribed reading selection'],
    toCalculateOrProve: 'Identify the exact contextual vocabulary words from the textbook selection',
    intermediateSteps: [
      'a. Dragging feet while walking $\\to$ shuffling.',
      'b. Absent-minded drawing $\\to$ doodling.',
      'c. Inscribed metal plate $\\to$ plaque.',
      'd. Guiding behavioral rule or maxim $\\to$ precept.',
      'e. Moving stealthily $\\to$ sneak.',
    ],
    finalAnswer:
      '### Contextual Vocabulary Matches:\n\n' +
      '| Meaning / Definition | Matching Word from Text |\n' +
      '| :--- | :--- |\n' +
      '| **a.** Walking by dragging one\'s feet along or without lifting them fully from the ground | **shuffling** |\n' +
      '| **b.** Drawing pictures or patterns while thinking about something else | **doodling** |\n' +
      '| **c.** A piece of flat metal with writing on it | **plaque** |\n' +
      '| **d.** A general rule intended to regulate behaviour or thought | **precept** |\n' +
      '| **e.** Move or go in a furtive or stealthy way | **sneak** |',
    status: 'verified',
    sourceReferences: [
      {
        name: 'CDC Grade 12 Compulsory English Textbook — Unit 1: Critical Thinking (Know Thyself)',
        url: 'https://moecdc.gov.np/',
        license: 'public_curriculum',
        retrievedAt: '2026-10-25',
      },
    ],
  },
  {
    id: 'q-g12-eng-u01-l01-voc-02',
    chapterId: 'g12-eng-u01-l01',
    subjectId: 'g12-eng',
    grade: '12',
    unitNumber: 1,
    unitTitle: 'Critical Thinking',
    lessonNumber: 1,
    lessonTitle: 'Know Thyself',
    sectionName: 'Ways with words',
    exerciseNumber: '2',
    exerciseId: 'ex_g12_u01_voc_2',
    topicTitle: 'Thinking Skills Definitions: Analytical, Lateral, Reflective, and Innovative',
    questionNumber: '2',
    type: 'vocabulary',
    questionText:
      'Consult your teacher and define the following thinking skills:\n' +
      'a. Convergent thinking\n' +
      'b. Divergent thinking\n' +
      'c. Critical thinking\n' +
      'd. Creative thinking',
    marks: 4,
    difficulty: 'medium',
    curriculumRef: 'Grade 12 Compulsory English Textbook, Unit 1: Critical Thinking, Working with words, Exercise 2',
    givenData: ['Four foundational cognitive/thinking modalities'],
    toCalculateOrProve: 'Provide accurate, clear definitions highlighting the distinctive cognitive nature of each skill',
    intermediateSteps: [
      'Convergent $\\to$ single logical solution (analytical).',
      'Divergent $\\to$ multiple creative possibilities (lateral).',
      'Critical $\\to$ evaluating arguments and evidence (reflective).',
      'Creative $\\to$ innovative, novel synthesis (out of the box).',
    ],
    finalAnswer:
      '### Definitions of Thinking Skills:\n\n' +
      '**a. Convergent thinking:**\n' +
      'Convergent thinking is a cognitive mode that involves narrowing down a range of possibilities to identify a single, optimal, and correct solution to a defined problem. It relies heavily on empirical facts, structured logic, and established knowledge; it is also known as *analytical thinking*.\n\n' +
      '**b. Divergent thinking:**\n' +
      'Divergent thinking is the ability to generate multiple unique ideas, avenues, or solutions in response to an open-ended question. It is a free-flowing, exploratory process that encourages brainstorming and unconventional perspectives; it is also known as *lateral thinking*.\n\n' +
      '**c. Critical thinking:**\n' +
      'Critical thinking is the disciplined capacity to evaluate information, claims, and underlying premises to form a balanced, reasoned judgment. It entails assessing credibility, detecting bias, and considering logical consequences; it is also known as *reflective thinking*.\n\n' +
      '**d. Creative thinking:**\n' +
      'Creative thinking is the cognitive ability to conceptualize original, novel, and imaginative ideas or solutions. It breaks conventional paradigms to view existing problems in unforeseen ways; it is also known as *innovative thinking*.',
    status: 'verified',
    sourceReferences: [
      {
        name: 'CDC Grade 12 Compulsory English Textbook — Unit 1: Critical Thinking',
        url: 'https://moecdc.gov.np/',
        license: 'public_curriculum',
        retrievedAt: '2026-10-25',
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
    topicTitle: 'Textual Reading Comprehension: Mr. Browne’s Precepts (Know Thyself)',
    questionNumber: '1',
    type: 'comprehension',
    questionText:
      'Answer the following questions based on the text "Know Thyself":\n' +
      'a. Who was Jack? How did he make children laugh?\n' +
      'b. Why are “Sharks” important to Reid?\n' +
      'c. What does Mr. Browne think about the most important thing?\n' +
      'd. What is that has not been noticed by the student?\n' +
      'e. How did Jack make fun of the English class?\n' +
      'f. What were the students going to do at the end of the month?\n' +
      'g. What particular act of students surprised a girl student?',
    marks: 7,
    difficulty: 'medium',
    curriculumRef: 'Grade 12 Compulsory English Textbook, Unit 1: Critical Thinking, Comprehension, Questions a–g',
    givenData: ['7 textual reading comprehension prompts from the classroom narrative'],
    toCalculateOrProve: 'Formulate accurate, concise textual responses rooted in the prescribed story',
    intermediateSteps: [
      'a. Jack is a classmate who tells humorous jokes.',
      'b. Reid values sharks for their ecological role in devouring dead ocean matter.',
      'c. Mr. Browne emphasizes "Who we are" (self-knowledge).',
      'd. The unnoticed entrance plaque inscribed with "Know Thyself".',
      'e. Jack quipped that they were in school merely to attend English class.',
      'f. Students write a monthly essay reflecting on the precept.',
      'g. Summer postcards with personal precepts sent to Mr. Browne after graduation.',
    ],
    finalAnswer:
      '### Reading Comprehension Solutions:\n\n' +
      '**a. Who was Jack? How did he make children laugh?**\n' +
      'Jack was one of the students in the English class who sat beside the protagonist. He was popular among peers and made other children laugh by cracking lighthearted jokes and humorous remarks.\n\n' +
      '**b. Why are “Sharks” important to Reid?**\n' +
      'Sharks are important to Reid because he understands their ecological significance—he views them as indispensable scavengers that maintain oceanic health by consuming dead organic matter.\n\n' +
      '**c. What does Mr. Browne think about the most important thing?**\n' +
      'Mr. Browne believes that the single most important question of all is **"Who we are"**. He emphasizes that true education lies in exploring one\'s inner character, understanding one\'s core identity, and maintaining authentic integrity.\n\n' +
      '**d. What is that has not been noticed by the student?**\n' +
      'The student failed to notice the historic bronze plaque mounted directly above the school\'s entrance gate bearing the ancient philosophical dictum: **“Know Thyself”**.\n\n' +
      '**e. How did Jack make fun of the English class?**\n' +
      'When Mr. Browne dramatically inquired of the room, *"Why are you here?"*, Jack cheekily deflated the philosophical weight of the question by replying that they were simply there to attend English class.\n\n' +
      '**f. What were the students going to do at the end of the month?**\n' +
      'At the end of each month, all students in Mr. Browne’s class were assigned to compose a reflective essay centered on the precept discussed during that month.\n\n' +
      '**g. What particular act of students surprised a girl student?**\n' +
      'A girl student was astonished to learn that former students, even long after graduating from middle school, continued the tradition of creating their own personal precepts during summer vacation, inscribing them on postcards, and mailing them back to Mr. Browne.',
    status: 'verified',
    sourceReferences: [
      {
        name: 'CDC Grade 12 Compulsory English Textbook — Unit 1: Critical Thinking (Know Thyself)',
        url: 'https://moecdc.gov.np/',
        license: 'public_curriculum',
        retrievedAt: '2026-10-25',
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
    topicTitle: 'Personal Precept Formulation & Ethical Reciprocity (The Golden Rule)',
    questionNumber: '1',
    type: 'critical_thinking',
    questionText:
      'Have you made your own precept after you read this lesson? What is it? Discuss its moral significance and universal relevance.',
    marks: 5,
    difficulty: 'hard',
    curriculumRef: 'Grade 12 Compulsory English Textbook, Unit 1: Critical Thinking, Critical thinking',
    givenData: ['Lesson theme: Precepts as guiding rules for life and ethical decision-making'],
    toCalculateOrProve: 'Formulate a personal precept and analyze its ethical foundations and practical benefits',
    intermediateSteps: [
      'Define personal precept: "Treat others as you wish to be treated".',
      'Explain principle of reciprocity (Golden Rule).',
      'Connect with global philosophical traditions (Confucianism, Buddhism, Western ethics).',
      'Discuss practical applications: empathy, active listening, and self-reflection.',
    ],
    finalAnswer:
      '### Formulating a Personal Precept:\n\n' +
      'Having engaged deeply with the lesson "Know Thyself," I have formulated my own personal precept: **"Treat others as you wish to be treated."**\n\n' +
      'This precept is rooted in the timeless principle of ethical reciprocity, commonly termed the **Golden Rule**. It demands that prior to acting or speaking, an individual must mentally step into the other person’s shoes and assess whether such conduct would be welcomed if directed back at oneself.\n\n' +
      '#### 1. Universal Ethical Foundations\n' +
      'This moral standard is uniquely universal across diverse historical and cultural traditions:\n' +
      '- **Confucianism & Taoism:** Formulated in the negative as *shu* (*"Do not impose on others what you yourself do not desire"*).\n' +
      '- **Buddhism & Eastern Philosophy:** Embedded in the principle of *Ahimsa* (non-violence) and *Karuna* (universal compassion), recognizing that all beings value their own dignity and well-being.\n' +
      '- **Western Philosophy:** Parallel to Immanuel Kant’s Categorical Imperative—requiring individuals to act strictly on principles they would universalize for all mankind.\n\n' +
      '#### 2. Self-Reflection and Empathic Growth\n' +
      'Adhering to this precept fosters continuous self-examination. In daily school and social life, if we expect kindness, fairness, and mutual respect from our peers and teachers, we must actively embody those identical virtues toward everyone around us. It transforms abstract morality into a practical compass for personal growth and social harmony.',
    status: 'verified',
    sourceReferences: [
      {
        name: 'CDC Grade 12 Compulsory English Textbook — Unit 1: Critical Thinking',
        url: 'https://moecdc.gov.np/',
        license: 'public_curriculum',
        retrievedAt: '2026-10-25',
      },
    ],
  },

    {
    id: 'q-g12-eng-u01-l01-crit-02',
    chapterId: 'g12-eng-u01-l01',
    subjectId: 'g12-eng',
    grade: '12',
    unitNumber: 1,
    unitTitle: 'Critical Thinking',
    lessonNumber: 1,
    lessonTitle: 'Know Thyself',
    sectionName: 'Critical thinking',
    exerciseNumber: '2',
    exerciseId: 'ex_g12_u01_crit_2',
    topicTitle: 'Critical Objectivity as an Essential Life Skill',
    questionNumber: '2',
    type: 'critical_thinking',
    questionText:
      'According to Josh Lanyon, "If there was one life skill everyone on the planet needed, it was the ability to think with critical objectivity." Justify this statement with your logic.',
    marks: 5,
    difficulty: 'hard',
    curriculumRef: 'Grade 12 Compulsory English Textbook, Unit 1: Critical Thinking, Critical thinking',
    givenData: ['Quote by Josh Lanyon on critical objectivity as an essential universal life skill'],
    toCalculateOrProve: 'Justify the statement with sound logical arguments, cognitive analysis, and real-world relevance',
    intermediateSteps: [
      'Define critical objectivity: analyzing facts, identifying biases, evaluating evidence, and making rational decisions.',
      'Explain its protective role against misinformation, propaganda, and emotional manipulation.',
      'Discuss its significance in the modern digital age of information overload.',
      'Conclude on its universal necessity for democratic participation and personal well-being.',
    ],
    finalAnswer:
      'Josh Lanyon\'s statement highlights the importance of critical thinking as a life skill. Critical thinking involves the ability to analyze information, identify biases, evaluate evidence, and make logical and rational decisions. It is an essential tool for making sense of the complex and ever-changing world around us, and it enables us to navigate the constant influx of information that we encounter daily.\n\n' +
      'When individuals have the ability to think with critical objectivity, they are able to make well-informed decisions, and are less likely to fall prey to manipulation or misinformation. It also allows people to form their own opinions and thoughts based on facts and logical arguments, rather than basing them on emotions or preconceived notions.\n\n' +
      'Furthermore, critical thinking is especially important in today\'s world where access to information is easier than ever before and people are bombarded with information from various sources, some of them can be misinformation or bias, so critical thinking enables us to evaluate the credibility and reliability of the sources and to determine the accuracy of the information.\n\n' +
      'In short, critical thinking is a vital life skill that allows individuals to make sense of the world around them, to make informed decisions and to navigate the complexities of life. This is why the ability to think with critical objectivity is an essential life skill for everyone on the planet.',
    status: 'verified',
    sourceReferences: [
      {
        name: 'CDC Grade 12 Compulsory English Textbook - Unit 1: Critical Thinking',
        url: 'https://moecdc.gov.np/',
        license: 'public_curriculum',
        retrievedAt: '2026-10-31',
      },
    ],
  },

  // --- SECTION 4: WRITING ---
  {
    id: 'q-g12-eng-u01-l01-writ-01',
    chapterId: 'g12-eng-u01-l01',
    subjectId: 'g12-eng',
    grade: '12',
    unitNumber: 1,
    unitTitle: 'Critical Thinking',
    lessonNumber: 1,
    lessonTitle: 'Know Thyself',
    sectionName: 'Writing',
    exerciseNumber: '1',
    exerciseId: 'ex_g12_u01_writ_1',
    topicTitle: 'Informal Email Composition: Sharing an Engaging Science Lesson',
    questionNumber: '1',
    type: 'writing',
    questionText:
      'Write an email to your friend explaining an interesting class you had today.',
    marks: 6,
    difficulty: 'medium',
    curriculumRef: 'Grade 12 Compulsory English Textbook, Unit 1: Critical Thinking, Writing',
    givenData: ['Prompt to compose an informal yet informative email to a friend about an exciting academic lesson'],
    toCalculateOrProve: 'Draft a well-structured email with standard headers, conversational tone, and vivid lesson details',
    intermediateSteps: [
      'Email headers: From, To, Subject.',
      'Salutation and pleasant opening.',
      'Detailed narrative of the lesson (Photosynthesis lab demonstration).',
      'Significance of leaf pigments and ecological connection to renewable energy.',
      'Friendly closing and inquiry about friend\'s day.',
    ],
    finalAnswer:
      '### Informal Email Composition:\n\n' +
      '**From:** student@nebnotes.edu.np  \n' +
      '**To:** dibas.dauliya@gmail.com  \n' +
      '**Subject:** An Unforgettable Science Class Today — Photosynthesis in Action!  \n\n' +
      'Hello Dibas,\n\n' +
      'I hope you\'re doing well and having a great week! I just wanted to tell you about the biology class I had today—it was genuinely one of the most interesting and hands-on lessons we\'ve had all year.\n\n' +
      'We studied **Photosynthesis** and the biochemical mechanisms plants use to convert radiant solar energy into chemical energy. Rather than simply drawing diagrams on the board, our teacher conducted a live experiment demonstrating how chlorophyll in spinach leaves traps photons. We actually watched tiny streams of oxygen bubbles emerge from submerged leaves under a focused light source!\n\n' +
      'We also performed paper chromatography to isolate various plant pigments—including chlorophyll a, chlorophyll b, and xanthophylls—and explored their unique absorption spectra. What really fascinated me was our discussion connecting photosynthesis to sustainable human technology, specifically artificial photosynthetic cells capable of generating clean hydrogen fuel.\n\n' +
      'It was a fantastic reminder of how intricately interconnected our planet\'s carbon and oxygen cycles truly are. How was your day at school? Did you end up finalizing your English precept topic? Write back whenever you get a break.\n\n' +
      'Warm regards,\n\n' +
      'Krishna Kumar',
    status: 'verified',
    sourceReferences: [
      {
        name: 'CDC Grade 12 Compulsory English Textbook — Unit 1: Critical Thinking, Writing',
        url: 'https://moecdc.gov.np/',
        license: 'public_curriculum',
        retrievedAt: '2026-10-25',
      },
    ],
  },

  // --- SECTION 5: GRAMMAR ---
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
    topicTitle: 'Question Tags: Transformation and Form Verification (14 Sentences)',
    questionNumber: '1',
    type: 'grammar',
    questionText:
      'Rewrite the following sentences adding appropriate question tags:\n' +
      'a. Gill does not know Ann, ……?\n' +
      'b. I’m very patient, ……?\n' +
      'c. They’d never met me before, ……?\n' +
      'd. Listen carefully, ……?\n' +
      'e. Let’s have a break, ……?\n' +
      'f. Let us invite them, ……?\n' +
      'g. Hari used to live in France as a boy, ……?\n' +
      'h. You’d better not take a hard drink, ……?\n' +
      'i. Sheep eat grass, ……?\n' +
      'j. Mr. Pande can speak nine languages, ……?\n' +
      'k. She’s finished her classes, ……?\n' +
      'l. She barely managed to reach the goal, ……?\n' +
      'm. Don’t let him swim in that pond, ……?\n' +
      'n. There are lots of people here, ……?',
    marks: 7,
    difficulty: 'medium',
    curriculumRef: 'Grade 12 Compulsory English Textbook, Unit 1: Critical Thinking, Grammar, Exercise 1',
    givenData: ['14 diverse statements requiring tag questions with varying tense, polarity, imperatives, and modal contractions'],
    toCalculateOrProve: 'Apply standard grammatical concord rules: positive statements take negative tags; negative statements/words take positive tags',
    intermediateSteps: [
      'a. Negative verb "does not know" $\\to$ does she?',
      'b. "I am" takes irregular negative tag $\\to$ aren\'t I?',
      'c. "never" is negative with past perfect "had" $\\to$ had they?',
      'd. Positive imperative $\\to$ will you? / won\'t you?',
      'e. "Let\'s" proposal $\\to$ shall we?',
      'f. "Let us" (allow us) $\\to$ will you? / shall we?',
      'g. "used to" past habitual $\\to$ didn\'t he?',
      'h. "had better not" negative $\\to$ had you?',
      'i. "Sheep" plural with present simple $\\to$ don\'t they?',
      'j. Modal "can" $\\to$ can\'t he?',
      'k. Present perfect "has finished" $\\to$ hasn\'t she?',
      'l. "barely" conveys negative polarity $\\to$ did she?',
      'm. Negative imperative "Don\'t..." $\\to$ will you?',
      'n. Expletive "there are" $\\to$ aren\'t there?',
    ],
    finalAnswer:
      '### Question Tag Transformations:\n\n' +
      '| # | Original Statement | Correct Sentence with Question Tag | Polarity & Rule |\n' +
      '| :-: | :--- | :--- | :--- |\n' +
      '| **a.** | Gill does not know Ann | **Gill does not know Ann, does she?** | Negative auxiliary $\\to$ Positive tag |\n' +
      '| **b.** | I’m very patient | **I’m very patient, aren\'t I?** | First person irregular tag (*I am* $\\to$ *aren\'t I?*) |\n' +
      '| **c.** | They’d never met me before | **They’d never met me before, had they?** | Semi-negative *never* with past perfect $\\to$ Positive tag |\n' +
      '| **d.** | Listen carefully | **Listen carefully, will you?** *(or won\'t you?)* | Imperative command/request |\n' +
      '| **e.** | Let’s have a break | **Let’s have a break, shall we?** | Proposal with *Let\'s* $\\to$ *shall we?* |\n' +
      '| **f.** | Let us invite them | **Let us invite them, will you?** *(or shall we?)* | Request for permission / invitation |\n' +
      '| **g.** | Hari used to live in France as a boy | **Hari used to live in France as a boy, didn\'t he?** | Habitual past *used to* $\\to$ *didn\'t he?* |\n' +
      '| **h.** | You’d better not take a hard drink | **You’d better not take a hard drink, had you?** | Negative idiom *had better not* $\\to$ *had you?* |\n' +
      '| **i.** | Sheep eat grass | **Sheep eat grass, don\'t they?** | Plural subject (*sheep*) with present simple |\n' +
      '| **j.** | Mr. Pande can speak nine languages | **Mr. Pande can speak nine languages, can\'t he?** | Modal auxiliary *can* $\\to$ *can\'t he?* |\n' +
      '| **k.** | She’s finished her classes | **She’s finished her classes, hasn\'t she?** | Present perfect (*has finished*) $\\to$ *hasn\'t she?* |\n' +
      '| **l.** | She barely managed to reach the goal | **She barely managed to reach the goal, did she?** | Negative adverb *barely* $\\to$ Positive tag |\n' +
      '| **m.** | Don’t let him swim in that pond | **Don’t let him swim in that pond, will you?** | Negative imperative $\\to$ *will you?* |\n' +
      '| **n.** | There are lots of people here | **There are lots of people here, aren\'t there?** | Expletive *there* subject concord |',
    status: 'verified',
    sourceReferences: [
      {
        name: 'CDC Grade 12 Compulsory English Textbook — Unit 1: Critical Thinking, Grammar',
        url: 'https://moecdc.gov.np/',
        license: 'public_curriculum',
        retrievedAt: '2026-10-25',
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
    topicTitle: 'Situational Question Tag Formulation in Conversational Contexts',
    questionNumber: '2',
    type: 'grammar',
    questionText:
      'Read the following situations. What do you say in these situations? Use question tags:\n' +
      'a. The sky is full of cloud. You can see lightning and hear thunder.\n' +
      'b. You want to pay the taxi fare but you are short by 100 rupees.\n' +
      'c. You have met a stranger at a party and you want to have a chat with him/her.\n' +
      'd. You came out of the film hall with your friend. You enjoyed the film.\n' +
      'e. You and your friend listened to a comedian on the stage and felt spellbound by his/her performance.\n' +
      'f. You think your friend’s father has arrived from the US but you are not sure.\n' +
      'g. You think Susan will join the new job tomorrow but you are not sure.\n' +
      'h. Your friend’s hair looks too short.\n' +
      'i. You want to go for a picnic with your friends in class.\n' +
      'j. You want permission from your father to go for a walk.',
    marks: 5,
    difficulty: 'medium',
    curriculumRef: 'Grade 12 Compulsory English Textbook, Unit 1: Critical Thinking, Grammar, Exercise 2',
    givenData: ['10 real-world conversational prompts requiring contextually appropriate tag utterances'],
    toCalculateOrProve: 'Formulate natural conversational utterances ending with accurate question tags matching tone and intent',
    intermediateSteps: [
      'a. Weather observation $\\to$ It\'s going to rain soon, isn\'t it?',
      'b. Polite loan request $\\to$ You don\'t have 100 rupees, do you?',
      'c. Polite conversation starter $\\to$ You don\'t mind if we have a chat, do you?',
      'd. Movie impression $\\to$ The film was really good, wasn\'t it?',
      'e. Comedian evaluation $\\to$ He gave an excellent performance, didn\'t he?',
      'f. Inquiring about arrival $\\to$ Your father is back from the US, isn\'t he?',
      'g. Starting a job $\\to$ Susan will start her new job tomorrow, won\'t she?',
      'h. Haircut observation $\\to$ You have had a haircut, haven\'t you?',
      'i. Group proposal $\\to$ Let\'s go for a picnic, shall we?',
      'j. Seeking parental permission $\\to$ Let me go for a walk, will you?',
    ],
    finalAnswer:
      '### Situational Question Tag Formulations:\n\n' +
      '**a. The sky is full of cloud. You can see lightning and hear thunder.**\n' +
      '$\\to$ *"It’s going to rain soon, isn\'t it?"*\n\n' +
      '**b. You want to pay the taxi fare but you are short by 100 rupees.**\n' +
      '$\\to$ *"You don’t have 100 rupees to spare, do you?"* *(or "You couldn’t lend me 100 rupees, could you?")*\n\n' +
      '**c. You have met a stranger at a party and you want to have a chat with him/her.**\n' +
      '$\\to$ *"Excuse me, you don’t mind if we have a chat, do you?"*\n\n' +
      '**d. You came out of the film hall with your friend. You enjoyed the film.**\n' +
      '$\\to$ *"The film was really fantastic, wasn\'t it?"*\n\n' +
      '**e. You and your friend listened to a comedian on the stage and felt spellbound by his/her performance.**\n' +
      '$\\to$ *"He gave an extraordinary performance, didn\'t he?"*\n\n' +
      '**f. You think your friend’s father has arrived from the US but you are not sure.**\n' +
      '$\\to$ *"Your father is back from the US, isn\'t he?"*\n\n' +
      '**g. You think Susan will join the new job tomorrow but you are not sure.**\n' +
      '$\\to$ *"Susan will join the new job tomorrow, won\'t she?"*\n\n' +
      '**h. Your friend’s hair looks too short.**\n' +
      '$\\to$ *"You’ve got a haircut, haven\'t you?"* *(or "You got your hair cut, didn\'t you?")*\n\n' +
      '**i. You want to go for a picnic with your friends in class.**\n' +
      '$\\to$ *"Let’s go for a class picnic this weekend, shall we?"*\n\n' +
      '**j. You want permission from your father to go for a walk.**\n' +
      '$\\to$ *"Let me go for an evening walk, will you?"* *(or "I can go for a walk, can\'t I?")*',
    status: 'verified',
    sourceReferences: [
      {
        name: 'CDC Grade 12 Compulsory English Textbook — Unit 1: Critical Thinking, Grammar',
        url: 'https://moecdc.gov.np/',
        license: 'public_curriculum',
        retrievedAt: '2026-10-25',
      },
    ],
  },
];
