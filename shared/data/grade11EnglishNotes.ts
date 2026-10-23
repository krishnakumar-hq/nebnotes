import { ChapterNote } from '../types';

export const GRADE11_ENGLISH_NOTES: ChapterNote[] = [
  {
    id: 'note-g11-eng-u01-l01',
    chapterId: 'g11-eng-u01-l01',
    subjectId: 'g11-eng',
    grade: '11',
    title: 'Unit 1: Education and Humanity — Lesson 1: Education First',
    summary:
      'Malala Yousafzai’s historic speech at the United Nations Youth Assembly on July 12, 2013 (Malala Day). She addresses global leaders, civil society, and youths worldwide, advocating for free, compulsory, and universal primary and secondary education for every boy and girl, with particular emphasis on gender equality, eradication of poverty, and the philosophy of nonviolence inspired by Mahatma Gandhi, Bacha Khan, and Martin Luther King Jr.',
    introduction:
      'On October 9, 2012, Malala Yousafzai was shot in the head by the Taliban in Pakistan’s Swat Valley for championing girls’ education. Surviving the assassination attempt, she delivered this impassioned address on her 16th birthday before hundreds of young leaders at the UN. The speech serves as the opening text for Grade 11 Compulsory English in Nepal under the thematic unit "Education and Humanity."',
    sections: [
      {
        heading: '1. Central Themes and Key Arguments',
        content: `
- **The Transformative Power of Education:** Education is not merely a privilege; it is the fundamental weapon capable of eliminating extremism, poverty, disease, and injustice. As Malala famously declares: *"One child, one teacher, one pen and one book can change the world."*
- **Nonviolence and Compassion:** Malala explicitly rejects personal vengeance, stating she holds no hatred toward the Taliban fighter who shot her. She credits Mahatma Gandhi, Bacha Khan, Jesus Christ, and the Prophet Muhammad for imparting the philosophy of forgiveness and compassion.
- **The Extremists’ Fear of Literacy:** Extremists are afraid of books and pens because knowledge destroys dogmatic control. They are especially terrified of educated women, whose enlightenment threatens oppressive patriarchal dominance.
- **Global Responsibility of Governments:** Malala calls upon world governments to reallocate excessive military and weapon expenditures toward educational infrastructure, teacher training, and child protection frameworks.
        `,
        callout: {
          type: 'info',
          title: 'Core Quotation for NEB Exam',
          text: '"The pen is mightier than the sword. Extremists are afraid of books and pens. The power of education frightens them. They are afraid of women. The power of the voice of women frightens them."',
        },
      },
      {
        heading: '2. Vocabulary & Word Formation (Ways with Words)',
        content: `
- **Envoy:** A messenger or representative, especially one on a diplomatic mission.
- **Dignity:** The state or quality of being worthy of honor, respect, or high esteem.
- **Compassion:** Sympathetic pity and profound concern for the sufferings or misfortunes of others.
- **Extremist:** A person who advocates or resorts to measures beyond the norm, especially in politics or religion.
- **Prejudice:** An unreasonable, preconceived judgment or hostile opinion directed against a group.
- **Antonyms to Remember:**
  - *Honour* $\\leftrightarrow$ *Disgrace*
  - *Innocent* $\\leftrightarrow$ *Guilty*
  - *Brutality* $\\leftrightarrow$ *Kindness*
  - *Forgiveness* $\\leftrightarrow$ *Punishment*
  - *Illiteracy* $\\leftrightarrow$ *Literacy*
        `,
      },
      {
        heading: '3. Grammar Highlights: Word Classes (Parts of Speech)',
        content: `
The NEB specification grid assesses identification of word classes in contextual sentences:
1. **Determiners / Articles:** *the, a, an, this, that, every, each*
2. **Nouns:** Names of persons, places, things, or abstract concepts (*humanity, education, government*)
3. **Pronouns:** Words replacing nouns (*who, which, he, she, they, someone*)
4. **Verbs:** Action or state-of-being words (*wearing, provide, has, decided*)
5. **Adjectives:** Words describing or qualifying nouns (*round, free, lazy*)
6. **Adverbs:** Words modifying verbs, adjectives, or other adverbs (*hard, very, never, rapidly*)
7. **Prepositions:** Words showing spatial, temporal, or logical relations (*to, in, of, on, at*)
8. **Conjunctions:** Joining words (*but, and, because, although*)
9. **Interjections:** Expressive exclamations (*Alas, Oh, Hurrah*)
        `,
      },
    ],
    definitions: [
      {
        term: 'Tautology (Rhetorical/Logical)',
        definition: 'In rhetoric, repeating the same idea in different words; in logic, a proposition that is true in every possible interpretation.',
      },
      {
        term: 'Malala Day',
        definition: 'July 12, designated by UN Secretary-General Ban Ki-moon to honor Malala Yousafzai and support the UN Global Education First Initiative (GEFI).',
      },
      {
        term: 'Nonviolence (Ahimsa)',
        definition: 'The personal practice of not causing harm to others under any conditions, championed by Mahatma Gandhi and Nelson Mandela.',
      },
    ],
    formulas: [
      {
        name: 'Word Class Functional Rule',
        latex: '\\text{Word Class} = f(\\text{Syntactic Function in Sentence})',
        explanation: 'The grammatical category of an English word is determined strictly by its syntactic position and role in the sentence, not merely by dictionary appearance.',
      },
    ],
    stepByStepExamples: [
      {
        problemStatement: 'Identify the word class of the underlined word: "Hari works very hard all the time."',
        given: ['Sentence: Hari works very hard all the time', 'Target word: hard'],
        toFind: 'Word class of "hard"',
        formulaUsed: 'Adverb modifies verb (works) answering "how?"',
        solutionSteps: [
          'Step 1: Identify the main verb in the sentence: "works".',
          'Step 2: Ask the question: "How does Hari work?" The word "hard" answers this question.',
          'Step 3: Words modifying verbs indicating manner or degree are Adverbs.',
        ],
        finalAnswer: 'hard is an Adverb (Adverb of Manner).',
        tips: 'Do not confuse the adverb "hard" with the adjective "hard" (e.g., "a hard test"). Context determines the class.',
      },
    ],
    quickRevisionPoints: [
      'Malala Day is celebrated on July 12.',
      'Key slogan: "One child, one teacher, one book and one pen can change the world."',
      'Nonviolence was learnt from Gandhi, Bacha Khan, and Mother Teresa.',
      'Word classes must always be determined by sentence context.',
    ],
    commonMistakesToAvoid: [
      {
        mistake: 'Assuming a word always belongs to one fixed word class regardless of context.',
        correction: 'Analyze its syntactic role: "round" can be an adjective ("round table"), a noun ("the first round"), a preposition ("round the bend"), or a verb ("round off the figure").',
        why: 'English is functionally polysemous; position determines grammatical category.',
      },
    ],
    keyGlossary: [
      { term: 'Envoy', definition: 'A diplomatic representative sent on an official mission.' },
      { term: 'Dignity', definition: 'The state or quality of being worthy of honor or respect.' },
      { term: 'Extremist', definition: 'A person holding radical, uncompromising views.' },
      { term: 'Compassion', definition: 'Sympathetic concern for the distress of others.' },
    ],
    sourceReferences: [
      {
        name: 'CDC Compulsory English Grade 11 Textbook',
        url: 'https://www.collegenp.com/uploads/pdf/2020/09/neb-grade-11-compulsory-english-book.pdf',
        license: 'public_curriculum',
        retrievedAt: '2026-10-23',
      },
    ],
    status: 'verified',
    version: 1,
    author: 'NEB English Subject Specialist',
    lastUpdated: '2026-10-23',
    readTimeMinutes: 15,
  },
  {
    id: 'note-g11-eng-u02-l01',
    chapterId: 'g11-eng-u02-l01',
    subjectId: 'g11-eng',
    grade: '11',
    title: 'Unit 2: Communication — Lesson 1: Freewriting',
    summary:
      'Peter Elbow’s landmark pedagogical essay "Freewriting" explores how compulsive self-editing and anxiety inhibit natural fluency and expression. He proposes freewriting as an uninhibited, non-evaluative practice where writers record continuous thought for 10–15 minutes without pausing, backspacing, or worrying about grammar, spelling, or coherence.',
    introduction:
      'Peter Elbow (born 1935) is an American educator and pioneer in composition studies, author of "Writing Without Teachers" (1973). This essay demonstrates that the greatest impediment to effective writing is premature mental editing, which strangles creative thought before it can materialize on paper.',
    sections: [
      {
        heading: '1. What is Freewriting and Automatic Writing?',
        content: `
- **Definition:** Freewriting is the practice of writing continuously for a set time (e.g., 10 minutes) without stopping to correct typos, grammar, mechanics, or organization.
- **Automatic Writing:** Elbow compares freewriting to automatic writing because words flow directly from the unconscious or active consciousness onto paper without being filtered through internal censorship.
- **The Core Rule:** *Never stop writing.* If you run out of thoughts or get stuck, you write: *"I don't know what to write, I don't know what to write"* until new ideas trigger.
        `,
        callout: {
          type: 'tip',
          title: 'The Golden Rule of Freewriting',
          text: '"The only requirement is that you never stop. Do not cross out, do not hesitate, do not edit. Just let the flow of words carry you onto the page."',
        },
      },
      {
        heading: '2. The Problem of Premature Editing & Writer’s Block',
        content: `
- **Premature Editing:** Most novice writers attempt to generate ideas and edit them simultaneously. This double burden causes cognitive overload, anxiety, and frustration.
- **Writer’s Block:** Elbow argues that writer’s block is not an absence of ideas, but a paralyzed fear of producing imperfect or erroneous sentences.
- **The Sea Bottle Simile:** Elbow likens freewriting to *"writing something and putting it in a bottle in the sea."* It is not intended for an audience or grading; it exists solely for the writer to explore and loosen their linguistic muscles.
- **Voice in Writing:** Continuous freewriting releases the writer’s authentic "voice"—the natural rhythm, texture, cadence, and force of spoken language that breathes life into dry prose.
        `,
      },
      {
        heading: '3. Grammar Highlights: Position and Order of Adverbs',
        content: `
In English sentence structure, adverb placement depends on the adverb type:
1. **Adverbs of Frequency (always, often, usually, sometimes, seldom, never, hardly ever):**
   - Placed **before** main verbs: *I **often** watch television.* / *They **sometimes** play football.*
   - Placed **after** the verb *be*: *The weather is **always** bad.*
   - Placed **between** auxiliary/modal and main verb: *We are **often** invited.* / *I have **never** understood her.*
2. **Adverbs of Manner & Place/Time (fluently, very much, always to work):**
   - Adverbs of manner modifying a verb phrase cannot split a transitive verb from its direct object:
     - ✗ *He speaks fluently English.* $\\to$ ✓ *He speaks English **fluently**.*
     - ✗ *We enjoyed very much the party.* $\\to$ ✓ *We enjoyed the party **very much**.*
   - Adverb of frequency vs. prepositional phrase:
     - ✗ *Rajan drives always to work.* $\\to$ ✓ *Rajan **always** drives to work.*
        `,
      },
    ],
    definitions: [
      {
        term: 'Writer’s Block',
        definition: 'A temporary psychological inability to begin or continue writing, often rooted in perfectionism or fear of negative evaluation.',
      },
      {
        term: 'Voice in Writing',
        definition: 'The distinctive rhetorical style, tone, and personality of an author conveyed through sentence cadence, diction, and rhythm.',
      },
      {
        term: 'Cognitive Overload',
        definition: 'The mental fatigue caused when attempting to generate creative ideas and correct grammatical form at the exact same moment.',
      },
    ],
    formulas: [
      {
        name: 'Adverb Frequency Rule',
        latex: '\\text{Subject} + \\text{Adverb of Frequency} + \\text{Main Verb} + \\text{Object}',
        explanation: 'Adverbs of indefinite frequency (often, always, never, seldom) precede the main lexical verb.',
      },
    ],
    stepByStepExamples: [
      {
        problemStatement: 'Insert the adverb "often" into: "I watch television."',
        given: ['Base sentence: I watch television', 'Target adverb: often'],
        toFind: 'Correct sentence with adverb inserted',
        formulaUsed: 'Adverb of frequency precedes simple present main verb (watch)',
        solutionSteps: [
          'Step 1: Identify subject (I) and main verb (watch).',
          'Step 2: Place the adverb of frequency directly before the main verb.',
          'Step 3: Combine: "I often watch television."',
        ],
        finalAnswer: 'I often watch television.',
        tips: 'Remember that after the verb "to be", adverbs of frequency come after: e.g. "He is always late."',
      },
    ],
    quickRevisionPoints: [
      'Freewriting requires writing non-stop for 10-15 minutes.',
      'Never edit or backspace during the freewriting session.',
      'Freewriting is like a message in a bottle: private and non-judgmental.',
      'Separates production from editing, resolving writer’s block.',
    ],
    commonMistakesToAvoid: [
      {
        mistake: 'Placing an adverb of manner between a transitive verb and its direct object (e.g. "He speaks fluently English").',
        correction: 'Place the adverb after the direct object: "He speaks English fluently."',
        why: 'In English syntax, the bond between a transitive verb and its direct object is unbroken by manner adverbs.',
      },
    ],
    keyGlossary: [
      { term: 'Freewriting', definition: 'Non-stop unedited writing for a fixed duration to develop fluency.' },
      { term: 'Automatic Writing', definition: 'Writing produced without conscious mental censorship.' },
      { term: 'Writer’s Block', definition: 'Psychological obstruction preventing the generation of new writing.' },
      { term: 'Voice', definition: 'The unique texture, cadence, and energetic presence of an author.' },
    ],
    sourceReferences: [
      {
        name: 'CDC Compulsory English Grade 11 Textbook',
        url: 'https://www.collegenp.com/uploads/pdf/2020/09/neb-grade-11-compulsory-english-book.pdf',
        license: 'public_curriculum',
        retrievedAt: '2026-10-23',
      },
    ],
    status: 'verified',
    version: 1,
    author: 'NEB English Subject Specialist',
    lastUpdated: '2026-10-23',
    readTimeMinutes: 15,
  },
];
