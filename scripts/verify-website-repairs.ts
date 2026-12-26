import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { filterCourseWideResources } from '../shared/data/bachelors/resourceAccessPolicy';

const root = resolve(__dirname, '..');
const read = (path: string) => readFileSync(resolve(root, path), 'utf8');

const resources = [
  { id: 'unit-1', unitNumber: 1 },
  { id: 'unit-2', unitNumber: 2 },
  { id: 'csc115-practicals', unitNumber: undefined },
];
assert.deepEqual(filterCourseWideResources(resources, false).map((item) => item.id), ['unit-1']);
assert.deepEqual(filterCourseWideResources(resources, true).map((item) => item.id), resources.map((item) => item.id));

const api = read('web/app/api/bachelors/resources/route.ts');
assert.match(api, /verifyVerifiedStudentRequest\(req\.headers\)/, 'protected unit API authentication');
assert.match(api, /filterCourseWideResources\(/, 'course-wide public resource filter');
assert.doesNotMatch(api, /publicCsc115Practicals|publicPracticalIds/, 'no public practical exception');
const storageRules = read('storage.rules');
assert.match(storageRules, /match \/bachelors\/protected\/\{allPaths=\*\*\}[\s\S]*?allow read: if isEmailVerified\(\) \|\| isAdmin\(\);/);

const subjectPage = read('web/app/subjects/[subjectId]/page.tsx');
assert.doesNotMatch(subjectPage, /पाठ्यक्रम अवलोकन|g12-nepali-curriculum-table/);
const home = read('web/app/HomeClient.tsx');
assert.doesNotMatch(home, /MiniNepalCalendar|ACADEMIC_CALENDAR_EVENTS|Nepal Academic Calendar/);
assert.ok(home.includes('href="/bachelors/csit"'), 'TU B.Sc. CSIT remains directly linked in the homepage hero');
assert.match(home, /TU B\.Sc\. CSIT/);
assert.doesNotMatch(home, /Authoritative Platform|सिक्ने नयाँ तरिका, सफलताको सुनौलो बाटो/);
assert.ok(home.includes("NepaliDate.today('Asia/Kathmandu')"), 'homepage date is calculated in Nepal time');
assert.match(home, /TODAY&apos;S DATE · आजको मिति/);
assert.match(home, /toNepaliDigits\(nepaliToday\.day\)/);
assert.match(home, /window\.setInterval\(refreshNepalDate, 60_000\)/);
assert.match(home, /toLocaleDateString\('en-US'/, 'English calendar date is formatted explicitly');
const quickAccessStart = home.indexOf('<section aria-labelledby="quick-start-heading"');
const quickAccessEnd = home.indexOf('</section>', quickAccessStart);
assert.ok(quickAccessStart >= 0 && quickAccessEnd > quickAccessStart, 'homepage quick-access card exists');
const quickAccess = home.slice(quickAccessStart, quickAccessEnd);
assert.match(quickAccess, /href="\/subjects"/, 'Chapter Notes opens the subject and chapter directory');
assert.match(quickAccess, /href="\/solutions\?type=mcq#question-bank-mcq-practice"/, 'Practice Questions opens filtered MCQ practice');
assert.match(quickAccess, /href="\/contact#contact-form"/, 'Contact Us targets the feedback form');
assert.doesNotMatch(quickAccess, /href="\/grades"|href="\/bachelors\/csit"|Start from your curriculum|School &amp; University Directories/);
assert.match(home, /bg-white hover:bg-\[#F1F7F3\]/, 'Explore All Grades uses a light neutral/green treatment');
assert.doesNotMatch(home, /Ctrl \/ ⌘ K/, 'homepage search button hides the keyboard shortcut hint');
const navbarSearch = read('web/components/Navbar.tsx');
assert.doesNotMatch(navbarSearch, /Ctrl\/Command\+K/, 'navbar search tooltip hides the keyboard shortcut hint');
assert.match(navbarSearch, /event\.metaKey \|\| event\.ctrlKey/);
assert.match(navbarSearch, /event\.key\.toLowerCase\(\) === 'k'/, 'Ctrl/Command+K search shortcut remains functional');
assert.match(home, /bg-\[#2E7D32\] hover:bg-\[#1B5E20\] text-white/, 'TU B.Sc. CSIT uses a solid dark-green background with white text');
const solutions = read('web/app/solutions/page.tsx');
assert.match(solutions, /useState\(initialType === 'mcq'\)/, 'MCQ filter opens the attempt panel by default');
assert.match(solutions, /setMcqPracticeOpen\(nextType === 'mcq'\)/, 'MCQ filter keeps the attempt panel open');
assert.match(solutions, /id="question-bank-mcq-practice"/, 'MCQ practice anchor exists');
const contactPage = read('web/app/contact/page.tsx');
assert.match(contactPage, /id="contact-form"/, 'contact form has a direct scroll target');
const miniCalendar = read('web/components/calendar/MiniNepalCalendar.tsx');
assert.match(miniCalendar, /getCurrentNepalDate/);
assert.match(miniCalendar, /generateBSMonthGrid/);
assert.match(miniCalendar, /Previous month/);
assert.match(miniCalendar, /Next month/);

const layout = read('web/app/layout.tsx');
const siteIdentity = read('web/lib/siteIdentity.ts');
assert.match(siteIdentity, /neb-notes-logo\.png/, 'official logo remains referenced by homepage Organization structured data');
assert.match(layout, /favicon\.ico/);
assert.match(layout, /apple-touch-icon\.png/);
assert.ok(existsSync(resolve(root, 'web/public/favicon-16x16.png')));
assert.ok(existsSync(resolve(root, 'web/public/favicon-32x32.png')));
assert.match(layout, /og-nebnotes\.png/);
assert.match(read('web/app/not-found.tsx'), /Page not found/);
const png = readFileSync(resolve(root, 'web/public/og-nebnotes.png'));
assert.equal(png.readUInt32BE(16), 1200);
assert.equal(png.readUInt32BE(20), 630);
const navbar = read('web/components/Navbar.tsx');
assert.match(navbar, /Student Dashboard/);
assert.match(navbar, /Primary navigation/);
assert.match(navbar, /Exam Preparation/);
assert.match(navbar, /href="\/notices"/);
const login = read('web/app/auth/login/LoginClient.tsx');
assert.match(login, /Secure Administrator Sign In/);

console.log('Website repair regressions passed.');
