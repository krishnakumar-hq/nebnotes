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
import {
  HUMANITIES_EDUCATION_LAW_SUBJECTS,
  HUMANITIES_EDUCATION_LAW_CHAPTERS,
} from './humanitiesEducationLawCurriculum';
import { CDC_CURRICULUM_CATALOGUE_CHAPTERS } from './cdcCurriculumCatalogue';

export const GRADES: { id: GradeId; name: string; nepaliName: string; level: string; description: string }[] = [
  { id: '12', name: 'Grade 12', nepaliName: 'कक्षा १२', level: 'National Examinations Board (NEB) Higher Secondary', description: 'Final higher-secondary grade under the National Examinations Board (NEB), aligned with the Curriculum Development Centre (CDC) curriculum across Science, Management and other streams.' },
  { id: '11', name: 'Grade 11', nepaliName: 'कक्षा ११', level: 'National Examinations Board (NEB) Higher Secondary', description: 'Foundational higher-secondary grade under the National Examinations Board (NEB), following the Curriculum Development Centre (CDC) curriculum and National Curriculum Framework (NCF).' },
  { id: '10', name: 'Grade 10 (SEE)', nepaliName: 'कक्षा १० (एसईई)', level: 'Secondary Education Examination (SEE)', description: 'Preparation for Nepal’s Secondary Education Examination (SEE), with curriculum-aligned subjects, model tests and specification-grid practice.' },
  { id: '9', name: 'Grade 9', nepaliName: 'कक्षा ९', level: 'Secondary Level', description: 'Core secondary conceptual foundation in Science, Math, Computer Science, and Languages' },
  { id: '8', name: 'Grade 8 (BLE)', nepaliName: 'कक्षा ८ (बीएलई)', level: 'Basic Level Examination (BLE)', description: 'Basic Level Examination (BLE) preparation using the applicable municipal and school curriculum, with practice resources for core subjects.' },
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

export { CANONICAL_GRADE11_COMPUTER_SUBJECT, GRADE11_COMPUTER_CHAPTERS, GRADE11_COMPUTER_UNITS_META, getGrade11ComputerUnitMeta, getGrade11ComputerChapterId } from './grade11ComputerChapters';
export const STREAMS: { id: StreamId; name: string; nepaliName: string; description: string; applicableGrades: GradeId[] }[] = [
  { id: 'science', name: 'Science Stream', nepaliName: 'विज्ञान संकाय', description: 'Physics, Chemistry, Biology, Mathematics & Computer Science under CDC guidelines', applicableGrades: ['11', '12'] },
  { id: 'management', name: 'Management Stream', nepaliName: 'व्यवस्थापन संकाय', description: 'Accountancy, Economics, Business Studies, Business Mathematics, Finance, Marketing, and Hotel Management', applicableGrades: ['11', '12'] },
  { id: 'humanities', name: 'Humanities & Social Sciences', nepaliName: 'मानविकी संकाय', description: 'Sociology, Mass Communication & Journalism, Political Science, History, and Languages', applicableGrades: ['11', '12'] },
  { id: 'education', name: 'Education Stream', nepaliName: 'शिक्षा संकाय', description: 'Foundations of Education, Child Development, Instructional Pedagogy, and Educational Psychology', applicableGrades: ['11', '12'] },
  { id: 'law', name: 'Law Stream', nepaliName: 'कानुन संकाय', description: 'Jurisprudence, Nepalese Legal System, Constitutional Law, and Procedural Law', applicableGrades: ['11', '12'] },
  { id: 'general', name: 'General / Compulsory', nepaliName: 'साधारण / अनिवार्य', description: 'Compulsory national subjects for Grades 6 through 10, plus compulsory English, Nepali, and Social Studies for 11-12', applicableGrades: ['6', '7', '8', '9', '10', '11', '12'] },
];

const RAW_SUBJECTS: Subject[] = [
  ...GRADE12_SCIENCE_SUBJECTS,
  ...GRADE12_MANAGEMENT_SUBJECTS,
  ...GRADE11_SCIENCE_SUBJECTS,
  ...GRADE11_MANAGEMENT_SUBJECTS,
  ...HUMANITIES_EDUCATION_LAW_SUBJECTS,
  ...SEE_GRADE10_SUBJECTS,
  ...BASIC_SECONDARY_SUBJECTS,
];

export const SUBJECTS: Subject[] = RAW_SUBJECTS.filter(
  (s, idx, self) => self.findIndex((item) => item.id === s.id) === idx
);

const RAW_CHAPTERS: Chapter[] = [
  ...GRADE12_SCIENCE_CHAPTERS,
  ...GRADE12_MANAGEMENT_CHAPTERS,
  ...GRADE11_SCIENCE_CHAPTERS,
  ...GRADE11_ENGLISH_CHAPTERS,
  ...GRADE12_ENGLISH_CHAPTERS,
  ...GRADE11_NEPALI_CHAPTERS,
  ...GRADE12_NEPALI_CHAPTERS,
  ...GRADE11_MANAGEMENT_CHAPTERS,
  ...HUMANITIES_EDUCATION_LAW_CHAPTERS,
  ...SEE_GRADE10_CHAPTERS,
  ...BASIC_SECONDARY_CHAPTERS,
  ...CDC_CURRICULUM_CATALOGUE_CHAPTERS,
];

export const CHAPTERS: Chapter[] = RAW_CHAPTERS.filter(
  (c, idx, self) => self.findIndex((item) => item.id === c.id && item.subjectId === c.subjectId) === idx
);
