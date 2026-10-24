import { SolvedQuestion } from '../types';

/**
 * Grade 11 Compulsory English (NEB Subject Code: 0031, CDC Code: Eng. 003)
 * Unit 5: Education — Lesson 1: A Story of My Childhood (APJ Abdul Kalam)
 *
 * Fully verified solutions conforming strictly to the Curriculum Development Centre (CDC)
 * Textbook and Specification Grid.
 */
export const GRADE11_ENGLISH_QUESTIONS_UNIT5: SolvedQuestion[] = [
  // --- SECTION 1: WORKING WITH WORDS ---
  {
    id: 'q-g11-eng-u05-l01-voc-01',
    chapterId: 'g11-eng-u05-l01',
    subjectId: 'g11-eng',
    grade: '11',
    unitNumber: 5,
    unitTitle: 'Education',
    lessonNumber: 1,
    lessonTitle: 'A Story of My Childhood',
    sectionName: 'Ways with words',
    exerciseNumber: '1',
    exerciseId: 'ex_voc_1',
    topicTitle: 'Contextual Word Definitions & Column Matching',
    questionNumber: '1',
    type: 'vocabulary',
    questionText:
      'Match the words in Column "A" with their respective meanings in Column "B":\n' +
      'Column "A": a. expectantly, b. beckon, c. grapple, d. texture, e. cobbled, f. flimsy, g. attire, h. marvelous, i. dynamics.\n' +
      'Column "B":\n' +
      'i. clothes, especially fine or formal ones\n' +
      'ii. the way food or drink tastes or feels in your mouth\n' +
      'iii. the science of the forces involved in movement\n' +
      'iv. thin and easily torn\n' +
      'v. to try hard to find a solution to a problem\n' +
      'vi. in a way that shows you are hoping for something, especially something good or exciting\n' +
      'vii. having a surface that is made of small round stones\n' +
      'viii. to give signal to somebody to move nearer or follow you\n' +
      'ix. extremely good; wonderful',
    marks: 9,
    difficulty: 'easy',
    curriculumRef: 'Grade 11 Compulsory English Textbook, Unit: Education, Working with words, Exercise 1',
    givenData: ['9 literary vocabulary words from Dr. Kalam’s childhood memoir'],
    toCalculateOrProve: 'Pair each vocabulary term in Column A with its exact lexicographical definition in Column B',
    intermediateSteps: [
      'a. expectantly $\\to$ vi. hoping for something good/exciting.',
      'b. beckon $\\to$ viii. signal someone to approach.',
      'c. grapple $\\to$ v. struggle to solve a problem.',
      'd. texture $\\to$ ii. the way food/drink feels in the mouth (or physical surface feel).',
      'e. cobbled $\\to$ vii. paved with small round stones.',
      'f. flimsy $\\to$ iv. thin and easily torn.',
      'g. attire $\\to$ i. fine or formal clothes.',
      'h. marvelous $\\to$ ix. extremely good; wonderful.',
      'i. dynamics $\\to$ iii. science of forces involved in movement.',
    ],
    finalAnswer:
      '| Column "A" (Word) | Column "B" (Exact Meaning) |\n' +
      '| :--- | :--- |\n' +
      '| **a. expectantly** | **vi.** in a way that shows you are hoping for something, especially something good or exciting |\n' +
      '| **b. beckon** | **viii.** to give signal to somebody to move nearer or follow you |\n' +
      '| **c. grapple** | **v.** to try hard to find a solution to a problem |\n' +
      '| **d. texture** | **ii.** the way food or drink tastes or feels in your mouth (or surface quality) |\n' +
      '| **e. cobbled** | **vii.** having a surface that is made of small round stones |\n' +
      '| **f. flimsy** | **iv.** thin, insubstantial, and easily torn |\n' +
      '| **g. attire** | **i.** clothes, especially fine or formal ones |\n' +
      '| **h. marvelous** | **ix.** extremely good; wonderful and extraordinary |\n' +
      '| **i. dynamics** | **iii.** the science of the physical forces involved in movement and flight |',
    status: 'verified',
    sourceReferences: [
      {
        name: 'CDC Compulsory English Textbook — Unit: Education',
        url: 'https://www.collegenp.com/uploads/pdf/2020/09/neb-grade-11-compulsory-english-book.pdf',
        license: 'public_curriculum',
        retrievedAt: '2026-10-24',
      },
    ],
  },
  {
    id: 'q-g11-eng-u05-l01-voc-02',
    chapterId: 'g11-eng-u05-l01',
    subjectId: 'g11-eng',
    grade: '11',
    unitNumber: 5,
    unitTitle: 'Education',
    lessonNumber: 1,
    lessonTitle: 'A Story of My Childhood',
    sectionName: 'Ways with words',
    exerciseNumber: '2',
    exerciseId: 'ex_voc_2',
    topicTitle: 'Literary Terminology: Sub-Genres of Biographical Writing',
    questionNumber: '2',
    type: 'vocabulary',
    questionText:
      'Use a dictionary and find the precise meanings of the following words related to people’s life stories:\n' +
      'Hagiography, Psychobiography, Pathography, Chronicle, Obituary, Character sketch, Profile, Memoir.',
    marks: 8,
    difficulty: 'medium',
    curriculumRef: 'Grade 11 Compulsory English Textbook, Unit: Education, Working with words, Exercise 2',
    givenData: ['8 distinct literary terms designating various forms of biography, autobiography, and life writing'],
    toCalculateOrProve: 'Provide accurate, distinguishing literary definitions for each biographical sub-genre',
    intermediateSteps: [
      'Contrast reverent religious biography (hagiography) with psychological analysis (psychobiography) and flaw-focused biography (pathography).',
      'Distinguish short forms (obituary, character sketch, profile) from book-length autobiographical reflections (memoir, chronicle).',
    ],
    finalAnswer:
      '1. **Hagiography:** A biography that idolizes its subject, traditionally recounting the life of a saint or venerated religious figure, often emphasizing miracles, piety, and idealized virtues with uncritical reverence.\n\n' +
      '2. **Psychobiography:** A specialized form of biography that analyzes and interprets the life choices, creative impulses, and historical impact of an individual through the theoretical lens of psychology and psychoanalysis.\n\n' +
      '3. **Pathography:** A biography that focuses predominantly on the dark, scandalous, or negative aspects of a person’s life, emphasizing their psychological disorders, physical afflictions, character flaws, and moral failures.\n\n' +
      '4. **Chronicle:** A factual, historical register or narrative recounting events and life achievements arranged strictly in chronological sequence, without in-depth psychological interpretation.\n\n' +
      '5. **Obituary:** A published announcement and commemorative tribute, typically in a newspaper or journal, reporting a person’s recent death, summarizing their notable milestones, achievements, and family survivors.\n\n' +
      '6. **Character Sketch:** A concise, vivid descriptive essay depicting an individual’s personality traits, behavioral mannerisms, moral temperament, and appearance, rather than a full chronological life history.\n\n' +
      '7. **Profile:** A concise yet comprehensive journalistic article or broadcast portrait outlining the background, professional career, character, and notable contributions of a living figure or organization.\n\n' +
      '8. **Memoir:** A personal, non-fiction autobiographical narrative written by the author, focusing specifically on significant personal memories, pivotal formative events, and emotional truths rather than an exhaustive birth-to-death autobiography.',
    status: 'verified',
    sourceReferences: [
      {
        name: 'CDC Compulsory English Textbook — Unit: Education',
        url: 'https://www.collegenp.com/uploads/pdf/2020/09/neb-grade-11-compulsory-english-book.pdf',
        license: 'public_curriculum',
        retrievedAt: '2026-10-24',
      },
    ],
  },

  // --- SECTION 2: COMPREHENSION ---
  {
    id: 'q-g11-eng-u05-l01-comp-01',
    chapterId: 'g11-eng-u05-l01',
    subjectId: 'g11-eng',
    grade: '11',
    unitNumber: 5,
    unitTitle: 'Education',
    lessonNumber: 1,
    lessonTitle: 'A Story of My Childhood',
    sectionName: 'Comprehension',
    exerciseNumber: '1',
    exerciseId: 'ex_comp_1',
    topicTitle: 'Chronological Narrative Sequencing of Abdul Kalam’s Childhood',
    questionNumber: '1',
    type: 'comprehension',
    questionText:
      'Put the following events in the life of Dr. APJ Abdul Kalam into their correct chronological order:\n' +
      'a. They celebrated happiness with poli.\n' +
      'b. Abdul Kalam was determined that he would make a future study about flight and flight systems.\n' +
      'c. Abdul Kalam attended an elementary school at Rameswaram.\n' +
      'd. He then took the students to the seashore for a practical class.\n' +
      'e. Many students did not understand well of Sivasubramania Iyer’s lecture.\n' +
      'f. One day Abdul Kalam’s teacher visited them to share his pride and pleasure about his performance.\n' +
      'g. A new teacher in the school forbade Abdul Kalam to sit together with his Brahmin friend.',
    marks: 7,
    difficulty: 'medium',
    curriculumRef: 'Grade 11 Compulsory English Textbook, Unit: Education, Comprehension, Exercise 1',
    givenData: ['7 key episodes from Kalam’s childhood narrative in Wings of Fire'],
    toCalculateOrProve: 'Reconstruct the chronological timeline from elementary school admission to the seashore revelation',
    intermediateSteps: [
      'Event 1: Attended elementary school at Rameswaram (c).',
      'Event 2: Teacher visited home to share pride in Kalam scoring full marks (f).',
      'Event 3: Family celebrated with sweet poli (a).',
      'Event 4: New communal teacher ordered him away from his Brahmin friend (g).',
      'Event 5: In fifth standard, science teacher Iyer lectured on bird flight, which students did not understand (e).',
      'Event 6: Teacher took class to Rameswaram seashore for live demonstration (d).',
      'Event 7: Watching birds fly ignited Kalam’s lifelong ambition in aerospace flight systems (b).',
    ],
    finalAnswer:
      '### Chronologically Ordered Sequence of Events:\n\n' +
      '1. **(c)** Abdul Kalam attended an elementary school at Rameswaram.\n' +
      '2. **(f)** One day Abdul Kalam’s teacher visited them to share his pride and pleasure about his performance.\n' +
      '3. **(a)** They celebrated happiness with poli.\n' +
      '4. **(g)** A new teacher in the school forbade Abdul Kalam to sit together with his Brahmin friend.\n' +
      '5. **(e)** Many students did not understand well of Sivasubramania Iyer’s lecture.\n' +
      '6. **(d)** He then took the students to the seashore for a practical class.\n' +
      '7. **(b)** Abdul Kalam was determined that he would make a future study about flight and flight systems.',
    status: 'verified',
    sourceReferences: [
      {
        name: 'CDC Compulsory English Textbook — Unit: Education',
        url: 'https://www.collegenp.com/uploads/pdf/2020/09/neb-grade-11-compulsory-english-book.pdf',
        license: 'public_curriculum',
        retrievedAt: '2026-10-24',
      },
    ],
  },
  {
    id: 'q-g11-eng-u05-l01-comp-02',
    chapterId: 'g11-eng-u05-l01',
    subjectId: 'g11-eng',
    grade: '11',
    unitNumber: 5,
    unitTitle: 'Education',
    lessonNumber: 1,
    lessonTitle: 'A Story of My Childhood',
    sectionName: 'Comprehension',
    exerciseNumber: '2',
    exerciseId: 'ex_comp_2',
    topicTitle: 'Textual Descriptive & Analytical Comprehension',
    questionNumber: '2',
    type: 'comprehension',
    questionText:
      'Answer the following questions based on the text:\n' +
      'a. What were the causes of Abdul Kalam’s happiness?\n' +
      'b. Which two places did Abdul Kalam visit before going to school?\n' +
      'c. What did he like about mathematics?\n' +
      'd. Why was the new teacher unhappy?\n' +
      'e. Why did Abdul Kalam have to split with his intimate friend?\n' +
      'f. What was the topic of Sivasubramania Iyer’s class?\n' +
      'g. How was the teacher’s reaction when the students told him that they did not understand his lecture?\n' +
      'h. Why did Sivasubramania Iyer take his students to the seashore?',
    marks: 8,
    difficulty: 'medium',
    curriculumRef: 'Grade 11 Compulsory English Textbook, Unit: Education, Comprehension, Questions (a)–(h)',
    givenData: ['8 textual questions covering Kalam’s morning routines, academic loves, and pedagogical encounters'],
    toCalculateOrProve: 'Provide complete, insightful textual answers detailing childhood events in Rameswaram',
    intermediateSteps: [
      'Extract explicit details regarding exams, Arabic and math tuition, communal seating, and seashore flight mechanics.',
    ],
    finalAnswer:
      '**a.** Abdul Kalam’s happiness stemmed from securing full marks in Mathematics and Science exams, performing excellently in English and Tamil, and feeling immense familial pride when his respected teacher visited his home to praise his diligence, celebrated by his family with homemade *poli* (a traditional South Indian sweet pancake).\n\n' +
      '**b.** Before heading to elementary school each morning, Abdul Kalam visited two places:\n' +
      '1. An **Arabic tuition class** early at dawn where he learned to read and recite the Holy Quran.\n' +
      '2. His **Mathematics teacher’s house**, where he took an advanced tutorial session specifically organized for students showing exceptional promise in mathematical logic.\n\n' +
      '**c.** Abdul Kalam loved the logical precision of numbers, their hidden patterns, and strict mathematical rules. Having mastered basic arithmetic functions (addition, subtraction, multiplication, and division) with remarkable speed, he was intensely curious and eager to grapple with intricate, complex numerical equations.\n\n' +
      '**d.** The new teacher was unhappy because he possessed a rigid communal mindset; he could not tolerate seeing a Muslim boy wearing a traditional prayer cap sitting in the front row right beside Ramanadha Sastry, the son of the revered chief Hindu priest of Rameswaram Temple.\n\n' +
      '**e.** Abdul Kalam had to split with his intimate friend Ramanadha Sastry because the orthodox new schoolteacher authoritarianly ordered Kalam to leave the front row and go sit on the last bench, enforcing religious segregation based on narrow social rank.\n\n' +
      '**f.** The topic of Sri Sivasubramania Iyer’s fifth-standard science class was **avian flight mechanics**—how birds lift their bodies, flap their wings, utilize air currents, and navigate in the sky.\n\n' +
      '**g.** When the students frankly admitted that they had not understood his theoretical chalkboard explanation, Sri Sivasubramania Iyer did not get frustrated, angry, or impatient. Instead, displaying true pedagogical wisdom, he smiled and decided to demonstrate the concept practically through outdoor observation.\n\n' +
      '**h.** Sivasubramania Iyer took his class to the Rameswaram seashore to provide a **living, experiential demonstration of flight dynamics**. By observing seagulls flying in natural sea breezes, the students could witness firsthand how birds spread their wings to generate aerodynamic lift, steer with their tails, and maintain balance.',
    status: 'verified',
    sourceReferences: [
      {
        name: 'CDC Compulsory English Textbook — Unit: Education',
        url: 'https://www.collegenp.com/uploads/pdf/2020/09/neb-grade-11-compulsory-english-book.pdf',
        license: 'public_curriculum',
        retrievedAt: '2026-10-24',
      },
    ],
  },

  // --- SECTION 3: CRITICAL THINKING ---
  {
    id: 'q-g11-eng-u05-l01-crit-01',
    chapterId: 'g11-eng-u05-l01',
    subjectId: 'g11-eng',
    grade: '11',
    unitNumber: 5,
    unitTitle: 'Education',
    lessonNumber: 1,
    lessonTitle: 'A Story of My Childhood',
    sectionName: 'Critical thinking',
    exerciseNumber: 'a',
    exerciseId: 'ex_crit_a',
    topicTitle: 'Formative Childhood Mentorship in Shaping Aerospace Genius',
    questionNumber: '1',
    type: 'critical_thinking',
    questionText:
      'APJ Abdul Kalam became a renowned aerospace scientist in his later life. Do you find any association of his childhood days in shaping his career? Explain with specific instances from the text.',
    marks: 5,
    difficulty: 'hard',
    curriculumRef: 'Grade 11 Compulsory English Textbook, Unit: Education, Critical Thinking, Question 1',
    givenData: ['Connection between early childhood schooling experiences and Kalam’s eventual career as India’s "Missile Man" and aerospace leader'],
    toCalculateOrProve: 'Trace direct thematic links between childhood experiences in Rameswaram and his scientific vocation',
    intermediateSteps: [
      'Link 1: Early fascination with mathematical rules and patterns providing the bedrock of aerospace engineering.',
      'Link 2: Dawn special tutoring showing discipline and dedication to difficult problem-solving.',
      'Link 3: Sivasubramania Iyer’s seashore flight lesson directly inspiring his lifelong passion for flight systems.',
      'Link 4: Interfaith camaraderie with Ramanadha Sastry fostering collaborative teamwork.',
    ],
    finalAnswer:
      'Yes, Dr. APJ Abdul Kalam’s childhood in Rameswaram was profoundly instrumental in shaping his illustrious career as an aerospace scientist, rocket engineer, and visionary leader. Several direct correlations emerge from the text:\n\n' +
      '### 1. The Early Mathematical Foundation:\n' +
      'Aerospace engineering is built upon advanced mathematics (calculus, fluid dynamics, trajectories). From early boyhood, Kalam demonstrated an insatiable curiosity for numbers, patterns, and complex problem-solving, voluntarily attending intensive morning tutoring sessions before dawn to master higher mathematics.\n\n' +
      '### 2. The Seashore Epiphany on Flight Systems:\n' +
      'The single most decisive turning point occurred during Sri Sivasubramania Iyer’s science class. When blackboard diagrams failed to explain avian flight, Iyer took the students to the Rameswaram beach. Watching the sea birds fly, soar, and change direction through physical wing coordination ignited an inextinguishable passion in young Kalam. As he later reflected, the seashore lesson determined his life’s mission: to study aeronautics and build machines that fly.\n\n' +
      '### 3. A Culture of Discipline and Inquiry:\n' +
      'Balancing Arabic scripture study, morning mathematics, school curricula, and helping his brother deliver newspapers instilled an extraordinary work ethic. He learned to view intellectual challenges not as obstacles, but as mysteries to be decoded.\n\n' +
      '### 4. Emotional Maturity and Interfaith Harmony:\n' +
      'Growing up in an inclusive community where his father and the head priest of the Hindu temple were intimate companions gave Kalam deep psychological security and empathy, enabling him to successfully lead massive interdisciplinary scientific teams in his adult life at ISRO and DRDO.\n\n' +
      '*Conclusion:* The seed of the aerospace scientist was planted not in university lecture halls, but on the sandy shores of Rameswaram through the visionary guidance of dedicated elementary teachers.',
    status: 'verified',
    sourceReferences: [
      {
        name: 'CDC Compulsory English Textbook — Unit: Education',
        url: 'https://www.collegenp.com/uploads/pdf/2020/09/neb-grade-11-compulsory-english-book.pdf',
        license: 'public_curriculum',
        retrievedAt: '2026-10-24',
      },
    ],
  },
  {
    id: 'q-g11-eng-u05-l01-crit-02',
    chapterId: 'g11-eng-u05-l01',
    subjectId: 'g11-eng',
    grade: '11',
    unitNumber: 5,
    unitTitle: 'Education',
    lessonNumber: 1,
    lessonTitle: 'A Story of My Childhood',
    sectionName: 'Critical thinking',
    exerciseNumber: 'b',
    exerciseId: 'ex_crit_b',
    topicTitle: 'Social Critique: Communal Discrimination in Schools and Societal Antidotes',
    questionNumber: '2',
    type: 'critical_thinking',
    questionText:
      'Kalam mentions an instance of discrimination against him in his school life. What picture of society does he want to depict by mentioning the incident? Discuss.',
    marks: 5,
    difficulty: 'hard',
    curriculumRef: 'Grade 11 Compulsory English Textbook, Unit: Education, Critical Thinking, Question 2',
    givenData: ['The classroom incident where a new teacher ordered Kalam away from his Hindu friend Ramanadha Sastry'],
    toCalculateOrProve: 'Analyze the dual portrait of society depicted by Kalam: the insidious threat of institutionalized bigotry versus the decisive power of ethical adult leadership',
    intermediateSteps: [
      'The negative societal reality: Deep-seated caste, religious prejudice, and orthodox social hierarchies that can infiltrate even schools.',
      'The emotional harm on children: Confusion, tears, artificial barriers dividing innocent friends.',
      'The positive societal corrective: The moral intervention of elders (Lakshmana Sastry) who confront and eradicate bigotry.',
    ],
    finalAnswer:
      'By narrating the painful classroom episode where a new teacher separated him from his Brahmin friend Ramanadha Sastry, Dr. Kalam paints a **dual, cautionary portrait of society**—revealing both the toxic vulnerability of institutions to communal bigotry and the redemptive power of moral leadership.\n\n' +
      '### 1. The Insidious Infiltration of Prejudice in Education:\n' +
      'Schools are sacred sanctuaries designed to cultivate human equality, brotherhood, and intellectual growth. Yet, Kalam exposes how easily adult prejudice, religious bigotry, and caste arrogance can infiltrate classrooms through small-minded educators. The new teacher looked at the Muslim prayer cap and sacred thread and saw division where the young boys saw only pure friendship, demonstrating how social prejudices are artificially taught rather than innate.\n\n' +
      '### 2. The Psychological Wounding of Children:\n' +
      'Kalam highlights the poignant tears shed by Ramanadha Sastry as Kalam was banished to the back bench. This detail illustrates how discrimination inflicts deep emotional trauma on young minds, introducing suspicion and social alienation where harmony previously flourished.\n\n' +
      '### 3. The Indispensable Role of Moral Guardians:\n' +
      'Crucially, the story does not end in despair. When Lakshmana Sastry—the supreme spiritual leader of the Hindu temple—learned of the incident, he summoned the teacher and delivered an uncompromising ultimatum: he must apologize to the children and reform his communal mindset, or resign immediately. Sastry refused to tolerate the poisoning of innocent minds with communal poison.\n\n' +
      '*Conclusion:* Kalam’s narrative serves as an enduring reminder that social harmony is fragile. Societies can only maintain true unity when upright community leaders and parents actively confront and eliminate discrimination wherever it surfaces.',
    status: 'verified',
    sourceReferences: [
      {
        name: 'CDC Compulsory English Textbook — Unit: Education',
        url: 'https://www.collegenp.com/uploads/pdf/2020/09/neb-grade-11-compulsory-english-book.pdf',
        license: 'public_curriculum',
        retrievedAt: '2026-10-24',
      },
    ],
  },

  // --- SECTION 4: WRITING ---
  {
    id: 'q-g11-eng-u05-l01-writ-01',
    chapterId: 'g11-eng-u05-l01',
    subjectId: 'g11-eng',
    grade: '11',
    unitNumber: 5,
    unitTitle: 'Education',
    lessonNumber: 1,
    lessonTitle: 'A Story of My Childhood',
    sectionName: 'Writing',
    exerciseNumber: '1',
    exerciseId: 'ex_writ_1',
    topicTitle: 'Autobiographical Composition: Childhood Memoir',
    questionNumber: '1',
    type: 'writing',
    questionText:
      'Write a short autobiography featuring your childhood life using the following guidelines:\n' +
      '- Date and place of birth\n' +
      '- Family background\n' +
      '- Daily life\n' +
      '- School life\n' +
      '- Special event of childhood days, etc.',
    marks: 6,
    difficulty: 'medium',
    curriculumRef: 'Grade 11 Compulsory English Textbook, Unit: Education, Writing, Exercise 1',
    givenData: ['5 structural autobiographical guidelines for personal narrative composition'],
    toCalculateOrProve: 'Compose an authentic, emotionally engaging childhood autobiography following standard first-person narrative prose',
    intermediateSteps: [
      'Draft opening with birth date/place (Bimala, born January 1, 2006, in rural outskirts of Kathmandu).',
      'Detail farming background, siblings, daily agricultural chores, and school routines.',
      'Narrate a vivid formative childhood memory (wild elephant encounter during family safari in Chitwan National Park).',
      'Reflect on life lessons, resilience, and gratitude.',
    ],
    finalAnswer:
      '### Footprints on the Trail: A Memoir of My Childhood\n\n' +
      'My name is Bimala, and I was born on January 1, 2006, in a picturesque village nestled on the rural outskirts of Kathmandu, Nepal. I grew up in a lively, hardworking household surrounded by terraced green fields, blessed with two older brothers and two younger sisters. My parents were humble subsistence farmers whose days were measured by the rhythm of monsoon showers, harvests, and dawn livestock chores.\n\n' +
      'Growing up in a farming family taught me the dignity of physical labor early in life. My daily childhood routine began before sunrise; my siblings and I would feed the cattle, fetch water from the stone spout, and tend to vegetables before dressing in our blue school uniforms. Following our afternoon classes, we would rush back home to help our parents weeding rice paddies and carrying firewood before sitting together under kerosene lanterns to complete our homework.\n\n' +
      'School was my sanctuary of wonder. I was an inquisitive student, always fascinated by mathematics, science experiments, and English storybooks. My teachers noticed my curiosity and frequently stayed after school hours to explain difficult algebra equations and encourage my ambition of pursuing higher education.\n\n' +
      'Among all my childhood memories, one extraordinary event remains permanently etched in my mind: the day my father took our entire family on a pilgrimage and vacation to Chitwan National Park. Having never traveled beyond our valley, the sights of the dense subtropical jungle were intoxicating. During our guided canoe safari down the Rapti River, a massive wild elephant emerged from the elephant grass, pausing just meters away on the riverbank to spray water. Witnessing such majestic wildlife up close filled me with profound awe for the natural beauty of Nepal.\n\n' +
      'Looking back, my childhood was not defined by material wealth, but by unconditional family love, agrarian resilience, and the joy of learning. Those formative years instilled in me the perseverance and empathy that continue to guide my aspirations today.',
    status: 'verified',
    sourceReferences: [
      {
        name: 'CDC Compulsory English Textbook — Unit: Education',
        url: 'https://www.collegenp.com/uploads/pdf/2020/09/neb-grade-11-compulsory-english-book.pdf',
        license: 'public_curriculum',
        retrievedAt: '2026-10-24',
      },
    ],
  },

  // --- SECTION 5: GRAMMAR ---
  {
    id: 'q-g11-eng-u05-l01-gram-01',
    chapterId: 'g11-eng-u05-l01',
    subjectId: 'g11-eng',
    grade: '11',
    unitNumber: 5,
    unitTitle: 'Education',
    lessonNumber: 1,
    lessonTitle: 'A Story of My Childhood',
    sectionName: 'Grammar',
    exerciseNumber: 'A',
    exerciseId: 'ex_gram_a',
    topicTitle: 'Connectives of Concession: although/even though vs. despite/in spite of',
    questionNumber: '1',
    type: 'grammar',
    questionText:
      'Join the following pairs of sentences twice, first using although/though/even though (with a finite clause) and second using despite/in spite of (with a gerund or noun phrase):\n' +
      'a. He is a millionaire. He lives in a simple house.\n' +
      'b. The weather was extremely bad. The pilot landed the plane safely.\n' +
      'c. We study in the same college. We hardly see each other.\n' +
      'd. It rained heavily. We enjoyed our holiday.\n' +
      'e. I had an umbrella. I got wet in the rain.\n' +
      'f. I was really tired. I could not sleep a moment.\n' +
      'g. She has very good accent in English. She failed the interview of a newsreader.\n' +
      'h. Lhasa has extremely cold weather in winter. Millions of tourists go there in January.\n' +
      'i. He was badly injured in the first round of the boxing match. He was victorious in the third round.',
    marks: 9,
    difficulty: 'medium',
    curriculumRef: 'Grade 11 Compulsory English Textbook, Unit: Education, Grammar, Exercise 1',
    givenData: ['9 pairs of contrasting propositions requiring syntactic transformation'],
    toCalculateOrProve: 'Formulate two grammatically sound complex sentences for each pair: (i) subordinating clause with although/even though; (ii) prepositional phrase with despite/in spite of',
    intermediateSteps: [
      'Transformation rule 1: Although/Even though + S + V + O, S + V + O.',
      'Transformation rule 2: In spite of / Despite + [V-ing / being + adj / noun phrase], S + V + O.',
    ],
    finalAnswer:
      '**a.**\n' +
      '  - **i.** **Although** he is a millionaire, he lives in a simple house.\n' +
      '  - **ii.** He lives in a simple house **despite being** a millionaire. *(or: in spite of being a millionaire)*\n\n' +
      '**b.**\n' +
      '  - **i.** **Even though** the weather was extremely bad, the pilot landed the plane safely.\n' +
      '  - **ii.** **Despite the weather being** extremely bad, the pilot landed the plane safely. *(or: despite the extremely bad weather)*\n\n' +
      '**c.**\n' +
      '  - **i.** **Although** we study in the same college, we hardly see each other.\n' +
      '  - **ii.** We hardly see each other **in spite of studying** in the same college.\n\n' +
      '**d.**\n' +
      '  - **i.** **Even though** it rained heavily, we enjoyed our holiday.\n' +
      '  - **ii.** **Despite it raining** heavily, we enjoyed our holiday. *(or: despite the heavy rain)*\n\n' +
      '**e.**\n' +
      '  - **i.** **Although** I had an umbrella, I got wet in the rain.\n' +
      '  - **ii.** I got wet in the rain **in spite of having** an umbrella.\n\n' +
      '**f.**\n' +
      '  - **i.** **Even though** I was really tired, I could not sleep a moment.\n' +
      '  - **ii.** **Despite being** really tired, I could not sleep a moment.\n\n' +
      '**g.**\n' +
      '  - **i.** **Although** she has a very good accent in English, she failed the interview of a newsreader.\n' +
      '  - **ii.** She failed the interview of a newsreader **in spite of having** a very good accent in English.\n\n' +
      '**h.**\n' +
      '  - **i.** **Even though** Lhasa has extremely cold weather in winter, millions of tourists go there in January.\n' +
      '  - **ii.** **Despite having** extremely cold weather in winter, millions of tourists go to Lhasa in January.\n\n' +
      '**i.**\n' +
      '  - **i.** **Although** he was badly injured in the first round of the boxing match, he was victorious in the third round.\n' +
      '  - **ii.** **Despite being** badly injured in the first round of the boxing match, he was victorious in the third round.',
    status: 'verified',
    sourceReferences: [
      {
        name: 'CDC Compulsory English Textbook — Unit: Education',
        url: 'https://www.collegenp.com/uploads/pdf/2020/09/neb-grade-11-compulsory-english-book.pdf',
        license: 'public_curriculum',
        retrievedAt: '2026-10-24',
      },
    ],
  },
  {
    id: 'q-g11-eng-u05-l01-gram-02',
    chapterId: 'g11-eng-u05-l01',
    subjectId: 'g11-eng',
    grade: '11',
    unitNumber: 5,
    unitTitle: 'Education',
    lessonNumber: 1,
    lessonTitle: 'A Story of My Childhood',
    sectionName: 'Grammar',
    exerciseNumber: 'B',
    exerciseId: 'ex_gram_b',
    topicTitle: 'Syntactic Sentence Completion with Concessive Clauses',
    questionNumber: '2',
    type: 'grammar',
    questionText:
      'Complete each of the following sentences in a grammatically and contextually appropriate way:\n' +
      'a. He passed the exam although ……\n' +
      'b. She climbed the mountain in spite of ……\n' +
      'c. He did not give any alms to the beggars even though ……\n' +
      'd. In spite of his poor eyesight, ……\n' +
      'e. She is very shy though ……\n' +
      'f. He failed to pass the driving test in spite of ……\n' +
      'g. He refused to eat anything despite ……\n' +
      'h. He could not score good grades in the SEE exams in spite of ……\n' +
      'i. She accepted the job although ……\n' +
      'j. Even though we had planned everything carefully, ……',
    marks: 10,
    difficulty: 'easy',
    curriculumRef: 'Grade 11 Compulsory English Textbook, Unit: Education, Grammar, Exercise 2',
    givenData: ['10 sentence stems requiring logical and grammatical completion of concession/contrast clauses'],
    toCalculateOrProve: 'Provide natural, coherent clausal completions adhering to connective syntax',
    intermediateSteps: [
      'Ensure "although/though/even though" stems receive full subject + finite verb clauses.',
      'Ensure "despite/in spite of" stems receive noun phrases or gerunds.',
    ],
    finalAnswer:
      'a. He passed the exam although **he hadn\'t studied much**.\n' +
      'b. She climbed the mountain in spite of **her fear of heights**.\n' +
      'c. He did not give any alms to the beggars even though **he had a lot of money**.\n' +
      'd. In spite of his poor eyesight, **he became a renowned surgeon and scholar**.\n' +
      'e. She is very shy though **she is very warm and sociable among close friends**.\n' +
      'f. He failed to pass the driving test in spite of **his ten repeated attempts**.\n' +
      'g. He refused to eat anything despite **being extremely hungry**.\n' +
      'h. He could not score good grades in the SEE exams in spite of **being a brilliant and hardworking student**.\n' +
      'i. She accepted the job although **the starting salary was rather low**.\n' +
      'j. Even though we had planned everything carefully, **the farewell party ended in unexpected disarray**.',
    status: 'verified',
    sourceReferences: [
      {
        name: 'CDC Compulsory English Textbook — Unit: Education',
        url: 'https://www.collegenp.com/uploads/pdf/2020/09/neb-grade-11-compulsory-english-book.pdf',
        license: 'public_curriculum',
        retrievedAt: '2026-10-24',
      },
    ],
  },
];
