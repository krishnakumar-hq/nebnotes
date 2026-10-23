import { ResourceDocument } from '../types';

/**
 * Official CDC / NEB Verified Resource Documents for Grade 11 Science Stream
 */
export const GRADE11_SCIENCE_RESOURCE_DOCUMENTS: ResourceDocument[] = [
  // Physics (1011 / Phy. 101)
  {
    id: 'res-g11-phy-curr-cdc',
    subjectId: 'g11-sci-physics',
    title: 'CDC Grade 11 Physics Curriculum Specification Grid (Ref 9701)',
    documentType: 'quick_revision',
    sourceUrl: 'http://lib.moecdc.gov.np/elibrary/pages/download.php?direct=1&noattach=true&ref=9701&ext=pdf&k=',
    isVerified: true,
  },
  {
    id: 'res-g11-phy-textbook',
    subjectId: 'g11-sci-physics',
    title: 'NEB Class 11 Physics Official Textbook (CDC Edition)',
    documentType: 'textbook_exercise',
    year: 2080,
    sourceUrl: 'https://www.collegenp.com/uploads/pdf/2026/06/neb-class-11-physics-book.pdf',
    isVerified: true,
  },
  {
    id: 'res-g11-phy-portal-ref',
    subjectId: 'g11-sci-physics',
    title: 'Class 11 Physics Reference Notes Portal',
    documentType: 'quick_revision',
    sourceUrl: 'https://prasiddhaacharya.com.np/neb/class-11-physics',
    isVerified: true,
  },

  // Mathematics (4011 / Mat. 401)
  {
    id: 'res-g11-mat-curr-cdc',
    subjectId: 'g11-sci-math',
    title: 'CDC Grade 11 Mathematics Curriculum Direct PDF (Ref 10062)',
    documentType: 'quick_revision',
    sourceUrl: 'http://lib.moecdc.gov.np/elibrary/pages/download.php?direct=1&noattach=true&ref=10062&ext=pdf&k=',
    isVerified: true,
  },
  {
    id: 'res-g11-mat-grid-sample',
    subjectId: 'g11-sci-math',
    title: 'CDC Mathematics Specification Grid & Sample Question Paper (Ref 9458, pp. 28–33)',
    documentType: 'model_paper',
    sourceUrl: 'http://lib.moecdc.gov.np/elibrary/pages/download.php?direct=1&noattach=true&ref=9458&ext=pdf&k=',
    isVerified: true,
  },
  {
    id: 'res-g11-mat-complete-manual',
    subjectId: 'g11-sci-math',
    title: 'A Complete Manual to Basic Mathematics Grade XI (CDC Aligned 22 Chapters Solution Reference)',
    documentType: 'textbook_exercise',
    sourceUrl: '/api/proxy-pdf?url=curriculum%2Fgrade11%2Fmathematics-complete-manual.pdf',
    isVerified: true,
  },
  {
    id: 'res-g11-mat-portal-ref',
    subjectId: 'g11-sci-math',
    title: 'Class 11 Mathematics Reference Notes Portal',
    documentType: 'quick_revision',
    sourceUrl: 'https://prasiddhaacharya.com.np/neb/class-11-math',
    isVerified: true,
  },

  // Chemistry (3011 / Che. 301)
  {
    id: 'res-g11-chem-portal-ref',
    subjectId: 'g11-sci-chem',
    title: 'Class 11 Chemistry Reference Portal & Specification Notes',
    documentType: 'quick_revision',
    sourceUrl: 'https://prasiddhaacharya.com.np/neb/class-11-chemistry',
    isVerified: true,
  },

  // Biology (2011 / Bio. 201)
  {
    id: 'res-g11-bio-portal-ref',
    subjectId: 'g11-sci-bio',
    title: 'Class 11 Biology Reference Notes Portal (Botany & Zoology)',
    documentType: 'quick_revision',
    sourceUrl: 'https://prasiddhaacharya.com.np/neb/class-11-biology',
    isVerified: true,
  },

  // Computer Science (4271 / Com. 427)
  {
    id: 'res-g11-cs-curr-cdc',
    subjectId: 'g11-sci-cs',
    title: 'CDC Grade 11 Computer Science Technical Curriculum (Ref 10512)',
    documentType: 'quick_revision',
    sourceUrl: 'http://lib.moecdc.gov.np/elibrary/pages/download.php?direct=1&noattach=true&ref=10512&ext=pdf&k=',
    isVerified: true,
  },
  {
    id: 'res-g11-cs-portal-ref',
    subjectId: 'g11-sci-cs',
    title: 'Class 11 Computer Science Reference Portal',
    documentType: 'quick_revision',
    sourceUrl: 'https://prasiddhaacharya.com.np/neb/class-11-computer',
    isVerified: true,
  },

  // Environment Science (4131 / Env. 413)
  {
    id: 'res-g11-env-model-cdc',
    subjectId: 'g11-sci-env',
    title: 'CDC Grade 11 Environment Science Official Model Question PDF (22 Questions)',
    documentType: 'model_paper',
    sourceUrl: 'https://www.collegenp.com/uploads/pdf/2021/07/class-11-environment-science-model-question.pdf',
    isVerified: true,
  },

  // Compulsory English (0031) & Nepali (0011)
  {
    id: 'res-g11-eng-textbook',
    subjectId: 'g11-eng',
    title: 'NEB Grade 11 Compulsory English Official Textbook',
    documentType: 'textbook_exercise',
    sourceUrl: 'https://www.collegenp.com/uploads/pdf/2020/09/neb-grade-11-compulsory-english-book.pdf',
    isVerified: true,
  },
  {
    id: 'res-g11-compulsory-grid-sample',
    subjectId: 'g11-eng',
    title: 'CDC Compulsory Subjects Specification Grid & Sample Papers (Ref 9458, Nepali pp. 6–15, English pp. 16–23)',
    documentType: 'model_paper',
    sourceUrl: 'http://lib.moecdc.gov.np/elibrary/pages/download.php?direct=1&noattach=true&ref=9458&ext=pdf&k=',
    isVerified: true,
  },
];
