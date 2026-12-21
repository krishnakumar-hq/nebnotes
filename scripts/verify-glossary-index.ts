import assert from 'node:assert/strict';
import { extractAbbreviationsFromText, isAbbreviationTerm, mergeGlossaryTerms } from '../shared/lib/abbreviations';
import { CURRICULUM_GLOSSARY_ENTRIES } from '../web/lib/curriculumGlossary';

const extracted = extractAbbreviationsFromText([
  '**OCR (Optical Character Recognition):** reads printed text.',
  '**OMR (Optical Mark Recognition):** detects marks on answer sheets.',
  'WIMP stands for Windows, Icons, Menus, and Pointer.',
  'The Universal Serial Bus (USB) is used for devices.',
].join('\n'));

assert.ok(extracted.some((entry) => entry.term === 'OCR' && entry.definition === 'Optical Character Recognition'));
assert.ok(extracted.some((entry) => entry.term === 'OMR' && entry.definition === 'Optical Mark Recognition'));
assert.ok(extracted.some((entry) => entry.term === 'WIMP' && entry.definition.includes('Windows, Icons, Menus')));
assert.ok(extracted.some((entry) => entry.term === 'USB' && entry.definition === 'Universal Serial Bus'));
assert.ok(!extractAbbreviationsFromText('GPU (Graphics Card)').some((entry) => entry.term === 'GPU'), 'a device description must not be mislabelled as an acronym expansion');
assert.equal(isAbbreviationTerm('CPU'), true);
assert.equal(isAbbreviationTerm('Central Processing Unit'), false);

const merged = mergeGlossaryTerms([
  { term: 'CPU', definition: 'Central Processing Unit' },
  { term: ' cpu ', definition: ' Central Processing Unit ' },
  { term: 'CPU', definition: 'A different definition' },
]);
assert.equal(merged.length, 2, 'exact duplicates should be removed without discarding distinct definitions');

assert.ok(CURRICULUM_GLOSSARY_ENTRIES.length > 0, 'the student glossary must be populated from existing curriculum data');
assert.ok(CURRICULUM_GLOSSARY_ENTRIES.some((entry) =>
  entry.term === 'OCR' && entry.sources.some((source) => source.subjectId === 'g11-sci-cs' && source.grade === '11'),
), 'Grade 11 Computer Science abbreviations must be discoverable');

const requiredComputerScienceTerms = [
  'OCR', 'OMR', 'BCR', 'MICR',
  'MIPS', 'BIPS', 'FLOPS',
  'PROM', 'EPROM', 'EEPROM',
  'CLI', 'GUI', 'WIMP',
];
for (const term of requiredComputerScienceTerms) {
  assert.ok(CURRICULUM_GLOSSARY_ENTRIES.some((entry) =>
    entry.term === term && entry.sources.some((source) => source.subjectId === 'g11-sci-cs' && source.grade === '11'),
  ), 'Grade 11 Computer Science glossary must include its explicitly taught ' + term + ' term');
}
assert.ok(CURRICULUM_GLOSSARY_ENTRIES.every((entry) =>
  entry.term && entry.definition && entry.sources.length > 0 && entry.sources.every((source) =>
    source.href.startsWith('/subjects/') || source.href.startsWith('/grades/'),
  ),
), 'every glossary entry must contain an explanation and a real curriculum destination');
for (const [term, href] of [['NEB', '/grades/11'], ['CDC', '/grades/12'], ['NCF', '/grades/11'], ['SEE', '/grades/10'], ['BLE', '/grades/8']]) {
  assert.ok(CURRICULUM_GLOSSARY_ENTRIES.some((entry) =>
    entry.term === term && entry.sources.some((source) => source.href === href),
  ), term + ' should link to the grade page where its full form is displayed');
}

console.log('Glossary verification passed: ' + CURRICULUM_GLOSSARY_ENTRIES.length + ' sourced entries.');
