import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import {
  getPaperDisplayTitle,
  getPaperSourcePresentation,
  getPaperTypeLabel,
} from '../web/lib/contentSourcePresentation';

const read = (path: string) => readFileSync(path, 'utf8');

for (const url of [
  'https://www.collegenp.com/uploads/paper.pdf',
  'https://www.readersnepal.com/neb-class-11-account-solved-model-questions-and-numericals',
]) {
  const presentation = getPaperSourcePresentation(url);
  assert.equal(presentation.kind, 'third_party', `${url} must be identified as a third-party source`);
  assert.equal(presentation.label, 'Third-party source', 'Public third-party labels do not expose hosting-company names');
  assert.equal(presentation.host, new URL(url).hostname, 'Exact external host remains available in source metadata');
  assert.equal(presentation.url, new URL(url).toString(), 'Exact source URL remains available for source records and review');
  assert.doesNotMatch(presentation.label, /collegenp|readersnepal|hupen/i, 'Public label does not contain hosting brands');
}

assert.equal(getPaperSourcePresentation('https://neb.gov.np/').kind, 'institution_portal');
const possibleTextbook = getPaperSourcePresentation('https://hupen.com.np/files/Class-9-Book-Compulsory-Math_1754408454.pdf');
assert.equal(possibleTextbook.kind, 'possible_textbook');
assert.equal(possibleTextbook.url, undefined);
const seeGrade10Textbook = getPaperSourcePresentation('https://hupen.com.np/files/Class-10-Book-Compulsory-Math_1754404535.pdf');
assert.equal(seeGrade10Textbook.kind, 'possible_textbook');
assert.equal(seeGrade10Textbook.url, undefined);
assert.match(possibleTextbook.description, /model question paper/i);
const physicsBook = getPaperSourcePresentation('https://www.collegenp.com/uploads/pdf/2026/06/neb-class-11-physics-book.pdf');
assert.equal(physicsBook.kind, 'possible_textbook');
assert.equal(physicsBook.url, undefined);
const gradeSevenTextbookReference = getPaperSourcePresentation(
  'https://s3-np1.datahub.com.np/veda-app/assets/806203/downloads/2023-04-27/H7b5tAFrXUVqfro7-1682585903.pdf',
  'Grade 7 Science textbook (p. 364) and specification grid (p. 368)',
);
assert.equal(gradeSevenTextbookReference.kind, 'possible_textbook');
assert.equal(gradeSevenTextbookReference.url, undefined);
assert.equal(getPaperSourcePresentation('javascript:alert(1)').kind, 'missing');
assert.equal(getPaperSourcePresentation('javascript:alert(1)').url, undefined);
assert.equal(getPaperSourcePresentation('https://www.collegenp.com/paper.pdf').url, 'https://www.collegenp.com/paper.pdf');
assert.equal(getPaperSourcePresentation('https://moecdc.gov.np/').kind, 'institution_portal');
assert.equal(
  getPaperSourcePresentation('http://lib.moecdc.gov.np/elibrary/pages/download.php?direct=1&ext=pdf').kind,
  'institution_document',
);
assert.match(getPaperSourcePresentation('https://neb.gov.np/').description, /not the specific paper/i);
assert.match(getPaperSourcePresentation('https://www.collegenp.com/paper.pdf').description, /external source/i);

const thirdParty = getPaperSourcePresentation('https://www.collegenp.com/paper.pdf');
assert.equal(
  getPaperDisplayTitle('NEB Official Sample Question Paper 2080', thirdParty),
  'Sample Question Paper 2080',
);
const institutionalPdf = getPaperSourcePresentation('https://neb.gov.np/files/sample.pdf');
assert.equal(
  getPaperDisplayTitle('NEB Official Sample Question Paper 2080', institutionalPdf),
  'Sample Question Paper 2080',
);
assert.equal(getPaperTypeLabel('neb_official_sample'), 'Sample / model paper');
assert.doesNotMatch(getPaperTypeLabel('neb_official_sample'), /official/i);

const modelPage = read('web/app/model-papers/page.tsx');
const subjectPage = read('web/app/subjects/page.tsx');
const aboutPage = read('web/app/about/page.tsx');
const termsPage = read('web/app/terms/page.tsx');
const footer = read('web/components/Footer.tsx');
const contactPage = read('web/app/contact/page.tsx');
const provenanceCard = read('web/components/ProvenanceCard.tsx');

assert.doesNotMatch(modelPage, /Official Source/);
assert.match(modelPage, /Each paper shows its recorded source status/);
assert.doesNotMatch(modelPage, /source-backed question sets/);
assert.match(modelPage, /sourcePresentation\.url \? \(/);
assert.match(modelPage, /href=\{sourcePresentation\.url\}/);
assert.match(modelPage, /getPaperSourcePresentation/);
assert.match(modelPage, /paper\.specificationGridNotes/);
assert.match(modelPage, /sourcePresentation\.description/);
assert.doesNotMatch(subjectPage, /Official textbook chapters/i);
assert.match(subjectPage, /informed by relevant textbooks and curriculum documents/i);
assert.doesNotMatch(aboutPage, /independently written by our academic faculty/i);
assert.doesNotMatch(aboutPage, /Every published note, solution, and assignment is cataloged with its author/i);
assert.match(aboutPage, /mixed-origin resource collection/i);
assert.match(aboutPage, /not a claim that every resource has been independently reviewed by a teacher/i);
assert.match(termsPage, /Not all published text, questions, explanations, images or documents are original/i);
assert.match(termsPage, /A general NEB, CDC, TU, CDCSIT or government homepage is a portal link/i);
assert.match(termsPage, /NEB, CDC, TU and CDCSIT attribution is retained/i);
assert.doesNotMatch(termsPage, /CollegeNP|Hupen|ReadersNepal/i, 'Public terms do not name individual third-party educational hosts');
assert.match(termsPage, /Sending a file does not transfer copyright ownership/i);
assert.match(termsPage, /confirm publication permission and preferred public credit with the contributor in writing/i);
assert.match(termsPage, /Copyright and source-correction requests/i);
assert.doesNotMatch(footer, /Original code, notes, and design belong to NEB Notes Nepal/i);
assert.ok(footer.includes('href="/contact#contribute-notes"'), 'Footer contact link targets the contribution box');
assert.match(footer, /Contact NEB Notes Nepal/);
assert.doesNotMatch(footer, /Contribute Notes|Official Social Media|SocialLinks|nebnotes1@gmail\.com/, 'Footer has no duplicate contribution button, social list or extra email link');
assert.match(contactPage, /id="contribute-notes"/);
assert.match(contactPage, /Contact NEB Notes Nepal/);
assert.match(contactPage, /Contribute Notes/);
assert.match(contactPage, /Email Your Contribution/);
assert.ok(contactPage.includes('mailto:nebnotes1@gmail.com?subject=NEB%20Notes%20Nepal%20-%20Notes%20Contribution'), 'Contribution email uses the official inbox');
assert.match(contactPage, /Prefer social media\?/);
assert.match(contactPage, /href="https:\/\/www\.instagram\.com\/nebnotesnepal\/"/, 'The single social contact option uses the exact official Instagram URL');
assert.doesNotMatch(contactPage, /Student Feedback & Suggestions|Official NEB Notes Channels|SocialLinks|type="file"|contact-form/i, 'Contact page contains no feedback form or social channel directory');
assert.match(termsPage, /Prepared by \[Name\]/);
assert.match(termsPage, /Submitted by \[Name\]/);
assert.match(termsPage, /does not automatically publish submissions/);
assert.match(termsPage, /confirm publication permission and preferred public credit with the contributor in writing/);
assert.match(footer, /does not claim ownership of\s+every educational resource published here/i);
assert.match(provenanceCard, /author = 'Contributor not recorded'/);
assert.match(provenanceCard, /verifiedBy = 'Independent review not recorded'/);
assert.match(provenanceCard, /lastUpdated = 'Not recorded'/);
assert.doesNotMatch(provenanceCard, /CDC Syllabus Aligned/);
assert.match(provenanceCard, /See listed source references/);
assert.doesNotMatch(provenanceCard, /queued for our academic review committee/i);

console.log('Content provenance, source-label and copyright-disclosure checks passed.');
