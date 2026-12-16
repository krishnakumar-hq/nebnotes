export interface EducationalGuide {
  slug: string;
  questionTitle: string;
  shortTitle: string;
  metaDescription: string;
  directAnswer: string;
  sections: Array<{
    heading: string;
    paragraphs: string[];
  }>;
  faqs: Array<{
    question: string;
    answer: string;
  }>;
  relatedLinks: Array<{
    label: string;
    href: string;
  }>;
  publishedAt: string;
  updatedAt: string;
  category: 'School (Grades 6–12)' | 'Exam Preparation' | 'TU B.Sc. CSIT' | 'Student Workspace';
}

export const EDUCATIONAL_GUIDES: EducationalGuide[] = [
  {
    slug: 'how-to-find-neb-notes-by-grade',
    questionTitle: 'How do I find NEB notes and study materials by grade?',
    shortTitle: 'Find NEB Notes by Grade',
    metaDescription:
      'Step-by-step guide to browsing Nepal CDC and NEB Grades 6–12 subjects, streams, and chapter-wise notes on NEB Notes Nepal.',
    directAnswer:
      'Open the Grades directory from the top navigation bar and select your class (Grade 6 through Grade 12). From your grade page, choose your stream if you are in Grade 11 or 12 (Science, Management, Humanities, Education, or Law) and open any subject to view its chapters, notes, and exercises.',
    sections: [
      {
        heading: 'Navigating Grades 6 to 10 (Basic & Secondary Level)',
        paragraphs: [
          'For Grades 6 through 10, subjects are organized directly under each grade page without stream filtering. Selecting Grade 10 opens SEE-aligned subjects including Science, Mathematics, English, Nepali, and Social Studies.',
          'Each subject page lists curriculum units in syllabus order so you can jump straight to the chapter you are revising.',
        ],
      },
      {
        heading: 'Selecting Streams in Grades 11 and 12 (NEB Higher Secondary)',
        paragraphs: [
          'Grades 11 and 12 cover five NEB streams: Science, Management, Humanities, Education, and Law. You can filter by stream on the grade page or use the global Search shortcut (Ctrl+K / Cmd+K) to jump directly to a subject or chapter.',
          'All public school notes, chapter summaries, and worked examples are readable without creating an account.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Do I need to sign in to read Grade 6–12 notes?',
        answer: 'No. Public school notes, chapter summaries, and solved examples for Grades 6–12 are freely accessible without signing in.',
      },
      {
        question: 'Which streams are supported for Grades 11 and 12?',
        answer: 'Science, Management, Humanities, Education, and Law streams are organized under the Grades 11 and 12 pages.',
      },
    ],
    relatedLinks: [
      { label: 'All Grades (6–12)', href: '/grades' },
      { label: 'Grade 12 Resources', href: '/grades/12' },
      { label: 'Grade 11 Resources', href: '/grades/11' },
      { label: 'All Subjects Directory', href: '/subjects' },
    ],
    publishedAt: '2026-12-16',
    updatedAt: '2026-12-16',
    category: 'School (Grades 6–12)',
  },
  {
    slug: 'how-to-prepare-for-neb-examinations',
    questionTitle: 'How should I prepare for NEB board examinations using topic-based resources?',
    shortTitle: 'Prepare for NEB Examinations',
    metaDescription:
      'Learn how to combine chapter notes, model question papers, important questions, and official notices to prepare for NEB and SEE exams.',
    directAnswer:
      'Start with chapter-wise notes to build conceptual clarity, practice step-by-step solved numericals and textbook exercises, and then test yourself with Model Question Papers and Important Questions under timed conditions.',
    sections: [
      {
        heading: '1. Build Core Concepts by Chapter',
        paragraphs: [
          'Every subject on NEB Notes Nepal breaks the syllabus into individual units. Reading the unit notes first ensures you understand definitions, derivations, and balanced chemical or mathematical formulas before attempting past-style problems.',
        ],
      },
      {
        heading: '2. Practice Model Papers and High-Yield Questions',
        paragraphs: [
          'Visit the Exam Preparation section for Model Question Papers, Important Questions, and Textbook Solutions. Reviewing marking-scheme expectations helps you structure long-answer and numerical responses clearly.',
        ],
      },
      {
        heading: '3. Track Official Notices and Academic Dates',
        paragraphs: [
          'Check the Notices & Announcements board and Academic Calendar regularly for schedule updates and official result-checking portals.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Where can I find NEB model question papers?',
        answer: 'Model question papers are linked directly under Exam Preparation in the main navigation bar and at /model-papers.',
      },
      {
        question: 'Does NEB Notes Nepal publish official exam results?',
        answer: 'NEB Notes Nepal links to official Government of Nepal and Nepal Telecom result gateways on the Results page (/results) rather than inventing or hosting unofficial result mirrors.',
      },
    ],
    relatedLinks: [
      { label: 'Model Question Papers', href: '/model-papers' },
      { label: 'Important Questions', href: '/important-questions' },
      { label: 'Notices & Announcements', href: '/notices' },
      { label: 'Academic Calendar', href: '/calendar' },
    ],
    publishedAt: '2026-12-16',
    updatedAt: '2026-12-16',
    category: 'Exam Preparation',
  },
  {
    slug: 'how-to-use-practice-questions-and-solved-exercises',
    questionTitle: 'How do I use practice questions and solved exercises effectively?',
    shortTitle: 'Use Practice Questions & Solutions',
    metaDescription:
      'Make the most of step-by-step textbook solutions, interactive MCQs, and active recall flashcards on NEB Notes Nepal.',
    directAnswer:
      'Attempt each question independently before revealing the solution or checking an interactive MCQ, then compare your formula selection, unit conversions, and intermediate steps against the worked answer.',
    sections: [
      {
        heading: 'Step-by-Step Numerical and Exercise Checking',
        paragraphs: [
          'In subjects such as Mathematics, Physics, and Chemistry, worked examples and exercise solutions show given values, formula selection, substitutions, units, and final results. Reading only the final number skips the reasoning that board examiners grade.',
        ],
      },
      {
        heading: 'Interactive MCQs and Study Tools',
        paragraphs: [
          'Chapter hubs include interactive multiple-choice checks that wait for your selection before showing feedback. You can also use the Study Tools suite for flashcards and quick active recall.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Are interactive MCQ answers hidden until I attempt them?',
        answer: 'Yes. Chapter MCQ checks require you to select an option and check your answer before revealing feedback.',
      },
      {
        question: 'Where are textbook solutions located?',
        answer: 'You can browse subject chapters directly or open the Textbook Solutions index at /solutions.',
      },
    ],
    relatedLinks: [
      { label: 'Textbook Solutions', href: '/solutions' },
      { label: 'Study Tools Suite', href: '/study-tools' },
      { label: 'AI Question Solver', href: '/ai-solver' },
    ],
    publishedAt: '2026-12-16',
    updatedAt: '2026-12-16',
    category: 'Exam Preparation',
  },
  {
    slug: 'how-to-access-tu-bsc-csit-semester-resources',
    questionTitle: 'How do I access TU B.Sc. CSIT semester resources on NEB Notes Nepal?',
    shortTitle: 'Access TU B.Sc. CSIT Resources',
    metaDescription:
      'How to browse Tribhuvan University B.Sc. CSIT semesters 1–8, view public Unit 1 materials, and unlock Unit 2+ resources.',
    directAnswer:
      'Open the TU B.Sc. CSIT portal (/bachelors or /bachelors/csit), pick your semester (Semesters 1 to 8), and choose a course. Unit 1 resources are publicly readable, while Unit 2 and later units require a verified student account.',
    sections: [
      {
        heading: 'Public Preview vs. Verified Student Access',
        paragraphs: [
          'Every CSIT course makes Unit 1 publicly available so prospective and current students can inspect syllabus coverage, notes, and diagrams immediately.',
          'To protect course-specific lab reports, solved questions, and attached documents in Unit 2 and beyond, sign in with your student account and verify your email address.',
        ],
      },
      {
        heading: 'Completing Your Bachelor Profile',
        paragraphs: [
          'When registering for TU B.Sc. CSIT, you provide your full name, valid email, Nepal mobile contact (+977), current college, and semester so your Student Dashboard tracks your semester progress.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Why is Unit 2 locked when I am not signed in?',
        answer: 'Unit 1 is open to everyone, while Unit 2 and subsequent units are reserved for authenticated students with a verified email address.',
      },
      {
        question: 'Can I switch semesters from the CSIT portal?',
        answer: 'Yes. All 8 semesters of TU B.Sc. CSIT are browsable from /bachelors/csit.',
      },
    ],
    relatedLinks: [
      { label: 'TU B.Sc. CSIT Portal', href: '/bachelors' },
      { label: 'CSIT Semester Directory', href: '/bachelors/csit' },
      { label: 'Student Sign In', href: '/auth/login' },
    ],
    publishedAt: '2026-12-16',
    updatedAt: '2026-12-16',
    category: 'TU B.Sc. CSIT',
  },
  {
    slug: 'how-to-navigate-csit-subjects-and-units',
    questionTitle: 'How are TU B.Sc. CSIT subjects and unit-wise materials organized?',
    shortTitle: 'Navigate CSIT Subjects & Units',
    metaDescription:
      'Understand how TU B.Sc. CSIT courses, course codes, units, lab reports, diagrams, and downloadable documents are structured.',
    directAnswer:
      'Each semester lists its official TU B.Sc. CSIT subjects by course code and title. Inside a course page, materials are grouped by unit and resource type—including lecture notes, solved questions, practical lab reports, diagrams, and attached documents.',
    sections: [
      {
        heading: 'Unit-Wise Syllabus Alignment',
        paragraphs: [
          'Courses follow the Tribhuvan University B.Sc. CSIT syllabus structure, separating theoretical units from practical lab sheets and code examples.',
        ],
      },
      {
        heading: 'In-Page Document, Diagram, and Code Readers',
        paragraphs: [
          'Supported resources—including formatted code blocks, SVG architecture diagrams, PDFs, Word documents, and presentations—open cleanly inside the course reader so you can study without losing your place.',
        ],
      },
    ],
    faqs: [
      {
        question: 'What resource types are included in CSIT courses?',
        answer: 'Courses can include unit notes, solved questions, practical lab reports, diagrams, PDFs, and Office documents.',
      },
    ],
    relatedLinks: [
      { label: 'CSIT Semester Directory', href: '/bachelors/csit' },
      { label: 'Semester 1 Courses', href: '/bachelors/csit/semester-1' },
      { label: 'Student Dashboard', href: '/dashboard' },
    ],
    publishedAt: '2026-12-16',
    updatedAt: '2026-12-16',
    category: 'TU B.Sc. CSIT',
  },
  {
    slug: 'how-to-use-student-dashboard-and-protected-resources',
    questionTitle: 'How do I use the Student Dashboard and access protected learning resources?',
    shortTitle: 'Use the Student Dashboard',
    metaDescription:
      'Guide to signing in, verifying your email, bookmarking school notes, and tracking CSIT semester progress in the Student Dashboard.',
    directAnswer:
      'Sign in at /auth/login using email/password or Google, verify your email address if prompted, and open Student Dashboard from the main navigation bar to view saved bookmarks, study streaks, and your School or TU B.Sc. CSIT workspace.',
    sections: [
      {
        heading: 'School vs. TU B.Sc. CSIT Workspaces',
        paragraphs: [
          'The Student Dashboard separates your School Learning (Grades 6–12) bookmarks and chapter progress from your TU B.Sc. CSIT saved courses and completed units.',
        ],
      },
      {
        heading: 'Account Security and Email Verification',
        paragraphs: [
          'Verified email addresses are required before accessing protected CSIT Unit 2+ materials and media attachments. You can check your verification status or resend a verification link from /auth/verify-email.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Why does the dashboard ask me to verify my email?',
        answer: 'Email verification protects student-only resources such as CSIT Unit 2+ notes and attachments.',
      },
      {
        question: 'How do I save a chapter or course to my dashboard?',
        answer: 'Use the Bookmark button on any school chapter or save a CSIT course from its course page while signed in.',
      },
    ],
    relatedLinks: [
      { label: 'Student Dashboard', href: '/dashboard' },
      { label: 'Student Sign In', href: '/auth/login' },
      { label: 'Create Student Account', href: '/auth/register' },
    ],
    publishedAt: '2026-12-16',
    updatedAt: '2026-12-16',
    category: 'Student Workspace',
  },
];

export function getGuideBySlug(slug: string): EducationalGuide | undefined {
  return EDUCATIONAL_GUIDES.find((g) => g.slug === slug);
}
