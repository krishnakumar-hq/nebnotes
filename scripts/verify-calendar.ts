/**
 * NEB Notes Nepal — Calendar System Verification Test Suite
 * Tests Date Conversion, Tithi Resolution, Holidays, Search, Layout & Boundaries.
 */

import { NepaliDate } from 'nepdate-core';
import { ACADEMIC_CALENDAR_EVENTS } from '../shared/data/academicCalendar';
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

const nsBefore2083 = resolveNepalSambat(2083, 7, 23);
assert(nsBefore2083.year === 1146, '2083 Kartik 23 (before transition) is N.S. 1146');

const nsTransition2083 = resolveNepalSambat(2083, 7, 24);
assert(nsTransition2083.year === 1147, '2083 Kartik 24 (Mha Puja transition) is N.S. 1147');

const nsAfter2083 = resolveNepalSambat(2083, 7, 25);
assert(nsAfter2083.year === 1147, '2083 Kartik 25 (after transition) is N.S. 1147');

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

// ====================================================
// SECTION 10: CRITICAL AUDIT & ACCURACY REGRESSION TESTS
// ====================================================
console.log('\n--- 10. CRITICAL AUDIT & ACCURACY REGRESSION TESTS ---');

// 1. Buddha Jayanti & Ubhauli 2083: Baisakh 18 (May 01, 2026)
const buddhaJayanti = getDailyCalendarInfo(2083, 1, 18);
assert(buddhaJayanti.isoDate === '2026-05-01', 'Buddha Jayanti 2083 corresponds to May 01, 2026');
assert(buddhaJayanti.isPublicHoliday === true, 'Buddha Jayanti / May 1 is a verified public holiday');
assert(
  buddhaJayanti.events.some((e) => e.title.includes('Buddha Jayanti')),
  'Buddha Jayanti event present on Baisakh 18, 2083'
);
assert(
  buddhaJayanti.events.some((e) => e.title.includes('Workers’ Day') || e.title.includes('Labor')),
  'International Workers’ Day event present on Baisakh 18, 2083'
);

// Verify Jestha 18, 2083 does NOT carry Buddha Jayanti
const jestha18 = getDailyCalendarInfo(2083, 2, 18);
assert(
  !jestha18.events.some((e) => e.title.includes('Buddha Jayanti')),
  'Jestha 18, 2083 is NOT marked as Buddha Jayanti'
);

// 2. Ghatasthapana 2083: Asoj 25 (October 11, 2026)
const ghatasthapana = getDailyCalendarInfo(2083, 6, 25);
assert(ghatasthapana.isoDate === '2026-10-11', 'Ghatasthapana 2083 corresponds to October 11, 2026');
assert(ghatasthapana.isPublicHoliday === true, 'Ghatasthapana 2083 is marked as a public holiday');
assert(
  ghatasthapana.events.some((e) => e.title.includes('Ghatasthapana')),
  'Ghatasthapana event present on Asoj 25, 2083'
);
assert(ghatasthapana.tithi.nameNe.includes('प्रतिपदा'), 'Ghatasthapana tithi is Pratipada');

// 3. Dashain Holiday Period: Asoj 31 through Kartik 6, 2083 (Oct 17–23, 2026)
const dashainDates = [
  { bs: { y: 2083, m: 6, d: 31 }, iso: '2026-10-17', name: 'Fulpati' },
  { bs: { y: 2083, m: 7, d: 1 }, iso: '2026-10-18', name: 'Maha Ashtami' },
  { bs: { y: 2083, m: 7, d: 2 }, iso: '2026-10-19', name: 'Dashain Vacation Day' },
  { bs: { y: 2083, m: 7, d: 3 }, iso: '2026-10-20', name: 'Maha Navami' },
  { bs: { y: 2083, m: 7, d: 4 }, iso: '2026-10-21', name: 'Vijaya Dashami' },
  { bs: { y: 2083, m: 7, d: 5 }, iso: '2026-10-22', name: 'Papankusha Ekadashi' },
  { bs: { y: 2083, m: 7, d: 6 }, iso: '2026-10-23', name: 'Dwadashi (Vacation Concludes)' },
];

for (const dd of dashainDates) {
  const dInfo = getDailyCalendarInfo(dd.bs.y, dd.bs.m, dd.bs.d);
  assert(
    dInfo.isoDate === dd.iso,
    `Dashain holiday date ${dd.name} (${dd.bs.m}/${dd.bs.d}) matches ISO ${dd.iso}`
  );
  assert(
    dInfo.isPublicHoliday === true,
    `Dashain holiday date ${dd.name} (${dd.bs.m}/${dd.bs.d}) is verified public holiday`
  );
}

// 4. Tihar Holiday Period: Kartik 22 through Kartik 26, 2083 (Nov 8–12, 2026)
const tiharVacationDates = [
  { bs: { y: 2083, m: 7, d: 22 }, iso: '2026-11-08', name: 'Laxmi Puja (Holiday Start)' },
  { bs: { y: 2083, m: 7, d: 23 }, iso: '2026-11-09', name: 'Gai Puja' },
  { bs: { y: 2083, m: 7, d: 24 }, iso: '2026-11-10', name: 'Govardhan / Mha Puja' },
  { bs: { y: 2083, m: 7, d: 25 }, iso: '2026-11-11', name: 'Bhai Tika' },
  { bs: { y: 2083, m: 7, d: 26 }, iso: '2026-11-12', name: 'Tihar Vacation Concludes' },
];

for (const td of tiharVacationDates) {
  const tInfo = getDailyCalendarInfo(td.bs.y, td.bs.m, td.bs.d);
  assert(
    tInfo.isoDate === td.iso,
    `Tihar holiday date ${td.name} (${td.bs.m}/${td.bs.d}) matches ISO ${td.iso}`
  );
  assert(
    tInfo.isPublicHoliday === true,
    `Tihar holiday date ${td.name} (${td.bs.m}/${td.bs.d}) is verified public holiday`
  );
}

// 5. Specific Tihar Festival Dates (NPNS notice aa_m1iiwru.pdf)
const dhanteras = getDailyCalendarInfo(2083, 7, 20);
assert(dhanteras.isoDate === '2026-11-06', 'Dhanteras is Kartik 20, 2083 (Nov 06, 2026)');
assert(
  dhanteras.events.some((e) => e.title.includes('Dhanteras')),
  'Dhanteras event listed on Kartik 20, 2083'
);

const kaagTihar = getDailyCalendarInfo(2083, 7, 21);
assert(kaagTihar.isoDate === '2026-11-07', 'Kaag Tihar is Kartik 21, 2083 (Nov 07, 2026)');
assert(
  kaagTihar.events.some((e) => e.title.includes('Kaag Tihar')),
  'Kaag Tihar event listed on Kartik 21, 2083'
);

const laxmiPuja = getDailyCalendarInfo(2083, 7, 22);
assert(laxmiPuja.isoDate === '2026-11-08', 'Kukur Tihar / Laxmi Puja is Kartik 22, 2083 (Nov 08, 2026)');
assert(
  laxmiPuja.events.some((e) => e.title.includes('Laxmi Puja')),
  'Laxmi Puja event listed on Kartik 22, 2083'
);

const gaiPuja = getDailyCalendarInfo(2083, 7, 23);
assert(gaiPuja.isoDate === '2026-11-09', 'Gai Puja is Kartik 23, 2083 (Nov 09, 2026)');

const govardhanMha = getDailyCalendarInfo(2083, 7, 24);
assert(govardhanMha.isoDate === '2026-11-10', 'Govardhan / Mha Puja is Kartik 24, 2083 (Nov 10, 2026)');
assert(
  govardhanMha.events.some((e) => e.title.includes('Govardhan') || e.title.includes('Mha Puja')),
  'Govardhan / Mha Puja event listed on Kartik 24, 2083'
);

const bhaiTika = getDailyCalendarInfo(2083, 7, 25);
assert(bhaiTika.isoDate === '2026-11-11', 'Bhai Tika is Kartik 25, 2083 (Nov 11, 2026)');
assert(
  bhaiTika.events.some((e) => e.title.includes('Bhai Tika')),
  'Bhai Tika event listed on Kartik 25, 2083'
);

// 6. Complete Nepal Sambat Transition Mapping Verification
// 2082: transition on Kartik 5
assert(resolveNepalSambat(2082, 7, 4).year === 1145, '2082 Kartik 4: before transition is NS 1145');
assert(resolveNepalSambat(2082, 7, 5).year === 1146, '2082 Kartik 5: NS 1146 begins');
assert(resolveNepalSambat(2082, 7, 6).year === 1146, '2082 Kartik 6: after transition is NS 1146');

// 2083: transition on Kartik 24
assert(resolveNepalSambat(2083, 7, 23).year === 1146, '2083 Kartik 23: before transition is NS 1146');
assert(resolveNepalSambat(2083, 7, 24).year === 1147, '2083 Kartik 24: NS 1147 begins');
assert(resolveNepalSambat(2083, 7, 25).year === 1147, '2083 Kartik 25: after transition is NS 1147');

// 2081: transition on Kartik 17
assert(resolveNepalSambat(2081, 7, 16).year === 1144, '2081 Kartik 16: before transition is NS 1144');
assert(resolveNepalSambat(2081, 7, 17).year === 1145, '2081 Kartik 17: NS 1145 begins');

// 2080: transition on Kartik 28
assert(resolveNepalSambat(2080, 7, 27).year === 1143, '2080 Kartik 27: before transition is NS 1143');
assert(resolveNepalSambat(2080, 7, 28).year === 1144, '2080 Kartik 28: NS 1144 begins');

// 2079: transition on Kartik 9
assert(resolveNepalSambat(2079, 7, 8).year === 1142, '2079 Kartik 8: before transition is NS 1142');
assert(resolveNepalSambat(2079, 7, 9).year === 1143, '2079 Kartik 9: NS 1143 begins');

// 2078: transition on Kartik 19
assert(resolveNepalSambat(2078, 7, 18).year === 1141, '2078 Kartik 18: before transition is NS 1141');
assert(resolveNepalSambat(2078, 7, 19).year === 1142, '2078 Kartik 19: NS 1142 begins');

// 2077: transition on Kartik 30
assert(resolveNepalSambat(2077, 7, 29).year === 1140, '2077 Kartik 29: before transition is NS 1140');
assert(resolveNepalSambat(2077, 7, 30).year === 1141, '2077 Kartik 30: NS 1141 begins');

// 7. Separation of Saturday Weekly Holiday (साप्ताहिक बिदा) from Gazetted Public Holidays
// Regular Saturday without gazetted holiday: 2083 Mangsir 12 (2026-11-28)
const regularSaturday = getDailyCalendarInfo(2083, 8, 12);
assert(regularSaturday.weekday === 6, '2083 Mangsir 12 is Saturday');
assert(regularSaturday.isWeeklyHoliday === true, 'Regular Saturday has isWeeklyHoliday: true');
assert(regularSaturday.isPublicHoliday === false, 'Regular Saturday has isPublicHoliday: false');
assert(
  regularSaturday.holidayClassification === 'Weekly Holiday (शनिवार)',
  'Regular Saturday classification is "Weekly Holiday (शनिवार)"'
);

// Saturday with coincidental Gazetted Public Holiday: 2081 Baisakh 1 (New Year, 2024-04-13)
const newYear2081 = getDailyCalendarInfo(2081, 1, 1);
assert(newYear2081.weekday === 6, '2081 Baisakh 1 was a Saturday');
assert(newYear2081.isWeeklyHoliday === true, '2081 Baisakh 1 has isWeeklyHoliday: true');
assert(newYear2081.isPublicHoliday === true, '2081 Baisakh 1 has isPublicHoliday: true');
assert(
  newYear2081.holidayClassification === 'Nationwide Public Holiday',
  '2081 Baisakh 1 classification is "Nationwide Public Holiday"'
);

// Regular Weekday with NO holiday: 2083 Mangsir 1 (Tuesday, 2026-11-17)
const regularTuesday = getDailyCalendarInfo(2083, 8, 1);
assert(regularTuesday.weekday === 2, '2083 Mangsir 1 is Tuesday');
assert(regularTuesday.isWeeklyHoliday === false, 'Regular Tuesday is NOT a weekly holiday');
assert(regularTuesday.isPublicHoliday === false, 'Regular Tuesday is NOT a public holiday');

// 8. Audited 2083 Observances: Shivaratri and Holi
const shivaratri2083 = getDailyCalendarInfo(2083, 11, 22);
assert(shivaratri2083.isoDate === '2027-03-06', 'Maha Shivaratri 2083 is Falgun 22 (March 06, 2027)');
assert(shivaratri2083.isPublicHoliday === true, 'Maha Shivaratri 2083 is a verified public holiday');

const holiHilly = getDailyCalendarInfo(2083, 12, 7);
assert(holiHilly.isoDate === '2027-03-21', 'Fagu Purnima (Hilly) 2083 is Chaitra 7 (March 21, 2027)');
assert(holiHilly.isPublicHoliday === true, 'Fagu Purnima (Hilly) 2083 is a verified public holiday');

const holiTerai = getDailyCalendarInfo(2083, 12, 8);
assert(holiTerai.isoDate === '2027-03-22', 'Fagu Purnima (Terai) 2083 is Chaitra 8 (March 22, 2027)');
assert(holiTerai.isPublicHoliday === true, 'Fagu Purnima (Terai) 2083 is a verified public holiday');

console.log('\n====================================================');

// 9. 2083 curated holiday scope and Gregorian mapping safeguards
const kojagratCatalogEvent = ACADEMIC_CALENDAR_EVENTS.find((event) => event.id === 'hol-2083-07-08-kojagrat');
const dhanterasCatalogEvent = ACADEMIC_CALENDAR_EVENTS.find((event) => event.id === 'hol-2083-07-20-dhanteras');
const kaagTiharCatalogEvent = ACADEMIC_CALENDAR_EVENTS.find((event) => event.id === 'hol-2083-07-21-kaag');
assert(kojagratCatalogEvent?.category === 'Religious Festivals', 'Kojagrat Purnima is an observance, not a nationwide public-holiday record');
assert(dhanterasCatalogEvent?.category === 'Religious Festivals', 'Dhanteras is an observance, not a nationwide public-holiday record');
assert(kaagTiharCatalogEvent?.category === 'Religious Festivals', 'Kaag Tihar is an observance, not a nationwide public-holiday record');
assert(
  ACADEMIC_CALENDAR_EVENTS.find((event) => event.id === 'hol-2083-10-16')?.isoDate === '2027-01-30',
  'Martyrs’ Day 2083 is correctly mapped to January 30, 2027'
);
assert(
  ACADEMIC_CALENDAR_EVENTS.find((event) => event.id === 'hol-2083-12-holi-hill')?.scope === 'Provincial / Community',
  'Holi in hilly and mountain districts is region-scoped'
);
assert(
  ACADEMIC_CALENDAR_EVENTS.find((event) => event.id === 'hol-2083-12-holi-terai')?.scope === 'Provincial / Community',
  'Holi in Terai districts is region-scoped'
);

// 10. Grade 11 registration and Grade 12 NEB 2083/084 administration deadlines.
assert(
  ACADEMIC_CALENDAR_EVENTS.find((event) => event.id === 'exam-2083-g11-registration-deadline')?.isoDate === '2026-10-16',
  'Grade 11 student registration deadline without late fee is Asoj 30'
);
assert(
  ACADEMIC_CALENDAR_EVENTS.find((event) => event.id === 'exam-2083-g11-registration-late-fee-deadline')?.isoDate === '2026-11-17',
  'Grade 11 registration late-fee deadline is Mangsir 1'
);
assert(
  ACADEMIC_CALENDAR_EVENTS.find((event) => event.id === 'exam-2083-g12-exam-form')?.isoDate === '2027-01-14',
  'Grade 12 normal-fee application deadline is Poush 30'
);
assert(
  ACADEMIC_CALENDAR_EVENTS.find((event) => event.id === 'exam-2083-g12-late-form-deadline')?.isoDate === '2027-01-29',
  'Grade 12 late-fee application deadline is Magh 15'
);
assert(
  ACADEMIC_CALENDAR_EVENTS.find((event) => event.id === 'exam-2083-g12-routine-publication')?.isoDate === '2027-02-27',
  'Grade 12 subject-wise routine publication deadline is Falgun 15'
);

// 11. SEE 2083 — official nine-day subject-wise schedule.
const SEE_2083_EXPECTED = [
  ['exam-2083-see-falgun-27-english', '2027-03-11', '1011'],
  ['exam-2083-see-falgun-28-nepali', '2027-03-12', '1021'],
  ['exam-2083-see-falgun-30-mathematics', '2027-03-14', '1031'],
  ['exam-2083-see-chaitra-01-science', '2027-03-15', '1041'],
  ['exam-2083-see-chaitra-02-social-studies', '2027-03-16', '1051'],
  ['exam-2083-see-chaitra-03-optional-first', '2027-03-17', 'Optional First Paper'],
  ['exam-2083-see-chaitra-04-optional-second', '2027-03-18', 'Optional Second Paper'],
  ['exam-2083-see-chaitra-05-technical-third', '2027-03-19', 'Database Management System (4231)'],
  ['exam-2083-see-chaitra-06-technical-fourth', '2027-03-20', 'Digital Design and Microprocessor (4241)'],
] as const;

const seeEnglishDay = getDailyCalendarInfo(2083, 11, 27);
const seeEnglishEvent = seeEnglishDay.events.find((event) => event.id === 'exam-2083-see-falgun-27-english');
assert(seeEnglishEvent?.status === 'Confirmed', 'Calendar day detail exposes the confirmed SEE subject event status');
assert(seeEnglishEvent?.verificationStatus === 'official', 'Calendar day detail exposes the SEE event official verification status');

const seeSubjectEvents = ACADEMIC_CALENDAR_EVENTS.filter((event) =>
  event.id.startsWith('exam-2083-see-falgun-') || event.id.startsWith('exam-2083-see-chaitra-')
);
assert(seeSubjectEvents.length === 9, 'SEE 2083 contains exactly nine subject-wise exam day records');
for (const [id, isoDate, subjectMarker] of SEE_2083_EXPECTED) {
  const event = ACADEMIC_CALENDAR_EVENTS.find((item) => item.id === id);
  assert(event !== undefined, `SEE 2083 timetable entry ${id} exists`);
  if (event) {
    assert(event.isoDate === isoDate, `${id} is mapped to the official Gregorian date`);
    assert(event.status === 'Confirmed', `${id} is marked confirmed`);
    assert(event.verificationStatus === 'official', `${id} identifies the official SEE timetable source`);
    assert(event.description.includes(subjectMarker), `${id} contains the expected subject or paper group`);
    assert(event.description.includes('8:00 AM to 11:00 AM'), `${id} includes the official exam time`);
    const gregorian = NepaliDate.of(event.yearBS, event.monthBS, event.dayBS!).toGregorian();
    const converted = `${gregorian.year}-${String(gregorian.month).padStart(2, '0')}-${String(gregorian.day).padStart(2, '0')}`;
    assert(converted === event.isoDate, `${id} B.S. and A.D. dates agree`);
  }
}

// 12. 2084 annual schedule windows and result milestones.
const g12BoardWindow = ACADEMIC_CALENDAR_EVENTS.find((event) => event.id === 'exam-2083-g12-board-exam');
assert(g12BoardWindow?.startIsoDate === '2027-04-14', 'Grade 12 examination window starts in the first week of Baisakh 2084');
assert(g12BoardWindow?.endIsoDate === '2027-04-20', 'Grade 12 examination window ends in the first week of Baisakh 2084');
const g11BoardWindow = ACADEMIC_CALENDAR_EVENTS.find((event) => event.id === 'exam-2083-g11-school-exam');
assert(
  g11BoardWindow?.startIsoDate === '2027-04-21' && g11BoardWindow?.endIsoDate === '2027-05-14',
  'Grade 11 school-level exams follow Grade 12 and finish by Baisakh end'
);
assert(
  ACADEMIC_CALENDAR_EVENTS.some((event) => event.id === 'exam-2084-g12-results' && event.category === 'Results'),
  'NEB Grade 12 result publication window is represented separately'
);
assert(
  ACADEMIC_CALENDAR_EVENTS.some((event) => event.id === 'exam-2084-g12-supplementary' && event.category === 'Board Examinations'),
  'NEB Grade 12 supplementary examination window is represented'
);

// 13. 2084 dates are visible but not falsely marked as gazetted public holidays.
const newYear2084 = getDailyCalendarInfo(2084, 1, 1);
assert(newYear2084.isoDate === '2027-04-14', 'Baisakh 1, 2084 converts to April 14, 2027');
assert(newYear2084.isPublicHoliday === false, 'Projected New Year 2084 is not labelled as a confirmed public holiday');
const newYear2084Event = newYear2084.events.find((event) => event.id === 'hol-2084-01-01-new-year');
assert(newYear2084Event?.verificationStatus === 'provisional', 'New Year 2084 carries an explicit provisional status');
assert(newYear2084Event?.status === 'Tentative', 'New Year 2084 is marked tentative in the event status');
assert(newYear2084Event?.isPublicHoliday === false, 'New Year 2084 observance is not a gazetted holiday yet');




// 15. NEB 2084 windows align to provisional BS month boundaries and conversions.
const asarFirstDay2084 = NepaliDate.of(2084, 3, 1).toGregorian();
assert(
  `${asarFirstDay2084.year}-${String(asarFirstDay2084.month).padStart(2, '0')}-${String(asarFirstDay2084.day).padStart(2, '0')}` === '2027-06-15',
  'Projected Asar 1, 2084 conversion is June 15, 2027'
);
const sawanLastDay2084 = NepaliDate.of(2084, 4, 31).toGregorian();
assert(
  `${sawanLastDay2084.year}-${String(sawanLastDay2084.month).padStart(2, '0')}-${String(sawanLastDay2084.day).padStart(2, '0')}` === '2027-08-16',
  'Projected Sawan 31, 2084 conversion is August 16, 2027'
);
const g12Evaluation = ACADEMIC_CALENDAR_EVENTS.find((event) => event.id === 'exam-2084-g12-evaluation');
assert(
  g12Evaluation?.startIsoDate === '2027-04-28' && g12Evaluation?.endIsoDate === '2027-06-04',
  'Grade 12 script evaluation starts in Baisakh third week and runs through Jestha 21'
);
const g12Results = ACADEMIC_CALENDAR_EVENTS.find((event) => event.id === 'exam-2084-g12-results');
assert(
  g12Results?.startIsoDate === '2027-06-15' && g12Results?.endIsoDate === '2027-06-21',
  'Grade 12 result window follows the first week of Asar 2084'
);
const g12SupplementaryResults = ACADEMIC_CALENDAR_EVENTS.find((event) => event.id === 'exam-2084-g12-supplementary-results');
assert(
  g12SupplementaryResults?.startIsoDate === '2027-08-10' && g12SupplementaryResults?.endIsoDate === '2027-08-16',
  'Grade 12 supplementary result window follows the last week of Sawan 2084'
);
// 14. Explicit SEE period overview and Grade 12 online-entry dates.
const seePeriod = ACADEMIC_CALENDAR_EVENTS.find((event) => event.id === 'exam-2083-see-board-exam-window');
assert(seePeriod?.isoDate === '2027-03-11', 'SEE 2083 overview starts on Falgun 27');
assert(seePeriod?.dateAD.includes('March 11 to March 20, 2027'), 'SEE overview records the full official examination period');
const seeRestDay = getDailyCalendarInfo(2083, 11, 29);
assert(
  !seeRestDay.events.some((event) => event.id === 'exam-2083-see-board-exam-window'),
  'SEE overall overview is not repeated as an exam on the Falgun 29 rest day'
);
const onlineEntry = ACADEMIC_CALENDAR_EVENTS.find((event) => event.id === 'exam-2083-g12-online-form-entry-window');
assert(
  onlineEntry?.startIsoDate === '2026-12-30' && onlineEntry?.endIsoDate === '2027-02-08',
  'Grade 12 online application-entry window matches Poush 15 through Magh 25'
);

console.log(`🎉 ALL CALENDAR TESTS PASSED! (${passedTests}/${totalTests} tests successful)`);
console.log('====================================================\n');
