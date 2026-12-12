export interface OfficialPortal {
  name: string;
  url: string;
  description: string;
  isOfficialGov: boolean;
}

export interface SmsInstruction {
  provider: string;
  format: string;
  shortcode: string;
  example: string;
}

export interface ResultItem {
  id: string;
  title: string;
  examination: 'SEE Grade 10' | 'NEB Grade 11' | 'NEB Grade 12' | 'Grade Increment / Supplementary' | 'Retotaling & Rechecking';
  grade: '10' | '11' | '12';
  academicYearBS: string;
  academicYearAD: string;
  publicationStatus: 'Published' | 'Awaited' | 'Scheduled Window' | 'Notice Issued';
  publishedDateBS: string;
  publishedDateAD: string;
  officialPortals: OfficialPortal[];
  smsInstructions: SmsInstruction[];
  ivrNumber?: string;
  instructions: string[];
  summary: string;
  recheckingInfo?: {
    deadlineBS: string;
    deadlineAD: string;
    feePerSubjectNPR: number;
    portalUrl: string;
    procedure: string;
  };
  gradingSystemSummary: string;
}

import { EDITOR_STUDIO_PLATFORM_RESULTS } from './editorGeneratedStudioPlatformResults';

import { EDITOR_STUDIO_PLATFORM_RESULTS } from './editorGeneratedStudioPlatformResults';

import { EDITOR_STUDIO_PLATFORM_RESULTS } from './editorGeneratedStudioPlatformResults';

export const OFFICIAL_RESULTS: ResultItem[] = [
  ...EDITOR_STUDIO_PLATFORM_RESULTS,
  ...EDITOR_STUDIO_PLATFORM_RESULTS,
  ...EDITOR_STUDIO_PLATFORM_RESULTS,
  {
    id: 'res-g12-annual-2083',
    title: 'NEB Grade 12 Annual Examination Results (2083 / 2084)',
    examination: 'NEB Grade 12',
    grade: '12',
    academicYearBS: '2083',
    academicYearAD: '2026',
    publicationStatus: 'Scheduled Window',
    publishedDateBS: '२०८४ साउन / भाद्र (अपेक्षित कार्यतालिका)',
    publishedDateAD: 'August 2027 (Scheduled Window)',
    officialPortals: [
      {
        name: 'Nepal Telecom NEB Results Portal',
        url: 'https://neb.ntc.net.np',
        description: 'Official telecom web portal for marksheet and GPA retrieval with symbol number & date of birth.',
        isOfficialGov: true,
      },
      {
        name: 'National Examinations Board Official Site',
        url: 'https://neb.gov.np',
        description: 'Board press release, statistics, and official gazette PDFs.',
        isOfficialGov: true,
      },
    ],
    smsInstructions: [
      {
        provider: 'Nepal Telecom (NTC)',
        format: 'NEB <Space> <Symbol_Number>',
        shortcode: '1600',
        example: 'NEB 12345678 to 1600',
      },
      {
        provider: 'Sparrow SMS',
        format: 'NEB <Space> <Symbol_Number>',
        shortcode: '35001',
        example: 'NEB 12345678 to 35001',
      },
    ],
    ivrNumber: 'Dial 1601 from NTC phone and follow interactive voice prompts',
    instructions: [
      'Visit the official Nepal Telecom portal at https://neb.ntc.net.np.',
      'Enter your exact Symbol Number as printed on your NEB Admit Card.',
      'Enter your Date of Birth in Bikram Sambat format (YYYY/MM/DD).',
      'Click Submit to view your subject-wise Letter Grade, Grade Point (GP), and cumulative GPA.',
      'Print or save your web ledger copy for provisional college admissions.',
    ],
    summary:
      'Official Grade 12 board examination results are published by the National Examinations Board (NEB) Sanothimi, Bhaktapur. Marksheets with complete subject-wise grade points are accessible via web, SMS, and IVR.',
    recheckingInfo: {
      deadlineBS: '१५ दिनभित्र (नतिजा प्रकाशन भएको मितिबाट)',
      deadlineAD: 'Within 15 days of official result publication',
      feePerSubjectNPR: 500,
      portalUrl: 'https://neb.gov.np',
      procedure:
        'Students seeking retotaling must submit the application online through NEB portal or at the respective Province Examination Office with the prescribed fee voucher.',
    },
    gradingSystemSummary:
      'Letter Grading System: 90-100% (A+ / 4.0), 80-89% (A / 3.6), 70-79% (B+ / 3.2), 60-69% (B / 2.8), 50-59% (C+ / 2.4), 40-49% (C / 2.0), 35-39% (D / 1.6), Below 35% (NG - Non-Graded). Minimum 35% in theory and 40% in internal/practical required to obtain pass grade.',
  },
  {
    id: 'res-g11-annual-2083',
    title: 'NEB Grade 11 Annual Examination Results & Internal Ledger',
    examination: 'NEB Grade 11',
    grade: '11',
    academicYearBS: '2083',
    academicYearAD: '2026',
    publicationStatus: 'Scheduled Window',
    publishedDateBS: '२०८४ असार / साउन',
    publishedDateAD: 'July 2027 (School-Level Certification)',
    officialPortals: [
      {
        name: 'National Examinations Board Portal',
        url: 'https://neb.gov.np',
        description: 'NEB guidelines for Grade 11 institutional examination processing.',
        isOfficialGov: true,
      },
    ],
    smsInstructions: [],
    instructions: [
      'As per current CDC & NEB regulations, Grade 11 examinations are administered by respective higher secondary schools under NEB-approved model grids.',
      'Results and consolidated marksheets are distributed directly by the school administration.',
      'Final verified registration records are synchronized with the central NEB database for Grade 12 board eligibility.',
    ],
    summary:
      'Grade 11 annual evaluations are administered under institutional guidelines prescribed by NEB. Results are formally compiled by individual schools and certified with the central examination ledger.',
    gradingSystemSummary:
      'Grading standard conforms to the revised Letter Grading Directive 2078 (A+, A, B+, B, C+, C, D, NG).',
  },
  {
    id: 'res-see-grade10-2083',
    title: 'SEE (Class 10) Secondary Education Examination Results',
    examination: 'SEE Grade 10',
    grade: '10',
    academicYearBS: '2083',
    academicYearAD: '2026',
    publicationStatus: 'Scheduled Window',
    publishedDateBS: '२०८४ असार (अपेक्षित कार्यतालिका)',
    publishedDateAD: 'June / July 2027 (Scheduled Window)',
    officialPortals: [
      {
        name: 'Office of Controller of Examinations (SEE)',
        url: 'https://www.see.gov.np',
        description: 'Official SEE board portal with school ledger download and statistics.',
        isOfficialGov: true,
      },
      {
        name: 'Nepal Telecom SEE Portal',
        url: 'https://see.ntc.net.np',
        description: 'High-speed result query portal with symbol number and DOB.',
        isOfficialGov: true,
      },
    ],
    smsInstructions: [
      {
        provider: 'Nepal Telecom (NTC)',
        format: 'SEE <Space> <Symbol_Number>',
        shortcode: '1600',
        example: 'SEE 01234567A to 1600',
      },
    ],
    ivrNumber: 'Dial 1600 from any NTC PSTN or mobile phone',
    instructions: [
      'Go to the official portal https://see.ntc.net.np or https://www.see.gov.np.',
      'Type your full Symbol Number with alphabet character suffix (e.g. 01234567A).',
      'Provide your Date of Birth in Bikram Sambat.',
      'Review your grades across compulsory and elective subjects.',
    ],
    summary:
      'Secondary Education Examination (SEE) Class 10 results are declared by the Office of the Controller of Examinations, Sanothimi Bhaktapur. Certified marksheets are issued for Grade 11 enrollment across Science, Management, Humanities, Education, and Law streams.',
    recheckingInfo: {
      deadlineBS: 'नतिजा प्रकाशित भएको १५ दिनभित्र',
      deadlineAD: 'Within 15 days of official publication',
      feePerSubjectNPR: 500,
      portalUrl: 'https://www.see.gov.np',
      procedure:
        'Submit formal retotaling form through district Education Development and Coordination Unit (EDCU) or direct online portal.',
    },
    gradingSystemSummary:
      'SEE uses Letter Grading Directive with minimum 35 marks in theory (Grade D) required to avoid Non-Graded (NG) status in every subject.',
  },
  {
    id: 'res-g12-supplementary-2083',
    title: 'Grade 12 Grade Increment (Supplementary) Examination Results',
    examination: 'Grade Increment / Supplementary',
    grade: '12',
    academicYearBS: '2083',
    academicYearAD: '2026',
    publicationStatus: 'Notice Issued',
    publishedDateBS: '२०८३ असोज / कार्तिक',
    publishedDateAD: 'October 2026',
    officialPortals: [
      {
        name: 'NEB Results Service',
        url: 'https://neb.ntc.net.np',
        description: 'Supplementary exam ledger query.',
        isOfficialGov: true,
      },
      {
        name: 'NEB Board Portal',
        url: 'https://neb.gov.np',
        description: 'Official notice on upgraded transcripts.',
        isOfficialGov: true,
      },
    ],
    smsInstructions: [
      {
        provider: 'NTC SMS',
        format: 'NEB <Space> <Symbol_Number>',
        shortcode: '1600',
        example: 'NEB 12345678 to 1600',
      },
    ],
    instructions: [
      'Students who appeared in the Grade Increment exam in up to two subjects can check their updated GPA.',
      'Collect the final consolidated transcript from NEB Province Examination Offices after result verification.',
    ],
    summary:
      'Supplementary / Grade Increment examination results for students upgrading their Non-Graded (NG) marks in up to two subjects.',
    gradingSystemSummary:
      'Upgraded scores replace previous NG ratings on the permanent academic transcript.',
  },
];
