# NEB Notes Nepal

> **Your complete study companion for Nepal's school curriculum.**  
> **Learn Clearly. Practice Smartly. Achieve More.**

**Website:** [https://nebnotes.pages.dev](https://nebnotes.pages.dev)  
**GitHub repository:** `krishnakumar-hq/nebnotes`  
**Primary audience:** Students following Nepal's school curriculum (Grades 6–12) and TU B.Sc. CSIT students.

**Hosting transition:** the application is configured for OpenNext on Cloudflare Workers. The current `nebnotes.pages.dev` address is still the Pages project and remains the rollback site until the Worker is deployed and a production hostname is cut over.

The legacy Pages build command `@cloudflare/next-on-pages` must not be used for this application. See [Cloudflare Workers production cutover](docs/deployment/cloudflare-workers-production-cutover.md) for the supported deployment configuration.

---

## 1. About the Project

**NEB Notes Nepal** is an independent educational technology project designed to make curriculum-based learning clearer, more structured, and easier to access for students in Nepal.

It brings together chapter notes, explanations, solved questions, examination practice, revision resources, and academic information in one digital learning environment.

The project has two educational tracks:

1. **School Education — Grades 6–12:** A curriculum explorer covering basic education, BLE, SEE, and higher secondary subjects and streams.
2. **Bachelor's Education — TU B.Sc. CSIT:** A separate undergraduate learning portal organised by semester, course, and unit.

The platform is delivered through a Next.js website, with an Expo/React Native mobile application being developed as a companion experience. Both projects use shared TypeScript curriculum and educational data where applicable.

NEB Notes Nepal is not intended to be just another collection of downloadable notes. Its larger purpose is to connect the different stages of studying:

- Understanding a topic before memorising it.
- Reading clear, structured explanations.
- Seeing how formulas, theories, and concepts are applied.
- Practising questions with complete solutions.
- Revising important information before examinations.
- Finding reliable curriculum and examination references.
- Identifying which learning materials are available and which still need work.

The long-term objective is to build a dependable, continuously maintained digital study resource for Nepal's learners.

## 2. Our Mission, Vision, and Educational Principles

### Our mission

To make high-quality, understandable, curriculum-aware educational support more accessible to students across Nepal, regardless of where they study or which school-level subject they choose.

We aim to reduce the difficulty students face when they have to search across multiple books, websites, documents, and practice resources to understand a single topic.

### Our vision

To develop NEB Notes Nepal into a structured learning ecosystem that supports students throughout their academic journey:

- Basic education and foundational learning.
- BLE and secondary-level preparation.
- SEE examination preparation.
- Grade 11 and Grade 12 Science, Management, and other available streams.
- Undergraduate learning through TU B.Sc. CSIT.
- Future expansion into additional verified programmes and educational resources.

### Our educational principles

**Understand before memorising.** Notes should explain concepts, terminology, formulas, and reasoning rather than simply provide material to memorise.

**Show the working.** Mathematical, scientific, and accounting problems should contain understandable steps, not just final answers.

**Connect study with examinations.** Practice resources should help students understand question types, marks, expected answer structure, and examination requirements.

**Use evidence, not unsupported claims.** Curriculum structures, question patterns, important-question selections, and official notices should be connected to identifiable sources.

**Be transparent about coverage.** A subject appearing in the curriculum directory does not mean every chapter has complete notes, questions, or verified solutions. The Admin CMS includes a live, status-aware Coverage & Completeness dashboard for school and CSIT resources; its rules and source map are documented in [Verified Content Coverage](docs/academic-content/verified-content-coverage.md). Historical manual totals in CONTENT_COVERAGE.md are not live coverage figures.

**Respect educational ownership.** Educational explanations and practice material should be independently prepared. Copyrighted textbooks and commercial guidebooks must not be reproduced as if they were original project content.

**Improve continuously.** Incorrect, incomplete, outdated, or unclear material should be identified and corrected.

## 3. Who Is NEB Notes Nepal For?

| Learner | How the platform helps |
|---|---|
| Grades 6–8 students | Build foundational understanding and revise basic-level subjects. |
| Grade 9 students | Study secondary-level concepts and prepare for progression to SEE-level learning. |
| Grade 10 students | Revise SEE subjects, practise questions, and use examination-oriented resources. |
| Grade 11 Science students | Study Physics, Chemistry, Mathematics, Biology, Computer Science, and available compulsory subjects. |
| Grade 12 Science students | Revise higher-secondary concepts, solve problems, and practise board-style questions. |
| Grade 11–12 Management students | Study Accounting, Economics, Business Studies, Business Mathematics, and available compulsory subjects. |
| Humanities, Education, and Law students | Explore the curriculum and subject structures represented in the platform. |
| TU B.Sc. CSIT students | Navigate the eight-semester course structure and access available course and unit resources. |

The curriculum directory is broader than the material currently published. Resource availability varies by grade, subject, chapter, course, and unit.

## 4. Educational Coverage

### A. School Education — Grades 6–12

The school learning structure is organised as:

**Grade → Stream (where applicable) → Subject → Chapter or Lesson → Learning Resources**

The curriculum data includes the following levels:

- Grade 6, Grade 7, and Grade 8 — Basic Education, including BLE-related learning.
- Grade 9 and Grade 10 — Secondary Education, including SEE-related learning.
- Grade 11 and Grade 12 — Higher Secondary Education.

### B. Grade 11 and Grade 12 streams

The curriculum data includes subject structures for the following areas, with resource coverage varying between subjects.

**Science**

- Physics
- Chemistry
- Mathematics
- Biology
- Computer Science
- English
- Nepali
- Other applicable compulsory subjects

**Management**

- Principles of Accounting
- Economics
- Business Studies
- Business Mathematics
- English
- Nepali
- Other applicable compulsory subjects

**Other available curriculum areas**

The repository also contains curriculum structures for selected Humanities, Education, and Law subjects. Their presence in the curriculum data must not be interpreted as proof that every subject has complete published lessons and solutions.

### C. Bachelor's Education — TU B.Sc. CSIT

The Bachelor's portal is a separate part of the platform. It provides a programme, semester, course, and unit-based structure for Tribhuvan University's B.Sc. Computer Science and Information Technology programme.

The current repository contains **66 CSIT course records across eight semesters**:

| Academic year | Semesters |
|---|---|
| First Year | Semester 1 and Semester 2 |
| Second Year | Semester 3 and Semester 4 |
| Third Year | Semester 5 and Semester 6 |
| Fourth Year | Semester 7 and Semester 8 |

The course catalogue represents curriculum structure and course metadata. It does not mean that complete notes, practicals, textbook solutions, or examination resources are already available for all 66 courses.

The Bachelor's data includes course codes, credit hours, marks information, course objectives, unit titles, topics, and curriculum references. Additional learning resources are published separately.

The CSIT curriculum source should be checked against the applicable TU curriculum edition. The Central Department of Computer Science and Information Technology lists the B.Sc. CSIT new course (2079) among its official downloads:

[Official TU CDCSIT Downloads](https://cdcsit.tu.edu.np/downloads)

---

## 5. Main Student Features and Their Uses

### A. Curriculum Explorer and Subject Directory

**Purpose:** Help students find their actual grade, stream, subject, and chapter without searching through unrelated resources.

Students can start from the grade directory, select a subject, and navigate through its available chapters or lessons.

The curriculum structure helps organise resources consistently and makes it easier to identify missing learning materials.

**Student benefit:** A clear route from the student's academic level to the relevant learning material.

### B. Chapter Notes and Learning Materials

**Purpose:** Explain syllabus topics in a structured, readable, and examination-aware format.

Depending on the subject and the published resource, notes may include:

- Chapter introductions and learning objectives.
- Definitions and important terminology.
- Detailed conceptual explanations.
- English and Nepali terminology where provided.
- Headings, subheadings, and organised sections.
- Mathematical equations and scientific formulas.
- Derivations and proofs.
- Worked examples and solved numericals.
- Tables, diagrams, and illustrations.
- Quick revision points.
- Important concepts and summaries.
- Common mistakes and their corrections.
- References to relevant curriculum or source material.

Mathematics and science material can use LaTeX-style mathematical notation rendered through KaTeX.

For numerical problems, the intended presentation is to show the given information, required quantity, relevant formula, substitution, intermediate calculations, final answer, and units where appropriate.

**Student benefit:** Students can learn a topic in sequence instead of relying only on scattered answers.

### C. Questions and Solutions

**Purpose:** Help students practise different examination and textbook question formats.

The educational data models support question types such as:

- Very Short Answer (VSA).
- Short Answer (SA).
- Long Answer (LA).
- Conceptual questions.
- Numerical problems.
- Derivations and proofs.
- Definitions.
- Diagram-based questions.
- Multiple Choice Questions (MCQs).

Solutions are intended to explain the reasoning behind an answer.

For example, a Physics numerical should show the relevant law, given quantities, formula, substitution, calculations, and final unit—not simply display a number.

For Mathematics, each solution should show the algebraic or mathematical steps in a logical order.

For Management and Accounting, the answer should use the appropriate subject format, calculations, and accounting presentation.

**Student benefit:** Students can understand how to construct an answer and how to show their working.

### D. Assignments and Assignment Solutions

**Purpose:** Organise assignment questions and their solutions in one place.

The assignment data structure supports:

- Assignment number and title.
- Instructions.
- Total marks.
- Suggested completion time.
- Multiple subquestions.
- Subquestion numbering, such as 1.a and 1.b.
- Marks for individual questions.
- Complete or structured solutions.
- Source references and review status.

Subject-specific presentation can include accounting entries, scientific calculations, mathematical working, and explanatory answers.

Where supported, students can use the PDF export functionality to save or print learning material.

**Student benefit:** Easier assignment revision, better organisation, and access to worked solutions where published.

### E. Important Questions and Examination Revision

**Purpose:** Help students prioritise revision without pretending that an examination prediction is guaranteed.

Important questions can be organised into categories such as:

- High-priority revision.
- Conceptual mastery.
- Examination-style questions.
- Past-paper trends.

The data model supports information such as:

- Question and marks.
- Topic and chapter.
- Importance rating.
- Frequency label.
- Reason for selecting the question.
- Specification-grid or learning-objective basis.
- Solution summary.
- Full answer.
- Key points required for a strong answer.
- Source references and review status.

**Important distinction:** An internally selected important question is not an official guarantee that the question will appear in an examination. An editorial answer rubric must not be described as an official NEB marking scheme unless it is directly supported by an official published document.

**Student benefit:** More organised revision and a clearer understanding of why a question is worth practising.

### F. Model Question Papers and Past Papers

**Purpose:** Give students opportunities to practise examination-style questions and understand paper structure.

The project distinguishes between:

1. **Official sample question papers:** Papers identified as official only when their source has been verified.
2. **Official past examination papers:** Historical papers whose examination year and source are identifiable.
3. **Practice model sets:** Independently prepared practice papers designed for revision.

The model-paper data structure supports:

- Grade and subject.
- Examination type.
- Academic year.
- Full marks.
- Pass marks.
- Time allowed.
- Sections and instructions.
- Question numbering.
- Marks per question.
- Answer hints.
- Full solutions where available.
- Specification-grid notes.
- Official source links where applicable.

**Student benefit:** Students can practise time management, question selection, and answer presentation.

Do not assume that the platform currently contains a complete archive of every NEB, SEE, or BLE question paper.

### G. Practice Quizzes and MCQs

**Purpose:** Strengthen understanding through active recall and immediate practice.

The quiz functionality supports multiple-choice questions, answer selection, scoring, and feedback.

The question data can include:

- Question text.
- Four answer options.
- Correct answer.
- Explanation.
- Grade, subject, and chapter references.

Some learning screens also record question attempts and time taken for analytics.

**Student benefit:** Students can test their understanding instead of only rereading notes.

### H. Flashcards

**Purpose:** Help students remember definitions, formulas, concepts, rules, and important facts.

The flashcard data supports categories such as:

- Formula.
- Definition.
- Rule.
- Concept.

Students can use the flip interaction to test recall before revealing the answer.

**Student benefit:** Short revision sessions and repeated recall of important information.

### I. Formula Sheets and Revision Resources

**Purpose:** Make important information easier to review before examinations.

The study-tools area is intended to bring together concise revision resources, formula references, and checklists.

These tools should support the notes and solutions rather than replace the full explanation of a topic.

### J. AI Question Solver

**Purpose:** Provide structured help when a student needs assistance understanding a question.

The website includes a text-based question solver where students can enter a question and select relevant academic context such as grade, subject, and stream.

The web solver follows two paths:

1. It first attempts to match the question with the project's curated solved-question material.
2. When there is no suitable curated match, it can use the optional server-side Google Gemini integration if `GEMINI_API_KEY` is configured.

The intended response format depends on the subject.

**Physics and Chemistry**

- Relevant concept, law, or principle.
- Given data.
- Required quantity.
- Formula.
- Substitution and calculations.
- Final answer and units.
- Explanation or examination tip.

**Mathematics**

- Relevant mathematical concept.
- Formula or theorem.
- Step-by-step solution.
- Final result.

**Management and Accounting**

- Subject-appropriate explanation.
- Relevant calculation or accounting format.
- Structured final answer.

The solver also includes a mechanism for reporting an answer that appears incorrect or incomplete.

**Important limitations:**

- The current website solver is a typed-question interface. Do not assume that document or image upload is supported.
- Curated matches can be returned without generative AI.
- Generative answers require the server-side Gemini API key.
- If the key is unavailable, unmatched questions cannot be treated as fully AI-powered responses.
- AI-generated answers may contain errors. Students should cross-check important answers with textbooks, teachers, and authoritative sources.
- The mobile solver currently uses a separate deterministic solution function. It should not be represented as identical to the website's Gemini-backed solver.

### K. Notices and Educational Announcements

**Purpose:** Give students one place to find important educational information maintained by the project.

The notice data structure supports categories such as:

- Platform announcements.
- NEB notices.
- SEE notices.
- Examination updates.
- Scholarship notices.
- Important educational announcements.
- General student notices.

Each notice can contain a title, summary, details, publication dates in Bikram Sambat and Gregorian formats, source, source link, attachment link, and status.

**Student benefit:** Easier access to educational announcements and relevant official references.

**Important limitation:** The notices section is based on project-maintained data. It should not be described as a live, automatic feed from NEB or other government websites.

Students should always verify deadlines, examination notices, and official instructions on the originating government website.

### L. Results Information and Official Portals

**Purpose:** Help students understand where and how official examination results are published.

The results section can provide:

- Examination category.
- Academic year.
- Publication status or scheduled window.
- Relevant official result portals.
- General instructions.
- Available SMS or result-access guidance.
- Rechecking or retotaling information where verified.
- Grading-system explanations.

**Important limitation:** NEB Notes Nepal is not the official result publication system. It does not independently retrieve or verify an individual student's marksheet using their symbol number.

The final result must be checked through the official portal or service announced by the responsible authority.

### M. Academic Calendar

**Purpose:** Help students understand important academic dates and public holidays.

Calendar events can include:

- Board examination periods.
- Academic deadlines.
- Results-related dates.
- Public holidays.
- School events.
- Relevant examination schedules.

Calendar records support both Bikram Sambat (B.S.) and Anno Domini (A.D.) dates.

Events can also include:

- Applicable grade.
- Geographic or community scope.
- Event status.
- Official source.
- Verification date.
- Description.

The calendar uses government and official educational references where available. Public holidays and examination schedules can change, so they must be checked again when new official notices are issued.

### N. Search and Navigation

**Purpose:** Reduce the effort required to find a relevant learning resource.

The website includes reusable navigation and search components intended to help students move between grades, subjects, notes, questions, and other sections.

A well-maintained search index should include meaningful subject, chapter, and resource information so that students can find material using familiar terms.

### O. Student Accounts, Profile, and Dashboard

**Purpose:** Provide an account-based area for student-related features.

The website contains registration, login, verification, profile, and dashboard areas.

The web authentication code uses Firebase Authentication. The profile system also uses Firebase-related services for account information and profile data.

The educational platform includes features and data models for:

- Student profile information.
- Study activity.
- Study streaks.
- Saved learning resources.
- Chapter progress.
- Recent learning activity.
- Student analytics.

**Important storage distinction:**

- Web bookmarks and chapter progress currently use browser `localStorage`; they are not automatically synchronised across browsers and devices.
- Study streak/profile information is handled separately through the Firebase account-related code.
- Cloud learning analytics are handled by the Cloudflare D1 analytics implementation.

These are separate storage mechanisms. A student's locally saved bookmark should not be described as a cloud-synchronised bookmark unless that feature is implemented and verified.

### P. Community, Contact, and Feedback

**Purpose:** Give students a way to reach the project and report issues with learning content.

The website contains Community and Contact areas, along with feedback/reporting interfaces for educational material.

These are intended to support:

- Reporting incorrect answers.
- Identifying missing explanations.
- Suggesting improvements.
- Contacting the project.
- Supporting content quality improvement.

The implementation and delivery method of each feedback form should be checked before promising that every submitted report is automatically delivered to a central editorial inbox.

---

## 6. The Content Quality and Verification System

Educational accuracy is one of the most important responsibilities of NEB Notes Nepal.

A large quantity of content is not useful if the explanations are inaccurate, the syllabus is outdated, or the question structure is misleading.

### A. Curriculum source policy

Curriculum structures and examination references should be checked against the relevant official material, including:

- Curriculum Development Centre (CDC).
- National Examinations Board (NEB).
- Tribhuvan University and the Central Department of Computer Science and Information Technology for B.Sc. CSIT.
- Other government bodies responsible for official notices, public holidays, and examination information.

A reference to an official website is not enough on its own. Editors should identify the exact document, edition, year, or applicable specification whenever possible.

### B. Content provenance

The project data supports source references containing information such as:

- Source name.
- Source URL.
- Publisher.
- Retrieval date.
- Licence or permission category.
- Additional notes.

The source categories include:

- `public_curriculum`
- `open_educational`
- `permission_granted`
- `citation_only`

These categories help maintain a distinction between public curriculum references, openly licensed resources, authorised materials, and sources that may only be cited.

### C. Editorial review statuses

The school content model supports the following statuses:

| Status | Meaning |
|---|---|
| `draft` | Content is being prepared and is not ready for publication. |
| `needs_review` | Content requires editorial or subject review. |
| `verified` | Content has passed the applicable verification process. |
| `published` | Content is approved for publication through the relevant content system. |
| `rejected` | Content has been rejected during review. |
| `needs_correction` | Content requires correction before it can be approved. |

Bachelor's resources currently use their own related status model: `draft`, `needs_review`, `verified`, and `published`.

A status label should reflect a real editorial action. It must not be assigned merely because a document exists or has been uploaded.

### D. Subject-specific accuracy checks

**Mathematics**

- Verify formulas and notation.
- Check every algebraic transformation.
- Validate final results.
- Use consistent mathematical symbols.
- Keep each solution logically ordered.
- Check that diagrams and tables support the question.

**Physics**

- Check the underlying physical law.
- Verify the formula and assumptions.
- Check SI units and conversions.
- Validate numerical substitutions.
- Confirm that the final answer is physically meaningful.

**Chemistry**

- Check chemical formulae and equations.
- Balance reactions where required.
- Verify units, conditions, and calculations.
- Check structures, diagrams, and terminology.

**Biology**

- Check scientific terminology.
- Validate biological processes and diagrams.
- Ensure that definitions and classifications are accurate.

**Computer Science**

- Check algorithms and programming logic.
- Verify syntax where a language is specified.
- Distinguish source code from sample output.
- Test examples when practical.
- Ensure that diagrams, tables, and truth tables are logically correct.

**Management and Accounting**

- Verify accounting treatment and calculations.
- Check journal-entry format and debit/credit logic.
- Keep assumptions and working notes visible.
- Check that numerical totals agree.

### E. Avoiding misleading examination claims

NEB Notes Nepal must not:

- Claim that an internally written practice paper is an official NEB paper.
- Claim that a question is guaranteed to appear in an examination.
- Present editorial suggestions as an official marking scheme.
- Claim full syllabus coverage when only the chapter structure exists.
- Show a resource as verified without a real review.
- Present an old examination schedule as current.

---

## 7. Curriculum and Official Reference Links

The following websites are important sources for maintaining the educational content.

| Organisation | Purpose | Official reference |
|---|---|---|
| Curriculum Development Centre | Curriculum, textbooks, guidelines, and educational publications | [moecdc.gov.np](https://moecdc.gov.np/) |
| CDC Curriculum Catalogue | Published curriculum documents | [CDC Curriculum](https://moecdc.gov.np/category/course--g-/) |
| CDC Guidelines | Curriculum frameworks and educational guidelines | [CDC Guidelines](https://www.moecdc.gov.np/category/77/) |
| National Examinations Board | Examination notices, results, model questions, and assessment documents | [neb.gov.np](https://neb.gov.np/) |
| NEB Model Questions | Official model-question access point | [NEB Model Questions](https://neb.gov.np/model-questions) |
| TU Central Department of CSIT | B.Sc. CSIT curriculum and official downloads | [cdcsit.tu.edu.np/downloads](https://cdcsit.tu.edu.np/downloads) |
| TU Institute of Science and Technology | University-level information and downloads | [iost.tu.edu.np](https://www.iost.tu.edu.np/) |
| Ministry of Home Affairs | Government and public holiday notices | [moha.gov.np](https://moha.gov.np/) |
| Nepal Panchanga Nirnayak Bikas Samiti | Calendar and Panchanga references | [npns.gov.np](https://npns.gov.np/) |

Official curricula and examination frameworks can be revised. For example, CDC's publication catalogue includes updated curriculum documents, while NEB publishes separate assessment frameworks for BLE, SEE, and Grade 12.

For that reason, the applicable curriculum version and verification date must be recorded when maintaining the platform.

---

## 8. Honest Content Coverage

NEB Notes Nepal aims to show what is actually available rather than presenting a misleading picture of completeness.

There are three different things that must not be confused:

1. **Curriculum coverage:** A grade, subject, chapter, course, or unit exists in the curriculum directory.
2. **Resource availability:** Learning material, solutions, or practice questions exist for that item.
3. **Verified publication:** The resource has passed the required review and is approved for student use.

A chapter appearing in the curriculum directory does not automatically satisfy the other two conditions.

### Coverage dashboard

The repository contains a content-coverage calculation and a coverage matrix component.

The intended purpose is to show information such as:

- Total chapters in a subject.
- Chapters with notes.
- Chapters with solved questions.
- Chapters with assignments.
- Chapters with important questions.
- Number of questions.
- Source-reference counts.
- Pending review counts.
- Missing chapters or content still needed.

### Current accuracy limitation

The coverage calculation needs further correction before its percentages can be treated as final verified-publication metrics.

In the current implementation, some resource counts include records from different review statuses, while the missing-chapter calculation checks for verified notes. The `lastUpdated` date is also hard-coded.

Therefore, the current percentage should not be advertised as a fully dynamic, status-aware measure of verified content.

The required improvement is to make the calculation status-aware, use genuine update timestamps, define exactly what counts as complete, and calculate verification only from resources that satisfy the relevant quality checks.

**The project's principle is simple: report the real state of educational content, including missing work.**

---

## 9. Website Architecture

The website is the primary student-facing learning platform.

### Main student-facing routes

| Route | Purpose |
|---|---|
| `/` | Homepage and entry point to the learning platform. |
| `/grades` | Grade directory. |
| `/grades/[grade]` | Grade-specific learning area. |
| `/subjects` | Subject and curriculum discovery. |
| `/solutions` | Questions and solution directory. |
| `/assignments` | Assignment resources and solutions. |
| `/important-questions` | Examination-focused revision questions. |
| `/model-papers` | Model papers and practice sets. |
| `/study-tools` | Quizzes, flashcards, and revision tools. |
| `/ai-solver` | Text-based question-solving interface. |
| `/bachelors` | Bachelor's programme directory. |
| `/notices` | Educational announcements. |
| `/results` | Examination-result information and official links. |
| `/calendar` | Academic dates and public holidays. |
| `/community` | Student community area. |
| `/contact` | Contact NEB Notes Nepal, official social accounts and student feedback form. |
| `/contribute-notes` | Dedicated notes and learning-material contribution instructions. |
| `/profile` | Student profile. |
| `/dashboard` | Student learning dashboard. |
| `/about` | Project mission and educational policy. |
| `/privacy` | Privacy information. |

Authentication routes include login, registration, email verification, password reset, and profile completion.

### Administrative routes

The repository contains separate administrative and developer areas.

- `/admin` — administrative content and governance area.
- `/admin/login` — administrator login.
- `/developer` — developer-facing technical area.
- `/developer/login` — developer login.

These are not ordinary student destinations. Access must be controlled through server-side authentication and permission checks. Hiding a link or button is not a substitute for backend authorisation.

---

## 10. Repository Structure

The following is a practical overview of the current repository structure. It focuses on the main application and maintenance areas rather than listing every individual lesson file.

```text
EduAPP/
│
├── web/
│   ├── app/
│   │   ├── about/
│   │   ├── admin/
│   │   ├── ai-solver/
│   │   ├── api/
│   │   │   ├── admin/
│   │   │   ├── analytics/
│   │   │   ├── auth/
│   │   │   ├── bachelors/
│   │   │   ├── contact/
│   │   │   ├── developer/
│   │   │   ├── proxy-pdf/
│   │   │   ├── search/
│   │   │   └── solver/
│   │   ├── assignments/
│   │   ├── auth/
│   │   ├── bachelors/
│   │   ├── calendar/
│   │   ├── community/
│   │   ├── contact/
│   │   ├── dashboard/
│   │   ├── developer/
│   │   ├── grades/
│   │   ├── important-questions/
│   │   ├── model-papers/
│   │   ├── notices/
│   │   ├── profile/
│   │   ├── questions/
│   │   ├── results/
│   │   ├── solutions/
│   │   ├── study-tools/
│   │   └── subjects/
│   │
│   ├── components/          # Reusable website interface components
│   ├── lib/                  # Firebase, authentication, analytics,
│   │                         # data access, search, PDF and solver logic
│   ├── public/               # Public images and static assets
│   └── wrangler.toml         # Cloudflare Pages and D1 configuration
│
├── mobile/
│   ├── src/
│   │   ├── app/              # Expo Router routes
│   │   ├── components/       # Reusable mobile components
│   │   ├── lib/              # Mobile service integrations
│   │   ├── screens/          # Mobile screens
│   │   ├── store.ts          # Mobile data/state container
│   │   └── theme.ts          # Mobile design tokens
│   ├── App.tsx
│   └── app.json
│
├── shared/
│   ├── types.ts              # School and shared content models
│   ├── types/
│   │   └── bachelors.ts      # Bachelor's curriculum and resource models
│   └── data/
│       ├── curriculum.ts
│       ├── notes.ts
│       ├── questions.ts
│       ├── assignments.ts
│       ├── importantQuestions.ts
│       ├── modelPapers.ts
│       ├── flashcards.ts
│       ├── notices.ts
│       ├── results.ts
│       ├── academicCalendar.ts
│       └── bachelors/
│
├── scripts/
│   ├── nebnotes_unified_content_editor.py
│   ├── nebnotes_content_editor.py
│   ├── nebnotes_school_notes_editor.py
│   ├── Launch_NEbNotes_Unified_Editor.bat
│   ├── CONTENT_EDITOR_GUIDE.md
│   ├── verification scripts
│   └── content and curriculum audit scripts
│
├── docs/
│   ├── MATHEMATICS_CONTENT_STANDARD.md
│   └── calendar-sources.md
│
├── migrations/               # Cloudflare D1 SQL migrations
├── firestore.rules           # Firestore security rules
├── storage.rules             # Firebase Storage security rules
├── supabase/                 # Retained Supabase SQL migrations
├── package.json
├── package-lock.json
├── .node-version
└── README.md
```

### Why the `shared/` directory matters

The `shared/` directory contains the central TypeScript models and much of the educational curriculum data.

This reduces the need to maintain entirely separate copies of school curriculum information for the web and mobile code.

It also gives the project a common structure for grades, subjects, chapters, questions, assignments, model papers, and Bachelor's resources.

However, the shared data layer does not automatically mean that every feature is implemented identically on both platforms. The web and mobile applications still have separate interfaces, service integrations, and state-management code.

---

## 11. Technology Stack and System Architecture

### A. Website

| Technology | Role |
|---|---|
| Next.js 14 | Web framework and App Router. |
| React 18 | User-interface components. |
| TypeScript | Type-safe application and content models. |
| Tailwind CSS | Website styling and responsive layouts. |
| KaTeX | Mathematical expression rendering. |
| jsPDF | PDF generation and export functionality. |
| Lucide React | Interface icons. |
| Framer Motion | Selected interface animations. |
| Canvas Confetti | Quiz-completion feedback. |

### B. Mobile application

| Technology | Role |
|---|---|
| Expo SDK 51 | React Native application framework. |
| React Native 0.74 | Native mobile interface. |
| TypeScript | Mobile application and data types. |
| Expo Router | Mobile route structure. |
| React Navigation | Tab and screen navigation. |
| Firebase JavaScript SDK 13.1.0 | Shared Firebase Authentication project and Firestore student profiles. |
| AsyncStorage 1.23.1 | Firebase React Native Auth persistence adapter. |
| Expo SQLite 14.0.6 (`expo-sqlite/legacy`) | Versioned local bookmark and learning-progress database. |
| Expo AuthSession / WebBrowser | Optional Google OAuth flow when platform client IDs are configured. |
| Expo SecureStore | Available for future small secrets; Firebase Auth manages session persistence through its supported adapter. |

The mobile application has its own screens, components, and theme. Its current state and authentication limitations are explained in the Mobile Application section below.

### C. Website authentication and user data

The current website authentication code uses **Firebase Authentication**.

The repository also contains Firebase integrations for:

- Firestore.
- Firebase Storage.
- User profile data.
- Profile-image handling.
- Server-side Firebase token verification.

The repository includes `firestore.rules` and `storage.rules` for access control.

Firebase is the primary authentication integration represented by the current web authentication implementation.

### D. Cloudflare hosting

The current production deployment remains on Cloudflare Pages. The security modernization branch migrates the build target to a Cloudflare Worker using the OpenNext adapter; production routing will change only after a separate verified preview and rollout.

The Worker target uses:

- `@opennextjs/cloudflare` and Wrangler 4.
- Cloudflare Workers Static Assets.
- Cloudflare D1 for learning analytics, managed media and shared rate-limit functionality.

### E. Cloudflare D1 analytics

The project includes a Cloudflare D1 database integration using the `ANALYTICS_DB` binding.

The analytics code is designed to record learning activity such as:

- Learning events.
- Page and resource activity.
- Subject and lesson context.
- Quiz activity.
- MCQ attempts.
- Correct and incorrect answer information where available.
- Time taken for question attempts.
- Student learning streak calculations.
- Administrative analytics.

Authenticated student analytics use a pseudonymous student identifier derived from a verified Firebase identity and a server-side secret.

The intention is to avoid storing raw Firebase UIDs, email addresses, or names as the student key in analytics tables.

The SQL migration files for this system are located in the root `migrations/` directory.

### F. Google Gemini integration

The website's generative solver can connect to Google's Gemini API through a server-side `GEMINI_API_KEY`.

The key must remain on the server or in the appropriate encrypted hosting secret configuration. It must never be exposed in a public client-side bundle or committed to the repository.

The curated question database remains useful even when generative AI is not configured.

### G. Supabase: retained web integration and migration files

The repository retains Supabase dependencies, web integration code, and PostgreSQL migration files from earlier work. They are not used as the mobile student identity provider.

The website and Android application use the existing Firebase project for student authentication and the users/{uid} Firestore profile. Mobile bookmarks and completion records use local SQLite storage; they are not stored in Supabase or D1 analytics.

---

## 12. Mobile Application: P4.1 Authentication and Local Learning State

The repository includes an Expo / React Native application with the existing Android package identity:

**com.nebnotes.nepal**

P4.1 keeps the existing Expo SDK 51 and React Native 0.74.5 application and connects it to the same Firebase identity and student profile used by the website.

### Authentication and profile

- Email/password registration and login use the existing Firebase Authentication project.
- Firebase Auth persistence is initialized with the React Native AsyncStorage adapter; the app does not manually store passwords or refresh tokens.
- Email verification, resend, password-reset request, logout, session restoration, and Firebase account error handling are implemented.
- Google sign-in is shown only when an Android, iOS, or web OAuth client ID is supplied to the Expo config.
- Student profiles are read from **users/{uid}**. The Firebase UID comes from the active Firebase Auth session, and the mobile app fails closed when the profile UID, role, or accountStatus is not valid.
- Missing legacy profiles are bootstrapped only after the existing **/api/auth/profile-bootstrap** account-status check succeeds.
- School and CSIT profile completion follow separate forms. Existing CSIT **users/{uid}/bachelor_state/default** data is read and preserved. Profile completion updates only `currentSemester` and `updatedAt` when the document exists; saved course, resource and completed-unit lists are retained.

### Local learning storage

- Expo SQLite stores bookmarks, chapter/unit completion, last-opened resources, and curriculum context in a versioned database.
- Guest records and each Firebase UID use separate local ownership partitions.
- Guest-to-account transfer is explicit, deduplicated, transactional, timestamp-preserving, and marked idempotently.
- A failed merge rolls back and leaves guest records intact. Sign-out switches to the guest partition without deleting the signed-out account's records.
- School and CSIT records retain separate academic context.

### Boundaries and remaining limitations

P4.1 does **not** implement cross-device synchronization, protected-content downloads, an offline download manager, or P4.2/P4.3 features. SQLite data is local to one installation; it must not be described as cloud-synced.

Google OAuth remains disabled until valid platform client IDs and redirect configuration are supplied. The repository's existing mobile preview workflow also requires an EAS project ID and an Expo token before it can submit an APK build. An Android JavaScript bundle export is not equivalent to a device-tested APK.

The mobile app continues to allow guest access to public learning materials. Firebase authentication is only required for account-specific profile features and future protected actions.

## 13. Admin Portal, Developer Area, and Content Governance

NEB Notes Nepal contains separate administrative and developer areas.

Their purposes should remain distinct.

### Admin portal

The administration area is intended for authorised operations such as:

- Educational content governance.
- Content review and approval.
- Publication oversight.
- Coverage monitoring.
- Student and learning analytics.
- Administrative management.

The repository contains role-based access-control models and administrative components.

### Developer area

The developer area is for authorised technical and maintenance operations.

It should not automatically provide access to all student information simply because a user has developer-level technical access.

### Server-side permissions

Administrative access must be verified on the server.

A frontend check that hides an administrative button is not sufficient security.

The repository includes:

- Firebase token verification.
- Server-side role and permission checks.
- Firestore and Storage security rules.
- Rate-limit implementation.
- Security and role-based-access verification scripts.
- D1 migrations for staff roles and security audit records.

Every production access rule must still be deployed and verified in the actual hosting and database environments.

---

## 14. Content Authoring and Maintenance

Educational content is stored across structured TypeScript registries, repository-backed JSON, and authenticated Cloudflare D1 content collections. The Windows desktop tool for editorial work is the **NEB Notes Nepal Universal Python Content Studio**.

### Universal Python Content Studio (Windows)

The Studio supports the school curriculum (Grades 6–12), TU B.Sc. CSIT, school MCQs, notes, solved questions, assignments, model papers, notices, results, academic calendar records, and managed media.

**Full run and publishing guide:** [tools/python-studio/README.md](tools/python-studio/README.md)

**Launcher:** `tools/python-studio/RUN_PYTHON_STUDIO.bat`

The Studio was merged into `master` through [PR #66](https://github.com/krishnakumar-hq/nebnotes/pull/66). Sync the `master` branch in the dedicated integration checkout before launching. Keep the separate preservation checkout untouched.

The Studio offers two separate draft paths:
- **Save to Cloud** writes to the GitHub `python-studio-drafts` branch and keeps revision snapshots there.
- **Save Draft** and automatic recovery still write small local JSON files. The app is cloud-capable, not completely local-storage-free.

**Do not merge `python-studio-drafts` into `master`.** It is an application data branch, not source code.

### Source-aware publishing

- New or existing D1-managed school/CSIT/calendar items use the authenticated, source-specific website Admin API.
- Repository-backed static records are prepared on a separate GitHub feature branch and pull request. They are not pushed directly to `master`.
- Existing MCQs use the dedicated School MCQ manager. Structured MCQ steps and source references are preserved.
- Static notices/results are listed in Site Library and may be updated through a reviewed GitHub PR. Other structured legacy records remain read-only in the generic editor unless a dedicated lossless adapter exists.

The desktop app uses GitHub authentication for cloud drafts and static PRs. D1, CSIT, calendar, and managed media actions require a short-lived Admin Firebase ID token. The current desktop app does not yet include its own Firebase sign-in/token retrieval flow; without an approved token source, those live Admin API actions cannot be used.

The Studio does not generate educational content with AI. It can be used for manual authoring without an AI quota. A saved cloud draft is not published automatically: D1 changes require an authenticated save, while repository-backed changes go live only after their pull request is reviewed and merged.

### Recommended editorial workflow

1. Select the exact grade/stream/subject/chapter or CSIT semester/course/unit.
2. Check the applicable curriculum and source edition.
3. Prepare and verify the learning resource, calculations, answers, diagrams, and references.
4. Preview the resource and confirm the source, record ID, and destination.
5. Save to GitHub cloud for an unpublished draft, or use the appropriate source-specific save/PR action.
6. Review the D1 result or full GitHub pull request and Cloudflare preview before publishing.
7. Confirm the final public page after the website deployment completes.

Draft material must not appear in public student-facing resource registries.

---

## 15. Security and Student Data Protection

The project contains several security mechanisms intended to protect student accounts, private content, and administrative operations.

These include:

- Firebase Authentication.
- Email verification workflows.
- Cloudflare Turnstile integration for selected authentication flows.
- Server-side Firebase ID-token verification.
- Role-based administrative permissions.
- Firestore security rules.
- Firebase Storage rules.
- Protected Bachelor's resource endpoints.
- Request validation.
- Rate limiting.
- Safe URL validation for selected resource endpoints.
- Pseudonymous learning analytics.
- Database audit and role-history structures.

The Bachelor's resource API uses a server-side verified-student authentication path for protected content. The current editorial guide describes CSIT Unit 1 as public and later units as protected.

Security is not established merely because a test script exists. Before describing any security control as operational, the project must pass the relevant tests and confirm that its production Firebase rules, Cloudflare secrets, and database settings are correctly deployed.

### Handling secrets

Never commit:

- Gemini API keys.
- Firebase administrative credentials.
- Turnstile secret keys.
- Analytics pseudonym secrets.
- Email-provider API keys.
- Database passwords or privileged access tokens.

Only public configuration values intended for client-side use should be exposed as public environment variables.

---

## 16. Local Development Setup

### Prerequisites

The repository pins its Node.js version in `.node-version`.

Current pinned version:

`24.12.0`

Install the matching Node.js version and npm before running the project.

### A. Website development

Run these commands from the repository root:

```bash
# Install root and web workspace dependencies
npm install

# Start the Next.js development server
npm run dev
```

The development website is available at:

```text
http://localhost:3000
```

### B. Production build

From the repository root:

```bash
npm run build
```

### C. Lint

```bash
npm run lint
```

### D. Run the repository verification suite

```bash
npm test
```

The root test command executes a collection of educational-content, mathematics, Physics, calendar, and Bachelor's verification scripts.

### E. Run targeted tests

Examples:

```bash
npm run test:bachelors
npm run test:calendar
npm run test:physics
npm run test:math-standard
npm run test:security
npm run test:analytics
npm run test:rate-limit
npm run test:pdf
npm run typecheck:mobile
```

These commands cover selected test suites, not every possible manual acceptance test.

### F. Mobile development

Open a separate terminal:

```bash
cd mobile

# Install mobile dependencies
npm install

# Start the Expo development server
npm run start
```

Use an Android emulator or a compatible Expo Go setup to inspect the mobile application.

Run the mobile TypeScript and local-data tests with:

~~~bash
npm run typecheck
npm run test:learning
npm run test:mobile-contract
~~~

---

## 17. Environment Configuration

The application uses different configuration values for the website, Cloudflare, Firebase, the optional AI service, and other integrations.

Do not copy real secrets into GitHub.

### Website and Firebase configuration

The web application reads Firebase settings such as:

```env
NEXT_PUBLIC_FIREBASE_API_KEY=
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=
NEXT_PUBLIC_FIREBASE_PROJECT_ID=
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=
NEXT_PUBLIC_FIREBASE_APP_ID=
```

Firebase public web configuration values are not substitutes for Firebase security rules or server-side authorisation.

### Mobile Firebase and Google OAuth configuration

The mobile app reads its own Expo build-time values. Use the same Firebase project as the website; do not add a separate Supabase student account:

~~~env
EXPO_PUBLIC_FIREBASE_API_KEY=
EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN=nebnotes-nepal.firebaseapp.com
EXPO_PUBLIC_FIREBASE_PROJECT_ID=nebnotes-nepal
EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=505598000315
EXPO_PUBLIC_FIREBASE_APP_ID=
EXPO_PUBLIC_API_BASE_URL=https://nebnotes.pages.dev
EXPO_PUBLIC_TURNSTILE_SITE_KEY=

# Optional: Google sign-in stays hidden unless an applicable OAuth client ID is supplied.
EXPO_PUBLIC_GOOGLE_ANDROID_CLIENT_ID=
EXPO_PUBLIC_GOOGLE_IOS_CLIENT_ID=
EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID=
~~~

Firebase's client API key and OAuth client IDs are application configuration, not server authorisation. Never put a Firebase Admin service-account key, private OAuth secret, Cloudflare token, or server-side secret in an EXPO_PUBLIC_* variable. Configure build-time values in the appropriate local environment or EAS environment.


### Cloudflare Turnstile

```env
NEXT_PUBLIC_TURNSTILE_SITE_KEY=
TURNSTILE_SECRET_KEY=
ALLOWED_TURNSTILE_HOSTNAMES=
```

The secret key must be stored using the encrypted secret configuration provided by the deployment environment.

### Optional Gemini integration

```env
GEMINI_API_KEY=
```

Without this key, the website can still return suitable curated question matches, but unmatched generative requests cannot be treated as available AI responses.

### Optional contact email delivery

```env
RESEND_API_KEY=
CONTACT_FROM_EMAIL=
```

These values are relevant only when the optional email-delivery integration is configured.

### Application URL

```env
NEXT_PUBLIC_APP_URL=
```

### Analytics secret

The authenticated analytics implementation also requires a server-side pseudonym secret:

```env
ANALYTICS_PSEUDONYM_PEPPER=
```

Configure it securely in the Cloudflare deployment environment. Do not commit it.

### Supabase configuration

Supabase variables are relevant only to the specific Supabase integration being used:

```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
```

They should not be mistaken for the primary website Firebase authentication configuration.

### Configuration maintenance warning

The existing `.env.example` contains older Supabase-oriented comments and does not fully document the current Firebase and analytics configuration. It should be reconciled with the actual runtime requirements before being treated as a complete setup guide.

---

## 18. Production Hosting and Deployment

The website repository is connected to the Cloudflare Pages deployment configuration.

The production branch is:

`master`

For an automatic production deployment, the Cloudflare Pages project must be connected to the correct GitHub repository and configured to use `master` as its production branch.

The expected release flow is:

1. Make a reviewed change.
2. Commit the intended files.
3. Push the commit to `master`.
4. Cloudflare Pages starts the configured production build.
5. Check the build and deployment result.
6. Open the production website and verify the change.

A successful Git push does not, by itself, prove that the live website has been updated.

Cloudflare supports automatic deployments from connected Git branches and provides separate preview deployments for non-production branches. Production-branch behaviour depends on the project's branch-control settings.

Official deployment documentation:

- [Cloudflare Pages Git Integration](https://developers.cloudflare.com/pages/configuration/git-integration/)
- [Cloudflare Pages Branch Deployment Controls](https://developers.cloudflare.com/pages/configuration/branch-build-controls/)

---

## 19. Current Limitations and Development Priorities

A transparent project should state what still needs work.

The following priorities reflect the current repository implementation and the areas that must be improved before stronger product claims are made.

### 1. Verified content coverage

- Make the coverage engine status-aware.
- Replace hard-coded update dates with real update metadata.
- Define meaningful completeness criteria.
- Distinguish curriculum structure from actual published learning resources.
- Count verified resources accurately.

### 2. Mobile P4.1 follow-up work

- Configure and verify the Android Google OAuth client ID and redirect URI on a real development build.
- Link the existing Expo app to an EAS project before producing a signed preview APK.
- Complete platform-level Firebase emulator/device testing for registration, session restoration, verification, account restriction, and profile completion.
- Keep P4.2 resource downloads and P4.3 cross-device synchronization separate from the completed local P4.1 store.

### 3. Content-authoring experience

- Expand the current notes-focused editor into a complete editorial application.
- Provide independent structured workspaces for notes, written questions, MCQs, assignments, model papers, past papers, notices, results, and calendar events.
- Provide safe image, figure, table, code, and output handling.
- Keep drafts separate from public student-facing data.
- Preserve the existing content models and access-control rules.

### 4. Curriculum and source maintenance

- Check new CDC curriculum publications.
- Check NEB assessment framework revisions.
- Maintain the correct TU B.Sc. CSIT curriculum edition.
- Record source document, edition, retrieval date, and verification date.
- Review notices, examination windows, results guidance, and holidays regularly.

### 5. Consistent design system

- Consolidate common visual tokens across web and mobile.
- Use consistent typography, spacing, colours, and component behaviour.
- Keep educational reading pages comfortable on both small and large screens.
- Avoid unnecessary animation and visual clutter.

### 6. Feedback and quality-control workflow

- Ensure student reports reach an authorised review queue.
- Track report status and correction history.
- Prevent a locally stored report from being described as a centrally received report.
- Maintain an auditable content correction process.

### 7. Documentation and configuration

- Keep `README.md`, `.env.example`, editor guides, and deployment instructions consistent with the actual code.
- Document which services are active and which integrations are retained or experimental.
- Keep setup steps reproducible.
- Verify all production environment variables and security rules.

---

## 20. Copyright, Independence, and Disclaimer

NEB Notes Nepal is an independent educational initiative.

It is not the official website of:

- Curriculum Development Centre.
- National Examinations Board.
- Tribhuvan University.
- Any school, college, or government examination authority.

The project is not intended to replace official government publications, prescribed textbooks, teachers, or institutional instructions.

The educational explanations and independently prepared practice questions should be written and reviewed by the project editorial team.

Official syllabus documents, assessment frameworks, notices, and other source materials should be referenced with appropriate attribution. Copyrighted textbooks, protected commercial guidebooks, and third-party materials must not be reproduced without the required permission or legal basis.

Official examination schedules, admission requirements, results, and academic notices must always be verified with the responsible institution.

**No examination result, important-question selection, or predicted question should be presented as guaranteed.**

### Repository licensing

The GitHub repository is **publicly viewable**, but it is marked `UNLICENSED` and has no open-source licence. Public visibility allows people to inspect the repository; it does **not** grant permission to copy, adapt, redistribute, rehost, or commercially use the original source code, design, or editorial material. No open-source reuse licence is granted unless a separate licence is added by the applicable rights holder. Curriculum documents, official references, images, fonts, libraries, and other third-party works remain subject to their respective owners' rights and licences. The repository and its `python-studio-drafts` branch are publicly readable; do not place confidential or unpublished material in either.

---

## 21. Contact and Project Identity

**Project:** NEB Notes Nepal  
**Tagline:** Learn Clearly. Practice Smartly. Achieve More.  
**Website:** [https://nebnotes.pages.dev](https://nebnotes.pages.dev)  
For educational questions, content corrections, or project feedback, use the contact options provided on the website.

---

## 22. The Long-Term Goal

The long-term goal of NEB Notes Nepal is to build a reliable and organised learning environment that connects curriculum, explanations, practice, revision, and academic information.

The project should help students answer five basic questions:

1. **What should I study?** — Curriculum and subject structure.
2. **How do I understand it?** — Chapter notes, explanations, examples, and figures.
3. **How do I practise it?** — Questions, MCQs, assignments, and solved problems.
4. **How should I prepare for examinations?** — Important questions, model papers, revision resources, and official assessment references.
5. **How do I know the material is reliable?** — Sources, editorial review, verification status, and transparent coverage.

The purpose is not to claim that every resource is already complete. It is to build a platform where students can find useful material, understand how it is prepared, and see the difference between available, reviewed, and verified content.

**NEB Notes Nepal — Learn Clearly. Practice Smartly. Achieve More.**
