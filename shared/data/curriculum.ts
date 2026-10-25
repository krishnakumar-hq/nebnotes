import { Subject, Chapter, GradeId, StreamId } from '../types';
import { GRADE12_SCIENCE_SUBJECTS, GRADE12_SCIENCE_CHAPTERS } from './grade12ScienceCurriculum';
import { GRADE12_MANAGEMENT_SUBJECTS, GRADE12_MANAGEMENT_CHAPTERS } from './grade12ManagementCurriculum';
import { SEE_GRADE10_SUBJECTS, SEE_GRADE10_CHAPTERS } from './seeGrade10Curriculum';
import { GRADE11_SCIENCE_SUBJECTS, GRADE11_SCIENCE_CHAPTERS } from './grade11ScienceCurriculum';
import { GRADE11_MANAGEMENT_SUBJECTS, GRADE11_MANAGEMENT_CHAPTERS } from './grade11ManagementCurriculum';
import { BASIC_SECONDARY_SUBJECTS, BASIC_SECONDARY_CHAPTERS } from './basicSecondaryCurriculum';
import { GRADE11_ENGLISH_CHAPTERS } from './grade11EnglishCurriculum';
import { GRADE12_ENGLISH_CHAPTERS } from './grade12EnglishCurriculum';
import { GRADE11_NEPALI_CHAPTERS } from './grade11NepaliCurriculum';
import { GRADE12_NEPALI_CHAPTERS } from './grade12NepaliCurriculum';
import { SEE_RESOURCE_DOCUMENTS } from './resourceDocuments';

export const GRADES: { id: GradeId; name: string; nepaliName: string; level: string; description: string }[] = [
  { id: '12', name: 'Grade 12', nepaliName: 'कक्षा १२', level: 'NEB Higher Secondary', description: 'National Examinations Board final graduation level (Science, Management, Humanities)' },
  { id: '11', name: 'Grade 11', nepaliName: 'कक्षा ११', level: 'NEB Higher Secondary', description: 'Foundational higher secondary syllabus under CDC revised credit framework' },
  { id: '10', name: 'Grade 10 (SEE)', nepaliName: 'कक्षा १० (एसईई)', level: 'Secondary Education Exam', description: 'Comprehensive SEE preparation with model tests and specification grid solutions' },
  { id: '9', name: 'Grade 9', nepaliName: 'कक्षा ९', level: 'Secondary Level', description: 'Core secondary conceptual foundation in Science, Math, Computer Science, and Languages' },
  { id: '8', name: 'Grade 8 (BLE)', nepaliName: 'कक्षा ८ (बीएलई)', level: 'Basic Level Exam', description: 'Municipality-level board examination curriculum and practice materials' },
  { id: '7', name: 'Grade 7', nepaliName: 'कक्षा ७', level: 'Basic Level', description: 'Integrated basic science (11 units), math, and social studies conceptual learning' },
  { id: '6', name: 'Grade 6', nepaliName: 'कक्षा ६', level: 'Basic Level', description: 'Transition to structured secondary foundation with clear, visual guides' },
];

export { GRADE12_SCIENCE_SUBJECTS, GRADE12_SCIENCE_ELECTIVE_SUBJECTS, GRADE12_SCIENCE_CHAPTERS } from './grade12ScienceCurriculum';
export { GRADE12_MANAGEMENT_SUBJECTS, GRADE12_MANAGEMENT_CHAPTERS } from './grade12ManagementCurriculum';
export { SEE_GRADE10_SUBJECTS, SEE_GRADE10_CHAPTERS } from './seeGrade10Curriculum';
export { GRADE11_SCIENCE_SUBJECTS, GRADE11_SCIENCE_CHAPTERS } from './grade11ScienceCurriculum';
export { GRADE11_MANAGEMENT_SUBJECTS, GRADE11_MANAGEMENT_CHAPTERS } from './grade11ManagementCurriculum';
export { GRADE11_ENGLISH_CHAPTERS } from './grade11EnglishCurriculum';
export { GRADE12_ENGLISH_CHAPTERS } from './grade12EnglishCurriculum';
export { GRADE11_NEPALI_CHAPTERS } from './grade11NepaliCurriculum';
export { GRADE12_NEPALI_CHAPTERS } from './grade12NepaliCurriculum';
export { BASIC_SECONDARY_SUBJECTS, BASIC_SECONDARY_CHAPTERS } from './basicSecondaryCurriculum';
export { SEE_RESOURCE_DOCUMENTS } from './resourceDocuments';

export const STREAMS: { id: StreamId; name: string; nepaliName: string; description: string; applicableGrades: GradeId[] }[] = [
  { id: 'science', name: 'Science Stream', nepaliName: 'विज्ञान संकाय', description: 'Physics, Chemistry, Biology, Mathematics & Computer Science under CDC guidelines', applicableGrades: ['11', '12'] },
  { id: 'management', name: 'Management Stream', nepaliName: 'व्यवस्थापन संकाय', description: 'Accountancy, Economics, Business Studies, Business Mathematics, Finance, Marketing, and Hotel Management', applicableGrades: ['11', '12'] },
  { id: 'general', name: 'General / Compulsory', nepaliName: 'साधारण / अनिवार्य', description: 'Compulsory national subjects for Grades 6 through 10, plus compulsory English, Nepali, and Social Studies for 11-12', applicableGrades: ['6', '7', '8', '9', '10', '11', '12'] },
];

export const SUBJECTS: Subject[] = [
  // Grade 12 Science Stream (Comprehensive NCF 2076 & NEB Specification Grid)
  ...GRADE12_SCIENCE_SUBJECTS,

  // Grade 12 Management Stream (Comprehensive NCF 2076 & NEB Specification Grid)
  ...GRADE12_MANAGEMENT_SUBJECTS,

  // Grade 11 Science Stream (Comprehensive NCF 2076 & NEB Specification Grid)
  ...GRADE11_SCIENCE_SUBJECTS,

  // Grade 11 Management Stream (Comprehensive NCF 2076 & NEB Specification Grid)
  ...GRADE11_MANAGEMENT_SUBJECTS,

  // Grade 10 (SEE - Comprehensive Compulsory, Optional, and Technical Tracks)
  ...SEE_GRADE10_SUBJECTS,

  // Grades 6 through 9 (Basic Education and Secondary Single-Track Foundation)
  ...BASIC_SECONDARY_SUBJECTS,
];

export const CHAPTERS: Chapter[] = [
  // Grade 12 Science Stream Chapters
  ...GRADE12_SCIENCE_CHAPTERS,

  // Grade 12 Management Stream Chapters
  ...GRADE12_MANAGEMENT_CHAPTERS,

  // Grade 11 Science Stream Chapters
  ...GRADE11_SCIENCE_CHAPTERS,

  // Grade 11 Compulsory English Chapters
  ...GRADE11_ENGLISH_CHAPTERS,

  // Grade 12 Compulsory English Chapters
  ...GRADE12_ENGLISH_CHAPTERS,

  // Grade 11 Compulsory Nepali Chapters
  ...GRADE11_NEPALI_CHAPTERS,

  // Grade 12 Compulsory Nepali Chapters
  ...GRADE12_NEPALI_CHAPTERS,

  // Grade 11 Management Stream Chapters
  ...GRADE11_MANAGEMENT_CHAPTERS,

  // Grade 10 (SEE - Comprehensive 125 Units & Chapters)
  ...SEE_GRADE10_CHAPTERS,

  // Grades 6 through 9 Chapters (including Grade 7 Science 11 Units & Grade 9 Technical)
  ...BASIC_SECONDARY_CHAPTERS,
];
