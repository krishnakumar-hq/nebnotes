import type { ManagedContentAttachment, ManagedContentBlock } from '../data/managedSiteContent';

export type BachelorResourceType =
  | 'notes'
  | 'textbook_questions'
  | 'solved_questions'
  | 'practical_lab'
  | 'assignments'
  | 'mcqs'
  | 'important_questions'
  | 'past_questions'
  | 'resources';

export type BachelorCourseNature = 'Theory + Lab' | 'Theory' | 'Project' | 'Internship';

export type BachelorCourseCategory = 'compulsory' | 'elective';

export interface CurriculumProvenance {
  sourceDocument: string;
  sourceUrl: string;
  verificationDate: string;
  institutionReference: string;
  notes?: string;
}

export interface GradingScaleEntry {
  grade: string;
  range: string;
  gradePoint: number;
  remarks: string;
}

export interface CurriculumProfile {
  id: string;
  programmeId: string;
  displayLabel: string;
  curriculumVersion: string;
  effectiveYear: string;
  totalCredits: number;
  totalMarks: number;
  classHoursSummary: string[];
  evaluationSummary: string[];
  gradingScale: GradingScaleEntry[];
  provenance: CurriculumProvenance;
}

export interface AcademicYearGroup {
  yearNumber: 1 | 2 | 3 | 4;
  title: string;
  subtitle: string;
  semesters: number[];
}

export interface BachelorProgramme {
  id: string;
  slug: string;
  title: string;
  shortTitle: string;
  formalDegreeName: string;
  durationYears: number;
  totalSemesters: number;
  totalCredits: number;
  totalMarks: number;
  description: string;
  objectives: string[];
  admissionEligibilitySummary: string[];
  academicYears: AcademicYearGroup[];
  activeCurriculumProfileId: string;
  isImplemented: boolean;
}

export interface ElectiveGroupDefinition {
  groupId: string;
  title: string;
  chooseCount: number;
  creditsPerElective: number;
  fullMarksPerElective: number;
  courseIds: string[];
}

export interface BachelorSemester {
  id: string;
  curriculumProfileId: string;
  programmeId: string;
  semesterNumber: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8;
  slug: string;
  title: string;
  romanTitle: string;
  academicYear: 1 | 2 | 3 | 4;
  totalCredits: number;
  totalFullMarks: number;
  compulsoryCourseIds: string[];
  electiveGroups: ElectiveGroupDefinition[];
}

export interface BachelorCourseUnit {
  id: string;
  courseId: string;
  unitNumber: number;
  slug: string;
  title: string;
  lectureHours?: number;
  topics: string[];
  topicsRaw: string;
}

export interface MarksBreakdown {
  external?: number;
  practical?: number;
  internal?: number;
  raw: string;
}

export interface StructuredCourseGuideline {
  title: string;
  items: string[];
}

export interface BachelorCourse {
  id: string;
  slug: string;
  programmeId: string;
  curriculumProfileId: string;
  semesterNumber: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8;
  courseCode: string;
  alternateCourseCodes?: string[];
  title: string;
  creditHours: number;
  fullMarks: number;
  marksBreakdown: MarksBreakdown;
  passMarksRaw: string;
  nature: BachelorCourseNature;
  category: BachelorCourseCategory;
  electiveGroup?: string;
  theoryHoursPerWeek?: number;
  labHoursPerWeek?: number;
  prerequisites?: string;
  description: string;
  objectives: string[];
  learningOutcomes?: string[];
  units: BachelorCourseUnit[];
  structuredGuidelines?: StructuredCourseGuideline[];
  laboratoryWork?: string;
  textBooks: string[];
  referenceBooks: string[];
  syllabusStatus: 'verified_complete' | 'verified_structure_only';
  sourcePages?: string;
}

export interface BachelorResourceQuestion {
  question: string;
  marks?: number;
  answer?: string;
  options?: string[];
  correctIndex?: number;
}

export interface BachelorResourceAttachment extends ManagedContentAttachment {
  fileType?: string;
}

export interface BachelorCourseResource {
  id: string;
  programmeId: string;
  curriculumProfileId: string;
  semesterNumber: number;
  courseId: string;
  unitId?: string;
  unitNumber?: number;
  resourceType: BachelorResourceType;
  title: string;
  summary?: string;
  content: string;
  questions?: BachelorResourceQuestion[];
  attachments?: BachelorResourceAttachment[];
  blocks?: ManagedContentBlock[];
  status: 'draft' | 'needs_review' | 'verified' | 'published' | 'unpublished' | 'archived';
  author: string;
  updatedAt: string;
  source?: 'cloudflare-d1' | 'legacy-firestore' | 'static' | 'server-static';
  version?: number;
  restoreVersion?: boolean;
}

export interface StudentBachelorState {
  programmeId: string;
  curriculumProfileId: string;
  currentSemester: number;
  savedCourseIds: string[];
  savedResourceIds: string[];
  completedUnitIds: string[];
  recentCourseIds: string[];
  updatedAt?: string;
}
