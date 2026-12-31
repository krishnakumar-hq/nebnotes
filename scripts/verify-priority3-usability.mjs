import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const read = (file) => readFileSync(resolve(process.cwd(), file), 'utf8');
const grade = read('web/app/grades/[grade]/GradeDetailClient.tsx');
const subject = read('web/app/subjects/[subjectId]/SubjectDetailPageContent.tsx');
const searchModal = read('web/components/SearchModal.tsx');
const searchApi = read('web/app/api/search/route.ts');
const reader = read('web/app/subjects/[subjectId]/chapters/[chapterId]/ChapterNotesReaderClient.tsx');
const calendar = read('web/app/calendar/CalendarClient.tsx');
const calendarTypes = read('shared/types/calendar.ts');
const calendarMonth = read('web/components/calendar/CalendarMonthGrid.tsx');
const calendarWeek = read('web/components/calendar/CalendarWeekView.tsx');
const calendarDay = read('web/components/calendar/CalendarDayView.tsx');
const calendarModal = read('web/components/calendar/CalendarDayModal.tsx');
const notices = read('web/app/notices/NoticesPageContent.tsx');
const dashboard = read('web/app/dashboard/DashboardClient.tsx');
const packageJson = JSON.parse(read('package.json'));

assert.match(grade, /subjectQuery/);
assert.match(grade, /subject\.cdcCurriculumCode/);
assert.match(grade, /HIGHER_SECONDARY_STREAMS/);
assert.match(grade, /subjectMatchesCategoryFilter/);
assert.match(grade, /aria-label="Search subjects by name or curriculum code"/);

assert.match(subject, /chapterQuery/);
assert.match(subject, /curriculumRef/);
assert.match(subject, /searchedSections/);
assert.match(subject, /Clear chapter search and filters/);
assert.match(subject, /useStaticContentVisibility/);
assert.match(subject, /hiddenIds\.has/);

assert.match(searchModal, /streamFilter/);
assert.match(searchModal, /params\.set\('stream', streamFilter\)/);
assert.match(searchModal, /Higher secondary stream filter/);
assert.match(searchApi, /subjectBelongsToStream/);
assert.match(searchApi, /findSubjectForAcademicScope/);
assert.match(searchApi, /Invalid academic stream parameter/);
assert.match(searchApi, /getHiddenSchoolContentIds/);
assert.match(searchApi, /getHiddenCsitSourceIds/);
assert.match(searchApi, /publicCsitIds/);

assert.match(reader, /nebnotes:reading-font-size:v1/);
assert.match(reader, /storedSize === 'base' \|\| storedSize === 'lg' \|\| storedSize === 'xl'/);
assert.match(reader, /Use extra large reading text size/);
assert.match(reader, /const prevChapter =/);
assert.match(reader, /const nextChapter =/);
assert.match(reader, /hiddenStaticContentIds/);

assert.match(calendar, /nebnotes:calendar-preferences:v1/);
assert.match(calendar, /JSON.stringify\(\{ systemMode: language === 'ne' \? 'BS' : 'AD', language \}\)/);
assert.match(calendar, /useState<CalendarViewType \| 'converter'>\('month'\)/);
assert.doesNotMatch(calendar, /saved\.viewType|setViewType\('agenda'\)/);
assert.match(calendar, /calendarPreferencesReady/);
assert.match(calendar, /savedLanguage: CalendarLanguage = saved\.language === 'ne' \? 'ne' : 'en'/);
assert.match(calendar, /setSystemMode\(savedLanguage === 'ne' \? 'BS' : 'AD'\)/);
assert.match(calendar, /CalendarDayView/);
assert.match(calendar, /id: 'day'/);
assert.doesNotMatch(calendar, /language === 'both'|saved\.language === 'both'/);
assert.match(calendarTypes, /CalendarLanguage = 'en' \| 'ne'/);
assert.match(calendarTypes, /'month' \| 'week' \| 'day' \| 'agenda'/);
assert.match(calendarMonth, /aria-label=/);
assert.match(calendarMonth, /WEEKDAYS_SHORT_EN/);
assert.match(calendarWeek, /selectedDate: string \| null/);
assert.match(calendarDay, /Events and deadlines/);
assert.match(calendarModal, /aria-modal="true"/);
assert.match(calendarModal, /popstate/);

assert.match(notices, /noticeQuery/);
assert.match(notices, /showHistoricalNotices/);
assert.match(notices, /notice\.status === 'active'/);
assert.match(notices, /Include archived and expired notices/);
assert.match(notices, /notice\.details/);
assert.match(notices, /PublishedContentFeed/);

assert.match(dashboard, /ACADEMIC_CALENDAR_EVENTS/);
assert.match(dashboard, /Asia\/Kathmandu/);
assert.match(dashboard, /upcomingCalendarEvents/);
assert.match(dashboard, /event\.status !== 'Completed'/);
assert.match(dashboard, /href="\/calendar"/);
assert.match(dashboard, /href="\/model-papers"/);
assert.match(dashboard, /href="\/important-questions"/);
assert.match(dashboard, /href="\/notices"/);

assert.match(packageJson.scripts.test, /verify-priority3-usability\.mjs/);
assert.equal(packageJson.scripts['test:priority3-usability'], 'node scripts/verify-priority3-usability.mjs');

console.log('Priority 3 usability regression checks passed.');
