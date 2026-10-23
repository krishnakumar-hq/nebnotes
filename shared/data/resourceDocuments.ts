import { ResourceDocument } from '../types';
import { GRADE12_SCIENCE_RESOURCE_DOCUMENTS } from './grade12ScienceResourceDocuments';
import { GRADE12_MANAGEMENT_RESOURCE_DOCUMENTS } from './grade12ManagementResourceDocuments';
import { GRADE11_SCIENCE_RESOURCE_DOCUMENTS } from './grade11ScienceResourceDocuments';
import { GRADE11_MANAGEMENT_RESOURCE_DOCUMENTS } from './grade11ManagementResourceDocuments';
import { BASIC_SECONDARY_RESOURCE_DOCUMENTS } from './basicSecondaryResourceDocuments';

export { GRADE12_SCIENCE_RESOURCE_DOCUMENTS } from './grade12ScienceResourceDocuments';
export { GRADE12_MANAGEMENT_RESOURCE_DOCUMENTS } from './grade12ManagementResourceDocuments';
export { GRADE11_SCIENCE_RESOURCE_DOCUMENTS } from './grade11ScienceResourceDocuments';
export { GRADE11_MANAGEMENT_RESOURCE_DOCUMENTS } from './grade11ManagementResourceDocuments';
export { BASIC_SECONDARY_RESOURCE_DOCUMENTS } from './basicSecondaryResourceDocuments';

/**
 * Official CDC / NEB Verified Resource Documents for Grade 10 (SEE)
 * Directly extracted from official government repositories, curriculum libraries, and textbook portals.
 */
export const SEE_RESOURCE_DOCUMENTS: ResourceDocument[] = [
  // Compulsory English (Eng. 003)
  {
    id: 'res-g10-eng-curr-cdc',
    subjectId: 'g10-eng',
    title: 'CDC Grade 10 Compulsory English Curriculum Specification Grid',
    documentType: 'quick_revision',
    sourceUrl: 'http://lib.moecdc.gov.np/elibrary/pages/download.php?direct=1&noattach=true&ref=9940&ext=pdf&k=a54eb12685',
    isVerified: true,
  },
  {
    id: 'res-g10-eng-curr-mirror',
    subjectId: 'g10-eng',
    title: 'Grade 10 English Curriculum Specification Grid (Veda Mirror)',
    documentType: 'quick_revision',
    sourceUrl: 'https://veda-app.s3.ap-south-1.amazonaws.com/assets/142/downloads/2022-05-18/5s1UDtFlUeGZ6vi7-1652881912.pdf',
    isVerified: true,
  },
  {
    id: 'res-g10-eng-textbook-2079',
    subjectId: 'g10-eng',
    title: 'Grade 10 Compulsory English Official Textbook (CDC 2079 Edition)',
    documentType: 'textbook_exercise',
    year: 2079,
    sourceUrl: 'https://hupen.com.np/files/Class-10-Book-English-2079_1760939224.pdf',
    isVerified: true,
  },

  // Compulsory Nepali
  {
    id: 'res-g10-nep-textbook-2081',
    subjectId: 'g10-nep',
    title: 'Grade 10 Compulsory Nepali Official Textbook (CDC 2080/2081 Ed., Dr. Rishiram Sharma et al.)',
    documentType: 'textbook_exercise',
    year: 2081,
    sourceUrl: 'https://hupen.com.np/files/Class-10-Book-Nepali-2081_1760939073.pdf',
    isVerified: true,
  },

  // Compulsory Mathematics
  {
    id: 'res-g10-cmath-textbook-en',
    subjectId: 'g10-cmath',
    title: 'Grade 10 Compulsory Mathematics Official Textbook (English Version CDC)',
    documentType: 'textbook_exercise',
    year: 2080,
    sourceUrl: 'https://hupen.com.np/files/Class-10-Book-Compulsory-Math_1754404535.pdf',
    isVerified: true,
  },

  // Science and Technology
  {
    id: 'res-g10-sci-textbook-ne',
    subjectId: 'g10-sci',
    title: 'Grade 10 Science & Technology Official Textbook (CDC Curriculum)',
    documentType: 'textbook_exercise',
    year: 2080,
    sourceUrl: 'https://hupen.com.np/files/Book%20-%20Class%2010%20Compulsory%20Science_1754397695.pdf',
    isVerified: true,
  },

  // Social Studies
  {
    id: 'res-g10-soc-textbook-2080',
    subjectId: 'g10-soc',
    title: 'Grade 10 Social Studies Official Textbook (CDC 2080 Edition Nepali)',
    documentType: 'textbook_exercise',
    year: 2080,
    sourceUrl: 'https://hupen.com.np/files/Class-10-Book-Social-Studies-NE-2080_1760939605.pdf',
    isVerified: true,
  },

  // Optional Mathematics
  {
    id: 'res-g10-optmath-textbook-2082',
    subjectId: 'g10-optmath',
    title: 'Grade 10 Optional Mathematics Official Textbook (CDC 2082 Edition)',
    documentType: 'textbook_exercise',
    year: 2082,
    sourceUrl: 'https://hupen.com.np/files/Class-10-Book-OPT-Math-2082_1776001552.pdf',
    isVerified: true,
  },
  {
    id: 'res-g10-optmath-grid-cdc',
    subjectId: 'g10-optmath',
    title: 'CDC Class 10 Optional Mathematics Specification Table & Model Questions',
    documentType: 'model_paper',
    year: 2081,
    sourceUrl: 'https://giwmscdnone.gov.np/media/pdf_upload/grid-Opt.%20Math-G10_tbyfxae.pdf',
    isVerified: true,
  },

  // Optional Accountancy
  {
    id: 'res-g10-optacc-portal-model',
    subjectId: 'g10-opt-acc',
    title: 'Grade 10 SEE Accountancy Model Questions & Specification Archive',
    documentType: 'model_paper',
    year: 2080,
    sourceUrl: 'https://gurubaa.com/class-10-see-account-model-question-neb/',
    isVerified: true,
  },

  // Optional Computer Science
  {
    id: 'res-g10-optcs-portal-curriculum',
    subjectId: 'g10-opt-cs',
    title: 'Grade 10 Optional Computer Science CDC 2082 Syllabus Archive',
    documentType: 'quick_revision',
    year: 2082,
    sourceUrl: 'https://prasiddhaacharya.com.np/neb/class-10-computer',
    isVerified: true,
  },

  // Optional Economics
  {
    id: 'res-g10-opteco-grid-cdc',
    subjectId: 'g10-opt-eco',
    title: 'CDC Grade 10 Optional Economics Specification Grid 2083 Notice',
    documentType: 'model_paper',
    year: 2083,
    sourceUrl: 'https://moecdc.gov.np/category/specification-table--mu-/',
    isVerified: true,
  },

  // Technical & Vocational Electives
  {
    id: 'res-g10-tech-elec-lrm',
    subjectId: 'g10-tech-elec',
    title: 'Utilization of Electrical Energy (CDC Learning Resource Material LRM Ref 3851)',
    documentType: 'textbook_exercise',
    sourceUrl: 'http://lib.moecdc.gov.np/elibrary/pages/download.php?direct=1&noattach=true&ref=3851&ext=pdf&k=',
    isVerified: true,
  },
  {
    id: 'res-g10-tech-oop-lrm',
    subjectId: 'g10-tech-oop',
    title: 'Object Oriented Programming (CDC Learning Resource Material LRM Ref 3864)',
    documentType: 'textbook_exercise',
    sourceUrl: 'http://lib.moecdc.gov.np/elibrary/pages/download.php?direct=1&noattach=true&ref=3864&ext=pdf&k=',
    isVerified: true,
  },
];

export const ALL_RESOURCE_DOCUMENTS: ResourceDocument[] = [
  ...GRADE12_SCIENCE_RESOURCE_DOCUMENTS,
  ...GRADE12_MANAGEMENT_RESOURCE_DOCUMENTS,
  ...SEE_RESOURCE_DOCUMENTS,
  ...GRADE11_SCIENCE_RESOURCE_DOCUMENTS,
  ...GRADE11_MANAGEMENT_RESOURCE_DOCUMENTS,
  ...BASIC_SECONDARY_RESOURCE_DOCUMENTS,
];
