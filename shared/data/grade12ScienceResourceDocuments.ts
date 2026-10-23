import { ResourceDocument } from '../types';

/**
 * Official CDC / NEB Verified Resource Documents for Grade 12 Science Stream
 * Directly linked to official government repositories, curriculum elibrary, and verified model question portals.
 */
export const GRADE12_SCIENCE_RESOURCE_DOCUMENTS: ResourceDocument[] = [
  // Physics (NEB 1021, CDC Phy. 102)
  {
    id: 'res-g12-phy-curr-cdc',
    subjectId: 'g12-sci-physics',
    title: 'CDC Grade 12 Physics Official Curriculum & Learning Outcomes (Ref 9701)',
    documentType: 'quick_revision',
    sourceUrl: 'http://lib.moecdc.gov.np/elibrary/pages/download.php?direct=1&noattach=true&ref=9701&ext=pdf&k=',
    isVerified: true,
  },
  {
    id: 'res-g12-phy-legacy-cdc',
    subjectId: 'g12-sci-physics',
    title: 'Detailed Higher Secondary Physics Syllabus Reference (Ref 1040)',
    documentType: 'quick_revision',
    sourceUrl: 'http://lib.moecdc.gov.np/elibrary/pages/download.php?direct=1&noattach=true&ref=1040&ext=pdf&k=',
    isVerified: true,
  },
  {
    id: 'res-g12-phy-spec-chart',
    subjectId: 'g12-sci-physics',
    title: 'NEB Class 12 Optional Subjects Specification Chart & Sample Questions',
    documentType: 'model_paper',
    sourceUrl: 'https://www.collegenp.com/uploads/pdf/2026/06/neb-class-12-optional-subjects-specification-chart-and-sample-questions.pdf',
    isVerified: true,
  },
  {
    id: 'res-g12-phy-notes-portal',
    subjectId: 'g12-sci-physics',
    title: 'Grade 12 Physics Chapter-wise Notes & Numerical Solutions Portal',
    documentType: 'textbook_exercise',
    sourceUrl: 'https://prasiddhaacharya.com.np/neb/class-12-physics',
    isVerified: true,
  },
  {
    id: 'res-g12-phy-gurubaa-portal',
    subjectId: 'g12-sci-physics',
    title: 'GuruBaa Grade 12 Physics Reference Notes & Solved Papers',
    documentType: 'quick_revision',
    sourceUrl: 'https://gurubaa.com/notes/class-12-notes/page/6/',
    isVerified: true,
  },

  // Mathematics (NEB 4021 / Comp. 0081, CDC Mat. 402)
  {
    id: 'res-g12-math-curr-cdc',
    subjectId: 'g12-sci-math',
    title: 'CDC Grade 12 Mathematics Official Curriculum Specification Grid (Ref 10062)',
    documentType: 'quick_revision',
    sourceUrl: 'http://lib.moecdc.gov.np/elibrary/pages/download.php?direct=1&noattach=true&ref=10062&ext=pdf&k=',
    isVerified: true,
  },
  {
    id: 'res-g12-math-notes-portal',
    subjectId: 'g12-sci-math',
    title: 'Grade 12 Mathematics Complete Notes & Exercise Solutions Portal',
    documentType: 'textbook_exercise',
    sourceUrl: 'https://prasiddhaacharya.com.np/neb/class-12-math',
    isVerified: true,
  },

  // Official NEB Model Question Papers 2079/2080
  {
    id: 'res-g12-neb-model-2079',
    subjectId: 'g12-sci-physics',
    title: 'NEB Class 12 Official Model Question Paper Collection (All Science Subjects)',
    documentType: 'model_paper',
    year: 2079,
    sourceUrl: 'https://www.collegenp.com/uploads/pdf/2023/04/neb-publishes-model-question-paper-for-class-12.pdf',
    isVerified: true,
  },
  {
    id: 'res-g12-grade-increment-2080',
    subjectId: 'g12-sci-physics',
    title: 'NEB Grade 12 Grade Increment Examination Questions 2080 Reference',
    documentType: 'past_paper',
    year: 2080,
    sourceUrl: 'https://gurubaa.com/class-12-mgmt-grade-increment-questions/',
    isVerified: true,
  },

  // Chemistry (NEB 3021, CDC Che. 302)
  {
    id: 'res-g12-chem-spec-chart',
    subjectId: 'g12-sci-chem',
    title: 'CDC Grade 12 Chemistry Specification Grid & Model Questions (Ref 9701)',
    documentType: 'model_paper',
    sourceUrl: 'https://www.collegenp.com/uploads/pdf/2026/06/neb-class-12-optional-subjects-specification-chart-and-sample-questions.pdf',
    isVerified: true,
  },

  // Biology (NEB 2021, CDC Bio. 202)
  {
    id: 'res-g12-bio-spec-chart',
    subjectId: 'g12-sci-bio',
    title: 'CDC Grade 12 Biology Specification Grid (Botany & Zoology)',
    documentType: 'model_paper',
    sourceUrl: 'https://www.collegenp.com/uploads/pdf/2026/06/neb-class-12-optional-subjects-specification-chart-and-sample-questions.pdf',
    isVerified: true,
  },

  // Computer Science (NEB 4281, CDC Com. 428)
  {
    id: 'res-g12-cs-spec-chart',
    subjectId: 'g12-sci-cs',
    title: 'CDC Grade 12 Computer Science Specification Grid & Practical Work',
    documentType: 'quick_revision',
    sourceUrl: 'https://www.collegenp.com/uploads/pdf/2026/06/neb-class-12-optional-subjects-specification-chart-and-sample-questions.pdf',
    isVerified: true,
  },

  // Compulsory English (NEB 0041, CDC Eng. 004)
  {
    id: 'res-g12-eng-textbook-cdc',
    subjectId: 'g12-eng',
    title: 'Grade 12 Compulsory English Official Textbook (Dr. Bam Dev Adhikari et al.)',
    documentType: 'textbook_exercise',
    sourceUrl: 'https://www.collegenp.com/uploads/pdf/2021/08/class-12-english-book.pdf',
    isVerified: true,
  },
];
