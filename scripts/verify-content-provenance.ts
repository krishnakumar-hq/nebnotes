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
const aboutPage = read('web/app/about/AboutPageFallback.tsx');
const aboutRoute = read('web/app/about/page.tsx');
const termsPage = read('web/app/terms/TermsPageFallback.tsx');
const termsRoute = read('web/app/terms/page.tsx');
const footer = read('web/components/Footer.tsx');
const contactPage = read('web/app/contact/ContactPageFallback.tsx');
const contactRoute = read('web/app/contact/page.tsx');
const contributePage = read('web/app/contribute-notes/ContributeNotesPageFallback.tsx');
const contributeRoute = read('web/app/contribute-notes/page.tsx');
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
assert.match(aboutRoute, /AboutPageFallback/);
assert.match(termsRoute, /TermsPageFallback/);
assert.doesNotMatch(footer, /Original code, notes, and design belong to NEB Notes Nepal/i);
assert.ok(footer.includes('href="/contribute-notes"'), 'Footer contribution CTA opens the dedicated contribution page');
assert.ok(footer.includes('href="/contact#contact-neb-notes"'), 'Footer Contact links target only the Contact page');
assert.match(footer, /Contribute Notes/);

// The two experiences are deliberately separate routes. Never merge their UI again.
assert.match(contributePage, /id="contribute-notes"/);
assert.match(contributePage, /h1 id="contribute-notes-heading"/);
assert.match(contributePage, /Email Your Contribution/);
assert.match(contributePage, /What to include/);
assert.match(contributePage, /Review before publication/);
assert.doesNotMatch(contributePage, /Contact NEB Notes Nepal|Student Feedback & Suggestions|SocialLinks|official social accounts|contact-form|Contact Us/i, 'Contribution page contains no contact or feedback UI');
assert.match(contributePage, /Prepared by \[Name\]/);
assert.match(contributePage, /Submitted by \[Name\]/);
assert.doesNotMatch(contactPage, /contribut/i, 'Contact page contains no contribution wording or actions');
assert.match(contactPage, /id="contact-neb-notes"/);
assert.match(contactPage, /h1 id="contact-neb-notes-heading"/);
assert.match(contactPage, /SocialLinks variant="contact"/);
assert.match(contactPage, /Student Feedback & Suggestions/);
assert.match(contactPage, /id="contact-form"/);
assert.doesNotMatch(contactPage, /Email Your Contribution|Community Contributions/i, 'Contact page contains no contribution content');
assert.match(contributePage, /Nothing is published automatically/);
assert.match(contactRoute, /ContactPageFallback/);
assert.match(contributeRoute, /ContributeNotesPageFallback/);
assert.doesNotMatch(contributePage, /type="file"/i, 'Contribution workflow does not add direct file uploads');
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
