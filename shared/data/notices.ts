export type NoticeCategory =
  | 'Platform Announcements'
  | 'NEB Notices'
  | 'SEE Notices'
  | 'Examination Updates'
  | 'Scholarship Notices'
  | 'Important Educational Announcements'
  | 'General Student Notices';

export interface NoticeItem {
  id: string;
  slug: string;
  title: string;
  nepaliTitle?: string;
  summary: string;
  details?: string;
  category: NoticeCategory;
  publishedAtBS: string;
  publishedAtAD: string;
  publishedAtISO: string;
  updatedAtBS?: string;
  updatedAtAD?: string;
  image?: string;
  source: string;
  sourceUrl?: string;
  attachmentUrl?: string;
  pinned: boolean;
  status: 'active' | 'archived' | 'expired';
  badgeLabel?: string;
}

import { EDITOR_STUDIO_PLATFORM_NOTICES } from './editorGeneratedStudioPlatformNotices';

import { EDITOR_STUDIO_PLATFORM_NOTICES } from './editorGeneratedStudioPlatformNotices';

import { EDITOR_STUDIO_PLATFORM_NOTICES } from './editorGeneratedStudioPlatformNotices';

export const NOTICES: NoticeItem[] = [
  ...EDITOR_STUDIO_PLATFORM_NOTICES,
  ...EDITOR_STUDIO_PLATFORM_NOTICES,
  ...EDITOR_STUDIO_PLATFORM_NOTICES,
  {
    id: 'notice-2083-08-07-website-coming-soon',
    slug: 'website-coming-soon',
    title: 'NEB Notes Nepal Website Coming Soon',
    nepaliTitle: 'एनईबी नोट्स नेपाल वेबसाइट चाँडै आउँदैछ — तयारी जारी',
    summary:
      'Your learning destination is getting ready! NEB Notes Nepal is bringing students a better, more accessible way to explore study notes, learning resources, practice materials, and educational content.',
    details:
      'Welcome to NEB Notes Nepal — your premier digital learning companion for school and higher secondary education in Nepal.\n\n' +
      'Our platform is being engineered to empower students across Nepal with verified, curriculum-aligned study materials from Grade 6 to Grade 12.\n\n' +
      '### What You Will Find on NEB Notes Nepal:\n' +
      '• **Official Nepal Curriculum Alignment:** All notes, syllabus structures, and marking grids are aligned with Curriculum Development Centre (CDC) and National Examinations Board (NEB) standards.\n' +
      '• **Comprehensive Stream Coverage:** Specialized subject materials for Science, Management, Humanities, Education, and Law streams, plus compulsory general courses.\n' +
      '• **Step-by-Step Solved Numericals:** Complete derivations, formula selection, SI unit rigor, and intermediate working for Physics, Chemistry, Mathematics, and Accounting.\n' +
      '• **Board Blueprint Trends & Model Sets:** Authentic question banks, specification grids, marking schemes, and time-management strategies.\n' +
      '• **Interactive Active Recall:** Chapter-wise MCQs with instant feedback, explanations, and key learning takeaways.\n\n' +
      '### Official Channels & Contact Information:\n' +
      '• Facebook: https://www.facebook.com/share/14oKZmyumpr/\n' +
      '• Instagram: https://www.instagram.com/nebnotesnepal/ (@nebnotesnepal)\n' +
      '• TikTok: https://www.tiktok.com/@nebnotesnepal?_r=1&_t=ZS-9AqOcCDX5gA (@nebnotesnepal)\n' +
      '• Email: nebnotes1@gmail.com\n' +
      '• Official Web: https://nebnotes.pages.dev\n\n' +
      'Stay Connected. Stay Ready. Keep Learning.',
    category: 'Platform Announcements',
    publishedAtBS: '२०८३ मंसिर ७',
    publishedAtAD: 'November 22, 2026',
    publishedAtISO: '2026-11-22T08:00:00+05:45',
    image: '/notices/website-coming-soon.jpg',
    source: 'NEB Notes Nepal Editorial Directorate',
    sourceUrl: 'https://nebnotes.pages.dev',
    pinned: true,
    status: 'active',
    badgeLabel: 'Official Announcement',
  },
  {
    id: 'notice-neb-2083-exam-schedule',
    slug: 'neb-annual-exam-schedule-2083-2084',
    title: 'NEB Annual Academic & Examination Schedule Published',
    nepaliTitle: 'राष्ट्रिय परीक्षा बोर्ड (NEB) वार्षिक परीक्षा कार्यतालिका सम्बन्धी सूचना',
    summary:
      'National Examinations Board (NEB), Sanothimi Bhaktapur has published the official operational calendar for Grade 11 and 12 examinations for academic year 2083/2084.',
    details:
      'The National Examinations Board (NEB) has released the annual academic and examination operation routine.\n\n' +
      'Key Deadlines and Windows:\n' +
      '• Registration form submission deadline for Grade 11: End of Poush 2083.\n' +
      '• Examination application form submission for Grade 12: End of Magh 2083.\n' +
      '• Internal assessment and practical examination marks entry: By Falgun end, 2083.\n' +
      '• Class 12 Board Examination period: Scheduled from the second week of Baishakh 2084.\n' +
      '• Class 11 Examination period: Conducted by schools under NEB guidelines in Jestha 2084.\n\n' +
      'All school administrations, teachers, and students are advised to adhere strictly to the published timeline.',
    category: 'NEB Notices',
    publishedAtBS: '२०८३ कार्तिक १५',
    publishedAtAD: 'October 31, 2026',
    publishedAtISO: '2026-10-31T10:00:00+05:45',
    source: 'National Examinations Board (NEB), Sanothimi, Bhaktapur',
    sourceUrl: 'https://neb.gov.np/detail/225',
    pinned: false,
    status: 'active',
    badgeLabel: 'Board Notice',
  },
  {
    id: 'notice-see-2083-registration',
    slug: 'see-grade-10-exam-application-form-notice',
    title: 'SEE Grade 10 Examination Registration & Application Notice',
    nepaliTitle: 'माध्यमिक शिक्षा परीक्षा (SEE) कक्षा १० परीक्षा आवेदन फाराम सम्बन्धी सूचना',
    summary:
      'Office of the Controller of Examinations (SEE), Sanothimi has issued the official notification regarding registration and exam application forms for SEE 2083.',
    details:
      'The National Examination Board, Secondary Education Examination (SEE) Office of the Controller of Examinations, Sanothimi, Bhaktapur notifies all regular and grade-increment students regarding the submission of examination application forms for the upcoming Secondary Education Examination (SEE).\n\n' +
      'Important Details:\n' +
      '• Applicable to students regularly studying in Grade 10 in recognized schools.\n' +
      '• Schools must verify student symbols, names, and date of birth according to school register before forwarding.\n' +
      '• The final date for submission without late fee is Mangsir end, 2083.\n' +
      '• Official reference portal: https://www.see.gov.np/content/78/',
    category: 'SEE Notices',
    publishedAtBS: '२०८३ असोज २५',
    publishedAtAD: 'October 11, 2026',
    publishedAtISO: '2026-10-11T09:00:00+05:45',
    source: 'Office of the Controller of Examinations, Sanothimi',
    sourceUrl: 'https://www.see.gov.np',
    pinned: false,
    status: 'active',
    badgeLabel: 'SEE Update',
  },
];

export function getNotices(filter?: { category?: NoticeCategory; activeOnly?: boolean }): NoticeItem[] {
  let list = [...NOTICES];
  if (filter?.category) {
    list = list.filter((n) => n.category === filter.category);
  }
  if (filter?.activeOnly) {
    list = list.filter((n) => n.status === 'active');
  }
  // Sort: pinned first, then newest publishedAtISO descending
  return list.sort((a, b) => {
    if (a.pinned && !b.pinned) return -1;
    if (!a.pinned && b.pinned) return 1;
    return new Date(b.publishedAtISO).getTime() - new Date(a.publishedAtISO).getTime();
  });
}

export function getNoticeBySlug(slug: string): NoticeItem | undefined {
  return NOTICES.find((n) => n.slug === slug || n.id === slug);
}

export function getLatestNotice(): NoticeItem {
  return getNotices({ activeOnly: true })[0];
}
