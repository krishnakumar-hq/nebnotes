/**
 * NEB Notes Nepal — Calendar System Verification Test Suite
 * Tests Date Conversion, Tithi Resolution, Holidays, Search, Layout & Boundaries.
 */

import { NepaliDate } from 'nepdate-core';
import {
  getDailyCalendarInfo,
  getDailyCalendarInfoFromAD,
  generateBSMonthGrid,
  generateADMonthGrid,
  searchCalendarData,
  toNepaliDigits,
  parseNepaliDigits,
  getKathmanduSolarTimes,
  resolveNepalSambat,
} from '../shared/utils/calendarEngine';
import {
  getBikramSambatDate,
  getCurrentNepalDate,
  toNepaliNumber,
} from '../shared/utils/bikramSambat';

console.log('====================================================');
console.log('STARTING NEB NOTES NEPAL CALENDAR VERIFICATION SUITE');
console.log('====================================================\n');

let totalTests = 0;
let passedTests = 0;

function assert(condition: boolean, testName: string, detail?: string) {
  totalTests++;
  if (condition) {
    passedTests++;
    console.log(`✓ PASS: ${testName}`);
  } else {
    console.error(`✗ FAIL: ${testName}`);
    if (detail) console.error(`  Detail: ${detail}`);
    process.exit(1);
  }
}

// ====================================================
// SECTION 1: OFFICIAL REFERENCE DATE VECTORS
// ====================================================
console.log('--- 1. VERIFYING OFFICIAL REFERENCE DATE VECTORS ---');

const OFFICIAL_VECTORS = [
  // 2081 B.S. Official Vectors
  {
    bs: { y: 2081, m: 1, d: 1 },
    ad: { y: 2024, m: 4, d: 13 },
    weekday: 6, // Saturday
    name: 'New Year 2081 (Navavarsha / Bisket Jatra)',
  },
  {
    bs: { y: 2081, m: 6, d: 17 },
    ad: { y: 2024, m: 10, d: 3 },
    weekday: 4, // Thursday
    name: 'Ghatasthapana 2081',
  },
  {
    bs: { y: 2081, m: 6, d: 26 },
    ad: { y: 2024, m: 10, d: 12 },
    weekday: 6, // Saturday
    name: 'Vijaya Dashami 2081',
  },
  {
    bs: { y: 2081, m: 7, d: 15 },
    ad: { y: 2024, m: 10, d: 31 },
    weekday: 4, // Thursday
    name: 'Laxmi Puja 2081',
  },
  {
    bs: { y: 2081, m: 7, d: 18 },
    ad: { y: 2024, m: 11, d: 3 },
    weekday: 0, // Sunday
    name: 'Bhai Tika 2081',
  },

  // 2082 B.S. Official Vectors
  {
    bs: { y: 2082, m: 1, d: 1 },
    ad: { y: 2025, m: 4, d: 14 },
    weekday: 1, // Monday
    name: 'New Year 2082',
  },
  {
    bs: { y: 2082, m: 6, d: 6 },
    ad: { y: 2025, m: 9, d: 22 },
    weekday: 1, // Monday
    name: 'Ghatasthapana 2082',
  },
  {
    bs: { y: 2082, m: 6, d: 16 },
    ad: { y: 2025, m: 10, d: 2 },
    weekday: 4, // Thursday
    name: 'Vijaya Dashami 2082',
  },
  {
    bs: { y: 2082, m: 7, d: 5 },
    ad: { y: 2025, m: 10, d: 22 },
    weekday: 3, // Wednesday
    name: 'Mha Puja / Nepal Sambat 1146 (2082)',
  },

  // 2083 B.S. Official Vectors
  {
    bs: { y: 2083, m: 1, d: 1 },
    ad: { y: 2026, m: 4, d: 14 },
    weekday: 2, // Tuesday
    name: 'New Year 2083',
  },
  {
    bs: { y: 2083, m: 6, d: 25 },
    ad: { y: 2026, m: 10, d: 11 },
    weekday: 0, // Sunday
    name: 'Ghatasthapana 2083',
  },
  {
    bs: { y: 2083, m: 7, d: 4 },
    ad: { y: 2026, m: 10, d: 21 },
    weekday: 3, // Wednesday
    name: 'Vijaya Dashami 2083',
  },
  {
    bs: { y: 2083, m: 7, d: 22 },
    ad: { y: 2026, m: 11, d: 8 },
    weekday: 0, // Sunday
    name: 'Laxmi Puja 2083',
  },
  {
    bs: { y: 2083, m: 7, d: 24 },
    ad: { y: 2026, m: 11, d: 10 },
    weekday: 2, // Tuesday
    name: 'Govardhan Puja / Mha Puja / Nepal Sambat 1147 (2083)',
  },
  {
    bs: { y: 2083, m: 7, d: 25 },
    ad: { y: 2026, m: 11, d: 11 },
    weekday: 3, // Wednesday
    name: 'Bhai Tika 2083',
  },
  {
    bs: { y: 2083, m: 8, d: 6 },
    ad: { y: 2026, m: 11, d: 22 },
    weekday: 0, // Sunday
    name: 'Today Nov 22, 2026 (2083 Mangsir 06, Sunday)',
  },
];

for (const vec of OFFICIAL_VECTORS) {
  const bsDate = NepaliDate.of(vec.bs.y, vec.bs.m, vec.bs.d);
  const adRes = bsDate.toGregorian();
  assert(
    adRes.year === vec.ad.y && adRes.month === vec.ad.m && adRes.day === vec.ad.d,
    `B.S. -> A.D. conversion for ${vec.name} (${bsDate.toJSON()})`,
    `Expected AD ${vec.ad.y}-${vec.ad.m}-${vec.ad.d}, got ${adRes.year}-${adRes.month}-${adRes.day}`
  );

  const backBS = NepaliDate.fromGregorian(adRes);
  assert(
    backBS.year === vec.bs.y && backBS.month === vec.bs.m && backBS.day === vec.bs.d,
    `A.D. -> B.S. round-trip for ${vec.name}`,
    `Expected BS ${vec.bs.y}-${vec.bs.m}-${vec.bs.d}, got ${backBS.toJSON()}`
  );

  assert(
    bsDate.weekday === vec.weekday,
    `Weekday alignment for ${vec.name}`,
    `Expected weekday ${vec.weekday}, got ${bsDate.weekday}`
  );
}

// ====================================================
// SECTION 2: 100% EXHAUSTIVE ROUND-TRIP CONVERSION
// ====================================================
console.log('\n--- 2. VERIFYING EXHAUSTIVE ROUND-TRIP CONVERSION (2075–2085 BS) ---');

let roundtripErrors = 0;
let totalCheckedDates = 0;
for (let y = 2075; y <= 2085; y++) {
  for (let m = 1; m <= 12; m++) {
    const len = NepaliDate.of(y, m, 1).monthLength;
    for (let d = 1; d <= len; d++) {
      const bs = NepaliDate.of(y, m, d);
      const greg = bs.toGregorian();
      const back = NepaliDate.fromGregorian(greg);
      if (back.year !== y || back.month !== m || back.day !== d) {
        roundtripErrors++;
      }
      totalCheckedDates++;
    }
  }
}
assert(
  roundtripErrors === 0 && totalCheckedDates > 4000,
  `Exhaustive round-trip test over ${totalCheckedDates} dates (2075–2085 BS)`,
  `Found ${roundtripErrors} mismatches`
);

// ====================================================
// SECTION 3: DEVANAGARI NUMERAL & PARSING ENGINE
// ====================================================
console.log('\n--- 3. VERIFYING NUMERALS AND PARSING ---');

assert(toNepaliDigits(2083) === '२०८३', 'toNepaliDigits(2083) produces २०८३');
assert(toNepaliDigits('06') === '०६', 'toNepaliDigits("06") produces ०६');
assert(toNepaliNumber(2083) === '२०८३', 'toNepaliNumber legacy export works');
assert(parseNepaliDigits('२०८३-०८-०६') === '2083-08-06', 'parseNepaliDigits parses २०८३-०८-०६');

// ====================================================
// SECTION 4: TITHI & PANCHANGA VALIDATION
// ====================================================
console.log('\n--- 4. VERIFYING TITHI & PANCHANGA DETAILS ---');

const nov22Info = getDailyCalendarInfo(2083, 8, 6);
assert(nov22Info.tithi.nameNe === 'त्रयोदशी', 'Nov 22, 2026 tithi is Trayodashi (त्रयोदशी)');
assert(nov22Info.tithi.paksha === 'Shukla', 'Nov 22, 2026 paksha is Shukla Paksha');
assert(nov22Info.tithi.lunarDay === 13, 'Nov 22, 2026 lunar day is 13');
assert(nov22Info.tithi.status === 'official', 'Nov 22, 2026 tithi status is official');

const ghatasthapanaInfo = getDailyCalendarInfo(2083, 6, 25);
assert(
  ghatasthapanaInfo.tithi.nameNe.includes('प्रतिपदा'),
  'Ghatasthapana 2083 tithi is Pratipada'
);
assert(ghatasthapanaInfo.tithi.paksha === 'Shukla', 'Ghatasthapana 2083 is Shukla Paksha');

const dashamiInfo = getDailyCalendarInfo(2083, 7, 4);
assert(dashamiInfo.tithi.nameNe.includes('दशमी'), 'Vijaya Dashami 2083 tithi is Dashami');

// ====================================================
// SECTION 5: KATHMANDU SOLAR TIMES
// ====================================================
console.log('\n--- 5. VERIFYING KATHMANDU SOLAR TIMES (UTC+05:45) ---');

const winterSolar = getKathmanduSolarTimes(2026, 11, 22);
assert(winterSolar.sunriseEn === '06:30 AM', 'Kathmandu winter sunrise matches 06:30 AM');
assert(winterSolar.sunsetEn === '05:10 PM', 'Kathmandu winter sunset matches 05:10 PM');
assert(winterSolar.location.includes('Kathmandu'), 'Solar location correctly labeled Kathmandu');

const summerSolar = getKathmanduSolarTimes(2026, 6, 21);
assert(summerSolar.sunriseEn.startsWith('05:0'), 'Kathmandu summer sunrise early morning ~05:08 AM');
assert(summerSolar.sunsetEn.startsWith('07:0'), 'Kathmandu summer sunset ~07:01 PM');

// ====================================================
// SECTION 6: NEPAL SAMBAT YEAR MAPPING
// ====================================================
console.log('\n--- 6. VERIFYING NEPAL SAMBAT RESOLUTION ---');

const nsBefore = resolveNepalSambat(2083, 7, 10);
assert(nsBefore.year === 1146, 'Before Kartik 20, 2083 BS is N.S. 1146');

const nsAfter = resolveNepalSambat(2083, 7, 24);
assert(nsAfter.year === 1147, 'On/After Kartik 24, 2083 BS (Mha Puja) is N.S. 1147');

const nsMangsir = resolveNepalSambat(2083, 8, 6);
assert(nsMangsir.year === 1147, 'Today (Mangsir 6, 2083 BS) is N.S. 1147');

// ====================================================
// SECTION 7: CALENDAR GRID LAYOUT (BS & AD)
// ====================================================
console.log('\n--- 7. VERIFYING CALENDAR GRID GENERATION ---');

const bsGrid = generateBSMonthGrid(2083, 8);
assert(bsGrid.totalDays === 29, 'Mangsir 2083 has exactly 29 days');
assert(bsGrid.startWeekday === 2, 'Mangsir 1, 2083 starts on Tuesday (index 2)');
assert(bsGrid.days.length % 7 === 0, 'BS Grid has complete 7-day rows');
assert(
  bsGrid.days.filter((d) => d.isCurrentMonth).length === 29,
  'BS Grid has exactly 29 active days'
);

const adGrid = generateADMonthGrid(2026, 11);
assert(adGrid.totalDays === 30, 'November 2026 has exactly 30 days');
assert(adGrid.startWeekday === 0, 'November 1, 2026 starts on Sunday (index 0)');
assert(adGrid.days.length % 7 === 0, 'AD Grid has complete 7-day rows');
assert(
  adGrid.days.filter((d) => d.isCurrentMonth).length === 30,
  'AD Grid has exactly 30 active days'
);

// ====================================================
// SECTION 8: BILINGUAL SEARCH ENGINE
// ====================================================
console.log('\n--- 8. VERIFYING BILINGUAL SEARCH ENGINE ---');

const dashainSearch = searchCalendarData('Dashain');
assert(dashainSearch.length > 0, 'Search "Dashain" returns results');

const nepaliDashainSearch = searchCalendarData('दशैं');
assert(nepaliDashainSearch.length > 0, 'Search "दशैं" returns results');

const tithiSearch = searchCalendarData('एकादशी');
assert(tithiSearch.length > 0, 'Search "एकादशी" returns Tithi results');

const purnimaSearch = searchCalendarData('Purnima');
assert(purnimaSearch.length > 0, 'Search "Purnima" returns results');

const dateSearch = searchCalendarData('2083-08-06');
assert(dateSearch.length > 0, 'Search date "2083-08-06" returns exact match');
assert(
  dateSearch[0].targetDateBS.year === 2083 &&
    dateSearch[0].targetDateBS.month === 8 &&
    dateSearch[0].targetDateBS.day === 6,
  'Search date "2083-08-06" targets 2083-08-06'
);

const devanagariDateSearch = searchCalendarData('२०८३-०८-०६');
assert(devanagariDateSearch.length > 0, 'Search Devanagari date "२०८३-०८-०६" succeeds');

// ====================================================
// SECTION 9: REVERSE & BOUNDARY TESTS
// ====================================================
console.log('\n--- 9. VERIFYING EDGE CASES & BOUNDARIES ---');

// Leap year Gregorian 2024 (29 Feb)
const leapDay = NepaliDate.fromGregorian({ year: 2024, month: 2, day: 29 });
assert(leapDay.year === 2080 && leapDay.month === 11 && leapDay.day === 17, 'Gregorian leap day 2024-02-29 converts accurately');

// B.S. Month length verification
const baishakh2083 = NepaliDate.of(2083, 1, 1);
assert(baishakh2083.monthLength === 31, 'Baishakh 2083 has 31 days');

const asar2083 = NepaliDate.of(2083, 3, 1);
assert(asar2083.monthLength === 32, 'Ashadh 2083 has 32 days');

// Legacy compatibility
const legacyToday = getCurrentNepalDate();
assert(legacyToday.year === 2083, 'getCurrentNepalDate() returns 2083');
assert(legacyToday.formattedBS.includes('२०८३'), 'formattedBS includes Devanagari 2083');

const legacyConvert = getBikramSambatDate(new Date('2026-11-22'));
assert(legacyConvert.year === 2083 && legacyConvert.month === 8 && legacyConvert.day === 6, 'getBikramSambatDate("2026-11-22") converts accurately');

console.log('\n====================================================');
console.log(`🎉 ALL CALENDAR TESTS PASSED! (${passedTests}/${totalTests} tests successful)`);
console.log('====================================================\n');
