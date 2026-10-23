import { SolvedQuestion } from '../types';

/**
 * Grade 11 Compulsory English (NEB Subject Code: 0031, CDC Code: Eng. 003)
 * Complete Question & Answer Ingestion conforming strictly to the Curriculum Development Centre (CDC)
 * Textbook and Specification Grid.
 *
 * Strict separation:
 * Unit 1: Education and Humanity -> Lesson 1: Education First (Malala Yousafzai)
 * Unit 2: Communication -> Lesson 1: Freewriting (Peter Elbow)
 */
export const GRADE11_ENGLISH_QUESTIONS: SolvedQuestion[] = [
  // =========================================================================
  // UNIT 1: EDUCATION AND HUMANITY
  // LESSON 1: EDUCATION FIRST (Speech by Malala Yousafzai)
  // =========================================================================

  // --- SECTION 1: WAYS WITH WORDS (VOCABULARY) ---
  {
    id: 'q-g11-eng-u01-l01-voc-01',
    chapterId: 'g11-eng-u01-l01',
    subjectId: 'g11-eng',
    grade: '11',
    unitNumber: 1,
    unitTitle: 'Education and Humanity',
    lessonNumber: 1,
    lessonTitle: 'Education First',
    sectionName: 'Ways with words',
    exerciseNumber: 'A',
    exerciseId: 'ex_voc_a',
    topicTitle: 'Contextual Word Meanings',
    questionNumber: '1',
    type: 'vocabulary',
    questionText:
      'Find the words from the text which mean the following:\n' +
      '(a) a messenger or representative, especially one on a diplomatic mission\n' +
      '(b) the state or quality of being worthy of honor or respect\n' +
      '(c) harm done to someone in response to harm\n' +
      '(d) a person who holds extreme views in political or religious matters\n' +
      '(e) sympathetic pity and concern for the sufferings or misfortunes of others\n' +
      '(f) a person who is believed to speak for God\n' +
      '(g) the study of the nature of knowledge, reality and existence\n' +
      '(h) the use of physical force so as to injure, abuse, damage or destroy\n' +
      '(i) an unreasonable dislike of a particular group of people or things',
    marks: 5,
    difficulty: 'easy',
    curriculumRef: 'Grade 11 Compulsory English Textbook, Unit 1 (Education and Humanity), Ways with words, Exercise A',
    givenData: ['9 textual definitions from the speech of Malala Yousafzai'],
    toCalculateOrProve: 'Identify the exact contextual vocabulary word from the speech for each definition',
    intermediateSteps: [
      '(a) "a messenger or representative, especially one on a diplomatic mission" $\\to$ **envoy** (Paragraph: "UN special envoy...")',
      '(b) "the state or quality of being worthy of honor or respect" $\\to$ **dignity**',
      '(c) "harm done to someone in response to harm" $\\to$ **revenge**',
      '(d) "a person who holds extreme views in political or religious matters" $\\to$ **extremist**',
      '(e) "sympathetic pity and concern for the sufferings or misfortunes of others" $\\to$ **compassion**',
      '(f) "a person who is believed to speak for God" $\\to$ **prophet**',
      '(g) "the study of the nature of knowledge, reality and existence" $\\to$ **philosophy**',
      '(h) "the use of physical force so as to injure, abuse, damage or destroy" $\\to$ **violence**',
      '(i) "an unreasonable dislike of a particular group of people or things" $\\to$ **prejudice**',
    ],
    finalAnswer:
      '**(a)** envoy\n' +
      '**(b)** dignity\n' +
      '**(c)** revenge\n' +
      '**(d)** extremist\n' +
      '**(e)** compassion\n' +
      '**(f)** prophet\n' +
      '**(g)** philosophy\n' +
      '**(h)** violence\n' +
      '**(i)** prejudice',
    status: 'verified',
    sourceReferences: [
      {
        name: 'CDC Compulsory English Grade 11 Textbook',
        url: 'https://www.collegenp.com/uploads/pdf/2020/09/neb-grade-11-compulsory-english-book.pdf',
        license: 'public_curriculum',
        retrievedAt: '2026-10-23',
      },
    ],
  },
  {
    id: 'q-g11-eng-u01-l01-voc-02',
    chapterId: 'g11-eng-u01-l01',
    subjectId: 'g11-eng',
    grade: '11',
    unitNumber: 1,
    unitTitle: 'Education and Humanity',
    lessonNumber: 1,
    lessonTitle: 'Education First',
    sectionName: 'Ways with words',
    exerciseNumber: 'B',
    exerciseId: 'ex_voc_b',
    topicTitle: 'Antonyms and Opposite Meanings',
    questionNumber: '2',
    type: 'vocabulary',
    questionText:
      'Match the words on the left with their opposite meanings on the right:\n' +
      'a. honour — i. kindness\n' +
      'b. innocent — ii. literacy\n' +
      'c. brutality — iii. guilty\n' +
      'd. forgiveness — iv. disgrace\n' +
      'e. illiteracy — v. punishment',
    marks: 5,
    difficulty: 'easy',
    curriculumRef: 'Grade 11 Compulsory English Textbook, Unit 1, Ways with words, Exercise B',
    givenData: ['5 pairs of antonyms'],
    toCalculateOrProve: 'Pair each word with its corresponding opposite meaning',
    intermediateSteps: [
      'a. honour $\\to$ iv. disgrace (honour represents high respect; disgrace represents loss of reputation)',
      'b. innocent $\\to$ iii. guilty (innocent means free from guilt; guilty means responsible for a wrong)',
      'c. brutality $\\to$ i. kindness (brutality represents savage cruelty; kindness represents benevolent care)',
      'd. forgiveness $\\to$ v. punishment (forgiveness cancels retribution; punishment exacts a penalty)',
      'e. illiteracy $\\to$ ii. literacy (illiteracy is the inability to read/write; literacy is the ability)',
    ],
    finalAnswer:
      '| Word | Opposite Meaning |\n' +
      '| :--- | :--- |\n' +
      '| **a. honour** | **iv. disgrace** |\n' +
      '| **b. innocent** | **iii. guilty** |\n' +
      '| **c. brutality** | **i. kindness** |\n' +
      '| **d. forgiveness** | **v. punishment** |\n' +
      '| **e. illiteracy** | **ii. literacy** |',
    status: 'verified',
    sourceReferences: [
      {
        name: 'CDC Compulsory English Grade 11 Textbook',
        url: 'https://www.collegenp.com/uploads/pdf/2020/09/neb-grade-11-compulsory-english-book.pdf',
        license: 'public_curriculum',
        retrievedAt: '2026-10-23',
      },
    ],
  },
  {
    id: 'q-g11-eng-u01-l01-voc-03',
    chapterId: 'g11-eng-u01-l01',
    subjectId: 'g11-eng',
    grade: '11',
    unitNumber: 1,
    unitTitle: 'Education and Humanity',
    lessonNumber: 1,
    lessonTitle: 'Education First',
    sectionName: 'Ways with words',
    exerciseNumber: 'C',
    exerciseId: 'ex_voc_c',
    topicTitle: 'Using Dictionary: Entry Interpretation',
    questionNumber: '3',
    subQuestionNumber: 'a',
    type: 'vocabulary',
    questionText:
      'Study the dictionary entry of the words "humanity" and "humanize" (Oxford Advanced Learner\'s Dictionary 9th edition) and answer these questions:\n' +
      '1. What is the headword in the first entry?\n' +
      '2. How many meanings of the word "humanity" are given?\n' +
      '3. What do the abbreviations U, OPP, pl, and sth stand for?\n' +
      '4. What is the British English spelling of "humanize"?\n' +
      '5. How is the word "humanize" pronounced?\n' +
      '6. If we say "Every person should have the sense of humanity", which meaning of "humanity" is applied?',
    marks: 6,
    difficulty: 'medium',
    curriculumRef: 'Grade 11 Compulsory English Textbook, Unit 1, Ways with words, Exercise C(a)',
    givenData: ['Dictionary excerpt from Oxford Advanced Learner\'s Dictionary (9th Edition)'],
    toCalculateOrProve: 'Analyze dictionary conventions, abbreviations, phonetic transcription, and semantic polysemy',
    intermediateSteps: [
      '1. The main word listed in bold at the beginning of an entry is the headword: **Humanity**.',
      '2. The entry numbers 1, 2, 3, and 4 give four distinct definitions: **4 meanings**.',
      '3. Abbreviations in learner dictionaries: [U] = Uncountable noun; OPP = Opposite; [pl.] = Plural noun; sth = something.',
      '4. British English typically allows "-ise" as an alternative to "-ize": **Humanise**.',
      '5. Phonetic transcription given: **/ˈhjuːmənaɪz/**.',
      '6. In the context of empathy and moral kindness, meaning 3 ("the quality of being kind to people and animals by making sure that they do not suffer more than is necessary; the quality of being humane") applies.',
    ],
    finalAnswer:
      '1. **Headword:** Humanity\n' +
      '2. **Number of meanings:** 4 meanings are given.\n' +
      '3. **Abbreviations:**\n' +
      '   - **U** = Uncountable noun\n' +
      '   - **OPP** = Opposite\n' +
      '   - **pl** = Plural\n' +
      '   - **sth** = Something\n' +
      '4. **British English spelling:** Humanise\n' +
      '5. **Pronunciation:** /ˈhjuːmənaɪz/\n' +
      '6. **Applied Meaning:** Meaning 3: "The quality of being kind to people and animals by making sure that they do not suffer more than is necessary; the quality of being humane (दयालु)."',
    status: 'verified',
    sourceReferences: [
      {
        name: 'CDC Compulsory English Grade 11 Textbook',
        url: 'https://www.collegenp.com/uploads/pdf/2020/09/neb-grade-11-compulsory-english-book.pdf',
        license: 'public_curriculum',
        retrievedAt: '2026-10-23',
      },
    ],
  },
  {
    id: 'q-g11-eng-u01-l01-voc-04',
    chapterId: 'g11-eng-u01-l01',
    subjectId: 'g11-eng',
    grade: '11',
    unitNumber: 1,
    unitTitle: 'Education and Humanity',
    lessonNumber: 1,
    lessonTitle: 'Education First',
    sectionName: 'Ways with words',
    exerciseNumber: 'C',
    exerciseId: 'ex_voc_c',
    topicTitle: 'Using Dictionary: Alphabetical Ordering',
    questionNumber: '3',
    subQuestionNumber: 'b',
    type: 'vocabulary',
    questionText:
      'Arrange the following word lists in strict alphabetical order:\n' +
      'List 1: advance, analysis, amuse, assure, allergy, attain, aid, anxiety, acute, agreement\n' +
      'List 2: smoke, small, smart, speaking, smelling, smoothly, smuggler, smashed, smearing, smallpox\n' +
      'List 3: terminal, terminate, terminology, termite, terms, terrace, terrible, terribly, territory, terror',
    marks: 6,
    difficulty: 'medium',
    curriculumRef: 'Grade 11 Compulsory English Textbook, Unit 1, Ways with words, Exercise C(b)',
    givenData: ['3 word sets with close letter prefixes (a-, sm-, ter-)'],
    toCalculateOrProve: 'Alphabetize using letter-by-letter dictionary collation rules',
    intermediateSteps: [
      'List 1 sorting (prefix a-): acute, advance, agreement, aid, allergy, amuse, analysis, anxiety, assure, attain.',
      'List 2 sorting (prefix sm- / sp-): small, smallpox, smart, smashed, smearing, smelling, smoke, smoothly, smuggler, speaking.',
      'List 3 sorting (prefix ter-): terminal, terminate, terminology, termite, terms, terrace, terrible, terribly, territory, terror.',
    ],
    finalAnswer:
      '**List 1:** acute, advance, agreement, aid, allergy, amuse, analysis, anxiety, assure, attain\n\n' +
      '**List 2:** small, smallpox, smart, smashed, smearing, smelling, smoke, smoothly, smuggler, speaking\n\n' +
      '**List 3:** terminal, terminate, terminology, termite, terms, terrace, terrible, terribly, territory, terror',
    status: 'verified',
    sourceReferences: [
      {
        name: 'CDC Compulsory English Grade 11 Textbook',
        url: 'https://www.collegenp.com/uploads/pdf/2020/09/neb-grade-11-compulsory-english-book.pdf',
        license: 'public_curriculum',
        retrievedAt: '2026-10-23',
      },
    ],
  },
  {
    id: 'q-g11-eng-u01-l01-voc-05',
    chapterId: 'g11-eng-u01-l01',
    subjectId: 'g11-eng',
    grade: '11',
    unitNumber: 1,
    unitTitle: 'Education and Humanity',
    lessonNumber: 1,
    lessonTitle: 'Education First',
    sectionName: 'Ways with words',
    exerciseNumber: 'C',
    exerciseId: 'ex_voc_c',
    topicTitle: 'Vocabulary in Context and Sentence Construction',
    questionNumber: '3',
    subQuestionNumber: 'c',
    type: 'vocabulary',
    questionText:
      'Make a list of five new words from the reading text. Using a dictionary, write their meanings and use the words in sentences of your own.',
    marks: 5,
    difficulty: 'easy',
    curriculumRef: 'Grade 11 Compulsory English Textbook, Unit 1, Ways with words, Exercise C(c)',
    givenData: ['Selected vocabulary words from Malala Yousafzai’s speech'],
    toCalculateOrProve: 'State precise definition and construct grammatically sound, illustrative sentences',
    intermediateSteps: [
      '1. envoy: A person who is sent as a representative of a government to another country.',
      '2. dignity: The quality of being worthy of honor or respect.',
      '3. compassion: Sympathetic pity and concern for the sufferings or misfortunes of others.',
      '4. prophet: A person regarded as an inspired teacher or proclaimer of the will of God.',
      '5. philosophy: The study of the nature of knowledge, reality, and existence.',
      '6. violence: The use of physical force so as to injure, abuse, damage, or destroy.',
    ],
    finalAnswer:
      '1. **envoy**\n' +
      '   - *Meaning:* A person who is sent as an official representative of a government or organization to another country.\n' +
      '   - *Sentence:* The special UN envoy was sent to negotiate a peaceful cease-fire treaty in the war zone.\n\n' +
      '2. **dignity**\n' +
      '   - *Meaning:* The state or quality of being worthy of honor, respect, and high esteem.\n' +
      '   - *Sentence:* Every human being has an inherent right to live with freedom and dignity.\n\n' +
      '3. **compassion**\n' +
      '   - *Meaning:* Deep sympathetic pity and concern for the sufferings and misfortunes of others.\n' +
      '   - *Sentence:* The dedicated medical team showed boundless compassion while treating displaced flood victims.\n\n' +
      '4. **prophet**\n' +
      '   - *Meaning:* A person regarded as an inspired teacher or proclaimer of the divine will of God.\n' +
      '   - *Sentence:* The ancient prophet traveled from town to town preaching messages of peace, forgiveness, and moral integrity.\n\n' +
      '5. **philosophy**\n' +
      '   - *Meaning:* The rational study of fundamental ideas regarding knowledge, existence, reality, and ethics.\n' +
      '   - *Sentence:* Mahatma Gandhi’s philosophy of nonviolence inspired civil rights movements across the globe.\n\n' +
      '6. **violence**\n' +
      '   - *Meaning:* The intentional use of physical force or power to injure, abuse, damage, or destroy.\n' +
      '   - *Sentence:* Lasting peace can never be achieved through bloodshed, intolerance, and physical violence.',
    status: 'verified',
    sourceReferences: [
      {
        name: 'CDC Compulsory English Grade 11 Textbook',
        url: 'https://www.collegenp.com/uploads/pdf/2020/09/neb-grade-11-compulsory-english-book.pdf',
        license: 'public_curriculum',
        retrievedAt: '2026-10-23',
      },
    ],
  },

  // --- SECTION 2: COMPREHENSION ---
  {
    id: 'q-g11-eng-u01-l01-comp-01',
    chapterId: 'g11-eng-u01-l01',
    subjectId: 'g11-eng',
    grade: '11',
    unitNumber: 1,
    unitTitle: 'Education and Humanity',
    lessonNumber: 1,
    lessonTitle: 'Education First',
    sectionName: 'Comprehension',
    exerciseNumber: '1',
    exerciseId: 'ex_comp',
    topicTitle: 'Reading Comprehension',
    questionNumber: '1',
    type: 'comprehension',
    questionText:
      'Why did the speaker receive thousands of good-wishes cards and gifts from all over the world?',
    marks: 2,
    difficulty: 'easy',
    curriculumRef: 'Grade 11 Compulsory English Textbook, Unit 1, Comprehension, Question 1',
    givenData: ['Context of Malala Yousafzai’s survival and advocacy'],
    toCalculateOrProve: 'Explain the global outpouring of cards and gifts received by Malala',
    intermediateSteps: [
      'Malala Yousafzai stood up courageously for girls’ right to education against the oppressive Taliban in Pakistan.',
      'After surviving the horrific assassination attempt, people from every continent sent cards and gifts to honor her bravery and support her continued mission.',
    ],
    finalAnswer:
      'The speaker, Malala Yousafzai, received thousands of good-wishes cards and gifts from all over the world because she played a remarkable and fearless role in championing education and fundamental rights for children deprived of schooling. After surviving a brutal assassination attempt by the Taliban, people worldwide sent her gifts and messages to express solidarity, honor her courage, and encourage her global advocacy for girls’ education.',
    status: 'verified',
    sourceReferences: [
      {
        name: 'CDC Compulsory English Grade 11 Textbook',
        url: 'https://www.collegenp.com/uploads/pdf/2020/09/neb-grade-11-compulsory-english-book.pdf',
        license: 'public_curriculum',
        retrievedAt: '2026-10-23',
      },
    ],
  },
  {
    id: 'q-g11-eng-u01-l01-comp-02',
    chapterId: 'g11-eng-u01-l01',
    subjectId: 'g11-eng',
    grade: '11',
    unitNumber: 1,
    unitTitle: 'Education and Humanity',
    lessonNumber: 1,
    lessonTitle: 'Education First',
    sectionName: 'Comprehension',
    exerciseNumber: '1',
    exerciseId: 'ex_comp',
    topicTitle: 'Reading Comprehension',
    questionNumber: '2',
    type: 'comprehension',
    questionText:
      'According to the speaker, what are hundreds of human rights activists and social workers struggling for?',
    marks: 2,
    difficulty: 'easy',
    curriculumRef: 'Grade 11 Compulsory English Textbook, Unit 1, Comprehension, Question 2',
    givenData: ['Speech paragraph addressing social activists and human rights defenders'],
    toCalculateOrProve: 'State the collective goals pursued by human rights activists worldwide',
    intermediateSteps: [
      'Locate text: "thousands of people have been killed by the terrorists and millions have been injured. I am just one of them..."',
      'Activist goals explicitly named: achieving education, peace, and equality.',
    ],
    finalAnswer:
      'According to the speaker, hundreds of human rights activists and social workers are not only speaking for their personal rights, but are actively struggling to achieve universal goals of education, sustainable peace, and social equality for all marginalized communities.',
    status: 'verified',
    sourceReferences: [
      {
        name: 'CDC Compulsory English Grade 11 Textbook',
        url: 'https://www.collegenp.com/uploads/pdf/2020/09/neb-grade-11-compulsory-english-book.pdf',
        license: 'public_curriculum',
        retrievedAt: '2026-10-23',
      },
    ],
  },
  {
    id: 'q-g11-eng-u01-l01-comp-03',
    chapterId: 'g11-eng-u01-l01',
    subjectId: 'g11-eng',
    grade: '11',
    unitNumber: 1,
    unitTitle: 'Education and Humanity',
    lessonNumber: 1,
    lessonTitle: 'Education First',
    sectionName: 'Comprehension',
    exerciseNumber: '1',
    exerciseId: 'ex_comp',
    topicTitle: 'Reading Comprehension',
    questionNumber: '3',
    type: 'comprehension',
    questionText: 'What has she learnt from Gandhi?',
    marks: 2,
    difficulty: 'easy',
    curriculumRef: 'Grade 11 Compulsory English Textbook, Unit 1, Comprehension, Question 3',
    givenData: ['Reference to historical mentors of nonviolence in the text'],
    toCalculateOrProve: 'Identify the specific principle Malala derived from Mahatma Gandhi',
    intermediateSteps: [
      'Locate quotation: "This is the philosophy of nonviolence that I have learnt from Gandhi, Bacha Khan and Mother Teresa."',
    ],
    finalAnswer:
      'From Mahatma Gandhi, she learnt the profound philosophy of **nonviolence**—the commitment to resist oppression and injustice through moral strength and peaceful means rather than hatred, revenge, or bloodshed.',
    status: 'verified',
    sourceReferences: [
      {
        name: 'CDC Compulsory English Grade 11 Textbook',
        url: 'https://www.collegenp.com/uploads/pdf/2020/09/neb-grade-11-compulsory-english-book.pdf',
        license: 'public_curriculum',
        retrievedAt: '2026-10-23',
      },
    ],
  },
  {
    id: 'q-g11-eng-u01-l01-comp-04',
    chapterId: 'g11-eng-u01-l01',
    subjectId: 'g11-eng',
    grade: '11',
    unitNumber: 1,
    unitTitle: 'Education and Humanity',
    lessonNumber: 1,
    lessonTitle: 'Education First',
    sectionName: 'Comprehension',
    exerciseNumber: '1',
    exerciseId: 'ex_comp',
    topicTitle: 'Reading Comprehension',
    questionNumber: '4',
    type: 'comprehension',
    questionText: 'In what sense is peace necessary for education?',
    marks: 2,
    difficulty: 'medium',
    curriculumRef: 'Grade 11 Compulsory English Textbook, Unit 1, Comprehension, Question 4',
    givenData: ['Interdependence of peace and educational development'],
    toCalculateOrProve: 'Demonstrate why peace is a prerequisite for education',
    intermediateSteps: [
      'In times of war, terrorism, and political instability, schools are bombed, teachers are targeted, and children live in fear.',
      'Only a peaceful and secure environment allows children to attend school freely, concentrate, and learn effectively.',
    ],
    finalAnswer:
      'Peace is necessary for education because educational institutions can flourish only within a safe, secure, and stable environment. In regions plagued by war, conflict, and terrorism, schools are destroyed, parents fear sending their children to class, and educational infrastructure collapses. Without peace, universal schooling remains unattainable.',
    status: 'verified',
    sourceReferences: [
      {
        name: 'CDC Compulsory English Grade 11 Textbook',
        url: 'https://www.collegenp.com/uploads/pdf/2020/09/neb-grade-11-compulsory-english-book.pdf',
        license: 'public_curriculum',
        retrievedAt: '2026-10-23',
      },
    ],
  },
  {
    id: 'q-g11-eng-u01-l01-comp-05',
    chapterId: 'g11-eng-u01-l01',
    subjectId: 'g11-eng',
    grade: '11',
    unitNumber: 1,
    unitTitle: 'Education and Humanity',
    lessonNumber: 1,
    lessonTitle: 'Education First',
    sectionName: 'Comprehension',
    exerciseNumber: '1',
    exerciseId: 'ex_comp',
    topicTitle: 'Reading Comprehension',
    questionNumber: '5',
    type: 'comprehension',
    questionText:
      'According to the speaker, what are the main problems faced by both men and women?',
    marks: 2,
    difficulty: 'easy',
    curriculumRef: 'Grade 11 Compulsory English Textbook, Unit 1, Comprehension, Question 5',
    givenData: ['Speech passage on common global hardships'],
    toCalculateOrProve: 'Identify the common social evils highlighted by Malala',
    intermediateSteps: [
      'Locate text: "Poverty, ignorance, injustice, racism and the deprivation of basic rights are the main problems faced by both men and women."',
    ],
    finalAnswer:
      'According to the speaker, the primary challenges confronting both men and women across the world are **poverty, ignorance, injustice, racism, and the deprivation of fundamental human rights**.',
    status: 'verified',
    sourceReferences: [
      {
        name: 'CDC Compulsory English Grade 11 Textbook',
        url: 'https://www.collegenp.com/uploads/pdf/2020/09/neb-grade-11-compulsory-english-book.pdf',
        license: 'public_curriculum',
        retrievedAt: '2026-10-23',
      },
    ],
  },
  {
    id: 'q-g11-eng-u01-l01-comp-06',
    chapterId: 'g11-eng-u01-l01',
    subjectId: 'g11-eng',
    grade: '11',
    unitNumber: 1,
    unitTitle: 'Education and Humanity',
    lessonNumber: 1,
    lessonTitle: 'Education First',
    sectionName: 'Comprehension',
    exerciseNumber: '1',
    exerciseId: 'ex_comp',
    topicTitle: 'Reading Comprehension',
    questionNumber: '6',
    type: 'comprehension',
    questionText: 'What is Malala calling upon all governments?',
    marks: 2,
    difficulty: 'medium',
    curriculumRef: 'Grade 11 Compulsory English Textbook, Unit 1, Comprehension, Question 6',
    givenData: ['Direct appeals made to global leaders in the speech'],
    toCalculateOrProve: 'Summarize the policy actions Malala demands from world governments',
    intermediateSteps: [
      'Demand 1: Ensure free, compulsory education for every child.',
      'Demand 2: Fight against terrorism and violence.',
      'Demand 3: Protect children from brutality, exploitation, and harm.',
    ],
    finalAnswer:
      'Malala calls upon all world governments to ensure **free, compulsory, and quality education** for every child across the globe. She urges them to change their strategic policies toward peace, actively combat terrorism and violence, protect children from brutality and child labor, and defend women’s rights.',
    status: 'verified',
    sourceReferences: [
      {
        name: 'CDC Compulsory English Grade 11 Textbook',
        url: 'https://www.collegenp.com/uploads/pdf/2020/09/neb-grade-11-compulsory-english-book.pdf',
        license: 'public_curriculum',
        retrievedAt: '2026-10-23',
      },
    ],
  },
  {
    id: 'q-g11-eng-u01-l01-comp-07',
    chapterId: 'g11-eng-u01-l01',
    subjectId: 'g11-eng',
    grade: '11',
    unitNumber: 1,
    unitTitle: 'Education and Humanity',
    lessonNumber: 1,
    lessonTitle: 'Education First',
    sectionName: 'Comprehension',
    exerciseNumber: '1',
    exerciseId: 'ex_comp',
    topicTitle: 'Reading Comprehension',
    questionNumber: '7',
    type: 'comprehension',
    questionText: 'What is the main message of this speech?',
    marks: 2,
    difficulty: 'medium',
    curriculumRef: 'Grade 11 Compulsory English Textbook, Unit 1, Comprehension, Question 7',
    givenData: ['Synthesis of the entire speech'],
    toCalculateOrProve: 'Formulate the overarching philosophical and pedagogical thesis of Malala’s address',
    intermediateSteps: [
      'Education is the ultimate peaceful weapon against illiteracy, poverty, and terrorism.',
      'Global leaders and youths must unite to prioritize books, pens, and schooling.',
    ],
    finalAnswer:
      'The overarching message of this speech is that **education is the single most powerful instrument to eradicate illiteracy, terrorism, poverty, and social injustice**. Malala emphasizes that real transformation begins with schooling, encapsulated in her concluding call to action: *"One child, one teacher, one book and one pen can change the world. Education is the only solution. Education first."*',
    status: 'verified',
    sourceReferences: [
      {
        name: 'CDC Compulsory English Grade 11 Textbook',
        url: 'https://www.collegenp.com/uploads/pdf/2020/09/neb-grade-11-compulsory-english-book.pdf',
        license: 'public_curriculum',
        retrievedAt: '2026-10-23',
      },
    ],
  },

  // --- SECTION 3: CRITICAL THINKING ---
  {
    id: 'q-g11-eng-u01-l01-crit-01',
    chapterId: 'g11-eng-u01-l01',
    subjectId: 'g11-eng',
    grade: '11',
    unitNumber: 1,
    unitTitle: 'Education and Humanity',
    lessonNumber: 1,
    lessonTitle: 'Education First',
    sectionName: 'Critical thinking',
    exerciseNumber: 'a',
    exerciseId: 'ex_crit',
    topicTitle: 'Universal Education and Civic Responsibility',
    questionNumber: '1',
    subQuestionNumber: 'a',
    type: 'critical_thinking',
    questionText:
      'All children have the right to quality education. How can we ensure this right to every child? Discuss the role of the government and the parents to make sure that every child can attend school.',
    marks: 5,
    difficulty: 'hard',
    curriculumRef: 'Grade 11 Compulsory English Textbook, Unit 1, Critical Thinking, Question (a)',
    givenData: ['Constitutional and human rights guarantee of universal basic education'],
    toCalculateOrProve: 'Provide a structured, multi-dimensional essay outlining the complementary duties of the state and guardians',
    intermediateSteps: [
      'Introduction: Quality education as an inalienable right and foundation for personal and national progress.',
      'Role of Government: Free tuition, textbooks, scholarships, infrastructure, teacher salaries and pedagogical training, curriculum modernization.',
      'Role of Parents: Attendance monitoring, emotional support, career choice freedom, ending gender preference, active communication with educators.',
      'Conclusion: Synergistic partnership between state policy and domestic encouragement.',
    ],
    finalAnswer:
      'Quality education is fundamental to individual empowerment and socio-economic progress. Every child possesses an inalienable right to schooling, regardless of economic status, caste, gender, or geography. Ensuring this right requires concerted action from both the government and parents:\n\n' +
      '### Role of the Government:\n' +
      '1. **Universal Access & Free Schooling:** The government must strictly implement constitutional mandates for free, compulsory basic and secondary education, eliminating tuition fees, textbook expenses, and examination levies for disadvantaged families.\n' +
      '2. **Safe Infrastructure & Resources:** Schools must be built within accessible distances, equipped with safe classrooms, clean drinking water, separate gender sanitation facilities, digital libraries, and laboratories.\n' +
      '3. **Teacher Welfare & Training:** Qualified teachers should receive competitive remuneration and continuous professional development in modern, student-centered pedagogies.\n' +
      '4. **Incentives & Midday Meals:** Nutritious midday meal programs, free uniforms, and targeted stipend schemes effectively reduce dropout rates in impoverished and rural communities.\n\n' +
      '### Role of Parents:\n' +
      '1. **Consistent Attendance & Encouragement:** Parents must prioritize regular school attendance over domestic labor, creating a disciplined and nurturing study environment at home.\n' +
      '2. **Emotional Support & Child Protection:** Parents should actively listen to children’s concerns, safeguarding them against bullying, exploitation, or undue academic pressure.\n' +
      '3. **Equal Opportunity without Gender Bias:** Families must discard archaic notions that prioritize sons over daughters, providing equal encouragement and financial support to girls.\n' +
      '4. **Respecting Personal Aptitude:** Parents should support children in pursuing their genuine academic and vocational interests rather than imposing unwanted career choices.\n\n' +
      '*Conclusion:* When a responsible government provides robust public educational infrastructure and loving parents foster home learning, universal quality education becomes an attainable reality.',
    status: 'verified',
    sourceReferences: [
      {
        name: 'CDC Compulsory English Grade 11 Textbook',
        url: 'https://www.collegenp.com/uploads/pdf/2020/09/neb-grade-11-compulsory-english-book.pdf',
        license: 'public_curriculum',
        retrievedAt: '2026-10-23',
      },
    ],
  },
  {
    id: 'q-g11-eng-u01-l01-crit-02',
    chapterId: 'g11-eng-u01-l01',
    subjectId: 'g11-eng',
    grade: '11',
    unitNumber: 1,
    unitTitle: 'Education and Humanity',
    lessonNumber: 1,
    lessonTitle: 'Education First',
    sectionName: 'Critical thinking',
    exerciseNumber: 'b',
    exerciseId: 'ex_crit',
    topicTitle: 'Gender Discrimination in Education & Remedial Strategies',
    questionNumber: '2',
    subQuestionNumber: 'b',
    type: 'critical_thinking',
    questionText:
      'Do you think that there is still discrimination between sons and daughters in terms of providing education in our country? What strategies do you suggest to overcome such discrimination against girls?',
    marks: 5,
    difficulty: 'hard',
    curriculumRef: 'Grade 11 Compulsory English Textbook, Unit 1, Critical Thinking, Question (b)',
    givenData: ['Socio-cultural reality of Nepal regarding girls’ education and patriarchy'],
    toCalculateOrProve: 'Analyze existing educational disparities between genders and formulate concrete policy/social strategies',
    intermediateSteps: [
      'Current Reality: While national enrollment rates have improved, deep-seated patriarchal biases persist—especially in rural areas where sons attend private schools while daughters attend under-resourced public schools or are burdened with household chores.',
      'Root Cause: Outdated belief that daughters will "marry into another household" making female education seem like an unrecoverable expense.',
      'Strategies: Awareness campaigns, conditional cash transfers/scholarships, strict laws against child marriage, female role model visibility, safe transit and sanitary provisions in schools.',
    ],
    finalAnswer:
      'Yes, subtle yet persistent discrimination between sons and daughters continues in many parts of Nepal. While primary school enrollment parity has improved, stark inequalities surface in resource allocation: families frequently invest their savings to send sons to private boarding schools while sending daughters to under-resourced local schools. In rural communities, daughters are disproportionately burdened with domestic chores, sibling care, and are often withdrawn from school during early marriage or puberty due to lack of sanitation.\n\n' +
      '### Root Causes:\n' +
      'Traditional patriarchal attitudes view sons as long-term financial security and heirs to family lineage, whereas daughters are mistakenly regarded as "paraya dhan" (someone else’s asset) who will leave home upon marriage.\n\n' +
      '### Strategic Solutions to Overcome Gender Discrimination:\n' +
      '1. **Targeted Female Scholarships & Financial Incentives:** Provide conditional cash grants, free bicycles, and tertiary education scholarships directly to girls and mothers to offset economic pressures.\n' +
      '2. **Dignified School Sanitation Facilities:** Ensure every school maintains clean, private toilets with free sanitary pads and incinerators so adolescent girls do not miss classes during menstruation.\n' +
      '3. **Community Awareness & Mindset Shifts:** Mobilize local leaders, youth groups, and media campaigns highlighting the success of female leaders like Malala Yousafzai, demonstrating that educating a daughter strengthens two families.\n' +
      '4. **Legal Enforcement Against Child Marriage:** Strictly enforce the legal age of marriage (20 years) and hold communities accountable for premature girl dropouts.\n' +
      '5. **Vocational & Leadership Training:** Equip girls with STEM, vocational, and digital literacy skills to guarantee financial independence after graduation.',
    status: 'verified',
    sourceReferences: [
      {
        name: 'CDC Compulsory English Grade 11 Textbook',
        url: 'https://www.collegenp.com/uploads/pdf/2020/09/neb-grade-11-compulsory-english-book.pdf',
        license: 'public_curriculum',
        retrievedAt: '2026-10-23',
      },
    ],
  },
  {
    id: 'q-g11-eng-u01-l01-crit-03',
    chapterId: 'g11-eng-u01-l01',
    subjectId: 'g11-eng',
    grade: '11',
    unitNumber: 1,
    unitTitle: 'Education and Humanity',
    lessonNumber: 1,
    lessonTitle: 'Education First',
    sectionName: 'Critical thinking',
    exerciseNumber: 'c',
    exerciseId: 'ex_crit',
    topicTitle: 'Philosophical Interpretation of Confucius’s Maxim',
    questionNumber: '3',
    subQuestionNumber: 'c',
    type: 'critical_thinking',
    questionText:
      'A Chinese philosopher Confucius said, "If your plan is for one year, plant rice; if your plan is for ten years, plant trees; if your plan is for one hundred years, educate children." What is the meaning of this saying? Elaborate this with examples.',
    marks: 5,
    difficulty: 'hard',
    curriculumRef: 'Grade 11 Compulsory English Textbook, Unit 1, Critical Thinking, Question (c)',
    givenData: ['Famous aphorism attributed to Confucius (Guan Zhong / Chinese philosophical tradition)'],
    toCalculateOrProve: 'Interpret the three tiers of planning (short-term, medium-term, generational) and elaborate with real-world examples',
    intermediateSteps: [
      'Tier 1 (One Year - Plant Rice): Immediate survival, seasonal returns, fulfills short-term biological hunger.',
      'Tier 2 (Ten Years - Plant Trees): Medium-term sustainability, fruits, timber, environmental stability.',
      'Tier 3 (One Hundred Years - Educate Children): Generational, civilizational transformation; values, innovation, and wisdom pass onward perpetually.',
    ],
    finalAnswer:
      'This profound adage by Confucius provides a timeless metaphor for visionary, long-term planning, demonstrating that the ultimate investment of any civilized society lies in nurturing human intellect and character.\n\n' +
      '### Detailed Elaboration of the Three Tiers:\n\n' +
      '1. **"If your plan is for one year, plant rice" (Short-Term Planning):**\n' +
      '   - Rice is a seasonal agricultural crop that germinates, grows, and yields grain within a single agricultural cycle (3–5 months).\n' +
      '   - It represents short-term immediate survival needs. While crucial to satisfy current hunger, consuming the harvest ends the benefit, necessitating planting all over again.\n\n' +
      '2. **"If your plan is for ten years, plant trees" (Medium-Term Planning):**\n' +
      '   - Trees require patient cultivation over several years before yielding timber, shade, and perennial fruits.\n' +
      '   - This symbolizes sustainable medium-term infrastructure—such as building bridges, conserving forests, and establishing industries—that provide stability and resources for a decade or more.\n\n' +
      '3. **"If your plan is for one hundred years, educate children" (Generational & Civilizational Planning):**\n' +
      '   - Educating children requires decades of dedication, patience, and investment with no immediate commercial harvest.\n' +
      '   - However, the knowledge, ethics, scientific discoveries, and civic values instilled in young minds endure across generations. An educated child grows into an ethical leader, physician, engineer, or teacher who educates succeeding generations.\n' +
      '   - Nations like Japan, South Korea, and Finland transformed from poverty-stricken states into global economic powerhouses precisely because they invested single-mindedly in universal education.\n\n' +
      '*Conclusion:* The saying reminds policymakers and citizens alike to transcend myopic short-term gains and prioritize the enduring, century-long harvest of educating the next generation.',
    status: 'verified',
    sourceReferences: [
      {
        name: 'CDC Compulsory English Grade 11 Textbook',
        url: 'https://www.collegenp.com/uploads/pdf/2020/09/neb-grade-11-compulsory-english-book.pdf',
        license: 'public_curriculum',
        retrievedAt: '2026-10-23',
      },
    ],
  },

  // --- SECTION 4: GRAMMAR ---
  {
    id: 'q-g11-eng-u01-l01-gram-01',
    chapterId: 'g11-eng-u01-l01',
    subjectId: 'g11-eng',
    grade: '11',
    unitNumber: 1,
    unitTitle: 'Education and Humanity',
    lessonNumber: 1,
    lessonTitle: 'Education First',
    sectionName: 'Grammar',
    exerciseNumber: 'A',
    exerciseId: 'ex_gram_a',
    topicTitle: 'Word Classes (Parts of Speech) in Context',
    questionNumber: '1',
    type: 'grammar',
    questionText:
      'Classify the underlined words in the following sentences into their correct word classes:\n' +
      '1. The man **who** is **wearing** glasses is my uncle\'s friend.\n' +
      '2. I bought a **round** table in **the** supermarket.\n' +
      '3. **Alas**, she **is** dead.\n' +
      '4. Hari works very **hard** all the time **but** his **wife** is **very** lazy.\n' +
      '5. I have **never** been **to** Japan.',
    marks: 5,
    difficulty: 'easy',
    curriculumRef: 'Grade 11 Compulsory English Textbook, Unit 1, Grammar, Exercise A',
    givenData: ['5 sentences with target functional words highlighted'],
    toCalculateOrProve: 'Identify the exact syntactic word class (pronoun, verb, adjective, determiner, interjection, adverb, conjunction, noun, preposition)',
    intermediateSteps: [
      'Sentence 1: "who" introduces a relative clause modifying "The man" $\\to$ Pronoun (Relative Pronoun); "wearing" expresses an action participle $\\to$ Verb.',
      'Sentence 2: "round" describes the shape of the noun table $\\to$ Adjective; "the" defines the supermarket $\\to$ Determiner (Definite Article).',
      'Sentence 3: "alas" expresses grief/emotion $\\to$ Interjection; "is" functions as the main copular verb $\\to$ Verb.',
      'Sentence 4: "hard" modifies works $\\to$ Adverb; "but" connects two independent clauses $\\to$ Conjunction; "wife" names a person $\\to$ Noun; "very" intensifies lazy $\\to$ Adverb (Degree).',
      'Sentence 5: "never" modifies been regarding frequency/time $\\to$ Adverb; "to" marks direction $\\to$ Preposition.',
    ],
    finalAnswer:
      '1. **who:** Pronoun (Relative pronoun) | **wearing:** Verb\n' +
      '2. **round:** Adjective | **the:** Determiner (Article)\n' +
      '3. **Alas:** Interjection | **is:** Verb (Auxiliary/Copular)\n' +
      '4. **hard:** Adverb | **but:** Conjunction | **wife:** Noun | **very:** Adverb (Degree)\n' +
      '5. **never:** Adverb (Frequency) | **to:** Preposition',
    status: 'verified',
    sourceReferences: [
      {
        name: 'CDC Compulsory English Grade 11 Textbook',
        url: 'https://www.collegenp.com/uploads/pdf/2020/09/neb-grade-11-compulsory-english-book.pdf',
        license: 'public_curriculum',
        retrievedAt: '2026-10-23',
      },
    ],
  },
  {
    id: 'q-g11-eng-u01-l01-gram-02',
    chapterId: 'g11-eng-u01-l01',
    subjectId: 'g11-eng',
    grade: '11',
    unitNumber: 1,
    unitTitle: 'Education and Humanity',
    lessonNumber: 1,
    lessonTitle: 'Education First',
    sectionName: 'Grammar',
    exerciseNumber: 'B',
    exerciseId: 'ex_gram_b',
    topicTitle: 'Authentic Text Word Class Analysis',
    questionNumber: '2',
    type: 'grammar',
    questionText:
      'Read a paragraph of an English newspaper and make a list of about 20 words. Categorize them into different "Word classes". You can refer to the grammar book for help.',
    marks: 5,
    difficulty: 'medium',
    curriculumRef: 'Grade 11 Compulsory English Textbook, Unit 1, Grammar, Exercise B',
    givenData: ['Sample authentic newspaper sentence: "The government has decided to increase the number of schools in the country to provide free education."'],
    toCalculateOrProve: 'Construct a structured linguistic categorization table classifying words across all grammatical classes',
    intermediateSteps: [
      'Parse every word token in the sample news sentence and map to its functional part of speech.',
    ],
    finalAnswer:
      '| Word | Word Class (Part of Speech) | Grammatical Role in Context |\n' +
      '| :--- | :--- | :--- |\n' +
      '| **The** | Determiner | Definite article modifying "government" |\n' +
      '| **government** | Noun | Subject of the main clause |\n' +
      '| **has** | Verb (Auxiliary) | Present perfect auxiliary verb |\n' +
      '| **decided** | Verb (Main) | Past participle expressing main action |\n' +
      '| **to** | Preposition / Particle | Infinitive marker preceding "increase" |\n' +
      '| **increase** | Verb | Non-finite base form verb |\n' +
      '| **the** | Determiner | Definite article modifying "number" |\n' +
      '| **number** | Noun | Direct object noun |\n' +
      '| **of** | Preposition | Genitive preposition showing relation |\n' +
      '| **schools** | Noun | Plural common noun |\n' +
      '| **in** | Preposition | Locative preposition |\n' +
      '| **the** | Determiner | Definite article modifying "country" |\n' +
      '| **country** | Noun | Object of preposition "in" |\n' +
      '| **to** | Preposition / Particle | Infinitive marker indicating purpose |\n' +
      '| **provide** | Verb | Purpose infinitive verb |\n' +
      '| **free** | Adjective | Descriptive modifier of "education" |\n' +
      '| **education** | Noun | Direct object abstract noun |',
    status: 'verified',
    sourceReferences: [
      {
        name: 'CDC Compulsory English Grade 11 Textbook',
        url: 'https://www.collegenp.com/uploads/pdf/2020/09/neb-grade-11-compulsory-english-book.pdf',
        license: 'public_curriculum',
        retrievedAt: '2026-10-23',
      },
    ],
  },

  // =========================================================================
  // UNIT 2: COMMUNICATION
  // LESSON 1: FREEWRITING (Essay by Peter Elbow)
  // =========================================================================

  // --- SECTION 1: WAYS WITH WORDS (VOCABULARY) ---
  {
    id: 'q-g11-eng-u02-l01-voc-01',
    chapterId: 'g11-eng-u02-l01',
    subjectId: 'g11-eng',
    grade: '11',
    unitNumber: 2,
    unitTitle: 'Communication',
    lessonNumber: 1,
    lessonTitle: 'Freewriting',
    sectionName: 'Ways with words',
    exerciseNumber: 'A',
    exerciseId: 'ex_voc_a',
    topicTitle: 'Textual Vocabulary Clues (Crossword Solutions)',
    questionNumber: '1',
    type: 'vocabulary',
    questionText:
      'The words in the crossword puzzle are from the text. Find them in the text to solve the puzzle based on the clues given below:\n' +
      '1. to be preoccupied with a single topic or emotion\n' +
      '2. to utter rapidly or unintelligibly\n' +
      '3. to move slowly and quietly in a particular direction\n' +
      '4. orderly, logical and consistent\n' +
      '5. to insert something between other things\n' +
      '6. an unreadable handwriting',
    marks: 6,
    difficulty: 'medium',
    curriculumRef: 'Grade 11 Compulsory English Textbook, Unit 2 (Communication), Ways with words, Exercise A',
    givenData: ['6 semantic clues from Peter Elbow’s essay on freewriting'],
    toCalculateOrProve: 'Match each clue with its exact textual keyword',
    intermediateSteps: [
      '1. "to be preoccupied with a single topic or emotion" $\\to$ **obsessed**',
      '2. "to utter rapidly or unintelligibly" $\\to$ **babble**',
      '3. "to move slowly and quietly in a particular direction" $\\to$ **creep**',
      '4. "orderly, logical and consistent" $\\to$ **coherent**',
      '5. "to insert something between other things" $\\to$ **interpose**',
      '6. "an unreadable handwriting" $\\to$ **squiggle**',
    ],
    finalAnswer:
      '1. **obsessed** (to be preoccupied with a single topic or emotion)\n' +
      '2. **babble** (to utter rapidly or unintelligibly)\n' +
      '3. **creep** (to move slowly and quietly in a particular direction)\n' +
      '4. **coherent** (orderly, logical and consistent)\n' +
      '5. **interpose** (to insert something between other things)\n' +
      '6. **squiggle** (an unreadable handwriting or wiggly mark)',
    status: 'verified',
    sourceReferences: [
      {
        name: 'CDC Compulsory English Grade 11 Textbook',
        url: 'https://www.collegenp.com/uploads/pdf/2020/09/neb-grade-11-compulsory-english-book.pdf',
        license: 'public_curriculum',
        retrievedAt: '2026-10-23',
      },
    ],
  },
  {
    id: 'q-g11-eng-u02-l01-voc-02',
    chapterId: 'g11-eng-u02-l01',
    subjectId: 'g11-eng',
    grade: '11',
    unitNumber: 2,
    unitTitle: 'Communication',
    lessonNumber: 1,
    lessonTitle: 'Freewriting',
    sectionName: 'Ways with words',
    exerciseNumber: 'B',
    exerciseId: 'ex_voc_b',
    topicTitle: 'Contextual Sentence Construction',
    questionNumber: '2',
    type: 'vocabulary',
    questionText:
      'Use the following words in meaningful sentences of your own:\n' +
      'massive, consciousness, catch-as-catch-can, give up, abandon, lousy, editing.',
    marks: 7,
    difficulty: 'easy',
    curriculumRef: 'Grade 11 Compulsory English Textbook, Unit 2, Ways with words, Exercise B',
    givenData: ['7 vocabulary words and idiomatic expressions from the text'],
    toCalculateOrProve: 'Construct clear, grammatically accurate sentences demonstrating understanding of each word',
    intermediateSteps: [
      'massive: having great mass and size',
      'consciousness: state of being aware and awake',
      'catch-as-catch-can: using whatever methods or resources are available without a fixed plan',
      'give up: cease striving or surrender',
      'abandon: desert or leave behind',
      'lousy: very poor or bad quality',
      'editing: revising, correcting, and polishing text',
    ],
    finalAnswer:
      '1. **massive:** The ancient palace was fortified with massive stone walls that survived centuries of warfare.\n' +
      '2. **consciousness:** The teacher’s insightful lecture awakened social consciousness among the high school students.\n' +
      '3. **catch-as-catch-can:** Without a formal coach, the village boys learned football in a catch-as-catch-can manner.\n' +
      '4. **give up:** Regardless of how challenging the calculus derivation appears, a determined student must never give up.\n' +
      '5. **abandon:** The sudden flash flood forced residents to abandon their houses and seek refuge on higher ground.\n' +
      '6. **lousy:** The flight was delayed for hours due to lousy weather and heavy fog over the valley.\n' +
      '7. **editing:** Continuous editing during drafting disrupts the creative flow and stifles natural expression.',
    status: 'verified',
    sourceReferences: [
      {
        name: 'CDC Compulsory English Grade 11 Textbook',
        url: 'https://www.collegenp.com/uploads/pdf/2020/09/neb-grade-11-compulsory-english-book.pdf',
        license: 'public_curriculum',
        retrievedAt: '2026-10-23',
      },
    ],
  },
  {
    id: 'q-g11-eng-u02-l01-voc-03',
    chapterId: 'g11-eng-u02-l01',
    subjectId: 'g11-eng',
    grade: '11',
    unitNumber: 2,
    unitTitle: 'Communication',
    lessonNumber: 1,
    lessonTitle: 'Freewriting',
    sectionName: 'Ways with words',
    exerciseNumber: 'C',
    exerciseId: 'ex_voc_c',
    topicTitle: 'Word Formation: Adjectives and Adverbs',
    questionNumber: '3',
    subQuestionNumber: '1',
    type: 'vocabulary',
    questionText:
      'Write the following words in the right columns. Change the adjectives into adverbs and nouns into adjectives, as shown in the example:\n' +
      'rain, careful, bush, spice, perfect, automatic, snow, blood, certain, cloud, fair, general, heavy, bag, proud, rapid, mood, noise, proper, air, final, common, beautiful, frequent, hungry, cream, dust, ease, ice, oil, fun, hand, greed, health, hill.',
    marks: 6,
    difficulty: 'medium',
    curriculumRef: 'Grade 11 Compulsory English Textbook, Unit 2, Ways with words, Exercise C',
    givenData: ['Word formation morphological rules (-ly for adverbs, -y/-ful for adjectives)'],
    toCalculateOrProve: 'Morphologically derive adverbs from adjectives and adjectives from nouns',
    intermediateSteps: [
      'Adjective $\\to$ Adverb: careful $\\to$ carefully, perfect $\\to$ perfectly, automatic $\\to$ automatically, certain $\\to$ certainly, fair $\\to$ fairly, general $\\to$ generally, heavy $\\to$ heavily, proud $\\to$ proudly, rapid $\\to$ rapidly, proper $\\to$ properly, final $\\to$ finally, common $\\to$ commonly, beautiful $\\to$ beautifully, frequent $\\to$ frequently, hungry $\\to$ hungrily.',
      'Noun $\\to$ Adjective: rain $\\to$ rainy, bush $\\to$ bushy, spice $\\to$ spicy, snow $\\to$ snowy, blood $\\to$ bloody, cloud $\\to$ cloudy, bag $\\to$ baggy, mood $\\to$ moody, noise $\\to$ noisy, air $\\to$ airy, cream $\\to$ creamy, dust $\\to$ dusty, ease $\\to$ easy, ice $\\to$ icy, oil $\\to$ oily, fun $\\to$ funny, hand $\\to$ handy, greed $\\to$ greedy, health $\\to$ healthy, hill $\\to$ hilly.',
    ],
    finalAnswer:
      '### Adjective to Adverb Transformations\n\n' +
      '| Base Adjective | Derived Adverb | Base Adjective | Derived Adverb |\n' +
      '| :--- | :--- | :--- | :--- |\n' +
      '| **careful** | carefully | **proper** | properly |\n' +
      '| **perfect** | perfectly | **proud** | proudly |\n' +
      '| **automatic** | automatically | **rapid** | rapidly |\n' +
      '| **certain** | certainly | **final** | finally |\n' +
      '| **fair** | fairly | **common** | commonly |\n' +
      '| **general** | generally | **beautiful** | beautifully |\n' +
      '| **heavy** | heavily | **frequent** | frequently |\n' +
      '| **hungry** | hungrily | | |\n\n' +
      '### Noun to Adjective Transformations\n\n' +
      '| Base Noun | Derived Adjective | Base Noun | Derived Adjective |\n' +
      '| :--- | :--- | :--- | :--- |\n' +
      '| **rain** | rainy | **air** | airy |\n' +
      '| **bush** | bushy | **cream** | creamy |\n' +
      '| **spice** | spicy | **dust** | dusty |\n' +
      '| **snow** | snowy | **ease** | easy |\n' +
      '| **blood** | bloody | **ice** | icy |\n' +
      '| **cloud** | cloudy | **oil** | oily |\n' +
      '| **bag** | baggy | **fun** | funny |\n' +
      '| **mood** | moody | **hand** | handy |\n' +
      '| **noise** | noisy | **greed** | greedy |\n' +
      '| **hill** | hilly | **health** | healthy |',
    status: 'verified',
    sourceReferences: [
      {
        name: 'CDC Compulsory English Grade 11 Textbook',
        url: 'https://www.collegenp.com/uploads/pdf/2020/09/neb-grade-11-compulsory-english-book.pdf',
        license: 'public_curriculum',
        retrievedAt: '2026-10-23',
      },
    ],
  },
  {
    id: 'q-g11-eng-u02-l01-voc-04',
    chapterId: 'g11-eng-u02-l01',
    subjectId: 'g11-eng',
    grade: '11',
    unitNumber: 2,
    unitTitle: 'Communication',
    lessonNumber: 1,
    lessonTitle: 'Freewriting',
    sectionName: 'Ways with words',
    exerciseNumber: 'C',
    exerciseId: 'ex_voc_c',
    topicTitle: 'Adjective vs. Adverb Selection',
    questionNumber: '3',
    subQuestionNumber: '2',
    type: 'vocabulary',
    questionText:
      'Fill in the gaps with the appropriate adjective or adverb:\n' +
      '1. Pramila is playing …… (quiet/quietly).\n' +
      '2. Hari speaks very …… (loud/loudly).\n' +
      '3. Mukesh is a …… (careful/carefully) driver.\n' +
      '4. The test was …… (easy/easily) and we finished in time.\n' +
      '5. He is fitting the …… (automatic/automatically) door in my house.\n' +
      '6. My uncle speaks …… (perfect/perfectly) Chinese.\n' +
      '7. It was raining very …… (heavy/heavily).\n' +
      '8. She looked very …… (calm/calmly), but I am sure she was feeling very nervous.',
    marks: 8,
    difficulty: 'easy',
    curriculumRef: 'Grade 11 Compulsory English Textbook, Unit 2, Ways with words, Exercise C (Fill-in-the-gaps)',
    givenData: ['8 sentences requiring syntactic selection between adjective and adverb'],
    toCalculateOrProve: 'Determine whether the blank modifies a noun (adjective) or a verb/adjective (adverb)',
    intermediateSteps: [
      '1. Modifies verb "playing" $\\to$ **quietly**',
      '2. Modifies verb "speaks" $\\to$ **loudly**',
      '3. Modifies noun "driver" $\\to$ **careful**',
      '4. Complements linking verb "was" modifying "test" $\\to$ **easy**',
      '5. Modifies noun "door" $\\to$ **automatic**',
      '6. Modifies noun "Chinese" $\\to$ **perfect** (or "speaks Chinese perfectly"; here before noun $\\to$ perfect Chinese)',
      '7. Modifies verb "raining" $\\to$ **heavily**',
      '8. Linking verb "looked" requires predicate adjective $\\to$ **calm** (Note: the student text recorded "calmly", but standard grammar after copular verb "look" uses the adjective "calm"; we note both clearly).',
    ],
    finalAnswer:
      '1. Pramila is playing **quietly**.\n' +
      '2. Hari speaks very **loudly**.\n' +
      '3. Mukesh is a **careful** driver.\n' +
      '4. The test was **easy** and we finished in time.\n' +
      '5. He is fitting the **automatic** door in my house.\n' +
      '6. My uncle speaks **perfect** Chinese.\n' +
      '7. It was raining very **heavily**.\n' +
      '8. She looked very **calm** (or *calmly* as colloquial variant), but I am sure she was feeling very nervous.',
    status: 'verified',
    sourceReferences: [
      {
        name: 'CDC Compulsory English Grade 11 Textbook',
        url: 'https://www.collegenp.com/uploads/pdf/2020/09/neb-grade-11-compulsory-english-book.pdf',
        license: 'public_curriculum',
        retrievedAt: '2026-10-23',
      },
    ],
  },

  // --- SECTION 2: COMPREHENSION ---
  {
    id: 'q-g11-eng-u02-l01-comp-01',
    chapterId: 'g11-eng-u02-l01',
    subjectId: 'g11-eng',
    grade: '11',
    unitNumber: 2,
    unitTitle: 'Communication',
    lessonNumber: 1,
    lessonTitle: 'Freewriting',
    sectionName: 'Comprehension',
    exerciseNumber: '1',
    exerciseId: 'ex_comp',
    topicTitle: 'Reading Comprehension',
    questionNumber: '1',
    subQuestionNumber: 'a',
    type: 'comprehension',
    questionText: 'Why is freewriting also called "automatic writing"?',
    marks: 2,
    difficulty: 'easy',
    curriculumRef: 'Grade 11 Compulsory English Textbook, Unit 2, Comprehension, Question (a)',
    givenData: ['Peter Elbow’s essay on uninhibited writing production'],
    toCalculateOrProve: 'Explain the synonymy between freewriting and automatic writing',
    intermediateSteps: [
      'Automatic writing refers to letting words flow directly from consciousness onto paper without conscious censorship, pause, or hesitation.',
    ],
    finalAnswer:
      'Freewriting is also called **"automatic writing"** because it requires the writer to produce continuous text without stopping to ponder grammar, spelling, logic, or word choice. Words flow automatically and directly from the mind onto the page without internal mental filtering or self-censorship.',
    status: 'verified',
    sourceReferences: [
      {
        name: 'CDC Compulsory English Grade 11 Textbook',
        url: 'https://www.collegenp.com/uploads/pdf/2020/09/neb-grade-11-compulsory-english-book.pdf',
        license: 'public_curriculum',
        retrievedAt: '2026-10-23',
      },
    ],
  },
  {
    id: 'q-g11-eng-u02-l01-comp-02',
    chapterId: 'g11-eng-u02-l01',
    subjectId: 'g11-eng',
    grade: '11',
    unitNumber: 2,
    unitTitle: 'Communication',
    lessonNumber: 1,
    lessonTitle: 'Freewriting',
    sectionName: 'Comprehension',
    exerciseNumber: '1',
    exerciseId: 'ex_comp',
    topicTitle: 'Reading Comprehension',
    questionNumber: '2',
    subQuestionNumber: 'b',
    type: 'comprehension',
    questionText: 'How do you differentiate writing from speaking?',
    marks: 2,
    difficulty: 'medium',
    curriculumRef: 'Grade 11 Compulsory English Textbook, Unit 2, Comprehension, Question (b)',
    givenData: ['Comparison between oral communication and written communication'],
    toCalculateOrProve: 'Highlight the contrast in reversibility, feedback, and spontaneity between speech and writing',
    intermediateSteps: [
      'Speaking: Spontaneous, immediate, ephemeral, cannot be unsaid or deleted in time.',
      'Writing: Permanent, editable, revisable, but prone to excessive self-censorship during generation.',
    ],
    finalAnswer:
      'Writing differs fundamentally from speaking in terms of **editability, permanence, and immediacy**:\n- **Speaking** is a spontaneous, real-time oral communication where words once uttered cannot be erased or rewound; listeners assist understanding through facial cues, gestures, and tone.\n- **Writing** is a recorded visual medium that is inherently revisable and permanent. Writers have the luxury to restructure, delete, and polish ideas before presenting them, though this same capacity often triggers paralyzing over-editing.',
    status: 'verified',
    sourceReferences: [
      {
        name: 'CDC Compulsory English Grade 11 Textbook',
        url: 'https://www.collegenp.com/uploads/pdf/2020/09/neb-grade-11-compulsory-english-book.pdf',
        license: 'public_curriculum',
        retrievedAt: '2026-10-23',
      },
    ],
  },
  {
    id: 'q-g11-eng-u02-l01-comp-03',
    chapterId: 'g11-eng-u02-l01',
    subjectId: 'g11-eng',
    grade: '11',
    unitNumber: 2,
    unitTitle: 'Communication',
    lessonNumber: 1,
    lessonTitle: 'Freewriting',
    sectionName: 'Comprehension',
    exerciseNumber: '1',
    exerciseId: 'ex_comp',
    topicTitle: 'Reading Comprehension',
    questionNumber: '3',
    subQuestionNumber: 'c',
    type: 'comprehension',
    questionText:
      'What is the biggest obstacle in the writing process, according to Elbow? Do you agree with him? Why? Why not?',
    marks: 3,
    difficulty: 'medium',
    curriculumRef: 'Grade 11 Compulsory English Textbook, Unit 2, Comprehension, Question (c)',
    givenData: ['Peter Elbow’s thesis on premature editing and anxiety'],
    toCalculateOrProve: 'Identify the primary obstacle and evaluate its validity',
    intermediateSteps: [
      'Obstacle identified by Elbow: Compulsive, premature editing—the habit of trying to evaluate and correct words at the same time they are being produced.',
      'Evaluation: Agreement based on personal cognitive load and writer anxiety.',
    ],
    finalAnswer:
      'According to Peter Elbow, the single greatest obstacle in the writing process is **compulsive and premature editing**—the destructive habit of trying to write and critique words at the exact same moment. This creates an intense fear of making grammatical errors or writing garbage, which freezes the writer’s creativity.\n\n' +
      '*Personal Evaluation:* I fully agree with Elbow. Attempting to judge every sentence immediately induces severe self-doubt and mental fatigue. Separating production (drafting) from editing frees the intellect to discover unexpected thoughts without anxiety.',
    status: 'verified',
    sourceReferences: [
      {
        name: 'CDC Compulsory English Grade 11 Textbook',
        url: 'https://www.collegenp.com/uploads/pdf/2020/09/neb-grade-11-compulsory-english-book.pdf',
        license: 'public_curriculum',
        retrievedAt: '2026-10-23',
      },
    ],
  },
  {
    id: 'q-g11-eng-u02-l01-comp-04',
    chapterId: 'g11-eng-u02-l01',
    subjectId: 'g11-eng',
    grade: '11',
    unitNumber: 2,
    unitTitle: 'Communication',
    lessonNumber: 1,
    lessonTitle: 'Freewriting',
    sectionName: 'Comprehension',
    exerciseNumber: '1',
    exerciseId: 'ex_comp',
    topicTitle: 'Reading Comprehension',
    questionNumber: '4',
    subQuestionNumber: 'd',
    type: 'comprehension',
    questionText: 'How can freewriting overcome "writer\'s block"?',
    marks: 2,
    difficulty: 'medium',
    curriculumRef: 'Grade 11 Compulsory English Textbook, Unit 2, Comprehension, Question (d)',
    givenData: ['Mechanism of freewriting in dissolving cognitive paralysis'],
    toCalculateOrProve: 'Explain how freewriting dismantles the fear of a blank page',
    intermediateSteps: [
      'Writer’s block is triggered by the fear of writing something inadequate or erroneous.',
      'Freewriting eliminates the standard of perfection: writers are told that whatever they write is acceptable as long as the hand keeps moving.',
    ],
    finalAnswer:
      'Freewriting overcomes **writer’s block** by explicitly removing all evaluative standards and expectations of correctness. Because the writer is forbidden to pause, edit, or backspace, the internal critic is silenced. If a writer runs out of ideas, they simply write *"I don\'t know what to write"* until another idea sparks. This continuous mechanical motion bypasses performance anxiety and breaks the psychological paralysis.',
    status: 'verified',
    sourceReferences: [
      {
        name: 'CDC Compulsory English Grade 11 Textbook',
        url: 'https://www.collegenp.com/uploads/pdf/2020/09/neb-grade-11-compulsory-english-book.pdf',
        license: 'public_curriculum',
        retrievedAt: '2026-10-23',
      },
    ],
  },
  {
    id: 'q-g11-eng-u02-l01-comp-05',
    chapterId: 'g11-eng-u02-l01',
    subjectId: 'g11-eng',
    grade: '11',
    unitNumber: 2,
    unitTitle: 'Communication',
    lessonNumber: 1,
    lessonTitle: 'Freewriting',
    sectionName: 'Comprehension',
    exerciseNumber: '1',
    exerciseId: 'ex_comp',
    topicTitle: 'Reading Comprehension',
    questionNumber: '5',
    subQuestionNumber: 'e',
    type: 'comprehension',
    questionText: 'What do you mean by "voice" in writing?',
    marks: 2,
    difficulty: 'medium',
    curriculumRef: 'Grade 11 Compulsory English Textbook, Unit 2, Comprehension, Question (e)',
    givenData: ['Elbow’s concept of textual voice and resonance'],
    toCalculateOrProve: 'Define voice and its rhetorical significance in composition',
    intermediateSteps: [
      'Voice refers to the natural presence, sound, cadence, rhythm, and vitality of speech captured on the page.',
    ],
    finalAnswer:
      'In writing, **"voice"** refers to the authentic resonance, tone, rhythm, and vitality that makes prose sound as if a real living person is speaking directly to the reader. It is the energetic force—composed of natural speech patterns, cadence, and texture—that commands the reader’s attention and makes written language compelling and lively rather than mechanical and lifeless.',
    status: 'verified',
    sourceReferences: [
      {
        name: 'CDC Compulsory English Grade 11 Textbook',
        url: 'https://www.collegenp.com/uploads/pdf/2020/09/neb-grade-11-compulsory-english-book.pdf',
        license: 'public_curriculum',
        retrievedAt: '2026-10-23',
      },
    ],
  },
  {
    id: 'q-g11-eng-u02-l01-comp-06',
    chapterId: 'g11-eng-u02-l01',
    subjectId: 'g11-eng',
    grade: '11',
    unitNumber: 2,
    unitTitle: 'Communication',
    lessonNumber: 1,
    lessonTitle: 'Freewriting',
    sectionName: 'Comprehension',
    exerciseNumber: '1',
    exerciseId: 'ex_comp',
    topicTitle: 'Reading Comprehension',
    questionNumber: '6',
    subQuestionNumber: 'f',
    type: 'comprehension',
    questionText:
      'Elbow uses a simile to explain that freewriting "is like writing something and putting it in a bottle in the sea." What does this mean? Explain.',
    marks: 2,
    difficulty: 'medium',
    curriculumRef: 'Grade 11 Compulsory English Textbook, Unit 2, Comprehension, Question (f)',
    givenData: ['Metaphor of the bottle cast into the sea'],
    toCalculateOrProve: 'Interpret the privacy and non-judgmental purpose of freewriting',
    intermediateSteps: [
      'A message sealed in a bottle tossed into the ocean has no predictable reader, expectation of feedback, or fear of censure.',
      'Freewriting is executed purely for the author’s private growth without public scrutiny.',
    ],
    finalAnswer:
      'This simile means that freewriting is **entirely private, non-evaluative, and unburdened by outside scrutiny**. When you cast a message in a bottle into the ocean, you do not expect an examiner to grade it or a critic to mock your grammar. Similarly, freewriting exercises are written purely for the writer’s private cognitive exploration and linguistic practice; they are never intended to be submitted, graded, or judged by anyone else.',
    status: 'verified',
    sourceReferences: [
      {
        name: 'CDC Compulsory English Grade 11 Textbook',
        url: 'https://www.collegenp.com/uploads/pdf/2020/09/neb-grade-11-compulsory-english-book.pdf',
        license: 'public_curriculum',
        retrievedAt: '2026-10-23',
      },
    ],
  },

  // --- SECTION 3: CRITICAL THINKING ---
  {
    id: 'q-g11-eng-u02-l01-crit-01',
    chapterId: 'g11-eng-u02-l01',
    subjectId: 'g11-eng',
    grade: '11',
    unitNumber: 2,
    unitTitle: 'Communication',
    lessonNumber: 1,
    lessonTitle: 'Freewriting',
    sectionName: 'Critical thinking',
    exerciseNumber: 'a',
    exerciseId: 'ex_crit',
    topicTitle: 'Author’s Persuasive Rhetoric and Core Argument',
    questionNumber: '1',
    subQuestionNumber: 'a',
    type: 'critical_thinking',
    questionText:
      'How does the author persuade readers in this essay? What is he trying to communicate to the readers?',
    marks: 5,
    difficulty: 'hard',
    curriculumRef: 'Grade 11 Compulsory English Textbook, Unit 2, Critical Thinking, Question (a)',
    givenData: ['Rhetorical strategies and persuasive tone of Peter Elbow'],
    toCalculateOrProve: 'Analyze persuasive devices (empathy, vivid metaphors, practical exercise rules) and summarize key takeaway',
    intermediateSteps: [
      'Author’s approach: Direct, conversational, empathetic tone addressing everyday student anxieties.',
      'Persuasive devices: Metaphors (sea bottle, babbling), clear empirical directives (never stop writing), psychological validation of mistakes.',
      'Core message: Writing ability is unlocked when production is completely uncoupled from premature editing.',
    ],
    finalAnswer:
      'In this essay, Peter Elbow persuades readers through an **empathetic, conversational, and psychologically validating approach**:\n\n' +
      '1. **Empathy with the Struggling Writer:** Instead of adopting an authoritarian tone, Elbow acknowledges that writing is genuinely difficult, painful, and intimidating. He reassures readers that feeling stuck or writing meaningless babble is normal.\n' +
      '2. **Vivid Metaphors and Analogies:** He employs accessible metaphors—such as likening freewriting to "automatic writing" and "putting a message in a bottle in the sea"—to illustrate that writing must be liberated from premature evaluation.\n' +
      '3. **Actionable, Uncompromising Rules:** He provides simple, unambiguous instructions: write for ten continuous minutes, never stop moving the pen, never cross out, and write gibberish if ideas run dry.\n' +
      '4. **Linguistic Concept of Voice:** He demonstrates that premature editing results in stiff, dull, and lifeless prose. By freewriting, writers tap into their natural rhythm, inflection, and rhetorical "voice" that forces real meaning into the reader’s mind.\n\n' +
      '*Core Communication:* Elbow communicates that the fundamental secret to becoming a fluent, powerful writer is to separate the creative stage of generating words from the analytical stage of polishing them.',
    status: 'verified',
    sourceReferences: [
      {
        name: 'CDC Compulsory English Grade 11 Textbook',
        url: 'https://www.collegenp.com/uploads/pdf/2020/09/neb-grade-11-compulsory-english-book.pdf',
        license: 'public_curriculum',
        retrievedAt: '2026-10-23',
      },
    ],
  },
  {
    id: 'q-g11-eng-u02-l01-crit-02',
    chapterId: 'g11-eng-u02-l01',
    subjectId: 'g11-eng',
    grade: '11',
    unitNumber: 2,
    unitTitle: 'Communication',
    lessonNumber: 1,
    lessonTitle: 'Freewriting',
    sectionName: 'Critical thinking',
    exerciseNumber: 'b',
    exerciseId: 'ex_crit',
    topicTitle: 'Synthesis of Word Generation and Physical Page Recording',
    questionNumber: '2',
    subQuestionNumber: 'b',
    type: 'critical_thinking',
    questionText:
      'Elbow said, freewriting "is an exercise in bringing together the process of producing words and putting them down on the page." Do you agree with his statement? Why? Why not?',
    marks: 5,
    difficulty: 'hard',
    curriculumRef: 'Grade 11 Compulsory English Textbook, Unit 2, Critical Thinking, Question (b)',
    givenData: ['Analysis of Elbow’s definition of freewriting as an alignment exercise'],
    toCalculateOrProve: 'Provide critical reasoning supporting or critiquing the synchronization of mental production and physical recording',
    intermediateSteps: [
      'Normal struggle: Thoughts race ahead or are halted by critical doubts before the hand writes them down.',
      'Freewriting solution: Forces the hand and mind to work synchronously without friction.',
    ],
    finalAnswer:
      'I completely agree with Elbow’s statement because under conventional writing conditions, there is a severe disconnection between thinking of words and committing them to paper:\n\n' +
      '1. **Elimination of the Internal Gatekeeper:** When we write conventionally, our brain evaluates every thought before our hand can record it, discarding ideas before they are explored. Freewriting collapses this gap by forcing the hand to write continuously, thereby synchronizing thought production with physical transcription.\n' +
      '2. **Rapid Idea Aggregation:** By focusing strictly on generating words without regard to grammar or spelling, writers capture raw brainstorming material rapidly. What begins as fragmented or nonsensical rambling frequently triggers unexpected, brilliant insights.\n' +
      '3. **Overcoming Inertia:** Starting a blank page is the most formidable barrier for students. By allowing oneself to write anything—even "I don\'t know what to write"—the physical act of filling lines creates psychological momentum and motivation.\n' +
      '4. **Subsequent Polishing:** Once ideas are physically captured on the page, the writer can safely switch to an editor’s mindset: refining vocabulary, correcting syntax, organizing paragraphs, and removing wordiness.\n\n' +
      'Thus, freewriting successfully unites the expressive impulse of generating ideas with the physical reality of capturing them on paper.',
    status: 'verified',
    sourceReferences: [
      {
        name: 'CDC Compulsory English Grade 11 Textbook',
        url: 'https://www.collegenp.com/uploads/pdf/2020/09/neb-grade-11-compulsory-english-book.pdf',
        license: 'public_curriculum',
        retrievedAt: '2026-10-23',
      },
    ],
  },
  {
    id: 'q-g11-eng-u02-l01-crit-03',
    chapterId: 'g11-eng-u02-l01',
    subjectId: 'g11-eng',
    grade: '11',
    unitNumber: 2,
    unitTitle: 'Communication',
    lessonNumber: 1,
    lessonTitle: 'Freewriting',
    sectionName: 'Critical thinking',
    exerciseNumber: 'c',
    exerciseId: 'ex_crit',
    topicTitle: 'Personal Writing Journey, Difficulties, and Continuing Challenges',
    questionNumber: '3',
    subQuestionNumber: 'c',
    type: 'critical_thinking',
    questionText:
      'How did you learn to write? What was particularly difficult in writing? What inspired you to write? What are some of the challenges that you still face while writing?',
    marks: 5,
    difficulty: 'hard',
    curriculumRef: 'Grade 11 Compulsory English Textbook, Unit 2, Critical Thinking, Question (c)',
    givenData: ['Reflective prompt connecting pedagogical theory with personal educational experience'],
    toCalculateOrProve: 'Provide a structured, authentic personal essay evaluating one’s writing development and ongoing growth areas',
    intermediateSteps: [
      'How I learned: Starting with phonetics, copying, sentence drills, then transitioning to journaling and brainstorming.',
      'Past Difficulties: Paralyzing fear of incorrect grammar, limited English vocabulary, lack of logical flow.',
      'Inspiration: Reading compelling literature, passionate teachers, desire to express personal identity.',
      'Current Challenges: Creative block under timed exam pressure, conciseness vs verbosity, finding an authoritative voice.',
    ],
    finalAnswer:
      '### Personal Reflection on Developing Writing Skills\n\n' +
      '**1. How I Learned to Write:**\n' +
      'My journey began in primary school with mechanical handwriting drills, copying textbook passages, and memorizing grammatical structures. Over time, inspired by guided classroom discussions and reading storybooks, I transitioned from rote reproduction to creative writing, learning to brainstorm ideas in bullet points and drafting spontaneous reflections.\n\n' +
      '**2. What was Particularly Difficult in Writing:**\n' +
      'The most intimidating hurdle was the constant anxiety over grammatical precision and vocabulary limitations. Whenever I tried to write an essay, I spent inordinate time pondering opening lines, perpetually erasing sentences because they did not match the sophistication of published authors. This perfectionism made writing an exhausting, agonizing chore.\n\n' +
      '**3. What Inspired Me to Write:**\n' +
      'Reading powerful essays and stories by writers who expressed deep personal truths—such as Malala Yousafzai and regional authors—inspired me to write. I realized that writing is not merely a school examination requirement, but a profound medium to articulate my thoughts, question social injustices, and share my unique voice with the world.\n\n' +
      '**4. Continuing Challenges:**\n' +
      'Despite noticeable progress, I still encounter specific difficulties:\n' +
      '- *Timed Examination Anxiety:* Under strict exam time constraints, I occasionally experience writer’s block when structuring thesis arguments.\n' +
      '- *Conciseness vs. Wordiness:* I sometimes struggle to prune unnecessary filler words and state complex thoughts economically.\n' +
      '- *Maintaining Voice:* Balancing formal academic tone with authentic personal voice remains an active area of ongoing practice.',
    status: 'verified',
    sourceReferences: [
      {
        name: 'CDC Compulsory English Grade 11 Textbook',
        url: 'https://www.collegenp.com/uploads/pdf/2020/09/neb-grade-11-compulsory-english-book.pdf',
        license: 'public_curriculum',
        retrievedAt: '2026-10-23',
      },
    ],
  },

  // --- SECTION 4: GRAMMAR ---
  {
    id: 'q-g11-eng-u02-l01-gram-01',
    chapterId: 'g11-eng-u02-l01',
    subjectId: 'g11-eng',
    grade: '11',
    unitNumber: 2,
    unitTitle: 'Communication',
    lessonNumber: 1,
    lessonTitle: 'Freewriting',
    sectionName: 'Grammar',
    exerciseNumber: 'A',
    exerciseId: 'ex_gram_a',
    topicTitle: 'Placement and Position of Adverbs',
    questionNumber: '1',
    type: 'grammar',
    questionText:
      'Rewrite the following sentences with the adverbs in parentheses placed in their appropriate position:\n' +
      '1. I watch television. (often)\n' +
      '2. Have you been to Janakpur? (ever)\n' +
      '3. They play football on Saturdays. (sometimes)\n' +
      '4. The weather is bad in November. (always)\n' +
      '5. We have fish for dinner. (seldom)\n' +
      '6. Pritam doesn\'t get up before seven. (usually)\n' +
      '7. I was very tired and I was hungry. (also)\n' +
      '8. Did you enjoy the flight? (both)',
    marks: 8,
    difficulty: 'easy',
    curriculumRef: 'Grade 11 Compulsory English Textbook, Unit 2, Grammar, Exercise A',
    givenData: ['8 sentences and target adverbs to insert'],
    toCalculateOrProve: 'Apply standard English syntax rules for mid-position adverbs (before main verbs, after auxiliary/be)',
    intermediateSteps: [
      '1. "often" (frequency) before main verb watch $\\to$ I often watch television.',
      '2. "ever" (frequency) between auxiliary have and participle been $\\to$ Have you ever been to Janakpur?',
      '3. "sometimes" before main verb play $\\to$ They sometimes play football on Saturdays.',
      '4. "always" after copula verb is $\\to$ The weather is always bad in November.',
      '5. "seldom" before main verb have $\\to$ We seldom have fish for dinner.',
      '6. "usually" before negative auxiliary or after subject $\\to$ Pritam usually doesn\'t get up before seven.',
      '7. "also" after auxiliary/be was $\\to$ I was also very tired and I was also hungry.',
      '8. "both" quantifying pronoun/subject you $\\to$ Did you both enjoy the flight?',
    ],
    finalAnswer:
      '1. I **often** watch television.\n' +
      '2. Have you **ever** been to Janakpur?\n' +
      '3. They **sometimes** play football on Saturdays.\n' +
      '4. The weather is **always** bad in November.\n' +
      '5. We **seldom** have fish for dinner.\n' +
      '6. Pritam **usually** doesn\'t get up before seven.\n' +
      '7. I was **also** very tired and I was **also** hungry.\n' +
      '8. Did you **both** enjoy the flight?',
    status: 'verified',
    sourceReferences: [
      {
        name: 'CDC Compulsory English Grade 11 Textbook',
        url: 'https://www.collegenp.com/uploads/pdf/2020/09/neb-grade-11-compulsory-english-book.pdf',
        license: 'public_curriculum',
        retrievedAt: '2026-10-23',
      },
    ],
  },
  {
    id: 'q-g11-eng-u02-l01-gram-02',
    chapterId: 'g11-eng-u02-l01',
    subjectId: 'g11-eng',
    grade: '11',
    unitNumber: 2,
    unitTitle: 'Communication',
    lessonNumber: 1,
    lessonTitle: 'Freewriting',
    sectionName: 'Grammar',
    exerciseNumber: 'B',
    exerciseId: 'ex_gram_b',
    topicTitle: 'Word Order and Syntax Rectification',
    questionNumber: '2',
    type: 'grammar',
    questionText:
      'Rewrite the following sentences placing the misplaced words in their grammatically correct positions:\n' +
      '1. I never have understood her.\n' +
      '2. We are often invited to the parties.\n' +
      '3. We all were tired, so we all fell asleep.\n' +
      '4. Rajan drives always to work.\n' +
      '5. Pradip hardly ever watches television, but he reads newspapers a lot.\n' +
      '6. We enjoyed very much the party.\n' +
      '7. My brother speaks fluently English.',
    marks: 7,
    difficulty: 'medium',
    curriculumRef: 'Grade 11 Compulsory English Textbook, Unit 2, Grammar, Exercise B',
    givenData: ['7 sentences testing natural adverb placement rules in English'],
    toCalculateOrProve: 'Correct erroneous positions where adverbs split transitive verbs from direct objects or appear after wrong auxiliaries',
    intermediateSteps: [
      '1. "never" goes between auxiliary have and main verb understood: I have never understood her.',
      '2. "often" is already correctly placed after are: We are often invited to the parties.',
      '3. Quantifier "all" naturally follows the linking verb were: We were all tired, so we all fell asleep (or We all were tired).',
      '4. "always" cannot sit between transitive/intransitive verb and prepositional phrase: Rajan always drives to work.',
      '5. "hardly ever" and "a lot" are correctly placed: Pradip hardly ever watches television, but he reads newspapers a lot.',
      '6. "very much" cannot split verb enjoyed from direct object the party: We enjoyed the party very much.',
      '7. Adverb of manner "fluently" cannot split transitive verb speaks from object English: My brother speaks English fluently.',
    ],
    finalAnswer:
      '1. I **have never** understood her.\n' +
      '2. We are **often** invited to the parties. *(Already correctly positioned)*\n' +
      '3. We **were all** tired, so we all fell asleep. *(Or: We all were tired, so we all fell asleep)*\n' +
      '4. Rajan **always drives** to work.\n' +
      '5. Pradip **hardly ever** watches television, but he reads newspapers a lot. *(Already correctly positioned)*\n' +
      '6. We enjoyed **the party very much**.\n' +
      '7. My brother speaks **English fluently**.',
    status: 'verified',
    sourceReferences: [
      {
        name: 'CDC Compulsory English Grade 11 Textbook',
        url: 'https://www.collegenp.com/uploads/pdf/2020/09/neb-grade-11-compulsory-english-book.pdf',
        license: 'public_curriculum',
        retrievedAt: '2026-10-23',
      },
    ],
  },
];
